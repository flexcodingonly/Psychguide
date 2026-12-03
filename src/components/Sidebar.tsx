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
    <div className="flex flex-col h-full bg-[#fafafa] dark:bg-[#0c0d0f] text-neutral-900 dark:text-neutral-100 border-r border-neutral-200/90 dark:border-neutral-800 relative select-none">
      {/* Brand Header */}
      <div className="px-4 py-3.5 border-b border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#0c0d0f] relative z-10 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div
            onClick={() => {
              handleNav('tables');
            }}
            className="cursor-pointer"
          >
            <MedicalBrandLogo size="md" showText={true} />
          </div>

          {/* Accessible Mobile Close Button */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-neutral-500 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Menüyü Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile-only Quick Portal Switcher & Search inside drawer (Desktop already has these in the top bar) */}
        <div className="lg:hidden mt-3 space-y-2">
          <div className="grid grid-cols-3 gap-1 p-1 bg-neutral-100 border border-neutral-200 rounded-lg">
            <a
              href="/bireysel"
              onClick={(e) => {
                e.preventDefault();
                onSwitchMode('patient');
                onCloseMobile();
              }}
              className={`py-1.5 px-1 text-[11px] font-medium rounded-md flex items-center justify-center gap-1 ${
                userMode === 'patient' ? 'bg-white text-neutral-950 font-semibold shadow-2xs' : 'text-neutral-600'
              }`}
            >
              <Heart className="w-3 h-3 text-blue-600" />
              <span>Bireysel</span>
            </a>
            <a
              href="/klinik/tablolar"
              onClick={(e) => {
                e.preventDefault();
                onSwitchMode('professional');
                onCloseMobile();
              }}
              className={`py-1.5 px-1 text-[11px] font-medium rounded-md flex items-center justify-center gap-1 ${
                userMode === 'professional' ? 'bg-white text-neutral-950 font-semibold shadow-2xs' : 'text-neutral-600'
              }`}
            >
              <Stethoscope className="w-3 h-3 text-[#1B2A41]" />
              <span>Klinik</span>
            </a>
            <a
              href="/psikodinamik"
              onClick={(e) => {
                e.preventDefault();
                onSwitchMode('psychodynamic');
                onCloseMobile();
              }}
              className={`py-1.5 px-1 text-[11px] font-medium rounded-md flex items-center justify-center gap-1 ${
                userMode === 'psychodynamic' ? 'bg-white text-neutral-950 font-semibold shadow-2xs' : 'text-neutral-600'
              }`}
            >
              <Brain className="w-3 h-3 text-purple-600" />
              <span>Psikodinamik</span>
            </a>
          </div>

          <button
            onClick={() => {
              onOpenSearch();
              onCloseMobile();
            }}
            className="w-full min-h-[40px] flex items-center gap-2 py-2 px-3 bg-white text-neutral-700 border border-neutral-200 text-xs rounded-lg cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-neutral-500" />
            <span>Hızlı Ara</span>
          </button>
        </div>
      </div>

      {/* Navigation Links Area - Grouped cleanly for instant scanning */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5 scrollbar-thin">
        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-neutral-400 px-2.5 pb-1">
            Klinik Pratik & Tanı
          </div>
          {navItems.slice(0, 5).map((item) => {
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
                className={`w-full text-left px-2.5 py-2.5 min-h-[44px] flex items-start gap-2.5 transition-colors cursor-pointer rounded-lg ${
                  isActive
                    ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 shadow-2xs'
                    : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60'
                }`}
              >
                <div className={`shrink-0 mt-0.5 ${isActive ? 'text-white dark:text-neutral-950' : 'text-neutral-500 dark:text-neutral-400'}`}>
                  {item.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <span className={`text-[13px] block truncate leading-snug ${isActive ? 'text-white dark:text-neutral-950 font-semibold' : 'text-neutral-900 dark:text-neutral-100 font-medium'}`}>
                    {item.label}
                  </span>
                  <p className={`text-[11px] truncate mt-0.5 ${isActive ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-500 dark:text-neutral-400'}`}>
                    {item.subLabel}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        <div className="space-y-1 pt-2 border-t border-neutral-200/70 dark:border-neutral-800">
          <div className="text-[11px] font-semibold text-neutral-400 px-2.5 pb-1">
            Acil, Özel Alan & Kaynaklar
          </div>
          {navItems.slice(5).map((item) => {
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
                className={`w-full text-left px-2.5 py-2.5 min-h-[44px] flex items-start gap-2.5 transition-colors cursor-pointer rounded-lg ${
                  isActive
                    ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 shadow-2xs'
                    : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-800/60'
                }`}
              >
                <div className={`shrink-0 mt-0.5 ${isActive ? 'text-white dark:text-neutral-950' : 'text-neutral-500 dark:text-neutral-400'}`}>
                  {item.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <span className={`text-[13px] block truncate leading-snug ${isActive ? 'text-white dark:text-neutral-950 font-semibold' : 'text-neutral-900 dark:text-neutral-100 font-medium'}`}>
                    {item.label}
                  </span>
                  <p className={`text-[11px] truncate mt-0.5 ${isActive ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-500 dark:text-neutral-400'}`}>
                    {item.subLabel}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Quiet Editorial Credit */}
      <div className="px-4 py-3 border-t border-neutral-200/80 bg-white dark:bg-[#0c0d0f] relative z-10 shrink-0">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-neutral-900 dark:text-white">Dr. Doğuş Sönmez</span>
          <button
            onClick={() => {
              onOpenAbout();
              onCloseMobile();
            }}
            className="text-[11px] text-neutral-500 hover:text-neutral-900 underline underline-offset-2 cursor-pointer"
          >
            Hakkında
          </button>
        </div>
        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
          Klinik Psikiyatri Başvuru Portalı
        </p>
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
