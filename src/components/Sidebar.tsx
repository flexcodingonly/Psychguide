import React, { useEffect } from 'react';
import { 
  ClipboardCheck, 
  Table2, 
  BookOpen, 
  AlertTriangle, 
  Calculator, 
  Layers, 
  Library, 
  Search, 
  Stethoscope, 
  X, 
  Info, 
  Heart, 
  Repeat, 
  Brain,
  HelpCircle,
  PhoneCall,
  Sparkles,
  Bookmark
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { getRoutePath } from '../utils/seoConfig';
import { MedicalBrandLogo } from './MedicalThemeDecorations';
import { ThemeToggle } from './ThemeToggle';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenSearch: () => void;
  onOpenAbout: () => void;
  onOpenBookmarks?: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  userMode: UserPortalMode;
  onSwitchMode: (mode: UserPortalMode) => void;
  onOpenPortalSelect: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  onOpenSearch,
  onOpenAbout,
  onOpenBookmarks,
  isMobileOpen,
  onCloseMobile,
  userMode,
  onSwitchMode,
  onOpenPortalSelect,
  theme,
  onToggleTheme
}) => {
  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isMobileOpen]);

  // Support Escape key to close mobile drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen) {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  // Clean, uncluttered clinical navigation items without repetitive badges
  const navItems: { 
    id: NavSection; 
    orderNumber: number;
    label: string; 
    subLabel: string;
    icon: React.ReactNode; 
  }[] = [
    { 
      id: 'tables', 
      orderNumber: 1,
      label: 'Tablolar & Hızlı Araçlar', 
      subLabel: 'Hesaplayıcılar, QTc, CrCl, CYP, İzlem',
      icon: <Table2 className="w-4 h-4" />
    },
    { 
      id: 'assessment', 
      orderNumber: 2,
      label: 'Değerlendirme & MSE', 
      subLabel: 'Görüşme, MSE Atlası, Risk, Work-up',
      icon: <ClipboardCheck className="w-4 h-4" />
    },
    { 
      id: 'scales', 
      orderNumber: 3,
      label: 'Klinik Ölçekler', 
      subLabel: 'Valide Psikiyatrik Ölçekler & Skorlama',
      icon: <Calculator className="w-4 h-4" />
    },
    { 
      id: 'disorders', 
      orderNumber: 4,
      label: 'Tanılar', 
      subLabel: 'Hastalık Rehberleri, DSM & ICD',
      icon: <BookOpen className="w-4 h-4" />
    },
    { 
      id: 'treatments', 
      orderNumber: 5,
      label: 'Tedaviler & İlaçlar', 
      subLabel: 'Monograflar, Algoritmalar, EKT/TMS',
      icon: <Layers className="w-4 h-4" />
    },
    { 
      id: 'emergency', 
      orderNumber: 6,
      label: 'Acil Psikiyatri', 
      subLabel: 'Ajitasyon, Katatoni, Delirium, İntihar, NMS',
      icon: <AlertTriangle className="w-4 h-4" />
    },
    { 
      id: 'special_areas', 
      orderNumber: 7,
      label: 'Özel Alanlar & CLP', 
      subLabel: 'CLP, Bağımlılık, Çocuk-Ergen, Geriatri',
      icon: <ClipboardCheck className="w-4 h-4" />
    },
    { 
      id: 'references', 
      orderNumber: 8,
      label: 'Kılavuzlar & Literatür', 
      subLabel: 'CANMAT, APA, NICE, RANZCP Haritası',
      icon: <Library className="w-4 h-4" />
    }
  ];

  const handleNav = (id: NavSection) => {
    if (userMode !== 'professional') {
      onSwitchMode('professional');
    }
    onSelectSection(id);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0c0d0f] text-neutral-900 dark:text-neutral-100 border-r border-neutral-200 dark:border-neutral-800 relative select-none">
      {/* Brand Header */}
      <div className="p-3.5 sm:p-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0c0d0f] relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div 
            onClick={() => {
              if (userMode === 'professional') {
                handleNav('tables');
              } else {
                onCloseMobile();
              }
            }}
            className="cursor-pointer"
          >
            <MedicalBrandLogo size="md" showText={true} />
          </div>

          {/* Accessible Mobile Close Button with 44x44px touch area */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-neutral-500 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Menüyü Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Portal Mode Switcher (Bireysel / Klinik / Psikodinamik) */}
        <div className="mt-3 p-1.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-1 shadow-2xs">
          <div className="flex items-center justify-between px-1 text-[10px] font-mono text-neutral-500 dark:text-neutral-400 font-medium uppercase tracking-wider">
            <span>Aktif Portal:</span>
            <button
              onClick={() => {
                onOpenPortalSelect();
                onCloseMobile();
              }}
              className="text-neutral-900 dark:text-neutral-200 font-semibold hover:underline cursor-pointer flex items-center gap-1 py-1"
            >
              <Repeat className="w-3 h-3" /> Değiştir
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1">
            {/* 1. Bireysel */}
            <a
              href="/bireysel"
              onClick={(e) => {
                e.preventDefault();
                onSwitchMode('patient');
                onCloseMobile();
              }}
              className={`min-h-[40px] py-1.5 px-1 text-xs font-medium transition-all rounded-lg cursor-pointer flex flex-col items-center justify-center gap-0.5 active:scale-[0.98] ${
                userMode === 'patient'
                  ? 'bg-white dark:bg-neutral-800 text-black dark:text-white font-semibold shadow-xs border border-neutral-300 dark:border-neutral-700'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-white/70 dark:hover:bg-neutral-800/70'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${userMode === 'patient' ? 'text-blue-600 dark:text-blue-400' : 'text-neutral-500'}`} />
              <span className="text-[10px] leading-tight">Bireysel</span>
            </a>

            {/* 2. Klinik */}
            <a
              href="/klinik/tablolar"
              onClick={(e) => {
                e.preventDefault();
                onSwitchMode('professional');
                onCloseMobile();
              }}
              className={`min-h-[40px] py-1.5 px-1 text-xs font-medium transition-all rounded-lg cursor-pointer flex flex-col items-center justify-center gap-0.5 active:scale-[0.98] ${
                userMode === 'professional'
                  ? 'bg-white dark:bg-neutral-800 text-black dark:text-white font-semibold shadow-xs border border-neutral-300 dark:border-neutral-700'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-white/70 dark:hover:bg-neutral-800/70'
              }`}
            >
              <Stethoscope className={`w-3.5 h-3.5 ${userMode === 'professional' ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-500'}`} />
              <span className="text-[10px] leading-tight">Klinik</span>
            </a>

            {/* 3. Psikodinamik */}
            <a
              href="/psikodinamik"
              onClick={(e) => {
                e.preventDefault();
                onSwitchMode('psychodynamic');
                onCloseMobile();
              }}
              className={`min-h-[40px] py-1.5 px-1 text-xs font-medium transition-all rounded-lg cursor-pointer flex flex-col items-center justify-center gap-0.5 active:scale-[0.98] ${
                userMode === 'psychodynamic'
                  ? 'bg-white dark:bg-neutral-800 text-black dark:text-white font-semibold shadow-xs border border-neutral-300 dark:border-neutral-700'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-white/70 dark:hover:bg-neutral-800/70'
              }`}
            >
              <Brain className={`w-3.5 h-3.5 ${userMode === 'psychodynamic' ? 'text-purple-600 dark:text-purple-400' : 'text-neutral-500'}`} />
              <span className="text-[10px] leading-tight">Psikodinamik</span>
            </a>
          </div>
        </div>

        {/* Global Quick Search & Bookmarks */}
        <div className="mt-2.5 space-y-1.5">
          <button
            onClick={() => {
              onOpenSearch();
              onCloseMobile();
            }}
            className="w-full min-h-[40px] flex items-center justify-between py-2 px-3 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white border border-neutral-200 dark:border-neutral-750 text-xs font-normal transition-all shadow-2xs active:translate-y-[1px] cursor-pointer rounded-lg"
            title="Arama (Ctrl+K)"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400" />
              <span>Hızlı Ara</span>
            </div>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded text-neutral-500">
              Ctrl+K
            </kbd>
          </button>

          {onOpenBookmarks && (
            <button
              onClick={() => {
                onOpenBookmarks();
                onCloseMobile();
              }}
              className="w-full min-h-[38px] flex items-center justify-between py-1.5 px-3 bg-neutral-50 dark:bg-neutral-900/60 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white border border-neutral-200/80 dark:border-neutral-800 text-xs font-medium transition-all shadow-2xs active:translate-y-[1px] cursor-pointer rounded-lg"
              title="Sabitler ve Son Görüntülenenler"
            >
              <div className="flex items-center gap-2">
                <Bookmark className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400" />
                <span>Sabitler & Geçmiş</span>
              </div>
              <span className="text-[10px] text-neutral-400 font-mono">Kayıtlar</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigation Links Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin">
        {userMode === 'patient' && (
          <div className="space-y-2 p-0.5">
            <div className="flex items-center justify-between text-[10px] font-mono font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400 px-1 py-1">
              <span>Bireysel Portal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            </div>

            <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-0.5 shadow-2xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white">
                <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>1. Sık Görülen Hastalıklar</span>
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                Depresyon, Anksiyete, Panik, Bipolar, OKB, DEHB ve TSSB tanı kriterleri.
              </p>
            </div>

            <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-0.5 shadow-2xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white">
                <Brain className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>2. Yaklaşımlar & Bilgiler</span>
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                50 kritik gerçek, mitler vs doğrular ve TPD & APA klinik ilkeleri.
              </p>
            </div>

            <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-0.5 shadow-2xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white">
                <HelpCircle className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>3. İlaçlar SSS</span>
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                Bağımlılık miti, etki başlangıcı ve psikofarmakoloji yanıtları.
              </p>
            </div>

            <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-0.5 shadow-2xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white">
                <PhoneCall className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                <span>4. Acil Durumlar (112)</span>
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                112 Acil, 182 MHRS, YEDAM Bağımlılık ve 183 Sosyal Destek hatları.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  onSwitchMode('professional');
                  onCloseMobile();
                }}
                className="w-full min-h-[44px] py-2 px-3 bg-neutral-900 dark:bg-white hover:bg-black dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold transition-all rounded-lg cursor-pointer flex items-center justify-center gap-2 shadow-xs active:translate-y-[1px]"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Klinik Portala Geç</span>
              </button>
            </div>
          </div>
        )}

        {userMode === 'psychodynamic' && (
          <div className="space-y-2 p-0.5">
            <div className="flex items-center justify-between text-[10px] font-mono font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400 px-1 py-1">
              <span>Psikodinamik Portal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />
            </div>

            <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-0.5 shadow-2xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-white">
                <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Toplum İçin Psikodinamik</span>
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                Bilinçdışı, ego savunmaları, aktarım ve 20 derin yaşam içgörüsü.
              </p>
            </div>

            <div className="p-3 bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                <Brain className="w-3.5 h-3.5 text-neutral-500" />
                <span>Profesyoneller İçin</span>
              </div>
              <p className="text-[11px] text-neutral-400 dark:text-neutral-500 leading-relaxed font-normal">
                Kernberg kişilik örgütlenmeleri ve klinik aktarım modülü hazırlık aşamasında.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  onSwitchMode('professional');
                  onCloseMobile();
                }}
                className="w-full min-h-[44px] py-2 px-3 bg-neutral-900 dark:bg-white hover:bg-black dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold transition-all rounded-lg cursor-pointer flex items-center justify-center gap-2 shadow-xs active:translate-y-[1px]"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Klinik Modüllere Geç</span>
              </button>
            </div>
          </div>
        )}

        {userMode === 'professional' && (
          <>
            <div className="flex items-center justify-between text-[10px] font-mono font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400 px-3 py-1.5">
              <span>Klinik Modüller</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            </div>

            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const href = getRoutePath('professional', item.id);
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`w-full text-left p-3 min-h-[48px] flex items-center gap-3 transition-all cursor-pointer rounded-lg active:scale-[0.99] ${
                    isActive
                      ? 'bg-black dark:bg-white text-white dark:text-neutral-950 shadow-xs font-semibold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/70 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800'
                  }`}
                >
                  <div className={`shrink-0 ${isActive ? 'text-white dark:text-neutral-950' : 'text-neutral-500 dark:text-neutral-400'}`}>
                    {item.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs truncate ${isActive ? 'text-white dark:text-neutral-950 font-semibold font-display' : 'text-neutral-900 dark:text-neutral-200 font-medium'}`}>
                        <span className={`font-mono mr-1.5 text-[11px] ${isActive ? 'text-white/80 dark:text-neutral-700' : 'text-neutral-400'}`}>
                          0{item.orderNumber}.
                        </span>
                        {item.label}
                      </span>
                    </div>
                    <p className={`text-[11px] truncate mt-0.5 ${isActive ? 'text-neutral-300 dark:text-neutral-700 font-normal' : 'text-neutral-500 dark:text-neutral-400'}`}>
                      {item.subLabel}
                    </p>
                  </div>
                </a>
              );
            })}
          </>
        )}
      </div>

      {/* Sidebar Footer Credit & About Trigger */}
      <div className="p-3.5 sm:p-4 border-t border-neutral-200 bg-white space-y-2.5 relative z-10 shrink-0">
        <button
          onClick={() => {
            onOpenAbout();
            onCloseMobile();
          }}
          className="w-full min-h-[40px] px-3 py-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-neutral-800 rounded-lg shadow-2xs cursor-pointer transition-colors active:scale-98 flex items-center justify-center gap-2 text-xs font-semibold"
          title="Sistem Hakkında & Kılavuzlar"
          aria-label="Sistem Hakkında"
        >
          <Info className="w-4 h-4 text-neutral-600" />
          <span>Hakkında & Kılavuzlar</span>
        </button>

        {/* Clean, Non-slop Author Strip */}
        <div className="p-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-lg">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-neutral-900 dark:text-white font-display">Dr. Doğuş Sönmez</span>
            <span className="text-[10px] text-neutral-500 font-mono">© 2026</span>
          </div>
          <p className="text-[10px] text-neutral-500 dark:text-neutral-400 mt-0.5 font-normal">
            Klinik Psikiyatri Portalı
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 z-30 shadow-sm">
        {navContent}
      </aside>

      {/* Mobile Drawer with Completely Opaque Background and Accessibility */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-50 lg:hidden flex animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasyon Menüsü"
        >
          {/* Backdrop with click-to-close */}
          <div 
            className="fixed inset-0 bg-black/60 transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Drawer Container: 100% Opaque, responsive width & dynamic viewport height */}
          <div 
            className="relative w-[85vw] max-w-xs sm:max-w-sm h-dvh min-h-screen z-50 shadow-2xl bg-white dark:bg-[#0c0d0f] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
