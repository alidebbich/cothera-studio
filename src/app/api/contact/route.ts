// @polsia:user-owned
//
// POST /api/contact — saves ContactMessage to Postgres, records in the Polsia
// dashboard when POLSIA_EMAIL_PROXY_URL is configured, and notifies the studio
// recipient (CONTACT_RECIPIENT_EMAIL -> cotheraConfig.email -> POLSIA_COMPANY_EMAIL)
// via Gmail SMTP, Resend, or the Polsia email proxy.

import 'server-only';
import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { createTransport } from 'nodemailer';
import { contactSchema } from '@/lib/contact/schema';
import { cotheraConfig } from '@/lib/cothera-config';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email/send';
import { recordSubmission } from '@/lib/email/submissions';
import { notificationEmail } from '@/lib/email/templates';
import { sameOrigin } from '@/lib/same-origin';

export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 32_768;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_RATE_BUCKETS = 1_000;

const rateBuckets = new Map<string, number[]>();
const PROJECT_TYPE_LABELS_FR: Record<string, string> = {
  website: 'Site web',
  app: 'Application',
  booking_dashboard: 'Réservation / tableau de bord',
  seo: 'Référencement (SEO)',
  branding_logo: 'Identité visuelle / logo',
  maintenance: 'Maintenance / correction technique',
  other: 'Autre projet',
};

function extractClientIp(request: Request): string {
  // Prefer proxy-overwritten edge headers first; fall back to rightmost untrusted hop.
  const vercelIp = request.headers.get('x-vercel-forwarded-for')?.trim();
  if (vercelIp) return vercelIp.split(',')[0]?.trim().slice(0, 64) || 'unknown';

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    const rightmost = parts[parts.length - 1];
    if (rightmost) return rightmost.slice(0, 64);
  }
  return 'unknown';
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSec: number } {
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(ip, recent);
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  if (!rateBuckets.has(ip) && rateBuckets.size >= MAX_RATE_BUCKETS) {
    const firstKey = rateBuckets.keys().next().value;
    if (firstKey !== undefined) rateBuckets.delete(firstKey);
  }

  recent.push(now);
  rateBuckets.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeHeaderValue(value: string): string {
  let out = '';
  for (const ch of value) {
    const code = ch.charCodeAt(0);
    out += code < 32 || code === 127 ? ' ' : ch;
  }
  return out.replace(/\s+/g, ' ').trim().slice(0, 120);
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'forbidden_origin' }, { status: 403 });
  }

  const contentType = request.headers.get('content-type')?.toLowerCase() ?? '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json({ error: 'unsupported_media_type' }, { status: 415 });
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'payload_too_large' }, { status: 413 });
    }
  }

  const clientIp = extractClientIp(request);
  const rateCheck = checkRateLimit(clientIp, Date.now());
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'rate_limit_exceeded' },
      {
        status: 429,
        headers: { 'Retry-After': String(rateCheck.retryAfterSec) },
      },
    );
  }

  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'payload_too_large' }, { status: 413 });
  }

  let body: unknown = null;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }
  const result = contactSchema.safeParse(body);
  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        errors: {
          name: fieldErrors.name?.[0],
          email: fieldErrors.email?.[0],
          projectType: fieldErrors.projectType?.[0],
          budgetRange: fieldErrors.budgetRange?.[0],
          message: fieldErrors.message?.[0],
        },
      },
      { status: 400 },
    );
  }

  const submissionId = randomUUID();
  const notification = await notifyStudio(result.data, submissionId);
  if (!notification.ok) {
    return NextResponse.json(
      { error: notification.error },
      { status: notification.error === 'email_delivery_not_configured' ? 503 : 502 },
    );
  }

  try {
    const submissionMessage = formatSubmissionMessage(result.data);
    await prisma.contactMessage.create({
      data: {
        name: result.data.name,
        email: result.data.email,
        message: submissionMessage,
      },
    });
  } catch {
    process.stderr.write('[contact] submission_save_failed\n');
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}

function formatSubmissionMessage(input: {
  projectType: string;
  budgetRange?: string;
  message: string;
}): string {
  const projectType = PROJECT_TYPE_LABELS_FR[input.projectType] ?? input.projectType;
  const lines = [`Type de projet : ${projectType}`];
  if (input.budgetRange) lines.push(`Téléphone / WhatsApp : ${input.budgetRange}`);
  lines.push('', 'Message :', input.message);
  return lines.join('\n');
}

