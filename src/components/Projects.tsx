import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { InteractiveProjectSim } from './3d/InteractiveProjectSim';
import { Sparkles, Github, ExternalLink, Activity, Layers, Terminal, CheckCircle2, Sliders } from 'lucide-react';
import { sound } from '../utils/audio';

export const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Record<string, 'simulator' | 'specs'>>({
    retinascan: 'simulator',
    crashvision: 'simulator',
    neurosense: 'simulator',
  });

  const toggleTab = (projectId: string, tab: 'simulator' | 'specs') => {
    sound.playClick();
    setActiveTab(prev => ({ ...prev, [projectId]: tab }));
  };

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Flagship Engineering Projects
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Interactive AI & Vision Implementations
        </h2>
        <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
          Test live inference models and simulations right in your browser. Each project represents a complete pipeline from mathematical modeling to full deployment.
        </p>
      </div>

      {/* Projects Showcase Stack */}
      <div className="space-y-16">
        {PROJECTS.map((project, index) => {
          const currentTab = activeTab[project.id] || 'simulator';
          const isEven = index % 2 === 0;

          return (
            <div
              key={project.id}
              className="p-6 sm:p-8 rounded-3xl bg-slate-950/80 border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_40px_rgba(0,240,255,0.08)] relative overflow-hidden group hover:border-cyan-500/50 transition-all duration-300"
            >
              {/* Top Bar: Title, Category, and Mode Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest px-2.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
                      0{index + 1} // {project.category}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {project.status}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cyan-300 font-mono">
                    {project.subtitle}
                  </p>
                </div>

                {/* Tab Switcher: Live Simulator vs Specs */}
                <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
                  <button
                    onClick={() => toggleTab(project.id, 'simulator')}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                      currentTab === 'simulator'
                        ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    Live 3D Simulator
                  </button>
                  <button
                    onClick={() => toggleTab(project.id, 'specs')}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                      currentTab === 'specs'
                        ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Architecture & Code
                  </button>
                </div>
              </div>

              {/* Main Content: Split Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
                {/* Simulator Column */}
                <div className={`lg:col-span-7 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                  {currentTab === 'simulator' ? (
                    <InteractiveProjectSim projectType={project.simulationType} />
                  ) : (
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                      <h4 className="font-display font-semibold text-white text-base flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-cyan-400" />
                        Deep Technical Architecture
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="space-y-2 pt-2">
                        {project.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Details / Specs Column */}
                <div className={`lg:col-span-5 space-y-6 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Benchmark Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-left"
                      >
                        <div className="font-display font-bold text-lg text-cyan-400">
                          {m.value}
                        </div>
                        <div className="font-mono text-[11px] text-slate-400">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                      Core Technologies:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links / Action Bar */}
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 hover:border-cyan-400 text-white font-mono font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-500/10"
                    >
                      <Github className="w-4 h-4" />
                      View Code on GitHub
                    </a>
                    {project.hfUrl && (
                      <a
                        href={project.hfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playClick()}
                        className="py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-cyan-500/20"
                      >
                        HF Space <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
