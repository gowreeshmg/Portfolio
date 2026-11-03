import React, { useState, useEffect, useRef } from 'react';
import { Eye, ShieldAlert, BrainCircuit, Play, CheckCircle2, RefreshCw, Cpu, Activity, AlertTriangle } from 'lucide-react';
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
  const [retinaResult, setRetinaResult] = useState<{ condition: string; confidence: number; risk: string } | null>({
    condition: 'Diabetic Retinopathy (Moderate NPDR)',
    confidence: 96.4,
    risk: 'Elevated'
  });

  // CrashVision State
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [collisionTriggered, setCollisionTriggered] = useState(false);
  const [trackedCars, setTrackedCars] = useState([
    { id: 'V-101', x: 25, y: 35, speed: 58, type: 'Car', conf: 97 },
    { id: 'V-102', x: 65, y: 55, speed: 42, type: 'Truck', conf: 94 },
    { id: 'V-103', x: 45, y: 75, speed: 64, type: 'Sedan', conf: 98 },
  ]);
  const [fps, setFps] = useState(48);

  // NeuroSense State
  const [selectedVoiceSample, setSelectedVoiceSample] = useState<'stressed' | 'calm' | 'anxious'>('stressed');
  const [isAnalyzingAudio, setIsAnalyzingAudio] = useState(false);
  const [neuroResult, setNeuroResult] = useState({
    state: 'Acute Stress & Mild Exhaustion',
    stressIndex: 78,
    acousticPitchVar: '+0.42 (High jitter)',
    narrativeValence: '-0.38 (Negative bias)',
    cbtReframing: 'Cognitive load detected in speech rhythm. Suggested grounding: 4-7-8 pacing reframing.'
  });

  const waveformCanvasRef = useRef<HTMLCanvasElement>(null);

  // Run Retina Scan
  const triggerRetinaScan = () => {
    sound.playClick();
    setIsScanningRetina(true);
    setRetinaResult(null);

    setTimeout(() => {
      setIsScanningRetina(false);
      sound.playSuccess();
      if (retinaSample === 'sample1') {
        setRetinaResult({ condition: 'Diabetic Retinopathy (Moderate)', confidence: 96.4, risk: 'Elevated' });
      } else if (retinaSample === 'sample2') {
        setRetinaResult({ condition: 'Glaucoma Cup-to-Disc Enlargement', confidence: 93.8, risk: 'High Concern' });
      } else {
        setRetinaResult({ condition: 'Normal Healthy Macula & Vessels', confidence: 99.1, risk: 'Optimal' });
      }
    }, 1200);
  };

  // Animate CrashVision Vehicles & FPS
  useEffect(() => {
    if (projectType !== 'crashvision' || !isMonitoring) return;

    const interval = setInterval(() => {
      setFps(Math.floor(46 + Math.random() * 5));
      setTrackedCars(prev =>
        prev.map(car => ({
          ...car,
          x: (car.x + (car.speed / 20) + (collisionTriggered ? 0 : 0.5)) % 90,
          speed: collisionTriggered && car.id === 'V-101' ? 0 : Math.max(30, car.speed + (Math.random() * 4 - 2))
        }))
      );
    }, 150);

    return () => clearInterval(interval);
  }, [projectType, isMonitoring, collisionTriggered]);

  // CrashVision collision trigger
  const triggerSimulatedAccident = () => {
    sound.playClick();
    setCollisionTriggered(true);
    setTimeout(() => {
      sound.playSuccess();
    }, 400);
  };

  const resetCrashVision = () => {
    sound.playClick();
    setCollisionTriggered(false);
  };

  // NeuroSense Audio Waveform Animation
  useEffect(() => {
    if (projectType !== 'neurosense') return;
    const canvas = waveformCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      phase += 0.08;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const mid = height / 2;

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#00f0ff';
      ctx.beginPath();

      const frequency = selectedVoiceSample === 'stressed' ? 0.08 : selectedVoiceSample === 'anxious' ? 0.12 : 0.04;
      const amplitude = isAnalyzingAudio ? 28 : (selectedVoiceSample === 'calm' ? 12 : 22);

      for (let x = 0; x < width; x++) {
        const y = mid + Math.sin(x * frequency + phase) * amplitude * Math.sin(x * 0.02);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Second harmonic wave (Magenta)
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#a855f7';
      ctx.beginPath();
      for (let x = 0; x < width; x++) {
        const y = mid + Math.cos(x * (frequency * 1.5) - phase) * (amplitude * 0.7);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [projectType, selectedVoiceSample, isAnalyzingAudio]);

  const runNeuroAnalysis = (type: 'stressed' | 'calm' | 'anxious') => {
    sound.playClick();
    setSelectedVoiceSample(type);
    setIsAnalyzingAudio(true);

    setTimeout(() => {
      setIsAnalyzingAudio(false);
      sound.playSuccess();
      if (type === 'stressed') {
        setNeuroResult({
          state: 'Acute Stress & Mental Fatigue',
          stressIndex: 82,
          acousticPitchVar: '+0.48 (Voice pitch instability)',
          narrativeValence: '-0.42 (High rumination score)',
          cbtReframing: 'Cognitive distortion detected (Catastrophizing). Recommended intervention: Decatastrophizing thought record.'
        });
      } else if (type === 'anxious') {
        setNeuroResult({
          state: 'Somatic Anxiety Elevation',
          stressIndex: 71,
          acousticPitchVar: '+0.36 (Elevated speech cadence)',
          narrativeValence: '-0.29 (Anticipatory worry keywords)',
          cbtReframing: 'Elevated somatic arousal. Recommended: 5-4-3-2-1 sensory grounding technique.'
        });
      } else {
        setNeuroResult({
          state: 'Euthymic (Calm / Balanced Baseline)',
          stressIndex: 18,
          acousticPitchVar: 'Normal prosody & harmonic ratio',
          narrativeValence: '+0.54 (Constructive valence)',
          cbtReframing: 'Optimal cognitive homeostasis. No acute intervention required.'
        });
      }
    }, 900);
  };

  // 1. RetinaScan Simulator View
  if (projectType === 'retinascan') {
    return (
      <div className="bg-slate-900/90 border border-cyan-500/30 rounded-xl p-4 sm:p-5 backdrop-blur-md text-xs sm:text-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="font-display font-semibold text-white tracking-wide text-sm flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-cyan-400" />
              RetinaScan AI Optical Inference Simulator
            </h4>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
            PyTorch + TF Ensemble
          </span>
        </div>

        {/* Optical Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Virtual Optical Viewport */}
          <div className="md:col-span-6 relative aspect-square max-h-56 mx-auto w-full max-w-[260px] rounded-lg border border-cyan-500/40 bg-black overflow-hidden flex items-center justify-center group shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            {/* Background fundus representation */}
            <div
              className={`w-44 h-44 rounded-full transition-all duration-500 relative flex items-center justify-center ${
                retinaSample === 'sample1'
                  ? 'bg-gradient-to-tr from-amber-900 via-rose-950 to-amber-700'
                  : retinaSample === 'sample2'
                  ? 'bg-gradient-to-tr from-emerald-950 via-teal-900 to-amber-950'
                  : 'bg-gradient-to-tr from-rose-900 via-amber-800 to-orange-950'
              } ${claheEnabled ? 'contrast-125 saturate-150' : 'contrast-90'}`}
            >
              {/* Simulated Optic Disc */}
              <div className="w-10 h-10 rounded-full bg-amber-200/90 absolute left-6 border border-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.6)]" />

              {/* Retinal Blood Vessels SVG */}
              <svg className="w-full h-full absolute inset-0 opacity-70" viewBox="0 0 100 100">
                <path d="M 30,50 Q 50,30 85,25 M 30,50 Q 60,60 80,75 M 30,50 Q 55,45 75,45 M 30,50 Q 40,75 55,85" stroke="#ef4444" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 30,50 Q 45,20 65,15 M 50,30 Q 70,15 80,10" stroke="#b91c1c" strokeWidth="1.5" fill="none" />
                {/* Lesions if sample 1 */}
                {retinaSample === 'sample1' && (
                  <>
                    <circle cx="65" cy="40" r="3" fill="#facc15" className="animate-ping" />
                    <circle cx="65" cy="40" r="2.5" fill="#facc15" />
                    <circle cx="55" cy="62" r="2" fill="#ef4444" />
                    <circle cx="72" cy="58" r="2.5" fill="#facc15" />
                  </>
                )}
              </svg>

              {/* Grad-CAM Heatmap Overlay */}
              {showGradCam && (
                <div className="absolute inset-0 rounded-full bg-gradient-radial from-red-600/70 via-yellow-400/50 to-transparent pointer-events-none mix-blend-color-dodge transition-opacity duration-300" />
              )}
            </div>

            {/* Scanning Laser Beam Effect */}
            {isScanningRetina && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00f0ff] animate-[scanline_1.2s_ease-in-out_infinite]" />
                <div className="absolute inset-0 bg-cyan-500/10 backdrop-blur-[1px]" />
              </div>
            )}

            {/* HUD Reticle */}
            <div className="absolute inset-2 border border-cyan-500/20 rounded pointer-events-none flex flex-col justify-between p-1">
              <div className="flex justify-between text-[10px] font-mono text-cyan-400/80">
                <span>[FOV: 45°]</span>
                <span>{claheEnabled ? 'CLAHE: ON' : 'CLAHE: OFF'}</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-cyan-400/80">
                <span>GRAD-CAM: {showGradCam ? 'ACTIVE' : 'OFF'}</span>
                <span>RES: 512x512</span>
              </div>
            </div>
          </div>

          {/* Controls & Inference Card */}
          <div className="md:col-span-6 space-y-3">
            <div>
              <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                Select Test Optical Fundus
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'sample1', label: 'Retinopathy' },
                  { id: 'sample2', label: 'Glaucoma' },
                  { id: 'sample3', label: 'Normal' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      sound.playClick();
                      setRetinaSample(s.id as any);
                    }}
                    className={`px-2 py-1.5 rounded text-xs font-mono text-center border transition-all ${
                      retinaSample === s.id
                        ? 'border-cyan-400 bg-cyan-950/70 text-cyan-200 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                        : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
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
                className={`flex-1 py-1.5 px-2 rounded font-mono text-xs border transition-all ${
                  showGradCam
                    ? 'border-amber-400 bg-amber-950/40 text-amber-300'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400'
                }`}
              >
                {showGradCam ? 'Hide Heatmap' : 'Overlay Grad-CAM'}
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  setClaheEnabled(!claheEnabled);
                }}
                className={`flex-1 py-1.5 px-2 rounded font-mono text-xs border transition-all ${
                  claheEnabled
                    ? 'border-cyan-400/80 bg-cyan-950/40 text-cyan-300'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400'
                }`}
              >
                CLAHE Filters
              </button>
            </div>

            <button
              onClick={triggerRetinaScan}
              disabled={isScanningRetina}
              className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold font-mono text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {isScanningRetina ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Running Ensemble Inference...
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-black" />
                  Run Optical Analysis
                </>
              )}
            </button>

            {/* Inference Outcome */}
            {retinaResult && (
              <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 space-y-1 text-xs">
                <div className="flex items-center justify-between text-cyan-300 font-mono font-medium">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Diagnosis:
                  </span>
                  <span className="text-white font-bold">{retinaResult.condition}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
                  <span>Ensemble Confidence:</span>
                  <span className="text-cyan-400 font-bold">{retinaResult.confidence}%</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. CrashVision AI Simulator View
  if (projectType === 'crashvision') {
    return (
      <div className="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-4 sm:p-5 backdrop-blur-md text-xs sm:text-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${collisionTriggered ? 'bg-red-500 animate-ping' : 'bg-emerald-400 animate-pulse'}`} />
            <h4 className="font-display font-semibold text-white tracking-wide text-sm flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
              CrashVision Edge Video Telemetry HUD
            </h4>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
              FPS: {fps}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
              Latency: 18ms
            </span>
          </div>
        </div>

        {/* Video Canvas Emulation */}
        <div className="relative h-56 rounded-lg bg-slate-950 border border-emerald-500/30 overflow-hidden mb-3">
          {/* Road Asphalt Graphics */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black">
            {/* Lane dividers */}
            <div className="absolute inset-y-0 left-1/3 w-0.5 border-r border-dashed border-emerald-500/20" />
            <div className="absolute inset-y-0 left-2/3 w-0.5 border-r border-dashed border-emerald-500/20" />
          </div>

          {/* Vehicles with YOLO Bounding Boxes */}
          {trackedCars.map((car) => (
            <div
              key={car.id}
              className="absolute transition-all duration-150 flex flex-col items-center"
              style={{ left: `${car.x}%`, top: `${car.y}%` }}
            >
              <div
                className={`border-2 rounded px-2 py-1 backdrop-blur-xs flex flex-col items-center shadow-lg transition-colors ${
                  collisionTriggered && car.id === 'V-101'
                    ? 'border-red-500 bg-red-950/60 shadow-[0_0_20px_rgba(239,68,68,0.8)] animate-bounce'
                    : 'border-emerald-400 bg-emerald-950/30 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                }`}
              >
                <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-300 font-bold whitespace-nowrap">
                  <span>{car.type}</span>
                  <span className="text-white">[{car.conf}%]</span>
                </div>
                <div className="text-[9px] font-mono text-slate-300">
                  {car.speed} km/h
                </div>
              </div>
            </div>
          ))}

          {/* Anomaly Warning Banner */}
          {collisionTriggered && (
            <div className="absolute inset-x-0 top-3 mx-4 p-2.5 rounded bg-red-900/90 border border-red-500 text-red-100 flex items-center justify-between gap-2 shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-300 shrink-0" />
                <div>
                  <div className="font-mono font-bold text-xs uppercase tracking-wide">
                    TEMPORAL COLLISION EVENT IDENTIFIED
                  </div>
                  <div className="text-[10px] font-mono text-red-200">
                    3D-CNN Spatio-Temporal Anomaly Index: 0.984 | Sub-second alert queued
                  </div>
                </div>
              </div>
              <span className="font-mono text-[10px] px-2 py-1 bg-red-950 rounded text-red-300 border border-red-400">
                EMERGENCY DISPATCHED
              </span>
            </div>
          )}

          {/* Live Watermark / Camera Feed HUD */}
          <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[10px] font-mono text-slate-400 pointer-events-none">
            <span className="flex items-center gap-1 text-emerald-400">
              <Activity className="w-3 h-3" /> CAM-04 // THRISSUR HIGHWAY
            </span>
            <span>MODEL: YOLOv8x-SPD + 3D-CNN</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {!collisionTriggered ? (
            <button
              onClick={triggerSimulatedAccident}
              className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-mono font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 active:scale-95 transition-all"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Simulate Temporal Collision Event
            </button>
          ) : (
            <button
              onClick={resetCrashVision}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-mono font-semibold text-xs flex items-center justify-center gap-2 border border-emerald-500/40 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Surveillance Stream
            </button>
          )}

          <button
            onClick={() => {
              sound.playClick();
              setIsMonitoring(!isMonitoring);
            }}
            className="py-2 px-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 font-mono text-xs transition-all"
          >
            {isMonitoring ? 'Pause Feed' : 'Resume Feed'}
          </button>
        </div>
      </div>
    );
  }

  // 3. NeuroSense AI Simulator View
  return (
    <div className="bg-slate-900/90 border border-purple-500/30 rounded-xl p-4 sm:p-5 backdrop-blur-md text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/20 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
          <h4 className="font-display font-semibold text-white tracking-wide text-sm flex items-center gap-1.5">
            <BrainCircuit className="w-4 h-4 text-purple-400" />
            NeuroSense Multimodal Prosody & Text Analyzer
          </h4>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300">
          Whisper + LIME / SHAP
        </span>
      </div>

      {/* Acoustic Waveform & Prosody Canvas */}
      <div className="mb-4">
        <div className="flex justify-between items-center text-[11px] font-mono text-slate-400 mb-1.5">
          <span>Real-time Voice Prosody Acoustic Waveform</span>
          <span className="text-purple-300 font-bold">Dual-Stream Analysis</span>
        </div>
        <div className="h-20 w-full bg-slate-950 rounded-lg border border-purple-500/30 overflow-hidden relative flex items-center justify-center">
          <canvas
            ref={waveformCanvasRef}
            width={500}
            height={80}
            className="w-full h-full"
          />
          {isAnalyzingAudio && (
            <div className="absolute inset-0 bg-purple-900/20 backdrop-blur-xs flex items-center justify-center">
              <span className="text-xs font-mono text-purple-200 animate-pulse flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 animate-spin" />
                Extracting Whisper Phonemes & Spectral Centroids...
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Select Modality Stimulus */}
      <div className="mb-4">
        <div className="text-[11px] font-mono text-slate-400 mb-1.5">
          Select Clinical Voice & Narrative Sample:
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'stressed', label: 'Stress State', color: 'border-rose-500/60' },
            { id: 'anxious', label: 'Anxiety Spike', color: 'border-amber-500/60' },
            { id: 'calm', label: 'Calm Baseline', color: 'border-emerald-500/60' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => runNeuroAnalysis(item.id as any)}
              className={`py-1.5 px-2 rounded font-mono text-xs text-center border transition-all ${
                selectedVoiceSample === item.id
                  ? 'bg-purple-950/70 border-purple-400 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                  : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Analysis Output & SHAP Feature Attributions */}
      <div className="p-3 rounded-lg bg-purple-950/30 border border-purple-500/30 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-slate-300 text-xs">Evaluated State:</span>
          <span className="font-bold font-mono text-purple-300 text-xs">
            {neuroResult.state}
          </span>
        </div>

        {/* Stress Metric Bar */}
        <div>
          <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
            <span>Affective Stress Index</span>
            <span className="text-purple-300 font-bold">{neuroResult.stressIndex}/100</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 transition-all duration-500"
              style={{ width: `${neuroResult.stressIndex}%` }}
            />
          </div>
        </div>

        {/* Explainability Breakdown (SHAP / LIME) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-purple-500/20 text-[11px] font-mono">
          <div className="bg-slate-900/60 p-2 rounded border border-purple-500/20">
            <span className="text-slate-400 block text-[10px]">Acoustic SHAP Weight</span>
            <span className="text-purple-300">{neuroResult.acousticPitchVar}</span>
          </div>
          <div className="bg-slate-900/60 p-2 rounded border border-purple-500/20">
            <span className="text-slate-400 block text-[10px]">Narrative Sentiment</span>
            <span className="text-purple-300">{neuroResult.narrativeValence}</span>
          </div>
        </div>

        {/* CBT Reframing Prompt */}
        <div className="bg-purple-900/30 p-2.5 rounded border border-purple-400/30 text-[11px] text-purple-200 font-mono">
          <span className="text-purple-400 font-bold block mb-0.5">🧠 Edge-AI CBT Assistant:</span>
          {neuroResult.cbtReframing}
        </div>
      </div>
    </div>
  );
};
