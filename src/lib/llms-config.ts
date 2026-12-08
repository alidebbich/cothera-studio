// @polsia:user-owned — per-app content for /llms.txt.
import type { LlmsConfig } from '@/lib/llms';

export const llmsConfig: LlmsConfig = {
  intro:
    'Cothéra Studio (Cothéra) est un studio indépendant de création et développement digital basé en Tunisie : sites web, boutiques en ligne, applications web et mobile, systèmes de réservation, SEO et identité visuelle.',
  pageDescriptions: {
    '/': 'Présentation du studio, sélecteur de besoin, 5 services modulaires, démos & concepts, méthode de travail, demande de devis, FAQ et contact WhatsApp.',
    '/privacy':
      'Politique de confidentialité et traitement des demandes de contact (Tunisie, loi 2004-63).',
    '/terms': 'Conditions générales de service de Cothéra Studio.',
    '/legal-notice': 'Mentions légales de Cothéra Studio.',
    '/faq':
      'Questions fréquentes sur les délais, devis, applications, maintenance, paiement et révisions.',
  },
};
