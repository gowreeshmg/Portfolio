import React from 'react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap, Code2, Eye, Server, Compass, CheckCircle } from 'lucide-react';
import { sound } from '../utils/audio';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-blue text-xs font-medium mb-3">
          <Compass className="w-3.5 h-3.5" />
          <span>About Me</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Engineering with Curiosity & Precision
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          A blend of research-driven machine learning and clean, intuitive frontend interfaces that make AI models accessible to real users.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        {/* Left Column: Bio Narrative */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
            <h3 className="font-semibold text-xl text-white">
              From Model Training to Production Deployments
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {PERSONAL_INFO.summary}
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              I believe great AI systems shouldn’t remain locked inside Jupyter notebooks. Whether building real-time accident detection pipelines or clinical eye diagnosis classifiers, I enjoy taking mathematical concepts from dataset preprocessing through to containerized, beautiful web applications.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-slate-400 block text-[11px] mb-0.5">Specialization</span>
                <span className="text-white font-medium">AI & Deep Learning</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-slate-400 block text-[11px] mb-0.5">University</span>
                <span className="text-white font-medium">KTU / Vidya Academy</span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-slate-400 block text-[11px] mb-0.5">Academic Track</span>
                <span className="text-emerald-400 font-medium">CGPA: 7.0</span>
              </div>
            </div>
          </div>

          {/* Three Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                icon: <Eye className="w-4 h-4 text-brand-blue" />,
                title: 'Computer Vision',
                desc: 'OpenCV, YOLOv8 object tracking, 3D-CNN temporal features, and CLAHE optical pipelines.',
              },
              {
                icon: <Code2 className="w-4 h-4 text-brand-purple" />,
                title: 'Modern Frontend',
                desc: 'Next.js, React, Tailwind CSS, TypeScript, and Three.js 3D web visualizations.',
              },
              {
                icon: <Server className="w-4 h-4 text-emerald-400" />,
                title: 'Deployment & DevOps',
                desc: 'Flask, FastAPI, Docker containers, Hugging Face Spaces, and Vercel edge hosting.',
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="glass-panel glass-panel-hover p-4 rounded-2xl"
              >
                <div className="mb-2 p-2 w-fit rounded-lg bg-white/5 border border-white/10">
                  {pillar.icon}
                </div>
                <div className="font-semibold text-white text-xs mb-1">
                  {pillar.title}
                </div>
                <div className="text-[11px] text-slate-400 leading-relaxed">
                  {pillar.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Academic Milestones */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-5 h-5 text-brand-blue" />
            <h3 className="font-bold text-white text-lg">
              Education & Degrees
            </h3>
          </div>

          <div className="space-y-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="glass-panel glass-panel-hover p-5 rounded-2xl relative pl-6"
              >
                {/* Clean Indicator */}
                <div className="absolute left-2.5 top-6 w-2 h-2 rounded-full bg-brand-blue ring-4 ring-brand-blue/20" />

                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-semibold text-white text-sm">
                    {edu.degree}
                  </h4>
                  <span className="text-xs font-semibold text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded-md border border-brand-blue/20 whitespace-nowrap">
                    {edu.score}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mb-2">
                  {edu.institution}
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  {edu.period}
                </div>
                {edu.details && (
                  <p className="mt-2 text-xs text-slate-400 border-t border-white/5 pt-2 leading-relaxed">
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
