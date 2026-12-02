# Reviewing agent PRs

Machines already checked types, lint, boundaries, ratchets, tests and policy. Spend your attention on what they can't judge.

## Read in this order

1. **Task and acceptance criteria.** Does the PR do this, and only this?
2. **Interface.** New or changed exports, props and types. Is each new interface smaller than what it hides?
3. **The reviewer agent's "HUMAN SHOULD CHECK" list.** Start there.
4. **Tests.** Would they fail if the behavior broke? Watch for assertions on mocks and weakened matchers.
5. **The rest of the diff**, quickly.

## Red flags

| You see | Ask |
|---|---|
| a new helper or component | does `libs/shared/` already have one? |
| a new `useEffect` | which external system does it sync with? |
| a test file changed alongside the code it tests | did behavior change on purpose? Is there an `Assertions-Removed:` trailer? |
| an import across scopes that lint allowed | is an `allow` entry hiding it? |
| a large diff for a small task | was the plan's file scope respected? |

## Turn repeated comments into rules

If you leave the same comment twice, open a harness PR instead of leaving it a third time.
Order of preference: lint rule → fitness function → hook → skill → a line in an AGENTS.md.
