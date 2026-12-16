import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Layout, Brain, Eye, Database, Cloud, Check, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="w-4 h-4 text-slate-700 dark:text-slate-200" />,
  frontend: <Layout className="w-4 h-4 text-accent-blue dark:text-blue-400" />,
  ml: <Brain className="w-4 h-4 text-accent-indigo dark:text-indigo-400" />,
  cv: <Eye className="w-4 h-4 text-accent-emerald dark:text-emerald-400" />,
  backend: <Database className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
  devops: <Cloud className="w-4 h-4 text-sky-600 dark:text-sky-400" />,
};

const CATEGORY_THEMES: Record<
  string,
  { surface: string; bar: string; iconBg: string; check: string; chip: string }
> = {
  languages: {
    surface:
      'bg-gradient-to-br from-white via-[#F5F8FF] to-[#E6EEFF] dark:from-[#0E1629] dark:to-[#13203B] border-blue-200/85 dark:border-blue-400/25',
    bar: 'from-slate-700 via-blue-600 to-indigo-500',
    iconBg: 'bg-blue-100/90 dark:bg-blue-500/20 border-blue-200 dark:border-blue-400/30',
    check: 'text-blue-600 dark:text-blue-400',
    chip: 'bg-white/85 dark:bg-white/10 border-blue-200/70 dark:border-blue-400/20',
  },
  frontend: {
    surface:
      'bg-gradient-to-br from-white via-[#F0F9FF] to-[#DCEFFF] dark:from-[#0C182B] dark:to-[#112440] border-sky-200/85 dark:border-sky-400/25',
    bar: 'from-sky-500 via-blue-500 to-cyan-500',
    iconBg: 'bg-sky-100/90 dark:bg-sky-500/20 border-sky-200 dark:border-sky-400/30',
    check: 'text-sky-600 dark:text-sky-400',
    chip: 'bg-white/85 dark:bg-white/10 border-sky-200/70 dark:border-sky-400/20',
  },
  ml: {
    surface:
      'bg-gradient-to-br from-white via-[#F5F3FF] to-[#E9E3FF] dark:from-[#150F2B] dark:to-[#1E163D] border-indigo-200/85 dark:border-indigo-400/25',
    bar: 'from-indigo-600 via-violet-500 to-purple-500',
    iconBg: 'bg-indigo-100/90 dark:bg-indigo-500/20 border-indigo-200 dark:border-indigo-400/30',
    check: 'text-indigo-600 dark:text-indigo-400',
    chip: 'bg-white/85 dark:bg-white/10 border-indigo-200/70 dark:border-indigo-400/20',
  },
  cv: {
    surface:
      'bg-gradient-to-br from-white via-[#ECFDF5] to-[#D5FAEA] dark:from-[#081F1A] dark:to-[#0C2B24] border-emerald-200/85 dark:border-emerald-400/25',
    bar: 'from-emerald-600 via-teal-500 to-green-500',
    iconBg: 'bg-emerald-100/90 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-400/30',
    check: 'text-emerald-600 dark:text-emerald-400',
    chip: 'bg-white/85 dark:bg-white/10 border-emerald-200/70 dark:border-emerald-400/20',
  },
  backend: {
    surface:
      'bg-gradient-to-br from-white via-[#FFFBEB] to-[#FEF2C7] dark:from-[#1E170A] dark:to-[#29200D] border-amber-200/85 dark:border-amber-400/25',
    bar: 'from-amber-500 via-orange-500 to-yellow-500',
    iconBg: 'bg-amber-100/90 dark:bg-amber-500/20 border-amber-200 dark:border-amber-400/30',
    check: 'text-amber-600 dark:text-amber-400',
    chip: 'bg-white/85 dark:bg-white/10 border-amber-200/70 dark:border-amber-400/20',
  },
  devops: {
    surface:
      'bg-gradient-to-br from-white via-[#F0FDFA] to-[#CCFBF1]/80 dark:from-[#081E21] dark:to-[#0D2B30] border-teal-200/85 dark:border-teal-400/25',
    bar: 'from-teal-500 via-cyan-500 to-sky-500',
    iconBg: 'bg-teal-100/90 dark:bg-teal-500/20 border-teal-200 dark:border-teal-400/30',
    check: 'text-teal-600 dark:text-teal-400',
    chip: 'bg-white/85 dark:bg-white/10 border-teal-200/70 dark:border-teal-400/20',
  },
};

export const SkillsSection: React.FC = () => {
  const [selected, setSelected] = useState<string>('all');

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selected);

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="island-surface bg-gradient-to-br from-white via-[#F0FDF9] to-[#D1FAE5]/70 dark:from-[#0A1E1B] dark:to-[#102A26] border-emerald-200/85 dark:border-emerald-400/25 rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-3xl mx-auto mb-12"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-500/20 border border-emerald-200/80 dark:border-emerald-400/25 text-xs font-semibold text-emerald-800 dark:text-emerald-200 mb-3">
          <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Technical Skills</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Core Stack &amp; Capabilities
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Every language, framework, ML library, and deployment tool listed across my engineering workflow.
        </p>

        {/* Filter Pills (Horizontally scrollable on Phone / Centered Wrap on Desktop) */}
        <div className="flex items-center justify-start sm:justify-center flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-1.5 mt-5 pb-1 sm:pb-0">
          <button
            onClick={() => {
              sound.playClick();
              setSelected('all');
            }}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              selected === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                : 'bg-white/85 dark:bg-white/10 border border-emerald-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                sound.playClick();
                setSelected(cat.id);
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selected === cat.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-white/85 dark:bg-white/10 border border-emerald-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Mobile Swipe Hint */}
      <div className="flex items-center justify-between sm:hidden mb-3 px-1">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Swipe Skill Domains
        </span>
        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
          {visibleCategories.length} cards →
        </span>
      </div>

      {/* Horizontal Snap Deck on Phone / 3-Column Tilt Grid on Desktop */}
      <motion.div
        layout
        className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-3 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 text-left items-stretch"
      >
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((cat, idx) => {
            const theme = CATEGORY_THEMES[cat.id] || CATEGORY_THEMES.languages;
            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="w-[82vw] sm:w-auto shrink-0 snap-center min-w-0 flex"
              >
                <TiltIsland
                  intensity={7}
                  delay={0}
                  enableScrollReveal={false}
                  className={`p-0 h-full ${theme.surface}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${theme.bar}`} />
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2.5 rounded-xl border ${theme.iconBg}`}>
                        {CATEGORY_ICONS[cat.id]}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{cat.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 mt-auto border-t border-slate-200/70 dark:border-white/10">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold text-slate-800 dark:text-slate-100 transition-transform hover:-translate-y-0.5 ${theme.chip}`}
                        >
                          <Check className={`w-3.5 h-3.5 ${theme.check}`} />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltIsland>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
