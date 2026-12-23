// @polsia:user-owned — your email templates. Edit, add, or delete freely.
// Each template returns { subject, html, text }; send it via the framework transport:
//   import { sendEmail } from '@/lib/email/send';
//   import { welcomeEmail } from '@/lib/email/templates';
//   await sendEmail({ to: user.email, ...welcomeEmail({ name: user.name }) });
// renderEmail() is a plain inline-styled shell — email clients drop <style>/<link>, so style inline.
// renderEmail() auto-escapes its heading/body/cta/footer, so pass RAW values (don't escapeHtml() them
// first — that double-escapes). escapeHtml() is only for when you hand-build an html string yourself.

/** Subject + rendered bodies — spread into sendEmail({ to, ... }). */
export interface EmailContent {
  subject: string;
  html: string;
  text?: string;
}

export interface RenderEmailOptions {
  heading: string;
  /** Body paragraphs (plain text; escaped for you). */
  body: string[];
  /** Optional call-to-action button. */
  cta?: { label: string; url: string };
  /** Optional footer line under the divider. */
  footer?: string;
}

/** Escape a value for safe interpolation into an HTML attribute or text node. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Wrap content in a minimal, inline-styled email shell. Restyle to match the brand. */
export function renderEmail(options: RenderEmailOptions): { html: string; text: string } {
  const paragraphs = options.body
    .map(
      (line) =>
        `<p style="margin:0 0 16px;color:#333333;font-size:15px;line-height:1.6;">${escapeHtml(line)}</p>`,
    )
    .join('');
  const button = options.cta
    ? `<p style="margin:24px 0 0;"><a href="${escapeHtml(options.cta.url)}" style="display:inline-block;padding:10px 20px;background:#111111;color:#ffffff;text-decoration:none;font-size:15px;">${escapeHtml(options.cta.label)}</a></p>`
    : '';
  const footer = options.footer
    ? `<div style="margin-top:24px;padding-top:16px;border-top:1px solid #e5e5e5;color:#999999;font-size:12px;">${escapeHtml(options.footer)}</div>`
    : '';
  const html = [
    '<div style="max-width:560px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;">',
    `<h1 style="margin:0 0 16px;color:#111111;font-size:22px;">${escapeHtml(options.heading)}</h1>`,
    paragraphs,
    button,
    footer,
    '</div>',
  ].join('');
  const text = [
    options.heading,
    '',
    ...options.body,
    ...(options.cta ? ['', `${options.cta.label}: ${options.cta.url}`] : []),
    ...(options.footer ? ['', options.footer] : []),
  ].join('\n');
  return { html, text };
}

// ─── Example templates — edit / add / remove to fit the app ───

/** Welcome email for a new signup. */
export function welcomeEmail(input: { name: string; ctaUrl?: string }): EmailContent {
  const { html, text } = renderEmail({
    heading: `Welcome, ${input.name}!`,
    body: ["Thanks for signing up — we're glad you're here."],
    cta: input.ctaUrl ? { label: 'Get started', url: input.ctaUrl } : undefined,
    footer: 'You received this because you created an account.',
  });
  return { subject: 'Welcome aboard', html, text };
}

/** Generic notification email. */
export function notificationEmail(input: {
  subject: string;
  title: string;
  lines: string[];
  cta?: { label: string; url: string };
}): EmailContent {
  const { html, text } = renderEmail({ heading: input.title, body: input.lines, cta: input.cta });
  return { subject: input.subject, html, text };
}

