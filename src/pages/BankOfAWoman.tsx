import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ArrowRight,
  Calendar,
  MapPin,
  Ticket,
  UserCheck,
  Mic2,
  Maximize2,
  X,
} from 'lucide-react';
import { BANK_PROGRAMMES } from '../data/content';
import AnimatedCounter from '../components/AnimatedCounter';

interface BankConference {
  id: string;
  title: string;
  organizer: string;
  editionLabel: string;
  theme: string;
  dateAndTime: string;
  venue: string;
  convener: string;
  admission: string;
  summary: string[];
  speakers: string[];
  panelists: string[];
  flyerSrc: string;
  flyerAlt: string;
}

const PAST_CONFERENCES: BankConference[] = [
  {
    id: 'kalon-conference-2024',
    title: 'KALON Conference',
    organizer: 'B.A.N.K. of A Woman (Becoming A Noble Kalon)',
    editionLabel: 'Past Edition · Aug 2024',
    theme: 'Attaining Greatness Through Purpose',
    dateAndTime: '10th Aug. 2024 · 8:00 AM',
    venue: '1000 Capacity, Alvan Ikoku Federal University of Education, Owerri',
    convener: 'Anyaeriuba Peace',
    admission: 'Free for ALVAN students · Tickets for non-ALVAN',
    summary: [
      'On August 10, 2024, B.A.N.K. of A Woman (Becoming A Noble Kalon) convened the KALON Conference inside the 1,000-capacity auditorium of Alvan Ikoku Federal University of Education, Owerri. Centered on the theme "Attaining Greatness Through Purpose," the gathering brought together five dynamic speakers and five insightful panelists for a morning dedicated to awakening clarity, courage, and intentional leadership.',
      'More than an event, it was a defining room designed to challenge students and emerging leaders to move beyond drifting, discover what makes their lives distinct, and step boldly into lasting impact.',
    ],
    speakers: [
      'Joel Omugo',
      'Ruth Ede',
      'Daniel Nwankwo',
      'Miriam Onukwugha',
      'Laurel Olu-Egbor',
    ],
    panelists: [
      'Alozie Evelyn',
      'Olivia Meka',
      'Nzube Daniel',
      'Chinyere Chigozie-Ndukwe',
      'Uncle Pat',
    ],
    flyerSrc: `${import.meta.env.BASE_URL}assets/aistudio/FB_IMG_1798663169854_ed4cbfa2.jpg`,
    flyerAlt: 'KALON Conference flyer — Attaining Greatness Through Purpose, 10th August 2024 at Alvan Ikoku Federal University of Education, Owerri',
  },
];

