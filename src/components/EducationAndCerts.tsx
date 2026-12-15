import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BadgeCheck, ShieldCheck } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';

const ISSUER_STYLES: Record<string, { bar: string; badge: string; monogram: string }> = {
  'Infosys Springboard': {
    bar: 'from-blue-600 to-indigo-500',
    badge: 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-500/30',
    monogram: 'IS',
  },
  Pacelab: {
    bar: 'from-indigo-600 to-purple-500',
    badge: 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30',
    monogram: 'PL',
  },
  TechMaggi: {
    bar: 'from-emerald-600 to-teal-500',
    badge: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    monogram: 'TM',
  },
  Persevex: {
    bar: 'from-amber-500 to-rose-500',
    badge: 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30',
    monogram: 'PX',
  },
};

export const EducationAndCerts: React.FC = () => {
  return (
    <div className="relative space-y-20 sm:space-y-24">
      {/* ================================================================ */}
      {/* SECTION A: EDUCATION (3-Column Equal-Height Horizontal Row)      */}
      {/* ================================================================ */}
      <section id="education" className="relative pt-20 sm:pt-28 px-4 sm:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="island-surface rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-2">
            Education
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            B.Tech in Artificial Intelligence &amp; Machine Learning alongside CBSE Computer Science foundations.
          </p>
        </motion.div>

        {/* Symmetrical 3-Column Equal-Height Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch text-left">
          {EDUCATION.map((edu, idx) => (
            <TiltIsland
              key={edu.degree}
              intensity={6}
              delay={idx * 0.06}
              className="p-6 flex flex-col justify-between h-full"
            >
              <div className="space-y-2 mb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-medium text-accent-blue dark:text-blue-400">
                    {edu.period}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-mono text-[11px] font-semibold">
                    {edu.score}
                  </span>
                </div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-snug pt-1">
                  {edu.degree}
                </h3>
              </div>

              <div className="pt-4 mt-auto border-t border-slate-200/70 dark:border-white/10">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                  {edu.institution}
                </p>
              </div>
            </TiltIsland>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION B: VERIFIED CERTIFICATIONS (3x2 Symmetrical Grid)        */}
      {/* ================================================================ */}
      <section id="certifications" className="relative pb-12 px-4 sm:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="island-surface rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-3">
            <Award className="w-3.5 h-3.5 text-accent-indigo dark:text-indigo-400" />
            <span>Credentials</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-2">
            Verified Certifications
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Accredited trainings across Python, Web Engineering, SQL, Data Science, and Artificial Intelligence.
          </p>
        </motion.div>

        {/* Symmetrical 3x2 Equal-Height Credential Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch text-left">
          {CERTIFICATIONS.map((cert, idx) => {
            const style = ISSUER_STYLES[cert.issuer] || ISSUER_STYLES['Infosys Springboard'];
            return (
              <motion.div
                key={`${cert.title}-${cert.issuer}`}
                initial={{ opacity: 0, y: 24, rotateY: 8, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ perspective: 1000 }}
                className="h-full"
              >
                <TiltIsland
                  intensity={7}
                  delay={0}
                  enableScrollReveal={false}
                  className="p-0 h-full group"
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`} />

                  <div className="p-5 flex flex-col justify-between h-[calc(100%-6px)] space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center font-display font-bold text-xs shadow-2xs transition-transform duration-300 group-hover:scale-110 ${style.badge}`}
                        >
                          {style.monogram}
                        </div>
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                            {cert.category}
                          </span>
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {cert.issuer}
                          </span>
                        </div>
                      </div>

                      <BadgeCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    </div>

                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug group-hover:text-accent-blue dark:group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h3>

                    <div className="pt-3 mt-auto border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Credential
                      </span>
                      <span>0{idx + 1}</span>
                    </div>
                  </div>
                </TiltIsland>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
