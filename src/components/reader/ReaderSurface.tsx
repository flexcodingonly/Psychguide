import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Eye,
  Highlighter,
  Printer,
  Share2,
  SlidersHorizontal,
  X
} from 'lucide-react';
import {
  DEFAULT_READER_PREFERENCES,
  READER_WIDTH_PX,
  ReaderPreferences,
  isReaderFeatureEnabled,
  loadReaderPreferences,
  resetReaderPreferences,
  saveReaderPreferences
} from '../../utils/readerPreferences';
import {
  ReaderHighlight,
  addHighlight,
  clearArticleHighlights,
  extractSelectionContext,
  findRangeForHighlight,
  loadHighlightsForArticle,
  normalizeArticleKey,
  removeHighlight,
  syncCssHighlights,
  updateHighlightNote
} from '../../utils/readerHighlights';
import {
  ReaderHeadingItem,
  expandAncestorsAndScrollToId,
  extractArticleHeadings,
  findCollapsibleSections,
  prefersReducedMotion,
  setAllSectionsCollapsed
} from '../../utils/readerHeadings';
import {
  buildQuoteWithSource,
  copySharePayload,
  getPublicArticleUrl,
  getPublicPageTitle,
  invokeNativeShare
} from '../../utils/shareUtils';
import { SmartTableOfContents } from './SmartTableOfContents';
import { TextSelectionToolbar } from './TextSelectionToolbar';

const AppearancePanel = React.lazy(() => import('./AppearancePanel'));
const UnifiedShareMenu = React.lazy(() => import('./UnifiedShareMenu'));

interface ReaderSurfaceProps {
  enabled: boolean;
  isEn: boolean;
  isDarkPortal?: boolean;
  routeKey: string;
  children: React.ReactNode;
}

