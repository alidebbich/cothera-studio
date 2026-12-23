// @polsia:user-owned — Cothéra Studio's refresh-first harbor splash.
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CotheraEmblem } from '@/components/custom/cothera-logo';

interface CothonPreloaderProps {
  active: boolean;
  reducedMotion: boolean;
  onExitStart: () => void;
  onComplete: () => void;
}

export function CothonPreloader({
  active,
  reducedMotion,
  onExitStart,
  onComplete,
}: CothonPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const exitStarted = useRef(false);
  const completeCalled = useRef(false);

  const beginExit = useCallback(() => {
    if (exitStarted.current) return;
    exitStarted.current = true;
    setExiting(true);
    onExitStart();
  }, [onExitStart]);

  const complete = useCallback(() => {
    if (completeCalled.current) return;
    completeCalled.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!active) return;

    const minDisplayMs = 1300;
    let minimumDisplayElapsed = false;
    setProgress(0);

    const updateProgress = () => {
      if (exitStarted.current) return;

      const eagerImages = Array.from(document.images).filter((image) => image.loading !== 'lazy');
      const loadedImages = eagerImages.filter((image) => image.complete).length;
      const imageProgress = eagerImages.length ? loadedImages / eagerImages.length : 1;
      const documentProgress =
        document.readyState === 'complete'
          ? 1
          : document.readyState === 'interactive'
            ? 0.62
            : 0.18;
      const target = Math.min(1, 0.08 + documentProgress * 0.58 + imageProgress * 0.34);

      setProgress((current) => Math.max(current, target));
      if (target >= 0.999 && minimumDisplayElapsed) {
        setProgress(1);
        beginExit();
      }
    };

    const progressTimer = window.setInterval(updateProgress, 40);
    const minimumDisplayTimer = window.setTimeout(() => {
      minimumDisplayElapsed = true;
      updateProgress();
    }, minDisplayMs);
    const safetyTimer = window.setTimeout(() => {
      setProgress(1);
      beginExit();
    }, 9000);
    updateProgress();

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(minimumDisplayTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [active, beginExit]);

  useEffect(() => {
    if (!active || !exiting) return;
    const completeTimer = window.setTimeout(complete, 800);
    return () => window.clearTimeout(completeTimer);
  }, [active, complete, exiting]);

  useEffect(() => {
    if (!active || exiting) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') beginExit();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, beginExit, exiting]);

  if (!active) return null;

  return (
    <section
      className="ct-preloader"
      data-exiting={exiting ? 'true' : undefined}
      data-reduced-motion={reducedMotion ? 'true' : undefined}
      aria-label="Loading Cothéra"
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === 'opacity' && exiting) {
          complete();
        }
      }}
    >
      <button className="ct-preloader-skip" type="button" onClick={beginExit}>
        Skip intro
      </button>
      <div className="ct-preloader-stage">
        <CotheraEmblem size={88} className="ct-preloader-mark" />
        <div
          className="ct-preloader-progress"
          role="progressbar"
          aria-label="Page load progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <span
            className="ct-preloader-progress-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
        <div className="ct-preloader-harbor" aria-hidden="true">
          <svg
            className="ct-preloader-water"
            viewBox="0 0 280 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <g className="ct-preloader-wave ct-preloader-wave-slow">
              <path d="M0 39 C18 27 52 27 70 39 C88 51 122 51 140 39 C158 27 192 27 210 39 C228 51 262 51 280 39 C298 27 332 27 350 39 C368 51 402 51 420 39 C438 27 472 27 490 39 C508 51 542 51 560 39" />
            </g>
            <g className="ct-preloader-wave ct-preloader-wave-fast">
              <path d="M0 46 C18 39 52 39 70 46 C88 53 122 53 140 46 C158 39 192 39 210 46 C228 53 262 53 280 46 C298 39 332 39 350 46 C368 53 402 53 420 46 C438 39 472 39 490 46 C508 53 542 53 560 46" />
            </g>
          </svg>
          <svg
            className="ct-preloader-boat"
            viewBox="0 0 120 70"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M61 8V48M57 12H85" stroke="#C9A25F" strokeWidth="2" strokeLinecap="round" />
            <path d="M63 14L82 17V40H63V14Z" fill="#F0E3C7" />
            <path d="M59 17L42 21V40H59V17Z" fill="#D9C7A4" />
            <path d="M13 48C31 52 83 54 108 45L100 58C77 64 37 64 20 57L13 48Z" fill="#A87935" />
            <path
              d="M19 50C42 54 80 54 103 48"
              stroke="#E0B76F"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M31 52L22 64M48 54L43 66M70 54L72 66M88 52L98 62"
              stroke="#C9A25F"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path d="M108 45L114 42" stroke="#C9A25F" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
