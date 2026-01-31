
import React, { useState } from 'react';
import { ASSETS } from '../media';

const UIUXSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mockup' | 'wireframe'>('mockup');

  const uxProcess = [
    { step: '01', title: 'Research', desc: 'Analyzing user behavior and competitor landscapes to define core requirements.', icon: 'fa-magnifying-glass' },
    { step: '02', title: 'Wireframing', desc: 'Architecting information through low-fidelity sketches and structural layouts.', icon: 'fa-layer-group' },
    { step: '03', title: 'Prototyping', desc: 'Building interactive flows to test usability and refine navigation patterns.', icon: 'fa-microchip' },
    { step: '04', title: 'Visual Design', desc: 'Applying high-fidelity aesthetics, typography, and brand identity systems.', icon: 'fa-palette' },
  ];

  const designs = [
    { 
      title: 'Holo-Human 3D', 
      desc: 'Holographic interface for 3D body measurements and garment fitting.',
      mockup: ASSETS.UI_UX.human3DMockup,
      wireframe: ASSETS.UI_UX.human3DWireframe,
      tags: ['3D UX', 'Holography']
    },
    { 
      title: 'Fintech Dashboard', 
      desc: 'Modular banking interface with real-time asset tracking and AI insights.',
      mockup: ASSETS.UI_UX.fintechMockup,
      wireframe: ASSETS.UI_UX.fintechWireframe,
      tags: ['SaaS', 'Data Viz']
    },
    { 
      title: 'Eco-Retail App', 
      desc: 'Mobile-first e-commerce flow focused on sustainable product discovery.',
      mockup: ASSETS.UI_UX.ecoRetailMockup,
      wireframe: ASSETS.UI_UX.ecoRetailWireframe,
      tags: ['Mobile UX', 'E-com']
    }
  ];

  return (
    <section id="uiux" className="py-32 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-end justify-between mb-24 gap-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-blue-600"></span>
              <span className="text-blue-600 font-black tracking-[0.4em] text-xs uppercase">Design System</span>
            </div>
            <h2 className="text-6xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-[0.9]">
              UI/UX <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Mastery</span>
            </h2>
            <p className="mt-8 text-slate-600 dark:text-slate-400 text-xl font-medium leading-relaxed max-w-2xl">
              I don't just write code; I architect experiences. My design philosophy centers on <span className="text-slate-900 dark:text-white font-black underline decoration-blue-500/30">User-Centric Architecture</span> and pixel-perfect execution.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
             <button 
               onClick={() => setActiveTab('mockup')}
               className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'mockup' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
             >
               Mockups
             </button>
             <button 
               onClick={() => setActiveTab('wireframe')}
               className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'wireframe' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
             >
               Wireframes
             </button>
          </div>
        </div>

        {/* UX Process Visualization */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {uxProcess.map((item, idx) => (
            <div key={idx} className="relative group p-8 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 hover:border-blue-500/50 transition-all hover:shadow-2xl hover:-translate-y-2">
              <span className="absolute top-6 right-8 text-4xl font-black opacity-5 dark:opacity-10 group-hover:opacity-20 transition-opacity italic">{item.step}</span>
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 mb-6 transition-transform group-hover:scale-110">
                <i className={`fa-solid ${item.icon} text-xl`}></i>
              </div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3 uppercase tracking-tight">{item.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {designs.map((design, idx) => (
            <div key={idx} className="flex flex-col group">
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 bg-slate-200 dark:bg-slate-800">
                <img 
                  src={activeTab === 'mockup' ? design.mockup : design.wireframe} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" 
                  alt={design.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                
                {/* Floating Tags */}
                <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                  {design.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-[9px] font-black text-white uppercase tracking-widest border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h5 className="text-3xl font-black uppercase tracking-tighter leading-none mb-3">{design.title}</h5>
                  <p className="text-white/70 text-sm font-bold leading-relaxed">{design.desc}</p>
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between px-4">
                 <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 hover:gap-4 transition-all">
                   View Case Study <i className="fa-solid fa-arrow-right"></i>
                 </button>
                 <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="user" className="w-full h-full object-cover" />
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-32 relative rounded-[4rem] overflow-hidden bg-slate-900 dark:bg-blue-600 p-12 md:p-20 text-center lg:text-left">
           <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
           <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl">
                 <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight italic">Have a design <br/>challenge?</h3>
                 <p className="mt-6 text-white/70 text-lg font-bold">From low-fidelity wireframes to high-conversion UI systems, I help brands build products people love to use.</p>
              </div>
              <a href="#contact" className="px-12 py-6 bg-white text-slate-900 rounded-3xl font-black text-sm uppercase tracking-widest hover:scale-105 hover:shadow-2xl transition-all active:scale-95 whitespace-nowrap">
                Start a Project
              </a>
           </div>
        </div>
      </div>
    </section>
  );
};

export default UIUXSection;
