import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin, Instagram, Facebook, Mail, CheckCircle2, Loader2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function Footer() {
  const { books, subscribeNewsletter } = useContent();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  useEffect(() => {
    if (subscribed || subscribeError) {
      const el = document.getElementById('newsletter-banner');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [subscribed, subscribeError]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || submitting) return;

    setSubmitting(true);
    setSubscribeError('');
    try {
      await subscribeNewsletter(trimmed);
      setSubscribed(true);
      setEmail('');
      fetch('/api/newsletter-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed.toLowerCase() }),
      }).catch(() => {});
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.startsWith('{')) {
        setSubscribeError('Unable to save your subscription right now. Please try again shortly.');
      } else {
        setSubscribeError(msg || 'Please enter a valid email address and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#1B3527] text-[#F8F7F0] pt-16 pb-12 border-t border-[#B69A5A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter Banner */}
        <div id="newsletter-banner" className="bg-[#234131] rounded-2xl p-8 mb-16 border border-[#B69A5A]/30 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-[#B69A5A] text-xs font-semibold uppercase tracking-widest block">
              Join 18,000+ Agricultural & Personal Growth Enthusiasts
            </span>
            <h3 className="font-serif text-2xl font-bold text-white">
              Subscribe to Peace’s Weekly Agribusiness & Purpose Newsletter
            </h3>
            <p className="text-sm text-[#D6DDD6] max-w-xl">
              Receive high-value insights on greenhouse farming, agricultural monetization, and intentional living directly in your inbox.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="bg-[#1B3527] text-[#D6DDD6] px-6 py-3.5 rounded-xl flex items-center gap-3 text-sm font-medium border border-[#B69A5A]">
                <CheckCircle2 className="w-5 h-5 text-[#B69A5A] shrink-0" />
                <span>Thank you for subscribing! Check your email soon.</span>
              </div>
            ) : (
              <div className="space-y-2">
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribeError) setSubscribeError('');
                    }}
                    placeholder="Enter your email address" 
                    required
                    maxLength={254}
                    disabled={submitting}
                    className="bg-[#1B3527] text-white placeholder-[#94A397] px-4 py-3 rounded-xl text-sm border border-white/15 focus:outline-none focus:border-[#B69A5A] min-w-[280px] disabled:opacity-60"
                  />
                  <button 
                    type="submit"
                    disabled={submitting}
                    className="bg-[#B69A5A] hover:bg-[#C7AC6E] disabled:opacity-60 text-[#1B3527] font-bold px-6 py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                      </>
                    ) : (
                      <>
                        Subscribe <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
                {subscribeError && (
                  <p className="text-xs text-red-300 text-center sm:text-left" role="alert">
                    {subscribeError}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 5-Column Navigation Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Peace Adaeze */}
          <div className="space-y-4">
            <div>
              <span className="font-serif text-lg font-bold tracking-tight text-white">
                PEACE ADAEZE
              </span>
            </div>
            <p className="text-xs text-[#C2CBC3] leading-relaxed">
              "Growing more than crops. Building people, businesses & possibilities." Senior Agronomist, Agribusiness Strategist, and Founder.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://www.linkedin.com/in/peace-anyaeriuba" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#234131] flex items-center justify-center text-[#D6DDD6] hover:bg-[#B69A5A] hover:text-[#1B3527] transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/peace_theagribuzinfluencer?jplx=MTBycTJhdmczcmRqYw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#234131] flex items-center justify-center text-[#D6DDD6] hover:bg-[#B69A5A] hover:text-[#1B3527] transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/share/1CnRAsrqAf/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#234131] flex items-center justify-center text-[#D6DDD6] hover:bg-[#B69A5A] hover:text-[#1B3527] transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="mailto:anyaeriubapeace@gmail.com" className="w-8 h-8 rounded-full bg-[#234131] flex items-center justify-center text-[#D6DDD6] hover:bg-[#B69A5A] hover:text-[#1B3527] transition-colors" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Expertise */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#B69A5A] uppercase tracking-wider">
              Expertise
            </h4>
            <ul className="space-y-2 text-xs text-[#C2CBC3]">
              <li><Link to="/expertise#agronomy" className="hover:text-white transition-colors">Agronomy & Consulting</Link></li>
              <li><Link to="/expertise#agribusiness" className="hover:text-white transition-colors">Agribusiness Monetization</Link></li>
              <li><Link to="/expertise#influence" className="hover:text-white transition-colors">Agricultural Influence</Link></li>
            </ul>
          </div>

          {/* Column 3: Businesses & Initiatives */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#B69A5A] uppercase tracking-wider">
              Businesses & Initiatives
            </h4>
            <ul className="space-y-2 text-xs text-[#C2CBC3]">
              <li><Link to="/kalone-food" className="hover:text-white transition-colors font-medium text-white">Kaloné Food CEO</Link></li>
              <li><Link to="/kalone-food#products" className="hover:text-white transition-colors">Kaloné Products</Link></li>
              <li><Link to="/purpose" className="hover:text-white transition-colors font-medium text-white">Purpose & Self-Discovery</Link></li>
              <li><Link to="/bank-of-a-woman" className="hover:text-white transition-colors font-medium text-white">B.A.N.K. of A Woman</Link></li>
              <li><Link to="/bank-of-a-woman#literacy" className="hover:text-white transition-colors">Women Empowerment (1K+)</Link></li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#B69A5A] uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2 text-xs text-[#C2CBC3]">
              <li><Link to="/insights#articles" className="hover:text-white transition-colors">Articles & Blog</Link></li>
              <li><Link to="/insights#books" className="hover:text-white transition-colors">Published Books ({books.length})</Link></li>
              <li><Link to="/insights#media" className="hover:text-white transition-colors">Media Features</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Project Gallery</Link></li>
              <li><Link to="/about#cv" className="hover:text-white transition-colors">Download Executive CV</Link></li>
            </ul>
          </div>

          {/* Column 5: Connect */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#B69A5A] uppercase tracking-wider">
              Connect
            </h4>
            <ul className="space-y-2 text-xs text-[#C2CBC3]">
              <li><Link to="/work-with-peace" className="hover:text-white transition-colors font-semibold text-[#B69A5A]">Work With Peace</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li className="pt-2 text-[11px] text-[#94A397]">
                Nigeria & Global Availability (Virtual & In-Person)
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#94A397] gap-4">
          <p>© {new Date().getFullYear()} Peace Adaeze Anyaeriuba. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="hover:text-[#F8F7F0] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#F8F7F0] transition-colors">Terms of Use</Link>
            <Link to="/contact" className="hover:text-[#F8F7F0] transition-colors">Contact Support</Link>
            <Link to="/admin" className="text-[#B69A5A]/80 hover:text-[#B69A5A] transition-colors">Owner Portal</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
