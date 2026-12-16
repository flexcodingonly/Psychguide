import type { NavSection, UserPortalMode } from '../../types';

export type NeuropsychCategoryId =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K'
  | 'L';

export interface NeuropsychCrossLink {
  labelTr: string;
  labelEn: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
}

export interface NeuropsychCategory {
  id: NeuropsychCategoryId;
  code: NeuropsychCategoryId;
  trSlug: string;
  enSlug: string;
  nameTr: string;
  nameEn: string;
  shortTr: string;
  shortEn: string;
  descriptionTr: string;
  descriptionEn: string;
  anatomicalFocusTr: string;
  anatomicalFocusEn: string;
  schematicKey:
    | 'cortex_limbic'
    | 'vascular_subcortical'
    | 'basal_ganglia'
    | 'temporal_network'
    | 'frontal_diffuse'
    | 'neuroimmune_bbb'
    | 'predictive_network'
    | 'synaptic_developmental'
    | 'hypothalamic_circadian'
    | 'circuit_localization'
    | 'multimodal_imaging'
    | 'receptor_toxicity';
  accentTone: 'indigo' | 'violet' | 'cyan';
}

export interface NeuropsychTopic {
  id: string;
  categoryId: NeuropsychCategoryId;
  code: string;
  trSlug: string;
  enSlug: string;
  titleTr: string;
  titleEn: string;
  subtitleTr: string;
  subtitleEn: string;
  summaryTr: string;
  summaryEn: string;
  neurobiologyTr: string;
  neurobiologyEn: string;
  clinicalFeaturesTr: string[];
  clinicalFeaturesEn: string[];
  differentialDiagnosisTr: string[];
  differentialDiagnosisEn: string[];
  workupAndBiomarkersTr: string[];
  workupAndBiomarkersEn: string[];
  redFlagsTr: string[];
  redFlagsEn: string[];
  managementHierarchyTr: string[];
  managementHierarchyEn: string[];
  clinicalPearlsTr: string[];
  clinicalPearlsEn: string[];
  icdDsmFramingTr: string;
  icdDsmFramingEn: string;
  references: string[];
  crossLinks: NeuropsychCrossLink[];
}
