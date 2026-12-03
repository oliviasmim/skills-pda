#!/usr/bin/env node
// FF-10: docs match the code. Mechanical doc-drift detection; the gardener fixes what this finds.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, exists, parseFrontmatter, read, repoFiles } from '../lib/repo.mjs';

const BUDGETS = { 'AGENTS.md': 150, 'CLAUDE.md': 40, nested: 80 };
const ADR_STATUS = new Set(['proposed', 'accepted', 'superseded', 'deprecated']);
const files = repoFiles();
const problems = [];
const add = (file, msg, fix) => problems.push({ file, msg, fix });

const ignoreFile = 'tools/fitness/docs-check.ignore';
const ignored = new Set(
  exists(ignoreFile)
    ? read(ignoreFile).split('\n').map((l) => l.replace(/#.*/, '').trim().replace(/\/+$/, '')).filter(Boolean)
    : [],
);

// 1. Instruction files stay small. Context is a budget.
for (const f of files.filter((f) => /(^|\/)(AGENTS|CLAUDE)\.md$/.test(f))) {
  const lines = read(f).split('\n').length;
  const name = path.basename(f);
  const limit = f.includes('/') ? BUDGETS.nested : BUDGETS[name];
  if (lines > limit)
    add(f, `${lines} lines, budget ${limit}`, 'Move reference material into a skill or docs/ and link to it.');
}

// 2. Every lib explains itself.
if (exists('libs')) {
  for (const scope of fs.readdirSync(path.join(ROOT, 'libs'), { withFileTypes: true })) {
    if (!scope.isDirectory()) continue;
    for (const lib of fs.readdirSync(path.join(ROOT, 'libs', scope.name), { withFileTypes: true })) {
      if (!lib.isDirectory()) continue;
      const dir = `libs/${scope.name}/${lib.name}`;
      const isLib = ['project.json', 'package.json', 'src'].some((p) => exists(`${dir}/${p}`));
      if (isLib && !exists(`${dir}/AGENTS.md`) && !exists(`${dir}/README.md`))
        add(dir, 'lib has no AGENTS.md or README.md', 'Add an AGENTS.md (≤ 80 lines): purpose, public API, state, tests, tier.');
    }
  }
}

// 3. Paths and links mentioned in docs exist.
const topLevel = new Set(fs.readdirSync(ROOT).filter((n) => fs.statSync(path.join(ROOT, n)).isDirectory()));
const docFiles = files.filter(
  (f) => f.endsWith('.md') && (/(^|\/)(AGENTS|CLAUDE)\.md$/.test(f) || f.startsWith('docs/') || f.startsWith('.agents/')),
);
for (const f of docFiles) {
  const text = read(f).replace(/```[\s\S]*?```/g, ''); // code blocks hold examples, not claims
  for (const [, raw] of text.matchAll(/`([^`\s]+)`/g)) {
    const p = raw.replace(/^\.\//, '').replace(/[:,.;]+$/, '').replace(/:\d+$/, '').replace(/\/+$/, '');
    if (!p.includes('/') || /[*<>{}$]|:\/\/|^@|^-/.test(p) || p.includes('/generated/')) continue;
    if (!topLevel.has(p.split('/')[0]) || ignored.has(p)) continue;
    if (!exists(p)) add(f, `mentions \`${p}\`, which doesn't exist`, 'Update the doc to the current path, or add the path to tools/fitness/docs-check.ignore if it is planned.');
  }
  for (const [, href] of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const target = path.normalize(path.join(path.dirname(f), href.split('#')[0])).split(path.sep).join('/');
    if (!ignored.has(target) && !exists(target)) add(f, `broken link → ${href}`, 'Fix the link or remove it.');
  }
}

// 4. ADRs carry their metadata, including how they're enforced.
for (const f of files.filter((f) => /^docs\/adr\/\d{4}-.*\.md$/.test(f) && !f.includes('/0000-'))) {
  const { data } = parseFrontmatter(read(f));
  if (!data) {
    add(f, 'ADR has no frontmatter', 'Start from docs/adr/0000-template.md.');
    continue;
  }
  for (const key of ['status', 'date', 'affects', 'enforced-by'])
    if (data[key] === undefined || (Array.isArray(data[key]) && data[key].length === 0))
      add(f, `ADR is missing \`${key}\``, key === 'enforced-by' ? 'Name the rule/check/hook, or write "none: <why>".' : 'See docs/adr/0000-template.md.');
  if (data.status && !ADR_STATUS.has(data.status)) add(f, `unknown status "${data.status}"`, `Use one of: ${[...ADR_STATUS].join(', ')}.`);
}

if (problems.length === 0) {
  console.log(`docs-check: ok (${docFiles.length} docs)`);
  process.exit(0);
}
console.log(`docs-check: ${problems.length} problem(s)`);
for (const p of problems) console.log(`  ${p.file}: ${p.msg}\n    fix: ${p.fix}`);
process.exit(1);
