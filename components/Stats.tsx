import React from 'react';
import { Reveal } from './ui/Reveal';

const stats = [
  { value: "100+", label: "Successful projects delivered", desc: "We build high-impact websites and digital experiences for startups and enterprises to scale fast." },
  { value: "240%", label: "Increased in conversion rate", desc: "Purpose-built digital experiences that elevate brands and increase conversion rates at every touchpoint." },
  { value: "$100M+", label: "Seed + series A funding", desc: "Through strategic design, marketing, and conversion optimization, we've helped businesses scale faster." },
  { value: "10+", label: "Years of experience", desc: "A decade of expertise in design, development, and digital strategy, helping brands grow and succeed." },
];

const Stats: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50" id="about">
      <div className="max-w-7xl mx-auto">
        <Reveal width="100%">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
              Impact
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tighter">
              We makes it simple, <br /> <span className="text-slate-400">and delivers results.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stats.map((stat, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="p-8 h-full rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-5xl font-bold text-slate-900 mb-6 tracking-tighter">
                  {stat.value}
                </h3>
                <h4 className="text-lg font-bold text-slate-800 mb-3 tracking-tight">{stat.label}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{stat.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;