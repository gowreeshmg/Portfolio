import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layout,
  Brain,
  Eye,
  Database,
  Cloud,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="w-4 h-4 text-slate-700 dark:text-slate-200" />,
  frontend: <Layout className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
  ml: <Brain className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
  cv: <Eye className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  backend: <Database className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
  devops: <Cloud className="w-4 h-4 text-sky-600 dark:text-sky-400" />,
};

const CATEGORY_THEMES: Record<
  string,
  { surface: string; bar: string; iconBg: string; check: string; chip: string }
> = {
  languages: {
    surface: 'bg-[#F7F9FC] dark:bg-[#0E1523] border-slate-200/90 dark:border-blue-400/20',
    bar: 'from-slate-700 via-blue-600 to-indigo-500',
    iconBg: 'bg-blue-50 dark:bg-blue-500/15 border-blue-200/80 dark:border-blue-400/25',
    check: 'text-blue-600 dark:text-blue-400',
    chip: 'bg-white/95 dark:bg-white/[0.06] border-slate-200/80 dark:border-white/10',
  },
  frontend: {
    surface: 'bg-[#F5F9FC] dark:bg-[#0C1625] border-sky-200/85 dark:border-sky-400/20',
    bar: 'from-sky-500 via-blue-500 to-cyan-500',
    iconBg: 'bg-sky-50 dark:bg-sky-500/15 border-sky-200/80 dark:border-sky-400/25',
    check: 'text-sky-600 dark:text-sky-400',
    chip: 'bg-white/95 dark:bg-white/[0.06] border-sky-200/70 dark:border-white/10',
  },
  ml: {
    surface: 'bg-[#F7F6FC] dark:bg-[#130F22] border-indigo-200/85 dark:border-indigo-400/20',
    bar: 'from-indigo-600 via-violet-500 to-purple-500',
    iconBg: 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200/80 dark:border-indigo-400/25',
    check: 'text-indigo-600 dark:text-indigo-400',
    chip: 'bg-white/95 dark:bg-white/[0.06] border-indigo-200/70 dark:border-white/10',
  },
  cv: {
    surface: 'bg-[#F5FBF8] dark:bg-[#091815] border-emerald-200/85 dark:border-emerald-400/20',
    bar: 'from-emerald-600 via-teal-500 to-green-500',
    iconBg: 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200/80 dark:border-emerald-400/25',
    check: 'text-emerald-600 dark:text-emerald-400',
    chip: 'bg-white/95 dark:bg-white/[0.06] border-emerald-200/70 dark:border-white/10',
  },
  backend: {
    surface: 'bg-[#FCF9F1] dark:bg-[#19140B] border-amber-200/85 dark:border-amber-400/20',
    bar: 'from-amber-500 via-orange-500 to-yellow-500',
    iconBg: 'bg-amber-50 dark:bg-amber-500/15 border-amber-200/80 dark:border-amber-400/25',
    check: 'text-amber-600 dark:text-amber-400',
    chip: 'bg-white/95 dark:bg-white/[0.06] border-amber-200/70 dark:border-white/10',
  },
  devops: {
    surface: 'bg-[#F5FAFA] dark:bg-[#091719] border-teal-200/85 dark:border-teal-400/20',
    bar: 'from-teal-500 via-cyan-500 to-sky-500',
    iconBg: 'bg-teal-50 dark:bg-teal-500/15 border-teal-200/80 dark:border-teal-400/25',
    check: 'text-teal-600 dark:text-teal-400',
    chip: 'bg-white/95 dark:bg-white/[0.06] border-teal-200/70 dark:border-white/10',
  },
};

export const SkillsSection: React.FC = () => {
  const [selected, setSelected] = useState<string>('all');
  const skillsSliderRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selected);

  const slideSkills = (dir: -1 | 1) => {
    sound.playClick();
    if (!skillsSliderRef.current) return;
    skillsSliderRef.current.scrollBy({
      left: dir * skillsSliderRef.current.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Architectural Left-Aligned Header + Sliding Domain Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="pb-6 mb-10 sm:mb-12 border-b border-slate-300/65 dark:border-white/10 text-left space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              02 / Technical Skills
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mt-1.5">
              Core Stack &amp; Capabilities
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
            Every language, framework, ML library, and deployment tool across my engineering workflow.
          </p>
        </div>

        {/* Sliding Pill Domain Selector */}
        <div className="flex items-center flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-1 p-1 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200/85 dark:border-white/10 w-full sm:w-fit">
          <button
            onClick={() => {
              sound.playClick();
              setSelected('all');
            }}
            className={`relative shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selected === 'all'
                ? 'text-white dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {selected === 'all' && (
              <motion.span
                layoutId="skills-filter-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-lg bg-slate-900 dark:bg-white -z-0"
              />
            )}
            <span className="relative z-10">All Domains</span>
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = selected === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  sound.playClick();
                  setSelected(cat.id);
                }}
                className={`relative shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'text-white dark:text-slate-900'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-slate-900 dark:bg-white -z-0"
                  />
                )}
                <span className="relative z-10">{cat.title}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Mobile 2-Row Sideways Scroll Controls */}
      {visibleCategories.length > 2 && (
        <div className="flex items-center justify-between sm:hidden mb-3 px-0.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Scroll Sideways • {visibleCategories.length} Domains
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => slideSkills(-1)}
              className="p-1.5 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              aria-label="Previous Skill Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => slideSkills(1)}
              className="p-1.5 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              aria-label="Next Skill Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2-Row Full-Width Sideways Snap Grid on Phone / 3x2 Grid on Desktop */}
      <motion.div
        ref={skillsSliderRef}
        layout
        className={`grid ${
          visibleCategories.length > 1
            ? 'grid-rows-2 grid-flow-col auto-cols-[100%] gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar'
            : 'grid-cols-1 gap-4'
        } sm:overflow-visible sm:grid-rows-none sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 text-left items-stretch`}
      >
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((cat, idx) => {
            const theme = CATEGORY_THEMES[cat.id] || CATEGORY_THEMES.languages;
            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="min-w-0 snap-start flex"
              >
                <TiltIsland
                  intensity={5}
                  delay={0}
                  enableScrollReveal={false}
                  className={`p-0 h-full w-full ${theme.surface}`}
                >
                  <div className={`h-[3px] w-full bg-gradient-to-r ${theme.bar}`} />
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-2.5 rounded-xl border ${theme.iconBg}`}>
                          {CATEGORY_ICONS[cat.id]}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-slate-900 dark:text-white text-base truncate">
                            {cat.title}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {cat.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 mt-auto border-t border-slate-200/75 dark:border-white/10">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium text-slate-800 dark:text-slate-100 transition-transform hover:-translate-y-0.5 ${theme.chip}`}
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
