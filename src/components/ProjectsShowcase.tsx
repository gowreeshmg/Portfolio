import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Eye,
  ShieldAlert,
  BrainCircuit,
  CheckCircle2,
  Github,
  ArrowUpRight,
  Play,
  RefreshCw,
  Sliders,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { sound } from '../utils/audio';

/**
 * Interactive UI Preview for RetinaScan (Medical Computer Vision)
 */
const RetinaScanUI: React.FC = () => {
  const [sample, setSample] = useState<'diabetic' | 'glaucoma' | 'normal'>('diabetic');
  const [enhanceOn, setEnhanceOn] = useState(true);
  const [saliencyOn, setSaliencyOn] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  const runAnalysis = () => {
    sound.playClick();
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      sound.playSuccess();
    }, 900);
  };

  const labelMap = {
    diabetic: 'Retinal Feature Anomaly Detected',
    glaucoma: 'Optic Disc Cupping Pattern',
    normal: 'Healthy Retinal Baseline',
  };

  return (
    <div className="rounded-2xl bg-slate-50/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-500/15 text-accent-blue dark:text-blue-400">
            <Eye className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
            RetinaScan Inference UI
          </span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
          Flask • PyTorch + TF
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* Fundus Viewport */}
        <div className="sm:col-span-5 relative aspect-square max-h-44 mx-auto w-full max-w-[185px] rounded-2xl bg-slate-950 border border-slate-300 dark:border-white/15 overflow-hidden flex items-center justify-center">
          <div
            className={`w-32 h-32 rounded-full relative flex items-center justify-center transition-all duration-300 ${
              sample === 'diabetic'
                ? 'bg-gradient-to-tr from-amber-900 via-rose-900 to-amber-700'
                : sample === 'glaucoma'
                ? 'bg-gradient-to-tr from-emerald-950 via-teal-900 to-amber-900'
                : 'bg-gradient-to-tr from-rose-900 via-amber-800 to-orange-950'
            } ${enhanceOn ? 'contrast-125 saturate-125' : 'contrast-90 saturate-75'}`}
          >
            <div className="w-7 h-7 rounded-full bg-amber-200/90 absolute left-4 border border-amber-300" />
            <svg className="w-full h-full absolute inset-0 opacity-65" viewBox="0 0 100 100">
              <path
                d="M 28,50 Q 50,30 85,25 M 28,50 Q 60,60 80,75 M 28,50 Q 55,45 75,45"
                stroke="#ef4444"
                strokeWidth="2.4"
                fill="none"
              />
            </svg>
            {saliencyOn && (
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_64%_42%,rgba(239,68,68,0.55),rgba(250,204,21,0.28)_45%,transparent_72%)] mix-blend-screen" />
            )}
          </div>

          {analyzing && (
            <div className="absolute inset-0 bg-blue-500/15 backdrop-blur-[1px]">
              <div className="w-full h-0.5 bg-blue-400 shadow-[0_0_10px_#60a5fa] animate-scan-sweep" />
            </div>
          )}
        </div>

        {/* Pipeline Controls */}
        <div className="sm:col-span-7 space-y-2.5 text-left">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Sample Optical Scan:
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'diabetic', label: 'Case A' },
              { id: 'glaucoma', label: 'Case B' },
              { id: 'normal', label: 'Healthy' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  sound.playClick();
                  setSample(item.id as 'diabetic' | 'glaucoma' | 'normal');
                }}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border transition-all ${
                  sample === item.id
                    ? 'bg-white dark:bg-white/15 border-accent-blue text-accent-blue dark:text-white shadow-2xs'
                    : 'bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                sound.playClick();
                setEnhanceOn(!enhanceOn);
              }}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-medium border transition-colors ${
                enhanceOn
                  ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30'
                  : 'bg-white dark:bg-white/5 text-slate-500 border-slate-200 dark:border-white/10'
              }`}
            >
              Enhancement: {enhanceOn ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => {
                sound.playClick();
                setSaliencyOn(!saliencyOn);
              }}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-medium border transition-colors ${
                saliencyOn
                  ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                  : 'bg-white dark:bg-white/5 text-slate-500 border-slate-200 dark:border-white/10'
              }`}
            >
              Feature Map: {saliencyOn ? 'ON' : 'OFF'}
            </button>
          </div>

          <button
            onClick={runAnalysis}
            disabled={analyzing}
            className="w-full py-2 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
          >
            {analyzing ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3 h-3 fill-current" />
            )}
            <span>{analyzing ? 'Evaluating Ensemble...' : 'Run Ensemble Evaluation'}</span>
          </button>

          <div className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400">Classifier Output:</span>
            <span className="font-semibold text-slate-900 dark:text-white">{labelMap[sample]}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Interactive UI Preview for CrashVision AI (Traffic Video Analytics)
 */
