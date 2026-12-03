// Lint is a verifier: agents can't edit this file (guard-paths hook), and changes ship in their own PR.
// Needs: @nx/eslint-plugin, typescript-eslint, eslint-plugin-react-hooks ≥ 6 (React Compiler rules), eslint-plugin-sonarjs.
import nx from '@nx/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import sonarjs from 'eslint-plugin-sonarjs';

const EFFECT_IN_UI =
  'ui libs render props and emit events; effects are not allowed here (ADR-0004). Derive the value during render, ' +
  'move the side effect into the event handler of the feature that owns it, or reset state with `key`. ' +
  'See docs/guides/react-patterns.md §2.';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/react'],
  { ignores: ['**/dist', '**/.next', '**/src/generated/**', '**/coverage'] },

  // FF-01: layers and domains (ADR-0003). Error messages from this rule name the tags involved.
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            { sourceTag: 'type:app', onlyDependOnLibsWithTags: ['type:feature', 'type:ui', 'type:data-access', 'type:util'] },
            { sourceTag: 'type:feature', onlyDependOnLibsWithTags: ['type:feature', 'type:ui', 'type:data-access', 'type:util'] },
            { sourceTag: 'type:ui', onlyDependOnLibsWithTags: ['type:ui', 'type:util'] },
            { sourceTag: 'type:data-access', onlyDependOnLibsWithTags: ['type:data-access', 'type:util'] },
            { sourceTag: 'type:util', onlyDependOnLibsWithTags: ['type:util'] },

            { sourceTag: 'scope:cart', onlyDependOnLibsWithTags: ['scope:cart', 'scope:shared'] },
            { sourceTag: 'scope:checkout', onlyDependOnLibsWithTags: ['scope:checkout', 'scope:shared'] },
            { sourceTag: 'scope:catalog', onlyDependOnLibsWithTags: ['scope:catalog', 'scope:shared'] },
            { sourceTag: 'scope:shared', onlyDependOnLibsWithTags: ['scope:shared'] },
            // Prototypes can use anything; nothing may depend on them.
            { sourceTag: 'scope:sandbox', onlyDependOnLibsWithTags: ['*'] },
          ],
        },
      ],
    },
  },

  // Types, complexity and React rules everywhere.
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: { 'react-hooks': reactHooks, sonarjs },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-ignore': true, 'ts-nocheck': true, 'ts-expect-error': 'allow-with-description', minimumDescriptionLength: 10 },
      ],
      'sonarjs/cognitive-complexity': ['error', 15],
      'max-lines': ['warn', { max: 400, skipBlankLines: true, skipComments: true }],

      // React Compiler-era rules from eslint-plugin-react-hooks (react.dev/reference/eslint-plugin-react-hooks)
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'react-hooks/set-state-in-effect': 'error',
      'react-hooks/set-state-in-render': 'error',
      'react-hooks/purity': 'error',
      'react-hooks/refs': 'error',
      'react-hooks/immutability': 'error',
      'react-hooks/static-components': 'error',
      'react-hooks/preserve-manual-memoization': 'warn',
    },
  },

  // ADR-0004: no effects in ui libs. DS primitives that need one live in libs/shared/ui-primitives.
  {
    files: ['libs/*/ui-*/**/*.tsx', 'libs/*/ui-*/**/*.ts'],
    ignores: ['libs/shared/ui-primitives/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: "CallExpression[callee.name=/^use(Layout)?Effect$/]", message: EFFECT_IN_UI },
        { selector: "CallExpression[callee.property.name=/^use(Layout)?Effect$/]", message: EFFECT_IN_UI },
      ],
      // One rule entry per file group: a later block setting the same rule replaces it, so ui keeps both patterns here.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['**/data-access', '**/data-access/**'], message: 'ui libs receive data through props; fetching belongs to data-access, wired in a feature lib.' },
            { group: ['**/generated', '**/generated/**'], message: 'DTOs stay inside data-access. Import the domain type from the lib index instead.' },
          ],
        },
      ],
    },
  },

  // Generated contracts are read through mappers only (golden principle 1).
  {
    files: ['libs/*/feature-*/**/*.{ts,tsx}', 'apps/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['**/generated', '**/generated/**'], message: 'DTOs stay inside data-access. Import the domain type from the lib index instead.' }] },
      ],
    },
  },
];
