---
name: copy-change
description: Change user-facing text on behalf of a non-technical contributor, in every locale, with before/after screenshots and a plain-language PR. Use when a human types /copy-change or an issue labelled lane::copy is assigned to the agent.
disable-model-invocation: true
---

# /copy-change "<where>" "<new text>"

This lane is tier green. You may touch only `libs/*/i18n/**` and `*.stories.tsx` files. `pr-policy` fails the PR otherwise.

1. Find the string. Search the locale files for the current text, not for a key name: `grep -rn "<current text>" libs/*/i18n/`.
   Several matches → list them with the story that renders each and ask which one.
2. Change it in every locale file. If you can't translate confidently, set the other locales to the pt-BR text and add
   `needs-translation` to the PR labels. Never leave a key missing.
3. Check length. If the component's story has a `maxChars` arg or the key has a length budget in `i18n/budgets.json`, respect it.
4. Run `npm run verify:full -- --projects=<lib with the story>`. The story test catches truncation and a11y regressions.
5. Open the PR with the agent template. In "What changed" write one sentence a non-engineer understands, then before/after
   screenshots for each locale. Assign the issue author as reviewer.

Don't change component code, props or layout in this lane. If the text can't fit without a layout change, stop and say so in the issue.
