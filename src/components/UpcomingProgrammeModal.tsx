import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  X,
  Calendar,
  MapPin,
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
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

  const [dismissed, setDismissed] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const contentWrapperRef = useRef<HTMLDivElement | null>(null);

  const updateScrollCue = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) {
      setCanScrollDown(false);
      return;
    }
    setCanScrollDown(el.scrollHeight - el.scrollTop - el.clientHeight > 12);
  }, []);

  useEffect(() => {
    if (!liveProgrammesLoaded) return;
    if (pathname.startsWith('/admin') || liveProgrammes.length === 0) {
      setIsOpen(false);
      return;
    }

    if (!dismissed) {
      setIsOpen(true);
    }
  }, [liveProgrammesLoaded, liveProgrammes.length, pathname, dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setIsOpen(false);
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

  useEffect(() => {
    if (!isOpen) return;

    const frame = requestAnimationFrame(updateScrollCue);
    window.addEventListener('resize', updateScrollCue);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && contentWrapperRef.current) {
      observer = new ResizeObserver(updateScrollCue);
      observer.observe(contentWrapperRef.current);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateScrollCue);
      observer?.disconnect();
    };
  }, [isOpen, activeIndex, liveProgrammes.length, updateScrollCue]);

  const handleScrollDownCue = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ top: Math.round(el.clientHeight * 0.65), behavior: 'smooth' });
  };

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-transparent p-3 sm:p-6"
      onClick={handleDismiss}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-white border border-[#B69A5A]/45 shadow-2xl text-[#252A25] overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Close Button (pinned so it stays accessible while scrolling) */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close upcoming programme announcement"
          className="absolute top-3.5 right-3.5 z-30 w-10 h-10 rounded-full bg-[#F8F7F0] border border-[#1B3527]/15 hover:border-[#7A5E25] hover:bg-[#1B3527] text-[#1B3527] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div
          ref={scrollContainerRef}
          onScroll={updateScrollCue}
          className="max-h-[92vh] overflow-y-auto overscroll-contain"
        >
          <div ref={contentWrapperRef} className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Flier Column */}
            <div className="lg:col-span-5 bg-[#EEF1E8] p-5 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#1B3527]/10">
              {failedImages[programme.id] ? (
                <div className="w-full aspect-[3/4] rounded-2xl border border-[#1B3527]/10 bg-white flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <Megaphone className="w-10 h-10 text-[#7A5E25]" />
                  <p className="font-serif text-lg font-bold text-[#1B3527]">{programme.title}</p>
                </div>
              ) : (
                <img
                  src={programme.flyerImage}
                  alt={`${programme.title} programme flier`}
                  referrerPolicy="no-referrer"
                  onLoad={updateScrollCue}
                  onError={() => {
                    setFailedImages((prev) => ({ ...prev, [programme.id]: true }));
                    updateScrollCue();
                  }}
                  className="w-full max-h-[65vh] h-auto object-contain rounded-2xl border border-[#1B3527]/10 bg-white shadow-sm"
                />
              )}
            </div>

          {/* Programme Details & Registration Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4 pr-8 lg:pr-10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#7A5E25]">
                <span>Upcoming Programme</span>
                {programme.subtitle && (
                  <>
                    <span aria-hidden="true" className="text-zinc-400">
                      ·
                    </span>
                    <span className="text-[#4A554C] font-medium normal-case tracking-normal">
                      {programme.subtitle}
                    </span>
                  </>
                )}
              </div>

              <h2
                id="upcoming-programme-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#1B3527] leading-tight [text-wrap:balance]"
              >
                {programme.title}
              </h2>

              {(programme.schedule || programme.location) && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#4A554C] py-3 border-y border-[#1B3527]/10">
                  {programme.schedule && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#7A5E25] shrink-0" />
                      <span>{programme.schedule}</span>
                    </span>
                  )}
                  {programme.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#7A5E25] shrink-0" />
                      <span>{programme.location}</span>
                    </span>
                  )}
                </div>
              )}

              <div className="text-sm text-[#252A25] leading-relaxed whitespace-pre-line text-justify">
                {programme.details}
              </div>

              {programme.additionalInfo && (
                <div className="bg-[#EEF1E8]/70 border border-[#1B3527]/10 rounded-xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#4A554C]">
                  <Info className="w-4 h-4 text-[#7A5E25] shrink-0 mt-0.5" />
                  <span className="whitespace-pre-line text-justify">{programme.additionalInfo}</span>
                </div>
              )}
            </div>

            {/* Action Footer */}
            <div className="space-y-4 pt-2 border-t border-[#1B3527]/10">
              <div className="flex flex-wrap items-center gap-3">
                {hasExternalUrl ? (
                  <a
                    href={rawUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] font-bold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 transition-colors shadow-lg whitespace-nowrap"
                  >
                    {ctaLabel}
                    <ExternalLink className="w-4 h-4 text-[#B69A5A]" />
                  </a>
                ) : hasInternalRoute ? (
                  <Link
                    to={rawUrl}
                    onClick={handleDismiss}
                    className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] font-bold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 transition-colors shadow-lg whitespace-nowrap"
                  >
                    {ctaLabel}
                    <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
                  </Link>
                ) : (
                  <Link
                    to={fallbackEnquiryRoute}
                    onClick={handleDismiss}
                    className="bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] font-bold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2 transition-colors shadow-lg whitespace-nowrap"
                  >
                    {ctaLabel === 'Register Now' ? 'Register / Inquire' : ctaLabel}
                    <ArrowRight className="w-4 h-4 text-[#B69A5A]" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleDismiss}
                  className="bg-[#1B3527]/8 hover:bg-[#1B3527]/15 text-[#1B3527] font-semibold px-5 py-3 rounded-xl text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
              </div>

              {liveProgrammes.length > 1 && (
                <div className="flex items-center justify-between text-xs text-zinc-500 pt-1">
                  <span className="tabular-nums">
                    Announcement {safeIndex + 1} of {liveProgrammes.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(
                          (safeIndex - 1 + liveProgrammes.length) % liveProgrammes.length,
                        );
                        scrollContainerRef.current?.scrollTo({ top: 0 });
                      }}
                      aria-label="Previous upcoming programme"
                      className="p-2 rounded-lg bg-[#F8F7F0] border border-[#1B3527]/15 hover:border-[#7A5E25] text-[#1B3527] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex((safeIndex + 1) % liveProgrammes.length);
                        scrollContainerRef.current?.scrollTo({ top: 0 });
                      }}
                      aria-label="Next upcoming programme"
                      className="p-2 rounded-lg bg-[#F8F7F0] border border-[#1B3527]/15 hover:border-[#7A5E25] text-[#1B3527] cursor-pointer"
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

        {/* Dynamic Scroll Cue (visible only while more content sits below) */}
        {canScrollDown && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center items-end pt-12 pb-3 bg-gradient-to-t from-white via-white/85 to-transparent">
            <button
              type="button"
              onClick={handleScrollDownCue}
              aria-label="Scroll down for more details"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#1B3527] hover:bg-[#244634] text-[#F8F7F0] border border-[#B69A5A]/50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide shadow-lg transition-colors cursor-pointer"
            >
              <span>Scroll for details</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#B69A5A] animate-bounce" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
