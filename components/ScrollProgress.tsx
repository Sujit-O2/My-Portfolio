
import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScroll((currentScroll / totalScroll) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] hidden lg:flex flex-col items-center gap-4">
      <span className="text-[10px] font-mono font-bold text-rose-500 origin-center -rotate-90 mb-4">
        {Math.round(scroll)}%
      </span>
      <div className="w-1 h-64 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
        <div 
          className="w-full bg-gradient-to-b from-rose-500 to-emerald-500 transition-all duration-100 ease-out"
          style={{ height: `${scroll}%` }}
        ></div>
      </div>
      <span className="text-[10px] font-mono font-bold text-neutral-500 origin-center -rotate-90 mt-4">
        SYNCING
      </span>
    </div>
  );
};
