import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildUniversalSemanticSeo } from '../scripts/semanticSeoEngine';
import { parseGscCsv, parseGscJson, analyzeGscRows } from '../scripts/gscImportHelper';
import { computeQueryIntentKey, normalizeSearchText } from '../src/utils/searchNormalization';
import {
  buildStaticRoutePath,
  filterAndRankSearchEntries,
  isApprovedSearchIndexEntry,
  type SearchIndexRecord
} from '../src/utils/searchFilter';
import {
  getContextualRelatedLinksForDisorder,
  getContextualRelatedLinksForMedication,
  getContextualRelatedLinksForSymptom
} from '../src/data/clinicalConnections';
import { INTERNAL_SEARCH_SYNONYM_MAP } from '../src/i18n/seoKeywordRegistry';
import { PRODUCTION_DOMAIN, resolveRouteFromPath } from '../src/utils/seoConfig';

const ROOT = process.cwd();

test('SEO Engine 4.0 integrates MedCalc, LabAtlas, MedPsych, Prescribing Assistant, and Evidence Hub with zero cannibalization collisions', () => {
  const { registryPayload, searchIndexTr, searchIndexEn, summary } = buildUniversalSemanticSeo(
    PRODUCTION_DOMAIN,
    '2026-12-14'
  );

  assert.equal(registryPayload.engineVersion, '4.0-global-intelligence');
  assert.equal(registryPayload.cannibalizationAudit.status, 'PASS');
  assert.equal(registryPayload.cannibalizationAudit.primaryKeywordCollisionCount, 0);
  assert.deepEqual(registryPayload.cannibalizationAudit.invalidClusterPaths, []);
  assert.deepEqual(registryPayload.cannibalizationAudit.invalidConversationalPaths, []);
  assert.ok(summary.distinctSearchIntents > 1000);
  assert.equal(summary.editorialPendingReviewCount, 285);

  const expansionEntityIds = new Set(registryPayload.entityKeywords.map(e => e.id));
  assert.ok(expansionEntityIds.has('medcalc-tr-ckd-epi-2021'));
  assert.ok(expansionEntityIds.has('medcalc-en-ckd-epi-2021'));
  assert.ok(expansionEntityIds.has('labatlas-tr-ferritin'));
  assert.ok(expansionEntityIds.has('labatlas-en-ferritin'));
  assert.ok(expansionEntityIds.has('medpsych-tr-hypothyroidism'));
  assert.ok(expansionEntityIds.has('medpsych-en-hypothyroidism'));
  assert.ok(expansionEntityIds.has('hub-prescribing-assistant-tr'));
  assert.ok(expansionEntityIds.has('hub-evidence-hub-en'));
  assert.ok(expansionEntityIds.has('hub-merak-tr'));
  assert.ok(expansionEntityIds.has('hub-merak-archive-en'));

  // All 110 expansion search items + 100 Merak concepts exist in both languages and stay honestly flagged as pending_physician_review
  for (const idxList of [searchIndexTr, searchIndexEn]) {
    const expItems = idxList.filter(
      e => e.id.startsWith('medcalc-') || e.id.startsWith('labatlas-') || e.id.startsWith('medpsych-')
    );
    assert.equal(expItems.length, 110);
    for (const item of expItems) {
      assert.equal(item.approved, false);
      assert.equal(item.reviewStatus, 'pending_physician_review');
      assert.equal(isApprovedSearchIndexEntry(item as SearchIndexRecord), false);
    }

    const merakItems = idxList.filter(e => e.id.startsWith('merak-') && !e.id.startsWith('merak-archive'));
    assert.equal(merakItems.length, 100);
    for (const item of merakItems) {
      assert.equal(item.approved, false);
      assert.equal(item.reviewStatus, 'pending_physician_review');
      assert.equal(isApprovedSearchIndexEntry(item as SearchIndexRecord), false);
    }
  }
});

test('computeQueryIntentKey normalizes US/UK clinical terms and strips filler tokens deterministically', () => {
  assert.equal(
    computeQueryIntentKey('What is Cognitive Behavioural Therapy?'),
    computeQueryIntentKey('cognitive behavioral therapy')
  );
  assert.equal(
    computeQueryIntentKey('SSRI hyponatraemia symptoms'),
    computeQueryIntentKey('ssri hyponatremia symptoms')
  );
  assert.equal(normalizeSearchText('Anhedoni Nedir?'), 'anhedoni nedir');
});

