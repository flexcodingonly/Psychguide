import React, { Suspense, useState, useEffect, useMemo } from 'react';
import {
  Heart,
  AlertTriangle,
  HelpCircle,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Brain,
  BookOpen,
  Clock,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Users,
  ShieldCheck,
  Check,
  X,
  Compass,
  MessageCircle,
  Sparkles,
  Info,
  Search,
  Copy,
  Activity,
  ChevronRight,
  Box,
  ArrowLeftRight
} from 'lucide-react';

import { PsychiatricFactsExplorer } from './PsychiatricFactsExplorer';
import { updateRouteUrl, syncSeoMetadata, getRoutePath, RouteState } from '../utils/navigation';
import { DisorderClinicalGlyph, DraftEditorialPlaceholder } from './ClinicalVisuals';
import { NeuralNetworkOrnament } from './MedicalThemeDecorations';
import { PsychopediaDisplay } from './PsychopediaDisplay';
import type { NavSection, UserPortalMode } from '../types';
import {
  COMMON_SYMPTOMS_DATA,
  CommonSymptomTerm,
  PsychiatryAZCategory,
  PsychiatryAZEntryType
} from '../data/commonSymptomsData';
import type {
  HydratedEncyclopediaTerm,
  ScientificTermStatus
} from '../data/psychiatryAZ/encyclopediaTypes';
import { findExpandedRouteMetaByAnySlug } from '../data/psychiatryAZ/expandedAZRouteIndex';
import { findPatientGuideBySlugOrKey } from '../data/publicationRegistry';
import { DISORDERS_DATA } from '../data/disordersData';
import { copyToClipboard } from '../utils/clipboard';
import { normalizeSearchText } from '../utils/searchNormalization';
import {
  getExisting20ForAzSlug,
  getRare25CrossLinksForAzSlug
} from '../data/psychopediaAddendumData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ENGLISH_AZ_CATEGORIES,
  ENGLISH_ENTRY_TYPE_LABELS,
  ENGLISH_DISORDER_GUIDES,
  ENGLISH_THERAPY_CATEGORIES,
  ENGLISH_THERAPIES_DATA,
  ENGLISH_MYTH_CATEGORIES,
  ENGLISH_MYTHS_DATA,
  ENGLISH_MEDICATION_FAQS,
  ENGLISH_DISORDER_NAMES,
  getEnglishSymptomView
} from '../i18n/enContentMap';
import { findSymptomByAnySlug, getLocalizedSymptom, getSymptomSlug } from '../i18n/enSymptomsData';

const ClinicalComparisonsPanel = React.lazy(() =>
  import('./ClinicalComparisonsPanel').then((m) => ({ default: m.ClinicalComparisonsPanel }))
);
const NeuroscienceEducationView = React.lazy(() =>
  import('./NeuroscienceEducationView').then((m) => ({ default: m.NeuroscienceEducationView }))
);

const SCIENTIFIC_STATUS_LABELS: Record<
  ScientificTermStatus,
  { tr: string; en: string; cls: string }
> = {
  dsm_icd_construct: {
    tr: 'DSM-5-TR / ICD-11 Yapısı',
    en: 'DSM-5-TR / ICD-11 Construct',
    cls: 'bg-[#eef4f8] text-[#1B2A41] border-[#c5d7e5]'
  },
  clinical_phenomenon: {
    tr: 'Klinik Fenomen',
    en: 'Clinical Phenomenon',
    cls: 'bg-[#eff7f2] text-[#1f5737] border-[#bfd9c8]'
  },
  neuroscience_concept: {
    tr: 'Nörobilim Kavramı',
    en: 'Neuroscience Concept',
    cls: 'bg-[#f4f1fb] text-[#452c7a] border-[#d6c9ef]'
  },
  research_concept: {
    tr: 'Araştırma & Metodoloji',
    en: 'Research & Methodology',
    cls: 'bg-[#f1f6f9] text-[#244c66] border-[#c7dbe7]'
  },
  psychodynamic_model: {
    tr: 'Psikodinamik Model',
    en: 'Psychodynamic Model',
    cls: 'bg-[#fdf8ee] text-[#6d4b0f] border-[#e7d8b5]'
  },
  cognitive_behavioral_construct: {
    tr: 'BDT / Davranışçı Kavram',
    en: 'CBT / Behavioral Construct',
    cls: 'bg-[#eff7f2] text-[#1f5737] border-[#bfd9c8]'
  },
  popular_lay_term: {
    tr: 'Popüler / Halk Terimi (Resmi Tanı Değil)',
    en: 'Popular / Lay Term (Non-Diagnostic)',
    cls: 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
  }
};

interface PatientGuideViewProps {
  onSwitchToProfessional: () => void;
  onOpenClinicalDisorder?: (id: string) => void;
  onOpenExperimentalLab?: (scene?: string) => void;
  onOpenPsychodynamic?: () => void;
  onNavigateHome?: () => void;
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onSyncTarget?: (target: string | undefined) => void;
  initialTarget?: string;
}

const PSYCHIATRY_AZ_CATEGORIES: PsychiatryAZCategory[] = [
  'Duygudurum & Affekt',
  'Psikoz, Gerçeklik & Algı',
  'Kaygı, Takıntı & Stres',
  'Dissosiyasyon & Benlik',
  'Düşünce Akışı, İçerik & Konuşma',
  'Psikomotor & Katatonik Belirtiler',
  'Uyku, Enerji & Biyolojik Ritim',
  'Bellek, Dikkat & Bilişsel İşlevler',
  'Psikolojik & Kişilerarası Dinamikler',
  'Psikodinamik Temel Kavramlar',
  'Nöropsikiyatri & Tıbbi Ayrım',
  'Özel Psikiyatrik Sendromlar',
  'Psikofarmakoloji, Seyir & Yan Etki',
  'Psikoterapi & Klinik Terimler'
];

const AZ_LETTER_GROUPS: { id: string; label: string; chars: string[] }[] = [
  { id: 'ALL', label: 'Tümü', chars: [] },
  { id: 'A', label: 'A', chars: ['a'] },
  { id: 'B', label: 'B', chars: ['b'] },
  { id: 'C', label: 'C/Ç', chars: ['c', 'ç'] },
  { id: 'D', label: 'D', chars: ['d'] },
  { id: 'E', label: 'E', chars: ['e'] },
  { id: 'F', label: 'F', chars: ['f'] },
  { id: 'G', label: 'G', chars: ['g', 'ğ'] },
  { id: 'H', label: 'H', chars: ['h'] },
  { id: 'I', label: 'I/İ', chars: ['ı', 'i', 'İ'] },
  { id: 'J', label: 'J', chars: ['j'] },
  { id: 'K', label: 'K', chars: ['k'] },
  { id: 'L', label: 'L', chars: ['l'] },
  { id: 'M', label: 'M', chars: ['m'] },
  { id: 'N', label: 'N', chars: ['n'] },
  { id: 'O', label: 'O/Ö', chars: ['o', 'ö'] },
  { id: 'P', label: 'P', chars: ['p'] },
  { id: 'Q', label: 'Q', chars: ['q'] },
  { id: 'R', label: 'R', chars: ['r'] },
  { id: 'S', label: 'S/Ş', chars: ['s', 'ş'] },
  { id: 'T', label: 'T', chars: ['t'] },
  { id: 'U', label: 'U/Ü', chars: ['u', 'ü'] },
  { id: 'V', label: 'V', chars: ['v'] },
  { id: 'Y', label: 'Y', chars: ['y'] },
  { id: 'Z', label: 'Z', chars: ['z'] }
];

const EN_LETTER_GROUPS: { id: string; label: string; chars: string[] }[] = [
  { id: 'ALL', label: 'All', chars: [] },
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch => ({
    id: ch,
    label: ch,
    chars: [ch.toLowerCase()]
  }))
];

function cleanAZSortKey(raw: string, isEn: boolean): string {
  const trimmed = (raw || '').trim();
  const withoutEnPrefix = isEn ? trimmed.replace(/^what is (an? )?/i, '').trim() : trimmed;
  return withoutEnPrefix.replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '').trim();
}

function normalizeTrSearch(str: string): string {
  return normalizeSearchText(str);
}

const ENTRY_TYPE_LABELS: Record<PsychiatryAZEntryType, string> = {
  symptom: 'Belirti',
  phenomenon: 'Psikopatolojik Fenomen',
  syndrome: 'Sendrom / Tablo',
  treatment: 'Tedavi & Klinik Kavram'
};

const LAB_MODULE_TO_SCENE_KEY: Record<string, string> = {
  synapse: 'synapse',
  dopamine: 'circuits',
  fear: 'hpa',
  plasticity: 'neuromodulation',
  circadian: 'sleep'
};

function mapLabModuleToScene(mod?: string): string | undefined {
  if (!mod) return undefined;
  return LAB_MODULE_TO_SCENE_KEY[mod] || mod;
}

import {
  DISORDERS_PATIENT_DATA,
  type DisorderInfo,
  type DisorderKey
} from '../data/patientGuidesData';
import { THERAPIES_DATA, type TherapyEntry } from '../data/patientTherapiesData';
export { DISORDERS_PATIENT_DATA, THERAPIES_DATA, type DisorderInfo, type DisorderKey, type TherapyEntry };

