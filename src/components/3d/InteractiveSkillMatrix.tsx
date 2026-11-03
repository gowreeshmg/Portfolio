import React, { useState } from 'react';
import { SKILLS } from '../../data/portfolioData';
import { sound } from '../../utils/audio';
import { Flame, Cpu, Eye, Crosshair, Activity, Layers, Palette, Box, Code, Server, Database, Container, Cloud, GitBranch, Sparkles } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Flame: <Flame className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />,
  Crosshair: <Crosshair className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Palette: <Palette className="w-5 h-5" />,
  Box: <Box className="w-5 h-5" />,
  Code: <Code className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Container: <Container className="w-5 h-5" />,
  Cloud: <Cloud className="w-5 h-5" />,
  GitBranch: <GitBranch className="w-5 h-5" />,
};

export const InteractiveSkillMatrix: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const categories = [
    'All',
    'AI & Deep Learning',
    'Computer Vision',
    'Frontend Engineering',
    'Backend & Data',
    'DevOps & Deployment',
  ];

  const filteredSkills = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sound.playClick();
              setActiveCategory(cat);
            }}
            onMouseEnter={() => sound.playHover()}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 border ${
              activeCategory === cat
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-600 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of 3D-Tilt Skill Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill) => {
          const isSelected = selectedSkill === skill.name;
          return (
            <div
              key={skill.name}
              onClick={() => {
                sound.playClick();
                setSelectedSkill(isSelected ? null : skill.name);
              }}
              onMouseEnter={() => sound.playHover()}
              className={`group relative p-5 rounded-2xl bg-slate-900/70 border backdrop-blur-md cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${
                isSelected
                  ? 'border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.3)] bg-slate-900/90'
                  : 'border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.15)]'
              }`}
            >
              {/* Corner Sci-fi decorative accents */}
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-cyan-400/40 group-hover:border-cyan-400" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-cyan-400/40 group-hover:border-cyan-400" />

              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300 shadow-[0_0_12px_rgba(0,240,255,0.2)]">
                    {ICON_MAP[skill.iconName] || <Sparkles className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-white text-base group-hover:text-cyan-300 transition-colors">
                      {skill.name}
                    </h4>
                    <span className="text-[11px] font-mono text-cyan-400/80">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700">
                  {skill.level}%
                </span>
              </div>

              {/* Holographic Proficiency Bar */}
              <div className="mb-3">
                <div className="h-1.5 w-full bg-slate-800/90 rounded-full overflow-hidden p-[1px]">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-400 rounded-full transition-all duration-700 shadow-[0_0_10px_rgba(0,240,255,0.5)]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              {/* Skill Highlight Description */}
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                {skill.highlight}
              </p>

              {/* Micro Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/60 text-slate-300 border border-slate-700/60 group-hover:border-cyan-500/30 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
