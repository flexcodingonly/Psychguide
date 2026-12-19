import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import {
  DEFAULT_READER_PREFERENCES,
  READER_PREFS_STORAGE_KEY,
  READER_WIDTH_PX,
  clampNumber,
  loadReaderPreferences,
  resetReaderPreferences,
  sanitizeReaderPreferences,
  saveReaderPreferences
} from '../src/utils/readerPreferences';
import {
  MAX_HIGHLIGHTS_PER_ARTICLE,
  addHighlight,
  clearArticleHighlights,
  loadHighlightsForArticle,
  normalizeArticleKey,
  removeHighlight,
  updateHighlightNote
} from '../src/utils/readerHighlights';
import {
  buildQuoteWithSource,
  invokeNativeShare
} from '../src/utils/shareUtils';
import {
  slugifyAnchorText
} from '../src/utils/readerHeadings';
import { ReaderSurface } from '../src/components/reader/ReaderSurface';
import { AppearancePanel } from '../src/components/reader/AppearancePanel';
import { UnifiedShareMenu } from '../src/components/reader/UnifiedShareMenu';
import { TextSelectionToolbar } from '../src/components/reader/TextSelectionToolbar';
import { SmartTableOfContents } from '../src/components/reader/SmartTableOfContents';

const ROOT = process.cwd();

function createMockStorage(throwOnAccess = false) {
  const store = new Map<string, string>();
  return {
    getItem(key: string) {
      if (throwOnAccess) throw new Error('Storage disabled');
      return store.get(key) ?? null;
    },
    setItem(key: string, val: string) {
      if (throwOnAccess) throw new Error('QuotaExceeded');
      store.set(key, val);
    },
    removeItem(key: string) {
      if (throwOnAccess) throw new Error('Storage disabled');
      store.delete(key);
    }
  };
}

test('ReaderPreferences: clamps bounds, validates enums, persists under versioned key, and resets cleanly', () => {
  assert.equal(READER_PREFS_STORAGE_KEY, 'trpsych_reader_prefs_v1');
  assert.equal(clampNumber(2.5, 0.9, 1.3, 1.0), 1.3);
  assert.equal(clampNumber(0.2, 0.9, 1.3, 1.0), 0.9);
  assert.equal(READER_WIDTH_PX.narrow, 680);
  assert.equal(READER_WIDTH_PX.optimal, 780);
  assert.equal(READER_WIDTH_PX.wide, 940);

  const sanitized = sanitizeReaderPreferences({
    theme: 'midnight',
    density: 'ultra',
    fontFamily: 'serif',
    fontSizeScale: 99,
    lineHeight: 0.5,
    readingWidth: 'wide'
  });
  assert.equal(sanitized.theme, 'midnight');
  assert.equal(sanitized.density, 'ultra');
  assert.equal(sanitized.fontFamily, 'serif');
  assert.equal(sanitized.fontSizeScale, 1.3);
  assert.equal(sanitized.lineHeight, 1.45);
  assert.equal(sanitized.readingWidth, 'wide');

  const prevWindow = (globalThis as { window?: unknown }).window;
  try {
    (globalThis as { window: unknown }).window = {
      localStorage: createMockStorage(),
      location: { search: '' }
    };
    assert.equal(saveReaderPreferences(sanitized), true);
    const loaded = loadReaderPreferences();
    assert.equal(loaded.theme, 'midnight');
    assert.equal(loaded.density, 'ultra');

    const reset = resetReaderPreferences();
    assert.deepEqual(reset, DEFAULT_READER_PREFERENCES);
    assert.equal(loadReaderPreferences().theme, 'default');

    // Graceful failure when localStorage throws (e.g., private browsing restrictions)
    (globalThis as { window: unknown }).window = {
      localStorage: createMockStorage(true),
      location: { search: '' }
    };
    assert.equal(saveReaderPreferences(sanitized), false);
    assert.deepEqual(loadReaderPreferences(), DEFAULT_READER_PREFERENCES);
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window: unknown }).window = prevWindow;
    }
  }
});

