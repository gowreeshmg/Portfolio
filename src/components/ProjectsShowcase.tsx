import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  ArrowUpRight,
  Sliders,
  ShieldAlert,
  BarChart3,
  Globe,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { sound } from '../utils/audio';

/**
 * Browser-Framed Live Interface Screenshot Preview with 3D Entrance & Hover Zoom
 */
const ProjectPreviewFrame: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.image) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="group/frame relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/15 bg-white dark:bg-slate-900 shadow-md"
      >
        {/* Minimal Browser Chrome */}
        <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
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

        {/* Real Interface Screenshot */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
          <img
            src={project.image}
            alt={`${project.title} live interface`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/frame:scale-[1.04]"
          />
        </div>
      </motion.div>
    );
  }

  if (project.id === 'crashvision') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-slate-50/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/15 p-5 space-y-4 shadow-sm"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
              CrashVision AI Pipeline
            </span>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
            YOLOv8 + 3D-CNN
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left text-xs">
          <div className="p-3.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-1">
            <span className="font-mono text-[10px] text-slate-400">STAGE 01</span>
            <div className="font-semibold text-slate-900 dark:text-white">Live Video Ingest</div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              OpenCV stream capture &amp; frame preprocessing
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-1">
            <span className="font-mono text-[10px] text-accent-blue dark:text-blue-400">STAGE 02</span>
            <div className="font-semibold text-slate-900 dark:text-white">Spatial + Temporal</div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              YOLOv8 vehicle tracking &amp; 3D-CNN anomaly detection
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-1">
            <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">STAGE 03</span>
            <div className="font-semibold text-slate-900 dark:text-white">Operator Alerts</div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Real-time dashboard telemetry &amp; emergency alerts
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl bg-slate-50/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/15 p-6 space-y-4 shadow-sm text-left"
    >
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-accent-blue dark:text-blue-400">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-semibold text-slate-900 dark:text-white text-sm">
              Retail Sales Forecasting Dashboard
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Python • Streamlit • XGBoost • Plotly
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
          <span className="text-[10px] font-mono text-slate-400 block">DECOMPOSITION</span>
          <strong className="text-slate-900 dark:text-white">Statsmodels</strong>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
          <span className="text-[10px] font-mono text-accent-blue dark:text-blue-400 block">MODELING</span>
          <strong className="text-slate-900 dark:text-white">XGBoost</strong>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 block">CHARTS</span>
          <strong className="text-slate-900 dark:text-white">Plotly UI</strong>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Scroll-Based Stacking 3D Island — Each Repository Slides Over the Previous One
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

  // Smooth 3D pop-in & subtle compression as the next repository slides on top
  const scale = useTransform(
    scrollYProgress,
    [0, 0.32, 0.72, 1],
    [0.93, 1, 1, index === total - 1 ? 1 : 0.94]
  );
  const rotateX = useTransform(scrollYProgress, [0, 0.32, 0.78, 1], [7, 0, 0, -2.5]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.88, 1],
    [0.45, 1, 1, index === total - 1 ? 1 : 0.88]
  );

  // Compact vertical stacking increment so all 10 cards layer cleanly inside the viewport
  const topOffset = 80 + Math.min(index, 9) * 7;

  return (
    <div
      ref={cardRef}
      style={{ top: `${topOffset}px`, perspective: 1200 }}
      className="lg:sticky"
    >
      <motion.div
        style={{ scale, rotateX, opacity }}
        className="island-surface rounded-3xl p-5 sm:p-8 transition-shadow duration-300"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10 mb-6">
          <div className="text-left min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-[11px] font-semibold text-accent-blue dark:text-blue-400 uppercase px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200/70 dark:border-blue-500/20">
                {project.number} / {String(total).padStart(2, '0')} • {project.category}
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              {project.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs flex items-center gap-1.5 transition-all active:scale-95"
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
                className="px-4 py-2 rounded-xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-xs flex items-center gap-1.5 transition-all active:scale-95"
              >
                <Globe className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
                <span>Live App</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            )}
          </div>
        </div>

        {/* Two-Column Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left Column: Animated Text & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 min-w-0 space-y-4 text-left"
          >
            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              {project.description}
            </p>

            <div className="space-y-2 pt-1">
              {project.highlights.map((bullet, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-slate-100/90 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-mono text-[11px] font-medium border border-slate-200/70 dark:border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Live Interface Preview */}
          <div className="lg:col-span-6 min-w-0">
            <ProjectPreviewFrame project={project} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const categories = ['All', 'Web & UI/UX', 'AI & Vision', 'Interactive & Games', 'Data & ML'];

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header Island */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="island-surface rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-3xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-3">
          <Sliders className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
          <span>Projects &amp; Live Interfaces</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Scroll-Stacking Repository Showcase
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Scroll down to watch every GitHub repository and live interface smoothly slide up and stack over the previous one.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setFilter(cat);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                filter === cat
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100/90 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat === 'All' ? `All Repositories (${PROJECTS.length})` : cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Unified Stacking Deck for ALL Repositories */}
      <div className="space-y-10 sm:space-y-12">
        {visibleProjects.map((project, index) => (
          <StackingProjectIsland
            key={project.id}
            project={project}
            index={index}
            total={visibleProjects.length}
          />
        ))}
      </div>
    </section>
  );
};
