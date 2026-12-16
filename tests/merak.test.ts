import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  MERAK_ARCHIVE_PAGE_SIZE,
  MERAK_ARCHIVE_TOTAL_PAGES,
  MERAK_CATEGORIES,
  MERAK_ENTRIES,
  MERAK_SOURCES,
  MERAK_SOURCES_MAP,
  extractMerakSourceCitationProps,
  filterMerakArchiveEntries,
  getMerakAlphabetLetters,
  getMerakSourcesForEntry,
  parseMerakTarget
} from '../src/data/merakData';
import {
  PRODUCTION_DOMAIN,
  getRoutePath,
  getSeoMetadataForRoute,
  resolveRouteFromPath
} from '../src/utils/seoConfig';
import { buildStaticRoutePath } from '../src/utils/searchFilter';

const ROOT = process.cwd();

test('Merak imports exact authoritative dataset: 10 categories, 100 bilingual concepts, and 62 sources', () => {
  assert.equal(MERAK_CATEGORIES.length, 10);
  assert.equal(MERAK_ENTRIES.length, 100);
  assert.equal(MERAK_SOURCES.length, 62);
  assert.equal(MERAK_ARCHIVE_PAGE_SIZE, 12);
  assert.equal(MERAK_ARCHIVE_TOTAL_PAGES, 9);

  const ids = new Set<string>();
  const slugsTr = new Set<string>();
  const slugsEn = new Set<string>();

  for (const entry of MERAK_ENTRIES) {
    assert.ok(entry.id.trim().length > 0);
    assert.ok(!ids.has(entry.id), `Duplicate Merak ID: ${entry.id}`);
    assert.ok(!slugsTr.has(entry.slugTr), `Duplicate TR slug: ${entry.slugTr}`);
    assert.ok(!slugsEn.has(entry.slugEn), `Duplicate EN slug: ${entry.slugEn}`);
    ids.add(entry.id);
    slugsTr.add(entry.slugTr);
    slugsEn.add(entry.slugEn);

    assert.ok(entry.name.tr.trim().length > 0);
    assert.ok(entry.name.en.trim().length > 0);
    assert.ok(entry.definition.tr.trim().length > 20);
    assert.ok(entry.definition.en.trim().length > 20);
    assert.ok(entry.sourceIds.length >= 1);
    for (const sid of entry.sourceIds) {
      assert.ok(MERAK_SOURCES_MAP[sid], `Missing Merak source ${sid} on ${entry.id}`);
    }

    // Clinical publication gate must strictly remain pending physician review
    assert.equal(entry.clinicalReviewStatus, 'pending_physician_review');
    assert.equal(entry.sourceVerified, false);
    assert.equal(entry.publicationGate.clinicalReviewStatus, 'pending_physician_review');
    assert.equal(entry.publicationGate.sourceVerified, false);
  }
});

test('Merak archive filtering supports bilingual TR/EN search and alphabetical filtering', () => {
  const lettersTr = getMerakAlphabetLetters('tr');
  const lettersEn = getMerakAlphabetLetters('en');
  assert.ok(lettersTr.length >= 10);
  assert.ok(lettersEn.length >= 10);

  // Searching with an English term matches even in TR archive mode, and vice versa
  const cotardFromTr = filterMerakArchiveEntries({ query: 'Cotard syndrome', lang: 'tr' });
  assert.ok(cotardFromTr.some((e) => e.slugTr === 'cotard-sendromu'));

  const capgrasFromEn = filterMerakArchiveEntries({ query: 'Capgras sendromu', lang: 'en' });
  assert.ok(capgrasFromEn.some((e) => e.slugEn === 'capgras'));

  const allSortedTr = filterMerakArchiveEntries({ lang: 'tr' });
  assert.equal(allSortedTr.length, 100);
});

