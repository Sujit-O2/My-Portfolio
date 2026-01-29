
import React from 'react';
import { Reveal } from './Reveal';
import { Github, Star, GitBranch } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const GitHubStats: React.FC = () => {
  return (
    <section className="py-40 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="dark:bg-neutral-900/50 border dark:border-neutral-800 rounded-[3rem] p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full"></div>
          
          <div className="grid md:grid-cols-2 gap-20 items-center relative z-10">
            <Reveal>
              <div className="space-y-8">
                <div className="flex items-center gap-4 text-emerald-500">
                  <Github size={40} />
                  <h2 className="text-4xl font-bold tracking-tight">Open Source Hub</h2>
                </div>
                <p className="text-xl dark:text-neutral-400 font-light leading-relaxed">
                  My repository activity reflects a consistency in <span className="dark:text-white font-medium">Daily Commits</span>. 
                  I treat every push as a step towards better optimization.
                </p>
                <div className="flex gap-12">
                  <div>
                    <div className="text-3xl font-bold dark:text-white mb-1">100%</div>
                    <div className="text-xs uppercase tracking-widest text-neutral-500">Consistency</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold dark:text-white mb-1">20+</div>
                    <div className="text-xs uppercase tracking-widest text-neutral-500">Public Repos</div>
                  </div>
                </div>
                <a 
                  href={`https://github.com/${RESUME_DATA.contact.github}`}
                  target="_blank"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-neutral-950 font-bold rounded-full hover:scale-105 transition-all"
                >
                  Visit Lab Archive <Github size={20} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="space-y-4">
                {/* Mockup of a GitHub Activity Grid */}
                <div className="p-8 dark:bg-neutral-950 rounded-2xl border dark:border-neutral-800 font-mono">
                  <div className="text-[10px] text-neutral-600 mb-4 flex justify-between">
                    <span>SUJIT_SYSTEM_LOG</span>
                    <span>ACTIVE_BRANCH: MAIN</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 98 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-3 w-3 rounded-sm ${
                          i % 5 === 0 ? 'bg-emerald-500' : 
                          i % 3 === 0 ? 'bg-emerald-900' : 
                          'bg-neutral-900'
                        }`}
                      ></div>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-4 text-[10px] text-emerald-500 uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Star size={10}/> 42 Stars</span>
                    <span className="flex items-center gap-1"><GitBranch size={10}/> 12 Forks</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
