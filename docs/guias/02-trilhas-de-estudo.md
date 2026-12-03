# Trilhas de estudo

## Trilha 1: primeiros passos (iniciante)

| # | Leia | Por quê |
|---|---|---|
| 1 | [docs/00-conceitos.md](00-conceitos.md) | vocabulário |
| 2 | [`using-agent-skills`](../../skills/01-fundamentos-de-agentes/using-agent-skills/SKILL.md) | como um agente escolhe skills |
| 3 | [`grill-me`](../../skills/02-ideacao-e-requisitos/grill-me/SKILL.md) | fazer o agente te questionar antes de codar |
| 4 | [`planning-and-task-breakdown`](../../skills/03-planejamento-e-specs/planning-and-task-breakdown/SKILL.md) | quebrar trabalho em partes pequenas |
| 5 | [`tdd`](../../skills/06-testes-e-debug/tdd/SKILL.md) | teste primeiro, depois código |
| 6 | [`git-workflow-and-versioning`](../../skills/08-git-ci-e-entrega/git-workflow-and-versioning/SKILL.md) | commits e branches |

**Exercício:** instale `grill-me` e `tdd`, e construa uma função pequena (ex.: validar CPF) só conversando com o agente.

## Trilha 2: do pedido ao pull request (intermediário)

Siga o ciclo de desenvolvimento, um tema por vez:
`02-ideacao` → `03-planejamento` → `04-implementacao` → `06-testes` → `07-revisao` → `08-entrega`.

Compare duas abordagens para o mesmo passo, por exemplo:
- spec: [`spec-driven-development`](../../skills/03-planejamento-e-specs/spec-driven-development/SKILL.md) (Addy) × [`to-spec`](../../skills/03-planejamento-e-specs/to-spec/SKILL.md) (Matt) × [`tlc-spec-driven`](../../skills/03-planejamento-e-specs/tlc-spec-driven/SKILL.md) (Felipe)
- revisão: [`code-review-and-quality`](../../skills/07-revisao-e-qualidade/code-review-and-quality/SKILL.md) × [`code-review`](../../skills/07-revisao-e-qualidade/code-review/SKILL.md)

**Exercício:** escreva em 5 linhas o que cada uma faz diferente e qual você usaria no seu projeto.

## Trilha 3: design de software

[`a-philosophy-of-software-design`](../../skills/05-design-de-software/a-philosophy-of-software-design/SKILL.md) → [`codebase-design`](../../skills/05-design-de-software/codebase-design/SKILL.md) → [`improve-codebase-architecture`](../../skills/05-design-de-software/improve-codebase-architecture/SKILL.md) → [`api-and-interface-design`](../../skills/05-design-de-software/api-and-interface-design/SKILL.md).

## Trilha 4: frontend

`10-frontend-react` (comece por `react-2026` e `hooks-pattern`) → `11-padroes-javascript` (observer, factory, proxy) → `react-best-practices`.

## Trilha 5: montando o seu harness (avançado)

1. [docs/03-como-as-pecas-se-conectam.md](03-como-as-pecas-se-conectam.md)
2. [`docs/contexto/harness-agent-ready/README-harness.md`](../contexto/harness-agent-ready/README-harness.md)
3. Leia os hooks em [`hooks/harness-agent-ready/`](../../hooks/harness-agent-ready/) e o `settings.exemplo.json`.
4. Leia os subagentes em [`agents/harness-agent-ready/`](../../agents/harness-agent-ready/).
5. Abra o [`templates/agent-ready-monorepo/`](../../templates/agent-ready-monorepo/) e siga o fluxo do `/ship`.

**Exercício:** escreva uma skill sua com [`squid-write-skill`](../../skills/01-fundamentos-de-agentes/squid-write-skill/SKILL.md) ou [`writing-for-agents`](../../skills/01-fundamentos-de-agentes/writing-for-agents/SKILL.md), e um eval para ela.
