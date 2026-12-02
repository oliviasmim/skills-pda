# Skills para estudantes

Coleção de skills para agentes de código (Claude Code, Cursor, Windsurf, Codex e outros que leem `SKILL.md`), organizada para estudo.

## Como está organizado

| Pasta | O que tem |
|---|---|
| `autorais/harness-agent-ready/` | Meu harness: skills, subagentes, hooks e contexto para trabalhar com agentes num monorepo. |
| `template/agent-ready-monorepo/` | O monorepo-modelo (Nx + Next.js) onde esse harness roda: regras, ADRs, fitness functions, CI no GitHub Actions. |
| `curadoria/<autor>/` | Skills de outras pessoas que recomendo, com a licença original ao lado. |

## Como usar

Copie a pasta da skill para o lugar onde seu agente procura skills:

```bash
# Claude Code (no projeto)
mkdir -p .claude/skills && cp -R curadoria/matt-pocock/skills/engineering/tdd .claude/skills/

# ou globalmente
cp -R curadoria/matt-pocock/skills/engineering/tdd ~/.claude/skills/
```

Cada skill é uma pasta com um `SKILL.md`. O `description` no topo diz quando o agente deve usá-la.

## Créditos e licenças

As skills em `curadoria/` não são minhas. Elas continuam sob a licença dos autores originais:

| Pasta | Origem | Licença |
|---|---|---|
| `matt-pocock` | github.com/mattpocock/skills | MIT |
| `addy-osmani` | github.com/addyosmani/agent-skills | MIT |
| `matteo-collina` | github.com/mcollina/skills | MIT |
| `vercel-labs` | github.com/vercel-labs/agent-skills | ver repositório original |
| `patterns-dev` | github.com/PatternsDev/skills | ver repositório original |
| `squid` | github.com/iusztinpaul/squid | Apache 2.0 |
| `philosophy-of-software-design` | github.com/markduan/a-philosophy-of-software-design-skills | MIT |
| `felipe-rodrigues` | github.com/felipfr (tlc-spec-driven) | CC-BY-4.0 |

O conteúdo de `autorais/` e `template/` está sob a licença MIT deste repositório.

## Índice

### `autorais/harness-agent-ready`

| Skill | O que faz |
|---|---|
| [`api-version-migration`](autorais/harness-agent-ready/skills/api-version-migration/SKILL.md) | Migrate a data-access lib from one backend API version to another behind a feature flag, in four phases (contract, switch, observe, clean up). |
| [`copy-change`](autorais/harness-agent-ready/skills/copy-change/SKILL.md) | Change user-facing text on behalf of a non-technical contributor, in every locale, with before/after screenshots and a plain-language PR. |
| [`create-lib`](autorais/harness-agent-ready/skills/create-lib/SKILL.md) | Create a new Nx library with the right folder, tags, public API, AGENTS.md and first test or story. |
| [`garden`](autorais/harness-agent-ready/skills/garden/SKILL.md) | Pay down entropy in small, behavior-preserving PRs — dead code, doc drift, lowered ratchets, expired flags, duplicate helpers. |
| [`plan`](autorais/harness-agent-ready/skills/plan/SKILL.md) | Turn a free-text intent or an existing task into a task file with an interface-first plan, creating the initiative folder and workflow.yaml if missing. |
| [`react-component`](autorais/harness-agent-ready/skills/react-component/SKILL.md) | Checklist for writing or changing React components, hooks and state in this repo — where state lives, when an effect is allowed, how to keep components testable |
| [`ship`](autorais/harness-agent-ready/skills/ship/SKILL.md) | Take one task from its task file to a reviewed pull request by chaining planner, implementer, verifier and reviewer under the autonomy profile for its risk tier |
| [`verify-change`](autorais/harness-agent-ready/skills/verify-change/SKILL.md) | Run the repo's verification ladder cheapest-first, read failure-only output, and decide what to fix. |
| [`write-adr`](autorais/harness-agent-ready/skills/write-adr/SKILL.md) | Write an Architecture Decision Record in docs/adr using the repo template, including how the decision is enforced. |

