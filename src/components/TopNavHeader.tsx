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
  Boxes,
  Globe,
  FlaskConical,
  LayoutGrid
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { MedicalBrandLogo } from './MedicalThemeDecorations';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiStrings } from '../i18n/uiStrings';
import { getRoutePath } from '../utils/navigation';
import { SEXUAL_HEALTH_MODULES } from '../data/sexualHealthMeta';
import { NEUROPSYCHIATRY_CATEGORIES } from '../data/neuropsychiatry/categories';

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
  onOpenBookmarks
}) => {
  const { lang, isEn, setLanguage } = useLanguage();
  const ui = getUiStrings(lang);

  const [openDropdown, setOpenDropdown] = useState<'patient' | 'clinical' | 'sexual_health' | 'neuropsychiatry' | 'academic' | null>(null);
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

  const patientLinks = isEn
    ? [
        {
          label: 'Conditions & Symptoms',
          desc: 'Depression, anxiety, panic, bipolar, OCD, and mental health guides',
          targetId: 'conditions',
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Symptoms & Psychiatry A–Z',
          desc: 'Mania, psychosis, hallucinations, defense mechanisms & 170+ concepts',
          targetId: 'symptoms',
          icon: <Activity className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Psychotherapy Approaches',
          desc: 'CBT, EMDR, Schema, ACT, DBT, and 19 evidence-based therapies',
          targetId: 'therapies',
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Psychiatric Medications (FAQ)',
          desc: 'Onset timing, safe tapering, and managing common side effects',
          targetId: 'medications-faq',
          icon: <HelpCircle className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Myths & 50 Core Facts',
          desc: 'Common misconceptions answered with WHO / APA / NICE evidence',
          targetId: 'facts-myths',
          icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Psychodynamic Insights',
          desc: 'Ego defenses, transference, and unconscious relational dynamics',
          portal: 'psychodynamic' as UserPortalMode,
          icon: <Heart className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Merak · The Curiosity Lab',
          desc: '100 rare clinical, neuropsychiatric & phenomenological concepts',
          portal: 'merak' as UserPortalMode,
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Psychopedia · Encyclopedia Portal',
          desc: 'A–Z Terms, Merak, and Phenomena under one roof',
          portal: 'psychopedia' as UserPortalMode,
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Crisis Helplines (112 / 999 / 911 / 988 US)',
          desc: '24/7 emergency mental health support and regional intervention paths',
          targetId: 'emergency',
          isEmergency: true,
          icon: <AlertTriangle className="w-4 h-4 text-[#8c2d29]" />
        }
      ]
    : [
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
          desc: 'BDT, EMDR, Şema, Kabul ve Kararlılık dahil 19 terapi ekolü',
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
          label: 'Merak · Kavram Keşfi',
          desc: '100 nadir klinik, nöropsikiyatrik ve fenomenolojik kavram',
          portal: 'merak' as UserPortalMode,
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          label: 'Psychopedia · Ansiklopedi Portalı',
          desc: 'A–Z Terimler, Merak ve Phenomena tek çatı altında',
          portal: 'psychopedia' as UserPortalMode,
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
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
  }[] = isEn
    ? [
        {
          isHub: true,
          label: 'Clinical Decision Support Hub',
          desc: 'Overview of calculators, diagnostic guides, and drug safety tools',
          icon: <Stethoscope className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          section: 'tables',
          label: '1. Clinical Calculators & Tools',
          desc: 'QTc, CrCl, Lithium dosing, CYP450 interaction radar & equivalence',
          icon: <Calculator className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'prescribing_assistant',
          label: '1b. Prescribing Assistant (Clinical Tool)',
          desc: 'Renal, hepatic, cardiac organ function safety & 2–3 drug comparison',
          icon: <Pill className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          section: 'assessment',
          label: '2. Assessment & MSE Atlas',
          desc: 'MSE glossary, structured note builder, SAFE-T & organic workup',
          icon: <ClipboardCheck className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          section: 'scales',
          label: '3. Validated Clinical Scales',
          desc: 'PHQ-9, GAD-7, Y-BOCS, MADRS, YMRS and automated scoring',
          icon: <Activity className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          section: 'disorders',
          label: '4. Disorders (DSM-5-TR / ICD-11)',
          desc: 'Diagnostic criteria, differential tables, and first-line care',
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          section: 'treatments',
          label: '5. Treatments & Monographs',
          desc: 'Psychiatric & neuropsychiatric drug profiles, ECT/rTMS, therapies & algorithms',
          icon: <Pill className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          section: 'emergency',
          label: '6. Emergency Psychiatry',
          desc: 'Acute agitation, catatonia, delirium, NMS & serotonin syndrome',
          icon: <Flame className="w-4 h-4 text-[#8c2d29]" />
        },
        {
          section: 'special_areas',
          label: '7. Special Areas & CLP',
          desc: 'Perinatal, geriatric, child-adolescent, addiction & forensic care',
          icon: <Layers className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'child_psychiatry',
          label: '7b. Child & Adolescent Psychiatry',
          desc: 'Secondary specialty directory · age-band parent guides & developmental care',
          icon: <Heart className="w-4 h-4 text-[#566A77]" />
        },
        {
          section: 'references',
          label: '8. Guidelines & Literature',
          desc: 'International matrix of APA, NICE, CANMAT, Maudsley & WHO',
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'research',
          label: 'Research & Scientific Innovation Hub',
          desc: 'Emerging trials, FDA/EMA regulatory status & landmark RCT archive',
          icon: <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'experimental',
          label: 'Experimental · 3D Lab',
          desc: '3D drug interaction graph, 3D diagnostic constellation & synapse',
          icon: <Boxes className="w-4 h-4 text-[#1B2A41]" />
        }
      ]
    : [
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
          portal: 'prescribing_assistant',
          label: '1b. Reçeteleme Asistanı (Klinik Araç)',
          desc: 'Böbrek, karaciğer, kalp organ güvenliği ve 2–3 ilaç karşılaştırma',
          icon: <Pill className="w-4 h-4 text-[#1B2A41]" />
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
          portal: 'child_psychiatry',
          label: '7b. Çocuk & Ergen Psikiyatrisi',
          desc: 'İkincil uzmanlık dizini · gelişimsel rehberler ve ebeveyn kaynakları',
          icon: <Heart className="w-4 h-4 text-[#566A77]" />
        },
        {
          section: 'references',
          label: '8. Kılavuzlar & Literatür',
          desc: 'APA, NICE, CANMAT, Maudsley ve TPD uluslararası matrisi',
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'research',
          label: 'Araştırmalar & Bilimsel Yenilikler',
          desc: 'Güncel RKÇ’ler, FDA/EMA/TİTCK ruhsat durumu ve klasik çalışmalar',
          icon: <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'experimental',
          label: 'Deneysel (Experimental) · 3D Lab',
          desc: '3D ilaç etkileşim ağı, 3D zihin haritası ve sinaps simülatörü',
          icon: <Boxes className="w-4 h-4 text-[#1B2A41]" />
        }
      ];

  const isPatientActive =
    userMode === 'patient' ||
    userMode === 'psychodynamic' ||
    userMode === 'merak' ||
    userMode === 'psychopedia' ||
    userMode === 'phenomena';
  const isClinicalActive =
    (userMode === 'professional' && activeSection !== 'references') ||
    userMode === 'prescribing_assistant';
  const isPharmacologyActive =
    userMode === 'medications_hub' || userMode === 'adverse_effects';
  const isAcademicHubActive =
    userMode === 'experimental' ||
    userMode === 'research' ||
    userMode === 'evidence_hub' ||
    userMode === 'evidence_constellation' ||
    (userMode === 'professional' && activeSection === 'references');

  const academicHubLinks: {
    portal: UserPortalMode;
    section?: NavSection;
    targetId?: string;
    label: string;
    desc: string;
    icon: React.ReactNode;
  }[] = isEn
    ? [
        {
          portal: 'evidence_hub',
          label: 'Evidence Hub · Scientific Intelligence',
          desc: 'Treatment guidelines, guideline compare, research, regulatory & summaries',
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'evidence_constellation',
          label: 'Evidence Constellation · Knowledge Network',
          desc: 'Interactive graph of disorders, medications, neurobiology & guidelines',
          icon: <Compass className="w-4 h-4 text-[#22D3EE]" />
        },
        {
          portal: 'experimental',
          label: 'Experimental Lab · 3D Simulations',
          desc: 'All 10 interactive 3D molecular, neural & psychological models',
          icon: <Boxes className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'patient',
          targetId: 'symptoms',
          label: 'Visual Atlas & Psychiatry A–Z',
          desc: 'Structured symptom concepts, psychopathology & clinical atlas',
          icon: <Activity className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'research',
          label: 'Research Hub & Innovations',
          desc: 'Landmark trials, regulatory status & translational studies',
          icon: <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'professional',
          section: 'references',
          label: 'Scientific Library & Guidelines',
          desc: 'International guideline matrix (APA, NICE, CANMAT, Maudsley)',
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
        }
      ]
    : [
        {
          portal: 'evidence_hub',
          label: 'Evidence Hub · Bilimsel Kanıt Merkezi',
          desc: 'Tedavi kılavuzları, kılavuz karşılaştırma, araştırma & düzenleyici güncellemeler',
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'evidence_constellation',
          label: 'Kanıt Ağı · Bilimsel İlişki Ağı',
          desc: 'Bozukluk, ilaç, nörobiyoloji, araç ve kılavuz bağlantılarının etkileşimli ağı',
          icon: <Compass className="w-4 h-4 text-[#22D3EE]" />
        },
        {
          portal: 'experimental',
          label: 'Deneysel Lab · 3D Simülasyonlar',
          desc: 'Moleküler, nöral ve psikolojik 10 etkileşimli 3D laboratuvar',
          icon: <Boxes className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'patient',
          targetId: 'belirtiler',
          label: 'Görsel Atlas & Psikiyatri A–Z',
          desc: 'Yapılandırılmış belirti kavramları ve psikopatoloji dizini',
          icon: <Activity className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'research',
          label: 'Araştırma Merkezi & Yenilikler',
          desc: 'Güncel RKÇ’ler, ruhsat durumları ve dönüm noktası çalışmalar',
          icon: <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
        },
        {
          portal: 'professional',
          section: 'references',
          label: 'Bilimsel Kütüphane & Kılavuzlar',
          desc: 'Uluslararası kılavuz matrisi (APA, NICE, CANMAT, Maudsley, TPD)',
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />
        }
      ];

  const homeHref = getRoutePath('home', undefined, undefined, lang);
  const exploreHref = getRoutePath('explore', undefined, undefined, lang);
  const pharmacologyHref = getRoutePath('medications_hub', undefined, undefined, lang);
  const sexualHealthHref = getRoutePath('sexual_health', undefined, undefined, lang);
  const neuropsychiatryHref = getRoutePath('neuropsychiatry', undefined, undefined, lang);
  const resourcesHref = getRoutePath('resources', undefined, undefined, lang);
  const evidenceHubHref = getRoutePath('evidence_hub', undefined, undefined, lang);
  const aboutHref = getRoutePath('about', undefined, undefined, lang);
  const contactHref = getRoutePath('contact', undefined, undefined, lang);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#F7F8F6]/88 backdrop-blur-xl border-b border-[#D5DEE7]/80"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap 2xl:flex-nowrap items-center justify-between gap-x-3">
        {/* Left: Brand + Tagline (tagline shown on 2-row lg/xl masthead where it has dedicated space) */}
        <div className="order-1 flex items-center gap-3.5 shrink-0 h-14">
          <a
            href={homeHref}
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              setIsMobileMenuOpen(false);
              onNavigatePortal('home');
            }}
            className="flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label={isEn ? 'PSYCHIATRY Home' : 'PSİKİYATRİ Ana Sayfa'}
          >
            <MedicalBrandLogo size="sm" showText={true} />
          </a>

          <span className="hidden lg:inline-block 2xl:hidden h-4 w-px bg-[#D5DEE7] shrink-0" />
          <span className="hidden lg:inline-block 2xl:hidden text-[12.5px] text-[#4E616E] font-normal truncate max-w-[280px]">
            {ui.tagline}
          </span>
        </div>

        {/* Center/Right: Slim Desktop Primary Navigation (2nd band at 1024-1535px, single-row at >=1536px) */}
        <nav
          aria-label={isEn ? 'Main Navigation' : 'Ana Menü'}
          className="order-3 2xl:order-2 hidden lg:flex w-full 2xl:w-auto flex-wrap 2xl:flex-nowrap items-center justify-start xl:justify-center gap-x-1 gap-y-0.5 2xl:gap-x-0.5 border-t border-[#E9EEF3]/90 2xl:border-t-0 py-1 2xl:py-0 2xl:h-14"
        >
          {/* 1. Home / Ana Sayfa */}
          <a
            href={homeHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('home');
            }}
            className={`px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full inline-flex items-center text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'home'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>{ui.nav.home}</span>
            {userMode === 'home' && (
              <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 1b. Explore / Keşfet */}
          <a
            href={exploreHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('explore');
            }}
            aria-current={userMode === 'explore' ? 'page' : undefined}
            className={`px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full inline-flex items-center gap-1 text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'explore'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>{ui.nav.explore}</span>
            {userMode === 'explore' && (
              <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 2. Herkes İçin Psikiyatri / Psychiatry for Everyone Dropdown */}
          <div className="relative 2xl:h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'patient' ? null : 'patient')}
              aria-expanded={openDropdown === 'patient'}
              className={`inline-flex items-center gap-1 px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                isPatientActive
                  ? 'text-[#0F1C2E] font-semibold'
                  : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
              }`}
            >
              <span>{ui.nav.everyone}</span>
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
              <div className="absolute left-0 top-full mt-1.5 w-80 bg-white/92 backdrop-blur-xl border border-[#D5DEE7]/85 rounded-xl shadow-[0_14px_34px_-14px_rgba(15,28,46,0.14)] p-1.5 z-50">
                <div className="px-3 py-2 border-b border-[#E9EEF3]/80 mb-1">
                  <span className="text-[11px] font-medium tracking-wider uppercase text-[#566A77]">
                    {isEn ? 'Psychiatry for Everyone Guide' : 'Herkes İçin Psikiyatri Rehberi'}
                  </span>
                </div>
                <div className="space-y-0.5">
                  {patientLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        if (item.portal) {
                          onNavigatePortal(item.portal);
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

          {/* 3. Hekimler İçin / For Clinicians Dropdown */}
          <div className="relative 2xl:h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'clinical' ? null : 'clinical')}
              aria-expanded={openDropdown === 'clinical'}
              className={`inline-flex items-center gap-1 px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                isClinicalActive
                  ? 'text-[#0F1C2E] font-semibold'
                  : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
              }`}
            >
              <span>{ui.nav.clinical}</span>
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
              <div className="absolute left-0 xl:left-auto xl:right-0 top-full mt-1.5 w-[min(430px,calc(100vw-2rem))] bg-white/92 backdrop-blur-xl border border-[#D5DEE7]/85 rounded-xl shadow-[0_14px_34px_-14px_rgba(15,28,46,0.14)] p-2 z-50">
                <div className="px-3 py-2 border-b border-[#E9EEF3]/80 mb-1 flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#566A77]">
                    {isEn ? 'Clinical Portal for Professionals' : 'Profesyoneller İçin Klinik Portal'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onNavigatePortal('professional', undefined);
                    }}
                    className="text-xs font-semibold text-[#1B2A41] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {isEn ? 'Overview Hub →' : 'Genel Merkez →'}
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-0.5 max-h-[70vh] overflow-y-auto">
                  {clinicalLinks.map((item) => {
                    const isItemActive =
                      isClinicalActive &&
                      ((item.portal === 'prescribing_assistant' && userMode === 'prescribing_assistant') ||
                        (item.isHub && userMode === 'professional' && !activeSection) ||
                        (!item.isHub && !item.portal && userMode === 'professional' && activeSection === item.section));
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          if (item.portal) {
                            onNavigatePortal(item.portal);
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

          {/* 3a. Farmakoloji / Pharmacology Hub */}
          <a
            href={pharmacologyHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('medications_hub');
            }}
            aria-current={isPharmacologyActive ? 'page' : undefined}
            className={`px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full inline-flex items-center gap-1 text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              isPharmacologyActive
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>{ui.nav.pharmacology}</span>
            {isPharmacologyActive && (
              <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 3b. Sexuality & Psychology / Cinsellik & Psikoloji Dropdown */}
          <div className="relative 2xl:h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'sexual_health' ? null : 'sexual_health')}
              aria-expanded={openDropdown === 'sexual_health'}
              aria-current={userMode === 'sexual_health' ? 'page' : undefined}
              className={`inline-flex items-center gap-1 px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                userMode === 'sexual_health'
                  ? 'text-[#292333] font-semibold'
                  : 'text-[#3B4E5C] font-medium hover:text-[#292333]'
              }`}
            >
              <span>{ui.nav.sexualHealth}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#AAB7C4] transition-transform duration-150 ${
                  openDropdown === 'sexual_health' ? 'rotate-180 text-[#292333]' : ''
                }`}
              />
              {userMode === 'sexual_health' && (
                <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#292333]" />
              )}
            </button>

            {openDropdown === 'sexual_health' && (
              <div className="absolute left-0 top-full mt-1.5 w-[min(380px,calc(100vw-2rem))] bg-white/95 backdrop-blur-xl border border-[#E2D9DF] rounded-xl shadow-[0_14px_34px_-14px_rgba(41,35,51,0.16)] p-2 z-50">
                <div className="px-3 py-2 border-b border-[#E2D9DF]/80 mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#514156]">
                    {isEn ? 'Psychosexual Health & Sexual Medicine' : 'Psikoseksüel Sağlık & Cinsel Tıp'}
                  </span>
                  <a
                    href={sexualHealthHref}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      setOpenDropdown(null);
                      onNavigatePortal('sexual_health');
                    }}
                    className="text-xs font-semibold text-[#292333] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {isEn ? 'Portal Overview →' : 'Ana Portal →'}
                  </a>
                </div>
                <div className="space-y-0.5 max-h-[65vh] overflow-y-auto">
                  {SEXUAL_HEALTH_MODULES.map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        onNavigatePortal(
                          'sexual_health',
                          undefined,
                          isEn ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`
                        );
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg flex items-start gap-2.5 hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                    >
                      <span className="text-[11px] font-mono text-[#80677E] mt-0.5 shrink-0">{mod.number}</span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-[#292333] leading-snug">
                          {isEn ? mod.titleEn : mod.titleTr}
                        </div>
                        <div className="text-[11px] text-[#514156] leading-snug line-clamp-1 mt-0.5">
                          {isEn ? mod.summaryEn : mod.summaryTr}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3c. Neuropsychiatry / Nöropsikiyatri Dropdown */}
          <div className="relative 2xl:h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'neuropsychiatry' ? null : 'neuropsychiatry')}
              aria-expanded={openDropdown === 'neuropsychiatry'}
              aria-current={userMode === 'neuropsychiatry' ? 'page' : undefined}
              className={`inline-flex items-center gap-1 px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                userMode === 'neuropsychiatry'
                  ? 'text-[#34465F] font-semibold'
                  : 'text-[#3B4E5C] font-medium hover:text-[#34465F]'
              }`}
            >
              <span>{ui.nav.neuropsychiatry}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#8589A6] transition-transform duration-150 ${
                  openDropdown === 'neuropsychiatry' ? 'rotate-180 text-[#34465F]' : ''
                }`}
              />
              {userMode === 'neuropsychiatry' && (
                <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#34465F]" />
              )}
            </button>

            {openDropdown === 'neuropsychiatry' && (
              <div className="absolute right-0 xl:left-0 xl:right-auto top-full mt-1.5 w-[min(400px,calc(100vw-2rem))] bg-white/95 backdrop-blur-xl border border-[#D5DEE7] rounded-xl shadow-[0_18px_40px_-14px_rgba(52,70,95,0.16)] p-2 z-50">
                <div className="px-3 py-2 border-b border-[#E8EDF4] mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#637895]">
                    {isEn ? '12 Clinical Domains · 96 Dossiers' : '12 Klinik Alan · 96 Başlık'}
                  </span>
                  <a
                    href={neuropsychiatryHref}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      setOpenDropdown(null);
                      onNavigatePortal('neuropsychiatry');
                    }}
                    className="text-xs font-semibold text-[#34465F] hover:text-[#637895] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {isEn ? 'Portal Overview →' : 'Ana Portal →'}
                  </a>
                </div>
                <div className="space-y-0.5 max-h-[65vh] overflow-y-auto">
                  {NEUROPSYCHIATRY_CATEGORIES.map((cat) => (
                    <a
                      key={cat.id}
                      href={getRoutePath('neuropsychiatry', undefined, `cat:${cat.id}`, lang)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        setOpenDropdown(null);
                        onNavigatePortal('neuropsychiatry', undefined, `cat:${cat.id}`);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg flex items-start gap-2.5 hover:bg-[#F8F9FB] transition-colors cursor-pointer"
                    >
                      <span className="text-[11px] font-mono font-semibold text-[#637895] mt-0.5 shrink-0">{cat.code}</span>
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium text-[#34465F] leading-snug">
                          {isEn ? cat.nameEn : cat.nameTr}
                        </div>
                        <div className="text-[11px] text-[#637895] leading-snug line-clamp-1 mt-0.5">
                          {isEn ? cat.shortEn : cat.shortTr}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 4. Resources / Kaynaklar */}
          <a
            href={resourcesHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('resources');
            }}
            className={`px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full inline-flex items-center text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'resources'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>{ui.nav.resources}</span>
            {userMode === 'resources' && (
              <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 5. Consolidated Academic Hub Dropdown */}
          <div className="relative 2xl:h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenDropdown(openDropdown === 'academic' ? null : 'academic')}
              aria-expanded={openDropdown === 'academic'}
              className={`inline-flex items-center gap-1 px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer relative ${
                isAcademicHubActive
                  ? 'text-[#0F1C2E] font-semibold'
                  : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
              }`}
            >
              <span>{ui.nav.academicHub}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#AAB7C4] transition-transform duration-150 ${
                  openDropdown === 'academic' ? 'rotate-180 text-[#1B2A41]' : ''
                }`}
              />
              {isAcademicHubActive && (
                <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#1B2A41]" />
              )}
            </button>

            {openDropdown === 'academic' && (
              <div className="absolute right-0 top-full mt-1.5 w-[min(360px,calc(100vw-2rem))] bg-white/92 backdrop-blur-xl border border-[#D5DEE7]/85 rounded-xl shadow-[0_14px_34px_-14px_rgba(15,28,46,0.14)] p-2 z-50">
                <div className="px-3 py-2 border-b border-[#E9EEF3]/80 mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#566A77]">
                    {isEn ? 'TRPsych Labs · Academic Hub' : 'TRPsych Labs · Akademik Merkez'}
                  </span>
                  <a
                    href={evidenceHubHref}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpenDropdown(null);
                      onNavigatePortal('evidence_hub');
                    }}
                    className="text-xs font-semibold text-[#1B2A41] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {isEn ? 'Evidence Hub →' : 'Kanıt Merkezi →'}
                  </a>
                </div>
                <div className="space-y-0.5">
                  {academicHubLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        onNavigatePortal(item.portal, item.section, item.targetId);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg flex items-start gap-2.5 hover:bg-[#F7F8F6] transition-colors cursor-pointer"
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
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 6. About / Hakkında */}
          <a
            href={aboutHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('about');
            }}
            className={`px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full inline-flex items-center text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'about'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>{ui.nav.about}</span>
            {userMode === 'about' && (
              <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>

          {/* 7. Contact / İletişim */}
          <a
            href={contactHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setOpenDropdown(null);
              onNavigatePortal('contact');
            }}
            className={`px-2 2xl:px-1.5 py-2 2xl:py-0 2xl:h-full inline-flex items-center text-[12.5px] xl:text-[13px] 2xl:text-[12.5px] transition-colors whitespace-nowrap shrink-0 relative ${
              userMode === 'contact'
                ? 'text-[#0F1C2E] font-semibold'
                : 'text-[#3B4E5C] font-medium hover:text-[#1B2A41]'
            }`}
          >
            <span>{ui.nav.contact}</span>
            {userMode === 'contact' && (
              <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#1B2A41]" />
            )}
          </a>
        </nav>

        {/* Right-side Utility Bar (Desktop lg+ & Mobile Actions <lg) */}
        <div className="order-2 2xl:order-3 flex items-center gap-1.5 shrink-0">
          {/* Desktop Utility Bar: TR/EN Language Switcher + Bookmarks + Search */}
          <div className="hidden lg:flex items-center gap-1.5 pl-2 2xl:border-l border-[#D5DEE7]">
            <div
              role="group"
              aria-label={isEn ? 'Language switcher' : 'Dil seçimi'}
              className="inline-flex items-center h-8 rounded-lg border border-[#D5DEE7] bg-white p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLanguage('tr')}
                aria-pressed={lang === 'tr'}
                className={`px-2 h-full rounded-md text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                  lang === 'tr'
                    ? 'bg-[#1B2A41] text-white'
                    : 'text-[#4E616E] hover:text-[#0F1C2E]'
                }`}
                title="Türkçe"
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 h-full rounded-md text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#1B2A41] text-white'
                    : 'text-[#4E616E] hover:text-[#0F1C2E]'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenBookmarks}
              className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-white hover:bg-[#E9EEF3] hover:border-[#AAB7C4] text-[#3B4E5C] hover:text-[#1B2A41] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title={ui.nav.bookmarksTitle}
              aria-label={ui.nav.bookmarksTitle}
            >
              <Bookmark className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-white hover:bg-[#E9EEF3] hover:border-[#AAB7C4] text-[#0F1C2E] hover:text-[#1B2A41] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title={ui.nav.searchPlaceholder}
              aria-label={ui.nav.searchPlaceholder}
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Actions (44px accessible touch targets + Quick TR/EN Switch) */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(isEn ? 'tr' : 'en')}
              className="min-w-[44px] min-h-[44px] px-2.5 rounded-lg border border-[#D5DEE7] bg-white text-[#1B2A41] text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              aria-label={isEn ? 'Switch to Turkish' : 'Switch to English'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isEn ? 'TR' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenBookmarks}
              className="min-w-[44px] min-h-[44px] rounded-lg text-[#3B4E5C] hover:bg-[#E9EEF3] flex items-center justify-center cursor-pointer transition-colors"
              aria-label={ui.nav.bookmarksTitle}
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              className="min-w-[44px] min-h-[44px] rounded-lg border border-[#D5DEE7] bg-white text-[#0F1C2E] hover:border-[#AAB7C4] flex items-center justify-center cursor-pointer transition-colors"
              aria-label={ui.nav.searchPlaceholder}
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] rounded-lg border border-[#D5DEE7] bg-white text-[#0F1C2E] hover:border-[#AAB7C4] flex items-center justify-center cursor-pointer transition-colors"
              aria-label={isMobileMenuOpen ? (isEn ? 'Close Menu' : 'Menüyü Kapat') : (isEn ? 'Open Menu' : 'Menüyü Aç')}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#D5DEE7]/80 max-h-[82vh] overflow-y-auto px-4 py-4 space-y-5">
          {/* Language switcher row inside mobile drawer */}
          <div className="flex items-center justify-between gap-3 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-3.5 py-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#3B4E5C]">
              <Globe className="w-4 h-4 text-[#1B2A41]" />
              <span>{isEn ? 'Language / Dil' : 'Dil Seçimi / Language'}</span>
            </span>
            <div className="inline-flex items-center rounded-lg border border-[#D5DEE7] bg-white p-0.5">
              <button
                type="button"
                onClick={() => {
                  setLanguage('tr');
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  lang === 'tr' ? 'bg-[#1B2A41] text-white' : 'text-[#4E616E]'
                }`}
              >
                Türkçe (TR)
              </button>
              <button
                type="button"
                onClick={() => {
                  setLanguage('en');
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  lang === 'en' ? 'bg-[#1B2A41] text-white' : 'text-[#4E616E]'
                }`}
              >
                English (EN)
              </button>
            </div>
          </div>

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
              <span>{ui.nav.home}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigatePortal('explore');
              }}
              className={`min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 border cursor-pointer transition-colors ${
                userMode === 'explore'
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>{ui.nav.explore}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onNavigatePortal('medications_hub');
            }}
            className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between gap-2 border cursor-pointer transition-colors ${
              isPharmacologyActive
                ? 'bg-[#101C2D] text-white border-[#101C2D]'
                : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Pill className="w-4 h-4" />
              <span>{ui.nav.pharmacology}</span>
            </span>
            <span className="text-[11px] opacity-80">
              {isEn ? 'Monographs · Safety Atlas' : 'Monograflar · Güvenlik Atlası'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onNavigatePortal('resources');
            }}
            className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between gap-2 border cursor-pointer transition-colors ${
              userMode === 'resources'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Compass className="w-4 h-4" />
              <span>{ui.nav.resources}</span>
            </span>
            <span className="text-[11px] opacity-80">
              {isEn ? 'Guidelines & Tools' : 'Kılavuzlar & Kaynaklar'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onNavigatePortal('sexual_health');
            }}
            className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between gap-2 border cursor-pointer transition-colors ${
              userMode === 'sexual_health'
                ? 'bg-[#292333] text-[#F7F5F2] border-[#292333]'
                : 'bg-[#F7F5F2] text-[#292333] border-[#E2D9DF]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Heart className="w-4 h-4" />
              <span>{ui.nav.sexualHealth}</span>
            </span>
            <span className="text-[11px] opacity-80">
              {isEn ? '8 Modules · 64 Topics' : '8 Modül · 64 Konu'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onNavigatePortal('neuropsychiatry');
            }}
            className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between gap-2 border cursor-pointer transition-colors ${
              userMode === 'neuropsychiatry'
                ? 'bg-[#34465F] text-[#F8F9FB] border-[#34465F]'
                : 'bg-[#F8F9FB] text-[#34465F] border-[#D5DEE7]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Brain className="w-4 h-4" />
              <span>{ui.nav.neuropsychiatry}</span>
            </span>
            <span className="text-[11px] font-mono opacity-80">
              {isEn ? '12 Domains · 96 Topics' : '12 Alan · 96 Başlık'}
            </span>
          </button>

          {/* Academic Hub (Consolidated Scientific Portal) */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#566A77] px-1">
              {ui.nav.academicHub}
            </div>
            <div className="divide-y divide-[#E9EEF3] border border-[#D5DEE7] rounded-xl overflow-hidden">
              {academicHubLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onNavigatePortal(item.portal, item.section, item.targetId);
                  }}
                  className="w-full min-h-[44px] text-left px-3.5 py-2.5 flex items-center gap-2.5 text-sm font-medium bg-white hover:bg-[#F7F8F6] text-[#0F1C2E] transition-colors cursor-pointer"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Psychiatry for Everyone */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#566A77] px-1">
              {ui.nav.everyone}
            </div>
            <div className="divide-y divide-[#E9EEF3] border border-[#D5DEE7] rounded-xl overflow-hidden">
              {patientLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (item.portal) {
                      onNavigatePortal(item.portal);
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

          {/* Clinical Portal */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#566A77] px-1">
              {isEn ? 'Clinical Tools & Guides' : 'Hekimler İçin Araçlar & Rehberler'}
            </div>
            <div className="divide-y divide-[#E9EEF3] border border-[#D5DEE7] rounded-xl overflow-hidden">
              {clinicalLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (item.portal) {
                      onNavigatePortal(item.portal);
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
              {isEn ? 'About (TRPsych Labs)' : 'Hakkında (TRPsych Labs)'}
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
              {ui.nav.contact}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
