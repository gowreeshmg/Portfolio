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

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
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
    <div className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-white/15 p-5 space-y-4 shadow-sm">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
            CrashVision AI Architecture Pipeline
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
    </div>
  );
};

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

  return (
    <div
      ref={cardRef}
      style={{
        top: `${86 + index * 22}px`,
        zIndex: 10 + index,
      }}
      className="lg:sticky"
    >
      <motion.div
        style={{ scale }}
        className="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#0f1422] border-[1.5px] border-slate-200/95 dark:border-white/15 shadow-[0_14px_40px_-10px_rgba(15,23,42,0.14),0_4px_14px_-4px_rgba(37,99,235,0.08)] dark:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.75)] transition-shadow duration-300"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10 mb-6">
          <div className="text-left min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-[11px] font-semibold text-accent-blue dark:text-blue-400 uppercase px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200/70 dark:border-blue-500/20">
                Project {project.number} • {project.category}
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
          <div className="lg:col-span-6 min-w-0 space-y-4 text-left">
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
          </div>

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
        className="island-surface rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-3">
          <Sliders className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
          <span>Featured Work &amp; Repositories</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Projects &amp; Live Interfaces
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Scroll down to watch each flagship project smoothly stack on top of the one before it.
        </p>
      </motion.div>

      {/* Flagship 5-Card Scroll-Stacking Deck */}
      <div className="space-y-12 sm:space-y-16 pb-6">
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
      <div className="mt-24 pt-12 border-t border-slate-200/80 dark:border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="island-surface rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-accent-blue dark:text-blue-400">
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

          <div className="flex flex-wrap gap-1.5">
            {moreCategories.map((cat) => (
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
                {cat === 'All' ? 'All Additional' : cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left items-stretch">
          {filteredMore.map((project, idx) => (
            <TiltIsland
              key={project.id}
              intensity={6}
              delay={idx * 0.05}
              className="p-5 sm:p-6 flex flex-col justify-between h-full"
            >
              <div className="space-y-4">
                <ProjectPreviewFrame project={project} />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono font-semibold text-accent-blue dark:text-blue-400">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">#{project.number}</span>
                  </div>
                  <h4 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                    {project.title}
                  </h4>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 mt-auto border-t border-slate-200/70 dark:border-white/10 space-y-3">
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-mono text-[10px] font-medium border border-slate-200/60 dark:border-white/10"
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
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Globe className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  )}
                </div>
              </div>
            </TiltIsland>
          ))}
        </div>
      </div>
    </section>
  );
};
