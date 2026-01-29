
import React, { useState } from 'react';
import { RESUME_DATA } from '../constants';
import { Github, ExternalLink, Terminal, ChevronDown, ChevronUp, AlertCircle, Code2, Lock, Sparkles, Box } from 'lucide-react';
import { Reveal } from './Reveal';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';

const NeuralRoot: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-40 bottom-40 w-[2px] pointer-events-none hidden lg:block opacity-20">
      <svg width="2" height="100%" className="h-full overflow-visible">
        <motion.line
          x1="1"
          y1="0"
          x2="1"
          y2="100%"
          stroke="#e11d48"
          strokeWidth="2"
          strokeDasharray="10 10"
          style={{ pathLength }}
        />
      </svg>
      <motion.div 
        style={{ top: useTransform(pathLength, [0, 1], ["0%", "100%"]) }}
        className="absolute -left-1.5 w-4 h-4 bg-emerald-500 rounded-full blur-[4px] shadow-[0_0_15px_#10b981]"
      />
    </div>
  );
};

const ProjectCard: React.FC<{ project: any; idx: number }> = ({ project, idx }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isSpecial = project.title.includes("Waifu") || project.title.includes("O2-Shop");

  return (
    <Reveal delay={idx * 50}>
      <motion.div 
        layout
        className={`p-10 bg-neutral-900/10 border rounded-[2.5rem] transition-all duration-700 group relative flex flex-col h-full ${
          isExpanded ? 'border-emerald-500 bg-neutral-900/30' : 'border-neutral-900 hover:border-emerald-500/40'
        } ${isSpecial ? 'hover:shadow-[0_0_30px_rgba(225,29,72,0.1)]' : 'hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]'}`}
      >
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-3">
            <span className="text-[9px] font-mono font-black text-neutral-700 uppercase tracking-[0.2em]">Build_v{idx + 1}.SYS</span>
            {isSpecial && <Sparkles size={10} className="text-rose-500 animate-pulse" />}
          </div>
          <div className={`p-3 rounded-2xl border border-neutral-800 ${isSpecial ? 'text-rose-500 bg-rose-500/5' : 'text-emerald-500 bg-emerald-500/5'}`}>
            {isSpecial ? <Lock size={16} /> : <Terminal size={16} />}
          </div>
        </div>

        <div className="space-y-4 flex-1">
          <h4 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-all duration-500 tracking-tight">{project.title}</h4>
          <p className="text-sm text-neutral-500 leading-relaxed font-light line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
            {project.description}
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 flex items-center justify-between">
          <div className="flex gap-6">
            <a href={project.github} target="_blank" className="text-neutral-600 hover:text-white transition-all hover:scale-125 transform-gpu">
              <Github size={20} />
            </a>
            <a href={project.live} target="_blank" className="text-neutral-600 hover:text-emerald-400 transition-all hover:scale-125 transform-gpu">
              <ExternalLink size={20} />
            </a>
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className={`text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-colors ${
              isExpanded ? 'text-white' : 'text-emerald-500 hover:text-white'
            }`}
          >
            {isExpanded ? <ChevronUp size={12}/> : <ChevronDown size={12}/>} DIAGNOSTIC
          </button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-8 pt-8 border-t border-neutral-800 space-y-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[8px] font-black text-rose-500 uppercase tracking-widest font-mono">
                    <AlertCircle size={10} /> Architecture_Solution
                  </div>
                  <p className="text-[11px] text-neutral-400 font-mono italic leading-relaxed pl-4 border-l-2 border-rose-500/20">
                    {project.problemSolved}
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[8px] font-black text-emerald-500 uppercase tracking-widest font-mono">
                    <Code2 size={10} /> Logical_Signature
                  </div>
                  <div className="flex flex-wrap gap-2 pl-4">
                    {project.tags.map((tag: string) => (
                      <span key={tag} className="text-[8px] font-mono px-3 py-1.5 bg-neutral-950 border border-neutral-800 rounded-xl text-neutral-500 uppercase tracking-tighter hover:border-emerald-500/50 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </Reveal>
  );
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-40 bg-neutral-950 relative overflow-hidden border-t border-neutral-900">
      <NeuralRoot />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-rose-500 font-mono">Archive_Vault</h2>
              <h3 className="text-5xl md:text-7xl font-serif text-white italic">The Production Grid.</h3>
            </div>
            <div className="px-6 py-3 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center gap-4 text-emerald-500">
               <Box size={20} />
               <div className="font-mono text-[10px] uppercase tracking-widest">
                 System_Total: 06 High_Impact_Builds
               </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {RESUME_DATA.projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
