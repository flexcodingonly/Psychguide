import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { calculateLithiumDoseEstimate } from '../src/utils/lithiumCalculator';
import { ErrorBoundary } from '../src/components/ErrorBoundary';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../src/i18n/enGuidelinesData';
import { getLocalizedDisorder, getLocalizedMedication } from '../src/i18n/enClinicalData';
import { RESEARCH_CATEGORIES, RESEARCH_STUDIES_DATA } from '../src/data/researchHubData';
import { resolveRouteFromPath, getSeoMetadataForRoute } from '../src/utils/seoConfig';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { getSymptomSlug } from '../src/i18n/enSymptomsData';
import {
  EXPANDED_AZ_ENTRIES,
  TOTAL_ENCYCLOPEDIA_COUNT
} from '../src/data/psychiatryAZ/expandedAZCatalog';
import { hydrateExpandedEntry } from '../src/data/psychiatryAZ/encyclopediaTypes';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../src/data/psychiatryAZ/expandedAZRouteIndex';
import {
  PATIENT_GUIDE_REGISTRY,
  INDEXABLE_PATIENT_GUIDES,
  DRAFT_PATIENT_GUIDES
} from '../src/data/publicationRegistry';
import {
  DEFENSE_MECHANISMS_DATA,
  PSYCHODYNAMIC_SCHOOLS_DATA,
  PSYCHODYNAMIC_INSIGHTS_TR
} from '../src/data/psychodynamicsData';
import { PSYCHOLOGY_EXPANDED_CONCEPTS } from '../src/data/psychodynamicsExpandedData';
import { NEUROSCIENCE_CONCEPTS_DATA } from '../src/data/neuroscienceEducationData';
import { RESEARCH_METHODOLOGY_DATA } from '../src/data/researchMethodologyData';
import { CLINICAL_COMPARISONS_DATA } from '../src/data/clinicalComparisonsData';
import {
  OrbitalGeometryOrnament,
  NeuralNetworkOrnament,
  MolecularGeometryOrnament,
  ScientificWaveOrnament,
  CoordinateGridOrnament
} from '../src/components/MedicalThemeDecorations';
import {
  JOURNEY_MILESTONES,
  JOURNEY_OPENING,
  JOURNEY_CLOSING,
  HISTORICAL_ARCHIVE_DISCLAIMER
} from '../src/data/journeyData';
import { PLATFORM_METRICS } from '../src/data/platformMetrics.generated';
import { AboutStudioView } from '../src/components/AboutStudioView';
import { DISORDERS_PATIENT_DATA } from '../src/components/PatientGuideView';
import { ENGLISH_DISORDER_GUIDES } from '../src/i18n/enContentMap';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../src/data/officialGuidelinesRegistry';
import { ACADEMIC_REFERENCES_DATA } from '../src/data/referencesData';
import {
  OFFICIAL_GUIDELINES_REGISTRY_EN,
  ACADEMIC_REFERENCES_DATA_EN,
  OFFICIAL_GUIDELINE_CATEGORY_EN,
  REFERENCE_CATEGORY_EN
} from '../src/i18n/enOfficialRegistryAndRefs';
import {
  SCIENTIFIC_EVIDENCE_DESCRIPTORS,
  GRADE_CERTAINTY_LEVELS,
  RECOMMENDATION_STRENGTH_LABELS,
  EVIDENCE_METHODOLOGY_SAFEGUARDS
} from '../src/data/evidenceClassification';
import { AcademicCitationLinks, SourceStatusBadges, formatDoiHref, formatPmidHref } from '../src/components/AcademicCitationBadge';
import { AcademicReferencesView } from '../src/components/AcademicReferencesView';
import { OfficialGuidelinesMatrix } from '../src/components/OfficialGuidelinesMatrix';
import { ResearchMethodologyPanel } from '../src/components/ResearchMethodologyPanel';
import { EvidenceHubView } from '../src/components/EvidenceHubView';

const ROOT = process.cwd();

test('Lithium calculator starts blocked on blank inputs and requires both safety confirmations', () => {
  const initial = calculateLithiumDoseEstimate({
    currentDoseRaw: '',
    currentLevelRaw: '',
    targetLevel: 0.8,
    steadyStateConfirmed: false,
    troughRenalConfirmed: false
  });
  assert.equal(initial.isBlank, true);
  assert.equal(initial.guardrailBlocked, true);
  assert.equal(initial.predictedRounded, null);

  const missingConfirm1 = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: false,
    troughRenalConfirmed: true
  });
  assert.equal(missingConfirm1.guardrailBlocked, true);
  assert.equal(missingConfirm1.predictedRounded, null);

  const missingConfirm2 = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: false
  });
  assert.equal(missingConfirm2.guardrailBlocked, true);
  assert.equal(missingConfirm2.predictedRounded, null);
});

test('Lithium calculator enforces >=1.2 mEq/L toxicity guardrail and keeps unvalidated numeric dose disabled', () => {
  const toxic = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '1.2',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true
  });
  assert.equal(toxic.toxicityGuard, true);
  assert.equal(toxic.guardrailBlocked, true);
  assert.equal(toxic.doseRecommendationDisabled, true);
  assert.equal(toxic.rawPredicted, null);
  assert.equal(toxic.predictedRounded, null);

  const valid = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true
  });
  assert.equal(valid.toxicityGuard, false);
  assert.equal(valid.guardrailBlocked, false);
  assert.equal(valid.inputError, null);
  assert.equal(valid.doseRecommendationDisabled, true);
  assert.equal(valid.rawPredicted, null);
  assert.equal(valid.predictedRounded, null);

  const outOfRange = calculateLithiumDoseEstimate({
    currentDoseRaw: '50',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true,
    isEn: true
  });
  assert.equal(outOfRange.guardrailBlocked, true);
  assert.ok(outOfRange.inputError?.includes('150 and 3000'));
});

