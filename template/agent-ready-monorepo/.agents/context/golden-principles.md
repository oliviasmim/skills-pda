# Golden principles

Opinionated, mechanical rules that keep the codebase readable for the next person or agent.
Each one names its enforcement. A principle with no enforcement is a wish; give it one or delete it.

| # | Principle | Why | Enforced by |
|---|---|---|---|
| 1 | Parse at the boundary. `data-access` validates and maps DTOs to domain types; nothing above it sees a DTO. | Contract drift stops at one place instead of leaking into every screen. | module boundaries (`type:feature` can't import `*/generated`), ADR-0005 |
| 2 | One way to do each thing: server state = query hooks or Server Components; forms = `useActionState` or the form lib; dates = `util-date`; money = `util-money`. | Choice is entropy. Two ways means agents pick at random. | review + knip duplicate detection |
| 3 | Money is integer centavos. Formatting happens once, at the edge, with `formatBRL()`. | Float math on prices produces R$ 0,30000000000000004. | `Cents` branded type in `util-money` |
| 4 | Composition over configuration. Prefer `children` and slots to boolean props. | Boolean props multiply states; slots don't. | fitness FF-13 (boolean props per component) |
| 5 | Make illegal states unrepresentable. Async and UI state are discriminated unions. | `isLoading && error && data` is three booleans and eight states, most of them bugs. | review + type tests |
| 6 | Shared before new. Search `libs/shared/` before writing a helper. | Agents re-create helpers instead of finding them. | reviewer agent, knip, jscpd (nightly) |
| 7 | Every feature flag has an owner and an expiry date in code. | Flags are the fastest-growing debt in a frontend. | fitness FF-14 |
| 8 | Observability at boundaries: data-access tags calls with domain and version. | You can compare new path vs. baseline during rollout. | review |
| 9 | Effects only synchronize with external systems. | Effects as glue cause double renders, stale frames and untestable code. | ESLint, ratchet, ADR-0004 |
| 10 | Tests mock the network, never our own modules. | Mocking internals verifies the mock and breaks on refactor. | ratchet `vi-mock-internal` |
