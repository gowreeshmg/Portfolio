import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  ArrowUpRight,
  Sliders,
  ShieldAlert,
  Globe,
  FolderGit2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

/**
 * Browser-Framed Live Interface Screenshot Preview
 */
const ProjectPreviewFrame: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.image) {
    return (
      <div className="group/frame relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/15 bg-white dark:bg-slate-900 shadow-md">
        <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
            {project.liveUrl ? project.liveUrl.replace('https://', '') : 'github.com/gowreeshmg'}
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="text-[10px] font-medium text-accent-blue dark:text-blue-400 hover:underline flex items-center gap-0.5"
            >
              Live <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <span className="w-6" />
          )}
        </div>

        <div className="relative aspect-[16/9] lg:aspect-[16/10] max-h-[155px] sm:max-h-[190px] lg:max-h-none w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
          <img
            src={project.image}
            alt={`${project.title} live interface`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/frame:scale-[1.04]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white/85 dark:bg-slate-900 border border-slate-200/90 dark:border-white/15 p-3.5 lg:p-5 space-y-2.5 lg:space-y-4 shadow-sm">
      <div className="flex items-center justify-between pb-2 lg:pb-3 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
            CrashVision AI Pipeline
          </span>
        </div>
        <span className="text-[10px] lg:text-[11px] font-mono px-2 lg:px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
          YOLOv8 + 3D-CNN
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-left text-xs">
        <div className="p-2.5 lg:p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-0.5 lg:space-y-1">
          <span className="font-mono text-[9px] lg:text-[10px] text-slate-400">STAGE 01</span>
          <div className="font-semibold text-slate-900 dark:text-white text-[11px] lg:text-xs">Video Ingest</div>
          <p className="hidden sm:block text-[10px] lg:text-[11px] text-slate-500 dark:text-slate-400">
            OpenCV capture &amp; frame stream
          </p>
        </div>
        <div className="p-2.5 lg:p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-0.5 lg:space-y-1">
          <span className="font-mono text-[9px] lg:text-[10px] text-accent-blue dark:text-blue-400">STAGE 02</span>
          <div className="font-semibold text-slate-900 dark:text-white text-[11px] lg:text-xs">Spatial + 3D</div>
          <p className="hidden sm:block text-[10px] lg:text-[11px] text-slate-500 dark:text-slate-400">
            YOLOv8 &amp; 3D-CNN anomaly check
          </p>
        </div>
        <div className="p-2.5 lg:p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-0.5 lg:space-y-1">
          <span className="font-mono text-[9px] lg:text-[10px] text-emerald-600 dark:text-emerald-400">STAGE 03</span>
          <div className="font-semibold text-slate-900 dark:text-white text-[11px] lg:text-xs">Alerts</div>
          <p className="hidden sm:block text-[10px] lg:text-[11px] text-slate-500 dark:text-slate-400">
            Real-time dashboard alerts
          </p>
        </div>
      </div>
    </div>
  );
};

interface ProjectTheme {
  surface: string;
  bar: string;
  badge: string;
  check: string;
  chip: string;
}

const PROJECT_THEMES: Record<string, ProjectTheme> = {
  'coca-cola': {
    surface:
      'bg-gradient-to-br from-[#FFF6F6] via-[#FFFDFD] to-[#FFE6E9] dark:from-[#210D12] dark:via-[#180A0E] dark:to-[#281016] border-rose-300/85 dark:border-rose-500/35',
    bar: 'from-rose-600 via-red-500 to-amber-500',
    badge:
      'text-rose-700 dark:text-rose-300 bg-rose-100/90 dark:bg-rose-500/20 border-rose-200 dark:border-rose-500/30',
    check: 'text-rose-600 dark:text-rose-400',
    chip: 'bg-rose-50/90 dark:bg-rose-500/10 border-rose-200/80 dark:border-rose-400/20 text-rose-900 dark:text-rose-200',
  },
  retinascan: {
    surface:
      'bg-gradient-to-br from-[#EFFDF7] via-[#FAFFFD] to-[#D4F8E8] dark:from-[#071E19] dark:via-[#081613] dark:to-[#0C2720] border-emerald-300/85 dark:border-emerald-500/35',
    bar: 'from-emerald-600 via-teal-500 to-cyan-500',
    badge:
      'text-emerald-700 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-500/30',
    check: 'text-emerald-600 dark:text-emerald-400',
    chip: 'bg-emerald-50/90 dark:bg-emerald-500/10 border-emerald-200/80 dark:border-emerald-400/20 text-emerald-950 dark:text-emerald-200',
  },
  neurosense: {
    surface:
      'bg-gradient-to-br from-[#F6F3FF] via-[#FCFAFF] to-[#E8DFFE] dark:from-[#150E29] dark:via-[#110C20] dark:to-[#1E1438] border-violet-300/85 dark:border-violet-500/35',
    bar: 'from-violet-600 via-indigo-500 to-fuchsia-500',
    badge:
      'text-violet-700 dark:text-violet-300 bg-violet-100/90 dark:bg-violet-500/20 border-violet-200 dark:border-violet-500/30',
    check: 'text-violet-600 dark:text-violet-400',
    chip: 'bg-violet-50/90 dark:bg-violet-500/10 border-violet-200/80 dark:border-violet-400/20 text-violet-950 dark:text-violet-200',
  },
  'kalyan-jewellers': {
    surface:
      'bg-gradient-to-br from-[#FFFBEB] via-[#FFFEFA] to-[#FEF0C3] dark:from-[#211808] dark:via-[#191207] dark:to-[#2B200B] border-amber-300/90 dark:border-amber-500/35',
    bar: 'from-amber-500 via-yellow-500 to-orange-500',
    badge:
      'text-amber-800 dark:text-amber-300 bg-amber-100/95 dark:bg-amber-500/20 border-amber-300/80 dark:border-amber-500/30',
    check: 'text-amber-600 dark:text-amber-400',
    chip: 'bg-amber-50/95 dark:bg-amber-500/10 border-amber-200/90 dark:border-amber-400/20 text-amber-950 dark:text-amber-200',
  },
  crashvision: {
    surface:
      'bg-gradient-to-br from-[#EFF6FF] via-[#FAFCFF] to-[#DBEAFE] dark:from-[#0A172A] dark:via-[#091222] dark:to-[#10223E] border-blue-300/85 dark:border-blue-500/35',
    bar: 'from-blue-600 via-sky-500 to-cyan-500',
    badge:
      'text-blue-700 dark:text-blue-300 bg-blue-100/90 dark:bg-blue-500/20 border-blue-200 dark:border-blue-500/30',
    check: 'text-blue-600 dark:text-blue-400',
    chip: 'bg-blue-50/90 dark:bg-blue-500/10 border-blue-200/80 dark:border-blue-400/20 text-blue-950 dark:text-blue-200',
  },
};

