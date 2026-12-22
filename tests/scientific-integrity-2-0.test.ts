import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { calculateQtcMetrics } from '../src/utils/qtcCalculator';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../src/i18n/enGuidelinesData';
import { EMERGENCY_TOPICS_DATA } from '../src/data/emergencyData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { SCALES_DATA } from '../src/data/scalesData';
import { CLOZAPINE_ANC_PROTOCOL } from '../src/data/clinicalTablesData';
import { DISORDERS_DATA } from '../src/data/disordersData';
import {
  getLocalizedDisorder,
  getLocalizedMedication
} from '../src/i18n/enClinicalData';
import {
  ANTIDEPRESSANT_SWITCH_DATA_EN,
  ANTIPSYCHOTIC_EQUIVALENCE_DATA_EN,
  BENZODIAZEPINE_DATA_EN,
  QTC_RISK_DATA_EN,
  SUICIDE_RISK_MATRIX_EN
} from '../src/i18n/enProtocolsPart1';

const ROOT = process.cwd();

test('SCI2 QTc Calculator: baseline delta is blocked unless Fridericia or raw baseline QT+HR is provided', () => {
  const unknownBaseline = calculateQtcMetrics(440, 80, 'male', 400);
  assert.equal(unknownBaseline.valid, true);
  assert.equal(unknownBaseline.deltaStatus, 'unknown_method');
  assert.equal(unknownBaseline.deltaQtc, null);
  assert.equal(unknownBaseline.isDeltaDanger, false);

  const bazettBaseline = calculateQtcMetrics(440, 80, 'male', 400, {}, { baselineMethod: 'bazett' });
  assert.equal(bazettBaseline.deltaStatus, 'uncomparable_method');
  assert.equal(bazettBaseline.deltaQtc, null);

  const fridericiaBaseline = calculateQtcMetrics(460, 85, 'male', 390, {}, { baselineMethod: 'fridericia' });
  assert.equal(fridericiaBaseline.deltaStatus, 'validated_fridericia');
  assert.ok(fridericiaBaseline.deltaQtc !== null && fridericiaBaseline.deltaQtc >= 60);
  assert.equal(fridericiaBaseline.isDeltaDanger, true);

  const rawRecalc = calculateQtcMetrics(460, 90, 'female', null, {}, {
    baselineRawQtMs: 380,
    baselineHrBpm: 72,
    qrsWideOrPaced: true
  });
  assert.equal(rawRecalc.deltaStatus, 'recalculated_from_raw_fridericia');
  assert.ok(rawRecalc.baselineComputedQtcF !== null);
  assert.ok(rawRecalc.deltaQtc !== null);
  assert.equal(rawRecalc.cautionFlags.wideQrsOrPaced, true);

  const bradyTachy = calculateQtcMetrics(430, 118, 'male', null);
  assert.equal(bradyTachy.cautionFlags.hrExtreme, true);
  assert.ok((bradyTachy.cautionFlags.bazettDivergenceMs ?? 0) > 20);

  const calcUi = fs.readFileSync(path.join(ROOT, 'src/components/ClinicalCalculators.tsx'), 'utf-8');
  assert.match(calcUi, /qrsWideOrPaced/);
  assert.match(calcUi, /baselineMethod/);
});

