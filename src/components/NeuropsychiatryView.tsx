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
import { CognitiveDomainsSvg } from './ScientificVisuals';

interface NeuropsychiatryViewProps {
  initialTarget?: string;
  onSyncTarget?: (target: string | undefined) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

/**
 * Restrained Neuropsychiatry Academic Palette:
 * - Slate Navy: #34465F
 * - Steel Blue: #637895
 * - Soft Indigo: #8589A6
 * - Ice Blue: #E8EDF4
 * - Ivory: #F8F9FB
 */
const ACCENT_CLASSES: Record<
  NeuropsychCategory['accentTone'],
  { border: string; codeText: string; badgeBg: string; hoverBorder: string }
> = {
  indigo: {
    border: 'border-[#8589A6]/45',
    codeText: 'text-[#34465F]',
    badgeBg: 'bg-[#E8EDF4]',
    hoverBorder: 'hover:border-[#8589A6]'
  },
  violet: {
    border: 'border-[#637895]/45',
    codeText: 'text-[#34465F]',
    badgeBg: 'bg-[#E8EDF4]',
    hoverBorder: 'hover:border-[#637895]'
  },
  cyan: {
    border: 'border-[#637895]/45',
    codeText: 'text-[#34465F]',
    badgeBg: 'bg-[#E8EDF4]',
    hoverBorder: 'hover:border-[#34465F]'
  }
};

const NeuralSchematicSvg: React.FC<{
  schematicKey: NeuropsychCategory['schematicKey'];
  accentTone: NeuropsychCategory['accentTone'];
  className?: string;
}> = ({ schematicKey, accentTone, className = 'w-12 h-12' }) => {
  const strokePrimary =
    accentTone === 'cyan' ? '#34465F' : accentTone === 'violet' ? '#637895' : '#34465F';
  const strokeSecondary = accentTone === 'cyan' ? '#637895' : '#8589A6';
  const strokeReticle = '#D5DEE7';
  const strokeGrid = '#8589A6';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Subtle outer anatomical reticle */}
      <circle cx="32" cy="32" r="28" stroke={strokeReticle} strokeWidth="1.25" strokeDasharray="3 3" />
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
          <path d="M18 24L46 40M46 24L18 40M32 15V49" stroke={strokeGrid} strokeOpacity="0.45" strokeWidth="1.2" />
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
          <path d="M32 19A13 13 0 0 1 32 45" fill={strokeSecondary} fillOpacity="0.18" />
          <path d="M32 23V32L39 36" stroke={strokeSecondary} strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
      {schematicKey === 'circuit_localization' && (
        <>
          <rect x="18" y="18" width="28" height="28" rx="4" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M32 18V46M18 32H46" stroke={strokeGrid} strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="25" cy="25" r="3" stroke={strokeSecondary} strokeWidth="1.5" />
          <circle cx="39" cy="39" r="3" fill={strokePrimary} />
        </>
      )}
      {schematicKey === 'multimodal_imaging' && (
        <>
          <ellipse cx="32" cy="32" rx="14" ry="18" stroke={strokePrimary} strokeWidth="1.6" />
          <path d="M24 27C27 25 37 25 40 27M23 36C27 38 37 38 41 36" stroke={strokeSecondary} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15" y1="32" x2="49" y2="32" stroke={strokeGrid} strokeOpacity="0.55" strokeWidth="1.1" strokeDasharray="2 2" />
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
  onNavigatePortal,
  onOpenConstellation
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
    void favTick;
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

  const handleOpenConstellation = (nodeId?: string) => {
    if (onOpenConstellation) {
      onOpenConstellation(nodeId);
    } else {
      onNavigatePortal('evidence_constellation', undefined, nodeId);
    }
  };

  const hubHref = getRoutePath('neuropsychiatry', undefined, undefined, lang);
  const activeDomainForHeader = activeTopicCategory || (activeCategoryFilter ? NEUROPSYCHIATRY_CATEGORY_MAP[activeCategoryFilter] : null);
  const sidebarTopics = activeTopicCategory ? NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[activeTopicCategory.id] || [] : [];
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <div className="space-y-6 pb-8" data-portal="neuropsychiatry">
      {/* Breadcrumb Bar (aligned with SexualHealthView) */}
      <nav
        aria-label={isEn ? 'Neuropsychiatry breadcrumb' : 'Nöropsikiyatri gezinti yolu'}
        className="flex items-center gap-1.5 text-xs text-[#637895] flex-wrap"
      >
        <a
          href={getRoutePath('home', undefined, undefined, lang)}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onNavigatePortal('home');
          }}
          className="inline-flex items-center gap-1 hover:text-[#34465F] transition-colors cursor-pointer"
          aria-label={isEn ? 'Home' : 'Ana Sayfa'}
        >
          <Home className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-[#8589A6]" aria-hidden="true" />
        <a
          href={hubHref}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            openHub(null);
          }}
          className={`transition-colors cursor-pointer ${
            !activeDomainForHeader && !activeTopic ? 'font-semibold text-[#34465F]' : 'hover:text-[#34465F]'
          }`}
        >
          {isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri'}
        </a>
        {activeDomainForHeader && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-[#8589A6]" aria-hidden="true" />
            <a
              href={`${hubHref}?cat=${activeDomainForHeader.id}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                openHub(activeDomainForHeader.id);
              }}
              className={`transition-colors cursor-pointer ${
                !activeTopic ? 'font-semibold text-[#34465F]' : 'hover:text-[#34465F]'
              }`}
            >
              {activeDomainForHeader.code} · {isEn ? activeDomainForHeader.nameEn : activeDomainForHeader.nameTr}
            </a>
          </>
        )}
        {activeTopic && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-[#8589A6]" aria-hidden="true" />
            <span className="font-semibold text-[#34465F] truncate max-w-[260px] sm:max-w-none">
              {activeTopic.code} · {isEn ? activeTopic.titleEn : activeTopic.titleTr}
            </span>
          </>
        )}
      </nav>

      {/* Portal Editorial Banner (Slate Navy #34465F, Steel Blue #637895, Ice Blue #E8EDF4, Ivory #F8F9FB) */}
      <section className="bg-[#34465F] text-[#F8F9FB] border border-[#637895] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#E8EDF4]/80">
              {isEn
                ? `TRPSYCH LABS · CLINICAL NEUROPSYCHIATRY · 12 DOMAINS · ${NEUROPSYCHIATRY_TOPICS.length} DOSSIERS`
                : `TRPSYCH LABS · KLİNİK NÖROPSİKİYATRİ · 12 ALAN · ${NEUROPSYCHIATRY_TOPICS.length} BAŞLIK`}
            </div>
            {!activeTopic ? (
              <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] leading-[1.18] tracking-tight text-[#F8F9FB]">
                {isEn ? 'Clinical Neuropsychiatry' : 'Klinik Nöropsikiyatri'}
              </h1>
            ) : (
              <div className="font-serif font-semibold text-xl sm:text-2xl leading-snug text-[#F8F9FB]">
                {isEn ? 'Clinical Neuropsychiatry' : 'Klinik Nöropsikiyatri'}
              </div>
            )}
            <p className="text-sm text-[#E8EDF4] leading-relaxed">
              {isEn
                ? 'Brain-behavior localization, autoimmune encephalitides, movement and seizure syndromes, neurodegeneration, neuroimaging biomarkers, and iatrogenic CNS toxicity—grounded in DSM-5-TR, ICD-11, and specialty consensus guidelines.'
                : 'Beyin-davranış lokalizasyonu, otoimmün ensefalitler, hareket ve nöbet sendromları, nörodejenerasyon, nörogörüntüleme biyobelirteçleri ve iyatrojenik SSS toksisiteleri için uzmanlık düzeyinde referans merkezi.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleOpenConstellation(
                  activeTopic ? `neuropsych:${activeTopic.id}` : 'neuropsych:np-g1'
                )
              }
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#455A77] hover:bg-[#637895] border border-[#8589A6]/50 text-[#F8F9FB] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{isEn ? 'Evidence Constellation' : 'Kanıt Ağı'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {(activeTopic || activeCategoryFilter) && (
              <button
                type="button"
                onClick={() => openHub(null)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[#8589A6]/60 hover:bg-[#455A77] text-[#F8F9FB] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'All 12 Domains' : 'Tüm 12 Alan'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Search + Domain A-L Quick Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center pt-1">
          <div className="lg:col-span-5 relative">
            <Search
              className="w-4 h-4 text-[#E8EDF4]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Filter 96 topics (e.g. bvFTD, anti-NMDAR, ARIA, RBD, Hoover, DAWS)...'
                  : '96 başlık içinde ara (örn. bvFTD, anti-NMDAR, ARIA, RBD, Hoover, DAWS)...'
              }
              aria-label={isEn ? 'Search neuropsychiatry topics' : 'Nöropsikiyatri başlıklarında ara'}
              className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-[#273549] border border-[#637895] focus:border-[#E8EDF4] text-sm text-[#F8F9FB] placeholder:text-[#E8EDF4]/70 outline-none transition-colors"
            />
          </div>

          <div
            className="lg:col-span-7 flex items-center gap-1.5 overflow-x-auto lg:overflow-visible lg:flex-wrap pb-1 lg:pb-0 scrollbar-none"
            role="group"
            aria-label={isEn ? 'Filter by clinical domain' : 'Klinik alana göre filtrele'}
          >
            <button
              type="button"
              onClick={() => openHub(null)}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                !activeCategoryFilter && !activeTopic
                  ? 'bg-[#F8F9FB] text-[#34465F] border-[#F8F9FB] font-semibold'
                  : 'bg-[#415673] text-[#E8EDF4] border-[#637895] hover:border-[#E8EDF4]'
              }`}
            >
              {isEn ? `ALL (${NEUROPSYCHIATRY_TOPICS.length})` : `TÜMÜ (${NEUROPSYCHIATRY_TOPICS.length})`}
            </button>

            {NEUROPSYCHIATRY_CATEGORIES.map((cat) => {
              const isActive =
                activeCategoryFilter === cat.id || activeTopicCategory?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => openHub(activeCategoryFilter === cat.id && !activeTopic ? null : cat.id)}
                  title={isEn ? cat.nameEn : cat.nameTr}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#F8F9FB] text-[#34465F] border-[#F8F9FB] font-semibold'
                      : 'bg-[#415673] text-[#E8EDF4] border-[#637895] hover:border-[#E8EDF4]'
                  }`}
                >
                  <span className="font-mono mr-1.5 opacity-80">{cat.code}</span>
                  <span>
                    {isEn
                      ? cat.nameEn.split('&')[0].trim().slice(0, 18)
                      : cat.nameTr.split(' ve ')[0].split(',')[0].slice(0, 18)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Local Filter Results */}
      {hasSearch && (
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3" aria-live="polite">
          <div className="flex items-center justify-between gap-2 border-b border-[#E8EDF4] pb-2.5">
            <h2 className="font-serif font-semibold text-base text-[#34465F]">
              {isEn
                ? `${filteredTopics.length} matching clinical dossiers`
                : `${filteredTopics.length} eşleşen klinik başlık`}
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="min-h-[36px] px-2 text-xs font-medium text-[#637895] hover:text-[#34465F] cursor-pointer"
            >
              {isEn ? 'Clear filter' : 'Filtreyi temizle'}
            </button>
          </div>
          {filteredTopics.length === 0 ? (
            <p className="text-sm text-[#637895]">
              {isEn
                ? 'No matching neuropsychiatry topic found. Try another anatomical term, biomarker, or code.'
                : 'Eşleşen nöropsikiyatri başlığı bulunamadı. Farklı bir anatomik terim, biyobelirteç veya kod deneyin.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filteredTopics.map((topic) => {
                const cat = NEUROPSYCHIATRY_CATEGORY_MAP[topic.categoryId];
                const slug = isEn ? topic.enSlug : topic.trSlug;
                const href = getRoutePath('neuropsychiatry', undefined, slug, lang);
                return (
                  <a
                    key={topic.id}
                    href={href}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      setSearchQuery('');
                      openTopic(topic);
                    }}
                    className="min-h-[52px] p-3.5 rounded-xl bg-[#F8F9FB] hover:bg-[#E8EDF4] border border-[#D5DEE7] hover:border-[#637895] transition-colors flex flex-col justify-between gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#637895]">
                      <span className="font-semibold text-[#34465F]">{topic.code}</span>
                      <span className="truncate">{isEn ? cat?.nameEn : cat?.nameTr}</span>
                    </div>
                    <div className="text-sm font-medium text-[#34465F] leading-snug">
                      {isEn ? topic.titleEn : topic.titleTr}
                    </div>
                    <p className="text-xs text-[#637895] line-clamp-2 leading-relaxed">
                      {isEn ? topic.subtitleEn : topic.subtitleTr}
                    </p>
                  </a>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ===================================================================== */}
      {/* DETAIL MODE: TWO-COLUMN WORKSPACE (Sidebar + Clinical Dossier)        */}
      {/* ===================================================================== */}
      {activeTopic && activeTopicCategory ? (
        (() => {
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

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Domain Sidebar */}
              <aside className="lg:col-span-4 bg-white border border-[#D5DEE7] rounded-2xl p-4 space-y-3 lg:sticky lg:top-20">
                <div className="border-b border-[#E8EDF4] pb-3 flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#637895]">
                      {isEn ? `DOMAIN ${activeTopicCategory.code}` : `ALAN ${activeTopicCategory.code}`}
                    </div>
                    <button
                      type="button"
                      onClick={() => openHub(activeTopicCategory.id)}
                      className="text-left font-serif font-semibold text-lg text-[#34465F] hover:text-[#637895] transition-colors cursor-pointer leading-snug"
                    >
                      {isEn ? activeTopicCategory.nameEn : activeTopicCategory.nameTr}
                    </button>
                  </div>
                  <div className="shrink-0 p-1.5 rounded-lg bg-[#F8F9FB] border border-[#E8EDF4]">
                    <NeuralSchematicSvg
                      schematicKey={activeTopicCategory.schematicKey}
                      accentTone={activeTopicCategory.accentTone}
                      className="w-10 h-10"
                    />
                  </div>
                </div>

                <nav aria-label={isEn ? 'Domain topics' : 'Alan başlıkları'} className="space-y-1">
                  {sidebarTopics.map((topic) => {
                    const isSelected = activeTopic.id === topic.id;
                    const href = getRoutePath('neuropsychiatry', undefined, isEn ? topic.enSlug : topic.trSlug, lang);
                    return (
                      <a
                        key={topic.id}
                        href={href}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          openTopic(topic);
                        }}
                        className={`min-h-[42px] px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs sm:text-[13px] transition-colors ${
                          isSelected
                            ? 'bg-[#34465F] text-[#F8F9FB] font-semibold'
                            : 'text-[#34465F] hover:bg-[#F8F9FB]'
                        }`}
                      >
                        <span className="leading-snug">
                          <span className={`font-mono mr-2 tabular-nums ${isSelected ? 'text-[#E8EDF4]' : 'text-[#637895]'}`}>
                            {topic.code}
                          </span>
                          {isEn ? topic.titleEn : topic.titleTr}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#8589A6]" aria-hidden="true" />
                      </a>
                    );
                  })}
                </nav>

                <div className="pt-3 border-t border-[#E8EDF4] flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => openHub(null)}
                    className="text-[#637895] hover:text-[#34465F] font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isEn ? 'All 12 domains' : 'Tüm 12 alan'}</span>
                  </button>
                  <span className="font-mono text-[#637895] tabular-nums">
                    {sidebarTopics.length} {isEn ? 'topics' : 'konu'}
                  </span>
                </div>
              </aside>

              {/* Right Clinical Dossier */}
              <div className="lg:col-span-8 space-y-5">
                <article className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
                  {/* Dossier Header */}
                  <header className="space-y-4 border-b border-[#E8EDF4] pb-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className={`font-mono font-semibold tracking-wider px-2.5 py-0.5 rounded-lg border ${accent.badgeBg} ${accent.border} ${accent.codeText}`}>
                          {activeTopic.code}
                        </span>
                        <span className="text-[#637895] font-mono text-[11px]">{icdDsm}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleToggleTopicBookmark}
                          className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            isTopicBookmarked
                              ? 'bg-[#34465F] text-[#F8F9FB] border-[#34465F]'
                              : 'bg-[#F8F9FB] text-[#34465F] border-[#D5DEE7] hover:border-[#637895]'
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
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2 min-w-0">
                        <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#34465F] leading-tight">
                          {title}
                        </h1>
                        <p className="text-sm sm:text-base text-[#637895] leading-relaxed">
                          {subtitle}
                        </p>
                      </div>
                      <div className="hidden sm:flex shrink-0 items-center justify-center p-2.5 rounded-xl bg-[#F8F9FB] border border-[#E8EDF4]">
                        <NeuralSchematicSvg
                          schematicKey={activeTopicCategory.schematicKey}
                          accentTone={activeTopicCategory.accentTone}
                          className="w-12 h-12"
                        />
                      </div>
                    </div>

                    {/* Clinical Overview & Neurobiology */}
                    <div className="space-y-3 pt-2">
                      <div className="space-y-1.5">
                        <h2 className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#637895]">
                          {isEn ? 'Clinical Synthesis' : 'Klinik Özet ve Tanısal Çerçeve'}
                        </h2>
                        <p className="text-sm sm:text-[15px] text-[#0F1C2E] leading-relaxed">
                          {summary}
                        </p>
                      </div>

                      <div className="bg-[#F8F9FB] border border-[#E8EDF4] rounded-xl p-4 space-y-1">
                        <h2 className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#34465F]">
                          {isEn ? 'Neurobiology & Circuit Localization' : 'Nörobiyoloji ve Devre Lokalizasyonu'}
                        </h2>
                        <p className="text-sm text-[#34465F] leading-relaxed">
                          {neurobiology}
                        </p>
                      </div>
                    </div>
                  </header>

                  {/* Red Flags Alert Section */}
                  {redFlags.length > 0 && (
                    <section
                      aria-label={isEn ? 'Clinical red flags' : 'Klinik kırmızı bayraklar'}
                      className="bg-[#FDF7F2] border border-[#ECD6C4] rounded-xl p-5 space-y-2.5"
                    >
                      <div className="flex items-center gap-2 text-[#9C5221]">
                        <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <h2 className="font-serif text-base font-semibold text-[#5C3A21]">
                          {isEn ? 'Critical Red Flags & Safety Guardrails' : 'Klinik Kırmızı Bayraklar ve Güvenlik Uyarıları'}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-sm text-[#5C3A21] leading-relaxed">
                        {redFlags.map((flag, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <AlertTriangle className="w-4 h-4 text-[#9C5221] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{flag}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {/* Structured 2x2 Clinical Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <section className="bg-[#F8F9FB] border border-[#E8EDF4] rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Stethoscope className="w-4 h-4 text-[#34465F]" aria-hidden="true" />
                        <h2 className="font-serif text-base font-semibold text-[#34465F]">
                          {isEn ? 'Clinical Phenotype & Features' : 'Klinik Özellikler ve Fenotip'}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-sm text-[#3B4E5C] leading-relaxed">
                        {clinicalFeatures.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-xs text-[#637895] mt-0.5 shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="bg-[#F8F9FB] border border-[#E8EDF4] rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Layers className="w-4 h-4 text-[#637895]" aria-hidden="true" />
                        <h2 className="font-serif text-base font-semibold text-[#34465F]">
                          {isEn ? 'Differential Diagnosis' : 'Ayırıcı Tanı'}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-sm text-[#3B4E5C] leading-relaxed">
                        {differential.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-xs text-[#8589A6] mt-0.5 shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="bg-[#F8F9FB] border border-[#E8EDF4] rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Microscope className="w-4 h-4 text-[#8589A6]" aria-hidden="true" />
                        <h2 className="font-serif text-base font-semibold text-[#34465F]">
                          {isEn ? 'Diagnostic Workup & Biomarkers' : 'Tanısal İnceleme ve Biyobelirteçler'}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-sm text-[#3B4E5C] leading-relaxed">
                        {workup.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-xs text-[#8589A6] mt-0.5 shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="bg-[#F8F9FB] border border-[#E8EDF4] rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Compass className="w-4 h-4 text-[#34465F]" aria-hidden="true" />
                        <h2 className="font-serif text-base font-semibold text-[#34465F]">
                          {isEn ? 'Management Hierarchy' : 'Tedavi ve Yönetim Hiyerarşisi'}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-sm text-[#3B4E5C] leading-relaxed">
                        {management.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-xs text-[#34465F] mt-0.5 shrink-0">›</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  {/* Clinical Pearls */}
                  {pearls.length > 0 && (
                    <section className="bg-[#E8EDF4]/55 border border-[#D5DEE7] rounded-xl p-5 space-y-2.5">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#34465F]" aria-hidden="true" />
                        <h2 className="font-serif text-base font-semibold text-[#34465F]">
                          {isEn ? 'High-Yield Clinical Pearls' : 'Yüksek Verimli Klinik İnciler'}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-sm text-[#0F1C2E] leading-relaxed">
                        {pearls.map((pearl, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs text-[#637895] mt-0.5 shrink-0">★</span>
                            <span>{pearl}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {activeTopicCategory.id === 'J' && <CognitiveDomainsSvg compact />}

                  {/* Cross-Module Connections & Academic References */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E8EDF4]">
                    {activeTopic.crossLinks.length > 0 && (
                      <section className="space-y-3">
                        <h2 className="font-serif text-base font-semibold text-[#34465F]">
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
                                className="group flex items-center justify-between gap-3 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#F8F9FB] hover:bg-[#E8EDF4] border border-[#D5DEE7] text-sm text-[#34465F] transition-colors"
                              >
                                <span>{isEn ? link.labelEn : link.labelTr}</span>
                                <ArrowRight className="w-4 h-4 text-[#637895] group-hover:text-[#34465F] shrink-0 transition-colors" aria-hidden="true" />
                              </a>
                            );
                          })}
                        </div>
                      </section>
                    )}

                    <section className="space-y-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#637895]" aria-hidden="true" />
                        <h2 className="font-serif text-base font-semibold text-[#34465F]">
                          {isEn ? 'Academic References' : 'Akademik Kaynakça'}
                        </h2>
                      </div>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-[#3B4E5C]">
                        {activeTopic.references.map((refLine, idx) => {
                          const verifiedLinks = extractVerifiedAcademicLinks([refLine], isEn, 2);
                          return (
                            <li key={idx} className="pb-2 border-b border-[#E8EDF4] last:border-b-0 last:pb-0">
                              <p className="leading-relaxed text-[#0F1C2E]">{refLine}</p>
                              {verifiedLinks.length > 0 && (
                                <div className="mt-1 flex flex-wrap gap-3">
                                  {verifiedLinks.map((vLink, vIdx) => (
                                    <a
                                      key={vIdx}
                                      href={vLink.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs font-mono text-[#34465F] hover:text-[#637895] underline underline-offset-2 rounded"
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
                      <div className="pt-1">
                        <EvidenceLensDrawer
                          theme="light"
                          compactLabel
                          contextTitle={title}
                          references={activeTopic.references}
                          constellationNodeId={`neuropsych:${activeTopic.id}`}
                          onOpenConstellation={handleOpenConstellation}
                        />
                      </div>
                    </section>
                  </div>
                </article>

                {/* Sequential Topic Navigation */}
                <nav
                  aria-label={isEn ? 'Topic navigation' : 'Konu gezinmesi'}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
                >
                  {prevTopic ? (
                    <a
                      href={getRoutePath('neuropsychiatry', undefined, isEn ? prevTopic.enSlug : prevTopic.trSlug, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        openTopic(prevTopic);
                      }}
                      className="flex items-center gap-3 min-h-[48px] px-4 py-3 rounded-xl bg-white border border-[#D5DEE7] hover:border-[#637895] text-left transition-colors sm:max-w-[48%]"
                    >
                      <ArrowLeft className="w-4 h-4 text-[#637895] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono text-[#637895]">
                          {isEn ? 'Previous' : 'Önceki'} · {prevTopic.code}
                        </div>
                        <div className="text-sm font-medium text-[#34465F] truncate">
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
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        openTopic(nextTopic);
                      }}
                      className="flex items-center justify-between sm:justify-end gap-3 min-h-[48px] px-4 py-3 rounded-xl bg-white border border-[#D5DEE7] hover:border-[#637895] text-right transition-colors sm:max-w-[48%]"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono text-[#637895]">
                          {nextTopic.code} · {isEn ? 'Next' : 'Sonraki'}
                        </div>
                        <div className="text-sm font-medium text-[#34465F] truncate">
                          {isEn ? nextTopic.titleEn : nextTopic.titleTr}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#637895] shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </nav>
              </div>
            </div>
          );
        })()
      ) : (
        /* =================================================================== */
        /* HUB VIEW: 12 DOMAINS + 96 CLINICAL TOPICS                           */
        /* =================================================================== */
        <div className="space-y-8">
          {/* 12 Domain Overview Cards (when viewing unfiltered Hub) */}
          {!activeCategoryFilter && (
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D5DEE7] pb-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#637895]">
                    {isEn ? '12 CLINICAL DOMAINS (A–L) · 96 DOSSIERS' : '12 KLİNİK ALAN (A–L) · 96 BAŞLIK'}
                  </div>
                  <h2 className="font-serif font-semibold text-2xl text-[#34465F] mt-0.5">
                    {isEn ? 'Domains & Anatomical Localization Index' : 'Alanlar ve Anatomik Lokalizasyon Dizini'}
                  </h2>
                </div>
                <span className="text-xs text-[#637895]">
                  {isEn
                    ? 'Grounded in DSM-5-TR, ICD-11 & specialty consensus'
                    : 'DSM-5-TR, ICD-11 ve uzmanlık uzlaşıları temelinde'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {NEUROPSYCHIATRY_CATEGORIES.map((cat) => {
                  const topics = NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[cat.id] || [];
                  const catHref = `${hubHref}?cat=${cat.id}`;
                  return (
                    <a
                      key={cat.id}
                      href={catHref}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        openHub(cat.id);
                      }}
                      className="group bg-white hover:bg-[#F8F9FB] border border-[#D5DEE7] hover:border-[#637895] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-semibold text-[#34465F] px-2 py-0.5 rounded bg-[#E8EDF4]">
                            {isEn ? `DOMAIN ${cat.code}` : `ALAN ${cat.code}`}
                          </span>
                          <NeuralSchematicSvg
                            schematicKey={cat.schematicKey}
                            accentTone={cat.accentTone}
                            className="w-8 h-8"
                          />
                        </div>
                        <h3 className="font-serif font-semibold text-base text-[#34465F] leading-snug group-hover:text-[#637895] transition-colors">
                          {isEn ? cat.nameEn : cat.nameTr}
                        </h3>
                        <p className="text-xs text-[#637895] leading-relaxed line-clamp-3">
                          {isEn ? cat.descriptionEn : cat.descriptionTr}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E8EDF4] flex items-center justify-between text-xs font-medium text-[#637895] group-hover:text-[#34465F]">
                        <span className="tabular-nums">
                          {topics.length} {isEn ? 'topics' : 'başlık'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {/* Neurocognitive Domains Conceptual Visual */}
          {(!activeCategoryFilter || activeCategoryFilter === 'J') && <CognitiveDomainsSvg compact />}

          {/* Complete Crawlable Directory by Domain */}
          <section className="space-y-4" aria-label={isEn ? 'Neuropsychiatry Topics Directory' : 'Nöropsikiyatri Konu Dizini'}>
            <h2 className="font-serif font-semibold text-xl text-[#34465F]">
              {activeCategoryFilter
                ? `${NEUROPSYCHIATRY_CATEGORY_MAP[activeCategoryFilter]?.code} · ${
                    isEn
                      ? NEUROPSYCHIATRY_CATEGORY_MAP[activeCategoryFilter]?.nameEn
                      : NEUROPSYCHIATRY_CATEGORY_MAP[activeCategoryFilter]?.nameTr
                  }`
                : isEn
                  ? 'Complete 96-Topic Clinical Directory'
                  : '96 Konuluk Tam Nöropsikiyatri Dizini'}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {visibleCategories.map((cat) => {
                const topics = NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[cat.id] || [];
                const accent = ACCENT_CLASSES[cat.accentTone];

                return (
                  <section
                    key={cat.id}
                    id={`domain-${cat.id}`}
                    className={`bg-white border border-[#D5DEE7] ${accent.hoverBorder} rounded-2xl p-5 sm:p-6 transition-colors`}
                  >
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E8EDF4]">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2.5 text-xs font-mono">
                          <span className={`font-semibold px-2 py-0.5 rounded border ${accent.badgeBg} ${accent.border} ${accent.codeText}`}>
                            {isEn ? `DOMAIN ${cat.code}` : `ALAN ${cat.code}`}
                          </span>
                          <span className="text-[#637895] tabular-nums">
                            {topics.length} {isEn ? 'topics' : 'başlık'}
                          </span>
                        </div>

                        <h3 className="font-serif text-lg font-semibold text-[#34465F] leading-snug">
                          {isEn ? cat.nameEn : cat.nameTr}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#637895] leading-relaxed">
                          {isEn ? cat.descriptionEn : cat.descriptionTr}
                        </p>
                        <p className="text-[11px] font-mono text-[#8589A6] pt-0.5">
                          {isEn ? 'Circuits: ' : 'Anatomik Odak: '}
                          {isEn ? cat.anatomicalFocusEn : cat.anatomicalFocusTr}
                        </p>
                      </div>

                      <div className="hidden sm:flex shrink-0 p-2 rounded-xl bg-[#F8F9FB] border border-[#E8EDF4]">
                        <NeuralSchematicSvg
                          schematicKey={cat.schematicKey}
                          accentTone={cat.accentTone}
                          className="w-11 h-11"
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
                                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                                e.preventDefault();
                                openTopic(topic);
                              }}
                              className="group flex items-center justify-between gap-3 min-h-[42px] px-3 py-2 rounded-xl bg-[#F8F9FB] hover:bg-[#E8EDF4] border border-transparent hover:border-[#D5DEE7] transition-colors"
                            >
                              <div className="flex items-baseline gap-2.5 min-w-0">
                                <span className={`font-mono text-xs shrink-0 ${accent.codeText}`}>
                                  {topic.code}
                                </span>
                                <span className="text-sm text-[#34465F] font-medium group-hover:text-[#0F1C2E] transition-colors truncate">
                                  {isEn ? topic.titleEn : topic.titleTr}
                                </span>
                              </div>
                              <ChevronRight
                                className="w-4 h-4 text-[#8589A6] group-hover:text-[#34465F] shrink-0 transition-colors"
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
        </div>
      )}
    </div>
  );
};

export default NeuropsychiatryView;
