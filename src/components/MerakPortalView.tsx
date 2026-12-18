import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Library,
  Search,
  Shuffle,
  X
} from 'lucide-react';
import type { AppLanguage, NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/navigation';
import { addRecentlyViewed, isFavorite, toggleFavorite } from '../utils/userPreferences';
import { AcademicCitationLinks, SourceStatusBadges } from './AcademicCitationBadge';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';
import { PsychopediaQuickNav } from './PsychopediaQuickNav';
import {
  MERAK_ARCHIVE_PAGE_SIZE,
  MERAK_ARCHIVE_TOTAL_PAGES,
  MERAK_CATEGORIES,
  MERAK_CATEGORIES_MAP,
  MERAK_EDITORIAL_NOTE,
  MERAK_ENTRIES,
  MERAK_SOURCES,
  extractMerakSourceCitationProps,
  filterMerakArchiveEntries,
  getMerakAlphabetLetters,
  getMerakArchiveTargetId,
  getMerakSourcesForEntry,
  parseMerakTarget,
  type MerakConceptEntry
} from '../data/merakData';

interface MerakPortalViewProps {
  initialTarget?: string;
  onSyncTarget?: (target: string | undefined) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}

export const MerakOrbitalPsiLogo: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12'
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`shrink-0 select-none ${className}`}
  >
    <circle cx="40" cy="40" r="35" stroke="#D4AF63" strokeOpacity="0.28" strokeWidth="1" />
    <ellipse
      cx="40"
      cy="40"
      rx="32"
      ry="13"
      transform="rotate(-26 40 40)"
      stroke="#D4AF63"
      strokeOpacity="0.65"
      strokeWidth="1.2"
    />
    <ellipse
      cx="40"
      cy="40"
      rx="32"
      ry="13"
      transform="rotate(28 40 40)"
      stroke="#C8A45D"
      strokeOpacity="0.45"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    <circle cx="66" cy="26" r="2.2" fill="#D4AF63" />
    <circle cx="15" cy="52" r="1.8" fill="#C8A45D" fillOpacity="0.8" />
    <text
      x="40"
      y="48"
      textAnchor="middle"
      fill="#D4AF63"
      fontFamily="Source Serif 4, Georgia, serif"
      fontSize="30"
      fontWeight="600"
    >
      ψ
    </text>
  </svg>
);

