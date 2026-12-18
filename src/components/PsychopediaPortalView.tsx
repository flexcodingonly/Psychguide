import { rankPsychopedia } from '../utils/psychopediaRank';
import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Search,
  Sparkles,
  X
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/navigation';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../data/psychiatryAZ/expandedAZRouteIndex';
import { getLocalizedSymptom, getSymptomSlug } from '../i18n/enSymptomsData';
import { MERAK_ENTRIES } from '../data/merakData';
import {
  PHENOMENA_CATEGORIES_MAP,
  PHENOMENA_TERMS,
  getPhenomenaTermLabel,
  resolvePhenomenaLinkedTarget
} from '../data/phenomenaData';
import {
  EXISTING20_DEEPENING_ADDENDA,
  RARE25_CANDIDATE_CONCEPTS,
  getExisting20ForAzSlug,
  getExisting20ForMerakId,
  getExisting20ForPhenomenaId
} from '../data/psychopediaAddendumData';

interface PsychopediaPortalViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

interface UnifiedSearchItem {
  id: string;
  collection: 'az' | 'merak' | 'phenomena';
  collectionLabel: string;
  title: string;
  secondaryTitle?: string;
  aliases?: readonly string[];
  portal: UserPortalMode;
  targetId?: string;
  interactive: boolean;
  isCandidateDraft?: boolean;
}