export function contactInquiryEmail(input: {
  name: string;
  email: string;
  projectType: string;
  phone?: string;
  message: string;
}): EmailContent {
  const subjectName =
    input.name
      .split('')
      .map((character) => {
        const code = character.charCodeAt(0);
        return code < 32 || code === 127 ? ' ' : character;
      })
      .join('')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120) || 'Visiteur';
  const replyUrl = `mailto:${encodeURIComponent(input.email)}`;
  const phoneRow = input.phone
    ? `<tr>
        <td style="padding:14px 0;border-bottom:1px solid #e8dfcf;color:#756d61;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Téléphone / WhatsApp</td>
        <td style="padding:14px 0;border-bottom:1px solid #e8dfcf;color:#101820;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;text-align:right;word-break:break-word;">${escapeHtml(input.phone)}</td>
      </tr>`
    : '';
  const html = [
    '<!doctype html>',
    '<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>',
    '<body style="margin:0;padding:24px 12px;background-color:#f0ece3;">',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;background-color:#f0ece3;"><tr><td align="center">',
    '<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;border-collapse:collapse;">',
    '<tr><td style="height:4px;background-color:#c8985e;font-size:0;line-height:0;">&nbsp;</td></tr>',
    '<tr><td style="padding:24px 30px;background-color:#090d12;">',
    '<div style="color:#ede6d8;font-family:Georgia,Times New Roman,serif;font-size:20px;letter-spacing:2px;">COTHÉRA</div>',
    '<div style="margin-top:5px;color:#c8985e;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:2px;">STUDIO&nbsp;&nbsp;·&nbsp;&nbsp;TUNISIE</div>',
    '</td></tr>',
    '<tr><td style="padding:32px 30px 30px;background-color:#fffdf8;">',
    '<div style="margin-bottom:10px;color:#8a5f34;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;">Nouvelle demande</div>',
    '<h1 style="margin:0;color:#101820;font-family:Georgia,Times New Roman,serif;font-size:28px;font-weight:400;line-height:1.25;">Un nouveau projet arrive au port.</h1>',
    '<p style="margin:12px 0 26px;color:#58616a;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;">Vous avez reçu une demande via le formulaire Cothéra Studio.</p>',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;border-top:1px solid #e8dfcf;">',
    `<tr><td style="padding:14px 0;border-bottom:1px solid #e8dfcf;color:#756d61;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Nom</td><td style="padding:14px 0;border-bottom:1px solid #e8dfcf;color:#101820;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;text-align:right;word-break:break-word;">${escapeHtml(input.name)}</td></tr>`,
    `<tr><td style="padding:14px 0;border-bottom:1px solid #e8dfcf;color:#756d61;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">E-mail</td><td style="padding:14px 0;border-bottom:1px solid #e8dfcf;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;text-align:right;word-break:break-word;"><a href="${escapeHtml(replyUrl)}" style="color:#8a5f34;text-decoration:underline;">${escapeHtml(input.email)}</a></td></tr>`,
    `<tr><td style="padding:14px 0;border-bottom:1px solid #e8dfcf;color:#756d61;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Type de projet</td><td style="padding:14px 0;border-bottom:1px solid #e8dfcf;color:#101820;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;text-align:right;word-break:break-word;">${escapeHtml(input.projectType)}</td></tr>`,
    phoneRow,
    '</table>',
    '<div style="margin-top:24px;padding:18px 20px;background-color:#f7f3ea;border-left:3px solid #c8985e;">',
    '<div style="margin-bottom:8px;color:#8a5f34;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">Message</div>',
    `<div style="color:#101820;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.75;white-space:pre-wrap;word-break:break-word;">${escapeHtml(input.message)}</div>`,
    '</div>',
    `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:26px;border-collapse:collapse;"><tr><td style="background-color:#c8985e;"><a href="${escapeHtml(replyUrl)}" style="display:inline-block;padding:13px 20px;color:#090d12;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;text-decoration:none;text-transform:uppercase;">Répondre au client</a></td></tr></table>`,
    '</td></tr>',
    '<tr><td style="padding:18px 30px;background-color:#090d12;color:#a69f91;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;">Cothéra Studio&nbsp;&nbsp;·&nbsp;&nbsp;Tunisie<br>Notification envoyée depuis le formulaire de contact.</td></tr>',
    '</table></td></tr></table>',
    '</body></html>',
  ].join('');
  const text = [
    'COTHÉRA STUDIO · TUNISIE',
    '',
    'NOUVELLE DEMANDE',
    'Un nouveau projet arrive au port.',
    '',
    `Nom : ${input.name}`,
    `E-mail : ${input.email}`,
    `Type de projet : ${input.projectType}`,
    ...(input.phone ? [`Téléphone / WhatsApp : ${input.phone}`] : []),
    '',
    'Message :',
    input.message,
    '',
    `Répondre au client : ${replyUrl}`,
  ].join('\n');

  return {
    subject: `[Cothéra Studio] Nouvelle demande de ${subjectName}`,
    html,
    text,
  };
}
