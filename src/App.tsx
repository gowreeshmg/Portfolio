import React, { useState } from 'react';
import { ColorTheme } from './types';
import { CyberCanvas } from './components/3d/CyberCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Terminal } from './components/Terminal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { Terminal as TerminalIcon } from 'lucide-react';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ColorTheme>('cyan');
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className={`relative min-h-screen font-sans text-slate-100 theme-${theme}`}>
      {/* 3D WebGL Canvas Layer */}
      <CyberCanvas theme={theme} />

      {/* Floating HUD Navbar */}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10 space-y-12">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />

        {/* Embedded Interactive CLI Section */}
        <section id="terminal" className="relative py-24 px-4 sm:px-6 max-w-5xl mx-auto z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
              <TerminalIcon className="w-3.5 h-3.5" />
              Direct Console Access
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-2">
              Neural Shell Terminal
            </h2>
            <p className="text-slate-400 font-sans text-sm">
              Prefer command-line interfaces? Query background, skills, and direct contact details right here.
            </p>
          </div>
          <Terminal />
        </section>

        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Full Resume Preview & Download Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
};

export default App;
