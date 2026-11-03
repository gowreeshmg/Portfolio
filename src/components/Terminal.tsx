import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, X, Minimize2, Maximize2 } from 'lucide-react';
import { TERMINAL_COMMANDS } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface TerminalLine {
  id: string;
  type: 'command' | 'output' | 'system';
  text: string;
}

export const Terminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'system',
      text: 'GOWREESH-OS v2.4 (x86_64-apple-darwin) // Neural Shell Initialized',
    },
    {
      id: 'init-2',
      type: 'system',
      text: "Type 'help' to view available commands or click quick prompts below.",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    sound.playTerminalChirp();
    setHistory(prev => [...prev, trimmed]);
    setHistoryIdx(-1);

    const newLines: TerminalLine[] = [
      ...lines,
      { id: `cmd-${Date.now()}`, type: 'command', text: `$ ${cmdStr}` },
    ];

    if (trimmed === 'clear') {
      setLines([]);
      setInputVal('');
      return;
    }

    if (trimmed === 'matrix') {
      sound.playSuccess();
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        text: 'Initiating Quantum Neural Matrix Overclock...\n[OK] Shaders recompiled.\n[OK] Latency minimized.\n[OK] 3D Synapses synced.',
      });
    } else if (TERMINAL_COMMANDS[trimmed]) {
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        text: TERMINAL_COMMANDS[trimmed],
      });
    } else {
      newLines.push({
        id: `out-${Date.now()}`,
        type: 'output',
        text: `Command not recognized: '${trimmed}'. Type 'help' for a full list of available directives.`,
      });
    }

    setLines(newLines);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIdx + 1;
        if (nextIdx < history.length) {
          setHistoryIdx(nextIdx);
          setInputVal(history[history.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  const quickPrompts = ['help', 'whoami', 'skills', 'projects', 'hire', 'contact', 'clear'];

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-950/90 shadow-[0_0_35px_rgba(0,240,255,0.15)] backdrop-blur-xl overflow-hidden font-mono text-xs sm:text-sm">
      {/* Terminal Titlebar */}
      <div className="bg-slate-900/90 border-b border-cyan-500/20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 cursor-pointer" />
          <span className="ml-2 text-slate-400 font-mono text-xs flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            gowreesh@neural-core: ~ (zsh)
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-[10px] bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/30">
            AI_CLI_READY
          </span>
        </div>
      </div>

      {/* Output Console Log */}
      <div
        className="p-4 sm:p-6 max-h-[380px] min-h-[220px] overflow-y-auto space-y-2 select-text font-mono"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={`whitespace-pre-wrap leading-relaxed ${
              line.type === 'command'
                ? 'text-cyan-400 font-bold'
                : line.type === 'system'
                ? 'text-slate-400 italic'
                : 'text-slate-200'
            }`}
          >
            {line.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Interactive Command Prompt */}
      <div className="border-t border-cyan-500/20 bg-slate-900/50 p-3 sm:p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-emerald-400 font-bold font-mono">gowreesh$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' or click buttons below..."
            className="flex-1 bg-transparent border-none outline-hidden text-cyan-200 placeholder:text-slate-600 font-mono text-xs sm:text-sm"
          />
          <button
            onClick={() => handleCommand(inputVal)}
            className="p-1.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 transition-colors"
            title="Execute"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1">
            Prompt suggestions:
          </span>
          {quickPrompts.map((p) => (
            <button
              key={p}
              onClick={() => handleCommand(p)}
              onMouseEnter={() => sound.playHover()}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/80 hover:bg-cyan-950 hover:text-cyan-300 hover:border-cyan-500/50 text-slate-300 border border-slate-700 transition-all"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

