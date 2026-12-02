# Contributing without writing code

You can change the product through five lanes. Each lane touches a narrow set of files and comes with a check that shows the
change is safe, so you don't need to know React to contribute. Engineers still own everything outside the lanes.

| Lane | You change | Start from | What you get back | Who approves |
|---|---|---|---|---|
| Copy | text people read in the app | issue template **copy-change** | before/after screenshots per language, a length check | UX writing owner |
| Visual tweak | design-token values or a component variant inside the design system | issue template **ui-tweak** | Storybook link and a visual diff | design-system owner |
| Prototype | anything, inside `apps/playground` | `/plan prototype: <idea>` | a preview URL; it can never be shipped by accident | nobody needed |
| Spec | what should be built and how we'll know it works | `docs/initiatives/_template/brief.md` | the acceptance criteria turned into tests | PM and the owning engineer |
| Bug report | something broken | issue template **bug-report** | a reproduction in a real browser and a failing test attached | owning engineer |

## How it works

1. Open an issue from the template. No local setup.
2. Add the label `agent::go`. A cloud agent picks it up (your org's runner: Claude Code in CI, Codex cloud or similar).
3. You get a pull request with a plain-language summary, screenshots and a preview link.
4. Review what you know: the words, the look, the behavior. The engineering checks already ran.
5. The path owner merges.

## What can't go wrong

- In a lane, the agent may change only that lane's files. `pr-policy` fails the PR otherwise, and it moves to an engineer.
- Prototype code can't be imported by production code. A boundary rule blocks it.
- Anything that touches logic, data or payments is yellow or red tier, so an engineer must approve it.

## Tips

- Paste a screenshot of where the text or element appears. It saves a round of questions.
- One change per issue. Small PRs get reviewed the same day.
- If the result looks wrong, comment on the PR in plain words. The agent reads review comments.
