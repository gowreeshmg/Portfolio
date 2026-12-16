import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onOpenResume: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  isDark,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const navLinks = [
    { label: 'Intro', href: '#intro', dot: 'bg-blue-500' },
    { label: 'Projects', href: '#projects', dot: 'bg-violet-500' },
    { label: 'Skills', href: '#skills', dot: 'bg-emerald-500' },
    { label: 'Internship', href: '#experience', dot: 'bg-amber-500' },
    { label: 'Education', href: '#education', dot: 'bg-rose-500' },
    { label: 'Certifications', href: '#certifications', dot: 'bg-indigo-500' },
    { label: 'Contact', href: '#contact', dot: 'bg-sky-500' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="relative island-surface rounded-2xl px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between shadow-island dark:shadow-island-dark overflow-hidden">
          {/* Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX, transformOrigin: '0%' }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500"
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
            <div className="block sm:block">
              <div className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm tracking-tight leading-tight">
                Gowreesh M G
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight">
                Web, UI/UX &amp; AI/ML
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => sound.playClick()}
                className="px-2 lg:px-2.5 py-1.5 rounded-xl text-[11px] lg:text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => {
                sound.playClick();
                onToggleTheme();
              }}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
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
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-medium text-xs transition-all active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 hidden sm:inline" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Dedicated Compact 2-Column Mobile App Navigation Drawer */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="md:hidden mt-2 island-surface bg-white/95 dark:bg-[#0f1628]/95 rounded-2xl p-3 shadow-island dark:shadow-island-dark grid grid-cols-2 gap-1.5"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white py-2.5 px-3 rounded-xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 transition-colors"
              >
                <span className={`w-2 h-2 rounded-full ${link.dot} shrink-0`} />
                <span>{link.label}</span>
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
};
