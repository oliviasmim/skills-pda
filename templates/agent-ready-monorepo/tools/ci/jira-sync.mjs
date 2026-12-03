#!/usr/bin/env node
// Moves the Jira ticket and comments on it when PR and pipeline events happen. Deterministic: no model involved.
// The only part that benefits from a model is a human-readable failure summary, which CI can pass in with --digest-file.
//
//   node tools/ci/jira-sync.mjs <pr_opened|pipeline_passed|pipeline_failed|merged> [--key KEY-123] [--digest-file f] [--dry-run]
import fs from 'node:fs';
import { read, sh } from '../lib/repo.mjs';

const [event, ...rest] = process.argv.slice(2);
const opt = (n) => {
  const i = rest.indexOf(`--${n}`);
  return i >= 0 ? rest[i + 1] : undefined;
};
const dryRun = rest.includes('--dry-run');
const cfg = JSON.parse(read('tools/ci/jira.config.json'));

if (!cfg.comments[event]) {
  console.error(`jira-sync: unknown event "${event}". Use one of: ${Object.keys(cfg.comments).join(', ')}`);
  process.exit(2);
}

const branch = process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || (sh('git', ['rev-parse', '--abbrev-ref', 'HEAD']) || '').trim();
const key = opt('key') || /[A-Z][A-Z0-9]+-\d+/.exec(branch)?.[0];
if (!key) {
  console.log(`jira-sync: no ticket key in branch "${branch}"; nothing to do.`);
  process.exit(0);
}

const vars = {
  pr_url: process.env.PR_URL
    ? process.env.PR_URL
    : '(PR link unavailable)',
  digest: opt('digest-file') && fs.existsSync(opt('digest-file')) ? fs.readFileSync(opt('digest-file'), 'utf8').slice(0, 3000) : '',
};
const body = cfg.comments[event].replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') + `\n\n— ${cfg.footer}`;
const transition = cfg.transitions[event];

const { JIRA_BASE_URL, JIRA_EMAIL, JIRA_TOKEN } = process.env;
if (dryRun || !JIRA_BASE_URL || !JIRA_EMAIL || !JIRA_TOKEN) {
  console.log(`jira-sync (dry run${dryRun ? '' : ': JIRA_* variables not set'}): ${key} ${event}${transition ? ` → transition ${transition}` : ''}\n${body}`);
  process.exit(0);
}

const headers = {
  Authorization: `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_TOKEN}`).toString('base64')}`,
  'Content-Type': 'application/json',
  Accept: 'application/json',
};
const api = (p, payload) => fetch(`${JIRA_BASE_URL}/rest/api/2/issue/${key}/${p}`, { method: 'POST', headers, body: JSON.stringify(payload) });

// Jira being down must never fail a pipeline: log and exit 0.
try {
  const c = await api('comment', { body });
  console.log(`jira-sync: comment on ${key} → ${c.status}`);
  if (transition) {
    const t = await api('transitions', { transition: { id: transition } });
    console.log(`jira-sync: transition ${transition} on ${key} → ${t.status}${t.status >= 400 ? ' (ticket may already be past this state)' : ''}`);
  }
} catch (err) {
  console.log(`jira-sync: failed (${err.message}); continuing.`);
}
