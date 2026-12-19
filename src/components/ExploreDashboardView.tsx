import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bookmark,
  BookOpen,
  Boxes,
  Brain,
  Calculator,
  Clock,
  Compass,
  Flame,
  FlaskConical,
  Heart,
  Library,
  Pill,
  Search,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Zap
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath, resolveRouteFromPath } from '../utils/routeCore';
import {
  getFavorites,
  getRecentlyViewed,
  UserSavedItem
} from '../utils/userPreferences';

interface ExploreDashboardViewProps {
  onNavigatePortal: (
    portal: UserPortalMode,
    section?: NavSection,
    targetId?: string,
    options?: { preserveSearch?: boolean }
  ) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenSearch: () => void;
  onSearchWithQuery: (query: string) => void;
  onOpenBookmarks: () => void;
}

interface BentoCardSpec {
  id: string;
  colSpan: string;
  kicker: string;
  title: string;
  description: string;
  metric: string;
  subMetric?: string;
  href: string;
  icon: React.ReactNode;
  variant?: 'default' | 'navy' | 'emergency' | 'lab' | 'plum';
  onActivate: () => void;
}

const CLINICAL_TOOL_SUBTARGETS = new Set(['interactions', 'qtc', 'crcl', 'lithium', 'cyp', 'metabolic']);

function isModifierClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

function resolveSafeSavedDestination(item: UserSavedItem): {
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  clinicalToolId?: string;
  isFallback: boolean;
} {
  const section = item.portal === 'professional' ? (item.section as NavSection | undefined) : undefined;

  if (
    item.portal === 'professional' &&
    section === 'tables' &&
    item.targetId &&
    CLINICAL_TOOL_SUBTARGETS.has(item.targetId)
  ) {
    return {
      portal: 'professional',
      section: 'tables',
      clinicalToolId: item.targetId,
      isFallback: false
    };
  }

  const candidatePath = getRoutePath(item.portal, section, item.targetId, 'tr');
  const resolved = resolveRouteFromPath(candidatePath);

  if (!resolved.isNotFound) {
    return {
      portal: resolved.portal,
      section: resolved.section,
      targetId: resolved.targetId,
      isFallback: false
    };
  }

  if (section) {
    const secCheck = resolveRouteFromPath(getRoutePath('professional', section, undefined, 'tr'));
    if (!secCheck.isNotFound) {
      return { portal: 'professional', section, targetId: undefined, isFallback: true };
    }
  }

  return {
    portal: item.portal,
    section: undefined,
    targetId: undefined,
    isFallback: true
  };
}

