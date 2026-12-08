// DRAFT: must be reviewed by a qualified professional before publishing.
// @polsia:user-owned — Terms of Service page (Conditions générales de service).
import type { Metadata } from 'next';
import { TermsView } from '@/components/custom/legal-views';
import { translations } from '@/lib/i18n/cothera';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/terms',
  title: translations.fr.meta.termsTitle,
  description: translations.fr.meta.termsDescription,
});

export default function TermsPage() {
  return <TermsView />;
}
