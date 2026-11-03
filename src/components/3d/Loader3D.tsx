import React from 'react';
import { useProgress } from '@react-three/drei';

export const Loader3D: React.FC = () => {
  const { progress, active } = useProgress();

  if (!active && progress === 100) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080d] transition-opacity duration-700 pointer-events-none ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center max-w-sm px-6 text-center">
        {/* Ring & Number */}
        <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="3"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="#3b82f6"
              strokeWidth="3.5"
              strokeDasharray={276}
              strokeDashoffset={276 - (276 * Math.min(progress, 100)) / 100}
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-300 ease-out"
            />
          </svg>
          <span className="absolute font-mono text-sm font-semibold text-white tracking-wider">
            {Math.round(progress)}%
          </span>
        </div>

        {/* Minimal Lab Status Text */}
        <div className="text-xs font-semibold text-white tracking-widest uppercase mb-1.5">
          GOWREESH M G // SPATIAL LAB
        </div>
        <p className="text-[11px] text-slate-400 font-mono tracking-wide">
          Buffering 360° Photorealistic HDRI Skybox & Spatial Trajectory
        </p>
      </div>
    </div>
  );
};

