import React, { useState } from 'react';
import { Service } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from './ui/Reveal';
import { ArrowRight, Layout, Code2, Zap, Smartphone, ArrowUpRight, Search, Palette } from 'lucide-react';

const services: Service[] = [
  {
    id: "01",
    title: "CMS Development",
    description: "Get an innovative website that delivers your brand message.",
    image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Strategic SEO",
    description: "Implement SEO strategies that beat your competitors.",
    image: "https://images.unsplash.com/photo-1686061594183-8c864f508b00?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Video Editing",
    description: "Deliver your message to the world with professional video editing.",
    image: "https://images.unsplash.com/photo-1490810194309-344b3661ba39?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "Content Writing",
    description: "Target the pain points of your audience and drive more conversions.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=2666&auto=format&fit=crop"
  },
  {
    id: "05",
    title: "Graphics Design",
    description: "Get designs that capture your audience’s attention.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "06",
    title: "UI/UX Design",
    description: "Get designs that capture your audience’s attention.",
    image: "https://images.unsplash.com/photo-1634245482394-1bcf5ccffcc0?q=80&w=2670&auto=format&fit=crop"
  }
];

const getIcon = (id: string) => {
  switch (id) {
    case "01": return <Layout size={20} />;
    case "02": return <Code2 size={20} />;
    case "03": return <Smartphone size={20} />;
    case "04": return <Zap size={20} />;
    case "05": return <Search size={20} />;
    case "06": return <Palette size={20} />;
    default: return <Layout size={20} />;
  }
}

const Services: React.FC = () => {
  const [activeId, setActiveId] = useState(services[0].id);

  return (
    <section className="py-24 px-6 bg-slate-50" id="services">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-end mb-16">
          <Reveal>
            <div>
              <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
                Services
                <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tighter">
                From idea to scale. <br /> <span className="text-slate-400">We master our craft.</span>
              </h2>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Left Column: Accordion List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {services.map((service) => (
              <div
                key={service.id}
                onClick={() => setActiveId(service.id)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${activeId === service.id
                  ? 'bg-white shadow-lg shadow-slate-200/50'
                  : 'bg-transparent hover:bg-white hover:shadow-sm'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${activeId === service.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      {getIcon(service.id)}
                    </div>
                    <h3 className={`text-lg font-bold ${activeId === service.id ? 'text-slate-900' : 'text-slate-500'}`}>
                      {service.title}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: activeId === service.id ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight size={18} className={activeId === service.id ? 'text-slate-900' : 'text-slate-300'} />
                  </motion.div>
                </div>
                <AnimatePresence>
                  {activeId === service.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-slate-500 leading-relaxed pt-4 pl-14 text-sm">
                        {service.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Column: Image Display */}
          <div className="lg:col-span-7 relative h-[500px] lg:h-auto">
            <div className="sticky top-24 w-full h-full min-h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-slate-900">
              <AnimatePresence mode="wait">
                {services.map((service) => (
                  service.id === activeId && (
                    <motion.div
                      key={service.id}
                      className="absolute inset-0 w-full h-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;