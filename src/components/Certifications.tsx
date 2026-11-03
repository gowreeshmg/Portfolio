import React from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Award, CheckCircle, ShieldCheck } from 'lucide-react';
import { sound } from '../utils/audio';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-3">
          <Award className="w-3.5 h-3.5" />
          Industry Accreditations
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Verified Certifications
        </h2>
        <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
          Rigorous training programs completed across Python, Web Development, MySQL, and specialized Artificial Intelligence platforms.
        </p>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.title + cert.issuer}
            onMouseEnter={() => sound.playHover()}
            className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 backdrop-blur-md shadow-md transition-all group hover:-translate-y-1"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {cert.category}
              </span>
            </div>

            <h3 className="font-display font-bold text-white text-base mb-1 group-hover:text-cyan-300 transition-colors">
              {cert.title}
            </h3>

            <div className="text-xs font-mono text-cyan-400 mb-3 flex items-center gap-1.5">
              <span>Issuer:</span>
              <span className="text-slate-200 font-semibold">{cert.issuer}</span>
            </div>

            {cert.highlight && (
              <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-800/80 pt-3">
                {cert.highlight}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
