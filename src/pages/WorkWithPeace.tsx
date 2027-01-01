import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { 
  Sprout, TrendingUp, Award, BookOpen, Users, Building2, 
  Heart, Sparkles, Mail, CheckCircle2, ArrowRight, Loader2, AlertCircle
} from 'lucide-react';
import { useContent } from '../context/ContentContext';

const PATHWAYS = [
  { title: 'Agronomic Consulting', icon: Sprout, desc: 'Practical guidance on greenhouse setup, hydroponics, crop nutrition, fertigation, and yield optimization.' },
  { title: 'Agribusiness Consulting', icon: TrendingUp, desc: 'Strategic support for farm profitability, unit economics, value addition, and market access.' },
  { title: 'Speaking Engagements', icon: Award, desc: 'Keynotes, panels, and sessions for conferences, summits, campuses, and leadership gatherings.' },
  { title: 'Training & Masterclasses', icon: BookOpen, desc: 'Structured cohorts, workshops, and masterclasses across agriculture, agribusiness, and purpose discovery.' },
  { title: 'Mentorship', icon: Sparkles, desc: '1-on-1 coaching and guidance on purpose clarity, career direction, personal growth, and agronomy.' },
  { title: 'Kaloné Food Partnerships', icon: Building2, desc: 'Retail stocking, wholesale distribution, bulk supply, and food value-addition collaborations.' },
  { title: 'B.A.N.K. of A Woman Partnerships', icon: Users, desc: 'Sponsorships and collaborations for conferences, school outreaches, leadership, and youth & women empowerment.' },
  { title: 'Media & Brand Collaborations', icon: Heart, desc: 'Interviews, podcasts, press features, campaigns, and mission-aligned brand partnerships.' },
  { title: 'General Enquiries', icon: Mail, desc: 'Questions, referrals, and any other professional collaborations or requests.' },
];

