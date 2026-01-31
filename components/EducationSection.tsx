
import React from 'react';

const EducationSection: React.FC = () => {
  const education = [
    {
      title: 'Skill Diploma in Python Full Stack Development',
      institution: 'Tecnodot Academy- Kinfra Industrial Park, Calicut',
      period: '03/2025 – 10/2025',
      desc: 'Hands-on experience in Django, Angular, PostgreSQL, and payment gateway integrations.'
    },
    {
      title: 'Plus Two',
      institution: 'GHSS Thadathil Paramb',
      period: '2024',
      desc: 'Higher secondary education completed.'
    }
  ];

  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-slate-800/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-black tracking-[0.3em] text-xs uppercase">Journey</span>
          <h2 className="text-5xl font-black mt-4 mb-6 dark:text-white tracking-tighter">Academic Timeline</h2>
          <div className="h-2 w-24 bg-blue-600 rounded-full mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, idx) => (
            <div key={idx} className="relative pl-12 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-blue-600/20 group">
               <div className="absolute left-[-8px] top-0 w-5 h-5 rounded-full bg-blue-600 border-4 border-white dark:border-slate-900 z-10 group-hover:scale-125 transition-transform"></div>
               <div className="p-10 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-2">
                    <div>
                      <h4 className="text-xl font-black dark:text-white uppercase tracking-tight">{edu.title}</h4>
                      <p className="text-blue-600 font-bold">{edu.institution}</p>
                    </div>
                    <span className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-black dark:text-white opacity-60 italic">{edu.period}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {edu.desc}
                  </p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
