import { copyToClipboard } from './clipboard';
import { DEFAULT_PRIMARY_DOMAIN } from './domainConfig';

export type ShareActionResult =
  | { status: 'shared' }
  | { status: 'copied' }
  | { status: 'cancelled' }
  | { status: 'unsupported' }
  | { status: 'error' };

export const MAX_NATIVE_SHARE_TEXT = 1200;

export function getPublicPageTitle(): string {
  if (typeof document === 'undefined') return 'TRPsikiyatri';
  const h1 = document.querySelector('main h1')?.textContent?.trim();
  if (h1 && h1.length >= 3 && h1.length <= 180) return h1;
  return document.title.replace(/\s*\|\s*TRPsikiyatri.*$/i, '').trim() || 'TRPsikiyatri';
}

export function getPublicArticleUrl(sectionId?: string): string {
  if (typeof window === 'undefined') {
    return `${DEFAULT_PRIMARY_DOMAIN}${sectionId ? `#${encodeURIComponent(sectionId)}` : ''}`;
  }
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  const canonicalHref = canonicalEl?.getAttribute('href')?.trim();
  let baseUrl = '';

  if (canonicalHref && /^https?:\/\//i.test(canonicalHref)) {
    baseUrl = canonicalHref.split('#')[0];
  } else {
    const pathname = window.location.pathname || '/';
    const origin =
      window.location.hostname === 'psikiyatri.io' || window.location.hostname === 'www.psikiyatri.io'
        ? 'https://psikiyatri.io'
        : DEFAULT_PRIMARY_DOMAIN;
    baseUrl = `${origin}${pathname}`;
  }

  if (sectionId) {
    return `${baseUrl}#${encodeURIComponent(sectionId)}`;
  }
  return baseUrl;
}

export function getShortPageDescription(): string {
  if (typeof document === 'undefined') return '';
  const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim();
  return metaDesc ? metaDesc.slice(0, 260) : '';
}

export function buildQuoteWithSource(input: {
  text: string;
  title: string;
  url: string;
  citation?: string;
  note?: string;
  includeNote?: boolean;
}): string {
  const cleanText = input.text.trim();
  const cleanTitle = input.title.trim() || 'TRPsikiyatri';
  const lines: string[] = [cleanText, '', `TRPsych Labs — ${cleanTitle}`, input.url];

  if (input.citation && input.citation.trim()) {
    lines.push(input.citation.trim());
  }
  if (input.includeNote && input.note && input.note.trim()) {
    lines.push(`Note: ${input.note.trim()}`);
  }
  return lines.join('\n');
}

export function isWebShareSupported(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

/**
 * Invoke native browser share sheet synchronously from a direct user action.
 * Never falsely reports success on cancellation or failure.
 */
export async function invokeNativeShare(payload: {
  title: string;
  text?: string;
  url?: string;
}): Promise<ShareActionResult> {
  if (!isWebShareSupported()) {
    return { status: 'unsupported' };
  }

  const cleanText = payload.text ? payload.text.trim().slice(0, MAX_NATIVE_SHARE_TEXT) : undefined;
  const shareData: ShareData = {
    title: payload.title.trim() || 'TRPsikiyatri',
    ...(cleanText ? { text: cleanText } : {}),
    ...(payload.url ? { url: payload.url } : {})
  };

  try {
    await navigator.share(shareData);
    return { status: 'shared' };
  } catch (err) {
    const name = (err as { name?: string })?.name || '';
    if (name === 'AbortError') {
      return { status: 'cancelled' };
    }
    return { status: 'error' };
  }
}

export async function copySharePayload(text: string): Promise<ShareActionResult> {
  const ok = await copyToClipboard(text);
  return ok ? { status: 'copied' } : { status: 'error' };
}
