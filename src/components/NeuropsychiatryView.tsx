import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  Home,
  Layers,
  Microscope,
  Search,
  ShieldAlert,
  Stethoscope
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  NEUROPSYCHIATRY_CATEGORIES,
  NEUROPSYCHIATRY_CATEGORY_MAP,
  NEUROPSYCHIATRY_TOPICS,
  NEUROPSYCHIATRY_TOPICS_BY_CATEGORY,
  findNeuropsychCategoryBySlug,
  findNeuropsychTopicBySlug,
  resolveNeuropsychTopicRef,
  type NeuropsychCategory,
  type NeuropsychCategoryId,
  type NeuropsychTopic
} from '../data/neuropsychiatry';
import { getRoutePath, syncSeoMetadata, updateRouteUrl, type RouteState } from '../utils/navigation';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import { normalizeSearchText } from '../utils/searchNormalization';
import { extractVerifiedAcademicLinks } from '../utils/verifiedAcademicLinks';
import { EvidenceLensDrawer } from './EvidenceLensDrawer';

interface NeuropsychiatryViewProps {
  initialTarget?: string;
  onSyncTarget?: (target: string | undefined) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

const ACCENT_CLASSES: Record<
  NeuropsychCategory['accentTone'],
  { border: string; codeText: string; highlight: string; hoverBorder: string; glowBg: string }
> = {
  indigo: {
    border: 'border-indigo-500/30',
    codeText: 'text-[#818CF8]',
    highlight: 'text-[#818CF8]',
    hoverBorder: 'hover:border-[#818CF8]/60',
    glowBg: 'bg-indigo-500/10'
  },
  violet: {
    border: 'border-violet-500/30',
    codeText: 'text-[#A78BFA]',
    highlight: 'text-[#A78BFA]',
    hoverBorder: 'hover:border-[#A78BFA]/60',
    glowBg: 'bg-violet-500/10'
  },
  cyan: {
    border: 'border-cyan-500/30',
    codeText: 'text-[#22D3EE]',
    highlight: 'text-[#22D3EE]',
    hoverBorder: 'hover:border-[#22D3EE]/60',
    glowBg: 'bg-cyan-500/10'
  }
};

const NeuralSchematicSvg: React.FC<{
  schematicKey: NeuropsychCategory['schematicKey'];
  accentTone: NeuropsychCategory['accentTone'];
  className?: string;
}> = ({ schematicKey, accentTone, className = 'w-12 h-12' }) => {
  const strokePrimary =
    accentTone === 'cyan' ? '#22D3EE' : accentTone === 'violet' ? '#A78BFA' : '#818CF8';
  const strokeSecondary = accentTone === 'cyan' ? '#818CF8' : '#22D3EE';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Subtle outer anatomical reticle */}
      <circle cx="32" cy="32" r="28" stroke="#1E293B" strokeWidth="1.25" strokeDasharray="3 3" />
      {schematicKey === 'cortex_limbic' && (
        <>
          <path
            d="M16 35C16 22 24 14 34 14C44 14 50 21 50 31C50 40 44 46 36 46C30 46 26 42 25 36"
            stroke={strokePrimary}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M24 31C26 25 32 23 37 25C41 27 42 33 38 37C35 40 29 39 27 35"
            stroke={strokeSecondary}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="33" cy="32" r="2.5" fill={strokeSecondary} />
        </>
      )}
      {schematicKey === 'vascular_subcortical' && (
        <>
          <path
            d="M32 50V30M32 30L21 20M32 30L43 20M25 24L17 27M39 24L47 27"
            stroke={strokePrimary}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="32" cy="24" rx="16" ry="10" stroke={strokeSecondary} strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="21" cy="20" r="2.2" fill={strokeSecondary} />
          <circle cx="43" cy="20" r="2.2" fill={strokeSecondary} />
        </>
      )}
      {schematicKey === 'basal_ganglia' && (
        <>
          <path
            d="M21 38C18 30 22 20 32 18C42 16 47 24 44 33"
            stroke={strokePrimary}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <ellipse cx="30" cy="33" rx="6" ry="9" stroke={strokeSecondary} strokeWidth="1.6" />
          <circle cx="40" cy="35" r="4" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M30 42L40 39" stroke={strokeSecondary} strokeWidth="1.4" strokeDasharray="2 2" />
        </>
      )}
      {schematicKey === 'temporal_network' && (
        <>
          <path
            d="M15 34L22 34L26 19L31 46L36 23L40 36L49 36"
            stroke={strokePrimary}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="19" r="2" fill={strokeSecondary} />
          <circle cx="36" cy="23" r="2" fill={strokeSecondary} />
        </>
      )}
      {schematicKey === 'frontal_diffuse' && (
        <>
          <path d="M18 24L46 40M46 24L18 40M32 15V49" stroke="#334155" strokeWidth="1.2" />
          <path d="M18 24C24 16 40 16 46 24" stroke={strokePrimary} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="28" r="2.5" fill={strokeSecondary} />
          <circle cx="40" cy="28" r="2.5" fill={strokePrimary} />
          <circle cx="32" cy="40" r="2.5" fill={strokeSecondary} />
        </>
      )}
      {schematicKey === 'neuroimmune_bbb' && (
        <>
          <path d="M15 24H49M15 40H49" stroke={strokePrimary} strokeWidth="1.75" strokeLinecap="round" />
          <rect x="20" y="27" width="8" height="10" rx="2" stroke={strokeSecondary} strokeWidth="1.5" />
          <rect x="36" y="27" width="8" height="10" rx="2" stroke={strokeSecondary} strokeWidth="1.5" />
          <path d="M32 16V48" stroke={strokePrimary} strokeWidth="1.2" strokeDasharray="2 2" />
        </>
      )}
      {schematicKey === 'predictive_network' && (
        <>
          <path
            d="M20 22H44L32 45L20 22Z"
            stroke={strokePrimary}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="22" r="2.5" fill={strokeSecondary} />
          <circle cx="44" cy="22" r="2.5" fill={strokePrimary} />
          <circle cx="32" cy="45" r="2.5" fill={strokeSecondary} />
          <path d="M26 30H38" stroke={strokeSecondary} strokeWidth="1.4" strokeDasharray="2 2" />
        </>
      )}
      {schematicKey === 'synaptic_developmental' && (
        <>
          <path d="M16 32H28M36 32H48" stroke={strokePrimary} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M28 24V40" stroke={strokeSecondary} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M36 22C33 27 33 37 36 42" stroke={strokePrimary} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="28" r="1.6" fill={strokeSecondary} />
          <circle cx="32" cy="36" r="1.6" fill={strokeSecondary} />
        </>
      )}
      {schematicKey === 'hypothalamic_circadian' && (
        <>
          <circle cx="32" cy="32" r="13" stroke={strokePrimary} strokeWidth="1.75" />
          <path d="M32 19A13 13 0 0 1 32 45" fill={strokeSecondary} fillOpacity="0.16" />
          <path d="M32 23V32L39 36" stroke={strokeSecondary} strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
      {schematicKey === 'circuit_localization' && (
        <>
          <rect x="18" y="18" width="28" height="28" rx="4" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M32 18V46M18 32H46" stroke="#334155" strokeWidth="1.2" />
          <circle cx="25" cy="25" r="3" stroke={strokeSecondary} strokeWidth="1.5" />
          <circle cx="39" cy="39" r="3" fill={strokePrimary} />
        </>
      )}
      {schematicKey === 'multimodal_imaging' && (
        <>
          <ellipse cx="32" cy="32" rx="14" ry="18" stroke={strokePrimary} strokeWidth="1.6" />
          <path d="M24 27C27 25 37 25 40 27M23 36C27 38 37 38 41 36" stroke={strokeSecondary} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15" y1="32" x2="49" y2="32" stroke="#475569" strokeWidth="1.1" strokeDasharray="2 2" />
        </>
      )}
      {schematicKey === 'receptor_toxicity' && (
        <>
          <path
            d="M32 16L46 24V40L32 48L18 40V24L32 16Z"
            stroke={strokePrimary}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M32 24V34M32 38.5V40" stroke={strokeSecondary} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

function parseInitialCategory(target?: string): NeuropsychCategoryId | null {
  if (target) {
    if (target.startsWith('cat:')) {
      const code = target.slice(4).trim().toUpperCase();
      if (NEUROPSYCHIATRY_CATEGORY_MAP[code]) {
        return code as NeuropsychCategoryId;
      }
    }
    const directCat = findNeuropsychCategoryBySlug(target);
    if (directCat) return directCat.id;
  }
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat')?.trim().toUpperCase();
    if (catParam && NEUROPSYCHIATRY_CATEGORY_MAP[catParam]) {
      return catParam as NeuropsychCategoryId;
    }
  }
  return null;
}

export const NeuropsychiatryView: React.FC<NeuropsychiatryViewProps> = ({
  initialTarget,
  onSyncTarget,
  onNavigatePortal
}) => {
  const { lang, isEn } = useLanguage();

  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(() => {
    if (!initialTarget || initialTarget.startsWith('cat:')) return null;
    if (findNeuropsychCategoryBySlug(initialTarget)) return null;
    return findNeuropsychTopicBySlug(initialTarget)?.id || null;
  });

  const [activeCategoryFilter, setActiveCategoryFilter] = useState<NeuropsychCategoryId | null>(() =>
    parseInitialCategory(initialTarget)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [favTick, setFavTick] = useState(0);

  useEffect(() => {
    if (!initialTarget) {
      setSelectedTopicId(null);
      setActiveCategoryFilter(parseInitialCategory(undefined));
      return;
    }
    if (initialTarget.startsWith('cat:')) {
      setSelectedTopicId(null);
      setActiveCategoryFilter(parseInitialCategory(initialTarget));
      return;
    }
    const cat = findNeuropsychCategoryBySlug(initialTarget);
    if (cat) {
      setSelectedTopicId(null);
      setActiveCategoryFilter(cat.id);
      return;
    }
    const topic = findNeuropsychTopicBySlug(initialTarget);
    if (topic) {
      setSelectedTopicId(topic.id);
      setActiveCategoryFilter(null);
    }
  }, [initialTarget]);

  const activeTopic: NeuropsychTopic | null = useMemo(
    () => (selectedTopicId ? NEUROPSYCHIATRY_TOPICS.find((t) => t.id === selectedTopicId) || null : null),
    [selectedTopicId]
  );

  const activeTopicCategory: NeuropsychCategory | null = useMemo(
    () => (activeTopic ? NEUROPSYCHIATRY_CATEGORY_MAP[activeTopic.categoryId] || null : null),
    [activeTopic]
  );

  const filteredTopics = useMemo(() => {
    const norm = normalizeSearchText(searchQuery);
    const tokens = norm ? norm.split(' ').filter((w) => w.length >= 2) : [];
    return NEUROPSYCHIATRY_TOPICS.filter((topic) => {
      if (activeCategoryFilter && topic.categoryId !== activeCategoryFilter) {
        return false;
      }
      if (!norm) return true;
      const haystack = normalizeSearchText(
        [
          topic.code,
          topic.titleTr,
          topic.titleEn,
          topic.subtitleTr,
          topic.subtitleEn,
          topic.summaryTr,
          topic.summaryEn,
          topic.neurobiologyTr,
          topic.neurobiologyEn,
          topic.icdDsmFramingTr,
          topic.icdDsmFramingEn
        ].join(' ')
      );
      if (haystack.includes(norm)) return true;
      return tokens.length > 0 && tokens.every((tok) => haystack.includes(tok));
    });
  }, [activeCategoryFilter, searchQuery]);

  const visibleCategories = useMemo(() => {
    if (activeCategoryFilter) {
      const cat = NEUROPSYCHIATRY_CATEGORY_MAP[activeCategoryFilter];
      return cat ? [cat] : NEUROPSYCHIATRY_CATEGORIES;
    }
    return NEUROPSYCHIATRY_CATEGORIES;
  }, [activeCategoryFilter]);

  const openHub = (catFilter: NeuropsychCategoryId | null = null) => {
    setSelectedTopicId(null);
    setActiveCategoryFilter(catFilter);
    const targetVal = catFilter ? `cat:${catFilter}` : undefined;
    const route: RouteState = { portal: 'neuropsychiatry', targetId: undefined, lang };
    onSyncTarget?.(targetVal);
    updateRouteUrl(route);
    syncSeoMetadata(route);
    if (typeof window !== 'undefined') {
      const basePath = getRoutePath('neuropsychiatry', undefined, undefined, lang);
      const nextUrl = catFilter ? `${basePath}?cat=${catFilter}` : basePath;
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.replaceState({ routeState: { ...route, targetId: targetVal } }, '', nextUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openTopic = (topic: NeuropsychTopic) => {
    const slug = isEn ? topic.enSlug : topic.trSlug;
    setSelectedTopicId(topic.id);
    const route: RouteState = { portal: 'neuropsychiatry', targetId: slug, lang };
    onSyncTarget?.(slug);
    updateRouteUrl(route);
    syncSeoMetadata(route);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const resolveCrossLinkHref = (link: NeuropsychTopic['crossLinks'][number]): string => {
    if (link.portal === 'neuropsychiatry' && link.targetId) {
      const resolved = resolveNeuropsychTopicRef(link.targetId);
      const slug = resolved ? (isEn ? resolved.enSlug : resolved.trSlug) : link.targetId;
      return getRoutePath('neuropsychiatry', undefined, slug, lang);
    }
    return getRoutePath(link.portal, link.section, link.targetId, lang);
  };

  const handleCrossLinkClick = (e: React.MouseEvent, link: NeuropsychTopic['crossLinks'][number]) => {
    e.preventDefault();
    if (link.portal === 'neuropsychiatry' && link.targetId) {
      const resolved = resolveNeuropsychTopicRef(link.targetId);
      if (resolved) {
        openTopic(resolved);
        return;
      }
    }
    onNavigatePortal(link.portal, link.section, link.targetId);
  };

  const currentTopicIndex = activeTopic
    ? NEUROPSYCHIATRY_TOPICS.findIndex((t) => t.id === activeTopic.id)
    : -1;
  const prevTopic = currentTopicIndex > 0 ? NEUROPSYCHIATRY_TOPICS[currentTopicIndex - 1] : null;
  const nextTopic =
    currentTopicIndex >= 0 && currentTopicIndex < NEUROPSYCHIATRY_TOPICS.length - 1
      ? NEUROPSYCHIATRY_TOPICS[currentTopicIndex + 1]
      : null;

  const isTopicBookmarked = useMemo(() => {
    if (!activeTopic) return false;
    return isFavorite(`np_${activeTopic.id}`);
  }, [activeTopic, favTick]);

  const handleToggleTopicBookmark = () => {
    if (!activeTopic) return;
    const slug = isEn ? activeTopic.enSlug : activeTopic.trSlug;
    toggleFavorite({
      id: `np_${activeTopic.id}`,
      title: isEn ? activeTopic.titleEn : activeTopic.titleTr,
      subtitle: `${activeTopic.code} · ${isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri'}`,
      category: isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri',
      portal: 'neuropsychiatry',
      targetId: slug
    });
    setFavTick((v) => v + 1);
  };

  // ===========================================================================
  // DETAIL VIEW: CLINICAL TOPIC DOSSIER
  // ===========================================================================
  if (activeTopic && activeTopicCategory) {
    const accent = ACCENT_CLASSES[activeTopicCategory.accentTone];
    const title = isEn ? activeTopic.titleEn : activeTopic.titleTr;
    const subtitle = isEn ? activeTopic.subtitleEn : activeTopic.subtitleTr;
    const summary = isEn ? activeTopic.summaryEn : activeTopic.summaryTr;
    const neurobiology = isEn ? activeTopic.neurobiologyEn : activeTopic.neurobiologyTr;
    const clinicalFeatures = isEn ? activeTopic.clinicalFeaturesEn : activeTopic.clinicalFeaturesTr;
    const differential = isEn ? activeTopic.differentialDiagnosisEn : activeTopic.differentialDiagnosisTr;
    const workup = isEn ? activeTopic.workupAndBiomarkersEn : activeTopic.workupAndBiomarkersTr;
    const redFlags = isEn ? activeTopic.redFlagsEn : activeTopic.redFlagsTr;
    const management = isEn ? activeTopic.managementHierarchyEn : activeTopic.managementHierarchyTr;
    const pearls = isEn ? activeTopic.clinicalPearlsEn : activeTopic.clinicalPearlsTr;
    const icdDsm = isEn ? activeTopic.icdDsmFramingEn : activeTopic.icdDsmFramingTr;

    const hubHref = getRoutePath('neuropsychiatry', undefined, undefined, lang);
    const catHref = `${hubHref}?cat=${activeTopicCategory.id}`;

    return (
      <div className="min-h-screen bg-[#0B1221] text-[#E2E8F0] font-sans">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          {/* Top Breadcrumb & Actions */}
          <nav
            aria-label={isEn ? 'Neuropsychiatry breadcrumb' : 'Nöropsikiyatri gezinti yolu'}
            className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-800/90"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#94A3B8]">
              <a
                href={getRoutePath('home', undefined, undefined, lang)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePortal('home');
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-1 hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <a
                href={hubHref}
                onClick={(e) => {
                  e.preventDefault();
                  openHub(null);
                }}
                className="inline-flex items-center min-h-[44px] px-1 hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
              >
                {isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri'}
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <a
                href={catHref}
                onClick={(e) => {
                  e.preventDefault();
                  openHub(activeTopicCategory.id);
                }}
                className={`inline-flex items-center min-h-[44px] px-1 font-medium ${accent.highlight} hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded`}
              >
                {activeTopicCategory.code} · {isEn ? activeTopicCategory.nameEn : activeTopicCategory.nameTr}
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleTopicBookmark}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-md border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  isTopicBookmarked
                    ? 'bg-[#22D3EE]/15 border-[#22D3EE]/50 text-[#22D3EE]'
                    : 'bg-[#111C33] border-slate-800 text-[#CBD5E1] hover:border-slate-700 hover:text-[#F8FAFC]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isTopicBookmarked
                    ? isEn
                      ? 'Saved'
                      : 'Kaydedildi'
                    : isEn
                    ? 'Save'
                    : 'Kaydet'}
                </span>
              </button>

              <a
                href={hubHref}
                onClick={(e) => {
                  e.preventDefault();
                  openHub(activeTopicCategory.id);
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-md bg-[#111C33] border border-slate-800 text-xs font-medium text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'All Topics' : 'Tüm Başlıklar'}</span>
              </a>
            </div>
          </nav>

          {/* Hero Dossier Header */}
          <article className="mt-6 sm:mt-8">
            <header className="bg-[#111C33] border border-slate-800 rounded-xl p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className={`font-mono font-semibold tracking-wider px-2 py-0.5 rounded bg-[#0B1221] border ${accent.border} ${accent.codeText}`}>
                      {activeTopic.code}
                    </span>
                    <span className="text-[#94A3B8] font-mono text-[11px]">{icdDsm}</span>
                  </div>

                  <h1 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-tight text-[#F8FAFC] leading-snug">
                    {title}
                  </h1>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {subtitle}
                  </p>
                </div>

                <div className="hidden sm:flex shrink-0 items-center justify-center p-2 rounded-lg bg-[#0B1221] border border-slate-800">
                  <NeuralSchematicSvg
                    schematicKey={activeTopicCategory.schematicKey}
                    accentTone={activeTopicCategory.accentTone}
                    className="w-14 h-14"
                  />
                </div>
              </div>

              {/* Clinical Overview */}
              <div className="mt-6 pt-6 border-t border-slate-800/80 space-y-4">
                <div>
                  <h2 className="text-xs font-mono uppercase tracking-wider text-[#22D3EE] mb-2">
                    {isEn ? 'Clinical Synthesis' : 'Klinik Özet ve Tanısal Çerçeve'}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#E2E8F0] leading-relaxed">
                    {summary}
                  </p>
                </div>

                <div className="bg-[#0B1221] border border-slate-800/90 rounded-lg p-4">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-[#818CF8] mb-1.5">
                    {isEn ? 'Neurobiology & Circuit Localization' : 'Nörobiyoloji ve Devre Lokalizasyonu'}
                  </h2>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {neurobiology}
                  </p>
                </div>
              </div>
            </header>

            {/* Red Flags Alert Section */}
            {redFlags.length > 0 && (
              <section
                aria-label={isEn ? 'Clinical red flags' : 'Klinik kırmızı bayraklar'}
                className="mt-5 bg-[#191526] border border-amber-500/40 rounded-xl p-5 sm:p-6"
              >
                <div className="flex items-center gap-2 text-amber-300 mb-3">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h2 className="font-serif text-base sm:text-lg font-semibold text-amber-200">
                    {isEn ? 'Critical Red Flags & Safety Guardrails' : 'Klinik Kırmızı Bayraklar ve Güvenlik Uyarıları'}
                  </h2>
                </div>
                <ul className="space-y-2 text-sm text-amber-100/90 leading-relaxed">
                  {redFlags.map((flag, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Structured Clinical Grid */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Clinical Features */}
              <section className="bg-[#111C33] border border-slate-800 rounded-xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Stethoscope className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                  <h2 className="font-serif text-lg font-semibold text-[#F8FAFC]">
                    {isEn ? 'Clinical Phenotype & Features' : 'Klinik Özellikler ve Fenotip'}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  {clinicalFeatures.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#22D3EE] mt-0.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Differential Diagnosis */}
              <section className="bg-[#111C33] border border-slate-800 rounded-xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
                  <h2 className="font-serif text-lg font-semibold text-[#F8FAFC]">
                    {isEn ? 'Differential Diagnosis' : 'Ayırıcı Tanı'}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  {differential.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#A78BFA] mt-0.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Workup & Biomarkers */}
              <section className="bg-[#111C33] border border-slate-800 rounded-xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Microscope className="w-4 h-4 text-[#818CF8]" aria-hidden="true" />
                  <h2 className="font-serif text-lg font-semibold text-[#F8FAFC]">
                    {isEn ? 'Diagnostic Workup & Biomarkers' : 'Tanısal İnceleme ve Biyobelirteçler'}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  {workup.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#818CF8] mt-0.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Management Hierarchy */}
              <section className="bg-[#111C33] border border-slate-800 rounded-xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                  <h2 className="font-serif text-lg font-semibold text-[#F8FAFC]">
                    {isEn ? 'Management Hierarchy' : 'Tedavi ve Yönetim Hiyerarşisi'}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  {management.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#22D3EE] mt-0.5 shrink-0">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Clinical Pearls */}
            {pearls.length > 0 && (
              <section className="mt-5 bg-[#111C33] border border-indigo-500/30 rounded-xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-[#818CF8]" aria-hidden="true" />
                  <h2 className="font-serif text-lg font-semibold text-[#F8FAFC]">
                    {isEn ? 'High-Yield Clinical Pearls' : 'Yüksek Verimli Klinik İnciler'}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-[#E2E8F0] leading-relaxed">
                  {pearls.map((pearl, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#818CF8] mt-0.5 shrink-0">★</span>
                      <span>{pearl}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Cross-Module Navigation & Verified References */}
            <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Cross Links */}
              {activeTopic.crossLinks.length > 0 && (
                <section className="bg-[#111C33] border border-slate-800 rounded-xl p-5 sm:p-6">
                  <h2 className="font-serif text-base sm:text-lg font-semibold text-[#F8FAFC] mb-3">
                    {isEn ? 'Cross-Module Clinical Connections' : 'Çapraz Modül Klinik Bağlantılar'}
                  </h2>
                  <div className="flex flex-col gap-2">
                    {activeTopic.crossLinks.map((link, idx) => {
                      const href = resolveCrossLinkHref(link);
                      return (
                        <a
                          key={idx}
                          href={href}
                          onClick={(e) => handleCrossLinkClick(e, link)}
                          className="group flex items-center justify-between gap-3 min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#0B1221] border border-slate-800 hover:border-[#22D3EE]/50 text-sm text-[#E2E8F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                        >
                          <span>{isEn ? link.labelEn : link.labelTr}</span>
                          <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#22D3EE] shrink-0 transition-colors" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Verified References */}
              <section className="bg-[#111C33] border border-slate-800 rounded-xl p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                  <h2 className="font-serif text-base sm:text-lg font-semibold text-[#F8FAFC]">
                    {isEn ? 'Academic References' : 'Akademik Kaynakça'}
                  </h2>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-[#CBD5E1]">
                  {activeTopic.references.map((refLine, idx) => {
                    const verifiedLinks = extractVerifiedAcademicLinks([refLine], isEn, 2);
                    return (
                      <li key={idx} className="pb-2.5 border-b border-slate-800/70 last:border-b-0 last:pb-0">
                        <p className="leading-relaxed text-[#E2E8F0]">{refLine}</p>
                        {verifiedLinks.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-3">
                            {verifiedLinks.map((vLink, vIdx) => (
                              <a
                                key={vIdx}
                                href={vLink.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-mono text-[#22D3EE] hover:text-[#67E8F9] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
                              >
                                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>{vLink.label}</span>
                              </a>
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4">
                  <EvidenceLensDrawer
                    theme="dark"
                    compactLabel
                    contextTitle={isEn ? activeTopic.titleEn : activeTopic.titleTr}
                    references={activeTopic.references}
                    constellationNodeId={`neuropsych:${activeTopic.id}`}
                    onOpenConstellation={(nodeId) =>
                      onNavigatePortal('evidence_constellation', undefined, nodeId)
                    }
                  />
                </div>
              </section>
            </div>

            {/* Sequential Topic Navigation */}
            <nav
              aria-label={isEn ? 'Topic navigation' : 'Konu gezinmesi'}
              className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
            >
              {prevTopic ? (
                <a
                  href={getRoutePath('neuropsychiatry', undefined, isEn ? prevTopic.enSlug : prevTopic.trSlug, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    openTopic(prevTopic);
                  }}
                  className="flex items-center gap-3 min-h-[44px] px-4 py-3 rounded-lg bg-[#111C33] border border-slate-800 hover:border-[#818CF8]/50 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:max-w-[48%]"
                >
                  <ArrowLeft className="w-4 h-4 text-[#818CF8] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#94A3B8]">
                      {isEn ? 'Previous' : 'Önceki'} · {prevTopic.code}
                    </div>
                    <div className="text-sm font-medium text-[#F8FAFC] truncate">
                      {isEn ? prevTopic.titleEn : prevTopic.titleTr}
                    </div>
                  </div>
                </a>
              ) : (
                <div />
              )}

              {nextTopic && (
                <a
                  href={getRoutePath('neuropsychiatry', undefined, isEn ? nextTopic.enSlug : nextTopic.trSlug, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    openTopic(nextTopic);
                  }}
                  className="flex items-center justify-between sm:justify-end gap-3 min-h-[44px] px-4 py-3 rounded-lg bg-[#111C33] border border-slate-800 hover:border-[#22D3EE]/50 text-right transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:max-w-[48%]"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#94A3B8]">
                      {nextTopic.code} · {isEn ? 'Next' : 'Sonraki'}
                    </div>
                    <div className="text-sm font-medium text-[#F8FAFC] truncate">
                      {isEn ? nextTopic.titleEn : nextTopic.titleTr}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
                </a>
              )}
            </nav>
          </article>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // HUB VIEW: 12 DOMAINS + 96 CLINICAL TOPICS
  // ===========================================================================
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#0B1221] text-[#E2E8F0] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Top Hero Section */}
        <header className="relative overflow-hidden bg-[#111C33] border border-slate-800 rounded-2xl p-6 sm:p-9">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#94A3B8]">
                <span className="text-[#22D3EE] font-semibold tracking-wider uppercase">
                  TRPsych Labs · {isEn ? 'Neuropsychiatry Division' : 'Nöropsikiyatri Bölümü'}
                </span>
                <span>12 {isEn ? 'Domains (A–L)' : 'Alan (A–L)'}</span>
                <span>{NEUROPSYCHIATRY_TOPICS.length} {isEn ? 'Clinical Dossiers' : 'Klinik Başlık'}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F8FAFC]">
                {isEn ? 'Clinical Neuropsychiatry' : 'Klinik Nöropsikiyatri'}
              </h1>

              <p className="text-base sm:text-lg text-[#CBD5E1] font-medium">
                {isEn
                  ? 'Clinical sciences at the intersection of neurology and psychiatry.'
                  : 'Nöroloji ve psikiyatrinin kesişiminde klinik bilimler.'}
              </p>

              <p className="text-sm text-[#94A3B8] leading-relaxed max-w-2xl">
                {isEn
                  ? 'Brain-behavior localization, autoimmune encephalitides, movement and seizure syndromes, neurodegeneration, neuroimaging biomarkers, and iatrogenic CNS toxicity—grounded in DSM-5-TR, ICD-11, and specialty consensus guidelines.'
                  : 'Beyin-davranış lokalizasyonu, otoimmün ensefalitler, hareket ve nöbet sendromları, nörodejenerasyon, nörogörüntüleme biyobelirteçleri ve iyatrojenik SSS toksisiteleri için uzmanlık düzeyinde referans merkezi.'}
              </p>
            </div>

            <div className="hidden lg:flex items-center justify-center p-5 rounded-xl bg-[#0B1221] border border-slate-800 shrink-0">
              <NeuralSchematicSvg schematicKey="cortex_limbic" accentTone="cyan" className="w-24 h-24" />
            </div>
          </div>

          {/* Search & Category Filter Strip */}
          <div className="mt-7 pt-6 border-t border-slate-800/80 space-y-4">
            <div className="relative max-w-2xl">
              <Search
                className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search 96 neuropsychiatry topics (e.g., bvFTD, anti-NMDAR, ARIA, RBD, Hoover sign, DAWS)...'
                    : '96 nöropsikiyatri başlığında ara (ör. bvFTD, anti-NMDAR, ARIA, RBD, Hoover, DAWS)...'
                }
                aria-label={isEn ? 'Search neuropsychiatry topics' : 'Nöropsikiyatri başlıklarında ara'}
                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-lg bg-[#0B1221] border border-slate-700/80 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE] focus:ring-2 focus:ring-[#22D3EE]/30"
              />
            </div>

            {/* Domain A-L Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={isEn ? 'Filter by clinical domain' : 'Klinik alana göre filtrele'}>
              <button
                type="button"
                onClick={() => openHub(null)}
                className={`min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  activeCategoryFilter === null
                    ? 'bg-[#22D3EE]/15 border-[#22D3EE]/60 text-[#22D3EE]'
                    : 'bg-[#0B1221] border-slate-800 text-[#CBD5E1] hover:border-slate-700 hover:text-[#F8FAFC]'
                }`}
              >
                {isEn ? `ALL (${NEUROPSYCHIATRY_TOPICS.length})` : `TÜMÜ (${NEUROPSYCHIATRY_TOPICS.length})`}
              </button>

              {NEUROPSYCHIATRY_CATEGORIES.map((cat) => {
                const isActive = activeCategoryFilter === cat.id;
                const accent = ACCENT_CLASSES[cat.accentTone];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => openHub(isActive ? null : cat.id)}
                    title={isEn ? cat.nameEn : cat.nameTr}
                    className={`min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                      isActive
                        ? `${accent.glowBg} ${accent.border} ${accent.codeText}`
                        : 'bg-[#0B1221] border-slate-800 text-[#CBD5E1] hover:border-slate-700 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {cat.code} · {isEn ? cat.nameEn.split('&')[0].trim().slice(0, 18) : cat.nameTr.split(' ve ')[0].split(',')[0].slice(0, 18)}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Filtered Search Results View */}
        {hasSearch ? (
          <section className="mt-8" aria-live="polite">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-semibold text-[#F8FAFC]">
                {isEn
                  ? `${filteredTopics.length} matching clinical dossiers`
                  : `${filteredTopics.length} eşleşen klinik başlık`}
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="min-h-[44px] px-3 text-xs font-mono text-[#22D3EE] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
              >
                {isEn ? 'Clear search' : 'Aramayı temizle'}
              </button>
            </div>

            {filteredTopics.length === 0 ? (
              <div className="bg-[#111C33] border border-slate-800 rounded-xl p-8 text-center text-sm text-[#94A3B8]">
                {isEn
                  ? 'No matching neuropsychiatry topic found. Try another anatomical term, biomarker, or code.'
                  : 'Eşleşen nöropsikiyatri başlığı bulunamadı. Farklı bir anatomik terim, biyobelirteç veya kod deneyin.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTopics.map((topic) => {
                  const cat = NEUROPSYCHIATRY_CATEGORY_MAP[topic.categoryId];
                  const accent = ACCENT_CLASSES[cat?.accentTone || 'indigo'];
                  const slug = isEn ? topic.enSlug : topic.trSlug;
                  const href = getRoutePath('neuropsychiatry', undefined, slug, lang);

                  return (
                    <a
                      key={topic.id}
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        openTopic(topic);
                      }}
                      className={`group flex flex-col justify-between bg-[#111C33] border border-slate-800 ${accent.hoverBorder} rounded-xl p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className={`font-mono text-xs font-semibold ${accent.codeText}`}>
                            {topic.code}
                          </span>
                          <span className="text-[11px] font-mono text-[#94A3B8] truncate">
                            {isEn ? cat?.nameEn : cat?.nameTr}
                          </span>
                        </div>
                        <h3 className="font-serif text-base font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors leading-snug">
                          {isEn ? topic.titleEn : topic.titleTr}
                        </h3>
                        <p className="mt-2 text-xs text-[#CBD5E1] line-clamp-2 leading-relaxed">
                          {isEn ? topic.subtitleEn : topic.subtitleTr}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-[#94A3B8] group-hover:text-[#22D3EE]">
                        <span>{isEn ? 'Open dossier' : 'Dosyayı aç'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          /* 12 Domains Bento Architecture with Real Crawlable HTML Links */
          <section className="mt-8 space-y-6" aria-label={isEn ? 'Neuropsychiatry Domains' : 'Nöropsikiyatri Alanları'}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {visibleCategories.map((cat) => {
                const topics = NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[cat.id] || [];
                const accent = ACCENT_CLASSES[cat.accentTone];

                return (
                  <section
                    key={cat.id}
                    id={`domain-${cat.id}`}
                    className={`bg-[#111C33] border border-slate-800 ${accent.hoverBorder} rounded-2xl p-5 sm:p-6 transition-colors`}
                  >
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2.5 text-xs font-mono">
                          <span className={`font-semibold px-2 py-0.5 rounded bg-[#0B1221] border ${accent.border} ${accent.codeText}`}>
                            {isEn ? `DOMAIN ${cat.code}` : `ALAN ${cat.code}`}
                          </span>
                          <span className="text-[#94A3B8]">
                            {topics.length} {isEn ? 'topics' : 'başlık'}
                          </span>
                        </div>

                        <h2 className="font-serif text-xl font-semibold text-[#F8FAFC] leading-snug">
                          {isEn ? cat.nameEn : cat.nameTr}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                          {isEn ? cat.descriptionEn : cat.descriptionTr}
                        </p>
                        <p className="text-[11px] font-mono text-[#94A3B8] pt-1">
                          {isEn ? 'Circuits: ' : 'Anatomik Odak: '}
                          {isEn ? cat.anatomicalFocusEn : cat.anatomicalFocusTr}
                        </p>
                      </div>

                      <div className="hidden sm:flex shrink-0 p-2 rounded-lg bg-[#0B1221] border border-slate-800">
                        <NeuralSchematicSvg
                          schematicKey={cat.schematicKey}
                          accentTone={cat.accentTone}
                          className="w-12 h-12"
                        />
                      </div>
                    </div>

                    {/* 8 Crawlable Topic Links per Domain */}
                    <ul className="mt-4 grid grid-cols-1 gap-1.5">
                      {topics.map((topic) => {
                        const slug = isEn ? topic.enSlug : topic.trSlug;
                        const href = getRoutePath('neuropsychiatry', undefined, slug, lang);
                        return (
                          <li key={topic.id}>
                            <a
                              href={href}
                              onClick={(e) => {
                                e.preventDefault();
                                openTopic(topic);
                              }}
                              className="group flex items-center justify-between gap-3 min-h-[44px] px-3 py-2 rounded-lg bg-[#0B1221]/70 hover:bg-[#0B1221] border border-transparent hover:border-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                            >
                              <div className="flex items-baseline gap-2.5 min-w-0">
                                <span className={`font-mono text-xs shrink-0 ${accent.codeText}`}>
                                  {topic.code}
                                </span>
                                <span className="text-sm text-[#E2E8F0] group-hover:text-[#22D3EE] transition-colors truncate">
                                  {isEn ? topic.titleEn : topic.titleTr}
                                </span>
                              </div>
                              <ChevronRight
                                className="w-4 h-4 text-slate-600 group-hover:text-[#22D3EE] shrink-0 transition-colors"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default NeuropsychiatryView;
