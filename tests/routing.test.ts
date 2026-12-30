import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  resolveRouteFromPath,
  getRoutePath,
  getSeoMetadataForRoute,
  PRODUCTION_DOMAIN,
  ACTIVE_PATIENT_CONDITION_PAIRS
} from '../src/utils/seoConfig';
import { CLINICAL_COMPARISONS_DATA } from '../src/data/clinicalComparisonsData';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { PatientGuideView } from '../src/components/PatientGuideView';
import { isLegacyHashRoute } from '../src/utils/navigation';
import { SCALES_DATA } from '../src/data/scalesData';
import {
  renderStaticRouteHtml,
  renderRouteMarkdown,
  buildNotFoundRouteSpec,
  escapeHtmlText,
  type SerializedSeoRoute
} from '../scripts/seoHtmlRenderer.mjs';
import {
  DEFAULT_PRIMARY_DOMAIN,
  SECONDARY_MAIN_DOMAIN,
  getSecondaryMainDomains,
  resolveConfiguredPrimaryDomain
} from '../src/utils/domainConfig';
import { getOrganizationSameAs } from '../src/utils/socialConfig';
import {
  upsertEnvVariable,
  updateRobotsTxtDomain,
  updateIndexHtmlDomain,
  updateMcpServerCardDomain,
  updateSecurityTxtDomain
} from '../scripts/set-domain';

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
    ['/hikayemiz', 'journey', undefined, undefined],
    ['/iletisim', 'contact', undefined, undefined],
    ['/kullanim-kosullari', 'legal', undefined, undefined],
    ['/cocuk-ergen-psikiyatrisi', 'child_psychiatry', undefined, undefined],
    ['/kesfet', 'explore', undefined, undefined],
    ['/kanit-merkezi', 'evidence_hub', undefined, undefined],
    ['/receteleme-asistani', 'prescribing_assistant', undefined, undefined]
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
    '/kesfet/extra',
    '/en/explore/extra',
    '/kanit-merkezi/extra',
    '/en/evidence-hub/extra',
    '/receteleme-asistani/extra',
    '/en/prescribing-assistant/extra',
    '/hakkinda/extra',
    '/hikayemiz/extra',
    '/en/journey/extra',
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

  // Disabled scales sanity check (indexable reference page, scoring remains disabled)
  const disabledScale = SCALES_DATA.find(s => s.scoringEnabled === false);
  if (disabledScale) {
    assert.equal(disabledScale.scoringEnabled, false);
    const resolvedScale = resolveRouteFromPath(`/klinik/olcekler/${disabledScale.id}`);
    assert.notEqual(resolvedScale.isNotFound, true);
    assert.equal(getSeoMetadataForRoute(resolvedScale).noIndex, false);
  }

  // Child & Adolescent Psychiatry center and populated patient guides sanity check
  const childTrSeo = getSeoMetadataForRoute(resolveRouteFromPath('/cocuk-ergen-psikiyatrisi'));
  assert.notEqual(childTrSeo.noIndex, true);
  assert.ok(childTrSeo.title.includes('Çocuk ve Ergen Psikiyatrisi'));

  for (const guideRoute of ['/bireysel/hastalik/cocuk-dehb', '/bireysel/hastalik/borderline', '/en/everyone/condition/postpartum-psychosis']) {
    const resolvedGuide = resolveRouteFromPath(guideRoute);
    assert.notEqual(resolvedGuide.isNotFound, true, `Expected ${guideRoute} to resolve`);
    const guideSeo = getSeoMetadataForRoute(resolvedGuide);
    assert.equal(guideSeo.noIndex, false, `Expected ${guideRoute} to be indexable`);
  }

  // Standalone Expanded A–Z route (incl. Part 4B) + alias resolution + indexable parity
  const expTr = resolveRouteFromPath('/bireysel/belirtiler/hiperrefleksivite-fenomeni');
  assert.notEqual(expTr.isNotFound, true);
  assert.equal(expTr.targetId, 'belirtiler/hiperrefleksivite-fenomeni');
  const expTrSeo = getSeoMetadataForRoute(expTr);
  assert.equal(expTrSeo.noIndex, false);
  assert.equal(expTrSeo.canonicalUrl, `${PRODUCTION_DOMAIN}/bireysel/belirtiler/hiperrefleksivite-fenomeni`);
  assert.equal(expTrSeo.alternateUrls.en, `${PRODUCTION_DOMAIN}/en/everyone/symptoms/what-is-hyperreflexivity`);

  const expEn = resolveRouteFromPath('/en/everyone/symptoms/what-is-hyperreflexivity');
  assert.notEqual(expEn.isNotFound, true);
  const expEnSeo = getSeoMetadataForRoute(expEn);
  assert.equal(expEnSeo.noIndex, false);
  assert.equal(expEnSeo.alternateUrls.tr, `${PRODUCTION_DOMAIN}/bireysel/belirtiler/hiperrefleksivite-fenomeni`);

  const expAlias = resolveRouteFromPath('/bireysel/belirtiler/ekstrakampin-halusinasyon');
  assert.notEqual(expAlias.isNotFound, true);
  assert.equal(expAlias.targetId, 'belirtiler/kling-ekstrakampin-halusinasyon');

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

