import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Vitest 4+ no longer excludes dist/ by default; skip compiled test copies.
    exclude: ['**/node_modules/**', '**/dist/**'],
  },
});
