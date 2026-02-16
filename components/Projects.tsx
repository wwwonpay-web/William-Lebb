
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex items-end justify-between mb-16">
        <h2 className="text-4xl font-bold tracking-tighter uppercase">Selected Works</h2>
        <div className="h-px flex-1 bg-zinc-900 mx-8 mb-3"></div>
        <span className="text-xs text-zinc-500 font-mono tracking-widest">01 / PROJECTS</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div 
            key={project.id} 
            className="group relative bg-zinc-950 border border-zinc-900 p-8 hover:border-zinc-700 transition-all duration-500"
          >
            <div className="flex justify-between items-start mb-6">
              <span className={`text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider ${
                project.status === 'Completed' ? 'bg-zinc-800 text-zinc-400' : 'bg-white text-black'
              }`}>
                {project.status}
              </span>
              <a href={project.link} className="text-zinc-600 group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
            <h3 className="text-2xl font-bold mb-3 tracking-tight">{project.title}</h3>
            <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="text-[10px] font-mono text-zinc-600 border border-zinc-900 px-2 py-0.5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
