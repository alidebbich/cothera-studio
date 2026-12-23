// @polsia:user-owned — Central configuration and placeholders for Cothéra Studio.
// Empty strings / false booleans mean "not provided or confirmed yet": UI components MUST hide
// those elements rather than rendering placeholder text or unconfirmed promises publicly.

export interface ExtraDemoConfig {
  id: string;
  badge: string;
  title: string;
  summary: string;
  url?: string;
}

export const cotheraConfig = {
  /**
   * Single canonical origin used across canonical tags, Open Graph, JSON-LD, and hreflang.
   */
  domain: 'https://cothera-studio.vercel.app',

  /** [[WHATSAPP_NUMBER]] — digits/prefix for WhatsApp wa.me links. */
  whatsappNumber: '+216 56 040 461',

  /** [[PHONE]] — public telephone display string. */
  phone: '+216 56 040 461',

  /** [[EMAIL]] — public studio email & contact form recipient (never a polsia.io address). */
  email: 'cotherastudio@gmail.com',

  /** [[DEMO_URL]] — external live demo link (hidden until provided). */
  demoUrl: '',

  /** [[DEMO_SCREENSHOT_OR_VIDEO]] — optional preview image/video path or URL. */
  demoMediaUrl: '',

  /** [[EXTRA_DEMOS]] — additional Concept / Demo slots appended to "Démos & concepts" when provided. */
  extraDemos: [] as ExtraDemoConfig[],

  /** [[PRONUNCIATION_AUDIO_URL]] — optional audio clip URL for the pronunciation mark. */
  pronunciationAudioUrl: '',

  /** [[FOUNDER_NAME]] — studio founder name. */
  founderName: 'Ali Debbich',

  /**
   * [[FIRST_PREVIEW_OFFER_CONFIRMED]] — Founder confirmation gate for the teaser promise:
   * "Chaque projet reçoit un premier aperçu offert avant tout paiement."
   * Keep false until explicitly confirmed before publishing.
   */
  firstPreviewOfferConfirmed: false,

  /** Optional transparent package prices in DT (Tunisian Dinar). Hidden when empty. */
  prices: {
    /** [[PRICE_1]] */
    vitrine: '',
    /** [[PRICE_2]] */
    menuQrAdmin: '',
    /** [[PRICE_3]] */
    complet: '',
    /** [[PRICE_MAINTENANCE]] */
    maintenance: '',
  },

  /** Legal & operational placeholders. Omitted individually on legal pages when empty. */
  legal: {
    /** [[RETENTION]] */
    retention: '',
    /** [[HOSTING_PROVIDER]] */
    hostingProvider: '',
    /** [[DELIVERY_TIME]] */
    deliveryTime: '',
    /** [[REVISIONS]] */
    revisions: '',
    /** [[LEGAL_NAME]] */
    legalName: '',
    /** [[LEGAL_STATUS]] */
    legalStatus: '',
    /** [[ADDRESS]] */
    address: '',
    /** [[TAX_ID]] */
    taxId: '',
  },

  /** [[SCENE_IMAGES]] — Swappable raster scene layers under /assets/scenes/ (with SVG fallback). */
  sceneImages: {
    heroHarbour: '/assets/scenes/hero-harbour.jpg',
    archway: '/assets/scenes/archway.jpg',
    galleryHall: '/assets/scenes/gallery-hall.jpg',
    cafePainting: '',
    harbourNight: '/assets/scenes/harbour-night.jpg',
  },
} as const;

export function hasValue(value: string | null | undefined): value is string {
  return Boolean(value && value.trim().length > 0);
}

/**
 * Allows only relative paths (starting with single `/`) or http(s) URLs.
 * Blocks `javascript:`, `data:`, and protocol-relative `//` URLs.
 */
export function safePublicHref(value: string | null | undefined): string | null {
  if (!hasValue(value)) return null;
  const trimmed = value.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Builds a wa.me link with an encoded prefilled message, or returns null when
 * [[WHATSAPP_NUMBER]] is not configured.
 */
export function buildWhatsAppHref(prefillMessage: string): string | null {
  const digits = cotheraConfig.whatsappNumber.replace(/[^0-9]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(prefillMessage)}`;
}

/** Normalizes a tel: href or returns null when [[PHONE]] is not configured. */
export function buildTelHref(): string | null {
  if (!hasValue(cotheraConfig.phone)) return null;
  const cleaned = cotheraConfig.phone.replace(/[^0-9+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}

/** Normalizes a mailto: href or returns null when [[EMAIL]] is not configured. */
export function buildMailtoHref(): string | null {
  if (!hasValue(cotheraConfig.email)) return null;
  return `mailto:${cotheraConfig.email.trim()}`;
}
