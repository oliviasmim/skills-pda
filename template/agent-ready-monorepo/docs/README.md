# docs

The system of record for decisions, architecture and work in progress. If it isn't in the repo, agents can't see it, and
in six months neither can you.

| Folder | Holds | Read it when |
|---|---|---|
| `adr/` | decisions, their alternatives and how they're enforced | you touch a lib listed in an ADR's `affects:` |
| `architecture/` | layers, scopes, fitness functions, risk tiers | you add a lib, change a boundary, or wonder why a check exists |
| `initiatives/` | one folder per initiative: brief, plan, workflow, tasks | you pick up or plan work |
| `guides/` | how we work: React patterns, reviewing agent PRs, contributing without code | onboarding, or when a review keeps repeating itself |

Generated files (project graph, ADR index) go in `architecture/generated/` and are never edited by hand.
