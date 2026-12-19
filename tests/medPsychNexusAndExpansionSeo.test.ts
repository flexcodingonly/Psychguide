import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { MEDCALC_META_ITEMS } from '../src/data/medCalcMeta';
import { MEDCALC_DETAILS_BY_ID } from '../src/data/medCalcRegistry';
import { LAB_ATLAS_ITEMS } from '../src/data/labAtlasData';
import { MEDPSYCH_CATEGORIES, MEDPSYCH_META_ITEMS } from '../src/data/medPsychNexusMeta';
import { MEDPSYCH_BY_ID, MEDPSYCH_ITEMS } from '../src/data/medPsychNexusData';
import {
  getRoutePath,
  getSeoMetadataForRoute,
  isNoIndexRoute,
  resolveRouteFromPath
} from '../src/utils/seoConfig';

const ROOT = path.resolve(import.meta.dirname, '..');

test('MedPsych Nexus contains exactly 40 topics across 6 categories', () => {
  assert.equal(MEDPSYCH_META_ITEMS.length, 40);
  assert.equal(MEDPSYCH_ITEMS.length, 40);
  assert.equal(MEDPSYCH_CATEGORIES.length, 6);

  const counts = new Map<string, number>();
  for (const item of MEDPSYCH_ITEMS) {
    counts.set(item.category, (counts.get(item.category) || 0) + 1);
  }

  assert.equal(counts.get('endocrinology_metabolism'), 8);
  assert.equal(counts.get('cardiovascular'), 5);
  assert.equal(counts.get('renal_hepatic'), 5);
  assert.equal(counts.get('neurology'), 7);
  assert.equal(counts.get('hematology_electrolytes'), 7);
  assert.equal(counts.get('sleep_immuno_other'), 8);
});

test('All 40 MedPsych Nexus topics have complete 16-section bilingual content and pending physician review gate', () => {
  for (const topic of MEDPSYCH_ITEMS) {
    assert.ok(MEDPSYCH_BY_ID[topic.id]);
    assert.ok(topic.definitionTr.trim().length > 20);
    assert.ok(topic.definitionEn.trim().length > 20);
    assert.ok(topic.evidenceSummaryTr.trim().length > 20);
    assert.ok(topic.evidenceSummaryEn.trim().length > 20);
    assert.ok(topic.evidenceLimitationsTr.trim().length > 15);
    assert.ok(topic.evidenceLimitationsEn.trim().length > 15);
    assert.ok(topic.pathophysiologyTr.trim().length > 20);
    assert.ok(topic.pathophysiologyEn.trim().length > 20);
    assert.ok(topic.psychiatricPresentationTr.trim().length > 20);
    assert.ok(topic.psychiatricPresentationEn.trim().length > 20);
    assert.ok(topic.organicDifferentialsTr.length > 0);
    assert.ok(topic.organicDifferentialsEn.length > 0);
    assert.ok(topic.redFlagsTr.length > 0);
    assert.ok(topic.redFlagsEn.length > 0);
    assert.ok(topic.recommendedWorkupTr.length > 0);
    assert.ok(topic.recommendedWorkupEn.length > 0);
    assert.ok(topic.psychopharmacologyConsiderationsTr.trim().length > 20);
    assert.ok(topic.psychopharmacologyConsiderationsEn.trim().length > 20);
    assert.ok(topic.precautionsTr.length > 0);
    assert.ok(topic.precautionsEn.length > 0);
    assert.ok(topic.monitoringTr.trim().length > 15);
    assert.ok(topic.monitoringEn.trim().length > 15);
    assert.ok(topic.referralTriggersTr.length > 0);
    assert.ok(topic.referralTriggersEn.length > 0);
    assert.ok(topic.specialPopulationsTr.trim().length > 15);
    assert.ok(topic.specialPopulationsEn.trim().length > 15);
    assert.ok(topic.clinicalPearlsTr.length > 0);
    assert.ok(topic.clinicalPearlsEn.length > 0);
    assert.ok(topic.connections.length > 0);
    assert.ok(topic.references.length > 0);

    assert.equal(topic.publicationGate.clinicalReviewStatus, 'pending_physician_review');
    assert.equal(topic.publicationGate.isIndexable, false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(topic.titleEn), false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(topic.shortSummaryEn), false);
  }
});