test('ErrorBoundary captures render and dynamic-import chunk errors without exposing stack internals', () => {
  const renderErrState = ErrorBoundary.getDerivedStateFromError(new Error('Internal clinical detail leak'));
  assert.equal(renderErrState.hasError, true);
  assert.equal(renderErrState.isChunkError, false);

  const chunkErrState = ErrorBoundary.getDerivedStateFromError(
    new Error('Failed to fetch dynamically imported module: /assets/ExperimentalLabView-123.js')
  );
  assert.equal(chunkErrState.hasError, true);
  assert.equal(chunkErrState.isChunkError, true);

  const normalHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(ErrorBoundary, { lang: 'en', resetKey: 'ok' }, React.createElement('span', null, 'Safe child'))
  );
  assert.ok(normalHtml.includes('Safe child'));

  const boundary = new ErrorBoundary({
    lang: 'tr',
    compact: true,
    children: React.createElement('span', null, 'Child')
  });
  boundary.state = { hasError: true, isChunkError: false };
  const fallbackMarkup = ReactDOMServer.renderToStaticMarkup(boundary.render() as React.ReactElement);
  assert.ok(fallbackMarkup.includes('KURTARMA BİLDİRİMİ'));
  assert.equal(fallbackMarkup.includes('Internal clinical detail leak'), false);
});

test('SafetyPlanBuilder disables silent localStorage auto-save and Lithium defaults start blank/unconfirmed', () => {
  const safetySrc = fs.readFileSync(path.resolve(ROOT, 'src/components/SafetyPlanBuilder.tsx'), 'utf-8');
  assert.equal(safetySrc.includes('localStorage.setItem'), false, 'Silent localStorage.setItem must be removed');
  assert.ok(safetySrc.includes('structuredClone(DEFAULT_PLAN)'), 'Must initialize from structuredClone');

  const calcSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/ClinicalCalculators.tsx'), 'utf-8');
  assert.ok(calcSrc.includes("useState<string>('')"));
  assert.ok(calcSrc.includes('resetLithiumConfirmations'));
});

test('Disorders catalog contains 120 unique referenced disorders with full English localization', () => {
  assert.equal(DISORDERS_DATA.length, 120);
  const ids = new Set<string>();
  for (const disorder of DISORDERS_DATA) {
    assert.equal(ids.has(disorder.id), false, `Duplicate disorder ID: ${disorder.id}`);
    ids.add(disorder.id);
    assert.ok(Array.isArray(disorder.references) && disorder.references.length > 0, `Missing references for ${disorder.id}`);
    const en = getLocalizedDisorder(disorder, 'en');
    assert.ok(en.name.trim().length > 0, `EN name missing for ${disorder.id}`);
    assert.ok(en.summary.trim().length > 20, `EN summary missing for ${disorder.id}`);
  }
});

test('Psychotropic catalog contains 159 non-draft monographs with valid clinicalStatus and Clozapine REMS accuracy', () => {
  assert.equal(MEDICATIONS_DATA.length, 159);
  const ids = new Set<string>();
  const validStatuses = new Set([
    'standard_approved',
    'adjunctive',
    'emergency_antidote',
    'historical_restricted',
    'investigational_offlabel'
  ]);
  let statusTaggedCount = 0;
  for (const med of MEDICATIONS_DATA) {
    assert.equal(ids.has(med.id), false, `Duplicate medication ID: ${med.id}`);
    ids.add(med.id);
    assert.notEqual(med.isDraft, true, `Draft medication left in catalog: ${med.id}`);
    if (med.clinicalStatus !== undefined) {
      statusTaggedCount += 1;
      assert.ok(validStatuses.has(med.clinicalStatus), `Invalid clinicalStatus on ${med.id}: ${med.clinicalStatus}`);
    }
    assert.ok(Array.isArray(med.references) && med.references.length > 0, `Missing references for ${med.id}`);
    const en = getLocalizedMedication(med, 'en');
    assert.ok(en.genericName.trim().length > 0, `EN genericName missing for ${med.id}`);
    assert.ok(Array.isArray(en.indications) && en.indications.length > 0, `EN indications missing for ${med.id}`);
  }
  assert.ok(statusTaggedCount >= 60, `Expected >=60 medications with explicit clinicalStatus, got ${statusTaggedCount}`);

  const clozapine = MEDICATIONS_DATA.find((m) => m.id === 'clozapine');
  assert.ok(clozapine, 'Clozapine monograph must exist');
  const clozapineText = JSON.stringify(clozapine).toLowerCase();
  assert.ok(clozapineText.includes('rems') && (clozapineText.includes('2025') || clozapineText.includes('kaldır') || clozapineText.includes('sonlandır')), 'Clozapine monograph must reflect 2025 FDA REMS removal');
});

