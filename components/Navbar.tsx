import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function Navbar() {
  return (
    <nav id="main-nav" className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-500 py-4">
      <div className="flex justify-between items-center px-4 md:px-16 max-w-screen-2xl mx-auto">
        <div className="h-12 w-auto cursor-pointer logo-glow flex items-center">
          <div className="relative w-12 h-12">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD4zWneaypIbQC2fvCaCySaO5IW9kuW3pBr7zzmXz1PM1UkUSMQCUrd9_27dCQpdU9pqhhRVfoPeW30QtTMKez1F2WGUPuA8cjZMYBH3joh6uU_L3VNgal7CEIRWO9xb1dDgE1Id0LKEgd7x89ptG2AyjdvtzzwnelTSbIydVyOkKOYS7UnICsQtXKNJ7x4arhdVznDZ-SFaST1Fuha_Yvp2ZrOSAp7Jc0RP1thREXlo0e6yoArZ2OJsoqH_mzQBcCXDIacSmcp8Q" 
              alt="SINISTER" 
              fill
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-headline-md text-inferno-orange uppercase ml-4 hidden md:inline-block">
            THE SINISTER PROJECT
          </span>
        </div>
        
        <div className="hidden md:flex gap-8">
          {['Shows', 'Events', 'About', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="font-label-caps text-[14px] text-on-surface hover:text-inferno-orange transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>
        
        <button className="bg-inferno-orange text-black px-4 md:px-6 py-2 font-label-caps text-xs md:text-[14px] hover:bg-white transition-colors active:scale-95 duration-200">
          GET TICKETS
        </button>
      </div>
    </nav>
  );
}
