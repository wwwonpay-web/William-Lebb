
import React from 'react';
import { USER_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="about" className="pt-32 pb-20 px-6 max-w-6xl mx-auto border-b border-zinc-900">
      <div className="space-y-6">
        <span className="text-zinc-500 uppercase tracking-[0.3em] text-[10px] font-bold">
          Currently based in {USER_INFO.location}
        </span>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none serif italic">
          {USER_INFO.role}
        </h1>
        <p className="max-w-2xl text-xl text-zinc-400 leading-relaxed font-light">
          {USER_INFO.bio}
        </p>
        <div className="flex space-x-6 pt-4">
          {['Twitter', 'GitHub', 'LinkedIn'].map((platform) => (
            <a 
              key={platform}
              href={USER_INFO[platform.toLowerCase() as keyof typeof USER_INFO] as string}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase font-bold tracking-widest text-zinc-500 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
            >
              {platform}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
