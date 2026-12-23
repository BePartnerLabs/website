import { env } from 'cloudflare:workers'
import type { APIRoute } from 'astro'
import { getDb } from '../../db/client'
import { contactSubmissions } from '../../db/schema'
import { notifyContact } from '../../notifications/contact'

const VALID_INTENTS = ['discovery', 'partnership', 'general']

interface ContactPayload {
  name: string
  email: string
  company?: string
  message: string
  intent: string
  turnstileToken: string
}

function validatePayload(body: unknown): body is ContactPayload {
  if (typeof body !== 'object' || body === null) return false
  const b = body as Record<string, unknown>
  return (
    typeof b.name === 'string' &&
    b.name.trim().length > 0 &&
    typeof b.email === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.message === 'string' &&
    b.message.trim().length > 0 &&
    typeof b.intent === 'string' &&
    typeof b.turnstileToken === 'string' &&
    b.turnstileToken.length > 0
  )
}

type TurnstileResult = 'ok' | 'rejected' | 'misconfigured'

async function verifyTurnstile(token: string, remoteip: string | null): Promise<TurnstileResult> {
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      ...(remoteip ? { remoteip } : {}),
    }),
  })
  const result = (await res.json()) as { success: boolean; 'error-codes'?: string[] }
  if (result.success) return 'ok'

  const codes = result['error-codes'] ?? []
  console.warn('[contact API] Turnstile verification failed:', codes.join(', '))
  // A bad secret is our fault, not the visitor's: don't tell them to retry.
  return codes.some((code) => code.endsWith('-input-secret')) ? 'misconfigured' : 'rejected'
}

export const POST: APIRoute = async ({ request }) => {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return new Response(JSON.stringify({ success: false, error: 'Invalid JSON body.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  if (!validatePayload(body)) {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Missing or invalid required fields.',
        missing: ['name', 'email', 'message'],
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }

  const { name, email, company, message, intent, turnstileToken } = body
  const safeIntent = VALID_INTENTS.includes(intent) ? intent : 'general'

  const turnstile = await verifyTurnstile(turnstileToken, request.headers.get('CF-Connecting-IP'))
  if (turnstile === 'misconfigured') {
    return new Response(
      JSON.stringify({
        success: false,
        code: 'server',
        error: 'Service temporarily unavailable. Please try again later.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }
  if (turnstile === 'rejected') {
    return new Response(
      JSON.stringify({
        success: false,
        code: 'turnstile',
        error: 'Security check failed. Please reload the page and try again.',
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    )
  }

  try {
    const db = getDb(env.DB)
    const submission = { name, email, company: company || null, message, intent: safeIntent }
    await db.insert(contactSubmissions).values(submission)
    await notifyContact(env.EMAIL, submission)

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('[contact API] D1 insert failed:', err)
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Service temporarily unavailable. Please try again later.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }
}
