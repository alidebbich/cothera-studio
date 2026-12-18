// @polsia:user-owned — "What do you need?" interactive selector directly below the Hero.
// Renders immediately with a working default WhatsApp CTA so it remains functional even without JS.
'use client';

import { ArrowUpRight, MessageCircle } from 'lucide-react';
import * as React from 'react';
import { buildWhatsAppHref } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function NeedSelector() {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = React.useState(t.needSelector.items[0]?.id ?? 'website');

  const activeItem =
    t.needSelector.items.find((item) => item.id === selectedId) ?? t.needSelector.items[0];

  const waHref = buildWhatsAppHref(activeItem?.whatsappPrefill ?? t.whatsapp.prefillMessage);

  return (
    <section
      className="ct-section ct-section-light ct-section-need"
      id="need"
      aria-labelledby="need-selector-title"
    >
      <div className="ct-container ct-reveal-block">
        <div className="ct-need-layout">
          <div className="ct-need-head">
            <p className="ct-eyebrow">
              <span className="ct-eyebrow-dot" aria-hidden="true" />
              <span>{t.needSelector.eyebrow}</span>
            </p>
            <h2 id="need-selector-title" className="ct-h2">
              {t.needSelector.heading}
            </h2>
          </div>

          <div className="ct-need-body">
            <fieldset className="ct-need-chips">
              <legend className="sr-only">{t.needSelector.heading}</legend>
              {t.needSelector.items.map((option) => {
                const isSelected = option.id === activeItem?.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-active={isSelected ? 'true' : 'false'}
                    className="ct-need-chip"
                    onClick={() => setSelectedId(option.id)}
                  >
                    {option.label}
                  </button>
                );
              })}
            </fieldset>

            {activeItem ? (
              <div className="ct-need-panel" aria-live="polite">
                <p className="ct-need-tailored">{activeItem.tailoredLine}</p>
                {waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="ct-btn-primary ct-need-wa-btn"
                  >
                    <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
                    <span>
                      {t.needSelector.ctaButton} · {activeItem.label}
                    </span>
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                ) : (
                  <a href="#contact" className="ct-btn-primary ct-need-wa-btn">
                    <span>{t.hero.contactFallbackCta}</span>
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
