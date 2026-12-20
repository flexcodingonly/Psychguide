import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Search,
  AlertTriangle,
  Sparkles,
  X
} from 'lucide-react';
import {
  RESEARCH_METHODOLOGY_DATA,
  METHODOLOGY_DOMAIN_LABELS,
  MethodologyDomain
} from '../data/researchMethodologyData';
import { AcademicCitationLinks } from './AcademicCitationBadge';
import { useLanguage } from '../i18n/LanguageContext';
import { ResearchMethodologySvg } from './ScientificVisuals';

export const ResearchMethodologyPanel: React.FC = () => {
  const { isEn } = useLanguage();
  const [domainFilter, setDomainFilter] = useState<'ALL' | MethodologyDomain>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR');
    return RESEARCH_METHODOLOGY_DATA.filter((item) => {
      if (domainFilter !== 'ALL' && item.domain !== domainFilter) return false;
      if (!q) return true;
      const hay = [
        item.titleTr,
        item.titleEn,
        item.definitionTr,
        item.definitionEn,
        item.exampleTr,
        item.exampleEn,
        item.pitfallTr,
        item.pitfallEn,
        ...item.references
      ]
        .join(' ')
        .toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR');
      return hay.includes(q);
    });
  }, [domainFilter, searchQuery, isEn]);

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E9EEF3] pb-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn
                ? `EVIDENCE-BASED MEDICINE & BIOSTATISTICS · ${RESEARCH_METHODOLOGY_DATA.length} CONCEPTS`
                : `KANITA DAYALI TIP & BİYOİSTATİSTİK · ${RESEARCH_METHODOLOGY_DATA.length} KAVRAM`}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn
                ? 'Research Methodology & Critical Appraisal Toolkit'
                : 'Araştırma Metodolojisi & Eleştirel Okuma Rehberi'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
              {isEn
                ? 'Core study designs, risk metrics, statistical fallacies, diagnostic test accuracy, reporting checklists (PRISMA/CONSORT/STROBE/COSMIN/TRIPOD+AI), and bias/certainty appraisal tools (RoB 2, ROBINS-I, QUADAS-2, AMSTAR 2, AGREE II, GRADE, Oxford CEBM).'
                : 'Klinik çalışmaları ve ölçekleri bilimsel eleştirellikle okuyabilmek için çalışma tasarımları, etki büyüklükleri, raporlama standartları (PRISMA/CONSORT/STROBE/COSMIN/TRIPOD+AI) ile yanlılık ve kesinlik araçları (RoB 2, ROBINS-I, QUADAS-2, AMSTAR 2, AGREE II, GRADE, Oxford CEBM).'}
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
                  ? 'Search GRADE, RoB 2, AGREE II, PRISMA...'
                  : 'GRADE, RoB 2, AGREE II, PRISMA ara...'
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

        <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-1">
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
              ? `All (${RESEARCH_METHODOLOGY_DATA.length})`
              : `Tümü (${RESEARCH_METHODOLOGY_DATA.length})`}
          </button>
          {(Object.keys(METHODOLOGY_DOMAIN_LABELS) as MethodologyDomain[]).map((dom) => {
            const count = RESEARCH_METHODOLOGY_DATA.filter((i) => i.domain === dom).length;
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
                {isEn ? METHODOLOGY_DOMAIN_LABELS[dom].en : METHODOLOGY_DOMAIN_LABELS[dom].tr} (
                {count})
              </button>
            );
          })}
        </div>
      </div>

      <ResearchMethodologySvg compact />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3.5 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium border border-[#D5DEE7] inline-flex items-center gap-1">
                  <BarChart3 className="w-3 h-3" />
                  <span>
                    {isEn
                      ? METHODOLOGY_DOMAIN_LABELS[item.domain].en
                      : METHODOLOGY_DOMAIN_LABELS[item.domain].tr}
                  </span>
                </span>
                <span className="text-[#566A77] truncate">{item.references[0]}</span>
              </div>

              <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] leading-snug">
                {isEn ? item.titleEn : item.titleTr}
              </h3>

              <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                {isEn ? item.definitionEn : item.definitionTr}
              </p>

              <div className="p-3 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#2D3E4A] leading-relaxed">
                <strong className="text-[#1B2A41] inline-flex items-center gap-1 mr-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{isEn ? 'Psychiatric Example:' : 'Psikiyatride Örnek:'}</span>
                </strong>
                {isEn ? item.exampleEn : item.exampleTr}
              </div>

              <div className="p-2.5 rounded-xl bg-[#FDF7F2] border border-[#ECD6C4] text-[11px] text-[#5C3A21] flex items-start gap-2 leading-relaxed">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#9C5221]" />
                <span>
                  <strong>{isEn ? 'Common Pitfall: ' : 'Sık Düşülen Tuzak: '}</strong>
                  {isEn ? item.pitfallEn : item.pitfallTr}
                </span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#E9EEF3] space-y-2">
              <div className="text-[11px] text-[#566A77]">
                {item.references.join(' · ')}
              </div>
              {item.links && item.links.length > 0 && (
                <AcademicCitationLinks extraLinks={item.links} />
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
          {isEn
            ? 'No methodology concepts matched your search.'
            : 'Aramanızla eşleşen metodoloji kavramı bulunamadı.'}
        </div>
      )}
    </section>
  );
};
