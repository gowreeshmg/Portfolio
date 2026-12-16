import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  User,
  Copy,
  Check,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [photoLoaded, setPhotoLoaded] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    sound.playClick();
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section
      id="intro"
      className="relative w-full flex items-center pt-[74px] sm:pt-24 pb-3 sm:pb-6 px-3.5 sm:px-8 max-w-[1240px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.76fr_1fr] gap-3 sm:gap-5 lg:gap-8 lg:items-stretch w-full">
        {/* Left Island on Desktop / Second on Phone */}
        <div className="order-2 lg:order-1 min-w-0 w-full flex">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="island-surface bg-white/95 dark:bg-[#0e131e]/95 rounded-2xl p-4 sm:p-8 lg:p-9 flex flex-col justify-between w-full h-full text-left gap-3.5 sm:gap-6"
          >
            <div className="space-y-2.5 sm:space-y-4 lg:space-y-5">
              {/* Architectural Status Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 sm:pb-3 border-b border-slate-200/75 dark:border-white/10">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>B.Tech AI &amp; ML • Vidya Academy</span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 dark:text-slate-500">
                  PORTFOLIO / 2026
                </span>
              </div>

              <div>
                <h1 className="font-display font-bold text-[26px] sm:text-5xl lg:text-[54px] text-slate-900 dark:text-white tracking-tight leading-[1.08]">
                  Gowreesh M G
                </h1>
                <p className="mt-1 sm:mt-2 font-display text-sm sm:text-xl lg:text-[22px] font-medium text-blue-600 dark:text-blue-400">
                  {PERSONAL_INFO.role}
                </p>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-[12.5px] sm:text-[16px] lg:text-[17px] leading-[1.52] sm:leading-[1.68]">
                {PERSONAL_INFO.summary}
              </p>

              {/* Single-Row Primary Actions + Copiable Email + Social Icons */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1">
                <a
                  href="#projects"
                  onClick={() => sound.playClick()}
                  className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-xs sm:text-[13px] transition-all flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
                >
                  <span>Explore Work</span>
                  <ArrowDown className="w-3.5 h-3.5 opacity-75" />
                </a>

                <button
                  onClick={() => {
                    sound.playClick();
                    onOpenResume();
                  }}
                  className="px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-100/80 dark:bg-white/10 hover:bg-slate-200/75 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 text-slate-800 dark:text-white font-semibold text-xs sm:text-[13px] transition-all flex items-center gap-1.5 active:scale-95 whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Resume</span>
                </button>

                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/80 dark:bg-white/5 hover:border-slate-300 dark:hover:border-white/25 text-slate-700 dark:text-slate-200 text-[11px] sm:text-[11.5px] font-mono flex items-center gap-1.5 transition-all active:scale-95 whitespace-nowrap"
                  title="Copy Email Address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span className="hidden xl:inline">{PERSONAL_INFO.email}</span>
                      <span className="xl:hidden">Copy Email</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    className="p-2 sm:p-2.5 rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors"
                    aria-label="GitHub Profile"
                    title="GitHub"
                  >
                    <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    className="p-2 sm:p-2.5 rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    onClick={() => sound.playClick()}
                    className="p-2 sm:p-2.5 rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors"
                    aria-label="Send Email"
                    title="Email"
                  >
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Clean Hairline Metadata Strip */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-2.5 sm:pt-5 border-t border-slate-200/75 dark:border-white/10 text-[11px] sm:text-[13px]">
              <div>
                <span className="font-mono text-slate-400 dark:text-slate-500 block text-[9px] sm:text-[10px] uppercase tracking-wider mb-0.5">
                  Degree
                </span>
                <strong className="text-slate-900 dark:text-white font-semibold">
                  B.Tech AI &amp; ML
                </strong>
              </div>
              <div>
                <span className="font-mono text-slate-400 dark:text-slate-500 block text-[9px] sm:text-[10px] uppercase tracking-wider mb-0.5">
                  Standing
                </span>
                <strong className="text-emerald-700 dark:text-emerald-400 font-semibold">
                  CGPA 7.0 (KTU)
                </strong>
              </div>
              <div>
                <span className="font-mono text-slate-400 dark:text-slate-500 block text-[9px] sm:text-[10px] uppercase tracking-wider mb-0.5">
                  Base
                </span>
                <strong className="text-slate-900 dark:text-white font-semibold">
                  Kerala, India
                </strong>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Island on Desktop / Compact Profile Bar on Phone (Uncropped 4:5 Portrait, Equal Height) */}
        <div className="order-1 lg:order-2 min-w-0 w-full flex">
          <div className="w-full h-full flex">
            <TiltIsland
              intensity={6}
              delay={0.06}
              enableScrollReveal={false}
              className="p-2.5 sm:p-5 bg-white/95 dark:bg-[#0e131e]/95 w-full h-full"
            >
              <div className="flex flex-col justify-between h-full gap-2 sm:gap-3">
                {/* Desktop Clean Header */}
                <div className="hidden lg:flex items-center justify-between px-0.5 shrink-0">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    PROFILE
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    <MapPin className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                    Kerala, India
                  </span>
                </div>

                {/* Mobile Compact Horizontal Split / Desktop Uncropped 4:5 Portrait */}
                <div className="flex lg:block items-center gap-3">
                  <div className="relative w-[72px] h-[90px] sm:w-28 sm:h-36 lg:w-full lg:h-auto lg:aspect-[4/5] shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-white/10 overflow-hidden flex items-center justify-center">
                    {photoLoaded ? (
                      <img
                        src="/profile.jpg"
                        alt="Gowreesh M G"
                        onError={() => setPhotoLoaded(false)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4">
                        <User className="w-8 h-8 text-slate-400" />
                      </div>
                    )}
                  </div>

                  {/* Mobile Metadata Next to Photo */}
                  <div className="flex-1 lg:hidden min-w-0 space-y-1 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9.5px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        PROFILE
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium text-[9.5px] border border-emerald-200/70 dark:border-emerald-400/20">
                        Open to Roles
                      </span>
                    </div>
                    <div className="font-display font-bold text-slate-900 dark:text-white text-sm sm:text-base truncate">
                      {PERSONAL_INFO.name}
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-blue-600 dark:text-blue-400 truncate">
                      {PERSONAL_INFO.focusLabel}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[10.5px] text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3 h-3" />
                      Kerala, India
                    </div>
                  </div>
                </div>

                {/* Desktop Bottom Metadata Strip */}
                <div className="hidden lg:flex shrink-0 px-3 py-2.5 rounded-xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/75 dark:border-white/10 items-center justify-between text-xs gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                      Focus
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white truncate block">
                      {PERSONAL_INFO.focusLabel}
                    </span>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium text-[11px] border border-emerald-200/80 dark:border-emerald-400/25">
                    Open to Roles
                  </span>
                </div>
              </div>
            </TiltIsland>
          </div>
        </div>
      </div>
    </section>
  );
};
