import React, { useState, useEffect, Suspense } from 'react';
import {
  Search,
  ArrowRight,
  Clock,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  BookmarkCheck,
  X,
  Shield,
  Layers,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import { updateRouteUrl, syncSeoMetadata } from '../utils/navigation';
import { useLanguage } from '../i18n/LanguageContext';
import { ScientificWaveOrnament } from './MedicalThemeDecorations';
import {
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  ENGLISH_PSYCHODYNAMIC_CATEGORIES
} from '../i18n/enContentMap';
import {
  DEFENSE_MECHANISMS_DATA,
  PSYCHODYNAMIC_SCHOOLS_DATA,
  PSYCHODYNAMIC_INSIGHTS_TR,
  PsychInsight
} from '../data/psychodynamicsData';
import type {
  ExpandedPsychologyConcept,
  PsychologyDomain
} from '../data/psychodynamicsExpandedData';

interface PsychodynamicsViewProps {
  initialArticleId?: number;
  onNavigateHome?: () => void;
}

type PsychTabMode = 'essays' | 'defenses' | 'schools' | 'concepts';

const DEFENSE_LEVEL_EN: Record<string, string> = {
  'İlkel (Patolojik / Narsistik)': 'Primitive / Narcissistic Level',
  'İmmatür (Olgunlaşmamış)': 'Immature Level',
  'Nevrotik (Ara Düzey)': 'Neurotic Level',
  'Olgun (Matür)': 'Mature Level'
};

export const PsychodynamicsView: React.FC<PsychodynamicsViewProps> = ({
  initialArticleId,
  onNavigateHome
}) => {
  const { lang, isEn } = useLanguage();
  const [activeTab, setActiveTab] = useState<PsychTabMode>('essays');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [defenseLevelFilter, setDefenseLevelFilter] = useState<string>('all');
  const [conceptDomainFilter, setConceptDomainFilter] = useState<'all' | PsychologyDomain>('all');
  const [expandedConcepts, setExpandedConcepts] = useState<ExpandedPsychologyConcept[] | null>(null);
  const [readerArticleId, setReaderArticleId] = useState<number | null>(() => {
    return initialArticleId && initialArticleId >= 1 && initialArticleId <= 20 ? initialArticleId : null;
  });
  const [, setFavUpdateTrigger] = useState(0);

  useEffect(() => {
    if (initialArticleId && initialArticleId >= 1 && initialArticleId <= 20) {
      setReaderArticleId(initialArticleId);
      setActiveTab('essays');
    }
  }, [initialArticleId]);

  useEffect(() => {
    if (activeTab === 'concepts' && !expandedConcepts) {
      import('../data/psychodynamicsExpandedData').then((mod) => {
        setExpandedConcepts(mod.PSYCHOLOGY_EXPANDED_CONCEPTS);
      });
    }
  }, [activeTab, expandedConcepts]);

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
    const handleFavUpdate = () => setFavUpdateTrigger((prev) => prev + 1);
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

  const q = searchQuery.trim().toLowerCase();

  const filteredInsights = localizedInsights.filter((item) => {
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.concept.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.realLifeExample.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredDefenses = DEFENSE_MECHANISMS_DATA.filter((d) => {
    if (defenseLevelFilter !== 'all' && d.level !== defenseLevelFilter) return false;
    if (!q) return true;
    return (
      d.name.toLowerCase().includes(q) ||
      d.turkishName.toLowerCase().includes(q) ||
      d.definition.toLowerCase().includes(q) ||
      d.clinicalExample.toLowerCase().includes(q) ||
      d.associatedPathology.toLowerCase().includes(q)
    );
  });

  const filteredSchools = PSYCHODYNAMIC_SCHOOLS_DATA.filter((s) => {
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.theorists.toLowerCase().includes(q) ||
      s.clinicalRelevanceInPsychiatry.toLowerCase().includes(q) ||
      s.coreConcepts.some(
        (c) => c.term.toLowerCase().includes(q) || c.explanation.toLowerCase().includes(q)
      )
    );
  });

  const filteredExpandedConcepts = (expandedConcepts || []).filter((c) => {
    if (conceptDomainFilter !== 'all' && c.domain !== conceptDomainFilter) return false;
    if (!q) return true;
    const text = isEn
      ? `${c.titleEn} ${c.frameworkLabelEn} ${c.summaryEn} ${c.exampleEn} ${c.evidenceNoteEn}`
      : `${c.titleTr} ${c.frameworkLabelTr} ${c.summaryTr} ${c.exampleTr} ${c.evidenceNoteTr}`;
    return text.toLowerCase().includes(q);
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
          {isEn ? 'Psychodynamic & Psychology Library' : 'Psikodinamik & Psikoloji Kütüphanesi'}
        </span>
      </nav>

      {/* Editorial Hero Header */}
      <header className="relative overflow-hidden bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-4">
        <ScientificWaveOrnament className="absolute -right-6 -bottom-4 w-72 h-32 text-[#1B2A41]/[0.07]" />
        <div className="relative z-10 space-y-2.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
            {isEn
              ? 'PSYCHODYNAMIC PERSPECTIVES, DEFENSES & CLINICAL PSYCHOLOGY'
              : 'PSİKODİNAMİK KURAM, SAVUNMALAR & KLİNİK PSİKOLOJİ'}
          </span>
          <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#0F1C2E] leading-tight">
            {isEn
              ? 'The Unconscious, Ego Defenses, Theories & Empirical Psychology'
              : 'Bilinçdışı, Ego Savunmaları, Ekoller ve Klinik Psikoloji'}
          </h1>
          <p className="text-sm sm:text-base text-[#3B4E5C] max-w-3xl leading-relaxed">
            {isEn
              ? 'Integrates classical psychodynamic frameworks (Freud, Klein, Winnicott, Kohut, Kernberg, Bion) alongside empirically studied cognitive-behavioral and attachment science while clearly noting theoretical vs empirical status.'
              : 'Freud, Klein, Winnicott, Kohut, Kernberg ve Bion gibi klasik psikodinamik kuramları; ampirik bilişsel-davranışçı ve bağlanma bilimiyle birlikte sunar ve teorik formülasyon ile ampirik kanıt sınırını açıkça ayırır.'}
          </p>
        </div>

        {/* 4 Segmented Module Tabs */}
        <div className="relative z-10 pt-3 border-t border-[#D5DEE7] flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none">
          {[
            {
              id: 'essays',
              label: isEn
                ? `Readings (${PSYCHODYNAMIC_INSIGHTS_TR.length})`
                : `Okumalar (${PSYCHODYNAMIC_INSIGHTS_TR.length})`,
              icon: <BookOpen className="w-3.5 h-3.5" />
            },
            {
              id: 'defenses',
              label: isEn
                ? `Ego Defenses (${DEFENSE_MECHANISMS_DATA.length})`
                : `Ego Savunmaları (${DEFENSE_MECHANISMS_DATA.length})`,
              icon: <Shield className="w-3.5 h-3.5" />
            },
            {
              id: 'schools',
              label: isEn
                ? `Theories & Schools (${PSYCHODYNAMIC_SCHOOLS_DATA.length})`
                : `Kuramlar & Ekoller (${PSYCHODYNAMIC_SCHOOLS_DATA.length})`,
              icon: <Layers className="w-3.5 h-3.5" />
            },
            {
              id: 'concepts',
              label: isEn
                ? 'Psychodynamic, CBT & Attachment (48)'
                : 'Kavramlar, BDT & Bağlanma (48)',
              icon: <Sparkles className="w-3.5 h-3.5" />
            }
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as PsychTabMode)}
                className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-white hover:bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Search & Contextual Filter Bar */}
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#AAB7C4]" />
          <input
            type="text"
            placeholder={
              isEn
                ? 'Search concept, defense, theorist, or term...'
                : 'Kavram, savunma, kuramcı veya terim ara...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[42px] bg-[#F7F8F6] border border-[#D5DEE7] pl-10 pr-8 py-2 text-sm text-[#0F1C2E] placeholder-[#687887] rounded-xl focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#566A77] hover:text-[#1B2A41] cursor-pointer"
              aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {activeTab === 'essays' && (
          <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-0.5 md:pb-0">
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
                className={`min-h-[38px] px-3 py-1.5 text-xs rounded-xl border transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                    : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium border-[#D5DEE7] hover:bg-[#E9EEF3]'
                }`}
              >
                {isEn ? ENGLISH_PSYCHODYNAMIC_CATEGORIES[cat.id] || cat.label : cat.label}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'defenses' && (
          <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-0.5 md:pb-0">
            {[
              { id: 'all', tr: `Tümü (${DEFENSE_MECHANISMS_DATA.length})`, en: `All (${DEFENSE_MECHANISMS_DATA.length})` },
              { id: 'İlkel (Patolojik / Narsistik)', tr: 'İlkel / Narsistik', en: 'Primitive' },
              { id: 'İmmatür (Olgunlaşmamış)', tr: 'İmmatür', en: 'Immature' },
              { id: 'Nevrotik (Ara Düzey)', tr: 'Nevrotik', en: 'Neurotic' },
              { id: 'Olgun (Matür)', tr: 'Olgun', en: 'Mature' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setDefenseLevelFilter(lvl.id)}
                className={`min-h-[38px] px-3 py-1.5 text-xs rounded-xl border transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                  defenseLevelFilter === lvl.id
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                    : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium border-[#D5DEE7] hover:bg-[#E9EEF3]'
                }`}
              >
                {isEn ? lvl.en : lvl.tr}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'concepts' && (
          <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-0.5 md:pb-0">
            {[
              { id: 'all', tr: 'Tümü (48)', en: 'All (48)' },
              { id: 'psychodynamic_core', tr: 'Psikodinamik (22)', en: 'Psychodynamic (22)' },
              { id: 'cbt_behavioral', tr: 'BDT & Davranış (16)', en: 'CBT & Behavioral (16)' },
              { id: 'attachment_regulation', tr: 'Bağlanma & Duygu (10)', en: 'Attachment & Regulation (10)' }
            ].map((dom) => (
              <button
                key={dom.id}
                type="button"
                onClick={() => setConceptDomainFilter(dom.id as 'all' | PsychologyDomain)}
                className={`min-h-[38px] px-3 py-1.5 text-xs rounded-xl border transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                  conceptDomainFilter === dom.id
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                    : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium border-[#D5DEE7] hover:bg-[#E9EEF3]'
                }`}
              >
                {isEn ? dom.en : dom.tr}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: ESSAYS (20) */}
      {activeTab === 'essays' && (
        <>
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
                          <span>
                            {readingMinutes} {isEn ? 'min' : 'dk'}
                          </span>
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
        </>
      )}

      {/* TAB 2: EGO DEFENSES (24) */}
      {activeTab === 'defenses' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredDefenses.map((def) => (
            <article key={def.id} className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium border border-[#D5DEE7]">
                  {isEn ? DEFENSE_LEVEL_EN[def.level] || def.level : def.level}
                </span>
                <span className="text-[#566A77] font-mono text-[11px]">{def.name}</span>
              </div>
              <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                {isEn ? `${def.name} (${def.turkishName})` : `${def.turkishName} (${def.name})`}
              </h2>
              <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">{def.definition}</p>
              <div className="pt-3 border-t border-[#E9EEF3] pl-3 border-l-2 border-l-[#D5DEE7] text-xs text-[#2D3E4A] leading-relaxed">
                <strong className="text-[#0F1C2E] block mb-0.5">
                  {isEn ? 'Clinical Example:' : 'Klinik Örnek:'}
                </strong>
                {def.clinicalExample}
              </div>
              <div className="pt-3 border-t border-[#E9EEF3] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="pl-3 border-l-2 border-[#C8A482] text-[#5C3A21] leading-relaxed">
                  <strong className="block mb-0.5">{isEn ? 'Clinical Context' : 'İlişkili Klinik'}</strong>
                  {def.associatedPathology}
                </div>
                <div className="pl-3 border-l-2 border-[#AAB7C4] text-[#1B2A41] leading-relaxed">
                  <strong className="block mb-0.5">{isEn ? 'Therapeutic Stance' : 'Terapötik Yaklaşım'}</strong>
                  {def.therapeuticApproach}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 3: SCHOOLS & THEORISTS (14) */}
      {activeTab === 'schools' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredSchools.map((school) => (
            <article key={school.id} className="bg-white border border-[#D5DEE7] rounded-2xl p-6 space-y-4">
              <div className="space-y-1 border-b border-[#E9EEF3] pb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#566A77] block">
                  {school.theorists}
                </span>
                <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">{school.title}</h2>
              </div>
              <div className="divide-y divide-[#E9EEF3]">
                {school.coreConcepts.map((cc, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <h3 className="text-xs sm:text-sm font-semibold text-[#1B2A41]">{cc.term}</h3>
                    <p className="text-xs text-[#2D3E4A] leading-relaxed">{cc.explanation}</p>
                    <p className="text-[11px] text-[#4E616E] italic">{cc.clinicalApplication}</p>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-[#E9EEF3] pl-3.5 border-l-2 border-l-[#1B2A41]/30 text-xs text-[#0F1C2E] leading-relaxed">
                <strong>{isEn ? 'Psychiatric Relevance: ' : 'Psikiyatride Klinik Önemi: '}</strong>
                {school.clinicalRelevanceInPsychiatry}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 4: EXPANDED PSYCHODYNAMIC, CBT & ATTACHMENT CONCEPTS (48) */}
      {activeTab === 'concepts' && (
        <Suspense
          fallback={
            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
              {isEn ? 'Loading psychology concepts...' : 'Psikoloji kavramları yükleniyor...'}
            </div>
          }
        >
          {!expandedConcepts ? (
            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
              {isEn ? 'Loading psychology concepts...' : 'Psikoloji kavramları yükleniyor...'}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredExpandedConcepts.map((c) => (
                <article
                  key={c.id}
                  className="bg-white border border-[#D5DEE7]/80 rounded-2xl p-5 sm:p-6 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] pb-2 border-b border-[#E9EEF3]">
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium">
                        {isEn ? c.frameworkLabelEn : c.frameworkLabelTr}
                      </span>
                      <span className="text-[#566A77] truncate">{c.references[0]}</span>
                    </div>
                    <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                      {isEn ? c.titleEn : c.titleTr}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-[1.68]">
                      {isEn ? c.summaryEn : c.summaryTr}
                    </p>
                    <div className="pl-3.5 py-1 border-l-2 border-[#D5DEE7] text-xs text-[#2D3E4A]">
                      <strong className="text-[#0F1C2E]">
                        {isEn ? 'Everyday / Clinical Example: ' : 'Örnek: '}
                      </strong>
                      {isEn ? c.exampleEn : c.exampleTr}
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#FDF7F2]/80 border border-[#ECD6C4]/80 text-[11px] text-[#5C3A21]">
                      <strong>{isEn ? 'Scientific Status: ' : 'Bilimsel Çerçeve Notu: '}</strong>
                      {isEn ? c.evidenceNoteEn : c.evidenceNoteTr}
                    </div>
                  </div>
                  <div className="pt-2.5 border-t border-[#E9EEF3] text-[11px] text-[#566A77]">
                    {c.references.join(' · ')}
                  </div>
                </article>
              ))}
            </div>
          )}
        </Suspense>
      )}

      {/* READER MODAL FOR 20 ESSAYS */}
      {readerArticleId !== null &&
        (() => {
          const article = localizedInsights.find((p) => p.id === readerArticleId);
          if (!article) return null;
          const isFav = isFavorite(`psych_${article.id}`);
          const readingMinutes = Math.max(
            1,
            Math.ceil(
              (article.summary.length + article.realLifeExample.length + article.practicalInsight.length) / 450
            )
          );
          const currentIndex = localizedInsights.findIndex((p) => p.id === readerArticleId);
          const prevArticle = currentIndex > 0 ? localizedInsights[currentIndex - 1] : null;
          const nextArticle =
            currentIndex < localizedInsights.length - 1 ? localizedInsights[currentIndex + 1] : null;

          return (
            <div
              className="fixed inset-0 z-50 overflow-y-auto bg-[#0F1C2E]/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
              onClick={closeReader}
              role="dialog"
              aria-modal="true"
            >
              <div
                className="bg-white border border-[#D5DEE7]/85 rounded-2xl max-w-2xl w-full p-6 sm:p-10 space-y-6 shadow-[0_18px_40px_-16px_rgba(15,28,46,0.16)] relative text-[#0F1C2E]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-[#E9EEF3] pb-4 gap-3">
                  <div className="flex items-center gap-2 text-xs text-[#566A77]">
                    <span className="font-medium text-[#1B2A41]">
                      #{article.id} · {article.concept}
                    </span>
                    <span aria-hidden="true" className="text-[#AAB7C4]">
                      ·
                    </span>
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

                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                      {article.categoryLabel}
                    </span>
                    <h2 className="font-serif font-semibold text-2xl sm:text-[27px] text-[#0F1C2E] leading-snug">
                      {article.title}
                    </h2>
                  </div>

                  <p className="text-[15px] text-[#2C3E4A] leading-[1.78] max-w-[65ch]">
                    {article.summary}
                  </p>

                  <div className="pt-4 border-t border-[#E9EEF3] space-y-5">
                    <div className="pl-4 border-l-2 border-[#D5DEE7] space-y-1.5">
                      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#566A77] block">
                        {isEn ? 'Everyday Life Vignette' : 'Gündelik Yaşamdan Bir Kesit'}
                      </span>
                      <p className="text-sm text-[#0F1C2E] leading-relaxed italic">
                        &ldquo;{article.realLifeExample}&rdquo;
                      </p>
                    </div>

                    <div className="pl-4 border-l-2 border-[#1B2A41]/40 space-y-1.5">
                      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#1B2A41] block">
                        {isEn ? 'What You Can Do When You Notice This' : 'Bunu Fark Ettiğinizde Ne Yapabilirsiniz?'}
                      </span>
                      <p className="text-sm text-[#0F1C2E] leading-relaxed">{article.practicalInsight}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9EEF3] flex items-center justify-between gap-3 text-xs">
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
