# Contributing (engineers)

## The loop

```
intent → /plan → approve interface → /ship → verify → reviewer agent → PR → human review → merge → release-watcher → learn
```

You can run any step yourself instead of the agent. The checks are the same either way.

## Daily commands

| Command | Does |
|---|---|
| `npm run verify` | the ladder for what you changed |
| `npm run verify:full` | plus stories and Playwright journeys |
| `npm run fitness:report` | which files carry the most `any`, effects and suppressions |
| `npm run harness:sync` | links `.agents/` into `.claude/` after clone |

## Conventions

- Branches `feat/<TICKET>-<slug>`, commits `feat(<TICKET>): …` (conventional commits).
- One task per PR. The task file's `status: done` is part of the PR.
- New lib: `create-lib` skill. New decision: `write-adr` skill.

## Owning the harness

`.agents/` and `tools/` are code. They get PRs, review and evals (`.agents/evals/`). When an agent does something in a real PR
you never want to see again, add a golden task that would have caught it, then fix the guide or add the sensor.

Spend some time every sprint on strategic work: deepening a module, removing a layer, lowering a ratchet. The gardener
handles the small pieces; the design improvements need you.
