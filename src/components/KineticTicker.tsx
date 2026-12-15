import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from 'framer-motion';

const STACK_ITEMS = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'OpenCV',
  'YOLOv8',
  'Next.js',
  'React',
  'Tailwind CSS',
  'Flask',
  'FastAPI',
  'Upstash Redis',
  'Docker',
  'Vercel',
  'Hugging Face Spaces',
];

export const KineticTicker: React.FC = () => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });

  // Velocity factor accelerates marquee smoothly during scroll
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1500, 0, 1500], [-6, 0, 6]);

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -2.6 * (delta / 1000);

    const vel = velocityFactor.get();
    if (vel < 0) {
      directionFactor.current = -1;
    } else if (vel > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vel), 4);
    let next = baseX.get() + moveBy;

    // Wrap cleanly between -50% and 0%
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;

    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="relative w-full border-y border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.02] backdrop-blur-md py-4 overflow-hidden select-none my-8">
      <motion.div
        style={{ x, skewX }}
        className="flex w-max whitespace-nowrap font-mono text-xs font-semibold tracking-widest text-slate-500 dark:text-slate-400 uppercase will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8">
            {STACK_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center gap-8">
                <span className="hover:text-slate-950 dark:hover:text-white transition-colors">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
