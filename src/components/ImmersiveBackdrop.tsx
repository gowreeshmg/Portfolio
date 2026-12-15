import React, { useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';

interface ImmersiveBackdropProps {
  isDark: boolean;
}

export const ImmersiveBackdrop: React.FC<ImmersiveBackdropProps> = ({ isDark }) => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    mass: 0.65,
  });

  // Mouse-arrow multi-plane parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const farX = useSpring(mouseX, { stiffness: 100, damping: 26 });
  const farY = useSpring(mouseY, { stiffness: 100, damping: 26 });
  const midX = useTransform(farX, (v) => v * 1.85);
  const midY = useTransform(farY, (v) => v * 1.85);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(nx * -16);
      mouseY.set(ny * -12);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mouseX, mouseY]);

  // === STAGE 1 (0% - 28%): Purple Wildflowers & Vibrant Meadow Sky ===
  const scene1Opacity = useTransform(smoothScroll, [0, 0.18, 0.3], [1, 0.95, 0]);
  const scene1Scale = useTransform(smoothScroll, [0, 0.3], [1.03, 1.15]);
  const scene1Y = useTransform(smoothScroll, [0, 0.3], ['0%', '-5%']);

  // === STAGE 2 (18% - 58%): Sunlit Cherry Blossom Canopy ===
  const scene2Opacity = useTransform(smoothScroll, [0.16, 0.28, 0.5, 0.62], [0, 1, 1, 0]);
  const scene2Scale = useTransform(smoothScroll, [0.16, 0.62], [1.14, 1.03]);

  // === STAGE 3 (50% - 82%): Alpine Wildflower Meadow & Snowy Ridges ===
  const scene3Opacity = useTransform(smoothScroll, [0.48, 0.6, 0.74, 0.85], [0, 1, 1, 0]);
  const scene3Scale = useTransform(smoothScroll, [0.48, 0.85], [1.02, 1.14]);
  const scene3Y = useTransform(smoothScroll, [0.48, 0.85], ['3%', '-4%']);

  // === STAGE 4 (74% - 100%): Twilight Sunset Sunflower Field ===
  const scene4Opacity = useTransform(smoothScroll, [0.72, 0.84, 1], [0, 1, 1]);
  const scene4Scale = useTransform(smoothScroll, [0.72, 1], [1.12, 1.03]);

  // === SCROLL-ADDED PROGRESSIVE ATMOSPHERIC ELEMENTS ===
  // Warm golden sunlight wash added smoothly as you enter middle sections
  const sunWashOpacity = useTransform(smoothScroll, [0.1, 0.35, 0.65, 0.9], [0.15, 0.55, 0.35, 0.2]);
  const sunWashX = useTransform(smoothScroll, [0, 1], ['-10vw', '18vw']);

  // Mist / Depth Bokeh Layers that progressively appear on top as you scroll deeper
  const bokehGroup1Opacity = useTransform(smoothScroll, [0.12, 0.35, 0.85], [0, 0.85, 0.6]);
  const bokehGroup1Y = useTransform(smoothScroll, [0.1, 1], ['28vh', '-70vh']);

  const bokehGroup2Opacity = useTransform(smoothScroll, [0.4, 0.65, 1], [0, 0.9, 1]);
  const bokehGroup2Y = useTransform(smoothScroll, [0.35, 1], ['45vh', '-55vh']);

  const photoFilter = isDark
    ? 'brightness-[0.66] contrast-[1.08] saturate-[1.08]'
    : 'brightness-[0.94] contrast-[1.04] saturate-[1.08]';

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#16202a]"
      aria-hidden="true"
    >
      {/* FAR PHOTOGRAPHIC PLANE: Real Scenic Nature & Flower Fields */}
      <motion.div
        style={{ x: farX, y: farY }}
        className={`absolute -inset-8 will-change-transform transition-[filter] duration-500 ${photoFilter}`}
      >
        <motion.div
          style={{ opacity: scene1Opacity, scale: scene1Scale, y: scene1Y }}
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
            src="/backgrounds/skills-flowers.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ opacity: scene3Opacity, scale: scene3Scale, y: scene3Y }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/hero-meadow.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ opacity: scene4Opacity, scale: scene4Scale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/projects-valley.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* SCROLL-ADDED LAYER 1: Golden Hour Sunbeam & Color Atmosphere */}
      <motion.div
        style={{ opacity: sunWashOpacity, x: sunWashX }}
        className="absolute -inset-20 bg-[radial-gradient(ellipse_at_35%_25%,rgba(251,191,36,0.28),rgba(244,114,182,0.14)_40%,transparent_70%)] mix-blend-screen will-change-transform"
      />

      {/* SCROLL-ADDED LAYER 2: Foreground Floating Pollen / Soft Light Bokeh Orbs */}
      <motion.div
        style={{ x: midX, y: midY }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          style={{ opacity: bokehGroup1Opacity, y: bokehGroup1Y }}
          className="absolute inset-0"
        >
          <div className="absolute left-[10%] top-[35%] w-40 h-40 rounded-full bg-amber-200/25 blur-2xl" />
          <div className="absolute right-[14%] top-[24%] w-56 h-56 rounded-full bg-rose-200/20 blur-3xl" />
          <div className="absolute left-[46%] top-[62%] w-32 h-32 rounded-full bg-emerald-200/20 blur-2xl" />
          <div className="absolute right-[26%] top-[74%] w-24 h-24 rounded-full bg-white/30 blur-xl" />
        </motion.div>

        <motion.div
          style={{ opacity: bokehGroup2Opacity, y: bokehGroup2Y }}
          className="absolute inset-0"
        >
          <div className="absolute left-[18%] top-[48%] w-52 h-52 rounded-full bg-indigo-300/20 blur-3xl" />
          <div className="absolute right-[12%] top-[52%] w-44 h-44 rounded-full bg-amber-300/25 blur-2xl" />
          <div className="absolute left-[58%] top-[28%] w-28 h-28 rounded-full bg-pink-200/25 blur-xl" />
        </motion.div>
      </motion.div>

      {/* Balanced Editorial Color Tint Overlay for Professional Readability */}
      <div
        className={`absolute inset-0 transition-colors duration-500 ${
          isDark
            ? 'bg-gradient-to-b from-[#0b101b]/55 via-[#0f172a]/35 to-[#0b101b]/65'
            : 'bg-gradient-to-b from-slate-900/20 via-slate-900/10 to-slate-900/28'
        }`}
      />
    </div>
  );
};
