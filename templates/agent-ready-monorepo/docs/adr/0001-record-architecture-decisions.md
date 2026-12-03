---
status: accepted
date: 2026-10-21
affects: ["**"]
enforced-by: [FF-10 docs-check]
supersedes: null
---

# 0001. Record decisions as ADRs, each with its enforcement

## Context

Agents and new teammates repeat old debates because the reasons for past decisions live in chat threads nobody can see.
Decisions written down without a check erode silently.

## Options

### A. ADRs in the repo, with `affects:` and `enforced-by:`
Searchable by path, reviewed like code, and each one names the check that keeps it true.

### B. Decisions in a wiki
Easier to write; invisible to agents; goes stale without anyone noticing.

## Decision

A. A decision that matters enough to argue about matters enough to sit next to the code.

## Enforcement

`tools/fitness/docs-check.mjs` fails if an ADR lacks `status`, `date`, `affects` or `enforced-by`, or if a markdown link in `docs/` is broken.

## Consequences

Writing an ADR takes about 20 minutes. "Enforced by: none" becomes a visible signal that a decision is fragile.