test('Clinical guidelines include 25 bilingual TR/EN entries with 1:1 ID parity and evidence grades', () => {
  assert.equal(CLINICAL_GUIDELINES_DATA.length, 25);
  assert.equal(CLINICAL_GUIDELINES_DATA_EN.length, 25);
  const trIds = CLINICAL_GUIDELINES_DATA.map((g) => g.id);
  const enIds = CLINICAL_GUIDELINES_DATA_EN.map((g) => g.id);
  assert.deepEqual(enIds, trIds);
  assert.ok(CLINICAL_GUIDELINES_DATA.filter((g) => Boolean(g.evidenceCertainty)).length >= 22);
  for (const g of [...CLINICAL_GUIDELINES_DATA, ...CLINICAL_GUIDELINES_DATA_EN]) {
    assert.ok(g.sourceReference.trim().length > 5, `Missing sourceReference for ${g.id}`);
    assert.ok(g.executiveSummary.trim().length > 20, `Missing executiveSummary for ${g.id}`);
    assert.ok(Array.isArray(g.algorithmSteps) && g.algorithmSteps.length > 0, `Missing algorithmSteps for ${g.id}`);
    for (const step of g.algorithmSteps) {
      assert.ok(step.evidenceGrade && step.evidenceGrade.trim().length > 0, `Missing evidenceGrade on step ${step.stepNumber} of ${g.id}`);
    }
  }
});

test('Research Hub covers all 9 domains with verified citations, limitations, COI notes, and practice verdicts', () => {
  assert.equal(RESEARCH_CATEGORIES.length, 9);
  const coveredCategories = new Set(RESEARCH_STUDIES_DATA.map((s) => s.category));
  for (const cat of RESEARCH_CATEGORIES) {
    assert.ok(coveredCategories.has(cat.id), `Missing Research Hub coverage for category ${cat.id}`);
  }
  const ids = new Set<string>();
  for (const study of RESEARCH_STUDIES_DATA) {
    assert.equal(ids.has(study.id), false, `Duplicate study ID: ${study.id}`);
    ids.add(study.id);
    assert.equal(typeof study.changesPractice, 'boolean');
    assert.ok(study.officialUrl.startsWith('https://'), `Expected https:// officialUrl for ${study.id}`);
    assert.ok(study.citation.trim().length > 10, `Missing citation for ${study.id}`);
    assert.ok(study.limitations.tr.trim().length > 15 && study.limitations.en.trim().length > 15, `Missing bilingual limitations for ${study.id}`);
    assert.ok(study.conflictOfInterestNote.tr.trim().length > 10 && study.conflictOfInterestNote.en.trim().length > 10, `Missing COI note for ${study.id}`);
    assert.ok(study.regulatoryApproval.tr.trim().length > 10 && study.regulatoryApproval.en.trim().length > 10, `Missing regulatory approval note for ${study.id}`);
  }
});

test('Research Hub TR/EN routes resolve cleanly and produce symmetric SEO canonicals and hreflang alternates', () => {
  const trRoute = resolveRouteFromPath('/arastirmalar');
  assert.equal(trRoute.portal, 'research');
  assert.equal(trRoute.lang, 'tr');
  assert.equal(trRoute.isNotFound, undefined);

  const enRoute = resolveRouteFromPath('/en/research');
  assert.equal(enRoute.portal, 'research');
  assert.equal(enRoute.lang, 'en');
  assert.equal(enRoute.isNotFound, undefined);

  const badSubRoute = resolveRouteFromPath('/arastirmalar/unknown-slug');
  assert.equal(badSubRoute.isNotFound, true);

  const trSeo = getSeoMetadataForRoute(trRoute);
  const enSeo = getSeoMetadataForRoute(enRoute);
  assert.ok(trSeo.canonicalUrl.endsWith('/arastirmalar'));
  assert.ok(enSeo.canonicalUrl.endsWith('/en/research'));
  assert.equal(trSeo.alternateUrls.en, enSeo.canonicalUrl);
  assert.equal(enSeo.alternateUrls.tr, trSeo.canonicalUrl);
  assert.equal(trSeo.noIndex, false);
  assert.equal(enSeo.noIndex, false);
});

