import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SpatialScene } from './3d/SpatialScene';
import { Loader3D } from './3d/Loader3D';
import { FEATURED_PROJECTS, PERSONAL_INFO, WORK_HISTORY, ACADEMICS } from '../data/portfolioData';
import { ArrowDown, Github, ExternalLink, Activity, Eye, Zap, Train, FileText, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/audio';

gsap.registerPlugin(ScrollTrigger);

interface SpatialScrollExperienceProps {
  onOpenResume: () => void;
}

export const SpatialScrollExperience: React.FC<SpatialScrollExperienceProps> = ({ onOpenResume }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize Lenis smooth scroll and GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    const reqId = requestAnimationFrame(raf);

    // GSAP ScrollTrigger tied to the 500vh virtual track
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      cancelAnimationFrame(reqId);
      trigger.kill();
      lenis.destroy();
    };
  }, []);

  // Determine which spatial waypoint overlay is active based on scrollProgress
  // 0% -> Hero
  // 25% -> CrashVision AI
  // 50% -> RetinaScan & OnDotNext
  // 75% -> IRDOS & Systems Architecture
  // 100% -> Spatial Contact & HUD

  const crashVision = FEATURED_PROJECTS.find(p => p.id === 'crashvision')!;
  const retinaScan = FEATURED_PROJECTS.find(p => p.id === 'retinascan')!;
  const onDotNext = FEATURED_PROJECTS.find(p => p.id === 'ondotnext')!;
  const irdos = FEATURED_PROJECTS.find(p => p.id === 'irdos')!;

  // Smooth opacity helper functions for spatial cards
  const getCardStyle = (centerProgress: number, span: number = 0.12) => {
    const dist = Math.abs(scrollProgress - centerProgress);
    const opacity = Math.max(0, Math.min(1, 1 - dist / span));
    const translateY = (scrollProgress - centerProgress) * 60;
    const isVisible = opacity > 0.01;

    return {
      opacity,
      transform: `translate3d(0, ${translateY}px, 0)`,
      pointerEvents: isVisible ? ('auto' as const) : ('none' as const),
      display: isVisible ? 'block' : 'none',
    };
  };

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-[#07080d]">
      {/* Graceful 3D Suspense Preloader */}
      <Loader3D />

      {/* Sticky Fullscreen 3D Photorealistic Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Three.js R3F Canvas */}
        <SpatialScene scrollProgress={scrollProgress} />

        {/* Dynamic Waypoint Progress Indicator */}
        <div className="absolute top-20 right-6 z-20 hidden md:flex flex-col items-end gap-1.5 font-mono text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">
              TRAJECTORY: {Math.round(scrollProgress * 100)}%
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
          </div>
          <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-400 transition-all duration-150"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
          <div className="text-[10px] text-slate-500 tracking-wider">
            {scrollProgress < 0.15 && '01 // PANORAMIC LAB CORE'}
            {scrollProgress >= 0.15 && scrollProgress < 0.4 && '02 // CRASHVISION ANOMALY PLANE'}
            {scrollProgress >= 0.4 && scrollProgress < 0.65 && '03 // RETINASCAN & ONDOTNEXT'}
            {scrollProgress >= 0.65 && scrollProgress < 0.88 && '04 // IRDOS & METRO SYSTEMS'}
            {scrollProgress >= 0.88 && '05 // SPATIAL HUD & TERMINAL'}
          </div>
        </div>

        {/* Floating Spatial Cards Overlay (Perspective Planted) */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-4 sm:p-8 pointer-events-none">
          {/* ========================================================= */}
          {/* WAYPOINT 0.00: HERO IDENTITY CARD                         */}
          {/* ========================================================= */}
          <div
            style={getCardStyle(0.02, 0.14)}
            className="w-full max-w-2xl text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 border border-white/15 backdrop-blur-xl text-slate-300 text-xs font-mono shadow-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>SPATIAL LAB // AI & SYSTEMS ARCHITECTURE</span>
            </div>

            <h1 className="font-extrabold text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-[1.08]">
              GOWREESH <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">M G</span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-base font-normal max-w-xl mx-auto leading-relaxed">
              B.Tech Artificial Intelligence & Machine Learning engineer specializing in real-time computer vision, deep neural ensembles, and sub-millisecond distributed systems.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  sound.playClick();
                  onOpenResume();
                }}
                className="px-5 py-2.5 rounded-xl bg-white text-slate-950 font-medium text-xs sm:text-sm hover:bg-slate-200 transition-all shadow-lg flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-slate-950" />
                View Resume (CV)
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="p-2.5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-white transition-all backdrop-blur-xl"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onClick={() => sound.playClick()}
                  className="p-2.5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/15 text-slate-300 hover:text-white transition-all backdrop-blur-xl"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 pt-6 text-[11px] font-mono text-slate-400">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              <span>SCROLL TO ORBIT THROUGH 3D LAB</span>
            </div>
          </div>

          {/* ========================================================= */}
          {/* WAYPOINT 0.25: CRASHVISION AI                             */}
          {/* ========================================================= */}
          <div
            style={getCardStyle(0.25, 0.12)}
            className="w-full max-w-2xl bg-[#0a0d16]/85 border border-white/15 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-4 text-left"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-widest">
                  PROJECT 01 // COMPUTER VISION & EDGE AI
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                45+ FPS INGESTION
              </span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {crashVision.title}
              </h2>
              <p className="text-xs sm:text-sm text-blue-300 font-mono mt-0.5">
                {crashVision.tagline}
              </p>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {crashVision.description}
            </p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-1">
              {crashVision.metrics.map(m => (
                <div key={m.label} className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <div className="font-bold text-white text-sm sm:text-base font-mono">{m.value}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="space-y-1.5 pt-1">
              {crashVision.highlights.slice(0, 3).map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {crashVision.techStack.map(t => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 font-mono">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={crashVision.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="px-3.5 py-1.5 rounded-xl bg-white text-slate-950 font-medium text-xs flex items-center gap-1.5 hover:bg-slate-200 transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            </div>
          </div>

          {/* ========================================================= */}
          {/* WAYPOINT 0.50: RETINASCAN & ONDOTNEXT                     */}
          {/* ========================================================= */}
          <div
            style={getCardStyle(0.50, 0.12)}
            className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-4 text-left"
          >
            {/* Card 1: RetinaScan */}
            <div className="bg-[#0a0d16]/85 border border-white/15 rounded-3xl p-6 backdrop-blur-2xl shadow-2xl space-y-3.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                  <span className="text-[11px] font-mono text-blue-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" /> PROJECT 02 // MEDICAL AI
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
                    94.8% ACCURACY
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {retinaScan.title}
                </h3>
                <p className="text-[11px] text-blue-300 font-mono mb-2">
                  {retinaScan.tagline}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {retinaScan.description}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Model</span>
                    <span className="text-white font-bold">DenseNet201</span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Explainability</span>
                    <span className="text-white font-bold">Grad-CAM Heatmaps</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[10px] text-slate-400 font-mono">PyTorch • CLAHE • OpenCV</span>
                <a
                  href={retinaScan.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-xs flex items-center gap-1"
                >
                  <Github className="w-3 h-3" /> Code
                </a>
              </div>
            </div>

            {/* Card 2: OnDotNext */}
            <div className="bg-[#0a0d16]/85 border border-white/15 rounded-3xl p-6 backdrop-blur-2xl shadow-2xl space-y-3.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                  <span className="text-[11px] font-mono text-purple-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> PROJECT 03 // SYSTEMS
                  </span>
                  <span className="text-[10px] font-mono text-purple-400 px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-500/30">
                    &lt;40MS PWA
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {onDotNext.title}
                </h3>
                <p className="text-[11px] text-purple-300 font-mono mb-2">
                  {onDotNext.tagline}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {onDotNext.description}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Framework</span>
                    <span className="text-white font-bold">Next.js 14 App Router</span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Cache Engine</span>
                    <span className="text-white font-bold">Upstash Redis</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[10px] text-slate-400 font-mono">TypeScript • WebSockets</span>
                <a
                  href={onDotNext.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-xs flex items-center gap-1"
                >
                  <Github className="w-3 h-3" /> Code
                </a>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* WAYPOINT 0.75: IRDOS & SYSTEMS ARCHITECTURE               */}
          {/* ========================================================= */}
          <div
            style={getCardStyle(0.75, 0.12)}
            className="w-full max-w-2xl bg-[#0a0d16]/85 border border-white/15 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-4 text-left"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Train className="w-4 h-4 text-brand-blue" />
                <span className="text-xs font-mono font-semibold text-blue-400 uppercase tracking-widest">
                  PROJECT 04 // OPERATIONS RESEARCH & DISPATCH
                </span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
                -14% ENERGY TURNBACK
              </span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {irdos.title}
              </h2>
              <p className="text-xs sm:text-sm text-blue-300 font-mono mt-0.5">
                {irdos.tagline}
              </p>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {irdos.description}
            </p>

            {/* Experience / Industry Footprint */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="text-[11px] font-mono font-semibold text-slate-300 uppercase tracking-wider">
                Industry Internships & Academics:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="text-slate-300">
                  <strong className="text-white block font-medium">AI Intern @ PACELAB</strong>
                  <span className="text-slate-400 text-[11px]">Model engineering, EDA, baseline validation</span>
                </div>
                <div className="text-slate-300">
                  <strong className="text-white block font-medium">Data Science Intern @ TechMagi</strong>
                  <span className="text-slate-400 text-[11px]">Predictive algorithms & preprocessing</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-[11px] font-mono text-slate-400">
                KTU / Vidya Academy • CGPA 7.0
              </span>
              <a
                href={irdos.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="px-3.5 py-1.5 rounded-xl bg-white text-slate-950 font-medium text-xs flex items-center gap-1.5 hover:bg-slate-200 transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> Repository
              </a>
            </div>
          </div>

          {/* ========================================================= */}
          {/* WAYPOINT 1.00: SPATIAL HUD & CONTACT                      */}
          {/* ========================================================= */}
          <div
            style={getCardStyle(0.97, 0.12)}
            className="w-full max-w-xl bg-[#0a0d16]/90 border border-white/15 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-5 text-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-brand-blue font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>SPATIAL HUD UPLINK // GOWREESH M G</span>
            </div>

            <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Ready to Collaborate
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Open to full-time AI/ML engineering roles, computer vision research, and distributed software systems.
            </p>

            {/* Quick Contact Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left font-mono text-xs">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-2.5 text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-blue" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-2.5 text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{PERSONAL_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  sound.playClick();
                  onOpenResume();
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-blue-500 text-white font-medium text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shadow-brand-blue/30"
              >
                <FileText className="w-4 h-4" /> Download Resume (PDF)
              </button>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-medium text-xs sm:text-sm transition-all"
              >
                LinkedIn Profile
              </a>
            </div>

            <div className="pt-2 text-[10px] text-slate-500 font-mono">
              Press the CLI TERMINAL button on the bottom right for keyboard navigation
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

