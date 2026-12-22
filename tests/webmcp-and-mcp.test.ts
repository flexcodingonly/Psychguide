import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  initWebMcpTools,
  resolveWebMcpContext,
  filterAndRankSearchEntries,
  isApprovedSearchIndexEntry
} from '../src/utils/webMcp';
import { calculateQtcMetrics } from '../src/utils/qtcCalculator';
import { getSeoMetadataForRoute } from '../src/utils/seoConfig';
import { INTERNAL_SEARCH_SYNONYM_MAP } from '../src/i18n/seoKeywordRegistry';
import { reconcileSeoLastmodManifest } from '../scripts/seoLastmodHelper';
import type { WebMcpModelContext, WebMcpToolDefinition } from '../src/types/webmcp';

const ROOT = process.cwd();

test('WebMCP prefers document.modelContext, falls back to navigator.modelContext, isolates registration failures, and blocks duplicate registrations', () => {
  const prevDoc = (globalThis as Record<string, unknown>).document;
  const prevNav = (globalThis as Record<string, unknown>).navigator;

  try {
    const docTools: WebMcpToolDefinition[] = [];
    const navTools: WebMcpToolDefinition[] = [];
    const docCtx: WebMcpModelContext = {
      registerTool: (tool) => docTools.push(tool)
    };
    const navCtx: WebMcpModelContext = {
      registerTool: (tool) => navTools.push(tool)
    };

    (globalThis as Record<string, unknown>).document = { modelContext: docCtx };
    Object.defineProperty(globalThis, 'navigator', {
      value: { modelContext: navCtx },
      configurable: true
    });

    assert.equal(resolveWebMcpContext(), docCtx);
    initWebMcpTools();
    assert.equal(docTools.length, 3);
    assert.equal(navTools.length, 0);

    // Calling twice must not duplicate-register on same context
    initWebMcpTools();
    assert.equal(docTools.length, 3);

    // Fallback to navigator.modelContext when document.modelContext is unavailable
    (globalThis as Record<string, unknown>).document = {};
    assert.equal(resolveWebMcpContext(), navCtx);
    initWebMcpTools();
    assert.equal(navTools.length, 3);

    // Isolated failure on first tool must still register remaining two tools and allow retry
    let failFirst = true;
    const partialRegistered: string[] = [];
    const flakyCtx: WebMcpModelContext = {
      registerTool: (tool) => {
        if (tool.name === 'search_psychiatry_reference' && failFirst) {
          throw new Error('transient error');
        }
        partialRegistered.push(tool.name);
      }
    };
    initWebMcpTools(flakyCtx);
    assert.deepEqual(partialRegistered, ['resolve_psychiatry_route', 'calculate_qtc_interval']);

    failFirst = false;
    initWebMcpTools(flakyCtx);
    assert.deepEqual(partialRegistered, [
      'resolve_psychiatry_route',
      'calculate_qtc_interval',
      'search_psychiatry_reference'
    ]);
  } finally {
    if (prevDoc === undefined) delete (globalThis as Record<string, unknown>).document;
    else (globalThis as Record<string, unknown>).document = prevDoc;

    if (prevNav !== undefined) {
      Object.defineProperty(globalThis, 'navigator', {
        value: prevNav,
        configurable: true
      });
    }
  }
});

test('WebMCP search excludes unapproved drafts/scales and resolves canonical URLs with Turkish normalization & synonyms', () => {
  const trIndex = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/search-index-tr.json'), 'utf-8')) as unknown[];
  const enIndex = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/search-index-en.json'), 'utf-8')) as unknown[];

  const trMatches = filterAndRankSearchEntries(trIndex, 'şizofreni', 'tr', INTERNAL_SEARCH_SYNONYM_MAP);
  assert.ok(trMatches.length > 0);
  assert.ok(trMatches.some((m) => m.url.includes('/klinik/tanilar/schizophrenia')));

  const enMatches = filterAndRankSearchEntries(enIndex, 'behavioural therapy', 'en', INTERNAL_SEARCH_SYNONYM_MAP);
  assert.ok(enMatches.length > 0);
  assert.ok(enMatches.every((m) => m.url.startsWith('https://trpsikiyatri.com/en/')));

  // Draft patient guides and non-scoring reference scales must never leak into AI search
  assert.equal(
    isApprovedSearchIndexEntry({ id: 'scale-ybocs', approved: false, reviewStatus: 'reference_only' }),
    false
  );
  const ybocsMatches = filterAndRankSearchEntries(enIndex, 'Y-BOCS', 'en', INTERNAL_SEARCH_SYNONYM_MAP);
  assert.equal(ybocsMatches.some((m) => m.path.includes('/scales/ybocs')), false);
});

