
import React from 'react';
import { VALUES } from '../constants';

const Values: React.FC = () => {
  return (
    <section id="values" className="py-24 px-6 max-w-6xl mx-auto border-b border-zinc-900">
      <div className="flex items-end justify-between mb-16">
        <h2 className="text-4xl font-bold tracking-tighter uppercase">Core Philosophy</h2>
        <div className="h-px flex-1 bg-zinc-900 mx-8 mb-3"></div>
        <span className="text-xs text-zinc-500 font-mono tracking-widest">00 / VALUES</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {VALUES.map((value, index) => (
          <div key={index} className="space-y-4">
            <span className="text-[10px] font-mono text-zinc-700">0{index + 1}</span>
            <h3 className="text-xl font-bold tracking-tight text-white uppercase">{value.title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed border-l border-zinc-800 pl-4">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Values;
