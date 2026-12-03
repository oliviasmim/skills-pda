# React patterns

Goal: components that are cheap to test, cheap to change and cheap to render. Most problems found in review come from state
living in the wrong place and from effects used as glue. This page is the reasoning; `.agents/skills/react-component/SKILL.md`
is the checklist agents load.

## 1. Where does this state live?

Decide top-down and stop at the first yes.

| Question | Put it | Instead of |
|---|---|---|
| Can it be computed from props or other state? | compute during render | `useState` + `useEffect` |
| Is it server data? | Server Component, or a `data-access` query hook | `useEffect` + `fetch` + three `useState`s |
| Should it survive reload or be shareable? | URL search params | `useState` |
| Is it a form? | `useActionState`, or the form lib with a schema | one `useState` per field |
| Used by one component? | `useState` in that component | context |
| Shared by distant components and changes often? | feature store with selectors (`useSyncExternalStore`-based) | context, which re-renders every consumer |
| Shared and rarely changes (theme, locale, session)? | context | prop drilling through five levels |

## 2. Effects synchronize with external systems, and do nothing else

Allowed: subscriptions (WebSocket, `matchMedia`), imperative widgets (maps, video), browser APIs, focus management in DS primitives.
Everything below is a common misuse and its replacement.

### Derived state

```tsx
// before: two renders, one stale frame, nothing simple to test
const [total, setTotal] = useState<Cents>(cents(0));
useEffect(() => {
  setTotal(sumCents(items.map((i) => i.unitPrice * i.quantity)));
}, [items]);

// after: one render; the logic is a pure function with its own table test
const total = cartTotal(items); // libs/cart/util-pricing
```

### Fetching

```tsx
// before: race conditions on fast navigation, loading/error booleans, no cache
const [cart, setCart] = useState<Cart | null>(null);
useEffect(() => { getCart(id).then(setCart); }, [id]);

// after (client): the data-access lib owns keys, mapping and cache
// libs/cart/data-access/src/cart.queries.ts
export const cartQueries = {
  detail: (cartId: string) =>
    queryOptions({ queryKey: ['cart', cartId], queryFn: () => getCart(cartId) }),
};
// libs/cart/feature-checkout/src/CheckoutPage.tsx
const { data: cart } = useSuspenseQuery(cartQueries.detail(cartId));

// after (server, App Router): fetch in the Server Component, pass plain data down
export default async function CheckoutPage({ params }: { params: Promise<{ cartId: string }> }) {
  const { cartId } = await params;
  const cart = await getCart(cartId);
  return <Checkout cart={cart} />;
}
```

### Responding to a user action

```tsx
// before: the effect fires after the render that follows the click
useEffect(() => {
  if (submitted) { track('checkout_submitted'); router.push('/pedido/confirmado'); }
}, [submitted]);

// after: the handler that caused it does it
function handleSubmit() {
  track('checkout_submitted');
  router.push('/pedido/confirmado');
}
```

### Telling the parent about a change

```tsx
// before
useEffect(() => { onChange(quantity); }, [quantity]);

// after: same handler, same moment
function increment() {
  const next = quantity + 1;
  setQuantity(next);
  onChange(next);
}
// or make the component controlled and drop the local state entirely
```

### Resetting state when an id changes

```tsx
// before
useEffect(() => { setNote(''); }, [merchantId]);

// after: a new key is a new component instance with fresh state
<OrderNote key={merchantId} />
```

### Effect chains

If effect A sets X and effect B watches X to set Y, compute X and Y together in the event handler, or in render if they're derived.

## 3. Hooks have to hide something

A custom hook is a module. Its interface (what callers must know) should be much smaller than what it hides.

| Shallow (don't) | Deep (do) |
|---|---|
| `useToggle()` wrapping one `useState` | `useCart(cartId)`: hides query keys, DTO mapping, cache invalidation |
| `useCheckoutPage()` returning 15 values | `useCartItemActions(itemId)`: three functions, optimistic updates inside |
| a hook that calls another hook and renames its fields | `useMediaQuery(query)`: hides a subscription and SSR fallback |

## 4. Components: props in, events out

- ui libs: no fetching, flags, routing or effects. They receive translated strings, not i18n keys.
- More than four boolean props is a smell. Prefer composition: `children`, slots, compound components (`<Card.Header>`).
- Model async and view state as discriminated unions so impossible states can't be written down:

```ts
type CartView =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'ready'; cart: Cart }
  | { status: 'error'; error: CartError; retry: () => void };
```

- Money is `Cents` (integer centavos). Render with `formatBRL(total)`; never do float math on prices.

## 5. Testing by layer

| Layer | How | Tool |
|---|---|---|
| util | pure, table-driven | Vitest |
| data-access | requests and mapping at the network boundary | Vitest + MSW |
| ui | one story per state, `play` for interaction, a11y | Storybook + Vitest addon |
| feature | render the tree, mock the network, assert on what the user sees | Vitest + Testing Library, or story-level |
| app | a handful of critical journeys | Playwright |

Don't `vi.mock` our own modules. Mock the network. Tests that mock internals verify the mock and break on every refactor.

## 6. Performance defaults

- Server Components by default; `'use client'` at the leaves that need interactivity.
- React Compiler is on. Hand-written `useMemo`/`useCallback` only with a profiler result to justify it.
- `useTransition` or `useDeferredValue` for filtering and search keeps typing responsive (INP).
- Heavy client-only widgets load through `next/dynamic`.
- Lists past ~100 rows are virtualized.
- High-frequency state (typing, dragging, scrolling) never lives in context.
- Each route has a JS budget (FF-03). The budget, not taste, decides when to split.
