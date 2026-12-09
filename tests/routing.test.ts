import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveRouteFromPath,
  getRoutePath,
  getSeoMetadataForRoute,
  PRODUCTION_DOMAIN
} from '../src/utils/seoConfig';
import { isLegacyHashRoute } from '../src/utils/navigation';
import { SCALES_DATA } from '../src/data/scalesData';
import {
  renderStaticRouteHtml,
  buildNotFoundRouteSpec,
  escapeHtmlText,
  type SerializedSeoRoute
} from '../scripts/seoHtmlRenderer.mjs';

const ROOT = process.cwd();

test('valid TR and EN routes resolve cleanly and round-trip symmetrically', () => {
  const trCases: Array<[string, string, string | undefined, string | undefined]> = [
    ['/', 'home', undefined, undefined],
    ['/bireysel', 'patient', undefined, undefined],
    ['/bireysel/terapiler', 'patient', undefined, 'terapiler'],
    ['/bireysel/hastalik/depresyon', 'patient', undefined, 'depresyon'],
    ['/bireysel/belirtiler/psikiyatri-nedir', 'patient', undefined, 'belirtiler/psikiyatri-nedir'],
    ['/klinik', 'professional', undefined, undefined],
    ['/klinik/tanilar/mdd', 'professional', 'disorders', 'mdd'],
    ['/klinik/tedaviler/sertraline', 'professional', 'treatments', 'sertraline'],
    ['/klinik/acil/catatonia-emergency', 'professional', 'emergency', 'catatonia-emergency'],
    ['/klinik/ozel-alanlar/child-adolescent', 'professional', 'special_areas', 'child-adolescent'],
    ['/psikodinamik/makale/1', 'psychodynamic', undefined, '1'],
    ['/deneysel/sinaps', 'experimental', undefined, 'sinaps'],
    ['/kaynaklar', 'resources', undefined, undefined],
    ['/hakkinda', 'about', undefined, undefined],
    ['/iletisim', 'contact', undefined, undefined]
  ];

  for (const [pathname, portal, section, targetId] of trCases) {
    const resolved = resolveRouteFromPath(pathname);
    assert.notEqual(resolved.isNotFound, true, `Expected ${pathname} to resolve`);
    assert.equal(resolved.lang, 'tr');
    assert.equal(resolved.portal, portal);
    assert.equal(resolved.section, section);
    assert.equal(resolved.targetId, targetId);

    const enPath = getRoutePath(resolved.portal, resolved.section, resolved.targetId, 'en');
    const enResolved = resolveRouteFromPath(enPath);
    assert.notEqual(enResolved.isNotFound, true, `Expected EN mirror ${enPath} to resolve`);
    assert.equal(enResolved.lang, 'en');
    assert.equal(enResolved.portal, resolved.portal);
    assert.equal(enResolved.section, resolved.section);

    const trRoundTrip = getRoutePath(enResolved.portal, enResolved.section, enResolved.targetId, 'tr');
    assert.equal(trRoundTrip, pathname, `TR <-> EN round-trip mismatch for ${pathname}`);
  }
});

test('invalid entity IDs and extra segments return isNotFound: true', () => {
  const invalidPaths = [
    '/bilinmeyen-sayfa',
    '/en/unknown-page',
    '/hakkinda/extra',
    '/iletisim/extra',
    '/kaynaklar/extra',
    '/bireysel/terapiler/extra',
    '/bireysel/hastalik/nonexistent-slug',
    '/bireysel/belirtiler/nonexistent-slug',
    '/en/everyone/conditions/nonexistent-slug',
    '/klinik/tanilar/nonexistent',
    '/klinik/tedaviler/nonexistent',
    '/klinik/olcekler/nonexistent',
    '/klinik/acil/nonexistent',
    '/klinik/ozel-alanlar/nonexistent',
    '/klinik/tanilar/mdd/extra',
    '/klinik/tablolar/extra',
    '/en/clinical/calculators/extra',
    '/tanilar/nonexistent',
    '/tanilar/mdd/extra',
    '/deneysel/nonexistent',
    '/psikodinamik/makale/1abc',
    '/psikodinamik/0',
    '/psikodinamik/21',
    '/en/psychodynamic/article/0',
    '/en/psychodynamic/article/21'
  ];

  for (const p of invalidPaths) {
    const resolved = resolveRouteFromPath(p);
    assert.equal(resolved.isNotFound, true, `Expected ${p} to resolve as isNotFound: true`);
  }
});

