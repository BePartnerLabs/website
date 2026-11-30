import { defineConfig } from 'drizzle-kit'

// Only used for `drizzle-kit generate` (schema → SQL migration files).
// Applying migrations to the real database happens via
// `wrangler d1 migrations apply`, not `drizzle-kit migrate` — see
// docs/d1-setup.md for why. No credentials needed here as a result.
export default defineConfig({
  dialect: 'sqlite',
  schema: './src/db/schema.ts',
  out: './migrations',
})
