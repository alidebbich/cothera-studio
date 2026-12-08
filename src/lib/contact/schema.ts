// @polsia:user-owned — Shared zod schema for the secondary contact form.
import { z } from 'zod';
import { contactProjectTypes } from '@/lib/business/services';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'name_min').max(120, 'name_max'),
  email: z.string().trim().email('email_invalid').max(254),
  projectType: z
    .union([z.literal(''), z.enum(contactProjectTypes)])
    .refine((value) => value !== '', 'project_type_required'),
  budgetRange: z.string().trim().max(120, 'budget_max').optional(),
  message: z.string().trim().min(10, 'message_min').max(5000, 'message_max'),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactSubmission = z.output<typeof contactSchema>;

export const contactResponseSchema = z.object({ ok: z.literal(true) });
