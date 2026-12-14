import test from 'node:test';
import assert from 'node:assert/strict';

import {
  parseClinicalDecimal,
  calculateCkdEpi2021,
  calculateBsaMosteller,
  calculateAbsoluteEgfr,
  calculateUacr,
  calculateChildPugh,
  calculateFib4,
  calculateApri,
  calculateAstAltRatio,
  calculateMap,
  calculateOrthostaticBp,
  calculateHomaIr,
  calculateHomaB,
  calculateEstimatedLdl,
  calculateNonHdl,
  calculateHba1cEag,
  calculateCorrectedSodium,
  calculateCorrectedCalcium,
  calculateAnionGap,
  calculateSerumOsmolality,
  calculatePackYears
} from '../src/utils/medCalcEngine';
import { MEDCALC_META_ITEMS } from '../src/data/medCalcMeta';
import { getRoutePath, isNoIndexRoute, resolveRouteFromPath } from '../src/utils/seoConfig';

test('parseClinicalDecimal handles Turkish commas, dots, and rejects malformed inputs', () => {
  assert.equal(parseClinicalDecimal('1,25'), 1.25);
  assert.equal(parseClinicalDecimal(' 42.5 '), 42.5);
  assert.equal(parseClinicalDecimal(''), null);
  assert.equal(parseClinicalDecimal('12abc'), null);
  assert.equal(parseClinicalDecimal('1,2,3'), null);
});

test('1-4 Renal calculators compute verified outputs, units, and adult bounds', () => {
  // 1. CKD-EPI 2021: 60yo male, SCr 1.0 mg/dL -> ~87-88 mL/min/1.73m2
  const egfrM = calculateCkdEpi2021({ ageRaw: '60', creatinineRaw: '1,0', creatinineUnit: 'mg_dl', sex: 'male' });
  assert.equal(egfrM.ok, true);
  if (egfrM.ok) {
    assert.ok(egfrM.egfr >= 86 && egfrM.egfr <= 89);
    assert.equal(egfrM.stageCode, 'G2');
  }
  const egfrUmol = calculateCkdEpi2021({ ageRaw: '60', creatinineRaw: '88,4', creatinineUnit: 'umol_l', sex: 'male' });
  assert.equal(egfrUmol.ok, true);
  if (egfrUmol.ok && egfrM.ok) assert.equal(egfrUmol.egfr, egfrM.egfr);

  const pedBlocked = calculateCkdEpi2021({ ageRaw: '16', creatinineRaw: '0.8', creatinineUnit: 'mg_dl', sex: 'female' });
  assert.equal(pedBlocked.ok, false);

  // 2. BSA Mosteller: 180 cm, 80 kg -> sqrt(14400/3600) = 2.00
  const bsa = calculateBsaMosteller('180', '80');
  assert.equal(bsa.ok, true);
  if (bsa.ok) assert.equal(bsa.bsaM2, 2.0);

  // 3. Absolute eGFR: indexed 60 at BSA 2.0 -> 60 * (2/1.73) = 69.4
  const abs = calculateAbsoluteEgfr('60', '180', '80');
  assert.equal(abs.ok, true);
  if (abs.ok) assert.ok(abs.absoluteEgfrMlMin >= 69.2 && abs.absoluteEgfrMlMin <= 69.5);

  // 4. uACR: albumin 45 mg/L, Cr 1.0 g/L -> 45 mg/g (A2)
  const uacr = calculateUacr({ albuminRaw: '45', albuminUnit: 'mg_l', creatinineRaw: '1,0', creatinineUnit: 'g_l' });
  assert.equal(uacr.ok, true);
  if (uacr.ok) {
    assert.equal(uacr.uacrMgPerG, 45);
    assert.equal(uacr.category, 'A2');
  }
});

