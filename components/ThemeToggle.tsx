
import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  toggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, toggle }) => {
  return (
    <button
      onClick={toggle}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-yellow-400 shadow-lg hover:scale-110 transition-all duration-300 group"
      aria-label="Toggle Theme"
    >
      <div className="relative w-6 h-6">
        <Sun 
          size={24} 
          className={`absolute inset-0 transform transition-all duration-500 ${isDark ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} 
        />
        <Moon 
          size={24} 
          className={`absolute inset-0 transform transition-all duration-500 text-cyan-300 ${isDark ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`} 
        />
      </div>
    </button>
  );
};