export const ReaderSurface: React.FC<ReaderSurfaceProps> = ({
  enabled,
  isEn,
  isDarkPortal = false,
  routeKey,
  children
}) => {
  const featureActive = enabled && isReaderFeatureEnabled();
  const surfaceRef = useRef<HTMLDivElement>(null);

  const [prefs, setPrefs] = useState<ReaderPreferences>(() => loadReaderPreferences());
  const [readingMode, setReadingMode] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [isAppearanceOpen, setIsAppearanceOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [allCollapsed, setAllCollapsed] = useState(false);

  const [headings, setHeadings] = useState<ReaderHeadingItem[]>([]);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');
  const [collapsibleCount, setCollapsibleCount] = useState(0);
  const [hasExistingToc, setHasExistingToc] = useState(false);

  const [highlights, setHighlights] = useState<ReaderHighlight[]>([]);
  const [selectedText, setSelectedText] = useState('');
  const [selectionRect, setSelectionRect] = useState<{ top: number; left: number; width: number } | null>(null);
  const selectionRangeRef = useRef<Range | null>(null);

  const [printTitle, setPrintTitle] = useState('TRPsikiyatri');
  const [printUrl, setPrintUrl] = useState('');

  const articleKey = useMemo(() => {
    if (typeof window === 'undefined') return routeKey || '/';
    return normalizeArticleKey(window.location.pathname || routeKey);
  }, [routeKey]);

  // Reset transient UI state cleanly on route navigation without touching saved preferences
  useEffect(() => {
    setIsAppearanceOpen(false);
    setIsShareOpen(false);
    setSelectedText('');
    setSelectionRect(null);
    selectionRangeRef.current = null;
    setAllCollapsed(false);
  }, [articleKey]);

  // Apply Reading Mode & Focus Mode body classes safely and clean up on unmount/disable
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!featureActive) {
      document.body.classList.remove('trpsych-reading-mode', 'trpsych-focus-mode');
      return;
    }
    document.body.classList.toggle('trpsych-reading-mode', readingMode);
    document.body.classList.toggle('trpsych-focus-mode', focusMode);
    return () => {
      document.body.classList.remove('trpsych-reading-mode', 'trpsych-focus-mode');
    };
  }, [featureActive, readingMode, focusMode]);

  // Exit Reading Mode with Escape when no subpanel is open
  useEffect(() => {
    if (!readingMode || isAppearanceOpen || isShareOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReadingMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readingMode, isAppearanceOpen, isShareOpen]);

  // Refresh headings, collapsibles, and highlights on route change & light lazy-loaded content arrival
  const refreshSurfaceMetadata = useCallback(() => {
    const el = surfaceRef.current;
    if (!el || !featureActive) {
      setHeadings([]);
      setCollapsibleCount(0);
      return;
    }

    const existingToc = Boolean(el.querySelector('[data-existing-toc="true"]'));
    setHasExistingToc(existingToc);

    const nextHeadings = extractArticleHeadings(el);
    setHeadings((prev) => {
      if (
        prev.length === nextHeadings.length &&
        prev.every((p, idx) => p.id === nextHeadings[idx].id && p.text === nextHeadings[idx].text)
      ) {
        return prev;
      }
      return nextHeadings;
    });

    const collapsibles = findCollapsibleSections(el);
    setCollapsibleCount(collapsibles.length);

    setPrintTitle(getPublicPageTitle());
    setPrintUrl(getPublicArticleUrl());
  }, [featureActive]);

  useEffect(() => {
    if (!featureActive) return;
    const el = surfaceRef.current;
    if (!el) return;

    const rafId = window.requestAnimationFrame(refreshSurfaceMetadata);
    // Lightweight delayed checks for React.lazy chunks settling without continuous MutationObserver overhead
    const t1 = window.setTimeout(refreshSurfaceMetadata, 260);
    const t2 = window.setTimeout(refreshSurfaceMetadata, 900);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [featureActive, routeKey, refreshSurfaceMetadata]);

  // Scoped IntersectionObserver for Smart TOC active section highlight
  useEffect(() => {
    if (!featureActive || headings.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const el = surfaceRef.current;
    if (!el) return;

    setActiveHeadingId((prev) => (headings.some((h) => h.id === prev) ? prev : headings[0].id));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-90px 0px -65% 0px',
        threshold: [0, 0.25]
      }
    );

    for (const h of headings) {
      const target = document.getElementById(h.id);
      if (target) observer.observe(target);
    }

    return () => observer.disconnect();
  }, [featureActive, headings]);

  // Deep-link hash scroll & ancestor expansion on initial load and browser Back/Forward hashchange
  useEffect(() => {
    if (!featureActive) return;
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (!hash || hash.length <= 1) return;
      window.setTimeout(() => {
        expandAncestorsAndScrollToId(hash, surfaceRef.current);
      }, 120);
    };
    handleHashScroll();
    window.addEventListener('hashchange', handleHashScroll);
    return () => window.removeEventListener('hashchange', handleHashScroll);
  }, [featureActive, routeKey]);

  // Load & sync local highlights using non-destructive CSS Custom Highlight API
  useEffect(() => {
    if (!featureActive) return;
    const items = loadHighlightsForArticle(articleKey);
    setHighlights(items);
  }, [featureActive, articleKey]);

  useEffect(() => {
    if (!featureActive) {
      syncCssHighlights(null, []);
      return;
    }
    const timer = window.setTimeout(() => {
      syncCssHighlights(surfaceRef.current, highlights);
    }, 80);
    return () => {
      window.clearTimeout(timer);
    };
  }, [featureActive, highlights, routeKey, headings.length]);

  useEffect(() => {
    return () => {
      syncCssHighlights(null, []);
    };
  }, []);

  // Native Print / PDF handler: temporarily expand collapsed sections for complete clinical print, then restore
  useEffect(() => {
    if (!featureActive || typeof window === 'undefined') return;
    let collapsedIdsSnapshot: HTMLElement[] = [];

    const handleBeforePrint = () => {
      setPrintTitle(getPublicPageTitle());
      setPrintUrl(getPublicArticleUrl());
      const el = surfaceRef.current;
      if (!el) return;
      collapsedIdsSnapshot = Array.from(el.querySelectorAll('[data-reader-collapsed="true"]')) as HTMLElement[];
      for (const sec of collapsedIdsSnapshot) {
        sec.removeAttribute('data-reader-collapsed');
      }
    };

    const handleAfterPrint = () => {
      for (const sec of collapsedIdsSnapshot) {
        sec.setAttribute('data-reader-collapsed', 'true');
      }
      collapsedIdsSnapshot = [];
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [featureActive]);

  // Scoped text selection detection (strictly ignores inputs, calculators, and Reader UI)
  useEffect(() => {
    if (!featureActive || typeof document === 'undefined') return;
    let debounceTimer: number | null = null;

    const evaluateSelection = () => {
      const el = surfaceRef.current;
      const sel = window.getSelection();
      if (!el || !sel || sel.isCollapsed || sel.rangeCount === 0) {
        setSelectedText('');
        setSelectionRect(null);
        selectionRangeRef.current = null;
        return;
      }

      const range = sel.getRangeAt(0);
      const commonNode =
        range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
          ? (range.commonAncestorContainer as Element)
          : range.commonAncestorContainer.parentElement;

      if (!commonNode || !el.contains(commonNode)) {
        setSelectedText('');
        setSelectionRect(null);
        selectionRangeRef.current = null;
        return;
      }

      if (
        commonNode.closest(
          'input, textarea, select, [contenteditable="true"], [data-reader-ignore="true"], [data-reader-ui="true"], button'
        )
      ) {
        setSelectedText('');
        setSelectionRect(null);
        selectionRangeRef.current = null;
        return;
      }

      const text = sel.toString().replace(/\s+/g, ' ').trim();
      if (text.length < 3) {
        setSelectedText('');
        setSelectionRect(null);
        selectionRangeRef.current = null;
        return;
      }

      const rect = range.getBoundingClientRect();
      selectionRangeRef.current = range.cloneRange();
      setSelectedText(text);
      setSelectionRect({
        top: rect.top,
        left: rect.left,
        width: rect.width
      });
    };

    const scheduleEval = () => {
      if (debounceTimer) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(evaluateSelection, 90);
    };

    document.addEventListener('selectionchange', scheduleEval);
    return () => {
      if (debounceTimer) window.clearTimeout(debounceTimer);
      document.removeEventListener('selectionchange', scheduleEval);
    };
  }, [featureActive]);

  const handleUpdatePrefs = useCallback((next: ReaderPreferences) => {
    setPrefs(next);
    saveReaderPreferences(next);
  }, []);

  const handleResetPrefs = useCallback(() => {
    const reset = resetReaderPreferences();
    setPrefs(reset);
  }, []);

  const handleToggleCollapseAll = useCallback(() => {
    const nextCollapsed = !allCollapsed;
    setAllSectionsCollapsed(surfaceRef.current, nextCollapsed);
    setAllCollapsed(nextCollapsed);
  }, [allCollapsed]);

  const handleSelectHeading = useCallback((id: string) => {
    expandAncestorsAndScrollToId(id, surfaceRef.current);
    setActiveHeadingId(id);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${encodeURIComponent(id)}`);
    }
  }, []);

  const handleHighlightSelection = useCallback(() => {
    const el = surfaceRef.current;
    const range = selectionRangeRef.current;
    if (!el || !selectedText) return;
    const { prefix, suffix } = range ? extractSelectionContext(el, range) : { prefix: '', suffix: '' };
    const res = addHighlight({
      articleKey,
      articleTitle: getPublicPageTitle(),
      quote: selectedText,
      prefix,
      suffix,
      sectionId: activeHeadingId || undefined
    });
    setHighlights(res.items);
  }, [activeHeadingId, articleKey, selectedText]);

  const handleJumpToHighlight = useCallback((hl: ReaderHighlight) => {
    const el = surfaceRef.current;
    if (!el) return;
    const range = findRangeForHighlight(el, hl);
    if (range) {
      const targetEl = range.startContainer.parentElement;
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'center'
        });
      }
    } else if (hl.sectionId) {
      expandAncestorsAndScrollToId(hl.sectionId, el);
    }
    setIsAppearanceOpen(false);
  }, []);

  const handlePrint = useCallback(() => {
    setIsAppearanceOpen(false);
    setIsShareOpen(false);
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  }, []);

  if (!featureActive) {
    return <>{children}</>;
  }

  const isTypographyCustom =
    prefs.fontSizeScale !== DEFAULT_READER_PREFERENCES.fontSizeScale ||
    prefs.lineHeight !== DEFAULT_READER_PREFERENCES.lineHeight;

  const surfaceVars = {
    '--reader-font-scale': String(prefs.fontSizeScale),
    '--reader-line-height': String(prefs.lineHeight),
    '--reader-max-width': `${READER_WIDTH_PX[prefs.readingWidth]}px`
  } as React.CSSProperties;

  const activeHeading = headings.find((h) => h.id === activeHeadingId);
  const darkControls = isDarkPortal && prefs.theme === 'default';

  return (
    <div
      ref={surfaceRef}
      data-reader-surface="true"
      data-reader-theme={prefs.theme}
      data-reader-density={prefs.density}
      data-reader-font={prefs.fontFamily}
      data-reader-typography-custom={isTypographyCustom ? 'true' : 'false'}
      style={surfaceVars}
      className="relative"
    >
      {/* Print-only Clinical Attribution Header (never prints private highlights/notes) */}
      <div className="reader-print-header">
        <div style={{ fontSize: '9pt', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          TRPsych Labs · TRPsikiyatri
        </div>
        <div style={{ fontSize: '14pt', fontWeight: 700, marginTop: '3pt' }}>{printTitle}</div>
        {printUrl && <div style={{ fontSize: '8.5pt', marginTop: '2pt' }}>{printUrl}</div>}
      </div>

      {/* Unified Compact Reader Toolbar (Read | Focus | Appearance | Share | Print) */}
      <div
        data-reader-ui="true"
        data-reader-sticky-bar="true"
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 print:hidden ${
          readingMode ? 'sticky top-0 z-40 pt-[calc(0.65rem+env(safe-area-inset-top,0px))]' : ''
        }`}
      >
        <div
          data-reader-reading-column="true"
          className="space-y-2"
        >
          <div
            className={`relative rounded-xl border px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 ${
              darkControls
                ? 'bg-[#132033]/95 border-white/15 text-white'
                : 'bg-white/95 border-[#D5DEE7] text-[#0F1C2E]'
            }`}
          >
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => setReadingMode((prev) => !prev)}
                aria-pressed={readingMode}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  readingMode
                    ? 'bg-[#1B2A41] text-white font-semibold'
                    : darkControls
                      ? 'hover:bg-white/10 text-white/90'
                      : 'hover:bg-[#E9EEF3] text-[#1B2A41]'
                }`}
              >
                {readingMode ? <X className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                <span>
                  {readingMode
                    ? isEn
                      ? 'Exit Reading'
                      : 'Okumadan Çık'
                    : isEn
                      ? 'Read'
                      : 'Oku'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFocusMode((prev) => !prev)}
                aria-pressed={focusMode}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  focusMode
                    ? 'bg-[#1B2A41] text-white font-semibold'
                    : darkControls
                      ? 'hover:bg-white/10 text-white/90'
                      : 'hover:bg-[#E9EEF3] text-[#1B2A41]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{isEn ? 'Focus' : 'Odak'}</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setIsShareOpen(false);
                    setIsAppearanceOpen((prev) => !prev);
                  }}
                  aria-expanded={isAppearanceOpen}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isAppearanceOpen
                      ? 'bg-[#1B2A41] text-white font-semibold'
                      : darkControls
                        ? 'hover:bg-white/10 text-white/90'
                        : 'hover:bg-[#E9EEF3] text-[#1B2A41]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Appearance' : 'Görünüm'}</span>
                  {highlights.length > 0 && (
                    <span
                      className={`inline-flex items-center gap-0.5 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        darkControls ? 'bg-white/15 text-[#D4AF63]' : 'bg-[#FAF8F3] text-[#1B2A41] border border-[#E3D9C6]'
                      }`}
                    >
                      <Highlighter className="w-2.5 h-2.5" />
                      {highlights.length}
                    </span>
                  )}
                </button>

                {isAppearanceOpen && (
                  <Suspense fallback={null}>
                    <AppearancePanel
                      isOpen={isAppearanceOpen}
                      isEn={isEn}
                      prefs={prefs}
                      collapsibleCount={collapsibleCount}
                      allCollapsed={allCollapsed}
                      highlights={highlights}
                      onChangePrefs={handleUpdatePrefs}
                      onResetPrefs={handleResetPrefs}
                      onToggleCollapseAll={handleToggleCollapseAll}
                      onJumpToHighlight={handleJumpToHighlight}
                      onCopyHighlightWithSource={async (hl, includeNote) => {
                        const formatted = buildQuoteWithSource({
                          text: hl.quote,
                          title: hl.articleTitle || getPublicPageTitle(),
                          url: getPublicArticleUrl(hl.sectionId),
                          note: hl.note,
                          includeNote
                        });
                        await copySharePayload(formatted);
                      }}
                      onUpdateHighlightNote={(id, note) =>
                        setHighlights(updateHighlightNote(articleKey, id, note))
                      }
                      onRemoveHighlight={(id) =>
                        setHighlights(removeHighlight(articleKey, id))
                      }
                      onClearAllHighlights={() =>
                        setHighlights(clearArticleHighlights(articleKey))
                      }
                      onClose={() => setIsAppearanceOpen(false)}
                    />
                  </Suspense>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setIsAppearanceOpen(false);
                    setIsShareOpen((prev) => !prev);
                  }}
                  aria-expanded={isShareOpen}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isShareOpen
                      ? 'bg-[#1B2A41] text-white font-semibold'
                      : darkControls
                        ? 'hover:bg-white/10 text-white/90'
                        : 'hover:bg-[#E9EEF3] text-[#1B2A41]'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Share' : 'Paylaş'}</span>
                </button>

                {isShareOpen && (
                  <Suspense fallback={null}>
                    <UnifiedShareMenu
                      isOpen={isShareOpen}
                      isEn={isEn}
                      activeSectionId={activeHeading?.id}
                      activeSectionTitle={activeHeading?.text}
                      selectedText={selectedText}
                      onClose={() => setIsShareOpen(false)}
                    />
                  </Suspense>
                )}
              </div>

              <button
                type="button"
                onClick={handlePrint}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  darkControls
                    ? 'hover:bg-white/10 text-white/90'
                    : 'hover:bg-[#E9EEF3] text-[#1B2A41]'
                }`}
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{isEn ? 'Print' : 'Yazdır'}</span>
              </button>
            </div>
          </div>

          {!hasExistingToc && headings.length >= 3 && (
            <SmartTableOfContents
              headings={headings}
              activeId={activeHeadingId}
              isEn={isEn}
              isDarkPortal={darkControls}
              onSelectHeading={handleSelectHeading}
            />
          )}
        </div>
      </div>

      {/* Article Content Container (stable React tree position so modes never remount children) */}
      <div data-reader-reading-column="true">
        {children}
      </div>

      {/* Contextual Selection Toolbar (Highlight | Copy | Quote with Source | Share) */}
      <TextSelectionToolbar
        isEn={isEn}
        selectedText={selectedText}
        selectionRect={selectionRect}
        onHighlight={handleHighlightSelection}
        onCopy={async () => {
          const res = await copySharePayload(selectedText);
          return res.status === 'copied';
        }}
        onCopyWithSource={async () => {
          const formatted = buildQuoteWithSource({
            text: selectedText,
            title: getPublicPageTitle(),
            url: getPublicArticleUrl(activeHeadingId || undefined)
          });
          const res = await copySharePayload(formatted);
          return res.status === 'copied';
        }}
        onShare={async () => {
          const url = getPublicArticleUrl(activeHeadingId || undefined);
          const formatted = buildQuoteWithSource({
            text: selectedText,
            title: getPublicPageTitle(),
            url
          });
          const res = await invokeNativeShare({
            title: getPublicPageTitle(),
            text: formatted,
            url
          });
          if (res.status === 'unsupported') {
            await copySharePayload(formatted);
          }
        }}
      />
    </div>
  );
};

export default ReaderSurface;
