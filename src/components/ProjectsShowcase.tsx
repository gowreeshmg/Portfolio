import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  ArrowUpRight,
  ShieldAlert,
  Globe,
  Cpu,
  Monitor,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

interface ProjectTheme {
  surface: string;
  bar: string;
  accentText: string;
  badge: string;
  check: string;
  chip: string;
}

const PROJECT_THEMES: Record<string, ProjectTheme> = {
  'coca-cola': {
    surface:
      'bg-[#FCF7F7] dark:bg-[#190D10] border-rose-200/90 dark:border-rose-500/25',
    bar: 'from-rose-600 via-red-500 to-amber-500',
    accentText: 'text-rose-700 dark:text-rose-300',
    badge:
      'text-rose-700 dark:text-rose-300 bg-rose-100/75 dark:bg-rose-500/15 border-rose-200/80 dark:border-rose-500/25',
    check: 'text-rose-600 dark:text-rose-400',
    chip: 'bg-white/90 dark:bg-rose-500/10 border-rose-200/70 dark:border-rose-400/20 text-slate-800 dark:text-rose-100',
  },
  retinascan: {
    surface:
      'bg-[#F5FBF8] dark:bg-[#091815] border-emerald-200/90 dark:border-emerald-500/25',
    bar: 'from-emerald-600 via-teal-500 to-cyan-500',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    badge:
      'text-emerald-700 dark:text-emerald-300 bg-emerald-100/75 dark:bg-emerald-500/15 border-emerald-200/80 dark:border-emerald-500/25',
    check: 'text-emerald-600 dark:text-emerald-400',
    chip: 'bg-white/90 dark:bg-emerald-500/10 border-emerald-200/70 dark:border-emerald-400/20 text-slate-800 dark:text-emerald-100',
  },
  neurosense: {
    surface:
      'bg-[#F7F6FC] dark:bg-[#130F21] border-violet-200/90 dark:border-violet-500/25',
    bar: 'from-violet-600 via-indigo-500 to-fuchsia-500',
    accentText: 'text-violet-700 dark:text-violet-300',
    badge:
      'text-violet-700 dark:text-violet-300 bg-violet-100/75 dark:bg-violet-500/15 border-violet-200/80 dark:border-violet-500/25',
    check: 'text-violet-600 dark:text-violet-400',
    chip: 'bg-white/90 dark:bg-violet-500/10 border-violet-200/70 dark:border-violet-400/20 text-slate-800 dark:text-violet-100',
  },
  'kalyan-jewellers': {
    surface:
      'bg-[#FCF9F0] dark:bg-[#1A1409] border-amber-200/95 dark:border-amber-500/25',
    bar: 'from-amber-500 via-yellow-500 to-orange-500',
    accentText: 'text-amber-800 dark:text-amber-300',
    badge:
      'text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-500/15 border-amber-300/75 dark:border-amber-500/25',
    check: 'text-amber-600 dark:text-amber-400',
    chip: 'bg-white/90 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-400/20 text-slate-800 dark:text-amber-100',
  },
  crashvision: {
    surface:
      'bg-[#F5F8FD] dark:bg-[#0B1525] border-blue-200/90 dark:border-blue-500/25',
    bar: 'from-blue-600 via-sky-500 to-cyan-500',
    accentText: 'text-blue-700 dark:text-blue-300',
    badge:
      'text-blue-700 dark:text-blue-300 bg-blue-100/75 dark:bg-blue-500/15 border-blue-200/80 dark:border-blue-500/25',
    check: 'text-blue-600 dark:text-blue-400',
    chip: 'bg-white/90 dark:bg-blue-500/10 border-blue-200/70 dark:border-blue-400/20 text-slate-800 dark:text-blue-100',
  },
};

const ARCHITECTURE_STAGES: Record<
  string,
  { label: string; title: string; detail: string }[]
