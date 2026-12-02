# Initiatives

One folder per initiative. Humans write the brief, agents and humans write the plan together, tasks are files.

```
docs/initiatives/<initiative>/
├── brief.md          why, for whom, success criteria (anyone can write this, no code knowledge needed)
├── plan.md           phases, interface decisions, rollout (engineer + planner agent)
├── workflow.yaml     autonomy profile, gates, rollout checks for this initiative (no secrets)
├── references/       anything agents need that isn't code: endpoint maps, migration rules
└── tasks/
    └── <TICKET>-<slug>.md   frontmatter `status: todo | in-progress | done`
```

## Task status

Status is a frontmatter field, not a filename. Renaming files breaks links and makes history noisy.
The PR that completes a task sets `status: done` in the same diff, so the task is done on `main` exactly when it merges.

List open work: `grep -l "status: in-progress" docs/initiatives/*/tasks/*.md`

## Finished initiatives

Set `status: done` in the brief's frontmatter. The gardener moves done initiatives to `docs/initiatives/_archive/` monthly.
