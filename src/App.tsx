import React, { Suspense, useState, useEffect, useLayoutEffect, useRef } from 'react';
import { TopNavHeader } from './components/TopNavHeader';
import { HomePortalView } from './components/HomePortalView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ReaderSurface } from './components/reader/ReaderSurface';
import { AppLanguage, NavSection, UserPortalMode } from './types';

const ResourcesPortalView = React.lazy(() =>
  import('./components/ResourcesPortalView').then((m) => ({ default: m.ResourcesPortalView }))
);
const ClinicalHubView = React.lazy(() =>
  import('./components/ClinicalHubView').then((m) => ({ default: m.ClinicalHubView }))
);
const AboutModal = React.lazy(() =>
  import('./components/AboutModal').then((m) => ({ default: m.AboutModal }))
);
const BookmarksDrawer = React.lazy(() =>
  import('./components/BookmarksDrawer').then((m) => ({ default: m.BookmarksDrawer }))
);
const AboutStudioView = React.lazy(() =>
  import('./components/AboutStudioView').then((m) => ({ default: m.AboutStudioView }))
);
const ContactView = React.lazy(() =>
  import('./components/ContactView').then((m) => ({ default: m.ContactView }))
);
const LegalTermsView = React.lazy(() =>
  import('./components/LegalTermsView').then((m) => ({ default: m.LegalTermsView }))
);

const JourneyView = React.lazy(() =>
  import('./components/JourneyView').then((m) => ({ default: m.JourneyView }))
);

