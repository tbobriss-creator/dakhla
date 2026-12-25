import React, { useState, useEffect, useRef, useId } from 'react';
import {
  LOGO_SRC,
  KITE_PHOTO_SRC,
  BOUTIQUE_PHOTO_SRC,
  OYSTER_PHOTO_SRC,
  DAKHLA_BAY_SIGN_SRC,
  CARS_4X4_SRC,
  HOTEL_RIAD_SRC,
  HERO_BG_SLIDES,
  SOCIAL_ICONS,
  SOCIAL_LINKS,
  ServiceItem,
  SiteContent,
} from '../data/siteData';
import { ThreeHeroBackdrop } from './ThreeHeroBackdrop';
import {
  StarburstLogo,
  LogoSplitPhase,
  MagneticMagicButton,
  MagneticMagicLink,
} from './MagicEffects';

function useRotatingIndex(
  length: number,
  intervalMs = 4500,
  initial = 0
): [number, React.Dispatch<React.SetStateAction<number>>] {
  const [idx, setIdx] = useState(initial);

  useEffect(() => {
    if (length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [length, intervalMs]);

  return [idx, setIdx];
}

export const BrandLockup: React.FC<{
  compact?: boolean;
  onClick?: () => void;
}> = ({ compact = false, onClick }) => {
  const [logoPhase, setLogoPhase] = useState<LogoSplitPhase>('solid');

  const textTransitionCls =
    logoPhase === 'split'
      ? 'opacity-15 scale-90 -translate-x-2 blur-[2px]'
      : logoPhase === 'merged'
      ? 'opacity-100 scale-105 translate-x-0 blur-0 drop-shadow-[0_0_16px_rgba(56,189,248,0.85)]'
      : 'opacity-100 scale-100 translate-x-0 blur-0';

  return (
    <button
      type="button"
      onClick={onClick}
      dir="ltr"
      className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg shrink-0"
    >
      <StarburstLogo
        size={42}
        autoIntervalMs={compact ? 0 : 9500}
        onPhaseChange={setLogoPhase}
      />
      {compact ? (
        <div
          className={`flex items-center gap-1.5 font-display font-bold tracking-wide text-lg whitespace-nowrap dd-cinema-text-shadow transition-all duration-400 ${textTransitionCls}`}
        >
          <span className="text-white">DAKHLA</span>
          <span className="text-dd-gradient">DIGITAL</span>
        </div>
      ) : (
        <div
          className={`flex flex-col leading-[0.98] font-display font-bold tracking-wide whitespace-nowrap dd-cinema-text-shadow transition-all duration-400 ${textTransitionCls}`}
        >
          <span className="text-[19px] text-white">DAKHLA</span>
          <span className="text-[18px] text-dd-gradient">DIGITAL</span>
        </div>
      )}
    </button>
  );
};

export const CosmicAmbientWaves: React.FC = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      }
      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
      targetX = -nx * 24;
      targetY = -ny * 18;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Receding 3D cyber-horizon grid floor */}
      <div className="absolute inset-x-[-20%] bottom-[-18%] h-[62%] overflow-hidden opacity-55">
        <div className="w-full h-[180%] dd-3d-horizon-grid" />
      </div>

      {/* Subtle dot-matrix depth plane */}
      <div className="absolute inset-0 dd-particle-grid opacity-50" />

      {/* Mouse-reactive 3D drifting nebula parallax layer */}
      <div ref={parallaxRef} className="absolute inset-[-4%] will-change-transform">
        <div
          className="animate-nebula-a absolute -top-36 left-[4%] w-[680px] h-[480px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.34) 0%, rgba(109, 40, 217, 0.12) 45%, transparent 72%)',
          }}
        />
        <div
          className="animate-nebula-b absolute top-10 right-[0%] w-[620px] h-[480px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.32) 0%, rgba(56, 189, 248, 0.1) 45%, transparent 72%)',
          }}
        />
        <div
          className="animate-nebula-c absolute bottom-[-120px] left-[22%] w-[740px] h-[380px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.22) 0%, rgba(168, 85, 247, 0.08) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Cinematic perimeter depth shadow */}
      <div className="absolute inset-0 dd-cinema-vignette" />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-65"
      >
        <defs>
          <linearGradient id="waveGlowL" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveGlowR" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 440 Q260 390 540 480 T1480 430"
          fill="none"
          stroke="url(#waveGlowL)"
          strokeWidth="1.8"
          strokeDasharray="18 12"
          className="animate-wave-dash"
        />
        <path
          d="M-60 465 Q300 420 620 495 T1480 460"
          fill="none"
          stroke="url(#waveGlowR)"
          strokeWidth="1.3"
          strokeDasharray="6 10"
          className="animate-wave-dash"
        />
        <path
          d="M-40 840 Q320 710 680 860"
          fill="none"
          stroke="url(#waveGlowL)"
          strokeWidth="2.4"
        />
        <path
          d="M1480 830 Q1120 700 760 865"
          fill="none"
          stroke="url(#waveGlowR)"
          strokeWidth="2.4"
        />
      </svg>
    </div>
  );
};

