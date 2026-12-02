---
name: garden
description: Pay down entropy in small, behavior-preserving PRs — dead code, doc drift, lowered ratchets, expired flags, duplicate helpers. Use when a human types /garden or when the weekly scheduled gardening job runs.
disable-model-invocation: true
---

# /garden [category]

Garbage collection for the repo: small, frequent and boring. One category per PR, at most 10 files, no behavior change.

## 1. Find candidates (pick the first category with findings, or the one asked for)

| Category | Find with |
|---|---|
| dead code | `npx knip --reporter compact` |
| doc drift | `node tools/fitness/docs-check.mjs` |
| ratchet headroom | `node tools/fitness/ratchet.mjs report` (files with the most `any`, effects, suppressions) |
| expired flags | `node tools/fitness/flags-check.mjs --expired` |
| duplicate helpers | `npx jscpd libs --min-tokens 60 --reporters console` |

## 2. Fix

- Behavior-preserving only. If a fix needs a test change, it isn't gardening; open an issue instead.
- Prefer deleting to editing. Prefer the shared helper to the local copy.
- Docs: change the doc to match the code, unless the code violates an ADR; then open an issue.

## 3. Prove it

1. `npm run verify`
2. `node tools/fitness/ratchet.mjs update` to lock in any counts that went down. This is the one time a baseline change is expected;
   the PR must contain nothing but the cleanup and the lowered baseline.
3. Title: `chore(garden/<category>): <what>`. Body: the command output before and after.

Gardening PRs are tier green when they touch only docs, tier yellow otherwise.
