# Como instalar e testar uma skill

## Claude Code

```bash
# só neste projeto
mkdir -p .claude/skills
cp -R skills/06-testes-e-debug/tdd .claude/skills/

# para todos os seus projetos
mkdir -p ~/.claude/skills
cp -R skills/06-testes-e-debug/tdd ~/.claude/skills/
```

Abra o Claude Code e peça algo que combine com a `description` ("vamos fazer isso com TDD"), ou chame direto: `/tdd`.

## Subagentes

```bash
mkdir -p .claude/agents
cp subagentes/addy-osmani/code-reviewer.md .claude/agents/
```

## Hooks

Hooks são configurados em `.claude/settings.json`. Veja o exemplo comentado em [`hooks/README.md`](../hooks/README.md).
**Leia o script antes de instalar um hook:** ele roda na sua máquina, com as suas permissões.

## Outras ferramentas

Cursor (`.cursor/skills/`), Windsurf (`.windsurf/skills/`) e Codex (`.agents/skills/`) leem o mesmo formato `SKILL.md`.

## Testando se funcionou

1. Peça uma tarefa que deveria acionar a skill e veja se o agente diz que a carregou.
2. Se não acionar, releia a `description`: ela precisa citar as palavras que você usa no pedido.
3. Instale poucas skills por vez. Muitas skills com descrições parecidas confundem o agente.
