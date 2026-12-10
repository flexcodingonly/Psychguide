// scripts/semanticSeoEngine.ts
// TRPsikiyatri Universal Bilingual Semantic SEO Engine
// Build-time keyword generation, deduplication, US/UK/TR equivalence mapping,
// intent/audience classification, content-gap auditing, and compact search-index builder.

import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { SCALES_DATA } from '../src/data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../src/data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../src/data/specialAreasData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { EXPANDED_AZ_ENTRIES } from '../src/data/psychiatryAZ/expandedAZCatalog';
import { MSE_DATA, DIAGNOSTIC_TENSION_POINTS_DATA, TURKISH_MEDICOLEGAL_DATA } from '../src/data/mseData';
import {
  ANTIPSYCHOTIC_EQUIVALENCE_DATA,
  EMERGENCY_DIFFERENTIAL_DATA,
  ANTIDEPRESSANT_SWITCH_DATA,
  BENZODIAZEPINE_DATA,
  QTC_RISK_DATA,
  RENAL_HEPATIC_DATA,
  CYP_MATRIX_DATA
} from '../src/data/clinicalTablesData';
import { DRUG_INTERACTIONS_DATA, CYP_ENZYMES_DATA } from '../src/data/interactionsData';
import { CLINICAL_COMPARISONS_DATA } from '../src/data/clinicalComparisonsData';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../src/data/officialGuidelinesRegistry';
import { THERAPIES_DATA } from '../src/data/patientTherapiesData';
import {
  PSYCHOTHERAPY_DATA,
  NEUROMODULATION_DATA,
  SIDE_EFFECT_MANAGEMENT_DATA
} from '../src/data/treatmentsData';
import {
  DEFENSE_MECHANISMS_DATA,
  PSYCHODYNAMIC_SCHOOLS_DATA,
  PSYCHODYNAMIC_INSIGHTS_TR
} from '../src/data/psychodynamicsData';
import { PSYCHOLOGY_EXPANDED_CONCEPTS } from '../src/data/psychodynamicsExpandedData';
import { NEUROSCIENCE_CONCEPTS_DATA } from '../src/data/neuroscienceEducationData';
import { PSYCHIATRIC_FACTS_50 } from '../src/data/psychiatricFactsData';
import { ACADEMIC_REFERENCES_DATA } from '../src/data/referencesData';
import { RESEARCH_STUDIES_DATA } from '../src/data/researchHubData';
import { RESEARCH_METHODOLOGY_DATA } from '../src/data/researchMethodologyData';
import {
  PSYCHIATRIC_INTERVIEW_GUIDELINES,
  ORGANIC_WORKUP_DATA,
  SUICIDE_RISK_MATRIX
} from '../src/data/assessmentData';

import {
  ENGLISH_EXPERIMENTAL_META,
  ENGLISH_DISORDER_GUIDES,
  ENGLISH_DISORDER_NAMES,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_SCALE_TITLES,
  ENGLISH_SCALE_CODES,
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  ENGLISH_EMERGENCY_META,
  ENGLISH_SPECIAL_AREA_META,
  ENGLISH_THERAPIES_DATA,
  ENGLISH_MYTHS_DATA,
  ENGLISH_MEDICATION_FAQS,
  cleanEnglishBrandList
} from '../src/i18n/enContentMap';
import { getLocalizedDisorder, getLocalizedMedication } from '../src/i18n/enClinicalData';
import { getLocalizedSymptom, getSymptomEnSlug } from '../src/i18n/enSymptomsData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../src/i18n/enGuidelinesData';
import {
  EMERGENCY_TOPICS_DATA_EN,
  SPECIAL_AREAS_DATA_EN,
  PSYCHOTHERAPY_DATA_EN,
  NEUROMODULATION_DATA_EN
} from '../src/i18n/enProtocolsPart1';
import { MSE_DATA_EN } from '../src/i18n/enMseGroups';
import { DIAGNOSTIC_TENSION_POINTS_DATA_EN } from '../src/i18n/enMseReference';
import { OFFICIAL_GUIDELINES_REGISTRY_EN, ACADEMIC_REFERENCES_DATA_EN } from '../src/i18n/enOfficialRegistryAndRefs';
import { PSYCHIATRIC_FACTS_50_EN } from '../src/i18n/enFactsData';
import { CLINICAL_CASES_EN, COMPARISON_MAP_DATA_EN } from '../src/i18n/enCasesAndComparison';
import {
  CORE_SEO_KEYWORD_CLUSTERS,
  CONVERSATIONAL_QUERY_MAPPINGS,
  INTERNAL_SEARCH_SYNONYM_MAP
} from '../src/i18n/seoKeywordRegistry';
import {
  ACTIVE_PATIENT_CONDITION_PAIRS,
  DRAFT_PATIENT_CONDITION_KEYS,
  PSYCHODYNAMIC_TITLES
} from '../src/utils/seoConfig';
import {
  normalizeSearchText,
  generateEnRegionalVariants
} from '../src/utils/searchNormalization';

export type SemanticCategory =
  | 'CLINICAL_DISORDER'
  | 'MEDICATION_MONOGRAPH'
  | 'PSYCHIATRY_AZ'
  | 'PSYCHOPATHOLOGY_MSE'
  | 'CLINICAL_SCALE_CALCULATOR'
  | 'DRUG_INTERACTION_COMPARISON'
  | 'TREATMENT_GUIDELINE'
  | 'PSYCHOTHERAPY_APPROACH'
  | 'PSYCHODYNAMIC_CONCEPT'
  | 'NEUROSCIENCE_PHARMACOLOGY'
  | 'EXPERIMENTAL_3D_LAB'
  | 'SPECIAL_POPULATION'
  | 'EMERGENCY_PSYCHIATRY'
  | 'PATIENT_FAMILY_EDUCATION'
  | 'ACADEMIC_RESOURCE';

export type SemanticAudience = 'public' | 'clinician' | 'student_resident' | 'academic' | 'both';
export type SemanticIntent =
  | 'brand_navigation'
  | 'general_informational'
  | 'patient_education'
  | 'physician_clinical_reference'
  | 'medical_student_education'
  | 'academic_research'
  | 'medication_information'
  | 'clinical_tool_usage'
  | 'emergency_triage'
  | 'psychotherapy_guidance';

export interface SemanticEntityKeywordRecord {
  id: string;
  category: SemanticCategory;
  language: 'tr' | 'en';
  regionalLocales: ('tr-TR' | 'en-US' | 'en-GB')[];
  audience: SemanticAudience;
  searchIntent: SemanticIntent;
  indexingStatus: 'indexable' | 'noindex_reference' | 'in_app_section';
  canonicalUrl: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  synonyms: string[];
  regionalVariants: string[];
  naturalLanguageQuestions?: string[];
  relatedEntities: string[];
}

export interface ClientSearchIndexRecord {
  id: string;
  cat:
    | 'concepts'
    | 'disorders'
    | 'medications'
    | 'scales'
    | 'tools'
    | 'emergency'
    | 'guidelines'
    | 'research'
    | 'psychodynamic';
  catLabel: string;
  title: string;
  sub: string;
  badge?: string;
  portal: 'patient' | 'professional' | 'psychodynamic' | 'experimental' | 'research' | 'resources' | 'child_psychiatry';
  section?: string;
  targetId?: string;
  queryTab?: string;
  terms: string;
}

export interface ContentGapItem {
  id: string;
  category: SemanticCategory;
  gapType: 'draft_condition_guide' | 'disabled_licensed_scale' | 'unreviewed_az_draft' | 'missing_english_equivalent';
  status: 'excluded_noindex' | 'in_app_draft' | 'needs_localization';
  note: string;
}

interface DedupeStats {
  totalCandidates: number;
  duplicatesRemoved: number;
  globalUniqueQueries: Set<string>;
  categoryUniqueQueries: Record<SemanticCategory, Set<string>>;
  languageUniqueQueries: { tr: Set<string>; en: Set<string>; enGb: Set<string> };
  entityCountsByCategory: Record<SemanticCategory, { tr: number; en: number }>;
}

const ALL_CATEGORIES: SemanticCategory[] = [
  'CLINICAL_DISORDER',
  'MEDICATION_MONOGRAPH',
  'PSYCHIATRY_AZ',
  'PSYCHOPATHOLOGY_MSE',
  'CLINICAL_SCALE_CALCULATOR',
  'DRUG_INTERACTION_COMPARISON',
  'TREATMENT_GUIDELINE',
  'PSYCHOTHERAPY_APPROACH',
  'PSYCHODYNAMIC_CONCEPT',
  'NEUROSCIENCE_PHARMACOLOGY',
  'EXPERIMENTAL_3D_LAB',
  'SPECIAL_POPULATION',
  'EMERGENCY_PSYCHIATRY',
  'PATIENT_FAMILY_EDUCATION',
  'ACADEMIC_RESOURCE'
];

function createEmptyStats(): DedupeStats {
  const categoryUniqueQueries = {} as Record<SemanticCategory, Set<string>>;
  const entityCountsByCategory = {} as Record<SemanticCategory, { tr: number; en: number }>;
  for (const cat of ALL_CATEGORIES) {
    categoryUniqueQueries[cat] = new Set<string>();
    entityCountsByCategory[cat] = { tr: 0, en: 0 };
  }
  return {
    totalCandidates: 0,
    duplicatesRemoved: 0,
    globalUniqueQueries: new Set<string>(),
    categoryUniqueQueries,
    languageUniqueQueries: {
      tr: new Set<string>(),
      en: new Set<string>(),
      enGb: new Set<string>()
    },
    entityCountsByCategory
  };
}

function cleanPhrase(raw: string): string {
  return (raw || '').replace(/\s+/g, ' ').trim();
}

function addCandidateList(
  rawList: Array<string | undefined | null>,
  lang: 'tr' | 'en',
  category: SemanticCategory,
  stats: DedupeStats,
  seenLocal: Set<string>
): string[] {
  const accepted: string[] = [];
  for (const raw of rawList) {
    const cleaned = cleanPhrase(raw || '');
    if (!cleaned || cleaned.length < 2) continue;
    stats.totalCandidates += 1;
    const normKey = normalizeSearchText(cleaned);
    if (!normKey) continue;
    if (seenLocal.has(normKey)) {
      stats.duplicatesRemoved += 1;
      continue;
    }
    seenLocal.add(normKey);
    accepted.push(cleaned);
    stats.globalUniqueQueries.add(`${lang}:${normKey}`);
    stats.categoryUniqueQueries[category].add(`${lang}:${normKey}`);
    stats.languageUniqueQueries[lang].add(normKey);
  }
  return accepted;
}

function buildRecord(
  params: {
    id: string;
    category: SemanticCategory;
    language: 'tr' | 'en';
    audience: SemanticAudience;
    searchIntent: SemanticIntent;
    indexingStatus: 'indexable' | 'noindex_reference' | 'in_app_section';
    canonicalUrl: string;
    primaryKeyword: string;
    secondaryKeywords: Array<string | undefined | null>;
    synonyms?: Array<string | undefined | null>;
    naturalLanguageQuestions?: Array<string | undefined | null>;
    relatedEntities?: Array<string | undefined | null>;
    extraRegionalVariants?: string[];
  },
  stats: DedupeStats
): SemanticEntityKeywordRecord {
  const seenLocal = new Set<string>();
  const primaryList = addCandidateList([params.primaryKeyword], params.language, params.category, stats, seenLocal);
  const primary = primaryList[0] || cleanPhrase(params.primaryKeyword);

  const secondary = addCandidateList(params.secondaryKeywords, params.language, params.category, stats, seenLocal);
  const synonyms = addCandidateList(params.synonyms || [], params.language, params.category, stats, seenLocal);
  const questions = params.naturalLanguageQuestions
    ? addCandidateList(params.naturalLanguageQuestions, params.language, params.category, stats, seenLocal)
    : undefined;

  // Deterministic regional variants:
  // - EN: generate authentic UK (en-GB) <-> US (en-US) spellings
  // - TR: generate diacritic-folded ASCII/mobile keyboard queries when distinct
  const regionalCandidateSet = new Set<string>(params.extraRegionalVariants || []);
  if (params.language === 'en') {
    for (const phrase of [primary, ...secondary, ...synonyms]) {
      for (const variant of generateEnRegionalVariants(phrase)) {
        regionalCandidateSet.add(variant);
      }
    }
  } else {
    for (const phrase of [primary, ...secondary.slice(0, 6)]) {
      const folded = normalizeSearchText(phrase);
      if (folded && folded !== phrase.toLocaleLowerCase('tr-TR')) {
        regionalCandidateSet.add(folded);
      }
    }
  }

  const regionalVariants = addCandidateList(
    Array.from(regionalCandidateSet),
    params.language,
    params.category,
    stats,
    seenLocal
  );

  if (params.language === 'en') {
    for (const rv of regionalVariants) {
      const norm = normalizeSearchText(rv);
      if (norm) stats.languageUniqueQueries.enGb.add(norm);
    }
  }

  stats.entityCountsByCategory[params.category][params.language] += 1;

  return {
    id: params.id,
    category: params.category,
    language: params.language,
    regionalLocales: params.language === 'tr' ? ['tr-TR'] : ['en-US', 'en-GB'],
    audience: params.audience,
    searchIntent: params.searchIntent,
    indexingStatus: params.indexingStatus,
    canonicalUrl: params.canonicalUrl,
    primaryKeyword: primary,
    secondaryKeywords: secondary,
    synonyms,
    regionalVariants,
    ...(questions && questions.length > 0 ? { naturalLanguageQuestions: questions } : {}),
    relatedEntities: Array.from(new Set((params.relatedEntities || []).filter((x): x is string => Boolean(x && x.trim()))))
  };
}

