import React, { useEffect, useRef, useState, useCallback } from 'react';
import { LOGO_SRC } from '../data/siteData';

/* ============================================================================
   1. INTERACTIVE COSMIC CONSTELLATION & METEOR SKY CANVAS
   Full-screen deep-space twinkling stars, cursor constellation threads & meteors
   ============================================================================ */
interface SkyStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  depth: number;
  color: string;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
  color: string;
}

export const InteractiveCosmicStarfield: React.FC = () => {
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

    const starPalette = ['#7dd3fc', '#c4b5fd', '#e0f2fe', '#f0abfc', '#93c5fd'];
    const starCount = width < 640 ? 45 : 78;
    const stars: SkyStar[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.14,
      r: 0.9 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      depth: 0.4 + Math.random() * 0.9,
      color: starPalette[i % starPalette.length],
    }));

    const meteors: Meteor[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY || 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let lastMeteorAt = performance.now();
    let rafId = 0;

    const loop = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Spawn periodic shooting meteor
      if (now - lastMeteorAt > 3600 + Math.random() * 2600) {
        lastMeteorAt = now;
        const fromLeft = Math.random() > 0.35;
        meteors.push({
          x: fromLeft ? Math.random() * width * 0.65 : width * 0.45 + Math.random() * width * 0.5,
          y: Math.random() * height * 0.35,
          vx: (fromLeft ? 1 : -1) * (8 + Math.random() * 5),
          vy: 4 + Math.random() * 3.5,
          len: 85 + Math.random() * 65,
          alpha: 0.95,
          color: Math.random() > 0.5 ? '#38bdf8' : '#c084fc',
        });
      }

      // Draw & update stars + interactive cursor constellations
      const t = now * 0.0015;
      const nearby: { sx: number; sy: number; dist: number }[] = [];

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < -20) s.x = width + 20;
        if (s.x > width + 20) s.x = -20;
        if (s.y < -20) s.y = height + 20;
        if (s.y > height + 20) s.y = -20;

        // Parallax Y offset from scroll
        const sy = ((s.y - scrollY * 0.08 * s.depth) % height + height) % height;
        const sx = s.x;

        const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.4 + s.phase));
        ctx.save();
        ctx.globalAlpha = twinkle * 0.85;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (pointer.active) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            nearby.push({ sx, sy, dist });
          }
        }
      }

      // Draw luminous constellation lines around cursor
      if (pointer.active && nearby.length > 0) {
        ctx.save();
        for (let i = 0; i < nearby.length; i++) {
          const a = nearby[i];
          const opacity = (1 - a.dist / 155) * 0.45;
          ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(a.sx, a.sy);
          ctx.stroke();

          for (let j = i + 1; j < nearby.length; j++) {
            const b = nearby[j];
            const pairDist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (pairDist < 120) {
              ctx.strokeStyle = `rgba(168, 85, 247, ${(1 - pairDist / 120) * 0.34})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // Draw & update shooting meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.alpha -= 0.018;
        if (m.alpha <= 0) {
          meteors.splice(i, 1);
          continue;
        }
        const norm = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / norm) * m.len;
        const tailY = m.y - (m.vy / norm) * m.len;
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
        grad.addColorStop(0.35, m.color === '#38bdf8' ? `rgba(56, 189, 248, ${m.alpha * 0.7})` : `rgba(192, 132, 252, ${m.alpha * 0.7})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255,255,255,${m.alpha})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};

/* ============================================================================
   2. MAGIC CURSOR AURA, STARDUST TRAIL & COSMIC CLICK SHOCKWAVES
   ============================================================================ */
interface StarSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  spin: number;
}

interface ClickShockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const SPARK_COLORS = ['#38bdf8', '#c084fc', '#e879f9', '#7dd3fc', '#ffffff'];

export const MagicCursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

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

    const sparks: StarSpark[] = [];
    const shockwaves: ClickShockwave[] = [];
    const target = { x: width * 0.5, y: height * 0.35, active: false };
    const smooth = { x: width * 0.5, y: height * 0.35 };
    let lastEmit = 0;

    const spawnSpark = (x: number, y: number, speedScale = 1) => {
      if (sparks.length > 110) sparks.shift();
      sparks.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 1.6 * speedScale,
        vy: (Math.random() - 0.7) * 1.6 * speedScale,
        size: 2.5 + Math.random() * 4.5,
        alpha: 0.95,
        decay: 0.02 + Math.random() * 0.02,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.14,
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = true;
      const now = performance.now();
      if (now - lastEmit > 20) {
        spawnSpark(e.clientX, e.clientY, 1);
        if (Math.random() > 0.42) spawnSpark(e.clientX, e.clientY, 1.3);
        lastEmit = now;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      for (let i = 0; i < 16; i++) {
        spawnSpark(e.clientX, e.clientY, 2.5);
      }
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 96,
        alpha: 0.85,
        color: '#38bdf8',
      });
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 2,
        maxRadius: 68,
        alpha: 0.75,
        color: '#c084fc',
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;

    const drawFourPointStar = (
      x: number,
      y: number,
      r: number,
      rot: number,
      color: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      const inner = r * 0.28;
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
        ctx.lineTo(
          Math.cos(angle + Math.PI / 4) * inner,
          Math.sin(angle + Math.PI / 4) * inner
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      smooth.x += (target.x - smooth.x) * 0.16;
      smooth.y += (target.y - smooth.y) * 0.16;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${smooth.x - 190}px, ${smooth.y - 190}px, 0)`;
        glowRef.current.style.opacity = target.active ? '1' : '0';
      }

      ctx.clearRect(0, 0, width, height);

      // Click cosmic shockwave ripples
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const w = shockwaves[i];
        w.radius += (w.maxRadius - w.radius) * 0.14;
        w.alpha -= 0.032;
        if (w.alpha <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, w.alpha);
        ctx.strokeStyle = w.color;
        ctx.shadowColor = w.color;
        ctx.shadowBlur = 14;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy -= 0.015;
        s.rotation += s.spin;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        drawFourPointStar(s.x, s.y, s.size, s.rotation, s.color, s.alpha);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 w-[380px] h-[380px] rounded-full z-20 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(168,85,247,0.12) 35%, rgba(59,130,246,0.04) 60%, transparent 72%)',
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
      />
    </>
  );
};

/* ============================================================================
   3. COSMIC TOP LASER SCROLL PROGRESS BEAM
   ============================================================================ */
export const ScrollProgressBeam: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2.5px] z-50 pointer-events-none bg-transparent"
    >
      <div
        style={{
          transform: `scaleX(${progress})`,
        }}
        className="h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-violet-500 via-cyan-400 to-fuchsia-400 shadow-[0_0_14px_rgba(56,189,248,0.85)] transition-transform duration-75 ease-out"
      />
    </div>
  );
};

/* ============================================================================
   4. SPLIT BRAIN & GLOBE REUNITING LOGO (REVEALS "DAKHLA DIGITAL" ON MERGE)
   ============================================================================ */
export type LogoSplitPhase = 'solid' | 'split' | 'merged';

export const StarburstLogo: React.FC<{
  size?: number;
  autoIntervalMs?: number;
  className?: string;
  showMergeName?: boolean;
  onPhaseChange?: (phase: LogoSplitPhase) => void;
}> = ({
  size = 44,
  autoIntervalMs = 8500,
  className = '',
  showMergeName = false,
  onPhaseChange,
}) => {
  const [phase, setPhase] = useState<LogoSplitPhase>('solid');
  const [mergeKey, setMergeKey] = useState(0);
  const onPhaseChangeRef = useRef(onPhaseChange);
  onPhaseChangeRef.current = onPhaseChange;
  const timersRef = useRef<number[]>([]);
  const runningRef = useRef(false);

  const setSyncedPhase = useCallback((next: LogoSplitPhase) => {
    setPhase(next);
    onPhaseChangeRef.current?.(next);
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runSplitSequence = useCallback(() => {
    if (runningRef.current) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    runningRef.current = true;
    clearTimers();
    setSyncedPhase('split');

    const mergeTimer = window.setTimeout(() => {
      setMergeKey((k) => k + 1);
      setSyncedPhase('merged');
    }, 780);

    const settleTimer = window.setTimeout(() => {
      setSyncedPhase('solid');
      runningRef.current = false;
    }, 2150);

    timersRef.current = [mergeTimer, settleTimer];
  }, [clearTimers, setSyncedPhase]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const initTimer = window.setTimeout(runSplitSequence, 850);
    const loopTimer =
      autoIntervalMs > 0 ? window.setInterval(runSplitSequence, autoIntervalMs) : null;

    return () => {
      clearTimeout(initTimer);
      if (loopTimer) clearInterval(loopTimer);
      clearTimers();
    };
  }, [autoIntervalMs, clearTimers, runSplitSequence]);

  const isSplit = phase === 'split';
  const isMerged = phase === 'merged';
  const splitPx = Math.max(12, Math.round(size * 0.34));

  return (
    <div
      dir="ltr"
      onMouseEnter={runSplitSequence}
      onClick={runSplitSequence}
      style={{
        width: size,
        height: size,
        perspective: '620px',
      }}
      className={`relative shrink-0 select-none ${className}`}
    >
      {/* Plasma energy bridge visible in the gap when Brain & Globe split */}
      <span
        aria-hidden="true"
        style={{
          opacity: isSplit ? 1 : 0,
          transition: 'opacity 260ms ease',
        }}
        className="pointer-events-none absolute inset-y-[-14%] left-1/2 -translate-x-1/2 w-[3px] rounded-full bg-gradient-to-b from-violet-400 via-white to-cyan-300 shadow-[0_0_16px_#38bdf8,0_0_24px_#a855f7]"
      />

      {/* Fusion shockwave ring pulsing right when Brain & Globe reunite */}
      {isMerged && (
        <span
          key={`fusion-${mergeKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-10%] rounded-full border-2 border-cyan-300 shadow-[0_0_26px_rgba(56,189,248,0.9),0_0_40px_rgba(168,85,247,0.7)] animate-fusion-ring"
        />
      )}

      {/* LEFT HALF: AI Neural Brain (dmagh) */}
      <div
        style={{
          transform: isSplit
            ? `translate3d(-${splitPx}px, 0, 14px) rotateY(-24deg) rotateZ(-6deg) scale(1.07)`
            : isMerged
            ? 'translate3d(0, 0, 8px) scale(1.05)'
            : 'translate3d(0, 0, 0) scale(1)',
          transition: isSplit
            ? 'transform 540ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 460ms cubic-bezier(0.22, 1.2, 0.36, 1)',
          filter: isSplit
            ? 'drop-shadow(-4px 0 12px rgba(168, 85, 247, 0.9))'
            : isMerged
            ? 'drop-shadow(0 0 14px rgba(168, 85, 247, 0.75))'
            : 'drop-shadow(0 0 8px rgba(91, 124, 255, 0.45))',
        }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          style={{ clipPath: 'inset(0 49.6% 0 0)' }}
          className="w-full h-full rounded-full overflow-hidden bg-[#070f2e]"
        >
          <img
            src={LOGO_SRC}
            alt="DAKHLA DIGITAL — Brain"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* RIGHT HALF: Illuminated Earth Globe (alkora al ardiya) */}
      <div
        style={{
          transform: isSplit
            ? `translate3d(${splitPx}px, 0, 14px) rotateY(24deg) rotateZ(6deg) scale(1.07)`
            : isMerged
            ? 'translate3d(0, 0, 8px) scale(1.05)'
            : 'translate3d(0, 0, 0) scale(1)',
          transition: isSplit
            ? 'transform 540ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 460ms cubic-bezier(0.22, 1.2, 0.36, 1)',
          filter: isSplit
            ? 'drop-shadow(4px 0 12px rgba(56, 189, 248, 0.9))'
            : isMerged
            ? 'drop-shadow(0 0 14px rgba(56, 189, 248, 0.8))'
            : 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.45))',
        }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          style={{ clipPath: 'inset(0 0 0 49.6%)' }}
          className="w-full h-full rounded-full overflow-hidden bg-[#070f2e]"
        >
          <img
            src={LOGO_SRC}
            alt="DAKHLA DIGITAL — Globe"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Optional standalone floating "DAKHLA DIGITAL" reveal badge on reunion */}
      {showMergeName && isMerged && (
        <div
          key={`badge-${mergeKey}`}
          className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#061036]/95 border border-cyan-300/75 shadow-[0_8px_22px_rgba(0,0,0,0.9),0_0_20px_rgba(56,189,248,0.65)] whitespace-nowrap z-30 animate-logo-name-reveal"
        >
          <span className="font-display font-extrabold text-[10px] tracking-wider text-white">
            DAKHLA <span className="text-dd-gradient">DIGITAL</span>
          </span>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   5. MAGICAL TYPEWRITER TEXT
   ============================================================================ */
export const MagicTypewriter: React.FC<{
  prefix: string;
  accent: string;
  typingSpeedMs?: number;
}> = ({ prefix, accent, typingSpeedMs = 42 }) => {
  const full = `${prefix} ${accent}`;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(full.length);
      return;
    }

    setCount(0);
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setCount(idx);
      if (idx >= full.length) {
        clearInterval(timer);
      }
    }, typingSpeedMs);

    return () => clearInterval(timer);
  }, [full, typingSpeedMs]);

  const prefixLen = prefix.length;
  const typedPrefix = full.slice(0, Math.min(count, prefixLen));
  const typedAccent = count > prefixLen + 1 ? full.slice(prefixLen + 1, count) : '';

  return (
    <span className="inline">
      <span>{typedPrefix}</span>
      {count > prefixLen && <span> </span>}
      {typedAccent && <span className="text-dd-gradient">{typedAccent}</span>}
      <span
        aria-hidden="true"
        className="inline-block w-[2.5px] h-[0.92em] align-middle ms-1 rounded-full bg-cyan-300 shadow-[0_0_12px_#38bdf8] animate-pulse"
      />
    </span>
  );
};

