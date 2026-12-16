import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText, Github, Linkedin, Mail, MapPin, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [photoLoaded, setPhotoLoaded] = useState(true);

  return (
    <section
      id="intro"
      className="relative min-h-[86vh] flex items-center pt-20 sm:pt-28 pb-10 sm:pb-16 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center w-full">
        {/* Left Island on Desktop / Second on Phone: Introduction & Bio (Crisp Azure-Pearl Surface) */}
        <div className="order-2 lg:order-1 lg:col-span-7 min-w-0 w-full">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="island-surface bg-gradient-to-br from-white via-[#F6FAFF] to-[#E7F0FF] dark:from-[#0E172E] dark:via-[#101C36] dark:to-[#162447] border-blue-200/90 dark:border-blue-400/25 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500" />
            <div className="p-5 sm:p-8 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/95 dark:bg-blue-500/15 border border-blue-200/70 dark:border-blue-400/25 text-[11px] sm:text-xs font-medium text-blue-900 dark:text-blue-200 max-w-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="leading-snug">
                  B.Tech AI &amp; ML • Vidya Academy (KTU)
                </span>
              </div>

            <div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[46px] xl:text-[52px] text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                Hi, I’m{' '}
                <span className="relative inline-block sm:whitespace-nowrap">
                  <span className="relative z-10 text-accent-blue dark:text-blue-400">
                    {PERSONAL_INFO.name}
                  </span>
                  <span className="absolute left-0 bottom-1 w-full h-2.5 bg-blue-100/85 dark:bg-blue-500/20 -z-0 rounded-sm" />
                </span>
              </h1>
              <p className="mt-2.5 font-display text-base sm:text-2xl font-medium text-slate-700 dark:text-slate-200">
                {PERSONAL_INFO.role}
              </p>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[17px] leading-relaxed">
              {PERSONAL_INFO.summary}
            </p>

            {/* CTA & Social Row */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#projects"
                onClick={() => sound.playClick()}
                className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-2xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2 active:scale-95"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4 opacity-75" />
              </a>

              <button
                onClick={() => {
                  sound.playClick();
                  onOpenResume();
                }}
                className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 text-slate-800 dark:text-white font-semibold text-xs sm:text-sm transition-all shadow-xs flex items-center gap-2 active:scale-95"
              >
                <FileText className="w-4 h-4 text-accent-blue dark:text-blue-400" />
                <span>View Resume</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="p-2.5 sm:p-3 rounded-2xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-all"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="p-2.5 sm:p-3 rounded-2xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-accent-blue dark:hover:text-blue-400 transition-all"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onClick={() => sound.playClick()}
                  className="p-2.5 sm:p-3 rounded-2xl bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-accent-blue dark:hover:text-blue-400 transition-all"
                  aria-label="Email"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Compact Academic / Status Strip */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-slate-200/80 dark:border-white/10 text-[11px] sm:text-xs">
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] sm:text-[11px] mb-0.5">
                  Program
                </span>
                <strong className="text-slate-900 dark:text-white font-semibold">B.Tech AI &amp; ML</strong>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] sm:text-[11px] mb-0.5">
                  CGPA
                </span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">7.0 (2023–Now)</strong>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] sm:text-[11px] mb-0.5">
                  Location
                </span>
                <strong className="text-slate-900 dark:text-white font-semibold">Kerala, India</strong>
              </div>
            </div>
            </div>
          </motion.div>
        </div>

        {/* Right Island on Desktop / Compact Spotlight Top Card on Phone (Harmonious Light Indigo-Pearl) */}
        <div className="order-1 lg:order-2 lg:col-span-5 min-w-0 w-full flex justify-center lg:justify-end">
          <div className="w-full lg:max-w-[360px]">
            <TiltIsland
              intensity={10}
              delay={0.08}
              enableScrollReveal={false}
              className="p-0 bg-gradient-to-br from-white via-[#F4F6FF] to-[#E6ECFF] dark:from-[#0F182F] dark:via-[#121D3A] dark:to-[#18254B] border-indigo-200/90 dark:border-indigo-400/25"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-500" />
              <div className="p-3.5 sm:p-4">
                {/* Desktop header bar */}
                <div className="hidden lg:flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-semibold text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-full bg-indigo-100/80 dark:bg-indigo-500/20 border border-indigo-200/70 dark:border-indigo-400/25">
                    PROFILE
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 px-2.5 py-1 rounded-full bg-white/90 dark:bg-white/10 border border-slate-200/80 dark:border-white/10">
                    <MapPin className="w-3 h-3 text-accent-blue dark:text-blue-400" />
                    Kerala, India
                  </span>
                </div>

                {/* Mobile Horizontal Split / Desktop Full 4:5 Portrait */}
                <div className="flex lg:block items-center gap-3.5">
                  {/* Portrait Frame */}
                  <div className="relative w-24 h-28 sm:w-32 sm:h-36 lg:w-full lg:h-auto lg:aspect-[4/5] shrink-0 rounded-2xl bg-gradient-to-b from-slate-100 to-indigo-100/60 dark:from-slate-800/80 dark:to-slate-900 border border-indigo-200/80 dark:border-white/15 overflow-hidden flex flex-col items-center justify-center shadow-xs">
                    {photoLoaded ? (
                      <img
                        src="/profile.jpg"
                        alt="Gowreesh M G"
                        onError={() => setPhotoLoaded(false)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-4">
                        <div className="w-12 h-12 lg:w-24 lg:h-24 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-white/10 flex items-center justify-center mb-2">
                          <User className="w-6 h-6 lg:w-11 lg:h-11 text-slate-400" />
                        </div>
                        <div className="hidden lg:block font-display font-bold text-slate-900 dark:text-white text-base">
                          {PERSONAL_INFO.name}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mobile Compact Profile Metadata */}
                  <div className="flex-1 lg:hidden min-w-0 space-y-1.5 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-semibold text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-full bg-indigo-100/85 dark:bg-indigo-500/20 border border-indigo-200/70 dark:border-indigo-400/25">
                        PROFILE
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px] border border-emerald-200/80 dark:border-emerald-400/25">
                        Open to Roles
                      </span>
                    </div>
                    <div className="font-display font-bold text-slate-900 dark:text-white text-base truncate">
                      {PERSONAL_INFO.name}
                    </div>
                    <div className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                      {PERSONAL_INFO.focusLabel}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3 h-3 text-accent-blue dark:text-blue-400" />
                      Kerala, India
                    </div>
                  </div>
                </div>

                {/* Desktop Footer Strip inside Photo Card */}
                <div className="hidden lg:flex mt-3 px-3.5 py-2.5 rounded-2xl bg-white/85 dark:bg-white/10 border border-indigo-200/70 dark:border-white/15 items-center justify-between text-xs gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Focus</span>
                    <span className="font-semibold text-slate-900 dark:text-white truncate block">
                      {PERSONAL_INFO.focusLabel}
                    </span>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold text-[11px] border border-emerald-200/80 dark:border-emerald-400/30">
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
