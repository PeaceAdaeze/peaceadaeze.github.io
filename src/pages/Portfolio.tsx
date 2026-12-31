import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Sprout, ArrowRight, X, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PROJECTS, Project } from '../data/content';

export default function Portfolio() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('cat') || 'All';
  const categories = [
    'All',
    'Greenhouse Projects',
    'Agricultural Projects',
    'Agribusiness Consulting',
    'Training & Mentorship'
  ];

  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : 'All'
  );
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = selectedCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-16 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
              Project Portfolio & Case Studies
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Verified Agricultural & Consulting Portfolio
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Explore successful greenhouse developments, commercial farm restructurings, and agripreneurship bootcamps.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#D4AF37] text-[#121212] shadow-xl font-bold'
                  : 'bg-[#18181B] text-zinc-300 hover:bg-[#27272A] border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className="bg-[#18181B] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col group cursor-pointer hover:border-[#D4AF37]/50 transition-all"
              onClick={() => setActiveProject(project)}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${project.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500 opacity-90`}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#121212] text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full shadow border border-[#D4AF37]/30">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" /> {project.location}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed whitespace-pre-line">{project.overview}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-300 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> View Full Case Study
                  </span>
                  <span className="text-xs font-bold text-[#D4AF37] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#18181B] text-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20 relative">
            
            <button 
              onClick={() => setActiveProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-72 overflow-hidden">
              <img 
                src={activeProject.image} 
                alt={activeProject.title} 
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${activeProject.imagePosition || 'object-center'} opacity-90`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="bg-[#D4AF37] text-[#121212] text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {activeProject.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                    {activeProject.title}
                  </h2>
                  <p className="text-xs text-zinc-300 mt-1">📍 {activeProject.location}</p>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-6">
              
              <div className="space-y-2">
                <h4 className="font-serif font-bold text-lg text-[#D4AF37]">Project Overview</h4>
                <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">{activeProject.overview}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#121212] p-5 rounded-2xl space-y-2 border border-white/10">
                  <h4 className="font-serif font-bold text-sm text-[#D4AF37] uppercase">The Challenge</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line">{activeProject.challenge}</p>
                </div>
                <div className="bg-[#121212] p-5 rounded-2xl space-y-2 border border-white/10">
                  <h4 className="font-serif font-bold text-sm text-[#D4AF37] uppercase">Technical Approach</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line">{activeProject.technicalApproach}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-serif font-bold text-lg text-[#D4AF37]">Work Undertaken</h4>
                <ul className="space-y-2">
                  {activeProject.workUndertaken.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 bg-[#121212] text-white p-6 rounded-2xl shadow-inner border border-[#D4AF37]/30">
                <h4 className="font-serif font-bold text-lg text-[#D4AF37]">Results &amp; Outcomes</h4>
                {activeProject.resultsIntro && (
                  <p className="text-xs sm:text-sm text-zinc-200 font-medium">
                    {activeProject.resultsIntro}
                  </p>
                )}
                <ul className="space-y-2">
                  {activeProject.results.map((res, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <span className="text-[#D4AF37] font-bold">✓</span>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex justify-end">
                <button 
                  onClick={() => setActiveProject(null)}
                  className="bg-[#D4AF37] text-[#121212] px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#C5A059] transition-colors"
                >
                  Close Case Study
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
