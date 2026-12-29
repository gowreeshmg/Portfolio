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
import { PixelAvatar } from './components/PixelAvatar';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  // Always default to Light Mode on initial load
  const [isDark, setIsDark] = useState<boolean>(false);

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

  // Always start at top on page load/refresh + initialize Lenis silky smooth scroll
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });

    const onBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        window.scrollTo(0, 0);
        lenis.scrollTo(0, { immediate: true });
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    window.addEventListener('pageshow', onPageShow);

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
      window.removeEventListener('beforeunload', onBeforeUnload);
      window.removeEventListener('pageshow', onPageShow);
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
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Scrollable Architectural Content Flow */}
      <main className="relative z-10">
        {/* Full First-Screen Landing Frame on Phone & Desktop: Navbar Spacer + Equal Hero Islands + Bottom Tech Ticker */}
        <div className="relative min-h-[100svh] flex flex-col justify-between">
          <div className="flex-1 flex items-center">
            <Hero onOpenResume={() => setResumeOpen(true)} />
          </div>
          <KineticTicker />
        </div>
        <ProjectsShowcase />
        <SkillsSection />
        <ExperienceSection />
        <EducationAndCerts />
        <ContactSection />
      </main>

      <Footer onScrollTop={handleScrollTop} />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Autonomous Chibi Pixel Avatar that walks, jumps, sleeps & reacts to scrolling */}
      <PixelAvatar />
    </div>
  );
};

export default App;
