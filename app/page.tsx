import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Philosophy } from '@/components/Philosophy';
import { Events } from '@/components/Events';
import { Architects } from '@/components/Architects';
import { Archives } from '@/components/Archives';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Background Shader Base */}
      <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black via-black to-[#0A0A0A]"></div>
      
      <Navbar />
      <Hero />
      <Philosophy />
      <Events />
      <Architects />
      <Archives />
      <Contact />
      <Footer />
    </main>
  );
}
