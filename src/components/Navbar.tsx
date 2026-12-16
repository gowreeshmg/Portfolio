import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight, Sun, Moon, Command } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenPalette: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'intro', label: 'Intro', href: '#intro', dot: 'bg-blue-500' },
  { id: 'projects', label: 'Projects', href: '#projects', dot: 'bg-violet-500' },
  { id: 'skills', label: 'Skills', href: '#skills', dot: 'bg-emerald-500' },
  { id: 'experience', label: 'Internship', href: '#experience', dot: 'bg-amber-500' },
  { id: 'education', label: 'Education', href: '#education', dot: 'bg-rose-500' },
  { id: 'certifications', label: 'Certifications', href: '#certifications', dot: 'bg-indigo-500' },
  { id: 'contact', label: 'Contact', href: '#contact', dot: 'bg-sky-500' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  onOpenPalette,
  isDark,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('intro');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  // Active section scroll-spy
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (marker >= top) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="relative island-surface rounded-2xl px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between overflow-hidden">
          {/* Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX, transformOrigin: '0%' }}
            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-slate-900 dark:bg-white opacity-70"
          />

          {/* Brand */}
          <a
            href="#intro"
            onClick={() => sound.playClick()}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-display font-bold text-xs tracking-tight transition-transform group-hover:scale-105">
              GM
            </div>
            <div>
              <div className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm tracking-tight leading-tight">
                Gowreesh M G
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight">
                Web, UI/UX &amp; AI/ML
              </div>
            </div>
          </a>

          {/* Desktop Links with Sliding Active Pill */}
          <nav className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => sound.playClick()}
                  className={`relative px-2.5 py-1.5 rounded-lg text-[11px] lg:text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-slate-900/[0.07] dark:bg-white/[0.11] -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => {
                sound.playClick();
                onOpenPalette();
              }}
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-slate-50/90 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-[11px] font-mono text-slate-500 dark:text-slate-300 transition-colors"
              title="Open Quick Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onToggleTheme();
              }}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                sound.playClick();
                onOpenResume();
              }}
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs transition-all active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 hidden sm:inline" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Dedicated Compact 2-Column Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="md:hidden mt-2 island-surface bg-white/95 dark:bg-[#0e121c]/95 rounded-2xl p-3 grid grid-cols-2 gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    sound.playClick();
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 text-xs font-semibold py-2.5 px-3 rounded-xl border transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                      : 'text-slate-700 dark:text-slate-200 bg-slate-50/90 dark:bg-white/5 border-slate-200/70 dark:border-white/10'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${link.dot} shrink-0`} />
                  <span>{link.label}</span>
                </a>
              );
            })}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(false);
                onOpenPalette();
              }}
              className="flex items-center justify-center gap-1.5 text-xs font-mono font-semibold py-2.5 px-3 rounded-xl border border-slate-200/80 dark:border-white/15 bg-slate-100/80 dark:bg-white/10 text-slate-700 dark:text-slate-200"
            >
              <Command className="w-3.5 h-3.5" />
              <span>Quick Jump</span>
            </button>
          </motion.div>
        )}
      </div>
    </header>
  );
};
