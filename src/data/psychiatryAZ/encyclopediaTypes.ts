import { CommonSymptomTerm, PsychiatryAZCategory, PsychiatryAZEntryType } from '../commonSymptomsData';
import { AppLanguage } from '../../types';

export type ScientificTermStatus =
  | 'dsm_icd_construct'
  | 'clinical_phenomenon'
  | 'neuroscience_concept'
  | 'research_concept'
  | 'psychodynamic_model'
  | 'cognitive_behavioral_construct'
  | 'popular_lay_term';

export type EditorialReviewStatus = 'editorial_draft_unreviewed' | 'physician_reviewed';

export interface ExpandedAZEntry {
  slug: string;
  enSlug: string;
  labelTr: string;
  labelEn: string;
  medicalTermTr: string;
  englishTerm: string;
  category: PsychiatryAZCategory;
  entryType: PsychiatryAZEntryType;
  clinicalStatus: ScientificTermStatus;
  editorialReviewStatus: EditorialReviewStatus;
  clinicalReviewedAt?: string | null;
  reviewedContentHash?: string | null;
  reviewerIdOrRole?: string | null;
  laySynonymsTr: string[];
  laySynonymsEn: string[];
  seoTitleTr: string;
  seoTitleEn: string;
  seoDescriptionTr: string;
  seoDescriptionEn: string;
  shortAnswerTr: string;
  shortAnswerEn: string;
  professionalExplanationTr: string;
  professionalExplanationEn: string;
  keySignsTr: string[];
  keySignsEn: string[];
  dailyLifeExamplesTr: string[];
  dailyLifeExamplesEn: string[];
  clinicalFeaturesTr: string[];
  clinicalFeaturesEn: string[];
  comparisonWithSimilarTr: string;
  comparisonWithSimilarEn: string;
  associatedConditionsTr: {
    psychiatric: string[];
    medicalNeuroDrug: string[];
    nonPathological?: string[];
  };
  associatedConditionsEn: {
    psychiatric: string[];
    medicalNeuroDrug: string[];
    nonPathological?: string[];
  };
  mechanismsAndModelsTr: string;
  mechanismsAndModelsEn: string;
  evaluationProcessTr: string;
  evaluationProcessEn: string;
  whenToSeekHelpTr: string;
  whenToSeekHelpEn: string;
  emergencySignsTr?: string[];
  emergencySignsEn?: string[];
  searchQueriesTr: string[];
  searchQueriesEn: string[];
  targetDisorderKey: string;
  targetLabelTr: string;
  targetLabelEn: string;
  relatedSlugs: string[];
  relatedDisorderIds?: string[];
  relatedMedicationIds?: string[];
  relatedLabModule?: 'synapse' | 'dopamine' | 'fear' | 'plasticity' | 'circadian';
  references: string[];
}

export interface HydratedEncyclopediaTerm extends CommonSymptomTerm {
  enSlug: string;
  clinicalStatus: ScientificTermStatus;
  editorialReviewStatus: EditorialReviewStatus;
  isExpandedDraft: boolean;
  professionalExplanation: string;
  mechanismsAndModels: string;
  searchQueries: string[];
  relatedDisorderIds?: string[];
  relatedMedicationIds?: string[];
  relatedLabModule?: 'synapse' | 'dopamine' | 'fear' | 'plasticity' | 'circadian';
  englishLabel: string;
  englishShortAnswer: string;
  englishKeySigns: string[];
  englishDailyLifeExamples: string[];
  englishClinicalFeatures: string[];
  englishComparisonWithSimilar: string;
  englishAssociatedConditions: {
    psychiatric: string[];
    medicalNeuroDrug: string[];
    nonPathological?: string[];
  };
  englishEvaluationProcess: string;
  englishWhenToSeekHelp: string;
  englishEmergencySigns?: string[];
  englishLaySynonyms: string[];
  englishTargetLabel: string;
  englishProfessionalExplanation: string;
  englishMechanismsAndModels: string;
}

