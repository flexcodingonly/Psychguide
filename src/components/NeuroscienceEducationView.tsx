import React, { useMemo, useState } from 'react';
import {
  Brain,
  Search,
  Box,
  AlertCircle,
  Sparkles,
  X
} from 'lucide-react';
import {
  NEUROSCIENCE_CONCEPTS_DATA,
  NEUROSCIENCE_DOMAIN_LABELS,
  NEUROSCIENCE_EVIDENCE_LABELS,
  NeuroscienceDomain
} from '../data/neuroscienceEducationData';
import { useLanguage } from '../i18n/LanguageContext';
import { NeuralCircuitDiagramSvg, NeurotransmitterPathwaySvg } from './ScientificVisuals';

interface NeuroscienceEducationViewProps {
  onOpenLabModule?: (module: 'synapse' | 'dopamine' | 'fear' | 'plasticity' | 'circadian') => void;
}

export const NeuroscienceEducationView: React.FC<NeuroscienceEducationViewProps> = ({
  onOpenLabModule
}) => {
  const { isEn } = useLanguage();
  const [domainFilter, setDomainFilter] = useState<'ALL' | NeuroscienceDomain>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR');
    return NEUROSCIENCE_CONCEPTS_DATA.filter((item) => {
      if (domainFilter !== 'ALL' && item.domain !== domainFilter) return false;
      if (!q) return true;
      const hay = [
        item.titleTr,
        item.titleEn,
        item.summaryTr,
        item.summaryEn,
        item.clinicalLinkTr,
        item.clinicalLinkEn,
        ...item.references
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
                ? `NEUROSCIENCE & SCIENTIFIC EDUCATION · ${NEUROSCIENCE_CONCEPTS_DATA.length} MODULES`
                : `NÖROBİLİM & BİLİMSEL EĞİTİM · ${NEUROSCIENCE_CONCEPTS_DATA.length} KAVRAM`}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn
                ? 'Circuits, Plasticity, Computation & Biomarker Boundaries'
                : 'Nöral Devreler, Plastisite & Bilimsel Sınırlar'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
              {isEn
                ? 'Explains brain circuits, neurotransmitters, circadian clocks, and computational frameworks while separating established neurobiology from correlational neuroimaging and debunking simplistic chemical-imbalance myths.'
                : 'Beyin ağlarını, nörotransmitter sistemlerini, plastisiteyi ve sirkadiyen saatleri basitleştirilmiş "tek kimyasal eksikliği" mitinden uzak bilimsel doğrulukla özetler; kanıt düzeyini şeffaf biçimde ayırır.'}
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
                  ? 'Search circuit, BDNF, dopamine, fMRI...'
                  : 'Devre, BDNF, dopamin, qEEG ara...'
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

        {/* Domain Filter Bar */}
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
              ? `All (${NEUROSCIENCE_CONCEPTS_DATA.length})`
              : `Tümü (${NEUROSCIENCE_CONCEPTS_DATA.length})`}
          </button>
          {(Object.keys(NEUROSCIENCE_DOMAIN_LABELS) as NeuroscienceDomain[]).map((dom) => {
            const count = NEUROSCIENCE_CONCEPTS_DATA.filter((i) => i.domain === dom).length;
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
                {isEn ? NEUROSCIENCE_DOMAIN_LABELS[dom].en : NEUROSCIENCE_DOMAIN_LABELS[dom].tr} (
                {count})
              </button>
            );
          })}
        </div>
      </div>

      {(domainFilter === 'ALL' || domainFilter === 'circuits_networks' || domainFilter === 'neurotransmitters_receptors') && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {(domainFilter === 'ALL' || domainFilter === 'circuits_networks') && (
            <NeuralCircuitDiagramSvg compact />
          )}
          {(domainFilter === 'ALL' || domainFilter === 'neurotransmitters_receptors') && (
            <NeurotransmitterPathwaySvg compact />
          )}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const ev = NEUROSCIENCE_EVIDENCE_LABELS[item.evidenceLevel];
          return (
            <article
              key={item.id}
              className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3.5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium border border-[#D5DEE7] inline-flex items-center gap-1">
                    <Brain className="w-3 h-3" />
                    <span>
                      {isEn
                        ? NEUROSCIENCE_DOMAIN_LABELS[item.domain].en
                        : NEUROSCIENCE_DOMAIN_LABELS[item.domain].tr}
                    </span>
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-[#F7F8F6] text-[#4E616E] border border-[#D5DEE7] font-mono text-[10px]">
                    {isEn ? ev.en : ev.tr}
                  </span>
                </div>

                <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] leading-snug">
                  {isEn ? item.titleEn : item.titleTr}
                </h3>

                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {isEn ? item.summaryEn : item.summaryTr}
                </p>

                <div className="p-3 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#2D3E4A] leading-relaxed">
                  <strong className="text-[#1B2A41] inline-flex items-center gap-1 mr-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{isEn ? 'Clinical Relevance:' : 'Klinik Bağlantı:'}</span>
                  </strong>
                  {isEn ? item.clinicalLinkEn : item.clinicalLinkTr}
                </div>

                <div className="p-2.5 rounded-xl bg-[#FDF7F2] border border-[#ECD6C4] text-[11px] text-[#5C3A21] flex items-start gap-2 leading-relaxed">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#9C5221]" />
                  <span>
                    <strong>{isEn ? 'Scientific Boundary: ' : 'Bilimsel Sınır: '}</strong>
                    {isEn ? item.scientificLimitationEn : item.scientificLimitationTr}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#D5DEE7] flex items-center justify-between gap-2 text-xs">
                <span className="text-[11px] text-[#566A77] truncate">
                  {item.references.join(' · ')}
                </span>
                {item.relatedLabModule && onOpenLabModule && (
                  <button
                    type="button"
                    onClick={() => onOpenLabModule(item.relatedLabModule!)}
                    className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-xl font-medium transition-colors shrink-0 cursor-pointer"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Open 3D Lab' : '3D Labı Aç'}</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
          {isEn
            ? 'No neuroscience modules matched your search.'
            : 'Aramanızla eşleşen nörobilim modülü bulunamadı.'}
        </div>
      )}
    </section>
  );
};
