
import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailingPos, setTrailingPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setIsHidden(false);
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('clickable') ||
        target.getAttribute('role') === 'button';
      
      setIsHovering(!!isClickable);
    };

    const onMouseLeave = () => setIsHidden(true);
    const onMouseEnter = () => setIsHidden(false);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  // Smoother trailing effect
  useEffect(() => {
    let animationFrame: number;
    const follow = () => {
      setTrailingPos(prev => ({
        x: prev.x + (position.x - prev.x) * 0.15,
        y: prev.y + (position.y - prev.y) * 0.15,
      }));
      animationFrame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(animationFrame);
  }, [position]);

  return (
    <>
      <div 
        className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-300 w-2 h-2 bg-zinc-900 dark:bg-white rounded-full ${isHidden ? 'opacity-0' : 'opacity-100'}`}
        style={{ transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0)` }}
      />
      <div 
        className={`fixed top-0 left-0 pointer-events-none z-[9998] transition-all duration-300 ease-out border border-zinc-400/50 dark:border-white/30 rounded-full ${
          isHidden ? 'opacity-0' : 'opacity-100'
        } ${
          isHovering ? 'w-16 h-16 -ml-8 -mt-8 bg-violet-500/5 border-violet-500/50 scale-125' : 'w-10 h-10 -ml-5 -mt-5 scale-100'
        }`}
        style={{ transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)` }}
      />
    </>
  );
};