export interface CompactAZInput {
  slug: string;
  enSlug: string;
  category: PsychiatryAZCategory;
  entryType: PsychiatryAZEntryType;
  clinicalStatus: ScientificTermStatus;
  medicalTermTr: string;
  englishTerm: string;
  labelTr?: string;
  labelEn?: string;
  synonymsTr: string[];
  synonymsEn: string[];
  shortTr: string;
  shortEn: string;
  profTr: string;
  profEn: string;
  signsTr: string[];
  signsEn: string[];
  exampleTr: string;
  exampleEn: string;
  diffTr: string;
  diffEn: string;
  psychTr: string[];
  psychEn: string[];
  medTr: string[];
  medEn: string[];
  nonPathTr?: string[];
  nonPathEn?: string[];
  mechTr: string;
  mechEn: string;
  searchTr: string[];
  searchEn: string[];
  disorderKey: string;
  targetLabelTr?: string;
  targetLabelEn?: string;
  relatedSlugs: string[];
  relatedDisorderIds?: string[];
  relatedMedicationIds?: string[];
  relatedLabModule?: 'synapse' | 'dopamine' | 'fear' | 'plasticity' | 'circadian';
  refs: string[];
  emergencyTr?: string[];
  emergencyEn?: string[];
  evalTr?: string;
  evalEn?: string;
  seekTr?: string;
  seekEn?: string;
}

const DEFAULT_TARGET_LABELS: Record<string, { tr: string; en: string }> = {
  depression: { tr: 'Depresyon Rehberi', en: 'Depression Guide' },
  anxiety: { tr: 'Anksiyete Rehberi', en: 'Anxiety Disorders Guide' },
  panic: { tr: 'Panik Bozukluk Rehberi', en: 'Panic Disorder Guide' },
  bipolar: { tr: 'Bipolar Bozukluk Rehberi', en: 'Bipolar Disorder Guide' },
  ocd: { tr: 'OKB Rehberi', en: 'OCD Guide' },
  adhd: { tr: 'DEHB Rehberi', en: 'ADHD Guide' },
  ptsd: { tr: 'TSSB & Travma Rehberi', en: 'PTSD & Trauma Guide' },
  social_anxiety: { tr: 'Sosyal Kaygı Rehberi', en: 'Social Anxiety Guide' },
  insomnia: { tr: 'Uyku Bozuklukları Rehberi', en: 'Insomnia & Sleep Guide' },
  somatization: { tr: 'Somatik Belirti Rehberi', en: 'Somatic Symptom Guide' },
  schizophrenia: { tr: 'Psikoz & Şizofreni Rehberi', en: 'Psychosis & Schizophrenia Guide' },
  eating_disorders: { tr: 'Yeme Bozuklukları Rehberi', en: 'Eating Disorders Guide' },
  burnout: { tr: 'Tükenmişlik & Stres Rehberi', en: 'Burnout & Stress Guide' },
  addiction: { tr: 'Bağımlılık Rehberi', en: 'Addiction & Recovery Guide' },
  grief: { tr: 'Yas & Kayıp Rehberi', en: 'Grief & Loss Guide' },
  borderline: { tr: 'Borderline Kişilik Rehberi', en: 'Borderline Personality Guide' },
  specific_phobia: { tr: 'Özgül Fobi Rehberi', en: 'Specific Phobia Guide' },
  agoraphobia: { tr: 'Agorafobi Rehberi', en: 'Agoraphobia Guide' },
  postpartum: { tr: 'Doğum Sonrası Ruh Sağlığı Rehberi', en: 'Perinatal Mental Health Guide' },
  pmdd: { tr: 'PMDB (PMDD) Rehberi', en: 'PMDD Guide' },
  dissociative: { tr: 'Dissosiyasyon Rehberi', en: 'Dissociative Disorders Guide' },
  bdd: { tr: 'Beden Dismorfik Bozukluk Rehberi', en: 'Body Dysmorphic Disorder Guide' },
  trichotillomania: { tr: 'Trikotillomani & BFRB Rehberi', en: 'Trichotillomania & BFRB Guide' },
  dementia: { tr: 'Nörobilişsel & Demans Rehberi', en: 'Neurocognitive & Dementia Guide' },
  autism: { tr: 'Otizm Spektrum Rehberi', en: 'Autism Spectrum Guide' },
  'acil-durumlar': { tr: 'Acil Kriz Destek Rehberi', en: 'Emergency Crisis Support' }
};

