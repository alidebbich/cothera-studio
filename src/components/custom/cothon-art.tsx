// @polsia:user-owned — Raster-first scene system (/assets/scenes/*) with authentic Carthage Cothon SVG fallbacks.
// Uses Direction A palette ONLY: --sea-deep #08201F, --sand #F3E7CF, --copper #D98B4E, --sun #F2B544.
'use client';

import Image from 'next/image';
import * as React from 'react';
import { cotheraConfig, hasValue } from '@/lib/cothera-config';

function SceneImageLayer({
  src,
  priority = false,
  fallback,
}: {
  src: string;
  priority?: boolean;
  fallback: React.ReactNode;
}) {
  const [failed, setFailed] = React.useState(false);

  if (!hasValue(src) || failed) {
    return <>{fallback}</>;
  }

  return (
    <Image
      src={src}
      alt=""
      fill
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      sizes="(max-width: 768px) 100vw, 55vw"
      unoptimized
      className="ct-scene-img"
      onError={() => setFailed(true)}
    />
  );
}

export function HeroCothonBackdrop() {
  return (
    <div className="ct-scene-art ct-hero-art" aria-hidden="true">
      <div className="ct-art-layer ct-layer-harbour" data-parallax="0.24">
        <SceneImageLayer
          src={cotheraConfig.sceneImages.heroHarbour}
          priority
          fallback={
            <svg
              viewBox="0 0 900 1040"
              preserveAspectRatio="xMidYMid slice"
              className="ct-scene-svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ct-dusk-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#08201F" />
                  <stop offset="48%" stopColor="#1B3C36" />
                  <stop offset="78%" stopColor="#D98B4E" />
                  <stop offset="100%" stopColor="#F2B544" />
                </linearGradient>
                <radialGradient id="ct-low-sun" cx="50%" cy="41%" r="36%">
                  <stop offset="0%" stopColor="#F3E7CF" stopOpacity="0.95" />
                  <stop offset="32%" stopColor="#F2B544" stopOpacity="0.72" />
                  <stop offset="70%" stopColor="#D98B4E" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#08201F" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ct-basin-water" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#103835" />
                  <stop offset="100%" stopColor="#08201F" />
                </linearGradient>
              </defs>

              {/* Warm Dusk Sky & Low Mediterranean Sun */}
              <rect width="900" height="520" fill="url(#ct-dusk-sky)" />
              <rect width="900" height="620" fill="url(#ct-low-sun)" />
              <circle cx="450" cy="405" r="78" fill="#F2B544" opacity="0.88" />
              <circle cx="450" cy="405" r="56" fill="#F3E7CF" opacity="0.7" />

              {/* Distant Carthage Hills */}
              <path
                d="M0 440 Q210 385 450 422 T900 410 L900 540 L0 540 Z"
                fill="#0D2927"
                opacity="0.85"
              />

              {/* Circular Cothon Basin Water */}
              <rect y="490" width="900" height="550" fill="url(#ct-basin-water)" />
              <ellipse cx="450" cy="690" rx="390" ry="185" fill="#0B2928" />

              {/* Outer Circular Stone Quay Walls & Radial Colonnade Ship-Sheds */}
              <path
                d="M60 680 A390 185 0 0 1 840 680 L840 730 A390 185 0 0 0 60 730 Z"
                fill="#183633"
                stroke="#D98B4E"
                strokeWidth="2"
                strokeOpacity="0.6"
              />
              <ellipse
                cx="450"
                cy="690"
                rx="368"
                ry="168"
                fill="none"
                stroke="#F3E7CF"
                strokeOpacity="0.32"
                strokeWidth="2"
                strokeDasharray="16 14"
              />

              {/* Central Admiralty Island with Slipways & Pavilion */}
              <ellipse
                cx="450"
                cy="648"
                rx="132"
                ry="62"
                fill="#1D3E3A"
                stroke="#D98B4E"
                strokeWidth="2"
              />
              {/* Admiral's Pavilion & Lit Entrance Arch */}
              <rect x="386" y="548" width="128" height="72" rx="4" fill="#F3E7CF" opacity="0.88" />
              <path d="M366 552 L450 510 L534 552 Z" fill="#D98B4E" />
              <path d="M424 620 L424 574 A26 26 0 0 1 476 574 L476 620 Z" fill="#F2B544" />
              {/* Colonnade pillars */}
              <line x1="400" y1="556" x2="400" y2="620" stroke="#08201F" strokeWidth="4" />
              <line x1="500" y1="556" x2="500" y2="620" stroke="#08201F" strokeWidth="4" />

              {/* Sun reflection on circular basin */}
              <ellipse cx="450" cy="760" rx="52" ry="18" fill="#F2B544" opacity="0.36" />
              <ellipse cx="450" cy="805" rx="34" ry="10" fill="#D98B4E" opacity="0.28" />

              {/* Carthaginian Ships & Sails */}
              <g className="ct-ship-drift-a">
                <path
                  d="M170 725 Q235 748 302 722 L286 746 L186 746 Z"
                  fill="#08201F"
                  stroke="#D98B4E"
                  strokeWidth="1.6"
                />
                <path d="M236 725 L236 636 L290 704 Z" fill="#F3E7CF" fillOpacity="0.85" />
                <path d="M232 720 L232 652 L192 706 Z" fill="#D98B4E" fillOpacity="0.7" />
              </g>
              <g className="ct-ship-drift-b">
                <path
                  d="M612 752 Q668 770 724 748 L710 770 L626 770 Z"
                  fill="#08201F"
                  stroke="#D98B4E"
                  strokeWidth="1.6"
                />
                <path d="M668 752 L668 672 L620 732 Z" fill="#F3E7CF" fillOpacity="0.82" />
              </g>

              {/* Foreground Quay Wall */}
              <path d="M0 890 Q450 845 900 890 L900 1040 L0 1040 Z" fill="#08201F" />
              <circle cx="160" cy="872" r="5" fill="#F2B544" className="ct-lantern-dot" />
              <circle
                cx="740"
                cy="872"
                r="5"
                fill="#F2B544"
                className="ct-lantern-dot ct-lantern-delay-1"
              />
            </svg>
          }
        />
      </div>
    </div>
  );
}

