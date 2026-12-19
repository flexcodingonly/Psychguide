export interface ReaderHeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

const SAFETY_KEYWORD_REGEX =
  /\b(uyar[ıi]|kritik|acil|kontrendik|k[ıi]s[ıi]tl[ıi]l[ıi]k|dikkat|toksisite|intihar|doz|warning|black box|contraindic|emergency|alert|critical|safety|suicid|overdose|dosing|disclaimer)\b/i;

export function slugifyAnchorText(text: string): string {
  const map: Record<string, string> = {
    ç: 'c',
    ğ: 'g',
    ı: 'i',
    i: 'i',
    ö: 'o',
    ş: 's',
    ü: 'u',
    Ç: 'c',
    Ğ: 'g',
    İ: 'i',
    I: 'i',
    Ö: 'o',
    Ş: 's',
    Ü: 'u'
  };
  const ascii = text
    .replace(/[çğıiöşüÇĞİIÖŞÜ]/g, (ch) => map[ch] || ch)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return ascii || 'section';
}

export function isClinicalSafetyElement(el: Element | null): boolean {
  if (!el) return false;
  if (el.closest('[data-clinical-alert="true"], [data-safety-critical="true"], [role="alert"]')) {
    return true;
  }
  const text = (el.textContent || '').slice(0, 180);
  if (SAFETY_KEYWORD_REGEX.test(text)) return true;
  const cls = typeof (el as HTMLElement).className === 'string' ? (el as HTMLElement).className : '';
  if (/fdf3f2|8c2d29|ebcbc|FDF7F2|9C5221/i.test(cls)) {
    return true;
  }
  return false;
}

/**
 * Extracts eligible h2/h3 article headings inside the reading container while
 * skipping nav/button/aside cards so master-detail directories never pollute TOC.
 */
