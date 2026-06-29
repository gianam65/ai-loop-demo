import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';

export default [
  {
    // web/app/routes is Shopify-app-shell glue requiring the Remix/Shopify
    // runtime (only present after `shopify app` scaffolding); excluded from gates.
    ignores: ['dist/**', 'node_modules/**', '.ai/**', 'coverage/**', 'web/app/routes/**'],
  },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      // TypeScript itself resolves identifiers/globals (fetch, JSX, …); the core
      // no-undef rule produces false positives on typed code, so defer to tsc.
      'no-undef': 'off',
      // The product brief forbids `any` and duplicated/unused code.
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
    },
  },
];
