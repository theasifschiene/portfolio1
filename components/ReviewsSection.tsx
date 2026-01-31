
import React, { useState, useEffect } from 'react';

interface Review {
  id: number;
  email: string;
  comment: string;
  rating: number;
}

const INITIAL_REVIEWS: Review[] = [
  { id: 1, email: "client***@gmail.com", comment: "Asif is an exceptional developer. His Django skills transformed our backend logic!", rating: 5 },
  { id: 2, email: "dev-lead***@tech.io", comment: "The virtual try-on system Asif built is cutting-edge. Highly recommended.", rating: 5 },
  { id: 3, email: "startup***@founder.com", comment: "Quick, efficient, and great eye for UI/UX detail. A full-stack master.", rating: 4 },
  { id: 4, email: "product***@corp.org", comment: "The real-time features on our project are flawless. WebSockets expert!", rating: 5 },
];

const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [formData, setFormData] = useState({ email: '', comment: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.comment) return;
    
    setStatus('submitting');
    
    // Simulate API delay
    setTimeout(() => {
      const newReview: Review = {
        id: Date.now(),
        email: formData.email.replace(/(.{3})(.*)(@.*)/, "$1***$3"), // Anonymize email
        comment: formData.comment,
        rating: 5
      };
      
      setReviews([newReview, ...reviews]);
      setFormData({ email: '', comment: '' });
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  // Double the reviews for a seamless infinite loop using translateX(-50%)
  const scrollItems = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-hidden border-t border-slate-100 dark:border-slate-800">
      
      {/* 1. Seamless Horizontal Carousel at the TOP */}
      <div className="mb-24 relative w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-10 text-center">
            <span className="text-blue-600 dark:text-cyan-400 font-black tracking-[0.4em] text-xs uppercase mb-3 block italic">Testimonials</span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Recent Feedback</h3>
        </div>
        
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none"></div>

        {/* 
            Container uses animate-scroll-fast (10s) to shift -50%.
            We use flex gap-0 and individual padding to avoid the 'jump' caused by 
            container gaps not being perfectly divisible by half-width.
        */}
        <div className="flex animate-scroll-fast whitespace-nowrap py-4">
          {scrollItems.map((review, idx) => (
            <div 
              key={`${review.id}-${idx}`}
              className="flex-shrink-0 w-[350px] sm:w-[400px] pr-8"
            >
              <div className="p-8 sm:p-10 bg-slate-50 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-cyan-500/10 rounded-[2.5rem] shadow-xl hover:border-cyan-500/30 transition-all flex flex-col group h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-cyan-500 text-xs gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <i key={i} className="fa-solid fa-star"></i>
                    ))}
                  </div>
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-300 dark:text-slate-500">
                    <i className="fa-solid fa-quote-right"></i>
                  </div>
                </div>
                
                <p className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200 leading-relaxed mb-8 whitespace-normal h-24 overflow-hidden line-clamp-3 italic">
                  "{review.comment}"
                </p>
                
                <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-700 flex items-center gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black uppercase text-sm">
                    {review.email[0]}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] sm:text-[11px] font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-1">Verified Client</p>
                    <p className="text-[9px] sm:text-[10px] font-bold text-blue-600 dark:text-cyan-400 lowercase tracking-widest truncate">{review.email}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Review Input and Info Section at the BOTTOM */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div className="relative">
            <span className="text-blue-600 dark:text-cyan-400 font-black tracking-[0.4em] text-xs uppercase mb-4 block italic">Share Your Experience</span>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-8 leading-none">
              Leave a <br/> <span className="text-blue-600 dark:text-cyan-400">Review</span>
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="group">
                <label className="block text-[10px] font-black mb-3 uppercase tracking-widest text-slate-400 transition-colors group-focus-within:text-blue-600">Your Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-cyan-500/10 rounded-[1.5rem] focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 dark:focus:border-cyan-500 outline-none transition-all dark:text-white font-bold"
                />
              </div>
              <div className="group">
                <label className="block text-[10px] font-black mb-3 uppercase tracking-widest text-slate-400 transition-colors group-focus-within:text-blue-600">Review Message</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Share your experience working with Asif..."
                  value={formData.comment}
                  onChange={(e) => setFormData({...formData, comment: e.target.value})}
                  className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-cyan-500/10 rounded-[1.5rem] focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 dark:focus:border-cyan-500 outline-none transition-all dark:text-white font-bold resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={status !== 'idle'}
                className={`w-full py-6 rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all shadow-2xl flex items-center justify-center gap-4 ${
                  status === 'success' ? 'bg-green-500 text-white' : 'bg-blue-600 dark:bg-cyan-500 text-white hover:scale-[1.02] active:scale-95'
                } disabled:opacity-50`}
              >
                {status === 'idle' && <>Post Review <i className="fa-solid fa-paper-plane"></i></>}
                {status === 'submitting' && <>Submitting... <i className="fa-solid fa-spinner animate-spin"></i></>}
                {status === 'success' && <>Thank You! <i className="fa-solid fa-check"></i></>}
              </button>
            </form>
          </div>

          <div className="lg:pl-10">
             <div className="p-10 rounded-[3rem] bg-slate-50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-3xl group-hover:bg-blue-600/10 transition-colors"></div>
                <p className="text-xl font-bold text-slate-700 dark:text-slate-300 leading-relaxed italic mb-8">
                  "Building digital trust through code transparency and high-performance engineering."
                </p>
                <div className="flex items-center gap-4">
                   <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-950 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                           <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="avatar" />
                        </div>
                      ))}
                   </div>
                   <div>
                      <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">Global Clients</p>
                      <div className="flex text-yellow-500 text-[10px] mt-0.5">
                         <i className="fa-solid fa-star"></i>
                         <i className="fa-solid fa-star"></i>
                         <i className="fa-solid fa-star"></i>
                         <i className="fa-solid fa-star"></i>
                         <i className="fa-solid fa-star"></i>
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

export default ReviewsSection;
