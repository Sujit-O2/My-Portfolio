
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { DetailedAbout } from './components/DetailedAbout';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { GithubRepoArchive } from './components/GithubRepoArchive';
import { Workflow } from './components/Workflow';
import { Skills } from './components/Skills';
import { GitHubStats } from './components/GitHubStats';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { ChatBot as AiAssistant } from './components/ChatBot';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { TechRibbon } from './components/TechRibbon';

const App: React.FC = () => {
  return (
    <div className="min-h-screen dark:bg-neutral-950 bg-slate-50 relative transition-colors duration-300 selection:bg-rose-500 selection:text-white">
      <CustomCursor />
      <ScrollProgress />
      
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
      <div className="fixed inset-0 z-0 animate-flow-dark pointer-events-none opacity-40 hidden dark:block"></div>
      
      <div className="relative z-10 flex flex-col">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <DetailedAbout />
          <TechRibbon />
          <Skills />
          <Workflow />
          <Experience />
          <Projects />
          <GithubRepoArchive />
          <Certifications />
          <GitHubStats />
          <Achievements />
        </main>
        <Contact />
      </div>
      
      <AiAssistant />
    </div>
  );
};

export default App;