### `curadoria/addy-osmani`

| Skill | O que faz |
|---|---|
| [`api-and-interface-design`](curadoria/addy-osmani/skills/api-and-interface-design/SKILL.md) | Guides stable API and interface design. |
| [`browser-testing-with-devtools`](curadoria/addy-osmani/skills/browser-testing-with-devtools/SKILL.md) | Tests in real browsers via Chrome DevTools MCP. |
| [`ci-cd-and-automation`](curadoria/addy-osmani/skills/ci-cd-and-automation/SKILL.md) | Automates CI/CD pipeline setup. |
| [`code-review-and-quality`](curadoria/addy-osmani/skills/code-review-and-quality/SKILL.md) | Conducts multi-axis code review. |
| [`code-simplification`](curadoria/addy-osmani/skills/code-simplification/SKILL.md) | Simplifies code for clarity. |
| [`constraint-driven-development`](curadoria/addy-osmani/skills/constraint-driven-development/SKILL.md) | Establishes a project's quality bar as a written contract and stops agents quietly lowering it. |
| [`context-engineering`](curadoria/addy-osmani/skills/context-engineering/SKILL.md) | Optimizes agent context setup. |
| [`debugging-and-error-recovery`](curadoria/addy-osmani/skills/debugging-and-error-recovery/SKILL.md) | Guides systematic root-cause debugging. |
| [`deprecation-and-migration`](curadoria/addy-osmani/skills/deprecation-and-migration/SKILL.md) | Manages deprecation and migration. |
| [`documentation-and-adrs`](curadoria/addy-osmani/skills/documentation-and-adrs/SKILL.md) | Records decisions and documentation. |
| [`doubt-driven-development`](curadoria/addy-osmani/skills/doubt-driven-development/SKILL.md) | Subjects every non-trivial decision to a fresh-context adversarial review before it stands. |
| [`frontend-ui-engineering`](curadoria/addy-osmani/skills/frontend-ui-engineering/SKILL.md) | Builds production-quality, accessible, responsive user-facing UIs. |
| [`git-workflow-and-versioning`](curadoria/addy-osmani/skills/git-workflow-and-versioning/SKILL.md) | Structures git workflow practices. |
| [`idea-refine`](curadoria/addy-osmani/skills/idea-refine/SKILL.md) | Refines raw ideas into sharp, actionable concepts through structured divergent and convergent thinking. |
| [`incremental-implementation`](curadoria/addy-osmani/skills/incremental-implementation/SKILL.md) | Delivers changes incrementally in thin, verifiable slices. |
| [`interview-me`](curadoria/addy-osmani/skills/interview-me/SKILL.md) | Extracts what the user actually wants instead of what they think they should want. |
| [`observability-and-instrumentation`](curadoria/addy-osmani/skills/observability-and-instrumentation/SKILL.md) | Instruments code so production behavior is visible and diagnosable. |
| [`performance-optimization`](curadoria/addy-osmani/skills/performance-optimization/SKILL.md) | Optimizes application performance across frontend, backend, queries, and databases. |
| [`planning-and-task-breakdown`](curadoria/addy-osmani/skills/planning-and-task-breakdown/SKILL.md) | Breaks work into ordered tasks. |
| [`security-and-hardening`](curadoria/addy-osmani/skills/security-and-hardening/SKILL.md) | Hardens code against vulnerabilities. |
| [`shipping-and-launch`](curadoria/addy-osmani/skills/shipping-and-launch/SKILL.md) | Prepares production launches. |
| [`source-driven-development`](curadoria/addy-osmani/skills/source-driven-development/SKILL.md) | Grounds every implementation decision in official documentation. |
| [`spec-driven-development`](curadoria/addy-osmani/skills/spec-driven-development/SKILL.md) | Creates specs before coding. |
| [`test-driven-development`](curadoria/addy-osmani/skills/test-driven-development/SKILL.md) | Drives development with tests using the red-green-refactor loop. |
| [`using-agent-skills`](curadoria/addy-osmani/skills/using-agent-skills/SKILL.md) | Discovers and invokes agent skills. |

