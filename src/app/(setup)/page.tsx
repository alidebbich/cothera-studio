// @polsia:user-owned — Cothéra Studio public home with canonical metadata and ProfessionalService JSON-LD.
import type { Metadata } from 'next';
import { CotheraHome } from '@/components/custom/cothera-home';
import { translations } from '@/lib/i18n/cothera';
import { buildPageMetadata, buildProfessionalServiceJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  pathname: '/',
  title: translations.fr.meta.homeTitle,
  description: translations.fr.meta.homeDescription,
  absoluteTitle: true,
});

function ProfessionalServiceJsonLd() {
  const jsonLd = JSON.stringify(buildProfessionalServiceJsonLd())
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  return <script type="application/ld+json">{jsonLd}</script>;
}

export default function HomePage() {
  return (
    <>
      <ProfessionalServiceJsonLd />
      <CotheraHome />
    </>
  );
}
