import React, { useMemo, useState } from 'react';
import {
  ArrowDownAZ,
  ArrowUpAZ,
  ArrowUpRight,
  Brain,
  Search,
  X
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/navigation';
import {
  PHENOMENA_CATEGORIES,
  PHENOMENA_CATEGORIES_MAP,
  PHENOMENA_TERMS,
  type PhenomenaCategoryId,
  getPhenomenaSecondaryLabel,
  getPhenomenaTermLabel,
  resolvePhenomenaLinkedTarget,
  searchPhenomenaTerms
} from '../data/phenomenaData';
import { PsychopediaDisplay } from './PsychopediaDisplay';

interface PhenomenaViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

export const PhenomenaView: React.FC<PhenomenaViewProps> = ({ onNavigatePortal }) => {
  const { lang, isEn } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<PhenomenaCategoryId | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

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
    targetId: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePortal(portal, undefined, targetId);
  };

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
            <p className="text-sm sm:text-base text-[#8CB5AE] leading-relaxed">
              {isEn ? 'Beyond the familiar mind.' : 'Alışılmış zihnin ötesinde.'}
            </p>
          </div>
        </div>

        <div className="text-xs font-mono tabular-nums text-[#8CB5AE] shrink-0">
          {PHENOMENA_TERMS.length} {isEn ? 'indexed concepts' : 'kayıtlı kavram'} ·{' '}
          {PHENOMENA_CATEGORIES.length} {isEn ? 'domains' : 'alan'}
        </div>
      </header>

      {/* Subtle Academic Scope Notice */}
      <p className="text-xs text-[#8CB5AE] border-b border-[#305354]/70 pb-4 leading-relaxed">
        {isEn
          ? 'This is an initial editorial inventory, not a list of recognized psychiatric diagnoses.'
          : 'Bu bölüm, resmî bir psikiyatrik tanı listesi değil; editoryal kapsam planlamasına yönelik başlangıç dizinidir.'}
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
              className="w-full min-h-[44px] px-3 bg-transparent text-sm text-[#D5E9E3] placeholder-[#8CB5AE] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-[#8CB5AE] hover:text-[#D5E9E3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
            aria-label={isEn ? 'Toggle alphabetical sort' : 'Alfabetik sıralamayı değiştir'}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#183B3D] hover:bg-[#28585A] border border-[#305354] inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#D5E9E3] transition-colors cursor-pointer shrink-0"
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
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#28585A] hover:bg-[#305354] border border-[#A3C9C1]/40 text-xs sm:text-sm font-medium text-[#D5E9E3] transition-colors cursor-pointer shrink-0"
            >
              {isEn ? `All Domains (${PHENOMENA_TERMS.length})` : `Tümü (${PHENOMENA_TERMS.length})`}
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
                <span className="text-[11px] leading-snug text-[#8CB5AE] line-clamp-2">
                  {isEn ? cat.subtitleEn : cat.subtitleTr}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Term Directory */}
      <section aria-label={isEn ? 'Phenomena term inventory' : 'Phenomena terim dizini'} className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#8CB5AE] pb-1">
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
          <div className="bg-[#183B3D] border border-[#305354] rounded-xl p-6 text-center text-sm text-[#8CB5AE]">
            {isEn
              ? 'No matching concept names in this filter.'
              : 'Bu filtreyle eşleşen kavram adı bulunamadı.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {visibleTerms.map((term) => {
              const primaryName = getPhenomenaTermLabel(term, lang);
              const secondaryName = getPhenomenaSecondaryLabel(term, lang);
              const cat = PHENOMENA_CATEGORIES_MAP[term.categoryId];
              const linked = resolvePhenomenaLinkedTarget(term, lang);

              if (linked) {
                const href = getRoutePath(linked.portal, undefined, linked.targetId, lang);
                return (
                  <a
                    key={term.id}
                    href={href}
                    onClick={(e) => handleLinkedClick(e, linked.portal, linked.targetId)}
                    className="group min-h-[68px] rounded-xl bg-[#183B3D] hover:bg-[#28585A] border border-[#305354] hover:border-[#A3C9C1]/70 px-4 py-3 flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3C9C1]"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-sm sm:text-[15px] font-medium text-[#D5E9E3] leading-snug">
                        {primaryName}
                      </div>
                      <div className="text-xs text-[#8CB5AE] truncate">
                        {isEn ? cat.nameEn : cat.nameTr} · {secondaryName}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#A3C9C1] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                  </a>
                );
              }

              return (
                <div
                  key={term.id}
                  className="min-h-[68px] rounded-xl bg-[#183B3D]/70 border border-[#305354]/80 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-sm sm:text-[15px] font-medium text-[#D5E9E3] leading-snug">
                      {primaryName}
                    </div>
                    <div className="text-xs text-[#8CB5AE] truncate">
                      {isEn ? cat.nameEn : cat.nameTr} · {secondaryName}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
