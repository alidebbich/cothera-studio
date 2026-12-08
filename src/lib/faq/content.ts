// @polsia:user-owned — Public FAQ copy and structured-data source for Cothéra Studio.
import { translations } from '@/lib/i18n/cothera';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCta {
  label: string;
  href: string;
}

export interface FaqContent {
  intro?: string;
  items: FaqItem[];
  cta: FaqCta | null;
}

export const faqContent: FaqContent = {
  intro: translations.fr.faq.intro,
  items: translations.fr.faq.items,
  cta: {
    label: translations.fr.faq.pageCtaButton,
    href: '/#contact',
  },
};
