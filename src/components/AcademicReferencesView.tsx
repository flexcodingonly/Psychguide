import React, { useState } from 'react';
import { 
  Library, 
  ExternalLink, 
  Copy, 
  Check, 
  Search,
  Compass,
  BookOpen,
  Sparkles,
  Award
} from 'lucide-react';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { AcademicReference } from '../types';
import { OfficialGuidelinesMatrix } from './OfficialGuidelinesMatrix';

export const AcademicReferencesView: React.FC = () => {
  const [viewMode, setViewMode] = useState<'guidelines_matrix' | 'textbooks'>('guidelines_matrix');
  const [categoryFilter, setCategoryFilter] = useState<string>('Hepsi');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['Hepsi', ...Array.from(new Set(ACADEMIC_REFERENCES_DATA.map(r => r.category)))];

  const filteredReferences = ACADEMIC_REFERENCES_DATA.filter(ref => {
    const matchesCategory = categoryFilter === 'Hepsi' || ref.category === categoryFilter;
    const matchesSearch = 
      ref.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.relevance.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyCitation = (ref: AcademicReference) => {
    const citation = `${ref.authors} (${ref.year}). ${ref.title}. ${ref.journalOrPublisher}. ${ref.doiOrLink || ''}`;
    navigator.clipboard.writeText(citation);
    setCopiedId(ref.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 space-y-3 sm:space-y-4">
      {/* Compact Top Header */}
      <div className="border border-neutral-200/80 dark:border-neutral-800 bg-white/95 dark:bg-[#111215]/95 backdrop-blur-xs px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 transition-colors">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0 border border-neutral-200/70 dark:border-neutral-700">
            <Library className="w-3.5 h-3.5 text-neutral-900 dark:text-neutral-100" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider font-mono">Bölüm 8</span>
              <span className="text-neutral-300 dark:text-neutral-700">•</span>
              <h2 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white tracking-tight">
                Kılavuzlar, Kaynakça & Literatür
              </h2>
            </div>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-1 max-w-2xl leading-normal">
              CANMAT, APA, NICE, RANZCP resmi kılavuzları; Maudsley, Stahl, Kaplan & Sadock ve dönüm noktası RKÇ'ler.
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 text-[11px] font-medium border border-neutral-200/80 dark:border-neutral-700">
            Resmi Uluslararası Kılavuzlar
          </span>
        </div>
      </div>

      {/* Primary Section Mode Selector (Guidelines Matrix vs. Textbooks) */}
      <div className="bg-neutral-100/80 dark:bg-neutral-900/90 p-1 rounded-xl border border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-1 transition-colors">
        <button
          type="button"
          onClick={() => setViewMode('guidelines_matrix')}
          className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            viewMode === 'guidelines_matrix'
              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-2xs font-bold border border-neutral-200/80 dark:border-neutral-700'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>1. Hangi Hastalık Hangi Kılavuz? (Resmi Kılavuzlar Matrisi)</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 font-mono font-bold">
            CANMAT • APA • NICE
          </span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('textbooks')}
          className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            viewMode === 'textbooks'
              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-2xs font-bold border border-neutral-200/80 dark:border-neutral-700'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>2. Temel Textbooklar & Dönüm Noktası RKÇ'ler</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-200 dark:bg-neutral-750 text-neutral-700 dark:text-neutral-300 font-mono">
            Maudsley • Stahl • STAR*D
          </span>
        </button>
      </div>

      {/* View 1: Official International Guidelines Matrix (Requested) */}
      {viewMode === 'guidelines_matrix' && (
        <OfficialGuidelinesMatrix />
      )}

      {/* View 2: Textbooks & Landmark Trials */}
      {viewMode === 'textbooks' && (
        <div className="space-y-4">
          {/* Filter and Search Bar */}
          <div className="bg-white dark:bg-neutral-900 p-3.5 border border-neutral-200 dark:border-neutral-800 shadow-2xs flex flex-col sm:flex-row gap-3 items-center justify-between rounded-xl">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Yazar, başlık veya çalışma ara (STAR*D, Maudsley)..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors rounded-lg"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors border cursor-pointer rounded-lg ${
                    categoryFilter === cat
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-2xs font-bold'
                      : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-750 border-neutral-200 dark:border-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Reference Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredReferences.map((ref) => (
              <div
                key={ref.id}
                className="p-5 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 shadow-2xs flex flex-col justify-between space-y-4 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors rounded-xl"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md font-bold uppercase tracking-wider bg-neutral-900 dark:bg-white text-white dark:text-neutral-950">
                      {ref.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-neutral-500">
                      {ref.year}
                    </span>
                  </div>

                  <h3 className="font-bold text-neutral-900 dark:text-white text-sm font-display leading-snug">
                    {ref.title}
                  </h3>

                  <div className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                    {ref.authors} • <span className="italic">{ref.journalOrPublisher}</span>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {ref.summary}
                  </p>

                  <div className="p-2.5 bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/70 dark:border-neutral-750 rounded-lg space-y-1">
                    <div className="text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-wider">
                      Klinik Uygulamadaki Yeri:
                    </div>
                    <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium">
                      {ref.relevance}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                  {ref.doiOrLink ? (
                    <a
                      href={ref.doiOrLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white font-mono transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Akademik Kaynağa Git</span>
                    </a>
                  ) : (
                    <span className="text-neutral-400 font-mono text-[11px]">Resmi Yayın</span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyCitation(ref)}
                    className="flex items-center gap-1 px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 font-mono text-[11px] rounded-lg transition-all cursor-pointer"
                    title="Alıntıyı Kopyala"
                  >
                    {copiedId === ref.id ? (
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
