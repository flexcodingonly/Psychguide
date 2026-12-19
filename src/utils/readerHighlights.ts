export interface ReaderHighlight {
  id: string;
  articleKey: string;
  articleTitle: string;
  quote: string;
  prefix: string;
  suffix: string;
  sectionId?: string;
  note?: string;
  createdAt: string;
}

interface HighlightStorePayload {
  version: 1;
  items: ReaderHighlight[];
}

export const READER_HIGHLIGHTS_STORAGE_KEY = 'trpsych_reader_highlights_v1';
export const MAX_HIGHLIGHTS_PER_ARTICLE = 40;
export const MAX_TOTAL_HIGHLIGHTS = 250;
export const MAX_QUOTE_LENGTH = 1200;
export const MAX_NOTE_LENGTH = 400;
const CONTEXT_SNIPPET_LEN = 32;

export function normalizeArticleKey(pathname: string): string {
  if (!pathname) return '/';
  const cleaned = pathname.split('?')[0].split('#')[0].trim();
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    return cleaned.slice(0, -1);
  }
  return cleaned || '/';
}

function sanitizeHighlight(raw: unknown): ReaderHighlight | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  const id = typeof r.id === 'string' ? r.id.trim() : '';
  const articleKey = typeof r.articleKey === 'string' ? normalizeArticleKey(r.articleKey) : '';
  const articleTitle = typeof r.articleTitle === 'string' ? r.articleTitle.trim().slice(0, 240) : '';
  const quote = typeof r.quote === 'string' ? r.quote.trim().slice(0, MAX_QUOTE_LENGTH) : '';
  if (!id || !articleKey || !quote) return null;

  return {
    id,
    articleKey,
    articleTitle,
    quote,
    prefix: typeof r.prefix === 'string' ? r.prefix.slice(-CONTEXT_SNIPPET_LEN) : '',
    suffix: typeof r.suffix === 'string' ? r.suffix.slice(0, CONTEXT_SNIPPET_LEN) : '',
    sectionId: typeof r.sectionId === 'string' && r.sectionId.trim() ? r.sectionId.trim().slice(0, 120) : undefined,
    note: typeof r.note === 'string' && r.note.trim() ? r.note.trim().slice(0, MAX_NOTE_LENGTH) : undefined,
    createdAt: typeof r.createdAt === 'string' ? r.createdAt : new Date().toISOString()
  };
}

function readAllHighlights(): ReaderHighlight[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(READER_HIGHLIGHTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Partial<HighlightStorePayload>;
    if (!parsed || !Array.isArray(parsed.items)) return [];
    const out: ReaderHighlight[] = [];
    for (const item of parsed.items) {
      const clean = sanitizeHighlight(item);
      if (clean) out.push(clean);
      if (out.length >= MAX_TOTAL_HIGHLIGHTS) break;
    }
    return out;
  } catch {
    return [];
  }
}

