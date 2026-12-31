import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import UpcomingProgrammeModal from './UpcomingProgrammeModal';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F0] text-[#252A25] font-sans selection:bg-[#B69A5A] selection:text-[#1B3527]">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <UpcomingProgrammeModal />
    </div>
  );
}
