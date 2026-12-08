// @polsia:user-owned — app navigation rendered by SiteNav/SiteFooter and read by the sitemap.

export type NavGroup = 'primary' | 'secondary' | 'footer';

export interface NavItem {
  label: string;
  href: string;
  group: NavGroup;
  menu?: string;
  requiresAuth?: boolean;
  order?: number;
}

export const navItems: NavItem[] = [
  { label: 'Accueil', href: '/', group: 'primary', order: 0 },
  { label: 'Services', href: '/#services', group: 'primary', order: 1 },
  { label: 'Démo', href: '/#demo', group: 'primary', order: 2 },
  { label: 'Tarifs', href: '/#pricing', group: 'primary', order: 3 },
  { label: 'Contact', href: '/#contact', group: 'secondary', order: 0 },
  { label: 'Confidentialité', href: '/privacy', group: 'footer', order: 0 },
  { label: 'Conditions', href: '/terms', group: 'footer', order: 1 },
  { label: 'Mentions légales', href: '/legal-notice', group: 'footer', order: 2 },
  { label: 'FAQ', href: '/faq', group: 'footer', order: 3 },
];
