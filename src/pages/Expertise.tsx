import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Sprout, TrendingUp, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import peaceGreenhouseImg from '../assets/images/peace_greenhouse_agronomy_1796820848321.jpg';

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
    <div className="space-y-24 pb-20 bg-[#F8F7F0] text-[#252A25]">
      
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#EEF1E8] to-[#F8F7F0] py-16 border-b border-[#1B3527]/10 text-[#1B3527]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5E25] block">
              Comprehensive Professional Pillars
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1B3527] tracking-tight">
              My Expertise & Advisory Divisions
            </h1>
            <p className="text-base sm:text-lg text-[#4A554C] leading-relaxed">
              Explore my three major professional pillars: Agronomy & Protected Agriculture, Agribusiness Monetization, and Agricultural Influence & Education.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Agronomy & Agricultural Consulting */}
      <section id="agronomy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-[#7A5E25] text-xs font-bold uppercase tracking-[0.15em]">
              <Sprout className="w-4 h-4" /> Pillar One
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3527]">
              Agronomy & Agricultural Consulting
            </h2>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-white">
              <img 
                src={peaceGreenhouseImg} 
                alt="Peace Adaeze inspecting pepper crops inside commercial greenhouse" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <p className="text-sm sm:text-base text-[#252A25] leading-relaxed text-justify">
              Modern agriculture requires precision, scientific rigor, and advanced climate-smart engineering. I specialize in designing and managing multi-span greenhouse complexes and automated drip fertigation systems.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#1B3527]">Greenhouse Production & Protected Ag</h4>
                  <p className="text-xs text-[#4A554C]">Microclimate control, shading systems, and year-round high-yield crop cultivation.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#1B3527]">Hydroponics & Soil-less Substrates</h4>
                  <p className="text-xs text-[#4A554C]">Coco-coir and perlite substrates eliminating soil-borne pests and maximizing root oxygenation.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#1B3527]">Crop Nutrition & Fertigation Protocols</h4>
                  <p className="text-xs text-[#4A554C]">Precise EC/pH calibration and elemental fertilizer schedules achieving 1,800 kg per 10 by 30 meters greenhouse benchmark yields.</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <Link to="/work-with-peace?pathway=Agronomic+Consulting#enquiry-form" className="bg-[#1B3527] text-[#F8F7F0] px-6 py-3 rounded-xl text-xs font-bold shadow-lg inline-flex items-center gap-2 hover:bg-[#244634] transition-all">
                Request Agronomic Consulting <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Agribusiness & Monetization */}
      <section id="agribusiness" className="bg-[#EEF1E8] py-20 border-y border-[#1B3527]/10 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 text-[#7A5E25] text-xs font-bold uppercase tracking-[0.15em]">
              <TrendingUp className="w-4 h-4" /> Pillar Two
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3527]">
              Agribusiness & Monetization Strategy
            </h2>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-white">
              <img 
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=1000" 
                alt="Agribusiness Strategy" 
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm sm:text-base text-[#252A25] leading-relaxed text-justify">
              Producing crops is only half the battle. True agricultural success requires robust financial literacy, unit economic modeling, and strategic value addition to eliminate post-harvest losses and secure high-margin markets.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#1B3527]">Agricultural Monetization & Value Chains</h4>
                  <p className="text-xs text-[#4A554C]">Transitioning from raw farmgate sales to profitable packaged agro-processing.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#1B3527]">Farm Unit Economics & Financial Literacy</h4>
                  <p className="text-xs text-[#4A554C]">Cost-benefit analysis, inventory tracking, and capital allocation frameworks.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-[#1B3527]">Commercial Off-Take Partnerships</h4>
                  <p className="text-xs text-[#4A554C]">Securing institutional buyers, supermarket supply chains, and export channels.</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <Link to="/work-with-peace?pathway=Agribusiness+Consulting#enquiry-form" className="bg-[#1B3527] text-[#F8F7F0] px-6 py-3 rounded-xl text-xs font-bold shadow-lg inline-flex items-center gap-2 hover:bg-[#244634] transition-all">
                Book Business Advisory <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Agribusiness Influence & Education */}
      <section id="influence" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 text-[#7A5E25] text-xs font-bold uppercase tracking-[0.15em]">
            <Award className="w-4 h-4" /> Pillar Three
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3527]">
            Agribusiness Influence & Thought Leadership
          </h2>
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-white">
            <img 
              src={`${import.meta.env.BASE_URL}assets/aistudio/le_ff7360bf.jpeg`} 
              alt="Peace Adaeze speaking on agribusiness influence and thought leadership" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="text-sm sm:text-base text-[#252A25] leading-relaxed text-justify">
            Empowering the next generation of agronomists and entrepreneurs through digital thought leadership, published books, masterclasses, and keynote speaking engagements.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm text-[#1B3527]">Keynote Speaking & Masterclasses</h4>
                <p className="text-xs text-[#4A554C]">Delivering high-impact sessions on agricultural innovation, youth empowerment, and purposeful leadership.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm text-[#1B3527]">Authorial Publications (8 Books)</h4>
                <p className="text-xs text-[#4A554C]">Authoritative guides on greenhouse mastery, agripreneurship, and personal purpose.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#7A5E25] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm text-[#1B3527]">Digital Community (18K+ Followers)</h4>
                <p className="text-xs text-[#4A554C]">Cultivating an engaged professional community across LinkedIn and digital platforms.</p>
              </div>
            </div>
          </div>
          <div className="pt-4">
            <Link to="/work-with-peace?pathway=Speaking+Engagements#enquiry-form" className="bg-[#1B3527] text-[#F8F7F0] px-6 py-3 rounded-xl text-xs font-bold shadow-lg inline-flex items-center gap-2 hover:bg-[#244634] transition-all">
              Invite Peace to Speak <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