test('top-level clinical shortcuts validate target entity IDs', () => {
  const validShortcut = resolveRouteFromPath('/tanilar/mdd');
  assert.notEqual(validShortcut.isNotFound, true);
  assert.equal(validShortcut.portal, 'professional');
  assert.equal(validShortcut.section, 'disorders');
  assert.equal(validShortcut.targetId, 'mdd');

  const invalidShortcut = resolveRouteFromPath('/tanilar/fake-disorder');
  assert.equal(invalidShortcut.isNotFound, true);
});

test('emergency and special-area deep links preserve exact topic IDs', () => {
  const trEm = resolveRouteFromPath('/klinik/acil/catatonia-emergency');
  assert.notEqual(trEm.isNotFound, true);
  assert.equal(trEm.targetId, 'catatonia-emergency');

  const enEm = resolveRouteFromPath('/en/clinical/emergency/catatonia-emergency');
  assert.notEqual(enEm.isNotFound, true);
  assert.equal(enEm.lang, 'en');
  assert.equal(enEm.targetId, 'catatonia-emergency');

  const enSpecial = resolveRouteFromPath('/en/clinical/special-areas/child-adolescent');
  assert.notEqual(enSpecial.isNotFound, true);
  assert.equal(enSpecial.section, 'special_areas');
  assert.equal(enSpecial.targetId, 'child-adolescent');
});

test('legacy hash router helper distinguishes SPA hashes from normal in-page anchors', () => {
  assert.equal(isLegacyHashRoute(''), false);
  assert.equal(isLegacyHashRoute('#checklist'), false);
  assert.equal(isLegacyHashRoute('#references-section'), false);
  assert.equal(isLegacyHashRoute('#/klinik/acil'), true);
  assert.equal(isLegacyHashRoute('#klinik'), true);
  assert.equal(isLegacyHashRoute('#en/clinical/disorders/mdd'), true);
});