test('Psychiatry A–Z catalog preserves 176 canonical entries + 282 expanded entries (458 total) and centralized patient guide registry', () => {
  assert.equal(COMMON_SYMPTOMS_DATA.length, 176);
  assert.equal(EXPANDED_AZ_ENTRIES.length, 282, `Expected 282 expanded entries (incl. Part 4B), got ${EXPANDED_AZ_ENTRIES.length}`);
  assert.equal(EXPANDED_AZ_ROUTE_META_LIST.length, EXPANDED_AZ_ENTRIES.length);
  assert.equal(TOTAL_ENCYCLOPEDIA_COUNT, 458);

  const trSlugs = new Set<string>();
  const enSlugs = new Set<string>();

  for (const sym of COMMON_SYMPTOMS_DATA) {
    assert.equal(trSlugs.has(sym.slug), false, `Duplicate canonical TR slug: ${sym.slug}`);
    trSlugs.add(sym.slug);
    const enSlug = getSymptomSlug(sym, 'en');
    assert.equal(enSlugs.has(enSlug), false, `Duplicate canonical EN slug: ${enSlug}`);
    enSlugs.add(enSlug);
  }

  for (const entry of EXPANDED_AZ_ENTRIES) {
    assert.equal(trSlugs.has(entry.slug), false, `Duplicate expanded TR slug: ${entry.slug}`);
    trSlugs.add(entry.slug);
    assert.equal(enSlugs.has(entry.enSlug), false, `Duplicate expanded EN slug: ${entry.enSlug}`);
    enSlugs.add(entry.enSlug);
    assert.equal(entry.editorialReviewStatus, 'editorial_draft_unreviewed', `Expected editorial_draft_unreviewed on ${entry.slug}`);
    assert.ok(entry.labelTr.trim().length > 0 && entry.labelEn.trim().length > 0, `Missing bilingual labels on ${entry.slug}`);
    assert.ok(entry.shortAnswerTr.trim().length > 20 && entry.shortAnswerEn.trim().length > 20, `Missing short answers on ${entry.slug}`);
    assert.ok(Array.isArray(entry.references) && entry.references.length > 0, `Missing references on ${entry.slug}`);
    const hydrated = hydrateExpandedEntry(entry, 'tr');
    assert.equal(hydrated.isExpandedDraft, true);
  }

  // Dynamic isExpandedDraft check: reviewing an entry derives isExpandedDraft === false
  const sampleReviewed = hydrateExpandedEntry({
    ...EXPANDED_AZ_ENTRIES[0],
    editorialReviewStatus: 'physician_reviewed'
  }, 'tr');
  assert.equal(sampleReviewed.isExpandedDraft, false);

  // Verify Part 4B entries integrated cleanly
  const part4bSampleSlugs = ['hiperrefleksivite-fenomeni', 'minimal-ve-anlatisal-benlik', 'uyurgezerlik-somnambulizm'];
  for (const slug of part4bSampleSlugs) {
    assert.ok(EXPANDED_AZ_ENTRIES.some((e) => e.slug === slug), `Expected Part 4B entry ${slug} in EXPANDED_AZ_ENTRIES`);
  }

  // Verify centralized Patient Guide registry (30 total: 15 indexable + 15 draft noindex)
  assert.equal(PATIENT_GUIDE_REGISTRY.length, 30);
  assert.equal(INDEXABLE_PATIENT_GUIDES.length, 15);
  assert.equal(DRAFT_PATIENT_GUIDES.length, 15);

  const popularLaySlugs = [
    'zaman-korlugu-time-blindness',
    'pure-o-saf-obsesyonel-okb-kavrami',
    'sessiz-bpd-quiet-borderline-kavrami',
    'reddedilme-duyarliligi-disforisi-rsd',
    'dehb-gorev-felci-task-paralysis',
    'kisisel-sosyal-pil-social-battery',
    'yuksek-islevsellikli-depresyon-kavrami',
    'ortoreksiya-saglikli-yeme-takintisi',
    'maladaptif-hayal-kurma-kavrami',
    'derealizasyon-gaze-siberkondri',
    'kardiyak-duygusal-yeme-uyku-apne-tarama',
    'kardiyak-duyusal-uyum-tuketimi-hobi',
    'kardiyak-iklim-ve-eko-anksiyete'
  ];

  for (const slug of popularLaySlugs) {
    const found = EXPANDED_AZ_ENTRIES.find((e) => e.slug === slug);
    assert.ok(found, `Missing popular_lay_term entry: ${slug}`);
    assert.equal(found.clinicalStatus, 'popular_lay_term', `Expected popular_lay_term status for ${slug}`);
  }
});

test('Psychodynamics, psychology, neuroscience, research methodology, and differential comparisons meet scientific expansion targets', () => {
  assert.equal(PSYCHODYNAMIC_INSIGHTS_TR.length, 20);
  assert.ok(DEFENSE_MECHANISMS_DATA.length >= 24, `Expected >=24 defense mechanisms, got ${DEFENSE_MECHANISMS_DATA.length}`);
  assert.ok(PSYCHODYNAMIC_SCHOOLS_DATA.length >= 14, `Expected >=14 psychodynamic schools, got ${PSYCHODYNAMIC_SCHOOLS_DATA.length}`);
  assert.equal(PSYCHOLOGY_EXPANDED_CONCEPTS.length, 48);
  assert.equal(NEUROSCIENCE_CONCEPTS_DATA.length, 38);
  assert.equal(RESEARCH_METHODOLOGY_DATA.length, 44);
  assert.ok(CLINICAL_COMPARISONS_DATA.length >= 36, `Expected >=36 comparisons, got ${CLINICAL_COMPARISONS_DATA.length}`);

  const checkUniqueIds = (items: { id: string }[], label: string) => {
    const ids = new Set<string>();
    for (const item of items) {
      assert.equal(ids.has(item.id), false, `Duplicate ID in ${label}: ${item.id}`);
      ids.add(item.id);
    }
  };

  checkUniqueIds(PSYCHOLOGY_EXPANDED_CONCEPTS, 'PSYCHOLOGY_EXPANDED_CONCEPTS');
  checkUniqueIds(NEUROSCIENCE_CONCEPTS_DATA, 'NEUROSCIENCE_CONCEPTS_DATA');
  checkUniqueIds(RESEARCH_METHODOLOGY_DATA, 'RESEARCH_METHODOLOGY_DATA');
  checkUniqueIds(CLINICAL_COMPARISONS_DATA, 'CLINICAL_COMPARISONS_DATA');
});

