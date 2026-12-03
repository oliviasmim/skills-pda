@AGENTS.md

## Claude Code only

- Skills and subagents live in `.agents/` and are symlinked into `.claude/` by `npm run harness:sync`.
- Hooks in `.claude/settings.json` enforce golden rule 10. When a hook blocks a command, its message is the instruction.
- Claude Code 2.1.277+ falls back to AGENTS.md in folders without a CLAUDE.md, so libs only need an AGENTS.md.
