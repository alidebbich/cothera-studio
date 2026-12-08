// @polsia:user-owned — Secondary written inquiry form wired to /api/contact with FR/EN/AR i18n.
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { apiFetch } from '@/lib/api-client';
import { contactProjectTypes } from '@/lib/business/services';
import {
  type ContactInput,
  type ContactSubmission,
  contactResponseSchema,
  contactSchema,
} from '@/lib/contact/schema';
import { buildMailtoHref, cotheraConfig } from '@/lib/cothera-config';
import { applyServerErrors } from '@/lib/forms';
import { useI18n } from '@/lib/i18n/context';

export function ContactForm() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const submittingRef = useRef(false);
  const mailtoHref = buildMailtoHref();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ContactInput, unknown, ContactSubmission>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      projectType: '',
      budgetRange: '',
      message: '',
    },
  });

  function resolveErrorMessage(code?: string): string | undefined {
    if (!code) return undefined;
    const map = t.contact.errors as Record<string, string>;
    return map[code] ?? code;
  }

  async function submitInquiry(values: ContactSubmission) {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setPending(true);
    try {
      await apiFetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(values),
        schema: contactResponseSchema,
      });
      setSent(true);
      toast.success(t.contact.toastSuccess);
    } catch (error) {
      const cause = (error as { cause?: unknown }).cause;
      if (!applyServerErrors(cause, setError)) {
        toast.error(t.contact.toastError);
      }
    } finally {
      submittingRef.current = false;
      setPending(false);
    }
  }

  if (sent) {
    return (
      <output className="ct-form-success" aria-live="polite">
        <span className="ct-eyebrow">{t.contact.successEyebrow}</span>
        <strong className="ct-form-success-title">{t.contact.successTitle}</strong>
        <span className="ct-form-success-copy">{t.contact.successBody}</span>
        {mailtoHref ? (
          <a className="ct-inline-link" href={mailtoHref}>
            {cotheraConfig.email}
          </a>
        ) : null}
      </output>
    );
  }

  const nameErr = resolveErrorMessage(errors.name?.message);
  const emailErr = resolveErrorMessage(errors.email?.message);
  const projectTypeErr = resolveErrorMessage(errors.projectType?.message);
  const budgetErr = resolveErrorMessage(errors.budgetRange?.message);
  const messageErr = resolveErrorMessage(errors.message?.message);

  return (
    <form className="ct-form" onSubmit={handleSubmit(submitInquiry)} aria-busy={pending} noValidate>
      <div className="ct-form-field">
        <Label className="ct-form-label" htmlFor="contact-name">
          {t.contact.fields.name} <span aria-hidden="true">*</span>
        </Label>
        <Input
          className="ct-form-input"
          id="contact-name"
          required
          autoComplete="name"
          aria-invalid={Boolean(nameErr)}
          aria-describedby={nameErr ? 'contact-name-error' : undefined}
          {...register('name')}
        />
        {nameErr ? (
          <p className="ct-form-error" id="contact-name-error" role="alert">
            {nameErr}
          </p>
        ) : null}
      </div>

      <div className="ct-form-field">
        <Label className="ct-form-label" htmlFor="contact-email">
          {t.contact.fields.email} <span aria-hidden="true">*</span>
        </Label>
        <Input
          className="ct-form-input"
          id="contact-email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={Boolean(emailErr)}
          aria-describedby={emailErr ? 'contact-email-error' : undefined}
          {...register('email')}
        />
        {emailErr ? (
          <p className="ct-form-error" id="contact-email-error" role="alert">
            {emailErr}
          </p>
        ) : null}
      </div>

      <div className="ct-form-field">
        <Label className="ct-form-label" htmlFor="contact-project-type">
          {t.contact.fields.projectType} <span aria-hidden="true">*</span>
        </Label>
        <select
          className="ct-form-input ct-form-select"
          id="contact-project-type"
          required
          aria-invalid={Boolean(projectTypeErr)}
          aria-describedby={projectTypeErr ? 'contact-project-type-error' : undefined}
          {...register('projectType')}
        >
          <option value="">{t.contact.fields.projectTypePlaceholder}</option>
          {contactProjectTypes.map((projectType) => (
            <option key={projectType} value={projectType}>
              {t.contact.projectTypes[projectType]}
            </option>
          ))}
        </select>
        {projectTypeErr ? (
          <p className="ct-form-error" id="contact-project-type-error" role="alert">
            {projectTypeErr}
          </p>
        ) : null}
      </div>

      <div className="ct-form-field">
        <Label className="ct-form-label" htmlFor="contact-budget">
          {t.contact.fields.phoneOrBudget}{' '}
          <span className="ct-form-optional">{t.contact.fields.phoneOrBudgetOptional}</span>
        </Label>
        <Input
          className="ct-form-input"
          id="contact-budget"
          autoComplete="tel"
          aria-invalid={Boolean(budgetErr)}
          aria-describedby={
            budgetErr ? 'contact-budget-hint contact-budget-error' : 'contact-budget-hint'
          }
          {...register('budgetRange')}
        />
        <p className="ct-form-hint" id="contact-budget-hint">
          {t.contact.fields.phoneOrBudgetHint}
        </p>
        {budgetErr ? (
          <p className="ct-form-error" id="contact-budget-error" role="alert">
            {budgetErr}
          </p>
        ) : null}
      </div>

      <div className="ct-form-field ct-form-field-full">
        <Label className="ct-form-label" htmlFor="contact-message">
          {t.contact.fields.message} <span aria-hidden="true">*</span>
        </Label>
        <Textarea
          className="ct-form-input ct-form-textarea"
          id="contact-message"
          required
          rows={4}
          aria-invalid={Boolean(messageErr)}
          aria-describedby={messageErr ? 'contact-message-error' : undefined}
          {...register('message')}
        />
        {messageErr ? (
          <p className="ct-form-error" id="contact-message-error" role="alert">
            {messageErr}
          </p>
        ) : null}
      </div>

      <div className="ct-form-field ct-form-field-full">
        <Button className="ct-form-submit" type="submit" disabled={pending}>
          {pending ? t.contact.submittingLabel : t.contact.submitLabel}
        </Button>
        <p className="ct-form-hint">
          {t.contact.privacyHintPrefix}
          <Link href="/privacy" className="ct-inline-link">
            {t.contact.privacyHintLink}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
