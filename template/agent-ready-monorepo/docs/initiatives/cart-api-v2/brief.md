---
status: active
owner: team-a
jira_epic: SWOMSCP-1200
---

# Cart API v1 → v2

Example initiative migrated from the `.agent/specs/cart-api-v2-migration/` layout. Replace the details with the real ones.

## Problem

The cart in the consumer web app still calls `/v1/carts`. The backend has shipped `/v2/carts` with a new response shape, and v1 is scheduled for removal.

## Outcome

Every cart call goes through v2, behind `apiV2Enabled`, with no change customers can see and a one-flag rollback until cleanup.

## Success criteria

- v2 error rate at or below v1's during each rollout step (release-watcher compares by `cart.api.version` tag).
- p95 latency for cart calls not worse than v1 by more than 10%.
- v1 code, types and flag removed within two weeks of 100% rollout.

## Acceptance criteria

- Given the flag is on, when the cart loads, then the request goes to `/v2/carts/:id` and the cart renders the same totals as before.
- Given the flag is off, when the cart loads, then the request goes to `/v1/carts/:id` (rollback path).
- Given a v2 response with a field we don't use yet, when it's mapped, then consumers still receive the same `Cart` domain type.

## Out of scope

UI changes. Checkout payment flow (separate initiative).
