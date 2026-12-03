# Risk tiers

Autonomy follows blast radius. The tier of an PR is the highest tier of any file it touches.
The path mapping lives in `tools/ci/risk-tiers.json` (machine-read); this page explains it.

| Tier | Typical paths | Who may author | Who approves | Default profile |
|---|---|---|---|---|
| green | `libs/*/i18n/**`, `*.stories.tsx`, `docs/**`, `apps/playground/**` | anyone, including non-engineers, and agents | path owner (designer, UX writer, PM) | autonomous |
| yellow | `libs/*/ui-*/**`, `libs/*/feature-*/**`, `libs/*/util-*/**`, `apps/*/app/**` | engineers and agents | one engineer in CODEOWNERS | semi |
| red | `libs/*/data-access/**`, `libs/shared/**`, `libs/payments/**`, `libs/auth/**`, `tools/**`, `.agents/**`, CI, lint and build config, `package.json` | engineers; agents propose | two engineers in CODEOWNERS | assisted |

## What the tier changes

- **Gates**: which human approvals the agent stops for (`.agents/workflows/autonomy.yaml`).
- **Review depth**: green reviews the visible result; red reviews the interface and the failure modes.
- **Label**: CI adds `tier::green|yellow|red` so reviewers can filter.

## Verifier changes are always separate

An PR that changes both product code and a verifier (`tools/`, lint config, CI, hooks, ratchet baseline) fails `pr-policy`.
Split it. This stops an agent from loosening a check in the same breath as the code that needed it loosened.
