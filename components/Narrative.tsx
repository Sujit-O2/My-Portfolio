
import React from 'react';
import { Reveal } from './Reveal';

export const Narrative: React.FC = () => {
  return (
    <section className="py-80 bg-neutral-950 border-y border-neutral-900 relative">
      <div className="max-w-5xl mx-auto px-6">
        <div className="space-y-40">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-20">
              <h2 className="text-4xl font-serif text-white italic">"The architecture of a system defines its soul."</h2>
              <p className="text-xl text-neutral-500 leading-relaxed font-light">
                For me, coding isn't a task—it's an engineering feat. Every Spring Boot bean I initialize and every FastAPI route I define is a calculated move toward total system harmony.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="text-center space-y-12">
              <span className="text-[10px] font-black uppercase tracking-[0.8em] text-rose-500">Quantified Ambition</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                <div>
                  <div className="text-6xl font-black text-white mb-2">99.9</div>
                  <div className="text-[10px] uppercase text-neutral-500">Uptime Mentality</div>
                </div>
                <div>
                  <div className="text-6xl font-black text-white mb-2">0</div>
                  <div className="text-[10px] uppercase text-neutral-500">Unresolved Issues</div>
                </div>
                <div>
                  <div className="text-6xl font-black text-white mb-2">24/7</div>
                  <div className="text-[10px] uppercase text-neutral-500">Build Monitoring</div>
                </div>
                <div>
                  <div className="text-6xl font-black text-white mb-2">∞</div>
                  <div className="text-[10px] uppercase text-neutral-500">Optimization Loop</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
