// @polsia:user-owned — Cothéra Studio Phase 2: "Descent into the Cothon" cinematic journey
// with Phase 1 flat layout preserved as reduced-motion and low-end-device fallback.
'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDownRight, Check, Mail, Menu, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';
import { ContactForm } from '@/components/custom/contact-form';
import { CotheraLogo } from '@/components/custom/cothera-logo';
import {
  ArchwayTransitionLayer,
  CafePaintingBackdrop,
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

type ActiveStage = 'hero' | 'arch' | 'gallery' | 'cafe';

export function CotheraHome() {
  const { t, dir } = useI18n();
  const motion = useMotionProfile();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [preloaderDone, setPreloaderDone] = React.useState(false);
  const [activeStage, setActiveStage] = React.useState<ActiveStage>('hero');

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const stageRef = React.useRef<HTMLElement | null>(null);
  const lenisRef = React.useRef<Lenis | null>(null);
  const descentTriggerRef = React.useRef<ScrollTrigger | null>(null);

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

  // Lenis + GSAP ScrollTrigger camera journey + parallax + magnetic buttons.
  React.useEffect(() => {
    if (!motion.cinematic || !rootRef.current || !stageRef.current) {
      setActiveStage('hero');
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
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
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      const rtlSign = dir === 'rtl' ? 1 : -1;

      const stageHero = '.ct-stage-hero';
      const stageArch = '.ct-stage-arch';
      const stageGallery = '.ct-stage-gallery';
      const stageCafe = '.ct-stage-cafe';
      const galleryRail = '.ct-gallery-rail';

      gsap.set(stageHero, { opacity: 1, scale: 1, transformOrigin: '50% 56%' });
      gsap.set(stageArch, { opacity: 0, scale: 0.86, transformOrigin: '50% 50%' });
      gsap.set(stageGallery, { opacity: 0, scale: 0.94, transformOrigin: '50% 50%' });
      gsap.set(stageCafe, { opacity: 0, scale: 0.88, transformOrigin: '50% 50%' });

      // Total pinned scroll length: <= 4.4 screen heights on mobile, ~5.2 on desktop.
      const scrollMultiplier = isDesktop ? 5.2 : 4.3;

      const master = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * scrollMultiplier)}`,
          pin: true,
          scrub: 1.05,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.2) setActiveStage('hero');
            else if (p < 0.36) setActiveStage('arch');
            else if (p < 0.72) setActiveStage('gallery');
            else setActiveStage('cafe');
          },
        },
      });

      descentTriggerRef.current = master.scrollTrigger ?? null;

      // Scene 1 -> Scene 2: Camera dives into the Cothon central island archway (scale 1 -> ~6.2)
      master
        .to(stageHero, { scale: isDesktop ? 6.2 : 4.2, opacity: 0, duration: 0.24 }, 0.04)
        .to(stageArch, { opacity: 1, scale: 1.15, duration: 0.14 }, 0.14)
        .to(stageArch, { scale: 5.5, opacity: 0, duration: 0.16 }, 0.26);

      // Scene 3: Gallery Hall (three framed paintings)
      master.to(stageGallery, { opacity: 1, scale: 1, duration: 0.12 }, 0.36);

      if (isDesktop) {
        master.to(
          galleryRail,
          { xPercent: rtlSign * 34, duration: 0.26, ease: 'power2.inOut' },
          0.44,
        );
      } else {
        master.to(galleryRail, { yPercent: -38, duration: 0.26, ease: 'power2.inOut' }, 0.44);
      }

      // Soften painted canvas inside gallery frames as viewer inspects services
      master.to('.ct-painting-canvas', { opacity: 0.28, duration: 0.12 }, 0.46);

      // Scene 3 -> Scene 4: Zoom into the café painting holding the live mini-demo
      master
        .to(stageGallery, { scale: 1.18, opacity: 0, duration: 0.12 }, 0.68)
        .to(stageCafe, { opacity: 1, scale: 1, duration: 0.16 }, 0.74);

      // Scene 5, 6, 7: Masked line/block reveals & Night harbour zoom-out
      gsap.utils.toArray<HTMLElement>('.ct-mask-line').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.ct-reveal-block').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      gsap.fromTo(
        '.ct-night-harbour-art',
        { scale: 1.2, opacity: 0.55 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#why',
            start: 'top bottom',
            end: 'center center',
            scrub: 1,
          },
        },
      );
    }, rootRef);

    // Layered mouse parallax on Scene 1 (pointer-fine desktop)
    const parallaxLayers = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>('.ct-art-layer[data-parallax]'),
    );
    const layerXSetters = parallaxLayers.map((el) =>
      gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' }),
    );
    const layerYSetters = parallaxLayers.map((el) =>
      gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' }),
    );

    const onPointerMove = (event: PointerEvent) => {
      if (!motion.finePointer || event.pointerType !== 'mouse') return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      parallaxLayers.forEach((layer, idx) => {
        const depth = Number(layer.dataset.parallax || 0.2) * 32;
        layerXSetters[idx]?.(nx * depth);
        layerYSetters[idx]?.(ny * depth * 0.6);
      });
    };

    // Magnetic buttons (desktop pointer-fine only)
    const magnetics = motion.finePointer
      ? Array.from(rootRef.current.querySelectorAll<HTMLElement>('.ct-magnetic'))
      : [];
    const magCleanups = magnetics.map((btn) => {
      const mx = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      const my = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
      const move = (event: PointerEvent) => {
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.14;
        mx(Math.max(-6, Math.min(6, dx)));
        my(Math.max(-6, Math.min(6, dy)));
      };
      const leave = () => {
        mx(0);
        my(0);
      };
      btn.addEventListener('pointermove', move);
      btn.addEventListener('pointerleave', leave);
      return () => {
        btn.removeEventListener('pointermove', move);
        btn.removeEventListener('pointerleave', leave);
      };
    });

    const onRootClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !descentTriggerRef.current) return;
      const st = descentTriggerRef.current;

      if (href === '#top') {
        event.preventDefault();
        lenisRef.current?.scrollTo(0, { duration: 1.1 });
        return;
      }
      if (href === '#services') {
        event.preventDefault();
        lenisRef.current?.scrollTo(st.start + (st.end - st.start) * 0.46, { duration: 1.1 });
        return;
      }
      if (href === '#demo') {
        event.preventDefault();
        lenisRef.current?.scrollTo(st.start + (st.end - st.start) * 0.94, { duration: 1.15 });
        return;
      }
      const targetEl = document.querySelector<HTMLElement>(href);
      if (targetEl && lenisRef.current) {
        event.preventDefault();
        lenisRef.current.scrollTo(targetEl, { offset: -72, duration: 1.1 });
      }
    };

    const rootNode = rootRef.current;
    rootNode.addEventListener('click', onRootClick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      rootNode.removeEventListener('click', onRootClick);
      window.removeEventListener('pointermove', onPointerMove);
      magCleanups.forEach((fn) => {
        fn();
      });
      descentTriggerRef.current = null;
      ctx.revert();
      gsap.ticker.remove(tickerTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [motion.cinematic, motion.finePointer, dir]);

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
      {motion.cinematic ? <div className="ct-grain-overlay" aria-hidden="true" /> : null}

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
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="ct-nav-whatsapp ct-magnetic"
              >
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
        {/* Pinned Cinematic Stage (Scenes 1 -> 4), stacks flat under reduced motion */}
        <section ref={stageRef} className="ct-descent-stage" aria-label={t.brand.name}>
          {/* Scene 1: Wide painterly view of the Cothon at dusk */}
          <div
            className="ct-stage-layer ct-stage-hero"
            data-active={activeStage === 'hero' ? 'true' : 'false'}
          >
            <HeroCothonBackdrop />
            <div className="ct-hero">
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
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="ct-btn-bronze ct-magnetic"
                    >
                      <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                      <span>{t.whatsapp.heroCta}</span>
                    </a>
                  ) : (
                    <a href="#contact" className="ct-btn-bronze ct-magnetic">
                      <span>{t.hero.contactFallbackCta}</span>
                      <ArrowDownRight size={18} strokeWidth={2} aria-hidden="true" />
                    </a>
                  )}
                  <a href="#demo" className="ct-btn-outline ct-magnetic">
                    <span>{t.hero.demoCta}</span>
                  </a>
                </div>

                <p className="ct-hero-note">
                  {motion.cinematic ? t.cinema.scrollCue : t.hero.harbourNote}
                </p>
              </div>
            </div>
          </div>

          {/* Scene 2: Zoom through the Cothon central island archway */}
          {motion.cinematic ? (
            <div
              className="ct-stage-layer ct-stage-arch"
              data-active={activeStage === 'arch' ? 'true' : 'false'}
              aria-hidden="true"
            >
              <ArchwayTransitionLayer />
              <div className="ct-arch-caption">
                <span className="ct-quai-tag">{t.cinema.archLabel}</span>
              </div>
            </div>
          ) : null}

          {/* Scene 3: The Gallery — 3 framed service paintings inside the dark hall */}
          <section
            className="ct-stage-layer ct-stage-gallery"
            id="services"
            data-active={activeStage === 'gallery' ? 'true' : 'false'}
            aria-labelledby="services-title"
          >
            <div className="ct-container ct-gallery-wrap">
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

              <div className="ct-gallery-viewport">
                <div className="ct-gallery-rail ct-services-grid">
                  {t.services.items.map((service, idx) => (
                    <article key={service.quai} className="ct-service-card ct-painting-card">
                      <div className="ct-painting-canvas" aria-hidden="true">
                        <PaintingCanvasArt variant={(idx % 3) as 0 | 1 | 2} />
                      </div>
                      <div className="ct-painting-content">
                        <span className="ct-quai-tag">{service.quai}</span>
                        <h3 className="ct-h3">{service.title}</h3>
                        <p className="ct-card-copy">{service.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Scene 4: Inside the Café Painting — Live Mini-Demo */}
          <section
            className="ct-stage-layer ct-stage-cafe"
            id="demo"
            data-active={activeStage === 'cafe' ? 'true' : 'false'}
            aria-labelledby="demo-title"
          >
            <CafePaintingBackdrop />
            <div className="ct-container ct-cafe-painting-frame">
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
        </section>

        {/* Scene 5: The Process — Harbour Path */}
        <section className="ct-section" id="process" aria-labelledby="process-title">
          <div className="ct-container ct-reveal-block">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.process.eyebrow}</span>
              </p>
              <div className="ct-mask-clip">
                <h2 id="process-title" className="ct-h2 ct-mask-line">
                  {t.process.heading}
                </h2>
              </div>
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

        {/* Scene 6: Packages as Three Docks */}
        <section className="ct-section" id="pricing" aria-labelledby="pricing-title">
          <div className="ct-container ct-reveal-block">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.pricing.eyebrow}</span>
              </p>
              <div className="ct-mask-clip">
                <h2 id="pricing-title" className="ct-h2 ct-mask-line">
                  {t.pricing.heading}
                </h2>
              </div>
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

        {/* Scene 7: The Way Out — Night Harbour + Pourquoi Cothéra ? */}
        <section className="ct-section ct-section-why" id="why" aria-labelledby="why-title">
          <NightHarbourBackdrop />
          <div className="ct-container ct-reveal-block ct-why-wrap">
            <p className="ct-eyebrow ct-night-kicker">
              <span className="ct-eyebrow-dot" aria-hidden="true" />
              <span>{t.cinema.nightReturnEyebrow}</span>
            </p>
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

        {/* FAQ (6 short Q&As) */}
        <section className="ct-section" id="faq" aria-labelledby="faq-title">
          <div className="ct-container ct-faq-container ct-reveal-block">
            <div className="ct-section-head">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-dot" aria-hidden="true" />
                <span>{t.faq.eyebrow}</span>
              </p>
              <div className="ct-mask-clip">
                <h2 id="faq-title" className="ct-h2 ct-mask-line">
                  {t.faq.heading}
                </h2>
              </div>
              <p className="ct-section-intro">{t.faq.intro}</p>
            </div>

            <FaqAccordion items={t.faq.items} />
          </div>
        </section>

        {/* Big Contact Block: WhatsApp first, Phone, Email, Secondary Form */}
        <section
          className="ct-section ct-section-contact"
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
                      className="ct-btn-bronze ct-contact-wa-btn ct-magnetic"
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
