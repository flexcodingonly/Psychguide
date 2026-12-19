import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  BookOpen,
  Compass,
  Calculator,
  ArrowRight,
  Sparkles,
  Pill,
  Flame,
  Brain,
  Filter,
  FlaskConical
} from 'lucide-react';
import { DISORDERS_DATA } from '../data/disordersData';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../i18n/enGuidelinesData';
import { RESEARCH_STUDIES_DATA } from '../data/researchHubData';
import { SCALES_DATA } from '../data/scalesData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { EMERGENCY_TOPICS_DATA } from '../data/emergencyData';
import { EMERGENCY_TOPICS_DATA_EN } from '../i18n/enProtocolsPart1';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';
import { SEXUAL_HEALTH_MODULES, SEXUAL_HEALTH_TOPICS } from '../data/sexualHealthData';
import { NEUROPSYCHIATRY_CATEGORIES, NEUROPSYCHIATRY_TOPICS } from '../data/neuropsychiatry';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ENGLISH_DISORDER_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_SCALE_TITLES,
  ENGLISH_EXPERIMENTAL_META,
  ENGLISH_EMERGENCY_META,
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  getEnglishSymptomView
} from '../i18n/enContentMap';
import { getSymptomSlug } from '../i18n/enSymptomsData';
import {
  normalizeSearchText,
  generateEnRegionalVariants
} from '../utils/searchNormalization';
import { PSYCHODYNAMIC_TITLES, getRoutePath } from '../utils/seoConfig';
import type { ConversationalQueryMapping } from '../i18n/seoKeywordRegistry';
import type { ExpandedAZEntry } from '../data/psychiatryAZ/encyclopediaTypes';
import type { ClinicalComparisonItem } from '../data/clinicalComparisonsData';
import type { NeuroscienceConcept } from '../data/neuroscienceEducationData';
import type { ResearchMethodologyConcept } from '../data/researchMethodologyData';
import type { ExpandedPsychologyConcept } from '../data/psychodynamicsExpandedData';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: NavSection, targetId?: string) => void;
  onSwitchPortal?: (
    portal: UserPortalMode,
    section?: NavSection,
    targetId?: string,
    preserveSearch?: boolean
  ) => void;
  onOpenClinicalTool?: (toolId: string) => void;
  initialQuery?: string;
}

export type SearchCategory =
  | 'all'
  | 'concepts'
  | 'disorders'
  | 'medications'
  | 'scales'
  | 'tools'
  | 'emergency'
  | 'guidelines'
  | 'research'
  | 'psychodynamic'
  | 'sexual_health'
  | 'neuropsychiatry';

interface SupplementalSearchEntry {
  id: string;
  cat: SearchCategory;
  catLabel: string;
  title: string;
  sub: string;
  badge?: string;
  approved?: boolean;
  reviewStatus?: string;
  portal:
    | 'patient'
    | 'professional'
    | 'psychodynamic'
    | 'sexual_health'
    | 'neuropsychiatry'
    | 'experimental'
    | 'research'
    | 'resources'
    | 'child_psychiatry'
    | 'evidence_hub'
    | 'evidence_constellation'
    | 'prescribing_assistant'
    | 'medcalc_hub'
    | 'lab_atlas'
    | 'medpsych_nexus'
    | 'adverse_effects'
    | 'merak'
    | 'psychopedia'
    | 'phenomena';
  section?: NavSection;
  targetId?: string;
  terms: string;
}

const MAX_RENDERED_RESULTS = 80;

// Turkish & English character-tolerant normalization
export function normalizeTurkish(str: string): string {
  return normalizeSearchText(str);
}

export function buildExpandedQueries(
  normQuery: string,
  synonymMap: Record<string, string[]>
): string[] {
  if (!normQuery) return [];
  const terms = new Set<string>([normQuery]);
  for (const regVar of generateEnRegionalVariants(normQuery)) {
    terms.add(normalizeTurkish(regVar));
  }
  const direct = synonymMap[normQuery];
  if (direct) {
    direct.forEach(t => terms.add(normalizeTurkish(t)));
  }
  const tokens = normQuery.split(' ').filter(t => t.length >= 3);
  for (const tok of tokens) {
    for (const regTok of generateEnRegionalVariants(tok)) {
      terms.add(normalizeTurkish(regTok));
    }
    const mapped = synonymMap[tok];
    if (mapped) {
      mapped.forEach(t => terms.add(normalizeTurkish(t)));
    }
  }
  return Array.from(terms).filter(Boolean);
}

function matchesAnyQuery(text: string | undefined, queries: string[]): boolean {
  if (!text) return false;
  const norm = normalizeTurkish(text);
  if (!norm) return false;
  return queries.some(q => norm.includes(q));
}

export function scoreQuickSearchCandidate(params: {
  normQuery: string;
  expandedQueries: string[];
  primaryFields: Array<string | undefined>;
  secondaryFields?: Array<string | undefined>;
  bodyFields?: Array<string | undefined>;
  authorityBoost?: number;
}): number {
  const {
    normQuery,
    expandedQueries,
    primaryFields,
    secondaryFields = [],
    bodyFields = [],
    authorityBoost = 50
  } = params;

  if (!normQuery) return 0;

  const normPrimaries = primaryFields.map(f => normalizeTurkish(f || '')).filter(Boolean);
  const normSecondaries = secondaryFields.map(f => normalizeTurkish(f || '')).filter(Boolean);
  const normBodies = bodyFields.map(f => normalizeTurkish(f || '')).filter(Boolean);

  let matchScore = 0;

  for (const p of normPrimaries) {
    if (p === normQuery) {
      matchScore = Math.max(matchScore, 1200);
    } else if (p.startsWith(normQuery)) {
      matchScore = Math.max(matchScore, 820);
    } else if (normQuery.length >= 2 && p.split(/[\s/()-]+/).some(word => word === normQuery)) {
      matchScore = Math.max(matchScore, 760);
    } else if (normQuery.length >= 2 && p.split(/[\s/()-]+/).some(word => word.startsWith(normQuery))) {
      matchScore = Math.max(matchScore, 640);
    } else if (p.includes(normQuery)) {
      matchScore = Math.max(matchScore, 500);
    } else if (expandedQueries.some(q => q !== normQuery && p.includes(q))) {
      matchScore = Math.max(matchScore, 340);
    }
  }

  for (const s of normSecondaries) {
    if (s === normQuery) {
      matchScore = Math.max(matchScore, 700);
    } else if (s.startsWith(normQuery)) {
      matchScore = Math.max(matchScore, 420);
    } else if (s.includes(normQuery)) {
      matchScore = Math.max(matchScore, 280);
    } else if (expandedQueries.some(q => q !== normQuery && s.includes(q))) {
      matchScore = Math.max(matchScore, 190);
    }
  }

  const queryTokens = normQuery.split(' ').filter(t => t.length >= 2);
  if (queryTokens.length >= 2) {
    const combinedHead = `${normPrimaries.join(' ')} ${normSecondaries.join(' ')}`;
    if (queryTokens.every(tok => combinedHead.includes(tok))) {
      matchScore = Math.max(matchScore, 440);
    }
  }

  if (matchScore === 0) {
    for (const b of normBodies) {
      if (b.includes(normQuery)) {
        matchScore = Math.max(matchScore, 95);
      } else if (expandedQueries.some(q => q !== normQuery && b.includes(q))) {
        matchScore = Math.max(matchScore, 65);
      }
    }
    if (matchScore === 0 && queryTokens.length >= 2) {
      const combinedAll = `${normPrimaries.join(' ')} ${normSecondaries.join(' ')} ${normBodies.join(' ')}`;
      if (queryTokens.every(tok => combinedAll.includes(tok))) {
        matchScore = Math.max(matchScore, 120);
      }
    }
  }

  if (matchScore === 0) return 0;
  return matchScore + authorityBoost;
}

