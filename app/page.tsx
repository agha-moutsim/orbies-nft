'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Mail, Twitter, Github, ChevronRight, Plus, Minus, X, Terminal, CheckCircle2, Loader2, Cpu, Menu } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

import { SystemPreloader } from '@/components/SystemPreloader';
import { CanvasSpaceField } from '@/components/CanvasSpaceField';
import { InteractiveHud } from '@/components/InteractiveHud';
import { TerminalConsole } from '@/components/TerminalConsole';
import { useAudioSynth } from '@/hooks/use-audio-synth';

const TextureOverlay = () => (
  <div
    className="fixed inset-0 z-[100] pointer-events-none mix-blend-screen opacity-[0.06]"
    style={{
      backgroundImage:
        'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.75%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22saturate%22 values=%220%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E")',
      backgroundRepeat: 'repeat',
      backgroundSize: '120px 120px',
    }}
  />
);

interface MintTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  tier: { name: string; price: number } | null;
}

const MintTerminalModal = ({ isOpen, onClose, tier }: MintTerminalModalProps) => {
  const [quantity, setQuantity] = useState(1);
  const [gasPrice, setGasPrice] = useState(0.0035);
  const [mintStatus, setMintStatus] = useState<'idle' | 'minting' | 'success'>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const { playHover, playClick, playSuccess } = useAudioSynth();

  // Gas price telemetry jitter
  useEffect(() => {
    if (!isOpen || mintStatus === 'success') return;
    const interval = setInterval(() => {
      setGasPrice((prev) => {
        const change = (Math.random() - 0.5) * 0.0004;
        return Math.max(0.0018, Math.min(0.0055, prev + change));
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [isOpen, mintStatus]);

  // Scroll terminal logs to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  if (!tier) return null;

  const baseCost = tier.price * quantity;
  const totalCost = baseCost + gasPrice;
  const usdPrice = (totalCost * 3420).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); // Mock ETH price $3420

  const handleMint = () => {
    if (mintStatus !== 'idle') return;
    setMintStatus('minting');
    setLogs([
      `>> INITIATING MINT PROTOCOL FOR [${tier.name.toUpperCase()}]`,
      `>> PREPARING TRANSMISSION TO DEEP SPACE ORBIT...`,
    ]);

    const script = [
      `>> SECURING COLD-UPLINK TO ETHER SPECTRA MAINNET... SUCCESS`,
      `>> VERIFYING ACCESS PROTOCOLS FOR SECTOR: CLEARED`,
      `>> TARGET CONTRACT: 0x34b61581c5dc451eb9a3dc26483b47cb`,
      `>> LOCKING GAS ESTIMATE AT SPECTRA SPECTRAL LIMITS...`,
      `>> CURRENT NETWORK LOAD: ${(gasPrice * 950000).toFixed(1)} GWEI`,
      `>> ESTABLISHING MINTER ENDPOINT VECTORS... DONE`,
      `>> REQUESTING USER KEY SIGNATURE... STATE: PENDING`,
      `>> SIGNATURE RECEIVED AND DECRYPTED.`,
      `>> TRANSMITTING TRANSACTION PAYLOAD TO BLOCK MEMPOOL...`,
    ];

    for (let i = 1; i <= quantity; i++) {
      script.push(`>> [MINTING] OBJECT VECTOR ${i}/${quantity}...`);
      script.push(`>> [SUCCESS] INVENTORIED ANOMALY ORBIS #${Math.floor(Math.random() * 2222) + 1200}`);
    }

    script.push(`>> SYNCHRONIZING TIME-DILATION MATRIX FOR NEW BLOCK... DONE`);
    script.push(`>> CONFIRMATIONS: 12/12 BLOCKS SECURED`);
    script.push(`>> TX HASH: 0x${Array.from({ length: 12 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}...${Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`);
    script.push(`>> MINT PROTOCOL EXECUTED SUCCESSFULLY. WELCOME TO ORBIS.`);

    let currentLine = 0;
    const runScript = () => {
      if (currentLine < script.length) {
        setLogs((prev) => [...prev, script[currentLine]]);
        currentLine++;
        playHover();
        setTimeout(runScript, Math.random() * 300 + 250); // randomized typing delay
      } else {
        setMintStatus('success');
        playSuccess();
      }
    };

    setTimeout(runScript, 800);
  };

  const handleClose = () => {
    playClick();
    setMintStatus('idle');
    setLogs([]);
    setQuantity(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[200] flex items-center justify-center p-4">
      {/* HUD Panel Box */}
      <div className="relative max-w-xl w-full border border-neon/30 bg-[#010828]/95 rounded-[32px] overflow-hidden shadow-[0_0_50px_rgba(111,255,0,0.15)] flex flex-col p-6 sm:p-8 transition-transform duration-300">
        
        {/* Decorative corner brackets */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-neon/40 pointer-events-none" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-neon/40 pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-neon/40 pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-neon/40 pointer-events-none" />

        {/* Modal Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className={`w-2.5 h-2.5 rounded-full ${mintStatus === 'minting' ? 'bg-amber-500 animate-pulse' : mintStatus === 'success' ? 'bg-neon shadow-[0_0_8px_#6FFF00]' : 'bg-neon/40'} `} />
            <span className="font-mono text-[10px] tracking-[0.2em] text-neon uppercase flex items-center gap-1.5 font-bold">
              <Cpu size={12} style={{ animation: 'spin 8s linear infinite' }} />
              SYSTEM: MINT_UPLINK_ESTABLISHED
            </span>
          </div>
          <button 
            onClick={handleClose} 
            onMouseEnter={playHover}
            className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer group"
          >
            <X size={16} className="text-cream group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Console Content */}
        <div className="flex flex-col gap-6">
          {/* Ticket Information */}
          <div className="flex justify-between items-center bg-white/[0.02] border border-white/5 rounded-[20px] p-5">
            <div className="flex flex-col">
              <span className="text-[10px] text-cream/50 uppercase tracking-widest font-mono mb-1">SELECTED VECTOR</span>
              <span className="text-xl font-grotesk font-bold uppercase text-cream tracking-wide">{tier.name}</span>
            </div>
            <div className="flex flex-col items-end text-right">
              <span className="text-[10px] text-cream/50 uppercase tracking-widest font-mono mb-1">MINT COST</span>
              <span className="text-xl font-mono font-bold text-neon">{tier.price.toFixed(2)} ETH</span>
            </div>
          </div>

          {/* Controls */}
          {mintStatus === 'idle' ? (
            <div className="flex flex-col gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase text-cream/70">VECTOR QUANTITY</span>
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-1.5">
                  <button 
                    onClick={() => {
                      playClick();
                      setQuantity(q => Math.max(1, q - 1));
                    }}
                    onMouseEnter={playHover}
                    className="w-8 h-8 rounded-lg bg-[#010828] hover:bg-white/10 border border-white/10 flex items-center justify-center text-cream cursor-pointer transition"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-mono text-lg font-bold w-6 text-center text-cream">{quantity}</span>
                  <button 
                    onClick={() => {
                      playClick();
                      setQuantity(q => Math.min(10, q + 1));
                    }}
                    onMouseEnter={playHover}
                    className="w-8 h-8 rounded-lg bg-[#010828] hover:bg-white/10 border border-white/10 flex items-center justify-center text-cream cursor-pointer transition"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Stats / Telemetry row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 flex flex-col">
                  <span className="text-[9px] text-cream/40 uppercase tracking-widest mb-1">TELEMETRY GAS</span>
                  <span className="font-mono text-[14px] text-cream font-medium animate-pulse">{gasPrice.toFixed(4)} ETH</span>
                </div>
                <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 flex flex-col items-end text-right">
                  <span className="text-[9px] text-cream/40 uppercase tracking-widest mb-1">ESTIMATED GWEI</span>
                  <span className="font-mono text-[14px] text-cream font-medium">~ {(gasPrice * 950000).toFixed(0)}</span>
                </div>
              </div>

              {/* Total Calculation */}
              <div className="border-t border-white/10 pt-4 mt-2 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[10px] text-cream/50 uppercase tracking-widest mb-1">AGGREGATE SUM</span>
                  <span className="font-mono text-[13px] text-cream/50">(${usdPrice} USD)</span>
                </div>
                <span className="text-2xl font-mono font-bold text-cream select-none">{totalCost.toFixed(4)} ETH</span>
              </div>
            </div>
          ) : null}

          {/* Monospace Log Terminal Output */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-cream/60">
              <Terminal size={14} />
              <span className="font-mono text-[10px] uppercase tracking-widest">TRANSMISSION FEED</span>
            </div>
            
            <div className="bg-black/75 border border-white/10 rounded-[16px] p-4 font-mono text-[11px] text-neon h-[190px] overflow-y-auto flex flex-col gap-1.5 scrollbar-thin select-none relative shadow-[inset_0_0_20px_rgba(0,0,0,0.85)]">
              {mintStatus === 'idle' ? (
                <div className="flex flex-col gap-1 text-cream/40">
                  <span>ORBIS UPLINK v0.2.1 // SECTOR_ANOMALY</span>
                  <span>-----------------------------------</span>
                  <span>Awaiting network protocol ignition...</span>
                  <span>[STATUS: READY FOR TELEMETRY INJECTION]</span>
                </div>
              ) : (
                <>
                  {logs.map((log, index) => {
                    let colorClass = "text-neon";
                    if (log.includes("[MINTING]")) colorClass = "text-amber-400";
                    if (log.includes("[SUCCESS]")) colorClass = "text-[#6FFF00] font-bold shadow-[0_0_6px_rgba(111,255,0,0.2)]";
                    if (log.includes("SUCCESSFUL") || log.includes("TX HASH")) colorClass = "text-[#6FFF00]";
                    
                    return (
                      <div key={index} className={`${colorClass} leading-tight animate-[fadeIn_0.1s_ease]`}>
                        {log}
                      </div>
                    );
                  })}
                  {mintStatus === 'minting' && (
                    <div className="text-neon flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-neon animate-[pulse_0.8s_infinite] inline-block" />
                      <span className="text-[10px] text-cream/30 italic">Processing vectors...</span>
                    </div>
                  )}
                </>
              )}
              <div ref={terminalEndRef} />
            </div>
          </div>

          {/* Action Trigger Button */}
          <div className="mt-2">
            {mintStatus === 'idle' && (
              <button 
                onClick={handleMint}
                className="w-full bg-neon text-[#010828] hover:bg-white border border-neon hover:border-white rounded-[20px] py-4 font-grotesk text-[20px] uppercase font-bold transition shadow-[0_0_20px_rgba(111,255,0,0.3)] cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Initiate Mint Protocol</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            )}
            
            {mintStatus === 'minting' && (
              <button 
                disabled
                className="w-full bg-white/5 border border-white/10 rounded-[20px] py-4 font-grotesk text-[20px] uppercase text-cream/50 flex items-center justify-center gap-3"
              >
                <Loader2 size={20} className="animate-spin text-neon" />
                <span>Broadcasting Transmission...</span>
              </button>
            )}
            
            {mintStatus === 'success' && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-center gap-2 bg-[#6FFF00]/10 border border-neon/30 text-neon rounded-[20px] py-3.5 px-4 font-mono text-[12px] uppercase">
                  <CheckCircle2 size={16} />
                  <span>TRANSMISSION WRITTEN TO ORBITAL BLOCKCHAIN</span>
                </div>
                <button 
                  onClick={handleClose}
                  className="w-full bg-white text-[#010828] hover:bg-neon hover:text-[#010828] hover:shadow-[0_0_20px_rgba(111,255,0,0.35)] rounded-[20px] py-3.5 font-grotesk text-[20px] uppercase font-bold transition cursor-pointer"
                >
                  Close Console
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};



const Magnetic = ({ children }: { children: React.ReactElement }) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      
      // Pull element towards cursor slightly (35% speed)
      el.style.transform = `translate3d(${x * 0.35}px, ${y * 0.35}px, 0)`;
      el.style.transition = 'transform 0.05s linear';
    };

    const handleMouseLeave = () => {
      el.style.transform = 'translate3d(0, 0, 0)';
      el.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return React.cloneElement(children, { ref } as any);
};

const TextScramble = ({ text, delay = 0, triggerOnHover = false }: { text: string; delay?: number; triggerOnHover?: boolean }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*()';
  const isScrambling = useRef(false);
  
  const triggerScramble = () => {
    if (isScrambling.current) return;
    isScrambling.current = true;
    let iteration = 0;
    let interval: NodeJS.Timeout;
    
    interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      
      if (iteration >= text.length) {
        clearInterval(interval);
        isScrambling.current = false;
      }
      iteration += 1 / 3;
    }, 30);
  };

  useEffect(() => {
    const timer = setTimeout(triggerScramble, delay);
    return () => {
      clearTimeout(timer);
    };
  }, [text, delay]);

  return (
    <span 
      onMouseEnter={triggerOnHover ? triggerScramble : undefined}
      className="inline-block"
    >
      {displayText}
    </span>
  );
};

interface NFTCardProps {
  url: string;
  score: string;
  name: string;
  category: string;
  rarity: 'COMMON' | 'MYSTIC' | 'ANOMALOUS' | 'LEGENDARY';
  price: string;
}

const NFTCard = ({ url, score, name, category, rarity, price }: NFTCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const { playHover, playClick } = useAudioSynth();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -15; // Max 15 degrees tilt
    const rotateY = ((x / rect.width) - 0.5) * 15;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    cardRef.current.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(circle 180px at ${pctX}% ${pctY}%, rgba(111, 255, 0, 0.15), transparent 75%)`;
      sheenRef.current.style.transition = 'opacity 0.15s ease';
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      cardRef.current.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
      sheenRef.current.style.background = 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.15), transparent 60%)';
      sheenRef.current.style.transition = 'opacity 0.5s ease';
    }
  };

  const getRarityStyles = (tier: string) => {
    switch (tier) {
      case 'LEGENDARY':
        return 'bg-fuchsia-500/10 border-fuchsia-500/40 text-fuchsia-400 shadow-[0_0_15px_rgba(240,79,255,0.15)]';
      case 'ANOMALOUS':
        return 'bg-neon/10 border-neon/40 text-neon shadow-[0_0_15px_rgba(111,255,0,0.15)]';
      case 'MYSTIC':
        return 'bg-amber-500/10 border-amber-500/40 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]';
      case 'COMMON':
      default:
        return 'bg-cream/5 border-cream/20 text-cream/80';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={playHover}
      onClick={playClick}
      style={{
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
        transformStyle: 'preserve-3d',
      }}
      className="liquid-glass rounded-[32px] p-[18px] hover:bg-white/10 transition group cursor-pointer relative"
      data-cursor-text="VIEW ANOMALY"
    >
      {/* Dynamic glossy reflection */}
      <div 
        ref={sheenRef}
        className="absolute inset-0 pointer-events-none z-10 rounded-[32px]"
        style={{
          opacity: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.15), transparent 60%)',
          transition: 'opacity 0.5s ease',
        }}
      />
      <div className="relative w-full pb-[100%] rounded-[24px] overflow-hidden" style={{ transform: 'translateZ(10px)', transformStyle: 'preserve-3d' }}>
        <video
          src={url}
          autoPlay
          loop
          muted
          // @ts-expect-error React types don't include defaultMuted
          defaultMuted
          playsInline
          className="absolute inset-0 w-full h-full object-cover rounded-[24px]"
        />
        
        {/* Rarity Tag */}
        <div className="absolute top-4 right-4 z-20" style={{ transform: 'translateZ(15px)' }}>
          <span className={`text-[10px] font-mono font-semibold tracking-widest uppercase px-3 py-1 rounded-full border transition-all duration-300 ${getRarityStyles(rarity)}`}>
            {rarity}
          </span>
        </div>

        {/* Dashboard Overlay */}
        <div 
          className="absolute left-4 right-4 bottom-4 rounded-[20px] p-4 flex flex-col gap-3 transition-transform duration-300 z-20 bg-[#010828]/80 border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]"
          style={{ transform: 'translateZ(25px)' }}
        >
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-neon/80 tracking-widest uppercase">{category}</span>
              <span className="font-grotesk text-[16px] sm:text-[18px] text-cream font-bold leading-tight mt-0.5">{name}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-mono text-cream/50 tracking-wider">PRICE</span>
              <span className="font-mono text-[13px] sm:text-[14px] text-neon font-bold leading-tight mt-0.5">{price}</span>
            </div>
          </div>
          
          <div className="w-full h-[1px] bg-cream/10" />
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col uppercase">
              <span className="text-[9px] text-cream/50 tracking-wider">RARITY SCORE:</span>
              <span className="font-mono text-[13px] sm:text-[14px] text-cream font-bold leading-tight mt-0.5">{score}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-cream/40 uppercase group-hover:text-cream/80 transition-colors">ACQUIRE</span>
              <button className="w-[36px] h-[36px] rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] flex items-center justify-center shadow-[0_5px_15px_rgba(168,85,247,0.3)] group-hover:scale-110 transition shrink-0">
                <ChevronRight size={16} className="text-white ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NFT_DATABASE: (NFTCardProps & { id: number })[] = [
  {
    id: 1,
    name: "KERR SINGULARITY",
    category: "Singularities",
    price: "0.12 ETH",
    rarity: "COMMON",
    score: "6.4/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4"
  },
  {
    id: 2,
    name: "HELIX NEBULA",
    category: "Nebulae",
    price: "0.28 ETH",
    rarity: "MYSTIC",
    score: "8.2/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4"
  },
  {
    id: 3,
    name: "SATURNIAN RING B",
    category: "Planetary Rings",
    price: "0.45 ETH",
    rarity: "ANOMALOUS",
    score: "9.1/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4"
  },
  {
    id: 4,
    name: "CHANDRASEKHAR VOID",
    category: "Singularities",
    price: "0.85 ETH",
    rarity: "LEGENDARY",
    score: "9.9/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4"
  },
  {
    id: 5,
    name: "CRAB SPECTRA",
    category: "Nebulae",
    price: "0.18 ETH",
    rarity: "COMMON",
    score: "7.1/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4"
  },
  {
    id: 6,
    name: "URANUS EPSILON RING",
    category: "Planetary Rings",
    price: "0.35 ETH",
    rarity: "MYSTIC",
    score: "8.5/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4"
  },
  {
    id: 7,
    name: "PENROSE EVENT HORIZON",
    category: "Singularities",
    price: "0.55 ETH",
    rarity: "ANOMALOUS",
    score: "9.4/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4"
  },
  {
    id: 8,
    name: "EAGLE PILLARS",
    category: "Nebulae",
    price: "0.95 ETH",
    rarity: "LEGENDARY",
    score: "9.8/10",
    url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4"
  }
];

const GallerySection = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Singularities' | 'Nebulae' | 'Planetary Rings'>('All');
  const { playHover, playClick } = useAudioSynth();

  const filteredNFTs = activeTab === 'All'
    ? NFT_DATABASE
    : NFT_DATABASE.filter(nft => nft.category === activeTab);

  return (
    <section id="collection" className="w-full bg-[#010828] relative px-6 lg:px-12 py-[64px] md:py-[120px] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon/5 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <div className="w-full max-w-[1831px] mx-auto flex flex-col gap-12 md:gap-16 relative z-10">
        
        {/* Header section with scrambling titles */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-8">
          <h2 className="m-0 leading-[1.05] relative">
            <div className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase">
              <TextScramble text="THE" delay={100} />
            </div>
            <div className="ml-12 md:ml-24 lg:ml-32 flex gap-4 uppercase relative z-10">
              <span className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] mt-1 sm:mt-2">
                <TextScramble text="COLLECTION" delay={250} />
              </span>
            </div>
            <div className="absolute right-[-20%] sm:right-0 md:-right-20 top-0 md:top-[-30%] font-condiment text-[36px] sm:text-[48px] md:text-[68px] text-neon mix-blend-exclusion -rotate-2 whitespace-nowrap normal-case z-20">
              Space anomalies
            </div>
          </h2>

          <p className="font-mono text-[14px] uppercase max-w-[300px] leading-relaxed opacity-80 md:text-right">
            Classified signals captured from the outer edges. Filter through identified anomaly sectors.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex overflow-x-auto scrollbar-none py-2 -mx-6 px-6 md:mx-0 md:px-0">
          <div className="flex items-center gap-1 sm:gap-2 bg-white/5 border border-white/10 rounded-full p-1 sm:p-1.5 backdrop-blur-md shrink-0">
            {(['All', 'Singularities', 'Nebulae', 'Planetary Rings'] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    playClick();
                    setActiveTab(tab);
                  }}
                  onMouseEnter={playHover}
                  className={`relative px-3 py-1.5 sm:px-6 sm:py-2.5 rounded-full text-[11px] sm:text-[13px] font-mono uppercase tracking-wider transition-colors duration-300 cursor-pointer select-none ${
                    isActive ? 'text-[#010828] font-bold' : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-neon rounded-full z-0"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
            <AnimatePresence mode="popLayout">
              {filteredNFTs.map((nft) => (
                <motion.div
                  key={nft.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 25,
                  }}
                  className="w-full"
                >
                  <NFTCard {...nft} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};

interface PricingCardProps {
  title: string;
  price: number;
  perks: { text: string; active: boolean; highlightColor?: string }[];
  highlighted?: boolean;
  buttonText: string;
  onAcquire: () => void;
  playHover: () => void;
}

const PricingCard = ({ title, price, perks, highlighted = false, buttonText, onAcquire, playHover }: PricingCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -10; // Max 10 degrees tilt
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${highlighted ? 1.04 : 1.02}, ${highlighted ? 1.04 : 1.02}, 1.02)`;
    cardRef.current.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(circle 200px at ${pctX}% ${pctY}%, rgba(${highlighted ? '111, 255, 0' : '239, 244, 255'}, 0.12), transparent 75%)`;
      sheenRef.current.style.transition = 'opacity 0.15s ease';
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(${highlighted ? 1.04 : 1}, ${highlighted ? 1.04 : 1}, 1)`;
      cardRef.current.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
      sheenRef.current.style.background = 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.15), transparent 60%)';
      sheenRef.current.style.transition = 'opacity 0.5s ease';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={playHover}
      style={{
        transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(${highlighted ? 1.04 : 1}, ${highlighted ? 1.04 : 1}, 1)`,
        transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`liquid-glass rounded-[32px] p-8 md:p-10 flex flex-col relative group transition-all duration-500 ${
        highlighted 
          ? 'z-10 border border-neon/20 shadow-[0_0_40px_rgba(111,255,0,0.05)] bg-white/[0.03] md:-mt-4' 
          : 'hover:bg-white/10 mt-8 md:mt-0'
      }`}
    >
      {/* Gloss Sheen Spotlight overlay */}
      <div 
        ref={sheenRef}
        className="absolute inset-0 pointer-events-none z-10 rounded-[32px]"
        style={{
          opacity: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.15), transparent 60%)',
          transition: 'opacity 0.5s ease',
        }}
      />
      
      <h3 className={`font-grotesk text-[24px] uppercase tracking-wide ${highlighted ? 'text-neon' : 'text-cream/70'}`}>
        {title}
      </h3>
      <div className="font-grotesk text-[48px] lg:text-[64px] uppercase leading-none mt-4 mb-8 flex items-baseline gap-2" style={{ transform: 'translateZ(15px)' }}>
        {price.toFixed(2)} <span className="text-[20px] lg:text-[28px] text-cream/50">ETH</span>
      </div>
      
      <div className="w-full h-[1px] bg-white/10 mb-8" />
      
      <ul className="flex flex-col gap-5 font-mono text-[13px] uppercase text-cream/80 flex-grow mb-12" style={{ transform: 'translateZ(10px)' }}>
        {perks.map((perk, i) => (
          <li key={i} className={`flex items-start gap-4 ${!perk.active ? 'opacity-45' : ''}`}>
            <ChevronRight size={16} className={`${perk.highlightColor || 'text-neon'} shrink-0 mt-0.5`} />
            <span>{perk.text}</span>
          </li>
        ))}
      </ul>
      
      <button 
        onClick={onAcquire}
        className={`w-full rounded-[20px] py-4 font-grotesk text-[20px] uppercase transition cursor-pointer relative z-20 ${
          highlighted
            ? 'bg-neon text-[#010828] hover:bg-white shadow-[0_0_20px_rgba(111,255,0,0.3)]'
            : 'liquid-glass group-hover:text-neon'
        }`}
        style={{ transform: 'translateZ(20px)' }}
      >
        {buttonText}
      </button>
    </div>
  );
};

const MarqueeRow = ({ text, direction = 'left' }: { text: string; direction: 'left' | 'right' }) => {
  const items = Array(8).fill(text);
  const animationClass = direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

  return (
    <div className="w-full overflow-hidden flex whitespace-nowrap py-1">
      <div className={animationClass}>
        {items.map((item, idx) => (
          <span key={idx} className="font-mono text-[11px] md:text-[13px] font-bold tracking-[0.2em] uppercase text-cream/60 mx-6 flex items-center gap-6">
            <span>{item}</span>
            <span className="text-neon">//</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const DoubleMarqueeDivider = () => {
  return (
    <div className="relative w-full overflow-hidden my-12 md:my-20 select-none z-20">
      <div className="absolute inset-0 bg-gradient-to-r from-neon/10 via-transparent to-neon/10 blur-xl pointer-events-none" />
      <div className="flex flex-col gap-2.5 -rotate-1 md:-rotate-2 scale-105 border-y border-neon/20 py-3 bg-black/45 backdrop-blur-md">
        <MarqueeRow text="TOTAL ANOMALIES DETECTED: 3,333 • FLOATING SUPPLY ACTIVE • PROTOCOL DETECT INTEGRITY: 99.9%" direction="left" />
        <MarqueeRow text="COLD UPLINK SYNCHRONIZED • QUANTUM ENVELOPE SECURED • ORBIS CORE INITIALIZED • TRANSMISSION FEED ACTIVE" direction="right" />
      </div>
    </div>
  );
};

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  
  const mouseRef = useRef({ x: -100, y: -100 });
  const trailRef = useRef({ x: -100, y: -100 });

  const lastCursorStateRef = useRef<'default' | 'hover' | 'text'>('default');
  const lastCursorTextRef = useRef('');
  const isVisibleRef = useRef(false);
  const hoverRafRef = useRef(0);
  
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'text'>('default');
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const touchCheck = window.matchMedia('(pointer: coarse)');
    setIsMobile(touchCheck.matches);
    
    const handleTouchChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
    };
    touchCheck.addEventListener('change', handleTouchChange);
    return () => touchCheck.removeEventListener('change', handleTouchChange);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      // Throttle hover detection to next animation frame
      if (!hoverRafRef.current) {
        const eventTarget = e.target as HTMLElement | null;
        hoverRafRef.current = requestAnimationFrame(() => {
          hoverRafRef.current = 0;

          let target = eventTarget;
          let foundHover = false;
          let foundText = '';

          while (target) {
            if (
              target.tagName === 'A' ||
              target.tagName === 'BUTTON' ||
              target.classList?.contains('cursor-pointer') ||
              target.getAttribute?.('data-cursor') === 'pointer'
            ) {
              foundHover = true;
            }
            const text = target.getAttribute?.('data-cursor-text');
            if (text) {
              foundText = text;
            }
            target = target.parentElement;
          }

          let nextState: 'default' | 'hover' | 'text' = 'default';
          let nextText = '';

          if (foundText) {
            nextState = 'text';
            nextText = foundText;
          } else if (foundHover) {
            nextState = 'hover';
          }

          if (nextState !== lastCursorStateRef.current || nextText !== lastCursorTextRef.current) {
            lastCursorStateRef.current = nextState;
            lastCursorTextRef.current = nextText;
            setCursorState(nextState);
            setCursorText(nextText);
          }
        });
      }
    };

    const handleMouseLeaveWindow = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
      mouseRef.current.x = -100;
      mouseRef.current.y = -100;
    };
    const handleMouseEnterWindow = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      if (hoverRafRef.current) cancelAnimationFrame(hoverRafRef.current);
    };
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    let frameId: number;

    const updatePosition = () => {
      // 1. Instant tracking for inner dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseRef.current.x}px, ${mouseRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      
      // 2. Slow interpolation logic for trail circle
      const dx = mouseRef.current.x - trailRef.current.x;
      const dy = mouseRef.current.y - trailRef.current.y;
      
      trailRef.current.x += dx * 0.15;
      trailRef.current.y += dy * 0.15;

      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate3d(${trailRef.current.x}px, ${trailRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      frameId = requestAnimationFrame(updatePosition);
    };

    frameId = requestAnimationFrame(updatePosition);
    return () => cancelAnimationFrame(frameId);
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Outer Outline Circle */}
      <div
        ref={outlineRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-neon/50 bg-[#010828]/20 backdrop-blur-[2px] flex items-center justify-center font-mono text-[9px] tracking-[0.15em] text-neon font-bold uppercase select-none ${
          cursorState === 'hover'
            ? 'w-14 h-14 border-neon bg-neon/15 shadow-[0_0_20px_rgba(111,255,0,0.35)]'
            : cursorState === 'text'
            ? 'w-24 h-24 border-neon bg-[#010828]/85 text-neon shadow-[0_0_25px_rgba(111,255,0,0.25)] border-2 text-center px-2 py-1'
            : 'w-7 h-7'
        }`}
        style={{
          transition: 'width 0.2s cubic-bezier(0.25, 1, 0.5, 1), height 0.2s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease',
          opacity: isVisible ? 1 : 0,
          willChange: 'transform',
        }}
      >
        {cursorState === 'text' && (
          <span className="leading-tight animate-[fadeIn_0.2s_ease-out] text-center w-full px-1">
            {cursorText}
          </span>
        )}
      </div>
      
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-2 h-2 rounded-full bg-neon mix-blend-difference"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.2s ease',
          willChange: 'transform',
        }}
      />
    </>
  );
};

const TransmissionLog = () => {
  const phases = [
    { title: "SIGNAL DETECTION", date: "01.2025", desc: "Initialization of protocols. The first anomalies are recorded." },
    { title: "ORBITAL DEPLOYMENT", date: "Q2.2025", desc: "Scanners align. Minting phase opens for all cleared vectors." },
    { title: "DEEP SPACE", date: "2026", desc: "Expanding the system. Discovery of new physical formations." }
  ];

  return (
    <section className="w-full bg-[#010828] relative px-6 lg:px-12 py-[64px] md:py-[120px] overflow-hidden">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon/5 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />

      <div className="w-full max-w-[1831px] mx-auto flex flex-col gap-12 md:gap-20 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-10">
          <h2 className="m-0 leading-[1.05] relative">
            <div className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase">
              TRANSMISSION
            </div>
            <div className="ml-12 md:ml-24 lg:ml-32 flex gap-4 uppercase relative z-10">
              <span className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] mt-1 sm:mt-2">LOG</span>
            </div>
            <div className="absolute right-[-20%] sm:right-0 md:-right-20 top-0 md:top-[-30%] font-condiment text-[36px] sm:text-[48px] md:text-[68px] text-neon mix-blend-exclusion -rotate-2 whitespace-nowrap normal-case z-20">
              The Journey
            </div>
          </h2>
          <div className="hidden md:flex flex-col items-end gap-2 text-right">
             <div className="font-mono text-neon/50 text-[12px] uppercase">Tracking active anomalies</div>
             <div className="flex gap-1 h-[20px] items-end">
                <div className="w-1.5 h-[30%] bg-neon/80" />
                <div className="w-1.5 h-[80%] bg-neon/60" />
                <div className="w-1.5 h-[50%] bg-neon/90" />
                <div className="w-1.5 h-[100%] bg-neon" />
                <div className="w-1.5 h-[60%] bg-neon/70" />
             </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative mt-10">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[48px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-neon/30 to-transparent z-0" />

          {phases.map((phase, i) => (
            <div key={i} className="liquid-glass rounded-[32px] p-8 md:p-10 flex flex-col relative group hover:bg-white/10 transition-colors duration-500 min-h-[340px] border border-white/5 hover:border-neon/30">
              
              {/* Outer decorative tech brackets */}
              <div className="absolute top-6 left-6 w-4 h-4 border-t border-l border-white/10 group-hover:border-neon/50 transition-colors" />
              <div className="absolute top-6 right-6 w-4 h-4 border-t border-r border-white/10 group-hover:border-neon/50 transition-colors" />
              <div className="absolute bottom-6 left-6 w-4 h-4 border-b border-l border-white/10 group-hover:border-neon/50 transition-colors" />
              <div className="absolute bottom-6 right-6 w-4 h-4 border-b border-r border-white/10 group-hover:border-neon/50 transition-colors" />

              <div className="font-grotesk text-cream text-[100px] lg:text-[140px] leading-none opacity-[0.03] absolute top-10 right-6 pointer-events-none transition-all duration-500 group-hover:opacity-10 group-hover:text-neon group-hover:scale-105">
                0{i + 1}
              </div>
              
              <div className="flex items-center gap-4 mb-10 relative z-10 w-max bg-[#010828]/50 px-2 rounded-full">
                 <div className="w-3 h-3 rounded-full bg-cream/20 group-hover:bg-neon group-hover:shadow-[0_0_15px_#6FFF00] transition-all duration-300 relative flex items-center justify-center">
                    <div className="absolute w-[200%] h-[200%] rounded-full border border-neon/50 opacity-0 group-hover:opacity-100 animate-ping" />
                 </div>
                 <div className="font-mono text-neon text-[14px]">{phase.date}</div>
              </div>

              <h3 className="font-grotesk text-[24px] lg:text-[32px] uppercase leading-none max-w-[200px] mb-8 relative z-10 group-hover:text-white transition-colors">{phase.title}</h3>
              <p className="font-mono text-[14px] text-cream/50 uppercase mt-auto relative z-10 group-hover:text-cream/80 transition-colors">{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TheArchive = () => {
  const { playHover, playClick } = useAudioSynth();
  const faqs = [
    { q: "WHAT IS THE TOTAL SUPPLY?", a: "3,333 objects fixed beyond time. No further anomalies will be registered." },
    { q: "WHAT ARE THE PROTOCOLS?", a: "An exploration of distance, form, and silence. Each entry pass grants varied access levels." },
    { q: "WHEN DOES THE TRANSMISSION BEGIN?", a: "Coordinates will be revealed shortly to all active scanners. Stay connected." }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="w-full bg-[#010828] relative px-6 lg:px-12 py-[64px] md:py-[120px] overflow-hidden">
      {/* Subtle blur on background */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#b724ff]/5 rounded-full blur-[150px] pointer-events-none z-0" />

      <div className="w-full max-w-[1831px] mx-auto flex flex-col md:flex-row gap-16 md:gap-20 relative z-10">
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="m-0 leading-[1.05] relative inline-block">
              <div className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase">
                THE ARCHIVE
              </div>
              <div className="absolute -right-10 -bottom-8 md:-right-20 md:-bottom-12 font-condiment text-[36px] sm:text-[48px] md:text-[68px] text-neon mix-blend-exclusion -rotate-2 whitespace-nowrap normal-case z-20">
                Query
              </div>
            </h2>
          </div>
          
          <div className="hidden md:flex flex-col gap-4 mt-20 opacity-40">
             <div className="h-[1px] w-1/2 bg-white/20" />
             <div className="font-mono text-[12px] uppercase flex justify-between w-1/2">
                <span>System status</span>
                <span className="text-neon">Scanning</span>
             </div>
             <div className="font-mono text-[12px] uppercase flex justify-between w-1/2">
                <span>Uplink</span>
                <span>Established</span>
             </div>
          </div>
        </div>
        <div className="flex-[1.5] lg:flex-1 flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="liquid-glass rounded-[24px] overflow-hidden transition-all duration-300 cursor-pointer border border-white/5 hover:border-white/10" 
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                setOpenIndex(openIndex === i ? null : i);
              }}
            >
              <div className="p-6 md:p-8 flex items-center justify-between gap-4">
                <h3 className="font-grotesk text-[20px] md:text-[24px] uppercase leading-none m-0 group-hover:text-neon transition-colors">{faq.q}</h3>
                <button className="w-[32px] h-[32px] rounded-full bg-white/10 flex items-center justify-center shrink-0 text-neon transition-transform duration-300 pointer-events-none">
                  {openIndex === i ? <Minus size={16} /> : <Plus size={16} />}
                </button>
              </div>
              <div className={`px-6 md:px-8 font-mono text-[14px] uppercase text-cream/70 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-[200px] mb-6 md:mb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ArtifactAnatomy = () => {
  const { playHover, playClick } = useAudioSynth();
  return (
    <section className="w-full bg-[#010828] relative px-6 lg:px-12 py-[80px] md:py-[160px] overflow-hidden">
      {/* Background architectural lines */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center opacity-10">
        <div className="w-[1px] h-full bg-white relative">
            <div className="absolute top-1/4 left-[-4px] w-[9px] h-[1px] bg-white" />
            <div className="absolute top-3/4 left-[-4px] w-[9px] h-[1px] bg-white" />
        </div>
        <div className="w-[1px] h-full bg-white absolute left-1/4" />
        <div className="w-[1px] h-full bg-white absolute right-1/4" />
      </div>

      <div className="absolute top-0 w-full h-[1px] bg-white/10" />
      <div className="absolute bottom-0 w-full h-[1px] bg-white/10" />

      <div className="w-full max-w-[1831px] mx-auto flex flex-col items-center relative z-10">
        
        {/* Header Region */}
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 relative">
          <div className="relative">
             <h2 className="font-grotesk text-[40px] md:text-[60px] lg:text-[80px] uppercase leading-[1] m-0">
               ANATOMY OF<br /> AN OBJECT
             </h2>
             <div className="absolute -bottom-6 -right-12 sm:-right-24 md:-right-32 font-condiment text-[40px] md:text-[68px] text-neon mix-blend-exclusion whitespace-nowrap -rotate-2">
               Composition
             </div>
          </div>
          
          <div className="hidden md:flex flex-col items-end opacity-50 mt-12 md:mt-0">
             <div className="font-mono text-[12px] uppercase tracking-widest text-neon">Sector // 04</div>
             <div className="font-mono text-[10px] uppercase">Data extraction complete</div>
          </div>
        </div>

        {/* Content HUD */}
        <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
          
          {/* Visual Column */}
          <div className="w-full lg:w-1/2 relative group">
            {/* Tech Corners */}
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t border-l border-neon/80 z-20 transition-all duration-500 group-hover:w-12 group-hover:h-12" />
            <div className="absolute -top-1 -right-1 w-6 h-6 border-t border-r border-neon/80 z-20 transition-all duration-500 group-hover:w-12 group-hover:h-12" />
            <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b border-l border-neon/80 z-20 transition-all duration-500 group-hover:w-12 group-hover:h-12" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b border-r border-neon/80 z-20 transition-all duration-500 group-hover:w-12 group-hover:h-12" />
            
            <div className="relative w-full aspect-square md:aspect-[4/3] bg-white/[0.02] p-4 sm:p-8 backdrop-blur-sm border border-white/[0.05]">
              <div className="w-full h-full relative overflow-hidden bg-black align-middle flex items-center justify-center">
                <video
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4"
                  autoPlay
                  loop
                  muted
                  // @ts-expect-error React types don't include defaultMuted
                  defaultMuted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none mix-blend-screen" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-cream/50 bg-black/50 px-2 py-1 rounded-sm uppercase opacity-100 group-hover:opacity-0 transition-opacity">
                   Subject_01
                </div>
              </div>
            </div>

            {/* Y-axis labels */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 font-mono text-[10px] text-neon/70 uppercase tracking-widest hidden xl:block">
              Visual Data // Metric
            </div>
            {/* X-axis labels */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] text-neon/70 uppercase tracking-widest hidden xl:block">
              Scale: 1:1,000,000
            </div>
          </div>

          {/* Data Column */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
             <div className="font-mono text-neon text-[12px] uppercase mb-6 flex items-center gap-3">
               <div className="w-2 h-2 rounded-sm bg-neon animate-pulse" />
               Live Telemetry Match
             </div>
             
             <h3 className="font-grotesk text-[40px] md:text-[60px] uppercase leading-none mb-12 md:mb-16">
               Class IX<br/><span className="text-cream/30">Anomaly</span>
             </h3>
             
             <div className="flex flex-col w-full border-t border-white/10">
                {[
                  { label: "Core Density", value: "Super-massive", desc: "Density readings exceed all known standard measurable limits within this sector." },
                  { label: "Luminescence", value: "Void-State", desc: "Subject actively absorbs surrounding light spectrums, appearing as a singularity." },
                  { label: "Temporal Shift", value: "Static Zero", desc: "Unaffected by local time dilation. Exists in a fixed temporal anchor." },
                  { label: "Origin Protocol", value: "Unknown", desc: "No matching algorithmic signatures found in the central database." }
                ].map((trait, i) => (
                  <div 
                    key={i} 
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="flex flex-col group cursor-crosshair border-b border-white/10 hover:border-neon transition-colors duration-500 py-6 relative overflow-hidden"
                  >
                    {/* subtle background hover effect */}
                    <div className="absolute inset-0 bg-white/[0.02] -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between relative z-10 gap-2 sm:gap-4">
                      <div className="font-mono text-[11px] text-cream/50 uppercase tracking-wider w-full sm:w-[120px] shrink-0">
                        [ {trait.label} ]
                      </div>
                      <div className="font-grotesk text-[24px] md:text-[32px] uppercase text-cream group-hover:text-neon transition-colors duration-300 leading-none text-left sm:text-right w-full">
                        {trait.value}
                      </div>
                    </div>
                    <div className="font-mono text-[12px] text-cream/40 uppercase mt-4 max-h-0 opacity-0 group-hover:max-h-[100px] group-hover:opacity-100 group-hover:mt-4 transition-all duration-500 ease-out pl-0 sm:pl-[120px] relative z-10">
                      {trait.desc}
                    </div>
                  </div>
                ))}
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<{ name: string; price: number } | null>(null);

  const [isBooted, setIsBooted] = useState(false);
  const [currentMode, setCurrentMode] = useState<'normal' | 'thermal' | 'wireframe'>('normal');
  const [gravityMode, setGravityMode] = useState<'attract' | 'repel'>('attract');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { playHover, playClick } = useAudioSynth();

  const openTerminal = (name: string, price: number) => {
    playClick();
    setSelectedTier({ name, price });
    setTerminalOpen(true);
  };

  if (!isBooted) {
    return <SystemPreloader onEnterOrbit={() => setIsBooted(true)} />;
  }

  return (
    <div className={currentMode === 'wireframe' ? 'hud-wireframe' : currentMode === 'thermal' ? 'hud-thermal' : ''}>
      <CanvasSpaceField mode={currentMode} gravityMode={gravityMode} />
      <InteractiveHud 
        currentMode={currentMode} 
        setMode={setCurrentMode} 
        gravityMode={gravityMode} 
        setGravityMode={setGravityMode} 
      />
      <TerminalConsole />

      <main className="w-full bg-[#010828] relative text-cream font-mono antialiased overflow-x-hidden">
        <TextureOverlay />
        <CustomCursor />

      {/* SECTION 1: HERO */}
      <section className="relative w-full min-h-screen rounded-b-[32px] overflow-hidden bg-[#010828]">
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4"
          autoPlay
          loop
          muted
          // @ts-expect-error React types don't include defaultMuted
          defaultMuted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#010828] via-transparent to-[#010828]/30 z-0 pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-[1831px] mx-auto px-6 lg:px-12 pt-8 pb-16 min-h-screen flex flex-col">
          <header className="grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center relative w-full z-30">
            <Magnetic>
              <a 
                href="#" 
                onMouseEnter={playHover}
                onClick={playClick}
                className="font-grotesk text-[1.25rem] uppercase tracking-wider hover:text-neon transition-colors duration-300 justify-self-start"
              >
                <TextScramble text="Orbis.Nft" triggerOnHover />
              </a>
            </Magnetic>
            
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 liquid-glass rounded-[28px] px-8 xl:px-[52px] py-[16px] xl:py-[24px] justify-self-center">
              {[
                { name: 'Homepage', href: '#' },
                { name: 'Gallery', href: '#gallery' },
                { name: 'Buy NFT', href: '#pricing' },
                { name: 'FAQ', href: '#faq' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <Magnetic key={item.name}>
                  <a 
                    href={item.href} 
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="font-grotesk text-[13px] uppercase tracking-wider hover:text-neon transition-colors duration-300"
                  >
                    <TextScramble text={item.name} triggerOnHover />
                  </a>
                </Magnetic>
              ))}
            </nav>

            {/* Desktop Connect Wallet Button */}
            <div className="hidden lg:flex items-center justify-self-end">
              <Magnetic>
                <button 
                  data-cursor-text="CONNECT" 
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="font-grotesk text-[13px] uppercase tracking-wider bg-neon text-[#010828] hover:bg-transparent hover:text-neon border border-neon rounded-full px-6 py-2.5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] font-bold cursor-pointer whitespace-nowrap"
                >
                  Connect Wallet
                </button>
              </Magnetic>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="lg:hidden justify-self-end">
              <button
                onClick={() => {
                  playClick();
                  setMobileMenuOpen(!mobileMenuOpen);
                }}
                onMouseEnter={playHover}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer text-cream"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </header>

          {/* Mobile Sliding Drawer Menu */}
          <div
            className={`fixed inset-0 z-[150] bg-[#010828]/98 backdrop-blur-lg flex flex-col px-8 py-10 transition-all duration-500 ease-in-out lg:hidden ${
              mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-10">
              <span className="font-grotesk text-[1.25rem] uppercase tracking-wider text-cream">
                Orbis.Nft
              </span>
              <button
                onClick={() => {
                  playClick();
                  setMobileMenuOpen(false);
                }}
                onMouseEnter={playHover}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer text-cream"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col gap-6 mb-12">
              {[
                { name: 'Homepage', href: '#' },
                { name: 'Gallery', href: '#gallery' },
                { name: 'Buy NFT', href: '#pricing' },
                { name: 'FAQ', href: '#faq' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    playClick();
                    setMobileMenuOpen(false);
                  }}
                  onMouseEnter={playHover}
                  className="font-grotesk text-[24px] uppercase tracking-wider hover:text-neon transition-colors duration-300"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-6">
              <button
                data-cursor-text="CONNECT"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setMobileMenuOpen(false);
                }}
                className="w-full font-grotesk text-[16px] uppercase tracking-wider bg-neon text-[#010828] hover:bg-transparent hover:text-neon border border-neon rounded-full py-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] font-bold cursor-pointer text-center"
              >
                Connect Wallet
              </button>
              
              <div className="flex justify-center gap-6 mt-4">
                <a href="#" className="text-cream/60 hover:text-neon transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-cream/60 hover:text-neon transition-colors"><Github size={20} /></a>
                <a href="#" className="text-cream/60 hover:text-neon transition-colors"><Mail size={20} /></a>
              </div>
            </div>
          </div>

          <div className="flex-grow flex flex-col justify-center relative w-full pt-20">
            <div className="relative w-full max-w-[780px] lg:ml-32">
              <h1 className="font-grotesk text-[40px] sm:text-[60px] md:text-[75px] lg:text-[90px] uppercase leading-[1.05] md:leading-[1] m-0">
                Beyond earth<br />
                and ( its ) familiar boundaries
              </h1>
              
              <div className="absolute right-0 sm:-right-8 lg:-right-32 top-[-20px] md:top-auto md:bottom-[70%] font-condiment text-[24px] sm:text-[36px] md:text-[48px] text-neon mix-blend-exclusion opacity-90 -rotate-1 whitespace-nowrap normal-case">
                Nft collection
              </div>
            </div>
          </div>

          {/* Vertical Social Icons on the bottom right of Hero */}
          <div className="absolute right-6 lg:right-12 bottom-12 md:bottom-24 lg:bottom-32 flex flex-col gap-4 z-20">
            <Magnetic>
              <button 
                onMouseEnter={playHover}
                onClick={playClick}
                className="group w-[48px] h-[48px] md:w-[56px] md:h-[56px] liquid-glass flex items-center justify-center rounded-[12px] md:rounded-[16px] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 cursor-pointer"
              >
                <Mail size={20} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </Magnetic>
            <Magnetic>
              <button 
                onMouseEnter={playHover}
                onClick={playClick}
                className="group w-[48px] h-[48px] md:w-[56px] md:h-[56px] liquid-glass flex items-center justify-center rounded-[12px] md:rounded-[16px] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 cursor-pointer"
              >
                <Twitter size={20} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </Magnetic>
            <Magnetic>
              <button 
                onMouseEnter={playHover}
                onClick={playClick}
                className="group w-[48px] h-[48px] md:w-[56px] md:h-[56px] liquid-glass flex items-center justify-center rounded-[12px] md:rounded-[16px] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 cursor-pointer"
              >
                <Github size={20} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* MARQUEE DIVIDER */}
      <DoubleMarqueeDivider />

      {/* SECTION 2: ABOUT / INTRO */}
      <section className="relative w-full min-h-screen bg-[#010828]">
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4"
          autoPlay
          loop
          muted
          // @ts-expect-error React types don't include defaultMuted
          defaultMuted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#010828] via-transparent to-[#010828] opacity-90 z-0 pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-[1831px] mx-auto px-6 lg:px-12 py-[64px] md:py-[96px] min-h-screen flex flex-col justify-between">
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16 w-full">
            <div className="relative inline-block mt-12 lg:mt-0">
              <h2 className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase leading-none m-0 max-w-max">
                <TextScramble text="HELLO!" delay={200} /><br />
                <TextScramble text="I'M ORBIS" delay={400} />
              </h2>
            </div>
            
            <p className="font-mono text-[14px] sm:text-[16px] uppercase max-w-[266px] leading-relaxed self-start lg:mt-auto opacity-90">
              A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
            </p>
          </div>

          <div className="flex flex-row justify-between gap-8 mt-24 md:mt-32 uppercase w-full">
            <div className="flex flex-col gap-6 w-full max-w-[400px]">
              <p className="font-mono text-[11px] sm:text-[14px] leading-relaxed text-cream/30 lg:text-cream lg:opacity-10 lg:text-[16px]">
                A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
              </p>
              <p className="font-mono text-[11px] sm:text-[14px] leading-relaxed text-cream/30 lg:text-cream lg:opacity-10 lg:text-[16px]">
                A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
              </p>
            </div>
            <div className="hidden lg:flex flex-col gap-6 w-full max-w-[400px]">
              <p className="font-mono leading-relaxed text-cream opacity-10 text-[16px]">
                A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
              </p>
              <p className="font-mono leading-relaxed text-cream opacity-10 text-[16px]">
                A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NFT COLLECTION GRID */}
      <GallerySection />

      {/* SECTION 3.5: PRICING / TIERS */}
      <section id="pricing" className="w-full bg-[#010828] relative px-6 lg:px-12 py-[64px] md:py-[120px]">
        <div className="w-full max-w-[1831px] mx-auto flex flex-col gap-12 md:gap-20">
          
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-10">
            <h2 className="m-0 leading-[1.05] relative">
              <div className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase">
                <TextScramble text="ENTRY" delay={150} />
              </div>
              <div className="ml-12 md:ml-24 lg:ml-32 flex gap-4 uppercase relative z-10">
                <span className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] mt-1 sm:mt-2">
                  <TextScramble text="PROTOCOLS" delay={300} />
                </span>
              </div>
              <div className="absolute right-[-20%] sm:right-0 md:-right-20 top-0 md:top-[-30%] font-condiment text-[36px] sm:text-[48px] md:text-[68px] text-neon mix-blend-exclusion -rotate-2 whitespace-nowrap normal-case z-20">
                Pricing tiers
              </div>
            </h2>

            <p className="font-mono text-[14px] uppercase max-w-[300px] leading-relaxed opacity-80 md:text-right">
              Secure your coordinates. Multiple entry points available for the upcoming transmission.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
            <PricingCard
              title="Voyager Pass"
              price={0.05}
              perks={[
                { text: "1x Random Space Object", active: true },
                { text: "Standard terminal access", active: true },
                { text: "No governance voting", active: false }
              ]}
              buttonText="Acquire"
              onAcquire={() => openTerminal('Voyager Pass', 0.05)}
              playHover={playHover}
            />

            <PricingCard
              title="Navigator Pass"
              price={0.15}
              perks={[
                { text: "3x Guaranteed Objects", active: true },
                { text: "Elevated terminal access", active: true },
                { text: "Sector voting rights", active: true }
              ]}
              highlighted={true}
              buttonText="Acquire"
              onAcquire={() => openTerminal('Navigator Pass', 0.15)}
              playHover={playHover}
            />

            <PricingCard
              title="Commander Pass"
              price={0.50}
              perks={[
                { text: "10x Guaranteed Objects", active: true, highlightColor: "text-[#b724ff]" },
                { text: "Root terminal access", active: true, highlightColor: "text-[#b724ff]" },
                { text: "Council voting rights", active: true, highlightColor: "text-[#b724ff]" },
                { text: "1x Physical Artifact", active: true, highlightColor: "text-[#b724ff]" }
              ]}
              buttonText="Acquire"
              onAcquire={() => openTerminal('Commander Pass', 0.50)}
              playHover={playHover}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3.6: TRANSMISSION LOG */}
      <TransmissionLog />

      {/* SECTION 3.65: ANATOMY OF AN OBJECT */}
      <ArtifactAnatomy />

      {/* SECTION 3.7: THE ARCHIVE (FAQ) */}
      <TheArchive />

      {/* SECTION 4: CTA / FINAL SECTION */}
      <section id="contact" className="relative w-full overflow-hidden bg-[#010828] min-h-[450px] sm:min-h-[550px] lg:min-h-[80vh] py-16 md:py-24 flex items-center justify-center">
        <div className="absolute inset-0 bg-[#010828] z-0" />
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
          autoPlay
          loop
          muted
          // @ts-expect-error React types don't include defaultMuted
          defaultMuted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-80 z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#010828] via-transparent to-[#010828] z-0 pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-[1831px] mx-auto px-6 flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-12">
          
          <div className="liquid-glass rounded-xl sm:rounded-2xl flex flex-row lg:flex-col self-start lg:self-auto gap-0.5 overflow-hidden border border-white/10">
            <Magnetic>
              <button 
                onMouseEnter={playHover}
                onClick={playClick}
                className="group w-12 h-12 sm:w-16 sm:h-16 lg:w-[16.77rem] lg:h-[4.5rem] flex items-center justify-center hover:bg-neon/10 hover:shadow-[0_0_30px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 border-r lg:border-r-0 lg:border-b border-white/10 shrink-0 cursor-pointer"
              >
                <Mail className="w-4 h-4 sm:w-6 sm:h-6 text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </Magnetic>
            <Magnetic>
              <button 
                onMouseEnter={playHover}
                onClick={playClick}
                className="group w-12 h-12 sm:w-16 sm:h-16 lg:w-[16.77rem] lg:h-[4.5rem] flex items-center justify-center hover:bg-neon/10 hover:shadow-[0_0_30px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 border-r lg:border-r-0 lg:border-b border-white/10 shrink-0 cursor-pointer"
              >
                <Twitter className="w-4 h-4 sm:w-6 sm:h-6 text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </Magnetic>
            <Magnetic>
              <button 
                onMouseEnter={playHover}
                onClick={playClick}
                className="group w-12 h-12 sm:w-16 sm:h-16 lg:w-[16.77rem] lg:h-[4.5rem] flex items-center justify-center hover:bg-neon/10 hover:shadow-[0_0_30px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 shrink-0 cursor-pointer"
              >
                <Github className="w-4 h-4 sm:w-6 sm:h-6 text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </Magnetic>
          </div>

          <div className="flex flex-col items-end text-right w-full lg:w-auto">
            <div className="relative inline-block text-left w-full max-w-max pr-0">
              <span className="absolute -top-7 sm:-top-14 lg:-top-[70px] left-0 font-condiment text-[24px] sm:text-[36px] md:text-[48px] lg:text-[68px] text-neon mix-blend-exclusion z-20 normal-case w-max">
                Go beyond
              </span>
              
              <h2 className="font-grotesk text-[24px] sm:text-[36px] md:text-[48px] lg:text-[60px] uppercase leading-[1.05] text-left pt-6 sm:pt-10 lg:pt-14">
                <div className="mb-2 sm:mb-4 lg:mb-6"><TextScramble text="JOIN US." delay={100} /></div>
                <div className="mb-2 sm:mb-4 lg:mb-6"><TextScramble text="REVEAL WHAT'S HIDDEN." delay={200} /></div>
                <div className="mb-2 sm:mb-4 lg:mb-6"><TextScramble text="DEFINE WHAT'S NEXT." delay={300} /></div>
                <div><TextScramble text="FOLLOW THE SIGNAL." delay={400} /></div>
              </h2>
            </div>
          </div>

        </div>
      </section>

      {terminalOpen && (
        <MintTerminalModal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          tier={selectedTier}
        />
      )}
      </main>
    </div>
  );
}
