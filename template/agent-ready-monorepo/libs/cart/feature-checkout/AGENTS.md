# cart/feature-checkout

The checkout screen: composes design-system components with cart data and owns view state. Tier **yellow**.
Tags: `type:feature`, `scope:cart`.

## Public API (`src/index.ts`)

- `<CheckoutPage cartId />` — client entry, used by `apps/web/app/checkout/[cartId]/page.tsx`
- `<CheckoutSummary cart />` — server-renderable summary, plain props

## State

| State | Lives in |
|---|---|
| cart data | `cartQueries.detail` from `cart/data-access` |
| selected payment method | URL search param `?pagamento=` |
| order note | `useState` in `<OrderNote key={merchantId} />` |
| submit status | `useActionState` on the submit action |

No other state. If you're adding some, place it with the react-component skill first and update this table.

## Effects

One allowed: `useCheckoutAnalytics` subscribes to the analytics SDK. Everything else is derived or lives in a handler.

## Tests

Render the page with MSW handlers from `cart/data-access/src/testing/handlers.ts`; assert on what the customer sees.
