# Domain map

Scopes are fracture planes: each `scope:*` tag maps to one owning team, and module boundaries keep scopes from importing each other.
If two scopes keep changing together, the boundary is in the wrong place. Re-cut the scopes; don't add an exception.

| Scope tag | Libs | Owning team | Team type | Tier default |
|---|---|---|---|---|
| `scope:cart` | `libs/cart/*` | team-a | stream-aligned | yellow (data-access: red) |
| `scope:checkout` | `libs/checkout/*` | team-b | stream-aligned | yellow (payments: red) |
| `scope:catalog` | `libs/catalog/*` | discovery | stream-aligned | yellow |
| `scope:shared` | `libs/shared/*` | platform / design system | platform | red |
| `scope:sandbox` | `apps/playground` | anyone | n/a | green (never deployed) |
| harness | `.agents/`, `tools/`, CI config | platform / DX | enabling | red |

Owners are mirrored in `CODEOWNERS`. When this table and CODEOWNERS disagree, CODEOWNERS is right and this file is a bug.
