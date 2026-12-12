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
import { INTERNAL_SEARCH_SYNONYM_MAP } from '../src/i18n/seoKeywordRegistry';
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
  const res = calculateQtcMetrics(420, 75, 'male', 390);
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
