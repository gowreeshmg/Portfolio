import React, { useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';

interface ImmersiveBackdropProps {
  isDark: boolean;
}

export const ImmersiveBackdrop: React.FC<ImmersiveBackdropProps> = ({ isDark }) => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.6,
  });

  // Mouse-arrow subtle 3D parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 24 });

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

  // Layer 1: Hero 3D Glass Ribbons (0% -> 24%)
  const heroOpacity = useTransform(smoothScroll, [0, 0.14, 0.26], [0.92, 0.85, 0]);
  const heroScale = useTransform(smoothScroll, [0, 0.26], [1.04, 1.14]);
  const heroY = useTransform(smoothScroll, [0, 0.26], ['0%', '-6%']);

  // Layer 2: Projects 3D Crystal Prisms (16% -> 60%)
  const projectsOpacity = useTransform(smoothScroll, [0.14, 0.26, 0.52, 0.64], [0, 0.88, 0.88, 0]);
  const projectsScale = useTransform(smoothScroll, [0.14, 0.64], [1.12, 1.03]);
  const projectsRotate = useTransform(smoothScroll, [0.14, 0.64], [-1.5, 1.5]);

  // Layer 3: Skills & Experience 3D Pearlescent Waves (52% -> 84%)
  const skillsOpacity = useTransform(smoothScroll, [0.5, 0.62, 0.78, 0.88], [0, 0.9, 0.9, 0]);
  const skillsScale = useTransform(smoothScroll, [0.5, 0.88], [1.03, 1.12]);
  const skillsY = useTransform(smoothScroll, [0.5, 0.88], ['3%', '-4%']);

  // Layer 4: Education & Contact 3D Frosted Arches (76% -> 100%)
  const contactOpacity = useTransform(smoothScroll, [0.74, 0.86, 1], [0, 0.92, 0.95]);
  const contactScale = useTransform(smoothScroll, [0.74, 1], [1.1, 1.02]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#fafbfc] dark:bg-[#090b10]"
      aria-hidden="true"
    >
      {/* Mouse-reactive parallax container */}
      <motion.div
        style={{ x: smoothMouseX, y: smoothMouseY }}
        className="absolute -inset-8 will-change-transform"
      >
        {/* 1. Hero 3D Ribbons */}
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

        {/* 2. Projects 3D Crystal Prisms */}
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

        {/* 3. Skills & Experience 3D Liquid Silk Waves */}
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

        {/* 4. Education & Contact 3D Frosted Glass Arches */}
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

      {/* Soft Studio Readability Veil */}
      <div
        className={`absolute inset-0 transition-colors duration-500 ${
          isDark
            ? 'bg-[#090b10]/82 backdrop-blur-[2px]'
            : 'bg-gradient-to-b from-white/50 via-white/35 to-white/55'
        }`}
      />
    </div>
  );
};
