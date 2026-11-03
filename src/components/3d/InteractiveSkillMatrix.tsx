import React, { useState } from 'react';
import { SKILLS } from '../../data/portfolioData';
import { sound } from '../../utils/audio';
import { Flame, Cpu, Eye, Crosshair, Activity, Layers, Palette, Box, Code, Server, Database, Container, Cloud, GitBranch, Sparkles } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Flame: <Flame className="w-4 h-4 text-orange-400" />,
  Cpu: <Cpu className="w-4 h-4 text-blue-400" />,
  Eye: <Eye className="w-4 h-4 text-cyan-400" />,
  Crosshair: <Crosshair className="w-4 h-4 text-emerald-400" />,
  Activity: <Activity className="w-4 h-4 text-purple-400" />,
  Layers: <Layers className="w-4 h-4 text-indigo-400" />,
  Palette: <Palette className="w-4 h-4 text-pink-400" />,
  Box: <Box className="w-4 h-4 text-teal-400" />,
  Code: <Code className="w-4 h-4 text-yellow-400" />,
  Server: <Server className="w-4 h-4 text-blue-400" />,
  Database: <Database className="w-4 h-4 text-emerald-400" />,
  Container: <Container className="w-4 h-4 text-sky-400" />,
  Cloud: <Cloud className="w-4 h-4 text-violet-400" />,
  GitBranch: <GitBranch className="w-4 h-4 text-rose-400" />,
};

export const InteractiveSkillMatrix: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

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
      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sound.playClick();
              setActiveCategory(cat);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeCategory === cat
                ? 'bg-white text-slate-950 shadow-md font-semibold'
                : 'glass-panel text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Modern Skill Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            onMouseEnter={() => sound.playHover()}
            className="glass-panel glass-panel-hover p-5 rounded-2xl group text-left"
          >
            <div className="flex items-start justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {ICON_MAP[skill.iconName] || <Sparkles className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">
                    {skill.name}
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    {skill.experience}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 mb-3.5 leading-relaxed font-normal">
              {skill.highlight}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-slate-400 border border-white/5 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
