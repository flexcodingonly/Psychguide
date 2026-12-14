// src/data/medPsychNexusTypes.ts
import type { ClinicalPublicationGate } from '../types';
import type { ClinicalConnectionLink } from './clinicalConnections';

export type MedPsychCategoryId =
  | 'endocrinology_metabolism'
  | 'cardiovascular'
  | 'renal_hepatic'
  | 'neurology'
  | 'hematology_electrolytes'
  | 'sleep_immuno_other';

export type EvidenceRelationshipClass =
  | 'direct_causal_organic'
  | 'bidirectional_clinical'
  | 'iatrogenic_and_systemic'
  | 'observational_multifactorial';

export interface MedPsychMetaItem {
  id: string;
  trSlug: string;
  enSlug: string;
  category: MedPsychCategoryId;
  titleTr: string;
  titleEn: string;
  shortSummaryTr: string;
  shortSummaryEn: string;
  keywordsTr: string[];
  keywordsEn: string[];
  evidenceClass: EvidenceRelationshipClass;
  publicationGate: ClinicalPublicationGate;
}

export interface MedPsychEntry extends MedPsychMetaItem {
  // 1. Definition & systemic overview
  definitionTr: string;
  definitionEn: string;
  // 2. Evidence clarity & limitations (causal vs observational vs theoretical)
  evidenceSummaryTr: string;
  evidenceSummaryEn: string;
  evidenceLimitationsTr: string;
  evidenceLimitationsEn: string;
  // 3. Pathophysiology
  pathophysiologyTr: string;
  pathophysiologyEn: string;
  // 4. Psychiatric presentation
  psychiatricPresentationTr: string;
  psychiatricPresentationEn: string;
  // 5. Organic differential diagnosis
  organicDifferentialsTr: string[];
  organicDifferentialsEn: string[];
  // 6. Red flags
  redFlagsTr: string[];
  redFlagsEn: string[];
  // 7-8. Laboratory & diagnostic workup
  recommendedWorkupTr: string[];
  recommendedWorkupEn: string[];
  // 9. Psychopharmacology considerations
  psychopharmacologyConsiderationsTr: string;
  psychopharmacologyConsiderationsEn: string;
  // 10. Precautions / drug-disease cautions
  precautionsTr: string[];
  precautionsEn: string[];
  // 11. Monitoring
  monitoringTr: string;
  monitoringEn: string;
  // 12. Referral / co-management triggers
  referralTriggersTr: string[];
  referralTriggersEn: string[];
  // 13. Special populations
  specialPopulationsTr: string;
  specialPopulationsEn: string;
  // 14. Clinical pearls
  clinicalPearlsTr: string[];
  clinicalPearlsEn: string[];
  // 15-16. Cross-links & verified references
  connections: ClinicalConnectionLink[];
  references: string[];
}
