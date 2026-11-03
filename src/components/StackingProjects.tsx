import React, { useState } from 'react';
import { Eye, ShieldAlert, BrainCircuit, Github, ExternalLink, ArrowUpRight, Play, CheckCircle2, Sliders, Activity, RefreshCw } from 'lucide-react';
import { sound } from '../utils/audio';

export const StackingProjects: React.FC = () => {
  // RetinaScan interactive demo states
  const [retinaSample, setRetinaSample] = useState<'sample1' | 'sample2' | 'sample3'>('sample1');
  const [isScanning, setIsScanning] = useState(false);
  const [showGradCam, setShowGradCam] = useState(true);
  const [claheOn, setClaheOn] = useState(true);
  const [retinaScore, setRetinaScore] = useState({ condition: 'Diabetic Retinopathy (Moderate)', conf: 96.4 });

  // CrashVision interactive demo states
  const [collisionActive, setCollisionActive] = useState(false);
  const [fps] = useState(48);

  // NeuroSense interactive demo states
  const [neuroSample, setNeuroSample] = useState<'stressed' | 'calm' | 'anxious'>('stressed');

  const runRetinaTest = () => {
    sound.playClick();
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      sound.playSuccess();
      if (retinaSample === 'sample1') {
        setRetinaScore({ condition: 'Diabetic Retinopathy (Moderate)', conf: 96.4 });
      } else if (retinaSample === 'sample2') {
        setRetinaScore({ condition: 'Glaucoma Cup-to-Disc Enlargement', conf: 93.8 });
      } else {
        setRetinaScore({ condition: 'Normal Healthy Macula & Vessels', conf: 99.1 });
      }
    }, 900);
  };

  const projects = [
    {
      id: 'retinascan',
      number: '01',
      title: 'RetinaScan',
      tagline: 'AI-Based Eye Image Analysis System',
      category: 'Medical Computer Vision & Healthcare',
      tech: ['Flask', 'Python', 'PyTorch', 'TensorFlow', 'Hugging Face Spaces', 'OpenCV'],
      description: 'An AI-based web application developed using Flask to analyze eye fundus images and evaluate retinal conditions. Includes an optical image enhancement pipeline (CLAHE) to preprocess raw optical data and an ensemble deep learning architecture using PyTorch and TensorFlow for accurate multi-class feature classification.',
      highlights: [
        'Developed an AI-based web application using Flask to analyze eye images and evaluate retinal conditions.',
        'Built an image enhancement pipeline to preprocess raw optical data for accurate classifier evaluation.',
        'Implemented an ensemble machine learning architecture to classify retinal features using PyTorch and TensorFlow.',
        'Deployed the full application and models to Hugging Face Spaces to provide accessible real-time inference.'
      ],
      metrics: [
        { label: 'Ensemble Accuracy', value: '94.8%' },
        { label: 'Preprocessing', value: 'CLAHE Pipeline' },
        { label: 'Explainability', value: 'Grad-CAM' },
        { label: 'Deployment', value: 'HF Spaces' },
      ],
      github: 'https://github.com/gowreeshmg/RetinaScan-AI',
      demo: 'https://huggingface.co/spaces/gowreeshmg/RetinaScan',
      // UI Design Preview for RetinaScan
      renderUI: () => (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 text-slate-800 shadow-inner space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-600" />
              <span className="font-semibold text-slate-900 text-xs sm:text-sm">
                RetinaScan Ophthalmology Portal UI
              </span>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-medium">
              Inference: 240ms
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Fundus Screen */}
            <div className="sm:col-span-5 relative aspect-square max-h-48 mx-auto w-full max-w-[200px] rounded-xl border border-slate-300 bg-slate-950 overflow-hidden flex items-center justify-center shadow-xs">
              <div
                className={`w-36 h-36 rounded-full transition-all duration-300 relative flex items-center justify-center ${
                  retinaSample === 'sample1'
                    ? 'bg-gradient-to-tr from-amber-900 via-rose-900 to-amber-700'
                    : retinaSample === 'sample2'
                    ? 'bg-gradient-to-tr from-emerald-950 via-teal-900 to-amber-950'
                    : 'bg-gradient-to-tr from-rose-900 via-amber-800 to-orange-950'
                } ${claheOn ? 'contrast-125' : 'contrast-95'}`}
              >
                <div className="w-8 h-8 rounded-full bg-amber-200/90 absolute left-4 border border-amber-300 shadow-sm" />
                <svg className="w-full h-full absolute inset-0 opacity-60" viewBox="0 0 100 100">
                  <path d="M 30,50 Q 50,30 85,25 M 30,50 Q 60,60 80,75 M 30,50 Q 55,45 75,45" stroke="#ef4444" strokeWidth="2.5" fill="none" />
                </svg>
                {showGradCam && (
                  <div className="absolute inset-0 rounded-full bg-gradient-radial from-rose-500/50 via-amber-400/30 to-transparent mix-blend-screen" />
                )}
              </div>

              {isScanning && (
                <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-[1px] flex items-center justify-center">
                  <div className="w-full h-0.5 bg-blue-400 animate-[scanline_1s_infinite]" />
                </div>
              )}
            </div>

            {/* Interactive Controls */}
            <div className="sm:col-span-7 space-y-2.5">
              <div className="text-[11px] font-medium text-slate-500">
                Select Optical Case:
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'sample1', label: 'Retinopathy' },
                  { id: 'sample2', label: 'Glaucoma' },
                  { id: 'sample3', label: 'Healthy' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      sound.playClick();
                      setRetinaSample(s.id as any);
                    }}
                    className={`py-1 px-2 rounded-lg text-[11px] font-medium border transition-colors ${
                      retinaSample === s.id
                        ? 'bg-white border-blue-500 text-blue-700 shadow-xs'
                        : 'bg-white/60 border-slate-200 text-slate-600 hover:bg-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    sound.playClick();
                    setShowGradCam(!showGradCam);
                  }}
                  className={`flex-1 py-1 px-2 rounded-lg text-[11px] font-medium border ${
                    showGradCam ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  Grad-CAM
                </button>
                <button
                  onClick={() => {
                    sound.playClick();
                    setClaheOn(!claheOn);
                  }}
                  className={`flex-1 py-1 px-2 rounded-lg text-[11px] font-medium border ${
                    claheOn ? 'bg-blue-50 text-blue-800 border-blue-200' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  CLAHE
                </button>
              </div>

              <button
                onClick={runRetinaTest}
                disabled={isScanning}
                className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
              >
                {isScanning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3 h-3 fill-white" />}
                Run Diagnostic Evaluation
              </button>

              <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs space-y-0.5">
                <div className="flex justify-between font-semibold text-slate-900">
                  <span>Diagnosis:</span>
                  <span className="text-blue-600">{retinaScore.condition}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>Confidence:</span>
                  <span className="font-medium text-slate-700">{retinaScore.conf}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'crashvision',
      number: '02',
      title: 'CrashVision AI',
      tagline: 'Traffic Video Analytics & Accident Detection System',
      category: 'Computer Vision & Edge Surveillance',
      tech: ['Python', 'YOLOv8', '3D-CNN', 'OpenCV'],
      description: 'An automated computer vision surveillance system that monitors live camera feeds to detect vehicular accidents and instantly alert operators for faster emergency response. Implemented YOLOv8 for spatial vehicle tracking and 3D-CNNs for temporal anomaly analysis, with interactive dashboard components for live traffic monitoring.',
      highlights: [
        'Engineered an automated surveillance system that monitors live camera feeds to detect vehicular accidents and instantly alert operators for faster emergency response.',
        'Developed a web application for real-time traffic video analytics and accident detection.',
        'Implemented YOLOv8 for spatial vehicle tracking and 3D-CNNs for temporal anomaly analysis.',
        'Built data processing scripts and interactive dashboard components for live traffic monitoring.'
      ],
      metrics: [
        { label: 'Detection Speed', value: '45+ FPS' },
        { label: 'Alert Dispatch', value: '<120ms' },
        { label: 'Precision (mAP)', value: '92.6%' },
        { label: 'Models', value: 'YOLOv8 + 3D-CNN' },
      ],
      github: 'https://github.com/gowreeshmg/CrashVision-AI',
      renderUI: () => (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 text-slate-800 shadow-inner space-y-3.5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-emerald-600" />
              <span className="font-semibold text-slate-900 text-xs sm:text-sm">
                CrashVision Live Surveillance Feed
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                Live: {fps} FPS
              </span>
            </div>
          </div>

          {/* Simulated Video Canvas */}
          <div className="relative h-44 rounded-xl bg-slate-900 border border-slate-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950 flex flex-col justify-center items-center">
              {/* Road markings */}
              <div className="w-full h-0.5 border-t border-dashed border-slate-600" />
            </div>

            {/* Bounding box simulation */}
            <div className="absolute top-8 left-1/4 border-2 border-emerald-400 rounded-md p-1 bg-emerald-950/40 text-[10px] font-mono text-emerald-300 font-semibold shadow-xs">
              Vehicle [98%] • 54 km/h
            </div>
            <div className="absolute bottom-8 right-1/4 border-2 border-emerald-400 rounded-md p-1 bg-emerald-950/40 text-[10px] font-mono text-emerald-300 font-semibold shadow-xs">
              Sedan [96%] • 48 km/h
            </div>

            {collisionActive && (
              <div className="absolute inset-x-3 top-3 p-2.5 rounded-xl bg-rose-600/95 text-white flex items-center justify-between shadow-lg text-xs font-medium animate-pulse">
                <span>⚠️ Collision Anomaly Confirmed by 3D-CNN</span>
                <span className="px-2 py-0.5 rounded bg-white text-rose-900 text-[10px] font-bold">
                  Alert Sent &lt;120ms
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => {
                sound.playClick();
                setCollisionActive(!collisionActive);
              }}
              className={`flex-1 py-2 px-3 rounded-xl font-medium text-xs transition-colors ${
                collisionActive
                  ? 'bg-slate-200 text-slate-800'
                  : 'bg-rose-600 hover:bg-rose-500 text-white shadow-sm'
              }`}
            >
              {collisionActive ? 'Reset Feed' : 'Simulate Traffic Collision Event'}
            </button>
          </div>
        </div>
      )
    },
    {
      id: 'neurosense',
      number: '03',
      title: 'NeuroSense AI',
      tagline: 'Dual-Modality Mental Health Detection System',
      category: 'Affective Computing & Explainable AI',
      tech: ['FastAPI', 'Tailwind CSS', 'scikit-learn', 'OpenAI Whisper', 'LIME', 'SHAP'],
      description: 'Analyzes user text, voice recordings, or both simultaneously to assess psychological states and screen for stress, anxiety, depression, emotional distress, or baseline calm. Features dual-modality voice and narrative stress analysis with LIME and SHAP for explainable feature attributions, and an edge-AI CBT assistant for real-time psychological reframing.',
      highlights: [
        'Analyzes user text, voice recordings, or both simultaneously to assess psychological states and screen for stress, anxiety, depression, emotional distress, or baseline calm.',
        'Developed a FastAPI and Tailwind CSS web app for dual-modality voice and narrative stress analysis.',
        'Engineered a rank-based ML ensemble with LIME and SHAP for explainable feature attributions.',
        'Integrated an edge-AI CBT assistant for secure, real-time psychological reframing and clinical evaluations.'
      ],
      metrics: [
        { label: 'Modality', value: 'Voice + Text' },
        { label: 'Explainability', value: 'SHAP / LIME' },
        { label: 'Latency', value: '~380ms' },
        { label: 'Edge CBT', value: 'Integrated' },
      ],
      github: 'https://github.com/gowreeshmg/NeuroSense-AI',
      renderUI: () => (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 text-slate-800 shadow-inner space-y-3.5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-purple-600" />
              <span className="font-semibold text-slate-900 text-xs sm:text-sm">
                NeuroSense Voice Prosody Analyzer
              </span>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 font-medium">
              Whisper + SHAP
            </span>
          </div>

          {/* Voice sample selector */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'stressed', label: 'Stress State' },
              { id: 'anxious', label: 'Anxiety Spike' },
              { id: 'calm', label: 'Calm Baseline' },
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => {
                  sound.playClick();
                  setNeuroSample(v.id as any);
                }}
                className={`py-1.5 px-2 rounded-xl text-xs font-medium border text-center transition-colors ${
                  neuroSample === v.id
                    ? 'bg-white border-purple-500 text-purple-700 shadow-xs'
                    : 'bg-white/60 border-slate-200 text-slate-600 hover:bg-white'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          {/* Metrics bar */}
          <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-600">Assessed Psychological State:</span>
              <span className="text-purple-700">
                {neuroSample === 'stressed' ? 'Acute Cognitive Stress' : neuroSample === 'anxious' ? 'Elevated Somatic Anxiety' : 'Healthy Baseline Calm'}
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Acoustic Pitch Jitter</span>
                <span className="font-medium text-slate-800">{neuroSample === 'stressed' ? '+0.48 (High)' : '+0.12 (Normal)'}</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-600 rounded-full transition-all duration-300"
                  style={{ width: neuroSample === 'stressed' ? '78%' : neuroSample === 'anxious' ? '65%' : '18%' }}
                />
              </div>
            </div>
            <div className="p-2 rounded-lg bg-purple-50/70 border border-purple-100 text-[11px] text-purple-900 leading-relaxed">
              <strong>Edge-AI CBT Reframing:</strong> {neuroSample === 'stressed' ? 'Speech cadence tension detected. Suggested: 4-7-8 breathing pacing.' : 'Optimal emotional state.'}
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-3">
          <span>Featured Projects</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight mb-4">
          UI Design & AI Systems Showcase
        </h2>
        <p className="text-slate-600 text-base leading-relaxed">
          Scroll down to watch project tabs smoothly stack and reveal their live UI designs, technical specifications, and model architectures.
        </p>
      </div>

      {/* Sticky Stacking Cards Container */}
      <div className="space-y-12">
        {projects.map((proj, idx) => (
          <div
            key={proj.id}
            style={{
              top: `${90 + idx * 24}px`,
            }}
            className="sticky minimal-card rounded-3xl p-6 sm:p-9 bg-white shadow-xl shadow-slate-200/40 transition-all duration-300"
          >
            {/* Project Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-xs font-bold text-slate-500 uppercase px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">
                    TAB {proj.number} // {proj.category}
                  </span>
                </div>
                <h3 className="font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
                  {proj.title}
                </h3>
                <p className="text-sm text-slate-500 font-medium mt-0.5">
                  {proj.tagline}
                </p>
              </div>

              {/* Action Link */}
              <div className="flex items-center gap-2">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs flex items-center gap-1.5 transition-all shadow-xs"
                >
                  <Github className="w-3.5 h-3.5" />
                  Code on GitHub
                </a>
                {proj.demo && (
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-medium text-xs flex items-center gap-1.5 transition-all shadow-xs"
                  >
                    Hugging Face <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Split Content: Details Left, UI Design Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Bullet highlights & specs */}
              <div className="lg:col-span-6 space-y-4 text-left">
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {proj.description}
                </p>

                {/* Highlights from Resume */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Key Engineering Contributions:
                  </div>
                  {proj.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Metric Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {proj.metrics.map(m => (
                    <div key={m.label} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="font-bold text-slate-900 text-sm font-mono">{m.value}</div>
                      <div className="text-[10px] text-slate-500 font-medium">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.tech.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-mono text-[11px] font-medium border border-slate-200/60">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Clean UI Mockup Preview */}
              <div className="lg:col-span-6">
                {proj.renderUI()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
