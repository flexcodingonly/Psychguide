import React, { useState } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  Search,
  Compass,
  BookOpen
} from 'lucide-react';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { AcademicReference } from '../types';
import { OfficialGuidelinesMatrix } from './OfficialGuidelinesMatrix';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ACADEMIC_REFERENCES_DATA_EN,
  REFERENCE_CATEGORY_EN
} from '../i18n/enOfficialRegistryAndRefs';

const EN_REF_CATEGORIES: Record<string, string> = {
  Hepsi: 'All',
  ...REFERENCE_CATEGORY_EN
};

interface AcademicReferencesViewProps {
  initialViewMode?: 'guidelines_matrix' | 'textbooks';
}

export const AcademicReferencesView: React.FC<AcademicReferencesViewProps> = ({
  initialViewMode = 'guidelines_matrix'
}) => {
  const { isEn } = useLanguage();
  const references = isEn ? ACADEMIC_REFERENCES_DATA_EN : ACADEMIC_REFERENCES_DATA;
  const [viewMode, setViewMode] = useState<'guidelines_matrix' | 'textbooks'>(initialViewMode);
  const [categoryFilter, setCategoryFilter] = useState<string>('Hepsi');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['Hepsi', ...Array.from(new Set(references.map(r => r.category)))];

  const filteredReferences = references.filter(ref => {
    const matchesCategory = categoryFilter === 'Hepsi' || ref.category === categoryFilter;
    const matchesSearch =
      ref.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.relevance.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyCitation = async (ref: AcademicReference) => {
    const note = isEn
      ? 'Note: Verify primary publications and latest revisions via official publisher/DOI links.'
      : 'Not: Birincil yayın ve güncel revizyonlar resmi yayıncı/DOI bağlantısından doğrulanmalıdır.';
    const citation = `${ref.authors} (${ref.year}). ${ref.title}. ${ref.journalOrPublisher}. ${ref.doiOrLink || ''}\n${note}`;
    await copyToClipboard(citation);
    setCopiedId(ref.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-5">
      {/* Primary Section Mode Selector */}
      <div className="bg-white p-1.5 rounded-xl border border-[#D5DEE7] flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setViewMode('guidelines_matrix')}
          className={`flex-1 min-w-[200px] min-h-[42px] flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'guidelines_matrix'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <Compass className="w-4 h-4 shrink-0" />
          <span>{isEn ? '1. Which Disorder, Which Guideline?' : '1. Hangi Hastalık Hangi Kılavuz?'}</span>
          <span className={`text-[11px] font-mono hidden sm:inline ${
            viewMode === 'guidelines_matrix' ? 'text-white/80' : 'text-[#566A77]'
          }`}>
            · CANMAT / APA / NICE
          </span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('textbooks')}
          className={`flex-1 min-w-[200px] min-h-[42px] flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'textbooks'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>{isEn ? '2. Core Textbooks & Landmark Trials' : '2. Temel Kaynakça & Dönüm Noktası Çalışmalar'}</span>
          <span className={`text-[11px] font-mono hidden sm:inline ${
            viewMode === 'textbooks' ? 'text-white/80' : 'text-[#566A77]'
          }`}>
            · Maudsley / Stahl / STAR*D
          </span>
        </button>
      </div>

      {/* View 1: Official International Guidelines Matrix */}
      {viewMode === 'guidelines_matrix' && (
        <OfficialGuidelinesMatrix />
      )}

      {/* View 2: Clean Academic Bibliography */}
      {viewMode === 'textbooks' && (
        <div className="space-y-6">
          <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-4 py-3 text-xs text-[#3B4E5C] leading-relaxed">
            <strong className="text-[#0F1C2E]">
              {isEn ? 'Academic Source Verification Notice:' : 'Akademik Kaynak Doğrulama Notu:'}
            </strong>{' '}
            {isEn
              ? 'Listed textbooks, guidelines, and landmark trials summarize primary psychiatric literature. In clinical care, always verify current editions and national prescribing regulations independently.'
              : 'Listelenen ders kitapları, kılavuzlar ve dönüm noktası çalışmalar birincil literatür özetleridir. Klinik uygulamada en güncel sürüm ve ulusal ruhsat/KÜB koşulları hekim tarafından ayrıca kontrol edilmelidir.'}
          </div>

          {/* Filter and Search Bar */}
          <div className="bg-white p-4 border border-[#D5DEE7] flex flex-col sm:flex-row gap-3 items-center justify-between rounded-2xl">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#AAB7C4] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? 'Search author, title, or trial (STAR*D, Maudsley)...' : 'Yazar, başlık veya çalışma ara (STAR*D, Maudsley)...'}
                className="w-full min-h-[40px] pl-10 pr-3.5 py-2 text-xs sm:text-sm bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#687887] focus:outline-none focus:bg-white focus:border-[#1B2A41] transition-colors rounded-lg"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[38px] px-3 py-1.5 text-xs whitespace-nowrap transition-colors border cursor-pointer rounded-lg ${
                    categoryFilter === cat
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#E9EEF3] border-[#D5DEE7]'
                  }`}
                >
                  {isEn ? (EN_REF_CATEGORIES[cat] || cat) : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Unboxed Clean Academic Bibliography List */}
          <div className="bg-white border border-[#D5DEE7]/80 rounded-2xl divide-y divide-[#E9EEF3]">
            {filteredReferences.map((ref, idx) => (
              <article
                key={ref.id}
                className="p-6 sm:p-8 space-y-3 hover:bg-[#F7F8F6]/50 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77]">
                  <div className="flex items-center gap-2 font-medium">
                    <span className="font-mono tabular-nums text-[#1B2A41]">
                      [{String(idx + 1).padStart(2, '0')}]
                    </span>
                    <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                    <span className="text-[#1B2A41] uppercase tracking-wider text-[11px]">
                      {isEn ? (EN_REF_CATEGORIES[ref.category] || ref.category) : ref.category}
                    </span>
                    <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                    <span className="font-mono tabular-nums">{ref.year}</span>
                  </div>
                </div>

                <h3 className="font-serif font-semibold text-[#0F1C2E] text-lg leading-snug max-w-3xl">
                  {ref.title}
                </h3>

                <div className="text-xs sm:text-[13px] text-[#4E616E]">
                  <span>{ref.authors}</span>
                  <span className="mx-1.5 text-[#AAB7C4]">·</span>
                  <span className="italic">{ref.journalOrPublisher}</span>
                </div>

                <p className="text-sm text-[#3B4E5C] leading-[1.7] max-w-[68ch]">
                  {ref.summary}
                </p>

                <div className="pt-2 text-xs sm:text-[13px] text-[#0F1C2E] leading-relaxed max-w-[68ch] border-l-2 border-[#D5DEE7] pl-3.5">
                  <span className="font-medium text-[#1B2A41]">
                    {isEn ? 'Clinical Relevance: ' : 'Klinik Uygulamadaki Yeri: '}
                  </span>
                  <span className="text-[#3B4E5C]">{ref.relevance}</span>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                  {ref.doiOrLink ? (
                    <a
                      href={ref.doiOrLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#1B2A41] hover:underline underline-offset-4 font-medium transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Open Academic Source' : 'Akademik Kaynağa Git'}</span>
                    </a>
                  ) : (
                    <span className="text-[#566A77] text-[11.5px]">
                      {isEn ? 'Official Clinical Publication' : 'Resmi Klinik Yayın'}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyCitation(ref)}
                    className="min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border border-[#D5DEE7] text-[11.5px] font-medium rounded-lg transition-colors cursor-pointer"
                    title={isEn ? 'Copy Citation' : 'Alıntıyı Kopyala'}
                  >
                    {copiedId === ref.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                        <span className="text-[#1B2A41] font-semibold">
                          {isEn ? 'Copied' : 'Kopyalandı'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#566A77]" />
                        <span>{isEn ? 'Copy Citation' : 'Atfı Kopyala'}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
