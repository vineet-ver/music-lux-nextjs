"use client";

import { useEffect, useState } from "react";
import { FaPlay } from "react-icons/fa";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-transparent text-[#F5F5F0] overflow-hidden px-4">

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#030303_100%)] opacity-90 pointer-events-none z-0"></div>

      {/* Main Content Container - Ultra Minimalist */}
      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center justify-center mt-20">

        {/* Subtle eyebrow text */}
        <div className="mb-8 overflow-hidden">
          <span className="block text-micro text-[#c5b358] tracking-[0.4em] uppercase animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0 }}>
            Est. 2010 • The global standard
          </span>
        </div>

        {/* Monolithic Title */}
        <h1 className="font-display text-5xl sm:text-7xl lg:text-[7rem] font-medium leading-[1.1] mb-12 tracking-tight">
          <span className="block animate-reveal text-[#F5F5F0]" style={{ animationDelay: '0.6s', opacity: 0 }}>
            The Architecture
          </span>
          <span className="block animate-reveal text-[#c5b358]" style={{ animationDelay: '1.2s', opacity: 0 }}>
            of Sound.
          </span>
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl font-light text-[#d1d5db] max-w-2xl mx-auto mb-16 animate-fade-in text-balance leading-relaxed" style={{ animationDelay: '1.8s', opacity: 0 }}>
          An uncompromising pursuit of musical perfection.
          Reserved exclusively for the world&apos;s most discerning artists.
        </p>

        {/* Elegant Action Area */}
        <div className="flex flex-col sm:flex-row gap-8 items-center justify-center animate-fade-in" style={{ animationDelay: '2.4s', opacity: 0 }}>
          <a
            href="#services"
            className="group btn-luxury px-12 py-5 border-[#c5b358]/30 hover:border-[#c5b358] rounded-none flex items-center gap-4 text-sm tracking-[0.2em] uppercase transition-all duration-700"
          >
            <span className="relative z-10 text-[#c5b358] group-hover:text-[#030303] transition-colors duration-700">Enter The Academy</span>
          </a>

          <button className="group flex items-center gap-4 text-sm tracking-widest uppercase text-[#F5F5F0]/60 hover:text-[#c5b358] transition-colors duration-500">
            <div className="w-10 h-10 rounded-full border border-[#F5F5F0]/20 flex items-center justify-center group-hover:border-[#c5b358] transition-colors duration-500">
              <FaPlay className="text-[10px] ml-1" />
            </div>
            <span>View The Experience</span>
          </button>
        </div>

      </div>

      {/* Exquisite Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-4 animate-reveal" style={{ animationDelay: '3s', opacity: 0 }}>
        <span className="text-micro text-[#F5F5F0]/40 tracking-[0.3em] uppercase rotate-90 origin-left translate-x-3 mb-8">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#c5b358]/50 to-transparent"></div>
      </div>
    </section>
  );
}