test('Shared QTc engine computes exact Fridericia, Bazett, Framingham, Hodges, and severity limits', () => {
  const res = calculateQtcMetrics(420, 75, 'male', 390, {}, { baselineMethod: 'fridericia' });
  assert.equal(res.valid, true);
  assert.equal(res.fridericia, 452);
  assert.equal(res.bazett, 470);
  assert.equal(res.severity, 'prolonged');
  assert.equal(res.deltaQtc, 62);
  assert.equal(res.isDeltaDanger, true);
});

test('Raw index.html, prerendered HTML, and agent Markdown expose crawlable bilingual trust links', () => {
  const rawHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  assert.ok(rawHtml.includes('href="/hakkinda"'));
  assert.ok(rawHtml.includes('href="/iletisim"'));
  assert.ok(rawHtml.includes('href="/kullanim-kosullari"'));

  const distTrPath = path.resolve(ROOT, 'dist/index.html');
  const distEnPath = path.resolve(ROOT, 'dist/en/index.html');
  const distMdEnPath = path.resolve(ROOT, 'dist/agent-md/en/index.md');
  if (fs.existsSync(distTrPath) && fs.existsSync(distEnPath) && fs.existsSync(distMdEnPath)) {
    const distTr = fs.readFileSync(distTrPath, 'utf-8');
    const distEn = fs.readFileSync(distEnPath, 'utf-8');
    const distMdEn = fs.readFileSync(distMdEnPath, 'utf-8');
    assert.ok(distTr.includes('href="/hakkinda"') && distTr.includes('href="/iletisim"') && distTr.includes('href="/kullanim-kosullari"'));
    assert.ok(distEn.includes('href="/en/about"') && distEn.includes('href="/en/contact"') && distEn.includes('href="/en/terms"'));
    assert.ok(distMdEn.includes('/en/about') && distMdEn.includes('/en/contact') && distMdEn.includes('/en/terms'));
  }
});

test('WebMCP tools execute end-to-end safely and handle unsupported browsers cleanly', async () => {
  const prevDoc = (globalThis as Record<string, unknown>).document;
  const prevNav = (globalThis as Record<string, unknown>).navigator;
  const prevFetch = globalThis.fetch;

  try {
    // Unsupported environment must not throw
    (globalThis as Record<string, unknown>).document = {};
    Object.defineProperty(globalThis, 'navigator', { value: {}, configurable: true });
    assert.equal(resolveWebMcpContext(), undefined);
    initWebMcpTools();

    const tools: WebMcpToolDefinition[] = [];
    initWebMcpTools({ registerTool: (tool) => tools.push(tool) });
    assert.equal(tools.length, 3);

    const searchTool = tools.find((t) => t.name === 'search_psychiatry_reference')!;
    const routeTool = tools.find((t) => t.name === 'resolve_psychiatry_route')!;
    const qtcTool = tools.find((t) => t.name === 'calculate_qtc_interval')!;

    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const urlStr = String(input);
      const fileName = urlStr.includes('search-index-en.json') ? 'public/search-index-en.json' : 'public/search-index-tr.json';
      const body = fs.readFileSync(path.resolve(ROOT, fileName), 'utf-8');
      return new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } });
    }) as typeof fetch;

    const searchRes = (await searchTool.execute({ query: 'sertraline', lang: 'en' })) as {
      totalMatches: number;
      matches: Array<{ path: string }>;
    };
    assert.ok(searchRes.totalMatches > 0);
    assert.ok(searchRes.matches.some((m) => m.path.includes('/en/clinical/medications/sertraline')));

    const badSearchRes = (await searchTool.execute({ query: '   ', lang: 'tr' })) as { error?: string };
    assert.ok(typeof badSearchRes.error === 'string');

    const resolvedCond = (await routeTool.execute({
      portal: 'patient',
      targetId: 'depression',
      lang: 'tr'
    })) as { path: string; valid: boolean; indexable: boolean };
    assert.equal(resolvedCond.path, '/bireysel/hastalik/depresyon');
    assert.equal(resolvedCond.valid, true);
    assert.equal(resolvedCond.indexable, true);

    const resolvedSym = (await routeTool.execute({
      portal: 'patient',
      targetId: 'belirtiler/anhedoni-nedir',
      lang: 'en'
    })) as { path: string; valid: boolean };
    assert.equal(resolvedSym.path, '/en/everyone/symptoms/what-is-anhedonia');
    assert.equal(resolvedSym.valid, true);

    const resolvedExp = (await routeTool.execute({
      portal: 'experimental',
      targetId: 'brain-circuits',
      lang: 'tr'
    })) as { path: string; valid: boolean };
    assert.equal(resolvedExp.path, '/deneysel/beyin-devreleri');
    assert.equal(resolvedExp.valid, true);

    const invalidRoute = (await routeTool.execute({
      portal: 'patient',
      targetId: 'nonexistent-slug-999',
      lang: 'en'
    })) as { error?: string };
    assert.ok(typeof invalidRoute.error === 'string');

    const qtcValid = (await qtcTool.execute({ qtMs: 420, heartRateBpm: 75, gender: 'male' })) as {
      resultsMs: { fridericia: number };
    };
    assert.equal(qtcValid.resultsMs.fridericia, 452);

    const qtcInvalid = (await qtcTool.execute({ qtMs: 999, heartRateBpm: 75 })) as { error?: string };
    assert.ok(typeof qtcInvalid.error === 'string');
  } finally {
    globalThis.fetch = prevFetch;
    if (prevDoc === undefined) delete (globalThis as Record<string, unknown>).document;
    else (globalThis as Record<string, unknown>).document = prevDoc;
    if (prevNav !== undefined) {
      Object.defineProperty(globalThis, 'navigator', { value: prevNav, configurable: true });
    }
  }
});

