// @polsia:user-owned — Painterly layered SVG/CSS scene artwork, swappable via cotheraConfig.sceneImages.
'use client';

import Image from 'next/image';
import { cotheraConfig, hasValue } from '@/lib/cothera-config';

export function HeroCothonBackdrop() {
  const hasCustomSky = hasValue(cotheraConfig.sceneImages.heroSky);
  const hasCustomHarbour = hasValue(cotheraConfig.sceneImages.heroHarbour);
  const hasCustomShips = hasValue(cotheraConfig.sceneImages.heroShips);

  return (
    <div className="ct-scene-art ct-hero-art" aria-hidden="true">
      <div className="ct-mosaic-pattern" />

      {/* Layer 1: Dusk Sky & Distant Horizon */}
      <div className="ct-art-layer ct-layer-sky" data-parallax="0.18">
        {hasCustomSky ? (
          <Image
            src={cotheraConfig.sceneImages.heroSky}
            alt=""
            fill
            priority
            sizes="100vw"
            className="ct-scene-img"
          />
        ) : (
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="ct-scene-svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="ct-dusk-glow" cx="50%" cy="54%" r="55%">
                <stop offset="0%" stopColor="#A87B4F" stopOpacity="0.42" />
                <stop offset="48%" stopColor="#5E2750" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0E1A2B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ct-sky-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#09121F" />
                <stop offset="62%" stopColor="#0E1A2B" />
                <stop offset="100%" stopColor="#1B283C" />
              </linearGradient>
            </defs>
            <rect width="1440" height="900" fill="url(#ct-sky-grad)" />
            <rect width="1440" height="900" fill="url(#ct-dusk-glow)" />
            {/* Distant hills of Byrsa */}
            <path
              d="M0 540 Q260 470 540 520 T1080 500 T1440 535 L1440 900 L0 900 Z"
              fill="#111E31"
              opacity="0.72"
            />
          </svg>
        )}
      </div>

      {/* Layer 2: Circular Cothon Basin, Outer Colonnade & Central Admiralty Island */}
      <div className="ct-art-layer ct-layer-harbour" data-parallax="0.34">
        {hasCustomHarbour ? (
          <Image
            src={cotheraConfig.sceneImages.heroHarbour}
            alt=""
            fill
            priority
            sizes="100vw"
            className="ct-scene-img"
          />
        ) : (
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="ct-scene-svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ct-water-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#172840" />
                <stop offset="100%" stopColor="#0B1523" />
              </linearGradient>
              <linearGradient id="ct-bronze-stone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#C99D6B" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#6D4B2B" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            {/* Water basin */}
            <rect y="510" width="1440" height="390" fill="url(#ct-water-grad)" />
            {/* Circular harbour quay rings */}
            <ellipse
              cx="720"
              cy="640"
              rx="610"
              ry="175"
              fill="none"
              stroke="#A87B4F"
              strokeOpacity="0.28"
              strokeWidth="2.5"
            />
            <ellipse
              cx="720"
              cy="640"
              rx="470"
              ry="130"
              fill="none"
              stroke="#E8DFCB"
              strokeOpacity="0.14"
              strokeWidth="1.2"
              strokeDasharray="10 14"
            />
            {/* Central island & colonnade focal archway */}
            <path
              d="M520 555 Q720 490 920 555 L955 615 L485 615 Z"
              fill="#18273C"
              stroke="url(#ct-bronze-stone)"
              strokeWidth="1.5"
            />
            {/* Punic arched entrance at the focal center */}
            <path
              d="M668 615 L668 548 A52 52 0 0 1 772 548 L772 615 Z"
              fill="#09111D"
              stroke="#C99D6B"
              strokeWidth="2"
              strokeOpacity="0.7"
            />
            {/* Warm bronze archway glow */}
            <ellipse cx="720" cy="560" rx="34" ry="44" fill="#A87B4F" opacity="0.22" />
            {/* Lantern dots along the island */}
            <circle cx="585" cy="575" r="4" fill="#E8DFCB" className="ct-lantern-dot" />
            <circle
              cx="645"
              cy="565"
              r="4.5"
              fill="#CFA274"
              className="ct-lantern-dot ct-lantern-delay-1"
            />
            <circle
              cx="795"
              cy="565"
              r="4.5"
              fill="#CFA274"
              className="ct-lantern-dot ct-lantern-delay-2"
            />
            <circle cx="855" cy="575" r="4" fill="#E8DFCB" className="ct-lantern-dot" />
          </svg>
        )}
      </div>

      {/* Layer 3: Drifting Harbour Vessels & Water Reflections */}
      <div className="ct-art-layer ct-layer-ships" data-parallax="0.52">
        {hasCustomShips ? (
          <Image
            src={cotheraConfig.sceneImages.heroShips}
            alt=""
            fill
            priority
            sizes="100vw"
            className="ct-scene-img"
          />
        ) : (
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="ct-scene-svg"
            aria-hidden="true"
          >
            {/* Vessel 1 (left-to-center) */}
            <g className="ct-ship-drift-a" opacity="0.88">
              <path
                d="M235 675 Q290 692 348 675 L334 692 L248 692 Z"
                fill="#0B1422"
                stroke="#A87B4F"
                strokeWidth="1.2"
              />
              <path d="M292 675 L292 622 L330 662 Z" fill="#A87B4F" fillOpacity="0.42" />
              <circle cx="292" cy="645" r="3" fill="#E8DFCB" className="ct-lantern-dot" />
            </g>
            {/* Vessel 2 (right-to-center) */}
            <g className="ct-ship-drift-b" opacity="0.78">
              <path
                d="M1070 650 Q1115 664 1160 650 L1148 665 L1082 665 Z"
                fill="#0B1422"
                stroke="#A87B4F"
                strokeWidth="1.2"
              />
              <path d="M1115 650 L1115 606 L1085 640 Z" fill="#5E2750" fillOpacity="0.55" />
              <circle
                cx="1115"
                cy="628"
                r="2.8"
                fill="#CFA274"
                className="ct-lantern-dot ct-lantern-delay-1"
              />
            </g>
            {/* Foreground harbour parapet framing */}
            <path
              d="M0 805 Q360 765 720 792 T1440 778 L1440 900 L0 900 Z"
              fill="#09111D"
              opacity="0.85"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

export function ArchwayTransitionLayer() {
  const hasCustom = hasValue(cotheraConfig.sceneImages.archway);

  return (
    <div className="ct-arch-overlay" aria-hidden="true">
      {hasCustom ? (
        <Image
          src={cotheraConfig.sceneImages.archway}
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="ct-scene-img"
        />
      ) : (
        <svg
          viewBox="0 0 1200 900"
          preserveAspectRatio="xMidYMid slice"
          className="ct-scene-svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ct-arch-vignette" cx="50%" cy="50%" r="55%">
              <stop offset="28%" stopColor="#0E1A2B" stopOpacity="0" />
              <stop offset="68%" stopColor="#0B1422" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#070E18" stopOpacity="0.96" />
            </radialGradient>
          </defs>
          <rect width="1200" height="900" fill="url(#ct-arch-vignette)" />
          <path
            d="M0 0 H1200 V900 H0 Z M430 900 V430 A170 170 0 0 1 770 430 V900 Z"
            fill="#0A1320"
            fillRule="evenodd"
            opacity="0.92"
          />
          <path
            d="M430 900 V430 A170 170 0 0 1 770 430 V900"
            fill="none"
            stroke="#A87B4F"
            strokeWidth="3"
            strokeOpacity="0.65"
          />
        </svg>
      )}
    </div>
  );
}

export function PaintingCanvasArt({ variant }: { variant: 0 | 1 | 2 }) {
  const palettes = [
    { glow: '#A87B4F', accent: '#5E2750', arc: 'M20 190 Q160 110 300 185' },
    { glow: '#5E2750', accent: '#CFA274', arc: 'M30 165 Q160 75 290 165' },
    { glow: '#CFA274', accent: '#A87B4F', arc: 'M15 175 Q155 120 305 170' },
  ] as const;
  const p = palettes[variant];

  return (
    <svg
      viewBox="0 0 320 220"
      preserveAspectRatio="xMidYMid slice"
      className="ct-painting-svg"
      aria-hidden="true"
    >
      <rect width="320" height="220" fill="#101D30" />
      <circle cx="160" cy="108" r="78" fill={p.glow} fillOpacity="0.22" />
      <circle
        cx="160"
        cy="108"
        r="46"
        fill="none"
        stroke={p.accent}
        strokeOpacity="0.5"
        strokeWidth="1.6"
      />
      <path d={p.arc} fill="none" stroke="#E8DFCB" strokeOpacity="0.32" strokeWidth="1.4" />
      <path d="M0 165 Q160 140 320 168 L320 220 L0 220 Z" fill="#0B1523" fillOpacity="0.85" />
    </svg>
  );
}

export function CafePaintingBackdrop() {
  const hasCustom = hasValue(cotheraConfig.sceneImages.cafePainting);

  return (
    <div className="ct-cafe-art" aria-hidden="true">
      {hasCustom ? (
        <Image
          src={cotheraConfig.sceneImages.cafePainting}
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="ct-scene-img"
        />
      ) : (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="ct-scene-svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ct-cafe-lamp" cx="50%" cy="22%" r="58%">
              <stop offset="0%" stopColor="#CFA274" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#5E2750" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0E1A2B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#ct-cafe-lamp)" />
          {/* Painted café stone arch framing the workshop */}
          <path
            d="M110 900 V340 A610 340 0 0 1 1330 340 V900"
            fill="none"
            stroke="#A87B4F"
            strokeOpacity="0.32"
            strokeWidth="2.2"
          />
          <line
            x1="420"
            y1="0"
            x2="420"
            y2="115"
            stroke="#A87B4F"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <circle
            cx="420"
            cy="126"
            r="10"
            fill="#CFA274"
            fillOpacity="0.6"
            className="ct-lantern-dot"
          />
          <line
            x1="1020"
            y1="0"
            x2="1020"
            y2="95"
            stroke="#A87B4F"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <circle
            cx="1020"
            cy="106"
            r="10"
            fill="#CFA274"
            fillOpacity="0.6"
            className="ct-lantern-dot ct-lantern-delay-1"
          />
        </svg>
      )}
    </div>
  );
}

export function NightHarbourBackdrop() {
  const hasCustom = hasValue(cotheraConfig.sceneImages.harbourNight);

  return (
    <div className="ct-night-harbour-art" aria-hidden="true">
      {hasCustom ? (
        <Image
          src={cotheraConfig.sceneImages.harbourNight}
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="ct-scene-img"
        />
      ) : (
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
          className="ct-scene-svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ct-night-moon" cx="50%" cy="28%" r="48%">
              <stop offset="0%" stopColor="#E8DFCB" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#5E2750" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0E1A2B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="600" fill="url(#ct-night-moon)" />
          <ellipse
            cx="720"
            cy="420"
            rx="540"
            ry="120"
            fill="none"
            stroke="#A87B4F"
            strokeOpacity="0.26"
            strokeWidth="2"
          />
          <circle cx="380" cy="360" r="4" fill="#CFA274" className="ct-lantern-dot" />
          <circle
            cx="560"
            cy="335"
            r="4"
            fill="#E8DFCB"
            className="ct-lantern-dot ct-lantern-delay-1"
          />
          <circle
            cx="880"
            cy="335"
            r="4"
            fill="#E8DFCB"
            className="ct-lantern-dot ct-lantern-delay-2"
          />
          <circle cx="1060" cy="360" r="4" fill="#CFA274" className="ct-lantern-dot" />
        </svg>
      )}
    </div>
  );
}
