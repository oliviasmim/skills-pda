---
name: react-component
description: Checklist for writing or changing React components, hooks and state in this repo — where state lives, when an effect is allowed, how to keep components testable and fast. Use whenever you create or edit a .tsx file or a custom hook.
---

# Writing React here

Rationale and before/after examples: `docs/guides/react-patterns.md`. This file is the checklist.

## 1. Place the state (stop at the first yes)

1. Computable from props or other state? → compute during render.
2. Server data? → Server Component, or a query hook from the lib's `data-access`.
3. Must survive reload or be shareable? → URL search params.
4. A form? → `useActionState` or the form lib with a schema.
5. Used by one component? → `useState` in that component.
6. Shared, changes often (typing, drag, cart quantity)? → feature store with selectors.
7. Shared, rarely changes (theme, locale, session)? → context.

## 2. Effects

An effect synchronizes with something outside React: a subscription, an imperative widget, a browser API.
Before writing one, check that it isn't one of these, which are never effects:

| If you're about to… | Do this instead |
|---|---|
| set state from other state or props | compute it in render |
| fetch data | Server Component or `data-access` query hook |
| react to a click or submit | put the logic in the event handler |
| call `onChange` when local state changes | call it in the same handler that sets state |
| reset state when an id changes | `key={id}` on the component |
| chain effect → state → effect | compute everything in one handler |

In `ui-*` libs effects are banned outright (ESLint). In `feature-*` libs every effect gets a comment naming the external system.

## 3. Hooks

A custom hook must hide something real: a subscription, a protocol, a cache. Don't write:
- a hook that wraps a single `useState` (`useToggle`)
- a hook that returns more than ~5 things (it's a component in disguise; split by concern)
- a hook that only calls another hook and renames fields

## 4. Components

- ui: props in, events out. No fetching, flags, routing or effects. Receive strings, don't look up i18n keys.
- More than 4 boolean props → switch to composition (`children`, slots, compound components).
- Async and view state as discriminated unions, never parallel booleans.
- Money arrives as `Cents`; render with `formatBRL()`.
- Search `libs/shared/ui-design-system` before creating a component. Extending a DS component beats a new one.

## 5. Tests and stories (part of the same change)

- ui: one story per meaningful state, a `play` function for interaction, a11y passes.
- feature: render the tree, mock the network with MSW, assert on what the user sees.
- Never `vi.mock` our own modules.

## 6. Performance

- Server Components by default; `'use client'` only on the leaves that need it.
- React Compiler is on. Don't add `useMemo`/`useCallback` without a profiler result.
- `useTransition` or `useDeferredValue` for filtering and search, to protect INP.
- Heavy client-only widgets through `next/dynamic`.
