---
status: accepted
date: 2026-10-21
affects: [libs/**, apps/**]
enforced-by: [FF-01 enforce-module-boundaries, FF-02 no-circular]
supersedes: null
---

# 0003. Libs are layered by `type:` and partitioned by `scope:`

## Context

Without boundaries, every change ripples. In a monorepo the coupling between projects, not complexity inside a function,
is what makes changes expensive and reviews slow. Teams also need code ownership that matches how they're organized.

## Options

### A. Free-form libs, conventions in docs
Cheap to start. Erodes with every deadline; agents follow whatever pattern they saw last.

### B. Two tag axes enforced by lint
`type:` (app, feature, ui, data-access, util) gives the layer direction. `scope:` maps to an owning team. Domains share only through `scope:shared`.

## Decision

B. The tag rules are the executable version of our team boundaries: a stream-aligned team owns a scope, the platform team owns `scope:shared`.

## Enforcement

`@nx/enforce-module-boundaries` in `eslint.config.mjs` (FF-01), file-level cycles via dependency-cruiser (FF-02),
and the median `nx affected` blast radius tracked per PR (FF-09).

## Consequences

Some code will need to move down a layer before it can be shared. If two scopes keep changing together (cross-scope change
coupling), the scopes are cut wrong; re-cut them rather than adding exceptions.
