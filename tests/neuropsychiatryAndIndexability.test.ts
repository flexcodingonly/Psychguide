import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { NeuropsychiatryView } from '../src/components/NeuropsychiatryView';
import {
  NEUROPSYCHIATRY_CATEGORIES,
  NEUROPSYCHIATRY_CATEGORY_MAP,
  NEUROPSYCHIATRY_TOPICS,
  NEUROPSYCHIATRY_TOPICS_BY_CATEGORY,
  resolveNeuropsychTopicRef
} from '../src/data/neuropsychiatry';
import {
  getRoutePath,
  getSeoMetadataForRoute,
  resolveRouteFromPath
} from '../src/utils/seoConfig';
import { PATIENT_GUIDE_REGISTRY } from '../src/data/publicationRegistry';
import { SCALES_DATA } from '../src/data/scalesData';

const TURKISH_DIACRITIC_RE = /[çğıöşüÇĞİÖŞÜ]/;

test('Neuropsychiatry dataset integrity: 12 categories (A-L) and 96 unique bilingual topics (8 per domain)', () => {
  assert.equal(NEUROPSYCHIATRY_CATEGORIES.length, 12);
  assert.equal(NEUROPSYCHIATRY_TOPICS.length, 96);

  const expectedIds = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const;
  assert.deepEqual(
    NEUROPSYCHIATRY_CATEGORIES.map((c) => c.id),
    expectedIds
  );

  for (const catId of expectedIds) {
    assert.ok(NEUROPSYCHIATRY_CATEGORY_MAP[catId], `Missing category ${catId}`);
    assert.equal(
      NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[catId].length,
      8,
      `Expected 8 topics in category ${catId}`
    );
  }

  const ids = new Set<string>();
  const codes = new Set<string>();
  const trSlugs = new Set<string>();
  const enSlugs = new Set<string>();

  for (const cat of NEUROPSYCHIATRY_CATEGORIES) {
    for (const enField of [cat.enSlug, cat.nameEn, cat.shortEn, cat.descriptionEn, cat.anatomicalFocusEn]) {
      assert.equal(
        TURKISH_DIACRITIC_RE.test(enField),
        false,
        `Turkish character leaked into EN field of category ${cat.id}: ${enField}`
      );
    }
  }

  for (const topic of NEUROPSYCHIATRY_TOPICS) {
    assert.ok(!ids.has(topic.id), `Duplicate topic id: ${topic.id}`);
    assert.ok(!codes.has(topic.code), `Duplicate topic code: ${topic.code}`);
    assert.ok(!trSlugs.has(topic.trSlug), `Duplicate topic trSlug: ${topic.trSlug}`);
    assert.ok(!enSlugs.has(topic.enSlug), `Duplicate topic enSlug: ${topic.enSlug}`);
    ids.add(topic.id);
    codes.add(topic.code);
    trSlugs.add(topic.trSlug);
    enSlugs.add(topic.enSlug);

    assert.ok(topic.references.length >= 2, `Expected >=2 references on ${topic.id}`);
    assert.ok(topic.crossLinks.length >= 1, `Expected >=1 crossLinks on ${topic.id}`);

    const enStrings = [
      topic.enSlug,
      topic.titleEn,
      topic.subtitleEn,
      topic.summaryEn,
      topic.neurobiologyEn,
      topic.icdDsmFramingEn,
      ...topic.clinicalFeaturesEn,
      ...topic.differentialDiagnosisEn,
      ...topic.workupAndBiomarkersEn,
      ...topic.redFlagsEn,
      ...topic.managementHierarchyEn,
      ...topic.clinicalPearlsEn,
      ...topic.crossLinks.map((cl) => cl.labelEn)
    ];

    for (const val of enStrings) {
      assert.equal(
        TURKISH_DIACRITIC_RE.test(val),
        false,
        `Turkish character leaked into EN field on topic ${topic.id}: ${val}`
      );
    }
  }
});

