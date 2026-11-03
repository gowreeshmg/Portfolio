import React from 'react';
import { Code, Eye, Cpu, Layers, Server, Cloud, Check } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code className="w-4 h-4 text-slate-700" />,
      skills: ['Python', 'SQL', 'HTML/CSS', 'TypeScript'],
      desc: 'Scientific computing, database querying, and modern web interfaces.',
    },
    {
      title: 'Frontend Development',
      icon: <Layers className="w-4 h-4 text-blue-600" />,
      skills: ['Next.js', 'React', 'Tailwind CSS', 'Responsive UI'],
      desc: 'High-performance web apps, server-side rendering, and responsive layouts.',
    },
    {
      title: 'Machine Learning',
      icon: <Cpu className="w-4 h-4 text-purple-600" />,
      skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Model Ensembles'],
      desc: 'Deep neural networks, transfer learning, and evaluation metrics.',
    },
    {
      title: 'Computer Vision',
      icon: <Eye className="w-4 h-4 text-emerald-600" />,
      skills: ['OpenCV', 'YOLOv8', '3D-CNN', 'CLAHE Filters'],
      desc: 'Object detection, spatial tracking, and optical preprocessing.',
    },
    {
      title: 'Backend & Databases',
      icon: <Server className="w-4 h-4 text-amber-600" />,
      skills: ['Flask', 'FastAPI', 'Upstash Redis', 'REST APIs'],
      desc: 'Serving low-latency inference endpoints and real-time state caching.',
    },
    {
      title: 'Deployment, DevOps & Tools',
      icon: <Cloud className="w-4 h-4 text-sky-600" />,
      skills: ['Docker', 'Vercel', 'Hugging Face Spaces', 'Git & GitHub'],
      desc: 'Production containerization and zero-downtime continuous deployment.',
    },
  ];

  return (
    <section id="skills" className="relative py-20 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-3">
          <span>Technical Skills</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight mb-4">
          Core Technical Capabilities
        </h2>
        <p className="text-slate-600 text-base leading-relaxed">
          Technologies and developer tools I actively use across deep learning research and full-stack software delivery.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
        {skillCategories.map((cat) => (
          <div
            key={cat.title}
            className="minimal-card rounded-2xl p-6 bg-white hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-slate-100">
                {cat.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                {cat.title}
              </h3>
            </div>

            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              {cat.desc}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200/80 flex items-center gap-1"
                >
                  <Check className="w-3 h-3 text-emerald-600" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
