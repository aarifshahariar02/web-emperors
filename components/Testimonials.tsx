import React from 'react';
import { Testimonial } from '../types';
import { Reveal } from './ui/Reveal';
import { ArrowRight } from 'lucide-react';

const testimonials: Testimonial[] = [
  {
    id: "t1",
    stat: "",
    quote: "Communication excellence. Web Emperors transformed our vision into reality with exceptional clarity and responsiveness. Every milestone was met on time, and their proactive updates made collaboration effortless. This is the team you want in your corner.",
    author: "Radhika Malhotra",
    role: "Founder of WeAreEne",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2592&auto=format&fit=crop"
  },
  {
    id: "t2",
    stat: "",
    quote: "Stunning execution. They didn't just build a beautiful platform—they engineered a conversion machine. Our user engagement doubled within the first month, and the interface feels like magic. Truly world-class craftsmanship.",
    author: "Marcus Levine",
    role: "Co-founder at TechVenture",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop"
  },
  {
    id: "t3",
    stat: "",
    quote: "Lightning-fast delivery. Web Emperors cut our launch timeline in half without compromising quality. Their deep understanding of product strategy and technical precision gave us a competitive edge we didn't think was possible.",
    author: "Amina Khatri",
    role: "Head of Product at Innovate Labs",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop"
  },
  {
    id: "t4",
    stat: "",
    quote: "Game-changing results. Our digital presence went from forgettable to phenomenal. Their data-driven design approach and obsessive attention to user psychology increased our conversion rate by over 300%. Best investment we've made.",
    author: "Julian Ortega",
    role: "CEO at GrowthScale",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2574&auto=format&fit=crop"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex justify-center items-center gap-2">
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
              Reviews
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tighter">
              We're loved. <br /> <span className="text-slate-400">Just success stories.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <Reveal key={t.id} delay={index * 0.1}>
              <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-full hover:shadow-lg transition-all duration-300 group">
                <div className="mb-6">
                  <span className="text-4xl md:text-5xl font-bold text-slate-900 block mb-2 tracking-tighter">{t.stat}</span>
                  <span className="text-sm font-medium text-slate-400 uppercase tracking-wider">{t.quote.split('.')[0]}</span>
                </div>

                <div className="mb-8">

                  <p className="text-slate-600 text-lg leading-relaxed">
                    {t.quote.split('.').slice(1).join('.')}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50">
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{t.author}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-full text-slate-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5 10 10 0 0 0-10 10 10 10 0 0 0 10 10 10 10 0 0 0 10-10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" /></svg>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          {/* CTA Card in Grid */}
          <Reveal delay={0.4} className="md:col-span-2">
            <div className="bg-black text-white p-10 md:p-14 rounded-3xl overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-2 tracking-tight">You focus on your company.</h3>
                <h3 className="text-3xl font-bold text-slate-400 mb-6 tracking-tight">We make it happen. <br /> Unstoppable Growth.</h3>
              </div>
              <div className="relative z-10">
                <button className="bg-[#385AD8] text-white pl-8 pr-2 py-2 rounded-full font-bold transition-all duration-300 hover:shadow-2xl hover:shadow-[#385AD8]/30 hover:-translate-y-1 flex items-center gap-4 shadow-lg shadow-[#385AD8]/20 group">
                  <span>Book A Call</span>
                  <div className="bg-white/20 p-2.5 rounded-full transition-all duration-300 group-hover:bg-white group-hover:scale-110">
                    <ArrowRight size={18} className="transition-colors duration-300 group-hover:text-[#385AD8]" />
                  </div>
                </button>
              </div>

              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800 rounded-full blur-[100px] opacity-30 pointer-events-none"></div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 flex justify-center">

        </div>
      </div>
    </section>
  );
};

export default Testimonials;