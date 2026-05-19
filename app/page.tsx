'use client';

import React, { useState } from 'react';
import { Mail, Twitter, Github, ChevronRight, Plus, Minus } from 'lucide-react';
import Image from 'next/image';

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

const SocialIconsMobile = () => (
  <div className="flex lg:hidden justify-center gap-4 mt-8 z-20 relative">
    <button className="group w-[56px] h-[56px] liquid-glass flex items-center justify-center rounded-[1rem] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300">
      <Mail size={20} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
    </button>
    <button className="group w-[56px] h-[56px] liquid-glass flex items-center justify-center rounded-[1rem] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300">
      <Twitter size={20} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
    </button>
    <button className="group w-[56px] h-[56px] liquid-glass flex items-center justify-center rounded-[1rem] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300">
      <Github size={20} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
    </button>
  </div>
);

const NFTCard = ({ url, score }: { url: string; score: string }) => (
  <div className="liquid-glass rounded-[32px] p-[18px] hover:bg-white/10 transition group cursor-pointer">
    <div className="relative w-full pb-[100%] rounded-[24px] overflow-hidden">
      <video
        src={url}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute left-4 right-4 bottom-4 liquid-glass rounded-[20px] px-5 py-4 flex items-center justify-between">
        <div className="flex flex-col uppercase">
          <span className="text-[11px] text-cream/70">RARITY SCORE:</span>
          <span className="font-mono text-[16px] text-cream font-bold">{score}</span>
        </div>
        <button className="w-[48px] h-[48px] rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] flex items-center justify-center shadow-[0_10px_20px_rgba(168,85,247,0.5)] group-hover:scale-110 transition shrink-0">
          <ChevronRight size={20} className="text-white ml-0.5" />
        </button>
      </div>
    </div>
  </div>
);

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
            <div key={i} className="liquid-glass rounded-[24px] overflow-hidden transition-all duration-300 cursor-pointer border border-white/5 hover:border-white/10" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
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
                 <div key={i} className="flex flex-col group cursor-crosshair border-b border-white/10 hover:border-neon transition-colors duration-500 py-6 relative overflow-hidden">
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
  return (
    <main className="w-full bg-[#010828] relative text-cream font-mono antialiased overflow-x-hidden">
      <TextureOverlay />

      {/* SECTION 1: HERO */}
      <section className="relative w-full min-h-screen rounded-b-[32px] overflow-hidden bg-[#010828]">
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#010828] via-transparent to-[#010828]/30 z-0 pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-[1831px] mx-auto px-6 lg:px-12 pt-8 pb-16 min-h-screen flex flex-col">
          <header className="flex justify-between items-center relative w-full">
            <a href="#" className="font-grotesk text-[1.25rem] uppercase tracking-wider shrink-0 hover:text-neon transition-colors duration-300">
              Orbis.Nft
            </a>
            
            <nav className="hidden lg:flex items-center gap-8 liquid-glass rounded-[28px] px-[52px] py-[24px] absolute left-1/2 -translate-x-1/2">
              {[
                { name: 'Homepage', href: '#' },
                { name: 'Gallery', href: '#gallery' },
                { name: 'Buy NFT', href: '#pricing' },
                { name: 'FAQ', href: '#faq' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <a key={item.name} href={item.href} className="font-grotesk text-[13px] uppercase tracking-wider hover:text-neon transition-colors duration-300">
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Desktop Glowing Social Icons inside header on the right */}
            <div className="hidden lg:flex items-center gap-3">
              <button className="group w-[48px] h-[48px] liquid-glass flex items-center justify-center rounded-[12px] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300">
                <Mail size={18} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
              <button className="group w-[48px] h-[48px] liquid-glass flex items-center justify-center rounded-[12px] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300">
                <Twitter size={18} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
              <button className="group w-[48px] h-[48px] liquid-glass flex items-center justify-center rounded-[12px] hover:bg-neon/10 hover:shadow-[0_0_20px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300">
                <Github size={18} className="text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </div>

            <div className="lg:hidden w-[80px]" /> {/* Spacer for mobile header flex balance */}
          </header>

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
            
            <SocialIconsMobile />
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT / INTRO */}
      <section className="relative w-full min-h-screen bg-[#010828]">
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#010828] via-transparent to-[#010828] opacity-90 z-0 pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-[1831px] mx-auto px-6 lg:px-12 py-[64px] md:py-[96px] min-h-screen flex flex-col justify-between">
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16 w-full">
            <div className="relative inline-block mt-12 lg:mt-0">
              <h2 className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase leading-none m-0 max-w-max">
                Hello!<br />
                I&apos;m orbis
              </h2>
            </div>
            
            <p className="font-mono text-[14px] sm:text-[16px] uppercase max-w-[266px] leading-relaxed self-start lg:mt-auto opacity-90">
              A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
            </p>
          </div>

          <div className="flex flex-row justify-between gap-8 mt-24 md:mt-32 uppercase w-full">
            <div className="flex flex-col gap-6 w-full max-w-[400px]">
              <p className="font-mono text-[11px] sm:text-[14px] leading-relaxed text-[#010828] md:text-[#010828] lg:text-cream lg:opacity-10 lg:text-[16px]">
                A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
              </p>
              <p className="font-mono text-[11px] sm:text-[14px] leading-relaxed text-[#010828] md:text-[#010828] lg:text-cream lg:opacity-10 lg:text-[16px]">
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
      <section id="gallery" className="w-full bg-[#010828] relative px-6 lg:px-12 py-[64px] md:py-[120px]">
        <div className="w-full max-w-[1831px] mx-auto flex flex-col gap-12 md:gap-20">
          
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-10">
            <h2 className="m-0 leading-[1.05]">
              <div className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase">
                Collection of
              </div>
              <div className="ml-12 md:ml-24 lg:ml-32 flex gap-4 uppercase">
                <span className="font-condiment text-[36px] sm:text-[48px] md:text-[56px] lg:text-[68px] text-neon normal-case lowercase pr-2 leading-none">Space</span>
                <span className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] mt-1 sm:mt-2">objects</span>
              </div>
            </h2>

            <button className="group flex flex-col items-start md:items-end justify-center w-max">
              <div className="flex items-center gap-2 lg:gap-4 uppercase font-grotesk cursor-pointer">
                <span className="text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] leading-none mb-1">SEE</span>
                <div className="flex flex-col items-start leading-[0.9] text-[20px] sm:text-[24px] lg:text-[36px]">
                  <span>ALL</span>
                  <span>CREATORS</span>
                </div>
              </div>
              <div className="w-[80%] h-[6px] lg:h-[10px] bg-neon mt-2 group-hover:w-full transition-all duration-300 ml-auto" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
            <NFTCard url="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4" score="8.7/10" />
            <NFTCard url="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4" score="9/10" />
            <NFTCard url="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4" score="8.2/10" />
          </div>

        </div>
      </section>

      {/* SECTION 3.5: PRICING / TIERS */}
      <section id="pricing" className="w-full bg-[#010828] relative px-6 lg:px-12 py-[64px] md:py-[120px]">
        <div className="w-full max-w-[1831px] mx-auto flex flex-col gap-12 md:gap-20">
          
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-10">
            <h2 className="m-0 leading-[1.05] relative">
              <div className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] uppercase">
                ENTRY
              </div>
              <div className="ml-12 md:ml-24 lg:ml-32 flex gap-4 uppercase relative z-10">
                <span className="font-grotesk text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px] mt-1 sm:mt-2">PROTOCOLS</span>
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
            {/* TIER 1 */}
            <div className="liquid-glass rounded-[32px] p-8 md:p-10 flex flex-col relative group hover:bg-white/10 transition-colors duration-500 mt-8 md:mt-0">
              <h3 className="font-grotesk text-[24px] uppercase text-cream/70 tracking-wide">Voyager Pass</h3>
              <div className="font-grotesk text-[48px] lg:text-[64px] uppercase leading-none mt-4 mb-8 flex items-baseline gap-2">
                0.05 <span className="text-[20px] lg:text-[28px] text-cream/50">ETH</span>
              </div>
              
              <div className="w-full h-[1px] bg-white/10 mb-8" />
              
              <ul className="flex flex-col gap-5 font-mono text-[13px] uppercase text-cream/80 flex-grow mb-12">
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-neon shrink-0 mt-0.5" /> 1x Random Space Object</li>
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-neon shrink-0 mt-0.5" /> Standard terminal access</li>
                <li className="flex items-start gap-4 opacity-40"><ChevronRight size={16} className="text-neon shrink-0 mt-0.5" /> No governance voting</li>
              </ul>
              
              <button className="w-full liquid-glass rounded-[20px] py-4 font-grotesk text-[20px] uppercase group-hover:text-neon transition">
                Acquire
              </button>
            </div>

            {/* TIER 2 (Highlighted) */}
            <div className="liquid-glass rounded-[32px] p-8 md:p-10 flex flex-col relative group transition-colors duration-500 scale-100 md:scale-[1.05] z-10 border border-neon/20 shadow-[0_0_40px_rgba(111,255,0,0.05)] bg-white/[0.03] md:-mt-4">
              <h3 className="font-grotesk text-[24px] uppercase text-neon tracking-wide">Navigator Pass</h3>
              <div className="font-grotesk text-[48px] lg:text-[64px] uppercase leading-none mt-4 mb-8 flex items-baseline gap-2">
                0.15 <span className="text-[20px] lg:text-[28px] text-cream/50">ETH</span>
              </div>
              
              <div className="w-full h-[1px] bg-white/10 mb-8" />
              
              <ul className="flex flex-col gap-5 font-mono text-[13px] uppercase text-cream/80 flex-grow mb-12">
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-neon shrink-0 mt-0.5" /> 3x Guaranteed Objects</li>
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-neon shrink-0 mt-0.5" /> Elevated terminal access</li>
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-neon shrink-0 mt-0.5" /> Sector voting rights</li>
              </ul>
              
              <button className="w-full bg-neon text-[#010828] rounded-[20px] py-4 font-grotesk text-[20px] uppercase hover:bg-white transition shadow-[0_0_20px_rgba(111,255,0,0.3)]">
                Acquire
              </button>
            </div>

            {/* TIER 3 */}
            <div className="liquid-glass rounded-[32px] p-8 md:p-10 flex flex-col relative group hover:bg-white/10 transition-colors duration-500 mt-8 md:mt-0">
              <h3 className="font-grotesk text-[24px] uppercase text-cream/70 tracking-wide">Commander Pass</h3>
              <div className="font-grotesk text-[48px] lg:text-[64px] uppercase leading-none mt-4 mb-8 flex items-baseline gap-2">
                0.50 <span className="text-[20px] lg:text-[28px] text-cream/50">ETH</span>
              </div>
              
              <div className="w-full h-[1px] bg-white/10 mb-8" />
              
              <ul className="flex flex-col gap-5 font-mono text-[13px] uppercase text-cream/80 flex-grow mb-12">
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-[#b724ff] shrink-0 mt-0.5" /> 10x Guaranteed Objects</li>
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-[#b724ff] shrink-0 mt-0.5" /> Root terminal access</li>
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-[#b724ff] shrink-0 mt-0.5" /> Council voting rights</li>
                <li className="flex items-start gap-4"><ChevronRight size={16} className="text-[#b724ff] shrink-0 mt-0.5" /> 1x Physical Artifact</li>
              </ul>
              
              <button className="w-full liquid-glass rounded-[20px] py-4 font-grotesk text-[20px] uppercase group-hover:text-[#b724ff] transition">
                Acquire
              </button>
            </div>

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
      <section id="contact" className="relative w-full overflow-hidden bg-[#010828]">
        <div className="absolute inset-0 bg-[#010828] z-0" />
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto block opacity-80 relative z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#010828] via-transparent to-[#010828] z-0 pointer-events-none" />
        
        <div className="absolute inset-0 w-full h-full z-10 flex flex-col justify-center">
          <div className="w-full max-w-[1831px] mx-auto px-6 relative h-full flex flex-col justify-center">
            
            <div className="absolute right-6 lg:right-0 lg:pr-[20%] flex flex-col items-end text-right">
              <div className="relative inline-block text-left w-full max-w-max pr-0 lg:pl-[15%]">
                <span className="absolute -top-10 sm:-top-16 lg:-top-[70px] left-0 font-condiment text-[17px] sm:text-[36px] md:text-[48px] lg:text-[68px] text-neon mix-blend-exclusion z-20 normal-case w-max">
                  Go beyond
                </span>
                
                <h2 className="font-grotesk text-[16px] sm:text-[32px] md:text-[44px] lg:text-[60px] uppercase leading-[1.05] text-left">
                  <div className="mb-4 sm:mb-8 lg:mb-12">JOIN US.</div>
                  <div>REVEAL WHAT&apos;S HIDDEN.</div>
                  <div>DEFINE WHAT&apos;S NEXT.</div>
                  <div>FOLLOW THE SIGNAL.</div>
                </h2>
              </div>
            </div>

            <div className="absolute left-[8%] bottom-[12%] sm:bottom-[15%] lg:bottom-[20%] liquid-glass rounded-[0.5rem] sm:rounded-[1rem] lg:rounded-[1.25rem] flex flex-col">
              <button className="group w-[14vw] h-[14vw] sm:w-[5.5rem] sm:h-[5.5rem] md:w-[10.78125rem] lg:w-[16.77rem] lg:h-[4.5rem] flex items-center justify-center hover:bg-neon/10 hover:shadow-[0_0_30px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 border-b border-white/10 shrink-0">
                <Mail className="w-4 h-4 sm:w-6 sm:h-6 text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
              <button className="group w-[14vw] h-[14vw] sm:w-[5.5rem] sm:h-[5.5rem] md:w-[10.78125rem] lg:w-[16.77rem] lg:h-[4.5rem] flex items-center justify-center hover:bg-neon/10 hover:shadow-[0_0_30px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 border-b border-white/10 shrink-0">
                <Twitter className="w-4 h-4 sm:w-6 sm:h-6 text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
              <button className="group w-[14vw] h-[14vw] sm:w-[5.5rem] sm:h-[5.5rem] md:w-[10.78125rem] lg:w-[16.77rem] lg:h-[4.5rem] flex items-center justify-center hover:bg-neon/10 hover:shadow-[0_0_30px_rgba(111,255,0,0.45)] hover:border-neon/30 hover:backdrop-blur-md transition-all duration-300 shrink-0">
                <Github className="w-4 h-4 sm:w-6 sm:h-6 text-cream group-hover:text-neon group-hover:scale-110 transition-all duration-300" />
              </button>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
