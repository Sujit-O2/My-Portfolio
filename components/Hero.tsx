
import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Terminal, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';

export const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);
  
  const roles = ["Python Developer @ GoTrust", "Java Specialist", "FastAPI Architect", "Full Stack Engineer"];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];
      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
      setTypingSpeed(isDeleting ? 40 : 100);
      if (!isDeleting && text === fullText) setTimeout(() => setIsDeleting(true), 1500); 
      else if (isDeleting && text === '') { setIsDeleting(false); setLoopNum(loopNum + 1); }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="about" className="relative w-full overflow-hidden min-h-[90vh] flex items-center pt-24 pb-12 bg-neutral-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-10 order-2 lg:order-1">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="inline-flex items-center gap-3 py-1.5 px-4 rounded-full bg-neutral-900 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold tracking-[0.3em] shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                <Zap size={14} className="animate-pulse" /> SYSTEM_ONLINE: JAN 2026
              </div>
              
              <h1 className="text-5xl md:text-6xl font-black dark:text-white leading-[1.1] tracking-tighter">
                Hi, I'm <br/>
                <span className="text-emerald-500 font-serif italic font-light">{RESUME_DATA.name}</span>
              </h1>
              
              <div className="flex items-center gap-3 text-lg font-mono text-rose-500 font-bold">
                <Terminal size={20} />
                <span>{text}</span>
                <span className="w-1.5 h-6 bg-emerald-500 animate-pulse"></span>
              </div>
            </motion.div>
            
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="dark:text-neutral-400 text-slate-600 max-w-xl text-lg leading-relaxed font-light border-l border-emerald-500/30 pl-6">
              {RESUME_DATA.summary}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-wrap gap-6">
              <a href="#contact" className="group relative px-10 py-4 bg-emerald-500 text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl transition-all hover:bg-rose-600 shadow-xl shadow-emerald-500/10 active:scale-95">
                Initiate Protocol
              </a>
              <button className="px-10 py-4 bg-transparent border border-neutral-800 text-neutral-400 font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:border-white hover:text-white transition-all flex items-center gap-3 active:scale-95">
                Download Data <Download size={16}/>
              </button>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[3rem] border border-neutral-800 overflow-hidden z-10 shadow-2xl rotate-3 hover:rotate-0 transition-all duration-700 bg-neutral-900/50 p-3">
              <img 
                src="https://lh3.googleusercontent.com/pw/AP1GczM3X8RlrZHPIIltHP4cGK5x_xh6b2AS_wUhgQT7_3gSKQC8a1iskPv2u0mw8VrHBFQHRQ_7oTdJGORqKguYST89qFmkvFawda76Jq5Lh7KktKhUrhaL_zOmouMggsKJlTL4X9K486hqYNgSkQv__vVGhg=w863-h972-s-no-gm?authuser=0"
                alt={RESUME_DATA.name} 
                className="w-full h-full object-cover rounded-[2rem] grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