### `curadoria/felipe-rodrigues`

| Skill | O que faz |
|---|---|
| [`tlc-spec-driven`](curadoria/felipe-rodrigues/skills/tlc-spec-driven/SKILL.md) | Feature planning and implementation with 4 adaptive phases (Specify, Design, Tasks, Execute). |

### `curadoria/matt-pocock`

| Skill | O que faz |
|---|---|
| [`ask-matt`](curadoria/matt-pocock/skills/engineering/ask-matt/SKILL.md) | Ask which skill or flow fits your situation. |
| [`chief-of-staff`](curadoria/matt-pocock/skills/in-progress/chief-of-staff/SKILL.md) | Pursue a long-running goal in a single session by co-ordinating subagents. |
| [`claude-handoff`](curadoria/matt-pocock/skills/in-progress/claude-handoff/SKILL.md) | Hand the current conversation off to a fresh background agent that picks up the work immediately. |
| [`code-review`](curadoria/matt-pocock/skills/engineering/code-review/SKILL.md) | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standa |
| [`codebase-design`](curadoria/matt-pocock/skills/engineering/codebase-design/SKILL.md) | Shared vocabulary for designing deep modules. |
| [`diagnosing-bugs`](curadoria/matt-pocock/skills/engineering/diagnosing-bugs/SKILL.md) | Diagnosis loop for hard bugs and performance regressions. |
| [`domain-modeling`](curadoria/matt-pocock/skills/engineering/domain-modeling/SKILL.md) | Build and sharpen a project's domain model. |
| [`git-guardrails-claude-code`](curadoria/matt-pocock/skills/misc/git-guardrails-claude-code/SKILL.md) | Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. |
| [`grill-me`](curadoria/matt-pocock/skills/productivity/grill-me/SKILL.md) | A relentless interview to sharpen a plan or design. |
| [`grill-with-docs`](curadoria/matt-pocock/skills/engineering/grill-with-docs/SKILL.md) | A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go. |
| [`grilling`](curadoria/matt-pocock/skills/productivity/grilling/SKILL.md) | Grill the user relentlessly about a plan, decision, or idea. |
| [`handoff`](curadoria/matt-pocock/skills/productivity/handoff/SKILL.md) | Compact the current conversation into a handoff document for another agent to pick up. |
| [`implement`](curadoria/matt-pocock/skills/engineering/implement/SKILL.md) | Implement a piece of work based on a spec or set of tickets. |
| [`implement-spec`](curadoria/matt-pocock/skills/engineering/implement-spec/SKILL.md) | Implement the result of /to-spec and /to-tickets in code. |
| [`improve-codebase-architecture`](curadoria/matt-pocock/skills/engineering/improve-codebase-architecture/SKILL.md) | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick. |
| [`loop-me`](curadoria/matt-pocock/skills/in-progress/loop-me/SKILL.md) | Grill me about specs for the workflows I want to build, within this workspace. |
| [`migrate-to-shoehorn`](curadoria/matt-pocock/skills/misc/migrate-to-shoehorn/SKILL.md) | Migrate test files from `as` type assertions to @total-typescript/shoehorn. |
| [`pr`](curadoria/matt-pocock/skills/engineering/pr/SKILL.md) | Use when writing a PR body. |
| [`prototype`](curadoria/matt-pocock/skills/engineering/prototype/SKILL.md) | Build a throwaway prototype to answer a design question. |
| [`research`](curadoria/matt-pocock/skills/engineering/research/SKILL.md) | Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. |
| [`retro`](curadoria/matt-pocock/skills/engineering/retro/SKILL.md) | Conduct a retrospective on a coding session. |
| [`scaffold-exercises`](curadoria/matt-pocock/skills/misc/scaffold-exercises/SKILL.md) | Create exercise directory structures with sections, problems, solutions, and explainers that pass linting. |
| [`setup-matt-pocock-skills`](curadoria/matt-pocock/skills/engineering/setup-matt-pocock-skills/SKILL.md) | Configure this repo for the engineering skills: set up its issue tracker, triage label vocabulary, and domain doc layout. |
| [`setup-pre-commit`](curadoria/matt-pocock/skills/misc/setup-pre-commit/SKILL.md) | Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo. |
| [`setup-ts-deep-modules`](curadoria/matt-pocock/skills/in-progress/setup-ts-deep-modules/SKILL.md) | Wire dependency-cruiser into a TypeScript repo so each package is a deep module, with implementation hidden in subfolders and reachable only through its entry-p |
| [`tdd`](curadoria/matt-pocock/skills/engineering/tdd/SKILL.md) | Test-driven development. |
| [`teach`](curadoria/matt-pocock/skills/productivity/teach/SKILL.md) | Teach the user a new skill or concept, within this workspace. |
| [`to-questionnaire`](curadoria/matt-pocock/skills/productivity/to-questionnaire/SKILL.md) | Turn a decision you can't fully answer into a questionnaire for someone else to fill in. |
| [`to-spec`](curadoria/matt-pocock/skills/engineering/to-spec/SKILL.md) | Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed. |
| [`to-tickets`](curadoria/matt-pocock/skills/engineering/to-tickets/SKILL.md) | Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edg |
| [`triage`](curadoria/matt-pocock/skills/engineering/triage/SKILL.md) | Move issues and external PRs through a state machine of triage roles, categorise, verify, grill if needed, and write agent-ready briefs. |
| [`wait-what`](curadoria/matt-pocock/skills/productivity/wait-what/SKILL.md) | Stop. |
| [`wayfinder`](curadoria/matt-pocock/skills/engineering/wayfinder/SKILL.md) | Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a time until |
| [`wizard`](curadoria/matt-pocock/skills/engineering/wizard/SKILL.md) | Generate an interactive bash wizard that walks a human through steps only they can perform. |
| [`writing-beats`](curadoria/matt-pocock/skills/in-progress/writing-beats/SKILL.md) | Writing, exploit; assemble raw material into a journey of beats, grounding each term before a beat leans on it. |
| [`writing-for-agents`](curadoria/matt-pocock/skills/productivity/writing-for-agents/SKILL.md) | Writing documents for agents. |
| [`writing-fragments`](curadoria/matt-pocock/skills/in-progress/writing-fragments/SKILL.md) | Writing, explore: mine raw fragments, no structure yet. |
| [`writing-shape`](curadoria/matt-pocock/skills/in-progress/writing-shape/SKILL.md) | Writing, exploit: shape raw material into an article, paragraph by paragraph. |

