import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';

export const EducationAndCerts: React.FC = () => {
  return (
    <section id="education" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="island-surface rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-12"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-3">
          <GraduationCap className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
          <span>Academic Background &amp; Credentials</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Education &amp; Certifications
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Formal engineering degree track alongside verified industry training programs.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        {/* Left Island Column: Education gliding from left */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 min-w-0 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full island-surface mb-1">
            <GraduationCap className="w-4 h-4 text-accent-blue dark:text-blue-400" />
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Education
            </h3>
          </div>

          {EDUCATION.map((edu, idx) => (
            <TiltIsland key={edu.degree} intensity={6} delay={idx * 0.06} className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    {edu.degree}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                    {edu.institution}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
                    {edu.period}
                  </p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-mono text-xs font-semibold">
                  {edu.score}
                </span>
              </div>
            </TiltIsland>
          ))}
        </motion.div>

        {/* Right Island Column: Certifications gliding from right */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 min-w-0 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full island-surface mb-1">
            <Award className="w-4 h-4 text-accent-indigo dark:text-indigo-400" />
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <TiltIsland
                key={`${cert.title}-${cert.issuer}`}
                intensity={7}
                delay={idx * 0.04}
                className="p-5 h-full"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-accent-blue dark:text-blue-400">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                    {cert.category}
                  </span>
                </div>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm leading-snug mb-1">
                  {cert.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {cert.issuer}
                </p>
              </TiltIsland>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
