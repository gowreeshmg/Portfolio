import React from 'react';

export const KineticTicker: React.FC = () => {
  const items = [
    'PyTorch',
    'OpenCV',
    'Next.js 14',
    'YOLOv8',
    'Computer Vision',
    'Flask & FastAPI',
    'Docker',
    'Vercel',
    'Hugging Face Spaces',
    'TensorFlow',
    'Tailwind CSS',
    'Upstash Redis',
    'scikit-learn',
    'DenseNet201',
  ];

  return (
    <div className="w-full border-y border-slate-200/80 bg-slate-50/70 py-4 overflow-hidden select-none my-12">
      <div className="flex w-max animate-marquee space-x-8 font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase">
        {items.concat(items).map((item, index) => (
          <div key={index} className="flex items-center space-x-8">
            <span className="hover:text-slate-900 transition-colors">{item}</span>
            <span className="text-slate-300">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};