export default function WorkWithPeace() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const requestedPathway = searchParams.get('pathway');
  const requestedProgramme = searchParams.get('programme') || '';
  const initialPathway =
    requestedPathway && PATHWAYS.some((p) => p.title === requestedPathway)
      ? requestedPathway
      : 'Agronomic Consulting';

  const { submitEngagementRequest } = useContent();

  const createEmptyForm = (pathway: string, programme = '') => ({
    fullName: '',
    email: '',
    whatsapp: '',
    city: '',
    country: '',
    organization: '',
    engagementType: pathway,
    message: '',
    eventName: '',
    eventDate: '',
    eventFormat: 'In-Person',
    speakingRole: 'Keynote Speaker',
    eventVenue: '',
    audienceProfile: '',
    sessionTopic: '',
    speakingGoals: '',
    farmStage: 'Planning / New Setup',
    productionSystem: 'Greenhouse (Protected Agriculture)',
    primaryCrops: '',
    farmSize: '',
    agronomicNeeds: '',
    businessStage: 'Early-Stage (0–2 Years)',
    advisoryFocus: 'Farm Monetization & Strategy',
    coreProducts: '',
    advisoryTimeline: '',
    businessObjectives: '',
    kalonePartnershipType: 'Distribution / Wholesale',
    kaloneProducts: '',
    kaloneVolume: '',
    kaloneMarket: '',
    kaloneProposal: '',
    mentorshipFocus: 'Purpose Discovery & Clarity',
    mentorshipFormat: '1-on-1 Virtual Session',
    mentorshipSchedule: '',
    mentorshipGoals: '',
    trainingProgramme:
      pathway === 'Training & Masterclasses' ? programme : '',
    trainingParticipation: 'Individual Attendee / Future Cohort Waitlist',
    trainingFormat: 'Virtual',
    trainingTimeline: '',
    trainingDetails: '',
    bankPartnershipType: 'Event / Edition Sponsorship',
    bankProgramme:
      pathway === 'B.A.N.K. of A Woman Partnerships' ? programme : '',
    bankSupportType: 'Financial Sponsorship',
    bankTimeline: '',
    bankProposal: '',
    mediaCollabType: 'Media Interview / Broadcast Feature',
    mediaOutlet: '',
    mediaChannels: '',
    mediaTimeline: '',
    mediaDetails: '',
  });

  const [formData, setFormData] = useState(() => createEmptyForm(initialPathway, requestedProgramme));
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<{
    fullName: string;
    email: string;
    engagementType: string;
  } | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isSpeaking = formData.engagementType === 'Speaking Engagements';
  const isAgronomic = formData.engagementType === 'Agronomic Consulting';
  const isAgribusiness = formData.engagementType === 'Agribusiness Consulting';
  const isKalonePartnership = formData.engagementType === 'Kaloné Food Partnerships';
  const isMentorship = formData.engagementType === 'Mentorship';
  const isTraining = formData.engagementType === 'Training & Masterclasses';
  const isBankPartnership = formData.engagementType === 'B.A.N.K. of A Woman Partnerships';
  const isMediaCollab = formData.engagementType === 'Media & Brand Collaborations';

  useEffect(() => {
    if (submitted || submitError) {
      const formElement = document.getElementById('enquiry-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [submitted, submitError]);

  useEffect(() => {
    const updates: Partial<typeof formData> = {};
    if (requestedPathway && PATHWAYS.some((p) => p.title === requestedPathway)) {
      updates.engagementType = requestedPathway;
    }
    if (requestedProgramme) {
      if (requestedPathway === 'Training & Masterclasses') {
        updates.trainingProgramme = requestedProgramme;
      } else if (requestedPathway === 'B.A.N.K. of A Woman Partnerships') {
        updates.bankProgramme = requestedProgramme;
      }
    }
    if (Object.keys(updates).length > 0) {
      setFormData((prev) => ({ ...prev, ...updates }));
    }
    if (location.hash === '#enquiry-form' || requestedPathway) {
      const frame = requestAnimationFrame(() => {
        const formElement = document.getElementById('enquiry-form');
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [requestedPathway, requestedProgramme, location.hash]);

  const buildEngagementDetails = (): string => {
    const lines: string[] = [];
    const pushLine = (label: string, val: string) => {
      const trimmed = val.trim();
      if (trimmed) {
        lines.push(`${label}: ${trimmed}`);
      }
    };

    if (isSpeaking) {
      pushLine('Event Name & Theme', formData.eventName);
      pushLine('Event Date & Time', formData.eventDate);
      pushLine('Event Format', formData.eventFormat);
      pushLine('Speaking Role', formData.speakingRole);
      pushLine('Venue / Platform & Location', formData.eventVenue);
      pushLine('Expected Audience Profile & Size', formData.audienceProfile);
      pushLine('Proposed Topic & Session Duration', formData.sessionTopic);
      pushLine('Key Takeaways, Objectives & Logistics', formData.speakingGoals);
    } else if (isAgronomic) {
      pushLine('Farm / Project Stage', formData.farmStage);
      pushLine('Production System', formData.productionSystem);
      pushLine('Primary Crops of Focus', formData.primaryCrops);
      pushLine('Farm Size / Greenhouse Dimensions', formData.farmSize);
      pushLine('Challenges, Technical Support Needed & Timeline', formData.agronomicNeeds);
    } else if (isAgribusiness) {
      pushLine('Business Stage', formData.businessStage);
      pushLine('Primary Focus Area', formData.advisoryFocus);
      pushLine('Core Products / Value Chain', formData.coreProducts);
      pushLine('Preferred Format & Timeline', formData.advisoryTimeline);
      pushLine('Current Bottlenecks, Revenue Goals & Objectives', formData.businessObjectives);
    } else if (isKalonePartnership) {
      pushLine('Partnership Type', formData.kalonePartnershipType);
      pushLine('Product(s) of Interest', formData.kaloneProducts);
      pushLine('Estimated Order Volume / Frequency', formData.kaloneVolume);
      pushLine('Delivery Location / Target Market', formData.kaloneMarket);
      pushLine('Partnership Proposal, Logistics & Timeline', formData.kaloneProposal);
    } else if (isMentorship) {
      pushLine('Coaching / Mentorship Focus', formData.mentorshipFocus);
      pushLine('Preferred Session Format', formData.mentorshipFormat);
      pushLine('Preferred Days / Availability', formData.mentorshipSchedule);
      pushLine('Current Stage, Challenges & Coaching Goals', formData.mentorshipGoals);
    } else if (isTraining) {
      pushLine('Programme / Edition of Interest', formData.trainingProgramme);
      pushLine('Enquiry Type', formData.trainingParticipation);
      pushLine('Preferred Format', formData.trainingFormat);
      pushLine('Expected Group Size / Target Timeline', formData.trainingTimeline);
      pushLine('Questions, Learning Goals & Cohort Details', formData.trainingDetails);
    } else if (isBankPartnership) {
      pushLine('Partnership / Sponsorship Type', formData.bankPartnershipType);
      pushLine('Initiative / Edition of Interest', formData.bankProgramme);
      pushLine('Contribution / Support Type', formData.bankSupportType);
      pushLine('Target Timeline / Upcoming Edition', formData.bankTimeline);
      pushLine('Partnership Proposal, Impact Goals & Details', formData.bankProposal);
    } else if (isMediaCollab) {
      pushLine('Collaboration Type', formData.mediaCollabType);
      pushLine('Publication, Platform or Brand Name', formData.mediaOutlet);
      pushLine('Target Audience / Distribution Channels', formData.mediaChannels);
      pushLine('Proposed Publish Date / Campaign Timeline', formData.mediaTimeline);
      pushLine('Topic / Campaign Brief, Deliverables & Terms', formData.mediaDetails);
    } else {
      pushLine('Project Details & Objectives', formData.message);
    }

    return lines.join('\n').slice(0, 8000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const details = buildEngagementDetails();
      const payload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        whatsapp: formData.whatsapp.trim(),
        city: formData.city.trim(),
        country: formData.country.trim(),
        organization: formData.organization.trim(),
        engagementType: formData.engagementType,
        details,
      };
      await submitEngagementRequest(payload);
      setSubmittedSummary({
        fullName: payload.fullName,
        email: payload.email,
        engagementType: payload.engagementType,
      });
      setSubmitted(true);
      setFormData(createEmptyForm(payload.engagementType));
      fetch('/api/enquiry-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {});
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.startsWith('{')) {
        setSubmitError('Unable to submit your engagement request right now. Please try again shortly.');
      } else {
        setSubmitError(msg || 'Please review your engagement details and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelectPathway = (title: string) => {
    setFormData((prev) => ({ ...prev, engagementType: title }));
    const formElement = document.getElementById('enquiry-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const pathways = PATHWAYS;

  return (
    <div className="space-y-20 pb-20 bg-[#F8F7F0] text-[#252A25]">
      
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#EEF1E8] to-[#F8F7F0] text-[#1B3527] py-16 text-center relative overflow-hidden border-b border-[#1B3527]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5E25] block">
            Professional Engagement Gateway
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#1B3527]">
            Work With Peace Adaeze
          </h1>
          <p className="text-base sm:text-lg text-[#4A554C] max-w-2xl mx-auto leading-relaxed">
            Choose your engagement pathway below or fill out the collaboration form to start a project, book a speaking session, or partner with Kaloné Food.
          </p>
        </div>
      </section>

      {/* Pathways Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <h2 className="font-serif text-3xl font-bold text-[#1B3527]">Select Your Engagement Pathway</h2>
          <p className="text-sm text-zinc-600">Click any option to pre-select it and jump straight to the enquiry form below.</p>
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
                    ? 'bg-[#1B3527] text-[#F8F7F0] border-[#B69A5A] shadow-2xl scale-[1.02]' 
                    : 'bg-white text-[#252A25] border-[#1B3527]/10 hover:border-[#B69A5A]/60 shadow-xl'
                }`}
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-[#B69A5A] text-[#1B3527]' : 'bg-[#EEF1E8] text-[#7A5E25] border border-[#1B3527]/10'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className={`font-serif text-lg font-bold ${isSelected ? 'text-[#F8F7F0]' : 'text-[#1B3527]'}`}>{path.title}</h3>
                  <p className={`text-xs text-justify ${isSelected ? 'text-[#D6DDD6]' : 'text-zinc-600'}`}>{path.desc}</p>
                </div>
                <div className="pt-4 flex items-center justify-between text-xs font-semibold">
                  <span className={isSelected ? 'text-[#B69A5A]' : 'text-zinc-600'}>
                    {isSelected ? '✓ Selected Pathway' : 'Select Pathway'}
                  </span>
                  <ArrowRight className={`w-4 h-4 ${isSelected ? 'text-[#B69A5A]' : 'text-[#7A5E25]'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="bg-white text-[#252A25] rounded-3xl p-8 sm:p-12 shadow-2xl border border-[#1B3527]/10">
          <div className="space-y-3 mb-8 text-center">
            <span className="text-[#7A5E25] text-xs font-semibold uppercase tracking-widest block">Direct Submission</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B3527]">
              Enquiry Form: {formData.engagementType}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600">
              Provide your details below and our team will get back to you within 24 business hours.
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#F8F7F0] text-[#252A25] p-8 rounded-2xl text-center space-y-4 border border-[#B69A5A]">
              <CheckCircle2 className="w-12 h-12 text-[#7A5E25] mx-auto" />
              <h4 className="font-serif text-2xl font-bold text-[#1B3527]">Enquiry Received Successfully!</h4>
              <p className="text-sm text-zinc-600 max-w-md mx-auto">
                Thank you, {submittedSummary?.fullName || 'friend'}. Your request for{' '}
                <strong className="text-[#1B3527]">{submittedSummary?.engagementType || formData.engagementType}</strong>{' '}
                has been logged. Peace’s executive office will review it and reach out via{' '}
                {submittedSummary?.email || 'your email'}.
              </p>
              <button 
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setSubmitError('');
                }}
                className="bg-[#B69A5A] text-[#1B3527] px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#C7AC6E] transition-colors cursor-pointer"
              >
                Submit Another Enquiry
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Full Name *</label>
                  <input 
                    type="text"
                    required
                    maxLength={120}
                    disabled={submitting}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Dr. Amina Bello"
                    className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Email Address *</label>
                  <input 
                    type="email"
                    required
                    maxLength={254}
                    disabled={submitting}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. amina@company.com"
                    className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Organization / Farm Name</label>
                  <input 
                    type="text"
                    maxLength={150}
                    disabled={submitting}
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. GreenFields Agro Ltd"
                    className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25] disabled:opacity-60"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Selected Pathway</label>
                  <select 
                    value={formData.engagementType}
                    onChange={(e) => setFormData({ ...formData, engagementType: e.target.value })}
                    className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                  >
                    {pathways.map((p, idx) => (
                      <option key={idx} value={p.title} className="bg-white text-[#1B3527]">{p.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {isSpeaking ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      Speaking Engagement Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Share a few details about your event so Peace’s team can confirm availability and tailor her session.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Event Name &amp; Theme *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.eventName}
                        onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                        placeholder="e.g. AgriNext Summit — Scaling Smart Farming"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Event Date &amp; Time *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.eventDate}
                        onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                        placeholder="e.g. 14th Aug 2027, 10:00 AM WAT"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Event Format *
                      </label>
                      <select
                        value={formData.eventFormat}
                        onChange={(e) => setFormData({ ...formData, eventFormat: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="In-Person" className="bg-white text-[#1B3527]">In-Person</option>
                        <option value="Virtual" className="bg-white text-[#1B3527]">Virtual</option>
                        <option value="Hybrid" className="bg-white text-[#1B3527]">Hybrid</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Speaking Role *
                      </label>
                      <select
                        value={formData.speakingRole}
                        onChange={(e) => setFormData({ ...formData, speakingRole: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Keynote Speaker" className="bg-white text-[#1B3527]">Keynote Speaker</option>
                        <option value="Panelist" className="bg-white text-[#1B3527]">Panelist</option>
                        <option value="Workshop / Masterclass Facilitator" className="bg-white text-[#1B3527]">Workshop / Masterclass Facilitator</option>
                        <option value="Guest Lecturer" className="bg-white text-[#1B3527]">Guest Lecturer</option>
                        <option value="Fireside Chat / Moderator" className="bg-white text-[#1B3527]">Fireside Chat / Moderator</option>
                        <option value="Other" className="bg-white text-[#1B3527]">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Venue / Platform &amp; Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.eventVenue}
                        onChange={(e) => setFormData({ ...formData, eventVenue: e.target.value })}
                        placeholder="e.g. Conference Hall, Owerri / Zoom"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Expected Audience Profile &amp; Size *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.audienceProfile}
                        onChange={(e) => setFormData({ ...formData, audienceProfile: e.target.value })}
                        placeholder="e.g. 300 agripreneurs, students & founders"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Proposed Topic &amp; Session Duration
                    </label>
                    <input
                      type="text"
                      value={formData.sessionTopic}
                      onChange={(e) => setFormData({ ...formData, sessionTopic: e.target.value })}
                      placeholder="e.g. Building Profitable Greenhouse Systems (45 mins + 15 min Q&A)"
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Key Takeaways, Event Objectives &amp; Logistics *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.speakingGoals}
                      onChange={(e) => setFormData({ ...formData, speakingGoals: e.target.value })}
                      placeholder="What specific insights or transformation should the audience leave with? Please also note any travel, accommodation, honorarium, or media coverage details..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : isAgronomic ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      Agronomic &amp; Farm Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Help us understand your farm setup, crops, and technical needs before we review your request.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Farm / Project Stage *
                      </label>
                      <select
                        value={formData.farmStage}
                        onChange={(e) => setFormData({ ...formData, farmStage: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Planning / New Setup" className="bg-white text-[#1B3527]">Planning / New Setup</option>
                        <option value="Active Production — Troubleshooting" className="bg-white text-[#1B3527]">Active Production — Troubleshooting</option>
                        <option value="Expansion / Scaling Up" className="bg-white text-[#1B3527]">Expansion / Scaling Up</option>
                        <option value="Nursery / Seedling Production" className="bg-white text-[#1B3527]">Nursery / Seedling Production</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Production System *
                      </label>
                      <select
                        value={formData.productionSystem}
                        onChange={(e) => setFormData({ ...formData, productionSystem: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Greenhouse (Protected Agriculture)" className="bg-white text-[#1B3527]">Greenhouse (Protected Agriculture)</option>
                        <option value="Hydroponics / Soilless" className="bg-white text-[#1B3527]">Hydroponics / Soilless</option>
                        <option value="Open-Field" className="bg-white text-[#1B3527]">Open-Field</option>
                        <option value="Hybrid (Greenhouse + Open-Field)" className="bg-white text-[#1B3527]">Hybrid (Greenhouse + Open-Field)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Primary Crops of Focus *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.primaryCrops}
                        onChange={(e) => setFormData({ ...formData, primaryCrops: e.target.value })}
                        placeholder="e.g. Bell Peppers, Tomatoes, Habanero Peppers"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Farm Size / Greenhouse Dimensions *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.farmSize}
                        onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                        placeholder="e.g. 2 greenhouses (10m x 30m) or 5 hectares"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Challenges, Technical Support Needed &amp; Timeline *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.agronomicNeeds}
                      onChange={(e) => setFormData({ ...formData, agronomicNeeds: e.target.value })}
                      placeholder="Describe current crop challenges (pests, diseases, yield gaps, irrigation/fertigation), whether you need virtual guidance or an on-site visit, and your target timeline..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : isAgribusiness ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      Business Advisory Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Tell us about your agribusiness stage, value chain, and the commercial outcomes you are targeting.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Business Stage *
                      </label>
                      <select
                        value={formData.businessStage}
                        onChange={(e) => setFormData({ ...formData, businessStage: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Idea / Pre-Launch" className="bg-white text-[#1B3527]">Idea / Pre-Launch</option>
                        <option value="Early-Stage (0–2 Years)" className="bg-white text-[#1B3527]">Early-Stage (0–2 Years)</option>
                        <option value="Established & Scaling" className="bg-white text-[#1B3527]">Established &amp; Scaling</option>
                        <option value="Restructuring / Turnaround" className="bg-white text-[#1B3527]">Restructuring / Turnaround</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Primary Focus Area *
                      </label>
                      <select
                        value={formData.advisoryFocus}
                        onChange={(e) => setFormData({ ...formData, advisoryFocus: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Farm Monetization & Strategy" className="bg-white text-[#1B3527]">Farm Monetization &amp; Strategy</option>
                        <option value="Financial Modeling & Unit Economics" className="bg-white text-[#1B3527]">Financial Modeling &amp; Unit Economics</option>
                        <option value="Value Addition & Agro-Processing" className="bg-white text-[#1B3527]">Value Addition &amp; Agro-Processing</option>
                        <option value="Market Access & Off-Take Partnerships" className="bg-white text-[#1B3527]">Market Access &amp; Off-Take Partnerships</option>
                        <option value="Business Plan / Investor Readiness" className="bg-white text-[#1B3527]">Business Plan / Investor Readiness</option>
                        <option value="Full Business Advisory" className="bg-white text-[#1B3527]">Full Business Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Core Products / Value Chain *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.coreProducts}
                        onChange={(e) => setFormData({ ...formData, coreProducts: e.target.value })}
                        placeholder="e.g. Fresh Greenhouse Vegetables, Agro-Processed Foods"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Preferred Format &amp; Timeline
                      </label>
                      <input
                        type="text"
                        value={formData.advisoryTimeline}
                        onChange={(e) => setFormData({ ...formData, advisoryTimeline: e.target.value })}
                        placeholder="e.g. Next 30–60 days · Virtual & On-Site"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Current Bottlenecks, Revenue Goals &amp; Objectives *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.businessObjectives}
                      onChange={(e) => setFormData({ ...formData, businessObjectives: e.target.value })}
                      placeholder="Outline your key operational or sales bottlenecks, post-harvest loss concerns, current market channels, and the results you want from this advisory..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : isKalonePartnership ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      Kaloné Food Partnership Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Share your distribution, retail, supply, or collaboration details so the Kaloné Food team can follow up with tailored terms.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Partnership Type *
                      </label>
                      <select
                        value={formData.kalonePartnershipType}
                        onChange={(e) => setFormData({ ...formData, kalonePartnershipType: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Distribution / Wholesale" className="bg-white text-[#1B3527]">Distribution / Wholesale</option>
                        <option value="Supermarket / Retail Stocking" className="bg-white text-[#1B3527]">Supermarket / Retail Stocking</option>
                        <option value="Institutional / Bulk Supply" className="bg-white text-[#1B3527]">Institutional / Bulk Supply</option>
                        <option value="Export Partnership" className="bg-white text-[#1B3527]">Export Partnership</option>
                        <option value="Agro-Processing Collaboration" className="bg-white text-[#1B3527]">Agro-Processing Collaboration</option>
                        <option value="Co-Branding / Private Label" className="bg-white text-[#1B3527]">Co-Branding / Private Label</option>
                        <option value="Other" className="bg-white text-[#1B3527]">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Product(s) of Interest *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.kaloneProducts}
                        onChange={(e) => setFormData({ ...formData, kaloneProducts: e.target.value })}
                        placeholder="e.g. Kaloné Pap Powder, Custom Agro-Processed Foods"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Estimated Order Volume / Frequency
                      </label>
                      <input
                        type="text"
                        value={formData.kaloneVolume}
                        onChange={(e) => setFormData({ ...formData, kaloneVolume: e.target.value })}
                        placeholder="e.g. 500 packs/month or trial order"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Delivery Location / Target Market *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.kaloneMarket}
                        onChange={(e) => setFormData({ ...formData, kaloneMarket: e.target.value })}
                        placeholder="e.g. Abia, Imo, Nationwide, or Diaspora Export"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Partnership Proposal, Logistics &amp; Timeline *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.kaloneProposal}
                      onChange={(e) => setFormData({ ...formData, kaloneProposal: e.target.value })}
                      placeholder="Describe your retail/distribution channels, packaging or labeling requirements, logistics expectations, and desired start timeline..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : isMentorship ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      Mentorship &amp; Coaching Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Share what area you want clarity on so Peace can prepare a focused, high-impact session for you.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Coaching / Mentorship Focus *
                      </label>
                      <select
                        value={formData.mentorshipFocus}
                        onChange={(e) => setFormData({ ...formData, mentorshipFocus: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Purpose Discovery & Clarity" className="bg-white text-[#1B3527]">Purpose Discovery &amp; Clarity</option>
                        <option value="Career Direction & Growth" className="bg-white text-[#1B3527]">Career Direction &amp; Growth</option>
                        <option value="Agronomy / Agribusiness Mentorship" className="bg-white text-[#1B3527]">Agronomy / Agribusiness Mentorship</option>
                        <option value="Entrepreneurship & Leadership" className="bg-white text-[#1B3527]">Entrepreneurship &amp; Leadership</option>
                        <option value="Personal Development" className="bg-white text-[#1B3527]">Personal Development</option>
                        <option value="Other" className="bg-white text-[#1B3527]">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Preferred Session Format *
                      </label>
                      <select
                        value={formData.mentorshipFormat}
                        onChange={(e) => setFormData({ ...formData, mentorshipFormat: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="1-on-1 Virtual Session" className="bg-white text-[#1B3527]">1-on-1 Virtual Session</option>
                        <option value="1-on-1 In-Person Session" className="bg-white text-[#1B3527]">1-on-1 In-Person Session</option>
                        <option value="Multi-Week Coaching Track" className="bg-white text-[#1B3527]">Multi-Week Coaching Track</option>
                        <option value="Group / Cohort Mentorship" className="bg-white text-[#1B3527]">Group / Cohort Mentorship</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Preferred Days / Availability
                    </label>
                    <input
                      type="text"
                      value={formData.mentorshipSchedule}
                      onChange={(e) => setFormData({ ...formData, mentorshipSchedule: e.target.value })}
                      placeholder="e.g. Weekday evenings (WAT) or Saturday mornings"
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Current Stage, Challenges &amp; Coaching Goals *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.mentorshipGoals}
                      onChange={(e) => setFormData({ ...formData, mentorshipGoals: e.target.value })}
                      placeholder="Tell us where you are currently, the challenges or questions you are navigating, and the specific clarity or outcome you hope to achieve..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : isTraining ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      Programme &amp; Training Edition Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Let us know which edition or training you are interested in so our team can share upcoming dates or help host a cohort for your group.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Programme / Edition of Interest *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.trainingProgramme}
                        onChange={(e) => setFormData({ ...formData, trainingProgramme: e.target.value })}
                        placeholder="e.g. Find Purpose Before Love Finds You"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Enquiry Type *
                      </label>
                      <select
                        value={formData.trainingParticipation}
                        onChange={(e) => setFormData({ ...formData, trainingParticipation: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Individual Attendee / Future Cohort Waitlist" className="bg-white text-[#1B3527]">Individual Attendee / Future Cohort Waitlist</option>
                        <option value="Group / Organization Booking" className="bg-white text-[#1B3527]">Group / Organization Booking</option>
                        <option value="Church / Community Cohort" className="bg-white text-[#1B3527]">Church / Community Cohort</option>
                        <option value="School / Campus Edition" className="bg-white text-[#1B3527]">School / Campus Edition</option>
                        <option value="Custom Training / Masterclass" className="bg-white text-[#1B3527]">Custom Training / Masterclass</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Preferred Format *
                      </label>
                      <select
                        value={formData.trainingFormat}
                        onChange={(e) => setFormData({ ...formData, trainingFormat: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Virtual" className="bg-white text-[#1B3527]">Virtual</option>
                        <option value="In-Person" className="bg-white text-[#1B3527]">In-Person</option>
                        <option value="Hybrid" className="bg-white text-[#1B3527]">Hybrid</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Expected Group Size / Target Timeline
                      </label>
                      <input
                        type="text"
                        value={formData.trainingTimeline}
                        onChange={(e) => setFormData({ ...formData, trainingTimeline: e.target.value })}
                        placeholder="e.g. Just me, or 30 participants · Next quarter"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Questions, Learning Goals &amp; Cohort Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.trainingDetails}
                      onChange={(e) => setFormData({ ...formData, trainingDetails: e.target.value })}
                      placeholder="Share whether you'd like to be notified about the next open edition or host a private cohort, along with any questions or specific topics you'd like covered..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : isBankPartnership ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      B.A.N.K. of A Woman Partnership &amp; Sponsorship Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Tell us which initiative or upcoming edition you would like to support and how you would like to collaborate.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Partnership / Sponsorship Type *
                      </label>
                      <select
                        value={formData.bankPartnershipType}
                        onChange={(e) => setFormData({ ...formData, bankPartnershipType: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Event / Edition Sponsorship" className="bg-white text-[#1B3527]">Event / Edition Sponsorship</option>
                        <option value="Corporate / Brand Partnership" className="bg-white text-[#1B3527]">Corporate / Brand Partnership</option>
                        <option value="School Outreach Support" className="bg-white text-[#1B3527]">School Outreach Support</option>
                        <option value="Grants & Donations" className="bg-white text-[#1B3527]">Grants &amp; Donations</option>
                        <option value="Venue / Logistics Hosting" className="bg-white text-[#1B3527]">Venue / Logistics Hosting</option>
                        <option value="Volunteer / Speaker Collaboration" className="bg-white text-[#1B3527]">Volunteer / Speaker Collaboration</option>
                        <option value="Other" className="bg-white text-[#1B3527]">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Initiative / Edition of Interest *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.bankProgramme}
                        onChange={(e) => setFormData({ ...formData, bankProgramme: e.target.value })}
                        placeholder="e.g. KALON Conference, School Tour, or General Initiative"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Contribution / Support Type *
                      </label>
                      <select
                        value={formData.bankSupportType}
                        onChange={(e) => setFormData({ ...formData, bankSupportType: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Financial Sponsorship" className="bg-white text-[#1B3527]">Financial Sponsorship</option>
                        <option value="In-Kind / Materials / Venue" className="bg-white text-[#1B3527]">In-Kind / Materials / Venue</option>
                        <option value="Media & Publicity" className="bg-white text-[#1B3527]">Media &amp; Publicity</option>
                        <option value="Mentorship / Facilitators" className="bg-white text-[#1B3527]">Mentorship / Facilitators</option>
                        <option value="To Be Discussed" className="bg-white text-[#1B3527]">To Be Discussed</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Target Timeline / Upcoming Edition
                      </label>
                      <input
                        type="text"
                        value={formData.bankTimeline}
                        onChange={(e) => setFormData({ ...formData, bankTimeline: e.target.value })}
                        placeholder="e.g. Next edition or Q3 outreach"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Partnership Proposal, Impact Goals &amp; Collaboration Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.bankProposal}
                      onChange={(e) => setFormData({ ...formData, bankProposal: e.target.value })}
                      placeholder="Share how you or your organization would like to partner, any sponsorship expectations or visibility needs, and the impact you hope to support..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : isMediaCollab ? (
                <div className="space-y-6 pt-2 border-t border-[#1B3527]/10">
                  <div className="space-y-1">
                    <h4 className="font-serif text-lg font-bold text-[#7A5E25]">
                      Media &amp; Brand Collaboration Details
                    </h4>
                    <p className="text-xs text-zinc-600">
                      Share your platform, concept, and timeline so Peace’s team can respond with availability and next steps.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Collaboration Type *
                      </label>
                      <select
                        value={formData.mediaCollabType}
                        onChange={(e) => setFormData({ ...formData, mediaCollabType: e.target.value })}
                        className="w-full bg-[#F8F7F0] text-[#1B3527] px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      >
                        <option value="Media Interview / Broadcast Feature" className="bg-white text-[#1B3527]">Media Interview / Broadcast Feature</option>
                        <option value="Podcast / Video Guest" className="bg-white text-[#1B3527]">Podcast / Video Guest</option>
                        <option value="Press / Editorial Contribution" className="bg-white text-[#1B3527]">Press / Editorial Contribution</option>
                        <option value="Brand Ambassadorship / Campaign" className="bg-white text-[#1B3527]">Brand Ambassadorship / Campaign</option>
                        <option value="Sponsored Content / Product Feature" className="bg-white text-[#1B3527]">Sponsored Content / Product Feature</option>
                        <option value="Co-Branded Initiative" className="bg-white text-[#1B3527]">Co-Branded Initiative</option>
                        <option value="Other" className="bg-white text-[#1B3527]">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Publication, Platform or Brand Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.mediaOutlet}
                        onChange={(e) => setFormData({ ...formData, mediaOutlet: e.target.value })}
                        placeholder="e.g. AgriAfrica Podcast, Channels TV, or Brand Name"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Target Audience / Distribution Channels
                      </label>
                      <input
                        type="text"
                        value={formData.mediaChannels}
                        onChange={(e) => setFormData({ ...formData, mediaChannels: e.target.value })}
                        placeholder="e.g. LinkedIn, YouTube, TV, Print, Newsletter"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                        Proposed Publish Date / Campaign Timeline
                      </label>
                      <input
                        type="text"
                        value={formData.mediaTimeline}
                        onChange={(e) => setFormData({ ...formData, mediaTimeline: e.target.value })}
                        placeholder="e.g. Recording in May, launch in June"
                        className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">
                      Topic / Campaign Brief, Deliverables &amp; Terms *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.mediaDetails}
                      onChange={(e) => setFormData({ ...formData, mediaDetails: e.target.value })}
                      placeholder="Outline the interview topic or campaign concept, expected deliverables, format (live/recorded/written), and any budget or partnership terms..."
                      className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                    ></textarea>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1B3527]/80">Project Details & Objectives *</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project, goals, timeline, or event details..."
                    className="w-full bg-[#F8F7F0] text-[#1B3527] placeholder-zinc-500 px-4 py-3 rounded-xl text-sm border border-[#1B3527]/15 focus:outline-none focus:border-[#7A5E25]"
                  ></textarea>
                </div>
              )}

              <button 
                type="submit"
                disabled={submitting}
                className="w-full bg-[#1B3527] hover:bg-[#244634] disabled:opacity-60 text-[#F8F7F0] py-4 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting Request...
                  </>
                ) : (
                  <>
                    Submit Engagement Request <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </section>

    </div>
  );
}
