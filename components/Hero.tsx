
import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { ASSETS } from '../media';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative flex items-center transition-all duration-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          
          <div className="order-2 lg:order-1 relative">
            <h1 className="text-8xl md:text-[10rem] font-black tracking-tighter leading-[0.8] text-slate-900 dark:text-white transition-colors duration-500 uppercase">
              Asif Juman <br/> 
              <span className="text-blue-600 dark:text-cyan-400 italic">PK</span>
            </h1>

            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-3xl bg-blue-600/10 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 text-[14px] font-black mt-12 mb-12 tracking-[0.3em] border border-blue-200 dark:border-cyan-500/20 uppercase shadow-lg backdrop-blur-2xl">
              Python Full Stack Developer
            </div>

            <div className="relative group mb-14 transition-all duration-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[3.5rem] blur-xl opacity-0 group-hover:opacity-30 transition duration-1000"></div>
              <div className="relative p-12 bg-white/60 dark:bg-slate-950/60 rounded-[3.5rem] border border-slate-200/50 dark:border-cyan-500/20 shadow-2xl transition-all duration-500 backdrop-blur-3xl">
                <div className="flex flex-col gap-8">
                  <div>
                    <h3 className="text-[12px] font-black mb-6 flex items-center gap-4 uppercase tracking-[0.5em] text-blue-600 dark:text-cyan-400">
                      <i className="fa-solid fa-diamond text-[8px]"></i> Mission Statement
                    </h3>
                    <p className="text-slate-700 dark:text-slate-100 leading-relaxed font-bold text-2xl md:text-3xl transition-colors duration-300 tracking-tight">
                      Architecting resilient <span className="text-blue-600 dark:text-cyan-400">digital ecosystems</span> at Febno Technology. Focused on the convergence of heavy-lifting Python logic and immersive Angular interfaces.
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-between pt-12 border-t border-slate-200/60 dark:border-cyan-500/10 transition-colors">
                    <div className="flex flex-wrap gap-16">
                      <div>
                        <p className="text-[11px] font-black uppercase text-slate-400 dark:text-slate-500 mb-2 tracking-[0.3em]">Specialization</p>
                        <p className="font-black text-slate-900 dark:text-slate-100 text-lg">Django + DRF + Angular</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-black uppercase text-slate-400 dark:text-slate-500 mb-2 tracking-[0.3em]">Based In</p>
                        <p className="font-black text-slate-900 dark:text-slate-100 text-lg">Kerala, India</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 mt-6 sm:mt-0">
                      <a 
                        href={SOCIAL_LINKS.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white hover:bg-blue-600 dark:hover:bg-cyan-500 hover:text-white transition-all shadow-lg hover:-translate-y-1"
                      >
                        <i className="fa-brands fa-github text-xl"></i>
                      </a>
                      <a 
                        href={SOCIAL_LINKS.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-[#0077B5] dark:text-white hover:bg-[#0077B5] hover:text-white transition-all shadow-lg hover:-translate-y-1"
                      >
                        <i className="fa-brands fa-linkedin-in text-xl"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-8">
              <a href="#contact" className="px-14 py-7 bg-blue-600 dark:bg-cyan-500 hover:bg-blue-700 dark:hover:bg-cyan-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] transition-all shadow-2xl shadow-blue-600/40 dark:shadow-cyan-500/30 flex items-center gap-4 active:scale-95">
                Work With Me <i className="fa-solid fa-arrow-right"></i>
              </a>
              <a href="#featured" className="px-14 py-7 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-cyan-500/20 text-slate-900 dark:text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] transition-all hover:border-blue-600 dark:hover:border-cyan-400 hover:shadow-2xl active:scale-95 flex items-center gap-4">
                View Stack <i className="fa-solid fa-code"></i>
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 -m-20 border-2 border-blue-600/5 dark:borderc:\Users\ASIFJUMAN\OneDrive\Pictures\photos\ChatGPT Image Jan 28, 2026, 10_21_48 PM.2.png-cyan-500/10 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 -m-10 border border-blue-600/10 dark:border-cyan-400/10 rounded-full animate-pulse animation-delay-2000"></div>
              
              <div className="relative w-80 h-80 md:w-[580px] md:h-[580px] p-6 bg-white/40 dark:bg-slate-950/40 rounded-[6rem] shadow-2xl border border-slate-200/50 dark:border-cyan-500/10 transition-all duration-1000 group-hover:rotate-1 overflow-hidden backdrop-blur-3xl">
                <div className="w-full h-full rounded-[4.5rem] overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img 
                    src={ASSETS.PROFILE.main} 
                    alt="Asif Juman PK" 
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[3000ms]"
                  />
                </div>
                
                {/* Available for Work Badge - Moved to bottom and resized */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-4 bg-white/95 dark:bg-slate-950/90 backdrop-blur-3xl rounded-3xl border border-slate-200/50 dark:border-cyan-500/30 shadow-2xl transition-all duration-500 group-hover:-translate-y-2 whitespace-nowrap z-20">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 animate-bounce">
                      <i className="fa-solid fa-bolt text-xs"></i>
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Status</p>
                      <p className="font-black text-slate-900 dark:text-white uppercase text-[10px] tracking-wider">Available for Work</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
