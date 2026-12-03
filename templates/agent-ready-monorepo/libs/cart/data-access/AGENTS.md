# cart/data-access

Server state for the cart: HTTP calls, DTO → domain mapping, query keys, API version routing. Tier **red**.
Tags: `type:data-access`, `scope:cart`. Decisions: ADR-0005 (contracts), `docs/initiatives/cart-api-v2/`.

## Public API (`src/index.ts`)

- `cartQueries` — query option factories: `detail(cartId)`, `summary(cartId)`
- `useCartItemActions(itemId)` — add, update quantity, remove, with optimistic updates
- `Cart`, `CartItem`, `CartError` — domain types. Consumers never see DTOs.

Anything not exported from `src/index.ts` is private, including `resolveApiVersion()`.

## Where things are

| Path | Holds |
|---|---|
| `src/generated/` | types generated from the cart API contract. Read-only; run `npx nx run cart-data-access:codegen`. |
| `src/mappers/` | DTO → domain. The only files that import from `generated/`. |
| `src/repository/` | one function per endpoint; URLs built from `resolveApiVersion()`. |
| `src/testing/handlers.ts` | MSW handlers for v1 and v2. Tests and stories everywhere use these. |

## Rules

- `apiV2Enabled` is read in exactly one place: `resolveApiVersion()`.
- Every request sets the `cart.api.version` Sentry tag and adds a breadcrumb.
- Money fields map to `Cents`. Never return floats.
- Tests: `npx nx run cart-data-access:test` (the target sets `TZ=America/Sao_Paulo` and ICU data).
