import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Recipient of the support-form notifications.
const TO_EMAIL = process.env.SUPPORT_EMAIL || 'ydteam221@gmail.com';
// Must be a sender on a domain verified in your Resend account.
const FROM_EMAIL =
  process.env.RESEND_FROM || 'Yakhya Diop <onboarding@resend.dev>';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const firstName = String(body.firstName ?? '').trim();
  const lastName = String(body.lastName ?? '').trim();
  const email = String(body.email ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const message = String(body.message ?? '').trim();
  const locale = body.locale === 'en' ? 'en' : 'fr';

  if (!firstName || !lastName || !email || !message) {
    return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'invalid_email' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set — cannot send support email.');
    return NextResponse.json({ error: 'not_configured' }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const fullName = `${firstName} ${lastName}`;
  const subject = `Nouveau soutien — ${fullName}`;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#1f1f1f;line-height:1.5">
      <h2 style="color:#8f351d;margin:0 0 16px">Nouveau message de soutien</h2>
      <table cellpadding="0" cellspacing="0" style="font-size:15px">
        <tr><td style="padding:4px 16px 4px 0;color:#6b6b6b">Prénom</td><td><strong>${escapeHtml(firstName)}</strong></td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#6b6b6b">Nom</td><td><strong>${escapeHtml(lastName)}</strong></td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#6b6b6b">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#6b6b6b">Téléphone</td><td>${phone ? escapeHtml(phone) : '—'}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#6b6b6b">Langue</td><td>${locale.toUpperCase()}</td></tr>
      </table>
      <h3 style="color:#8f351d;margin:20px 0 6px">Message</h3>
      <p style="white-space:pre-wrap;background:#f6f0dd;padding:14px 16px;border-radius:8px;margin:0">${escapeHtml(message)}</p>
    </div>
  `;

  const text = `Nouveau message de soutien

Prénom: ${firstName}
Nom: ${lastName}
Email: ${email}
Téléphone: ${phone || '—'}
Langue: ${locale.toUpperCase()}

Message:
${message}`;

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: email,
      subject,
      html,
      text,
    });
    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'send_failed' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Resend threw:', err);
    return NextResponse.json({ error: 'send_failed' }, { status: 502 });
  }
}
