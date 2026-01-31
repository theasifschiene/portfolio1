
import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';

const CVSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Using a robust sample PDF for demonstration. Replace with actual hosted CV link.
  const CV_FILE_URL = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = CV_FILE_URL;
    link.setAttribute('download', 'Asif_Juman_PK_Resume.pdf');
    link.setAttribute('target', '_blank');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewInBrowser = () => {
    window.open(CV_FILE_URL, '_blank');
  };

  return (
    <section id="cv" className="py-24 relative overflow-hidden bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative p-12 md:p-20 bg-blue-600 rounded-[4rem] text-white overflow-hidden shadow-[0_40px_100px_-20px_rgba(37,99,235,0.4)]">
          <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
          
          <div className="relative flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase italic">Professional <br/>Track Record</h2>
              <p className="text-xl opacity-90 max-w-2xl mb-12 leading-relaxed font-bold">
                Passionate Full Stack Developer with expert-level proficiency in Python, Django, and Angular. Transforming complex digital logic into high-impact user experiences.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                <button 
                  onClick={handleViewInBrowser}
                  className="px-12 py-6 bg-white text-blue-600 rounded-3xl font-black text-sm uppercase tracking-widest hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-4 active:scale-95"
                >
                  <i className="fa-solid fa-eye"></i> View CV
                </button>
                <button 
                  onClick={handleDownload}
                  className="px-12 py-6 bg-blue-800/40 border-2 border-white/20 text-white rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-blue-800/60 transition-all flex items-center gap-4 active:scale-95"
                >
                  <i className="fa-solid fa-download"></i> Download CV
                </button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full lg:w-auto px-8 py-3 bg-white/10 border border-white/20 rounded-2xl text-[10px] uppercase font-black tracking-widest hover:bg-white/20 transition-all"
                >
                  Interactive Online Preview
                </button>
              </div>
            </div>

            <div className="lg:w-1/3 bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20">
               <div className="space-y-10">
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg"><i className="fa-solid fa-code text-xl"></i></div>
                     <div>
                       <p className="text-[10px] font-black uppercase opacity-60 tracking-widest">Core Role</p>
                       <p className="font-black text-xl uppercase tracking-tighter">Python Full Stack Developer</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg"><i className="fa-solid fa-rocket text-xl"></i></div>
                     <div>
                       <p className="text-[10px] font-black uppercase opacity-60 tracking-widest">Experience</p>
                       <p className="font-black text-xl uppercase tracking-tighter">Febno Technology</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg"><i className="fa-solid fa-layer-group text-xl"></i></div>
                     <div>
                       <p className="text-[10px] font-black uppercase opacity-60 tracking-widest">Stacks</p>
                       <p className="font-black text-xl uppercase tracking-tighter">Django + Angular</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* CV Modal - High Visibility Preview */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/98 backdrop-blur-2xl" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-5xl h-[92vh] bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800">
            <div className="p-8 border-b dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white"><i className="fa-solid fa-file-invoice"></i></div>
                 <div>
                   <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">Curriculum Vitae</h3>
                   <p className="text-xs font-black text-blue-600 uppercase tracking-widest mt-1">Asif Juman PK</p>
                 </div>
               </div>
               <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-red-500 transition-all active:scale-90">
                 <i className="fa-solid fa-xmark text-xl"></i>
               </button>
            </div>
            <div className="flex-1 overflow-y-auto p-12 bg-white dark:bg-slate-900 scrollbar-hide">
              <div className="max-w-4xl mx-auto space-y-16">
                <header className="text-center space-y-6">
                  <h1 className="text-6xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">ASIF JUMAN PK</h1>
                  <p className="text-2xl font-black text-blue-600 uppercase tracking-widest">Python Full Stack Developer</p>
                  <div className="flex flex-wrap justify-center gap-10 text-sm font-black uppercase tracking-widest text-slate-500">
                    <span className="flex items-center gap-2"><i className="fa-solid fa-envelope text-blue-500"></i>{SOCIAL_LINKS.email}</span>
                    <span className="flex items-center gap-2"><i className="fa-solid fa-phone text-blue-500"></i>+91 7561092156</span>
                    <span className="flex items-center gap-2"><i className="fa-solid fa-location-dot text-blue-500"></i>Malappuram, Kerala</span>
                  </div>
                </header>

                <section className="space-y-6">
                  <h4 className="text-sm font-black uppercase tracking-[0.4em] text-blue-600 border-b-2 border-slate-100 dark:border-slate-800 pb-4">Professional Summary</h4>
                  <p className="text-xl font-bold leading-relaxed text-slate-800 dark:text-slate-200">Passionate Full Stack Developer with hands-on experience in building robust web applications. Expert in Django frameworks, real-time architectures (WebSockets/RTC), and modern frontend libraries. Committed to delivering high-performance software solutions.</p>
                </section>

                <section className="space-y-10">
                  <h4 className="text-sm font-black uppercase tracking-[0.4em] text-blue-600 border-b-2 border-slate-100 dark:border-slate-800 pb-4">Experience</h4>
                  <div className="space-y-4">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                      <h5 className="font-black text-3xl uppercase tracking-tighter text-slate-900 dark:text-white">Full Stack Developer</h5>
                      <span className="px-5 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-2xl font-black text-xs uppercase tracking-widest">10/2025 – Present</span>
                    </div>
                    <p className="text-xl font-black text-blue-600 uppercase">Febno Technology</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-sm font-bold text-slate-600 dark:text-slate-400">
                      <li className="flex gap-3"><i className="fa-solid fa-circle-check text-green-500 mt-1"></i> AI-integrated apps with Django & Angular</li>
                      <li className="flex gap-3"><i className="fa-solid fa-circle-check text-green-500 mt-1"></i> REST API Design & Scalability</li>
                      <li className="flex gap-3"><i className="fa-solid fa-circle-check text-green-500 mt-1"></i> OpenCV & MediaPipe Integration</li>
                      <li className="flex gap-3"><i className="fa-solid fa-circle-check text-green-500 mt-1"></i> PostgreSQL Query Optimization</li>
                      <li className="flex gap-3"><i className="fa-solid fa-circle-check text-green-500 mt-1"></i> Secure JWT Auth Implementation</li>
                      <li className="flex gap-3"><i className="fa-solid fa-circle-check text-green-500 mt-1"></i> Production Deployment & DevOps</li>
                    </ul>
                  </div>
                </section>

                <section className="space-y-6">
                   <h4 className="text-sm font-black uppercase tracking-[0.4em] text-blue-600 border-b-2 border-slate-100 dark:border-slate-800 pb-4">Core Skills</h4>
                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                      <div>
                        <p className="font-black mb-3 uppercase tracking-widest text-xs text-slate-900 dark:text-white">Frontend</p>
                        <p className="text-sm font-bold opacity-70">Angular, React, Tailwind, TypeScript</p>
                      </div>
                      <div>
                        <p className="font-black mb-3 uppercase tracking-widest text-xs text-slate-900 dark:text-white">Backend</p>
                        <p className="text-sm font-bold opacity-70">Python, Django, DRF, WebSockets, WebRTC</p>
                      </div>
                      <div>
                        <p className="font-black mb-3 uppercase tracking-widest text-xs text-slate-900 dark:text-white">Database</p>
                        <p className="text-sm font-bold opacity-70">PostgreSQL, Redis, MongoDB, SQLite</p>
                      </div>
                      <div>
                        <p className="font-black mb-3 uppercase tracking-widest text-xs text-slate-900 dark:text-white">Tools</p>
                        <p className="text-sm font-bold opacity-70">Docker, Git, Linux, Figma, Stripe</p>
                      </div>
                   </div>
                </section>

                <footer className="pt-20 text-center opacity-40 text-[10px] font-black uppercase tracking-[0.5em]">
                  Digital Fingerprint - Asif Juman PK
                </footer>
              </div>
            </div>
            <div className="p-10 bg-slate-50 dark:bg-slate-800/50 border-t dark:border-slate-800 flex justify-center gap-4">
               <button onClick={handleDownload} className="px-12 py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-2xl transition-all flex items-center gap-4 active:scale-95">
                 <i className="fa-solid fa-cloud-arrow-down"></i> Save PDF
               </button>
               <button onClick={handleViewInBrowser} className="px-12 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[1.5rem] font-black text-sm uppercase tracking-widest transition-all flex items-center gap-4 active:scale-95">
                 <i className="fa-solid fa-arrow-up-right-from-square"></i> Open In Browser
               </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CVSection;