const DEFAULT_PROJECT_THEME: ProjectTheme = PROJECT_THEMES.crashvision;

/**
 * Scroll-Based Stacking Card — Each Card Pins & the Next Card Slides Directly On Top of It
 */
const StackingProjectIsland: React.FC<{
  project: ProjectItem;
  index: number;
  total: number;
}> = ({ project, index, total }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Subtle compression as subsequent card slides over it (stays 100% opaque so no bleed-through!)
  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.72, 1],
    [0.96, 1, 1, index === total - 1 ? 1 : 0.94]
  );

  const theme = PROJECT_THEMES[project.id] || DEFAULT_PROJECT_THEME;

  return (
    <div
      ref={cardRef}
      style={
        {
          '--stack-top-mobile': `${72 + index * 10}px`,
          '--stack-top-desktop': `${84 + index * 18}px`,
          zIndex: 10 + index,
        } as React.CSSProperties
      }
      className="sticky top-[var(--stack-top-mobile)] lg:top-[var(--stack-top-desktop)] snap-start"
    >
      <motion.div
        style={{ scale }}
        className={`h-[505px] sm:h-[530px] lg:h-[545px] flex flex-col rounded-3xl overflow-hidden border-[1.5px] ${theme.surface} shadow-[0_16px_44px_-10px_rgba(15,23,42,0.16),0_6px_18px_-4px_rgba(37,99,235,0.08)] dark:shadow-[0_22px_54px_-10px_rgba(0,0,0,0.8)] transition-shadow duration-300`}
      >
        {/* Signature Project Color Accent Bar */}
        <div className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${theme.bar}`} />

        <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col justify-between min-h-0">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 pb-3 lg:pb-5 border-b border-slate-200/80 dark:border-white/10 mb-3 lg:mb-5 shrink-0">
            <div className="text-left min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`font-mono text-[9.5px] sm:text-[10.5px] lg:text-[11px] font-semibold uppercase whitespace-nowrap px-2 lg:px-2.5 py-0.5 rounded-full border ${theme.badge}`}
                >
                  Project {project.number} • {project.category}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg sm:text-2xl lg:text-3xl text-slate-900 dark:text-white tracking-tight truncate">
                {project.title}
              </h3>
              <p className="text-xs lg:text-sm text-slate-600 dark:text-slate-300 font-medium mt-0.5 truncate">
                {project.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-[11px] lg:text-xs flex items-center gap-1.5 transition-all active:scale-95"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-[11px] lg:text-xs flex items-center gap-1 transition-all active:scale-95 shadow-2xs"
                >
                  <Globe className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
                  <span>Live</span>
                  <ArrowUpRight className="w-3 h-3 lg:w-3.5 lg:h-3.5 opacity-60" />
                </a>
              )}
            </div>
          </div>

          {/* Two-Column Body on Desktop / Preview-First Compact Body on Phone */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-7 items-center">
            <div className="order-2 lg:order-1 lg:col-span-6 min-w-0 space-y-2 lg:space-y-3 text-left">
              <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-[13px] lg:text-[14px] leading-relaxed line-clamp-2 lg:line-clamp-3">
                {project.description}
              </p>

              <div className="space-y-1.5 pt-0.5">
                {project.highlights.map((bullet, i) => (
                  <div
                    key={i}
                    className={`${i >= 2 ? 'hidden lg:flex' : 'flex'} items-start gap-2 text-[11px] lg:text-[12.5px] text-slate-700 dark:text-slate-300 leading-snug`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 mt-0.5 ${theme.check}`} />
                    <span className="line-clamp-2">{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1 lg:gap-1.5 pt-1">
                {project.techStack.map((tech, i) => (
                  <span
                    key={tech}
                    className={`${i >= 4 ? 'hidden sm:inline-flex' : 'inline-flex'} px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-lg font-mono text-[10px] lg:text-[11px] font-medium border ${theme.chip}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6 min-w-0">
              <ProjectPreviewFrame project={project} />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  // Top 5 Flagships: Coca-Cola -> RetinaScan -> NeuroSense AI -> Kalyan Jewellers -> CrashVision AI
  const flagshipProjects = PROJECTS.filter((p) => p.featured);
  const moreProjects = PROJECTS.filter((p) => !p.featured);

  const filteredMore =
    filter === 'All'
      ? moreProjects
      : moreProjects.filter((p) => p.category === filter);

  const moreCategories = ['All', 'Web & UI/UX', 'Interactive & Games'];

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="island-surface bg-gradient-to-br from-white via-[#F5F3FF] to-[#EDE9FE] dark:from-[#15112A] dark:to-[#1E173B] border-indigo-200/85 dark:border-indigo-400/25 rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-100/90 dark:bg-indigo-500/20 border border-indigo-200/70 dark:border-indigo-400/25 text-xs font-semibold text-indigo-800 dark:text-indigo-200 mb-3">
          <Sliders className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Featured Work &amp; Repositories</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Projects &amp; Live Interfaces
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Scroll down to watch each flagship project smoothly stack on top of the one before it.
        </p>
      </motion.div>

      {/* Flagship 5-Card Scroll-Stacking Deck (Sticky & Snapping on Both Phone and Desktop) */}
      <div className="space-y-8 sm:space-y-12 lg:space-y-16 pb-6">
        {flagshipProjects.map((project, index) => (
          <StackingProjectIsland
            key={project.id}
            project={project}
            index={index}
            total={flagshipProjects.length}
          />
        ))}
      </div>

      {/* Additional GitHub Repositories (CARNAGE, Pen Fight, CineMatch, Aaraanu Imposter) */}
      <div className="mt-20 sm:mt-24 pt-10 sm:pt-12 border-t border-indigo-200/70 dark:border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="island-surface bg-gradient-to-br from-white via-[#F0F9FF] to-[#E0F2FE] dark:from-[#0E182B] dark:to-[#13223B] border-sky-200/85 dark:border-sky-400/25 rounded-3xl p-5 sm:p-7 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 text-left"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <FolderGit2 className="w-3.5 h-3.5" />
              Additional Explorations
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
              More From GitHub
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Creative web interfaces, multiplayer physics games, and experimental builds.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 md:flex-wrap">
            {moreCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  sound.playClick();
                  setFilter(cat);
                }}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filter === cat
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                    : 'bg-white/85 dark:bg-white/10 border border-sky-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Additional' : cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="flex items-center justify-between md:hidden mb-3 px-1">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Swipe Repositories
          </span>
          <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-semibold">
            {filteredMore.length} cards →
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-6 text-left items-stretch">
          {filteredMore.map((project, idx) => {
            const isGame = project.category === 'Interactive & Games';
            const cardTint = isGame
              ? 'bg-gradient-to-br from-white via-[#FFF5F8] to-[#FCE7F3]/80 dark:from-[#1B0F1B] dark:to-[#241326] border-pink-200/85 dark:border-pink-400/25'
              : 'bg-gradient-to-br from-white via-[#F0F9FF] to-[#E0F2FE]/80 dark:from-[#0C1829] dark:to-[#11223B] border-sky-200/85 dark:border-sky-400/25';
            const topBar = isGame
              ? 'from-rose-500 via-pink-500 to-violet-500'
              : 'from-sky-500 via-blue-500 to-indigo-500';
            const catBadge = isGame
              ? 'text-pink-700 dark:text-pink-300'
              : 'text-sky-700 dark:text-sky-300';

            return (
              <div
                key={project.id}
                className="w-[85vw] sm:w-[70vw] md:w-auto shrink-0 snap-center flex"
              >
                <TiltIsland
                  intensity={6}
                  delay={idx * 0.05}
                  className={`p-0 flex flex-col justify-between h-full w-full ${cardTint}`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${topBar}`} />
                  <div className="p-4 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-4">
                      <ProjectPreviewFrame project={project} />

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className={`text-[11px] font-mono font-semibold ${catBadge}`}>
                            {project.category}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">#{project.number}</span>
                        </div>
                        <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                          {project.title}
                        </h4>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 md:line-clamp-none">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-auto border-t border-slate-200/70 dark:border-white/10 space-y-3">
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-mono text-[10px] font-medium border border-slate-200/80 dark:border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sound.playClick()}
                          className="flex-1 py-2 px-3 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub Repo</span>
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sound.playClick()}
                            className="flex-1 py-2 px-3 rounded-xl bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
                          >
                            <Globe className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltIsland>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
