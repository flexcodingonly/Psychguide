import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { calculateQtcMetrics } from '../src/utils/qtcCalculator';
import { calculateCockcroftGaultCrCl } from '../src/utils/crclCalculator';
import {
  buildOrganVerificationMeta,
  getMedicationOrganStatus,
  getOrganPrescribingProfile,
  isSpecificOrganCitation
} from '../src/data/prescribingEvidenceAdapter';
import {
  buildEvidenceLensItems,
  classifyStudyPublicationType
} from '../src/utils/evidenceLensAdapter';
import { extractVerifiedAcademicLinks } from '../src/utils/verifiedAcademicLinks';
import {
  buildConstellationEdgeKey,
  getConstellationEgoNetwork,
  getConstellationSnapshot,
  resolveConstellationNodeId
} from '../src/data/evidenceConstellationData';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { ClinicalCalculators } from '../src/components/ClinicalCalculators';
import { EvidenceConstellationView } from '../src/components/EvidenceConstellationView';

test('01_clinical_safety [qtc]: 499/500/501 boundaries, delta 59/60/61 independence, and invalid baseline handling', () => {
  const q499 = calculateQtcMetrics(499, 60, 'male');
  assert.equal(q499.valid, true);
  assert.equal(q499.fridericia, 499);
  assert.equal(q499.severity, 'prolonged');

  const q500 = calculateQtcMetrics(500, 60, 'male');
  assert.equal(q500.fridericia, 500);
  assert.equal(q500.severity, 'danger');

  const q501 = calculateQtcMetrics(501, 60, 'female');
  assert.equal(q501.fridericia, 501);
  assert.equal(q501.severity, 'danger');

  // Independent delta QTc thresholds (59 / 60 / 61) with verified Fridericia baseline
  const d59 = calculateQtcMetrics(450, 60, 'male', 391, {}, { baselineMethod: 'fridericia' });
  assert.equal(d59.deltaQtc, 59);
  assert.equal(d59.isDeltaDanger, false);
  assert.equal(d59.severity, 'borderline');

  const d60 = calculateQtcMetrics(450, 60, 'male', 390, {}, { baselineMethod: 'fridericia' });
  assert.equal(d60.deltaQtc, 60);
  assert.equal(d60.isDeltaDanger, true);
  assert.equal(d60.severity, 'borderline');

  const d61 = calculateQtcMetrics(450, 60, 'male', 389, {}, { baselineMethod: 'fridericia' });
  assert.equal(d61.deltaQtc, 61);
  assert.equal(d61.isDeltaDanger, true);

  // Missing or invalid baseline (e.g. 0, null, NaN) never triggers delta against 0
  for (const badBaseline of [null, 0, Number.NaN, 150, 800]) {
    const res = calculateQtcMetrics(500, 60, 'male', badBaseline);
    assert.equal(res.deltaQtc, null);
    assert.equal(res.isDeltaDanger, false);
  }

  for (const lang of ['tr', 'en'] as const) {
    const html = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(ClinicalCalculators, { onNavigate: () => {} })
      )
    );
    assert.ok(html.includes('≥500 ms'));
    assert.ok(html.includes('QRS'));
  }
});

test('01_clinical_safety [crcl]: unrounded boundary classification (29.9/30/30.1, 59.9/60/60.1, 89.9/90/90.1) and non-contradictory display', () => {
  const cases: Array<{
    age: string;
    weight: string;
    scr: string;
    sex: 'male' | 'female';
    expectedCategory: 'severe' | 'moderate' | 'mild' | 'normal';
    mustStayBelow?: number;
    mustBeAtLeast?: number;
  }> = [
    // ((140-80.2)*60)/(72*1.6711) ~ 29.83; exact: (140-60)*29.9 / 80? Wait: ((140-68)*29.9)/(72*1) = 29.9 exactly!
    { age: '68', weight: '29.9', scr: '1', sex: 'male', expectedCategory: 'severe', mustStayBelow: 30 },
    { age: '68', weight: '30', scr: '1', sex: 'male', expectedCategory: 'moderate', mustBeAtLeast: 30 },
    { age: '68', weight: '30.1', scr: '1', sex: 'male', expectedCategory: 'moderate', mustBeAtLeast: 30 },
    { age: '68', weight: '59.9', scr: '1', sex: 'male', expectedCategory: 'moderate', mustStayBelow: 60 },
    { age: '68', weight: '60', scr: '1', sex: 'male', expectedCategory: 'mild', mustBeAtLeast: 60 },
    { age: '68', weight: '60.1', scr: '1', sex: 'male', expectedCategory: 'mild', mustBeAtLeast: 60 },
    { age: '68', weight: '89.9', scr: '1', sex: 'male', expectedCategory: 'mild', mustStayBelow: 90 },
    { age: '68', weight: '90', scr: '1', sex: 'male', expectedCategory: 'normal', mustBeAtLeast: 90 },
    { age: '68', weight: '90.1', scr: '1', sex: 'male', expectedCategory: 'normal', mustBeAtLeast: 90 }
  ];

  for (const c of cases) {
    const res = calculateCockcroftGaultCrCl({
      ageRaw: c.age,
      weightRaw: c.weight,
      creatinineRaw: c.scr,
      sex: c.sex,
      isEn: true
    });
    assert.equal(res.valid, true);
    assert.equal(res.category, c.expectedCategory, `Weight ${c.weight} failed category`);
    if (c.mustStayBelow !== undefined) {
      assert.ok((res.crclMlMin as number) < c.mustStayBelow, `Display ${res.crclMlMin} must stay < ${c.mustStayBelow}`);
    }
    if (c.mustBeAtLeast !== undefined) {
      assert.ok((res.crclMlMin as number) >= c.mustBeAtLeast, `Display ${res.crclMlMin} must be >= ${c.mustBeAtLeast}`);
    }
  }
});