test('ReaderHighlights: stores bounded highlights locally, supports notes & clear all, and handles unavailable storage safely', () => {
  assert.equal(normalizeArticleKey('/ilaclar/sertralin/'), '/ilaclar/sertralin');
  const prevWindow = (globalThis as { window?: unknown }).window;
  try {
    (globalThis as { window: unknown }).window = {
      localStorage: createMockStorage(),
      location: { pathname: '/klinik/ilaclar', search: '' }
    };

    const key = '/klinik/ilaclar';
    const r1 = addHighlight({
      articleKey: key,
      articleTitle: 'Sertralin',
      quote: 'SSRIs require gradual tapering to reduce discontinuation symptoms.',
      prefix: 'Clinical pearl: ',
      suffix: ' Monitor closely.',
      sectionId: 'sec-tapering',
      note: 'Check half-life comparison'
    });
    assert.equal(r1.saved, true);
    assert.equal(r1.items.length, 1);
    assert.equal(r1.added?.sectionId, 'sec-tapering');

    const updated = updateHighlightNote(key, r1.added!.id, 'Updated private clinical note');
    assert.equal(updated[0].note, 'Updated private clinical note');

    // Verify per-article cap enforcement
    for (let i = 0; i < MAX_HIGHLIGHTS_PER_ARTICLE + 5; i++) {
      addHighlight({
        articleKey: key,
        articleTitle: 'Sertralin',
        quote: `Unique passage number ${i}`,
        prefix: `pre-${i}`
      });
    }
    assert.equal(loadHighlightsForArticle(key).length, MAX_HIGHLIGHTS_PER_ARTICLE);

    const afterRemove = removeHighlight(key, loadHighlightsForArticle(key)[0].id);
    assert.equal(afterRemove.length, MAX_HIGHLIGHTS_PER_ARTICLE - 1);

    const cleared = clearArticleHighlights(key);
    assert.equal(cleared.length, 0);
    assert.equal(loadHighlightsForArticle(key).length, 0);

    // Storage disabled fallback
    (globalThis as { window: unknown }).window = {
      localStorage: createMockStorage(true),
      location: { pathname: '/klinik/ilaclar', search: '' }
    };
    const failedSave = addHighlight({
      articleKey: key,
      articleTitle: 'Sertralin',
      quote: 'Test quote'
    });
    assert.equal(failedSave.saved, false);
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window: unknown }).window = prevWindow;
    }
  }
});

test('ShareUtils: formats concise sourced quotes without automatic note leaks and handles Web Share cancellation cleanly', async () => {
  const quoteWithoutNote = buildQuoteWithSource({
    text: 'Corticosteroids may induce affective or psychotic symptoms early in treatment.',
    title: 'Corticosteroids: Mania, Psychosis & Insomnia',
    url: 'https://trpsikiyatri.com/en/psychiatric-side-effects-of-medications/corticosteroids-mania-psychosis',
    note: 'PRIVATE DO NOT LEAK'
  });
  assert.ok(quoteWithoutNote.includes('TRPsych Labs — Corticosteroids: Mania, Psychosis & Insomnia'));
  assert.ok(quoteWithoutNote.includes('https://trpsikiyatri.com/en/psychiatric-side-effects-of-medications/corticosteroids-mania-psychosis'));
  assert.equal(quoteWithoutNote.includes('PRIVATE DO NOT LEAK'), false);

  const quoteWithExplicitNote = buildQuoteWithSource({
    text: 'Corticosteroids may induce affective or psychotic symptoms early in treatment.',
    title: 'Corticosteroids: Mania, Psychosis & Insomnia',
    url: 'https://trpsikiyatri.com/en/psychiatric-side-effects-of-medications/corticosteroids-mania-psychosis',
    note: 'Included explicitly',
    includeNote: true
  });
  assert.ok(quoteWithExplicitNote.includes('Note: Included explicitly'));

  // Web Share API cancellation & unsupported checks
  const prevNav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  try {
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: {
        share: async () => {
          const err = new Error('Share cancelled');
          err.name = 'AbortError';
          throw err;
        }
      }
    });
    const cancelledRes = await invokeNativeShare({
      title: 'Test',
      url: 'https://trpsikiyatri.com/en'
    });
    assert.equal(cancelledRes.status, 'cancelled');

    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: {}
    });
    const unsupportedRes = await invokeNativeShare({
      title: 'Test',
      url: 'https://trpsikiyatri.com/en'
    });
    assert.equal(unsupportedRes.status, 'unsupported');
  } finally {
    if (prevNav) {
      Object.defineProperty(globalThis, 'navigator', prevNav);
    }
  }
});

test('ReaderHeadings: generates deterministic TR/EN anchors cleanly', () => {
  assert.equal(slugifyAnchorText('Dozaj ve Titrasyon Kılavuzu'), 'dozaj-ve-titrasyon-kilavuzu');
  assert.equal(slugifyAnchorText('Klinik Öğeler & İzlem (2026)'), 'klinik-ogeler-izlem-2026');
});

