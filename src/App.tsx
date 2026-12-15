import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { StudioIslandsCanvas } from './components/3d/StudioIslandsCanvas';
import { MouseFollower } from './components/MouseFollower';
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
  const scrollProgressRef = useRef<number>(0);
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

  // Initialize Lenis silky smooth scroll and update 3D camera progress ref
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const updateProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    lenis.on('scroll', updateProgress);
    updateProgress();

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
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
    <div className="relative min-h-screen bg-[#fafbfc] dark:bg-[#090b10] text-slate-900 dark:text-slate-100 studio-grid transition-colors duration-300">
      {/* 3D WebGL Floating Studio Islands Scene */}
      <StudioIslandsCanvas scrollProgressRef={scrollProgressRef} isDark={isDark} />

      {/* Smooth Mouse-Arrow Follower & Ambient Spotlight */}
      <MouseFollower />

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
