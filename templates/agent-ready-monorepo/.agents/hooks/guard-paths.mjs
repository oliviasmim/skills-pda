#!/usr/bin/env node
// PreToolUse hook for Edit/Write. Keeps agents out of verifiers, generated code and secrets.
// A human working on the harness on purpose sets HARNESS_MAINTENANCE=1 for that session.
import path from 'node:path';
import { globToRegExp } from '../../tools/lib/repo.mjs';

const PROTECTED = [
  { glob: 'tools/**', why: 'tools/ holds the verifiers. Change them in a separate, human-approved PR.' },
  { glob: '.agents/hooks/**', why: 'Hooks are guardrails. Change them in a separate, human-approved PR.' },
  { glob: '.claude/settings.json', why: 'Permissions and hooks config. Change it in a separate, human-approved PR.' },
  { glob: 'eslint.config.mjs', why: 'Lint config is a verifier. Change it in a separate PR with an ADR if a rule changes.' },
  { glob: '.dependency-cruiser.cjs', why: 'Dependency rules are a verifier. Change them in a separate PR.' },
  { glob: '.github/workflows/**', why: 'CI is a verifier. Change it in a separate PR.' },
  { glob: 'CODEOWNERS', why: 'Ownership changes need a human.' },
  { glob: '**/src/generated/**', why: "Generated from the API contract. Run the lib's codegen target instead." },
  { glob: '**/.env*', why: 'Secrets never go through an agent.' },
];

async function main() {
  if (process.env.HARNESS_MAINTENANCE === '1') process.exit(0);
  let raw = '';
  for await (const chunk of process.stdin) raw += chunk;
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0);
  }
  const target = input.tool_input?.file_path || input.tool_input?.notebook_path;
  if (!target) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const rel = path.relative(root, path.resolve(root, target)).split(path.sep).join('/');
  if (rel.startsWith('..')) process.exit(0); // outside the repo: not ours to judge

  for (const rule of PROTECTED) {
    if (globToRegExp(rule.glob).test(rel)) {
      process.stderr.write(`BLOCKED by .agents/hooks/guard-paths.mjs: ${rel}. ${rule.why}\n`);
      process.exit(2);
    }
  }
  process.exit(0);
}

main();
