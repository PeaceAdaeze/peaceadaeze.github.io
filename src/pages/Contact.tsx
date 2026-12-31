import { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, CheckCircle2, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const INITIAL_FORM = {
  name: '',
  email: '',
  whatsapp: '',
  city: '',
  country: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { submitContactMessage } = useContent();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (submitted || submitError) {
      const el = document.getElementById('contact-notification');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [submitted, submitError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        whatsapp: formData.whatsapp.trim(),
        city: formData.city.trim(),
        country: formData.country.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };
      await submitContactMessage(payload);
      setSubmittedName(payload.name);
      setSubmitted(true);
      setFormData(INITIAL_FORM);
      fetch('/api/contact-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {});
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.startsWith('{')) {
        setSubmitError('Unable to send your message right now. Please try again shortly.');
      } else {
        setSubmitError(msg || 'Please check your details and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-20 pb-20 bg-[#F8F7F0] text-[#252A25]">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#EEF1E8] to-[#F8F7F0] py-16 border-b border-[#1B3527]/10 text-[#1B3527]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5E25] block">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1B3527] tracking-tight">
            Contact Peace Adaeze Office
          </h1>
          <p className="text-base sm:text-lg text-[#4A554C] max-w-2xl mx-auto leading-relaxed">
            Have questions, media inquiries, or general partnership ideas? Reach out to our team.
          </p>
        </div>
      </section>

      {/* Content & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#1B3527] text-white p-8 sm:p-10 rounded-3xl shadow-2xl space-y-6 border border-[#B69A5A]/35">
              <h3 className="font-serif text-2xl font-bold text-[#B69A5A]">Office Information</h3>
              <p className="text-xs text-[#D6DDD6] leading-relaxed">
                Operating globally from Nigeria with virtual and in-person consulting availability across Africa and international markets.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B69A5A] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-[#B69A5A]">Location</strong>
                    <span className="text-xs text-white">Nigeria (Global Availability)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#B69A5A] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-[#B69A5A]">Email Enquiries</strong>
                    <a href="mailto:anyaeriubapeace@gmail.com" className="text-xs text-white hover:text-[#B69A5A] transition-colors">
                      anyaeriubapeace@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#B69A5A] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-[#B69A5A]">Office Hours</strong>
                    <span className="text-xs text-white">Monday — Friday: 9:00 AM — 5:00 PM WAT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div id="contact-notification" className="bg-white text-[#252A25] rounded-3xl p-8 sm:p-12 shadow-2xl border border-[#1B3527]/10">
              {submitted ? (
                <div className="bg-[#F8F7F0] text-[#252A25] p-8 rounded-2xl text-center space-y-4 border border-[#B69A5A]">
                  <CheckCircle2 className="w-12 h-12 text-[#7A5E25] mx-auto" />
                  <h4 className="font-serif text-2xl font-bold text-[#1B3527]">Message Sent Successfully!</h4>
                  <p className="text-sm text-zinc-600">
                    Thank you, {submittedName || 'friend'}. We have received your message and will respond shortly.
                  </p>
                  <button 
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError('');
                    }}
                    className="bg-[#B69A5A] text-[#1B3527] px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#C7AC6E] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {submitError && (
                    <div className="bg-red-50 border border-red-300 text-red-800 text-xs rounded-xl p-3.5 flex items-start gap-2" role="alert">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Your Full Name *</label>
                    <input 
                      type="text"
                      required
                      maxLength={120}
                      disabled={submitting}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Samuel Adebayo"
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Email Address *</label>
                      <input 
                        type="email"
                        required
                        maxLength={254}
                        disabled={submitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. samuel@example.com"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">WhatsApp Contact *</label>
                      <input 
                        type="tel"
                        required
                        maxLength={40}
                        disabled={submitting}
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        placeholder="e.g. +234 800 000 0000"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">City *</label>
                      <input 
                        type="text"
                        required
                        maxLength={100}
                        disabled={submitting}
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Uyo"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Country *</label>
                      <input 
                        type="text"
                        required
                        maxLength={100}
                        disabled={submitting}
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        placeholder="e.g. Nigeria"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Subject *</label>
                    <input 
                      type="text"
                      required
                      maxLength={200}
                      disabled={submitting}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. General enquiry or media feature"
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Message *</label>
                    <textarea 
                      required
                      rows={5}
                      maxLength={5000}
                      disabled={submitting}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#1B3527] hover:bg-[#244634] disabled:opacity-60 text-[#F8F7F0] py-4 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message <ArrowRight className="w-4 h-4" />
                      </>
                    )}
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
