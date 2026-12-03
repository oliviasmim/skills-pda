#!/usr/bin/env node
// FF-16: policy checks no test suite can do, because they're about the change itself.
//
//   node tools/ci/pr-policy.mjs --base origin/main [--lane copy] [--json out.json]
//   node tools/ci/pr-policy.mjs --tier-only --files a.ts,b.tsx
//
// 1. Tier: highest risk tier among changed files (for labels and approvals).
// 2. Verifier touch: product code and its verifiers must not change in the same PR.
// 3. Assertion drop: removed or weakened assertions need an `Assertions-Removed: <why>` trailer.
// 4. Lane scope: an PR opened in a lane may only touch that lane's files.
import fs from 'node:fs';
import { ROOT, exists, matcher, read, sh } from '../lib/repo.mjs';

const argv = process.argv.slice(2);
const opt = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : undefined;
};
const cfg = JSON.parse(read('tools/ci/risk-tiers.json'));
const ORDER = ['green', 'yellow', 'red'];
const tierMatchers = Object.fromEntries(Object.entries(cfg.tiers).map(([t, g]) => [t, matcher(g)]));
const tierOf = (f) => (tierMatchers.red(f) ? 'red' : tierMatchers.green(f) ? 'green' : 'yellow');
const highest = (files) => files.map(tierOf).reduce((a, b) => (ORDER.indexOf(b) > ORDER.indexOf(a) ? b : a), 'green');

if (argv.includes('--tier-only')) {
  const files = (opt('files') || '').split(',').filter(Boolean);
  console.log(files.length ? highest(files) : 'yellow');
  process.exit(0);
}

// Changed files: merge-base..working tree, plus untracked files. Works the same locally and in CI.
const base = opt('base') || process.env.NX_BASE || 'origin/main';
const mergeBase = (sh('git', ['merge-base', base, 'HEAD']) || '').trim();
if (!mergeBase) {
  console.error(`pr-policy: can't find merge-base with ${base}. Fetch it first: git fetch origin main`);
  process.exit(2);
}
const changes = (sh('git', ['diff', '--name-status', '--no-renames', mergeBase]) || '')
  .split('\n')
  .filter(Boolean)
  .map((l) => {
    const [status, file] = l.split('\t');
    return { status: status[0], file };
  });
for (const f of (sh('git', ['ls-files', '--others', '--exclude-standard']) || '').split('\n').filter(Boolean))
  changes.push({ status: 'A', file: f });

let files = changes.map((c) => c.file);
const messages = (sh('git', ['log', `${mergeBase}..HEAD`, '--format=%B']) || '') + '\n' + (process.env.PR_DESCRIPTION || '');
const trailer = /^Assertions-Removed:\s*\S.+$/m.exec(messages)?.[0];
const violations = [];
const notes = [];

// 2. Verifier touch (a baseline that only goes down is the ratchet working, not a weakened verifier)
const isVerifier = matcher(cfg.verifiers);
const isCode = matcher(cfg.code);
const baselineFile = 'tools/fitness/baseline.json';
let verifierFiles = files.filter(isVerifier);
if (verifierFiles.includes(baselineFile)) {
  const before = JSON.parse(sh('git', ['show', `${mergeBase}:${baselineFile}`]) || '{"ratchets":{}}');
  const after = exists(baselineFile) ? JSON.parse(read(baselineFile)) : { ratchets: {} };
  const raised = Object.entries(after.ratchets || {}).filter(([id, r]) => r.total > (before.ratchets?.[id]?.total ?? Infinity));
  if (raised.length) violations.push(`ratchet baseline raised: ${raised.map(([id]) => id).join(', ')}. Raising a baseline is a human decision in its own PR.`);
  else {
    // Only went down: tier-neutral, lane-neutral, not a verifier change.
    verifierFiles = verifierFiles.filter((f) => f !== baselineFile);
    files = files.filter((f) => f !== baselineFile);
    notes.push('ratchet baseline lowered: counts locked in');
  }
}
const codeFiles = files.filter((f) => isCode(f) && !f.endsWith('.md'));
if (verifierFiles.length && codeFiles.length)
  violations.push(
    `this PR changes product code and verifiers together (${verifierFiles.slice(0, 3).join(', ')}${verifierFiles.length > 3 ? ', …' : ''}). Split it: verifier changes go in their own PR with human approval.`,
  );

// 3. Assertion drop
const TEST = /\.(spec|test)\.(ts|tsx|js|jsx)$/;
const STRONG = /\b(expect|expectTypeOf|assert)\s*[.(]/g;
const WEAK = /\.(toBeDefined|toBeTruthy|toBeFalsy|toHaveBeenCalled)\(\s*\)/g;
const count = (text, re) => (text.match(re) || []).length;
for (const { status, file } of changes.filter((c) => TEST.test(c.file) && c.status !== 'A')) {
  const before = sh('git', ['show', `${mergeBase}:${file}`]) || '';
  const after = status === 'D' || !exists(file) ? '' : read(file);
  const [sb, sa] = [count(before, STRONG), count(after, STRONG)];
  const [wb, wa] = [count(before, WEAK), count(after, WEAK)];
  if (status === 'D') violations.push(`${file}: test file deleted (${sb} assertions).`);
  else if (sa < sb) violations.push(`${file}: assertions ${sb} → ${sa}.`);
  else if (wa > wb && sa <= sb) violations.push(`${file}: weak matchers ${wb} → ${wa} (toBeDefined/toBeTruthy/…) without new assertions.`);
}
const assertionIdx = violations.findIndex((v) => /assertions|weak matchers|test file deleted/.test(v));
if (assertionIdx >= 0 && trailer) {
  notes.push(`assertion changes accepted by trailer → ${trailer}`);
  for (let i = violations.length - 1; i >= 0; i--) if (/assertions|weak matchers|test file deleted/.test(violations[i])) violations.splice(i, 1);
} else if (assertionIdx >= 0) {
  violations.push('If the behavior changed on purpose, add a commit trailer `Assertions-Removed: <why>`. Otherwise fix the code, not the test.');
}

// 4. Lane scope
const lane = opt('lane') || process.env.PR_LANE;
if (lane) {
  const inLane = matcher(cfg.lanes[lane] || []);
  const outside = files.filter((f) => !inLane(f) && !f.startsWith('docs/initiatives/'));
  if (!cfg.lanes[lane]) violations.push(`unknown lane "${lane}". Known: ${Object.keys(cfg.lanes).join(', ')}`);
  else if (outside.length) violations.push(`lane "${lane}" may not touch: ${outside.slice(0, 5).join(', ')}. This needs an engineer; remove the lane label.`);
}

// Report
const tier = files.length ? highest(files) : 'green';
const summary = { tier, files: files.length, verifierFiles, violations, notes };
const jsonOut = opt('json');
if (jsonOut) fs.writeFileSync(jsonOut.startsWith('/') ? jsonOut : `${ROOT}/${jsonOut}`, JSON.stringify(summary, null, 2));
console.log(`TIER=${tier}  files=${files.length}`);
for (const n of notes) console.log(`note  ${n}`);
if (violations.length) {
  console.log(`pr-policy: ${violations.length} violation(s)`);
  for (const v of violations) console.log(`  ${v}`);
  process.exit(1);
}
console.log('pr-policy: ok');
