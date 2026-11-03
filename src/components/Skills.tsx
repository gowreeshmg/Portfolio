import React from 'react';
import { InteractiveSkillMatrix } from './3d/InteractiveSkillMatrix';
import { Cpu, Sparkles, Terminal } from 'lucide-react';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
          <Cpu className="w-3.5 h-3.5" />
          Technical Proficiency Matrix
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Core AI, Vision, & Full-Stack Arsenal
        </h2>
        <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
          Hover or tap any skill node below to inspect real-world project applications, proficiency depth, and technology tags.
        </p>
      </div>

      {/* Interactive 3D Skill Matrix */}
      <InteractiveSkillMatrix />
    </section>
  );
};
