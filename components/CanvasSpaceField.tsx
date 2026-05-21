'use client';

import React, { useEffect, useRef } from 'react';
import { useAudioSynth } from '@/hooks/use-audio-synth';

interface CanvasSpaceFieldProps {
  mode?: 'normal' | 'thermal' | 'wireframe';
  gravityMode?: 'attract' | 'repel';
}

export function CanvasSpaceField({ 
  mode = 'normal', 
  gravityMode = 'attract' 
}: CanvasSpaceFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false, targetX: -1000, targetY: -1000 });
  const { getAnalyserData } = useAudioSynth();

  // Handle cursor positioning with interpolation for smooth movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track resizing
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle details
    const particleCount = 120;
    interface Star {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseX: number;
      baseY: number;
      size: number;
      color: string;
      label: string;
      labelOffset: { x: number; y: number };
      pulseSpeed: number;
      pulsePhase: number;
    }

    const stars: Star[] = [];
    
    // Initialize stars
    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const labels = ['SEC_0A', 'ORB_X', 'SYS_F', '0xEF', '0x1A', 'STR_4', 'SYS_E', '0x8C', 'N_82'];
      stars.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        baseX: x,
        baseY: y,
        size: Math.random() * 1.5 + 0.5,
        color: Math.random() > 0.8 ? '#6FFF00' : '#EFF4FF', // neon green or cream
        label: Math.random() > 0.85 ? labels[Math.floor(Math.random() * labels.length)] : '',
        labelOffset: { x: 8, y: -8 },
        pulseSpeed: 0.02 + Math.random() * 0.04,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Grid details for space warp
    const gridCols = Math.ceil(width / 80) + 1;
    const gridRows = Math.ceil(height / 80) + 1;
    interface GridNode {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
    }
    const gridNodes: GridNode[][] = [];
    for (let r = 0; r < gridRows; r++) {
      gridNodes[r] = [];
      for (let c = 0; c < gridCols; c++) {
        const x = c * 80;
        const y = r * 80;
        gridNodes[r][c] = { x, y, baseX: x, baseY: y };
      }
    }

    // Main render loop
    let tick = 0;
    const render = () => {
      tick++;

      // Interpolate mouse coordinates for fluid movement
      const m = mouseRef.current;
      m.x += (m.targetX - m.x) * 0.12;
      m.y += (m.targetY - m.y) * 0.12;

      // Extract Audio FFT data
      const audioData = getAnalyserData();
      let avgBass = 0;
      let avgTreble = 0;
      
      if (audioData) {
        // Average bass (indices 0 to 10)
        let bassSum = 0;
        for (let i = 0; i < 10; i++) bassSum += audioData[i];
        avgBass = bassSum / 10 / 255; // normalise 0-1

        // Average treble (indices 40 to 80)
        let trebleSum = 0;
        for (let i = 40; i < 80; i++) trebleSum += audioData[i];
        avgTreble = trebleSum / 40 / 255;
      }

      // Base background styling depending on mode
      ctx.fillStyle = '#010828';
      if (mode === 'thermal') {
        // Heatmap background style
        ctx.fillStyle = '#030310';
      }
      ctx.fillRect(0, 0, width, height);

      // Render Gravity Well visuals under grid/particles
      if (m.active && mode !== 'wireframe') {
        const rad = 150 + avgBass * 100; // dynamic radius based on bass audio pulse
        const gradient = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, rad);
        
        if (mode === 'thermal') {
          gradient.addColorStop(0, 'rgba(239, 68, 68, 0.25)'); // Red hot center
          gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.1)'); // Yellow mid
          gradient.addColorStop(1, 'rgba(3, 3, 16, 0)');
        } else {
          // Normal glow: green/cyan
          gradient.addColorStop(0, 'rgba(111, 255, 0, 0.08)');
          gradient.addColorStop(0.6, 'rgba(0, 162, 255, 0.02)');
          gradient.addColorStop(1, 'rgba(1, 8, 40, 0)');
        }
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(m.x, m.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and Warp Space Grid Nodes (fabric of space)
      const gravityRadius = 220 + avgBass * 80;
      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          const node = gridNodes[r][c];
          
          // Apply original drift motion
          const driftX = Math.sin(tick * 0.005 + node.baseY * 0.01) * 3;
          const driftY = Math.cos(tick * 0.005 + node.baseX * 0.01) * 3;
          const currentBaseX = node.baseX + driftX;
          const currentBaseY = node.baseY + driftY;

          if (m.active) {
            const dx = m.x - currentBaseX;
            const dy = m.y - currentBaseY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < gravityRadius) {
              const force = (gravityRadius - dist) / gravityRadius; // 0 to 1
              // Pull grid nodes towards cursor (fabric warping)
              const factor = gravityMode === 'attract' ? 0.38 : -0.38;
              node.x = currentBaseX + dx * force * factor;
              node.y = currentBaseY + dy * force * factor;
            } else {
              node.x += (currentBaseX - node.x) * 0.1;
              node.y += (currentBaseY - node.y) * 0.1;
            }
          } else {
            node.x += (currentBaseX - node.x) * 0.1;
            node.y += (currentBaseY - node.y) * 0.1;
          }
        }
      }

      // Draw Grid lines
      ctx.lineWidth = mode === 'wireframe' ? 0.75 : 0.45;
      
      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          const node = gridNodes[r][c];
          
          if (mode === 'thermal') {
            ctx.strokeStyle = 'rgba(59, 130, 246, 0.18)'; // Blueish cold grid
          } else if (mode === 'wireframe') {
            ctx.strokeStyle = 'rgba(111, 255, 0, 0.25)'; // Neon Green wireframe
          } else {
            ctx.strokeStyle = 'rgba(239, 244, 255, 0.05)'; // Normal subtle grid
          }

          // Horizontal lines
          if (c < gridCols - 1) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(gridNodes[r][c + 1].x, gridNodes[r][c + 1].y);
            ctx.stroke();
          }
          // Vertical lines
          if (r < gridRows - 1) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(gridNodes[r + 1][c].x, gridNodes[r + 1][c].y);
            ctx.stroke();
          }
        }
      }

      // Update and Draw Particles (Stars)
      stars.forEach((star) => {
        // Natural drift velocities
        star.baseX += star.vx;
        star.baseY += star.vy;

        // Wrap around boundaries
        if (star.baseX < 0) star.baseX = width;
        if (star.baseX > width) star.baseX = 0;
        if (star.baseY < 0) star.baseY = height;
        if (star.baseY > height) star.baseY = 0;

        // Gravity math
        let px = star.baseX;
        let py = star.baseY;

        if (m.active) {
          const dx = m.x - star.baseX;
          const dy = m.y - star.baseY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < gravityRadius) {
            const force = (gravityRadius - dist) / gravityRadius; // 0 to 1
            const pullStrength = gravityMode === 'attract' ? 0.45 : -0.45;
            // Particles are drawn offset due to gravity, but their base coordinates drift naturally
            px = star.baseX + dx * force * pullStrength;
            py = star.baseY + dy * force * pullStrength;
          }
        }

        // Apply audio pulse to stars
        const pulse = Math.sin(tick * star.pulseSpeed + star.pulsePhase) * 0.4 + 0.6;
        const audioPulse = avgTreble * 2.8; // treble drives flicker glow
        const currentSize = star.size * (pulse + audioPulse);

        // Draw the star particle
        ctx.beginPath();
        ctx.arc(px, py, currentSize, 0, Math.PI * 2);

        if (mode === 'thermal') {
          // Color based on mouse proximity (hot center)
          if (m.active) {
            const dx = m.x - px;
            const dy = m.y - py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
              ctx.fillStyle = '#EF4444'; // Hot red
            } else if (dist < 300) {
              ctx.fillStyle = '#F59E0B'; // Warm amber
            } else {
              ctx.fillStyle = '#3B82F6'; // Cold blue
            }
          } else {
            ctx.fillStyle = '#3B82F6';
          }
        } else if (mode === 'wireframe') {
          ctx.fillStyle = '#6FFF00';
        } else {
          // Normal mode color
          ctx.fillStyle = star.color;
        }
        ctx.fill();

        // Subdued glow for neon particles
        if (star.color === '#6FFF00' && mode === 'normal') {
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#6FFF00';
          ctx.beginPath();
          ctx.arc(px, py, currentSize * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(111, 255, 0, 0.15)';
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }

        // Draw Drift Telemetry Monospace Coordinates & Data Tags
        if (star.label && mode !== 'thermal') {
          ctx.font = '7px monospace';
          ctx.fillStyle = mode === 'wireframe' ? 'rgba(111, 255, 0, 0.5)' : 'rgba(239, 244, 255, 0.3)';
          
          const labelText = `${star.label} [${Math.round(px)}, ${Math.round(py)}]`;
          ctx.fillText(labelText, px + star.labelOffset.x, py + star.labelOffset.y);

          // Tiny tick mark pointing to the particle
          ctx.beginPath();
          ctx.strokeStyle = mode === 'wireframe' ? 'rgba(111, 255, 0, 0.3)' : 'rgba(239, 244, 255, 0.2)';
          ctx.lineWidth = 0.5;
          ctx.moveTo(px, py);
          ctx.lineTo(px + star.labelOffset.x - 2, py + star.labelOffset.y + 2);
          ctx.stroke();
        }
      });

      // Render wireframe targeting reticles on the cursor if active
      if (m.active && mode === 'wireframe') {
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#6FFF00';
        
        // Dynamic crosshair rotation
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(tick * 0.01);
        
        // Inner circle
        ctx.beginPath();
        ctx.arc(0, 0, 20 + avgBass * 10, 0, Math.PI * 2);
        ctx.stroke();
        
        // Reticle ticks
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(0, -25);
          ctx.lineTo(0, -32);
          ctx.stroke();
          ctx.rotate(Math.PI / 2);
        }
        ctx.restore();

        // Render target lock readout text
        ctx.font = '8px monospace';
        ctx.fillStyle = '#6FFF00';
        ctx.fillText(`GRAV_WELL: ${gravityMode.toUpperCase()}`, m.x + 35, m.y - 15);
        ctx.fillText(`WARP_INDEX: ${(1.0 + avgBass * 0.5).toFixed(3)}`, m.x + 35, m.y - 5);
        ctx.fillText(`COORDS: [${Math.round(m.x)}, ${Math.round(m.y)}]`, m.x + 35, m.y + 5);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode, gravityMode, getAnalyserData]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 block bg-[#010828]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
