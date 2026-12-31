import { Link } from 'react-router-dom';
import { Building2, ArrowRight } from 'lucide-react';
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
              <button
                type="button"
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all cursor-pointer"
              >
                Explore Products
              </button>
              <Link 
                to="/work-with-peace?pathway=Kalon%C3%A9+Food+Partnerships#enquiry-form" 
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all"
              >
                Business Partnerships
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Kaloné Foods */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[3/2] bg-[#18181B]">
            <img 
              src={`${import.meta.env.BASE_URL}assets/aistudio/IMG-20260909-WA0019_deaae601.jpg`} 
              alt="Kaloné Foods" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              About Kaloné Foods
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed text-justify">
              <p>
                Kaloné Foods is an African food-processing and value-addition company focused on transforming agricultural produce into convenient, market-ready food products that connect traditional food culture with modern consumer needs.
              </p>
              <p>
                Built on the belief that Africa’s agricultural wealth holds enormous potential beyond the production of raw commodities, Kaloné Foods seeks to bridge the gap between agricultural production and consumer markets through food processing, product development, packaging and value addition.
              </p>
              <p>
                Our focus is on taking familiar agricultural food products, preserving their traditional appeal while improving their convenience, presentation, accessibility and market potential.
              </p>
              <p>
                We recognise that the future of agriculture is not limited to growing food. It also lies in what happens after harvest: how agricultural produce is processed, preserved, packaged, distributed, marketed and transformed into products that meet the changing needs of consumers.
              </p>
              <p>
                At Kaloné Foods, we are building around this opportunity.
              </p>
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

          <div className={`grid gap-8 ${KALONE_PRODUCTS.length === 1 ? 'grid-cols-1 max-w-lg mx-auto' : 'grid-cols-1 md:grid-cols-3'}`}>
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
                    <Link to="/work-with-peace?pathway=Kalon%C3%A9+Food+Partnerships#enquiry-form" className="text-xs font-semibold text-white hover:text-[#D4AF37] flex items-center gap-1">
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
              to="/work-with-peace?pathway=Kalon%C3%A9+Food+Partnerships#enquiry-form" 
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
