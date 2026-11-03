import React from 'react';
import { ArrowUp } from 'lucide-react';
import { sound } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#07080d] py-10 px-4 sm:px-6 z-10 text-xs text-slate-400">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          © {new Date().getFullYear()} <strong className="text-white font-medium">Gowreesh M G</strong>. All rights reserved.
        </div>

        <div className="flex items-center gap-3 text-slate-500 text-[11px]">
          <span>Kerala, India</span>
          <span>•</span>
          <span>Vidya Academy (KTU)</span>
        </div>

        <button
          onClick={scrollToTop}
          onMouseEnter={() => sound.playHover()}
          className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-all flex items-center gap-1.5"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
          <span>Top</span>
        </button>
      </div>
    </footer>
  );
};