export function ArchwayTransitionLayer() {
  return (
    <div className="ct-arch-overlay" aria-hidden="true">
      <div className="ct-art-layer ct-lens-layer">
        <SceneImageLayer
          src={cotheraConfig.sceneImages.archway}
          fallback={
            <svg
              viewBox="0 0 1200 900"
              preserveAspectRatio="xMidYMid slice"
              className="ct-scene-svg"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="ct-lit-gateway" cx="50%" cy="54%" r="48%">
                  <stop offset="0%" stopColor="#F3E7CF" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#F2B544" stopOpacity="0.75" />
                  <stop offset="72%" stopColor="#D98B4E" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#08201F" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1200" height="900" fill="#08201F" />
              <rect width="1200" height="900" fill="url(#ct-lit-gateway)" />
              {/* Carved stone arch framing the warm glowing gateway */}
              <path
                d="M0 0 H1200 V900 H0 Z M410 900 V435 A190 190 0 0 1 790 435 V900 Z"
                fill="#08201F"
                fillRule="evenodd"
                opacity="0.92"
              />
              <path
                d="M410 900 V435 A190 190 0 0 1 790 435 V900"
                fill="none"
                stroke="#F2B544"
                strokeWidth="4"
                strokeOpacity="0.75"
              />
            </svg>
          }
        />
      </div>
    </div>
  );
}

export function GalleryHallBackdrop() {
  return (
    <div className="ct-gallery-art" aria-hidden="true">
      <SceneImageLayer
        src={cotheraConfig.sceneImages.galleryHall}
        fallback={
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="ct-scene-svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="ct-hall-glow" cx="50%" cy="32%" r="60%">
                <stop offset="0%" stopColor="#D98B4E" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#08201F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1440" height="900" fill="#08201F" />
            <rect width="1440" height="900" fill="url(#ct-hall-glow)" />
          </svg>
        }
      />
    </div>
  );
}

export function PaintingCanvasArt({ variant }: { variant: 0 | 1 | 2 }) {
  const palettes = [
    { glow: '#F2B544', accent: '#D98B4E', arc: 'M20 190 Q160 110 300 185' },
    { glow: '#D98B4E', accent: '#F3E7CF', arc: 'M30 165 Q160 75 290 165' },
    { glow: '#F3E7CF', accent: '#F2B544', arc: 'M15 175 Q155 120 305 170' },
  ] as const;
  const p = palettes[variant];

  return (
    <svg
      viewBox="0 0 320 220"
      preserveAspectRatio="xMidYMid slice"
      className="ct-painting-svg"
      aria-hidden="true"
    >
      <rect width="320" height="220" fill="#08201F" />
      <circle cx="160" cy="108" r="78" fill={p.glow} fillOpacity="0.2" />
      <circle
        cx="160"
        cy="108"
        r="46"
        fill="none"
        stroke={p.accent}
        strokeOpacity="0.52"
        strokeWidth="1.6"
      />
      <path d={p.arc} fill="none" stroke="#F3E7CF" strokeOpacity="0.32" strokeWidth="1.4" />
      <path d="M0 165 Q160 140 320 168 L320 220 L0 220 Z" fill="#051716" fillOpacity="0.85" />
    </svg>
  );
}

