import { classifyRoute, checkCoverage } from './auditCoverage.ts';
// scripts/audit-content-indexability.ts
// Generates CONTENT_INDEXABILITY_REPORT.json covering every platform entity across TR & EN,
// verifying standalone/shared-canonical destinations, sitemap inclusion, dist/ HTML prerendering,
// noindex compliance, and keyword counts while clearly separating repository build readiness from live Google indexing.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { SCALES_DATA } from '../src/data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../src/data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../src/data/specialAreasData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { EXPANDED_AZ_ENTRIES, TOTAL_ENCYCLOPEDIA_COUNT } from '../src/data/psychiatryAZ/expandedAZCatalog';
import { PATIENT_GUIDE_REGISTRY } from '../src/data/publicationRegistry';
import { THERAPIES_DATA } from '../src/data/patientTherapiesData';
import {
  PSYCHOTHERAPY_DATA,
  NEUROMODULATION_DATA,
  SIDE_EFFECT_MANAGEMENT_DATA
} from '../src/data/treatmentsData';
import {
  DEFENSE_MECHANISMS_DATA,
  PSYCHODYNAMIC_INSIGHTS_TR,
  PSYCHODYNAMIC_SCHOOLS_DATA
} from '../src/data/psychodynamicsData';
import { PSYCHOLOGY_EXPANDED_CONCEPTS } from '../src/data/psychodynamicsExpandedData';
import { NEUROSCIENCE_CONCEPTS_DATA } from '../src/data/neuroscienceEducationData';
import { RESEARCH_STUDIES_DATA } from '../src/data/researchHubData';
import { RESEARCH_METHODOLOGY_DATA } from '../src/data/researchMethodologyData';
import { CLINICAL_COMPARISONS_DATA } from '../src/data/clinicalComparisonsData';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../src/data/officialGuidelinesRegistry';
import { MSE_DATA } from '../src/data/mseData';
import {
  ANTIPSYCHOTIC_EQUIVALENCE_DATA,
  BENZODIAZEPINE_DATA,
  CYP_MATRIX_DATA,
  QTC_RISK_DATA,
  RENAL_HEPATIC_DATA,
  ANTIDEPRESSANT_SWITCH_DATA
} from '../src/data/clinicalTablesData';
import { DRUG_INTERACTIONS_DATA, CYP_ENZYMES_DATA } from '../src/data/interactionsData';
import { ACADEMIC_REFERENCES_DATA } from '../src/data/referencesData';
import { ENGLISH_EXPERIMENTAL_META } from '../src/i18n/enContentMap';
import { SEXUAL_HEALTH_MODULES, SEXUAL_HEALTH_TOPICS } from '../src/data/sexualHealthData';
import { getSymptomEnSlug } from '../src/i18n/enSymptomsData';
import {
  PSYCHODYNAMIC_TITLES,
  resolveRouteFromPath
} from '../src/utils/seoConfig';
import { MEDCALC_META_ITEMS } from '../src/data/medCalcMeta';
import { LAB_ATLAS_META_ITEMS } from '../src/data/labAtlasMeta';
import { MEDPSYCH_META_ITEMS } from '../src/data/medPsychNexusMeta';
import { PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES } from '../src/data/psychiatricAdverseEffectsData';
import { PHENOMENA_TERMS } from '../src/data/phenomenaData';
import { RARE25_CANDIDATE_CONCEPTS } from '../src/data/psychopediaAddendumData';
import { buildStaticRoutePath } from '../src/utils/searchFilter';
import { resolveConfiguredPrimaryDomain, SECONDARY_MAIN_DOMAIN } from '../src/utils/domainConfig';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(ROOT, 'public');
const DIST_DIR = path.resolve(ROOT, 'dist');

export type AuditPublicationStatus =
  | 'published_indexable'
  | 'shared_canonical_hub_entity'
  | 'editorial_draft_noindex'
  | 'disabled_licensed_noindex';

export interface ContentIndexabilityItem {
  contentId: string;
  entityType: string;
  language: 'tr' | 'en';
  url: string;
  destinationKind: 'standalone' | 'shared_canonical';
  keywordCount: number;
  publicationStatus: AuditPublicationStatus;
  editorialReviewStatus: string;
  httpBuildAvailable: boolean;
  sitemapIncluded: boolean;
  noIndex: boolean;
  exclusionReason: string | null;
}

interface SerializedSeoRouteLite {
  path: string;
  lang: 'tr' | 'en';
  cluster: string;
  canonicalUrl: string;
  noIndex: boolean;
}

interface KeywordRecordLite {
  id: string;
  language: 'tr' | 'en';
  canonicalUrl: string;
  indexingStatus: string;
  secondaryKeywords?: string[];
  synonyms?: string[];
  regionalVariants?: string[];
  naturalLanguageQuestions?: string[];
}

