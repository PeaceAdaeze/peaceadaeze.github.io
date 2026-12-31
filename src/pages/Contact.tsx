import { useState } from 'react';
import { Mail, MapPin, Phone, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    city: '',
    country: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="space-y-20 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Contact Peace Adaeze Office
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Have questions, media inquiries, or general partnership ideas? Reach out to our team.
          </p>
        </div>
      </section>

      {/* Content & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#18181B] text-white p-8 sm:p-10 rounded-3xl shadow-2xl space-y-6 border border-white/15">
              <h3 className="font-serif text-2xl font-bold text-[#D4AF37]">Office Information</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Operating globally from Nigeria with virtual and in-person consulting availability across Africa and international markets.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-[#D4AF37]">Location</strong>
                    <span className="text-xs text-white">Nigeria (Global Availability)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-[#D4AF37]">Email Enquiries</strong>
                    <a href="mailto:anyaeriubapeace@gmail.com" className="text-xs text-white hover:text-[#D4AF37] transition-colors">
                      anyaeriubapeace@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-[#D4AF37]">Office Hours</strong>
                    <span className="text-xs text-white">Monday — Friday: 9:00 AM — 5:00 PM WAT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#18181B] text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/15">
              {submitted ? (
                <div className="bg-[#121212] text-zinc-200 p-8 rounded-2xl text-center space-y-4 border border-[#D4AF37]">
                  <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
                  <h4 className="font-serif text-2xl font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-sm text-zinc-300">
                    Thank you, {formData.name}. We have received your message and will respond shortly.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="bg-[#D4AF37] text-[#121212] px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#C5A059] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Your Full Name *</label>
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Samuel Adebayo"
                      className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Email Address *</label>
                      <input 
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. samuel@example.com"
                        className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Subject *</label>
                    <input 
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. General enquiry or media feature"
                      className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">Message *</label>
                    <textarea 
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full bg-[#121212] text-white placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-white/25 focus:outline-none focus:border-[#D4AF37]"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] py-4 rounded-xl font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    Send Message <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