test('5-8 Hepatic calculators compute Child-Pugh, FIB-4, APRI, and AST/ALT accurately', () => {
  const cp = calculateChildPugh({
    bilirubinRaw: '3.5',
    bilirubinUnit: 'mg_dl',
    albuminRaw: '2.5',
    albuminUnit: 'g_dl',
    inrRaw: '2.4',
    ascites: 'moderate_severe',
    encephalopathy: 'grade_1_2'
  });
  assert.equal(cp.ok, true);
  if (cp.ok) {
    assert.equal(cp.totalScore, 14);
    assert.equal(cp.childClass, 'C');
  }

  // FIB-4: age 50, AST 60, ALT 36, plt 150 -> (50*60)/(150*6) = 3000/900 = 3.33 (high)
  const fib4 = calculateFib4('50', '60', '36', '150');
  assert.equal(fib4.ok, true);
  if (fib4.ok) {
    assert.equal(fib4.fib4, 3.33);
    assert.equal(fib4.riskTier, 'high');
  }

  // APRI: AST 80, ULN 40, plt 100 -> ((80/40)/100)*100 = 2.00
  const apri = calculateApri('80', '40', '100');
  assert.equal(apri.ok, true);
  if (apri.ok) {
    assert.equal(apri.apri, 2);
    assert.equal(apri.tier, 'high');
  }

  // AST/ALT ratio
  const ratio = calculateAstAltRatio('120', '50');
  assert.equal(ratio.ok, true);
  if (ratio.ok) assert.equal(ratio.ratio, 2.4);
});

test('9-10 Cardiovascular calculators evaluate MAP and Orthostatic BP properly', () => {
  const map = calculateMap('120', '60');
  assert.equal(map.ok, true);
  if (map.ok) {
    assert.equal(map.mapMmHg, 80);
    assert.equal(map.pulsePressure, 60);
  }
  assert.equal(calculateMap('80', '90').ok, false);

  const oh = calculateOrthostaticBp({
    supineSbpRaw: '130',
    supineDbpRaw: '80',
    standingSbpRaw: '105',
    standingDbpRaw: '72',
    supineHrRaw: '70',
    standingHrRaw: '98'
  });
  assert.equal(oh.ok, true);
  if (oh.ok) {
    assert.equal(oh.sbpChange, -25);
    assert.equal(oh.meetsOrthostaticHypotension, true);
    assert.equal(oh.hrChange, 28);
  }
});

test('11-15 Endocrine calculators enforce HOMA-B glucose limit and Friedewald TG >= 400 block', () => {
  // HOMA-IR: glucose 5.0 mmol/L, insulin 9 uIU/mL -> 45 / 22.5 = 2.00
  const homaIr = calculateHomaIr({
    glucoseRaw: '5,0',
    glucoseUnit: 'mmol_l',
    insulinRaw: '9',
    insulinUnit: 'uiu_ml'
  });
  assert.equal(homaIr.ok, true);
  if (homaIr.ok) assert.equal(homaIr.homaIr, 2);

  // HOMA-B blocked at <= 3.5 mmol/L
  const homaBBlocked = calculateHomaB({
    glucoseRaw: '3.5',
    glucoseUnit: 'mmol_l',
    insulinRaw: '10',
    insulinUnit: 'uiu_ml'
  });
  assert.equal(homaBBlocked.ok, false);

  const homaBOk = calculateHomaB({
    glucoseRaw: '5.5',
    glucoseUnit: 'mmol_l',
    insulinRaw: '10',
    insulinUnit: 'uiu_ml'
  });
  assert.equal(homaBOk.ok, true);
  if (homaBOk.ok) assert.equal(homaBOk.homaBPercent, 100);

  // Estimated LDL: TG = 450 blocks Friedewald, preserves Sampson-NIH 2020
  const ldlHighTg = calculateEstimatedLdl({ tcRaw: '240', hdlRaw: '40', tgRaw: '450', unit: 'mg_dl' });
  assert.equal(ldlHighTg.ok, true);
  if (ldlHighTg.ok) {
    assert.equal(ldlHighTg.friedewaldMgDl, null);
    assert.ok(ldlHighTg.sampsonMgDl !== null && ldlHighTg.sampsonMgDl > 0);
    assert.equal(ldlHighTg.nonHdlMgDl, 200);
  }

  // Non-HDL
  const nonHdl = calculateNonHdl('220', '50', 'mg_dl');
  assert.equal(nonHdl.ok, true);
  if (nonHdl.ok) assert.equal(nonHdl.nonHdlMgDl, 170);

  // HbA1c -> eAG: 7% -> 28.7*7 - 46.7 = 154.2 -> 154 mg/dL
  const eag = calculateHba1cEag('7,0');
  assert.equal(eag.ok, true);
  if (eag.ok) assert.equal(eag.eagMgDl, 154);
});

