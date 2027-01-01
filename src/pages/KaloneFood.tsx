import { Link } from 'react-router-dom';
import { Building2, ArrowRight } from 'lucide-react';
import { KALONE_PRODUCTS } from '../data/content';

export default function KaloneFood() {
  return (
    <div className="space-y-24 pb-20 bg-[#F8F7F0] text-[#252A25]">
      
      {/* Brand Hero */}
      <section className="bg-gradient-to-b from-[#EEF1E8] to-[#F8F7F0] text-[#1B3527] py-16 relative overflow-hidden border-b border-[#1B3527]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5E25]">
              <Building2 className="w-4 h-4" /> Kaloné Food Division
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B3527]">
              Kaloné Food — Purity, Processing & Excellence
            </h1>
            <p className="text-base sm:text-lg text-[#4A554C] leading-relaxed">
              Founded and led by Peace Adaeze Anyaeriuba, Kaloné Food is an independent agricultural value-addition and food processing brand transforming raw harvests into hygienic, export-grade consumer foods.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] px-8 py-3.5 rounded-xl text-sm font-bold shadow-lg transition-all cursor-pointer"
              >
                Explore Products
              </button>
              <Link 
                to="/work-with-peace?pathway=Kalon%C3%A9+Food+Partnerships#enquiry-form" 
                className="bg-white hover:bg-[#EEF1E8] text-[#1B3527] border border-[#1B3527]/20 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all"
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
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[3/2] bg-white">
            <img 
              src={`${import.meta.env.BASE_URL}assets/aistudio/IMG-20260909-WA0019_deaae601.jpg`} 
              alt="Kaloné Foods" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3527]">
              About Kaloné Foods
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#252A25] leading-relaxed text-justify">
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
      <section id="products" className="bg-[#EEF1E8] py-20 border-y border-[#1B3527]/10 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-[#7A5E25] text-xs font-semibold uppercase tracking-widest block">Our Product Portfolio</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3527]">
              Wholesome Agro-Processing & Products
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              Discover our flagship consumer goods crafted with uncompromising quality and nutritional integrity.
            </p>
          </div>

          <div className={`grid gap-8 ${KALONE_PRODUCTS.length === 1 ? 'grid-cols-1 max-w-lg mx-auto' : 'grid-cols-1 md:grid-cols-3'}`}>
            {KALONE_PRODUCTS.map((prod) => (
              <div key={prod.id} className="bg-white rounded-2xl overflow-hidden shadow-xl border border-[#1B3527]/10 flex flex-col group">
                <div className={`relative h-60 overflow-hidden ${prod.imageFit === 'contain' ? 'bg-[#fdf3d7] flex items-center justify-center' : ''}`}>
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${prod.imageFit === 'contain' ? 'object-contain object-center' : 'object-cover'} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#1B3527] text-[#B69A5A] text-xs font-bold px-3 py-1 rounded-full border border-[#B69A5A]/40">
                      {prod.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-[#1B3527]">{prod.name}</h3>
                    <p className="text-xs text-zinc-600 leading-relaxed text-justify">{prod.description}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#7A5E25]">Export & Retail Ready</span>
                    <Link to="/work-with-peace?pathway=Kalon%C3%A9+Food+Partnerships#enquiry-form" className="text-xs font-semibold text-[#1B3527] hover:text-[#7A5E25] flex items-center gap-1 transition-colors">
                      Order / Stock Inquiry <ArrowRight className="w-3.5 h-3.5 text-[#7A5E25]" />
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
        <div className="bg-[#EEF1E8] text-[#1B3527] rounded-3xl p-12 text-center space-y-6 shadow-xl border border-[#1B3527]/12">
          <span className="text-[#7A5E25] text-xs font-semibold uppercase tracking-widest block">Distribution & Collaboration</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3527]">
            Partner With Kaloné Food
          </h2>
          <p className="text-sm sm:text-base text-[#4A554C] max-w-2xl mx-auto leading-relaxed">
            We welcome distributors, supermarket chains, and institutional buyers interested in stocking premium, certified agro-processed foods.
          </p>
          <div className="pt-2">
            <Link 
              to="/work-with-peace?pathway=Kalon%C3%A9+Food+Partnerships#enquiry-form" 
              className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] px-8 py-3.5 rounded-xl text-sm font-bold shadow-lg transition-all inline-flex items-center gap-2"
            >
              Contact Kaloné Food Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
