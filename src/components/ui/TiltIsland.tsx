import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltIslandProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  delay?: number;
  enableScrollReveal?: boolean;
}

export const TiltIsland: React.FC<TiltIslandProps> = ({
  children,
  className = '',
  intensity = 8,
  delay = 0,
  enableScrollReveal = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 24, stiffness: 220, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(smoothX, [0, 1], [-intensity, intensity]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, px)));
    mouseY.set(Math.max(0, Math.min(1, py)));
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      initial={
        enableScrollReveal
          ? { opacity: 0, y: 36, scale: 0.96, rotateX: 6 }
          : false
      }
      whileInView={
        enableScrollReveal
          ? { opacity: 1, y: 0, scale: 1, rotateX: 0 }
          : undefined
      }
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1200 }}
      className="w-full h-full"
    >
      <motion.div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
        }}
        className={`relative h-full island-surface rounded-2xl shadow-island hover:shadow-island-hover dark:shadow-island-dark transition-shadow duration-300 overflow-hidden ${className}`}
      >
        {/* Subtle Linear-Style Pointer Specular Edge Glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl z-0">
          <motion.div
            aria-hidden="true"
            style={{
              left: glareX,
              top: glareY,
              opacity: hovered ? 1 : 0,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.06)_0%,rgba(255,255,255,0.45)_38%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(96,165,250,0.09)_0%,rgba(255,255,255,0.04)_42%,transparent_72%)] transition-opacity duration-300"
          />
        </div>

        <div className="relative z-10 h-full flex flex-col">{children}</div>
      </motion.div>
    </motion.div>
  );
};
