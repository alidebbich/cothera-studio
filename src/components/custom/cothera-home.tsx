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
  CarthageCompassOrnament,
  CothonPortalStatement,
  HeroCothonBackdrop,
  NightHarbourBackdrop,
  SectionTransition,
} from '@/components/custom/cothon-art';
import { CothonFieldCanvas } from '@/components/custom/cothon-field-canvas';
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
  safePublicHref,
} from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

gsap.registerPlugin(ScrollTrigger);

const PRELOADER_SESSION_KEY = 'cothera:intro-seen';

export function CotheraHome() {
  const { t, dir } = useI18n();
  const motion = useMotionProfile();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [introChecked, setIntroChecked] = React.useState(false);
  const [preloaderDone, setPreloaderDone] = React.useState(false);

  React.useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) {
      setPreloaderDone(true);
    }
    setIntroChecked(true);
  }, []);

  const handlePreloaderComplete = React.useCallback(() => {
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in private browsing or restricted contexts.
    }
    setPreloaderDone(true);
  }, []);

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
      lerp: 0.08,
      wheelMultiplier: 1.15,
      smoothWheel: true,
      syncTouch: false,
      autoResize: true,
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

    // Enhanced scroll responsiveness with optimized smoothWheel
    gsap.ticker.addEventListener('tick', () => {
      if (lenisRef.current) {
        lenisRef.current.update();
      }
    });

    const ctx = gsap.context(() => {
      const rtlSign = dir === 'rtl' ? -1 : 1;

      // Top viewport scroll depth progress hairline
      gsap.fromTo(
        '.ct-scroll-progress-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        },
      );

      // Hero subtle entrance stagger
      gsap.from('.ct-hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 1) Hero atmospheric harbour camera glide with 3D pitch
      gsap.fromTo(
        '.ct-hero-visual .ct-scene-img, .ct-hero-visual .ct-scene-svg',
        { scale: 1.13 },
        {
          scale: 1.32,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero-anchor',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        },
      );

      // 2) Closed-to-Open 3D Carthage Medallion Portal Statement Band
      const portalSpread = window.innerWidth < 768 ? 104 : 256;

      gsap.fromTo(
        '.ct-portal-half-start',
        { transformPerspective: 1200, x: rtlSign * 4, rotationY: 0, scale: 1.06, opacity: 1 },
        {
          transformPerspective: 1200,
          x: rtlSign * -portalSpread,
          rotationY: rtlSign * 38,
          scale: 0.92,
          opacity: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-portal-band',
            start: 'top 92%',
            end: 'center 52%',
            scrub: 0.55,
          },
        },
      );

      gsap.fromTo(
        '.ct-portal-half-end',
        { transformPerspective: 1200, x: rtlSign * -4, rotationY: 0, scale: 1.06, opacity: 1 },
        {
          transformPerspective: 1200,
          x: rtlSign * portalSpread,
          rotationY: rtlSign * -38,
          scale: 0.92,
          opacity: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-portal-band',
            start: 'top 92%',
            end: 'center 52%',
            scrub: 0.55,
          },
        },
      );

      gsap.fromTo(
        '.ct-portal-statement',
        { transformPerspective: 1100, rotationX: 16, scale: 0.72, opacity: 0 },
        {
          transformPerspective: 1100,
          rotationX: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-portal-band',
            start: 'top 80%',
            end: 'center 52%',
            scrub: 0.55,
          },
        },
      );

      gsap.fromTo(
        '.ct-portal-mosaic-ribbon',
        { x: rtlSign * -42 },
        {
          x: rtlSign * 42,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-portal-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.ct-compass-seal').forEach((seal) => {
        gsap.fromTo(
          seal,
          { rotation: 0 },
          {
            rotation: rtlSign * 180,
            ease: 'none',
            scrollTrigger: {
              trigger: seal,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          },
        );
      });

      gsap.fromTo(
        '.ct-portal-ghost',
        { y: 38 },
        {
          y: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-portal-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      );

      // 3) Architectural Cothon Gateway Lens: noticeable unpinned scroll zoom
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

      // 4) 3D Phone Mockup showcase orbit inside light Demo section
      gsap.fromTo(
        '.ct-phone-orbit',
        { transformPerspective: 1200, rotateY: rtlSign * -18, rotateX: 9, y: 24 },
        {
          transformPerspective: 1200,
          rotateY: 0,
          rotateX: 0,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#demo .ct-demo-stage',
            start: 'top 92%',
            end: 'center 52%',
            scrub: 0.65,
          },
        },
      );

      // 5) Harbour process path line & 3D step reveal
      gsap.fromTo(
        '.ct-process-track-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#process .ct-process-grid',
            start: 'top 84%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        },
      );

      gsap.fromTo(
        '.ct-process-step',
        { transformPerspective: 1000, rotateX: 12, y: 26, opacity: 0 },
        {
          transformPerspective: 1000,
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#process .ct-process-grid',
            start: 'top 86%',
            once: true,
          },
        },
      );

      // 6) Night Harbour zoom-out reveal
      gsap.fromTo(
        '.ct-night-harbour-art .ct-art-layer',
        { scale: 1.26 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ct-night-banner',
            start: 'top bottom',
            end: 'center center',
            scrub: 0.7,
          },
        },
      );

      // 7) 3D perspective section reveals
      gsap.utils.toArray<HTMLElement>('.ct-reveal-block').forEach((el) => {
        gsap.fromTo(
          el,
          { transformPerspective: 1200, rotateX: 5, y: 28, opacity: 0 },
          {
            transformPerspective: 1200,
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      // 8) Staggered 3D Harbour Crates entrance (clears transform so pointer 3D tilt takes over cleanly)
      gsap.fromTo(
        '.ct-crate-card',
        { transformPerspective: 1100, rotateX: 14, y: 28, opacity: 0 },
        {
          transformPerspective: 1100,
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.ct-crates-grid',
            start: 'top 86%',
            once: true,
          },
        },
      );
    }, rootRef);

    // Pointer 3D tilt + parallax on Hero Cothon visual stage
    const heroVisual = rootRef.current.querySelector<HTMLElement>('.ct-hero-visual');
    if (heroVisual) {
      gsap.set(heroVisual, { transformPerspective: 1200, transformStyle: 'preserve-3d' });
    }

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
      if (heroVisual) {
        gsap.to(heroVisual, {
          rotationX: -ny * 4.5,
          rotationY: nx * 5.5,
          duration: 0.65,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
      parallaxLayers.forEach((layer, idx) => {
        const depth = Number(layer.dataset.parallax || 0.2) * 26;
        layerXSetters[idx]?.(nx * depth);
        layerYSetters[idx]?.(ny * depth * 0.55);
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
      if (heroVisual) {
        gsap.killTweensOf(heroVisual);
        gsap.set(heroVisual, {
          clearProps: 'rotationX,rotationY,transformPerspective,transformStyle',
        });
      }
      gsap.ticker.remove(tickerTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [motion.cinematic, motion.finePointer, dir]);

  const showPreloader = introChecked && motion.cinematic && !preloaderDone;

  React.useEffect(() => {
    if (!showPreloader) return;
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in private browsing or restricted contexts.
    }
  }, [showPreloader]);

  return (
    <div
      ref={rootRef}
      className="ct-page"
      id="top"
      data-motion={motion.cinematic ? 'cinematic' : 'flat'}
    >
      <CothonPreloader active={showPreloader} onComplete={handlePreloaderComplete} />
      <CustomCursor enabled={motion.finePointer} />

      <div className="ct-scroll-progress" aria-hidden="true">
        <div className="ct-scroll-progress-bar" />
      </div>

      <svg className="ct-grain-overlay" aria-hidden="true" focusable="false">
        <filter id="ct-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#ct-film-grain)" />
      </svg>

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
                rel="noopener noreferrer"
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
              <SheetContent
                side={t.dir === 'rtl' ? 'left' : 'right'}
                aria-describedby={undefined}
                className="ct-mobile-sheet"
              >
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
                      rel="noopener noreferrer"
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
        {/* 1) Seamless Obsidian Harbour Hero with 3D Astrolabe Field */}
        <section ref={heroRef} id="hero-anchor" className="ct-hero" aria-label={t.brand.name}>
          <CothonFieldCanvas
            enabled={motion.cinematic}
            interactive={motion.finePointer}
            variant="hero"
          />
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
                    rel="noopener noreferrer"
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

              <div className="ct-hero-note-row ct-hero-stagger">
                <p className="ct-hero-note">
                  <span className="ct-beacon-dot" aria-hidden="true" />
                  <span>{motion.cinematic ? t.cinema.scrollCue : t.hero.harbourNote}</span>
                </p>
                <span className="ct-hero-coords" dir="ltr" aria-hidden="true">
                  36°50′N · 10°19′E
                </span>
              </div>
            </div>

            <div className="ct-hero-visual" aria-hidden="true">
              <HeroCothonBackdrop />
            </div>
          </div>
        </section>

        {/* Smooth Dark -> Light Threshold */}
        <SectionTransition direction="dark-to-light" tone="paper" />

        {/* 2) "What do you need?" Interactive Need Selector directly after Hero (Light) */}
        <NeedSelector />

        {/* Smooth Light -> Dark Threshold */}
        <SectionTransition direction="light-to-dark" tone="paper" />

        {/* 3D Scroll-Scrubbed Split-Ring Harbour Portal Statement */}
        <CothonPortalStatement
          ghost={t.cinema.portalGhost}
          lead={t.cinema.portalLead}
          accent={t.cinema.portalAccent}
          label={t.cinema.harbourFieldLabel}
          cinematic={motion.cinematic}
        />

        {/* Cothon Gateway Zoom Lens (Dark cinematic transition) */}
        <section className="ct-lens-section" aria-hidden="true">
          <div className="ct-lens-frame">
            <ArchwayTransitionLayer />
            <div className="ct-container ct-lens-caption-wrap">
              <span className="ct-lens-label">{t.cinema.archLabel}</span>
            </div>
          </div>
        </section>

        {/* 3) Services as 6 Sealed Harbour Crates (Dark gallery) */}
        <HarbourCrates />

        {/* Smooth Dark -> Light Threshold */}
        <SectionTransition direction="dark-to-light" tone="paper" />

        {/* 5) Proof Section: "Démos & concepts" (Light with dark phone mockup inside) */}
        <section
          className="ct-section ct-section-light ct-section-demo"
          id="demo"
          aria-labelledby="demo-title"
        >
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
                {cotheraConfig.extraDemos.map((item) => {
                  const safeItemUrl = safePublicHref(item.url);
                  return (
                    <article key={item.id} className="ct-extra-demo-card">
                      <span className="ct-index-tag">{item.badge}</span>
                      <h3 className="ct-h3">{item.title}</h3>
                      <p className="ct-card-copy">{item.summary}</p>
                      {safeItemUrl ? (
                        <a
                          href={safeItemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ct-hero-secondary-link ct-extra-demo-link"
                        >
                          <span>{t.demo.externalButton}</span>
                          <ExternalLink size={14} strokeWidth={1.8} aria-hidden="true" />
                        </a>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            ) : null}
          </div>
        </section>

        {/* 6) Comment on travaille (3 steps) (Light paper-2) */}
        <section
          className="ct-section ct-section-light ct-section-paper-2"
          id="process"
          aria-labelledby="process-title"
        >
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

            <div className="ct-process-track" aria-hidden="true">
              <div className="ct-process-track-fill" />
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

        {/* Tailored Quote Block (Light paper) */}
        <section className="ct-section ct-section-light" id="quote" aria-labelledby="quote-title">
          <div className="ct-container ct-reveal-block">
            <div className="ct-quote-panel">
              <div className="ct-quote-copy">
                <div className="ct-eyebrow-ornament-row">
                  <p className="ct-eyebrow">
                    <span className="ct-eyebrow-dot" aria-hidden="true" />
                    <span>{t.quote.eyebrow}</span>
                  </p>
                  <CarthageCompassOrnament />
                </div>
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
                    rel="noopener noreferrer"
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

        {/* Smooth Light -> Dark Threshold into Night Harbour Closing Scene */}
        <SectionTransition direction="light-to-dark" tone="paper" />

        {/* Night Harbour Closing Scene (Dark) */}
        <div className="ct-night-scene">
          <div className="ct-night-banner">
            <NightHarbourBackdrop />
            <div className="ct-container ct-night-banner-inner">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.cinema.nightReturnEyebrow}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Smooth Dark -> Light Threshold into Why Cothéra */}
        <SectionTransition direction="dark-to-light" tone="paper" />

        {/* 7) About / Why Cothéra — Cothon Harbour Metaphor (Light) */}
        <section
          className="ct-section ct-section-light ct-section-why"
          id="why"
          aria-labelledby="why-title"
        >
          <div className="ct-container ct-reveal-block ct-why-wrap">
            <div className="ct-why-panel">
              <div className="ct-why-header">
                <div className="ct-eyebrow-ornament-row">
                  <p className="ct-eyebrow">
                    <span className="ct-eyebrow-dot" aria-hidden="true" />
                    <span>{t.why.eyebrow}</span>
                  </p>
                  <CarthageCompassOrnament />
                </div>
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

        {/* 8) General Studio FAQ (Light paper-2) */}
        <section
          className="ct-section ct-section-light ct-section-paper-2"
          id="faq"
          aria-labelledby="faq-title"
        >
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

        {/* Contact — WhatsApp Primary + Phone, Email, Secondary Inquiry Form (Light paper) */}
        <section
          className="ct-section ct-section-light ct-section-contact"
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
                      rel="noopener noreferrer"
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

      {/* Smooth Light -> Dark Threshold into Dark Footer */}
      <SectionTransition direction="light-to-dark" tone="paper" />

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
