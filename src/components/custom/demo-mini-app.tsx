// @polsia:user-owned — Interactive café QR-menu price editor & live phone preview showcase.
'use client';

import { ArrowRight, ExternalLink, Minus, Plus, QrCode, Smartphone } from 'lucide-react';
import Image from 'next/image';
import * as React from 'react';
import { useMotionProfile } from '@/hooks/use-motion-profile';
import { attachTilt3d } from '@/hooks/use-tilt-3d';
import { cotheraConfig, safePublicHref } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

const PRESET_PRICES = ['4.5', '6.5', '9.0', '14.0'];

export function DemoMiniApp() {
  const { t } = useI18n();
  const motion = useMotionProfile();
  const phoneRef = React.useRef<HTMLDivElement | null>(null);
  const [price, setPrice] = React.useState('6.5');
  const [available, setAvailable] = React.useState(true);

  React.useEffect(() => {
    if (!motion.finePointer || !phoneRef.current) return;
    return attachTilt3d(phoneRef.current, { maxDeg: 7.5, scale: 1.018 });
  }, [motion.finePointer]);

  const numericPrice = Number.parseFloat(price);
  const parsedPrice = price.trim() === '' || Number.isNaN(numericPrice) ? '0' : price.trim();
  const safeDemoUrl = safePublicHref(cotheraConfig.demoUrl);
  const safeMediaUrl = safePublicHref(cotheraConfig.demoMediaUrl);
  const isVideo = Boolean(safeMediaUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(safeMediaUrl));

  function stepPrice(delta: number) {
    const base = Number.isNaN(numericPrice) ? 0 : numericPrice;
    const next = Math.max(0, Math.round((base + delta) * 2) / 2);
    setPrice(next % 1 === 0 ? String(next) : next.toFixed(1));
  }

  return (
    <div className="ct-demo-stage">
      <div className="ct-demo-workbench">
        <div className="ct-demo-editor">
          <div className="ct-demo-step-bar">
            <span className="ct-demo-step-tag">{t.demo.stepControlLabel}</span>
            <span className="ct-demo-sync-pill">
              <span className="ct-demo-sync-dot" aria-hidden="true" />
              <span>{t.demo.liveSyncLabel}</span>
            </span>
          </div>

          <div className="ct-demo-panel-head">
            <Smartphone size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>{t.demo.adminTitle}</span>
          </div>
          <p className="ct-demo-hint">{t.demo.adminHint}</p>

          <div className="ct-demo-control-card">
            <div className="ct-demo-row-meta">
              <span className="ct-demo-micro-label">{t.demo.itemLabelCaption}</span>
              <strong className="ct-demo-item-title">{t.demo.itemExampleName}</strong>
            </div>

            <div className="ct-demo-field">
              <label className="ct-demo-label" htmlFor="demo-price-input">
                {t.demo.priceInputLabel}
              </label>
              <div className="ct-demo-price-input-wrap">
                <button
                  type="button"
                  className="ct-demo-stepper-btn"
                  aria-label="-0.5"
                  onClick={() => stepPrice(-0.5)}
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <input
                  id="demo-price-input"
                  type="number"
                  min="0"
                  step="0.5"
                  inputMode="decimal"
                  className="ct-demo-input"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                />
                <button
                  type="button"
                  className="ct-demo-stepper-btn"
                  aria-label="+0.5"
                  onClick={() => stepPrice(0.5)}
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
                <span className="ct-demo-unit">{t.demo.currency}</span>
              </div>

              <div className="ct-demo-presets">
                {PRESET_PRICES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="ct-demo-preset-chip"
                    data-active={price === preset ? 'true' : 'false'}
                    onClick={() => setPrice(preset)}
                  >
                    {preset} {t.demo.currency}
                  </button>
                ))}
              </div>
            </div>

            <div className="ct-demo-field">
              <span className="ct-demo-label">{t.demo.availabilityLabel}</span>
              <div className="ct-demo-status-switch">
                <button
                  type="button"
                  className="ct-demo-toggle"
                  aria-pressed={available}
                  data-active={available ? 'true' : 'false'}
                  data-tone="ok"
                  onClick={() => setAvailable(true)}
                >
                  <span className="ct-demo-toggle-dot" aria-hidden="true" />
                  <span>{t.demo.availableText}</span>
                </button>
                <button
                  type="button"
                  className="ct-demo-toggle"
                  aria-pressed={!available}
                  data-active={!available ? 'true' : 'false'}
                  data-tone="off"
                  onClick={() => setAvailable(false)}
                >
                  <span className="ct-demo-toggle-dot" aria-hidden="true" />
                  <span>{t.demo.soldOutText}</span>
                </button>
              </div>
            </div>
          </div>

          <p className="ct-demo-disclaimer">{t.demo.caption}</p>

          {safeDemoUrl ? (
            <a
              href={safeDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ct-btn-bronze ct-demo-external-btn"
            >
              <span>{t.demo.externalButton}</span>
              <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="ct-demo-bridge" aria-hidden="true">
          <span className="ct-demo-bridge-line" />
          <span className="ct-demo-bridge-node">
            <ArrowRight size={15} strokeWidth={2} />
          </span>
          <span className="ct-demo-bridge-line" />
        </div>

        <div className="ct-demo-preview-col">
          <span className="ct-demo-step-tag ct-demo-preview-step">{t.demo.stepPreviewLabel}</span>
          <div className="ct-phone-orbit">
            <div ref={phoneRef} className="ct-phone-frame" aria-live="polite">
              <div className="ct-phone-island-row" aria-hidden="true">
                <span className="ct-phone-status-time">9:41</span>
                <span className="ct-phone-notch" />
                <span className="ct-phone-signal-dots">
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <div className="ct-phone-screen">
                <div className="ct-phone-bar">
                  <span className="ct-phone-kicker">{t.demo.previewHeader}</span>
                  <QrCode size={16} strokeWidth={1.8} aria-hidden="true" />
                </div>

                <div className="ct-phone-venue">
                  <strong>{t.demo.previewCafeName}</strong>
                  <span>{t.demo.previewQrHint}</span>
                </div>

                <div className="ct-phone-menu-item" data-available={available ? 'true' : 'false'}>
                  <div className="ct-phone-item-top">
                    <span className="ct-phone-item-name">{t.demo.itemExampleName}</span>
                    <span className="ct-phone-item-price">
                      {parsedPrice} {t.demo.currency}
                    </span>
                  </div>
                  <p className="ct-phone-item-note">{t.demo.itemDefaultNote}</p>
                  <span className="ct-phone-status-pill">
                    {available ? t.demo.availableText : t.demo.soldOutText}
                  </span>
                </div>

                {safeMediaUrl ? (
                  <div className="ct-phone-media-slot">
                    {isVideo ? (
                      <video
                        src={safeMediaUrl}
                        controls
                        playsInline
                        muted
                        className="ct-phone-media"
                      />
                    ) : (
                      <Image
                        src={safeMediaUrl}
                        alt={t.demo.mediaAlt}
                        width={640}
                        height={360}
                        unoptimized
                        className="ct-phone-media"
                      />
                    )}
                  </div>
                ) : null}

                <div className="ct-phone-footer-spacer" aria-hidden="true">
                  <span className="ct-phone-home-bar" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
