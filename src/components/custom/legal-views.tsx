// @polsia:user-owned — Static, calm, multilingual FR/EN/AR views for legal pages and FAQ.
'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/custom/motion-kit/reveal';
import { FaqAccordion } from '@/components/custom/faq-accordion';
import { buildMailtoHref, buildTelHref, cotheraConfig, hasValue } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function PrivacyView() {
  const { t } = useI18n();
  const page = t.legalPages.privacy;
  const mailtoHref = buildMailtoHref();
  const showRetention = hasValue(cotheraConfig.legal.retention);
  const showHosting = hasValue(cotheraConfig.legal.hostingProvider);

  return (
    <main className="ct-legal-page" id="main-content">
      <div className="ct-legal-inner">
        <Link href="/" className="ct-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.a11y.backHome}</span>
        </Link>

        <Reveal trigger="load" as="header" className="ct-legal-header">
          <p className="ct-eyebrow">
            <span className="ct-eyebrow-dot" aria-hidden="true" />
            <span>{page.eyebrow}</span>
          </p>
          <h1 className="ct-legal-title">{page.title}</h1>
          <p className="ct-harbour-word">{page.harbourWord}</p>
        </Reveal>

        <div className="ct-legal-clauses">
          {page.clauses.map((clause, idx) => (
            <Reveal key={clause.title} delay={idx * 0.08} className="ct-legal-clause-container">
              <section className="ct-legal-clause">
                <h2 className="ct-legal-clause-title">{clause.title}</h2>
                <p className="ct-legal-clause-body">{clause.body}</p>
              </section>
            </Reveal>
          ))}

          {showRetention || showHosting || mailtoHref ? (
            <Reveal delay={page.clauses.length * 0.08 + 0.2} className="ct-legal-clause-container">
              <section className="ct-legal-clause">
                <dl className="ct-legal-dl">
                  {showRetention ? (
                    <div className="ct-legal-dl-row">
                      <dt>{page.labels.retention}</dt>
                      <dd>{cotheraConfig.legal.retention}</dd>
                    </div>
                  ) : null}
                  {showHosting ? (
                    <div className="ct-legal-dl-row">
                      <dt>{page.labels.hosting}</dt>
                      <dd>{cotheraConfig.legal.hostingProvider}</dd>
                    </div>
                  ) : null}
                  {mailtoHref ? (
                    <div className="ct-legal-dl-row">
                      <dt>{page.labels.contact}</dt>
                      <dd>
                        <a href={mailtoHref} className="ct-inline-link-dark">
                          {cotheraConfig.email}
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </section>
            </Reveal>
          ) : null}
        </div>
      </div>
    </main>
  );
}

export function TermsView() {
  const { t } = useI18n();
  const page = t.legalPages.terms;
  const showDelivery = hasValue(cotheraConfig.legal.deliveryTime);
  const showRevisions = hasValue(cotheraConfig.legal.revisions);
  const showHosting = hasValue(cotheraConfig.legal.hostingProvider);

  return (
    <main className="ct-legal-page" id="main-content">
      <div className="ct-legal-inner">
        <Link href="/" className="ct-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.a11y.backHome}</span>
        </Link>

        <Reveal trigger="load" as="header" className="ct-legal-header">
          <p className="ct-eyebrow">
            <span className="ct-eyebrow-dot" aria-hidden="true" />
            <span>{page.eyebrow}</span>
          </p>
          <h1 className="ct-legal-title">{page.title}</h1>
          <p className="ct-harbour-word">{page.harbourWord}</p>
        </Reveal>

        <div className="ct-legal-clauses">
          {page.clauses.map((clause, idx) => (
            <Reveal key={clause.title} delay={idx * 0.08} className="ct-legal-clause-container">
              <section className="ct-legal-clause">
                <h2 className="ct-legal-clause-title">{clause.title}</h2>
                <p className="ct-legal-clause-body">{clause.body}</p>
              </section>
            </Reveal>
          ))}

          {showDelivery || showRevisions || showHosting ? (
            <Reveal delay={page.clauses.length * 0.08 + 0.2} className="ct-legal-clause-container">
              <section className="ct-legal-clause">
                <dl className="ct-legal-dl">
                  {showDelivery ? (
                    <div className="ct-legal-dl-row">
                      <dt>{page.labels.delivery}</dt>
                      <dd>{cotheraConfig.legal.deliveryTime}</dd>
                    </div>
                  ) : null}
                  {showRevisions ? (
                    <div className="ct-legal-dl-row">
                      <dt>{page.labels.revisions}</dt>
                      <dd>{cotheraConfig.legal.revisions}</dd>
                    </div>
                  ) : null}
                  {showHosting ? (
                    <div className="ct-legal-dl-row">
                      <dt>{page.labels.hosting}</dt>
                      <dd>{cotheraConfig.legal.hostingProvider}</dd>
                    </div>
                  ) : null}
                </dl>
              </section>
            </Reveal>
          ) : null}
        </div>
      </div>
    </main>
  );
}

export function LegalNoticeView() {
  const { t } = useI18n();
  const page = t.legalPages.legalNotice;
  const mailtoHref = buildMailtoHref();
  const telHref = buildTelHref();

  const publisherRows: Array<{ label: string; value: string; href?: string | null }> = [];
  if (hasValue(cotheraConfig.legal.legalName)) {
    publisherRows.push({ label: page.labels.legalName, value: cotheraConfig.legal.legalName });
  }
  if (hasValue(cotheraConfig.legal.legalStatus)) {
    publisherRows.push({ label: page.labels.legalStatus, value: cotheraConfig.legal.legalStatus });
  }
  if (hasValue(cotheraConfig.legal.address)) {
    publisherRows.push({ label: page.labels.address, value: cotheraConfig.legal.address });
  }
  if (hasValue(cotheraConfig.legal.taxId)) {
    publisherRows.push({ label: page.labels.taxId, value: cotheraConfig.legal.taxId });
  }
  if (mailtoHref) {
    publisherRows.push({
      label: page.labels.email,
      value: cotheraConfig.email,
      href: mailtoHref,
    });
  }
  if (telHref) {
    publisherRows.push({
      label: page.labels.phone,
      value: cotheraConfig.phone,
      href: telHref,
    });
  }

  return (
    <main className="ct-legal-page" id="main-content">
      <div className="ct-legal-inner">
        <Link href="/" className="ct-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.a11y.backHome}</span>
        </Link>

        <Reveal trigger="load" as="header" className="ct-legal-header">
          <p className="ct-eyebrow">
            <span className="ct-eyebrow-dot" aria-hidden="true" />
            <span>{page.eyebrow}</span>
          </p>
          <h1 className="ct-legal-title">{page.title}</h1>
          <p className="ct-harbour-word">{page.harbourWord}</p>
        </Reveal>

        <div className="ct-legal-clauses">
          <Reveal delay={0} className="ct-legal-clause-container">
            <section className="ct-legal-clause">
              <h2 className="ct-legal-clause-title">{page.publisherTitle}</h2>
              {publisherRows.length > 0 ? (
                <dl className="ct-legal-dl">
                  {publisherRows.map((row) => (
                    <div key={row.label} className="ct-legal-dl-row">
                      <dt>{row.label}</dt>
                      <dd>
                        {row.href ? (
                          <a href={row.href} className="ct-inline-link-dark">
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="ct-legal-clause-body">{page.pendingNote}</p>
              )}
            </section>
          </Reveal>

          {hasValue(cotheraConfig.legal.hostingProvider) ? (
            <Reveal delay={0.1} className="ct-legal-clause-container">
              <section className="ct-legal-clause">
                <h2 className="ct-legal-clause-title">{page.hostingTitle}</h2>
                <dl className="ct-legal-dl">
                  <div className="ct-legal-dl-row">
                    <dt>{page.labels.hostingProvider}</dt>
                    <dd>{cotheraConfig.legal.hostingProvider}</dd>
                  </div>
                </dl>
              </section>
            </Reveal>
          ) : null}

          <Reveal delay={0.2} className="ct-legal-clause-container">
            <section className="ct-legal-clause">
              <h2 className="ct-legal-clause-title">{page.intellectualPropertyTitle}</h2>
              <p className="ct-legal-clause-body">{page.intellectualPropertyBody}</p>
            </section>
          </Reveal>
        </div>
      </div>
    </main>
  );
}

export function FaqPageView() {
  const { t } = useI18n();

  return (
    <main className="ct-legal-page" id="main-content">
      <div className="ct-legal-inner">
        <Link href="/" className="ct-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.a11y.backHome}</span>
        </Link>

        <header className="ct-legal-header">
          <p className="ct-eyebrow">
            <span className="ct-eyebrow-dot" aria-hidden="true" />
            <span>{t.faq.eyebrow}</span>
          </p>
          <h1 className="ct-legal-title">{t.faq.heading}</h1>
          <p className="ct-harbour-word">{t.faq.intro}</p>
        </header>

        <Reveal delay={0.15} className="ct-legal-faq-container">
          <FaqAccordion items={t.faq.items} />
        </Reveal>

        <Reveal delay={0.3} className="ct-legal-cta">
          <h2 className="ct-legal-clause-title">{t.faq.pageCtaTitle}</h2>
          <Link href="/#contact" className="ct-btn-bronze">
            {t.faq.pageCtaButton}
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
