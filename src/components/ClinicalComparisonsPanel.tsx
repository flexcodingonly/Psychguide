import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Search,
  ChevronRight,
  AlertCircle,
  BookOpen,
  X
} from 'lucide-react';
import {
  CLINICAL_COMPARISONS_DATA,
  COMPARISON_DOMAIN_LABELS,
  ComparisonDomain,
  ClinicalComparisonItem
} from '../data/clinicalComparisonsData';
import { useLanguage } from '../i18n/LanguageContext';

interface ClinicalComparisonsPanelProps {
  onSelectCanonicalLink?: (item: ClinicalComparisonItem) => void;
  initialSearch?: string;
}

export const ClinicalComparisonsPanel: React.FC<ClinicalComparisonsPanelProps> = ({
  onSelectCanonicalLink,
  initialSearch = ''
}) => {
  const { isEn } = useLanguage();
  const [domainFilter, setDomainFilter] = useState<'ALL' | ComparisonDomain>('ALL');
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR');
    return CLINICAL_COMPARISONS_DATA.filter((item) => {
      if (domainFilter !== 'ALL' && item.domain !== domainFilter) return false;
      if (!q) return true;
      const hay = [
        item.titleTr,
        item.titleEn,
        item.entityATr,
        item.entityAEn,
        item.entityBTr,
        item.entityBEn,
        item.overlapTr,
        item.overlapEn,
        ...item.distinctionsTr,
        ...item.distinctionsEn
      ]
        .join(' ')
        .toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR');
      return hay.includes(q);
    });
  }, [domainFilter, searchQuery, isEn]);

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn
                ? `DIFFERENTIAL & CONCEPTUAL COMPARISONS · ${CLINICAL_COMPARISONS_DATA.length} PAIRS`
                : `AYIRICI TANI & KAVRAMSAL KARŞILAŞTIRMALAR · ${CLINICAL_COMPARISONS_DATA.length} BAŞLIK`}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn
                ? 'Look-Alike Conditions & Conceptual Boundaries'
                : 'Birbirine Karıştırılan Tablolar & Kavramsal Sınırlar'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
              {isEn
                ? 'Side-by-side syntheses distinguishing overlapping clinical entities, care roles, psychodynamic concepts, and diagnostic limits—linked directly to canonical guides.'
                : 'Örtüşen klinik tabloları, mesleki rolleri, psikodinamik kavramları ve tanısal sınırları yan yana özetleyen ve ilgili ana rehberlere bağlanan bilimsel karşılaştırma dizini.'}
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#AAB7C4]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Filter comparisons (e.g. panic, bipolar, OCD)...'
                  : 'Karşılaştırma ara (örn. panik, bipolar, OKB)...'
              }
              className="w-full min-h-[40px] pl-8 pr-8 py-2 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-[#566A77] hover:text-[#1B2A41] cursor-pointer"
                aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Domain Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
          <button
            type="button"
            onClick={() => setDomainFilter('ALL')}
            className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              domainFilter === 'ALL'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
            }`}
          >
            {isEn
              ? `All (${CLINICAL_COMPARISONS_DATA.length})`
              : `Tümü (${CLINICAL_COMPARISONS_DATA.length})`}
          </button>
          {(Object.keys(COMPARISON_DOMAIN_LABELS) as ComparisonDomain[]).map((dom) => {
            const count = CLINICAL_COMPARISONS_DATA.filter((i) => i.domain === dom).length;
            const active = domainFilter === dom;
            return (
              <button
                key={dom}
                type="button"
                onClick={() => setDomainFilter(dom)}
                className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                }`}
              >
                {isEn ? COMPARISON_DOMAIN_LABELS[dom].en : COMPARISON_DOMAIN_LABELS[dom].tr} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#566A77]">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium border border-[#D5DEE7] inline-flex items-center gap-1">
                  <ArrowLeftRight className="w-3 h-3" />
                  <span>
                    {isEn
                      ? COMPARISON_DOMAIN_LABELS[item.domain].en
                      : COMPARISON_DOMAIN_LABELS[item.domain].tr}
                  </span>
                </span>
                <span className="truncate">{item.references[0]}</span>
              </div>

              <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] leading-snug">
                {isEn ? item.titleEn : item.titleTr}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                  <div className="font-semibold text-[#1B2A41]">
                    {isEn ? item.entityAEn : item.entityATr}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                  <div className="font-semibold text-[#1B2A41]">
                    {isEn ? item.entityBEn : item.entityBTr}
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#E9EEF3]/60 border border-[#D5DEE7] text-xs text-[#2D3E4A] leading-relaxed">
                <strong className="text-[#0F1C2E]">
                  {isEn ? 'Shared / Overlapping Features: ' : 'Ortak / Örtüşen Özellikler: '}
                </strong>
                {isEn ? item.overlapEn : item.overlapTr}
              </div>

              <ul className="space-y-1.5 text-xs text-[#2D3E4A] leading-relaxed">
                {(isEn ? item.distinctionsEn : item.distinctionsTr).map((d, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#1B2A41] font-bold">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="p-2.5 rounded-xl bg-[#FDF7F2] border border-[#ECD6C4] text-[11px] text-[#5C3A21] flex items-start gap-2 leading-relaxed">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#9C5221]" />
                <span>
                  <strong>{isEn ? 'Clinical Caution: ' : 'Klinik Sınır & Uyarı: '}</strong>
                  {isEn ? item.diagnosticLimitationEn : item.diagnosticLimitationTr}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#D5DEE7] flex items-center justify-between gap-2 text-xs">
              <span className="text-[11px] text-[#566A77] truncate">
                {item.references.join(' · ')}
              </span>
              {onSelectCanonicalLink && (
                <button
                  type="button"
                  onClick={() => onSelectCanonicalLink(item)}
                  className="min-h-[34px] inline-flex items-center gap-1 px-3 py-1.5 bg-[#E9EEF3] hover:bg-[#1B2A41] text-[#1B2A41] hover:text-white rounded-xl font-medium transition-colors shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Open Guide' : 'Rehberi Aç'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
          {isEn
            ? 'No clinical comparisons matched your query.'
            : 'Aramanızla eşleşen karşılaştırma başlığı bulunamadı.'}
        </div>
      )}
    </section>
  );
};
