---
status: accepted
date: 2026-10-21
affects: [.agents/**, .claude/**, AGENTS.md, CLAUDE.md]
enforced-by: [FF-12 harness-lint, guard-paths hook]
supersedes: null
---

# 0002. `.agents/` is the tool-agnostic source of truth for the harness

## Context

The team uses Claude Code, Codex and Cursor. Each reads instructions, skills and subagents from different places.
An earlier setup kept agents in `.claude/agents/` and specs in `.agent/specs/`, with initiative-specific knowledge,
absolute paths and personal account IDs inside agent files, and two orchestrators describing the same flow.

## Options

### A. One folder per tool (`.claude/`, `.codex/`, `.cursor/`)
Native for each tool. Three copies that drift.

### B. `.agents/` as source of truth, tool folders as symlinks
`.agents/skills/` is read natively by Codex, Cursor and others; Claude Code reads it through a `.claude/skills` symlink.
AGENTS.md is read natively by Codex and Cursor, and by Claude Code (2.1.277+) wherever a folder has no CLAUDE.md.

## Decision

B. Specs and plans move to `docs/initiatives/` because humans read and review them too. Agents become generic roles;
initiative knowledge lives in the initiative folder and in skills. Commands are skills with `disable-model-invocation: true`.

## Enforcement

- `tools/fitness/harness-lint.mjs`: frontmatter shape, name matches folder, explicit `tools:`, read-only roles without Edit/Write,
  no absolute user paths, no account IDs, no duplicate names, no preloading of human-only skills.
- `guard-paths` hook: agents can't edit `.agents/hooks/` or `tools/`.

## Consequences

`npm run harness:sync` must run after clone (add it to `postinstall` if the team agrees). Subagent frontmatter is Claude Code's;
other tools may ignore some fields.
