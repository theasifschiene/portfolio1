
import React, { useState, useEffect } from 'react';
import { SOCIAL_LINKS } from '../constants';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  const [time, setTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const formattedTime = time.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: true 
  });
  const formattedDate = time.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#featured' },
    { name: 'Mini Apps', href: '#mini' },
    { name: 'Skills', href: '#skills' },
    { name: 'CV', href: '#cv' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    if (elem) {
      const offset = 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elemRect = elem.getBoundingClientRect().top;
      const elemPosition = elemRect - bodyRect;
      window.scrollTo({
        top: elemPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
          scrolled || isMobileMenuOpen
          ? 'py-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border-b border-slate-200 dark:border-cyan-500/20 shadow-2xl shadow-black/5' 
          : 'py-10 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-6">
          
          {/* Left Side: Real-time Date & Time */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
             <div className="flex flex-col border-r border-slate-200 dark:border-slate-800 pr-4">
                <span className="text-[10px] font-black text-blue-600 dark:text-cyan-400 uppercase tracking-widest leading-none mb-1">Status: Active</span>
                <span className="text-[14px] font-black text-slate-900 dark:text-white tabular-nums">{formattedTime}</span>
             </div>
             <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Current Date</span>
                <span className="text-[12px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-tighter">{formattedDate}</span>
             </div>
          </div>

          {/* Center/Branding: Name + Subtitle (Subtitle under name) */}
          <div className="flex-shrink-0">
            <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="flex items-center gap-4 group">
              <div className="w-14 h-14 bg-blue-600 dark:bg-cyan-500 rounded-2xl flex items-center justify-center text-white font-black shadow-xl dark:shadow-cyan-500/30 group-hover:rotate-6 transition-all duration-500">
                A
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-white transition-colors duration-300 uppercase leading-none mb-1.5">
                  ASIF JUMAN PK
                </span>
                <span className="text-[10px] font-black text-blue-600 dark:text-cyan-400 uppercase tracking-[0.2em] transition-colors duration-300 block leading-none">
                  Python Full Stack Developer
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center bg-slate-100/50 dark:bg-slate-900/40 backdrop-blur-xl px-2 py-2 rounded-2xl border border-slate-200/50 dark:border-cyan-500/10">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-6 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-all relative group"
              >
                {link.name}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-blue-600 dark:bg-cyan-400 rounded-full transition-all group-hover:w-4"></span>
              </a>
            ))}
          </nav>

          {/* Right Side: Theme Toggle Switch */}
          <div className="flex items-center gap-6">
            <button 
              onClick={toggleDarkMode}
              className={`relative flex items-center w-20 h-10 rounded-full transition-all duration-700 p-1.5 shadow-inner ${darkMode ? 'bg-slate-900 ring-1 ring-cyan-500/30' : 'bg-slate-200 ring-1 ring-slate-300'}`}
              aria-label="Switch Theme"
            >
              <div className={`z-10 absolute flex items-center justify-center w-7 h-7 rounded-full transition-all duration-700 ${darkMode ? 'translate-x-10' : 'translate-x-0'}`}>
                {darkMode ? (
                  <i className="fa-solid fa-moon text-cyan-400 text-lg drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"></i>
                ) : (
                  <i className="fa-solid fa-sun text-yellow-500 text-lg drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]"></i>
                )}
              </div>
              <div className={`w-7 h-7 bg-white dark:bg-slate-950 rounded-full shadow-2xl transition-all duration-700 transform ${darkMode ? 'translate-x-10' : 'translate-x-0'}`}></div>
            </button>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-14 h-14 flex flex-col items-center justify-center gap-2 p-2 rounded-2xl bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-cyan-400 transition-all active:scale-90 shadow-lg"
            >
              <span className={`w-8 h-1 bg-current transition-all duration-500 transform ${isMobileMenuOpen ? 'rotate-45 translate-y-[12px]' : ''}`}></span>
              <span className={`w-8 h-1 bg-current transition-all duration-500 ${isMobileMenuOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
              <span className={`w-8 h-1 bg-current transition-all duration-500 transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-[12px]' : ''}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[110] lg:hidden transition-all duration-700 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl" onClick={() => setIsMobileMenuOpen(false)}></div>
        <div className={`absolute right-6 top-28 bottom-6 w-[320px] bg-white dark:bg-slate-950 rounded-[3.5rem] shadow-2xl transition-all duration-700 flex flex-col p-12 border border-slate-200 dark:border-cyan-500/20 transform ${isMobileMenuOpen ? 'translate-x-0 scale-100' : 'translate-x-20 scale-90'}`}>
          <div className="flex justify-between items-center mb-16">
            <span className="text-[11px] font-black text-blue-600 dark:text-cyan-400 uppercase tracking-[0.5em]">NAVIGATE</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:text-red-500 transition-all">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="group flex items-center justify-between p-6 rounded-[2rem] bg-slate-50 dark:bg-slate-900/60 hover:bg-blue-600 dark:hover:bg-cyan-500 hover:text-white transition-all duration-500"
              >
                <span className="text-[13px] font-black uppercase tracking-widest">{link.name}</span>
                <i className="fa-solid fa-arrow-right text-[12px] opacity-0 group-hover:opacity-100 transition-all transform -translate-x-4 group-hover:translate-x-0"></i>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
