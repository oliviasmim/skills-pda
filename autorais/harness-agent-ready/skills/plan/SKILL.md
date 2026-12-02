---
name: plan
description: Turn a free-text intent or an existing task into a task file with an interface-first plan, creating the initiative folder and workflow.yaml if missing. Use when a human types /plan followed by an intent, a ticket ID or a task path.
disable-model-invocation: true
---

# /plan <intent | TICKET-ID | task path>

## 1. Find or create the task

- Existing task file → use it.
- Ticket ID with no file → create `docs/initiatives/<initiative>/tasks/<TICKET-ID>-<slug>.md` from `docs/initiatives/_template/tasks/TASK-template.md`.
- Free text → ask which initiative it belongs to (list folders in `docs/initiatives/`), then create the task file.

## 2. If the initiative has no `workflow.yaml`, propose one

Copy `docs/initiatives/_template/workflow.yaml`. Ask at most four questions, each with a default so the human can just press enter:

1. Profile: `assisted`, `semi` or `autonomous`? (default: the tier default from `.agents/workflows/autonomy.yaml`)
2. Extra gates beyond the profile? (default: none)
3. Run release-watcher after merge? (default: yes if the task mentions a flag or rollout)
4. Jira project key and epic? (default: parsed from the ticket ID)

Never put account IDs, tokens or absolute paths in workflow.yaml. Those come from CI variables.

## 3. Plan → subagent `planner`

Pass the task file path. Show the human the planner's **Interface**, **Files** and **Risks** sections.
Stop. Planning is done when a human says the interface is right. Implementation is `/ship`.