test('SCI2 Clinical Safety: bipolar SSRI wording, haloperidol repeat ceiling removal, and olanzapine jurisdiction split', () => {
  const bpdTr = CLINICAL_GUIDELINES_DATA.find((g) => g.id === 'bipolar-guideline');
  const bpdEn = CLINICAL_GUIDELINES_DATA_EN.find((g) => g.id === 'bipolar-guideline');
  assert.ok(bpdTr && bpdEn);
  assert.equal(/kontrendikedir/i.test(bpdTr.executiveSummary), false);
  assert.ok(bpdTr.executiveSummary.includes('önerilmez'));
  assert.equal(/contraindicated/i.test(bpdEn.executiveSummary), false);
  assert.match(bpdEn.executiveSummary, /not recommended/i);

  const agTr = CLINICAL_GUIDELINES_DATA.find((g) => g.id === 'emergency-agitation-guideline');
  const agEn = CLINICAL_GUIDELINES_DATA_EN.find((g) => g.id === 'emergency-agitation-guideline');
  const agEm = EMERGENCY_TOPICS_DATA.find((e) => e.id === 'agitation-violence');
  const olanz = MEDICATIONS_DATA.find((m) => m.id === 'olanzapine');
  assert.ok(agTr && agEn && agEm && olanz);

  // Haloperidol unverified fixed 30-60 min repeat / 20 mg ceiling removed
  assert.equal(/30-60 dk'da bir tekrar.*20 mg/i.test(JSON.stringify(agTr)), false);
  assert.equal(/repeat every 30-60 min.*20 mg/i.test(JSON.stringify(agEn)), false);

  // Olanzapine FDA vs EMA vs ED >=2h vs independent TITCK verification split
  for (const item of [agTr, agEn, agEm, olanz]) {
    const text = JSON.stringify(item);
    assert.match(text, /EMA/i);
    assert.match(text, /FDA/i);
  }
  for (const item of [agEm, olanz]) {
    const text = JSON.stringify(item);
    assert.match(text, /20\s*mg/i);
    assert.match(text, /30\s*mg/i);
  }
  assert.match(CLOZAPINE_ANC_PROTOCOL.summary, /REMS/);
  assert.match(CLOZAPINE_ANC_PROTOCOL.summary, /2025/);
  assert.equal(CLOZAPINE_ANC_PROTOCOL.jurisdictionSchedules.length, 3);
});

test('SCI2 Licensing & Review Integrity: 35 informational scales stay locked and pending guides stay unsigned', () => {
  assert.equal(SCALES_DATA.length, 41);
  const active = SCALES_DATA.filter((s) => s.scoringEnabled !== false);
  const locked = SCALES_DATA.filter((s) => s.scoringEnabled === false);
  assert.equal(active.length, 6);
  assert.equal(locked.length, 35);
  assert.deepEqual(
    active.map((s) => [s.id, s.questions.length]).sort((a, b) => String(a[0]).localeCompare(String(b[0]))),
    [
      ['asrs', 6],
      ['cgi', 2],
      ['edsdo', 10],
      ['fnbt', 6],
      ['gad7', 7],
      ['phq9', 9]
    ]
  );
});

test('SCI2 EN Localization: zero Turkish character leaks in translated clinical tables, receptor profiles, and disorder notes', () => {
  const trChars = /[çğıöşüÇĞİÖŞÜ]/;

  for (const id of ['mdd', 'bipolar', 'gad']) {
    const d = DISORDERS_DATA.find((x) => x.id === id);
    assert.ok(d);
    const enD = getLocalizedDisorder(d, 'en');
    assert.equal(trChars.test(enD.regulatoryStatusNote || ''), false, `Turkish char in EN regulatoryStatusNote[${id}]`);
  }

  for (const table of [
    ANTIPSYCHOTIC_EQUIVALENCE_DATA_EN,
    ANTIDEPRESSANT_SWITCH_DATA_EN,
    BENZODIAZEPINE_DATA_EN,
    QTC_RISK_DATA_EN,
    SUICIDE_RISK_MATRIX_EN
  ] as unknown[]) {
    assert.equal(trChars.test(JSON.stringify(table)), false, 'Turkish character leaked into EN protocol table');
  }

  for (const row of QTC_RISK_DATA_EN) {
    assert.ok(
      row.credibleMedsCategory.includes('Known') ||
        row.credibleMedsCategory.includes('Possible') ||
        row.credibleMedsCategory.includes('Conditional'),
      `Unexpected QTc credibleMedsCategory formatting in EN table: ${row.credibleMedsCategory}`
    );
  }

  for (const med of MEDICATIONS_DATA) {
    const en = getLocalizedMedication(med, 'en');
    assert.equal(
      /substratee/i.test(JSON.stringify(en.metabolismEnzymes)),
      false,
      `substratee typo in ${med.id}`
    );
    for (const r of en.receptorProfile || []) {
      assert.equal(trChars.test(r.target), false, `Turkish char in EN receptor target for ${med.id}: ${r.target}`);
      assert.equal(trChars.test(r.clinicalEffect), false, `Turkish char in EN clinicalEffect for ${med.id}: ${r.clinicalEffect}`);
      assert.equal(
        /HisFull|GluFull|AmfeFull|Dopaminee|IrReversiblee|İnfolübl/i.test(r.target),
        false,
        `Corrupted token in EN receptor target for ${med.id}: ${r.target}`
      );
    }
  }
});
