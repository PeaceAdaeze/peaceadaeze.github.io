import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sprout, ArrowRight, TrendingUp, Award, Building2, Heart, 
  Users, BookOpen, CheckCircle2, Star, ChevronRight, Play, ShieldCheck 
} from 'lucide-react';
import { STATS, PROJECTS } from '../data/content';
import { useContent } from '../context/ContentContext';
import AnimatedCounter from '../components/AnimatedCounter';

export default function Home() {
  const { books, articles } = useContent();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return (
    <div className="space-y-24 pb-20 overflow-hidden bg-[#F8F7F0] text-[#252A25]">
      
      {/* 1. HERO SECTION - MUTED GOLD THEME */}
      <section className="relative pt-0 pb-0 px-[20px]">
        <div className="bg-gradient-to-b from-[#4e2e1c] via-[#56301e] to-[#512e1b] rounded-[2.5rem] px-6 pt-6 pb-[20px] sm:p-12 lg:p-16 xl:p-20 min-h-[clamp(490px,132vw,660px)] sm:min-h-[500px] lg:min-h-[560px] flex items-end sm:items-center text-[#F8F7F0] relative overflow-hidden shadow-2xl border border-[#B69A5A]/40">
          
          {/* Responsive Background Media Behind Text (Still Image on Mobile/Small Tablet, Video on Desktop) */}
          <div className="absolute inset-0 md:-translate-x-[10px] z-0 overflow-hidden pointer-events-none">
            <div className="w-full h-full flex items-start justify-center sm:justify-end scale-100 origin-top md:scale-[1.32] lg:scale-[1.45] xl:scale-[1.52] md:origin-top-right">
              {isDesktop ? (
                <video 
                  src={`${import.meta.env.BASE_URL}assets/aistudio/VID-20261204-WA0006_f7dc0506.mp4`} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-auto min-h-[120%] md:min-h-0 md:h-full md:w-auto object-cover md:object-contain object-top -translate-y-[calc(15.4%-11px)] md:-translate-y-[calc(15.4%-13px)] md:[mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_96%,transparent_100%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_96%,transparent_100%)]"
                />
              ) : (
                <img 
                  src={`${import.meta.env.BASE_URL}assets/aistudio/peac_41d4f1b0.jpeg`} 
                  alt="Peace Adaeze Anyaeriuba" 
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-full sm:w-auto sm:h-full object-cover sm:object-contain object-[center_22%] sm:object-top sm:[mask-image:linear-gradient(to_right,transparent_0%,black_24%,black_96%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_24%,black_96%,transparent_100%)]"
                />
              )}
            </div>
            {/* Subtle lower scrim on narrow mobile screens for crisp text legibility without altering upper portrait */}
            <div className="sm:hidden absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#3b2113]/90 via-[#4e2e1c]/45 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10 w-full">
            
            {/* Left Content (Text & Buttons) */}
            <div className="md:col-span-12 lg:col-span-9 space-y-[20px] sm:space-y-6 text-left">
              <h1 className="font-serif text-[26px] sm:text-5xl md:text-[42px] lg:text-6xl font-bold tracking-tight text-[#F8F7F0] leading-[1.12] sm:leading-[1.08] drop-shadow-md">
                Peace Adaeze <br />
                <span className="italic font-normal text-[#B69A5A]">Anyaeriuba</span>
              </h1>

              <div className="!mt-[8px] sm:!mt-6 text-justify sm:text-left text-xs sm:text-base text-[#F8F7F0]/90 leading-[1.42] sm:leading-relaxed sm:max-w-[360px] md:max-w-[435px] lg:max-w-[730px] drop-shadow">
                <p>
                  I am Peace Adaeze Anyaeriuba — an agronomist, agribusiness consultant, agricultural monetisation strategist, entrepreneur, and purpose discovery advocate. I am the CEO of Kaloné Foods and founder of B.A.N.K. of a Woman Global Initiative.
                </p>
              </div>

              {/* Pill Outline Buttons */}
              <div className="-mx-6 px-3 sm:mx-0 sm:px-0 !mt-[20px] sm:!mt-6 sm:pt-4 flex flex-nowrap items-center justify-evenly sm:justify-start gap-0 sm:gap-4 md:gap-5 lg:gap-6">
                <Link 
                  to="/work-with-peace" 
                  className="whitespace-nowrap border-2 border-[#D4B875] bg-[#B69A5A] hover:bg-[#D4B875] text-[#1E201E] px-3 py-2.5 sm:px-7 sm:py-3.5 md:px-9 md:py-4 lg:px-11 lg:py-4 xl:px-12 xl:py-5 rounded-full text-[9.5px] max-[360px]:text-[9px] max-[360px]:px-2.5 sm:text-xs md:text-[13px] lg:text-sm xl:text-[15px] font-bold tracking-wide sm:tracking-widest uppercase transition-all duration-300 shadow-2xl shadow-black/40 backdrop-blur-md"
                >
                  WORK WITH PEACE
                </Link>
                <Link 
                  to="/expertise" 
                  className="whitespace-nowrap border-2 border-[#F8F7F0]/85 bg-[#1E201E]/90 hover:bg-[#F8F7F0] hover:text-[#1E201E] text-[#F8F7F0] px-3 py-2.5 sm:px-7 sm:py-3.5 md:px-9 md:py-4 lg:px-11 lg:py-4 xl:px-12 xl:py-5 rounded-full text-[9.5px] max-[360px]:text-[9px] max-[360px]:px-2.5 sm:text-xs md:text-[13px] lg:text-sm xl:text-[15px] font-bold tracking-wide sm:tracking-widest uppercase transition-all duration-300 shadow-2xl shadow-black/40 backdrop-blur-md"
                >
                  EXPLORE MY EXPERTISE
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Impact Statistics Bar */}
      <section className="!mt-6 sm:!mt-8 bg-[#1E201E] text-white py-12 border-y border-[#B69A5A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 lg:gap-8 text-center">
            {STATS.slice(0, 5).map((stat, idx) => (
              <div
                key={idx}
                className={`space-y-1 ${idx === 4 ? 'col-span-2 md:col-span-1' : ''}`}
              >
                <span className="font-serif text-3xl md:text-2xl lg:text-4xl font-bold text-[#B69A5A] block">
                  <AnimatedCounter value={stat.value} />
                </span>
                <span className="text-xs sm:text-sm md:text-xs lg:text-sm text-zinc-300 uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Explore My Expertise Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#B69A5A] text-xs font-semibold uppercase tracking-widest block">Professional Divisions</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E201E]">
            My Core Areas of Expertise
          </h2>
          <p className="text-sm sm:text-base text-zinc-600">
            From protected greenhouse cultivation to commercial agribusiness monetization and thought leadership, explore my professional pillars.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Agronomy */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#1E201E]/10 hover:shadow-2xl transition-all group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#B69A5A]/10 flex items-center justify-center text-[#1E201E] group-hover:bg-[#1E201E] group-hover:text-white transition-colors">
                <Sprout className="w-6 h-6 text-[#B69A5A]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1E201E]">Agronomy & Consulting</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Specialized in greenhouse vegetable production, hydroponics, fertigation scheduling, and integrated pest management (IPM) achieving 1,800 kg per 10 by 30 meters greenhouse benchmark yields.
              </p>
              <ul className="space-y-2 text-xs text-zinc-700 pt-2 border-t border-gray-100">
                <li className="flex items-center gap-2">✓ Soilless Farming, Greenhouse and Nursery Design</li>
                <li className="flex items-center gap-2">✓ Integrated Pest Management Practices (IPM)</li>
                <li className="flex items-center gap-2">✓ Crop Health & Yield Optimization</li>
              </ul>
            </div>
            <div className="pt-6">
              <Link to="/expertise/agronomy" className="text-xs font-semibold text-[#1E201E] flex items-center gap-1 group-hover:text-[#B69A5A] transition-colors">
                Explore Agronomy & Consulting <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Agribusiness */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#1E201E]/10 hover:shadow-2xl transition-all group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#B69A5A]/10 flex items-center justify-center text-[#1E201E] group-hover:bg-[#1E201E] group-hover:text-white transition-colors">
                <TrendingUp className="w-6 h-6 text-[#B69A5A]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1E201E]">Agribusiness & Monetization</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Transforming raw agricultural production into profitable commercial enterprises through value chain strategy, financial literacy, and market linkages.
              </p>
              <ul className="space-y-2 text-xs text-zinc-700 pt-2 border-t border-gray-100">
                <li className="flex items-center gap-2">✓ Agribusiness Financial Modeling</li>
                <li className="flex items-center gap-2">✓ Value Addition & Agro-Processing</li>
                <li className="flex items-center gap-2">✓ Farm Unit Economics & Scaling</li>
              </ul>
            </div>
            <div className="pt-6">
              <Link to="/expertise/agribusiness" className="text-xs font-semibold text-[#1E201E] flex items-center gap-1 group-hover:text-[#B69A5A] transition-colors">
                Explore Agribusiness & Monetization <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 3: Influence */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#1E201E]/10 hover:shadow-2xl transition-all group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#B69A5A]/10 flex items-center justify-center text-[#1E201E] group-hover:bg-[#1E201E] group-hover:text-white transition-colors">
                <Award className="w-6 h-6 text-[#B69A5A]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1E201E]">Influence & Education</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Author of 8 agribusiness books, keynoter, and digital thought leader reaching an engaged network of 18,000+ professionals and youth.
              </p>
              <ul className="space-y-2 text-xs text-zinc-700 pt-2 border-t border-gray-100">
                <li className="flex items-center gap-2">✓ Keynote Speaking & Masterclasses</li>
                <li className="flex items-center gap-2">✓ Published Author & Columnist</li>
                <li className="flex items-center gap-2">✓ Youth in Agriculture Mentorship</li>
              </ul>
            </div>
            <div className="pt-6">
              <Link to="/expertise/influence" className="text-xs font-semibold text-[#1E201E] flex items-center gap-1 group-hover:text-[#B69A5A] transition-colors">
                Explore Influence & Education <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Explore My Businesses & Initiatives */}
      <section className="bg-[#B69A5A]/10 py-20 border-y border-[#B69A5A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-[#B69A5A] text-xs font-semibold uppercase tracking-widest block">Commercial & Social Impact</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E201E]">
              My Businesses & Social Initiatives
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              Beyond consulting, I lead commercial agro-processing and grassroots empowerment initiatives that transform communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Kaloné Food */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1E201E]/10 flex flex-col justify-between">
              <div className="relative h-48">
                <img 
                  src={`${import.meta.env.BASE_URL}assets/aistudio/IMG-20260909-WA0019_deaae601.jpg`} 
                  alt="Kaloné Food" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E201E]/95 via-transparent to-transparent flex items-end p-4">
                  <span className="bg-[#B69A5A] text-[#1E201E] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    Commercial Brand
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#1E201E]">Kaloné Food</h3>
                <p className="text-xs text-zinc-600">
                  Premium agricultural value addition and food processing brand delivering export-grade maize pap powder, organic vegetables, and wholesome agro-spices.
                </p>
                <Link to="/kalone-food" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E201E] hover:text-[#B69A5A] transition-colors pt-2">
                  Visit Kaloné Food Division <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Purpose */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1E201E]/10 flex flex-col justify-between">
              <div className="relative h-48">
                <img 
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_hps6sqhps6sqhps6__1__2e6e15b5.jpeg`} 
                  alt="Peace Adaeze speaking on Purpose & Self-Discovery" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E201E]/95 via-transparent to-transparent flex items-end p-4">
                  <span className="bg-[#B69A5A] text-[#1E201E] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    Personal Development
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#1E201E]">Purpose & Self-Discovery</h3>
                <p className="text-xs text-zinc-600">
                  Guiding individuals to unlock their true potential, overcome self-doubt, and live intentional, high-impact lives through tailored mentorship and masterclasses.
                </p>
                <Link to="/purpose" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E201E] hover:text-[#B69A5A] transition-colors pt-2">
                  Explore Purpose Programmes <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* B.A.N.K. of A Woman */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1E201E]/10 flex flex-col justify-between">
              <div className="relative h-48 bg-white p-3 flex items-center justify-center">
                <img 
                  src={`${import.meta.env.BASE_URL}assets/aistudio/IMG-20261210-WA0063_2edae5af.jpg`} 
                  alt="B.A.N.K. of A Woman" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E201E]/95 via-transparent to-transparent flex items-end p-4">
                  <span className="bg-[#B69A5A] text-[#1E201E] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    Social Impact Initiative
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#1E201E]">B.A.N.K. of A Woman</h3>
                <p className="text-xs text-zinc-600">
                  Raising purposeful, confident, and value-driven women and young people through leadership development, school outreaches, prayer communities, and purpose-focused conferences.
                </p>
                <Link to="/bank-of-a-woman" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E201E] hover:text-[#B69A5A] transition-colors pt-2">
                  Discover B.A.N.K. Initiative <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Featured Agricultural Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="text-[#B69A5A] text-xs font-semibold uppercase tracking-widest block">Proven Track Record</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E201E]">
              Featured Agricultural Projects
            </h2>
            <p className="text-sm text-zinc-600">
              A snapshot of commercial farm developments and high-impact interventions led by Peace Adaeze.
            </p>
          </div>
          <Link 
            to="/portfolio" 
            className="bg-[#1E201E]/10 hover:bg-[#1E201E]/20 text-[#1E201E] px-6 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 self-start md:self-auto"
          >
            View All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 2).map((project) => (
            <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1E201E]/10 flex flex-col group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${project.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#1E201E] text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs text-[#B69A5A] font-semibold uppercase tracking-wider block">
                    📍 {project.location}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1E201E]">{project.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{project.overview}</p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#1E201E]">Verified Outcome Achieved</span>
                  <Link to="/portfolio" className="text-xs font-semibold text-[#B69A5A] hover:underline flex items-center gap-1">
                    Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Published Books Section */}
      <section className="bg-[#1E201E] text-white py-20 border-y border-[#B69A5A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3">
              <span className="text-[#B69A5A] text-xs font-semibold uppercase tracking-widest block">Authorial Contributions</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Published Agribusiness & Purpose Books
              </h2>
              <p className="text-sm text-zinc-300">
                Authoritative guides written to empower agronomists, entrepreneurs, and purposeful individuals.
              </p>
            </div>
            <Link 
              to="/insights#books" 
              className="bg-[#B69A5A] hover:bg-[#B69A5A]/90 text-[#1E201E] px-6 py-3 rounded-xl text-sm font-bold transition-colors flex items-center gap-2 self-start md:self-auto shadow-md"
            >
              Explore All Books <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <div key={book.id} className="bg-[#2A2E2A] rounded-2xl overflow-hidden shadow-2xl border border-[#B69A5A]/30 flex flex-col justify-between group">
                <div className={`relative h-60 overflow-hidden ${book.coverFit === 'contain' ? 'bg-white p-3 flex items-center justify-center' : ''}`}>
                  <img 
                    src={book.coverImage} 
                    alt={book.title} 
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${book.coverFit === 'contain' ? 'object-contain object-center' : 'object-cover opacity-90'} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-3 right-3 bg-[#1E201E] text-[#B69A5A] text-xs font-bold px-2.5 py-1 rounded-md border border-[#B69A5A]/40">
                    {book.year}
                  </div>
                </div>
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-bold text-white">{book.title}</h3>
                    <p className="text-xs text-[#B69A5A] font-medium">{book.subtitle}</p>
                  </div>
                  <p className="text-xs text-zinc-300 line-clamp-3">{book.description}</p>
                  <Link 
                    to={`/insights?book=${book.id}#books`} 
                    className="text-xs font-semibold text-[#B69A5A] hover:underline flex items-center gap-1 pt-2"
                  >
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Latest Insights & Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="text-[#B69A5A] text-xs font-semibold uppercase tracking-widest block">Knowledge Hub</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E201E]">
              Latest Insights & Articles
            </h2>
            <p className="text-sm text-zinc-600">
              Expert perspectives on greenhouse technology, agricultural monetization, and intentional growth.
            </p>
          </div>
          <Link 
            to="/insights" 
            className="bg-[#1E201E]/10 hover:bg-[#1E201E]/20 text-[#1E201E] px-6 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 self-start md:self-auto"
          >
            Visit Content Hub <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1E201E]/10 flex flex-col group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#B69A5A] text-[#1E201E] text-xs font-bold px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-xs text-zinc-500">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1E201E] group-hover:text-[#B69A5A] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-zinc-600 line-clamp-2">{article.excerpt}</p>
                </div>
                <Link to={`/insights?article=${article.id}#articles`} className="text-xs font-semibold text-[#1E201E] hover:text-[#B69A5A] flex items-center gap-1 pt-2">
                  Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Collaboration CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#1E201E] to-[#2A2E2A] rounded-3xl p-10 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-[#B69A5A]/40">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#B69A5A]/15 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <span className="bg-[#B69A5A]/20 text-[#B69A5A] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block border border-[#B69A5A]/30">
              Let's Build Together
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
              Ready to Transform Your Agribusiness or Speaking Event?
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Whether you need greenhouse consulting, agribusiness monetization strategy, keynotes, or Kaloné Food partnerships, I am ready to collaborate.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link 
                to="/work-with-peace" 
                className="bg-[#B69A5A] hover:bg-[#B69A5A]/90 text-[#1E201E] px-8 py-4 rounded-xl text-sm font-bold shadow-xl transition-all flex items-center gap-2"
              >
                Work With Peace Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/contact" 
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl text-sm font-semibold transition-all"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
