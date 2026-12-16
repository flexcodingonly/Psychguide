import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { extractVerifiedAcademicLinks } from '../src/utils/verifiedAcademicLinks';
import { AcademicCitationLinks, SourceStatusBadges } from '../src/components/AcademicCitationBadge';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import {
  ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID,
  ANTIPSYCHOTIC_EQUIVALENCE_DATA
} from '../src/data/clinicalTablesData';
import { ANTIPSYCHOTIC_EQUIVALENCE_DATA_EN } from '../src/i18n/enProtocolsPart1';
import { ANTIPSYCHOTIC_EQUIVALENTS } from '../src/components/PsychotropicSwitchSimulator';
import { calculateLithiumDoseEstimate } from '../src/utils/lithiumCalculator';
import { calculateQtcMetrics } from '../src/utils/qtcCalculator';
import { calculateCockcroftGaultCrCl } from '../src/utils/crclCalculator';

test('extractVerifiedAcademicLinks avoids ambiguous org-only matching and separates portals from specific guidelines', () => {
  const niceBipolar = extractVerifiedAcademicLinks(['NICE CG185 Bipolar Disorder'], true);
  assert.equal(niceBipolar.length, 1);
  assert.equal(niceBipolar[0].url, 'https://www.nice.org.uk/guidance/cg185');
  assert.equal(niceBipolar[0].sourceKind, 'guideline');

  const canmatBipolar = extractVerifiedAcademicLinks(['CANMAT and ISBD Bipolar Guideline'], true);
  assert.equal(canmatBipolar.length, 1);
  assert.ok(canmatBipolar[0].url.includes('10.1111/bdi.12609'));
  assert.equal(canmatBipolar[0].sourceKind, 'guideline');

  const asamOud = extractVerifiedAcademicLinks(['ASAM / BCCSU OUD Guideline'], true);
  assert.ok(asamOud.length >= 1);
  assert.equal(asamOud[0].url, 'https://www.asam.org');
  assert.equal(asamOud.some((l) => l.url.includes('benzodiazepine-tapering')), false);

  const genericPortal = extractVerifiedAcademicLinks(['NICE guidance overview', 'WFSBP consensus'], true);
  assert.equal(genericPortal.length, 2);
  assert.ok(genericPortal.every((l) => l.sourceKind === 'portal'));
  assert.ok(genericPortal[0].url === 'https://www.nice.org.uk/guidance');

  assert.deepEqual(extractVerifiedAcademicLinks(['Personal opinion note'], true), []);

  const explicitDoiPmid = extractVerifiedAcademicLinks(
    ['Trial report PMID: 38123456 DOI: 10.1001/jama.2024.0001'],
    true
  );
  assert.ok(explicitDoiPmid.some((l) => l.url === 'https://doi.org/10.1001/jama.2024.0001'));
  assert.ok(explicitDoiPmid.some((l) => l.url === 'https://pubmed.ncbi.nlm.nih.gov/38123456/'));
});

test('SourceStatusBadges defaults to Pending Verification instead of optimistic Bibliographic Verified', () => {
  const enHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(SourceStatusBadges, {})
    )
  );
  assert.ok(enHtml.includes('Pending Verification'));
  assert.equal(enHtml.includes('Bibliographic Verified'), false);

  const trHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(SourceStatusBadges, {})
    )
  );
  assert.ok(trHtml.includes('Doğrulama Beklemede'));
  assert.equal(trHtml.includes('Bibliyografik Doğrulandı'), false);

  const linksHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(AcademicCitationLinks, {
        extraLinks: [
          { label: 'NICE NG222', url: 'https://www.nice.org.uk/guidance/ng222', sourceKind: 'guideline' },
          { label: 'WFSBP Guidelines Portal', url: 'https://www.wfsbp.org/educational-activities/wfsbp-treatment-guidelines/', sourceKind: 'portal' }
        ]
      })
    )
  );
  assert.ok(linksHtml.includes('Official Portals:'));
  assert.ok(linksHtml.includes('NICE NG222'));
});

