import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const MouseFollower: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<'default' | 'pointer' | 'card'>('default');
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics so the ring glides naturally behind the arrow
  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.4 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.4 });

  // Slightly slower trailing ambient aura
  const auraX = useSpring(mouseX, { damping: 40, stiffness: 140, mass: 0.8 });
  const auraY = useSpring(mouseY, { damping: 40, stiffness: 140, mass: 0.8 });

  useEffect(() => {
    // Skip custom follower on coarse (touch) pointers
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        if (target.closest('a, button, input, textarea, [data-cursor="pointer"]')) {
          setHoverState('pointer');
        } else if (target.closest('[data-cursor="card"]')) {
          setHoverState('card');
        } else {
          setHoverState('default');
        }
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  const ringSize = hoverState === 'pointer' ? 42 : hoverState === 'card' ? 34 : 26;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block" aria-hidden="true">
      {/* Subtle Ambient Spotlight Following Mouse Arrow */}
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.065)_0%,rgba(99,102,241,0.03)_38%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,rgba(99,102,241,0.05)_40%,transparent_70%)]"
      />

      {/* Precision Trailing Ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: isPressed ? 0.82 : 1,
          borderColor:
            hoverState === 'pointer'
              ? 'rgba(37, 99, 235, 0.7)'
              : 'rgba(15, 23, 42, 0.25)',
          backgroundColor:
            hoverState === 'pointer'
              ? 'rgba(37, 99, 235, 0.08)'
              : 'rgba(255, 255, 255, 0.04)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[1px] dark:border-white/30"
      />
    </div>
  );
};
