"use client";

import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  const [readout, setReadout] = useState('40.7940 // TUNING');
  
  useEffect(() => {
    const interval = setInterval(() => {
        const num1 = (Math.random() * 100).toFixed(4);
        const statusCodes = ['NORMAL', 'OPTIMAL', 'TUNING', 'STABLE'];
        const status = statusCodes[Math.floor(Math.random() * statusCodes.length)];
        setReadout(`${num1} // ${status}`);
    }, 250);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-4 md:px-16 pt-24 overflow-hidden">
      <div className="absolute right-0 top-0 h-full w-1/3 border-l border-white/5 bg-white/5 backdrop-blur-sm hidden lg:block"></div>
      
      <div className="absolute right-[10%] top-1/4 vertical-text font-label-caps text-white/10 text-9xl select-none hidden lg:block">
        SINISTER SYSTEM
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 space-y-8 hud-container p-4 md:p-8">
          <div className="hud-corner hud-tl"></div>
          <div className="hud-corner hud-tr"></div>
          <div className="hud-corner hud-bl"></div>
          <div className="hud-corner hud-br"></div>
          
          <div className="ticker-wrap mb-4">
            <div className="animate-ticker inline-block font-code-sm text-[10px] md:text-xs text-inferno-orange uppercase tracking-widest whitespace-nowrap">
              SYSTEM INITIALIZATION SEQUENCE INITIATED // LOAD BALANCING... 99.9% // SENSORY OVERRIDE ACTIVE // CHAOS PARAMETERS LOCKED // FREQUENCY TUNING... OPTIMAL // AWAITING FURTHER COMMANDS //
            </div>
          </div>
          
          <div className="space-y-4 relative z-10">
            <div className="flex flex-wrap justify-between items-end gap-4 border-b border-white/10 pb-4">
              <span className="font-label-caps text-[14px] text-inferno-orange tracking-[0.5em] uppercase block animate-flicker">ESTABLISHED 2024</span>
              <div className="text-right">
                <span className="font-code-sm text-[10px] text-[#353534] uppercase block mb-1">SYS_CORE_TEMP</span>
                <span className="font-code-sm text-xs text-white bg-inferno-orange/20 px-2 py-1 border border-inferno-orange/50">
                  {readout}
                </span>
              </div>
            </div>
            
            <motion.h1 
              className="font-display-lg text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] md:leading-[0.9] uppercase text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="glitch-text block" data-text="WHERE CHAOS">WHERE CHAOS</span>
              <span className="text-stroke-inferno inferno-glow glitch-text block" data-text="FINDS MEANING">FINDS MEANING</span>
            </motion.h1>
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-12 relative z-10">
            <div className="max-w-md">
              <p className="font-body-lg text-[#e6beb2] leading-relaxed border-l-2 border-inferno-orange pl-4 bg-gradient-to-r from-inferno-orange/10 to-transparent py-2">
                Architecture of the underworld. A production collective engineering high-frequency experiences and disruptive sensory narratives for the global avant-garde.
              </p>
            </div>
            
            <div className="flex flex-col gap-6 w-full md:w-auto">
              <a href="#events" className="group relative px-10 py-5 bg-inferno-orange text-black font-label-caps text-sm uppercase tracking-widest overflow-hidden transition-all hover:shadow-[0_0_50px_rgba(255,77,0,0.4)] text-center block">
                <span className="relative z-10">ENTER THE VOID</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </a>
              <a href="#about" className="px-10 py-5 border border-white/20 text-white font-label-caps text-sm uppercase tracking-widest hover:bg-white/5 transition-all flex items-center justify-between group">
                THE MANIFESTO
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform ml-2" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-4 hidden lg:flex flex-col justify-end h-full pb-20 border-l border-white/10 pl-12">
          <div className="space-y-12">
            <div className="space-y-2">
              <p className="font-code-sm text-[#353534] uppercase">Current Status</p>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-inferno-orange animate-pulse"></div>
                <p className="font-label-caps text-[14px] text-white">OPERATIONAL // PHASE_01</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="font-code-sm text-[#353534] uppercase">Coordinates</p>
              <p className="font-label-caps text-[14px] text-white">51.5074° N, 0.1278° W</p>
            </div>
            
            <div className="space-y-4 pt-8">
              <div className="h-[1px] w-full bg-gradient-to-r from-inferno-orange to-transparent"></div>
              <p className="font-code-sm text-xs text-[#e6beb2]/60 leading-tight">
                SYSTEM_INIT: VOID_ARCHIVE.01<br/>
                REFINING_CHAOS_PARAMETERS...<br/>
                SENSORY_INPUT: OPTIMAL
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce">
        <span className="font-code-sm text-[10px] text-[#353534] uppercase tracking-widest">SCROLL_TO_DESCEND</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-inferno-orange to-transparent"></div>
      </div>
    </section>
  );
}