test('UI rendering: ReaderSurface enforces enabled vs excluded portals, one toolbar, 4 themes, 3 densities, and unified share actions', () => {
  const noop = () => {};

  // Excluded page (calculator / home / interactive workspace) renders zero Reader UI
  const excludedHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      ReaderSurface,
      {
        enabled: false,
        isEn: true,
        routeKey: 'en:medcalc_hub'
      },
      React.createElement('div', { id: 'calc-widget' }, 'QTc Calculator Input')
    )
  );
  assert.ok(excludedHtml.includes('QTc Calculator Input'));
  assert.equal(excludedHtml.includes('data-reader-surface'), false);
  assert.equal(excludedHtml.includes('Appearance'), false);

  // Eligible article page renders ONE unified toolbar (Read | Focus | Appearance | Share | Print)
  const trSurfaceHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      ReaderSurface,
      {
        enabled: true,
        isEn: false,
        routeKey: 'tr:professional:treatments:sertraline'
      },
      React.createElement('article', null, React.createElement('h1', null, 'Sertralin'))
    )
  );
  assert.ok(trSurfaceHtml.includes('data-reader-surface="true"'));
  assert.ok(trSurfaceHtml.includes('Oku'));
  assert.ok(trSurfaceHtml.includes('Odak'));
  assert.ok(trSurfaceHtml.includes('Görünüm'));
  assert.ok(trSurfaceHtml.includes('Paylaş'));
  assert.ok(trSurfaceHtml.includes('Yazdır'));
  assert.equal((trSurfaceHtml.match(/data-reader-sticky-bar="true"/g) || []).length, 1);

  const appearanceHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(AppearancePanel, {
      isOpen: true,
      isEn: true,
      prefs: DEFAULT_READER_PREFERENCES,
      collapsibleCount: 4,
      allCollapsed: false,
      highlights: [],
      onChangePrefs: noop,
      onResetPrefs: noop,
      onToggleCollapseAll: noop,
      onJumpToHighlight: noop,
      onCopyHighlightWithSource: async () => {},
      onUpdateHighlightNote: noop,
      onRemoveHighlight: noop,
      onClearAllHighlights: noop,
      onClose: noop
    })
  );
  assert.ok(appearanceHtml.includes('Ivory'));
  assert.ok(appearanceHtml.includes('Paper'));
  assert.ok(appearanceHtml.includes('Midnight'));
  assert.ok(appearanceHtml.includes('OLED'));
  assert.ok(appearanceHtml.includes('Comfortable'));
  assert.ok(appearanceHtml.includes('Compact'));
  assert.ok(appearanceHtml.includes('Ultra Compact'));
  assert.ok(appearanceHtml.includes('Typography Studio'));

  const shareWithoutSelectionHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(UnifiedShareMenu, {
      isOpen: true,
      isEn: true,
      activeSectionId: 'sec-dosing',
      activeSectionTitle: 'Dosing',
      selectedText: '',
      onClose: noop
    })
  );
  assert.ok(shareWithoutSelectionHtml.includes('Copy page link'));
  assert.ok(shareWithoutSelectionHtml.includes('Copy section link: Dosing'));
  assert.equal(shareWithoutSelectionHtml.includes('Copy selected text'), false);

  const shareWithSelectionHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(UnifiedShareMenu, {
      isOpen: true,
      isEn: true,
      selectedText: 'Important clinical excerpt',
      onClose: noop
    })
  );
  assert.ok(shareWithSelectionHtml.includes('Copy selected text'));
  assert.ok(shareWithSelectionHtml.includes('Copy with source'));

  const selectionToolbarHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(TextSelectionToolbar, {
      isEn: true,
      selectedText: 'Important clinical excerpt',
      selectionRect: { top: 200, left: 200, width: 100 },
      onHighlight: noop,
      onCopy: async () => true,
      onCopyWithSource: async () => true,
      onShare: async () => {}
    })
  );
  assert.ok(selectionToolbarHtml.includes('Highlight'));
  assert.ok(selectionToolbarHtml.includes('Copy'));
  assert.ok(selectionToolbarHtml.includes('Quote with Source'));

  // Smart TOC skips when <3 headings, renders cleanly when >=3 headings
  const smallTocHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(SmartTableOfContents, {
      headings: [
        { id: 'a', text: 'One', level: 2 },
        { id: 'b', text: 'Two', level: 2 }
      ],
      activeId: 'a',
      isEn: true,
      isDarkPortal: false,
      onSelectHeading: noop
    })
  );
  assert.equal(smallTocHtml, '');

  const fullTocHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(SmartTableOfContents, {
      headings: [
        { id: 'a', text: 'Dosing', level: 2 },
        { id: 'b', text: 'Interactions', level: 2 },
        { id: 'c', text: 'References', level: 2 }
      ],
      activeId: 'b',
      isEn: true,
      isDarkPortal: false,
      onSelectHeading: noop
    })
  );
  assert.ok(fullTocHtml.includes('Contents'));
  assert.ok(!fullTocHtml.includes('Contents (3)'));
});

test('Reader CSS & Print safety: A4 layout, scoped themes, highlight rule, and collapsed section print expansion exist', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/styles/reader.css'), 'utf8');
  assert.ok(css.includes('@media print'));
  assert.ok(css.includes('size: A4 portrait'));
  assert.ok(css.includes('::highlight(trpsych-user-highlight)'));
  assert.ok(css.includes('[data-reader-theme="ivory"]'));
  assert.ok(css.includes('[data-reader-theme="paper"]'));
  assert.ok(css.includes('[data-reader-theme="midnight"]'));
  assert.ok(css.includes('[data-reader-theme="oled"]'));
  assert.ok(css.includes('[data-reader-density="compact"]'));
  assert.ok(css.includes('[data-reader-density="ultra"]'));
  assert.ok(css.includes('[data-reader-collapsed="true"] > *'));
  assert.ok(css.includes('body.trpsych-reading-mode'));
  assert.ok(css.includes('body.trpsych-focus-mode'));
});
