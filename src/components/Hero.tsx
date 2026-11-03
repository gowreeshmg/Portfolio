import React from 'react';
import { ArrowDown, Terminal, Sparkles, Download, Github, Linkedin, Mail, ExternalLink, Cpu, Eye, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 pt-28 pb-16 z-10 text-center">
      {/* HUD System Status Tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/40 text-cyan-300 font-mono text-xs tracking-wider uppercase mb-6 shadow-[0_0_20px_rgba(0,240,255,0.25)] backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span>SYSTEM OPERATIONAL // AI/ML STUDENT & CREATIVE DEV</span>
      </div>

      {/* Main Massive Title */}
      <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white mb-4">
        <span className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          GOWREESH
        </span>{' '}
        <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
          M G
        </span>
      </h1>

      {/* Futuristic Subtitle */}
      <p className="max-w-3xl text-slate-300 font-sans text-base sm:text-xl font-light mb-6 leading-relaxed">
        Engineering intelligent <span className="text-cyan-400 font-medium">Computer Vision</span> pipelines,{' '}
        <span className="text-purple-400 font-medium">Deep Learning Ensembles</span>, and{' '}
        <span className="text-emerald-400 font-medium">3D Interactive Web Applications</span> from scratch to scalable cloud deployment.
      </p>

      {/* Quick Specs / Status Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 font-mono text-xs text-slate-400">
        <span className="px-3 py-1 rounded-md bg-slate-900/60 border border-slate-800 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" /> B.Tech AI & ML (2023–Present)
        </span>
        <span className="px-3 py-1 rounded-md bg-slate-900/60 border border-slate-800 flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-purple-400" /> Vidya Academy (KTU) // CGPA 7.0
        </span>
        <span className="px-3 py-1 rounded-md bg-slate-900/60 border border-slate-800 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Kerala, India
        </span>
      </div>

      {/* High-Impact CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
        <a
          href="#projects"
          onClick={() => sound.playClick()}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] flex items-center gap-2 active:scale-95"
        >
          <Sparkles className="w-4 h-4 fill-black" />
          Test 3D AI Projects
        </a>

        <button
          onClick={() => {
            sound.playClick();
            onOpenResume();
          }}
          className="px-5 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-mono font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/10 active:scale-95"
        >
          <Download className="w-4 h-4" />
          View Full CV / Resume
        </button>

        <a
          href="#terminal"
          onClick={() => sound.playClick()}
          className="px-4 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/50 text-slate-300 hover:text-purple-300 font-mono text-xs sm:text-sm transition-all flex items-center gap-2"
        >
          <Terminal className="w-4 h-4 text-purple-400" />
          CLI Mode
        </a>
      </div>

      {/* Social Quick Links */}
      <div className="flex items-center justify-center gap-4 mb-14 text-slate-400">
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.playClick()}
          className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 transition-all"
          title="GitHub Profile"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.playClick()}
          className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 transition-all"
          title="LinkedIn Profile"
        >
          <Linkedin className="w-5 h-5" />
        </a>
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          onClick={() => sound.playClick()}
          className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 transition-all"
          title="Direct Email"
        >
          <Mail className="w-5 h-5" />
        </a>
      </div>

      {/* Live Telemetry Metric Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl w-full mx-auto">
        {[
          { label: 'AI Architectures Built', value: '3 Flagship', desc: 'PyTorch, YOLOv8, 3D-CNN' },
          { label: 'Industry Certifications', value: '6 Verified', desc: 'Infosys, Pacelab, TechMaggi' },
          { label: 'Computer Vision Speed', value: '45+ FPS', desc: 'Real-time Edge Analytics' },
          { label: 'Deployment Stack', value: 'Docker & Vercel', desc: 'Zero-downtime deployment' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-4 rounded-xl bg-slate-950/70 border border-cyan-500/20 backdrop-blur-md text-left group hover:border-cyan-500/50 transition-all"
          >
            <div className="font-display font-black text-xl sm:text-2xl text-cyan-400 mb-0.5 group-hover:scale-105 transition-transform">
              {stat.value}
            </div>
            <div className="font-mono text-xs text-white font-medium mb-1">
              {stat.label}
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              {stat.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        onClick={() => sound.playClick()}
        className="mt-14 inline-flex flex-col items-center text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors group"
      >
        <span className="mb-2 tracking-widest uppercase text-[10px]">Scroll Down</span>
        <div className="w-5 h-8 rounded-full border-2 border-slate-600 group-hover:border-cyan-400 flex justify-center p-1 transition-colors">
          <div className="w-1 h-2 bg-cyan-400 rounded-full animate-bounce" />
        </div>
      </a>
    </section>
  );
};
