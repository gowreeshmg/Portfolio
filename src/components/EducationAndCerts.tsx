import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BadgeCheck, ShieldCheck } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';

const ISSUER_STYLES: Record<
  string,
  { surface: string; bar: string; badge: string; monogram: string }
> = {
  'Infosys Springboard': {
    surface:
      'bg-gradient-to-br from-white via-[#F4F8FF] to-[#E5EFFF] dark:from-[#0E172C] dark:to-[#142242] border-blue-200/85 dark:border-blue-400/25',
    bar: 'from-blue-600 to-indigo-500',
    badge:
      'bg-blue-100/90 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-500/30',
    monogram: 'IS',
  },
  Pacelab: {
    surface:
      'bg-gradient-to-br from-white via-[#F6F3FF] to-[#EAE2FF] dark:from-[#150F29] dark:to-[#1E163B] border-indigo-200/85 dark:border-indigo-400/25',
    bar: 'from-indigo-600 to-purple-500',
    badge:
      'bg-indigo-100/90 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30',
    monogram: 'PL',
  },
  TechMaggi: {
    surface:
      'bg-gradient-to-br from-white via-[#EFFDF7] to-[#D6F9E9] dark:from-[#081F1A] dark:to-[#0C2B23] border-emerald-200/85 dark:border-emerald-400/25',
    bar: 'from-emerald-600 to-teal-500',
    badge:
      'bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    monogram: 'TM',
  },
  Persevex: {
    surface:
      'bg-gradient-to-br from-white via-[#FFF9F2] to-[#FFEAD6] dark:from-[#20140B] dark:to-[#2B1B0F] border-amber-200/90 dark:border-amber-400/25',
    bar: 'from-amber-500 to-rose-500',
    badge:
      'bg-amber-100/90 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30',
    monogram: 'PX',
  },
};

const EDU_THEMES = [
  {
    surface:
      'bg-gradient-to-br from-white via-[#F4F7FF] to-[#E4ECFF] dark:from-[#0E162B] dark:to-[#14203F] border-indigo-200/85 dark:border-indigo-400/25',
    bar: 'from-blue-600 via-indigo-500 to-violet-500',
    period: 'text-indigo-700 dark:text-indigo-300',
    pill: 'bg-indigo-700 dark:bg-indigo-400 text-white dark:text-slate-950',
  },
  {
    surface:
      'bg-gradient-to-br from-white via-[#F0FDF8] to-[#D8F9EC] dark:from-[#091F1A] dark:to-[#0E2B24] border-emerald-200/85 dark:border-emerald-400/25',
    bar: 'from-emerald-600 via-teal-500 to-cyan-500',
    period: 'text-emerald-700 dark:text-emerald-300',
    pill: 'bg-emerald-700 dark:bg-emerald-400 text-white dark:text-slate-950',
  },
  {
    surface:
      'bg-gradient-to-br from-white via-[#FDF2F8] to-[#FCE7F3] dark:from-[#1E101C] dark:to-[#291526] border-rose-200/85 dark:border-rose-400/25',
    bar: 'from-rose-500 via-pink-500 to-purple-500',
    period: 'text-rose-700 dark:text-rose-300',
    pill: 'bg-rose-700 dark:bg-rose-400 text-white dark:text-slate-950',
  },
];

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
          className="island-surface bg-gradient-to-br from-white via-[#FDF2F8] to-[#FCE7F3]/75 dark:from-[#1D101B] dark:to-[#271525] border-rose-200/85 dark:border-rose-400/25 rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/90 dark:bg-rose-500/20 border border-rose-200/80 dark:border-rose-400/25 text-xs font-semibold text-rose-800 dark:text-rose-200 mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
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
          {EDUCATION.map((edu, idx) => {
            const theme = EDU_THEMES[idx % EDU_THEMES.length];
            return (
              <TiltIsland
                key={edu.degree}
                intensity={6}
                delay={idx * 0.06}
                className={`p-0 flex flex-col justify-between h-full ${theme.surface}`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.bar}`} />
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div className="space-y-2 mb-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-mono font-semibold ${theme.period}`}>
                        {edu.period}
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold ${theme.pill}`}>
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
                </div>
              </TiltIsland>
            );
          })}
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
          className="island-surface bg-gradient-to-br from-white via-[#F5F3FF] to-[#EDE9FE]/85 dark:from-[#151029] dark:to-[#1E163B] border-violet-200/85 dark:border-violet-400/25 rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-violet-100/90 dark:bg-violet-500/20 border border-violet-200/80 dark:border-violet-400/25 text-xs font-semibold text-violet-800 dark:text-violet-200 mb-3">
            <Award className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span>Credentials</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-2">
            Verified Certifications
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Accredited trainings across Python, Web Engineering, SQL, Data Science, and Artificial Intelligence.
          </p>
        </motion.div>

        {/* Mobile Swipe Hint */}
        <div className="flex items-center justify-between sm:hidden mb-3 px-1">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Swipe Credentials
          </span>
          <span className="text-[11px] font-mono text-violet-700 dark:text-violet-400 font-semibold">
            {CERTIFICATIONS.length} cards →
          </span>
        </div>

        {/* Horizontal Snap Deck on Phone / Symmetrical 3x2 Grid on Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-3 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 items-stretch text-left">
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
                className="w-[78vw] sm:w-auto shrink-0 snap-center h-full flex"
              >
                <TiltIsland
                  intensity={7}
                  delay={0}
                  enableScrollReveal={false}
                  className={`p-0 h-full group ${style.surface}`}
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