test('404 SEO metadata sets noindex, omits canonical/alternates/jsonLd, and renderer emits unique 404 HTML', () => {
  const seo404Tr = getSeoMetadataForRoute({ portal: 'home', lang: 'tr', isNotFound: true });
  assert.equal(seo404Tr.is404, true);
  assert.equal(seo404Tr.noIndex, true);
  assert.equal(seo404Tr.canonicalUrl, '');
  assert.equal(seo404Tr.jsonLd, undefined);

  const seo404En = getSeoMetadataForRoute({ portal: 'home', lang: 'en', isNotFound: true });
  assert.equal(seo404En.is404, true);
  assert.equal(seo404En.lang, 'en');
  assert.equal(seo404En.noIndex, true);
  assert.equal(seo404En.canonicalUrl, '');

  const templateHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  const spec404 = buildNotFoundRouteSpec(PRODUCTION_DOMAIN, '/missing-page', 'en');
  const html404 = renderStaticRouteHtml(templateHtml, spec404, PRODUCTION_DOMAIN, true);

  assert.ok(html404.includes('<html lang="en"'));
  assert.ok(html404.includes('content="noindex, follow"'));
  assert.ok(html404.includes('<h1>Page Not Found (404)</h1>'));
  assert.equal(/<link\s+rel=["']canonical["']/i.test(html404), false);
  assert.equal(/<link\s+rel=["']alternate["']\s+hreflang=/i.test(html404), false);
  assert.equal(/id=["']static-seo-jsonld["']/i.test(html404), false);
});

test('every route in public/seo-routes.json resolves cleanly and non-home static HTML overrides homepage H1', () => {
  const manifestPath = path.resolve(ROOT, 'public/seo-routes.json');
  assert.equal(fs.existsSync(manifestPath), true, 'public/seo-routes.json must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as {
    routes: Record<string, SerializedSeoRoute>;
    noIndexRoutes?: Record<string, SerializedSeoRoute>;
  };

  for (const [routePath, routeSpec] of Object.entries(manifest.routes)) {
    const resolved = resolveRouteFromPath(routePath);
    assert.notEqual(resolved.isNotFound, true, `Indexable route ${routePath} resolved to 404`);
    assert.equal(resolved.lang || 'tr', routeSpec.lang, `Lang mismatch on ${routePath}`);
    const meta = getSeoMetadataForRoute(resolved);
    assert.notEqual(meta.noIndex, true, `Indexable route ${routePath} unexpectedly marked noIndex`);
  }

  for (const [routePath, routeSpec] of Object.entries(manifest.noIndexRoutes || {})) {
    const resolved = resolveRouteFromPath(routePath);
    assert.notEqual(resolved.isNotFound, true, `Noindex route ${routePath} resolved to 404`);
    const meta = getSeoMetadataForRoute(resolved);
    assert.equal(meta.noIndex, true, `Expected noIndex: true on ${routePath} (manifest=${routeSpec.noIndex})`);
  }

  // Disabled scales sanity check
  const disabledScale = SCALES_DATA.find(s => s.scoringEnabled === false);
  if (disabledScale) {
    const resolvedScale = resolveRouteFromPath(`/klinik/olcekler/${disabledScale.id}`);
    assert.notEqual(resolvedScale.isNotFound, true);
    assert.equal(getSeoMetadataForRoute(resolvedScale).noIndex, true);
  }

  // Verify prerender HTML snapshot replaces root H1 cleanly for an arbitrary EN clinical subpage
  const templateHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  const sampleRoute = manifest.routes['/en/clinical/emergency/catatonia-emergency'];
  assert.ok(sampleRoute, 'Expected emergency EN route in seo-routes.json');
  const rendered = renderStaticRouteHtml(templateHtml, sampleRoute, PRODUCTION_DOMAIN, false);
  assert.ok(rendered.includes(`<h1>${escapeHtmlText(sampleRoute.h1)}</h1>`));
  assert.equal(
    rendered.includes('<h1>TRPsikiyatri — Psikiyatriye dair güvenilir, güncel ve bilimsel bilgiler</h1>'),
    false
  );
});

test('AI visibility & production security baseline rules are present', () => {
  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  assert.ok(indexHtml.includes('rel="describedby"'), 'index.html should declare rel="describedby" for llms.txt');
  assert.ok(indexHtml.includes('href="/llms.txt"'), 'index.html should link to /llms.txt');

  const robotsTxt = fs.readFileSync(path.resolve(ROOT, 'public/robots.txt'), 'utf-8');
  assert.ok(robotsTxt.includes('Content-Signal: search=yes, ai-input=yes'));
  assert.ok(robotsTxt.includes('OAI-SearchBot'));
  assert.ok(robotsTxt.includes('Claude-SearchBot'));
  assert.ok(robotsTxt.includes('PerplexityBot'));

  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  assert.ok(htaccess.includes('Header merge Link "</llms.txt>; rel=\\"describedby\\""'));
  assert.ok(htaccess.includes('Content-Security-Policy-Report-Only'));
  assert.ok(htaccess.includes('X-Frame-Options "SAMEORIGIN"'));
  assert.ok(htaccess.includes('Cross-Origin-Opener-Policy "same-origin-allow-popups"'));
  assert.ok(htaccess.includes('(?!well-known(?:/|$))'), '.htaccess should block dotfiles except .well-known/');

  const secTxt = fs.readFileSync(path.resolve(ROOT, 'public/.well-known/security.txt'), 'utf-8');
  assert.ok(secTxt.includes('Contact: https://psikiyatri.io/iletisim'));
  assert.ok(secTxt.includes('Expires:'));

  const serverTs = fs.readFileSync(path.resolve(ROOT, 'server.ts'), 'utf-8');
  assert.ok(
    serverTs.includes('isExplicitSensitiveDotPath') && serverTs.includes('isProductionOnlyBlockedPath'),
    'server.ts must separate always-blocked secrets from production-only dotfile blocking so Vite /node_modules/.vite/ works in dev'
  );
});