export function generateContentIndexabilityReport() {
  const primaryDomain = resolveConfiguredPrimaryDomain();
  const seoRoutesPath = path.resolve(PUBLIC_DIR, 'seo-routes.json');
  const sitemapPath = path.resolve(PUBLIC_DIR, 'sitemap.xml');
  const keywordRegistryPath = path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json');

  if (!fs.existsSync(seoRoutesPath) || !fs.existsSync(sitemapPath) || !fs.existsSync(keywordRegistryPath)) {
    throw new Error('Missing generated SEO artifacts. Run `npm run seo:generate` before auditing content indexability.');
  }

  const seoRoutesPayload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8')) as {
    primaryDomain: string;
    counts: Record<string, number>;
    routes: Record<string, SerializedSeoRouteLite>;
    noIndexRoutes: Record<string, SerializedSeoRouteLite>;
  };

  const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
  const sitemapLocSet = new Set<string>();
  const locRe = /<loc>(.*?)<\/loc>/g;
  let m: RegExpExecArray | null;
  while ((m = locRe.exec(sitemapXml)) !== null) {
    sitemapLocSet.add(m[1]);
  }

  const keywordRegistry = JSON.parse(fs.readFileSync(keywordRegistryPath, 'utf-8')) as {
    summary: Record<string, unknown>;
    destinationAudit?: {
      counts: Record<string, number>;
      missingDestinations: Array<{ id: string; url: string; reason: string }>;
    };
    entityKeywords: KeywordRecordLite[];
  };

  const kwCountById = new Map<string, number>();
  const kwCountByLangPath = new Map<string, number>();
  for (const rec of keywordRegistry.entityKeywords) {
    const count =
      1 +
      (rec.secondaryKeywords?.length || 0) +
      (rec.synonyms?.length || 0) +
      (rec.regionalVariants?.length || 0) +
      (rec.naturalLanguageQuestions?.length || 0);
    kwCountById.set(rec.id, count);
    const cleanPath = (rec.canonicalUrl.replace(primaryDomain, '').split('?')[0] || '/');
    const langKey = `${rec.language}:${cleanPath}`;
    kwCountByLangPath.set(langKey, (kwCountByLangPath.get(langKey) || 0) + count);
  }

  const distExists = fs.existsSync(DIST_DIR);

  const checkBuildHtml = (cleanPath: string, expectNoIndex: boolean): { available: boolean; htmlHasNoIndex: boolean } => {
    const routeInManifest = seoRoutesPayload.routes[cleanPath] || seoRoutesPayload.noIndexRoutes[cleanPath];
    if (!routeInManifest) {
      return { available: false, htmlHasNoIndex: expectNoIndex };
    }
    if (!distExists) {
      return { available: true, htmlHasNoIndex: Boolean(routeInManifest.noIndex) };
    }
    const htmlFile =
      cleanPath === '/'
        ? path.resolve(DIST_DIR, 'index.html')
        : path.resolve(DIST_DIR, cleanPath.replace(/^\/+/, ''), 'index.html');
    if (!fs.existsSync(htmlFile)) {
      return { available: false, htmlHasNoIndex: Boolean(routeInManifest.noIndex) };
    }
    const html = fs.readFileSync(htmlFile, 'utf-8');
    return {
      available: true,
      htmlHasNoIndex: html.includes('content="noindex, follow"')
    };
  };

  const items: ContentIndexabilityItem[] = [];

  const pushItem = (params: {
    contentId: string;
    entityType: string;
    language: 'tr' | 'en';
    routePath: string;
    querySuffix?: string;
    keywordRecordIds?: string[];
    publicationStatus: AuditPublicationStatus;
    editorialReviewStatus: string;
    destinationKind: 'standalone' | 'shared_canonical';
    exclusionReason: string | null;
  }) => {
    const cleanPath = params.routePath || '/';
    const resolved = resolveRouteFromPath(cleanPath);
    const expectNoIndex =
      params.publicationStatus === 'editorial_draft_noindex' ||
      params.publicationStatus === 'disabled_licensed_noindex';
    const buildStatus = checkBuildHtml(cleanPath, expectNoIndex);
    const canonicalUrl = `${primaryDomain}${cleanPath === '/' ? '/' : cleanPath}`;
    const fullUrl = params.querySuffix ? `${canonicalUrl}${params.querySuffix}` : canonicalUrl;

    let kwCount = 0;
    if (params.keywordRecordIds?.length) {
      for (const kid of params.keywordRecordIds) {
        kwCount += kwCountById.get(kid) || 0;
      }
    }
    if (kwCount === 0) {
      kwCount = kwCountByLangPath.get(`${params.language}:${cleanPath}`) || 0;
    }

    const sitemapIncluded =
      params.destinationKind === 'standalone' &&
      !expectNoIndex &&
      sitemapLocSet.has(canonicalUrl);

    const httpBuildAvailable = Boolean(resolved && !resolved.isNotFound && buildStatus.available);
    const noIndex = expectNoIndex || buildStatus.htmlHasNoIndex;

    items.push({
      contentId: params.contentId,
      entityType: params.entityType,
      language: params.language,
      url: fullUrl,
      destinationKind: params.destinationKind,
      keywordCount: kwCount,
      publicationStatus: params.publicationStatus,
      editorialReviewStatus: params.editorialReviewStatus,
      httpBuildAvailable,
      sitemapIncluded,
      noIndex,
      exclusionReason: params.exclusionReason
    });
  };

  // 1. Core Portal & Authority Pages (Standalone)
  const corePortalPairs: Array<{ id: string; trPath: string; enPath: string; kwTrId?: string; kwEnId?: string }> = [
    { id: 'portal-home', trPath: '/', enPath: '/en' },
    { id: 'portal-explore', trPath: '/kesfet', enPath: '/en/explore', kwTrId: 'hub-explore-tr', kwEnId: 'hub-explore-en' },
    { id: 'portal-patient', trPath: '/bireysel', enPath: '/en/everyone', kwEnId: 'hub-patient-en' },
    { id: 'portal-conditions-hub', trPath: '/bireysel/hastaliklar', enPath: '/en/everyone/conditions', kwTrId: 'hub-conditions-tr', kwEnId: 'hub-conditions-en' },
    { id: 'portal-symptoms-hub', trPath: '/bireysel/belirtiler', enPath: '/en/everyone/symptoms', kwEnId: 'hub-az-en' },
    { id: 'portal-therapies-hub', trPath: '/bireysel/terapiler', enPath: '/en/everyone/therapies' },
    { id: 'portal-meds-faq', trPath: '/bireysel/ilaclar-sss', enPath: '/en/everyone/medications-faq' },
    { id: 'portal-facts-myths', trPath: '/bireysel/yaklasimlar-ve-bilgiler', enPath: '/en/everyone/facts-myths', kwTrId: 'patient-facts-myths-tr', kwEnId: 'patient-facts-myths-en' },
    { id: 'portal-patient-emergency', trPath: '/bireysel/acil-durumlar', enPath: '/en/everyone/emergency' },
    { id: 'portal-clinical', trPath: '/klinik', enPath: '/en/clinical' },
    { id: 'portal-disorders-hub', trPath: '/klinik/tanilar', enPath: '/en/clinical/disorders', kwTrId: 'hub-disorders-tr', kwEnId: 'hub-disorders-en' },
    { id: 'portal-medications-hub', trPath: '/klinik/tedaviler', enPath: '/en/clinical/medications' },
    { id: 'portal-scales-hub', trPath: '/klinik/olcekler', enPath: '/en/clinical/scales', kwEnId: 'hub-scales-en' },
    { id: 'portal-tables-hub', trPath: '/klinik/tablolar', enPath: '/en/clinical/calculators' },
    { id: 'portal-assessment-hub', trPath: '/klinik/degerlendirme', enPath: '/en/clinical/assessment' },
    { id: 'portal-guidelines-hub', trPath: '/klinik/kilavuzlar', enPath: '/en/clinical/guidelines' },
    { id: 'portal-emergency-hub', trPath: '/klinik/acil', enPath: '/en/clinical/emergency', kwTrId: 'hub-emergency-tr', kwEnId: 'hub-emergency-en' },
    { id: 'portal-special-hub', trPath: '/klinik/ozel-alanlar', enPath: '/en/clinical/special-areas', kwEnId: 'hub-special-areas-en' },
    { id: 'portal-child-psychiatry', trPath: '/cocuk-ergen-psikiyatrisi', enPath: '/en/child-adolescent-psychiatry', kwTrId: 'child-psychiatry-center-tr', kwEnId: 'child-psychiatry-center-en' },
    { id: 'portal-sexual-health', trPath: '/cinsellik-ve-psikoloji', enPath: '/en/sexuality-and-psychology', kwTrId: 'portal-sexual-health-tr', kwEnId: 'portal-sexual-health-en' },
    { id: 'portal-psychodynamic', trPath: '/psikodinamik', enPath: '/en/psychodynamic' },
    { id: 'portal-psychopedia', trPath: '/psychopedia', enPath: '/en/psychopedia', kwTrId: 'hub-psychopedia-tr', kwEnId: 'hub-psychopedia-en' },
    { id: 'portal-phenomena', trPath: '/phenomena', enPath: '/en/phenomena', kwTrId: 'hub-phenomena-tr', kwEnId: 'hub-phenomena-en' },
    { id: 'portal-research', trPath: '/arastirmalar', enPath: '/en/research' },
    { id: 'portal-evidence-hub', trPath: '/kanit-merkezi', enPath: '/en/evidence-hub', kwTrId: 'hub-evidence-tr', kwEnId: 'hub-evidence-en' },
    { id: 'portal-evidence-constellation', trPath: '/kanit-agi', enPath: '/en/evidence-constellation', kwTrId: 'evidence-constellation-tr', kwEnId: 'evidence-constellation-en' },
    { id: 'portal-pharmacology-hub', trPath: '/ilaclar', enPath: '/en/medications-hub', kwTrId: 'hub-pharmacology-tr', kwEnId: 'hub-pharmacology-en' },
    { id: 'portal-prescribing-assistant', trPath: '/receteleme-asistani', enPath: '/en/prescribing-assistant', kwTrId: 'hub-prescribing-tr', kwEnId: 'hub-prescribing-en' },
    { id: 'portal-resources', trPath: '/kaynaklar', enPath: '/en/resources' },
    { id: 'portal-experimental', trPath: '/deneysel', enPath: '/en/experimental', kwEnId: 'hub-experimental-en' },
    { id: 'authority-about', trPath: '/hakkinda', enPath: '/en/about', kwTrId: 'authority-about-tr', kwEnId: 'authority-about-en' },
    { id: 'authority-journey', trPath: '/hikayemiz', enPath: '/en/journey', kwTrId: 'authority-journey-tr', kwEnId: 'authority-journey-en' },
    { id: 'authority-contact', trPath: '/iletisim', enPath: '/en/contact', kwTrId: 'authority-contact-tr', kwEnId: 'authority-contact-en' },
    { id: 'authority-terms', trPath: '/kullanim-kosullari', enPath: '/en/terms', kwTrId: 'authority-terms-tr', kwEnId: 'authority-terms-en' }
  ];
  for (const hub of corePortalPairs) {
    pushItem({
      contentId: `${hub.id}-tr`,
      entityType: 'PORTAL_OR_AUTHORITY_HUB',
      language: 'tr',
      routePath: hub.trPath,
      keywordRecordIds: hub.kwTrId ? [hub.kwTrId] : undefined,
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `${hub.id}-en`,
      entityType: 'PORTAL_OR_AUTHORITY_HUB',
      language: 'en',
      routePath: hub.enPath,
      keywordRecordIds: hub.kwEnId ? [hub.kwEnId] : undefined,
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  // 2. Clinical Disorders (120 TR + 120 EN)
  for (const d of DISORDERS_DATA) {
    pushItem({
      contentId: `disorder-${d.id}`,
      entityType: 'CLINICAL_DISORDER',
      language: 'tr',
      routePath: `/klinik/tanilar/${d.id}`,
      keywordRecordIds: [`disorder-tr-${d.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `disorder-${d.id}`,
      entityType: 'CLINICAL_DISORDER',
      language: 'en',
      routePath: `/en/clinical/disorders/${d.id}`,
      keywordRecordIds: [`disorder-en-${d.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  // 3. Medications (159 TR + 159 EN)
  for (const med of MEDICATIONS_DATA) {
    pushItem({
      contentId: `medication-${med.id}`,
      entityType: 'MEDICATION_MONOGRAPH',
      language: 'tr',
      routePath: `/klinik/tedaviler/${med.id}`,
      keywordRecordIds: [`med-tr-${med.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: med.isDraft ? 'draft' : 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `medication-${med.id}`,
      entityType: 'MEDICATION_MONOGRAPH',
      language: 'en',
      routePath: `/en/clinical/medications/${med.id}`,
      keywordRecordIds: [`med-en-${med.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: med.isDraft ? 'draft' : 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  // 4. Clinical Scales (41 TR + 41 EN: validated active scoring vs reference-only shells, all indexable)
  for (const s of SCALES_DATA) {
    const active = s.scoringEnabled !== false;
    pushItem({
      contentId: `scale-${s.id}`,
      entityType: 'CLINICAL_SCALE',
      language: 'tr',
      routePath: `/klinik/olcekler/${s.id}`,
      keywordRecordIds: [`scale-tr-${s.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: active ? 'validated_public_domain' : 'licensed_scoring_disabled',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `scale-${s.id}`,
      entityType: 'CLINICAL_SCALE',
      language: 'en',
      routePath: `/en/clinical/scales/${s.id}`,
      keywordRecordIds: [`scale-en-${s.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: active ? 'validated_public_domain' : 'licensed_scoring_disabled',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  // 5. Patient Condition Guides (30 TR + 30 EN via Centralized Registry)
  for (const g of PATIENT_GUIDE_REGISTRY) {
    pushItem({
      contentId: `patient-guide-${g.key}`,
      entityType: 'PATIENT_CONDITION_GUIDE',
      language: 'tr',
      routePath: `/bireysel/hastalik/${g.trSlug}`,
      keywordRecordIds: [g.isIndexable ? `patient-cond-tr-${g.trSlug}` : `patient-draft-tr-${g.trSlug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: g.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `patient-guide-${g.key}`,
      entityType: 'PATIENT_CONDITION_GUIDE',
      language: 'en',
      routePath: `/en/everyone/condition/${g.enSlug}`,
      keywordRecordIds: [g.isIndexable ? `patient-cond-en-${g.enSlug}` : `patient-draft-en-${g.enSlug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: g.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  // 6. Psychiatry A–Z Canonical (176 TR + 176 EN) & Expanded (282 TR + 282 EN)
  for (const sym of COMMON_SYMPTOMS_DATA) {
    const enSlug = getSymptomEnSlug(sym);
    pushItem({
      contentId: `az-canonical-${sym.slug}`,
      entityType: 'PSYCHIATRY_AZ_CANONICAL',
      language: 'tr',
      routePath: `/bireysel/belirtiler/${sym.slug}`,
      keywordRecordIds: [`az-tr-${sym.slug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `az-canonical-${sym.slug}`,
      entityType: 'PSYCHIATRY_AZ_CANONICAL',
      language: 'en',
      routePath: `/en/everyone/symptoms/${enSlug}`,
      keywordRecordIds: [`az-en-${enSlug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const exp of EXPANDED_AZ_ENTRIES) {
    pushItem({
      contentId: `az-expanded-${exp.slug}`,
      entityType: 'PSYCHIATRY_AZ_EXPANDED',
      language: 'tr',
      routePath: `/bireysel/belirtiler/${exp.slug}`,
      keywordRecordIds: [`az-exp-tr-${exp.slug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: exp.editorialReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `az-expanded-${exp.slug}`,
      entityType: 'PSYCHIATRY_AZ_EXPANDED',
      language: 'en',
      routePath: `/en/everyone/symptoms/${exp.enSlug}`,
      keywordRecordIds: [`az-exp-en-${exp.enSlug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: exp.editorialReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  // 7. Emergency, Special Areas, Experimental 3D, Psychodynamic Articles (Standalone)
  for (const em of EMERGENCY_TOPICS_DATA) {
    pushItem({
      contentId: `emergency-${em.id}`,
      entityType: 'EMERGENCY_PROTOCOL',
      language: 'tr',
      routePath: `/klinik/acil/${em.id}`,
      keywordRecordIds: [`em-tr-${em.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `emergency-${em.id}`,
      entityType: 'EMERGENCY_PROTOCOL',
      language: 'en',
      routePath: `/en/clinical/emergency/${em.id}`,
      keywordRecordIds: [`em-en-${em.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const sa of SPECIAL_AREAS_DATA) {
    pushItem({
      contentId: `special-area-${sa.id}`,
      entityType: 'SPECIAL_POPULATION',
      language: 'tr',
      routePath: `/klinik/ozel-alanlar/${sa.id}`,
      keywordRecordIds: [`special-tr-${sa.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `special-area-${sa.id}`,
      entityType: 'SPECIAL_POPULATION',
      language: 'en',
      routePath: `/en/clinical/special-areas/${sa.id}`,
      keywordRecordIds: [`special-en-${sa.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const exp3d of ENGLISH_EXPERIMENTAL_META) {
    pushItem({
      contentId: `experimental-3d-${exp3d.key}`,
      entityType: 'EXPERIMENTAL_3D_LAB',
      language: 'tr',
      routePath: `/deneysel/${exp3d.trSlug}`,
      keywordRecordIds: [`exp-tr-${exp3d.key}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `experimental-3d-${exp3d.key}`,
      entityType: 'EXPERIMENTAL_3D_LAB',
      language: 'en',
      routePath: `/en/experimental/${exp3d.enSlug}`,
      keywordRecordIds: [`exp-en-${exp3d.key}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const idStr of Object.keys(PSYCHODYNAMIC_TITLES)) {
    pushItem({
      contentId: `psychodynamic-article-${idStr}`,
      entityType: 'PSYCHODYNAMIC_ARTICLE',
      language: 'tr',
      routePath: `/psikodinamik/makale/${idStr}`,
      keywordRecordIds: [`psychodynamic-art-tr-${idStr}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `psychodynamic-article-${idStr}`,
      entityType: 'PSYCHODYNAMIC_ARTICLE',
      language: 'en',
      routePath: `/en/psychodynamic/article/${idStr}`,
      keywordRecordIds: [`psychodynamic-art-en-${idStr}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const mod of SEXUAL_HEALTH_MODULES) {
    pushItem({
      contentId: `sexual-health-module-${mod.id}`,
      entityType: 'SEXUAL_HEALTH_MODULE',
      language: 'tr',
      routePath: `/cinsellik-ve-psikoloji/modul/${mod.trSlug}`,
      keywordRecordIds: [`sexual-health-mod-tr-${mod.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `sexual-health-module-${mod.id}`,
      entityType: 'SEXUAL_HEALTH_MODULE',
      language: 'en',
      routePath: `/en/sexuality-and-psychology/module/${mod.enSlug}`,
      keywordRecordIds: [`sexual-health-mod-en-${mod.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'published',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const topic of SEXUAL_HEALTH_TOPICS) {
    pushItem({
      contentId: `sexual-health-topic-${topic.id}`,
      entityType: 'SEXUAL_HEALTH_TOPIC',
      language: 'tr',
      routePath: `/cinsellik-ve-psikoloji/${topic.trSlug}`,
      keywordRecordIds: [`sexual-health-topic-tr-${topic.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: topic.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `sexual-health-topic-${topic.id}`,
      entityType: 'SEXUAL_HEALTH_TOPIC',
      language: 'en',
      routePath: `/en/sexuality-and-psychology/${topic.enSlug}`,
      keywordRecordIds: [`sexual-health-topic-en-${topic.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: topic.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const calc of MEDCALC_META_ITEMS) {
    pushItem({
      contentId: `medcalc-${calc.id}`,
      entityType: 'MEDCALC_HUB_CALCULATOR',
      language: 'tr',
      routePath: `/klinik/hesaplayicilar/${calc.trSlug}`,
      keywordRecordIds: [`medcalc-tr-${calc.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: calc.publicationGate.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `medcalc-${calc.id}`,
      entityType: 'MEDCALC_HUB_CALCULATOR',
      language: 'en',
      routePath: `/en/clinical/medcalc/${calc.enSlug}`,
      keywordRecordIds: [`medcalc-en-${calc.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: calc.publicationGate.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const lab of LAB_ATLAS_META_ITEMS) {
    pushItem({
      contentId: `lab-atlas-${lab.id}`,
      entityType: 'LAB_ATLAS_PARAMETER',
      language: 'tr',
      routePath: `/klinik/laboratuvar/${lab.trSlug}`,
      keywordRecordIds: [`labatlas-tr-${lab.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: lab.publicationGate.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `lab-atlas-${lab.id}`,
      entityType: 'LAB_ATLAS_PARAMETER',
      language: 'en',
      routePath: `/en/clinical/laboratory/${lab.enSlug}`,
      keywordRecordIds: [`labatlas-en-${lab.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: lab.publicationGate.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  for (const topic of MEDPSYCH_META_ITEMS) {
    pushItem({
      contentId: `medpsych-nexus-${topic.id}`,
      entityType: 'MEDPSYCH_NEXUS_TOPIC',
      language: 'tr',
      routePath: `/klinik/sistemik-tip/${topic.trSlug}`,
      keywordRecordIds: [`medpsych-tr-${topic.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: topic.publicationGate.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `medpsych-nexus-${topic.id}`,
      entityType: 'MEDPSYCH_NEXUS_TOPIC',
      language: 'en',
      routePath: `/en/clinical/systemic-medicine/${topic.enSlug}`,
      keywordRecordIds: [`medpsych-en-${topic.id}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: topic.publicationGate.clinicalReviewStatus,
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  pushItem({
    contentId: 'portal-adverse-effects',
    entityType: 'ADVERSE_EFFECTS_ROUTE',
    language: 'tr',
    routePath: '/ilaclarin-psikiyatrik-yan-etkileri',
    keywordRecordIds: ['hub-adverse-effects-tr'],
    publicationStatus: 'published_indexable',
    editorialReviewStatus: 'pending_physician_review',
    destinationKind: 'standalone',
    exclusionReason: null
  });
  pushItem({
    contentId: 'portal-adverse-effects',
    entityType: 'ADVERSE_EFFECTS_ROUTE',
    language: 'en',
    routePath: '/en/psychiatric-side-effects-of-medications',
    keywordRecordIds: ['hub-adverse-effects-en'],
    publicationStatus: 'published_indexable',
    editorialReviewStatus: 'pending_physician_review',
    destinationKind: 'standalone',
    exclusionReason: null
  });

  for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
    pushItem({
      contentId: `adverse-effect-${art.slug}`,
      entityType: 'ADVERSE_EFFECTS_ROUTE',
      language: 'tr',
      routePath: art.canonicalPathTR,
      keywordRecordIds: [`adverse-effect-tr-${art.slug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'pending_physician_review',
      destinationKind: 'standalone',
      exclusionReason: null
    });
    pushItem({
      contentId: `adverse-effect-${art.slug}`,
      entityType: 'ADVERSE_EFFECTS_ROUTE',
      language: 'en',
      routePath: art.canonicalPathEN,
      keywordRecordIds: [`adverse-effect-en-${art.slug}`],
      publicationStatus: 'published_indexable',
      editorialReviewStatus: 'pending_physician_review',
      destinationKind: 'standalone',
      exclusionReason: null
    });
  }

  // 7b. Phenomena Terms (36 standalone indexable + 44 shared_canonical linked entries)
  for (const term of PHENOMENA_TERMS) {
    if (term.publicationStatus === 'inventory_only') {
      pushItem({
        contentId: `phenomena-${term.id}`,
        entityType: 'PHENOMENA_CONCEPT',
        language: 'tr',
        routePath: `/phenomena/${term.id}`,
        keywordRecordIds: [`phenomena-tr-${term.id}`],
        publicationStatus: 'published_indexable',
        editorialReviewStatus: 'pending_physician_review',
        destinationKind: 'standalone',
        exclusionReason: null
      });
      pushItem({
        contentId: `phenomena-${term.id}`,
        entityType: 'PHENOMENA_CONCEPT',
        language: 'en',
        routePath: `/en/phenomena/${term.id}`,
        keywordRecordIds: [`phenomena-en-${term.id}`],
        publicationStatus: 'published_indexable',
        editorialReviewStatus: 'pending_physician_review',
        destinationKind: 'standalone',
        exclusionReason: null
      });
    } else if (term.linkedTarget) {
      pushItem({
        contentId: `phenomena-${term.id}`,
        entityType: 'PHENOMENA_LINKED_TERM',
        language: 'tr',
        routePath: buildStaticRoutePath(term.linkedTarget.portal, undefined, term.linkedTarget.targetIdTr, 'tr'),
        publicationStatus: 'shared_canonical_hub_entity',
        editorialReviewStatus: 'linked_canonical_entry',
        destinationKind: 'shared_canonical',
        exclusionReason: 'linked_to_existing_canonical_entry'
      });
      pushItem({
        contentId: `phenomena-${term.id}`,
        entityType: 'PHENOMENA_LINKED_TERM',
        language: 'en',
        routePath: buildStaticRoutePath(term.linkedTarget.portal, undefined, term.linkedTarget.targetIdEn, 'en'),
        publicationStatus: 'shared_canonical_hub_entity',
        editorialReviewStatus: 'linked_canonical_entry',
        destinationKind: 'shared_canonical',
        exclusionReason: 'linked_to_existing_canonical_entry'
      });
    }
  }

  // 7c. Rare25 Concepts (22 standalone indexable + 3 canonical A-Z overlaps)
  for (const cand of RARE25_CANDIDATE_CONCEPTS) {
    if (!cand.canonicalOverlapAz) {
      pushItem({
        contentId: `rare25-${cand.id}`,
        entityType: 'MERAK_RARE25_CONCEPT',
        language: 'tr',
        routePath: `/merak/${cand.slugTr}`,
        keywordRecordIds: [`rare25-tr-${cand.id}`],
        publicationStatus: 'published_indexable',
        editorialReviewStatus: 'pending_physician_review',
        destinationKind: 'standalone',
        exclusionReason: null
      });
      pushItem({
        contentId: `rare25-${cand.id}`,
        entityType: 'MERAK_RARE25_CONCEPT',
        language: 'en',
        routePath: `/en/curiosity/${cand.slugEn}`,
        keywordRecordIds: [`rare25-en-${cand.id}`],
        publicationStatus: 'published_indexable',
        editorialReviewStatus: 'pending_physician_review',
        destinationKind: 'standalone',
        exclusionReason: null
      });
    } else {
      pushItem({
        contentId: `rare25-${cand.id}`,
        entityType: 'MERAK_RARE25_OVERLAP',
        language: 'tr',
        routePath: `/bireysel/belirtiler/${cand.canonicalOverlapAz.slugTr}`,
        publicationStatus: 'shared_canonical_hub_entity',
        editorialReviewStatus: 'pending_physician_review',
        destinationKind: 'shared_canonical',
        exclusionReason: 'canonical_az_overlap'
      });
      pushItem({
        contentId: `rare25-${cand.id}`,
        entityType: 'MERAK_RARE25_OVERLAP',
        language: 'en',
        routePath: `/en/everyone/symptoms/${cand.canonicalOverlapAz.slugEn}`,
        publicationStatus: 'shared_canonical_hub_entity',
        editorialReviewStatus: 'pending_physician_review',
        destinationKind: 'shared_canonical',
        exclusionReason: 'canonical_az_overlap'
      });
    }
  }

  // 8. Grouped / Shared-Canonical Hub Entities (rendered inside published indexable parent hubs)
  for (const th of THERAPIES_DATA) {
    pushItem({
      contentId: `patient-therapy-${th.id}`,
      entityType: 'PSYCHOTHERAPY_PATIENT',
      language: 'tr',
      routePath: '/bireysel/terapiler',
      keywordRecordIds: [`therapy-tr-${th.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `patient-therapy-${th.id}`,
      entityType: 'PSYCHOTHERAPY_PATIENT',
      language: 'en',
      routePath: '/en/everyone/therapies',
      keywordRecordIds: [`therapy-en-${th.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const pt of PSYCHOTHERAPY_DATA) {
    pushItem({
      contentId: `pro-therapy-${pt.id}`,
      entityType: 'PSYCHOTHERAPY_CLINICAL',
      language: 'tr',
      routePath: '/klinik/tedaviler',
      keywordRecordIds: [`pro-therapy-tr-${pt.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `pro-therapy-${pt.id}`,
      entityType: 'PSYCHOTHERAPY_CLINICAL',
      language: 'en',
      routePath: '/en/clinical/medications',
      keywordRecordIds: [`pro-therapy-en-${pt.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  NEUROMODULATION_DATA.forEach((_, idx) => {
    pushItem({
      contentId: `neuromodulation-${idx + 1}`,
      entityType: 'NEUROMODULATION_PROTOCOL',
      language: 'tr',
      routePath: '/klinik/tedaviler',
      keywordRecordIds: [`nmod-tr-${idx + 1}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `neuromodulation-${idx + 1}`,
      entityType: 'NEUROMODULATION_PROTOCOL',
      language: 'en',
      routePath: '/en/clinical/medications',
      keywordRecordIds: [`nmod-en-${idx + 1}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  });

  SIDE_EFFECT_MANAGEMENT_DATA.forEach((se, idx) => {
    pushItem({
      contentId: `side-effect-mgmt-${idx + 1}-${se.syndrome.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24)}`,
      entityType: 'SIDE_EFFECT_MANAGEMENT',
      language: 'tr',
      routePath: '/klinik/tedaviler',
      keywordRecordIds: [`se-mgmt-tr-${idx + 1}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  });

  for (const def of DEFENSE_MECHANISMS_DATA) {
    pushItem({
      contentId: `defense-${def.id}`,
      entityType: 'DEFENSE_MECHANISM',
      language: 'tr',
      routePath: '/psikodinamik',
      keywordRecordIds: [`defense-tr-${def.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `defense-${def.id}`,
      entityType: 'DEFENSE_MECHANISM',
      language: 'en',
      routePath: '/en/psychodynamic',
      keywordRecordIds: [`defense-en-${def.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const sch of PSYCHODYNAMIC_SCHOOLS_DATA) {
    pushItem({
      contentId: `psychodynamic-school-${sch.id}`,
      entityType: 'PSYCHODYNAMIC_SCHOOL',
      language: 'tr',
      routePath: '/psikodinamik',
      keywordRecordIds: [`school-tr-${sch.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `psychodynamic-school-${sch.id}`,
      entityType: 'PSYCHODYNAMIC_SCHOOL',
      language: 'en',
      routePath: '/en/psychodynamic',
      keywordRecordIds: [`school-en-${sch.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const pc of PSYCHOLOGY_EXPANDED_CONCEPTS) {
    pushItem({
      contentId: `psychology-expanded-${pc.id}`,
      entityType: 'PSYCHOLOGY_EXPANDED_CONCEPT',
      language: 'tr',
      routePath: '/psikodinamik',
      keywordRecordIds: [`psych-exp-tr-${pc.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `psychology-expanded-${pc.id}`,
      entityType: 'PSYCHOLOGY_EXPANDED_CONCEPT',
      language: 'en',
      routePath: '/en/psychodynamic',
      keywordRecordIds: [`psych-exp-en-${pc.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const nm of NEUROSCIENCE_CONCEPTS_DATA) {
    pushItem({
      contentId: `neuroscience-${nm.id}`,
      entityType: 'NEUROSCIENCE_CONCEPT',
      language: 'tr',
      routePath: '/bireysel/belirtiler',
      querySuffix: '?tab=neuroscience',
      keywordRecordIds: [`neuro-tr-${nm.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `neuroscience-${nm.id}`,
      entityType: 'NEUROSCIENCE_CONCEPT',
      language: 'en',
      routePath: '/en/everyone/symptoms',
      querySuffix: '?tab=neuroscience',
      keywordRecordIds: [`neuro-en-${nm.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const cmp of CLINICAL_COMPARISONS_DATA) {
    pushItem({
      contentId: `comparison-${cmp.id}`,
      entityType: 'CLINICAL_COMPARISON',
      language: 'tr',
      routePath: '/bireysel/belirtiler',
      querySuffix: '?tab=comparisons',
      keywordRecordIds: [`cmp-tr-${cmp.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `comparison-${cmp.id}`,
      entityType: 'CLINICAL_COMPARISON',
      language: 'en',
      routePath: '/en/everyone/symptoms',
      querySuffix: '?tab=comparisons',
      keywordRecordIds: [`cmp-en-${cmp.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const st of RESEARCH_STUDIES_DATA) {
    pushItem({
      contentId: `research-study-${st.id}`,
      entityType: 'RESEARCH_HUB_STUDY',
      language: 'tr',
      routePath: '/arastirmalar',
      keywordRecordIds: [`research-study-tr-${st.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `research-study-${st.id}`,
      entityType: 'RESEARCH_HUB_STUDY',
      language: 'en',
      routePath: '/en/research',
      keywordRecordIds: [`research-study-en-${st.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const rm of RESEARCH_METHODOLOGY_DATA) {
    pushItem({
      contentId: `research-methodology-${rm.id}`,
      entityType: 'RESEARCH_METHODOLOGY',
      language: 'tr',
      routePath: '/arastirmalar',
      keywordRecordIds: [`ebm-tr-${rm.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `research-methodology-${rm.id}`,
      entityType: 'RESEARCH_METHODOLOGY',
      language: 'en',
      routePath: '/en/research',
      keywordRecordIds: [`ebm-en-${rm.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const gl of CLINICAL_GUIDELINES_DATA) {
    pushItem({
      contentId: `guideline-${gl.id}`,
      entityType: 'CLINICAL_GUIDELINE',
      language: 'tr',
      routePath: '/klinik/kilavuzlar',
      keywordRecordIds: [`guideline-tr-${gl.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `guideline-${gl.id}`,
      entityType: 'CLINICAL_GUIDELINE',
      language: 'en',
      routePath: '/en/clinical/guidelines',
      keywordRecordIds: [`guideline-en-${gl.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const og of OFFICIAL_GUIDELINES_REGISTRY) {
    pushItem({
      contentId: `official-guideline-${og.id}`,
      entityType: 'OFFICIAL_GUIDELINE_REGISTRY',
      language: 'tr',
      routePath: '/klinik/kilavuzlar',
      keywordRecordIds: [`official-gl-tr-${og.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `official-guideline-${og.id}`,
      entityType: 'OFFICIAL_GUIDELINE_REGISTRY',
      language: 'en',
      routePath: '/en/clinical/guidelines',
      keywordRecordIds: [`official-gl-en-${og.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const mse of MSE_DATA) {
    pushItem({
      contentId: `mse-domain-${mse.id}`,
      entityType: 'MSE_DOMAIN',
      language: 'tr',
      routePath: '/klinik/degerlendirme',
      keywordRecordIds: [`mse-tr-${mse.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `mse-domain-${mse.id}`,
      entityType: 'MSE_DOMAIN',
      language: 'en',
      routePath: '/en/clinical/assessment',
      keywordRecordIds: [`mse-en-${mse.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const ref of ACADEMIC_REFERENCES_DATA) {
    pushItem({
      contentId: `reference-${ref.id}`,
      entityType: 'ACADEMIC_REFERENCE',
      language: 'tr',
      routePath: '/kaynaklar',
      keywordRecordIds: [`ref-tr-${ref.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `reference-${ref.id}`,
      entityType: 'ACADEMIC_REFERENCE',
      language: 'en',
      routePath: '/en/resources',
      keywordRecordIds: [`ref-en-${ref.id}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  for (const cyp of CYP_ENZYMES_DATA) {
    pushItem({
      contentId: `cyp-enzyme-${cyp.enzyme}`,
      entityType: 'CLINICAL_TABLE_OR_CYP',
      language: 'tr',
      routePath: '/klinik/tablolar',
      keywordRecordIds: [`cyp-tr-${cyp.enzyme}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `cyp-enzyme-${cyp.enzyme}`,
      entityType: 'CLINICAL_TABLE_OR_CYP',
      language: 'en',
      routePath: '/en/clinical/calculators',
      keywordRecordIds: [`cyp-en-${cyp.enzyme}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  // Group clinical interaction & table items summary under shared_canonical_hub_entity
  DRUG_INTERACTIONS_DATA.forEach((_, idx) => {
    pushItem({
      contentId: `interaction-${idx + 1}`,
      entityType: 'DRUG_INTERACTION_PAIR',
      language: 'tr',
      routePath: '/klinik/tablolar',
      keywordRecordIds: [`ix-tr-${idx + 1}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `interaction-${idx + 1}`,
      entityType: 'DRUG_INTERACTION_PAIR',
      language: 'en',
      routePath: '/en/clinical/calculators',
      keywordRecordIds: [`ix-en-${idx + 1}`],
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  });

  const clinicalTableMatrices: Array<{ id: string; size: number }> = [
    { id: 'antipsychotic-equivalence', size: ANTIPSYCHOTIC_EQUIVALENCE_DATA.length },
    { id: 'benzodiazepine-equivalence', size: BENZODIAZEPINE_DATA.length },
    { id: 'cyp-matrix', size: CYP_MATRIX_DATA.length },
    { id: 'qtc-risk-table', size: QTC_RISK_DATA.length },
    { id: 'renal-hepatic-table', size: RENAL_HEPATIC_DATA.length },
    { id: 'antidepressant-switch-table', size: ANTIDEPRESSANT_SWITCH_DATA.length }
  ];
  for (const tbl of clinicalTableMatrices) {
    pushItem({
      contentId: `table-matrix-${tbl.id}`,
      entityType: 'CLINICAL_CALCULATOR_TABLE',
      language: 'tr',
      routePath: '/klinik/tablolar',
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
    pushItem({
      contentId: `table-matrix-${tbl.id}`,
      entityType: 'CLINICAL_CALCULATOR_TABLE',
      language: 'en',
      routePath: '/en/clinical/calculators',
      publicationStatus: 'shared_canonical_hub_entity',
      editorialReviewStatus: 'published',
      destinationKind: 'shared_canonical',
      exclusionReason: 'shared_canonical_hub_entity'
    });
  }

  // Add only recognized standalone families. Unknown URLs must fail reconciliation.
  const known = new Set(items.filter(it => it.destinationKind === 'standalone').map(it => it.url));
  for (const url of sitemapLocSet) {
    if (known.has(url)) continue;
    const routePath = new URL(url).pathname;
    const entityType = classifyRoute(routePath);
    const route = seoRoutesPayload.routes[routePath];
    if (!entityType || !route || route.canonicalUrl !== url || route.noIndex) continue;
    pushItem({
      contentId: 'coverage-' + routePath, entityType, language: route.lang, routePath,
      publicationStatus: 'published_indexable', editorialReviewStatus: 'not_assessed',
      destinationKind: 'standalone', exclusionReason: null
    });
  }
  const coverage = checkCoverage(items, sitemapLocSet);
  const indexedTr = (kind:string) => items.filter(i => i.entityType === kind && i.language === 'tr' &&
    i.sitemapIncluded && !i.noIndex).length;
  // Summaries by entity type & publication status
  const byEntityType: Record<
    string,
    {
      total: number;
      published_indexable: number;
      shared_canonical_hub_entity: number;
      editorial_draft_noindex: number;
      disabled_licensed_noindex: number;
      sitemapIncluded: number;
      httpBuildAvailable: number;
    }
  > = {};

  for (const it of items) {
    if (!byEntityType[it.entityType]) {
      byEntityType[it.entityType] = {
        total: 0,
        published_indexable: 0,
        shared_canonical_hub_entity: 0,
        editorial_draft_noindex: 0,
        disabled_licensed_noindex: 0,
        sitemapIncluded: 0,
        httpBuildAvailable: 0
      };
    }
    const bucket = byEntityType[it.entityType];
    bucket.total += 1;
    bucket[it.publicationStatus] += 1;
    if (it.sitemapIncluded) bucket.sitemapIncluded += 1;
    if (it.httpBuildAvailable) bucket.httpBuildAvailable += 1;
  }

  const unreviewedExpandedCount = EXPANDED_AZ_ENTRIES.filter(
    (e) => e.editorialReviewStatus !== 'physician_reviewed'
  ).length;
  const draftPatientCount = PATIENT_GUIDE_REGISTRY.filter((g) => g.clinicalReviewStatus === 'pending_review').length;
  const activePatientCount = indexedTr('PATIENT_CONDITION_GUIDE');
  const activeScalesCount = SCALES_DATA.filter((s) => s.scoringEnabled !== false).length;
  const disabledScalesCount = SCALES_DATA.filter((s) => s.scoringEnabled === false).length;

  const report = {
    coverage,
    generatedAt: new Date().toISOString(),
    primaryCanonicalDomain: primaryDomain,
    secondaryActiveDomain: SECONDARY_MAIN_DOMAIN,
    indexabilityBoundary: {
      repositoryBuildIndexability:
        'Verified from repository datasets, public/seo-routes.json, public/sitemap*.xml, SEO_KEYWORD_REGISTRY.json, and prerendered dist/ HTML artifacts.',
      actualGoogleSearchIndexing:
        'NOT VERIFIED HERE. Repository build indexability confirms technical readiness (HTTP 200, canonical, hreflang, sitemap, meta robots), not live Google Search Console crawl or index status.'
    },
    baselineFromCommit64c9691: {
      sitemapUrlsTotal: 1094,
      sitemapTrUrls: 547,
      sitemapEnUrls: 547,
      uniqueMappedQueries: 28766,
      disorders: 120,
      medications: 159,
      azEntriesTotalReported: 432,
      azStandaloneIndexable: 176,
      azExpandedTermOnly: 256,
      patientGuidesTotal: 30,
      patientGuidesIndexable: 15,
      reportedContentGaps: 305
    },
    afterCounts: {
      sitemapUrlsTotal: sitemapLocSet.size,
      indexableTrUrls: seoRoutesPayload.counts.indexableTr,
      indexableEnUrls: seoRoutesPayload.counts.indexableEn,
      noIndexStandaloneRoutesTotal: seoRoutesPayload.counts.noIndexTotal,
      totalPrerenderedStaticPages: seoRoutesPayload.counts.indexableTotal + seoRoutesPayload.counts.noIndexTotal,
      uniqueMappedQueries: Number(keywordRegistry.summary.uniqueMappedQueries || 0),
      disorders: DISORDERS_DATA.length,
      medications: MEDICATIONS_DATA.length,
      azCanonicalStandaloneIndexable: COMMON_SYMPTOMS_DATA.length,
      azExpandedStandaloneTotal: EXPANDED_AZ_ENTRIES.length,
      azExpandedReviewedIndexable: EXPANDED_AZ_ENTRIES.length - unreviewedExpandedCount,
      azExpandedAwaitingReview: unreviewedExpandedCount,
      azExpandedUnreviewedNoIndex: items.filter(i => i.language === 'tr' && i.entityType === 'PSYCHIATRY_AZ_EXPANDED' && i.noIndex && /unreviewed|pending/.test(i.editorialReviewStatus)).length,
      azCatalogTotal: TOTAL_ENCYCLOPEDIA_COUNT,
      patientGuidesTotal: PATIENT_GUIDE_REGISTRY.length,
      patientGuidesIndexable: activePatientCount,
      patientGuidesAwaitingReview: draftPatientCount,
      patientGuidesDraftNoIndex: items.filter(i => i.language === 'tr' && i.entityType === 'PATIENT_CONDITION_GUIDE' && i.noIndex && i.editorialReviewStatus === 'pending_review').length,
      scalesActiveIndexable: activeScalesCount,
      scalesScoringDisabled: disabledScalesCount,
      scalesDisabledLicensedNoIndex: items.filter(i => i.language === 'tr' && i.entityType === 'CLINICAL_SCALE' && i.noIndex && i.editorialReviewStatus === 'licensed_scoring_disabled').length,
      sexualHealthModulesIndexable: SEXUAL_HEALTH_MODULES.length,
      sexualHealthTopicsPendingReview: SEXUAL_HEALTH_TOPICS.filter((t) => t.clinicalReviewStatus !== 'physician_reviewed').length,
      distPrerenderVerified: distExists,
      auditedEntityRecords: items.length
    },
    keywordAuditSummary: keywordRegistry.destinationAudit || {
      counts: keywordRegistry.summary.destinationAudit || {},
      missingDestinations: []
    },
    unresolvedPublicationGaps: {
      expandedAzUnreviewedDrafts: {
        countPerLanguage: unreviewedExpandedCount,
        totalBilingualRoutes: unreviewedExpandedCount * 2,
        status: 'Manifest-indexable educational reference URLs; awaiting full physician editorial review sign-off'
      },
      patientConditionDrafts: {
        countPerLanguage: draftPatientCount,
        totalBilingualRoutes: draftPatientCount * 2,
        keys: PATIENT_GUIDE_REGISTRY.filter((g) => g.clinicalReviewStatus === 'pending_review').map((g) => g.key),
        status: 'Manifest-indexable patient education URLs; awaiting clinical review and extended localization pass'
      },
      sexualHealthTopicsPendingReview: {
        countPerLanguage: SEXUAL_HEALTH_TOPICS.filter((t) => t.clinicalReviewStatus !== 'physician_reviewed').length,
        totalBilingualRoutes: SEXUAL_HEALTH_TOPICS.filter((t) => t.clinicalReviewStatus !== 'physician_reviewed').length * 2,
        status: 'Manifest-indexable educational reference URLs; awaiting clinical review sign-off'
      },
      disabledLicensedScales: {
        countPerLanguage: disabledScalesCount,
        totalBilingualRoutes: disabledScalesCount * 2,
        status: 'scoringEnabled=false preserved; Manifest-indexable educational reference shells'
      },
      clinicalExpansionPendingReview: {
        medCalcCountPerLanguage: items.filter(i => i.entityType === 'MEDCALC_HUB_CALCULATOR' && i.language === 'tr' && i.editorialReviewStatus === 'pending_physician_review').length,
        labAtlasCountPerLanguage: items.filter(i => i.entityType === 'LAB_ATLAS_PARAMETER' && i.language === 'tr' && i.editorialReviewStatus === 'pending_physician_review').length,
        medPsychCountPerLanguage: items.filter(i => i.entityType === 'MEDPSYCH_NEXUS_TOPIC' && i.language === 'tr' && i.editorialReviewStatus === 'pending_physician_review').length,
        status: 'Manifest-indexable clinical reference URLs; awaiting physician review sign-off'
      },
      totalStandaloneNoIndexRoutesBilingual: seoRoutesPayload.counts.noIndexTotal
    },
    summaryByEntityType: byEntityType,
    items
  };

  const outPath = path.resolve(ROOT, 'CONTENT_INDEXABILITY_REPORT.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + '\n', 'utf-8');
  console.log(
    `[Indexability Audit] Wrote CONTENT_INDEXABILITY_REPORT.json (${items.length} TR/EN items, ${sitemapLocSet.size} sitemap URLs, ${seoRoutesPayload.counts.noIndexTotal} noindex routes, missingDestinations=${report.keywordAuditSummary.missingDestinations.length}).`
  );
  return report;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateContentIndexabilityReport();
}
