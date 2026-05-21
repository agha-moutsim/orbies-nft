'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAudioSynth } from '@/hooks/use-audio-synth';
import { Terminal, X, CornerDownLeft } from 'lucide-react';

interface LogEntry {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'info';
}

export function TerminalConsole() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    { text: 'ORBIS SYSTEMS v0.8.2 SHELL COGNITIVE TERMINAL', type: 'info' },
    { text: 'Type "help" for a list of available command protocols.', type: 'info' },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showMatrix, setShowMatrix] = useState(false);

  const { startDrone, stopDrone, playHover, playClick, playSuccess } = useAudioSynth();

  const terminalRef = useRef<HTMLDivElement | null>(null);
  const logEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Toggle terminal via global Tilde key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) {
            playSuccess();
          } else {
            playClick();
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playSuccess, playClick]);

  // Focus input when terminal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Small timeout to allow transition to complete
      setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
    }
  }, [isOpen]);

  // Auto scroll to bottom of terminal logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Dynamic Theme Controller (manipulates CSS variables on document body)
  const applyTheme = (themeName: string) => {
    const body = document.body;
    if (!body) return false;

    if (themeName === 'void') {
      body.style.setProperty('--color-neon', '#6FFF00'); // Green
      body.style.backgroundColor = '#010828';
      body.style.color = '#EFF4FF';
      return true;
    } else if (themeName === 'nebula') {
      body.style.setProperty('--color-neon', '#d946ef'); // Pink/Fuchsia
      body.style.backgroundColor = '#120224';
      body.style.color = '#fae8ff';
      return true;
    } else if (themeName === 'solar') {
      body.style.setProperty('--color-neon', '#f59e0b'); // Amber/Orange
      body.style.backgroundColor = '#1c0d02';
      body.style.color = '#fffbeb';
      return true;
    }
    return false;
  };

  // Simulated scan sequence with delayed printouts
  const runSystemScan = async () => {
    const addLog = (text: string, type: 'info' | 'success') => {
      setLogs((prev) => [...prev, { text, type }]);
    };

    const steps = [
      { text: '>> INITIALIZING SPACE SCAN PROTOCOL...', delay: 0, type: 'info' },
      { text: '>> CONNECTING TO GRAVITY CONSTANT (G = 6.674e-11)...', delay: 400, type: 'info' },
      { text: '>> COUNTING DRIFTING SPACE OBJECTS...', delay: 900, type: 'info' },
      { text: '>> DETECTED: 120 ORBIT NODE STARS IN LOCAL SECTOR.', delay: 1400, type: 'success' },
      { text: '>> ANALYZING AUDIO ENGINE: LFO MODULATING LOWPASS FILTER CUTOFF...', delay: 1800, type: 'info' },
      { text: '>> DUAL SYNTH OSCILLATORS RUNNING AT detuned 55.0Hz / 55.4Hz.', delay: 2100, type: 'success' },
      { text: '>> RETRIEVING DOCUMENT LAYOUT STABILITY RATIO...', delay: 2500, type: 'info' },
      { text: '>> STATUS: 100% STEADY. SYSTEMS OPERATING AT OPTIMAL FRAME VELOCITIES.', delay: 2800, type: 'success' }
    ];

    for (const step of steps) {
      await new Promise((resolve) => setTimeout(resolve, step.delay));
      addLog(step.text, step.type as any);
    }
  };

  // Command parser
  const executeCommand = async (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    // Log the input command
    setLogs((prev) => [...prev, { text: `guest@orbis:~$ ${cmd}`, type: 'input' }]);

    // Add command to history
    setCommandHistory((prev) => {
      const filtered = prev.filter((h) => h !== cmd);
      return [cmd, ...filtered];
    });
    setHistoryIndex(-1);

    const parts = cmd.toLowerCase().split(' ');
    const mainCommand = parts[0];
    const args = parts.slice(1);

    playClick();

    switch (mainCommand) {
      case 'help':
        setLogs((prev) => [
          ...prev,
          { text: 'AVAILABLE COMMAND CODES:', type: 'info' },
          { text: '  help                        - DISPLAY PROTOCOL OPTIONS', type: 'info' },
          { text: '  scan                        - TRIGGER SYSTEMS HARWARE DIAGNOSTICS', type: 'info' },
          { text: '  theme [void/nebula/solar]   - OVERRIDE BASE INTERFACE SCHEMATIC', type: 'info' },
          { text: '  music [play/stop]           - TOGGLE AMBIENT DRONE SYNTHESIZER', type: 'info' },
          { text: '  matrix                      - TOGGLE GREEN CODE STREAM BACKGROUND', type: 'info' },
          { text: '  clear                       - WIPE SHIELD CONSOLE LOGS', type: 'info' },
        ]);
        break;

      case 'clear':
        setLogs([]);
        break;

      case 'scan':
        await runSystemScan();
        break;

      case 'theme':
        if (!args[0]) {
          setLogs((prev) => [...prev, { text: 'ERROR: THEME PROTOCOL REQUIRES ARGUMENT [void/nebula/solar].', type: 'error' }]);
        } else {
          const success = applyTheme(args[0]);
          if (success) {
            setLogs((prev) => [...prev, { text: `THEME ENVELOPE MODIFIED TO [${args[0].toUpperCase()}].`, type: 'success' }]);
            playSuccess();
          } else {
            setLogs((prev) => [...prev, { text: `ERROR: SYSTEM THEME [${args[0]}] NOT REGISTERED.`, type: 'error' }]);
          }
        }
        break;

      case 'music':
        if (args[0] === 'play' || args[0] === 'start') {
          startDrone();
          setLogs((prev) => [...prev, { text: 'AMBIENT LFO DRONE ACTIVATED AT 55HZ.', type: 'success' }]);
          playSuccess();
        } else if (args[0] === 'stop' || args[0] === 'mute') {
          stopDrone();
          setLogs((prev) => [...prev, { text: 'AMBIENT DRONE SILENCED.', type: 'info' }]);
        } else {
          setLogs((prev) => [...prev, { text: 'ERROR: INVALID MUSIC PROTOCOL. USE "music play" OR "music stop".', type: 'error' }]);
        }
        break;

      case 'matrix':
        setShowMatrix((prev) => {
          const state = !prev;
          setLogs((prevLogs) => [
            ...prevLogs,
            { text: `MATRIX DIGITAL RAIN OVERLAY ${state ? 'ENABLED' : 'DISABLED'}.`, type: 'info' }
          ]);
          return state;
        });
        break;

      default:
        setLogs((prev) => [...prev, { text: `COMMAND PROTOCOL NOT FOUND: "${cmd}". TYPE "help" FOR DETAILS.`, type: 'error' }]);
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal) return;
    executeCommand(inputVal);
    setInputVal('');
  };

  // Keyboard navigation for command history
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      
      const nextIndex = historyIndex + 1;
      if (nextIndex < commandHistory.length) {
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = historyIndex - 1;
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  // Matrix Code Rain animation loop
  useEffect(() => {
    if (!showMatrix || !isOpen) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight * 0.5); // align with console height

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight * 0.5;
    };
    window.addEventListener('resize', handleResize);

    const fontSize = 14;
    const columns = Math.floor(width / fontSize);
    const rainDrops: number[] = Array(columns).fill(1);

    const charSequence = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@&%';

    let animId = 0;
    const draw = () => {
      // Draw semi-transparent background to create trail effect
      ctx.fillStyle = 'rgba(1, 8, 40, 0.08)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#6FFF00'; // Neon green
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        const char = charSequence[Math.floor(Math.random() * charSequence.length)];
        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;

        ctx.fillText(char, x, y);

        // Reset drop position at bottom randomly
        if (y > height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [showMatrix, isOpen]);

  return (
    <>
      {/* Floating Tactical Console Toggle Button */}
      <button
        onClick={() => {
          setIsOpen((prev) => !prev);
          playSuccess();
        }}
        onMouseEnter={playHover}
        className="fixed bottom-6 left-6 lg:left-[220px] pointer-events-auto z-40 px-3 py-1.5 border border-cream/20 bg-[#010828]/80 hover:bg-[#010828] hover:border-neon hover:text-neon rounded-sm text-[9px] font-mono tracking-wider flex items-center gap-1.5 shadow-lg select-none cursor-pointer"
      >
        <Terminal className="w-3.5 h-3.5" />
        <span>CONSOLE [~]</span>
      </button>

      {/* Terminal Slide-Down Panel */}
      <div
        ref={terminalRef}
        className={`fixed top-0 left-0 w-full h-[50vh] bg-[#010828]/95 border-b border-cream/20 z-50 overflow-hidden font-mono text-xs flex flex-col transition-all duration-300 ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        {/* Matrix Canvas Overlay */}
        {showMatrix && (
          <canvas
            ref={matrixCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0"
          />
        )}

        {/* Console Header Bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-cream/10 bg-[#010828] text-cream/70 select-none relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-neon animate-pulse" />
            <span className="text-[10px] font-semibold tracking-widest text-neon">CORE_SHELL_ACTIVE</span>
          </div>
          <div className="flex items-center gap-4 text-[9px]">
            <span>PRESS ~ OR TILDE TO DISCONNECT</span>
            <button
              onClick={() => {
                setIsOpen(false);
                playClick();
              }}
              onMouseEnter={playHover}
              className="text-cream/50 hover:text-red-400 p-0.5 rounded-sm transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Output Log Area */}
        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-1.5 relative z-10 bg-gradient-to-b from-[#010828]/10 to-[#010828]/70 select-text selection:bg-neon/30">
          {logs.map((log, index) => {
            let color = 'text-cream/80';
            if (log.type === 'input') color = 'text-cream font-bold';
            if (log.type === 'error') color = 'text-red-400';
            if (log.type === 'success') color = 'text-neon';
            if (log.type === 'info') color = 'text-blue-400/80';

            return (
              <div key={index} className={`whitespace-pre-wrap leading-relaxed ${color}`}>
                {log.text}
              </div>
            );
          })}
          <div ref={logEndRef} />
        </div>

        {/* Input prompt bar */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-cream/10 px-6 py-3 flex items-center gap-2 bg-[#010828]/95 relative z-10"
        >
          <span className="text-neon font-bold select-none">guest@orbis:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="INPUT PROTOCOL CODE OR HELP..."
            className="flex-1 bg-transparent border-none text-neon placeholder-cream/20 font-mono text-xs focus:outline-none focus:ring-0 uppercase caret-neon"
          />
          <button
            type="submit"
            onMouseEnter={playHover}
            className="text-cream/40 hover:text-neon p-1 transition-colors cursor-pointer"
            title="EXECUTE"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </>
  );
}
