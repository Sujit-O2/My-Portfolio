
import React from 'react';
import { Reveal } from './Reveal';
import { RESUME_DATA } from '../constants';

export const DetailedAbout: React.FC = () => {
  return (
    <section className="py-40 relative overflow-hidden">
      <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <Reveal>
            <div className="space-y-8">
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-emerald-500">The Philosophy</h2>
              <h3 className="text-5xl md:text-7xl font-serif dark:text-white leading-tight italic">
                Writing code that <span className="text-rose-500 not-italic">speaks</span> for itself.
              </h3>
            </div>
          </Reveal>
          
          <Reveal delay={200}>
            <div className="space-y-6">
              <p className="text-xl leading-relaxed dark:text-neutral-300 font-light">
                I don't just "write" software. I architect solutions. Whether it's the strict robustness of a <span className="text-emerald-400 font-mono">Java/Spring Boot</span> backend or the lightning-fast agility of a <span className="text-rose-400 font-mono">FastAPI</span> microservice, my approach remains consistent: 
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-3xl border dark:border-neutral-800 bg-white/5 backdrop-blur-sm">
                  <h4 className="text-rose-500 font-bold mb-2">Security-First</h4>
                  <p className="text-sm dark:text-neutral-500">Every endpoint is a fortress. JWT, OAuth2, and AES are my default tools.</p>
                </div>
                <div className="p-6 rounded-3xl border dark:border-neutral-800 bg-white/5 backdrop-blur-sm">
                  <h4 className="text-emerald-500 font-bold mb-2">Logic-Driven</h4>
                  <p className="text-sm dark:text-neutral-500">Clean architecture ensures systems scale as fast as your business.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
