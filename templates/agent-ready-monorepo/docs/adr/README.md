# Architecture Decision Records

One file per decision, numbered, never rewritten. A changed mind is a new ADR with `supersedes:`.
Each ADR declares `affects:` (globs of libs) so agents can find the decisions that apply to the files they touch,
and `enforced-by:` so we know what keeps it true.

| # | Decision | Status | Enforced by |
|---|---|---|---|
| [0001](0001-record-architecture-decisions.md) | Record decisions as ADRs with enforcement | accepted | docs-check (FF-10) |
| [0002](0002-agents-folder-is-the-harness.md) | `.agents/` is the tool-agnostic source of truth for the harness | accepted | harness-lint (FF-12) |
| [0003](0003-layered-libs-and-two-tag-axes.md) | Libs are layered by `type:` and partitioned by `scope:` | accepted | module boundaries (FF-01) |
| [0004](0004-effects-policy.md) | Effects only synchronize with external systems; none in ui libs | accepted | ESLint + ratchet (FF-04) |
| [0005](0005-generated-api-contracts.md) | API types are generated or type-tested, never hand-aligned | accepted | codegen diff check (FF-07) |

Find the ADRs for a path: `grep -l "libs/cart" docs/adr/*.md`
