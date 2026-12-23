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
  SEXUAL_HEALTH_MODULES,
  SEXUAL_HEALTH_TOPICS,
  SEXUAL_HEALTH_TEXTBOOKS,
  SEXUAL_HEALTH_GUIDELINES
} from '../src/data/sexualHealthData';
import {
  MERAK_ARCHIVE_TOTAL_PAGES,
  MERAK_CATEGORIES_MAP,
  MERAK_ENTRIES,
  MERAK_SOURCES,
  getMerakArchiveTargetId
} from '../src/data/merakData';
import {
  PHENOMENA_CATEGORIES,
  PHENOMENA_CATEGORIES_MAP,
  PHENOMENA_STANDALONE_TERMS
} from '../src/data/phenomenaData';
import { RARE25_STANDALONE_CONCEPTS } from '../src/data/psychopediaAddendumData';
import {
  NEUROPSYCHIATRY_CATEGORIES,
  NEUROPSYCHIATRY_CATEGORY_MAP,
  NEUROPSYCHIATRY_TOPICS
} from '../src/data/neuropsychiatry';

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
  ENGLISH_AZ_CATEGORIES,
  ENGLISH_SPECIAL_AREA_CATEGORIES,
  ENGLISH_DEFENSE_DESCRIPTIONS,
  ENGLISH_INTERACTION_SUMMARIES,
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
  PATIENT_GUIDE_REGISTRY,
  type PatientGuideRegistryItem
} from '../src/data/publicationRegistry';
import {
  PSYCHODYNAMIC_TITLES,
  resolveRouteFromPath,
  isNoIndexRoute
} from '../src/utils/seoConfig';
import { MEDCALC_META_ITEMS } from '../src/data/medCalcMeta';
import { LAB_ATLAS_META_ITEMS } from '../src/data/labAtlasMeta';
import { MEDPSYCH_META_ITEMS } from '../src/data/medPsychNexusMeta';
import {
  ADVERSE_EFFECT_CATEGORY_LABELS,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES
} from '../src/data/psychiatricAdverseEffectsData';
import {
  normalizeSearchText,
  generateEnRegionalVariants,
  computeQueryIntentKey
} from '../src/utils/searchNormalization';
import { loadLocalGscAnalysis } from './gscImportHelper';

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
  crossLanguageEquivalents?: string[];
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
  portal:
    | 'patient'
    | 'professional'
    | 'psychodynamic'
    | 'experimental'
    | 'research'
    | 'resources'
    | 'child_psychiatry'
    | 'sexual_health'
    | 'medcalc_hub'
    | 'lab_atlas'
    | 'medpsych_nexus'
    | 'adverse_effects'
    | 'medications_hub'
    | 'prescribing_assistant'
    | 'evidence_hub'
    | 'evidence_constellation'
    | 'merak'
    | 'psychopedia'
    | 'phenomena'
    | 'neuropsychiatry';
  section?: string;
  targetId?: string;
  queryTab?: string;
  terms: string;
  approved?: boolean;
  reviewStatus?: string;
}

export interface ContentGapItem {
  id: string;
  category: SemanticCategory;
  gapType: 'draft_condition_guide' | 'disabled_licensed_scale' | 'unreviewed_az_draft' | 'missing_english_equivalent';
  status:
    | 'editorial_review_pending'
    | 'published_reference_indexable'
    | 'excluded_noindex'
    | 'in_app_draft'
    | 'needs_localization';
  note: string;
}

interface DedupeStats {
  totalCandidates: number;
  duplicatesRemoved: number;
  rejectedLowQualityCandidates: number;
  movedCrossLanguageToEquivalents: number;
  collapsedParenFixes: number;
  boilerplateFilteredCount: number;
  rejectedSamples: Array<{ id: string; reason: string; value: string }>;
  globalUniqueQueries: Set<string>;
  distinctIntentKeys: Set<string>;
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
    rejectedLowQualityCandidates: 0,
    movedCrossLanguageToEquivalents: 0,
    collapsedParenFixes: 0,
    boilerplateFilteredCount: 0,
    rejectedSamples: [],
    globalUniqueQueries: new Set<string>(),
    distinctIntentKeys: new Set<string>(),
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
  return (raw || '')
    .replace(/\s*\([^)]*DİKKAT:[^)]*\)/gi, '')
    .replace(/\s*\([^)]*Evidence\s*&\s*Consensus\s*Note:[^)]*\)/gi, '')
    .replace(/([a-zçğıöşüA-ZÇĞİÖŞÜ]{3,})\(([A-ZÇĞİÖŞÜa-zçğıöşü]{2,})/g, '$1 ($2')
    .replace(/\s+/g, ' ')
    .trim();
}

const BOILERPLATE_KEYWORD_PATTERNS: RegExp[] = [
  /^Severity specifiers\b/i,
  /^Document relevant clinical specifiers\b/i,
  /^Mood, anxiety, trauma-related, and psychotic spectrum comorbidities\b/i,
  /^Substance\/medication-induced syndromes and medical\/neurological mimics\b/i,
  /^(?:psychodynamic_core|cbt_behavioral|developmental_attachment|cognitive_neuro|trauma_dissociation|phenomenology_existential|attachment_regulation)$/i,
  /^(?:Temel Kitap|Kılavuz|Fenomen|Phenomenon|Klinik belirti|Clinical sign \/ symptom|Symptom in Psychiatry|Psychopathologic Phenomenon in Psychiatry|Syndrome \/ Clinical Picture in Psychiatry)$/i,
  /^https?:\/\//i,
  /^www\./i
];

function isTurkishSpecificText(text: string): boolean {
  if (/[çğıöşüÇĞİÖŞÜ]/.test(text)) return true;
  return /\b(?:nedir|belirtileri|bozukluğu|psikiyatri|psikiyatrisi|tedavisi|ölçeği|hesaplama|ayırıcı tanı|nasıl|nedeni|ilaçlar|yaklaşımlar|klinik rehberi|hasta rehberi)\b/i.test(
    text
  );
}

const EN_PLURAL_HEAD_WORD_RE =
  /^(?:disorders|syndromes|hallucinations|delusions|obsessions|compulsions|symptoms|signs|changes|effects|phenomena|criteria|features|mechanisms|states|episodes|behaviors|behaviours)$/i;

function enCopulaForSubject(term: string): 'is' | 'are' {
  const clean = (term || '').trim();
  const base = clean.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  if (/\s&\s|\band\b/i.test(base)) return 'are';
  const prepHead = base.split(/\s+\b(?:in|of|with|during|for|from|after|following)\b\s+/i)[0]?.trim() || base;
  const headLastWord = prepHead.split(/\s+/).pop() || '';
  const tailLastWord = base.split(/\s+/).pop() || '';
  if (EN_PLURAL_HEAD_WORD_RE.test(headLastWord) || EN_PLURAL_HEAD_WORD_RE.test(tailLastWord)) {
    return 'are';
  }
  return 'is';
}

function sanitizeKeywordCandidate(
  raw: string,
  role: 'primary' | 'secondary' | 'synonym' | 'question' | 'regional',
  entityId: string,
  stats: DedupeStats
): string | null {
  let cleaned = cleanPhrase(raw);
  if (!cleaned || cleaned.length < 2) return null;

  // Collapse duplicated acronym/parenthetical nests like "X (rTMS) (rTMS (X))"
  const doubleParenMatch = cleaned.match(/^(.*?\(([A-Za-z0-9-]{2,12})\))\s*\(\2\s*\([^)]*\)\)(.*)$/);
  if (doubleParenMatch) {
    cleaned = `${doubleParenMatch[1]}${doubleParenMatch[3]}`.replace(/\s+/g, ' ').trim();
    stats.collapsedParenFixes += 1;
  }

  for (const pat of BOILERPLATE_KEYWORD_PATTERNS) {
    if (pat.test(cleaned)) {
      stats.boilerplateFilteredCount += 1;
      stats.rejectedLowQualityCandidates += 1;
      if (stats.rejectedSamples.length < 40) {
        stats.rejectedSamples.push({ id: entityId, reason: 'boilerplate_or_internal_key', value: cleaned.slice(0, 120) });
      }
      return null;
    }
  }

  // Reject raw full bibliographic citations / prose paragraphs
  if (/\b(?:Lancet|JAMA Psychiatry|Am J Psychiatry|N Engl J Med|Cochrane Database)\.\s*\d{4};/i.test(cleaned)) {
    stats.rejectedLowQualityCandidates += 1;
    if (stats.rejectedSamples.length < 40) {
      stats.rejectedSamples.push({ id: entityId, reason: 'full_bibliographic_citation', value: cleaned.slice(0, 120) });
    }
    return null;
  }

  const maxLen = role === 'primary' ? 220 : 280;
  if (cleaned.length > maxLen) {
    const clause = cleaned.split(/\s*(?:;|—|–)\s*/)[0]?.trim() || '';
    if (clause.length >= 6 && clause.length <= maxLen && !/[.…]$/.test(clause)) {
      cleaned = clause;
    } else {
      stats.rejectedLowQualityCandidates += 1;
      if (stats.rejectedSamples.length < 40) {
        stats.rejectedSamples.push({ id: entityId, reason: `exceeds_${maxLen}_chars`, value: cleaned.slice(0, 120) });
      }
      return null;
    }
  }

  // Reject trailing unfinished periods on non-question keyword fragments if multi-word sentence
  if (role !== 'question' && cleaned.endsWith('.') && cleaned.split(/\s+/).length >= 8) {
    cleaned = cleaned.replace(/\.+$/, '').trim();
  }

  return cleaned;
}

function splitDifferentialCandidates(rawCondition: string, suffix: string): string[] {
  if (!rawCondition) return [];
  const trimmed = cleanPhrase(rawCondition);
  for (const pat of BOILERPLATE_KEYWORD_PATTERNS) {
    if (pat.test(trimmed)) return [];
  }
  const results = new Set<string>();
  if (trimmed.length <= 240) {
    results.add(`${trimmed} ${suffix}`);
  }
  if (trimmed.includes(',')) {
    const normalized = trimmed
      .replace(/,\s*(?:and|or|ve|veya)\s+/gi, ', ')
      .replace(/\s+(?:and|or|ve|veya)\s+/gi, ', ');
    for (const rawPart of normalized.split(',')) {
      const part = cleanPhrase(rawPart).replace(/^(?:and|or|ve|veya)\s+/i, '').trim();
      if (part.length >= 3 && part.length <= 200) {
        results.add(`${part} ${suffix}`);
      }
    }
  }
  return Array.from(results);
}

function addCandidateList(
  rawList: Array<string | undefined | null>,
  lang: 'tr' | 'en',
  category: SemanticCategory,
  stats: DedupeStats,
  seenLocal: Set<string>,
  role: 'primary' | 'secondary' | 'synonym' | 'question' | 'regional' = 'secondary',
  entityId = 'unknown'
): string[] {
  const accepted: string[] = [];
  for (const raw of rawList) {
    const cleaned = sanitizeKeywordCandidate(raw || '', role, entityId, stats);
    if (!cleaned) continue;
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
    const intentKey = computeQueryIntentKey(cleaned) || normKey;
    stats.distinctIntentKeys.add(`${lang}:${intentKey}`);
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
    crossLanguageEquivalents?: Array<string | undefined | null>;
    naturalLanguageQuestions?: Array<string | undefined | null>;
    relatedEntities?: Array<string | undefined | null>;
    extraRegionalVariants?: string[];
  },
  stats: DedupeStats
): SemanticEntityKeywordRecord {
  const seenLocal = new Set<string>();
  const primaryList = addCandidateList([params.primaryKeyword], params.language, params.category, stats, seenLocal, 'primary', params.id);
  const primary = primaryList[0] || cleanPhrase(params.primaryKeyword);

  // Separate any Turkish-script / Turkish-phrase leakage from EN secondaryKeywords/synonyms
  const crossLangRaw: Array<string | undefined | null> = [...(params.crossLanguageEquivalents || [])];
  const filteredSecondaryRaw: Array<string | undefined | null> = [];
  for (const item of params.secondaryKeywords) {
    if (!item) continue;
    if (params.language === 'en' && isTurkishSpecificText(item)) {
      crossLangRaw.push(item);
      stats.movedCrossLanguageToEquivalents += 1;
    } else {
      filteredSecondaryRaw.push(item);
    }
  }
  const filteredSynonymsRaw: Array<string | undefined | null> = [];
  for (const item of params.synonyms || []) {
    if (!item) continue;
    if (params.language === 'en' && isTurkishSpecificText(item)) {
      crossLangRaw.push(item);
      stats.movedCrossLanguageToEquivalents += 1;
    } else {
      filteredSynonymsRaw.push(item);
    }
  }

  const secondary = addCandidateList(filteredSecondaryRaw, params.language, params.category, stats, seenLocal, 'secondary', params.id);
  const synonyms = addCandidateList(filteredSynonymsRaw, params.language, params.category, stats, seenLocal, 'synonym', params.id);
  const questions = params.naturalLanguageQuestions
    ? addCandidateList(params.naturalLanguageQuestions, params.language, params.category, stats, seenLocal, 'question', params.id)
    : undefined;

  const crossLangSet = new Set<string>();
  const crossLanguageEquivalents: string[] = [];
  for (const eq of crossLangRaw) {
    const c = cleanPhrase(eq || '');
    if (!c || c.length < 2 || c.length > 280) continue;
    const norm = normalizeSearchText(c);
    if (!norm || crossLangSet.has(norm) || seenLocal.has(norm)) continue;
    crossLangSet.add(norm);
    crossLanguageEquivalents.push(c);
  }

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
    seenLocal,
    'regional',
    params.id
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
    ...(crossLanguageEquivalents.length > 0 ? { crossLanguageEquivalents } : {}),
    regionalVariants,
    ...(questions && questions.length > 0 ? { naturalLanguageQuestions: questions } : {}),
    relatedEntities: Array.from(new Set((params.relatedEntities || []).filter((x): x is string => Boolean(x && x.trim()))))
  };
}

