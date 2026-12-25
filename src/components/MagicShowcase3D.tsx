import React, { useEffect, useRef } from 'react';

/* ============================================================================
   GLOBAL CLICK SHOCKWAVES & MAGNETIC NEON SPARKS OVERLAY
   Desktop-only, demand-driven rAF (sleeps at 0% CPU when idle)
   ============================================================================ */
interface ShockRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  lineWidth: number;
}

interface ClickSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

export const CosmicClickShockwaves: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const rings: ShockRing[] = [];
    const sparks: ClickSpark[] = [];
    const palette = ['#38bdf8', '#a855f7', '#67e8f9', '#f0abfc', '#818cf8'];

    let rafId = 0;
    let running = false;

    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.radius += (r.maxRadius - r.radius) * 0.14 + 1.2;
        r.alpha *= 0.91;

        if (r.alpha < 0.03 || r.radius >= r.maxRadius) {
          rings.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = r.color;
        ctx.globalAlpha = r.alpha;
        ctx.lineWidth = r.lineWidth;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.94;
        sp.vy = sp.vy * 0.94 + 0.05;
        sp.life += 1;

        const progress = sp.life / sp.maxLife;
        if (progress >= 1) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = 1 - progress;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - progress * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (rings.length > 0 || sparks.length > 0) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, width, height);
        running = false;
      }
    };

    const ensureLoop = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const spawnBurst = (x: number, y: number) => {
      rings.push({
        x,
        y,
        radius: 6,
        maxRadius: 92,
        alpha: 0.9,
        color: '#38bdf8',
        lineWidth: 2.4,
      });
      rings.push({
        x,
        y,
        radius: 2,
        maxRadius: 58,
        alpha: 0.85,
        color: '#c084fc',
        lineWidth: 1.8,
      });

      const count = 12;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 2.4 + Math.random() * 4.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 2,
          life: 0,
          maxLife: 22 + Math.random() * 12,
          color: palette[i % palette.length],
        });
      }
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-[9995]"
    />
  );
};
