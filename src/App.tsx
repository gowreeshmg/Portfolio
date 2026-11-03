import React, { useState } from 'react';
import { SpatialScrollExperience } from './components/SpatialScrollExperience';
import { Navbar } from './components/Navbar';
import { RetroCLIDrawer } from './components/RetroCLIDrawer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#07080d] text-slate-100 selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Top Floating Glass Navigation */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main 3D Spatial Scroll Experience (500vh Virtual Track + Photorealistic Lab + Waypoints) */}
      <SpatialScrollExperience onOpenResume={() => setResumeOpen(true)} />

      {/* Retro-Futuristic Interactive CLI Drawer */}
      <RetroCLIDrawer />

      {/* Real Resume PDF Preview & Download Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
};

export default App;
