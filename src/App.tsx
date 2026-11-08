import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { QuickSearchModal } from './components/QuickSearchModal';
import { AboutModal } from './components/AboutModal';
import { PortalSelectModal } from './components/PortalSelectModal';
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
import { NavSection, UserPortalMode } from './types';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { 
  parseRouteFromUrl, 
  updateRouteUrl, 
  syncDocumentTitle, 
  syncSeoMetadata,
  RouteState 
} from './utils/navigation';
import { addRecentlyViewed } from './utils/userPreferences';
import { 
  MedicalNetworkBackground, 
  MedicalBrandLogo, 
  SlidePresentationHeader 
} from './components/MedicalThemeDecorations';
import { ThemeToggle } from './components/ThemeToggle';
import { 
  Menu, 
  Search, 
  Stethoscope, 
  Info, 
  Compass, 
  ShieldAlert, 
  Heart, 
  Brain,
  Repeat,
  Bookmark
} from 'lucide-react';

export default function App() {
  // Theme: Pristine, clean, accessible medical light mode
  const theme = 'light' as const;

  useEffect(() => {
    try {
      document.documentElement.classList.remove('dark');
      localStorage.removeItem('psychds_theme');
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', '#ffffff');
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = () => {};

  // 3 Portal Modes: 'patient' (Bireysel & Aile) vs 'professional' (Klinik Portal) vs 'psychodynamic' (Psikodinamik Yaklaşım)
  const [userMode, setUserMode] = useState<UserPortalMode>(() => {
    try {
      const savedMode = localStorage.getItem('psychds_user_mode') as UserPortalMode;
      if (savedMode === 'patient' || savedMode === 'professional' || savedMode === 'psychodynamic') {
        return savedMode;
      }
    } catch {
      // fallback
    }
    return 'professional';
  });

  // Modal to select mode on initial landing or when user requests switch
  const [isPortalSelectOpen, setIsPortalSelectOpen] = useState<boolean>(() => {
    try {
      // If user came via a deep route, do not force modal open
      if (typeof window !== 'undefined' && window.location.pathname !== '/' && window.location.pathname !== '') {
        return false;
      }
      const savedMode = localStorage.getItem('psychds_user_mode');
      return !savedMode;
    } catch {
      return false;
    }
  });

  // Default to 1st section in professional mode: Tablolar & Hızlı Araçlar
  const [activeSection, setActiveSection] = useState<NavSection>('tables');
  const [selectedDisorderId, setSelectedDisorderId] = useState<string | undefined>(undefined);
  const [selectedScaleId, setSelectedScaleId] = useState<string | undefined>(undefined);
  const [patientTarget, setPatientTarget] = useState<string | undefined>(undefined);
  const [selectedPsychArticleId, setSelectedPsychArticleId] = useState<number | undefined>(undefined);
  
  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);

  // Parse URL route on initial mount
  useEffect(() => {
    const route = parseRouteFromUrl();
    if (route) {
      setUserMode(route.portal);
      if (route.section) setActiveSection(route.section);
      if (route.section === 'disorders' && route.targetId) setSelectedDisorderId(route.targetId);
      if (route.section === 'scales' && route.targetId) setSelectedScaleId(route.targetId);
      if (route.portal === 'patient' && route.targetId) setPatientTarget(route.targetId);
      if (route.portal === 'psychodynamic' && route.targetId) {
        const num = parseInt(route.targetId, 10);
        if (!isNaN(num)) setSelectedPsychArticleId(num);
      }
      setIsPortalSelectOpen(false);
      syncSeoMetadata(route);
    }
  }, []);

  // Listen to browser forward/backward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const route = parseRouteFromUrl();
      if (route) {
        setUserMode(route.portal);
        if (route.section) setActiveSection(route.section);
        if (route.section === 'disorders') setSelectedDisorderId(route.targetId);
        if (route.section === 'scales') setSelectedScaleId(route.targetId);
        if (route.portal === 'patient') setPatientTarget(route.targetId);
        if (route.portal === 'psychodynamic') {
          setSelectedPsychArticleId(route.targetId ? parseInt(route.targetId, 10) : undefined);
        }
        syncSeoMetadata(route);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectUserMode = (mode: UserPortalMode) => {
    setUserMode(mode);
    try {
      localStorage.setItem('psychds_user_mode', mode);
    } catch {
      // fallback
    }
    setIsPortalSelectOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global keyboard shortcut (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (section: NavSection, targetId?: string) => {
    if (userMode !== 'professional') {
      setUserMode('professional');
      try {
        localStorage.setItem('psychds_user_mode', 'professional');
      } catch {
        // fallback
      }
    }
    setActiveSection(section);
    if (section === 'disorders' && targetId) {
      setSelectedDisorderId(targetId);
    }
    if (section === 'scales' && targetId) {
      setSelectedScaleId(targetId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePortal = (portal: UserPortalMode, section?: NavSection, targetId?: string) => {
    setUserMode(portal);
    try {
      localStorage.setItem('psychds_user_mode', portal);
    } catch {
      // fallback
    }
    if (section) setActiveSection(section);
    if (section === 'disorders' && targetId) setSelectedDisorderId(targetId);
    if (section === 'scales' && targetId) setSelectedScaleId(targetId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sectionTitles: Record<NavSection, { title: string; subtitle: string }> = {
    tables: {
      title: '1. Tablolar & Hızlı Araçlar',
      subtitle: 'CYP Matrisi, Doz, QT Hesaplayıcı, Renal/Hepatik, Eşdeğerlikler & Pratik Hesaplayıcılar'
    },
    assessment: {
      title: '2. Değerlendirme & MSE',
      subtitle: 'Psikiyatrik Görüşme, MSE Atlası, SAFE-T Risk Değerlendirmesi & Organik Work-up'
    },
    scales: {
      title: '3. Klinik Ölçekler & Skorlama',
      subtitle: 'Valide Edilmiş Psikiyatrik Ölçekler, Kesme Puanları & Otomatik Klinik Yorumlama'
    },
    disorders: {
      title: '4. Tanılar',
      subtitle: 'Hastalık Rehberleri, Ayırıcı Tanı, Klinik Özellikler & DSM/ICD Özetleri'
    },
    treatments: {
      title: '5. Tedaviler & İlaçlar',
      subtitle: 'İlaç Monografları, Psikoterapiler, EKT/TMS/Ketamin, Algoritmalar & Yan Etki Yönetimi'
    },
    emergency: {
      title: '6. Acil Psikiyatri',
      subtitle: 'Ajitasyon, Katatoni, Delirium, İntihar, Yoksunluk, NMS, Serotonin Sendromu & Toksisiteler'
    },
    special_areas: {
      title: '7. Diğer / Özel Alanlar',
      subtitle: 'CLP, Bağımlılık, Çocuk-Ergen, Geriatri, Gebelik-Emzirme, Uyku, Nöropsikiyatri & Adli'
    },
    references: {
      title: '8. Kılavuzlar & Literatür',
      subtitle: 'Hangi Hastalık Hangi Kılavuz? CANMAT, APA, NICE, RANZCP, BAP & Maudsley Uluslararası Matrisi'
    }
  };

  // Synchronize URL, SEO metadata, and recently viewed history whenever state changes
  useEffect(() => {
    if (userMode === 'patient') {
      const routeState: RouteState = { portal: 'patient', targetId: patientTarget };
      updateRouteUrl(routeState, false);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'patient-portal',
        title: 'Bireysel & Aile Rehberi',
        subtitle: 'Sık Görülen Hastalıklar, 50 Bilgi & Mitler',
        category: 'portal',
        portal: 'patient'
      });
    } else if (userMode === 'psychodynamic') {
      const routeState: RouteState = { portal: 'psychodynamic', targetId: selectedPsychArticleId ? String(selectedPsychArticleId) : undefined };
      updateRouteUrl(routeState, false);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: 'psychodynamic-portal',
        title: 'Psikodinamik Yaklaşım & İçgörüler',
        subtitle: 'Bilinçdışı Dinamikler & Ego Savunmaları',
        category: 'portal',
        portal: 'psychodynamic'
      });
    } else {
      const target = activeSection === 'disorders' ? selectedDisorderId : activeSection === 'scales' ? selectedScaleId : undefined;
      const routeState: RouteState = { portal: 'professional', section: activeSection, targetId: target };
      updateRouteUrl(routeState, false);
      syncSeoMetadata(routeState);
      addRecentlyViewed({
        id: `clinical-${activeSection}${target ? `-${target}` : ''}`,
        title: sectionTitles[activeSection].title,
        subtitle: sectionTitles[activeSection].subtitle,
        category: 'clinical',
        portal: 'professional',
        section: activeSection,
        targetId: target
      });
    }
  }, [userMode, activeSection, selectedDisorderId, selectedScaleId, patientTarget, selectedPsychArticleId]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#090a0c] text-neutral-900 dark:text-neutral-100 font-sans selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black flex flex-col relative overflow-x-hidden transition-colors duration-150">
      {/* Background Pattern */}
      <MedicalNetworkBackground />

      {/* Side-by-Side Persistent Menu for Desktop + Mobile Drawer (Hidden for Bireysel Portal) */}
      {userMode !== 'patient' && (
        <Sidebar
          activeSection={activeSection}
          onSelectSection={(sec) => {
            setActiveSection(sec);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenAbout={() => setIsAboutOpen(true)}
          onOpenBookmarks={() => setIsBookmarksOpen(true)}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          userMode={userMode}
          onSwitchMode={handleSelectUserMode}
          onOpenPortalSelect={() => setIsPortalSelectOpen(true)}
          theme="light"
          onToggleTheme={() => {}}
        />
      )}

      {/* Main Content Area (offset on lg by sidebar width 72 only in professional/psychodynamic mode) */}
      <div className={`${userMode === 'patient' ? 'w-full' : 'lg:pl-72'} flex-1 flex flex-col min-w-0 relative z-10 transition-all`}>
        {/* Mobile Header Bar */}
        <header className="lg:hidden sticky top-0 z-40 bg-white border-b border-neutral-200 px-3 py-2 flex items-center justify-between shadow-xs transition-colors">
          <div className="flex items-center gap-1.5">
            {userMode !== 'patient' && (
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-neutral-600 hover:text-black hover:bg-neutral-100 rounded-lg cursor-pointer touch-manipulation transition-colors active:scale-95"
                aria-label="Menüyü Aç"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            <div 
              onClick={() => {
                if (userMode === 'professional') {
                  setActiveSection('tables');
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer py-1"
            >
              <MedicalBrandLogo size="sm" showText={true} />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Quick Portal Switch Button for Mobile */}
            <button
              onClick={() => {
                if (userMode === 'patient') handleSelectUserMode('professional');
                else if (userMode === 'professional') handleSelectUserMode('psychodynamic');
                else handleSelectUserMode('patient');
              }}
              className="min-h-[40px] px-2.5 py-1.5 bg-neutral-100 border border-neutral-300 text-xs font-semibold text-neutral-800 rounded-lg flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all shadow-2xs"
              title="Portalı Değiştir"
              aria-label="Portalı Değiştir"
            >
              {userMode === 'patient' && (
                <>
                  <Heart className="w-3.5 h-3.5 text-blue-600" />
                  <span>Bireysel</span>
                </>
              )}
              {userMode === 'professional' && (
                <>
                  <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Klinik</span>
                </>
              )}
              {userMode === 'psychodynamic' && (
                <>
                  <Brain className="w-3.5 h-3.5 text-purple-600" />
                  <span>Psikodinamik</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsBookmarksOpen(true)}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 text-neutral-600 hover:text-black hover:bg-neutral-100 rounded-lg cursor-pointer touch-manipulation transition-colors active:scale-95"
              title="Sabitler & Geçmiş"
              aria-label="Sabitler & Geçmiş"
            >
              <Bookmark className="w-4 h-4 text-neutral-800" />
            </button>

            <button
              onClick={() => setIsSearchOpen(true)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-neutral-600 hover:text-black hover:bg-neutral-100 rounded-lg cursor-pointer touch-manipulation transition-colors active:scale-95"
              title="Arama (Ctrl+K)"
              aria-label="Hızlı Arama"
            >
              <Search className="w-4 h-4 text-neutral-800" />
            </button>
          </div>
        </header>

        {/* Desktop Top Sub-header / Status Strip (Clean & Apple-style Segmented) */}
        <div className="hidden lg:flex items-center justify-between px-6 xl:px-8 py-2.5 bg-white/95 dark:bg-[#111215]/95 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800 text-xs transition-colors">
          <div className="flex items-center gap-2.5 text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-1.5 font-bold font-mono text-neutral-900 dark:text-white">
              <div className="w-1.5 h-1.5 bg-black dark:bg-white transform rotate-45" />
              <span>PSYCHDS</span>
            </div>
            <span className="text-neutral-300 dark:text-neutral-700">/</span>
            
            {userMode === 'patient' && (
              <>
                <span className="text-neutral-900 dark:text-white font-display font-semibold text-sm">Bireysel Portal</span>
                <span className="text-neutral-300 dark:text-neutral-700 hidden xl:inline">—</span>
                <span className="text-neutral-600 dark:text-neutral-400 hidden xl:inline font-sans">Tanı Kriterleri, 50 Bilgi, Mitler & Acil Destek Hatları</span>
              </>
            )}

            {userMode === 'psychodynamic' && (
              <>
                <span className="text-neutral-900 dark:text-white font-display font-semibold text-sm">Psikodinamik Portal</span>
                <span className="text-neutral-300 dark:text-neutral-700 hidden xl:inline">—</span>
                <span className="text-neutral-600 dark:text-neutral-400 hidden xl:inline font-sans">Bilinçdışı, Savunma Mekanizmaları, Aktarım & Derin İçgörüler</span>
              </>
            )}

            {userMode === 'professional' && (
              <>
                <span className="text-neutral-900 dark:text-white font-display font-semibold text-sm">Klinik Portal · {sectionTitles[activeSection].title}</span>
                <span className="text-neutral-300 dark:text-neutral-700 hidden xl:inline">—</span>
                <span className="text-neutral-600 dark:text-neutral-400 hidden xl:inline font-sans">{sectionTitles[activeSection].subtitle}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 xl:gap-3">
            {/* 3-Way Segmented Portal Switcher */}
            <div className="flex items-center bg-[#f5f5f7] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-0.5 rounded-lg shadow-2xs">
              <button
                onClick={() => handleSelectUserMode('patient')}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold transition-all rounded-md cursor-pointer active:scale-[0.98] ${
                  userMode === 'patient'
                    ? 'bg-white dark:bg-neutral-800 text-black dark:text-white shadow-2xs font-bold border border-neutral-200/80 dark:border-neutral-700'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <Heart className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Bireysel</span>
              </button>

              <button
                onClick={() => handleSelectUserMode('professional')}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold transition-all rounded-md cursor-pointer active:scale-[0.98] ${
                  userMode === 'professional'
                    ? 'bg-white dark:bg-neutral-800 text-black dark:text-white shadow-2xs font-bold border border-neutral-200/80 dark:border-neutral-700'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Klinik</span>
              </button>

              <button
                onClick={() => handleSelectUserMode('psychodynamic')}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold transition-all rounded-md cursor-pointer active:scale-[0.98] ${
                  userMode === 'psychodynamic'
                    ? 'bg-white dark:bg-neutral-800 text-black dark:text-white shadow-2xs font-bold border border-neutral-200/80 dark:border-neutral-700'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <Brain className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Psikodinamik</span>
              </button>
            </div>

            {/* Quick Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 text-neutral-700 dark:text-neutral-200 hover:text-black dark:hover:text-white transition-all cursor-pointer rounded-lg shadow-2xs active:translate-y-[1px]"
            >
              <Search className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
              <span>Hızlı Arama</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.2 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 rounded">
                Ctrl+K
              </kbd>
            </button>

            {/* Sabitler & Geçmiş Button */}
            <button
              onClick={() => setIsBookmarksOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-neutral-50 border border-neutral-200 hover:border-neutral-400 text-neutral-700 hover:text-black transition-all cursor-pointer rounded-lg shadow-2xs active:translate-y-[1px]"
              title="Sabitler ve Son Görüntülenenler"
            >
              <Bookmark className="w-3.5 h-3.5 text-neutral-800" />
              <span>Sabitler</span>
            </button>

            {/* About Modal Trigger */}
            <button
              onClick={() => setIsAboutOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 text-neutral-700 dark:text-neutral-200 hover:text-black dark:hover:text-white transition-all cursor-pointer rounded-lg shadow-2xs active:translate-y-[1px]"
            >
              <Info className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
              <span>Hakkında</span>
            </button>
          </div>
        </div>

        {/* Section Presentation Header (Professional Mode Only) */}
        {userMode === 'professional' && (
          <SlidePresentationHeader 
            title={sectionTitles[activeSection].title}
            subtitle={sectionTitles[activeSection].subtitle}
            badge="Klinik Modül"
          />
        )}

        {/* Active Content Module */}
        <main className="flex-1 px-3 sm:px-6 lg:px-8 py-3 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] max-w-7xl mx-auto w-full space-y-3">
          {userMode === 'patient' && (
            <PatientGuideView 
              initialTarget={patientTarget}
              onSwitchToProfessional={() => handleSelectUserMode('professional')} 
            />
          )}

          {userMode === 'psychodynamic' && (
            <PsychodynamicsView initialArticleId={selectedPsychArticleId} />
          )}

          {userMode === 'professional' && (
            <>
              {activeSection === 'tables' && (
                <ClinicalTablesView />
              )}

              {activeSection === 'assessment' && (
                <AssessmentMSEView />
              )}

              {activeSection === 'scales' && (
                <ScalesView selectedScaleId={selectedScaleId} />
              )}

              {activeSection === 'disorders' && (
                <DisordersView
                  selectedDisorderId={selectedDisorderId}
                />
              )}

              {activeSection === 'treatments' && (
                <TreatmentsView />
              )}

              {activeSection === 'emergency' && (
                <EmergencyPsychiatryView />
              )}

              {activeSection === 'special_areas' && (
                <SpecialAreasView />
              )}

              {activeSection === 'references' && (
                <AcademicReferencesView />
              )}
            </>
          )}
        </main>

        {/* Global Minimalist Footer */}
        <footer className="mt-16 bg-[#f5f5f7] dark:bg-[#0c0d0f] border-t border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-6">
              <div className="flex items-center gap-3">
                <MedicalBrandLogo size="md" showText={false} />
                <div>
                  <h3 className="font-bold text-sm text-neutral-900 dark:text-white font-display">
                    PSYCHDS Klinik & Akademik Psikiyatri Bilgi Portalı
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Maudsley, Stahl, Kaplan & Sadock, Oxford, DSM-5-TR, APA, WHO ve TPD kılavuzları referans alınarak yapılandırılmıştır.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <button
                  onClick={() => setIsPortalSelectOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 font-mono rounded-lg shadow-2xs transition-all active:translate-y-[1px] cursor-pointer"
                >
                  <Repeat className="w-3.5 h-3.5" />
                  <span>Portalı Değiştir (3 Portal)</span>
                </button>

                <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono rounded-lg shadow-2xs">
                  <Compass className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
                  <span>Kanıta Dayalı Algoritmalar</span>
                </span>

                <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono rounded-lg shadow-2xs">
                  <ShieldAlert className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
                  <span>DSM-5-TR & ICD-11</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  © 2026 PSYCHDS. Eğitim, farkındalık ve bilimsel klinik kılavuz başvuru kaynağıdır. Acil durumlarda 112'yi arayınız.
                </p>
                <div className="flex items-center gap-2 pt-0.5 justify-center sm:justify-start">
                  <span className="w-2 h-2 rounded-full bg-black dark:bg-white shadow-xs" />
                  <span className="text-xs font-bold text-neutral-900 dark:text-white font-display bg-white dark:bg-neutral-900 px-2.5 py-0.5 border border-neutral-200 dark:border-neutral-800 rounded-md shadow-2xs">
                    Dr. Doğuş Sönmez tarafından hazırlanmıştır.
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsAboutOpen(true)}
                className="px-3.5 py-1.5 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-200 font-mono text-xs transition-all active:translate-y-[1px] cursor-pointer shrink-0 rounded-lg shadow-2xs"
              >
                Hakkında & Kılavuzlar
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* 3 Portal Gateway Modal */}
      <PortalSelectModal
        isOpen={isPortalSelectOpen}
        onSelectMode={handleSelectUserMode}
        onClose={() => setIsPortalSelectOpen(false)}
        canDismiss={true}
      />

      {/* Global Modals & Drawers */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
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