/* ============================================================================
   6. INTERACTIVE 3D MAGNETIC & HOLOGRAPHIC BUTTON / LINK WRAPPERS
   ============================================================================ */
interface MagneticMotionState {
  x: number;
  y: number;
  rx: number;
  ry: number;
  gx: number;
  gy: number;
  hovering: boolean;
  pressed: boolean;
  pulseKey: number;
}

const INITIAL_BTN_MOTION: MagneticMotionState = {
  x: 0,
  y: 0,
  rx: 0,
  ry: 0,
  gx: 50,
  gy: 50,
  hovering: false,
  pressed: false,
  pulseKey: 0,
};

function useMagnetic3DPhysics() {
  const [motion, setMotion] = useState<MagneticMotionState>(INITIAL_BTN_MOTION);

  const updateFromPointer = useCallback((el: HTMLElement | null, clientX: number, clientY: number) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    setMotion((prev) => ({
      ...prev,
      x: (px - 0.5) * 14,
      y: (py - 0.5) * 10,
      rx: (0.5 - py) * 24,
      ry: (px - 0.5) * 24,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    }));
  }, []);

  const pressDown = useCallback(() => {
    setMotion((prev) => ({
      ...prev,
      pressed: true,
      pulseKey: prev.pulseKey + 1,
    }));
  }, []);

  const releaseUp = useCallback(() => {
    setMotion((prev) => ({ ...prev, pressed: false }));
  }, []);

  const reset = useCallback(() => {
    setMotion((prev) => ({
      ...INITIAL_BTN_MOTION,
      pulseKey: prev.pulseKey,
    }));
  }, []);

  const containerStyle: React.CSSProperties = {
    transform: motion.pressed
      ? `perspective(520px) translate3d(${motion.x * 0.65}px, ${motion.y * 0.65 + 3}px, 0) rotateX(${
          motion.rx * 0.6
        }deg) rotateY(${motion.ry * 0.6}deg) scale(0.95)`
      : `perspective(520px) translate3d(${motion.x}px, ${motion.y}px, 0) rotateX(${
          motion.rx
        }deg) rotateY(${motion.ry}deg) scale(${motion.hovering ? 1.07 : 1})`,
    transformStyle: 'preserve-3d',
    transition:
      motion.hovering || motion.pressed
        ? 'transform 95ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 160ms ease'
        : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 280ms ease',
    boxShadow: motion.hovering
      ? `${-motion.ry * 0.45}px ${
          motion.rx * 0.45 + 16
        }px 34px -8px rgba(2, 6, 23, 0.95), 0 0 32px rgba(56, 189, 248, 0.52), inset 0 2px 0 rgba(255,255,255,0.65), inset 0 -4px 0 rgba(15,23,66,0.65)`
      : undefined,
  };

  return {
    motion,
    containerStyle,
    updateFromPointer,
    pressDown,
    releaseUp,
    reset,
  };
}

