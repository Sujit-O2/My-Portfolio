
import React from 'react';

const technologies = [
  "JAVA", "SPRING BOOT", "FASTAPI", "PYTHON", "REACT", "DOCKER", "POSTGRESQL", 
  "JWT", "SWING", "GIT", "POSTMAN", "REST APIS", "MICROSERVICES", "KAFKA", "REDIS"
];

export const TechRibbon: React.FC = () => {
  return (
    <div className="py-20 overflow-hidden bg-neutral-950 border-y border-neutral-900 relative">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>
      <div className="flex whitespace-nowrap animate-shimmer">
        {/* Double the array for seamless loop */}
        {[...technologies, ...technologies, ...technologies].map((tech, i) => (
          <span 
            key={i} 
            className="text-7xl md:text-9xl font-black font-mono dark:text-neutral-900 mx-12 tracking-tighter hover:text-emerald-500/10 transition-colors cursor-default"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
