import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-4 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex h-16 items-center justify-between bg-white rounded-full px-6 shadow-sm border border-slate-200/60 backdrop-blur-sm bg-white/90">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <img src="/logo.png" alt="Lamosa Logo" className="h-8 w-auto" />
            <span className="text-xl font-bold tracking-tighter text-slate-900 font-heading">web emperors </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Home</a>
            <a href="#projects" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1">
              Projects
            </a>
            <a href="#blog" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Blog</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">About us</a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex">
            <button className="bg-[#385AD8] text-white pl-5 pr-2 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-xl hover:shadow-[#385AD8]/30 hover:-translate-y-0.5 flex items-center gap-3 group shadow-lg shadow-[#385AD8]/20">
              <span>Book A Call</span>
              <div className="bg-white/20 p-1.5 rounded-full transition-all duration-300 group-hover:bg-white group-hover:scale-105">
                <ArrowRight size={14} className="transition-colors duration-300 group-hover:text-[#385AD8]" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button onClick={toggleMenu} className="text-slate-900 p-1">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-24 left-6 right-6 bg-white rounded-3xl shadow-xl p-6 md:hidden border border-slate-100"
          >
            <div className="flex flex-col gap-4">
              <a href="#" onClick={toggleMenu} className="text-lg font-medium text-slate-800">Company</a>
              <a href="#projects" onClick={toggleMenu} className="text-lg font-medium text-slate-800">Projects</a>
              <a href="#blog" onClick={toggleMenu} className="text-lg font-medium text-slate-800">Blog</a>
              <a href="#about" onClick={toggleMenu} className="text-lg font-medium text-slate-800">About us</a>
              <hr className="border-slate-100" />
              <button className="bg-slate-900 text-white px-5 py-3 rounded-xl text-base font-medium w-full">
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;