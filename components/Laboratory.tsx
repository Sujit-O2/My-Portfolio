
import React from 'react';
import { Reveal } from './Reveal';
import { RESUME_DATA } from '../constants';
import { Terminal, Box, Database, Cpu } from 'lucide-react';

export const Laboratory: React.FC = () => {
  return (
    <section className="py-40 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="mb-24">
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-rose-500 mb-6">Internal Lab</h2>
            <h3 className="text-5xl font-serif dark:text-white leading-tight italic">Experimental Projects.</h3>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESUME_DATA.projects.slice(3).map((project, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="p-10 rounded-[2.5rem] border dark:border-neutral-800 dark:bg-neutral-900/30 hover:border-emerald-500/50 transition-all group relative overflow-hidden h-full">
                <div className="mb-8 p-4 w-fit rounded-2xl dark:bg-neutral-950 border border-neutral-800 text-emerald-500 group-hover:scale-110 transition-transform">
                   {idx % 2 === 0 ? <Terminal size={24} /> : <Database size={24} />}
                </div>
                <h4 className="text-2xl font-bold dark:text-white mb-4 group-hover:text-emerald-500 transition-colors">{project.title}</h4>
                <p className="text-sm dark:text-neutral-500 leading-relaxed mb-8">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-neutral-400 border border-neutral-800 px-2 py-1 rounded-md">{tag}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
