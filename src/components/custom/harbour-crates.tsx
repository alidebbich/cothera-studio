// @polsia:user-owned — Six "Harbour Crates" services section with keyboard-accessible expand/reveal.
'use client';

import { ArrowUpRight, Check, MessageCircle, Plus } from 'lucide-react';
import * as React from 'react';
import { GalleryHallBackdrop, PaintingCanvasArt } from '@/components/custom/cothon-art';
import { useMotionProfile } from '@/hooks/use-motion-profile';
import { attachTilt3d } from '@/hooks/use-tilt-3d';
import { buildWhatsAppHref, cotheraConfig } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function HarbourCrates() {
  const { t } = useI18n();
  const motion = useMotionProfile();
  const gridRef = React.useRef<HTMLDivElement | null>(null);
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    if (!motion.finePointer || !gridRef.current) return;
    const cards = Array.from(gridRef.current.querySelectorAll<HTMLElement>('.ct-crate-card'));
    const cleanups = cards.map((card) => attachTilt3d(card, { maxDeg: 5.5, scale: 1.012 }));
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, [motion.finePointer]);

  function toggleCrate(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  const otherWaHref = buildWhatsAppHref(t.crates.otherIdeaPrefill);

  return (
    <section
      className="ct-section ct-section-services"
      id="services"
      aria-labelledby="services-title"
    >
      <GalleryHallBackdrop />
      <div className="ct-container ct-section-z ct-reveal-block">
        <div className="ct-section-head">
          <p className="ct-eyebrow">
            <span className="ct-eyebrow-dot" aria-hidden="true" />
            <span>{t.crates.eyebrow}</span>
          </p>
          <h2 id="services-title" className="ct-h2">
            {t.crates.heading}
          </h2>
          <p className="ct-section-intro">{t.crates.intro}</p>
        </div>

        <div ref={gridRef} className="ct-crates-grid">
          {t.crates.items.map((crate, idx) => {
            const isOpen = Boolean(openIds[crate.id]);
            const panelId = `crate-panel-${crate.id}`;
            const crateWaHref = buildWhatsAppHref(crate.whatsappPrefill);

            return (
              <article
                key={crate.id}
                className="ct-crate-card ct-painting-card"
                data-open={isOpen ? 'true' : 'false'}
              >
                <div className="ct-painting-canvas" aria-hidden="true">
                  <PaintingCanvasArt variant={(idx % 3) as 0 | 1 | 2} />
                </div>

                <div className="ct-crate-inner">
                  <button
                    type="button"
                    className="ct-crate-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleCrate(crate.id)}
                  >
                    <div className="ct-crate-header-row">
                      <span className="ct-index-tag">{crate.crateTag}</span>
                      <span className="ct-crate-state-icon" aria-hidden="true">
                        <Plus size={15} strokeWidth={2} />
                      </span>
                    </div>

                    <h3 className="ct-h3 ct-crate-title">{crate.title}</h3>
                    <p className="ct-card-copy ct-crate-summary">{crate.summary}</p>
                  </button>

                  <div id={panelId} className="ct-crate-details" hidden={!isOpen}>
                    <div className="ct-crate-details-inner">
                      <ul className="ct-crate-bullets">
                        {crate.bullets.map((bullet) => (
                          <li key={bullet}>
                            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {crateWaHref ? (
                        <a
                          href={crateWaHref}
                          target="_blank"
                          rel="noreferrer"
                          className="ct-crate-wa-link"
                        >
                          <MessageCircle size={14} strokeWidth={2} aria-hidden="true" />
                          <span>{t.crates.crateWhatsappCta}</span>
                          <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                        </a>
                      ) : (
                        <a href="#contact" className="ct-crate-wa-link">
                          <span>{t.hero.contactFallbackCta}</span>
                          <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="ct-crates-footer-row">
          <p className="ct-crates-other-line">
            <span>{t.crates.otherIdeaLine}</span>{' '}
            {otherWaHref ? (
              <a href={otherWaHref} target="_blank" rel="noreferrer" className="ct-inline-link">
                {t.crates.otherIdeaCta}
              </a>
            ) : (
              <a href="#contact" className="ct-inline-link">
                {t.hero.contactFallbackCta}
              </a>
            )}
          </p>

          {cotheraConfig.firstPreviewOfferConfirmed ? (
            <p className="ct-preview-teaser">{t.crates.firstPreviewTeaser}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
