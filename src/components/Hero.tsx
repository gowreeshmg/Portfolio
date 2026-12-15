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
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
        {/* Left Island: Introduction & Bio */}
        <div className="lg:col-span-7">
          <div className="island-surface rounded-3xl p-6 sm:p-8 space-y-6 text-left shadow-island dark:shadow-island-dark">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full island-surface text-xs font-medium text-slate-700 dark:text-slate-300 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>B.Tech AI &amp; ML • Vidya Academy of Science &amp; Technology (KTU)</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[46px] xl:text-[52px] text-slate-900 dark:text-white tracking-tight leading-[1.08]">
              Hi, I’m{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 text-accent-blue dark:text-blue-400">
                  {PERSONAL_INFO.name}
                </span>
                <span className="absolute left-0 bottom-1 w-full h-2.5 bg-blue-100/85 dark:bg-blue-500/20 -z-0 rounded-sm" />
              </span>
            </h1>
            <p className="mt-3 font-display text-lg sm:text-2xl font-medium text-slate-700 dark:text-slate-300">
              {PERSONAL_INFO.role}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-[17px] leading-relaxed max-w-xl"
          >
            {PERSONAL_INFO.summary}
          </motion.p>

          {/* CTA & Social Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projects"
              onClick={() => sound.playClick()}
              className="px-6 py-3 rounded-2xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-sm transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              <span>Explore Projects</span>
              <ArrowDown className="w-4 h-4 opacity-75" />
            </a>

            <button
              onClick={() => {
                sound.playClick();
                onOpenResume();
              }}
              className="px-5 py-3 rounded-2xl island-surface hover:bg-white dark:hover:bg-white/10 text-slate-800 dark:text-white font-semibold text-sm transition-all shadow-xs flex items-center gap-2 active:scale-95"
            >
              <FileText className="w-4 h-4 text-accent-blue dark:text-blue-400" />
              <span>View Resume</span>
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-3 rounded-2xl island-surface hover:bg-white dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-all"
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
                className="p-3 rounded-2xl island-surface hover:bg-white dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-accent-blue dark:hover:text-blue-400 transition-all"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => sound.playClick()}
                className="p-3 rounded-2xl island-surface hover:bg-white dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-accent-blue dark:hover:text-blue-400 transition-all"
                aria-label="Email"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Compact Academic / Status Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200/80 dark:border-white/10 max-w-lg text-xs"
          >
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px] mb-0.5">Program</span>
              <strong className="text-slate-900 dark:text-white font-semibold">B.Tech AI &amp; ML</strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px] mb-0.5">CGPA</span>
              <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">7.0 (2023–Present)</strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px] mb-0.5">Location</span>
              <strong className="text-slate-900 dark:text-white font-semibold">Kerala, India</strong>
            </div>
          </motion.div>
          </div>
        </div>

        {/* Right Island: Dedicated 3D Tilt Photo Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-[360px]">
            <TiltIsland intensity={10} delay={0.12} enableScrollReveal={false} className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10">
                  PROFILE
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-white/10">
                  <MapPin className="w-3 h-3 text-accent-blue dark:text-blue-400" />
                  Kerala, India
                </span>
              </div>

              {/* Photo Container: renders /profile.jpg if placed in public/, else clean studio frame */}
              <div className="relative aspect-[4/5] rounded-2xl bg-gradient-to-b from-slate-100 to-slate-200/70 dark:from-slate-800/80 dark:to-slate-900 border border-slate-200/80 dark:border-white/10 overflow-hidden flex flex-col items-center justify-center">
                {photoLoaded ? (
                  <img
                    src="/profile.jpg"
                    alt="Gowreesh M G"
                    onError={() => setPhotoLoaded(false)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6">
                    <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-white/10 flex items-center justify-center mb-4">
                      <User className="w-11 h-11 text-slate-400 dark:text-slate-500" />
                    </div>
                    <div className="font-display font-bold text-slate-900 dark:text-white text-base">
                      {PERSONAL_INFO.name}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Portrait Photo Space
                    </p>
                    <span className="mt-2 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      Add public/profile.jpg
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 px-3.5 py-2.5 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Focus</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.focusLabel}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold text-[11px] border border-emerald-200/80 dark:border-emerald-500/20">
                  Open to Roles
                </span>
              </div>
            </TiltIsland>
          </div>
        </div>
      </div>
    </section>
  );
};
