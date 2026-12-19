import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { CURATED_EN_MEDICATIONS_EXPANSION } from '../src/i18n/enMedicationsExpansion';
import {
  ADVERSE_EFFECTS_BIBLIOGRAPHY_57,
  ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES,
  findAdverseEffectArticleBySlug,
  mapConfidenceLabel
} from '../src/data/psychiatricAdverseEffectsData';
import { extractVerifiedAcademicLinks } from '../src/utils/verifiedAcademicLinks';
import { getSeoMetadataForRoute, resolveRouteFromPath } from '../src/utils/seoConfig';

const ROOT = process.cwd();

const PATCHED_MED_IDS = [
  'dextromethorphan_quinidine',
  'selegiline_transdermal',
  'thiothixene',
  'gepirone',
  'clobazam',
  'eszopiclone',
  'zaleplon',
  'dexmethylphenidate',
  'viloxazine'
] as const;

test('Task A: All 159 medications preserved and 9 guarded patches replaced DailyMed with clickable citations', () => {
  assert.equal(MEDICATIONS_DATA.length, 159);

  for (const medId of PATCHED_MED_IDS) {
    const trMed = MEDICATIONS_DATA.find((m) => m.id === medId);
    const enMed = CURATED_EN_MEDICATIONS_EXPANSION[medId];
    assert.ok(trMed, `Missing TR monograph for ${medId}`);
    assert.ok(enMed, `Missing EN monograph for ${medId}`);
    assert.ok((trMed.references?.length || 0) >= 2);
    assert.deepEqual(trMed.references, enMed.references);
    assert.equal(
      trMed.references!.some((r) => /DailyMed/i.test(r)),
      false,
      `DailyMed still present on patched ${medId}`
    );
    const links = extractVerifiedAcademicLinks(trMed.references, false, 10);
    assert.ok(links.length >= 2, `Expected clickable links for ${medId}`);
  }
});

test('Task B: 95 bibliography entries (57 baseline + 38 expansion) and 24 bilingual adverse-effect articles have zero broken sourceIds and clean EN labels', () => {
  assert.equal(Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_57).length, 57);
  const bibIds = new Set(Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL));
  assert.equal(bibIds.size, 95);
  assert.equal(PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length, 24);

  for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
    assert.ok(art.slug && art.slugEN);
    assert.ok(art.titleTR && art.titleEN);
    assert.ok(art.directAnswerTR && art.directAnswerEN);
    assert.ok(art.sectionsTR.length >= 3 && art.sectionsEN.length >= 3);
    assert.ok(art.deepSectionsTR.length >= 5 && art.deepSectionsEN.length >= 5);
    assert.ok(art.faqsTR.length >= 2 && art.faqsEN.length >= 2);
    assert.ok(art.claimMap.length >= 1);

    for (const sid of art.referenceIds) {
      assert.ok(bibIds.has(sid), `Broken referenceId ${sid} in ${art.slug}`);
    }
    for (const ds of [...art.deepSectionsTR, ...art.deepSectionsEN]) {
      for (const sid of ds.sourceIds) {
        assert.ok(bibIds.has(sid), `Broken deep section sourceId ${sid} in ${art.slug}`);
      }
    }
    for (const cm of art.claimMap) {
      assert.ok(['high', 'moderate-high', 'moderate', 'moderate-low', 'low'].includes(mapConfidenceLabel(cm.confidence, true)));
      for (const sid of cm.sourceIds) {
        assert.ok(bibIds.has(sid), `Broken claimMap sourceId ${sid} in ${art.slug}`);
      }
    }
  }

  // Legacy alias resolves cleanly to canonical article
  const aliased = findAdverseEffectArticleBySlug('levetirasetam-kepprarage-irritabilite');
  assert.equal(aliased?.slug, 'levetirasetam-keppra-ofke-irritabilite');
});

test('Task C: 24 adverse-effect routes resolve, stay indexable, and unknown sub-slugs return true 404', () => {
  const hubTr = resolveRouteFromPath('/ilaclarin-psikiyatrik-yan-etkileri');
  const hubEn = resolveRouteFromPath('/en/psychiatric-side-effects-of-medications');
  assert.equal(hubTr.portal, 'adverse_effects');
  assert.equal(hubTr.lang, 'tr');
  assert.equal(Boolean(hubTr.isNotFound), false);
  assert.equal(hubEn.portal, 'adverse_effects');
  assert.equal(hubEn.lang, 'en');
  assert.equal(Boolean(hubEn.isNotFound), false);

  const missingRoute = resolveRouteFromPath('/ilaclarin-psikiyatrik-yan-etkileri/unknown-drug-slug');
  assert.equal(missingRoute.isNotFound, true);

  const seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/seo-routes.json'), 'utf8'));
  assert.equal(seoRoutes.counts.indexableTotal, 2722);
  for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
    assert.ok(seoRoutes.routes[art.canonicalPathTR], `Missing TR route ${art.canonicalPathTR}`);
    assert.ok(seoRoutes.routes[art.canonicalPathEN], `Missing EN route ${art.canonicalPathEN}`);
    assert.equal(seoRoutes.routes[art.canonicalPathTR].noIndex, false);
    assert.equal(seoRoutes.routes[art.canonicalPathEN].noIndex, false);

    const trMeta = getSeoMetadataForRoute({ portal: 'adverse_effects', targetId: art.slug, lang: 'tr' });
    const enMeta = getSeoMetadataForRoute({ portal: 'adverse_effects', targetId: art.slugEN, lang: 'en' });
    assert.equal(trMeta.noIndex, false);
    assert.equal(enMeta.noIndex, false);
    assert.equal(trMeta.canonicalUrl, `https://trpsikiyatri.com${art.canonicalPathTR}`);
    assert.equal(enMeta.canonicalUrl, `https://trpsikiyatri.com${art.canonicalPathEN}`);
  }
});
