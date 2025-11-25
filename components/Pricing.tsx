import React from 'react';
import { PricingPlan } from '../types';
import { Reveal } from './ui/Reveal';
import { Check, ArrowRight, Layout, Code, Zap } from 'lucide-react';

const plans: PricingPlan[] = [
  {
    id: "product",
    name: "Product design",
    priceMonthly: "$ 2,200",
    priceYearly: "$ 22,000",
    features: ["Senior designer", "One Active Request", "7-10 Days delivery time", "SEO optimized", "1-1 Private Slack channel", "50% secured upfront payment"]
  },
  {
    id: "partner",
    name: "Design partner",
    priceMonthly: "$ 4,000",
    priceYearly: "$ 40,000",
    features: ["Dedicated team & expert designers", "Multiple requests under fair use", "2-3 Days delivery time", "Monthly CRO & Growth Strategy", "1-1 Private Slack channel", "50% secured upfront payment"]
  },
];

const Pricing: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50" id="pricing">
      <div className="max-w-7xl mx-auto">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
              Pricing
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tighter">Choose a plan. <br /> That fits your needs.</h2>
            <p className="text-slate-500 max-w-lg mx-auto">Flexible plans designed to accelerate growth, with solutions that evolve as your business scales.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.1}>
              <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 transition-all flex flex-col h-full hover:shadow-lg">
                <div className="mb-6">
                  <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center mb-6 text-slate-900 border border-slate-100">
                    {index === 0 ? <Layout size={20} /> : <Code size={20} />}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mb-6 leading-relaxed">Perfect for launching or revamping a website or product to boost conversions.</p>
                </div>

                <div className="mb-8">
                  <span className="text-3xl font-bold text-slate-900 tracking-tight">{plan.priceMonthly}</span>
                  <span className="text-sm text-slate-400 font-medium"> One time</span>
                </div>

                <div className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="rounded-full p-0.5 bg-slate-100 text-slate-600">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-sm text-slate-600 font-medium">{feature}</span>
                    </div>
                  ))}
                  {/* Visual placeholder for toggle */}
                  <div className="flex items-center gap-3 pt-2 opacity-50">
                    <div className="w-8 h-4 bg-slate-200 rounded-full relative"><div className="w-2 h-2 bg-white rounded-full absolute top-1 right-1"></div></div>
                    <span className="text-sm text-slate-400">2X faster delivery</span>
                    <span className="text-xs font-bold text-slate-900 ml-auto">+ $1K</span>
                  </div>
                </div>

                <button
                  className="w-full py-3 rounded-full font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group"
                >
                  Get Started Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </Reveal>
          ))}

          {/* Custom Plan Card */}
          <Reveal delay={0.2}>
            <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900/20 rounded-full blur-[80px] pointer-events-none"></div>

              <div className="mb-6 relative z-10">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mb-6 text-white border border-white/10">
                  <Zap size={20} />
                </div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold">Custom</h3>
                  <span className="bg-[#385AD8]/20 text-[#385AD8] text-[10px] font-bold px-2 py-1 rounded-full border border-[#385AD8]/20">Limited spots</span>
                </div>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">Ideal for brands seeking unlimited design and motion support, delivering high-impact results without restrictions.</p>
              </div>

              <div className="mb-8 relative z-10">
                <span className="text-sm text-slate-400 block mb-1">Starts at</span>
                <span className="text-3xl font-bold text-white tracking-tight">$ 9,000+</span>
              </div>

              <div className="space-y-3 mb-8 flex-grow relative z-10">
                {["Dedicated team & expert designers", "Unlimited requests", "2 Days Delivery, monthly commitment", "Advanced SEO & Marketing", "1-1 Private Slack channel", "50% secured upfront payment"].map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="rounded-full p-0.5 bg-white/20 text-white">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-sm text-slate-300 font-medium">{f}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-3 rounded-full font-bold text-sm bg-white text-slate-900 hover:bg-slate-100 transition-all flex items-center justify-center gap-2 relative z-10 group">
                Get Started Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Additional Option */}
        <Reveal>
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between max-w-3xl mx-auto shadow-sm">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-100"><Layout size={20} className="text-slate-400" /></div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Framer development</h4>
                <p className="text-xs text-slate-500">Up to 8 full pages + 404 page</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-400">+ $400/ additional page</span>
              <button className="bg-white border border-slate-200 text-slate-900 text-xs font-bold px-4 py-2 rounded-full hover:bg-slate-50">Add + $3.4k</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Pricing;