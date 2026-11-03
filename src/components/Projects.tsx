import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { InteractiveProjectSim } from './3d/InteractiveProjectSim';
import { Github, ExternalLink, Sliders, CheckCircle2, ArrowUpRight, Sparkles } from 'lucide-react';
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
    <section id="projects" className="relative py-24 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-blue text-xs font-medium mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Featured Work</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Selected AI & Computer Vision Projects
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Interactive case studies exploring medical diagnostics, intelligent video surveillance, and multimodal affective computing.
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-16">
        {PROJECTS.map((project, index) => {
          const currentTab = activeTab[project.id] || 'simulator';
          const isEven = index % 2 === 0;

          return (
            <div
              key={project.id}
              className="glass-panel rounded-3xl p-6 sm:p-9 shadow-xl relative overflow-hidden"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-brand-blue px-2.5 py-0.5 rounded-full bg-brand-blue/10 border border-brand-blue/20">
                      {project.category}
                    </span>
                    <span className="text-xs text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {project.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-2xl sm:text-3xl text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    {project.subtitle}
                  </p>
                </div>

                {/* Tab Pill */}
                <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
                  <button
                    onClick={() => toggleTab(project.id, 'simulator')}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all font-medium ${
                      currentTab === 'simulator'
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    Interactive Demo
                  </button>
                  <button
                    onClick={() => toggleTab(project.id, 'specs')}
                    className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all font-medium ${
                      currentTab === 'specs'
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Technical Details
                  </button>
                </div>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
                {/* Simulator Column */}
                <div className={`lg:col-span-7 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                  {currentTab === 'simulator' ? (
                    <InteractiveProjectSim projectType={project.simulationType || 'retinascan'} />
                  ) : (
                    <div className="bg-[#0b0d15] border border-white/10 rounded-2xl p-6 space-y-4">
                      <h4 className="font-semibold text-white text-base">
                        Architecture & Engineering Highlights
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="space-y-2.5 pt-2">
                        {project.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Details Column */}
                <div className={`lg:col-span-5 space-y-6 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Benchmark Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10"
                      >
                        <div className="font-bold text-lg text-white">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-slate-400 font-medium">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div>
                    <span className="text-xs text-slate-400 font-medium block mb-2">
                      Technologies Used:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all"
                    >
                      <Github className="w-4 h-4" />
                      View on GitHub
                    </a>
                    {project.hfUrl && (
                      <a
                        href={project.hfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playClick()}
                        className="py-2.5 px-4 rounded-xl bg-brand-blue hover:bg-blue-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-brand-blue/20"
                      >
                        Hugging Face <ArrowUpRight className="w-3.5 h-3.5" />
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
