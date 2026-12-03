# The harness

Everything an agent needs to work here that isn't product code. Owned by the platform/DX group; every change here is tier red.

An agent is a model plus a harness. The harness has two halves:

- **Guides** steer before the agent acts: AGENTS.md files, `context/`, skills.
- **Sensors** observe after it acts: hooks, `npm run verify`, fitness functions, the reviewer subagent.

Prefer sensors that are deterministic (they run in milliseconds and can't be argued with) over sensors that are inferential
(LLM review: slower, non-deterministic, advisory only).

## What goes where

Ask these in order and stop at the first yes.

| Question | It is a… | Lives in |
|---|---|---|
| Must it hold every time, with no judgment, and can a static check see it? | lint rule or fitness function | `eslint.config.mjs`, `tools/fitness/` |
| Must it hold every time at the moment a tool is used? | hook | `.agents/hooks/` |
| Is it a decision with trade-offs someone will question later? | ADR | `docs/adr/` |
| Is it a fact about one lib? | nested AGENTS.md | `libs/<scope>/<lib>/AGENTS.md` |
| Is it a fact about the domain or the team? | context | `.agents/context/` |
| Is it a fact every session needs? | a line in the root AGENTS.md | `AGENTS.md` (budget: 150 lines) |
| Is it a repeatable procedure a human starts and that has side effects? | user-invoked skill | `.agents/skills/<name>/` with `disable-model-invocation: true` |
| Is it a repeatable procedure the model should find by itself? | skill | `.agents/skills/<name>/` |
| Does it need a fresh context, or independence from whoever wrote the code? | subagent | `.agents/agents/` |

### Why there is no `commands/` folder

A command is a skill that only a human may trigger. Claude Code and Cursor both express that with
`disable-model-invocation: true`, and both load skills from a skills folder, not a commands folder. A separate folder would be
a distinction the tools can't see. The flag is the real interface.

## Layout

```
.agents/
├── context/      facts: glossary, domain map, golden principles
├── skills/       procedures: SKILL.md + optional references/ and scripts/
├── agents/       roles: planner, implementer, reviewer, verifier, gardener, release-watcher
├── hooks/        deterministic guards wired into tool calls
├── workflows/    autonomy.yaml: profiles, gates, retries, invariants
└── evals/        golden tasks to re-run whenever a skill or agent changes
```

## Tool compatibility (checked October 2026)

| | Claude Code | Codex | Cursor |
|---|---|---|---|
| `AGENTS.md` (root + nested) | read when a folder has no CLAUDE.md (2.1.277+); root CLAUDE.md imports it | native | native |
| `.agents/skills/` | via symlink `.claude/skills` | native | native |
| `.agents/agents/` | via symlink `.claude/agents` (frontmatter is Claude Code's) | own format | own format |
| hooks | `.claude/settings.json` | own config | own config |

Run `npm run harness:sync` after cloning. It creates the `.claude/` symlinks. The bodies of skills and agents are plain markdown and
portable; only frontmatter fields differ between tools.

## Rules for the harness itself

- One role per agent, one procedure per skill. If two files describe the same flow, delete one.
- No absolute paths, no personal account IDs, no tokens. Config goes in `docs/initiatives/<x>/workflow.yaml` or env vars.
  `tools/fitness/harness-lint.mjs` fails on `/Users/`, `/home/` and Atlassian account IDs.
- Tool lists are least-privilege. A rule like "never edit code" is enforced by leaving Edit and Write out of `tools:`, not by prose.
- A step with no judgment in it (polling CI, moving a Jira ticket) is a script, not an agent.
- When you change a skill or agent, re-run the golden tasks in `evals/` and note the result in the PR.