### `curadoria/matteo-collina`

| Skill | O que faz |
|---|---|
| [`documentation`](curadoria/matteo-collina/skills/documentation/SKILL.md) | Creates, structures, and reviews technical documentation following the Diátaxis framework (tutorials, how-to guides, reference, and explanation pages). |
| [`fastify-best-practices`](curadoria/matteo-collina/skills/fastify/SKILL.md) | Guides development of Fastify Node.js backend servers and REST APIs using TypeScript or JavaScript. |
| [`init`](curadoria/matteo-collina/skills/init/SKILL.md) | Creates, updates, or optimizes an AGENTS.md file for a repository with minimal, high-signal instructions covering non-discoverable coding conventions, tooling q |
| [`linting-neostandard-eslint9`](curadoria/matteo-collina/skills/linting-neostandard-eslint9/SKILL.md) | Configures ESLint v9 flat config and neostandard for JavaScript and TypeScript projects, including migrating from legacy `.eslintrc*` files or the `standard` pa |
| [`node`](curadoria/matteo-collina/skills/node/SKILL.md) | Provides domain-specific best practices for Node.js development with TypeScript, covering type stripping, async patterns, error handling, streams, modules, test |
| [`nodejs-core`](curadoria/matteo-collina/skills/nodejs-core/SKILL.md) | Contributes to and debugs Node.js core, including nodejs/node commit and PR tone, contribution workflows, native crashes, V8 performance, node-gyp builds, N-API |
| [`oauth`](curadoria/matteo-collina/skills/oauth/SKILL.md) | Implements OAuth 2.0/2.1 authorization flows in Fastify applications — configures authorization code with PKCE, client credentials, device flow, refresh token r |
| [`octocat`](curadoria/matteo-collina/skills/octocat/SKILL.md) | Use this skill whenever the prompt contains any `github.com` URL, even if the user only pastes a link and gives no GitHub-specific keywords. |
| [`skill-optimizer`](curadoria/matteo-collina/skills/skill-optimizer/SKILL.md) | Optimizes AI skills for activation, clarity, and cross-model reliability. |
| [`snipgrapher`](curadoria/matteo-collina/skills/snipgrapher/SKILL.md) | Configures and uses snipgrapher to generate polished code snippet images, including syntax-highlighted PNGs, SVGs, and WebP exports with custom themes, profiles |
| [`typescript-magician`](curadoria/matteo-collina/skills/typescript-magician/SKILL.md) | Designs complex generic types, refactors `any` types to strict alternatives, creates type guards and utility types, and resolves TypeScript compiler errors. |

