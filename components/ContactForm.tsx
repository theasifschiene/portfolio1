
import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Using FormSubmit AJAX endpoint for direct email delivery to asifjuman56@gmail.com
      const response = await fetch("https://formsubmit.co/ajax/asifjuman56@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        // Reset status after a few seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-600 font-black tracking-[0.4em] text-xs uppercase">Connect</span>
            <h2 className="text-5xl font-black mt-4 mb-6 text-slate-900 dark:text-white tracking-tighter uppercase italic">Let's work together</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed font-medium">
              Have a project in mind or just want to say hi? Send me a message and I'll get back to you within 24 hours. No redirects, just direct communication.
            </p>
            
            <div className="space-y-6">
              <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group cursor-pointer">
                <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all shadow-lg group-hover:shadow-green-500/20">
                  <i className="fa-brands fa-whatsapp text-2xl"></i>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">WhatsApp Me</p>
                  <p className="text-lg font-black text-slate-900 dark:text-white">+91 7561092156</p>
                </div>
              </a>

              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <i className="fa-solid fa-envelope text-xl"></i>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Me</p>
                  <p className="text-lg font-black text-slate-900 dark:text-white">{SOCIAL_LINKS.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <i className="fa-solid fa-location-dot text-xl"></i>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Location</p>
                  <p className="text-lg font-black text-slate-900 dark:text-white">Malappuram, Kerala, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-8 md:p-12 rounded-[3.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl transition-all">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black mb-3 uppercase tracking-[0.2em] text-slate-500">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all outline-none text-sm dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black mb-3 uppercase tracking-[0.2em] text-slate-500">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                  className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all outline-none text-sm dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black mb-3 uppercase tracking-[0.2em] text-slate-500">Your Message</label>
                <textarea 
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all outline-none resize-none text-sm dark:text-white"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={status === 'sending'}
                className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-4 shadow-xl active:scale-95 ${
                  status === 'success' ? 'bg-green-500 text-white shadow-green-500/20' : 
                  status === 'error' ? 'bg-red-500 text-white shadow-red-500/20' :
                  'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/20'
                }`}
              >
                {status === 'idle' && <>Send Message <i className="fa-solid fa-paper-plane"></i></>}
                {status === 'sending' && <>Sending... <i className="fa-solid fa-circle-notch animate-spin"></i></>}
                {status === 'success' && <>Message Sent! <i className="fa-solid fa-check"></i></>}
                {status === 'error' && <>Failed to Send <i className="fa-solid fa-circle-exclamation"></i></>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
