// src/utils/navigation.ts
import { NavSection, UserPortalMode } from '../types';
import { 
  RouteState, 
  getRoutePath, 
  resolveRouteFromPath, 
  getSeoMetadataForRoute,
  PRODUCTION_DOMAIN 
} from './seoConfig';

export type { RouteState };
export { getRoutePath, resolveRouteFromPath, getSeoMetadataForRoute, PRODUCTION_DOMAIN };

/**
 * Parse route state from window.location.pathname or hash
 * Examples:
 *   /bireysel
 *   /bireysel/hastaliklar
 *   /bireysel/yaklasimlar-ve-bilgiler
 *   /klinik/tanilar/mdd
 *   /klinik/olcekler/phq9
 *   /klinik/tedaviler/sertraline
 *   /klinik/tablolar
 *   /psikodinamik/makale/1
 *
 * Backward-compatible hash examples:
 *   #/bireysel
 *   #/klinik/disorders/mdd
 */
export function parseRouteFromUrl(): RouteState | null {
  try {
    if (typeof window === 'undefined') return null;

    const pathname = window.location.pathname;
    const hash = window.location.hash;

    // 1. Check if an old hash exists (backward compatibility)
    if (hash && hash.length > 1) {
      const parsedFromHash = resolveRouteFromPath(hash);
      // Cleanly migrate user's URL from hash to clean path without reload
      const cleanPath = getRoutePath(parsedFromHash.portal, parsedFromHash.section, parsedFromHash.targetId);
      window.history.replaceState(null, '', cleanPath);
      return parsedFromHash;
    }

    // 2. Parse clean HTML5 pathname
    if (pathname && pathname !== '/') {
      return resolveRouteFromPath(pathname);
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Update the URL pathname using HTML5 history API (pushState/replaceState)
 */
export function updateRouteUrl(route: RouteState, replace: boolean = false): void {
  try {
    if (typeof window === 'undefined') return;

    const newPath = getRoutePath(route.portal, route.section, route.targetId);
    const currentPath = window.location.pathname;

    if (currentPath !== newPath) {
      if (replace) {
        window.history.replaceState(null, '', newPath);
      } else {
        window.history.pushState(null, '', newPath);
      }
    }
  } catch {
    // fallback
  }
}

/**
 * Update document title dynamically based on active state
 */
export function syncDocumentTitle(title: string): void {
  try {
    if (typeof document === 'undefined') return;
    document.title = `${title} | PSİKİYATRİ`;
  } catch {
    // ignore
  }
}

/**
 * Update complete SEO metadata (title, description, canonical link, OpenGraph, Twitter)
 */
export function syncSeoMetadata(route: RouteState, customTitle?: string, customDesc?: string): void {
  try {
    if (typeof document === 'undefined') return;

    const seo = getSeoMetadataForRoute(route);
    const title = customTitle || seo.title;
    const description = customDesc || seo.description;
    const canonicalUrl = seo.canonicalUrl;

    // 1. Document Title
    document.title = title;

    // 2. Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // 3. Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // 4. OpenGraph Tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    const origin = window.location.origin.replace(/\/+$/, '');
    const ogImageUrl = `${origin}/og-cover.jpg`;
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', ogImageUrl);

    // 5. Twitter Card Tags
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', description);

    const twImage = document.querySelector('meta[name="twitter:image"]');
    if (twImage) twImage.setAttribute('content', ogImageUrl);
  } catch {
    // ignore
  }
}
