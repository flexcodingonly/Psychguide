import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  Home,
  Library,
  Search,
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  SEXUAL_HEALTH_BIBLIOGRAPHY_MAP,
  SEXUAL_HEALTH_GUIDELINES,
  SEXUAL_HEALTH_MODULES,
  SEXUAL_HEALTH_MODULES_MAP,
  SEXUAL_HEALTH_TEXTBOOKS,
  SEXUAL_HEALTH_TOPICS,
  SexualHealthModuleMeta,
  SexualHealthTopic,
  findSexualHealthModuleBySlug,
  findSexualHealthTopicBySlug
} from '../data/sexualHealthData';
import { getRoutePath, RouteState, syncSeoMetadata, updateRouteUrl } from '../utils/navigation';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import { normalizeSearchText } from '../utils/searchNormalization';

interface SexualHealthViewProps {
  initialTarget?: string;
  onSyncTarget?: (target: string | undefined) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

const DISORDER_LINK_LABELS: Record<string, { tr: string; en: string }> = {
  sexual_dysfunctions_overview: { tr: 'Cinsel İşlev Bozuklukları (DSM-5-TR / ICD-11)', en: 'Sexual Dysfunctions Overview (DSM-5-TR / ICD-11)' },
  paraphilic_disorders_overview: { tr: 'Parafilik Bozukluklar Sınıflandırması', en: 'Paraphilic Disorders Classification' },
  gender_incongruence: { tr: 'Cinsiyet Uyumsuzluğu / Hoşnutsuzluğu', en: 'Gender Incongruence / Dysphoria' },
  peripartum_anxiety_ocd: { tr: 'Peripartum Anksiyete ve OKB', en: 'Peripartum Anxiety & OCD' },
  hyperprolactinemia_iatrogenic: { tr: 'İlaç İlişkili Hiperprolaktinemi', en: 'Medication-Induced Hyperprolactinemia' },
  mdd: { tr: 'Majör Depresif Bozukluk', en: 'Major Depressive Disorder' },
  bipolar_1: { tr: 'Bipolar I Bozukluk', en: 'Bipolar I Disorder' },
  schizophrenia: { tr: 'Şizofreni', en: 'Schizophrenia' },
  ocd: { tr: 'Obsesif Kompulsif Bozukluk', en: 'Obsessive-Compulsive Disorder' },
  ptsd: { tr: 'Travma Sonrası Stres Bozukluğu', en: 'Post-Traumatic Stress Disorder' }
};

const PATIENT_GUIDE_LABELS: Record<string, { tr: string; en: string }> = {
  depression: { tr: 'Depresyon Rehberi (Herkes İçin)', en: 'Depression Guide (Public)' },
  anxiety: { tr: 'Anksiyete Rehberi (Herkes İçin)', en: 'Anxiety Guide (Public)' },
  bipolar: { tr: 'Bipolar Bozukluk Rehberi', en: 'Bipolar Disorder Guide' },
  schizophrenia: { tr: 'Şizofreni Rehberi', en: 'Schizophrenia Guide' },
  ocd: { tr: 'OKB Rehberi', en: 'OCD Guide' },
  ptsd: { tr: 'TSSB ve Travma Rehberi', en: 'PTSD & Trauma Guide' },
  dissociative: { tr: 'Dissosiyatif Belirtiler Rehberi', en: 'Dissociative Symptoms Guide' },
  postpartum: { tr: 'Doğum Sonrası Ruh Sağlığı Rehberi', en: 'Postpartum Mental Health Guide' }
};

const MEDICATION_LABELS: Record<string, string> = {
  sertraline: 'Sertraline',
  escitalopram: 'Escitalopram',
  fluoxetine: 'Fluoxetine',
  paroxetine: 'Paroxetine',
  venlafaxine: 'Venlafaxine',
  duloxetine: 'Duloxetine',
  clomipramine: 'Clomipramine',
  bupropion: 'Bupropion',
  mirtazapine: 'Mirtazapine',
  vortioxetine: 'Vortioxetine',
  agomelatine: 'Agomelatine',
  trazodone: 'Trazodone',
  risperidone: 'Risperidone',
  aripiprazole: 'Aripiprazole',
  haloperidol: 'Haloperidol',
  amisulpride: 'Amisulpride',
  olanzapine: 'Olanzapine',
  quetiapine: 'Quetiapine',
  lithium: 'Lithium',
  valproate: 'Valproate'
};

export const SexualHealthView: React.FC<SexualHealthViewProps> = ({
  initialTarget,
  onSyncTarget,
  onNavigatePortal
}) => {
  const { lang, isEn } = useLanguage();

  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(() => {
    if (!initialTarget) return null;
    if (initialTarget.startsWith('modul/') || initialTarget.startsWith('module/')) {
      const modSlug = initialTarget.split('/')[1];
      return findSexualHealthModuleBySlug(modSlug)?.id || null;
    }
    const directMod = findSexualHealthModuleBySlug(initialTarget);
    if (directMod) return directMod.id;
    const topic = findSexualHealthTopicBySlug(initialTarget);
    return topic?.moduleId || null;
  });

  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(() => {
    if (!initialTarget) return null;
    if (initialTarget.startsWith('modul/') || initialTarget.startsWith('module/')) return null;
    return findSexualHealthTopicBySlug(initialTarget)?.id || null;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [showBibliographyModalView, setShowBibliographyModalView] = useState(false);
  const [favRefreshTick, setFavRefreshTick] = useState(0);

  useEffect(() => {
    if (!initialTarget) {
      setSelectedModuleId(null);
      setSelectedTopicId(null);
      return;
    }
    if (initialTarget.startsWith('modul/') || initialTarget.startsWith('module/')) {
      const modSlug = initialTarget.split('/')[1];
      const mod = findSexualHealthModuleBySlug(modSlug);
      setSelectedModuleId(mod?.id || null);
      setSelectedTopicId(null);
      return;
    }
    const directMod = findSexualHealthModuleBySlug(initialTarget);
    if (directMod) {
      setSelectedModuleId(directMod.id);
      setSelectedTopicId(null);
      return;
    }
    const topic = findSexualHealthTopicBySlug(initialTarget);
    if (topic) {
      setSelectedModuleId(topic.moduleId);
      setSelectedTopicId(topic.id);
    }
  }, [initialTarget]);

  const activeModule: SexualHealthModuleMeta | null = useMemo(
    () => (selectedModuleId ? SEXUAL_HEALTH_MODULES_MAP[selectedModuleId] || null : null),
    [selectedModuleId]
  );

  const activeTopic: SexualHealthTopic | null = useMemo(
    () => (selectedTopicId ? SEXUAL_HEALTH_TOPICS.find((t) => t.id === selectedTopicId) || null : null),
    [selectedTopicId]
  );

  const moduleTopicsMap = useMemo(() => {
    const map: Record<string, SexualHealthTopic[]> = {};
    for (const mod of SEXUAL_HEALTH_MODULES) {
      map[mod.id] = [];
    }
    for (const topic of SEXUAL_HEALTH_TOPICS) {
      if (!map[topic.moduleId]) map[topic.moduleId] = [];
      map[topic.moduleId].push(topic);
    }
    return map;
  }, []);

  const filteredSearchTopics = useMemo(() => {
    const norm = normalizeSearchText(searchQuery);
    if (!norm) return [];
    const tokens = norm.split(' ').filter((w) => w.length >= 2);
    return SEXUAL_HEALTH_TOPICS.filter((topic) => {
      const haystack = normalizeSearchText(
        [
          topic.titleTr,
          topic.titleEn,
          ...(topic.searchAliasesTr || []),
          ...(topic.searchAliasesEn || []),
          topic.paragraphsTr[0] || '',
          topic.paragraphsEn[0] || ''
        ].join(' ')
      );
      if (haystack.includes(norm)) return true;
      return tokens.length > 0 && tokens.every((tok) => haystack.includes(tok));
    });
  }, [searchQuery]);

  const navigateToHub = () => {
    setSelectedModuleId(null);
    setSelectedTopicId(null);
    setShowBibliographyModalView(false);
    const route: RouteState = { portal: 'sexual_health', targetId: undefined, lang };
    onSyncTarget?.(undefined);
    updateRouteUrl(route, false);
    syncSeoMetadata(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToModule = (mod: SexualHealthModuleMeta) => {
    setSelectedModuleId(mod.id);
    setSelectedTopicId(null);
    setShowBibliographyModalView(false);
    const nextTarget = isEn ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`;
    const route: RouteState = { portal: 'sexual_health', targetId: nextTarget, lang };
    onSyncTarget?.(nextTarget);
    updateRouteUrl(route, false);
    syncSeoMetadata(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToTopic = (topic: SexualHealthTopic) => {
    setSelectedModuleId(topic.moduleId);
    setSelectedTopicId(topic.id);
    setShowBibliographyModalView(false);
    const nextTarget = isEn ? topic.enSlug : topic.trSlug;
    const route: RouteState = { portal: 'sexual_health', targetId: nextTarget, lang };
    onSyncTarget?.(nextTarget);
    updateRouteUrl(route, false);
    syncSeoMetadata(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentTopicIndex = activeTopic
    ? SEXUAL_HEALTH_TOPICS.findIndex((t) => t.id === activeTopic.id)
    : -1;
  const prevTopic = currentTopicIndex > 0 ? SEXUAL_HEALTH_TOPICS[currentTopicIndex - 1] : null;
  const nextTopic =
    currentTopicIndex >= 0 && currentTopicIndex < SEXUAL_HEALTH_TOPICS.length - 1
      ? SEXUAL_HEALTH_TOPICS[currentTopicIndex + 1]
      : null;

  const activeTopicIsFavorited = useMemo(() => {
    void favRefreshTick;
    if (!activeTopic) return false;
    return isFavorite(`sexual-health-${activeTopic.id}`);
  }, [activeTopic, favRefreshTick]);

  const handleToggleTopicBookmark = () => {
    if (!activeTopic) return;
    toggleFavorite({
      id: `sexual-health-${activeTopic.id}`,
      title: isEn ? activeTopic.titleEn : activeTopic.titleTr,
      subtitle: isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji',
      category: isEn ? 'Sexual Health' : 'Cinsellik & Psikoloji',
      portal: 'sexual_health',
      targetId: isEn ? activeTopic.enSlug : activeTopic.trSlug
    });
    setFavRefreshTick((n) => n + 1);
  };

  const sidebarTopics = useMemo(() => {
    if (activeModule) return moduleTopicsMap[activeModule.id] || [];
    return [];
  }, [activeModule, moduleTopicsMap]);

  return (
    <div className="space-y-6 pb-8" data-portal="sexual_health">
      {/* Breadcrumb Bar */}
      <nav
        aria-label={isEn ? 'Breadcrumb' : 'İçerik Yolu'}
        className="flex items-center gap-1.5 text-xs text-[#514156] flex-wrap"
      >
        <button
          type="button"
          onClick={() => onNavigatePortal('home')}
          className="inline-flex items-center gap-1 hover:text-[#292333] transition-colors cursor-pointer"
          aria-label={isEn ? 'Home' : 'Ana Sayfa'}
        >
          <Home className="w-3.5 h-3.5" />
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#B1A0AE]" />
        <button
          type="button"
          onClick={navigateToHub}
          className={`transition-colors cursor-pointer ${
            !activeModule && !activeTopic ? 'font-semibold text-[#292333]' : 'hover:text-[#292333]'
          }`}
        >
          {isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji'}
        </button>
        {activeModule && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-[#B1A0AE]" />
            <button
              type="button"
              onClick={() => navigateToModule(activeModule)}
              className={`transition-colors cursor-pointer ${
                !activeTopic ? 'font-semibold text-[#292333]' : 'hover:text-[#292333]'
              }`}
            >
              {isEn ? activeModule.titleEn : activeModule.titleTr}
            </button>
          </>
        )}
        {activeTopic && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-[#B1A0AE]" />
            <span className="font-semibold text-[#292333] truncate max-w-[260px] sm:max-w-none">
              {isEn ? activeTopic.titleEn : activeTopic.titleTr}
            </span>
          </>
        )}
      </nav>

      {/* Portal Editorial Banner */}
      <section className="bg-[#292333] text-[#F7F5F2] border border-[#514156] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#B1A0AE]">
              {isEn
                ? 'TRPSYCH LABS · PSYCHOSEXUAL HEALTH & CLINICAL SEXUAL MEDICINE'
                : 'TRPSYCH LABS · PSİKOSEKSÜEL SAĞLIK VE CİNSEL TIP'}
            </div>
            {!activeModule && !activeTopic ? (
              <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] leading-[1.18] tracking-tight text-[#F7F5F2]">
                {isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji'}
              </h1>
            ) : (
              <div className="font-serif font-semibold text-xl sm:text-2xl leading-snug text-[#F7F5F2]">
                {isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji'}
              </div>
            )}
            <p className="text-sm text-[#E2D9DF] leading-relaxed">
              {isEn
                ? 'Explore sexual health, common sexual difficulties, medication-related effects, relationships, and approaches to therapy.'
                : 'Cinsel sağlık, cinsel işlev sorunları, ilaçların olası etkileri, ilişkiler ve terapi yaklaşımları hakkında bilgi edinin.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowBibliographyModalView((prev) => !prev);
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#514156] hover:bg-[#80677E] text-[#F7F5F2] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Library className="w-4 h-4" />
              <span>{isEn ? 'Sources & Guidelines' : 'Kaynakça ve Kılavuzlar'}</span>
            </button>

            {(activeModule || activeTopic) && (
              <button
                type="button"
                onClick={navigateToHub}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[#80677E] hover:bg-[#514156]/60 text-[#F7F5F2] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isEn ? 'Portal Overview' : 'Ana Portal'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Search + Module Quick Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center pt-1">
          <div className="lg:col-span-5 relative">
            <Search className="w-4 h-4 text-[#B1A0AE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search topics (e.g. SSRI, PSSD, vaginismus, CSBD, ASEX)...'
                  : 'Konularda ara (örn. SSRI, PSSD, vajinismus, CSBD, ASEX)...'
              }
              aria-label={isEn ? 'Filter sexuality & psychology topics' : 'Cinsellik ve psikoloji başlıklarını filtrele'}
              className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-[#1E1926] border border-[#514156] focus:border-[#B1A0AE] text-sm text-[#F7F5F2] placeholder:text-[#B1A0AE] outline-none transition-colors"
            />
          </div>

          <div className="lg:col-span-7 flex items-center gap-1.5 overflow-x-auto lg:overflow-visible lg:flex-wrap pb-1 lg:pb-0 scrollbar-none">
            {SEXUAL_HEALTH_MODULES.map((mod) => {
              const isActive = activeModule?.id === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => navigateToModule(mod)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#F7F5F2] text-[#292333] border-[#F7F5F2] font-semibold'
                      : 'bg-[#362E42] text-[#E2D9DF] border-[#514156] hover:border-[#B1A0AE]'
                  }`}
                >
                  <span className="font-mono mr-1.5 opacity-75">{mod.number}</span>
                  <span>{isEn ? mod.titleEn : mod.titleTr}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Local Filter Results (when search query non-empty) */}
      {searchQuery.trim().length > 0 && (
        <section className="bg-white border border-[#E2D9DF] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-[#E2D9DF] pb-2.5">
            <h2 className="font-serif font-semibold text-base text-[#292333]">
              {isEn
                ? `Filtered Topics (${filteredSearchTopics.length})`
                : `Eşleşen Başlıklar (${filteredSearchTopics.length})`}
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-[#514156] hover:text-[#292333] cursor-pointer"
            >
              {isEn ? 'Clear filter' : 'Filtreyi temizle'}
            </button>
          </div>
          {filteredSearchTopics.length === 0 ? (
            <p className="text-sm text-[#514156]">
              {isEn
                ? 'No topics matched your search terms. Try searching a symptom, medication class, or module keyword.'
                : 'Aramanızla eşleşen başlık bulunamadı. Belirti, ilaç grubu veya modül adı ile yeniden deneyebilirsiniz.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredSearchTopics.map((topic) => {
                const mod = SEXUAL_HEALTH_MODULES_MAP[topic.moduleId];
                const href = getRoutePath('sexual_health', undefined, isEn ? topic.enSlug : topic.trSlug, lang);
                return (
                  <a
                    key={topic.id}
                    href={href}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      setSearchQuery('');
                      navigateToTopic(topic);
                    }}
                    className="min-h-[48px] p-3.5 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] hover:border-[#80677E] transition-colors flex flex-col justify-between gap-1.5"
                  >
                    <div className="text-[11px] font-mono text-[#80677E]">
                      {mod ? `${mod.number} · ${isEn ? mod.titleEn : mod.titleTr}` : topic.number}
                    </div>
                    <div className="text-sm font-medium text-[#292333] leading-snug">
                      {isEn ? topic.titleEn : topic.titleTr}
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Optional Expandable Bibliography Panel */}
      {showBibliographyModalView && (
        <BibliographySection isEn={isEn} onClose={() => setShowBibliographyModalView(false)} />
      )}

      {/* VIEW MODE 1: PORTAL HUB (NO MODULE OR TOPIC SELECTED) */}
      {!activeModule && !activeTopic && (
        <div className="space-y-8">
          {/* 8 Modules Grid */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E2D9DF] pb-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#80677E]">
                  {isEn ? 'EXPLORE BY SUBJECT' : 'KONULARA GÖZ ATIN'}
                </div>
                <h2 className="font-serif font-semibold text-2xl text-[#292333] mt-0.5">
                  {isEn ? 'Browse by Topic' : 'Konu Seçin'}
                </h2>
              </div>
              <span className="text-xs text-[#514156]">
                {isEn
                  ? 'Read the topics that interest you'
                  : 'İlgilendiğiniz konudan başlayın'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SEXUAL_HEALTH_MODULES.map((mod) => {
                const modHref = getRoutePath(
                  'sexual_health',
                  undefined,
                  isEn ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`,
                  lang
                );
                return (
                  <a
                    key={mod.id}
                    href={modHref}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      navigateToModule(mod);
                    }}
                    className="group bg-white hover:bg-[#F7F5F2] border border-[#E2D9DF] hover:border-[#80677E] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-2">
                      <h3 className="font-serif font-semibold text-lg text-[#292333] leading-snug group-hover:text-[#514156] transition-colors">
                        {isEn ? mod.titleEn : mod.titleTr}
                      </h3>
                      <p className="text-xs text-[#514156] leading-relaxed">
                        {isEn ? mod.summaryEn : mod.summaryTr}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E2D9DF] flex items-center justify-between text-xs font-medium text-[#514156] group-hover:text-[#292333]">
                      <span>{isEn ? 'Open module' : 'Modülü incele'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </section>

          {/* Featured Clinical Deep-Dives */}
          <section className="bg-[#F7F5F2] border border-[#E2D9DF] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#80677E]">
                {isEn ? 'HIGH-YIELD CLINICAL GUIDES' : 'ÖNCELİKLİ KLİNİK BAŞVURU REHBERLERİ'}
              </div>
              <h2 className="font-serif font-semibold text-xl text-[#292333]">
                {isEn
                  ? 'Core Psychiatric, Psychopharmacological & Assessment Topics'
                  : 'Psikiyatri, Psikofarmakoloji ve Değerlendirme Çekirdek Başlıkları'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                'ssri-snri-sexual-side-effects',
                'post-ssri-sexual-dysfunction-pssd',
                'antidepressants-comparative-sexual-profile',
                'clinical-management-medication-sexual-side-effects',
                'antipsychotic-hyperprolactinemia',
                'ocd-and-sexual-obsessions',
                'compulsive-sexual-behaviour-disorder-csbd',
                'differential-diagnosis-sexual-dysfunctions',
                'sexual-function-assessment-scales'
              ].map((topicId) => {
                const topic = SEXUAL_HEALTH_TOPICS.find((t) => t.id === topicId);
                if (!topic) return null;
                const href = getRoutePath('sexual_health', undefined, isEn ? topic.enSlug : topic.trSlug, lang);
                return (
                  <a
                    key={topic.id}
                    href={href}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      navigateToTopic(topic);
                    }}
                    className="min-h-[52px] bg-white hover:bg-[#EFEAE5]/60 border border-[#E2D9DF] hover:border-[#80677E] rounded-xl p-4 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-[11px] font-mono text-[#80677E] tabular-nums">
                        #{String(topic.number).padStart(2, '0')}
                      </div>
                      <div className="text-sm font-semibold text-[#292333] leading-snug">
                        {isEn ? topic.titleEn : topic.titleTr}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#80677E] shrink-0" />
                  </a>
                );
              })}
            </div>
          </section>

          {/* Complete Structured Index by Module */}
          <section className="space-y-4">
            <h2 className="font-serif font-semibold text-xl text-[#292333]">
              {isEn ? 'Complete Topic Directory' : 'Tam İçerik Dizini'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SEXUAL_HEALTH_MODULES.map((mod) => {
                const modTopics = moduleTopicsMap[mod.id] || [];
                return (
                  <div
                    key={mod.id}
                    className="bg-white border border-[#E2D9DF] rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-[#E2D9DF] pb-2.5">
                      <button
                        type="button"
                        onClick={() => navigateToModule(mod)}
                        className="text-left font-serif font-semibold text-base text-[#292333] hover:text-[#514156] cursor-pointer"
                      >
                        <span className="font-mono text-xs text-[#80677E] mr-2">{mod.number}</span>
                        {isEn ? mod.titleEn : mod.titleTr}
                      </button>
                      <span className="text-[11px] font-mono text-[#80677E] shrink-0 tabular-nums">
                        {modTopics.length}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {modTopics.map((topic) => {
                        const href = getRoutePath(
                          'sexual_health',
                          undefined,
                          isEn ? topic.enSlug : topic.trSlug,
                          lang
                        );
                        return (
                          <li key={topic.id}>
                            <a
                              href={href}
                              onClick={(e) => {
                                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                                e.preventDefault();
                                navigateToTopic(topic);
                              }}
                              className="min-h-[38px] py-1.5 px-2 -mx-2 rounded-lg hover:bg-[#F7F5F2] flex items-center justify-between gap-2 text-sm text-[#292333] hover:text-[#514156] transition-colors"
                            >
                              <span className="truncate">
                                <span className="font-mono text-xs text-[#80677E] mr-2 tabular-nums">
                                  {String(topic.number).padStart(2, '0')}
                                </span>
                                {isEn ? topic.titleEn : topic.titleTr}
                              </span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#B1A0AE] shrink-0" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Foundational Bibliography Always Accessible */}
          <BibliographySection isEn={isEn} />
        </div>
      )}

      {/* VIEW MODE 2 & 3: TWO-COLUMN MODULE / TOPIC WORKSPACE */}
      {activeModule && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Navigation Sidebar */}
          <aside className="lg:col-span-4 bg-white border border-[#E2D9DF] rounded-2xl p-4 space-y-3 lg:sticky lg:top-20">
            <div className="border-b border-[#E2D9DF] pb-3 space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#80677E]">
                {isEn ? `MODULE ${activeModule.number}` : `MODÜL ${activeModule.number}`}
              </div>
              <button
                type="button"
                onClick={() => navigateToModule(activeModule)}
                className="text-left font-serif font-semibold text-lg text-[#292333] hover:text-[#514156] transition-colors cursor-pointer"
              >
                {isEn ? activeModule.titleEn : activeModule.titleTr}
              </button>
            </div>

            <nav aria-label={isEn ? 'Module topics' : 'Modül başlıkları'} className="space-y-1">
              {sidebarTopics.map((topic) => {
                const isSelected = activeTopic?.id === topic.id;
                const href = getRoutePath('sexual_health', undefined, isEn ? topic.enSlug : topic.trSlug, lang);
                return (
                  <a
                    key={topic.id}
                    href={href}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      navigateToTopic(topic);
                    }}
                    className={`min-h-[42px] px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs sm:text-[13px] transition-colors ${
                      isSelected
                        ? 'bg-[#292333] text-[#F7F5F2] font-semibold'
                        : 'text-[#292333] hover:bg-[#F7F5F2]'
                    }`}
                  >
                    <span className="leading-snug">
                      <span className={`font-mono mr-2 tabular-nums ${isSelected ? 'text-[#B1A0AE]' : 'text-[#80677E]'}`}>
                        {String(topic.number).padStart(2, '0')}
                      </span>
                      {isEn ? topic.titleEn : topic.titleTr}
                    </span>
                    <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#B1A0AE]' : 'text-[#B1A0AE]'}`} />
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#E2D9DF] flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={navigateToHub}
                className="text-[#514156] hover:text-[#292333] font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isEn ? 'All 8 modules' : 'Tüm 8 modül'}</span>
              </button>
              <span className="font-mono text-[#80677E] tabular-nums">
                {sidebarTopics.length} {isEn ? 'topics' : 'konu'}
              </span>
            </div>
          </aside>

          {/* Right Reading Area */}
          <div className="lg:col-span-8 space-y-6">
            {!activeTopic ? (
              /* MODULE HUB VIEW */
              <article className="bg-white border border-[#E2D9DF] rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-3 border-b border-[#E2D9DF] pb-5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.11em] text-[#80677E]">
                    {isEn ? `MODULE ${activeModule.number} OVERVIEW` : `MODÜL ${activeModule.number} GENEL BAKIŞ`}
                  </div>
                  <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#292333] leading-tight">
                    {isEn ? activeModule.titleEn : activeModule.titleTr}
                  </h1>
                  <p className="text-sm sm:text-base text-[#292333] leading-relaxed">
                    {isEn ? activeModule.summaryEn : activeModule.summaryTr}
                  </p>
                  <p className="text-sm text-[#514156] leading-relaxed">
                    {isEn ? activeModule.scopeEn : activeModule.scopeTr}
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="font-serif font-semibold text-lg text-[#292333]">
                    {isEn ? 'Topics in This Module' : 'Bu Modüldeki Konu Başlıkları'}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sidebarTopics.map((topic) => {
                      const href = getRoutePath(
                        'sexual_health',
                        undefined,
                        isEn ? topic.enSlug : topic.trSlug,
                        lang
                      );
                      return (
                        <a
                          key={topic.id}
                          href={href}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                            e.preventDefault();
                            navigateToTopic(topic);
                          }}
                          className="min-h-[60px] p-4 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] hover:border-[#80677E] flex items-start justify-between gap-3 transition-colors"
                        >
                          <div className="space-y-1">
                            <div className="text-[11px] font-mono text-[#80677E] tabular-nums">
                              #{String(topic.number).padStart(2, '0')}
                            </div>
                            <div className="text-sm font-semibold text-[#292333] leading-snug">
                              {isEn ? topic.titleEn : topic.titleTr}
                            </div>
                            <p className="text-xs text-[#514156] line-clamp-2 leading-relaxed">
                              {isEn ? topic.paragraphsEn[0] : topic.paragraphsTr[0]}
                            </p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#80677E] shrink-0 mt-1" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Module Key Bibliography */}
                <div className="border-t border-[#E2D9DF] pt-5 space-y-3">
                  <h3 className="font-serif font-semibold text-base text-[#292333]">
                    {isEn ? 'Primary Module References' : 'Modül Temel Kaynakları'}
                  </h3>
                  <ul className="space-y-2 text-xs text-[#514156]">
                    {activeModule.keyRefs.map((refId) => {
                      const refItem = SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId];
                      if (!refItem) return null;
                      return (
                        <li key={refId} className="flex items-start gap-2 leading-relaxed">
                          <span className="font-mono font-semibold text-[#292333] shrink-0">[{refItem.code}]</span>
                          <span>
                            {isEn ? refItem.citationEn : refItem.citationTr}{' '}
                            <a
                              href={refItem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 text-[#514156] hover:text-[#292333] underline underline-offset-2"
                            >
                              <span>{isEn ? 'Source' : 'Kaynak'}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            ) : (
              /* TOPIC ARTICLE VIEW */
              <article className="bg-white border border-[#E2D9DF] rounded-2xl p-6 sm:p-8 space-y-6">
                <header className="space-y-3 border-b border-[#E2D9DF] pb-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono uppercase tracking-[0.11em] text-[#80677E] tabular-nums">
                      {isEn
                        ? `MODULE ${activeModule.number} · TOPIC #${String(activeTopic.number).padStart(2, '0')}`
                        : `MODÜL ${activeModule.number} · KONU #${String(activeTopic.number).padStart(2, '0')}`}
                    </span>

                    <button
                      type="button"
                      onClick={handleToggleTopicBookmark}
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        activeTopicIsFavorited
                          ? 'bg-[#292333] text-[#F7F5F2] border-[#292333]'
                          : 'bg-[#F7F5F2] text-[#292333] border-[#E2D9DF] hover:border-[#80677E]'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>
                        {activeTopicIsFavorited
                          ? isEn
                            ? 'Saved'
                            : 'Kaydedildi'
                          : isEn
                            ? 'Save'
                            : 'Kaydet'}
                      </span>
                    </button>
                  </div>

                  <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#292333] leading-tight">
                    {isEn ? activeTopic.titleEn : activeTopic.titleTr}
                  </h1>
                </header>

                {/* Main Article Paragraphs */}
                <div className="space-y-4 text-[15px] leading-[1.72] text-[#292333]">
                  {(isEn ? activeTopic.paragraphsEn : activeTopic.paragraphsTr).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Source-Grounded Clinical Sections */}
                {(isEn ? activeTopic.sectionsEn : activeTopic.sectionsTr)?.map((sec, sIdx) => (
                  <section
                    key={`${activeTopic.id}-sec-${sIdx}`}
                    className="bg-[#FAF8F6] border border-[#E2D9DF] rounded-2xl p-5 space-y-3"
                  >
                    <h2 className="font-serif font-semibold text-base sm:text-lg text-[#292333]">
                      {sec.heading}
                    </h2>
                    <div className="space-y-2.5 text-[14.5px] leading-[1.7] text-[#292333]">
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </section>
                ))}

                {(isEn ? activeTopic.limitationsEn : activeTopic.limitationsTr)?.length ? (
                  <div className="bg-[#F7F5F2] border border-[#E2D9DF] rounded-xl px-4 py-3 text-xs text-[#514156] space-y-1">
                    <div className="font-mono uppercase tracking-[0.08em] text-[#80677E]">
                      {isEn ? 'CLINICAL BOUNDARIES' : 'KLİNİK SINIRLAR'}
                    </div>
                    <ul className="list-disc pl-4 space-y-1">
                      {(isEn ? activeTopic.limitationsEn : activeTopic.limitationsTr)!.map((lim, lIdx) => (
                        <li key={lIdx}>{lim}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {/* Discreet Evidence-Development Notice (Only for shorter developing articles) */}
                {activeTopic.contentStatus === 'developing' && (
                  <div className="bg-[#F7F5F2] border border-[#E2D9DF] rounded-xl px-4 py-3 text-xs text-[#514156] leading-relaxed">
                    {isEn
                      ? 'This topic is undergoing further evidence-based development.'
                      : 'Bu konu bilimsel kaynaklar doğrultusunda geliştirilmektedir.'}
                  </div>
                )}

                {/* Structured Bullets / Pathway Steps */}
                {(isEn ? activeTopic.bulletsEn : activeTopic.bulletsTr) && (
                  <div className="bg-[#F7F5F2] border border-[#E2D9DF] rounded-2xl p-5 space-y-2.5">
                    <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#80677E]">
                      {isEn ? 'CLINICAL STRUCTURE & KEY POINTS' : 'KLİNİK ÇERÇEVE VE TEMEL NOKTALAR'}
                    </div>
                    <ul className="space-y-2 text-sm text-[#292333]">
                      {(isEn ? activeTopic.bulletsEn : activeTopic.bulletsTr)!.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="font-mono text-xs text-[#80677E] mt-0.5 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Structured Table (Qualitative Drug Profiles, 4P Formulation, Differential, Scales) */}
                {activeTopic.table && (
                  <div className="space-y-2.5">
                    <h2 className="font-serif font-semibold text-base text-[#292333]">
                      {isEn ? activeTopic.table.captionEn : activeTopic.table.captionTr}
                    </h2>
                    <div className="overflow-x-auto border border-[#E2D9DF] rounded-2xl">
                      <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                        <thead className="bg-[#292333] text-[#F7F5F2]">
                          <tr>
                            {(isEn ? activeTopic.table.headersEn : activeTopic.table.headersTr).map((hdr, idx) => (
                              <th key={idx} className="px-4 py-3 font-semibold whitespace-nowrap">
                                {hdr}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2D9DF] bg-white">
                          {(isEn ? activeTopic.table.rowsEn : activeTopic.table.rowsTr).map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#F7F5F2]/70 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 align-top leading-relaxed ${
                                    cIdx === 0 ? 'font-semibold text-[#292333]' : 'text-[#514156]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Clinical Note */}
                {(isEn ? activeTopic.clinicalNoteEn : activeTopic.clinicalNoteTr) && (
                  <div className="bg-[#F7F5F2] border border-[#E2D9DF] rounded-2xl p-4 sm:p-5 space-y-1.5">
                    <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#514156]">
                      {isEn ? 'CLINICAL NOTE' : 'KLİNİK NOT'}
                    </div>
                    <p className="text-sm text-[#292333] leading-relaxed">
                      {isEn ? activeTopic.clinicalNoteEn : activeTopic.clinicalNoteTr}
                    </p>
                  </div>
                )}

                {/* Cross-Links to Platform Resources */}
                {activeTopic.crossLinks && (
                  <div className="border-t border-[#E2D9DF] pt-5 space-y-3">
                    <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#80677E]">
                      {isEn ? 'RELATED PLATFORM REFERENCES' : 'İLİŞKİLİ PLATFORM KAYNAKLARI'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeTopic.crossLinks.disorders?.map((disId) => {
                        const lbl = DISORDER_LINK_LABELS[disId];
                        return (
                          <button
                            key={disId}
                            type="button"
                            onClick={() => onNavigatePortal('professional', 'disorders', disId)}
                            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] text-xs font-medium text-[#292333] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <Stethoscope className="w-3.5 h-3.5 text-[#514156]" />
                            <span>{lbl ? (isEn ? lbl.en : lbl.tr) : disId}</span>
                          </button>
                        );
                      })}
                      {activeTopic.crossLinks.medications?.map((medId) => (
                        <button
                          key={medId}
                          type="button"
                          onClick={() => onNavigatePortal('professional', 'treatments', medId)}
                          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] text-xs font-medium text-[#292333] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#514156]" />
                          <span>
                            {MEDICATION_LABELS[medId] || medId}{' '}
                            {isEn ? 'Monograph' : 'Monografı'}
                          </span>
                        </button>
                      ))}
                      {activeTopic.crossLinks.patientGuides?.map((pgId) => {
                        const lbl = PATIENT_GUIDE_LABELS[pgId];
                        return (
                          <button
                            key={pgId}
                            type="button"
                            onClick={() => onNavigatePortal('patient', undefined, pgId)}
                            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] text-xs font-medium text-[#292333] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-[#514156]" />
                            <span>{lbl ? (isEn ? lbl.en : lbl.tr) : pgId}</span>
                          </button>
                        );
                      })}
                      {activeTopic.crossLinks.therapies?.map((thId) => (
                        <button
                          key={thId}
                          type="button"
                          onClick={() => onNavigatePortal('patient', undefined, isEn ? 'therapies' : 'terapiler')}
                          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] text-xs font-medium text-[#292333] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#514156]" />
                          <span>
                            {thId.toUpperCase()} · {isEn ? 'Psychotherapy Guide' : 'Psikoterapi Rehberi'}
                          </span>
                        </button>
                      ))}
                      {activeTopic.crossLinks.scales?.map((scaleId) => (
                        <button
                          key={scaleId}
                          type="button"
                          onClick={() => onNavigatePortal('professional', 'scales', scaleId)}
                          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] text-xs font-medium text-[#292333] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Compass className="w-3.5 h-3.5 text-[#514156]" />
                          <span>
                            {scaleId.toUpperCase()} · {isEn ? 'Scale Reference' : 'Ölçek Referansı'}
                          </span>
                        </button>
                      ))}
                      {activeTopic.crossLinks.clinicalSections?.map((cs) => (
                        <button
                          key={`${cs.section}-${cs.labelEn}`}
                          type="button"
                          onClick={() => onNavigatePortal('professional', cs.section)}
                          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#EFEAE5] border border-[#E2D9DF] text-xs font-medium text-[#292333] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Stethoscope className="w-3.5 h-3.5 text-[#514156]" />
                          <span>{isEn ? cs.labelEn : cs.labelTr}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Topic References */}
                <div className="border-t border-[#E2D9DF] pt-5 space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#80677E]">
                    {isEn ? 'PRIMARY REFERENCES & GUIDELINES' : 'TEMEL KAYNAKLAR VE KILAVUZLAR'}
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#514156]">
                    {activeTopic.references.map((refId) => {
                      const refItem = SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId];
                      if (!refItem) return null;
                      return (
                        <li key={refId} className="leading-relaxed">
                          <span className="font-mono font-semibold text-[#292333] mr-1.5">[{refItem.code}]</span>
                          <span>{isEn ? refItem.citationEn : refItem.citationTr} </span>
                          <a
                            href={refItem.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 underline underline-offset-2 hover:text-[#292333]"
                          >
                            <span>{isEn ? 'Reference' : 'Bağlantı'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="text-[11px] text-[#80677E] leading-relaxed pt-1">
                    {isEn
                      ? 'Educational & clinical reference content; does not substitute for direct medical evaluation, physical workup, or regulatory prescribing information.'
                      : 'Eğitim ve klinik başvuru amaçlıdır; bireysel hekim muayenesi, fiziksel değerlendirme veya resmi KÜB/ilaç prospektüsü bilgisinin yerine geçmez.'}
                  </p>
                </div>

                {/* Prev / Next Topic Footer */}
                <div className="border-t border-[#E2D9DF] pt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  {prevTopic ? (
                    <button
                      type="button"
                      onClick={() => navigateToTopic(prevTopic)}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E2D9DF] hover:border-[#80677E] bg-[#F7F5F2] text-left flex items-center gap-2 text-xs font-medium text-[#292333] cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-[#514156] shrink-0" />
                      <span className="truncate">{isEn ? prevTopic.titleEn : prevTopic.titleTr}</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextTopic && (
                    <button
                      type="button"
                      onClick={() => navigateToTopic(nextTopic)}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E2D9DF] hover:border-[#80677E] bg-[#F7F5F2] text-right flex items-center justify-end gap-2 text-xs font-medium text-[#292333] cursor-pointer transition-colors"
                    >
                      <span className="truncate">{isEn ? nextTopic.titleEn : nextTopic.titleTr}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#514156] shrink-0" />
                    </button>
                  )}
                </div>
              </article>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const BibliographySection: React.FC<{ isEn: boolean; onClose?: () => void }> = ({ isEn, onClose }) => {
  return (
    <section className="bg-white border border-[#E2D9DF] rounded-2xl p-6 sm:p-7 space-y-5">
      <div className="flex items-start justify-between gap-4 border-b border-[#E2D9DF] pb-4">
        <div className="space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#80677E]">
            {isEn ? 'FOUNDATIONAL BIBLIOGRAPHY & CLINICAL GUIDELINES' : 'TEMEL KAYNAKÇA VE KLİNİK KILAVUZLAR'}
          </div>
          <h2 className="font-serif font-semibold text-xl text-[#292333]">
            {isEn
              ? 'Academic Textbooks & International Authoritative Guidelines'
              : 'Temel Akademik Kitaplar ve Uluslararası Klinik Kılavuzlar'}
          </h2>
          <p className="text-xs text-[#514156] leading-relaxed max-w-3xl">
            {isEn
              ? 'Where older textbook formulations differ from newer consensus guidelines or official FDA, EMA, or TITCK drug labeling, current clinical guidelines and regulatory safety communications take precedence.'
              : 'Eski ders kitabı anlatımlarının güncel uluslararası kılavuzlar veya resmi FDA, EMA ve TİTCK ilaç ruhsat bilgileriyle farklılaştığı durumlarda güncel kılavuzlar ve düzenleyici otorite uyarıları esas alınır.'}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-[#514156] hover:text-[#292333] shrink-0 cursor-pointer"
          >
            {isEn ? 'Close' : 'Kapat'}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-[0.09em] text-[#514156]">
            {isEn ? 'Foundational Textbooks (B1–B4)' : 'Temel Ders Kitapları (B1–B4)'}
          </h3>
          <ul className="space-y-3 text-xs text-[#292333]">
            {SEXUAL_HEALTH_TEXTBOOKS.map((item) => (
              <li key={item.id} className="p-3.5 rounded-xl bg-[#F7F5F2] border border-[#E2D9DF] space-y-1">
                <div className="font-semibold">
                  <span className="font-mono text-[#80677E] mr-1.5">[{item.code}]</span>
                  {isEn ? item.citationEn : item.citationTr}
                </div>
                <p className="text-[#514156] leading-relaxed">{isEn ? item.scopeEn : item.scopeTr}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-[0.09em] text-[#514156]">
            {isEn ? 'Clinical Guidelines & Classifications (G1–G11)' : 'Klinik Kılavuzlar ve Sınıflandırmalar (G1–G11)'}
          </h3>
          <ul className="space-y-2.5 text-xs text-[#292333]">
            {SEXUAL_HEALTH_GUIDELINES.map((item) => (
              <li key={item.id} className="p-3 rounded-xl bg-[#F7F5F2] border border-[#E2D9DF] space-y-1">
                <div className="font-semibold flex items-center justify-between gap-2">
                  <span>
                    <span className="font-mono text-[#80677E] mr-1.5">[{item.code}]</span>
                    {isEn ? item.citationEn : item.citationTr}
                  </span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#514156] hover:text-[#292333] shrink-0"
                    aria-label={isEn ? `Open ${item.code}` : `${item.code} kaynağını aç`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-[#514156] leading-relaxed">{isEn ? item.scopeEn : item.scopeTr}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