function writeAllHighlights(items: ReaderHighlight[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const payload: HighlightStorePayload = {
      version: 1,
      items: items.slice(0, MAX_TOTAL_HIGHLIGHTS)
    };
    window.localStorage.setItem(READER_HIGHLIGHTS_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadHighlightsForArticle(articleKey: string): ReaderHighlight[] {
  const key = normalizeArticleKey(articleKey);
  return readAllHighlights().filter((item) => item.articleKey === key);
}

export function addHighlight(input: {
  articleKey: string;
  articleTitle: string;
  quote: string;
  prefix?: string;
  suffix?: string;
  sectionId?: string;
  note?: string;
}): { items: ReaderHighlight[]; added: ReaderHighlight | null; saved: boolean } {
  const key = normalizeArticleKey(input.articleKey);
  const quote = input.quote.trim().slice(0, MAX_QUOTE_LENGTH);
  if (!quote) {
    return { items: loadHighlightsForArticle(key), added: null, saved: false };
  }

  const all = readAllHighlights();
  const forArticle = all.filter((item) => item.articleKey === key);
  const existing = forArticle.find(
    (item) => item.quote === quote && item.prefix === (input.prefix || '').slice(-CONTEXT_SNIPPET_LEN)
  );
  if (existing) {
    return { items: forArticle, added: existing, saved: true };
  }

  const nextItem: ReaderHighlight = {
    id: `hl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    articleKey: key,
    articleTitle: (input.articleTitle || '').trim().slice(0, 240),
    quote,
    prefix: (input.prefix || '').slice(-CONTEXT_SNIPPET_LEN),
    suffix: (input.suffix || '').slice(0, CONTEXT_SNIPPET_LEN),
    sectionId: input.sectionId?.trim().slice(0, 120) || undefined,
    note: input.note?.trim().slice(0, MAX_NOTE_LENGTH) || undefined,
    createdAt: new Date().toISOString()
  };

  const trimmedArticle = [nextItem, ...forArticle].slice(0, MAX_HIGHLIGHTS_PER_ARTICLE);
  const others = all.filter((item) => item.articleKey !== key);
  const nextAll = [...trimmedArticle, ...others].slice(0, MAX_TOTAL_HIGHLIGHTS);
  const saved = writeAllHighlights(nextAll);
  return { items: trimmedArticle, added: nextItem, saved };
}

export function updateHighlightNote(
  articleKey: string,
  highlightId: string,
  note: string
): ReaderHighlight[] {
  const key = normalizeArticleKey(articleKey);
  const cleanNote = note.trim().slice(0, MAX_NOTE_LENGTH) || undefined;
  const all = readAllHighlights().map((item) =>
    item.id === highlightId ? { ...item, note: cleanNote } : item
  );
  writeAllHighlights(all);
  return all.filter((item) => item.articleKey === key);
}

export function removeHighlight(articleKey: string, highlightId: string): ReaderHighlight[] {
  const key = normalizeArticleKey(articleKey);
  const all = readAllHighlights().filter((item) => item.id !== highlightId);
  writeAllHighlights(all);
  return all.filter((item) => item.articleKey === key);
}

export function clearArticleHighlights(articleKey: string): ReaderHighlight[] {
  const key = normalizeArticleKey(articleKey);
  const all = readAllHighlights().filter((item) => item.articleKey !== key);
  writeAllHighlights(all);
  return [];
}

/**
 * Extract contextual prefix/suffix strings inside an article container for resilient anchoring.
 */
export function extractSelectionContext(
  container: HTMLElement,
  range: Range
): { prefix: string; suffix: string } {
  try {
    const preRange = document.createRange();
    preRange.selectNodeContents(container);
    preRange.setEnd(range.startContainer, range.startOffset);
    const prefix = preRange.toString().slice(-CONTEXT_SNIPPET_LEN);

    const postRange = document.createRange();
    postRange.selectNodeContents(container);
    postRange.setStart(range.endContainer, range.endOffset);
    const suffix = postRange.toString().slice(0, CONTEXT_SNIPPET_LEN);

    return { prefix, suffix };
  } catch {
    return { prefix: '', suffix: '' };
  }
}

function isIgnoredHighlightNode(node: Node): boolean {
  const el = node.parentElement;
  if (!el) return true;
  if (el.closest('[data-reader-ignore], [data-reader-ui], input, textarea, select, button, script, style')) {
    return true;
  }
  return false;
}

/**
 * Non-destructive text-quote + context Range locator.
 * Returns null gracefully if article content changed and no longer matches.
 */
export function findRangeForHighlight(
  container: HTMLElement,
  highlight: Pick<ReaderHighlight, 'quote' | 'prefix' | 'suffix'>
): Range | null {
  if (typeof document === 'undefined' || !highlight.quote) return null;

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_SKIP;
      if (isIgnoredHighlightNode(node)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes: { node: Text; start: number; end: number }[] = [];
  let fullText = '';
  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const len = textNode.nodeValue?.length || 0;
    nodes.push({ node: textNode, start: fullText.length, end: fullText.length + len });
    fullText += textNode.nodeValue || '';
    current = walker.nextNode();
  }

  if (!fullText) return null;

  const q = highlight.quote;
  let matchIndex = -1;

  if (highlight.prefix || highlight.suffix) {
    const p = highlight.prefix.trim();
    const s = highlight.suffix.trim();
    let searchFrom = 0;
    while (searchFrom < fullText.length) {
      const idx = fullText.indexOf(q, searchFrom);
      if (idx === -1) break;
      const before = fullText.slice(Math.max(0, idx - 48), idx);
      const after = fullText.slice(idx + q.length, idx + q.length + 48);
      const prefixOk = !p || before.includes(p.slice(-Math.min(16, p.length)));
      const suffixOk = !s || after.includes(s.slice(0, Math.min(16, s.length)));
      if (prefixOk && suffixOk) {
        matchIndex = idx;
        break;
      }
      searchFrom = idx + 1;
    }
  }

  if (matchIndex === -1) {
    matchIndex = fullText.indexOf(q);
  }
  if (matchIndex === -1) return null;

  const matchEnd = matchIndex + q.length;
  const startEntry = nodes.find((n) => matchIndex >= n.start && matchIndex <= n.end);
  const endEntry = nodes.find((n) => matchEnd >= n.start && matchEnd <= n.end);
  if (!startEntry || !endEntry) return null;

  try {
    const range = document.createRange();
    range.setStart(startEntry.node, matchIndex - startEntry.start);
    range.setEnd(endEntry.node, matchEnd - endEntry.start);
    return range;
  } catch {
    return null;
  }
}

export function supportsCssCustomHighlightApi(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof CSS !== 'undefined' &&
    'highlights' in CSS &&
    typeof (window as unknown as { Highlight?: unknown }).Highlight === 'function'
  );
}

/**
 * Applies highlights using CSS Custom Highlight API without mutating React's DOM tree.
 */
export function syncCssHighlights(
  container: HTMLElement | null,
  highlights: ReaderHighlight[]
): number {
  if (!supportsCssCustomHighlightApi()) return 0;
  const cssHighlights = (CSS as unknown as { highlights: Map<string, unknown> }).highlights;
  const HighlightCtor = (window as unknown as { Highlight: new (...ranges: Range[]) => unknown }).Highlight;

  if (!container || highlights.length === 0) {
    cssHighlights.delete('trpsych-user-highlight');
    return 0;
  }

  const ranges: Range[] = [];
  for (const hl of highlights) {
    const range = findRangeForHighlight(container, hl);
    if (range) ranges.push(range);
  }

  if (ranges.length === 0) {
    cssHighlights.delete('trpsych-user-highlight');
    return 0;
  }

  cssHighlights.set('trpsych-user-highlight', new HighlightCtor(...ranges));
  return ranges.length;
}
