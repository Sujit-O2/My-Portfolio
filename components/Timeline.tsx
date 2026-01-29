
import React from 'react';
// Fix: Import RESUME_DATA instead of EXPERIENCES and EDUCATION
import { RESUME_DATA } from '../constants';
import { Reveal } from './Reveal';

export const Timeline: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-zinc-50/50 dark:bg-zinc-950/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* Experience */}
          <div>
            <Reveal>
              <div className="mb-16">
                <h2 className="text-sm font-bold uppercase tracking-widest text-violet-500 mb-4">Journey</h2>
                <h3 className="text-3xl font-serif text-zinc-900 dark:text-white">Professional Experience</h3>
              </div>
            </Reveal>
            <div className="space-y-0">
              {RESUME_DATA.experience.map((exp, idx) => (
                <Reveal key={idx} delay={idx * 100} className="w-full">
                  <div className="group relative pl-10 pb-12 border-l border-zinc-200 dark:border-zinc-800 last:border-transparent">
                    <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100 ring-4 ring-white dark:ring-zinc-950 group-hover:bg-violet-500 group-hover:ring-violet-500/20 transition-all"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2 block">{exp.period}</span>
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{exp.role}</h4>
                    <p className="text-xs font-bold text-violet-500 uppercase tracking-wider mb-4">{exp.company} — {exp.location}</p>
                    <ul className="space-y-2">
                      {/* Fix: use exp.description instead of exp.details */}
                      {exp.description.map((detail, dIdx) => (
                        <li key={dIdx} className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start gap-2">
                          <span className="mt-2 w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 shrink-0"></span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <Reveal>
              <div className="mb-16">
                <h2 className="text-sm font-bold uppercase tracking-widest text-violet-500 mb-4">Foundation</h2>
                <h3 className="text-3xl font-serif text-zinc-900 dark:text-white">Academic Background</h3>
              </div>
            </Reveal>
            <div className="space-y-0">
              {RESUME_DATA.education.map((edu, idx) => (
                <Reveal key={idx} delay={idx * 100} className="w-full">
                  <div className="group relative pl-10 pb-12 border-l border-zinc-200 dark:border-zinc-800 last:border-transparent">
                    <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-200 dark:bg-zinc-800 ring-4 ring-white dark:ring-zinc-950 group-hover:bg-violet-500 group-hover:ring-violet-500/20 transition-all"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2 block">{edu.period}</span>
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{edu.degree}</h4>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">{edu.institution}</p>
                    <div className="inline-block px-3 py-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full text-[10px] font-bold text-zinc-600 dark:text-zinc-400">
                      {edu.details[0]}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
