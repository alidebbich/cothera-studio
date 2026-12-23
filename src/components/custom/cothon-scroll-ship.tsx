// @polsia:user-owned — Scroll-synchronized ancient Carthaginian galley and velocity-driven water wake.
'use client';

import * as React from 'react';

interface CothonScrollShipProps {
  active: boolean;
  reduced: boolean;
}

type Point = { x: number; y: number };
type TrailPoint = Point & { time: number; tx: number; ty: number };
type WakeBlob = Point & {
  born: number;
  radius: number;
  tx: number;
  ty: number;
  side: number;
};

const INTRO_STORAGE_KEY = 'cothera:ship-intro-seen';
const MAX_TRAIL_POINTS = 40;
const MAX_WAKE_BLOBS = 36;
const WAKE_BLOB_LIFETIME = 620;

export function CothonScrollShip({ active, reduced }: CothonScrollShipProps) {
  const carrierRef = React.useRef<HTMLDivElement | null>(null);
  const headingRef = React.useRef<HTMLDivElement | null>(null);
  const wakeGroupRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    if (!active) return;

    const carrier = carrierRef.current;
    const heading = headingRef.current;
    const wakeGroup = wakeGroupRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!carrier || !heading || !wakeGroup || !canvas || !context) return;

    let frame = 0;
    let revealFrame = 0;
    let destroyed = false;
    let intro = false;
    let introStarted = 0;
    let targetProgress = 0;
    let currentX = 24;
    let currentY = 96;
    let targetX = 24;
    let targetY = 96;
    let lastOverlapCheck = 0;
    let lastBlobTime = 0;
    let lastTrailSampleTime = 0;
    let lastMoveTime = 0;
    let previousStern: TrailPoint | null = null;
    let currentSpeed = 0;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let pixelRatio = 1;
    const trail: TrailPoint[] = [];
    let blobs: WakeBlob[] = [];

    const getMetrics = () => {
      const mobile = window.innerWidth < 600;
      const width = mobile
        ? Math.max(64, Math.min(72, window.innerWidth * 0.17))
        : Math.max(72, Math.min(120, window.innerWidth * 0.07));
      const minY = mobile ? 72 : 84;
      const maxY = Math.max(minY + 120, window.innerHeight - width * 0.62 - (mobile ? 76 : 88));
      return { mobile, width, minY, maxY };
    };

    const getScrollProgress = () =>
      Math.max(
        0,
        Math.min(
          1,
          window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
        ),
      );

    const getPoint = (progress: number): Point => {
      const { width, minY, maxY } = getMetrics();
      const pageProgress = Math.max(0, Math.min(1, progress));
      const turnInset = width * 0.12;
      const minX = window.innerWidth * 0.06 + turnInset;
      const maxX = Math.max(minX, window.innerWidth * 0.94 - width - turnInset);
      const horizontalProgress = 0.5 * (1 - Math.cos(pageProgress * Math.PI * 2));
      return {
        x: Math.max(minX, Math.min(maxX, minX + horizontalProgress * (maxX - minX))),
        y: minY + pageProgress * (maxY - minY),
      };
    };

    const getPathTangent = (progress: number): Point => {
      const before = getPoint(Math.max(0, progress - 0.002));
      const after = getPoint(Math.min(1, progress + 0.002));
      return { x: after.x - before.x, y: after.y - before.y };
    };

    const getHarborPoint = (): Point => {
      const { width } = getMetrics();
      const visual = document.querySelector<HTMLElement>('.ct-hero-visual');
      const visualRect = visual?.getBoundingClientRect();
      const turnInset = width * 0.12;
      const minX = window.innerWidth * 0.06 + turnInset;
      const maxX = Math.max(minX, window.innerWidth * 0.94 - width - turnInset);
      return visualRect
        ? {
            x: Math.max(minX, Math.min(maxX, visualRect.right - width * 0.82)),
            y: visualRect.bottom - width * 0.38,
          }
        : { x: window.innerWidth * 0.72, y: Math.min(window.innerHeight * 0.45, 360) };
    };

    const getBezierPoint = (t: number, start: Point, dockPoint: Point): Point => {
      const { width } = getMetrics();
      const p0 = start;
      const p1 = { x: start.x - width * 0.6, y: start.y + 30 };
      const p2 = { x: dockPoint.x + width * 0.8, y: dockPoint.y + 54 };
      const p3 = dockPoint;
      const u = 1 - t;
      return {
        x: u ** 3 * p0.x + 3 * u ** 2 * t * p1.x + 3 * u * t ** 2 * p2.x + t ** 3 * p3.x,
        y: u ** 3 * p0.y + 3 * u ** 2 * t * p1.y + 3 * u * t ** 2 * p2.y + t ** 3 * p3.y,
      };
    };

    const resizeCanvas = () => {
      pixelRatio = Math.min(2, window.devicePixelRatio || 1);
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = Math.round(canvasWidth * pixelRatio);
      canvas.height = Math.round(canvasHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, canvasWidth, canvasHeight);
    };

    const textElements = Array.from(
      document.querySelectorAll<HTMLElement>(
        'h1, h2, h3, h4, p, a, button, input, textarea, label, [role="button"]',
      ),
    );
    const visibleText = new Set<Element>();
    const textObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleText.add(entry.target);
          else visibleText.delete(entry.target);
        }
      },
      { rootMargin: '120px 0px' },
    );
    for (const element of textElements) {
      if (!element.closest('.ct-scroll-ship-layer, .ct-whatsapp-float, .ct-custom-cursor')) {
        textObserver.observe(element);
      }
    }

    const carrierOverlapsText = () => {
      const rect = carrier.getBoundingClientRect();
      for (const element of visibleText) {
        const item = element.getBoundingClientRect();
        if (
          item.width > 0 &&
          item.height > 0 &&
          rect.left < item.right &&
          rect.right > item.left &&
          rect.top < item.bottom &&
          rect.bottom > item.top
        ) {
          return true;
        }
      }
      return false;
    };

    const drawWake = (now: number) => {
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      if (reduced || trail.length < 2) return;

      const idleTime = now - lastMoveTime;
      const fade = Math.max(0, 1 - Math.max(0, idleTime - 120) / 560);
      const wakeLength = Math.max(40, Math.min(240, currentSpeed * 0.2));
      const visibleTrail: TrailPoint[] = [];
      let distance = 0;
      for (let index = trail.length - 1; index >= 0; index -= 1) {
        const point = trail[index];
        if (!point) continue;
        const newer = visibleTrail[visibleTrail.length - 1];
        if (newer) distance += Math.hypot(newer.x - point.x, newer.y - point.y);
        if (distance > wakeLength || now - point.time > 850) break;
        visibleTrail.push(point);
      }
      visibleTrail.reverse();

      if (fade > 0 && visibleTrail.length > 1) {
        const oldest = visibleTrail[0];
        const newest = visibleTrail[visibleTrail.length - 1];
        if (!oldest || !newest) return;
        const gradient = context.createLinearGradient(oldest.x, oldest.y, newest.x, newest.y);
        gradient.addColorStop(0, 'rgba(117, 163, 176, 0)');
        gradient.addColorStop(0.45, `rgba(117, 163, 176, ${0.16 * fade})`);
        gradient.addColorStop(1, `rgba(117, 163, 176, ${0.38 * fade})`);

        const drawSide = (side: -1 | 1) => {
          context.beginPath();
          visibleTrail.forEach((point, index) => {
            const age = 1 - index / Math.max(1, visibleTrail.length - 1);
            const halfWidth = 2 + age * Math.min(22, wakeLength * 0.12);
            const normalX = -point.ty;
            const normalY = point.tx;
            const ripple = Math.sin(point.time * 0.012 + index * 0.8) * age * 2.5;
            const offset = side * (halfWidth + ripple);
            const x = point.x + normalX * offset;
            const y = point.y + normalY * offset;
            if (index === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          });
          context.strokeStyle = gradient;
          context.lineWidth = 2.4;
          context.lineCap = 'round';
          context.lineJoin = 'round';
          context.stroke();

          context.beginPath();
          visibleTrail.forEach((point, index) => {
            const age = 1 - index / Math.max(1, visibleTrail.length - 1);
            const halfWidth = 2 + age * Math.min(22, wakeLength * 0.12);
            const ripple = Math.sin(point.time * 0.012 + index * 0.8) * age * 2.5;
            const offset = side * (halfWidth + ripple);
            const x = point.x - point.ty * offset;
            const y = point.y + point.tx * offset;
            if (index === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
          });
          context.strokeStyle = `rgba(255, 248, 232, ${0.16 * fade})`;
          context.lineWidth = 0.9;
          context.stroke();
        };

        context.globalAlpha = fade;
        drawSide(-1);
        drawSide(1);
        context.globalAlpha = 1;
      }

      blobs = blobs.filter((blob) => now - blob.born < WAKE_BLOB_LIFETIME);
      for (const blob of blobs) {
        const age = Math.max(0, (now - blob.born) / WAKE_BLOB_LIFETIME);
        const radius = blob.radius * (0.4 + 1.4 * age);
        const alpha = 0.28 * (1 - age) ** 2 * fade;
        if (alpha <= 0.005) continue;
        const x = blob.x - blob.tx * age * 9 - blob.ty * blob.side * age * 7;
        const y = blob.y - blob.ty * age * 9 + blob.tx * blob.side * age * 7;
        const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(255, 248, 232, ${alpha})`);
        gradient.addColorStop(0.55, `rgba(164, 199, 203, ${alpha * 0.75})`);
        gradient.addColorStop(1, 'rgba(164, 199, 203, 0)');
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const addWakeSample = (x: number, y: number, tangent: Point, now: number) => {
      const { width } = getMetrics();
      const tangentLength = Math.hypot(tangent.x, tangent.y) || 1;
      const pathX = tangent.x / tangentLength;
      const pathY = tangent.y / tangentLength;
      const facingLeft = pathX < 0;
      const stern: Point = {
        x: x + width * (facingLeft ? 0.76 : 0.24),
        y: y + width * 0.43,
      };

      let tx = pathX;
      let ty = pathY;
      let moved = 0;
      if (previousStern) {
        const elapsed = Math.max(1, now - previousStern.time);
        const dx = stern.x - previousStern.x;
        const dy = stern.y - previousStern.y;
        moved = Math.hypot(dx, dy);
        currentSpeed = (moved / elapsed) * 1000;
        if (moved > 0.2) {
          tx = dx / moved;
          ty = dy / moved;
          lastMoveTime = now;
        }
      }

      if (!trail.length || (moved > 0.1 && now - lastTrailSampleTime >= 20)) {
        const sample: TrailPoint = { ...stern, time: now, tx, ty };
        trail.push(sample);
        lastTrailSampleTime = now;
        if (trail.length > MAX_TRAIL_POINTS) trail.shift();

        if (currentSpeed > 28 && now - lastBlobTime > 72) {
          const normalX = -ty;
          const normalY = tx;
          const side = blobs.length % 2 === 0 ? 1 : -1;
          blobs.push({
            x: stern.x - tx * 5 + normalX * side * 2,
            y: stern.y - ty * 5 + normalY * side * 2,
            born: now,
            radius: 3 + Math.min(4, currentSpeed / 260),
            tx,
            ty,
            side,
          });
          if (blobs.length > MAX_WAKE_BLOBS) blobs.shift();
          lastBlobTime = now;
        }
      }
      previousStern = { ...stern, time: now, tx, ty };
      wakeGroup.dataset.moving = currentSpeed > 18 ? 'true' : 'false';
    };

    const seenIntro = (() => {
      try {
        return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
      } catch {
        return false;
      }
    })();

    resizeCanvas();
    carrier.dataset.positioned = 'false';
    wakeGroup.dataset.revealed = 'false';
    let dock = getPoint(0);
    let harbor = getHarborPoint();
    let introStart = harbor;
    intro = active && !reduced && !seenIntro && window.scrollY <= 2;
    introStarted = performance.now();
    targetProgress = getScrollProgress();

    if (intro) {
      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        // Session storage may be unavailable in private browsing.
      }
      currentX = targetX = harbor.x;
      currentY = targetY = harbor.y;
      introStart = harbor;
      wakeGroup.dataset.intro = 'true';
      wakeGroup.dataset.revealed = 'true';
      carrier.style.opacity = '0';
      carrier.style.transform = `translate3d(${harbor.x}px, ${harbor.y}px, 0) scale(0.6)`;
      carrier.dataset.positioned = 'true';
    } else {
      const point = getPoint(targetProgress);
      currentX = targetX = point.x;
      currentY = targetY = point.y;
      carrier.style.opacity = '1';
      carrier.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
      wakeGroup.dataset.intro = 'false';
      carrier.dataset.positioned = 'true';
      revealFrame = window.requestAnimationFrame(() => {
        revealFrame = 0;
        if (!destroyed) wakeGroup.dataset.revealed = 'true';
      });
    }

    const onScroll = () => {
      targetProgress = getScrollProgress();
      const point = getPoint(targetProgress);
      targetX = point.x;
      targetY = point.y;

      if (intro && window.scrollY > 2) {
        intro = false;
        wakeGroup.dataset.intro = 'false';
        wakeGroup.dataset.revealed = 'true';
      }

      if (reduced) {
        currentX = targetX;
        currentY = targetY;
        const tangent = getPathTangent(targetProgress);
        const pitch = Math.max(
          -12,
          Math.min(
            12,
            Math.atan2(tangent.y, Math.abs(tangent.x)) * (180 / Math.PI) * (tangent.x < 0 ? -1 : 1),
          ),
        );
        heading.style.transform = tangent.x < 0 ? 'scaleX(-1)' : 'none';
        carrier.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${pitch}deg)`;
        carrier.style.opacity = '1';
        context.clearRect(0, 0, canvasWidth, canvasHeight);
        return;
      }

      scheduleAnimation();
    };

    const onResize = () => {
      resizeCanvas();
      dock = getPoint(0);
      targetProgress = getScrollProgress();
      if (intro) {
        harbor = getHarborPoint();
        introStart = { x: currentX, y: currentY };
        introStarted = performance.now();
      }
      const point = getPoint(targetProgress);
      targetX = point.x;
      targetY = point.y;
      if (reduced) {
        currentX = targetX;
        currentY = targetY;
        carrier.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      } else {
        scheduleAnimation();
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
      } else if (!reduced) {
        scheduleAnimation();
      }
    };

    function scheduleAnimation() {
      if (!destroyed && !reduced && document.visibilityState !== 'hidden' && frame === 0) {
        frame = window.requestAnimationFrame(animate);
      }
    }

    const animate = (now: number) => {
      frame = 0;
      if (destroyed || document.visibilityState === 'hidden') return;

      let tangent = getPathTangent(targetProgress);

      if (intro) {
        const elapsed = now - introStarted;
        const raw = Math.max(0, Math.min(1, elapsed / 2800));
        const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - (-2 * raw + 2) ** 3 / 2;
        const point = getBezierPoint(eased, introStart, dock);
        const nextPoint = getBezierPoint(Math.min(1, eased + 0.01), introStart, dock);
        tangent = { x: nextPoint.x - point.x, y: nextPoint.y - point.y };
        const isFacingLeft = tangent.x < 0;
        const pitch = Math.max(
          -12,
          Math.min(
            12,
            Math.atan2(tangent.y, Math.abs(tangent.x)) * (180 / Math.PI) * (isFacingLeft ? -1 : 1),
          ),
        );
        heading.style.transform = isFacingLeft ? 'scaleX(-1)' : 'none';
        const overshoot =
          raw < 0.82 ? 0 : raw < 1 ? Math.sin(((raw - 0.82) / 0.18) * Math.PI) * 4 : 0;
        const scale = raw < 0.1 ? 0.6 + raw * 4 : Math.min(1.02, 0.98 + eased * 0.04);
        carrier.style.opacity = Math.min(1, raw / 0.12).toFixed(3);
        currentX = point.x;
        currentY = point.y;
        carrier.style.transform = `translate3d(${point.x.toFixed(2)}px, ${(point.y - overshoot).toFixed(2)}px, 0) scale(${scale.toFixed(3)}) rotate(${pitch.toFixed(2)}deg)`;
        if (raw >= 1) {
          intro = false;
          wakeGroup.dataset.intro = 'false';
          wakeGroup.dataset.revealed = 'true';
          carrier.style.opacity = '1';
          targetX = dock.x;
          targetY = dock.y;
        }
      } else {
        currentX += (targetX - currentX) * 0.1;
        currentY += (targetY - currentY) * 0.1;
        const isFacingLeft = tangent.x < 0;
        const pitch = Math.max(
          -12,
          Math.min(
            12,
            Math.atan2(tangent.y, Math.abs(tangent.x)) * (180 / Math.PI) * (isFacingLeft ? -1 : 1),
          ),
        );
        heading.style.transform = isFacingLeft ? 'scaleX(-1)' : 'none';
        const bob = Math.sin((now / 3000) * Math.PI * 2) * 1.5;
        carrier.style.transform = `translate3d(${currentX.toFixed(2)}px, ${(currentY + bob).toFixed(2)}px, 0) rotate(${pitch.toFixed(2)}deg)`;
      }

      addWakeSample(currentX, currentY, tangent, now);
      drawWake(now);

      if (!intro && now - lastOverlapCheck >= 120) {
        carrier.style.opacity = carrierOverlapsText() ? '0.35' : '1';
        lastOverlapCheck = now;
      }

      const converging = Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3;
      const wakeActive = now - lastMoveTime < 680 || blobs.length > 0;
      if (intro || converging || wakeActive) scheduleAnimation();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    onScroll();
    if (intro) scheduleAnimation();

    return () => {
      destroyed = true;
      if (frame) window.cancelAnimationFrame(frame);
      if (revealFrame) window.cancelAnimationFrame(revealFrame);
      textObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [active, reduced]);

  if (!active) return null;

  return (
    <div className="ct-scroll-ship-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="ct-scroll-ship-wake-canvas" />
      <div ref={carrierRef} className="ct-scroll-ship-carrier">
        <div
          ref={wakeGroupRef}
          className="ct-scroll-ship-water"
          data-sailing="false"
          data-intro="false"
          data-revealed="false"
        >
          <span className="ct-ship-ripple ct-ship-ripple-a" />
          <span className="ct-ship-ripple ct-ship-ripple-b" />
          <span className="ct-ship-ripple ct-ship-ripple-c" />
          <span className="ct-ship-idle-ripple" />

          <div className="ct-scroll-ship-display">
            <div ref={headingRef} className="ct-scroll-ship-heading">
              <div className="ct-scroll-ship-buoy">
                <svg
                  viewBox="0 0 200 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="ct-scroll-ship-svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="ct-galley-hull"
                      x1="44"
                      y1="58"
                      x2="165"
                      y2="82"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#8B6336" />
                      <stop offset="46%" stopColor="#C9A25F" />
                      <stop offset="100%" stopColor="#E0C37A" />
                    </linearGradient>
                    <linearGradient
                      id="ct-galley-sail"
                      x1="72"
                      y1="27"
                      x2="133"
                      y2="63"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#FFF8E8" />
                      <stop offset="76%" stopColor="#F1DFB8" />
                      <stop offset="100%" stopColor="#C9A25F" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M101 17V72M100 20L100 14L103 10L106 14L103 17"
                    fill="#C9A25F"
                    stroke="#765336"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M105 14Q115 15 119 21L105 23Z"
                    fill="#9A5B43"
                    stroke="#765336"
                    strokeWidth="0.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M57 26Q100 21 142 26"
                    stroke="#8B6336"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M66 29Q101 24 134 29Q139 44 130 62Q100 57 72 63Q76 43 66 29Z"
                    fill="url(#ct-galley-sail)"
                    stroke="#9A7442"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M76 28Q81 45 77 60M89 27Q93 44 90 59M102 26Q105 43 103 59M116 27Q119 44 116 60M130 28Q132 43 128 60"
                    stroke="#A98450"
                    strokeWidth="0.8"
                    strokeOpacity="0.5"
                  />
                  <path
                    d="M101 26V65M57 26L47 58M142 26L157 57"
                    stroke="#9A7442"
                    strokeWidth="0.9"
                    strokeOpacity="0.75"
                  />
                  <path
                    d="M50 64Q43 55 41 46Q39 39 43 34Q51 39 57 53"
                    stroke="#8B6336"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M42 37Q47 36 49 41Q50 45 46 47Q43 45 45 42"
                    stroke="#C9A25F"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M46 63Q57 74 86 78Q126 83 154 69Q165 63 169 55L160 53Q153 64 139 68L72 68Q58 67 52 57Z"
                    fill="url(#ct-galley-hull)"
                    stroke="#E1C179"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M160 58Q171 56 179 63L185 67Q174 71 162 68L153 67"
                    fill="#C9A25F"
                    stroke="#8B6336"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M55 64Q98 73 151 63M62 70Q102 78 139 71M70 74Q104 80 128 75"
                    stroke="#6F4B2E"
                    strokeWidth="0.9"
                    strokeOpacity="0.62"
                    strokeLinecap="round"
                  />
                  <path
                    d="M59 67L54 85M76 71L71 91M94 73L91 94M112 73L111 93M130 70L133 89M146 67L151 84"
                    stroke="#765336"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M54 85L49 89M71 91L66 95M91 94L86 98M111 93L107 97M133 89L138 93M151 84L157 87"
                    stroke="#C9A25F"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path d="M53 70L43 79" stroke="#C9A25F" strokeWidth="2" strokeLinecap="round" />
                  <path
                    d="M151 61Q163 50 163 40Q169 47 165 56"
                    stroke="#C9A25F"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="61" cy="68" r="1.2" fill="#F1DFB8" />
                  <circle cx="81" cy="72" r="1.2" fill="#F1DFB8" />
                  <circle cx="102" cy="74" r="1.2" fill="#F1DFB8" />
                  <circle cx="123" cy="72" r="1.2" fill="#F1DFB8" />
                  <circle cx="143" cy="67" r="1.2" fill="#F1DFB8" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
