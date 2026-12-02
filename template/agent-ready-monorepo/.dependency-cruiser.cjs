// File-level rules that Nx module boundaries don't cover. Project-level layering lives in eslint.config.mjs.
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'FF-02. A cycle means two modules can only change together. Extract the shared part into a third module both can depend on.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-test-code-in-src',
      severity: 'error',
      comment: 'Production code must not import tests, mocks or MSW handlers.',
      from: { path: '^(apps|libs)/', pathNot: '\\.(spec|test|stories)\\.(ts|tsx)$|/testing/|/__mocks__/' },
      to: { path: '\\.(spec|test)\\.(ts|tsx)$|/__mocks__/|/testing/' },
    },
    {
      name: 'no-sandbox-in-prod',
      severity: 'error',
      comment: 'Prototype code in apps/playground must never ship. Promote it into a lib first.',
      from: { pathNot: '^apps/playground/' },
      to: { path: '^apps/playground/' },
    },
    {
      name: 'no-orphans',
      severity: 'warn',
      comment: 'A file nothing imports is dead code or a missing export. knip gives the full picture.',
      from: {
        orphan: true,
        pathNot: [
          '\\.d\\.ts$',
          '(^|/)\\.[^/]+\\.(js|cjs|mjs|ts|json)$',
          '\\.(spec|test|stories)\\.(ts|tsx)$',
          '(^|/)(vite|vitest|jest|playwright|next)\\.config\\.',
          '^apps/[^/]+/app/',
          '/src/index\\.ts$',
        ],
      },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(^|/)(dist|\\.next|coverage|node_modules)/' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.base.json' },
    enhancedResolveOptions: { exportsFields: ['exports'], conditionNames: ['import', 'require', 'node', 'default'] },
  },
};