export const MerakPortalView: React.FC<MerakPortalViewProps> = ({
  initialTarget,
  onSyncTarget,
  onNavigatePortal
}) => {
  const { lang, isEn } = useLanguage();

  const parsedTarget = useMemo(() => parseMerakTarget(initialTarget), [initialTarget]);

  const [discoveryCategoryId, setDiscoveryCategoryId] = useState<string>('ALL');
  const [discoveryIdx, setDiscoveryIdx] = useState<number>(0);

  const [archiveQuery, setArchiveQuery] = useState<string>('');
  const [archiveLetter, setArchiveLetter] = useState<string>('ALL');
  const [archiveCategoryId, setArchiveCategoryId] = useState<string>('ALL');
  const [filteredPage, setFilteredPage] = useState<number>(1);
  const [favTick, setFavTick] = useState<number>(0);

  const discoveryPool = useMemo(() => {
    if (discoveryCategoryId === 'ALL') return MERAK_ENTRIES;
    const subset = MERAK_ENTRIES.filter((e) => e.categoryId === discoveryCategoryId);
    return subset.length > 0 ? subset : MERAK_ENTRIES;
  }, [discoveryCategoryId]);

  const safeDiscoveryIdx = discoveryPool.length > 0 ? discoveryIdx % discoveryPool.length : 0;
  const activeDiscoveryEntry: MerakConceptEntry = discoveryPool[safeDiscoveryIdx] || MERAK_ENTRIES[0];

  const featuredSpotlightEntries = useMemo(() => {
    const pickIds = ['mythomania', 'capgras', 'jamais-vu', 'alice-in-wonderland-syndrome'];
    return pickIds
      .map((id) => MERAK_ENTRIES.find((e) => e.id === id))
      .filter((e): e is MerakConceptEntry => Boolean(e));
  }, []);

  const alphabetLetters = useMemo(() => getMerakAlphabetLetters(lang), [lang]);

  const isArchiveFiltered = Boolean(
    archiveQuery.trim() || archiveLetter !== 'ALL' || archiveCategoryId !== 'ALL'
  );

  const archiveEntries = useMemo(
    () =>
      filterMerakArchiveEntries({
        query: archiveQuery,
        letter: archiveLetter,
        categoryId: archiveCategoryId,
        lang
      }),
    [archiveQuery, archiveLetter, archiveCategoryId, lang]
  );

  const archivePageCount = Math.max(1, Math.ceil(archiveEntries.length / MERAK_ARCHIVE_PAGE_SIZE));
  const activeUrlPage = parsedTarget?.kind === 'archive' ? parsedTarget.page : 1;
  const currentArchivePage = isArchiveFiltered
    ? Math.min(filteredPage, archivePageCount)
    : Math.min(activeUrlPage, MERAK_ARCHIVE_TOTAL_PAGES);

  const visibleArchiveEntries = useMemo(() => {
    const start = (currentArchivePage - 1) * MERAK_ARCHIVE_PAGE_SIZE;
    return archiveEntries.slice(start, start + MERAK_ARCHIVE_PAGE_SIZE);
  }, [archiveEntries, currentArchivePage]);

  useEffect(() => {
    if (parsedTarget?.kind === 'concept') {
      const entry = parsedTarget.entry;
      const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
      addRecentlyViewed({
        id: `merak-${entry.id}`,
        title: entry.name[lang],
        subtitle: cat ? `${cat[lang]} · ${entry.clinicalStatus[lang]}` : entry.clinicalStatus[lang],
        category: 'merak',
        portal: 'merak',
        targetId: isEn ? entry.slugEn : entry.slugTr
      });
    }
  }, [parsedTarget, lang, isEn]);

  const navigateTarget = (nextTarget: string | undefined) => {
    if (onSyncTarget) {
      onSyncTarget(nextTarget);
    } else {
      onNavigatePortal('merak', undefined, nextTarget);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, nextTarget: string | undefined) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    navigateTarget(nextTarget);
  };

  const handleShuffleDiscovery = () => {
    if (discoveryPool.length <= 1) return;
    let next = Math.floor(Math.random() * discoveryPool.length);
    if (next === safeDiscoveryIdx) {
      next = (next + 1) % discoveryPool.length;
    }
    setDiscoveryIdx(next);
  };

  const handleStepDiscovery = (delta: number) => {
    if (discoveryPool.length === 0) return;
    setDiscoveryIdx((prev) => (prev + delta + discoveryPool.length) % discoveryPool.length);
  };

  const discoveryHref = getRoutePath('merak', undefined, undefined, lang);
  const archiveHref = getRoutePath('merak', undefined, 'archive', lang);
  const currentRoutePath = useMemo(() => {
    if (parsedTarget?.kind === 'archive') {
      return getRoutePath('merak', undefined, getMerakArchiveTargetId(parsedTarget.page), lang);
    }
    if (parsedTarget?.kind === 'concept') {
      return getRoutePath(
        'merak',
        undefined,
        isEn ? parsedTarget.entry.slugEn : parsedTarget.entry.slugTr,
        lang
      );
    }
    return discoveryHref;
  }, [parsedTarget, lang, isEn, discoveryHref]);

  const renderEditorialNotice = () => (
    <div
      role="note"
      className="rounded-xl border border-[#C8A45D]/30 bg-[#1A1023] px-4 py-3 text-xs leading-relaxed text-[#E3D8CD]"
    >
      <span className="font-semibold text-[#D4AF63]">
        {isEn ? 'Pending Physician Review:' : 'Hekim İncelemesi Bekliyor:'}
      </span>{' '}
      {MERAK_EDITORIAL_NOTE[lang]}
    </div>
  );

  // ---------------------------------------------------------------------------
  // 1. CONCEPT DETAIL PAGE (/merak/<slugTr> | /en/curiosity/<slugEn>)
  // ---------------------------------------------------------------------------
  if (parsedTarget?.kind === 'concept') {
    const entry = parsedTarget.entry;
    const category = MERAK_CATEGORIES_MAP[entry.categoryId];
    const sources = getMerakSourcesForEntry(entry);
    const otherLang: AppLanguage = isEn ? 'tr' : 'en';
    const conceptSlug = isEn ? entry.slugEn : entry.slugTr;
    const favKey = `merak-${entry.id}`;
    const saved = favTick >= 0 && isFavorite(favKey);
    const prevEntry = MERAK_ENTRIES[(entry.indexNumber - 2 + MERAK_ENTRIES.length) % MERAK_ENTRIES.length];
    const nextEntry = MERAK_ENTRIES[entry.indexNumber % MERAK_ENTRIES.length];

    const handleToggleBookmark = () => {
      toggleFavorite({
        id: favKey,
        title: entry.name[lang],
        subtitle: `${category ? category[lang] : 'Merak'} · ${entry.clinicalStatus[lang]}`,
        category: 'merak',
        portal: 'merak',
        targetId: conceptSlug
      });
      setFavTick((t) => t + 1);
    };

    return (
      <div className="bg-[#120B18] text-[#F6F1EB] rounded-xl sm:rounded-2xl border border-[#3B264D] p-4 sm:p-8 lg:p-10 space-y-6 overflow-x-hidden min-w-0">
        <PsychopediaQuickNav active="merak" onNavigatePortal={onNavigatePortal} />

        {/* Top Bar: Return to Discovery & Archive + Bookmark */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#3B264D]">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={discoveryHref}
              onClick={(e) => handleLinkClick(e, undefined)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#D4AF63] hover:text-[#E8CC88] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isEn ? 'Return to Curiosity Discovery' : 'Merak Keşif Alanına Dön'}</span>
            </a>
            <span className="text-[#5C4470]" aria-hidden="true">/</span>
            <a
              href={archiveHref}
              onClick={(e) => handleLinkClick(e, 'archive')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8BBD2] hover:text-[#F6F1EB] transition-colors"
            >
              <Library className="w-3.5 h-3.5 text-[#C8A45D]" />
              <span>{isEn ? 'Archive (100)' : 'Arşiv (100)'}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-pressed={saved}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              saved
                ? 'bg-[#D4AF63] text-[#120B18] border-[#D4AF63]'
                : 'bg-[#1A1023] text-[#F6F1EB] border-[#3B264D] hover:border-[#D4AF63]/60'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{saved ? (isEn ? 'Saved' : 'Kaydedildi') : (isEn ? 'Save' : 'Kaydet')}</span>
          </button>
        </div>

        {/* Main Concept Card */}
        <article className="bg-[#1A1023] border border-[#3B264D] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C8BBD2]">
            <span className="font-mono tabular-nums text-[#D4AF63]">
              #{String(entry.indexNumber).padStart(3, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{category ? category[lang] : ''}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#E8CC88]">{entry.clinicalStatus[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] text-[#9E8FB0]">{entry.id}</span>
          </div>

          <div className="space-y-1.5">
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#F6F1EB] [text-wrap:balance]">
              {entry.name[lang]}
            </h1>
            <p className="text-sm text-[#C8BBD2]">
              <span className="text-[#9E8FB0]">
                {isEn ? 'Turkish term:' : 'İngilizce karşılığı:'}
              </span>{' '}
              <span className="text-[#E8CC88] font-medium">{entry.name[otherLang]}</span>
            </p>
          </div>

          <div className="pt-2 border-t border-[#3B264D]/80">
            <p className="text-base sm:text-[17px] leading-relaxed text-[#F6F1EB] max-w-3xl">
              {entry.definition[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#3B264D]/80 text-xs">
            <div>
              <div className="text-[#9E8FB0]">{isEn ? 'Clinical Classification' : 'Klinik Sınıflama'}</div>
              <div className="mt-0.5 font-medium text-[#F6F1EB]">{entry.clinicalStatus[lang]}</div>
            </div>
            <div>
              <div className="text-[#9E8FB0]">{isEn ? 'Review Gate Status' : 'İnceleme Kapısı'}</div>
              <div className="mt-0.5 font-medium text-[#D4AF63]">
                {isEn ? 'Pending Physician Review' : 'Hekim İncelemesi Bekliyor'}
              </div>
            </div>
            <div>
              <div className="text-[#9E8FB0]">{isEn ? 'Source Verification' : 'Kaynak Doğrulaması'}</div>
              <div className="mt-0.5 font-medium text-[#C8BBD2]">
                {entry.sourceVerified
                  ? isEn ? 'Verified' : 'Doğrulandı'
                  : isEn ? 'Bibliographic Located · Unverified' : 'Kayıt Bulundu · Doğrulama Bekliyor'}
              </div>
            </div>
          </div>

          <VerifiedFreshnessTag routePath={currentRoutePath} className="text-[#9E8FB0]" />
        </article>

        {renderEditorialNotice()}

        {/* Relevant Academic Sources (Reusing Academix Citation Components) */}
        <section aria-labelledby="merak-sources-heading" className="bg-[#1A1023] border border-[#3B264D] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="merak-sources-heading" className="font-serif text-lg sm:text-xl font-semibold text-[#F6F1EB]">
                {isEn ? 'Linked Academic Sources' : 'Bağlantılı Akademik Kaynaklar'}
              </h2>
              <p className="text-xs text-[#C8BBD2] mt-0.5">
                {isEn
                  ? 'Bibliographic records linked to this concept. Full-text claim verification remains pending.'
                  : 'Bu kavramla eşleştirilmiş bibliyografik kayıtlar. Tam metin iddia doğrulaması henüz tamamlanmamıştır.'}
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#D4AF63]">
              {sources.length} {isEn ? 'sources' : 'kaynak'}
            </span>
          </div>

          <div className="space-y-3">
            {sources.map((src) => {
              const cite = extractMerakSourceCitationProps(src, lang);
              return (
                <div
                  key={src.id}
                  className="rounded-xl bg-[#F7F4EE] text-[#1C1917] border border-[#C8A45D]/40 p-4 space-y-2.5 min-w-0 overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#5B4112] tabular-nums">
                      [{src.number}] · {src.id}
                    </span>
                    <SourceStatusBadges
                      verificationStatus={cite.verificationStatus}
                      publicationStatus="active"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#1C1917] leading-relaxed break-words">
                    {src.title}
                  </p>
                  <AcademicCitationLinks
                    doi={cite.doi}
                    pmid={cite.pmid}
                    url={cite.url}
                    urlLabel={cite.urlLabel}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Prev / Next Concept Links */}
        <nav
          aria-label={isEn ? 'Adjacent concepts' : 'Önceki ve sonraki kavram'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <a
            href={getRoutePath('merak', undefined, isEn ? prevEntry.slugEn : prevEntry.slugTr, lang)}
            onClick={(e) => handleLinkClick(e, isEn ? prevEntry.slugEn : prevEntry.slugTr)}
            className="flex items-center gap-3 p-4 rounded-xl bg-[#1A1023] border border-[#3B264D] hover:border-[#D4AF63]/60 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-[#D4AF63] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] text-[#9E8FB0]">
                {isEn ? 'Previous Concept' : 'Önceki Kavram'}
              </div>
              <div className="text-sm font-medium text-[#F6F1EB] truncate">
                {prevEntry.name[lang]}
              </div>
            </div>
          </a>
          <a
            href={getRoutePath('merak', undefined, isEn ? nextEntry.slugEn : nextEntry.slugTr, lang)}
            onClick={(e) => handleLinkClick(e, isEn ? nextEntry.slugEn : nextEntry.slugTr)}
            className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#1A1023] border border-[#3B264D] hover:border-[#D4AF63]/60 transition-colors text-right"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-[#9E8FB0]">
                {isEn ? 'Next Concept' : 'Sonraki Kavram'}
              </div>
              <div className="text-sm font-medium text-[#F6F1EB] truncate">
                {nextEntry.name[lang]}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#D4AF63] shrink-0" />
          </a>
        </nav>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 2. COMPACT ARCHIVE (/merak/arsiv | /en/curiosity/archive + crawlable pages)
  // ---------------------------------------------------------------------------
  if (parsedTarget?.kind === 'archive') {
    const pagesArray = Array.from({ length: archivePageCount }, (_, i) => i + 1);

    return (
      <div className="bg-[#120B18] text-[#F6F1EB] rounded-xl sm:rounded-2xl border border-[#3B264D] p-4 sm:p-8 lg:p-10 space-y-6 overflow-x-hidden min-w-0">
        <PsychopediaQuickNav active="merak" onNavigatePortal={onNavigatePortal} />

        {/* Top Navigation: Return to Discovery */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#3B264D]">
          <a
            href={discoveryHref}
            onClick={(e) => handleLinkClick(e, undefined)}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#D4AF63] hover:text-[#E8CC88] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? 'Return to Discovery View' : 'Keşif Ekranına Dön'}</span>
          </a>
          <div className="text-xs font-mono tabular-nums text-[#C8BBD2]">
            {archiveEntries.length} / {MERAK_ENTRIES.length} {isEn ? 'concepts' : 'kavram'}
            <span className="mx-2 text-[#5C4470]">·</span>
            {isEn ? `Page ${currentArchivePage} of ${archivePageCount}` : `Sayfa ${currentArchivePage} / ${archivePageCount}`}
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <MerakOrbitalPsiLogo className="w-12 h-12" />
          <div className="space-y-1">
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#F6F1EB] [text-wrap:balance]">
              {isEn ? 'The Curiosity Archive' : 'Merak Arşivi'}
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BBD2] max-w-2xl">
              {isEn
                ? 'Search bilingual Turkish/English terminology, filter alphabetically, and inspect linked primary sources.'
                : 'Türkçe ve İngilizce terimlerle arayın, alfabetik dizinle süzün ve her kavramın kaynak kayıtlarını inceleyin.'}
            </p>
          </div>
        </div>

        {/* Search + Category Controls */}
        <div className="bg-[#1A1023] border border-[#3B264D] rounded-xl p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-7 relative">
              <Search className="w-4 h-4 text-[#D4AF63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={archiveQuery}
                onChange={(e) => {
                  setArchiveQuery(e.target.value);
                  setFilteredPage(1);
                }}
                placeholder={
                  isEn
                    ? 'Search Turkish or English term (e.g. Capgras, Mitomani, Jamais vu)...'
                    : 'Türkçe veya İngilizce terim ara (örn. Mitomani, Capgras, Jamais vu)...'
                }
                aria-label={isEn ? 'Search Merak archive' : 'Merak arşivinde ara'}
                className="w-full min-h-[42px] pl-10 pr-9 py-2 bg-[#120B18] border border-[#3B264D] rounded-lg text-sm text-[#F6F1EB] placeholder-[#8A799C] focus:outline-none focus:border-[#D4AF63]"
              />
              {archiveQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setArchiveQuery('');
                    setFilteredPage(1);
                  }}
                  aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#9E8FB0] hover:text-[#F6F1EB] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-5">
              <select
                value={archiveCategoryId}
                onChange={(e) => {
                  setArchiveCategoryId(e.target.value);
                  setFilteredPage(1);
                }}
                aria-label={isEn ? 'Filter by category' : 'Kategoriye göre filtrele'}
                className="w-full min-h-[42px] px-3 py-2 bg-[#120B18] border border-[#3B264D] rounded-lg text-sm text-[#F6F1EB] focus:outline-none focus:border-[#D4AF63]"
              >
                <option value="ALL">
                  {isEn ? 'All 10 Domains (100)' : 'Tüm 10 Kategori (100)'}
                </option>
                {MERAK_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.id}. {cat[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Alphabetical Filter */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#3B264D]/70">
            <button
              type="button"
              onClick={() => {
                setArchiveLetter('ALL');
                setFilteredPage(1);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                archiveLetter === 'ALL'
                  ? 'bg-[#D4AF63] text-[#120B18]'
                  : 'bg-[#120B18] text-[#C8BBD2] hover:text-[#F6F1EB] border border-[#3B264D]'
              }`}
            >
              {isEn ? 'All' : 'Tümü'}
            </button>
            {alphabetLetters.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => {
                  setArchiveLetter(letter);
                  setFilteredPage(1);
                }}
                className={`min-w-[30px] px-2 py-1 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                  archiveLetter === letter
                    ? 'bg-[#D4AF63] text-[#120B18] font-semibold'
                    : 'bg-[#120B18] text-[#C8BBD2] hover:text-[#F6F1EB] border border-[#3B264D]'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* 12-Concept Archive Grid (Real HTML links to concept pages) */}
        {visibleArchiveEntries.length === 0 ? (
          <div className="bg-[#1A1023] border border-[#3B264D] rounded-xl p-8 text-center space-y-3">
            <p className="text-sm text-[#C8BBD2]">
              {isEn
                ? 'No concepts matched your current search or alphabetical filter.'
                : 'Arama veya alfabetik filtrenizle eşleşen kavram bulunamadı.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setArchiveQuery('');
                setArchiveLetter('ALL');
                setArchiveCategoryId('ALL');
                setFilteredPage(1);
              }}
              className="px-4 py-2 text-xs font-medium rounded-lg bg-[#D4AF63] text-[#120B18] hover:bg-[#E8CC88] transition-colors cursor-pointer"
            >
              {isEn ? 'Reset Filters' : 'Filtreleri Sıfırla'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleArchiveEntries.map((entry) => {
              const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
              const slug = isEn ? entry.slugEn : entry.slugTr;
              const href = getRoutePath('merak', undefined, slug, lang);
              return (
                <a
                  key={entry.id}
                  href={href}
                  onClick={(e) => handleLinkClick(e, slug)}
                  className="group flex flex-col justify-between bg-[#1A1023] border border-[#3B264D] hover:border-[#D4AF63]/70 hover:bg-[#22152E] rounded-xl p-4 sm:p-5 transition-colors space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[11px] text-[#9E8FB0]">
                      <span className="font-mono tabular-nums text-[#D4AF63]">
                        #{String(entry.indexNumber).padStart(3, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{cat ? cat[lang] : ''}</span>
                    </div>
                    <h2 className="font-serif font-semibold text-base sm:text-lg text-[#F6F1EB] group-hover:text-[#E8CC88] transition-colors leading-snug">
                      {entry.name[lang]}
                    </h2>
                    <p className="text-[11px] text-[#C8A45D] truncate">
                      {entry.name[isEn ? 'tr' : 'en']}
                    </p>
                    <p className="text-xs text-[#C8BBD2] leading-relaxed line-clamp-2">
                      {entry.definition[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#3B264D]/70 text-[11px] text-[#9E8FB0]">
                    <span>{entry.clinicalStatus[lang]}</span>
                    <span className="inline-flex items-center gap-1 text-[#D4AF63] font-medium">
                      <span>{entry.sourceIds.length} {isEn ? 'sources' : 'kaynak'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {/* Crawlable Pagination */}
        {archivePageCount > 1 && (
          <nav
            aria-label={isEn ? 'Archive pagination' : 'Arşiv sayfalama'}
            className="flex flex-wrap items-center justify-between gap-3 pt-2"
          >
            {!isArchiveFiltered ? (
              <>
                <div className="flex flex-wrap items-center gap-1.5">
                  {currentArchivePage > 1 && (
                    <a
                      href={getRoutePath('merak', undefined, getMerakArchiveTargetId(currentArchivePage - 1), lang)}
                      onClick={(e) => handleLinkClick(e, getMerakArchiveTargetId(currentArchivePage - 1))}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1A1023] border border-[#3B264D] hover:border-[#D4AF63]/60 text-xs text-[#F6F1EB] transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 text-[#D4AF63]" />
                      <span>{isEn ? 'Previous' : 'Önceki'}</span>
                    </a>
                  )}
                  {pagesArray.map((pageNum) => {
                    const target = getMerakArchiveTargetId(pageNum);
                    const isCurrent = pageNum === currentArchivePage;
                    return (
                      <a
                        key={pageNum}
                        href={getRoutePath('merak', undefined, target, lang)}
                        onClick={(e) => handleLinkClick(e, target)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`min-w-[34px] px-2.5 py-1.5 text-center rounded-lg font-mono text-xs tabular-nums transition-colors ${
                          isCurrent
                            ? 'bg-[#D4AF63] text-[#120B18] font-semibold'
                            : 'bg-[#1A1023] border border-[#3B264D] text-[#C8BBD2] hover:border-[#D4AF63]/60 hover:text-[#F6F1EB]'
                        }`}
                      >
                        {pageNum}
                      </a>
                    );
                  })}
                  {currentArchivePage < archivePageCount && (
                    <a
                      href={getRoutePath('merak', undefined, getMerakArchiveTargetId(currentArchivePage + 1), lang)}
                      onClick={(e) => handleLinkClick(e, getMerakArchiveTargetId(currentArchivePage + 1))}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1A1023] border border-[#3B264D] hover:border-[#D4AF63]/60 text-xs text-[#F6F1EB] transition-colors"
                    >
                      <span>{isEn ? 'Next' : 'Sonraki'}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#D4AF63]" />
                    </a>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {pagesArray.map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setFilteredPage(pageNum)}
                    className={`min-w-[34px] px-2.5 py-1.5 rounded-lg font-mono text-xs tabular-nums cursor-pointer transition-colors ${
                      pageNum === currentArchivePage
                        ? 'bg-[#D4AF63] text-[#120B18] font-semibold'
                        : 'bg-[#1A1023] border border-[#3B264D] text-[#C8BBD2] hover:border-[#D4AF63]/60'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>
            )}

            <VerifiedFreshnessTag routePath={currentRoutePath} className="text-[#9E8FB0]" />
          </nav>
        )}

        {renderEditorialNotice()}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // 3. DISCOVERY HOME (/merak | /en/curiosity)
  // ---------------------------------------------------------------------------
  const activeCat = MERAK_CATEGORIES_MAP[activeDiscoveryEntry.categoryId];
  const activeSlug = isEn ? activeDiscoveryEntry.slugEn : activeDiscoveryEntry.slugTr;
  const activeConceptHref = getRoutePath('merak', undefined, activeSlug, lang);

  return (
    <div className="bg-[#120B18] text-[#F6F1EB] rounded-xl sm:rounded-2xl border border-[#3B264D] p-4 sm:p-8 lg:p-10 space-y-7 overflow-x-hidden min-w-0">
      <PsychopediaQuickNav active="merak" onNavigatePortal={onNavigatePortal} />

      {/* Masthead with Orbital ψ Logo */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-[#3B264D]">
        <div className="flex items-start sm:items-center gap-4">
          <MerakOrbitalPsiLogo className="w-14 h-14" />
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#D4AF63]">
              TRPSYCH LABS · MIDNIGHT PSYCHOLOGY
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] leading-tight text-[#F6F1EB] [text-wrap:balance]">
              {isEn ? 'MERAK — The Curiosity Lab' : 'MERAK — Zihin ve Psikopatoloji Keşif Alanı'}
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BBD2] max-w-2xl leading-relaxed">
              {isEn
                ? '100 rare syndromes, perceptual phenomena, memory illusions, and cultural psychiatric concepts linked to 62 bibliographic records.'
                : '100 nadir sendrom, algı fenomeni, bellek yanılsaması ve kültürel psikiyatri kavramını 62 akademik kaynak kaydıyla keşfedin.'}
            </p>
          </div>
        </div>

        <a
          href={archiveHref}
          onClick={(e) => handleLinkClick(e, 'archive')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D4AF63] hover:bg-[#E8CC88] text-[#120B18] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <Library className="w-4 h-4" />
          <span>{isEn ? 'Open 100-Concept Archive' : '100 Kavramlık Arşive Git'}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </header>

      {/* Domain Filter Strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setDiscoveryCategoryId('ALL');
            setDiscoveryIdx(0);
          }}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            discoveryCategoryId === 'ALL'
              ? 'bg-[#D4AF63] text-[#120B18] font-semibold'
              : 'bg-[#1A1023] text-[#C8BBD2] border border-[#3B264D] hover:border-[#D4AF63]/60'
          }`}
        >
          {isEn ? 'All Domains (100)' : 'Tüm Alanlar (100)'}
        </button>
        {MERAK_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setDiscoveryCategoryId(cat.id);
              setDiscoveryIdx(0);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              discoveryCategoryId === cat.id
                ? 'bg-[#D4AF63] text-[#120B18] font-semibold'
                : 'bg-[#1A1023] text-[#C8BBD2] border border-[#3B264D] hover:border-[#D4AF63]/60'
            }`}
          >
            {cat[lang]}
          </button>
        ))}
      </div>

      {/* Minimal Interactive Discovery Card */}
      <section aria-label={isEn ? 'Featured concept discovery card' : 'Keşif kartı'}>
        <div className="bg-[#1A1023] border border-[#C8A45D]/40 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C8BBD2]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono tabular-nums text-[#D4AF63]">
                {String(safeDiscoveryIdx + 1).padStart(2, '0')} / {String(discoveryPool.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeCat ? activeCat[lang] : ''}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#E8CC88]">{activeDiscoveryEntry.clinicalStatus[lang]}</span>
            </div>
            <span className="font-mono text-[11px] text-[#9E8FB0]">
              {activeDiscoveryEntry.sourceIds.length} {isEn ? 'sources' : 'kaynak'}
            </span>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#F6F1EB] leading-snug [text-wrap:balance]">
              {activeDiscoveryEntry.name[lang]}
            </h2>
            <p className="text-xs sm:text-sm text-[#C8A45D]">
              {activeDiscoveryEntry.name[isEn ? 'tr' : 'en']}
            </p>
            <p className="text-sm sm:text-base text-[#E3D8CD] leading-relaxed pt-1">
              {activeDiscoveryEntry.definition[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#3B264D]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleStepDiscovery(-1)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#120B18] border border-[#3B264D] hover:border-[#D4AF63]/60 text-xs font-medium text-[#F6F1EB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-[#D4AF63]" />
                <span>{isEn ? 'Previous' : 'Önceki'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleStepDiscovery(1)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#120B18] border border-[#3B264D] hover:border-[#D4AF63]/60 text-xs font-medium text-[#F6F1EB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{isEn ? 'Next' : 'Sonraki'}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF63]" />
              </button>
              <button
                type="button"
                onClick={handleShuffleDiscovery}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#22152E] border border-[#C8A45D]/40 hover:border-[#D4AF63] text-xs font-medium text-[#E8CC88] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{isEn ? 'Random Concept' : 'Rastgele Kavram'}</span>
              </button>
            </div>

            <a
              href={activeConceptHref}
              onClick={(e) => handleLinkClick(e, activeSlug)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D4AF63] hover:bg-[#E8CC88] text-[#120B18] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isEn ? 'Open Concept & Sources' : 'Kavramı ve Kaynakları Aç'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Curated Minimal Preview Shelf (Links directly to Concept Detail Pages) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold text-[#F6F1EB]">
            {isEn ? 'Selected Highlights' : 'Seçili Keşif Kartları'}
          </h2>
          <a
            href={archiveHref}
            onClick={(e) => handleLinkClick(e, 'archive')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#D4AF63] hover:text-[#E8CC88] transition-colors"
          >
            <span>{isEn ? 'Browse all 100 concepts in Archive' : '100 kavramın tamamını Arşivde gör'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {featuredSpotlightEntries.map((item) => {
            const cat = MERAK_CATEGORIES_MAP[item.categoryId];
            const slug = isEn ? item.slugEn : item.slugTr;
            return (
              <a
                key={item.id}
                href={getRoutePath('merak', undefined, slug, lang)}
                onClick={(e) => handleLinkClick(e, slug)}
                className="group bg-[#1A1023] border border-[#3B264D] hover:border-[#D4AF63]/70 hover:bg-[#22152E] rounded-xl p-4 flex flex-col justify-between space-y-3 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] text-[#9E8FB0] truncate">
                    {cat ? cat[lang] : ''}
                  </div>
                  <h3 className="font-serif font-semibold text-base text-[#F6F1EB] group-hover:text-[#E8CC88] transition-colors">
                    {item.name[lang]}
                  </h3>
                  <p className="text-xs text-[#C8BBD2] leading-relaxed line-clamp-2">
                    {item.definition[lang]}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#D4AF63] pt-2 border-t border-[#3B264D]/70">
                  <span>{item.clinicalStatus[lang]}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Compact Archive Card Banner */}
      <section className="bg-[#1A1023] border border-[#C8A45D]/35 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF63]">
            <Compass className="w-3.5 h-3.5" />
            <span>{MERAK_ENTRIES.length} {isEn ? 'CONCEPTS' : 'KAVRAM'} · {MERAK_SOURCES.length} {isEn ? 'SOURCES' : 'KAYNAK'}</span>
          </div>
          <h2 className="font-serif text-lg font-semibold text-[#F6F1EB]">
            {isEn
              ? 'Dedicated Alphabetical & Bilingual Archive'
              : 'Özel Alfabetik ve Çift Dilli Kavram Arşivi'}
          </h2>
          <p className="text-xs text-[#C8BBD2]">
            {isEn
              ? '12 concepts per page, Turkish & English search, alphabetical index, and direct links to every concept.'
              : 'Sayfa başına 12 kavram, Türkçe/İngilizce arama, alfabetik dizin ve her kavrama doğrudan bağlantılar.'}
          </p>
        </div>

        <a
          href={archiveHref}
          onClick={(e) => handleLinkClick(e, 'archive')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#22152E] border border-[#D4AF63]/60 hover:bg-[#D4AF63] hover:text-[#120B18] text-[#E8CC88] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <span>{isEn ? 'Open Archive' : 'Arşivi Aç'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </section>

      <div className="space-y-3">
        {renderEditorialNotice()}
        <VerifiedFreshnessTag routePath={currentRoutePath} className="text-[#9E8FB0]" />
      </div>
    </div>
  );
};
