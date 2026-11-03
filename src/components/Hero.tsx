import React, { useRef, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Phone, FileText, MapPin, Sparkles, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltX = (y - centerY) / 14;
    const tiltY = (centerX - x) / 14;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="intro" className="relative pt-32 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Bio & Introduction */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Vidya Academy (KTU) • B.Tech AI & ML (2023–Present)</span>
          </div>

          {/* Heading */}
          <h1 className="font-extrabold text-4xl sm:text-6xl text-slate-900 tracking-tight leading-[1.1]">
            Hi, I’m <span className="underline decoration-slate-300 underline-offset-8">Gowreesh M G</span>.
          </h1>

          <p className="text-xl sm:text-2xl text-slate-700 font-medium leading-snug">
            AI & Machine Learning Student • Full-Stack Developer
          </p>

          {/* Bio text from Resume */}
          <p className="text-slate-600 text-base leading-relaxed max-w-xl">
            B.Tech Artificial Intelligence & Machine Learning student with practical experience building web applications and computer vision projects. Familiar with frontend development using <strong className="text-slate-900 font-semibold">Next.js, React, and Tailwind CSS</strong>, and backend machine learning work using <strong className="text-slate-900 font-semibold">Python, PyTorch, and TensorFlow</strong>. Comfortable taking projects from local development to deployment using <strong className="text-slate-900 font-semibold">Docker and Vercel</strong>.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              onClick={() => sound.playClick()}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              View UI Projects
              <ArrowDown className="w-4 h-4 text-slate-400" />
            </a>

            <button
              onClick={() => {
                sound.playClick();
                onOpenResume();
              }}
              className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-medium text-sm transition-all shadow-xs flex items-center gap-2 active:scale-95"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              Download Resume (CV)
            </button>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pl-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => sound.playClick()}
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 max-w-md text-xs">
            <div>
              <span className="text-slate-500 block text-[11px]">Degree</span>
              <strong className="text-slate-900 font-semibold">B.Tech AI & ML</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Academic CGPA</span>
              <strong className="text-emerald-600 font-semibold">7.0 / 10</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Location</span>
              <strong className="text-slate-900 font-semibold">Kerala, India</strong>
            </div>
          </div>
        </div>

        {/* Right Column: Space for Photo / 3D Tilt Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
            className="w-full max-w-sm aspect-4/5 rounded-3xl bg-slate-50 border border-slate-200 p-4 shadow-xl shadow-slate-200/50 transition-transform duration-150 ease-out relative group overflow-hidden flex flex-col justify-between"
          >
            {/* Top decorative header inside photo frame */}
            <div className="flex items-center justify-between z-10">
              <span className="text-[11px] font-mono font-medium text-slate-500 px-2.5 py-1 rounded-full bg-white/90 border border-slate-200">
                PORTRAIT // GOWREESH M G
              </span>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-slate-200 text-[11px] font-medium text-slate-600">
                <MapPin className="w-3 h-3 text-slate-400" />
                Kerala
              </div>
            </div>

            {/* Photo Center Placeholder / Avatar Canvas */}
            <div className="relative flex-1 my-3 rounded-2xl bg-gradient-to-b from-slate-100 to-slate-200/80 border border-slate-200/80 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
              {/* Subtle avatar silhouette / portrait illustration */}
              <div className="w-28 h-28 rounded-full bg-white shadow-md border-2 border-slate-200/80 flex items-center justify-center text-slate-700 mb-4 group-hover:scale-105 transition-transform">
                <User className="w-14 h-14 text-slate-400" />
              </div>

              <div className="font-bold text-slate-900 text-base">
                Gowreesh M G
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Photo Space Reserved
              </p>
              <span className="text-[10px] text-slate-400 mt-1 font-mono">
                Drop your photo at /public/profile.jpg
              </span>
            </div>

            {/* Bottom Info Strip */}
            <div className="z-10 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl p-3 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">Current Status</span>
                <span className="text-slate-900 font-semibold">Open for AI/ML Roles</span>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-semibold text-[11px] border border-emerald-200">
                Active 2027
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
