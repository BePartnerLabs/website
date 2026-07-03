import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    // Integration tests run under vitest.integration.config.ts (Workers pool,
    // real D1 binding) — excluded here since they need cloudflare:workers,
    // which doesn't resolve in the plain node environment.
    exclude: ['**/node_modules/**', '**/*.integration.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
    },
  },
})
