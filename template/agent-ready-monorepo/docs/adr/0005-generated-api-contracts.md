---
status: accepted
date: 2026-10-21
affects: [libs/*/data-access]
enforced-by: [FF-07 codegen diff check, guard-paths hook on src/generated]
supersedes: null
---

# 0005. API types are generated or type-tested, never hand-aligned

## Context

During the cart API v2 migration, a `contract-validator` agent compared our hand-written types with a reference repo field by field.
That catches drift only when someone remembers to run the agent, and it costs a model call each time.

## Options

### A. Validate drift with an agent
Detects drift, sometimes. Non-deterministic.

### B. Generate types from the backend's OpenAPI into `src/generated/`
Drift is impossible: the types are the contract. CI regenerates and fails on any diff.

### C. Where there's no OpenAPI: type tests
`expectTypeOf<Ours>().toMatchTypeOf<Reference>()` in `*.test-d.ts`, run by Vitest typecheck on every verify.

## Decision

B when the backend publishes a spec, C otherwise. Agents stop validating contracts; the compiler does it.

## Enforcement

- `codegen` target per data-access lib; CI runs it and `git diff --exit-code libs/*/data-access/src/generated` (FF-07).
- `guard-paths` hook blocks edits to `src/generated/`.

## Consequences

Mappers in `data-access` become the only place DTO shapes are visible. Consumers keep stable domain types across API versions.
