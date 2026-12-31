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
  BookOpen,
  Phone,
  Maximize2,
  X,
} from 'lucide-react';

interface BankConference {
  id: string;
  title: string;
  organizer: string;
  editionLabel: string;
  theme?: string;
  dateAndTime: string;
  venueLabel?: string;
  venue: string;
  convener: string;
  admission?: string;
  summary: string[];
  speakersLabel?: string;
  speakers?: string[];
  panelists?: string[];
  featuredTopics?: string[];
  contactPhone?: string;
  contactHref?: string;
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
  {
    id: 'her-business-experience-summit-2024',
    title: 'HER Business Experience Summit 1.0',
    organizer: 'B.A.N.K. of A Woman (Becoming A Noble Kalon)',
    editionLabel: 'Past Edition · June 2024',
    dateAndTime: '15th (Sat) – 16th (Sun.) June 2024 · 8PM Daily',
    venueLabel: 'Platform',
    venue: '@B.A.N.K. of A Woman WhatsApp Community',
    convener: 'Miss. Anyaeriuba Peace Adaeze',
    summary: [
      'Hosted across two evening sessions on June 15–16, 2024, HER Business Experience Summit 1.0 brought aspiring and growing women entrepreneurs together inside the B.A.N.K. of A Woman WhatsApp Community.',
      'With three guest speakers sharing hands-on insight, the summit walked participants through the building blocks of launching and managing a sustainable business—from generating and discovering business ideas to finance, record keeping, etiquette, marketing, and content creation.',
    ],
    speakersLabel: 'Guest Speakers',
    speakers: [
      'Miss. Jane Chukwu',
      'Miss. Chisom Anayo',
      'Miss. Sarah Ezekwem',
    ],
    featuredTopics: [
      'Generating Business Ideas',
      'Discovery of Business Ideas',
      'Business Management and Etiquettes',
      'Business Finance and Record Keeping',
      'Business Marketing and Content Creation',
    ],
    flyerSrc: `${import.meta.env.BASE_URL}assets/aistudio/bankofwonam1_afba26bf.jpg`,
    flyerAlt: 'HER Business Experience Summit 1.0 flyer — 15th to 16th June 2024, 8PM daily on @B.A.N.K. of A Woman WhatsApp Community',
  },
  {
    id: 'owerri-female-secondary-school-tour',
    title: 'Owerri Female Secondary School Tour',
    organizer: 'Powered by B.A.N.K. of A Woman',
    editionLabel: 'School Outreach Tour',
    theme: 'A purposeful visit to 14 Secondary Schools in Owerri',
    dateAndTime: '17th Sept. – 20th Oct.',
    venueLabel: 'Location & Reach',
    venue: '14 Secondary Schools in Owerri',
    convener: 'Miss Anyaeriuba Peace A.',
    contactPhone: '08140437356',
    contactHref: 'tel:+2348140437356',
    summary: [
      'A purposeful outreach tour taking empowerment, mentorship, and inspiring conversations directly to young girls across 14 secondary schools in Owerri.',
      'Running from 17th September to 20th October and powered by B.A.N.K. of A Woman, the tour encourages secondary school girls to believe in themselves, recognize their worth, and become intentional about the futures they build.',
    ],
    flyerSrc: `${import.meta.env.BASE_URL}assets/aistudio/schoolvisit1_da65e9c1.jpg`,
    flyerAlt: 'Owerri Female Secondary School Tour flyer — A purposeful visit to 14 Secondary Schools in Owerri, 17th Sept. to 20th Oct., powered by B.A.N.K. of A Woman',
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
                Founded by Peace Adaeze Anyaeriuba, B.A.N.K. of a Woman Global Initiative (Becoming A Noble Kalon) raises purposeful, confident, and value-driven women and young people through leadership development, school outreaches, prayer communities, and purpose-driven gatherings.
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
                  to="/work-with-peace?pathway=B.A.N.K.+of+A+Woman+Partnerships#enquiry-form" 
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

      {/* About the Initiative */}
      <section id="vision" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="bg-[#18181B] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-10">
          {/* Intro */}
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">
              B.A.N.K. – Becoming A Noble Kalon
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              B.A.N.K. of a Woman Global Initiative
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed text-justify">
            <p>
              B.A.N.K. of a Woman Global Initiative is a platform committed to raising purposeful, confident, influential and value-driven women who understand their worth and are intentional about the impact they make.
            </p>
            <p>
              We believe every woman has something valuable to offer, but sometimes all she needs is the right environment, guidance, encouragement and opportunity to become the woman she is capable of being.
            </p>
            <p>
              Through our different programmes and initiatives, we create opportunities for women and young people to discover their potential, develop leadership skills, strengthen their spiritual lives, pursue excellence and become positive influences in their communities.
            </p>
          </div>

          {/* Our Programmes and Initiatives */}
          <div id="programmes" className="space-y-6 pt-8 border-t border-white/10 scroll-mt-28">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Our Programmes and Initiatives
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <li className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#D4AF37]">Kalon Conference</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  A platform for learning, purpose fulfillment, personal development, greatness, empowerment and conversations that inspire women to grow into their potential.
                </p>
              </li>
              <li className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#D4AF37]">Congress of Elect Ladies</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  A gathering and development platform for women in leadership and politics, focused on leadership growth, influence, responsibility and impact.
                </p>
              </li>
              <li className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#D4AF37]">Female Secondary School Tour</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  An outreach initiative that takes empowerment, mentorship and inspiring conversations to girls in secondary schools, encouraging them to believe in themselves and become intentional about their future.
                </p>
              </li>
              <li className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-2">
                <h4 className="font-serif text-lg font-bold text-[#D4AF37]">Warrior Priestesses Network</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  A prayer-focused community where women come together to pray, grow spiritually and strengthen their relationship with God.
                </p>
              </li>
              <li className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-2 md:col-span-2">
                <h4 className="font-serif text-lg font-bold text-[#D4AF37]">Saving Stars Summit</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  A platform created for students who struggle academically, particularly those who often find themselves at the bottom of their class. It encourages them to see beyond their current academic performance, recognise their abilities, rebuild their confidence and discover that their present position does not determine their future.
                </p>
              </li>
            </ul>
          </div>

          {/* Our Impact */}
          <div className="space-y-4 pt-8 border-t border-white/10">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Our Impact
            </h3>
            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed text-justify">
              <p>
                Through these initiatives, B.A.N.K. is creating spaces where women and young people are encouraged to think differently about themselves and what they can become.
              </p>
              <p>
                We are helping women find their voices, embrace leadership, strengthen their faith and become more intentional about their lives. We are also reaching young girls and students who may not always receive the encouragement or support they need to recognise their potential.
              </p>
              <p>
                At B.A.N.K., we believe that a woman’s background, present circumstances or current limitations should not define the height she can reach.
              </p>
            </div>
            <blockquote className="mt-4 border-l-4 border-[#D4AF37] bg-[#121212] rounded-r-2xl px-6 py-4 text-sm sm:text-base font-medium text-white italic leading-relaxed">
              We are not just inspiring women; we are creating platforms that help them grow, lead, serve and become a force for positive change.
            </blockquote>
          </div>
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
                      {conf.theme && (
                        <p className="text-sm font-semibold text-[#D4AF37] tracking-wide">
                          Theme: {conf.theme}
                        </p>
                      )}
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
                          <dt className="text-[11px] uppercase tracking-wider text-zinc-500">
                            {conf.venueLabel ?? 'Venue'}
                          </dt>
                          <dd className="text-zinc-200 font-medium">{conf.venue}</dd>
                        </div>
                      </div>
                      {conf.admission && (
                        <div className="flex items-start gap-3 sm:col-span-2">
                          <Ticket className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Admission</dt>
                            <dd className="text-zinc-200 font-medium">{conf.admission}</dd>
                          </div>
                        </div>
                      )}
                      {conf.contactPhone && (
                        <div className="flex items-start gap-3 sm:col-span-2">
                          <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Sponsorship & Enquiries</dt>
                            <dd>
                              <a
                                href={conf.contactHref}
                                className="text-zinc-200 hover:text-[#D4AF37] font-medium transition-colors"
                              >
                                {conf.contactPhone}
                              </a>
                            </dd>
                          </div>
                        </div>
                      )}
                    </dl>

                    {/* Speakers, Panelists & Featured Topics */}
                    {((conf.speakers && conf.speakers.length > 0) ||
                      (conf.panelists && conf.panelists.length > 0) ||
                      (conf.featuredTopics && conf.featuredTopics.length > 0)) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {conf.speakers && conf.speakers.length > 0 && (
                          <div className="space-y-2.5">
                            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                              <Mic2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                              {conf.speakersLabel ?? 'Speakers'} ({conf.speakers.length})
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
                        )}
                        {conf.panelists && conf.panelists.length > 0 && (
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
                        )}
                        {conf.featuredTopics && conf.featuredTopics.length > 0 && (
                          <div className="space-y-2.5">
                            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                              Featured Topics ({conf.featuredTopics.length})
                            </div>
                            <ul className="space-y-1.5">
                              {conf.featuredTopics.map((topic) => (
                                <li
                                  key={`${conf.id}-topic-${topic}`}
                                  className="text-sm text-zinc-300 flex items-center gap-2"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70 shrink-0" />
                                  {topic}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/work-with-peace?pathway=B.A.N.K.+of+A+Woman+Partnerships&programme=${encodeURIComponent(conf.title)}#enquiry-form`}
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
