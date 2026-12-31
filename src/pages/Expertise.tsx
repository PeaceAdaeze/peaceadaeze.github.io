import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Sprout, TrendingUp, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import peaceGreenhouseImg from '../assets/images/peace_greenhouse_agronomy_1796820848321.jpg';
import peaceInfluenceImg from '../assets/images/peace_agribusiness_influence_1796821696990.jpg';

export default function Expertise() {
  const { division } = useParams();
  const { hash } = useLocation();

  useEffect(() => {
    const targetId = (hash ? hash.replace('#', '') : division) || '';
    if (!targetId) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [division, hash]);

  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
              Comprehensive Professional Pillars
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
              My Expertise & Advisory Divisions
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Explore my three major professional pillars: Agronomy & Protected Agriculture, Agribusiness Monetization, and Agricultural Influence & Education.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Agronomy & Agricultural Consulting */}
      <section id="agronomy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#18181B] text-[#D4AF37] px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30">
              <Sprout className="w-4 h-4" /> Pillar One
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Agronomy & Agricultural Consulting
            </h2>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-[#18181B]">
              <img 
                src={peaceGreenhouseImg} 
                alt="Peace Adaeze inspecting pepper crops inside commercial greenhouse" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-95"
              />
            </div>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Modern agriculture requires precision, scientific rigor, and advanced climate-smart engineering. I specialize in designing and managing multi-span greenhouse complexes and automated drip fertigation systems.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-white">Greenhouse Production & Protected Ag</h4>
                  <p className="text-xs text-zinc-400">Microclimate control, shading systems, and year-round high-yield crop cultivation.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-white">Hydroponics & Soil-less Substrates</h4>
                  <p className="text-xs text-zinc-400">Coco-coir and perlite substrates eliminating soil-borne pests and maximizing root oxygenation.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-white">Crop Nutrition & Fertigation Protocols</h4>
                  <p className="text-xs text-zinc-400">Precise EC/pH calibration and elemental fertilizer schedules achieving 1,800 kg per 10 by 30 meters greenhouse benchmark yields.</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <Link to="/work-with-peace?pathway=Agronomic+Consulting#enquiry-form" className="bg-[#D4AF37] text-[#121212] px-6 py-3 rounded-xl text-xs font-bold shadow-xl inline-flex items-center gap-2 hover:bg-[#C5A059] transition-all">
                Request Agronomic Consulting <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Agribusiness & Monetization */}
      <section id="agribusiness" className="bg-[#18181B] py-20 border-y border-white/10 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#121212] text-[#D4AF37] px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30">
              <TrendingUp className="w-4 h-4" /> Pillar Two
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Agribusiness & Monetization Strategy
            </h2>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-[#121212]">
              <img 
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=1000" 
                alt="Agribusiness Strategy" 
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Producing crops is only half the battle. True agricultural success requires robust financial literacy, unit economic modeling, and strategic value addition to eliminate post-harvest losses and secure high-margin markets.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-white">Agricultural Monetization & Value Chains</h4>
                  <p className="text-xs text-zinc-400">Transitioning from raw farmgate sales to profitable packaged agro-processing.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-white">Farm Unit Economics & Financial Literacy</h4>
                  <p className="text-xs text-zinc-400">Cost-benefit analysis, inventory tracking, and capital allocation frameworks.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-white">Commercial Off-Take Partnerships</h4>
                  <p className="text-xs text-zinc-400">Securing institutional buyers, supermarket supply chains, and export channels.</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <Link to="/work-with-peace?pathway=Agribusiness+Consulting#enquiry-form" className="bg-[#D4AF37] text-[#121212] px-6 py-3 rounded-xl text-xs font-bold shadow-xl inline-flex items-center gap-2 hover:bg-[#C5A059] transition-all">
                Book Business Advisory <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Agribusiness Influence & Education */}
      <section id="influence" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#18181B] text-[#D4AF37] px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30">
            <Award className="w-4 h-4" /> Pillar Three
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Agribusiness Influence & Thought Leadership
          </h2>
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-[#18181B]">
            <img 
              src={peaceInfluenceImg} 
              alt="Peace Adaeze leading a practical nursery training session in the greenhouse" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-95"
            />
          </div>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Empowering the next generation of agronomists and entrepreneurs through digital thought leadership, published books, masterclasses, and keynote speaking engagements.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm text-white">Keynote Speaking & Masterclasses</h4>
                <p className="text-xs text-zinc-400">Delivering high-impact sessions on agricultural innovation, youth empowerment, and purposeful leadership.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm text-white">Authorial Publications (8 Books)</h4>
                <p className="text-xs text-zinc-400">Authoritative guides on greenhouse mastery, agripreneurship, and personal purpose.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm text-white">Digital Community (18K+ Followers)</h4>
                <p className="text-xs text-zinc-400">Cultivating an engaged professional community across LinkedIn and digital platforms.</p>
              </div>
            </div>
          </div>
          <div className="pt-4">
            <Link to="/work-with-peace?pathway=Speaking+Engagements#enquiry-form" className="bg-[#D4AF37] text-[#121212] px-6 py-3 rounded-xl text-xs font-bold shadow-xl inline-flex items-center gap-2 hover:bg-[#C5A059] transition-all">
              Invite Peace to Speak <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