const PsychopediaConstellationEmblem: React.FC = () => (
  <div className="relative w-44 h-28 sm:w-56 sm:h-32 mx-auto flex items-center justify-center select-none">
    <svg
      viewBox="0 0 260 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-full"
    >
      {/* Concentric astronomical arcs */}
      <circle cx="130" cy="66" r="52" stroke="#34465C" strokeOpacity="0.9" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="130" cy="66" r="36" stroke="#34465C" strokeOpacity="0.45" strokeWidth="0.75" />
      <line x1="18" y1="66" x2="72" y2="66" stroke="#34465C" strokeOpacity="0.6" strokeWidth="0.8" />
      <line x1="188" y1="66" x2="242" y2="66" stroke="#34465C" strokeOpacity="0.6" strokeWidth="0.8" />

      {/* Three knowledge constellations */}
      <line x1="40" y1="34" x2="88" y2="54" stroke="#526F91" strokeOpacity="0.65" strokeWidth="1" />
      <line x1="40" y1="34" x2="64" y2="96" stroke="#526F91" strokeOpacity="0.35" strokeWidth="1" />
      <line x1="64" y1="96" x2="98" y2="82" stroke="#526F91" strokeOpacity="0.55" strokeWidth="1" />

      <line x1="168" y1="48" x2="216" y2="28" stroke="#D4AF63" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="164" y1="80" x2="208" y2="98" stroke="#A3C9C1" strokeOpacity="0.5" strokeWidth="1" />
      <line x1="216" y1="28" x2="208" y2="98" stroke="#34465C" strokeOpacity="0.8" strokeWidth="0.9" />

      {/* Nodes in the three destination palettes */}
      <circle cx="40" cy="34" r="3" fill="#D8E6F6" />
      <circle cx="64" cy="96" r="2.2" fill="#526F91" />
      <circle cx="216" cy="28" r="3" fill="#D4AF63" />
      <circle cx="208" cy="98" r="3" fill="#A3C9C1" />
      <circle cx="130" cy="14" r="2" fill="#A9BBD1" />
      <circle cx="130" cy="118" r="2" fill="#8394A9" />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-13 h-13 rounded-2xl bg-[#15243A] border border-[#34465C] ring-1 ring-inset ring-white/[0.06] flex items-center justify-center text-[#F3F1EA]">
        <BookOpen className="w-5 h-5 text-[#F3F1EA]" strokeWidth={1.65} />
      </div>
    </div>
  </div>
);

export const PsychopediaPortalView: React.FC<PsychopediaPortalViewProps> = ({
  onNavigatePortal
}) => {
  const { lang, isEn } = useLanguage();
  const [query, setQuery] = useState('');

  const homeHref = getRoutePath('home', undefined, undefined, lang);
  const azTarget = isEn ? 'symptoms' : 'belirtiler';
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

  const searchIndex = useMemo<UnifiedSearchItem[]>(() => {
    const items: UnifiedSearchItem[] = [];

    for (const sym of COMMON_SYMPTOMS_DATA) {
      const localized = getLocalizedSymptom(sym, lang);
      const slug = getSymptomSlug(sym, lang);
      const addendum = getExisting20ForAzSlug(sym.slug);
      items.push({
        id: `az-core-${sym.slug}`,
        collection: 'az',
        collectionLabel: isEn ? 'A–Z Terms' : 'A–Z Terimler',
        title: localized.label,
        secondaryTitle: isEn ? sym.medicalTerm || sym.label : sym.englishTerm,
        aliases: [
          ...sym.laySynonyms,
          ...(addendum ? [addendum.plainLanguageQueryTr, addendum.plainLanguageQueryEn] : [])
        ],
        portal: 'patient',
        targetId: `${azTarget}/${slug}`,
        interactive: true
      });
    }

    for (const exp of EXPANDED_AZ_ROUTE_META_LIST) {
      const title = isEn
        ? exp.englishTerm || exp.labelEn || exp.enSlug.replace(/-/g, ' ')
        : exp.medicalTermTr || exp.labelTr || exp.slug.replace(/-/g, ' ');
      const slug = isEn ? exp.enSlug : exp.slug;
      const addendum = getExisting20ForAzSlug(exp.slug);
      items.push({
        id: `az-exp-${exp.slug}`,
        collection: 'az',
        collectionLabel: isEn ? 'A–Z Terms' : 'A–Z Terimler',
        title,
        secondaryTitle: isEn ? exp.medicalTermTr : exp.englishTerm,
        aliases: addendum ? [addendum.plainLanguageQueryTr, addendum.plainLanguageQueryEn] : undefined,
        portal: 'patient',
        targetId: `${azTarget}/${slug}`,
        interactive: true
      });
    }

    for (const entry of MERAK_ENTRIES) {
      const addendum = getExisting20ForMerakId(entry.id);
      items.push({
        id: `merak-${entry.id}`,
        collection: 'merak',
        collectionLabel: 'Merak',
        title: entry.name[lang],
        secondaryTitle: lang === 'en' ? entry.name.tr : entry.name.en,
        aliases: addendum ? [addendum.plainLanguageQueryTr, addendum.plainLanguageQueryEn] : undefined,
        portal: 'merak',
        targetId: isEn ? entry.slugEn : entry.slugTr,
        interactive: true
      });
    }

    for (const cand of RARE25_CANDIDATE_CONCEPTS) {
      const overlapAz = cand.canonicalOverlapAz;
      const resolvedPortal: UserPortalMode = overlapAz ? 'patient' : 'merak';
      const resolvedTargetId = overlapAz
        ? `${azTarget}/${isEn ? overlapAz.slugEn : overlapAz.slugTr}`
        : `candidate:${isEn ? cand.slugEn : cand.slugTr}`;
      items.push({
        id: `rare25-${cand.id}`,
        collection: overlapAz ? 'az' : 'merak',
        collectionLabel: overlapAz
          ? (isEn ? 'A–Z Terms' : 'A–Z Terimler')
          : (isEn ? 'Merak · Emerging Concept (Review Draft)' : 'Merak · Aday Kavram (İnceleme Taslağı)'),
        title: cand.name[lang],
        secondaryTitle: lang === 'en' ? cand.name.tr : cand.name.en,
        aliases: [...cand.searchIntentsTr, ...cand.searchIntentsEn, cand.slugTr],
        portal: resolvedPortal,
        targetId: resolvedTargetId,
        interactive: true,
        isCandidateDraft: !overlapAz
      });
    }

    for (const term of PHENOMENA_TERMS) {
      const linked = resolvePhenomenaLinkedTarget(term, lang);
      const cat = PHENOMENA_CATEGORIES_MAP[term.categoryId];
      const addendum = getExisting20ForPhenomenaId(term.id);
      items.push({
        id: `phenom-${term.id}`,
        collection: 'phenomena',
        collectionLabel: `Phenomena · ${isEn ? cat.nameEn : cat.nameTr}`,
        title: getPhenomenaTermLabel(term, lang),
        aliases: [
          ...(term.aliases ?? []),
          ...(addendum ? [addendum.plainLanguageQueryTr, addendum.plainLanguageQueryEn] : [])
        ],
        secondaryTitle: lang === 'en' ? term.nameTr : term.nameEn,
        portal: linked ? linked.portal : 'phenomena',
        targetId: linked ? linked.targetId : undefined,
        interactive: true
      });
    }

    // Ensure Existing20 plain-language questions always resolve even if outside Merak/AZ
    for (const ext of EXISTING20_DEEPENING_ADDENDA) {
      if (ext.merakIds.length > 0 || ext.azSlugsTr.length > 0 || ext.phenomenaIds.length > 0) {
        continue;
      }
      items.push({
        id: `ext20-${ext.conceptKey}`,
        collection: 'phenomena',
        collectionLabel: 'Phenomena',
        title: isEn ? ext.titleEn : ext.titleTr,
        aliases: [ext.plainLanguageQueryTr, ext.plainLanguageQueryEn],
        portal: 'phenomena',
        interactive: true
      });
    }

    return items;
  }, [lang, isEn, azTarget]);

  const searchResults = useMemo(() => rankPsychopedia(searchIndex, query), [query, searchIndex]);

  return (
    <div className="relative bg-[#101C2D] text-[#F3F1EA] rounded-xl sm:rounded-2xl border border-[#34465C] ring-1 ring-inset ring-white/[0.04] overflow-hidden">
      {/* Subtle atmospheric top radiance inside Midnight Navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(82,111,145,0.16),transparent_72%)]"
      />

      {/* 1. Compact Header */}
      <header className="relative px-4 sm:px-8 py-3.5 sm:py-4 border-b border-[#34465C]/80 flex items-center justify-between gap-4 bg-[#0E1929]/70">
        <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#A9BBD1] min-w-0">
          <BookOpen className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
          <span className="truncate">TRPSYCH LABS · PSYCHOPEDIA</span>
        </div>

        <a
          href={homeHref}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#15243A]/70 border border-[#34465C] text-xs font-medium text-[#A9BBD1] hover:text-[#F3F1EA] hover:border-[#526F91] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isEn ? 'Platform Home' : 'Ana Portal'}</span>
        </a>
      </header>

      {/* 2–6. Centered Emblem, Title, Subtitle, Unified Search */}
      <section className="relative px-4 sm:px-10 pt-8 sm:pt-12 pb-8 sm:pb-10 text-center space-y-5 max-w-3xl mx-auto">
        <PsychopediaConstellationEmblem />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#9FB1C7]">
            <span className="hidden sm:inline-block w-8 h-px bg-[#34465C]" aria-hidden="true" />
            <span>TRPSYCH LABS / KNOWLEDGE SERIES</span>
            <span className="hidden sm:inline-block w-8 h-px bg-[#34465C]" aria-hidden="true" />
          </div>

          <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] tracking-[-0.02em] leading-[1.06] text-[#F3F1EA]">
            Psychopedia
          </h1>

          <p className="font-serif text-lg sm:text-[22px] text-[#C4D3E4] leading-snug [text-wrap:balance]">
            {isEn
              ? 'The Encyclopedia of Mind & Psychopathology'
              : 'Psikiyatri ve İnsan Zihni Ansiklopedisi'}
          </p>

          <p className="text-xs sm:text-sm text-[#9FB1C7] max-w-lg mx-auto leading-relaxed">
            {isEn
              ? 'One encyclopedia. Three ways to explore the mind.'
              : 'Tek bir ansiklopedi. Zihni keşfetmenin üç yolu.'}
          </p>
        </div>

        {/* Unified Search Input across A–Z, Merak, Candidate Concepts & Phenomena */}
        <div className="relative max-w-xl mx-auto pt-2 text-left">
          <div className="flex items-center bg-[#0D1726]/95 border border-[#34465C] focus-within:border-[#A9BBD1] focus-within:ring-1 focus-within:ring-[#A9BBD1]/25 rounded-xl px-3.5 transition-colors">
            <Search className="w-4 h-4 text-[#9FB1C7] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search across A–Z Terms, Merak, Phenomena, or plain-language questions...'
                  : 'A–Z Terimler, Merak, Phenomena veya günlük sorularla ara...'
              }
              aria-label={isEn ? 'Search Psychopedia' : 'Psychopedia içinde ara'}
              className="w-full min-h-[48px] px-3 bg-transparent text-sm text-[#F3F1EA] placeholder-[#9FB1C7] focus:outline-none"
            />
            {query.trim().length >= 2 && (
              <span className="hidden sm:inline-block text-[11px] font-mono tabular-nums text-[#9FB1C7] pr-2 shrink-0">
                {searchResults.length}
              </span>
            )}
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center rounded-lg text-[#9FB1C7] hover:text-[#F3F1EA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {query.trim().length >= 2 && (
            <div
              role="region"
              aria-label={isEn ? 'Search results' : 'Arama sonuçları'}
              className="mt-2 bg-[#0D1726] border border-[#34465C] rounded-xl divide-y divide-[#34465C]/65 overflow-hidden"
            >
              {searchResults.length === 0 ? (
                <div className="px-4 py-3.5 text-xs sm:text-sm text-[#C4D3E4]">
                  {isEn
                    ? 'No matching term names found across A–Z, Merak, or Phenomena.'
                    : 'A–Z, Merak veya Phenomena dizinlerinde eşleşen terim adı bulunamadı.'}
                </div>
              ) : (
                searchResults.map((item) => {
                  const isCand = item.targetId?.startsWith('candidate:');
                  const baseHref = getRoutePath(item.portal, undefined, item.targetId, lang);
                  const href = isCand
                    ? `${baseHref}?candidate=${encodeURIComponent(item.targetId!.slice('candidate:'.length))}`
                    : baseHref;
                  const markerColor =
                    item.collection === 'az'
                      ? 'bg-[#D8E6F6]'
                      : item.collection === 'merak'
                      ? 'bg-[#D4AF63]'
                      : 'bg-[#A3C9C1]';
                  return (
                    <a
                      key={item.id}
                      href={href}
                      rel={isCand ? 'nofollow' : undefined}
                      onClick={(e) => handleLinkClick(e, item.portal, item.targetId)}
                      className="min-h-[48px] flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#17283F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-[2px] shrink-0 ${markerColor}`} aria-hidden="true" />
                          <span className="text-sm font-medium text-[#F3F1EA] truncate">
                            {item.title}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#9FB1C7] pl-4 truncate">
                          {item.collectionLabel}
                          {item.secondaryTitle ? ` · ${item.secondaryTitle}` : ''}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#C4D3E4] shrink-0" />
                    </a>
                  );
                })
              )}
            </div>
          )}
        </div>
      </section>

      {/* Hairline section divider */}
      <div className="relative px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-[#34465C] to-transparent" />
      </div>

      {/* 7. Three Destination Cards */}
      <section
        aria-label={isEn ? 'Encyclopedia Destinations' : 'Ansiklopedi Bölümleri'}
        className="relative px-4 sm:px-8 py-7 sm:py-10 max-w-5xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
          {/* Card 1: A–Z Terimler (Oxford Blue) */}
          <a
            href={azHref}
            onClick={(e) => handleLinkClick(e, 'patient', azTarget)}
            className="group relative rounded-2xl bg-[#20344D] hover:bg-[#253C59] border border-[#526F91]/75 ring-1 ring-inset ring-white/[0.04] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8E6F6]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#101C2D]/65 border border-[#526F91]/65 flex items-center justify-center font-serif font-semibold text-sm text-[#D8E6F6]">
                  A–Z
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em] text-[#D8E6F6]/70">
                  <span>01</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D8E6F6]/80 group-hover:text-[#D8E6F6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.13em] text-[#D8E6F6]/80">
                  {isEn ? 'DEFINE' : 'TANIMLA'}
                </div>
                <h2 className="font-serif font-semibold text-2xl tracking-tight text-[#E3EAF3]">
                  {isEn ? 'A–Z Terms' : 'A–Z Terimler'}
                </h2>
                <p className="text-xs sm:text-sm text-[#D8E6F6]/85 leading-relaxed">
                  {isEn
                    ? 'Structured clinical glossary of symptoms, psychopathology, and psychiatric terminology.'
                    : 'Belirtiler, psikopatoloji ve psikiyatrik kavramlar için yapılandırılmış A–Z terimler dizini.'}
                </p>
              </div>
            </div>

            <div className="pt-3.5 border-t border-[#526F91]/40 flex items-center justify-between text-xs font-medium text-[#D8E6F6]">
              <span>{isEn ? 'Open A–Z Directory' : 'A–Z Dizinini Aç'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
            </div>
          </a>

          {/* Card 2: Merak (Royal Plum & Gold) */}
          <a
            href={merakHref}
            onClick={(e) => handleLinkClick(e, 'merak')}
            className="group relative rounded-2xl bg-[#2A1C37] hover:bg-[#322142] border border-[#49305B] ring-1 ring-inset ring-white/[0.04] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#49305B]/75 border border-[#D4AF63]/45 flex items-center justify-center text-[#D4AF63]">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em] text-[#D4AF63]/75">
                  <span>02</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF63]/80 group-hover:text-[#D4AF63] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.13em] text-[#D4AF63]">
                  {isEn ? 'DISCOVER' : 'KEŞFET'}
                </div>
                <h2 className="font-serif font-semibold text-2xl tracking-tight text-[#E8DCEF]">
                  Merak
                </h2>
                <p className="text-xs sm:text-sm text-[#E8DCEF]/85 leading-relaxed">
                  {isEn
                    ? 'Rare syndromes, perceptual illusions, memory anomalies, and cultural curiosities.'
                    : 'Nadir sendromlar, algı yanılsamaları, bellek olguları ve kültürel psikopatoloji keşifleri.'}
                </p>
              </div>
            </div>

            <div className="pt-3.5 border-t border-[#49305B] flex items-center justify-between text-xs font-medium text-[#D4AF63]">
              <span>{isEn ? 'Open Merak Archive' : 'Merak Keşfine Geç'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
            </div>
          </a>

          {/* Card 3: Phenomena (Deep Petrol) */}
          <a
            href={phenomenaHref}
            onClick={(e) => handleLinkClick(e, 'phenomena')}
            className="group relative rounded-2xl bg-[#183B3D] hover:bg-[#1E4749] border border-[#305354] ring-1 ring-inset ring-white/[0.04] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#28585A]/80 border border-[#305354] flex items-center justify-center text-[#A3C9C1]">
                  <Brain className="w-4.5 h-4.5" />
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.14em] text-[#A3C9C1]/75">
                  <span>03</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A3C9C1]/80 group-hover:text-[#A3C9C1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.13em] text-[#A3C9C1]">
                  {isEn ? 'UNDERSTAND' : 'ANLA'}
                </div>
                <h2 className="font-serif font-semibold text-2xl tracking-tight text-[#D5E9E3]">
                  Phenomena
                </h2>
                <p className="text-xs sm:text-sm text-[#8CB5AE] leading-relaxed">
                  {isEn
                    ? 'Beyond the familiar mind. Curated thematic index across consciousness, neuropsychiatry, and cognition.'
                    : 'Alışılmış zihnin ötesinde. Bilinç, nöropsikiyatri ve biliş eksenli tematik indeks.'}
                </p>
              </div>
            </div>

            <div className="pt-3.5 border-t border-[#305354] flex items-center justify-between text-xs font-medium text-[#A3C9C1]">
              <span>{isEn ? 'Browse Phenomena Index' : 'Phenomena İndeksini Aç'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
            </div>
          </a>
        </div>
      </section>

      {/* 8. Compact Academic Footer */}
      <footer className="relative px-4 sm:px-8 py-4 border-t border-[#34465C]/80 bg-[#0D1726]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[11px] text-[#9FB1C7]">
        <span className="font-mono tracking-wide">TRPsych Labs · Psychopedia Knowledge Series</span>
        <span>
          {isEn
            ? 'Independent physician-led psychiatric reference'
            : 'Bağımsız hekim liderliğinde psikiyatri referans platformu'}
        </span>
      </footer>
    </div>
  );
};