test('16-20 Electrolytes & Pack-Years calculators compute corrected Na/Ca, AG, osmolality/tonicity, and pack-years', () => {
  // Corrected Na: Na 130, Glucose 500 -> Katz = 136.4, Hillier = 139.6
  const cNa = calculateCorrectedSodium('130', '500', 'mg_dl');
  assert.equal(cNa.ok, true);
  if (cNa.ok) {
    assert.equal(cNa.katzNa, 136.4);
    assert.equal(cNa.hillierNa, 139.6);
  }

  // Corrected Ca: Ca 8.0, Alb 3.0 -> 8.0 + 0.8*(1.0) = 8.8
  const cCa = calculateCorrectedCalcium('8,0', 'mg_dl', '3,0', 'g_dl');
  assert.equal(cCa.ok, true);
  if (cCa.ok) assert.equal(cCa.correctedCaMgDl, 8.8);

  // Anion gap: Na 140, Cl 104, HCO3 24, K 4, Alb 2.0 -> AG 12, +K 16, Figge 12 + 5 = 17
  const ag = calculateAnionGap({ naRaw: '140', clRaw: '104', hco3Raw: '24', kRaw: '4', albuminRaw: '2', albuminUnit: 'g_dl' });
  assert.equal(ag.ok, true);
  if (ag.ok) {
    assert.equal(ag.anionGap, 12);
    assert.equal(ag.anionGapWithK, 16);
    assert.equal(ag.albuminCorrectedAg, 17);
  }

  // Osmolality: Na 140, Glu 90, BUN 14 -> calc 280+5+5 = 290, effective 285
  const osm = calculateSerumOsmolality({
    naRaw: '140',
    glucoseRaw: '90',
    glucoseUnit: 'mg_dl',
    nitrogenRaw: '14',
    nitrogenKind: 'bun_mg_dl',
    measuredOsmRaw: '305'
  });
  assert.equal(osm.ok, true);
  if (osm.ok) {
    assert.equal(osm.calculatedOsmolality, 290);
    assert.equal(osm.effectiveOsmolality, 285);
    assert.equal(osm.osmolalGap, 15);
  }

  // Smoking pack-years: 20/day for 12 years = 12
  const py = calculatePackYears('20', '12');
  assert.equal(py.ok, true);
  if (py.ok) assert.equal(py.packYears, 12);
});

test('MedCalc Hub registry contains 20 calculators, honest review status metadata, and indexable symmetric routing', () => {
  assert.equal(MEDCALC_META_ITEMS.length, 20);
  for (const item of MEDCALC_META_ITEMS) {
    assert.equal(item.publicationGate.clinicalReviewStatus, 'pending_physician_review');
    assert.equal(item.publicationGate.isIndexable, false);

    const trPath = getRoutePath('medcalc_hub', undefined, item.trSlug, 'tr');
    const enPath = getRoutePath('medcalc_hub', undefined, item.trSlug, 'en');
    assert.equal(trPath, `/klinik/hesaplayicilar/${item.trSlug}`);
    assert.equal(enPath, `/en/clinical/medcalc/${item.enSlug}`);

    const resolvedTr = resolveRouteFromPath(trPath);
    const resolvedEn = resolveRouteFromPath(enPath);
    assert.equal(resolvedTr.portal, 'medcalc_hub');
    assert.equal(resolvedTr.isNotFound, undefined);
    assert.equal(resolvedEn.portal, 'medcalc_hub');
    assert.equal(resolvedEn.isNotFound, undefined);
    assert.equal(isNoIndexRoute(resolvedTr), false);
    assert.equal(isNoIndexRoute(resolvedEn), false);
  }

  // Unknown MedCalc slug returns 404, existing /en/clinical/calculators remains intact
  assert.equal(resolveRouteFromPath('/klinik/hesaplayicilar/nonexistent').isNotFound, true);
  const legacyCalcRoute = resolveRouteFromPath('/en/clinical/calculators');
  assert.equal(legacyCalcRoute.portal, 'professional');
  assert.equal(legacyCalcRoute.section, 'tables');
  assert.equal(legacyCalcRoute.isNotFound, undefined);
});
