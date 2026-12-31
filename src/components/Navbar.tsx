import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Download, ArrowRight
} from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const cvUrl = `${import.meta.env.BASE_URL}assets/aistudio/AnyeariubaPeace_ExecutiveCV_121358_0962fb45.pdf`;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#F8F7F0]/95 backdrop-blur-md shadow-md py-4 md:py-3.5 border-b border-[#B69A5A]/20' 
        : 'bg-[#F8F7F0] py-4 border-b border-[#B69A5A]/15'
    }`}>
      <div className="w-full px-4 sm:px-6 xl:px-[20px]">
        <div className="flex items-center justify-between gap-4 xl:gap-6 2xl:gap-10">
          
          {/* Brand Logo */}
          <Link to="/" className="group shrink-0">
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1E201E] block">
                PEACE ADAEZE
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#B69A5A] font-semibold block">
                Agronomist & Strategist
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex flex-1 min-w-0 items-center justify-center gap-0.5 2xl:gap-1.5">
            
            {/* Home */}
            <Link 
              to="/" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/') && location.pathname === '/' 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              Home
            </Link>

            {/* About */}
            <Link 
              to="/about" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/about') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              About
            </Link>

            {/* My Expertise */}
            <Link 
              to="/expertise" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/expertise') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              My Expertise
            </Link>

            {/* Portfolio */}
            <Link 
              to="/portfolio" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/portfolio') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              Portfolio
            </Link>

            {/* Kaloné Food */}
            <Link 
              to="/kalone-food" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/kalone-food') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              Kaloné Food
            </Link>

            {/* Purpose */}
            <Link 
              to="/purpose" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/purpose') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              Purpose
            </Link>

            {/* B.A.N.K. of A Woman */}
            <Link 
              to="/bank-of-a-woman" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/bank-of-a-woman') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              B.A.N.K.
            </Link>

            {/* Insights */}
            <Link 
              to="/insights" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/insights') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              Insights
            </Link>

            {/* Contact */}
            <Link 
              to="/contact" 
              className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                isActive('/contact') 
                  ? 'text-[#1E201E] bg-[#B69A5A]/15 font-semibold' 
                  : 'text-[#252A25] hover:text-[#1E201E] hover:bg-[#B69A5A]/10'
              }`}
            >
              Contact
            </Link>

            {/* Standalone Download Executive CV */}
            <a
              href={cvUrl}
              download="Peace_Adaeze_Anyaeriuba_Executive_CV.pdf"
              className="px-2 2xl:px-2.5 py-2 rounded-lg text-[13px] 2xl:text-sm font-semibold whitespace-nowrap shrink-0 text-[#B69A5A] hover:text-[#1E201E] hover:bg-[#B69A5A]/10 transition-colors inline-flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5 shrink-0" /> Download Executive CV
            </a>

          </nav>

          {/* Right CTA */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Link 
              to="/work-with-peace" 
              className="bg-[#1E201E] text-[#F8F7F0] px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shadow-lg hover:bg-[#1E201E]/90 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 border border-[#B69A5A]/50"
            >
              Work With Peace <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-2">
            <Link 
              to="/work-with-peace" 
              className="bg-[#1E201E] text-[#F8F7F0] px-3 py-1.5 rounded-lg text-xs font-semibold"
            >
              Work With Peace
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-[#1E201E]/10 text-[#1E201E] hover:bg-[#1E201E]/20 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-[#F8F7F0] border-b border-[#1E201E]/20 shadow-2xl max-h-[85vh] overflow-y-auto animate-fadeIn">
          <div className="p-6 space-y-4">
            
            <Link 
              to="/" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Home
            </Link>

            <Link 
              to="/about" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              About
            </Link>

            <Link 
              to="/expertise" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              My Expertise
            </Link>

            <Link 
              to="/portfolio" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Portfolio
            </Link>

            <Link 
              to="/kalone-food" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Kaloné Food
            </Link>

            <Link 
              to="/purpose" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Purpose
            </Link>

            <Link 
              to="/bank-of-a-woman" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              B.A.N.K. of A Woman
            </Link>

            <Link 
              to="/insights" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Insights & Articles
            </Link>

            <Link 
              to="/contact" 
              className="block font-serif text-lg font-bold text-[#1E201E] py-2 border-b border-[#1E201E]/10"
            >
              Contact
            </Link>

            <a
              href={cvUrl}
              download="Peace_Adaeze_Anyaeriuba_Executive_CV.pdf"
              className="flex items-center gap-2 font-serif text-lg font-bold text-[#B69A5A] py-2 border-b border-[#1E201E]/10"
            >
              <Download className="w-4 h-4" /> Download Executive CV
            </a>

            <div className="pt-2">
              <Link 
                to="/work-with-peace" 
                className="w-full bg-[#1E201E] text-[#F8F7F0] py-3 rounded-xl font-bold text-center shadow-lg flex items-center justify-center gap-2 border border-[#B69A5A]"
              >
                Work With Peace <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