function buildCompactTerms(parts: Array<string | undefined | null>, maxLen = 4096): string {
  const tokenSet = new Set<string>();
  for (const p of parts) {
    if (!p) continue;
    const norm = normalizeSearchText(p);
    if (!norm) continue;
    tokenSet.add(norm);
  }
  const items = Array.from(tokenSet);
  const out: string[] = [];
  let len = 0;
  for (const item of items) {
    const nextLen = len === 0 ? item.length : len + 3 + item.length;
    if (nextLen > maxLen) break;
    out.push(item);
    len = nextLen;
  }
  return out.join(' | ');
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
    const baseTr = d.name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    const baseEn = enName.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();

    const diffTr = (d.differentialDiagnosis || [])
      .flatMap(x => splitDifferentialCandidates(x.condition, 'ayırıcı tanı'));
    const rawDiffEn = enLoc.differentialDiagnosis || d.differentialDiagnosis || [];
    const registryDiffEn =
      rawDiffEn.length === 1 && rawDiffEn[0]?.condition === 'Condition-specific differential and evaluation'
        ? [
            { condition: `Related conditions within ${enCat}` },
            { condition: 'Mood, anxiety, trauma-related, and psychotic spectrum comorbidities' },
            { condition: 'Substance/medication-induced syndromes and medical/neurological mimics' }
          ]
        : rawDiffEn;
    const diffEn = registryDiffEn
      .flatMap(x => splitDifferentialCandidates(x.condition, 'differential diagnosis'));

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
          `${d.name} tanı kriterleri`,
          `${d.name} tedavisi`,
          `${d.name} DSM-5-TR`,
          `${baseTr} tanı kriterleri`,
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
        synonyms: [
          d.category,
          `${baseTr} tanı ölçütleri`,
          `${baseTr} klinik rehberi`,
          `${baseTr} tanı ve tedavi`,
          ...(d.subtypesOrSpecifiers || [])
        ],
        crossLanguageEquivalents: [enName, baseEn, enCat],
        naturalLanguageQuestions: [
          `${baseTr} DSM-5-TR tanı kriterleri nelerdir?`,
          `${baseTr} tedavisinde birinci basamak yaklaşım nedir?`
        ],
        relatedEntities: [d.category, d.dsmCode, d.icd11Code]
      },
      stats
    );
    entityKeywords.push(recTr);

    const enDisorderCopula = enCopulaForSubject(baseEn);
    const isSeo81Placeholder =
      rawDiffEn.length === 1 && rawDiffEn[0]?.condition === 'Condition-specific differential and evaluation';
    const registrySubtypesEn = isSeo81Placeholder
      ? [
          'Severity specifiers (mild, moderate, severe) and course/remission qualifiers per DSM-5-TR & ICD-11.',
          'Document relevant clinical specifiers (e.g., insight level, anxious distress, psychotic or catatonic features when applicable).'
        ]
      : enLoc.subtypesOrSpecifiers || [];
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
          `${enName} DSM-5-TR criteria`,
          `${enName} treatment guidelines`,
          `${baseEn} DSM-5-TR criteria`,
          `what ${enDisorderCopula} ${baseEn}`,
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
        synonyms: [
          enCat,
          `${baseEn} clinical guide`,
          `${baseEn} diagnostic criteria`,
          `${baseEn} management guidelines`,
          ...registrySubtypesEn
        ],
        crossLanguageEquivalents: [d.name, baseTr, d.category],
        naturalLanguageQuestions: [
          `What are the DSM-5-TR criteria for ${baseEn}?`,
          `How ${enDisorderCopula} ${baseEn} differentiated and treated?`
        ],
        relatedEntities: [enCat, enLoc.dsmCode, enLoc.icd11Code]
      },
      stats
    );
    entityKeywords.push(recEn);

    searchIndexTr.push({
      id: `disorder-${d.id}`,
      cat: 'disorders',
      catLabel: 'Tanı Ölçütü',
      title: d.name,
      sub: `${d.category} · DSM: ${d.dsmCode}${d.icd11Code ? ` · ICD-11: ${d.icd11Code}` : ''}`,
      badge: d.dsmCode,
      portal: 'professional',
      section: 'disorders',
      targetId: d.id,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([
        d.name,
        enName,
        d.category,
        d.dsmCode,
        d.icd11Code,
        d.summary,
        ...(d.subtypesOrSpecifiers || []).slice(0, 4)
      ])
    });

    searchIndexEn.push({
      id: `disorder-${d.id}`,
      cat: 'disorders',
      catLabel: 'Diagnosis',
      title: enName,
      sub: `${enCat} · DSM: ${enLoc.dsmCode}${enLoc.icd11Code ? ` · ICD-11: ${enLoc.icd11Code}` : ''}`,
      badge: enLoc.dsmCode,
      portal: 'professional',
      section: 'disorders',
      targetId: d.id,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([
        enName,
        d.name,
        enCat,
        enLoc.dsmCode,
        enLoc.icd11Code,
        enLoc.summary,
        ...(enLoc.subtypesOrSpecifiers || []).slice(0, 4)
      ])
    });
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
          `${m.genericName} dozaj ve yan etkileri`,
          `${m.genericName} CYP450`,
          `${m.genericName} endikasyonları`,
          `${m.genericName} yan etkileri`,
          `${m.genericName} etki mekanizması ve reseptör profili`,
          `${m.genericName} etki başlangıcı`,
          `${m.genericName} ilaç etkileşimleri`,
          `${m.genericName} farmakokinetik ve yarı ömür`,
          `${m.genericName} izlem ve laboratuvar`,
          `${m.genericName} kontrendikasyonlar`,
          `${m.genericName} karşılaştırma`,
          ...m.metabolismEnzymes.map(e => `${m.genericName} ${e}`),
          ...conditionalTr
        ],
        synonyms: [
          `${m.genericName} monografı`,
          `${m.genericName} psikofarmakoloji`,
          ...m.indications,
          ...m.indications.slice(0, 4).map(ind => `${m.genericName} ${ind}`)
        ],
        crossLanguageEquivalents: [enName, enClass],
        naturalLanguageQuestions: [
          `${m.genericName} başlangıç ve hedef dozu nedir?`,
          `${m.genericName} yan etkileri ve izlem gereksinimleri nelerdir?`
        ],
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
          ...cleanEnBrands,
          ...verifiedAliases,
          `${enName} dosing and pharmacology`,
          `${enName} CYP450 interactions`,
          `${enName} side effects`,
          `${enName} indications`,
          `${enName} adverse effects side effects`,
          `${enName} mechanism of action`,
          `${enName} onset of action`,
          `${enName} drug interactions CYP450`,
          `${enName} pharmacokinetics half-life`,
          `${enName} monitoring requirements`,
          `${enName} contraindications warnings`,
          `${enName} comparison`,
          ...enMed.metabolismEnzymes.map(e => `${enName} ${e}`),
          ...conditionalEn
        ],
        synonyms: [
          `${enName} prescribing monograph`,
          `${enName} receptor profile`,
          ...(enMed.indications || []),
          ...(enMed.indications || []).slice(0, 4).map(ind => `${enName} ${ind}`)
        ],
        crossLanguageEquivalents: [m.genericName, m.drugClass],
        naturalLanguageQuestions: [
          `What is the dosing and monitoring schedule for ${enName}?`,
          `What are the key drug interactions and side effects of ${enName}?`
        ],
        relatedEntities: [enClass, ...(enMed.indications || []).slice(0, 3)]
      },
      stats
    );
    entityKeywords.push(recEn);

    const isDraftMed = Boolean(m.isDraft);
    searchIndexTr.push({
      id: `med-${m.id}`,
      cat: 'medications',
      catLabel: 'İlaç Monografı',
      title: `${m.genericName}${m.brandNamesTR.length ? ` (${m.brandNamesTR.slice(0, 2).join(', ')})` : ''}`,
      sub: isDraftMed ? m.drugClass : `${m.drugClass} · Başlangıç: ${m.startingDose} · Hedef: ${m.targetDose}`,
      badge: m.drugClass,
      portal: 'professional',
      section: 'treatments',
      targetId: m.id,
      approved: !isDraftMed,
      reviewStatus: isDraftMed ? 'draft' : 'approved',
      terms: buildCompactTerms([
        m.genericName,
        enName,
        m.drugClass,
        ...m.brandNamesTR,
        ...verifiedAliases,
        ...m.indications.slice(0, 5),
        ...m.metabolismEnzymes.slice(0, 4)
      ])
    });

    searchIndexEn.push({
      id: `med-${m.id}`,
      cat: 'medications',
      catLabel: 'Drug Monograph',
      title: `${enName}${cleanEnBrands.length ? ` (${cleanEnBrands.slice(0, 2).join(', ')})` : ''}`,
      sub: isDraftMed ? enClass : `${enClass} · t1/2: ${enMed.halfLife} · Start: ${enMed.startingDose}`,
      badge: enClass,
      portal: 'professional',
      section: 'treatments',
      targetId: m.id,
      approved: !isDraftMed,
      reviewStatus: isDraftMed ? 'draft' : 'approved',
      terms: buildCompactTerms([
        enName,
        m.genericName,
        enClass,
        ...cleanEnBrands.slice(0, 4),
        ...verifiedAliases,
        ...(enMed.indications || []).slice(0, 5),
        ...enMed.metabolismEnzymes.slice(0, 4)
      ])
    });
  }

  // =========================================================================
  // 3. SYMPTOMS & PSYCHIATRY A–Z (176 Canonical + Expanded Catalog)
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
          ...(sym.associatedConditions?.psychiatric || []),
          ...(sym.associatedConditions?.psychiatric || []).slice(0, 4).map(cond => `${sym.medicalTerm} ve ${cond}`),
          ...(nonPathTr.length > 0 ? [`${sym.medicalTerm} normal ve patolojik olmayan durumlar`] : []),
          sym.category
        ],
        synonyms: [...sym.laySynonyms, `${sym.medicalTerm} anlamı`],
        crossLanguageEquivalents: [sym.englishTerm, locEn.label],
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
          sym.englishTerm !== locEn.label ? `${sym.englishTerm} meaning and clinical overview` : undefined,
          `${sym.englishTerm} definition meaning`,
          `${sym.englishTerm} clinical features`,
          `${sym.englishTerm} possible causes`,
          `${sym.englishTerm} differential diagnosis`,
          `${sym.englishTerm} associated conditions`,
          `${sym.englishTerm} psychiatric evaluation`,
          `${sym.englishTerm} when to seek help`,
          ...(locEn.associatedConditions?.psychiatric || []),
          ...(locEn.associatedConditions?.psychiatric || []).slice(0, 4).map(cond => `${sym.englishTerm} in ${cond}`),
          ...(nonPathEn.length > 0 ? [`${sym.englishTerm} non-pathological variants`] : []),
          ENGLISH_AZ_CATEGORIES[sym.category] || locEn.category
        ],
        synonyms: [...locEn.laySynonyms, `${sym.englishTerm} in psychiatry`],
        crossLanguageEquivalents: [sym.label, sym.medicalTerm, sym.category],
        naturalLanguageQuestions: (locEn.faqs || []).map(f => f.q),
        relatedEntities: sym.relatedSlugs || []
      },
      stats
    );
    entityKeywords.push(recEn);

    searchIndexTr.push({
      id: `az-${sym.slug}`,
      cat: 'concepts',
      catLabel: 'Psikiyatri A–Z',
      title: `${sym.label} (${sym.medicalTerm})`,
      sub: `${sym.category} · ${sym.shortAnswer.slice(0, 80)}`,
      badge: sym.category,
      portal: 'patient',
      targetId: `belirtiler/${sym.slug}`,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([
        sym.label,
        sym.medicalTerm,
        sym.englishTerm,
        sym.category,
        ...sym.laySynonyms,
        ...(sym.associatedConditions?.psychiatric || []).slice(0, 4)
      ])
    });

    const enCategory = ENGLISH_AZ_CATEGORIES[sym.category] || locEn.category;
    searchIndexEn.push({
      id: `az-${sym.slug}`,
      cat: 'concepts',
      catLabel: 'Psychiatry A–Z',
      title: `${locEn.label} (${sym.englishTerm})`,
      sub: `${enCategory} · ${locEn.shortAnswer.slice(0, 80)}`,
      badge: enCategory,
      portal: 'patient',
      targetId: `symptoms/${enSlug}`,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([
        locEn.label,
        sym.englishTerm,
        sym.medicalTerm,
        enCategory,
        sym.category,
        ...locEn.laySynonyms,
        ...(locEn.associatedConditions?.psychiatric || []).slice(0, 4)
      ])
    });
  }

  for (const exp of EXPANDED_AZ_ENTRIES) {
    const isReviewed = exp.editorialReviewStatus === 'physician_reviewed';
    const expIndexingStatus = 'indexable' as const;

    const recTr = buildRecord(
      {
        id: `az-exp-tr-${exp.slug}`,
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: exp.clinicalStatus === 'research_concept' ? 'academic_research' : 'patient_education',
        indexingStatus: expIndexingStatus,
        canonicalUrl: `${primaryDomain}/bireysel/belirtiler/${exp.slug}`,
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
        synonyms: [
          ...exp.laySynonymsTr.filter(s => normalizeSearchText(s) !== 'narkolepsi'),
          `${exp.medicalTermTr} psikiyatri`
        ],
        crossLanguageEquivalents: [exp.englishTerm, exp.labelEn],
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
        indexingStatus: expIndexingStatus,
        canonicalUrl: `${primaryDomain}/en/everyone/symptoms/${exp.enSlug}`,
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
        synonyms: [...exp.laySynonymsEn, `${exp.englishTerm} clinical psychiatry`],
        crossLanguageEquivalents: [exp.medicalTermTr, exp.labelTr],
        naturalLanguageQuestions: [
          `What ${enCopulaForSubject(exp.englishTerm)} ${exp.englishTerm}?`,
          `How ${enCopulaForSubject(exp.englishTerm)} ${exp.englishTerm} evaluated in clinical psychiatry?`
        ],
        relatedEntities: exp.relatedSlugs
      },
      stats
    );
    entityKeywords.push(recEn);

    searchIndexTr.push({
      id: `az-exp-${exp.slug}`,
      cat: 'concepts',
      catLabel: 'Psikiyatri A–Z',
      title: exp.medicalTermTr,
      sub: exp.shortAnswerTr.slice(0, 95),
      portal: 'patient',
      targetId: `belirtiler/${exp.slug}`,
      approved: isReviewed,
      reviewStatus: isReviewed ? 'approved' : 'draft',
      terms: buildCompactTerms([
        exp.medicalTermTr,
        exp.labelTr,
        exp.englishTerm,
        ...exp.laySynonymsTr,
        ...exp.searchQueriesTr
      ])
    });

    searchIndexEn.push({
      id: `az-exp-${exp.enSlug}`,
      cat: 'concepts',
      catLabel: 'Psychiatry A–Z',
      title: exp.englishTerm,
      sub: exp.shortAnswerEn.slice(0, 95),
      portal: 'patient',
      targetId: `symptoms/${exp.enSlug}`,
      approved: isReviewed,
      reviewStatus: isReviewed ? 'approved' : 'draft',
      terms: buildCompactTerms([
        exp.englishTerm,
        exp.labelEn,
        exp.medicalTermTr,
        ...exp.laySynonymsEn,
        ...exp.searchQueriesEn
      ])
    });

    if (!isReviewed) {
      contentGaps.push({
        id: exp.slug,
        category: 'PSYCHIATRY_AZ',
        gapType: 'unreviewed_az_draft',
        status: 'editorial_review_pending',
        note: `Expanded A–Z entry "${exp.medicalTermTr} / ${exp.englishTerm}" has indexable HTTP 200 standalone URLs /bireysel/belirtiler/${exp.slug} & /en/everyone/symptoms/${exp.enSlug} pending full physician editorial sign-off.`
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
          secondaryKeywords: [grp.title, `${grp.title} psikopatoloji terimleri`, 'MSE epikriz şablonu', ...termsTr],
          synonyms: ['Ruhsal Durum Muayenesi', `${grp.title} psikiyatrik muayene`],
          crossLanguageEquivalents: [enGrp?.title, 'Mental Status Examination'],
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
          secondaryKeywords: [enGrp?.title || grp.title, `${enGrp?.title || grp.title} psychopathology terms`, 'MSE documentation template', ...termsEn],
          synonyms: ['Mental Status Exam', 'Mental State Examination', `${enGrp?.title || grp.title} psychiatric exam`],
          crossLanguageEquivalents: [grp.title, 'Ruhsal Durum Muayenesi'],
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
      approved: true,
      reviewStatus: 'approved',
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
      approved: true,
      reviewStatus: 'approved',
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
          indexingStatus: 'indexable',
          canonicalUrl: trUrl,
          primaryKeyword: `${s.code} (${s.name}) puanlama ve kesme değerleri`,
          secondaryKeywords: [
            s.code,
            s.name,
            s.officialName,
            `${s.code} ölçeği`,
            `${s.code} ölçeği puanlama`,
            `${s.code} kesme değeri`,
            `${s.code} hedef durumu: ${s.targetCondition}`,
            `${s.code} geçerlik güvenilirlik`,
            `${s.code} Türkçe uyarlama`,
            `${s.code} lisans ve sınırlılıklar`,
            ...s.interpretation.map(i => `${s.code} ${i.severity}`)
          ],
          synonyms: [s.targetCondition, `${s.code} klinik ölçek`, `${s.code} ${s.targetCondition}`],
          crossLanguageEquivalents: [enTitle, enCode],
          naturalLanguageQuestions: [
            `${s.code} (${s.name}) kesme puanları ve klinik yorumu nedir?`
          ],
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
          indexingStatus: 'indexable',
          canonicalUrl: enUrl,
          primaryKeyword: `${enCode} (${enTitle}) scoring and cutoffs`,
          secondaryKeywords: [
            enCode,
            enTitle,
            s.officialName,
            `${enCode} psychiatric rating scale`,
            `${enCode} psychiatric rating scale scoring`,
            `${enCode} cutoffs`,
            `${enCode} validation psychometrics`,
            `${enCode} licensing limitations`,
            `${enCode} cutoff interpretation`
          ],
          synonyms: [`${enCode} clinical scale`, `${enTitle} assessment`],
          crossLanguageEquivalents: [s.name, s.targetCondition],
          naturalLanguageQuestions: [
            `What are the cutoff scores and clinical interpretation for ${enCode} (${enTitle})?`
          ],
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
        status: 'published_reference_indexable',
        note: `Scale [${s.code}] ${enTitle} has scoringEnabled=false (${s.disabledReason || s.licenseNote}); published as an indexable HTTP 200 educational reference shell without automated scoring.`
      });
    }

    searchIndexTr.push({
      id: `scale-${s.id}`,
      cat: 'scales',
      catLabel: 'Klinik Ölçek',
      title: `[${s.code}] ${s.name}`,
      sub: `${s.targetCondition} · ${s.questions.length} Soru`,
      badge: s.code,
      portal: 'professional',
      section: 'scales',
      targetId: s.id,
      approved: isActive,
      reviewStatus: isActive ? 'approved' : 'reference_only',
      terms: buildCompactTerms([s.code, s.name, s.officialName, s.targetCondition, s.category, enTitle, enCode])
    });

    searchIndexEn.push({
      id: `scale-${s.id}`,
      cat: 'scales',
      catLabel: 'Clinical Scale',
      title: `[${enCode}] ${enTitle}`,
      sub: isActive ? `${s.questions.length} Items · Validated Rating Scale` : 'Reference Summary · Scoring Disabled',
      badge: enCode,
      portal: 'professional',
      section: 'scales',
      targetId: s.id,
      approved: isActive,
      reviewStatus: isActive ? 'approved' : 'reference_only',
      terms: buildCompactTerms([enCode, enTitle, s.officialName, s.code, s.name, s.targetCondition, s.category])
    });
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
          synonyms: [`${calc.trTitle} aracı`],
          crossLanguageEquivalents: [calc.enTitle],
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
          synonyms: [`${calc.enTitle} tool`],
          crossLanguageEquivalents: [calc.trTitle],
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
      approved: true,
      reviewStatus: 'approved',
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
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([calc.enTitle, ...calc.enKeywords, calc.trTitle])
    });
  }

  // =========================================================================
  // 6. DRUG INTERACTIONS & DIFFERENTIAL COMPARISONS
  // =========================================================================
  const translateTrDrugLabelToEn = (s: string) =>
    (s || '')
      .replace(/İrreversibl MAO İnhibitörleri/g, 'Irreversible MAOIs')
      .replace(/Reversibl MAO-A İnhibitörü/g, 'Reversible MAO-A Inhibitor')
      .replace(/IV Metilen Mavisi/g, 'IV Methylene Blue')
      .replace(/ACE İnhibitörleri ve ARB'ler/g, 'ACE Inhibitors and ARBs')
      .replace(/Tiyazid ve Benzeri Diüretikler/g, 'Thiazide Diuretics')
      .replace(/Opioid Analjezikler \/ OUD İlaçları/g, 'Opioid Analgesics')
      .replace(/Diğer QTc Uzatan İlaçlar/g, 'QTc-Prolonging Agents')
      .replace(/SSRI \/ SNRI Antidepresanlar/g, 'SSRI / SNRI Antidepressants')
      .replace(/NSAİİ/g, 'NSAIDs')
      .replace(/Antikoagülanlar/g, 'Anticoagulants')
      .replace(/Benzodiazepinler/g, 'Benzodiazepines')
      .replace(/Fluoksetin/g, 'Fluoxetine')
      .replace(/Sertralin/g, 'Sertraline')
      .replace(/Paroksetin/g, 'Paroxetine')
      .replace(/Essitalopram/g, 'Escitalopram')
      .replace(/Sitalopram/g, 'Citalopram')
      .replace(/Venlafaksin/g, 'Venlafaxine')
      .replace(/Duloksetin/g, 'Duloxetine')
      .replace(/Fenelzin/g, 'Phenelzine')
      .replace(/Tranilsipromin/g, 'Tranylcypromine')
      .replace(/Moklobemid/g, 'Moclobemide')
      .replace(/Lityum/g, 'Lithium')
      .replace(/İbuprofen/g, 'Ibuprofen')
      .replace(/Naproksen/g, 'Naproxen')
      .replace(/Diklofenak/g, 'Diclofenac')
      .replace(/Meloksikam/g, 'Meloxicam')
      .replace(/Selekoksib/g, 'Celecoxib')
      .replace(/Kandesartan/g, 'Candesartan')
      .replace(/Hidroklorotiyazid/g, 'Hydrochlorothiazide')
      .replace(/İndapamid/g, 'Indapamide')
      .replace(/Klortalidon/g, 'Chlorthalidone')
      .replace(/Klonazepam/g, 'Clonazepam')
      .replace(/Morfin/g, 'Morphine')
      .replace(/Fentanil/g, 'Fentanyl')
      .replace(/Metadon/g, 'Methadone')
      .replace(/Buprenorfin/g, 'Buprenorphine')
      .replace(/Ketiapin/g, 'Quetiapine')
      .replace(/Florokinolonlar/g, 'Fluoroquinolones')
      .replace(/Makrolidler/g, 'Macrolides')
      .replace(/Karbamazepin/g, 'Carbamazepine')
      .replace(/Valproat/g, 'Valproate')
      .replace(/Lamotrijin/g, 'Lamotrigine')
      .replace(/Klozapin/g, 'Clozapine')
      .replace(/Olanzapin/g, 'Olanzapine')
      .replace(/Risperidon/g, 'Risperidone')
      .replace(/Aripiprazol/g, 'Aripiprazole')
      .replace(/Fluvoksamin/g, 'Fluvoxamine')
      .replace(/Bupropion/g, 'Bupropion')
      .replace(/Trazodon/g, 'Trazodone')
      .replace(/Mirtazapin/g, 'Mirtazapine');

  DRUG_INTERACTIONS_DATA.forEach((ix, idx) => {
    const enInteractionSummary = ENGLISH_INTERACTION_SUMMARIES[idx];
    const enDrugA = translateTrDrugLabelToEn(ix.drugA);
    const enDrugB = translateTrDrugLabelToEn(ix.drugB);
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
          primaryKeyword: enInteractionSummary?.title || `${enDrugA} and ${enDrugB} drug interaction`,
          secondaryKeywords: [
            enDrugA,
            enDrugB,
            `${enDrugA} ${enDrugB} contraindication`,
            `${ix.severity} psychiatric drug interaction`,
            enInteractionSummary?.sub
          ],
          crossLanguageEquivalents: [ix.title, ix.drugA, ix.drugB],
          relatedEntities: [enDrugA, enDrugB]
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
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([ix.drugA, ix.drugB, ix.title, ix.mechanism, ix.clinicalRisk])
    });
    const enInteraction = ENGLISH_INTERACTION_SUMMARIES[idx];
    searchIndexEn.push({
      id: `ix-${idx + 1}`,
      cat: 'medications',
      catLabel: 'Drug Interaction',
      title: enInteraction?.title || `${ix.drugA} + ${ix.drugB} Interaction`,
      sub: enInteraction?.sub || `${ix.severity.toUpperCase()} · ${ix.evidenceSource}`,
      badge: ix.severity,
      portal: 'professional',
      section: 'tables',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([
        enInteraction?.title,
        enInteraction?.sub,
        ix.drugA,
        ix.drugB,
        'drug interaction',
        ix.title,
        ix.severity
      ])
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
          synonyms: [`${c.entityATr} ${c.entityBTr} karşılaştırması`],
          crossLanguageEquivalents: [c.titleEn, c.entityAEn, c.entityBEn],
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
          synonyms: [`${c.entityAEn} vs ${c.entityBEn}`],
          crossLanguageEquivalents: [c.titleTr, c.entityATr, c.entityBTr],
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
          synonyms: [`${g.shortTitle} klinik kılavuzu`],
          crossLanguageEquivalents: [enG?.title, enG?.shortTitle],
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
          synonyms: [`${enG?.shortTitle || g.shortTitle} clinical guideline`],
          crossLanguageEquivalents: [g.title, g.shortTitle],
          relatedEntities: [enG?.category || g.category, enG?.sourceReference || g.sourceReference]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `guideline-${g.id}`,
      cat: 'guidelines',
      catLabel: 'Kılavuz',
      title: g.title,
      sub: `${g.sourceReference} · ${g.executiveSummary.slice(0, 80)}`,
      badge: g.shortTitle,
      portal: 'professional',
      section: 'references',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([g.title, g.shortTitle, g.category, g.sourceReference, enG?.title])
    });
    searchIndexEn.push({
      id: `guideline-${g.id}`,
      cat: 'guidelines',
      catLabel: 'Guideline',
      title: enG?.title || g.title,
      sub: `${enG?.sourceReference || g.sourceReference} · ${(enG?.executiveSummary || g.executiveSummary).slice(0, 80)}`,
      badge: enG?.shortTitle || g.shortTitle,
      portal: 'professional',
      section: 'references',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([enG?.title || g.title, enG?.shortTitle || g.shortTitle, enG?.category || g.category, g.title])
    });
  });

  const translateGlCategoryToEn = (s: string) =>
    (s || '')
      .replace(/Konsültasyon-Liyezon & Tıbbi Kılavuzlar/g, 'Consultation-Liaison & Medical Guidelines')
      .replace(/Madde & Alkol Kullanım Bozuklukları/g, 'Substance & Alcohol Use Disorders')
      .replace(/Obsesif Kompulsif Bozukluklar/g, 'OCD & Related Disorders')
      .replace(/Kadın Ruh Sağlığı & PMDB/g, "Women's Mental Health & PMDD")
      .replace(/Acil Psikiyatri & Özkıyım/g, 'Emergency Psychiatry & Suicide Prevention')
      .replace(/Çocuk, Ergen & Nörogelişim/g, 'Child, Adolescent & Neurodevelopmental')
      .replace(/Travma & Stres \(PTSD\)/g, 'Trauma & PTSD')
      .replace(/Anksiyete Bozuklukları/g, 'Anxiety Disorders')
      .replace(/Kişilik Bozuklukları/g, 'Personality Disorders')
      .replace(/Bipolar Bozukluk/g, 'Bipolar Disorder')
      .replace(/Yeme Bozuklukları/g, 'Eating Disorders')
      .replace(/Uyku Bozuklukları/g, 'Sleep Disorders')
      .replace(/Depresyon/g, 'Depression')
      .replace(/Şizofreni/g, 'Schizophrenia')
      .replace(/Aşılmış Eski Baskı/g, 'Superseded Archive')
      .replace(/Güncellenen Bölümler/g, 'Updated Sections')
      .replace(/Çalışma Birimi Yayınları/g, 'Working Group Editions')
      .replace(/Uzmanlık Serisi/g, 'Specialty Series')
      .replace(/Güncel Seri/g, 'Current Series')
      .replace(/Tarihsel Arşiv/g, 'Historical Archive')
      .replace(/Yıllık Güncelleme/g, 'Annual Update')
      .replace(/Yıllık Updated/g, 'Annual Update')
      .replace(/Güncelleme/g, 'Updated')
      .replace(/Yayınları/g, 'Editions')
      .replace(/Yayın/g, 'Published');

  OFFICIAL_GUIDELINES_REGISTRY.forEach((og, idx) => {
    const enOg = OFFICIAL_GUIDELINES_REGISTRY_EN[idx];
    const enGlCat = translateGlCategoryToEn(enOg?.category || og.category);
    const enGlYear = translateGlCategoryToEn(String(og.year));
    const enGlOrg = translateGlCategoryToEn(enOg?.organizationAcronym || og.organizationAcronym);
    const enGlSub = translateGlCategoryToEn(enOg?.subCategory || og.subCategory || '');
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
          primaryKeyword: `${enGlOrg} ${enGlCat} official guideline (${enGlYear})`,
          secondaryKeywords: [enOg?.guidelineName || og.guidelineName, og.organizationAcronym, enGlCat, enGlSub],
          crossLanguageEquivalents: [
            og.guidelineName,
            og.category,
            og.subCategory,
            `${og.organizationAcronym} ${og.category} official guideline (${og.year})`
          ],
          relatedEntities: [og.organizationAcronym, enGlCat]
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
          secondaryKeywords: [cm.apa.firstLine, cm.nice.firstLine, cm.canmat.firstLine, cm.ranzcp.firstLine],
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
          synonyms: ['psikoterapi ekolleri', `${th.name} psikoterapi`],
          crossLanguageEquivalents: [enTh?.name, enTh?.code],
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
            synonyms: ['talking therapies', 'psychotherapy', `${enTh.name} evidence`],
            crossLanguageEquivalents: [th.name, th.code],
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
      approved: true,
      reviewStatus: 'approved',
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
      approved: true,
      reviewStatus: 'approved',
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
    const antidoteTerms = se.pharmacologicalAntidote
      .split(/[,;/()]+/)
      .map(s => s.trim())
      .filter(s => s.length >= 4 && s.length <= 42 && /[A-ZÇĞİÖŞÜ]/.test(s))
      .slice(0, 3);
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
          secondaryKeywords: [
            se.syndrome,
            `${se.syndrome} tedavisi`,
            `${se.syndrome} ilk müdahale`,
            ...se.culpritDrugs,
            se.firstLineAction,
            se.pharmacologicalAntidote,
            ...antidoteTerms
          ],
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
          synonyms: [`${p.concept} psikodinamik yaklaşım`],
          crossLanguageEquivalents: [enArt?.concept, enArt?.title],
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
          synonyms: [`${enArt?.concept || p.concept} psychodynamic psychology`],
          crossLanguageEquivalents: [p.concept, p.title],
          relatedEntities: [enArt?.concept || p.concept]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `psych-${idStr}`,
      cat: 'psychodynamic',
      catLabel: 'Psikodinamik',
      title: p.title,
      sub: `${p.concept} · ${p.summary.slice(0, 80)}`,
      badge: 'Psikodinamik',
      portal: 'psychodynamic',
      targetId: idStr,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([p.title, p.concept, p.summary, enArt?.title, enArt?.concept])
    });
    searchIndexEn.push({
      id: `psych-${idStr}`,
      cat: 'psychodynamic',
      catLabel: 'Psychodynamic',
      title: enArt?.title || p.title,
      sub: `${enArt?.concept || p.concept} · ${(enArt?.summary || p.summary).slice(0, 80)}`,
      badge: 'Psychodynamic',
      portal: 'psychodynamic',
      targetId: idStr,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([enArt?.title || p.title, enArt?.concept || p.concept, p.title, p.concept])
    });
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
          secondaryKeywords: [def.turkishName, def.level, `${def.turkishName} klinik örneği`],
          crossLanguageEquivalents: [def.name],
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
          synonyms: [`${def.name} defence mechanism`],
          crossLanguageEquivalents: [def.turkishName],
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
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([def.turkishName, def.name, def.level, def.definition, def.associatedPathology])
    });
    searchIndexEn.push({
      id: `def-${def.id}`,
      cat: 'psychodynamic',
      catLabel: 'Defense Mechanism',
      title: def.name,
      sub: ENGLISH_DEFENSE_DESCRIPTIONS[def.id] || `${def.name} ego defense mechanism`,
      badge: 'Defense',
      portal: 'psychodynamic',
      approved: true,
      reviewStatus: 'approved',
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
          secondaryKeywords: [pc.titleTr, pc.frameworkLabelTr],
          synonyms: [`${pc.titleTr} (${pc.frameworkLabelTr})`],
          crossLanguageEquivalents: [pc.titleEn, pc.frameworkLabelEn],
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
          secondaryKeywords: [pc.titleEn, pc.frameworkLabelEn],
          synonyms: [`${pc.titleEn} (${pc.frameworkLabelEn})`],
          crossLanguageEquivalents: [pc.titleTr, pc.frameworkLabelTr],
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
          crossLanguageEquivalents: [nm.titleEn],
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
          crossLanguageEquivalents: [nm.titleTr],
          relatedEntities: nm.references.slice(0, 3)
        },
        stats
      )
    );
  });

  NEUROMODULATION_DATA.forEach((nmod, idx) => {
    const enNmod = NEUROMODULATION_DATA_EN[idx];
    const cleanTrPrimary = nmod.name.includes(nmod.modality.split(' ')[0]) ? `${nmod.name} protokolü` : `${nmod.name} (${nmod.modality}) protokolü`;
    const stripTrModalityParen = (val: string) =>
      val
        .replace(/\s*\(EKT\s*\([^)]*\)\)\s*/gi, '')
        .replace(/\s*\(rTMS\s*\([^)]*\)\)\s*/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
    const enNameMod = stripTrModalityParen(enNmod?.name || nmod.name);
    const enModality = stripTrModalityParen(enNmod?.modality || nmod.modality);
    const cleanEnPrimary = stripTrModalityParen(
      enNameMod.includes(enModality.split(' ')[0]) ? `${enNameMod} protocol` : `${enNameMod} (${enModality}) protocol`
    );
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
          primaryKeyword: cleanTrPrimary,
          secondaryKeywords: [
            nmod.name,
            nmod.modality,
            ...nmod.keyIndications,
            ...nmod.contraindications,
            `${nmod.name} endikasyonları ve güvenlik`
          ],
          crossLanguageEquivalents: [enNameMod],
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
          primaryKeyword: cleanEnPrimary,
          secondaryKeywords: [
            enNameMod,
            enModality,
            ...(enNmod?.keyIndications || []),
            ...(enNmod?.contraindications || []),
            `${enNameMod} indications and safety`
          ],
          crossLanguageEquivalents: [nmod.name, nmod.modality],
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
    const trLabelClean = exp.trSlug.replace(/-/g, ' ');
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
          primaryKeyword: `Deneysel 3D Nörobiyoloji: ${trLabelClean}`,
          secondaryKeywords: [
            `3D ${trLabelClean}`,
            `3D ${exp.trSlug}`,
            `${trLabelClean} simülasyonu`,
            'interaktif 3D psikiyatri laboratuvarı',
            'nörobilim ve psikofarmakoloji 3D model'
          ],
          crossLanguageEquivalents: [exp.label],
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
          secondaryKeywords: [
            exp.label,
            exp.caption,
            `3D ${exp.label} simulation`,
            `${exp.label} interactive neuroscience model`,
            'psychiatry medical student 3D laboratory',
            'TRPsych Labs 3D'
          ],
          crossLanguageEquivalents: [trLabelClean, `3D ${exp.trSlug}`],
          relatedEntities: ['TRPsych Labs', 'Interactive 3D Neuroscience']
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `exp-${exp.key}`,
      cat: 'tools',
      catLabel: 'Deneysel (3D)',
      title: `Deneysel 3D: ${exp.label}`,
      sub: exp.seoDesc.slice(0, 95),
      badge: '3D Lab',
      portal: 'experimental',
      targetId: exp.trSlug,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([exp.label, exp.trSlug, exp.seoDesc, 'deneysel 3d nobiyoloji laboratuvar'])
    });
    searchIndexEn.push({
      id: `exp-${exp.key}`,
      cat: 'tools',
      catLabel: 'Experimental (3D)',
      title: `Experimental 3D: ${exp.label}`,
      sub: exp.caption.slice(0, 95),
      badge: '3D Lab',
      portal: 'experimental',
      targetId: exp.enSlug,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([exp.label, exp.enSlug, exp.caption, 'experimental 3d neurobiology lab'])
    });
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
          crossLanguageEquivalents: [enTitle],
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
          crossLanguageEquivalents: [sa.title],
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
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([sa.title, sa.category, sa.summary, ...sa.clinicalMatrix.map(m => m.label), enTitle])
    });
    const enSpecialCat = ENGLISH_SPECIAL_AREA_CATEGORIES[enSa?.category || sa.category] || 'Special Area';
    searchIndexEn.push({
      id: `special-${sa.id}`,
      cat: 'disorders',
      catLabel: 'Special Population',
      title: enTitle,
      sub: (enSa?.summary || enMeta?.desc || sa.summary).slice(0, 95),
      badge: enSpecialCat,
      portal: 'professional',
      section: 'special_areas',
      targetId: sa.id,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([enTitle, enSpecialCat, enSa?.summary, ...(enSa?.clinicalMatrix || []).map(m => m.label), sa.title])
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
    approved: true,
    reviewStatus: 'approved',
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
    approved: true,
    reviewStatus: 'approved',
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
          synonyms: ['112 acil psikiyatri', `${em.title} acil müdahale`],
          crossLanguageEquivalents: [enTitle],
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
          synonyms: ['988 crisis lifeline', 'NHS 111 mental health', '999 emergency', '911 emergency'],
          crossLanguageEquivalents: [em.title],
          relatedEntities: [enEm?.category || em.category]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `emergency-${em.id}`,
      cat: 'emergency',
      catLabel: 'Acil Protokol',
      title: em.title,
      sub: em.quickSummary.slice(0, 95),
      badge: '112 / Acil',
      portal: 'professional',
      section: 'emergency',
      targetId: em.id,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([em.title, em.category, em.quickSummary, enTitle, ...em.pharmacotherapyDosing.map(p => p.drug)])
    });
    searchIndexEn.push({
      id: `emergency-${em.id}`,
      cat: 'emergency',
      catLabel: 'Emergency Protocol',
      title: enTitle,
      sub: (enEm?.quickSummary || enMeta?.desc || em.quickSummary).slice(0, 95),
      badge: '988 / 112',
      portal: 'professional',
      section: 'emergency',
      targetId: em.id,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([enTitle, enEm?.category || em.category, enEm?.quickSummary || enMeta?.desc, em.title])
    });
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
  // 14. PATIENT & FAMILY EDUCATION (Centralized Publication Registry, 50 Facts, 12 Myths, Med FAQs)
  // =========================================================================
  for (const guide of PATIENT_GUIDE_REGISTRY as PatientGuideRegistryItem[]) {
    const enGuide = ENGLISH_DISORDER_GUIDES[guide.enGuideKey];
    const isPublished = guide.isIndexable;
    const status = 'indexable' as const;

    entityKeywords.push(
      buildRecord(
        {
          id: isPublished ? `patient-cond-tr-${guide.trSlug}` : `patient-draft-tr-${guide.trSlug}`,
          category: 'PATIENT_FAMILY_EDUCATION',
          language: 'tr',
          audience: 'public',
          searchIntent: 'patient_education',
          indexingStatus: status,
          canonicalUrl: `${primaryDomain}/bireysel/hastalik/${guide.trSlug}`,
          primaryKeyword: `${guide.trName} hasta ve aile rehberi`,
          secondaryKeywords: [
            guide.trName,
            ...guide.trKeywords,
            `${guide.trSlug.replace(/-/g, ' ')} belirtileri`,
            `${guide.trSlug.replace(/-/g, ' ')} tedavi ve aile desteği`
          ],
          synonyms: [
            `${guide.trSlug.replace(/-/g, ' ')} hasta ve aile rehberi`,
            `${guide.trName} bilgilendirme`,
            `${guide.trSlug.replace(/-/g, ' ')} rehberi`
          ],
          crossLanguageEquivalents: [enGuide?.name, guide.enSlug, ...guide.enKeywords.slice(0, 2)],
          relatedEntities: [guide.key]
        },
        stats
      ),
      buildRecord(
        {
          id: isPublished ? `patient-cond-en-${guide.enSlug}` : `patient-draft-en-${guide.enSlug}`,
          category: 'PATIENT_FAMILY_EDUCATION',
          language: 'en',
          audience: 'public',
          searchIntent: 'patient_education',
          indexingStatus: status,
          canonicalUrl: `${primaryDomain}/en/everyone/condition/${guide.enSlug}`,
          primaryKeyword: guide.enKeywords[0] || `${enGuide?.name || guide.enSlug} patient and family guide`,
          secondaryKeywords: [
            enGuide?.name || guide.enSlug,
            ...guide.enKeywords,
            `${enGuide?.name || guide.enSlug} patient and family guide`,
            `${enGuide?.name || guide.enSlug} symptoms`,
            `${enGuide?.name || guide.enSlug} family support`,
            ...(enGuide?.symptomsEmotions || []),
            ...(enGuide?.symptomsMind || [])
          ],
          synonyms: [`${enGuide?.name || guide.enSlug} guide`, `${guide.enSlug.replace(/-/g, ' ')} mental health`],
          crossLanguageEquivalents: [guide.trName, guide.trSlug.replace(/-/g, ' '), ...guide.trKeywords.slice(0, 2)],
          naturalLanguageQuestions: (enGuide?.faqs || []).map(f => f.q),
          relatedEntities: [guide.key]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `cond-${guide.trSlug}`,
      cat: 'disorders',
      catLabel: 'Hasta Rehberi',
      title: isPublished ? `${guide.trName} — Hasta & Aile Rehberi` : guide.trName,
      sub: enGuide?.whatIs?.slice(0, 95) || enGuide?.warmIntro?.slice(0, 95) || 'Belirtiler, nedenler, tedavi ve aile desteği',
      ...(isPublished ? { badge: 'Hasta Rehberi' } : {}),
      portal: 'patient',
      targetId: guide.trSlug,
      approved: isPublished,
      reviewStatus: isPublished ? 'approved' : 'draft',
      terms: buildCompactTerms([guide.trName, guide.trSlug, guide.enSlug, enGuide?.name, ...guide.trKeywords, 'hasta rehberi aile destegi'])
    });
    searchIndexEn.push({
      id: `cond-${guide.enSlug}`,
      cat: 'disorders',
      catLabel: 'Patient Guide',
      title: isPublished ? `${enGuide?.name || guide.enSlug} Guide` : enGuide?.name || guide.enSlug,
      sub: (enGuide?.whatIs || enGuide?.warmIntro || '').slice(0, 95),
      ...(isPublished ? { badge: 'Guide' } : {}),
      portal: 'patient',
      targetId: guide.enSlug,
      approved: isPublished,
      reviewStatus: isPublished ? 'approved' : 'draft',
      terms: buildCompactTerms([
        enGuide?.name,
        guide.enSlug,
        guide.trName,
        ...guide.enKeywords,
        ...(enGuide?.symptomsEmotions || []).slice(0, 3),
        ...(enGuide?.symptomsBody || []).slice(0, 2),
        'patient family support'
      ])
    });

    if (!isPublished) {
      contentGaps.push({
        id: guide.key,
        category: 'PATIENT_FAMILY_EDUCATION',
        gapType: 'draft_condition_guide',
        status: 'editorial_review_pending',
        note: `Patient condition guide "${guide.key}" (TR=${guide.contentStatusTr}, EN=${guide.contentStatusEn}, review=${guide.clinicalReviewStatus}) is published as an HTTP 200 indexable educational guide awaiting final editorial review sign-off.`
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
          ...ENGLISH_MYTHS_DATA.map(m => m.myth)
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
    const acronymMatches = (st.title.en.match(/\b(?:TADS|POTS|STAR\*D|CATIE|CUtLASS|BALANCE|MIRAI|CT-152|MDMA|Lykos|FDA|WHO)\b/g) || []);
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
          secondaryKeywords: [st.journalOrAuthority, ...st.tags, ...acronymMatches, st.pmid ? `PMID ${st.pmid}` : undefined, st.doi],
          crossLanguageEquivalents: [st.title.en],
          relatedEntities: Array.from(new Set([...st.tags, ...acronymMatches]))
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
          secondaryKeywords: [st.journalOrAuthority, ...st.tags, ...acronymMatches, st.pmid ? `PMID ${st.pmid}` : undefined, st.doi],
          crossLanguageEquivalents: [st.title.tr],
          relatedEntities: Array.from(new Set([...st.tags, ...acronymMatches]))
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
          crossLanguageEquivalents: [rm.titleEn],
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
          crossLanguageEquivalents: [rm.titleTr],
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
      approved: true,
      reviewStatus: 'approved',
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
      approved: true,
      reviewStatus: 'approved',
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
          secondaryKeywords: [cc.title, cc.patientProfile, cc.guidelineReference, cc.clinicalTakeaway],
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
        id: 'authority-journey-tr',
        category: 'ACADEMIC_RESOURCE',
        language: 'tr',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/hikayemiz`,
        primaryKeyword: 'TRPsych Labs hikâyemiz ve gelişim kronolojisi',
        secondaryKeywords: ['Clinical Pearls DS', 'PsikiyatriDB', 'PSYCHDS', 'TRPsikiyatri tarihçe'],
        relatedEntities: ['TRPsych Labs']
      },
      stats
    ),
    buildRecord(
      {
        id: 'authority-journey-en',
        category: 'ACADEMIC_RESOURCE',
        language: 'en',
        audience: 'both',
        searchIntent: 'brand_navigation',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/journey`,
        primaryKeyword: 'TRPsych Labs our journey and origin story',
        secondaryKeywords: ['Clinical Pearls DS', 'PsikiyatriDB', 'PSYCHDS', 'TRPsikiyatri evolution'],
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
        secondaryKeywords: [
          'PHQ-9 GAD-7 EPDS ASRS CGI FTND ASEX scoring tools',
          'PHQ-9 GAD-7 EPDS ASRS CGI FTND scoring tools'
        ],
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
    ),
    buildRecord(
      {
        id: 'hub-evidence-tr',
        category: 'TREATMENT_GUIDELINE',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'academic_research',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/kanit-merkezi`,
        primaryKeyword: 'psikiyatri bilimsel kanıt merkezi ve kılavuz karşılaştırma',
        secondaryKeywords: [
          'psikiyatri tedavi kılavuzları APA CANMAT NICE TPD',
          'psikotrop ilaç FDA EMA MHRA TİTCK düzenleyici güncellemeleri',
          'psikiyatri araştırma kütüphanesi ve kanıt özetleri'
        ],
        relatedEntities: ['Evidence Hub', 'CANMAT', 'NICE', 'APA', 'TPD']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-evidence-en',
        category: 'TREATMENT_GUIDELINE',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'academic_research',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/evidence-hub`,
        primaryKeyword: 'psychiatry evidence hub and clinical guideline comparison',
        secondaryKeywords: [
          'psychiatry treatment guidelines APA CANMAT NICE WFSBP comparison',
          'psychotropic regulatory updates FDA EMA MHRA TITCK',
          'psychiatric research library and structured evidence summaries'
        ],
        relatedEntities: ['Evidence Hub', 'CANMAT', 'NICE', 'APA', 'WFSBP']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-prescribing-tr',
        category: 'DRUG_INTERACTION_COMPARISON',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'clinical_tool_usage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/receteleme-asistani`,
        primaryKeyword: 'psikiyatri reçeteleme asistanı organ fonksiyonu ve ilaç karşılaştırma',
        secondaryKeywords: [
          'psikotrop böbrek yetmezliği CrCl doz ayarı',
          'karaciğer yetmezliği Child-Pugh CYP450 psikiyatri ilaçları',
          'kardiyak QTc uzaması psikotrop ilaç karşılaştırma'
        ],
        relatedEntities: ['Prescribing Assistant', 'QTc', 'CrCl', 'CYP450']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-prescribing-en',
        category: 'DRUG_INTERACTION_COMPARISON',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'clinical_tool_usage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/prescribing-assistant`,
        primaryKeyword: 'psychiatry prescribing assistant organ function and drug comparison',
        secondaryKeywords: [
          'psychotropic renal dosing CrCl accumulation dialysis',
          'hepatic impairment Child-Pugh CYP450 psychotropic safety',
          'cardiac QTc prolongation psychotropic side-by-side comparison'
        ],
        relatedEntities: ['Prescribing Assistant', 'QTc', 'CrCl', 'CYP450']
      },
      stats
    )
  );

  // =========================================================================
  // 16. SEXUALITY & PSYCHOLOGY (Cinsellik & Psikoloji: Portal + 8 Modules + 64 Topics)
  // =========================================================================
  const moduleToSemanticCategory: Record<string, SemanticCategory> = {
    m1: 'PATIENT_FAMILY_EDUCATION',
    m2: 'CLINICAL_DISORDER',
    m3: 'CLINICAL_DISORDER',
    m4: 'MEDICATION_MONOGRAPH',
    m5: 'PSYCHOTHERAPY_APPROACH',
    m6: 'PATIENT_FAMILY_EDUCATION',
    m7: 'SPECIAL_POPULATION',
    m8: 'PSYCHOPATHOLOGY_MSE'
  };

  const portalSexualPriorityTr = [
    'cinsellik ve psikoloji',
    'psikoseksüel sağlık',
    'cinsel tıp',
    'psikiyatri ve cinsellik',
    'cinsel işlev bozuklukları',
    'cinsel isteksizlik neden olur',
    'antidepresanlar cinselliği etkiler mi',
    'ssri sonrası cinsel işlev bozukluğu pssd',
    'psikiyatri ilaçları cinsel yan etki yapar mı',
    'cinsel performans kaygısı nasıl geçer',
    'vajinismus tedavisi',
    'erken boşalma psikolojik nedenleri',
    'okb cinsel takıntılar',
    'cinsel terapi nasıl yapılır',
    'hiperprolaktinemi ve cinsellik',
    'kompulsif cinsel davranış bozukluğu',
    'cinsel travma sonrası cinsel yaşam',
    'depresyon ve cinsel isteksizlik',
    'cinsel sağlık değerlendirmesi',
    'psikoseksüel değerlendirme',
    ...SEXUAL_HEALTH_MODULES.map((m) => m.titleTr),
    ...SEXUAL_HEALTH_TEXTBOOKS.map((b) => b.code),
    ...SEXUAL_HEALTH_GUIDELINES.map((g) => g.code)
  ];

  const portalSexualPriorityEn = [
    'sexuality and psychology',
    'psychosexual health',
    'clinical sexual medicine',
    'psychiatry and sexuality',
    'sexual dysfunctions',
    'do antidepressants cause sexual dysfunction',
    'post ssri sexual dysfunction pssd',
    'ssri emotional blunting and sexual dysfunction',
    'hyperprolactinemia antipsychotic sexual dysfunction',
    'compulsive sexual behaviour disorder icd 11',
    'how to manage ssri sexual side effects',
    'performance anxiety treatment',
    'vaginismus cognitive behavioral therapy',
    'premature ejaculation psychological vs organic',
    'sexual obsessions ocd',
    'sensate focus therapy',
    'menopause sexual desire psychiatry',
    'hypoactive sexual desire disorder hsdd',
    'psychosexual assessment',
    'clinical sex therapy',
    ...SEXUAL_HEALTH_MODULES.map((m) => m.titleEn)
  ];

  entityKeywords.push(
    buildRecord(
      {
        id: 'portal-sexual-health-tr',
        category: 'SPECIAL_POPULATION',
        language: 'tr',
        audience: 'both',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/cinsellik-ve-psikoloji`,
        primaryKeyword: 'cinsellik ve psikoloji psikoseksüel sağlık ve cinsel tıp',
        secondaryKeywords: portalSexualPriorityTr,
        synonyms: [
          'psikoseksüel sağlık merkezi',
          'cinsel tıp ve psikiyatri',
          'cinsel sağlık psikoloji rehberi',
          'cinsel işlev bozuklukları kliniği',
          'cinsel terapi portalı'
        ],
        naturalLanguageQuestions: [
          'antidepresanlar cinselliği etkiler mi',
          'psikiyatri ilaçları cinsel yan etki yapar mı',
          'cinsel isteksizlik neden olur',
          'cinsel performans kaygısı nasıl geçer',
          'cinsel terapi nasıl yapılır'
        ],
        relatedEntities: SEXUAL_HEALTH_MODULES.map((m) => m.titleTr)
      },
      stats
    ),
    buildRecord(
      {
        id: 'portal-sexual-health-en',
        category: 'SPECIAL_POPULATION',
        language: 'en',
        audience: 'both',
        searchIntent: 'patient_education',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/sexuality-and-psychology`,
        primaryKeyword: 'sexuality and psychology psychosexual health and clinical sexual medicine',
        secondaryKeywords: portalSexualPriorityEn,
        synonyms: [
          'psychosexual medicine reference',
          'clinical sexual medicine psychiatry',
          'evidence based sex therapy',
          'psychotropic sexual side effects guide',
          'sexual dysfunction psychiatry'
        ],
        naturalLanguageQuestions: [
          'do antidepressants cause sexual dysfunction',
          'how to manage ssri sexual side effects',
          'what is post ssri sexual dysfunction',
          'how does depression affect libido',
          'what is sensate focus therapy'
        ],
        relatedEntities: SEXUAL_HEALTH_MODULES.map((m) => m.titleEn)
      },
      stats
    )
  );

  searchIndexTr.push({
    id: 'portal-sexual-health',
    cat: 'disorders',
    catLabel: 'Cinsellik & Psikoloji',
    title: 'Cinsellik & Psikoloji — Psikoseksüel Sağlık ve Cinsel Tıp',
    sub: 'Cinsel işlev bozuklukları, psikiyatri ilaçlarının cinsel etkileri, cinsel terapi ve klinik değerlendirme.',
    badge: 'Bağımsız Portal',
    portal: 'sexual_health',
    approved: true,
    reviewStatus: 'approved',
    terms: buildCompactTerms(portalSexualPriorityTr)
  });

  searchIndexEn.push({
    id: 'portal-sexual-health',
    cat: 'disorders',
    catLabel: 'Sexuality & Psychology',
    title: 'Sexuality & Psychology — Psychosexual Health & Clinical Sexual Medicine',
    sub: 'Sexual dysfunctions, psychiatric comorbidities, psychotropic sexual side effects, sex therapy, and clinical workup.',
    badge: 'Portal',
    portal: 'sexual_health',
    approved: true,
    reviewStatus: 'approved',
    terms: buildCompactTerms(portalSexualPriorityEn)
  });

  const trIntentSuffixes = [
    'nedir',
    'belirtileri',
    'nedenleri',
    'risk faktörleri',
    'nasıl anlaşılır',
    'tanısı',
    'tanı kriterleri',
    'ayırıcı tanı',
    'tedavi seçenekleri',
    'psikoterapi',
    'ilaç yan etkileri',
    'klinik değerlendirme',
    'hangi doktora gidilmeli',
    'DSM-5-TR',
    'ICD-11',
    'bilimsel araştırmalar',
    'klinik kılavuzlar'
  ];

  const enIntentSuffixes = [
    'definition',
    'symptoms',
    'causes',
    'risk factors',
    'clinical features',
    'diagnosis',
    'diagnostic criteria',
    'differential diagnosis',
    'treatment options',
    'psychotherapy',
    'medication side effects',
    'clinical assessment',
    'which specialist to see',
    'DSM-5-TR',
    'ICD-11',
    'evidence based review',
    'clinical guidelines'
  ];

  for (const mod of SEXUAL_HEALTH_MODULES) {
    const modCategory = moduleToSemanticCategory[mod.id] || 'SPECIAL_POPULATION';
    const modTopics = SEXUAL_HEALTH_TOPICS.filter((t) => t.moduleId === mod.id);

    const modKeywordsTr = [
      mod.titleTr,
      `${mod.titleTr} cinsellik ve psikoloji`,
      `${mod.titleTr} klinik rehberi`,
      `${mod.titleTr} psikoseksüel tıp`,
      `${mod.titleTr} tanı ve değerlendirme`,
      `${mod.titleTr} ayırıcı tanı`,
      `${mod.titleTr} tedavi yaklaşımları`,
      `${mod.titleTr} bilimsel kaynaklar`,
      ...modTopics.map((t) => t.titleTr),
      ...modTopics.flatMap((t) => t.searchAliasesTr || [])
    ];
    const modKeywordsEn = [
      mod.titleEn,
      `${mod.titleEn} sexuality and psychology`,
      `${mod.titleEn} clinical sexual medicine`,
      `${mod.titleEn} psychosexual health`,
      `${mod.titleEn} diagnosis and workup`,
      `${mod.titleEn} differential diagnosis`,
      `${mod.titleEn} treatment options`,
      `${mod.titleEn} evidence based guidelines`,
      ...modTopics.map((t) => t.titleEn),
      ...modTopics.flatMap((t) => t.searchAliasesEn || [])
    ];

    entityKeywords.push(
      buildRecord(
        {
          id: `sexual-health-mod-tr-${mod.id}`,
          category: modCategory,
          language: 'tr',
          audience: 'both',
          searchIntent: 'patient_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/cinsellik-ve-psikoloji/modul/${mod.trSlug}`,
          primaryKeyword: `${mod.titleTr} — Cinsellik ve Psikoloji`,
          secondaryKeywords: modKeywordsTr,
          synonyms: [`${mod.titleTr} modülü`, `${mod.titleTr} psikoseksüel sağlık`],
          relatedEntities: modTopics.map((t) => t.titleTr)
        },
        stats
      ),
      buildRecord(
        {
          id: `sexual-health-mod-en-${mod.id}`,
          category: modCategory,
          language: 'en',
          audience: 'both',
          searchIntent: 'patient_education',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/sexuality-and-psychology/module/${mod.enSlug}`,
          primaryKeyword: `${mod.titleEn} — Sexuality and Psychology`,
          secondaryKeywords: modKeywordsEn,
          synonyms: [`${mod.titleEn} module`, `${mod.titleEn} psychosexual medicine`],
          relatedEntities: modTopics.map((t) => t.titleEn)
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `sexual-mod-${mod.id}`,
      cat: 'disorders',
      catLabel: 'Cinsellik & Psikoloji',
      title: `${mod.number} · ${mod.titleTr}`,
      sub: `${modTopics.length} başlık · ${mod.summaryTr.slice(0, 90)}`,
      badge: `Modül ${mod.number}`,
      portal: 'sexual_health',
      targetId: `modul/${mod.trSlug}`,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(modKeywordsTr)
    });

    searchIndexEn.push({
      id: `sexual-mod-${mod.id}`,
      cat: 'disorders',
      catLabel: 'Sexuality & Psychology',
      title: `${mod.number} · ${mod.titleEn}`,
      sub: `${modTopics.length} topics · ${mod.summaryEn.slice(0, 90)}`,
      badge: `Module ${mod.number}`,
      portal: 'sexual_health',
      targetId: `module/${mod.enSlug}`,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(modKeywordsEn)
    });
  }

  for (const topic of SEXUAL_HEALTH_TOPICS) {
    const modCategory = moduleToSemanticCategory[topic.moduleId] || 'SPECIAL_POPULATION';
    const isPublished =
      topic.clinicalReviewStatus === 'physician_reviewed' && topic.contentStatus === 'substantive';
    const indexingStatus = 'indexable' as const;

    const aliasesTr = Array.from(new Set([topic.titleTr, ...(topic.searchAliasesTr || [])])).slice(0, 5);
    const aliasesEn = Array.from(new Set([topic.titleEn, ...(topic.searchAliasesEn || [])])).slice(0, 5);

    const expandedTr: string[] = [topic.titleTr, ...(topic.searchAliasesTr || [])];
    for (const term of aliasesTr) {
      for (const suffix of trIntentSuffixes) {
        expandedTr.push(`${term} ${suffix}`);
      }
    }

    const expandedEn: string[] = [topic.titleEn, `what is ${topic.titleEn}`, ...(topic.searchAliasesEn || [])];
    for (const term of aliasesEn) {
      for (const suffix of enIntentSuffixes) {
        expandedEn.push(`${term} ${suffix}`);
      }
    }

    entityKeywords.push(
      buildRecord(
        {
          id: `sexual-health-topic-tr-${topic.id}`,
          category: modCategory,
          language: 'tr',
          audience: 'both',
          searchIntent: 'patient_education',
          indexingStatus,
          canonicalUrl: `${primaryDomain}/cinsellik-ve-psikoloji/${topic.trSlug}`,
          primaryKeyword: `${topic.titleTr} — Cinsellik ve Psikoloji`,
          secondaryKeywords: expandedTr,
          synonyms: topic.searchAliasesTr || [],
          relatedEntities: topic.references
        },
        stats
      ),
      buildRecord(
        {
          id: `sexual-health-topic-en-${topic.id}`,
          category: modCategory,
          language: 'en',
          audience: 'both',
          searchIntent: 'patient_education',
          indexingStatus,
          canonicalUrl: `${primaryDomain}/en/sexuality-and-psychology/${topic.enSlug}`,
          primaryKeyword: `${topic.titleEn} — Sexuality and Psychology`,
          secondaryKeywords: expandedEn,
          synonyms: topic.searchAliasesEn || [],
          relatedEntities: topic.references
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `sexual-topic-${topic.id}`,
      cat: 'disorders',
      catLabel: 'Cinsellik & Psikoloji',
      title: topic.titleTr,
      sub: (topic.paragraphsTr[0] || '').slice(0, 95),
      portal: 'sexual_health',
      targetId: topic.trSlug,
      approved: isPublished,
      reviewStatus: topic.clinicalReviewStatus,
      terms: buildCompactTerms(expandedTr.slice(0, 24))
    });

    searchIndexEn.push({
      id: `sexual-topic-${topic.id}`,
      cat: 'disorders',
      catLabel: 'Sexuality & Psychology',
      title: topic.titleEn,
      sub: (topic.paragraphsEn[0] || '').slice(0, 95),
      portal: 'sexual_health',
      targetId: topic.enSlug,
      approved: isPublished,
      reviewStatus: topic.clinicalReviewStatus,
      terms: buildCompactTerms(expandedEn.slice(0, 24))
    });

    if (!isPublished) {
      contentGaps.push({
        id: `sexual-health-${topic.id}`,
        category: modCategory,
        gapType: 'draft_condition_guide',
        status: 'published_reference_indexable',
        note: `Sexuality & Psychology topic #${topic.number} "${topic.titleEn}" (${topic.contentStatus}, review=${topic.clinicalReviewStatus}) is published as an indexable HTTP 200 educational reference.`
      });
    }
  }

  // =========================================================================
  // 16. CLINICAL MEDICINE EXPANSION V1.0 (MedCalc Hub, LabAtlas, MedPsych Nexus)
  // =========================================================================
  entityKeywords.push(
    buildRecord(
      {
        id: 'hub-medcalc-tr',
        category: 'CLINICAL_SCALE_CALCULATOR',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'clinical_tool_usage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/hesaplayicilar`,
        primaryKeyword: 'MedCalc Hub klinik hesaplayıcılar',
        secondaryKeywords: ['CKD-EPI 2021 eGFR', 'Child-Pugh', 'FIB-4', 'anyon açığı', 'düzeltilmiş sodyum', 'HOMA-IR'],
        relatedEntities: ['renal', 'hepatic', 'cardiovascular', 'endocrinology', 'electrolytes']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-medcalc-en',
        category: 'CLINICAL_SCALE_CALCULATOR',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'clinical_tool_usage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/medcalc`,
        primaryKeyword: 'MedCalc Hub multidisciplinary clinical calculators',
        secondaryKeywords: ['CKD-EPI 2021 eGFR', 'Child-Pugh', 'FIB-4', 'anion gap', 'corrected sodium', 'HOMA-IR'],
        relatedEntities: ['renal', 'hepatic', 'cardiovascular', 'endocrinology', 'electrolytes']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-lab-atlas-tr',
        category: 'CLINICAL_SCALE_CALCULATOR',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/laboratuvar`,
        primaryKeyword: 'LabAtlas klinik laboratuvar referans atlası',
        secondaryKeywords: ['referans aralıkları', 'terapötik ilaç izlemi', 'lityum düzeyi', 'klozapin ANC', 'TSH', 'ferritin'],
        relatedEntities: ['hematology', 'endocrinology', 'renal', 'hepatic', 'tdm']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-lab-atlas-en',
        category: 'CLINICAL_SCALE_CALCULATOR',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/laboratory`,
        primaryKeyword: 'LabAtlas multidisciplinary clinical laboratory reference',
        secondaryKeywords: ['reference intervals', 'therapeutic drug monitoring', 'lithium level', 'clozapine ANC', 'TSH', 'ferritin'],
        relatedEntities: ['hematology', 'endocrinology', 'renal', 'hepatic', 'tdm']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-medpsych-nexus-tr',
        category: 'SPECIAL_POPULATION',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/klinik/sistemik-tip`,
        primaryKeyword: 'MedPsych Nexus sistemik tıp ve psikiyatri',
        secondaryKeywords: ['konsültasyon liyezon psikiyatrisi', 'organik ayırıcı tanı', 'hipotiroidi depresyon', 'KBH lityum', 'QTc güvenliği'],
        relatedEntities: ['endocrinology_metabolism', 'cardiovascular', 'renal_hepatic', 'neurology']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-medpsych-nexus-en',
        category: 'SPECIAL_POPULATION',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/clinical/systemic-medicine`,
        primaryKeyword: 'MedPsych Nexus systemic medicine and psychiatry',
        secondaryKeywords: ['consultation-liaison psychiatry', 'organic differential diagnosis', 'hypothyroidism depression', 'CKD lithium', 'QTc safety'],
        relatedEntities: ['endocrinology_metabolism', 'cardiovascular', 'renal_hepatic', 'neurology']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-pharmacology-tr',
        category: 'MEDICATION_MONOGRAPH',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/ilaclar`,
        primaryKeyword: 'klinik farmakoloji ve farmakovijilans psikiyatri',
        secondaryKeywords: ['psikofarmakoloji monografları', 'ilaç güvenliği', 'psikiyatrik yan etkiler', 'reçeteleme asistanı'],
        relatedEntities: ['Pharmacovigilance', 'Prescribing Assistant']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-pharmacology-en',
        category: 'MEDICATION_MONOGRAPH',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/medications-hub`,
        primaryKeyword: 'clinical pharmacology and pharmacovigilance psychiatry',
        secondaryKeywords: ['psychopharmacology library', 'medication safety', 'psychiatric adverse effects', 'prescribing assistant'],
        relatedEntities: ['Pharmacovigilance', 'Prescribing Assistant']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-prescribing-assistant-tr',
        category: 'MEDICATION_MONOGRAPH',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/receteleme-asistani`,
        primaryKeyword: 'psikotrop reçeteleme asistanı organ güvenliği',
        secondaryKeywords: ['renal doz ayarlaması', 'hepatik psikotrop', 'QTc kardiyak güvenlik', 'ilaç karşılaştırma'],
        relatedEntities: ['lithium', 'sertraline', 'quetiapine']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-prescribing-assistant-en',
        category: 'MEDICATION_MONOGRAPH',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'medication_information',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/prescribing-assistant`,
        primaryKeyword: 'psychotropic prescribing assistant organ function',
        secondaryKeywords: ['renal psychotropic dosing', 'hepatic drug safety', 'QTc cardiac safety', 'drug comparison'],
        relatedEntities: ['lithium', 'sertraline', 'quetiapine']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-evidence-hub-tr',
        category: 'ACADEMIC_RESOURCE',
        language: 'tr',
        audience: 'academic',
        searchIntent: 'academic_research',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/kanit-merkezi`,
        primaryKeyword: 'psikiyatri kanıt merkezi ve kılavuz karşılaştırma',
        secondaryKeywords: [
          'APA CANMAT NICE WFSBP',
          'FDA EMA TİTCK uyarıları',
          'literatür sentezleri',
          'Academix 2.0 kanıt merceği ve A-Z akademik dizin',
          'araştırma metodolojisi ve GRADE kanıt sınıflandırması'
        ],
        relatedEntities: ['references', 'research']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-evidence-hub-en',
        category: 'ACADEMIC_RESOURCE',
        language: 'en',
        audience: 'academic',
        searchIntent: 'academic_research',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/evidence-hub`,
        primaryKeyword: 'psychiatry evidence hub and guideline matrix',
        secondaryKeywords: [
          'APA CANMAT NICE WFSBP comparison',
          'FDA EMA MHRA updates',
          'clinical trial appraisals',
          'Academix 2.0 evidence lens and A-Z academic index',
          'research methodology and GRADE evidence levels'
        ],
        relatedEntities: ['references', 'research']
      },
      stats
    ),
    buildRecord(
      {
        id: 'evidence-constellation-tr',
        category: 'ACADEMIC_RESOURCE',
        language: 'tr',
        audience: 'academic',
        searchIntent: 'academic_research',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/kanit-agi`,
        primaryKeyword: 'kanıt ağı psikiyatri bilimsel ilişki ağı',
        secondaryKeywords: [
          'bozukluk ilaç nörobiyoloji bağlantı ağı',
          'psikiyatri kılavuz ve kaynak ilişkileri',
          'psikofarmakoloji literatür ve DOI PMID doğrulama ağı',
          'DSM-5-TR ICD-11 klinik araç bağlantı haritası'
        ],
        relatedEntities: ['mdd', 'lithium', 'sertraline', 'evidence-hub']
      },
      stats
    ),
    buildRecord(
      {
        id: 'evidence-constellation-en',
        category: 'ACADEMIC_RESOURCE',
        language: 'en',
        audience: 'academic',
        searchIntent: 'academic_research',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/evidence-constellation`,
        primaryKeyword: 'evidence constellation psychiatric scientific knowledge network',
        secondaryKeywords: [
          'psychiatric disorder medication neurobiology link explorer',
          'clinical guideline and academic reference network',
          'psychopharmacology literature and DOI PMID evidence graph',
          'DSM-5-TR ICD-11 clinical tool knowledge network'
        ],
        relatedEntities: ['mdd', 'lithium', 'sertraline', 'evidence-hub']
      },
      stats
    )
  );

  // Add hub entries to bilingual Spotlight search indexes
  searchIndexTr.push(
    {
      id: 'hub-prescribing-assistant',
      cat: 'medications',
      catLabel: 'Klinik Güvenlik',
      title: 'Reçeteleme Asistanı — Renal, Hepatik & Kardiyak İlaç Güvenliği',
      sub: 'Organ fonksiyonuna göre psikotrop ilaç profili, doz uyarlaması ve yan yana karşılaştırma.',
      badge: 'İlaç Güvenliği',
      portal: 'prescribing_assistant',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['receteleme asistani', 'renal', 'hepatik', 'kardiyak', 'qtc', 'crcl', 'karsilastirma'])
    },
    {
      id: 'hub-evidence-hub',
      cat: 'guidelines',
      catLabel: 'Kanıt Merkezi',
      title: 'Kanıt Merkezi — Kılavuzlar, Araştırmalar & Düzenleyici Uyarılar',
      sub: 'APA, CANMAT, NICE, WFSBP kılavuz karşılaştırması, FDA/EMA uyarıları ve literatür özetleri.',
      badge: 'Kanıt Merkezi',
      portal: 'evidence_hub',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['kanit merkezi', 'evidence hub', 'academix', 'academix 2.0', 'kanit mercegi', 'akademik dizin', 'apa', 'canmat', 'nice', 'wfsbp', 'fda', 'ema', 'titck', 'grade', 'cebm'])
    },
    {
      id: 'hub-evidence-constellation',
      cat: 'guidelines',
      catLabel: 'Kanıt Ağı',
      title: 'Kanıt Ağı — Bilimsel Bilgi ve Klinik İlişki Ağı',
      sub: 'Bozukluk, belirti, ilaç, nörobiyoloji, klinik araç, kılavuz ve akademik kaynak ağı.',
      badge: 'Academix 2.0',
      portal: 'evidence_constellation',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['kanit agi', 'evidence constellation', 'bilimsel iliski agi', 'kanit mercegi', 'academix', 'norobiyoloji', 'dsm-5-tr', 'icd-11', 'psikofarmakoloji'])
    },
    {
      id: 'hub-medcalc',
      cat: 'tools',
      catLabel: 'MedCalc Hub',
      title: 'MedCalc Hub — Multidisipliner Klinik Hesaplayıcılar (20 Araç)',
      sub: 'CKD-EPI 2021 eGFR, Child-Pugh, FIB-4, HOMA-IR, anyon açığı ve elektrolit düzeltmeleri.',
      portal: 'medcalc_hub',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['medcalc', 'egfr', 'ckd-epi', 'child-pugh', 'fib-4', 'homa-ir', 'anyon acigi', 'kalsiyum', 'sodyum'])
    },
    {
      id: 'hub-lab-atlas',
      cat: 'tools',
      catLabel: 'LabAtlas',
      title: 'LabAtlas — Klinik Laboratuvar & TDM Referans Atlası (50 Parametre)',
      sub: 'Referans aralıkları, lityum/klozapin/valproat TDM hedefleri, TSH, ferritin ve prolaktin.',
      portal: 'lab_atlas',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['labatlas', 'laboratuvar', 'tdm', 'lityum', 'klozapin', 'anc', 'tsh', 'ferritin', 'prolaktin', 'b12'])
    },
    {
      id: 'hub-medpsych-nexus',
      cat: 'disorders',
      catLabel: 'MedPsych Nexus',
      title: 'MedPsych Nexus — Sistemik Tıp & Psikiyatri Kesişimi (40 Konu)',
      sub: 'Organik ayırıcı tanı, endokrin/renal/hepatik/nörolojik sendromlar ve psikotrop güvenliği.',
      portal: 'medpsych_nexus',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['medpsych', 'sistemik tip', 'konsultasyon liyezon', 'hipotiroidi', 'organik ayirici tani'])
    },
    {
      id: 'hub-pharmacology',
      cat: 'medications',
      catLabel: 'Farmakoloji',
      title: 'Klinik Farmakoloji & Farmakovijilans',
      sub: 'Psikofarmakoloji, tedavi güvenliği, etkileşimler ve bilimsel klinik karar desteği.',
      badge: 'Farmakoloji',
      portal: 'medications_hub',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['farmakoloji', 'farmakovijilans', 'psikofarmakoloji', 'ilac guvenligi', 'etkilesim', 'receteleme'])
    },
    {
      id: 'hub-adverse-effects',
      cat: 'medications',
      catLabel: 'Yan Etki Atlası',
      title: `İlaçların Psikiyatrik Yan Etkileri ve Güvenlik Atlası (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} Başlık)`,
      sub: 'GLP-1, finasterid, izotretinoin, montelukast, steroidler, florokinolonlar, statinler, beta blokerler ve vareniklin.',
      portal: 'adverse_effects',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['psikiyatrik yan etki', 'glp-1', 'finasterid', 'izotretinoin', 'montelukast', 'kortikosteroid', 'levetirasetam', 'vareniklin', 'statin', 'beta bloker'])
    }
  );

  searchIndexEn.push(
    {
      id: 'hub-prescribing-assistant',
      cat: 'medications',
      catLabel: 'Clinical Safety',
      title: 'Prescribing Assistant — Renal, Hepatic & Cardiac Safety',
      sub: 'Organ-specific psychotropic safety, dosing adjustments, and side-by-side comparison.',
      badge: 'Safety',
      portal: 'prescribing_assistant',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['prescribing assistant', 'renal', 'hepatic', 'cardiac', 'qtc', 'crcl', 'comparison'])
    },
    {
      id: 'hub-evidence-hub',
      cat: 'guidelines',
      catLabel: 'Evidence Hub',
      title: 'Evidence Hub — Clinical Guidelines, Trials & Safety Alerts',
      sub: 'APA, CANMAT, NICE, WFSBP guideline comparison, FDA/EMA/MHRA updates, and research.',
      badge: 'Evidence',
      portal: 'evidence_hub',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['evidence hub', 'academix', 'academix 2.0', 'evidence lens', 'academic index', 'guidelines', 'apa', 'canmat', 'nice', 'wfsbp', 'fda', 'ema', 'mhra', 'grade', 'cebm'])
    },
    {
      id: 'hub-evidence-constellation',
      cat: 'guidelines',
      catLabel: 'Evidence Constellation',
      title: 'Evidence Constellation — Psychiatric Knowledge Network',
      sub: 'Explore verified relationships across disorders, symptoms, medications, neurobiology, tools and guidelines.',
      badge: 'Academix 2.0',
      portal: 'evidence_constellation',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['evidence constellation', 'knowledge network', 'evidence graph', 'evidence lens', 'academix', 'neurobiology', 'guidelines', 'dsm-5-tr', 'icd-11'])
    },
    {
      id: 'hub-medcalc',
      cat: 'tools',
      catLabel: 'MedCalc Hub',
      title: 'MedCalc Hub — Multidisciplinary Clinical Calculators (20 Tools)',
      sub: 'CKD-EPI 2021 eGFR, Child-Pugh, FIB-4, HOMA-IR, anion gap, and electrolyte corrections.',
      portal: 'medcalc_hub',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['medcalc', 'egfr', 'ckd-epi', 'child-pugh', 'fib-4', 'homa-ir', 'anion gap', 'corrected calcium'])
    },
    {
      id: 'hub-lab-atlas',
      cat: 'tools',
      catLabel: 'LabAtlas',
      title: 'LabAtlas — Clinical Laboratory & TDM Reference Atlas (50 Markers)',
      sub: 'Reference ranges, lithium/clozapine/valproate TDM targets, TSH, ferritin, and prolactin.',
      portal: 'lab_atlas',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['labatlas', 'laboratory', 'tdm', 'lithium', 'clozapine', 'anc', 'tsh', 'ferritin', 'prolactin', 'b12'])
    },
    {
      id: 'hub-medpsych-nexus',
      cat: 'disorders',
      catLabel: 'MedPsych Nexus',
      title: 'MedPsych Nexus — Systemic Medicine & Psychiatry Reference (40 Topics)',
      sub: 'Organic psychiatric differentials across endocrine, renal, hepatic, cardiac, and neurology.',
      portal: 'medpsych_nexus',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['medpsych', 'systemic medicine', 'consultation liaison', 'hypothyroidism', 'organic differential'])
    },
    {
      id: 'hub-pharmacology',
      cat: 'medications',
      catLabel: 'Pharmacology',
      title: 'Clinical Pharmacology & Pharmacovigilance',
      sub: 'Psychopharmacology, medication safety, interactions and evidence-based clinical decision support.',
      badge: 'Pharmacology',
      portal: 'medications_hub',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['pharmacology', 'pharmacovigilance', 'psychopharmacology', 'medication safety', 'interactions', 'prescribing'])
    },
    {
      id: 'hub-adverse-effects',
      cat: 'medications',
      catLabel: 'Safety Atlas',
      title: `Psychiatric Side Effects of Medications — Evidence Atlas (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} Reviews)`,
      sub: 'Outcome-specific safety reviews for GLP-1, finasteride, isotretinoin, steroids, statins, beta-blockers and varenicline.',
      portal: 'adverse_effects',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['psychiatric side effects', 'glp-1', 'finasteride', 'isotretinoin', 'montelukast', 'corticosteroids', 'levetiracetam', 'varenicline', 'statins', 'beta-blockers'])
    }
  );

  for (const calc of MEDCALC_META_ITEMS) {
    const isReviewed = calc.publicationGate.clinicalReviewStatus === 'physician_reviewed';
    entityKeywords.push(
      buildRecord(
        {
          id: `medcalc-tr-${calc.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/hesaplayicilar/${calc.trSlug}`,
          primaryKeyword: calc.titleTr,
          secondaryKeywords: [
            ...calc.keywordsTr,
            `${calc.titleTr} hesaplama formülü`,
            `${calc.titleTr} klinik yorum`
          ],
          synonyms: [`${calc.titleTr} klinik aracı`],
          crossLanguageEquivalents: [calc.titleEn, ...calc.keywordsEn.slice(0, 2)],
          relatedEntities: [calc.category]
        },
        stats
      ),
      buildRecord(
        {
          id: `medcalc-en-${calc.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/medcalc/${calc.enSlug}`,
          primaryKeyword: calc.titleEn,
          secondaryKeywords: [
            ...calc.keywordsEn,
            `${calc.titleEn} clinical calculator`,
            `${calc.titleEn} formula interpretation`
          ],
          synonyms: [`${calc.titleEn} equation`],
          crossLanguageEquivalents: [calc.titleTr, ...calc.keywordsTr.slice(0, 2)],
          relatedEntities: [calc.category]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `medcalc-${calc.id}`,
      cat: 'tools',
      catLabel: 'MedCalc Hesaplayıcı',
      title: calc.titleTr,
      sub: calc.shortDescTr.slice(0, 95),
      portal: 'medcalc_hub',
      targetId: calc.trSlug,
      approved: isReviewed,
      reviewStatus: calc.publicationGate.clinicalReviewStatus,
      terms: buildCompactTerms([calc.titleTr, calc.titleEn, ...calc.keywordsTr, ...calc.keywordsEn, calc.shortDescTr])
    });
    searchIndexEn.push({
      id: `medcalc-${calc.id}`,
      cat: 'tools',
      catLabel: 'MedCalc Calculator',
      title: calc.titleEn,
      sub: calc.shortDescEn.slice(0, 95),
      portal: 'medcalc_hub',
      targetId: calc.enSlug,
      approved: isReviewed,
      reviewStatus: calc.publicationGate.clinicalReviewStatus,
      terms: buildCompactTerms([calc.titleEn, ...calc.keywordsEn, calc.shortDescEn, calc.titleTr])
    });
  }

  for (const lab of LAB_ATLAS_META_ITEMS) {
    const isReviewed = lab.publicationGate.clinicalReviewStatus === 'physician_reviewed';
    entityKeywords.push(
      buildRecord(
        {
          id: `labatlas-tr-${lab.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/laboratuvar/${lab.trSlug}`,
          primaryKeyword: `${lab.nameTr} referans aralığı ve klinik yorumu`,
          secondaryKeywords: [
            lab.abbreviation,
            lab.nameTr,
            ...lab.aliasesTr,
            `${lab.nameTr} psikotrop ilaç takibi`,
            `${lab.abbreviation} laboratuvar değeri`
          ],
          synonyms: [`${lab.abbreviation} normal değerleri`],
          crossLanguageEquivalents: [lab.nameEn, ...lab.aliasesEn.slice(0, 2)],
          relatedEntities: [lab.category]
        },
        stats
      ),
      buildRecord(
        {
          id: `labatlas-en-${lab.id}`,
          category: 'CLINICAL_SCALE_CALCULATOR',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/laboratory/${lab.enSlug}`,
          primaryKeyword: `${lab.nameEn} reference range and clinical interpretation`,
          secondaryKeywords: [
            lab.abbreviation,
            lab.nameEn,
            ...lab.aliasesEn,
            `${lab.nameEn} reference interval`,
            `${lab.abbreviation} psychiatric monitoring`
          ],
          synonyms: [`${lab.nameEn} normal range`],
          crossLanguageEquivalents: [lab.nameTr, ...lab.aliasesTr.slice(0, 2)],
          relatedEntities: [lab.category]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `labatlas-${lab.id}`,
      cat: 'tools',
      catLabel: 'LabAtlas',
      title: `${lab.nameTr} (${lab.abbreviation})`,
      sub: lab.shortSummaryTr.slice(0, 95),
      portal: 'lab_atlas',
      targetId: lab.trSlug,
      approved: isReviewed,
      reviewStatus: lab.publicationGate.clinicalReviewStatus,
      terms: buildCompactTerms([lab.nameTr, lab.abbreviation, ...lab.aliasesTr, lab.nameEn, ...lab.aliasesEn, lab.shortSummaryTr])
    });
    const enAbbr = /[çğıöşüÇĞİÖŞÜ]/.test(lab.abbreviation) ? '' : lab.abbreviation;
    searchIndexEn.push({
      id: `labatlas-${lab.id}`,
      cat: 'tools',
      catLabel: 'LabAtlas',
      title: enAbbr ? `${lab.nameEn} (${enAbbr})` : lab.nameEn,
      sub: lab.shortSummaryEn.slice(0, 95),
      portal: 'lab_atlas',
      targetId: lab.enSlug,
      approved: isReviewed,
      reviewStatus: lab.publicationGate.clinicalReviewStatus,
      terms: buildCompactTerms([lab.nameEn, lab.abbreviation, ...lab.aliasesEn, lab.shortSummaryEn, lab.nameTr])
    });
  }

  for (const topic of MEDPSYCH_META_ITEMS) {
    const isReviewed = topic.publicationGate.clinicalReviewStatus === 'physician_reviewed';
    entityKeywords.push(
      buildRecord(
        {
          id: `medpsych-tr-${topic.id}`,
          category: 'SPECIAL_POPULATION',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/klinik/sistemik-tip/${topic.trSlug}`,
          primaryKeyword: topic.titleTr,
          secondaryKeywords: [
            ...topic.keywordsTr,
            `${topic.titleTr} organik ayırıcı tanı`,
            `${topic.titleTr} konsültasyon liyezon`
          ],
          synonyms: [`${topic.titleTr} tıbbi psikiyatri`],
          crossLanguageEquivalents: [topic.titleEn, ...topic.keywordsEn.slice(0, 2)],
          relatedEntities: [topic.category, topic.evidenceClass]
        },
        stats
      ),
      buildRecord(
        {
          id: `medpsych-en-${topic.id}`,
          category: 'SPECIAL_POPULATION',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/clinical/systemic-medicine/${topic.enSlug}`,
          primaryKeyword: topic.titleEn,
          secondaryKeywords: [
            ...topic.keywordsEn,
            `${topic.titleEn} organic differential`,
            `${topic.titleEn} organic differential diagnosis`,
            `${topic.titleEn} consultation psychiatry`,
            `${topic.titleEn} consultation liaison psychiatry`
          ],
          synonyms: [`${topic.titleEn} medical psychiatry`],
          crossLanguageEquivalents: [topic.titleTr, ...topic.keywordsTr.slice(0, 2)],
          relatedEntities: [topic.category, topic.evidenceClass]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `medpsych-${topic.id}`,
      cat: 'disorders',
      catLabel: 'MedPsych Nexus',
      title: topic.titleTr,
      sub: topic.shortSummaryTr.slice(0, 95),
      portal: 'medpsych_nexus',
      targetId: topic.trSlug,
      approved: isReviewed,
      reviewStatus: topic.publicationGate.clinicalReviewStatus,
      terms: buildCompactTerms([topic.titleTr, topic.titleEn, ...topic.keywordsTr, ...topic.keywordsEn, topic.shortSummaryTr])
    });
    searchIndexEn.push({
      id: `medpsych-${topic.id}`,
      cat: 'disorders',
      catLabel: 'MedPsych Nexus',
      title: topic.titleEn,
      sub: topic.shortSummaryEn.slice(0, 95),
      portal: 'medpsych_nexus',
      targetId: topic.enSlug,
      approved: isReviewed,
      reviewStatus: topic.publicationGate.clinicalReviewStatus,
      terms: buildCompactTerms([topic.titleEn, ...topic.keywordsEn, topic.shortSummaryEn, topic.titleTr])
    });
  }

  // Psychiatric Adverse Effects Atlas (1 Hub + 11 Articles — pending_physician_review, indexable)
  entityKeywords.push(
    buildRecord(
      {
        id: 'hub-adverse-effects-tr',
        category: 'MEDICATION_MONOGRAPH',
        language: 'tr',
        audience: 'both',
        searchIntent: 'clinical_tool_usage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/ilaclarin-psikiyatrik-yan-etkileri`,
        primaryKeyword: 'ilaclarin psikiyatrik yan etkileri guvenlik atlasi',
        secondaryKeywords: [
          'ilaca bagli psikiyatrik yan etkiler',
          'psikiyatrik olmayan ilaclarin ruhsal etkileri',
          'glp-1 finasterid izotretinoin montelukast ruhsal yan etki'
        ],
        naturalLanguageQuestions: ['Hangi ilaçlar psikiyatrik yan etkilere yol açabilir?'],
        relatedEntities: ['Pharmacovigilance', 'MedPsych Nexus']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-adverse-effects-en',
        category: 'MEDICATION_MONOGRAPH',
        language: 'en',
        audience: 'both',
        searchIntent: 'clinical_tool_usage',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/psychiatric-side-effects-of-medications`,
        primaryKeyword: 'psychiatric side effects of non-psychiatric medications atlas',
        secondaryKeywords: [
          'medication-induced psychiatric adverse effects',
          'glp-1 finasteride isotretinoin montelukast psychiatric risk'
        ],
        naturalLanguageQuestions: ['Which systemic medications carry psychiatric side effect warnings?'],
        relatedEntities: ['Pharmacovigilance', 'MedPsych Nexus']
      },
      stats
    )
  );

  for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
    const catMeta = ADVERSE_EFFECT_CATEGORY_LABELS[art.category];
    entityKeywords.push(
      buildRecord(
        {
          id: `adverse-effect-tr-${art.slug}`,
          category: 'MEDICATION_MONOGRAPH',
          language: 'tr',
          audience: 'both',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}${art.canonicalPathTR}`,
          primaryKeyword: art.titleTR,
          secondaryKeywords: [
            ...art.seoKeywordsTR,
            ...(art.searchIntentTR?.primary || []),
            ...(art.searchIntentTR?.secondary || [])
          ],
          naturalLanguageQuestions: art.searchIntentTR?.questionKeywords || [],
          relatedEntities: [catMeta ? catMeta.tr : art.category, ...art.relatedMedicationIds]
        },
        stats
      ),
      buildRecord(
        {
          id: `adverse-effect-en-${art.slug}`,
          category: 'MEDICATION_MONOGRAPH',
          language: 'en',
          audience: 'both',
          searchIntent: 'clinical_tool_usage',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}${art.canonicalPathEN}`,
          primaryKeyword: art.titleEN,
          secondaryKeywords: [
            ...art.seoKeywordsEN,
            ...(art.searchIntentEN?.primary || []),
            ...(art.searchIntentEN?.secondary || [])
          ],
          naturalLanguageQuestions: art.searchIntentEN?.questionKeywords || [],
          relatedEntities: [catMeta ? catMeta.en : art.category, ...art.relatedMedicationIds]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `adverse-effect-${art.slug}`,
      cat: 'medications',
      catLabel: catMeta ? catMeta.tr : 'Yan Etki Atlası',
      title: art.titleTR,
      sub: art.directAnswerTR.slice(0, 95),
      portal: 'adverse_effects',
      targetId: art.slug,
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms([art.titleTR, ...art.seoKeywordsTR, art.directAnswerTR, art.titleEN])
    });
    searchIndexEn.push({
      id: `adverse-effect-${art.slug}`,
      cat: 'medications',
      catLabel: catMeta ? catMeta.en : 'Safety Atlas',
      title: art.titleEN,
      sub: art.directAnswerEN.slice(0, 95),
      portal: 'adverse_effects',
      targetId: art.slugEN,
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms([art.titleEN, ...art.seoKeywordsEN, art.directAnswerEN])
    });
  }

  // Merak — The Curiosity Lab (Discovery, Archive Pagination & 100 Concepts — strictly pending_physician_review)
  entityKeywords.push(
    buildRecord(
      {
        id: 'hub-merak-tr',
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/merak`,
        primaryKeyword: 'merak psikiyatri fenomenoloji kavram keşif alanı',
        secondaryKeywords: [
          'psikiyatri fenomenolojisi',
          'nadir psikiyatrik sendromlar',
          'bilişsel anomaliler',
          'merak laboratuvarı',
          'algı ve bellek yanılsamaları',
          'kültürel psikiyatri kavramları'
        ],
        relatedEntities: ['belirtiler', 'psikodinamik']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-merak-en',
        category: 'PSYCHIATRY_AZ',
        language: 'en',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/curiosity`,
        primaryKeyword: 'the curiosity lab psychiatric phenomenology discovery',
        secondaryKeywords: [
          'psychiatric phenomenology',
          'rare neuropsychiatric syndromes',
          'cognitive anomalies',
          'curiosity lab',
          'perceptual and memory illusions',
          'cultural psychiatric syndromes'
        ],
        relatedEntities: ['symptoms', 'psychodynamic']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-merak-archive-tr',
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/merak/arsiv`,
        primaryKeyword: 'merak kavram arşivi alfabetik dizin 100 kavram',
        secondaryKeywords: [
          'merak arşivi',
          'alfabetik psikiyatri kavramları',
          'fenomenoloji dizini',
          '100 nadir psikiyatri terimi ve akademik kaynaklar'
        ],
        relatedEntities: ['merak']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-merak-archive-en',
        category: 'PSYCHIATRY_AZ',
        language: 'en',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/curiosity/archive`,
        primaryKeyword: 'curiosity lab concept archive alphabetical index 100 concepts',
        secondaryKeywords: [
          'curiosity archive',
          'alphabetical psychiatric phenomena',
          'phenomenology index',
          '100 rare psychiatry concepts and bibliography'
        ],
        relatedEntities: ['curiosity']
      },
      stats
    )
  );

  for (let p = 2; p <= MERAK_ARCHIVE_TOTAL_PAGES; p++) {
    const trTarget = `arsiv/sayfa/${p}`;
    const enTarget = getMerakArchiveTargetId(p);
    entityKeywords.push(
      buildRecord(
        {
          id: `merak-archive-page-tr-${p}`,
          category: 'PSYCHIATRY_AZ',
          language: 'tr',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/merak/${trTarget}`,
          primaryKeyword: `merak kavram arşivi sayfa ${p}`,
          secondaryKeywords: ['merak arşivi', `sayfa ${p}`],
          relatedEntities: ['merak-arsiv']
        },
        stats
      ),
      buildRecord(
        {
          id: `merak-archive-page-en-${p}`,
          category: 'PSYCHIATRY_AZ',
          language: 'en',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/curiosity/${enTarget}`,
          primaryKeyword: `curiosity lab concept archive page ${p}`,
          secondaryKeywords: ['curiosity archive', `page ${p}`],
          relatedEntities: ['curiosity-archive']
        },
        stats
      )
    );
  }

  searchIndexTr.push({
    id: 'hub-merak',
    cat: 'concepts',
    catLabel: 'Merak Arşivi',
    title: `Merak · Psikoloji & Bilim Merakı (${MERAK_ENTRIES.length} Kavram)`,
    sub: `Nadir psikiyatrik sendromlar, fenomenoloji, bilişsel anomaliler ve ${MERAK_SOURCES.length} akademik kaynak.`,
    portal: 'merak',
    approved: false,
    reviewStatus: 'pending_physician_review',
    terms: buildCompactTerms(['merak', 'kavram kesfi', 'arsiv', 'fenomenoloji', 'nadir sendromlar', 'noropsikiyatri', 'bilissel yanilsamalar', 'psikopatoloji', 'capgras', 'jamais vu', 'mitomani'])
  });
  searchIndexEn.push({
    id: 'hub-merak',
    cat: 'concepts',
    catLabel: 'Curiosity Lab',
    title: `The Curiosity Lab (${MERAK_ENTRIES.length} Concepts)`,
    sub: `Rare psychiatric syndromes, phenomenology, cognitive anomalies, and ${MERAK_SOURCES.length} sources.`,
    portal: 'merak',
    approved: false,
    reviewStatus: 'pending_physician_review',
    terms: buildCompactTerms(['curiosity lab', 'merak', 'archive', 'phenomenology', 'rare syndromes', 'neuropsychiatry', 'cognitive anomalies', 'psychopathology', 'capgras', 'jamais vu', 'mythomania'])
  });

  for (const entry of MERAK_ENTRIES) {
    const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
    const isReviewed = entry.clinicalReviewStatus === 'physician_reviewed';
    entityKeywords.push(
      buildRecord(
        {
          id: `merak-tr-${entry.id}`,
          category: 'PSYCHIATRY_AZ',
          language: 'tr',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/merak/${entry.slugTr}`,
          primaryKeyword: `${entry.name.tr} fenomenoloji ve merak arşivi`,
          secondaryKeywords: [
            entry.name.tr,
            entry.clinicalStatus.tr,
            cat?.tr || 'Merak',
            `${entry.name.tr} nedir`,
            `${entry.name.tr} psikopatoloji ayırıcı tanı`
          ],
          synonyms: [entry.slugTr.replace(/-/g, ' '), `${entry.name.tr} anlamı`],
          crossLanguageEquivalents: [entry.name.en],
          relatedEntities: [entry.categoryId]
        },
        stats
      ),
      buildRecord(
        {
          id: `merak-en-${entry.id}`,
          category: 'PSYCHIATRY_AZ',
          language: 'en',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/curiosity/${entry.slugEn}`,
          primaryKeyword: `${entry.name.en} phenomenology curiosity archive`,
          secondaryKeywords: [
            entry.name.en,
            entry.clinicalStatus.en,
            cat?.en || 'Curiosity Lab',
            `what is ${entry.name.en}`,
            `${entry.name.en} psychopathology differential`
          ],
          synonyms: [entry.slugEn.replace(/-/g, ' '), `${entry.name.en} psychiatry`],
          crossLanguageEquivalents: [entry.name.tr],
          relatedEntities: [entry.categoryId]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `merak-${entry.id}`,
      cat: 'concepts',
      catLabel: 'Merak Arşivi',
      title: entry.name.tr,
      sub: entry.definition.tr.slice(0, 95),
      portal: 'merak',
      targetId: entry.slugTr,
      approved: isReviewed,
      reviewStatus: entry.clinicalReviewStatus,
      terms: buildCompactTerms([entry.name.tr, entry.name.en, entry.clinicalStatus.tr, cat?.tr || '', entry.slugTr])
    });
    searchIndexEn.push({
      id: `merak-${entry.id}`,
      cat: 'concepts',
      catLabel: 'Curiosity Lab',
      title: entry.name.en,
      sub: entry.definition.en.slice(0, 95),
      portal: 'merak',
      targetId: entry.slugEn,
      approved: isReviewed,
      reviewStatus: entry.clinicalReviewStatus,
      terms: buildCompactTerms([entry.name.en, entry.name.tr, entry.clinicalStatus.en, cat?.en || '', entry.slugEn])
    });
  }

  // 22 Standalone Rare25 Emerging Concepts under Merak (pending physician review)
  for (const cand of RARE25_STANDALONE_CONCEPTS) {
    const cat = MERAK_CATEGORIES_MAP[cand.merakCategoryId];
    entityKeywords.push(
      buildRecord(
        {
          id: `rare25-tr-${cand.id}`,
          category: 'PSYCHIATRY_AZ',
          language: 'tr',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/merak/${cand.slugTr}`,
          primaryKeyword: `${cand.name.tr} merak güncel kavram`,
          secondaryKeywords: [
            cand.name.tr,
            cand.clinicalStatusLabel.tr,
            cat?.tr || 'Merak',
            ...cand.searchIntentsTr
          ],
          synonyms: [cand.slugTr.replace(/-/g, ' '), `${cand.name.tr} nedir`],
          crossLanguageEquivalents: [cand.name.en],
          relatedEntities: [cand.merakCategoryId]
        },
        stats
      ),
      buildRecord(
        {
          id: `rare25-en-${cand.id}`,
          category: 'PSYCHIATRY_AZ',
          language: 'en',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/curiosity/${cand.slugEn}`,
          primaryKeyword: `${cand.name.en} curiosity emerging concept`,
          secondaryKeywords: [
            cand.name.en,
            cand.clinicalStatusLabel.en,
            cat?.en || 'Curiosity Lab',
            ...cand.searchIntentsEn
          ],
          synonyms: [cand.slugEn.replace(/-/g, ' '), `what is ${cand.name.en}`],
          crossLanguageEquivalents: [cand.name.tr],
          relatedEntities: [cand.merakCategoryId]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `rare25-${cand.id}`,
      cat: 'concepts',
      catLabel: 'Merak · Güncel Kavram',
      title: cand.name.tr,
      sub: cand.intro.tr.slice(0, 95),
      badge: 'İncelemede',
      portal: 'merak',
      targetId: cand.slugTr,
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms([
        cand.name.tr,
        cand.name.en,
        cand.clinicalStatusLabel.tr,
        ...cand.searchIntentsTr,
        cand.slugTr
      ])
    });
    searchIndexEn.push({
      id: `rare25-${cand.id}`,
      cat: 'concepts',
      catLabel: 'Curiosity · Emerging Concept',
      title: cand.name.en,
      sub: cand.intro.en.slice(0, 95),
      badge: 'Under Review',
      portal: 'merak',
      targetId: cand.slugEn,
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms([
        cand.name.en,
        cand.name.tr,
        cand.clinicalStatusLabel.en,
        ...cand.searchIntentsEn,
        cand.slugEn
      ])
    });
  }

  // Psychopedia Hub & Phenomena Hub + 36 Standalone Phenomena Entries
  entityKeywords.push(
    buildRecord(
      {
        id: 'hub-psychopedia-tr',
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/psychopedia`,
        primaryKeyword: 'psychopedia psikiyatri ve insan zihni ansiklopedisi',
        secondaryKeywords: [
          'psychopedia',
          'zihin ansiklopedisi',
          'psikiyatri a-z ve fenomenoloji',
          'merak kavram kesfi'
        ],
        relatedEntities: ['belirtiler', 'merak', 'phenomena']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-psychopedia-en',
        category: 'PSYCHIATRY_AZ',
        language: 'en',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/psychopedia`,
        primaryKeyword: 'psychopedia encyclopedia of mind and psychopathology',
        secondaryKeywords: [
          'psychopedia',
          'encyclopedia of mind',
          'psychiatry a-z curiosity phenomena',
          'psychopathology conceptual reference'
        ],
        relatedEntities: ['symptoms', 'curiosity', 'phenomena']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-phenomena-tr',
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/phenomena`,
        primaryKeyword: 'phenomena psikopatoloji ve bilissel fenomen dizini',
        secondaryKeywords: [
          'phenomena dizini',
          'psikiyatrik fenomenoloji',
          ...PHENOMENA_CATEGORIES.map((c) => c.nameTr)
        ],
        relatedEntities: ['psychopedia', 'merak']
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-phenomena-en',
        category: 'PSYCHIATRY_AZ',
        language: 'en',
        audience: 'both',
        searchIntent: 'general_informational',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/phenomena`,
        primaryKeyword: 'phenomena psychopathology and cognitive phenomenology directory',
        secondaryKeywords: [
          'phenomena directory',
          'psychiatric phenomenology',
          ...PHENOMENA_CATEGORIES.map((c) => c.nameEn)
        ],
        relatedEntities: ['psychopedia', 'curiosity']
      },
      stats
    )
  );

  searchIndexTr.push(
    {
      id: 'hub-psychopedia',
      cat: 'concepts',
      catLabel: 'Psychopedia',
      title: 'Psychopedia · Psikiyatri ve Zihin Ansiklopedisi',
      sub: 'A–Z Terimler, Merak ve Phenomena koleksiyonlarını birleştiren kavramsal ansiklopedi.',
      portal: 'psychopedia',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['psychopedia', 'ansiklopedi', 'a-z', 'merak', 'phenomena'])
    },
    {
      id: 'hub-phenomena',
      cat: 'concepts',
      catLabel: 'Phenomena',
      title: 'Phenomena · Kavramsal ve Fenomenolojik Dizin',
      sub: '8 psikiyatrik ve nörobilişsel alanda tanımlayıcı fenomen dizini.',
      badge: 'Geliştiriliyor',
      portal: 'phenomena',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['phenomena', 'fenomenoloji', 'benlik', 'uyku', 'algi', 'psychopedia'])
    }
  );
  searchIndexEn.push(
    {
      id: 'hub-psychopedia',
      cat: 'concepts',
      catLabel: 'Psychopedia',
      title: 'Psychopedia · Encyclopedia of Mind & Psychopathology',
      sub: 'Unified conceptual encyclopedia linking A–Z Terms, Merak, and Phenomena.',
      portal: 'psychopedia',
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms(['psychopedia', 'encyclopedia of mind', 'a-z', 'curiosity', 'phenomena'])
    },
    {
      id: 'hub-phenomena',
      cat: 'concepts',
      catLabel: 'Phenomena',
      title: 'Phenomena · Conceptual & Phenomenological Directory',
      sub: 'Descriptive phenomenology inventory across eight psychiatric and neurocognitive domains.',
      badge: 'Under Development',
      portal: 'phenomena',
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms(['phenomena', 'phenomenology', 'selfhood', 'sleep', 'perception', 'psychopedia'])
    }
  );

  for (const term of PHENOMENA_STANDALONE_TERMS) {
    const cat = PHENOMENA_CATEGORIES_MAP[term.categoryId];
    const aliases = term.aliases || [];
    entityKeywords.push(
      buildRecord(
        {
          id: `phenomena-tr-${term.id}`,
          category: 'PSYCHIATRY_AZ',
          language: 'tr',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/phenomena/${term.id}`,
          primaryKeyword: `${term.nameTr} phenomena fenomenolojik kavram`,
          secondaryKeywords: [term.nameTr, cat.nameTr, ...aliases],
          synonyms: [term.id.replace(/-/g, ' '), `${term.nameTr} fenomeni`],
          crossLanguageEquivalents: [term.nameEn],
          relatedEntities: [term.categoryId, 'phenomena']
        },
        stats
      ),
      buildRecord(
        {
          id: `phenomena-en-${term.id}`,
          category: 'PSYCHIATRY_AZ',
          language: 'en',
          audience: 'both',
          searchIntent: 'general_informational',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/phenomena/${term.id}`,
          primaryKeyword: `${term.nameEn} phenomena conceptual index`,
          secondaryKeywords: [term.nameEn, cat.nameEn, ...aliases],
          synonyms: [term.id.replace(/-/g, ' '), `${term.nameEn} phenomenology`],
          crossLanguageEquivalents: [term.nameTr],
          relatedEntities: [term.categoryId, 'phenomena']
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `phenomena-${term.id}`,
      cat: 'concepts',
      catLabel: 'Phenomena',
      title: term.nameTr,
      sub: `${cat.nameTr} · ${cat.subtitleTr}`.slice(0, 95),
      badge: 'Geliştiriliyor',
      portal: 'phenomena',
      targetId: term.id,
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms([term.nameTr, term.nameEn, cat.nameTr, ...aliases, term.id])
    });
    searchIndexEn.push({
      id: `phenomena-${term.id}`,
      cat: 'concepts',
      catLabel: 'Phenomena',
      title: term.nameEn,
      sub: `${cat.nameEn} · ${cat.subtitleEn}`.slice(0, 95),
      badge: 'Under Development',
      portal: 'phenomena',
      targetId: term.id,
      approved: false,
      reviewStatus: 'pending_physician_review',
      terms: buildCompactTerms([term.nameEn, term.nameTr, cat.nameEn, ...aliases, term.id])
    });
  }

  // Neuropsychiatry Hub & 96 Clinical Dossiers (12 Domains A-L)
  entityKeywords.push(
    buildRecord(
      {
        id: 'hub-neuropsychiatry-tr',
        category: 'NEUROSCIENCE_PHARMACOLOGY',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/noropsikiyatri`,
        primaryKeyword: 'nöropsikiyatri nöroloji ve psikiyatrinin kesişiminde klinik bilimler',
        secondaryKeywords: [
          'klinik nöropsikiyatri',
          'nörodejeneratif psikiyatri',
          'otoimmün ensefalit psikoz',
          'fonksiyonel nörolojik bozukluk',
          'nörogörüntüleme biyobelirteçleri',
          ...NEUROPSYCHIATRY_CATEGORIES.map((c) => c.nameTr)
        ],
        synonyms: ['noropsikiyatri merkezi', 'beyin davranis klinigi'],
        relatedEntities: NEUROPSYCHIATRY_CATEGORIES.map((c) => c.nameTr)
      },
      stats
    ),
    buildRecord(
      {
        id: 'hub-neuropsychiatry-en',
        category: 'NEUROSCIENCE_PHARMACOLOGY',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        indexingStatus: 'indexable',
        canonicalUrl: `${primaryDomain}/en/neuropsychiatry`,
        primaryKeyword: 'clinical neuropsychiatry intersection of neurology and psychiatry',
        secondaryKeywords: [
          'clinical neuropsychiatry',
          'neurodegenerative neuropsychiatry',
          'autoimmune encephalitis psychosis',
          'functional neurological disorder',
          'neuroimaging biomarkers psychiatry',
          ...NEUROPSYCHIATRY_CATEGORIES.map((c) => c.nameEn)
        ],
        synonyms: ['neuropsychiatry hub', 'brain behavior clinical atlas'],
        relatedEntities: NEUROPSYCHIATRY_CATEGORIES.map((c) => c.nameEn)
      },
      stats
    )
  );

  searchIndexTr.push({
    id: 'portal-neuropsychiatry',
    cat: 'disorders',
    catLabel: 'Nöropsikiyatri',
    title: 'Klinik Nöropsikiyatri — 12 Alan & 96 Başlık',
    sub: 'Nöroloji ve psikiyatrinin kesişiminde klinik bilimler: nörodejenerasyon, otoimmün, hareket, nöbet, FND ve biyobelirteçler.',
    badge: 'Uzmanlık Portalı',
    portal: 'neuropsychiatry',
    approved: true,
    reviewStatus: 'approved',
    terms: buildCompactTerms([
      'noropsikiyatri',
      'neuropsychiatry',
      'demans',
      'epilepsi',
      'parkinson',
      'otoimmun ensefalit',
      'fnd',
      'eeg',
      'mri',
      'pet',
      ...NEUROPSYCHIATRY_CATEGORIES.map((c) => c.nameTr)
    ])
  });

  searchIndexEn.push({
    id: 'portal-neuropsychiatry',
    cat: 'disorders',
    catLabel: 'Neuropsychiatry',
    title: 'Clinical Neuropsychiatry — 12 Domains & 96 Topics',
    sub: 'Clinical sciences at the intersection of neurology and psychiatry: neurodegeneration, stroke, seizures, FND, and biomarkers.',
    badge: 'Portal',
    portal: 'neuropsychiatry',
    approved: true,
    reviewStatus: 'approved',
    terms: buildCompactTerms([
      'neuropsychiatry',
      'neurodegeneration',
      'autoimmune encephalitis',
      'functional neurological disorder',
      'epilepsy psychiatry',
      'neuroimaging biomarkers',
      ...NEUROPSYCHIATRY_CATEGORIES.map((c) => c.nameEn)
    ])
  });

  for (const topic of NEUROPSYCHIATRY_TOPICS) {
    const cat = NEUROPSYCHIATRY_CATEGORY_MAP[topic.categoryId];
    entityKeywords.push(
      buildRecord(
        {
          id: `neuropsych-tr-${topic.id}`,
          category: 'NEUROSCIENCE_PHARMACOLOGY',
          language: 'tr',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/noropsikiyatri/${topic.trSlug}`,
          primaryKeyword: `${topic.titleTr} — Nöropsikiyatri`,
          secondaryKeywords: [
            topic.code,
            cat?.nameTr || 'Nöropsikiyatri',
            topic.subtitleTr,
            topic.icdDsmFramingTr,
            `${topic.titleTr} nöropsikiyatrik değerlendirme`,
            `${topic.titleTr} MRI EEG biyobelirteç`
          ],
          synonyms: [topic.trSlug.replace(/-/g, ' '), `${topic.titleTr} nöropsikiyatri`],
          crossLanguageEquivalents: [topic.titleEn],
          relatedEntities: [cat?.nameTr || 'Nöropsikiyatri', ...topic.references.slice(0, 2)]
        },
        stats
      ),
      buildRecord(
        {
          id: `neuropsych-en-${topic.id}`,
          category: 'NEUROSCIENCE_PHARMACOLOGY',
          language: 'en',
          audience: 'clinician',
          searchIntent: 'physician_clinical_reference',
          indexingStatus: 'indexable',
          canonicalUrl: `${primaryDomain}/en/neuropsychiatry/${topic.enSlug}`,
          primaryKeyword: `${topic.titleEn} — Neuropsychiatry`,
          secondaryKeywords: [
            topic.code,
            cat?.nameEn || 'Neuropsychiatry',
            topic.subtitleEn,
            topic.icdDsmFramingEn,
            `${topic.titleEn} neuropsychiatric evaluation`,
            `${topic.titleEn} neuroimaging EEG workup`
          ],
          synonyms: [topic.enSlug.replace(/-/g, ' '), `${topic.titleEn} clinical dossier`],
          crossLanguageEquivalents: [topic.titleTr],
          relatedEntities: [cat?.nameEn || 'Neuropsychiatry', ...topic.references.slice(0, 2)]
        },
        stats
      )
    );

    searchIndexTr.push({
      id: `neuropsych-${topic.id}`,
      cat: 'disorders',
      catLabel: 'Nöropsikiyatri',
      title: topic.titleTr,
      sub: topic.subtitleTr.slice(0, 95),
      badge: topic.code,
      portal: 'neuropsychiatry',
      targetId: topic.trSlug,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([
        topic.code,
        topic.titleTr,
        topic.titleEn,
        topic.subtitleTr,
        topic.icdDsmFramingTr,
        cat?.nameTr || ''
      ])
    });

    searchIndexEn.push({
      id: `neuropsych-${topic.id}`,
      cat: 'disorders',
      catLabel: 'Neuropsychiatry',
      title: topic.titleEn,
      sub: topic.subtitleEn.slice(0, 95),
      badge: topic.code,
      portal: 'neuropsychiatry',
      targetId: topic.enSlug,
      approved: true,
      reviewStatus: 'approved',
      terms: buildCompactTerms([
        topic.code,
        topic.titleEn,
        topic.subtitleEn,
        topic.icdDsmFramingEn,
        cat?.nameEn || ''
      ])
    });
  }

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

  // Audit every entity destination & cluster mapping against actual route resolution
  const urlEntityCounts = new Map<string, number>();
  for (const entity of entityKeywords) {
    const rawPath = entity.canonicalUrl.replace(primaryDomain, '') || '/';
    const cleanPath = rawPath.split('?')[0] || '/';
    urlEntityCounts.set(cleanPath, (urlEntityCounts.get(cleanPath) || 0) + 1);
  }

  const destinationCounts = {
    published_indexable: 0,
    shared_canonical: 0,
    internal_search_alias: Object.keys(INTERNAL_SEARCH_SYNONYM_MAP).length,
    unreviewed_draft_noindex: 0,
    missing_or_invalid_destination: 0
  };
  const missingDestinations: Array<{ id: string; url: string; reason: string }> = [];

  for (const entity of entityKeywords) {
    const rawPath = entity.canonicalUrl.replace(primaryDomain, '') || '/';
    const hasQuery = rawPath.includes('?');
    const cleanPath = rawPath.split('?')[0] || '/';
    const resolved = resolveRouteFromPath(cleanPath);

    if (!resolved || resolved.isNotFound) {
      destinationCounts.missing_or_invalid_destination += 1;
      missingDestinations.push({
        id: entity.id,
        url: entity.canonicalUrl,
        reason: 'Route resolved to 404 / isNotFound'
      });
      continue;
    }

    const routeNoIndex = isNoIndexRoute(resolved);
    if (entity.indexingStatus === 'noindex_reference' || routeNoIndex) {
      destinationCounts.unreviewed_draft_noindex += 1;
      continue;
    }

    const sharedUsageCount = urlEntityCounts.get(cleanPath) || 1;
    if (hasQuery || sharedUsageCount > 1) {
      destinationCounts.shared_canonical += 1;
    } else {
      destinationCounts.published_indexable += 1;
    }
  }

  // Compute aggregated metrics per category & language
  const coverageByCategory = ALL_CATEGORIES.map(cat => ({
    category: cat,
    entitiesTr: stats.entityCountsByCategory[cat].tr,
    entitiesEn: stats.entityCountsByCategory[cat].en,
    uniqueQueries: stats.categoryUniqueQueries[cat].size
  }));

  const destinationAudit = {
    counts: destinationCounts,
    missingDestinations
  };

  // Build-time Keyword Cannibalization, Intent Collision & Mapping Integrity Audit
  const primaryIntentBuckets = new Map<
    string,
    { language: 'tr' | 'en'; primaryNorm: string; urls: Set<string>; ids: string[] }
  >();
  for (const entity of entityKeywords) {
    if (entity.indexingStatus !== 'indexable') continue;
    const pNorm = normalizeSearchText(entity.primaryKeyword);
    if (!pNorm) continue;
    const cleanUrl = entity.canonicalUrl.split('?')[0];
    const bucketKey = `${entity.language}:${pNorm}`;
    const existing = primaryIntentBuckets.get(bucketKey) || {
      language: entity.language,
      primaryNorm: pNorm,
      urls: new Set<string>(),
      ids: []
    };
    existing.urls.add(cleanUrl);
    existing.ids.push(entity.id);
    primaryIntentBuckets.set(bucketKey, existing);
  }

  const primaryKeywordCollisions: Array<{
    language: 'tr' | 'en';
    primaryKeywordNorm: string;
    canonicalUrls: string[];
    entityIds: string[];
  }> = [];
  for (const bucket of primaryIntentBuckets.values()) {
    if (bucket.urls.size > 1) {
      primaryKeywordCollisions.push({
        language: bucket.language,
        primaryKeywordNorm: bucket.primaryNorm,
        canonicalUrls: Array.from(bucket.urls),
        entityIds: bucket.ids
      });
    }
  }

  const invalidClusterPaths: string[] = [];
  for (const cluster of CORE_SEO_KEYWORD_CLUSTERS) {
    const resolved = resolveRouteFromPath(cluster.canonicalPath);
    if (!resolved || resolved.isNotFound) {
      invalidClusterPaths.push(`${cluster.id}:${cluster.canonicalPath}`);
    }
  }

  const invalidConversationalPaths: string[] = [];
  for (const conv of CONVERSATIONAL_QUERY_MAPPINGS) {
    const rTr = resolveRouteFromPath(conv.canonicalTr.split('?')[0]);
    const rEn = resolveRouteFromPath(conv.canonicalEn.split('?')[0]);
    if (!rTr || rTr.isNotFound) invalidConversationalPaths.push(`${conv.id}:tr:${conv.canonicalTr}`);
    if (!rEn || rEn.isNotFound) invalidConversationalPaths.push(`${conv.id}:en:${conv.canonicalEn}`);
  }

  const allNormalizedQueriesSet = new Set<string>([
    ...stats.languageUniqueQueries.tr,
    ...stats.languageUniqueQueries.en,
    ...stats.languageUniqueQueries.enGb
  ]);
  const searchConsoleOpportunities = loadLocalGscAnalysis(process.cwd(), allNormalizedQueriesSet);

  const editorialPendingReviewCount = [...searchIndexTr, ...searchIndexEn].filter(
    (entry) => entry.reviewStatus === 'pending_physician_review'
  ).length / 2;

  // Build-time Intent-Collision & Semantic Hygiene Audit (Engine 6.0)
  const secondaryPhraseUrls = new Map<string, { term: string; lang: 'tr' | 'en'; urls: Set<string>; ids: string[] }>();
  let crossLanguageLeakCount = 0;
  let collapsedSpacingDefectCount = 0;
  let oversizedKeywordCount = 0;
  let bareDisorderSynonymOnSymptomCount = 0;
  let conjunctionFragmentCount = 0;
  let copulaAgreementDefectCount = 0;

  const disorderExactNamesNorm = new Set<string>();
  for (const d of DISORDERS_DATA) {
    const enLoc = getLocalizedDisorder(d, 'en');
    const enName = enLoc.name || ENGLISH_DISORDER_NAMES[d.id]?.name || d.name;
    for (const nm of [d.name, enName]) {
      const clean = nm.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
      const norm = normalizeSearchText(clean);
      if (norm && norm.length >= 6) disorderExactNamesNorm.add(norm);
    }
  }

  for (const entity of entityKeywords) {
    const cleanUrl = entity.canonicalUrl.split('?')[0];
    const allPublicTerms = [entity.primaryKeyword, ...entity.secondaryKeywords, ...entity.synonyms];
    for (const term of allPublicTerms) {
      if (/SınırdaKişilik|SanrılıBozukluk/.test(term)) {
        collapsedSpacingDefectCount += 1;
      }
      if (/^(?:and|or|ve|veya)\s+.+\b(?:differential diagnosis|ayırıcı tanı)$/i.test(term)) {
        conjunctionFragmentCount += 1;
      }
      if (entity.language === 'en') {
        const withoutLoanwords = term.replace(/Fagerström|Sjögren|Klüver|Ménière|Müller/gi, '');
        if (/[çğıöşüÇĞİÖŞÜ]/.test(withoutLoanwords)) {
          crossLanguageLeakCount += 1;
        }
      }
      if (term.length > 280 && term !== entity.primaryKeyword) {
        oversizedKeywordCount += 1;
      }
    }
    if (entity.language === 'en') {
      for (const q of entity.naturalLanguageQuestions || []) {
        const qNoParens = q.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
        if (/\bHow is\b.*\b(?:Disorders|Hallucinations|Changes|Conditions|Syndromes|Effects|Symptoms)\b|\bHow is\b[^?]*\s&\s/i.test(qNoParens)) {
          copulaAgreementDefectCount += 1;
        }
      }
    }
    if (entity.category === 'PSYCHIATRY_AZ') {
      for (const syn of entity.synonyms) {
        if (disorderExactNamesNorm.has(normalizeSearchText(syn))) {
          bareDisorderSynonymOnSymptomCount += 1;
        }
      }
    }
    if (entity.indexingStatus !== 'indexable') continue;
    for (const term of [...entity.secondaryKeywords, ...entity.synonyms]) {
      const norm = normalizeSearchText(term);
      if (!norm || norm.length < 4) continue;
      const bKey = `${entity.language}:${norm}`;
      const bucket = secondaryPhraseUrls.get(bKey) || {
        term,
        lang: entity.language,
        urls: new Set<string>(),
        ids: []
      };
      bucket.urls.add(cleanUrl);
      if (bucket.ids.length < 12) bucket.ids.push(entity.id);
      secondaryPhraseUrls.set(bKey, bucket);
    }
  }

  const allHighOverlap = Array.from(secondaryPhraseUrls.values())
    .filter(b => b.urls.size >= 8)
    .sort((a, b) => b.urls.size - a.urls.size)
    .map(b => ({
      language: b.lang,
      term: b.term,
      distinctUrlCount: b.urls.size,
      sampleUrls: Array.from(b.urls).slice(0, 6),
      sampleIds: b.ids.slice(0, 6)
    }));

  const highOverlapSecondaryTerms = allHighOverlap.slice(0, 40);

  const intentCollisionAudit = {
    status:
      primaryKeywordCollisions.length === 0 &&
      bareDisorderSynonymOnSymptomCount === 0 &&
      collapsedSpacingDefectCount === 0
        ? 'PASS'
        : 'WARN',
    primaryKeywordCollisionCount: primaryKeywordCollisions.length,
    bareDisorderSynonymOnSymptomCount,
    highOverlapSecondaryTermCount: allHighOverlap.length,
    highOverlapSecondaryTerms
  };

  const semanticQualityAudit = {
    status:
      collapsedSpacingDefectCount === 0 &&
      crossLanguageLeakCount === 0 &&
      oversizedKeywordCount === 0 &&
      bareDisorderSynonymOnSymptomCount === 0 &&
      conjunctionFragmentCount === 0 &&
      copulaAgreementDefectCount === 0
        ? 'PASS'
        : 'WARN',
    collapsedSpacingDefectCount,
    crossLanguageLeakCount,
    oversizedKeywordCount,
    conjunctionFragmentCount,
    copulaAgreementDefectCount,
    rejectedLowQualityCandidates: stats.rejectedLowQualityCandidates,
    boilerplateFilteredCount: stats.boilerplateFilteredCount,
    movedCrossLanguageToEquivalents: stats.movedCrossLanguageToEquivalents,
    collapsedParenFixes: stats.collapsedParenFixes,
    rejectedSamples: stats.rejectedSamples
  };

  const cannibalizationAudit = {
    status:
      primaryKeywordCollisions.length === 0 &&
      invalidClusterPaths.length === 0 &&
      invalidConversationalPaths.length === 0
        ? 'PASS'
        : 'WARN',
    primaryKeywordCollisionCount: primaryKeywordCollisions.length,
    primaryKeywordCollisions: primaryKeywordCollisions.slice(0, 25),
    invalidClusterPaths,
    invalidConversationalPaths
  };

  const summary = {
    categoriesCovered: coverageByCategory.filter(c => c.entitiesTr + c.entitiesEn > 0).length,
    totalCategoriesTarget: 15,
    coreStrategicClusters: CORE_SEO_KEYWORD_CLUSTERS.length,
    conversationalQueryGroups: CONVERSATIONAL_QUERY_MAPPINGS.length,
    entityKeywordEntries: entityKeywords.length,
    internalSearchSynonymKeys: Object.keys(INTERNAL_SEARCH_SYNONYM_MAP).length,
    totalCandidatesGenerated: stats.totalCandidates,
    uniqueMappedQueries: stats.globalUniqueQueries.size,
    distinctSearchIntents: stats.distinctIntentKeys.size,
    duplicatesRemoved: stats.duplicatesRemoved,
    editorialPendingReviewCount,
    measuredDemandAvailable: searchConsoleOpportunities.measuredDemandAvailable,
    coverageByLanguage: {
      tr: stats.languageUniqueQueries.tr.size,
      enUsAndCanonical: stats.languageUniqueQueries.en.size,
      enGbVariants: stats.languageUniqueQueries.enGb.size
    },
    coverageByCategory,
    contentGapsCount: contentGaps.length,
    supplementalSearchIndexEntriesTr: searchIndexTr.length,
    supplementalSearchIndexEntriesEn: searchIndexEn.length,
    destinationAudit: destinationCounts,
    cannibalizationAuditStatus: cannibalizationAudit.status,
    primaryKeywordCollisionCount: cannibalizationAudit.primaryKeywordCollisionCount,
    semanticQualityStatus: semanticQualityAudit.status,
    rejectedLowQualityCandidates: stats.rejectedLowQualityCandidates,
    crossLanguageLeakCount
  };

  const registryPayload = {
    generatedAt,
    engineVersion: '4.0-global-intelligence',
    seoEngine5Revision: '6.0-zero-loss-recovery',
    brand: {
      primaryName: 'TRPsikiyatri',
      canonicalDomain: primaryDomain,
      developmentIdentity: 'TRPsych Labs',
      editor: 'Dr. Mehmet Doğuş Sönmez',
      legitimateAlternateNames: ['TR Psikiyatri', 'psikiyatri.io', 'trpsikiyatri.com', 'TRPsych Labs'],
      note: 'Zero search volumes, keyword difficulties, unverified brand aliases, or ranking estimates are fabricated in this registry.'
    },
    summary,
    destinationAudit,
    cannibalizationAudit,
    intentCollisionAudit,
    semanticQualityAudit,
    searchConsoleOpportunities,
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
