// Shared helpers for tools/ and .agents/hooks/. No dependencies: these run before `npm ci` finishes and inside hooks.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Run a command and return stdout, or null if it fails. */
export function sh(cmd, args, opts = {}) {
  try {
    return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], ...opts });
  } catch {
    return null;
  }
}

/** Tracked plus untracked-but-not-ignored files, repo-relative with forward slashes. */
export function repoFiles() {
  const out = sh('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard']);
  if (out !== null) return [...new Set(out.split('\0').filter(Boolean))].filter((f) => fs.existsSync(path.join(ROOT, f)));
  // Not a git repo (e.g. a fresh copy of the scaffold): walk the tree.
  const files = [];
  const skip = new Set(['node_modules', '.git', 'dist', '.next', 'coverage', '.nx']);
  (function walk(dir) {
    for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      if (skip.has(entry.name)) continue;
      const rel = dir ? `${dir}/${entry.name}` : entry.name;
      if (entry.isDirectory()) walk(rel);
      else if (entry.isFile()) files.push(rel);
    }
  })('');
  return files;
}

/** Minimal glob: `**` crosses folders, `*` stays inside one, `{a,b}` alternation. */
export function globToRegExp(glob) {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') {
        const slash = glob[i + 2] === '/';
        re += slash ? '(?:.*/)?' : '.*';
        i += slash ? 2 : 1;
      } else re += '[^/]*';
    } else if (c === '{') {
      const end = glob.indexOf('}', i);
      re += '(?:' + glob.slice(i + 1, end).split(',').map(escape).join('|') + ')';
      i = end;
    } else re += escape(c);
  }
  return new RegExp('^' + re + '$');
}
const escape = (s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&');

/** Returns a predicate that is true when a path matches any of the globs. */
export function matcher(globs = []) {
  const res = globs.map(globToRegExp);
  return (file) => res.some((r) => r.test(file));
}

/** YAML-ish frontmatter: scalars, inline lists, block lists, `# comments`. Enough for our files; not a YAML parser. */
export function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return { data: null, body: text };
  const data = {};
  let listKey = null;
  for (const rawLine of m[1].split(/\r?\n/)) {
    const line = stripComment(rawLine);
    if (!line.trim()) continue;
    const item = /^\s+-\s+(.*)$/.exec(line);
    if (item && listKey) {
      const v = item[1].trim().replace(/:$/, '');
      if (!Array.isArray(data[listKey])) data[listKey] = [];
      data[listKey].push(unquote(v));
      continue;
    }
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    const [, key, value] = kv;
    listKey = null;
    if (value === '') {
      data[key] = [];
      listKey = key;
    } else if (/^\[.*\]$/.test(value)) {
      data[key] = value.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean);
    } else data[key] = unquote(value.trim());
  }
  return { data, body: text.slice(m[0].length) };
}
function stripComment(line) {
  let inQuote = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuote) {
      if (c === inQuote) inQuote = null;
    } else if (c === '"' || c === "'") inQuote = c;
    else if (c === '#' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
  }
  return line;
}
const unquote = (s) => s.replace(/^(['"])(.*)\1$/, '$2');

export const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
export const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

/** Keep the lines of a long log that explain a failure. Used by verify and CI. */
export function digest(text, maxLines = 40) {
  const lines = text.split(/\r?\n/);
  const signal =
    /(error|✗|✖|FAIL|failed|RATCHET|BLOCKED|Expected|Received|TS\d{4}|●|violation|not allowed|cannot|must)/i;
  const keep = new Set();
  lines.forEach((l, i) => {
    if (signal.test(l)) for (let j = i; j <= Math.min(i + 2, lines.length - 1); j++) keep.add(j);
  });
  let picked = [...keep].sort((a, b) => a - b).map((i) => lines[i].trimEnd());
  if (picked.length === 0) picked = lines.filter((l) => l.trim()).slice(-maxLines);
  const deduped = picked.filter((l, i) => l !== picked[i - 1]);
  return deduped.length > maxLines
    ? [...deduped.slice(0, maxLines), `… ${deduped.length - maxLines} more lines`].join('\n')
    : deduped.join('\n');
}
