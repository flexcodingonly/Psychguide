import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Maximize2,
  X,
  FileText,
  ImageOff,
  Pause,
  Play,
  ZoomIn,
  ZoomOut,
  Compass,
  BookOpen,
  Microscope,
  Sparkles
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/seoConfig';
import {
  JOURNEY_MILESTONES,
  JOURNEY_OPENING,
  JOURNEY_CLOSING,
  HISTORICAL_ARCHIVE_DISCLAIMER,
  JourneyArtifact,
  JourneyMilestone
} from '../data/journeyData';
import './journey.css';

interface JourneyViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onNavigateHome?: () => void;
}

const DarkWordDocumentCover: React.FC<{ isEn: boolean }> = ({ isEn }) => (
  <div className="w-full aspect-[2160/1500] max-h-[540px] bg-[#000000] px-5 py-8 sm:px-10 sm:py-12 flex items-center justify-center">
    <div className="w-full max-w-[440px] rounded-xl bg-[#0B0C10] border border-[#292E36] shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
      <div className="px-4 py-2.5 bg-[#12141B] border-b border-[#292E36] flex items-center justify-between text-[10px] font-mono text-[#9AB4CE]">
        <span className="inline-flex items-center gap-1.5">
          <FileText className="w-3 h-3 text-[#9AB4CE]" />
          <span>Clinical_Pearls_DS.docx</span>
        </span>
        <span className="text-[#AAB7C4]/70">.DOCX</span>
      </div>

      <div className="p-7 sm:p-10 space-y-6 bg-[#07080B]">
        <div className="flex items-center justify-between border-b border-[#292E36]/80 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B0A18A]">
            {isEn ? 'ARCHIVAL MANUSCRIPT' : 'ARŞİV BELGESİ'}
          </span>
          <span className="font-serif text-lg text-[#9AB4CE]" aria-hidden="true">
            Ψ
          </span>
        </div>

        <div className="space-y-2 py-2">
          <div className="font-serif text-2xl sm:text-[26px] font-semibold text-[#F4F4F5] tracking-tight">
            Clinical Pearls DS
          </div>
          <div className="text-xs text-[#AAB7C4] leading-relaxed">
            {isEn
              ? 'Psychiatry Reference Notes & Psychopharmacology Tables'
              : 'Psikiyatri Çalışma Notları & Psikofarmakoloji Tabloları'}
          </div>
        </div>

        <div className="space-y-2.5 pt-2 opacity-60" aria-hidden="true">
          <div className="h-1.5 w-3/4 rounded-full bg-[#292E36]" />
          <div className="h-1.5 w-full rounded-full bg-[#1C2028]" />
          <div className="h-1.5 w-5/6 rounded-full bg-[#1C2028]" />
          <div className="h-1.5 w-2/3 rounded-full bg-[#1C2028]" />
        </div>
      </div>
    </div>
  </div>
);

const OptionalArchiveSlotFrame: React.FC<{ artifact: JourneyArtifact; isEn: boolean }> = ({
  artifact,
  isEn
}) => (
  <div className="w-full aspect-[2160/1500] max-h-[540px] bg-[#050507] px-6 py-10 flex flex-col items-center justify-center text-center gap-3.5">
    <div className="w-11 h-11 rounded-xl bg-[#101218] border border-[#292E36] flex items-center justify-center">
      <Sparkles className="w-4 h-4 text-[#9AB4CE]" />
    </div>
    <div className="space-y-1.5 max-w-md">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B0A18A]">
        {artifact.versionLabel}
      </div>
      <p className="text-xs sm:text-sm text-[#AAB7C4] leading-relaxed">
        {isEn
          ? 'Reserved optional archive slot for an authentic current TRPsych Labs platform capture.'
          : 'Güncel TRPsych Labs platform ekran görüntüsü için ayrılmış isteğe bağlı arşiv yuvası.'}
      </p>
      {artifact.optionalSlotPath && (
        <div className="font-mono text-[11px] text-[#9AB4CE]/85">
          public{artifact.optionalSlotPath}
        </div>
      )}
    </div>
  </div>
);

