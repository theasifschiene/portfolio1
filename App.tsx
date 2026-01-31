
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import MiniProjects from './components/MiniProjects';
import SkillsSection from './components/SkillsSection';
import UIUXSection from './components/UIUXSection';
import EducationSection from './components/EducationSection';
import CVSection from './components/CVSection';
import ReviewsSection from './components/ReviewsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

const Background: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const planktonCount = Array.from({ length: 45 });
  
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none transition-all duration-1000">
      {darkMode ? (
        <div className="absolute inset-0 bg-[#010413]">
          {/* Bioluminescent Deep Sea Orbs - Enhanced for prominence */}
          <div className="biolume-orb top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-cyan-500/10" style={{ animationDelay: '0s' }}></div>
          <div className="biolume-orb bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-blue-600/10" style={{ animationDelay: '-5s' }}></div>
          <div className="biolume-orb top-[40%] left-[60%] w-[45vw] h-[45vw] bg-indigo-500/10" style={{ animationDelay: '-10s' }}></div>
          <div className="biolume-orb top-[20%] left-[20%] w-[35vw] h-[35vw] bg-teal-500/10" style={{ animationDelay: '-15s' }}></div>
          
          {/* Drifting Bioluminescent Plankton */}
          {planktonCount.map((_, i) => (
            <div 
              key={i}
              className="plankton"
              style={{
                width: `${Math.random() * 3 + 1.5}px`,
                height: `${Math.random() * 3 + 1.5}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: i % 5 === 0 ? '#22d3ee' : (i % 5 === 1 ? '#2dd4bf' : (i % 5 === 2 ? '#60a5fa' : (i % 5 === 3 ? '#a78bfa' : '#34d399'))),
                boxShadow: `0 0 ${Math.random() * 10 + 5}px ${i % 2 === 0 ? '#22d3ee' : '#2dd4bf'}`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 6 + 4}s`,
                opacity: Math.random() * 0.4 + 0.1
              }}
            />
          ))}

          {/* Additional subtle atmospheric glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent"></div>
          <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay"></div>
        </div>
      ) : (
        <div className="absolute inset-0 bg-[#f8fafc]">
          <div className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-blue-50/50 rounded-full blur-[120px] animate-float"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] bg-indigo-50/40 rounded-full blur-[140px] animate-float animation-delay-2000"></div>
          <div className="absolute inset-0 bg-grain opacity-[0.04]"></div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  return (
    <div className="relative min-h-screen transition-colors duration-700">
      <Background darkMode={darkMode} />
      
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="relative z-10 pt-32 sm:pt-40">
        <Hero />
        <FeaturedProjects />
        <MiniProjects />
        <SkillsSection />
        <UIUXSection />
        <EducationSection />
        <CVSection />
        <ReviewsSection />
        <ContactForm />
        <Footer />
      </main>

      <ChatBot />
    </div>
  );
};

export default App;
