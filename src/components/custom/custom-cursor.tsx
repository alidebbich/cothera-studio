// @polsia:user-owned — Desktop-only custom cursor (hidden on touch/coarse pointers and reduced motion).
'use client';

import gsap from 'gsap';
import * as React from 'react';

export function CustomCursor({ enabled }: { enabled: boolean }) {
  const ringRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!enabled || !ringRef.current) return;
    const ring = ringRef.current;

    const moveX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const moveY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      ring.style.opacity = '1';
      moveX(event.clientX);
      moveY(event.clientY);
      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, select, textarea, .ct-painting-card'),
      );
      ring.dataset.hover = interactive ? 'true' : 'false';
    };

    const onLeave = () => {
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ringRef} className="ct-custom-cursor" aria-hidden="true">
      <span className="ct-custom-cursor-dot" />
    </div>
  );
}
