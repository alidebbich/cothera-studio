// @polsia:user-owned
//
// POST /api/contact — saves ContactMessage to Postgres, records in the Polsia
// dashboard (best-effort), and sends an email notification directly to the
// studio recipient (CONTACT_RECIPIENT_EMAIL -> cotheraConfig.email -> POLSIA_COMPANY_EMAIL).

import 'server-only';
import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contact/schema';
import { cotheraConfig } from '@/lib/cothera-config';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email/send';
import { recordSubmission } from '@/lib/email/submissions';
import { notificationEmail } from '@/lib/email/templates';
import { env } from '@/lib/env';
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

  // 1. Best-effort recording into Polsia dashboard intake.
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

  // 2. Always notify the studio owner directly by email.
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
    cotheraConfig.email.trim() ||
    env.POLSIA_COMPANY_EMAIL?.trim();
  if (!recipient) return;

  try {
    await sendEmail({
      to: recipient,
      ...notificationEmail({
        subject: `[Cothéra Studio] Nouvelle demande de ${input.name}`,
        title: 'Nouvelle demande — Cothéra Studio',
        lines: [`De : ${input.name} <${input.email}>`, message],
      }),
    });
  } catch {
    // Best-effort after DB persistence so the visitor does not lose confirmation.
  }
}
