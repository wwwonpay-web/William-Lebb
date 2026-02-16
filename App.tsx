
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Values from './components/Values';
import Projects from './components/Projects';
import Updates from './components/Updates';
import AIChat from './components/AIChat';
import { USER_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        <Values />
        <Projects />
        <Updates />
        <AIChat />
        
        {/* Contact CTA */}
        <section className="py-40 px-6 text-center bg-zinc-950">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter serif italic mb-8">
            Let's build something <br />
            exceptional together.
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
            <a 
              href={`mailto:${USER_INFO.email}`}
              className="px-12 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all text-sm"
            >
              Get in touch
            </a>
            <a 
              href={USER_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-4 border border-zinc-800 text-white font-bold uppercase tracking-widest hover:bg-zinc-900 transition-all text-sm"
            >
              View GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-zinc-900 bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-zinc-600">
          <div className="mb-6 md:mb-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em]">&copy; 2024 {USER_INFO.name}</p>
          </div>
          <div className="flex space-x-8 text-[10px] font-bold uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <div className="mt-6 md:mt-0 text-[10px] font-mono">
            EST. 2024 / BUILD_V0.9.1
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
