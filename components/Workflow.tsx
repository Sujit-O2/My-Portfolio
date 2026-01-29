
import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Terminal, CheckCircle } from 'lucide-react';
import { Reveal } from './Reveal';

const steps = [
  { title: 'Deconstruction', desc: 'Analyzing complex requirements into modular logical units.', icon: <Search size={20} /> },
  { title: 'Architecture', desc: 'Designing database schemas and microservice bridges.', icon: <PenTool size={20} /> },
  { title: 'Execution', desc: 'Agile sprints with clean, documented implementation.', icon: <Terminal size={20} /> },
  { title: 'Validation', desc: 'Unit testing and API documentation via Swagger/Postman.', icon: <CheckCircle size={20} /> },
];

export const Workflow: React.FC = () => {
  return (
    <section className="py-40 bg-neutral-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="mb-24">
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-rose-500 mb-6 text-center">Development Protocol</h2>
            <h3 className="text-5xl font-serif dark:text-white text-center italic">The Method to the Magic.</h3>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <Reveal key={idx} delay={idx * 150}>
              <div className="relative p-8 rounded-[2rem] border dark:border-neutral-800 dark:bg-neutral-950/50 hover:border-emerald-500/50 transition-all group overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <div className="text-9xl font-black font-mono">{idx + 1}</div>
                </div>
                <div className="mb-8 w-12 h-12 rounded-xl dark:bg-neutral-900 flex items-center justify-center text-emerald-500 border border-neutral-800">
                  {step.icon}
                </div>
                <h4 className="text-xl font-bold dark:text-white mb-4">{step.title}</h4>
                <p className="text-sm dark:text-neutral-500 leading-relaxed">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