export function extractArticleHeadings(container: HTMLElement | null): ReaderHeadingItem[] {
  if (!container || typeof document === 'undefined') return [];

  const root =
    (container.querySelector('[data-reader-article="true"]') as HTMLElement | null) || container;

  const rawHeadings = Array.from(root.querySelectorAll('h2, h3')) as HTMLElement[];
  const usedIds = new Set<string>();
  const existingWithIds = Array.from(document.querySelectorAll('[id]'));
  for (const node of existingWithIds) {
    if (node.id) usedIds.add(node.id);
  }

  const items: ReaderHeadingItem[] = [];
  const seenTexts = new Set<string>();

  for (const h of rawHeadings) {
    if (h.closest('[data-reader-ignore], [data-reader-ui], [data-reader-peripheral], [data-existing-toc], nav, aside, button, a, dialog, form')) {
      continue;
    }
    const text = (h.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text || text.length < 2 || text.length > 140) continue;

    // Skip single-letter A-Z index labels
    if (text.length <= 2) continue;

    let id = h.id?.trim();
    if (!id) {
      const baseSlug = `sec-${slugifyAnchorText(text)}`;
      let candidate = baseSlug;
      let counter = 2;
      while (usedIds.has(candidate)) {
        candidate = `${baseSlug}-${counter++}`;
      }
      id = candidate;
      h.id = id;
    }
    usedIds.add(id);

    const dedupeKey = `${id}::${text}`;
    if (seenTexts.has(dedupeKey)) continue;
    seenTexts.add(dedupeKey);

    items.push({
      id,
      text,
      level: h.tagName.toLowerCase() === 'h2' ? 2 : 3
    });
  }

  return items;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getStickyHeaderOffset(): number {
  if (typeof document === 'undefined') return 88;
  const header = document.querySelector('header');
  const readerBar = document.querySelector('[data-reader-sticky-bar="true"]');
  const headerH = header ? header.getBoundingClientRect().height : 64;
  const barH = readerBar ? readerBar.getBoundingClientRect().height : 0;
  return Math.round(headerH + barH + 16);
}

/**
 * Expands any collapsed ancestor (<details>, aria-expanded=false, or reader-collapsed sections)
 * before scrolling cleanly to the target element with sticky header offset.
 */
export function expandAncestorsAndScrollToId(
  targetId: string,
  container?: HTMLElement | null
): boolean {
  if (typeof document === 'undefined' || !targetId) return false;
  const decodedId = (() => {
    try {
      return decodeURIComponent(targetId.replace(/^#/, ''));
    } catch {
      return targetId.replace(/^#/, '');
    }
  })();

  const scope: ParentNode = container || document;
  const targetEl =
    (document.getElementById(decodedId) as HTMLElement | null) ||
    (scope.querySelector(`[id="${CSS?.escape ? CSS.escape(decodedId) : decodedId}"]`) as HTMLElement | null);

  if (!targetEl) return false;

  // 1. Expand collapsed ancestor containers
  let cursor: HTMLElement | null = targetEl;
  while (cursor && cursor !== document.body) {
    if (cursor.tagName === 'DETAILS' && !(cursor as HTMLDetailsElement).open) {
      (cursor as HTMLDetailsElement).open = true;
    }
    if (cursor.getAttribute('data-reader-collapsed') === 'true') {
      cursor.removeAttribute('data-reader-collapsed');
    }
    const controlledBy = cursor.id
      ? (document.querySelector(`button[aria-controls="${cursor.id}"][aria-expanded="false"]`) as HTMLButtonElement | null)
      : null;
    if (controlledBy) {
      controlledBy.click();
    }
    cursor = cursor.parentElement;
  }

  // Also check if a sibling/header toggle button preceding targetEl is collapsed
  const parentCard = targetEl.closest('section, [data-reader-section]');
  if (parentCard?.getAttribute('data-reader-collapsed') === 'true') {
    parentCard.removeAttribute('data-reader-collapsed');
  }

  const offset = getStickyHeaderOffset();
  const rect = targetEl.getBoundingClientRect();
  const scrollTop = (window.scrollY || window.pageYOffset || 0) + rect.top - offset;
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

  window.scrollTo({
    top: Math.max(0, scrollTop),
    behavior
  });

  return true;
}

/**
 * Safely finds collapsible blocks within an article container.
 * Never touches emergency/safety/contraindication/dosing blocks or active hash targets.
 */
export function findCollapsibleSections(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  const candidates = Array.from(
    container.querySelectorAll('section, details, [data-reader-collapsible]')
  ) as HTMLElement[];

  const activeHash =
    typeof window !== 'undefined' && window.location.hash
      ? window.location.hash.replace(/^#/, '')
      : '';

  return candidates.filter((el) => {
    if (el.closest('[data-reader-ignore], [data-reader-ui], [data-reader-peripheral], nav, aside')) {
      return false;
    }
    if (isClinicalSafetyElement(el)) return false;
    if (activeHash && (el.id === activeHash || el.querySelector(`#${CSS?.escape ? CSS.escape(activeHash) : activeHash}`))) {
      return false;
    }
    // Must contain a visible heading or summary and meaningful body height
    const hasHeading = Boolean(el.querySelector('h2, h3, h4, summary'));
    const childCount = el.children.length;
    return hasHeading && childCount >= 2;
  });
}

export function setAllSectionsCollapsed(container: HTMLElement | null, collapsed: boolean): number {
  const sections = findCollapsibleSections(container);
  let count = 0;

  for (const el of sections) {
    if (el.tagName === 'DETAILS') {
      const det = el as HTMLDetailsElement;
      if (det.open === collapsed) {
        det.open = !collapsed;
        count++;
      }
      continue;
    }

    // Ensure first heading stays visible via CSS [data-reader-collapsed="true"] > :not(h1,h2,h3,h4,[data-reader-section-header])
    if (collapsed) {
      if (el.getAttribute('data-reader-collapsed') !== 'true') {
        el.setAttribute('data-reader-collapsed', 'true');
        count++;
      }
    } else if (el.getAttribute('data-reader-collapsed') === 'true') {
      el.removeAttribute('data-reader-collapsed');
      count++;
    }
  }

  return count;
}