> = {
  'coca-cola': [
    { label: '01 / SCENE', title: 'React Three Fiber + GLTF', detail: 'Custom 3D can geometry with dynamic lighting & floating bubble particle physics.' },
    { label: '02 / MOTION', title: 'GSAP ScrollTrigger + Lenis', detail: '700vh timeline scrubbing seamlessly synchronized with smoothed wheel interpolation.' },
    { label: '03 / EDGE', title: 'Next.js App Router + Tailwind', detail: 'Modular BentoGrid & VideoSection editorial layout deployed on Vercel CDN.' },
  ],
  retinascan: [
    { label: '01 / INGEST', title: 'Optical Enhancement Pipeline', detail: 'Preprocesses raw fundus & eye imagery to normalize contrast and illumination.' },
    { label: '02 / MODEL', title: 'PyTorch + TensorFlow Ensemble', detail: 'Multi-model feature classification voting for reliable retinal risk grading.' },
    { label: '03 / SERVE', title: 'Flask API + HF Spaces', detail: 'Low-latency clinical inference served publicly via Hugging Face Spaces.' },
  ],
  neurosense: [
    { label: '01 / INPUT', title: 'Dual Text + Whisper Voice', detail: 'Ingests narrative writing and spoken audio simultaneously for stress cues.' },
    { label: '02 / XAI', title: 'Ensemble + LIME & SHAP', detail: 'Rank-based ML classifiers with transparent feature attribution scoring.' },
    { label: '03 / CLIENT', title: 'FastAPI + Edge CBT Assistant', detail: 'Glassmorphic Vercel UI paired with FastAPI backend and guided CBT reframing.' },
  ],
  'kalyan-jewellers': [
    { label: '01 / MOTION', title: '3D Pointer-Reactive Cards', detail: 'Custom React perspective tilt surfaces reacting cleanly to cursor coordinates.' },
    { label: '02 / RHYTHM', title: 'Velocity Marquee Loader', detail: 'Scroll-aware editorial pacing paired with responsive luxury typography.' },
    { label: '03 / BUILD', title: 'Vite + React + Tailwind CSS', detail: 'High-contrast media optimization and instant edge delivery via Vercel.' },
  ],
  crashvision: [
    { label: '01 / STREAM', title: 'Live Video Ingest (OpenCV)', detail: 'Frame capture and normalization from real-time traffic surveillance feeds.' },
    { label: '02 / VISION', title: 'YOLOv8 + 3D-CNN Temporal', detail: 'Spatial vehicle bounding boxes combined with temporal anomaly sequence analysis.' },
    { label: '03 / ALERT', title: 'Operator Telemetry Dashboard', detail: 'Instant accident flagging to accelerate emergency dispatch response.' },
  ],
};

/**
 * Browser-Framed Live Screenshot or Architecture Inspector
 */
