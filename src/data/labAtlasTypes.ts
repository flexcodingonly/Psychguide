// src/data/labAtlasTypes.ts
import type { ClinicalPublicationGate } from '../types';
import type { ClinicalConnectionLink } from './clinicalConnections';

export type LabAtlasCategoryId =
  | 'hematology'
  | 'iron_vitamins'
  | 'endocrinology'
  | 'metabolic'
  | 'renal'
  | 'electrolytes'
  | 'hepatic'
  | 'inflammation'
  | 'tdm';

export interface LabAtlasMetaItem {
  id: string;
  trSlug: string;
  enSlug: string;
  category: LabAtlasCategoryId;
  abbreviation: string;
  nameTr: string;
  nameEn: string;
  aliasesTr: string[];
  aliasesEn: string[];
  shortSummaryTr: string;
  shortSummaryEn: string;
  publicationGate: ClinicalPublicationGate;
}

export interface LabAtlasEntry extends LabAtlasMetaItem {
  // 1-4: Identity, aliases, sample, units (above + below)
  sampleSpecimenTr: string;
  sampleSpecimenEn: string;
  unitsAndConversionTr: string;
  unitsAndConversionEn: string;
  // 5-6: Explicitly separated reference vs diagnostic vs therapeutic vs critical
  referenceIntervalsTr: string;
  referenceIntervalsEn: string;
  diagnosticThresholdsTr: string;
  diagnosticThresholdsEn: string;
  therapeuticTargetsTr: string;
  therapeuticTargetsEn: string;
  criticalValuesTr: string;
  criticalValuesEn: string;
  // 7-8: High & Low causes
  highCausesTr: string[];
  highCausesEn: string[];
  lowCausesTr: string[];
  lowCausesEn: string[];
  // 9-10: Psychiatric manifestations & psychopharmacology impact
  psychiatricManifestationsTr: string;
  psychiatricManifestationsEn: string;
  psychopharmacologyImpactTr: string;
  psychopharmacologyImpactEn: string;
  // 11-12: Pre-analytical factors & TDM sampling/formulation rules
  preanalyticalFactorsTr: string[];
  preanalyticalFactorsEn: string[];
  tdmTimingAndFormulationTr?: string;
  tdmTimingAndFormulationEn?: string;
  // 13-14: Monitoring frequency & next steps
  monitoringFrequencyTr: string;
  monitoringFrequencyEn: string;
  nextClinicalStepsTr: string[];
  nextClinicalStepsEn: string[];
  // 15-17: Clinical pearls, cross-links, verified references
  clinicalPearlsTr: string[];
  clinicalPearlsEn: string[];
  connections: ClinicalConnectionLink[];
  references: string[];
}