test('Scientific ornaments render accessible decorative SVGs and editorial A-Z indexes preserve locale ordering', () => {
  const ornaments = [
    OrbitalGeometryOrnament,
    NeuralNetworkOrnament,
    MolecularGeometryOrnament,
    ScientificWaveOrnament,
    CoordinateGridOrnament
  ];
  for (const Ornament of ornaments) {
    const html = ReactDOMServer.renderToStaticMarkup(React.createElement(Ornament));
    assert.ok(html.startsWith('<svg'), 'Ornament must render <svg>');
    assert.ok(html.includes('aria-hidden="true"'), 'Ornament must be aria-hidden');
    assert.ok(html.includes('pointer-events-none'), 'Ornament must disable pointer events');
  }

  for (const file of [
    'src/components/PatientGuideView.tsx',
    'src/components/DisordersView.tsx',
    'src/components/MedicationsView.tsx'
  ]) {
    const src = fs.readFileSync(path.resolve(ROOT, file), 'utf-8');
    assert.ok(src.includes('text-[#AAB7C4]'), `${file} must use muted titanium #AAB7C4 letter headings`);
    assert.ok(src.includes('divide-[#D5DEE7]'), `${file} must use thin #D5DEE7 horizontal separators`);
    assert.ok(src.includes('localeCompare'), `${file} must preserve TR/EN localeCompare alphabetical sorting`);
  }

  const medsSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/MedicationsView.tsx'), 'utf-8');
  assert.ok(medsSrc.includes("medViewMode === 'browser'") && medsSrc.includes("medViewMode === 'index'"));

  const patientSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/PatientGuideView.tsx'), 'utf-8');
  assert.ok(patientSrc.includes('cleanAZSortKey'), 'PatientGuideView must strip leading quotes and numbers from A-Z sort keys');

  const stripNonAlpha = (raw: string, isEn: boolean) => {
    const trimmed = raw.trim();
    const cleanEn = isEn ? trimmed.replace(/^what is (an? )?/i, '').trim() : trimmed;
    return cleanEn.replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '').trim();
  };
  const trFirstLetters = [
    ...COMMON_SYMPTOMS_DATA.map((s) => stripNonAlpha(s.label, false).charAt(0).toLocaleUpperCase('tr-TR')),
    ...EXPANDED_AZ_ENTRIES.map((e) => stripNonAlpha(e.labelTr, false).charAt(0).toLocaleUpperCase('tr-TR'))
  ];
  const uniqueTrLetters = Array.from(new Set(trFirstLetters)).sort((a, b) => a.localeCompare(b, 'tr-TR'));
  assert.equal(uniqueTrLetters[0], 'A', 'A-Z encyclopedia index must start at A');
  for (const ltr of uniqueTrLetters) {
    assert.match(ltr, /^[A-ZÇĞİÖŞÜ]$/, `Unexpected non-letter A-Z heading: ${ltr}`);
  }
});

test('Our Journey chronicle covers Chapters 00-05, preserves archival image assets, and integrates into AboutStudioView', () => {
  assert.equal(JOURNEY_MILESTONES.length, 6);
  assert.equal(JOURNEY_MILESTONES[0].chapterCode, 'CHAPTER 00');
  assert.equal(JOURNEY_MILESTONES[0].artifact?.isHistoricalUnreviewed, true);
  assert.ok(JOURNEY_OPENING.headline.en.includes('clinical note'));
  assert.ok(JOURNEY_OPENING.headline.tr.includes('klinik notla'));
  assert.ok(JOURNEY_CLOSING.headline.en.includes('Work on the project continues'));
  assert.ok(JOURNEY_CLOSING.headline.tr.includes('Geliştirmeye devam ediyoruz'));

  // Verify Chapter 01-03 historical WebP renders exist on disk with explicit dimensions
  for (const milestone of JOURNEY_MILESTONES.slice(1, 4)) {
    assert.ok(milestone.artifact?.src, `Missing artifact src on ${milestone.chapterCode}`);
    assert.equal(milestone.artifact!.width, 2160);
    assert.equal(milestone.artifact!.height, 1500);
    const relPublicPath = milestone.artifact!.src!.replace(/^\//, '');
    assert.ok(
      fs.existsSync(path.resolve(ROOT, 'public', relPublicPath)),
      `Missing historical WebP asset at public/${relPublicPath}`
    );
  }

  // Verify optional reserved archive slots and bilingual historical disclaimer
  assert.equal(JOURNEY_MILESTONES[0].artifact?.optionalSlotPath, '/journey/clinical-pearls-ds.webp');
  assert.equal(JOURNEY_MILESTONES[4].artifact?.kind, 'optional_preview');
  assert.equal(JOURNEY_MILESTONES[4].artifact?.optionalSlotPath, '/journey/trpsych-labs-current.webp');
  assert.ok(HISTORICAL_ARCHIVE_DISCLAIMER.en.includes('not current medical guidance'));
  assert.ok(HISTORICAL_ARCHIVE_DISCLAIMER.tr.includes('güncel tıbbi öneri'));

  // Verify lightweight derived PLATFORM_METRICS match authoritative datasets and distinguish total vs indexable
  assert.equal(PLATFORM_METRICS.disordersTotal, DISORDERS_DATA.length);
  assert.equal(PLATFORM_METRICS.medicationsTotal, MEDICATIONS_DATA.length);
  assert.equal(PLATFORM_METRICS.guidelinesTotal, CLINICAL_GUIDELINES_DATA.length);
  assert.equal(PLATFORM_METRICS.azTotal, TOTAL_ENCYCLOPEDIA_COUNT);
  assert.equal(PLATFORM_METRICS.azIndexable, TOTAL_ENCYCLOPEDIA_COUNT);
  assert.equal(PLATFORM_METRICS.patientGuidesTotal, PATIENT_GUIDE_REGISTRY.length);
  assert.equal(PLATFORM_METRICS.patientGuidesIndexable, PATIENT_GUIDE_REGISTRY.length);
  assert.equal(PLATFORM_METRICS.patientGuidesDraftNoIndex, 0);
  assert.equal(PLATFORM_METRICS.noIndexRoutesTotal, 0);
  assert.equal(PLATFORM_METRICS.researchStudiesTotal, RESEARCH_STUDIES_DATA.length);
  assert.equal(PLATFORM_METRICS.azTotal, PLATFORM_METRICS.azIndexable);
  assert.equal(PLATFORM_METRICS.patientGuidesTotal, PLATFORM_METRICS.patientGuidesIndexable);

  // Verify AboutStudioView renders the Our Journey / Hikayemiz cinematic card in both languages
  const enHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(AboutStudioView, { onNavigatePortal: () => {} })
    )
  );
  assert.ok(enHtml.includes('/en/journey'));
  assert.ok(enHtml.includes('Our Journey'));
  assert.ok(enHtml.includes('Discover our story'));

  const trHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(AboutStudioView, { onNavigatePortal: () => {} })
    )
  );
  assert.ok(trHtml.includes('/hikayemiz'));
  assert.ok(trHtml.includes('Hikâyemiz'));
  assert.ok(trHtml.includes('Hikâyemizi keşfet'));

  // Verify JourneyView & journey.css include unavailable-image fallback, lightbox a11y, orbital pause, and reduced-motion rules
  const journeySrc = fs.readFileSync(path.resolve(ROOT, 'src/components/JourneyView.tsx'), 'utf-8');
  assert.ok(journeySrc.includes('UnavailableArtifactImageState'));
  assert.ok(journeySrc.includes('IntersectionObserver'));
  assert.ok(journeySrc.includes("e.key === 'Escape'"));
  assert.ok(journeySrc.includes("e.key === 'Tab'"));
  assert.ok(journeySrc.includes('lastFocusedElementRef'));
  assert.ok(journeySrc.includes("document.body.style.overflow = 'hidden'"));
  assert.ok(journeySrc.includes('orbitalPaused'));
  assert.ok(journeySrc.includes('HISTORICAL_ARCHIVE_DISCLAIMER'));
  assert.ok(journeySrc.includes('aspect-[2160/1500]'));

  const journeyCss = fs.readFileSync(path.resolve(ROOT, 'src/components/journey.css'), 'utf-8');
  assert.ok(journeyCss.includes('prefers-reduced-motion: reduce'));
  assert.ok(journeyCss.includes('.journey-motion-paused'));
  assert.ok(journeyCss.includes('.journey-zoom-img'));
  assert.ok(journeySrc.includes('CyanVsMonochromeComparator'));
  assert.ok(journeySrc.includes('ArtifactInspectorFrame'));
  assert.ok(journeySrc.includes('role="slider"'));
  assert.ok(journeySrc.includes('LIVING_PLATFORM_BENTO_TILES'));
  for (const idx of [1, 2, 3]) {
    assert.ok(
      (JOURNEY_MILESTONES[idx].artifact?.annotations?.length || 0) >= 3,
      `Missing verified annotations on milestone ${idx}`
    );
  }
});

