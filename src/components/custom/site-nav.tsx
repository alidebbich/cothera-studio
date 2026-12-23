// @polsia:user-owned — Global navigation and footer for public subpages (legal, FAQ).
// Returns null on '/' (which renders its own header/footer) and on /admin* / /dashboard*.
'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { CotheraLogo } from '@/components/custom/cothera-logo';
import { LangSwitcher } from '@/components/custom/lang-switcher';
import { PronunciationChip } from '@/components/custom/pronunciation-chip';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useI18n } from '@/lib/i18n/context';
import { type NavGroup, type NavItem, navItems } from '@/lib/nav';

function useIsAuthenticated(): boolean {
  return false;
}

function visibleItems(group: NavGroup, isAuthenticated: boolean): NavItem[] {
  return navItems
    .filter((item) => item.group === group && (!item.requiresAuth || isAuthenticated))
    .sort(
      (a, b) =>
        (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) ||
        a.label.localeCompare(b.label),
    );
}

function hasOwnNavigation(pathname: string) {
  return (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/dashboard' ||
    pathname.startsWith('/dashboard/')
  );
}

export function SiteNav() {
  const isAuthenticated = useIsAuthenticated();
  const { t } = useI18n();
  const primary = visibleItems('primary', isAuthenticated).filter((item) => item.href !== '/');
  const secondary = visibleItems('secondary', isAuthenticated);
  const [open, setOpen] = React.useState(false);

  const pathname = usePathname() || '/';
  if (hasOwnNavigation(pathname)) return null;
  if (pathname === '/') return null;

  const translateLabel = (item: NavItem) => {
    if (item.href === '/#services') return t.nav.services;
    if (item.href === '/#demo') return t.nav.demo;
    if (item.href === '/#quote') return t.nav.quote;
    if (item.href === '/#contact') return t.nav.contact;
    return item.label;
  };

  return (
    <header className="ct-nav-shell ct-subpage-header">
      <nav aria-label={t.a11y.mainNavLabel} className="ct-nav">
        <Link href="/" className="ct-brand-link" aria-label={t.a11y.backHome}>
          <CotheraLogo markSize={30} />
        </Link>

        <div className="ct-nav-links">
          {primary.map((item) => (
            <Link key={item.href} href={item.href} className="ct-nav-link">
              {translateLabel(item)}
            </Link>
          ))}
          {secondary.map((item) => (
            <Link key={item.href} href={item.href} className="ct-nav-link">
              {translateLabel(item)}
            </Link>
          ))}
        </div>

        <div className="ct-nav-actions">
          <LangSwitcher />
          {primary.length + secondary.length > 0 ? (
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="ct-mobile-menu-btn">
                  <Menu size={20} aria-hidden="true" />
                  <span className="sr-only">{t.a11y.mainNavLabel}</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side={t.dir === 'rtl' ? 'left' : 'right'}
                aria-describedby={undefined}
                className="ct-mobile-sheet"
              >
                <SheetHeader>
                  <SheetTitle>
                    <CotheraLogo markSize={28} />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label={t.a11y.mainNavLabel} className="ct-mobile-nav-list">
                  {[...primary, ...secondary].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="ct-mobile-nav-link"
                      onClick={() => setOpen(false)}
                    >
                      {translateLabel(item)}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          ) : null}
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const isAuthenticated = useIsAuthenticated();
  const { t } = useI18n();
  const pathname = usePathname() || '/';
  if (hasOwnNavigation(pathname)) return null;

  const footer = visibleItems('footer', isAuthenticated);
  if (pathname === '/') return null;
  if (footer.length === 0) return null;

  const translateFooterLabel = (item: NavItem) => {
    if (item.href === '/privacy') return t.footer.legalLinks.privacy;
    if (item.href === '/terms') return t.footer.legalLinks.terms;
    if (item.href === '/legal-notice') return t.footer.legalLinks.legalNotice;
    if (item.href === '/faq') return t.footer.legalLinks.faq;
    return item.label;
  };

  return (
    <footer className="ct-footer">
      <div className="ct-footer-inner">
        <div className="ct-footer-brand-block">
          <Link href="/" className="ct-brand-link" aria-label={t.a11y.backHome}>
            <CotheraLogo markSize={30} showStudio />
          </Link>
          <PronunciationChip />
        </div>
        <p className="ct-footer-tagline">{t.footer.tagline}</p>
        <nav aria-label={t.a11y.footerNavLabel} className="ct-footer-links">
          {footer.map((item) => (
            <Link key={item.href} href={item.href} className="ct-footer-link">
              {translateFooterLabel(item)}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
