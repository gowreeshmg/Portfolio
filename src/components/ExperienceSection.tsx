import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';

const EXP_CARD_THEMES = [
  {
    surface:
      'bg-gradient-to-br from-white via-[#F5F8FF] to-[#E6EEFF] dark:from-[#0E172C] dark:to-[#132140] border-blue-200/85 dark:border-blue-400/25',
    bar: 'from-blue-600 via-indigo-500 to-sky-500',
    badge:
      'text-blue-700 dark:text-blue-300 bg-blue-100/90 dark:bg-blue-500/20 border-blue-200 dark:border-blue-400/25',
    dotBorder: 'border-blue-600 dark:border-blue-400',
  },
  {
    surface:
      'bg-gradient-to-br from-white via-[#EFFDF7] to-[#D4F8E8] dark:from-[#081E19] dark:to-[#0C2A22] border-emerald-200/85 dark:border-emerald-400/25',
    bar: 'from-emerald-600 via-teal-500 to-cyan-500',
    badge:
      'text-emerald-700 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-400/25',
    dotBorder: 'border-emerald-600 dark:border-emerald-400',
  },
  {
    surface:
      'bg-gradient-to-br from-white via-[#FFFBEB] to-[#FEF0C7] dark:from-[#1E160A] dark:to-[#291E0D] border-amber-200/90 dark:border-amber-400/25',
    bar: 'from-amber-500 via-orange-500 to-rose-500',
    badge:
      'text-amber-800 dark:text-amber-300 bg-amber-100/90 dark:bg-amber-500/20 border-amber-200 dark:border-amber-400/25',
    dotBorder: 'border-amber-500 dark:border-amber-400',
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
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="island-surface bg-gradient-to-br from-white via-[#FFFBEB] to-[#FEF3C7]/80 dark:from-[#1D150A] dark:to-[#261C0E] border-amber-200/85 dark:border-amber-400/25 rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100/90 dark:bg-amber-500/20 border border-amber-200/80 dark:border-amber-400/25 text-xs font-semibold text-amber-800 dark:text-amber-200 mb-3">
          <Briefcase className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Internship</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
          Internship &amp; Training Experience
        </h2>
      </motion.div>

      {/* Scroll-Animated Vertical Timeline + Sliding 3D Islands (Responsive on Phone & Desktop) */}
      <div ref={timelineRef} className="relative pl-6 md:pl-10">
        <div className="block absolute left-1.5 md:left-3 top-4 bottom-4 w-0.5 bg-amber-200/70 dark:bg-white/10 rounded-full" />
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
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div
                  className={`flex absolute -left-[23px] md:-left-[34px] top-7 md:top-8 w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-white dark:bg-slate-900 border-[3px] shadow-sm z-10 ${theme.dotBorder}`}
                />

                <TiltIsland
                  intensity={5}
                  delay={0}
                  enableScrollReveal={false}
                  className={`p-0 ${theme.surface}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${theme.bar}`} />
                  <div className="p-4 sm:p-6 md:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <span
                          className={`inline-block text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-2 ${theme.badge}`}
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

                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-medium">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-white/10 border border-slate-200/80 dark:border-white/10">
                          <Calendar className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-white/10 border border-slate-200/80 dark:border-white/10">
                          <MapPin className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5 mb-5">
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

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/70 dark:border-white/10">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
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
