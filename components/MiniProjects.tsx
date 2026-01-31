
import React from 'react';
import { MINI_PROJECTS } from '../constants';

const MiniProjects: React.FC = () => {
  // Duplicate list multiple times for a seamless infinite loop
  const doubledProjects = [...MINI_PROJECTS, ...MINI_PROJECTS, ...MINI_PROJECTS];

  return (
    <section id="mini" className="py-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="w-12 h-[2px] bg-cyan-500"></span>
          <span className="text-cyan-500 font-black tracking-[0.4em] text-xs uppercase">Quick Prototypes</span>
        </div>
        <h2 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase transition-colors duration-300">
          Mini Applications
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium text-lg max-w-2xl">
          A selection of 8 utility tools and experiments including Weather Trackers, To-Do lists, and Restaurant platforms built with DRF and Angular.
        </p>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full">
        {/* Gradients to fade edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10"></div>

        <div className="flex animate-scroll whitespace-nowrap gap-8 py-8 px-4">
          {doubledProjects.map((project, index) => (
            <div 
              key={`${project.id}-${index}`}
              className="flex-shrink-0 w-[320px] p-8 bg-white dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-cyan-500/10 rounded-[2.5rem] shadow-xl hover:border-cyan-500/50 hover:shadow-cyan-500/5 transition-all group relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-500/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="w-16 h-16 bg-blue-50 dark:bg-cyan-900/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-cyan-400 mb-6 group-hover:rotate-12 transition-all">
                 <i className={`fa-solid ${
                   project.title.toLowerCase().includes('weather') ? 'fa-cloud-sun' : 
                   project.title.toLowerCase().includes('todo') ? 'fa-list-check' : 
                   project.title.toLowerCase().includes('restaurant') ? 'fa-utensils' : 
                   project.title.toLowerCase().includes('drf') ? 'fa-gears' : 'fa-code'
                 } text-2xl`}></i>
              </div>
              
              <h3 className="text-2xl font-black mb-3 text-slate-900 dark:text-white tracking-tight">{project.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 whitespace-normal leading-relaxed font-bold">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                 {project.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                      {tech}
                    </span>
                 ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="inline-flex items-center gap-4 px-6 py-2 bg-slate-100 dark:bg-slate-900 rounded-full border border-slate-200 dark:border-cyan-500/10">
          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Continuous Auto-Scroll Active</span>
        </div>
      </div>
    </section>
  );
};

export default MiniProjects;
