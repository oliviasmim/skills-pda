#!/usr/bin/env node
// Ratchets: counts that may only go down. Turns "we should stop doing X" into a gate without a big-bang cleanup.
//
//   node tools/fitness/ratchet.mjs check    fail if any ratchet's total rose above the baseline
//   node tools/fitness/ratchet.mjs update   lower the baseline to today's counts (refuses to raise it)
//   node tools/fitness/ratchet.mjs report   top files per ratchet, for /garden
//
// Raising a baseline is a human decision: `update --allow-increase="<reason>"`, in its own PR.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, matcher, repoFiles, read } from '../lib/repo.mjs';

const CONFIG = 'tools/fitness/ratchets.json';
const BASELINE = 'tools/fitness/baseline.json';
const [mode = 'check', ...flags] = process.argv.slice(2);
const allowIncrease = flags.find((f) => f.startsWith('--allow-increase='))?.split('=').slice(1).join('=');

const ratchets = JSON.parse(read(CONFIG));
const baseline = fs.existsSync(path.join(ROOT, BASELINE)) ? JSON.parse(read(BASELINE)) : { ratchets: {} };
const files = repoFiles();

function measure(r) {
  const inc = matcher(r.include);
  const exc = matcher(r.exclude);
  const re = new RegExp(r.pattern, 'g');
  const counts = {};
  let total = 0;
  for (const f of files) {
    if (!inc(f) || exc(f)) continue;
    const n = (read(f).match(re) || []).length;
    if (n) {
      counts[f] = n;
      total += n;
    }
  }
  return { total, files: counts };
}

const current = Object.fromEntries(ratchets.map((r) => [r.id, measure(r)]));

if (mode === 'report') {
  for (const r of ratchets) {
    const top = Object.entries(current[r.id].files).sort((a, b) => b[1] - a[1]).slice(0, 5);
    console.log(`${r.id}: ${current[r.id].total}`);
    for (const [f, n] of top) console.log(`  ${String(n).padStart(4)}  ${f}`);
  }
  process.exit(0);
}

if (mode === 'update') {
  const next = { updated: new Date().toISOString().slice(0, 10), ratchets: {} };
  let refused = false;
  for (const r of ratchets) {
    const was = baseline.ratchets?.[r.id]?.total;
    const now = current[r.id].total;
    if (was !== undefined && now > was && !allowIncrease) {
      console.error(`refusing to raise ${r.id}: ${was} → ${now}. Remove the new occurrences, or ask a human to run update --allow-increase="<reason>".`);
      refused = true;
    }
    next.ratchets[r.id] = current[r.id];
    if (was !== undefined && now !== was) console.log(`${r.id}: ${was} → ${now}`);
    if (was === undefined) console.log(`${r.id}: baselined at ${now}`);
  }
  if (refused) process.exit(1);
  if (allowIncrease) next.lastIncreaseReason = allowIncrease;
  fs.writeFileSync(path.join(ROOT, BASELINE), JSON.stringify(next, null, 2) + '\n');
  console.log(`wrote ${BASELINE}`);
  process.exit(0);
}

// check
let failed = false;
for (const r of ratchets) {
  const base = baseline.ratchets?.[r.id];
  const now = current[r.id];
  if (!base) {
    console.log(`note  ${r.id}: no baseline yet (${now.total} today). Run \`node tools/fitness/ratchet.mjs update\` to start ratcheting.`);
    continue;
  }
  if (now.total > base.total) {
    failed = true;
    console.log(`RATCHET FAILED  ${r.id}: baseline ${base.total} → now ${now.total}`);
    const grew = Object.entries(now.files)
      .map(([f, n]) => [f, n - (base.files?.[f] ?? 0)])
      .filter(([, d]) => d > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
    for (const [f, d] of grew) console.log(`  +${d}  ${f}`);
    console.log(`  fix: ${r.fix}`);
    console.log(`  Do not edit ${BASELINE}.`);
  } else if (now.total < base.total) {
    console.log(`down  ${r.id}: ${base.total} → ${now.total}. Run \`node tools/fitness/ratchet.mjs update\` in this PR to lock it in.`);
  }
}
process.exit(failed ? 1 : 0);
