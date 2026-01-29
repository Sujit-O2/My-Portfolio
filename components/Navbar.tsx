
import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { HackerRankIcon, LeetCodeIcon } from "./Icons";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Arsenal', href: '#skills' },
    { name: 'Trajectory', href: '#experience' },
    { name: 'Vault', href: '#projects' },
    { name: 'Matrix', href: '#github-matrix' },
    { name: 'Credentials', href: '#certifications' },
  ];

  return (
    <motion.nav 
      initial={{ y: -120, opacity: 0, scale: 0.9 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 1.2,
        delay: 0.2
      }}
      className={`fixed w-full z-50 transition-all duration-700 flex justify-center ${scrolled ? 'top-6' : 'top-0'}`}
    >
      <div className={`w-full max-w-6xl mx-6 flex items-center justify-between transition-all duration-700 px-8 ${
        scrolled ? 'h-14 bg-neutral-900/60 backdrop-blur-3xl border border-neutral-800/50 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.4)]' : 'h-24 bg-transparent'
      }`}>
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="p-2 bg-rose-600 rounded-xl shadow-lg shadow-rose-600/20 group-hover:rotate-12 transition-transform">
            <Terminal size={18} className="text-white" />
          </div>
          <span className="font-mono font-black text-sm tracking-tighter text-white uppercase group-hover:text-rose-500 transition-colors">
            {RESUME_DATA.name.split(' ')[0]}.sys
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-white transition-all hover:scale-105 active:scale-95">
              {link.name}
            </a>
          ))}
          <div className="h-4 w-px bg-neutral-800 mx-2"></div>
          <div className="flex items-center gap-6">
            <a href={RESUME_DATA.leetcode} target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-all text-neutral-500 hover:text-orange-500"><LeetCodeIcon /></a>
            <a href={RESUME_DATA.hackerrank} target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-all text-neutral-500 hover:text-emerald-500"><HackerRankIcon /></a>
            <a href={`https://github.com/${RESUME_DATA.contact.github}`} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-all hover:scale-125"><Github size={20} /></a>
          </div>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-neutral-400 hover:text-white transition-colors">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: -20, scale: 0.95 }} 
            className="absolute top-20 left-6 right-6 lg:hidden overflow-hidden bg-neutral-950/95 backdrop-blur-3xl border border-neutral-800 rounded-[2.5rem] p-10 shadow-2xl"
          >
            <div className="space-y-8 text-center">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block text-2xl font-black text-neutral-400 hover:text-rose-500 transition-colors uppercase tracking-[0.2em] font-mono">
                  {link.name}
                </a>
              ))}
              <div className="pt-8 border-t border-neutral-800 flex justify-center gap-12 items-center">
                <a href={RESUME_DATA.leetcode} className="hover:scale-125 transition-all scale-150"><LeetCodeIcon /></a>
                <a href={RESUME_DATA.hackerrank} className="hover:scale-125 transition-all scale-150"><HackerRankIcon /></a>
                <a href={`https://github.com/${RESUME_DATA.contact.github}`} className="hover:scale-125 transition-all text-white scale-150"><Github size={24} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
