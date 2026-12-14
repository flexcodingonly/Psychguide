// src/data/clinicalConnections.ts
// Lightweight cross-module clinical connection utilities linking MedCalc Hub, LabAtlas, MedPsych Nexus,
// existing Clinical Psychiatry disorders/medications, and Prescribing Assistant.

import type { AppLanguage, NavSection, UserPortalMode } from '../types';

export interface ClinicalConnectionLink {
  id: string;
  module: 'medcalc' | 'lab' | 'medpsych' | 'disorder' | 'medication' | 'prescribing';
  labelTr: string;
  labelEn: string;
  trHref: string;
  enHref: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
}

export function buildMedCalcLink(
  id: string,
  trSlug: string,
  enSlug: string,
  labelTr: string,
  labelEn: string
): ClinicalConnectionLink {
  return {
    id,
    module: 'medcalc',
    labelTr,
    labelEn,
    trHref: `/klinik/hesaplayicilar/${encodeURIComponent(trSlug)}`,
    enHref: `/en/clinical/medcalc/${encodeURIComponent(enSlug)}`,
    portal: 'medcalc_hub',
    targetId: trSlug
  };
}

export function buildExistingCalcLink(
  id: string,
  labelTr: string,
  labelEn: string
): ClinicalConnectionLink {
  return {
    id,
    module: 'medcalc',
    labelTr,
    labelEn,
    trHref: '/klinik/tablolar',
    enHref: '/en/clinical/calculators',
    portal: 'professional',
    section: 'tables',
    targetId: id
  };
}

export function buildLabAtlasLink(
  id: string,
  trSlug: string,
  enSlug: string,
  labelTr: string,
  labelEn: string
): ClinicalConnectionLink {
  return {
    id,
    module: 'lab',
    labelTr,
    labelEn,
    trHref: `/klinik/laboratuvar/${encodeURIComponent(trSlug)}`,
    enHref: `/en/clinical/laboratory/${encodeURIComponent(enSlug)}`,
    portal: 'lab_atlas',
    targetId: trSlug
  };
}

export function buildMedPsychLink(
  id: string,
  trSlug: string,
  enSlug: string,
  labelTr: string,
  labelEn: string
): ClinicalConnectionLink {
  return {
    id,
    module: 'medpsych',
    labelTr,
    labelEn,
    trHref: `/klinik/sistemik-tip/${encodeURIComponent(trSlug)}`,
    enHref: `/en/clinical/systemic-medicine/${encodeURIComponent(enSlug)}`,
    portal: 'medpsych_nexus',
    targetId: trSlug
  };
}

export function buildDisorderLink(id: string, labelTr: string, labelEn: string): ClinicalConnectionLink {
  return {
    id,
    module: 'disorder',
    labelTr,
    labelEn,
    trHref: `/klinik/tanilar/${encodeURIComponent(id)}`,
    enHref: `/en/clinical/disorders/${encodeURIComponent(id)}`,
    portal: 'professional',
    section: 'disorders',
    targetId: id
  };
}

export function buildMedicationLink(id: string, labelTr: string, labelEn: string): ClinicalConnectionLink {
  return {
    id,
    module: 'medication',
    labelTr,
    labelEn,
    trHref: `/klinik/tedaviler/${encodeURIComponent(id)}`,
    enHref: `/en/clinical/medications/${encodeURIComponent(id)}`,
    portal: 'professional',
    section: 'treatments',
    targetId: id
  };
}

export function buildPrescribingLink(medId: string, labelTr: string, labelEn: string): ClinicalConnectionLink {
  return {
    id: medId,
    module: 'prescribing',
    labelTr,
    labelEn,
    trHref: `/receteleme-asistani?drug=${encodeURIComponent(medId)}`,
    enHref: `/en/prescribing-assistant?drug=${encodeURIComponent(medId)}`,
    portal: 'prescribing_assistant',
    targetId: medId
  };
}

export function getConnectionHref(link: ClinicalConnectionLink, lang: AppLanguage): string {
  return lang === 'en' ? link.enHref : link.trHref;
}

export function getConnectionLabel(link: ClinicalConnectionLink, lang: AppLanguage): string {
  return lang === 'en' ? link.labelEn : link.labelTr;
}
