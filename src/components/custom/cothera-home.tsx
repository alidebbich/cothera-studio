// @polsia:user-owned — Cothéra Studio Home
// General digital studio positioning with Need Selector, 6 Harbour Crates,
// interactive vertical demo showcase, Lenis inertia smooth scrolling, and unpinned camera zoom.
'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ExternalLink,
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
  HeroCothonBackdrop,
  NightHarbourBackdrop,
} from '@/components/custom/cothon-art';
import { CothonPreloader } from '@/components/custom/cothon-preloader';
import { CustomCursor } from '@/components/custom/custom-cursor';
import { DemoMiniApp } from '@/components/custom/demo-mini-app';
import { FaqAccordion } from '@/components/custom/faq-accordion';
import { HarbourCrates } from '@/components/custom/harbour-crates';
import { LangSwitcher } from '@/components/custom/lang-switcher';
import { NeedSelector } from '@/components/custom/need-selector';
import { PronunciationChip } from '@/components/custom/pronunciation-chip';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useMotionProfile } from '@/hooks/use-motion-profile';
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  cotheraConfig,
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
  const quoteWaHref = buildWhatsAppHref(t.quote.whatsappPrefill);
  const telHref = buildTelHref();
  const mailtoHref = buildMailtoHref();

  const navLinks = [
    { href: '#services', label: t.nav.services },
    { href: '#demo', label: t.nav.demo },
    { href: '#process', label: t.nav.process },
    { href: '#quote', label: t.nav.quote },
    { href: '#why', label: t.nav.why },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ];

  // Track Hero visibility so the floating WhatsApp icon stays hidden until Hero scrolls out.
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

  // Silky Lenis inertia wheel scrolling + palpable GSAP scroll zoom & staggered reveals.
  React.useEffect(() => {
    if (!motion.cinematic || !rootRef.current) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const tickerTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Hero subtle entrance stagger
      gsap.from('.ct-hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 1) Hero atmospheric harbour camera glide
      gsap.fromTo(
        '.ct-hero-visual .ct-scene-img, .ct-hero-visual .ct-scene-svg',
        { scale: 1.13 },
        {
          scale: 1.3,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero-anchor',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        },
      );

      // 2) Architectural Cothon Gateway Lens: noticeable unpinned scroll zoom
      gsap.fromTo(
        '.ct-lens-frame .ct-art-layer',
        { scale: 1.02 },
        {
          scale: 1.45,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-lens-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );

      gsap.fromTo(
        '.ct-lens-caption-wrap',
        { y: 20, opacity: 0.7 },
        {
          y: -16,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-lens-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );

      // 3) Night Harbour zoom-out reveal
      gsap.fromTo(
        '.ct-night-harbour-art .ct-art-layer',
        { scale: 1.26 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#why',
            start: 'top bottom',
            end: 'center center',
            scrub: 0.7,
          },
        },
      );

      // 4) Section reveal choreography
      gsap.utils.toArray<HTMLElement>('.ct-reveal-block').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      // 5) Staggered Harbour Crates entrance
      gsap.fromTo(
        '.ct-crate-card',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ct-crates-grid',
            start: 'top 86%',
            once: true,
          },
        },
      );
    }, rootRef);

    // Pointer parallax on Hero Cothon visual layer
    const parallaxLayers = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>('.ct-hero-visual .ct-art-layer[data-parallax]'),
    );
    const layerXSetters = parallaxLayers.map((el) =>
      gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }),
    );
    const layerYSetters = parallaxLayers.map((el) =>
      gsap.quickTo(el, 'y', { duration: 0.75, ease: 'power3.out' }),
    );

    const onPointerMove = (event: PointerEvent) => {
      if (!motion.finePointer || event.pointerType !== 'mouse') return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      parallaxLayers.forEach((layer, idx) => {
        const depth = Number(layer.dataset.parallax || 0.2) * 24;
        layerXSetters[idx]?.(nx * depth);
        layerYSetters[idx]?.(ny * depth * 0.5);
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
        lenisRef.current?.scrollTo(0, { duration: 1.05 });
        return;
      }
      const targetEl = document.querySelector<HTMLElement>(href);
      if (targetEl && lenisRef.current) {
        event.preventDefault();
        lenisRef.current.scrollTo(targetEl, { offset: -64, duration: 1.1 });
      }
    };

    const rootNode = rootRef.current;
    rootNode.addEventListener('click', onRootClick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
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
        {/* 1) Seamless Obsidian Harbour Hero */}
        <section ref={heroRef} id="hero-anchor" className="ct-hero" aria-label={t.brand.name}>
          <div className="ct-hero-inner">
            <div className="ct-hero-copy">
              <div className="ct-hero-meta-row ct-hero-stagger">
                <p className="ct-kicker">
                  <span className="ct-kicker-dot" aria-hidden="true" />
                  <span>{t.hero.eyebrow}</span>
                </p>
                <PronunciationChip />
              </div>

              <h1 id="hero-title" className="ct-hero-title ct-hero-stagger">
                {t.hero.h1}
              </h1>

              <p className="ct-hero-sub ct-hero-stagger">{t.hero.sub}</p>

              <div className="ct-hero-actions ct-hero-stagger">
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
                <a href="#services" className="ct-hero-secondary-link">
                  <span>{t.hero.servicesCta}</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>

              <p className="ct-hero-note ct-hero-stagger">
                {motion.cinematic ? t.cinema.scrollCue : t.hero.harbourNote}
              </p>
            </div>

            <div className="ct-hero-visual" aria-hidden="true">
              <HeroCothonBackdrop />
            </div>
          </div>
        </section>

        {/* 2) "What do you need?" Interactive Need Selector directly after Hero */}
        <NeedSelector />

        {/* Cothon Gateway Zoom Lens (prominent unpinned scroll depth zoom) */}
        <section className="ct-lens-section" aria-hidden="true">
          <div className="ct-lens-frame">
            <ArchwayTransitionLayer />
            <div className="ct-container ct-lens-caption-wrap">
              <span className="ct-lens-label">{t.cinema.archLabel}</span>
            </div>
          </div>
        </section>

        {/* 3) Services as 6 Sealed Harbour Crates */}
        <HarbourCrates />

        {/* 5) Proof Section: "Démos & concepts" */}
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
              <p className="ct-section-intro">{t.demo.intro}</p>
            </div>

            <div className="ct-demo-badges-row">
              <span className="ct-index-tag">{t.demo.badgeLiveDemo}</span>
              <span className="ct-demo-example-badge">{t.demo.badgeVerticalExample}</span>
            </div>

            <DemoMiniApp />

            {cotheraConfig.extraDemos.length > 0 ? (
              <div className="ct-extra-demos-grid">
                {cotheraConfig.extraDemos.map((item) => (
                  <article key={item.id} className="ct-extra-demo-card">
                    <span className="ct-index-tag">{item.badge}</span>
                    <h3 className="ct-h3">{item.title}</h3>
                    <p className="ct-card-copy">{item.summary}</p>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="ct-hero-secondary-link ct-extra-demo-link"
                      >
                        <span>{t.demo.externalButton}</span>
                        <ExternalLink size={14} strokeWidth={1.8} aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* 6) Comment on travaille (3 steps) + Demander un devis */}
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

        {/* Tailored Quote Block (replaces the 3 café price cards) */}
        <section className="ct-section ct-section-slate" id="quote" aria-labelledby="quote-title">
          <div className="ct-container ct-reveal-block">
            <div className="ct-quote-panel">
              <div className="ct-quote-copy">
                <p className="ct-eyebrow">
                  <span className="ct-eyebrow-dot" aria-hidden="true" />
                  <span>{t.quote.eyebrow}</span>
                </p>
                <h2 id="quote-title" className="ct-h2">
                  {t.quote.heading}
                </h2>
                <p className="ct-section-intro">{t.quote.summary}</p>

                <ul className="ct-quote-points">
                  {t.quote.points.map((pt) => (
                    <li key={pt}>
                      <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ct-quote-actions-card">
                {quoteWaHref ? (
                  <a
                    href={quoteWaHref}
                    target="_blank"
                    rel="noreferrer"
                    className="ct-btn-primary ct-quote-wa-btn"
                  >
                    <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{t.quote.whatsappCta}</span>
                  </a>
                ) : null}
                <a href="#contact" className="ct-hero-secondary-link">
                  <span>{t.quote.formCta}</span>
                  <ArrowDownRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 7) About / Why Cothéra — Cothon Harbour Metaphor */}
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
                <p className="ct-why-studio">{t.why.locationLine}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 8) General Studio FAQ */}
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

        {/* Contact — WhatsApp Primary + Phone, Email, Secondary Inquiry Form */}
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
