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

describe('branded contact email', { tags: ['issue-12'] }, () => {
  it('shows every field, with the intent in plain words', () => {
    const { html, text } = buildContactNotification(submission)
    for (const value of ['Ana Pérez', 'ana@example.com', 'Acme', 'Necesitamos un sitio nuevo.']) {
      expect(html).toContain(value)
    }
    expect(html).toContain('Agendar una llamada')
    expect(text).toContain('Motivo: Agendar una llamada')
  })

  it('escapes what the visitor typed', () => {
    const { html } = buildContactNotification({
      ...submission,
      name: '<img src=x onerror=alert(1)>',
      email: '"><b>x@example.com',
      message: '<a href="https://evil.example">Entra aquí</a>',
    })
    expect(html).not.toContain('<img src=x')
    expect(html).not.toContain('"><b>')
    expect(html).not.toContain('<a href="https://evil.example"')
  })

  it('keeps the line breaks of the message', () => {
    const { html } = buildContactNotification({ ...submission, message: 'uno\r\ndos\ntres' })
    expect(html).toContain('uno<br>dos<br>tres')
  })

  it('has a reply button that writes to the visitor', () => {
    const { html } = buildContactNotification(submission)
    expect(html).toContain('href="mailto:ana%40example.com?subject=')
  })

  it('leaves the company out when there is none', () => {
    expect(buildContactNotification({ ...submission, company: null }).html).not.toContain('Empresa')
  })
})