const ProjectPreviewFrame: React.FC<{
  project: ProjectItem;
  mode?: 'preview' | 'arch';
  theme?: ProjectTheme;
}> = ({ project, mode = 'preview', theme }) => {
  if (mode === 'arch' && ARCHITECTURE_STAGES[project.id]) {
    const stages = ARCHITECTURE_STAGES[project.id];
    return (
      <div className="rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-white/15 p-3.5 lg:p-4 space-y-2.5 shadow-xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200/75 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Cpu className={`w-4 h-4 ${theme?.accentText || 'text-blue-600'}`} />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              System Architecture
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate-400">
            {project.techStack.slice(0, 2).join(' • ')}
          </span>
        </div>

        <div className="space-y-2">
          {stages.map((s) => (
            <div
              key={s.label}
              className="p-2.5 rounded-lg bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 text-left"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-mono text-[9.5px] font-semibold ${theme?.accentText || 'text-blue-600'}`}>
                  {s.label}
                </span>
                <span className="font-display font-semibold text-xs text-slate-900 dark:text-white truncate">
                  {s.title}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug mt-0.5 line-clamp-2">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.image) {
    return (
      <div className="group/frame relative rounded-xl overflow-hidden border border-slate-200/90 dark:border-white/15 bg-white dark:bg-slate-900 shadow-xs">
        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-100/80 dark:bg-slate-800/90 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-[180px]">
            {project.liveUrl ? project.liveUrl.replace('https://', '') : 'github.com/gowreeshmg'}
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="text-[10px] font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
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
            className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover/frame:scale-[1.02]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200/90 dark:border-white/15 p-3.5 lg:p-5 space-y-2.5 lg:space-y-4 shadow-xs">
      <div className="flex items-center justify-between pb-2 lg:pb-3 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
            CrashVision AI Pipeline
          </span>
        </div>
        <span className="text-[10px] lg:text-[11px] font-mono px-2 lg:px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
          YOLOv8 + 3D-CNN
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-left text-xs">
        <div className="p-2.5 lg:p-3 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-0.5">
          <span className="font-mono text-[9px] lg:text-[10px] text-slate-400">STAGE 01</span>
          <div className="font-semibold text-slate-900 dark:text-white text-[11px] lg:text-xs">Video Ingest</div>
          <p className="hidden sm:block text-[10px] lg:text-[11px] text-slate-500 dark:text-slate-400">
            OpenCV frame stream
          </p>
        </div>
        <div className="p-2.5 lg:p-3 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-0.5">
          <span className="font-mono text-[9px] lg:text-[10px] text-blue-600 dark:text-blue-400">STAGE 02</span>
          <div className="font-semibold text-slate-900 dark:text-white text-[11px] lg:text-xs">Spatial + 3D</div>
          <p className="hidden sm:block text-[10px] lg:text-[11px] text-slate-500 dark:text-slate-400">
            YOLOv8 &amp; 3D-CNN
          </p>
        </div>
        <div className="p-2.5 lg:p-3 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-0.5">
          <span className="font-mono text-[9px] lg:text-[10px] text-emerald-600 dark:text-emerald-400">STAGE 03</span>
          <div className="font-semibold text-slate-900 dark:text-white text-[11px] lg:text-xs">Alerts</div>
          <p className="hidden sm:block text-[10px] lg:text-[11px] text-slate-500 dark:text-slate-400">
            Operator dispatch
          </p>
        </div>
      </div>
    </div>
  );
};

const DEFAULT_PROJECT_THEME: ProjectTheme = PROJECT_THEMES.crashvision;

/**
 * Scroll-Based Stacking Card with Interactive Live UI / Architecture Mode Switcher
 */
/**
 * Scroll-Based Stacking Card (Tap on Phone Opens Full Scroll-Locked Inspector Sheet)
 */
const StackingProjectIsland: React.FC<{
  project: ProjectItem;
  index: number;
  total: number;
  onExpandMobile: (project: ProjectItem) => void;
}> = ({ project, index, total, onExpandMobile }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'preview' | 'arch'>('preview');

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.72, 1],
    [0.97, 1, 1, index === total - 1 ? 1 : 0.95]
  );

  const theme = PROJECT_THEMES[project.id] || DEFAULT_PROJECT_THEME;

  const handleMobileTap = () => {
    if (window.innerWidth >= 1024) return;
    sound.playClick();
    onExpandMobile(project);
  };

  return (
    <div
      ref={cardRef}
      style={
        {
          '--stack-top-mobile': `${148 + index * 8}px`,
          '--stack-top-desktop': `${194 + index * 14}px`,
          zIndex: 10 + index,
        } as React.CSSProperties
      }
      className="sticky top-[var(--stack-top-mobile)] lg:top-[var(--stack-top-desktop)] snap-start"
    >
      <motion.div
        data-avatar-island="true"
        data-avatar-project="true"
        data-avatar-project-idx={index}
        data-avatar-project-title={project.title}
        style={{ scale }}
        onClick={handleMobileTap}
        className={`h-[480px] sm:h-[520px] lg:h-[500px] overflow-hidden flex flex-col rounded-2xl border ${theme.surface} shadow-[0_14px_38px_-12px_rgba(15,23,42,0.14)] dark:shadow-[0_22px_54px_-12px_rgba(0,0,0,0.8)] transition-all duration-300 cursor-pointer lg:cursor-default`}
      >
        <div className={`h-[3px] w-full shrink-0 bg-gradient-to-r ${theme.bar}`} />
        <div className="p-3.5 sm:p-6 lg:px-8 lg:py-6 flex-1 flex flex-col justify-between min-h-0">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-2.5 lg:pb-3.5 border-b border-slate-200/80 dark:border-white/10 mb-2.5 lg:mb-4 shrink-0">
            <div className="text-left min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`font-mono text-[9.5px] sm:text-[10.5px] lg:text-[11px] font-semibold uppercase whitespace-nowrap px-2 py-0.5 rounded-md border ${theme.badge}`}
                >
                  {project.number} / {project.category}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg sm:text-2xl lg:text-3xl text-slate-900 dark:text-white tracking-tight truncate">
                {project.title}
              </h3>
              <p className="text-xs lg:text-sm text-slate-600 dark:text-slate-300 font-medium mt-0.5 truncate">
                {project.subtitle}
              </p>
            </div>

            {/* Interactive Controls */}
            <div
              className="flex items-center gap-1.5 sm:gap-2 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              {project.image && (
                <div className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-slate-200/60 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 mr-1">
                  <button
                    onClick={() => {
                      sound.playClick();
                      setViewMode('preview');
                    }}
                    className={`relative px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors flex items-center gap-1 ${
                      viewMode === 'preview'
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {viewMode === 'preview' && (
                      <motion.span
                        layoutId={`mode-pill-${project.id}`}
                        className="absolute inset-0 rounded-md bg-white dark:bg-slate-800 shadow-2xs -z-0"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <Monitor className="w-3 h-3 relative z-10" />
                    <span className="relative z-10">Preview</span>
                  </button>
                  <button
                    onClick={() => {
                      sound.playClick();
                      setViewMode('arch');
                    }}
                    className={`relative px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors flex items-center gap-1 ${
                      viewMode === 'arch'
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {viewMode === 'arch' && (
                      <motion.span
                        layoutId={`mode-pill-${project.id}`}
                        className="absolute inset-0 rounded-md bg-white dark:bg-slate-800 shadow-2xs -z-0"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <Cpu className="w-3 h-3 relative z-10" />
                    <span className="relative z-10">Specs</span>
                  </button>
                </div>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="px-2.5 sm:px-3 lg:px-3.5 py-1.5 lg:py-2 rounded-lg bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-[11px] lg:text-xs flex items-center gap-1 transition-all active:scale-95"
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
                  className="px-2.5 sm:px-3 lg:px-3.5 py-1.5 lg:py-2 rounded-lg bg-white/95 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-[11px] lg:text-xs flex items-center gap-1 transition-all active:scale-95"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Live</span>
                  <ArrowUpRight className="w-3 h-3 lg:w-3.5 lg:h-3.5 opacity-60" />
                </a>
              )}

              <button
                onClick={() => {
                  sound.playClick();
                  onExpandMobile(project);
                }}
                className="lg:hidden p-1.5 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
                aria-label="Read all project details"
                title="Expand"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Two-Column Body on Desktop / Preview-First Summary on Phone */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-7 items-center">
            <div className="order-2 lg:order-1 lg:col-span-6 min-w-0 space-y-2 lg:space-y-3 text-left">
              <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-[13px] lg:text-[14px] leading-relaxed line-clamp-2 lg:line-clamp-3">
                {project.description}
              </p>

              <div className="space-y-1.5 pt-0.5">
                {project.highlights.map((bullet, i) => (
                  <div
                    key={i}
                    className={`${i >= 1 ? 'hidden sm:flex' : 'flex'} ${i >= 2 ? 'sm:hidden lg:flex' : ''} items-start gap-2 text-[11.5px] lg:text-[12.5px] text-slate-700 dark:text-slate-300 leading-snug`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0 mt-0.5 ${theme.check}`} />
                    <span className="line-clamp-2">{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1 lg:gap-1.5">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={tech}
                      className={`${i < 3 ? 'inline-flex' : 'hidden sm:inline-flex'} px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-md font-mono text-[10px] lg:text-[11px] font-medium border ${theme.chip}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="lg:hidden font-mono text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                  Tap for all {project.highlights.length} pts →
                </span>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6 min-w-0">
              <ProjectPreviewFrame project={project} mode={viewMode} theme={theme} />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * Scroll-Locked Mobile Project Detail Sheet — Background Never Scrolls While Open
 */
const MobileProjectInspectorModal: React.FC<{
  project: ProjectItem | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  const [viewMode, setViewMode] = useState<'preview' | 'arch'>('preview');

  useEffect(() => {
    setViewMode('preview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevHtmlOv = document.documentElement.style.overflow;
    const prevBodyOv = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtmlOv;
      document.body.style.overflow = prevBodyOv;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (() => {
        const theme = PROJECT_THEMES[project.id] || DEFAULT_PROJECT_THEME;
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            data-lenis-prevent
            className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-3.5 sm:p-6 touch-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className={`w-full max-w-lg max-h-[86svh] flex flex-col rounded-2xl border overflow-hidden shadow-2xl ${theme.surface} touch-pan-y`}
            >
              <div className={`h-[3px] w-full shrink-0 bg-gradient-to-r ${theme.bar}`} />

              {/* Fixed Modal Header */}
              <div className="px-4 py-3.5 border-b border-slate-200/80 dark:border-white/10 flex items-start justify-between gap-3 shrink-0 text-left">
                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md border mb-1 ${theme.badge}`}
                  >
                    {project.number} / {project.category}
                  </span>
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => {
                    sound.playClick();
                    onClose();
                  }}
                  className="p-2 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 shrink-0"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Isolated Scrollable Body (Background Cannot Scroll!) */}
              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-4 text-left touch-pan-y"
              >
                {project.image && (
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-white/10 border border-slate-200/80 dark:border-white/10">
                      <button
                        onClick={() => {
                          sound.playClick();
                          setViewMode('preview');
                        }}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium flex items-center gap-1 transition-colors ${
                          viewMode === 'preview'
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <Monitor className="w-3 h-3" />
                        <span>Preview</span>
                      </button>
                      <button
                        onClick={() => {
                          sound.playClick();
                          setViewMode('arch');
                        }}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium flex items-center gap-1 transition-colors ${
                          viewMode === 'arch'
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <Cpu className="w-3 h-3" />
                        <span>Specs</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium text-[11px] flex items-center gap-1"
                      >
                        <Github className="w-3 h-3" />
                        <span>GitHub</span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-[11px] flex items-center gap-1"
                        >
                          <Globe className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <ProjectPreviewFrame project={project} mode={viewMode} theme={theme} />

                <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2.5 pt-1">
                  {project.highlights.map((bullet, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.check}`} />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/75 dark:border-white/10">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-md font-mono text-[10.5px] font-medium border ${theme.chip}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })()}
    </AnimatePresence>
  );
};

export const ProjectsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [selectedMobileProject, setSelectedMobileProject] = useState<ProjectItem | null>(null);
  const moreSliderRef = useRef<HTMLDivElement>(null);

  const slideMore = (dir: -1 | 1) => {
    sound.playClick();
    if (!moreSliderRef.current) return;
    moreSliderRef.current.scrollBy({
      left: dir * moreSliderRef.current.clientWidth,
      behavior: 'smooth',
    });
  };

  // Top 5 Flagships: Coca-Cola -> RetinaScan -> NeuroSense AI -> Kalyan Jewellers -> CrashVision AI
  const flagshipProjects = PROJECTS.filter((p) => p.featured);
  const moreProjects = PROJECTS.filter((p) => !p.featured);

  const filteredMore =
    filter === 'All'
      ? moreProjects
      : moreProjects.filter((p) => p.category === filter);

  const moreCategories = ['All', 'Web & UI/UX', 'Interactive & Games'];

  return (
    <section id="projects" className="relative py-16 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Unified Sticky Stage (Phone & Desktop): Header Stays Pinned Above Stacking Cards & Unpins in Sync with Card 5 */}
      <div className="relative pt-[90px] lg:pt-[116px]">
        {/* Synchronized Sticky Heading Rail (bottom offsets: Mobile 662 - 142 = 520px | Desktop 750 - 178 = 572px) */}
        <div className="block absolute inset-x-0 top-0 bottom-[520px] lg:bottom-[572px] z-20 pointer-events-none">
          <div
            data-avatar-banner="true"
            className="sticky top-[66px] lg:top-[82px] h-[76px] lg:h-[96px] pointer-events-auto pb-3 lg:pb-4 border-b border-slate-300/65 dark:border-white/10 text-left flex items-end justify-between gap-4"
          >
            <div>
              <span className="font-mono text-[10.5px] sm:text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                01 / Featured Work &amp; Repositories
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-4xl xl:text-5xl text-slate-900 dark:text-white tracking-tight mt-0.5 sm:mt-1">
                Projects &amp; Live Interfaces
              </h2>
            </div>
            <p className="hidden lg:block text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed pb-0.5">
              Flagship 3D web interfaces, AI diagnostic pipelines, and real-time computer vision applications.
            </p>
          </div>
        </div>

        {/* Flagship 5-Card Scroll-Stacking Deck (crisp card-by-card dwell spacing before next card rises!) */}
        <div className="space-y-16 sm:space-y-24 lg:space-y-32">
          {flagshipProjects.map((project, index) => (
            <StackingProjectIsland
              key={project.id}
              project={project}
              index={index}
              total={flagshipProjects.length}
              onExpandMobile={setSelectedMobileProject}
            />
          ))}
          {/* Real flow spacer inside content box so sticky Card 5 holds on top of Cards 1–4 before unpinning cleanly */}
          <div className="h-[180px] lg:h-[240px]" aria-hidden="true" />
        </div>
      </div>

      {/* Additional GitHub Repositories */}
      <div className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-slate-300/65 dark:border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-10 text-left">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Additional Explorations
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
              More From GitHub
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Creative web interfaces, multiplayer physics games, and experimental builds.
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-start gap-1 p-1 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200/85 dark:border-white/10 overflow-x-auto no-scrollbar w-full md:w-auto">
            {moreCategories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    sound.playClick();
                    setFilter(cat);
                  }}
                  className={`relative shrink-0 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap text-center ${
                    active
                      ? 'text-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="more-repos-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-slate-900 dark:bg-white -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat === 'All' ? 'All Additional' : cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Horizontal Controls */}
        <div className="flex items-center justify-between md:hidden mb-3 px-0.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Scroll Sideways • {filteredMore.length} Repos
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => slideMore(-1)}
              className="p-1.5 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              aria-label="Previous Repository"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => slideMore(1)}
              className="p-1.5 rounded-lg bg-white/90 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200"
              aria-label="Next Repository"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Full-Width Sideways Snap Carousel on Phone (100% Aligned) / 2-Column Grid on Desktop */}
        <div
          ref={moreSliderRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 no-scrollbar md:overflow-visible md:grid md:grid-cols-2 md:gap-6 text-left items-stretch"
        >
          {filteredMore.map((project, idx) => {
            const isGame = project.category === 'Interactive & Games';
            const cardTint = isGame
              ? 'bg-[#FCF7F9] dark:bg-[#190F17] border-rose-200/80 dark:border-rose-400/20'
              : 'bg-[#F5F9FC] dark:bg-[#0C1625] border-sky-200/80 dark:border-sky-400/20';
            const topBar = isGame
              ? 'from-rose-500 via-pink-500 to-violet-500'
              : 'from-sky-500 via-blue-500 to-indigo-500';
            const catBadge = isGame
              ? 'text-rose-700 dark:text-rose-300'
              : 'text-sky-700 dark:text-sky-300';

            return (
              <div key={project.id} className="w-full md:w-auto shrink-0 snap-center flex">
                <TiltIsland
                  intensity={5}
                  delay={idx * 0.05}
                  className={`p-0 flex flex-col justify-between h-full w-full ${cardTint}`}
                >
                  <div className={`h-[3px] w-full bg-gradient-to-r ${topBar}`} />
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
                          className="px-2 py-0.5 rounded-md bg-white/85 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-mono text-[10px] font-medium border border-slate-200/80 dark:border-white/10"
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
                        className="flex-1 py-2 px-3 rounded-lg bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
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
                          className="flex-1 py-2 px-3 rounded-lg bg-white/95 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
                        >
                          <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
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

      {/* Scroll-Locked Mobile Project Detail Sheet */}
      <MobileProjectInspectorModal
        project={selectedMobileProject}
        onClose={() => setSelectedMobileProject(null)}
      />
    </section>
  );
};
