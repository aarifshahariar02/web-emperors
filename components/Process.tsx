import React from 'react';
import { Reveal } from './ui/Reveal';

const steps = [
  { id: "01", title: "Discovery & Strategy", desc: "We uncover your goals, audience, and challenges to build a clear roadmap for success." },
  { id: "02", title: "Design & Prototyping", desc: "Transforming insights into bold, user-focused designs that connect and convert." },
  { id: "03", title: "Development", desc: "Building scalable, pixel-perfect websites using modern technologies and best practices." },
  { id: "04", title: "Optimization & Scale", desc: "We monitor, refine, and enhance to ensure continuous growth and lasting impact." }
];

const Process: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50 border-t border-slate-200" id="process">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

        {/* Header */}
        <div className="lg:w-1/3">
          <Reveal width="100%">
            <div className="sticky top-32">
              <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
                Process
                <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tighter">
                Proven & effective process. <br /> <span className="text-slate-400">That delivers results.</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">
                We dive deep into your goals, audience, and challenges to craft a strategy that drives clear direction and impact.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Steps List */}
        <div className="lg:w-2/3 space-y-8">
          {steps.map((step, index) => (
            <Reveal key={step.id} delay={index * 0.1} width="100%">
              <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 flex gap-6 md:gap-10 hover:shadow-lg transition-shadow">
                <span className="text-sm font-bold text-slate-300 pt-1">{step.id}</span>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold font-heading text-slate-900 mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;