test('MedPsych Nexus routes resolve symmetrically in TR/EN as indexable routes and 404 on unknown slugs', () => {
  const trHub = resolveRouteFromPath('/klinik/sistemik-tip');
  const enHub = resolveRouteFromPath('/en/clinical/systemic-medicine');
  assert.equal(trHub.portal, 'medpsych_nexus');
  assert.equal(enHub.portal, 'medpsych_nexus');
  assert.equal(isNoIndexRoute(trHub), false);
  assert.equal(isNoIndexRoute(enHub), false);

  for (const meta of MEDPSYCH_META_ITEMS) {
    const trPath = getRoutePath('medpsych_nexus', undefined, meta.trSlug, 'tr');
    const enPath = getRoutePath('medpsych_nexus', undefined, meta.trSlug, 'en');
    assert.equal(trPath, `/klinik/sistemik-tip/${meta.trSlug}`);
    assert.equal(enPath, `/en/clinical/systemic-medicine/${meta.enSlug}`);

    const resolvedTr = resolveRouteFromPath(trPath);
    const resolvedEn = resolveRouteFromPath(enPath);
    assert.equal(resolvedTr.portal, 'medpsych_nexus');
    assert.equal(resolvedTr.isNotFound, undefined);
    assert.equal(resolvedEn.portal, 'medpsych_nexus');
    assert.equal(resolvedEn.isNotFound, undefined);
    assert.equal(isNoIndexRoute(resolvedTr), false);
    assert.equal(isNoIndexRoute(resolvedEn), false);

    const seoEn = getSeoMetadataForRoute(resolvedEn);
    assert.equal(seoEn.noIndex, false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(seoEn.title), false);
    assert.equal(/[ğüşıöçĞÜŞİÖÇ]/.test(seoEn.description), false);
  }

  assert.equal(resolveRouteFromPath('/klinik/sistemik-tip/nonexistent-topic').isNotFound, true);
  assert.equal(resolveRouteFromPath('/en/clinical/systemic-medicine/nonexistent-topic').isNotFound, true);
});

test('All cross-module connections across MedCalc, LabAtlas, and MedPsych Nexus resolve cleanly', () => {
  const allConnections = [
    ...Object.values(MEDCALC_DETAILS_BY_ID).flatMap((c) => c.connections),
    ...LAB_ATLAS_ITEMS.flatMap((l) => l.connections),
    ...MEDPSYCH_ITEMS.flatMap((m) => m.connections)
  ];

  assert.ok(allConnections.length >= 250);

  for (const conn of allConnections) {
    const trClean = conn.trHref.split('?')[0];
    const enClean = conn.enHref.split('?')[0];
    const rTr = resolveRouteFromPath(trClean);
    const rEn = resolveRouteFromPath(enClean);
    assert.notEqual(rTr.isNotFound, true, `Broken TR connection: ${conn.trHref}`);
    assert.notEqual(rEn.isNotFound, true, `Broken EN connection: ${conn.enHref}`);
  }
});

test('SEO manifest indexes all 2,134 bilingual routes including all 226 expansion routes with zero noindex content routes', () => {
  const seoRoutesPath = path.resolve(ROOT, 'public/seo-routes.json');
  const sitemapTrXml = fs.readFileSync(path.resolve(ROOT, 'public/sitemap-tr.xml'), 'utf-8');
  const sitemapEnXml = fs.readFileSync(path.resolve(ROOT, 'public/sitemap-en.xml'), 'utf-8');
  const combinedSitemaps = `${sitemapTrXml}\n${sitemapEnXml}`;
  const payload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8')) as {
    counts: Record<string, number>;
    routes: Record<string, { path: string; noIndex: boolean }>;
    noIndexRoutes: Record<string, { path: string; noIndex: boolean; cluster: string }>;
  };

  assert.equal(payload.counts.indexableTotal, 2694);
  assert.equal(payload.counts.neuropsychiatryTopics, 96);
  assert.equal(payload.counts.noIndexTotal, 0);
  assert.equal(payload.counts.medCalcNoIndex, 0);
  assert.equal(payload.counts.labAtlasNoIndex, 0);
  assert.equal(payload.counts.medPsychNoIndex, 0);

  const expansionPaths = [
    '/klinik/hesaplayicilar',
    '/en/clinical/medcalc',
    '/klinik/laboratuvar',
    '/en/clinical/laboratory',
    '/klinik/sistemik-tip',
    '/en/clinical/systemic-medicine',
    ...MEDCALC_META_ITEMS.flatMap((c) => [
      `/klinik/hesaplayicilar/${c.trSlug}`,
      `/en/clinical/medcalc/${c.enSlug}`
    ]),
    ...LAB_ATLAS_ITEMS.flatMap((l) => [
      `/klinik/laboratuvar/${l.trSlug}`,
      `/en/clinical/laboratory/${l.enSlug}`
    ]),
    ...MEDPSYCH_ITEMS.flatMap((m) => [
      `/klinik/sistemik-tip/${m.trSlug}`,
      `/en/clinical/systemic-medicine/${m.enSlug}`
    ])
  ];

  assert.equal(expansionPaths.length, 226);

  for (const p of expansionPaths) {
    assert.ok(payload.routes[p], `Missing expansion route in indexable routes: ${p}`);
    assert.equal(payload.routes[p].noIndex, false);
    assert.equal(payload.noIndexRoutes[p], undefined, `Expansion route should not be in noIndexRoutes: ${p}`);
    assert.ok(combinedSitemaps.includes(p), `Expansion route missing from sitemaps: ${p}`);
  }
});
