import { describe, it, expect } from 'vitest'
import { env } from 'cloudflare:test'
import { eq } from 'drizzle-orm'
import { getDb } from './client'
import { contactSubmissions } from './schema'

// Runs against the real D1 binding (local Miniflare simulation), via
// vitest.integration.config.ts. `pnpm run test:integration`.
describe('contact_submissions D1 integration', () => {
  it('inserts a submission and reads it back', async () => {
    const db = getDb(env.DB)

    await db.insert(contactSubmissions).values({
      name: 'Integration Test',
      email: 'integration@example.com',
      company: 'Test Co',
      message: 'This came from the integration test.',
      intent: 'discovery',
    })

    const rows = await db
      .select()
      .from(contactSubmissions)
      .where(eq(contactSubmissions.email, 'integration@example.com'))

    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({
      name: 'Integration Test',
      email: 'integration@example.com',
      company: 'Test Co',
      message: 'This came from the integration test.',
      intent: 'discovery',
    })
    expect(rows[0].createdAt).toBeInstanceOf(Date)
  })

  it('allows company to be null', async () => {
    const db = getDb(env.DB)

    await db.insert(contactSubmissions).values({
      name: 'No Company',
      email: 'no-company@example.com',
      company: null,
      message: 'No company provided.',
      intent: 'general',
    })

    const rows = await db
      .select()
      .from(contactSubmissions)
      .where(eq(contactSubmissions.email, 'no-company@example.com'))

    expect(rows).toHaveLength(1)
    expect(rows[0].company).toBeNull()
  })
})
