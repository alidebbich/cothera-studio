// @polsia:user-owned — Reusable GPU 3D tilt & specular sheen interaction for fine-pointer devices.
'use client';

import gsap from 'gsap';

export function attachTilt3d(
  el: HTMLElement,
  { maxDeg = 7, scale = 1.015 }: { maxDeg?: number; scale?: number } = {},
): () => void {
  gsap.set(el, { transformPerspective: 1100, transformStyle: 'preserve-3d' });

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    const tiltY = (px - 0.5) * 2 * maxDeg;
    const tiltX = (0.5 - py) * 2 * maxDeg;

    gsap.to(el, {
      rotationX: tiltX,
      rotationY: tiltY,
      scale,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    gsap.to(el, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 0.45,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
  };

  el.addEventListener('pointermove', onMove, { passive: true });
  el.addEventListener('pointerleave', onLeave, { passive: true });

  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerleave', onLeave);
    gsap.killTweensOf(el);
    gsap.set(el, { clearProps: 'rotationX,rotationY,scale,transformPerspective,transformStyle' });
  };
}