function formatEnglishEncyclopediaLabel(englishTerm: string): string {
  const t = (englishTerm || '').trim();
  if (!t) return '';
  if (/^why\s+bipolar\s+ii\s+hypomania\s+is\s+often\s+missed$/i.test(t)) {
    return 'Why Is Bipolar II Hypomania Often Missed?';
  }
  if (/^(why|how|when|what)\b/i.test(t)) {
    return t.endsWith('?') ? t : `${t}?`;
  }

  const core = t.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const mainClause = core.split(/\s*[:—]\s*/)[0].trim();
  const headBeforePrep = mainClause.split(/\s+(?:in|of|for|with|during|beyond|under|on|after|before)\s+/i)[0].trim();

  const pluralLastWordRe =
    /\b(features|experiences|thoughts|symptoms|behaviors|behaviours|hallucinations|associations|boundaries|triggers|flags|defenses|defences|distortions|limits|options|factors|domains|determinants|pathways|antipsychotics|syndromes|outbursts|effects|mannerisms|disorders|terrors|compulsions|medications|drugs|studies|trials|scales|criteria|myths|mimics|strategies|concepts|models|dementias)\s*$/i;

  const explicitPluralSubjects = [
    'Four Major Dopamine Pathways',
    'Neuropsychiatric Effects of Chronic Sleep Deprivation',
    'Social Determinants of Mental Health',
    'NREM Disorders of Arousal',
    'Medical Red Flags Mimicking Psychiatric Illness',
    'Non-Psychiatric Medications Causing Psychiatric Symptoms',
    'Glutamate & GABA',
    'Oxytocin & Vasopressin',
    'Chorea & Myoclonus',
    'Micropsia, Macropsia & Metamorphopsia',
    'Long-Term Potentiation (LTP) & Long-Term Depression (LTD)',
    'NNT (Number Needed to Treat) & NNH (Number Needed to Harm)',
    'Odds Ratio (OR), Risk Ratio (RR) & Hazard Ratio (HR)',
    'Automatic Obedience & Mitgehen'
  ];

  if (explicitPluralSubjects.some((prefix) => t.startsWith(prefix))) {
    if (
      t.startsWith('Four Major Dopamine Pathways') ||
      t.startsWith('Neuropsychiatric Effects of Chronic Sleep Deprivation')
    ) {
      return `What are the ${t}?`;
    }
    return `What are ${t}?`;
  }

  if (/\s+vs\.?\s+/i.test(core)) {
    const rhs = core.split(/\s+vs\.?\s+/i).slice(-1)[0].trim();
    if (pluralLastWordRe.test(rhs)) {
      return `What are ${t}?`;
    }
    return `What is ${t}?`;
  }

  if (pluralLastWordRe.test(headBeforePrep)) {
    return `What are ${t}?`;
  }

  return `What is ${t}?`;
}

