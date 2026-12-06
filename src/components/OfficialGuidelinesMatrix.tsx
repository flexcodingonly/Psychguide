import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  Search, 
  ExternalLink, 
  FileText, 
  Copy, 
  Check, 
  Bookmark, 
  BookmarkCheck,
  CheckCircle2, 
  Filter, 
  Sparkles,
  BookOpen,
  Globe,
  Award,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { OFFICIAL_GUIDELINES_REGISTRY, OfficialDiseaseGuideline } from '../data/officialGuidelinesRegistry';
import {
  OFFICIAL_GUIDELINES_REGISTRY_EN,
  OFFICIAL_GUIDELINE_CATEGORY_EN
} from '../i18n/enOfficialRegistryAndRefs';
import { GuidelineComparisonMap } from './GuidelineComparisonMap';
import { GitCompare } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';

export const OfficialGuidelinesMatrix: React.FC = () => {
  const { isEn } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<'comparison_map' | 'full_list'>('comparison_map');
  const [selectedCategory, setSelectedCategory] = useState<string>('Hepsi');
  const [selectedLocation, setSelectedLocation] = useState<string>('Hepsi');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const registry = isEn ? OFFICIAL_GUIDELINES_REGISTRY_EN : OFFICIAL_GUIDELINES_REGISTRY;

  const categories = useMemo(() => {
    return ['Hepsi', ...Array.from(new Set(registry.map(g => g.category)))];
  }, [registry]);

  const locations = useMemo(() => {
    return ['Hepsi', 'Canada', 'USA', 'UK', 'AUS, NZ', 'International'];
  }, []);

  const filteredGuidelines = useMemo(() => {
    return registry.filter(item => {
      const matchCat = selectedCategory === 'Hepsi' || item.category === selectedCategory;
      const matchLoc = selectedLocation === 'Hepsi' || item.location.includes(selectedLocation);
      const q = searchQuery.toLowerCase().trim();
      const catEn = OFFICIAL_GUIDELINE_CATEGORY_EN[item.category] || item.category;
      const matchSearch = !q ||
        item.guidelineName.toLowerCase().includes(q) ||
        item.organizationAcronym.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        catEn.toLowerCase().includes(q) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(q)) ||
        item.firstLineTherapy.toLowerCase().includes(q) ||
        item.scopeAndRecommendations.toLowerCase().includes(q) ||
        item.keyNotes.toLowerCase().includes(q);

      return matchCat && matchLoc && matchSearch;
    });
  }, [registry, selectedCategory, selectedLocation, searchQuery]);

  const handleCopyCitation = async (item: OfficialDiseaseGuideline) => {
    const citation = isEn
      ? `${item.guidelineName} (${item.year}). ${item.organizationAcronym}, ${item.location}. Source: ${item.websiteUrl}\nNote: Educational clinical/academic reference directory; verify primary guideline text and local regulatory labeling before making clinical decisions.`
      : `${item.guidelineName} (${item.year}). ${item.organizationAcronym}, ${item.location}. Kaynak: ${item.websiteUrl}\nNot: Bu özet klinik/akademik başvuru dizinidir; güncel klinik karar için birincil kılavuz metni ve Türkiye KÜB/mevzuat uyumu hekim tarafından doğrulanmalıdır.`;
    await copyToClipboard(citation);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Top Tab Mode Switcher */}
      <div className="bg-white p-1.5 rounded-xl border border-[#D5DEE7] flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setActiveSubTab('comparison_map')}
          className={`flex-1 min-w-[200px] min-h-[42px] flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs transition-colors cursor-pointer ${
            activeSubTab === 'comparison_map'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <GitCompare className="w-4 h-4 shrink-0" />
          <span>{isEn ? 'Guideline Comparison Map' : 'Kılavuz Karşılaştırma Haritası'}</span>
          <span className={`text-[11px] font-mono hidden sm:inline ${
            activeSubTab === 'comparison_map' ? 'text-white/80' : 'text-[#566A77]'
          }`}>
            · CANMAT / APA / NICE / RANZCP
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('full_list')}
          className={`flex-1 min-w-[200px] min-h-[42px] flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs transition-colors cursor-pointer ${
            activeSubTab === 'full_list'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <Compass className="w-4 h-4 shrink-0" />
          <span>
            {isEn
              ? `Official Guidelines Registry (${registry.length})`
              : `Resmi Kılavuzlar Dizini & İlaç Basamakları (${registry.length})`}
          </span>
        </button>
      </div>

      {/* Section 18 Guideline Matrix Disclaimer */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-4 py-3 flex items-start gap-2.5 text-xs text-[#3B4E5C] leading-relaxed">
        <Compass className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F1C2E]">
            {isEn ? 'Guideline Scope & Currency Notice:' : 'Kılavuz Sınırlılık & Güncellik Notu:'}
          </strong>{' '}
          {isEn
            ? 'These entries are educational summaries compiled from international psychiatric associations. Always consult primary guideline texts and local regulatory labeling (FDA/EMA/TITCK) for licensing status, dose limits, and safety alerts.'
            : 'Buradaki özetler ilgili uluslararası kuruluşların yayınlarından derlenmiş eğitim amaçlı özetlerdir. Ruhsat durumu, doz sınırları ve güncel güvenlik güncellemeleri için birincil resmi bağlantılar ile Türkiye İlaç ve Tıbbi Cihaz Kurumu (TİTCK) KÜB metinleri esas alınmalıdır.'}
        </p>
      </div>

      {activeSubTab === 'comparison_map' && (
        <GuidelineComparisonMap />
      )}

      {activeSubTab === 'full_list' && (
        <div className="space-y-5">
          {/* Search & Location Filter Bar */}
          <div className="p-4 bg-white border border-[#D5DEE7] rounded-2xl space-y-3">
            <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-[#AAB7C4] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search condition, guideline (CANMAT, NICE, APA), or drug...' : 'Hastalık, kılavuz adı (CANMAT, NICE, APA) veya ilaç ara...'}
                  className="w-full min-h-[40px] pl-10 pr-3.5 py-2 text-xs sm:text-sm bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#687887] rounded-lg focus:outline-none focus:bg-white focus:border-[#1B2A41] transition-colors"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none pb-0.5">
                <span className="text-[11px] font-medium text-[#566A77] shrink-0 mr-1 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> {isEn ? 'Region:' : 'Ülke:'}
                </span>
                {locations.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setSelectedLocation(loc)}
                    className={`min-h-[36px] px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      selectedLocation === loc
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                        : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium border-[#D5DEE7] hover:bg-[#E9EEF3]'
                    }`}
                  >
                    {loc === 'Hepsi' ? (isEn ? 'All' : 'Tümü') : loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-2 border-t border-[#D5DEE7]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[36px] px-3 py-1 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {cat === 'Hepsi'
                    ? isEn ? 'All' : 'Tümü'
                    : isEn
                      ? OFFICIAL_GUIDELINE_CATEGORY_EN[cat as OfficialDiseaseGuideline['category']] || cat
                      : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Guidelines Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGuidelines.map((item) => (
              <article
                key={item.id}
                className="p-6 bg-white border border-[#D5DEE7] rounded-2xl space-y-4 hover:border-[#AAB7C4] transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Unboxed Typographic Header Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77] border-b border-[#D5DEE7]/80 pb-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono font-semibold text-[#0F1C2E] uppercase">
                        {item.organizationAcronym}
                      </span>
                      <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                      <span>{item.locationFlag} {item.location}</span>
                      <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                      <span className="font-mono tabular-nums text-[#1B2A41] font-medium">{item.year}</span>
                    </div>

                    <span className="text-[11px] font-medium text-[#1B2A41] uppercase tracking-wider shrink-0">
                      {isEn ? (OFFICIAL_GUIDELINE_CATEGORY_EN[item.category] || item.category) : item.category}
                    </span>
                  </div>

                  {/* Guideline Title */}
                  <div>
                    {item.subCategory && (
                      <div className="text-[11px] font-medium text-[#566A77] mb-0.5">
                        {item.subCategory}
                      </div>
                    )}
                    <h3 className="text-base font-serif font-semibold text-[#0F1C2E] leading-snug">
                      {item.guidelineName}
                    </h3>
                  </div>

                  {/* First-Line Therapy Highlight */}
                  <div className="p-3.5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41]">
                      {isEn ? 'Guideline First-Line Protocol' : 'Kılavuz 1. Basamak Tedavi Protokolü'}
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#0F1C2E] leading-relaxed">
                      {item.firstLineTherapy}
                    </p>
                  </div>

                  {/* Scope & Key Notes */}
                  <div className="space-y-2 text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                    <p>
                      <strong className="font-medium text-[#0F1C2E]">{isEn ? 'Scope: ' : 'Kapsam: '}</strong>
                      {item.scopeAndRecommendations}
                    </p>
                    <p className="text-xs text-[#4E616E] border-t border-[#D5DEE7]/70 pt-2">
                      <strong className="font-medium text-[#0F1C2E]">{isEn ? 'Clinical Note: ' : 'Klinik Not: '}</strong>
                      {item.keyNotes}
                    </p>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-[#D5DEE7] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs">
                    <a
                      href={item.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#1B2A41] hover:underline underline-offset-4 font-medium transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{item.websiteLabel}</span>
                    </a>

                    {item.hasPdf && (
                      <span className="text-[11px] font-mono text-[#566A77]">· PDF</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyCitation(item)}
                    className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border border-[#D5DEE7] text-[11.5px] font-medium rounded-lg transition-colors cursor-pointer"
                    title={isEn ? 'Copy Guideline Citation' : 'Kılavuz Atfını Kopyala'}
                  >
                    {copiedId === item.id ? (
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
