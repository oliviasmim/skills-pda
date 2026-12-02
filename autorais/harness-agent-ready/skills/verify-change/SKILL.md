---
name: verify-change
description: Run the repo's verification ladder cheapest-first, read failure-only output, and decide what to fix. Use after any code change, before reporting work as done, and whenever a check, hook or CI job fails.
---

# Verify a change

One command hides the whole ladder. Use it; don't reassemble the ladder by hand.

```bash
npm run verify          # rungs 1–4, affected projects only
npm run verify:full     # rungs 1–6
```

| Rung | What it proves | Typical cost |
|---|---|---|
| 1 typecheck | types and contracts hold | seconds |
| 2 lint | boundaries, effects policy, complexity, hooks rules | seconds |
| 3 unit + integration | behavior of utils, data-access, features (MSW for network) | tens of seconds |
| 4 fitness | ratchets, no new cycles, docs and harness integrity | seconds |
| 5 stories | render, interaction and a11y for every ui state (Storybook + Vitest) | ~1 min |
| 6 e2e | critical journeys in a real browser (Playwright) | minutes |

`tools/verify.mjs` stops at the first failing rung and prints a digest. Fix that rung and re-run. Don't skip ahead.

## Reading failures

- **Type error in a generated file**: the contract changed. Run the lib's `codegen` target; never edit `src/generated/`.
- **`@nx/enforce-module-boundaries`**: you crossed a layer or a scope. Move the shared piece down (to `util-*` or `scope:shared`), don't add an `allow`.
- **`RATCHET FAILED`**: your diff added an `any`, an effect, a suppression or a skipped test. The message lists the file. Remove it.
- **Test failure**: decide first whether the code or the test is wrong. If behavior changed on purpose, the plan says so; update the test and add the commit trailer `Assertions-Removed: <why>` if you removed or weakened any assertion. Otherwise fix the code.

## Looking at the running UI

Use the cheapest tool that answers the question.

1. A story exists → `npx nx run <lib>:test-storybook` (or open the story) before reaching for a browser.
2. Need to drive a page → Playwright CLI with accessibility snapshots, which cost far fewer tokens than screenshots.
3. Need performance, console or network evidence → Chrome DevTools MCP: record a trace, read the insights, check source-mapped errors.
4. Pixel-level look → leave it to the visual diff in CI and say so in the PR.

## Never

- Edit `tools/`, lint configs, CI config or `tools/fitness/baseline.json` to make a check pass. Hooks block it; `pr-policy` blocks the PR.
- `--no-verify`, `it.skip`, `describe.only`, or deleting a failing test.
- Report "done" with a failing rung. Report `BLOCKED` with the digest instead.