async function sendViaGmail(params: {
  user: string;
  appPassword: string;
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const transport = createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: params.user,
      pass: params.appPassword,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 10_000,
  });

  try {
    await transport.sendMail({
      from: { name: 'Cothéra Studio', address: params.user },
      to: params.to,
      replyTo: params.replyTo,
      subject: params.subject,
      html: params.html,
      ...(params.text ? { text: params.text } : {}),
    });
  } finally {
    transport.close();
  }
}

async function sendViaResend(params: {
  apiKey: string;
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const from = process.env.RESEND_FROM_EMAIL?.trim() || 'Cothéra Studio <onboarding@resend.dev>';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(10_000),
    headers: {
      authorization: `Bearer ${params.apiKey}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      html: params.html,
      ...(params.text ? { text: params.text } : {}),
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend HTTP ${res.status}`);
  }
}

async function notifyStudio(
  input: {
    name: string;
    email: string;
    projectType: string;
    budgetRange?: string;
    message: string;
  },
  submissionId: string,
): Promise<
  { ok: true } | { ok: false; error: 'email_delivery_not_configured' | 'email_delivery_failed' }
> {
  const message = formatSubmissionMessage(input);
  const polsiaProxyUrl = process.env.POLSIA_EMAIL_PROXY_URL?.trim();
  const polsiaApiKey = process.env.POLSIA_API_KEY?.trim();

  // 1. Best-effort recording into Polsia dashboard intake when running under Polsia.
  if (polsiaProxyUrl && polsiaApiKey) {
    try {
      await recordSubmission({
        source: 'contact_form',
        email: input.email,
        name: input.name,
        message,
        fields: {
          projectType: input.projectType,
          ...(input.budgetRange ? { budgetRange: input.budgetRange } : {}),
        },
        idempotencyKey: submissionId,
      });
    } catch {
      process.stderr.write('[contact] dashboard_recording_failed\n');
    }
  }

  // 2. Notify the studio owner directly by email.
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
    cotheraConfig.email.trim() ||
    process.env.POLSIA_COMPANY_EMAIL?.trim();
  if (!recipient) {
    process.stderr.write('[contact] email_recipient_not_configured\n');
    return { ok: false, error: 'email_delivery_not_configured' };
  }

  const gmailUser = process.env.GMAIL_SMTP_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (Boolean(gmailUser) !== Boolean(gmailAppPassword)) {
    process.stderr.write('[contact] gmail_smtp_misconfigured\n');
    return { ok: false, error: 'email_delivery_not_configured' };
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const canUsePolsiaProxy = Boolean(polsiaProxyUrl && polsiaApiKey);
  if (!gmailUser && !resendKey && !canUsePolsiaProxy) {
    process.stderr.write('[contact] email_delivery_not_configured\n');
    return { ok: false, error: 'email_delivery_not_configured' };
  }

  const safeSubjectName = sanitizeHeaderValue(input.name) || 'Visiteur';
  const emailContent = notificationEmail({
    subject: `[Cothéra Studio] Nouvelle demande de ${safeSubjectName}`,
    title: 'Nouvelle demande — Cothéra Studio',
    lines: [`Nom : ${input.name}`, `E-mail : ${input.email}`, ...message.split(/\r?\n/)],
  });

  if (gmailUser && gmailAppPassword) {
    try {
      await sendViaGmail({
        user: gmailUser,
        appPassword: gmailAppPassword,
        to: recipient,
        replyTo: input.email,
        ...emailContent,
      });
      return { ok: true };
    } catch {
      process.stderr.write('[contact] gmail_smtp_failed\n');
      return { ok: false, error: 'email_delivery_failed' };
    }
  }

  if (resendKey) {
    try {
      await sendViaResend({
        apiKey: resendKey,
        to: recipient,
        replyTo: input.email,
        ...emailContent,
      });
      return { ok: true };
    } catch (error) {
      const tag = error instanceof Error ? error.message.slice(0, 32) : 'unknown';
      process.stderr.write(`[contact] resend_failed:${tag}\n`);
    }
  }

  if (!canUsePolsiaProxy) {
    return { ok: false, error: 'email_delivery_failed' };
  }

  try {
    const result = await sendEmail({
      to: recipient,
      ...emailContent,
    });
    if (!result.id) {
      process.stderr.write('[contact] polsia_proxy_suppressed\n');
      return { ok: false, error: 'email_delivery_failed' };
    }
    return { ok: true };
  } catch {
    process.stderr.write('[contact] polsia_proxy_failed\n');
    return { ok: false, error: 'email_delivery_failed' };
  }
}
