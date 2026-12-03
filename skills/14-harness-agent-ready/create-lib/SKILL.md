---
name: create-lib
description: Create a new Nx library with the right folder, tags, public API, AGENTS.md and first test or story. Use when a plan calls for a new lib, or when code doesn't fit any existing lib's responsibility.
---

# Create a library

## 1. Decide that you need one

A new lib is a new module boundary. Create one only when the code has a different owner, a different layer, or a different
reason to change than every existing lib. Otherwise add to an existing lib.

## 2. Name and tag it

Folder: `libs/<scope>/<type>-<name>` (data-access is just `libs/<scope>/data-access`).

| type | tag | may depend on |
|---|---|---|
| feature | `type:feature` | feature, ui, data-access, util |
| ui | `type:ui` | ui, util |
| data-access | `type:data-access` | data-access, util |
| util | `type:util` | util |

Scope tag: `scope:<scope>`. Exactly two tags, one of each axis.

## 3. Generate

```bash
npx nx g @nx/react:library --directory=libs/<scope>/<type>-<name> --tags=type:<type>,scope:<scope> --unitTestRunner=vitest --bundler=none
```

Flags change between Nx versions; check `npx nx g @nx/react:library --help` if one is rejected.

## 4. Finish the skeleton

- `src/index.ts` exports only what other libs need. Everything else stays private.
- `AGENTS.md` (≤ 80 lines) with: purpose in one sentence, public API, where state lives, how it's tested, tier.
  Copy the shape of `libs/cart/data-access/AGENTS.md`.
- ui libs: one story file. data-access: an MSW handlers file in `src/testing/`. util: one table-driven test.
- Add the lib to `CODEOWNERS` under its scope's section.

## 5. Verify

`npm run verify`. Module boundaries and docs-check will catch a missing tag or a missing AGENTS.md.
