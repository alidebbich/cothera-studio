// @polsia:user-owned
//
// POST /api/contact — saves ContactMessage to Postgres, records in the Polsia
// dashboard when POLSIA_EMAIL_PROXY_URL is configured, and notifies the studio
// recipient (CONTACT_RECIPIENT_EMAIL -> cotheraConfig.email -> POLSIA_COMPANY_EMAIL)
// via Resend (RESEND_API_KEY) or the Polsia email proxy.

import 'server-only';
import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contact/schema';
import { cotheraConfig } from '@/lib/cothera-config';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email/send';
import { recordSubmission } from '@/lib/email/submissions';
import { notificationEmail } from '@/lib/email/templates';
import { sameOrigin } from '@/lib/same-origin';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'forbidden_origin' }, { status: 403 });
  }

  const body: unknown = await request.json().catch(() => null);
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

  let saved: { id: string };
  try {
    const submissionMessage = formatSubmissionMessage(result.data);
    saved = await prisma.contactMessage.create({
      data: {
        name: result.data.name,
        email: result.data.email,
        message: submissionMessage,
      },
    });
  } catch {
    return NextResponse.json({ error: 'submission_save_failed' }, { status: 500 });
  }

  await notifyStudio(result.data, saved.id);

  return NextResponse.json({ ok: true }, { status: 201 });
}

function formatSubmissionMessage(input: {
  projectType: string;
  budgetRange?: string;
  message: string;
}): string {
  const lines = [`Formule / Type: ${input.projectType}`];
  if (input.budgetRange) lines.push(`Téléphone / Note: ${input.budgetRange}`);
  lines.push('', 'Message:', input.message);
  return lines.join('\n');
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
) {
  const message = formatSubmissionMessage(input);
  const polsiaProxyUrl = process.env.POLSIA_EMAIL_PROXY_URL?.trim();

  // 1. Best-effort recording into Polsia dashboard intake when running under Polsia.
  if (polsiaProxyUrl) {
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
      // Best-effort — continue to direct email notification below.
    }
  }

  // 2. Always notify the studio owner directly by email (Resend first on Vercel, else Polsia proxy).
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
    cotheraConfig.email.trim() ||
    process.env.POLSIA_COMPANY_EMAIL?.trim();
  if (!recipient) return;

  const emailContent = notificationEmail({
    subject: `[Cothéra Studio] Nouvelle demande de ${input.name}`,
    title: 'Nouvelle demande — Cothéra Studio',
    lines: [`De : ${input.name} <${input.email}>`, message],
  });

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      await sendViaResend({
        apiKey: resendKey,
        to: recipient,
        replyTo: input.email,
        ...emailContent,
      });
      return;
    } catch {
      // Fall through to Polsia proxy if configured.
    }
  }

  if (!polsiaProxyUrl) return;

  try {
    await sendEmail({
      to: recipient,
      ...emailContent,
    });
  } catch {
    // Best-effort after DB persistence so the visitor does not lose confirmation.
  }
}
