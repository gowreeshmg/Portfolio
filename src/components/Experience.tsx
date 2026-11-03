import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/audio';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
          <Briefcase className="w-3.5 h-3.5" />
          Industry Experience
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Internships & Hands-On Roles
        </h2>
        <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
          Real-world data science, machine learning models, and organizational data processing under professional mentorship.
        </p>
      </div>

      {/* Cyber Circuit Timeline */}
      <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
        {EXPERIENCES.map((exp, index) => (
          <div
            key={exp.company + exp.role}
            onMouseEnter={() => sound.playHover()}
            className="relative group"
          >
            {/* Glowing Circuit Node on Timeline */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center group-hover:scale-125 transition-transform shadow-[0_0_12px_#00f0ff]">
              <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:bg-white animate-ping" />
            </div>

            {/* Experience Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 backdrop-blur-md shadow-lg transition-all group-hover:-translate-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 mr-2">
                    {exp.type}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white inline-block">
                    {exp.role}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-purple-400" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <h4 className="font-sans font-semibold text-cyan-300 text-sm mb-4">
                @{exp.company}
              </h4>

              {/* Bulleted Accomplishments */}
              <div className="space-y-2 mb-5">
                {exp.description.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tech / Skills Applied */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 py-0.5">Applied:</span>
                {exp.skillsApplied.map((sk) => (
                  <span
                    key={sk}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-cyan-200 border border-slate-700"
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