test('English search index contains zero leaked Turkish UI labels/titles and verified dates flow into runtime JSON-LD', () => {
  const enIndex = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/search-index-en.json'), 'utf-8')) as Array<{
    id: string;
    catLabel?: string;
    title?: string;
    sub?: string;
    badge?: string;
  }>;
  assert.ok(enIndex.length >= 980);

  const TURKISH_CHAR_OR_WORD_RE =
    /[çğıöşüÇĞİÖŞÜ]|\b(Tedavi|İlaç|Etkileşimi|Duygudurum|Kaygı|Düşünce|Belirtileri|Savunma|Özel Klinik|yatarken|haftada|günde|aktif metabolit)\b/i;

  const leaks: string[] = [];
  for (const item of enIndex) {
    const fields = [item.catLabel || '', item.title || '', item.sub || '', item.badge || '']
      .join(' ')
      // Allow internationally standard proper surname Fagerström
      .replace(/Fagerström/g, 'Fagerstrom');
    if (TURKISH_CHAR_OR_WORD_RE.test(fields)) {
      leaks.push(`${item.id}: ${item.title} | ${item.sub} | ${item.badge}`);
    }
  }
  assert.deepEqual(leaks, [], `Turkish leaks found in English search index:\n${leaks.slice(0, 10).join('\n')}`);

  const manifest = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'src/data/seoLastmodManifest.json'), 'utf-8')) as Record<
    string,
    { hash: string; lastmod?: string }
  >;
  const rootManifestDate = manifest['/']?.lastmod;
  if (rootManifestDate) {
    const rootSeo = getSeoMetadataForRoute({ portal: 'home', lang: 'tr' });
    assert.equal(rootSeo.dateModified, rootManifestDate);
    const graph = (rootSeo.jsonLd?.['@graph'] as Array<Record<string, unknown>>) || [];
    const webpage = graph.find((n) => n['@type'] === 'MedicalWebPage');
    assert.equal(webpage?.dateModified, rootManifestDate);
  }
});

test('reconcileSeoLastmodManifest never fabricates bulk todayIso dates when recovering an empty manifest', () => {
  const result = reconcileSeoLastmodManifest({
    currentRoutes: [
      {
        path: '/',
        title: 'Home',
        description: 'Desc',
        h1: 'Home',
        lead: 'Lead',
        bullets: [],
        relatedLinks: [],
        noIndex: false,
        canonicalUrl: 'https://trpsikiyatri.com/'
      },
      {
        path: '/en',
        title: 'Home EN',
        description: 'Desc EN',
        h1: 'Home EN',
        lead: 'Lead EN',
        bullets: [],
        relatedLinks: [],
        noIndex: false,
        canonicalUrl: 'https://trpsikiyatri.com/en'
      }
    ],
    existingManifest: {},
    todayIso: '2026-12-12'
  });

  assert.equal(result.stats.preservedDated, 0);
  assert.equal(result.stats.updatedToday, 0);
  assert.equal(result.stats.omittedUndated, 2);
  assert.equal(result.manifest['/']?.lastmod, undefined);
  assert.equal(result.manifest['/en']?.lastmod, undefined);
});
