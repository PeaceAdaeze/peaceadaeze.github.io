import { Link } from 'react-router-dom';
import { Download } from 'lucide-react';
import peaceAboutPortrait from '../assets/images/peace_about_portrait_1798534625460.jpg';

export default function About() {
  const cvUrl = `${import.meta.env.BASE_URL}assets/aistudio/AnyeariubaPeace_ExecutiveCV_121358_0962fb45.pdf`;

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-5 lg:sticky lg:top-28 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/5] bg-[#18181B]">
              <img 
                src={peaceAboutPortrait} 
                alt="Peace Adaeze Anyaeriuba" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-bottom scale-[1.04] origin-bottom"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#18181B] text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-[#D4AF37]/40">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider block mb-1">Core Philosophy</span>
              <p className="font-serif italic text-sm">"Growing more than crops. Building people, businesses & possibilities."</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed text-justify">
              <p>
                I am Peace Adaeze Anyaeriuba, an agronomist, greenhouse production specialist, agribusiness consultant, agricultural monetisation strategist, entrepreneur, speaker and purpose discovery advocate.
              </p>
              <p>
                My work is driven by one central belief: there is value in knowledge, opportunities in every industry, and immense potential in every individual when the right knowledge meets the right strategy and action.
              </p>
              <p>
                Over the years, I have built experience across agricultural production, greenhouse management, farm operations, agribusiness development, business strategy and digital entrepreneurship. I work with farmers, agripreneurs, agricultural businesses and aspiring entrepreneurs to understand the business side of agriculture, identify profitable opportunities, improve operations and build ventures that are commercially viable and sustainable.
              </p>
              <p>
                Beyond agricultural production, I am passionate about changing how people perceive and engage with agriculture. I advocate for a shift from seeing agriculture merely as farming to recognising it as a vast industry with opportunities across production, processing, technology, marketing, logistics, finance, innovation and several other value chains.
              </p>
              <p>
                As the CEO of Kaloné Foods, I am building a food business that connects agricultural value with consumer convenience. I am also involved in initiatives that promote soil health, sustainable agricultural practices, knowledge sharing and the development of the next generation of agricultural leaders.
              </p>
              <p>
                My work, however, extends beyond agriculture.
              </p>
              <p>
                I am deeply passionate about purpose discovery, personal development, women’s empowerment and helping people recognise the value of their abilities. Through B.A.N.K. of a Woman Global Initiative, which I founded, I champion the development of purposeful, influential and financially independent women.
              </p>
              <p>
                One of the ideas central to this mission is helping single women discover and establish purpose before marriage becomes their defining pursuit. I believe that people should build meaningful lives, develop their potential and learn to create value from their gifts, knowledge and experiences.
              </p>
              <p>
                Whether I am consulting for an agricultural business, training farm personnel, mentoring an agricultural student, speaking at an event, developing a business idea or helping someone explore ways to monetise their purpose, my goal remains the same: to help people move from potential to practical results.
              </p>
              <p>
                I believe in combining knowledge with execution, purpose with productivity, and ambition with strategy.
              </p>
              <p>
                My work is about helping people see possibilities, recognise opportunities, create value and build sustainable success.
              </p>
            </div>

            <div id="cv" className="pt-4 flex items-center gap-4 scroll-mt-28">
              <a
                href={cvUrl}
                download="Peace_Adaeze_Anyaeriuba_Executive_CV.pdf"
                className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-6 py-3 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#121212]" /> Download Executive CV
              </a>
            </div>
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
              to="/work-with-peace?pathway=Speaking+Engagements#enquiry-form" 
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
