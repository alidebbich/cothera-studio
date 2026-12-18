// @polsia:user-owned — Floating WhatsApp CTA shown only after Hero scrolls out of view (and on legal pages).
'use client';

import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { buildWhatsAppHref } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function WhatsAppFloat() {
  const pathname = usePathname() || '/';
  const { t } = useI18n();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (pathname !== '/') {
      setVisible(true);
      return;
    }

    const syncFromHero = () => {
      const heroAttr = document.body.dataset.heroVisible;
      if (heroAttr === 'false') {
        setVisible(true);
        return;
      }
      if (heroAttr === 'true') {
        setVisible(false);
        return;
      }
      const anchor = document.getElementById('hero-anchor');
      if (!anchor) {
        setVisible(true);
        return;
      }
      const rect = anchor.getBoundingClientRect();
      setVisible(rect.bottom < 72);
    };

    syncFromHero();

    const anchor = document.getElementById('hero-anchor');
    const observer = anchor
      ? new IntersectionObserver(
          () => {
            syncFromHero();
          },
          { threshold: [0, 0.1] },
        )
      : null;
    if (anchor && observer) observer.observe(anchor);

    const onCustom = () => syncFromHero();
    window.addEventListener('scroll', syncFromHero, { passive: true });
    window.addEventListener('cothera:hero-visibility', onCustom);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', syncFromHero);
      window.removeEventListener('cothera:hero-visibility', onCustom);
    };
  }, [pathname]);

  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/dashboard' ||
    pathname.startsWith('/dashboard/')
  ) {
    return null;
  }

  if (!visible) return null;

  const href = buildWhatsAppHref(t.whatsapp.prefillMessage);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="ct-whatsapp-float"
      data-visible="true"
      aria-label={t.whatsapp.floatingLabel}
    >
      <MessageCircle size={19} strokeWidth={2} aria-hidden="true" />
      <span>{t.whatsapp.floatingLabel}</span>
    </a>
  );
}
