import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { sound } from '../utils/audio';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 max-w-5xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-blue text-xs font-medium mb-3">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Work Experience</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Internships & Hands-On Roles
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Applied training and practical industry contributions in AI development, data analysis, and record processing.
        </p>
      </div>

      {/* Elegant Timeline */}
      <div className="relative border-l border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.company + exp.role}
            onMouseEnter={() => sound.playHover()}
            className="relative group"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-canvas-dark border-2 border-brand-blue flex items-center justify-center group-hover:scale-125 transition-transform">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
            </div>

            {/* Experience Card */}
            <div className="glass-panel glass-panel-hover p-6 sm:p-7 rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-[11px] font-semibold text-brand-blue uppercase px-2 py-0.5 rounded-md bg-brand-blue/10 border border-brand-blue/20 mr-2">
                    {exp.type}
                  </span>
                  <h3 className="font-bold text-xl text-white inline-block">
                    {exp.role}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="font-medium text-slate-300 text-sm mb-4">
                @{exp.company}
              </div>

              <div className="space-y-2 mb-4">
                {exp.description.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    <CheckCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                {exp.skillsApplied.map((sk) => (
                  <span
                    key={sk}
                    className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 text-slate-300 font-medium"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
