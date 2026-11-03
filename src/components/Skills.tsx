import React from 'react';
import { InteractiveSkillMatrix } from './3d/InteractiveSkillMatrix';
import { Layers } from 'lucide-react';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-blue text-xs font-medium mb-3">
          <Layers className="w-3.5 h-3.5" />
          <span>Technical Toolkit</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Core Skills & Frameworks
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Technologies and tools I work with daily across machine learning, computer vision, and modern web applications.
        </p>
      </div>

      <InteractiveSkillMatrix />
    </section>
  );
};
