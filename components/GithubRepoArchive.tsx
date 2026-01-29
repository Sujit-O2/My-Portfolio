
import React, { useEffect, useState } from 'react';
import { Github, Star, GitFork, ExternalLink, Code, FolderGit2, Loader2, Plus, Zap } from 'lucide-react';
import { Reveal } from './Reveal';
import { motion, AnimatePresence } from 'framer-motion';

interface Repo {
  name: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  description: string;
}

export const GithubRepoArchive: React.FC = () => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [displayCount, setDisplayCount] = useState(6);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/Sujit-O2/repos?sort=updated&per_page=100');
        const data = await response.json();
        if (Array.isArray(data)) {
          setRepos(data);
        }
      } catch (error) {
        console.error("Failed to load repositories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  const visibleRepos = repos.slice(0, displayCount);

  return (
    <section id="github-matrix" className="py-40 bg-neutral-950 relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-24 space-y-6">
            <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-emerald-500 font-mono">Live_Data_Sync</h2>
            <h3 className="text-5xl md:text-6xl font-serif text-white italic leading-tight">Source Code Matrix.</h3>
            <p className="text-neutral-500 font-mono text-[9px] uppercase tracking-widest">Real-time status of Sujit-O2 repositories</p>
          </div>
        </Reveal>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="text-emerald-500 animate-spin" size={40} />
            <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-[0.3em]">Establishing_Link...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {visibleRepos.map((repo, idx) => (
                <motion.div
                  key={repo.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx % 6 * 0.05 }}
                  className="h-full"
                >
                  <a 
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-8 bg-neutral-900/10 border border-neutral-900 rounded-[2.5rem] group hover:border-emerald-500/30 transition-all block relative overflow-hidden h-full flex flex-col hover:bg-neutral-900/20"
                  >
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                      <FolderGit2 size={60} />
                    </div>
                    
                    <div className="flex justify-between items-start mb-8">
                      <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl text-neutral-500 group-hover:text-emerald-500 transition-colors">
                        <Code size={18} />
                      </div>
                      <ExternalLink size={14} className="text-neutral-700 group-hover:text-white transition-colors" />
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors truncate">{repo.name}</h4>
                    <p className="text-[11px] text-neutral-500 line-clamp-3 mb-6 font-light h-12 leading-relaxed">
                      {repo.description || "Experimental source code for architectural validation."}
                    </p>
                    
                    <div className="flex-1"></div>
                    
                    <div className="flex items-center gap-2 mb-8">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest">
                        {repo.language || "Unknown"}
                      </span>
                    </div>

                    <div className="flex gap-6 text-[10px] font-mono font-black text-neutral-500">
                      <div className="flex items-center gap-1.5 group-hover:text-yellow-500 transition-colors">
                        <Star size={12} /> {repo.stargazers_count}
                      </div>
                      <div className="flex items-center gap-1.5 group-hover:text-emerald-500 transition-colors">
                        <GitFork size={12} /> {repo.forks_count}
                      </div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6">
          {displayCount < repos.length && !loading && (
            <>
              <button 
                onClick={() => setDisplayCount(prev => Math.min(prev + 6, repos.length))}
                className="px-12 py-5 bg-neutral-900 border border-neutral-800 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] flex items-center gap-4 hover:border-emerald-500 transition-all transform hover:scale-105 active:scale-95"
              >
                Sync More <Plus size={18} />
              </button>
              <button 
                onClick={() => setDisplayCount(repos.length)}
                className="px-12 py-5 bg-emerald-500 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] flex items-center gap-4 hover:bg-rose-600 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-emerald-500/20"
              >
                Deploy All <Zap size={18} />
              </button>
            </>
          )}
          <a 
            href="https://github.com/Sujit-O2" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-12 py-5 bg-white text-black rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] flex items-center gap-4 hover:bg-rose-600 hover:text-white transition-all transform hover:scale-105"
          >
            Visit Profile <Github size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};
