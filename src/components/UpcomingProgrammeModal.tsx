import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  X,
  Calendar,
  MapPin,
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  Info,
} from 'lucide-react';
import { useContent, UpcomingProgrammeItem } from '../context/ContentContext';

function isSafeExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

function isSafeInternalRoute(url: string): boolean {
  return url.startsWith('/') && !url.startsWith('//');
}

export default function UpcomingProgrammeModal() {
  const { liveProgrammes, liveProgrammesLoaded } = useContent();
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const liveSignature = liveProgrammes
    .map((p) => `${p.id}:${p.updatedAtMs}`)
    .sort()
    .join('|');
  const storageKey = liveSignature ? `peace_dismissed_programme_${liveSignature}` : '';

  useEffect(() => {
    if (!liveProgrammesLoaded) return;
    if (pathname.startsWith('/admin') || liveProgrammes.length === 0) {
      setIsOpen(false);
      return;
    }

    let alreadyDismissed = false;
    try {
      alreadyDismissed = Boolean(storageKey && sessionStorage.getItem(storageKey) === '1');
    } catch {
      alreadyDismissed = false;
    }

    if (!alreadyDismissed) {
      setActiveIndex(0);
      setIsOpen(true);
    }
  }, [liveProgrammesLoaded, liveProgrammes.length, pathname, storageKey]);

  const handleDismiss = () => {
    setIsOpen(false);
    if (!storageKey) return;
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleDismiss();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  if (!isOpen || liveProgrammes.length === 0) {
    return null;
  }

  const safeIndex = activeIndex < liveProgrammes.length ? activeIndex : 0;
  const programme: UpcomingProgrammeItem = liveProgrammes[safeIndex];
  const ctaLabel = programme.registrationLabel.trim() || 'Register Now';
  const rawUrl = programme.registrationUrl.trim();
  const hasExternalUrl = isSafeExternalUrl(rawUrl);
  const hasInternalRoute = isSafeInternalRoute(rawUrl);
  const fallbackEnquiryRoute = `/work-with-peace?pathway=Training+%26+Masterclasses&programme=${encodeURIComponent(
    programme.title,
  )}#enquiry-form`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upcoming-programme-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
      onClick={handleDismiss}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#18181B] border border-[#D4AF37]/40 shadow-2xl text-zinc-100"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close upcoming programme announcement"
          className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#121212]/90 border border-white/20 hover:border-[#D4AF37] text-zinc-200 hover:text-[#D4AF37] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Flier Column */}
          <div className="lg:col-span-5 bg-[#121212] p-5 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
            {failedImages[programme.id] ? (
              <div className="w-full aspect-[3/4] rounded-2xl border border-white/10 bg-[#18181B] flex flex-col items-center justify-center p-6 text-center space-y-3">
                <Megaphone className="w-10 h-10 text-[#D4AF37]" />
                <p className="font-serif text-lg font-bold text-white">{programme.title}</p>
              </div>
            ) : (
              <img
                src={programme.flyerImage}
                alt={`${programme.title} programme flier`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [programme.id]: true }))
                }
                className="w-full max-h-[65vh] h-auto object-contain rounded-2xl border border-white/10 bg-[#18181B]"
              />
            )}
          </div>

          {/* Programme Details & Registration Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4 pr-8 lg:pr-10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                <span>Upcoming Programme</span>
                {programme.subtitle && (
                  <>
                    <span aria-hidden="true" className="text-zinc-500">
                      ·
                    </span>
                    <span className="text-zinc-300 font-medium normal-case tracking-normal">
                      {programme.subtitle}
                    </span>
                  </>
                )}
              </div>

              <h2
                id="upcoming-programme-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance]"
              >
                {programme.title}
              </h2>

              {(programme.schedule || programme.location) && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-300 py-3 border-y border-white/10">
                  {programme.schedule && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{programme.schedule}</span>
                    </span>
                  )}
                  {programme.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{programme.location}</span>
                    </span>
                  )}
                </div>
              )}

              <div className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">
                {programme.details}
              </div>

              {programme.additionalInfo && (
                <div className="bg-[#121212] border border-white/10 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span className="whitespace-pre-line">{programme.additionalInfo}</span>
                </div>
              )}
            </div>

            {/* Action Footer */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                {hasExternalUrl ? (
                  <a
                    href={rawUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] font-bold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 transition-colors shadow-lg whitespace-nowrap"
                  >
                    {ctaLabel}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : hasInternalRoute ? (
                  <Link
                    to={rawUrl}
                    onClick={handleDismiss}
                    className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] font-bold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 transition-colors shadow-lg whitespace-nowrap"
                  >
                    {ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <Link
                    to={fallbackEnquiryRoute}
                    onClick={handleDismiss}
                    className="bg-[#D4AF37] hover:bg-[#C5A059] text-[#121212] font-bold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 transition-colors shadow-lg whitespace-nowrap"
                  >
                    {ctaLabel === 'Register Now' ? 'Register / Inquire' : ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleDismiss}
                  className="bg-white/10 hover:bg-white/20 text-zinc-200 font-semibold px-5 py-3 rounded-xl text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
              </div>

              {liveProgrammes.length > 1 && (
                <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                  <span className="tabular-nums">
                    Announcement {safeIndex + 1} of {liveProgrammes.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (safeIndex - 1 + liveProgrammes.length) % liveProgrammes.length,
                        )
                      }
                      aria-label="Previous upcoming programme"
                      className="p-2 rounded-lg bg-[#121212] border border-white/10 hover:border-[#D4AF37] text-zinc-200 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((safeIndex + 1) % liveProgrammes.length)
                      }
                      aria-label="Next upcoming programme"
                      className="p-2 rounded-lg bg-[#121212] border border-white/10 hover:border-[#D4AF37] text-zinc-200 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