const UnavailableArtifactImageState: React.FC<{
  artifact: JourneyArtifact;
  isEn: boolean;
}> = ({ artifact, isEn }) => (
  <div
    role="status"
    className="w-full aspect-[2160/1500] max-h-[620px] bg-[#050507] px-6 py-10 flex flex-col items-center justify-center text-center gap-4"
  >
    <div className="w-12 h-12 rounded-xl bg-[#17191E] border border-[#292E36] flex items-center justify-center">
      <ImageOff className="w-5 h-5 text-[#B0A18A]" />
    </div>
    <div className="space-y-1.5 max-w-md">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B0A18A]">
        {isEn ? 'HISTORICAL IMAGE UNAVAILABLE' : 'TARİHSEL GÖRSEL YÜKLENEMEDİ'}
      </div>
      <div className="font-mono text-xs text-[#9AB4CE]">{artifact.versionLabel}</div>
      <p className="text-xs sm:text-sm text-[#AAB7C4] leading-relaxed">
        {isEn
          ? `The archival capture "${artifact.fileName}" (${artifact.dateTag.en}) could not be loaded.`
          : `"${artifact.fileName}" arşiv görseli (${artifact.dateTag.tr}) şu anda yüklenemedi.`}
      </p>
    </div>
  </div>
);