### `curadoria/patterns-dev`

| Skill | O que faz |
|---|---|
| [`ai-ui-patterns`](curadoria/patterns-dev/skills/react/ai-ui-patterns/SKILL.md) | Teaches design patterns for building AI-powered React interfaces. |
| [`async-components`](curadoria/patterns-dev/skills/vue/async-components/SKILL.md) | Teaches async component loading in Vue for performance optimization. |
| [`bundle-splitting`](curadoria/patterns-dev/skills/javascript/bundle-splitting/SKILL.md) | Teaches bundle splitting techniques for web performance. |
| [`client-side-rendering`](curadoria/patterns-dev/skills/react/client-side-rendering/SKILL.md) | Teaches client-side rendering (CSR) for React applications. |
| [`command-pattern`](curadoria/patterns-dev/skills/javascript/command-pattern/SKILL.md) | Teaches the command pattern for decoupling task execution from invocation. |
| [`components`](curadoria/patterns-dev/skills/vue/components/SKILL.md) | Teaches Vue component fundamentals including markup, logic, and styles. |
| [`composables`](curadoria/patterns-dev/skills/vue/composables/SKILL.md) | Teaches Vue composables for reusable stateful logic with the Composition API. |
| [`compound-pattern`](curadoria/patterns-dev/skills/react/compound-pattern/SKILL.md) | Teaches the compound component pattern for shared implicit state. |
| [`compression`](curadoria/patterns-dev/skills/javascript/compression/SKILL.md) | Teaches JavaScript compression techniques including Gzip and Brotli. |
| [`container-presentational`](curadoria/patterns-dev/skills/vue/container-presentational/SKILL.md) | Teaches the container/presentational pattern for Vue components. |
| [`data-provider`](curadoria/patterns-dev/skills/vue/data-provider/SKILL.md) | Teaches the data provider pattern using renderless components and scoped slots. |
| [`dynamic-components`](curadoria/patterns-dev/skills/vue/dynamic-components/SKILL.md) | Teaches dynamic component switching with Vue's <component> element. |
| [`dynamic-import`](curadoria/patterns-dev/skills/javascript/dynamic-import/SKILL.md) | Teaches dynamic import() for on-demand code loading. |
| [`factory-pattern`](curadoria/patterns-dev/skills/javascript/factory-pattern/SKILL.md) | Teaches the factory pattern for flexible object creation. |
| [`flyweight-pattern`](curadoria/patterns-dev/skills/javascript/flyweight-pattern/SKILL.md) | Teaches the flyweight pattern for memory optimization. |
| [`hoc-pattern`](curadoria/patterns-dev/skills/react/hoc-pattern/SKILL.md) | Teaches the Higher-Order Component (HOC) pattern for logic reuse. |
| [`hooks-pattern`](curadoria/patterns-dev/skills/react/hooks-pattern/SKILL.md) | Teaches React Hooks for reusing stateful logic across components. |
| [`import-on-interaction`](curadoria/patterns-dev/skills/javascript/import-on-interaction/SKILL.md) | Teaches interaction-based lazy loading for non-critical resources. |
| [`import-on-visibility`](curadoria/patterns-dev/skills/javascript/import-on-visibility/SKILL.md) | Teaches visibility-based lazy loading using Intersection Observer. |
| [`incremental-static-rendering`](curadoria/patterns-dev/skills/react/incremental-static-rendering/SKILL.md) | Teaches Incremental Static Regeneration (ISR) for updating static content post-build. |
| [`islands-architecture`](curadoria/patterns-dev/skills/javascript/islands-architecture/SKILL.md) | Teaches the islands architecture pattern for partial hydration. |
| [`js-performance-patterns`](curadoria/patterns-dev/skills/javascript/js-performance-patterns/SKILL.md) | Provides framework-agnostic JavaScript runtime performance patterns. |
| [`loading-sequence`](curadoria/patterns-dev/skills/javascript/loading-sequence/SKILL.md) | Teaches resource loading sequence optimization for Core Web Vitals. |
| [`mediator-pattern`](curadoria/patterns-dev/skills/javascript/mediator-pattern/SKILL.md) | Teaches the mediator pattern for centralized component communication. |
| [`mixin-pattern`](curadoria/patterns-dev/skills/javascript/mixin-pattern/SKILL.md) | Teaches the mixin pattern for sharing functionality without inheritance. |
| [`module-pattern`](curadoria/patterns-dev/skills/javascript/module-pattern/SKILL.md) | Teaches the module pattern for code organization and encapsulation. |
| [`observer-pattern`](curadoria/patterns-dev/skills/javascript/observer-pattern/SKILL.md) | Teaches the observer pattern for event-driven communication. |
| [`prefetch`](curadoria/patterns-dev/skills/javascript/prefetch/SKILL.md) | Teaches resource prefetching strategies for faster navigation. |
| [`preload`](curadoria/patterns-dev/skills/javascript/preload/SKILL.md) | Teaches resource preloading to prioritize critical assets. |
| [`presentational-container-pattern`](curadoria/patterns-dev/skills/react/presentational-container-pattern/SKILL.md) | Teaches the presentational/container pattern for separating view and logic. |
| [`progressive-hydration`](curadoria/patterns-dev/skills/react/progressive-hydration/SKILL.md) | Teaches progressive hydration for prioritized client-side interactivity. |
| [`prototype-pattern`](curadoria/patterns-dev/skills/javascript/prototype-pattern/SKILL.md) | Teaches the prototype pattern for property sharing via the prototype chain. |
| [`provide-inject`](curadoria/patterns-dev/skills/vue/provide-inject/SKILL.md) | Teaches Vue's provide/inject API for dependency injection across components. |
| [`provider-pattern`](curadoria/patterns-dev/skills/javascript/provider-pattern/SKILL.md) | Teaches the provider pattern for sharing data across component trees. |
| [`proxy-pattern`](curadoria/patterns-dev/skills/javascript/proxy-pattern/SKILL.md) | Teaches the proxy pattern for intercepting object operations. |
| [`prpl`](curadoria/patterns-dev/skills/javascript/prpl/SKILL.md) | Teaches the PRPL pattern for optimizing initial page load. |
| [`react-2026`](curadoria/patterns-dev/skills/react/react-2026/SKILL.md) | Provides a comprehensive guide to the modern React 2026 stack. |
| [`react-composition-2026`](curadoria/patterns-dev/skills/react/react-composition-2026/SKILL.md) | Teaches modern React composition patterns for 2025/2026. |
| [`react-data-fetching`](curadoria/patterns-dev/skills/react/react-data-fetching/SKILL.md) | Teaches modern React data fetching patterns with TanStack Query, SWR, and Suspense. |
| [`react-render-optimization`](curadoria/patterns-dev/skills/react/react-render-optimization/SKILL.md) | Teaches React rendering performance optimization patterns. |
| [`react-selective-hydration`](curadoria/patterns-dev/skills/react/react-selective-hydration/SKILL.md) | Teaches selective hydration combined with streaming SSR in React 18+. |
| [`react-server-components`](curadoria/patterns-dev/skills/react/react-server-components/SKILL.md) | Teaches React Server Components for zero-bundle server rendering. |
| [`render-functions`](curadoria/patterns-dev/skills/vue/render-functions/SKILL.md) | Teaches Vue render functions and JSX for programmatic template creation. |
| [`render-props-pattern`](curadoria/patterns-dev/skills/react/render-props-pattern/SKILL.md) | Teaches the render props pattern for flexible component composition. |
| [`renderless-components`](curadoria/patterns-dev/skills/vue/renderless-components/SKILL.md) | Teaches the renderless component pattern for logic-only Vue components. |
| [`route-based`](curadoria/patterns-dev/skills/javascript/route-based/SKILL.md) | Teaches route-based code splitting for single-page applications. |
| [`script-setup`](curadoria/patterns-dev/skills/vue/script-setup/SKILL.md) | Teaches Vue's script setup syntax for concise Composition API usage. |
| [`server-side-rendering`](curadoria/patterns-dev/skills/react/server-side-rendering/SKILL.md) | Teaches server-side rendering (SSR) for React applications. |
| [`singleton-pattern`](curadoria/patterns-dev/skills/javascript/singleton-pattern/SKILL.md) | Teaches the singleton pattern for managing a single shared instance. |
| [`state-management`](curadoria/patterns-dev/skills/vue/state-management/SKILL.md) | Teaches Vue state management with stores, Pinia, and the Composition API. |
| [`static-import`](curadoria/patterns-dev/skills/javascript/static-import/SKILL.md) | Teaches static ES2015 import syntax for module dependencies. |
| [`static-rendering`](curadoria/patterns-dev/skills/react/static-rendering/SKILL.md) | Teaches static rendering (SSG) for build-time HTML generation. |
| [`streaming-ssr`](curadoria/patterns-dev/skills/react/streaming-ssr/SKILL.md) | Teaches streaming server-side rendering for chunked HTML delivery. |
| [`third-party`](curadoria/patterns-dev/skills/javascript/third-party/SKILL.md) | Teaches strategies for mitigating third-party script performance impact. |
| [`tree-shaking`](curadoria/patterns-dev/skills/javascript/tree-shaking/SKILL.md) | Teaches tree shaking for dead code elimination in JavaScript bundles. |
| [`view-transitions`](curadoria/patterns-dev/skills/javascript/view-transitions/SKILL.md) | Teaches the View Transitions API for animating DOM changes. |
| [`virtual-lists`](curadoria/patterns-dev/skills/javascript/virtual-lists/SKILL.md) | Teaches virtual list (windowing) techniques for rendering large datasets. |
| [`vite-bundle-optimization`](curadoria/patterns-dev/skills/javascript/vite-bundle-optimization/SKILL.md) | Teaches Vite-specific bundle optimization patterns. |

