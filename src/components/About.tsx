import React from 'react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap, Award, Brain, Rocket, Code2, Server } from 'lucide-react';
import { sound } from '../utils/audio';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
          <Brain className="w-3.5 h-3.5" />
          Neural Profile // Bio & Foundations
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Architecting Intelligence at the Edge & Web
        </h2>
        <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
          I am a B.Tech Artificial Intelligence and Machine Learning student dedicated to solving complex real-world visual and predictive challenges, and packaging them into lightning-fast, production-ready web experiences.
        </p>
      </div>

      {/* Main Narrative & Engineering Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        {/* Left Column: Detailed Bio & Philosophy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(0,240,255,0.08)] relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

            <h3 className="font-display font-bold text-xl text-white mb-4 flex items-center gap-2.5">
              <Code2 className="w-5 h-5 text-cyan-400" />
              Bridging Research AI and High-End Engineering
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              {PERSONAL_INFO.summary}
            </p>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Whether optimizing a 3D-CNN temporal anomaly detector to process live camera feeds under 120ms or engineering Grad-CAM saliency heatmaps for retinal disease diagnosis, my goal is always absolute algorithmic precision paired with flawless user experience.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-slate-800 text-xs font-mono">
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-500 block text-[10px] uppercase">Degree</span>
                <span className="text-white font-semibold">B.Tech AI & ML</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-500 block text-[10px] uppercase">University</span>
                <span className="text-cyan-300 font-semibold">KTU / Vidya</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-500 block text-[10px] uppercase">Current Score</span>
                <span className="text-emerald-400 font-semibold">CGPA: 7.0</span>
              </div>
            </div>
          </div>

          {/* Three Core Engineering Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: <Brain className="w-5 h-5 text-cyan-400" />,
                title: 'Deep Learning',
                desc: 'PyTorch, TensorFlow, Ensemble Models, Transfer Learning, and Interpretability (SHAP/LIME).'
              },
              {
                icon: <Rocket className="w-5 h-5 text-purple-400" />,
                title: 'Computer Vision',
                desc: 'OpenCV, YOLOv8 tracking, 3D-CNN temporal analysis, and optical enhancement pipelines.'
              },
              {
                icon: <Server className="w-5 h-5 text-emerald-400" />,
                title: 'Full-Stack Delivery',
                desc: 'Next.js, React, Tailwind, FastAPI, Flask, Docker, and seamless Vercel / HF deployments.'
              }
            ].map((pillar) => (
              <div
                key={pillar.title}
                onMouseEnter={() => sound.playHover()}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 transition-all group"
              >
                <div className="mb-2 p-2 w-fit rounded-lg bg-slate-900 border border-slate-800 group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h4 className="font-display font-semibold text-white text-sm mb-1">
                  {pillar.title}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Academic Roadmap & Milestones */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <h3 className="font-display font-bold text-white text-lg">
              Academic Milestones
            </h3>
          </div>

          <div className="space-y-4">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.degree}
                onMouseEnter={() => sound.playHover()}
                className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 backdrop-blur-md transition-all relative pl-6"
              >
                {/* Circuit node indicator */}
                <div className="absolute left-2.5 top-6 w-2 h-2 rounded-full bg-cyan-400 ring-4 ring-cyan-950" />

                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-display font-semibold text-white text-sm">
                    {edu.degree}
                  </h4>
                  <span className="font-mono text-xs font-bold text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30 whitespace-nowrap">
                    {edu.score}
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400 mb-2">
                  {edu.institution}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>{edu.period}</span>
                  <span>{edu.scoreType}</span>
                </div>
                {edu.details && (
                  <p className="mt-2 text-xs text-slate-400 border-t border-slate-800/60 pt-2 leading-relaxed">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
