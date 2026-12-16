import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

const ISSUER_STYLES: Record<
  string,
  { surface: string; bar: string; badge: string; monogram: string }
> = {
  'Infosys Springboard': {
    surface: 'bg-[#F5F8FD] dark:bg-[#0D1525] border-blue-200/85 dark:border-blue-400/20',
    bar: 'from-blue-600 to-indigo-500',
    badge:
      'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-500/30',
    monogram: 'IS',
  },
  Pacelab: {
    surface: 'bg-[#F7F6FC] dark:bg-[#130F21] border-indigo-200/85 dark:border-indigo-400/20',
    bar: 'from-indigo-600 to-purple-500',
    badge:
      'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-500/30',
    monogram: 'PL',
  },
  TechMaggi: {
    surface: 'bg-[#F5FBF8] dark:bg-[#091815] border-emerald-200/85 dark:border-emerald-400/20',
    bar: 'from-emerald-600 to-teal-500',
    badge:
      'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-500/30',
    monogram: 'TM',
  },
  Persevex: {
    surface: 'bg-[#FCF9F1] dark:bg-[#19140B] border-amber-200/85 dark:border-amber-400/20',
    bar: 'from-amber-500 to-rose-500',
    badge:
      'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-500/30',
    monogram: 'PX',
  },
};

const EDU_THEMES = [
  {
    surface: 'bg-[#F5F8FD] dark:bg-[#0D1525] border-blue-200/85 dark:border-blue-400/20',
    bar: 'from-blue-600 via-indigo-500 to-violet-500',
    period: 'text-blue-700 dark:text-blue-300',
    pill: 'bg-slate-900 dark:bg-white text-white dark:text-slate-900',
  },
  {
    surface: 'bg-[#F5FBF8] dark:bg-[#091815] border-emerald-200/85 dark:border-emerald-400/20',
    bar: 'from-emerald-600 via-teal-500 to-cyan-500',
    period: 'text-emerald-700 dark:text-emerald-300',
    pill: 'bg-emerald-700 dark:bg-emerald-400 text-white dark:text-slate-950',
  },
  {
    surface: 'bg-[#FCF7F9] dark:bg-[#190F17] border-rose-200/85 dark:border-rose-400/20',
    bar: 'from-rose-500 via-pink-500 to-purple-500',
    period: 'text-rose-700 dark:text-rose-300',
    pill: 'bg-rose-700 dark:bg-rose-400 text-white dark:text-slate-950',
  },
];

export const EducationAndCerts: React.FC = () => {
  const certsSliderRef = useRef<HTMLDivElement>(null);

  const slideCerts = (dir: -1 | 1) => {
    sound.playClick();
    if (!certsSliderRef.current) return;
    certsSliderRef.current.scrollBy({
      left: dir * certsSliderRef.current.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative space-y-16 sm:space-y-24">
      {/* SECTION A: EDUCATION */}
      <section id="education" className="relative pt-20 sm:pt-28 px-4 sm:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 sm:mb-12 border-b border-slate-300/65 dark:border-white/10 text-left"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-400">
              04 / Academic Background
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mt-1.5">
              Education
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
            B.Tech in Artificial Intelligence &amp; Machine Learning alongside CBSE Computer Science foundations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch text-left">
          {EDUCATION.map((edu, idx) => {
            const theme = EDU_THEMES[idx % EDU_THEMES.length];
            return (
              <TiltIsland
                key={edu.degree}
                intensity={5}
                delay={idx * 0.05}
                className={`p-0 flex flex-col justify-between h-full ${theme.surface}`}
              >
                <div className={`h-[3px] w-full bg-gradient-to-r ${theme.bar}`} />
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                  <div className="space-y-2 mb-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-mono font-semibold ${theme.period}`}>
                        {edu.period}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] font-semibold ${theme.pill}`}>
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-snug pt-1">
                      {edu.degree}
                    </h3>
                  </div>

                  <div className="pt-4 mt-auto border-t border-slate-200/75 dark:border-white/10">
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

      {/* SECTION B: VERIFIED CERTIFICATIONS */}
      <section id="certifications" className="relative pb-12 px-4 sm:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 sm:mb-12 border-b border-slate-300/65 dark:border-white/10 text-left"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              05 / Credentials
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mt-1.5">
              Verified Certifications
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
            Accredited trainings across Python, Web Engineering, SQL, Data Science, and Artificial Intelligence.
          </p>
        </motion.div>

        {/* Mobile 2-Row Sideways Scroll Controls */}
        <div className="flex items-center justify-between sm:hidden mb-3 px-0.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Scroll Sideways • {CERTIFICATIONS.length} Credentials
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => slideCerts(-1)}
              className="p-1.5 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              aria-label="Previous Credentials Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => slideCerts(1)}
              className="p-1.5 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              aria-label="Next Credentials Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Row Full-Width Sideways Snap Grid on Phone / Symmetrical 3x2 Grid on Desktop */}
        <div
          ref={certsSliderRef}
          className="grid grid-rows-2 grid-flow-col auto-cols-[100%] gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar sm:overflow-visible sm:grid-rows-none sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 items-stretch text-left"
        >
          {CERTIFICATIONS.map((cert, idx) => {
            const style = ISSUER_STYLES[cert.issuer] || ISSUER_STYLES['Infosys Springboard'];
            return (
              <motion.div
                key={`${cert.title}-${cert.issuer}`}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full flex snap-start min-w-0"
              >
                <TiltIsland
                  intensity={5}
                  delay={0}
                  enableScrollReveal={false}
                  className={`p-0 h-full w-full group flex flex-col justify-between ${style.surface}`}
                >
                  <div className={`h-[3px] w-full bg-gradient-to-r ${style.bar}`} />
                  <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center font-display font-bold text-xs transition-transform duration-300 group-hover:scale-105 ${style.badge}`}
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

                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h3>

                    <div className="pt-3 mt-auto border-t border-slate-200/75 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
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
