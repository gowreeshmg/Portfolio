import React from 'react';
import { ArrowUp } from 'lucide-react';
import { sound } from '../utils/audio';

interface FooterProps {
  onScrollTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollTop }) => {
  return (
    <footer className="relative z-10 border-t border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#090b10]/80 backdrop-blur-md py-10 px-4 sm:px-8 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          © {new Date().getFullYear()}{' '}
          <strong className="text-slate-900 dark:text-white font-semibold">Gowreesh M G</strong>.
          All rights reserved.
        </div>

        <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-medium">
          <span>Kerala, India</span>
          <span>•</span>
          <span>Vidya Academy (KTU)</span>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            onScrollTop();
          }}
          className="px-3.5 py-2 rounded-xl island-surface hover:bg-white dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1.5 font-medium"
          title="Back to Top"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
};
