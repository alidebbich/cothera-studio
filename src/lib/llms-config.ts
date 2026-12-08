// @polsia:user-owned — per-app content for /llms.txt.
import type { LlmsConfig } from '@/lib/llms';

export const llmsConfig: LlmsConfig = {
  intro:
    'Cothéra Studio (Cothéra) conçoit des sites vitrines, des menus QR modifiables depuis un téléphone et des tableaux de bord simples pour les cafés et restaurants en Tunisie.',
  pageDescriptions: {
    '/': 'Présentation du studio, démonstration interactive de menu QR, formules, FAQ et contact WhatsApp.',
    '/privacy':
      'Politique de confidentialité et traitement des demandes de contact (Tunisie, loi 2004-63).',
    '/terms': 'Conditions générales de service de Cothéra Studio.',
    '/legal-notice': 'Mentions légales de Cothéra Studio.',
    '/faq': 'Questions fréquentes sur la démo gratuite, le menu QR et l’accompagnement.',
  },
};