test('Antipsychotic CPZ 100 mg equivalence matches 1:1 across TR table, EN table, and PsychotropicSwitchSimulator', () => {
  const expectedByIndex = [
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.cpz,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.haloperidol,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.olanzapine,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.risperidone,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.quetiapine,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.aripiprazole,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.clozapine,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.paliperidone,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.ziprasidone,
    ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.amisulpride
  ];

  assert.equal(ANTIPSYCHOTIC_EQUIVALENCE_DATA.length, expectedByIndex.length);
  assert.equal(ANTIPSYCHOTIC_EQUIVALENCE_DATA_EN.length, expectedByIndex.length);

  expectedByIndex.forEach((val, idx) => {
    assert.equal(ANTIPSYCHOTIC_EQUIVALENCE_DATA[idx].chlorpromazineEq, val);
    assert.equal(ANTIPSYCHOTIC_EQUIVALENCE_DATA_EN[idx].chlorpromazineEq, val);
  });

  for (const eqItem of ANTIPSYCHOTIC_EQUIVALENTS) {
    const tableVal =
      ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID[eqItem.id as keyof typeof ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID];
    assert.ok(typeof tableVal === 'number', `Missing CPZ baseline for simulator drug ${eqItem.id}`);
    assert.equal(Math.round(eqItem.ratioToCpz * 1000) / 10, tableVal);
  }
});

test('Clinical safety guardrails for Lithium, QTc, and Cockcroft-Gault CrCl remain enforced', () => {
  const lithiumOk = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.7',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true,
    isEn: true
  });
  assert.equal(lithiumOk.doseRecommendationDisabled, true);
  assert.equal(lithiumOk.rawPredicted, null);
  assert.equal(lithiumOk.predictedRounded, null);
  assert.equal(lithiumOk.toxicityGuard, false);
  assert.equal(lithiumOk.guardrailBlocked, false);

  const lithiumToxic = calculateLithiumDoseEstimate({
    currentDoseRaw: '1200',
    currentLevelRaw: '1.4',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true,
    isEn: true
  });
  assert.equal(lithiumToxic.toxicityGuard, true);
  assert.equal(lithiumToxic.guardrailBlocked, true);
  assert.equal(lithiumToxic.doseRecommendationDisabled, true);

  // QTc: QT=450 ms, HR=60 bpm -> RR=1.0 -> Fridericia & Bazett both 450 (male borderline <= 450)
  const qtc = calculateQtcMetrics(450, 60, 'male');
  assert.equal(qtc.valid, true);
  assert.equal(qtc.fridericia, 450);
  assert.equal(qtc.bazett, 450);
  assert.equal(qtc.severity, 'borderline');

  const qtcProlonged = calculateQtcMetrics(460, 60, 'male');
  assert.equal(qtcProlonged.severity, 'prolonged');

  const qtcDanger = calculateQtcMetrics(510, 60, 'female');
  assert.equal(qtcDanger.severity, 'danger');

  // Cockcroft-Gault CrCl: 60yo male, 72 kg, SCr 1.0 -> ((140-60)*72)/(72*1.0) = 80 mL/min
  const crcl = calculateCockcroftGaultCrCl({
    ageRaw: '60',
    weightRaw: '72',
    creatinineRaw: '1.0',
    sex: 'male',
    isEn: true
  });
  assert.equal(crcl.valid, true);
  assert.equal(crcl.crclMlMin, 80);

  const crclPed = calculateCockcroftGaultCrCl({
    ageRaw: '15',
    weightRaw: '55',
    creatinineRaw: '0.8',
    sex: 'female',
    isEn: true
  });
  assert.equal(crclPed.valid, false);
  assert.equal(crclPed.errorCode, 'invalid_age');
});
