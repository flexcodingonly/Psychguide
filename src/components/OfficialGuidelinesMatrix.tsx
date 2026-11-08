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
import { GuidelineComparisonMap } from './GuidelineComparisonMap';
import { GitCompare } from 'lucide-react';

export const OfficialGuidelinesMatrix: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'comparison_map' | 'full_list'>('comparison_map');
  const [selectedCategory, setSelectedCategory] = useState<string>('Hepsi');
  const [selectedLocation, setSelectedLocation] = useState<string>('Hepsi');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    return ['Hepsi', ...Array.from(new Set(OFFICIAL_GUIDELINES_REGISTRY.map(g => g.category)))];
  }, []);

  const locations = useMemo(() => {
    return ['Hepsi', 'Canada', 'USA', 'UK', 'AUS, NZ', 'International'];
  }, []);

  const filteredGuidelines = useMemo(() => {
    return OFFICIAL_GUIDELINES_REGISTRY.filter(item => {
      const matchCat = selectedCategory === 'Hepsi' || item.category === selectedCategory;
      const matchLoc = selectedLocation === 'Hepsi' || item.location.includes(selectedLocation);
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = !q ||
        item.guidelineName.toLowerCase().includes(q) ||
        item.organizationAcronym.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(q)) ||
        item.firstLineTherapy.toLowerCase().includes(q) ||
        item.scopeAndRecommendations.toLowerCase().includes(q) ||
        item.keyNotes.toLowerCase().includes(q);

      return matchCat && matchLoc && matchSearch;
    });
  }, [selectedCategory, selectedLocation, searchQuery]);

  const handleCopyCitation = (item: OfficialDiseaseGuideline) => {
    const citation = `${item.guidelineName} (${item.year}). ${item.organizationAcronym}, ${item.location}. Kaynak: ${item.websiteUrl}`;
    navigator.clipboard.writeText(citation);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Top Tab Mode Switcher: Comparison Map vs Full Registry List */}
      <div className="bg-neutral-100/90 dark:bg-neutral-900/90 p-1 rounded-xl border border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-1">
        <button
          type="button"
          onClick={() => setActiveSubTab('comparison_map')}
          className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeSubTab === 'comparison_map'
              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-2xs font-bold border border-neutral-200/80 dark:border-neutral-700'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
          }`}
        >
          <GitCompare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Kılavuz Karşılaştırma & Haritası</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 font-mono">
            CANMAT vs APA vs NICE vs RANZCP
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('full_list')}
          className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeSubTab === 'full_list'
              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-2xs font-bold border border-neutral-200/80 dark:border-neutral-700'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
          <span>Resmi Kılavuzlar Dizini & İlaç Basamakları ({OFFICIAL_GUIDELINES_REGISTRY.length})</span>
        </button>
      </div>

      {activeSubTab === 'comparison_map' && (
        <GuidelineComparisonMap />
      )}

      {activeSubTab === 'full_list' && (
        <div className="space-y-4">
          {/* Overview Banner */}
          <div className="p-4 sm:p-5 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-2xl shadow-2xs space-y-3 transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center shrink-0 shadow-xs">
                  <Compass className="w-5 h-5 text-blue-400 dark:text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 rounded">
                      Uluslararası Kanıt Standartları
                    </span>
                    <span className="text-xs text-neutral-400 font-mono hidden sm:inline">•</span>
                    <span className="text-xs text-neutral-500 font-mono hidden sm:inline">CANMAT • APA • NICE • RANZCP • BAP</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white font-display mt-0.5">
                    Hangi Hastalıkta Hangi Resmi Kılavuz Esas Alınır? (Kılavuz Matrisi)
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="text-xs font-mono px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                  {filteredGuidelines.length} Kılavuz Listelendi
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
              Sitemizdeki tüm tanı kriterleri, ilaç algoritmaları, doz aralıkları ve tedavi basamakları doğrudan Kanada (CANMAT), ABD (APA), Birleşik Krallık (NICE, BAP, SIGN), Avustralya-Yeni Zelanda (RANZCP) ve uluslararası konsensüs kılavuzlarına dayanmaktadır. Aşağıda her hastalık için geçerli olan resmi kılavuzları, yayın yıllarını, birinci basamak tedavi protokollerini ve doğrudan erişim bağlantılarını inceleyebilirsiniz.
            </p>
          </div>

          {/* Search & Location Filter Bar */}
          <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-xl shadow-2xs space-y-2.5">
        <div className="flex flex-col md:flex-row gap-2.5 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Hastalık, kılavuz adı (CANMAT, NICE, APA) veya ilaç ara..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white rounded-lg focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
            />
          </div>

          {/* Quick Location Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none pb-0.5">
            <span className="text-[11px] font-mono text-neutral-500 shrink-0 mr-1 flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" /> Ülke:
            </span>
            {locations.map((loc) => (
              <button
                key={loc}
                onClick={() => setSelectedLocation(loc)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-all cursor-pointer whitespace-nowrap ${
                  selectedLocation === loc
                    ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-2xs font-bold'
                    : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:border-neutral-400'
                }`}
              >
                {loc === 'Hepsi' ? 'Tümü 🌐' : loc}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1 border-t border-neutral-100 dark:border-neutral-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all cursor-pointer whitespace-nowrap active:scale-[0.98] ${
                selectedCategory === cat
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-2xs font-bold'
                  : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-750'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Guidelines Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredGuidelines.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-xl space-y-3.5 shadow-2xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-all flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              {/* Header Badges */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 uppercase">
                    {item.organizationAcronym}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 flex items-center gap-1">
                    <span>{item.locationFlag}</span>
                    <span>{item.location}</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50">
                    {item.year}
                  </span>
                </div>

                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider shrink-0 font-semibold">
                  {item.category}
                </span>
              </div>

              {/* Guideline Title */}
              <div>
                {item.subCategory && (
                  <div className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 font-mono mb-0.5">
                    {item.subCategory}
                  </div>
                )}
                <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white leading-snug font-display">
                  {item.guidelineName}
                </h3>
              </div>

              {/* First-Line Therapy Highlight */}
              <div className="p-3 bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40 rounded-lg space-y-1">
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>Kılavuz 1. Basamak Tedavi Protokolü:</span>
                </div>
                <p className="text-xs text-emerald-900 dark:text-emerald-200 font-medium leading-relaxed">
                  {item.firstLineTherapy}
                </p>
              </div>

              {/* Scope & Key Notes */}
              <div className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-sans">
                <p>
                  <strong className="text-neutral-900 dark:text-white">Kapsam: </strong>
                  {item.scopeAndRecommendations}
                </p>
                <div className="p-2.5 bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/60 dark:border-neutral-750 rounded-md text-[11px] text-neutral-700 dark:text-neutral-300">
                  <span className="font-bold text-neutral-900 dark:text-white font-mono">💡 Klinik İnci: </span>
                  {item.keyNotes}
                </div>
              </div>
            </div>

            {/* Bottom Actions: PDF / Web Links & Citation Copy */}
            <div className="pt-2.5 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <a
                  href={item.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-750 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 text-[11px] font-semibold rounded-md transition-colors"
                >
                  <ExternalLink className="w-3 h-3 text-neutral-500" />
                  <span>{item.websiteLabel}</span>
                </a>

                {item.hasPdf && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-[10px] font-mono font-bold text-neutral-700 dark:text-neutral-300 rounded border border-neutral-200 dark:border-neutral-700">
                    <FileText className="w-3 h-3 text-rose-500" />
                    <span>PDF Mevcut</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleCopyCitation(item)}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700 text-[11px] font-mono rounded-md transition-all cursor-pointer active:scale-95"
                title="Kılavuz Atfını Kopyala"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-600 font-bold">Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-neutral-500" />
                    <span>Atfı Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
      )}
    </div>
  );
};
