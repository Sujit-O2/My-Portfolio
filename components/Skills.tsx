
import React, { useEffect, useState, useRef } from 'react';
import { RESUME_DATA } from '../constants';
import { Reveal } from './Reveal';
import { useInView } from 'framer-motion';

const SkillBar: React.FC<{ name: string; level: number }> = ({ name, level }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isInView) setWidth(level);
    else setWidth(0);
  }, [isInView, level]);

  return (
    <div ref={ref} className="group/skill w-full">
      <div className="flex justify-between items-end mb-3">
        <span className="text-sm font-black text-white group-hover/skill:text-emerald-400 transition-all duration-300 uppercase tracking-widest font-mono">
          {name}
        </span>
        <span className="text-[10px] font-mono text-neutral-600 tracking-tighter">NODE_SYNC: {width}%</span>
      </div>
      <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800/50">
        <div 
          className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-rose-500 transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(16,185,129,0.3)]"
          style={{ width: `${width}%` }}
        ></div>
      </div>
    </div>
  );
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-40 bg-neutral-950 overflow-hidden relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-24 space-y-4">
            <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-rose-500">The Arsenal</h2>
            <h3 className="text-5xl md:text-6xl font-serif text-white italic leading-tight">
              Dynamic <span className="text-emerald-500 not-italic">Competencies</span>.
            </h3>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16">
          {RESUME_DATA.skills.map((categoryGroup, idx) => (
            <div key={categoryGroup.category} className="space-y-12">
              <Reveal delay={idx * 150}>
                <div className="flex items-center gap-6">
                  <span className="text-xs font-mono font-black text-rose-500">0{idx + 1}</span>
                  <h4 className="text-xl font-bold text-white uppercase tracking-widest">{categoryGroup.category}</h4>
                  <div className="h-[2px] flex-1 bg-neutral-900"></div>
                </div>
              </Reveal>
              <div className="grid gap-12">
                {categoryGroup.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
