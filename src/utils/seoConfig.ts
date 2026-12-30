// src/utils/seoConfig.ts
import { AppLanguage, NavSection, UserPortalMode } from '../types';
import { DISORDERS_DATA } from '../data/disordersData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { SCALES_DATA } from '../data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../data/specialAreasData';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';
import {
  ENGLISH_DISORDER_GUIDES,
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  ENGLISH_EMERGENCY_META,
  ENGLISH_SPECIAL_AREA_META,
  ENGLISH_SCALE_TITLES,
  ENGLISH_SCALE_CODES,
  ENGLISH_DISORDER_NAMES,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_DRUG_CLASS,
  cleanEnglishBrandList,
  EN_EXP_BY_EN_SLUG,
  getEnglishSymptomSeo,
  getEnglishDisorderSeo,
  getEnglishMedicationSeo
} from '../i18n/enContentMap';
import { SELECTIVE_META_DESC_OVERRIDES } from './selectiveMetaOverrides';
import {
  findAnyAZEntryBySlug,
  getLocalizedSymptom
} from '../i18n/enSymptomsData';
import { getLocalizedDisorder, getLocalizedMedication } from '../i18n/enClinicalData';
import {
  ACTIVE_PATIENT_CONDITION_PAIRS_FROM_REGISTRY,
  DRAFT_PATIENT_CONDITION_KEYS_FROM_REGISTRY,
  findPatientGuideBySlugOrKey,
  isDraftPatientGuideTarget
} from '../data/publicationRegistry';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../data/psychiatryAZ/expandedAZRouteIndex';
import { MEDCALC_META_ITEMS, findMedCalcBySlug } from '../data/medCalcMeta';
import { LAB_ATLAS_META_ITEMS, findLabAtlasMetaBySlug } from '../data/labAtlasMeta';
import { MEDPSYCH_META_ITEMS, findMedPsychMetaBySlug } from '../data/medPsychNexusMeta';
import {
  ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES,
  findAdverseEffectArticleBySlug
} from '../data/psychiatricAdverseEffectsData';
import {
  MERAK_ARCHIVE_TOTAL_PAGES,
  MERAK_CATEGORIES_MAP,
  MERAK_EDITORIAL_NOTE,
  MERAK_ENTRIES,
  MERAK_SOURCES,
  getMerakSourcesForEntry,
  parseMerakTarget
} from '../data/merakData';
import {
  PHENOMENA_CATEGORIES_MAP,
  findPhenomenaStandaloneBySlug,
  getPhenomenaStandaloneSummary
} from '../data/phenomenaData';
import { findRare25StandaloneBySlug } from '../data/psychopediaAddendumData';
import { SEO_VERIFIED_DATES } from '../data/seoLastmodDates.generated';
import {
  SEXUAL_HEALTH_MODULES,
  SEXUAL_HEALTH_TOPICS,
  SEXUAL_HEALTH_TEXTBOOKS,
  SEXUAL_HEALTH_GUIDELINES,
  SEXUAL_HEALTH_BIBLIOGRAPHY_MAP,
  findSexualHealthModuleBySlug,
  findSexualHealthTopicBySlug
} from '../data/sexualHealthData';
import {
  NEUROPSYCHIATRY_CATEGORIES,
  NEUROPSYCHIATRY_CATEGORY_MAP,
  NEUROPSYCHIATRY_TOPICS,
  findNeuropsychTopicBySlug
} from '../data/neuropsychiatry';

import {
  EDITORIAL_CONTACT_EMAIL
} from './domainConfig';
import {
  getOrganizationSameAs,
  getPersonSameAs
} from './socialConfig';
import {
  PRODUCTION_DOMAIN,
  PRIMARY_DOMAIN_HOST,
  ALLOWED_ECOSYSTEM_HOSTS,
  DEFAULT_PRIMARY_DOMAIN,
  BRAND_NAME,
  BRAND_ALTERNATE_NAMES,
  type RouteState,
  type SeoBreadcrumb,
  type SeoMetadata,
  SECTION_TO_SLUG,
  SECTION_TO_SLUG_EN,
  SLUG_TO_SECTION,
  PSYCHODYNAMIC_TITLES,
  getExperimentalSlug,
  getRoutePath,
  resolveRouteFromPath,
  isNoIndexRoute
} from './routeCore';
import { auditMetaDescriptionQuality, formatCleanMetaDescription } from './seoDescHelper';

const EXPERIMENTAL_CITATIONS: Record<string, string[]> = {
  interactions: [
    'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).',
    'Stahl SM. Stahl’s Essential Psychopharmacology (5th Edition).',
    'FDA Drug Safety Information on Clozapine (2025 Update).'
  ],
  synapse: [
    'Stahl SM. Stahl’s Essential Psychopharmacology (5th Edition).',
    'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).'
  ],
  pk: [
    'EXTRIP Workgroup. Extracorporeal Treatment for Lithium Poisoning.',
    'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).',
    'Horowitz MA, Taylor D. The Maudsley Deprescribing Guidelines (2024).'
  ],
  circuits: [
    'American Psychiatric Association. DSM-5-TR (2022).',
    'CANMAT 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder.',
    'NICE Guideline NG222: Depression in Adults: Treatment and Management.'
  ],
  sleep: [
    'AASM Clinical Practice Guidelines for Sleep Disorders.',
    'American Psychiatric Association. DSM-5-TR (2022).',
    'World Health Organization. ICD-11 Clinical Descriptions and Diagnostic Requirements (2022).'
  ],
  hpa: [
    'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
    'VA/DoD Clinical Practice Guideline for PTSD and Acute Stress Disorder (2023).'
  ],
  autonomic: [
    'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
    'American Psychiatric Association. DSM-5-TR (2022).'
  ],
  neuromodulation: [
    'CANMAT 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder.',
    'NICE Guideline NG222: Depression in Adults: Treatment and Management.',
    'Türkiye Psikiyatri Derneği (TPD) Klinik Uygulama ve Tedavi Kılavuzları.'
  ],
  mindmap: [
    'American Psychiatric Association. DSM-5-TR (2022).',
    'World Health Organization. ICD-11 Clinical Descriptions and Diagnostic Requirements (2022).',
    'Geddes JR, Andreasen NC, Goodwin GM. New Oxford Textbook of Psychiatry (3rd Edition).'
  ],
  defense: [
    'Geddes JR, Andreasen NC, Goodwin GM. New Oxford Textbook of Psychiatry (3rd Edition).',
    'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.'
  ]
};

const EXPERIMENTAL_SLUG_TO_KEY: Record<string, string> = {
  'ilac-etkilesimi': 'interactions',
  'drug-interactions': 'interactions',
  sinaps: 'synapse',
  synapse: 'synapse',
  farmakokinetik: 'pk',
  pharmacokinetics: 'pk',
  'beyin-devreleri': 'circuits',
  'brain-circuits': 'circuits',
  'uyku-mimarisi': 'sleep',
  'sleep-architecture': 'sleep',
  'hpa-stres': 'hpa',
  'hpa-axis': 'hpa',
  'otonom-vagus': 'autonomic',
  'autonomic-vagus': 'autonomic',
  noromodulasyon: 'neuromodulation',
  neuromodulation: 'neuromodulation',
  'zihin-haritasi': 'mindmap',
  'mind-map': 'mindmap',
  'savunma-mekanizmalari': 'defense',
  'defense-mechanisms': 'defense'
};

const EMERGENCY_CITATIONS: Record<string, string[]> = {
  'agitation-violence': [
    'Project BETA Consensus Guidelines for Evaluation and Treatment of Agitation (West J Emerg Med).',
    'FDA / EMA / TITCK Official Prescribing Information (Olanzapine & Haloperidol Safety).'
  ],
  'catatonia-emergency': [
    'British Association for Psychopharmacology (BAP) 2023 Evidence-based Consensus Guidelines for Catatonia.',
    'American Psychiatric Association. DSM-5-TR (2022).'
  ],
  'delirium-acute': [
    'NICE Guideline NG103 / CG103: Delirium: Prevention, Diagnosis and Management.',
    'Hospital Elder Life Program (HELP) Non-Pharmacological Delirium Prevention Standards.'
  ],
  'suicide-crisis': [
    'NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence.',
    'SAMHSA SAFE-T (Suicide Assessment Five-Step Evaluation and Triage) Protocol.'
  ],
  'withdrawal-syndromes': [
    'ASAM Clinical Practice Guideline on Alcohol Withdrawal Management.',
    'ASAM / Joint Clinical Practice Guideline on Benzodiazepine Tapering.'
  ],
  'toxicities-poisoning': [
    'EXTRIP Workgroup. Extracorporeal Treatment for Lithium Poisoning.',
    'T.C. Sağlık Bakanlığı Ulusal Zehir Danışma Merkezi (UZEM 114) Klinik Toksikoloji İlkeleri.'
  ]
};

export {
  PRODUCTION_DOMAIN,
  PRIMARY_DOMAIN_HOST,
  ALLOWED_ECOSYSTEM_HOSTS,
  DEFAULT_PRIMARY_DOMAIN,
  BRAND_NAME,
  BRAND_ALTERNATE_NAMES,
  type RouteState,
  type SeoBreadcrumb,
  type SeoMetadata,
  SECTION_TO_SLUG,
  SECTION_TO_SLUG_EN,
  SLUG_TO_SECTION,
  PSYCHODYNAMIC_TITLES,
  getExperimentalSlug,
  getRoutePath,
  resolveRouteFromPath,
  isNoIndexRoute
};

export const ACTIVE_PATIENT_CONDITION_PAIRS: Array<{ tr: string; en: string; guideKey: keyof typeof ENGLISH_DISORDER_GUIDES }> =
  ACTIVE_PATIENT_CONDITION_PAIRS_FROM_REGISTRY as Array<{
    tr: string;
    en: string;
    guideKey: keyof typeof ENGLISH_DISORDER_GUIDES;
  }>;

/**
 * Patient guide topics that currently display an editorial draft placeholder.
 * Derived dynamically from centralized src/data/publicationRegistry.ts.
 */
export const DRAFT_PATIENT_CONDITION_KEYS = DRAFT_PATIENT_CONDITION_KEYS_FROM_REGISTRY;



function normalizeBrandSuffix(title: string): string {
  return title
    .replace(/\|\s*PSİKİYATRİ\s*$/i, '| TRPsikiyatri')
    .replace(/\|\s*PSYCHIATRY\s*$/i, '| TRPsikiyatri');
}

function getCanonicalAuthorNode(lang: AppLanguage) {
  const personSameAs = getPersonSameAs();
  return {
    '@type': 'Person',
    '@id': `${PRODUCTION_DOMAIN}/#author`,
    name: 'Dr. Mehmet Doğuş Sönmez',
    alternateName: ['Dr. Doğuş Sönmez'],
    jobTitle: lang === 'en' ? 'Medical Doctor Working in Psychiatry' : 'Psikiyatri Doktoru',
    url: `${PRODUCTION_DOMAIN}${lang === 'en' ? '/en/about' : '/hakkinda'}`,
    ...(personSameAs.length > 0 ? { sameAs: personSameAs } : {}),
    description:
      lang === 'en'
        ? 'Independent physician-led scientific editor and founder of TRPsikiyatri and TRPsych Labs.'
        : 'TRPsikiyatri ve TRPsych Labs kurucusu; bağımsız hekim liderliğinde bilimsel psikiyatri içerik editörü.'
  };
}

function getCanonicalOrganizationNode(lang: AppLanguage) {
  const envMeta =
    typeof import.meta !== 'undefined'
      ? (import.meta as unknown as { env?: Record<string, string> })?.env
      : undefined;
  const contactEmail = (envMeta?.VITE_SITE_CONTACT_EMAIL || EDITORIAL_CONTACT_EMAIL).trim();
  const contactPhone = (envMeta?.VITE_SITE_CONTACT_PHONE || '').trim();

  const contactPoint: Record<string, unknown> = {
    '@type': 'ContactPoint',
    contactType: 'editorial support',
    url: `${PRODUCTION_DOMAIN}${lang === 'en' ? '/en/contact' : '/iletisim'}`,
    availableLanguage: ['Turkish', 'English']
  };
  if (contactEmail) {
    contactPoint.email = contactEmail;
  }

  const orgSameAs = getOrganizationSameAs(PRODUCTION_DOMAIN);

  const node: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${PRODUCTION_DOMAIN}/#organization`,
    name: 'TRPsych Labs',
    alternateName: ['TRPsikiyatri', 'trpsikiyatri.com', 'psikiyatri.io'],
    url: `${PRODUCTION_DOMAIN}/`,
    ...(orgSameAs.length > 0 ? { sameAs: orgSameAs } : {}),
    logo: {
      '@type': 'ImageObject',
      url: `${PRODUCTION_DOMAIN}/og-cover.jpg`,
      width: 1200,
      height: 800
    },
    description:
      lang === 'en'
        ? 'Independent physician-led psychiatry education, psychopharmacology, and clinical decision-support initiative.'
        : 'Bağımsız, hekim liderliğinde psikiyatri eğitimi, psikofarmakoloji ve klinik karar destek yazılım girişimi.',
    founder: { '@id': `${PRODUCTION_DOMAIN}/#author` },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'TR'
    },
    contactPoint
  };

  if (contactEmail) {
    node.email = contactEmail;
  }
  if (contactPhone) {
    node.telephone = contactPhone;
  }

  return node;
}

function getCanonicalWebAppNode(lang: AppLanguage) {
  return {
    '@type': 'WebApplication',
    '@id': `${PRODUCTION_DOMAIN}/#webapp`,
    name:
      lang === 'en'
        ? 'TRPsikiyatri Clinical Decision Support & Psychopharmacology Platform'
        : 'TRPsikiyatri Klinik Karar Destek ve Psikofarmakoloji Platformu',
    url: `${PRODUCTION_DOMAIN}${lang === 'en' ? '/en/clinical' : '/klinik'}`,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'All',
    inLanguage: ['tr-TR', 'en-US'],
    description:
      lang === 'en'
        ? `${DISORDERS_DATA.length} psychiatric disorder guides, ${MEDICATIONS_DATA.length} psychotropic monographs, QTc/CrCl/CYP450 calculators, ${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} validated interactive clinical scales, and 10 interactive 3D neurobiology laboratories.`
        : `${DISORDERS_DATA.length} psikiyatrik tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, QTc/CrCl/CYP450 hesaplayıcıları, ${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} valide edilmiş interaktif klinik ölçek ve 10 interaktif 3D nörobiyoloji laboratuvarı.`,
    author: { '@id': `${PRODUCTION_DOMAIN}/#author` },
    publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: lang === 'en' ? 'USD' : 'TRY'
    }
  };
}

function sliceAtWordBoundary(text: string, maxLength = 225): string {
  return formatCleanMetaDescription(text, maxLength);
}

function hasNaturalBoundaryWithinLimit(text: string, limit = 235): boolean {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .replace(/(?:…|\.\.\.)+\s*$/g, '')
    .trim();
  if (!clean) return false;
  if (clean.length <= limit && !/(?:…|\.\.\.)\s*$/.test(String(text || '').trim())) return true;
  let depth = 0;
  const maxScan = Math.min(clean.length, limit);
  for (let i = 0; i < maxScan; i++) {
    const ch = clean[i];
    if (ch === '(') { depth++; continue; }
    if (ch === ')' && depth > 0) { depth--; continue; }
    if (depth === 0 && i >= 59 && (ch === '.' || ch === '!' || ch === '?')) {
      const next = clean[i + 1];
      if (i === clean.length - 1 || next === ' ' || next === ')' || next === '"' || next === '”') {
        if (!/(?:^|[\s(])(?:Dr|Prof|Uzm|Doç|vs|etc|ör|vb|bkz|e\.g|i\.e|\d+)\.$/i.test(clean.slice(0, i + 1))) {
          return true;
        }
      }
    }
    if (depth === 0 && i >= 60 && (ch === ';' || (ch === ' ' && (clean.slice(i, i + 3) === ' — ' || clean.slice(i, i + 3) === ' – ')))) {
      return true;
    }
  }
  return false;
}

function pickCleanMetaDesc(primaryText: string, completeFallback: string, maxLength = 225): string {
  const clean = String(primaryText || '').replace(/\s+/g, ' ').trim();
  const boundaryLimit = Math.min(240, Math.max(maxLength, 220));
  if (clean && hasNaturalBoundaryWithinLimit(clean, boundaryLimit)) {
    const formatted = formatCleanMetaDescription(clean, Math.max(maxLength, 225));
    if (formatted.length >= 60 && formatted.length <= 240) {
      return formatted;
    }
  }
  if (clean && /\([^)]+\)/.test(clean)) {
    const noParens = clean
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (noParens && hasNaturalBoundaryWithinLimit(noParens, boundaryLimit)) {
      const formatted = formatCleanMetaDescription(noParens, Math.max(maxLength, 225));
      if (formatted.length >= 60 && formatted.length <= 240) {
        return formatted;
      }
    }
  }
  return formatCleanMetaDescription(completeFallback, maxLength);
}

