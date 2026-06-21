import React from 'react';
import Image from 'next/image';

export function Philosophy() {
  return (
    <section id="about" className="py-32 px-4 md:px-16 max-w-screen-2xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
      <div className="space-y-8 md:space-y-12 bg-black/40 backdrop-blur-md p-8 md:p-12 border border-white/5">
        <div>
          <h2 className="font-headline-lg text-3xl md:text-5xl mb-6 uppercase">THE PHILOSOPHY</h2>
          <div className="w-24 h-1 bg-inferno-orange"></div>
        </div>
        
        <p className="font-body-lg text-[#e6beb2] leading-relaxed">
          In a world obsessed with sterile order, we embrace the raw frequency of chaos. THE SINISTER PROJECT is not just an event series; it is a ritual of high-octane production and occult industrial aesthetics. We bridge the gap between the visceral and the refined, creating spaces where intensity is the primary language.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
          <div>
            <span className="font-label-caps text-[14px] text-inferno-orange block mb-2">01. INTENSITY</span>
            <p className="text-sm text-[#e6beb2]">Uncompromising soundscapes and visuals designed to overwhelm the senses.</p>
          </div>
          <div>
            <span className="font-label-caps text-[14px] text-inferno-orange block mb-2">02. MYSTERY</span>
            <p className="text-sm text-[#e6beb2]">Curated experiences where the unknown is the ultimate destination.</p>
          </div>
        </div>
      </div>
      
      <div className="relative group">
        <div className="absolute -inset-4 border border-[#353534] group-hover:border-inferno-orange transition-colors duration-700"></div>
        <div className="relative h-[400px] md:h-[600px] bg-black/20 overflow-hidden">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIgaUuICa1_qk3X7vhziS6NI3Lsery5adY22ovSSeuDBwB34tumOQqAsWNUJwo-JqkkSe6yh6wh5IEW5-CLYjARdkHquN8z1e72k4zoD03BxT_9GCjhTQLGJQQMtcBSC6Cs6US00DacH5SSRljASIi85E20fCvUFvWYFbHYA3YjvqoKTRda2ascL04MU5FbsQCRBMLpM7iohpyxuC0ALo4gFjhiVYtrs5Eu2YEljOVV1zWXIU0pFLSBXI0hs8BLNm8CqqNq5d5WPc" 
            alt="Underground event atmosphere" 
            fill
            className="object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-8 left-8">
            <span className="font-code-sm bg-black/80 backdrop-blur-md px-3 py-1 border border-inferno-orange text-inferno-orange uppercase">
              Location: Sector 7
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
