// @polsia:user-owned — Scene 0 Preloader: draws the Cothon ring mark, fades wordmark, offers immediate skip.
'use client';

import * as React from 'react';
import { useI18n } from '@/lib/i18n/context';

interface CothonPreloaderProps {
  active: boolean;
  onComplete: () => void;
}

export function CothonPreloader({ active, onComplete }: CothonPreloaderProps) {
  const { t } = useI18n();
  const [exiting, setExiting] = React.useState(false);

  React.useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExiting(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const exitTimer = window.setTimeout(() => setExiting(true), 1100);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(exitTimer);
    };
  }, [active]);

  React.useEffect(() => {
    if (!exiting) return;
    const doneTimer = window.setTimeout(onComplete, 360);
    return () => window.clearTimeout(doneTimer);
  }, [exiting, onComplete]);

  if (!active) return null;

  return (
    <output className="ct-preloader" data-exiting={exiting ? 'true' : 'false'} aria-live="polite">
      <button type="button" className="ct-preloader-skip" onClick={() => setExiting(true)}>
        {t.preloader.skip}
      </button>

      <div className="ct-preloader-center">
        <svg
          width="88"
          height="88"
          viewBox="0 0 88 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="ct-preloader-svg"
          aria-hidden="true"
        >
          <path
            d="M 62.5 21.5 A 28.5 28.5 0 1 0 72 40"
            stroke="#C8985E"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="ct-preloader-ring"
          />
          <circle
            cx="44"
            cy="44"
            r="5.5"
            fill="#EDE6D8"
            className="ct-preloader-island ct-preloader-island-bg"
          />
          <circle
            cx="44"
            cy="44"
            r="2.2"
            fill="#E2B46D"
            className="ct-preloader-island ct-preloader-island-core"
          />
          <circle
            cx="44"
            cy="44"
            r="0.8"
            fill="#C8985E"
            className="ct-preloader-island ct-preloader-island-center"
          />
        </svg>

        <span className="ct-preloader-wordmark" dir="ltr">
          Cothéra
        </span>
        <span className="ct-preloader-sub">{t.preloader.tagline}</span>
      </div>
    </output>
  );
}
