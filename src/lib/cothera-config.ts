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
   * Currently pinned to the active Polsia deployment URL until a custom [[DOMAIN]] is connected.
   */
  domain: 'https://morrowmesh-tn.polsia.io',

  /** [[WHATSAPP_NUMBER]] — digits/prefix for WhatsApp wa.me links. */
  whatsappNumber: '+216 26475725',

  /** [[PHONE]] — public telephone display string. */
  phone: '26475725',

  /** [[EMAIL]] — public studio email & contact form recipient (never a polsia.io address). */
  email: 'debbicheali04@gmail.com',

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
    cafePainting: '/assets/scenes/cafe-painting.jpg',
    harbourNight: '/assets/scenes/harbour-night.jpg',
  },
} as const;

export function hasValue(value: string | null | undefined): value is string {
  return Boolean(value && value.trim().length > 0);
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
