// @polsia:user-owned — Dropdown language selector (FR / EN / AR) using a clean list menu.
'use client';

import { ChevronDown, Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useI18n } from '@/lib/i18n/context';
import type { Lang } from '@/lib/i18n/cothera';

const LANGUAGES: Array<{ code: Lang; short: string; nativeName: string }> = [
  { code: 'fr', short: 'FR', nativeName: 'Français' },
  { code: 'en', short: 'EN', nativeName: 'English' },
  { code: 'ar', short: 'AR', nativeName: 'العربية' },
];

export function LangSwitcher() {
  const { lang, setLang, t } = useI18n();
  const current = LANGUAGES.find((item) => item.code === lang) ?? {
    code: 'fr' as const,
    short: 'FR',
    nativeName: 'Français',
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="ct-lang-trigger"
          aria-label={`${t.a11y.langSwitcherLabel}: ${current.nativeName}`}
        >
          <Globe size={15} strokeWidth={1.9} aria-hidden="true" />
          <span>{current.short}</span>
          <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="ct-lang-menu">
        {LANGUAGES.map((item) => {
          const active = lang === item.code;
          return (
            <DropdownMenuItem
              key={item.code}
              className="ct-lang-option"
              data-active={active ? 'true' : 'false'}
              onSelect={() => setLang(item.code)}
            >
              <span className="ct-lang-option-code">{item.short}</span>
              <span className="ct-lang-option-name">{item.nativeName}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
