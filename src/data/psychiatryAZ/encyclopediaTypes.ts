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

export function buildCompactAZEntry(input: CompactAZInput): ExpandedAZEntry {
  const labelTr = input.labelTr || `${input.medicalTermTr} nedir?`;
  const labelEn = input.labelEn || `What is ${input.englishTerm}?`;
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
    seoTitleTr: `${input.medicalTermTr} Nedir? Bilimsel Çerçeve | TRPsikiyatri`,
    seoTitleEn: `${input.englishTerm} | Psychiatry Encyclopedia | TRPsikiyatri`,
    seoDescriptionTr: input.shortTr.slice(0, 155),
    seoDescriptionEn: input.shortEn.slice(0, 155),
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
