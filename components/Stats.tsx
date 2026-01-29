
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Zap, Coffee, GitPullRequest } from 'lucide-react';
import { Reveal } from './Reveal';

const stats = [
  { label: 'Lines of Code', value: '150k+', icon: <Code2 className="text-emerald-500" /> },
  { label: 'FastAPI Endpoints', value: '45+', icon: <Zap className="text-rose-500" /> },
  { label: 'Project Repos', value: '30+', icon: <GitPullRequest className="text-emerald-500" /> },
  { label: 'Coffee / Tea', value: '∞', icon: <Coffee className="text-rose-500" /> },
];

export const Stats: React.FC = () => {
  return (
    <section className="py-24 border-y dark:border-neutral-900 border-slate-200 bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-2xl dark:bg-neutral-900/50 bg-white shadow-xl border dark:border-neutral-800">
                  {stat.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-4xl font-bold font-mono tracking-tighter dark:text-white">
                    {stat.value}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.2em] dark:text-neutral-500 font-bold">
                    {stat.label}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
