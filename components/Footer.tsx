import React from 'react';
import { ArrowRight, Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';
import { Reveal } from './ui/Reveal';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-50 pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto">

                <div className="mb-32" id="blog">
                    <Reveal>
                        <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex items-center gap-2">
                            <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
                            Blog
                            <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-12 tracking-tighter">
                            Fresh insights & ideas <br /> <span className="text-slate-400">from the team.</span>
                        </h2>
                        <p className="text-slate-500 mb-12">Expert tips, case studies, and trends to help you design, grow, and convert smarter.</p>
                    </Reveal>

                    {/* Blog Container */}
                    <div className="bg-white rounded-[2.5rem] p-6 md:p-10 border border-slate-200/60 shadow-sm">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Featured Post (Left Column) */}
                            <Reveal>
                                <div className="group cursor-pointer h-full flex flex-col">
                                    <div className="flex justify-between items-center mb-4 text-xs text-slate-400 font-medium">
                                        <span>Tarek El-Hassan • Jul 9, 2025</span>
                                        <span>8 min</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors leading-tight">Why Motion Design is the New Differentiator in SaaS</h3>

                                    <div className="flex justify-between items-center mb-8">
                                        <div className="flex gap-2">
                                            <span className="bg-white border border-slate-200 text-slate-600 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">Motion Design</span>
                                            <span className="bg-white border border-slate-200 text-slate-600 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">Design</span>
                                        </div>
                                        <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                                            <ArrowRight size={14} />
                                        </div>
                                    </div>

                                    <div className="rounded-3xl overflow-hidden relative mt-auto aspect-[4/3] w-full">
                                        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Blog" />
                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full">Featured</div>
                                    </div>
                                </div>
                            </Reveal>

                            {/* Side Posts (Right Column) */}
                            <div className="flex flex-col gap-10 lg:col-span-2 justify-center">
                                <Reveal delay={0.1}>
                                    <div className="group cursor-pointer flex flex-col md:flex-row gap-8 items-center border-b border-slate-100 pb-10 last:border-0 last:pb-0">
                                        <div className="rounded-3xl overflow-hidden w-full md:w-5/12 aspect-video relative flex-shrink-0">
                                            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Blog" />
                                        </div>
                                        <div className="w-full">
                                            <div className="flex justify-between items-center mb-3 text-xs text-slate-400 font-medium">
                                                <span>Maya Koji • Jun 18, 2025</span>
                                                <span>9 min</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">The Psychology Behind High-Converting Landing Pages</h3>

                                            <div className="flex justify-between items-end">
                                                <div className="flex gap-2">
                                                    <span className="bg-white border border-slate-200 text-slate-600 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">Design</span>
                                                    <span className="bg-white border border-slate-200 text-slate-600 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">Technology</span>
                                                </div>
                                                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                                                    <ArrowRight size={14} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Reveal>

                                <Reveal delay={0.2}>
                                    <div className="group cursor-pointer flex flex-col md:flex-row gap-8 items-center">
                                        <div className="rounded-3xl overflow-hidden w-full md:w-5/12 aspect-video relative flex-shrink-0">
                                            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Blog" />
                                        </div>
                                        <div className="w-full">
                                            <div className="flex justify-between items-center mb-3 text-xs text-slate-400 font-medium">
                                                <span>James Jordan • Jun 2, 2025</span>
                                                <span>12 min</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">Building an MVP That Doesn't Suck: 6 Rules to Follow</h3>

                                            <div className="flex justify-between items-end">
                                                <div className="flex gap-2 flex-wrap">
                                                    <span className="bg-white border border-slate-200 text-slate-600 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">product-development</span>
                                                    <span className="bg-white border border-slate-200 text-slate-600 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full">Design</span>
                                                </div>
                                                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-colors flex-shrink-0">
                                                    <ArrowRight size={14} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Reveal>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex justify-end">
                        <button className="bg-white border border-slate-200 text-slate-900 px-6 py-3 rounded-full text-sm font-bold hover:bg-slate-50 flex items-center gap-2">Read More <ArrowRight size={14} /></button>
                    </div>
                </div>

                {/* Main Footer Content */}
                <div className="bg-white rounded-[3rem] p-8 md:p-12 lg:p-16 text-center relative overflow-hidden">
                    <Reveal width="100%">
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight tracking-tighter">
                                Trusted by 100+ founders. <br /> <span className="text-slate-400">Turning ideas into bold brands.</span>
                            </h2>
                            <p className="text-slate-500 mb-10">Book a free discovery call to discuss strategy, set goals, and see how we can help you grow.</p>

                            <div className="inline-flex items-center gap-2 mb-10 bg-slate-50 p-1.5 rounded-full border border-slate-100">
                                <span className="flex h-2 w-2 relative ml-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-xs font-bold text-slate-600 uppercase pr-2">Open for work</span>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-16">
                                <button className="bg-[#385AD8] text-white pl-8 pr-2 py-2 rounded-full text-base font-bold transition-all duration-300 hover:shadow-2xl hover:shadow-[#385AD8]/30 hover:-translate-y-1 flex items-center gap-4 shadow-xl shadow-[#385AD8]/20 group">
                                    <span>Book A Call</span>
                                    <div className="bg-white/20 p-2.5 rounded-full transition-all duration-300 group-hover:bg-white group-hover:scale-110">
                                        <ArrowRight size={18} className="transition-colors duration-300 group-hover:text-[#385AD8]" />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </Reveal>

                    {/* Footer Bottom */}
                    <div className="flex flex-col md:flex-row justify-between items-end border-t border-slate-100 pt-12 gap-8 relative z-10">
                        <div className="text-left">
                            <span className="text-2xl font-bold tracking-tight text-slate-900 block mb-4 font-heading tracking-tighter">Web Emperors</span>

                            <div className="mb-6">
                                <p className="text-sm font-bold text-slate-900 mb-2">Join our newsletter</p>
                                <p className="text-xs text-slate-500 mb-4 max-w-xs">Stay ahead with strategies uniting design, technology, and marketing to deliver measurable growth.</p>
                                <div className="flex bg-slate-50 rounded-full p-1 pl-4 border border-slate-200 max-w-xs">
                                    <input type="email" placeholder="Enter your email..." className="bg-transparent text-slate-900 placeholder-slate-400 text-xs flex-grow focus:outline-none" />
                                    <button className="bg-[#385AD8] text-white p-2 rounded-full hover:bg-[#385AD8]/90 transition-colors"><ArrowRight size={14} /></button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-12 text-left">
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 mb-4">Company</h4>
                                <ul className="space-y-2 text-xs font-medium text-slate-500">
                                    <li><a href="#" className="hover:text-slate-900">Contact us</a></li>
                                    <li><a href="#" className="hover:text-slate-900">About us</a></li>
                                    <li><a href="#" className="hover:text-slate-900">Projects <span className=""></span></a></li>
                                    <li><a href="#" className="hover:text-slate-900">Career <span className="text-white text-[9px] px-1 rounded ml-1"></span></a></li>
                                    <li><a href="#" className="hover:text-slate-900">Blog <span className="text-[#385AD8] text-[9px] px-1 rounded ml-1"></span></a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 mb-4">Socials</h4>
                                <ul className="space-y-2 text-xs font-medium text-slate-500">
                                    <li><a href="#" className="hover:text-slate-900 flex items-center gap-1">X <ArrowRight size={10} className="-rotate-45" /></a></li>
                                    <li><a href="#" className="hover:text-slate-900 flex items-center gap-1">Framer</a></li>
                                    <li><a href="#" className="hover:text-slate-900 flex items-center gap-1">Dribbble</a></li>
                                    <li><a href="#" className="hover:text-slate-900 flex items-center gap-1">Facebook</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Big Background Text */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 text-[20vw] font-bold text-slate-50 select-none pointer-events-none leading-none z-0">
                        WEB EMPERORS.
                    </div>
                </div>

                <div className="flex justify-between items-center pt-8 px-4 text-[10px] text-slate-400 font-medium">
                    <p>&copy; 2025 Built in <span className="text-[#385AD8]">❤️</span> by Aarif Shahariar</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-slate-600">Privacy policy</a>
                        <a href="#" className="hover:text-slate-600">Terms of Services</a>
                    </div>
                </div>
            </div>


        </footer>
    );
};

export default Footer;