// @polsia:user-owned — Cothéra Studio Editorial Architecture
// Obsidian Harbour studio aesthetic: full-bleed atmospheric Cothon hero (no framed card),
// normal editorial scrolling with restrained architectural lens zoom on scroll & hover.
'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Mail,
  Menu,
  MessageCircle,
  Phone,
} from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';
import { ContactForm } from '@/components/custom/contact-form';
import { CotheraLogo } from '@/components/custom/cothera-logo';
import {
  ArchwayTransitionLayer,
  CafePaintingBackdrop,
  GalleryHallBackdrop,
  HeroCothonBackdrop,
  NightHarbourBackdrop,
  PaintingCanvasArt,
} from '@/components/custom/cothon-art';
import { CothonPreloader } from '@/components/custom/cothon-preloader';
import { CustomCursor } from '@/components/custom/custom-cursor';
import { DemoMiniApp } from '@/components/custom/demo-mini-app';
import { FaqAccordion } from '@/components/custom/faq-accordion';
import { LangSwitcher } from '@/components/custom/lang-switcher';
import { PronunciationChip } from '@/components/custom/pronunciation-chip';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useMotionProfile } from '@/hooks/use-motion-profile';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  cotheraConfig,
  hasValue,
} from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

gsap.registerPlugin(ScrollTrigger);

