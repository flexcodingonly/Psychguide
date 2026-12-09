import React, { useState, useEffect } from 'react';
import {
  Brain,
  Sparkles,
  Search,
  BookOpen,
  Compass,
  ArrowRight,
  Shield,
  Layers,
  Heart,
  Eye,
  RefreshCw,
  Clock,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  HelpCircle,
  UserCheck,
  Bookmark,
  BookmarkCheck,
  X
} from 'lucide-react';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import { updateRouteUrl, syncSeoMetadata } from '../utils/navigation';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  ENGLISH_PSYCHODYNAMIC_CATEGORIES
} from '../i18n/enContentMap';
import { PSYCHODYNAMIC_INSIGHTS_TR, PsychInsight } from '../data/psychodynamicsData';

interface PsychodynamicsViewProps {
  initialArticleId?: number;
  onNavigateHome?: () => void;
}

export const PsychodynamicsView: React.FC<PsychodynamicsViewProps> = ({
  initialArticleId,
  onNavigateHome
}) => {
  const { lang, isEn } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [readerArticleId, setReaderArticleId] = useState<number | null>(() => {
    return initialArticleId && initialArticleId >= 1 && initialArticleId <= 20 ? initialArticleId : null;
  });
  const [, setFavUpdateTrigger] = useState(0);

  useEffect(() => {
    if (initialArticleId && initialArticleId >= 1 && initialArticleId <= 20) {
      setReaderArticleId(initialArticleId);
    }
  }, [initialArticleId]);

  const openReader = (id: number) => {
    setReaderArticleId(id);
    updateRouteUrl({ portal: 'psychodynamic', targetId: String(id), lang });
    syncSeoMetadata({ portal: 'psychodynamic', targetId: String(id), lang });
  };

  const closeReader = () => {
    setReaderArticleId(null);
    updateRouteUrl({ portal: 'psychodynamic', lang });
    syncSeoMetadata({ portal: 'psychodynamic', lang });
  };

  useEffect(() => {
    const handleFavUpdate = () => setFavUpdateTrigger(prev => prev + 1);
    window.addEventListener('psychds_favorites_updated', handleFavUpdate);
    return () => window.removeEventListener('psychds_favorites_updated', handleFavUpdate);
  }, []);

  const publicInsights: PsychInsight[] = PSYCHODYNAMIC_INSIGHTS_TR;

  const localizedInsights: (PsychInsight & { categoryLabel: string })[] = publicInsights.map((item) => {
    if (isEn && ENGLISH_PSYCHODYNAMIC_ARTICLES[item.id]) {
      const enItem = ENGLISH_PSYCHODYNAMIC_ARTICLES[item.id];
      return {
        ...item,
        title: enItem.title,
        concept: enItem.concept,
        category: enItem.category,
        categoryLabel: enItem.categoryLabel,
        summary: enItem.summary,
        realLifeExample: enItem.realLifeExample,
        practicalInsight: enItem.practicalInsight
      };
    }
    return {
      ...item,
      categoryLabel: item.category
    };
  });

  const filteredInsights = localizedInsights.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.concept.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.realLifeExample.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Breadcrumb */}
      <nav aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'} className="flex items-center gap-1.5 text-xs text-[#4E616E]">
        <button
          type="button"
          onClick={() => onNavigateHome?.()}
          className="hover:text-[#1B2A41] transition-colors cursor-pointer"
        >
          {isEn ? 'Home' : 'Ana Sayfa'}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
        <span>{isEn ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri'}</span>
        <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
        <span className="font-semibold text-[#0F1C2E]">
          {isEn ? 'Psychodynamic Insights' : 'Psikodinamik İçgörüler'}
        </span>
      </nav>

      {/* Editorial Hero Header */}
      <header className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-3">
        <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
          {isEn ? 'PSYCHODYNAMIC PERSPECTIVE & INSIGHTS' : 'PSİKODİNAMİK YAKLAŞIM & İÇGÖRÜLER'}
        </span>
        <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#0F1C2E] leading-tight">
          {isEn
            ? 'The Unconscious, Ego Defenses, and Human Relationships'
            : 'Bilinçdışı, Ego Savunmaları ve İnsan Doğası'}
        </h1>
        <p className="text-sm sm:text-base text-[#3B4E5C] max-w-2xl leading-relaxed">
          {isEn
            ? 'Drawing from Freud, Melanie Klein, Donald Winnicott, and Carl Gustav Jung, these accessible essays offer reflective insight through classical psychodynamic conceptual frameworks rather than empirical neurobiological models.'
            : 'Freud, Melanie Klein, Donald Winnicott ve Carl Gustav Jung kuramlarından hareketle sunulan bu okumalar, ampirik nörobiyolojiden ziyade klasik psikodinamik kavramsal modeller çerçevesinde içgörü kazandırmayı amaçlar.'}
        </p>
      </header>

      {/* Search & Single-Row Category Filter */}
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#AAB7C4]" />
          <input
            type="text"
            placeholder={
              isEn
                ? 'Search concept or topic (e.g. projection, mourning, shadow)...'
                : 'Kavram veya konu ara (örn. yansıtma, yas, gölge, ebeveyn)...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[42px] bg-[#F7F8F6] border border-[#D5DEE7] pl-10 pr-3 py-2 text-sm text-[#0F1C2E] placeholder-[#687887] rounded-xl focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 md:pb-0">
          {[
            { id: 'all', label: 'Tümü (20)' },
            { id: 'Savunma Mekanizmaları', label: 'Savunmalar' },
            { id: 'İlişkiler & Aktarım', label: 'İlişkiler & Aktarım' },
            { id: 'İç Dünya & Ego', label: 'İç Dünya & Ego' },
            { id: 'Gelişim & Ebeveynlik', label: 'Gelişim & Ebeveynlik' }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] px-3.5 py-1.5 text-xs rounded-xl border transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                  : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium border-[#D5DEE7] hover:bg-[#E9EEF3] hover:text-[#0F1C2E]'
              }`}
            >
              {isEn ? ENGLISH_PSYCHODYNAMIC_CATEGORIES[cat.id] || cat.label : cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredInsights.map((insight) => {
          const isFav = isFavorite(`psych_${insight.id}`);
          const readingMinutes = Math.max(
            1,
            Math.ceil(
              (insight.summary.length + insight.realLifeExample.length + insight.practicalInsight.length) / 450
            )
          );

          return (
            <article
              key={insight.id}
              onClick={() => openReader(insight.id)}
              className="group bg-white border border-[#D5DEE7] hover:border-[#AAB7C4] rounded-2xl p-6 flex flex-col justify-between space-y-4 transition-colors cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-xs text-[#4E616E]">
                    <span className="font-serif font-semibold text-base text-[#0F1C2E] tabular-nums">
                      {String(insight.id).padStart(2, '0')}
                    </span>
                    <span className="h-3.5 w-px bg-[#D5DEE7]" />
                    <span className="font-medium text-[#1B2A41]">{insight.categoryLabel}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#566A77] flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#AAB7C4]" />
                      <span>{readingMinutes} {isEn ? 'min' : 'dk'}</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite({
                          id: `psych_${insight.id}`,
                          title: insight.title,
                          subtitle: insight.concept,
                          category: insight.categoryLabel,
                          portal: 'psychodynamic',
                          targetId: String(insight.id)
                        });
                      }}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]'
                          : 'text-[#566A77] hover:text-[#1B2A41] border-transparent'
                      }`}
                      title={isFav ? (isEn ? 'Remove bookmark' : 'Sabitlerden Kaldır') : (isEn ? 'Bookmark' : 'Sabitle')}
                      aria-label={isFav ? (isEn ? 'Remove bookmark' : 'Sabitlerden Kaldır') : (isEn ? 'Bookmark' : 'Sabitle')}
                    >
                      {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <h2 className="font-serif font-semibold text-lg sm:text-xl text-[#0F1C2E] group-hover:text-[#1B2A41] leading-snug transition-colors">
                  {insight.title}
                </h2>

                <p className="text-sm text-[#3B4E5C] leading-relaxed line-clamp-3">
                  {insight.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#D5DEE7] flex items-center justify-between gap-3">
                <span className="text-xs font-normal text-[#566A77]">{insight.concept}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B2A41] shrink-0">
                  <span>{isEn ? 'Read Essay' : 'Yazıyı Oku'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {filteredInsights.length === 0 && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm font-medium text-[#0F1C2E]">
            {isEn
              ? 'No psychodynamic readings matched your search.'
              : 'Aramanızla eşleşen psikodinamik başlık bulunamadı.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl cursor-pointer transition-colors"
          >
            {isEn ? 'Clear Filters' : 'Filtreleri Temizle'}
          </button>
        </div>
      )}

      {/* ========================================================
          DISTRACTION-FREE EDITORIAL READER MODAL
          ======================================================== */}
      {readerArticleId !== null && (() => {
        const article = localizedInsights.find(p => p.id === readerArticleId);
        if (!article) return null;
        const isFav = isFavorite(`psych_${article.id}`);
        const readingMinutes = Math.max(
          1,
          Math.ceil(
            (article.summary.length + article.realLifeExample.length + article.practicalInsight.length) / 450
          )
        );
        const currentIndex = localizedInsights.findIndex(p => p.id === readerArticleId);
        const prevArticle = currentIndex > 0 ? localizedInsights[currentIndex - 1] : null;
        const nextArticle = currentIndex < localizedInsights.length - 1 ? localizedInsights[currentIndex + 1] : null;

        return (
          <div
            className="fixed inset-0 z-50 overflow-y-auto bg-[#0F1C2E]/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
            onClick={closeReader}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="bg-white border border-[#D5DEE7] rounded-2xl max-w-2xl w-full p-6 sm:p-9 space-y-6 shadow-sm relative text-[#0F1C2E]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Reader Header */}
              <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-4 gap-3">
                <div className="flex items-center gap-2 text-xs text-[#566A77]">
                  <span className="font-medium text-[#1B2A41]">
                    #{article.id} · {article.concept}
                  </span>
                  <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                  <span className="tabular-nums">
                    ~{readingMinutes} {isEn ? 'min read' : 'dk okuma'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      toggleFavorite({
                        id: `psych_${article.id}`,
                        title: article.title,
                        subtitle: article.concept,
                        category: article.categoryLabel,
                        portal: 'psychodynamic',
                        targetId: String(article.id)
                      });
                    }}
                    className={`min-w-[38px] min-h-[38px] p-2 rounded-lg border transition-colors cursor-pointer ${
                      isFav
                        ? 'bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]'
                        : 'text-[#566A77] hover:text-[#1B2A41] border-[#D5DEE7]'
                    }`}
                    title={isFav ? (isEn ? 'Remove bookmark' : 'Sabitlerden Kaldır') : (isEn ? 'Bookmark' : 'Sabitle')}
                    aria-label={isFav ? (isEn ? 'Remove bookmark' : 'Sabitlerden Kaldır') : (isEn ? 'Bookmark' : 'Sabitle')}
                  >
                    {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={closeReader}
                    className="min-w-[38px] min-h-[38px] p-2 text-[#4E616E] hover:text-[#0F1C2E] hover:bg-[#F7F8F6] rounded-lg cursor-pointer transition-colors"
                    aria-label={isEn ? 'Close' : 'Kapat'}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Editorial Content */}
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                    {article.categoryLabel}
                  </span>
                  <h2 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#0F1C2E] leading-snug">
                    {article.title}
                  </h2>
                </div>

                <p className="text-[15px] text-[#2C3E4A] leading-[1.75] max-w-[65ch]">
                  {article.summary}
                </p>

                <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#566A77] block">
                    {isEn ? 'Everyday Life Vignette' : 'Gündelik Yaşamdan Bir Kesit'}
                  </span>
                  <p className="text-sm text-[#0F1C2E] leading-relaxed italic">
                    &ldquo;{article.realLifeExample}&rdquo;
                  </p>
                </div>

                <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1.5">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#1B2A41] block">
                    {isEn ? 'What You Can Do When You Notice This' : 'Bunu Fark Ettiğinizde Ne Yapabilirsiniz?'}
                  </span>
                  <p className="text-sm text-[#0F1C2E] leading-relaxed">
                    {article.practicalInsight}
                  </p>
                </div>
              </div>

              {/* Navigation Footer */}
              <div className="pt-4 border-t border-[#D5DEE7] flex items-center justify-between gap-3 text-xs">
                {prevArticle ? (
                  <button
                    type="button"
                    onClick={() => openReader(prevArticle.id)}
                    className="min-h-[40px] flex items-center gap-1.5 px-3.5 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] rounded-lg cursor-pointer transition-colors font-medium"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="truncate max-w-[160px]">
                      {isEn ? `Previous: #${prevArticle.id}` : `Önceki: #${prevArticle.id}`}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextArticle && (
                  <button
                    type="button"
                    onClick={() => openReader(nextArticle.id)}
                    className="min-h-[40px] flex items-center gap-1.5 px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-lg cursor-pointer transition-colors font-medium"
                  >
                    <span className="truncate max-w-[160px]">
                      {isEn ? `Next: #${nextArticle.id}` : `Sonraki: #${nextArticle.id}`}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
