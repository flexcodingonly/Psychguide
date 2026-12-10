import React, { Suspense, useState, useEffect } from 'react';
import { TopNavHeader } from './components/TopNavHeader';
import { HomePortalView } from './components/HomePortalView';
import { ResourcesPortalView } from './components/ResourcesPortalView';
import { ClinicalHubView } from './components/ClinicalHubView';
import { AboutModal } from './components/AboutModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { AboutStudioView } from './components/AboutStudioView';
import { ContactView } from './components/ContactView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppLanguage, NavSection, UserPortalMode } from './types';

const PatientGuideView = React.lazy(() =>
  import('./components/PatientGuideView').then((m) => ({ default: m.PatientGuideView }))
);
const PsychodynamicsView = React.lazy(() =>
  import('./components/PsychodynamicsView').then((m) => ({ default: m.PsychodynamicsView }))
);
const ClinicalTablesView = React.lazy(() =>
  import('./components/ClinicalTablesView').then((m) => ({ default: m.ClinicalTablesView }))
);
const AssessmentMSEView = React.lazy(() =>
  import('./components/AssessmentMSEView').then((m) => ({ default: m.AssessmentMSEView }))
);
const ScalesView = React.lazy(() =>
  import('./components/ScalesView').then((m) => ({ default: m.ScalesView }))
);
const DisordersView = React.lazy(() =>
  import('./components/DisordersView').then((m) => ({ default: m.DisordersView }))
);
const TreatmentsView = React.lazy(() =>
  import('./components/TreatmentsView').then((m) => ({ default: m.TreatmentsView }))
);
const EmergencyPsychiatryView = React.lazy(() =>
  import('./components/EmergencyPsychiatryView').then((m) => ({ default: m.EmergencyPsychiatryView }))
);
const SpecialAreasView = React.lazy(() =>
  import('./components/SpecialAreasView').then((m) => ({ default: m.SpecialAreasView }))
);
const QuickSearchModal = React.lazy(() =>
  import('./components/QuickSearchModal').then((m) => ({ default: m.QuickSearchModal }))
);
const AcademicReferencesView = React.lazy(() =>
  import('./components/AcademicReferencesView').then((m) => ({ default: m.AcademicReferencesView }))
);
const ExperimentalLabView = React.lazy(() =>
  import('./components/ExperimentalLabView').then((m) => ({ default: m.ExperimentalLabView }))
);
const ResearchHubView = React.lazy(() =>
  import('./components/ResearchHubView').then((m) => ({ default: m.ResearchHubView }))
);
import {
  parseRouteFromUrl,
  resolveRouteFromPath,
  updateRouteUrl,
  syncSeoMetadata,
  RouteState
} from './utils/navigation';
import { getRoutePath } from './utils/seoConfig';
import { addRecentlyViewed } from './utils/userPreferences';
import { LanguageProvider } from './i18n/LanguageContext';
import { getUiStrings } from './i18n/uiStrings';
import {
  MedicalNetworkBackground,
  MedicalBrandLogo
} from './components/MedicalThemeDecorations';
import {
  Home,
  ChevronRight,
  Calculator,
  ClipboardCheck,
  Activity,
  BookOpen,
  Pill,
  Flame,
  Layers,
  Compass
} from 'lucide-react';

