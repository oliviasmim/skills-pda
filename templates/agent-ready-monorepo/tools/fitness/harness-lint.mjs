#!/usr/bin/env node
// FF-12: the harness is code, so it gets a linter.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, exists, parseFrontmatter, read, repoFiles } from '../lib/repo.mjs';

const READ_ONLY_ROLES = new Set(['planner', 'reviewer', 'verifier', 'release-watcher']);
const WRITE_TOOLS = ['Edit', 'Write', 'MultiEdit', 'NotebookEdit'];
const MAX_SKILL_LINES = 500;
const FORBIDDEN = [
  { re: /\/Users\/[A-Za-z]|\/home\/[A-Za-z]/, why: 'absolute user path; use repo-relative paths' },
  { re: /\b\d{6}:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/, why: 'Atlassian account ID; put it in CI variables' },
  { re: /\b(glpat-[A-Za-z0-9_-]{20}|xox[bp]-[A-Za-z0-9-]{10,}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,})/, why: 'looks like a token' },
];

const problems = [];
const add = (file, msg) => problems.push(`  ${file}: ${msg}`);
const asList = (v) => (Array.isArray(v) ? v : typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);

// Skills
const skillsDir = '.agents/skills';
const skills = new Map(); // name → { humanOnly }
if (exists(skillsDir)) {
  for (const dir of fs.readdirSync(path.join(ROOT, skillsDir), { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const file = `${skillsDir}/${dir.name}/SKILL.md`;
    if (!exists(file)) {
      add(`${skillsDir}/${dir.name}`, 'folder has no SKILL.md');
      continue;
    }
    const text = read(file);
    const { data, body } = parseFrontmatter(text);
    if (!data) {
      add(file, 'no frontmatter');
      continue;
    }
    if (data.name !== dir.name) add(file, `name "${data.name}" must match folder "${dir.name}"`);
    if (!/^[a-z0-9-]{1,64}$/.test(data.name || '')) add(file, 'name must be lowercase letters, digits and hyphens');
    if (!data.description) add(file, 'missing description');
    else {
      if (data.description.length > 1024) add(file, 'description over 1024 characters');
      if (!/\bUse (when|for|after|whenever)\b/i.test(data.description)) add(file, 'description should say when to use it ("Use when …")');
    }
    if (body.split('\n').length > MAX_SKILL_LINES) add(file, `body over ${MAX_SKILL_LINES} lines; move detail into references/`);
    if (skills.has(data.name)) add(file, `duplicate skill name "${data.name}"`);
    skills.set(data.name, { humanOnly: String(data['disable-model-invocation']) === 'true' });
  }
}

// Agents
const agentsDir = '.agents/agents';
const agentNames = new Set();
if (exists(agentsDir)) {
  for (const f of fs.readdirSync(path.join(ROOT, agentsDir)).filter((f) => f.endsWith('.md'))) {
    const file = `${agentsDir}/${f}`;
    const { data } = parseFrontmatter(read(file));
    if (!data) {
      add(file, 'no frontmatter');
      continue;
    }
    if (!data.name) add(file, 'missing name');
    if (!data.description) add(file, 'missing description');
    if (agentNames.has(data.name)) add(file, `duplicate agent name "${data.name}"`);
    agentNames.add(data.name);
    const tools = asList(data.tools);
    if (tools.length === 0) add(file, 'tools: must be explicit (least privilege); omitting it inherits everything');
    if (READ_ONLY_ROLES.has(data.name)) {
      const bad = tools.filter((t) => WRITE_TOOLS.includes(t));
      if (bad.length) add(file, `read-only role has write tools: ${bad.join(', ')}`);
    }
    for (const s of asList(data.skills)) {
      if (!skills.has(s)) add(file, `preloads unknown skill "${s}"`);
      else if (skills.get(s).humanOnly) add(file, `preloads "${s}", which is human-only (disable-model-invocation) and can't be preloaded`);
    }
  }
}

// Content hygiene across the harness and initiative docs
for (const f of repoFiles().filter((f) => f.startsWith('.agents/') || f.startsWith('docs/initiatives/') || /(^|\/)AGENTS\.md$/.test(f))) {
  if (!/\.(md|ya?ml|json|mjs|js)$/.test(f)) continue;
  const text = read(f);
  for (const { re, why } of FORBIDDEN) if (re.test(text)) add(f, why);
}

// Claude Code links point at the source of truth
for (const [link, target] of [['.claude/skills', '../.agents/skills'], ['.claude/agents', '../.agents/agents']]) {
  const st = fs.lstatSync(path.join(ROOT, link), { throwIfNoEntry: false });
  if (st && !st.isSymbolicLink()) add(link, `is a real folder; it should be a symlink to ${target} (npm run harness:sync)`);
}

if (problems.length === 0) {
  console.log(`harness-lint: ok (${skills.size} skills, ${agentNames.size} agents)`);
  process.exit(0);
}
console.log(`harness-lint: ${problems.length} problem(s)\n${problems.join('\n')}`);
process.exit(1);