export function CafePaintingBackdrop() {
  return (
    <div className="ct-cafe-art" aria-hidden="true">
      <SceneImageLayer
        src={cotheraConfig.sceneImages.cafePainting}
        fallback={
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="ct-scene-svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ct-cafe-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#08201F" />
                <stop offset="100%" stopColor="#0E2E2B" />
              </linearGradient>
              <radialGradient id="ct-cafe-lamp" cx="50%" cy="22%" r="58%">
                <stop offset="0%" stopColor="#F2B544" stopOpacity="0.34" />
                <stop offset="48%" stopColor="#D98B4E" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#08201F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1440" height="900" fill="url(#ct-cafe-wall)" />
            <rect width="1440" height="900" fill="url(#ct-cafe-lamp)" />
            {/* Limestone Mediterranean arch & copper pendant lamps */}
            <path
              d="M90 900 V320 A630 320 0 0 1 1350 320 V900"
              fill="none"
              stroke="#D98B4E"
              strokeOpacity="0.45"
              strokeWidth="3"
            />
            <path
              d="M140 900 V340 A580 290 0 0 1 1300 340 V900"
              fill="none"
              stroke="#F3E7CF"
              strokeOpacity="0.16"
              strokeWidth="1.5"
            />
            <line
              x1="340"
              y1="0"
              x2="340"
              y2="145"
              stroke="#D98B4E"
              strokeOpacity="0.6"
              strokeWidth="2"
            />
            <path d="M318 145 L362 145 L350 170 L330 170 Z" fill="#D98B4E" opacity="0.85" />
            <circle
              cx="340"
              cy="176"
              r="14"
              fill="#F2B544"
              opacity="0.45"
              className="ct-lantern-dot"
            />
            <line
              x1="1100"
              y1="0"
              x2="1100"
              y2="125"
              stroke="#D98B4E"
              strokeOpacity="0.6"
              strokeWidth="2"
            />
            <path d="M1078 125 L1122 125 L1110 150 L1090 150 Z" fill="#D98B4E" opacity="0.85" />
            <circle
              cx="1100"
              cy="156"
              r="14"
              fill="#F2B544"
              opacity="0.45"
              className="ct-lantern-dot ct-lantern-delay-1"
            />
            <rect y="770" width="1440" height="130" fill="#061817" opacity="0.72" />
          </svg>
        }
      />
    </div>
  );
}

export function NightHarbourBackdrop() {
  return (
    <div className="ct-night-harbour-art" aria-hidden="true">
      <div className="ct-art-layer ct-night-layer">
        <SceneImageLayer
          src={cotheraConfig.sceneImages.harbourNight}
          fallback={
            <svg
              viewBox="0 0 1440 600"
              preserveAspectRatio="xMidYMid slice"
              className="ct-scene-svg"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="ct-night-moon" cx="50%" cy="28%" r="48%">
                  <stop offset="0%" stopColor="#F3E7CF" stopOpacity="0.18" />
                  <stop offset="55%" stopColor="#D98B4E" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#08201F" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1440" height="600" fill="#08201F" />
              <rect width="1440" height="600" fill="url(#ct-night-moon)" />
              <ellipse
                cx="720"
                cy="420"
                rx="540"
                ry="120"
                fill="none"
                stroke="#D98B4E"
                strokeOpacity="0.3"
                strokeWidth="2"
              />
              <circle cx="380" cy="360" r="4" fill="#F2B544" className="ct-lantern-dot" />
              <circle
                cx="560"
                cy="335"
                r="4"
                fill="#F3E7CF"
                className="ct-lantern-dot ct-lantern-delay-1"
              />
              <circle
                cx="880"
                cy="335"
                r="4"
                fill="#F3E7CF"
                className="ct-lantern-dot ct-lantern-delay-2"
              />
              <circle cx="1060" cy="360" r="4" fill="#F2B544" className="ct-lantern-dot" />
            </svg>
          }
        />
      </div>
    </div>
  );
}
