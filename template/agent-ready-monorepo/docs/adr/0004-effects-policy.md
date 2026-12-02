---
status: accepted
date: 2026-10-21
affects: [libs/*/ui-*, libs/*/feature-*, apps/**]
enforced-by: [FF-04 ratchet use-effect-in-feature, eslint no-restricted-syntax in ui libs, react-hooks/set-state-in-effect]
supersedes: null
---

# 0004. Effects only synchronize with external systems; none in ui libs

## Context

Most effects in our codebase compute derived state, react to events after the fact, or fetch data. Each causes an extra render,
a stale frame, or a race, and each is hard to test. Agents copy the pattern because it's the most common one in the code they read.

## Options

### A. Guideline only
Already tried; the effect count kept growing.

### B. Ban in ui libs, justify in feature libs, ratchet the total
ui components become pure functions of props. Feature libs keep effects for real external systems. The count can only go down.

## Decision

B, with the replacements listed in `docs/guides/react-patterns.md` §2.

## Enforcement

- `libs/*/ui-*/**`: `no-restricted-syntax` on `useEffect` and `useLayoutEffect` calls (error).
- Everywhere: `react-hooks/set-state-in-effect` (error), from the React Compiler lint rules.
- `libs/*/feature-*/**`: ratchet `use-effect-in-feature` in `tools/fitness/ratchets.json`.

## Consequences

Design-system primitives that genuinely need an effect (focus traps, measuring) live in `libs/shared/ui-primitives`,
which is exempt and owned by platform.