const Magnetic3DOverlay: React.FC<{
  motion: MagneticMotionState;
  innerClassName?: string;
  children: React.ReactNode;
}> = ({ motion, innerClassName = 'inline-flex items-center justify-center gap-2.5', children }) => (
  <>
    {/* Dynamic 3D Specular Light Dome */}
    <span
      aria-hidden="true"
      style={{
        background: `radial-gradient(circle 105px at ${motion.gx}% ${motion.gy}%, rgba(255,255,255,0.52), rgba(56,189,248,0.28) 42%, rgba(168,85,247,0.16) 62%, transparent 78%)`,
        opacity: motion.hovering ? 1 : 0,
      }}
      className="pointer-events-none absolute inset-0 transition-opacity duration-200"
    />
    {/* Sweeping Glass Shimmer Bar */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-22deg] translate-x-[-100%] group-hover:translate-x-[380%] transition-transform duration-700 ease-out"
    />
    {/* 3D Click Shockwave Flash Inside Button */}
    {motion.pulseKey > 0 && (
      <span
        key={motion.pulseKey}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-cyan-200/80 animate-btn-3d-ripple"
      />
    )}
    {/* Elevated Z-Space Foreground Label + Icon */}
    <span
      style={{
        transform: motion.pressed ? 'translateZ(6px)' : 'translateZ(20px)',
        transition: 'transform 140ms ease-out',
      }}
      className={`relative z-10 drop-shadow-[0_4px_8px_rgba(2,6,23,0.55)] ${innerClassName}`}
    >
      {children}
    </span>
  </>
);

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  innerClassName?: string;
}

