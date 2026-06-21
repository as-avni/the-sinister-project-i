"use client";

import React from 'react';
import Image from 'next/image';
import { Mail, Globe, Share2, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black/60 backdrop-blur-2xl border-t border-white/5 pt-32 pb-12 mt-16">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-4">
            <div className="h-16 w-auto mb-6 logo-glow flex items-center relative">
              <div className="w-16 h-16 relative">
                 <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD4zWneaypIbQC2fvCaCySaO5IW9kuW3pBr7zzmXz1PM1UkUSMQCUrd9_27dCQpdU9pqhhRVfoPeW30QtTMKez1F2WGUPuA8cjZMYBH3joh6uU_L3VNgal7CEIRWO9xb1dDgE1Id0LKEgd7x89ptG2AyjdvtzzwnelTSbIydVyOkKOYS7UnICsQtXKNJ7x4arhdVznDZ-SFaST1Fuha_Yvp2ZrOSAp7Jc0RP1thREXlo0e6yoArZ2OJsoqH_mzQBcCXDIacSmcp8Q" 
                  alt="SINISTER" 
                  fill
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-headline-md text-inferno-orange uppercase ml-4 inline-block text-xl">THE SINISTER PROJECT</span>
            </div>
            
            <p className="text-[#e6beb2] mb-8 max-w-sm">The Sinister Project is a global collective redefining production standards. We build worlds for the bold.</p>
            
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-white hover:border-inferno-orange hover:text-inferno-orange hover:bg-white/5 transition-all">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-white hover:border-inferno-orange hover:text-inferno-orange hover:bg-white/5 transition-all">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-white hover:border-inferno-orange hover:text-inferno-orange hover:bg-white/5 transition-all">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-label-caps text-[14px] text-inferno-orange mb-6 uppercase">EXPLORE</h4>
            <ul className="space-y-4 font-body-md text-[#e6beb2]">
              {['Manifesto', 'Artist Portal', 'Press Kit', 'Careers'].map(link => (
                <li key={link}><a href="#" className="hover:text-inferno-orange hover:translate-x-1 inline-block transition-all">{link}</a></li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-label-caps text-[14px] text-inferno-orange mb-6 uppercase">SUPPORT</h4>
            <ul className="space-y-4 font-body-md text-[#e6beb2]">
              {['Privacy Policy', 'Terms of Service', 'Contact Log', 'Ticketing FAQ'].map(link => (
                <li key={link}><a href="#" className="hover:text-inferno-orange hover:translate-x-1 inline-block transition-all">{link}</a></li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-4">
            <h4 className="font-label-caps text-[14px] text-inferno-orange mb-6 uppercase">INITIATE CONNECTION</h4>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("CONNECTION INITIALIZED."); }}>
              <div className="relative">
                <input 
                  type="email" 
                  required 
                  placeholder="EMAIL ADDRESS" 
                  className="w-full bg-black/40 border-0 border-b border-white/20 focus:ring-0 focus:border-inferno-orange py-4 px-0 placeholder:text-[#353534] text-white transition-all outline-none"
                />
                <button type="submit" className="absolute right-0 bottom-4 text-inferno-orange hover:translate-x-2 transition-transform">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <p className="text-[10px] font-code-sm text-[#353534] uppercase tracking-widest">Join the transmission list for exclusive access to underground phases.</p>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-label-caps text-[10px] text-[#353534]">© 2024 THE SINISTER PROJECT. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-2 group cursor-crosshair">
            <span className="w-2 h-2 rounded-full bg-inferno-orange animate-pulse"></span>
            <span className="font-code-sm text-[10px] text-[#353534] group-hover:text-inferno-orange transition-colors uppercase">SERVER STATUS: OPTIMAL</span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
