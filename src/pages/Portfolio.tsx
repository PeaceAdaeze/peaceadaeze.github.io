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
    <div className="space-y-16 pb-20 bg-[#F8F7F0] text-[#252A25]">
      
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#EEF1E8] to-[#F8F7F0] py-16 border-b border-[#1B3527]/10 text-[#1B3527]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5E25] block">
              Project Portfolio & Case Studies
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1B3527] tracking-tight">
              Verified Agricultural & Consulting Portfolio
            </h1>
            <p className="text-base sm:text-lg text-[#4A554C] leading-relaxed">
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
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1B3527] text-[#F8F7F0] shadow-lg font-bold'
                  : 'bg-white text-[#252A25] hover:bg-[#EEF1E8] border border-[#1B3527]/15 shadow-sm'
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
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1B3527]/10 flex flex-col group cursor-pointer hover:border-[#B69A5A]/60 hover:shadow-2xl transition-all"
              onClick={() => setActiveProject(project)}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${project.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#1B3527] text-[#F8F7F0] text-xs font-semibold px-3 py-1 rounded-full shadow">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#7A5E25] font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" /> {project.location}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#1B3527] group-hover:text-[#7A5E25] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#4A554C] leading-relaxed whitespace-pre-line text-justify">{project.overview}</p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#1B3527] flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#7A5E25]" /> View Full Case Study
                  </span>
                  <span className="text-xs font-bold text-[#7A5E25] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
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
        <div className="fixed inset-0 z-50 bg-[#1B3527]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white text-[#252A25] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#B69A5A]/40 relative">
            
            <button 
              onClick={() => setActiveProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1B3527]/75 hover:bg-[#1B3527] text-white transition-colors z-10 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-72 overflow-hidden">
              <img 
                src={activeProject.image} 
                alt={activeProject.title} 
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${activeProject.imagePosition || 'object-center'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3527] via-[#1B3527]/35 to-transparent flex items-end p-6">
                <div>
                  <span className="bg-[#B69A5A] text-[#1B3527] text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {activeProject.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                    {activeProject.title}
                  </h2>
                  <p className="text-xs text-[#F8F7F0]/90 mt-1">📍 {activeProject.location}</p>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-6">
              
              <div className="space-y-2">
                <h4 className="font-serif font-bold text-lg text-[#7A5E25]">Project Overview</h4>
                <p className="text-sm text-[#252A25] leading-relaxed whitespace-pre-line text-justify">{activeProject.overview}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#EEF1E8]/60 p-5 rounded-2xl space-y-2 border border-[#1B3527]/10">
                  <h4 className="font-serif font-bold text-sm text-[#7A5E25] uppercase">The Challenge</h4>
                  <p className="text-xs text-[#4A554C] leading-relaxed whitespace-pre-line text-justify">{activeProject.challenge}</p>
                </div>
                <div className="bg-[#EEF1E8]/60 p-5 rounded-2xl space-y-2 border border-[#1B3527]/10">
                  <h4 className="font-serif font-bold text-sm text-[#7A5E25] uppercase">Technical Approach</h4>
                  <p className="text-xs text-[#4A554C] leading-relaxed whitespace-pre-line text-justify">{activeProject.technicalApproach}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-serif font-bold text-lg text-[#7A5E25]">Work Undertaken</h4>
                <ul className="space-y-2">
                  {activeProject.workUndertaken.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252A25]">
                      <CheckCircle2 className="w-4 h-4 text-[#7A5E25] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 bg-[#1B3527] text-white p-6 rounded-2xl shadow-inner border border-[#B69A5A]/40">
                <h4 className="font-serif font-bold text-lg text-[#B69A5A]">Results &amp; Outcomes</h4>
                {activeProject.resultsIntro && (
                  <p className="text-xs sm:text-sm text-[#F8F7F0]/90 font-medium">
                    {activeProject.resultsIntro}
                  </p>
                )}
                <ul className="space-y-2">
                  {activeProject.results.map((res, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D6DDD6]">
                      <span className="text-[#B69A5A] font-bold">✓</span>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex justify-end">
                <button 
                  onClick={() => setActiveProject(null)}
                  className="bg-[#1B3527] text-[#F8F7F0] px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#244634] transition-colors cursor-pointer"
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