export const MagneticMagicButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  innerClassName,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  ...rest
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { motion, containerStyle, updateFromPointer, pressDown, releaseUp, reset } =
    useMagnetic3DPhysics();

  return (
    <button
      ref={btnRef}
      onPointerMove={(e) => {
        if (e.pointerType !== 'touch') {
          updateFromPointer(btnRef.current, e.clientX, e.clientY);
        }
        onPointerMove?.(e);
      }}
      onPointerDown={(e) => {
        pressDown();
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        releaseUp();
        onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        reset();
        onPointerLeave?.(e);
      }}
      style={containerStyle}
      className={`relative overflow-hidden group ${className}`}
      {...rest}
    >
      <Magnetic3DOverlay motion={motion} innerClassName={innerClassName}>
        {children}
      </Magnetic3DOverlay>
    </button>
  );
};

interface MagneticLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  innerClassName?: string;
}

export const MagneticMagicLink: React.FC<MagneticLinkProps> = ({
  children,
  className = '',
  innerClassName,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  ...rest
}) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const { motion, containerStyle, updateFromPointer, pressDown, releaseUp, reset } =
    useMagnetic3DPhysics();

  return (
    <a
      ref={linkRef}
      onPointerMove={(e) => {
        if (e.pointerType !== 'touch') {
          updateFromPointer(linkRef.current, e.clientX, e.clientY);
        }
        onPointerMove?.(e);
      }}
      onPointerDown={(e) => {
        pressDown();
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        releaseUp();
        onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        reset();
        onPointerLeave?.(e);
      }}
      style={containerStyle}
      className={`relative overflow-hidden group ${className}`}
      {...rest}
    >
      <Magnetic3DOverlay motion={motion} innerClassName={innerClassName}>
        {children}
      </Magnetic3DOverlay>
    </a>
  );
};

