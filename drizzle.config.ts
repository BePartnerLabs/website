import { defineConfig } from 'drizzle-kit'

// `drizzle-kit generate` (schema → SQL migration files) works with no
// credentials. `drizzle-kit migrate` (applies migrations to the real D1
// database over Cloudflare's HTTP API) needs these three env vars set —
// see docs/d1-setup.md for where to get each one.
export default defineConfig({
  dialect: 'sqlite',
  driver: 'd1-http',
  schema: './src/db/schema.ts',
  out: './migrations',
  dbCredentials: {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
    databaseId: process.env.CLOUDFLARE_D1_DATABASE_ID!,
    token: process.env.CLOUDFLARE_D1_TOKEN!,
  },
})
