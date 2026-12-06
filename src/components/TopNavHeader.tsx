import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  Bookmark,
  Heart,
  Stethoscope,
  Brain,
  BookOpen,
  AlertTriangle,
  HelpCircle,
  Sparkles,
  Calculator,
  ClipboardCheck,
  Activity,
  Pill,
  Flame,
  Layers,
  Compass,
  Home,
  Boxes
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { MedicalBrandLogo } from './MedicalThemeDecorations';

interface TopNavHeaderProps {
  userMode: UserPortalMode;
  activeSection?: NavSection;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenSearch: () => void;
  onOpenBookmarks: () => void;
  onOpenAbout: () => void;
}

export const TopNavHeader: React.FC<TopNavHeaderProps> = ({
  userMode,
  activeSection,
  onNavigatePortal,
  onOpenSearch,
  onOpenBookmarks,
  onOpenAbout
}) => {
  const [openDropdown, setOpenDropdown] = useState<'patient' | 'clinical' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const patientLinks = [
    {
      label: 'Hastalıklar & Belirtiler',
      desc: 'Depresyon, anksiyete, panik, bipolar, OKB ve ruh sağlığı rehberleri',
      targetId: 'hastaliklar',
      icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      label: 'Belirtiler & Psikiyatri A–Z',
      desc: 'Mani, psikoz, halüsinasyon, savunma mekanizmaları ve 170+ kavram',
      targetId: 'belirtiler',
      icon: <Activity className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      label: 'Psikoterapi Yaklaşımları',
      desc: 'BDT, EMDR, Şema, Kabul ve Kararlılık dahil 16 terapi ekolü',
      targetId: 'terapiler',
      icon: <Brain className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      label: 'Psikiyatri İlaçları (SSS)',
      desc: 'Etki süresi, güvenli kesme ve yan etkiler hakkında sorular',
      targetId: 'ilaclar-sss',
      icon: <HelpCircle className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      label: 'Doğru Bilinen Yanlışlar & 50 Gerçek',
      desc: 'Mitler ve DSÖ / TPD konsensüsüne dayalı 50 temel bilgi',
      targetId: 'yaklasimlar-ve-bilgiler',
      icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      label: 'Psikodinamik İçgörüler',
      desc: 'Savunma mekanizmaları, aktarım ve günlük yaşamda psikanaliz',
      portal: 'psychodynamic' as UserPortalMode,
      icon: <Heart className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      label: 'Acil Destek Hatları (112)',
      desc: '7/24 acil kriz, 182 MHRS ve 115 YEDAM yönlendirmeleri',
      targetId: 'acil-durumlar',
      isEmergency: true,
      icon: <AlertTriangle className="w-4 h-4 text-[#8c2d29]" />
    }
  ];

  const clinicalLinks: {
    section?: NavSection;
    portal?: UserPortalMode;
    label: string;
    desc: string;
    icon: React.ReactNode;
    isHub?: boolean;
  }[] = [
    {
      isHub: true,
      label: 'Klinik Destek Merkezi',
      desc: 'Hesaplayıcılar, rehberler ve ilaç güvenliğine genel bakış',
      icon: <Stethoscope className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      section: 'tables',
      label: '1. Klinik Araçlar & Hesaplayıcılar',
      desc: 'QTc, CrCl, Lityum, CYP450, Etkileşim Radarı ve CPZ Geçişi',
      icon: <Calculator className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      section: 'assessment',
      label: '2. Değerlendirme & MSE',
      desc: 'MSE Atlası, Epikriz Oluşturucu, SAFE-T ve Organik Work-up',
      icon: <ClipboardCheck className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      section: 'scales',
      label: '3. Klinik Ölçekler & Skorlama',
      desc: 'PHQ-9, GAD-7, Y-BOCS, MADRS, YMRS ve otomatik skorlama',
      icon: <Activity className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      section: 'disorders',
      label: '4. Tanılar (DSM-5-TR / ICD-11)',
      desc: 'Tanı ölçütleri, ayırıcı tanı ve birinci basamak tedaviler',
      icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      section: 'treatments',
      label: '5. Tedaviler & İlaçlar',
      desc: 'İlaç monografları, EKT/rTMS, psikoterapiler ve algoritmalar',
      icon: <Pill className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      section: 'emergency',
      label: '6. Acil Psikiyatri',
      desc: 'Ajitasyon, katatoni, deliryum, NMS, serotonin sendromu',
      icon: <Flame className="w-4 h-4 text-[#8c2d29]" />
    },
    {
      section: 'special_areas',
      label: '7. Özel Alanlar & CLP',
      desc: 'Gebelik-emzirme, geriatri, çocuk-ergen, bağımlılık ve adli',
      icon: <Layers className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      section: 'references',
      label: '8. Kılavuzlar & Literatür',
      desc: 'APA, NICE, CANMAT, Maudsley ve TPD uluslararası matrisi',
      icon: <Compass className="w-4 h-4 text-[#1B2A41]" />
    },
    {
      portal: 'experimental',
      label: 'Deneysel (Experimental) · 3D Lab',
      desc: '3D ilaç etkileşim ağı, 3D zihin haritası ve sinaps simülatörü',
      icon: <Boxes className="w-4 h-4 text-[#1B2A41]" />
    }
  ];

  const isPatientActive = userMode === 'patient' || userMode === 'psychodynamic';
  const isClinicalActive = userMode === 'professional';
  const isExperimentalActive = userMode === 'experimental';

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#F7F8F6]/95 backdrop-blur-md border-b border-[#D5DEE7]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand + Tagline */}
        <div className="flex items-center gap-3.5 min-w-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              setIsMobileMenuOpen(false);
              onNavigatePortal('home');
            }}
            className="flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label="PSİKİYATRİ Ana Sayfa"
          >
            <MedicalBrandLogo size="sm" showText={true} />
          </a>

          <span className="hidden 2xl:inline-block h-4 w-px bg-[#D5DEE7] shrink-0" />
          <span className="hidden 2xl:inline-block text-[12.5px] text-[#4E616E] font-normal truncate">
            Psikiyatri Bilgi ve Klinik Destek Platformu
          </span>
        </div>

        {/* Center/Right: Slim Desktop Primary Navigation */}
        <nav
          aria-label="Ana Menü"
          className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0 h-full"
        >
          {/* 1. Ana Sayfa */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('home');
            }}
            className={`px-2 xl:px-2.5 h-full inline-flex items-center text-[13.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'home'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>Ana Sayfa</span>
            {userMode === 'home' && (
              <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 2. Herkes İçin Psikiyatri Dropdown */}
          <div className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'patient' ? null : 'patient')}
              aria-expanded={openDropdown === 'patient'}
              className={`inline-flex items-center gap-1 px-2 xl:px-2.5 h-full text-[13.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                isPatientActive
                  ? 'text-[#0F1C2E] font-semibold'
                  : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
              }`}
            >
              <span>Herkes İçin Psikiyatri</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#AAB7C4] transition-transform duration-150 ${
                  openDropdown === 'patient' ? 'rotate-180 text-[#1B2A41]' : ''
                }`}
              />
              {isPatientActive && (
                <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#1B2A41]" />
              )}
            </button>

            {openDropdown === 'patient' && (
              <div className="absolute left-0 top-full mt-1.5 w-80 bg-white border border-[#D5DEE7] rounded-xl shadow-sm p-1.5 z-50">
                <div className="px-3 py-2 border-b border-[#E9EEF3] mb-1">
                  <span className="text-[11px] font-medium tracking-wider uppercase text-[#566A77]">
                    Herkes İçin Psikiyatri Rehberi
                  </span>
                </div>
                <div className="space-y-0.5">
                  {patientLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        if (item.portal === 'psychodynamic') {
                          onNavigatePortal('psychodynamic');
                        } else {
                          onNavigatePortal('patient', undefined, item.targetId);
                        }
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                        item.isEmergency
                          ? 'hover:bg-[#fdf3f2]'
                          : 'hover:bg-[#F7F8F6]'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">{item.icon}</span>
                      <div className="min-w-0">
                        <div
                          className={`text-[13px] font-medium leading-snug ${
                            item.isEmergency ? 'text-[#8c2d29]' : 'text-[#0F1C2E]'
                          }`}
                        >
                          {item.label}
                        </div>
                        <div className="text-[11.5px] text-[#566A77] leading-snug mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Hekimler İçin Dropdown */}
          <div className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'clinical' ? null : 'clinical')}
              aria-expanded={openDropdown === 'clinical'}
              className={`inline-flex items-center gap-1 px-2.5 h-full text-[13.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                isClinicalActive
                  ? 'text-[#0F1C2E] font-semibold'
                  : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
              }`}
            >
              <span>Hekimler İçin</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#AAB7C4] transition-transform duration-150 ${
                  openDropdown === 'clinical' ? 'rotate-180 text-[#1B2A41]' : ''
                }`}
              />
              {isClinicalActive && (
                <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#1B2A41]" />
              )}
            </button>

            {openDropdown === 'clinical' && (
              <div className="absolute right-0 top-full mt-1.5 w-[430px] bg-white border border-[#D5DEE7] rounded-xl shadow-sm p-2 z-50">
                <div className="px-3 py-2 border-b border-[#E9EEF3] mb-1 flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#566A77]">
                    Profesyoneller İçin Klinik Portal
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onNavigatePortal('professional', undefined);
                    }}
                    className="text-xs font-semibold text-[#1B2A41] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Genel Merkez →
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-0.5 max-h-[70vh] overflow-y-auto">
                  {clinicalLinks.map((item) => {
                    const isItemActive =
                      isClinicalActive &&
                      ((item.isHub && !activeSection) || (!item.isHub && activeSection === item.section));
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          if (item.portal === 'experimental') {
                            onNavigatePortal('experimental');
                          } else if (item.isHub) {
                            onNavigatePortal('professional', undefined);
                          } else if (item.section) {
                            onNavigatePortal('professional', item.section);
                          }
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                          isItemActive
                            ? 'bg-[#E9EEF3] text-[#0F1C2E]'
                            : 'hover:bg-[#F7F8F6]'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">{item.icon}</span>
                        <div className="min-w-0">
                          <div className="text-[13px] font-medium text-[#0F1C2E] leading-snug">
                            {item.label}
                          </div>
                          <div className="text-[11.5px] text-[#566A77] leading-snug mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 4. Kaynaklar */}
          <a
            href="/kaynaklar"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('resources');
            }}
            className={`px-2.5 h-full inline-flex items-center text-[13.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'resources'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>Kaynaklar</span>
            {userMode === 'resources' && (
              <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 5. Deneysel (Experimental) */}
          <a
            href="/deneysel"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('experimental');
            }}
            className={`px-2 xl:px-2.5 h-full inline-flex items-center gap-1.5 text-[13.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              isExperimentalActive
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <Boxes className="w-3.5 h-3.5 text-[#1B2A41]" />
            <span>Deneysel (Experimental)</span>
            {isExperimentalActive && (
              <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 6. Hakkında */}
          <a
            href="/hakkinda"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('about');
            }}
            className={`px-2 xl:px-2.5 h-full inline-flex items-center text-[13.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'about'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>Hakkında</span>
            {userMode === 'about' && (
              <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 7. İletişim */}
          <a
            href="/iletisim"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('contact');
            }}
            className={`px-2 xl:px-2.5 h-full inline-flex items-center text-[13.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'contact'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>İletişim</span>
            {userMode === 'contact' && (
              <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 6. Utility Icon Actions */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-[#D5DEE7]">
            <button
              type="button"
              onClick={onOpenBookmarks}
              className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-white hover:bg-[#E9EEF3] hover:border-[#AAB7C4] text-[#3B4E5C] hover:text-[#1B2A41] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Sabitler & Son Görüntülenenler"
              aria-label="Sabitler ve Son Görüntülenenler"
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-white hover:bg-[#E9EEF3] hover:border-[#AAB7C4] text-[#0F1C2E] hover:text-[#1B2A41] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Platformda Ara (Ctrl+K)"
              aria-label="Platformda Ara"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>
        </nav>

        {/* Mobile Actions (44px accessible touch targets) */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBookmarks}
            className="min-w-[44px] min-h-[44px] rounded-lg text-[#3B4E5C] hover:bg-[#E9EEF3] flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Sabitler"
          >
            <Bookmark className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            className="min-w-[44px] min-h-[44px] rounded-lg border border-[#D5DEE7] bg-white text-[#0F1C2E] hover:border-[#AAB7C4] flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Hızlı Arama"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] rounded-lg border border-[#D5DEE7] bg-white text-[#0F1C2E] hover:border-[#AAB7C4] flex items-center justify-center cursor-pointer transition-colors"
            aria-label={isMobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#D5DEE7] max-h-[82vh] overflow-y-auto px-4 py-4 space-y-5">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigatePortal('home');
              }}
              className={`min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 border cursor-pointer transition-colors ${
                userMode === 'home'
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7]'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Ana Sayfa</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigatePortal('resources');
              }}
              className={`min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 border cursor-pointer transition-colors ${
                userMode === 'resources'
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7]'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Kaynaklar</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onNavigatePortal('experimental');
            }}
            className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between border cursor-pointer transition-colors ${
              isExperimentalActive
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#E9EEF3]/70 text-[#0F1C2E] border-[#D5DEE7]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Boxes className="w-4 h-4" />
              <span>Deneysel (Experimental)</span>
            </span>
            <span className={`text-[11px] ${isExperimentalActive ? 'text-white/80' : 'text-[#566A77]'}`}>
              3D Lab
            </span>
          </button>

          {/* Herkes İçin Psikiyatri */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#566A77] px-1">
              Herkes İçin Psikiyatri
            </div>
            <div className="divide-y divide-[#E9EEF3] border border-[#D5DEE7] rounded-xl overflow-hidden">
              {patientLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (item.portal === 'psychodynamic') {
                      onNavigatePortal('psychodynamic');
                    } else {
                      onNavigatePortal('patient', undefined, item.targetId);
                    }
                  }}
                  className={`w-full min-h-[44px] text-left px-3.5 py-2.5 flex items-center gap-2.5 text-sm font-medium transition-colors ${
                    item.isEmergency
                      ? 'bg-[#fdf3f2] text-[#8c2d29]'
                      : 'bg-white hover:bg-[#F7F8F6] text-[#0F1C2E]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Hekimler İçin */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#566A77] px-1">
              Hekimler İçin Araçlar &amp; Rehberler
            </div>
            <div className="divide-y divide-[#E9EEF3] border border-[#D5DEE7] rounded-xl overflow-hidden">
              {clinicalLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (item.portal === 'experimental') {
                      onNavigatePortal('experimental');
                    } else if (item.isHub) {
                      onNavigatePortal('professional', undefined);
                    } else if (item.section) {
                      onNavigatePortal('professional', item.section);
                    }
                  }}
                  className="w-full min-h-[44px] text-left px-3.5 py-2.5 flex items-center gap-2.5 text-sm font-medium bg-white hover:bg-[#F7F8F6] text-[#0F1C2E] transition-colors"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigatePortal('about');
              }}
              className={`min-h-[44px] py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                userMode === 'about'
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
              }`}
            >
              Hakkında (TRPsych Labs)
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigatePortal('contact');
              }}
              className={`min-h-[44px] py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                userMode === 'contact'
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
              }`}
            >
              İletişim
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
