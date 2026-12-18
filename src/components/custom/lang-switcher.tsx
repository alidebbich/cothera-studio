// @polsia:user-owned — Offset-inspired inline hover/focus horizontal language rail (FR / EN / AR).
'use client';

import { Globe } from 'lucide-react';
import * as React from 'react';
import { useI18n } from '@/lib/i18n/context';
import type { Lang } from '@/lib/i18n/cothera';

const LANGUAGES: Array<{ code: Lang; short: string; nativeName: string }> = [
  { code: 'fr', short: 'FR', nativeName: 'Français' },
  { code: 'en', short: 'EN', nativeName: 'English' },
  { code: 'ar', short: 'AR', nativeName: 'العربية' },
];

export function LangSwitcher() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = React.useState(false);
  const railRef = React.useRef<HTMLFieldSetElement | null>(null);

  const current = LANGUAGES.find((item) => item.code === lang) ?? {
    code: 'fr' as const,
    short: 'FR',
    nativeName: 'Français',
  };
  const others = LANGUAGES.filter((item) => item.code !== current.code);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (railRef.current && !railRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="ct-lang-slot">
      <fieldset
        ref={railRef}
        aria-label={t.a11y.langSwitcherLabel}
        className="ct-lang-rail"
        data-open={open ? 'true' : 'false'}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setOpen(false);
          }
        }}
      >
        <div className="ct-lang-tray" id="ct-lang-tray">
          <div className="ct-lang-tray-inner">
            {others.map((item) => (
              <button
                key={item.code}
                type="button"
                className="ct-lang-choice"
                lang={item.code}
                tabIndex={open ? 0 : -1}
                aria-label={`${t.a11y.langSwitcherLabel}: ${item.nativeName}`}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
              >
                {item.short}
              </button>
            ))}
            <span className="ct-lang-divider" aria-hidden="true" />
          </div>
        </div>

        <button
          type="button"
          className="ct-lang-trigger"
          aria-expanded={open}
          aria-controls="ct-lang-tray"
          aria-label={`${t.a11y.langSwitcherLabel}: ${current.nativeName}`}
          onClick={() => setOpen((prev) => !prev)}
          onFocus={() => setOpen(true)}
        >
          <Globe size={14} strokeWidth={1.9} aria-hidden="true" />
          <span>{current.short}</span>
        </button>
      </fieldset>
    </div>
  );
}
