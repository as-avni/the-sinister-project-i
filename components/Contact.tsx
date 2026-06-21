"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('TRANSMISSION SENT.');
  };

  return (
    <section id="contact" className="py-32 px-4 md:px-16 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="font-display-lg text-4xl md:text-7xl lg:text-8xl uppercase leading-none mb-6 text-white text-wrap">
              GET IN <br /><span className="text-stroke-inferno">TOUCH</span>
            </h2>
            <div className="w-24 h-1 bg-inferno-orange"></div>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="font-code-sm text-[#353534] uppercase">Headquarters Coordinates</p>
              <p className="font-label-caps text-2xl text-white">51.5074° N, 0.1278° W</p>
            </div>
            <p className="font-body-lg text-[#e6beb2] leading-relaxed max-w-md">
              Ready to initiate a transmission? Our collective is available for high-frequency collaborations and disruptive production inquiries.
            </p>
          </div>
        </div>
        
        <div className="lg:col-span-7 glass-panel p-8 md:p-12 border border-white/5">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <label className="font-code-sm text-[10px] text-inferno-orange uppercase tracking-widest block mb-2">Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="IDENTIFY YOURSELF" 
                  className="w-full bg-white/5 border-0 border-b border-white/20 focus:border-inferno-orange focus:ring-0 py-4 px-3 text-white placeholder:text-[#353534]/50 transition-all outline-none"
                />
              </div>
              <div className="relative">
                <label className="font-code-sm text-[10px] text-inferno-orange uppercase tracking-widest block mb-2">Email</label>
                <input 
                  type="email" 
                  required 
                  placeholder="COMMUNICATION CHANNEL" 
                  className="w-full bg-white/5 border-0 border-b border-white/20 focus:border-inferno-orange focus:ring-0 py-4 px-3 text-white placeholder:text-[#353534]/50 transition-all outline-none"
                />
              </div>
            </div>
            
            <div className="relative">
              <label className="font-code-sm text-[10px] text-inferno-orange uppercase tracking-widest block mb-2">Message</label>
              <textarea 
                required 
                rows={4} 
                placeholder="ENCODE YOUR MESSAGE..." 
                className="w-full bg-white/5 border-0 border-b border-white/20 focus:border-inferno-orange focus:ring-0 py-4 px-3 text-white placeholder:text-[#353534]/50 transition-all resize-none outline-none"
              ></textarea>
            </div>
            
            <button type="submit" className="group flex items-center gap-4 bg-inferno-orange text-black px-10 py-5 font-label-caps text-sm uppercase tracking-widest hover:bg-white transition-all">
              <span>SEND TRANSMISSION</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
