# O que é cada peça

Um agente de código é **um modelo + um harness**. O modelo raciocina; o harness é tudo que você coloca em volta para guiá-lo e para conferir o que ele fez.

| Peça | O que é | Quem decide quando roda | Exemplo neste repo |
|---|---|---|---|
| **AGENTS.md / CLAUDE.md** | Arquivo de instruções lido no início de toda sessão. Um mapa curto do projeto. | sempre carregado | [`templates/agent-ready-monorepo/AGENTS.md`](../../templates/agent-ready-monorepo/AGENTS.md) |
| **Skill** | Uma pasta com `SKILL.md`: um procedimento que o agente carrega **só quando precisa**. O campo `description` diz quando. | o modelo (pela descrição) ou você (`/nome`) | [`skills/06-testes-e-debug/tdd`](../../skills/06-testes-e-debug/tdd/SKILL.md) |
| **Subagente** | Um agente separado, com contexto limpo, instruções e ferramentas próprias. Devolve só o resultado. | o agente principal delega | [`agents/harness-agent-ready/reviewer.md`](../../agents/harness-agent-ready/reviewer.md) |
| **Hook** | Um script que o harness executa antes ou depois de uma ação (rodar comando, editar arquivo). Não depende do modelo lembrar. | o harness, sempre | [`hooks/harness-agent-ready/guard-bash.mjs`](../../hooks/harness-agent-ready/guard-bash.mjs) |
| **Contexto** | Fatos sobre o domínio e o time: glossário, mapa de domínios, princípios. | lido sob demanda | [`docs/contexto/harness-agent-ready/context/`](../contexto/harness-agent-ready/context/) |
| **Evals** | Tarefas-teste para verificar se uma skill/agente continua se comportando bem depois de mudanças. | você, ao mudar o harness | [`docs/contexto/harness-agent-ready/evals/`](../contexto/harness-agent-ready/evals/) |
| **ADR** | Registro de uma decisão de arquitetura e do porquê. | lido quando você mexe no que ela afeta | [`templates/agent-ready-monorepo/docs/adr/`](../../templates/agent-ready-monorepo/docs/adr/) |
| **Checklist** | Lista de verificação para revisar ou definir "pronto". | usado por skills e revisores | [`docs/checklists/`](../checklists/) |

## Guias x sensores

- **Guias** atuam *antes* do agente agir: AGENTS.md, contexto, skills.
- **Sensores** atuam *depois*: hooks, testes, lint, subagente revisor.

Prefira sensores determinísticos (hooks, lint, testes: rápidos e sem discussão) a sensores que dependem de outro modelo (revisão por LLM: mais lenta e não determinística).

## Onde colocar uma regra nova?

Pergunte nesta ordem e pare no primeiro "sim":

1. Uma checagem estática consegue ver? → **regra de lint / teste**
2. Precisa valer toda vez que uma ferramenta é usada? → **hook**
3. É uma decisão com trade-offs? → **ADR**
4. É um fato sobre o domínio ou o time? → **contexto**
5. É um procedimento repetível? → **skill**
6. Precisa de contexto limpo ou independência de quem escreveu o código? → **subagente**
7. Toda sessão precisa saber? → **uma linha no AGENTS.md** (último recurso)

## Anatomia de uma skill

```
minha-skill/
├── SKILL.md          ← obrigatório
├── references/       ← opcional: material que a skill manda ler quando precisar
└── scripts/          ← opcional: scripts determinísticos que a skill executa
```

```markdown
---
name: minha-skill
description: O que faz e QUANDO usar. É isso que o modelo lê para decidir se carrega a skill.
---

# Passo a passo

1. ...
```

A `description` é a parte mais importante: se ela for vaga, a skill nunca é acionada.
