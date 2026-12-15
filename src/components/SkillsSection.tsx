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
        className="island-surface rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-3xl mx-auto mb-12"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-3">
          <Layers className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
          <span>Technical Skills</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Core Stack &amp; Capabilities
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Every language, framework, ML library, and deployment tool listed across my engineering workflow.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-5">
          <button
            onClick={() => {
              sound.playClick();
              setSelected('all');
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              selected === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                : 'bg-slate-100/90 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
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
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selected === cat.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100/90 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Smooth Reflowing 3D Tilt Skill Islands */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0"
            >
              <TiltIsland intensity={7} delay={0} enableScrollReveal={false} className="p-6 h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-slate-100/90 dark:bg-white/10 border border-slate-200/70 dark:border-white/10">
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-transform hover:-translate-y-0.5"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {item}
                    </span>
                  ))}
                </div>
              </TiltIsland>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
