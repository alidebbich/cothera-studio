// @polsia:user-owned — Interactive café QR-menu price editor & live phone preview mini-demo.
'use client';

import { ExternalLink, QrCode, Smartphone } from 'lucide-react';
import Image from 'next/image';
import * as React from 'react';
import { cotheraConfig, hasValue } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function DemoMiniApp() {
  const { t } = useI18n();
  const [price, setPrice] = React.useState('6.5');
  const [available, setAvailable] = React.useState(true);

  const parsedPrice = price.trim() === '' ? '0' : price.trim();
  const showExternalDemo = hasValue(cotheraConfig.demoUrl);
  const showMedia = hasValue(cotheraConfig.demoMediaUrl);
  const isVideo = showMedia && /\.(mp4|webm|ogg)(\?.*)?$/i.test(cotheraConfig.demoMediaUrl);

  return (
    <div className="ct-demo-stage">
      <div className="ct-demo-workbench">
        <div className="ct-demo-editor">
          <div className="ct-demo-panel-head">
            <Smartphone size={18} strokeWidth={1.8} aria-hidden="true" />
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
                <span className="ct-demo-unit">{t.demo.currency}</span>
              </div>
            </div>

            <div className="ct-demo-field">
              <span className="ct-demo-label">{t.demo.availabilityLabel}</span>
              <button
                type="button"
                className="ct-demo-toggle"
                aria-pressed={available}
                data-available={available ? 'true' : 'false'}
                onClick={() => setAvailable((prev) => !prev)}
              >
                <span className="ct-demo-toggle-dot" aria-hidden="true" />
                <span>{available ? t.demo.availableText : t.demo.soldOutText}</span>
              </button>
            </div>
          </div>

          <p className="ct-demo-disclaimer">{t.demo.caption}</p>

          {showExternalDemo ? (
            <a
              href={cotheraConfig.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="ct-btn-bronze ct-demo-external-btn"
            >
              <span>{t.demo.externalButton}</span>
              <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="ct-phone-frame" aria-live="polite">
          <div className="ct-phone-notch" aria-hidden="true" />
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

            {showMedia ? (
              <div className="ct-phone-media-slot">
                {isVideo ? (
                  <video
                    src={cotheraConfig.demoMediaUrl}
                    controls
                    playsInline
                    muted
                    className="ct-phone-media"
                  />
                ) : (
                  <Image
                    src={cotheraConfig.demoMediaUrl}
                    alt={t.demo.mediaAlt}
                    width={640}
                    height={360}
                    unoptimized
                    className="ct-phone-media"
                  />
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
