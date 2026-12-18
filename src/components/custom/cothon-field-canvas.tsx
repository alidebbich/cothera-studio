// @polsia:user-owned — Scroll & pointer-reactive 3D Cothon Astrolabe & Basin Canvas Field.
'use client';

import * as React from 'react';

interface CothonFieldCanvasProps {
  enabled: boolean;
  interactive?: boolean;
  variant?: 'hero' | 'portal';
}

export function CothonFieldCanvas({
  enabled,
  interactive = true,
  variant = 'hero',
}: CothonFieldCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = { x: 0.65, y: 0.5, tx: 0.65, ty: 0.5, active: false };
    let scrollFactor = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactor = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!interactive || event.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.tx = (event.clientX - rect.left) / rect.width;
      pointer.ty = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.02 },
    );

    const ro = new ResizeObserver(resize);

    resize();
    onScroll();
    io.observe(canvas);
    ro.observe(canvas);
    window.addEventListener('scroll', onScroll, { passive: true });
    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const startTime = performance.now();

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (!isVisible || width === 0 || height === 0) return;

      const t = (now - startTime) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isRtl = document.documentElement.dir === 'rtl';
      const baseCx = variant === 'hero' ? (isRtl ? width * 0.34 : width * 0.66) : width * 0.5;
      const baseCy = height * 0.52;

      const tiltX = (pointer.x - 0.5) * 28;
      const tiltY = (pointer.y - 0.5) * 18;
      const cx = baseCx + tiltX;
      const cy = baseCy + tiltY;

      const maxR = Math.min(width, height) * (variant === 'hero' ? 0.52 : 0.44);
      const pitch =
        0.52 + Math.sin(t * 0.32 + scrollFactor * Math.PI) * 0.08 + (pointer.y - 0.5) * 0.08;
      const rotation = (isRtl ? -1 : 1) * (t * 0.06 + scrollFactor * 2.1);

      ctx.save();
      ctx.translate(cx, cy);

      // Draw concentric 3D-foreshortened Cothon harbour arcs
      const rings = 5;
      for (let i = 1; i <= rings; i++) {
        const radius = (maxR * i) / rings;
        const ry = radius * pitch;
        const gapAngle = (i % 2 === 0 ? 0.35 : 0.5) + Math.sin(t * 0.4 + i) * 0.06;
        const startA = rotation * (i % 2 === 0 ? 1 : -0.7) + i * 0.45;
        const endA = startA + Math.PI * 2 - gapAngle;

        ctx.beginPath();
        ctx.ellipse(0, 0, radius, ry, (pointer.x - 0.5) * 0.08, startA, endA);
        ctx.strokeStyle =
          i === rings
            ? 'rgba(226, 180, 109, 0.22)'
            : `rgba(200, 152, 94, ${0.06 + (i / rings) * 0.1})`;
        ctx.lineWidth = i === rings ? 1.25 : 0.9;
        ctx.stroke();

        // Orbital anchor dot at the harbour channel entrance
        const dotX = Math.cos(startA) * radius;
        const dotY = Math.sin(startA) * ry;
        ctx.beginPath();
        ctx.arc(dotX, dotY, i === rings ? 2.4 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(226, 180, 109, 0.42)';
        ctx.fill();
      }

      // Fine astrolabe radial degree spokes
      const spokes = 12;
      ctx.strokeStyle = 'rgba(237, 230, 216, 0.045)';
      ctx.lineWidth = 0.75;
      for (let s = 0; s < spokes; s++) {
        const a = (s / spokes) * Math.PI * 2 + rotation * 0.35;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (maxR * 0.22), Math.sin(a) * (maxR * 0.22 * pitch));
        ctx.lineTo(Math.cos(a) * maxR, Math.sin(a) * (maxR * pitch));
        ctx.stroke();
      }

      ctx.restore();

      // Subtle mouse-reactive sonar ring in hero/portal field
      if (interactive && pointer.active) {
        const px = pointer.x * width;
        const py = pointer.y * height;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 140);
        grad.addColorStop(0, 'rgba(226, 180, 109, 0.09)');
        grad.addColorStop(1, 'rgba(226, 180, 109, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, 140, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (interactive) {
        window.removeEventListener('pointermove', onPointerMove);
      }
    };
  }, [enabled, interactive, variant]);

  if (!enabled) return null;

  return (
    <div className="ct-field-canvas" aria-hidden="true">
      <canvas ref={canvasRef} className="ct-field-canvas" />
    </div>
  );
}
