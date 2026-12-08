// @polsia:user-owned — Fixed floating WhatsApp CTA rendered across all public pages when configured.
'use client';

import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { buildWhatsAppHref } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function WhatsAppFloat() {
  const pathname = usePathname() || '/';
  const { t } = useI18n();

  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/dashboard' ||
    pathname.startsWith('/dashboard/')
  ) {
    return null;
  }

  const href = buildWhatsAppHref(t.whatsapp.prefillMessage);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="ct-whatsapp-float"
      aria-label={t.whatsapp.floatingLabel}
    >
      <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
      <span>{t.whatsapp.floatingLabel}</span>
    </a>
  );
}
