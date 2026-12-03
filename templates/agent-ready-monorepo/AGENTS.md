# AGENTS.md

This file is a map, not a manual. It stays under 150 lines (`tools/fitness/docs-check.mjs` fails the build otherwise).
Details live next to the code (each lib has its own AGENTS.md) and in `docs/`. Skills in `.agents/skills/` load on demand.

## What this repo is

Next.js (App Router) apps and React libraries in an Nx monorepo. Humans and coding agents work here under the same rules.
Domains and owners: `.agents/context/domain-map.md`. Vocabulary (code names vs. what users see): `.agents/context/glossary.md`.

## The one command

```bash
npm run verify          # typecheck → lint → test → fitness, only for what you changed
npm run verify:full     # + Storybook interaction/a11y tests + Playwright journeys
```

Never call jest, vitest, tsc or eslint directly. The Nx targets carry the env, flags and caching.
Output is failure-only. When something fails, the message tells you how to fix it: follow it.

## Where things are

| Path | What lives there | Rule of thumb |
|---|---|---|
| `apps/<app>/` | Next.js routes, layouts, composition | Thin. If it has logic, it belongs in a lib. |
| `libs/<scope>/feature-*` | screens, orchestration, state wiring | Composes ui + data-access. |
| `libs/<scope>/ui-*` | presentational components | Props in, events out. No effects, no fetching. |
| `libs/<scope>/data-access` | server state, DTO → domain mapping, query keys | Parse at the boundary. Nothing downstream sees DTOs. |
| `libs/<scope>/util-*` | pure functions | No React. Table-driven tests. |
| `libs/shared/*` | design system, cross-domain utils | Owned by platform; changes are tier red. |
| `docs/adr/` | decisions and why | Read the ones whose `affects:` matches libs you touch. |
| `docs/initiatives/` | briefs, plans, tasks | Task status lives in each task file's frontmatter. |
| `.agents/` | skills, subagents, hooks, context | The harness. Changes are tier red. |
| `tools/` | verify runner, fitness functions, CI scripts | Verifiers. Never edit them in the same PR as product code. |

## Golden rules

Each rule is enforced by a machine; the enforcer is in brackets. If a rule blocks you, the rule wins until a human changes it.

1. Import a lib only through its `src/index.ts`. [`@nx/enforce-module-boundaries`]
2. Dependencies point down: app → feature → (ui | data-access) → util. [module boundaries]
3. Domains don't import each other. Share through `scope:shared`. [module boundaries]
4. No `useEffect` in ui libs. In feature libs, only to sync with an external system. [ESLint + ratchet, ADR-0004]
5. No `any`, no `@ts-ignore`. Use `unknown` and narrow; `@ts-expect-error` needs a reason. [ESLint + ratchet]
6. API types are generated from the contract, never hand-written. Files in `src/generated/` are read-only. [codegen check + hook, ADR-0005]
7. Money is integer centavos. Format only at the edge with `formatBRL()` from `libs/shared/util-format`. [review + types]
8. Every exported ui component has a story per meaningful state. [fitness FF-11]
9. Search before you create: check `libs/shared/` and the design system before writing a helper or component. [reviewer agent + knip]
10. Agents never merge, never `--no-verify`, never force-push, never edit verifiers in the same PR as code. [hooks + `tools/ci/pr-policy.mjs`]

## Before you change code

- Read the AGENTS.md of every lib you will touch. The nearest one to the file wins.
- Find relevant decisions: `grep -l "libs/cart" docs/adr/*.md`
- More than one file, or any red-tier path (`docs/architecture/risk-tiers.md`): plan first with `/plan`.
- Design the interface before the implementation: types, public exports, story names. Then code, then verify.

## Changing tests

A test changes only when the behavior it describes changes on purpose. Removing or weakening an assertion
requires a commit trailer `Assertions-Removed: <why>`; `pr-policy` blocks the PR otherwise.

## Skills

Model-invoked: `verify-change`, `react-component`, `create-lib`, `write-adr`, `api-version-migration`.
Human-invoked (side effects): `/ship`, `/plan`, `/copy-change`, `/garden`.

## Autonomy

Your autonomy depends on the risk tier of the paths you touch, not on who you are.
Profiles and invariants: `.agents/workflows/autonomy.yaml`. Tiers: `docs/architecture/risk-tiers.md`.

## When you learn something

If the same correction happens twice, it belongs in the harness, in this order of preference:
lint rule → fitness function → hook → skill → a line in an AGENTS.md. Prose is the last resort.
