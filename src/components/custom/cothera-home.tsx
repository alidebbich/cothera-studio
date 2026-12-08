// @polsia:user-owned — Cothéra Studio Phase 1 flat homepage (all content in DOM, FR/EN/AR, RTL-ready).
'use client';

import { ArrowDownRight, Check, Mail, Menu, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';
import { ContactForm } from '@/components/custom/contact-form';
import { CotheraLogo } from '@/components/custom/cothera-logo';
import { DemoMiniApp } from '@/components/custom/demo-mini-app';
import { FaqAccordion } from '@/components/custom/faq-accordion';
import { LangSwitcher } from '@/components/custom/lang-switcher';
import { PronunciationChip } from '@/components/custom/pronunciation-chip';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  cotheraConfig,
  hasValue,
} from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function CotheraHome() {
  const { t } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const whatsappHref = buildWhatsAppHref(t.whatsapp.prefillMessage);
  const telHref = buildTelHref();
  const mailtoHref = buildMailtoHref();

  const packagePriceMap = {
    vitrine: cotheraConfig.prices.vitrine,
    menuQrAdmin: cotheraConfig.prices.menuQrAdmin,
    complet: cotheraConfig.prices.complet,
  } as const;

  const navLinks = [
    { href: '#services', label: t.nav.services },
    { href: '#demo', label: t.nav.demo },
    { href: '#process', label: t.nav.process },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#why', label: t.nav.why },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <div className="ct-page" id="top">
      <a href="#main-content" className="ct-skip-link">
        {t.a11y.skipToContent}
      </a>

      <header className="ct-nav-shell">
        <nav className="ct-nav" aria-label={t.a11y.mainNavLabel}>
          <a href="#top" className="ct-brand-link" aria-label={t.brand.name}>
            <CotheraLogo markSize={32} />
          </a>

          <div className="ct-nav-links">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="ct-nav-link">
                {item.label}
              </a>
            ))}
          </div>

          <div className="ct-nav-actions">
            <LangSwitcher />
            {whatsappHref ? (
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="ct-nav-whatsapp">
                <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                <span>{t.nav.whatsappCta}</span>
              </a>
            ) : null}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="ct-mobile-menu-btn">
                  <Menu size={20} aria-hidden="true" />
                  <span className="sr-only">{t.a11y.mainNavLabel}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" aria-describedby={undefined} className="ct-mobile-sheet">
                <SheetHeader>
                  <SheetTitle>
                    <CotheraLogo markSize={28} />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label={t.a11y.mainNavLabel} className="ct-mobile-nav-list">
                  {navLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="ct-mobile-nav-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="ct-btn-bronze ct-mobile-wa-btn"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
                      <span>{t.whatsapp.heroCta}</span>
                    </a>
                  ) : null}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      <main id="main-content">
        <section className="ct-hero" aria-labelledby="hero-title">
          <div className="ct-hero-inner">
            <div className="ct-hero-brand-lockup">
              <CotheraLogo markSize={40} className="ct-hero-logo" />
              <PronunciationChip />
            </div>

            <p className="ct-eyebrow">
              <span className="ct-eyebrow-dot" aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </p>

            <h1 id="hero-title" className="ct-hero-title">
              {t.hero.h1}
            </h1>

            <p className="ct-hero-sub">{t.hero.sub}</p>

            <div className="ct-hero-actions">
              {whatsappHref ? (
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="ct-btn-bronze">
                  <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{t.whatsapp.heroCta}</span>
                </a>
              ) : (
                <a href="#contact" className="ct-btn-bronze">
                  <span>{t.hero.contactFallbackCta}</span>
                  <ArrowDownRight size={18} strokeWidth={2} aria-hidden="true" />
                </a>
              )}
              <a href="#demo" className="ct-btn-outline">
                <span>{t.hero.demoCta}</span>
              </a>
            </div>

            <p className="ct-hero-note">{t.hero.harbourNote}</p>
          </div>
        </section>

        <section className="ct-section" id="services" aria-labelledby="services-title">
          <div className="ct-container">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.services.eyebrow}</span>
              </p>
              <h2 id="services-title" className="ct-h2">
                {t.services.heading}
              </h2>
              <p className="ct-section-intro">{t.services.intro}</p>
            </div>

            <div className="ct-services-grid">
              {t.services.items.map((service) => (
                <article key={service.quai} className="ct-service-card">
                  <span className="ct-quai-tag">{service.quai}</span>
                  <h3 className="ct-h3">{service.title}</h3>
                  <p className="ct-card-copy">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ct-section ct-section-demo" id="demo" aria-labelledby="demo-title">
          <div className="ct-container">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.demo.eyebrow}</span>
              </p>
              <h2 id="demo-title" className="ct-h2">
                {t.demo.heading}
              </h2>
            </div>

            <DemoMiniApp />
          </div>
        </section>

        <section className="ct-section" id="process" aria-labelledby="process-title">
          <div className="ct-container">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.process.eyebrow}</span>
              </p>
              <h2 id="process-title" className="ct-h2">
                {t.process.heading}
              </h2>
            </div>

            <ol className="ct-process-grid">
              {t.process.steps.map((step) => (
                <li key={step.number} className="ct-process-step">
                  <span className="ct-step-number">{step.number}</span>
                  <h3 className="ct-h3">{step.title}</h3>
                  <p className="ct-card-copy">{step.description}</p>
                </li>
              ))}
            </ol>

            <p className="ct-payment-note">{t.process.paymentLine}</p>
          </div>
        </section>

        <section className="ct-section" id="pricing" aria-labelledby="pricing-title">
          <div className="ct-container">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.pricing.eyebrow}</span>
              </p>
              <h2 id="pricing-title" className="ct-h2">
                {t.pricing.heading}
              </h2>
              <p className="ct-section-intro">{t.pricing.intro}</p>
            </div>

            <div className="ct-docks-track">
              {t.pricing.packages.map((pkg) => {
                const rawPrice = packagePriceMap[pkg.id];
                const showPrice = hasValue(rawPrice);
                return (
                  <article
                    key={pkg.id}
                    className="ct-dock-card"
                    data-recommended={pkg.recommended ? 'true' : 'false'}
                  >
                    <div className="ct-dock-top">
                      <span className="ct-quai-tag">{pkg.dock}</span>
                      {pkg.recommended ? (
                        <span className="ct-recommended-badge">{t.pricing.recommendedTag}</span>
                      ) : null}
                    </div>

                    <h3 className="ct-h3">{pkg.name}</h3>

                    {showPrice ? (
                      <p className="ct-dock-price">
                        <span>{rawPrice}</span>{' '}
                        <span className="ct-dock-currency">{t.pricing.currency}</span>
                      </p>
                    ) : null}

                    <p className="ct-card-copy">{pkg.summary}</p>

                    <ul className="ct-dock-features">
                      {pkg.features.map((feat) => (
                        <li key={feat}>
                          <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            {hasValue(cotheraConfig.prices.maintenance) ? (
              <p className="ct-maintenance-line">
                {t.pricing.maintenancePrefix}{' '}
                <strong>
                  {cotheraConfig.prices.maintenance} {t.pricing.maintenanceSuffix}
                </strong>
              </p>
            ) : null}
          </div>
        </section>

        <section className="ct-section ct-section-why" id="why" aria-labelledby="why-title">
          <div className="ct-container">
            <div className="ct-why-panel">
              <div className="ct-why-header">
                <p className="ct-eyebrow ct-eyebrow-dark">
                  <span className="ct-eyebrow-dot" aria-hidden="true" />
                  <span>{t.why.eyebrow}</span>
                </p>
                <h2 id="why-title" className="ct-h2 ct-h2-dark">
                  {t.why.heading}
                </h2>
              </div>

              <div className="ct-why-body">
                <p className="ct-why-story">{t.why.story}</p>
                <p className="ct-why-studio">
                  {t.why.locationLine}
                  {hasValue(cotheraConfig.founderName)
                    ? ` ${cotheraConfig.founderName} ${t.why.founderSuffix}`
                    : ''}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="ct-section" id="faq" aria-labelledby="faq-title">
          <div className="ct-container ct-faq-container">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.faq.eyebrow}</span>
              </p>
              <h2 id="faq-title" className="ct-h2">
                {t.faq.heading}
              </h2>
              <p className="ct-section-intro">{t.faq.intro}</p>
            </div>

            <FaqAccordion items={t.faq.items} />
          </div>
        </section>

        <section
          className="ct-section ct-section-contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="ct-container ct-contact-grid">
            <div className="ct-contact-info">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.contact.eyebrow}</span>
              </p>
              <h2 id="contact-title" className="ct-h2">
                {t.contact.heading}
              </h2>
              <p className="ct-section-intro">{t.contact.intro}</p>

              <div className="ct-contact-channels">
                {whatsappHref ? (
                  <div className="ct-contact-primary-box">
                    <span className="ct-contact-channel-label">
                      {t.contact.primaryChannelLabel}
                    </span>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="ct-btn-bronze ct-contact-wa-btn"
                    >
                      <MessageCircle size={19} strokeWidth={2} aria-hidden="true" />
                      <span>{t.whatsapp.contactCta}</span>
                    </a>
                  </div>
                ) : null}

                {telHref ? (
                  <a href={telHref} className="ct-contact-meta-link">
                    <Phone size={17} strokeWidth={1.9} aria-hidden="true" />
                    <span>
                      <strong>{t.contact.phoneLabel} :</strong> {cotheraConfig.phone}
                    </span>
                  </a>
                ) : null}

                {mailtoHref ? (
                  <a href={mailtoHref} className="ct-contact-meta-link">
                    <Mail size={17} strokeWidth={1.9} aria-hidden="true" />
                    <span>
                      <strong>{t.contact.emailLabel} :</strong> {cotheraConfig.email}
                    </span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="ct-inquiry-panel">
              <div className="ct-inquiry-head">
                <h3 className="ct-h3 ct-h3-dark">{t.contact.formHeading}</h3>
                <p className="ct-inquiry-sub">{t.contact.formSub}</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="ct-footer">
        <div className="ct-footer-inner">
          <div className="ct-footer-brand-block">
            <a href="#top" className="ct-brand-link" aria-label={t.brand.name}>
              <CotheraLogo markSize={28} />
            </a>
            <PronunciationChip />
          </div>

          <p className="ct-footer-tagline">
            {t.footer.tagline} · {t.footer.location}
          </p>

          <nav className="ct-footer-links" aria-label={t.a11y.footerNavLabel}>
            <Link href="/privacy" className="ct-footer-link">
              {t.footer.legalLinks.privacy}
            </Link>
            <Link href="/terms" className="ct-footer-link">
              {t.footer.legalLinks.terms}
            </Link>
            <Link href="/legal-notice" className="ct-footer-link">
              {t.footer.legalLinks.legalNotice}
            </Link>
            <Link href="/faq" className="ct-footer-link">
              {t.footer.legalLinks.faq}
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
