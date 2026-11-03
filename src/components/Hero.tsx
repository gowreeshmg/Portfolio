import React from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, FileText, Sparkles, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 pt-32 pb-20 z-10 text-center">
      {/* Status Pill */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium mb-8 backdrop-blur-md shadow-xs">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span>Available for AI/ML Roles & Internships</span>
        <span className="text-slate-500">•</span>
        <span className="flex items-center gap-1 text-slate-400">
          <MapPin className="w-3 h-3 text-slate-400" /> Kerala, India
        </span>
      </div>

      {/* Main Title */}
      <h1 className="max-w-4xl font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white mb-6 leading-[1.1]">
        Building Intelligent AI Systems &{' '}
        <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
          Modern Web Experiences.
        </span>
      </h1>

      {/* Personal Introduction */}
      <p className="max-w-2xl text-slate-300 text-base sm:text-lg font-normal mb-10 leading-relaxed">
        I’m <strong className="text-white font-semibold">Gowreesh M G</strong>, an AI & Machine Learning student at Vidya Academy (KTU). I focus on practical computer vision, neural ensembles with PyTorch & TensorFlow, and clean frontend engineering with Next.js, React, and 3D graphics.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14">
        <a
          href="#projects"
          onClick={() => sound.playClick()}
          className="px-6 py-3 rounded-xl bg-white text-slate-950 font-semibold text-xs sm:text-sm tracking-normal hover:bg-slate-200 transition-all shadow-lg shadow-white/10 flex items-center gap-2 active:scale-95"
        >
          View Selected Work
          <ArrowDown className="w-4 h-4 text-slate-900" />
        </a>

        <button
          onClick={() => {
            sound.playClick();
            onOpenResume();
          }}
          className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium text-xs sm:text-sm transition-all flex items-center gap-2 backdrop-blur-md active:scale-95"
        >
          <FileText className="w-4 h-4 text-brand-blue" />
          View Resume (CV)
        </button>

        {/* Social Links */}
        <div className="flex items-center gap-2">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            onClick={() => sound.playClick()}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Floating 3D Cards / Highlights (Clean & Editorial) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl w-full mx-auto text-left">
        {[
          {
            tag: 'Computer Vision & Healthcare',
            title: 'RetinaScan AI',
            desc: 'Dual-backbone PyTorch/TF ensemble with CLAHE enhancement for retinal condition screening.',
          },
          {
            tag: 'Real-Time Edge Analytics',
            title: 'CrashVision AI',
            desc: 'Sub-120ms vehicle collision detection system with YOLOv8 spatial tracking & 3D-CNNs.',
          },
          {
            tag: 'Multimodal AI & NLP',
            title: 'NeuroSense AI',
            desc: 'Voice prosody & narrative text sentiment analysis with explainable SHAP/LIME attribution.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="glass-panel glass-panel-hover p-5 rounded-2xl relative overflow-hidden group"
          >
            <div className="text-[11px] font-medium text-brand-blue mb-1.5 flex items-center justify-between">
              <span>{card.tag}</span>
              <Sparkles className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="font-semibold text-white text-base mb-1">
              {card.title}
            </div>
            <div className="text-xs text-slate-400 leading-relaxed font-normal">
              {card.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