test('Neuropsychiatry references contain no fabricated DOIs or PMIDs and Category J respects scale copyright', () => {
  const doiRe = /10\.\d{4,}\//i;
  const pmidRe = /PMID\s*:?\s*\d{6,}/i;

  for (const topic of NEUROPSYCHIATRY_TOPICS) {
    for (const ref of topic.references) {
      assert.equal(doiRe.test(ref), false, `Unexpected DOI pattern in ${topic.id}: ${ref}`);
      assert.equal(pmidRe.test(ref), false, `Unexpected PMID pattern in ${topic.id}: ${ref}`);
    }
  }

  const forbiddenScaleItemPatterns = [
    /spell\s+world\s+backwards/i,
    /draw\s+a\s+clock/i,
    /name\s+as\s+many\s+animals/i,
    /trail\s+making\s+1-a-2-b/i,
    /100\s*-\s*7\s*=\s*93/i,
    /luria\s+fist-edge-palm\s+scoring\s+sheet/i
  ];

  for (const topic of NEUROPSYCHIATRY_TOPICS_BY_CATEGORY.J) {
    const corpus = [
      topic.titleTr,
      topic.titleEn,
      topic.summaryTr,
      topic.summaryEn,
      ...topic.clinicalFeaturesTr,
      ...topic.clinicalFeaturesEn,
      ...topic.clinicalPearlsTr,
      ...topic.clinicalPearlsEn
    ].join('\n');

    for (const pattern of forbiddenScaleItemPatterns) {
      assert.equal(
        pattern.test(corpus),
        false,
        `Potential copyrighted scale prompt leaked in Category J (${topic.id}): ${pattern}`
      );
    }
  }
});

test('Neuropsychiatry bilingual routing, HTTP 404 guard, and all cross-module crossLinks resolve cleanly', () => {
  const trHub = resolveRouteFromPath('/noropsikiyatri');
  assert.equal(trHub.portal, 'neuropsychiatry');
  assert.equal(trHub.lang, 'tr');
  assert.equal(trHub.isNotFound, undefined);

  const enHub = resolveRouteFromPath('/en/neuropsychiatry');
  assert.equal(enHub.portal, 'neuropsychiatry');
  assert.equal(enHub.lang, 'en');
  assert.equal(enHub.isNotFound, undefined);

  const tr404 = resolveRouteFromPath('/noropsikiyatri/invalid-slug-check');
  assert.equal(tr404.isNotFound, true);
  assert.equal(getSeoMetadataForRoute(tr404).is404, true);

  const en404 = resolveRouteFromPath('/en/neuropsychiatry/invalid-slug-check');
  assert.equal(en404.isNotFound, true);
  assert.equal(getSeoMetadataForRoute(en404).is404, true);

  // Sample 1 topic per category A-L for reciprocal TR/EN routing symmetry
  for (const cat of NEUROPSYCHIATRY_CATEGORIES) {
    const sample = NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[cat.id][0];
    const trPath = getRoutePath('neuropsychiatry', undefined, sample.trSlug, 'tr');
    const enPath = getRoutePath('neuropsychiatry', undefined, sample.enSlug, 'en');
    assert.equal(trPath, `/noropsikiyatri/${sample.trSlug}`);
    assert.equal(enPath, `/en/neuropsychiatry/${sample.enSlug}`);

    const resolvedTr = resolveRouteFromPath(trPath);
    const resolvedEn = resolveRouteFromPath(enPath);
    assert.equal(resolvedTr.isNotFound, undefined);
    assert.equal(resolvedEn.isNotFound, undefined);
    assert.equal(resolvedTr.portal, 'neuropsychiatry');
    assert.equal(resolvedEn.portal, 'neuropsychiatry');
    assert.equal(resolvedTr.targetId, sample.trSlug);
    assert.equal(resolvedEn.targetId, sample.enSlug);
  }

  // Every crossLink across all 96 topics must resolve to a valid non-404 route in TR and EN
  for (const topic of NEUROPSYCHIATRY_TOPICS) {
    for (const cl of topic.crossLinks) {
      for (const lang of ['tr', 'en'] as const) {
        let routePath: string;
        if (cl.portal === 'neuropsychiatry' && cl.targetId) {
          const resolvedNp = resolveNeuropsychTopicRef(cl.targetId);
          assert.ok(resolvedNp, `Unresolved Neuropsychiatry crossLink targetId "${cl.targetId}" in ${topic.id}`);
          routePath = getRoutePath(
            'neuropsychiatry',
            undefined,
            lang === 'en' ? resolvedNp.enSlug : resolvedNp.trSlug,
            lang
          );
        } else {
          routePath = getRoutePath(cl.portal, cl.section, cl.targetId, lang);
        }
        const parsed = resolveRouteFromPath(routePath);
        assert.notEqual(
          parsed.isNotFound,
          true,
          `Broken ${lang} crossLink from ${topic.id} -> ${routePath} (${cl.portal}/${cl.section ?? ''}/${cl.targetId ?? ''})`
        );
      }
    }
  }
});