export function CotheraHome() {
  const { t } = useI18n();
  const motion = useMotionProfile();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [preloaderDone, setPreloaderDone] = React.useState(false);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const heroRef = React.useRef<HTMLElement | null>(null);
  const lenisRef = React.useRef<Lenis | null>(null);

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

  // Track Hero visibility so the floating WhatsApp bar stays hidden until Hero scrolls away.
  React.useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const updateVisibility = (visible: boolean) => {
      document.body.dataset.heroVisible = visible ? 'true' : 'false';
      window.dispatchEvent(new Event('cothera:hero-visibility'));
    };

    const rect = heroEl.getBoundingClientRect();
    updateVisibility(rect.bottom > 72);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          updateVisibility(entry.isIntersecting);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(heroEl);

    return () => {
      observer.disconnect();
      delete document.body.dataset.heroVisible;
    };
  }, []);

  // Smooth scrolling (Lenis) + subtle unpinned architectural zoom reveals & parallax.
  React.useEffect(() => {
    if (!motion.cinematic || !rootRef.current) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (x) => Math.min(1, 1.001 - 2 ** (-10 * x)),
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const tickerTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1) Restrained Hero backdrop zoom-depth on scroll (starts scaled to crop raw edge border cleanly)
      gsap.fromTo(
        '.ct-hero-visual .ct-scene-img, .ct-hero-visual .ct-scene-svg',
        { scale: 1.13 },
        {
          scale: 1.24,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero-anchor',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      );

      // 2) Architectural Gateway Lens: unpinned optical zoom into the Cothon archway
      gsap.fromTo(
        '.ct-lens-frame .ct-art-layer',
        { scale: 1.06 },
        {
          scale: 1.26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-lens-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      );

      // 3) Night Harbour zoom-out reveal
      gsap.fromTo(
        '.ct-night-harbour-art .ct-art-layer',
        { scale: 1.15 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#why',
            start: 'top bottom',
            end: 'center center',
            scrub: 0.9,
          },
        },
      );

      // 4) Clean editorial block reveals
      gsap.utils.toArray<HTMLElement>('.ct-reveal-block').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    }, rootRef);

    // Subtle pointer parallax on the Hero Cothon visual plane
    const parallaxLayers = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>('.ct-hero-visual .ct-art-layer[data-parallax]'),
    );
    const layerXSetters = parallaxLayers.map((el) =>
      gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }),
    );
    const layerYSetters = parallaxLayers.map((el) =>
      gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' }),
    );

    const onPointerMove = (event: PointerEvent) => {
      if (!motion.finePointer || event.pointerType !== 'mouse') return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      parallaxLayers.forEach((layer, idx) => {
        const depth = Number(layer.dataset.parallax || 0.2) * 20;
        layerXSetters[idx]?.(nx * depth);
        layerYSetters[idx]?.(ny * depth * 0.45);
      });
    };

    const onRootClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;

      if (href === '#top') {
        event.preventDefault();
        lenisRef.current?.scrollTo(0, { duration: 0.9 });
        return;
      }
      const targetEl = document.querySelector<HTMLElement>(href);
      if (targetEl && lenisRef.current) {
        event.preventDefault();
        lenisRef.current.scrollTo(targetEl, { offset: -68, duration: 0.95 });
      }
    };

    const rootNode = rootRef.current;
    rootNode.addEventListener('click', onRootClick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      rootNode.removeEventListener('click', onRootClick);
      window.removeEventListener('pointermove', onPointerMove);
      ctx.revert();
      gsap.ticker.remove(tickerTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [motion.cinematic, motion.finePointer]);

  const showPreloader = motion.cinematic && !preloaderDone;

  return (
    <div
      ref={rootRef}
      className="ct-page"
      id="top"
      data-motion={motion.cinematic ? 'cinematic' : 'flat'}
    >
      <CothonPreloader active={showPreloader} onComplete={() => setPreloaderDone(true)} />
      <CustomCursor enabled={motion.finePointer} />

      <a href="#main-content" className="ct-skip-link">
        {t.a11y.skipToContent}
      </a>

      <header className="ct-nav-shell">
        <nav className="ct-nav" aria-label={t.a11y.mainNavLabel}>
          <a href="#top" className="ct-brand-link" aria-label={t.brand.name}>
            <CotheraLogo markSize={26} />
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
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="ct-nav-whatsapp-secondary"
              >
                <MessageCircle size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>{t.nav.whatsappCta}</span>
              </a>
            ) : null}

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="ct-mobile-menu-btn">
                  <Menu size={19} aria-hidden="true" />
                  <span className="sr-only">{t.a11y.mainNavLabel}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" aria-describedby={undefined} className="ct-mobile-sheet">
                <SheetHeader>
                  <SheetTitle>
                    <CotheraLogo markSize={26} />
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
                      className="ct-btn-primary ct-mobile-wa-btn"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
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
        {/* Seamless Obsidian Harbour Hero — atmospheric dissolved backdrop, crisp left editorial typography */}
        <section ref={heroRef} id="hero-anchor" className="ct-hero" aria-label={t.brand.name}>
          <div className="ct-hero-inner">
            <div className="ct-hero-copy">
              <div className="ct-hero-meta-row">
                <p className="ct-kicker">
                  <span className="ct-kicker-dot" aria-hidden="true" />
                  <span>{t.hero.eyebrow}</span>
                </p>
                <PronunciationChip />
              </div>

              <h1 id="hero-title" className="ct-hero-title">
                {t.hero.h1}
              </h1>

              <p className="ct-hero-sub">{t.hero.sub}</p>

              <div className="ct-hero-actions">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="ct-btn-primary"
                  >
                    <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{t.whatsapp.heroCta}</span>
                  </a>
                ) : (
                  <a href="#contact" className="ct-btn-primary">
                    <span>{t.hero.contactFallbackCta}</span>
                    <ArrowDownRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}
                <a href="#demo" className="ct-hero-secondary-link">
                  <span>{t.hero.demoCta}</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>

              <p className="ct-hero-note">
                {motion.cinematic ? t.cinema.scrollCue : t.hero.harbourNote}
              </p>
            </div>

            <div className="ct-hero-visual" aria-hidden="true">
              <HeroCothonBackdrop />
            </div>
          </div>
        </section>

        {/* Dedicated Unpinned Architectural Lens Band (scroll zoom aperture into the Cothon) */}
        <section className="ct-lens-section" aria-hidden="true">
          <div className="ct-lens-frame">
            <ArchwayTransitionLayer />
            <div className="ct-container ct-lens-caption-wrap">
              <span className="ct-lens-label">{t.cinema.archLabel}</span>
            </div>
          </div>
        </section>

        {/* Section 01: Services — 3 Architectural Plates with interactive hover-zoom */}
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
                <span>{t.services.eyebrow}</span>
              </p>
              <h2 id="services-title" className="ct-h2">
                {t.services.heading}
              </h2>
              <p className="ct-section-intro">{t.services.intro}</p>
            </div>

            <div className="ct-services-grid">
              {t.services.items.map((service, idx) => (
                <article key={service.quai} className="ct-service-card ct-painting-card">
                  <div className="ct-painting-canvas" aria-hidden="true">
                    <PaintingCanvasArt variant={(idx % 3) as 0 | 1 | 2} />
                  </div>
                  <div className="ct-painting-content">
                    <div className="ct-service-top">
                      <span className="ct-index-tag">{service.quai}</span>
                      <span className="ct-index-num" aria-hidden="true">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="ct-h3">{service.title}</h3>
                    <p className="ct-card-copy">{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 02: Interactive Café QR-Menu Demo */}
        <section className="ct-section ct-section-demo" id="demo" aria-labelledby="demo-title">
          <CafePaintingBackdrop />
          <div className="ct-container ct-section-z ct-reveal-block">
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

        {/* Section 03: Method — 3 Harbour Steps */}
        <section className="ct-section" id="process" aria-labelledby="process-title">
          <div className="ct-container ct-reveal-block">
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

        {/* Section 04: Packages — Three Docks */}
        <section
          className="ct-section ct-section-slate"
          id="pricing"
          aria-labelledby="pricing-title"
        >
          <div className="ct-container ct-reveal-block">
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
                      <span className="ct-index-tag">{pkg.dock}</span>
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
                          <Check size={15} strokeWidth={2} aria-hidden="true" />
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

        {/* Section 05: Heritage & Ethos — Night Cothon + Pourquoi Cothéra ? */}
        <section className="ct-section ct-section-why" id="why" aria-labelledby="why-title">
          <div className="ct-night-banner">
            <NightHarbourBackdrop />
            <div className="ct-container ct-night-banner-inner">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.cinema.nightReturnEyebrow}</span>
              </p>
            </div>
          </div>

          <div className="ct-container ct-reveal-block ct-why-wrap">
            <div className="ct-why-panel">
              <div className="ct-why-header">
                <p className="ct-eyebrow">
                  <span className="ct-eyebrow-dot" aria-hidden="true" />
                  <span>{t.why.eyebrow}</span>
                </p>
                <h2 id="why-title" className="ct-h2">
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

        {/* Section 06: FAQ (6 concise items) */}
        <section className="ct-section" id="faq" aria-labelledby="faq-title">
          <div className="ct-container ct-faq-container ct-reveal-block">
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

        {/* Section 07: Contact — WhatsApp Primary, Phone, Email, Secondary Form */}
        <section
          className="ct-section ct-section-slate ct-section-contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="ct-container ct-contact-grid ct-reveal-block">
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
                      className="ct-btn-primary ct-contact-wa-btn"
                    >
                      <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                      <span>{t.whatsapp.contactCta}</span>
                    </a>
                  </div>
                ) : null}

                {telHref ? (
                  <a href={telHref} className="ct-contact-meta-link">
                    <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      <strong>{t.contact.phoneLabel} :</strong> {cotheraConfig.phone}
                    </span>
                  </a>
                ) : null}

                {mailtoHref ? (
                  <a href={mailtoHref} className="ct-contact-meta-link">
                    <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>
                      <strong>{t.contact.emailLabel} :</strong> {cotheraConfig.email}
                    </span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="ct-inquiry-panel">
              <div className="ct-inquiry-head">
                <h3 className="ct-h3">{t.contact.formHeading}</h3>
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
              <CotheraLogo markSize={24} />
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
