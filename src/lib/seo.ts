// @polsia:user-owned — Canonical SEO metadata & ProfessionalService JSON-LD helpers.
import type { Metadata } from 'next';
import { siteName } from '@/lib/brand';
import { cotheraConfig, hasValue } from '@/lib/cothera-config';

export const CANONICAL_ORIGIN = cotheraConfig.domain.replace(/\/+$/, '');

export function canonicalUrl(pathname: string): string {
  const normalized = pathname === '/' ? '/' : pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${CANONICAL_ORIGIN}${normalized}`;
}

export function buildPageMetadata({
  pathname,
  title,
  description,
  absoluteTitle = false,
}: {
  pathname: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = canonicalUrl(pathname);
  const basePath = pathname === '/' ? '' : pathname;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: `${CANONICAL_ORIGIN}${basePath || '/'}?lang=fr`,
        en: `${CANONICAL_ORIGIN}${basePath || '/'}?lang=en`,
        ar: `${CANONICAL_ORIGIN}${basePath || '/'}?lang=ar`,
        'x-default': url,
      },
    },
    openGraph: {
      type: 'website',
      siteName,
      title: absoluteTitle ? title : `${title} · ${siteName}`,
      description,
      url,
      locale: 'fr_TN',
      alternateLocale: ['en_US', 'ar_TN'],
    },
    twitter: {
      card: 'summary_large_image',
      title: absoluteTitle ? title : `${title} · ${siteName}`,
      description,
    },
  };
}

/**
 * Generates Schema.org ProfessionalService JSON-LD for a general web design and
 * development studio, containing only real, non-empty configuration fields.
 */
export function buildProfessionalServiceJsonLd() {
  const payload: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${CANONICAL_ORIGIN}/#organization`,
    name: siteName,
    url: CANONICAL_ORIGIN,
    description:
      'Studio indépendant de conception web et développement digital en Tunisie : sites web, boutiques en ligne, applications web et mobile, systèmes de réservation, SEO, identité visuelle et contenu.',
    areaServed: {
      '@type': 'Country',
      name: 'Tunisia',
    },
    availableLanguage: ['fr', 'en', 'ar'],
    serviceType: [
      'Sites web et boutiques en ligne',
      'Applications web et mobile',
      'Systèmes de réservation et tableaux de bord',
      'SEO et visibilité Google',
      'Logo et identité visuelle',
      'Montage vidéo et création de visuels',
    ],
  };

  if (hasValue(cotheraConfig.email)) {
    payload.email = cotheraConfig.email.trim();
  }
  if (hasValue(cotheraConfig.phone)) {
    payload.telephone = cotheraConfig.phone.trim();
  }
  if (hasValue(cotheraConfig.founderName)) {
    payload.founder = {
      '@type': 'Person',
      name: cotheraConfig.founderName.trim(),
    };
  }
  if (hasValue(cotheraConfig.legal.address)) {
    payload.address = {
      '@type': 'PostalAddress',
      streetAddress: cotheraConfig.legal.address.trim(),
      addressCountry: 'TN',
    };
  }

  return payload;
}
