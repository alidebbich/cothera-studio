// @polsia:user-owned — Public FAQ page with matching FAQPage structured data.
import type { Metadata } from 'next';
import { FaqPageView } from '@/components/custom/legal-views';
import { faqContent } from '@/lib/faq/content';
import { translations } from '@/lib/i18n/cothera';
import { buildPageMetadata } from '@/lib/seo';
import { FaqJsonLd } from '@/modules/faq-page/faq-jsonld';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/faq',
  title: translations.fr.meta.faqTitle,
  description: translations.fr.meta.faqDescription,
});

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd items={faqContent.items} />
      <FaqPageView />
    </>
  );
}
