export type NavSection = 
  | 'tables'        // 1. Tablolar & Hızlı Araçlar
  | 'assessment'    // 2. Değerlendirme & MSE
  | 'scales'        // 3. Klinik Ölçekler (Müstakil Ana Sekme)
  | 'disorders'     // 4. Tanılar
  | 'treatments'    // 5. Tedaviler & İlaçlar
  | 'emergency'     // 6. Acil Psikiyatri
  | 'special_areas' // 7. Diğer / Özel Alanlar
  | 'references';   // 8. Kaynakça & Literatür

export type UserPortalMode = 'home' | 'explore' | 'patient' | 'professional' | 'medications_hub' | 'prescribing_assistant' | 'evidence_hub' | 'evidence_constellation' | 'medcalc_hub' | 'lab_atlas' | 'medpsych_nexus' | 'adverse_effects' | 'merak' | 'psychopedia' | 'phenomena' | 'sexual_health' | 'neuropsychiatry' | 'child_psychiatry' | 'psychodynamic' | 'resources' | 'experimental' | 'research' | 'about' | 'journey' | 'contact' | 'legal';

export type AppLanguage = 'tr' | 'en';

export interface GuidelineAlgorithmStep {
  stepNumber: number;
  stepTitle: string;
  indication: string;
  recommendation: string;
  evidenceGrade: string;
  options: {
    name: string;
    classType: string;
    dosageGuide: string;
    clinicalNote: string;
  }[];
  durationBeforeSwitch: string;
  decisionPoints: string[];
}

export interface ClinicalGuideline {
  id: string;
  title: string;
  shortTitle: string;
  category:
    | 'Duygudurum Bozuklukları'
    | 'Psikotik Bozukluklar'
    | 'Anksiyete & Travma'
    | 'Nörogelişimsel'
    | 'Acil Psikiyatri & Kriz'
    | 'Bağımlılık & Toksikoloji'
    | 'Özel Popülasyonlar'
    | 'Yeme & Uyku Bozuklukları'
    | 'Kişilik & Öz-Zarar';
  sourceReference: string; // e.g. "Maudsley / Stahl / Kaplan & Sadock / APA / TPD"
  lastUpdated: string;
  evidenceCertainty?: string;
  recommendationStrength?: string;
  regionalDifferences?: string;
  diagnosticWorkup: string[]; // Rutin tetkikler, TSH, B12, EKG vb.
  executiveSummary: string;
  corePrinciples: string[];
  algorithmSteps: GuidelineAlgorithmStep[];
  augmentationStrategies?: {
    strategyName: string;
    evidence: string;
    indication: string;
    regimen: string;
  }[];
  treatmentResistance: {
    definition: string;
    nextSteps: string[];
  };
  specialPopulations: {
    population: string;
    recommendation: string;
  }[];
  clinicalPearls: string[];
}

export interface Disorder {
  id: string;
  name: string;
  category: string;
  dsmCode: string;
  icd11Code: string;
  summary: string;
  coreCriteria: string[];
  durationRequired: string;
  exclusions: string[];
  subtypesOrSpecifiers?: string[];
  differentialDiagnosis: {
    condition: string;
    distinguishingFeatures: string;
  }[];
  firstLineTreatments: {
    category: 'Farmakoterapi' | 'Psikoterapi' | 'Biyolojik / Diğer';
    recommendation: string;
    levelOfEvidence: string;
  }[];
  clinicalPearls: string[];
  dsm5TrNotes?: string;
  icd11Notes?: string;
  isSyndromeOrSpecifier?: boolean;
  regulatoryStatusNote?: string;
  references?: string[];
}

export type MedicationClinicalStatus =
  | 'standard_approved'
  | 'adjunctive'
  | 'emergency_antidote'
  | 'historical_restricted'
  | 'investigational_offlabel';

