
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Cpu, Sparkles, Binary } from 'lucide-react';
import { generateResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Neural link established. I have access to Sujit's career trajectory. How can I assist with your diagnostic?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => { if (isOpen) scrollToBottom(); }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    try {
      const responseText = await generateResponse(userMsg.text);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Transmission error. Connection lost.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' }}
            className="w-[340px] sm:w-[380px] h-[500px] bg-neutral-900/90 backdrop-blur-2xl border border-neutral-800 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden mb-6"
          >
            <div className="p-5 border-b border-neutral-800 flex justify-between items-center bg-black/40">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-rose-500/20">
                  <Binary size={16} />
                </div>
                <div>
                  <h3 className="text-[10px] font-black text-white uppercase tracking-widest">Sujit_v4.AI</h3>
                  <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-tighter block">Status: Optimal</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-white transition-all"><X size={18} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-hide">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`max-w-[85%] rounded-[1.2rem] px-4 py-3 text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-rose-500 text-white rounded-br-none' 
                      : 'bg-neutral-800 text-neutral-300 rounded-tl-none border border-neutral-700/30'
                  }`}>
                    {msg.text}
                  </motion.div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                   <div className="bg-neutral-800/40 border border-neutral-800 px-4 py-3 rounded-xl flex items-center gap-3">
                     <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                     <span className="text-[9px] font-bold text-neutral-600 uppercase tracking-widest">Processing_Data</span>
                   </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-5 bg-black/20 border-t border-neutral-800 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Diagnostic query..."
                className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-neutral-700 font-mono"
              />
              <button 
                type="submit" 
                disabled={isLoading || !input.trim()}
                className="bg-white text-black w-10 h-10 rounded-xl flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all disabled:opacity-20 active:scale-90"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-14 h-14 bg-white hover:bg-rose-500 text-black hover:text-white rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 hover:rotate-6 active:scale-90"
      >
        {isOpen ? <X size={24} /> : (
          <Sparkles size={24} className="group-hover:scale-110 transition-transform" />
        )}
      </button>
    </div>
  );
};
