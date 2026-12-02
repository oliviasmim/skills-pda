#!/usr/bin/env node
// Links the tool-agnostic harness in .agents/ into the places Claude Code looks.
// Codex and Cursor read .agents/skills/ and AGENTS.md natively, so they need nothing.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../lib/repo.mjs';

const LINKS = [
  { link: '.claude/skills', target: '../.agents/skills' },
  { link: '.claude/agents', target: '../.agents/agents' },
];

fs.mkdirSync(path.join(ROOT, '.claude'), { recursive: true });
let problems = 0;

for (const { link, target } of LINKS) {
  const abs = path.join(ROOT, link);
  const stat = fs.lstatSync(abs, { throwIfNoEntry: false });
  if (stat?.isSymbolicLink()) {
    const current = fs.readlinkSync(abs);
    if (current === target) {
      console.log(`ok      ${link} → ${target}`);
      continue;
    }
    fs.unlinkSync(abs);
  } else if (stat) {
    console.error(`skip    ${link} is a real folder. Move its contents into ${target.replace('../', '')} and re-run.`);
    problems++;
    continue;
  }
  fs.symlinkSync(target, abs, process.platform === 'win32' ? 'junction' : 'dir');
  console.log(`linked  ${link} → ${target}`);
}
process.exit(problems ? 1 : 0);
