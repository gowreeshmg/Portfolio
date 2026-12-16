import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Copy,
  Check,
  Sun,
  Moon,
  FileText,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  onOpenResume,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const actions: PaletteAction[] = useMemo(
    () => [
      {
        id: 'nav-intro',
        group: 'Navigate',
        label: 'Intro & Overview',
        hint: '#intro',
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => jumpTo('#intro'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Projects & Live Interfaces',
        hint: '#projects',
        icon: <Layers className="w-3.5 h-3.5" />,
        run: () => jumpTo('#projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Technical Skills',
        hint: '#skills',
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => jumpTo('#skills'),
      },
      {
        id: 'nav-internship',
        group: 'Navigate',
        label: 'Internship & Training Experience',
        hint: '#experience',
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => jumpTo('#experience'),
      },
      {
        id: 'nav-education',
        group: 'Navigate',
        label: 'Education & Certifications',
        hint: '#education',
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => jumpTo('#education'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact & Direct Details',
        hint: '#contact',
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => jumpTo('#contact'),
      },
      ...PROJECTS.filter((p) => p.featured).map((p) => ({
        id: `proj-${p.id}`,
        group: 'Flagship Projects',
        label: `${p.title} — ${p.subtitle}`,
        hint: p.liveUrl ? 'Open Live / Section' : 'GitHub Repo',
        icon: <ExternalLink className="w-3.5 h-3.5" />,
        run: () => {
          if (p.liveUrl) {
            window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
            onClose();
          } else {
            window.open(p.githubUrl, '_blank', 'noopener,noreferrer');
            onClose();
          }
        },
      })),
      {
        id: 'action-resume',
        group: 'Quick Actions',
        label: 'View Interactive Resume',
        hint: 'PDF / Preview',
        icon: <FileText className="w-3.5 h-3.5" />,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        label: copiedEmail ? 'Copied Email to Clipboard' : `Copy Email (${PERSONAL_INFO.email})`,
        hint: 'Clipboard',
        icon: copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />,
        run: () => {
          navigator.clipboard?.writeText(PERSONAL_INFO.email);
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 650);
        },
      },
      {
        id: 'action-theme',
        group: 'Quick Actions',
        label: isDark ? 'Switch to Light Studio Theme' : 'Switch to Dark Studio Theme',
        hint: 'Theme',
        icon: isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ],
    [isDark, copiedEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        sound.playClick();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0d111a] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200/80 dark:border-white/10">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, section, or action..."
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[340px] overflow-y-auto p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                  No matching commands or projects.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        sound.playClick();
                        item.run();
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors ${
                        isActive
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`shrink-0 ${
                            isActive
                              ? 'text-white dark:text-slate-900'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-medium truncate">{item.label}</div>
                          <div
                            className={`text-[10px] font-mono uppercase tracking-wider ${
                              isActive
                                ? 'text-slate-300 dark:text-slate-600'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {item.group}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-mono shrink-0 ${
                          isActive
                            ? 'text-slate-300 dark:text-slate-600'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>↑↓ Navigate • ↵ Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