function buildVariedSeoTitleTr(input: CompactAZInput): string {
  const term = input.medicalTermTr.trim();
  if (/\bvs\.?\b|farkı|ayrımı|karşılaştırması/i.test(term)) {
    return `${term} — Klinik Ayrım ve Değerlendirme | TRPsikiyatri`;
  }
  switch (input.clinicalStatus) {
    case 'popular_lay_term':
      return `${term}: Bilimsel Karşılığı ve Klinik Çerçeve | TRPsikiyatri`;
    case 'psychodynamic_model':
      return `${term} — Psikodinamik Kuram ve Kavram | TRPsikiyatri`;
    case 'neuroscience_concept':
      return `${term} — Nörobilim ve Beyin Mekanizması | TRPsikiyatri`;
    case 'research_concept':
      return `${term} — Kanıt ve Metodoloji Rehberi | TRPsikiyatri`;
    case 'cognitive_behavioral_construct':
      return `${term} — Bilişsel ve Davranışçı Yaklaşım | TRPsikiyatri`;
    default:
      break;
  }
  if (input.entryType === 'treatment') {
    return `${term}: Klinik Kullanım ve Güvenlik | TRPsikiyatri`;
  }
  if (input.entryType === 'syndrome') {
    return `${term}: Tanı Ölçütleri ve Klinik Seyir | TRPsikiyatri`;
  }
  if (input.entryType === 'symptom') {
    return `${term} Nedir? Belirtileri ve Nedenleri | TRPsikiyatri`;
  }
  return `${term}: Klinik Tanım ve Değerlendirme | TRPsikiyatri`;
}

function buildVariedSeoTitleEn(input: CompactAZInput): string {
  const term = input.englishTerm.trim();
  if (/\bvs\.?\b|difference|compared/i.test(term)) {
    return `${term} | Clinical Differential | TRPsikiyatri`;
  }
  switch (input.clinicalStatus) {
    case 'popular_lay_term':
      return `${term} | Clinical Context | TRPsikiyatri`;
    case 'psychodynamic_model':
      return `${term} | Psychodynamic Theory | TRPsikiyatri`;
    case 'neuroscience_concept':
      return `${term} | Clinical Neuroscience | TRPsikiyatri`;
    case 'research_concept':
      return `${term} | Evidence & Research Methods | TRPsikiyatri`;
    case 'cognitive_behavioral_construct':
      return `${term} | CBT & Psychotherapy | TRPsikiyatri`;
    default:
      break;
  }
  if (input.entryType === 'treatment') {
    return `${term} | Clinical Care & Safety | TRPsikiyatri`;
  }
  if (input.entryType === 'syndrome') {
    return `${term} | Clinical Syndrome Guide | TRPsikiyatri`;
  }
  return `${term} | Clinical Psychiatry Reference | TRPsikiyatri`;
}