/* ============================================================================
   BESPOKE SCULPTED 3D SERVICE ICON EMBLEMS
   Multi-layer volumetric SVGs with specular bevels, depth extrusion & floor glow
   ============================================================================ */
export const ServiceIconBadge: React.FC<{
  iconKey: ServiceItem['iconKey'];
  size?: 'sm' | 'md';
}> = ({ iconKey, size = 'md' }) => {
  const uid = useId().replace(/:/g, '');
  const boxSize = size === 'sm' ? 'w-14 h-14' : 'w-16 h-16';
  const svgSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  switch (iconKey) {
    case 'logo':
      return (
        <div
          className={`${boxSize} dd-icon-plinth rounded-2xl border border-violet-400/45 flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute -bottom-2 w-9 h-3 rounded-full bg-cyan-400/40 blur-md" />
          <svg viewBox="0 0 48 48" className={`${svgSize} drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]`} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-nib`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67e8f9" />
                <stop offset="52%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id={`${uid}-bevel`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            {/* 3D Orbital Halo */}
            <ellipse cx="24" cy="28" rx="17" ry="6.5" transform="rotate(-18 24 28)" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeOpacity="0.65" />
            {/* Extruded Nib Shadow Base */}
            <path d="M24 7L35 23L29 37H19L13 23L24 7Z" transform="translate(1.5, 2)" fill="#040924" fillOpacity="0.7" />
            {/* 3D Sculpted Pen Nib */}
            <path d="M24 6L35 22.5L29 36H19L13 22.5L24 6Z" fill={`url(#${uid}-nib)`} stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" strokeLinejoin="round" />
            {/* Specular Split Facet */}
            <path d="M24 6L24 36H19L13 22.5L24 6Z" fill={`url(#${uid}-bevel)`} fillOpacity="0.35" />
            <circle cx="24" cy="22" r="3" fill="#061036" stroke="#67e8f9" strokeWidth="1.3" />
            <rect x="17" y="36" width="14" height="5" rx="2" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.1" />
            <circle cx="37" cy="12" r="2.2" fill="#f0abfc" />
          </svg>
        </div>
      );

    case 'web':
      return (
        <div
          className={`${boxSize} dd-icon-plinth rounded-2xl border border-cyan-400/45 flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute -bottom-2 w-9 h-3 rounded-full bg-sky-400/45 blur-md" />
          <svg viewBox="0 0 48 48" className={`${svgSize} drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]`} aria-hidden="true">
            <defs>
              <radialGradient id={`${uid}-sphere`} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="45%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </radialGradient>
            </defs>
            {/* 3D Browser Glass Frame Backplate */}
            <rect x="7" y="10" width="34" height="27" rx="5.5" transform="translate(1.5, 2)" fill="#03071e" fillOpacity="0.75" />
            <rect x="6" y="9" width="34" height="27" rx="5.5" fill="rgba(15, 29, 82, 0.9)" stroke="#38bdf8" strokeWidth="1.4" />
            <path d="M6 15H40" stroke="rgba(125,211,252,0.45)" strokeWidth="1.2" />
            <circle cx="11" cy="12" r="1.2" fill="#f472b6" />
            <circle cx="15" cy="12" r="1.2" fill="#fbbf24" />
            <circle cx="19" cy="12" r="1.2" fill="#34d399" />
            {/* 3D Metallic Sphere Popping Out */}
            <circle cx="24" cy="27" r="10.5" fill={`url(#${uid}-sphere)`} stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
            <ellipse cx="24" cy="27" rx="4.5" ry="10.5" fill="none" stroke="rgba(224,242,254,0.75)" strokeWidth="1.1" />
            <path d="M14 27H34" stroke="rgba(224,242,254,0.75)" strokeWidth="1.1" />
            <ellipse cx="20.5" cy="22.5" rx="3" ry="1.6" transform="rotate(-25 20.5 22.5)" fill="#ffffff" fillOpacity="0.65" />
          </svg>
        </div>
      );

    case 'shop':
      return (
        <div
          className={`${boxSize} dd-icon-plinth rounded-2xl border border-fuchsia-400/45 flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute -bottom-2 w-9 h-3 rounded-full bg-fuchsia-400/45 blur-md" />
          <svg viewBox="0 0 48 48" className={`${svgSize} drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]`} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bag`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f0abfc" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            {/* Extruded 3D Side Slab */}
            <path d="M35 16L40 20V38L34 41L35 16Z" fill="#31105f" stroke="#a855f7" strokeWidth="1" />
            {/* Main Front Bag Body */}
            <rect x="9" y="16" width="26" height="25" rx="4" fill={`url(#${uid}-bag)`} stroke="rgba(255,255,255,0.55)" strokeWidth="1.3" />
            {/* 3D Handle */}
            <path d="M16 16V12.5C16 9.5 18.7 7 22 7C25.3 7 28 9.5 28 12.5V16" fill="none" stroke="#67e8f9" strokeWidth="2.4" strokeLinecap="round" />
            {/* Specular Glass Highlight */}
            <path d="M12 20H32" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
            {/* Floating Star Spark */}
            <path d="M22 23L23.6 27.4L28 29L23.6 30.6L22 35L20.4 30.6L16 29L20.4 27.4Z" fill="#ffffff" />
          </svg>
        </div>
      );

    case 'mobile':
      return (
        <div
          className={`${boxSize} dd-icon-plinth rounded-2xl border border-cyan-400/45 flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute -bottom-2 w-9 h-3 rounded-full bg-cyan-400/45 blur-md" />
          <svg viewBox="0 0 48 48" className={`${svgSize} drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]`} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-phone`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="60%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
            </defs>
            {/* 3D Chassis Extrusion Depth */}
            <rect x="15" y="7" width="21" height="35" rx="4.5" transform="translate(2.5, 2)" fill="#060c29" stroke="#38bdf8" strokeOpacity="0.4" />
            <rect x="13" y="6" width="21" height="35" rx="4.5" fill={`url(#${uid}-phone)`} stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" />
            {/* Screen Inset */}
            <rect x="16" y="11" width="15" height="23" rx="2.5" fill="#040a24" />
            {/* Floating Holographic Cube Inside Phone */}
            <polygon points="23.5,15 29,18.2 23.5,21.5 18,18.2" fill="#67e8f9" />
            <polygon points="18,18.2 23.5,21.5 23.5,28 18,24.7" fill="#6366f1" />
            <polygon points="29,18.2 23.5,21.5 23.5,28 29,24.7" fill="#a855f7" />
            <rect x="20" y="37" width="7" height="1.6" rx="0.8" fill="#67e8f9" />
          </svg>
        </div>
      );

    case 'instagram':
      return (
        <div
          className={`${boxSize} rounded-2xl border border-pink-400/55 flex items-center justify-center relative overflow-hidden p-2`}
          style={{
            background:
              'linear-gradient(155deg, rgba(190, 24, 93, 0.35) 0%, rgba(15, 23, 66, 0.94) 100%)',
            boxShadow:
              'inset 0 1.5px 0 rgba(255,255,255,0.38), inset 0 -3px 0 rgba(2,6,23,0.85), 0 14px 28px -6px rgba(0,0,0,0.92), 0 0 26px rgba(236,72,153,0.38)',
          }}
        >
          <div className="absolute inset-x-2 top-0 h-1/2 rounded-t-xl bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
          <img
            src={SOCIAL_ICONS.instagram}
            alt="Instagram"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)] relative z-10"
          />
        </div>
      );

    case 'video':
      return (
        <div
          className={`${boxSize} dd-icon-plinth rounded-2xl border border-indigo-400/45 flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute -bottom-2 w-9 h-3 rounded-full bg-violet-400/45 blur-md" />
          <svg viewBox="0 0 48 48" className={`${svgSize} drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]`} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-vid`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
              <linearGradient id={`${uid}-play`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#67e8f9" />
              </linearGradient>
            </defs>
            {/* 3D Clapperboard Depth */}
            <rect x="8" y="15" width="32" height="24" rx="4.5" transform="translate(2, 2)" fill="#040822" />
            <rect x="7" y="14" width="32" height="24" rx="4.5" fill={`url(#${uid}-vid)`} stroke="rgba(255,255,255,0.55)" strokeWidth="1.3" />
            {/* Tilted Top Clapper Arm */}
            <rect x="7" y="8" width="31" height="5.5" rx="2.2" transform="rotate(-8 7 12)" fill="#38bdf8" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
            <path d="M13 8.5L16 13M21 7.5L24 12M29 6.5L32 11" stroke="#0b133d" strokeWidth="2.2" strokeLinecap="round" />
            {/* Pop-Out 3D Play Prism */}
            <path d="M19.5 21.5L30.5 27L19.5 32.5Z" fill={`url(#${uid}-play)`} stroke="#38bdf8" strokeWidth="1" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 'page':
      return (
        <div
          className={`${boxSize} dd-icon-plinth rounded-2xl border border-cyan-400/45 flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute -bottom-2 w-9 h-3 rounded-full bg-emerald-400/40 blur-md" />
          <svg viewBox="0 0 48 48" className={`${svgSize} drop-shadow-[0_6px_12px_rgba(0,0,0,0.85)]`} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bar1`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#312e81" />
              </linearGradient>
              <linearGradient id={`${uid}-bar2`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
              <linearGradient id={`${uid}-bar3`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            {/* 3D Pedestal Bars */}
            <rect x="8" y="27" width="7" height="13" rx="2" fill={`url(#${uid}-bar1)`} stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <rect x="19.5" y="21" width="7" height="19" rx="2" fill={`url(#${uid}-bar2)`} stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
            <rect x="31" y="13" width="7" height="27" rx="2" fill={`url(#${uid}-bar3)`} stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            {/* Ascending Holographic Comet Trend */}
            <path d="M9 21L21 15L35 7" fill="none" stroke="#f0abfc" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M29 6.5H36V13.5" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
  }
};

export const HeroVisualShowcase: React.FC<{
  homeText: SiteContent['home'];
  onSelectServiceById?: (serviceId: string) => void;
}> = ({ homeText, onSelectServiceById }) => {
  const [slideIdx, setSlideIdx] = useRotatingIndex(HERO_BG_SLIDES.length, 4500, 0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  const motionRef = useRef({
    targetRx: 0,
    targetRy: 0,
    currRx: 0,
    currRy: 0,
    currZ: 0,
    hovering: false,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragBaseRx: 0,
    dragBaseRy: 0,
    nx: 0,
    ny: 0,
    smoothNx: 0,
    smoothNy: 0,
  });

  useEffect(() => {
    let rafId = 0;
    let isVisible = true;
    const start = performance.now();

    const tick = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const t = (now - start) * 0.001;
      const m = motionRef.current;

      // Ambient 3D floating breathing motion when idle
      const idleRx = Math.cos(t * 0.85) * 3.2;
      const idleRy = Math.sin(t * 0.72) * 5.2;
      const floatY = Math.sin(t * 1.15) * 6;

      const goalRx = m.dragging
        ? m.targetRx
        : m.hovering
        ? m.targetRx + idleRx * 0.25
        : idleRx;
      const goalRy = m.dragging
        ? m.targetRy
        : m.hovering
        ? m.targetRy + idleRy * 0.25
        : idleRy;
      const goalZ = m.dragging ? 18 : m.hovering ? 10 : 0;

      const lerp = m.dragging ? 0.22 : 0.095;
      m.currRx += (goalRx - m.currRx) * lerp;
      m.currRy += (goalRy - m.currRy) * lerp;
      m.currZ += (goalZ - m.currZ) * 0.1;

      const targetNx = m.hovering || m.dragging ? m.nx : Math.sin(t * 0.72) * 0.24;
      const targetNy = m.hovering || m.dragging ? m.ny : Math.cos(t * 0.85) * 0.18;
      m.smoothNx += (targetNx - m.smoothNx) * 0.1;
      m.smoothNy += (targetNy - m.smoothNy) * 0.1;

      if (rigRef.current) {
        rigRef.current.style.transform = `translate3d(0, ${floatY.toFixed(
          2
        )}px, ${m.currZ.toFixed(1)}px) rotateX(${m.currRx.toFixed(2)}deg) rotateY(${m.currRy.toFixed(
          2
        )}deg)`;
      }

      if (phoneRef.current) {
        const px = m.smoothNx * 14;
        const py = m.smoothNy * 8;
        const pRy = -m.smoothNx * 6;
        const pRx = m.smoothNy * 5;
        phoneRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(
          1
        )}px, 78px) rotateY(${pRy.toFixed(2)}deg) rotateX(${pRx.toFixed(2)}deg)`;
      }

      if (glareRef.current) {
        const gx = 50 + m.smoothNx * 38;
        const gy = 50 + m.smoothNy * 32;
        glareRef.current.style.background = `radial-gradient(circle 250px at ${gx.toFixed(
          1
        )}% ${gy.toFixed(
          1
        )}%, rgba(56,189,248,0.28), rgba(168,85,247,0.16) 44%, transparent 74%)`;
      }

      if (stageRef.current) {
        stageRef.current.style.setProperty('--hx', m.smoothNx.toFixed(3));
        stageRef.current.style.setProperty('--hy', m.smoothNy.toFixed(3));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    let observer: IntersectionObserver | null = null;
    if (stageRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          if (isVisible) startLoop();
        },
        { threshold: 0.01 }
      );
      observer.observe(stageRef.current);
    }

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const updatePointerCoords = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
    pointerRef.current = { x: nx, y: ny };
    motionRef.current.nx = nx;
    motionRef.current.ny = ny;
    return { nx, ny };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow interactive buttons/links inside hero showcase to click normally
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;

    const m = motionRef.current;
    m.dragging = true;
    m.hovering = true;
    m.dragStartX = e.clientX;
    m.dragStartY = e.clientY;
    m.dragBaseRx = m.currRx;
    m.dragBaseRy = m.currRy;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const coords = updatePointerCoords(e.clientX, e.clientY);
    const m = motionRef.current;

    if (m.dragging) {
      const dx = e.clientX - m.dragStartX;
      const dy = e.clientY - m.dragStartY;
      m.targetRy = Math.max(-38, Math.min(38, m.dragBaseRy + dx * 0.22));
      m.targetRx = Math.max(-24, Math.min(24, m.dragBaseRx - dy * 0.18));
      return;
    }

    if (coords) {
      m.hovering = true;
      m.targetRx = -coords.ny * 13.5;
      m.targetRy = coords.nx * 17.5;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const m = motionRef.current;
    if (m.dragging) {
      m.dragging = false;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      const coords = updatePointerCoords(e.clientX, e.clientY);
      if (coords) {
        m.targetRx = -coords.ny * 13.5;
        m.targetRy = coords.nx * 17.5;
      }
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    const m = motionRef.current;
    m.dragging = false;
    m.hovering = false;
    m.targetRx = 0;
    m.targetRy = 0;
    m.nx = 0;
    m.ny = 0;
  };

  return (
    <div
      ref={stageRef}
      dir="ltr"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: '1350px', '--hx': '0', '--hy': '0' } as React.CSSProperties}
      className="relative w-full min-h-[380px] sm:min-h-[450px] lg:min-h-[485px] flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* Seamless rotating Dakhla coastal background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none dd-hero-image-mask overflow-hidden"
      >
        {HERO_BG_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === slideIdx ? 'opacity-45 scale-105' : 'opacity-0 scale-100'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030718]/55 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030718]/55 via-transparent to-[#030718]/25" />
      </div>

      {/* Real-time 3D WebGL Hologram Core & Swirling Particle Field */}
      <ThreeHeroBackdrop pointerRef={pointerRef} />

      {/* Grounding Volumetric Cinema Floor Shadow Pool under 3D Devices */}
      <div
        aria-hidden="true"
        style={{
          transform: 'translate3d(calc(var(--hx) * -14px), 0, -40px)',
        }}
        className="absolute bottom-2 w-[82%] max-w-[490px] h-14 rounded-[100%] bg-black/85 blur-2xl pointer-events-none"
      />

      {/* Luminous orbital rings reacting in 3D Z-space */}
      <div
        aria-hidden="true"
        style={{
          transform:
            'translate3d(calc(var(--hx) * -10px), calc(var(--hy) * -6px), -22px) rotateX(68deg) rotate(-6deg)',
        }}
        className="absolute w-[92%] max-w-[540px] h-[220px] bottom-6 rounded-[100%] border-2 border-cyan-400/65 shadow-[0_0_50px_rgba(34,211,238,0.45),inset_0_0_32px_rgba(139,92,246,0.35)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{
          transform:
            'translate3d(calc(var(--hx) * 8px), calc(var(--hy) * 5px), 8px) rotateX(64deg) rotate(3deg)',
        }}
        className="absolute w-[82%] max-w-[480px] h-[175px] bottom-10 rounded-[100%] border border-violet-400/50 shadow-[0_0_35px_rgba(139,92,246,0.4)] pointer-events-none"
      />

      {/* Interactive 3D Orbiting & Parallax Stage: Laptop + Smartphone + Floating 3D Icons */}
      <div
        ref={rigRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 flex items-end justify-center w-full max-w-[560px] px-4 pt-8 pb-6"
      >
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl"
        />

        {/* 3D Extruded Laptop Unit */}
        <div
          style={{ transform: 'translateZ(26px)', transformStyle: 'preserve-3d' }}
          className="relative w-[84%] sm:w-[78%] -translate-x-4 sm:-translate-x-6"
        >
          {/* Laptop Backplate Thickness Edge (visible on 3D rotation) */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-10px)' }}
            className="absolute inset-0 rounded-t-2xl bg-[#04091e] border border-cyan-400/35 shadow-[0_24px_55px_rgba(0,0,0,0.95)]"
          />

          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative rounded-t-2xl border-2 border-slate-300/65 bg-[#071130] p-1.5 shadow-[0_36px_80px_rgba(0,0,0,0.95),0_0_52px_rgba(59,130,246,0.46)]"
          >
            <div
              style={{ transformStyle: 'preserve-3d' }}
              className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#040c24] dd-holo-sweep"
            >
              {HERO_BG_SLIDES.map((slide, idx) => (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    idx === slideIdx ? 'opacity-85 scale-[1.03]' : 'opacity-0 scale-100'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-r from-[#050d2a]/92 via-[#081744]/50 to-transparent" />

              {/* Floating Screen Glass Overlay Content popping forward in Z-space */}
              <div
                style={{ transform: 'translateZ(24px)', transformStyle: 'preserve-3d' }}
                className="absolute inset-0 p-3.5 sm:p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-white/90">
                  <div className="flex items-center gap-1.5 font-display font-bold">
                    <img
                      src={LOGO_SRC}
                      alt="DD"
                      referrerPolicy="no-referrer"
                      className="w-4 h-4 rounded-full object-cover ring-1 ring-cyan-300/60"
                    />
                    <span>DAKHLA DIGITAL</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {HERO_BG_SLIDES.map((slide, i) => (
                      <button
                        key={slide.src}
                        type="button"
                        aria-label={slide.alt}
                        onClick={() => setSlideIdx(i)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          i === slideIdx
                            ? 'w-4 bg-cyan-300 shadow-[0_0_10px_#38bdf8]'
                            : 'w-1.5 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div
                  style={{ transform: 'translateZ(22px)', transformStyle: 'preserve-3d' }}
                  className="max-w-[76%]"
                >
                  <p className="font-display italic font-bold text-2xl sm:text-3xl text-white tracking-tight drop-shadow-[0_10px_18px_rgba(0,0,0,0.95)]">
                    Dakhla
                  </p>
                  <p className="text-[10px] sm:text-xs text-sky-100/95 mt-0.5 drop-shadow">
                    {homeText.laptopTagline}
                  </p>
                  <MagneticMagicButton
                    type="button"
                    onClick={() => onSelectServiceById?.('site-web')}
                    className="inline-flex items-center mt-2.5 px-3.5 py-1.5 rounded-full bg-dd-btn text-[10px] sm:text-[11px] font-semibold text-white cursor-pointer"
                  >
                    {homeText.laptopBtn}
                  </MagneticMagicButton>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Tilted Aluminum Keyboard Deck & Trackpad */}
          <div
            style={{
              transform: 'rotateX(56deg) translateY(-2px)',
              transformOrigin: 'top center',
            }}
            className="h-5 mx-[-4%] rounded-b-xl bg-gradient-to-b from-slate-200 via-slate-400 to-slate-700 border-t border-white/60 shadow-[0_22px_40px_rgba(0,0,0,0.95)] flex flex-col items-center justify-between py-1"
          >
            <div className="w-[74%] h-1.5 rounded-sm bg-slate-900/70" />
            <div className="w-16 h-1 rounded-full bg-slate-800/85" />
          </div>
        </div>

        {/* Overlapping 3D Smartphone Mockup with Deep Parallax & Extruded Edge */}
        <div
          ref={phoneRef}
          style={{
            transform: 'translate3d(0px, 0px, 78px)',
            transformStyle: 'preserve-3d',
          }}
          className="relative z-20 -ml-16 sm:-ml-20 mb-[-6px] w-[118px] sm:w-[146px]"
        >
          {/* Phone Metallic Thickness Backplate */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-9px)' }}
            className="absolute inset-0 rounded-[22px] bg-[#040920] border border-violet-400/50 shadow-[0_20px_45px_rgba(0,0,0,0.95)]"
          />

          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative rounded-[22px] border-[3px] border-slate-300/85 bg-[#050d28] p-1.5 shadow-[0_34px_75px_rgba(0,0,0,0.96),0_0_45px_rgba(139,92,246,0.62)]"
          >
            <div className="w-10 h-1 rounded-full bg-slate-700 mx-auto mb-1" />
            <div
              style={{ transformStyle: 'preserve-3d' }}
              className="rounded-[15px] overflow-hidden bg-gradient-to-b from-[#0b1b4a] to-[#060f2d] aspect-[9/17] flex flex-col justify-between dd-holo-sweep"
            >
              <div className="relative h-[52%] overflow-hidden">
                {HERO_BG_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                      idx === slideIdx ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b4a] via-transparent to-black/30" />
              </div>
              <div
                style={{ transform: 'translateZ(18px)' }}
                className="p-2 space-y-1.5"
              >
                <div className="flex items-center justify-between text-[8px] text-cyan-300 font-semibold">
                  <span>{homeText.phoneClients}</span>
                  <span>{homeText.phoneLive}</span>
                </div>
                <div className="flex items-end gap-1 h-10 pt-1 px-1 rounded-lg bg-[#0d2259]/90 border border-blue-400/30 shadow-inner">
                  <div className="flex-1 h-3 rounded-t bg-blue-500/70" />
                  <div className="flex-1 h-5 rounded-t bg-indigo-400/80" />
                  <div className="flex-1 h-4 rounded-t bg-violet-400/80" />
                  <div className="flex-1 h-7 rounded-t bg-cyan-400/90" />
                  <div className="flex-1 h-9 rounded-t bg-gradient-to-t from-violet-500 to-cyan-300" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Sculpted Floating 3D App Emblems in Deep Z-Space with Independent Parallax */}
        <div
          style={{
            transform: 'translate3d(calc(var(--hx) * 18px), calc(var(--hy) * 14px), 88px)',
          }}
          className="absolute left-0 sm:left-2 top-14 sm:top-16 z-30"
        >
          <MagneticMagicButton
            type="button"
            title="Design Instagram"
            aria-label="Design Instagram"
            onClick={() => onSelectServiceById?.('design-instagram')}
            className="animate-float-slow w-12 h-12 rounded-2xl dd-icon-plinth border border-pink-400/65 p-1.5 shadow-[0_18px_36px_rgba(0,0,0,0.92),0_0_28px_rgba(236,72,153,0.55)] cursor-pointer"
          >
            <img
              src={SOCIAL_ICONS.instagram}
              alt="Instagram"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain drop-shadow"
            />
          </MagneticMagicButton>
        </div>

        <div
          style={{
            transform: 'translate3d(calc(var(--hx) * 14px), calc(var(--hy) * -12px), 96px)',
          }}
          className="absolute left-2 sm:left-5 bottom-12 z-30"
        >
          <MagneticMagicButton
            type="button"
            title="Boutique en Ligne"
            aria-label="Boutique en Ligne"
            onClick={() => onSelectServiceById?.('boutique-en-ligne')}
            className="animate-float-reverse w-12 h-12 rounded-2xl dd-btn-3d-glass border-fuchsia-400/60 shadow-[0_18px_36px_rgba(0,0,0,0.92),0_0_28px_rgba(168,85,247,0.55)] flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 drop-shadow" aria-hidden="true">
              <rect x="4" y="8" width="16" height="13" rx="3" fill="#a855f7" stroke="#f0abfc" strokeWidth="1.2" />
              <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </MagneticMagicButton>
        </div>

        <div
          style={{
            transform: 'translate3d(calc(var(--hx) * -18px), calc(var(--hy) * 14px), 92px)',
          }}
          className="absolute right-2 sm:right-5 top-10 sm:top-12 z-30"
        >
          <MagneticMagicLink
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp"
            aria-label="WhatsApp"
            innerClassName="w-full h-full flex items-center justify-center"
            className="animate-float-slow block w-12 h-12 rounded-2xl dd-icon-plinth border border-emerald-400/65 p-1.5 shadow-[0_18px_36px_rgba(0,0,0,0.92),0_0_28px_rgba(16,185,129,0.55)]"
          >
            <img
              src={SOCIAL_ICONS.whatsapp}
              alt="WhatsApp"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain drop-shadow"
            />
          </MagneticMagicLink>
        </div>

        <div
          style={{
            transform: 'translate3d(calc(var(--hx) * -16px), calc(var(--hy) * -14px), 104px)',
          }}
          className="absolute right-0 sm:right-2 bottom-10 z-30"
        >
          <MagneticMagicButton
            type="button"
            title="Site Web"
            aria-label="Site Web"
            onClick={() => onSelectServiceById?.('site-web')}
            className="animate-float-reverse w-12 h-12 rounded-2xl dd-btn-3d-glass border-cyan-300/65 shadow-[0_18px_36px_rgba(0,0,0,0.92),0_0_28px_rgba(56,189,248,0.58)] flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 drop-shadow" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" fill="#2563eb" stroke="#67e8f9" strokeWidth="1.4" />
              <ellipse cx="12" cy="12" rx="3.8" ry="8.5" fill="none" stroke="#e0f2fe" strokeWidth="1.1" />
              <path d="M4 12H20" stroke="#e0f2fe" strokeWidth="1.1" />
            </svg>
          </MagneticMagicButton>
        </div>

        <div
          style={{
            transform: 'translate3d(calc(var(--hx) * 12px), calc(var(--hy) * 16px), 78px)',
          }}
          className="absolute left-1/3 -top-2 z-30"
        >
          <MagneticMagicButton
            type="button"
            title="Vidéo Publicitaire"
            aria-label="Vidéo Publicitaire"
            onClick={() => onSelectServiceById?.('video-publicitaire')}
            className="animate-orbit-3d w-11 h-11 rounded-2xl dd-btn-3d-glass border-fuchsia-300/65 shadow-[0_18px_36px_rgba(0,0,0,0.92),0_0_28px_rgba(192,132,252,0.62)] flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 drop-shadow" aria-hidden="true">
              <polygon points="7,5 20,12 7,19" fill="#f0abfc" stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </MagneticMagicButton>
        </div>

        <div
          style={{
            transform: 'translate3d(calc(var(--hx) * -14px), calc(var(--hy) * -16px), 108px)',
          }}
          className="absolute right-1/4 -bottom-1 z-30"
        >
          <MagneticMagicButton
            type="button"
            title="Gestion de Page"
            aria-label="Gestion de Page"
            onClick={() => onSelectServiceById?.('gestion-de-page')}
            className="animate-orbit-3d w-11 h-11 rounded-2xl dd-btn-3d-glass border-cyan-200/65 shadow-[0_18px_36px_rgba(0,0,0,0.92),0_0_28px_rgba(34,211,238,0.6)] flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 drop-shadow" aria-hidden="true">
              <rect x="4" y="13" width="4" height="7" rx="1" fill="#818cf8" />
              <rect x="10" y="9" width="4" height="11" rx="1" fill="#38bdf8" />
              <rect x="16" y="4" width="4" height="16" rx="1" fill="#a5f3fc" />
            </svg>
          </MagneticMagicButton>
        </div>
      </div>
    </div>
  );
};

export const SectorCardVisual: React.FC<{
  sectorKey: 'commerce' | 'hotel' | 'car' | 'ecommerce';
}> = ({ sectorKey }) => {
  switch (sectorKey) {
    case 'commerce':
      return (
        <img
          src={BOUTIQUE_PHOTO_SRC}
          alt="Commerces à Dakhla"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      );
    case 'hotel':
      return (
        <img
          src={HOTEL_RIAD_SRC}
          alt="Hôtels et Riads à Dakhla"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      );
    case 'car':
      return (
        <img
          src={CARS_4X4_SRC}
          alt="Location de Voitures à Dakhla"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      );
    case 'ecommerce':
      return (
        <img
          src={OYSTER_PHOTO_SRC}
          alt="E-commerce à Dakhla"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      );
  }
};

/* Sculpted 3D Mini SVG Sector Emblems */
export const SectorBadgeIcon: React.FC<{
  sectorKey: 'commerce' | 'hotel' | 'car' | 'ecommerce';
}> = ({ sectorKey }) => {
  switch (sectorKey) {
    case 'commerce':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 drop-shadow" aria-hidden="true">
          <rect x="4" y="8" width="16" height="12" rx="2.5" fill="#a855f7" stroke="#f0abfc" strokeWidth="1.2" />
          <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="#67e8f9" strokeWidth="1.8" />
        </svg>
      );
    case 'hotel':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 drop-shadow" aria-hidden="true">
          <path d="M3 14h18v5H3z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
          <path d="M5 10h6a3 3 0 0 1 3 3v1H5v-4z" fill="#818cf8" />
          <circle cx="7.5" cy="11.5" r="1.4" fill="#ffffff" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 drop-shadow" aria-hidden="true">
          <path d="M5 11l2.5-4.5h9L19 11v6H5v-6z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
          <circle cx="8" cy="17.5" r="2" fill="#0f172a" stroke="#67e8f9" strokeWidth="1.2" />
          <circle cx="16" cy="17.5" r="2" fill="#0f172a" stroke="#67e8f9" strokeWidth="1.2" />
        </svg>
      );
    case 'ecommerce':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 drop-shadow" aria-hidden="true">
          <polygon points="12,3 20,7.5 12,12 4,7.5" fill="#67e8f9" />
          <polygon points="4,7.5 12,12 12,21 4,16.5" fill="#6366f1" />
          <polygon points="20,7.5 12,12 12,21 20,16.5" fill="#c084fc" />
        </svg>
      );
  }
};

export const PortfolioVisualPreview: React.FC<{
  type: 'hotel' | 'car' | 'boutique' | 'ecommerce';
  title: string;
}> = ({ type, title }) => {
  if (type === 'boutique') {
    return (
      <div className="relative w-full h-full">
        <img
          src={BOUTIQUE_PHOTO_SRC}
          alt={title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-md bg-white/95 text-slate-900 font-display font-bold tracking-widest text-xs shadow-[0_8px_20px_rgba(0,0,0,0.85)]">
          SHOP
        </div>
      </div>
    );
  }
  if (type === 'ecommerce') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#0d1c4d] via-[#0a1333] to-[#1a1040] flex items-center justify-center p-4">
        <div className="w-[82%] aspect-[16/10] rounded-xl border border-cyan-300/45 overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.92)] relative">
          <img
            src={DAKHLA_BAY_SIGN_SRC}
            alt={title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#060f2e]/85 via-transparent to-cyan-500/20 flex flex-col justify-between p-3">
            <span className="text-[10px] font-bold tracking-wider text-white/90">
              DAKHLA STORE
            </span>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Collection Dakhla</span>
              <span className="px-2.5 py-0.5 rounded-full bg-dd-btn text-[10px] text-white font-medium">
                Shop
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return <SectorCardVisual sectorKey={type === 'hotel' ? 'hotel' : 'car'} />;
};

const BANNER_SLIDE_ORDERS: Record<
  'services' | 'realisations' | 'apropos' | 'temoignages' | 'contact',
  string[]
> = {
  services: [KITE_PHOTO_SRC, DAKHLA_BAY_SIGN_SRC, HOTEL_RIAD_SRC, CARS_4X4_SRC],
  realisations: [DAKHLA_BAY_SIGN_SRC, HOTEL_RIAD_SRC, CARS_4X4_SRC, KITE_PHOTO_SRC],
  apropos: [DAKHLA_BAY_SIGN_SRC, KITE_PHOTO_SRC, HOTEL_RIAD_SRC, CARS_4X4_SRC],
  temoignages: [HOTEL_RIAD_SRC, DAKHLA_BAY_SIGN_SRC, KITE_PHOTO_SRC, CARS_4X4_SRC],
  contact: [CARS_4X4_SRC, DAKHLA_BAY_SIGN_SRC, KITE_PHOTO_SRC, HOTEL_RIAD_SRC],
};

export const PageHeroBackdrop: React.FC<{
  variant: 'services' | 'realisations' | 'apropos' | 'temoignages' | 'contact';
}> = ({ variant }) => {
  const slides = BANNER_SLIDE_ORDERS[variant];
  const [slideIdx] = useRotatingIndex(slides.length, 5000, 0);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {slides.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt="Dakhla"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover object-center dd-hero-image-mask transition-opacity duration-1000 ease-in-out ${
            idx === slideIdx ? 'opacity-45' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#030718] via-[#040a24]/82 to-[#030718]/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030718] via-transparent to-[#030718]/85" />
    </div>
  );
};

export const SocialIconsRow: React.FC<{
  size?: 'sm' | 'md';
}> = ({ size = 'md' }) => {
  const linkCls =
    size === 'sm'
      ? 'w-10 h-10 rounded-full dd-btn-3d-glass flex items-center justify-center p-2 hover:-translate-y-1 hover:scale-110 transition-all'
      : 'w-11 h-11 rounded-full dd-btn-3d-glass flex items-center justify-center p-2 hover:-translate-y-1 hover:scale-110 transition-all';

  const items = [
    {
      name: 'Instagram',
      href: SOCIAL_LINKS.instagram,
      icon: SOCIAL_ICONS.instagram,
    },
    {
      name: 'Facebook',
      href: SOCIAL_LINKS.facebook,
      icon: SOCIAL_ICONS.facebook,
    },
    {
      name: 'TikTok',
      href: SOCIAL_LINKS.tiktok,
      icon: SOCIAL_ICONS.tiktok,
    },
    {
      name: 'WhatsApp',
      href: SOCIAL_LINKS.whatsapp,
      icon: SOCIAL_ICONS.whatsapp,
    },
  ];

  return (
    <div className="flex items-center gap-3">
      {items.map((item) => (
        <MagneticMagicLink
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          title={item.name}
          innerClassName="w-full h-full flex items-center justify-center"
          className={linkCls}
        >
          <img
            src={item.icon}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          />
        </MagneticMagicLink>
      ))}
    </div>
  );
};
