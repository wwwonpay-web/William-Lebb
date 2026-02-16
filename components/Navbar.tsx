
import React from 'react';
import { USER_INFO } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-bold text-lg tracking-tighter uppercase">
          {USER_INFO.name}<span className="text-zinc-500 italic">.</span>
        </a>
        <div className="hidden md:flex space-x-8 text-sm font-medium tracking-tight text-zinc-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#values" className="hover:text-white transition-colors">Values</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#updates" className="hover:text-white transition-colors">Updates</a>
          <a href="#ai-chat" className="hover:text-white transition-colors">Ask AI</a>
        </div>
        <a 
          href={`mailto:${USER_INFO.email}`}
          className="bg-white text-black px-4 py-1.5 text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