function buildBreadcrumbs(route: RouteState, pageLabel: string, canonicalUrl: string): SeoBreadcrumb[] {
  const isEn = route.lang === 'en';
  const homeUrl = isEn ? `${PRODUCTION_DOMAIN}/en` : `${PRODUCTION_DOMAIN}/`;
  const crumbs: SeoBreadcrumb[] = [
    { name: isEn ? 'TRPsikiyatri Home' : 'TRPsikiyatri Ana Sayfa', url: homeUrl }
  ];

  if (route.portal === 'home') {
    return crumbs;
  }

  if (route.portal === 'explore') {
    crumbs.push({ name: isEn ? 'Explore' : 'Keşfet', url: canonicalUrl });
    return crumbs;
  }

  if (route.portal === 'patient') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('patient', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri', url: portalUrl });
    if (route.targetId?.startsWith('belirtiler/') || route.targetId?.startsWith('symptoms/')) {
      const azUrl = `${PRODUCTION_DOMAIN}${getRoutePath('patient', undefined, 'belirtiler', route.lang)}`;
      crumbs.push({ name: isEn ? 'Symptoms & Psychiatry A–Z' : 'Belirtiler & Psikiyatri A–Z', url: azUrl });
    }
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'professional') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: portalUrl });
    if (route.section) {
      const secNamesTr: Record<NavSection, string> = {
        tables: 'Klinik Hesaplayıcılar',
        assessment: 'Klinik Değerlendirme',
        scales: 'Klinik Ölçekler',
        disorders: 'Psikiyatrik Tanılar',
        treatments: 'İlaçlar ve Tedaviler',
        emergency: 'Acil Psikiyatri',
        special_areas: 'Özel Alanlar',
        references: 'Klinik Kılavuzlar'
      };
      const secNamesEn: Record<NavSection, string> = {
        tables: 'Clinical Calculators',
        assessment: 'Clinical Assessment',
        scales: 'Clinical Scales',
        disorders: 'Psychiatric Disorders',
        treatments: 'Medications & Treatments',
        emergency: 'Emergency Psychiatry',
        special_areas: 'Special Areas',
        references: 'Clinical Guidelines'
      };
      const secUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', route.section, undefined, route.lang)}`;
      crumbs.push({ name: isEn ? secNamesEn[route.section] : secNamesTr[route.section], url: secUrl });
      if (route.targetId) {
        crumbs.push({ name: pageLabel, url: canonicalUrl });
      }
    }
    return crumbs;
  }

  if (route.portal === 'psychodynamic') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('psychodynamic', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Psychodynamic Insights' : 'Psikodinamik İçgörüler', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'experimental') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('experimental', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Experimental 3D Lab' : 'Deneysel 3D Laboratuvar', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'research') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('research', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Research Hub' : 'Araştırmalar', url: base });
    return crumbs;
  }

  if (route.portal === 'evidence_hub') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('evidence_hub', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Evidence Hub' : 'Bilimsel Kanıt Merkezi', url: base });
    return crumbs;
  }

  if (route.portal === 'evidence_constellation') {
    const hubUrl = `${PRODUCTION_DOMAIN}${getRoutePath('evidence_hub', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('evidence_constellation', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Evidence Hub' : 'Bilimsel Kanıt Merkezi', url: hubUrl });
    crumbs.push({ name: isEn ? 'Evidence Constellation' : 'Kanıt Ağı', url: base });
    return crumbs;
  }

  if (route.portal === 'prescribing_assistant') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('prescribing_assistant', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı', url: base });
    return crumbs;
  }

  if (route.portal === 'medcalc_hub') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('medcalc_hub', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: 'MedCalc Hub', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'lab_atlas') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('lab_atlas', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: 'LabAtlas', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'medpsych_nexus') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('medpsych_nexus', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: 'MedPsych Nexus', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'medications_hub') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('medications_hub', undefined, undefined, route.lang)}`;
    crumbs.push({
      name: isEn ? 'Pharmacology' : 'Farmakoloji',
      url: base
    });
    return crumbs;
  }

  if (route.portal === 'adverse_effects') {
    const pharmUrl = `${PRODUCTION_DOMAIN}${getRoutePath('medications_hub', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('adverse_effects', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Pharmacology' : 'Farmakoloji', url: pharmUrl });
    crumbs.push({
      name: isEn ? 'Psychiatric Side Effects Atlas' : 'Psikiyatrik Yan Etkiler Atlası',
      url: base
    });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'merak') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('merak', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'The Curiosity Lab' : 'Merak Keşif Alanı', url: base });
    if (route.targetId) {
      const parsed = parseMerakTarget(route.targetId);
      if (parsed?.kind === 'archive' && parsed.page > 1) {
        const archiveBase = `${PRODUCTION_DOMAIN}${getRoutePath('merak', undefined, 'archive', route.lang)}`;
        crumbs.push({ name: isEn ? 'Archive' : 'Arşiv', url: archiveBase });
      }
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'psychopedia') {
    crumbs.push({ name: 'Psychopedia', url: canonicalUrl });
    return crumbs;
  }

  if (route.portal === 'phenomena') {
    const hubUrl = `${PRODUCTION_DOMAIN}${getRoutePath('psychopedia', undefined, undefined, route.lang)}`;
    const phenBaseUrl = `${PRODUCTION_DOMAIN}${getRoutePath('phenomena', undefined, undefined, route.lang)}`;
    crumbs.push({ name: 'Psychopedia', url: hubUrl });
    crumbs.push({ name: 'Phenomena', url: phenBaseUrl });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'child_psychiatry') {
    crumbs.push({ name: isEn ? 'Child & Adolescent Psychiatry' : 'Çocuk & Ergen Psikiyatrisi', url: canonicalUrl });
    return crumbs;
  }

  if (route.portal === 'sexual_health') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('sexual_health', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji', url: portalUrl });
    if (route.targetId) {
      if (route.targetId.startsWith('modul/') || route.targetId.startsWith('module/')) {
        crumbs.push({ name: pageLabel, url: canonicalUrl });
      } else {
        const topic = findSexualHealthTopicBySlug(route.targetId);
        const mod = topic ? SEXUAL_HEALTH_MODULES.find((m) => m.id === topic.moduleId) : undefined;
        if (mod) {
          const modPath = getRoutePath(
            'sexual_health',
            undefined,
            isEn ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`,
            route.lang
          );
          crumbs.push({
            name: isEn ? mod.titleEn : mod.titleTr,
            url: `${PRODUCTION_DOMAIN}${modPath}`
          });
        }
        crumbs.push({ name: pageLabel, url: canonicalUrl });
      }
    }
    return crumbs;
  }

  if (route.portal === 'neuropsychiatry') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('neuropsychiatry', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri', url: portalUrl });
    if (route.targetId && !route.targetId.startsWith('cat:')) {
      const topic = findNeuropsychTopicBySlug(route.targetId);
      const cat = topic ? NEUROPSYCHIATRY_CATEGORY_MAP[topic.categoryId] : undefined;
      if (cat) {
        crumbs.push({
          name: `${cat.code} · ${isEn ? cat.nameEn : cat.nameTr}`,
          url: `${portalUrl}?cat=${cat.code}`
        });
      }
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'journey') {
    const aboutUrl = `${PRODUCTION_DOMAIN}${getRoutePath('about', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'About' : 'Hakkında', url: aboutUrl });
    crumbs.push({ name: isEn ? 'Our Journey' : 'Hikâyemiz', url: canonicalUrl });
    return crumbs;
  }

  crumbs.push({ name: pageLabel, url: canonicalUrl });
  return crumbs;
}

function buildRouteJsonLd(
  route: RouteState,
  title: string,
  description: string,
  canonicalUrl: string,
  breadcrumbs: SeoBreadcrumb[],
  extraNodes: Array<Record<string, unknown>> = [],
  citations?: string[],
  dateModified?: string
): Record<string, unknown> {
  const lang: AppLanguage = route.lang === 'en' ? 'en' : 'tr';
  const inLanguage = lang === 'en' ? 'en-US' : 'tr-TR';

  const pageType =
    route.portal === 'about' || route.portal === 'journey'
      ? 'AboutPage'
      : route.portal === 'contact'
        ? 'ContactPage'
        : route.portal === 'psychodynamic' && route.targetId
          ? 'Article'
          : 'MedicalWebPage';

  const includeWebApp =
    route.portal === 'home' ||
    route.portal === 'professional' ||
    route.portal === 'medications_hub' ||
    route.portal === 'prescribing_assistant' ||
    route.portal === 'evidence_hub' ||
    route.portal === 'evidence_constellation' ||
    route.portal === 'experimental';

  const normalizedExtraNodes = extraNodes.map((node) => {
    const nodeType = String(node['@type'] || '');
    if (node['@id']) return node;
    if (nodeType === 'FAQPage') {
      return { '@id': `${canonicalUrl}#faq`, ...node };
    }
    if (nodeType === 'DefinedTerm' || nodeType === 'MedicalCondition' || nodeType === 'Drug') {
      return { '@id': `${canonicalUrl}#entity`, ...node };
    }
    return node;
  });

  const entityNode = normalizedExtraNodes.find((n) => String(n['@id'] || '').endsWith('#entity'));
  const faqNode = normalizedExtraNodes.find((n) => String(n['@id'] || '').endsWith('#faq'));

  const webpageNode: Record<string, unknown> = {
    '@type': pageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage,
    isPartOf: { '@id': `${PRODUCTION_DOMAIN}/#website` },
    author: { '@id': `${PRODUCTION_DOMAIN}/#author` },
    publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${PRODUCTION_DOMAIN}/og-cover.jpg`,
      width: 1200,
      height: 800
    }
  };

  if (entityNode?.['@id']) {
    webpageNode.mainEntity = { '@id': String(entityNode['@id']) };
  } else if (faqNode?.['@id']) {
    webpageNode.mainEntity = { '@id': String(faqNode['@id']) };
  } else if (route.portal === 'about' || route.portal === 'contact') {
    webpageNode.mainEntity = { '@id': `${PRODUCTION_DOMAIN}/#organization` };
  } else if (includeWebApp && (!route.targetId || route.portal === 'home')) {
    webpageNode.mainEntity = { '@id': `${PRODUCTION_DOMAIN}/#webapp` };
  }

  if (dateModified) {
    webpageNode.dateModified = dateModified;
  }

  if (citations && citations.length > 0) {
    webpageNode.citation = citations.slice(0, 8);
  }

  if (pageType === 'MedicalWebPage') {
    webpageNode.medicalAudience =
      route.portal === 'professional' ||
      route.portal === 'medications_hub' ||
      route.portal === 'prescribing_assistant' ||
      route.portal === 'evidence_hub' ||
      route.portal === 'evidence_constellation' ||
      route.portal === 'medcalc_hub' ||
      route.portal === 'lab_atlas' ||
      route.portal === 'medpsych_nexus' ||
      route.portal === 'adverse_effects'
        ? [{ '@type': 'MedicalAudience', audienceType: 'Clinician' }]
        : route.portal === 'patient'
          ? [{ '@type': 'MedicalAudience', audienceType: 'Patient' }]
          : [
              { '@type': 'MedicalAudience', audienceType: 'Patient' },
              { '@type': 'MedicalAudience', audienceType: 'Clinician' }
            ];
  }

  if (pageType === 'Article') {
    webpageNode.headline = title;
    webpageNode.image = {
      '@type': 'ImageObject',
      url: `${PRODUCTION_DOMAIN}/og-cover.jpg`,
      width: 1200,
      height: 800
    };
  }

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': `${PRODUCTION_DOMAIN}/#website`,
      url: `${PRODUCTION_DOMAIN}/`,
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAMES,
      inLanguage: ['tr-TR', 'en-US'],
      publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
      creator: { '@id': `${PRODUCTION_DOMAIN}/#author` }
    },
    getCanonicalOrganizationNode(lang),
    getCanonicalAuthorNode(lang),
    ...(includeWebApp ? [getCanonicalWebAppNode(lang)] : []),
    webpageNode,
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumbs`,
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.url
      }))
    },
    ...normalizedExtraNodes
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}



const TR_MED_SOURCE_CLAUSES: Record<string, string> = {
  // Antidotlar, biyolojik ajanlar, tamponlar ve özgül non-CYP yolaklar
  naloxone: 'UGT2B7 glukuronidasyon (30–90 dk yarı ömür); parenteral/intranazal dozaj ve uzun etkili opioidlerde tekrarlayan solunum depresyonu izlemi',
  flumazenil: 'karaciğer esteraz hidrolizi (40–80 dk ultra-kısa yarı ömür, CYP-bağımsız); yeniden sedasyon ve nöbet eşiği riski izlemi',
  thiamine: 'B1 vitamini (magnezyum gerektiren TPP kofaktörü); Wernicke ensefalopatisinde glukoz öncesi parenteral dozaj ve güvenlik izlemi',
  sodium_bicarbonate: 'IV alkalinizan tampon ve Na+ gradient antidotu (QRS >=100 ms TCA kardiyotoksisitesi); kan pH, serum K+ ve EKG izlemi',
  acetylcysteine: 'karaciğer deasetilasyonu (~5.6 saat yarı ömür; sistein/glutatyon öncülü); dozaj, anafilaktoid reaksiyon ve KCFT izlemi',
  lecanemab: 'proteolitik katabolizma (~5–7 gün yarı ömür, CYP450 etkileşimi yok); anti-amiloid IgG1 infüzyon dozajı, APOE ve ARIA MRI izlemi',
  donanemab: 'proteolitik katabolizma (~12 gün yarı ömür, CYP450 etkileşimi yok); anti-amiloid infüzyon dozajı, ARIA-E/H MRI ve güvenlik izlemi',
  l_methylfolate: 'MTHFR/DHFR basamağını bypass eden aktif folat (~3–5 saat yarı ömür, CYP etkileşimi yok); ek MDD dozu ve B12 eksikliği dışlaması',
  dantrolene: 'sarkoplazmik RYR1 kalsiyum kanal blokajı (~4–8 saat IV yarı ömür; hepatik metabolizma); NMS/malign hipertermi dozajı, KCFT ve solunum izlemi',
  disulfiram: 'irreversibl ALDH inhibisyonu (60–120 saat yarı ömür; kesim sonrası 7–14 gün etki) ve CYP2E1/2C9 inhibisyonu; etanol reaksiyonu, KCFT ve varfarin izlemi',
  sodium_oxybate: 'GHB dehidrogenaz metabolizması (~30–60 dk yarı ömür, CYP-dışı; valproat düzeyi artırır); bölünmüş gece dozu, solunum ve REMS izlemi',
  cyproheptadine: '5-HT2/H1 antagonisti (hepatik glukuronidasyon ve oksidasyon, ~8–16 saat yarı ömür); serotonin sendromu dozajı ve antikolinerjik izlem',
  bromocriptine: 'dopamin agonisti (primer CYP3A4 metabolizması, ~6–15 saat yarı ömür); NMS dozajı, hipotansiyon ve güçlü CYP3A4 inhibitörü önlemleri',

  // Başlıca renal atılım / minimal hepatik metabolizma
  lithium: 'değişmeden renal atılım (karaciğerde metabolize edilmez, 18–24 saat yarı ömür); 12. saat serum düzeyi, eGFR/TSH ve NSAİİ/tiyazid/ACEİ izlemi',
  pregabalin: 'değişmeden renal atılım (karaciğer CYP450 metabolizması yok, 6 saat yarı ömür); CrCl doz ayarı, sedasyon ve solunum depresyonu izlemi',
  gabapentin: 'değişmeden renal atılım (karaciğer CYP450 metabolizması yok, 5–7 saat yarı ömür); CrCl doz ayarı, sedasyon ve solunum depresyonu izlemi',
  amisulpride: 'büyük oranda değişmeden renal atılım (minimal hepatik metabolizma, 12 saat yarı ömür); renal doz ayarı, QTc uzaması ve prolaktin izlemi',
  sulpiride: 'ağırlıklı değişmeden renal atılım (minimal hepatik metabolizma, 6–8 saat yarı ömür); renal doz ayarı, prolaktin ve QTc güvenlik izlemi',
  paliperidone: 'minimal hepatik metabolizma (%59 değişmeden renal atılım; minör CYP2D6/3A4, 23 saat yarı ömür); renal doz, metabolik ve prolaktin izlemi',
  paliperidone_lai_1m: 'minimal hepatik metabolizma (%59 değişmeden renal atılım, 25–49 gün yarı ömür); deltoid yükleme, renal ayar ve metabolik/prolaktin izlemi',
  paliperidone_lai_3m: 'minimal hepatik metabolizma ile renal atılım (84–139 gün yarı ömür); PP1M stabilizasyonu, enjeksiyon aralığı ve metabolik izlem',
  acamprosate: 'karaciğerde metabolize olmaz (değişmeden renal atılım, 20–33 saat yarı ömür); CrCl doz ayarı ve alkol sürdürüm güvenlik izlemi',
  varenicline: 'minimal hepatik metabolizma (%92 değişmeden renal atılım, CYP etkileşimi yok, 24 saat yarı ömür); CrCl doz ayarı ve nöropsikiyatrik izlem',
  memantine: 'minimal hepatik metabolizma ve ağırlıklı renal klirens (60–80 saat yarı ömür); ağır böbrek yetmezliğinde doz tavanı ve tolerabilite izlemi',
  solriamfetol: 'minimal hepatik metabolizma (%95 değişmeden renal atılım, ~7.1 saat yarı ömür, CYP etkileşimi yok); CrCl doz ayarı, tansiyon ve nabız izlemi',
  amantadine: '>%90 değişmeden renal atılım (10–17 saat yarı ömür); CrCl doz ayarı, antikolinerjik/MSS etkileri ve ani kesim riski izlemi',
  pramipexole: '>%90 renal tübüler sekresyon (minimal CYP metabolizması, 8–12 saat yarı ömür); CrCl doz ayarı, dürtü kontrolü ve ortostaz izlemi',
  cytisine: 'değişmeden renal atılım (~4.8 saat yarı ömür, CYP450 ilaç etkileşimi yok); 25 günlük azaltma şeması, renal önlemler ve tolerabilite izlemi',
  topiramate: 'ağırlıklı değişmeden renal atılım (~%70, 21 saat yarı ömür) ve >=200 mg/gün zayıf CYP3A4 indüksiyonu; metabolik asidoz ve gebelik önlemleri',
  desvenlafaxine: 'UGT glukuronidasyonu ve ~%45 değişmeden renal atılım (CYP2D6-bağımsız, 11 saat yarı ömür); renal doz, tansiyon ve kesim izlemi',
  milnacipran: '~%50–60 değişmeden renal atılım ve karbamoil glukuronidasyon (minimal CYP etkileşimi, 6–8 saat yarı ömür); renal doz ve tansiyon/nabız izlemi',

  // UGT / esteraz / sitozolik / deiyodinasyon / beta-oksidasyon / non-CYP yolaklar
  lamotrigine: 'UGT1A4 glukuronidasyonu (25–33 saat yarı ömür); yavaş titrasyon, valproat/karbamazepin UGT etkileşimleri ve SJS/TEN döküntü izlemi',
  valproate: 'UGT glukuronidasyonu, beta-oksidasyon ve CYP2C9 (lamotrijin UGT klirensini inhibe eder); KCFT, amonyak, trombosit ve gebelik önleme kuralları',
  lorazepam: 'doğrudan UGT glukuronidasyonu (CYP450-bağımsız "LOT" ajanı, 10–20 saat yarı ömür); sedasyon, bağımlılık ve azaltma izlemi',
  oxazepam: 'doğrudan UGT glukuronidasyonu (CYP450-bağımsız "LOT" ajanı, 5–15 saat yarı ömür); karaciğer dostu profil, sedasyon ve yoksunluk izlemi',
  temazepam: 'UGT2B7 doğrudan glukuronidasyonu (CYP450-bağımsız, 8–15 saat yarı ömür, aktif metabolit yok); ertesi gün sedasyon ve bağımlılık izlemi',
  oxcarbazepine: 'hepatik sitozolik redüksiyon ve UGT glukuronidasyonu (8–10 saat yarı ömür; zayıf CYP3A4 indükleyicisi); hiponatremi ve HLA-B*1502 izlemi',
  rivastigmine: 'hedef kolinesteraz esteraz hidrolizi (Plazma 1.5 saat; enzim inhibisyonu ~9–10 saat, CYP450 kullanmaz); oral/bant titrasyonu ve Gİ/bradikardi izlemi',
  methylphenidate: 'CES1A1 karboksilesteraz hidrolizi (IR: 2-3.5 saat, OROS ~10–12 saat; minimal CYP450); kardiyovasküler vital ve büyüme izlemi',
  dexmethylphenidate: 'CES1A1 de-esterifikasyonu (~2.2 - 3 saat IR yarı ömür, minimal CYP450 etkileşimi); XR kinetiği, kan basıncı, nabız ve büyüme izlemi',
  lisdexamfetamine: 'CYP450-bağımsız eritrosit hidrolizi ile aktif d-amfetamin (CYP2D6/renal pH atılımı); tansiyon, nabız, iştah ve büyüme izlemi',
  naltrexone: 'hepatik sitozolik dihidrodiol dehidrogenaz (CYP450 kullanmaz, 4 saat/13 saat 6-beta-naltreksol); opioid-arındırma doğrulaması ve KCFT izlemi',
  brexanolone: 'ekstrahepatik keto-redüksiyon, glukuronidasyon ve sülfatasyon (~9 saat yarı ömür, CYP-bağımsız); 60 saatlik IV protokol ve sedasyon/hipoksi izlemi',
  liothyronine: 'karaciğer deiyodinasyon ve glukuronidasyonu (~1 - 2.5 gün yarı ömür, CYP450 değil); T3 doz titrasyonu, aritmi ve TSH baskılanması izlemi',
  levothyroxine: 'periferik T4→T3 deiyodinasyonu (~6–7 gün yarı ömür; karbamazepin/sertralin gereksinimi artırabilir); TSH ve kardiyak izlem',
  tianeptine: 'beta-oksidasyon ve N-demetilasyon (2.5 - 3 saat yarı ömür, minimal CYP450 bağımlılığı); 3x1 dozaj, hepatotoksisite ve suistimal izlemi',
  asenapine: 'UGT1A4 doğrudan glukuronidasyonu ve CYP1A2 (24 saat yarı ömür; fluvoksamin düzeyi artırır); sublingual emilim, EPS ve metabolik izlem',
  olanzapine: 'UGT1A4 glukuronidasyonu ve CYP1A2 (21–54 saat yarı ömür; sigara/fluvoksamin etkiler); kilo, glukoz, lipid ve sedasyon izlemi',
  olanzapine_lai: 'UGT1A4 glukuronidasyonu ve CYP1A2 (~30 gün yarı ömür; sigara düzeyi düşürür); enjeksiyon sonrası 3 saat PDSS ve metabolik izlem',
  olanzapine_samidorphan: 'CYP1A2/UGT1A4 (olanzapin) ve CYP3A4 (samidorfan) klirensi; opioid-dışı başlangıç doğrulaması ve metabolik/sedasyon izlemi',
  viloxazine: 'CYP2D6/UGT1A9/2B15 metabolizması (~7 saat yarı ömür) ve güçlü CYP1A2 inhibisyonu; kan basıncı, nabız ve intihar riski izlemi',
  buprenorphine: 'CYP3A4 ve UGT1A1/1A3 metabolizması (24–42 saat sublingual yarı ömür); presipite yoksunluk, MSS depresanları ve KCFT izlemi',
  trifluoperazine: 'hepatik glukuronidasyon ile CYP1A2/CYP2D6 (12–24 saat yarı ömür); dozaj, EPS/tardif diskinezi ve metabolik izlem',
  fluphenazine: 'CYP2D6 ve UGT metabolizması (oral 15 saat, dekanoat 7–10 gün yarı ömür); güçlü CYP2D6 inhibitörleri ve EPS/diskinezi izlemi',
  zaleplon: 'başlıca aldehit oksidaz ve minör CYP3A4 (~1 saat ultra-kısa yarı ömür); dozaj, kompleks uyku davranışları ve bağımlılık izlemi',
  ziprasidone: 'aldehit oksidaz (~2/3) ve CYP3A4 (~1/3) metabolizması (7 saat yarı ömür); >=500 kcal öğünle emilim, QTc ve elektrolit izlemi',
  clonidine: '~%50 karaciğer (minör CYP2D6) ve ~%50 değişmeden renal atılım (12–16 saat yarı ömür); tansiyon, bradikardi ve rebound hipertansiyon izlemi',
  xanomeline_trospium: 'CYP2D6/FMO (ksanomelin ~5 saat) ve renal tübüler sekresyon (trospiyum ~6 saat); aç karnına dozaj, Gİ/antikolinerjik ve KCFT/renal izlem',

  // Yüksek etkileşimli CYP ve MAO / oksidasyon nüanslı ajanlar
  clozapine: 'CYP1A2 (ana yol; sigara/fluvoksamin düzeyi değiştirir), CYP3A4/CYP2D6; ANC, miyokardit, ileus ve plazma düzeyi izlemi',
  carbamazepine: 'güçlü CYP3A4, CYP2C9, CYP1A2 ve UGT indükleyicisi (otoindüksiyon); HLA-B*1502, tam kan/sodyum ve ilaç etkileşimi izlemi',
  fluvoxamine: 'CYP1A2/CYP2D6 metabolizması ve güçlü CYP1A2/CYP2C19 inhibisyonu (klozapin/ramelteon düzeyini artırır); dozaj ve etkileşim izlemi',
  fluoxetine: 'CYP2D6/CYP2C9 metabolizması ve güçlü CYP2D6 inhibisyonu (norkluoksetin ~7–15 gün); yıkama süresi ve ilaç etkileşimi izlemi',
  paroxetine: 'CYP2D6 metabolizması ve güçlü CYP2D6 inhibisyonu (21 saat yarı ömür); antikolinerjik yük, gebelik uyarısı ve kesim izlemi',
  bupropion: 'CYP2B6 metabolizması (21 saat yarı ömür) ve güçlü CYP2D6 inhibisyonu; doza bağımlı nöbet eşiği ve etkileşim izlemi',
  thioridazine: 'CYP2D6 metabolizması (21–24 saat yarı ömür; CYP2D6 inhibitörleri ve zayıf metabolize edicilerde QTc nedeniyle kontrendike); EKG izlemi',
  methadone: 'CYP3A4, CYP2B6 ve CYP2C19 metabolizması (geniş 8–59 saat yarı ömür); QTc uzaması, solunum depresyonu ve etkileşim izlemi',
  clorazepate: 'mide asidinde aktif nordazepama hidroliz (40–100+ saat yarı ömür) ve CYP3A4/CYP2C19; sedasyon ve bağımlılık izlemi',
  nicotine_replacement: 'CYP2A6 metabolizması (~2 saat yarı ömür; saf NRT tütün dumanı PAH’ları gibi CYP1A2’yi indüklemez); kardiyovasküler ve doz izlemi',
  dextromethorphan_bupropion: 'CYP2D6 (bupropion ile hedeflenen inhibisyon) ve CYP2B6 metabolizması (~22 saat yarı ömür); nöbet eşiği ve tansiyon izlemi',
  dextromethorphan_quinidine: 'CYP2D6 (düşük doz kinidin blokajı) ve CYP3A4 metabolizması (~13 saat yarı ömür); QTc uzaması ve ilaç etkileşimi izlemi',
  modafinil: 'CYP3A4 substrat/indükleyicisi (hormonal kontrasepsiyonu azaltır) ve CYP2C19 inhibitörü (12–15 saat yarı ömür); döküntü ve KB izlemi',
  armodafinil: 'hepatik hidroliz ve CYP3A4 indüksiyonu (hormonal kontrasepsiyonu azaltır) + CYP2C19 inhibisyonu (~15 saat); döküntü ve KB izlemi',
  pitolisant: 'CYP2D6 (ana yol) ve CYP3A4 + CYP3A4 indüksiyonu (10–20 saat yarı ömür); QTc, hormonal kontrasepsiyon ve doz ayarı izlemi',
  riluzole: 'CYP1A2 (ana yol; fluvoksamin düzeyi artırır) ve UGT glukuronidasyonu (~12 saat yarı ömür); KCFT/transaminaz ve nötropeni izlemi',
  esketamine: 'CYP2B6 ve CYP3A4 metabolizması (noresketamin 7–12 saat yarı ömür); klinik gözetim, kan basıncı, dissosiyasyon ve sedasyon izlemi',
  racemic_ketamine: 'CYP2B6, CYP3A4 ve CYP2C9 metabolizması (2.5–3 saat yarı ömür; norketamin); hemodinamik, dissosiyasyon ve mesane izlemi',
  clobazam: 'CYP3A4 ve CYP2C19 metabolizması (N-dezmetilklobazam 71–82 saat; CBD/fluvoksamin artırır); sedasyon ve azaltma izlemi',
  medazepam: 'CYP3A4 ve CYP2C19 ile diazepam/nordazepama ön ilaç dönüşümü (36–200 saat aktif metabolit); birikim ve sedasyon izlemi',
  flurazepam: 'CYP3A4/hepatik oksidasyon (Ana ilaç 2.3 saat; N-dezalkilflurazepam 47–100+ saat); ertesi gün sedasyon ve yaşlıda düşme/birikim izlemi',
  chlordiazepoxide: 'CYP3A4/hepatik oksidasyon (36–200+ saat aktif metabolitler); siroz/yaşlı birikim, sedasyon ve yoksunluk izlemi',

  // CYP alt tipi monografta ayrıştırılmamış hepatik/MAO yolakları
  biperiden: 'hepatik hidroksilasyon (18–24 saat yarı ömür); antikolinerjik dozaj, deliryum/idrar retansiyonu ve dar açılı glokom önlemleri',
  trihexyphenidyl: 'karaciğer hidroksilasyonu (6–10 saat yarı ömür); antikolinerjik dozaj, konfüzyon/idrar retansiyonu ve glokom önlemleri',
  benztropine: 'karaciğer metabolizması (~12–24 saat yarı ömür); antikolinerjik sinerji, deliryum ve dar açılı glokom güvenlik izlemi',
  prazosin: 'karaciğerde yoğun metabolizma (2–3 saat yarı ömür); düşük başlangıç, ilk doz ortostatik hipotansiyonu ve kan basıncı izlemi',
  molindone: 'karaciğerde yoğun metabolizma (~1.5 - 2 saat yarı ömür; klinik etki daha uzun); dozaj, EPS/tardif diskinezi ve prolaktin izlemi',
  tranylcypromine: 'hızlı hepatik metabolizma ve irreversibl MAO-A/B inhibisyonu (~2.5 saat yarı ömür; kesimde 14 gün etki); tiramin diyeti ve KB izlemi',
  phenelzine: 'MAO ile asetilasyon/oksidasyon (~11.6 saat yarı ömür; farmakodinamik etki ~14 gün); tiramin diyeti, yıkama süresi ve KB izlemi',
  hydroxyzine: 'alkol dehidrogenaz ile setirizine dönüşüm ve minör CYP3A4/2D6 (14–25 saat yarı ömür); QTc, sedasyon ve antikolinerjik izlem',
  flupenthixol: 'kısmi CYP450 ve glukuronidasyon (oral 35 saat; depo ~17 gün yarı ömür); dozaj, EPS/tardif diskinezi ve metabolik izlem',
  pericyazine: 'hepatik oksidasyon ve konjugasyon (CYP2D6/3A4, ~12 saat yarı ömür); dozaj, sedasyon, ortostaz ve EPS izlemi',
  triazolam: 'CYP3A4 zorunlu ana yol (1.5 - 5.5 saat en kısa etkili oral BZD); güçlü CYP3A4 inhibitör kontrendikasyonu ve amnezi/rebound izlemi'
};

function extractDecimalSafeTrHalfLife(genericName: string, rawHalfLife: string): string {
  const escaped = genericName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const withoutName = String(rawHalfLife || '')
    .replace(new RegExp(`^${escaped}\\s*:\\s*`, 'i'), '')
    .trim();
  const primarySegment = withoutName
    .split(/(?<!\d)\.(?!\d)|[;(]/)[0]
    .split('·')[0]
    .replace(/!+$/g, '')
    .trim();
  if (!primarySegment) return '';
  return primarySegment.length <= 26 ? primarySegment : '';
}

function buildTrMedPharmacologyMeta(med: (typeof MEDICATIONS_DATA)[number]): string {
  const twoBrands = med.brandNamesTR
    .map((b) => b.replace(/\s*\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(', ');
  const brandsPart = twoBrands && twoBrands.length <= 26 ? ` (${twoBrands})` : '';
  const halfLifePart = extractDecimalSafeTrHalfLife(med.genericName, med.halfLife);
  const specificClause = TR_MED_SOURCE_CLAUSES[med.id];

  if (specificClause) {
    const candidates = [
      `${med.genericName}${brandsPart}: ${med.drugClass}; ${specificClause}.`,
      `${med.genericName}: ${med.drugClass}; ${specificClause}.`,
      `${med.genericName}: endikasyonlar, dozaj, ${specificClause}.`
    ];
    return candidates.find((c) => c.length <= 220) || candidates[candidates.length - 1];
  }

  const metJoined = (med.metabolismEnzymes || []).join('; ');
  const cypMatches = metJoined.match(/CYP(?:1A2|2A6|2B6|2C8|2C9|2C19|2D6|2E1|3A4|3A5)/gi) || [];
  const cypList = Array.from(new Set(cypMatches.map((c) => c.toUpperCase())));
  const hasInhib = /inhibit|inhibe/i.test(metJoined);
  const hasInduc = /indük/i.test(metJoined);
  const pkPhrase =
    cypList.length >= 2
      ? `${cypList.slice(0, 3).join('/')} metabolizması${hasInhib ? ' ve enzim inhibisyonu' : hasInduc ? ' ve enzim indüksiyonu' : ''}`
      : cypList.length === 1
        ? `${cypList[0]} metabolizması${hasInhib ? ' ve enzim inhibisyonu' : hasInduc ? ' ve enzim indüksiyonu' : ''}`
        : 'hepatik farmakokinetik yolak';

  const candidates = [
    halfLifePart
      ? `${med.genericName}${brandsPart}: endikasyonlar, başlangıç-hedef doz, yarı ömür (${halfLifePart}), ${pkPhrase} ve güvenlik izlemi.`
      : '',
    `${med.genericName}${brandsPart}: endikasyonlar, başlangıç-hedef doz, ${pkPhrase} ve klinik güvenlik izlemi.`,
    `${med.genericName} (${med.drugClass}): endikasyonlar, dozaj, ${pkPhrase} ve güvenlik izlemi.`,
    `${med.genericName}: endikasyonlar, dozaj, ${pkPhrase} ve klinik izlem monografı.`
  ].filter(Boolean);

  return candidates.find((c) => c.length <= 220) || candidates[candidates.length - 1];
}

/**
 * Get comprehensive, accurate bilingual SEO metadata & Schema.org JSON-LD for any route.
 */
export function getSeoMetadataForRoute(route: RouteState): SeoMetadata {
  const lang: AppLanguage = route.lang === 'en' ? 'en' : 'tr';
  const trPath = getRoutePath(route.portal, route.section, route.targetId, 'tr');
  const enPath = getRoutePath(route.portal, route.section, route.targetId, 'en');
  const currentPath = lang === 'en' ? enPath : trPath;

  const trUrl = `${PRODUCTION_DOMAIN}${trPath === '/' ? '/' : trPath}`;
  const enUrl = `${PRODUCTION_DOMAIN}${enPath === '/' ? '/' : enPath}`;
  const canonicalUrl = `${PRODUCTION_DOMAIN}${currentPath === '/' ? '/' : currentPath}`;
  const ogLocale: 'tr_TR' | 'en_US' = lang === 'en' ? 'en_US' : 'tr_TR';
  const siteName: 'TRPsikiyatri' = 'TRPsikiyatri';
  const alternateUrls = {
    tr: trUrl,
    en: enUrl,
    xDefault: trUrl
  };
  const noIndex = isNoIndexRoute(route);

  if (route.isNotFound) {
    return lang === 'en'
      ? {
          title: 'Page Not Found (404) | TRPsikiyatri',
          description: 'The requested psychiatry guide or clinical reference page could not be found on TRPsikiyatri.',
          canonicalUrl: '',
          ogType: 'website',
          lang,
          ogLocale,
          siteName,
          alternateUrls: { tr: '', en: '', xDefault: '' },
          is404: true,
          noIndex: true
        }
      : {
          title: 'Sayfa Bulunamadı (404) | TRPsikiyatri',
          description: 'Aradığınız psikiyatri rehberi veya klinik başvuru sayfası TRPsikiyatri üzerinde bulunamadı.',
          canonicalUrl: '',
          ogType: 'website',
          lang,
          ogLocale,
          siteName,
          alternateUrls: { tr: '', en: '', xDefault: '' },
          is404: true,
          noIndex: true
        };
  }

  const finalize = (
    titleRaw: string,
    description: string,
    ogType: string,
    crumbLabel: string,
    extraNodes: Array<Record<string, unknown>> = [],
    overrideNoIndex?: boolean,
    citations?: string[],
    dateModified?: string
  ): SeoMetadata => {
    const title = normalizeBrandSuffix(titleRaw);
    const selectiveOverride = SELECTIVE_META_DESC_OVERRIDES[currentPath];
    const effectiveDescription = selectiveOverride ?? description;
    const cleanDescription =
      route.portal === 'home'
        ? effectiveDescription
        : formatCleanMetaDescription(effectiveDescription, selectiveOverride ? 235 : 225);
    const breadcrumbs = buildBreadcrumbs(route, crumbLabel, canonicalUrl);
    const effectiveNoIndex = overrideNoIndex ?? noIndex;
    const verifiedDateModified = effectiveNoIndex
      ? undefined
      : dateModified ?? SEO_VERIFIED_DATES[currentPath];
    return {
      title,
      description: cleanDescription,
      canonicalUrl,
      ogType,
      lang,
      ogLocale,
      siteName,
      alternateUrls,
      breadcrumbs,
      dateModified: verifiedDateModified,
      noIndex: effectiveNoIndex,
      jsonLd: effectiveNoIndex
        ? undefined
        : buildRouteJsonLd(
            route,
            title,
            effectiveDescription,
            canonicalUrl,
            breadcrumbs,
            extraNodes,
            citations,
            verifiedDateModified
          )
    };
  };

  if (lang === 'en') {
    return getEnglishSeoMetadata(route, finalize);
  }

  // --- TURKISH ROUTES ---
  if (route.portal === 'home') {
    return finalize(
      'TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber',
      'Hekim liderliğinde bilimsel psikiyatri, ruh sağlığı ve psikofarmakoloji platformu. Klinik rehberler, ilaç bilgileri ve hesaplayıcılar.',
      'website',
      'TRPsikiyatri Ana Sayfa',
      [],
      undefined,
      [
        'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR), 2022.',
        'World Health Organization (WHO). International Classification of Diseases 11th Revision (ICD-11), 2022.',
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
      ]
    );
  }

  if (route.portal === 'explore') {
    return finalize(
      'Keşfet — Tüm Modüller, Klinik Araçlar ve Kaynaklar | TRPsikiyatri',
      `TRPsikiyatri Keşfet: ${DISORDERS_DATA.length} tanı rehberi, ${MEDICATIONS_DATA.length} ilaç monografı, Psikiyatri A–Z, ölçekler, QTc/CYP450 araçları ve 3D laboratuvarlar.`,
      'website',
      'Keşfet'
    );
  }

  if (route.portal === 'resources') {
    return finalize(
      'Klinik Kaynaklar Merkezi | Ölçekler, İlaç Bilgileri & Kılavuzlar | TRPsikiyatri',
      `Valide edilmiş psikiyatri ölçekleri, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, 25 klinik kılavuz ve psikoterapi yaklaşımları tek merkezde.`,
      'website',
      'Klinik Kaynaklar',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  if (route.portal === 'research') {
    return finalize(
      'Araştırmalar & Bilimsel Yenilikler Merkezi | Psikiyatri Literatürü | TRPsikiyatri',
      'Ksanomelin-trospiyum (EMERGENT), zuranolon (SKYLARK), ELEKT-D ketamin vs EKT, GLP-1 AKB çalışması, CPIC farmakogenomik ve STAR*D/CATIE/BALANCE klasik çalışmaları.',
      'website',
      'Araştırmalar & Bilimsel Yenilikler',
      [],
      undefined,
      [
        'Kaul I, et al. EMERGENT-2 KarXT Phase 3 RCT. Lancet 2024; PMID: 38104575',
        'Anand A, et al. ELEKT-D Ketamine vs ECT. N Engl J Med 2023; DOI: 10.1056/NEJMoa2302399',
        'Hendershot CS, et al. Semaglutide in Alcohol Use Disorder. JAMA Psychiatry 2025; PMID: 39937469',
        'Bousman CA, et al. CPIC Guideline for CYP2D6/CYP2C19 & SSRIs. Clin Pharmacol Ther 2023; PMID: 37032427'
      ]
    );
  }

  if (route.portal === 'evidence_hub') {
    return finalize(
      'Evidence Hub — Bilimsel Kanıt Merkezi | TRPsych Labs | TRPsikiyatri',
      'APA, CANMAT, NICE ve TPD kılavuz karşılaştırmaları, psikiyatri araştırma kütüphanesi, FDA/EMA/TİTCK güncellemeleri ve kanıt özetleri.',
      'website',
      'Bilimsel Kanıt Merkezi',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)'
      ]
    );
  }

  if (route.portal === 'evidence_constellation') {
    return finalize(
      'Kanıt Ağı — Bilimsel Bilgi ve Klinik İlişki Ağı | TRPsikiyatri',
      'Psikiyatrik bozukluklar, belirtiler, ilaçlar, nörobiyoloji devreleri, klinik araçlar ve kılavuzlar arasındaki doğrulanmış ilişkileri keşfedin.',
      'website',
      'Kanıt Ağı',
      [],
      undefined,
      [
        'DSM-5-TR (American Psychiatric Association, 2022)',
        'ICD-11 Clinical Descriptions and Diagnostic Requirements (WHO)',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology (5th Ed.)'
      ]
    );
  }

  if (route.portal === 'prescribing_assistant') {
    return finalize(
      'Reçeteleme Asistanı — Organ Fonksiyonu & İlaç Güvenliği | TRPsikiyatri',
      `Psikofarmakolojide böbrek (CrCl), karaciğer (Child-Pugh / CYP450) ve kardiyak (QTc) ilaç güvenliği, yan yana karşılaştırma ve ${MEDICATIONS_DATA.length} ilaç monografı erişimi.`,
      'website',
      'Reçeteleme Asistanı',
      [],
      undefined,
      [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber’s Guide.',
        'FDA / EMA / TITCK Official Prescribing Information'
      ]
    );
  }

  if (route.portal === 'medcalc_hub') {
    if (route.targetId) {
      const calc = findMedCalcBySlug(route.targetId);
      if (calc) {
        return finalize(
          `${calc.titleTr} — MedCalc Hub | TRPsikiyatri`,
          calc.shortDescTr,
          'article',
          calc.titleTr
        );
      }
    }
    return finalize(
      'MedCalc Hub — Multidisipliner Klinik Hesaplayıcılar | TRPsikiyatri',
      'Renal (CKD-EPI 2021, VYA, uACR), hepatoloji (Child-Pugh, FIB-4, APRI), kardiyovasküler, endokrin ve elektrolit hesaplayıcıları.',
      'website',
      'MedCalc Hub'
    );
  }

  if (route.portal === 'lab_atlas') {
    if (route.targetId) {
      const lab = findLabAtlasMetaBySlug(route.targetId);
      if (lab) {
        return finalize(
          `${lab.nameTr} — LabAtlas Klinik Laboratuvar | TRPsikiyatri`,
          lab.shortSummaryTr,
          'article',
          lab.nameTr
        );
      }
    }
    return finalize(
      'LabAtlas — Multidisipliner Klinik Laboratuvar Atlası | TRPsikiyatri',
      '50 klinik laboratuvar parametresi: referans aralıkları, tanısal eşikler, terapötik hedefler, kritik değerler ve psikofarmakoloji TDM izlemi.',
      'website',
      'LabAtlas'
    );
  }

  if (route.portal === 'medpsych_nexus') {
    if (route.targetId) {
      const topic = findMedPsychMetaBySlug(route.targetId);
      if (topic) {
        return finalize(
          `${topic.titleTr} — MedPsych Nexus | TRPsikiyatri`,
          topic.shortSummaryTr,
          'article',
          topic.titleTr
        );
      }
    }
    return finalize(
      'MedPsych Nexus — Sistemik Tıp & Psikiyatri Rehberi | TRPsikiyatri',
      'Endokrin, kardiyovasküler, renal, hepatik, nörolojik ve hematolojik hastalıklar ile psikiyatri/psikofarmakoloji arasındaki 40 klinik etkileşim başlığı.',
      'website',
      'MedPsych Nexus'
    );
  }

  if (route.portal === 'medications_hub') {
    return finalize(
      'Klinik Farmakoloji & Farmakovijilans — Psikofarmakoloji ve İlaç Güvenliği | TRPsikiyatri',
      `${MEDICATIONS_DATA.length} psikotrop monografı, ${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} yan etki incelemesi, ilaç etkileşimleri ve Reçeteleme Asistanı.`,
      'website',
      'Farmakoloji',
      [],
      undefined,
      [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber’s Guide.',
        'FDA / EMA / MHRA / TITCK Official Prescribing Information'
      ],
      '2026-12-19'
    );
  }

  if (route.portal === 'adverse_effects') {
    if (route.targetId) {
      const art = findAdverseEffectArticleBySlug(route.targetId);
      if (art) {
        const citations = art.referenceIds
          .map((id) => ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL[id]?.title)
          .filter((t): t is string => Boolean(t));
        const descCandidate =
          /(?:…|\.\.\.)\s*$/.test(art.metaDescriptionTR) || art.directAnswerTR.length <= 225
            ? art.directAnswerTR
            : art.metaDescriptionTR;
        return finalize(
          art.metaTitleTR,
          pickCleanMetaDesc(descCandidate, `${art.titleTR}: kanıta dayalı psikiyatrik yan etki profili ve klinik güvenlik özeti.`, 225),
          'article',
          art.titleTR,
          [],
          undefined,
          citations,
          art.structuredMetadata.editorialDate
        );
      }
    }
    return finalize(
      'İlaçların Psikiyatrik Yan Etkileri ve Güvenlik Atlası | TRPsikiyatri',
      `GLP-1, finasterid, izotretinoin, montelukast, steroid, florokinolon, statin ve beta blokerler için ${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} psikiyatrik güvenlik incelemesi.`,
      'website',
      'Psikiyatrik Yan Etkiler Atlası',
      [],
      undefined,
      undefined,
      '2026-12-19'
    );
  }

  if (route.portal === 'merak') {
    const parsed = parseMerakTarget(route.targetId);
    if (parsed?.kind === 'archive') {
      if (parsed.page <= 1) {
        return finalize(
          'Merak Arşivi — 100 Psikiyatri ve Fenomenoloji Kavramı | TRPsikiyatri',
          `Merak keşif alanının ${MERAK_ENTRIES.length} çift dilli psikiyatri fenomeni, nöropsikiyatri sendromu ve kültür kavramını kapsayan alfabetik arşivi (${MERAK_SOURCES.length} kaynak bağlantılı).`,
          'website',
          'Merak Arşivi'
        );
      }
      return finalize(
        `Merak Arşivi · Sayfa ${parsed.page} / ${MERAK_ARCHIVE_TOTAL_PAGES} | TRPsikiyatri`,
        `Merak alfabetik arşivinin ${parsed.page}. sayfası (sayfa başına 12 kavram): kaynak bağlantılı psikiyatri ve fenomenoloji terimleri.`,
        'website',
        `Sayfa ${parsed.page}`
      );
    }
    if (parsed?.kind === 'concept') {
      const entry = parsed.entry;
      const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
      const citations = getMerakSourcesForEntry(entry).map((s) => s.title);
      return finalize(
        `${entry.name.tr} (${entry.clinicalStatus.tr}) — Merak | TRPsikiyatri`,
        pickCleanMetaDesc(
          entry.definition.tr,
          `${entry.name.tr} (${cat?.tr || 'Merak'}): ${entry.definition.tr}`
        ),
        'article',
        entry.name.tr,
        [
          {
            '@type': 'DefinedTerm',
            name: entry.name.tr,
            alternateName: entry.name.en,
            description: entry.definition.tr,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/merak/arsiv`
          }
        ],
        undefined,
        citations
      );
    }
    const rare25 =
      route.targetId && !route.targetId.startsWith('candidate:')
        ? findRare25StandaloneBySlug(route.targetId)
        : undefined;
    if (rare25) {
      const cat = MERAK_CATEGORIES_MAP[rare25.merakCategoryId];
      return finalize(
        `${rare25.name.tr} — Merak | TRPsikiyatri`,
        pickCleanMetaDesc(
          rare25.intro.tr,
          `${rare25.name.tr} (${cat?.tr || 'Merak'}): fenomenolojik tanım, klinik çerçeve ve bilimsel özet.`
        ),
        'article',
        rare25.name.tr,
        [
          {
            '@type': 'DefinedTerm',
            name: rare25.name.tr,
            alternateName: rare25.name.en,
            description: rare25.intro.tr,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/merak`
          }
        ]
      );
    }
    return finalize(
      'MERAK — Psikiyatri ve Zihin Bilimi Keşif Alanı | TRPsikiyatri',
      `Midnight Psychology keşif alanı: ${MERAK_ENTRIES.length} psikopatoloji fenomeni, nöropsikiyatri sendromu ve ${MERAK_SOURCES.length} kaynak bağlantılı eğitsel kavram.`,
      'website',
      'Merak'
    );
  }

  if (route.portal === 'psychopedia') {
    return finalize(
      'Psychopedia — Psikiyatri ve İnsan Zihni Ansiklopedisi | TRPsych Labs',
      'TRPsych Labs Knowledge Series çatısı altında A–Z Terimler, Merak ve Phenomena bölümlerini bir araya getiren Psychopedia portalı.',
      'website',
      'Psychopedia'
    );
  }

  if (route.portal === 'phenomena') {
    const matchedPhen = route.targetId ? findPhenomenaStandaloneBySlug(route.targetId) : undefined;
    if (matchedPhen) {
      const cat = PHENOMENA_CATEGORIES_MAP[matchedPhen.categoryId];
      const summary = getPhenomenaStandaloneSummary(matchedPhen, 'tr');
      const titleText =
        matchedPhen.nameTr === matchedPhen.nameEn
          ? `${matchedPhen.nameTr} — Phenomena Kavram Dizini | TRPsych Labs`
          : `${matchedPhen.nameTr} — Phenomena | TRPsych Labs`;
      return finalize(
        titleText,
        pickCleanMetaDesc(
          summary.summaryParagraphs[0],
          `${matchedPhen.nameTr} (${cat.nameTr}): ${summary.summaryParagraphs[0]}`,
          225
        ),
        'article',
        matchedPhen.nameTr,
        [
          {
            '@type': 'DefinedTerm',
            name: matchedPhen.nameTr,
            alternateName: matchedPhen.nameEn,
            description: summary.summaryParagraphs[0],
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/phenomena`
          }
        ]
      );
    }
    return finalize(
      'Phenomena — Psychopedia Fenomenoloji Dizini | TRPsych Labs',
      'Alışılmış zihnin ötesinde: bilinç, nöropsikiyatri, psikofarmakoloji, algı, uyku ve kültürel psikiyatri eksenli 80 kavramlık fenomenoloji dizini.',
      'website',
      'Phenomena'
    );
  }

  if (route.portal === 'about') {
    return finalize(
      'Hakkında · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | TRPsikiyatri',
      `TRPsikiyatri (${PRIMARY_DOMAIN_HOST}) ve TRPsych Labs’ın kurucusu Dr. Mehmet Doğuş Sönmez’in hekim liderliğindeki bilimsel yayın ilkeleri.`,
      'website',
      'Hakkında'
    );
  }

  if (route.portal === 'journey') {
    return finalize(
      'Hikâyemiz · Klinik Nottan TRPsych Labs’a | TRPsikiyatri',
      'Clinical Pearls DS notlarından PsikiyatriDB, PSYCHDS sürümleri ve bugünkü çift dilli TRPsych Labs bilimsel dijital psikiyatri platformuna uzanan kronolojik yolculuk.',
      'website',
      'Hikâyemiz'
    );
  }

  if (route.portal === 'contact') {
    return finalize(
      'İletişim & Editöryal Geri Bildirim · TRPsych Labs | TRPsikiyatri',
      'TRPsikiyatri ve TRPsych Labs için editöryal geri bildirim, bilimsel kaynak önerileri ve Türkiye resmi acil ruh sağlığı destek hatları (112, 182 MHRS, 115 YEDAM).',
      'website',
      'İletişim'
    );
  }

  if (route.portal === 'legal') {
    return finalize(
      'Kullanım Koşulları, Gizlilik ve Yasal Uyarı · TRPsych Labs | TRPsikiyatri',
      `TRPsikiyatri (${PRIMARY_DOMAIN_HOST}) ve TRPsych Labs kullanım koşulları, KVKK uyumlu veri toplamama taahhüdü ve tıbbi sorumluluk sınırları.`,
      'website',
      'Kullanım Koşulları & Yasal Uyarı'
    );
  }

  if (route.portal === 'child_psychiatry') {
    return finalize(
      'Çocuk ve Ergen Psikiyatrisi | Ebeveyn ve Hekim Rehberi | TRPsikiyatri',
      'Çocukluk ve ergenlik dönemindeki ruhsal, davranışsal ve nörogelişimsel güçlüklerin değerlendirilmesine yönelik bilimsel bilgi merkezi: DEHB, otizm, tik bozuklukları ve yaşa göre gelişim.',
      'website',
      'Çocuk & Ergen Psikiyatrisi',
      [],
      undefined,
      [
        'https://www.nice.org.uk/guidance/ng87',
        'https://www.nice.org.uk/guidance/cg128',
        'https://www.nice.org.uk/guidance/cg170',
        'https://www.nice.org.uk/guidance/cg158',
        'https://www.nice.org.uk/guidance/ng134',
        'https://www.nice.org.uk/guidance/ng225'
      ]
    );
  }

  if (route.portal === 'sexual_health') {
    const baseCitations = [
      ...SEXUAL_HEALTH_TEXTBOOKS.map((b) => b.citationTr),
      ...SEXUAL_HEALTH_GUIDELINES.slice(0, 4).map((g) => g.citationTr)
    ];
    if (route.targetId) {
      if (route.targetId.startsWith('modul/') || route.targetId.startsWith('module/')) {
        const rawModSlug = route.targetId.split('/')[1];
        const mod = findSexualHealthModuleBySlug(rawModSlug);
        if (mod) {
          const modCitations = mod.keyRefs.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationTr).filter(Boolean);
          return finalize(
            `${mod.titleTr} · Cinsellik & Psikoloji | TRPsikiyatri`,
            pickCleanMetaDesc(mod.summaryTr, `${mod.titleTr}: psikoseksüel tıp, klinik değerlendirme ve kanıta dayalı yaklaşım modülü.`),
            'article',
            mod.titleTr,
            [],
            false,
            modCitations.length > 0 ? modCitations : baseCitations
          );
        }
      }
      const topic = findSexualHealthTopicBySlug(route.targetId);
      if (topic) {
        const topicCitations = topic.references.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationTr).filter(Boolean);
        return finalize(
          `${topic.titleTr} — Cinsellik & Psikoloji | TRPsikiyatri`,
          pickCleanMetaDesc(topic.paragraphsTr.join(' '), `${topic.titleTr}: psikoseksüel sağlık, ayırıcı tanı ve bilimsel değerlendirme.`),
          'article',
          topic.titleTr,
          [],
          false,
          topicCitations
        );
      }
    }
    return finalize(
      'Cinsellik & Psikoloji — Psikoseksüel Sağlık ve Cinsel Tıp | TRPsikiyatri',
      `Psikoseksüel sağlık, cinsel işlev bozuklukları ve antidepresanlara bağlı cinsel yan etkiler için ${SEXUAL_HEALTH_MODULES.length} modüllü, ${SEXUAL_HEALTH_TOPICS.length} başlıklı bilimsel merkez.`,
      'website',
      'Cinsellik & Psikoloji',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'neuropsychiatry') {
    const baseCitations = [
      'DSM-5-TR — American Psychiatric Association (2022)',
      'WHO ICD-11 — International Classification of Diseases 11th Revision',
      'Kaufman DM, Milstein MJ — Kaufman’s Clinical Neurology for Psychiatrists',
      'Arciniegas DB, Yudofsky SC, Hales RE — The American Psychiatric Association Publishing Textbook of Neuropsychiatry and Clinical Neurosciences'
    ];
    if (route.targetId && !route.targetId.startsWith('cat:')) {
      const topic = findNeuropsychTopicBySlug(route.targetId);
      if (topic) {
        const TR_NEUROPSYCH_SEO_SUMMARY_OVERRIDES: Record<string, string> = {
          'ilac-kaynakli-akatizi':
            'Akatizi, antipsikotikler ve daha seyrek SSRI/SNRI’ler sonrası gelişen öznel dayanılmaz içsel gerginlik, yerinde duramama ve bacakları hareket ettirme zorlantısıdır; psikotik ajitasyonla karıştırılmamalıdır.',
          'persistan-postural-algisal-bas-donmesi-pppd':
            'PPPD (Barany Society & ICD-11), BPPV, vestibüler nörit veya panik atak sonrası 3 aydan uzun süren, vertigosuz sallanma ve karmaşık görsel ortamlarda artan kronik fonksiyonel baş dönmesi bozukluğudur.',
          'narkolepsi-ve-hipokretin-oreksin-norobiyolojisi':
            'Narkolepsi Tip 1 (NT1), lateral hipotalamustaki oreksin/hipokretin nöronlarının kaybıyla oluşan; gündüz uyku atakları, katapleksi, uyku paralizisi ve canlı halüsinasyonlarla seyreden merkezi hipersomnidir.',
          'kleine-levin-sendromu-tekrarlayan-hipersomni':
            'Kleine-Levin sendromu (KLS), genellikle ergenlikte başlayan; günler–haftalar süren tekrarlayıcı ağır hipersomni (16–20 saat uyku), derealizasyon ve bilişsel yavaşlama atakları arasında tam düzelme ile seyreder.'
        };
        return finalize(
          `${topic.titleTr} — Nöropsikiyatri | TRPsikiyatri`,
          pickCleanMetaDesc(
            TR_NEUROPSYCH_SEO_SUMMARY_OVERRIDES[route.targetId] || topic.summaryTr,
            `${topic.titleTr}: ${topic.subtitleTr.replace(/\.+$/, '')}.`
          ),
          'article',
          topic.titleTr,
          [],
          false,
          topic.references.length > 0 ? topic.references : baseCitations
        );
      }
    }
    return finalize(
      'Klinik Nöropsikiyatri — Nöroloji ve Psikiyatrinin Kesişimi | TRPsikiyatri',
      `Nöroloji ve psikiyatrinin kesişiminde klinik bilimler: ${NEUROPSYCHIATRY_CATEGORIES.length} ana alan (A–L) ve ${NEUROPSYCHIATRY_TOPICS.length} uzmanlık başlığı.`,
      'website',
      'Klinik Nöropsikiyatri',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'experimental') {
    const expTitles: Record<string, { title: string; desc: string; label: string }> = {
      'ilac-etkilesimi': {
        label: '3D İlaç Etkileşim Ağı',
        title: '3D İlaç Etkileşim Ağı | Deneysel Lab | TRPsikiyatri',
        desc: 'Lityum, Klozapin, CYP450 ve QTc ilaç etkileşimlerini 3D ağ üzerinde adım adım anlatımla inceleyin.'
      },
      sinaps: {
        label: '3D Sinaptik Reseptör Laboratuvarı',
        title: '3D Sinaptik Reseptör Laboratuvarı | Deneysel Lab | TRPsikiyatri',
        desc: 'SERT, 5-HT2A, D2 ve GABA-A reseptör farmakolojisini interaktif 3D sinaps simülasyonu ile gözlemleyin.'
      },
      farmakokinetik: {
        label: '3D Farmakokinetik',
        title: '3D Farmakokinetik & Kararlı Durum | Deneysel Lab | TRPsikiyatri',
        desc: 'Psikotrop ilaçlarda doz, yarı ömür ve klirensin plazma düzeyleri ile terapötik pencereye etkisinin 3D modeli.'
      },
      'beyin-devreleri': {
        label: '3D Beyin Devreleri',
        title: '3D Beyin Devreleri & Limbik Atlas | Deneysel Lab | TRPsikiyatri',
        desc: 'Prefrontal korteks, amigdala, hipokampus ve CSTC devrelerinin depresyon, anksiyete ve OKB’deki 3D modeli.'
      },
      'uyku-mimarisi': {
        label: '3D Uyku Mimarisi',
        title: '3D Uyku Mimarisi & Sirkadiyen Ritim | Deneysel Lab | TRPsikiyatri',
        desc: 'REM/N3 evreleri, SCN sirkadiyen ritim ve mavi ışık yükünün uyku hipnogramına 3D etkisi.'
      },
      'hpa-stres': {
        label: '3D HPA Ekseni',
        title: '3D HPA Ekseni & Kortizol Döngüsü | Deneysel Lab | TRPsikiyatri',
        desc: 'CRH, ACTH ve kortizol geri bildirim döngüsünün stres yükü altındaki 3D simülasyonu.'
      },
      'otonom-vagus': {
        label: '3D Otonom Sinir Sistemi',
        title: '3D Otonom Sinir Sistemi & Vagus | Deneysel Lab | TRPsikiyatri',
        desc: 'Sempatik alarm ve vagal regülasyonun kalp hızı ve HRV üzerindeki 3D etkileşimi.'
      },
      noromodulasyon: {
        label: '3D rTMS, tDCS & EKT',
        title: '3D rTMS, tDCS & EKT Laboratuvarı | Deneysel Lab | TRPsikiyatri',
        desc: 'Manyetik bobin alanları ve nöromodülasyon tedavilerinin kortikal etkilerinin 3D görselleştirmesi.'
      },
      'zihin-haritasi': {
        label: '3D Zihin & Tanı Haritası',
        title: '3D Psikiyatrik Zihin & Tanı Haritası | Deneysel Lab | TRPsikiyatri',
        desc: 'Klinik tanılar, nörobiyolojik/psikodinamik çekirdek ve tedaviler arasındaki 3 katmanlı 3D ağ.'
      },
      'savunma-mekanizmalari': {
        label: '3D Savunma Mekanizmaları',
        title: '3D Savunma Mekanizmaları & Benlik | Deneysel Lab | TRPsikiyatri',
        desc: 'Ego savunma kalkanları, id dürtü çekirdeği ve süperego baskısının 3D psikodinamik modeli.'
      }
    };
    const trSlug = getExperimentalSlug(route.targetId, 'tr');
    const match = trSlug ? expTitles[trSlug] : undefined;
    const expKey = trSlug ? EXPERIMENTAL_SLUG_TO_KEY[trSlug] : undefined;
    const expCitations = expKey
      ? EXPERIMENTAL_CITATIONS[expKey]
      : [
          'Stahl SM. Stahl’s Essential Psychopharmacology (5th Edition).',
          'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).',
          'American Psychiatric Association. DSM-5-TR (2022).'
        ];
    return finalize(
      match?.title || 'Deneysel — 10 İnteraktif 3D Psikiyatri Laboratuvarı | TRPsikiyatri',
      match?.desc ||
        '3D ilaç etkileşim ağı, beyin devreleri, farmakokinetik, uyku mimarisi, HPA ekseni, vagal regülasyon ve psikodinamik savunma simülasyonları.',
      'website',
      match?.label || 'Deneysel 3D Laboratuvar',
      [],
      undefined,
      expCitations
    );
  }

  // 1. Bireysel Portal (TR)
  if (route.portal === 'patient') {
    if (!route.targetId) {
      return finalize(
        'Herkes İçin Psikiyatri — Ruh Sağlığı & Aile Rehberi | TRPsikiyatri',
        'Herkes için bilimsel ve hekim editörlüğünde ruh sağlığı rehberi: depresyon, kaygı, terapiler, ilaç SSS ve acil destek hatları.',
        'website',
        'Herkes İçin Psikiyatri'
      );
    }

    if (route.targetId === 'hastaliklar' || route.targetId === 'disorders') {
      return finalize(
        'Sık Görülen Ruh Sağlığı Sorunları ve Belirtileri | Herkes İçin | TRPsikiyatri',
        'Depresyon, anksiyete, panik atak, bipolar bozukluk, OKB, DEHB, TSSB, sosyal kaygı, uykusuzluk ve şizofreni hakkında anlaşılır bilimsel rehberler.',
        'article',
        'Ruh Sağlığı Durumları'
      );
    }

    if (route.targetId === 'yaklasimlar-ve-bilgiler' || route.targetId === 'yaklasimlar_bilgiler') {
      return finalize(
        '50 Önemli Ruh Sağlığı Gerçeği & Doğru Bilinen Yanlışlar | TRPsikiyatri',
        'Psikiyatri ilaçları bağımlılık yapar mı? İradeyle geçer mi? Toplumda sık rastlanan psikiyatri yanılgılarının kanıta dayalı açıklamaları.',
        'article',
        'Doğrular ve Yanlışlar'
      );
    }

    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return finalize(
        'Psikoterapi Rehberi: BDT, EMDR, Şema, Dinamik Terapi & ACT | TRPsikiyatri',
        'Bilişsel Davranışçı Terapi (BDT), EMDR, Şema Terapi, Psikodinamik Terapi ve ACT yaklaşımları, seans süreçleri ve kanıt düzeyleri.',
        'article',
        'Psikoterapi Rehberi'
      );
    }

    if (route.targetId === 'ilaclar-sss' || route.targetId === 'ilaclar_sss') {
      return finalize(
        'Psikiyatri İlaçları Hakkında Sıkça Sorulan Sorular | TRPsikiyatri',
        'Antidepresanlar ne zaman etki eder, bağımlılık yapar mı, kilo aldırır mı, nasıl bırakılır? Bilimsel ve anlaşılır hekim yanıtları.',
        'article',
        'İlaçlar SSS'
      );
    }

    if (route.targetId === 'acil-durumlar' || route.targetId === 'acil_durumlar') {
      return finalize(
        'Acil Durumlar & 7/24 Kriz Destek Hatları (112, 182 MHRS, 115 YEDAM) | TRPsikiyatri',
        'Psikiyatrik kriz anında yapılacaklar ve Türkiye resmi acil ruh sağlığı destek hatları: 112 Acil Çağrı, 182 MHRS ve 115 YEDAM.',
        'article',
        'Acil Destek Hatları'
      );
    }

    if (route.targetId === 'belirtiler' || route.targetId === 'yaygin-sikayetler') {
      const totalAZCount = COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ROUTE_META_LIST.length;
      return finalize(
        `Belirtiler & Psikiyatri A–Z (${totalAZCount} Kavram) | TRPsikiyatri`,
        `Psikiyatri nedir, mani, psikoz, halüsinasyon, hezeyan, anhedoni, katatoni ve dissosiyasyon dahil ${totalAZCount} kavramlık Türkçe psikiyatri ansiklopedisi.`,
        'article',
        'Belirtiler & Psikiyatri A–Z'
      );
    }

    if (route.targetId.startsWith('belirtiler/') || route.targetId.startsWith('symptoms/')) {
      const symptomSlug = (
        route.targetId.startsWith('belirtiler/')
          ? route.targetId.slice('belirtiler/'.length)
          : route.targetId.slice('symptoms/'.length)
      ).toLowerCase();
      const resolvedAZ = findAnyAZEntryBySlug(symptomSlug);
      if (resolvedAZ?.kind === 'canonical') {
        const sym = resolvedAZ.term;
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: sym.label,
            alternateName: [sym.medicalTerm, sym.englishTerm],
            description: sym.shortAnswer,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/bireysel/belirtiler`
          }
        ];
        if (sym.faqs && sym.faqs.length > 0) {
          extraNodes.push({
            '@type': 'FAQPage',
            mainEntity: sym.faqs.slice(0, 6).map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          });
        }
        return finalize(
          sym.seoTitle,
          pickCleanMetaDesc(
            sym.seoDescription,
            `${sym.label} (${sym.category}): psikiyatrik tanım, ayırt edici özellikler ve klinik değerlendirme.`
          ),
          'article',
          sym.label,
          extraNodes,
          undefined,
          sym.references
        );
      }
      if (resolvedAZ?.kind === 'expanded') {
        const meta = resolvedAZ.meta;
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: meta.labelTr,
            alternateName: [meta.medicalTermTr, meta.englishTerm],
            description: meta.shortAnswerTr,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/bireysel/belirtiler`
          }
        ];
        return finalize(
          normalizeBrandSuffix(meta.seoTitleTr),
          pickCleanMetaDesc(
            meta.seoDescriptionTr || meta.shortAnswerTr,
            pickCleanMetaDesc(
              meta.shortAnswerTr || '',
              `${meta.medicalTermTr || meta.labelTr} (${meta.englishTerm}): klinik belirtiler, ayırıcı değerlendirme ve psikiyatrik yaklaşım.`
            )
          ),
          'article',
          meta.labelTr,
          extraNodes,
          false,
          meta.references
        );
      }
    }

    const key = route.targetId.toLowerCase();
    const trConditionSeoMap: Record<string, { title: string; desc: string; name: string }> = {
      depression: {
        name: 'Depresyon (Majör Depresif Bozukluk)',
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Depresyon (Majör Depresif Bozukluk) nedir, belirtileri nelerdir? Kanıta dayalı tedavi seçenekleri, ayırıcı tanı ve aile yaklaşım rehberi.'
      },
      depresyon: {
        name: 'Depresyon (Majör Depresif Bozukluk)',
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Depresyon (Majör Depresif Bozukluk) nedir, belirtileri nelerdir? Kanıta dayalı tedavi seçenekleri, ayırıcı tanı ve aile yaklaşım rehberi.'
      },
      anxiety: {
        name: 'Anksiyete (Yaygın Kaygı Bozukluğu)',
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Yaygın anksiyete bozukluğu belirtileri, bedensel yansımaları, tıbbi ayırıcı tanısı ve BDT ile kanıta dayalı tedavi yolları.'
      },
      anksiyete: {
        name: 'Anksiyete (Yaygın Kaygı Bozukluğu)',
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Yaygın anksiyete bozukluğu belirtileri, bedensel yansımaları, tıbbi ayırıcı tanısı ve BDT ile kanıta dayalı tedavi yolları.'
      },
      yab: {
        name: 'Anksiyete (Yaygın Kaygı Bozukluğu)',
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Yaygın anksiyete bozukluğu belirtileri, bedensel yansımaları, tıbbi ayırıcı tanısı ve BDT ile kanıta dayalı tedavi yolları.'
      },
      panic: {
        name: 'Panik Atak ve Panik Bozukluk',
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | TRPsikiyatri',
        desc: 'Panik atak anında bedende neler olur? Çarpıntı, nefes darlığı, kardiyolojik ayırıcı tanı ve kanıta dayalı tedavi rehberi.'
      },
      panik: {
        name: 'Panik Atak ve Panik Bozukluk',
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | TRPsikiyatri',
        desc: 'Panik atak anında bedende neler olur? Çarpıntı, nefes darlığı, kardiyolojik ayırıcı tanı ve kanıta dayalı tedavi rehberi.'
      },
      'panik-atak': {
        name: 'Panik Atak ve Panik Bozukluk',
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | TRPsikiyatri',
        desc: 'Panik atak anında bedende neler olur? Çarpıntı, nefes darlığı, kardiyolojik ayırıcı tanı ve kanıta dayalı tedavi rehberi.'
      },
      bipolar: {
        name: 'Bipolar Bozukluk',
        title: 'Bipolar Bozukluk Nedir, Evreleri ve Tedavisi | TRPsikiyatri',
        desc: 'Mani, hipomani ve depresyon dönemleri. İki uçlu duygudurum bozukluğu belirtileri, uyku düzeni ve uzun dönem tedavi rehberi.'
      },
      ocd: {
        name: 'Obsesif Kompulsif Bozukluk (OKB)',
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Obsesyonlar (takıntılar), kompulsiyonlar (zorlantılar), ERP psikoterapisi ve tıbbi tedavi yaklaşımları hakkında bilimsel rehber.'
      },
      okb: {
        name: 'Obsesif Kompulsif Bozukluk (OKB)',
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Obsesyonlar (takıntılar), kompulsiyonlar (zorlantılar), ERP psikoterapisi ve tıbbi tedavi yaklaşımları hakkında bilimsel rehber.'
      },
      adhd: {
        name: 'Yetişkin DEHB',
        title: 'Yetişkin DEHB Nedir, Belirtileri ve Tanı Süreci | TRPsikiyatri',
        desc: 'Dikkat dağınıklığı, yürütücü işlev güçlüğü, erteleme ve dürtüsellik. Yetişkin DEHB belirtileri ve bilimsel tedavi seçenekleri.'
      },
      dehb: {
        name: 'Yetişkin DEHB',
        title: 'Yetişkin DEHB Nedir, Belirtileri ve Tanı Süreci | TRPsikiyatri',
        desc: 'Dikkat dağınıklığı, yürütücü işlev güçlüğü, erteleme ve dürtüsellik. Yetişkin DEHB belirtileri ve bilimsel tedavi seçenekleri.'
      },
      ptsd: {
        name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Tedavisi | TRPsikiyatri',
        desc: 'Travma sonrası flashback, kabuslar, kaçınma ve aşırı uyarılmışlık. EMDR ve travma odaklı BDT yaklaşımları.'
      },
      travma: {
        name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Tedavisi | TRPsikiyatri',
        desc: 'Travma sonrası flashback, kabuslar, kaçınma ve aşırı uyarılmışlık. EMDR ve travma odaklı BDT yaklaşımları.'
      },
      tssb: {
        name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Tedavisi | TRPsikiyatri',
        desc: 'Travma sonrası flashback, kabuslar, kaçınma ve aşırı uyarılmışlık. EMDR ve travma odaklı BDT yaklaşımları.'
      },
      'sosyal-kaygi': {
        name: 'Sosyal Anksiyete (Sosyal Fobi)',
        title: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Sosyal ortamlarda değerlendirilme korkusu, utangaçlıktan farkı, bedensel belirtileri ve BDT ile kanıta dayalı tedavi rehberi.'
      },
      social_anxiety: {
        name: 'Sosyal Anksiyete (Sosyal Fobi)',
        title: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Sosyal ortamlarda değerlendirilme korkusu, utangaçlıktan farkı, bedensel belirtileri ve BDT ile kanıta dayalı tedavi rehberi.'
      },
      'social-anxiety': {
        name: 'Sosyal Anksiyete (Sosyal Fobi)',
        title: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Sosyal ortamlarda değerlendirilme korkusu, utangaçlıktan farkı, bedensel belirtileri ve BDT ile kanıta dayalı tedavi rehberi.'
      },
      uykusuzluk: {
        name: 'Kronik Uykusuzluk (İnsomni)',
        title: 'Kronik Uykusuzluk (İnsomni) Nedir, Nedenleri ve BDT-İ Tedavisi | TRPsikiyatri',
        desc: 'Uykuya dalma ve sürdürme güçlüğü, uyku hijyeni, BDT-İ (CBT-I) ve tıbbi ayırıcı tanı hakkında bilimsel rehber.'
      },
      insomnia: {
        name: 'Kronik Uykusuzluk (İnsomni)',
        title: 'Kronik Uykusuzluk (İnsomni) Nedir, Nedenleri ve BDT-İ Tedavisi | TRPsikiyatri',
        desc: 'Uykuya dalma ve sürdürme güçlüğü, uyku hijyeni, BDT-İ (CBT-I) ve tıbbi ayırıcı tanı hakkında bilimsel rehber.'
      },
      bedensellestirme: {
        name: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları',
        title: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları Nedir? | TRPsikiyatri',
        desc: 'Somatik belirti bozukluğu ile hastalık kaygısı bozukluğu arasındaki farklar, yeni tıbbi belirtilerin değerlendirilmesi ve bilimsel yaklaşım.'
      },
      somatization: {
        name: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları',
        title: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları Nedir? | TRPsikiyatri',
        desc: 'Somatik belirti bozukluğu ile hastalık kaygısı bozukluğu arasındaki farklar, yeni tıbbi belirtilerin değerlendirilmesi ve bilimsel yaklaşım.'
      },
      sizofreni: {
        name: 'Şizofreni ve Psikotik Bozukluklar',
        title: 'Şizofreni ve Psikotik Bozukluklar Nedir? Belirtiler ve Tedavi | TRPsikiyatri',
        desc: 'Şizofreni belirtileri (halüsinasyon, hezeyan, negatif belirtiler), erken müdahale, modern tedavi ve aile desteği rehberi.'
      },
      schizophrenia: {
        name: 'Şizofreni ve Psikotik Bozukluklar',
        title: 'Şizofreni ve Psikotik Bozukluklar Nedir? Belirtiler ve Tedavi | TRPsikiyatri',
        desc: 'Şizofreni belirtileri (halüsinasyon, hezeyan, negatif belirtiler), erken müdahale, modern tedavi ve aile desteği rehberi.'
      },
      'yeme-bozuklugu': {
        name: 'Yeme Bozuklukları',
        title: 'Yeme Bozuklukları (Anoreksiya, Bulimiya, Tıkınırcasına Yeme) | TRPsikiyatri',
        desc: 'Anoreksiya nervoza, bulimiya nervoza ve tıkınırcasına yeme bozukluğu: tıbbi riskler, belirtiler ve multidisipliner tedavi.'
      },
      eating_disorders: {
        name: 'Yeme Bozuklukları',
        title: 'Yeme Bozuklukları (Anoreksiya, Bulimiya, Tıkınırcasına Yeme) | TRPsikiyatri',
        desc: 'Anoreksiya nervoza, bulimiya nervoza ve tıkınırcasına yeme bozukluğu: tıbbi riskler, belirtiler ve multidisipliner tedavi.'
      },
      'eating-disorders': {
        name: 'Yeme Bozuklukları',
        title: 'Yeme Bozuklukları (Anoreksiya, Bulimiya, Tıkınırcasına Yeme) | TRPsikiyatri',
        desc: 'Anoreksiya nervoza, bulimiya nervoza ve tıkınırcasına yeme bozukluğu: tıbbi riskler, belirtiler ve multidisipliner tedavi.'
      },
      tukenmislik: {
        name: 'Tükenmişlik (Burnout) — ICD-11 Mesleki Fenomen',
        title: 'Tükenmişlik (Burnout) Nedir? ICD-11 Mesleki Fenomen & Ayırıcı Tanı | TRPsikiyatri',
        desc: 'ICD-11’de kronik iş yeri stresiyle ilişkili mesleki fenomen olarak tanımlanan tükenmişlik ile depresyon ve anksiyete ayırıcı tanısı.'
      },
      burnout: {
        name: 'Tükenmişlik (Burnout) — ICD-11 Mesleki Fenomen',
        title: 'Tükenmişlik (Burnout) Nedir? ICD-11 Mesleki Fenomen & Ayırıcı Tanı | TRPsikiyatri',
        desc: 'ICD-11’de kronik iş yeri stresiyle ilişkili mesleki fenomen olarak tanımlanan tükenmişlik ile depresyon ve anksiyete ayırıcı tanısı.'
      },
      bagimlilik: {
        name: 'Alkol ve Madde Bağımlılığı',
        title: 'Alkol ve Madde Bağımlılığı Nedir? Tedavi ve Destek (115 YEDAM) | TRPsikiyatri',
        desc: 'Bağımlılık nörobiyolojisi, yoksunluk güvenliği, tıbbi tedavi seçenekleri ve Türkiye ücretsiz destek kaynakları.'
      },
      addiction: {
        name: 'Alkol ve Madde Bağımlılığı',
        title: 'Alkol ve Madde Bağımlılığı Nedir? Tedavi ve Destek (115 YEDAM) | TRPsikiyatri',
        desc: 'Bağımlılık nörobiyolojisi, yoksunluk güvenliği, tıbbi tedavi seçenekleri ve Türkiye ücretsiz destek kaynakları.'
      },
      yas: {
        name: 'Uzamış Yas Bozukluğu ve Yas Süreci',
        title: 'Yas Süreci ve Uzamış Yas Bozukluğu (DSM-5-TR / ICD-11) Nedir? | TRPsikiyatri',
        desc: 'Normal yas ile uzamış yas bozukluğu arasındaki farklar, DSM-5-TR/ICD-11 zaman çerçeveleri ve yas odaklı psikoterapi yaklaşımları.'
      },
      grief: {
        name: 'Uzamış Yas Bozukluğu ve Yas Süreci',
        title: 'Yas Süreci ve Uzamış Yas Bozukluğu (DSM-5-TR / ICD-11) Nedir? | TRPsikiyatri',
        desc: 'Normal yas ile uzamış yas bozukluğu arasındaki farklar, DSM-5-TR/ICD-11 zaman çerçeveleri ve yas odaklı psikoterapi yaklaşımları.'
      }
    };

    const registryGuide = findPatientGuideBySlugOrKey(key);
    if (registryGuide) {
      const enGuideName = ENGLISH_DISORDER_GUIDES[registryGuide.enGuideKey as keyof typeof ENGLISH_DISORDER_GUIDES]?.name;
      if (registryGuide.isIndexable && trConditionSeoMap[key]) {
        const c = trConditionSeoMap[key];
        return finalize(c.title, c.desc, 'article', c.name, [
          {
            '@type': 'MedicalCondition',
            name: c.name,
            ...(enGuideName && enGuideName !== c.name ? { alternateName: enGuideName } : {}),
            description: c.desc
          }
        ]);
      }
      return finalize(
        registryGuide.trSeoTitle,
        registryGuide.trSeoDesc,
        'article',
        registryGuide.trName,
        [
          {
            '@type': 'MedicalCondition',
            name: registryGuide.trName,
            ...(enGuideName && enGuideName !== registryGuide.trName ? { alternateName: enGuideName } : {}),
            description: registryGuide.trSeoDesc
          }
        ],
        false
      );
    }

    if (trConditionSeoMap[key]) {
      const c = trConditionSeoMap[key];
      return finalize(c.title, c.desc, 'article', c.name, [
        { '@type': 'MedicalCondition', name: c.name, description: c.desc }
      ]);
    }

    const clinicalMatch = DISORDERS_DATA.find(d => d.id.toLowerCase() === key);
    if (clinicalMatch) {
      return finalize(
        `${clinicalMatch.name} Nedir, Belirtileri ve Tedavisi | TRPsikiyatri`,
        pickCleanMetaDesc(
          clinicalMatch.summary,
          `${clinicalMatch.name} (${clinicalMatch.category}): belirtiler, tanı ölçütleri, ayırıcı tanı ve kanıta dayalı tedavi rehberi.`
        ),
        'article',
        clinicalMatch.name,
        [{ '@type': 'MedicalCondition', name: clinicalMatch.name, description: clinicalMatch.summary }]
      );
    }

    return finalize(
      `${route.targetId} — Ruh Sağlığı Rehberi | TRPsikiyatri`,
      `${route.targetId} hakkında kanıta dayalı klinik bilgilendirme, belirtiler, ayırıcı değerlendirme ve tedavi rehberi.`,
      'article',
      route.targetId,
      [],
      false
    );
  }

  // 2. Psikodinamik Portal (TR)
  if (route.portal === 'psychodynamic') {
    const numId = route.targetId ? parseInt(route.targetId, 10) : null;
    if (numId && PSYCHODYNAMIC_TITLES[numId]) {
      const insight = PSYCHODYNAMIC_TITLES[numId];
      const withAttribution = `${insight.summary} Dr. Mehmet Doğuş Sönmez psikodinamik psikiyatri içgörüleri.`;
      const desc = withAttribution.length <= 225 ? withAttribution : pickCleanMetaDesc(insight.summary, `${insight.title} (${insight.concept}): psikodinamik psikiyatri okumaları.`);
      return finalize(
        `#${numId} ${insight.title} (${insight.concept}) | TRPsikiyatri`,
        desc,
        'article',
        insight.title
      );
    }

    return finalize(
      'Psikodinamik Yaklaşım & İçgörüler (20 Klinik Makale) | TRPsikiyatri',
      'Bilinçdışı süreçler, ego savunma mekanizmaları, aktarım-karşı aktarım ve günlük yaşamda psikanalitik farkındalık rehberi.',
      'article',
      'Psikodinamik İçgörüler'
    );
  }

  // 3. Klinik Portal (TR)
  if (!route.section) {
    return finalize(
      'Profesyoneller İçin Klinik Destek Merkezi | TRPsikiyatri',
      `Hekimler için ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, QTc/CrCl araçları ve klinik ölçekler.`,
      'website',
      'Klinik Portal'
    );
  }
  const sec = route.section;

  if (sec === 'tables') {
    return finalize(
      'Hızlı Klinik Tablolar & Hesaplayıcılar (QTc, CYP450, CrCl) | TRPsikiyatri',
      'QTc hesaplayıcı (Bazett/Fridericia/Hodges), Cockcroft-Gault CrCl, CYP450 ilaç etkileşim matrisi, antipsikotik ve benzodiazepin eşdeğerlik tabloları.',
      'website',
      'Klinik Hesaplayıcılar'
    );
  }

  if (sec === 'assessment') {
    return finalize(
      'Klinik Değerlendirme & Ruhsal Durum Muayenesi (MSE) Atlası | TRPsikiyatri',
      'Yapılandırılmış psikiyatrik görüşme adımları, SAFE-T intihar risk değerlendirmesi, organik dışlama tetkikleri ve Mental Durum Muayenesi (MSE) atlası.',
      'website',
      'Klinik Değerlendirme',
      [],
      undefined,
      [
        'American Psychiatric Association. DSM-5-TR (2022).',
        'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
        'SAMHSA SAFE-T (Suicide Assessment Five-Step Evaluation and Triage) Protocol.',
        'NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence.'
      ]
    );
  }

  if (sec === 'scales') {
    if (route.targetId) {
      const scale = SCALES_DATA.find(s => s.id === route.targetId);
      if (scale) {
        const scaleRefs = scale.reference ? [scale.reference] : undefined;
        const scaleLabelWithCode = scale.name.includes(`(${scale.code})`) ? scale.name : `${scale.code} (${scale.name})`;
        const scaleFallback = `${scaleLabelWithCode}: klinik değerlendirme, puanlama kuralları ve kesme eşiği özeti.`;
        const scaleDesc = pickCleanMetaDesc(scale.description, scaleFallback);
        return finalize(
          `${scale.code} — ${scale.name} Skorlama & Klinik Yorumlama | TRPsikiyatri`,
          scaleDesc.length < 60 ? scaleFallback : scaleDesc,
          'article',
          `${scale.code} (${scale.name})`,
          [],
          false,
          scaleRefs
        );
      }
    }
    return finalize(
      'Klinik Psikiyatri Ölçekleri (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) | TRPsikiyatri',
      `${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} interaktif valide ölçek (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) ve ${SCALES_DATA.filter((s) => s.scoringEnabled === false).length} referans ölçek özeti.`,
      'website',
      'Klinik Ölçekler'
    );
  }

  if (sec === 'disorders') {
    if (route.targetId) {
      const disorder = DISORDERS_DATA.find(d => d.id === route.targetId);
      if (disorder) {
        const enCounterpart = ENGLISH_DISORDER_NAMES[disorder.id]?.name;
        const medicalCodes = [
          ...(disorder.icd11Code
            ? [{ '@type': 'MedicalCode', code: disorder.icd11Code, codingSystem: 'ICD-11' }]
            : []),
          ...(disorder.dsmCode
            ? [{ '@type': 'MedicalCode', code: disorder.dsmCode, codingSystem: 'DSM-5-TR' }]
            : [])
        ];
        const possibleTreatment = (disorder.firstLineTreatments || [])
          .slice(0, 3)
          .map(t => ({ '@type': 'MedicalTherapy', name: t.recommendation }));
        const differentialDiagnosis = (disorder.differentialDiagnosis || [])
          .slice(0, 4)
          .map(ddx => ({
            '@type': 'DDxElement',
            diagnosis: { '@type': 'MedicalCondition', name: ddx.condition }
          }));
        const trDisorderFallbackWithCat = `${disorder.name} (${disorder.category}): DSM-5-TR/ICD-11 tanı ölçütleri, ayırıcı tanı ve kanıta dayalı tedavi rehberi.`;
        const trDisorderFallback =
          trDisorderFallbackWithCat.length <= 225
            ? trDisorderFallbackWithCat
            : `${disorder.name}: DSM-5-TR ve ICD-11 tanı ölçütleri, ayırıcı tanı ve klinik tedavi yaklaşımları.`;
        const TR_DISORDER_SEO_SUMMARY_OVERRIDES: Record<string, string> = {
          postpartum_psychosis:
            'Doğum sonrası ilk 2–4 hafta (sıklıkla ilk 3–14 gün) içinde hızla gelişen; deliryum benzeri şaşkınlık, hızlı duygu değişimleri, sanrılar, varsanılar, uykusuzluk ve anne-bebek açısından acil güvenlik riski taşıyan sendromdur.'
        };
        return finalize(
          `${disorder.name} (DSM-5-TR / ICD-11) Tanı & Tedavi | TRPsikiyatri`,
          pickCleanMetaDesc(TR_DISORDER_SEO_SUMMARY_OVERRIDES[disorder.id] || disorder.summary, trDisorderFallback),
          'article',
          disorder.name,
          [
            {
              '@type': 'MedicalCondition',
              name: disorder.name,
              ...(enCounterpart && enCounterpart !== disorder.name ? { alternateName: enCounterpart } : {}),
              description: disorder.summary,
              ...(medicalCodes.length === 1
                ? { code: medicalCodes[0] }
                : medicalCodes.length > 1
                  ? { code: medicalCodes }
                  : {}),
              ...(possibleTreatment.length > 0 ? { possibleTreatment } : {}),
              ...(differentialDiagnosis.length > 0 ? { differentialDiagnosis } : {})
            }
          ],
          undefined,
          disorder.references
        );
      }
    }
    return finalize(
      `Psikiyatrik Tanılar & DSM-5-TR / ICD-11 Rehberi (${DISORDERS_DATA.length} Tanı) | TRPsikiyatri`,
      `${DISORDERS_DATA.length} psikiyatrik bozukluğun DSM-5-TR ve ICD-11 tanı kriterleri, ayırıcı tanı tabloları ve kanıta dayalı tedavi algoritmaları.`,
      'website',
      'Psikiyatrik Tanılar'
    );
  }

  if (sec === 'treatments') {
    if (route.targetId) {
      const med = MEDICATIONS_DATA.find(m => m.id === route.targetId);
      if (med) {
        const clinicalPharmacology = (med.receptorProfile || [])
          .slice(0, 3)
          .map(r => `${r.target} (${r.affinity})`)
          .join(', ');
        return finalize(
          `${med.genericName} (${med.drugClass}) Dozaj, CYP450 & Monograf | TRPsikiyatri`,
          buildTrMedPharmacologyMeta(med),
          'article',
          med.genericName,
          [
            {
              '@type': 'Drug',
              name: med.genericName,
              nonProprietaryName: med.genericName,
              ...(med.brandNamesTR.length > 0 ? { alternateName: med.brandNamesTR } : {}),
              drugClass: { '@type': 'DrugClass', name: med.drugClass },
              ...(clinicalPharmacology ? { clinicalPharmacology } : {}),
              ...(med.blackBoxWarnings?.[0] ? { warning: med.blackBoxWarnings[0] } : {})
            }
          ],
          Boolean(med.isDraft),
          med.references
        );
      }
    }
    return finalize(
      `Psikotrop İlaç Monografları & Tedavi Algoritmaları (${MEDICATIONS_DATA.length} İlaç) | TRPsikiyatri`,
      `${MEDICATIONS_DATA.length} psikotrop ilaç monografı (SSRI, SNRI, antipsikotikler, duygudurum dengeleyiciler), psikoterapiler ve nöromodülasyon (EKT/rTMS) kılavuzları.`,
      'website',
      'İlaçlar ve Tedaviler'
    );
  }

  if (sec === 'emergency') {
    const emergencyHubCitations = [
      'Project BETA Consensus Guidelines for Evaluation and Treatment of Agitation.',
      'British Association for Psychopharmacology (BAP) 2023 Consensus Guidelines for Catatonia.',
      'NICE Guideline NG103 (Delirium) & NG225 (Self-harm).',
      'EXTRIP Workgroup. Extracorporeal Treatment for Lithium Poisoning.'
    ];
    if (route.targetId) {
      const emergency = EMERGENCY_TOPICS_DATA.find(e => e.id === route.targetId);
      if (emergency) {
        return finalize(
          `${emergency.title} Acil Psikiyatri Protokolü | TRPsikiyatri`,
          pickCleanMetaDesc(emergency.quickSummary, `${emergency.title}: acil psikiyatrik değerlendirme, güvenlik triyajı ve klinik müdahale protokolü.`),
          'article',
          emergency.title,
          [],
          undefined,
          EMERGENCY_CITATIONS[emergency.id] || emergencyHubCitations
        );
      }
    }
    return finalize(
      'Acil Psikiyatri Protokolleri & Kriz Müdahale Rehberi | TRPsikiyatri',
      'Akut ajitasyon, malign katatoni, deliryum, intihar krizi, alkol/sedatif yoksunluğu ve NMS/Serotonin sendromu acil psikiyatri protokolleri.',
      'website',
      'Acil Psikiyatri',
      [],
      undefined,
      emergencyHubCitations
    );
  }

  if (sec === 'special_areas') {
    if (route.targetId) {
      const special = SPECIAL_AREAS_DATA.find(s => s.id === route.targetId);
      if (special) {
        return finalize(
          `${special.title} Rehberi | TRPsikiyatri`,
          pickCleanMetaDesc(special.summary, `${special.title}: özel klinik popülasyonlar ve konsültasyon-liyezon psikiyatrisi rehberi.`),
          'article',
          special.title
        );
      }
    }
    return finalize(
      'Özel Alanlar & Konsültasyon-Liyezon Psikiyatrisi (CLP) | TRPsikiyatri',
      'CLP, gebelik ve emzirme (perinatal), geriatri, bağımlılık, çocuk-ergen, uyku bozuklukları, nöropsikiyatri ve adli psikiyatri kılavuzları.',
      'website',
      'Özel Alanlar'
    );
  }

  if (sec === 'references') {
    return finalize(
      'Uluslararası Psikiyatri Kılavuzları & Literatür Matrisi | TRPsikiyatri',
      'CANMAT, APA, NICE, RANZCP, BAP, WHO, TPD ve Maudsley klinik psikiyatri kılavuzlarının karşılaştırmalı literatür haritası.',
      'website',
      'Klinik Kılavuzlar',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  return finalize(
    'TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber',
    'Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız bilimsel psikiyatri ve psikofarmakoloji platformu.',
    'website',
    'TRPsikiyatri'
  );
}

function getEnglishSeoMetadata(
  route: RouteState,
  finalize: (
    titleRaw: string,
    description: string,
    ogType: string,
    crumbLabel: string,
    extraNodes?: Array<Record<string, unknown>>,
    overrideNoIndex?: boolean,
    citations?: string[],
    dateModified?: string
  ) => SeoMetadata
): SeoMetadata {
  if (route.portal === 'home') {
    return finalize(
      'TRPsikiyatri | Psychiatry & Psychopharmacology Reference',
      'Physician-led psychiatry, mental health and psychopharmacology resource with clinical guidelines, medication references and calculators.',
      'website',
      'TRPsikiyatri Home',
      [],
      undefined,
      [
        'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR), 2022.',
        'World Health Organization (WHO). International Classification of Diseases 11th Revision (ICD-11), 2022.',
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
      ]
    );
  }

  if (route.portal === 'explore') {
    return finalize(
      'Explore — Clinical Tools, Guides & 3D Labs Directory | TRPsikiyatri',
      `Explore ${DISORDERS_DATA.length} disorder guides, ${MEDICATIONS_DATA.length} medication monographs, Psychiatry A–Z, clinical scales, calculators and 3D labs.`,
      'website',
      'Explore'
    );
  }

  if (route.portal === 'resources') {
    return finalize(
      'Clinical Resources Center | Scales, Medications & Guidelines | TRPsikiyatri',
      `Validated diagnostic scales, ${MEDICATIONS_DATA.length} psychotropic medication monographs, 25 international clinical guidelines, and psychotherapy modalities.`,
      'website',
      'Clinical Resources',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  if (route.portal === 'research') {
    return finalize(
      'Research & Scientific Innovation Hub | Psychiatry Trials & Appraisal | TRPsikiyatri',
      'Critical appraisal of EMERGENT KarXT, SKYLARK zuranolone, ELEKT-D ketamine vs ECT, semaglutide AUD RCT, CPIC pharmacogenomics, and STAR*D/CATIE.',
      'website',
      'Research Hub',
      [],
      undefined,
      [
        'Kaul I, et al. EMERGENT-2 KarXT Phase 3 RCT. Lancet 2024; PMID: 38104575',
        'Anand A, et al. ELEKT-D Ketamine vs ECT. N Engl J Med 2023; DOI: 10.1056/NEJMoa2302399',
        'Hendershot CS, et al. Semaglutide in Alcohol Use Disorder. JAMA Psychiatry 2025; PMID: 39937469',
        'Bousman CA, et al. CPIC Guideline for CYP2D6/CYP2C19 & SSRIs. Clin Pharmacol Ther 2023; PMID: 37032427'
      ]
    );
  }

  if (route.portal === 'evidence_hub') {
    return finalize(
      'Evidence Hub — Clinical Guidelines, Trials & Regulatory Intelligence | TRPsikiyatri',
      'Academic workspace integrating APA, CANMAT, NICE and WFSBP guideline comparisons, research library, FDA/EMA/MHRA updates and evidence summaries.',
      'website',
      'Evidence Hub',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)'
      ]
    );
  }

  if (route.portal === 'evidence_constellation') {
    return finalize(
      'Evidence Constellation — Psychiatric Knowledge Network | TRPsikiyatri',
      'Explore verified connections across psychiatric disorders, symptoms, medications, neurobiology circuits, clinical tools and academic guidelines.',
      'website',
      'Evidence Constellation',
      [],
      undefined,
      [
        'DSM-5-TR (American Psychiatric Association, 2022)',
        'ICD-11 Clinical Descriptions and Diagnostic Requirements (WHO)',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology (5th Ed.)'
      ]
    );
  }

  if (route.portal === 'prescribing_assistant') {
    return finalize(
      'Prescribing Assistant — Organ Function & Medication Safety | TRPsikiyatri',
      `Renal (CrCl), hepatic (CYP450 / Child-Pugh), and cardiac (QTc) psychotropic prescribing safety, side-by-side medication comparison, and ${MEDICATIONS_DATA.length} monographs.`,
      'website',
      'Prescribing Assistant',
      [],
      undefined,
      [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber Guide.',
        'FDA / EMA / MHRA / TITCK Official Prescribing Information'
      ]
    );
  }

  if (route.portal === 'medcalc_hub') {
    if (route.targetId) {
      const calc = findMedCalcBySlug(route.targetId);
      if (calc) {
        return finalize(
          `${calc.titleEn} — MedCalc Hub | TRPsikiyatri`,
          calc.shortDescEn,
          'article',
          calc.titleEn
        );
      }
    }
    return finalize(
      'MedCalc Hub — Multidisciplinary Clinical Calculators | TRPsikiyatri',
      '20 multidisciplinary renal, hepatic, cardiovascular, metabolic, electrolyte, and preventive medicine calculators integrated with psychiatry tools.',
      'website',
      'MedCalc Hub'
    );
  }

  if (route.portal === 'lab_atlas') {
    if (route.targetId) {
      const lab = findLabAtlasMetaBySlug(route.targetId);
      if (lab) {
        return finalize(
          `${lab.nameEn} — LabAtlas Laboratory Reference | TRPsikiyatri`,
          lab.shortSummaryEn,
          'article',
          lab.nameEn
        );
      }
    }
    return finalize(
      'LabAtlas — Multidisciplinary Clinical Laboratory Atlas | TRPsikiyatri',
      '50 laboratory parameters across 9 clinical domains separating reference intervals, diagnostic thresholds, therapeutic targets, critical values, and TDM rules.',
      'website',
      'LabAtlas'
    );
  }

  if (route.portal === 'medpsych_nexus') {
    if (route.targetId) {
      const topic = findMedPsychMetaBySlug(route.targetId);
      if (topic) {
        return finalize(
          `${topic.titleEn} — MedPsych Nexus | TRPsikiyatri`,
          topic.shortSummaryEn,
          'article',
          topic.titleEn
        );
      }
    }
    return finalize(
      'MedPsych Nexus — Systemic Medicine & Psychiatry Reference | TRPsikiyatri',
      '40 consultation-liaison and systemic medical topics detailing organic differentials, medical red flags, and psychopharmacology precautions.',
      'website',
      'MedPsych Nexus'
    );
  }

  if (route.portal === 'medications_hub') {
    return finalize(
      'Clinical Pharmacology & Pharmacovigilance — Medication Safety Hub | TRPsikiyatri',
      `${MEDICATIONS_DATA.length} psychotropic monographs, ${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} adverse-effect reviews, drug interactions and Prescribing Assistant.`,
      'website',
      'Pharmacology',
      [],
      undefined,
      [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber Guide.',
        'FDA / EMA / MHRA / TITCK Official Prescribing Information'
      ],
      '2026-12-19'
    );
  }

  if (route.portal === 'adverse_effects') {
    if (route.targetId) {
      const art = findAdverseEffectArticleBySlug(route.targetId);
      if (art) {
        const citations = art.referenceIds
          .map((id) => ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL[id]?.title)
          .filter((t): t is string => Boolean(t));
        const descCandidate =
          /(?:…|\.\.\.)\s*$/.test(art.metaDescriptionEN) || art.directAnswerEN.length <= 225
            ? art.directAnswerEN
            : art.metaDescriptionEN;
        return finalize(
          art.metaTitleEN,
          pickCleanMetaDesc(descCandidate, `${art.titleEN}: outcome-specific psychiatric safety evidence and monitoring review.`, 225),
          'article',
          art.titleEN,
          [],
          undefined,
          citations,
          art.structuredMetadata.editorialDate
        );
      }
    }
    return finalize(
      'Psychiatric Side Effects of Medications — Evidence Atlas | TRPsikiyatri',
      `${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} evidence reviews of depression, anxiety, mania and psychosis risks across GLP-1, finasteride, isotretinoin, steroids and statins.`,
      'website',
      'Psychiatric Side Effects Atlas',
      [],
      undefined,
      undefined,
      '2026-12-19'
    );
  }

  if (route.portal === 'merak') {
    const parsed = parseMerakTarget(route.targetId);
    if (parsed?.kind === 'archive') {
      if (parsed.page <= 1) {
        return finalize(
          'The Curiosity Archive — 100 Psychiatry & Mind Concepts | TRPsikiyatri',
          `Alphabetical archive of ${MERAK_ENTRIES.length} bilingual psychiatric phenomena, neuropsychiatric syndromes, and cultural constructs linked to ${MERAK_SOURCES.length} sources.`,
          'website',
          'Curiosity Archive'
        );
      }
      return finalize(
        `The Curiosity Archive · Page ${parsed.page} of ${MERAK_ARCHIVE_TOTAL_PAGES} | TRPsikiyatri`,
        `Page ${parsed.page} of ${MERAK_ARCHIVE_TOTAL_PAGES} in the alphabetical Curiosity Lab archive (12 concepts per page), linking source-backed mental phenomena.`,
        'website',
        `Page ${parsed.page}`
      );
    }
    if (parsed?.kind === 'concept') {
      const entry = parsed.entry;
      const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
      const citations = getMerakSourcesForEntry(entry).map((s) => s.title);
      return finalize(
        `${entry.name.en} (${entry.clinicalStatus.en}) — Curiosity Lab | TRPsikiyatri`,
        pickCleanMetaDesc(
          entry.definition.en,
          `${entry.name.en} (${cat?.en || 'Curiosity Lab'}): ${entry.definition.en}`
        ),
        'article',
        entry.name.en,
        [
          {
            '@type': 'DefinedTerm',
            name: entry.name.en,
            alternateName: entry.name.tr,
            description: entry.definition.en,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/curiosity/archive`
          }
        ],
        undefined,
        citations
      );
    }
    const rare25 =
      route.targetId && !route.targetId.startsWith('candidate:')
        ? findRare25StandaloneBySlug(route.targetId)
        : undefined;
    if (rare25) {
      const cat = MERAK_CATEGORIES_MAP[rare25.merakCategoryId];
      return finalize(
        `${rare25.name.en} — Curiosity Lab | TRPsikiyatri`,
        pickCleanMetaDesc(
          rare25.intro.en,
          `${rare25.name.en} (${cat?.en || 'Curiosity Lab'}): phenomenological scope, differential framing and overview.`
        ),
        'article',
        rare25.name.en,
        [
          {
            '@type': 'DefinedTerm',
            name: rare25.name.en,
            alternateName: rare25.name.tr,
            description: rare25.intro.en,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/curiosity`
          }
        ]
      );
    }
    return finalize(
      'The Curiosity Lab — Psychiatry & Mind Phenomena Discovery | TRPsikiyatri',
      `Midnight Psychology discovery workspace featuring ${MERAK_ENTRIES.length} source-linked psychopathology phenomena and neuropsychiatric constructs.`,
      'website',
      'The Curiosity Lab'
    );
  }

  if (route.portal === 'psychopedia') {
    return finalize(
      'Psychopedia — The Encyclopedia of Mind & Psychopathology | TRPsych Labs',
      'One encyclopedia. Three ways to explore the mind: A–Z Terms, Merak, and Phenomena within TRPsych Labs Knowledge Series.',
      'website',
      'Psychopedia'
    );
  }

  if (route.portal === 'phenomena') {
    const matchedPhen = route.targetId ? findPhenomenaStandaloneBySlug(route.targetId) : undefined;
    if (matchedPhen) {
      const cat = PHENOMENA_CATEGORIES_MAP[matchedPhen.categoryId];
      const summary = getPhenomenaStandaloneSummary(matchedPhen, 'en');
      return finalize(
        `${matchedPhen.nameEn} — Phenomena | TRPsych Labs`,
        pickCleanMetaDesc(
          summary.summaryParagraphs[0],
          `${matchedPhen.nameEn} (${cat.nameEn}): ${summary.summaryParagraphs[0]}`,
          225
        ),
        'article',
        matchedPhen.nameEn,
        [
          {
            '@type': 'DefinedTerm',
            name: matchedPhen.nameEn,
            alternateName: matchedPhen.nameTr,
            description: summary.summaryParagraphs[0],
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/phenomena`
          }
        ]
      );
    }
    return finalize(
      'Phenomena — Psychopedia Phenomenology Directory | TRPsych Labs',
      'Editorial inventory of 80 concepts spanning consciousness, neuropsychiatry, psychopharmacology, sleep, and cultural psychiatry.',
      'website',
      'Phenomena'
    );
  }

  if (route.portal === 'about') {
    return finalize(
      'About · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | TRPsikiyatri',
      `About TRPsikiyatri (${PRIMARY_DOMAIN_HOST}) and TRPsych Labs — an independent physician-led scientific psychiatry platform by Dr. Mehmet Doğuş Sönmez.`,
      'website',
      'About'
    );
  }

  if (route.portal === 'journey') {
    return finalize(
      'Our Journey · From Clinical Pearls to TRPsych Labs | TRPsikiyatri',
      'Chronological origin story of TRPsych Labs: from personal Clinical Pearls DS notes through PsikiyatriDB and PSYCHDS editions to our bilingual scientific digital platform.',
      'website',
      'Our Journey'
    );
  }

  if (route.portal === 'contact') {
    return finalize(
      'Contact & Editorial Feedback · TRPsych Labs | TRPsikiyatri',
      'Editorial feedback, scientific citation inquiries for TRPsikiyatri / TRPsych Labs, and international crisis helplines (988, 112, 999).',
      'website',
      'Contact'
    );
  }

  if (route.portal === 'legal') {
    return finalize(
      'Terms of Use, Privacy & Medical Disclaimer · TRPsych Labs | TRPsikiyatri',
      `Terms of use, zero-tracking privacy commitment, regulatory independence, and medical disclaimer for TRPsikiyatri (${PRIMARY_DOMAIN_HOST}) and TRPsych Labs.`,
      'website',
      'Terms & Privacy'
    );
  }

  if (route.portal === 'child_psychiatry') {
    return finalize(
      'Child & Adolescent Psychiatry | Parents & Clinicians Center | TRPsikiyatri',
      'A scientific educational center covering mental health, behavioural and neurodevelopmental difficulties during childhood and adolescence, with age-band parent guides and pediatric clinical references.',
      'website',
      'Child & Adolescent Psychiatry',
      [],
      undefined,
      [
        'https://www.nice.org.uk/guidance/ng87',
        'https://www.nice.org.uk/guidance/cg128',
        'https://www.nice.org.uk/guidance/cg170',
        'https://www.nice.org.uk/guidance/cg158',
        'https://www.nice.org.uk/guidance/ng134',
        'https://www.nice.org.uk/guidance/ng225'
      ]
    );
  }

  if (route.portal === 'sexual_health') {
    const baseCitations = [
      ...SEXUAL_HEALTH_TEXTBOOKS.map((b) => b.citationEn),
      ...SEXUAL_HEALTH_GUIDELINES.slice(0, 4).map((g) => g.citationEn)
    ];
    if (route.targetId) {
      if (route.targetId.startsWith('modul/') || route.targetId.startsWith('module/')) {
        const rawModSlug = route.targetId.split('/')[1];
        const mod = findSexualHealthModuleBySlug(rawModSlug);
        if (mod) {
          const modCitations = mod.keyRefs.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationEn).filter(Boolean);
          return finalize(
            `${mod.titleEn} · Sexuality & Psychology | TRPsikiyatri`,
            pickCleanMetaDesc(mod.summaryEn, `${mod.titleEn}: clinical sexual medicine, differential diagnosis and evidence-based care module.`),
            'article',
            mod.titleEn,
            [],
            false,
            modCitations.length > 0 ? modCitations : baseCitations
          );
        }
      }
      const topic = findSexualHealthTopicBySlug(route.targetId);
      if (topic) {
        const topicCitations = topic.references.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationEn).filter(Boolean);
        return finalize(
          `${topic.titleEn} — Sexuality & Psychology | TRPsikiyatri`,
          pickCleanMetaDesc(topic.paragraphsEn.join(' '), `${topic.titleEn}: psychosexual medicine, differential diagnosis and clinical management.`),
          'article',
          topic.titleEn,
          [],
          false,
          topicCitations
        );
      }
    }
    return finalize(
      'Sexuality & Psychology — Psychosexual Health & Clinical Sexual Medicine | TRPsikiyatri',
      `Evidence-based portal with ${SEXUAL_HEALTH_MODULES.length} modules and ${SEXUAL_HEALTH_TOPICS.length} topics on psychosexual health, sexual dysfunctions and SSRI side effects.`,
      'website',
      'Sexuality & Psychology',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'neuropsychiatry') {
    const baseCitations = [
      'DSM-5-TR — American Psychiatric Association (2022)',
      'WHO ICD-11 — International Classification of Diseases 11th Revision',
      'Kaufman DM, Milstein MJ — Clinical Neurology for Psychiatrists',
      'Arciniegas DB, Yudofsky SC, Hales RE — Textbook of Neuropsychiatry and Clinical Neurosciences'
    ];
    if (route.targetId && !route.targetId.startsWith('cat:')) {
      const topic = findNeuropsychTopicBySlug(route.targetId);
      if (topic) {
        return finalize(
          `${topic.titleEn} — Neuropsychiatry | TRPsikiyatri`,
          pickCleanMetaDesc(topic.summaryEn, `${topic.titleEn}: ${topic.subtitleEn.replace(/\.+$/, '')}.`),
          'article',
          topic.titleEn,
          [],
          false,
          topic.references.length > 0 ? topic.references : baseCitations
        );
      }
    }
    return finalize(
      'Clinical Neuropsychiatry — Neurology & Psychiatry Intersection | TRPsikiyatri',
      `Clinical sciences at the intersection of neurology and psychiatry: ${NEUROPSYCHIATRY_CATEGORIES.length} core domains (A–L) and ${NEUROPSYCHIATRY_TOPICS.length} clinical dossiers.`,
      'website',
      'Clinical Neuropsychiatry',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'experimental') {
    const enSlug = getExperimentalSlug(route.targetId, 'en');
    const exp = enSlug ? EN_EXP_BY_EN_SLUG[enSlug] : undefined;
    const expKey = enSlug ? EXPERIMENTAL_SLUG_TO_KEY[enSlug] : undefined;
    const expCitations = expKey
      ? EXPERIMENTAL_CITATIONS[expKey]
      : [
          'Stahl SM. Stahl’s Essential Psychopharmacology (5th Edition).',
          'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).',
          'American Psychiatric Association. DSM-5-TR (2022).'
        ];
    return finalize(
      exp?.seoTitle || 'Experimental — 10 Interactive 3D Psychiatry Laboratories | TRPsikiyatri',
      exp?.seoDesc ||
        'Interactive 3D simulations covering drug-drug interactions, synaptic pharmacology, pharmacokinetics, brain circuits, sleep architecture, and HPA stress regulation.',
      'website',
      exp?.label || 'Experimental 3D Lab',
      [],
      undefined,
      expCitations
    );
  }

  if (route.portal === 'patient') {
    if (!route.targetId) {
      return finalize(
        'Psychiatry for Everyone — Mental Health & Family Guide | TRPsikiyatri',
        'Accessible, physician-edited guides on depression, anxiety, panic attacks, psychotherapy, medication FAQs, Psychiatry A–Z, and 24/7 crisis helplines.',
        'website',
        'Psychiatry for Everyone'
      );
    }

    if (route.targetId === 'hastaliklar' || route.targetId === 'disorders' || route.targetId === 'conditions') {
      return finalize(
        'Common Mental Health Conditions & Symptoms | Patient Guide | TRPsikiyatri',
        'Plain-language, evidence-based guides on depression, anxiety, panic disorder, bipolar disorder, OCD, adult ADHD, PTSD, insomnia, and schizophrenia.',
        'article',
        'Mental Health Conditions'
      );
    }

    if (route.targetId === 'yaklasimlar-ve-bilgiler' || route.targetId === 'yaklasimlar_bilgiler' || route.targetId === 'facts-myths') {
      return finalize(
        '50 Key Mental Health Facts & Common Myths | TRPsikiyatri',
        'Clear evidence-based answers addressing psychiatric myths using WHO, APA, NICE, and Maudsley clinical consensus.',
        'article',
        'Facts & Myths'
      );
    }

    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return finalize(
        'Psychotherapy Guide: CBT, EMDR, Schema, DBT & Choosing a Therapist | TRPsikiyatri',
        'Explore 19 evidence-based psychotherapy modalities, clinical indications, session formats, and ethical standards.',
        'article',
        'Psychotherapy Guide'
      );
    }

    if (route.targetId === 'ilaclar-sss' || route.targetId === 'ilaclar_sss' || route.targetId === 'medications-faq') {
      return finalize(
        'Psychiatric Medications: Frequently Asked Questions | TRPsikiyatri',
        'Clear clinical answers on antidepressant onset, non-addiction vs. tapering, side-effect management, and treatment duration.',
        'article',
        'Medications FAQ'
      );
    }

    if (route.targetId === 'acil-durumlar' || route.targetId === 'acil_durumlar' || route.targetId === 'emergency') {
      return finalize(
        'Crisis Support & 24/7 Mental Health Emergency Helplines (112 / 999 / 988) | TRPsikiyatri',
        'Immediate steps during a psychiatric emergency plus regional crisis numbers: 112 (EU/Turkey), 999/111 (UK), 988/911 (US/Canada), and 115 YEDAM.',
        'article',
        'Crisis Support'
      );
    }

    if (route.targetId === 'belirtiler' || route.targetId === 'yaygin-sikayetler' || route.targetId === 'symptoms') {
      const totalAZCount = COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ROUTE_META_LIST.length;
      return finalize(
        `Symptoms & Psychiatry A–Z (${totalAZCount} Clinical Concepts) | TRPsikiyatri`,
        `Bilingual Psychiatry A–Z encyclopedia covering ${totalAZCount} clinical concepts across mania, psychosis, dissociation, hallucinations, delusions and catatonia.`,
        'article',
        'Symptoms & Psychiatry A–Z'
      );
    }

    if (route.targetId.startsWith('belirtiler/') || route.targetId.startsWith('symptoms/')) {
      const symptomSlug = (
        route.targetId.startsWith('belirtiler/')
          ? route.targetId.slice('belirtiler/'.length)
          : route.targetId.slice('symptoms/'.length)
      ).toLowerCase();
      const resolvedAZ = findAnyAZEntryBySlug(symptomSlug);
      if (resolvedAZ?.kind === 'canonical') {
        const sym = resolvedAZ.term;
        const localized = getLocalizedSymptom(sym, 'en');
        const symSeo = getEnglishSymptomSeo(sym);
        const title = localized.seoTitle ? normalizeBrandSuffix(localized.seoTitle) : symSeo.title;
        const isGenericEnTemplate = (txt: string) =>
          /\bevaluated in relation to\b|\bdifferential features, medical rule-outs\b|\bsymptom features, medical rule-outs\b|\bsyndrome \/ clinical picture features, medical rule-outs\b|\bis categorized under\b/i.test(
            txt
          );
        const candidates = [
          localized.seoDescription,
          symSeo.description,
          formatCleanMetaDescription(localized.shortAnswer, 235),
          sym.seoDescription
        ].filter((c): c is string => Boolean(c && c.trim()));
        const bestSpecific = candidates.find(
          (c) => !isGenericEnTemplate(c) && auditMetaDescriptionQuality(c, 'en').valid
        );
        const desc =
          bestSpecific ||
          pickCleanMetaDesc(
            localized.shortAnswer,
            `${localized.label}: ${localized.shortAnswer}`
          );
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: localized.label,
            alternateName: [sym.englishTerm, sym.medicalTerm],
            description: localized.shortAnswer,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/everyone/symptoms`
          }
        ];
        if (localized.faqs && localized.faqs.length > 0) {
          extraNodes.push({
            '@type': 'FAQPage',
            mainEntity: localized.faqs.slice(0, 6).map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          });
        }
        return finalize(
          title,
          desc,
          'article',
          localized.label,
          extraNodes,
          undefined,
          localized.references
        );
      }
      if (resolvedAZ?.kind === 'expanded') {
        const meta = resolvedAZ.meta;
        const title = normalizeBrandSuffix(meta.seoTitleEn || `${meta.labelEn} | TRPsikiyatri`);
        const desc = pickCleanMetaDesc(
          meta.seoDescriptionEn || meta.shortAnswerEn,
          `${meta.labelEn}: psychiatric terminology, clinical meaning and differential context.`
        );
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: meta.labelEn,
            alternateName: [meta.englishTerm, meta.medicalTermTr],
            description: meta.shortAnswerEn,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/everyone/symptoms`
          }
        ];
        return finalize(
          title,
          desc,
          'article',
          meta.labelEn,
          extraNodes,
          false,
          meta.references
        );
      }
    }

    const cleanKey = route.targetId.toLowerCase();
    const registryGuide = findPatientGuideBySlugOrKey(cleanKey);
    const patientKey = (registryGuide?.enGuideKey || cleanKey) as keyof typeof ENGLISH_DISORDER_GUIDES;
    if (registryGuide && !registryGuide.isIndexable) {
      const draftGuide = ENGLISH_DISORDER_GUIDES[patientKey];
      const draftFallback = `${draftGuide?.name || route.targetId}: evidence-based patient and family mental health guide covering symptoms and treatment.`;
      return finalize(
        draftGuide ? `${draftGuide.seoHeading} | TRPsikiyatri` : `${route.targetId} — Patient Guide | TRPsikiyatri`,
        draftGuide?.seoDescription || (draftGuide?.warmIntro ? pickCleanMetaDesc(draftGuide.warmIntro, draftFallback) : draftFallback),
        'article',
        draftGuide?.name || route.targetId,
        draftGuide ? [{ '@type': 'MedicalCondition', name: draftGuide.name, description: draftGuide.warmIntro }] : [],
        false
      );
    }

    if (patientKey && ENGLISH_DISORDER_GUIDES[patientKey]) {
      const g = ENGLISH_DISORDER_GUIDES[patientKey];
      const extraNodes: Array<Record<string, unknown>> = [
        { '@type': 'MedicalCondition', name: g.name, description: g.warmIntro }
      ];
      if (g.faqs && g.faqs.length > 0) {
        extraNodes.push({
          '@type': 'FAQPage',
          mainEntity: g.faqs.slice(0, 6).map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        });
      }
      const guideFallback = `${g.name}: accessible patient and family mental health guide covering symptoms, causes and treatment.`;
      return finalize(
        `${g.seoHeading} | TRPsikiyatri`,
        g.seoDescription || (g.warmIntro ? pickCleanMetaDesc(g.warmIntro, guideFallback) : guideFallback),
        'article',
        g.name,
        extraNodes
      );
    }

    const clinicalMatch = DISORDERS_DATA.find(d => d.id.toLowerCase() === cleanKey);
    if (clinicalMatch) {
      const enDisorder = getEnglishDisorderSeo(clinicalMatch.id, clinicalMatch.name);
      return finalize(enDisorder.patientTitle, enDisorder.desc, 'article', getEnglishDisorderDisplayName(clinicalMatch.id, clinicalMatch.name), [
        { '@type': 'MedicalCondition', name: getEnglishDisorderDisplayName(clinicalMatch.id, clinicalMatch.name), description: enDisorder.desc }
      ]);
    }

    return finalize(
      `${route.targetId} — Mental Health Guide | TRPsikiyatri`,
      `Accessible, evidence-based patient and family mental health overview for ${route.targetId}.`,
      'article',
      route.targetId,
      [],
      false
    );
  }

  if (route.portal === 'psychodynamic') {
    const numId = route.targetId ? parseInt(route.targetId, 10) : null;
    if (numId && ENGLISH_PSYCHODYNAMIC_ARTICLES[numId]) {
      const article = ENGLISH_PSYCHODYNAMIC_ARTICLES[numId];
      return finalize(
        `#${numId} ${article.title} (${article.concept}) | TRPsikiyatri`,
        pickCleanMetaDesc(article.summary, `${article.title} (${article.concept}): psychodynamic psychiatry reading and clinical reflection.`),
        'article',
        article.title
      );
    }
    return finalize(
      'Psychodynamic Insights & Ego Defenses (20 Readings) | TRPsikiyatri',
      'Accessible clinical readings exploring unconscious patterns, ego defenses, attachment, and everyday transference.',
      'article',
      'Psychodynamic Insights'
    );
  }

  // Professional / Clinical Portal (EN)
  if (!route.section) {
    return finalize(
      'Clinical Psychiatry Decision Support Portal | TRPsikiyatri',
      `Clinical calculators, ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 disorder guides, ${MEDICATIONS_DATA.length} psychotropic monographs, and validated rating scales.`,
      'website',
      'Clinical Portal'
    );
  }

  const sec = route.section;
  if (sec === 'tables') {
    return finalize(
      'Clinical Calculators & Matrices (QTc, CYP450, CrCl) | TRPsikiyatri',
      'Automated QTc calculator, Cockcroft-Gault CrCl, CYP450 interaction matrix, and antipsychotic/benzodiazepine equivalence tables.',
      'website',
      'Clinical Calculators'
    );
  }

  if (sec === 'assessment') {
    return finalize(
      'Psychiatric Assessment & Mental Status Exam (MSE) Atlas | TRPsikiyatri',
      'Structured clinical interview framework, SAFE-T suicide risk protocol, organic rule-out workup, and Mental Status Examination (MSE) atlas.',
      'website',
      'Clinical Assessment',
      [],
      undefined,
      [
        'American Psychiatric Association. DSM-5-TR (2022).',
        'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
        'SAMHSA SAFE-T (Suicide Assessment Five-Step Evaluation and Triage) Protocol.',
        'NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence.'
      ]
    );
  }

  if (sec === 'scales') {
    if (route.targetId) {
      const scale = SCALES_DATA.find(s => s.id === route.targetId);
      if (scale) {
        const enName = ENGLISH_SCALE_TITLES[scale.id] || scale.officialName || scale.name;
        const enCode = ENGLISH_SCALE_CODES[scale.id] || scale.code;
        const scaleRefs = scale.reference ? [scale.reference] : undefined;
        const scaleLabelWithCode = enName.includes(`(${enCode})`) ? enName : `${enName} (${enCode})`;
        return finalize(
          `${enCode} — ${enName} Scoring & Interpretation | TRPsikiyatri`,
          `${scaleLabelWithCode}: clinical target, cutoff thresholds, scoring rules, and structured psychiatric interpretation.`,
          'article',
          `${enCode} (${enName})`,
          [],
          false,
          scaleRefs
        );
      }
    }
    return finalize(
      'Clinical Psychiatry Rating Scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) | TRPsikiyatri',
      `${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} interactive validated scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) and ${SCALES_DATA.filter((s) => s.scoringEnabled === false).length} reference rating summaries.`,
      'website',
      'Clinical Scales'
    );
  }

  if (sec === 'disorders') {
    if (route.targetId) {
      const disorder = DISORDERS_DATA.find(d => d.id === route.targetId);
      if (disorder) {
        const localized = getLocalizedDisorder(disorder, 'en');
        const enDisorder = getEnglishDisorderSeo(disorder.id, disorder.name);
        const enName = getEnglishDisorderDisplayName(disorder.id, disorder.name);
        const medicalCodes = [
          ...(localized.icd11Code
            ? [{ '@type': 'MedicalCode', code: localized.icd11Code, codingSystem: 'ICD-11' }]
            : []),
          ...(localized.dsmCode
            ? [{ '@type': 'MedicalCode', code: localized.dsmCode, codingSystem: 'DSM-5-TR' }]
            : [])
        ];
        const possibleTreatment = (localized.firstLineTreatments || [])
          .slice(0, 3)
          .map(t => ({ '@type': 'MedicalTherapy', name: t.recommendation }));
        const differentialDiagnosis = (localized.differentialDiagnosis || [])
          .slice(0, 4)
          .map(ddx => ({
            '@type': 'DDxElement',
            diagnosis: { '@type': 'MedicalCondition', name: ddx.condition }
          }));
        const enClinicalDesc = pickCleanMetaDesc(localized.summary, enDisorder.desc, 225);
        return finalize(
          enDisorder.title,
          enClinicalDesc,
          'article',
          enName,
          [
            {
              '@type': 'MedicalCondition',
              name: enName,
              ...(disorder.name !== enName ? { alternateName: disorder.name } : {}),
              description: enClinicalDesc,
              ...(medicalCodes.length === 1
                ? { code: medicalCodes[0] }
                : medicalCodes.length > 1
                  ? { code: medicalCodes }
                  : {}),
              ...(possibleTreatment.length > 0 ? { possibleTreatment } : {}),
              ...(differentialDiagnosis.length > 0 ? { differentialDiagnosis } : {})
            }
          ],
          undefined,
          localized.references
        );
      }
    }
    return finalize(
      `Psychiatric Disorders & DSM-5-TR / ICD-11 Reference (${DISORDERS_DATA.length} Conditions) | TRPsikiyatri`,
      `Criteria, differential diagnosis tables, and first-line treatments across ${DISORDERS_DATA.length} psychiatric disorders.`,
      'website',
      'Psychiatric Disorders'
    );
  }

  if (sec === 'treatments') {
    if (route.targetId) {
      const med = MEDICATIONS_DATA.find(m => m.id === route.targetId);
      if (med) {
        const localized = getLocalizedMedication(med, 'en');
        const cleanBrands = cleanEnglishBrandList(med.brandNamesTR);
        const enMed = getEnglishMedicationSeo(
          med.id,
          med.drugClass,
          cleanBrands,
          localized.halfLife,
          localized.indications?.[0],
          localized.metabolismEnzymes?.[0],
          localized.metabolismEnzymes,
          localized.monitoringLabs?.[0]
        );
        const enName = ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName;
        const enClass = ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass;
        return finalize(
          enMed.title,
          enMed.desc,
          'article',
          enName,
          [
            {
              '@type': 'Drug',
              name: enName,
              nonProprietaryName: enName,
              ...(cleanBrands.length > 0 ? { alternateName: cleanBrands } : {}),
              drugClass: { '@type': 'DrugClass', name: enClass }
            }
          ],
          Boolean(med.isDraft),
          localized.references
        );
      }
    }
    return finalize(
      `Psychotropic Drug Monographs & Treatment Algorithms (${MEDICATIONS_DATA.length} Medications) | TRPsikiyatri`,
      `Detailed dosing, receptor profiles, CYP450 interactions, pregnancy safety, and ECT/rTMS protocols across ${MEDICATIONS_DATA.length} psychotropic agents.`,
      'website',
      'Medications & Treatments'
    );
  }

  if (sec === 'emergency') {
    const emergencyHubCitations = [
      'Project BETA Consensus Guidelines for Evaluation and Treatment of Agitation.',
      'British Association for Psychopharmacology (BAP) 2023 Consensus Guidelines for Catatonia.',
      'NICE Guideline NG103 (Delirium) & NG225 (Self-harm).',
      'EXTRIP Workgroup. Extracorporeal Treatment for Lithium Poisoning.'
    ];
    if (route.targetId) {
      const em = ENGLISH_EMERGENCY_META[route.targetId];
      if (em) {
        return finalize(
          `${em.title} | Emergency Psychiatry | TRPsikiyatri`,
          formatCleanMetaDescription(em.desc, 225),
          'article',
          em.title,
          [],
          undefined,
          EMERGENCY_CITATIONS[route.targetId] || emergencyHubCitations
        );
      }
    }
    return finalize(
      'Emergency Psychiatry Protocols & Crisis Algorithms | TRPsikiyatri',
      'Clinical protocols for acute agitation, catatonia, delirium, suicide crisis, withdrawal, NMS, and serotonin syndrome.',
      'website',
      'Emergency Psychiatry',
      [],
      undefined,
      emergencyHubCitations
    );
  }

  if (sec === 'special_areas') {
    if (route.targetId) {
      const sp = ENGLISH_SPECIAL_AREA_META[route.targetId];
      if (sp) {
        return finalize(`${sp.title} | Special Areas | TRPsikiyatri`, sp.desc, 'article', sp.title);
      }
    }
    return finalize(
      'Special Populations & Consultation-Liaison Psychiatry (CLP) | TRPsikiyatri',
      'Clinical guidelines for perinatal, geriatric, child-adolescent, addiction, sleep, neuropsychiatry, and forensic care.',
      'website',
      'Special Areas'
    );
  }

  if (sec === 'references') {
    return finalize(
      'International Psychiatry Guidelines & Evidence Matrix | TRPsikiyatri',
      'Consensus comparison matrix of CANMAT, APA, NICE, RANZCP, BAP, WHO, and Maudsley guidelines.',
      'website',
      'Clinical Guidelines',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  return finalize(
    'TRPsikiyatri | Psychiatry & Psychopharmacology Reference',
    'Independent physician-led scientific psychiatry and psychopharmacology reference curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs).',
    'website',
    'TRPsikiyatri'
  );
}

export function getEnglishDisorderDisplayName(id: string, fallback: string): string {
  return ENGLISH_DISORDER_NAMES[id]?.name || fallback;
}
