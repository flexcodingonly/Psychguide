import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Quote,
  BookOpen,
  Search,
  Copy,
  Check,
  Layers,
  Info,
  ExternalLink
} from 'lucide-react';
import { PSYCHIATRIC_FACTS_50, PsychiatricFact } from '../data/psychiatricFactsData';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';

const EN_FACT_CATEGORIES: Record<PsychiatricFact['category'], string> = {
  Depresyon: 'Depression',
  Bipolar: 'Bipolar',
  'Anksiyete & Panik': 'Anxiety & Panic',
  'Psikoz & Şizofreni': 'Psychosis & Schizophrenia',
  'İlaçlar & Tedavi': 'Medications & Care',
  Bağımlılık: 'Addiction',
  'Kriz & İntihar Önleme': 'Crisis & Suicide Prevention',
  'Nörobiyoloji & Uyku': 'Neurobiology & Sleep'
};

export const PsychiatricFactsExplorer: React.FC = () => {
  const { isEn } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOrg, setSelectedOrg] = useState<'ALL' | 'WHO' | 'TPD' | 'APA'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllList, setShowAllList] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Filter facts based on organization, category, and search query
  const filteredFacts = useMemo(() => {
    return PSYCHIATRIC_FACTS_50.filter(item => {
      if (selectedOrg !== 'ALL' && item.org !== selectedOrg) return false;
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchFact = item.fact.toLowerCase().includes(q);
        const matchDoc = item.sourceDoc.toLowerCase().includes(q);
        const matchCategory = item.category.toLowerCase().includes(q) || EN_FACT_CATEGORIES[item.category].toLowerCase().includes(q);
        if (!matchTitle && !matchFact && !matchDoc && !matchCategory) return false;
      }
      return true;
    });
  }, [selectedOrg, selectedCategory, searchQuery]);

  // Ensure currentIndex is in bounds of filteredFacts
  const safeIndex = filteredFacts.length > 0 ? (currentIndex % filteredFacts.length) : 0;
  const currentFact: PsychiatricFact | undefined = filteredFacts[safeIndex];

  // Randomize / Shuffle
  const handleShuffle = () => {
    if (filteredFacts.length <= 1) return;
    let nextIdx = Math.floor(Math.random() * filteredFacts.length);
    if (nextIdx === safeIndex) {
      nextIdx = (nextIdx + 1) % filteredFacts.length;
    }
    setCurrentIndex(nextIdx);
  };

  const handleNext = () => {
    if (filteredFacts.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredFacts.length);
  };

  const handlePrev = () => {
    if (filteredFacts.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredFacts.length) % filteredFacts.length);
  };

  const handleCopyFact = async (fact: PsychiatricFact) => {
    const text = isEn
      ? `"${fact.title}"\n${fact.fact}\n\nClinical Takeaway: ${fact.implication}\nSource: ${fact.sourceDoc} (${fact.org})\nNote: Educational summary only; not a medical diagnosis or prescription.`
      : `"${fact.title}"\n${fact.fact}\n\nKlinik Anlamı: ${fact.implication}\nKaynak: ${fact.sourceDoc} (${fact.org})\nNot: Eğitim ve bilgilendirme özetidir; tanı ve tedavi yerine geçmez.`;
    await copyToClipboard(text);
    setCopiedId(fact.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Distinct categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(PSYCHIATRIC_FACTS_50.map(f => f.category)));
    return ['ALL', ...cats];
  }, []);

  const getOrgBadge = (org: 'WHO' | 'TPD' | 'APA') => {
    switch (org) {
      case 'WHO':
        return {
          label: 'WHO',
          full: isEn ? 'World Health Organization' : 'Dünya Sağlık Örgütü',
          badgeClass: 'bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]'
        };
      case 'TPD':
        return {
          label: 'TPD',
          full: isEn ? 'Turkish Psychiatric Association' : 'Türkiye Psikiyatri Derneği',
          badgeClass: 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]'
        };
      case 'APA':
        return {
          label: 'APA',
          full: 'American Psychiatric Association',
          badgeClass: 'bg-[#E9EEF3] text-[#1B2A41] border-[#c6ded0]'
        };
    }
  };

  return (
    <div className="space-y-5">
      {/* Container Header */}
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-2 py-0.5 bg-[#1B2A41] text-white font-bold uppercase rounded">
                {isEn ? '50 Evidence-Based Facts' : 'Kanıta Dayalı 50 Bilgi'}
              </span>
              <span className="font-semibold text-[#566A77] uppercase tracking-wider">
                WHO · TPD · APA
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F1C2E] mt-1.5 font-serif">
              {isEn
                ? '50 Key Mental Health Facts & Clinical Consensus'
                : 'Ruh Sağlığında 50 Kritik Bilgi & Bilimsel Gerçek'}
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 leading-relaxed max-w-3xl">
              {isEn
                ? 'Explore 50 foundational psychiatric summaries compiled from official WHO, Turkish Psychiatric Association (TPD), and APA clinical consensus documents.'
                : 'Dünya Sağlık Örgütü (WHO), Türkiye Psikiyatri Derneği (TPD) ve Amerikan Psikiyatri Birliği (APA) resmi kılavuzlarından derlenmiş 50 temel psikiyatri gerçeğini inceleyin.'}
            </p>
          </div>

          {/* Quick Actions Bar */}
          <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={handleShuffle}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer select-none"
              title={isEn ? 'Show Random Fact' : 'Rastgele Farklı Bir Bilgi Getir'}
            >
              <Shuffle className="w-3.5 h-3.5 text-white" />
              <span>{isEn ? 'Random Fact' : 'Rastgele Bilgi'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAllList(prev => !prev)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] font-semibold text-xs rounded-xl transition-colors cursor-pointer select-none"
            >
              <Layers className="w-3.5 h-3.5 text-[#1B2A41]" />
              <span>
                {showAllList
                  ? isEn
                    ? 'Single Card View'
                    : 'Tekli Karta Dön'
                  : isEn
                    ? 'View All 50'
                    : "Tüm 50'yi Gör"}
              </span>
            </button>
          </div>
        </div>

        {/* Organization & Category Filter Bar */}
        <div className="pt-3 border-t border-[#D5DEE7] space-y-2.5">
          {/* Org Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono font-bold text-[#566A77] uppercase mr-1">
              {isEn ? 'Source:' : 'Kaynak:'}
            </span>
            {[
              { id: 'ALL', label: isEn ? 'All Sources (50)' : 'Tüm Kaynaklar (50)' },
              {
                id: 'WHO',
                label: `${isEn ? 'WHO' : 'DSÖ / WHO'} (${PSYCHIATRIC_FACTS_50.filter(f => f.org === 'WHO').length})`
              },
              { id: 'TPD', label: `TPD (${PSYCHIATRIC_FACTS_50.filter(f => f.org === 'TPD').length})` },
              { id: 'APA', label: `APA (${PSYCHIATRIC_FACTS_50.filter(f => f.org === 'APA').length})` }
            ].map((orgItem) => (
              <button
                key={orgItem.id}
                type="button"
                onClick={() => {
                  setSelectedOrg(orgItem.id as 'ALL' | 'WHO' | 'TPD' | 'APA');
                  setCurrentIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer select-none ${
                  selectedOrg === orgItem.id
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                }`}
              >
                {orgItem.label}
              </button>
            ))}
          </div>

          {/* Category Filter & Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
            <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentIndex(0);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors border cursor-pointer shrink-0 select-none ${
                    selectedCategory === cat
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold'
                      : 'bg-[#F7F8F6] hover:bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7]'
                  }`}
                >
                  {cat === 'ALL'
                    ? isEn
                      ? 'All Topics'
                      : 'Tüm Konular'
                    : isEn
                      ? EN_FACT_CATEGORIES[cat as PsychiatricFact['category']] || cat
                      : cat}
                </button>
              ))}
            </div>

            {/* Quick search input */}
            <div className="relative shrink-0 w-full sm:w-56">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#566A77]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentIndex(0);
                }}
                placeholder={isEn ? 'Search 50 facts...' : '50 bilgi içinde ara...'}
                className="w-full pl-8 pr-3 py-1.5 bg-[#F7F8F6] border border-[#d6dedb] text-[#0F1C2E] placeholder-[#5E6E7E] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SINGLE ROTATABLE CARD VIEW (DEFAULT) */}
      {!showAllList && currentFact && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden transition-colors">
          {/* Card Top Navigation & Metadata */}
          <div className="px-5 py-3.5 bg-[#E9EEF3] border-b border-[#D5DEE7] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono tabular-nums text-xs font-bold text-[#1B2A41]">
                {isEn ? `Fact #${currentFact.id}` : `Bilgi #${currentFact.id}`}{' '}
                <span className="text-[#566A77] font-normal">/ 50</span>
              </span>
              <span className={`px-2 py-0.5 text-[11px] font-mono font-bold rounded border ${getOrgBadge(currentFact.org).badgeClass}`}>
                {getOrgBadge(currentFact.org).full}
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold bg-white text-[#3B4E5C] border border-[#D5DEE7] rounded">
                {isEn ? EN_FACT_CATEGORIES[currentFact.category] || currentFact.category : currentFact.category}
              </span>
            </div>

            {/* Next / Previous Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                className="p-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg transition-colors cursor-pointer text-[#1B2A41]"
                title={isEn ? 'Previous Fact' : 'Önceki Bilgi'}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono tabular-nums font-semibold text-[#3B4E5C] px-1.5">
                {safeIndex + 1} / {filteredFacts.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="p-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg transition-colors cursor-pointer text-[#1B2A41]"
                title={isEn ? 'Next Fact' : 'Sonraki Bilgi'}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card Content Body */}
          <div className="p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F1C2E] leading-snug flex items-start gap-2.5 font-serif">
                <Quote className="w-5 h-5 text-[#566A77] shrink-0 mt-0.5" />
                <span>{currentFact.title}</span>
              </h3>
              <p className="text-sm sm:text-base text-[#0F1C2E] leading-relaxed mt-2.5 pl-7">
                {currentFact.fact}
              </p>
            </div>

            {/* Implication / Practical Takeaway */}
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B2A41] font-mono uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#1B2A41]" />
                <span>{isEn ? 'Clinical & Practical Significance:' : 'Klinik & Yaşamsal Anlamı:'}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                {currentFact.implication}
              </p>
            </div>

            {/* Footer with Source & Copy */}
            <div className="pt-3 border-t border-[#D5DEE7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#566A77]">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#3B4E5C]">
                <BookOpen className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                <span>
                  <strong className="text-[#1B2A41]">{isEn ? 'Reference:' : 'Resmi Belge:'}</strong>{' '}
                  {currentFact.sourceDoc}
                </span>
                {currentFact.sourceUrl && (
                  <a
                    href={currentFact.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[#1B2A41] underline ml-1"
                    title={isEn ? 'Open official guideline' : 'Resmi belgeyi yeni sekmede aç'}
                  >
                    <span>{isEn ? 'Open Source' : 'Belgeye Git'}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() => handleCopyFact(currentFact)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] text-xs font-semibold rounded-lg transition-colors cursor-pointer border border-[#D5DEE7]"
                >
                  {copiedId === currentFact.id ? <Check className="w-3.5 h-3.5 text-[#1B2A41]" /> : <Copy className="w-3.5 h-3.5 text-[#566A77]" />}
                  <span>
                    {copiedId === currentFact.id
                      ? isEn
                        ? 'Copied!'
                        : 'Kopyalandı!'
                      : isEn
                        ? 'Copy Fact'
                        : 'Bilgiyi Kopyala'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredFacts.length === 0 && (
        <div className="bg-white border border-dashed border-[#D5DEE7] p-8 rounded-2xl text-center space-y-2">
          <Info className="w-8 h-8 text-[#5E6E7E] mx-auto" />
          <div className="text-sm font-bold text-[#0F1C2E] font-serif">
            {isEn ? 'No matching facts found' : 'Eşleşen bilgi bulunamadı'}
          </div>
          <p className="text-xs text-[#566A77]">
            {isEn
              ? 'Clear your search query or reset filters to explore all entries.'
              : 'Arama terimini veya filtre seçimlerini temizleyerek tekrar deneyin.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedOrg('ALL');
              setSelectedCategory('ALL');
              setSearchQuery('');
            }}
            className="px-3.5 py-1.5 bg-[#1B2A41] text-white text-xs font-semibold rounded-xl mt-2 cursor-pointer"
          >
            {isEn ? 'Reset Filters' : 'Filtreleri Sıfırla'}
          </button>
        </div>
      )}

      {/* FULL 50 FACTS GRID VIEW (WHEN EXPANDED) */}
      {showAllList && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 text-xs text-[#566A77]">
            <span>
              {isEn ? 'Displayed Facts:' : 'Listelenen Bilgi:'} {filteredFacts.length} / 50
            </span>
            <span className="font-mono">
              {isEn
                ? 'Educational summaries grounded in WHO, TPD & APA guidelines.'
                : 'WHO, TPD ve APA kılavuzlarından eğitim amaçlı özetlenmiştir.'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredFacts.map((fact) => {
              const orgMeta = getOrgBadge(fact.org);
              return (
                <div
                  key={fact.id}
                  className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-2.5 flex flex-col justify-between hover:border-[#D5DEE7] transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono tabular-nums text-xs font-bold text-[#1B2A41]">#{fact.id}</span>
                        <span className={`px-1.5 py-0.5 text-[10px] font-mono font-bold rounded border ${orgMeta.badgeClass}`}>
                          {fact.org}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#3B4E5C] bg-[#F7F8F6] px-2 py-0.5 rounded border border-[#D5DEE7]">
                        {isEn ? EN_FACT_CATEGORIES[fact.category] || fact.category : fact.category}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[#0F1C2E] font-serif leading-snug">
                      {fact.title}
                    </h4>

                    <p className="text-xs text-[#3B4E5C] leading-relaxed">
                      {fact.fact}
                    </p>

                    <div className="p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-[11px] text-[#0F1C2E] leading-relaxed">
                      <strong className="text-[#1B2A41] font-mono text-[10px] uppercase block mb-0.5">
                        {isEn ? 'Clinical Significance:' : 'Klinik Önemi:'}
                      </strong>
                      {fact.implication}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#D5DEE7] flex items-center justify-between text-[10px] text-[#566A77] font-mono">
                    <div className="flex items-center gap-1.5 truncate max-w-[220px]">
                      <span className="truncate" title={fact.sourceDoc}>{fact.sourceDoc}</span>
                      {fact.sourceUrl && (
                        <a
                          href={fact.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1B2A41] hover:underline shrink-0"
                          title={isEn ? 'Official reference link' : 'Resmi belge bağlantısı'}
                        >
                          <ExternalLink className="w-2.5 h-2.5 inline" />
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyFact(fact)}
                      className="text-[#1B2A41] hover:underline cursor-pointer font-bold shrink-0 ml-1"
                    >
                      {copiedId === fact.id
                        ? isEn
                          ? '✓ Copied'
                          : '✓ Kopyalandı'
                        : isEn
                          ? 'Copy'
                          : 'Kopyala'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
