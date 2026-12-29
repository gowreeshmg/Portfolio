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

  const dotColors = [
    'bg-blue-400',
    'bg-emerald-400',
    'bg-violet-400',
    'bg-amber-400',
    'bg-rose-400',
    'bg-sky-400',
  ];

  return (
    <div
      data-avatar-island="true"
      data-avatar-ticker="true"
      className="relative w-full border-y border-indigo-500/25 bg-[#0F172A]/95 dark:bg-[#0D1428]/95 backdrop-blur-md py-2.5 sm:py-3.5 overflow-hidden select-none my-0 shadow-sm"
    >
      <motion.div
        style={{ x, skewX }}
        className="flex w-max whitespace-nowrap font-mono text-xs font-semibold tracking-widest text-slate-200 uppercase will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8">
            {STACK_ITEMS.map((item, idx) => (
              <div key={`${dup}-${item}`} className="flex items-center gap-8">
                <span className="hover:text-white transition-colors">{item}</span>
                <span className={`w-1.5 h-1.5 rounded-full ${dotColors[idx % dotColors.length]}`} />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