const PatientGuideView = React.lazy(() =>
  import('./components/PatientGuideView').then((m) => ({ default: m.PatientGuideView }))
);
const ExploreDashboardView = React.lazy(() =>
  import('./components/ExploreDashboardView').then((m) => ({ default: m.ExploreDashboardView }))
);
const ChildPsychiatryView = React.lazy(() =>
  import('./components/ChildPsychiatryView').then((m) => ({ default: m.ChildPsychiatryView }))
);
const SexualHealthView = React.lazy(() =>
  import('./components/SexualHealthView').then((m) => ({ default: m.SexualHealthView }))
);
const NeuropsychiatryView = React.lazy(() =>
  import('./components/NeuropsychiatryView').then((m) => ({ default: m.NeuropsychiatryView }))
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
const EvidenceHubView = React.lazy(() =>
  import('./components/EvidenceHubView').then((m) => ({ default: m.EvidenceHubView }))
);
const EvidenceConstellationView = React.lazy(() =>
  import('./components/EvidenceConstellationView').then((m) => ({
    default: m.EvidenceConstellationView
  }))
);
const PrescribingAssistantView = React.lazy(() =>
  import('./components/PrescribingAssistantView').then((m) => ({ default: m.PrescribingAssistantView }))
);
const PharmacologyHubView = React.lazy(() =>
  import('./components/PharmacologyHubView').then((m) => ({ default: m.PharmacologyHubView }))
);
const MedCalcHubView = React.lazy(() =>
  import('./components/MedCalcHubView').then((m) => ({ default: m.MedCalcHubView }))
);
const LabAtlasView = React.lazy(() =>
  import('./components/LabAtlasView').then((m) => ({ default: m.LabAtlasView }))
);
const MedPsychNexusView = React.lazy(() =>
  import('./components/MedPsychNexusView').then((m) => ({ default: m.MedPsychNexusView }))
);
const AdverseEffectsAtlasView = React.lazy(() =>
  import('./components/AdverseEffectsAtlasView').then((m) => ({
    default: m.AdverseEffectsAtlasView
  }))
);
const MerakPortalView = React.lazy(() =>
  import('./components/MerakPortalView').then((m) => ({ default: m.MerakPortalView }))
);
const PsychopediaPortalView = React.lazy(() =>
  import('./components/PsychopediaPortalView').then((m) => ({ default: m.PsychopediaPortalView }))
);
const PhenomenaView = React.lazy(() =>
  import('./components/PhenomenaView').then((m) => ({ default: m.PhenomenaView }))
);
import type { EvidenceHubModuleId } from './components/EvidenceHubView';
import type { PrescribingOrganTab, SafetyFilterId } from './data/prescribingEvidenceAdapter';
import {
  parseRouteFromUrl,
  resolveRouteFromPath,
  updateRouteUrl,
  syncSeoMetadata,
  parsePrescribingQuery,
  serializePrescribingQuery,
  parseEvidenceHubQuery,
  serializeEvidenceHubQuery,
  RouteState
} from './utils/navigation';
import { getRoutePath } from './utils/routeCore';
import { addRecentlyViewed } from './utils/userPreferences';
import { LanguageProvider } from './i18n/LanguageContext';
import { getUiStrings } from './i18n/uiStrings';
import {
  MedicalNetworkBackground,
  MedicalBrandLogo
} from './components/MedicalThemeDecorations';
import { SocialPlatformIcon } from './components/SocialNetworkCard';
import { OFFICIAL_SOCIAL_PROFILES } from './utils/socialConfig';
import {
  Home,
  ChevronRight,
  ArrowRight,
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
  const [sexualHealthTarget, setSexualHealthTarget] = useState<string | undefined>(() =>
    initialRoute?.portal === 'sexual_health' ? initialRoute.targetId : undefined
  );
  const [neuropsychiatryTarget, setNeuropsychiatryTarget] = useState<string | undefined>(() =>
    initialRoute?.portal === 'neuropsychiatry' ? initialRoute.targetId : undefined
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
  const [medCalcTargetSlug, setMedCalcTargetSlug] = useState<string | undefined>(() =>
    initialRoute?.portal === 'medcalc_hub' ? initialRoute.targetId : undefined
  );
  const [labAtlasTargetSlug, setLabAtlasTargetSlug] = useState<string | undefined>(() =>
    initialRoute?.portal === 'lab_atlas' ? initialRoute.targetId : undefined
  );
  const [medPsychTargetSlug, setMedPsychTargetSlug] = useState<string | undefined>(() =>
    initialRoute?.portal === 'medpsych_nexus' ? initialRoute.targetId : undefined
  );
  const [adverseEffectsTargetSlug, setAdverseEffectsTargetSlug] = useState<string | undefined>(() =>
    initialRoute?.portal === 'adverse_effects' ? initialRoute.targetId : undefined
  );
  const [merakTarget, setMerakTarget] = useState<string | undefined>(() => {
    if (initialRoute?.portal === 'merak') {
      if (!initialRoute.targetId && typeof window !== 'undefined') {
        const candidateSlug = new URLSearchParams(window.location.search).get('candidate')?.trim();
        if (candidateSlug) return `candidate:${candidateSlug}`;
      }
      return initialRoute.targetId;
    }
    return undefined;
  });
  const [phenomenaTarget, setPhenomenaTarget] = useState<string | undefined>(() =>
    initialRoute?.portal === 'phenomena' ? initialRoute.targetId : undefined
  );
  const [constellationNodeId, setConstellationNodeId] = useState<string | undefined>(() => {
    if (initialRoute?.portal === 'evidence_constellation' && typeof window !== 'undefined') {
      const nodeParam = new URLSearchParams(window.location.search).get('node');
      return nodeParam || undefined;
    }
    return undefined;
  });

  const [initialEvidenceQuery] = useState(() => {
    if (initialRoute?.portal === 'evidence_hub' && typeof window !== 'undefined') {
      return parseEvidenceHubQuery(window.location.search);
    }
    return { module: undefined, id: undefined };
  });

  const [initialPrescribingQuery] = useState(() => {
    if (initialRoute?.portal === 'prescribing_assistant' && typeof window !== 'undefined') {
      return parsePrescribingQuery(window.location.search);
    }
    return {
      drug: undefined,
      organ: undefined as PrescribingOrganTab | undefined,
      compare: [] as string[],
      compareMode: false,
      filter: 'all' as SafetyFilterId
    };
  });

  // Optional direct tool focus (e.g., jumping straight to QTc, CrCl, or CYP Interactions)
  const [requestedClinicalTool, setRequestedClinicalTool] = useState<string | undefined>(undefined);
  const [evidenceHubModule, setEvidenceHubModule] = useState<EvidenceHubModuleId | undefined>(
    () => initialEvidenceQuery.module
  );
  const [evidenceHubTargetId, setEvidenceHubTargetId] = useState<string | undefined>(
    () => initialEvidenceQuery.id
  );
  const [evidenceQueryActive, setEvidenceQueryActive] = useState<boolean>(
    () => Boolean(initialEvidenceQuery.module || initialEvidenceQuery.id)
  );

  const [prescribingMedicationId, setPrescribingMedicationId] = useState<string | undefined>(
    () => initialPrescribingQuery.drug
  );
  const [prescribingOrgan, setPrescribingOrgan] = useState<PrescribingOrganTab | undefined>(
    () => initialPrescribingQuery.organ
  );
  const [prescribingFilter, setPrescribingFilter] = useState<SafetyFilterId>(
    () => initialPrescribingQuery.filter
  );
  const [prescribingCompareIds, setPrescribingCompareIds] = useState<string[]>(
    () => initialPrescribingQuery.compare
  );
  const [prescribingCompareMode, setPrescribingCompareMode] = useState<boolean>(
    () => initialPrescribingQuery.compareMode
  );
  const [prescribingQueryActive, setPrescribingQueryActive] = useState<boolean>(() =>
    Boolean(
      initialPrescribingQuery.drug ||
        initialPrescribingQuery.organ ||
        initialPrescribingQuery.compareMode ||
        initialPrescribingQuery.filter !== 'all'
    )
  );

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasOpenedSearch, setHasOpenedSearch] = useState(false);
  const [hasOpenedBookmarks, setHasOpenedBookmarks] = useState(false);
  const [hasOpenedAbout, setHasOpenedAbout] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const pendingScrollTopRef = useRef(false);

  const scrollToTopInstant = () => {
    if (typeof window === 'undefined') return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  };

  const handleSwitchLanguage = (nextLang: AppLanguage) => {
    if (nextLang === lang) return;
    if (isNotFound) {
      setLang(nextLang);
      syncSeoMetadata({ portal: 'home', lang: nextLang, isNotFound: true });
      return;
    }
    try {
      const currentRoute = resolveRouteFromPath(window.location.pathname);
      if (currentRoute.isNotFound) {
        setLang(nextLang);
        return;
      }
      if (currentRoute.portal === 'patient') {
        setPatientTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'sexual_health') {
        setSexualHealthTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'neuropsychiatry') {
        setNeuropsychiatryTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'psychodynamic' && currentRoute.targetId) {
        const parsed = parseInt(currentRoute.targetId, 10);
        if (!isNaN(parsed)) setSelectedPsychArticleId(parsed);
      } else if (currentRoute.portal === 'experimental') {
        setExperimentalTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'research') {
        setResearchTargetId(currentRoute.targetId);
      } else if (currentRoute.portal === 'medcalc_hub') {
        setMedCalcTargetSlug(currentRoute.targetId);
      } else if (currentRoute.portal === 'lab_atlas') {
        setLabAtlasTargetSlug(currentRoute.targetId);
      } else if (currentRoute.portal === 'medpsych_nexus') {
        setMedPsychTargetSlug(currentRoute.targetId);
      } else if (currentRoute.portal === 'adverse_effects') {
        setAdverseEffectsTargetSlug(currentRoute.targetId);
      } else if (currentRoute.portal === 'merak') {
        setMerakTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'phenomena') {
        setPhenomenaTarget(currentRoute.targetId);
      } else if (currentRoute.portal === 'professional') {
        setActiveSection(currentRoute.section);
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
        setRequestedClinicalTool(undefined);
        setPatientTarget(route.portal === 'patient' ? route.targetId : undefined);
        setSexualHealthTarget(route.portal === 'sexual_health' ? route.targetId : undefined);
        setNeuropsychiatryTarget(route.portal === 'neuropsychiatry' ? route.targetId : undefined);
        setSelectedPsychArticleId(
          route.portal === 'psychodynamic' && route.targetId
            ? parseInt(route.targetId, 10) || undefined
            : undefined
        );
        setExperimentalTarget(route.portal === 'experimental' ? route.targetId : undefined);
        setResearchTargetId(route.portal === 'research' ? route.targetId : undefined);
        setMedCalcTargetSlug(route.portal === 'medcalc_hub' ? route.targetId : undefined);
        setLabAtlasTargetSlug(route.portal === 'lab_atlas' ? route.targetId : undefined);
        setMedPsychTargetSlug(route.portal === 'medpsych_nexus' ? route.targetId : undefined);
        setAdverseEffectsTargetSlug(
          route.portal === 'adverse_effects' ? route.targetId : undefined
        );
        setMerakTarget(route.portal === 'merak' ? route.targetId : undefined);
        setPhenomenaTarget(route.portal === 'phenomena' ? route.targetId : undefined);
        if (route.portal === 'evidence_constellation' && typeof window !== 'undefined') {
          const nodeParam = new URLSearchParams(window.location.search).get('node');
          setConstellationNodeId(nodeParam || undefined);
        } else if (route.portal !== 'evidence_constellation') {
          setConstellationNodeId(undefined);
        }
        if (route.portal === 'evidence_hub') {
          const eq =
            typeof window !== 'undefined'
              ? parseEvidenceHubQuery(window.location.search)
              : { module: undefined, id: undefined };
          setEvidenceHubModule(eq.module);
          setEvidenceHubTargetId(eq.id);
          setEvidenceQueryActive(Boolean(eq.module || eq.id));
        } else {
          setEvidenceHubModule(undefined);
          setEvidenceHubTargetId(undefined);
          setEvidenceQueryActive(false);
        }
        if (route.portal === 'prescribing_assistant') {
          const pq =
            typeof window !== 'undefined'
              ? parsePrescribingQuery(window.location.search)
              : {
                  drug: undefined,
                  organ: undefined,
                  compare: [],
                  compareMode: false,
                  filter: 'all' as SafetyFilterId
                };
          setPrescribingMedicationId(pq.drug);
          setPrescribingOrgan(pq.organ);
          setPrescribingFilter(pq.filter);
          setPrescribingCompareIds(pq.compare);
          setPrescribingCompareMode(pq.compareMode);
          setPrescribingQueryActive(
            Boolean(pq.drug || pq.organ || pq.compareMode || pq.filter !== 'all')
          );
        } else {
          setPrescribingMedicationId(undefined);
          setPrescribingOrgan(undefined);
          setPrescribingFilter('all');
          setPrescribingCompareIds([]);
          setPrescribingCompareMode(false);
          setPrescribingQueryActive(false);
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
        setSexualHealthTarget(undefined);
        setSelectedPsychArticleId(undefined);
        setExperimentalTarget(undefined);
        setResearchTargetId(undefined);
        setMedCalcTargetSlug(undefined);
        setLabAtlasTargetSlug(undefined);
        setMedPsychTargetSlug(undefined);
        setMerakTarget(undefined);
        setPhenomenaTarget(undefined);
        setEvidenceHubModule(undefined);
        setEvidenceHubTargetId(undefined);
        setEvidenceQueryActive(false);
        setPrescribingMedicationId(undefined);
        setPrescribingOrgan(undefined);
        setPrescribingFilter('all');
        setPrescribingCompareIds([]);
        setPrescribingCompareMode(false);
        setPrescribingQueryActive(false);
        syncSeoMetadata(
          { portal: 'home', lang: 'tr' },
          undefined,
          undefined,
          window.location.search
        );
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
        setHasOpenedSearch(true);
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (section: NavSection, targetId?: string) => {
    if (
      typeof window !== 'undefined' &&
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
    pendingScrollTopRef.current = true;
    scrollToTopInstant();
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
    if (portal === 'sexual_health') {
      setSexualHealthTarget(targetId);
    }
    if (portal === 'neuropsychiatry') {
      setNeuropsychiatryTarget(targetId);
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
    if (portal === 'medcalc_hub') {
      setMedCalcTargetSlug(targetId);
    }
    if (portal === 'lab_atlas') {
      setLabAtlasTargetSlug(targetId);
    }
    if (portal === 'medpsych_nexus') {
      setMedPsychTargetSlug(targetId);
    }
    if (portal === 'adverse_effects') {
      setAdverseEffectsTargetSlug(targetId);
    }
    if (portal === 'merak') {
      setMerakTarget(targetId);
    }
    if (portal === 'phenomena') {
      setPhenomenaTarget(targetId);
    }
    if (portal === 'prescribing_assistant') {
      if (targetId) {
        setPrescribingMedicationId(targetId);
        setPrescribingQueryActive(true);
      } else if (!options?.preserveSearch) {
        setPrescribingMedicationId(undefined);
        setPrescribingOrgan(undefined);
        setPrescribingFilter('all');
        setPrescribingCompareIds([]);
        setPrescribingCompareMode(false);
        setPrescribingQueryActive(false);
      }
    }
    if (portal === 'evidence_hub' && !options?.preserveSearch) {
      if (targetId) {
        setEvidenceHubTargetId(targetId);
        setEvidenceQueryActive(true);
      } else {
        setEvidenceHubModule(undefined);
        setEvidenceHubTargetId(undefined);
        setEvidenceQueryActive(false);
      }
    }
    if (portal === 'evidence_constellation') {
      setConstellationNodeId(targetId || undefined);
    }
    try {
      localStorage.setItem('psychds_user_mode', portal);
    } catch {
      // ignore
    }
    pendingScrollTopRef.current = true;
    scrollToTopInstant();
  };

  const handleOpenClinicalTool = (toolId: string) => {
    setRequestedClinicalTool(`${toolId}:${Date.now()}`);
    handleNavigatePortal('professional', 'tables');
  };

  const handleOpenEvidenceHub = (module?: EvidenceHubModuleId, targetId?: string) => {
    setEvidenceHubModule(module || 'guidelines');
    setEvidenceHubTargetId(targetId);
    setEvidenceQueryActive(Boolean(module || targetId));
    handleNavigatePortal('evidence_hub', undefined, undefined, { preserveSearch: true });
  };

  const handleOpenConstellation = (nodeId?: string) => {
    setConstellationNodeId(nodeId || undefined);
    handleNavigatePortal('evidence_constellation', undefined, nodeId);
  };

  const handleOpenPrescribingAssistant = (medId?: string, organ?: PrescribingOrganTab) => {
    if (medId || organ) {
      if (medId) setPrescribingMedicationId(medId);
      if (organ) setPrescribingOrgan(organ);
      setPrescribingQueryActive(true);
      handleNavigatePortal('prescribing_assistant', undefined, undefined, { preserveSearch: true });
    } else {
      handleNavigatePortal('prescribing_assistant');
    }
  };

  const handleOpenPrescribingCompare = () => {
    setPrescribingCompareMode(true);
    setPrescribingQueryActive(true);
    handleNavigatePortal('prescribing_assistant', undefined, undefined, { preserveSearch: true });
  };

  const handleSearchWithQuery = (q: string) => {
    setSearchInitialQuery(q);
    setHasOpenedSearch(true);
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

  // Ensure every portal/section/route transition lands cleanly at top (0, 0) after commit & next frame
  useLayoutEffect(() => {
    if (!pendingScrollTopRef.current) return;
    pendingScrollTopRef.current = false;
    scrollToTopInstant();
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      const raf = window.requestAnimationFrame(() => scrollToTopInstant());
      return () => window.cancelAnimationFrame(raf);
    }
  }, [
    userMode,
    activeSection,
    selectedDisorderId,
    selectedScaleId,
    selectedMedicationId,
    selectedEmergencyId,
    selectedSpecialAreaId,
    patientTarget,
    sexualHealthTarget,
    neuropsychiatryTarget,
    selectedPsychArticleId,
    experimentalTarget,
    researchTargetId,
    medCalcTargetSlug,
    labAtlasTargetSlug,
    medPsychTargetSlug,
    merakTarget,
    phenomenaTarget,
    isNotFound
  ]);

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
    } else if (userMode === 'explore') {
      const routeState: RouteState = { portal: 'explore', lang };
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
    } else if (userMode === 'evidence_hub') {
      const routeState: RouteState = { portal: 'evidence_hub', lang };
      const evidenceSearch = evidenceQueryActive
        ? serializeEvidenceHubQuery({
            module: evidenceHubModule,
            id: evidenceHubTargetId
          })
        : '';
      updateRouteUrl(routeState, useReplace || evidenceQueryActive, evidenceSearch);
      syncSeoMetadata(routeState, undefined, undefined, evidenceSearch);
      addRecentlyViewed({
        id: 'evidence-hub-portal',
        title: lang === 'en' ? 'Evidence Hub' : 'Bilimsel Kanıt Merkezi',
        subtitle:
          lang === 'en'
            ? 'Guidelines, Compare, Trials, Regulatory & Summaries'
            : 'Kılavuzlar, Karşılaştırma, Araştırma & Düzenleyici Güncellemeler',
        category: 'portal',
        portal: 'evidence_hub'
      });
    } else if (userMode === 'evidence_constellation') {
      const routeState: RouteState = { portal: 'evidence_constellation', lang };
      const nodeQuery = constellationNodeId
        ? `?node=${encodeURIComponent(constellationNodeId)}`
        : '';
      updateRouteUrl(routeState, useReplace || Boolean(nodeQuery), nodeQuery);
      syncSeoMetadata(routeState, undefined, undefined, nodeQuery);
      addRecentlyViewed({
        id: 'evidence-constellation-portal',
        title: lang === 'en' ? 'Evidence Constellation' : 'Kanıt Ağı',
        subtitle:
          lang === 'en'
            ? 'Scientific Knowledge Network Across Psychiatry'
            : 'Bozukluk, İlaç, Nörobiyoloji ve Kılavuz Bilgi Ağı',
        category: 'portal',
        portal: 'evidence_constellation'
      });
    } else if (userMode === 'medications_hub') {
      const routeState: RouteState = { portal: 'medications_hub', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'medications-hub-portal',
        title:
          lang === 'en'
            ? 'Clinical Pharmacology & Pharmacovigilance'
            : 'Klinik Farmakoloji & Farmakovijilans',
        subtitle:
          lang === 'en'
            ? 'Psychopharmacology, Medication Safety & Prescribing Tools'
            : 'Psikofarmakoloji, Tedavi Güvenliği ve Klinik Karar Desteği',
        category: 'clinical',
        portal: 'medications_hub'
      });
    } else if (userMode === 'prescribing_assistant') {
      const routeState: RouteState = { portal: 'prescribing_assistant', lang };
      const prescribingSearch = prescribingQueryActive
        ? serializePrescribingQuery({
            drug: prescribingMedicationId,
            organ: prescribingOrgan,
            filter: prescribingFilter,
            compare: prescribingCompareIds,
            compareMode: prescribingCompareMode
          })
        : '';
      updateRouteUrl(routeState, useReplace || prescribingQueryActive, prescribingSearch);
      syncSeoMetadata(routeState, undefined, undefined, prescribingSearch);
      addRecentlyViewed({
        id: 'prescribing-assistant-portal',
        title: lang === 'en' ? 'Prescribing Assistant' : 'Reçeteleme Asistanı',
        subtitle:
          lang === 'en'
            ? 'Renal, Hepatic, Cardiac & Side-by-Side Comparison'
            : 'Böbrek, Karaciğer, Kalp & İlaç Karşılaştırma',
        category: 'clinical',
        portal: 'prescribing_assistant'
      });
    } else if (userMode === 'medcalc_hub') {
      const routeState: RouteState = { portal: 'medcalc_hub', targetId: medCalcTargetSlug, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: medCalcTargetSlug ? `medcalc-${medCalcTargetSlug}` : 'medcalc-hub-portal',
        title: lang === 'en' ? 'MedCalc Hub' : 'MedCalc Hub Hesaplayıcılar',
        subtitle:
          lang === 'en'
            ? 'Multidisciplinary Clinical Calculators'
            : 'Multidisipliner Klinik Hesaplayıcılar',
        category: 'clinical',
        portal: 'medcalc_hub',
        targetId: medCalcTargetSlug
      });
    } else if (userMode === 'lab_atlas') {
      const routeState: RouteState = { portal: 'lab_atlas', targetId: labAtlasTargetSlug, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: labAtlasTargetSlug ? `labatlas-${labAtlasTargetSlug}` : 'lab-atlas-portal',
        title: lang === 'en' ? 'LabAtlas' : 'LabAtlas Laboratuvar',
        subtitle:
          lang === 'en'
            ? 'Multidisciplinary Clinical Laboratory Atlas'
            : 'Multidisipliner Klinik Laboratuvar Atlası',
        category: 'clinical',
        portal: 'lab_atlas',
        targetId: labAtlasTargetSlug
      });
    } else if (userMode === 'medpsych_nexus') {
      const routeState: RouteState = { portal: 'medpsych_nexus', targetId: medPsychTargetSlug, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: medPsychTargetSlug ? `medpsych-${medPsychTargetSlug}` : 'medpsych-nexus-portal',
        title: 'MedPsych Nexus',
        subtitle:
          lang === 'en'
            ? 'Systemic Medicine & Psychiatry Reference'
            : 'Sistemik Tıp & Psikiyatri Rehberi',
        category: 'clinical',
        portal: 'medpsych_nexus',
        targetId: medPsychTargetSlug
      });
    } else if (userMode === 'adverse_effects') {
      const routeState: RouteState = {
        portal: 'adverse_effects',
        targetId: adverseEffectsTargetSlug,
        lang
      };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: adverseEffectsTargetSlug
          ? `adverse-effect-${adverseEffectsTargetSlug}`
          : 'adverse-effects-atlas-portal',
        title:
          lang === 'en'
            ? 'Psychiatric Side Effects Atlas'
            : 'İlaçların Psikiyatrik Yan Etkileri Atlası',
        subtitle:
          lang === 'en'
            ? 'Medication Psychiatric Safety Evidence Reviews'
            : 'İlaçlara Bağlı Psikiyatrik Güvenlik İncelemeleri',
        category: 'clinical',
        portal: 'adverse_effects',
        targetId: adverseEffectsTargetSlug
      });
    } else if (userMode === 'merak') {
      const isCandidateTarget = Boolean(merakTarget?.startsWith('candidate:'));
      const candidateSlug = isCandidateTarget ? merakTarget!.slice('candidate:'.length) : '';
      const candidateSearch = candidateSlug ? `?candidate=${encodeURIComponent(candidateSlug)}` : '';
      const routeState: RouteState = {
        portal: 'merak',
        targetId: isCandidateTarget ? undefined : merakTarget,
        lang
      };
      updateRouteUrl(routeState, useReplace, candidateSearch);
      syncSeoMetadata(routeState, undefined, undefined, candidateSearch);
      addRecentlyViewed({
        id: merakTarget ? `merak-${merakTarget}` : 'merak-portal',
        title: lang === 'en' ? 'Merak · The Curiosity Lab' : 'Merak · Bilim & Psikoloji Merakı',
        subtitle:
          lang === 'en'
            ? 'Psychopedia · Phenomena & Conceptual Curiosities'
            : 'Psychopedia · Fenomenler ve Kavram Keşif Alanı',
        category: 'portal',
        portal: 'merak',
        targetId: merakTarget
      });
    } else if (userMode === 'psychopedia') {
      const routeState: RouteState = { portal: 'psychopedia', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'psychopedia-portal',
        title: 'Psychopedia',
        subtitle:
          lang === 'en'
            ? 'The Encyclopedia of Mind & Psychopathology'
            : 'Psikiyatri ve İnsan Zihni Ansiklopedisi',
        category: 'portal',
        portal: 'psychopedia'
      });
    } else if (userMode === 'phenomena') {
      const routeState: RouteState = { portal: 'phenomena', targetId: phenomenaTarget, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: phenomenaTarget ? `phenomena-${phenomenaTarget}` : 'phenomena-portal',
        title: 'Phenomena · Psychopedia',
        subtitle: lang === 'en' ? 'Beyond the familiar mind.' : 'Alışılmış zihnin ötesinde.',
        category: 'portal',
        portal: 'phenomena',
        targetId: phenomenaTarget
      });
    } else if (userMode === 'experimental') {
      const routeState: RouteState = { portal: 'experimental', targetId: experimentalTarget, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'about') {
      const routeState: RouteState = { portal: 'about', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'journey') {
      const routeState: RouteState = { portal: 'journey', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'contact') {
      const routeState: RouteState = { portal: 'contact', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'legal') {
      const routeState: RouteState = { portal: 'legal', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'patient') {
      const activeAzQuery =
        typeof window !== 'undefined' &&
        (window.location.search.includes('term=') || window.location.search.includes('tab=')) &&
        (!patientTarget ||
          patientTarget === 'belirtiler' ||
          patientTarget === 'symptoms' ||
          patientTarget.startsWith('belirtiler/') ||
          patientTarget.startsWith('symptoms/'))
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
    } else if (userMode === 'sexual_health') {
      const routeState: RouteState = { portal: 'sexual_health', targetId: sexualHealthTarget, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: sexualHealthTarget ? `sexual-health-${sexualHealthTarget}` : 'sexual-health-portal',
        title: lang === 'en' ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji',
        subtitle:
          lang === 'en'
            ? 'Psychosexual Health & Clinical Sexual Medicine'
            : 'Psikoseksüel Sağlık ve Cinsel Tıp',
        category: 'portal',
        portal: 'sexual_health',
        targetId: sexualHealthTarget
      });
    } else if (userMode === 'neuropsychiatry') {
      const cleanTarget =
        neuropsychiatryTarget && neuropsychiatryTarget.startsWith('cat:')
          ? undefined
          : neuropsychiatryTarget;
      const routeState: RouteState = { portal: 'neuropsychiatry', targetId: cleanTarget, lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: cleanTarget ? `neuropsychiatry-${cleanTarget}` : 'neuropsychiatry-portal',
        title: lang === 'en' ? 'Neuropsychiatry' : 'Nöropsikiyatri',
        subtitle:
          lang === 'en'
            ? 'Clinical Sciences at the Intersection of Neurology & Psychiatry'
            : 'Nöroloji ve Psikiyatrinin Kesişiminde Klinik Bilimler',
        category: 'portal',
        portal: 'neuropsychiatry',
        targetId: cleanTarget
      });
    } else if (userMode === 'child_psychiatry') {
      const routeState: RouteState = { portal: 'child_psychiatry', lang };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'child-psychiatry-portal',
        title: lang === 'en' ? 'Child & Adolescent Psychiatry' : 'Çocuk & Ergen Psikiyatrisi',
        subtitle:
          lang === 'en'
            ? 'Parent Education & Developmental Clinical Directory'
            : 'Ebeveyn Eğitimi & Gelişimsel Klinik Rehber',
        category: 'portal',
        portal: 'child_psychiatry'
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
    sexualHealthTarget,
    selectedPsychArticleId,
    experimentalTarget,
    researchTargetId,
    medCalcTargetSlug,
    labAtlasTargetSlug,
    medPsychTargetSlug,
    adverseEffectsTargetSlug,
    merakTarget,
    phenomenaTarget,
    evidenceHubModule,
    evidenceHubTargetId,
    evidenceQueryActive,
    prescribingMedicationId,
    prescribingOrgan,
    prescribingFilter,
    prescribingCompareIds,
    prescribingCompareMode,
    prescribingQueryActive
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

  const READER_ELIGIBLE_CLINICAL_SECTIONS = new Set<NavSection>([
    'disorders',
    'treatments',
    'emergency',
    'special_areas',
    'references'
  ]);

  const isReaderEligible =
    !isNotFound &&
    (userMode === 'patient' ||
      userMode === 'adverse_effects' ||
      userMode === 'medpsych_nexus' ||
      userMode === 'lab_atlas' ||
      userMode === 'psychopedia' ||
      userMode === 'phenomena' ||
      userMode === 'merak' ||
      userMode === 'psychodynamic' ||
      userMode === 'sexual_health' ||
      userMode === 'neuropsychiatry' ||
      userMode === 'child_psychiatry' ||
      userMode === 'research' ||
      userMode === 'resources' ||
      userMode === 'about' ||
      userMode === 'legal' ||
      (userMode === 'professional' &&
        Boolean(activeSection) &&
        READER_ELIGIBLE_CLINICAL_SECTIONS.has(activeSection!)));

  const isReaderDarkPortal =
    !isNotFound &&
    (userMode === 'merak' || userMode === 'psychopedia' || userMode === 'phenomena');

  const readerRouteKey = `${lang}:${userMode}:${activeSection || ''}:${
    selectedDisorderId ||
    selectedMedicationId ||
    selectedEmergencyId ||
    selectedSpecialAreaId ||
    patientTarget ||
    sexualHealthTarget ||
    neuropsychiatryTarget ||
    selectedPsychArticleId ||
    researchTargetId ||
    labAtlasTargetSlug ||
    medPsychTargetSlug ||
    adverseEffectsTargetSlug ||
    merakTarget ||
    phenomenaTarget ||
    ''
  }`;

  return (
    <LanguageProvider lang={lang} setLanguage={handleSwitchLanguage}>
      <div
        className={`min-h-screen font-sans selection:bg-[#1B2A41] selection:text-white flex flex-col relative overflow-x-clip ${
          !isNotFound && userMode === 'merak'
            ? 'bg-[#120B18] text-[#F6F1EB]'
            : !isNotFound && userMode === 'psychopedia'
              ? 'bg-[#101C2D] text-[#F3F1EA]'
              : !isNotFound && userMode === 'phenomena'
                ? 'bg-[#10292C] text-[#D5E9E3]'
                : 'bg-[#F7F8F6] text-[#0F1C2E]'
        }`}
      >
        {!(!isNotFound && (userMode === 'merak' || userMode === 'psychopedia' || userMode === 'phenomena')) && (
          <div data-network-bg="true">
            <MedicalNetworkBackground />
          </div>
        )}

        {/* Unified Top Editorial Navigation */}
        <TopNavHeader
          userMode={userMode}
          activeSection={activeSection}
          onNavigatePortal={handleNavigatePortal}
          onOpenSearch={() => {
            setSearchInitialQuery('');
            setHasOpenedSearch(true);
            setIsSearchOpen(true);
          }}
          onOpenBookmarks={() => {
            setHasOpenedBookmarks(true);
            setIsBookmarksOpen(true);
          }}
          onOpenAbout={() => {
            setHasOpenedAbout(true);
            setIsAboutOpen(true);
          }}
        />

        {/* Main Content */}
        <main
          className={`flex-1 min-h-[100dvh] relative z-10 w-full ${
            !isNotFound && userMode === 'journey'
              ? 'pb-0 bg-[#050507]'
              : !isNotFound && userMode === 'evidence_hub'
                ? 'pb-0 bg-[#111318]'
                : !isNotFound && userMode === 'evidence_constellation'
                  ? 'pb-0 bg-[#080E1A]'
                  : !isNotFound && userMode === 'merak'
                    ? 'pb-0 bg-[#120B18]'
                    : !isNotFound && userMode === 'psychopedia'
                      ? 'pb-0 bg-[#101C2D]'
                      : !isNotFound && userMode === 'phenomena'
                        ? 'pb-0 bg-[#10292C]'
                        : 'pb-[calc(2rem+env(safe-area-inset-bottom,0px))]'
          }`}
        >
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
            <ReaderSurface
              enabled={isReaderEligible}
              isEn={lang === 'en'}
              isDarkPortal={isReaderDarkPortal}
              routeKey={readerRouteKey}
            >
              {userMode === 'home' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                  <HomePortalView
                    onNavigatePortal={handleNavigatePortal}
                    onOpenClinicalTool={handleOpenClinicalTool}
                    onSearchWithQuery={handleSearchWithQuery}
                  />
                </div>
              )}

              {userMode === 'explore' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                  <ErrorBoundary
                    resetKey={`explore-${lang}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#52677F]">
                            {lang === 'en' ? 'TRPSIKIYATRI · EXPLORE' : 'TRPSİKİYATRİ · KEŞFET'}
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en'
                              ? 'Loading Explore Dashboard...'
                              : 'Keşfet Panosu yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <ExploreDashboardView
                        onNavigatePortal={handleNavigatePortal}
                        onOpenClinicalTool={handleOpenClinicalTool}
                        onOpenSearch={() => {
                          setSearchInitialQuery('');
                          setHasOpenedSearch(true);
                          setIsSearchOpen(true);
                        }}
                        onSearchWithQuery={handleSearchWithQuery}
                        onOpenBookmarks={() => {
                          setHasOpenedBookmarks(true);
                          setIsBookmarksOpen(true);
                        }}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'resources' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                  <ErrorBoundary
                    resetKey={`resources-${lang}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense fallback={<div className="py-12 text-center text-sm text-[#4E616E]">{lang === 'en' ? 'Loading resources...' : 'Kaynaklar yükleniyor...'}</div>}>
                      <ResourcesPortalView
                        onNavigatePortal={handleNavigatePortal}
                        onSearchWithQuery={handleSearchWithQuery}
                      />
                    </Suspense>
                  </ErrorBoundary>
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
                        onOpenConstellation={handleOpenConstellation}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'evidence_hub' && (
                <ErrorBoundary
                  resetKey={`evidence-hub-${lang}`}
                  lang={lang}
                  compact
                  onReturnHome={() => handleNavigatePortal('home')}
                >
                  <Suspense
                    fallback={
                      <div className="w-full bg-[#0C0E12] text-[#F5F7FA] py-16 px-4">
                        <div className="max-w-[1280px] mx-auto bg-[#171C23] border border-[#303640] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#AABDD1]">
                            ACADEMIX HUB · EVIDENCE INTELLIGENCE
                          </div>
                          <p className="text-sm font-medium text-[#F5F7FA]">
                            {lang === 'en'
                              ? 'Loading Evidence Hub...'
                              : 'Bilimsel Kanıt Merkezi yükleniyor...'}
                          </p>
                        </div>
                      </div>
                    }
                  >
                    <EvidenceHubView
                      initialModule={evidenceHubModule}
                      initialTargetId={evidenceHubTargetId}
                      onSyncState={(nextState) => {
                        setEvidenceHubModule(nextState.module);
                        setEvidenceHubTargetId(nextState.id);
                        setEvidenceQueryActive(Boolean(nextState.module || nextState.id));
                      }}
                      onNavigatePortal={handleNavigatePortal}
                      onOpenPrescribingMedication={handleOpenPrescribingAssistant}
                      onOpenConstellation={handleOpenConstellation}
                    />
                  </Suspense>
                </ErrorBoundary>
              )}

              {userMode === 'evidence_constellation' && (
                <ErrorBoundary
                  resetKey={`evidence-constellation-${lang}`}
                  lang={lang}
                  compact
                  onReturnHome={() => handleNavigatePortal('home')}
                >
                  <Suspense
                    fallback={
                      <div className="w-full bg-[#080E1A] text-[#F8FAFC] py-16 px-4">
                        <div className="max-w-[1280px] mx-auto bg-[#0B1221] border border-[#1E293B] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#22D3EE]">
                            {lang === 'en'
                              ? 'ACADEMIX · SCIENTIFIC KNOWLEDGE CONSTELLATION'
                              : 'ACADEMIX · BİLİMSEL KANIT AĞI'}
                          </div>
                          <p className="text-sm font-medium text-[#F8FAFC]">
                            {lang === 'en'
                              ? 'Loading Evidence Constellation...'
                              : 'Kanıt Ağı yükleniyor...'}
                          </p>
                        </div>
                      </div>
                    }
                  >
                    <EvidenceConstellationView
                      initialNodeId={constellationNodeId}
                      onSyncNodeId={(nid) => setConstellationNodeId(nid)}
                      onNavigatePortal={handleNavigatePortal}
                    />
                  </Suspense>
                </ErrorBoundary>
              )}

              {userMode === 'medications_hub' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
                  <ErrorBoundary
                    resetKey={`pharmacology-hub-${lang}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#52677F]">
                            TRPSYCH LABS · CLINICAL PHARMACOLOGY
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en'
                              ? 'Loading Clinical Pharmacology & Pharmacovigilance...'
                              : 'Klinik Farmakoloji & Farmakovijilans yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <PharmacologyHubView
                        onNavigatePortal={handleNavigatePortal}
                        onOpenClinicalTool={handleOpenClinicalTool}
                        onOpenPrescribingCompare={handleOpenPrescribingCompare}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'prescribing_assistant' && (
                <div className="w-full bg-[#F4F5F7]">
                  <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
                    <ErrorBoundary
                      resetKey={`prescribing-${lang}`}
                      lang={lang}
                      compact
                      onReturnHome={() => handleNavigatePortal('home')}
                    >
                      <Suspense
                        fallback={
                          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                            <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#52677F]">
                              {lang === 'en' ? 'CLINICAL WORKSPACE' : 'KLİNİK ÇALIŞMA ALANI'}
                            </div>
                            <p className="text-sm font-medium text-[#0F1C2E]">
                              {lang === 'en'
                                ? 'Loading Prescribing Assistant...'
                                : 'Reçeteleme Asistanı yükleniyor...'}
                            </p>
                          </div>
                        }
                      >
                        <PrescribingAssistantView
                          initialMedicationId={prescribingMedicationId}
                          initialOrgan={prescribingOrgan}
                          initialFilter={prescribingFilter}
                          initialCompareIds={prescribingCompareIds}
                          initialCompareMode={prescribingCompareMode}
                          onSyncState={(nextState) => {
                            setPrescribingMedicationId(nextState.drug);
                            setPrescribingOrgan(nextState.organ);
                            setPrescribingFilter(nextState.filter);
                            setPrescribingCompareIds(nextState.compare);
                            setPrescribingCompareMode(nextState.compareMode);
                            setPrescribingQueryActive(true);
                          }}
                          onNavigatePortal={handleNavigatePortal}
                          onOpenClinicalTool={handleOpenClinicalTool}
                          onOpenEvidenceHub={handleOpenEvidenceHub}
                        />
                      </Suspense>
                    </ErrorBoundary>
                  </div>
                </div>
              )}

              {userMode === 'medcalc_hub' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
                  <ErrorBoundary
                    resetKey={`medcalc-${lang}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#52677F]">
                            TRPSYCH LABS · MEDCALC HUB
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en'
                              ? 'Loading MedCalc Hub...'
                              : 'MedCalc Hub yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <MedCalcHubView
                        initialTargetSlug={medCalcTargetSlug}
                        onSyncTarget={(slug) => setMedCalcTargetSlug(slug)}
                        onNavigatePortal={handleNavigatePortal}
                        onOpenClinicalTool={handleOpenClinicalTool}
                        onOpenPrescribingMedication={handleOpenPrescribingAssistant}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'lab_atlas' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
                  <ErrorBoundary
                    resetKey={`labatlas-${lang}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#52677F]">
                            TRPSYCH LABS · LABATLAS
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en' ? 'Loading LabAtlas...' : 'LabAtlas yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <LabAtlasView
                        initialTargetSlug={labAtlasTargetSlug}
                        onSyncTarget={(slug) => setLabAtlasTargetSlug(slug)}
                        onNavigatePortal={handleNavigatePortal}
                        onOpenClinicalTool={handleOpenClinicalTool}
                        onOpenPrescribingMedication={handleOpenPrescribingAssistant}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'medpsych_nexus' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
                  <ErrorBoundary
                    resetKey={`medpsych-${lang}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#52677F]">
                            TRPSYCH LABS · MEDPSYCH NEXUS
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en'
                              ? 'Loading MedPsych Nexus...'
                              : 'MedPsych Nexus yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <MedPsychNexusView
                        initialTargetSlug={medPsychTargetSlug}
                        onSyncTarget={(slug) => setMedPsychTargetSlug(slug)}
                        onNavigatePortal={handleNavigatePortal}
                        onOpenClinicalTool={handleOpenClinicalTool}
                        onOpenPrescribingMedication={handleOpenPrescribingAssistant}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'adverse_effects' && (
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
                  <ErrorBoundary
                    resetKey={`adverse-effects-${lang}`}
                    lang={lang}
                    compact
                    onReturnHome={() => handleNavigatePortal('home')}
                  >
                    <Suspense
                      fallback={
                        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                          <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#52677F]">
                            TRPSYCH LABS · ADVERSE EFFECTS ATLAS
                          </div>
                          <p className="text-sm font-medium text-[#0F1C2E]">
                            {lang === 'en'
                              ? 'Loading Psychiatric Side Effects Atlas...'
                              : 'Psikiyatrik Yan Etkiler Atlası yükleniyor...'}
                          </p>
                        </div>
                      }
                    >
                      <AdverseEffectsAtlasView
                        initialTargetSlug={adverseEffectsTargetSlug}
                        onSyncTarget={(slug) => setAdverseEffectsTargetSlug(slug)}
                        onNavigatePortal={handleNavigatePortal}
                        onOpenPrescribingMedication={handleOpenPrescribingAssistant}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </div>
              )}

              {userMode === 'merak' && (
                <div className="w-full min-h-full bg-[#120B18] text-[#F6F1EB] overflow-x-hidden pb-[env(safe-area-inset-bottom,0px)]">
                  <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-10">
                    <ErrorBoundary
                      resetKey={`merak-${lang}-${merakTarget || ''}`}
                      lang={lang}
                      compact
                      onReturnHome={() => handleNavigatePortal('home')}
                    >
                      <Suspense
                        fallback={
                          <div className="bg-[#120B18] border border-[#3B264D] rounded-2xl p-8 text-center space-y-2">
                            <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#D4AF63]">
                              TRPSYCH LABS · MERAK
                            </div>
                            <p className="text-sm font-medium text-[#F6F1EB]">
                              {lang === 'en'
                                ? 'Loading Curiosity Lab...'
                                : 'Merak yükleniyor...'}
                            </p>
                          </div>
                        }
                      >
                        <MerakPortalView
                          initialTarget={merakTarget}
                          onSyncTarget={(target) => setMerakTarget(target)}
                          onNavigatePortal={handleNavigatePortal}
                        />
                      </Suspense>
                    </ErrorBoundary>
                  </div>
                </div>
              )}

              {userMode === 'psychopedia' && (
                <div className="w-full min-h-full bg-[#101C2D] text-[#F3F1EA] overflow-x-hidden pb-[env(safe-area-inset-bottom,0px)]">
                  <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 sm:pb-12">
                    <ErrorBoundary
                      resetKey={`psychopedia-${lang}`}
                      lang={lang}
                      compact
                      onReturnHome={() => handleNavigatePortal('home')}
                    >
                      <Suspense
                        fallback={
                          <div className="bg-[#101C2D] border border-[#34465C] rounded-2xl p-8 text-center space-y-2">
                            <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#A9BBD1]">
                              TRPSYCH LABS · KNOWLEDGE SERIES
                            </div>
                            <p className="text-sm font-medium text-[#F3F1EA]">
                              {lang === 'en'
                                ? 'Loading Psychopedia...'
                                : 'Psychopedia yükleniyor...'}
                            </p>
                          </div>
                        }
                      >
                        <PsychopediaPortalView onNavigatePortal={handleNavigatePortal} />
                      </Suspense>
                    </ErrorBoundary>
                  </div>
                </div>
              )}

              {userMode === 'phenomena' && (
                <div className="w-full min-h-full bg-[#10292C] text-[#D5E9E3] overflow-x-hidden pb-[env(safe-area-inset-bottom,0px)]">
                  <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 sm:pb-12">
                    <ErrorBoundary
                      resetKey={`phenomena-${lang}-${phenomenaTarget || ''}`}
                      lang={lang}
                      compact
                      onReturnHome={() => handleNavigatePortal('home')}
                    >
                      <Suspense
                        fallback={
                          <div className="bg-[#183B3D] border border-[#305354] rounded-2xl p-8 text-center space-y-2">
                            <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#A3C9C1]">
                              PSYCHOPEDIA / PHENOMENA
                            </div>
                            <p className="text-sm font-medium text-[#D5E9E3]">
                              {lang === 'en'
                                ? 'Loading Phenomena index...'
                                : 'Phenomena dizini yükleniyor...'}
                            </p>
                          </div>
                        }
                      >
                        <PhenomenaView
                          initialTarget={phenomenaTarget}
                          onSyncTarget={(target) => setPhenomenaTarget(target)}
                          onNavigatePortal={handleNavigatePortal}
                        />
                      </Suspense>
                    </ErrorBoundary>
                  </div>
                </div>
              )}

              {userMode === 'experimental' && (
                <div className="w-full bg-[#0C0E12] text-[#F5F7FA] border-b border-[#303640]">
                  <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
                    <ErrorBoundary
                      resetKey={`exp-${lang}-${experimentalTarget || ''}`}
                      lang={lang}
                      compact
                      onReturnHome={() => handleNavigatePortal('home')}
                    >
                      <Suspense
                        fallback={
                          <div className="bg-[#171C23] border border-[#303640] rounded-2xl p-8 text-center space-y-2">
                            <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#AABDD1]">
                              {lang === 'en' ? 'ACADEMIX HUB · 3D LABORATORY' : 'ACADEMIX HUB · 3D LABORATUVAR'}
                            </div>
                            <p className="text-sm font-medium text-[#F4F4F5]">
                              {lang === 'en'
                                ? 'Loading Academic Hub & 3D Laboratory...'
                                : 'Akademik Merkez ve 3D Laboratuvar yükleniyor...'}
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
                </div>
              )}

          {userMode === 'about' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary resetKey={`about-${lang}`} lang={lang} compact onReturnHome={() => handleNavigatePortal('home')}>
                <Suspense fallback={<div className="py-12 text-center text-sm text-[#4E616E]">{lang === 'en' ? 'Loading...' : 'Yükleniyor...'}</div>}>
                  <AboutStudioView
                    onNavigatePortal={handleNavigatePortal}
                    onNavigateHome={() => handleNavigatePortal('home')}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'journey' && (
            <div className="w-full bg-[#050507] text-[#F4F4F5]">
              <ErrorBoundary
                resetKey={`journey-${lang}`}
                lang={lang}
                compact
                onReturnHome={() => handleNavigatePortal('home')}
              >
                <Suspense
                  fallback={
                    <div className="min-h-[75vh] bg-[#000000] flex items-center justify-center px-4 text-center">
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9AB4CE]">
                          TRPSYCH LABS · {lang === 'en' ? 'OUR JOURNEY' : 'HİKÂYEMİZ'}
                        </div>
                        <p className="text-sm font-medium text-[#F4F4F5]">
                          {lang === 'en'
                            ? 'Loading origin chronicle...'
                            : 'Gelişim kronolojisi yükleniyor...'}
                        </p>
                      </div>
                    </div>
                  }
                >
                  <JourneyView
                    onNavigatePortal={handleNavigatePortal}
                    onNavigateHome={() => handleNavigatePortal('home')}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'contact' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary resetKey={`contact-${lang}`} lang={lang} compact onReturnHome={() => handleNavigatePortal('home')}>
                <Suspense fallback={<div className="py-12 text-center text-sm text-[#4E616E]">{lang === 'en' ? 'Loading...' : 'Yükleniyor...'}</div>}>
                  <ContactView
                    onNavigatePortal={handleNavigatePortal}
                    onNavigateHome={() => handleNavigatePortal('home')}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'legal' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary resetKey={`legal-${lang}`} lang={lang} compact onReturnHome={() => handleNavigatePortal('home')}>
                <Suspense fallback={<div className="py-12 text-center text-sm text-[#4E616E]">{lang === 'en' ? 'Loading...' : 'Yükleniyor...'}</div>}>
                  <LegalTermsView
                    onNavigatePortal={handleNavigatePortal}
                    onNavigateHome={() => handleNavigatePortal('home')}
                  />
                </Suspense>
              </ErrorBoundary>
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
                    onSyncTarget={(target) => setPatientTarget(target)}
                    onSwitchToProfessional={() => handleNavigatePortal('professional', undefined)}
                    onOpenClinicalDisorder={(id) => handleNavigatePortal('professional', 'disorders', id)}
                    onOpenExperimentalLab={(scene) => handleNavigatePortal('experimental', undefined, scene)}
                    onOpenPsychodynamic={() => handleNavigatePortal('psychodynamic')}
                    onNavigateHome={() => handleNavigatePortal('home')}
                    onNavigatePortal={handleNavigatePortal}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'sexual_health' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary
                resetKey={`sexual-health-${lang}-${sexualHealthTarget || ''}`}
                lang={lang}
                compact
                onReturnHome={() => handleNavigatePortal('home')}
              >
                <Suspense
                  fallback={
                    <div className="bg-white border border-[#E2D9DF] rounded-2xl p-8 text-center space-y-2">
                      <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#80677E]">
                        {lang === 'en' ? 'SEXUALITY & PSYCHOLOGY' : 'CİNSELLİK & PSİKOLOJİ'}
                      </div>
                      <p className="text-sm font-medium text-[#292333]">
                        {lang === 'en'
                          ? 'Loading Sexuality & Psychology Center...'
                          : 'Cinsellik & Psikoloji Merkezi yükleniyor...'}
                      </p>
                    </div>
                  }
                >
                  <SexualHealthView
                    initialTarget={sexualHealthTarget}
                    onSyncTarget={(target) => setSexualHealthTarget(target)}
                    onNavigatePortal={handleNavigatePortal}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'neuropsychiatry' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary
                resetKey={`neuropsychiatry-${lang}-${neuropsychiatryTarget || ''}`}
                lang={lang}
                compact
                onReturnHome={() => handleNavigatePortal('home')}
              >
                <Suspense
                  fallback={
                    <div className="bg-[#F8F9FB] border border-[#E8EDF4] rounded-2xl p-8 text-center space-y-2">
                      <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#637895]">
                        {lang === 'en' ? 'NEUROPSYCHIATRY HUB' : 'NÖROPSİKİYATRİ MERKEZİ'}
                      </div>
                      <p className="text-sm font-medium text-[#34465F]">
                        {lang === 'en'
                          ? 'Loading Clinical Neuropsychiatry Dossiers...'
                          : 'Klinik Nöropsikiyatri Başlıkları Yükleniyor...'}
                      </p>
                    </div>
                  }
                >
                  <NeuropsychiatryView
                    initialTarget={neuropsychiatryTarget}
                    onSyncTarget={(target) => setNeuropsychiatryTarget(target)}
                    onNavigatePortal={handleNavigatePortal}
                    onOpenConstellation={handleOpenConstellation}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'child_psychiatry' && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
              <ErrorBoundary
                resetKey={`child-psychiatry-${lang}`}
                lang={lang}
                compact
                onReturnHome={() => handleNavigatePortal('home')}
              >
                <Suspense
                  fallback={
                    <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                      <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#566A77]">
                        {lang === 'en' ? 'CHILD & ADOLESCENT PSYCHIATRY' : 'ÇOCUK VE ERGEN PSİKİYATRİSİ'}
                      </div>
                      <p className="text-sm font-medium text-[#0F1C2E]">
                        {lang === 'en'
                          ? 'Loading Child & Adolescent Psychiatry Center...'
                          : 'Çocuk ve Ergen Psikiyatrisi Merkezi yükleniyor...'}
                      </p>
                    </div>
                  }
                >
                  <ChildPsychiatryView
                    onNavigatePortal={handleNavigatePortal}
                    onOpenClinicalDisorder={(id) => handleNavigatePortal('professional', 'disorders', id)}
                    onOpenPatientGuide={(key) => handleNavigatePortal('patient', undefined, key)}
                    onOpenSpecialAreaChild={() => handleNavigatePortal('professional', 'special_areas', 'child-adolescent')}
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
              <ErrorBoundary resetKey={`clinical-hub-${lang}`} lang={lang} compact onReturnHome={() => handleNavigatePortal('home')}>
                <Suspense fallback={<div className="py-12 text-center text-sm text-[#4E616E]">{lang === 'en' ? 'Loading Clinical Hub...' : 'Klinik Portal yükleniyor...'}</div>}>
                  <ClinicalHubView
                    onNavigatePortal={handleNavigatePortal}
                    onOpenClinicalTool={handleOpenClinicalTool}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}

          {userMode === 'professional' && activeSection && (
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 space-y-5">
              {/* Editorial Breadcrumb + Compact Module Header */}
              <div data-reader-peripheral="true" className="space-y-3">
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

                <div className="pt-0.5 pb-1 border-b border-[#D5DEE7]/70">
                  {(
                    (activeSection === 'disorders' && Boolean(selectedDisorderId)) ||
                    (activeSection === 'treatments' && Boolean(selectedMedicationId)) ||
                    (activeSection === 'scales' && Boolean(selectedScaleId)) ||
                    (activeSection === 'emergency' && Boolean(selectedEmergencyId)) ||
                    (activeSection === 'special_areas' && Boolean(selectedSpecialAreaId))
                  ) ? (
                    <p className="font-serif font-semibold text-2xl sm:text-[28px] leading-tight text-[#0F1C2E] tracking-tight">
                      {sectionMeta[activeSection].title}
                    </p>
                  ) : (
                    <h1 className="font-serif font-semibold text-2xl sm:text-[28px] leading-tight text-[#0F1C2E] tracking-tight">
                      {sectionMeta[activeSection].title}
                    </h1>
                  )}
                  <p className="text-xs sm:text-sm text-[#4E616E] mt-1">
                    {sectionMeta[activeSection].subtitle}
                  </p>
                </div>

                {/* Single-row horizontal switcher across clinical modules (wraps cleanly on desktop) */}
                <div className="bg-white border border-[#D5DEE7] rounded-xl p-1 flex items-center gap-1 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none">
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
                    <ClinicalTablesView
                      requestedTool={requestedClinicalTool}
                      onNavigatePortal={handleNavigatePortal}
                      onOpenEvidenceHub={handleOpenEvidenceHub}
                    />
                  )}
                  {activeSection === 'assessment' && <AssessmentMSEView />}
                  {activeSection === 'scales' && <ScalesView selectedScaleId={selectedScaleId} />}
                  {activeSection === 'disorders' && (
                    <DisordersView
                      selectedDisorderId={selectedDisorderId}
                      onOpenConstellation={handleOpenConstellation}
                      onNavigatePortal={handleNavigatePortal}
                    />
                  )}
                  {activeSection === 'treatments' && (
                    <TreatmentsView
                      selectedMedicationId={selectedMedicationId}
                      onOpenConstellation={handleOpenConstellation}
                      onNavigatePortal={handleNavigatePortal}
                    />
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
                      onOpenChildPsychiatryCenter={() => handleNavigatePortal('child_psychiatry')}
                    />
                  )}
                  {activeSection === 'references' && (
                    <AcademicReferencesView
                      onNavigatePortal={handleNavigatePortal}
                      onOpenConstellation={handleOpenConstellation}
                    />
                  )}
                </Suspense>
              </ErrorBoundary>
            </div>
          )}
            </ReaderSurface>
          )}
        </main>

        {/* Institutional Pure Black TRPsych Labs Footer */}
        <footer
          className={`relative z-10 bg-black border-t border-white/15 text-[#AAB7C4] ${
            !isNotFound && (userMode === 'psychopedia' || userMode === 'phenomena' || userMode === 'journey' || userMode === 'evidence_hub' || userMode === 'evidence_constellation' || userMode === 'merak') ? 'mt-0' : 'mt-14'
          }`}
        >
          <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-8">
            {/* Brand Header */}
            <div className="border-b border-white/15 pb-7">
              <a
                href={getRoutePath('home', undefined, undefined, lang)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigatePortal('home');
                }}
                className="inline-flex items-center hover:opacity-90 transition-opacity"
              >
                <img
                  src="/assets/aistudio/16FE1B8A-1D3C-4E8C-94F1-E2B8C0A100A4_84b5423c.png"
                  alt="TRPsych Labs"
                  width={2172}
                  height={724}
                  loading="lazy"
                  decoding="async"
                  className="h-9 sm:h-11 w-auto object-contain select-none"
                />
              </a>
            </div>

            {/* Two-Column Directory */}
            <div className="grid grid-cols-2 gap-8 sm:gap-16 border-b border-white/15 pb-8">
              <div className="space-y-3.5">
                <h2 className="text-sm font-semibold text-[#F4F4F5] tracking-tight">
                  Platform
                </h2>
                <ul className="space-y-1 text-sm text-[#AAB7C4]">
                  <li>
                    <a
                      href={getRoutePath('explore', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('explore');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.footer.explore}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('patient', undefined, lang === 'en' ? 'conditions' : 'hastaliklar', lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('patient', undefined, lang === 'en' ? 'conditions' : 'hastaliklar');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.footer.everyone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('professional', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('professional', undefined);
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.footer.clinical}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('medications_hub', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('medications_hub');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.nav.pharmacology}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('patient', undefined, lang === 'en' ? 'symptoms' : 'belirtiler', lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('patient', undefined, lang === 'en' ? 'symptoms' : 'belirtiler');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'Psychiatry A–Z' : 'Psikiyatri A–Z'}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('sexual_health', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('sexual_health');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.footer.sexualHealth}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('neuropsychiatry', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('neuropsychiatry');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.footer.neuropsychiatry}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('child_psychiatry', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('child_psychiatry');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.footer.childPsychiatry}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('experimental', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('experimental');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      Experimental Lab
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('merak', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('merak');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'Merak · The Curiosity Lab' : 'Merak · Kavram Keşfi'}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <h2 className="text-sm font-semibold text-[#F4F4F5] tracking-tight">
                  {lang === 'en' ? 'Scientific Transparency' : 'Bilimsel Şeffaflık'}
                </h2>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {lang === 'en'
                    ? 'Dr. Mehmet Doğuş Sönmez — Founder and Scientific Editor'
                    : 'Dr. Mehmet Doğuş Sönmez — Kurucu ve Bilimsel Editör'}
                </p>
                <ul className="space-y-1 text-sm text-[#AAB7C4]">
                  <li>
                    <a
                      href={getRoutePath('about', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('about');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'About' : 'Hakkımızda'}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('evidence_hub', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('evidence_hub');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'Academix Hub (Evidence Hub)' : 'Academix Hub (Bilimsel Kanıt Merkezi)'}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('evidence_constellation', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('evidence_constellation');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'Evidence Constellation' : 'Kanıt Ağı'}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('resources', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('resources');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'Academic guideline & textbook library' : 'Akademik kılavuz ve ders kitabı kütüphanesi'}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('research', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('research', undefined, 'methodology');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'Editorial methodology & evidence classification' : 'Editoryal metodoloji ve kanıt sınıflandırması'}
                    </a>
                  </li>
                  <li>
                    <a
                      href={getRoutePath('legal', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('legal');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {lang === 'en' ? 'Terms and Privacy' : 'Kullanım Koşulları ve Gizlilik'}
                    </a>
                  </li>
                  <li className="space-y-0.5">
                    <a
                      href={getRoutePath('contact', undefined, undefined, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        handleNavigatePortal('contact');
                      }}
                      className="inline-flex items-center min-h-[26px] hover:text-[#F4F4F5] transition-colors"
                    >
                      {ui.footer.contact}
                    </a>
                    <div>
                      <a
                        href="mailto:dogussonmez@trpsikiyatri.com"
                        className="inline-flex items-center min-h-[26px] text-xs text-[#9AB4CE] hover:text-[#F4F4F5] transition-colors break-all"
                      >
                        dogussonmez@trpsikiyatri.com
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Standalone Editorial About Block */}
            <div className="border-b border-white/15 pb-8">
              <a
                href={getRoutePath('about', undefined, undefined, lang)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  handleNavigatePortal('about');
                }}
                className="group block w-full rounded-2xl bg-[#0B0F17] hover:bg-[#111824] border border-white/15 hover:border-[#9AB4CE]/45 p-5 sm:p-6 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#9AB4CE]">
                      {lang === 'en' ? 'ABOUT TRPSYCH LABS' : 'TRPSYCH LABS · HAKKINDA'}
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#F4F4F5] tracking-tight leading-snug">
                      {lang === 'en'
                        ? 'About TRPsych Labs — Independent Scientific Psychiatry Studio'
                        : 'TRPsych Labs Hakkında — Bağımsız Bilimsel Psikiyatri Stüdyosu'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#AAB7C4] leading-relaxed max-w-2xl">
                      {lang === 'en'
                        ? 'Physician-led mission, editorial independence, clinical review methodology, and our scientific domain ecosystem.'
                        : 'Hekim öncülüğünde misyonumuz, editoryal bağımsızlığımız, klinik doğrulama ilkelerimiz ve bilimsel yayın ekosistemimiz.'}
                    </p>
                  </div>

                  <span className="inline-flex items-center justify-center gap-2 shrink-0 self-start sm:self-center px-4 py-2.5 rounded-xl bg-[#101820] group-hover:bg-[#F4F4F5] border border-white/20 group-hover:border-[#F4F4F5] text-xs font-semibold text-[#F4F4F5] group-hover:text-[#0B0F17] transition-colors whitespace-nowrap">
                    <span>{lang === 'en' ? 'About' : 'Hakkında'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </div>

            {/* Bottom Signature Bar */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-[#AAB7C4]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="font-medium text-[#CBD5E1]">
                  TRPsikiyatri · psikiyatri.io
                </p>

                <nav
                  aria-label={lang === 'en' ? 'Official Channels' : 'Resmî Kanallar'}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs"
                >
                  {OFFICIAL_SOCIAL_PROFILES.filter((p) => p.verificationStatus === 'verified_brand').map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[28px] text-[#AAB7C4] hover:text-[#F4F4F5] transition-colors"
                    >
                      <SocialPlatformIcon id={profile.id} className="w-3.5 h-3.5 shrink-0" />
                      <span>{profile.name}</span>
                    </a>
                  ))}
                  <a
                    href={`${getRoutePath('contact', undefined, undefined, lang)}#open-network`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      handleNavigatePortal('contact');
                    }}
                    className="inline-flex items-center min-h-[28px] text-[#9AB4CE] hover:text-[#F4F4F5] transition-colors"
                  >
                    {lang === 'en' ? 'All channels →' : 'Tüm kanallar →'}
                  </a>
                </nav>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                <a
                  href="mailto:dogussonmez@trpsikiyatri.com"
                  className="inline-flex items-center min-h-[26px] text-[#9AB4CE] hover:text-[#F4F4F5] transition-colors"
                >
                  dogussonmez@trpsikiyatri.com
                </a>
                <a
                  href={getRoutePath('home', undefined, undefined, lang === 'tr' ? 'en' : 'tr')}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    handleSwitchLanguage(lang === 'tr' ? 'en' : 'tr');
                  }}
                  className="inline-flex items-center min-h-[28px] px-2.5 py-1 bg-[#101820] hover:bg-[#182331] border border-[#293341] text-[#F4F4F5] font-medium transition-colors cursor-pointer rounded-md"
                >
                  {lang === 'tr' ? 'English (/en)' : 'Türkçe (/)'}
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* Global Modals & Drawers */}
        {hasOpenedSearch && (
          <ErrorBoundary
            compact
            lang={lang}
            resetKey={`quick-search-${lang}`}
            onReturnHome={() => setIsSearchOpen(false)}
          >
            <Suspense
              fallback={
                isSearchOpen ? (
                  <div
                    className="fixed inset-0 z-50 flex items-start justify-center pt-[8vh] sm:pt-[12vh] px-4 bg-[#0F1C2E]/60 backdrop-blur-sm"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="w-full max-w-2xl bg-white border border-[#D5DEE7] rounded-2xl shadow-2xl px-5 py-6 text-center space-y-1.5">
                      <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#566A77]">
                        TRPSİKİYATRİ · SPOTLIGHT
                      </div>
                      <p className="text-sm font-medium text-[#0F1C2E]">
                        {lang === 'en' ? 'Loading Spotlight Search...' : 'Hızlı Arama (Spotlight) yükleniyor...'}
                      </p>
                    </div>
                  </div>
                ) : null
              }
            >
              <QuickSearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
                onNavigate={handleNavigate}
                onSwitchPortal={(portal, section, targetId, preserveSearch) =>
                  handleNavigatePortal(portal, section, targetId, { preserveSearch })
                }
                onOpenClinicalTool={handleOpenClinicalTool}
                initialQuery={searchInitialQuery}
              />
            </Suspense>
          </ErrorBoundary>
        )}

        {hasOpenedBookmarks && (
          <ErrorBoundary compact lang={lang} resetKey={`bookmarks-${lang}`} onReturnHome={() => setIsBookmarksOpen(false)}>
            <Suspense fallback={null}>
              <BookmarksDrawer
                isOpen={isBookmarksOpen}
                onClose={() => setIsBookmarksOpen(false)}
                onNavigate={handleNavigate}
                onNavigatePortal={handleNavigatePortal}
              />
            </Suspense>
          </ErrorBoundary>
        )}

        {hasOpenedAbout && (
          <ErrorBoundary compact lang={lang} resetKey={`about-modal-${lang}`} onReturnHome={() => setIsAboutOpen(false)}>
            <Suspense fallback={null}>
              <AboutModal
                isOpen={isAboutOpen}
                onClose={() => setIsAboutOpen(false)}
              />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
    </LanguageProvider>
  );
}
