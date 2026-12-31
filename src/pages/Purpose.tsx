import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Clock,
  Video,
  Phone,
  ChevronDown,
  Maximize2,
  X,
  BookOpen,
} from 'lucide-react';

interface ProgrammeModule {
  title: string;
  description: string;
}

interface PurposeProgramme {
  id: string;
  title: string;
  audience: string;
  editionLabel: string;
  startDate: string;
  duration: string;
  format: string;
  overviewParagraphs: string[];
  closingNote: string;
  coreMessage: string;
  flyerSrc: string;
  flyerAlt: string;
  contactPhone: string;
  contactHref: string;
  modules: ProgrammeModule[];
}

const PURPOSE_PROGRAMMES: PurposeProgramme[] = [
  {
    id: 'find-purpose-before-love',
    title: 'Find Purpose Before Love Finds You',
    audience: 'A Three-Week Coaching Programme for Singles',
    editionLabel: 'Recurring Programme',
    startDate: 'Ongoing Cohorts · Next Edition Open for Registration',
    duration: 'Three-Week Coaching Programme',
    format: 'Virtual',
    overviewParagraphs: [
      'Find Purpose Before Love Finds You is a three-week coaching programme designed to equip single men and women with the knowledge, guidance and practical strategies to discover, understand, define and fulfil their purpose before marriage.',
      'The programme addresses common misconceptions about purpose, explores the meaning of true purpose and helps participants overcome the challenges and confusion that often come with identifying their individual calling.',
      'Through guided coaching, participants learn how to navigate multiple talents, skills and interests, understand their identity, and apply practical methods for discovering and pursuing their purpose with clarity, passion and confidence.',
    ],
    closingNote:
      'Beyond helping participants discover what they are meant to do, the programme focuses on equipping them to build, communicate, finance, sustain and positively impact others through their purpose.',
    coreMessage:
      'Don’t wait for marriage to give your life direction. Discover your purpose, build your identity and start living intentionally.',
    flyerSrc: `${import.meta.env.BASE_URL}assets/aistudio/pur_88e602ed.jpeg`,
    flyerAlt: 'Find Purpose Before Love Finds You — Coaching Programme for Singles flyer by Peace Adaeze Anyaeriuba',
    contactPhone: '08140437356',
    contactHref: 'tel:+2348140437356',
    modules: [
      {
        title: 'Understanding purpose',
        description: 'Clarifying misconceptions and defining true purpose.',
      },
      {
        title: 'Overcoming purposelessness',
        description: 'Identifying the challenges and reasons people struggle to discover purpose.',
      },
      {
        title: 'Talent and identity discovery',
        description: 'Managing multiple talents, skills and interests while understanding personal identity.',
      },
      {
        title: 'Purpose identification',
        description: 'Exploring the processes, methods and strategies for discovering true purpose.',
      },
      {
        title: 'Purpose fulfilment',
        description: 'Taking practical steps towards fulfilling purpose with passion and confidence.',
      },
      {
        title: 'Purpose branding',
        description: 'Building a distinct, authentic and impactful identity around your purpose.',
      },
      {
        title: 'Purpose sustainability',
        description: 'Creating systems and structures that support the longevity of your purpose.',
      },
      {
        title: 'Funding and financial strategy',
        description: 'Exploring funding opportunities and strategies for financing your purpose.',
      },
      {
        title: 'Professional presentation',
        description: 'Learning how to package and present your purpose with excellence and professionalism.',
      },
      {
        title: 'Authenticity and personal voice',
        description: 'Developing your unique voice and communicating your purpose authentically.',
      },
      {
        title: 'Mentorship and influence',
        description: 'Learning to guide, inspire and mentor others with similar purpose.',
      },
    ],
  },
];

