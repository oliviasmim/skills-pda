---
name: api-version-migration
description: Migrate a data-access lib from one backend API version to another behind a feature flag, in four phases (contract, switch, observe, clean up). Use when a task in docs/initiatives belongs to an API migration, for example cart API v1 to v2.
---

# API version migration

Everything specific to one migration (endpoints, flag name, reference repo, files in scope) lives in the initiative folder,
not here: `docs/initiatives/<initiative>/brief.md` and its `references/`. Read those first.

## Phase 0: Contract

Goal: the new version's types exist and compile, and drift is impossible rather than detected.

1. If the backend publishes OpenAPI: add or update the lib's `codegen` target and run it. Types land in `src/generated/`.
2. If it doesn't: add type tests in `src/contract.test-d.ts` that compare our domain types with the reference DTOs
   (`expectTypeOf<CartResponse>().toMatchTypeOf<CartResponseDto>()`). They run on every `verify`.
3. Extend the mapper (`src/mappers/`) so the domain type is unchanged for consumers. New fields are optional until Phase 3.

## Phase 1: Switch behind the flag

1. One place decides the version: `resolveApiVersion()` in the data-access lib reads the flag. No other file reads it.
2. Each repository function builds its URL from that version. Callers don't know a version exists.
3. Tests: flag on → new endpoint and new response shape; flag off → old endpoint (rollback path). Both against MSW handlers.

## Phase 2: Observe

1. Tag calls at the boundary: `Sentry.setTag('<domain>.api.version', version)` and a breadcrumb per request.
2. Ask `release-watcher` for monitor definitions (error rate, p95 latency, zero traffic) for the new endpoints.
3. Rollout steps and their checks are listed in the initiative's `workflow.yaml`.

## Phase 3: Clean up

1. Remove the old branch, the flag read and the old types in one PR.
2. Make Phase-0 optional fields required where the new contract guarantees them.
3. Delete the flag from the flag registry; FF-14 will fail if you forget.

## Scope

Only files under the data-access lib named in the task, its tests, and the flag registry. If the plan needs anything else,
stop and ask; that usually means the boundary was wrong.
