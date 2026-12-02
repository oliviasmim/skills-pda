# shared/ui-design-system

The design system: tokens and presentational components used by every scope. Tier **red** (owned by platform; stories are the spec).
Tags: `type:ui`, `scope:shared`.

## Rules

- Props in, events out. No effects, fetching, flags, routing or i18n lookups; labels arrive as strings.
- Composition over configuration: compound components (`<Card.Header>`) and slots instead of boolean props. More than four booleans needs review.
- Every exported component has one story per meaningful state, a `play` function for interaction, and passes the a11y addon.
- Variants come from tokens in `src/tokens/`. Designers may change token values through the visual lane; component code changes need an engineer.
- Focus traps, measuring and other effectful primitives live in `libs/shared/ui-primitives`, not here.

## Before adding a component

Search Storybook and `src/index.ts`. Extending a component with a variant or a slot beats a new component almost every time.