export interface Medication {
  id: string;
  genericName: string;
  brandNamesTR: string[];
  drugClass: 
    | 'SSRI'
    | 'SNRI'
    | 'Atipik Antipsikotik (2. Kuşak)'
    | 'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)'
    | 'Atipik Antipsikotik (Muskarinik M1/M4 Agonisti)'
    | 'Atipik Antipsikotik (Selektif 5-HT2A Ters Agonisti)'
    | 'Tipik Antipsikotik (1. Kuşak)'
    | 'Uzun Etkili Depo Antipsikotik (LAI)'
    | 'Duygudurum Dengeleyici'
    | 'Trisiklik Antidepresan (TSA)'
    | 'MAOI'
    | 'Diğer Antidepresan'
    | 'Benzodiazepin'
    | 'Anksiyolitik / Sedatif (Non-BZD)'
    | 'Non-Benzodiazepin Hipnotik'
    | 'DEHB İlacı'
    | 'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)'
    | 'Bağımlılık Tedavisi / Antidot'
    | 'Antikolinerjik / Düzeltici'
    | 'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı'
    | 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan';
  clinicalStatus?: MedicationClinicalStatus;
  regionalApprovals?: string;
  indications: string[];
  startingDose: string;
  targetDose: string;
  maxDose: string;
  halfLife: string;
  metabolismEnzymes: string[];
  receptorProfile: {
    target: string;
    affinity: 'Son Derece Yüksek' | 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Yok';
    clinicalEffect: string;
  }[];
  commonSideEffects: string[];
  blackBoxWarnings?: string[];
  monitoringLabs: string[];
  pregnancyLactation: string;
  clinicalPearls: string[];
  formulationsTR?: string;
  regulatoryNotes?: string;
  offLabelNotes?: string[];
  references?: string[];
  isDraft?: boolean;
}

export type InteractionSeverity = 'contraindicated' | 'major' | 'moderate' | 'minor';

export type ClinicalInteractionCategory =
  | 'official_contraindication'
  | 'avoid_recommended'
  | 'dose_adjust_monitor'
  | 'variable_clinical_significance'
  | 'theoretical_limited'
  | 'no_data';

export interface DrugInteraction {
  drugA: string;
  drugB: string;
  severity: InteractionSeverity;
  clinicalCategory?: ClinicalInteractionCategory;
  title: string;
  mechanism: string;
  clinicalRisk: string;
  management: string;
  evidenceSource: string;
}

export interface CypEnzymeProfile {
  enzyme: string;
  substrates: string[];
  inhibitorsStrong: string[];
  inhibitorsModerate: string[];
  inducers: string[];
  clinicalNote: string;
}

export interface MSEOptionGroup {
  id: string;
  title: string;
  description: string;
  options: {
    term: string;
    definition: string;
    clinicalSignificance?: string;
    sampleSentence?: string;
    anchorScore?: 0 | 1 | 2 | 3;
  }[];
}

export interface MedicolegalItem {
  norm: string;
  situation: string;
  mseDocumentation: string;
  recommendedReportLanguage: string;
}

export interface DiagnosticTensionPoint {
  issue: string;
  patternA: string;
  patternB: string;
  highYieldDistinction: string;
}

export interface DocumentationCorrection {
  commonError: string;
  whyProblematic: string;
  betterPractice: string;
}

export interface MSECaseExample {
  id: string;
  title: string;
  vignette: string;
  fullMSE: string;
  clinicalImpression: string;
  shortNotation?: string;
  acuteAction?: string;
}

export interface ClinicalScaleQuestion {
  id: number;
  text: string;
  subscale?: string;
  options: { label: string; value: number }[];
}

export type ScaleValidationStatus = 'active' | 'informational_only' | 'temporarily_disabled';
export type ScaleScoringMode = 'sum' | 'asrs_part_a' | 'asex_criteria' | 'cgi_dual' | 'disabled';

export interface ClinicalScale {
  id: string;
  code: string;
  name: string;
  officialName: string;
  officialVersion: string;
  officialItemCount: number;
  administrationType: 'Öz-bildirim' | 'Klinisyen Derecelendirmeli' | 'Yarı-yapılandırılmış Görüşme';
  targetPopulation: string;
  ageRange: string;
  category: string;
  targetCondition: string;
  description: string;
  timeframe: string;
  turkishFormStatus: string;
  turkishValidationRef: string;
  licenseNote: string;
  scoringEnabled: boolean;
  validationStatus: ScaleValidationStatus;
  disabledReason?: string;
  scoringMode: ScaleScoringMode;
  missingItemRule: string;
  safetyAlertQuestionIds?: number[];
  safetyAlertMessage?: string;
  limitations: string[];
  questions: ClinicalScaleQuestion[];
  interpretation: {
    minScore: number;
    maxScore: number;
    severity: string;
    actionAdvice: string;
  }[];
  reference: string;
  references: string[];
}

export type SourceVerificationStatus =
  | 'bibliographic_verified'
  | 'pending_full_text_review'
  | 'pending_verification';

export type SourcePublicationStatus =
  | 'active'
  | 'historical_archive'
  | 'superseded';

export type AcademicSourceType =
  | 'guideline'
  | 'textbook'
  | 'psychopharmacology'
  | 'psychology'
  | 'psychotherapy'
  | 'medical_science'
  | 'regulatory_database'
  | 'landmark_trial'
  | 'meta_analysis';

