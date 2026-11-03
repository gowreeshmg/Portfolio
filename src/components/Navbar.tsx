import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X, Download, Palette, Terminal, Sparkles } from 'lucide-react';
import { ColorTheme } from '../types';
import { sound } from '../utils/audio';

interface NavbarProps {
  theme: ColorTheme;
  setTheme: (t: ColorTheme) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, setTheme, onOpenResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    sound.setMuted(next);
    if (!next) sound.playClick();
  };

  const cycleTheme = () => {
    sound.playClick();
    if (theme === 'cyan') setTheme('violet');
    else if (theme === 'violet') setTheme('emerald');
    else setTheme('cyan');
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'CLI', href: '#terminal' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 py-3.5 backdrop-blur-xl bg-slate-950/70 border-b border-cyan-500/20 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#hero"
          onClick={() => sound.playClick()}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-purple-500 to-emerald-400 p-[1.5px] shadow-[0_0_15px_rgba(0,240,255,0.4)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] transition-all">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-display font-black text-cyan-400 text-sm tracking-wider">
              GM
            </div>
          </div>
          <div>
            <span className="font-display font-bold text-white text-base tracking-wide flex items-center gap-1.5">
              GOWREESH <span className="text-cyan-400">M G</span>
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[10px] font-mono text-emerald-400 font-semibold tracking-wider uppercase">
                Ready for Hire
              </span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-cyan-400 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cyan-400 hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Switcher */}
          <button
            onClick={cycleTheme}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 hover:border-cyan-500/40 transition-all"
            title={`Current Theme: ${theme.toUpperCase()} (Click to toggle)`}
          >
            <Palette className="w-4 h-4" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleMute}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 hover:border-cyan-500/40 transition-all"
            title={isMuted ? 'Unmute Audio FX' : 'Mute Audio FX'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* View Resume Button */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenResume();
            }}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500 hover:to-blue-600 border border-cyan-400/50 hover:border-cyan-400 text-cyan-300 hover:text-black font-mono font-semibold text-xs transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
          >
            <Download className="w-3.5 h-3.5" />
            CV Resume
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-cyan-500/20 bg-slate-950/95 rounded-xl p-4 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className="text-sm font-mono text-slate-200 hover:text-cyan-400 py-1.5 px-2 rounded hover:bg-slate-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="w-full py-2 px-3 rounded-lg bg-cyan-500 text-black font-mono font-bold text-xs flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> View & Download Resume
          </button>
        </div>
      )}
    </nav>
  );
};
