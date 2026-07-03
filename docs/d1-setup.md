# D1 setup for contact form storage

Contact form submissions are stored in a Cloudflare D1 database (`contact_submissions` table) via Drizzle ORM. There is no email step — submissions land in D1 only; read them via `wrangler d1 execute` or the Cloudflare dashboard's D1 browser for now.

## One-time setup (run these yourself — needs your Cloudflare login)

1. **Create the database:**
   ```sh
   wrangler d1 create bpl-website
   ```
   This prints a `database_id`. Copy it.

2. **Put the real ID into `wrangler.jsonc`:**
   Replace `"REPLACE_WITH_DATABASE_ID"` in the `d1_databases` block with the ID from step 1.

3. **Apply the migration to the real (remote) database using Drizzle:**
   Drizzle's own migrator (`drizzle-kit migrate`) talks to D1 over Cloudflare's HTTP API, so it needs three env vars — set them in `.env` (copy `.env.example`) or export them in your shell:
   - `CLOUDFLARE_ACCOUNT_ID` — Cloudflare dashboard → right sidebar of any page, or `wrangler whoami`
   - `CLOUDFLARE_D1_DATABASE_ID` — the ID from step 1 (same one you put in `wrangler.jsonc`)
   - `CLOUDFLARE_D1_TOKEN` — an API token with D1 edit permission (Cloudflare dashboard → My Profile → API Tokens → Create Token → "D1" template, or add the `D1:Edit` permission to a custom token)

   Then run:
   ```sh
   pnpm exec drizzle-kit migrate
   ```

4. **Redeploy** (or let the next Workers Build pick up the new `wrangler.jsonc`) so the `DB` binding is live in production.

## Local development

Local dev uses a separate, local-only D1 simulation (no real Cloudflare account needed) — apply the migration there once:

```sh
wrangler d1 migrations apply bpl-website --local
```

Query it directly to inspect submissions during development:

```sh
wrangler d1 execute bpl-website --local --command "SELECT * FROM contact_submissions ORDER BY created_at DESC"
```

## Changing the schema later

1. Edit `src/db/schema.ts`.
2. `pnpm exec drizzle-kit generate` — writes a new SQL file to `migrations/`.
3. `wrangler d1 migrations apply bpl-website --local` (to test locally) then `pnpm exec drizzle-kit migrate` (to apply to the real database, needs the env vars from step 3 above).