test('buildStaticRoutePath and filterAndRankSearchEntries support expansion portals while honoring approved-only filter', () => {
  assert.equal(buildStaticRoutePath('evidence_hub', undefined, undefined, 'tr'), '/kanit-merkezi');
  assert.equal(buildStaticRoutePath('evidence_hub', undefined, undefined, 'en'), '/en/evidence-hub');
  assert.equal(
    buildStaticRoutePath('prescribing_assistant', undefined, 'lithium', 'en'),
    '/en/prescribing-assistant?drug=lithium'
  );
  assert.equal(
    buildStaticRoutePath('medcalc_hub', undefined, 'ckd-epi-2021-egfr', 'tr'),
    '/klinik/hesaplayicilar/ckd-epi-2021-egfr'
  );
  assert.equal(
    buildStaticRoutePath('lab_atlas', undefined, 'ferritin', 'en'),
    '/en/clinical/laboratory/ferritin'
  );
  assert.equal(
    buildStaticRoutePath('medpsych_nexus', undefined, 'hipotiroidi', 'tr'),
    '/klinik/sistemik-tip/hipotiroidi'
  );

  // Pending expansion records must not surface through approved-only searchFilter
  const sample = [
    {
      id: 'medcalc-ckd-epi-2021',
      title: 'CKD-EPI 2021 eGFR',
      sub: 'Pending clinical review calculator',
      portal: 'medcalc_hub' as const,
      targetId: 'ckd-epi-2021-egfr',
      terms: 'egfr ckd epi',
      approved: false,
      reviewStatus: 'pending_physician_review'
    },
    {
      id: 'hub-prescribing-assistant',
      title: 'Prescribing Assistant — Organ Function & Safety',
      sub: 'Renal, Hepatic, Cardiac safety across 159 psychotropics',
      portal: 'prescribing_assistant' as const,
      terms: 'prescribing assistant renal egfr',
      approved: true,
      reviewStatus: 'approved'
    }
  ];
  const approvedHits = filterAndRankSearchEntries(sample, 'egfr', 'en', INTERNAL_SEARCH_SYNONYM_MAP);
  assert.equal(approvedHits.length, 1);
  assert.equal(approvedHits[0].path, '/en/prescribing-assistant');
});

test('Symptom-to-condition, disorder, and medication contextual links resolve to valid platform routes', () => {
  const allContextual = [
    ...getContextualRelatedLinksForSymptom('anhedoni-nedir', 'tr'),
    ...getContextualRelatedLinksForSymptom('anhedoni-nedir', 'en'),
    ...getContextualRelatedLinksForSymptom('beyin-sisi', 'en'),
    ...getContextualRelatedLinksForDisorder('mdd', 'tr'),
    ...getContextualRelatedLinksForDisorder('bipolar', 'en'),
    ...getContextualRelatedLinksForMedication('lithium', 'tr'),
    ...getContextualRelatedLinksForMedication('clozapine', 'en')
  ];
  assert.ok(allContextual.length >= 20);
  for (const link of allContextual) {
    assert.ok(link.label.length > 0);
    const cleanPath = link.href.split('?')[0];
    const resolved = resolveRouteFromPath(cleanPath);
    assert.ok(resolved !== null, `Contextual semantic link failed route resolution: ${link.href}`);
  }
});

test('Offline Search Console CSV/JSON importer parses rows, detects low-CTR opportunities, and flags multi-page conflicts', () => {
  const csv = [
    'Query,Page,Country,Device,Clicks,Impressions,CTR,Position',
    'ferritin dusuklugu ne anlama gelir,https://trpsikiyatri.com/klinik/laboratuvar/ferritin,tur,MOBILE,4,420,0.95%,6.2',
    'what is anhedonia,https://trpsikiyatri.com/en/everyone/symptoms/what-is-anhedonia,usa,DESKTOP,18,650,2.77%,5.1',
    'what is anhedonia,https://trpsikiyatri.com/en/clinical/disorders/mdd,usa,DESKTOP,5,190,2.63%,11.4'
  ].join('\n');

  const csvRows = parseGscCsv(csv);
  assert.equal(csvRows.length, 3);

  const jsonRows = parseGscJson(
    JSON.stringify([
      {
        query: 'homa-ir hesaplama',
        page: 'https://trpsikiyatri.com/klinik/hesaplayicilar/homa-ir',
        country: 'tur',
        clicks: 2,
        impressions: 240,
        ctr: 0.0083,
        position: 8.5
      }
    ])
  );
  assert.equal(jsonRows.length, 1);

  const summary = analyzeGscRows([...csvRows, ...jsonRows], new Set(['anhedonia']));
  assert.equal(summary.measuredDemandAvailable, true);
  assert.equal(summary.totalRowsParsed, 4);
  assert.ok(summary.highImpressionLowCtrOpportunities.length >= 1);
  assert.ok(summary.multiPageCannibalizationConflicts.some(c => c.query === 'what is anhedonia'));
  assert.equal(summary.uncoveredQueryIntents.some(u => u.query === 'homa-ir hesaplama'), true);
});

test('Generated public/seo-routes.json preserves all 2134 indexable routes with zero content noindex', () => {
  const seoRoutesPath = path.resolve(ROOT, 'public/seo-routes.json');
  if (!fs.existsSync(seoRoutesPath)) return;
  const payload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8')) as {
    counts: { indexableTotal: number; noIndexTotal: number };
    routes: Record<string, { canonicalUrl: string }>;
    noIndexRoutes: Record<string, unknown>;
  };
  assert.ok(payload.counts.indexableTotal >= 2134);
  assert.equal(payload.counts.noIndexTotal, 0);
  assert.equal(Object.keys(payload.noIndexRoutes).length, 0);
  assert.ok(Object.values(payload.routes).every(r => r.canonicalUrl.startsWith(`${PRODUCTION_DOMAIN}/`)));
});