test('Full indexability recovery: all patient guides and clinical scales are publishable and seo-routes has zero noIndexRoutes', () => {
  const disabledScales = SCALES_DATA.filter((s) => s.validationStatus === 'temporarily_disabled').map((s) => s.id);
  assert.deepEqual(disabledScales, [], `Unexpected temporarily_disabled scales remaining: ${disabledScales.join(', ')}`);

  const seoRoutesPath = path.resolve(process.cwd(), 'public', 'seo-routes.json');
  assert.ok(fs.existsSync(seoRoutesPath), 'public/seo-routes.json must exist after seo:generate/build');

  const payload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf8')) as {
    routes: Record<string, { path: string; noIndex?: boolean; sections?: unknown[] }>;
    noIndexRoutes: Record<string, unknown>;
  };

  assert.equal(
    Object.keys(payload.noIndexRoutes || {}).length,
    0,
    'Expected zero noIndexRoutes in public/seo-routes.json'
  );

  for (const guide of PATIENT_GUIDE_REGISTRY) {
    const trPath = getRoutePath('patient', undefined, guide.trSlug, 'tr');
    const enPath = getRoutePath('patient', undefined, guide.enSlug, 'en');
    const trRoute = payload.routes[trPath];
    const enRoute = payload.routes[enPath];
    assert.ok(trRoute, `Missing TR patient guide route for ${guide.key}: ${trPath}`);
    assert.ok(enRoute, `Missing EN patient guide route for ${guide.key}: ${enPath}`);
    assert.equal(Boolean(trRoute.noIndex), false);
    assert.equal(Boolean(enRoute.noIndex), false);
  }

  for (const scale of SCALES_DATA) {
    const trPath = getRoutePath('professional', 'scales', scale.id, 'tr');
    const enPath = getRoutePath('professional', 'scales', scale.id, 'en');
    const trRoute = payload.routes[trPath];
    const enRoute = payload.routes[enPath];
    assert.ok(trRoute, `Missing TR scale route for ${scale.id}: ${trPath}`);
    assert.ok(enRoute, `Missing EN scale route for ${scale.id}: ${enPath}`);
    assert.equal(Boolean(trRoute.noIndex), false);
    assert.equal(Boolean(enRoute.noIndex), false);
  }

  // Verify Neuropsychiatry routes (1 hub + 96 topics in TR and EN = 194 routes)
  assert.ok(payload.routes['/noropsikiyatri'], 'Missing /noropsikiyatri in seo-routes.json');
  assert.ok(payload.routes['/en/neuropsychiatry'], 'Missing /en/neuropsychiatry in seo-routes.json');

  for (const topic of NEUROPSYCHIATRY_TOPICS) {
    const trRoute = payload.routes[`/noropsikiyatri/${topic.trSlug}`];
    const enRoute = payload.routes[`/en/neuropsychiatry/${topic.enSlug}`];
    assert.ok(trRoute, `Missing TR route for ${topic.id}: /noropsikiyatri/${topic.trSlug}`);
    assert.ok(enRoute, `Missing EN route for ${topic.id}: /en/neuropsychiatry/${topic.enSlug}`);
    assert.equal(Boolean(trRoute.noIndex), false);
    assert.equal(Boolean(enRoute.noIndex), false);
    assert.ok((trRoute.sections?.length ?? 0) >= 4, `Thin prerender sections on /noropsikiyatri/${topic.trSlug}`);
    assert.ok((enRoute.sections?.length ?? 0) >= 4, `Thin prerender sections on /en/neuropsychiatry/${topic.enSlug}`);
  }
});

test('NeuropsychiatryView renders normalized light academic palette in Hub and Topic Detail modes (TR & EN)', () => {
  const sampleTopic = NEUROPSYCHIATRY_TOPICS_BY_CATEGORY.J[0];

  for (const lang of ['tr', 'en'] as const) {
    const hubHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(NeuropsychiatryView, {
          onNavigatePortal: () => {},
          onOpenConstellation: () => {}
        })
      )
    );
    assert.ok(hubHtml.includes('bg-[#34465F]'));
    assert.equal(hubHtml.includes('#0B1221'), false);
    assert.equal(hubHtml.includes('#22D3EE'), false);
    assert.equal(hubHtml.includes('#A78BFA'), false);
    assert.ok(hubHtml.includes('role="img"'));

    const detailHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(NeuropsychiatryView, {
          initialTarget: lang === 'en' ? sampleTopic.enSlug : sampleTopic.trSlug,
          onNavigatePortal: () => {},
          onOpenConstellation: () => {}
        })
      )
    );
    assert.ok(detailHtml.includes(lang === 'en' ? sampleTopic.titleEn : sampleTopic.titleTr));
    assert.ok(detailHtml.includes(lang === 'en' ? 'Evidence Lens' : 'Kanıt Merceği'));
    assert.equal(detailHtml.includes('#0B1221'), false);
    assert.equal(detailHtml.includes('#22D3EE'), false);
  }
});