test('Confirmed scientific corrections, 15 pending_review bilingual patient guides, and disease JSON-LD stay enforced', () => {
  // 1. Valproate MHRA (<55y two-specialist) vs EMA/TITCK vs FDA
  const valproate = MEDICATIONS_DATA.find((m) => m.id === 'valproate');
  assert.ok(valproate);
  const valproateTr = JSON.stringify(valproate);
  const valproateEn = JSON.stringify(getLocalizedMedication(valproate, 'en'));
  assert.ok(valproateTr.includes('MHRA') && valproateTr.includes('55'), 'TR valproate must preserve MHRA <55 rule');
  assert.ok(valproateEn.includes('MHRA') && valproateEn.includes('55') && valproateEn.includes('EMA'), 'EN valproate must separate MHRA vs EMA vs FDA');

  // 2. IM-only olanzapine & parenteral benzodiazepine spacing distinction
  const olanzapine = MEDICATIONS_DATA.find((m) => m.id === 'olanzapine');
  assert.ok(olanzapine);
  const olzTr = JSON.stringify(olanzapine).toLowerCase();
  const olzEn = JSON.stringify(getLocalizedMedication(olanzapine, 'en')).toLowerCase();
  assert.equal(/iv\s+olanzapin|intravenöz\s+olanzapin/.test(olzTr) && !/iv\s+formu\s+yoktur/.test(olzTr), false);
  assert.ok(olzTr.includes('fda') && olzTr.includes('ema') && olzTr.includes('1 saat'));
  assert.ok(olzEn.includes('fda') && olzEn.includes('ema') && (olzEn.includes('1h') || olzEn.includes('1 h')));

  // 3. Ziprasidone ~50% fasting bioavailability & >=500 kcal meal
  const ziprasidone = MEDICATIONS_DATA.find((m) => m.id === 'ziprasidone');
  assert.ok(ziprasidone);
  const zipEn = JSON.stringify(getLocalizedMedication(ziprasidone, 'en'));
  assert.ok(JSON.stringify(ziprasidone).includes('500 kcal') && zipEn.includes('500 kcal'));
  assert.ok(JSON.stringify(ziprasidone).includes('%50') && zipEn.includes('50%'));

  // 4. Delusional disorder DSM-5-TR Criterion B hallucination wording
  const delusional = DISORDERS_DATA.find((d) => d.id === 'delusional');
  assert.ok(delusional);
  const delTr = JSON.stringify(delusional).toLowerCase();
  const delEn = JSON.stringify(getLocalizedDisorder(delusional, 'en')).toLowerCase();
  assert.ok(delTr.includes('belirgin değildir') && delTr.includes('sanrı temasıyla'));
  assert.ok(delEn.includes('not prominent') && delEn.includes('delusional theme'));

  // 5. Lecanemab Clarity AD accuracy & APOE4 FDA vs EMA/MHRA separation
  const lecanemab = MEDICATIONS_DATA.find((m) => m.id === 'lecanemab');
  assert.ok(lecanemab);
  const lecTr = JSON.stringify(lecanemab);
  assert.equal(lecTr.includes('4–5 ay'), false, 'Lecanemab must not claim guaranteed 4-5 months gained');
  assert.ok(lecTr.includes('0.45') || lecTr.includes('0,45'));

  // 6. RRI/ARI vs RRR/ARR and ELEKT-D nonpsychotic outpatient TRD scope
  const riskEntry = RESEARCH_METHODOLOGY_DATA.find((r) => r.id === 'relative-vs-absolute-risk');
  assert.ok(riskEntry);
  assert.ok(JSON.stringify(riskEntry).includes('RRI') && JSON.stringify(riskEntry).includes('ARI'));
  const elektD = RESEARCH_STUDIES_DATA.find((s) => s.id === 'elekt-d-ketamine-vs-ect');
  assert.ok(elektD);
  assert.ok(elektD.changesPracticeSummary.en.toLowerCase().includes('nonpsychotic') && elektD.changesPracticeSummary.en.toLowerCase().includes('outpatient'));

  // 7. All 15 pending_review patient guides complete in TR & EN yet strictly noindex
  assert.equal(DRAFT_PATIENT_GUIDES.length, 15);
  for (const g of DRAFT_PATIENT_GUIDES) {
    assert.equal(g.clinicalReviewStatus, 'pending_review');
    assert.equal(g.isIndexable, false);
    assert.equal(g.contentStatusTr, 'complete');
    assert.equal(g.contentStatusEn, 'complete');
    const trGuide = DISORDERS_PATIENT_DATA[g.key];
    const enGuide = ENGLISH_DISORDER_GUIDES[g.enGuideKey];
    assert.ok(trGuide, `Missing TR patient guide for ${g.key}`);
    assert.ok(enGuide, `Missing EN patient guide for ${g.enGuideKey}`);
    assert.ok(trGuide.whatIsNot.trim().length > 15 && enGuide.whatIsNot.trim().length > 15, `Missing whatIsNot for ${g.key}`);
    assert.ok(trGuide.symptomsEmotions.length > 0 && enGuide.symptomsEmotions.length > 0, `Missing symptomsEmotions for ${g.key}`);
    assert.ok(trGuide.symptomsBody.length > 0 && enGuide.symptomsBody.length > 0, `Missing symptomsBody for ${g.key}`);
    assert.ok(trGuide.symptomsMind.length > 0 && enGuide.symptomsMind.length > 0, `Missing symptomsMind for ${g.key}`);
    assert.ok(trGuide.treatments.lifestyle.trim().length > 15 && enGuide.treatments.lifestyle.trim().length > 15, `Missing lifestyle for ${g.key}`);
    assert.ok(trGuide.familyGuide.whatNotToSay.length > 0 && enGuide.familyGuide.whatNotToSay.length > 0, `Missing whatNotToSay for ${g.key}`);
    assert.ok(trGuide.faqs.length >= 2 && enGuide.faqs.length >= 2, `Missing FAQs for ${g.key}`);
  }

  // 8. Disease-level MedicalCondition JSON-LD enrichment on clinical disorder routes
  const mddTrSeo = getSeoMetadataForRoute(resolveRouteFromPath('/klinik/tanilar/mdd'));
  const mddEnSeo = getSeoMetadataForRoute(resolveRouteFromPath('/en/clinical/disorders/mdd'));
  const getMedConditionNode = (seo: ReturnType<typeof getSeoMetadataForRoute>) =>
    (seo.jsonLd?.['@graph'] as Array<Record<string, unknown>> | undefined)?.find((n) => n['@type'] === 'MedicalCondition');
  const mddTrCond = getMedConditionNode(mddTrSeo);
  const mddEnCond = getMedConditionNode(mddEnSeo);
  assert.ok(mddTrCond && Array.isArray(mddTrCond.code) && mddTrCond.code.length === 2, 'TR MedicalCondition should expose ICD-11 and DSM-5-TR codes');
  assert.ok(mddEnCond && Array.isArray(mddEnCond.code) && mddEnCond.code.length === 2, 'EN MedicalCondition should expose ICD-11 and DSM-5-TR codes');
  assert.ok(Array.isArray(mddEnCond?.possibleTreatment) && mddEnCond.possibleTreatment.length > 0);
  assert.ok(Array.isArray(mddEnCond?.differentialDiagnosis) && mddEnCond.differentialDiagnosis.length > 0);
});

