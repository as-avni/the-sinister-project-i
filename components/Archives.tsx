"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { motion, useAnimation, useInView } from 'motion/react';

const ARCHIVES = [
  { id: 'LOG_001', subtitle: 'LONDON UNDERGROUND', img: 'https://lh3.googleusercontent.com/aida/AP1WRLvHqC119NXb-f2ms3exg9GHgURVP-CbX0erqPBHWZ1z2iojrte0RC_9Cp4FK_zQ70d8MBaByB7hfsrEVK5jV37CIIYd4LItDxy9hzlb93lxyBHxVTuXicP8gOaKZyz3F8I3AYa85sOaIiRW3f5tbF2o_w_md4LHbfECnB3LvqPX3dThgF_boRwu9v6PW7GHlsFN8OPiOQIo9Zvr5BNEyt0vImbN9hdDLoH6yfwFLJ4ph9R5UUgnuAf27XQ' },
  { id: 'LOG_002', subtitle: 'BERLIN RITUAL', img: 'https://lh3.googleusercontent.com/aida/AP1WRLvHxONywAuTYEtRLxLD5tVp3aedC0mUfKbuTH_2l5WoY8g2pQEBYv2FCGsZf6n8K7yMrU8VeKr1ZtctJ1nXTODB0XdHvm5OABIrzWt07oupSmACJXn_k-76V_9bEz5ZgKV5Yyk6OyfAq4FpnGg_Vz0vDDnHHJmHyKy69itjqFqXq5VBmbUQ5ID-AjOd1GlqM7Ofu0frzZ6zBuZkriLwE0-efE_ZBVgfGS8yADTz2FNI3a-rXCjTe7pbeGM' },
  { id: 'LOG_003', subtitle: 'TOKYO VOID', img: 'https://lh3.googleusercontent.com/aida/AP1WRLtQBHOTTE4PBlF63xlXBdeEMvymRV9CO_00LBluNTcGNcxyAluaYLRFJrs93L8PQVvc_oJ3JLHInAgWLoPp9cvO89eMoqIqxnTBU8uiEUjI0guE9sVieylkYsqBxW5tVXnxVqQQd56XhybJTcDF6ZgpC1VAdOpzXPlQoFox0kogZgyNNhOxzM7eq56yA14QRxgn47dWYYumffxO0xGY-ZU3Mb5p6HiAcHdCH6KO4ENvHNuSIyYj123IcrI' },
  { id: 'LOG_004', subtitle: 'NYC INDUSTRIAL', img: 'https://lh3.googleusercontent.com/aida/AP1WRLsVhVYxdUJs35tus25pRgSUspPAsGt7u_ZsiqlGLI5YosLRsEpaD2HlZsW5nbBCnF7JRj9brC8cj-UQK_fj6BWHVkyAwC0K9DcEohtMAw3tpjN6EtjKhGZZggITRh5K1y1j5tCgmPCAsYHklU2d-t0TUXxwyucoeAbBIN5orbbYc-LSVljlm_etNMpB4wECY6m_Mmi59zXaejt3AatIWdha39z9mzxbrgYX9Lr8-8nkWfjUS4ugW791bw' },
  { id: 'LOG_005', subtitle: 'PARIS CATACOMBS', img: 'https://lh3.googleusercontent.com/aida/AP1WRLueqlUhxhBV-2Vu_U75Ygwx09qsm0yKRmH_vTolOvF4T88TEJt_a7HJLZLzktqkLUudZqW3BA0EVlJ3b-DGHbHDqm4Poa0p5yU2f0G_hLMMSJg3-v1dnq30QYQOYjxc23gVNIgarBeOi-ltOmILm7l3mVCGGzD2Q7c8CR9Vd_mjzQPLvGwD6i-R-DvaHxxPykkfePnncx9PWwvQ7Tpbn5VxB8rxIMhg7ivRrNU1OPg2bPpEqqpcjK-NHw' },
];

export function Archives() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Creates an infinite loop of items for the marquee
  const loopedArchives = [...ARCHIVES, ...ARCHIVES, ...ARCHIVES];

  return (
    <section className="py-32 overflow-hidden">
      <div className="px-4 md:px-16 max-w-screen-2xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display-lg text-4xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-white">
            THE <span className="text-stroke-inferno">ARCHIVES</span>
          </h2>
          <p className="font-label-caps text-[14px] text-[#353534] mt-4 uppercase">PAST EVENT HIGHLIGHTS // VISUAL LOGS</p>
        </div>
        
        <div className="relative w-full group/carousel">
          <motion.div 
            ref={containerRef}
            className="flex gap-6 pb-8"
            animate={{ x: [0, -1000] }}
            transition={{ 
              ease: "linear", 
              duration: 30, 
              repeat: Infinity,
              repeatType: "loop"
            }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {loopedArchives.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="flex-none w-[300px] md:w-[450px] group relative">
                <div className="aspect-video overflow-hidden bg-black/60 border border-white/10 relative">
                  <Image 
                    src={item.img} 
                    alt={item.subtitle} 
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105 opacity-60 group-hover:opacity-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-inferno-orange/20 backdrop-blur-md border border-inferno-orange flex items-center justify-center group-hover:bg-inferno-orange group-hover:text-black transition-all duration-300">
                      <Play className="w-8 h-8 fill-current" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                    <p className="font-label-caps text-xs text-white">{item.id} // {item.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
