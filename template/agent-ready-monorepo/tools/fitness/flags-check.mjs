#!/usr/bin/env node
// FF-14: every feature flag has an owner and an expiry date, and expired flags fail the build.
//
//   node tools/fitness/flags-check.mjs            gate: registry complete, nothing expired, nothing unregistered
//   node tools/fitness/flags-check.mjs --expired  list expired flags (for /garden), always exits 0
//
// Registry path and usage pattern are configurable so this fits whatever flag SDK you use.
import { exists, matcher, read, repoFiles } from '../lib/repo.mjs';

const REGISTRY = process.env.FLAGS_REGISTRY || 'libs/shared/util-flags/src/registry.json';
const USAGE = new RegExp(process.env.FLAGS_USAGE || String.raw`\b(?:isEnabled|useFlag|getFlag)\(\s*['"]([A-Za-z0-9_.-]+)['"]`, 'g');
const listOnly = process.argv.includes('--expired');

if (!exists(REGISTRY)) {
  console.log(`flags-check: no registry at ${REGISTRY}; skipping. Set FLAGS_REGISTRY or create it.`);
  process.exit(0);
}

const registry = JSON.parse(read(REGISTRY));
const today = new Date().toISOString().slice(0, 10);
const problems = [];
const expired = [];

for (const [name, meta] of Object.entries(registry)) {
  if (!meta.owner) problems.push(`${name}: no owner`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.expires || '')) problems.push(`${name}: no expiry date (YYYY-MM-DD)`);
  else if (meta.expires < today) expired.push(`${name}: expired ${meta.expires} (owner ${meta.owner})`);
}

const code = matcher(['apps/**/*.{ts,tsx}', 'libs/**/*.{ts,tsx}']);
const used = new Set();
for (const f of repoFiles().filter(code)) for (const m of read(f).matchAll(USAGE)) used.add(m[1]);
for (const name of used) if (!registry[name]) problems.push(`${name}: used in code but not in ${REGISTRY}`);
const unused = Object.keys(registry).filter((n) => !used.has(n));

if (listOnly) {
  console.log(expired.length ? expired.join('\n') : 'no expired flags');
  if (unused.length) console.log(`registered but unused (cleanup candidates): ${unused.join(', ')}`);
  process.exit(0);
}

const failures = [...problems, ...expired];
if (failures.length === 0) {
  console.log(`flags-check: ok (${Object.keys(registry).length} flags${unused.length ? `, unused: ${unused.join(', ')}` : ''})`);
  process.exit(0);
}
console.log(`flags-check: ${failures.length} problem(s)`);
for (const p of failures) console.log(`  ${p}`);
console.log('  fix: remove the flag and its dead branch, or agree a new expiry with the owner and update the registry.');
process.exit(1);