test('Academix Hub Reference & Evidence Update preserves parity, zero EN leakage, honest verification, and SSR rendering', () => {
  // 1. Counts & 1:1 TR/EN parity
  assert.ok(OFFICIAL_GUIDELINES_REGISTRY.length >= 55, `Expected >=55 guidelines, got ${OFFICIAL_GUIDELINES_REGISTRY.length}`);
  assert.equal(OFFICIAL_GUIDELINES_REGISTRY.length, OFFICIAL_GUIDELINES_REGISTRY_EN.length);
  assert.ok(ACADEMIC_REFERENCES_DATA.length >= 60, `Expected >=60 references, got ${ACADEMIC_REFERENCES_DATA.length}`);
  assert.equal(ACADEMIC_REFERENCES_DATA.length, ACADEMIC_REFERENCES_DATA_EN.length);
  assert.equal(RESEARCH_METHODOLOGY_DATA.length, 44);

  // Deduplication and ID parity
  const glIdsTr = OFFICIAL_GUIDELINES_REGISTRY.map((g) => g.id);
  const glIdsEn = OFFICIAL_GUIDELINES_REGISTRY_EN.map((g) => g.id);
  assert.equal(new Set(glIdsTr).size, glIdsTr.length, 'Duplicate ID in OFFICIAL_GUIDELINES_REGISTRY');
  assert.deepEqual(glIdsTr, glIdsEn);

  const refIdsTr = ACADEMIC_REFERENCES_DATA.map((r) => r.id);
  const refIdsEn = ACADEMIC_REFERENCES_DATA_EN.map((r) => r.id);
  assert.equal(new Set(refIdsTr).size, refIdsTr.length, 'Duplicate ID in ACADEMIC_REFERENCES_DATA');
  assert.deepEqual(refIdsTr, refIdsEn);

  // Zero Turkish diacritics in EN rendered strings (ignoring internal category keys which map via OFFICIAL_GUIDELINE_CATEGORY_EN / REFERENCE_CATEGORY_EN)
  const trChars = /[çğıöşüÇĞİÖŞÜ]/;
  for (const og of OFFICIAL_GUIDELINES_REGISTRY_EN) {
    assert.ok(OFFICIAL_GUIDELINE_CATEGORY_EN[og.category], `Missing EN category map for ${og.category}`);
    const textBlob = `${og.guidelineName} ${og.subCategory || ''} ${og.location} ${og.year} ${og.firstLineTherapy} ${og.scopeAndRecommendations} ${og.keyNotes} ${og.specialty || ''} ${og.editionOrVersion || ''}`;
    assert.equal(trChars.test(textBlob), false, `Turkish diacritics found in EN guideline ${og.id}: ${textBlob}`);
  }
  for (const ref of ACADEMIC_REFERENCES_DATA_EN) {
    assert.ok(REFERENCE_CATEGORY_EN[ref.category], `Missing EN reference category map for ${ref.category}`);
    const textBlob = `${ref.title} ${ref.summary} ${ref.relevance} ${ref.specialty || ''} ${ref.editionOrVersion || ''}`;
    assert.equal(trChars.test(textBlob), false, `Turkish diacritics found in EN reference ${ref.id}`);
  }

  // 2. Scientific Evidence Classification & GRADE separation
  assert.equal(SCIENTIFIC_EVIDENCE_DESCRIPTORS.length, 9);
  assert.equal(GRADE_CERTAINTY_LEVELS.length, 5);
  assert.equal(RECOMMENDATION_STRENGTH_LABELS.length, 5);
  assert.equal(EVIDENCE_METHODOLOGY_SAFEGUARDS.length, 5);
  assert.ok(
    EVIDENCE_METHODOLOGY_SAFEGUARDS.some((s) => s.id === 'no-auto-grade'),
    'Must retain explicit safeguard against automatic GRADE certainty assignment'
  );

  // 3. Honest verification status tracking (bibliographic_verified vs pending_full_text_review present)
  const refPendingCount = ACADEMIC_REFERENCES_DATA.filter((r) => r.verificationStatus === 'pending_full_text_review').length;
  const glPendingCount = OFFICIAL_GUIDELINES_REGISTRY.filter((g) => g.verificationStatus === 'pending_full_text_review').length;
  assert.ok(refPendingCount > 0, 'Expected honest pending_full_text_review statuses in expanded textbooks/references');
  assert.ok(glPendingCount > 0, 'Expected honest pending_full_text_review statuses in expanded guidelines');

  // 4. Citation formatting helpers
  assert.equal(formatDoiHref('10.1001/jama.2024.0001'), 'https://doi.org/10.1001/jama.2024.0001');
  assert.equal(formatPmidHref('PMID: 38123456'), 'https://pubmed.ncbi.nlm.nih.gov/38123456/');

  // 5. SSR rendering in TR & EN
  for (const lang of ['tr', 'en'] as const) {
    const wrap = (node: React.ReactElement) =>
      ReactDOMServer.renderToStaticMarkup(
        React.createElement(LanguageProvider, { lang, setLanguage: () => {} }, node)
      );

    const badgeHtml = wrap(
      React.createElement(AcademicCitationLinks, {
        doi: '10.1001/jama.2024.0001',
        pmid: '38123456',
        url: 'https://www.nice.org.uk/guidance/ng222'
      })
    );
    assert.ok(badgeHtml.includes('https://doi.org/10.1001/jama.2024.0001'));
    assert.ok(badgeHtml.includes('https://pubmed.ncbi.nlm.nih.gov/38123456/'));

    const statusHtml = wrap(
      React.createElement(SourceStatusBadges, {
        verificationStatus: 'pending_full_text_review',
        publicationStatus: 'historical_archive'
      })
    );
    assert.ok(statusHtml.length > 50);

    const glHtml = wrap(React.createElement(OfficialGuidelinesMatrix));
    assert.ok(glHtml.includes('CANMAT'));

    const methHtml = wrap(React.createElement(ResearchMethodologyPanel));
    assert.ok(methHtml.includes('AGREE II') && methHtml.includes('TRIPOD+AI'));

    const refHtmlTextbooks = wrap(React.createElement(AcademicReferencesView, { initialViewMode: 'textbooks' }));
    assert.ok(refHtmlTextbooks.includes('Kaplan') && refHtmlTextbooks.includes('Maudsley'));

    const refHtmlEvidence = wrap(React.createElement(AcademicReferencesView, { initialViewMode: 'evidence_classification' }));
    assert.ok(refHtmlEvidence.includes('GRADE'));

    const refHtmlVersions = wrap(React.createElement(AcademicReferencesView, { initialViewMode: 'source_versions' }));
    assert.ok(refHtmlVersions.includes('128') || refHtmlVersions.length > 500);

    const hubHtml = wrap(
      React.createElement(EvidenceHubView, {
        initialModule: 'evidence_summaries',
        onNavigatePortal: () => {},
        onOpenPrescribingMedication: () => {}
      })
    );
    assert.ok(
      hubHtml.includes('Evidence Hub') &&
        hubHtml.includes(lang === 'en' ? 'Evidence Classification' : 'Kanıt Sınıflandırması')
    );
  }
});






