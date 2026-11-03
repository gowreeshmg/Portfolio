import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KineticTicker } from './components/KineticTicker';
import { StackingProjects } from './components/StackingProjects';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-white text-slate-900 bg-dot-pattern selection:bg-slate-900 selection:text-white">
      {/* Top Floating Minimalist Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Intro Section: About Me on Left + Photo Space with 3D Tilt on Right */}
        <Hero onOpenResume={() => setResumeOpen(true)} />

        {/* Kinetic Typography Marquee */}
        <KineticTicker />

        {/* Scroll-Based Stacking Tabs / Cards: UI Designs & AI Project Showcases */}
        <StackingProjects />

        {/* Technical Skills Categorized Matrix */}
        <SkillsSection />

        {/* Internships, Education & Certifications */}
        <ExperienceEducation />

        {/* Contact Coordinates & Direct Message Form */}
        <ContactSection />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Resume PDF Viewer & Download Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
};

export default App;
