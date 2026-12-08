// @polsia:user-owned — Instant FR | EN | AR language switcher.
'use client';

import { useI18n } from '@/lib/i18n/context';
import type { Lang } from '@/lib/i18n/cothera';

const LANGUAGES: Array<{ code: Lang; label: string }> = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
];

export function LangSwitcher() {
  const { lang, setLang, t } = useI18n();

  return (
    <fieldset className="ct-lang-switcher">
      <legend className="sr-only">{t.a11y.langSwitcherLabel}</legend>
      {LANGUAGES.map((item) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            className="ct-lang-btn"
            data-active={active ? 'true' : 'false'}
            aria-pressed={active}
            onClick={() => setLang(item.code)}
          >
            {item.label}
          </button>
        );
      })}
    </fieldset>
  );
}
