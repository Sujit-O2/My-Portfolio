
import React from 'react';
import { ShieldCheck, ExternalLink, Award, Trophy, Database, Target } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import { Reveal } from './Reveal';
import { motion } from 'framer-motion';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-40 bg-neutral-950 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-emerald-500 mb-6 font-mono">Registry_Verified</h2>
              <h3 className="text-5xl md:text-7xl font-serif text-white italic leading-tight">Clearance Credentials.</h3>
            </div>
            <div className="text-neutral-500 font-mono text-[9px] uppercase tracking-[0.3em] pb-3 border-b border-neutral-800">
              Validated_Registry_v5.0.1
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESUME_DATA.certifications.map((cert, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-12 bg-neutral-900/10 border border-neutral-900 rounded-[3rem] group hover:border-emerald-500/30 transition-all relative overflow-hidden h-full flex flex-col"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  {cert.name.includes("CodeChef") ? <Trophy size={90} /> : cert.name.includes("SQL") ? <Database size={90} /> : <Award size={90} />}
                </div>
                
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-16 h-16 bg-neutral-950 border border-neutral-800 rounded-2xl flex items-center justify-center text-emerald-500 group-hover:text-rose-500 transition-colors shadow-2xl">
                    {cert.name.includes("CodeChef") ? <Trophy size={28} /> : cert.name.includes("SQL") ? <Target size={28} /> : <ShieldCheck size={28} />}
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-600 uppercase tracking-widest block mb-2">{cert.issuer}</span>
                    <h4 className="text-lg font-black text-white uppercase tracking-tight group-hover:text-emerald-500 transition-colors leading-tight">{cert.name}</h4>
                  </div>
                </div>

                <div className="flex-1"></div>

                <div className="flex justify-between items-center mt-12 pt-8 border-t border-neutral-800/50">
                  <span className="text-[10px] font-mono text-neutral-700 font-bold uppercase tracking-widest">{cert.date}</span>
                  <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:text-white transition-all transform hover:translate-x-1">
                    VERIFY_CLEARANCE <ExternalLink size={14} />
                  </button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
