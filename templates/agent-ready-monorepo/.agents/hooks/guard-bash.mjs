#!/usr/bin/env node
// PreToolUse hook for Bash. Blocks commands that bypass checks or need a human.
// Exit 2 + stderr = blocked; the stderr text is shown to the agent as the reason.
import { execFileSync } from 'node:child_process';

const RULES = [
  {
    test: /(^|\s)--no-verify(\s|$)/,
    why: 'Hooks and checks are part of the job. Remove --no-verify and fix what the hook reports.',
  },
  {
    test: /\bgit\s+commit\b[^;&|]*\s-[a-zA-Z]*n[a-zA-Z]*(\s|$)/,
    why: 'git commit -n skips hooks. Commit without it and fix what the hook reports.',
  },
  {
    test: /\bgit\s+push\b[^;&|]*\s(--force(-with-lease)?|-f)(\s|=|$)/,
    why: 'Force-push rewrites shared history. Push a new commit instead.',
  },
  {
    test: /\bgit\s+add\b[^;&|]*\s(-p|--patch|-i|--interactive)(\s|$)/,
    why: 'Interactive staging needs a human at the keyboard. Stage explicit paths: git add <file> <file>.',
  },
  {
    test: /\b(gh\s+pr\s+merge)\b/,
    why: 'Merging is a human gate (.agents/workflows/autonomy.yaml → invariants).',
  },
  {
    test: /\bgit\s+(reset\s+--hard|clean\s+-[a-zA-Z]*f|checkout\s+--\s+\.)/,
    why: "This discards work that may not be yours. Ask the human, or use git stash.",
  },
  {
    test: /(>|>>|\btee\b|\bsed\s+-i|\bmv\b|\bcp\b)[^;&|]*tools\/fitness\/baseline\.json/,
    why: 'The ratchet baseline only moves through `node tools/fitness/ratchet.mjs update`, and only downward.',
  },
  {
    test: /ratchet\.mjs\b[^;&|]*--allow-increase/,
    why: 'Raising a ratchet baseline is a human decision, made in its own PR.',
  },
];

function currentBranch(cwd) {
  try {
    return execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

async function main() {
  let raw = '';
  for await (const chunk of process.stdin) raw += chunk;
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0); // not our input shape; never break the session
  }
  if (input.tool_name !== 'Bash') process.exit(0);
  const cmd = String(input.tool_input?.command ?? '');

  for (const rule of RULES) {
    if (rule.test.test(cmd)) {
      process.stderr.write(`BLOCKED by .agents/hooks/guard-bash.mjs: ${rule.why}\n`);
      process.exit(2);
    }
  }

  if (/\bgit\s+commit\b/.test(cmd)) {
    const branch = currentBranch(input.cwd || process.cwd());
    if (branch === 'main' || branch === 'master') {
      process.stderr.write(
        `BLOCKED by .agents/hooks/guard-bash.mjs: you are on ${branch}. Create a branch first: git switch -c feat/<TASK-ID>-<slug>\n`,
      );
      process.exit(2);
    }
  }
  process.exit(0);
}

main();