export const JourneyView: React.FC<JourneyViewProps> = ({
  onNavigatePortal,
  onNavigateHome
}) => {
  const { lang, isEn } = useLanguage();
  const [activeChapterId, setActiveChapterId] = useState<string>(JOURNEY_MILESTONES[0].id);
  const [visibleChapters, setVisibleChapters] = useState<Record<string, boolean>>({});
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxArtifact, setLightboxArtifact] = useState<JourneyArtifact | null>(null);
  const [isLightboxZoomed, setIsLightboxZoomed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [orbitalPaused, setOrbitalPaused] = useState(false);

  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  const l = (b: { tr: string; en: string }) => (isEn ? b.en : b.tr);

  const openLightbox = useCallback((artifact: JourneyArtifact) => {
    if (typeof document !== 'undefined') {
      lastFocusedElementRef.current = document.activeElement as HTMLElement | null;
    }
    setIsLightboxZoomed(false);
    setLightboxArtifact(artifact);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxArtifact(null);
    setIsLightboxZoomed(false);
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        lastFocusedElementRef.current?.focus();
        lastFocusedElementRef.current = null;
      });
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Scroll progress bar & subtle parallax offset
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        setScrollProgress(pct);
        if (!prefersReducedMotion) {
          setParallaxY(Math.min(140, window.scrollY * 0.08));
        } else {
          setParallaxY(0);
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  // IntersectionObserver for scroll reveals & active chapter tracking
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      const allVisible: Record<string, boolean> = {};
      for (const m of JOURNEY_MILESTONES) allVisible[m.id] = true;
      setVisibleChapters(allVisible);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-chapter-id');
            if (id) {
              setVisibleChapters((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-chapter-id');
          if (id) setActiveChapterId(id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: '-18% 0px -32% 0px' }
    );

    const elements = Object.values(chapterRefs.current) as Array<HTMLElement | null>;
    for (const el of elements) {
      if (el) {
        revealObserver.observe(el);
        activeObserver.observe(el);
      }
    }

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  // Lightbox focus trap, Escape handling & background scroll lock
  useEffect(() => {
    if (!lightboxArtifact || typeof window === 'undefined' || typeof document === 'undefined') return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      lightboxCloseBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }

      if (e.key === 'Tab' && lightboxRef.current) {
        const focusables = Array.from(
          lightboxRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ) as HTMLElement[];
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !lightboxRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !lightboxRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [lightboxArtifact, closeLightbox]);

  const activeMilestone: JourneyMilestone =
    JOURNEY_MILESTONES.find((m) => m.id === activeChapterId) || JOURNEY_MILESTONES[0];

  const scrollToChapter = (chapterId: string) => {
    const target = chapterRefs.current[chapterId] || document.getElementById(chapterId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  };

  const spinePercentage = Math.round(
    ((activeMilestone.index + 1) / JOURNEY_MILESTONES.length) * 100
  );

  const isMotionPaused = prefersReducedMotion || orbitalPaused;

  return (
    <div
      className={`journey-root ${
        isMotionPaused ? 'journey-motion-paused' : ''
      } w-full min-h-screen text-[#F4F4F5] relative overflow-x-hidden ${
        prefersReducedMotion ? '' : 'transition-colors duration-700'
      }`}
      style={{ backgroundColor: activeMilestone.ambientBg }}
    >
      {/* Top 2px Editorial Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-40 h-[2px] bg-[#292E36]/40 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className={`h-full bg-[#9AB4CE] ${
            prefersReducedMotion ? '' : 'transition-[width] duration-150 ease-out'
          }`}
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* SECTION 1: CINEMATIC OPENING (#000000) */}
      <section className="relative bg-[#000000] border-b border-[#292E36] overflow-hidden">
        <div
          className="journey-ambient-aura absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 68% 54% at 50% 42%, rgba(154, 180, 206, 0.16) 0%, rgba(176, 161, 138, 0.06) 44%, rgba(0, 0, 0, 0) 76%)'
          }}
        />

        {/* Animated Orbital Scientific Geometry Layer with Parallax */}
        <div
          className="journey-parallax-layer absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-65"
          aria-hidden="true"
          style={{
            transform: prefersReducedMotion ? undefined : `translate3d(0, ${parallaxY * 0.65}px, 0)`
          }}
        >
          <svg
            viewBox="0 0 640 640"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[480px] h-[480px] sm:w-[640px] sm:h-[640px] text-[#9AB4CE]"
          >
            <circle
              cx="320"
              cy="320"
              r="280"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="4 7"
            />
            <g className="journey-orbit-slow">
              <ellipse
                cx="320"
                cy="320"
                rx="258"
                ry="98"
                transform="rotate(-24 320 320)"
                stroke="currentColor"
                strokeOpacity="0.38"
                strokeWidth="1.15"
              />
              <circle cx="546" cy="219" r="4" fill="#9AB4CE" fillOpacity="0.9" />
            </g>
            <g className="journey-orbit-reverse">
              <ellipse
                cx="320"
                cy="320"
                rx="258"
                ry="98"
                transform="rotate(34 320 320)"
                stroke="#B0A18A"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
              <circle cx="110" cy="404" r="3.5" fill="#B0A18A" fillOpacity="0.85" />
            </g>
            <circle
              cx="320"
              cy="320"
              r="142"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="0.9"
            />
          </svg>
        </div>

        {/* Non-blocking Top Breadcrumb + Orbital Motion Pause Toggle */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <nav
            aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'}
            className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#AAB7C4]"
          >
            <div className="flex items-center gap-2">
              <a
                href={getRoutePath('home', undefined, undefined, lang)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigateHome ? onNavigateHome() : onNavigatePortal('home');
                }}
                className="hover:text-[#F4F4F5] transition-colors"
              >
                {isEn ? 'Home' : 'Ana Sayfa'}
              </a>
              <span className="text-[#292E36]">/</span>
              <a
                href={getRoutePath('about', undefined, undefined, lang)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigatePortal('about');
                }}
                className="inline-flex items-center gap-1 hover:text-[#F4F4F5] transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>{isEn ? 'About' : 'Hakkında'}</span>
              </a>
              <span className="text-[#292E36]">/</span>
              <span className="text-[#9AB4CE] font-medium">
                {isEn ? 'Our Journey' : 'Hikâyemiz'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#AAB7C4]/80 hidden sm:inline">
                {isEn ? '2026 — PRESENT' : '2026 — GÜNÜMÜZ'}
              </span>
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setOrbitalPaused((prev) => !prev)}
                  aria-pressed={orbitalPaused}
                  aria-label={
                    orbitalPaused
                      ? isEn
                        ? 'Resume orbital motion'
                        : 'Yörünge hareketini başlat'
                      : isEn
                        ? 'Pause orbital motion'
                        : 'Yörünge hareketini duraklat'
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#101218]/90 hover:bg-[#17191E] border border-[#292E36] text-[11px] font-mono text-[#AAB7C4] hover:text-[#F4F4F5] transition-colors cursor-pointer"
                >
                  {orbitalPaused ? (
                    <Play className="w-3 h-3 text-[#9AB4CE]" />
                  ) : (
                    <Pause className="w-3 h-3 text-[#9AB4CE]" />
                  )}
                  <span>
                    {orbitalPaused
                      ? isEn
                        ? 'Resume motion'
                        : 'Hareketi başlat'
                      : isEn
                        ? 'Pause motion'
                        : 'Hareketi duraklat'}
                  </span>
                </button>
              )}
            </div>
          </nav>
        </div>

        {/* Hero Centerpiece */}
        <div className="relative z-10 max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 text-center flex flex-col items-center">
          <div className="journey-hero-stagger-1 flex flex-col items-center gap-5 mb-7">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#050507] border border-[#292E36] flex items-center justify-center shadow-[0_0_60px_rgba(154,180,206,0.18)] overflow-hidden">
              <img
                src="/trpsych-mark.png"
                alt="TRPsych Labs Ψ"
                width={68}
                height={68}
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain select-none"
              />
            </div>

            <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#9AB4CE]">
              {l(JOURNEY_OPENING.eyebrow)}
            </div>
          </div>

          <h1 className="journey-hero-stagger-2 font-serif font-semibold text-4xl sm:text-5xl lg:text-[62px] text-[#F4F4F5] tracking-tight leading-[1.08] [text-wrap:balance] max-w-[18ch]">
            “{l(JOURNEY_OPENING.headline)}”
          </h1>

          <p className="journey-hero-stagger-3 mt-6 text-base sm:text-lg text-[#AAB7C4] leading-relaxed max-w-[50ch]">
            {l(JOURNEY_OPENING.subtitle)}
          </p>

          <div className="journey-hero-stagger-3 mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={() => scrollToChapter('chapter-00')}
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#101218] hover:bg-[#17191E] border border-[#292E36] hover:border-[#9AB4CE]/60 text-xs font-mono uppercase tracking-[0.14em] text-[#F4F4F5] transition-colors cursor-pointer"
            >
              <span>{l(JOURNEY_OPENING.scrollIndicator)}</span>
              <ChevronDown className="w-4 h-4 text-[#9AB4CE] journey-scroll-cue" />
            </button>
          </div>
        </div>
      </section>

      {/* MOBILE STICKY CHAPTER STRIP */}
      <div className="lg:hidden sticky top-16 z-30 bg-[#050507]/95 backdrop-blur-md border-b border-[#292E36]">
        <div className="px-3 py-2.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {JOURNEY_MILESTONES.map((milestone) => {
            const isActive = milestone.id === activeChapterId;
            return (
              <button
                key={milestone.id}
                type="button"
                onClick={() => scrollToChapter(milestone.id)}
                className={`shrink-0 px-3 py-1.5 rounded-lg font-mono text-[11px] tracking-[0.06em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#17191E] border-[#9AB4CE]/60 text-[#F4F4F5]'
                    : 'bg-transparent border-[#292E36]/70 text-[#AAB7C4] hover:text-[#F4F4F5]'
                }`}
              >
                {milestone.chapterCode.replace('CHAPTER ', '')} · {milestone.title[lang].split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* CHRONICLE TIMELINE BODY */}
      <div className="relative max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div
          className="journey-parallax-layer hidden lg:block absolute right-0 top-24 pointer-events-none select-none opacity-[0.08]"
          aria-hidden="true"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `translate3d(0, ${parallaxY * 1.15}px, 0)`
          }}
        >
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
            <circle cx="170" cy="170" r="140" stroke="#9AB4CE" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="170" cy="170" r="90" stroke="#B0A18A" strokeWidth="0.9" />
            <line x1="170" y1="10" x2="170" y2="330" stroke="#9AB4CE" strokeWidth="0.7" />
            <line x1="10" y1="170" x2="330" y2="170" stroke="#9AB4CE" strokeWidth="0.7" />
          </svg>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* DESKTOP STICKY CHAPTER RAIL & ILLUMINATED TIMELINE SPINE */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <div className="rounded-2xl bg-[#101218]/90 border border-[#292E36] p-5 space-y-5">
              <div className="space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AB4CE]">
                  {isEn ? 'CHRONOLOGY' : 'KRONOLOJİ'}
                </div>
                <div className="font-serif text-base font-medium text-[#F4F4F5]">
                  TRPsych Labs
                </div>
              </div>

              <div className="relative pl-5 space-y-2.5">
                <div
                  className="absolute left-[7px] top-2 bottom-2 w-px bg-[#292E36]"
                  aria-hidden="true"
                />
                <div
                  className={`absolute left-[7px] top-2 w-px bg-[#9AB4CE] shadow-[0_0_8px_rgba(154,180,206,0.7)] ${
                    prefersReducedMotion ? '' : 'transition-all duration-500'
                  }`}
                  style={{ height: `calc(${spinePercentage}% - 16px)` }}
                  aria-hidden="true"
                />

                {JOURNEY_MILESTONES.map((milestone) => {
                  const isActive = milestone.id === activeChapterId;
                  return (
                    <button
                      key={milestone.id}
                      type="button"
                      onClick={() => scrollToChapter(milestone.id)}
                      className="group relative w-full text-left py-1.5 pl-2 transition-colors cursor-pointer"
                    >
                      <span
                        className={`absolute -left-[17px] top-3 w-2 h-2 rounded-full border ${
                          prefersReducedMotion ? '' : 'transition-all duration-300'
                        } ${
                          isActive
                            ? 'bg-[#9AB4CE] border-[#9AB4CE] scale-125 shadow-[0_0_12px_rgba(154,180,206,0.85)]'
                            : 'bg-[#050507] border-[#292E36] group-hover:border-[#9AB4CE]/60'
                        }`}
                        aria-hidden="true"
                      />
                      <div
                        className={`font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
                          isActive ? 'text-[#9AB4CE]' : 'text-[#AAB7C4]/70 group-hover:text-[#AAB7C4]'
                        }`}
                      >
                        {milestone.chapterCode}
                      </div>
                      <div
                        className={`text-xs font-medium leading-snug transition-colors ${
                          isActive ? 'text-[#F4F4F5]' : 'text-[#AAB7C4] group-hover:text-[#F4F4F5]'
                        }`}
                      >
                        {l(milestone.title)}
                      </div>
                      <div className="text-[11px] text-[#AAB7C4]/65 truncate">
                        {l(milestone.dateDisplay)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* CHAPTERS COLUMN */}
          <div className="lg:col-span-9 space-y-20 sm:space-y-28">
            {JOURNEY_MILESTONES.map((milestone) => {
              const isVisible = prefersReducedMotion || Boolean(visibleChapters[milestone.id]);
              const artifact = milestone.artifact;
              const isImageFailed = artifact?.src ? Boolean(failedImages[artifact.id]) : false;

              return (
                <section
                  key={milestone.id}
                  id={milestone.id}
                  data-chapter-id={milestone.id}
                  ref={(el) => {
                    chapterRefs.current[milestone.id] = el;
                  }}
                  className={`scroll-mt-24 journey-reveal ${
                    isVisible ? 'journey-reveal-visible' : ''
                  } border-b border-[#292E36]/80 pb-16 sm:pb-24 last:border-b-0 last:pb-0`}
                >
                  <div className="space-y-6">
                    {/* Concise Chapter Header */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                        <span className="text-[#9AB4CE] font-semibold">
                          {milestone.chapterCode}
                        </span>
                        <span className="text-[#292E36]" aria-hidden="true">
                          /
                        </span>
                        <span className="text-[#B0A18A]">{l(milestone.dateDisplay)}</span>
                        <span className="text-[#292E36]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#AAB7C4]">{l(milestone.eraTag)}</span>
                      </div>

                      <h2 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#F4F4F5] tracking-tight leading-[1.12]">
                        {l(milestone.title)}
                      </h2>

                      <p className="text-sm sm:text-base text-[#9AB4CE] font-medium">
                        {l(milestone.subtitle)}
                      </p>
                    </div>

                    {/* Short Punchy Editorial Narrative */}
                    <p className="text-sm sm:text-base text-[#AAB7C4] leading-[1.75] max-w-[62ch]">
                      {l(milestone.narrative)}
                    </p>

                    {milestone.disclaimerNote && (
                      <div className="rounded-xl bg-[#101218] border border-[#B0A18A]/30 px-4 py-2.5 text-xs text-[#B0A18A]">
                        {l(milestone.disclaimerNote)}
                      </div>
                    )}

                    {/* Historical Browser / Archival Word Cover / Optional Reserved Preview Frame */}
                    {artifact && (
                      <figure className="journey-frame-reveal rounded-2xl bg-[#101218] border border-[#292E36] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                        {/* Minimal Frame Top Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#17191E] border-b border-[#292E36]">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#292E36]" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#292E36]" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#292E36]" />
                            </div>
                            <span className="font-mono text-[11px] text-[#9AB4CE] truncate">
                              {artifact.versionLabel}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] text-[#AAB7C4] hidden sm:inline">
                              {l(artifact.dateTag)}
                            </span>
                            {artifact.kind === 'image' && artifact.src && !isImageFailed && (
                              <button
                                type="button"
                                onClick={() => openLightbox(artifact)}
                                aria-label={
                                  isEn
                                    ? `Inspect ${artifact.versionLabel} in full screen`
                                    : `${artifact.versionLabel} görselini tam ekran incele`
                                }
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#101218] hover:bg-[#050507] border border-[#292E36] hover:border-[#9AB4CE]/55 font-mono text-[10px] uppercase tracking-wider text-[#F4F4F5] transition-colors cursor-pointer"
                              >
                                <Maximize2 className="w-3 h-3 text-[#9AB4CE]" />
                                <span>{isEn ? 'Inspect' : 'Büyüt'}</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {artifact.kind === 'word_cover' && !artifact.src ? (
                          <DarkWordDocumentCover isEn={isEn} />
                        ) : artifact.kind === 'optional_preview' && !artifact.src ? (
                          <OptionalArchiveSlotFrame artifact={artifact} isEn={isEn} />
                        ) : !artifact.src || isImageFailed ? (
                          <UnavailableArtifactImageState artifact={artifact} isEn={isEn} />
                        ) : (
                          <button
                            type="button"
                            onClick={() => openLightbox(artifact)}
                            className="group block w-full bg-[#050507] overflow-hidden cursor-zoom-in text-left"
                            aria-label={l(artifact.alt)}
                          >
                            <div className="w-full aspect-[2160/1500] max-h-[620px] flex items-center justify-center bg-[#050507] overflow-hidden">
                              <img
                                src={artifact.src}
                                alt={l(artifact.alt)}
                                width={artifact.width}
                                height={artifact.height}
                                loading="lazy"
                                decoding="async"
                                onError={() =>
                                  setFailedImages((prev) => ({ ...prev, [artifact.id]: true }))
                                }
                                className="journey-zoom-img w-full h-full object-contain"
                              />
                            </div>
                          </button>
                        )}

                        <figcaption className="px-4 sm:px-5 py-3.5 bg-[#101218] border-t border-[#292E36] space-y-2 text-xs text-[#AAB7C4]">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <span className="text-[#F4F4F5]/90">{l(artifact.caption)}</span>
                            <span className="font-mono text-[10px] text-[#9AB4CE]/85 shrink-0">
                              {l(artifact.provenanceNote)}
                            </span>
                          </div>
                          {(artifact.kind === 'image' || artifact.isHistoricalUnreviewed) && (
                            <p className="text-[11px] text-[#B0A18A]/90 border-t border-[#292E36]/70 pt-2 leading-relaxed">
                              {l(HISTORICAL_ARCHIVE_DISCLAIMER)}
                            </p>
                          )}
                        </figcaption>
                      </figure>
                    )}

                    {/* Verified Platform Snapshot (Chapter 04) */}
                    {milestone.verifiedStats && (
                      <div className="space-y-4 pt-1">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {milestone.verifiedStats.map((stat) => (
                            <div
                              key={stat.label.en}
                              className="rounded-xl bg-[#101218] border border-[#292E36] p-4 space-y-1"
                            >
                              <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#F4F4F5] tabular-nums">
                                {stat.value}
                              </div>
                              <div className="text-xs font-medium text-[#9AB4CE]">
                                {l(stat.label)}
                              </div>
                              <div className="font-mono text-[10px] text-[#AAB7C4]/80">
                                {l(stat.detail)}
                              </div>
                            </div>
                          ))}
                        </div>

                        {milestone.indexSummaryNote && (
                          <p className="text-xs text-[#AAB7C4]/85 leading-relaxed">
                            {l(milestone.indexSummaryNote)}
                          </p>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <a
                            href={getRoutePath('professional', undefined, undefined, lang)}
                            onClick={(e) => {
                              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                                return;
                              e.preventDefault();
                              onNavigatePortal('professional', undefined);
                            }}
                            className="group rounded-xl bg-[#17191E] hover:bg-[#1E222A] border border-[#292E36] hover:border-[#9AB4CE]/45 p-4 flex items-center justify-between gap-3 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <BookOpen className="w-4 h-4 text-[#9AB4CE] shrink-0" />
                              <span className="text-xs font-medium text-[#F4F4F5] truncate">
                                {isEn ? 'Clinical Portal' : 'Klinik Portal'}
                              </span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4] group-hover:text-[#F4F4F5] shrink-0" />
                          </a>

                          <a
                            href={getRoutePath('research', undefined, undefined, lang)}
                            onClick={(e) => {
                              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                                return;
                              e.preventDefault();
                              onNavigatePortal('research');
                            }}
                            className="group rounded-xl bg-[#17191E] hover:bg-[#1E222A] border border-[#292E36] hover:border-[#9AB4CE]/45 p-4 flex items-center justify-between gap-3 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <Microscope className="w-4 h-4 text-[#9AB4CE] shrink-0" />
                              <span className="text-xs font-medium text-[#F4F4F5] truncate">
                                {isEn ? 'Research Hub' : 'Araştırmalar Merkezi'}
                              </span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4] group-hover:text-[#F4F4F5] shrink-0" />
                          </a>

                          <a
                            href={getRoutePath('experimental', undefined, undefined, lang)}
                            onClick={(e) => {
                              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                                return;
                              e.preventDefault();
                              onNavigatePortal('experimental');
                            }}
                            className="group rounded-xl bg-[#17191E] hover:bg-[#1E222A] border border-[#292E36] hover:border-[#9AB4CE]/45 p-4 flex items-center justify-between gap-3 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <Sparkles className="w-4 h-4 text-[#9AB4CE] shrink-0" />
                              <span className="text-xs font-medium text-[#F4F4F5] truncate">
                                {isEn ? 'Experimental 3D Lab' : 'Deneysel 3D Laboratuvar'}
                              </span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4] group-hover:text-[#F4F4F5] shrink-0" />
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Closing Statement inside Chapter 05 */}
                    {milestone.isAspirational && (
                      <div className="mt-6 rounded-2xl bg-[#000000] border border-[#292E36] p-7 sm:p-10 space-y-5">
                        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B0A18A]">
                          TRPSYCH LABS · 2026 — {isEn ? 'PRESENT' : 'GÜNÜMÜZ'}
                        </div>
                        <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-[#F4F4F5] tracking-tight leading-tight">
                          “{l(JOURNEY_CLOSING.headline)}”
                        </h3>
                        <p className="text-sm sm:text-base text-[#AAB7C4] leading-relaxed max-w-[56ch]">
                          {l(JOURNEY_CLOSING.body)}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <a
                            href={getRoutePath('explore', undefined, undefined, lang)}
                            onClick={(e) => {
                              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                                return;
                              e.preventDefault();
                              onNavigatePortal('explore');
                            }}
                            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F4F4F5] hover:bg-white text-[#050507] text-xs sm:text-sm font-semibold transition-colors"
                          >
                            <Compass className="w-4 h-4" />
                            <span>{isEn ? 'Explore the Platform' : 'Platformu Keşfet'}</span>
                            <ArrowRight className="w-4 h-4" />
                          </a>

                          <a
                            href={getRoutePath('about', undefined, undefined, lang)}
                            onClick={(e) => {
                              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                                return;
                              e.preventDefault();
                              onNavigatePortal('about');
                            }}
                            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#101218] hover:bg-[#17191E] border border-[#292E36] text-[#F4F4F5] text-xs sm:text-sm font-medium transition-colors"
                          >
                            <ArrowLeft className="w-4 h-4 text-[#9AB4CE]" />
                            <span>{isEn ? 'Back to About' : 'Hakkında Sayfasına Dön'}</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      {/* ACCESSIBLE ARCHIVE IMAGE LIGHTBOX */}
      {lightboxArtifact && lightboxArtifact.src && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={l(lightboxArtifact.alt)}
          className="fixed inset-0 z-50 bg-[#000000]/94 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6 overscroll-contain"
          onClick={closeLightbox}
        >
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-3 pb-3 border-b border-[#292E36]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="font-mono text-xs text-[#9AB4CE] truncate">
                {lightboxArtifact.versionLabel}
              </div>
              <div className="text-xs text-[#AAB7C4] truncate">
                {l(lightboxArtifact.dateTag)}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsLightboxZoomed((z) => !z)}
                aria-pressed={isLightboxZoomed}
                aria-label={
                  isLightboxZoomed
                    ? isEn
                      ? 'Fit image to screen'
                      : 'Görseli ekrana sığdır'
                    : isEn
                      ? 'Zoom in to inspect image'
                      : 'Yakınlaştırarak incele'
                }
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-[#17191E] hover:bg-[#292E36] border border-[#292E36] inline-flex items-center justify-center gap-1.5 text-xs font-mono text-[#F4F4F5] transition-colors cursor-pointer"
              >
                {isLightboxZoomed ? (
                  <ZoomOut className="w-4 h-4 text-[#9AB4CE]" />
                ) : (
                  <ZoomIn className="w-4 h-4 text-[#9AB4CE]" />
                )}
                <span className="hidden sm:inline">
                  {isLightboxZoomed ? (isEn ? 'Fit' : 'Sığdır') : isEn ? 'Zoom' : 'Yakınlaştır'}
                </span>
              </button>

              <button
                ref={lightboxCloseBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label={isEn ? 'Close archive preview' : 'Arşiv önizlemesini kapat'}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-[#17191E] hover:bg-[#292E36] border border-[#292E36] flex items-center justify-center text-[#F4F4F5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className={`flex-1 min-h-0 py-3 sm:py-4 ${
              isLightboxZoomed
                ? 'overflow-auto touch-pan-x touch-pan-y flex items-start justify-start sm:justify-center'
                : 'flex items-center justify-center overflow-hidden'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxArtifact.src}
              alt={l(lightboxArtifact.alt)}
              width={lightboxArtifact.width}
              height={lightboxArtifact.height}
              onClick={() => setIsLightboxZoomed((z) => !z)}
              className={
                isLightboxZoomed
                  ? 'w-[180vw] sm:w-[145vw] max-w-none h-auto rounded-xl border border-[#292E36] bg-[#050507] cursor-zoom-out'
                  : 'max-w-full max-h-[68vh] sm:max-h-[75vh] w-auto h-auto object-contain rounded-xl border border-[#292E36] bg-[#050507] cursor-zoom-in'
              }
            />
          </div>

          <div
            className="max-w-4xl w-full mx-auto text-center space-y-1.5 pt-3 border-t border-[#292E36]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-[#F4F4F5]">{l(lightboxArtifact.caption)}</p>
            <p className="font-mono text-[11px] text-[#9AB4CE]/85">
              {l(lightboxArtifact.provenanceNote)}
            </p>
            <p className="text-[11px] text-[#B0A18A]/90 leading-relaxed">
              {l(HISTORICAL_ARCHIVE_DISCLAIMER)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
