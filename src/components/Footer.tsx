import React from 'react';
import { ArrowUp } from 'lucide-react';
import { sound } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/80 bg-slate-50/80 py-10 px-4 sm:px-8 text-xs text-slate-500">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          © {new Date().getFullYear()} <strong className="text-slate-900 font-semibold">Gowreesh M G</strong>. All rights reserved.
        </div>

        <div className="flex items-center gap-3 text-slate-600 font-medium">
          <span>Kerala, India</span>
          <span>•</span>
          <span>Vidya Academy (KTU)</span>
          <span>•</span>
          <span>Vercel Edge Ready</span>
        </div>

        <button
          onClick={scrollToTop}
          onMouseEnter={() => sound.playHover()}
          className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs transition-all flex items-center gap-1.5"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
          <span>Top</span>
        </button>
      </div>
    </footer>
  );
};