### `curadoria/philosophy-of-software-design`

| Skill | O que faz |
|---|---|
| [`a-philosophy-of-software-design-skills`](curadoria/philosophy-of-software-design/skills/a-philosophy-of-software-design/SKILL.md) | Comprehensive guide to software design based on "A Philosophy of Software Design" by John Ousterhout. |

### `curadoria/squid`

| Skill | O que faz |
|---|---|
| [`squid-architecture-review`](curadoria/squid/skills/squid-architecture-review/SKILL.md) | Periodic architectural sweep — reads existing ADRs, maps modules/dependencies/layering, and |
| [`squid-clean-docs`](curadoria/squid/skills/squid-clean-docs/SKILL.md) | Strip redundancy from prose — docs, READMEs, code comments, docstrings — keeping behaviour |
| [`squid-clean-harness`](curadoria/squid/skills/squid-clean-harness/SKILL.md) | Shrink an agent harness (.agents/ skills + resources) to the minimum tokens that keep the exact |
| [`squid-clean-memory`](curadoria/squid/skills/squid-clean-memory/SKILL.md) | Shrink the memory files sessions load — the root AGENTS.md plus every nested AGENTS.md / |
| [`squid-grilling`](curadoria/squid/skills/squid-grilling/SKILL.md) | Interview the user relentlessly about a plan or design. |
| [`squid-implement-night`](curadoria/squid/skills/squid-implement-night/SKILL.md) | Run the full agent-team pipeline end-to-end for one feature whose Tasks Plan is already approved |
| [`squid-implement-task`](curadoria/squid/skills/squid-implement-task/SKILL.md) | Implement one task — or a whole list / an approved Tasks Plan — via the inner SWE↔Tester loop, |
| [`squid-plan`](curadoria/squid/skills/squid-plan/SKILL.md) | Turn a raw feature spec into an approved Tasks Plan — grill the spec, have the Product Architect |
| [`squid-refactor`](curadoria/squid/skills/squid-refactor/SKILL.md) | Plan a refactor as an ordered, commit-grain Tasks Plan with structural acceptance criteria |
| [`squid-review`](curadoria/squid/skills/squid-review/SKILL.md) | Push the committed feature branch, create or update its PR, then run Product Architect |
| [`squid-review-ci`](curadoria/squid/skills/squid-review-ci/SKILL.md) | Drive CI green on a pushed, review-clean feature PR — On-Call diagnoses failures and hands fix |
| [`squid-scaffold`](curadoria/squid/skills/squid-scaffold/SKILL.md) | Bootstrap a new repo or component from the opinionated spec library (mode=create), or audit an |
| [`squid-testing-python`](curadoria/squid/skills/squid-testing-python/SKILL.md) | Write and evaluate effective Python tests using pytest. |
| [`squid-triage-issue`](curadoria/squid/skills/squid-triage-issue/SKILL.md) | Bug intake — localise the suspected code, capture a deterministic reproducer, and emit a groomed |
| [`squid-write-skill`](curadoria/squid/skills/squid-write-skill/SKILL.md) | Reference for writing and editing skills well — the vocabulary and principles that make a skill predictable. |

