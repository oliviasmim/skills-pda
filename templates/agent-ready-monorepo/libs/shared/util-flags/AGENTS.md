# shared/util-flags

Feature-flag registry and typed accessors. Tier **red**. Tags: `type:util`, `scope:shared`.

- `src/registry.json` lists every flag with `owner`, `expires` and `ticket`. `tools/fitness/flags-check.mjs` (FF-14) fails on
  missing fields, expired flags, and flags used in code but not registered.
- Read flags with `isEnabled('<name>')` or `useFlag('<name>')` so the check can find them.
- Removing a flag: delete the dead branch, the registry entry and the remote flag in the same PR.
