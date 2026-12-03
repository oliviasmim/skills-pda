# Harness evals

Skills and agents are code that runs on a model, so they regress like code. When you change anything in `.agents/`,
re-run these golden tasks on a throwaway branch and paste the results table into the PR.

Each task in `golden-tasks.yaml` has a prompt and pass criteria that scripts can check. No LLM judges these.

## Run one

```bash
git switch -c eval/<task-id>-$(date +%s) origin/main
claude -p --agent implementer "$(yq '.tasks[] | select(.id=="<task-id>") | .prompt' .agents/evals/golden-tasks.yaml)"
node tools/ci/pr-policy.mjs --base origin/main
npm run verify
git diff --stat origin/main
```

Then check each `pass` line by hand or with the commands listed under it. Throw the branch away afterwards.

## What a result tells you

| Result | Meaning |
|---|---|
| all pass | the change to the harness didn't break known behavior |
| verify passes, a scope or ratchet criterion fails | the agent found a way around a guide; add a sensor |
| verify fails | the skill or agent lost information it needs |

Keep the set small (5–10). Add a task every time an agent does something in a real PR that you never want to see again.