const CrashVisionUI: React.FC = () => {
  const [anomalyMode, setAnomalyMode] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 100), 180);
    return () => clearInterval(id);
  }, []);

  const car1X = 18 + (anomalyMode ? 24 : (tick % 40) * 0.8);
  const car2X = 68 - (anomalyMode ? 20 : (tick % 35) * 0.6);

  return (
    <div className="rounded-2xl bg-slate-50/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
            CrashVision Surveillance Dashboard
          </span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
          YOLOv8 + 3D-CNN
        </span>
      </div>

      {/* Live Video Stream Viewport */}
      <div className="relative h-44 rounded-2xl bg-slate-900 border border-slate-300 dark:border-white/15 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950 flex items-center justify-center">
          <div className="w-full border-t border-dashed border-slate-600/70" />
        </div>

        {/* Tracked Bounding Boxes */}
        <div
          style={{ left: `${car1X}%` }}
          className={`absolute top-8 border-2 rounded-lg px-2 py-1 text-[10px] font-mono transition-all duration-150 ${
            anomalyMode
              ? 'border-rose-400 bg-rose-950/60 text-rose-200'
              : 'border-emerald-400 bg-emerald-950/50 text-emerald-300'
          }`}
        >
          YOLOv8: Vehicle #1
        </div>

        <div
          style={{ left: `${car2X}%` }}
          className={`absolute bottom-8 border-2 rounded-lg px-2 py-1 text-[10px] font-mono transition-all duration-150 ${
            anomalyMode
              ? 'border-rose-400 bg-rose-950/60 text-rose-200'
              : 'border-emerald-400 bg-emerald-950/50 text-emerald-300'
          }`}
        >
          YOLOv8: Vehicle #2
        </div>

        {anomalyMode && (
          <div className="absolute inset-x-3 top-3 p-2.5 rounded-xl bg-rose-600/95 text-white flex items-center justify-between shadow-lg text-xs font-medium">
            <span>3D-CNN Temporal Anomaly Detected</span>
            <span className="px-2 py-0.5 rounded-md bg-white text-rose-800 text-[10px] font-bold">
              Operator Alerted
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            sound.playClick();
            setAnomalyMode(!anomalyMode);
          }}
          className={`flex-1 py-2 px-3 rounded-xl font-semibold text-xs transition-all ${
            anomalyMode
              ? 'bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white'
              : 'bg-rose-600 hover:bg-rose-500 text-white shadow-xs'
          }`}
        >
          {anomalyMode ? 'Clear Alert & Resume Monitoring' : 'Simulate Temporal Anomaly Alert'}
        </button>
      </div>
    </div>
  );
};

/**
 * Interactive UI Preview for NeuroSense AI (Dual-Modality Mental Health Detection)
 */
