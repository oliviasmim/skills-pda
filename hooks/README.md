# Hooks

Um hook é um script que o harness executa em momentos fixos: antes de uma ferramenta (`PreToolUse`), depois (`PostToolUse`), no início da sessão (`SessionStart`), ao parar (`Stop`).
Com **exit code 2**, o hook bloqueia a ação, e o texto do `stderr` vira a instrução para o agente.

Use hook quando uma regra precisa valer **sempre**. Instrução em prompt o modelo pode esquecer; hook, não.

> ⚠️ Hooks rodam na sua máquina com as suas permissões. Leia o script antes de instalar.

## harness-agent-ready (autoral)

| Hook | Quando roda | O que faz |
|---|---|---|
| [`guard-bash.mjs`](harness-agent-ready/guard-bash.mjs) | antes de qualquer comando | bloqueia `--no-verify`, force-push, merge feito pelo agente, `reset --hard` |
| [`guard-paths.mjs`](harness-agent-ready/guard-paths.mjs) | antes de editar arquivo | bloqueia edição de verificadores (CI, lint, testes de política) e de código gerado |
| [`post-edit.mjs`](harness-agent-ready/post-edit.mjs) | depois de editar | roda lint no arquivo alterado e devolve os erros ao agente |
| [`settings.exemplo.json`](harness-agent-ready/settings.exemplo.json) | — | como ligar os três no `.claude/settings.json` |

## addy-osmani

| Hook | Quando roda | O que faz |
|---|---|---|
| [`session-start.sh`](addy-osmani/session-start.sh) | início da sessão | injeta a meta-skill `using-agent-skills` |
| [`sdd-cache-pre.sh`](addy-osmani/sdd-cache-pre.sh) / [`-post`](addy-osmani/sdd-cache-post.sh) | antes/depois de WebFetch | cache HTTP de documentação ([explicação](addy-osmani/SDD-CACHE.md)) |
| [`simplify-ignore.sh`](addy-osmani/simplify-ignore.sh) | Read/Edit/Write/Stop | esconde do agente blocos marcados como "não simplificar" ([explicação](addy-osmani/SIMPLIFY-IGNORE.md)) |

Os arquivos `*-test.sh` são os testes dos próprios hooks: um bom exemplo de como testar o seu harness.
