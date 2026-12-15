import React, { useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';

interface ImmersiveBackdropProps {
  isDark: boolean;
}

export const ImmersiveBackdrop: React.FC<ImmersiveBackdropProps> = ({ isDark }) => {
  const { scrollYProgress } = useScroll();

  // Extra-smooth spring physics so transitions feel gradual, fluid, and never sudden
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 24,
    mass: 0.75,
  });

  // Gentle mouse-arrow multi-plane parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const farX = useSpring(mouseX, { stiffness: 90, damping: 28 });
  const farY = useSpring(mouseY, { stiffness: 90, damping: 28 });
  const midX = useTransform(farX, (v) => v * 1.6);
  const midY = useTransform(farY, (v) => v * 1.6);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(nx * -14);
      mouseY.set(ny * -10);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mouseX, mouseY]);

  // === SLOW, WIDE-OVERLAPPING PHOTOGRAPHIC HORIZON CROSSFADES ===
  // Scene 1 (0% -> 65%): Lush meadow & open horizon, slowly receding
  const scene1Opacity = useTransform(smoothScroll, [0, 0.35, 0.7], [1, 0.75, 0]);
  const scene1Scale = useTransform(smoothScroll, [0, 0.7], [1.03, 1.15]);

  // Scene 2 (20% -> 90%): Alpine peaks & wildflower ridge, gradually emerging across middle sections
  const scene2Opacity = useTransform(smoothScroll, [0.18, 0.45, 0.72, 0.95], [0, 0.85, 0.7, 0]);
  const scene2Scale = useTransform(smoothScroll, [0.18, 0.95], [1.12, 1.02]);

  // Scene 3 (55% -> 100%): Evening dusk sunflower horizon, gently taking over at the end
  const scene3Opacity = useTransform(smoothScroll, [0.5, 0.8, 1], [0, 0.85, 1]);
  const scene3Scale = useTransform(smoothScroll, [0.5, 1], [1.02, 1.1]);

  // === GRADUALLY SHIFTING MULTI-COLOR ATMOSPHERIC AURORA BLOOMS ===
  // Bloom 1: Cobalt / Royal Blue (dominant top -> drifts down-right)
  const bloom1Opacity = useTransform(smoothScroll, [0, 0.4, 0.85], [0.75, 0.55, 0.3]);
  const bloom1X = useTransform(smoothScroll, [0, 1], ['-12%', '18%']);
  const bloom1Y = useTransform(smoothScroll, [0, 1], ['-8%', '24%']);

  // Bloom 2: Indigo / Violet / Soft Rose (emerges gently through Projects -> Skills)
  const bloom2Opacity = useTransform(smoothScroll, [0.1, 0.45, 0.85, 1], [0.25, 0.7, 0.55, 0.4]);
  const bloom2Scale = useTransform(smoothScroll, [0, 0.5, 1], [0.85, 1.2, 1.05]);

  // Bloom 3: Emerald / Teal (appears smoothly through Skills -> Experience)
  const bloom3Opacity = useTransform(smoothScroll, [0.25, 0.6, 0.95], [0, 0.65, 0.35]);
  const bloom3X = useTransform(smoothScroll, [0.25, 1], ['22%', '-16%']);

  // Bloom 4: Warm Sunset Amber / Dusk Violet (appears slowly toward Education -> Contact)
  const bloom4Opacity = useTransform(smoothScroll, [0.55, 0.85, 1], [0, 0.55, 0.72]);

  // === PROGRESSIVE ARCHITECTURAL RINGS & BOKEH REVEALED ON SCROLL ===
  const ringsOpacity = useTransform(smoothScroll, [0.12, 0.38, 0.85, 1], [0, 0.55, 0.55, 0.35]);
  const ringsRotate = useTransform(smoothScroll, [0, 1], [-10, 22]);
  const ringsScale = useTransform(smoothScroll, [0.1, 1], [0.9, 1.18]);

  const bokehOpacity = useTransform(smoothScroll, [0.22, 0.55, 1], [0, 0.75, 0.85]);
  const bokehY = useTransform(smoothScroll, [0.2, 1], ['28vh', '-38vh']);

  return (
    <div
      className={`fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-colors duration-700 ${
        isDark ? 'bg-[#090f1c]' : 'bg-[#dce4f2]'
      }`}
      aria-hidden="true"
    >
      {/* 1. SOFTLY DIFFUSED REAL SCENIC HORIZON LAYER */}
      <motion.div
        style={{ x: farX, y: farY }}
        className={`absolute -inset-8 will-change-transform transition-[filter,opacity] duration-700 ${
          isDark
            ? 'opacity-45 brightness-[0.65] contrast-[1.08] saturate-[1.15] blur-[2px]'
            : 'opacity-55 brightness-[0.96] contrast-[1.02] saturate-[1.1] blur-[1.5px]'
        }`}
      >
        <motion.div
          style={{ opacity: scene1Opacity, scale: scene1Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/contact-dusk.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ opacity: scene2Opacity, scale: scene2Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/hero-meadow.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ opacity: scene3Opacity, scale: scene3Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/projects-valley.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* 2. SLOWLY EVOLVING COLOR-HARMONIZED AURORA GRADIENT FIELDS */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Cobalt / Sapphire Bloom */}
        <motion.div
          style={{ opacity: bloom1Opacity, x: bloom1X, y: bloom1Y }}
          className={`absolute -top-32 -left-24 w-[72vw] h-[72vw] max-w-[920px] max-h-[920px] rounded-full blur-3xl will-change-transform ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(37,99,235,0.42)_0%,rgba(56,189,248,0.16)_45%,transparent_72%)]'
              : 'bg-[radial-gradient(circle,rgba(59,130,246,0.34)_0%,rgba(99,102,241,0.18)_48%,transparent_74%)]'
          }`}
        />

        {/* Indigo / Violet / Soft Rose Bloom */}
        <motion.div
          style={{ opacity: bloom2Opacity, scale: bloom2Scale }}
          className={`absolute top-[18%] -right-24 w-[68vw] h-[68vw] max-w-[860px] max-h-[860px] rounded-full blur-3xl will-change-transform ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(124,58,237,0.38)_0%,rgba(236,72,153,0.16)_48%,transparent_72%)]'
              : 'bg-[radial-gradient(circle,rgba(139,92,246,0.3)_0%,rgba(244,114,182,0.18)_48%,transparent_74%)]'
          }`}
        />

        {/* Emerald / Teal Bloom */}
        <motion.div
          style={{ opacity: bloom3Opacity, x: bloom3X }}
          className={`absolute bottom-[-12%] left-[12%] w-[64vw] h-[64vw] max-w-[820px] max-h-[820px] rounded-full blur-3xl will-change-transform ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(16,185,129,0.32)_0%,rgba(6,182,212,0.16)_48%,transparent_72%)]'
              : 'bg-[radial-gradient(circle,rgba(16,185,129,0.28)_0%,rgba(56,189,248,0.18)_48%,transparent_74%)]'
          }`}
        />

        {/* Warm Dusk Amber & Violet Horizon Bloom */}
        <motion.div
          style={{ opacity: bloom4Opacity }}
          className={`absolute bottom-[-18%] right-[8%] w-[66vw] h-[66vw] max-w-[840px] max-h-[840px] rounded-full blur-3xl will-change-transform ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(245,158,11,0.25)_0%,rgba(168,85,247,0.22)_48%,transparent_74%)]'
              : 'bg-[radial-gradient(circle,rgba(251,146,60,0.24)_0%,rgba(139,92,246,0.18)_48%,transparent_74%)]'
          }`}
        />
      </div>

      {/* 3. PROGRESSIVE SCROLL-REVEALED ARCHITECTURAL RINGS & SOFT BOKEH */}
      <motion.div
        style={{ x: midX, y: midY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Subtle Concentric Orbit Rings that appear gradually as you scroll */}
        <motion.div
          style={{ opacity: ringsOpacity, rotate: ringsRotate, scale: ringsScale }}
          className="absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <div
            className={`w-[580px] h-[580px] sm:w-[780px] sm:h-[780px] rounded-full border ${
              isDark ? 'border-white/[0.07]' : 'border-slate-900/[0.07]'
            }`}
          />
          <div
            className={`absolute w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full border border-dashed ${
              isDark ? 'border-blue-300/[0.1]' : 'border-blue-600/[0.1]'
            }`}
          />
        </motion.div>

        {/* Soft Floating Light Bokeh appearing smoothly deeper down the page */}
        <motion.div
          style={{ opacity: bokehOpacity, y: bokehY }}
          className="absolute inset-0 will-change-transform"
        >
          <div className="absolute left-[12%] top-[42%] w-32 h-32 rounded-full bg-blue-300/20 dark:bg-blue-400/15 blur-2xl" />
          <div className="absolute right-[14%] top-[30%] w-44 h-44 rounded-full bg-purple-300/20 dark:bg-purple-400/15 blur-3xl" />
          <div className="absolute left-[54%] top-[66%] w-28 h-28 rounded-full bg-emerald-300/20 dark:bg-emerald-400/15 blur-2xl" />
        </motion.div>
      </motion.div>

      {/* 4. UNIFIED EDITORIAL TINT OVERLAY (NEVER HARSH WHITE) */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isDark
            ? 'bg-gradient-to-b from-[#070b14]/58 via-[#0b1222]/42 to-[#070b14]/65'
            : 'bg-gradient-to-b from-slate-900/18 via-indigo-950/10 to-slate-900/24'
        }`}
      />
    </div>
  );
};
