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

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Sync light/dark class on <html> (defaults to crisp white light theme)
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
    <div className="relative min-h-screen bg-[#fafbfc] dark:bg-[#090b10] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Scroll-Driven 3D Sculptural Image Backdrop with Mouse Parallax */}
      <ImmersiveBackdrop isDark={isDark} />

      {/* Minimal Floating Glass Navigation Bar */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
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
    </div>
  );
};

export default App;
