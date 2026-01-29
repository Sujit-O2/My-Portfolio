import React from 'react';

export const ParticleBackground: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className={`absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob ${isDark ? 'bg-violet-900/40' : 'bg-purple-200'}`}></div>
      <div className={`absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-2000 ${isDark ? 'bg-indigo-900/40' : 'bg-indigo-200'}`} style={{ animationDelay: '2s' }}></div>
      <div className={`absolute bottom-[-20%] left-[20%] w-[500px] h-[500px] rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-blob animation-delay-4000 ${isDark ? 'bg-fuchsia-900/40' : 'bg-pink-200'}`} style={{ animationDelay: '4s' }}></div>
    </div>
  );
};