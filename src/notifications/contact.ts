import type { NewContactSubmission } from '../db/schema'

// Must be a verified destination address in Cloudflare Email Service.
export const NOTIFY_TO = 'hello@bepartnerlabs.com'
const NOTIFY_FROM = { name: 'Web Be Partner Labs', email: 'web@bepartnerlabs.com' }

type Submission = Pick<NewContactSubmission, 'name' | 'email' | 'company' | 'message' | 'intent'>
type ContactNotification = ReturnType<typeof buildContactNotification>

interface Mailer {
  send(mail: ContactNotification): Promise<unknown>
}

export function buildContactNotification(submission: Submission) {
  const { name, email, company, message, intent } = submission
  const subject = `Nuevo contacto: ${name}${company ? ` (${company})` : ''}`

  return {
    from: NOTIFY_FROM,
    to: NOTIFY_TO,
    replyTo: email,
    subject: subject.replace(/\s+/g, ' ').trim().slice(0, 150),
    text: [
      `Nombre: ${name}`,
      `Email: ${email}`,
      `Empresa: ${company || '—'}`,
      `Motivo: ${intent}`,
      '',
      message,
      '',
      'Responde este correo para contestarle directamente.',
    ].join('\n'),
  }
}

// The submission is already stored, so a failed email must never reach the visitor.
export async function notifyContact(mailer: Mailer, submission: Submission): Promise<void> {
  try {
    await mailer.send(buildContactNotification(submission))
  } catch (err) {
    console.error('[contact API] notification email failed:', err)
  }
}
