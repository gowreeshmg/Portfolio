import React from 'react';
import { X, Download, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/audio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#0d0f18] border border-white/10 rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-brand-blue">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-base">
                Curriculum Vitae — Gowreesh M G
              </h3>
              <p className="text-xs text-slate-400">
                B.Tech in Artificial Intelligence & Machine Learning
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download="GOWREESH_M_G_Resume.pdf"
              onClick={() => sound.playSuccess()}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-blue hover:bg-blue-500 text-white font-medium text-xs transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="w-full h-[65vh] rounded-2xl border border-white/10 overflow-hidden bg-black/40">
            <iframe
              src="/resume.pdf#toolbar=1"
              title="Gowreesh M G Resume"
              className="w-full h-full"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 bg-white/5 p-3.5 rounded-xl border border-white/5">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" /> Vidya Academy of Science & Technology (KTU)
            </span>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-brand-blue hover:underline font-medium"
            >
              Open original file in new tab <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
