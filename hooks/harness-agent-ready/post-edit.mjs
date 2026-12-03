#!/usr/bin/env node
// PostToolUse hook for Edit/Write. Lints the file that was just changed and feeds errors back to the agent.
// Fast feedback on one file; the full ladder still runs in `npm run verify`.
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const LINTABLE = /\.(ts|tsx|js|jsx|mjs|cjs)$/;
const MAX_LINES = 40;

async function main() {
  let raw = '';
  for await (const chunk of process.stdin) raw += chunk;
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0);
  }
  const file = input.tool_input?.file_path;
  if (!file || !LINTABLE.test(file)) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const res = spawnSync('npx', ['--no-install', 'eslint', '--no-warn-ignored', path.resolve(root, file)], {
    cwd: root,
    encoding: 'utf8',
    timeout: 30_000,
  });

  // eslint exit codes: 0 clean, 1 lint errors, 2 config/crash. Only 1 is the agent's problem.
  if (res.status !== 1) process.exit(0);

  const lines = (res.stdout || '').trim().split('\n');
  const shown = lines.slice(0, MAX_LINES).join('\n');
  const more = lines.length > MAX_LINES ? `\n… ${lines.length - MAX_LINES} more lines` : '';
  process.stderr.write(`ESLint found problems in ${file}. Fix them before moving on:\n${shown}${more}\n`);
  process.exit(2);
}

main();
