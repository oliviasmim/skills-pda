# Subagentes

Um subagente é um arquivo `.md` com frontmatter (`name`, `description`, ferramentas) e instruções. O agente principal delega uma tarefa a ele; o subagente trabalha num contexto limpo e devolve só o resultado.

Instale copiando para `.claude/agents/`. Veja [docs/00-conceitos.md](../docs/guias/00-conceitos.md).

## harness-agent-ready (autoral)

Trabalham juntos, orquestrados pela skill [`ship`](../skills/14-harness-agent-ready/ship/SKILL.md). Fluxo em [docs/03](../docs/guias/03-como-as-pecas-se-conectam.md).

| Subagente | Papel |
|---|---|
| [`planner`](harness-agent-ready/planner.md) | transforma a task num plano: interface primeiro, arquivos, riscos, ADRs |
| [`implementer`](harness-agent-ready/implementer.md) | escreve código e testes dentro do escopo do plano |
| [`verifier`](harness-agent-ready/verifier.md) | roda a verificação e devolve PASSED ou um resumo da falha; nunca edita |
| [`reviewer`](harness-agent-ready/reviewer.md) | revisão adversarial do diff contra a task, o plano e os ADRs |
| [`gardener`](harness-agent-ready/gardener.md) | limpeza agendada: código morto, docs desatualizadas, flags vencidas |
| [`release-watcher`](harness-agent-ready/release-watcher.md) | confere monitoramento antes e depois de cada etapa de rollout |

## addy-osmani

Especialistas avulsos; funcionam em qualquer projeto.

| Subagente | Papel |
|---|---|
| [`code-reviewer`](addy-osmani/code-reviewer.md) | revisão em 5 dimensões: correção, legibilidade, arquitetura, segurança, performance |
| [`security-auditor`](addy-osmani/security-auditor.md) | vulnerabilidades e modelagem de ameaças |
| [`test-engineer`](addy-osmani/test-engineer.md) | estratégia de testes e cobertura |
| [`web-performance-auditor`](addy-osmani/web-performance-auditor.md) | Core Web Vitals, carregamento, renderização |

## squid

Uma "fábrica" de 5 papéis que se passam o trabalho. Usados pelas skills `squid-*`.

| Subagente | Papel |
|---|---|
| [`product-architect`](squid/product-architect.md) | transforma pedidos em specs com critérios de aceite; faz o aceite final |
| [`software-engineer`](squid/software-engineer.md) | implementa uma task por vez |
| [`tester`](squid/tester.md) | verifica cada critério de aceite com evidência |
| [`pr-reviewer`](squid/pr-reviewer.md) | revisa o diff e classifica achados em Blocker ou Nit |
| [`oncall-engineer`](squid/oncall-engineer.md) | diagnostica CI vermelho e devolve uma task de correção |

**Para comparar:** os três conjuntos separam "quem escreve" de "quem verifica". Veja como cada um faz isso.