export const PatientGuideView: React.FC<PatientGuideViewProps> = ({
  onSwitchToProfessional,
  onOpenClinicalDisorder,
  onOpenExperimentalLab,
  onOpenPsychodynamic,
  onNavigateHome,
  onNavigatePortal,
  onSyncTarget,
  initialTarget
}) => {
  const { lang, isEn } = useLanguage();

  const handlePortalJump = (portal: UserPortalMode, section?: NavSection, targetId?: string) => {
    if (onNavigatePortal) {
      onNavigatePortal(portal, section, targetId);
      return;
    }
    if (portal === 'home' && onNavigateHome) {
      onNavigateHome();
    } else if (portal === 'professional') {
      onSwitchToProfessional();
    } else if (portal === 'psychodynamic' && onOpenPsychodynamic) {
      onOpenPsychodynamic();
    } else if (portal === 'patient') {
      const nextTab = getInitialTab(targetId);
      setActiveTab(nextTab);
    }
  };

  // 6 Main Tabs:
  // 1. disorders -> "Hastalıklar & Belirtiler"
  // 2. symptoms -> "Belirtiler & Psikiyatri A–Z"
  // 3. therapies -> "Terapiler Hakkında"
  // 4. meds_faq -> "İlaçlar Sıkça Sorulan Sorular"
  // 5. approaches_info -> "Doğru Bilinen Yanlışlar"
  // 6. emergencies -> "Acil Durumlar (112)"
  const getInitialTab = (target?: string): 'disorders' | 'symptoms' | 'approaches_info' | 'therapies' | 'meds_faq' | 'emergencies' => {
    if (!target || target === 'hastaliklar' || target === 'disorders' || target === 'conditions') return 'disorders';
    if (
      target === 'belirtiler' ||
      target === 'yaygin-sikayetler' ||
      target === 'symptoms' ||
      target.startsWith('belirtiler/') ||
      target.startsWith('symptoms/')
    ) return 'symptoms';
    if (
      target === 'yaklasimlar-ve-bilgiler' ||
      target === 'yaklasimlar_bilgiler' ||
      target === 'dogrular-yanlislar' ||
      target === 'facts-myths'
    ) return 'approaches_info';
    if (target === 'terapiler' || target === 'therapies') return 'therapies';
    if (target === 'ilaclar-sss' || target === 'ilaclar_sss' || target === 'medications-faq') return 'meds_faq';
    if (target === 'acil-durumlar' || target === 'acil_durumlar' || target === 'emergency') return 'emergencies';
    return 'disorders';
  };

  const getInitialSymptomSlug = (target?: string): string => {
    if (target && (target.startsWith('belirtiler/') || target.startsWith('symptoms/'))) {
      const prefix = target.startsWith('belirtiler/') ? 'belirtiler/' : 'symptoms/';
      const slug = target.slice(prefix.length).toLowerCase();
      const matched = findSymptomByAnySlug(slug);
      if (matched) return matched.slug;
    }
    return COMMON_SYMPTOMS_DATA[0].slug;
  };

  const getInitialDisorderKey = (target?: string): DisorderKey => {
    if (!target) return 'depression';
    const clean = target.toLowerCase();
    if (clean === 'depression' || clean === 'depresyon' || clean === 'mdd' || clean === 'pdd' || clean === 'perinatal_depression') return 'depression';
    if (clean === 'anxiety' || clean === 'anksiyete' || clean === 'yab' || clean === 'gad' || clean === 'separation_anxiety' || clean === 'selective_mutism') return 'anxiety';
    if (clean === 'panic' || clean === 'panik' || clean === 'panik-atak') return 'panic';
    if (clean === 'bipolar' || clean === 'bipolar2' || clean === 'cyclothymia') return 'bipolar';
    if (clean === 'ocd' || clean === 'okb' || clean === 'hoarding') return 'ocd';
    if (clean === 'adhd' || clean === 'dehb') return 'adhd';
    if (clean === 'childhood_adhd' || clean === 'childhood-adhd' || clean === 'cocuk-dehb') return 'childhood_adhd';
    if (clean === 'tourette_tic' || clean === 'tourette-tic' || clean === 'tourette-tik') return 'tourette_tic';
    if (clean === 'excoriation' || clean === 'deri-yolma' || clean === 'skin-picking') return 'excoriation';
    if (clean === 'binge_eating' || clean === 'binge-eating' || clean === 'tikinircasina-yeme') return 'binge_eating';
    if (clean === 'postpartum_psychosis' || clean === 'postpartum-psychosis' || clean === 'postpartum-psikoz') return 'postpartum_psychosis';
    if (clean === 'ptsd' || clean === 'travma' || clean === 'tssb' || clean === 'complex_ptsd' || clean === 'acute_stress' || clean === 'adjustment_disorder') return 'ptsd';
    if (clean === 'social_anxiety' || clean === 'social-anxiety' || clean === 'sosyal_fobi' || clean === 'sosyal-kaygi' || clean === 'sosyalfobi') return 'social_anxiety';
    if (clean === 'insomnia' || clean === 'uyku' || clean === 'uykusuzluk' || clean === 'insomni' || clean === 'hypersomnolence' || clean === 'narcolepsy' || clean === 'parasomnias' || clean === 'restless_legs') return 'insomnia';
    if (clean === 'somatization' || clean === 'bedensellestirme' || clean === 'hipokondriazis' || clean === 'hastalik-kaygisi' || clean === 'somatic' || clean === 'illness_anxiety' || clean === 'fnd_conversion' || clean === 'factitious') return 'somatization';
    if (clean === 'schizophrenia' || clean === 'sizofreni' || clean === 'psikoz' || clean === 'schizoaffective' || clean === 'delusional' || clean === 'brief_psychotic' || clean === 'schizophreniform' || clean === 'substance_psychosis' || clean === 'catatonia_syndrome') return 'schizophrenia';
    if (clean === 'eating_disorders' || clean === 'eating-disorders' || clean === 'yeme_bozukluklari' || clean === 'anoreksiya' || clean === 'bulimiya' || clean === 'yeme-bozuklugu' || clean === 'anorexia' || clean === 'bulimia' || clean === 'arfid' || clean === 'pica' || clean === 'rumination_disorder') return 'eating_disorders';
    if (clean === 'burnout' || clean === 'tukenmislik' || clean === 'tukenmislik-sendromu') return 'burnout';
    if (clean === 'addiction' || clean === 'bagimlilik' || clean === 'alkol-bagimliligi' || clean === 'alcohol_use' || clean === 'opioid_use' || clean === 'cannabis_use' || clean === 'stimulant_use' || clean === 'sedative_use' || clean === 'gambling_disorder') return 'addiction';
    if (clean === 'grief' || clean === 'yas' || clean === 'komplike-yas' || clean === 'uzamis-yas' || clean === 'prolonged_grief') return 'grief';
    if (clean === 'borderline' || clean === 'sinir-kisilik' || clean === 'antisocial' || clean === 'narcissistic_pd' || clean === 'paranoid_pd' || clean === 'schizoid_pd' || clean === 'schizotypal_pd' || clean === 'histrionic_pd' || clean === 'avoidant_pd' || clean === 'dependent_pd' || clean === 'ocpd') return 'borderline';
    if (clean === 'specific_phobia' || clean === 'specific-phobia' || clean === 'ozgul-fobi') return 'specific_phobia';
    if (clean === 'agoraphobia' || clean === 'agorafobi') return 'agoraphobia';
    if (clean === 'postpartum' || clean === 'dogum-sonrasi') return 'postpartum';
    if (clean === 'pmdd' || clean === 'pmdb') return 'pmdd';
    if (clean === 'dissociative' || clean === 'dissosiyatif' || clean === 'did' || clean === 'dissociative_amnesia' || clean === 'dpdr') return 'dissociative';
    if (clean === 'bdd' || clean === 'beden-dismorfik') return 'bdd';
    if (clean === 'trichotillomania' || clean === 'trikotillomani') return 'trichotillomania';
    if (clean === 'dementia' || clean === 'demans' || clean === 'alzheimer' || clean === 'alzheimer_ncd' || clean === 'vascular_ncd' || clean === 'lewy_body_ncd' || clean === 'frontotemporal_ncd' || clean === 'mild_ncd' || clean === 'delirium') return 'dementia';
    if (clean === 'autism' || clean === 'otizm' || clean === 'autism_spectrum') return 'autism';
    return 'depression';
  };

  const [activeTab, setActiveTab] = useState<'disorders' | 'symptoms' | 'approaches_info' | 'therapies' | 'meds_faq' | 'emergencies'>(() => {
    if (typeof window !== 'undefined') {
      const qs = new URLSearchParams(window.location.search);
      if (qs.get('term') || qs.get('tab') === 'comparisons' || qs.get('tab') === 'neuroscience') {
        return 'symptoms';
      }
    }
    return getInitialTab(initialTarget);
  });
  const [azSubMode, setAzSubMode] = useState<'encyclopedia' | 'comparisons' | 'neuroscience'>(() => {
    if (typeof window !== 'undefined') {
      const tabParam = new URLSearchParams(window.location.search).get('tab');
      if (tabParam === 'comparisons') return 'comparisons';
      if (tabParam === 'neuroscience') return 'neuroscience';
    }
    return 'encyclopedia';
  });
  const [selectedDisorder, setSelectedDisorder] = useState<DisorderKey>(() =>
    getInitialDisorderKey(initialTarget)
  );
  const getInitialExpandedSlug = (target?: string): string | null => {
    if (typeof window !== 'undefined') {
      const termFromQs = new URLSearchParams(window.location.search).get('term');
      if (termFromQs) return termFromQs;
    }
    if (target && (target.startsWith('belirtiler/') || target.startsWith('symptoms/'))) {
      const prefix = target.startsWith('belirtiler/') ? 'belirtiler/' : 'symptoms/';
      const slug = target.slice(prefix.length).toLowerCase();
      if (!findSymptomByAnySlug(slug)) {
        const expMeta = findExpandedRouteMetaByAnySlug(slug);
        if (expMeta) return expMeta.slug;
      }
    }
    return null;
  };

  const [selectedSymptomSlug, setSelectedSymptomSlug] = useState<string>(() =>
    getInitialSymptomSlug(initialTarget)
  );
  const [selectedExpandedSlug, setSelectedExpandedSlug] = useState<string | null>(() =>
    getInitialExpandedSlug(initialTarget)
  );
  const [expandedTerms, setExpandedTerms] = useState<HydratedEncyclopediaTerm[] | null>(null);
  const [showAllDirectory, setShowAllDirectory] = useState<boolean>(false);
  const [symptomSearchQuery, setSymptomSearchQuery] = useState<string>('');
  const [symptomCategoryFilter, setSymptomCategoryFilter] = useState<'ALL' | PsychiatryAZCategory>('ALL');
  const [symptomTypeFilter, setSymptomTypeFilter] = useState<'ALL' | 'symptom' | 'terminology' | 'treatment'>('ALL');
  const [symptomLetterFilter, setSymptomLetterFilter] = useState<string>('ALL');
  const [expandedAzFaqIndex, setExpandedAzFaqIndex] = useState<number | null>(0);
  const [showAllRelatedClinical, setShowAllRelatedClinical] = useState<boolean>(false);
  const [showAllRelatedSlugs, setShowAllRelatedSlugs] = useState<boolean>(false);

  const isSpecificDisorderDetail =
    activeTab === 'disorders' &&
    Boolean(
      initialTarget &&
        initialTarget !== 'hastaliklar' &&
        initialTarget !== 'disorders' &&
        initialTarget !== 'conditions'
    );
  const isSpecificSymptomDetail =
    activeTab === 'symptoms' &&
    (Boolean(
      initialTarget &&
        (initialTarget.startsWith('belirtiler/') || initialTarget.startsWith('symptoms/'))
    ) ||
      Boolean(selectedExpandedSlug)) &&
    azSubMode === 'encyclopedia';
  const hasDetailH1 = isSpecificDisorderDetail || isSpecificSymptomDetail;

  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);
  const [expandedMythIndex, setExpandedMythIndex] = useState<number | null>(0);
  const [expandedTherapyFaqIndex, setExpandedTherapyFaqIndex] = useState<number | null>(0);
  const [mythCategory, setMythCategory] = useState<string>('ALL');
  const [mythSearchQuery, setMythSearchQuery] = useState<string>('');
  const [copiedMythId, setCopiedMythId] = useState<number | null>(null);
  const [therapyCategory, setTherapyCategory] = useState<string>('ALL');
  const [therapySearchQuery, setTherapySearchQuery] = useState<string>('');

  const hasExpandedLoaded = expandedTerms !== null;

  // Lazy-load and re-hydrate expanded 282 A-Z catalog with cancellation guard across language switches
  useEffect(() => {
    if (activeTab !== 'symptoms' && !selectedExpandedSlug && !hasExpandedLoaded) {
      return;
    }
    let cancelled = false;
    import('../data/psychiatryAZ/expandedAZCatalog')
      .then((mod) => {
        if (!cancelled) {
          setExpandedTerms(mod.getHydratedExpandedTerms(lang));
        }
      })
      .catch(() => {
        // Keep current canonical catalog active if dynamic chunk load fails
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, selectedExpandedSlug, hasExpandedLoaded, lang]);

  useEffect(() => {
    const syncFromUrlOrTarget = () => {
      const qs = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      const urlTerm = qs?.get('term') || null;
      const urlTab = qs?.get('tab');
      if (urlTerm) {
        setActiveTab('symptoms');
        setAzSubMode('encyclopedia');
        setSelectedExpandedSlug(urlTerm);
        return;
      }
      if (urlTab === 'comparisons' || urlTab === 'neuroscience') {
        setActiveTab('symptoms');
        setAzSubMode(urlTab);
        setSelectedExpandedSlug(null);
        return;
      }
      setAzSubMode('encyclopedia');
      setActiveTab(getInitialTab(initialTarget));
      if (
        initialTarget &&
        (initialTarget === 'belirtiler' ||
          initialTarget === 'symptoms' ||
          initialTarget.startsWith('belirtiler/') ||
          initialTarget.startsWith('symptoms/'))
      ) {
        const expSlug = getInitialExpandedSlug(initialTarget);
        if (expSlug) {
          setSelectedExpandedSlug(expSlug);
        } else {
          setSelectedExpandedSlug(null);
          setSelectedSymptomSlug(getInitialSymptomSlug(initialTarget));
        }
      } else if (
        initialTarget &&
        initialTarget !== 'hastaliklar' &&
        initialTarget !== 'disorders' &&
        initialTarget !== 'conditions'
      ) {
        setSelectedExpandedSlug(null);
        setSelectedDisorder(getInitialDisorderKey(initialTarget));
      }
    };

    syncFromUrlOrTarget();
    window.addEventListener('trp:az-query-change', syncFromUrlOrTarget);
    return () => window.removeEventListener('trp:az-query-change', syncFromUrlOrTarget);
  }, [initialTarget]);

  const handleSelectTab = (tab: 'disorders' | 'symptoms' | 'approaches_info' | 'therapies' | 'meds_faq' | 'emergencies') => {
    setActiveTab(tab);
    setSelectedExpandedSlug(null);
    if (tab === 'symptoms') {
      setAzSubMode('encyclopedia');
    }
    let target = 'hastaliklar';
    if (tab === 'disorders') target = selectedDisorder;
    else if (tab === 'symptoms') {
      const activeTerm = COMMON_SYMPTOMS_DATA.find(s => s.slug === selectedSymptomSlug) || COMMON_SYMPTOMS_DATA[0];
      target = `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(activeTerm, lang)}`;
    }
    else if (tab === 'approaches_info') target = isEn ? 'facts-myths' : 'yaklasimlar-ve-bilgiler';
    else if (tab === 'therapies') target = isEn ? 'therapies' : 'terapiler';
    else if (tab === 'meds_faq') target = isEn ? 'medications-faq' : 'ilaclar-sss';
    else if (tab === 'emergencies') target = isEn ? 'emergency' : 'acil-durumlar';

    const route: RouteState = { portal: 'patient', targetId: target, lang };
    onSyncTarget?.(target);
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
      }
    }
  };

  const handleSelectDisorder = (key: DisorderKey) => {
    setSelectedDisorder(key);
    setSelectedExpandedSlug(null);
    setShowAllRelatedClinical(false);
    const route: RouteState = { portal: 'patient', targetId: key, lang };
    onSyncTarget?.(key);
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
  };

  const handleSelectSymptom = (term: CommonSymptomTerm | HydratedEncyclopediaTerm) => {
    setShowAllRelatedSlugs(false);
    if ('enSlug' in term) {
      const localizedSlug = isEn ? term.enSlug : term.slug;
      const nextTarget = `${isEn ? 'symptoms' : 'belirtiler'}/${localizedSlug}`;
      setSelectedExpandedSlug(localizedSlug);
      setExpandedAzFaqIndex(0);
      const route: RouteState = {
        portal: 'patient',
        targetId: nextTarget,
        lang
      };
      onSyncTarget?.(nextTarget);
      updateRouteUrl(route, true);
      syncSeoMetadata(route);
      return;
    }

    setSelectedExpandedSlug(null);
    setSelectedSymptomSlug(term.slug);
    setExpandedAzFaqIndex(0);
    const nextTarget = `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(term, lang)}`;
    const route: RouteState = {
      portal: 'patient',
      targetId: nextTarget,
      lang
    };
    onSyncTarget?.(nextTarget);
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
  };

  const activeExpandedTerm = useMemo<HydratedEncyclopediaTerm | null>(() => {
    if (!selectedExpandedSlug || !expandedTerms) return null;
    const clean = selectedExpandedSlug.toLowerCase();
    const resolvedMeta = findExpandedRouteMetaByAnySlug(clean);
    const canonicalSlug = resolvedMeta ? resolvedMeta.slug.toLowerCase() : clean;
    return (
      expandedTerms.find(
        (t) =>
          t.slug.toLowerCase() === canonicalSlug ||
          t.slug.toLowerCase() === clean ||
          t.enSlug.toLowerCase() === clean
      ) || null
    );
  }, [selectedExpandedSlug, expandedTerms]);

  const pendingExpandedMeta = useMemo(
    () =>
      selectedExpandedSlug && !activeExpandedTerm
        ? findExpandedRouteMetaByAnySlug(selectedExpandedSlug)
        : undefined,
    [selectedExpandedSlug, activeExpandedTerm]
  );

  // Synchronize clean standalone URL and SEO metadata (including editorial noindex status) across language switches
  useEffect(() => {
    if (activeTab === 'symptoms' && activeExpandedTerm) {
      const localizedSlug = isEn ? activeExpandedTerm.enSlug : activeExpandedTerm.slug;
      const nextTarget = `${isEn ? 'symptoms' : 'belirtiler'}/${localizedSlug}`;
      const route: RouteState = {
        portal: 'patient',
        targetId: nextTarget,
        lang
      };
      const expectedPath = getRoutePath(route.portal, route.section, route.targetId, lang);
      try {
        if (window.location.pathname !== expectedPath || window.location.search) {
          updateRouteUrl(route, true);
        }
      } catch {
        // ignore
      }
      onSyncTarget?.(nextTarget);
      syncSeoMetadata(route);
    }
  }, [activeTab, activeExpandedTerm, isEn, lang]);

  const rawActiveSymptom = useMemo(
    () => COMMON_SYMPTOMS_DATA.find(s => s.slug === selectedSymptomSlug) || COMMON_SYMPTOMS_DATA[0],
    [selectedSymptomSlug]
  );

  const localizedCanonicalSymptom = useMemo(
    () => getLocalizedSymptom(rawActiveSymptom, lang),
    [rawActiveSymptom, lang]
  );

  const activeSymptom: CommonSymptomTerm | HydratedEncyclopediaTerm =
    activeExpandedTerm || localizedCanonicalSymptom;

  const activeSymptomEn = useMemo(
    () => getEnglishSymptomView(rawActiveSymptom),
    [rawActiveSymptom]
  );

  const activeLetterGroups = isEn ? EN_LETTER_GROUPS : AZ_LETTER_GROUPS;

  const allEncyclopediaEntries: (CommonSymptomTerm | HydratedEncyclopediaTerm)[] = useMemo(() => {
    if (!expandedTerms || expandedTerms.length === 0) return COMMON_SYMPTOMS_DATA;
    return [...COMMON_SYMPTOMS_DATA, ...expandedTerms];
  }, [expandedTerms]);

  const filteredSymptoms = useMemo(() => {
    const q = normalizeTrSearch(symptomSearchQuery);
    const letterObj = activeLetterGroups.find(l => l.id === symptomLetterFilter);
    return allEncyclopediaEntries.filter(item => {
      const isExpandedItem = 'enSlug' in item;
      const itemLabelEn = isExpandedItem ? item.englishLabel : getEnglishSymptomView(item).label;
      const itemCatEn = isExpandedItem ? (ENGLISH_AZ_CATEGORIES[item.category] || item.category) : getEnglishSymptomView(item).categoryEn;
      const itemShortEn = isExpandedItem ? item.englishShortAnswer : getEnglishSymptomView(item).shortAnswer;

      if (symptomCategoryFilter !== 'ALL' && item.category !== symptomCategoryFilter) return false;
      if (symptomTypeFilter === 'symptom' && item.entryType !== 'symptom') return false;
      if (symptomTypeFilter === 'terminology' && item.entryType !== 'phenomenon' && item.entryType !== 'syndrome') return false;
      if (symptomTypeFilter === 'treatment' && item.entryType !== 'treatment') return false;
      if (letterObj && letterObj.id !== 'ALL') {
        const displayForLetter = cleanAZSortKey(isEn ? itemLabelEn : item.label, isEn);
        const firstChar = displayForLetter.charAt(0).toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR');
        if (!letterObj.chars.some(ch => ch.toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR') === firstChar)) return false;
      }
      if (q) {
        const extraSearch = isExpandedItem ? [...item.searchQueries, ...item.englishLaySynonyms] : [];
        const existing20 = getExisting20ForAzSlug(item.slug);
        const relatedRare = getRare25CrossLinksForAzSlug(item.slug);
        const haystack = [
          item.label,
          item.medicalTerm,
          item.englishTerm,
          item.category,
          item.shortAnswer,
          itemLabelEn,
          itemCatEn,
          itemShortEn,
          ...item.laySynonyms,
          ...extraSearch,
          ...(existing20
            ? [
                existing20.plainLanguageQueryTr,
                existing20.plainLanguageQueryEn,
                existing20.titleTr,
                existing20.titleEn
              ]
            : []),
          ...relatedRare.flatMap((c) => [c.name.tr, c.name.en, ...c.searchIntentsTr, ...c.searchIntentsEn])
        ]
          .map(normalizeTrSearch)
          .join(' ');
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allEncyclopediaEntries, symptomSearchQuery, symptomCategoryFilter, symptomTypeFilter, symptomLetterFilter, isEn, activeLetterGroups]);

  const groupedEncyclopediaEntries = useMemo(() => {
    const locale = isEn ? 'en-US' : 'tr-TR';
    const getSortTitle = (item: CommonSymptomTerm | HydratedEncyclopediaTerm) => {
      const isExpandedItem = 'enSlug' in item;
      const raw = isExpandedItem
        ? (isEn ? item.englishLabel : item.label)
        : (isEn ? getEnglishSymptomView(item).label : item.label);
      return cleanAZSortKey(raw, isEn);
    };

    const sorted = [...filteredSymptoms].sort((a, b) =>
      getSortTitle(a).localeCompare(getSortTitle(b), locale)
    );
    const shouldShowAll =
      showAllDirectory ||
      Boolean(symptomSearchQuery) ||
      symptomCategoryFilter !== 'ALL' ||
      symptomTypeFilter !== 'ALL' ||
      symptomLetterFilter !== 'ALL';
    const visible = shouldShowAll ? sorted : sorted.slice(0, 64);

    const map = new Map<string, (CommonSymptomTerm | HydratedEncyclopediaTerm)[]>();
    for (const item of visible) {
      const letter = getSortTitle(item).charAt(0).toLocaleUpperCase(locale);
      if (!letter || !/^[A-ZÇĞİÖŞÜ]$/.test(letter)) continue;
      if (!map.has(letter)) {
        map.set(letter, []);
      }
      map.get(letter)!.push(item);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], locale));
  }, [
    filteredSymptoms,
    showAllDirectory,
    symptomSearchQuery,
    symptomCategoryFilter,
    symptomTypeFilter,
    symptomLetterFilter,
    isEn
  ]);

  const currentDisorder = useMemo(() => {
    const base = DISORDERS_PATIENT_DATA[selectedDisorder] || DISORDERS_PATIENT_DATA.depression;
    const reg = findPatientGuideBySlugOrKey(base.key);
    const derivedIsDraft = reg ? !reg.isIndexable : Boolean(base.isDraft);
    const derivedReview = reg ? reg.clinicalReviewStatus : base.clinicalReviewStatus;
    const safeBase = {
      ...base,
      symptomsEmotions: Array.isArray(base.symptomsEmotions) ? base.symptomsEmotions : [],
      symptomsBody: Array.isArray(base.symptomsBody) ? base.symptomsBody : [],
      symptomsMind: Array.isArray(base.symptomsMind) ? base.symptomsMind : [],
      causes: Array.isArray(base.causes) ? base.causes : [],
      treatments: {
        therapy: base.treatments?.therapy ?? '',
        meds: base.treatments?.meds ?? '',
        lifestyle: base.treatments?.lifestyle ?? ''
      },
      familyGuide: {
        whatToSay: Array.isArray(base.familyGuide?.whatToSay) ? base.familyGuide.whatToSay : [],
        whatNotToSay: Array.isArray(base.familyGuide?.whatNotToSay) ? base.familyGuide.whatNotToSay : []
      },
      faqs: Array.isArray(base.faqs) ? base.faqs : [],
      isDraft: derivedIsDraft,
      clinicalReviewStatus: derivedReview
    };
    if (!isEn) {
      return safeBase;
    }
    const enGuide = ENGLISH_DISORDER_GUIDES[base.key];
    if (!enGuide) {
      return safeBase;
    }
    return {
      ...safeBase,
      ...enGuide,
      key: safeBase.key,
      slug: safeBase.slug,
      isDraft: derivedIsDraft,
      contentStatus: safeBase.contentStatus,
      clinicalReviewStatus: derivedReview,
      clinicalDisorderIds: safeBase.clinicalDisorderIds,
      sources: safeBase.sources,
      symptomsEmotions: Array.isArray(enGuide.symptomsEmotions) ? enGuide.symptomsEmotions : safeBase.symptomsEmotions,
      symptomsBody: Array.isArray(enGuide.symptomsBody) ? enGuide.symptomsBody : safeBase.symptomsBody,
      symptomsMind: Array.isArray(enGuide.symptomsMind) ? enGuide.symptomsMind : safeBase.symptomsMind,
      causes: Array.isArray(enGuide.causes) ? enGuide.causes : safeBase.causes,
      treatments: {
        therapy: enGuide.treatments?.therapy ?? safeBase.treatments.therapy,
        meds: enGuide.treatments?.meds ?? safeBase.treatments.meds,
        lifestyle: enGuide.treatments?.lifestyle ?? safeBase.treatments.lifestyle
      },
      familyGuide: {
        whatToSay: Array.isArray(enGuide.familyGuide?.whatToSay)
          ? enGuide.familyGuide.whatToSay
          : safeBase.familyGuide.whatToSay,
        whatNotToSay: Array.isArray(enGuide.familyGuide?.whatNotToSay)
          ? enGuide.familyGuide.whatNotToSay
          : safeBase.familyGuide.whatNotToSay
      },
      faqs: Array.isArray(enGuide.faqs) ? enGuide.faqs : safeBase.faqs
    };
  }, [selectedDisorder, isEn]);

  const patientTopicsList = useMemo(
    () =>
      Object.values(DISORDERS_PATIENT_DATA).map((d) => {
        const reg = findPatientGuideBySlugOrKey(d.key);
        return reg
          ? {
              ...d,
              isDraft: !reg.isIndexable,
              clinicalReviewStatus: reg.clinicalReviewStatus
            }
          : d;
      }),
    []
  );

  const requestedClinicalDisorder = useMemo(() => {
    if (!initialTarget) return undefined;
    return DISORDERS_DATA.find(d => d.id.toLowerCase() === initialTarget.toLowerCase());
  }, [initialTarget]);

  // 12 Evidenced-Based Humanized Mental Health Myths & Truths
  const mythsData = [
    {
      id: 1,
      category: 'İlaçlar',
      myth: '“Psikiyatri ilaçları insanı uyuşturur, bağımlı yapar ve kişiliğini bozar.”',
      truth: 'Antidepresanlar ve duygudurum dengeleyiciler bağımlılık, madde arama davranışı veya tolerans yaratmaz. Tedavi kişiliği değiştirmez; hastalığın yarattığı yoğun çökkünlük ve kaygı sisini kaldırarak kişinin doğal üretkenliğini geri kazandırır.',
      doctorNote: 'İlaç aniden kesildiğinde görülebilen baş dönmesi ve huzursuzluk bağımlılık değil, kesilme sendromudur. Hekim kontrolünde kademeli (tapering) azaltıldığında bu risk ve şiddet en aza indirilir.',
      source: 'Türkiye Psikiyatri Derneği (TPD) & Maudsley Prescribing Guidelines (14th Ed.)'
    },
    {
      id: 2,
      category: 'Hastalıklar & Tanı',
      myth: '“Depresyon ya da kaygı hastalık değildir; kafaya takmazsan, tatile gidersen veya iradeni kullanırsan geçer.”',
      truth: 'Depresyon ve anksiyete, beyindeki nöral devrelerin, sinir ileticilerinin (serotonin, dopamin, noradrenalin) ve stres hormonlarının etkilendiği somut biyolojik tablolardır. Kırık bir bacağı olana "iradenle koş" denilemeyeceği gibi, depresyondaki bir insana da "iradenle neşelen" demek bilim dışıdır.',
      doctorNote: 'Yardım aramak zayıflık veya iradesizlik değil; sağlığınızı geri kazanmak için atılmış en bilinçli ve olgun adımdır.',
      source: 'Dünya Sağlık Örgütü (WHO) World Mental Health Report & APA Guidelines'
    },
    {
      id: 3,
      category: 'İlaçlar',
      myth: '“Kendimi iyi hissettiğim gün ilacı hemen bırakabilirim; içmeye devam edersem bünyem alışır.”',
      truth: 'Kendinizi iyi hissetmeniz tedavinin işe yaradığını gösterir. Ancak iyilik halinin kalıcılaşması için belirtiler geçtikten sonra hekim önerisiyle genellikle en az 6-9 ay "koruyucu tedavi" sürdürülür; ilacı erken kesmek hastalığın tekrarlama (nüks) riskini belirgin ölçüde artırır.',
      doctorNote: 'İlacı bırakma kararı mutlaka sizi takip eden hekimle birlikte, doz yavaş yavaş azaltılarak planlanmalıdır.',
      source: 'TPD Depresyon Sağaltım Kılavuzu & CANMAT Depression Guidelines'
    },
    {
      id: 4,
      category: 'Hastalıklar & Tanı',
      myth: '“Panik atak sırasında kalp krizi geçirebilirim, nefesim yetmeyip ölebilirim ya da aklımı kaçırabilirim.”',
      truth: 'Bilinen ve tıbbi olarak değerlendirilmiş panik atak son derece korkutucu hissettirse de sempatik alarm yanıtıdır; doğrudan kalp durmasına, felce veya delirmeye yol açmaz. Beden genellikle 10-20 dakika içinde alarmı yatıştırır. Ancak ilk kez yaşanıyorsa veya göğüs ağrısı/bayılma eşlik ediyorsa acil tıbbi dışlama şarttır.',
      doctorNote: 'Atak anında zorlamadan rahat ve yavaş nefes alıp verin; baş dönmesi olursa hemen güvenli bir yere oturun veya uzanın.',
      source: 'American Psychiatric Association (APA) Practice Guideline for Panic Disorder'
    },
    {
      id: 5,
      category: 'Toplum & Ön Yargı',
      myth: '“Psikiyatriye gidersem adıma sicil kaydı açılır, deli yaftası yerim ve işe girmem engellenir.”',
      truth: 'Tıbbi veriler KVKK ve hekimlik meslek etiği kurallarıyla en üst düzeyde korunan kişisel sağlık verileridir. Psikiyatriye gitmek adli bir sabıka kaydı oluşturmaz. Rutin muayeneler tıpkı dahiliye veya kardiyoloji muayenesi gibi bireyin yasal sağlık hakkıdır.',
      doctorNote: 'Toplumdaki asılsız dedikodular insanların ortalama 4 ila 7 yıl boyunca sessizce acı çekmesine yol açmaktadır. Sağlığınızı kulaktan dolma korkularla ertelemeyin.',
      source: 'Türk Tabipleri Birliği (TTB) Hekimlik Meslek Etiği & T.C. Sağlık Bakanlığı Veri Güvenliği Yönetmeliği'
    },
    {
      id: 6,
      category: 'İlaçlar',
      myth: '“Antidepresan alırsam robot gibi olurum; ne sevinç duyabilirim ne de üzüntü.”',
      truth: 'Antidepresanların amacı duyguları yok etmek veya bireyi robotlaştırmak değildir; yoğun acı ve umutsuzluk döngüsünü kırmaktır. Bununla birlikte, özellikle yüksek doz SSRI kullanan bazı bireylerde geçici bir "duygusal küntleşme" (ne tam gülebilme ne de ağlayabilme hissi) görülebilir. Bu durum kalıcı değildir; hekiminize danıştığınızda doz azaltımı veya farklı mekanizmalı bir ilaca geçişle kolayca çözülür.',
      doctorNote: 'Tedavi sürecinde hissettiğiniz duygusal yassılaşmayı hekiminize açıkça iletiniz; doz ve ilaç seçimi kişiye özel hassasiyetle uyarlanır.',
      source: 'British Association for Psychopharmacology (BAP) Evidence-based Guidelines'
    },
    {
      id: 7,
      category: 'İlaçlar',
      myth: '“Bir kere psikiyatri ilacı içmeye başladın mı bir daha asla kurtulamazsın, ömür boyu içersin.”',
      truth: 'Depresyon, anksiyete, panik atak ve travma gibi durumlarda vakaların büyük çoğunluğunda tedavi süresi belirlidir (genellikle 6 ila 12 ay). Tedavi tamamlandığında ilaç güvenle kesilir. Yalnızca bipolar bozukluk ve şizofreni gibi biyolojik tablolarda diyabet veya tansiyon hastalarının ilaç kullanması gibi koruyucu tedavi uzun sürer.',
      doctorNote: 'İlaç bir ömürlük ceza değil; fırtınalı bir denizde kıyıya güvenle yanaşmanızı sağlayan bir can simididir.',
      source: 'NICE (National Institute for Health and Care Excellence) Clinical Guidelines'
    },
    {
      id: 8,
      category: 'Terapi & Destek',
      myth: '“Psikoterapi sadece dertleşmekten ibarettir; konuşarak beyin kimyası mı düzelir?”',
      truth: 'Bilişsel Davranışçı Terapi (BDT) ve EMDR gibi bilimsel terapiler sıradan bir arkadaş sohbeti değildir. Fonksiyonel beyin MR çalışmaları, terapinin beyinde yeni sinir ağları oluşturduğunu (nöroplastisite) ve prefrontal korteksi güçlendirerek en az ilaç kadar biyolojik düzeyde değişim yarattığını göstermiştir.',
      doctorNote: 'Hafif ve orta düzey durumlarda terapi tek başına tam iyileşme sağlayabilir; şiddetli tablolarda ise ilaçla birleştiğinde en kalıcı başarıyı sunar.',
      source: 'American Psychological Association (APA Div 12) & Lancet Psychiatry'
    },
    {
      id: 9,
      category: 'Hastalıklar & Tanı',
      myth: '“Çocukta DEHB ya da depresyon olmaz; hepsi disiplinsizlikten ve şımarıklıktan kaynaklanıyor.”',
      truth: 'Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB) %70-80 oranında genetik geçişli nörogelişimsel bir tablodur. Çocukların odaklanamaması veya yerinde duramaması onların isteyerek yaptığı bir yaramazlık değil, beyindeki ön bölgenin dikkat filtreleme sisteminin farklı çalışmasıdır.',
      doctorNote: 'DEHB\'li bir çocuğu cezalandırmak veya tembel olarak etiketlemek özgüvenini yıkar. Bilimsel destekle bu çocuklar olağanüstü yaratıcı ve başarılı olabilirler.',
      source: 'Türkiye Çocuk ve Genç Psikiyatrisi Derneği (ÇOGEPDER) & AACAP Practice Parameters'
    },
    {
      id: 10,
      category: 'Toplum & Ön Yargı',
      myth: '“Bipolar veya şizofreni tanısı alan biri asla normal bir hayat süremez, çalışamaz ve evlenemez.”',
      truth: 'Modern tıpta yeni nesil koruyucu tedaviler, Lityum ve psikososyal destekle bipolar ve psikoz hastalarının büyük bölümü mesleklerini sürdürmekte, üniversite bitirmekte ve mutlu evlilikler yapmaktadır. Tıpta amaç hastalığı susturup bireyin üretken, doyumlu ve bağımsız bir yaşam kurmasıdır.',
      doctorNote: 'Tedaviye düzenli devam eden bir hastanın toplum için hiçbir tehlikesi yoktur; tehlikeli olan önyargılar ve dışlanmadır.',
      source: 'WHO Mental Health Action Plan & APA Practice Guidelines'
    },
    {
      id: 11,
      category: 'Toplum & Ön Yargı',
      myth: '“Psikolojik sorun yaşamak zayıf karakterli, kırılgan veya inancı zayıf insanların başına gelir.”',
      truth: 'Ruhsal rahatsızlıklar bir karakter kusuru ya da manevi zafiyet değildir. Grip bir virüsten, tansiyon damar direncinden nasıl kaynaklanıyorsa; depresyon da genetik hassasiyet, biyokimyasal dengeler ve ağır hayat yüklerinin birleşmesiyle ortaya çıkar. Dünyanın en dayanıklı liderleri ve sporcuları da bu süreçleri yaşamıştır.',
      doctorNote: 'Bir insanın kendi acısını fark edip yardım istemesi acizlik değil, yüksek bir içgörü ve gerçek bir cesaret göstergesidir.',
      source: 'Harvard Health Publishing - Understanding Depression'
    },
    {
      id: 12,
      category: 'İlaçlar',
      myth: '“Aktardan alınan bitkisel kürler ve çaylar doğaldır, yan etkisi yoktur ve ilaçtan çok daha iyidir.”',
      truth: 'Doğada bulunan her madde zararsız değildir. Kontrolsüz kullanılan bitkisel karışımlar (örneğin Sarı Kantaron - St. John’s Wort) karaciğeri yorabilir ve kullanılan diğer ilaçlarla ölümcül olabilecek etkileşimlere girebilir. Psikiyatri ilaçları ise dozu mikrogram seviyesine kadar hesaplanmış, binlerce klinik deneyle güvenliği onaylanmış maddelerdir.',
      doctorNote: 'Kullandığınız herhangi bir bitkisel çay veya takviyeyi hekiminize mutlaka söyleyiniz; "doğal" kelimesi tıpta "yan etkisiz" anlamına gelmez.',
      source: 'U.S. Food and Drug Administration (FDA) & EMA Herbal Safety Guidance'
    }
  ];

  const activeMythsData = useMemo(() => {
    return isEn ? ENGLISH_MYTHS_DATA : mythsData;
  }, [isEn]);

  const filteredMyths = useMemo(() => {
    return activeMythsData.filter(m => {
      if (mythCategory !== 'ALL' && m.category !== mythCategory) return false;
      if (mythSearchQuery.trim()) {
        const q = mythSearchQuery.toLowerCase().trim();
        const inMyth = m.myth.toLowerCase().includes(q);
        const inTruth = m.truth.toLowerCase().includes(q);
        const inNote = m.doctorNote.toLowerCase().includes(q);
        const inSource = m.source.toLowerCase().includes(q);
        if (!inMyth && !inTruth && !inNote && !inSource) return false;
      }
      return true;
    });
  }, [activeMythsData, mythCategory, mythSearchQuery]);

  const activeTherapiesList = useMemo(() => {
    return THERAPIES_DATA.map((t) => {
      if (!isEn) return t;
      const enT = ENGLISH_THERAPIES_DATA[t.id];
      return enT
        ? {
            ...t,
            code: enT.code,
            name: enT.name,
            categoryLabel: enT.categoryLabel,
            summary: enT.summary,
            bestFor: enT.bestFor,
            sessionInfo: enT.sessionInfo
          }
        : t;
    });
  }, [isEn]);

  const filteredTherapies = useMemo(() => {
    return activeTherapiesList.filter((t) => {
      if (therapyCategory !== 'ALL' && t.category !== therapyCategory) return false;
      if (therapySearchQuery.trim()) {
        const q = therapySearchQuery.toLowerCase().trim();
        const matchName = t.name.toLowerCase().includes(q);
        const matchCode = t.code.toLowerCase().includes(q);
        const matchSummary = t.summary.toLowerCase().includes(q);
        const matchBestFor = t.bestFor.some((b) => b.toLowerCase().includes(q));
        if (!matchName && !matchCode && !matchSummary && !matchBestFor) return false;
      }
      return true;
    });
  }, [activeTherapiesList, therapyCategory, therapySearchQuery]);

  const handleCopyMyth = async (m: (typeof mythsData)[0]) => {
    const text = isEn
      ? `Myth: ${m.myth}\n\nScientific Fact: ${m.truth}\n\nClinician Note: ${m.doctorNote}\nSource: ${m.source}\nNote: Educational summary only; not a personal medical diagnosis or prescription.`
      : `Yanlış: ${m.myth}\n\nİşin Doğrusu: ${m.truth}\n\nHekim Notu: ${m.doctorNote}\nKaynak: ${m.source}\nNot: Eğitim ve bilgilendirme özetidir; tıbbi tanı veya reçete yerine geçmez.`;
    await copyToClipboard(text);
    setCopiedMythId(m.id);
    setTimeout(() => setCopiedMythId(null), 2500);
  };

  // Common Medication FAQs
  // Common Medication FAQs (Accurate, Evidence-Based, Editorial)
  const medicationFaqs = [
    {
      q: 'Antidepresanlar bağımlılık yapar mı?',
      a: 'Hayır. Antidepresanlar, antipsikotikler ve duygudurum dengeleyiciler aşerme veya öfori arama ile giden tipik madde bağımlılığı örüntüsü oluşturmaz. İlaç aniden kesildiğinde görülebilen baş dönmesi, elektrik çarpması hissi veya huzursuzluk fizyolojik uyum tepkisidir (kesilme sendromu). Hekim kontrolünde haftalara yayılarak kademeli azaltıldığında bu belirtiler belirgin biçimde hafifletilir.'
    },
    {
      q: 'Psikiyatri ilaçları ne kadar sürede etki göstermeye başlar?',
      a: 'Tüm ilaçların etki süresi aynı değildir. Örneğin uyku düzenleyiciler ve anksiyolitikler ilk saatlerde, dikkat eksikliği ilaçları (stimülanlar) aynı gün etkisini gösterirken; antidepresanların klinik belirtilerde belirgin düzelme sağlaması genellikle 2 ila 6 hafta sürer. İlk günlerde görülebilen hafif uyum belirtileri (mide bulantısı, baş ağrısı) sıklıkla 1-2 haftada yatışır.'
    },
    {
      q: 'Antidepresanlar duygusal küntleşmeye (hissizleşmeye) neden olur mu?',
      a: 'Her hastada görülmemekle birlikte, özellikle yüksek doz SSRI kullanan bazı bireylerde hem aşırı kederi hem de sevinç hissini törpüleyen bir "duygusal düzleşme" veya küntleşme hissi gelişebilir. Bu kalıcı bir kişilik değişimi değildir. Hekiminize bildirdiğinizde doz azaltımı, etken madde değişimi (örn. bupropion, vortioksetin gibi) veya tedaviye ekleme stratejileriyle sorun giderilebilir.'
    },
    {
      q: 'Bir doz ilacımı almayı unutursam ne yapmalıyım?',
      a: 'Unuttuğunuz dozu hatırlar hatırlamaz alınız. Ancak bir sonraki olağan dozunuzun saati yaklaşmışsa (örneğin günün yarısından fazlası geçmişse) unuttuğunuz dozu atlayınız ve normal takviminize devam ediniz. Unutulan dozu telafi etmek için çift doz almayınız.'
    },
    {
      q: 'Cinsel isteksizlik veya orgazm güçlüğü yaşarsam ne yapmalıyım?',
      a: 'SSRI ve SNRI grubu antidepresanlarda cinsel istekte azalma veya orgazm gecikmesi sık rastlanan ve iyi bilinen yan etkilerdendir. Bu durum geri dönüşümlüdür ve organ hasarı yaratmaz. İlacı kendi kendinize kesmek yerine durumu hekiminizle paylaşınız; doz optimizasyonu, cinsel yan etki profili nötr olan moleküllere geçiş veya hekim önerisiyle doz zamanlaması ayarlamalarıyla bu yan etki başarıyla yönetilir.'
    },
    {
      q: 'Psikiyatrik ilaç tedavisi ne kadar sürmelidir?',
      a: 'Tedavi süresi tanıya ve atak sayısına göre belirlenir. İlk majör depresyon veya panik bozukluk epizodunda, hasta tamamen iyileştikten sonra nüksü önlemek için koruyucu tedavi genellikle 6 ila 9 ay sürdürülür. Tekrarlayan ataklarda veya bipolar bozukluk, şizofreni gibi biyolojik koruyuculuğun temel olduğu tablolarda koruyucu tedavi süresi hekim tarafından daha uzun vadeli planlanır.'
    },
    {
      q: 'İlaç güvenli şekilde nasıl bırakılır?',
      a: 'İlaçlar hekim değerlendirmesi olmadan "kendimi iyi hissediyorum" diyerek aniden kesilmemelidir. Güvenli kesilme, sizi takip eden hekimin belirleyeceği takvimle haftalara veya aylara yayılarak dozun kademeli azaltılması (tapering) ile yapılır. Bu yöntem kesilme belirtilerini azaltır ve nüks riskini izlemeyi kolaylaştırır.'
    },
    {
      q: 'Psikiyatri ilaçları kilo aldırır mı?',
      a: 'Her psikiyatri ilacı kilo aldırmaz. Bazı ilaçlar iştah artışına yol açabilirken, bazı moleküller tamamen kilo açısından nötrdür ya da iştahı baskılayabilir. Kilo kontrolü veya metabolik hassasiyetiniz varsa hekiminizle önceden paylaşarak kilo nötr bir tedavi alternatifi seçebilirsiniz.'
    },
    {
      q: 'İlaç kullanırken alkol tüketebilir miyim?',
      a: 'Psikiyatri ilaçları merkezi sinir sistemini düzenler; alkol ise beyin kimyasını baskılar. Birlikte tüketildiğinde sedasyon, dikkat kaybı, ertesi gün yoğunlaşan kaygı ve çökkünlük görülebilir; ayrıca karaciğer yükünü artırır. Bu nedenle tedavi sürecinde alkol alınmaması önerilir.'
    },
    {
      q: 'Hafif ve orta düzey durumlarda terapi mi yoksa ilaç mı daha etkilidir?',
      a: 'Hafif ve orta düzey depresyon ile anksiyete bozukluklarında kanıta dayalı BDT tek başına ilaç kadar etkilidir ve nüksleri önlemede uzun vadeli koruma sağlar. Ancak şiddetli tablolarda, bipolar bozuklukta ve psikotik durumlarda farmakoterapi vazgeçilmez temel basamaktır. Klinik kılavuzlar iki yaklaşımın birbirini tamamladığını belirtir.'
    }
  ];
  const activeMedicationFaqs = isEn ? ENGLISH_MEDICATION_FAQS : medicationFaqs;

  const requestedClinicalMeta = useMemo(() => {
    if (!requestedClinicalDisorder) return null;
    if (!isEn) {
      return {
        category: requestedClinicalDisorder.category,
        name: requestedClinicalDisorder.name,
        summary: requestedClinicalDisorder.summary
      };
    }
    const enDis = ENGLISH_DISORDER_NAMES[requestedClinicalDisorder.id];
    return {
      category: enDis ? enDis.category : requestedClinicalDisorder.category,
      name: enDis ? enDis.name : requestedClinicalDisorder.name,
      summary: ENGLISH_DISORDER_GUIDES[selectedDisorder]?.warmIntro || requestedClinicalDisorder.summary
    };
  }, [requestedClinicalDisorder, isEn, selectedDisorder]);

  return (
    <div className="w-full space-y-6 pb-8">
      {/* Breadcrumb */}
      <nav aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'} className="flex items-center gap-1.5 text-xs text-[#4E616E]">
        <button
          type="button"
          onClick={() => onNavigateHome?.()}
          className="hover:text-[#1B2A41] transition-colors cursor-pointer"
        >
          {isEn ? 'Home' : 'Ana Sayfa'}
        </button>
        <span className="text-[#AAB7C4]">›</span>
        <span className="font-medium text-[#0F1C2E]">
          {isEn ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri'}
        </span>
      </nav>

      {/* Editorial Header + Primary Navigation Tabs */}
      <header className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'PATIENT & FAMILY EDUCATION CENTER' : 'HASTA & AİLE BİLGİLENDİRME MERKEZİ'}
            </span>
            {hasDetailH1 ? (
              <p className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E] leading-tight">
                {isEn ? 'Mental Health Information Portal' : 'Ruh Sağlığı Bilgilendirme Portalı'}
              </p>
            ) : (
              <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E] leading-tight">
                {isEn ? 'Mental Health Information Portal' : 'Ruh Sağlığı Bilgilendirme Portalı'}
              </h1>
            )}
          </div>

          <button
            type="button"
            onClick={onSwitchToProfessional}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <Stethoscope className="w-4 h-4 text-[#1B2A41]" />
            <span>{isEn ? 'Portal for Clinicians' : 'Hekimler İçin Portal'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
          </button>
        </div>

        {/* Primary Navigation Tabs */}
        <nav
          aria-label={isEn ? 'Patient Guide Sections' : 'Bireysel Rehber Bölümleri'}
          className="pt-3.5 border-t border-[#D5DEE7] flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none"
        >
          {[
            {
              id: 'disorders',
              href: getRoutePath('patient', undefined, isEn ? 'conditions' : 'hastaliklar', lang),
              label: isEn ? 'Conditions & Symptoms' : 'Hastalıklar & Belirtiler',
              icon: <BookOpen className="w-3.5 h-3.5" />
            },
            {
              id: 'symptoms',
              href: getRoutePath('patient', undefined, isEn ? 'symptoms' : 'belirtiler', lang),
              label: isEn ? 'Symptoms & Psychiatry A–Z' : 'Belirtiler & Psikiyatri A–Z',
              icon: <Activity className="w-3.5 h-3.5" />
            },
            {
              id: 'therapies',
              href: getRoutePath('patient', undefined, isEn ? 'therapies' : 'terapiler', lang),
              label: isEn ? 'Psychotherapy Approaches' : 'Terapiler Hakkında',
              icon: <Brain className="w-3.5 h-3.5" />
            },
            {
              id: 'meds_faq',
              href: getRoutePath('patient', undefined, isEn ? 'medications-faq' : 'ilaclar-sss', lang),
              label: isEn ? 'Medication FAQs' : 'İlaçlar Sıkça Sorulanlar',
              icon: <HelpCircle className="w-3.5 h-3.5" />
            },
            {
              id: 'approaches_info',
              href: getRoutePath('patient', undefined, isEn ? 'facts-myths' : 'yaklasimlar-ve-bilgiler', lang),
              label: isEn ? 'Myths & Core Facts' : 'Doğru Bilinen Yanlışlar',
              icon: <Sparkles className="w-3.5 h-3.5" />
            },
            {
              id: 'emergencies',
              href: getRoutePath('patient', undefined, isEn ? 'emergency' : 'acil-durumlar', lang),
              label: isEn ? 'Crisis Helplines' : 'Acil Kriz Destek (112)',
              icon: <AlertTriangle className="w-3.5 h-3.5" />
            }
          ].map((tab) => {
            const isTabActive = activeTab === tab.id;
            const isEmergencyTab = tab.id === 'emergencies';
            return (
              <a
                key={tab.id}
                href={tab.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab(tab.id as any);
                }}
                className={`min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer select-none border ${
                  isTabActive
                    ? isEmergencyTab
                      ? 'bg-[#8c2d29] text-white border-[#8c2d29]'
                      : 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : isEmergencyTab
                    ? 'bg-[#fdf3f2] hover:bg-[#fbeae8] text-[#8c2d29] border-[#ebcbc7]'
                    : 'bg-white hover:bg-[#F7F8F6] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </a>
            );
          })}
        </nav>
      </header>

      {/* ========================================================
          TAB 1: HASTALIKLAR & TANI REHBERLERİ
          ======================================================== */}
      {activeTab === 'disorders' && (
        <div className="space-y-6">
          {requestedClinicalDisorder && requestedClinicalMeta && requestedClinicalDisorder.id.toLowerCase() !== currentDisorder.key && (
            <section className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41] block">
                  {requestedClinicalMeta.category} · {requestedClinicalDisorder.dsmCode}
                </span>
                <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                  {requestedClinicalMeta.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#2D3E4A] max-w-[70ch]">
                  {requestedClinicalMeta.summary}
                </p>
              </div>
              {onOpenClinicalDisorder && (
                <button
                  type="button"
                  onClick={() => onOpenClinicalDisorder(requestedClinicalDisorder.id)}
                  className="min-h-[40px] px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                >
                  <span>{isEn ? 'Open Detailed Clinical Reference' : 'Ayrıntılı Klinik Rehberi Aç'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </section>
          )}
          {/* Quick Condition Selector: Full chip grid on directory landing; compact switcher before content on detail views */}
          {isSpecificDisorderDetail ? (
            <div className="bg-white border border-[#D5DEE7] rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <label
                htmlFor="patient-disorder-quick-select"
                className="text-xs font-medium text-[#4E616E] shrink-0"
              >
                {isEn ? 'Switch Condition Guide:' : 'Hastalık Rehberi Değiştir:'}
              </label>
              <div className="flex items-center gap-2 flex-1 sm:max-w-sm">
                <select
                  id="patient-disorder-quick-select"
                  value={selectedDisorder}
                  onChange={(e) => handleSelectDisorder(e.target.value as DisorderKey)}
                  className="w-full min-h-[44px] px-3 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs sm:text-sm font-medium text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  {patientTopicsList.map((d) => {
                    const chipLabel = isEn
                      ? ENGLISH_DISORDER_GUIDES[d.key]?.shortTag || d.shortTag
                      : d.shortTag;
                    return (
                      <option key={d.key} value={d.key}>
                        {chipLabel}
                      </option>
                    );
                  })}
                </select>
                <a
                  href="#patient-all-topics"
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] inline-flex items-center whitespace-nowrap shrink-0"
                >
                  {isEn ? `All (${patientTopicsList.length})` : `Tümü (${patientTopicsList.length})`}
                </a>
              </div>
            </div>
          ) : (
            <section aria-label={isEn ? 'Condition Selector' : 'Hastalık Seçimi'} className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                  {isEn ? 'Choose a Condition or Topic' : 'Bilgi Almak İstediğiniz Konuyu Seçin'}
                </span>
                <span className="text-xs text-[#4E616E]">
                  {isEn ? `${patientTopicsList.length} Topics` : `${patientTopicsList.length} Konu Başlığı`}
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap scrollbar-none pb-1">
                {patientTopicsList.map((d) => {
                  const chipLabel = isEn
                    ? ENGLISH_DISORDER_GUIDES[d.key]?.shortTag || d.shortTag
                    : d.shortTag;
                  return (
                    <a
                      key={d.key}
                      href={getRoutePath('patient', undefined, d.key, lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectDisorder(d.key);
                      }}
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer select-none inline-flex items-center gap-1.5 border ${
                        selectedDisorder === d.key
                          ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                          : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                      }`}
                    >
                      <span>{chipLabel}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {/* Active Disease Comprehensive Editorial Guide Card */}
          {(() => {
            const hasArticleContent = Boolean(currentDisorder.warmIntro || currentDisorder.whatIs);
            const symptomGroups = [
              {
                id: 'emotions',
                title: isEn ? 'Emotional Symptoms' : 'Duygusal Belirtiler',
                items: currentDisorder.symptomsEmotions
              },
              {
                id: 'body',
                title: isEn ? 'Physical & Somatic Signs' : 'Bedensel & Fiziksel Belirtiler',
                items: currentDisorder.symptomsBody
              },
              {
                id: 'mind',
                title: isEn ? 'Cognitive & Thought Signs' : 'Zihinsel & Bilişsel Belirtiler',
                items: currentDisorder.symptomsMind
              }
            ].filter((g) => g.items && g.items.length > 0);

            const treatmentCards = [
              currentDisorder.treatments.therapy
                ? {
                    id: 'therapy',
                    title: isEn ? 'Psychotherapy' : 'Psikoterapi',
                    body: currentDisorder.treatments.therapy,
                    cls: 'bg-[#E9EEF3] border-[#D5DEE7]'
                  }
                : null,
              currentDisorder.treatments.meds
                ? {
                    id: 'meds',
                    title: isEn ? 'Pharmacotherapy (Physician-Guided)' : 'İlaç Tedavisi (Hekim Kontrolünde)',
                    body: currentDisorder.treatments.meds,
                    cls: 'bg-[#F7F8F6] border-[#D5DEE7]'
                  }
                : null,
              currentDisorder.treatments.lifestyle
                ? {
                    id: 'lifestyle',
                    title: isEn ? 'Daily Lifestyle Support' : 'Günlük Yaşam Desteği',
                    body: currentDisorder.treatments.lifestyle,
                    cls: 'bg-white border-[#D5DEE7]'
                  }
                : null
            ].filter(Boolean) as Array<{ id: string; title: string; body: string; cls: string }>;

            const hasFamilySay = currentDisorder.familyGuide.whatToSay.length > 0;
            const hasFamilyAvoid = currentDisorder.familyGuide.whatNotToSay.length > 0;
            const hasFamilySection = hasFamilySay || hasFamilyAvoid;

            const availableSections = [
              currentDisorder.whatIs
                ? { id: 'sec-nedir', jumpLabel: isEn ? 'Overview' : 'Genel Bilgi', tocLabel: isEn ? `1. What Is ${currentDisorder.name}?` : `1. ${currentDisorder.name} Nedir?` }
                : null,
              symptomGroups.length > 0
                ? { id: 'sec-belirtiler', jumpLabel: isEn ? 'Symptoms' : 'Belirtiler', tocLabel: isEn ? '2. Common Symptoms' : '2. Başlıca Belirtileri Nelerdir?' }
                : null,
              currentDisorder.causes.length > 0
                ? { id: 'sec-nedenler', jumpLabel: isEn ? 'Causes' : 'Nedenler', tocLabel: isEn ? '3. Underlying Causes' : '3. Neden Olur?' }
                : null,
              treatmentCards.length > 0
                ? { id: 'sec-tedavi', jumpLabel: isEn ? 'Treatment' : 'Tedavi', tocLabel: isEn ? '4. Treatment & Recovery Options' : '4. Tedavi Seçenekleri' }
                : null,
              hasFamilySection
                ? { id: 'sec-aile', jumpLabel: isEn ? 'Family Guide' : 'Aile Rehberi', tocLabel: isEn ? '5. Guide for Families & Loved Ones' : '5. Aile ve Yakınlar İçin Öneriler' }
                : null,
              currentDisorder.faqs.length > 0
                ? { id: 'sec-sss', jumpLabel: isEn ? 'FAQs' : 'SSS', tocLabel: isEn ? '6. Frequently Asked Questions' : '6. Sıkça Sorulan Sorular' }
                : null
            ].filter(Boolean) as Array<{ id: string; jumpLabel: string; tocLabel: string }>;

            const relatedClinicalRecords = (currentDisorder.clinicalDisorderIds || [])
              .map((cid) => DISORDERS_DATA.find((d) => d.id === cid))
              .filter(Boolean);

            return (
          <article className="bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-8 lg:p-10 space-y-8">
            <header className="space-y-4 border-b border-[#D5DEE7] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  {isEn ? 'PATIENT & FAMILY GUIDE' : 'HASTA & AİLE KILAVUZU'}
                </span>
                <span className="text-xs text-[#566A77]">
                  {isEn
                    ? 'Evidence-based plain-language guide'
                    : 'Kanıta dayalı sadeleştirilmiş rehber'}
                </span>
              </div>

              <div className="flex items-start gap-3.5 max-w-[68ch]">
                <div className="w-11 h-11 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7] flex items-center justify-center shrink-0 mt-0.5">
                  <DisorderClinicalGlyph id={selectedDisorder} size="md" />
                </div>
                {isSpecificDisorderDetail ? (
                  <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] text-[#0F1C2E] leading-tight [text-wrap:balance]">
                    {currentDisorder.seoHeading}
                  </h1>
                ) : (
                  <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] text-[#0F1C2E] leading-tight [text-wrap:balance]">
                    {currentDisorder.seoHeading}
                  </h2>
                )}
              </div>

              {hasArticleContent && (
                <>
                  {currentDisorder.warmIntro && (
                    <p className="text-[15px] sm:text-base text-[#0F1C2E] leading-relaxed bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 max-w-[68ch]">
                      {currentDisorder.warmIntro}
                    </p>
                  )}

                  {/* Quick Section Jump Bar */}
                  {availableSections.length > 0 && (
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1">
                      {availableSections.map((jump) => (
                        <button
                          key={jump.id}
                          type="button"
                          onClick={() => {
                            document.getElementById(jump.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#F7F8F6] hover:bg-[#1B2A41] text-[#0F1C2E] hover:text-white border border-[#D5DEE7] hover:border-[#1B2A41] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {jump.jumpLabel}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </header>

            {!hasArticleContent ? (
              <DraftEditorialPlaceholder kind="disorder" title={currentDisorder.name} />
            ) : (
              <>
            {/* Editorial Table of Contents */}
            {availableSections.length > 1 && (
              <nav
                aria-label={isEn ? 'Article Contents' : 'Makale İçindekiler'}
                className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 max-w-xl space-y-2"
              >
                <div className="text-sm font-semibold text-[#0F1C2E]">
                  {isEn ? 'On This Page' : 'Bu Sayfada'}
                </div>
                <div className="divide-y divide-[#D5DEE7]">
                  {availableSections.map((toc) => (
                    <button
                      key={toc.id}
                      type="button"
                      onClick={() => {
                        document.getElementById(toc.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="w-full min-h-[40px] py-2 text-left text-xs sm:text-sm font-medium text-[#2D3E4A] hover:text-[#1B2A41] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span>{toc.tocLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4] shrink-0" />
                    </button>
                  ))}
                </div>
              </nav>
            )}

            {/* Section 1: What is it & What is it not */}
            {currentDisorder.whatIs && (
              <section id="sec-nedir" className="space-y-4 scroll-mt-24 max-w-[68ch]">
                {(() => {
                  const SectionHeading = isSpecificDisorderDetail ? 'h2' : 'h3';
                  return (
                    <SectionHeading className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                      {isEn ? `1. What Is ${currentDisorder.name}?` : `1. ${currentDisorder.name} Nedir?`}
                    </SectionHeading>
                  );
                })()}
                <p className="text-[15px] sm:text-base text-[#2D3E4A] leading-[1.75]">
                  {currentDisorder.whatIs}
                </p>
                {currentDisorder.whatIsNot && (
                  <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] leading-relaxed flex items-start gap-3">
                    <Info className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#0F1C2E] block mb-0.5">
                        {isEn ? 'Key Fact · Differential Context' : 'Kısa Bilgi · Ayırıcı Bağlam'}
                      </span>
                      <span>{currentDisorder.whatIsNot}</span>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Section 2: Symptoms categorized cleanly */}
            {symptomGroups.length > 0 && (
              <section id="sec-belirtiler" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                <div className="space-y-1 max-w-[68ch]">
                  {(() => {
                    const SectionHeading = isSpecificDisorderDetail ? 'h2' : 'h3';
                    return (
                      <SectionHeading className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                        {isEn ? '2. Most Common Symptoms' : '2. En Yaygın Belirtileri Nelerdir?'}
                      </SectionHeading>
                    );
                  })()}
                  <p className="text-xs sm:text-sm text-[#4E616E]">
                    {isEn
                      ? 'If several of these symptoms persist and interfere with daily life, a clinical evaluation is recommended.'
                      : 'Aşağıdaki belirtilerin birden fazlası sürüyor ve günlük yaşamınızı zorlaştırıyorsa klinik değerlendirme önerilir.'}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-4 pt-1 ${
                    symptomGroups.length === 1
                      ? 'md:grid-cols-1 max-w-xl'
                      : symptomGroups.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                  }`}
                >
                  {symptomGroups.map((grp) => (
                    <div key={grp.id} className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#E9EEF3] border-b border-[#D5DEE7] text-xs font-medium text-[#0F1C2E]">
                        {grp.title}
                      </div>
                      <ul className="p-4 space-y-2.5 text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                        {grp.items.map((s, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#1B2A41] shrink-0">•</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 3: Causes */}
            {currentDisorder.causes.length > 0 && (
              <section id="sec-nedenler" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                {(() => {
                  const SectionHeading = isSpecificDisorderDetail ? 'h2' : 'h3';
                  return (
                    <SectionHeading className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                      {isEn ? '3. Underlying Causes (Biological & Environmental Factors)' : '3. Neden Olur? (Biyolojik ve Çevresel Etkenler)'}
                    </SectionHeading>
                  );
                })()}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentDisorder.causes.map((c, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] leading-relaxed"
                    >
                      <span className="font-semibold text-[#0F1C2E] block mb-1">
                        {c.split(':')[0]}
                      </span>
                      <span>{c.includes(':') ? c.slice(c.indexOf(':') + 1).trim() : c}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 4: How it's treated */}
            {treatmentCards.length > 0 && (
              <section id="sec-tedavi" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                {(() => {
                  const SectionHeading = isSpecificDisorderDetail ? 'h2' : 'h3';
                  return (
                    <SectionHeading className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                      {isEn ? '4. Evidence-Based Treatments & Recovery' : '4. Tedavi Seçenekleri ve İyileşme Süreci'}
                    </SectionHeading>
                  );
                })()}
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    treatmentCards.length === 1
                      ? 'md:grid-cols-1 max-w-xl'
                      : treatmentCards.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                  }`}
                >
                  {treatmentCards.map((card) => (
                    <div key={card.id} className={`p-5 border rounded-2xl space-y-1.5 ${card.cls}`}>
                      <span className="text-sm font-semibold text-[#0F1C2E] font-serif block">
                        {card.title}
                      </span>
                      <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 5: Family & Loved Ones Communication Guide */}
            {hasFamilySection && (
              <section id="sec-aile" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                <div className="space-y-1 max-w-[68ch]">
                  {(() => {
                    const SectionHeading = isSpecificDisorderDetail ? 'h2' : 'h3';
                    return (
                      <SectionHeading className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E] flex items-center gap-2">
                        <Users className="w-5 h-5 text-[#1B2A41] shrink-0" />
                        <span>{isEn ? '5. Guide for Families & Loved Ones' : '5. Aile ve Yakınlar İçin Rehber'}</span>
                      </SectionHeading>
                    );
                  })()}
                  <p className="text-xs sm:text-sm text-[#4E616E]">
                    {isEn
                      ? 'When someone close to you is struggling, supportive language reduces shame and encourages appropriate care.'
                      : 'Bir yakınınız bu süreci yaşarken seçtiğiniz sözler ve yaklaşım destekleyici ve güven verici olabilir.'}
                  </p>
                </div>

                <div className={`grid grid-cols-1 gap-4 ${hasFamilySay && hasFamilyAvoid ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
                  {hasFamilySay && (
                    <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-3">
                      <div className="flex items-center gap-2 text-[#1B2A41] font-medium text-sm">
                        <Check className="w-4 h-4 text-[#1B2A41] shrink-0" />
                        <span>{isEn ? 'Supportive Approach' : 'Destekleyici Yaklaşım'}</span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#0F1C2E] leading-relaxed">
                        {currentDisorder.familyGuide.whatToSay.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#1B2A41]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {hasFamilyAvoid && (
                    <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl space-y-3">
                      <div className="flex items-center gap-2 text-[#8c2d29] font-medium text-sm">
                        <X className="w-4 h-4 text-[#8c2d29] shrink-0" />
                        <span>{isEn ? 'Phrases to Avoid (What Not to Say)' : 'Kaçınılması Gereken Sözler (Ne Söylenmemeli?)'}</span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#5c201d] leading-relaxed">
                        {currentDisorder.familyGuide.whatNotToSay.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#8c2d29]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Differential Diagnosis */}
            {currentDisorder.differentialDiagnosis && (
              <section className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] border-l-2 border-l-[#1B2A41] rounded-2xl space-y-1.5 max-w-[68ch]">
                <div className="flex items-center gap-2 text-[#0F1C2E] font-medium text-xs sm:text-sm">
                  <AlertTriangle className="w-4 h-4 text-[#1B2A41] shrink-0" />
                  <span>{isEn ? 'Differential Diagnosis & Clinical Context' : 'Ayırıcı Tanı ve Klinik Bağlam'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed pl-6">
                  {currentDisorder.differentialDiagnosis}
                </p>
              </section>
            )}

            {/* Suicide Risk & Emergency notice */}
            {currentDisorder.suicideRiskNotice && (
              <section className="p-4 sm:p-5 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl space-y-1.5 max-w-[68ch]">
                <div className="flex items-center gap-2 text-[#8c2d29] font-medium text-xs sm:text-sm">
                  <PhoneCall className="w-4 h-4 text-[#8c2d29] shrink-0" />
                  <span>{isEn ? 'Safety & Urgent Assessment Notice' : 'Güvenlik ve Acil Değerlendirme Uyarısı'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#5c201d] leading-relaxed pl-6">
                  {currentDisorder.suicideRiskNotice}
                </p>
              </section>
            )}

            {/* Section 6: When to see a doctor */}
            {currentDisorder.whenToDoctor && (
              <section className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl flex items-start gap-3 max-w-[68ch]">
                <Clock className="w-5 h-5 text-[#1B2A41] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-[#0F1C2E] block">
                    {isEn ? 'When Should You Seek Clinical Assessment?' : 'Ne Zaman Bir Uzmana Başvurmalısınız?'}
                  </span>
                  <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                    {currentDisorder.whenToDoctor}
                  </p>
                </div>
              </section>
            )}

            {/* Section 7: FAQs Accordion */}
            {currentDisorder.faqs.length > 0 && (
              <section id="sec-sss" className="space-y-3 border-t border-[#D5DEE7] pt-7 scroll-mt-24 max-w-[68ch]">
                {(() => {
                  const SectionHeading = isSpecificDisorderDetail ? 'h2' : 'h3';
                  return (
                    <SectionHeading className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E] flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-[#1B2A41] shrink-0" />
                      <span>{isEn ? '6. Frequently Asked Questions (FAQ)' : '6. Sıkça Sorulan Sorular (SSS)'}</span>
                    </SectionHeading>
                  );
                })()}

                <div className="space-y-2.5 pt-1">
                  {currentDisorder.faqs.map((faq, idx) => {
                    const isOpen = expandedFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-[#D5DEE7] rounded-2xl overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                          className="w-full min-h-[44px] p-4 text-left flex items-center justify-between gap-3 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] font-medium text-xs sm:text-sm transition-colors cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="p-4 sm:p-5 bg-white text-xs sm:text-sm text-[#2D3E4A] leading-relaxed border-t border-[#D5DEE7]">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Related Professional References & Verified Sources */}
            {(relatedClinicalRecords.length > 0 || (currentDisorder.sources && currentDisorder.sources.length > 0)) && (
              <footer className="border-t border-[#D5DEE7] pt-6 space-y-4 max-w-[68ch]">
                {relatedClinicalRecords.length > 0 && onOpenClinicalDisorder && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                      {isEn ? 'Related Professional References' : 'İlgili Profesyonel Klinik Tanı Rehberleri'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(showAllRelatedClinical ? relatedClinicalRecords : relatedClinicalRecords.slice(0, 4)).map((rec) => {
                        if (!rec) return null;
                        const label = isEn
                          ? ENGLISH_DISORDER_NAMES[rec.id]?.name || rec.name
                          : rec.name;
                        return (
                          <a
                            key={rec.id}
                            href={getRoutePath('professional', 'disorders', rec.id, lang)}
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenClinicalDisorder(rec.id);
                            }}
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] transition-colors"
                          >
                            <Stethoscope className="w-3.5 h-3.5 text-[#566A77] shrink-0" />
                            <span>{label}</span>
                          </a>
                        );
                      })}
                      {relatedClinicalRecords.length > 4 && (
                        <button
                          type="button"
                          onClick={() => setShowAllRelatedClinical((v) => !v)}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-semibold text-[#1B2A41] cursor-pointer"
                        >
                          {showAllRelatedClinical
                            ? isEn ? 'Show fewer' : 'Daha az göster'
                            : isEn ? `View all (${relatedClinicalRecords.length})` : `Tümünü gör (${relatedClinicalRecords.length})`}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {currentDisorder.sources && currentDisorder.sources.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                      {isEn ? 'Clinical Guidelines & References' : 'Kaynakça ve Klinik Kılavuzlar'}
                    </div>
                    <ul className="space-y-1 text-xs text-[#3B4E5C]">
                      {currentDisorder.sources.map((src) => (
                        <li key={src}>
                          <a
                            href={src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#1B2A41] underline underline-offset-2 break-all"
                          >
                            {src}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </footer>
            )}
              </>
            )}
          </article>
            );
          })()}

          {/* Context-aware minimal Psychopedia footer strip */}
          <PsychopediaDisplay
            context="patient_disorder_detail"
            active="az"
            tone="light"
            onNavigatePortal={handlePortalJump}
          />

          {/* Crawlable Full Topic Index below content on detail views */}
          {isSpecificDisorderDetail && (
            <section
              id="patient-all-topics"
              aria-label={isEn ? 'All Mental Health Condition Guides' : 'Tüm Ruh Sağlığı Rehberleri'}
              className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                  {isEn ? 'Browse All Condition Guides' : 'Diğer Hastalık & Konu Rehberleri'}
                </span>
                <span className="text-xs text-[#4E616E]">
                  {isEn ? `${patientTopicsList.length} Topics` : `${patientTopicsList.length} Konu Başlığı`}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {patientTopicsList.map((d) => {
                  const chipLabel = isEn
                    ? ENGLISH_DISORDER_GUIDES[d.key]?.shortTag || d.shortTag
                    : d.shortTag;
                  return (
                    <a
                      key={d.key}
                      href={getRoutePath('patient', undefined, d.key, lang)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectDisorder(d.key);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center border ${
                        selectedDisorder === d.key
                          ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                          : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                      }`}
                    >
                      <span>{chipLabel}</span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ========================================================
          TAB 2: DOĞRU BİLİNEN YANLIŞLAR (UNIFIED & SEAMLESS)
          ======================================================== */}
      {activeTab === 'approaches_info' && (
        <div className="space-y-6">
          {/* Unified Filter and Search Bar */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-1 sm:pb-0">
                {[
                  { id: 'ALL', label: isEn ? ENGLISH_MYTH_CATEGORIES.ALL : 'Tümü (12)' },
                  { id: 'İlaçlar', label: isEn ? ENGLISH_MYTH_CATEGORIES['İlaçlar'] : 'İlaçlar' },
                  { id: 'Hastalıklar & Tanı', label: isEn ? ENGLISH_MYTH_CATEGORIES['Hastalıklar & Tanı'] : 'Hastalıklar' },
                  { id: 'Terapi & Destek', label: isEn ? ENGLISH_MYTH_CATEGORIES['Terapi & Destek'] : 'Terapi & Destek' },
                  { id: 'Toplum & Ön Yargı', label: isEn ? ENGLISH_MYTH_CATEGORIES['Toplum & Ön Yargı'] : 'Toplum & Ön Yargı' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setMythCategory(cat.id);
                      setExpandedMythIndex(0);
                    }}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-xl border transition-colors shrink-0 cursor-pointer select-none ${
                      mythCategory === cat.id
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative shrink-0 w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#AAB7C4]" />
                <input
                  type="text"
                  value={mythSearchQuery}
                  onChange={(e) => {
                    setMythSearchQuery(e.target.value);
                    setExpandedMythIndex(0);
                  }}
                  placeholder={isEn ? 'Search myths & facts (e.g. addiction)...' : 'Doğru/yanlış ara (örn. robot, bağımlılık)...'}
                  className="w-full min-h-[40px] pl-8 pr-2.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* 12 Humanized Myths Accordion */}
          <div className="space-y-2.5">
            {filteredMyths.map((m, idx) => {
              const isOpen = expandedMythIndex === idx;
              return (
                <article
                  key={m.id}
                  className="border border-[#D5DEE7] rounded-2xl overflow-hidden transition-colors bg-white hover:border-[#AAB7C4]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedMythIndex(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-4 sm:p-5 text-left flex items-start justify-between gap-3 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] transition-colors cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold text-[#1B2A41] bg-[#E9EEF3] px-2 py-0.5 rounded">
                          #{m.id}
                        </span>
                        <span className="text-[11px] font-medium text-[#4E616E]">
                          {isEn ? ENGLISH_MYTH_CATEGORIES[m.category] || m.category : m.category}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 pt-0.5">
                        <span className="text-[#8c2d29] font-semibold text-xs uppercase shrink-0 mt-0.5">
                          {isEn ? 'MYTH:' : 'YANLIŞ:'}
                        </span>
                        <h2 className="text-xs sm:text-sm font-medium text-[#0F1C2E] leading-snug">
                          {m.myth}
                        </h2>
                      </div>
                    </div>

                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0 mt-1" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 sm:p-5 bg-white space-y-3.5 border-t border-[#D5DEE7] text-xs sm:text-sm leading-relaxed">
                      <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1 max-w-[68ch]">
                        <div className="flex items-center gap-1.5 text-[#1B2A41] font-medium text-xs">
                          <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0" />
                          <span>{isEn ? 'SCIENTIFIC FACT (EVIDENCE)' : 'BİLİMSEL GERÇEK (İŞİN DOĞRUSU)'}</span>
                        </div>
                        <p className="text-[#0F1C2E] text-xs sm:text-sm leading-relaxed pt-0.5">
                          {m.truth}
                        </p>
                      </div>

                      <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-1 max-w-[68ch]">
                        <div className="flex items-center gap-1.5 text-[#0F1C2E] font-medium text-xs">
                          <Heart className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                          <span>{isEn ? 'Clinician Note & Practical Advice' : 'Hekim Tavsiyesi & Pratik Not'}</span>
                        </div>
                        <p className="text-[#2D3E4A] text-xs leading-relaxed">
                          {m.doctorNote}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#D5DEE7] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4E616E]">
                        <div className="flex items-center gap-1.5 text-xs text-[#4E616E]">
                          <BookOpen className="w-3.5 h-3.5 text-[#AAB7C4] shrink-0" />
                          <span>
                            <span className="font-medium text-[#0F1C2E]">
                              {isEn ? 'Medical Reference:' : 'Tıbbi Dayanak:'}
                            </span>{' '}
                            {m.source}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopyMyth(m)}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] text-xs font-medium rounded-lg transition-colors cursor-pointer self-end sm:self-auto border border-[#D5DEE7]"
                        >
                          {copiedMythId === m.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                              <span>{isEn ? 'Copied' : 'Kopyalandı'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#AAB7C4]" />
                              <span>{isEn ? 'Copy' : 'Kopyala'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            {filteredMyths.length === 0 && (
              <div className="p-8 text-center bg-white border border-dashed border-[#D5DEE7] rounded-2xl space-y-2">
                <Info className="w-6 h-6 text-[#AAB7C4] mx-auto" />
                <div className="text-xs sm:text-sm font-medium text-[#0F1C2E]">
                  {isEn ? 'No myths matched your search' : 'Aramanızla eşleşen yanılgı bulunamadı'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMythSearchQuery('');
                    setMythCategory('ALL');
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl cursor-pointer mt-1 transition-colors"
                >
                  {isEn ? 'Clear Filter' : 'Filtreyi Temizle'}
                </button>
              </div>
            )}
          </div>

          <section className="pt-4 border-t border-[#D5DEE7] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                {isEn ? 'WHO, TPD & APA Consensus Summaries (50 Entries)' : 'Dünya Sağlık Örgütü, TPD & APA Özeti (50 Kayıt)'}
              </span>
              <span className="text-xs text-[#566A77]">
                {isEn ? 'Educational Summary · Guideline Referenced' : 'Eğitim Özeti · Kılavuz Referanslı'}
              </span>
            </div>
            <PsychiatricFactsExplorer />
          </section>
        </div>
      )}

      {/* ========================================================
          TAB 3: TERAPİLER HAKKINDA
          ======================================================== */}
      {activeTab === 'therapies' && (
        <div className="space-y-6">
          <section className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn
                ? `PSYCHOTHERAPY GUIDE · ${THERAPIES_DATA.length} EVIDENCE-BASED APPROACHES`
                : `PSİKOTERAPİ REHBERİ · ${THERAPIES_DATA.length} TEMEL EKOL`}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn ? 'Which Psychotherapy Works Best for What?' : 'Hangi Terapi Ne İşe Yarar?'}
            </h2>
            <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed max-w-[68ch]">
              {isEn
                ? `Psychotherapy is not casual advice-giving—it is a structured, scientifically grounded healing process reshaping thoughts, emotion regulation, and interpersonal patterns. Below are ${THERAPIES_DATA.length} established psychotherapy approaches.`
                : `Psikoterapi sıradan bir dertleşme ya da tavsiye dinleme süreci değildir; düşünce, duygu ve davranış kalıplarını yeniden yapılandıran bilimsel bir iyileşme yolculuğudur. Aşağıda tıp ve klinik psikolojide kabul gören ${THERAPIES_DATA.length} temel terapi ekolünün sadeleştirilmiş özeti yer almaktadır.`}
            </p>
          </section>

          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-1 sm:pb-0">
                {[
                  { id: 'ALL', label: isEn ? ENGLISH_THERAPY_CATEGORIES.ALL : `Tümü (${THERAPIES_DATA.length})` },
                  { id: 'cbt', label: isEn ? ENGLISH_THERAPY_CATEGORIES.cbt : 'Bilişsel & Davranışçı' },
                  { id: 'insight', label: isEn ? ENGLISH_THERAPY_CATEGORIES.insight : 'Derinlik & İçgörü' },
                  { id: 'trauma', label: isEn ? ENGLISH_THERAPY_CATEGORIES.trauma : 'Travma & Beden' },
                  { id: 'relational', label: isEn ? ENGLISH_THERAPY_CATEGORIES.relational : 'İlişki & Aile' },
                  { id: 'supportive', label: isEn ? ENGLISH_THERAPY_CATEGORIES.supportive : 'Destekleyici & Diğer' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setTherapyCategory(cat.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-xl border transition-colors shrink-0 cursor-pointer select-none ${
                      therapyCategory === cat.id
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="relative shrink-0 w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#AAB7C4]" />
                <input
                  type="text"
                  value={therapySearchQuery}
                  onChange={(e) => setTherapySearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search therapy or symptom...' : 'Terapi adı ya da belirti ara...'}
                  className="w-full min-h-[40px] pl-8 pr-2.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Therapies Grid */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#0F1C2E]">
                {isEn ? 'Therapy Modalities' : 'Terapi Ekolleri'} ({filteredTherapies.length})
              </span>
              <span className="text-xs text-[#566A77]">
                {isEn ? 'Evidence-Based Approaches' : 'Bilimsel Yaklaşımlar'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTherapies.map((therapy) => (
                <article
                  key={therapy.id}
                  className="bg-white border border-[#D5DEE7] hover:border-[#AAB7C4] rounded-2xl p-5 transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    {/* Unboxed editorial metadata line */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#566A77]">
                      <span className="font-mono font-medium text-[#1B2A41]">
                        {therapy.code}
                      </span>
                      <span className="truncate">{therapy.categoryLabel}</span>
                    </div>

                    {/* Therapy Name */}
                    <h3 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] leading-snug">
                      {therapy.name}
                    </h3>

                    {/* Core summary */}
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      {therapy.summary}
                    </p>

                    {/* Best for areas (unboxed typographic list) */}
                    <div className="pt-2 border-t border-[#D5DEE7] space-y-1">
                      <span className="text-[11px] font-medium text-[#4E616E] block">
                        {isEn ? 'Primary Clinical Indications' : 'Başlıca Uygulama Alanları'}
                      </span>
                      <p className="text-xs text-[#0F1C2E] leading-relaxed">
                        {therapy.bestFor.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Footer note */}
                  <div className="pt-2.5 border-t border-[#D5DEE7] text-[11px] text-[#566A77] flex items-center justify-between">
                    <span>{therapy.sessionInfo.split('•')[0].trim()}</span>
                    <span className="font-medium text-[#1B2A41]">{isEn ? 'Evidence-Based' : 'Kanıta Dayalı'}</span>
                  </div>
                </article>
              ))}
            </div>

            {filteredTherapies.length === 0 && (
              <div className="p-8 text-center bg-white border border-dashed border-[#D5DEE7] rounded-2xl space-y-2">
                <Info className="w-6 h-6 text-[#AAB7C4] mx-auto" />
                <div className="text-xs sm:text-sm font-medium text-[#0F1C2E]">
                  {isEn ? 'No therapy approaches matched your query' : 'Aramanızla eşleşen terapi ekolü bulunamadı'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTherapySearchQuery('');
                    setTherapyCategory('ALL');
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl cursor-pointer mt-1 transition-colors"
                >
                  {isEn ? 'Clear Filter' : 'Filtreyi Temizle'}
                </button>
              </div>
            )}
          </section>

          {/* Guide 2: How to choose the right therapist */}
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="space-y-1 max-w-[68ch]">
              <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#0F1C2E] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1B2A41] shrink-0" />
                <span>{isEn ? 'How to Choose a Qualified Clinician' : 'Doğru Uzman Nasıl Seçilir?'}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
                {isEn
                  ? 'Knowing the legal medical and clinical credentials of the person treating you is a fundamental patient right.'
                  : 'Destek aldığınız kişinin yasal mesleki yetkinliğini bilmek en temel hakkınızdır.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-1.5">
                <span className="text-sm font-semibold text-[#0F1C2E] font-serif block">
                  {isEn ? '1. Psychiatrist (MD / DO)' : '1. Psikiyatri Hekimi'}
                </span>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {isEn
                    ? 'A medical doctor who completed psychiatric residency training, licensed to perform medical differential diagnosis, order labs/imaging, prescribe medications, and provide psychotherapy.'
                    : 'Tıp fakültesi mezunu ve psikiyatri uzmanlığı olan hekimdir. Tıbbi tanı koyma, tahlil isteme, ilaç tedavisi uygulama ve psikoterapi yürütme yetkisine sahiptir.'}
                </p>
              </div>

              <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl space-y-1.5">
                <span className="text-sm font-semibold text-[#0F1C2E] font-serif block">
                  {isEn ? '2. Licensed Clinical Psychologist' : '2. Klinik Psikolog'}
                </span>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {isEn
                    ? 'Holds a master’s or doctoral clinical psychology degree following undergraduate psychology training; delivers evidence-based psychotherapy and psychological testing without prescribing medication.'
                    : 'Psikoloji lisansı üzerine klinik psikoloji yüksek lisansı yapmış uzmandır. Kanıta dayalı psikoterapileri uygular; tıp hekimi olmadığı için ilaç reçete etmez.'}
                </p>
              </div>

              <div className="p-4 sm:p-5 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl space-y-1.5">
                <span className="text-sm font-semibold text-[#8c2d29] font-serif block">
                  {isEn ? '3. Red Flags to Watch Out For' : '3. Dikkat Edilmesi Gerekenler'}
                </span>
                <p className="text-xs sm:text-sm text-[#5c201d] leading-relaxed">
                  {isEn
                    ? 'Be cautious of unaccredited weekend-certificate titles such as "Subconscious Cleaner," "Life Coach," or "Energy Healer"; always ask about formal clinical licensure.'
                    : 'Kısa süreli sertifikalarla "Bilinçaltı Temizliği", "Yaşam Koçu" veya "Enerji Terapisti" unvanı kullanan kişilerden kaçının; mesleki yetkinliği sorgulamaktan çekinmeyin.'}
                </p>
              </div>
            </div>

            {/* Ethical Rules (TPD & APA) */}
            <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] space-y-2 max-w-[68ch]">
              <span className="font-semibold text-[#0F1C2E] font-serif block">
                {isEn
                  ? 'Core Professional & Ethical Principles in Therapy (APA & TPD Standards)'
                  : 'Terapide Temel Mesleki ve Etik İlkeler (TPD & APA Standartları)'}
              </span>
              <div className="leading-relaxed space-y-1.5">
                {isEn ? (
                  <>
                    <div><span className="font-medium text-[#0F1C2E]">1. Autonomy & Guidance:</span> Clinicians do not make major life decisions on a client’s behalf; therapy builds insight and coping tools aligned with your values.</div>
                    <div><span className="font-medium text-[#0F1C2E]">2. Boundaries & Conflicts of Interest:</span> Dual relationships (romantic, social, or business partnerships) violate clinical ethics and never occur in legitimate care.</div>
                    <div><span className="font-medium text-[#0F1C2E]">3. Confidentiality & Legal Exceptions:</span> Sessions remain strictly confidential unless imminent life-safety risk or mandatory statutory reporting applies.</div>
                  </>
                ) : (
                  <>
                    <div><span className="font-medium text-[#0F1C2E]">1. Özerklik ve Rehberlik:</span> Terapist danışanın yerine hayat kararları (boşanma, istifa vb.) almaz; danışanın kendi değerleriyle bilinçli kararlar alabilmesi için içgörü ve baş etme becerileri kazandırır.</div>
                    <div><span className="font-medium text-[#0F1C2E]">2. Çıkar Çatışması ve Sınırlar:</span> Terapist danışanla ikili ilişki (sosyal arkadaşlık, romantik bağ, ticari ortaklık) kuramaz. Tarafsızlığı zedeleyecek maddi hediyeler kabul edilmez; sembolik ve kültürel teşekkürler klinik bağlamda ele alınır.</div>
                    <div><span className="font-medium text-[#0F1C2E]">3. Gizlilik ve İstisnaları:</span> Seanslardaki tüm paylaşımlar meslek etiği uyarınca gizlidir. Gizlilik yalnızca somut ve yakın hayati tehlike (aktif intihar veya başkasına ağır zarar verme riski) ile yasal bildirim zorunluluğu durumlarında istisnai olarak sınırlandırılır.</div>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* Guide 3: Meds vs Therapy */}
          <section className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-2">
            <h3 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#1B2A41] shrink-0" />
              <span>{isEn ? 'Medication or Psychotherapy? When Each Is Needed' : 'İlaç Tedavisi mi, Terapi mi? Hangisi Ne Zaman?'}</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed max-w-[68ch]">
              {isEn
                ? 'Medication and psychotherapy are complementary wings of recovery, not rivals. In mild-to-moderate illness, structured therapy alone can suffice; in severe depression, bipolar disorder, or acute psychosis, medication stabilizes brain biology so therapy can take hold.'
                : 'İlaç ve terapi birbirinin rakibi değil; iyileşmenin iki tamamlayıcı kanadıdır. Hafif ve orta düzey durumlarda kanıta dayalı psikoterapi tek başına yeterli olabilir. Ancak şiddetli depresyon, bipolar bozukluk ya da akut panik tablolarında biyolojik denge sağlanmadan terapiye odaklanmak zordur. Bu tablolarda ilaç dinginlik zeminini hazırlar, terapi ise kalıcı yaşam becerilerini inşa eder.'}
            </p>
          </section>

          {/* Therapy FAQs Accordion */}
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-4">
            <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#0F1C2E] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#1B2A41] shrink-0" />
              <span>{isEn ? 'Frequently Asked Questions About Psychotherapy' : 'Terapiler Hakkında Sıkça Sorulan Sorular'}</span>
            </h3>

            <div className="space-y-2.5 max-w-[68ch]">
              {(isEn
                ? [
                    {
                      q: 'Should I prepare anything before my first therapy session?',
                      a: 'No special preparation is needed. The first session is an intake and assessment conversation where your clinician helps clarify your concerns and history.'
                    },
                    {
                      q: 'How many sessions does it take to notice improvement?',
                      a: 'In structured protocols like CBT and EMDR, initial symptom relief often begins around sessions 4 to 6, while deeper schema or psychodynamic shifts unfold over months.'
                    },
                    {
                      q: 'What if I do not feel a good fit with my therapist?',
                      a: 'Therapeutic trust is paramount. If after 2–3 sessions you still feel misaligned, it is completely appropriate to voice this openly or seek another qualified clinician.'
                    },
                    {
                      q: 'Is teletherapy as effective as in-person sessions?',
                      a: 'Clinical trials demonstrate comparable outcomes for mild-to-moderate depression, anxiety, and trauma care; however, acute suicide risk, psychosis, or severe crises require in-person medical evaluation.'
                    }
                  ]
                : [
                    {
                      q: 'İlk seansa giderken hazırlık yapmalı mıyım?',
                      a: 'Özel bir hazırlık yapmanıza gerek yoktur. İlk seans tanışma ve değerlendirme seansıdır. Terapistiniz geliş nedeninizi ve geçmişinizi anlamaya çalışır. Sadece kendiniz olmanız ve rahat hissettiğiniz kadarını paylaşmanız yeterlidir.'
                    },
                    {
                      q: 'Kaç seans sonra faydasını görmeye başlarım?',
                      a: 'BDT ve EMDR gibi yapılandırılmış terapilerde genellikle 4 ila 6 seanstan sonra belirtilerde belirgin bir rahatlama hissedilmeye başlar. Derinlemesine dinamik veya şema terapilerinde ise köklü değişim birkaç ay içinde kendini gösterir.'
                    },
                    {
                      q: 'Terapistimle uyum yakalayamazsam ne yapmalıyım?',
                      a: 'Terapideki en önemli unsur terapist ile danışan arasındaki güvendir. 2-3 seans geçmesine rağmen kendinizi rahat hissetmiyorsanız bunu terapistinize açıkça söyleyebilir ya da başka bir uzmana geçebilirsiniz; bu son derece doğal bir danışan hakkıdır.'
                    },
                    {
                      q: 'Online terapi yüz yüze terapi kadar etkili midir?',
                      a: 'Birçok klinik çalışmada hafif-orta depresyon, kaygı ve travma odaklı terapilerde çevrim içi uygulamaların yüz yüze terapiyle benzer düzeyde yarar sağlayabildiği bildirilmiştir; ancak aktif intihar riski, psikoz veya ağır kriz durumlarında yüz yüze tıbbi değerlendirme esastır.'
                    }
                  ]
              ).map((faq, idx) => {
                const isOpen = expandedTherapyFaqIndex === idx;
                return (
                  <div key={idx} className="border border-[#D5DEE7] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpandedTherapyFaqIndex(isOpen ? null : idx)}
                      className="w-full min-h-[44px] p-4 text-left flex items-center justify-between gap-3 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] font-medium text-xs sm:text-sm transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="p-4 bg-white text-xs sm:text-sm text-[#2D3E4A] leading-relaxed border-t border-[#D5DEE7]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ========================================================
          TAB 3: İLAÇLAR SSS (SIKÇA SORULAN SORULAR)
          ======================================================== */}
      {activeTab === 'meds_faq' && (
        <div className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-9 space-y-6">
          <div className="space-y-2 border-b border-[#D5DEE7] pb-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'MEDICATION GUIDE' : 'İLAÇ BİLGİLERİ'}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn
                ? 'Psychiatric Medications: Frequently Asked Questions'
                : 'Psikiyatri İlaçları Hakkında Sıkça Sorulan Sorular'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E] max-w-[68ch]">
              {isEn
                ? 'Evidence-based, balanced physician answers to the most frequent questions when starting or adjusting psychiatric medication.'
                : 'İlaç tedavisine başlarken aklınıza takılan sorular ve bilimsel, tarafsız hekim açıklamaları.'}
            </p>
          </div>

          <div className="divide-y divide-[#D5DEE7] max-w-[68ch]">
            {activeMedicationFaqs.map((faq, idx) => (
              <div key={idx} className="py-5 first:pt-1 space-y-2">
                <h3 className="text-sm sm:text-base font-medium text-[#0F1C2E] flex items-start gap-2.5">
                  <span className="text-[#1B2A41] font-mono text-xs pt-0.5 shrink-0">
                    {isEn ? `Q${idx + 1}.` : `S${idx + 1}.`}
                  </span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] max-w-[68ch] space-y-2.5">
            <div>
              <span className="font-semibold text-[#0F1C2E]">
                {isEn ? 'Important Reminder:' : 'Önemli Hatırlatma:'}
              </span>{' '}
              {isEn
                ? 'This information is for general education only. Every individual’s physiology and clinical picture differ; starting, adjusting, or tapering medication should always be guided by your prescribing physician.'
                : 'Buradaki bilgiler genel bilgilendirme amaçlıdır. Her bireyin bünyesi ve hastalığı kendine özeldir; ilaç dozu veya başlama/bırakma kararları mutlaka sizi takip eden psikiyatri hekiminizle verilmelidir.'}
            </div>
            <div className="pt-1 border-t border-[#CBD5E1]/70">
              <button
                type="button"
                onClick={() => onNavigatePortal?.('medications_hub')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>
                  {isEn
                    ? 'Clinician Reference: Clinical Pharmacology & Pharmacovigilance →'
                    : 'Klinik Başvuru: Klinik Farmakoloji & Farmakovijilans →'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 4: ACİL DURUMLAR & KRİZ DESTEK HATLARI
          ======================================================== */}
      {activeTab === 'emergencies' && (
        <div className="space-y-6">
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-[#D5DEE7] pb-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#8c2d29] block">
                {isEn ? '24/7 FREE CRISIS & HELPLINE DIRECTORY' : '7/24 ÜCRETSİZ KRİZ VE DANIŞMA HATLARI'}
              </span>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                {isEn ? 'Emergency & Crisis Support Helplines' : 'Acil Durumlar & Kriz Destek Hatları'}
              </h2>
              <p className="text-xs sm:text-sm text-[#4E616E] max-w-[68ch] leading-relaxed">
                {isEn
                  ? 'If you or someone close to you is experiencing an acute psychiatric crisis, self-harm thoughts, or medication overdose, contact emergency services immediately.'
                  : 'Kendiniz ya da bir yakınınız akut bir kriz, kendine zarar verme riski veya aşırı ilaç alımı durumundaysa vakit kaybetmeden aşağıdaki hatlara ulaşınız.'}
              </p>
            </div>

            {isEn ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 sm:p-6 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#8c2d29]">US / Canada</span>
                      <span className="text-[#8c2d29] font-medium">24/7 Free & Confidential</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#8c2d29]">988 Suicide &amp; Crisis Lifeline</h3>
                    <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
                      Immediate, confidential support for emotional distress, suicidal thoughts, or substance crises across the United States and Canada (call or text 988).
                    </p>
                  </div>
                  <a
                    href="tel:988"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#8c2d29] hover:bg-[#73221f] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call or Text 988</span>
                  </a>
                </div>

                <div className="p-5 sm:p-6 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#8c2d29]">Europe &amp; Turkey</span>
                      <span className="text-[#8c2d29] font-medium">24/7 Emergency Medical</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#8c2d29]">112 Emergency Medical Services</h3>
                    <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
                      Immediate ambulance dispatch and emergency psychiatric stabilization for life-threatening crises, acute self-harm risk, or overdose across Europe and Turkey.
                    </p>
                  </div>
                  <a
                    href="tel:112"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#8c2d29] hover:bg-[#73221f] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call 112 Immediately</span>
                  </a>
                </div>

                <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">United Kingdom</span>
                      <span className="text-[#4E616E] font-medium">24/7 Urgent &amp; Mental Health</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">999 / NHS 111 (Option 2)</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Call 999 for immediate life-threatening emergencies, or dial 111 (Option 2) for 24/7 NHS urgent mental health crisis triage in the UK.
                    </p>
                  </div>
                  <a
                    href="tel:999"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call 999 (or 111)</span>
                  </a>
                </div>

                <div className="p-5 sm:p-6 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">Turkey Support Lines</span>
                      <span className="text-[#4E616E] font-medium">115 YEDAM · 182 MHRS</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">115 YEDAM &amp; 182 Outpatient Line</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      In Turkey, dial 115 (YEDAM) for confidential addiction counseling or 182 (MHRS) to schedule public hospital psychiatry appointments.
                    </p>
                  </div>
                  <a
                    href="tel:115"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call 115 YEDAM</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 112 */}
                <div className="p-5 sm:p-6 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#8c2d29]">Acil Müdahale</span>
                      <span className="text-[#8c2d29] font-medium">7/24 Ücretsiz</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#8c2d29]">112 Acil Çağrı Merkezi</h3>
                    <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
                      Hayati tehlike, akut kendine veya başkasına zarar verme riski veya aşırı ilaç alımında ambulans ve acil tıbbi müdahale.
                    </p>
                  </div>
                  <a
                    href="tel:112"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#8c2d29] hover:bg-[#73221f] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>112&apos;yi Hemen Ara</span>
                  </a>
                </div>

                {/* 182 */}
                <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">Poliklinik Randevu</span>
                      <span className="text-[#4E616E] font-medium">MHRS</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">182 MHRS Hastane Randevu</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Devlet, eğitim-araştırma ve üniversite hastanelerinden psikiyatri poliklinik randevusu oluşturmak için.
                    </p>
                  </div>
                  <a
                    href="tel:182"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>182&apos;yi Ara</span>
                  </a>
                </div>

                {/* 115 YEDAM */}
                <div className="p-5 sm:p-6 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">Bağımlılık Destek</span>
                      <span className="text-[#4E616E] font-medium">Ücretsiz &amp; Gizli · Bağımlılık Danışma</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">115 YEDAM (Yeşilay Danışmanlık)</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Alkol, tütün, madde, kumar ve internet bağımlılığı yaşayan kişiler ve aileleri için psikososyal danışmanlık hattı (güncel çalışma saatleri kurumsal olarak teyit edilmelidir; hayati acilde 112 aranmalıdır).
                    </p>
                  </div>
                  <a
                    href="tel:115"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>115 YEDAM&apos;ı Ara</span>
                  </a>
                </div>

                {/* 183 */}
                <div className="p-5 sm:p-6 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#4E616E]">Psikososyal Destek</span>
                      <span className="text-[#4E616E] font-medium">Bakanlık Hattı</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">ALO 183 Sosyal Destek Hattı</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Aile, kadın, çocuk, engelli ve yaşlı bireylere yönelik psikososyal rehberlik ve koruma yönlendirmesi.
                    </p>
                  </div>
                  <a
                    href="tel:183"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#0F1C2E] hover:bg-[#0f1c26] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>183&apos;ü Ara</span>
                  </a>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ========================================================
          TAB 5: BELİRTİLER VE PSİKİYATRİK KAVRAMLAR — PSİKİYATRİ A–Z
          ======================================================== */}
      {activeTab === 'symptoms' && (
        <div className="space-y-6">
          {!isSpecificSymptomDetail && (
            <PsychopediaDisplay context="az_directory" active="az" onNavigatePortal={handlePortalJump} />
          )}

          {/* Sub-module Switcher: A–Z Encyclopedia (428) | Comparisons (39) | Neuroscience (38) */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-2 flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none">
            {[
              {
                id: 'encyclopedia',
                label: isEn
                  ? `Psychiatry A–Z (${allEncyclopediaEntries.length})`
                  : `Psikiyatri A–Z (${allEncyclopediaEntries.length})`,
                icon: <Activity className="w-3.5 h-3.5" />
              },
              {
                id: 'comparisons',
                label: isEn
                  ? 'Clinical Comparisons (39)'
                  : 'Ayırıcı Karşılaştırmalar (39)',
                icon: <ArrowLeftRight className="w-3.5 h-3.5" />
              },
              {
                id: 'neuroscience',
                label: isEn
                  ? 'Neuroscience & Circuits (38)'
                  : 'Nörobilim & Beyin Ağları (38)',
                icon: <Brain className="w-3.5 h-3.5" />
              }
            ].map((sub) => {
              const isAct = azSubMode === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    const nextMode = sub.id as 'encyclopedia' | 'comparisons' | 'neuroscience';
                    setAzSubMode(nextMode);
                    if (nextMode !== 'encyclopedia') {
                      setSelectedExpandedSlug(null);
                      const target = isEn ? 'symptoms' : 'belirtiler';
                      const base = getRoutePath('patient', undefined, target, lang);
                      try {
                        window.history.replaceState(null, '', `${base}?tab=${nextMode}`);
                      } catch {
                        // ignore
                      }
                      onSyncTarget?.(target);
                    } else {
                      handleSelectSymptom(rawActiveSymptom);
                    }
                  }}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isAct
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                  }`}
                >
                  {sub.icon}
                  <span>{sub.label}</span>
                </button>
              );
            })}
          </div>

          {azSubMode === 'comparisons' && (
            <Suspense
              fallback={
                <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
                  {isEn ? 'Loading clinical comparisons...' : 'Karşılaştırmalar yükleniyor...'}
                </div>
              }
            >
              <ClinicalComparisonsPanel
                onSelectCanonicalLink={(comp) => {
                  if (comp.relatedPatientDisorder) {
                    setActiveTab('disorders');
                    handleSelectDisorder(comp.relatedPatientDisorder);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else if (comp.canonicalTargetTr.startsWith('/psikodinamik') && onOpenPsychodynamic) {
                    onOpenPsychodynamic();
                  } else if (comp.canonicalTargetTr.includes('terapiler')) {
                    handleSelectTab('therapies');
                  } else if (comp.canonicalTargetTr.includes('ilaclar')) {
                    handleSelectTab('meds_faq');
                  } else {
                    handleSelectTab('disorders');
                  }
                }}
              />
            </Suspense>
          )}

          {azSubMode === 'neuroscience' && (
            <Suspense
              fallback={
                <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
                  {isEn ? 'Loading neuroscience education...' : 'Nörobilim modülü yükleniyor...'}
                </div>
              }
            >
              <NeuroscienceEducationView
                onOpenLabModule={(mod) => onOpenExperimentalLab?.(mapLabModuleToScene(mod))}
              />
            </Suspense>
          )}

          {azSubMode === 'encyclopedia' && (() => {
            const directoryNode = (
          <section
            id="az-directory-section"
            className="relative overflow-hidden bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-5"
          >
            <NeuralNetworkOrnament className="absolute right-0 top-0 w-60 h-40 text-[#1B2A41]/[0.07]" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D5DEE7] pb-4">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                  {isEn
                    ? `PSYCHIATRY ENCYCLOPEDIA · ${allEncyclopediaEntries.length} CONCEPTS · 14 CATEGORIES`
                    : `TÜRKÇE PSİKİYATRİ ANSİKLOPEDİSİ · ${allEncyclopediaEntries.length} KAVRAM · 14 KATEGORİ`}
                </span>
                <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                  {isEn ? 'Symptoms & Psychiatry A–Z' : 'Belirtiler & Psikiyatri A–Z'}
                </h2>
                <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
                  {isEn
                    ? 'A searchable, evidence-grounded encyclopedia spanning clinical symptoms, psychopathologic phenomena, neuroscience concepts, CBT/psychodynamic terms, and research literacy.'
                    : 'Günlük hayatta yaşanan belirtilerden psikiyatrik terimlere, nörobilimden araştırma metodolojisi ve halk dili arayışlarına kadar genişletilmiş, kaynaklı başvuru dizini.'}
                </p>
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#AAB7C4]" />
                <input
                  type="text"
                  value={symptomSearchQuery}
                  onChange={(e) => setSymptomSearchQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? `Search ${allEncyclopediaEntries.length} concepts (e.g. mania, RSD, DMN)...`
                      : `${allEncyclopediaEntries.length} kavramda ara (örn. mani, RSD, DMN)...`
                  }
                  aria-label={isEn ? 'Search symptom or psychiatric concept' : 'Belirti veya psikiyatrik kavram ara'}
                  className="w-full min-h-[40px] pl-8 pr-8 py-2 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
                {symptomSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setSymptomSearchQuery('')}
                    aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                    className="absolute right-2.5 top-2.5 text-[#566A77] hover:text-[#1B2A41] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 4 Entry Point Bridges */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectTab('disorders')}
                className="text-left p-3 rounded-2xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] transition-colors cursor-pointer"
              >
                <div className="text-xs font-semibold text-[#0F1C2E]">
                  {isEn ? '1. Psychiatric Disorders' : '1. Psikiyatrik Hastalıklar'}
                </div>
                <div className="text-[11px] text-[#4E616E] mt-0.5">
                  {isEn ? 'Depression, bipolar, OCD guides →' : 'Depresyon, bipolar, OKB rehberleri →'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSymptomTypeFilter(prev => prev === 'symptom' ? 'ALL' : 'symptom')}
                className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                  symptomTypeFilter === 'symptom'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                <div className="text-xs font-semibold">{isEn ? '2. Symptoms' : '2. Belirtiler'}</div>
                <div className={`text-[11px] mt-0.5 ${symptomTypeFilter === 'symptom' ? 'text-white/80' : 'text-[#4E616E]'}`}>
                  {isEn ? 'Anhedonia, insomnia, palpitations' : 'Keyif alamama, uykusuzluk, çarpıntı'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSymptomTypeFilter(prev => prev === 'terminology' ? 'ALL' : 'terminology')}
                className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                  symptomTypeFilter === 'terminology'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                <div className="text-xs font-semibold">{isEn ? '3. Terms & Syndromes' : '3. Terimler & Sendromlar'}</div>
                <div className={`text-[11px] mt-0.5 ${symptomTypeFilter === 'terminology' ? 'text-white/80' : 'text-[#4E616E]'}`}>
                  {isEn ? 'Mania, psychosis, dissociation, Capgras' : 'Mani, psikoz, dissosiyasyon, Capgras'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSymptomTypeFilter(prev => prev === 'treatment' ? 'ALL' : 'treatment')}
                className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                  symptomTypeFilter === 'treatment'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                <div className="text-xs font-semibold">{isEn ? '4. Treatments & Terms' : '4. Tedavi & Klinik Terimler'}</div>
                <div className={`text-[11px] mt-0.5 ${symptomTypeFilter === 'treatment' ? 'text-white/80' : 'text-[#4E616E]'}`}>
                  {isEn ? 'SSRIs, lithium, EMDR, ECT, rTMS' : 'SSRI, lityum, EMDR, EKT, rTMS'}
                </div>
              </button>
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-1">
              <button
                type="button"
                onClick={() => setSymptomCategoryFilter('ALL')}
                className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  symptomCategoryFilter === 'ALL'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                }`}
              >
                {isEn ? `All Categories (${allEncyclopediaEntries.length})` : `Tüm Kategoriler (${allEncyclopediaEntries.length})`}
              </button>
              {PSYCHIATRY_AZ_CATEGORIES.map((cat) => {
                const count = allEncyclopediaEntries.filter(i => i.category === cat).length;
                const isActive = symptomCategoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSymptomCategoryFilter(cat)}
                    className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                    }`}
                  >
                    {isEn ? ENGLISH_AZ_CATEGORIES[cat] : cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* A-Z Alphabet Strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pt-2 border-t border-[#E9EEF3]">
              <span className="text-[11px] font-mono font-semibold tracking-[0.06em] text-[#566A77] mr-1 shrink-0">A–Z</span>
              {activeLetterGroups.map((ltr) => {
                const isAct = symptomLetterFilter === ltr.id;
                return (
                  <button
                    key={ltr.id}
                    type="button"
                    onClick={() => setSymptomLetterFilter(ltr.id)}
                    className={`min-w-[30px] h-[30px] px-1.5 rounded-lg text-xs font-mono tabular-nums font-medium border transition-colors shrink-0 cursor-pointer ${
                      isAct
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                        : 'bg-white hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]/85'
                    }`}
                  >
                    {ltr.label}
                  </button>
                );
              })}
            </div>

            {/* Results Counter + Reset + Expand Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77]">
              <span className="tabular-nums">
                {isEn ? 'Displayed concepts:' : 'Gösterilen kavram:'}{' '}
                <strong className="text-[#0F1C2E] font-mono tabular-nums">{filteredSymptoms.length}</strong> / <span className="font-mono">{allEncyclopediaEntries.length}</span>
              </span>
              <div className="flex items-center gap-3">
                {filteredSymptoms.length > 60 && !symptomSearchQuery && symptomCategoryFilter === 'ALL' && symptomLetterFilter === 'ALL' && (
                  <button
                    type="button"
                    onClick={() => setShowAllDirectory((prev) => !prev)}
                    className="text-xs font-medium text-[#1B2A41] hover:underline cursor-pointer"
                  >
                    {showAllDirectory
                      ? (isEn ? 'Show Compact Preview' : 'Özet Görünüme Dön')
                      : (isEn ? `Show All ${filteredSymptoms.length} Entries` : `Tüm ${filteredSymptoms.length} Kavramı Listele`)}
                  </button>
                )}
                {(symptomSearchQuery || symptomCategoryFilter !== 'ALL' || symptomTypeFilter !== 'ALL' || symptomLetterFilter !== 'ALL') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSymptomSearchQuery('');
                      setSymptomCategoryFilter('ALL');
                      setSymptomTypeFilter('ALL');
                      setSymptomLetterFilter('ALL');
                    }}
                    className="text-xs font-medium text-[#1B2A41] hover:underline cursor-pointer"
                  >
                    {isEn ? 'Reset All Filters' : 'Tüm Filtreleri Sıfırla'}
                  </button>
                )}
              </div>
            </div>

            {/* Scientific Editorial Index (SEO-crawlable standalone anchors for all 458 concepts) */}
            {filteredSymptoms.length > 0 ? (
              <div className="max-h-[420px] overflow-y-auto pr-2 divide-y divide-[#D5DEE7]">
                {groupedEncyclopediaEntries.map(([letter, entries]) => (
                  <div
                    key={letter}
                    className="py-5 first:pt-1 last:pb-1 flex flex-col md:flex-row md:items-start gap-2.5 md:gap-8"
                  >
                    <div className="md:w-20 shrink-0 flex md:flex-col items-baseline md:items-start justify-between md:justify-start gap-2">
                      <span
                        className="font-serif font-normal text-[48px] sm:text-[56px] md:text-[72px] leading-none tracking-tight text-[#AAB7C4] select-none"
                        aria-label={letter}
                      >
                        {letter}
                      </span>
                      <span className="text-[10.5px] font-mono tabular-nums text-[#566A77]">
                        {entries.length}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 divide-y divide-[#D5DEE7]">
                      {entries.map((item) => {
                        const isExpandedItem = 'enSlug' in item;
                        const isExpandedDraft = 'isExpandedDraft' in item && item.isExpandedDraft;
                        const isSelected = isExpandedItem
                          ? activeExpandedTerm?.slug === item.slug
                          : !activeExpandedTerm && rawActiveSymptom.slug === item.slug;
                        const displayLabel = isExpandedItem
                          ? (isEn ? item.englishLabel : item.label)
                          : (isEn ? getEnglishSymptomView(item).label : item.label);
                        const categoryLabel = isExpandedItem
                          ? (isEn ? (ENGLISH_AZ_CATEGORIES[item.category] || item.category) : item.category)
                          : (isEn ? getEnglishSymptomView(item).categoryEn : item.category);
                        const href = isExpandedItem
                          ? getRoutePath(
                              'patient',
                              undefined,
                              `${isEn ? 'symptoms' : 'belirtiler'}/${isEn ? item.enSlug : item.slug}`,
                              lang
                            )
                          : getRoutePath(
                              'patient',
                              undefined,
                              `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(item, lang)}`,
                              lang
                            );

                        return (
                          <a
                            key={isExpandedItem ? `exp-${item.slug}` : item.slug}
                            href={href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleSelectSymptom(item);
                            }}
                            className={`group min-h-[42px] py-2.5 px-2.5 -mx-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors ${
                              isSelected
                                ? 'bg-[#1B2A41] text-white'
                                : 'text-[#0F1C2E] hover:bg-[#F7F8F6]'
                            }`}
                          >
                            <span className="min-w-0 flex items-center gap-2">
                              <span className="text-[13px] sm:text-sm font-medium truncate">
                                {displayLabel}
                              </span>
                            </span>

                            <span className="flex items-center gap-2.5 shrink-0">
                              <span
                                className={`hidden sm:inline text-[11px] font-normal truncate max-w-[190px] ${
                                  isSelected ? 'text-white/75' : 'text-[#566A77]'
                                }`}
                              >
                                {categoryLabel}
                              </span>
                              <ChevronRight
                                className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                                  isSelected ? 'text-white/85' : 'text-[#AAB7C4] group-hover:text-[#1B2A41]'
                                }`}
                              />
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center bg-[#F7F8F6] border border-dashed border-[#D5DEE7] rounded-2xl text-xs text-[#4E616E]">
                {isEn
                  ? 'No concepts matched your filter and search query. Reset filters to view the full directory.'
                  : 'Seçili filtre ve arama terimiyle eşleşen kavram bulunamadı. Filtreleri sıfırlayarak tüm dizini görüntüleyebilirsiniz.'}
              </div>
            )}
          </section>
            );

            const articleNode = pendingExpandedMeta ? (
          <article
            key={`pending-${pendingExpandedMeta.slug}`}
            className="bg-white border border-[#D5DEE7]/85 rounded-3xl p-6 sm:p-9 space-y-6 min-h-[900px]"
            aria-busy="true"
          >
            <header className="space-y-3 border-b border-[#E9EEF3] pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium border border-[#D5DEE7]">
                    {isEn ? 'Psychiatry A–Z' : 'Psikiyatri A–Z'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#fdf8ee] text-[#6d4b0f] font-medium border border-[#e7d8b5]">
                    {pendingExpandedMeta.editorialReviewStatus === 'physician_reviewed'
                      ? (isEn ? 'Clinical Reference' : 'Klinik Başvuru')
                      : (isEn ? 'Editorial Draft' : 'Editoryal Taslak')}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                {isSpecificSymptomDetail ? (
                  <h1 className="font-serif font-semibold text-2xl sm:text-[30px] text-[#0F1C2E] leading-tight">
                    {isEn ? pendingExpandedMeta.labelEn : pendingExpandedMeta.labelTr}
                  </h1>
                ) : (
                  <h3 className="font-serif font-semibold text-2xl sm:text-[30px] text-[#0F1C2E] leading-tight">
                    {isEn ? pendingExpandedMeta.labelEn : pendingExpandedMeta.labelTr}
                  </h3>
                )}
                <div className="text-xs sm:text-sm text-[#4E616E] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-medium text-[#1B2A41]">
                    {isEn ? pendingExpandedMeta.englishTerm : pendingExpandedMeta.medicalTermTr}
                  </span>
                  <span className="text-[#AAB7C4]">·</span>
                  <span className="italic">
                    {isEn ? pendingExpandedMeta.medicalTermTr : pendingExpandedMeta.englishTerm}
                  </span>
                </div>
              </div>
            </header>

            <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 max-w-[74ch] space-y-3">
              <p className="text-[15px] sm:text-base text-[#0F1C2E] leading-relaxed">
                {isEn ? pendingExpandedMeta.shortAnswerEn : pendingExpandedMeta.shortAnswerTr}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[420px]">
              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="h-3.5 w-36 rounded bg-[#E9EEF3]" />
                <div className="h-3 w-full rounded bg-[#E9EEF3]/80" />
                <div className="h-3 w-5/6 rounded bg-[#E9EEF3]/80" />
                <div className="h-3 w-4/5 rounded bg-[#E9EEF3]/80" />
              </div>
              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="h-3.5 w-40 rounded bg-[#E9EEF3]" />
                <div className="h-3 w-full rounded bg-[#E9EEF3]/80" />
                <div className="h-3 w-11/12 rounded bg-[#E9EEF3]/80" />
                <div className="h-3 w-3/4 rounded bg-[#E9EEF3]/80" />
              </div>
            </div>

            {(() => {
              const azAddendum = getExisting20ForAzSlug(pendingExpandedMeta.slug);
              const azRareCrossLinks = getRare25CrossLinksForAzSlug(pendingExpandedMeta.slug);
              if (!azAddendum && azRareCrossLinks.length === 0) return null;
              return (
                <div className="space-y-4 border-t border-[#E9EEF3] pt-5">
                  {azAddendum && (
                    <div className="rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] p-4 sm:p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold uppercase tracking-wider text-[#1B2A41]">
                          {isEn ? 'Clinical Clarification Addendum' : 'Klinik Derinleştirme Notu'}
                        </span>
                        <span className="text-[#566A77]">
                          {isEn ? 'Editorial draft · Pending review' : 'Editoryal taslak · İnceleme bekliyor'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#0F1C2E]">
                        {isEn ? azAddendum.plainLanguageQueryEn : azAddendum.plainLanguageQueryTr}
                      </p>
                      <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                        {isEn ? azAddendum.proposedAddendumEn : azAddendum.proposedAddendumTr}
                      </p>
                    </div>
                  )}

                  {azRareCrossLinks.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                        {isEn ? 'Related Merak Concepts (Under Review)' : 'İlgili Merak Kavramları (İncelemede)'}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {azRareCrossLinks.map((cand) => {
                          const candSlug = isEn ? cand.slugEn : cand.slugTr;
                          const href = `${getRoutePath('merak', undefined, undefined, lang)}?candidate=${encodeURIComponent(candSlug)}`;
                          return (
                            <a
                              key={cand.id}
                              href={href}
                              rel="nofollow"
                              onClick={(e) => {
                                e.preventDefault();
                                handlePortalJump('merak', undefined, `candidate:${candSlug}`);
                              }}
                              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] inline-flex items-center gap-1.5 transition-colors"
                            >
                              <span>{cand.name[lang]}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#566A77]" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {pendingExpandedMeta.references.length > 0 && (
              <div className="border-t border-[#D5DEE7] pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#566A77]">
                <span>
                  <strong className="text-[#0F1C2E]">
                    {isEn ? 'Topic References (General Bibliography):' : 'Konu Kaynakçası (Genel Referanslar):'}
                  </strong>{' '}
                  {pendingExpandedMeta.references.join(' · ')}
                </span>
              </div>
            )}
          </article>
            ) : (
          <article
            key={activeExpandedTerm ? `exp-${activeExpandedTerm.slug}` : `core-${rawActiveSymptom.slug}`}
            className="bg-white border border-[#D5DEE7]/85 rounded-3xl p-6 sm:p-9 space-y-6"
          >
            {activeExpandedTerm?.relatedLabModule && onOpenExperimentalLab && (
              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#0F1C2E]">
                <span className="font-medium text-[#0F1C2E]">
                  {isEn ? 'Interactive 3D Neurobiology Model Available' : 'İlişkili İnteraktif 3D Nörobiyoloji Simülasyonu'}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenExperimentalLab(mapLabModuleToScene(activeExpandedTerm.relatedLabModule))}
                  className="min-h-[34px] px-3 py-1 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-xl font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Open 3D Lab' : '3D Labı Aç'}</span>
                </button>
              </div>
            )}

            <header className="space-y-3 border-b border-[#E9EEF3] pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium border border-[#D5DEE7]">
                    {activeExpandedTerm
                      ? (isEn ? (ENGLISH_AZ_CATEGORIES[activeExpandedTerm.category] || activeExpandedTerm.category) : activeExpandedTerm.category)
                      : (isEn ? activeSymptomEn.categoryEn : activeSymptom.category)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#F7F8F6] text-[#4E616E] border border-[#D5DEE7]">
                    {activeExpandedTerm
                      ? (isEn ? ENGLISH_ENTRY_TYPE_LABELS[activeExpandedTerm.entryType] : ENTRY_TYPE_LABELS[activeExpandedTerm.entryType])
                      : (isEn ? activeSymptomEn.entryTypeEn : ENTRY_TYPE_LABELS[activeSymptom.entryType])}
                  </span>
                  {activeExpandedTerm && (
                    <span
                      className={`px-2.5 py-0.5 rounded-lg font-medium border ${
                        SCIENTIFIC_STATUS_LABELS[activeExpandedTerm.clinicalStatus].cls
                      }`}
                    >
                      {isEn
                        ? SCIENTIFIC_STATUS_LABELS[activeExpandedTerm.clinicalStatus].en
                        : SCIENTIFIC_STATUS_LABELS[activeExpandedTerm.clinicalStatus].tr}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeSymptom.targetDisorderKey === 'acil-durumlar') {
                        handleSelectTab('emergencies');
                      } else if (activeSymptom.targetDisorderKey in DISORDERS_PATIENT_DATA) {
                        setActiveTab('disorders');
                        handleSelectDisorder(activeSymptom.targetDisorderKey as DisorderKey);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (onOpenClinicalDisorder && DISORDERS_DATA.some(d => d.id === activeSymptom.targetDisorderKey)) {
                        onOpenClinicalDisorder(activeSymptom.targetDisorderKey);
                      } else {
                        setActiveTab('disorders');
                        handleSelectDisorder(getInitialDisorderKey(activeSymptom.targetDisorderKey));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#E9EEF3] hover:bg-[#1B2A41] text-[#1B2A41] hover:text-white border border-[#D5DEE7] hover:border-[#1B2A41] text-xs font-medium rounded-xl transition-colors cursor-pointer"
                  >
                    <span>
                      {isEn
                        ? activeSymptom.targetDisorderKey === 'acil-durumlar'
                          ? 'Open Crisis Helplines'
                          : ENGLISH_DISORDER_NAMES[activeSymptom.targetDisorderKey]?.name ||
                            ENGLISH_DISORDER_GUIDES[activeSymptom.targetDisorderKey as DisorderKey]?.name ||
                            'Explore Related Condition Guide'
                        : activeSymptom.targetLabel}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                {isSpecificSymptomDetail ? (
                  <h1 className="font-serif font-semibold text-2xl sm:text-[30px] text-[#0F1C2E] leading-tight">
                    {activeExpandedTerm
                      ? (isEn ? activeExpandedTerm.englishLabel : activeExpandedTerm.label)
                      : (isEn ? activeSymptomEn.label : activeSymptom.label)}
                  </h1>
                ) : (
                  <h3 className="font-serif font-semibold text-2xl sm:text-[30px] text-[#0F1C2E] leading-tight">
                    {activeExpandedTerm
                      ? (isEn ? activeExpandedTerm.englishLabel : activeExpandedTerm.label)
                      : (isEn ? activeSymptomEn.label : activeSymptom.label)}
                  </h3>
                )}
                <div className="text-xs sm:text-sm text-[#4E616E] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-medium text-[#1B2A41]">
                    {isEn ? activeSymptom.englishTerm : activeSymptom.medicalTerm}
                  </span>
                  <span className="text-[#AAB7C4]">·</span>
                  <span className="italic">
                    {isEn ? activeSymptom.medicalTerm : activeSymptom.englishTerm}
                  </span>
                </div>
              </div>

              {activeSymptom.laySynonyms.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-[#566A77] mr-1">
                    {isEn ? 'Related terms & expressions:' : 'Halk dilinde / İfadeler:'}
                  </span>
                  {activeSymptom.laySynonyms.map((syn, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-[#F7F8F6] border border-[#D5DEE7] text-[#3B4E5C]"
                    >
                      &ldquo;{syn}&rdquo;
                    </span>
                  ))}
                </div>
              )}
            </header>

            {/* Emergency Warning Box if applicable */}
            {activeSymptom.emergencySigns && activeSymptom.emergencySigns.length > 0 && (
              <div className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c2d29]">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>
                      {isEn
                        ? (activeExpandedTerm ? 'Emergency Warning Signs' : activeSymptomEn.emergencyTitle)
                        : 'Acil Uyarı İşaretleri'}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#4a2b2a]">
                    {activeSymptom.emergencySigns.map((em, idx) => (
                      <li key={idx}>• {em}</li>
                    ))}
                  </ul>
                </div>
                {isEn ? (
                  <button
                    type="button"
                    onClick={() => handleSelectTab('emergencies')}
                    className="min-h-[40px] px-4 py-2 bg-[#8c2d29] hover:bg-[#73221f] text-white text-xs font-medium rounded-xl inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Regional Crisis Lines (112 / 999 / 911)</span>
                  </button>
                ) : (
                  <a
                    href="tel:112"
                    className="min-h-[40px] px-4 py-2 bg-[#8c2d29] hover:bg-[#73221f] text-white text-xs font-medium rounded-xl inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>112 Acil Ara</span>
                  </a>
                )}
              </div>
            )}

            {/* Plain-language core answer */}
            <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 max-w-[74ch] space-y-3">
              <p className="text-[15px] sm:text-base text-[#0F1C2E] leading-relaxed">
                {activeExpandedTerm
                  ? activeExpandedTerm.shortAnswer
                  : (isEn ? activeSymptomEn.shortAnswer : activeSymptom.shortAnswer)}
              </p>
              {activeExpandedTerm && (
                <div className="pt-3 border-t border-[#D5DEE7] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#2D3E4A]">
                  <div className="p-3 rounded-xl bg-white/80 border border-[#D5DEE7]">
                    <strong className="text-[#1B2A41] block mb-1">
                      {isEn ? 'Clinical Formulation' : 'Klinik Çerçeve'}
                    </strong>
                    <p className="leading-relaxed">{activeExpandedTerm.professionalExplanation}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/80 border border-[#D5DEE7]">
                    <strong className="text-[#1B2A41] block mb-1">
                      {isEn ? 'Mechanisms & Evidence Models' : 'Mekanizma & Kuramsal Model'}
                    </strong>
                    <p className="leading-relaxed">{activeExpandedTerm.mechanismsAndModels}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Grid 1: Signs & Daily Examples vs Clinical Features & Differential Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                    {isEn ? activeSymptomEn.keySignsTitle : 'Başlıca İşaretler'}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#2D3E4A]">
                    {activeSymptom.keySigns.map((sign, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#1B2A41] font-bold">•</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeSymptom.dailyLifeExamples.length > 0 && (
                  <div className="pt-3 border-t border-[#D5DEE7] space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#4E616E]">
                      {isEn ? 'Everyday Clinical Examples' : 'Günlük Yaşamdan Örnekler'}
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#3B4E5C]">
                      {activeSymptom.dailyLifeExamples.map((ex, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#566A77]">–</span>
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                    {isEn ? 'Psychopathologic Features' : 'Klinik Özellikler'}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#2D3E4A]">
                    {activeSymptom.clinicalFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#1B2A41] font-bold">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#D5DEE7] space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#4E616E]">
                    {isEn ? activeSymptomEn.comparisonTitle : 'Benzer Kavramlarla Farkı'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                    {activeSymptom.comparisonWithSimilar}
                  </p>
                </div>
              </div>
            </div>

            {/* Associated Conditions Split Cleanly */}
            <section className="space-y-3 border-t border-[#E9EEF3] pt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                {isEn ? 'Differential Causes & Clinical Context' : 'Olası Nedenler & Klinik Çerçeve'}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5">
                  <div className="text-xs font-semibold text-[#0F1C2E]">
                    {isEn ? 'Psychiatric Conditions' : 'Psikiyatrik Durumlar'}
                  </div>
                  <ul className="space-y-1 text-xs text-[#2D3E4A]">
                    {activeSymptom.associatedConditions.psychiatric.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5">
                  <div className="text-xs font-semibold text-[#0F1C2E]">
                    {isEn ? 'Medical, Neurologic & Medication Effects' : 'Tıbbi, Nörolojik & İlaç Etkileri'}
                  </div>
                  <ul className="space-y-1 text-xs text-[#2D3E4A]">
                    {activeSymptom.associatedConditions.medicalNeuroDrug.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>

                {activeSymptom.associatedConditions.nonPathological &&
                  activeSymptom.associatedConditions.nonPathological.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#E9EEF3]/70 border border-[#D5DEE7] space-y-1.5">
                    <div className="text-xs font-semibold text-[#0F1C2E]">
                      {isEn ? 'Non-Pathologic / Situational Responses' : 'Hastalık Dışı / Olağan Tepkiler'}
                    </div>
                    <ul className="space-y-1 text-xs text-[#2D3E4A]">
                      {activeSymptom.associatedConditions.nonPathological.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* Evaluation & When to Seek Help */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-[#D5DEE7] pt-5">
              <div className="p-4 rounded-2xl bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>{isEn ? activeSymptomEn.evaluationTitle : 'Hekim Değerlendirmesi Nasıl Yapılır?'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {activeSymptom.evaluationProcess}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#E9EEF3] border border-[#D5DEE7] space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>{isEn ? activeSymptomEn.seekHelpTitle : 'Ne Zaman Başvurulmalı?'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {activeSymptom.whenToSeekHelp}
                </p>
              </div>
            </div>

            {/* Optional FAQs */}
            {activeSymptom.faqs && activeSymptom.faqs.length > 0 && (
              <div className="space-y-2.5 border-t border-[#D5DEE7] pt-5 max-w-[74ch]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                  {isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}
                </div>
                {activeSymptom.faqs.map((f, idx) => {
                  const isOpen = expandedAzFaqIndex === idx;
                  return (
                    <div key={idx} className="border border-[#D5DEE7] rounded-2xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setExpandedAzFaqIndex(isOpen ? null : idx)}
                        className="w-full min-h-[40px] px-4 py-2.5 text-left flex items-center justify-between gap-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-xs sm:text-sm font-medium text-[#0F1C2E] cursor-pointer"
                      >
                        <span>{f.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3 bg-white text-xs sm:text-sm text-[#2D3E4A] leading-relaxed border-t border-[#D5DEE7]">
                          {f.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Related A-Z Slugs (capped to 5 initially with optional toggle) */}
            {activeSymptom.relatedSlugs && activeSymptom.relatedSlugs.length > 0 && (
              <div className="border-t border-[#D5DEE7] pt-4 space-y-2">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Related Psychiatry A–Z Concepts' : 'İlişkili Psikiyatri A–Z Kavramları'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(showAllRelatedSlugs ? activeSymptom.relatedSlugs : activeSymptom.relatedSlugs.slice(0, 5)).map((relSlug) => {
                    const relItem = allEncyclopediaEntries.find(
                      s => s.slug === relSlug || ('enSlug' in s && s.enSlug === relSlug)
                    );
                    if (!relItem) return null;
                    const isRelExpItem = 'enSlug' in relItem;
                    const isRelDraft = 'isExpandedDraft' in relItem && relItem.isExpandedDraft;
                    const relLabel = isRelExpItem
                      ? (isEn ? relItem.englishLabel : relItem.label)
                      : (isEn ? getEnglishSymptomView(relItem).label : relItem.label);
                    const href = isRelExpItem
                      ? getRoutePath('patient', undefined, `${isEn ? 'symptoms' : 'belirtiler'}/${isEn ? relItem.enSlug : relItem.slug}`, lang)
                      : getRoutePath('patient', undefined, `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(relItem, lang)}`, lang);
                    return (
                      <a
                        key={relSlug}
                        href={href}
                        rel={isRelDraft ? 'nofollow' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectSymptom(relItem);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] transition-colors inline-flex items-center gap-1"
                      >
                        <span>{relLabel}</span>
                        <ChevronRight className="w-3 h-3 text-[#AAB7C4]" />
                      </a>
                    );
                  })}
                  {activeSymptom.relatedSlugs.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setShowAllRelatedSlugs((v) => !v)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-semibold text-[#1B2A41] cursor-pointer"
                    >
                      {showAllRelatedSlugs
                        ? isEn ? 'Show fewer' : 'Daha az göster'
                        : isEn ? `View all (${activeSymptom.relatedSlugs.length})` : `Tümünü gör (${activeSymptom.relatedSlugs.length})`}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Additive Existing20 Editorial Deepening (never replaces existing content) */}
            {(() => {
              const effectiveAzSlug = activeExpandedTerm?.slug || selectedExpandedSlug || activeSymptom.slug;
              const azAddendum = getExisting20ForAzSlug(effectiveAzSlug);
              const azRareCrossLinks = getRare25CrossLinksForAzSlug(effectiveAzSlug);
              if (!azAddendum && azRareCrossLinks.length === 0) return null;
              return (
                <div className="space-y-4 border-t border-[#E9EEF3] pt-5">
                  {azAddendum && (
                    <div className="rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] p-4 sm:p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold uppercase tracking-wider text-[#1B2A41]">
                          {isEn ? 'Clinical Clarification Addendum' : 'Klinik Derinleştirme Notu'}
                        </span>
                        <span className="text-[#566A77]">
                          {isEn ? 'Editorial draft · Pending review' : 'Editoryal taslak · İnceleme bekliyor'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#0F1C2E]">
                        {isEn ? azAddendum.plainLanguageQueryEn : azAddendum.plainLanguageQueryTr}
                      </p>
                      <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                        {isEn ? azAddendum.proposedAddendumEn : azAddendum.proposedAddendumTr}
                      </p>
                    </div>
                  )}

                  {azRareCrossLinks.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                        {isEn ? 'Related Merak Concepts (Under Review)' : 'İlgili Merak Kavramları (İncelemede)'}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {azRareCrossLinks.map((cand) => {
                          const candSlug = isEn ? cand.slugEn : cand.slugTr;
                          const href = `${getRoutePath('merak', undefined, undefined, lang)}?candidate=${encodeURIComponent(candSlug)}`;
                          return (
                            <a
                              key={cand.id}
                              href={href}
                              rel="nofollow"
                              onClick={(e) => {
                                e.preventDefault();
                                handlePortalJump('merak', undefined, `candidate:${candSlug}`);
                              }}
                              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] inline-flex items-center gap-1.5 transition-colors"
                            >
                              <span>{cand.name[lang]}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#566A77]" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Primary References */}
            <div className="border-t border-[#D5DEE7] pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#566A77]">
              <span>
                <strong className="text-[#0F1C2E]">
                  {isEn ? 'Topic References (General Bibliography):' : 'Konu Kaynakçası (Genel Referanslar):'}
                </strong>{' '}
                {activeSymptom.references.join(' · ')}
              </span>
              <span>
                {isEn
                  ? 'Educational reference only · Formal clinical diagnosis requires physician evaluation.'
                  : 'Bilgilendirme amaçlıdır · Klinik tanı hekim muayenesi ile konur.'}
              </span>
            </div>
          </article>
            );

            if (isSpecificSymptomDetail) {
              return (
                <div className="space-y-6">
                  <div className="bg-white border border-[#D5DEE7] rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-[#4E616E] min-w-0">
                      <a
                        href={getRoutePath('patient', undefined, isEn ? 'symptoms' : 'belirtiler', lang)}
                        onClick={(e) => {
                          e.preventDefault();
                          const baseTarget = isEn ? 'symptoms' : 'belirtiler';
                          setSelectedExpandedSlug(null);
                          onSyncTarget?.(baseTarget);
                          updateRouteUrl({ portal: 'patient', targetId: baseTarget, lang }, true);
                        }}
                        className="hover:text-[#1B2A41] font-medium shrink-0"
                      >
                        {isEn ? 'Psychiatry A–Z' : 'Psikiyatri A–Z'}
                      </a>
                      <span className="text-[#AAB7C4]">/</span>
                      <span className="font-semibold text-[#0F1C2E] truncate">
                        {pendingExpandedMeta
                          ? (isEn ? pendingExpandedMeta.labelEn : pendingExpandedMeta.labelTr)
                          : activeExpandedTerm
                          ? (isEn ? activeExpandedTerm.englishLabel : activeExpandedTerm.label)
                          : (isEn ? activeSymptomEn.label : activeSymptom.label)}
                      </span>
                    </div>
                    <a
                      href="#az-directory-section"
                      className="min-h-[36px] px-3 py-1 rounded-lg bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#1B2A41] font-medium inline-flex items-center gap-1.5 shrink-0"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>
                        {isEn ? `Search A–Z (${allEncyclopediaEntries.length})` : `A–Z Dizinde Ara (${allEncyclopediaEntries.length})`}
                      </span>
                    </a>
                  </div>
                  {articleNode}
                  <PsychopediaDisplay
                    context="az_term_detail"
                    active="az"
                    tone="light"
                    onNavigatePortal={handlePortalJump}
                  />
                  {directoryNode}
                </div>
              );
            }

            return (
              <div className="space-y-6">
                {directoryNode}
                {articleNode}
              </div>
            );
          })()}
        </div>
      )}

      {/* Section 18 Patient Education & Crisis Limitation Banner */}
      <footer className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 text-xs text-[#4E616E] leading-relaxed">
        {isEn ? (
          <>
            <strong className="text-[#0F1C2E]">Medical Education &amp; Emergency Notice:</strong> All guides, symptom summaries, and medication FAQs in this portal are strictly educational; they do not substitute for personal medical diagnosis, treatment, or emergency care. If you experience thoughts of self-harm, acute psychosis, or severe physical symptoms, please call <strong>988 (US/CA), 112 (EU/TR), or 999 (UK)</strong> or visit the nearest emergency department immediately.
          </>
        ) : (
          <>
            <strong className="text-[#0F1C2E]">Bilgilendirme ve Acil Durum Notu:</strong> Bu portalda sunulan hastalık rehberleri, belirti tanımları ve tedavi özetleri genel bilgilendirme amaçlıdır; kişisel tıbbi tanı, tedavi veya acil müdahale yerine geçmez. Kendinize zarar verme düşüncesi, akut psikoz veya şiddetli bedensel belirtiler yaşıyorsanız vakit kaybetmeden <strong>112 Acil Çağrı Merkezi</strong>&apos;ni arayınız veya en yakın acil servise başvurunuz.
          </>
        )}
      </footer>
    </div>
  );
};