export default function App() {
  useEffect(() => {
    try {
      document.documentElement.classList.remove('dark');
      localStorage.removeItem('psychds_theme');
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', '#F7F8F6');
      }
    } catch {
      // ignore
    }
  }, []);

  // Parse URL route synchronously once on initial mount so StrictMode double-effects never overwrite deep links
  const [initialRoute] = useState<RouteState | null>(() => parseRouteFromUrl());
  const isFirstSyncRef = React.useRef(true);

  const [isNotFound, setIsNotFound] = useState<boolean>(() => Boolean(initialRoute?.isNotFound));
  const [lang, setLang] = useState<AppLanguage>(() => initialRoute?.lang ?? 'tr');

  const [userMode, setUserMode] = useState<UserPortalMode>(() => {
    if (initialRoute) return initialRoute.portal;
    return 'home';
  });

  // For 'professional' mode, activeSection === undefined shows the ClinicalHubView (/klinik)
  const [activeSection, setActiveSection] = useState<NavSection | undefined>(() =>
    initialRoute?.portal === 'professional' ? initialRoute.section : undefined
  );
  const [selectedDisorderId, setSelectedDisorderId] = useState<string | undefined>(() =>
    initialRoute?.section === 'disorders' ? initialRoute.targetId : undefined
  );
  const [selectedScaleId, setSelectedScaleId] = useState<string | undefined>(() =>
    initialRoute?.section === 'scales' ? initialRoute.targetId : undefined
  );
  const [selectedMedicationId, setSelectedMedicationId] = useState<string | undefined>(() =>
    initialRoute?.section === 'treatments' ? initialRoute.targetId : undefined
  );
  const [selectedEmergencyId, setSelectedEmergencyId] = useState<string | undefined>(() =>
    initialRoute?.section === 'emergency' ? initialRoute.targetId : undefined
  );
  const [selectedSpecialAreaId, setSelectedSpecialAreaId] = useState<string | undefined>(() =>
    initialRoute?.section === 'special_areas' ? initialRoute.targetId : undefined
  );
  const [patientTarget, setPatientTarget] = useState<string | undefined>(() =>
    initialRoute?.portal === 'patient' ? initialRoute.targetId : undefined
  );
  const [selectedPsychArticleId, setSelectedPsychArticleId] = useState<number | undefined>(() => {
    if (initialRoute?.portal === 'psychodynamic' && initialRoute.targetId) {
      const num = parseInt(initialRoute.targetId, 10);
      return isNaN(num) ? undefined : num;
    }
    return undefined;
  });
  const [experimentalTarget, setExperimentalTarget] = useState<string | undefined>(() =>
    initialRoute?.portal === 'experimental' ? initialRoute.targetId : undefined
  );
  const [researchTargetId, setResearchTargetId] = useState<string | undefined>(() =>
    initialRoute?.portal === 'research' ? initialRoute.targetId : undefined
  );

  // Optional direct tool focus (e.g., jumping straight to QTc, CrCl, or CYP Interactions)
  const [requestedClinicalTool, setRequestedClinicalTool] = useState<string | undefined>(undefined);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);

  const handleSwitchLanguage = (nextLang: AppLanguage) => {
    if (nextLang === lang) return;
    if (isNotFound) {
      setLang(nextLang);
      syncSeoMetadata({ portal: 'home', lang: nextLang, isNotFound: true });
      return;
    }
    try {
      const currentRoute = resolveRouteFromPath(window.location.pathname);
      if (currentRoute.portal === 'patient') {
        setPatientTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'psychodynamic' && currentRoute.targetId) {
        const parsed = parseInt(currentRoute.targetId, 10);
        if (!isNaN(parsed)) setSelectedPsychArticleId(parsed);
      } else if (currentRoute.portal === 'experimental' && currentRoute.targetId) {
        setExperimentalTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'professional') {
        if (currentRoute.section === 'disorders') setSelectedDisorderId(currentRoute.targetId);
        if (currentRoute.section === 'scales') setSelectedScaleId(currentRoute.targetId);
        if (currentRoute.section === 'treatments') setSelectedMedicationId(currentRoute.targetId);
        if (currentRoute.section === 'emergency') setSelectedEmergencyId(currentRoute.targetId);
        if (currentRoute.section === 'special_areas') setSelectedSpecialAreaId(currentRoute.targetId);
      }
    } catch {
      // ignore
    }
    setLang(nextLang);
  };

  // Listen to browser forward/backward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const route = parseRouteFromUrl();
      if (route) {
        setIsNotFound(Boolean(route.isNotFound));
        setLang(route.lang || 'tr');
        setUserMode(route.portal);
        setActiveSection(route.portal === 'professional' ? route.section : undefined);
        setSelectedDisorderId(route.section === 'disorders' ? route.targetId : undefined);
        setSelectedScaleId(route.section === 'scales' ? route.targetId : undefined);
        setSelectedMedicationId(route.section === 'treatments' ? route.targetId : undefined);
        setSelectedEmergencyId(route.section === 'emergency' ? route.targetId : undefined);
        setSelectedSpecialAreaId(route.section === 'special_areas' ? route.targetId : undefined);
        if (route.portal === 'patient') setPatientTarget(route.targetId);
        if (route.portal === 'psychodynamic') {
          setSelectedPsychArticleId(route.targetId ? parseInt(route.targetId, 10) : undefined);
        }
        if (route.portal === 'experimental') {
          setExperimentalTarget(route.targetId);
        }
        if (route.portal === 'research') {
          setResearchTargetId(route.targetId);
        }
        syncSeoMetadata(route);
      } else {
        setIsNotFound(false);
        setLang('tr');
        setUserMode('home');
        setActiveSection(undefined);
        setSelectedDisorderId(undefined);
        setSelectedScaleId(undefined);
        setSelectedMedicationId(undefined);
        setSelectedEmergencyId(undefined);
        setSelectedSpecialAreaId(undefined);
        setPatientTarget(undefined);
        setSelectedPsychArticleId(undefined);
        setExperimentalTarget(undefined);
        setResearchTargetId(undefined);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global keyboard shortcut (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchInitialQuery('');
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (section: NavSection, targetId?: string) => {
    setIsNotFound(false);
    setUserMode('professional');
    setActiveSection(section);
    if (section === 'disorders') setSelectedDisorderId(targetId);
    if (section === 'scales') setSelectedScaleId(targetId);
    if (section === 'treatments') setSelectedMedicationId(targetId);
    if (section === 'emergency') setSelectedEmergencyId(targetId);
    if (section === 'special_areas') setSelectedSpecialAreaId(targetId);
    try {
      localStorage.setItem('psychds_user_mode', 'professional');
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePortal = (
    portal: UserPortalMode,
    section?: NavSection,
    targetId?: string,
    options?: { preserveSearch?: boolean }
  ) => {
    if (
      typeof window !== 'undefined' &&
      !options?.preserveSearch &&
      window.location.search &&
      (window.location.search.includes('term=') || window.location.search.includes('tab='))
    ) {
      try {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
        window.dispatchEvent(new CustomEvent('trp:az-query-change'));
      } catch {
        // ignore
      }
    }
    setIsNotFound(false);
    setUserMode(portal);
    if (portal === 'professional') {
      setActiveSection(section);
      if (section === 'disorders') setSelectedDisorderId(targetId);
      if (section === 'scales') setSelectedScaleId(targetId);
      if (section === 'treatments') setSelectedMedicationId(targetId);
      if (section === 'emergency') setSelectedEmergencyId(targetId);
      if (section === 'special_areas') setSelectedSpecialAreaId(targetId);
    } else {
      setActiveSection(undefined);
    }
    if (portal === 'patient') {
      setPatientTarget(targetId);
    }
    if (portal === 'psychodynamic') {
      const parsed = targetId ? parseInt(targetId, 10) : NaN;
      setSelectedPsychArticleId(!isNaN(parsed) ? parsed : undefined);
    }
    if (portal === 'experimental') {
      setExperimentalTarget(targetId);
    }
    if (portal === 'research') {
      setResearchTargetId(targetId);
    }
    try {
      localStorage.setItem('psychds_user_mode', portal);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenClinicalTool = (toolId: string) => {
    setRequestedClinicalTool(`${toolId}:${Date.now()}`);
    handleNavigatePortal('professional', 'tables');
  };

  const handleSearchWithQuery = (q: string) => {
    setSearchInitialQuery(q);
    setIsSearchOpen(true);
  };

  const ui = getUiStrings(lang);

  const sectionMeta: Record<NavSection, { short: string; title: string; subtitle: string; icon: React.ReactNode }> = {
    tables: {
      ...ui.clinicalSections.tables,
      icon: <Calculator className="w-3.5 h-3.5" />
    },
    assessment: {
      ...ui.clinicalSections.assessment,
      icon: <ClipboardCheck className="w-3.5 h-3.5" />
    },
    scales: {
      ...ui.clinicalSections.scales,
      icon: <Activity className="w-3.5 h-3.5" />
    },
    disorders: {
      ...ui.clinicalSections.disorders,
      icon: <BookOpen className="w-3.5 h-3.5" />
    },
    treatments: {
      ...ui.clinicalSections.treatments,
      icon: <Pill className="w-3.5 h-3.5" />
    },
    emergency: {
      ...ui.clinicalSections.emergency,
      icon: <Flame className="w-3.5 h-3.5" />
    },
    special_areas: {
      ...ui.clinicalSections.special_areas,
      icon: <Layers className="w-3.5 h-3.5" />
    },
    references: {
      ...ui.clinicalSections.references,
      icon: <Compass className="w-3.5 h-3.5" />
    }
  };

  // Synchronize URL, SEO metadata, and recently viewed history
  useEffect(() => {
    const useReplace = isFirstSyncRef.current;
    isFirstSyncRef.current = false;

    if (isNotFound) {
      syncSeoMetadata({ portal: 'home', lang, isNotFound: true });
      return;
    }

    if (userMode === 'home') {
      const routeState: RouteState = { portal: 'home', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'resources') {
      const routeState: RouteState = { portal: 'resources', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'research') {
      const routeState: RouteState = { portal: 'research', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'experimental') {
      const routeState: RouteState = { portal: 'experimental', targetId: experimentalTarget, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'about') {
      const routeState: RouteState = { portal: 'about', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'contact') {
      const routeState: RouteState = { portal: 'contact', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'patient') {
      const activeAzQuery =
        typeof window !== 'undefined' &&
        (window.location.search.includes('term=') || window.location.search.includes('tab=')) &&
        (patientTarget === 'belirtiler' || patientTarget === 'symptoms')
          ? window.location.search
          : '';
      const routeState: RouteState = { portal: 'patient', targetId: patientTarget, lang };
      updateRouteUrl(routeState, useReplace);
      if (activeAzQuery && typeof window !== 'undefined' && !window.location.search) {
        try {
          window.history.replaceState(null, '', `${window.location.pathname}${activeAzQuery}`);
        } catch {
          // ignore
        }
      }
      syncSeoMetadata(routeState);
      if (typeof window !== 'undefined' && window.location.search.includes('term=')) {
        const robotsMeta = document.querySelector('meta[name="robots"]');
        if (robotsMeta) {
          robotsMeta.setAttribute('content', 'noindex, follow');
        }
      }
      addRecentlyViewed({
        id: 'patient-portal',
        title: lang === 'en' ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri',
        subtitle:
          lang === 'en'
            ? 'Conditions, Therapies, Medications FAQ & Myths'
            : 'Hastalıklar, Terapiler, İlaçlar SSS & Mitler',
        category: 'portal',
        portal: 'patient'
      });
    } else if (userMode === 'psychodynamic') {
      const routeState: RouteState = {
        portal: 'psychodynamic',
        targetId: selectedPsychArticleId ? String(selectedPsychArticleId) : undefined,
        lang
      };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'psychodynamic-portal',
        title: lang === 'en' ? 'Psychodynamic Insights' : 'Psikodinamik İçgörüler',
        subtitle:
          lang === 'en'
            ? 'Unconscious Dynamics & Ego Defenses'
            : 'Bilinçdışı Dinamikler & Ego Savunmaları',
        category: 'portal',
        portal: 'psychodynamic'
      });
    } else {
      const target =
        activeSection === 'disorders'
          ? selectedDisorderId
          : activeSection === 'scales'
          ? selectedScaleId
          : activeSection === 'treatments'
          ? selectedMedicationId
          : activeSection === 'emergency'
          ? selectedEmergencyId
          : activeSection === 'special_areas'
          ? selectedSpecialAreaId
          : undefined;
      const routeState: RouteState = {
        portal: 'professional',
        section: activeSection,
        targetId: target,
        lang
      };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);

      if (activeSection) {
        addRecentlyViewed({
          id: `clinical-${activeSection}${target ? `-${target}` : ''}`,
          title: sectionMeta[activeSection].title,
          subtitle: sectionMeta[activeSection].subtitle,
          category: 'clinical',
          portal: 'professional',
          section: activeSection,
          targetId: target
        });
      }
    }
  }, [
    isNotFound,
    lang,
    userMode,
    activeSection,
    selectedDisorderId,
    selectedScaleId,
    selectedMedicationId,
    selectedEmergencyId,
    selectedSpecialAreaId,
    patientTarget,
    selectedPsychArticleId,
    experimentalTarget
  ]);

  const clinicalNavSections: NavSection[] = [
    'tables',
    'assessment',
    'scales',
    'disorders',
    'treatments',
    'emergency',
    'special_areas',
    'references'
  ];

  return (
    <LanguageProvider lang={lang} setLanguage={handleSwitchLanguage}>
      <div className="min-h-screen bg-[#F7F8F6] text-[#0F1C2E] font-sans selection:bg-[#1B2A41] selection:text-white flex flex-col relative overflow-x-hidden">
        <MedicalNetworkBackground />

        {/* Unified Top Editorial Navigation */}
        <TopNavHeader
          userMode={userMode}
          activeSection={activeSection}
          onNavigatePortal={handleNavigatePortal}
          onOpenSearch={() => {
            setSearchInitialQuery('');
            setIsSearchOpen(true);
          }}
          onOpenBookmarks={() => setIsBookmarksOpen(true)}
          onOpenAbout={() => setIsAboutOpen(true)}
        />

        {/* Main Content */}
        <main className="flex-1 relative z-10 w-full pb-[calc(2rem+env(safe-area-inset-bottom,0px))]">
          {isNotFound ? (
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-10 text-center space-y-5">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#8c2d29]">
                  404 · {lang === 'en' ? 'PAGE NOT FOUND' : 'SAYFA BULUNAMADI'}
                </div>
                <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                  {lang === 'en' ? 'Page Not Found' : 'Aradığınız Sayfa Bulunamadı'}
                </h1>
                <p className="text-sm text-[#4E616E] leading-relaxed">
                  {lang === 'en'
                    ? 'The requested psychiatry guide, medication monograph, or clinical page does not exist or may have moved.'
                    : 'Aradığınız psikiyatri rehberi, ilaç monografı veya klinik başvuru sayfası mevcut değil ya da adresi değişmiş olabilir.'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => handleNavigatePortal('home')}
                    className="min-h-[42px] px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'TRPsikiyatri Home' : 'Ana Sayfaya Dön'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigatePortal('patient')}
                    className="min-h-[42px] px-4 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigatePortal('professional', undefined)}
                    className="min-h-[42px] px-4 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Clinical Portal' : 'Klinik Portal'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {userMode === 'home' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                  <HomePortalView
                    onNavigatePortal={handleNavigatePortal}
                    onOpenClinicalTool={handleOpenClinicalTool}
                    onSearchWithQuery={handleSearchWithQuery}
                  />
                </div>
              )}

              {userMode === 'resources' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                  <ResourcesPortalView
                    onNavigatePortal={handleNavigatePortal}
                    onSearchWithQuery={handleSearchWithQuery}
                  />
                </div>
              )}

              {userMode === 'research' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                  <ErrorBoundary
                    resetKey={`research-${lang}-${researchTargetId || ''}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#566A77]">
                            {lang === 'en' ? 'RESEARCH HUB' : 'ARAŞTIRMA MERKEZİ'}
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en'
                              ? 'Loading Research & Scientific Innovation Hub...'
                              : 'Araştırmalar & Bilimsel Yenilikler Merkezi yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <ResearchHubView
                        initialTargetId={researchTargetId}
                        onNavigatePortal={handleNavigatePortal}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'experimental' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
                  <ErrorBoundary
                    resetKey={`exp-${lang}-${experimentalTarget || ''}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#566A77]">
                            {lang === 'en' ? '3D LABORATORY' : '3D LABORATUVAR'}
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en'
                              ? 'Loading Experimental 3D Lab...'
                              : 'Deneysel 3D Laboratuvar yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <ExperimentalLabView
                        initialScene={experimentalTarget}
                        onNavigatePortal={handleNavigatePortal}
                        onOpenClassicInteractions={() => handleOpenClinicalTool('interactions')}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

          {userMode === 'about' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <AboutStudioView
                onNavigatePortal={handleNavigatePortal}
                onNavigateHome={() => handleNavigatePortal('home')}
              />
            </div>
          )}

          {userMode === 'contact' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ContactView
                onNavigatePortal={handleNavigatePortal}
                onNavigateHome={() => handleNavigatePortal('home')}
              />
            </div>
          )}

          {userMode === 'patient' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary
                resetKey={`patient-${lang}-${patientTarget || ''}`}
                lang={lang}
                compact
                onReturnHome={() => handleNavigatePortal('home')}
              >
                <Suspense
                  fallback={
                    <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                      <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#566A77]">
                        {lang === 'en' ? 'PSYCHIATRY FOR EVERYONE' : 'HERKES İÇİN PSİKİYATRİ'}
                      </div>
                      <p className="text-sm font-medium text-[#0F1C2E]">
                        {lang === 'en'
                          ? 'Loading Patient Guide & Psychiatry A–Z...'
                          : 'Bireysel Rehber ve Psikiyatri A–Z yükleniyor...'}
                      </p>
                    </div>
                  }
                >
                  <PatientGuideView
                    initialTarget={patientTarget}
                    onSwitchToProfessional={() => handleNavigatePortal('professional', undefined)}
                    onOpenClinicalDisorder={(id) => handleNavigatePortal('professional', 'disorders', id)}
                    onOpenExperimentalLab={(scene) => handleNavigatePortal('experimental', undefined, scene)}
                    onNavigateHome={() => handleNavigatePortal('home')}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'psychodynamic' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary
                resetKey={`psychodynamic-${lang}-${selectedPsychArticleId || ''}`}
                lang={lang}
                compact
                onReturnHome={() => handleNavigatePortal('home')}
              >
                <Suspense
                  fallback={
                    <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                      <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#566A77]">
                        {lang === 'en' ? 'PSYCHODYNAMIC LIBRARY' : 'PSİKODİNAMİK KÜTÜPHANE'}
                      </div>
                      <p className="text-sm font-medium text-[#0F1C2E]">
                        {lang === 'en'
                          ? 'Loading Psychodynamic & Psychology Library...'
                          : 'Psikodinamik ve Psikoloji Kütüphanesi yükleniyor...'}
                      </p>
                    </div>
                  }
                >
                  <PsychodynamicsView
                    initialArticleId={selectedPsychArticleId}
                    onNavigateHome={() => handleNavigatePortal('home')}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'professional' && !activeSection && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <ClinicalHubView
                onNavigatePortal={handleNavigatePortal}
                onOpenClinicalTool={handleOpenClinicalTool}
              />
            </div>
          )}

          {userMode === 'professional' && activeSection && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 space-y-5">
              {/* Editorial Breadcrumb + Compact Module Header */}
              <div className="space-y-3">
                <nav
                  aria-label={lang === 'en' ? 'Breadcrumb' : 'İçerik Yolu'}
                  className="flex items-center gap-1.5 text-xs text-[#4E616E] flex-wrap"
                >
                  <button
                    type="button"
                    onClick={() => handleNavigatePortal('home')}
                    className="inline-flex items-center gap-1 hover:text-[#1B2A41] transition-colors cursor-pointer"
                    aria-label={ui.nav.home}
                  >
                    <Home className="w-3.5 h-3.5" />
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
                  <button
                    type="button"
                    onClick={() => handleNavigatePortal('professional', undefined)}
                    className="hover:text-[#1B2A41] transition-colors cursor-pointer"
                  >
                    {ui.nav.clinical}
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
                  <span className="font-semibold text-[#0F1C2E]">
                    {sectionMeta[activeSection].short}
                  </span>
                </nav>

                {/* Single-row horizontal switcher across clinical modules */}
                <div className="bg-white border border-[#D5DEE7] rounded-xl p-1 flex items-center gap-1 overflow-x-auto scrollbar-none">
                  {clinicalNavSections.map((secId) => {
                    const meta = sectionMeta[secId];
                    const isActive = activeSection === secId;
                    return (
                      <button
                        key={secId}
                        type="button"
                        onClick={() => handleNavigatePortal('professional', secId)}
                        className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#1B2A41] text-white font-semibold'
                            : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#E9EEF3]'
                        }`}
                      >
                        <span>{meta.icon}</span>
                        <span>{meta.short}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Clinical View */}
              <ErrorBoundary
                resetKey={`clin-${lang}-${activeSection}-${selectedDisorderId || selectedScaleId || selectedMedicationId || selectedEmergencyId || selectedSpecialAreaId || ''}`}
                lang={lang}
                compact
                onReturnHome={() => handleNavigatePortal('home')}
              >
                <Suspense
                  fallback={
                    <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                      <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#566A77]">
                        {lang === 'en' ? 'CLINICAL MODULE' : 'KLİNİK MODÜL'}
                      </div>
                      <p className="text-sm font-medium text-[#0F1C2E]">
                        {lang === 'en'
                          ? `Loading ${sectionMeta[activeSection].short}...`
                          : `${sectionMeta[activeSection].short} yükleniyor...`}
                      </p>
                    </div>
                  }
                >
                  {activeSection === 'tables' && (
                    <ClinicalTablesView requestedTool={requestedClinicalTool} />
                  )}
                  {activeSection === 'assessment' && <AssessmentMSEView />}
                  {activeSection === 'scales' && <ScalesView selectedScaleId={selectedScaleId} />}
                  {activeSection === 'disorders' && (
                    <DisordersView selectedDisorderId={selectedDisorderId} />
                  )}
                  {activeSection === 'treatments' && (
                    <TreatmentsView selectedMedicationId={selectedMedicationId} />
                  )}
                  {activeSection === 'emergency' && (
                    <EmergencyPsychiatryView
                      selectedTopicId={selectedEmergencyId}
                      onSelectTopic={(id) => setSelectedEmergencyId(id)}
                    />
                  )}
                  {activeSection === 'special_areas' && (
                    <SpecialAreasView
                      selectedAreaId={selectedSpecialAreaId}
                      onSelectArea={(id) => setSelectedSpecialAreaId(id)}
                    />
                  )}
                  {activeSection === 'references' && <AcademicReferencesView />}
                </Suspense>
              </ErrorBoundary>
            </div>
          )}
            </>
          )}
        </main>

        {/* Calm Midnight Editorial Footer */}
        <footer className="mt-14 bg-[#E9EEF3] border-t border-[#D5DEE7] text-[#3B4E5C]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D5DEE7] pb-6">
              <div className="flex items-start sm:items-center gap-3.5">
                <MedicalBrandLogo size="sm" showText={true} />
                <span className="hidden sm:inline-block h-4 w-px bg-[#AAB7C4]" />
                <p className="text-xs text-[#4E616E] leading-relaxed">
                  {ui.footer.guidelinesNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <a
                  href={getRoutePath('patient', undefined, 'hastaliklar', lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('patient', undefined, 'hastaliklar');
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {ui.footer.everyone}
                </a>
                <a
                  href={getRoutePath('professional', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('professional', undefined);
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {ui.footer.clinical}
                </a>
                <a
                  href={getRoutePath('resources', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('resources');
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {ui.footer.resources}
                </a>
                <a
                  href={getRoutePath('research', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('research');
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {ui.footer.research}
                </a>
                <a
                  href={getRoutePath('experimental', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('experimental');
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {ui.footer.experimental}
                </a>
                <a
                  href={getRoutePath('about', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('about');
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {ui.footer.about}
                </a>
                <a
                  href={getRoutePath('contact', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('contact');
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
                >
                  {ui.footer.contact}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-[#4E616E] leading-relaxed">
                  {ui.footer.copyright}
                </p>
                <p className="font-medium text-[#0F1C2E]">
                  {ui.footer.author}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={getRoutePath('home', undefined, undefined, lang === 'tr' ? 'en' : 'tr')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSwitchLanguage(lang === 'tr' ? 'en' : 'tr');
                  }}
                  className="min-h-[38px] inline-flex items-center px-3 py-2 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#1B2A41] font-semibold text-xs transition-colors cursor-pointer rounded-lg"
                >
                  {lang === 'tr' ? 'English (/en)' : 'Türkçe (/)'}
                </a>
                <a
                  href={getRoutePath('about', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('about');
                  }}
                  className="min-h-[38px] inline-flex items-center px-4 py-2 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#1B2A41] font-medium text-xs transition-colors cursor-pointer rounded-lg"
                >
                  {ui.footer.aboutBtn}
                </a>
                <a
                  href={getRoutePath('contact', undefined, undefined, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePortal('contact');
                  }}
                  className="min-h-[38px] inline-flex items-center px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-xs transition-colors cursor-pointer rounded-lg"
                >
                  {ui.footer.contact}
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* Global Modals & Drawers */}
        {isSearchOpen && (
          <Suspense fallback={null}>
            <QuickSearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
              onNavigate={handleNavigate}
              onSwitchPortal={(portal, section, targetId, preserveSearch) =>
                handleNavigatePortal(portal, section, targetId, { preserveSearch })
              }
              initialQuery={searchInitialQuery}
            />
          </Suspense>
        )}

        <BookmarksDrawer
          isOpen={isBookmarksOpen}
          onClose={() => setIsBookmarksOpen(false)}
          onNavigate={handleNavigate}
          onNavigatePortal={handleNavigatePortal}
        />

        <AboutModal
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
        />
      </div>
    </LanguageProvider>
  );
}
