// DRAFT: must be reviewed by a qualified professional before publishing.
// @polsia:user-owned — Privacy Policy page (Politique de confidentialité).
import type { Metadata } from 'next';
import { PrivacyView } from '@/components/custom/legal-views';
import { translations } from '@/lib/i18n/cothera';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/privacy',
  title: translations.fr.meta.privacyTitle,
  description: translations.fr.meta.privacyDescription,
});

export default function PrivacyPage() {
  return <PrivacyView />;
}
