import React, { useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';

interface ImmersiveBackdropProps {
  isDark: boolean;
}

export const ImmersiveBackdrop: React.FC<ImmersiveBackdropProps> = ({ isDark }) => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.6,
  });

  // Real-time mouse-arrow 3D parallax (far vs midground travel at different depths)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const farMouseX = useSpring(mouseX, { stiffness: 100, damping: 26 });
  const farMouseY = useSpring(mouseY, { stiffness: 100, damping: 26 });

  const midMouseX = useTransform(farMouseX, (v) => v * 1.9);
  const midMouseY = useTransform(farMouseY, (v) => v * 1.9);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(nx * -18);
      mouseY.set(ny * -14);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [mouseX, mouseY]);

  // === FAR PLANE: 4 Colorful 3D Scenes Crossfading with Scroll ===
  const heroOpacity = useTransform(smoothScroll, [0, 0.16, 0.28], [1, 0.92, 0]);
  const heroScale = useTransform(smoothScroll, [0, 0.28], [1.03, 1.18]);
  const heroY = useTransform(smoothScroll, [0, 0.28], ['0%', '-7%']);

  const projectsOpacity = useTransform(smoothScroll, [0.16, 0.28, 0.52, 0.64], [0, 0.96, 0.96, 0]);
  const projectsScale = useTransform(smoothScroll, [0.16, 0.64], [1.14, 1.03]);
  const projectsRotate = useTransform(smoothScroll, [0.16, 0.64], [-1.5, 1.5]);

  const skillsOpacity = useTransform(smoothScroll, [0.5, 0.62, 0.78, 0.88], [0, 0.96, 0.96, 0]);
  const skillsScale = useTransform(smoothScroll, [0.5, 0.88], [1.03, 1.16]);
  const skillsY = useTransform(smoothScroll, [0.5, 0.88], ['4%', '-5%']);

  const contactOpacity = useTransform(smoothScroll, [0.74, 0.86, 1], [0, 0.98, 1]);
  const contactScale = useTransform(smoothScroll, [0.74, 1], [1.12, 1.02]);

  // === MIDGROUND PLANE: Floating 3D Translucent Glass & Light Layers Coming On Top as You Scroll ===
  const orb1Y = useTransform(smoothScroll, [0, 1], ['20vh', '-95vh']);
  const orb1Scale = useTransform(smoothScroll, [0, 0.5, 1], [0.85, 1.25, 1.45]);
  const orb1Rotate = useTransform(smoothScroll, [0, 1], [-12, 24]);

  const lens2Y = useTransform(smoothScroll, [0, 1], ['75vh', '-110vh']);
  const lens2Scale = useTransform(smoothScroll, [0.15, 0.65, 1], [0.75, 1.15, 1.4]);
  const lens2Rotate = useTransform(smoothScroll, [0, 1], [14, -18]);

  const streak3Y = useTransform(smoothScroll, [0.25, 1], ['85vh', '-90vh']);
  const streak3X = useTransform(smoothScroll, [0.25, 1], ['-8vw', '8vw']);

  const sceneFilter = isDark
    ? 'brightness-[0.58] contrast-[1.14] saturate-[1.18]'
    : 'brightness-[1.02] contrast-[1.03] saturate-[1.08]';

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#fafbfc] dark:bg-[#080b12] transition-colors duration-500"
      aria-hidden="true"
    >
      {/* FAR PLANE: Parallax Colorful 3D Environments */}
      <motion.div
        style={{ x: farMouseX, y: farMouseY }}
        className={`absolute -inset-10 will-change-transform transition-[filter] duration-500 ${sceneFilter}`}
      >
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/hero-3d.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ opacity: projectsOpacity, scale: projectsScale, rotate: projectsRotate }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/projects-3d.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ opacity: skillsOpacity, scale: skillsScale, y: skillsY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/skills-3d.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ opacity: contactOpacity, scale: contactScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/backgrounds/contact-3d.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* MIDGROUND PLANE: Translucent 3D Optical Glass Layers Gliding ON TOP of the Background */}
      <motion.div
        style={{ x: midMouseX, y: midMouseY, perspective: 1200 }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Floating Prismatic Glass Lens 1 */}
        <motion.div
          style={{ y: orb1Y, scale: orb1Scale, rotate: orb1Rotate }}
          className="absolute -right-24 top-[22vh] w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-[64px] border border-white/40 dark:border-white/15 bg-gradient-to-br from-white/25 via-blue-200/15 to-purple-300/20 dark:from-blue-400/10 dark:via-indigo-500/10 dark:to-purple-500/10 backdrop-blur-[6px] shadow-[0_24px_80px_rgba(37,99,235,0.12)]"
        />

        {/* Floating Iridescent Glass Ring / Disc 2 */}
        <motion.div
          style={{ y: lens2Y, scale: lens2Scale, rotate: lens2Rotate }}
          className="absolute -left-28 top-[18vh] w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full border border-white/45 dark:border-white/15 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),rgba(16,185,129,0.12)_45%,rgba(99,102,241,0.14)_80%,transparent)] dark:bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),rgba(56,189,248,0.12)_45%,rgba(168,85,247,0.12)_80%,transparent)] backdrop-blur-[8px] shadow-[0_24px_90px_rgba(99,102,241,0.14)]"
        />

        {/* Sweeping Translucent Depth Ribbon 3 */}
        <motion.div
          style={{ y: streak3Y, x: streak3X }}
          className="absolute right-[12%] top-[10vh] w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] rounded-[80px] rotate-45 border border-white/35 dark:border-white/10 bg-gradient-to-tr from-amber-200/15 via-rose-200/15 to-cyan-200/20 dark:from-amber-400/10 dark:via-rose-500/10 dark:to-cyan-400/10 backdrop-blur-[5px]"
        />
      </motion.div>

      {/* Atmospheric Readability Veil */}
      <div
        className={`absolute inset-0 transition-colors duration-500 ${
          isDark
            ? 'bg-gradient-to-b from-[#070a12]/55 via-[#070a12]/38 to-[#070a12]/65'
            : 'bg-gradient-to-b from-white/35 via-white/20 to-white/40'
        }`}
      />
    </div>
  );
};
