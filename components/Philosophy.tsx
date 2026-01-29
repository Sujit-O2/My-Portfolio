
import React from 'react';
import { Reveal } from './Reveal';

export const Philosophy: React.FC = () => {
  return (
    <section className="py-60 relative flex items-center justify-center overflow-hidden bg-neutral-950">
      <div className="absolute inset-0 opacity-20 cyber-grid"></div>
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <Reveal>
          <div className="space-y-12">
            <h2 className="text-sm font-black uppercase tracking-[0.5em] text-emerald-500">The Core Directive</h2>
            <p className="text-4xl md:text-6xl font-serif text-white leading-tight italic">
              "Efficiency is not an option; it is the <span className="text-rose-500 not-italic">fundamental architecture</span> of every system I build."
            </p>
            <div className="w-24 h-px bg-neutral-800 mx-auto"></div>
            <p className="text-xl text-neutral-500 font-light max-w-2xl mx-auto leading-relaxed">
              I believe that software should be invisible—so fast and so secure that the user never has to think about the complexity happening beneath the surface.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
