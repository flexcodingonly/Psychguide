import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownAZ,
  ArrowUpAZ,
  ArrowUpRight,
  Brain,
  ChevronDown,
  ChevronUp,
  Search,
  X
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/navigation';
import { addRecentlyViewed } from '../utils/userPreferences';
import {
  PHENOMENA_CATEGORIES,
  PHENOMENA_CATEGORIES_MAP,
  PHENOMENA_STANDALONE_TERMS,
  PHENOMENA_TERMS,
  type PhenomenaCategoryId,
  findPhenomenaStandaloneBySlug,
  getPhenomenaSecondaryLabel,
  getPhenomenaStandaloneSummary,
  getPhenomenaTermLabel,
  resolvePhenomenaLinkedTarget,
  searchPhenomenaTerms
} from '../data/phenomenaData';
import {
  getExisting20ForPhenomenaId,
  getRare25CrossLinksForPhenomenaCategory
} from '../data/psychopediaAddendumData';
import { PsychopediaDisplay } from './PsychopediaDisplay';
import { PremiumTermPage, type PremiumTermCrossLink } from './PremiumTermPage';

interface PhenomenaViewProps {
  initialTarget?: string;
  onSyncTarget?: (target: string | undefined) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

export const PhenomenaView: React.FC<PhenomenaViewProps> = ({
  initialTarget,
  onSyncTarget,
  onNavigatePortal
}) => {
  const { lang, isEn } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<PhenomenaCategoryId | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [expandedTermId, setExpandedTermId] = useState<string | null>(null);

  const standaloneTerm = useMemo(
    () => (initialTarget ? findPhenomenaStandaloneBySlug(initialTarget) : undefined),
    [initialTarget]
  );

  useEffect(() => {
    if (!standaloneTerm) return;
    const cat = PHENOMENA_CATEGORIES_MAP[standaloneTerm.categoryId];
    addRecentlyViewed({
      id: `phenomena-${standaloneTerm.id}`,
      title: getPhenomenaTermLabel(standaloneTerm, lang),
      subtitle: `${isEn ? cat.nameEn : cat.nameTr} · Phenomena`,
      category: 'merak',
      portal: 'phenomena',
      targetId: standaloneTerm.id
    });
  }, [standaloneTerm, lang, isEn]);

  const navigatePhenomenaTarget = (nextTarget: string | undefined) => {
    if (onSyncTarget) {
      onSyncTarget(nextTarget);
    } else {
      onNavigatePortal('phenomena', undefined, nextTarget);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
      }
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const term of PHENOMENA_TERMS) {
      counts[term.categoryId] = (counts[term.categoryId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleTerms = useMemo(
    () => searchPhenomenaTerms(query, selectedCategory, lang, sortDirection),
    [query, selectedCategory, lang, sortDirection]
  );

  const handleLinkedClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    portal: UserPortalMode,
    targetId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (portal === 'phenomena' && onSyncTarget) {
      navigatePhenomenaTarget(targetId);
      return;
    }
    onNavigatePortal(portal, undefined, targetId);
  };

  if (standaloneTerm) {
    const cat = PHENOMENA_CATEGORIES_MAP[standaloneTerm.categoryId];
    const summary = getPhenomenaStandaloneSummary(standaloneTerm, lang);
    const addendum = getExisting20ForPhenomenaId(standaloneTerm.id);
    const relatedCandidates = getRare25CrossLinksForPhenomenaCategory(standaloneTerm.categoryId).slice(0, 4);
    const standaloneIdx = PHENOMENA_STANDALONE_TERMS.findIndex((t) => t.id === standaloneTerm.id);
    const prevTerm =
      PHENOMENA_STANDALONE_TERMS[
        (standaloneIdx - 1 + PHENOMENA_STANDALONE_TERMS.length) % PHENOMENA_STANDALONE_TERMS.length
      ];
    const nextTerm =
      PHENOMENA_STANDALONE_TERMS[(standaloneIdx + 1) % PHENOMENA_STANDALONE_TERMS.length];

    const crossLinks: PremiumTermCrossLink[] = relatedCandidates.map((cand) => {
      if (cand.canonicalOverlapAz) {
        const azTarget = isEn
          ? `symptoms/${cand.canonicalOverlapAz.slugEn}`
          : `belirtiler/${cand.canonicalOverlapAz.slugTr}`;
        return {
          label: cand.name[lang],
          href: getRoutePath('patient', undefined, azTarget, lang),
          portal: 'patient',
          targetId: azTarget
        };
      }
      const candSlug = isEn ? cand.slugEn : cand.slugTr;
      return {
        label: cand.name[lang],
        href: getRoutePath('merak', undefined, candSlug, lang),
        portal: 'merak',
        targetId: candSlug
      };
    });

    const routePath = getRoutePath('phenomena', undefined, standaloneTerm.id, lang);

    return (
      <div className="space-y-6">
        <PremiumTermPage
          lang={lang}
          collectionLabel="PSYCHOPEDIA / PHENOMENA"
          domainLabel={isEn ? cat.nameEn : cat.nameTr}
          classificationLabel={summary.classificationLabel}
          reviewStatusLabel={
            isEn ? 'Under Development · Pending Physician Review' : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'
          }
          indexCode={`PH-${String(standaloneIdx + 1).padStart(2, '0')}`}
          title={getPhenomenaTermLabel(standaloneTerm, lang)}
          counterpartTitle={getPhenomenaSecondaryLabel(standaloneTerm, lang)}
          aliases={standaloneTerm.aliases}
          summaryParagraphs={summary.summaryParagraphs}
          framingHeading={summary.framingHeading}
          framingBody={summary.framingBody}
          addendum={
            addendum
              ? {
                  heading: isEn
                    ? 'Clinical & Differential Addendum'
                    : 'Klinik ve Ayırıcı Değerlendirme Notu',
                  badge: isEn ? 'Editorial draft · Pending review' : 'Editoryal taslak · İnceleme bekliyor',
                  query: isEn ? addendum.plainLanguageQueryEn : addendum.plainLanguageQueryTr,
                  body: isEn ? addendum.proposedAddendumEn : addendum.proposedAddendumTr
                }
              : undefined
          }
          crossLinks={crossLinks}
          emptyReferencesNote={summary.emptyReferencesNote}
          editorialNotice={
            isEn
              ? 'This conceptual reference entry is publicly available for educational clarity and differential awareness; formal physician verification and dedicated primary citations are pending.'
              : 'Bu kavramsal başvuru maddesi bilgilendirme ve ayırıcı çerçeve amacıyla erişime açıktır; hekim incelemesi ve özgül birincil kaynak doğrulaması geliştirme aşamasındadır.'
          }
          routePath={routePath}
          bookmarkConfig={{
            id: `phenomena-${standaloneTerm.id}`,
            title: getPhenomenaTermLabel(standaloneTerm, lang),
            subtitle: `${isEn ? cat.nameEn : cat.nameTr} · Phenomena`,
            portal: 'phenomena',
            targetId: standaloneTerm.id
          }}
          breadcrumbs={[
            {
              label: isEn ? 'Return to Phenomena Directory' : 'Phenomena Dizinine Dön',
              href: getRoutePath('phenomena', undefined, undefined, lang),
              onNavigate: () => navigatePhenomenaTarget(undefined)
            },
            {
              label: 'Psychopedia',
              href: getRoutePath('psychopedia', undefined, undefined, lang),
              onNavigate: () => onNavigatePortal('psychopedia')
            }
          ]}
          prevLink={{
            label: getPhenomenaTermLabel(prevTerm, lang),
            href: getRoutePath('phenomena', undefined, prevTerm.id, lang),
            onNavigate: () => navigatePhenomenaTarget(prevTerm.id)
          }}
          nextLink={{
            label: getPhenomenaTermLabel(nextTerm, lang),
            href: getRoutePath('phenomena', undefined, nextTerm.id, lang),
            onNavigate: () => navigatePhenomenaTarget(nextTerm.id)
          }}
          onNavigatePortal={onNavigatePortal}
        />

        <PsychopediaDisplay
          context="phenomena_directory"
          active="phenomena"
          tone="dark"
          onNavigatePortal={onNavigatePortal}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#10292C] text-[#D5E9E3] rounded-xl sm:rounded-2xl border border-[#305354] ring-1 ring-inset ring-white/[0.04] p-4 sm:p-8 lg:p-10 space-y-7 overflow-x-hidden min-w-0">
      {/* Context-Aware Compact Psychopedia Strip */}
      <PsychopediaDisplay context="phenomena_directory" active="phenomena" onNavigatePortal={onNavigatePortal} />

      {/* Masthead */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#305354]">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#183B3D] border border-[#305354] flex items-center justify-center text-[#A3C9C1] shrink-0">
            <Brain className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#A3C9C1]">
              PSYCHOPEDIA / PHENOMENA
            </div>
            <h1 className="font-serif font-semibold text-3xl sm:text-4xl text-[#D5E9E3] leading-tight">
              Phenomena
            </h1>
            <p className="text-sm sm:text-base text-[#A3C6BF] leading-relaxed">
              {isEn ? 'Beyond the familiar mind.' : 'Alışılmış zihnin ötesinde.'}
            </p>
          </div>
        </div>

        <div className="text-xs font-mono tabular-nums text-[#A3C6BF] shrink-0">
          {PHENOMENA_CATEGORIES.length} {isEn ? 'domains' : 'alan'}
        </div>
      </header>

      {/* Subtle Academic Scope Notice */}
      <p className="text-xs text-[#A3C6BF] border-b border-[#305354]/70 pb-4 leading-relaxed">
        {isEn
          ? 'Conceptual and phenomenological directory for clinical curiosity, distinct from formal psychiatric diagnoses.'
          : 'Resmî psikiyatrik tanı listesi değil; algısal, bilişsel, uyku ve kültürel fenomenleri incelemeye yönelik kavramsal dizindir.'}
      </p>

      {/* Search + Alphabetical Sort */}
      <section aria-label={isEn ? 'Filter and sort' : 'Arama ve sıralama'} className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 flex items-center bg-[#183B3D] border border-[#305354] focus-within:border-[#A3C9C1] rounded-xl px-3.5 transition-colors">
            <Search className="w-4 h-4 text-[#A3C9C1] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn ? 'Filter Phenomena index...' : 'Phenomena dizininde filtrele...'
              }
              aria-label={isEn ? 'Filter Phenomena index' : 'Phenomena dizininde ara'}
              className="w-full min-h-[44px] px-3 bg-transparent text-sm text-[#D5E9E3] placeholder-[#A3C6BF] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center text-[#A3C6BF] hover:text-[#D5E9E3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
            aria-label={isEn ? 'Toggle alphabetical sort' : 'Alfabetik sıralamayı değiştir'}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#183B3D] hover:bg-[#28585A] border border-[#305354] inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#D5E9E3] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
          >
            {sortDirection === 'asc' ? (
              <ArrowDownAZ className="w-4 h-4 text-[#A3C9C1]" />
            ) : (
              <ArrowUpAZ className="w-4 h-4 text-[#A3C9C1]" />
            )}
            <span>{sortDirection === 'asc' ? 'A–Z' : 'Z–A'}</span>
          </button>

          {selectedCategory !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#28585A] hover:bg-[#305354] border border-[#A3C9C1]/40 text-xs sm:text-sm font-medium text-[#D5E9E3] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
            >
              {isEn ? 'All Domains' : 'Tüm Alanlar'}
            </button>
          )}
        </div>

        {/* 8 Category Cards (2-col mobile grid, 4-col desktop) */}
        <div
          role="group"
          aria-label={isEn ? 'Phenomena domains' : 'Phenomena kategorileri'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
        >
          {PHENOMENA_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat.id ? 'ALL' : cat.id))
                }
                className={`min-h-[82px] text-left rounded-xl p-3.5 sm:p-4 border transition-colors cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1] ${
                  isSelected
                    ? 'bg-[#28585A] border-[#A3C9C1] text-[#D5E9E3]'
                    : 'bg-[#183B3D] hover:bg-[#20484A] border-[#305354] text-[#D5E9E3]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-serif font-semibold text-sm sm:text-[15px] leading-snug text-[#D5E9E3]">
                    {isEn ? cat.nameEn : cat.nameTr}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#A3C9C1] shrink-0">
                    {count}
                  </span>
                </div>
                <span className="text-[11px] leading-snug text-[#A3C6BF] line-clamp-2">
                  {isEn ? cat.subtitleEn : cat.subtitleTr}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Term Directory */}
      <section aria-label={isEn ? 'Phenomena term inventory' : 'Phenomena terim dizini'} className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#A3C6BF] pb-1">
          <span>
            {selectedCategory === 'ALL'
              ? isEn
                ? 'All Domains'
                : 'Tüm Alanlar'
              : isEn
              ? PHENOMENA_CATEGORIES_MAP[selectedCategory].nameEn
              : PHENOMENA_CATEGORIES_MAP[selectedCategory].nameTr}
          </span>
          <span className="font-mono tabular-nums">
            {visibleTerms.length} / {PHENOMENA_TERMS.length}
          </span>
        </div>

        {visibleTerms.length === 0 ? (
          <div className="bg-[#183B3D] border border-[#305354] rounded-xl p-6 text-center text-sm text-[#A3C6BF]">
            {isEn
              ? 'No matching concept names in this filter.'
              : 'Bu filtreyle eşleşen kavram adı bulunamadı.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleTerms.map((term) => {
              const primaryName = getPhenomenaTermLabel(term, lang);
              const secondaryName = getPhenomenaSecondaryLabel(term, lang);
              const cat = PHENOMENA_CATEGORIES_MAP[term.categoryId];
              const linked = resolvePhenomenaLinkedTarget(term, lang);
              const addendum = getExisting20ForPhenomenaId(term.id);
              const relatedCandidates = getRare25CrossLinksForPhenomenaCategory(term.categoryId).slice(0, 2);
              const isExpanded = expandedTermId === term.id;
              const destinationPortal: UserPortalMode = linked ? linked.portal : 'phenomena';
              const destinationTargetId = linked ? linked.targetId : term.id;
              const destinationHref = getRoutePath(destinationPortal, undefined, destinationTargetId, lang);

              return (
                <div
                  key={term.id}
                  className={`rounded-xl border transition-colors ${
                    isExpanded
                      ? 'bg-[#1D4446] border-[#A3C9C1]'
                      : 'bg-[#183B3D] hover:bg-[#1E4749] border-[#305354]'
                  }`}
                >
                  <div className="min-h-[68px] px-4 py-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedTermId((prev) => (prev === term.id ? null : term.id))}
                      className="flex-1 min-w-0 text-left flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-sm sm:text-[15px] font-medium text-[#D5E9E3] leading-snug">
                          {primaryName}
                        </div>
                        <div className="text-xs text-[#A3C6BF] truncate">
                          {isEn ? cat.nameEn : cat.nameTr} · {secondaryName}
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#A3C9C1] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#A3C9C1] shrink-0" />
                      )}
                    </button>

                    <a
                      href={destinationHref}
                      onClick={(e) => handleLinkedClick(e, destinationPortal, destinationTargetId)}
                      aria-label={`${primaryName} — ${
                        linked
                          ? isEn
                            ? 'Open linked entry'
                            : 'Bağlantılı maddeyi aç'
                          : isEn
                          ? 'Open concept page'
                          : 'Kavram sayfasını aç'
                      }`}
                      className="min-h-[40px] min-w-[40px] rounded-lg bg-[#10292C] hover:bg-[#28585A] border border-[#305354] hover:border-[#A3C9C1] inline-flex items-center justify-center text-[#A3C9C1] shrink-0 transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-3 border-t border-[#305354]/80 space-y-3 text-xs">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#A3C6BF]">
                        <span className="px-2 py-0.5 rounded bg-[#10292C] border border-[#305354] text-[#D5E9E3]">
                          {linked
                            ? isEn
                              ? 'Linked reference entry'
                              : 'Bağlantılı kaynak maddesi'
                            : isEn
                            ? 'Descriptive phenomenon · Under development'
                            : 'Fenomenolojik kavram · Geliştiriliyor'}
                        </span>
                        {term.aliases && term.aliases.length > 0 && (
                          <span className="truncate">
                            {isEn ? 'Also searched as:' : 'Alternatif ifadeler:'}{' '}
                            {term.aliases.join(', ')}
                          </span>
                        )}
                      </div>

                      {addendum ? (
                        <div className="rounded-lg bg-[#10292C]/80 border border-[#305354] p-3 space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="font-semibold text-[#A3C9C1]">
                              {isEn ? addendum.plainLanguageQueryEn : addendum.plainLanguageQueryTr}
                            </span>
                            <span className="text-[#A3C6BF]">
                              {isEn ? 'Editorial draft' : 'Editoryal taslak'}
                            </span>
                          </div>
                          <p className="text-xs text-[#D5E9E3] leading-relaxed">
                            {isEn ? addendum.proposedAddendumEn : addendum.proposedAddendumTr}
                          </p>
                        </div>
                      ) : (
                        <p className="text-[#D5E9E3]/90 leading-relaxed">
                          {isEn ? cat.subtitleEn : cat.subtitleTr}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <a
                          href={destinationHref}
                          onClick={(e) => handleLinkedClick(e, destinationPortal, destinationTargetId)}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#A3C9C1] hover:bg-[#D5E9E3] text-[#10292C] font-semibold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>{isEn ? 'Read More' : 'Daha Fazla Oku'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        {relatedCandidates.map((cand) => {
                          if (cand.canonicalOverlapAz) {
                            const azTarget = isEn
                              ? `symptoms/${cand.canonicalOverlapAz.slugEn}`
                              : `belirtiler/${cand.canonicalOverlapAz.slugTr}`;
                            return (
                              <a
                                key={cand.id}
                                href={getRoutePath('patient', undefined, azTarget, lang)}
                                onClick={(e) => handleLinkedClick(e, 'patient', azTarget)}
                                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#10292C] hover:bg-[#28585A] border border-[#305354] text-[#D5E9E3] inline-flex items-center gap-1.5 transition-colors"
                              >
                                <span>{cand.name[lang]}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#A3C9C1]" />
                              </a>
                            );
                          }
                          const candSlug = isEn ? cand.slugEn : cand.slugTr;
                          return (
                            <a
                              key={cand.id}
                              href={getRoutePath('merak', undefined, candSlug, lang)}
                              onClick={(e) => handleLinkedClick(e, 'merak', candSlug)}
                              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#10292C] hover:bg-[#28585A] border border-[#305354] text-[#D5E9E3] inline-flex items-center gap-1.5 transition-colors"
                            >
                              <span>{cand.name[lang]}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#A3C9C1]" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

