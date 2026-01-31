
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Type, FunctionDeclaration, GenerateContentResponse } from '@google/genai';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: "Hi! I'm Asif's AI assistant. Want to see his projects or CV? Just ask!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      return `Scrolled to the ${sectionId} section.`;
    }
    return `Could not find section: ${sectionId}`;
  };

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage = { role: 'user' as const, text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      
      const scrollToSectionTool: FunctionDeclaration = {
        name: 'scrollToSection',
        parameters: {
          type: Type.OBJECT,
          description: 'Scroll the portfolio page to a specific section.',
          properties: {
            sectionId: {
              type: Type.STRING,
              description: 'The ID of the section to scroll to. Valid IDs: about, featured, mini, skills, uiux, education, cv, contact.',
            },
          },
          required: ['sectionId'],
        },
      };

      const systemInstruction = `You are Asif Juman's Portfolio AI Assistant.
      Asif is a high-skilled Python Full Stack Developer at Febno Technology.
      Expertise: Django, Angular, Python, DRF, PostgreSQL, WebSockets, WebRTC, OpenCV, 3D Cloning.
      User is viewing his portfolio. Help them navigate. 
      When they ask for projects, experience, contact info, or CV, use the 'scrollToSection' tool.
      Tone: Professional, innovative, and concise.`;

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: messages.concat(userMessage).map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction,
          tools: [{ functionDeclarations: [scrollToSectionTool] }],
        },
      });

      if (response.functionCalls) {
        for (const fc of response.functionCalls) {
          if (fc.name === 'scrollToSection') {
            scrollToSection(fc.args.sectionId as string);
          }
        }
      }

      const modelText = response.text || "I've updated the view for you. What else can I show you about Asif?";
      setMessages(prev => [...prev, { role: 'model', text: modelText }]);
    } catch (error) {
      console.error('Chat Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 dark:bg-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-2xl z-[90] hover:scale-110 active:scale-90 transition-all shadow-blue-600/30 group"
      >
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900"></div>
        <i className="fa-solid fa-comments text-2xl group-hover:rotate-12 transition-transform"></i>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setIsOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[70vh]">
            <div className="p-8 border-b dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><i className="fa-solid fa-robot"></i></div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">AI Assistant</h3>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1">Status: Online</p>
                  </div>
               </div>
               <button onClick={() => setIsOpen(false)} className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-red-500 transition-all">
                 <i className="fa-solid fa-xmark text-xl"></i>
               </button>
            </div>
            
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6">
               {messages.map((m, idx) => (
                 <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[80%] px-6 py-4 rounded-[1.5rem] text-sm font-bold leading-relaxed ${
                     m.role === 'user' 
                     ? 'bg-blue-600 text-white rounded-br-none shadow-xl' 
                     : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none'
                   }`}>
                     {m.text}
                   </div>
                 </div>
               ))}
               {isLoading && (
                 <div className="flex justify-start">
                    <div className="bg-slate-100 dark:bg-slate-800 px-6 py-4 rounded-2xl flex gap-2">
                       <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></span>
                       <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-100"></span>
                       <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-200"></span>
                    </div>
                 </div>
               )}
            </div>

            <div className="p-8 border-t dark:border-slate-800 flex gap-3">
               <input 
                 type="text" 
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 placeholder="How can I help you?"
                 className="flex-1 px-6 py-4 bg-slate-100 dark:bg-slate-800 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-600 outline-none dark:text-white"
               />
               <button onClick={() => handleSend()} disabled={isLoading} className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-95 transition-all disabled:opacity-50">
                 <i className="fa-solid fa-paper-plane"></i>
               </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
