'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useAudioSynth } from '@/hooks/use-audio-synth';
import { Volume2, VolumeX, Eye, Crosshair, Cpu, Compass } from 'lucide-react';

interface InteractiveHudProps {
  currentMode: 'normal' | 'thermal' | 'wireframe';
  setMode: (mode: 'normal' | 'thermal' | 'wireframe') => void;
  gravityMode: 'attract' | 'repel';
  setGravityMode: (gMode: 'attract' | 'repel') => void;
}

export function InteractiveHud({
  currentMode,
  setMode,
  gravityMode,
  setGravityMode
}: InteractiveHudProps) {
  const { 
    isMuted, 
    volume, 
    toggleMute, 
    setVolume, 
    playHover, 
    playClick, 
    getAnalyserData 
  } = useAudioSynth();

  // Telemetry state variables
  const [fps, setFps] = useState(60);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0, pctX: 0, pctY: 0 });
  const miniVisualizerRef = useRef<HTMLCanvasElement | null>(null);

  // FPS calculations
  useEffect(() => {
    let lastTime = performance.now();
    let frames = 0;
    let animId = 0;

    const calculateFps = () => {
      frames++;
      const now = performance.now();
      if (now >= lastTime + 1000) {
        setFps(Math.round((frames * 1000) / (now - lastTime)));
        frames = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(calculateFps);
    };
    animId = requestAnimationFrame(calculateFps);

    return () => cancelAnimationFrame(animId);
  }, []);

  // Mouse telemetry (throttled to animation frame)
  useEffect(() => {
    let rafId = 0;
    const latest = { x: 0, y: 0, pctX: 0, pctY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      latest.x = e.clientX;
      latest.y = e.clientY;
      latest.pctX = Math.round((e.clientX / w) * 100);
      latest.pctY = Math.round((e.clientY / h) * 100);

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          setMouseCoords({ ...latest });
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll telemetry
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) {
        setScrollPercent(0);
        return;
      }
      const scrolled = (window.scrollY / scrollHeight) * 100;
      setScrollPercent(Math.round(scrolled));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Micro Canvas Audio Visualizer
  useEffect(() => {
    const canvas = miniVisualizerRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const data = getAnalyserData();
      
      if (data) {
        const barWidth = 3;
        const gap = 1;
        const totalBars = Math.floor(canvas.width / (barWidth + gap));
        
        ctx.fillStyle = currentMode === 'wireframe' ? '#6FFF00' : 'rgba(111, 255, 0, 0.75)';
        if (currentMode === 'thermal') ctx.fillStyle = '#F59E0B';

        for (let i = 0; i < totalBars; i++) {
          // Map audio frequencies to heights
          const dataIndex = Math.floor((i / totalBars) * (data.length / 2)); // focus lower half frequencies
          const value = data[dataIndex] || 0;
          const pct = value / 255;
          const barHeight = Math.max(2, pct * canvas.height);
          const x = i * (barWidth + gap);
          const y = canvas.height - barHeight;

          ctx.fillRect(x, y, barWidth, barHeight);
        }
      } else {
        // Draw idle simulation line
        ctx.strokeStyle = 'rgba(239, 244, 255, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);
        ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.stroke();
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [getAnalyserData, currentMode]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 select-none font-mono text-[10px] text-cream/70 uppercase">
      {/* Bottom Left Bracket HUD: Render Modes */}
      <div className="hidden lg:flex absolute bottom-6 left-6 pointer-events-auto p-4 border-l-2 border-b-2 border-cream/20 bg-[#010828]/70 backdrop-blur-md rounded-bl-sm flex-col gap-3 min-w-[200px] hover:border-neon/40 transition-colors duration-300">
        <div className="flex items-center gap-2 border-b border-cream/10 pb-1.5 mb-0.5">
          <Eye className="w-3 h-3 text-neon" />
          <span className="font-semibold text-cream tracking-wider text-[9px]">RENDERING SCHEMAS</span>
        </div>
        
        {/* Rendering toggles */}
        <div className="flex flex-col gap-1.5">
          {(['normal', 'thermal', 'wireframe'] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                playClick();
                setMode(m);
              }}
              onMouseEnter={playHover}
              className={`flex items-center justify-between px-2.5 py-1.5 border rounded-sm text-left transition-all text-[9px] ${
                currentMode === m
                  ? 'border-neon bg-neon/10 text-neon font-bold shadow-[0_0_6px_rgba(111,255,0,0.15)]'
                  : 'border-cream/10 hover:border-cream/30 hover:bg-cream/5 text-cream/60'
              }`}
            >
              <span>{m} MODE</span>
              <span className={`w-1.5 h-1.5 rounded-full ${currentMode === m ? 'bg-neon animate-pulse' : 'bg-cream/20'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Right Bracket HUD: Gravitational Matrix & Audio Synthesis */}
      <div className="hidden lg:flex absolute bottom-6 right-6 pointer-events-auto p-4 border-r-2 border-b-2 border-cream/20 bg-[#010828]/70 backdrop-blur-md rounded-br-sm flex-col gap-3 min-w-[220px] hover:border-neon/40 transition-colors duration-300">
        
        {/* Gravitational force switch */}
        <div className="flex flex-col gap-1.5 mb-1.5">
          <div className="flex items-center gap-2 border-b border-cream/10 pb-1.5 mb-1">
            <Crosshair className="w-3 h-3 text-neon" />
            <span className="font-semibold text-cream tracking-wider text-[9px]">GRAVITATIONAL DYNAMICS</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(['attract', 'repel'] as const).map((gMode) => (
              <button
                key={gMode}
                onClick={() => {
                  playClick();
                  setGravityMode(gMode);
                }}
                onMouseEnter={playHover}
                className={`py-1 border text-center rounded-sm transition-all text-[8px] ${
                  gravityMode === gMode
                    ? 'border-neon bg-neon/10 text-neon font-bold'
                    : 'border-cream/10 hover:border-cream/30 text-cream/50'
                }`}
              >
                {gMode}
              </button>
            ))}
          </div>
        </div>

        {/* Audio Matrix Controller */}
        <div className="flex items-center justify-between border-t border-cream/10 pt-2.5">
          <div className="flex flex-col gap-1 w-[120px]">
            <span className="text-[8px] text-cream/40">AUDIO SIGNAL LEVEL</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  playClick();
                  toggleMute();
                }}
                onMouseEnter={playHover}
                className="text-cream/70 hover:text-neon transition-colors"
                title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-neon" />}
              </button>
              
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume * 100}
                onMouseEnter={playHover}
                onChange={(e) => setVolume(Number(e.target.value) / 100)}
                className="w-full h-1 bg-cream/10 rounded-lg appearance-none cursor-pointer accent-neon focus:outline-none"
              />
            </div>
          </div>
          
          {/* Canvas spectrum visualizer */}
          <div className="flex flex-col items-end gap-1">
            <span className="text-[7px] text-cream/30 text-right">FREQ STREAM</span>
            <canvas 
              ref={miniVisualizerRef} 
              width={64} 
              height={20} 
              className="bg-black/40 border border-cream/5 rounded-sm"
            />
          </div>
        </div>
      </div>
      
      {/* Absolute decorative center scope reticle (only shows in wireframe) */}
      {currentMode === 'wireframe' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[180px] h-[180px] border border-neon/10 rounded-full flex items-center justify-center animate-spin" style={{ animationDuration: '60s' }}>
            <div className="w-[140px] h-[140px] border border-dashed border-neon/20 rounded-full" />
          </div>
          <div className="absolute w-6 h-[1px] bg-neon/30" />
          <div className="absolute h-6 w-[1px] bg-neon/30" />
        </div>
      )}
    </div>
  );
}