export interface AcademicReference {
  id: string;
  title: string;
  authors: string;
  journalOrPublisher: string;
  year: number;
  category: 'Kılavuz' | 'Temel Kitap' | 'Dönüm Noktası Klinik Çalışma (RCT)' | 'Meta-Analiz';
  summary: string;
  doiOrLink?: string;
  relevance: string;
  sourceType?: AcademicSourceType;
  specialty?: string;
  organization?: string;
  editionOrVersion?: string;
  doi?: string;
  pmid?: string;
  isbn?: string;
  publisherUrl?: string;
  verificationStatus?: SourceVerificationStatus;
  publicationStatus?: SourcePublicationStatus;
}

export interface AntipsychoticEquivalence {
  genericName: string;
  chlorpromazineEq: number;
  olanzapineEq?: number;
  typicalDailyDoseRange?: string;
  sedation: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low';
  epsRisk: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low';
  metabolicRisk: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low';
  prolactinElevation: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Düşürür (Agonist)' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low' | 'Lowers (Partial Agonist)';
}

export interface EmergencyDifferentialRow {
  feature: string;
  serotoninSyndrome: string;
  nms: string;
  anticholinergicToxicity: string;
  malignantHyperthermia: string;
}

export interface AntidepressantSwitchStrategy {
  fromClass: string;
  toClass: string;
  strategy: 'Doğrudan Geçiş (Direct Switch)' | 'Çapraz Azaltma (Cross-Taper)' | 'Yıkama Süresi Gerekir (Washout)' | 'Direct Switch' | 'Cross-Taper' | 'Washout Required';
  washoutDays: number;
  instructions: string;
}

export interface BenzodiazepineEquivalence {
  name: string;
  equivalentDose: number;
  halfLifeHours: string;
  onset: 'Çok Hızlı' | 'Hızlı' | 'Orta' | 'Yavaş' | 'Very Rapid' | 'Rapid' | 'Intermediate' | 'Slow';
  activeMetabolite: boolean;
  clinicalUse: string;
}

export interface DefenseMechanism {
  id: string;
  name: string;
  turkishName: string;
  level: 'İlkel (Patolojik / Narsistik)' | 'İmmatür (Olgunlaşmamış)' | 'Nevrotik (Ara Düzey)' | 'Olgun (Matür)';
  definition: string;
  clinicalExample: string;
  associatedPathology: string;
  therapeuticApproach: string;
}

export interface PsychodynamicSchool {
  id: string;
  title: string;
  theorists: string;
  coreConcepts: {
    term: string;
    explanation: string;
    clinicalApplication: string;
  }[];
  clinicalRelevanceInPsychiatry: string;
}

export type ContentCompletenessStatus = 'complete' | 'partial' | 'stub';
export type ClinicalReviewStatus = 'physician_reviewed' | 'pending_physician_review' | 'draft';
export type ClinicalLicensingStatus = 'open_academic' | 'standard_clinical' | 'restricted';
export type ClinicalPublicationStatus = 'published_indexable' | 'awaiting_physician_review_noindex' | 'restricted_noindex';

export interface ClinicalPublicationGateInput {
  trCompleteness: ContentCompletenessStatus;
  enCompleteness: ContentCompletenessStatus;
  sourceVerified: boolean;
  clinicalReviewStatus: ClinicalReviewStatus;
  licensingStatus: ClinicalLicensingStatus;
  formulaValidated?: boolean;
}

export interface ClinicalPublicationGate extends ClinicalPublicationGateInput {
  contentCompleteness: ContentCompletenessStatus;
  publicationStatus: ClinicalPublicationStatus;
  isIndexable: boolean;
}

export function deriveClinicalPublicationGate(input: ClinicalPublicationGateInput): ClinicalPublicationGate {
  const contentCompleteness: ContentCompletenessStatus =
    input.trCompleteness === 'complete' && input.enCompleteness === 'complete'
      ? 'complete'
      : input.trCompleteness === 'stub' || input.enCompleteness === 'stub'
        ? 'stub'
        : 'partial';

  const formulaOk = input.formulaValidated !== false;
  const licensingOk = input.licensingStatus !== 'restricted';
  const eligible =
    contentCompleteness === 'complete' &&
    input.sourceVerified &&
    input.clinicalReviewStatus === 'physician_reviewed' &&
    licensingOk &&
    formulaOk;

  const publicationStatus: ClinicalPublicationStatus = !licensingOk
    ? 'restricted_noindex'
    : eligible
      ? 'published_indexable'
      : 'awaiting_physician_review_noindex';

  return {
    ...input,
    contentCompleteness,
    publicationStatus,
    isIndexable: eligible
  };
}

