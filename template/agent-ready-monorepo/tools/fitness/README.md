# Fitness functions

Executable checks for architectural properties. Catalog and rationale: `docs/architecture/fitness-functions.md`.

| Script | ID | What it fails on |
|---|---|---|
| `ratchet.mjs check` | FF-04 | a ratcheted count (`any`, suppressions, effects in features, skipped tests, internal mocks, ticketless TODOs) rose |
| `docs-check.mjs` | FF-10 | AGENTS.md over budget, lib without AGENTS.md/README, backticked path or markdown link that doesn't exist, ADR frontmatter missing |
| `harness-lint.mjs` | FF-12 | malformed skill or agent, missing least-privilege `tools:`, write tools on read-only roles, absolute paths or account IDs, duplicate names |
| `flags-check.mjs` | FF-14 | flag without owner or expiry, expired flag, flag used in code but not registered |
| `../ci/pr-policy.mjs` | FF-16 | verifier and code changed together, assertions removed or weakened without a trailer, lane scope violated |

All scripts are dependency-free Node (≥ 20), print fix hints written for agents, and exit non-zero on failure.

## First run in an existing repo

```bash
node tools/fitness/ratchet.mjs update    # snapshot today's counts as the baseline
git add tools/fitness/baseline.json      # commit it in its own PR
```

From then on CI runs `check`, and every PR that lowers a count should run `update` to lock the gain in.

`docs-check.ignore` lists paths the docs mention on purpose that don't exist yet (planned libs, generated output). Keep it short.
