# Skills para estudantes

Uma coleção comentada de **skills, subagentes e hooks** para agentes de código (Claude Code, Cursor, Codex, Windsurf e outros).
Organizada por tema, para você estudar na ordem em que usaria no dia a dia: entender o problema → planejar → implementar → testar → revisar → entregar.

## Comece por aqui

1. [O que é cada peça](docs/guias/00-conceitos.md): skill, subagente, hook, AGENTS.md, contexto, evals.
2. [Como instalar e testar uma skill](docs/guias/01-como-instalar.md).
3. [Trilhas de estudo](docs/guias/02-trilhas-de-estudo.md): por onde começar conforme seu nível.
4. [Como as peças se conectam](docs/guias/03-como-as-pecas-se-conectam.md): um fluxo real, do pedido ao pull request.

## Mapa do repositório

```
.
├── skills/      167 skills, em 14 temas numerados na ordem do ciclo de desenvolvimento
├── agents/      subagentes (revisor, testador, planejador…), separados por autor
├── hooks/       scripts que o harness roda antes/depois de cada ação do agente
├── docs/
│   ├── guias/       explicações em português: conceitos, instalação, trilhas, fluxo completo
│   ├── checklists/  segurança, performance, testes, acessibilidade, definição de pronto
│   └── contexto/    exemplo de contexto de projeto: glossário, domínios, autonomia, evals
├── templates/   agent-ready-monorepo: um projeto completo com tudo isso ligado
├── licenses/    licenças originais dos autores
├── CREDITOS.md
└── LICENSE
```

| Pasta | Leia quando |
|---|---|
| [`skills/`](skills/) | quiser ensinar um procedimento ao agente |
| [`agents/`](agents/) | uma tarefa precisa de contexto limpo ou de um olhar independente |
| [`hooks/`](hooks/) | uma regra tem que valer **sempre**, sem depender do modelo lembrar |
| [`docs/guias/`](docs/guias/) | algo não fizer sentido: comece pelo [00-conceitos](docs/guias/00-conceitos.md) |
| [`docs/checklists/`](docs/checklists/) | for revisar ou definir "pronto" |
| [`docs/contexto/`](docs/contexto/) | quiser ver como dar ao agente fatos sobre o projeto |
| [`templates/`](templates/) | quiser ver as peças funcionando juntas |

## Skills por tema

| Tema | Skills | Do que trata |
|---|---|---|
| [`01-fundamentos-de-agentes`](skills/01-fundamentos-de-agentes/README.md) | 15 | Como agentes, skills e contexto funcionam. Comece por aqui. |
| [`02-ideacao-e-requisitos`](skills/02-ideacao-e-requisitos/README.md) | 11 | Entender o problema antes de codar: perguntas, entrevistas, pesquisa, modelo de domínio. |
| [`03-planejamento-e-specs`](skills/03-planejamento-e-specs/README.md) | 13 | Transformar uma ideia em spec, plano e tarefas pequenas. |
| [`04-implementacao`](skills/04-implementacao/README.md) | 8 | Executar o plano em fatias pequenas e verificáveis. |
| [`05-design-de-software`](skills/05-design-de-software/README.md) | 10 | Módulos profundos, interfaces, arquitetura e refatoração. |
| [`06-testes-e-debug`](skills/06-testes-e-debug/README.md) | 6 | TDD, testes e diagnóstico de bugs. |
| [`07-revisao-e-qualidade`](skills/07-revisao-e-qualidade/README.md) | 9 | Code review, segurança, performance, observabilidade e lint. |
| [`08-git-ci-e-entrega`](skills/08-git-ci-e-entrega/README.md) | 9 | Git, pull requests, CI/CD e deploy. |
| [`09-documentacao-e-escrita`](skills/09-documentacao-e-escrita/README.md) | 8 | ADRs, documentação e escrita técnica. |
| [`10-frontend-react`](skills/10-frontend-react/README.md) | 24 | Padrões de React, renderização, composição e UI. |
| [`11-padroes-javascript`](skills/11-padroes-javascript/README.md) | 29 | Padrões de projeto e de performance em JavaScript. |
| [`12-vue`](skills/12-vue/README.md) | 11 | Padrões de Vue. |
| [`13-backend-node`](skills/13-backend-node/README.md) | 5 | Node.js, Fastify, TypeScript e OAuth. |
| [`14-harness-agent-ready`](skills/14-harness-agent-ready/README.md) | 9 | Minhas skills do monorepo-modelo. Funcionam junto com os subagentes e hooks deste repo (veja template/). |

## Créditos

A maior parte das skills é de outras pessoas e mantém a licença original. Veja [CREDITOS.md](CREDITOS.md).
O que é autoral (tema 14, subagentes e hooks do harness, contexto e template) está sob [MIT](LICENSE).
