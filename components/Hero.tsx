import React from 'react';
import { Reveal } from './ui/Reveal';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-6">
      <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-repeat opacity-25 pointer-events-none"></div>
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">

        {/* Badge */}
        <Reveal width="fit-content">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-xs font-semibold mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Open for work
          </div>
        </Reveal>

        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <Reveal width="100%">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-slate-900 mb-6 leading-[1.05]">
              Affordable Digital <br>
              </br>Marketing Agency
            </h1>
          </Reveal>
          <Reveal width="100%" delay={0.3}>
            <p className="text-md md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              We help you outrank your competitors on every front!
            </p>
          </Reveal>
        </div>

        {/* Buttons */}
        <Reveal width="fit-content" delay={0.4}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-12">
            <button className="bg-[#385AD8] text-white pl-8 pr-2 py-2 rounded-full text-base font-medium transition-all duration-300 hover:shadow-2xl hover:shadow-[#385AD8]/30 hover:-translate-y-1 flex items-center gap-4 shadow-lg shadow-[#385AD8]/20 group">
              <span>Book A Call</span>
              <div className="bg-white/20 p-2.5 rounded-full transition-all duration-300 group-hover:bg-white group-hover:scale-110">
                <ArrowRight size={18} className="transition-colors duration-300 group-hover:text-[#385AD8]" />
              </div>
            </button>
            <button className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 px-8 py-3.5 rounded-full text-base font-medium transition-all flex items-center gap-2 hover:-translate-y-0.5">
              Go to Upwork
            </button>
          </div>
        </Reveal>

        {/* Social Proof */}
        <Reveal width="fit-content" delay={0.5}>
          <div className="flex items-center gap-4 mb-20">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/face${i}/100/100`}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex text-slate-900 text-xs gap-0.5">
                {'★★★★★'}
              </div>
              <span className="text-xs text-slate-500 font-medium">From 150+ reviews</span>
            </div>
          </div>
        </Reveal>



      </div>
    </section>
  );
};

export default Hero;