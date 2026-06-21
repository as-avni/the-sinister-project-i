import React from 'react';
import { Lock, ArrowRight, Zap, Plus } from 'lucide-react';

export function Events() {
  return (
    <section id="events" className="py-32">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <span className="font-label-caps text-[14px] text-inferno-orange uppercase">UPCOMING TRANSMISSIONS</span>
            <h2 className="font-headline-lg text-3xl md:text-5xl uppercase mt-2">NIGHTLIFE EXPERIENCES</h2>
          </div>
          <div className="hidden md:block">
            <span className="font-code-sm text-[#353534]">SCROLL TO DISCOVER // [11.24 - 01.25]</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
          
          <div className="md:col-span-8 relative group overflow-hidden bg-black/40 backdrop-blur-sm h-[400px] md:h-full border border-white/5 hover:border-inferno-orange/50 transition-colors duration-500 hud-container">
            <div className="hud-corner hud-tl"></div>
            <div className="hud-corner hud-tr"></div>
            <div className="hud-corner hud-bl"></div>
            <div className="hud-corner hud-br"></div>
            
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              poster="https://lh3.googleusercontent.com/aida-public/AB6AXuAC1B-GOyHUCfl7CuUjf_oplU6Od8BhqEsWQR2bwhUx8pl6MrGgXvk276pSiDUL6gr8e4TVxSqphQKuRdYcl6RJB1kDBAaDvUYZ11MWBfHNAPPtqoTJc_09b8wzU3kJD09rconqpaDJHOwi8_u7nmm7u0kSmacVNQlPFv_a48cFXJ69-EEYVUtr5f_ZsN-Hzq91f_0WQTdR8n7suTa8H73cMOSk8VAwp1jJ9OAu6abjw-SBxl0PfB73zkLF6A60MgK1ralfYL-u6XU"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 group-hover:opacity-100 filter contrast-125 saturate-150"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent mix-blend-multiply"></div>
            <div className="absolute inset-0 border-[1px] border-inferno-orange/10 pointer-events-none group-hover:border-inferno-orange/30 transition-all duration-500 m-4"></div>
            
            <div className="absolute bottom-0 left-0 p-6 md:p-10 z-10 w-full">
              <div className="flex justify-between items-end w-full">
                <div>
                  <div className="flex gap-4 mb-4">
                    <span className="bg-blood-red text-white px-3 py-1 font-label-caps text-[10px] shadow-[0_0_10px_rgba(102,0,0,0.8)]">SOLD OUT</span>
                    <span className="bg-black/80 backdrop-blur-md text-inferno-orange px-3 py-1 font-label-caps text-[10px] border border-inferno-orange/30">DEC 14</span>
                  </div>
                  <h3 className="font-headline-md text-2xl md:text-4xl uppercase mb-2 text-white drop-shadow-[0_0_10px_rgba(255,77,0,0.5)]">VOID PHASE ONE: LONDON</h3>
                  <p className="font-body-md text-[#e6beb2] max-w-md hidden md:block">The inaugural descent into pure industrial techno and high-concept visuals.</p>
                </div>
                
                <div className="hidden md:block">
                  <button className="relative group/btn bg-transparent border border-inferno-orange px-8 py-4 flex items-center justify-between font-code-sm text-xs text-inferno-orange uppercase tracking-widest overflow-hidden hover:text-black transition-all">
                    <span className="relative z-10 font-bold">WAITLIST</span>
                    <Lock className="relative z-10 ml-4 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 bg-inferno-orange translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 z-0"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-l border-b border-black z-10 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-6 h-full">
            
            <div className="flex-1 relative group overflow-hidden bg-black/40 backdrop-blur-sm min-h-[300px] border border-white/5 hover:border-inferno-orange/50 transition-colors duration-500 hud-container">
              <div className="hud-corner hud-tl"></div>
              <div className="hud-corner hud-tr"></div>
              <div className="hud-corner hud-bl"></div>
              <div className="hud-corner hud-br"></div>
              
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                poster="https://lh3.googleusercontent.com/aida-public/AB6AXuBh5Z08Otzq_lq9WUgQrpZGOi1crPpkXJwjxssojYuhANi-ZFbKE2KCE_6wwX7Du1-LBaXXs37rGBnNM6naVg-OAYisTsi1xwqSgsWTinuRgw_nuVNS674BkeUY_uc5N4hSQCsxOxJcwQPaqAAdabk4ZFfAvjYIebIsCQZOM9PqcvrfIbcWv3MLvvN-bLo2tZH7QyRvou_DLU2l1to1xD_BswobeW0p5dx0Hd1tnX2Kou9DqNCZlNl-z3GC3EHsyphw64sN8xzpmzM"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-50 group-hover:opacity-90 filter contrast-125 saturate-150"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent mix-blend-multiply"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <h4 className="font-headline-md text-2xl uppercase mb-1 text-white drop-shadow-[0_0_8px_rgba(255,77,0,0.4)]">SYNTH RITUAL</h4>
                <span className="font-label-caps text-xs text-inferno-orange">BERLIN // JAN 05</span>
                
                <button className="relative group/btn mt-6 bg-transparent border border-inferno-orange/50 hover:border-inferno-orange px-6 py-3 flex items-center justify-between font-code-sm text-[10px] text-inferno-orange uppercase tracking-widest overflow-hidden hover:text-black transition-all w-full">
                  <span className="relative z-10 font-bold">SECURE ACCESS</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-2 transition-transform" />
                  <div className="absolute inset-0 bg-inferno-orange translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-300 z-0"></div>
                </button>
              </div>
            </div>

            <div className="flex-1 glass-panel p-8 flex flex-col justify-between border-l-4 border-l-inferno-orange relative overflow-hidden group">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,77,0,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10">
                <Zap className="text-inferno-orange w-10 h-10 mb-6 drop-shadow-[0_0_10px_rgba(255,77,0,0.6)] animate-pulse" />
                <h4 className="font-headline-md text-2xl uppercase mb-4 text-white">CHAOS THEORY</h4>
                <p className="text-sm text-[#e6beb2]">An experimental night of breakcore and distorted visual projection mapping.</p>
              </div>
              
              <div className="relative z-10 mt-6 pt-6 border-t border-white/10">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-code-sm text-[10px] text-[#353534] uppercase">STATUS: <span className="text-inferno-orange animate-flicker">ACTIVE</span></span>
                  <span className="font-code-sm text-[10px] text-[#353534] uppercase">CAPACITY: 75%</span>
                </div>
                
                <button className="relative group/btn bg-inferno-orange/10 border-2 border-inferno-orange px-6 py-4 flex items-center justify-between w-full font-code-sm text-xs text-inferno-orange uppercase tracking-widest overflow-hidden hover:text-black transition-all">
                  <span className="relative z-10 font-bold">RESERVE ENTRY</span>
                  <Plus className="w-5 h-5 relative z-10 group-hover/btn:rotate-90 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-inferno-orange translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 z-0"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-black z-10 transform translate-x-2 translate-y-2 rotate-45 border-t border-l border-inferno-orange group-hover/btn:border-black transition-colors"></div>
                </button>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