import { calculateLithiumDoseEstimate } from '../src/utils/lithiumCalculator';
import { sanitizeSavedItems } from '../src/utils/userPreferences';

test('AI visibility & production security baseline rules are present', () => {
  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  assert.ok(indexHtml.includes('rel="describedby"'), 'index.html should declare rel="describedby" for llms.txt');
  assert.ok(indexHtml.includes('href="/llms.txt"'), 'index.html should link to /llms.txt');
  assert.equal(indexHtml.includes('"reviewedBy"'), false, 'index.html JSON-LD must not emit unverified reviewedBy claims');
  assert.equal(/<meta\s+name=["']keywords["']/i.test(indexHtml), false, 'index.html should omit obsolete meta keywords tag');
  assert.ok(indexHtml.includes('<link rel="canonical" href="https://trpsikiyatri.com/"'), 'index.html canonical should point to https://trpsikiyatri.com/');
  const indexLdMatch = indexHtml.match(/<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
  assert.ok(indexLdMatch, 'index.html must include static-seo-jsonld');
  const indexOrg = (JSON.parse(indexLdMatch[1]) as { '@graph': Array<Record<string, unknown>> })['@graph'].find((n) => n['@type'] === 'Organization');
  assert.deepEqual(indexOrg?.sameAs, getOrganizationSameAs('https://trpsikiyatri.com'), 'index.html Organization JSON-LD should include psikiyatri.io and verified brand profiles in sameAs');
  assert.ok(indexHtml.includes('mailto:dogussonmez@trpsikiyatri.com'), 'index.html should expose official editorial email');
  assert.ok(indexHtml.includes('112 Acil Çağrı Merkezi') && indexHtml.includes('115 YEDAM') && indexHtml.includes('182 MHRS'));

  const robotsTxt = fs.readFileSync(path.resolve(ROOT, 'public/robots.txt'), 'utf-8');
  assert.equal(/^\s*Content-Signal\s*:/im.test(robotsTxt), false, 'robots.txt must not emit unsupported Content-Signal directives');
  assert.ok(robotsTxt.includes('User-agent: Googlebot'));
  assert.ok(robotsTxt.includes('User-agent: Bingbot'));
  assert.ok(robotsTxt.includes('OAI-SearchBot'));
  assert.ok(robotsTxt.includes('Claude-SearchBot'));
  assert.ok(robotsTxt.includes('Claude-User'));
  assert.ok(robotsTxt.includes('Disallow: /api/'));
  assert.ok(robotsTxt.includes('Disallow: /*?*q='));
  assert.ok(robotsTxt.includes('Disallow: /*?*search='));
  assert.ok(robotsTxt.includes('Sitemap: https://trpsikiyatri.com/sitemap.xml'));

  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  assert.ok(htaccess.includes('Header merge Link "</llms.txt>; rel=\\"describedby\\""'));
  assert.ok(htaccess.includes('Header set X-Robots-Tag "noindex, follow"'));
  assert.ok(htaccess.includes('Header always set Content-Security-Policy "'));
  assert.equal(htaccess.includes('Content-Security-Policy-Report-Only'), false);
  assert.ok(htaccess.includes('Header always set Strict-Transport-Security "max-age=31536000"'));
  assert.equal(htaccess.includes('preload'), false, 'HSTS must not emit premature preload');
  assert.ok(htaccess.includes('X-Frame-Options "SAMEORIGIN"'));
  assert.ok(htaccess.includes('Cross-Origin-Opener-Policy "same-origin-allow-popups"'));
  assert.ok(htaccess.includes('(?!well-known(?:/|$))'), '.htaccess should block dotfiles except .well-known/');
  assert.ok(htaccess.includes('seo[-_].*\\.json') && htaccess.includes('.*\\.map'), '.htaccess must block seo manifests and source maps');

  const secTxt = fs.readFileSync(path.resolve(ROOT, 'public/.well-known/security.txt'), 'utf-8');
  assert.ok(secTxt.includes('Contact: https://trpsikiyatri.com/iletisim'));
  assert.ok(secTxt.includes('Canonical: https://trpsikiyatri.com/.well-known/security.txt'));
  assert.ok(secTxt.includes('Expires:'));

  const serverTs = fs.readFileSync(path.resolve(ROOT, 'server.ts'), 'utf-8');
  assert.ok(
    serverTs.includes('isExplicitSensitiveDotPath') && serverTs.includes('isProductionOnlyBlockedPath'),
    'server.ts must separate always-blocked secrets from production-only dotfile blocking so Vite /node_modules/.vite/ works in dev'
  );
  assert.ok(
    serverTs.includes("'</llms.txt>; rel=\"describedby\", </.well-known/mcp/server-card.json>; rel=\"service-desc\"'")
  );
  assert.ok(serverTs.includes("res.setHeader('X-Robots-Tag', 'noindex, follow')"));

  const viteCfg = fs.readFileSync(path.resolve(ROOT, 'vite.config.ts'), 'utf-8');
  assert.equal(viteCfg.includes('allowedHosts: true'), false, 'vite.config.ts must use explicit allowlist rather than allowedHosts: true');
  assert.ok(viteCfg.includes('buildAllowedHosts()'));
  assert.ok(viteCfg.includes('ALLOWED_ECOSYSTEM_HOSTS'));

  const mcpCardRaw = fs.readFileSync(path.resolve(ROOT, 'public/.well-known/mcp/server-card.json'), 'utf-8');
  const mcpCard = JSON.parse(mcpCardRaw) as { name?: string; version?: string; endpoint?: string; capabilities?: unknown };
  assert.ok(mcpCard.name && mcpCard.version && mcpCard.endpoint && mcpCard.capabilities, 'MCP server card must include SEP-1649 fields');
  assert.equal(mcpCard.endpoint, 'https://trpsikiyatri.com/mcp');
  assert.ok(indexHtml.includes('/kullanim-kosullari') && indexHtml.includes('href="tel:112"'), 'Homepage snapshot must link terms page and tel: helpline');
  assert.ok(indexHtml.includes('"PostalAddress"') && indexHtml.includes('"ContactPoint"'), 'Homepage JSON-LD Organization must include PostalAddress and ContactPoint');

  const manifest = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')) as {
    routes: Record<string, SerializedSeoRoute>;
  };
  const homeMd = renderRouteMarkdown(manifest.routes['/'], PRODUCTION_DOMAIN, false);
  assert.ok(homeMd.startsWith('# ') && homeMd.includes(`${PRODUCTION_DOMAIN}/kullanim-kosullari`));
});

test('llms.txt and llms-full.txt emit separate verified Markdown links and distinguish services cleanly', () => {
  const llmsTxt = fs.readFileSync(path.resolve(ROOT, 'public/llms.txt'), 'utf-8');
  const llmsFull = fs.readFileSync(path.resolve(ROOT, 'public/llms-full.txt'), 'utf-8');

  for (const [name, content] of [
    ['llms.txt', llmsTxt],
    ['llms-full.txt', llmsFull]
  ] as const) {
    for (const line of content.split('\n')) {
      if (line.includes('http')) {
        assert.equal(line.includes('|'), false, `${name} must not combine URLs with pipe separators: ${line}`);
      }
    }
    assert.ok(content.includes('https://trpsikiyatri.com'), `${name} should use primary canonical trpsikiyatri.com`);
    assert.ok(content.includes('https://psikiyatri.io'), `${name} should acknowledge secondary active domain psikiyatri.io`);
  }

  assert.ok(llmsFull.includes('Expanded Bilingual Route Directory'));
  assert.ok(llmsTxt.includes('112 (Turkey / EU)') && llmsTxt.includes('988 Suicide & Crisis Lifeline') && llmsTxt.includes('182 MHRS'));
});

test('semantic HTML renderer produces structured criteria tables, warnings, citations, and no disabled scale leakage', () => {
  const manifest = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')) as {
    routes: Record<string, SerializedSeoRoute>;
    noIndexRoutes: Record<string, SerializedSeoRoute>;
  };
  const templateHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');

  for (const routePath of ['/klinik/tanilar/mdd', '/en/clinical/disorders/mdd', '/klinik/tedaviler/sertraline', '/en/clinical/medications/sertraline']) {
    const route = manifest.routes[routePath];
    assert.ok(route, `Expected ${routePath} in manifest.routes`);
    const html = renderStaticRouteHtml(templateHtml, route, PRODUCTION_DOMAIN, false);
    assert.ok(html.includes('<table') && html.includes('<caption') && html.includes('<th scope="col"'), `${routePath} must render accessible tables`);
    assert.ok(html.includes('<dl') && html.includes('<dt') && html.includes('<dd'), `${routePath} must render summary definition lists`);
    assert.ok(html.includes('<ol>') || html.includes('<li>'), `${routePath} must render structured lists/citations`);
    assert.equal(html.includes('"reviewedBy"'), false, `${routePath} must not emit unverified reviewedBy JSON-LD`);
  }

  const disabledScale = SCALES_DATA.find(s => s.scoringEnabled === false);
  if (disabledScale) {
    assert.equal(disabledScale.scoringEnabled, false);
    const idxEntry = manifest.routes[`/klinik/olcekler/${disabledScale.id}`];
    assert.ok(idxEntry);
    assert.equal(idxEntry.noIndex, false);
  }
});

test('lithium calculator disables unvalidated numeric dosing while preserving validation and toxicity guardrails', () => {
  const blockedBlank = calculateLithiumDoseEstimate({
    currentDoseRaw: '',
    currentLevelRaw: '',
    targetLevel: 0.8,
    steadyStateConfirmed: false,
    troughRenalConfirmed: false,
    isEn: true
  });
  assert.equal(blockedBlank.guardrailBlocked, true);
  assert.equal(blockedBlank.rawPredicted, null);
  assert.equal(blockedBlank.predictedRounded, null);
  assert.equal(blockedBlank.doseRecommendationDisabled, true);

  const toxic = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '1.35',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true,
    isEn: true
  });
  assert.equal(toxic.toxicityGuard, true);
  assert.equal(toxic.guardrailBlocked, true);
  assert.equal(toxic.rawPredicted, null);
  assert.equal(toxic.predictedRounded, null);

  const confirmedValidInputs = calculateLithiumDoseEstimate({
    currentDoseRaw: '900',
    currentLevelRaw: '0.55',
    targetLevel: 0.8,
    steadyStateConfirmed: true,
    troughRenalConfirmed: true,
    isEn: false
  });
  assert.equal(confirmedValidInputs.inputError, null);
  assert.equal(confirmedValidInputs.toxicityGuard, false);
  assert.equal(confirmedValidInputs.guardrailBlocked, false);
  assert.equal(confirmedValidInputs.doseRecommendationDisabled, true);
  assert.equal(confirmedValidInputs.rawPredicted, null);
  assert.equal(confirmedValidInputs.predictedRounded, null);
});

