# Architecture

## Layers (`type:` tags, dependencies point down)

```
apps/<app>                      routing, layouts, composition (thin)
   │
libs/<scope>/feature-*          screens and orchestration: composes ui + data-access, owns view state
   │                 ╲
libs/<scope>/ui-*     libs/<scope>/data-access     presentational  |  server state, mapping, contracts
   │                 ╱
libs/<scope>/util-*             pure functions, no React
```

Each layer is a different abstraction. A function that only passes its arguments through to the layer below is a sign the
layer has no job; merge it or give it one.

## Scopes (`scope:` tags) and teams

Scopes are the fracture planes between teams. See `.agents/context/domain-map.md` for the table and `CODEOWNERS` for the source of truth.
Domains never import each other; anything two domains need lives in `libs/shared/` and is owned by the platform team.

## Module depth

A good lib has a small `src/index.ts` and a lot behind it. We track two numbers per lib (FF-09, trend only):

- **public exports**: count of names exported from `src/index.ts`
- **depth ratio**: source files ÷ public exports. A ratio near 1 means the lib exports nearly everything it has, so the boundary hides little.

## Regenerate the graph

```bash
npx nx graph --file=docs/architecture/generated/project-graph.json
```

## Related

- `fitness-functions.md`: every architectural property we check, how and when
- `risk-tiers.md`: which paths are green, yellow, red, and what that changes
