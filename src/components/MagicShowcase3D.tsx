import React, { useEffect, useRef } from 'react';

/* ============================================================================
   GLOBAL CLICK SHOCKWAVES & MAGNETIC NEON SPARKS OVERLAY
   Spawns expanding luminous ripples & spark bursts on every click anywhere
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rings: ShockRing[] = [];
    const sparks: ClickSpark[] = [];
    const halo = { x: -999, y: -999, active: false, energy: 0 };
    const palette = ['#38bdf8', '#a855f7', '#67e8f9', '#f0abfc', '#818cf8'];

    const spawnBurst = (x: number, y: number) => {
      // Twin expanding neon shockwave rings
      rings.push({
        x,
        y,
        radius: 6,
        maxRadius: 96,
        alpha: 0.9,
        color: '#38bdf8',
        lineWidth: 2.6,
      });
      rings.push({
        x,
        y,
        radius: 2,
        maxRadius: 62,
        alpha: 0.85,
        color: '#c084fc',
        lineWidth: 2,
      });

      // Radial spark explosion
      const count = 16;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 2.4 + Math.random() * 4.4;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 2.1,
          life: 0,
          maxLife: 24 + Math.random() * 14,
          color: palette[i % palette.length],
        });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY);
    };

    let lastMoveX = 0;
    let lastMoveY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const dx = e.clientX - lastMoveX;
      const dy = e.clientY - lastMoveY;
      const speed = Math.min(40, Math.hypot(dx, dy));
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;
      halo.x = e.clientX;
      halo.y = e.clientY;
      halo.active = true;
      halo.energy = Math.min(1, halo.energy * 0.8 + speed * 0.035);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Subtle magnetic aura halo synced to mouse speed
      if (halo.active && halo.energy > 0.02) {
        halo.energy *= 0.92;
        const auraR = 26 + halo.energy * 26;
        const grad = ctx.createRadialGradient(halo.x, halo.y, 0, halo.x, halo.y, auraR);
        grad.addColorStop(0, `rgba(56, 189, 248, ${0.14 * halo.energy})`);
        grad.addColorStop(0.55, `rgba(168, 85, 247, ${0.09 * halo.energy})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(halo.x, halo.y, auraR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw & update shockwave rings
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

      // Draw & update sparks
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
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
};