test('sanitizeSavedItems rejects malformed storage payloads while preserving valid bookmarks', () => {
  assert.deepEqual(sanitizeSavedItems(null), []);
  assert.deepEqual(sanitizeSavedItems({ notAnArray: true }), []);

  const mixed = sanitizeSavedItems([
    { id: 'bad-portal', title: 'X', category: 'clinical', portal: 'evil', timestamp: 1 },
    { id: '', title: 'Missing ID', category: 'clinical', portal: 'patient', timestamp: 1 },
    'raw-string-entry',
    {
      id: 'mdd',
      title: 'Major Depressive Disorder',
      subtitle: 'DSM-5-TR',
      category: 'disorder',
      portal: 'professional',
      section: 'disorders',
      targetId: 'mdd',
      timestamp: 1700000000000
    },
    {
      id: 'mdd',
      title: 'Duplicate ignored',
      category: 'disorder',
      portal: 'professional',
      timestamp: 1700000000001
    }
  ]);

  assert.equal(mixed.length, 1);
  assert.equal(mixed[0].id, 'mdd');
  assert.equal(mixed[0].portal, 'professional');

  const exploreSaved = sanitizeSavedItems([
    { id: 'exp-1', title: 'Explore', category: 'portal', portal: 'explore', timestamp: 1700000000002 }
  ]);
  assert.equal(exploreSaved.length, 1);
  assert.equal(exploreSaved[0].portal, 'explore');
});