function buildCompleteSeoDescription(raw: string, maxLen = 175): string {
  const clean = (raw || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const ensured = /[.!?]$/.test(clean) ? clean : `${clean}.`;
  if (ensured.length <= maxLen) return ensured;

  const sentences: string[] = [];
  let start = 0;
  for (let i = 0; i < ensured.length; i++) {
    const ch = ensured[i];
    if ((ch === '.' || ch === '!' || ch === '?') && (i === ensured.length - 1 || /\s/.test(ensured[i + 1]))) {
      const before = ensured.slice(Math.max(0, i - 6), i + 1).toLowerCase();
      if (/\d\.$/.test(before) || /(örn|vb|vs|dr|prof|e\.g|i\.e|et al|etc|no|fig|u\.s)\.$/.test(before)) {
        continue;
      }
      sentences.push(ensured.slice(start, i + 1).trim());
      start = i + 1;
      while (start < ensured.length && /\s/.test(ensured[start])) start++;
    }
  }
  if (sentences.length === 0) sentences.push(ensured);

  if (sentences[0].length <= maxLen) {
    let out = sentences[0];
    for (let j = 1; j < sentences.length; j++) {
      if ((`${out} ${sentences[j]}`).length <= maxLen) {
        out = `${out} ${sentences[j]}`;
      } else {
        break;
      }
    }
    return out;
  }

  const noParens = sentences[0]
    .replace(/\s*\([^)]{8,}\)/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .trim();
  if (noParens.length <= maxLen && noParens.length >= 60) {
    return /[.!?]$/.test(noParens) ? noParens : `${noParens}.`;
  }

  for (const sep of ['; ', ' — ', '—', ': ']) {
    const idx = sentences[0].indexOf(sep);
    if (idx >= 75 && idx <= maxLen - 1) {
      const prefix = sentences[0].slice(0, idx).replace(/[,;:\s—-]+$/, '').trim();
      if (prefix.length >= 75) {
        return /[.!?]$/.test(prefix) ? prefix : `${prefix}.`;
      }
    }
  }

  return sentences[0];
}

export function buildCompactAZEntry(input: CompactAZInput): ExpandedAZEntry {
  const labelTr = input.labelTr || `${input.medicalTermTr} nedir?`;
  const labelEn = input.labelEn || formatEnglishEncyclopediaLabel(input.englishTerm);
  const targetMeta = DEFAULT_TARGET_LABELS[input.disorderKey] || {
    tr: 'İlgili Klinik Rehber',
    en: 'Related Clinical Guide'
  };

  return {
    slug: input.slug,
    enSlug: input.enSlug,
    labelTr,
    labelEn,
    medicalTermTr: input.medicalTermTr,
    englishTerm: input.englishTerm,
    category: input.category,
    entryType: input.entryType,
    clinicalStatus: input.clinicalStatus,
    editorialReviewStatus: 'editorial_draft_unreviewed',
    laySynonymsTr: input.synonymsTr,
    laySynonymsEn: input.synonymsEn,
    seoTitleTr: buildVariedSeoTitleTr(input),
    seoTitleEn: buildVariedSeoTitleEn(input),
    seoDescriptionTr: buildCompleteSeoDescription(input.shortTr),
    seoDescriptionEn: buildCompleteSeoDescription(input.shortEn),
    shortAnswerTr: input.shortTr,
    shortAnswerEn: input.shortEn,
    professionalExplanationTr: input.profTr,
    professionalExplanationEn: input.profEn,
    keySignsTr: input.signsTr,
    keySignsEn: input.signsEn,
    dailyLifeExamplesTr: [input.exampleTr],
    dailyLifeExamplesEn: [input.exampleEn],
    clinicalFeaturesTr: [...input.signsTr, input.profTr],
    clinicalFeaturesEn: [...input.signsEn, input.profEn],
    comparisonWithSimilarTr: input.diffTr,
    comparisonWithSimilarEn: input.diffEn,
    associatedConditionsTr: {
      psychiatric: input.psychTr,
      medicalNeuroDrug: input.medTr,
      nonPathological: input.nonPathTr
    },
    associatedConditionsEn: {
      psychiatric: input.psychEn,
      medicalNeuroDrug: input.medEn,
      nonPathological: input.nonPathEn
    },
    mechanismsAndModelsTr: input.mechTr,
    mechanismsAndModelsEn: input.mechEn,
    evaluationProcessTr:
      input.evalTr ||
      'Klinisyen belirti süresi, işlevsellik düzeyi, eşlik eden tıbbi/farmakolojik nedenler ve ayırıcı tanıyı yapılandırılmış görüşme ile değerlendirir.',
    evaluationProcessEn:
      input.evalEn ||
      'A clinician evaluates symptom duration, functional impairment, medical/medication contributors, and differential diagnoses via structured interview.',
    whenToSeekHelpTr:
      input.seekTr ||
      'Belirtiler haftalarca sürüyor, günlük işlevselliği bozuyor veya güvenlik kaygısı oluşturuyorsa psikiyatri doktoruna başvurulmalıdır.',
    whenToSeekHelpEn:
      input.seekEn ||
      'Seek psychiatric evaluation if symptoms persist for weeks, impair daily functioning, or raise safety concerns.',
    emergencySignsTr: input.emergencyTr,
    emergencySignsEn: input.emergencyEn,
    searchQueriesTr: input.searchTr,
    searchQueriesEn: input.searchEn,
    targetDisorderKey: input.disorderKey,
    targetLabelTr: input.targetLabelTr || targetMeta.tr,
    targetLabelEn: input.targetLabelEn || targetMeta.en,
    relatedSlugs: input.relatedSlugs,
    relatedDisorderIds: input.relatedDisorderIds,
    relatedMedicationIds: input.relatedMedicationIds,
    relatedLabModule: input.relatedLabModule,
    references: input.refs
  };
}

export function hydrateExpandedEntry(entry: ExpandedAZEntry, lang: AppLanguage): HydratedEncyclopediaTerm {
  const isEn = lang === 'en';
  return {
    slug: entry.slug,
    enSlug: entry.enSlug,
    label: isEn ? entry.labelEn : entry.labelTr,
    medicalTerm: entry.medicalTermTr,
    englishTerm: entry.englishTerm,
    category: entry.category,
    entryType: entry.entryType,
    clinicalStatus: entry.clinicalStatus,
    editorialReviewStatus: entry.editorialReviewStatus,
    isExpandedDraft: entry.editorialReviewStatus !== 'physician_reviewed',
    laySynonyms: isEn ? entry.laySynonymsEn : entry.laySynonymsTr,
    seoTitle: isEn ? entry.seoTitleEn : entry.seoTitleTr,
    seoDescription: isEn ? entry.seoDescriptionEn : entry.seoDescriptionTr,
    shortAnswer: isEn ? entry.shortAnswerEn : entry.shortAnswerTr,
    professionalExplanation: isEn ? entry.professionalExplanationEn : entry.professionalExplanationTr,
    keySigns: isEn ? entry.keySignsEn : entry.keySignsTr,
    dailyLifeExamples: isEn ? entry.dailyLifeExamplesEn : entry.dailyLifeExamplesTr,
    clinicalFeatures: isEn ? entry.clinicalFeaturesEn : entry.clinicalFeaturesTr,
    associatedConditions: isEn ? entry.associatedConditionsEn : entry.associatedConditionsTr,
    comparisonWithSimilar: isEn ? entry.comparisonWithSimilarEn : entry.comparisonWithSimilarTr,
    evaluationProcess: isEn ? entry.evaluationProcessEn : entry.evaluationProcessTr,
    whenToSeekHelp: isEn ? entry.whenToSeekHelpEn : entry.whenToSeekHelpTr,
    emergencySigns: isEn ? entry.emergencySignsEn : entry.emergencySignsTr,
    relatedSlugs: entry.relatedSlugs,
    relatedDisorderIds: entry.relatedDisorderIds,
    relatedMedicationIds: entry.relatedMedicationIds,
    relatedLabModule: entry.relatedLabModule,
    targetDisorderKey: entry.targetDisorderKey,
    targetLabel: isEn ? entry.targetLabelEn : entry.targetLabelTr,
    references: entry.references,
    mechanismsAndModels: isEn ? entry.mechanismsAndModelsEn : entry.mechanismsAndModelsTr,
    searchQueries: isEn ? entry.searchQueriesEn : entry.searchQueriesTr,
    englishLabel: entry.labelEn,
    englishShortAnswer: entry.shortAnswerEn,
    englishKeySigns: entry.keySignsEn,
    englishDailyLifeExamples: entry.dailyLifeExamplesEn,
    englishClinicalFeatures: entry.clinicalFeaturesEn,
    englishComparisonWithSimilar: entry.comparisonWithSimilarEn,
    englishAssociatedConditions: entry.associatedConditionsEn,
    englishEvaluationProcess: entry.evaluationProcessEn,
    englishWhenToSeekHelp: entry.whenToSeekHelpEn,
    englishEmergencySigns: entry.emergencySignsEn,
    englishLaySynonyms: entry.laySynonymsEn,
    englishTargetLabel: entry.targetLabelEn,
    englishProfessionalExplanation: entry.professionalExplanationEn,
    englishMechanismsAndModels: entry.mechanismsAndModelsEn
  };
}
