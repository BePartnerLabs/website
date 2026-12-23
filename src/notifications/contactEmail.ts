// Email clients ignore external CSS and custom properties, so the BPL Design
// System light tokens are inlined here. Source: @be-partner-labs/ds.
const color = {
  bg: '#f8f6f2', // --bp-color-bg
  surface: '#ffffff', // --bp-color-bg-elevated
  border: '#e5e0d8', // --bp-color-border
  text: '#181715', // --bp-color-text
  muted: '#6b6760', // --bp-color-text-muted
  primary: '#5fcb9f', // --bp-primary
  primaryFg: '#1d3d30', // --bp-primary-fg
  accentText: '#2f8a66', // brand green that is readable on white
}
const sans = "'Be Vietnam Pro',Inter,Helvetica,Arial,sans-serif"
const mono = "'JetBrains Mono',Menlo,Consolas,monospace"
const LOGO_URL = 'https://www.bepartnerlabs.com/brand/email-mark.png'

export interface ContactEmailContent {
  name: string
  email: string
  company?: string | null
  message: string
  reason: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function label(text: string): string {
  return `<p style="margin:0 0 4px;font:500 11px/1.4 ${mono};letter-spacing:0.1em;text-transform:uppercase;color:${color.muted};">${text}</p>`
}

function field(name: string, value: string): string {
  return `<tr><td style="padding:14px 0;border-top:1px solid ${color.border};">
${label(name)}<p style="margin:0;font:500 16px/1.5 ${sans};color:${color.text};word-break:break-word;">${value}</p>
</td></tr>`
}

export function renderContactEmail(content: ContactEmailContent): string {
  const name = escapeHtml(content.name)
  const message = escapeHtml(content.message).replace(/\r\n|\r|\n/g, '<br>')
  const reply = `mailto:${encodeURIComponent(content.email)}?subject=${encodeURIComponent('Re: tu mensaje a Be Partner Labs')}`

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>Nuevo contacto</title>
</head>
<body style="margin:0;padding:0;background:${color.bg};">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(content.message.slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${color.bg}">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">

<tr><td style="padding:0 0 20px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="padding-right:10px;"><img src="${LOGO_URL}" width="24" height="25" alt="" style="display:block;border:0;"></td>
<td style="font:600 16px/1 ${sans};color:${color.text};">Be Partner Labs</td>
</tr></table>
</td></tr>

<tr><td bgcolor="${color.surface}" style="padding:32px 28px;border:1px solid ${color.border};border-radius:15px;">
<p style="margin:0 0 10px;font:600 12px/1.4 ${mono};letter-spacing:0.14em;text-transform:uppercase;color:${color.accentText};">Nuevo contacto</p>
<h1 style="margin:0 0 24px;font:600 26px/1.25 ${sans};letter-spacing:-0.02em;color:${color.text};word-break:break-word;">${name}</h1>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td style="padding:0 0 24px;">
${label('Mensaje')}<div style="margin-top:8px;padding:4px 0 4px 16px;border-left:3px solid ${color.primary};font:400 16px/1.6 ${sans};color:${color.text};word-break:break-word;">${message}</div>
</td></tr>
${field('Email', escapeHtml(content.email))}
${content.company ? field('Empresa', escapeHtml(content.company)) : ''}
${field('Motivo', escapeHtml(content.reason))}
</table>

<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:14px;"><tr>
<td bgcolor="${color.primary}" style="border-radius:10px;">
<a href="${reply}" style="display:inline-block;padding:13px 22px;font:600 15px/1 ${sans};color:${color.primaryFg};text-decoration:none;">Responder</a>
</td></tr></table>
</td></tr>

<tr><td style="padding:20px 4px 0;font:400 13px/1.6 ${sans};color:${color.muted};">
Enviado desde el formulario de bepartnerlabs.com. También puedes responder este correo directamente.
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`
}
