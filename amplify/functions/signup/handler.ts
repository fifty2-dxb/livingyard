import { Resend } from 'resend'

type UrlEvent = { body?: string; isBase64Encoded?: boolean; requestContext?: { http?: { method?: string; sourceIp?: string } } }
const json = (statusCode: number, body: object) => ({ statusCode, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const welcomeHtml = () => `<!doctype html><html><body style="margin:0;background:#f6f1e8;font-family:Helvetica,Arial,sans-serif;color:#171410">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f6f1e8"><tr><td align="center" style="padding:40px 16px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
<tr><td style="background:#0b0a09;padding:36px;text-align:center;color:#ffffff;font-size:22px;letter-spacing:6px;font-weight:300">LIVING YARD</td></tr>
<tr><td style="padding:36px 36px 12px;font-size:26px;font-weight:300;line-height:1.25">You're on the list.</td></tr>
<tr><td style="padding:0 36px 24px;font-size:16px;line-height:1.6;color:#4a433b">Thank you for your interest in Living Yard. Our new website is almost ready, and you'll be among the first to see it, along with our latest glass rooms, pergolas, pools and gardens across Dubai and Abu Dhabi.</td></tr>
<tr><td style="padding:0 36px 36px;font-size:16px;line-height:1.6;color:#4a433b">Planning a project already? Just reply to this email and our team will get back to you.</td></tr>
<tr><td style="padding:20px 36px;border-top:1px solid #eee5d8;font-size:13px;color:#8a7f72">Living Yard · The Art of Outdoor Living · Dubai &amp; Abu Dhabi</td></tr>
</table></td></tr></table></body></html>`

export const handler = async (event: UrlEvent) => {
  if (event.requestContext?.http?.method && event.requestContext.http.method !== 'POST') return json(405, { error: 'method_not_allowed' })
  let data: { email?: unknown; company?: unknown } = {}
  try {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString() : event.body || '{}'
    data = JSON.parse(raw)
  } catch { return json(400, { error: 'invalid_json' }) }

  if (data.company) return json(200, { ok: true }) // honeypot: bots fill hidden fields
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : ''
  if (!EMAIL_RE.test(email) || email.length > 254) return json(400, { error: 'invalid_email' })

  const resend = new Resend(process.env.RESEND_API_KEY)
  const segmentId = process.env.RESEND_SEGMENT_ID!

  // Save the contact in the launch list segment. An existing contact is just added to the segment.
  const created = await resend.contacts.create({ email, segments: [{ id: segmentId }] })
  if (created.error) {
    const added = await resend.contacts.segments.add({ email, segmentId })
    if (added.error) {
      console.error('contact error', created.error, added.error)
      return json(502, { error: 'contact_failed' })
    }
    return json(200, { ok: true, existing: true })
  }

  const [welcome, notice] = await Promise.all([
    resend.emails.send({
      from: process.env.FROM_EMAIL!,
      to: email,
      replyTo: process.env.REPLY_TO,
      subject: "You're on the Living Yard launch list",
      html: welcomeHtml(),
      text: "You're on the list. Thank you for your interest in Living Yard. Our new website is almost ready and you'll be among the first to see it. Planning a project already? Just reply to this email.",
    }),
    resend.emails.send({
      from: process.env.FROM_EMAIL!,
      to: process.env.NOTIFY_EMAIL!,
      replyTo: email,
      subject: `New launch list signup: ${email}`,
      html: `<p>New signup on the Living Yard coming soon page:</p><p><b>${esc(email)}</b></p><p>Saved to the "Living Yard launch list" segment in Resend.</p>`,
      text: `New signup on the Living Yard coming soon page: ${email}`,
    }),
  ])
  if (welcome.error || notice.error) console.error('email error', welcome.error, notice.error)
  return json(200, { ok: true })
}
