import { useEffect, useState, useCallback } from 'react';

// Module-level global state to share a single AudioContext across components
let audioCtx: AudioContext | null = null;
let mainGain: GainNode | null = null;
let droneGain: GainNode | null = null;
let analyser: AnalyserNode | null = null;

// Drone synthesis nodes
let osc1: OscillatorNode | null = null;
let osc2: OscillatorNode | null = null;
let lfo: OscillatorNode | null = null;
let lfoGain: GainNode | null = null;
let droneFilter: BiquadFilterNode | null = null;

// State tracking
let globalMute = false;
let globalVolume = 0.5; // 0 to 1
let droneActive = false;

// Set of listeners to update React states on changes
const listeners = new Set<() => void>();
const notifyListeners = () => listeners.forEach(l => l());

/**
 * Initializes the Web Audio API context and all static routing.
 * Must be triggered by user interaction to comply with browser autoplay policies.
 */
const initAudio = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;

  if (!audioCtx) {
    // Create AudioContext (supporting fallback)
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return null;
    
    audioCtx = new AudioContextClass();
    
    // Create Analyser for visualization
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    
    // Create Main Master Gain Node
    mainGain = audioCtx.createGain();
    mainGain.gain.setValueAtTime(globalMute ? 0 : globalVolume, audioCtx.currentTime);
    
    // Route: mainGain -> analyser -> destination
    mainGain.connect(analyser);
    analyser.connect(audioCtx.destination);
    
    // Create Drone Gain Node (under master gain)
    droneGain = audioCtx.createGain();
    droneGain.gain.setValueAtTime(0, audioCtx.currentTime); // start silent
    droneGain.connect(mainGain);
    
    // Set up Drone Synthesizer:
    // Detuned dual oscillators (Sawtooth and Triangle) connected to a modulated Lowpass Filter.
    droneFilter = audioCtx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(150, audioCtx.currentTime);
    droneFilter.Q.setValueAtTime(6.0, audioCtx.currentTime);
    
    osc1 = audioCtx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(55.0, audioCtx.currentTime); // A1 note
    
    osc2 = audioCtx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(55.4, audioCtx.currentTime); // detuned by 0.4 Hz for rich beating
    
    // LFO to modulate filter cutoff (low-frequency cyber sweep)
    lfo = audioCtx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.12, audioCtx.currentTime); // sweeps once every ~8 seconds
    
    lfoGain = audioCtx.createGain();
    lfoGain.gain.setValueAtTime(70.0, audioCtx.currentTime); // amplitude of cutoff modulation (70Hz swing)
    
    // Route LFO -> lfoGain -> filter cutoff frequency
    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);
    
    // Route Oscillators -> Filter -> DroneGain
    osc1.connect(droneFilter);
    osc2.connect(droneFilter);
    droneFilter.connect(droneGain);
    
    // Start oscillators
    osc1.start(0);
    osc2.start(0);
    lfo.start(0);
  }

  // Resume context if suspended
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  return audioCtx;
};

export function useAudioSynth() {
  const [isMuted, setIsMuted] = useState(globalMute);
  const [volume, setVolumeState] = useState(globalVolume);
  const [isDronePlaying, setIsDronePlaying] = useState(droneActive);

  useEffect(() => {
    const handleUpdate = () => {
      setIsMuted(globalMute);
      setVolumeState(globalVolume);
      setIsDronePlaying(droneActive);
    };
    listeners.add(handleUpdate);
    return () => {
      listeners.delete(handleUpdate);
    };
  }, []);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    globalVolume = clamped;
    if (mainGain && audioCtx && !globalMute) {
      mainGain.gain.setTargetAtTime(clamped, audioCtx.currentTime, 0.1);
    }
    notifyListeners();
  }, []);

  const toggleMute = useCallback(() => {
    const ctx = initAudio();
    if (!ctx) return;
    
    globalMute = !globalMute;
    if (mainGain) {
      const targetGain = globalMute ? 0 : globalVolume;
      mainGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.15);
    }
    notifyListeners();
  }, []);

  const startDrone = useCallback(() => {
    const ctx = initAudio();
    if (!ctx) return;

    droneActive = true;
    if (droneGain) {
      // Smooth fade-in of drone over 2 seconds to avoid popping
      droneGain.gain.setTargetAtTime(0.18, ctx.currentTime, 1.5);
    }
    notifyListeners();
  }, []);

  const stopDrone = useCallback(() => {
    droneActive = false;
    if (droneGain && audioCtx) {
      // Smooth fade-out of drone over 1 second
      droneGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.5);
    }
    notifyListeners();
  }, []);

  // UI Sound Effect: Short Pitch Sweep Hover (Digital Pip)
  const playHover = useCallback(() => {
    const ctx = initAudio();
    if (!ctx || globalMute) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    // Fast frequency sweep upwards
    osc.frequency.setValueAtTime(700, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.08);

    gainNode.gain.setValueAtTime(0.015, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);

    osc.connect(gainNode);
    gainNode.connect(mainGain || ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  }, []);

  // UI Sound Effect: Subdued Tick / Click
  const playClick = useCallback(() => {
    const ctx = initAudio();
    if (!ctx || globalMute) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'triangle';
    // Frequency drops rapidly for a mechanical tactility
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);

    osc.connect(gainNode);
    gainNode.connect(mainGain || ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  }, []);

  // UI Sound Effect: Pentatonic Chime (Success / Accomplish)
  const playSuccess = useCallback(() => {
    const ctx = initAudio();
    if (!ctx || globalMute) return;

    // Pentatonic scale frequencies: C5, D5, F5, G5, A5, C6
    const scale = [523.25, 587.33, 698.46, 783.99, 880.00, 1046.50];
    const now = ctx.currentTime;

    scale.forEach((freq, index) => {
      const oscNode = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const noteDelay = index * 0.07; // staggered cascade

      oscNode.type = 'sine';
      oscNode.frequency.setValueAtTime(freq, now + noteDelay);

      // Cyber bell envelope: quick attack, long tail
      gainNode.gain.setValueAtTime(0, now + noteDelay);
      gainNode.gain.linearRampToValueAtTime(0.03, now + noteDelay + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + noteDelay + 0.7);

      oscNode.connect(gainNode);
      gainNode.connect(mainGain || ctx.destination);

      oscNode.start(now + noteDelay);
      oscNode.stop(now + noteDelay + 0.75);
    });
  }, []);

  /**
   * Helper to retrieve current frequency analyzer array.
   */
  const getAnalyserData = useCallback(() => {
    if (!analyser) return null;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyser.getByteFrequencyData(dataArray);
    return dataArray;
  }, []);

  return {
    isMuted,
    volume,
    isDronePlaying,
    toggleMute,
    setVolume,
    startDrone,
    stopDrone,
    playHover,
    playClick,
    playSuccess,
    getAnalyserData,
    analyser,
    audioCtx
  };
}
