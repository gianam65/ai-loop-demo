import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    // Default to a fast node environment; web tests opt into jsdom via a
    // per-file `// @vitest-environment jsdom` pragma.
    environment: 'node',
    include: ['src/**/*.test.{ts,tsx}', 'web/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts', 'web/**/*.ts', 'web/**/*.tsx'],
      exclude: ['**/*.test.*', '**/index.ts'],
    },
  },
});
