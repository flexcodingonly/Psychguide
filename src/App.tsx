import React, { useState, useEffect } from 'react';
import { TopNavHeader } from './components/TopNavHeader';
import { HomePortalView } from './components/HomePortalView';
import { ResourcesPortalView } from './components/ResourcesPortalView';
import { ClinicalHubView } from './components/ClinicalHubView';
import { QuickSearchModal } from './components/QuickSearchModal';
import { AboutModal } from './components/AboutModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { PatientGuideView } from './components/PatientGuideView';
import { PsychodynamicsView } from './components/PsychodynamicsView';
import { ClinicalTablesView } from './components/ClinicalTablesView';
import { AssessmentMSEView } from './components/AssessmentMSEView';
import { ScalesView } from './components/ScalesView';
import { DisordersView } from './components/DisordersView';
import { TreatmentsView } from './components/TreatmentsView';
import { EmergencyPsychiatryView } from './components/EmergencyPsychiatryView';
import { SpecialAreasView } from './components/SpecialAreasView';
import { AcademicReferencesView } from './components/AcademicReferencesView';
import { ExperimentalLabView } from './components/ExperimentalLabView';
import { AboutStudioView } from './components/AboutStudioView';
import { ContactView } from './components/ContactView';
import { NavSection, UserPortalMode } from './types';
import {
  parseRouteFromUrl,
  updateRouteUrl,
  syncSeoMetadata,
  RouteState
} from './utils/navigation';
import { addRecentlyViewed } from './utils/userPreferences';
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

  // Optional direct tool focus (e.g., jumping straight to QTc, CrCl, or CYP Interactions)
  const [requestedClinicalTool, setRequestedClinicalTool] = useState<string | undefined>(undefined);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);

  // Listen to browser forward/backward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const route = parseRouteFromUrl();
      if (route) {
        setUserMode(route.portal);
        setActiveSection(route.portal === 'professional' ? route.section : undefined);
        if (route.section === 'disorders') setSelectedDisorderId(route.targetId);
        if (route.section === 'scales') setSelectedScaleId(route.targetId);
        if (route.section === 'treatments') setSelectedMedicationId(route.targetId);
        if (route.portal === 'patient') setPatientTarget(route.targetId);
        if (route.portal === 'psychodynamic') {
          setSelectedPsychArticleId(route.targetId ? parseInt(route.targetId, 10) : undefined);
        }
        if (route.portal === 'experimental') {
          setExperimentalTarget(route.targetId);
        }
        syncSeoMetadata(route);
      } else {
        setUserMode('home');
        setActiveSection(undefined);
        setPatientTarget(undefined);
        setSelectedPsychArticleId(undefined);
        setExperimentalTarget(undefined);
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
    setUserMode('professional');
    setActiveSection(section);
    if (section === 'disorders') setSelectedDisorderId(targetId);
    if (section === 'scales') setSelectedScaleId(targetId);
    if (section === 'treatments') setSelectedMedicationId(targetId);
    try {
      localStorage.setItem('psychds_user_mode', 'professional');
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePortal = (portal: UserPortalMode, section?: NavSection, targetId?: string) => {
    setUserMode(portal);
    if (portal === 'professional') {
      setActiveSection(section);
      if (section === 'disorders') setSelectedDisorderId(targetId);
      if (section === 'scales') setSelectedScaleId(targetId);
      if (section === 'treatments') setSelectedMedicationId(targetId);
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

  const sectionMeta: Record<NavSection, { short: string; title: string; subtitle: string; icon: React.ReactNode }> = {
    tables: {
      short: 'Araçlar & Hesaplayıcılar',
      title: 'Klinik Araçlar ve Hesaplayıcılar',
      subtitle: 'QTc, CrCl, Lityum dozu, CYP450 matrisi, CPZ eşdeğerliği ve ilaç etkileşim radarı.',
      icon: <Calculator className="w-3.5 h-3.5" />
    },
    assessment: {
      short: 'Değerlendirme & MSE',
      title: 'Psikiyatrik Değerlendirme ve MSE',
      subtitle: 'Ruhsal durum muayenesi atlası, epikriz oluşturucu ve organik tıbbi tarama.',
      icon: <ClipboardCheck className="w-3.5 h-3.5" />
    },
    scales: {
      short: 'Klinik Ölçekler',
      title: 'Klinik Ölçekler ve Skorlama',
      subtitle: 'Valide edilmiş tanı/takip ölçekleri, kesme puanları ve klinik yorumlama.',
      icon: <Activity className="w-3.5 h-3.5" />
    },
    disorders: {
      short: 'Tanılar',
      title: 'Ruhsal Bozukluklar (DSM-5-TR / ICD-11)',
      subtitle: 'Tanı ölçütleri, ayırıcı tanı ve birinci basamak klinik yaklaşımlar.',
      icon: <BookOpen className="w-3.5 h-3.5" />
    },
    treatments: {
      short: 'Tedaviler & İlaçlar',
      title: 'Tedaviler ve İlaç Monografları',
      subtitle: 'Psikotrop ilaç profilleri, dozaj, psikoterapiler, EKT/rTMS ve yan etki yönetimi.',
      icon: <Pill className="w-3.5 h-3.5" />
    },
    emergency: {
      short: 'Acil Psikiyatri',
      title: 'Acil Psikiyatri Protokolleri',
      subtitle: 'Akut ajitasyon, katatoni, deliryum, intihar riski, NMS ve serotonin sendromu.',
      icon: <Flame className="w-3.5 h-3.5" />
    },
    special_areas: {
      short: 'Özel Alanlar',
      title: 'Özel Popülasyonlar ve CLP',
      subtitle: 'Gebelik-emzirme, geriatri, çocuk-ergen, bağımlılık, uyku ve adli psikiyatri.',
      icon: <Layers className="w-3.5 h-3.5" />
    },
    references: {
      short: 'Kılavuzlar',
      title: 'Uluslararası Kılavuzlar ve Literatür',
      subtitle: 'APA, NICE, CANMAT, Maudsley ve TPD kılavuz konsensüs haritası.',
      icon: <Compass className="w-3.5 h-3.5" />
    }
  };

  // Synchronize URL, SEO metadata, and recently viewed history
  useEffect(() => {
    const useReplace = isFirstSyncRef.current;
    isFirstSyncRef.current = false;

    if (userMode === 'home') {
      const routeState: RouteState = { portal: 'home' };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'resources') {
      const routeState: RouteState = { portal: 'resources' };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'experimental') {
      const routeState: RouteState = { portal: 'experimental', targetId: experimentalTarget };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'about') {
      const routeState: RouteState = { portal: 'about' };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'contact') {
      const routeState: RouteState = { portal: 'contact' };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
    } else if (userMode === 'patient') {
      const routeState: RouteState = { portal: 'patient', targetId: patientTarget };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'patient-portal',
        title: 'Herkes İçin Psikiyatri',
        subtitle: 'Hastalıklar, Terapiler, İlaçlar SSS & Mitler',
        category: 'portal',
        portal: 'patient'
      });
    } else if (userMode === 'psychodynamic') {
      const routeState: RouteState = {
        portal: 'psychodynamic',
        targetId: selectedPsychArticleId ? String(selectedPsychArticleId) : undefined
      };
      updateRouteUrl(routeState, useReplace);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'psychodynamic-portal',
        title: 'Psikodinamik İçgörüler',
        subtitle: 'Bilinçdışı Dinamikler & Ego Savunmaları',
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
          : undefined;
      const routeState: RouteState = {
        portal: 'professional',
        section: activeSection,
        targetId: target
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
  }, [userMode, activeSection, selectedDisorderId, selectedScaleId, selectedMedicationId, patientTarget, selectedPsychArticleId, experimentalTarget]);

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
        {/* Home & Clinical Hub render full-bleed framed hero containers */}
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

        {userMode === 'experimental' && (
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
            <ExperimentalLabView
              initialScene={experimentalTarget}
              onNavigatePortal={handleNavigatePortal}
              onOpenClassicInteractions={() => handleOpenClinicalTool('interactions')}
            />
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
            <PatientGuideView
              initialTarget={patientTarget}
              onSwitchToProfessional={() => handleNavigatePortal('professional', undefined)}
              onOpenClinicalDisorder={(id) => handleNavigatePortal('professional', 'disorders', id)}
              onNavigateHome={() => handleNavigatePortal('home')}
            />
          </div>
        )}

        {userMode === 'psychodynamic' && (
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
            <PsychodynamicsView
              initialArticleId={selectedPsychArticleId}
              onNavigateHome={() => handleNavigatePortal('home')}
            />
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
              <nav aria-label="İçerik Yolu" className="flex items-center gap-1.5 text-xs text-[#4E616E] flex-wrap">
                <button
                  type="button"
                  onClick={() => handleNavigatePortal('home')}
                  className="inline-flex items-center gap-1 hover:text-[#1B2A41] transition-colors cursor-pointer"
                  aria-label="Ana Sayfa"
                >
                  <Home className="w-3.5 h-3.5" />
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
                <button
                  type="button"
                  onClick={() => handleNavigatePortal('professional', undefined)}
                  className="hover:text-[#1B2A41] transition-colors cursor-pointer"
                >
                  Hekimler İçin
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
            {activeSection === 'emergency' && <EmergencyPsychiatryView />}
            {activeSection === 'special_areas' && <SpecialAreasView />}
            {activeSection === 'references' && <AcademicReferencesView />}
          </div>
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
                Maudsley, Stahl, Kaplan &amp; Sadock, DSM-5-TR, APA, NICE, WHO ve TPD kılavuzları esas alınarak yapılandırılmıştır.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleNavigatePortal('patient', undefined, 'hastaliklar')}
                className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
              >
                Herkes İçin Psikiyatri
              </button>
              <button
                type="button"
                onClick={() => handleNavigatePortal('professional', undefined)}
                className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
              >
                Hekimler İçin Portal
              </button>
              <button
                type="button"
                onClick={() => handleNavigatePortal('resources')}
                className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
              >
                Kaynaklar
              </button>
              <button
                type="button"
                onClick={() => handleNavigatePortal('experimental')}
                className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
              >
                Deneysel (Experimental)
              </button>
              <button
                type="button"
                onClick={() => handleNavigatePortal('about')}
                className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
              >
                Hakkında
              </button>
              <button
                type="button"
                onClick={() => handleNavigatePortal('contact')}
                className="min-h-[38px] px-3 py-1.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] font-medium rounded-lg transition-colors cursor-pointer"
              >
                İletişim
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-[#4E616E] leading-relaxed">
                © 2026 TRPsych Labs (psikiyatri.io · trpsikiyatri.com · trpsikiyatri.org · trpsikiyatri.online). Bilgilendirme ve klinik karar destek başvuru kaynağıdır. Acil durumlarda 112&apos;yi arayınız.
              </p>
              <p className="font-medium text-[#0F1C2E]">
                Psikiyatrist &amp; Psikoterapist Dr. Mehmet Doğuş Sönmez · TRPsych Labs
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleNavigatePortal('about')}
                className="min-h-[38px] px-4 py-2 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#1B2A41] font-medium text-xs transition-colors cursor-pointer rounded-lg"
              >
                TRPsych Labs Hakkında
              </button>
              <button
                type="button"
                onClick={() => handleNavigatePortal('contact')}
                className="min-h-[38px] px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-xs transition-colors cursor-pointer rounded-lg"
              >
                İletişim
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Modals & Drawers */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
        onSwitchPortal={(portal, section, targetId) => handleNavigatePortal(portal, section, targetId)}
        initialQuery={searchInitialQuery}
      />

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
  );
}
