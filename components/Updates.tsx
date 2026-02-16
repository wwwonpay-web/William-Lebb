
import React from 'react';
import { UPDATES } from '../constants';

const Updates: React.FC = () => {
  return (
    <section id="updates" className="py-24 px-6 max-w-6xl mx-auto border-t border-zinc-900">
      <div className="flex items-end justify-between mb-16">
        <h2 className="text-4xl font-bold tracking-tighter uppercase">Recent Updates</h2>
        <div className="h-px flex-1 bg-zinc-900 mx-8 mb-3"></div>
        <span className="text-xs text-zinc-500 font-mono tracking-widest">02 / LOGS</span>
      </div>

      <div className="space-y-px">
        {UPDATES.map((update) => (
          <div 
            key={update.id} 
            className="group flex flex-col md:flex-row md:items-center py-10 border-b border-zinc-900 hover:bg-zinc-950 transition-colors px-4"
          >
            <div className="md:w-1/4 mb-4 md:mb-0">
              <span className="text-xs font-mono text-zinc-600">{update.date}</span>
              <div className="text-[10px] uppercase font-bold text-zinc-500 mt-1 tracking-widest">
                {update.category}
              </div>
            </div>
            <div className="md:w-3/4">
              <h3 className="text-xl font-bold mb-2 group-hover:text-zinc-200 transition-colors">{update.title}</h3>
              <p className="text-zinc-500 text-sm max-w-xl leading-relaxed">
                {update.content}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-zinc-600 text-xs italic">More updates coming as the build progresses.</p>
      </div>
    </section>
  );
};

export default Updates;
