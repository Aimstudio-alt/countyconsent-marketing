// "Confirm your email address" email sent at sign-up. The user is created
// with the address NOT confirmed (generateLink type "signup"); the link opens
// the app's /auth/confirm-email page, which confirms it and signs them in.
// The dashboard opens once the address is confirmed AND the account is paid.

export function confirmationUrl(appUrl: string, hashedToken: string): string {
  const u = new URL('/auth/confirm-email', appUrl)
  u.searchParams.set('token_hash', hashedToken)
  u.searchParams.set('type', 'signup')
  return u.toString()
}

function esc(v: string) {
  return v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

export function confirmationEmail(p: { name: string; orgName: string; url: string; invoice: boolean }) {
  const next = p.invoice
    ? 'Your dashboard opens once you have confirmed your address and we have received payment for your invoice.'
    : 'Your dashboard opens once you have confirmed your address and your payment has gone through.'
  const subject = 'Confirm your email address for CountyConsent'
  const text = [
    `Hi ${p.name || 'there'},`,
    '',
    `Thanks for signing up ${p.orgName} to CountyConsent. Please confirm this is your email address:`,
    p.url,
    '',
    next,
    '',
    "If you didn't sign up, you can ignore this email and no account will be activated.",
    '',
    'CountyConsent',
  ].join('\n')
  const html = `
    <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
      <div style="background: #166534; padding: 24px; border-radius: 12px 12px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 20px; font-weight: 700;">CountyConsent</h1>
      </div>
      <div style="background: #f9fafb; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
        <p style="margin: 0 0 16px;">Hi ${esc(p.name || 'there')},</p>
        <p style="color: #374151; line-height: 1.6; margin: 0 0 24px;">
          Thanks for signing up <strong>${esc(p.orgName)}</strong> to CountyConsent. Please confirm this is your email address.
        </p>
        <a href="${esc(p.url)}" style="display: inline-block; background: #166534; color: white; text-decoration: none; font-weight: 600; font-size: 15px; padding: 14px 28px; border-radius: 10px;">
          Confirm my email address
        </a>
        <p style="color: #374151; line-height: 1.6; margin: 24px 0 0;">${esc(next)}</p>
        <p style="color: #6b7280; font-size: 13px; line-height: 1.5; margin: 24px 0 0;">
          If the button doesn't work, copy this link into your browser:<br />
          <a href="${esc(p.url)}" style="color: #166534; word-break: break-all;">${esc(p.url)}</a>
        </p>
        <p style="color: #6b7280; font-size: 13px; margin: 16px 0 0;">
          If you didn't sign up, you can ignore this email and no account will be activated.
        </p>
      </div>
    </div>`
  return { subject, html, text }
}
