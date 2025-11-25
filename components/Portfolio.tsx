import React from 'react';
import { Project } from '../types';
import { Reveal } from './ui/Reveal';
import { ArrowRight } from 'lucide-react';

const projects: Project[] = [
  {
    id: "1",
    client: "Andrew Carnegie: Documentery",
    tags: ["Video Editing", "Documentery"],
    stat: "+45% user retention",
    image: "/andrew-carnegie.jpg",
  },
  {
    id: "2",
    client: "A Crime Documentary",
    tags: ["Video Editing", "Documentery"],
    stat: "2.5x faster workflow",
    image: "/crime-documentary.jpg",
  },
  {
    id: "3",
    client: "Saas Website: SEO & Content Writing",
    tags: ["SEO", "Content Writing", "Web Design"],
    stat: "+21% signup conversion",
    image: "/Levely.png",
  },
  {
    id: "4",
    client: "Product Promo Video",
    tags: ["Video Editing", "Motion Design"],
    stat: "10k+ daily active users",
    image: "/ad-video.jpg",
  }
];

const Portfolio: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <Reveal>
            <span className="text-[#385AD8] font-bold tracking-widest uppercase text-xs mb-4 flex justify-center items-center gap-2">
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
              Projects
              <span className="w-8 h-[1px] bg-[#385AD8] inline-block"></span>
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tighter">
              Here's what <br />
              <span className="text-slate-400">the momentum looks like.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1} width="100%" className="h-full">
              <div className="group cursor-pointer bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 h-full flex flex-col">

                {/* Header Section */}
                <div className="flex justify-between items-start mb-6 px-1">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{project.client}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1.5 rounded-full border border-slate-200 text-[11px] uppercase font-bold text-slate-500 tracking-wide bg-white">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-900">View</span>
                    <div className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center bg-transparent group-hover:bg-slate-900 group-hover:border-slate-900 transition-all duration-300">
                      <ArrowRight size={16} className="text-slate-900 group-hover:text-white -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    </div>
                  </div>
                </div>

                {/* Image Section */}
                <div className="overflow-hidden rounded-[2rem] relative w-full aspect-[4/3] mt-auto bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.client}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Floating Action Button on Image (Visible on Hover) */}
                  <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    {/*<span className="bg-slate-900/80 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-lg border border-white/10">
                      View Project
                    </span>*/}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Reveal>
            <button className="bg-white border border-slate-200 text-slate-900 px-8 py-3.5 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-sm hover:shadow-md hover:-translate-y-0.5">
              View All Projects <ArrowRight size={16} />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;