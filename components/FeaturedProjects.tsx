
import React from 'react';
import { FEATURED_PROJECTS } from '../constants';

const FeaturedProjects: React.FC = () => {
  return (
    <section id="featured" className="py-24 bg-slate-50 dark:bg-slate-800/20 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-blue-600 dark:text-blue-400 font-black tracking-[0.4em] text-xs uppercase transition-colors duration-300">Case Studies</span>
          <h2 className="text-5xl font-black mt-4 mb-6 text-slate-900 dark:text-white tracking-tighter uppercase transition-colors duration-300">Featured Work</h2>
          <div className="h-2 w-24 bg-blue-600 dark:bg-blue-400 rounded-full mx-auto transition-colors duration-300"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {FEATURED_PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[3rem] overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] transition-all duration-700 flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms] opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-all duration-700"></div>
                
                {/* Status Indicator */}
                <div className="absolute top-6 right-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[9px] font-black text-white uppercase tracking-widest">
                  Active Production
                </div>
              </div>
              
              <div className="p-12 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-[10px] font-black uppercase tracking-widest border border-slate-200 dark:border-slate-800 transition-colors duration-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-black mb-6 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-300 leading-tight">
                  {project.title}
                </h3>
                <div className="space-y-4 mb-10 flex-1">
                  {project.description.split('. ').map((sentence, idx) => {
                    const parts = sentence.split(': ');
                    const label = parts.length > 1 ? parts[0] : null;
                    const content = parts.length > 1 ? parts[1] : parts[0];
                    return (
                      <p key={idx} className="text-slate-600 dark:text-slate-400 leading-relaxed text-base font-medium transition-colors duration-300">
                        {label ? (
                          <>
                            <span className="text-blue-600 dark:text-cyan-400 font-black uppercase tracking-tighter text-[11px] mr-2">
                              {label}:
                            </span>
                            {content}
                          </>
                        ) : (
                          sentence
                        )}
                      </p>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href={project.link || "#"} 
                    className="py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[1.25rem] font-black text-xs uppercase tracking-widest hover:shadow-xl transition-all active:scale-95 text-center flex items-center justify-center gap-2"
                  >
                    Launch <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                  </a>
                  <button className="py-5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-[1.25rem] font-black text-xs uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95 flex items-center justify-center gap-2">
                    GitHub <i className="fa-brands fa-github text-sm"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
