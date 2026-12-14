import test from 'node:test';
import assert from 'node:assert/strict';

import { LAB_ATLAS_CATEGORIES, LAB_ATLAS_META_ITEMS } from '../src/data/labAtlasMeta';
import { LAB_ATLAS_BY_ID, LAB_ATLAS_ITEMS } from '../src/data/labAtlasData';
import { getRoutePath, getSeoMetadataForRoute, isNoIndexRoute, resolveRouteFromPath } from '../src/utils/seoConfig';

test('LabAtlas contains exactly 50 parameters with expected category distribution', () => {
  assert.equal(LAB_ATLAS_META_ITEMS.length, 50);
  assert.equal(LAB_ATLAS_ITEMS.length, 50);

  const counts = new Map<string, number>();
  for (const item of LAB_ATLAS_ITEMS) {
    counts.set(item.category, (counts.get(item.category) || 0) + 1);
  }

  assert.equal(LAB_ATLAS_CATEGORIES.length, 9);
  assert.equal(counts.get('hematology'), 6);
  assert.equal(counts.get('iron_vitamins'), 5);
  assert.equal(counts.get('endocrinology'), 8);
  assert.equal(counts.get('metabolic'), 7);
  assert.equal(counts.get('renal'), 4);
  assert.equal(counts.get('electrolytes'), 7);
  assert.equal(counts.get('hepatic'), 7);
  assert.equal(counts.get('inflammation'), 2);
  assert.equal(counts.get('tdm'), 4);
});

test('All 50 LabAtlas parameters have complete 17-point bilingual datasets and TDM sampling rules', () => {
  for (const entry of LAB_ATLAS_ITEMS) {
    assert.ok(LAB_ATLAS_BY_ID[entry.id]);
    assert.ok(entry.abbreviation.trim().length > 0);
    assert.ok(entry.nameTr.trim().length > 0);
    assert.ok(entry.nameEn.trim().length > 0);
    assert.ok(entry.aliasesTr.length > 0);
    assert.ok(entry.aliasesEn.length > 0);
    assert.ok(entry.sampleSpecimenTr.trim().length > 2);
    assert.ok(entry.sampleSpecimenEn.trim().length > 2);
    assert.ok(entry.unitsAndConversionTr.trim().length > 3);
    assert.ok(entry.unitsAndConversionEn.trim().length > 3);
    assert.ok(entry.referenceIntervalsTr.trim().length > 10);
    assert.ok(entry.referenceIntervalsEn.trim().length > 10);
    assert.ok(entry.diagnosticThresholdsTr.trim().length > 10);
    assert.ok(entry.diagnosticThresholdsEn.trim().length > 10);
    assert.ok(entry.therapeuticTargetsTr.trim().length > 10);
    assert.ok(entry.therapeuticTargetsEn.trim().length > 10);
    assert.ok(entry.criticalValuesTr.trim().length > 10);
    assert.ok(entry.criticalValuesEn.trim().length > 10);
    assert.ok(entry.highCausesTr.length > 0);
    assert.ok(entry.highCausesEn.length > 0);
    assert.ok(entry.lowCausesTr.length > 0);
    assert.ok(entry.lowCausesEn.length > 0);
    assert.ok(entry.psychiatricManifestationsTr.trim().length > 15);
    assert.ok(entry.psychiatricManifestationsEn.trim().length > 15);
    assert.ok(entry.psychopharmacologyImpactTr.trim().length > 15);
    assert.ok(entry.psychopharmacologyImpactEn.trim().length > 15);
    assert.ok(entry.preanalyticalFactorsTr.length > 0);
    assert.ok(entry.preanalyticalFactorsEn.length > 0);
    assert.ok(entry.monitoringFrequencyTr.trim().length > 10);
    assert.ok(entry.monitoringFrequencyEn.trim().length > 10);
    assert.ok(entry.nextClinicalStepsTr.length > 0);
    assert.ok(entry.nextClinicalStepsEn.length > 0);
    assert.ok(entry.clinicalPearlsTr.length > 0);
    assert.ok(entry.clinicalPearlsEn.length > 0);
    assert.ok(entry.connections.length > 0);
    assert.ok(entry.references.length > 0);

    if (entry.category === 'tdm') {
      assert.ok((entry.tdmTimingAndFormulationTr || '').trim().length > 20);
      assert.ok((entry.tdmTimingAndFormulationEn || '').trim().length > 20);
    }

    // Publication gate & honest EN text check
    assert.equal(entry.publicationGate.clinicalReviewStatus, 'pending_physician_review');
    assert.equal(entry.publicationGate.isIndexable, false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(entry.nameEn), false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(entry.shortSummaryEn), false);
  }
});

test('LabAtlas routes resolve symmetrically in TR/EN as indexable routes and 404 on unknown slugs', () => {
  const trHub = resolveRouteFromPath('/klinik/laboratuvar');
  const enHub = resolveRouteFromPath('/en/clinical/laboratory');
  assert.equal(trHub.portal, 'lab_atlas');
  assert.equal(enHub.portal, 'lab_atlas');
  assert.equal(isNoIndexRoute(trHub), false);
  assert.equal(isNoIndexRoute(enHub), false);

  for (const meta of LAB_ATLAS_META_ITEMS) {
    const trPath = getRoutePath('lab_atlas', undefined, meta.trSlug, 'tr');
    const enPath = getRoutePath('lab_atlas', undefined, meta.trSlug, 'en');
    assert.equal(trPath, `/klinik/laboratuvar/${meta.trSlug}`);
    assert.equal(enPath, `/en/clinical/laboratory/${meta.enSlug}`);

    const resolvedTr = resolveRouteFromPath(trPath);
    const resolvedEn = resolveRouteFromPath(enPath);
    assert.equal(resolvedTr.portal, 'lab_atlas');
    assert.equal(resolvedTr.isNotFound, undefined);
    assert.equal(resolvedEn.portal, 'lab_atlas');
    assert.equal(resolvedEn.isNotFound, undefined);
    assert.equal(isNoIndexRoute(resolvedTr), false);
    assert.equal(isNoIndexRoute(resolvedEn), false);

    const seoEn = getSeoMetadataForRoute(resolvedEn);
    assert.equal(seoEn.noIndex, false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(seoEn.title), false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(seoEn.description), false);
  }

  assert.equal(resolveRouteFromPath('/klinik/laboratuvar/nonexistent-test').isNotFound, true);
  assert.equal(resolveRouteFromPath('/en/clinical/laboratory/nonexistent-test').isNotFound, true);
});
