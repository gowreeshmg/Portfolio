import React, { useState, useEffect, useRef } from 'react';
import { Eye, ShieldAlert, BrainCircuit, Play, CheckCircle2, RefreshCw, Activity, AlertTriangle, Layers, Sliders } from 'lucide-react';
import { sound } from '../../utils/audio';

interface Props {
  projectType: 'retinascan' | 'crashvision' | 'neurosense';
}

export const InteractiveProjectSim: React.FC<Props> = ({ projectType }) => {
  // RetinaScan State
  const [retinaSample, setRetinaSample] = useState<'sample1' | 'sample2' | 'sample3'>('sample1');
  const [isScanningRetina, setIsScanningRetina] = useState(false);
  const [showGradCam, setShowGradCam] = useState(false);
  const [claheEnabled, setClaheEnabled] = useState(true);
  const [retinaResult, setRetinaResult] = useState<{ condition: string; confidence: number; severity: string } | null>({
    condition: 'Diabetic Retinopathy (Moderate NPDR)',
    confidence: 96.4,
    severity: 'Elevated'
  });

  // CrashVision State
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [collisionTriggered, setCollisionTriggered] = useState(false);
  const [trackedCars, setTrackedCars] = useState([
    { id: 'V-101', x: 22, y: 35, speed: 56, type: 'Car', conf: 98 },
    { id: 'V-102', x: 68, y: 55, speed: 44, type: 'Van', conf: 95 },
    { id: 'V-103', x: 45, y: 72, speed: 62, type: 'Sedan', conf: 97 },
  ]);
  const [fps, setFps] = useState(48);

  // NeuroSense State
  const [selectedVoiceSample, setSelectedVoiceSample] = useState<'stressed' | 'calm' | 'anxious'>('stressed');
  const [isAnalyzingAudio, setIsAnalyzingAudio] = useState(false);
  const [neuroResult, setNeuroResult] = useState({
    state: 'Acute Stress Elevation',
    stressIndex: 78,
    acousticPitchVar: '+0.42 (High voice jitter)',
    narrativeValence: '-0.38 (Negative bias)',
    cbtGuidance: 'Cognitive load detected in speech cadence. Suggested intervention: 4-7-8 breathing pacing.'
  });

  const waveformCanvasRef = useRef<HTMLCanvasElement>(null);

  // Retina Scan Handler
  const triggerRetinaScan = () => {
    sound.playClick();
    setIsScanningRetina(true);
    setRetinaResult(null);

    setTimeout(() => {
      setIsScanningRetina(false);
      sound.playSuccess();
      if (retinaSample === 'sample1') {
        setRetinaResult({ condition: 'Diabetic Retinopathy (Moderate)', confidence: 96.4, severity: 'Stage 2 NPDR' });
      } else if (retinaSample === 'sample2') {
        setRetinaResult({ condition: 'Glaucoma Cup-to-Disc Enlargement', confidence: 93.8, severity: 'Suspect Cup Ratio' });
      } else {
        setRetinaResult({ condition: 'Normal Retinal Macula & Vessels', confidence: 99.1, severity: 'Healthy / Normal' });
      }
    }, 1100);
  };

  // CrashVision Loop
  useEffect(() => {
    if (projectType !== 'crashvision' || !isMonitoring) return;

    const interval = setInterval(() => {
      setFps(Math.floor(46 + Math.random() * 5));
      setTrackedCars(prev =>
        prev.map(car => ({
          ...car,
          x: (car.x + (car.speed / 24) + (collisionTriggered ? 0 : 0.4)) % 88,
          speed: collisionTriggered && car.id === 'V-101' ? 0 : Math.max(30, car.speed + (Math.random() * 4 - 2))
        }))
      );
    }, 150);

    return () => clearInterval(interval);
  }, [projectType, isMonitoring, collisionTriggered]);

  const triggerCollision = () => {
    sound.playClick();
    setCollisionTriggered(true);
    setTimeout(() => sound.playSuccess(), 300);
  };

  const resetCrashVision = () => {
    sound.playClick();
    setCollisionTriggered(false);
  };

  // NeuroSense Waveform Animation
  useEffect(() => {
    if (projectType !== 'neurosense') return;
    const canvas = waveformCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      phase += 0.06;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const mid = height / 2;

      ctx.lineWidth = 2;
      ctx.strokeStyle = '#60a5fa'; // Soft blue
      ctx.beginPath();

      const frequency = selectedVoiceSample === 'stressed' ? 0.08 : selectedVoiceSample === 'anxious' ? 0.12 : 0.04;
      const amplitude = isAnalyzingAudio ? 25 : (selectedVoiceSample === 'calm' ? 12 : 20);

      for (let x = 0; x < width; x++) {
        const y = mid + Math.sin(x * frequency + phase) * amplitude * Math.sin(x * 0.02);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Subtle violet second harmonic
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#c084fc';
      ctx.beginPath();
      for (let x = 0; x < width; x++) {
        const y = mid + Math.cos(x * (frequency * 1.4) - phase) * (amplitude * 0.6);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [projectType, selectedVoiceSample, isAnalyzingAudio]);

  const runNeuroSample = (type: 'stressed' | 'calm' | 'anxious') => {
    sound.playClick();
    setSelectedVoiceSample(type);
    setIsAnalyzingAudio(true);

    setTimeout(() => {
      setIsAnalyzingAudio(false);
      sound.playSuccess();
      if (type === 'stressed') {
        setNeuroResult({
          state: 'Acute Stress & Mild Fatigue',
          stressIndex: 78,
          acousticPitchVar: '+0.42 (Elevated voice jitter)',
          narrativeValence: '-0.38 (Negative bias)',
          cbtGuidance: 'Elevated cognitive tension detected in speech prosody. Recommended: Guided somatic relaxation.'
        });
      } else if (type === 'anxious') {
        setNeuroResult({
          state: 'Somatic Anxiety Elevation',
          stressIndex: 71,
          acousticPitchVar: '+0.36 (Cadence acceleration)',
          narrativeValence: '-0.29 (Anticipatory phrasing)',
          cbtGuidance: 'High speech rate detected. Recommended: 5-4-3-2-1 sensory grounding exercise.'
        });
      } else {
        setNeuroResult({
          state: 'Optimal / Balanced Baseline',
          stressIndex: 16,
          acousticPitchVar: 'Harmonic prosody ratio',
          narrativeValence: '+0.52 (Constructive outlook)',
          cbtGuidance: 'Speech metrics indicate relaxed emotional homeostasis. No intervention necessary.'
        });
      }
    }, 850);
  };

  // 1. RetinaScan View
  if (projectType === 'retinascan') {
    return (
      <div className="bg-[#0b0d15] border border-white/10 rounded-2xl p-5 shadow-xl text-xs sm:text-sm">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-brand-blue" />
            <span className="font-semibold text-white text-sm">
              RetinaScan AI — Clinical Optical Analysis
            </span>
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
            PyTorch + TF Ensemble
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Fundus Visualizer */}
          <div className="md:col-span-6 relative aspect-square max-h-56 mx-auto w-full max-w-[240px] rounded-2xl border border-white/15 bg-black overflow-hidden flex items-center justify-center shadow-inner">
            <div
              className={`w-44 h-44 rounded-full transition-all duration-500 relative flex items-center justify-center ${
                retinaSample === 'sample1'
                  ? 'bg-gradient-to-tr from-rose-950 via-amber-900 to-amber-700'
                  : retinaSample === 'sample2'
                  ? 'bg-gradient-to-tr from-teal-950 via-emerald-950 to-amber-900'
                  : 'bg-gradient-to-tr from-rose-900 via-amber-800 to-orange-950'
              } ${claheEnabled ? 'contrast-125 saturate-125' : 'contrast-95'}`}
            >
              {/* Simulated Optic Disc */}
              <div className="w-9 h-9 rounded-full bg-amber-200/90 absolute left-6 border border-amber-300 shadow-md" />

              {/* Vessel branches */}
              <svg className="w-full h-full absolute inset-0 opacity-70" viewBox="0 0 100 100">
                <path d="M 30,50 Q 50,30 85,25 M 30,50 Q 60,60 80,75 M 30,50 Q 55,45 75,45 M 30,50 Q 40,75 55,85" stroke="#ef4444" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                <path d="M 30,50 Q 45,20 65,15 M 50,30 Q 70,15 80,10" stroke="#991b1b" strokeWidth="1.2" fill="none" />
                {retinaSample === 'sample1' && (
                  <>
                    <circle cx="65" cy="40" r="2.5" fill="#facc15" />
                    <circle cx="55" cy="62" r="2" fill="#ef4444" />
                    <circle cx="72" cy="58" r="2" fill="#facc15" />
                  </>
                )}
              </svg>

              {/* Grad-CAM Heatmap */}
              {showGradCam && (
                <div className="absolute inset-0 rounded-full bg-gradient-radial from-rose-500/60 via-amber-400/40 to-transparent mix-blend-screen transition-opacity" />
              )}
            </div>

            {/* Scanline Animation */}
            {isScanningRetina && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-full h-0.5 bg-blue-400 shadow-[0_0_12px_#60a5fa] animate-[scanline_1.1s_linear_infinite]" />
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="md:col-span-6 space-y-3">
            <div>
              <span className="text-[11px] text-slate-400 block mb-1.5 font-medium">
                Select Optical Case:
              </span>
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
                    className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      retinaSample === s.id
                        ? 'border-brand-blue bg-blue-500/15 text-white'
                        : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  sound.playClick();
                  setShowGradCam(!showGradCam);
                }}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
                  showGradCam
                    ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                    : 'border-white/10 bg-white/5 text-slate-400'
                }`}
              >
                {showGradCam ? 'Hide Heatmap' : 'Grad-CAM Heatmap'}
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  setClaheEnabled(!claheEnabled);
                }}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
                  claheEnabled
                    ? 'border-blue-400 bg-blue-400/15 text-blue-200'
                    : 'border-white/10 bg-white/5 text-slate-400'
                }`}
              >
                CLAHE Enhancer
              </button>
            </div>

            <button
              onClick={triggerRetinaScan}
              disabled={isScanningRetina}
              className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
            >
              {isScanningRetina ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Running Ensemble Inference...
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  Analyze Fundus Image
                </>
              )}
            </button>

            {retinaResult && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Diagnosis:
                  </span>
                  <span className="font-semibold text-white">{retinaResult.condition}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Confidence Score:</span>
                  <span className="text-brand-blue font-semibold">{retinaResult.confidence}%</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. CrashVision View
  if (projectType === 'crashvision') {
    return (
      <div className="bg-[#0b0d15] border border-white/10 rounded-2xl p-5 shadow-xl text-xs sm:text-sm">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-white text-sm">
              CrashVision AI — Live Video Surveillance
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
              Live: {fps} FPS
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-slate-400">
              Latency: 18ms
            </span>
          </div>
        </div>

        {/* Video Canvas Simulation */}
        <div className="relative h-56 rounded-xl bg-[#07090e] border border-white/10 overflow-hidden mb-4">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0e121c] to-[#07090e]">
            {/* Lane lines */}
            <div className="absolute inset-y-0 left-1/3 w-0.5 border-r border-dashed border-white/10" />
            <div className="absolute inset-y-0 left-2/3 w-0.5 border-r border-dashed border-white/10" />
          </div>

          {/* Tracked Vehicles */}
          {trackedCars.map((car) => (
            <div
              key={car.id}
              className="absolute transition-all duration-150 flex flex-col items-center"
              style={{ left: `${car.x}%`, top: `${car.y}%` }}
            >
              <div
                className={`border rounded-lg px-2.5 py-1 backdrop-blur-md flex flex-col items-center transition-all ${
                  collisionTriggered && car.id === 'V-101'
                    ? 'border-rose-500 bg-rose-500/20 shadow-lg shadow-rose-500/30'
                    : 'border-emerald-400/80 bg-emerald-950/40'
                }`}
              >
                <div className="text-[10px] font-medium text-white flex items-center gap-1">
                  <span>{car.type}</span>
                  <span className="text-emerald-400">[{car.conf}%]</span>
                </div>
                <div className="text-[9px] text-slate-300">
                  {car.speed} km/h
                </div>
              </div>
            </div>
          ))}

          {/* Anomaly Event Banner */}
          {collisionTriggered && (
            <div className="absolute inset-x-0 top-3 mx-4 p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-white flex items-center justify-between gap-3 shadow-xl backdrop-blur-md animate-fade-in">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <div>
                  <div className="font-semibold text-xs">
                    Collision Anomaly Detected by 3D-CNN
                  </div>
                  <div className="text-[10px] text-rose-300">
                    Confidence: 98.2% • Emergency alert sent within 120ms
                  </div>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-rose-900 text-rose-200 font-medium border border-rose-700">
                Alert Dispatched
              </span>
            </div>
          )}

          {/* Bottom Watermark */}
          <div className="absolute bottom-2.5 left-3 right-3 flex justify-between items-center text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" /> Feed: NH-544 Camera 04
            </span>
            <span>YOLOv8 + 3D-CNN Temporal Engine</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {!collisionTriggered ? (
            <button
              onClick={triggerCollision}
              className="flex-1 py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-rose-600/20"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Simulate Incident Anomaly
            </button>
          ) : (
            <button
              onClick={resetCrashVision}
              className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs flex items-center justify-center gap-2 border border-white/10 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Feed Stream
            </button>
          )}

          <button
            onClick={() => {
              sound.playClick();
              setIsMonitoring(!isMonitoring);
            }}
            className="py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition-all"
          >
            {isMonitoring ? 'Pause' : 'Resume'}
          </button>
        </div>
      </div>
    );
  }

  // 3. NeuroSense View
  return (
    <div className="bg-[#0b0d15] border border-white/10 rounded-2xl p-5 shadow-xl text-xs sm:text-sm">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-brand-purple" />
          <span className="font-semibold text-white text-sm">
            NeuroSense AI — Voice & Text Affective Analyzer
          </span>
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">
          Whisper + LIME / SHAP
        </span>
      </div>

      {/* Acoustic Waveform */}
      <div className="mb-4">
        <div className="flex justify-between items-center text-[11px] text-slate-400 mb-1.5 font-medium">
          <span>Real-time Voice Prosody Waveform</span>
          <span className="text-purple-300">Dual-Modality Stream</span>
        </div>
        <div className="h-20 w-full bg-[#07090e] rounded-xl border border-white/10 overflow-hidden relative flex items-center justify-center">
          <canvas
            ref={waveformCanvasRef}
            width={500}
            height={80}
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Select Voice Sample */}
      <div className="mb-4">
        <div className="text-[11px] text-slate-400 mb-1.5 font-medium">
          Select Clinical Voice Sample:
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'stressed', label: 'Stress State' },
            { id: 'anxious', label: 'Anxiety Spike' },
            { id: 'calm', label: 'Calm Baseline' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => runNeuroSample(item.id as any)}
              className={`py-1.5 px-2 rounded-lg text-xs font-medium text-center border transition-all ${
                selectedVoiceSample === item.id
                  ? 'bg-purple-500/20 border-purple-400 text-white'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Output & Attribution */}
      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Classified State:</span>
          <span className="font-semibold text-purple-300">{neuroResult.state}</span>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-slate-400 mb-1">
            <span>Affective Stress Level</span>
            <span className="text-white font-medium">{neuroResult.stressIndex}/100</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 transition-all duration-500"
              style={{ width: `${neuroResult.stressIndex}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10 text-[11px]">
          <div className="bg-white/5 p-2 rounded-lg">
            <span className="text-slate-500 block text-[10px]">Acoustic SHAP Weight</span>
            <span className="text-slate-200">{neuroResult.acousticPitchVar}</span>
          </div>
          <div className="bg-white/5 p-2 rounded-lg">
            <span className="text-slate-500 block text-[10px]">Narrative Sentiment</span>
            <span className="text-slate-200">{neuroResult.narrativeValence}</span>
          </div>
        </div>

        <div className="bg-purple-950/40 p-2.5 rounded-lg border border-purple-500/20 text-xs text-purple-200">
          <strong className="text-purple-300 block mb-0.5">🧠 On-Device CBT Companion:</strong>
          {neuroResult.cbtGuidance}
        </div>
      </div>
    </div>
  );
};
