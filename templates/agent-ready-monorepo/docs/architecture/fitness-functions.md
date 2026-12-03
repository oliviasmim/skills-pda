# Fitness functions

Executable checks for the properties this architecture promises. A **gate** blocks the PR; a **trend** is charted and reviewed monthly.
Gate on leading indicators; judge the program by lagging ones (defect rate, lead time, INP in the field).

| ID | Protects | Check | Runs | Kind |
|---|---|---|---|---|
| FF-01 | layer direction and domain isolation | `@nx/enforce-module-boundaries` (in lint) | every PR | gate |
| FF-02 | no file-level cycles | `npx depcruise apps libs --config .dependency-cruiser.cjs` | every PR | gate |
| FF-03 | per-route JS budget | `size-limit` on the Next build output, budget per route | PRs touching apps or ui | gate |
| FF-04 | effects, `any`, suppressions, skipped tests only go down | `node tools/fitness/ratchet.mjs check` | every PR | gate |
| FF-05 | type safety | `tsc` strict + `noUncheckedIndexedAccess` (in typecheck) | every PR | gate |
| FF-06 | no dead code or unused deps | `npx knip` | nightly; PR soft-fail | trend → gate |
| FF-07 | API contracts can't drift | each data-access `codegen` target, then `git diff --exit-code '**/src/generated'` | every PR | gate |
| FF-08 | interaction latency | INP p75 < 200 ms per route from RUM (CrUX or your RUM tool) | daily | trend |
| FF-09 | coupling | median `nx affected` project count per PR; public exports and depth ratio per lib | every PR (recorded) | trend |
| FF-10 | docs match code | `node tools/fitness/docs-check.mjs` | every PR | gate |
| FF-11 | every ui export has stories | `node tools/fitness/story-coverage.mjs` (add when the DS is ready) | every PR | trend → gate |
| FF-12 | harness integrity | `node tools/fitness/harness-lint.mjs` | PRs touching `.agents/` | gate |
| FF-13 | composition over configuration | boolean props per exported component (> 4 flagged) | nightly | trend |
| FF-14 | flags expire | `node tools/fitness/flags-check.mjs` (every flag has owner + expiry; expired = fail) | every PR | gate |
| FF-15 | tests actually assert | Stryker incremental mutation score on red-tier libs | nightly | trend |
| FF-16 | verifiers aren't weakened | `node tools/ci/pr-policy.mjs` (verifier-touch, assertion drop, tier) | every PR | gate |

## Adding one

1. Write an ADR (or extend one) saying what property you're protecting and why.
2. Make the check fail with a message that says how to fix the problem. Agents read that message as instructions.
3. Start as a trend if the codebase doesn't pass yet. Use a ratchet to turn it into a gate without a big-bang cleanup.

## FF-03 example (`.size-limit.json`)

Next.js chunk names include hashes, so budget by glob. Point `path` at wherever your Nx setup writes `.next`:

```json
[
  { "name": "checkout route", "path": "dist/apps/web/.next/static/chunks/app/checkout/**/*.js", "limit": "120 kB" },
  { "name": "shared framework", "path": "dist/apps/web/.next/static/chunks/framework-*.js", "limit": "60 kB" }
]
```
