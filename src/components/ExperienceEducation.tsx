import React, { useState } from 'react';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/audio';

export const ExperienceEducation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'internships' | 'education' | 'certifications'>('internships');

  const internships = [
    {
      role: 'AI Intern',
      company: 'PACELAB',
      location: 'Kochi, Kerala',
      bullets: [
        'Completed foundational training in AI and machine learning principles, applying core concepts to build active models.',
        'Executed data cleaning and exploratory data analysis on structured datasets utilizing Pandas and NumPy.',
        'Trained and validated baseline machine learning algorithms to assess predictive accuracy and master evaluation metrics.',
        'Engineered relevant features and generated data visualizations to uncover underlying patterns and communicate analytical findings.'
      ],
      skills: ['AI Principles', 'Pandas', 'NumPy', 'EDA', 'Model Validation', 'Data Visualization']
    },
    {
      role: 'Data Science Intern',
      company: 'TechMagi',
      location: 'Kochi, Kerala',
      bullets: [
        'Completed targeted training in data science and machine learning, translating core concepts into functional Python models.',
        'Conducted exploratory data analysis and foundational data preprocessing on structured datasets using Pandas and NumPy.',
        'Developed and evaluated baseline predictive models to benchmark algorithmic accuracy and validation strategies.'
      ],
      skills: ['Data Science', 'Python', 'Preprocessing', 'Predictive Modeling', 'Benchmark Strategies']
    },
    {
      role: 'Data Operator',
      company: 'Cherpu Block Panchayat',
      location: 'Kerala, India',
      date: 'Sep 2024',
      bullets: [
        'Managed and processed data for a government project, ensuring accuracy and organization of records.'
      ],
      skills: ['Data Operations', 'Record Organization', 'Quality Control']
    }
  ];

  const education = [
    {
      degree: 'B.Tech in Artificial Intelligence and Machine Learning',
      institution: 'Vidya Academy of Science and Technology (KTU)',
      period: '2023 – Present',
      score: 'CGPA: 7.0',
      details: 'Core engineering coursework in Neural Networks, Deep Learning, Computer Vision, Pattern Recognition, and Database Systems.'
    },
    {
      degree: 'Higher Secondary (CBSE – Computer Science)',
      institution: 'Nirmal Jyothi Central School',
      period: '2021 – 2023',
      score: '75.4%',
      details: 'Advanced secondary coursework in Computer Science, Mathematics, and Physics.'
    },
    {
      degree: 'Secondary Examination (CBSE)',
      institution: 'Nirmal Jyothi Central School',
      period: '2020 – 2021',
      score: '81.8%',
      details: 'Foundational secondary school education with strong emphasis on Mathematics and Science.'
    }
  ];

  const certifications = [
    { title: 'Python 3.4.3 Training', issuer: 'Infosys Springboard', category: 'Programming' },
    { title: 'HTML Training', issuer: 'Infosys Springboard', category: 'Web Development' },
    { title: 'PHP and MySQL Training', issuer: 'Infosys Springboard', category: 'Database & Backend' },
    { title: 'Artificial Intelligence', issuer: 'Pacelab', category: 'Machine Learning' },
    { title: 'Data Science with Python', issuer: 'TechMaggi', category: 'Data Science' },
    { title: 'Artificial Intelligence', issuer: 'Persevex', category: 'Machine Learning' }
  ];

  return (
    <section id="experience" className="relative py-20 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-3">
          <span>Experience & Background</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight mb-4">
          Internships, Education & Certifications
        </h2>
        <p className="text-slate-600 text-base leading-relaxed">
          Comprehensive timeline of practical work history, academic credentials, and accredited trainings.
        </p>

        {/* Tab switch pills */}
        <div className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200/80 mt-6 text-xs font-medium">
          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('internships');
            }}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'internships' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Internships ({internships.length})
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('education');
            }}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'education' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Education ({education.length})
          </button>
          <button
            onClick={() => {
              sound.playClick();
              setActiveTab('certifications');
            }}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === 'certifications' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Certifications ({certifications.length})
          </button>
        </div>
      </div>

      {/* Content Rendering based on Tab */}
      {activeTab === 'internships' && (
        <div className="space-y-6 text-left">
          {internships.map((job) => (
            <div key={job.role + job.company} className="minimal-card rounded-2xl p-6 sm:p-7 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {job.role}
                  </h3>
                  <div className="text-sm font-semibold text-slate-700">
                    @{job.company}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                  {job.date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {job.date}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {job.location}
                  </span>
                </div>
              </div>

              <div className="space-y-2 my-4">
                {job.bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                {job.skills.map((s) => (
                  <span key={s} className="px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-700 text-xs font-medium border border-slate-200/80">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'education' && (
        <div className="space-y-4 text-left">
          {education.map((edu) => (
            <div key={edu.degree} className="minimal-card rounded-2xl p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  <h3 className="font-bold text-slate-900 text-base">
                    {edu.degree}
                  </h3>
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  {edu.institution}
                </div>
                <div className="text-[11px] text-slate-400">
                  {edu.period} • {edu.details}
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="px-3 py-1 rounded-xl bg-slate-900 text-white font-mono text-xs font-semibold">
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'certifications' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {certifications.map((cert) => (
            <div key={cert.title + cert.issuer} className="minimal-card rounded-2xl p-5 bg-white space-y-2">
              <div className="flex items-start justify-between">
                <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                  <Award className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200 font-medium">
                  {cert.category}
                </span>
              </div>
              <h4 className="font-bold text-slate-900 text-sm">
                {cert.title}
              </h4>
              <div className="text-xs text-slate-500 font-medium">
                Issuer: <span className="text-slate-800">{cert.issuer}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
