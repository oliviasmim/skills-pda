---
name: ship
description: Take one task from its task file to a reviewed pull request by chaining planner, implementer, verifier and reviewer under the autonomy profile for its risk tier. Use when a human types /ship followed by a task ID or task file path.
disable-model-invocation: true
---

# /ship <TASK-ID | path to task file>

You coordinate. You write no product code yourself. This is the only orchestrator in the repo.

## 0. Resolve

1. Find the task: `docs/initiatives/*/tasks/<TASK-ID>*.md`. Read it, then the initiative's `brief.md`, `plan.md` and `workflow.yaml` (if present).
2. Resolve the profile: `.agents/workflows/autonomy.yaml` invariants, then task frontmatter `profile:`, then initiative `workflow.yaml`, then the tier default.
3. Branch from the target branch: `git switch -c feat/<TASK-ID>-<slug>`. Never commit on `main`.
4. Set the task frontmatter `status: in-progress` and commit it as the first commit on the branch.

## 1. Plan → subagent `planner`

Pass the task file path. The planner appends a `## Plan` section to the task file and returns its tier:
`node tools/ci/pr-policy.mjs --tier-only --files <comma-separated files from the plan>`.

If the profile has `plan_approval`: show the plan's **Interface** and **Files** sections and stop until a human approves.

## 2. Implement → subagent `implementer`

Pass: the task file path and the approved plan. Expect `IMPLEMENTED` (files, verify summary) or `BLOCKED` (reason).
Retry budget: `retries.implement`. If the same failure returns after two different fixes, stop and escalate with both attempts.

## 3. Verify → subagent `verifier` (fresh context)

It runs `npm run verify`, plus `-- --full` when the plan touches ui, feature or app paths.
On failure, send only the verifier's digest back to step 2. Don't forward full logs.

## 4. Review → subagent `reviewer` (fresh context, different model)

Blocking findings go back to step 2 and count as a retry. Non-blocking findings go into the PR description.

## 5. Push and open the PR (only if `push` and `open_pr` are in the profile)

1. In the task file set `status: done` and tick the acceptance criteria that are met. It becomes true on `main` exactly when the PR merges.
2. Stage explicit paths: `git add <file> <file>`. Conventional commit: `feat(<TASK-ID>): <what changed>`.
3. If the profile has `pre_push_review`: show `git diff --stat` and the reviewer summary, then stop until approved.
4. `git push -u origin HEAD`
5. `gh pr create --title "feat(<TASK-ID>): <summary>" --body-file <filled .github/pull_request_template.md> --base main`

From here CI takes over: `pr-policy` labels the tier, `jira-sync` moves the ticket, a failing pipeline writes a digest.
Don't poll the pipeline. If the profile has `fix_ci`, a human or the pipeline will hand you the digest.

## 6. Report and stop

Return: PR link, tier, profile, verify summary, reviewer notes, and the one to three things a human must check.
Never merge.
