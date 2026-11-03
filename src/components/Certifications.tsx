import React from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Award, CheckCircle } from 'lucide-react';
import { sound } from '../utils/audio';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-blue text-xs font-medium mb-3">
          <Award className="w-3.5 h-3.5" />
          <span>Accreditations</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Verified Certifications
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Coursework and masterclasses in Python programming, Artificial Intelligence, and modern software development.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.title + cert.issuer}
            onMouseEnter={() => sound.playHover()}
            className="glass-panel glass-panel-hover p-5 rounded-2xl group text-left"
          >
            <div className="flex items-start justify-between gap-3 mb-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-blue">
                <CheckCircle className="w-4 h-4" />
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-slate-400">
                {cert.category}
              </span>
            </div>

            <h3 className="font-semibold text-white text-base mb-1">
              {cert.title}
            </h3>

            <div className="text-xs text-slate-400 mb-2">
              Issuer: <span className="text-slate-200 font-medium">{cert.issuer}</span>
            </div>

            {cert.highlight && (
              <p className="text-xs text-slate-400 border-t border-white/5 pt-2 leading-relaxed">
                {cert.highlight}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
