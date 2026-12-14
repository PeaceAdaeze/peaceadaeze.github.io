import { Link } from 'react-router-dom';
import { Building2, Sprout, CheckCircle2, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { KALONE_PRODUCTS } from '../data/content';

export default function KaloneFood() {
  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Brand Hero */}
      <section className="bg-gradient-to-b from-[#18181B] via-[#121212] to-[#121212] text-white py-20 relative overflow-hidden border-b border-[#D4AF37]/30">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#121212] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-4 h-4" /> Kaloné Food Division
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">
              Kaloné Food — Purity, Processing & Excellence
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Founded and led by Peace Adaeze Anyaeriuba, Kaloné Food is an independent agricultural value-addition and food processing brand transforming raw harvests into hygienic, export-grade consumer foods.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#products" 
                className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all"
              >
                Explore Products
              </a>
              <Link 
                to="/work-with-peace" 
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all"
              >
                Business Partnerships
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story & Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Value Addition Excellence</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              From Farm Gate to Consumer Table
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              At Kaloné Food, we believe that agriculture does not end at harvesting. By establishing rigorous processing standards, state-of-the-art packaging, and transparent supply chains, we ensure that every household receives wholesome, nutritious, and safe food products.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-300">ISO-grade hygiene standards in processing and stone-milling.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-300">Moisture-proof, export-ready vacuum packaging.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-300">Direct outgrower partnerships supporting local farming clusters.</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-[#18181B]">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000" 
                alt="Food Processing" 
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="bg-[#18181B] py-20 border-y border-white/10 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Our Product Portfolio</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Wholesome Agro-Processing & Products
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Discover our flagship consumer goods crafted with uncompromising quality and nutritional integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {KALONE_PRODUCTS.map((prod) => (
              <div key={prod.id} className="bg-[#121212] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col group">
                <div className={`relative h-60 overflow-hidden ${prod.imageFit === 'contain' ? 'bg-[#fdf3d7] flex items-center justify-center' : ''}`}>
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${prod.imageFit === 'contain' ? 'object-contain object-center' : 'object-cover opacity-90'} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#18181B] text-[#D4AF37] text-xs font-bold px-3 py-1 rounded-full border border-[#D4AF37]/30">
                      {prod.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-white">{prod.name}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{prod.description}</p>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#D4AF37]">Export & Retail Ready</span>
                    <Link to="/work-with-peace" className="text-xs font-semibold text-white hover:text-[#D4AF37] flex items-center gap-1">
                      Order / Stock Inquiry <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships CTA */}
      <section id="partnerships" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#18181B] text-white rounded-3xl p-12 text-center space-y-6 shadow-2xl border border-[#D4AF37]/30">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Distribution & Collaboration</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Partner With Kaloné Food
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            We welcome distributors, supermarket chains, and institutional buyers interested in stocking premium, certified agro-processed foods.
          </p>
          <div className="pt-2">
            <Link 
              to="/work-with-peace" 
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
            >
              Contact Kaloné Food Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
