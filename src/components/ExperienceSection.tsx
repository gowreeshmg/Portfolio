import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';

const EXP_CARD_THEMES = [
  {
    surface: 'bg-[#F5F8FD] dark:bg-[#0D1525] border-blue-200/85 dark:border-blue-400/20',
    bar: 'from-blue-600 via-indigo-500 to-sky-500',
    badge:
      'text-blue-700 dark:text-blue-300 bg-blue-100/75 dark:bg-blue-500/15 border-blue-200/80 dark:border-blue-400/25',
    dotBorder: 'border-blue-600 dark:border-blue-400',
  },
  {
    surface: 'bg-[#F5FBF8] dark:bg-[#091815] border-emerald-200/85 dark:border-emerald-400/20',
    bar: 'from-emerald-600 via-teal-500 to-cyan-500',
    badge:
      'text-emerald-700 dark:text-emerald-300 bg-emerald-100/75 dark:bg-emerald-500/15 border-emerald-200/80 dark:border-emerald-400/25',
    dotBorder: 'border-emerald-600 dark:border-emerald-400',
  },
  {
    surface: 'bg-[#FCF9F1] dark:bg-[#19140B] border-amber-200/90 dark:border-amber-400/20',
    bar: 'from-amber-500 via-orange-500 to-rose-500',
    badge:
      'text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-500/15 border-amber-200/80 dark:border-amber-400/25',
    dotBorder: 'border-amber-600 dark:border-amber-400',
  },
];

export const ExperienceSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Architectural Left-Aligned Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="pb-6 mb-12 border-b border-slate-300/65 dark:border-white/10 text-left"
      >
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
          03 / Internship
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mt-1.5">
          Internship &amp; Training Experience
        </h2>
      </motion.div>

      {/* Scroll-Animated Colorful Vertical Timeline + Cards (Phone & Desktop) */}
      <div ref={timelineRef} className="relative pl-6 md:pl-10">
        <div
          data-avatar-rail="true"
          className="block absolute left-1.5 md:left-3 top-4 bottom-4 w-0.5 bg-amber-200/70 dark:bg-white/10 rounded-full"
        />
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          className="block absolute left-1.5 md:left-3 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-600 via-emerald-500 to-amber-500 rounded-full"
        />

        <div className="space-y-5 sm:space-y-7 text-left">
          {EXPERIENCES.map((exp, idx) => {
            const theme = EXP_CARD_THEMES[idx % EXP_CARD_THEMES.length];
            return (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, x: -16, y: 14 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div
                  className={`flex absolute -left-[23px] md:-left-[34px] top-7 md:top-8 w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-white dark:bg-slate-900 border-[3px] shadow-xs z-10 ${theme.dotBorder}`}
                />

                <TiltIsland
                  intensity={4}
                  delay={0}
                  enableScrollReveal={false}
                  className={`p-0 ${theme.surface}`}
                >
                  <div className={`h-[3px] w-full bg-gradient-to-r ${theme.bar}`} />
                  <div className="p-4 sm:p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <span
                        className={`inline-block text-[10.5px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border mb-2 ${theme.badge}`}
                      >
                        {exp.type === 'Experience' ? 'Data Operations Role' : 'Internship'}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-5">
                    {exp.bullets.map((bullet, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/75 dark:border-white/10">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/90 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 font-mono text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  </div>
                </TiltIsland>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