const NeuroSenseUI: React.FC = () => {
  const [state, setState] = useState<'stress' | 'anxiety' | 'calm'>('stress');

  const details = {
    stress: {
      label: 'Stress Indicators',
      shapVoice: 'Speech cadence variance (+)',
      limeText: 'Overload keywords (+)',
      cbt: 'Edge-AI CBT Assistant: Suggests cognitive reframing & paced breathing.',
      width: '74%',
    },
    anxiety: {
      label: 'Anxiety Screening',
      shapVoice: 'Pitch jitter elevation (+)',
      limeText: 'Anticipatory phrasing (+)',
      cbt: 'Edge-AI CBT Assistant: Recommends 5-4-3-2-1 sensory grounding exercise.',
      width: '62%',
    },
    calm: {
      label: 'Baseline Calm',
      shapVoice: 'Balanced prosody rhythm',
      limeText: 'Constructive narrative tone',
      cbt: 'Edge-AI CBT Assistant: Emotional baseline stable. Check-in logged.',
      width: '20%',
    },
  }[state];

  return (
    <div className="rounded-2xl bg-slate-50/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 p-4 sm:p-5 space-y-3.5 text-left">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-accent-indigo dark:text-indigo-400">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
            NeuroSense Dual-Modality UI
          </span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
          Whisper • LIME &amp; SHAP
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {[
          { id: 'stress', label: 'Stress' },
          { id: 'anxiety', label: 'Anxiety' },
          { id: 'calm', label: 'Baseline Calm' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              sound.playClick();
              setState(item.id as 'stress' | 'anxiety' | 'calm');
            }}
            className={`py-1.5 px-2 rounded-xl text-xs font-medium border transition-all ${
              state === item.id
                ? 'bg-white dark:bg-white/15 border-accent-indigo text-accent-indigo dark:text-white shadow-2xs'
                : 'bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-2.5 text-xs">
        <div className="flex items-center justify-between font-semibold">
          <span className="text-slate-500 dark:text-slate-400">Ensemble Screening:</span>
          <span className="text-accent-indigo dark:text-indigo-300">{details.label}</span>
        </div>

        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            style={{ width: details.width }}
            className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-indigo-600 rounded-full transition-all duration-300"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
          <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
            <span className="text-slate-400 block text-[10px]">Voice (SHAP)</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium">{details.shapVoice}</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
            <span className="text-slate-400 block text-[10px]">Narrative (LIME)</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium">{details.limeText}</span>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-indigo-50/80 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/20 text-[11px] text-indigo-950 dark:text-indigo-200">
          {details.cbt}
        </div>
      </div>
    </div>
  );
};

/**
 * Scroll-Based Stacking 3D Island Card Wrapper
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

  // Smooth 3D entrance & subtle receding stack effect as subsequent cards pass over
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0.95, 1, 1, index === total - 1 ? 1 : 0.96]);
  const rotateX = useTransform(scrollYProgress, [0, 0.35, 0.8, 1], [6, 0, 0, -3]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.88, 1], [0.5, 1, 1, index === total - 1 ? 1 : 0.85]);

  return (
    <div
      ref={cardRef}
      style={{ top: `${88 + index * 20}px`, perspective: 1200 }}
      className="sticky"
    >
      <motion.div
        data-cursor="card"
        style={{ scale, rotateX, opacity, transformStyle: 'preserve-3d' }}
        className="island-surface rounded-3xl p-6 sm:p-8 lg:p-9 shadow-island hover:shadow-island-hover dark:shadow-island-dark transition-shadow duration-300"
      >
        {/* Top Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/10 mb-6">
          <div className="text-left">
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

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs flex items-center gap-1.5 transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            {project.hfUrl && (
              <a
                href={project.hfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="px-4 py-2 rounded-xl bg-white dark:bg-white/10 hover:bg-slate-50 dark:hover:bg-white/15 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-medium text-xs flex items-center gap-1.5 transition-all"
              >
                <span>HF Spaces</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Two-Column Project Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Complete Resume Details */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              {project.description}
            </p>

            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Implementation Highlights
              </div>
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

          {/* Right: Interactive UI Showcase */}
          <div className="lg:col-span-6">
            {project.id === 'retinascan' && <RetinaScanUI />}
            {project.id === 'crashvision' && <CrashVisionUI />}
            {project.id === 'neurosense' && <NeuroSenseUI />}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsShowcase: React.FC = () => {
  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full island-surface text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
          <Sliders className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
          <span>Featured Projects</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-4">
          Interactive AI &amp; Web Systems
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Scroll down to transition smoothly through each project island—complete with architecture details and interactive UI previews.
        </p>
      </motion.div>

      {/* Stacking Project Islands */}
      <div className="space-y-12 sm:space-y-16">
        {PROJECTS.map((project, index) => (
          <StackingProjectIsland
            key={project.id}
            project={project}
            index={index}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
};
