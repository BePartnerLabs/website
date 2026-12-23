import { describe, expect, it, vi } from 'vitest'
import { buildContactNotification, notifyContact } from './contact'

const submission = {
  name: 'Ana Pérez',
  email: 'ana@example.com',
  company: 'Acme',
  message: 'Necesitamos un sitio nuevo.',
  intent: 'discovery',
}

describe('contact notification', { tags: ['issue-10'] }, () => {
  it('lets the team reply straight to the visitor', () => {
    const mail = buildContactNotification(submission)
    expect(mail.replyTo).toBe('ana@example.com')
    expect(mail.subject).toBe('Nuevo contacto: Ana Pérez (Acme)')
    expect(mail.text).toContain('Necesitamos un sitio nuevo.')
  })

  it('keeps the subject on a single line and works without a company', () => {
    const mail = buildContactNotification({
      ...submission,
      name: 'Ana\r\nBcc: x@example.com',
      company: null,
    })
    expect(mail.subject).toBe('Nuevo contacto: Ana Bcc: x@example.com')
    expect(mail.text).toContain('Empresa: —')
  })

  it('sends one email per submission', async () => {
    const send = vi.fn().mockResolvedValue({ messageId: '1' })
    await notifyContact({ send }, submission)
    expect(send).toHaveBeenCalledTimes(1)
  })

  it('does not throw when the email cannot be sent', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const send = vi.fn().mockRejectedValue(new Error('down'))
    await expect(notifyContact({ send }, submission)).resolves.toBeUndefined()
    expect(error).toHaveBeenCalled()
    error.mockRestore()
  })
})