export default function BankOfAWoman() {
  const [activeFlyer, setActiveFlyer] = useState<BankConference | null>(null);

  useEffect(() => {
    if (!activeFlyer) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveFlyer(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeFlyer]);

  return (
    <div className="space-y-24 pb-20 bg-[#121212] text-zinc-100">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#18181B] via-[#121212] to-[#121212] text-white py-20 relative overflow-hidden border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#121212] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Users className="w-4 h-4" /> Global Social Impact Initiative
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                B.A.N.K. of A Woman — Empowering Females & Youth
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                Founded by Peace Adaeze Anyaeriuba, B.A.N.K. of A Woman has successfully empowered over 1,000+ women and girls through financial literacy, leadership training, and agro-processing cooperative models.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all cursor-pointer"
                >
                  Our Programmes
                </button>
                <Link 
                  to="/work-with-peace" 
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-3.5 rounded-xl text-sm font-semibold transition-all"
                >
                  Partner & Sponsor
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-white p-6 flex items-center justify-center relative group">
                <img 
                  src={`${import.meta.env.BASE_URL}assets/aistudio/IMG-20261210-WA0063_2edae5af.jpg`} 
                  alt="B.A.N.K. of A Woman Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-center">
                  <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider block">Official Initiative Brand & Crest</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="bg-[#18181B] py-12 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-[#121212] p-6 rounded-2xl shadow-2xl border border-white/10 space-y-1">
              <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                <AnimatedCounter value="1,000+" />
              </span>
              <span className="text-xs text-zinc-400 uppercase tracking-wider block">Women & Youth Mentored</span>
            </div>
            <div className="bg-[#121212] p-6 rounded-2xl shadow-2xl border border-white/10 space-y-1">
              <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                <AnimatedCounter value="12+" />
              </span>
              <span className="text-xs text-zinc-400 uppercase tracking-wider block">Agro-Processing Cooperatives</span>
            </div>
            <div className="bg-[#121212] p-6 rounded-2xl shadow-2xl border border-white/10 space-y-1">
              <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                <AnimatedCounter value="N20M+" />
              </span>
              <span className="text-xs text-zinc-400 uppercase tracking-wider block">Cooperative Savings & Grants</span>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Capacity Building</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Our Empowerment Programmes
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Equipping women with financial literacy, STEM in agriculture, and micro-enterprise resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BANK_PROGRAMMES.map((prog, idx) => (
            <div key={idx} className="bg-[#18181B] rounded-2xl p-8 shadow-2xl border border-white/10 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="inline-block bg-[#121212] text-[#D4AF37] text-xs font-bold px-3 py-1 rounded-full border border-[#D4AF37]/30">
                  {prog.reach}
                </div>
                <h3 className="font-serif text-xl font-bold text-white">{prog.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{prog.description}</p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <Link to="/work-with-peace" className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1">
                  Support This Initiative <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Past Conferences */}
      <section id="conferences" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">
              Conference Archive
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Past Conferences & Gatherings
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Moments where vision met community — live gatherings hosted under B.A.N.K. of A Woman to inspire purpose, leadership, and lasting impact.
            </p>
          </div>

          <div className="space-y-10">
            {PAST_CONFERENCES.map((conf) => (
              <article
                key={conf.id}
                className="bg-[#18181B] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
                  {/* Uncropped Flyer Column */}
                  <div className="lg:col-span-5 p-6 sm:p-8 bg-[#141417] lg:border-r border-b lg:border-b-0 border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveFlyer(conf)}
                      className="group relative block w-full rounded-2xl overflow-hidden border border-white/15 hover:border-[#D4AF37]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60 cursor-pointer"
                      aria-label={`View full-size flyer for ${conf.title}`}
                    >
                      <img
                        src={conf.flyerSrc}
                        alt={conf.flyerAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain bg-[#18181B] transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                      <span className="absolute inset-x-3 bottom-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#121212]/85 backdrop-blur-sm border border-white/15 px-3 py-2 text-xs font-medium text-white opacity-95 group-hover:border-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" />
                        View Full Flyer
                      </span>
                    </button>
                  </div>

                  {/* Conference Details & Write-Up */}
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full border border-[#D4AF37]/30 uppercase tracking-wider">
                          {conf.editionLabel}
                        </span>
                        <span className="text-xs font-medium uppercase tracking-widest text-zinc-400">
                          {conf.organizer}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                        {conf.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#D4AF37] tracking-wide">
                        Theme: {conf.theme}
                      </p>
                      <div className="space-y-3 pt-1">
                        {conf.summary.map((paragraph, index) => (
                          <p
                            key={`${conf.id}-summary-${index}`}
                            className="text-sm sm:text-base text-zinc-300 leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Key Event Details */}
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-white/10 text-sm">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Date & Time</dt>
                          <dd className="text-zinc-200 font-medium">{conf.dateAndTime}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <UserCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Convener</dt>
                          <dd className="text-zinc-200 font-medium">{conf.convener}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 sm:col-span-2">
                        <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Venue</dt>
                          <dd className="text-zinc-200 font-medium">{conf.venue}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 sm:col-span-2">
                        <Ticket className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Admission</dt>
                          <dd className="text-zinc-200 font-medium">{conf.admission}</dd>
                        </div>
                      </div>
                    </dl>

                    {/* Speakers & Panelists Lineup */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2.5">
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                          <Mic2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                          Speakers ({conf.speakers.length})
                        </div>
                        <ul className="space-y-1.5">
                          {conf.speakers.map((speaker) => (
                            <li
                              key={`${conf.id}-speaker-${speaker}`}
                              className="text-sm text-zinc-300 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                              {speaker}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2.5">
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                          <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                          Panelists ({conf.panelists.length})
                        </div>
                        <ul className="space-y-1.5">
                          {conf.panelists.map((panelist) => (
                            <li
                              key={`${conf.id}-panelist-${panelist}`}
                              className="text-sm text-zinc-300 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70 shrink-0" />
                              {panelist}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to="/work-with-peace"
                        className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-6 py-3 rounded-xl text-sm font-bold transition-colors inline-flex items-center gap-2"
                      >
                        Partner for Future Editions <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveFlyer(conf)}
                        className="border border-white/15 hover:border-[#D4AF37]/60 text-zinc-200 hover:text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" />
                        View Flyer
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-center text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto">
            More past conferences and editions hosted by B.A.N.K. of A Woman will be added here. Want to sponsor or host the next edition?{' '}
            <Link to="/work-with-peace" className="text-[#D4AF37] hover:underline font-medium">
              Get in touch
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Sponsorship CTA */}
      <section id="partnerships" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="bg-[#18181B] text-white rounded-3xl p-12 text-center space-y-6 shadow-2xl border border-[#D4AF37]/30">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Sponsorship & Collaboration</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Partner With B.A.N.K. of A Woman
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Join hands with us to scale our impact across grassroots communities, fund micro-grants, and train thousands more women.
          </p>
          <div className="pt-2">
            <Link 
              to="/work-with-peace" 
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-3.5 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
            >
              Get Involved Today <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Full-Size Flyer Lightbox Modal */}
      {activeFlyer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFlyer.title} flyer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveFlyer(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-4 text-white">
              <span className="text-sm font-medium truncate">{activeFlyer.title}</span>
              <button
                type="button"
                onClick={() => setActiveFlyer(null)}
                aria-label="Close flyer preview"
                className="shrink-0 w-9 h-9 rounded-full bg-[#18181B] border border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full max-h-[80vh] overflow-auto rounded-2xl border border-white/15 bg-[#18181B]">
              <img
                src={activeFlyer.flyerSrc}
                alt={activeFlyer.flyerAlt}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[80vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