export const ExploreDashboardView: React.FC<ExploreDashboardViewProps> = ({
  onNavigatePortal,
  onOpenClinicalTool,
  onOpenSearch,
  onSearchWithQuery,
  onOpenBookmarks
}) => {
  const { lang, isEn } = useLanguage();
  const [quickQuery, setQuickQuery] = useState('');
  const [favorites, setFavorites] = useState<UserSavedItem[]>(() => getFavorites());
  const [recentItems, setRecentItems] = useState<UserSavedItem[]>(() => getRecentlyViewed());

  useEffect(() => {
    const syncSaved = () => {
      setFavorites(getFavorites());
      setRecentItems(getRecentlyViewed());
    };
    syncSaved();
    window.addEventListener('psychds_favorites_updated', syncSaved);
    window.addEventListener('psychds_recently_viewed_updated', syncSaved);
    return () => {
      window.removeEventListener('psychds_favorites_updated', syncSaved);
      window.removeEventListener('psychds_recently_viewed_updated', syncSaved);
    };
  }, []);

  // Symmetric Apple-style Bento architecture:
  // Row 1 (Bookend Duo): 6 + 6 on lg (3 + 3 on md)
  // Rows 2, 3, 4 (3x3 Core Matrix): 4 + 4 + 4 on lg (2 + 2 + 2 on md)
  // Row 5 (Bookend Duo): 6 + 6 on lg (3 + 3 on md)
  const bentoCards: BentoCardSpec[] = useMemo(() => {
    return [
      // Row 1 — Flagship Portals (6 + 6)
      {
        id: 'mental-health',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'PUBLIC PSYCHIATRY' : 'TOPLUMSAL EĞİTİM',
        title: isEn ? 'Mental Health' : 'Ruh Sağlığı',
        description: isEn
          ? 'Accessible disorder guides, medication FAQs, myths vs. evidence, and family guidance.'
          : 'Anlaşılır hastalık rehberleri, ilaç sık sorulanlar, doğru bilinen yanlışlar ve aile desteği.',
        metric: isEn ? 'Disorder Guides' : 'Hastalık Rehberleri',
        subMetric: isEn ? 'Patients & families' : 'Hasta & yakınları',
        href: getRoutePath('patient', undefined, undefined, lang),
        icon: <Heart className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('patient')
      },
      {
        id: 'clinical-psychiatry',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'PHYSICIAN WORKSPACE' : 'KLİNİK KARAR DESTEK',
        title: isEn ? 'Clinical Psychiatry' : 'Klinik Psikiyatri',
        description: isEn
          ? 'Unified clinician workspace spanning MSE, DSM-5-TR/ICD-11 criteria, drugs, and safety matrices.'
          : 'Ruhsal durum muayenesi, tanı ölçütleri, farmakoterapi ve klinik güvenlik araçları tek merkezde.',
        metric: isEn ? 'Clinical Workspace' : 'Klinik Çalışma Alanı',
        subMetric: 'DSM-5-TR · ICD-11',
        href: getRoutePath('professional', undefined, undefined, lang),
        icon: <Stethoscope className="w-4 h-4 text-white" />,
        variant: 'navy',
        onActivate: () => onNavigatePortal('professional', undefined)
      },

      // Row 1a — Dedicated Workspaces: Pharmacology Hub, Prescribing Assistant & Academix Hub
      {
        id: 'clinical-pharmacology-hub',
        colSpan: 'md:col-span-6 lg:col-span-12',
        kicker: isEn ? 'CLINICAL PHARMACOLOGY & PHARMACOVIGILANCE' : 'KLİNİK FARMAKOLOJİ & FARMAKOVİJİLANS',
        title: isEn
          ? 'Clinical Pharmacology & Pharmacovigilance'
          : 'Klinik Farmakoloji & Farmakovijilans',
        description: isEn
          ? 'Psychopharmacology, medication safety, interactions and evidence-based clinical decision support.'
          : 'Psikofarmakoloji, tedavi güvenliği, etkileşimler ve bilimsel klinik karar desteği.',
        metric: isEn
          ? 'Monographs · Safety · Prescribing'
          : 'Monograflar · Güvenlik · Reçeteleme',
        subMetric: isEn ? 'Search · Atlas · Decision Support' : 'Arama · Atlas · Karar Desteği',
        href: getRoutePath('medications_hub', undefined, undefined, lang),
        icon: <Pill className="w-4 h-4 text-[#D4AF63]" />,
        variant: 'navy',
        onActivate: () => onNavigatePortal('medications_hub')
      },
      {
        id: 'prescribing-assistant',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'CLINICAL TOOLS · ORGAN SAFETY' : 'KLİNİK ARAÇLAR · ORGAN GÜVENLİĞİ',
        title: isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı',
        description: isEn
          ? 'Renal (CrCl), hepatic (CYP450/Child-Pugh), cardiac (QTc) safety profiles and side-by-side drug comparison.'
          : 'Böbrek (CrCl), karaciğer (CYP450/Child-Pugh) ve kalp (QTc) ilaç güvenliği ile yan yana ilaç karşılaştırma.',
        metric: isEn ? 'Renal · Hepatic · Cardiac' : 'Böbrek · Karaciğer · Kalp',
        subMetric: isEn ? 'Compare & Safety Filters' : 'Karşılaştırma & Filtreler',
        href: getRoutePath('prescribing_assistant', undefined, undefined, lang),
        icon: <Pill className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('prescribing_assistant')
      },
      {
        id: 'evidence-hub',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: 'ACADEMIX HUB · EVIDENCE INTELLIGENCE',
        title: isEn ? 'Evidence Hub' : 'Evidence Hub — Bilimsel Kanıt Merkezi',
        description: isEn
          ? 'Treatment guidelines, guideline comparisons, research library, FDA/EMA/MHRA/TITCK updates and summaries.'
          : 'Tedavi kılavuzları, kılavuz karşılaştırmaları, araştırma kütüphanesi, düzenleyici güncellemeler ve kanıt özetleri.',
        metric: isEn ? 'Guidelines & Trials' : 'Kılavuzlar & Çalışmalar',
        subMetric: isEn ? 'Regulatory Intelligence' : 'Ruhsat & Kanıt Özeti',
        href: getRoutePath('evidence_hub', undefined, undefined, lang),
        icon: <Compass className="w-4 h-4 text-[#AABDD1]" />,
        variant: 'lab',
        onActivate: () => onNavigatePortal('evidence_hub')
      },
      {
        id: 'evidence-constellation',
        colSpan: 'md:col-span-6 lg:col-span-12',
        kicker: 'ACADEMIX 2.0 · SCIENTIFIC NETWORK',
        title: isEn ? 'Evidence Constellation' : 'Kanıt Ağı — Bilimsel Bilgi ve Klinik İlişkiler',
        description: isEn
          ? 'Explore verified relationships across disorders, symptoms, medications, neurobiology, clinical tools, guidelines and references.'
          : 'Bozukluklar, belirtiler, ilaçlar, nörobiyoloji devreleri, klinik araçlar, kılavuzlar ve akademik kaynaklar arasındaki doğrulanmış bağlantıları keşfedin.',
        metric: isEn ? 'Knowledge Domains' : 'Bilgi Katmanları',
        subMetric: isEn ? 'Interactive constellation explorer' : 'Etkileşimli bilimsel ilişki ağı',
        href: getRoutePath('evidence_constellation', undefined, undefined, lang),
        icon: <Compass className="w-4 h-4 text-[#22D3EE]" />,
        variant: 'lab',
        onActivate: () => onNavigatePortal('evidence_constellation')
      },

      // Row 1b — Sexual Medicine & Neuropsychiatry Independent Portals (6 + 6)
      {
        id: 'sexuality-psychology',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'PSYCHOSEXUAL HEALTH & SEXUAL MEDICINE' : 'PSİKOSEKSÜEL SAĞLIK VE CİNSEL TIP',
        title: isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji',
        description: isEn
          ? 'Psychosexual foundations, sexual dysfunctions, psychiatric comorbidities, antidepressant sexual side effects, and sex therapy.'
          : 'Psikoseksüel temeller, cinsel işlev bozuklukları, psikiyatrik eş tanılar, ilaç yan etkileri ve cinsel terapi.',
        metric: isEn ? 'Sexual Medicine' : 'Cinsel Tıp',
        subMetric: isEn ? 'Clinical & Educational' : 'Klinik & Eğitsel',
        href: getRoutePath('sexual_health', undefined, undefined, lang),
        icon: <Heart className="w-4 h-4 text-[#F7F5F2]" />,
        variant: 'plum',
        onActivate: () => onNavigatePortal('sexual_health')
      },
      {
        id: 'neuropsychiatry',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'NEUROLOGY & PSYCHIATRY INTERSECTION' : 'NÖROLOJİ & PSİKİYATRİ KESİŞİMİ',
        title: isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri',
        description: isEn
          ? 'Clinical sciences at the intersection of neurology and psychiatry: neurodegeneration, stroke, movement, seizures, FND, and imaging.'
          : 'Nöroloji ve psikiyatrinin kesişiminde klinik bilimler: nörodejenerasyon, inme, hareket, nöbet, FND ve biyobelirteçler.',
        metric: isEn ? 'Neurosciences' : 'Nörobilim',
        subMetric: isEn ? 'Brain–Behavior Atlas' : 'Beyin–Davranış Atlası',
        href: getRoutePath('neuropsychiatry', undefined, undefined, lang),
        icon: <Brain className="w-4 h-4 text-[#E8EDF4]" />,
        variant: 'navy',
        onActivate: () => onNavigatePortal('neuropsychiatry')
      },

      // Row 1c — Clinical Medicine Expansion (4 + 4 + 4)
      {
        id: 'medcalc-hub',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'CLINICAL CALCULATORS' : 'KLİNİK HESAPLAYICILAR',
        title: 'MedCalc Hub',
        description: isEn
          ? 'Renal, hepatic, cardiovascular, metabolic, electrolyte & smoking calculators integrated with psychiatry tools.'
          : 'Renal, hepatoloji, kardiyovasküler, metabolik, elektrolit ve sigara paket-yılı hesaplayıcıları.',
        metric: isEn ? 'Medical Calculators' : 'Tıbbi Hesaplayıcılar',
        subMetric: 'CKD-EPI · Child-Pugh · FIB-4',
        href: getRoutePath('medcalc_hub', undefined, undefined, lang),
        icon: <Calculator className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('medcalc_hub')
      },
      {
        id: 'lab-atlas',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'LABORATORY REFERENCE' : 'LABORATUVAR ATLASI',
        title: 'LabAtlas',
        description: isEn
          ? 'Clinical lab parameters separating reference intervals, diagnostic thresholds, therapeutic targets, and TDM rules.'
          : 'Referans aralığı, tanı eşiği, terapötik hedef, kritik değer ve TDM kurallarıyla klinik laboratuvar rehberi.',
        metric: isEn ? 'Lab & TDM Reference' : 'Laboratuvar & TDM',
        subMetric: 'Lithium · Clozapine · ANC',
        href: getRoutePath('lab_atlas', undefined, undefined, lang),
        icon: <FlaskConical className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('lab_atlas')
      },
      {
        id: 'medpsych-nexus',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'CONSULTATION-LIAISON' : 'SİSTEMİK TIP & PSİKİYATRİ',
        title: 'MedPsych Nexus',
        description: isEn
          ? 'Medical-psychiatric interfaces covering organic differentials, red flags, and drug-disease precautions.'
          : 'Endokrin, kardiyak, renal, hepatik ve nörolojik durumlarda ayırıcı tanı ve psikotrop güvenlik rehberi.',
        metric: isEn ? 'Medical–Psychiatric' : 'Sistemik Tıp',
        subMetric: isEn ? 'Organic DDX · Red Flags' : 'Organik Ayırıcı Tanı',
        href: getRoutePath('medpsych_nexus', undefined, undefined, lang),
        icon: <Stethoscope className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('medpsych_nexus')
      },

      // Row 2 — Core Knowledge Libraries (4 + 4 + 4)
      {
        id: 'disorders',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'DIAGNOSTIC REFERENCE' : 'TANI REHBERLERİ',
        title: isEn ? 'Psychiatric Disorders' : 'Psikiyatrik Hastalıklar',
        description: isEn
          ? 'Diagnostic criteria, differential tables, comorbidities, and first-line care pathways.'
          : 'DSM-5-TR ve ICD-11 ölçütleri, ayırıcı tanı tabloları ve birinci basamak tedavi.',
        metric: isEn ? 'Diagnostic Guides' : 'Tanı Rehberleri',
        subMetric: 'DSM-5-TR · ICD-11',
        href: getRoutePath('professional', 'disorders', undefined, lang),
        icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('professional', 'disorders')
      },
      {
        id: 'psychopharmacology',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'PHARMACOTHERAPY' : 'FARMAKOTERAPİ',
        title: isEn ? 'Psychopharmacology' : 'Psikofarmakoloji',
        description: isEn
          ? 'Receptor affinities, dosing ranges, CYP metabolism, pregnancy, and tapering safety.'
          : 'Reseptör profilleri, doz aralıkları, CYP metabolizması, gebelik ve güvenli kesim.',
        metric: isEn ? 'Drug Monographs' : 'İlaç Monografları',
        subMetric: isEn ? 'ECT · rTMS' : 'EKT · rTMS',
        href: getRoutePath('professional', 'treatments', undefined, lang),
        icon: <Pill className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('professional', 'treatments')
      },
      {
        id: 'psychiatry-az',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'SYMPTOM ENCYCLOPEDIA' : 'BELİRTİ ANSİKLOPEDİSİ',
        title: isEn ? 'Psychiatry A–Z' : 'Psikiyatri A–Z',
        description: isEn
          ? 'Clinical concepts, psychopathology terms, defense mechanisms, and symptom guides.'
          : 'Klinik kavramlar, psikopatoloji terimleri, belirtiler ve ayırıcı değerlendirme.',
        metric: isEn ? 'Clinical Concepts' : 'Klinik Kavramlar',
        subMetric: isEn ? 'Bilingual A–Z' : 'İki dilli dizin',
        href: getRoutePath('patient', undefined, 'belirtiler', lang),
        icon: <Compass className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () =>
          onNavigatePortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler')
      },

      // Row 3 — Depth, Therapy & Academic Library (4 + 4 + 4)
      {
        id: 'psychodynamics',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'INSIGHT & THEORY' : 'DERİNLİK & KURAM',
        title: isEn ? 'Psychology & Psychodynamics' : 'Psikoloji ve Psikodinamik',
        description: isEn
          ? 'Ego defenses, object relations, attachment styles, and everyday transference dynamics.'
          : 'Ego savunmaları, nesne ilişkileri, bağlanma örüntüleri ve aktarım okumaları.',
        metric: isEn ? 'Essays & Theory' : 'Okumalar & Kuram',
        subMetric: isEn ? 'Psychodynamic series' : 'Psikodinamik dizi',
        href: getRoutePath('psychodynamic', undefined, undefined, lang),
        icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('psychodynamic')
      },
      {
        id: 'psychotherapies',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'MODALITIES' : 'TERAPİ EKOLLERİ',
        title: isEn ? 'Psychotherapies' : 'Psikoterapiler',
        description: isEn
          ? 'CBT, EMDR, Schema, ACT, DBT, and psychodynamic therapy indications and session structure.'
          : 'BDT, EMDR, Şema, ACT, DBT ve dinamik ekollerin endikasyon ve seans yapısı.',
        metric: isEn ? 'Therapy Modalities' : 'Terapi Ekolleri',
        subMetric: isEn ? 'Evidence-based' : 'Kanıta dayalı',
        href: getRoutePath('patient', undefined, 'terapiler', lang),
        icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () =>
          onNavigatePortal('patient', undefined, isEn ? 'therapies' : 'terapiler')
      },
      {
        id: 'academic-resources',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'GUIDELINES & LIBRARY' : 'KILAVUZLAR & LİTERATÜR',
        title: isEn ? 'Academic Resources' : 'Akademik Kaynaklar',
        description: isEn
          ? 'CANMAT, APA, NICE, Maudsley, WHO & TPD guidelines, textbooks, and landmark studies.'
          : 'CANMAT, APA, NICE, Maudsley, WHO & TPD kılavuzları ve araştırma arşivi.',
        metric: isEn ? 'Guidelines & Sources' : 'Kılavuzlar & Kaynaklar',
        subMetric: isEn ? 'Academic Archive' : 'Akademik Arşiv',
        href: getRoutePath('resources', undefined, undefined, lang),
        icon: <Library className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('resources')
      },

      // Row 4 — Clinical Scales, Calculators & Drug Interactions (4 + 4 + 4)
      {
        id: 'clinical-scales',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'RATING INSTRUMENTS' : 'ÖLÇEK & SKORLAMA',
        title: isEn ? 'Clinical Scales' : 'Klinik Ölçekler',
        description: isEn
          ? 'Interactive validated scoring separated clearly from restricted reference-only summaries.'
          : 'Aktif puanlamalı ölçekler ile yalnızca referans özeti sunulanlar net biçimde ayrılır.',
        metric: isEn ? 'Validated Instruments' : 'Doğrulanmış Ölçekler',
        subMetric: isEn ? 'Active & Ref-Only' : 'Aktif & Referans',
        href: getRoutePath('professional', 'scales', undefined, lang),
        icon: <Activity className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('professional', 'scales')
      },
      {
        id: 'clinical-calculators',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'QUANTITATIVE TOOLS' : 'HESAPLAMA & MATRİSLER',
        title: isEn ? 'Clinical Calculators' : 'Klinik Hesaplayıcılar',
        description: isEn
          ? 'QTc formulas, Cockcroft-Gault CrCl, lithium safety monitor, and dose equivalence.'
          : 'QTc formülleri, CrCl, lityum güvenlik kontrolü, antipsikotik ve BZD eşdeğerlikleri.',
        metric: isEn ? 'Dosing & Equivalence' : 'Doz & Eşdeğerlik',
        subMetric: 'QTc · CrCl · CPZ',
        href: getRoutePath('professional', 'tables', undefined, lang),
        icon: <Calculator className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('professional', 'tables')
      },
      {
        id: 'drug-interactions',
        colSpan: 'md:col-span-2 lg:col-span-4',
        kicker: isEn ? 'CYP450 & SAFETY' : 'CYP450 & GÜVENLİK',
        title: isEn ? 'Drug Interactions' : 'İlaç Etkileşimleri',
        description: isEn
          ? 'Interaction radar, contraindicated combinations, and CYP450 substrate/inhibitor matrix.'
          : 'İlaç-ilaç etkileşim radarı, kontrendike ikililer ve CYP450 enzim matrisi.',
        metric: isEn ? 'CYP450 & Interactions' : 'CYP450 & Etkileşim',
        subMetric: isEn ? 'Interaction radar' : 'Etkileşim radarı',
        href: getRoutePath('professional', 'tables', undefined, lang),
        icon: <Zap className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onOpenClinicalTool('interactions')
      },

      // Row 5 — Signature Bookends (6 + 6)
      {
        id: 'emergency-psychiatry',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'ACUTE PROTOCOLS' : 'AKUT PROTOKOLLER',
        title: isEn ? 'Emergency Psychiatry' : 'Acil Psikiyatri',
        description: isEn
          ? 'Rapid triage protocols for acute agitation, catatonia, delirium, NMS, serotonin syndrome, and suicide risk.'
          : 'Akut ajitasyon, katatoni, deliryum, NMS, serotonin sendromu ve intihar krizi müdahale protokolleri.',
        metric: isEn ? 'Acute Protocols' : 'Acil Protokoller',
        subMetric: isEn ? 'Rapid triage' : 'Acil müdahale',
        href: getRoutePath('professional', 'emergency', undefined, lang),
        icon: <Flame className="w-4 h-4 text-[#8c2d29]" />,
        variant: 'emergency',
        onActivate: () => onNavigatePortal('professional', 'emergency')
      },
      {
        id: 'experimental-lab',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: 'TRPSYCH LABS · ACADEMIX HUB',
        title: isEn ? 'Academix Hub & 3D Lab' : 'Academix Hub · 3D Lab',
        description: isEn
          ? 'Academic division uniting Evidence Hub, Visual Atlas, and interactive 3D neurobiology & pharmacology simulations.'
          : 'Bilimsel Kanıt Merkezi, Görsel Atlas ve etkileşimli 3D nörobiyoloji ve farmakoloji simülasyonları tek merkezde.',
        metric: isEn ? '3D Neuroscience Lab' : '3D Sinirbilim Lab',
        subMetric: 'Evidence · Atlas · WebGL',
        href: getRoutePath('experimental', undefined, undefined, lang),
        icon: <Boxes className="w-4 h-4 text-[#AABDD1]" />,
        variant: 'lab',
        onActivate: () => onNavigatePortal('experimental')
      },
      {
        id: 'special-areas-child',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'SPECIAL PSYCHIATRY AREAS' : 'ÖZEL PSİKİYATRİ ALANLARI',
        title: isEn ? 'Child & Adolescent Psychiatry' : 'Çocuk & Ergen Psikiyatrisi',
        description: isEn
          ? 'Secondary specialty center for developmental neuropsychiatry, ADHD, autism, tic disorders, and pediatric parent guides.'
          : 'Gelişimsel nöropsikiyatri, DEHB, otizm, tik bozuklukları ve ebeveyn eğitimine yönelik ikincil uzmanlık merkezi.',
        metric: isEn ? 'Special Areas · Pediatric' : 'Özel Alanlar · Pediatrik',
        subMetric: isEn ? 'Parents & Clinicians' : 'Ebeveyn & Hekim',
        href: getRoutePath('child_psychiatry', undefined, undefined, lang),
        icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('child_psychiatry')
      },
      {
        id: 'merak-lab',
        colSpan: 'md:col-span-3 lg:col-span-6',
        kicker: isEn ? 'MIDNIGHT PSYCHOLOGY · CURIOSITY ARCHIVE' : 'GECE PSİKOLOJİSİ · MERAK ARŞİVİ',
        title: isEn ? 'Merak · The Curiosity Lab' : 'Merak · Kavram Keşfi',
        description: isEn
          ? 'Curated phenomenology, rare psychiatric syndromes, cognitive anomalies, and historical neuroscience concepts with alphabetical archive.'
          : 'Nadir psikiyatrik sendromlar, fenomenoloji, bilişsel anomaliler ve tarihsel sinirbilim kavramlarını alfabetik arşivle keşfedin.',
        metric: isEn ? 'Phenomenology Archive' : 'Fenomenoloji Arşivi',
        subMetric: isEn ? 'Discovery & Archive' : 'Keşif & Arşiv',
        href: getRoutePath('merak', undefined, undefined, lang),
        icon: <Sparkles className="w-4 h-4 text-[#D4AF63]" />,
        variant: 'plum',
        onActivate: () => onNavigatePortal('merak')
      },
      {
        id: 'adverse-effects-atlas',
        colSpan: 'md:col-span-6 lg:col-span-12',
        kicker: isEn ? 'PHARMACOVIGILANCE & SAFETY' : 'FARMAKOVİJİLANS & GÜVENLİK ATLASI',
        title: isEn
          ? 'Psychiatric Side Effects of Non-Psychiatric & Systemic Medications'
          : 'İlaçların Psikiyatrik Yan Etkileri ve Güvenlik Kanıt Atlası',
        description: isEn
          ? 'Outcome-specific bilingual reviews covering GLP-1 agonists, finasteride, isotretinoin, montelukast, systemic corticosteroids, fluoroquinolones, hormonal contraception, levetiracetam and varenicline.'
          : 'GLP-1 agonistleri, finasterid, izotretinoin, montelukast, sistemik kortikosteroidler, florokinolonlar, doğum kontrol hapları, levetirasetam ve vareniklin için sonlanım odaklı psikiyatrik güvenlik incelemeleri.',
        metric: isEn ? 'Pharmacovigilance Atlas' : 'Güvenlik Kanıt Atlası',
        subMetric: isEn ? 'Tiered claims & FAQs' : 'Kanıt haritası & SSS',
        href: getRoutePath('adverse_effects', undefined, undefined, lang),
        icon: <ShieldAlert className="w-4 h-4 text-[#1B2A41]" />,
        onActivate: () => onNavigatePortal('adverse_effects')
      }
    ];
  }, [isEn, lang, onNavigatePortal, onOpenClinicalTool]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = quickQuery.trim();
    if (cleaned) {
      onSearchWithQuery(cleaned);
    } else {
      onOpenSearch();
    }
  };

  const handleSavedNavigate = (item: UserSavedItem) => {
    const dest = resolveSafeSavedDestination(item);
    if (dest.clinicalToolId) {
      onOpenClinicalTool(dest.clinicalToolId);
      return;
    }
    onNavigatePortal(dest.portal, dest.section, dest.targetId);
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Compact Editorial Header + Global Search */}
      <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:items-end">
          <div className="lg:col-span-7 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#52677F]">
              {isEn ? 'TRPSIKIYATRI · EXPLORE DIRECTORY' : 'TRPSİKİYATRİ · KEŞFET DİZİNİ'}
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] leading-[1.15] text-[#0F1C2E] text-balance">
              {isEn
                ? 'Structured access to all clinical, educational, and 3D modules'
                : 'Tüm klinik, eğitici ve 3D laboratuvar modüllerine tek merkezden erişim'}
            </h1>
            <p className="text-sm text-[#3B4E5C] leading-relaxed max-w-2xl">
              {isEn
                ? 'Diagnostic guides, psychotropic monographs, pharmacovigilance reviews, clinical scales, prescribing tools, and interactive 3D neuroscience labs.'
                : 'Tanı rehberleri, psikofarmakoloji monografları, farmakovijilans incelemeleri, klinik ölçekler, reçeteleme araçları ve etkileşimli 3D nörobilim laboratuvarları.'}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#52677F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Search disorders, drugs, scales, symptoms...'
                      : 'Tanı, ilaç, ölçek veya belirti ara...'
                  }
                  aria-label={isEn ? 'Quick platform search' : 'Hızlı platform araması'}
                  className="w-full min-h-[42px] pl-10 pr-3 bg-[#F7F8F6] border border-[#D5DEE7] focus:border-[#1B2A41] focus:bg-white rounded-xl text-sm text-[#0F1C2E] placeholder:text-[#52677F] outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="min-h-[42px] px-4 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isEn ? 'Search' : 'Ara'}
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52677F]">
              <button
                type="button"
                onClick={onOpenSearch}
                className="min-h-[36px] inline-flex items-center gap-1.5 text-[#1B2A41] hover:text-[#0F1C2E] font-medium cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{isEn ? 'Open full search index (Ctrl+K)' : 'Tam arama dizinini aç (Ctrl+K)'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenBookmarks}
                className="min-h-[36px] inline-flex items-center gap-1.5 text-[#1B2A41] hover:text-[#0F1C2E] font-medium cursor-pointer tabular-nums"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>
                  {isEn
                    ? `Saved (${favorites.length}) · Recent (${recentItems.length})`
                    : `Sabitler (${favorites.length}) · Son (${recentItems.length})`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Shortcuts Strip (Matched Height Grid) */}
      <section
        aria-label={isEn ? 'Personal shortcuts' : 'Kişisel kısayollar'}
        className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch"
      >
        {/* Favorites */}
        <div className="lg:col-span-6 h-full bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#1B2A41]" />
              <h2 className="text-sm font-semibold text-[#0F1C2E]">
                {isEn ? 'Saved Bookmarks' : 'Sabitlenen İçerikler'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenBookmarks}
              className="text-xs font-medium text-[#52677F] hover:text-[#0F1C2E] transition-colors cursor-pointer tabular-nums"
            >
              {isEn ? `Manage (${favorites.length})` : `Yönet (${favorites.length})`}
            </button>
          </div>

          {favorites.length === 0 ? (
            <div className="flex-1 flex flex-wrap items-center justify-between gap-2 border border-dashed border-[#D5DEE7] bg-[#F7F8F6] rounded-xl px-3.5 py-3">
              <p className="text-xs text-[#52677F]">
                {isEn
                  ? 'No saved monographs, disorders, or guidelines yet.'
                  : 'Henüz sabitlenmiş bir tanı, ilaç veya kılavuz yok.'}
              </p>
              <button
                type="button"
                onClick={onOpenSearch}
                className="text-xs font-semibold text-[#1B2A41] hover:underline underline-offset-4 cursor-pointer"
              >
                {isEn ? 'Find a guide' : 'Rehber bul'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {favorites.slice(0, 4).map((item) => {
                const dest = resolveSafeSavedDestination(item);
                const itemHref = getRoutePath(dest.portal, dest.section, dest.targetId, lang);
                return (
                  <a
                    key={item.id}
                    href={itemHref}
                    onClick={(e) => {
                      if (isModifierClick(e)) return;
                      e.preventDefault();
                      handleSavedNavigate(item);
                    }}
                    className="min-h-[46px] px-3 py-2 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#E9EEF3] hover:border-[#52677F] transition-colors flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#0F1C2E] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] font-mono text-[#52677F] truncate">
                        {dest.isFallback
                          ? isEn
                            ? `${item.category} · portal`
                            : `${item.category} · genel`
                          : item.category}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#52677F] group-hover:text-[#0F1C2E] shrink-0 transition-colors" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Recently Viewed */}
        <div className="lg:col-span-6 h-full bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1B2A41]" />
              <h2 className="text-sm font-semibold text-[#0F1C2E]">
                {isEn ? 'Recently Viewed' : 'Son Görüntülenenler'}
              </h2>
            </div>
            <span className="text-xs font-mono text-[#52677F] tabular-nums">
              {recentItems.length} {isEn ? 'items' : 'kayıt'}
            </span>
          </div>

          {recentItems.length === 0 ? (
            <div className="flex-1 flex flex-wrap items-center justify-between gap-2 border border-dashed border-[#D5DEE7] bg-[#F7F8F6] rounded-xl px-3.5 py-3">
              <p className="text-xs text-[#52677F]">
                {isEn
                  ? 'Visited clinical sections and guides appear here automatically.'
                  : 'İncelediğiniz klinik modüller ve rehberler burada otomatik listelenir.'}
              </p>
              <a
                href={getRoutePath('professional', 'disorders', undefined, lang)}
                onClick={(e) => {
                  if (isModifierClick(e)) return;
                  e.preventDefault();
                  onNavigatePortal('professional', 'disorders');
                }}
                className="text-xs font-semibold text-[#1B2A41] hover:underline underline-offset-4"
              >
                {isEn ? 'Start browsing' : 'İncelemeye başla'}
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recentItems.slice(0, 4).map((item) => {
                const dest = resolveSafeSavedDestination(item);
                const itemHref = getRoutePath(dest.portal, dest.section, dest.targetId, lang);
                return (
                  <a
                    key={item.id}
                    href={itemHref}
                    onClick={(e) => {
                      if (isModifierClick(e)) return;
                      e.preventDefault();
                      handleSavedNavigate(item);
                    }}
                    className="min-h-[46px] px-3 py-2 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#E9EEF3] hover:border-[#52677F] transition-colors flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#0F1C2E] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] font-mono text-[#52677F] truncate">
                        {item.subtitle || item.category}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#52677F] group-hover:text-[#0F1C2E] shrink-0 transition-colors" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Symmetric 15-Card Apple-Style Bento Grid (2 + 2 + 2 + 3 + 3 + 3 + 2) */}
      <section aria-label={isEn ? 'Platform modules' : 'Platform modülleri'}>
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 auto-rows-fr gap-3.5">
          {bentoCards.map((card) => {
            const isNavy = card.variant === 'navy';
            const isPlum = card.variant === 'plum';
            const isLab = card.variant === 'lab';
            const isEmergency = card.variant === 'emergency';

            const surfaceClass = isLab
              ? 'bg-[#09090B] border-[#27272A] hover:border-[#52677F] text-[#F4F4F5]'
              : isPlum
                ? 'bg-[#292333] border-[#514156] hover:bg-[#332B40] text-[#F7F5F2]'
                : isNavy
                  ? 'bg-[#1B2A41] border-[#0F1C2E] hover:bg-[#0F1C2E] text-white'
                  : isEmergency
                    ? 'bg-white border-[#D5DEE7] hover:border-[#8c2d29] text-[#0F1C2E]'
                    : 'bg-white border-[#D5DEE7] hover:border-[#52677F] text-[#0F1C2E]';

            const kickerClass = isLab
              ? 'text-[#9AB4CE]'
              : isPlum
                ? 'text-[#B1A0AE]'
                : isNavy
                  ? 'text-[#CBD5E1]'
                  : isEmergency
                    ? 'text-[#8c2d29]'
                    : 'text-[#52677F]';

            const descClass = isLab
              ? 'text-[#A1A1AA]'
              : isPlum
                ? 'text-[#E2D9DF]'
                : isNavy
                  ? 'text-[#D5DEE7]'
                  : 'text-[#3B4E5C]';

            const metaClass = isLab
              ? 'text-[#E4E4E7]'
              : isPlum
                ? 'text-[#F7F5F2]'
                : isNavy
                  ? 'text-white'
                  : 'text-[#0F1C2E]';

            const subMetaClass = isLab
              ? 'text-[#9AB4CE]'
              : isPlum
                ? 'text-[#B1A0AE]'
                : isNavy
                  ? 'text-[#CBD5E1]'
                  : 'text-[#52677F]';

            const iconBoxClass = isLab
              ? 'bg-[#18181B] border-[#27272A]'
              : isPlum
                ? 'bg-[#362E42] border-[#514156]'
                : isNavy
                  ? 'bg-[#0F1C2E] border-[#2E425F]'
                  : isEmergency
                    ? 'bg-[#fdf3f2] border-[#f2d0ce]'
                    : 'bg-[#F7F8F6] border-[#D5DEE7]';

            const dividerClass = isLab
              ? 'border-[#27272A]'
              : isPlum
                ? 'border-[#514156]'
                : isNavy
                  ? 'border-[#2E425F]'
                  : 'border-[#E9EEF3]';

            return (
              <a
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  if (isModifierClick(e)) return;
                  e.preventDefault();
                  card.onActivate();
                }}
                className={`${card.colSpan} h-full border rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-150 hover:-translate-y-[1px] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41] ${surfaceClass}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className={`text-[10.5px] font-mono uppercase tracking-[0.09em] truncate ${kickerClass}`}>
                      {card.kicker}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${iconBoxClass}`}
                    >
                      {card.icon}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-serif font-semibold text-[18px] leading-[1.28] tracking-[-0.01em]">
                      {card.title}
                    </h2>
                    <p className={`text-[13px] leading-[1.55] line-clamp-2 ${descClass}`}>
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className={`pt-3 border-t flex items-center justify-between gap-3 ${dividerClass}`}>
                  <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[11.5px] font-mono tabular-nums min-w-0">
                    <span className={`font-semibold ${metaClass}`}>{card.metric}</span>
                    {card.subMetric && (
                      <span className={subMetaClass}>· {card.subMetric}</span>
                    )}
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${kickerClass}`}
                  />
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
};