function buildCompactTerms(parts: Array<string | undefined | null>, maxLen = 560): string {
  const tokenSet = new Set<string>();
  for (const p of parts) {
    if (!p) continue;
    const norm = normalizeSearchText(p);
    if (!norm) continue;
    tokenSet.add(norm);
  }
  const joined = Array.from(tokenSet).join(' | ');
  return joined.length > maxLen ? joined.slice(0, maxLen) : joined;
}

export function buildUniversalSemanticSeo(primaryDomain: string, generatedAt: string) {
  const stats = createEmptyStats();
  const entityKeywords: SemanticEntityKeywordRecord[] = [];
  const searchIndexTr: ClientSearchIndexRecord[] = [];
  const searchIndexEn: ClientSearchIndexRecord[] = [];
  const contentGaps: ContentGapItem[] = [];

  // =========================================================================
  // 1. PSYCHIATRIC DISORDERS (120 TR + 120 EN)
  // =========================================================================
  for (const d of DISORDERS_DATA) {
    const enLoc = getLocalizedDisorder(d, 'en');
    const enMeta = ENGLISH_DISORDER_NAMES[d.id];
    const enName = enLoc.name || enMeta?.name || d.name;
    const enCat = enLoc.category || enMeta?.category || 'Psychiatry';
    const baseTr = d.name.replace(/\s*\([^)]*\)\s*/g, '').trim();
    const baseEn = enName.replace(/\s*\([^)]*\)\s*/g, '').trim();

    const diffTr = (d.differentialDiagnosis || []).map(x => `${x.condition} ayırıcı tanı`).slice(0, 4);
    const diffEn = (enLoc.differentialDiagnosis || d.differentialDiagnosis || [])
      .map(x => `${x.condition} differential diagnosis`)
      .slice(0, 4);

    const recTr = buildRecord(
      {
        id: `disorder-tr-${d.id}`,
        category: 'CLINICAL_DISORDER',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/tanilar/${d.id}`,
        primaryKeyword: `${baseTr} tanı kriterleri ve tedavisi`,
        secondaryKeywords: [
          d.name,
          `${baseTr} nedir`,
          `${baseTr} belirtileri`,
          `${baseTr} erken belirtileri`,
          `${baseTr} nedenleri ve etiyolojisi`,
          `${baseTr} tanı`,
          `${baseTr} DSM-5-TR`,
          `${baseTr} ICD-11`,
          `${baseTr} ayırıcı tanı`,
          `${baseTr} tedavisi`,
          `${baseTr} tedavi kılavuzları`,
          `${baseTr} ilaç tedavisi`,
          `${baseTr} psikoterapi`,
          `${baseTr} prognoz ve seyir`,
          `${baseTr} komorbidite`,
          `${baseTr} özel popülasyonlar`,
          d.dsmCode,
          d.icd11Code,
          ...diffTr
        ],
        synonyms: [d.category, enName, baseEn, ...(d.subtypesOrSpecifiers || []).slice(0, 3)],
        relatedEntities: [d.category, d.dsmCode, d.icd11Code]
      },
      stats
    );
    entityKeywords.push(recTr);

    const recEn = buildRecord(
      {
        id: `disorder-en-${d.id}`,
        category: 'CLINICAL_DISORDER',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/disorders/${d.id}`,
        primaryKeyword: `${baseEn} DSM-5-TR criteria and treatment`,
        secondaryKeywords: [
          enName,
          `what is ${baseEn}`,
          `${baseEn} definition`,
          `${baseEn} symptoms`,
          `${baseEn} early signs`,
          `${baseEn} causes and etiology`,
          `${baseEn} diagnosis`,
          `${baseEn} DSM-5-TR`,
          `${baseEn} ICD-11`,
          `${baseEn} differential diagnosis`,
          `${baseEn} treatment guidelines`,
          `${baseEn} medications pharmacotherapy`,
          `${baseEn} psychotherapy`,
          `${baseEn} prognosis`,
          `${baseEn} comorbidity`,
          `${baseEn} special populations`,
          enLoc.dsmCode,
          enLoc.icd11Code,
          ...diffEn
        ],
        synonyms: [enCat, d.name, baseTr, ...(enLoc.subtypesOrSpecifiers || []).slice(0, 3)],
        relatedEntities: [enCat, enLoc.dsmCode, enLoc.icd11Code]
      },
      stats
    );
    entityKeywords.push(recEn);
  }

  // =========================================================================
  // 2. MEDICATION MONOGRAPHS (159 TR + 159 EN, verified brand aliases only)
  // =========================================================================
  const VERIFIED_MED_BRAND_ALIASES: Record<string, string[]> = {
    xanomeline_trospium: ['Cobenfy', 'KarXT'],
    zuranolone: ['Zurzuvae'],
    dextromethorphan_bupropion: ['Auvelity'],
    lumateperone: ['Caplyta'],
    pimavanserin: ['Nuplazid'],
    gepirone: ['Exxua'],
    olanzapine_samidorphan: ['Lybalvi'],
    suvorexant: ['Belsomra'],
    daridorexant: ['Quviviq'],
    lemborexant: ['Dayvigo'],
    viloxazine: ['Qelbree'],
    lecanemab: ['Leqembi'],
    donanemab: ['Kisunla'],
    solriamfetol: ['Sunosi'],
    pitolisant: ['Wakix'],
    esketamine: ['Spravato']
  };

  for (const m of MEDICATIONS_DATA) {
    const enMed = getLocalizedMedication(m, 'en');
    const enName = enMed.genericName || ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
    const enClass = enMed.drugClass || ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
    const cleanEnBrands = cleanEnglishBrandList(m.brandNamesTR);
    const verifiedAliases = VERIFIED_MED_BRAND_ALIASES[m.id] || [];
    const sideStr = [...m.commonSideEffects, ...(m.clinicalPearls || [])].join(' ').toLowerCase();
    const enSideStr = [...(enMed.commonSideEffects || []), ...(enMed.clinicalPearls || [])].join(' ').toLowerCase();
    const pregStr = (m.pregnancyLactation || '').toLowerCase();

    const conditionalTr: string[] = [];
    const conditionalEn: string[] = [];
    if (/kilo|iştah|metabolik|weight/.test(sideStr)) {
      conditionalTr.push(`${m.genericName} kilo alımı`, `${m.genericName} metabolik etkiler`);
      conditionalEn.push(`${enName} weight gain`, `${enName} metabolic effects`);
    }
    if (/uyku|insomni|sedasyon|somnolans|uykululuk/.test(sideStr)) {
      conditionalTr.push(`${m.genericName} uyku etkileri`);
      conditionalEn.push(`${enName} sleep effects sedation insomnia`);
    }
    if (/cinsel|libido|erektil|orgazm|ejakülasyon/.test(sideStr) || /sexual/.test(enSideStr)) {
      conditionalTr.push(`${m.genericName} cinsel yan etkiler`);
      conditionalEn.push(`${enName} sexual side effects`);
    }
    if (/gebelik|teratojen|trimester|emzirme|lactmed|anne sütü/.test(pregStr)) {
      conditionalTr.push(`${m.genericName} gebelik kullanımı`, `${m.genericName} emzirme ve LactMed`);
      conditionalEn.push(`${enName} pregnancy safety`, `${enName} breastfeeding LactMed`);
    }
    if (/kesilme|yoksunluk|azaltma|taper/.test([...(m.clinicalPearls || []), ...(m.commonSideEffects || [])].join(' ').toLowerCase()) ||
        m.drugClass === 'SSRI' || m.drugClass === 'SNRI' || m.drugClass === 'Benzodiazepin') {
      conditionalTr.push(`${m.genericName} bırakma ve kesilme belirtileri`);
      conditionalEn.push(`${enName} discontinuation withdrawal tapering`);
    }

    const recTr = buildRecord(
      {
        id: `med-tr-${m.id}`,
        category: 'MEDICATION_MONOGRAPH',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/tedaviler/${m.id}`,
        primaryKeyword: `${m.genericName} dozaj, etki mekanizması ve yan etkileri`,
        secondaryKeywords: [
          m.genericName,
          m.drugClass,
          ...m.brandNamesTR,
          ...verifiedAliases,
          `${m.genericName} endikasyonları`,
          `${m.genericName} yan etkileri`,
          `${m.genericName} etki mekanizması ve reseptör profili`,
          `${m.genericName} etki başlangıcı`,
          `${m.genericName} ilaç etkileşimleri`,
          `${m.genericName} farmakokinetik ve yarı ömür`,
          `${m.genericName} izlem ve laboratuvar`,
          `${m.genericName} kontrendikasyonlar`,
          `${m.genericName} karşılaştırma`,
          ...m.metabolismEnzymes.slice(0, 4).map(e => `${m.genericName} ${e}`),
          ...conditionalTr
        ],
        synonyms: [enName, enClass, ...m.indications.slice(0, 4)],
        relatedEntities: [m.drugClass, ...m.indications.slice(0, 3)]
      },
      stats
    );
    entityKeywords.push(recTr);

    const recEn = buildRecord(
      {
        id: `med-en-${m.id}`,
        category: 'MEDICATION_MONOGRAPH',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/medications/${m.id}`,
        primaryKeyword: `${enName} pharmacology, dosing and side effects`,
        secondaryKeywords: [
          enName,
          enClass,
          ...cleanEnBrands.slice(0, 4),
          ...verifiedAliases,
          `${enName} indications`,
          `${enName} adverse effects side effects`,
          `${enName} mechanism of action`,
          `${enName} onset of action`,
          `${enName} drug interactions CYP450`,
          `${enName} pharmacokinetics half-life`,
          `${enName} monitoring requirements`,
          `${enName} contraindications warnings`,
          `${enName} comparison`,
          ...enMed.metabolismEnzymes.slice(0, 4).map(e => `${enName} ${e}`),
          ...conditionalEn
        ],
        synonyms: [m.genericName, ...(enMed.indications || []).slice(0, 4)],
        relatedEntities: [enClass, ...(enMed.indications || []).slice(0, 3)]
      },
      stats
    );
    entityKeywords.push(recEn);
  }

  // =========================================================================
  // 3. SYMPTOMS & PSYCHIATRY A–Z (176 Canonical + 256 Expanded = 432 TR + 432 EN)
  // =========================================================================
  for (const sym of COMMON_SYMPTOMS_DATA) {
    const enSlug = getSymptomEnSlug(sym);
    const locEn = getLocalizedSymptom(sym, 'en');
    const nonPathTr = sym.associatedConditions?.nonPathological || [];
    const nonPathEn = locEn.associatedConditions?.nonPathological || [];

    const recTr = buildRecord(
      {
        id: `az-tr-${sym.slug}`,
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/bireysel/belirtiler/${sym.slug}`,
        primaryKeyword: `${sym.label} nedir`,
        secondaryKeywords: [
          sym.label,
          sym.medicalTerm,
          `${sym.medicalTerm} tanımı ve anlamı`,
          `${sym.medicalTerm} klinik özellikleri`,
          `${sym.medicalTerm} olası nedenleri`,
          `${sym.medicalTerm} ayırıcı tanı`,
          `${sym.medicalTerm} ilişkili durumlar`,
          `${sym.medicalTerm} değerlendirme`,
          `${sym.medicalTerm} ne zaman doktora başvurulmalı`,
          ...(nonPathTr.length > 0 ? [`${sym.medicalTerm} normal ve patolojik olmayan durumlar`] : []),
          sym.category
        ],
        synonyms: [...sym.laySynonyms, sym.englishTerm, ...(sym.associatedConditions?.psychiatric || []).slice(0, 3)],
        naturalLanguageQuestions: (sym.faqs || []).map(f => f.q),
        relatedEntities: sym.relatedSlugs || []
      },
      stats
    );
    entityKeywords.push(recTr);

    const recEn = buildRecord(
      {
        id: `az-en-${enSlug}`,
        category: 'PSYCHIATRY_AZ',
        language: 'en',
        audience: 'both',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/everyone/symptoms/${enSlug}`,
        primaryKeyword: `${locEn.label} meaning and clinical overview`,
        secondaryKeywords: [
          locEn.label,
          sym.englishTerm,
          `${sym.englishTerm} definition meaning`,
          `${sym.englishTerm} clinical features`,
          `${sym.englishTerm} possible causes`,
          `${sym.englishTerm} differential diagnosis`,
          `${sym.englishTerm} associated conditions`,
          `${sym.englishTerm} psychiatric evaluation`,
          `${sym.englishTerm} when to seek help`,
          ...(nonPathEn.length > 0 ? [`${sym.englishTerm} non-pathological variants`] : []),
          locEn.category
        ],
        synonyms: [...locEn.laySynonyms, sym.label, sym.medicalTerm, ...(locEn.associatedConditions?.psychiatric || []).slice(0, 3)],
        naturalLanguageQuestions: (locEn.faqs || []).map(f => f.q),
        relatedEntities: sym.relatedSlugs || []
      },
      stats
    );
    entityKeywords.push(recEn);
  }

  for (const exp of EXPANDED_AZ_ENTRIES) {
    const recTr = buildRecord(
      {
        id: `az-exp-tr-${exp.slug}`,
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: exp.clinicalStatus === 'research_concept' ? 'academic_research' : 'patient_education',
        indexingStatus: 'in_app_section',
        canonicalUrl: `${primaryDomain}/bireysel/belirtiler?term=${exp.slug}`,
        primaryKeyword: `${exp.medicalTermTr} nedir`,
        secondaryKeywords: [
          exp.labelTr,
          exp.medicalTermTr,
          `${exp.medicalTermTr} belirtileri ve özellikleri`,
          `${exp.medicalTermTr} nedenleri ve mekanizması`,
          `${exp.medicalTermTr} ayırıcı tanı`,
          `${exp.medicalTermTr} ilişkili bozukluklar`,
          ...exp.searchQueriesTr,
          ...(exp.associatedConditionsTr.nonPathological?.length ? [`${exp.medicalTermTr} normal varyasyonlar`] : [])
        ],
        synonyms: [...exp.laySynonymsTr, exp.englishTerm],
        relatedEntities: exp.relatedSlugs
      },
      stats
    );
    entityKeywords.push(recTr);

    const recEn = buildRecord(
      {
        id: `az-exp-en-${exp.enSlug}`,
        category: 'PSYCHIATRY_AZ',
        language: 'en',
        audience: 'both',
        searchIntent: exp.clinicalStatus === 'research_concept' ? 'academic_research' : 'patient_education',
        indexingStatus: 'in_app_section',
        canonicalUrl: `${primaryDomain}/en/everyone/symptoms?term=${exp.enSlug}`,
        primaryKeyword: `${exp.englishTerm} definition and clinical overview`,
        secondaryKeywords: [
          exp.labelEn,
          exp.englishTerm,
          `${exp.englishTerm} clinical features signs`,
          `${exp.englishTerm} causes mechanisms`,
          `${exp.englishTerm} differential diagnosis`,
          `${exp.englishTerm} associated conditions`,
          ...exp.searchQueriesEn,
          ...(exp.associatedConditionsEn.nonPathological?.length ? [`${exp.englishTerm} non-pathological variants`] : [])
        ],
        synonyms: [...exp.laySynonymsEn, exp.medicalTermTr],
        relatedEntities: exp.relatedSlugs
      },
      stats
    );
    entityKeywords.push(recEn);

    if (exp.editorialReviewStatus === 'editorial_draft_unreviewed') {
      contentGaps.push({
        id: exp.slug,
        category: 'PSYCHIATRY_AZ',
        gapType: 'unreviewed_az_draft',
        status: 'in_app_draft',
        note: `Expanded A–Z entry "${exp.medicalTermTr} / ${exp.englishTerm}" is rendered via ?term= pending full physician review for standalone route promotion.`
      });
    }
  }

  // =========================================================================
  // 4. PSYCHOPATHOLOGY & MENTAL STATUS EXAMINATION (MSE)
  // =========================================================================
  MSE_DATA.forEach((grp, idx) => {
    const enGrp = MSE_DATA_EN[idx];
    const termsTr = grp.options.map(o => o.term);
    const termsEn = enGrp ? enGrp.options.map(o => o.term) : [];

    entityKeywords.push(
      buildRecord(
        {
          id: `mse-tr-${grp.id}`,
          category: 'PSYCHOPATHOLOGY_MSE',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/degerlendirme`,
          primaryKeyword: `Ruhsal Durum Muayenesi (MSE): ${grp.title}`,
          secondaryKeywords: [grp.title, `${grp.title} psikopatoloji terimleri`, 'MSE epikriz şablonu', ...termsTr.slice(0, 12)],
          synonyms: [enGrp?.title, 'Mental Status Examination'],
          relatedEntities: termsTr.slice(0, 6)
        },
        stats
      ),
      buildRecord(
        {
          id: `mse-en-${grp.id}`,
          category: 'PSYCHOPATHOLOGY_MSE',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/assessment`,
          primaryKeyword: `Mental Status Examination (MSE): ${enGrp?.title || grp.title}`,
          secondaryKeywords: [enGrp?.title || grp.title, `${enGrp?.title || grp.title} psychopathology terms`, 'MSE documentation template', ...termsEn.slice(0, 12)],
          synonyms: [grp.title, 'Ruhsal Durum Muayenesi'],
          relatedEntities: termsEn.slice(0, 6)
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `mse-${grp.id}`,
      cat: 'tools',
      catLabel: 'MSE & Psikopatoloji',
      title: `MSE Atlası: ${grp.title}`,
      sub: grp.description.slice(0, 100),
      badge: 'MSE',
      portal: 'professional',
      section: 'assessment',
      terms: buildCompactTerms([grp.title, grp.description, 'ruhsal durum muayenesi epikriz', ...termsTr, ...(termsEn || [])])
    });
    searchIndexEn.push({
      id: `mse-${grp.id}`,
      cat: 'tools',
      catLabel: 'MSE & Psychopathology',
      title: `MSE Atlas: ${enGrp?.title || grp.title}`,
      sub: (enGrp?.description || grp.description).slice(0, 100),
      badge: 'MSE',
      portal: 'professional',
      section: 'assessment',
      terms: buildCompactTerms([enGrp?.title || grp.title, enGrp?.description, 'mental status examination writeup', ...termsEn, ...termsTr.slice(0, 5)])
    });
  });

  // Assessment Modules (Interview, Organic Workup, Suicide Matrix, Diagnostic Tensions, Medicolegal)
  entityKeywords.push(
    buildRecord(
      {
        id: 'mse-assessment-protocols-tr',
        category: 'PSYCHOPATHOLOGY_MSE',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/degerlendirme`,
        primaryKeyword: 'psikiyatrik görüşme, organik dışlama ve adli MSE rehberi',
        secondaryKeywords: [
          ...PSYCHIATRIC_INTERVIEW_GUIDELINES.map(g => g.title),
          ...ORGANIC_WORKUP_DATA.map(o => o.panelName),
          ...SUICIDE_RISK_MATRIX.map(s => s.riskLevel),
          ...DIAGNOSTIC_TENSION_POINTS_DATA.map(t => t.issue),
          ...TURKISH_MEDICOLEGAL_DATA.map(m => m.norm)
        ],
        relatedEntities: ['MSE', 'Adli Psikiyatri', 'İntihar Risk Değerlendirmesi']
      },
      stats
    ),
    buildRecord(
      {
        id: 'mse-assessment-protocols-en',
        category: 'PSYCHOPATHOLOGY_MSE',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/assessment`,
        primaryKeyword: 'psychiatric interview, medical workup and diagnostic tension guide',
        secondaryKeywords: [
          'Mental Status Examination red flags',
          'psychiatric organic medical workup panel',
          'suicide risk formulation domains',
          ...DIAGNOSTIC_TENSION_POINTS_DATA_EN.map(t => t.issue)
        ],
        relatedEntities: ['MSE', 'Organic Workup', 'Suicide Risk Assessment']
      },
      stats
    )
  );

  // =========================================================================
  // 5. CLINICAL SCALES & CALCULATORS (41 Scales + 8 Calculators)
  // =========================================================================
  for (const s of SCALES_DATA) {
    const isActive = s.scoringEnabled !== false;
    const enTitle = ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name;
    const enCode = ENGLISH_SCALE_CODES[s.id] || s.code;
    const trUrl = `${primaryDomain}/klinik/olcekler/${s.id}`;
    const enUrl = `${primaryDomain}/en/clinical/scales/${s.id}`;

    entityKeywords.push(
      buildRecord(
        {
          id: `scale-tr-${s.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: isActive ? 'indexable' : 'noindex_reference',
          canonicalUrl: trUrl,
          primaryKeyword: `${s.code} (${s.name}) puanlama ve kesme değerleri`,
          secondaryKeywords: [
            s.code,
            s.name,
            s.officialName,
            `${s.code} ölçeği`,
            `${s.code} hedef durumu: ${s.targetCondition}`,
            `${s.code} geçerlik güvenilirlik`,
            `${s.code} Türkçe uyarlama`,
            `${s.code} lisans ve sınırlılıklar`,
            ...s.interpretation.slice(0, 4).map(i => `${s.code} ${i.severity}`)
          ],
          synonyms: [enTitle, s.targetCondition],
          relatedEntities: [s.targetCondition, s.category]
        },
        stats
      ),
      buildRecord(
        {
          id: `scale-en-${s.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: isActive ? 'indexable' : 'noindex_reference',
          canonicalUrl: enUrl,
          primaryKeyword: `${enCode} (${enTitle}) scoring and cutoffs`,
          secondaryKeywords: [
            enCode,
            enTitle,
            s.officialName,
            `${enCode} psychiatric rating scale`,
            `${enCode} validation psychometrics`,
            `${enCode} licensing limitations`,
            `${enCode} cutoff interpretation`
          ],
          synonyms: [s.name, s.targetCondition],
          relatedEntities: [enCode, s.category]
        },
        stats
      )
    );

    if (!isActive) {
      contentGaps.push({
        id: s.id,
        category: 'CLINICAL_SCALE_CALCULATOR',
        gapType: 'disabled_licensed_scale',
        status: 'excluded_noindex',
        note: `Scale [${s.code}] ${enTitle} has scoringEnabled=false (${s.disabledReason || s.licenseNote}); preserved as noindex reference-only.`
      });
    }
  }

  const calculatorSpecs = [
    {
      id: 'qtc',
      trTitle: 'EKG QTc Hesaplayıcı (Fridericia, Bazett, Framingham, Hodges)',
      enTitle: 'ECG QTc Calculator (Fridericia, Bazett, Framingham, Hodges)',
      trKeywords: ['QTc hesaplayıcı', 'Fridericia formülü', 'Bazett formülü', 'Torsades de Pointes riski', ...QTC_RISK_DATA.map(q => q.drug)],
      enKeywords: ['QTc calculator', 'Fridericia correction', 'Bazett correction', 'antipsychotic QTc prolongation', ...QTC_RISK_DATA.map(q => q.drug)]
    },
    {
      id: 'crcl',
      trTitle: 'Kreatinin Klerensi (Cockcroft-Gault) & Böbrek Doz Ayarlama',
      enTitle: 'Creatinine Clearance (Cockcroft-Gault) & Renal Dosing',
      trKeywords: ['CrCl hesaplayıcı', 'Cockcroft-Gault', 'böbrek yetmezliği psikotrop dozajı', ...RENAL_HEPATIC_DATA.map(r => r.drug)],
      enKeywords: ['creatinine clearance calculator', 'Cockcroft-Gault equation', 'renal hepatic psychotropic dosing', ...RENAL_HEPATIC_DATA.map(r => r.drug)]
    },
    {
      id: 'lithium-tdm',
      trTitle: 'Lityum Serum Düzeyi, TDM & Toksisite Güvenlik Rehberi',
      enTitle: 'Lithium Serum Level, TDM & EXTRIP Toxicity Reference',
      trKeywords: ['lityum düzey hesaplama', 'lityum terapötik izlem', 'lityum toksisitesi EXTRIP', '12 saat çukur düzey'],
      enKeywords: ['lithium serum level estimator', 'lithium therapeutic drug monitoring', 'lithium toxicity EXTRIP', '12-hour trough level']
    },
    {
      id: 'cpz-switch',
      trTitle: 'Antipsikotik Klorpromazin Eşdeğerliği & Çapraz Titrasyon',
      enTitle: 'Antipsychotic Chlorpromazine Equivalence & Cross-Titration',
      trKeywords: ['klorpromazin eşdeğer dozu', 'antipsikotik doz dönüşümü', ...ANTIPSYCHOTIC_EQUIVALENCE_DATA.map(a => a.genericName)],
      enKeywords: ['chlorpromazine equivalent dose', 'antipsychotic dose conversion cross-titration', ...ANTIPSYCHOTIC_EQUIVALENCE_DATA.map(a => a.genericName)]
    },
    {
      id: 'bzd-eq',
      trTitle: 'Benzodiazepin Eşdeğerlik & Yıkama Tabloları',
      enTitle: 'Benzodiazepine Equivalence & Antidepressant Washout Tables',
      trKeywords: ['benzodiazepin eşdeğer doz', 'diazepam eşdeğeri', ...BENZODIAZEPINE_DATA.map(b => b.name), ...ANTIDEPRESSANT_SWITCH_DATA.map(s => `${s.fromClass} ${s.toClass} geçiş`)],
      enKeywords: ['benzodiazepine equivalence table', 'diazepam equivalent', ...BENZODIAZEPINE_DATA.map(b => b.name), 'antidepressant switching washout MAOI fluoxetine']
    },
    {
      id: 'clozapine-anc',
      trTitle: 'Klozapin ANC İzlemi & Metabolik Monitorizasyon Protokolü',
      enTitle: 'Clozapine ANC Monitoring & Metabolic Screening Protocol',
      trKeywords: ['klozapin ANC mutlak nötrofil', 'klozapin REMS güncellenmesi', 'klozapin hemogram izlemi', 'metabolik sendrom monitorizasyon'],
      enKeywords: ['clozapine ANC absolute neutrophil monitoring', 'clozapine REMS removal 2025', 'antipsychotic metabolic monitoring']
    }
  ];

  for (const calc of calculatorSpecs) {
    entityKeywords.push(
      buildRecord(
        {
          id: `calc-tr-${calc.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/tablolar`,
          primaryKeyword: calc.trTitle,
          secondaryKeywords: calc.trKeywords,
          synonyms: [calc.enTitle],
          relatedEntities: ['Klinik Hesaplayıcılar', 'Psikofarmakoloji']
        },
        stats
      ),
      buildRecord(
        {
          id: `calc-en-${calc.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/calculators`,
          primaryKeyword: calc.enTitle,
          secondaryKeywords: calc.enKeywords,
          synonyms: [calc.trTitle],
          relatedEntities: ['Clinical Calculators', 'Psychopharmacology']
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `calc-${calc.id}`,
      cat: 'tools',
      catLabel: 'Klinik Hesaplayıcı',
      title: calc.trTitle,
      sub: calc.trKeywords.slice(0, 4).join(' · '),
      badge: 'Hesaplayıcı',
      portal: 'professional',
      section: 'tables',
      terms: buildCompactTerms([calc.trTitle, ...calc.trKeywords, calc.enTitle])
    });
    searchIndexEn.push({
      id: `calc-${calc.id}`,
      cat: 'tools',
      catLabel: 'Clinical Calculator',
      title: calc.enTitle,
      sub: calc.enKeywords.slice(0, 4).join(' · '),
      badge: 'Calculator',
      portal: 'professional',
      section: 'tables',
      terms: buildCompactTerms([calc.enTitle, ...calc.enKeywords, calc.trTitle])
    });
  }

  // =========================================================================
  // 6. DRUG INTERACTIONS & DIFFERENTIAL COMPARISONS
  // =========================================================================
  DRUG_INTERACTIONS_DATA.forEach((ix, idx) => {
    entityKeywords.push(
      buildRecord(
        {
          id: `ix-tr-${idx + 1}`,
          category: 'DRUG_INTERACTION_COMPARISON',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'medication_information',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/tablolar`,
          primaryKeyword: `${ix.drugA} ve ${ix.drugB} ilaç etkileşimi`,
          secondaryKeywords: [ix.title, ix.drugA, ix.drugB, ix.severity, ix.clinicalRisk, ix.management],
          relatedEntities: [ix.drugA, ix.drugB]
        },
        stats
      ),
      buildRecord(
        {
          id: `ix-en-${idx + 1}`,
          category: 'DRUG_INTERACTION_COMPARISON',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'medication_information',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/calculators`,
          primaryKeyword: `${ix.drugA} and ${ix.drugB} drug interaction`,
          secondaryKeywords: [ix.drugA, ix.drugB, `${ix.drugA} ${ix.drugB} contraindication`, `${ix.severity} psychiatric drug interaction`],
          relatedEntities: [ix.drugA, ix.drugB]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `ix-${idx + 1}`,
      cat: 'medications',
      catLabel: 'İlaç Etkileşimi',
      title: `${ix.drugA} + ${ix.drugB}`,
      sub: ix.title,
      badge: ix.severity,
      portal: 'professional',
      section: 'tables',
      terms: buildCompactTerms([ix.drugA, ix.drugB, ix.title, ix.mechanism, ix.clinicalRisk])
    });
    searchIndexEn.push({
      id: `ix-${idx + 1}`,
      cat: 'medications',
      catLabel: 'Drug Interaction',
      title: `${ix.drugA} + ${ix.drugB} Interaction`,
      sub: `${ix.severity.toUpperCase()} · ${ix.evidenceSource}`,
      badge: ix.severity,
      portal: 'professional',
      section: 'tables',
      terms: buildCompactTerms([ix.drugA, ix.drugB, 'drug interaction', ix.title, ix.severity])
    });
  });

  CYP_ENZYMES_DATA.forEach(cyp => {
    entityKeywords.push(
      buildRecord(
        {
          id: `cyp-tr-${cyp.enzyme.toLowerCase()}`,
          category: 'DRUG_INTERACTION_COMPARISON',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'medication_information',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/tablolar`,
          primaryKeyword: `${cyp.enzyme} substrat, inhibitör ve indükleyicileri`,
          secondaryKeywords: [cyp.enzyme, ...cyp.substrates.slice(0, 6), ...cyp.inhibitorsStrong.slice(0, 4), ...cyp.inducers.slice(0, 4)],
          relatedEntities: [cyp.enzyme, 'CYP450']
        },
        stats
      ),
      buildRecord(
        {
          id: `cyp-en-${cyp.enzyme.toLowerCase()}`,
          category: 'DRUG_INTERACTION_COMPARISON',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'medication_information',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/calculators`,
          primaryKeyword: `${cyp.enzyme} substrates, inhibitors and inducers`,
          secondaryKeywords: [cyp.enzyme, ...cyp.substrates.slice(0, 6), ...cyp.inhibitorsStrong.slice(0, 4), ...cyp.inducers.slice(0, 4)],
          relatedEntities: [cyp.enzyme, 'CYP450']
        },
        stats
      )
    );
  });

  for (const c of CLINICAL_COMPARISONS_DATA) {
    entityKeywords.push(
      buildRecord(
        {
          id: `cmp-tr-${c.id}`,
          category: 'DRUG_INTERACTION_COMPARISON',
          language: 'tr',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'in_app_section',
          canonicalUrl: `${primaryDomain}/bireysel/belirtiler?tab=comparisons`,
          primaryKeyword: `${c.titleTr} farkı ve ayırıcı tanı`,
          secondaryKeywords: [c.titleTr, c.entityATr, c.entityBTr, `${c.entityATr} ile ${c.entityBTr} farkı`],
          synonyms: [c.titleEn, c.entityAEn, c.entityBEn],
          relatedEntities: [c.entityATr, c.entityBTr]
        },
        stats
      ),
      buildRecord(
        {
          id: `cmp-en-${c.id}`,
          category: 'DRUG_INTERACTION_COMPARISON',
          language: 'en',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'in_app_section',
          canonicalUrl: `${primaryDomain}/en/everyone/symptoms?tab=comparisons`,
          primaryKeyword: `${c.titleEn} comparison and differential diagnosis`,
          secondaryKeywords: [c.titleEn, c.entityAEn, c.entityBEn, `difference between ${c.entityAEn} and ${c.entityBEn}`],
          synonyms: [c.titleTr, c.entityATr, c.entityBTr],
          relatedEntities: [c.entityAEn, c.entityBEn]
        },
        stats
      )
    );
  }

  // Also include CYP_MATRIX_DATA coverage
  entityKeywords.push(
    buildRecord(
      {
        id: 'cyp-matrix-tr',
        category: 'DRUG_INTERACTION_COMPARISON',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/tablolar`,
        primaryKeyword: 'psikotrop ilaç CYP450 metabolizma matrisi',
        secondaryKeywords: CYP_MATRIX_DATA.map(r => `${r.enzyme} ${r.majorSubstrates.slice(0, 3).join(' ')}`),
        relatedEntities: ['CYP450', 'Farmakokinetik']
      },
      stats
    ),
    buildRecord(
      {
        id: 'cyp-matrix-en',
        category: 'DRUG_INTERACTION_COMPARISON',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/calculators`,
        primaryKeyword: 'psychotropic CYP450 metabolism matrix',
        secondaryKeywords: CYP_MATRIX_DATA.map(r => `${r.enzyme} ${r.majorSubstrates.slice(0, 3).join(' ')}`),
        relatedEntities: ['CYP450', 'Pharmacokinetics']
      },
      stats
    )
  );

  // =========================================================================
  // 7. TREATMENT GUIDELINES & CLINICAL ALGORITHMS
  // =========================================================================
  CLINICAL_GUIDELINES_DATA.forEach((g, idx) => {
    const enG = CLINICAL_GUIDELINES_DATA_EN[idx];
    entityKeywords.push(
      buildRecord(
        {
          id: `guideline-tr-${g.id}`,
          category: 'TREATMENT_GUIDELINE',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/kilavuzlar`,
          primaryKeyword: `${g.title} tedavi algoritması`,
          secondaryKeywords: [
            g.shortTitle,
            g.category,
            g.sourceReference,
            ...g.algorithmSteps.map(s => `${g.shortTitle} ${s.stepTitle}`)
          ],
          synonyms: [enG?.title, enG?.shortTitle],
          relatedEntities: [g.category, g.sourceReference]
        },
        stats
      ),
      buildRecord(
        {
          id: `guideline-en-${g.id}`,
          category: 'TREATMENT_GUIDELINE',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/guidelines`,
          primaryKeyword: `${enG?.title || g.title} treatment algorithm`,
          secondaryKeywords: [
            enG?.shortTitle || g.shortTitle,
            enG?.category || g.category,
            enG?.sourceReference || g.sourceReference,
            ...(enG?.algorithmSteps || []).map(s => `${enG.shortTitle} ${s.stepTitle}`)
          ],
          synonyms: [g.title, g.shortTitle],
          relatedEntities: [enG?.category || g.category, enG?.sourceReference || g.sourceReference]
        },
        stats
      )
    );
  });

  OFFICIAL_GUIDELINES_REGISTRY.forEach((og, idx) => {
    const enOg = OFFICIAL_GUIDELINES_REGISTRY_EN[idx];
    entityKeywords.push(
      buildRecord(
        {
          id: `official-gl-tr-${og.id}`,
          category: 'TREATMENT_GUIDELINE',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/kilavuzlar`,
          primaryKeyword: `${og.organizationAcronym} ${og.category} resmi kılavuzu (${og.year})`,
          secondaryKeywords: [og.guidelineName, og.organizationAcronym, og.category, og.subCategory],
          relatedEntities: [og.organizationAcronym, og.category]
        },
        stats
      ),
      buildRecord(
        {
          id: `official-gl-en-${og.id}`,
          category: 'TREATMENT_GUIDELINE',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/guidelines`,
          primaryKeyword: `${enOg?.organizationAcronym || og.organizationAcronym} ${enOg?.category || og.category} official guideline (${og.year})`,
          secondaryKeywords: [enOg?.guidelineName || og.guidelineName, og.organizationAcronym, enOg?.category || og.category, enOg?.subCategory],
          relatedEntities: [og.organizationAcronym, enOg?.category || og.category]
        },
        stats
      )
    );
  });

  COMPARISON_MAP_DATA_EN.forEach(cm => {
    entityKeywords.push(
      buildRecord(
        {
          id: `gl-compare-en-${cm.disorderId}`,
          category: 'TREATMENT_GUIDELINE',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/guidelines`,
          primaryKeyword: `${cm.disorderName} international guideline comparison`,
          secondaryKeywords: [cm.apa.firstLine, cm.nice.firstLine, cm.canmat.firstLine, cm.ranzcp.firstLine].map(s => s.slice(0, 60)),
          relatedEntities: ['APA', 'NICE', 'CANMAT', 'RANZCP']
        },
        stats
      )
    );
  });

  // =========================================================================
  // 8. PSYCHOTHERAPY APPROACHES & NEUROMODULATION / SIDE-EFFECT MANAGEMENT
  // =========================================================================
  for (const th of THERAPIES_DATA) {
    const enTh = ENGLISH_THERAPIES_DATA[th.id];
    entityKeywords.push(
      buildRecord(
        {
          id: `therapy-tr-${th.id}`,
          category: 'PSYCHOTHERAPY_APPROACH',
          language: 'tr',
          audience: 'both',
          searchIntent: 'psychotherapy_guidance',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/bireysel/terapiler`,
          primaryKeyword: `${th.name} (${th.code}) nedir`,
          secondaryKeywords: [
            th.name,
            th.code,
            `${th.name} nasıl uygulanır`,
            `${th.name} seans süresi`,
            `${th.name} hangi durumlarda etkilidir`,
            ...th.bestFor
          ],
          synonyms: [enTh?.name, enTh?.code, 'psikoterapi ekolleri'],
          relatedEntities: th.bestFor
        },
        stats
      )
    );

    if (enTh) {
      entityKeywords.push(
        buildRecord(
          {
            id: `therapy-en-${th.id}`,
            category: 'PSYCHOTHERAPY_APPROACH',
            language: 'en',
            audience: 'both',
            searchIntent: 'psychotherapy_guidance',
            indexingStatus: 'indexable',
            canonicalUrl: `${primaryDomain}/en/everyone/therapies`,
            primaryKeyword: `${enTh.name} (${enTh.code}) therapy guide`,
            secondaryKeywords: [
              enTh.name,
              enTh.code,
              `${enTh.name} evidence and sessions`,
              `${enTh.name} indications`,
              ...enTh.bestFor
            ],
            synonyms: [th.name, th.code, 'talking therapies', 'psychotherapy'],
            relatedEntities: enTh.bestFor
          },
          stats
        )
      );
    }

    searchIndexTr.push({
      id: `therapy-${th.id}`,
      cat: 'concepts',
      catLabel: 'Psikoterapi',
      title: `${th.name} (${th.code})`,
      sub: `${th.sessionInfo} · ${th.bestFor.slice(0, 3).join(', ')}`,
      badge: th.code,
      portal: 'patient',
      targetId: 'terapiler',
      terms: buildCompactTerms([th.name, th.code, th.categoryLabel, ...th.bestFor, enTh?.name, enTh?.code])
    });
    searchIndexEn.push({
      id: `therapy-${th.id}`,
      cat: 'concepts',
      catLabel: 'Psychotherapy',
      title: `${enTh?.name || th.name} (${enTh?.code || th.code})`,
      sub: `${enTh?.sessionInfo || th.sessionInfo} · ${(enTh?.bestFor || th.bestFor).slice(0, 3).join(', ')}`,
      badge: enTh?.code || th.code,
      portal: 'patient',
      targetId: 'therapies',
      terms: buildCompactTerms([enTh?.name || th.name, enTh?.code || th.code, ...(enTh?.bestFor || th.bestFor), 'talking therapies', 'counselling', th.name])
    });
  }

  PSYCHOTHERAPY_DATA.forEach((pt, idx) => {
    const enPt = PSYCHOTHERAPY_DATA_EN[idx];
    entityKeywords.push(
      buildRecord(
        {
          id: `pro-therapy-tr-${pt.id}`,
          category: 'PSYCHOTHERAPY_APPROACH',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/tedaviler`,
          primaryKeyword: `${pt.name} klinik teknikleri ve endikasyonları`,
          secondaryKeywords: [pt.shortName, ...pt.primaryIndications, ...pt.coreTechniques.map(t => t.techniqueName)],
          relatedEntities: pt.primaryIndications
        },
        stats
      ),
      buildRecord(
        {
          id: `pro-therapy-en-${pt.id}`,
          category: 'PSYCHOTHERAPY_APPROACH',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/medications`,
          primaryKeyword: `${enPt?.name || pt.name} clinical techniques and indications`,
          secondaryKeywords: [enPt?.shortName || pt.shortName, ...(enPt?.primaryIndications || []), ...(enPt?.coreTechniques || []).map(t => t.techniqueName)],
          relatedEntities: enPt?.primaryIndications || pt.primaryIndications
        },
        stats
      )
    );
  });

  SIDE_EFFECT_MANAGEMENT_DATA.forEach((se, idx) => {
    entityKeywords.push(
      buildRecord(
        {
          id: `se-mgmt-tr-${idx + 1}`,
          category: 'PSYCHOTHERAPY_APPROACH',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/tedaviler`,
          primaryKeyword: `${se.syndrome} yan etki yönetimi`,
          secondaryKeywords: [se.syndrome, ...se.culpritDrugs.slice(0, 4), se.firstLineAction, se.pharmacologicalAntidote],
          relatedEntities: se.culpritDrugs.slice(0, 3)
        },
        stats
      )
    );
  });

  // =========================================================================
  // 9. PSYCHODYNAMIC THEORIES, SCHOOLS & DEFENSE MECHANISMS
  // =========================================================================
  Object.entries(PSYCHODYNAMIC_TITLES).forEach(([idStr, p]) => {
    const enArt = ENGLISH_PSYCHODYNAMIC_ARTICLES[Number(idStr)];
    const insight = PSYCHODYNAMIC_INSIGHTS_TR.find(i => i.id === Number(idStr));
    entityKeywords.push(
      buildRecord(
        {
          id: `psychodynamic-art-tr-${idStr}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'tr',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/psikodinamik/makale/${idStr}`,
          primaryKeyword: p.concept,
          secondaryKeywords: [p.title, p.concept, insight?.categoryLabel, 'psikodinamik psikoloji'],
          synonyms: [enArt?.concept, enArt?.title],
          relatedEntities: [p.concept]
        },
        stats
      ),
      buildRecord(
        {
          id: `psychodynamic-art-en-${idStr}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'en',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/psychodynamic/article/${idStr}`,
          primaryKeyword: enArt?.concept || p.concept,
          secondaryKeywords: [enArt?.title || p.title, enArt?.categoryLabel, 'psychodynamic theory'],
          synonyms: [p.concept, p.title],
          relatedEntities: [enArt?.concept || p.concept]
        },
        stats
      )
    );
  });

  DEFENSE_MECHANISMS_DATA.forEach(def => {
    entityKeywords.push(
      buildRecord(
        {
          id: `defense-tr-${def.id}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'tr',
          audience: 'both',
          searchIntent: 'medical_student_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/psikodinamik`,
          primaryKeyword: `${def.turkishName} (${def.name}) savunma mekanizması`,
          secondaryKeywords: [def.turkishName, def.name, def.level, `${def.turkishName} klinik örneği`],
          relatedEntities: [def.level]
        },
        stats
      ),
      buildRecord(
        {
          id: `defense-en-${def.id}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'en',
          audience: 'both',
          searchIntent: 'medical_student_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/psychodynamic`,
          primaryKeyword: `${def.name} ego defense mechanism`,
          secondaryKeywords: [def.name, `${def.name} psychodynamic defense`, `${def.name} clinical example`],
          synonyms: [def.turkishName],
          relatedEntities: [def.name]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `def-${def.id}`,
      cat: 'psychodynamic',
      catLabel: 'Savunma Mekanizması',
      title: `${def.turkishName} (${def.name})`,
      sub: `${def.level} · ${def.definition.slice(0, 85)}`,
      badge: 'Savunma',
      portal: 'psychodynamic',
      terms: buildCompactTerms([def.turkishName, def.name, def.level, def.definition, def.associatedPathology])
    });
    searchIndexEn.push({
      id: `def-${def.id}`,
      cat: 'psychodynamic',
      catLabel: 'Defense Mechanism',
      title: `${def.name} (${def.turkishName})`,
      sub: def.definition.slice(0, 95),
      badge: 'Defense',
      portal: 'psychodynamic',
      terms: buildCompactTerms([def.name, 'ego defense mechanism', 'defence mechanism', def.turkishName])
    });
  });

  PSYCHODYNAMIC_SCHOOLS_DATA.forEach(sch => {
    entityKeywords.push(
      buildRecord(
        {
          id: `school-tr-${sch.id}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'tr',
          audience: 'academic',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/psikodinamik`,
          primaryKeyword: `${sch.title} psikodinamik kuram`,
          secondaryKeywords: [sch.title, sch.theorists, ...sch.coreConcepts.map(c => c.term)],
          relatedEntities: [sch.theorists]
        },
        stats
      ),
      buildRecord(
        {
          id: `school-en-${sch.id}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'en',
          audience: 'academic',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/psychodynamic`,
          primaryKeyword: `${sch.theorists} psychodynamic school`,
          secondaryKeywords: [sch.title, sch.theorists, ...sch.coreConcepts.map(c => c.term)],
          relatedEntities: [sch.theorists]
        },
        stats
      )
    );
  });

  PSYCHOLOGY_EXPANDED_CONCEPTS.forEach(pc => {
    entityKeywords.push(
      buildRecord(
        {
          id: `psych-exp-tr-${pc.id}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'tr',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/psikodinamik`,
          primaryKeyword: pc.titleTr,
          secondaryKeywords: [pc.titleTr, pc.frameworkLabelTr, pc.domain],
          synonyms: [pc.titleEn],
          relatedEntities: [pc.frameworkLabelTr]
        },
        stats
      ),
      buildRecord(
        {
          id: `psych-exp-en-${pc.id}`,
          category: 'PSYCHODYNAMIC_CONCEPT',
          language: 'en',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/psychodynamic`,
          primaryKeyword: pc.titleEn,
          secondaryKeywords: [pc.titleEn, pc.frameworkLabelEn, pc.domain],
          synonyms: [pc.titleTr],
          relatedEntities: [pc.frameworkLabelEn]
        },
        stats
      )
    );
  });

  // =========================================================================
  // 10. NEUROSCIENCE, NEUROPHARMACOLOGY & NEUROMODULATION
  // =========================================================================
  NEUROSCIENCE_CONCEPTS_DATA.forEach(nm => {
    entityKeywords.push(
      buildRecord(
        {
          id: `neuro-tr-${nm.id}`,
          category: 'NEUROSCIENCE_PHARMACOLOGY',
          language: 'tr',
          audience: 'both',
          searchIntent: 'medical_student_education',
          indexingStatus: 'in_app_section',
          canonicalUrl: `${primaryDomain}/bireysel/belirtiler?tab=neuroscience`,
          primaryKeyword: nm.titleTr,
          secondaryKeywords: [nm.titleTr, `${nm.titleTr} nörobilim`, `${nm.titleTr} klinik bağlantısı`],
          synonyms: [nm.titleEn],
          relatedEntities: nm.references.slice(0, 3)
        },
        stats
      ),
      buildRecord(
        {
          id: `neuro-en-${nm.id}`,
          category: 'NEUROSCIENCE_PHARMACOLOGY',
          language: 'en',
          audience: 'both',
          searchIntent: 'medical_student_education',
          indexingStatus: 'in_app_section',
          canonicalUrl: `${primaryDomain}/en/everyone/symptoms?tab=neuroscience`,
          primaryKeyword: nm.titleEn,
          secondaryKeywords: [nm.titleEn, `${nm.titleEn} neuroscience`, `${nm.titleEn} clinical neurobiology`],
          synonyms: [nm.titleTr],
          relatedEntities: nm.references.slice(0, 3)
        },
        stats
      )
    );
  });

  NEUROMODULATION_DATA.forEach((nmod, idx) => {
    const enNmod = NEUROMODULATION_DATA_EN[idx];
    entityKeywords.push(
      buildRecord(
        {
          id: `nmod-tr-${idx + 1}`,
          category: 'NEUROSCIENCE_PHARMACOLOGY',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/tedaviler`,
          primaryKeyword: `${nmod.name} (${nmod.modality}) protokolü`,
          secondaryKeywords: [nmod.modality, ...nmod.keyIndications, ...nmod.contraindications],
          relatedEntities: nmod.keyIndications
        },
        stats
      ),
      buildRecord(
        {
          id: `nmod-en-${idx + 1}`,
          category: 'NEUROSCIENCE_PHARMACOLOGY',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/medications`,
          primaryKeyword: `${enNmod?.name || nmod.name} (${enNmod?.modality || nmod.modality}) protocol`,
          secondaryKeywords: [enNmod?.modality || nmod.modality, ...(enNmod?.keyIndications || []), ...(enNmod?.contraindications || [])],
          relatedEntities: enNmod?.keyIndications || nmod.keyIndications
        },
        stats
      )
    );
  });

  // =========================================================================
  // 11. EXPERIMENTAL LAB & INTERACTIVE 3D EDUCATION (10 Scenes TR + EN)
  // =========================================================================
  ENGLISH_EXPERIMENTAL_META.forEach(exp => {
    entityKeywords.push(
      buildRecord(
        {
          id: `exp-tr-${exp.key}`,
          category: 'EXPERIMENTAL_3D_LAB',
          language: 'tr',
          audience: 'both',
          searchIntent: 'medical_student_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/deneysel/${exp.trSlug}`,
          primaryKeyword: `Deneysel 3D Nörobiyoloji: ${exp.trSlug.replace(/-/g, ' ')}`,
          secondaryKeywords: [`3D ${exp.trSlug}`, 'interaktif 3D psikiyatri laboratuvarı', exp.label, exp.caption],
          relatedEntities: ['TRPsych Labs', '3D Nörobiyoloji']
        },
        stats
      ),
      buildRecord(
        {
          id: `exp-en-${exp.key}`,
          category: 'EXPERIMENTAL_3D_LAB',
          language: 'en',
          audience: 'both',
          searchIntent: 'medical_student_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/experimental/${exp.enSlug}`,
          primaryKeyword: `Interactive 3D Neurobiology Lab: ${exp.label}`,
          secondaryKeywords: [exp.label, exp.caption, `3D ${exp.label} simulation`, 'TRPsych Labs 3D'],
          relatedEntities: ['TRPsych Labs', 'Interactive 3D Neuroscience']
        },
        stats
      )
    );
  });

  // =========================================================================
  // 12. SPECIAL POPULATIONS & CONSULTATION-LIAISON PSYCHIATRY (8 TR + 8 EN)
  // =========================================================================
  SPECIAL_AREAS_DATA.forEach((sa, idx) => {
    const enSa = SPECIAL_AREAS_DATA_EN[idx];
    const enMeta = ENGLISH_SPECIAL_AREA_META[sa.id];
    const enTitle = enSa?.title || enMeta?.title || sa.title;
    entityKeywords.push(
      buildRecord(
        {
          id: `special-tr-${sa.id}`,
          category: 'SPECIAL_POPULATION',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/ozel-alanlar/${sa.id}`,
          primaryKeyword: `${sa.title} klinik rehberi`,
          secondaryKeywords: [sa.title, sa.category, ...sa.clinicalMatrix.map(m => m.label)],
          synonyms: [enTitle],
          relatedEntities: [sa.category]
        },
        stats
      ),
      buildRecord(
        {
          id: `special-en-${sa.id}`,
          category: 'SPECIAL_POPULATION',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/special-areas/${sa.id}`,
          primaryKeyword: `${enTitle} clinical guide`,
          secondaryKeywords: [enTitle, enSa?.category || sa.category, ...(enSa?.clinicalMatrix || []).map(m => m.label)],
          synonyms: [sa.title],
          relatedEntities: [enSa?.category || sa.category]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `special-${sa.id}`,
      cat: 'disorders',
      catLabel: 'Özel Klinik Alan',
      title: sa.title,
      sub: sa.summary.slice(0, 95),
      badge: sa.category,
      portal: 'professional',
      section: 'special_areas',
      targetId: sa.id,
      terms: buildCompactTerms([sa.title, sa.category, sa.summary, ...sa.clinicalMatrix.map(m => m.label), enTitle])
    });
    searchIndexEn.push({
      id: `special-${sa.id}`,
      cat: 'disorders',
      catLabel: 'Special Population',
      title: enTitle,
      sub: (enSa?.summary || enMeta?.desc || sa.summary).slice(0, 95),
      badge: enSa?.category || 'Special Area',
      portal: 'professional',
      section: 'special_areas',
      targetId: sa.id,
      terms: buildCompactTerms([enTitle, enSa?.category, enSa?.summary, ...(enSa?.clinicalMatrix || []).map(m => m.label), sa.title])
    });
  });

  // Child & Adolescent Psychiatry Center (Part E Pediatric Keywords)
  entityKeywords.push(
    buildRecord(
      {
        id: 'child-psychiatry-center-tr',
        category: 'SPECIAL_POPULATION',
        language: 'tr',
        audience: 'both',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/cocuk-ergen-psikiyatrisi`,
        primaryKeyword: 'çocuk ve ergen psikiyatrisi',
        secondaryKeywords: [
          'çocuk psikiyatrisi',
          'çocuk psikiyatristi',
          'çocuk psikiyatri doktoru',
          'ergen psikiyatrisi',
          'çocuk ruh sağlığı',
          'çocuklarda DEHB',
          'otizm belirtileri',
          'çocuklarda dikkat eksikliği',
          'hiperaktivite',
          'disleksi',
          'öğrenme güçlüğü',
          'çocuklarda tik',
          'konuşma gecikmesi',
          'enürezis',
          'ergen depresyonu',
          'çocuklarda kaygı',
          'pediatrik psikiyatri',
          'çocuk psikiyatrisi klinik rehberi'
        ],
        relatedEntities: ['childhood_adhd', 'autism_spectrum', 'tourette_tic', 'specific_learning']
      },
      stats
    ),
    buildRecord(
      {
        id: 'child-psychiatry-center-en',
        category: 'SPECIAL_POPULATION',
        language: 'en',
        audience: 'both',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/child-adolescent-psychiatry`,
        primaryKeyword: 'child and adolescent psychiatry',
        secondaryKeywords: [
          'child psychiatry',
          'child psychiatrist',
          'pediatric psychiatry',
          'paediatric psychiatry',
          'child mental health',
          'adolescent mental health',
          'childhood ADHD',
          'autism assessment',
          'learning disorders',
          'tic disorders',
          'childhood anxiety',
          'CAMHS',
          'child psychiatry clinical reference'
        ],
        relatedEntities: ['childhood_adhd', 'autism_spectrum', 'tourette_tic', 'specific_learning']
      },
      stats
    )
  );
  searchIndexTr.push({
    id: 'portal-child-psychiatry',
    cat: 'disorders',
    catLabel: 'Uzmanlık Merkezi',
    title: 'Çocuk ve Ergen Psikiyatrisi Merkezi',
    sub: 'Ebeveynler için yaş dönemleri ve hekimler için gelişimsel klinik tanı dizini.',
    badge: 'Ebeveyn & Hekim',
    portal: 'child_psychiatry',
    terms: buildCompactTerms([
      'çocuk psikiyatrisi çocuk ve ergen psikiyatrisi ergen psikiyatrisi çocuk ruh sağlığı',
      'çocuklarda DEHB otizm belirtileri disleksi öğrenme güçlüğü çocuklarda tik konuşma gecikmesi enürezis ergen depresyonu çocuklarda kaygı'
    ])
  });
  searchIndexEn.push({
    id: 'portal-child-psychiatry',
    cat: 'disorders',
    catLabel: 'Specialty Center',
    title: 'Child & Adolescent Psychiatry Center',
    sub: 'Age-band parent guides and developmentally informed clinical directory for clinicians.',
    badge: 'Parents & Clinicians',
    portal: 'child_psychiatry',
    terms: buildCompactTerms([
      'child psychiatry child and adolescent psychiatry pediatric paediatric psychiatry child adolescent mental health CAMHS',
      'childhood ADHD autism assessment learning disorders tic disorders childhood anxiety'
    ])
  });

  // =========================================================================
  // 13. EMERGENCY PSYCHIATRY & CRISIS HELPLINES (6 Protocols + Toxidromes)
  // =========================================================================
  EMERGENCY_TOPICS_DATA.forEach((em, idx) => {
    const enEm = EMERGENCY_TOPICS_DATA_EN[idx];
    const enMeta = ENGLISH_EMERGENCY_META[em.id];
    const enTitle = enEm?.title || enMeta?.title || em.title;
    entityKeywords.push(
      buildRecord(
        {
          id: `em-tr-${em.id}`,
          category: 'EMERGENCY_PSYCHIATRY',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'emergency_triage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/acil/${em.id}`,
          primaryKeyword: `${em.title} acil psikiyatri protokolü`,
          secondaryKeywords: [em.title, em.category, ...em.pharmacotherapyDosing.map(p => p.drug)],
          synonyms: [enTitle, '112 acil psikiyatri'],
          relatedEntities: [em.category]
        },
        stats
      ),
      buildRecord(
        {
          id: `em-en-${em.id}`,
          category: 'EMERGENCY_PSYCHIATRY',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'emergency_triage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/emergency/${em.id}`,
          primaryKeyword: `${enTitle} emergency psychiatry protocol`,
          secondaryKeywords: [enTitle, enEm?.category || em.category, ...(enEm?.pharmacotherapyDosing || []).map(p => p.drug)],
          synonyms: [em.title, '988 crisis lifeline', 'NHS 111 mental health', '999 emergency', '911 emergency'],
          relatedEntities: [enEm?.category || em.category]
        },
        stats
      )
    );
  });

  entityKeywords.push(
    buildRecord(
      {
        id: 'em-helplines-patient-tr',
        category: 'EMERGENCY_PSYCHIATRY',
        language: 'tr',
        audience: 'public',
        searchIntent: 'emergency_triage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/bireysel/acil-durumlar`,
        primaryKeyword: 'psikiyatrik acil kriz destek hatları (112, YEDAM 115, MHRS 182)',
        secondaryKeywords: ['112 Acil Çağrı Merkezi', '115 YEDAM Bağımlılık Hattı', '182 MHRS Randevu', ...EMERGENCY_DIFFERENTIAL_DATA.map(d => d.feature)],
        relatedEntities: ['Acil Psikiyatri', 'Kriz Müdahalesi']
      },
      stats
    ),
    buildRecord(
      {
        id: 'em-helplines-patient-en',
        category: 'EMERGENCY_PSYCHIATRY',
        language: 'en',
        audience: 'public',
        searchIntent: 'emergency_triage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/everyone/emergency`,
        primaryKeyword: 'psychiatric crisis helplines (988, NHS 111, 112, 999, 911)',
        secondaryKeywords: ['988 Suicide & Crisis Lifeline', 'NHS 111 Mental Health', '999 UK Emergency', '911 US Emergency', 'serotonin syndrome vs NMS'],
        relatedEntities: ['Emergency Psychiatry', 'Crisis Support']
      },
      stats
    )
  );

  // =========================================================================
  // 14. PATIENT & FAMILY EDUCATION (Active Condition Guides, 50 Facts, 12 Myths, Med FAQs)
  // =========================================================================
  for (const pair of ACTIVE_PATIENT_CONDITION_PAIRS) {
    const enGuide = ENGLISH_DISORDER_GUIDES[pair.guideKey];
    entityKeywords.push(
      buildRecord(
        {
          id: `patient-cond-tr-${pair.tr}`,
          category: 'PATIENT_FAMILY_EDUCATION',
          language: 'tr',
          audience: 'public',
          searchIntent: 'patient_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/bireysel/hastalik/${pair.tr}`,
          primaryKeyword: `${pair.tr.replace(/-/g, ' ')} hasta ve aile rehberi`,
          secondaryKeywords: [pair.tr.replace(/-/g, ' '), `${pair.tr.replace(/-/g, ' ')} belirtileri`, `${pair.tr.replace(/-/g, ' ')} tedavi ve aile desteği`],
          synonyms: [enGuide?.name, pair.en],
          relatedEntities: [pair.guideKey]
        },
        stats
      ),
      buildRecord(
        {
          id: `patient-cond-en-${pair.en}`,
          category: 'PATIENT_FAMILY_EDUCATION',
          language: 'en',
          audience: 'public',
          searchIntent: 'patient_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/everyone/condition/${pair.en}`,
          primaryKeyword: `${enGuide?.name || pair.en} patient and family guide`,
          secondaryKeywords: [
            enGuide?.name || pair.en,
            `${enGuide?.name || pair.en} symptoms`,
            `${enGuide?.name || pair.en} family support`,
            ...(enGuide?.symptomsEmotions || []).slice(0, 3),
            ...(enGuide?.symptomsMind || []).slice(0, 2)
          ],
          synonyms: [pair.tr.replace(/-/g, ' ')],
          naturalLanguageQuestions: (enGuide?.faqs || []).map(f => f.q),
          relatedEntities: [pair.guideKey]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `cond-${pair.tr}`,
      cat: 'disorders',
      catLabel: 'Hasta Rehberi',
      title: `${pair.tr.replace(/-/g, ' ').toLocaleUpperCase('tr-TR')} Hasta & Aile Rehberi`,
      sub: enGuide?.whatIs?.slice(0, 95) || 'Belirtiler, nedenler, tedavi ve aile desteği',
      badge: 'Hasta Rehberi',
      portal: 'patient',
      targetId: pair.tr,
      terms: buildCompactTerms([pair.tr, pair.tr.replace(/-/g, ' '), pair.en, enGuide?.name, 'hasta rehberi aile destegi'])
    });
    searchIndexEn.push({
      id: `cond-${pair.en}`,
      cat: 'disorders',
      catLabel: 'Patient Guide',
      title: `${enGuide?.name || pair.en} Guide`,
      sub: (enGuide?.whatIs || '').slice(0, 95),
      badge: 'Guide',
      portal: 'patient',
      targetId: pair.en,
      terms: buildCompactTerms([
        enGuide?.name,
        pair.en,
        ...(enGuide?.symptomsEmotions || []).slice(0, 3),
        ...(enGuide?.symptomsBody || []).slice(0, 2),
        'patient family support'
      ])
    });
  }

  // Track Populated Draft Patient Conditions (10 Part B + 5 Part C, marked noindex_reference until clinical sign-off)
  const draftPatientGuidesMeta: Array<{
    key: string;
    trSlug: string;
    enSlug: string;
    trTitle: string;
    enKey: keyof typeof ENGLISH_DISORDER_GUIDES;
    seoTr: string[];
    seoEn: string[];
  }> = [
    {
      key: 'borderline',
      trSlug: 'borderline',
      enSlug: 'borderline',
      trTitle: 'Borderline Kişilik Bozukluğu',
      enKey: 'borderline',
      seoTr: ['borderline nedir', 'borderline belirtileri', 'sınırda kişilik bozukluğu', 'bipolar borderline farkı', 'terk edilme korkusu'],
      seoEn: ['borderline personality disorder', 'BPD symptoms', 'BPD vs bipolar', 'emotional dysregulation']
    },
    {
      key: 'specific_phobia',
      trSlug: 'ozgul-fobi',
      enSlug: 'specific-phobia',
      trTitle: 'Özgül Fobi',
      enKey: 'specific_phobia',
      seoTr: ['fobi nedir', 'özgül fobi', 'uçak korkusu', 'yükseklik korkusu', 'iğne korkusu', 'klostrofobi'],
      seoEn: ['specific phobia', 'fear of flying', 'fear of heights', 'exposure therapy']
    },
    {
      key: 'agoraphobia',
      trSlug: 'agorafobi',
      enSlug: 'agoraphobia',
      trTitle: 'Agorafobi',
      seoTr: ['agorafobi nedir', 'evden çıkma korkusu', 'kalabalık korkusu', 'agorafobi panik atak farkı'],
      enKey: 'agoraphobia',
      seoEn: ['agoraphobia symptoms', 'fear of leaving home', 'agoraphobia treatment']
    },
    {
      key: 'postpartum',
      trSlug: 'dogum-sonrasi',
      enSlug: 'postpartum',
      trTitle: 'Doğum Sonrası Depresyon',
      enKey: 'postpartum',
      seoTr: ['doğum sonrası depresyon', 'lohusa depresyonu', 'postpartum depresyon belirtileri', 'emzirme ve depresyon'],
      seoEn: ['postpartum depression', 'postnatal depression', 'PPD symptoms', 'breastfeeding and depression']
    },
    {
      key: 'pmdd',
      trSlug: 'pmdb',
      enSlug: 'pmdd',
      trTitle: 'Premenstrüel Disforik Bozukluk (PMDB)',
      enKey: 'pmdd',
      seoTr: ['PMDD', 'PMDB', 'PMS', 'adet öncesi depresyon', 'adet öncesi sinirlilik', 'PMS PMDD farkı'],
      seoEn: ['PMDD symptoms', 'PMS vs PMDD', 'premenstrual depression', 'PMDD treatment']
    },
    {
      key: 'dissociative',
      trSlug: 'dissosiyatif',
      enSlug: 'dissociative',
      trTitle: 'Dissosiyatif Bozukluklar',
      enKey: 'dissociative',
      seoTr: ['dissosiyasyon nedir', 'kendime yabancılaşıyorum', 'depersonalizasyon', 'derealizasyon', 'dissosiyatif amnezi'],
      seoEn: ['dissociation symptoms', 'depersonalisation', 'derealisation', 'dissociative disorders']
    },
    {
      key: 'bdd',
      trSlug: 'beden-dismorfik',
      enSlug: 'bdd',
      trTitle: 'Beden Dismorfik Bozukluğu',
      enKey: 'bdd',
      seoTr: ['beden dismorfik bozukluğu', 'beden algısı bozukluğu', 'dismorfofobi', 'görünüş takıntısı'],
      seoEn: ['body dysmorphic disorder', 'BDD symptoms', 'appearance obsession', 'dysmorphophobia']
    },
    {
      key: 'trichotillomania',
      trSlug: 'trikotillomani',
      enSlug: 'trichotillomania',
      trTitle: 'Trikotillomani (Saç Yolma Bozukluğu)',
      enKey: 'trichotillomania',
      seoTr: ['saç yolma hastalığı', 'trikotillomani nedir', 'kaş yolma', 'kirpik yolma'],
      seoEn: ['trichotillomania', 'hair pulling disorder', 'eyebrow pulling', 'habit reversal training']
    },
    {
      key: 'dementia',
      trSlug: 'demans',
      enSlug: 'dementia',
      trTitle: 'Demans',
      enKey: 'dementia',
      seoTr: ['demans nedir', 'Alzheimer belirtileri', 'unutkanlık', 'demans Alzheimer farkı', 'erken demans'],
      seoEn: ['dementia symptoms', 'Alzheimer’s disease', 'dementia vs Alzheimer’s', 'cognitive decline']
    },
    {
      key: 'autism',
      trSlug: 'otizm',
      enSlug: 'autism',
      trTitle: 'Otizm Spektrum Bozukluğu',
      enKey: 'autism',
      seoTr: ['otizm belirtileri', 'otizm nedir', 'yetişkin otizm', 'erken otizm belirtileri', 'otizm DEHB farkı'],
      seoEn: ['autism symptoms', 'adult autism', 'autism in women', 'autism assessment', 'autism spectrum disorder']
    },
    {
      key: 'childhood_adhd',
      trSlug: 'cocuk-dehb',
      enSlug: 'childhood-adhd',
      trTitle: 'Çocuklarda DEHB',
      enKey: 'childhood_adhd',
      seoTr: ['çocuklarda DEHB', 'dikkat eksikliği belirtileri', 'hiperaktivite', 'çocuk DEHB tedavisi'],
      seoEn: ['ADHD in children', 'childhood ADHD symptoms', 'hyperactivity', 'pediatric ADHD']
    },
    {
      key: 'tourette_tic',
      trSlug: 'tourette-tik',
      enSlug: 'tourette-tic',
      trTitle: 'Tourette Sendromu ve Tik Bozuklukları',
      enKey: 'tourette_tic',
      seoTr: ['Tourette sendromu', 'tik bozukluğu', 'çocuklarda tik', 'göz kırpma tiki', 'istemsiz hareketler'],
      seoEn: ['Tourette syndrome', 'motor tics', 'vocal tics', 'tic disorders', 'CBIT']
    },
    {
      key: 'excoriation',
      trSlug: 'deri-yolma',
      enSlug: 'excoriation',
      trTitle: 'Deri Yolma Bozukluğu',
      enKey: 'excoriation',
      seoTr: ['deri yolma hastalığı', 'dermatillomani', 'ekskoriyasyon', 'sürekli cilt yolma'],
      seoEn: ['skin picking disorder', 'dermatillomania', 'excoriation disorder']
    },
    {
      key: 'binge_eating',
      trSlug: 'tikinircasina-yeme',
      enSlug: 'binge-eating',
      trTitle: 'Tıkınırcasına Yeme Bozukluğu',
      enKey: 'binge_eating',
      seoTr: ['tıkınırcasına yeme', 'binge eating', 'yeme atakları', 'yeme kontrolü kaybı'],
      seoEn: ['binge eating disorder', 'BED symptoms', 'loss of control eating', 'binge eating vs bulimia']
    },
    {
      key: 'postpartum_psychosis',
      trSlug: 'postpartum-psikoz',
      enSlug: 'postpartum-psychosis',
      trTitle: 'Postpartum Psikoz',
      enKey: 'postpartum_psychosis',
      seoTr: ['postpartum psikoz', 'lohusa psikozu', 'doğum sonrası psikoz', 'postpartum depresyon psikoz farkı'],
      seoEn: ['postpartum psychosis', 'postnatal psychosis', 'postpartum mania', 'psychiatric emergency']
    }
  ];

  for (const draft of draftPatientGuidesMeta) {
    const enGuide = ENGLISH_DISORDER_GUIDES[draft.enKey];
    entityKeywords.push(
      buildRecord(
        {
          id: `patient-draft-tr-${draft.trSlug}`,
          category: 'PATIENT_FAMILY_EDUCATION',
          language: 'tr',
          audience: 'public',
          searchIntent: 'patient_education',
          indexingStatus: 'noindex_reference',
          canonicalUrl: `${primaryDomain}/bireysel/hastalik/${draft.trSlug}`,
          primaryKeyword: draft.seoTr[0] || draft.trTitle,
          secondaryKeywords: draft.seoTr,
          synonyms: [draft.trTitle, enGuide?.name, ...draft.seoEn.slice(0, 2)],
          relatedEntities: [draft.key]
        },
        stats
      ),
      buildRecord(
        {
          id: `patient-draft-en-${draft.enSlug}`,
          category: 'PATIENT_FAMILY_EDUCATION',
          language: 'en',
          audience: 'public',
          searchIntent: 'patient_education',
          indexingStatus: 'noindex_reference',
          canonicalUrl: `${primaryDomain}/en/everyone/condition/${draft.enSlug}`,
          primaryKeyword: draft.seoEn[0] || enGuide?.name || draft.enSlug,
          secondaryKeywords: draft.seoEn,
          synonyms: [draft.trTitle, ...draft.seoTr.slice(0, 2)],
          naturalLanguageQuestions: (enGuide?.faqs || []).map(f => f.q),
          relatedEntities: [draft.key]
        },
        stats
      )
    );
    searchIndexTr.push({
      id: `cond-${draft.trSlug}`,
      cat: 'disorders',
      catLabel: 'Hasta Rehberi · Taslak',
      title: draft.trTitle,
      sub: enGuide?.warmIntro?.slice(0, 95) || 'Editöryal taslak hasta ve aile rehberi',
      badge: 'Taslak',
      portal: 'patient',
      targetId: draft.trSlug,
      terms: buildCompactTerms([draft.trTitle, ...draft.seoTr, enGuide?.name])
    });
    searchIndexEn.push({
      id: `cond-${draft.enSlug}`,
      cat: 'disorders',
      catLabel: 'Patient Guide · Draft',
      title: enGuide?.name || draft.enSlug,
      sub: (enGuide?.warmIntro || '').slice(0, 95),
      badge: 'Draft',
      portal: 'patient',
      targetId: draft.enSlug,
      terms: buildCompactTerms([enGuide?.name, ...draft.seoEn, draft.trTitle])
    });
    if (DRAFT_PATIENT_CONDITION_KEYS.has(draft.key)) {
      contentGaps.push({
        id: draft.key,
        category: 'PATIENT_FAMILY_EDUCATION',
        gapType: 'draft_condition_guide',
        status: 'excluded_noindex',
        note: `Patient condition guide "${draft.key}" is populated as an editorial draft (noindex, follow) pending clinical review sign-off.`
      });
    }
  }

  // Facts (50), Myths (12), Medication FAQs
  entityKeywords.push(
    buildRecord(
      {
        id: 'patient-facts-myths-tr',
        category: 'PATIENT_FAMILY_EDUCATION',
        language: 'tr',
        audience: 'public',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/bireysel/yaklasimlar-ve-bilgiler`,
        primaryKeyword: 'psikiyatride doğru bilinen yanlışlar ve 50 bilimsel gerçek',
        secondaryKeywords: PSYCHIATRIC_FACTS_50.slice(0, 20).map(f => f.title),
        relatedEntities: ['WHO', 'TPD', 'APA']
      },
      stats
    ),
    buildRecord(
      {
        id: 'patient-facts-myths-en',
        category: 'PATIENT_FAMILY_EDUCATION',
        language: 'en',
        audience: 'public',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/everyone/facts-myths`,
        primaryKeyword: 'psychiatry myths vs scientific facts (50 WHO, APA & TPD findings)',
        secondaryKeywords: [
          ...PSYCHIATRIC_FACTS_50_EN.slice(0, 15).map(f => f.title),
          ...ENGLISH_MYTHS_DATA.map(m => m.myth.slice(0, 70))
        ],
        relatedEntities: ['WHO', 'APA', 'Mental Health Literacy']
      },
      stats
    ),
    buildRecord(
      {
        id: 'patient-meds-faq-tr',
        category: 'PATIENT_FAMILY_EDUCATION',
        language: 'tr',
        audience: 'public',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/bireysel/ilaclar-sss`,
        primaryKeyword: 'psikiyatri ilaçları hakkında sıkça sorulan sorular',
        secondaryKeywords: [
          'antidepresanlar bağımlılık yapar mı',
          'psikiyatri ilaçları ne zaman etki eder',
          'antidepresan bırakma ve azaltma',
          'psikiyatrik ilaçlarda kilo ve yan etkiler'
        ],
        relatedEntities: ['SSRI', 'Psikofarmakoloji']
      },
      stats
    ),
    buildRecord(
      {
        id: 'patient-meds-faq-en',
        category: 'PATIENT_FAMILY_EDUCATION',
        language: 'en',
        audience: 'public',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/everyone/medications-faq`,
        primaryKeyword: 'psychiatric medication frequently asked questions',
        secondaryKeywords: ENGLISH_MEDICATION_FAQS.map(f => f.q),
        naturalLanguageQuestions: ENGLISH_MEDICATION_FAQS.map(f => f.q),
        relatedEntities: ['SSRI', 'Psychopharmacology']
      },
      stats
    )
  );

  // =========================================================================
  // 15. ACADEMIC RESOURCES, CLINICAL CASES & RESEARCH HUB
  // =========================================================================
  for (const st of RESEARCH_STUDIES_DATA) {
    entityKeywords.push(
      buildRecord(
        {
          id: `research-tr-${st.id}`,
          category: 'ACADEMIC_RESOURCE',
          language: 'tr',
          audience: 'academic',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/arastirmalar`,
          primaryKeyword: st.title.tr,
          secondaryKeywords: [st.journalOrAuthority, st.citation, ...st.tags, st.pmid ? `PMID ${st.pmid}` : undefined, st.doi],
          synonyms: [st.title.en],
          relatedEntities: st.tags
        },
        stats
      ),
      buildRecord(
        {
          id: `research-en-${st.id}`,
          category: 'ACADEMIC_RESOURCE',
          language: 'en',
          audience: 'academic',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/research`,
          primaryKeyword: st.title.en,
          secondaryKeywords: [st.journalOrAuthority, st.citation, ...st.tags, st.pmid ? `PMID ${st.pmid}` : undefined, st.doi],
          synonyms: [st.title.tr],
          relatedEntities: st.tags
        },
        stats
      )
    );
  }

  for (const rm of RESEARCH_METHODOLOGY_DATA) {
    entityKeywords.push(
      buildRecord(
        {
          id: `ebm-tr-${rm.id}`,
          category: 'ACADEMIC_RESOURCE',
          language: 'tr',
          audience: 'academic',
          searchIntent: 'medical_student_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/arastirmalar`,
          primaryKeyword: `${rm.titleTr} kanıta dayalı tıp`,
          secondaryKeywords: [rm.titleTr, ...rm.references],
          synonyms: [rm.titleEn],
          relatedEntities: rm.references
        },
        stats
      ),
      buildRecord(
        {
          id: `ebm-en-${rm.id}`,
          category: 'ACADEMIC_RESOURCE',
          language: 'en',
          audience: 'academic',
          searchIntent: 'medical_student_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/research`,
          primaryKeyword: `${rm.titleEn} evidence-based medicine`,
          secondaryKeywords: [rm.titleEn, ...rm.references],
          synonyms: [rm.titleTr],
          relatedEntities: rm.references
        },
        stats
      )
    );
  }

  ACADEMIC_REFERENCES_DATA.forEach((ref, idx) => {
    const enRef = ACADEMIC_REFERENCES_DATA_EN[idx];
    entityKeywords.push(
      buildRecord(
        {
          id: `ref-tr-${ref.id}`,
          category: 'ACADEMIC_RESOURCE',
          language: 'tr',
          audience: 'academic',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/kaynaklar`,
          primaryKeyword: ref.title,
          secondaryKeywords: [ref.authors, ref.journalOrPublisher, String(ref.year), ref.category],
          relatedEntities: [ref.category]
        },
        stats
      ),
      buildRecord(
        {
          id: `ref-en-${ref.id}`,
          category: 'ACADEMIC_RESOURCE',
          language: 'en',
          audience: 'academic',
          searchIntent: 'academic_research',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/resources`,
          primaryKeyword: enRef?.title || ref.title,
          secondaryKeywords: [enRef?.authors || ref.authors, enRef?.journalOrPublisher || ref.journalOrPublisher, String(ref.year), enRef?.category || ref.category],
          relatedEntities: [enRef?.category || ref.category]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `ref-${ref.id}`,
      cat: 'research',
      catLabel: 'Akademik Kaynak',
      title: ref.title,
      sub: `${ref.authors} (${ref.year}) · ${ref.journalOrPublisher}`,
      badge: String(ref.year),
      portal: 'resources',
      terms: buildCompactTerms([ref.title, ref.authors, ref.journalOrPublisher, ref.category, ref.summary])
    });
    searchIndexEn.push({
      id: `ref-${ref.id}`,
      cat: 'research',
      catLabel: 'Academic Reference',
      title: enRef?.title || ref.title,
      sub: `${enRef?.authors || ref.authors} (${ref.year}) · ${enRef?.journalOrPublisher || ref.journalOrPublisher}`,
      badge: String(ref.year),
      portal: 'resources',
      terms: buildCompactTerms([enRef?.title || ref.title, enRef?.authors || ref.authors, enRef?.journalOrPublisher || ref.journalOrPublisher, enRef?.category])
    });
  });

  CLINICAL_CASES_EN.forEach(cc => {
    entityKeywords.push(
      buildRecord(
        {
          id: `case-en-${cc.id}`,
          category: 'ACADEMIC_RESOURCE',
          language: 'en',
          audience: 'student_resident',
          searchIntent: 'medical_student_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/assessment`,
          primaryKeyword: `Clinical Case Vignette: ${cc.title}`,
          secondaryKeywords: [cc.title, cc.patientProfile, cc.guidelineReference, cc.clinicalTakeaway.slice(0, 90)],
          relatedEntities: ['Clinical Reasoning', 'MSE']
        },
        stats
      )
    );
  });

  entityKeywords.push(
    buildRecord(
      {
        id: 'hub-explore-tr',
        category: 'ACADEMIC_RESOURCE',
        language: 'tr',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/kesfet`,
        primaryKeyword: 'TRPsikiyatri keşfet modüller ve klinik araçlar',
        secondaryKeywords: [
          'psikiyatri araçları ve ölçekler dizini',
          'psikofarmakoloji ilaç etkileşimleri ve hesaplayıcılar',
          'TRPsych Labs 3D laboratuvar ve akademik kaynaklar'
        ],
        relatedEntities: ['DSM-5-TR', 'ICD-11', 'TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-explore-en',
        category: 'ACADEMIC_RESOURCE',
        language: 'en',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/explore`,
        primaryKeyword: 'TRPsikiyatri explore clinical tools and modules',
        secondaryKeywords: [
          'psychiatry calculators scales and drug interactions directory',
          'psychopharmacology monographs and disorder guides',
          'TRPsych Labs 3D neurobiology hub'
        ],
        relatedEntities: ['DSM-5-TR', 'ICD-11', 'TRPsych Labs']
      },
      stats
    ),
    // Ensure 100% route-registry parity across all published hub & authority routes
    buildRecord(
      {
        id: 'authority-about-tr',
        category: 'ACADEMIC_RESOURCE',
        language: 'tr',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/hakkinda`,
        primaryKeyword: 'TRPsikiyatri ve TRPsych Labs hakkında',
        secondaryKeywords: ['Dr. Mehmet Doğuş Sönmez', 'editöryal ilkeler', 'bilimsel şeffaflık'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'authority-about-en',
        category: 'ACADEMIC_RESOURCE',
        language: 'en',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/about`,
        primaryKeyword: 'about TRPsikiyatri and TRPsych Labs',
        secondaryKeywords: ['Dr. Mehmet Dogus Sonmez', 'editorial standards', 'scientific transparency'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'authority-contact-tr',
        category: 'ACADEMIC_RESOURCE',
        language: 'tr',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/iletisim`,
        primaryKeyword: 'TRPsikiyatri iletişim ve editöryal geri bildirim',
        secondaryKeywords: ['TRPsych Labs iletişim', 'bilimsel düzeltme bildirimi'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'authority-contact-en',
        category: 'ACADEMIC_RESOURCE',
        language: 'en',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/contact`,
        primaryKeyword: 'contact TRPsikiyatri and TRPsych Labs',
        secondaryKeywords: ['editorial feedback', 'scientific corrections'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'authority-terms-tr',
        category: 'ACADEMIC_RESOURCE',
        language: 'tr',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/kullanim-kosullari`,
        primaryKeyword: 'TRPsikiyatri kullanım koşulları ve gizlilik',
        secondaryKeywords: ['tıbbi sorumluluk reddi', 'gizlilik politikası'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'authority-terms-en',
        category: 'ACADEMIC_RESOURCE',
        language: 'en',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/terms`,
        primaryKeyword: 'TRPsikiyatri terms of use and privacy policy',
        secondaryKeywords: ['medical disclaimer', 'zero tracking privacy'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-patient-en',
        category: 'PATIENT_FAMILY_EDUCATION',
        language: 'en',
        audience: 'public',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/everyone`,
        primaryKeyword: 'psychiatry for everyone mental health guides',
        secondaryKeywords: ['patient and family mental health education', 'psychiatric condition guides'],
        relatedEntities: ['Mental Health']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-conditions-tr',
        category: 'PATIENT_FAMILY_EDUCATION',
        language: 'tr',
        audience: 'public',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/bireysel/hastaliklar`,
        primaryKeyword: 'ruhsal hastalıklar ve psikiyatrik durumlar rehberi',
        secondaryKeywords: ['depresyon kaygı bipolar okb dehb rehberleri', 'hasta bilgilendirme dizini'],
        relatedEntities: ['Herkes İçin Psikiyatri']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-conditions-en',
        category: 'PATIENT_FAMILY_EDUCATION',
        language: 'en',
        audience: 'public',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/everyone/conditions`,
        primaryKeyword: 'common mental health conditions directory',
        secondaryKeywords: ['patient mental health guides', 'depression anxiety bipolar ocd adhd guides'],
        relatedEntities: ['Psychiatry for Everyone']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-az-en',
        category: 'PSYCHIATRY_AZ',
        language: 'en',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/everyone/symptoms`,
        primaryKeyword: 'psychiatry A-Z symptoms and terminology encyclopedia',
        secondaryKeywords: ['psychiatric symptom glossary', 'mental health terminology'],
        relatedEntities: ['Psychiatry A-Z']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-scales-en',
        category: 'CLINICAL_SCALE_CALCULATOR',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'clinical_tool_usage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/scales`,
        primaryKeyword: 'validated psychiatric clinical rating scales',
        secondaryKeywords: ['PHQ-9 GAD-7 EPDS ASRS CGI FTND ASEX scoring tools'],
        relatedEntities: ['Clinical Scales']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-disorders-tr',
        category: 'CLINICAL_DISORDER',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/tanilar`,
        primaryKeyword: 'psikiyatrik tanılar DSM-5-TR ve ICD-11 rehberi',
        secondaryKeywords: [`${DISORDERS_DATA.length} psikiyatrik bozukluk tanı ve ayırıcı tanı`],
        relatedEntities: ['DSM-5-TR', 'ICD-11']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-disorders-en',
        category: 'CLINICAL_DISORDER',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/disorders`,
        primaryKeyword: 'psychiatric disorders DSM-5-TR and ICD-11 directory',
        secondaryKeywords: [`${DISORDERS_DATA.length} psychiatric disorder criteria and differential diagnosis`],
        relatedEntities: ['DSM-5-TR', 'ICD-11']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-emergency-tr',
        category: 'EMERGENCY_PSYCHIATRY',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'emergency_triage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/acil`,
        primaryKeyword: 'acil psikiyatri protokolleri ve kriz yönetimi',
        secondaryKeywords: ['akut ajitasyon katatoni deliryum NMS serotonin sendromu'],
        relatedEntities: ['Acil Psikiyatri']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-emergency-en',
        category: 'EMERGENCY_PSYCHIATRY',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'emergency_triage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/emergency`,
        primaryKeyword: 'emergency psychiatry clinical protocols',
        secondaryKeywords: ['acute agitation catatonia delirium NMS serotonin syndrome management'],
        relatedEntities: ['Emergency Psychiatry']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-special-areas-en',
        category: 'SPECIAL_POPULATION',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/special-areas`,
        primaryKeyword: 'special populations and consultation-liaison psychiatry',
        secondaryKeywords: ['perinatal geriatric addiction sleep neuropsychiatry forensic psychiatry'],
        relatedEntities: ['CLP', 'Perinatal Psychiatry']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-experimental-en',
        category: 'EXPERIMENTAL_3D_LAB',
        language: 'en',
        audience: 'both',
        searchIntent: 'medical_student_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/experimental`,
        primaryKeyword: 'experimental 3D neuroscience and pharmacology labs',
        secondaryKeywords: ['3D synaptic receptor pharmacokinetic drug interaction simulations'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    )
  );

  // Check if any disorder/medication lacks EN coverage (completeness audit)
  for (const d of DISORDERS_DATA) {
    const en = getLocalizedDisorder(d, 'en');
    if (!en.name || en.name === d.name) {
      if (!ENGLISH_DISORDER_NAMES[d.id]) {
        contentGaps.push({
          id: d.id,
          category: 'CLINICAL_DISORDER',
          gapType: 'missing_english_equivalent',
          status: 'needs_localization',
          note: `Disorder "${d.id}" fell back to Turkish name in English localization.`
        });
      }
    }
  }

  // Compute aggregated metrics per category & language
  const coverageByCategory = ALL_CATEGORIES.map(cat => ({
    category: cat,
    entitiesTr: stats.entityCountsByCategory[cat].tr,
    entitiesEn: stats.entityCountsByCategory[cat].en,
    uniqueQueries: stats.categoryUniqueQueries[cat].size
  }));

  const summary = {
    categoriesCovered: coverageByCategory.filter(c => c.entitiesTr + c.entitiesEn > 0).length,
    totalCategoriesTarget: 15,
    coreStrategicClusters: CORE_SEO_KEYWORD_CLUSTERS.length,
    conversationalQueryGroups: CONVERSATIONAL_QUERY_MAPPINGS.length,
    entityKeywordEntries: entityKeywords.length,
    internalSearchSynonymKeys: Object.keys(INTERNAL_SEARCH_SYNONYM_MAP).length,
    totalCandidatesGenerated: stats.totalCandidates,
    uniqueMappedQueries: stats.globalUniqueQueries.size,
    duplicatesRemoved: stats.duplicatesRemoved,
    coverageByLanguage: {
      tr: stats.languageUniqueQueries.tr.size,
      enUsAndCanonical: stats.languageUniqueQueries.en.size,
      enGbVariants: stats.languageUniqueQueries.enGb.size
    },
    coverageByCategory,
    contentGapsCount: contentGaps.length,
    supplementalSearchIndexEntriesTr: searchIndexTr.length,
    supplementalSearchIndexEntriesEn: searchIndexEn.length
  };

  const registryPayload = {
    generatedAt,
    engineVersion: '2.0-universal-semantic',
    brand: {
      primaryName: 'TRPsikiyatri',
      canonicalDomain: primaryDomain,
      developmentIdentity: 'TRPsych Labs',
      editor: 'Dr. Mehmet Doğuş Sönmez',
      legitimateAlternateNames: ['TR Psikiyatri', 'psikiyatri.io', 'trpsikiyatri.com', 'TRPsych Labs'],
      note: 'Zero search volumes, keyword difficulties, unverified brand aliases, or ranking estimates are fabricated in this registry.'
    },
    summary,
    coreStrategicClusters: CORE_SEO_KEYWORD_CLUSTERS.map(c => ({
      ...c,
      canonicalUrl: `${primaryDomain}${c.canonicalPath === '/' ? '/' : c.canonicalPath}`
    })),
    conversationalQueryMappings: CONVERSATIONAL_QUERY_MAPPINGS,
    internalSearchOnlySynonymMap: {
      internalSearchOnly: true,
      note: 'Used exclusively inside QuickSearchModal for typo, UK/US spelling, and shorthand tolerance; misspellings are never shown in public copy.',
      map: INTERNAL_SEARCH_SYNONYM_MAP
    },
    contentGaps,
    entityKeywords
  };

  return {
    registryPayload,
    searchIndexTr,
    searchIndexEn,
    summary
  };
}