/* ============================================================================
   7. CINEMATIC SPLIT BRAIN & EARTH GLOBE INTRO SPLASH (REVEALS DAKHLA DIGITAL)
   ============================================================================ */
export const CinematicIntroSplash: React.FC<{
  onComplete: () => void;
}> = ({ onComplete }) => {
  const [stage, setStage] = useState<'split' | 'merged'>('split');
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const mergeTimer = window.setTimeout(() => setStage('merged'), 920);
    const fadeTimer = window.setTimeout(() => setFadingOut(true), 2350);
    const doneTimer = window.setTimeout(() => onComplete(), 2850);
    return () => {
      clearTimeout(mergeTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const isSplit = stage === 'split';
  const isMerged = stage === 'merged';

  return (
    <div
      dir="ltr"
      onClick={() => {
        setFadingOut(true);
        window.setTimeout(onComplete, 320);
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020616] overflow-hidden transition-all duration-500 cursor-pointer ${
        fadingOut ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Film-studio ambient nebulae */}
      <div
        aria-hidden="true"
        className="absolute w-[460px] h-[460px] rounded-full bg-violet-600/28 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="absolute w-[380px] h-[380px] rounded-full bg-cyan-500/22 blur-[120px]"
      />
      {/* Diagonal cinema light flare sweep */}
      <div
        aria-hidden="true"
        className="animate-intro-sweep absolute inset-y-0 w-44 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent blur-xl pointer-events-none"
      />

      {/* Gyroscopic Rings + Brain (Left) & Globe (Right) Splitting & Fusing */}
      <div
        style={{ perspective: '900px' }}
        className="relative flex items-center justify-center w-60 h-60"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-cyan-400/50 border-t-violet-400 shadow-[0_0_45px_rgba(56,189,248,0.45)] animate-spin-slow"
        />
        <div
          aria-hidden="true"
          className="absolute inset-3 rounded-full border border-violet-400/45 border-b-cyan-300 animate-spin-slow"
          style={{ animationDirection: 'reverse', animationDuration: '5s' }}
        />

        {/* Energy seam bridging Brain & Globe while separated */}
        <div
          aria-hidden="true"
          style={{
            opacity: isSplit ? 1 : 0,
            transition: 'opacity 300ms ease',
          }}
          className="absolute h-36 w-[3px] rounded-full bg-gradient-to-b from-violet-400 via-white to-cyan-300 shadow-[0_0_24px_#38bdf8,0_0_32px_#a855f7]"
        />

        {/* Fusion shock ring the moment Brain & Globe reunite */}
        {isMerged && (
          <div
            aria-hidden="true"
            className="absolute w-32 h-32 rounded-full border-2 border-cyan-300 shadow-[0_0_45px_rgba(56,189,248,0.9),0_0_60px_rgba(168,85,247,0.75)] animate-fusion-ring"
          />
        )}

        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-32 h-32"
        >
          {/* Left Half: AI Brain */}
          <div
            style={{
              transform: isSplit
                ? 'translate3d(-44px, 0, 20px) rotateY(-24deg) rotateZ(-6deg) scale(1.06)'
                : 'translate3d(0, 0, 0) rotateY(0deg) rotateZ(0deg) scale(1)',
              transition: isSplit
                ? 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)'
                : 'transform 520ms cubic-bezier(0.22, 1.18, 0.36, 1)',
              filter: isSplit
                ? 'drop-shadow(-8px 0 22px rgba(168,85,247,0.95))'
                : 'drop-shadow(0 0 26px rgba(168,85,247,0.7))',
            }}
            className="absolute inset-0"
          >
            <div
              style={{ clipPath: 'inset(0 49.6% 0 0)' }}
              className="w-full h-full rounded-full overflow-hidden bg-[#070f2e]"
            >
              <img
                src={LOGO_SRC}
                alt="Brain"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Half: Earth Globe */}
          <div
            style={{
              transform: isSplit
                ? 'translate3d(44px, 0, 20px) rotateY(24deg) rotateZ(6deg) scale(1.06)'
                : 'translate3d(0, 0, 0) rotateY(0deg) rotateZ(0deg) scale(1)',
              transition: isSplit
                ? 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)'
                : 'transform 520ms cubic-bezier(0.22, 1.18, 0.36, 1)',
              filter: isSplit
                ? 'drop-shadow(8px 0 22px rgba(56,189,248,0.95))'
                : 'drop-shadow(0 0 26px rgba(56,189,248,0.75))',
            }}
            className="absolute inset-0"
          >
            <div
              style={{ clipPath: 'inset(0 0 0 49.6%)' }}
              className="w-full h-full rounded-full overflow-hidden bg-[#070f2e]"
            >
              <img
                src={LOGO_SRC}
                alt="Globe"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Brand Title "DAKHLA DIGITAL" appears the instant Brain & Globe unite */}
      <div
        className={`mt-5 text-center space-y-2 relative transition-all duration-500 ${
          isMerged ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-4'
        }`}
      >
        <p className="font-display font-extrabold text-3xl sm:text-4xl tracking-wider text-white dd-cinema-text-shadow">
          DAKHLA <span className="text-dd-gradient">DIGITAL</span>
        </p>
        <div className="mx-auto w-40 h-[2px] rounded-full bg-gradient-to-r from-violet-400 via-cyan-300 to-violet-400 shadow-[0_0_16px_#38bdf8]" />
        <p className="text-xs tracking-[0.28em] uppercase text-cyan-300/90">
          Dakhla · Maroc
        </p>
      </div>
    </div>
  );
};

