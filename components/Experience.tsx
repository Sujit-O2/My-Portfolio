
import React from 'react';
import { Target, Zap, Cpu, Binary } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Reveal } from './Reveal';

const RootGrowth: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="absolute left-[19px] top-4 bottom-4 w-[2px] pointer-events-none">
      <svg width="2" height="100%" className="h-full overflow-visible">
        <motion.line
          x1="1"
          y1="0"
          x2="1"
          y2="100%"
          stroke="#10b981"
          strokeWidth="2"
          strokeDasharray="4 4"
          style={{ pathLength: pathLength, opacity: 0.15 }}
        />
        <motion.line
          x1="1"
          y1="0"
          x2="1"
          y2="100%"
          stroke="#e11d48"
          strokeWidth="2"
          style={{ pathLength: pathLength }}
        />
      </svg>
      {/* Tip Particle */}
      <motion.div 
        style={{ top: useTransform(pathLength, [0, 1], ["0%", "100%"]) }}
        className="absolute -left-1 w-3 h-3 bg-rose-500 rounded-full blur-[3px] shadow-[0_0_12px_#e11d48] z-20"
      />
    </div>
  );
};

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-40 bg-neutral-950 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-24">
          
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-24">
                <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-rose-500 mb-6 font-mono">Chronological_Start</h2>
                <h3 className="text-5xl font-serif text-white italic">Neural Trajectory.</h3>
              </div>
            </Reveal>

            <div className="relative">
              <RootGrowth />
              
              <div className="space-y-24">
                {RESUME_DATA.experience.map((exp, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, x: -15 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative pl-16 group"
                  >
                    <div className="absolute left-0 top-1 w-10 h-10 bg-neutral-950 border border-neutral-800 rounded-xl flex items-center justify-center z-10 group-hover:border-rose-500 group-hover:bg-rose-500/5 transition-all duration-500 shadow-2xl">
                      <Cpu size={16} className="text-emerald-500 group-hover:text-rose-400 transition-colors" />
                    </div>
                    
                    <div className="bg-neutral-900/10 border border-neutral-900 p-8 rounded-[2rem] group-hover:border-neutral-800 group-hover:bg-neutral-900/20 transition-all">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                        <div>
                          <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">{exp.role}</h4>
                          <p className="text-emerald-500 font-mono text-xs uppercase italic tracking-tighter opacity-80">{exp.company}</p>
                        </div>
                        <span className="px-4 py-1.5 bg-neutral-950 border border-neutral-800 rounded-xl text-[10px] font-black font-mono text-neutral-600 uppercase tracking-widest">{exp.period}</span>
                      </div>
                      
                      <ul className="grid gap-3">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="text-sm text-neutral-400 leading-relaxed flex gap-4 items-start group/li">
                            <Binary size={14} className="mt-1 shrink-0 text-neutral-700 group-hover/li:text-rose-500 transition-colors" />
                            <span className="group-hover/li:text-neutral-200 transition-colors">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-24">
                <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-emerald-500 mb-6 font-mono">Academic_Arch</h2>
                <h3 className="text-5xl font-serif text-white italic">Base Foundation.</h3>
              </div>
            </Reveal>

            <div className="space-y-8">
              {RESUME_DATA.education.map((edu, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-8 bg-neutral-900/5 border border-neutral-900 rounded-[2.5rem] hover:border-emerald-500/20 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-lg font-bold text-white group-hover:text-emerald-500 transition-colors pr-4">{edu.degree}</h4>
                    <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center border border-neutral-800">
                      <Target size={14} className="text-rose-500" />
                    </div>
                  </div>
                  <p className="text-[9px] text-neutral-600 font-mono uppercase tracking-widest mb-6">{edu.institution} | {edu.period}</p>
                  
                  <div className="grid gap-2">
                    {edu.details.map((d, i) => {
                      const val = d.split(': ')[1] || d;
                      const label = d.split(': ')[0];
                      return (
                        <div key={i} className="flex justify-between items-center text-[10px] font-mono p-3 bg-neutral-950/20 rounded-xl border border-neutral-900/50">
                          <span className="text-neutral-700 uppercase">{label}</span>
                          <span className="text-rose-500 font-black">{val}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
