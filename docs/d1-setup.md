# D1 setup for contact form storage

Contact form submissions are stored in a Cloudflare D1 database (`contact_submissions` table) via Drizzle ORM. Each submission also sends a notification to `hello@bepartnerlabs.com` through Cloudflare Email Service (`src/notifications/contact.ts`); if that email fails, the submission stays in D1. Read submissions via `wrangler d1 execute` or the Cloudflare dashboard's D1 browser.

## Status (already done)

- Database created: `bpl-website` (`wrangler d1 create bpl-website`)
- Real `database_id` wired into `wrangler.jsonc`
- Migration `0000_broken_doomsday.sql` applied to the real database via `wrangler d1 migrations apply bpl-website --remote`

## Automated migrations on deploy

`deploy:worker` (`npm run deploy:worker` / `pnpm run deploy:worker`) runs `wrangler d1 migrations apply bpl-website --remote` before `wrangler deploy`. **This needs no extra secrets** — Workers Builds is already authenticated as your Cloudflare account for the deploy step, and `wrangler d1 migrations` uses that same auth.

To make Cloudflare actually run this on every deploy: **Cloudflare dashboard → Workers & Pages → website → Settings → Build → Deploy command** → set it to `pnpm run deploy:worker` (overriding the default `wrangler deploy`).

Migrations are tracked by `wrangler d1 migrations apply` in the database's own `d1_migrations` table — it only applies migrations not already applied, so this is safe to run on every deploy even when there's nothing new.

## Local development

Local dev uses a separate, local-only D1 simulation (no real Cloudflare account needed):

```sh
wrangler d1 migrations apply bpl-website --local
```

Query it directly to inspect submissions during development:

```sh
wrangler d1 execute bpl-website --local --command "SELECT * FROM contact_submissions ORDER BY created_at DESC"
```

Query the real database the same way, with `--remote` instead of `--local`.

## Changing the schema later

1. Edit `src/db/schema.ts`.
2. `pnpm exec drizzle-kit generate` — writes a new numbered `.sql` file to `migrations/` (Drizzle's schema-diffing, used only to *generate* the SQL — not to apply it; see note below).
3. `wrangler d1 migrations apply bpl-website --local` to test locally.
4. Either let the next deploy apply it automatically (see above), or run `wrangler d1 migrations apply bpl-website --remote` yourself.

**Do not use `drizzle-kit migrate` against this database.** It tracks applied migrations separately from `wrangler d1 migrations apply` (different tracking table), and since this database's migration history is tracked via wrangler, mixing the two would make `drizzle-kit migrate` try to re-run migration `0000` and fail with a "table already exists" error. Drizzle is used here only to *generate* the SQL from the schema — `wrangler d1 migrations apply` is the single source of truth for what's actually been applied.
