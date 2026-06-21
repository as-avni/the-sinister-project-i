"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

const ARCHITECTS = [
  {
    name: 'ALI',
    role: 'Industrial Minimalist',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBapF8Brnj8ju7shIZpjFQLWgqSlC55IbyRUCjPXIYkmYCoPVyiNpd-DYU-bGHggJHPi_aRK6HiXo5xSj5YnAYVPpWM1-tfLShNk694iaFVvThdSayw5KERnfJym5Cvun6zrXufpzm2we02weh1nTc0BsZ0nKPe-NrkFuf2sRPtpIDoVrY6rP8rfjdiK0pP1XKESQEskKDCErTHOq6SeEOM-b_Rc7s7o5D3RObFTJcUvME6QJbSIaJqw0neknISOFfhFM3M1MV4aYo',
    offset: 'md:mt-0',
  },
  {
    name: 'KING',
    role: 'Noise Orchestrator',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB055kkfwdgLKAAtUkcXH8fhPkYJfqYJ4NBl8E9LM-jiXq-Wk9EOdIwyA9u122E82nLIiSvWbQ2zldKRKj9Pc-5b-LatIJsoyMm1BGvGZUhow6L6o3Cn_8BPlfCjoCq3Fy62wc3Wu59dqHk5XE96y4eBAw_EUn7Sq0dJwFg8956mXN60N8kUKdjIbPDcmfj9ZgmPspWScfaK8pM6B24Kb-HYWx2qqm7wNSrnWGPLGto8O7BdBdWQ9LwAj6Rxu3V8S7VXG-R8gkFhBM',
    offset: 'md:mt-24',
  },
  {
    name: 'ANUV JAIN',
    role: 'Atmospheric Void',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjaC8G5-3hor53X9idbyCbqkwuddK1CYxnI8pKAvEkwPGXGkNejLRU2Rsv8mLgLVZhluGZEHhgP6cE7sHYrFaEyZ7i0qt35ut6ntWQDsCI5XJ3o0XuI96EgwTm5Q5yIVUFeXho-afHKJ-VWp1HMqdWunRadFYywMSj-DFUT232pxpJHrukYxjQPb4Yl2eJGptDo1vvx-SA9X0XS8hHWGUIlBNY8vwXhI_UBmUx76675tMsM9hFbmgXup9KjA-VhxJvSw7cJaiCd04',
    offset: 'md:mt-0',
  }
];

export function Architects() {
  return (
    <section id="shows" className="py-32 px-4 md:px-16 max-w-screen-2xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-display-lg text-4xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-white">
          THE <span className="text-stroke-inferno">ARCHITECTS</span>
        </h2>
        <p className="font-label-caps text-[14px] text-[#353534] mt-4 uppercase">CURATED BY THE SINISTER PROJECT</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {ARCHITECTS.map((doc, index) => (
          <motion.div 
            key={doc.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`group relative bg-black/20 backdrop-blur-md p-4 border border-white/5 transition-all hover:bg-black/40 ${doc.offset}`}
          >
            <div className="aspect-[4/5] overflow-hidden bg-black/60 relative">
              <Image 
                src={doc.image} 
                alt={`Artist ${doc.name}`} 
                fill
                className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
            </div>
            
            <div className="mt-6 flex justify-between items-start">
              <div>
                <h3 className="font-headline-md text-3xl uppercase text-white">{doc.name}</h3>
                <p className="font-code-sm text-inferno-orange uppercase mt-1">{doc.role}</p>
              </div>
              <ArrowUpRight className="text-[#353534] group-hover:text-inferno-orange transition-colors w-6 h-6" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
