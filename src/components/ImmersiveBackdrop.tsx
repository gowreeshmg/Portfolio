import React, { useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';

interface ImmersiveBackdropProps {
  isDark: boolean;
}

export const ImmersiveBackdrop: React.FC<ImmersiveBackdropProps> = ({ isDark }) => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 26,
    mass: 0.65,
  });

  // Mouse-arrow multi-plane parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const farX = useSpring(mouseX, { stiffness: 110, damping: 26 });
  const farY = useSpring(mouseY, { stiffness: 110, damping: 26 });
  const midX = useTransform(farX, (v) => v * 1.9);
  const midY = useTransform(farY, (v) => v * 1.9);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(nx * -20);
      mouseY.set(ny * -14);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mouseX, mouseY]);

  // Continuous scroll-linked trajectories across 0% -> 100%
  // 1. Cobalt Sphere (Top-right Hero -> drifts left & down)
  const cobaltX = useTransform(smoothScroll, [0, 0.45, 1], ['0vw', '-28vw', '12vw']);
  const cobaltY = useTransform(smoothScroll, [0, 1], ['0vh', '46vh']);
  const cobaltScale = useTransform(smoothScroll, [0, 0.5, 1], [1, 1.2, 0.85]);

  // 2. Indigo Rounded Squircle (Left flank -> rotates and sweeps down-right)
  const indigoX = useTransform(smoothScroll, [0, 0.5, 1], ['0vw', '22vw', '-8vw']);
  const indigoY = useTransform(smoothScroll, [0, 1], ['8vh', '-26vh']);
  const indigoRotate = useTransform(smoothScroll, [0, 1], [-18, 64]);

  // 3. Emerald Pill Capsule (Enters bottom-right -> glides diagonally upward)
  const emeraldY = useTransform(smoothScroll, [0, 0.6, 1], ['45vh', '-12vh', '-42vh']);
  const emeraldX = useTransform(smoothScroll, [0, 1], ['8vw', '-18vw']);
  const emeraldRotate = useTransform(smoothScroll, [0, 1], [28, -24]);

  // 4. Coral Rose Circle & Ring (Mid-sections sweep)
  const coralY = useTransform(smoothScroll, [0, 0.5, 1], ['65vh', '10vh', '-45vh']);
  const coralX = useTransform(smoothScroll, [0, 0.5, 1], ['-12vw', '14vw', '-6vw']);
  const coralScale = useTransform(smoothScroll, [0.1, 0.55, 1], [0.8, 1.25, 0.95]);

  // 5. Warm Amber Diamond (Lower-middle -> Contact)
  const amberY = useTransform(smoothScroll, [0.25, 0.75, 1], ['70vh', '18vh', '-18vh']);
  const amberRotate = useTransform(smoothScroll, [0.25, 1], [15, 110]);

  // 6. Sky Cyan Pill (Continuous right-side counterpoint)
  const cyanY = useTransform(smoothScroll, [0.15, 0.7, 1], ['72vh', '8vh', '-30vh']);
  const cyanRotate = useTransform(smoothScroll, [0.15, 1], [-32, 32]);

  // 7. Architectural Center Ring (Rotates & expands gently as you scroll)
  const ringScale = useTransform(smoothScroll, [0, 0.5, 1], [0.88, 1.15, 0.96]);
  const ringRotate = useTransform(smoothScroll, [0, 1], [0, 90]);

  // Smooth scroll-driven multi-chapter canvas color shift
  const canvasBackground = useTransform(
    smoothScroll,
    [0, 0.22, 0.48, 0.68, 0.84, 1],
    isDark
      ? ['#070D1F', '#0F0922', '#061614', '#16100A', '#150A1B', '#071420']
      : ['#EEF4FF', '#F2EEFF', '#E9FBF3', '#FFF6E8', '#FDF0F6', '#EBFAFE']
  );

  return (
    <motion.div
      style={{ backgroundColor: canvasBackground }}
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-colors duration-500"
      aria-hidden="true"
    >
      {/* Luminous Soft Ambient Color Washes (Layered Atmospheric Depth) */}
      <motion.div
        style={{ x: farX, y: farY }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="absolute -top-40 -left-32 w-[580px] h-[580px] rounded-full bg-blue-400/20 dark:bg-blue-600/18 blur-[110px]" />
        <div className="absolute top-[24%] -right-40 w-[620px] h-[620px] rounded-full bg-indigo-400/20 dark:bg-violet-600/18 blur-[120px]" />
        <div className="absolute top-[52%] -left-24 w-[520px] h-[520px] rounded-full bg-emerald-400/20 dark:bg-emerald-500/16 blur-[115px]" />
        <div className="absolute -bottom-36 right-[12%] w-[560px] h-[560px] rounded-full bg-amber-300/22 dark:bg-sky-500/16 blur-[115px]" />
      </motion.div>

      {/* Subtle Architectural Dot Matrix */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(255,255,255,0.065) 1px, transparent 1px)'
            : 'radial-gradient(rgba(15,23,42,0.065) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* FAR PLANE: Large Solid & Tinted Geometric Design Figures */}
      <motion.div style={{ x: farX, y: farY }} className="absolute inset-0 will-change-transform">
        {/* Cobalt Blue Solid Circle */}
        <motion.div
          style={{ x: cobaltX, y: cobaltY, scale: cobaltScale }}
          className="absolute -top-12 right-[6%] w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-blue-500/30 to-indigo-500/25 dark:from-blue-500/30 dark:to-indigo-600/25 border border-blue-400/30 dark:border-blue-400/20 shadow-[0_24px_60px_rgba(37,99,235,0.2)]"
        />

        {/* Indigo Solid Rounded Squircle */}
        <motion.div
          style={{ x: indigoX, y: indigoY, rotate: indigoRotate }}
          className="absolute top-[28%] -left-16 w-48 h-48 sm:w-72 sm:h-72 rounded-[48px] bg-gradient-to-br from-violet-500/28 to-indigo-500/22 dark:from-violet-500/28 dark:to-indigo-500/25 border border-violet-400/30 dark:border-violet-400/20 shadow-[0_24px_60px_rgba(99,102,241,0.2)]"
        />

        {/* Emerald Solid Pill Capsule */}
        <motion.div
          style={{ x: emeraldX, y: emeraldY, rotate: emeraldRotate }}
          className="absolute top-[42%] right-[-4%] w-64 h-28 sm:w-96 sm:h-36 rounded-full bg-gradient-to-r from-emerald-500/28 to-teal-400/24 dark:from-emerald-500/26 dark:to-teal-500/22 border border-emerald-400/30 dark:border-emerald-400/20 shadow-[0_24px_60px_rgba(16,185,129,0.2)]"
        />

        {/* Architectural Hollow Circle Ring */}
        <motion.div
          style={{ scale: ringScale, rotate: ringRotate }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full border-[1.5px] border-indigo-300/45 dark:border-white/[0.08]" />
          <div className="absolute w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full border border-dashed border-blue-400/35 dark:border-blue-400/18" />
        </motion.div>
      </motion.div>

      {/* MID PLANE: Crisp Solid Accent Figures Moving at 1.9x Parallax */}
      <motion.div style={{ x: midX, y: midY }} className="absolute inset-0 will-change-transform">
        {/* Coral Rose Solid Orb */}
        <motion.div
          style={{ x: coralX, y: coralY, scale: coralScale }}
          className="absolute top-[22%] left-[12%] w-28 h-28 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-rose-500/30 to-pink-500/24 dark:from-rose-500/28 dark:to-pink-500/24 border border-rose-400/30 shadow-[0_18px_45px_rgba(244,63,94,0.2)]"
        />

        {/* Amber Solid Rounded Diamond */}
        <motion.div
          style={{ y: amberY, rotate: amberRotate }}
          className="absolute top-[36%] right-[16%] w-24 h-24 sm:w-36 sm:h-36 rounded-[28px] bg-gradient-to-br from-amber-400/34 to-orange-400/25 dark:from-amber-400/26 dark:to-orange-500/20 border border-amber-400/35 shadow-[0_18px_45px_rgba(245,158,11,0.2)]"
        />

        {/* Sky Cyan Solid Capsule */}
        <motion.div
          style={{ y: cyanY, rotate: cyanRotate }}
          className="absolute top-[52%] left-[6%] w-40 h-16 sm:w-56 sm:h-20 rounded-full bg-gradient-to-r from-sky-500/30 to-cyan-400/25 dark:from-sky-400/25 dark:to-cyan-500/20 border border-sky-400/30 shadow-[0_18px_45px_rgba(14,165,233,0.2)]"
        />

        {/* Small Violet Accent Dot */}
        <motion.div
          style={{ y: cobaltY }}
          className="absolute top-[18%] left-[44%] w-12 h-12 sm:w-16 sm:h-16 rounded-2xl rotate-12 bg-violet-500/30 dark:bg-violet-400/26 border border-violet-400/30"
        />

        {/* Small Teal Ring Accent */}
        <motion.div
          style={{ y: coralY }}
          className="absolute top-[58%] right-[24%] w-20 h-20 sm:w-28 sm:h-28 rounded-full border-[6px] border-teal-500/30 dark:border-teal-400/26"
        />
      </motion.div>
    </motion.div>
  );
};
