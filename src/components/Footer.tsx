import React from 'react';
import { ArrowUp, Terminal, Shield, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-cyan-500/20 bg-slate-950/90 py-10 px-4 sm:px-6 z-10 text-xs font-mono text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>
            © {new Date().getFullYear()} <strong className="text-white">Gowreesh M G</strong>. All Rights Reserved.
          </span>
        </div>

        {/* Status / Built With */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
            Engineered with React + Three.js + Tailwind
          </span>
          <span className="px-2.5 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
            Vercel Edge Ready
          </span>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          onMouseEnter={() => sound.playHover()}
          className="p-2.5 rounded-xl bg-slate-900 hover:bg-cyan-500 hover:text-black text-slate-300 border border-slate-800 hover:border-cyan-400 transition-all flex items-center gap-1.5"
          title="Return to Horizon"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="hidden sm:inline">Top</span>
        </button>
      </div>
    </footer>
  );
};