test('01_clinical_safety [organ-verification]: separates availability, specific bibliography, primary review, and clinician signoff', () => {
  const lithiumRenal = getOrganPrescribingProfile('lithium', 'renal');
  assert.equal(lithiumRenal.hasOrganData, true);
  assert.equal(lithiumRenal.hasVerifiedData, true);
  assert.equal(lithiumRenal.verificationMeta.dataAvailable, true);
  assert.equal(lithiumRenal.verificationMeta.bibliographicMatched, true);
  assert.equal(lithiumRenal.verificationMeta.primarySourceReviewed, false);
  assert.equal(lithiumRenal.verificationMeta.clinicianSignoff, false);
  assert.equal(getMedicationOrganStatus('lithium', 'renal'), 'source_listed');

  // Generic regulator/guideline title alone cannot confirm a drug-specific assertion
  assert.equal(isSpecificOrganCitation('FDA'), false);
  assert.equal(isSpecificOrganCitation('Maudsley Prescribing Guidelines'), false);
  assert.equal(isSpecificOrganCitation('FDA DailyMed: Lithium Carbonate'), true);

  const genericOnlyMeta = buildOrganVerificationMeta(true, ['FDA', 'Maudsley Prescribing Guidelines']);
  assert.equal(genericOnlyMeta.dataAvailable, true);
  assert.equal(genericOnlyMeta.bibliographicMatched, false);
  assert.equal(genericOnlyMeta.genericReferenceOnly, true);
  assert.equal(genericOnlyMeta.primarySourceReviewed, false);
  assert.equal(genericOnlyMeta.clinicianSignoff, false);

  // Missing organ data stays explicitly unavailable
  const missingProf = getOrganPrescribingProfile('nonexistent-drug-xyz', 'cardiac');
  assert.equal(missingProf.hasOrganData, false);
  assert.equal(missingProf.hasVerifiedData, false);
  assert.equal(missingProf.verificationMeta.dataAvailable, false);
  assert.equal(getMedicationOrganStatus('nonexistent-drug-xyz', 'cardiac'), 'info_unavailable');
});

test('01_clinical_safety [publication-type]: ambiguous studies remain unclassified and identifiers/URLs never grant bibliographic_verified', () => {
  assert.equal(classifyStudyPublicationType(''), 'unclassified_reference');
  assert.equal(classifyStudyPublicationType('Internal working memo'), 'unclassified_reference');
  assert.equal(classifyStudyPublicationType('Phase 3 Randomized Controlled Trial'), 'rct');
  assert.equal(classifyStudyPublicationType('Systematic Review and Meta-Analysis'), 'systematic_review_meta');
  assert.equal(classifyStudyPublicationType('Regulatory Decision & Methodological Appraisal'), 'regulatory_source');

  const mixed = buildEvidenceLensItems({
    studyIds: ['emergent-2-karxt', 'fda-crl-lykos-mdma-2024', 'autoimmune-nmdar-psychiatry-boundaries'],
    regulatoryUpdates: [
      {
        id: 'reg-test',
        authority: 'FDA',
        authorities: ['FDA'],
        affectedMedication: { tr: 'Klozapin', en: 'Clozapine' },
        medicationId: 'clozapine',
        decisionDate: { tr: '2025', en: '2025' },
        clinicalRelevance: { tr: 'Test', en: 'Test' },
        source: { label: 'FDA Notice', url: 'https://www.fda.gov/drugs/example' }
      }
    ],
    isEn: true
  });

  const studyRct = mixed.find((i) => i.id === 'study-emergent-2-karxt');
  const studyReg = mixed.find((i) => i.id === 'study-fda-crl-lykos-mdma-2024');
  const studyConsensus = mixed.find((i) => i.id === 'study-autoimmune-nmdar-psychiatry-boundaries');
  const regUpdate = mixed.find((i) => i.id === 'reg-reg-test');

  assert.equal(studyRct?.publicationType, 'rct');
  assert.notEqual(studyRct?.verificationStatus, 'bibliographic_verified');
  assert.equal(studyReg?.publicationType, 'regulatory_source');
  assert.equal(studyConsensus?.publicationType, 'textbook_consensus');
  assert.equal(regUpdate?.verificationStatus, 'bibliographic_match_only');
});

