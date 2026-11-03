import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft, Sparkles, ChevronUp, ChevronDown } from 'lucide-react';
import { sound } from '../utils/audio';
import { PERSONAL_INFO, FEATURED_PROJECTS } from '../data/portfolioData';

interface Line {
  id: string;
  type: 'cmd' | 'out' | 'sys';
  text: string;
}

export const RetroCLIDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [lines, setLines] = useState<Line[]>([
    {
      id: 'init-1',
      type: 'sys',
      text: 'GOWREESH-OS SPATIAL SUBSYSTEM v3.2.0 [x86_64-darwin]\nPhotogrammetric spatial trajectory linked. Type "help" for directives.',
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const toggleDrawer = () => {
    sound.playClick();
    setIsOpen(!isOpen);
  };

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    sound.playTerminalChirp();
    const newLines: Line[] = [
      ...lines,
      { id: `cmd-${Date.now()}`, type: 'cmd', text: `> ${cmd}` },
    ];

    switch (trimmed) {
      case 'help':
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `AVAILABLE DIRECTIVES:
  • bio          - Engineering summary & credentials
  • crashvision  - Spatio-temporal YOLOv8 + 3D-CNN architecture
  • retinascan   - DenseNet201 + CLAHE ophthalmology pipeline
  • ondotnext    - Sub-40ms PWA campus tracker with Next.js 14
  • irdos        - Kochi Metro Rail fleet dispatch optimization
  • contact      - Coordinates (email, phone, LinkedIn, GitHub)
  • clear        - Wipe terminal display buffer`,
        });
        break;

      case 'bio':
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `${PERSONAL_INFO.name}\n${PERSONAL_INFO.title}\n\n${PERSONAL_INFO.shortBio}\n\nAcademic: ${PERSONAL_INFO.education}`,
        });
        break;

      case 'crashvision':
        const cv = FEATURED_PROJECTS.find(p => p.id === 'crashvision');
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `[CRASHVISION AI]\n${cv?.subtitle}\n• Architecture: ${cv?.tagline}\n• Metrics: Alert <120ms | 45+ FPS edge stream | 92.6% mAP`,
        });
        break;

      case 'retinascan':
        const rs = FEATURED_PROJECTS.find(p => p.id === 'retinascan');
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `[RETINASCAN]\n${rs?.subtitle}\n• Pipeline: ${rs?.tagline}\n• Ensemble Accuracy: 94.8% | Grad-CAM saliency explainability`,
        });
        break;

      case 'ondotnext':
        const od = FEATURED_PROJECTS.find(p => p.id === 'ondotnext');
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `[ONDOTNEXT]\n${od?.subtitle}\n• Architecture: ${od?.tagline}\n• Metrics: <40ms WebSocket updates | 99.4% cache hit rate`,
        });
        break;

      case 'irdos':
        const ir = FEATURED_PROJECTS.find(p => p.id === 'irdos');
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `[IRDOS]\n${ir?.subtitle}\n• Optimization: ${ir?.tagline}\n• Metrics: 14% energy turnback reduction | <60ms dispatch`,
        });
        break;

      case 'contact':
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `UPLINK CHANNELS:
  • Email: ${PERSONAL_INFO.email}
  • Phone: ${PERSONAL_INFO.phoneDisplay}
  • LinkedIn: ${PERSONAL_INFO.linkedin}
  • GitHub: ${PERSONAL_INFO.github}`,
        });
        break;

      case 'clear':
        setLines([]);
        setInputVal('');
        return;

      default:
        newLines.push({
          id: `out-${Date.now()}`,
          type: 'out',
          text: `Directive not recognized: "${trimmed}". Type "help" for a list of valid commands.`,
        });
    }

    setLines(newLines);
    setInputVal('');
  };

  return (
    <>
      {/* Floating Toggle Pill (Bottom Right) */}
      <button
        onClick={toggleDrawer}
        className="fixed bottom-6 right-6 z-40 px-4 py-2.5 rounded-full bg-[#0a0d14]/90 hover:bg-[#121622] border border-white/15 text-white text-xs font-mono font-medium shadow-2xl backdrop-blur-xl flex items-center gap-2 group transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <TerminalIcon className="w-4 h-4 text-brand-blue group-hover:text-blue-400" />
        <span className="tracking-wide">CLI TERMINAL</span>
        {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
      </button>

      {/* Slide-Up CLI Drawer */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 max-w-3xl mx-auto px-4 pb-6 transition-all duration-500 ease-out transform ${
          isOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#090b12]/95 border border-white/15 rounded-3xl shadow-2xl backdrop-blur-2xl overflow-hidden font-mono text-xs text-slate-300">
          {/* Drawer Top Bar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-white/5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-bold tracking-wider text-[11px]">
                SPATIAL SHELL // GOWREESH-CLI
              </span>
            </div>
            <button
              onClick={toggleDrawer}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Console Buffer */}
          <div className="p-4 sm:p-5 max-h-72 min-h-[180px] overflow-y-auto space-y-2 select-text">
            {lines.map((l) => (
              <div
                key={l.id}
                className={`whitespace-pre-wrap leading-relaxed ${
                  l.type === 'cmd'
                    ? 'text-white font-semibold'
                    : l.type === 'sys'
                    ? 'text-slate-400'
                    : 'text-blue-300'
                }`}
              >
                {l.text}
              </div>
            ))}
            <div ref={scrollRef} />
          </div>

          {/* Interactive Input Bar */}
          <div className="p-3 bg-black/40 border-t border-white/10 flex items-center gap-2">
            <span className="text-emerald-400 font-bold">$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                sound.playTerminalChirp();
                if (e.key === 'Enter') executeCommand(inputVal);
              }}
              placeholder='Type "help", "crashvision", "retinascan", "bio"...'
              className="flex-1 bg-transparent border-none outline-hidden text-white font-mono text-xs placeholder:text-slate-600"
            />
            <button
              onClick={() => executeCommand(inputVal)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

