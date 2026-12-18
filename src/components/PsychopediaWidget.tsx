import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/navigation';

export type PsychopediaWidgetVariant = 'homepage' | 'clinical' | 'public';

interface PsychopediaWidgetProps {
  variant: PsychopediaWidgetVariant;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  className?: string;
}

export const PsychopediaWidget: React.FC<PsychopediaWidgetProps> = ({
  variant,
  onNavigatePortal,
  className = ''
}) => {
  const { lang, isEn } = useLanguage();

  const azTarget = isEn ? 'symptoms' : 'belirtiler';
  const psychopediaHref = getRoutePath('psychopedia', undefined, undefined, lang);
  const azHref = getRoutePath('patient', undefined, azTarget, lang);
  const merakHref = getRoutePath('merak', undefined, undefined, lang);
  const phenomenaHref = getRoutePath('phenomena', undefined, undefined, lang);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    portal: UserPortalMode,
    targetId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePortal(portal, undefined, targetId);
  };

  if (variant === 'clinical') {
    return (
      <section
        aria-labelledby="psychopedia-clinical-heading"
        className={`bg-[#101C2D] border border-[#34465C] rounded-2xl p-5 sm:p-6 text-[#F3F1EA] space-y-4 ${className}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <a
              href={psychopediaHref}
              onClick={(e) => handleLinkClick(e, 'psychopedia')}
              aria-label="Psychopedia"
              className="w-10 h-10 rounded-xl bg-[#20344D] border border-[#526F91]/60 flex items-center justify-center shrink-0 text-[#D8E6F6] hover:border-[#A9BBD1] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
            >
              <BookOpen className="w-4.5 h-4.5" />
            </a>
            <div className="space-y-1 min-w-0">
              <div className="text-[11px] font-mono uppercase tracking-[0.11em] text-[#8394A9]">
                {isEn ? 'CLINICAL KNOWLEDGE' : 'KLİNİK BİLGİ'}
              </div>
              <a
                href={psychopediaHref}
                onClick={(e) => handleLinkClick(e, 'psychopedia')}
                className="inline-block group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
              >
                <h2
                  id="psychopedia-clinical-heading"
                  className="font-serif font-semibold text-xl text-[#F3F1EA] group-hover:underline underline-offset-4"
                >
                  Psychopedia
                </h2>
              </a>
              <p className="text-xs sm:text-sm text-[#A9BBD1] leading-relaxed max-w-2xl">
                {isEn
                  ? 'Structured clinical terminology, diagnostic phenomena, and psychopathology concepts across three curated entry paths.'
                  : 'Klinik terminoloji, tanısal kavramlar ve psikopatoloji fenomenlerine üç ayrı keşif dizini üzerinden doğrudan erişim.'}
              </p>
            </div>
          </div>

          <a
            href={psychopediaHref}
            onClick={(e) => handleLinkClick(e, 'psychopedia')}
            aria-label={isEn ? 'Open Psychopedia' : 'Psychopedia portalını aç'}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-[#17283F] hover:bg-[#20344D] border border-[#34465C] inline-flex items-center justify-center text-[#A9BBD1] hover:text-[#F3F1EA] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <a
            href={azHref}
            onClick={(e) => handleLinkClick(e, 'patient', azTarget)}
            className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#20344D] hover:bg-[#28405F] border border-[#526F91]/60 flex items-center justify-between gap-2 text-[#E3EAF3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8E6F6]"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <span className="font-serif font-semibold text-xs text-[#D8E6F6] shrink-0">
                A–Z
              </span>
              <span className="text-xs sm:text-sm font-medium truncate">
                {isEn ? 'A–Z Terms' : 'A–Z Terimler'}
              </span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D8E6F6] shrink-0" />
          </a>

          <a
            href={merakHref}
            onClick={(e) => handleLinkClick(e, 'merak')}
            className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#2A1C37] hover:bg-[#38254A] border border-[#49305B] flex items-center justify-between gap-2 text-[#E8DCEF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
              <span className="text-xs sm:text-sm font-medium truncate">Merak</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
          </a>

          <a
            href={phenomenaHref}
            onClick={(e) => handleLinkClick(e, 'phenomena')}
            className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#183B3D] hover:bg-[#204B4D] border border-[#305354] flex items-center justify-between gap-2 text-[#D5E9E3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <Brain className="w-3.5 h-3.5 text-[#A3C9C1] shrink-0" />
              <span className="text-xs sm:text-sm font-medium truncate">Phenomena</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A3C9C1] shrink-0" />
          </a>
        </div>
      </section>
    );
  }

  if (variant === 'public') {
    return (
      <section
        aria-labelledby="psychopedia-public-heading"
        className={`bg-[#101C2D] border border-[#34465C] rounded-2xl p-5 sm:p-6 text-[#F3F1EA] space-y-4 ${className}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.11em] text-[#A9BBD1]">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF63]" />
              <span>PSYCHOPEDIA</span>
            </div>
            <h2
              id="psychopedia-public-heading"
              className="font-serif font-semibold text-xl sm:text-[22px] text-[#F3F1EA] leading-snug [text-wrap:balance]"
            >
              {isEn
                ? 'How well do you know your mind?'
                : 'Zihniniz hakkında ne kadar şey biliyorsunuz?'}
            </h2>
            <p className="text-xs sm:text-sm text-[#A9BBD1] leading-relaxed max-w-2xl">
              {isEn
                ? 'Explore clear psychiatric concepts, unexpected perceptual phenomena, and deeper patterns of the human mind.'
                : 'Kavramları sade bir dille öğrenin, şaşırtıcı zihinsel olguları keşfedin ve zihnin çalışma biçimlerine yakından bakın.'}
            </p>
          </div>

          <a
            href={psychopediaHref}
            onClick={(e) => handleLinkClick(e, 'psychopedia')}
            aria-label={isEn ? 'Open Psychopedia' : 'Psychopedia portalını aç'}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-[#17283F] hover:bg-[#20344D] border border-[#34465C] inline-flex items-center justify-center text-[#A9BBD1] hover:text-[#F3F1EA] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
          >
            <BookOpen className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-2.5">
          <a
            href={azHref}
            onClick={(e) => handleLinkClick(e, 'patient', azTarget)}
            className="group min-h-[48px] px-4 py-3 rounded-xl bg-[#20344D] hover:bg-[#273F5D] border border-[#526F91]/60 flex items-center justify-between gap-3 text-[#E3EAF3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8E6F6]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-[#101C2D]/60 border border-[#526F91]/60 inline-flex items-center justify-center font-serif font-semibold text-xs text-[#D8E6F6] shrink-0">
                A–Z
              </span>
              <span className="text-sm font-medium truncate">
                {isEn
                  ? 'Learn a concept — A–Z Terms'
                  : 'Bir kavram öğren — A–Z Terimler'}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#D8E6F6] shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </a>

          <a
            href={merakHref}
            onClick={(e) => handleLinkClick(e, 'merak')}
            className="group min-h-[48px] px-4 py-3 rounded-xl bg-[#2A1C37] hover:bg-[#372448] border border-[#49305B] flex items-center justify-between gap-3 text-[#E8DCEF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-[#49305B]/70 border border-[#D4AF63]/40 inline-flex items-center justify-center text-[#D4AF63] shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium truncate">
                {isEn
                  ? 'Discover something new — Merak'
                  : 'Yeni bir şey keşfet — Merak'}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#D4AF63] shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </a>

          <a
            href={phenomenaHref}
            onClick={(e) => handleLinkClick(e, 'phenomena')}
            className="group min-h-[48px] px-4 py-3 rounded-xl bg-[#183B3D] hover:bg-[#204B4D] border border-[#305354] flex items-center justify-between gap-3 text-[#D5E9E3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-[#28585A]/70 border border-[#305354] inline-flex items-center justify-center text-[#A3C9C1] shrink-0">
                <Brain className="w-4 h-4" />
              </span>
              <span className="text-sm font-medium truncate">
                {isEn
                  ? 'Go deeper into the mind — Phenomena'
                  : 'Zihnin derinliklerine in — Phenomena'}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#A3C9C1] shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </a>
        </div>
      </section>
    );
  }

  // Homepage variant (Signature Module)
  return (
    <section
      aria-labelledby="psychopedia-home-heading"
      className={`bg-[#101C2D] border border-[#34465C] rounded-2xl p-6 sm:p-8 text-[#F3F1EA] space-y-6 ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#34465C] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#A9BBD1]">
            <BookOpen className="w-3.5 h-3.5 text-[#A9BBD1]" />
            <span>TRPSYCH LABS / KNOWLEDGE SERIES</span>
          </div>
          <a
            href={psychopediaHref}
            onClick={(e) => handleLinkClick(e, 'psychopedia')}
            className="inline-block group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
          >
            <h2
              id="psychopedia-home-heading"
              className="font-serif font-semibold text-2xl sm:text-[28px] text-[#F3F1EA] leading-tight group-hover:underline underline-offset-4"
            >
              Psychopedia
            </h2>
          </a>
          <p className="text-sm text-[#A9BBD1] leading-relaxed">
            {isEn
              ? 'The Encyclopedia of Mind & Psychopathology · One encyclopedia. Three ways to explore the mind.'
              : 'Psikiyatri ve İnsan Zihni Ansiklopedisi · Tek bir ansiklopedi, zihni keşfetmenin üç yolu.'}
          </p>
        </div>

        <a
          href={psychopediaHref}
          onClick={(e) => handleLinkClick(e, 'psychopedia')}
          className="min-h-[40px] inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F3F1EA] hover:text-[#A9BBD1] transition-colors whitespace-nowrap shrink-0 self-start md:self-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
        >
          <span>{isEn ? 'Explore the encyclopedia' : 'Ansiklopediyi keşfet'}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <a
          href={azHref}
          onClick={(e) => handleLinkClick(e, 'patient', azTarget)}
          className="group rounded-xl bg-[#20344D] hover:bg-[#273F5D] border border-[#526F91]/60 p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8E6F6]"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="font-serif font-semibold text-lg leading-none text-[#D8E6F6]">
              A–Z
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#D8E6F6]/80 group-hover:text-[#D8E6F6] transition-colors" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#D8E6F6]/80">
              {isEn ? 'Define' : 'Tanımla'}
            </div>
            <div className="font-serif font-semibold text-lg text-[#E3EAF3]">
              {isEn ? 'A–Z Terms' : 'A–Z Terimler'}
            </div>
          </div>
        </a>

        <a
          href={merakHref}
          onClick={(e) => handleLinkClick(e, 'merak')}
          className="group rounded-xl bg-[#2A1C37] hover:bg-[#372448] border border-[#49305B] p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
        >
          <div className="flex items-start justify-between gap-3">
            <Sparkles className="w-5 h-5 text-[#D4AF63]" />
            <ArrowUpRight className="w-4 h-4 text-[#D4AF63]/80 group-hover:text-[#D4AF63] transition-colors" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#D4AF63]">
              {isEn ? 'Discover' : 'Keşfet'}
            </div>
            <div className="font-serif font-semibold text-lg text-[#E8DCEF]">Merak</div>
          </div>
        </a>

        <a
          href={phenomenaHref}
          onClick={(e) => handleLinkClick(e, 'phenomena')}
          className="group rounded-xl bg-[#183B3D] hover:bg-[#204B4D] border border-[#305354] p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
        >
          <div className="flex items-start justify-between gap-3">
            <Brain className="w-5 h-5 text-[#A3C9C1]" />
            <ArrowUpRight className="w-4 h-4 text-[#A3C9C1]/80 group-hover:text-[#A3C9C1] transition-colors" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#A3C9C1]">
              {isEn ? 'Understand' : 'Anla'}
            </div>
            <div className="font-serif font-semibold text-lg text-[#D5E9E3]">Phenomena</div>
          </div>
        </a>
      </div>
    </section>
  );
};
