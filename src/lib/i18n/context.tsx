// @polsia:user-owned — Client i18n context with instant FR/EN/AR switching, RTL dir sync, and live meta updates.
'use client';

import { usePathname } from 'next/navigation';
import * as React from 'react';
import {
  type Lang,
  resolvePreferredLang,
  type TranslationBundle,
  translations,
} from '@/lib/i18n/cothera';

interface I18nContextValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  t: TranslationBundle;
  setLang: (next: Lang) => void;
}

const DEFAULT_VALUE: I18nContextValue = {
  lang: 'fr',
  dir: 'ltr',
  t: translations.fr,
  setLang: () => {},
};

const I18nContext = React.createContext<I18nContextValue>(DEFAULT_VALUE);

function syncDocumentMeta(pathname: string, t: TranslationBundle) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = t.lang;
  document.documentElement.dir = t.dir;

  let title = t.meta.homeTitle;
  let description = t.meta.homeDescription;

  if (pathname === '/privacy') {
    title = `${t.meta.privacyTitle} · ${t.brand.name}`;
    description = t.meta.privacyDescription;
  } else if (pathname === '/terms') {
    title = `${t.meta.termsTitle} · ${t.brand.name}`;
    description = t.meta.termsDescription;
  } else if (pathname === '/legal-notice') {
    title = `${t.meta.legalNoticeTitle} · ${t.brand.name}`;
    description = t.meta.legalNoticeDescription;
  } else if (pathname === '/faq') {
    title = `${t.meta.faqTitle} · ${t.brand.name}`;
    description = t.meta.faqDescription;
  }

  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);
  setMeta(
    'meta[property="og:locale"]',
    t.lang === 'ar' ? 'ar_TN' : t.lang === 'en' ? 'en_US' : 'fr_TN',
  );
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>('fr');
  const pathname = usePathname() || '/';

  React.useEffect(() => {
    const preferred = resolvePreferredLang();
    setLangState(preferred);
  }, []);

  const t = translations[lang];

  React.useEffect(() => {
    syncDocumentMeta(pathname, t);
  }, [pathname, t]);

  const setLang = React.useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('cothera_lang', next);
    } catch {
      // Ignore storage errors.
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history API errors.
    }
  }, []);

  const value = React.useMemo<I18nContextValue>(
    () => ({
      lang,
      dir: t.dir,
      t,
      setLang,
    }),
    [lang, t, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return React.useContext(I18nContext);
}
