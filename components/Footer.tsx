
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">A</div>
          <span className="font-bold">ASIF JUMAN PK</span>
        </div>
        
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Asif Juman PK. Built with React & Tailwind CSS.
        </p>
        
        <div className="flex gap-6 items-center text-sm font-medium">
          <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:scale-110 transition-transform">
            <i className="fa-brands fa-whatsapp text-lg"></i>
          </a>
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
            <i className="fa-brands fa-github text-lg"></i>
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
            <i className="fa-brands fa-linkedin text-lg"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
