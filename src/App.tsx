import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ImmersiveBackdrop } from './components/ImmersiveBackdrop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticTicker } from './components/KineticTicker';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationAndCerts } from './components/EducationAndCerts';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Always default to Light Mode on initial load
  const [isDark, setIsDark] = useState<boolean>(false);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const lenisRef = useRef<Lenis | null>(null);

  // Sync light/dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Initialize Lenis silky smooth scroll + handle anchor links cleanly
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => lenis.scrollTo(target as HTMLElement, { immediate: true }), 80);
      }
    }

    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (hash && hash.length > 1) {
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target as HTMLElement, { offset: -12, duration: 1.0 });
        }
      }
    };
    document.addEventListener('click', onAnchorClick);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleScrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#EEF4FF] dark:bg-[#070D1F] text-slate-900 dark:text-slate-100 transition-colors duration-500">
      {/* Multi-Tone Scroll-Shifting Canvas & Moving Geometric Figures */}
      <ImmersiveBackdrop isDark={isDark} />

      {/* Minimal Floating Glass Navigation Bar */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Scrollable Floating Islands Content Flow */}
      <main className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <KineticTicker />
        <ProjectsShowcase />
        <SkillsSection />
        <ExperienceSection />
        <EducationAndCerts />
        <ContactSection />
      </main>

      <Footer onScrollTop={handleScrollTop} />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </div>
  );
};

export default App;
