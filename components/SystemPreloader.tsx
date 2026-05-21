'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useAudioSynth } from '@/hooks/use-audio-synth';
import { Terminal, ShieldAlert } from 'lucide-react';

interface SystemPreloaderProps {
  onEnterOrbit: () => void;
}

interface DiagnosticLine {
  time: string;
  message: string;
}

export function SystemPreloader({ onEnterOrbit }: SystemPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('BOOTING ORBIS COGNITIVE SYSTEMS...');
  const [diagnosticLogs, setDiagnosticLogs] = useState<DiagnosticLine[]>([]);
  const { playHover, playSuccess, startDrone } = useAudioSynth();

  const logIndexRef = useRef(0);
  const hasTriggeredEnter = useRef(false);

  // Simulated timestamps for log realism
  const getTimestamp = () => {
    const elapsed = (performance.now() / 1000).toFixed(3);
    return `[+${elapsed}s]`;
  };

  // Preloader progress loop
  useEffect(() => {
    if (progress >= 100) {
      setStatusText('ALL SYSTEMS OPERATIONAL. READY FOR ENTRY.');
      return;
    }

    const timer = setTimeout(() => {
      // Create interesting variable loading speeds (pausing or speeding up)
      let increment = 1;
      if (progress < 20) increment = Math.floor(Math.random() * 4) + 2;
      else if (progress >= 20 && progress < 45) increment = Math.floor(Math.random() * 2) + 1; // slow down at core mounting
      else if (progress >= 45 && progress < 85) increment = Math.floor(Math.random() * 5) + 3; // speed up
      else increment = Math.floor(Math.random() * 2) + 1; // slow down near completion

      const nextProgress = Math.min(100, progress + increment);
      setProgress(nextProgress);

      // Trigger status logs corresponding to thresholds
      const diagnostics = [
        { pct: 5, msg: 'QUANTUM MATRIX CORE: MOUNTED' },
        { pct: 15, msg: 'ESTABLISHING HANDSHAKE WITH REMOTE ORBIT STATIONS...' },
        { pct: 28, msg: 'VIRTUAL SYNTH CONTROLLER REGISTERED [SUCCESS]' },
        { pct: 40, msg: 'OSCILLATOR 1 (SAWTOOTH) SET TO BASELINE 55.00 Hz' },
        { pct: 50, msg: 'OSCILLATOR 2 (TRIANGLE) DETUNED TO 55.40 Hz (CHORUS: ON)' },
        { pct: 62, msg: 'LFO ROUTING ESTABLISHED AT 0.12 Hz (FILTER CUTOFF SWEEP)' },
        { pct: 75, msg: 'SPACETIME WARP COORDINATES: SYNCED TO MOUSE WELL' },
        { pct: 85, msg: 'TELEMETRY HUD OVERLAY RENDERER BUFFERING...' },
        { pct: 95, msg: 'ESTABLISHING PERSPECTIVE VECTOR INTERLOCKS...' },
        { pct: 100, msg: 'SECURITY CERTIFICATE VERIFIED. LINK ESTABLISHED.' }
      ];

      // Add logs if progress passed the threshold
      const activeLog = diagnostics.find(d => progress >= d.pct && nextProgress >= d.pct);
      if (activeLog && logIndexRef.current < diagnostics.length) {
        setDiagnosticLogs(prev => [
          ...prev,
          { time: getTimestamp(), message: activeLog.msg }
        ]);
        logIndexRef.current++;
        // Play a very quick tick when a log registers
        playHover();
      }

      // Update descriptive progress text
      if (nextProgress < 20) setStatusText('BOOTING QUANTUM MATRIX CORE...');
      else if (nextProgress < 45) setStatusText('MOUNTING WEBAUDIO SYNTH REGISTERS...');
      else if (nextProgress < 70) setStatusText('WARPING SPACETIME PERSPECTIVE GRID...');
      else if (nextProgress < 90) setStatusText('CONNECTING CORE TERMINAL SHELL...');
      else setStatusText('STABILIZING HUD TELEMETRY STREAM...');

    }, Math.random() * 100 + 40);

    return () => clearTimeout(timer);
  }, [progress, playHover]);

  const handleEnterClick = () => {
    if (hasTriggeredEnter.current) return;
    hasTriggeredEnter.current = true;
    
    // Play chimes and activate ambient drone audio thread
    playSuccess();
    startDrone();
    
    // Fire page fade transition
    onEnterOrbit();
  };

  // SVG Radial circle constants
  const circleRadius = 54;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="fixed inset-0 w-full h-full bg-[#010828] z-50 flex flex-col items-center justify-center p-6 font-mono text-[10px] text-cream select-none uppercase">
      {/* Background cyber grid detail for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none z-0" />
      
      {/* Scanline CRT overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent bg-[size:100%_4px] pointer-events-none z-10 opacity-30" />

      {/* Main Preloader Content Box */}
      <div className="w-full max-w-[420px] flex flex-col items-center gap-8 relative z-20">
        
        {/* Animated Cyber HUD Radial Dial */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background tracking ring */}
            <circle
              cx="72"
              cy="72"
              r={circleRadius}
              className="stroke-cream/5"
              strokeWidth="2"
              fill="transparent"
            />
            {/* Primary animated loader ring */}
            <circle
              cx="72"
              cy="72"
              r={circleRadius}
              className="stroke-neon transition-all duration-100 ease-out"
              strokeWidth="2.5"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                filter: 'drop-shadow(0 0 4px rgba(111,255,0,0.4))'
              }}
            />
          </svg>

          {/* Internal text readouts */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
            <span className="text-2xl font-bold tracking-tighter text-neon font-sans">{progress}%</span>
            <span className="text-[7px] text-cream/40 tracking-widest">LOAD_RATIO</span>
          </div>

          {/* Floating ticks */}
          <div className="absolute inset-0 w-full h-full border border-dashed border-cream/15 rounded-full animate-spin" style={{ animationDuration: '40s' }} />
        </div>

        {/* Loading status details */}
        <div className="w-full text-center flex flex-col gap-1.5">
          <span className="font-bold tracking-widest text-[9px] text-neon">{statusText}</span>
          <div className="w-full h-1 bg-cream/10 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-neon transition-all duration-100 ease-out" 
              style={{ 
                width: `${progress}%`,
                boxShadow: '0 0 6px rgba(111,255,0,0.5)'
              }}
            />
          </div>
        </div>

        {/* Diagnostic logs console */}
        <div className="w-full h-[110px] bg-black/40 border border-cream/10 p-3 rounded-sm flex flex-col gap-1 overflow-y-auto text-cream/50 scrollbar-none">
          <div className="flex items-center gap-1.5 text-cream/30 border-b border-cream/5 pb-1 mb-1.5 font-bold text-[8px]">
            <Terminal className="w-3 h-3 text-neon" />
            <span>CORE_SHELL BOOT SEQUENCE LOGS</span>
          </div>
          {diagnosticLogs.length === 0 ? (
            <div className="text-cream/20 italic animate-pulse">Waiting for handshake...</div>
          ) : (
            diagnosticLogs.map((log, i) => (
              <div key={i} className="flex gap-2 leading-relaxed animate-fade-in">
                <span className="text-neon/70 shrink-0 font-bold">{log.time}</span>
                <span className="break-all font-mono">{log.message}</span>
              </div>
            ))
          )}
        </div>

        {/* Action Button Area (Fades in once loading finishes) */}
        <div className="h-10 w-full flex items-center justify-center mt-2">
          {progress >= 100 ? (
            <button
              onClick={handleEnterClick}
              onMouseEnter={playHover}
              className="w-full px-6 py-2.5 bg-transparent border-2 border-neon text-neon font-bold text-xs tracking-widest hover:bg-neon hover:text-[#010828] transition-all duration-300 rounded-sm cursor-pointer shadow-[0_0_15px_rgba(111,255,0,0.25)] hover:shadow-[0_0_25px_rgba(111,255,0,0.5)] select-none text-center"
              style={{ animation: 'pulse 1.8s infinite' }}
            >
              [ ENTER ORBIT ]
            </button>
          ) : (
            <div className="flex items-center gap-2 text-cream/30 tracking-widest text-[8px] animate-pulse">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>GRAVITY DRIVE PRE-LOCK ACTIVE</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
