import { Link } from 'react-router-dom';
import { Sprout, Award, BookOpen, Users, CheckCircle2, Download, ArrowRight, ShieldCheck, Briefcase } from 'lucide-react';
import { STATS } from '../data/content';
import AnimatedCounter from '../components/AnimatedCounter';

export default function About() {
  const handleDownloadCV = () => {
    alert('Peace Adaeze Executive CV download initiated. (Simulated PDF download)');
  };

  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
              Executive Profile
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Meet Peace Adaeze Anyaeriuba
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Senior Agronomist, Greenhouse Production Specialist, Agribusiness Monetization Strategist, CEO of Kaloné Food, and Founder of B.A.N.K. of A Woman Global Initiative.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Peace & Story Section */}
      <section id="story" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/5] bg-[#18181B]">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                alt="Peace Adaeze" 
                className="w-full h-full object-cover object-top opacity-90"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#18181B] text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-[#D4AF37]/40">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider block mb-1">Core Philosophy</span>
              <p className="font-serif italic text-sm">"Growing more than crops. Building people, businesses & possibilities."</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">My Story & Journey</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Bridging Agricultural Science and Generational Enterprise
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              My journey in agriculture began with a deep fascination for plant biology and a burning conviction that Africa's vast arable land holds the key to sustainable prosperity. Over the past decade, I have transitioned from academic agronomy to hands-on commercial greenhouse design, farm supervision, and agribusiness monetization.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              As the CEO of <strong className="text-white">Kaloné Food</strong>, I champion agricultural value addition—converting raw harvests into high-quality consumer goods. Furthermore, through the <strong className="text-white">B.A.N.K. of A Woman</strong> initiative, I have empowered over 1,000 women and youth with financial literacy and agro-processing skills.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-[#18181B] p-4 rounded-xl shadow-xl border border-white/10">
                <span className="font-serif text-2xl font-bold text-[#D4AF37] block">
                  <AnimatedCounter value="11+" />
                </span>
                <span className="text-xs text-zinc-400">Commercial Farms Consulted</span>
              </div>
              <div className="bg-[#18181B] p-4 rounded-xl shadow-xl border border-white/10">
                <span className="font-serif text-2xl font-bold text-[#D4AF37] block">
                  <AnimatedCounter value="50+" />
                </span>
                <span className="text-xs text-zinc-400">Agribusinesses Advised</span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button 
                onClick={handleDownloadCV}
                className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-6 py-3 rounded-xl text-sm font-bold shadow-xl transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#121212]" /> Download Executive CV
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Professional Journey & Timeline */}
      <section id="journey" className="bg-[#18181B] py-20 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Experience & Leadership</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Professional Journey & Milestones
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              A chronological overview of leadership roles, farm developments, and enterprise leadership.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Timeline Item 1 */}
            <div className="bg-[#121212] rounded-2xl p-8 shadow-2xl border border-white/10 flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-[#18181B] text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-bold shrink-0 border border-[#D4AF37]/30">
                2021 — Present
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-white">Chief Executive Officer — Kaloné Food</h3>
                <p className="text-xs text-[#D4AF37] font-semibold">Lagos, Nigeria</p>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Leading the vision, product development, processing operations, and distribution channels for Kaloné Food. Spearheading value-addition initiatives for maize pap powder, organic vegetables, and packaged agro-spices.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="bg-[#121212] rounded-2xl p-8 shadow-2xl border border-white/10 flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-[#18181B] text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-bold shrink-0 border border-[#D4AF37]/30">
                2019 — Present
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-white">Founder — B.A.N.K. of A Woman Global Initiative</h3>
                <p className="text-xs text-[#D4AF37] font-semibold">Pan-African Grassroots</p>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Directing financial literacy, mentorship, and cooperative micro-grant programmes. Successfully empowered over 1,000+ women and youth across Nigeria and West Africa.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="bg-[#121212] rounded-2xl p-8 shadow-2xl border border-white/10 flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-[#18181B] text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-bold shrink-0 border border-[#D4AF37]/30">
                2017 — Present
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-white">Senior Agronomist & Greenhouse Production Consultant</h3>
                <p className="text-xs text-[#D4AF37] font-semibold">Multiple Commercial Farms</p>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Consulted on 11+ commercial farm developments. Designed automated drip fertigation and hydroponic systems, achieving 1,800 kg per 10 by 30 meters greenhouse benchmark yields per production cycle with 80%+ yield improvements.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Academic Excellence</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Education & Certifications
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Rigorous scientific foundation underpinning my practical agronomic and consulting expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          <div className="bg-[#18181B] rounded-2xl p-8 shadow-2xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37] border border-white/10">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">B. Agric / M. Agric (Agronomy & Crop Science)</h3>
            <p className="text-xs text-[#D4AF37] font-semibold">University Education & Specialized Training</p>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Specialized in crop physiology, soil science, plant nutrition, pest management, and tropical greenhouse production systems.
            </p>
          </div>

          <div className="bg-[#18181B] rounded-2xl p-8 shadow-2xl border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#D4AF37] border border-white/10">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white">Certified Protected Agriculture Specialist</h3>
            <p className="text-xs text-[#D4AF37] font-semibold">International Certifications</p>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Advanced certifications in drip fertigation engineering, hydroponic nutrient solution formulation, and agribusiness management.
            </p>
          </div>

        </div>
      </section>

      {/* Speaking & Media */}
      <section id="speaking" className="bg-[#18181B] text-white py-20 border-y border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Keynotes & Media</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Speaking Engagements & Media Features
            </h2>
            <p className="text-sm text-zinc-400">
              Invited keynote speaker at pan-African agricultural summits, entrepreneurship masterclasses, and national broadcast media.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
            <Link 
              to="/work-with-peace" 
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all"
            >
              Book Peace for Speaking
            </Link>
            <Link 
              to="/insights" 
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all"
            >
              View Media Features
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