test('Explore dashboard /kesfet and /en/explore routes, SEO metadata, and all 13 module destinations resolve cleanly', () => {
  assert.equal(isLegacyHashRoute('#/kesfet'), true);
  assert.equal(isLegacyHashRoute('#/explore'), true);

  const trExplore = resolveRouteFromPath('/kesfet');
  const enExplore = resolveRouteFromPath('/en/explore');
  assert.equal(trExplore.portal, 'explore');
  assert.equal(trExplore.lang, 'tr');
  assert.notEqual(trExplore.isNotFound, true);
  assert.equal(enExplore.portal, 'explore');
  assert.equal(enExplore.lang, 'en');
  assert.notEqual(enExplore.isNotFound, true);

  const trSeo = getSeoMetadataForRoute(trExplore);
  const enSeo = getSeoMetadataForRoute(enExplore);
  assert.ok(trSeo.title.includes('Keşfet'));
  assert.ok(enSeo.title.includes('Explore'));
  assert.equal(trSeo.alternateUrls.en, `${PRODUCTION_DOMAIN}/en/explore`);
  assert.equal(enSeo.alternateUrls.tr, `${PRODUCTION_DOMAIN}/kesfet`);

  const activeScales = SCALES_DATA.filter((s) => s.scoringEnabled !== false).length;
  const restrictedScales = SCALES_DATA.filter((s) => s.scoringEnabled === false).length;
  assert.ok(activeScales > 0 && restrictedScales > 0);
  assert.equal(activeScales + restrictedScales, SCALES_DATA.length);

  const exploreDestinations: Array<[string, string]> = [
    [getRoutePath('patient', undefined, undefined, 'tr'), getRoutePath('patient', undefined, undefined, 'en')],
    [getRoutePath('professional', undefined, undefined, 'tr'), getRoutePath('professional', undefined, undefined, 'en')],
    [getRoutePath('psychodynamic', undefined, undefined, 'tr'), getRoutePath('psychodynamic', undefined, undefined, 'en')],
    [getRoutePath('professional', 'treatments', undefined, 'tr'), getRoutePath('professional', 'treatments', undefined, 'en')],
    [getRoutePath('patient', undefined, 'belirtiler', 'tr'), getRoutePath('patient', undefined, 'belirtiler', 'en')],
    [getRoutePath('professional', 'disorders', undefined, 'tr'), getRoutePath('professional', 'disorders', undefined, 'en')],
    [getRoutePath('patient', undefined, 'terapiler', 'tr'), getRoutePath('patient', undefined, 'terapiler', 'en')],
    [getRoutePath('professional', 'scales', undefined, 'tr'), getRoutePath('professional', 'scales', undefined, 'en')],
    [getRoutePath('professional', 'tables', undefined, 'tr'), getRoutePath('professional', 'tables', undefined, 'en')],
    [getRoutePath('professional', 'emergency', undefined, 'tr'), getRoutePath('professional', 'emergency', undefined, 'en')],
    [getRoutePath('resources', undefined, undefined, 'tr'), getRoutePath('resources', undefined, undefined, 'en')],
    [getRoutePath('experimental', undefined, undefined, 'tr'), getRoutePath('experimental', undefined, undefined, 'en')]
  ];

  for (const [trPath, enPath] of exploreDestinations) {
    assert.notEqual(resolveRouteFromPath(trPath).isNotFound, true, `Expected TR route ${trPath} to resolve`);
    assert.notEqual(resolveRouteFromPath(enPath).isNotFound, true, `Expected EN route ${enPath} to resolve`);
  }

  const manifest = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')) as {
    routes: Record<string, SerializedSeoRoute>;
  };
  assert.ok(manifest.routes['/kesfet'], 'Expected /kesfet in public/seo-routes.json');
  assert.ok(manifest.routes['/en/explore'], 'Expected /en/explore in public/seo-routes.json');
});

