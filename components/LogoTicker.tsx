import React from 'react';
import { motion } from 'framer-motion';

const logos = [
  "Loom", "Acme Corp", "Quantum", "Echo", "Nexus", "Starlight", "Vertex", "Horizon"
];

const LogoTicker: React.FC = () => {
  return (
    <div className="w-full py-10 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8 md:gap-16">
        
        <p className="text-sm font-medium text-slate-500 whitespace-nowrap">
            Trusted by top founders.
        </p>

        <div className="flex-1 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-white to-transparent z-10" />
            
            <div className="flex overflow-hidden">
                <motion.div
                className="flex gap-12 items-center pr-12 whitespace-nowrap"
                animate={{ x: "-50%" }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 30,
                }}
                >
                {[...logos, ...logos].map((logo, index) => (
                    <div key={index} className="flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity cursor-default">
                         {/* Simple styling for text logos to simulate SVGs */}
                         <span className="text-xl font-bold font-heading text-slate-900">{logo}</span>
                         {/* In a real app, you would use <img> or <svg> here */}
                    </div>
                ))}
                </motion.div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LogoTicker;