### `curadoria/vercel-labs`

| Skill | O que faz |
|---|---|
| [`deploy-to-vercel`](curadoria/vercel-labs/skills/deploy-to-vercel/SKILL.md) | Deploy applications and websites to Vercel. |
| [`vercel-cli-with-tokens`](curadoria/vercel-labs/skills/vercel-cli-with-tokens/SKILL.md) | Deploy and manage projects on Vercel using token-based authentication. |
| [`vercel-composition-patterns`](curadoria/vercel-labs/skills/composition-patterns/SKILL.md) | React composition patterns that scale. |
| [`vercel-optimize`](curadoria/vercel-labs/skills/vercel-optimize/SKILL.md) | Use for Vercel cost and performance optimization on deployed projects, especially Next.js, SvelteKit, Nuxt, and limited Astro apps. |
| [`vercel-react-best-practices`](curadoria/vercel-labs/skills/react-best-practices/SKILL.md) | React and Next.js performance optimization guidelines from Vercel Engineering. |
| [`vercel-react-native-skills`](curadoria/vercel-labs/skills/react-native-skills/SKILL.md) | React Native and Expo best practices for building performant mobile apps. |
| [`vercel-react-view-transitions`](curadoria/vercel-labs/skills/react-view-transitions/SKILL.md) | Guide for implementing smooth, native-feeling animations using React's View Transition API (`<ViewTransition>` component, `addTransitionType`, and CSS view tran |
| [`web-design-guidelines`](curadoria/vercel-labs/skills/web-design-guidelines/SKILL.md) | Review UI code for Web Interface Guidelines compliance. |
| [`writing-guidelines`](curadoria/vercel-labs/skills/writing-guidelines/SKILL.md) | Review docs/prose for Writing Guidelines compliance. |
