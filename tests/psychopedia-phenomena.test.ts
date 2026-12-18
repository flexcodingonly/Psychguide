import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  PHENOMENA_CATEGORIES,
  PHENOMENA_TERMS,
  resolvePhenomenaLinkedTarget,
  searchPhenomenaTerms
} from '../src/data/phenomenaData';
import { MERAK_ENTRIES } from '../src/data/merakData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { getSymptomSlug } from '../src/i18n/enSymptomsData';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../src/data/psychiatryAZ/expandedAZRouteIndex';
import { SEXUAL_HEALTH_TOPICS } from '../src/data/sexualHealthData';
import {
  getRoutePath,
  getSeoMetadataForRoute,
  isNoIndexRoute,
  resolveRouteFromPath
} from '../src/utils/seoConfig';

const ROOT = process.cwd();

test('Phenomena initial inventory has exact 8 categories and 80 unique terms matching expected counts', () => {
  assert.equal(PHENOMENA_CATEGORIES.length, 8);
  assert.equal(PHENOMENA_TERMS.length, 80);

  const uniqueIds = new Set(PHENOMENA_TERMS.map((t) => t.id));
  assert.equal(uniqueIds.size, 80);

  for (const cat of PHENOMENA_CATEGORIES) {
    const count = PHENOMENA_TERMS.filter((t) => t.categoryId === cat.id).length;
    assert.equal(
      count,
      cat.expectedCount,
      `Category ${cat.id} should have ${cat.expectedCount} terms, got ${count}`
    );
  }
});

