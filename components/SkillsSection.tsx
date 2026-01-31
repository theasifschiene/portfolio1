
import React from 'react';
import { SKILLS_DETAILED } from '../constants';

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-blue-600 dark:text-blue-400 font-black tracking-[0.4em] text-xs uppercase transition-colors duration-300">Arsenal</span>
          <h2 className="text-5xl font-black mt-4 mb-6 text-slate-900 dark:text-white tracking-tighter uppercase transition-colors duration-300">Professional Skills</h2>
          <div className="h-2 w-24 bg-blue-600 dark:bg-blue-400 rounded-full mx-auto transition-colors duration-300"></div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/30 p-12 md:p-20 rounded-[4rem] border border-slate-200/40 dark:border-slate-700/50 shadow-inner transition-colors duration-500">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10">
            {SKILLS_DETAILED.map((skill) => (
              <div 
                key={skill.name} 
                className="group flex flex-col items-center justify-center text-center p-10 bg-white dark:bg-slate-900 rounded-[3rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 hover:ring-2 hover:ring-blue-600/50 dark:hover:ring-blue-400/50 transition-all duration-500"
              >
                <div className={`w-24 h-24 rounded-[2rem] bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-8 shadow-sm border border-slate-100 dark:border-slate-700 transition-all duration-500 group-hover:bg-white dark:group-hover:bg-slate-800 group-hover:scale-110`}>
                   <i className={`${skill.icon} text-5xl ${skill.color} transition-all duration-300`}></i>
                </div>
                <h4 className="font-black text-[13px] uppercase tracking-[0.15em] text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 whitespace-nowrap">
                  {skill.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-20 p-12 bg-slate-900 dark:bg-blue-600 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-3xl transition-all duration-500">
           <div className="text-center md:text-left">
              <h3 className="text-3xl font-black uppercase tracking-tighter italic">Expert-Level Full Stack Architecture</h3>
              <p className="text-white/70 font-bold mt-3 text-lg">Mastering the bridge between complex data logic and high-end visual experiences.</p>
           </div>
           <a href="#contact" className="px-12 py-6 bg-white text-slate-900 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:scale-110 hover:shadow-2xl transition-all active:scale-95 whitespace-nowrap">
             Get in Touch
           </a>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
