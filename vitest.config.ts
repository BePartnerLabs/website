import { globSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'

// Declares every issue tag used in the specs, so strict mode still catches typos.
const specs = globSync('src/**/*.test.ts').map((file) => readFileSync(file, 'utf8'))
const issueTags = new Set(
  specs.flatMap((spec) => spec.match(/(?<=['"`])issue-\d+(?=['"`])/g) ?? []),
)

export default defineConfig({
  test: {
    globals: true,
    tags: [...issueTags].map((name) => ({ name })),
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
