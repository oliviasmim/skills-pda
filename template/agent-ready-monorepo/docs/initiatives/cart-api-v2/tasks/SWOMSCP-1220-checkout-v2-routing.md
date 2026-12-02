---
status: todo
ticket: SWOMSCP-1220
profile: null
---

# SWOMSCP-1220 Route CheckoutService cart calls through v2 behind the flag

## Goal

`CheckoutService` builds cart URLs from `resolveApiVersion()` instead of a hardcoded `/v1/carts`.

## Acceptance criteria

- [ ] Flag on → `/v2/carts/:id`; flag off → `/v1/carts/:id`. Both covered by MSW-backed tests.
- [ ] `cart.api.version` Sentry tag and a breadcrumb per request.
- [ ] No consumer of `Cart` changes.

## Notes

- Phase 1 of `api-version-migration`.
- Tests run through `npx nx run cart-data-access:test` (the target sets `TZ` and ICU data; don't call jest directly).
