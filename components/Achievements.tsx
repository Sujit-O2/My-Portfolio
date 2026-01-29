
import React from 'react';
import { Trophy, Star, Code2, Flame, BarChart3, Database } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import { Reveal } from './Reveal';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-40 bg-neutral-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="mb-32 space-y-6">
            <h2 className="text-[10px] font-black uppercase tracking-[0.8em] text-rose-500 font-mono">Verified_Diagnostic</h2>
            <h3 className="text-5xl md:text-6xl font-serif text-white italic leading-tight">Technical Mastery.</h3>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Achievement 1: CodeChef Winner */}
          <Reveal delay={100}>
            <div className="p-10 h-full bg-neutral-900/40 border border-yellow-500/20 rounded-[2.5rem] hover:border-yellow-500 transition-all group flex flex-col justify-between relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity"><Trophy size={100} /></div>
              <div className="space-y-8 relative z-10">
                <div className="flex justify-between items-start">
                  <div className="p-4 bg-yellow-500/10 text-yellow-500 rounded-2xl group-hover:scale-110 transition-transform">
                    <Trophy size={24} />
                  </div>
                  <span className="text-[9px] font-mono font-black text-yellow-500 uppercase tracking-widest">Champion_Rank_01</span>
                </div>
                <div className="space-y-4">
                  <h4 className="text-2xl font-bold text-white uppercase tracking-tighter">BPUT Tech Carnival</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    Secured <span className="text-yellow-500 font-bold">1st Position</span> in the National Coding Challenge. Dominant performance in algorithmic problem solving and optimization.
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-neutral-800 flex items-center justify-between text-[10px] font-mono uppercase text-yellow-500">
                <span>NATIONAL_CHAMPION</span>
                <Star size={12} className="animate-pulse" />
              </div>
            </div>
          </Reveal>

          {/* Achievement 2: SQL Bootcamp */}
          <Reveal delay={200}>
            <div className="p-10 h-full bg-neutral-900/40 border border-emerald-500/20 rounded-[2.5rem] hover:border-emerald-500 transition-all group flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity"><Database size={100} /></div>
              <div className="space-y-8 relative z-10">
                <div className="flex justify-between items-start">
                  <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl">
                    <Database size={24} />
                  </div>
                  <span className="text-[9px] font-mono font-black text-emerald-500 uppercase tracking-widest">Data_Excellence</span>
                </div>
                <div className="space-y-4">
                  <h4 className="text-2xl font-bold text-white uppercase tracking-tighter">SQL Boot Camp</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    Top performer in complex query architectural design and schema optimization. Validated expertise in SQL and Relational DBMS.
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-neutral-800 flex items-center justify-between text-[10px] font-mono uppercase text-emerald-500">
                <span>QUERY_MASTER</span>
                <Code2 size={14} />
              </div>
            </div>
          </Reveal>

          {/* Achievement 3: LeetCode Stats */}
          <Reveal delay={300}>
            <div className="p-10 h-full bg-neutral-900/40 border border-rose-500/20 rounded-[2.5rem] hover:border-rose-500 transition-all group flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity"><BarChart3 size={100} /></div>
              <div className="space-y-8 relative z-10">
                <div className="flex justify-between items-start">
                  <div className="p-4 bg-rose-500/10 text-rose-500 rounded-2xl">
                    <Code2 size={24} />
                  </div>
                  <span className="text-[9px] font-mono font-black text-rose-500 uppercase tracking-widest">Algo_Diagnostic</span>
                </div>
                <div className="space-y-4">
                  <h4 className="text-2xl font-bold text-white uppercase tracking-tighter">619 Problems</h4>
                  <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
                    <div className="bg-neutral-950 p-2 rounded-lg border border-neutral-900"><span className="text-emerald-500 block">421</span> Easy</div>
                    <div className="bg-neutral-950 p-2 rounded-lg border border-neutral-900"><span className="text-yellow-500 block">185</span> Med</div>
                    <div className="bg-neutral-950 p-2 rounded-lg border border-neutral-900"><span className="text-rose-500 block">13</span> Hard</div>
                  </div>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed pt-2">
                    Global Rank <span className="text-white font-bold">109,557</span>. Consistent mastery over Data Structures and Algorithms.
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-neutral-800 flex items-center justify-between text-[10px] font-mono uppercase text-rose-500">
                <span>GLOBAL_TOP_5%</span>
                <Flame size={12} className="animate-pulse" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