test('01_clinical_safety [citation-match]: requires publication-specific EXTRIP, DSM edition, Stahl, and Maudsley identifiers', () => {
  // Generic EXTRIP must NOT map to extrip_lithium; falls back to EXTRIP portal
  const genericExtrip = extractVerifiedAcademicLinks(['EXTRIP Valproate Workgroup Consensus (2020)'], true);
  assert.equal(genericExtrip.some((l) => l.refId === 'extrip_lithium'), false);
  assert.equal(genericExtrip[0]?.sourceKind, 'portal');
  assert.ok(genericExtrip[0]?.url.includes('extrip-workgroup.org'));

  // Specific EXTRIP Lithium citation resolves to extrip_lithium
  const lithiumExtrip = extractVerifiedAcademicLinks(['EXTRIP Workgroup Hemodialysis Guidelines for Lithium (2015)'], true);
  assert.equal(lithiumExtrip.some((l) => l.refId === 'extrip_lithium'), true);

  // Plain DSM-5 (2013) must NOT map to DSM-5-TR (2022)
  const dsm5Plain = extractVerifiedAcademicLinks(['DSM-5 (American Psychiatric Association, 2013)'], true);
  assert.equal(dsm5Plain.some((l) => l.refId === 'dsm5tr'), false);

  const dsm5Tr = extractVerifiedAcademicLinks(['DSM-5-TR (2022)'], true);
  assert.equal(dsm5Tr.some((l) => l.refId === 'dsm5tr'), true);

  // Ambiguous or mismatched Maudsley / Stahl editions remain unclassified
  assert.deepEqual(extractVerifiedAcademicLinks(['Maudsley Prescribing Guidelines (13th Ed.)'], true), []);
  assert.deepEqual(extractVerifiedAcademicLinks(['Stahl Essential Psychopharmacology (4th Ed.)'], true), []);
  assert.deepEqual(extractVerifiedAcademicLinks(['Maudsley'], true), []);
  assert.deepEqual(extractVerifiedAcademicLinks(['Stahl'], true), []);

  const maudsley14 = extractVerifiedAcademicLinks(['The Maudsley Prescribing Guidelines in Psychiatry (14th Edition)'], true);
  assert.equal(maudsley14[0]?.refId, 'maudsley');

  const stahl5 = extractVerifiedAcademicLinks(["Stahl's Essential Psychopharmacology (5th Edition)"], true);
  assert.equal(stahl5[0]?.refId, 'stahl');
});

test('01_clinical_safety [graph-edge]: preserves distinct relation types & meaningful direction, and flags unknown explicit refs as notFound', () => {
  const k1 = buildConstellationEdgeKey('disorder:mdd', 'medication:lithium', 'treatment_relationship');
  const k2 = buildConstellationEdgeKey('disorder:mdd', 'medication:lithium', 'drug_safety');
  assert.notEqual(k1, k2);

  // Directed relations preserve source -> target distinction
  const dirA = buildConstellationEdgeKey('guideline:dep-nice-2022', 'disorder:mdd', 'guideline_basis');
  const dirB = buildConstellationEdgeKey('disorder:mdd', 'guideline:dep-nice-2022', 'guideline_basis');
  assert.notEqual(dirA, dirB);

  // Snapshot preserves multi-relation edges on disorder:mdd
  const snapshot = getConstellationSnapshot();
  const mddAdj = snapshot.adjacency.get('disorder:mdd') || [];
  const distinctNodeCount = new Set(mddAdj.map((item) => item.node.id)).size;
  assert.ok(mddAdj.length > distinctNodeCount, 'Expected multiple distinct relation types on some pairs');

  // Unknown explicit reference resolves to null and yields notFound state (not silent MDD)
  assert.equal(resolveConstellationNodeId('nonexistent-record-999'), null);
  const unknownEgo = getConstellationEgoNetwork('nonexistent-record-999');
  assert.equal(unknownEgo.notFound, true);
  assert.equal(unknownEgo.resolvedNodeId, null);
  assert.equal(unknownEgo.visibleNeighbors.length, 0);

  // EvidenceConstellationView displays explicit not-found notice in TR and EN for unknown explicit ref
  for (const lang of ['tr', 'en'] as const) {
    const html = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(EvidenceConstellationView, {
          initialNodeId: 'nonexistent-record-999',
          onNavigatePortal: () => {}
        })
      )
    );
    assert.ok(html.includes('nonexistent-record-999'));
    assert.ok(html.includes(lang === 'en' ? 'not found' : 'bulunamadı'));
  }
});
