
import React, { useState } from 'react';
import { Mail, Phone, Send, Check, Loader2, Zap, Cpu, Terminal, Github, Linkedin, Globe, ShieldCheck, Fingerprint, MapPin, Activity, Wifi } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Reveal } from './Reveal';

const CommsNode: React.FC<{ icon: React.ReactNode; label: string; value: string; color: string; status: string; href?: string }> = ({ icon, label, value, color, status, href }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    className="group relative"
  >
    <div className={`absolute -inset-0.5 bg-gradient-to-r ${color} rounded-[2rem] opacity-0 group-hover:opacity-20 blur-sm transition duration-500`}></div>
    <div className="relative bg-neutral-900/40 backdrop-blur-xl border border-neutral-800/50 p-8 rounded-[2rem] flex items-center gap-6 overflow-hidden">
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-[0.03] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700`}></div>
      
      <div className={`p-4 bg-neutral-950 border border-neutral-800 rounded-2xl ${color.includes('rose') ? 'text-rose-500' : 'text-emerald-500'} group-hover:scale-110 transition-transform shadow-2xl relative z-10`}>
        {icon}
      </div>
      
      <div className="space-y-1 relative z-10 flex-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest font-black">{label}</span>
          <div className="flex items-center gap-1.5">
            <div className={`w-1 h-1 rounded-full animate-pulse ${color.includes('rose') ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
            <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-tighter">{status}</span>
          </div>
        </div>
        {href ? (
          <a href={href} className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors tracking-tight block truncate">
            {value}
          </a>
        ) : (
          <span className="text-lg font-bold text-white tracking-tight block truncate">
            {value}
          </span>
        )}
      </div>
    </div>
  </motion.div>
);

export const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    // Simulate API call
    setTimeout(() => setFormStatus('sent'), 2000);
  };

  return (
    <footer id="contact" className="py-40 bg-neutral-950 relative overflow-hidden border-t border-neutral-900">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(225,29,72,0.08),transparent_50%)]"></div>
        <div className="cyber-grid absolute inset-0 opacity-[0.03]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/5 blur-[160px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start mb-48">
          
          {/* Left Column: Comms Panel */}
          <div className="lg:col-span-5 space-y-12">
            <Reveal>
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                    <span className="text-[9px] font-mono font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                       <Wifi size={10} className="animate-pulse" /> Signal_Strong
                    </span>
                  </div>
                </div>
                <h2 className="text-6xl md:text-7xl font-serif text-white italic tracking-tighter leading-none">
                  Transmission <br/> 
                  <span className="text-neutral-700 not-italic font-black">Portal.</span>
                </h2>
                <p className="text-lg text-neutral-400 font-light leading-relaxed max-w-md">
                  Initializing secure channel for architectural collaborations and technical discourse.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4">
              <Reveal delay={100}>
                <CommsNode 
                  icon={<Mail size={22} />} 
                  label="Secure_Mail" 
                  value={RESUME_DATA.contact.email} 
                  color="from-rose-500/20 to-rose-600/5"
                  status="Encrypted"
                  href={`mailto:${RESUME_DATA.contact.email}`}
                />
              </Reveal>
              <Reveal delay={200}>
                <CommsNode 
                  icon={<Phone size={22} />} 
                  label="Comms_Link" 
                  value={RESUME_DATA.contact.phone} 
                  color="from-emerald-500/20 to-emerald-600/5"
                  status="Active"
                />
              </Reveal>
              <Reveal delay={300}>
                <CommsNode 
                  icon={<MapPin size={22} />} 
                  label="Geographic_Node" 
                  value={RESUME_DATA.contact.location} 
                  color="from-neutral-800 to-neutral-900"
                  status="Verified"
                />
              </Reveal>
            </div>

            <Reveal delay={400}>
              <div className="pt-8 flex items-center gap-4">
                <div className="text-[9px] font-mono text-neutral-600 uppercase tracking-widest font-black mr-4">Social_Uplinks:</div>
                {[
                  { icon: <Github size={18} />, href: `https://github.com/${RESUME_DATA.contact.github}`, label: 'Github' },
                  { icon: <Linkedin size={18} />, href: "#", label: 'LinkedIn' },
                  { icon: <Globe size={18} />, href: "#", label: 'Web' }
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    href={social.href} 
                    target="_blank"
                    className="w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-center text-neutral-500 hover:text-white hover:border-emerald-500 transition-all shadow-lg"
                    title={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Secure Form */}
          <div className="lg:col-span-7 relative group">
            <Reveal delay={400}>
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 via-rose-500/20 to-emerald-500/20 rounded-[3rem] blur-2xl opacity-50"></div>
              <div className="relative bg-neutral-900/30 backdrop-blur-3xl border border-neutral-800/80 p-10 md:p-14 rounded-[3rem] shadow-3xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-rose-500 to-emerald-500 opacity-20"></div>
                
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-neutral-950 border border-neutral-800 rounded-xl flex items-center justify-center text-emerald-500">
                      <Terminal size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-white font-black uppercase tracking-[0.3em] block">Data_Injection_Buffer</span>
                      <span className="text-[8px] font-mono text-neutral-600 uppercase tracking-tighter">Protocol: HTTPS/WSS Secure</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="text-[8px] font-mono text-emerald-500/70 uppercase">Online</span>
                  </div>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group/field relative">
                      <input required type="text" placeholder="Your_Name" className="w-full bg-neutral-950/50 border border-neutral-800 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-rose-500/50 focus:ring-4 focus:ring-rose-500/5 transition-all pl-14 placeholder:text-neutral-700 font-mono" />
                      <Fingerprint size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700 group-focus-within/field:text-rose-500 transition-colors" />
                    </div>
                    <div className="group/field relative">
                      <input required type="email" placeholder="Return_Path" className="w-full bg-neutral-950/50 border border-neutral-800 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all pl-14 placeholder:text-neutral-700 font-mono" />
                      <Globe size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700 group-focus-within/field:text-emerald-500 transition-colors" />
                    </div>
                  </div>
                  <div className="group/field relative">
                    <textarea required rows={5} placeholder="Message_Payload..." className="w-full bg-neutral-950/50 border border-neutral-800 rounded-2xl px-6 py-5 text-white text-sm outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all pl-14 placeholder:text-neutral-700 font-mono resize-none"></textarea>
                    <Cpu size={16} className="absolute left-6 top-7 text-neutral-700 group-focus-within/field:text-emerald-500 transition-colors" />
                  </div>

                  <button 
                    type="submit" 
                    disabled={formStatus !== 'idle'}
                    className={`w-full py-5 rounded-2xl font-black uppercase text-xs tracking-[0.4em] flex justify-center items-center gap-4 transition-all transform active:scale-95 shadow-2xl ${
                      formStatus === 'sent' 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-white text-black hover:bg-rose-600 hover:text-white'
                    } disabled:opacity-50`}
                  >
                    {formStatus === 'idle' && (
                      <>Execute Transmission <Send size={16} className="animate-pulse" /></>
                    )}
                    {formStatus === 'sending' && (
                      <><Loader2 size={16} className="animate-spin" /> Processing_Sync...</>
                    )}
                    {formStatus === 'sent' && (
                      <>Payload_Delivered <Check size={16} /></>
                    )}
                  </button>
                </form>

                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[8px] font-mono text-neutral-700 uppercase tracking-widest">
                    <ShieldCheck size={10} /> End_To_End_Encrypted
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      {[1, 2, 3].map(i => <div key={i} className="w-1 h-3 bg-neutral-800 rounded-full"></div>)}
                    </div>
                    <span className="text-[8px] font-mono text-neutral-800 uppercase">Buffer: 0%</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Footer Dashboard */}
        <div className="pt-24 border-t border-neutral-900/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            
            {/* System Info */}
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center text-rose-600 group-hover:rotate-12 transition-transform shadow-inner">
                <Activity size={24} />
              </div>
              <div className="space-y-1">
                <div className="text-[14px] font-black text-white uppercase tracking-widest">SUJIT_SWAIN.O2</div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[9px] font-mono text-neutral-600 uppercase tracking-widest font-bold">Stable_Build: v5.1.0</span>
                </div>
              </div>
            </div>

            {/* Quick Links Dashboard */}
            <div className="grid grid-cols-2 md:flex gap-x-12 gap-y-6 text-[10px] font-mono font-black text-neutral-600 uppercase tracking-[0.3em]">
              <div className="space-y-3">
                <span className="text-neutral-800 block">Navigation</span>
                <a href="#about" className="block hover:text-emerald-500 transition-all hover:translate-x-1">/About</a>
                <a href="#experience" className="block hover:text-emerald-500 transition-all hover:translate-x-1">/Trajectory</a>
              </div>
              <div className="space-y-3">
                <span className="text-neutral-800 block">Archives</span>
                <a href="#projects" className="block hover:text-rose-500 transition-all hover:translate-x-1">/Vault</a>
                <a href="#github-matrix" className="block hover:text-rose-500 transition-all hover:translate-x-1">/Source</a>
              </div>
              <div className="space-y-3">
                <span className="text-neutral-800 block">External</span>
                <a href={RESUME_DATA.leetcode} target="_blank" className="block hover:text-white transition-all hover:translate-x-1">/LeetCode</a>
                <a href={RESUME_DATA.hackerrank} target="_blank" className="block hover:text-white transition-all hover:translate-x-1">/HackerRank</a>
              </div>
            </div>

            {/* Copyright & Meta */}
            <div className="text-right space-y-2">
              <div className="text-[10px] font-black text-neutral-400 uppercase tracking-widest font-mono">© 2026 Sujit Swain</div>
              <div className="flex items-center justify-end gap-2 text-[8px] font-mono text-neutral-700 uppercase tracking-widest">
                <span>Designed_with_Precision</span>
                <div className="w-1 h-1 rounded-full bg-neutral-800"></div>
                <span>React_19</span>
              </div>
            </div>
          </div>

          <div className="mt-20 flex justify-center">
             <div className="flex items-center gap-4 px-6 py-2 bg-neutral-900/30 border border-neutral-900/50 rounded-full">
               <span className="text-[8px] font-mono text-neutral-700 uppercase tracking-widest">Global_Status</span>
               <div className="flex gap-1">
                 {['SFO', 'NYC', 'BBI', 'NDLS'].map(loc => (
                   <span key={loc} className="text-[8px] font-mono text-neutral-500 px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">{loc}</span>
                 ))}
               </div>
               <div className="w-1 h-1 rounded-full bg-emerald-500"></div>
               <span className="text-[8px] font-mono text-emerald-500 font-bold">LIFELINE_ACTIVE</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
