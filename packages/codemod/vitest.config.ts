import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/__tests__/**/*.test.ts'],
    // Each test builds a TypeScript program over real 0.x type declarations.
    testTimeout: 60_000,
    watch: false,
  },
});
