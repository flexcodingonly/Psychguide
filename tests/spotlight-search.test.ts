import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import {
  QuickSearchModal,
  normalizeTurkish,
  buildExpandedQueries,
  scoreQuickSearchCandidate
} from '../src/components/QuickSearchModal';
import { INTERNAL_SEARCH_SYNONYM_MAP } from '../src/i18n/seoKeywordRegistry';
import { EXPANDED_AZ_ENTRIES } from '../src/data/psychiatryAZ/expandedAZCatalog';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { SCALES_DATA } from '../src/data/scalesData';

const ROOT = process.cwd();

test('normalizeTurkish and buildExpandedQueries handle diacritics, synonyms, and UK/US variants', () => {
  assert.equal(normalizeTurkish('Şizofreni & Majör Depresyon'), 'sizofreni major depresyon');
  const enQueries = buildExpandedQueries('behavioural therapy', INTERNAL_SEARCH_SYNONYM_MAP);
  assert.ok(enQueries.includes('behavioural therapy'));
  assert.ok(enQueries.includes('behavioral therapy'));
});

test('scoreQuickSearchCandidate ranks exact disorder, medication, and scale matches above body-only hits', () => {
  const query = normalizeTurkish('PHQ-9');
  const expanded = buildExpandedQueries(query, INTERNAL_SEARCH_SYNONYM_MAP);

  const phqScale = SCALES_DATA.find((s) => s.id === 'phq-9') || SCALES_DATA.find((s) => s.code.toLowerCase() === 'phq-9');
  assert.ok(phqScale);
  const scaleScore = scoreQuickSearchCandidate({
    normQuery: query,
    expandedQueries: expanded,
    primaryFields: [phqScale.code, phqScale.name],
    secondaryFields: [phqScale.targetCondition, phqScale.id],
    bodyFields: [phqScale.description],
    authorityBoost: 90
  });

  const bodyOnlyScore = scoreQuickSearchCandidate({
    normQuery: query,
    expandedQueries: expanded,
    primaryFields: ['Unrelated Expanded Draft'],
    secondaryFields: ['draft-slug'],
    bodyFields: ['Tarama için PHQ-9 kullanılabilir.'],
    authorityBoost: 30
  });

  assert.ok(scaleScore > bodyOnlyScore * 5, `Expected scaleScore (${scaleScore}) >> bodyOnlyScore (${bodyOnlyScore})`);

  const sertraline = MEDICATIONS_DATA.find((m) => m.id === 'sertraline');
  assert.ok(sertraline);
  const sertralineScore = scoreQuickSearchCandidate({
    normQuery: normalizeTurkish('sertralin'),
    expandedQueries: ['sertralin'],
    primaryFields: [sertraline.genericName, ...sertraline.brandNamesTR],
    bodyFields: sertraline.indications,
    authorityBoost: 92
  });

  const mdd = DISORDERS_DATA.find((d) => d.id === 'mdd');
  assert.ok(mdd);
  const mddScore = scoreQuickSearchCandidate({
    normQuery: normalizeTurkish('Major Depresif Bozukluk'),
    expandedQueries: ['major depresif bozukluk'],
    primaryFields: [mdd.name, mdd.dsmCode],
    bodyFields: [mdd.summary],
    authorityBoost: 92
  });

  assert.ok(sertralineScore >= 1200);
  assert.ok(mddScore >= 900);
});

test('QuickSearchModal renders clean results without undefined medical terms across TR and EN queries', () => {
  for (const [lang, query] of [
    ['tr', 'depresyon'],
    ['tr', 'sertralin'],
    ['tr', 'PHQ-9'],
    ['en', 'bipolar'],
    ['en', 'QTc']
  ] as const) {
    const html = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(QuickSearchModal, {
          isOpen: true,
          onClose: () => {},
          onNavigate: () => {},
          onSwitchPortal: () => {},
          onOpenClinicalTool: () => {},
          initialQuery: query
        })
      )
    );
    assert.equal(html.includes('(undefined)'), false, `Found "(undefined)" in Spotlight render for "${query}" (${lang})`);
    assert.equal(html.includes('>undefined<'), false, `Found bare "undefined" in Spotlight render for "${query}" (${lang})`);
    assert.ok(html.toLowerCase().includes(query.toLowerCase().split('-')[0]), `Expected Spotlight output to match "${query}"`);
  }
});

test('Expanded A–Z catalog aligns cleanly with public search-index-{tr,en}.json slugs and medicalTermTr', () => {
  const trIndex = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/search-index-tr.json'), 'utf-8')) as { id: string; targetId?: string }[];
  const enIndex = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/search-index-en.json'), 'utf-8')) as { id: string; targetId?: string }[];

  const trIds = new Set(trIndex.map((x) => x.id));
  const enIds = new Set(enIndex.map((x) => x.id));

  assert.equal(trIds.size, trIndex.length, 'Duplicate IDs inside public/search-index-tr.json');
  assert.equal(enIds.size, enIndex.length, 'Duplicate IDs inside public/search-index-en.json');

  for (const entry of EXPANDED_AZ_ENTRIES) {
    assert.ok(typeof entry.medicalTermTr === 'string' && entry.medicalTermTr.trim().length > 0, `Missing medicalTermTr on ${entry.slug}`);
    assert.ok(trIds.has(`az-exp-${entry.slug}`), `Missing az-exp-${entry.slug} in search-index-tr.json`);
    assert.ok(enIds.has(`az-exp-${entry.enSlug}`), `Missing az-exp-${entry.enSlug} in search-index-en.json`);
  }
});

test('Spotlight search wiring, clinical tool dispatch, and standalone Footer About block stay intact', () => {
  const quickSearchSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/QuickSearchModal.tsx'), 'utf-8');
  assert.equal(/entry\.medicalTerm\b(?!Tr)/.test(quickSearchSrc), false, 'QuickSearchModal must use entry.medicalTermTr, never entry.medicalTerm');
  assert.equal(quickSearchSrc.includes('belirtiler?term='), false, 'QuickSearchModal must use standalone A-Z URLs instead of ?term=');
  assert.ok(quickSearchSrc.includes('onOpenClinicalTool'), 'QuickSearchModal must wire onOpenClinicalTool');

  const tablesSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/ClinicalTablesView.tsx'), 'utf-8');
  for (const tool of ['qtc', 'crcl', 'lithium', 'metabolic', 'interactions', 'cyp', 'switching', 'benzo', 'cases', 'neuropsych', 'renal_hepatic', 'monitoring']) {
    assert.ok(tablesSrc.includes(`'${tool}'`), `ClinicalTablesView must route requestedTool '${tool}'`);
  }

  const appSrc = fs.readFileSync(path.resolve(ROOT, 'src/App.tsx'), 'utf-8');
  assert.ok(appSrc.includes('onOpenClinicalTool={handleOpenClinicalTool}'), 'App.tsx must pass onOpenClinicalTool to QuickSearchModal');
  assert.ok(appSrc.includes('hasOpenedSearch'), 'App.tsx must keep QuickSearchModal cached once opened');
  assert.ok(appSrc.includes('TRPSYCH LABS · HAKKINDA'), 'Footer must include standalone TR Hakkında block');
  assert.ok(appSrc.includes('ABOUT TRPSYCH LABS'), 'Footer must include standalone EN About block');
  assert.ok(appSrc.includes("getRoutePath('about', undefined, undefined, lang)"), 'Footer About block must link to localized about route');
});
