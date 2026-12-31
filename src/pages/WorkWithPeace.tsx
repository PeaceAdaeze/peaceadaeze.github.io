import { useState } from 'react';
import { 
  Sprout, TrendingUp, Award, BookOpen, Users, Building2, 
  Heart, Sparkles, Mail, CheckCircle2, ArrowRight 
} from 'lucide-react';

export default function WorkWithPeace() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    city: '',
    country: '',
    organization: '',
    engagementType: 'Agronomic Consulting',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.email) {
      setSubmitted(true);
    }
  };

  const handleSelectPathway = (title: string) => {
    setFormData({ ...formData, engagementType: title });
    const formElement = document.getElementById('enquiry-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pathways = [
    { title: 'Agronomic Consulting', icon: Sprout, desc: 'Greenhouse setup, hydroponics, drip fertigation, and crop health supervision.' },
    { title: 'Agribusiness Consulting', icon: TrendingUp, desc: 'Farm monetization, financial modeling, unit economics, and value addition.' },
    { title: 'Speaking Engagements', icon: Award, desc: 'Keynote speaking for agricultural summits, conferences, and corporate events.' },
    { title: 'Training & Masterclasses', icon: BookOpen, desc: 'Intensive agripreneurship bootcamps and technical agricultural training.' },
    { title: 'Mentorship', icon: Sparkles, desc: '1-on-1 purpose discovery, career guidance, and agronomist mentorship.' },
    { title: 'Kaloné Food Partnerships', icon: Building2, desc: 'Distribution, retail stocking, and agro-processing business collaborations.' },
    { title: 'B.A.N.K. of A Woman Partnerships', icon: Users, desc: 'Sponsorships, grassroots grants, and financial literacy collaborations.' },
    { title: 'Media & Brand Collaborations', icon: Heart, desc: 'Media interviews, brand ambassadorship, and thought leadership features.' },
    { title: 'General Enquiries', icon: Mail, desc: 'All other professional collaborations and inquiries.' },
  ];

  return (
    <div className="space-y-20 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero */}
      <section className="bg-[#18181B] text-white py-16 text-center relative overflow-hidden border-b border-[#D4AF37]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="bg-[#D4AF37] text-[#121212] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block">
            Professional Engagement Gateway
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">
            Work With Peace Adaeze
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Choose your engagement pathway below or fill out the collaboration form to start a project, book a speaking session, or partner with Kaloné Food.
          </p>
        </div>
      </section>

      {/* Pathways Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <h2 className="font-serif text-3xl font-bold text-white">Select Your Engagement Pathway</h2>
          <p className="text-sm text-zinc-400">Click any option to pre-select it and jump straight to the enquiry form below.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pathways.map((path, idx) => {
            const Icon = path.icon;
            const isSelected = formData.engagementType === path.title;
            return (
              <div 
                key={idx}
                onClick={() => handleSelectPathway(path.title)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected 
                    ? 'bg-[#18181B] text-white border-[#D4AF37] shadow-2xl scale-[1.02]' 
                    : 'bg-[#18181B] text-zinc-300 border-white/10 hover:border-white/30 shadow-xl'
                }`}
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-[#D4AF37] text-[#121212]' : 'bg-white/5 text-[#D4AF37] border border-white/10'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white">{path.title}</h3>
                  <p className={`text-xs ${isSelected ? 'text-zinc-200' : 'text-zinc-400'}`}>{path.desc}</p>
                </div>
                <div className="pt-4 flex items-center justify-between text-xs font-semibold">
                  <span className={isSelected ? 'text-[#D4AF37]' : 'text-zinc-400'}>
                    {isSelected ? '✓ Selected Pathway' : 'Select Pathway'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="bg-[#18181B] text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/15">
          <div className="space-y-3 mb-8 text-center">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Direct Submission</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Enquiry Form: {formData.engagementType}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Provide your details below and our team will get back to you within 24 business hours.
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#121212] text-zinc-200 p-8 rounded-2xl text-center space-y-4 border border-[#D4AF37]">
              <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
              <h4 className="font-serif text-2xl font-bold text-white">Enquiry Received Successfully!</h4>
              <p className="text-sm text-zinc-300 max-w-md mx-auto">
                Thank you, {formData.fullName}. Your request for <strong className="text-white">{formData.engagementType}</strong> has been logged. Peace’s executive office will review it and reach out via {formData.email}.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="bg-[#D4AF37] text-[#121212] px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#C5A059] transition-colors"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Full Name *</label>
                  <input 
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Dr. Amina Bello"
                    className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Email Address *</label>
                  <input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. amina@company.com"
                    className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">WhatsApp Contact *</label>
                  <input 
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="e.g. +234 800 000 0000"
                    className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">City *</label>
                  <input 
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Uyo"
                    className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Country *</label>
                  <input 
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="e.g. Nigeria"
                    className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Organization / Farm Name</label>
                  <input 
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. GreenFields Agro Ltd"
                    className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Selected Pathway</label>
                  <select 
                    value={formData.engagementType}
                    onChange={(e) => setFormData({ ...formData, engagementType: e.target.value })}
                    className="w-full bg-[#121212] text-white px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                  >
                    {pathways.map((p, idx) => (
                      <option key={idx} value={p.title} className="bg-[#18181B] text-white">{p.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Project Details & Objectives *</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, goals, timeline, or event details..."
                  className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] py-4 rounded-xl font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Submit Engagement Request <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

        </div>
      </section>

    </div>
  );
}