/* ============================================================================
   8. SCROLL-TRIGGERED STAGGERED SECTION REVEAL
   ============================================================================ */
export const RevealSection: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -25px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transform: visible
          ? 'perspective(1200px) rotateX(0deg) translate3d(0, 0, 0) scale(1)'
          : 'perspective(1200px) rotateX(9deg) translate3d(0, 38px, -30px) scale(0.96)',
        opacity: visible ? 1 : 0,
        transitionProperty: 'transform, opacity',
        transitionDelay: `${delayMs}ms`,
        transitionDuration: '760ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={className}
    >
      {children}
    </div>
  );
};

/* ============================================================================
   9. INTERACTIVE 3D HOLOGRAPHIC ROTATING & PRISMATIC GLOW CARD
   ============================================================================ */
interface Magic3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  preserveFill?: boolean;
}

export const Magic3DCard: React.FC<Magic3DCardProps> = ({
  children,
  className = '',
  preserveFill = false,
  onClick,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        transform: `perspective(850px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) translateY(${
          state.active ? -6 : 0
        }px) scale(${state.active ? 1.03 : 1})`,
        transformStyle: 'preserve-3d',
        transition: state.active
          ? 'transform 90ms ease-out, border-color 180ms ease, box-shadow 180ms ease'
          : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), border-color 250ms ease, box-shadow 250ms ease',
        boxShadow: state.active
          ? '0 24px 50px -12px rgba(56, 189, 248, 0.45), 0 0 32px rgba(139, 92, 246, 0.5)'
          : undefined,
      }}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      {/* Dynamic cursor-tracking glowing spotlight */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle 150px at ${state.gx}% ${state.gy}%, rgba(56, 189, 248, 0.32), rgba(168, 85, 247, 0.18) 45%, transparent 75%)`,
          opacity: state.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-10"
      />
      {/* Prismatic holographic sheen ring visible on hover */}
      <div
        aria-hidden="true"
        style={{
          opacity: state.active ? 0.35 : 0,
          background:
            'conic-gradient(from 0deg at 50% 50%, rgba(56,189,248,0.35), rgba(168,85,247,0.35), rgba(232,121,249,0.28), rgba(56,189,248,0.35))',
        }}
        className="pointer-events-none absolute -inset-12 animate-prism-spin transition-opacity duration-300 mix-blend-screen z-10"
      />
      <div
        style={{ transform: 'translateZ(26px)' }}
        className={
          preserveFill
            ? 'relative z-20 w-full h-full'
            : 'relative z-20 w-full h-full flex flex-col items-center justify-between'
        }
      >
        {children}
      </div>
    </div>
  );
};

/* ============================================================================
   10. ANIMATED COUNT-UP NUMBER ON SCROLL
   ============================================================================ */
export const AnimatedCounter: React.FC<{
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}> = ({ target, prefix = '', suffix = '', durationMs = 1200 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVal(target);
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min((now - start) / durationMs, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(target * eased));
            if (t < 1) {
              rafId = requestAnimationFrame(step);
            }
          };
          rafId = requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  );
};

/* ============================================================================
   11. FLOATING PULSING WHATSAPP BUTTON
   ============================================================================ */
export const FloatingWhatsAppButton: React.FC<{
  href: string;
  label: string;
  iconSrc: string;
}> = ({ href, label, iconSrc }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 end-5 z-40 group flex items-center gap-2.5"
    >
      <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-[#07143b]/95 border border-emerald-400/50 text-xs font-semibold text-white shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap">
        {label}
      </span>

      <span className="relative flex items-center justify-center w-14 h-14 animate-float-wa">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-emerald-400/45 animate-wa-ring"
        />
        <span
          style={{
            boxShadow:
              'inset 0 2px 2px rgba(255,255,255,0.62), inset 0 -4px 4px rgba(6,78,59,0.75), 0 18px 36px rgba(0,0,0,0.92), 0 0 32px rgba(16,185,129,0.68)',
          }}
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-700 border-2 border-emerald-200/80 flex items-center justify-center p-2.5 group-hover:scale-110 transition-transform"
        >
          <img
            src={iconSrc}
            alt="WhatsApp"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain drop-shadow"
          />
        </span>
      </span>
    </a>
  );
};