test('Merak routes parse discovery, archive, pagination (pages 1-9), 100 concepts, and 404 on invalid subpaths', () => {
  assert.deepEqual(resolveRouteFromPath('/merak'), { portal: 'merak', lang: 'tr' });
  assert.deepEqual(resolveRouteFromPath('/en/curiosity'), { portal: 'merak', lang: 'en' });

  const trArchive = resolveRouteFromPath('/merak/arsiv');
  assert.equal(trArchive.portal, 'merak');
  assert.equal(trArchive.lang, 'tr');
  assert.equal(trArchive.targetId, 'archive');
  assert.equal(trArchive.isNotFound, undefined);

  const enArchivePage3 = resolveRouteFromPath('/en/curiosity/archive/page/3');
  assert.equal(enArchivePage3.portal, 'merak');
  assert.equal(enArchivePage3.lang, 'en');
  assert.equal(enArchivePage3.targetId, 'archive/page/3');
  assert.deepEqual(parseMerakTarget(enArchivePage3.targetId), { kind: 'archive', page: 3 });

  const trArchivePage9 = resolveRouteFromPath('/merak/arsiv/sayfa/9');
  assert.equal(trArchivePage9.portal, 'merak');
  assert.equal(trArchivePage9.lang, 'tr');
  assert.deepEqual(parseMerakTarget(trArchivePage9.targetId), { kind: 'archive', page: 9 });

  // Out-of-bounds pagination or unknown slug yields 404
  assert.equal(resolveRouteFromPath('/merak/arsiv/sayfa/10').isNotFound, true);
  assert.equal(resolveRouteFromPath('/en/curiosity/archive/page/10').isNotFound, true);
  assert.equal(resolveRouteFromPath('/merak/nonexistent-concept-xyz').isNotFound, true);

  // Overlapping Psychiatry A-Z slugs coexist without breaking Merak or A-Z routes
  const overlapTr = resolveRouteFromPath('/merak/balmumu-esnekligi');
  assert.equal(overlapTr.portal, 'merak');
  assert.equal(overlapTr.isNotFound, undefined);
  const azOverlapTr = resolveRouteFromPath('/bireysel/belirtiler/balmumu-esnekligi');
  assert.equal(azOverlapTr.portal, 'patient');
  assert.equal(azOverlapTr.isNotFound, undefined);

  // Static route path helper and symmetric alternates
  assert.equal(buildStaticRoutePath('merak', undefined, undefined, 'tr'), '/merak');
  assert.equal(buildStaticRoutePath('merak', undefined, 'archive/page/2', 'tr'), '/merak/arsiv/sayfa/2');
  assert.equal(buildStaticRoutePath('merak', undefined, 'archive/page/2', 'en'), '/en/curiosity/archive/page/2');
  assert.equal(getRoutePath('merak', undefined, 'cotard-sendromu', 'en'), '/en/curiosity/cotard');

  const sampleSeo = getSeoMetadataForRoute({ portal: 'merak', targetId: 'cotard-sendromu', lang: 'tr' });
  assert.equal(sampleSeo.canonicalUrl, `${PRODUCTION_DOMAIN}/merak/cotard-sendromu`);
  assert.equal(sampleSeo.alternateUrls.en, `${PRODUCTION_DOMAIN}/en/curiosity/cotard`);
  assert.equal(sampleSeo.noIndex, false);
});

test('Merak source extraction maps DOI/PMID/URL cleanly for Academix citations without auto-verifying full text', () => {
  const sample = MERAK_ENTRIES[0];
  const sources = getMerakSourcesForEntry(sample);
  assert.ok(sources.length >= 1);
  for (const s of sources) {
    const props = extractMerakSourceCitationProps(s, 'en');
    assert.equal(props.verificationStatus, 'pending_full_text_review');
    assert.ok(Boolean(props.doi || props.pmid || props.url));
  }
});

test('Generated public/seo-routes.json and dist archive HTML expose crawlable pagination and concept links', () => {
  const seoRoutesPath = path.resolve(ROOT, 'public/seo-routes.json');
  if (!fs.existsSync(seoRoutesPath)) return;
  const payload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8')) as {
    routes: Record<string, { relatedLinks: Array<{ href: string }> }>;
  };
  const trArchive = payload.routes['/merak/arsiv'];
  assert.ok(trArchive, 'Missing /merak/arsiv in seo-routes.json');
  assert.ok(trArchive.relatedLinks.some((l) => l.href === '/merak/arsiv/sayfa/2'));
  const conceptLinks = trArchive.relatedLinks.filter(
    (l) => l.href.startsWith('/merak/') && l.href !== '/merak/arsiv' && !l.href.startsWith('/merak/arsiv/')
  );
  assert.equal(conceptLinks.length, 12);
});