export default function Purpose() {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
  const [activeFlyer, setActiveFlyer] = useState<PurposeProgramme | null>(null);

  const toggleModules = (id: string) => {
    setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
      <section className="bg-gradient-to-b from-[#18181B] to-[#121212] py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="bg-[#18181B] text-[#D4AF37] text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block border border-[#D4AF37]/30">
              Purpose & Personal Development
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Discover Your Purpose & Live Intentionally
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Much like planting a seed in fertile soil, human potential requires intentional cultivation, patience, resilience, and profound self-discovery.
            </p>
          </div>
        </div>
      </section>

      {/* Discovery & Growth */}
      <section id="discovery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#18181B] text-[#D4AF37] px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30">
            <Sparkles className="w-4 h-4" /> Intentional Living
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Rooted & Resilient: Unlocking Your True Potential
          </h2>
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 aspect-[4/3] bg-[#18181B]">
            <img 
              src={`${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_hps6sqhps6sqhps6__1__2e6e15b5.jpeg`} 
              alt="Peace Adaeze speaking on Purpose & Self-Discovery" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-95"
            />
          </div>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            In a world obsessed with microwave success and instant gratification, true fulfillment demands weathering the hidden root-building seasons. I guide individuals through personal discovery, breaking free from impostor syndrome, and aligning their professional career with their deepest purpose.
          </p>
          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-zinc-300">Core identity and strengths discovery frameworks.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-zinc-300">Overcoming mental barriers and self-limiting beliefs.</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-zinc-300">Intentional goal setting and execution roadmaps.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes, Workshops & Seminars */}
      <section id="programmes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">
              Conferences, Workshops & Cohorts
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Signature Programmes &amp; Seminars
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Recurring coaching cohorts, workshops, and seminars led by Peace Adaeze. Explore the curriculum below and reach out to join the next cohort or bring a session to your community.
            </p>
          </div>

          <div className="space-y-10">
            {PURPOSE_PROGRAMMES.map((programme) => {
              const isExpanded = Boolean(expandedModules[programme.id]);
              const visibleModules = isExpanded ? programme.modules : programme.modules.slice(0, 4);

              return (
                <article
                  key={programme.id}
                  className="bg-[#18181B] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
                    {/* Uncropped Flyer Column */}
                    <div className="lg:col-span-5 p-6 sm:p-8 bg-[#141417] lg:border-r border-b lg:border-b-0 border-white/10">
                      <button
                        type="button"
                        onClick={() => setActiveFlyer(programme)}
                        className="group relative block w-full rounded-2xl overflow-hidden border border-white/15 hover:border-[#D4AF37]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                        aria-label={`View full-size flyer for ${programme.title}`}
                      >
                        <img
                          src={programme.flyerSrc}
                          alt={programme.flyerAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto object-contain bg-[#18181B] transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                        <span className="absolute inset-x-3 bottom-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#121212]/85 backdrop-blur-sm border border-white/15 px-3 py-2 text-xs font-medium text-white opacity-95 group-hover:border-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors">
                          <Maximize2 className="w-3.5 h-3.5" />
                          View Full Flyer
                        </span>
                      </button>
                    </div>

                    {/* Structured Programme Details */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                          <span className="bg-[#D4AF37]/15 text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full border border-[#D4AF37]/30 uppercase tracking-wider">
                            {programme.editionLabel}
                          </span>
                          <span className="text-xs font-medium uppercase tracking-widest text-zinc-400">
                            {programme.audience}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                          {programme.title}
                        </h3>
                        <div className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                          {programme.overviewParagraphs.map((paragraph, idx) => (
                            <p key={`${programme.id}-overview-${idx}`}>{paragraph}</p>
                          ))}
                        </div>
                      </div>

                      {/* Key Programme Facts */}
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-white/10 text-sm">
                        <div className="flex items-start gap-3">
                          <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Schedule</dt>
                            <dd className="text-zinc-200 font-medium">{programme.startDate}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Duration</dt>
                            <dd className="text-zinc-200 font-medium">{programme.duration}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Video className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Mode of Training</dt>
                            <dd className="text-zinc-200 font-medium">{programme.format}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-wider text-zinc-500">Enquiries</dt>
                            <dd>
                              <a
                                href={programme.contactHref}
                                className="text-zinc-200 hover:text-[#D4AF37] font-medium transition-colors"
                              >
                                {programme.contactPhone}
                              </a>
                            </dd>
                          </div>
                        </div>
                      </dl>

                      {/* Expandable What the Programme Covers */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="inline-flex items-center gap-2 text-white font-semibold text-sm">
                            <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                            What the Programme Covers
                            <span className="text-xs font-normal text-zinc-400">
                              ({programme.modules.length} core areas)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleModules(programme.id)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#e4c660] transition-colors cursor-pointer"
                          >
                            {isExpanded ? 'Show Less' : `View All ${programme.modules.length}`}
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3.5">
                          {visibleModules.map((item, index) => (
                            <li
                              key={`${programme.id}-mod-${index + 1}`}
                              className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                            >
                              <span className="shrink-0 w-6 h-6 rounded-md bg-[#121212] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center mt-0.5">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <div>
                                <span className="font-semibold text-white">{item.title}:</span>{' '}
                                <span>{item.description}</span>
                              </div>
                            </li>
                          ))}
                        </ol>

                        {!isExpanded && (
                          <button
                            type="button"
                            onClick={() => toggleModules(programme.id)}
                            className="text-xs text-zinc-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
                          >
                            + {programme.modules.length - 4} more programme topics
                          </button>
                        )}
                      </div>

                      {/* Outcome & Core Message */}
                      <div className="space-y-3 bg-[#141417] border border-white/10 rounded-2xl p-5">
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          {programme.closingNote}
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed border-l-2 border-[#D4AF37] pl-3">
                          <span className="font-semibold text-[#D4AF37]">The message is simple:</span>{' '}
                          {programme.coreMessage}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <Link
                          to={`/work-with-peace?pathway=Training+%26+Masterclasses&programme=${encodeURIComponent(programme.title)}#enquiry-form`}
                          className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-6 py-3 rounded-xl text-sm font-bold transition-colors inline-flex items-center gap-2"
                        >
                          Inquire About Upcoming Editions <ArrowRight className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setActiveFlyer(programme)}
                          className="border border-white/15 hover:border-[#D4AF37]/60 text-zinc-200 hover:text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Maximize2 className="w-4 h-4" />
                          View Flyer
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="text-center text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto">
            More recurring cohorts, conferences, workshops, and seminar editions will be featured here. Interested in joining or hosting a session?{' '}
            <Link to="/work-with-peace" className="text-[#D4AF37] hover:underline font-medium">
              Get in touch
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Mentorship & Booking */}
      <section id="book-session" className="bg-[#18181B] text-white py-20 scroll-mt-28 border-y border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block">Mentorship & Coaching</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Book a Purpose Discovery Session
            </h2>
            <p className="text-sm text-zinc-400">
              Schedule a 1-on-1 mentorship or coaching session with Peace Adaeze to gain clarity on your career, entrepreneurial journey, and personal growth.
            </p>
          </div>
          <div className="pt-2">
            <Link 
              to="/work-with-peace?pathway=Mentorship#enquiry-form" 
              className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] px-8 py-4 rounded-xl text-sm font-bold shadow-xl transition-all inline-flex items-center gap-2"
            >
              Book Coaching Session <ArrowRight className="w-4 h-4" />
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
