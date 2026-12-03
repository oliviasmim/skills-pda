# Como as peças se conectam

Exemplo real do [`templates/agent-ready-monorepo`](../../templates/agent-ready-monorepo/): uma pessoa digita `/ship TASK-12`.

```
 humano: /ship TASK-12
    │
    ▼
 skill ship  ─────────────── lê: AGENTS.md, task, contexto/autonomy.yaml (perfil de autonomia)
    │
    ├─► subagente planner      → plano com interface, arquivos, riscos      (para se o perfil exige aprovação)
    ├─► subagente implementer  → código + testes, só nos arquivos do plano
    │        │
    │        └─ hooks rodam a cada ação:
    │             guard-bash  (antes de comando)  bloqueia --no-verify, force-push, merge
    │             guard-paths (antes de editar)   bloqueia edição de verificadores e código gerado
    │             post-edit   (depois de editar)  roda lint no arquivo e devolve os erros
    │
    ├─► subagente verifier     → roda `npm run verify`, devolve PASSED ou um resumo da falha
    ├─► subagente reviewer     → revisão adversarial do diff contra a task e os ADRs
    │
    ▼
 gh pr create  →  CI (GitHub Actions) roda o mesmo verify + pr-policy  →  um humano revisa e faz o merge
```

## Onde está cada coisa

| No fluxo | Arquivo para estudar | Versão funcionando no template |
|---|---|---|
| skill `ship` | [`skills/14-harness-agent-ready/ship`](../../skills/14-harness-agent-ready/ship/SKILL.md) | `templates/agent-ready-monorepo/.agents/skills/ship` |
| planner, implementer, verifier, reviewer | [`agents/harness-agent-ready/`](../../agents/harness-agent-ready/) | `.agents/agents/` |
| hooks | [`hooks/harness-agent-ready/`](../../hooks/harness-agent-ready/) | `.agents/hooks/` + `.claude/settings.json` |
| perfis de autonomia | [`docs/contexto/harness-agent-ready/workflows/autonomy.yaml`](../contexto/harness-agent-ready/workflows/autonomy.yaml) | `.agents/workflows/` |
| glossário, domínios, princípios | [`docs/contexto/harness-agent-ready/context/`](../contexto/harness-agent-ready/context/) | `.agents/context/` |
| política do PR | — | `tools/ci/pr-policy.mjs`, `.github/workflows/ci.yml` |
| decisões | — | `docs/adr/` |

## Ideias para observar

- **Quem escreve não revisa.** implementer e reviewer são subagentes diferentes, com contexto separado.
- **Regras importantes viram hook**, não frase no prompt: o modelo pode esquecer uma instrução, um hook não.
- **Autonomia depende do risco do arquivo**, não de quem é o agente (`docs/architecture/risk-tiers.md` no template).
- **O merge é sempre humano.**
