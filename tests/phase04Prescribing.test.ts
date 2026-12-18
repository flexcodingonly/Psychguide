import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { PrescribingAssistantView } from '../src/components/PrescribingAssistantView';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { candidateEvidence } from '../src/data/organCandidates01b';
import {
  CANDIDATE_VALIDATION_TABLE_04,
  getCandidateOrganProfile,
  getCandidateValidationSummary04,
  getMedicationOrganStatus,
  getOrganCoverageCounts,
  getOrganPrescribingProfile,
  hasCandidateOrganData
} from '../src/data/prescribingEvidenceAdapter';
import { calculateLithiumDoseEstimate } from '../src/utils/lithiumCalculator';
import { calculateCockcroftGaultCrCl } from '../src/utils/crclCalculator';
import { calculateQtcMetrics } from '../src/utils/qtcCalculator';

test('Phase 04: all 54 candidate profiles are audited, non-duplicated, linked to valid US DailyMed labels, and isolated from physician sign-off', () => {
  const summary = getCandidateValidationSummary04();
  assert.equal(summary.totalCandidates, 54);
  assert.equal(summary.uniqueMedications, 24);
  assert.equal(summary.byDisposition.accepted_as_source_supported_candidate, 54);
  assert.equal(summary.byDisposition.duplicate, 0);
  assert.equal(summary.byDisposition.conflicts_with_existing, 0);
  assert.equal(summary.byDisposition.rejected, 0);
  assert.equal(summary.byDisposition.source_unavailable, 0);

  const medIds = new Set(MEDICATIONS_DATA.map((m) => m.id));
  const seenPairs = new Set<string>();

  for (const row of CANDIDATE_VALIDATION_TABLE_04) {
    assert.ok(medIds.has(row.medicationId), `Unknown medicationId in candidate table: ${row.medicationId}`);
    assert.ok(!seenPairs.has(row.profileId), `Duplicate pair: ${row.profileId}`);
    seenPairs.add(row.profileId);

    assert.equal(row.overlapsExistingCuratedOrgan, false);
    assert.equal(row.autoDosing, false);
    assert.equal(row.editorialReviewStatus, 'pending_physician_review');
    assert.equal(row.verificationStatus, 'source_supported_candidate');
    assert.equal(row.jurisdiction, 'US');
    assert.equal(row.publisher, 'DailyMed');
    assert.ok(row.section.trim().length > 0);
    assert.ok(row.formulation.trim().length > 0);

    const parsedUrl = new URL(row.sourceUrl);
    assert.equal(parsedUrl.protocol, 'https:');
    assert.ok(['dailymed.nlm.nih.gov', 'www.dailymed.nlm.nih.gov'].includes(parsedUrl.hostname));

    // Must never be falsely elevated to curated verified or primary_source_verified
    const curatedProf = getOrganPrescribingProfile(row.medicationId, row.organ);
    assert.equal(curatedProf.hasVerifiedData, false);
    const status = getMedicationOrganStatus(row.medicationId, row.organ);
    assert.notEqual(status, 'primary_source_verified');

    // Bilingual structured 5-part consistency
    for (const part of Object.values(row.structuredSummary)) {
      assert.ok(part.tr.trim().length > 0, `Empty TR summary field on ${row.profileId}`);
      assert.ok(part.en.trim().length > 0, `Empty EN summary field on ${row.profileId}`);
    }
    assert.ok(row.trLabelEquivalenceNote.tr.trim().length > 0);
    assert.ok(row.trLabelEquivalenceNote.en.trim().length > 0);
  }

  assert.equal(candidateEvidence.profiles.length, 54);
});

test('Phase 04: coverage counts preserve 159 medications & 109 curated profiles while exposing 163 total structured profiles across 77 medications', () => {
  const counts = getOrganCoverageCounts();
  assert.ok(counts.totalLibrary >= 159);
  assert.equal(counts.anyOrganCount, 61);
  assert.equal(counts.renalCount, 27);
  assert.equal(counts.hepaticCount, 43);
  assert.equal(counts.cardiacCount, 39);
  assert.equal(counts.curatedTotalProfiles, 109);
  assert.equal(counts.candidateProfileCount, 54);
  assert.equal(counts.candidateMedicationCount, 24);
  assert.equal(counts.totalStructuredProfiles, 163);
  assert.equal(counts.combinedAnyOrganCount, 77);
  assert.ok(counts.combinedRenalCount > counts.renalCount);
  assert.ok(counts.combinedHepaticCount > counts.hepaticCount);
  assert.ok(counts.combinedCardiacCount > counts.cardiacCount);
});