interface SearchResultItem {
  id: string;
  category: SearchCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  badge?: string;
  isApproved?: boolean;
  score: number;
  icon: React.ReactNode;
  action: () => void;
}

const TOOL_KEY_BY_SUPPLEMENTAL_ID: Record<string, string> = {
  'calc-qtc': 'qtc',
  'calc-crcl': 'crcl',
  'calc-lithium-tdm': 'lithium',
  'calc-cpz-switch': 'switching',
  'calc-bzd-eq': 'benzo',
  'calc-clozapine-anc': 'neuropsych'
};

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSwitchPortal,
  onOpenClinicalTool,
  initialQuery = ''
}) => {
  const { isEn } = useLanguage();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('all');
  const [onlyApproved, setOnlyApproved] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expandedAzData, setExpandedAzData] = useState<ExpandedAZEntry[]>([]);
  const [comparisonsData, setComparisonsData] = useState<ClinicalComparisonItem[]>([]);
  const [neuroData, setNeuroData] = useState<NeuroscienceConcept[]>([]);
  const [methodologyData, setMethodologyData] = useState<ResearchMethodologyConcept[]>([]);
  const [psychExpandedData, setPsychExpandedData] = useState<ExpandedPsychologyConcept[]>([]);
  const [synonymMap, setSynonymMap] = useState<Record<string, string[]>>({});
  const [conversationalMappings, setConversationalMappings] = useState<ConversationalQueryMapping[]>([]);
  const [supplementalIndex, setSupplementalIndex] = useState<SupplementalSearchEntry[]>([]);
  const [isLoadingExtras, setIsLoadingExtras] = useState(false);
  const supplementalCacheRef = useRef<{ tr?: SupplementalSearchEntry[]; en?: SupplementalSearchEntry[] }>({});
  const expandedLoadedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !expandedLoadedRef.current) {
      expandedLoadedRef.current = true;
      setIsLoadingExtras(true);
      Promise.all([
        import('../data/psychiatryAZ/expandedAZCatalog').then(m => m.EXPANDED_AZ_ENTRIES),
        import('../data/clinicalComparisonsData').then(m => m.CLINICAL_COMPARISONS_DATA),
        import('../data/neuroscienceEducationData').then(m => m.NEUROSCIENCE_CONCEPTS_DATA),
        import('../data/researchMethodologyData').then(m => m.RESEARCH_METHODOLOGY_DATA),
        import('../data/psychodynamicsExpandedData').then(m => m.PSYCHOLOGY_EXPANDED_CONCEPTS),
        import('../i18n/seoKeywordRegistry').then(m => ({
          synonyms: m.INTERNAL_SEARCH_SYNONYM_MAP,
          conversational: m.CONVERSATIONAL_QUERY_MAPPINGS
        }))
      ])
        .then(([az, comp, neuro, meth, psych, seoReg]) => {
          setExpandedAzData(az);
          setComparisonsData(comp);
          setNeuroData(neuro);
          setMethodologyData(meth);
          setPsychExpandedData(psych);
          setSynonymMap(seoReg.synonyms);
          setConversationalMappings(seoReg.conversational);
          setIsLoadingExtras(false);
        })
        .catch(() => {
          expandedLoadedRef.current = false;
          setIsLoadingExtras(false);
        });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const langKey: 'tr' | 'en' = isEn ? 'en' : 'tr';
    const cached = supplementalCacheRef.current[langKey];
    if (cached) {
      setSupplementalIndex(cached);
      return;
    }
    let cancelled = false;
    fetch(`/search-index-${langKey}.json`)
      .then(res => (res.ok ? res.json() : []))
      .then((data: SupplementalSearchEntry[]) => {
        if (!cancelled && Array.isArray(data)) {
          supplementalCacheRef.current[langKey] = data;
          setSupplementalIndex(data);
        }
      })
      .catch(() => {
        // Non-blocking fallback: core in-memory datasets still search normally
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, isEn]);

  useEffect(() => {
    if (isOpen) {
      if (!wasOpenRef.current) {
        previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setQuery(initialQuery || '');
        setSelectedCategory('all');
        setSelectedIndex(0);
      } else if (initialQuery) {
        setQuery(initialQuery);
        setSelectedIndex(0);
      }
      wasOpenRef.current = true;

      const rafId = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      const timerId = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 45);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timerId);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    }
    setQuery('');
    setSelectedCategory('all');
    setOnlyApproved(false);
    setSelectedIndex(0);
  }, [isOpen, initialQuery]);

  const normQuery = useMemo(() => normalizeTurkish(query), [query]);
  const expandedQueries = useMemo(() => buildExpandedQueries(normQuery, synonymMap), [normQuery, synonymMap]);

  // Comprehensive multi-domain bilingual search results with deterministic relevance ranking
  const allResults = useMemo<SearchResultItem[]>(() => {
    if (!normQuery) return [];

    const items: SearchResultItem[] = [];
    const seenIds = new Set<string>();

    // 1. Clinical Disorders (DSM-5-TR / ICD-11)
    DISORDERS_DATA.forEach(d => {
      const enMeta = ENGLISH_DISORDER_NAMES[d.id];
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [d.name, enMeta?.name, d.dsmCode],
        secondaryFields: [d.category, enMeta?.category, d.id],
        bodyFields: [d.summary],
        authorityBoost: 92
      });

      if (score > 0) {
        const itemId = `disorder-${d.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'disorders',
          categoryLabel: isEn ? 'Diagnosis' : 'Tanı Ölçütü',
          title: isEn && enMeta ? enMeta.name : d.name,
          subtitle: isEn && enMeta
            ? `${enMeta.category} · DSM: ${d.dsmCode}`
            : `${d.category} · DSM: ${d.dsmCode} · ${d.summary.slice(0, 75)}...`,
          badge: d.dsmCode,
          score,
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate('disorders', d.id);
            onClose();
          }
        });
      }
    });

    // 2. Psychotropic Medications
    MEDICATIONS_DATA.forEach(m => {
      const brandStr = m.brandNamesTR.join(' ');
      const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
      const enClass = ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [m.genericName, enName, ...m.brandNamesTR],
        secondaryFields: [m.drugClass, enClass, ...m.indications, brandStr],
        authorityBoost: 92
      });

      if (score > 0) {
        const itemId = `med-${m.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'medications',
          categoryLabel: isEn ? 'Drug Monograph' : 'İlaç Monografı',
          title: isEn
            ? `${enName} (${m.brandNamesTR.slice(0, 2).join(', ')})`
            : `${m.genericName} (${m.brandNamesTR.slice(0, 2).join(', ')})`,
          subtitle: isEn
            ? m.isDraft
              ? enClass
              : `${enClass} · t1/2: ${m.halfLife} · Start: ${m.startingDose}`
            : m.isDraft
              ? m.drugClass
              : `${m.drugClass} · Başlangıç: ${m.startingDose} · Hedef: ${m.targetDose}`,
          badge: isEn ? enClass : m.drugClass,
          score,
          icon: <Pill className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate('treatments', m.id);
            onClose();
          }
        });
      }
    });

    // 3. Validated Clinical Scales
    SCALES_DATA.forEach(s => {
      const enTitle = ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name;
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [s.code, s.name, enTitle],
        secondaryFields: [s.targetCondition, s.category, s.id],
        authorityBoost: 90
      });

      if (score > 0) {
        const itemId = `scale-${s.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'scales',
          categoryLabel: isEn ? 'Clinical Scale' : 'Klinik Ölçek',
          title: `[${s.code}] ${isEn ? enTitle : s.name}`,
          subtitle: isEn
            ? `${s.questions.length} Items · Clinical Severity & Cutoff Reference`
            : `${s.targetCondition} · ${s.questions.length} Soru · Zaman: ${s.timeframe}`,
          badge: s.code,
          score,
          icon: <Calculator className="w-4 h-4 text-[#724e10]" />,
          action: () => {
            onNavigate('scales', s.id);
            onClose();
          }
        });
      }
    });

    // 4. Core Clinical Tools & Calculators (aligned IDs with supplementalIndex to prevent duplicates)
    const tools: Array<{
      id: string;
      toolKey?: string;
      name: string;
      enName: string;
      desc: string;
      enDesc: string;
      keywords: string[];
      section: NavSection;
    }> = [
      {
        id: 'calc-qtc',
        toolKey: 'qtc',
        name: 'EKG QTc Hesaplayıcı',
        enName: 'ECG QTc Calculator',
        desc: 'Fridericia, Bazett, Framingham ve Hodges formülleri ile kare sayısı analizi',
        enDesc: 'Fridericia, Bazett, Framingham, and Hodges correction formulas',
        keywords: ['qtc', 'ekg', 'ecg', 'fridericia', 'bazett', 'torsades'],
        section: 'tables'
      },
      {
        id: 'calc-crcl',
        toolKey: 'crcl',
        name: 'Kreatinin Klerensi (CrCl)',
        enName: 'Creatinine Clearance (CrCl)',
        desc: 'Cockcroft-Gault formülü ve böbrek yetmezliği doz ayarlaması',
        enDesc: 'Cockcroft-Gault equation and renal dose adjustment reference',
        keywords: ['crcl', 'kreatinin', 'creatinine', 'cockcroft', 'gault', 'bobrek', 'renal'],
        section: 'tables'
      },
      {
        id: 'calc-lithium-tdm',
        toolKey: 'lithium',
        name: 'Lityum Düzey & TDM Güvenlik Hesaplayıcısı',
        enName: 'Lithium Level & TDM Safety Estimator',
        desc: 'Terapötik ilaç izlemi (TDM), 12 saat çukur düzey ve EXTRIP güvenlik kuralları',
        enDesc: 'Therapeutic drug monitoring, 12h trough level, and EXTRIP toxicity thresholds',
        keywords: ['lityum', 'lithium', 'tdm', 'extrip', 'cukur', 'trough'],
        section: 'tables'
      },
      {
        id: 'tool-interactions',
        toolKey: 'interactions',
        name: 'İlaç & Besin Etkileşim Radarı',
        enName: 'Drug & Food Interaction Radar',
        desc: 'CYP450 inhibisyonu, serotonin sendromu, QTc riski ve gıda etkileşimleri',
        enDesc: 'CYP450 metabolism, serotonin syndrome, QTc prolongation, and dietary risks',
        keywords: ['etkilesim', 'interaction', 'cyp450', 'cyp', 'serotonin'],
        section: 'tables'
      },
      {
        id: 'calc-cpz-switch',
        toolKey: 'switching',
        name: 'Antipsikotik CPZ Eşdeğerliği & Switch Simülatörü',
        enName: 'Antipsychotic CPZ Equivalence & Cross-Titration',
        desc: 'Klorpromazin eşdeğer dozu ve çapraz titrasyon planı',
        enDesc: 'Chlorpromazine equivalents and antipsychotic cross-titration planner',
        keywords: ['cpz', 'klorpromazin', 'chlorpromazine', 'switch', 'titrasyon', 'antipsikotik'],
        section: 'tables'
      },
      {
        id: 'tool-mse',
        name: 'MSE Atlası & Canlı Epikriz Oluşturucu',
        enName: 'MSE Atlas & Live Note Builder',
        desc: 'Ruhsal durum muayenesi terim atlası ve otomatik adli epikriz metni',
        enDesc: 'Mental Status Examination terminology atlas and structured clinical write-up',
        keywords: ['mse', 'ruhsal durum', 'epikriz', 'mental status'],
        section: 'assessment'
      }
    ];

    tools.forEach(t => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [t.name, t.enName],
        secondaryFields: t.keywords,
        bodyFields: [t.desc, t.enDesc],
        authorityBoost: 90
      });

      if (score > 0) {
        seenIds.add(t.id);
        items.push({
          id: t.id,
          category: 'tools',
          categoryLabel: isEn ? 'Clinical Tool' : 'Klinik Araç',
          title: isEn ? t.enName : t.name,
          subtitle: isEn ? t.enDesc : t.desc,
          badge: isEn ? 'Tool' : 'Araç',
          score,
          icon: <Calculator className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (t.toolKey && onOpenClinicalTool) {
              onOpenClinicalTool(t.toolKey);
            } else {
              onNavigate(t.section);
            }
            onClose();
          }
        });
      }
    });

    // 5. Emergency Protocols
    const emergencyList = isEn ? EMERGENCY_TOPICS_DATA_EN : EMERGENCY_TOPICS_DATA;
    emergencyList.forEach(e => {
      const enEm = ENGLISH_EMERGENCY_META[e.id];
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [e.title, enEm?.title],
        secondaryFields: [e.category, e.id],
        bodyFields: [e.quickSummary, enEm?.desc],
        authorityBoost: 88
      });

      if (score > 0) {
        const itemId = `emergency-${e.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'emergency',
          categoryLabel: isEn ? 'Emergency Protocol' : 'Acil Protokol',
          title: e.title,
          subtitle: isEn
            ? (e.quickSummary || enEm?.desc || '').slice(0, 90)
            : `${e.category} · ${(e.quickSummary || '').slice(0, 80)}...`,
          badge: isEn ? '988 / 112' : '112 / Acil',
          score,
          icon: <Flame className="w-4 h-4 text-[#8c2d29]" />,
          action: () => {
            onNavigate('emergency', e.id);
            onClose();
          }
        });
      }
    });

    // 6. Canonical Symptoms & Psychiatry A-Z (176 entries)
    COMMON_SYMPTOMS_DATA.forEach(sym => {
      const symEn = getEnglishSymptomView(sym);
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [sym.label, sym.medicalTerm, sym.englishTerm, symEn.label],
        secondaryFields: [sym.category, symEn.categoryEn, ...sym.laySynonyms],
        bodyFields: [sym.shortAnswer, symEn.shortAnswer],
        authorityBoost: 78
      });

      if (score > 0) {
        const itemId = `az-${sym.slug}`;
        seenIds.add(itemId);
        const localizedSlug = getSymptomSlug(sym, isEn ? 'en' : 'tr');
        items.push({
          id: itemId,
          category: 'concepts',
          categoryLabel: isEn ? 'Psychiatry A–Z' : 'Psikiyatri A–Z',
          title: isEn
            ? `${symEn.label} (${sym.englishTerm})`
            : `${sym.label} (${sym.medicalTerm})`,
          subtitle: isEn
            ? `${symEn.categoryEn} · ${symEn.shortAnswer.slice(0, 80)}...`
            : `${sym.category} · ${sym.shortAnswer.slice(0, 75)}...`,
          badge: isEn ? symEn.categoryEn : sym.category,
          score,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) {
              onSwitchPortal('patient', undefined, `${isEn ? 'symptoms' : 'belirtiler'}/${localizedSlug}`);
            } else {
              onNavigate('disorders');
            }
            onClose();
          }
        });
      }
    });

    // 7. Conversational Natural-Language & Lay Distress Intent Mappings
    if (normQuery.length >= 3) {
      conversationalMappings.forEach(mapping => {
        const exprMatch = mapping.expressions.some(expr => {
          const normExpr = normalizeTurkish(expr);
          if (expandedQueries.some(eq => normExpr.includes(eq) || eq.includes(normExpr))) return true;
          const queryWords = normQuery.split(' ').filter(w => w.length >= 3);
          return queryWords.length >= 2 && queryWords.every(w => normExpr.includes(w));
        });
        const titleScore = scoreQuickSearchCandidate({
          normQuery,
          expandedQueries,
          primaryFields: [mapping.titleTr, mapping.titleEn],
          secondaryFields: mapping.expressions,
          bodyFields: [mapping.subtitleTr, mapping.subtitleEn],
          authorityBoost: 72
        });
        const score = exprMatch ? Math.max(titleScore, 360) : titleScore;

        if (score > 0) {
          const itemId = `conv-${mapping.id}`;
          if (seenIds.has(itemId)) return;
          seenIds.add(itemId);
          items.push({
            id: itemId,
            category: 'concepts',
            categoryLabel: isEn ? 'Guided Topic' : 'Eğitici Rehber',
            title: isEn ? mapping.titleEn : mapping.titleTr,
            subtitle: isEn
              ? `${mapping.subtitleEn} · ${mapping.clinicalCautionEn}`
              : `${mapping.subtitleTr} · ${mapping.clinicalCautionTr}`,
            badge: isEn ? 'Guide' : 'Rehber',
            score,
            icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />,
            action: () => {
              if (mapping.targetPortal === 'professional' && mapping.targetSection) {
                onNavigate(mapping.targetSection, mapping.targetId);
              } else if (onSwitchPortal) {
                onSwitchPortal(mapping.targetPortal, mapping.targetSection, mapping.targetId);
              } else {
                onNavigate('disorders');
              }
              onClose();
            }
          });
        }
      });
    }

    // 8. Clinical Guidelines
    const guidelinesList = isEn ? CLINICAL_GUIDELINES_DATA_EN : CLINICAL_GUIDELINES_DATA;
    guidelinesList.forEach(g => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [g.title, g.shortTitle],
        secondaryFields: [g.category, g.sourceReference],
        bodyFields: [g.executiveSummary],
        authorityBoost: 62
      });

      if (score > 0) {
        const itemId = `guideline-${g.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'guidelines',
          categoryLabel: isEn ? 'Guideline' : 'Kılavuz',
          title: g.title,
          subtitle: `${g.sourceReference} · ${g.executiveSummary.slice(0, 80)}...`,
          badge: g.shortTitle,
          score,
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate('references');
            onClose();
          }
        });
      }
    });

    // 9. Psychodynamic Concepts (All 20 articles)
    Object.entries(PSYCHODYNAMIC_TITLES).forEach(([idStr, p]) => {
      const enArticle = ENGLISH_PSYCHODYNAMIC_ARTICLES[Number(idStr)];
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [p.title, p.concept, enArticle?.title, enArticle?.concept],
        secondaryFields: [enArticle?.categoryLabel],
        bodyFields: [p.summary, enArticle?.summary],
        authorityBoost: 62
      });

      if (score > 0) {
        const itemId = `psych-${idStr}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'psychodynamic',
          categoryLabel: isEn ? 'Psychodynamic' : 'Psikodinamik',
          title: isEn && enArticle ? enArticle.title : p.title,
          subtitle: isEn && enArticle
            ? `${enArticle.categoryLabel} · ${enArticle.concept}`
            : `${p.concept} · ${p.summary.slice(0, 75)}...`,
          badge: isEn ? 'Psychodynamic' : 'Psikodinamik',
          score,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('psychodynamic', undefined, idStr);
            onClose();
          }
        });
      }
    });

    // 9b. Sexuality & Psychology (8 modules + 64 topics)
    SEXUAL_HEALTH_MODULES.forEach(mod => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [mod.titleTr, mod.titleEn],
        secondaryFields: ['cinsellik', 'psikoseksuel', 'sexuality', 'sexual medicine', mod.trSlug, mod.enSlug],
        bodyFields: [mod.summaryTr, mod.summaryEn, mod.scopeTr, mod.scopeEn],
        authorityBoost: 72
      });
      if (score > 0) {
        const itemId = `sh-mod-${mod.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'sexual_health',
          categoryLabel: isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji',
          title: isEn ? mod.titleEn : mod.titleTr,
          subtitle: isEn ? mod.summaryEn.slice(0, 95) : mod.summaryTr.slice(0, 90),
          badge: isEn ? `Module ${mod.number}` : `Modül ${mod.number}`,
          score,
          icon: <Brain className="w-4 h-4 text-[#514156]" />,
          action: () => {
            if (onSwitchPortal) {
              onSwitchPortal('sexual_health', undefined, isEn ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`);
            }
            onClose();
          }
        });
      }
    });

    SEXUAL_HEALTH_TOPICS.forEach(topic => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [topic.titleTr, topic.titleEn],
        secondaryFields: [...(topic.searchAliasesTr || []), ...(topic.searchAliasesEn || []), topic.trSlug, topic.enSlug],
        bodyFields: [topic.paragraphsTr[0], topic.paragraphsEn[0]],
        authorityBoost: topic.contentStatus === 'substantive' ? 76 : 52
      });
      if (score > 0) {
        const itemId = `sh-topic-${topic.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'sexual_health',
          categoryLabel: isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji',
          title: isEn ? topic.titleEn : topic.titleTr,
          subtitle: (isEn ? topic.paragraphsEn[0] : topic.paragraphsTr[0] || '').slice(0, 95),
          badge: `#${String(topic.number).padStart(2, '0')}`,
          score,
          icon: <BookOpen className="w-4 h-4 text-[#514156]" />,
          action: () => {
            if (onSwitchPortal) {
              onSwitchPortal('sexual_health', undefined, isEn ? topic.enSlug : topic.trSlug);
            }
            onClose();
          }
        });
      }
    });

    // 9c. Neuropsychiatry (12 domains + 96 topics)
    NEUROPSYCHIATRY_CATEGORIES.forEach(cat => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [cat.nameTr, cat.nameEn, cat.shortTr, cat.shortEn],
        secondaryFields: ['noropsikiyatri', 'neuropsychiatry', cat.trSlug, cat.enSlug, cat.anatomicalFocusTr, cat.anatomicalFocusEn],
        bodyFields: [cat.descriptionTr, cat.descriptionEn],
        authorityBoost: 74
      });
      if (score > 0) {
        const itemId = `np-cat-${cat.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'neuropsychiatry',
          categoryLabel: isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri',
          title: isEn ? cat.nameEn : cat.nameTr,
          subtitle: (isEn ? cat.descriptionEn : cat.descriptionTr).slice(0, 95),
          badge: `${isEn ? 'Domain' : 'Alan'} ${cat.code}`,
          score,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) {
              onSwitchPortal('neuropsychiatry', undefined, `cat:${cat.id}`);
            }
            onClose();
          }
        });
      }
    });

    NEUROPSYCHIATRY_TOPICS.forEach(topic => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [topic.titleTr, topic.titleEn, topic.code],
        secondaryFields: [topic.subtitleTr, topic.subtitleEn, topic.trSlug, topic.enSlug, topic.icdDsmFramingTr, topic.icdDsmFramingEn],
        bodyFields: [topic.summaryTr, topic.summaryEn, topic.neurobiologyTr, topic.neurobiologyEn],
        authorityBoost: 78
      });
      if (score > 0) {
        const itemId = `np-topic-${topic.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'neuropsychiatry',
          categoryLabel: isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri',
          title: isEn ? topic.titleEn : topic.titleTr,
          subtitle: (isEn ? topic.subtitleEn : topic.subtitleTr).slice(0, 95),
          badge: topic.code,
          score,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) {
              onSwitchPortal('neuropsychiatry', undefined, isEn ? topic.enSlug : topic.trSlug);
            }
            onClose();
          }
        });
      }
    });

    // 10. Experimental 3D Lab exhibits (All 10 scenes)
    const experimentalTrMap: Record<string, { title: string; desc: string }> = {
      interactions: {
        title: 'Deneysel (3D): İlaç Etkileşim Ağı',
        desc: 'Lityum, Klozapin, CYP450 ve QTc ilaç etkileşimlerini 3D uzayda inceleyin'
      },
      synapse: {
        title: 'Deneysel (3D): Sinaptik Reseptör Laboratuvarı',
        desc: 'SERT, 5-HT2A, D2 ve GABA-A reseptör farmakolojisinin 3D simülasyonu'
      },
      pk: {
        title: 'Deneysel (3D): Farmakokinetik & Kararlı Durum',
        desc: 'Sertralin, fluoksetin, venlafaksin ve lityum kararlı durum plazma eğrileri'
      },
      circuits: {
        title: 'Deneysel (3D): Beyin Devreleri & Limbik Atlas',
        desc: 'Prefrontal korteks, amigdala, hipokampus ve OKB CSTC devrelerinin 3D modeli'
      },
      sleep: {
        title: 'Deneysel (3D): Uyku Mimarisi & Sirkadiyen Ritim',
        desc: 'REM/N3 uyku evreleri, SCN biyolojik saati ve mavi ışık/kafein simülasyonu'
      },
      hpa: {
        title: 'Deneysel (3D): HPA Ekseni & Kortizol Döngüsü',
        desc: 'Hipotalamus CRH, hipofiz ACTH ve adrenal kortizol stres aksı simülasyonu'
      },
      autonomic: {
        title: 'Deneysel (3D): Otonom Sinir Sistemi & Vagus',
        desc: 'Sempatik panik yanıtı, vagal fren, kalp hızı değişkenliği (HRV) ve nefes'
      },
      neuromodulation: {
        title: 'Deneysel (3D): rTMS, tDCS & EKT Laboratuvarı',
        desc: 'Manyetik bobin akısı, DLPFC uyarımı ve girişimsel nöromodülasyon atlası'
      },
      mindmap: {
        title: 'Deneysel (3D): Psikiyatrik Zihin & Tanı Haritası',
        desc: 'Tanılar, nörobiyoloji/psikodinamik katman ve terapiler arası 3D ağ'
      },
      defense: {
        title: 'Deneysel (3D): Savunma Mekanizmaları & Benlik',
        desc: 'İlkel, nevrotik ve olgun ego savunma kalkanlarının psikodinamik 3D modeli'
      }
    };

    ENGLISH_EXPERIMENTAL_META.forEach((exp) => {
      const trMeta = experimentalTrMap[exp.key];
      const trTitle = trMeta?.title || exp.label;
      const trDesc = trMeta?.desc || exp.caption;
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [trTitle, exp.label],
        secondaryFields: ['experimental', 'deneysel', '3d lab', exp.badge],
        bodyFields: [trDesc, exp.caption],
        authorityBoost: 60
      });

      if (score > 0) {
        const itemId = `exp-${exp.key}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'tools',
          categoryLabel: isEn ? 'Experimental (3D)' : 'Deneysel (3D)',
          title: isEn ? `Experimental: ${exp.label}` : trTitle,
          subtitle: isEn ? exp.caption : trDesc,
          badge: '3D Lab',
          score,
          icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('experimental', undefined, isEn ? exp.enSlug : exp.trSlug);
            onClose();
          }
        });
      }
    });

    // 11. Research Hub Studies & Trials
    RESEARCH_STUDIES_DATA.forEach(st => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [st.title.tr, st.title.en],
        secondaryFields: [st.journalOrAuthority, st.pmid, st.doi, ...st.tags],
        bodyFields: [st.citation, st.changesPracticeSummary.tr, st.changesPracticeSummary.en],
        authorityBoost: 58
      });

      if (score > 0) {
        const itemId = `research-${st.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'research',
          categoryLabel: isEn ? 'Research' : 'Araştırma',
          title: isEn ? st.title.en : st.title.tr,
          subtitle: `${st.year} · ${st.journalOrAuthority} · ${
            isEn ? st.changesPracticeSummary.en : st.changesPracticeSummary.tr
          }`.slice(0, 110),
          badge: String(st.year),
          score,
          icon: <FlaskConical className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('research', undefined, st.id);
            try {
              window.dispatchEvent(new CustomEvent('trp:research-target', { detail: st.id }));
            } catch {
              // ignore
            }
            onClose();
          }
        });
      }
    });

    // 12. Differential Clinical Comparisons (39 pairs)
    comparisonsData.forEach(comp => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [comp.titleTr, comp.titleEn, comp.entityATr, comp.entityBTr, comp.entityAEn, comp.entityBEn],
        bodyFields: [comp.overlapTr, comp.overlapEn],
        authorityBoost: 48
      });

      if (score > 0) {
        const itemId = `comp-${comp.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'concepts',
          categoryLabel: isEn ? 'Comparison' : 'Karşılaştırma',
          title: isEn ? comp.titleEn : comp.titleTr,
          subtitle: isEn ? comp.overlapEn.slice(0, 90) : comp.overlapTr.slice(0, 85),
          badge: isEn ? 'Differential' : 'Ayırıcı',
          score,
          icon: <Compass className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            const basePath = getRoutePath('patient', undefined, isEn ? 'symptoms' : 'belirtiler', isEn ? 'en' : 'tr');
            try {
              window.history.replaceState(null, '', `${basePath}?tab=comparisons`);
              window.dispatchEvent(new CustomEvent('trp:az-query-change'));
            } catch {
              // ignore
            }
            if (onSwitchPortal) {
              onSwitchPortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler', true);
            }
            onClose();
          }
        });
      }
    });

    // 13. Neuroscience & Brain Networks (38 modules)
    neuroData.forEach(nm => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [nm.titleTr, nm.titleEn],
        secondaryFields: [nm.clinicalLinkTr, nm.clinicalLinkEn],
        bodyFields: [nm.summaryTr, nm.summaryEn],
        authorityBoost: 46
      });

      if (score > 0) {
        const itemId = `neuro-${nm.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'concepts',
          categoryLabel: isEn ? 'Neuroscience' : 'Nörobilim',
          title: isEn ? nm.titleEn : nm.titleTr,
          subtitle: isEn ? nm.summaryEn.slice(0, 90) : nm.summaryTr.slice(0, 85),
          badge: isEn ? 'Brain Circuit' : 'Beyin Ağı',
          score,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            const basePath = getRoutePath('patient', undefined, isEn ? 'symptoms' : 'belirtiler', isEn ? 'en' : 'tr');
            try {
              window.history.replaceState(null, '', `${basePath}?tab=neuroscience`);
              window.dispatchEvent(new CustomEvent('trp:az-query-change'));
            } catch {
              // ignore
            }
            if (onSwitchPortal) {
              onSwitchPortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler', true);
            }
            onClose();
          }
        });
      }
    });

    // 14. Research Methodology & EBM (34 concepts)
    methodologyData.forEach(rm => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [rm.titleTr, rm.titleEn],
        bodyFields: [rm.definitionTr, rm.definitionEn],
        authorityBoost: 44
      });

      if (score > 0) {
        const itemId = `meth-${rm.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'research',
          categoryLabel: isEn ? 'Methodology' : 'Metodoloji',
          title: isEn ? rm.titleEn : rm.titleTr,
          subtitle: isEn ? rm.definitionEn.slice(0, 90) : rm.definitionTr.slice(0, 85),
          badge: 'EBM',
          score,
          icon: <FlaskConical className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('research', undefined, 'methodology');
            try {
              window.dispatchEvent(new CustomEvent('trp:research-target', { detail: 'methodology' }));
            } catch {
              // ignore
            }
            onClose();
          }
        });
      }
    });

    // 15. Expanded Psychodynamics, CBT & Attachment Concepts (48 concepts)
    psychExpandedData.forEach(pc => {
      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [pc.titleTr, pc.titleEn],
        secondaryFields: [pc.frameworkLabelTr, pc.frameworkLabelEn, pc.domain],
        bodyFields: [pc.summaryTr, pc.summaryEn],
        authorityBoost: 44
      });

      if (score > 0) {
        const itemId = `psych-exp-${pc.id}`;
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'psychodynamic',
          categoryLabel: isEn ? 'Psychology' : 'Psikoloji',
          title: isEn ? pc.titleEn : pc.titleTr,
          subtitle: isEn ? pc.summaryEn.slice(0, 90) : pc.summaryTr.slice(0, 85),
          badge: pc.domain.toUpperCase(),
          score,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('psychodynamic', undefined, undefined);
            onClose();
          }
        });
      }
    });

    // 16. Expanded Psychiatry A-Z (282 entries with standalone localized URLs & editorial status)
    for (const entry of expandedAzData) {
      const termSlug = isEn ? entry.enSlug : entry.slug;
      const itemId = `az-exp-${termSlug}`;
      const isReviewed = entry.editorialReviewStatus === 'physician_reviewed';

      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [entry.medicalTermTr, entry.englishTerm, entry.labelTr, entry.labelEn],
        secondaryFields: [
          entry.category,
          ...entry.laySynonymsTr,
          ...entry.laySynonymsEn,
          ...entry.searchQueriesTr,
          ...entry.searchQueriesEn
        ],
        bodyFields: [entry.shortAnswerTr, entry.shortAnswerEn],
        authorityBoost: isReviewed ? 74 : 36
      });

      if (score > 0) {
        seenIds.add(itemId);
        items.push({
          id: itemId,
          category: 'concepts',
          categoryLabel: isEn ? 'A–Z Encyclopedia' : 'A–Z Ansiklopedi',
          title: isEn
            ? `${entry.labelEn} (${entry.englishTerm})`
            : `${entry.labelTr} (${entry.medicalTermTr})`,
          subtitle: isEn
            ? entry.shortAnswerEn.slice(0, 90)
            : entry.shortAnswerTr.slice(0, 85),
          badge: isReviewed
            ? (isEn ? 'A–Z' : 'A–Z')
            : (isEn ? 'A–Z' : 'A–Z'),
          isApproved: isReviewed,
          score,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            const targetPath = `${isEn ? 'symptoms' : 'belirtiler'}/${termSlug}`;
            if (onSwitchPortal) {
              onSwitchPortal('patient', undefined, targetPath);
            } else {
              onNavigate('disorders');
            }
            onClose();
          }
        });
      }
    }

    // 17. Supplemental Language-Specific Semantic Index (Guides, Therapies, Defenses, MSE sections, Interactions, Special Areas, MedCalc, LabAtlas, MedPsych)
    supplementalIndex.forEach(entry => {
      if (seenIds.has(entry.id)) return;
      const isGuide = entry.id.startsWith('cond-') || entry.id === 'portal-child-psychiatry';
      const isCoreToolOrTherapy =
        entry.id.startsWith('calc-') ||
        entry.id.startsWith('therapy-') ||
        entry.id.startsWith('special-') ||
        entry.id.startsWith('def-');
      const isEntryApproved =
        entry.approved !== false &&
        entry.reviewStatus !== 'pending_physician_review' &&
        entry.reviewStatus !== 'draft' &&
        entry.reviewStatus !== 'reference_only' &&
        entry.reviewStatus !== 'unreviewed';

      const score = scoreQuickSearchCandidate({
        normQuery,
        expandedQueries,
        primaryFields: [entry.title],
        secondaryFields: [entry.catLabel, entry.badge],
        bodyFields: [entry.terms, entry.sub],
        authorityBoost: isGuide ? 76 : isCoreToolOrTherapy ? 56 : isEntryApproved ? 40 : 28
      });

      if (score <= 0) return;
      seenIds.add(entry.id);
      const mappedToolKey = TOOL_KEY_BY_SUPPLEMENTAL_ID[entry.id];

      items.push({
        id: entry.id,
        category: entry.cat,
        categoryLabel: entry.catLabel,
        title: entry.title,
        subtitle: entry.sub,
        badge: entry.badge,
        isApproved: isEntryApproved,
        score,
        icon:
          entry.cat === 'medications' ? (
            <Pill className="w-4 h-4 text-[#1B2A41]" />
          ) : entry.cat === 'tools' ? (
            <Calculator className="w-4 h-4 text-[#1B2A41]" />
          ) : entry.cat === 'research' ? (
            <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
          ) : entry.cat === 'disorders' ? (
            <BookOpen className="w-4 h-4 text-[#1B2A41]" />
          ) : (
            <Brain className="w-4 h-4 text-[#1B2A41]" />
          ),
        action: () => {
          if (mappedToolKey && onOpenClinicalTool) {
            onOpenClinicalTool(mappedToolKey);
          } else if (entry.portal === 'professional' && entry.section) {
            onNavigate(entry.section, entry.targetId);
          } else if (onSwitchPortal) {
            onSwitchPortal(entry.portal, entry.section, entry.targetId);
          } else {
            onNavigate('disorders');
          }
          onClose();
        }
      });
    });

    items.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, isEn ? 'en' : 'tr'));
    return items;
  }, [
    normQuery,
    expandedQueries,
    onNavigate,
    onSwitchPortal,
    onOpenClinicalTool,
    onClose,
    isEn,
    expandedAzData,
    comparisonsData,
    neuroData,
    methodologyData,
    psychExpandedData,
    conversationalMappings,
    supplementalIndex
  ]);

  // Filtered by selected category tab and optional approval filter, then capped for snappy rendering
  const categoryMatchedResults = useMemo(() => {
    const pool = onlyApproved ? allResults.filter(r => r.isApproved !== false) : allResults;
    if (selectedCategory === 'all') return pool;
    return pool.filter(r => r.category === selectedCategory);
  }, [allResults, selectedCategory, onlyApproved]);

  const filteredResults = useMemo(
    () => categoryMatchedResults.slice(0, MAX_RENDERED_RESULTS),
    [categoryMatchedResults]
  );

  // Clamp selectedIndex when filtered results shrink or become empty
  useEffect(() => {
    if (filteredResults.length === 0) {
      setSelectedIndex(0);
    } else if (selectedIndex >= filteredResults.length) {
      setSelectedIndex(filteredResults.length - 1);
    }
  }, [filteredResults.length, selectedIndex]);

  // Keep keyboard-selected result scrolled into view
  useEffect(() => {
    if (!isOpen || filteredResults.length === 0) return;
    const container = resultsContainerRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(`[data-result-index="${selectedIndex}"]`);
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, selectedIndex, filteredResults.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || e.defaultPrevented) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (filteredResults.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev < filteredResults.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : filteredResults.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const active = filteredResults[selectedIndex];
        if (active) {
          active.action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex, onClose]);

  if (!isOpen) return null;

  const filterPills: { id: SearchCategory; label: string }[] = isEn
    ? [
        { id: 'all', label: 'All' },
        { id: 'concepts', label: 'Symptoms & A–Z' },
        { id: 'disorders', label: 'Disorders' },
        { id: 'medications', label: 'Medications' },
        { id: 'scales', label: 'Scales' },
        { id: 'tools', label: 'Tools' },
        { id: 'emergency', label: 'Emergency' },
        { id: 'guidelines', label: 'Guidelines' },
        { id: 'research', label: 'Research' },
        { id: 'psychodynamic', label: 'Psychodynamic' },
        { id: 'sexual_health', label: 'Sexuality & Psychology' },
        { id: 'neuropsychiatry', label: 'Neuropsychiatry' }
      ]
    : [
        { id: 'all', label: 'Tümü' },
        { id: 'concepts', label: 'Belirtiler & A–Z' },
        { id: 'disorders', label: 'Tanılar' },
        { id: 'medications', label: 'İlaçlar' },
        { id: 'scales', label: 'Ölçekler' },
        { id: 'tools', label: 'Araçlar' },
        { id: 'emergency', label: 'Acil' },
        { id: 'guidelines', label: 'Kılavuzlar' },
        { id: 'research', label: 'Araştırmalar' },
        { id: 'psychodynamic', label: 'Psikodinamik' },
        { id: 'sexual_health', label: 'Cinsellik & Psikoloji' },
        { id: 'neuropsychiatry', label: 'Nöropsikiyatri' }
      ];

  const suggestedTags = isEn
    ? ['Sertraline', 'PHQ-9', 'QTc Calculator', 'Bipolar Disorder', 'Serotonin Syndrome', 'Catatonia', 'Lithium', 'Splitting']
    : ['Sertralin', 'PHQ-9', 'QTc Hesaplayıcı', 'Bipolar Bozukluk', 'Serotonin Sendromu', 'Katatoni', 'Lityum Dozu', 'Bölme (Splitting)'];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0F1C2E]/40 backdrop-blur-xs flex items-start justify-center pt-8 sm:pt-16 px-3 sm:px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="global-search-title"
    >
      <div
        className="w-full max-w-2xl bg-[#F7F8F6] shadow-xl border border-[#D5DEE7] text-[#0F1C2E] flex flex-col max-h-[85vh] rounded-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 sm:p-4 border-b border-[#D5DEE7] bg-white flex items-center gap-3">
          <Search className="w-5 h-5 text-[#1B2A41] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            id="global-search-title"
            placeholder={
              isEn
                ? 'Search disorders, medications, scales, QTc, emergency protocols, or concepts (e.g. Lithium, PHQ-9, Panic)...'
                : 'Tanı, ilaç, ölçek, QTc, acil protokol veya kavram ara (örn. Lityum, PHQ-9, Panik, Sertralin)...'
            }
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="flex-1 bg-transparent border-none text-[#0F1C2E] placeholder-[#5E6E7E] text-sm sm:text-base focus:outline-none font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
              className="p-1.5 text-[#566A77] hover:text-[#1B2A41] rounded-lg cursor-pointer min-w-[32px] min-h-[32px] flex items-center justify-center"
              aria-label={isEn ? 'Clear Search' : 'Aramayı Temizle'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-[#566A77] bg-[#F7F8F6] border border-[#D5DEE7] rounded">
            ESC
          </kbd>
        </div>

        {/* Category Filters Bar */}
        <div className="px-3.5 py-2 border-b border-[#D5DEE7] bg-[#F7F8F6] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-mono uppercase text-[#566A77] mr-1 flex items-center gap-1 font-semibold shrink-0">
            <Filter className="w-3 h-3" />
            <span>{isEn ? 'Filter:' : 'Filtre:'}</span>
          </span>
          {filterPills.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedIndex(0);
              }}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-medium transition-all whitespace-nowrap cursor-pointer rounded-lg border shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#1B2A41] border-[#1B2A41] text-white font-semibold'
                  : 'bg-white text-[#4E616E] hover:text-[#1B2A41] border-[#D5DEE7]'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={onlyApproved}
            onClick={() => {
              setOnlyApproved(prev => !prev);
              setSelectedIndex(0);
            }}
            className={`min-h-[32px] px-2.5 py-1 text-xs font-medium transition-all whitespace-nowrap cursor-pointer rounded-lg border shrink-0 ml-auto ${
              onlyApproved
                ? 'bg-[#17283C] border-[#17283C] text-white font-semibold'
                : 'bg-white text-[#52677F] hover:text-[#152438] border-[#D5DEE7]'
            }`}
          >
            {isEn ? 'Approved only' : 'Yalnızca Onaylı'}
          </button>
        </div>

        {/* Results Container */}
        <div
          ref={resultsContainerRef}
          className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1.5 max-h-[60vh] scrollbar-thin"
        >
          {!query ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-10 h-10 bg-[#E9EEF3] text-[#1B2A41] rounded-xl flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-[#0F1C2E] font-serif">
                {isEn ? 'Clinical Psychiatry Search' : 'Klinik Psikiyatri Arama'}
              </p>
              <p className="text-xs text-[#4E616E] max-w-sm mx-auto leading-relaxed">
                {isEn
                  ? 'Quickly search medications, diagnostic criteria, rating scales, emergency protocols, symptoms, or psychodynamic concepts.'
                  : 'İlaç adları, tanı kriterleri, psikometrik ölçekler, acil kriz protokolleri veya psikodinamik kavramları hızla arayın.'}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-1.5 max-w-md mx-auto">
                {suggestedTags.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setQuery(tag);
                      setSelectedIndex(0);
                      inputRef.current?.focus();
                    }}
                    className="min-h-[32px] text-xs px-2.5 py-1 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border border-[#D5DEE7] transition-all cursor-pointer rounded-lg"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#4E616E] space-y-1">
              <p className="font-semibold text-sm text-[#0F1C2E]">
                {isLoadingExtras
                  ? (isEn ? 'Searching catalog...' : 'Katalog taranıyor...')
                  : (isEn ? 'No Results Found' : 'Sonuç Bulunamadı')}
              </p>
              {!isLoadingExtras && (
                <p>
                  {isEn
                    ? `No diagnosis, medication, scale, or guideline matched "${query}". Please check your spelling.`
                    : `"${query}" ile eşleşen bir tanı, ilaç, ölçek veya kılavuz bulunamadı. Yazımı kontrol ediniz.`}
                </p>
              )}
            </div>
          ) : (
            filteredResults.map((item, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={item.id}
                  data-result-index={idx}
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-3 border ${
                    isSelected
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white text-[#0F1C2E] hover:bg-[#E9EEF3] border-[#D5DEE7]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                      isSelected
                        ? 'bg-white/15 text-white'
                        : 'bg-[#E9EEF3] text-[#1B2A41]'
                    }`}>
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold truncate ${
                          isSelected ? 'text-white' : 'text-[#0F1C2E]'
                        }`}>
                          {item.title}
                        </span>
                        <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border shrink-0 ${
                          isSelected
                            ? 'bg-white/15 border-white/25 text-white'
                            : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#4E616E]'
                        }`}>
                          {item.categoryLabel}
                        </span>
                      </div>
                      <p className={`text-[11px] truncate mt-0.5 ${
                        isSelected ? 'text-white/80' : 'text-[#4E616E]'
                      }`}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'translate-x-0.5 text-white' : 'text-[#566A77]'
                  }`} />
                </button>
              );
            })
          )}
        </div>

        {/* Footer info strip */}
        <div className="px-4 py-2 border-t border-[#D5DEE7] bg-[#F7F8F6] flex items-center justify-between text-[11px] text-[#566A77]">
          <span>
            {categoryMatchedResults.length > MAX_RENDERED_RESULTS
              ? `${MAX_RENDERED_RESULTS} / ${categoryMatchedResults.length} ${isEn ? 'top results shown' : 'en ilgili sonuç gösteriliyor'}`
              : `${categoryMatchedResults.length} ${isEn ? 'results found' : 'sonuç bulundu'}`}
          </span>
          <div className="hidden sm:flex items-center gap-2">
            <span>
              {isEn ? 'Navigate' : 'Seçmek için'}{' '}
              <kbd className="font-mono bg-white border border-[#D5DEE7] px-1 rounded">↑</kbd>{' '}
              <kbd className="font-mono bg-white border border-[#D5DEE7] px-1 rounded">↓</kbd>
            </span>
            <span>
              {isEn ? 'Open' : 'Açmak için'}{' '}
              <kbd className="font-mono bg-white border border-[#D5DEE7] px-1 rounded">ENTER</kbd>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
