import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';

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
        className="island-surface rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-3">
          <Briefcase className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
          <span>Internships &amp; Experience</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Industry &amp; Project Experience
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Practical machine learning, exploratory data analysis, predictive modeling, and structured data operations.
        </p>
      </motion.div>

      {/* Scroll-Animated Vertical Timeline + Sliding 3D Islands */}
      <div ref={timelineRef} className="relative md:pl-10">
        {/* Background Timeline Track */}
        <div className="hidden md:block absolute left-3 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-white/10 rounded-full" />
        {/* Scroll-Drawn Progress Spine */}
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          className="hidden md:block absolute left-3 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-500 to-emerald-500 rounded-full"
        />

        <div className="space-y-7 text-left">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -28 : 28, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Timeline Node Marker */}
              <div className="hidden md:flex absolute -left-[34px] top-8 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-[3px] border-accent-blue dark:border-blue-400 shadow-sm z-10" />

              <TiltIsland intensity={5} delay={0} enableScrollReveal={false} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-accent-blue dark:text-blue-400 px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200/70 dark:border-blue-500/20 mb-2">
                      {exp.type}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/90 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/90 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 mb-5">
                  {exp.bullets.map((bullet, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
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
                      className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltIsland>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