test('Phase 04: CrCl vs eGFR unit precision, Child-Pugh thresholds, and formulation distinctions are enforced', () => {
  // No ambiguous "eGFR/CrCl" slash conflation in curated renal profiles
  for (const med of MEDICATIONS_DATA) {
    const renal = getOrganPrescribingProfile(med.id, 'renal');
    if (!renal.hasVerifiedData) continue;
    const blob = JSON.stringify(renal);
    assert.equal(/eGFR\/CrCl|CrCl\/eGFR/i.test(blob), false, `Ambiguous eGFR/CrCl slash in ${med.id}`);
  }

  // Formulation distinctions preserved on paliperidone, risperidone, aripiprazole, esketamine, galantamine
  const paliRenal = getOrganPrescribingProfile('paliperidone', 'renal');
  assert.equal(paliRenal.hasVerifiedData, true);
  assert.ok((paliRenal as { renalDoseConsiderations?: { en: string } }).renalDoseConsiderations?.en.includes('long-acting'));

  const rispRenal = getOrganPrescribingProfile('risperidone', 'renal');
  assert.equal(rispRenal.hasVerifiedData, true);
  assert.ok((rispRenal as { renalDoseConsiderations?: { en: string } }).renalDoseConsiderations?.en.includes('long-acting injectable'));

  const esketHepatic = getCandidateOrganProfile('esketamine', 'hepatic');
  assert.ok(esketHepatic);
  assert.equal(esketHepatic.formulation, 'nasal spray');
  assert.ok(esketHepatic.structuredSummary.monitoringAndPrecautions.en.includes('intravenous racemic ketamine'));

  const gepHepatic = getCandidateOrganProfile('gepirone', 'hepatic');
  assert.ok(gepHepatic);
  assert.equal(gepHepatic.unitPrecision, 'Child_Pugh');
  assert.ok(gepHepatic.structuredSummary.monitoringAndPrecautions.en.includes('Child-Pugh C'));

  // Cockcroft-Gault calculator explicitly distinguishes mL/min from mL/min/1.73 m²
  const crcl = calculateCockcroftGaultCrCl({
    ageRaw: '70',
    weightRaw: '60',
    creatinineRaw: '1.2',
    sex: 'female',
    isEn: true
  });
  assert.equal(crcl.valid, true);
  assert.equal(crcl.unitLabel, 'mL/min');
  assert.ok(crcl.limitationsNote.includes('mL/min/1.73'));

  // Automated lithium dosing stays strictly disabled
  const liEst = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.7',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true,
    isEn: true
  });
  assert.equal(liEst.doseRecommendationDisabled, true);
  assert.equal(liEst.rawPredicted, null);

  // QTc calculator exposes .severity (not .riskTier)
  const qtc = calculateQtcMetrics(480, 60, 'male');
  assert.equal(qtc.severity, 'prolonged');
});

test('Phase 04: PrescribingAssistantView renders validated US DailyMed candidates with 5-part structure, honest review status, and empty/unavailable fallback in TR & EN', () => {
  const noop = () => {};

  for (const lang of ['tr', 'en'] as const) {
    // 1. Candidate-supported organ profile (e.g., zuranolone renal)
    const candHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(PrescribingAssistantView, {
          initialMedicationId: 'zuranolone',
          initialOrgan: 'renal',
          onNavigatePortal: noop,
          onOpenClinicalTool: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.ok(candHtml.includes('DailyMed'));
    assert.ok(candHtml.includes(lang === 'en' ? 'Pending physician review' : 'Hekim incelemesi bekliyor'));
    assert.ok(candHtml.includes(lang === 'en' ? '1. Main clinical consideration' : '1. Ana klinik değerlendirme'));
    assert.ok(candHtml.includes(lang === 'en' ? '4. Source &amp; regulatory jurisdiction' : '4. Kaynak ve düzenleyici yetki alanı'));
    assert.ok(candHtml.includes(lang === 'en' ? '5. Verification / review state' : '5. Doğrulama / inceleme durumu'));

    // 2. Completely unmapped medication across all organs shows unavailable fallback honestly
    const fullyUnmapped = MEDICATIONS_DATA.find(
      (m) =>
        (['renal', 'hepatic', 'cardiac'] as const).every(
          (o) => !getOrganPrescribingProfile(m.id, o).hasVerifiedData && !hasCandidateOrganData(m.id, o)
        )
    );
    assert.ok(fullyUnmapped);
    const unmappedHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(PrescribingAssistantView, {
          initialMedicationId: fullyUnmapped.id,
          initialOrgan: 'cardiac',
          onNavigatePortal: noop,
          onOpenClinicalTool: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.ok(unmappedHtml.includes(lang === 'en' ? 'Info Unavailable' : 'Organ Verisi Yok'));
    assert.equal(unmappedHtml.includes('UNDEFINED'), false);
  }
});