test('dual-domain config, set-domain.ts exact env/robots/HTML idempotency, and honest sitemap lastmod', () => {
  assert.equal(DEFAULT_PRIMARY_DOMAIN, 'https://trpsikiyatri.com');
  assert.equal(SECONDARY_MAIN_DOMAIN, 'https://psikiyatri.io');
  assert.equal(resolveConfiguredPrimaryDomain('https://psikiyatri.io/'), 'https://psikiyatri.io');
  assert.deepEqual(getSecondaryMainDomains('https://trpsikiyatri.com'), ['https://psikiyatri.io/']);
  assert.deepEqual(getSecondaryMainDomains('https://psikiyatri.io'), ['https://trpsikiyatri.com/']);

  // Exact env variable matching (no SITE_URL vs VITE_SITE_URL collision)
  const initialEnv = [
    'VITE_APP_ENV=production',
    'VITE_SITE_URL=https://psikiyatri.io',
    'CUSTOM_SITE_URL=https://keep-me.example',
    'PORT=3000'
  ].join('\n');
  const afterVite = upsertEnvVariable(initialEnv, 'VITE_SITE_URL', 'https://trpsikiyatri.com');
  const afterBoth = upsertEnvVariable(afterVite, 'SITE_URL', 'https://trpsikiyatri.com');
  assert.ok(afterBoth.includes('VITE_SITE_URL=https://trpsikiyatri.com\n'));
  assert.ok(afterBoth.includes('\nSITE_URL=https://trpsikiyatri.com\n'));
  assert.ok(afterBoth.includes('CUSTOM_SITE_URL=https://keep-me.example\n'));
  assert.equal(afterBoth, upsertEnvVariable(afterBoth, 'SITE_URL', 'https://trpsikiyatri.com'));

  // Robots.txt preservation & round-trip idempotency
  const robotsBase = fs.readFileSync(path.resolve(ROOT, 'public/robots.txt'), 'utf-8');
  const robotsSwitched = updateRobotsTxtDomain(robotsBase, 'https://psikiyatri.io');
  assert.ok(robotsSwitched.includes('User-agent: Googlebot'));
  assert.ok(robotsSwitched.includes('OAI-SearchBot'));
  assert.equal(/^\s*Content-Signal\s*:/im.test(robotsSwitched), false, 'Domain-switched robots.txt must omit unsupported Content-Signal directives');
  assert.ok(robotsSwitched.includes('Sitemap: https://psikiyatri.io/sitemap.xml'));
  const robotsFallback = updateRobotsTxtDomain('', 'https://psikiyatri.io');
  assert.equal(/^\s*Content-Signal\s*:/im.test(robotsFallback), false, 'Fallback robots.txt template must omit unsupported Content-Signal directives');
  assert.ok(robotsFallback.includes('Sitemap: https://psikiyatri.io/sitemap.xml'));
  const robotsRestored = updateRobotsTxtDomain(robotsSwitched, 'https://trpsikiyatri.com');
  assert.equal(robotsRestored, robotsBase);

  // HTML, MCP card, and security.txt round-trip idempotency
  const extractJsonLd = (html: string) => {
    const m = html.match(/<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
    assert.ok(m, 'Expected static-seo-jsonld in HTML');
    return JSON.parse(m[1]) as { '@graph': Array<Record<string, unknown>> };
  };
  const htmlBase = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  const htmlSwitched = updateIndexHtmlDomain(htmlBase, 'https://psikiyatri.io');
  assert.ok(htmlSwitched.includes('<link rel="canonical" href="https://psikiyatri.io/" />'));
  const switchedOrg = extractJsonLd(htmlSwitched)['@graph'].find((n) => n['@type'] === 'Organization');
  assert.deepEqual(switchedOrg?.sameAs, getOrganizationSameAs('https://psikiyatri.io'));

  const htmlRestored = updateIndexHtmlDomain(htmlSwitched, 'https://trpsikiyatri.com');
  assert.ok(htmlRestored.includes('<link rel="canonical" href="https://trpsikiyatri.com/" />'));
  const restoredOrg = extractJsonLd(htmlRestored)['@graph'].find((n) => n['@type'] === 'Organization');
  assert.deepEqual(restoredOrg?.sameAs, getOrganizationSameAs('https://trpsikiyatri.com'));
  assert.equal(htmlRestored, updateIndexHtmlDomain(htmlRestored, 'https://trpsikiyatri.com'));

  const mcpBase = fs.readFileSync(path.resolve(ROOT, 'public/.well-known/mcp/server-card.json'), 'utf-8');
  const mcpRoundTrip = updateMcpServerCardDomain(updateMcpServerCardDomain(mcpBase, 'https://psikiyatri.io'), 'https://trpsikiyatri.com');
  assert.equal(mcpRoundTrip, mcpBase);

  const secBase = fs.readFileSync(path.resolve(ROOT, 'public/.well-known/security.txt'), 'utf-8');
  const secRoundTrip = updateSecurityTxtDomain(updateSecurityTxtDomain(secBase, 'https://psikiyatri.io'), 'https://trpsikiyatri.com');
  assert.equal(secRoundTrip, secBase);

  // Sitemap content-hash verified lastmod & single canonical inventory check
  const sitemapXml = fs.readFileSync(path.resolve(ROOT, 'public/sitemap.xml'), 'utf-8');
  const todayIso = new Date().toISOString().split('T')[0];
  const manifestPath = path.resolve(ROOT, 'src/data/seoLastmodManifest.json');
  assert.equal(fs.existsSync(manifestPath), true, 'src/data/seoLastmodManifest.json must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as Record<string, { hash: string; lastmod?: string }>;
  const locCount = (sitemapXml.match(/<loc>/g) || []).length;
  const todayMatches = (sitemapXml.match(new RegExp(`<lastmod>${todayIso}</lastmod>`, 'g')) || []).length;
  assert.ok(locCount > 0);
  assert.ok(todayMatches < locCount, `sitemap.xml must never bulk-stamp all ${locCount} URLs with ${todayIso}`);
  for (const entry of Object.values(manifest)) {
    if (entry.lastmod !== undefined) {
      assert.ok(entry.lastmod >= '2020-01-01' && entry.lastmod <= todayIso, `Invalid or future lastmod in manifest: ${entry.lastmod}`);
    }
  }
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/sitemap-trpsikiyatri.xml')), false, 'competing sitemap-trpsikiyatri.xml must not exist');
});

test('reconcileSeoLastmodManifest preserves unchanged dates, updates modified routes, omits untracked recovery baselines, and rejects future dates', async () => {
  const { reconcileSeoLastmodManifest, computeRouteContentHash, computeClinicalContentHash, isValidPastOrPresentIsoDate } = await import(
    '../scripts/seoLastmodHelper'
  );
  assert.equal(isValidPastOrPresentIsoDate('2099-01-01', '2026-12-12'), false);
  assert.equal(isValidPastOrPresentIsoDate('2026-02-30', '2026-12-12'), false);
  assert.equal(isValidPastOrPresentIsoDate('2026-12-10', '2026-12-12'), true);

  const unchangedRoute = {
    path: '/unchanged',
    title: 'A',
    description: 'B',
    h1: 'C',
    lead: 'D',
    bullets: ['E'],
    relatedLinks: [],
    noIndex: false,
    canonicalUrl: 'https://trpsikiyatri.com/unchanged'
  };
  const modifiedRoute = {
    ...unchangedRoute,
    path: '/modified',
    lead: 'Updated lead',
    canonicalUrl: 'https://trpsikiyatri.com/modified'
  };
  const futureDateRoute = {
    ...unchangedRoute,
    path: '/future-scrub',
    canonicalUrl: 'https://trpsikiyatri.com/future-scrub'
  };
  const brandNewRoute = {
    ...unchangedRoute,
    path: '/new-route',
    canonicalUrl: 'https://trpsikiyatri.com/new-route'
  };

  const metaOnlyEditedRoute = {
    ...unchangedRoute,
    path: '/meta-only',
    title: 'Refreshed SEO Title Only',
    description: 'Refreshed meta description only',
    canonicalUrl: 'https://trpsikiyatri.com/meta-only'
  };

  const result = reconcileSeoLastmodManifest({
    currentRoutes: [unchangedRoute, modifiedRoute, futureDateRoute, brandNewRoute, metaOnlyEditedRoute],
    existingManifest: {
      '/unchanged': { hash: computeRouteContentHash(unchangedRoute), lastmod: '2026-11-15' },
      '/modified': { hash: 'old-hash', lastmod: '2026-10-01' },
      '/future-scrub': { hash: computeRouteContentHash(futureDateRoute), lastmod: '2099-05-01' },
      '/meta-only': {
        hash: 'older-meta-hash',
        clinicalHash: computeClinicalContentHash({ ...unchangedRoute, path: '/meta-only', canonicalUrl: 'https://trpsikiyatri.com/meta-only' }),
        lastmod: '2026-11-20'
      }
    },
    todayIso: '2026-12-12'
  });

  assert.equal(result.manifest['/unchanged']?.lastmod, '2026-11-15');
  assert.equal(result.manifest['/modified']?.lastmod, '2026-12-12');
  assert.equal(result.manifest['/meta-only']?.lastmod, '2026-11-20');
  assert.equal(result.manifest['/future-scrub']?.lastmod, undefined);
  assert.equal(result.manifest['/new-route']?.lastmod, '2026-12-12');
  assert.equal(result.stats.scrubbedInvalid, 1);

  const indexNowSrc = fs.readFileSync(path.resolve(ROOT, 'scripts/submit-indexnow.ts'), 'utf-8');
  assert.match(indexNowSrc, /clinicalHash/);
  assert.match(indexNowSrc, /lead/);
  assert.match(indexNowSrc, /bullets/);

  const recovered = reconcileSeoLastmodManifest({
    currentRoutes: [unchangedRoute, modifiedRoute],
    existingManifest: {},
    todayIso: '2026-12-12'
  });
  assert.equal(recovered.manifest['/unchanged']?.lastmod, undefined);
  assert.equal(recovered.manifest['/modified']?.lastmod, undefined);
  assert.equal(recovered.stats.omittedUndated, 2);
});

test('all clinical comparison canonical links resolve cleanly in TR and EN', () => {
  for (const comp of CLINICAL_COMPARISONS_DATA) {
    const trResolved = resolveRouteFromPath(comp.canonicalTargetTr);
    assert.notEqual(
      trResolved.isNotFound,
      true,
      `Broken canonicalTargetTr for ${comp.id}: ${comp.canonicalTargetTr}`
    );
    const enResolved = resolveRouteFromPath(comp.canonicalTargetEn);
    assert.notEqual(
      enResolved.isNotFound,
      true,
      `Broken canonicalTargetEn for ${comp.id}: ${comp.canonicalTargetEn}`
    );
    assert.equal(enResolved.lang, 'en');
  }
});

test('PatientGuideView renders cleanly in TR and EN across all tabs and all 30 conditions', () => {
  const noop = () => {};
  const targets = [
    undefined,
    'hastaliklar',
    'conditions',
    'belirtiler',
    'symptoms',
    'terapiler',
    'therapies',
    'ilaclar-sss',
    'medications-faq',
    'yaklasimlar-ve-bilgiler',
    'facts-myths',
    'acil-durumlar',
    'emergency',
    ...ACTIVE_PATIENT_CONDITION_PAIRS.flatMap((pair) => [pair.tr, pair.en])
  ];

  for (const lang of ['tr', 'en'] as const) {
    for (const target of targets) {
      const html = renderToStaticMarkup(
        React.createElement(
          LanguageProvider,
          { lang, setLanguage: noop, children: null },
          React.createElement(PatientGuideView, {
            initialTarget: target,
            onSwitchToProfessional: noop,
            onOpenClinicalDisorder: noop,
            onOpenExperimentalLab: noop,
            onOpenPsychodynamic: noop,
            onNavigateHome: noop
          })
        )
      );
      assert.ok(html.length > 200, `Expected non-empty HTML for ${lang} target=${target}`);
      const hrefs = [...html.matchAll(/href="([^"]+)"/g)]
        .map((m) => m[1])
        .filter((h) => h.startsWith('/'));
      for (const href of hrefs) {
        assert.notEqual(
          resolveRouteFromPath(href).isNotFound,
          true,
          `Broken internal link in PatientGuideView (${lang}, target=${target}): ${href}`
        );
      }
    }
  }
});

test('EvidenceHubView and PrescribingAssistantView render cleanly in TR/EN with verified guardrails and zero green safety pills', async () => {
  const { EvidenceHubView } = await import('../src/components/EvidenceHubView');
  const { PrescribingAssistantView } = await import('../src/components/PrescribingAssistantView');
  const {
    getOrganPrescribingProfile,
    searchPrescribingMedications,
    UNVERIFIED_ORGAN_NOTICE,
    VERIFIED_REGULATORY_UPDATES,
    EVIDENCE_SUMMARY_CARDS
  } = await import('../src/data/prescribingEvidenceAdapter');
  const { MEDICATIONS_DATA } = await import('../src/data/medicationsData');

  assert.ok(VERIFIED_REGULATORY_UPDATES.length >= 6);
  assert.ok(EVIDENCE_SUMMARY_CARDS.length >= 6);

  // Search covers all 159 monographs including Turkish normalization
  assert.equal(searchPrescribingMedications('', 'all').length, MEDICATIONS_DATA.length);
  assert.ok(searchPrescribingMedications('lityum', 'all').some((m) => m.id === 'lithium'));
  assert.ok(searchPrescribingMedications('klozapin', 'all').some((m) => m.id === 'clozapine'));

  // Unverified medication organ profile never fabricates data
  const unverifiedMed = MEDICATIONS_DATA.find((m) => !getOrganPrescribingProfile(m.id, 'renal').hasVerifiedData);
  assert.ok(unverifiedMed, 'Expected at least one medication without verified renal data to test guardrail');

  const noop = () => {};
  const evidenceModules = [
    'guidelines',
    'guideline_compare',
    'research_library',
    'regulatory_updates',
    'evidence_summaries',
    'reference_library'
  ] as const;

  for (const lang of ['tr', 'en'] as const) {
    for (const mod of evidenceModules) {
      const evHtml = renderToStaticMarkup(
        React.createElement(
          LanguageProvider,
          { lang, setLanguage: noop, children: null },
          React.createElement(EvidenceHubView, {
            initialModule: mod,
            onNavigatePortal: noop,
            onOpenPrescribingMedication: noop
          })
        )
      );
      assert.ok(evHtml.includes('Evidence Hub'), `Expected Evidence Hub header in ${lang}/${mod}`);
      assert.equal(/emerald|bg-green-|text-green-|#10b981|#16a34a/i.test(evHtml), false);
    }

    const prescVerifiedHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(PrescribingAssistantView, {
          initialMedicationId: 'lithium',
          onNavigatePortal: noop,
          onOpenClinicalTool: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.ok(prescVerifiedHtml.includes('Renal'));
    assert.ok(prescVerifiedHtml.includes('Hepatic'));
    assert.ok(prescVerifiedHtml.includes('Cardiac'));
    assert.equal(/emerald|bg-green-|text-green-|#10b981|#16a34a/i.test(prescVerifiedHtml), false);

    if (unverifiedMed) {
      const prescUnverifiedHtml = renderToStaticMarkup(
        React.createElement(
          LanguageProvider,
          { lang, setLanguage: noop, children: null },
          React.createElement(PrescribingAssistantView, {
            initialMedicationId: unverifiedMed.id,
            onNavigatePortal: noop,
            onOpenClinicalTool: noop,
            onOpenEvidenceHub: noop
          })
        )
      );
      assert.ok(
        prescUnverifiedHtml.includes(UNVERIFIED_ORGAN_NOTICE[lang]),
        `Expected unverified organ notice in ${lang} for ${unverifiedMed.id}`
      );
    }
  }

  const manifest = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')) as {
    routes: Record<string, SerializedSeoRoute>;
  };
  for (const p of ['/kanit-merkezi', '/en/evidence-hub', '/receteleme-asistani', '/en/prescribing-assistant']) {
    assert.ok(manifest.routes[p], `Expected ${p} in public/seo-routes.json`);
  }
});


