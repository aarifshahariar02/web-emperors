import React, { useState } from 'react';
import { FAQItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { Reveal } from './ui/Reveal';

const faqs: FAQItem[] = [
  { question: "What digital marketing services does Web Emperors offer?", answer: "Web Emperors provides a full suite of digital marketing services designed for both businesses and startups, including SEO, technical optimization, and online marketing strategies." },
  { question: "How can Web Emperors help my business outrank competitors?", answer: "The agency uses high-impact, budget-friendly strategies focused on maximum ROI to help improve your online visibility and competitive positioning." },
  { question: "Do you work with startups and small businesses?", answer: "Yes, Web Emperors specializes in providing flexible marketing solutions tailored for startups and small businesses, positioning themselves as Small Business Superheroes." },
  { question: "Are Web Emperors' services affordable?", answer: "Web Emperors emphasizes affordable, budget-friendly digital marketing services without compromising on quality or results." },
  { question: "What kind of ROI can I expect from your services?", answer: "The agency focuses on high-impact, maximum ROI strategies, though specific results depend on your business goals and market conditions." },
  { question: "What is the project timeline?", answer: "Web Emperors commits to delivering excellent products on time, as highlighted in client testimonials." },
  { question: "Can you help with technical SEO?", answer: "Yes, the agency specializes in technical SEO optimization, including mobile and desktop performance improvements" },
  { question: "Why should I choose Web Emperors over other agencies?", answer: "The professional team stays current with latest trends, offers personalized service, and builds long-term partnerships with clients who return for future projects." },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

        {/* Left Header */}
        <div className="lg:w-1/3">
          <Reveal>
            <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
              FAQ
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tighter">
              Got a question? <br /> <span className="text-slate-400">We've got answers.</span>
            </h2>

            <div className="mt-12 bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
                <p className="text-slate-400 text-sm mb-6">Can't find the answer you're looking for? Chat with our friendly team.</p>
                <button className="bg-white text-slate-900 px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-slate-100">
                  Contact Us <ArrowRight size={16} />
                </button>
              </div>
              {/* Pattern bg */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            </div>
          </Reveal>
        </div>

        {/* Right Accordion */}
        <div className="lg:w-2/3 space-y-3">
          {faqs.map((faq, index) => (
            <Reveal key={index} delay={index * 0.05} width="100%">
              <div
                className={`rounded-2xl border transition-all duration-300 cursor-pointer ${openIndex === index ? 'bg-white border-slate-200 shadow-sm' : 'bg-white border-transparent hover:border-slate-200'
                  }`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="p-5 md:p-6 flex justify-between items-center">
                  <h3 className={`text-sm md:text-base font-bold ${openIndex === index ? 'text-slate-900' : 'text-slate-600'}`}>
                    {faq.question}
                  </h3>
                  <div className={`p-1 rounded-full ${openIndex === index ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {openIndex === index ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </div>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-slate-500 text-sm leading-relaxed max-w-2xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;