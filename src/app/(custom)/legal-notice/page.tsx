// DRAFT: must be reviewed by a qualified professional before publishing.
// @polsia:user-owned — Legal Notice page (Mentions légales).
import type { Metadata } from 'next';
import { LegalNoticeView } from '@/components/custom/legal-views';
import { translations } from '@/lib/i18n/cothera';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/legal-notice',
  title: translations.fr.meta.legalNoticeTitle,
  description: translations.fr.meta.legalNoticeDescription,
});

export default function LegalNoticePage() {
  return <LegalNoticeView />;
}
