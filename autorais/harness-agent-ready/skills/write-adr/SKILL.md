---
name: write-adr
description: Write an Architecture Decision Record in docs/adr using the repo template, including how the decision is enforced. Use when a change adds a dependency, changes a boundary or tag, removes public API, reverses an earlier ADR, or when a reviewer asks why something is built this way.
---

# Write an ADR

## When

- New runtime dependency, new lib type, or a change to tags or module-boundary rules.
- Removing or renaming public API used by another scope.
- Choosing between two approaches that a reasonable engineer could argue either way.
- Reversing an accepted ADR (write a new one that supersedes it; never edit history).

Not for: naming, formatting, or anything a lint rule already decides.

## How

1. Copy `docs/adr/0000-template.md` to the next free number: `ls docs/adr | sort | tail -1`.
2. Fill the frontmatter: `status: proposed`, today's `date`, `affects:` globs of the libs involved, `enforced-by:`.
3. Options: at least two real ones, each with its cost. "Do nothing" counts if it's real.
4. **Enforcement** is required. Name the lint rule, fitness function or hook that will keep the decision true.
   If nothing can enforce it, write `enforced-by: none` and one sentence on why; that's a signal the decision will erode.
5. Add a line to the index in `docs/adr/README.md`.
6. Link the ADR from the AGENTS.md of each lib in `affects:`.

A human changes `status` to `accepted`. Agents only propose.
