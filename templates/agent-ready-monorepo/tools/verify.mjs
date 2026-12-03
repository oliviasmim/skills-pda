#!/usr/bin/env node
// One command for humans, agents and CI: the verification ladder, cheapest rung first.
// Stops at the first failing rung and prints a short digest; the full log goes to .verify.log.
//
//   node tools/verify.mjs                 typecheck → lint → test → fitness (affected projects)
//   node tools/verify.mjs --full          + stories + e2e
//   node tools/verify.mjs --all           every project instead of affected
//   node tools/verify.mjs --projects=a,b  only these projects
//   node tools/verify.mjs --base=<ref>    compare against <ref> (default $NX_BASE or origin/main)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, digest } from './lib/repo.mjs';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? true];
  }),
);
const base = args.base || process.env.NX_BASE || 'origin/main';
const scope = args.projects
  ? ['run-many', `--projects=${args.projects}`]
  : args.all
    ? ['run-many']
    : ['affected', `--base=${base}`];
const nx = (target) => ['npx', '--no-install', 'nx', ...scope, '-t', target, '--parallel=3', '--outputStyle=static'];

// Rename targets here if your workspace uses different names. Nothing else should need to know them.
const RUNGS = [
  { name: 'typecheck', steps: [nx('typecheck')] },
  { name: 'lint', steps: [nx('lint')] },
  { name: 'test', steps: [nx('test')] },
  {
    name: 'fitness',
    steps: [
      ['node', 'tools/fitness/ratchet.mjs', 'check'],
      ['npx', '--no-install', 'depcruise', 'apps', 'libs', '--config', '.dependency-cruiser.cjs', '--output-type', 'err'],
      ['node', 'tools/fitness/docs-check.mjs'],
      ['node', 'tools/fitness/harness-lint.mjs'],
      ['node', 'tools/fitness/flags-check.mjs'],
    ],
  },
  { name: 'stories', full: true, steps: [nx('test-storybook')] },
  { name: 'e2e', full: true, steps: [nx('e2e')] },
];

const logPath = path.join(ROOT, '.verify.log');
fs.writeFileSync(logPath, `verify ${new Date().toISOString()} base=${base}\n`);
const started = Date.now();

for (const rung of RUNGS) {
  if (rung.full && !args.full) continue;
  const t0 = Date.now();
  for (const [cmd, ...rest] of rung.steps) {
    const res = spawnSync(cmd, rest, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const output = `${res.stdout ?? ''}${res.stderr ?? ''}`;
    fs.appendFileSync(logPath, `\n$ ${[cmd, ...rest].join(' ')}\n${output}`);
    if (res.status !== 0) {
      const secs = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`✗ ${rung.name} (${secs}s)  $ ${[cmd, ...rest].join(' ')}\n`);
      console.log(digest(output || String(res.error ?? 'command failed with no output'), 40));
      console.log(`\nFix this rung, then re-run. Full log: .verify.log`);
      process.exit(1);
    }
  }
  console.log(`✓ ${rung.name} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
console.log(`\nall rungs green in ${((Date.now() - started) / 1000).toFixed(1)}s${args.full ? '' : ' (stories and e2e not run; use --full)'}`);