test('Every Phenomena linkedTarget resolves to an authentic existing A-Z, Merak, or Sexual Health entry', () => {
  const merakSlugsTr = new Set(MERAK_ENTRIES.map((e) => e.slugTr));
  const merakSlugsEn = new Set(MERAK_ENTRIES.map((e) => e.slugEn));
  const azCanonicalSlugsTr = new Set(COMMON_SYMPTOMS_DATA.map((s) => s.slug));
  const azCanonicalSlugsEn = new Set(COMMON_SYMPTOMS_DATA.map((s) => getSymptomSlug(s, 'en')));
  const azExpandedSlugsTr = new Set(EXPANDED_AZ_ROUTE_META_LIST.map((m) => m.slug));
  const azExpandedSlugsEn = new Set(EXPANDED_AZ_ROUTE_META_LIST.map((m) => m.enSlug));
  const sexualTrSlugs = new Set(SEXUAL_HEALTH_TOPICS.map((t) => t.trSlug));
  const sexualEnSlugs = new Set(SEXUAL_HEALTH_TOPICS.map((t) => t.enSlug));

  for (const term of PHENOMENA_TERMS) {
    if (term.publicationStatus !== 'linked_existing') {
      assert.equal(term.linkedTarget, undefined);
      continue;
    }
    assert.ok(term.linkedTarget, `Missing linkedTarget for ${term.id}`);
    const trResolved = resolvePhenomenaLinkedTarget(term, 'tr');
    const enResolved = resolvePhenomenaLinkedTarget(term, 'en');
    assert.ok(trResolved && enResolved);

    if (term.linkedTarget.sourceCollection === 'merak') {
      assert.ok(
        merakSlugsTr.has(trResolved.targetId),
        `Invalid Merak TR slug ${trResolved.targetId} on ${term.id}`
      );
      assert.ok(
        merakSlugsEn.has(enResolved.targetId),
        `Invalid Merak EN slug ${enResolved.targetId} on ${term.id}`
      );
    } else if (term.linkedTarget.sourceCollection === 'az') {
      const trClean = trResolved.targetId.replace(/^belirtiler\//, '');
      const enClean = enResolved.targetId.replace(/^symptoms\//, '');
      assert.ok(
        azCanonicalSlugsTr.has(trClean) || azExpandedSlugsTr.has(trClean),
        `Invalid A-Z TR slug ${trClean} on ${term.id}`
      );
      assert.ok(
        azCanonicalSlugsEn.has(enClean) || azExpandedSlugsEn.has(enClean),
        `Invalid A-Z EN slug ${enClean} on ${term.id}`
      );
    } else if (term.linkedTarget.sourceCollection === 'sexual_health') {
      assert.ok(
        sexualTrSlugs.has(trResolved.targetId),
        `Invalid Sexual Health TR slug ${trResolved.targetId} on ${term.id}`
      );
      assert.ok(
        sexualEnSlugs.has(enResolved.targetId),
        `Invalid Sexual Health EN slug ${enResolved.targetId} on ${term.id}`
      );
    }
  }
});

test('searchPhenomenaTerms filters by category, query, and sorts alphabetically', () => {
  const sleep = searchPhenomenaTerms('', 'sleep-phenomena', 'en', 'asc');
  assert.equal(sleep.length, 8);
  assert.ok(sleep[0].nameEn.localeCompare(sleep[1].nameEn, 'en-US') <= 0);

  const reverse = searchPhenomenaTerms('', 'sleep-phenomena', 'en', 'desc');
  assert.equal(reverse.length, 8);
  assert.ok(reverse[0].nameEn.localeCompare(reverse[1].nameEn, 'en-US') >= 0);

  const hit = searchPhenomenaTerms('brain zaps', 'ALL', 'en', 'asc');
  assert.equal(hit.length, 1);
  assert.equal(hit[0].id, 'discontinuation-sensory-shocks');
});

test('Psychopedia & Phenomena routes resolve bilingually as indexable while invalid Phenomena slugs return 404', () => {
  assert.equal(getRoutePath('psychopedia', undefined, undefined, 'tr'), '/psychopedia');
  assert.equal(getRoutePath('psychopedia', undefined, undefined, 'en'), '/en/psychopedia');
  assert.equal(getRoutePath('phenomena', undefined, undefined, 'tr'), '/phenomena');
  assert.equal(getRoutePath('phenomena', undefined, undefined, 'en'), '/en/phenomena');

  assert.deepEqual(resolveRouteFromPath('/psychopedia'), { portal: 'psychopedia', lang: 'tr' });
  assert.deepEqual(resolveRouteFromPath('/en/psychopedia'), { portal: 'psychopedia', lang: 'en' });
  assert.deepEqual(resolveRouteFromPath('/phenomena'), { portal: 'phenomena', lang: 'tr' });
  assert.deepEqual(resolveRouteFromPath('/en/phenomena'), { portal: 'phenomena', lang: 'en' });
  assert.deepEqual(resolveRouteFromPath('/psychopedia/phenomena'), { portal: 'phenomena', lang: 'tr' });

  const standaloneTerms = PHENOMENA_TERMS.filter((t) => t.publicationStatus === 'inventory_only');
  assert.equal(standaloneTerms.length, 36);
  for (const term of standaloneTerms) {
    assert.deepEqual(resolveRouteFromPath(`/phenomena/${term.id}`), {
      portal: 'phenomena',
      targetId: term.id,
      lang: 'tr'
    });
    assert.deepEqual(resolveRouteFromPath(`/en/phenomena/${term.id}`), {
      portal: 'phenomena',
      targetId: term.id,
      lang: 'en'
    });
  }
  assert.equal(resolveRouteFromPath('/phenomena/nonexistent-phenomenon-slug').isNotFound, true);

  assert.equal(isNoIndexRoute({ portal: 'phenomena', lang: 'tr' }), false);
  assert.equal(isNoIndexRoute({ portal: 'phenomena', lang: 'en' }), false);
  assert.equal(getSeoMetadataForRoute({ portal: 'phenomena', lang: 'en' }).noIndex, false);

  assert.equal(isNoIndexRoute({ portal: 'merak', lang: 'tr' }), false);
  assert.equal(isNoIndexRoute({ portal: 'patient', targetId: 'belirtiler', lang: 'tr' }), false);
});

test('No "Lexicon" label appears anywhere in Psychopedia / Phenomena UI or data', () => {
  const files = [
    'src/data/phenomenaData.ts',
    'src/components/PsychopediaQuickNav.tsx',
    'src/components/PsychopediaWidget.tsx',
    'src/components/PsychopediaPortalView.tsx',
    'src/components/PhenomenaView.tsx'
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf-8');
    assert.equal(
      /\blexicon\b/i.test(content),
      false,
      `Forbidden "Lexicon" term found in ${rel}`
    );
  }
});

test('Psychopedia, Phenomena, and 36 standalone Phenomena routes are included in sitemap, seo-routes, and .htaccess without IS_PHENOMENA_NOINDEX', () => {
  const seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/seo-routes.json'), 'utf-8'));
  assert.equal(Object.keys(seoRoutes.routes).length, 2670);
  assert.equal(Object.keys(seoRoutes.noIndexRoutes || {}).length, 0);
  assert.equal(Boolean(seoRoutes.routes['/psychopedia']), true);
  assert.equal(Boolean(seoRoutes.routes['/en/psychopedia']), true);
  assert.equal(Boolean(seoRoutes.routes['/phenomena']), true);
  assert.equal(Boolean(seoRoutes.routes['/en/phenomena']), true);
  assert.equal(Boolean(seoRoutes.routes['/phenomena/ipseity-disturbance']), true);
  assert.equal(Boolean(seoRoutes.routes['/en/phenomena/ipseity-disturbance']), true);

  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf-8');
  assert.ok(sitemap.includes('/phenomena</loc>'));
  assert.ok(sitemap.includes('/phenomena/ipseity-disturbance</loc>'));

  const htaccess = fs.readFileSync(path.join(ROOT, 'public/.htaccess'), 'utf-8');
  assert.ok(htaccess.includes('psychopedia|phenomena'));
  assert.ok(htaccess.includes('RewriteRule ^psikopedi/?$ /psychopedia [R=301,L]'));
  assert.equal(htaccess.includes('IS_PHENOMENA_NOINDEX'), false);

  const serverSrc = fs.readFileSync(path.join(ROOT, 'server.ts'), 'utf-8');
  assert.ok(serverSrc.includes("resolvedAlias === '/phenomena'"));
  assert.ok(serverSrc.includes("resolvedAlias === '/psychopedia'"));

  const appSrc = fs.readFileSync(path.join(ROOT, 'src/App.tsx'), 'utf-8');
  assert.ok(appSrc.includes("!isNotFound && userMode === 'psychopedia'"));
  assert.ok(appSrc.includes("? 'pb-0 bg-[#101C2D]'"));
  assert.ok(appSrc.includes("? 'pb-0 bg-[#10292C]'"));
});
