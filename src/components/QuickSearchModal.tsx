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
  initialQuery?: string;
}

type SearchCategory =
  | 'all'
  | 'concepts'
  | 'disorders'
  | 'medications'
  | 'scales'
  | 'tools'
  | 'emergency'
  | 'guidelines'
  | 'research'
  | 'psychodynamic';

interface SupplementalSearchEntry {
  id: string;
  cat: SearchCategory;
  catLabel: string;
  title: string;
  sub: string;
  badge?: string;
  portal: 'patient' | 'professional' | 'psychodynamic' | 'experimental' | 'research' | 'resources' | 'child_psychiatry';
  section?: NavSection;
  targetId?: string;
  terms: string;
}

// Turkish & English character-tolerant normalization
function normalizeTurkish(str: string): string {
  return normalizeSearchText(str);
}

function buildExpandedQueries(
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

function matchesAnyQuery(text: string, queries: string[]): boolean {
  if (!text) return false;
  const norm = normalizeTurkish(text);
  return queries.some(q => norm.includes(q));
}

interface SearchResultItem {
  id: string;
  category: SearchCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  badge?: string;
  icon: React.ReactNode;
  action: () => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSwitchPortal,
  initialQuery = ''
}) => {
  const { isEn } = useLanguage();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expandedAzData, setExpandedAzData] = useState<ExpandedAZEntry[]>([]);
  const [comparisonsData, setComparisonsData] = useState<ClinicalComparisonItem[]>([]);
  const [neuroData, setNeuroData] = useState<NeuroscienceConcept[]>([]);
  const [methodologyData, setMethodologyData] = useState<ResearchMethodologyConcept[]>([]);
  const [psychExpandedData, setPsychExpandedData] = useState<ExpandedPsychologyConcept[]>([]);
  const [synonymMap, setSynonymMap] = useState<Record<string, string[]>>({});
  const [conversationalMappings, setConversationalMappings] = useState<ConversationalQueryMapping[]>([]);
  const [supplementalIndex, setSupplementalIndex] = useState<SupplementalSearchEntry[]>([]);
  const supplementalCacheRef = useRef<{ tr?: SupplementalSearchEntry[]; en?: SupplementalSearchEntry[] }>({});
  const expandedLoadedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !expandedLoadedRef.current) {
      expandedLoadedRef.current = true;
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
        })
        .catch(() => {
          expandedLoadedRef.current = false;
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
      }
      wasOpenRef.current = true;
      if (initialQuery) {
        setQuery(initialQuery);
      }
      setSelectedIndex(0);
      const timerId = window.setTimeout(() => inputRef.current?.focus(), 50);
      return () => window.clearTimeout(timerId);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    }
    setQuery('');
    setSelectedCategory('all');
    setSelectedIndex(0);
  }, [isOpen, initialQuery]);

  const normQuery = useMemo(() => normalizeTurkish(query), [query]);
  const expandedQueries = useMemo(() => buildExpandedQueries(normQuery, synonymMap), [normQuery, synonymMap]);

  // Comprehensive multi-domain bilingual search results
  const allResults = useMemo<SearchResultItem[]>(() => {
    if (!normQuery) return [];

    const items: SearchResultItem[] = [];
    const seenIds = new Set<string>();

    // -1. Conversational Natural-Language & Lay Distress Intent Mappings (Educational, non-diagnostic)
    if (normQuery.length >= 3) {
      conversationalMappings.forEach(mapping => {
        const exprMatch = mapping.expressions.some(expr => {
          const normExpr = normalizeTurkish(expr);
          if (expandedQueries.some(eq => normExpr.includes(eq) || eq.includes(normExpr))) return true;
          const queryWords = normQuery.split(' ').filter(w => w.length >= 3);
          return queryWords.length >= 2 && queryWords.every(w => normExpr.includes(w));
        });
        if (exprMatch) {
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

    // 0. Symptoms & Psychiatry A-Z (lay synonyms, medical terms, syndromes)
    COMMON_SYMPTOMS_DATA.forEach(sym => {
      const symEn = getEnglishSymptomView(sym);
      const match =
        matchesAnyQuery(sym.label, expandedQueries) ||
        matchesAnyQuery(sym.medicalTerm, expandedQueries) ||
        matchesAnyQuery(sym.englishTerm, expandedQueries) ||
        matchesAnyQuery(sym.category, expandedQueries) ||
        matchesAnyQuery(symEn.label, expandedQueries) ||
        matchesAnyQuery(symEn.categoryEn, expandedQueries) ||
        sym.laySynonyms.some(syn => matchesAnyQuery(syn, expandedQueries));

      if (match) {
        const localizedSlug = getSymptomSlug(sym, isEn ? 'en' : 'tr');
        items.push({
          id: `az-${sym.slug}`,
          category: 'concepts',
          categoryLabel: isEn ? 'Psychiatry A–Z' : 'Psikiyatri A–Z',
          title: isEn
            ? `${symEn.label} (${sym.englishTerm})`
            : `${sym.label} (${sym.medicalTerm})`,
          subtitle: isEn
            ? `${symEn.categoryEn} · ${symEn.shortAnswer.slice(0, 80)}...`
            : `${sym.category} · ${sym.shortAnswer.slice(0, 75)}...`,
          badge: isEn ? symEn.categoryEn : sym.category,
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

    // 0b. Expanded Psychiatry A-Z (252+ draft entries routed via ?term=)
    let expandedHitCount = 0;
    for (const entry of expandedAzData) {
      if (expandedHitCount >= 30) break;
      const match =
        matchesAnyQuery(entry.labelTr, expandedQueries) ||
        matchesAnyQuery(entry.labelEn, expandedQueries) ||
        matchesAnyQuery(entry.medicalTerm, expandedQueries) ||
        matchesAnyQuery(entry.englishTerm, expandedQueries) ||
        matchesAnyQuery(entry.category, expandedQueries) ||
        entry.laySynonymsTr.some(s => matchesAnyQuery(s, expandedQueries)) ||
        entry.laySynonymsEn.some(s => matchesAnyQuery(s, expandedQueries));

      if (match) {
        expandedHitCount += 1;
        const termSlug = isEn ? entry.enSlug : entry.slug;
        items.push({
          id: `az-exp-${entry.slug}`,
          category: 'concepts',
          categoryLabel: isEn ? 'A–Z Encyclopedia' : 'A–Z Ansiklopedi',
          title: isEn
            ? `${entry.labelEn} (${entry.englishTerm})`
            : `${entry.labelTr} (${entry.medicalTerm})`,
          subtitle: isEn
            ? entry.shortAnswerEn.slice(0, 90)
            : entry.shortAnswerTr.slice(0, 85),
          badge: isEn ? 'Draft' : 'Taslak',
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            const basePath = getRoutePath('patient', undefined, isEn ? 'symptoms' : 'belirtiler', isEn ? 'en' : 'tr');
            try {
              window.history.replaceState(null, '', `${basePath}?term=${encodeURIComponent(termSlug)}`);
              window.dispatchEvent(new CustomEvent('trp:az-query-change'));
            } catch {
              // ignore
            }
            if (onSwitchPortal) {
              onSwitchPortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler', true);
            } else {
              onNavigate('disorders');
            }
            onClose();
          }
        });
      }
    }

    // 0c. Differential Clinical Comparisons (39 pairs)
    comparisonsData.forEach(comp => {
      const match =
        matchesAnyQuery(comp.titleTr, expandedQueries) ||
        matchesAnyQuery(comp.titleEn, expandedQueries) ||
        matchesAnyQuery(comp.entityATr, expandedQueries) ||
        matchesAnyQuery(comp.entityBTr, expandedQueries) ||
        matchesAnyQuery(comp.entityAEn, expandedQueries) ||
        matchesAnyQuery(comp.entityBEn, expandedQueries) ||
        matchesAnyQuery(comp.overlapTr, expandedQueries) ||
        matchesAnyQuery(comp.overlapEn, expandedQueries);

      if (match) {
        items.push({
          id: `comp-${comp.id}`,
          category: 'concepts',
          categoryLabel: isEn ? 'Comparison' : 'Karşılaştırma',
          title: isEn ? comp.titleEn : comp.titleTr,
          subtitle: isEn ? comp.overlapEn.slice(0, 90) : comp.overlapTr.slice(0, 85),
          badge: isEn ? 'Differential' : 'Ayırıcı',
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

    // 0d. Neuroscience & Brain Networks (38 modules)
    neuroData.forEach(nm => {
      const match =
        matchesAnyQuery(nm.titleTr, expandedQueries) ||
        matchesAnyQuery(nm.titleEn, expandedQueries) ||
        matchesAnyQuery(nm.clinicalLinkTr, expandedQueries) ||
        matchesAnyQuery(nm.clinicalLinkEn, expandedQueries) ||
        matchesAnyQuery(nm.summaryTr, expandedQueries) ||
        matchesAnyQuery(nm.summaryEn, expandedQueries);

      if (match) {
        items.push({
          id: `neuro-${nm.id}`,
          category: 'concepts',
          categoryLabel: isEn ? 'Neuroscience' : 'Nörobilim',
          title: isEn ? nm.titleEn : nm.titleTr,
          subtitle: isEn ? nm.summaryEn.slice(0, 90) : nm.summaryTr.slice(0, 85),
          badge: isEn ? 'Brain Circuit' : 'Beyin Ağı',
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

    // 1. Disorders
    DISORDERS_DATA.forEach(d => {
      const enMeta = ENGLISH_DISORDER_NAMES[d.id];
      const match =
        matchesAnyQuery(d.name, expandedQueries) ||
        matchesAnyQuery(d.category, expandedQueries) ||
        matchesAnyQuery(d.dsmCode, expandedQueries) ||
        matchesAnyQuery(d.summary, expandedQueries) ||
        (enMeta && (matchesAnyQuery(enMeta.name, expandedQueries) || matchesAnyQuery(enMeta.category, expandedQueries)));

      if (match) {
        items.push({
          id: `disorder-${d.id}`,
          category: 'disorders',
          categoryLabel: isEn ? 'Diagnosis' : 'Tanı Ölçütü',
          title: isEn && enMeta ? enMeta.name : d.name,
          subtitle: isEn && enMeta
            ? `${enMeta.category} · DSM: ${d.dsmCode}`
            : `${d.category} · DSM: ${d.dsmCode} · ${d.summary.slice(0, 75)}...`,
          badge: d.dsmCode,
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate('disorders', d.id);
            onClose();
          }
        });
      }
    });

    // 2. Medications
    MEDICATIONS_DATA.forEach(m => {
      const brandStr = m.brandNamesTR.join(' ');
      const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
      const enClass = ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
      const match =
        matchesAnyQuery(m.genericName, expandedQueries) ||
        matchesAnyQuery(enName, expandedQueries) ||
        matchesAnyQuery(brandStr, expandedQueries) ||
        matchesAnyQuery(m.drugClass, expandedQueries) ||
        matchesAnyQuery(enClass, expandedQueries) ||
        m.indications.some(ind => matchesAnyQuery(ind, expandedQueries));

      if (match) {
        items.push({
          id: `med-${m.id}`,
          category: 'medications',
          categoryLabel: isEn ? 'Drug Monograph' : 'İlaç Monografı',
          title: isEn
            ? `${enName} (${m.brandNamesTR.slice(0, 2).join(', ')})`
            : `${m.genericName} (${m.brandNamesTR.slice(0, 2).join(', ')})`,
          subtitle: isEn
            ? m.isDraft
              ? `${enClass} · Under editorial review`
              : `${enClass} · t1/2: ${m.halfLife} · Start: ${m.startingDose}`
            : m.isDraft
              ? `${m.drugClass} · Henüz düzenleniyor`
              : `${m.drugClass} · Başlangıç: ${m.startingDose} · Hedef: ${m.targetDose}`,
          badge: isEn ? enClass : m.drugClass,
          icon: <Pill className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate('treatments', m.id);
            onClose();
          }
        });
      }
    });

    // 3. Scales
    SCALES_DATA.forEach(s => {
      const enTitle = ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name;
      const match =
        matchesAnyQuery(s.code, expandedQueries) ||
        matchesAnyQuery(s.name, expandedQueries) ||
        matchesAnyQuery(enTitle, expandedQueries) ||
        matchesAnyQuery(s.targetCondition, expandedQueries) ||
        matchesAnyQuery(s.category, expandedQueries);

      if (match) {
        items.push({
          id: `scale-${s.id}`,
          category: 'scales',
          categoryLabel: isEn ? 'Clinical Scale' : 'Klinik Ölçek',
          title: `[${s.code}] ${isEn ? enTitle : s.name}`,
          subtitle: isEn
            ? `${s.questions.length} Items · Clinical Severity & Cutoff Reference`
            : `${s.targetCondition} · ${s.questions.length} Soru · Zaman: ${s.timeframe}`,
          badge: s.code,
          icon: <Calculator className="w-4 h-4 text-[#724e10]" />,
          action: () => {
            onNavigate('scales', s.id);
            onClose();
          }
        });
      }
    });

    // 4. Clinical Tools & Calculators
    const tools = [
      {
        id: 'qtc',
        name: 'EKG QTc Hesaplayıcı',
        enName: 'ECG QTc Calculator',
        desc: 'Fridericia, Bazett, Framingham ve Hodges formülleri ile kare sayısı analizi',
        enDesc: 'Fridericia, Bazett, Framingham, and Hodges correction formulas',
        section: 'tables' as NavSection
      },
      {
        id: 'crcl',
        name: 'Kreatinin Klerensi (CrCl)',
        enName: 'Creatinine Clearance (CrCl)',
        desc: 'Cockcroft-Gault formülü ve böbrek yetmezliği doz ayarlaması',
        enDesc: 'Cockcroft-Gault equation and renal dose adjustment reference',
        section: 'tables' as NavSection
      },
      {
        id: 'lithium',
        name: 'Lityum Düzey & Doz Tahmincisi',
        enName: 'Lithium Level & Dose Estimator',
        desc: 'Mevcut lityum kan konsantrasyonundan hedef doza lineer modelleme',
        enDesc: 'Linear pharmacokinetic dosing estimation from serum lithium concentration',
        section: 'tables' as NavSection
      },
      {
        id: 'interactions',
        name: 'İlaç & Besin Etkileşim Radarı',
        enName: 'Drug & Food Interaction Radar',
        desc: 'CYP450 inhibisyonu, serotonin sendromu, QTc riski ve gıda etkileşimleri',
        enDesc: 'CYP450 metabolism, serotonin syndrome, QTc prolongation, and dietary risks',
        section: 'tables' as NavSection
      },
      {
        id: 'switching',
        name: 'Antipsikotik CPZ Eşdeğerliği & Switch Simülatörü',
        enName: 'Antipsychotic CPZ Equivalence & Cross-Titration',
        desc: 'Klorpromazin eşdeğer dozu ve çapraz titrasyon planı',
        enDesc: 'Chlorpromazine equivalents and antipsychotic cross-titration planner',
        section: 'tables' as NavSection
      },
      {
        id: 'mse',
        name: 'MSE Atlası & Canlı Epikriz Oluşturucu',
        enName: 'MSE Atlas & Live Note Builder',
        desc: 'Ruhsal durum muayenesi terim atlası ve otomatik adli epikriz metni',
        enDesc: 'Mental Status Examination terminology atlas and structured clinical write-up',
        section: 'assessment' as NavSection
      }
    ];

    tools.forEach(t => {
      const match =
        normalizeTurkish(t.name).includes(normQuery) ||
        normalizeTurkish(t.desc).includes(normQuery) ||
        normalizeTurkish(t.enName).includes(normQuery) ||
        normalizeTurkish(t.enDesc).includes(normQuery);

      if (match) {
        items.push({
          id: `tool-${t.id}`,
          category: 'tools',
          categoryLabel: isEn ? 'Clinical Tool' : 'Klinik Araç',
          title: isEn ? t.enName : t.name,
          subtitle: isEn ? t.enDesc : t.desc,
          badge: isEn ? 'Tool' : 'Araç',
          icon: <Calculator className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate(t.section);
            onClose();
          }
        });
      }
    });

    // 4b. Experimental 3D Lab entries (All 10 exhibits)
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
      const match =
        normalizeTurkish(trMeta.title).includes(normQuery) ||
        normalizeTurkish(trMeta.desc).includes(normQuery) ||
        normalizeTurkish(exp.label).includes(normQuery) ||
        normalizeTurkish(exp.caption).includes(normQuery) ||
        (normalizeTurkish('experimental 3d deneysel zihin haritasi').includes(normQuery) &&
          normQuery.length >= 2 &&
          ('experimental'.includes(normQuery) ||
            'deneysel'.includes(normQuery) ||
            '3d'.includes(normQuery)));
      if (match) {
        items.push({
          id: `exp-${exp.key}`,
          category: 'tools',
          categoryLabel: isEn ? 'Experimental (3D)' : 'Deneysel (3D)',
          title: isEn ? `Experimental: ${exp.label}` : trMeta.title,
          subtitle: isEn ? exp.caption : trMeta.desc,
          badge: '3D Lab',
          icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('experimental', undefined, isEn ? exp.enSlug : exp.trSlug);
            onClose();
          }
        });
      }
    });

    // 5. Emergency Protocols
    const emergencyList = isEn ? EMERGENCY_TOPICS_DATA_EN : EMERGENCY_TOPICS_DATA;
    emergencyList.forEach(e => {
      const enEm = ENGLISH_EMERGENCY_META[e.id];
      const match =
        normalizeTurkish(e.title).includes(normQuery) ||
        normalizeTurkish(e.category).includes(normQuery) ||
        normalizeTurkish(e.quickSummary || '').includes(normQuery) ||
        (enEm && (normalizeTurkish(enEm.title).includes(normQuery) || normalizeTurkish(enEm.desc).includes(normQuery)));

      if (match) {
        items.push({
          id: `emergency-${e.id}`,
          category: 'emergency',
          categoryLabel: isEn ? 'Emergency Protocol' : 'Acil Protokol',
          title: e.title,
          subtitle: isEn ? (e.quickSummary || enEm?.desc || '').slice(0, 90) : `${e.category} · ${(e.quickSummary || '').slice(0, 80)}...`,
          badge: isEn ? '988 / 112' : '112 / Acil',
          icon: <Flame className="w-4 h-4 text-[#8c2d29]" />,
          action: () => {
            onNavigate('emergency', e.id);
            onClose();
          }
        });
      }
    });

    // 6. Guidelines
    const guidelinesList = isEn ? CLINICAL_GUIDELINES_DATA_EN : CLINICAL_GUIDELINES_DATA;
    guidelinesList.forEach(g => {
      const match =
        normalizeTurkish(g.title).includes(normQuery) ||
        normalizeTurkish(g.category).includes(normQuery) ||
        normalizeTurkish(g.sourceReference).includes(normQuery) ||
        normalizeTurkish(g.executiveSummary).includes(normQuery);

      if (match) {
        items.push({
          id: `guideline-${g.id}`,
          category: 'guidelines',
          categoryLabel: isEn ? 'Guideline' : 'Kılavuz',
          title: g.title,
          subtitle: `${g.sourceReference} · ${g.executiveSummary.slice(0, 80)}...`,
          badge: g.shortTitle,
          icon: <Compass className="w-4 h-4 text-blue-500" />,
          action: () => {
            onNavigate('references');
            onClose();
          }
        });
      }
    });

    // 6b. Research Hub Studies & Trials
    RESEARCH_STUDIES_DATA.forEach(st => {
      const match =
        matchesAnyQuery(st.title.tr, expandedQueries) ||
        matchesAnyQuery(st.title.en, expandedQueries) ||
        matchesAnyQuery(st.citation, expandedQueries) ||
        matchesAnyQuery(st.journalOrAuthority, expandedQueries) ||
        (st.pmid && matchesAnyQuery(st.pmid, expandedQueries)) ||
        (st.doi && matchesAnyQuery(st.doi, expandedQueries)) ||
        st.tags.some(tag => matchesAnyQuery(tag, expandedQueries));

      if (match) {
        items.push({
          id: `research-${st.id}`,
          category: 'research',
          categoryLabel: isEn ? 'Research' : 'Araştırma',
          title: isEn ? st.title.en : st.title.tr,
          subtitle: `${st.year} · ${st.journalOrAuthority} · ${
            isEn ? st.changesPracticeSummary.en : st.changesPracticeSummary.tr
          }`.slice(0, 110),
          badge: String(st.year),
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

    // 7. Psychodynamic Concepts (All 20 articles)
    Object.entries(PSYCHODYNAMIC_TITLES).forEach(([idStr, p]) => {
      const enArticle = ENGLISH_PSYCHODYNAMIC_ARTICLES[Number(idStr)];
      const match =
        matchesAnyQuery(p.title, expandedQueries) ||
        matchesAnyQuery(p.concept, expandedQueries) ||
        matchesAnyQuery(p.summary, expandedQueries) ||
        (enArticle &&
          (matchesAnyQuery(enArticle.title, expandedQueries) ||
            matchesAnyQuery(enArticle.concept, expandedQueries) ||
            matchesAnyQuery(enArticle.categoryLabel, expandedQueries)));

      if (match) {
        items.push({
          id: `psych-${idStr}`,
          category: 'psychodynamic',
          categoryLabel: isEn ? 'Psychodynamic' : 'Psikodinamik',
          title: isEn && enArticle ? enArticle.title : p.title,
          subtitle: isEn && enArticle
            ? `${enArticle.categoryLabel} · ${enArticle.concept}`
            : `${p.concept} · ${p.summary.slice(0, 75)}...`,
          badge: isEn ? 'Psychodynamic' : 'Psikodinamik',
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('psychodynamic', undefined, idStr);
            onClose();
          }
        });
      }
    });

    // 7b. Research Methodology & EBM (34 concepts)
    methodologyData.forEach(rm => {
      const match =
        matchesAnyQuery(rm.titleTr, expandedQueries) ||
        matchesAnyQuery(rm.titleEn, expandedQueries) ||
        matchesAnyQuery(rm.definitionTr, expandedQueries) ||
        matchesAnyQuery(rm.definitionEn, expandedQueries);

      if (match) {
        items.push({
          id: `meth-${rm.id}`,
          category: 'research',
          categoryLabel: isEn ? 'Methodology' : 'Metodoloji',
          title: isEn ? rm.titleEn : rm.titleTr,
          subtitle: isEn ? rm.definitionEn.slice(0, 90) : rm.definitionTr.slice(0, 85),
          badge: 'EBM',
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

    // 7c. Expanded Psychodynamics, CBT & Attachment Concepts (48 concepts)
    psychExpandedData.forEach(pc => {
      const match =
        matchesAnyQuery(pc.titleTr, expandedQueries) ||
        matchesAnyQuery(pc.titleEn, expandedQueries) ||
        matchesAnyQuery(pc.summaryTr, expandedQueries) ||
        matchesAnyQuery(pc.summaryEn, expandedQueries) ||
        matchesAnyQuery(pc.frameworkLabelTr, expandedQueries) ||
        matchesAnyQuery(pc.frameworkLabelEn, expandedQueries);

      if (match) {
        items.push({
          id: `psych-exp-${pc.id}`,
          category: 'psychodynamic',
          categoryLabel: isEn ? 'Psychology' : 'Psikoloji',
          title: isEn ? pc.titleEn : pc.titleTr,
          subtitle: isEn ? pc.summaryEn.slice(0, 90) : pc.summaryTr.slice(0, 85),
          badge: pc.domain.toUpperCase(),
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('psychodynamic', undefined, undefined);
            onClose();
          }
        });
      }
    });

    // 8. Supplemental Language-Specific Semantic Index (MSE, Therapies, Calculators, Interactions, Defenses, Special Areas, References)
    supplementalIndex.forEach(entry => {
      if (seenIds.has(entry.id)) return;
      const hit = expandedQueries.some(q => entry.terms.includes(q) || normalizeTurkish(entry.title).includes(q));
      if (!hit) return;
      seenIds.add(entry.id);
      items.push({
        id: entry.id,
        category: entry.cat,
        categoryLabel: entry.catLabel,
        title: entry.title,
        subtitle: entry.sub,
        badge: entry.badge,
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
          if (entry.portal === 'professional' && entry.section) {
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

    return items;
  }, [
    normQuery,
    expandedQueries,
    onNavigate,
    onSwitchPortal,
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

  // Filtered by selected category tab
  const filteredResults = useMemo(() => {
    if (selectedCategory === 'all') return allResults;
    return allResults.filter(r => r.category === selectedCategory);
  }, [allResults, selectedCategory]);

  // Clamp selectedIndex when filtered results shrink or become empty
  useEffect(() => {
    if (filteredResults.length === 0) {
      setSelectedIndex(0);
    } else if (selectedIndex >= filteredResults.length) {
      setSelectedIndex(filteredResults.length - 1);
    }
  }, [filteredResults.length, selectedIndex]);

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
        { id: 'psychodynamic', label: 'Psychodynamic' }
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
        { id: 'psychodynamic', label: 'Psikodinamik' }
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
              onClick={() => setQuery('')}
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
                    onClick={() => setQuery(tag)}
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
                {isEn ? 'No Results Found' : 'Sonuç Bulunamadı'}
              </p>
              <p>
                {isEn
                  ? `No diagnosis, medication, scale, or guideline matched "${query}". Please check your spelling.`
                  : `"${query}" ile eşleşen bir tanı, ilaç, ölçek veya kılavuz bulunamadı. Yazımı kontrol ediniz.`}
              </p>
            </div>
          ) : (
            filteredResults.map((item, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={item.id}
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
            {filteredResults.length} {isEn ? 'results found' : 'sonuç bulundu'}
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
