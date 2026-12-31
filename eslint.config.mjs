import svelteParser from 'svelte-eslint-parser'

import js from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginSvelte from 'eslint-plugin-svelte'
import globals from 'globals'
import typescriptEslint from 'typescript-eslint'

// `#lib/` is resolved from package.json, which takes the full file name
const restrictedImportSyntax = [
  {
    selector:
      'ImportDeclaration[source.value=/^(?!#lib\\/).*\\/.*\\.(?!(svelte|svg|json|css)$)\\w+$/]',
    message:
      'Unnecessary file extension in import. Only .svelte, .svg, .json, and .css extensions are allowed.',
  },
  {
    selector: 'ImportDeclaration[source.value=/\\/index$/]',
    message: 'Do not import from /index explicitly. Import from the directory instead.',
  },
]

export default typescriptEslint.config(
  js.configs.recommended,
  ...typescriptEslint.configs.recommended,
  ...eslintPluginSvelte.configs['flat/recommended'],
  eslintConfigPrettier,
  ...eslintPluginSvelte.configs['flat/prettier'],
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.node, ...globals.browser },
    },
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: {
      parser: svelteParser,
      parserOptions: {
        parser: typescriptEslint.parser,
        extraFileExtensions: ['.svelte'],
      },
    },
  },
  {
    files: ['src/lib/components/ui/**/*.svelte'],
    rules: {
      'svelte/valid-compile': 'off',
      'svelte/no-navigation-without-resolve': 'off',
    },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-restricted-syntax': ['error', ...restrictedImportSyntax],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@lucide/svelte',
              message: 'Import icons via deep paths: @lucide/svelte/icons/<name>',
            },
          ],
        },
      ],
    },
  },
  {
    // The audit workflows run these with Node alone, which resolves no import without its extension
    files: [
      'scripts/{check-audit-diff,read-audit-state,report-audit-drift}.ts',
      'scripts/dependency-audit.test.ts',
    ],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    ignores: [
      '**/.svelte-kit',
      '**/build',
      '**/dist',
      '**/node_modules',
      '**/package',
      'scripts/wordlist-en.ts',
      '.claude/settings.local.json',
    ],
  },
)
