// src/utils/navigation.ts
import { AppLanguage } from '../types';
import {
  RouteState,
  SLUG_TO_SECTION,
  getRoutePath,
  resolveRouteFromPath,
  isNoIndexRoute,
  PRODUCTION_DOMAIN
} from './routeCore';
import {
  parsePrescribingQuery,
  serializePrescribingQuery,
  parseEvidenceHubQuery,
  serializeEvidenceHubQuery,
  hasFilterOrWorkspaceQuery,
  PrescribingQueryState,
  EvidenceHubQueryState,
  EvidenceHubModuleId
} from './workspaceQuery';

export type {
  RouteState,
  PrescribingQueryState,
  EvidenceHubQueryState,
  EvidenceHubModuleId
};
export {
  getRoutePath,
  resolveRouteFromPath,
  PRODUCTION_DOMAIN,
  parsePrescribingQuery,
  serializePrescribingQuery,
  parseEvidenceHubQuery,
  serializeEvidenceHubQuery,
  hasFilterOrWorkspaceQuery
};

const LEGACY_HASH_ROUTE_PREFIXES = [
  'klinik',
  'bireysel',
  'psikodinamik',
  'deneysel',
  'hakkinda',
  'hakkimizda',
  'iletisim',
  'kaynaklar',
  'arastirmalar',
  'arastirma',
  'en',
  'patient',
  'everyone',
  'clinical',
  'professional',
  'psychodynamic',
  'experimental',
  'research',
  'about',
  'contact',
  'resources',
  'kullanim-kosullari',
  'yasal',
  'yasal-uyari',
  'gizlilik',
  'terms',
  'legal',
  'privacy',
  'cocuk-ergen-psikiyatrisi',
  'child-adolescent-psychiatry',
  'child-psychiatry',
  'kesfet',
  'explore',
  'hikayemiz',
  'hikaye',
  'journey',
  'our-journey',
  'cinsellik-ve-psikoloji',
  'sexuality-and-psychology',
  'kanit-merkezi',
  'evidence-hub',
  'kanit-agi',
  'kanit-takimyildizi',
  'evidence-constellation',
  'receteleme-asistani',
  'prescribing-assistant',
  'merak',
  'curiosity',
  'psychopedia',
  'psikopedi',
  'phenomena'
];

export function isLegacyHashRoute(hash: string): boolean {
  if (!hash || hash.length <= 1) return false;
  if (hash.startsWith('#/')) return true;
  const firstSegment = hash.slice(1).split(/[/?#]/)[0]?.toLowerCase() || '';
  return (
    LEGACY_HASH_ROUTE_PREFIXES.includes(firstSegment) ||
    Boolean(SLUG_TO_SECTION[firstSegment])
  );
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeLinkTag(rel: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  document.querySelectorAll(selector).forEach((el) => el.remove());
}

function upsertJsonLdScript(jsonLd: Record<string, unknown> | undefined): void {
  const existingDynamic = document.getElementById('dynamic-seo-jsonld') as HTMLScriptElement | null;
  document.querySelectorAll('script[type="application/ld+json"]').forEach((el) => {
    if (!jsonLd || el !== existingDynamic) {
      el.remove();
    }
  });
  if (!jsonLd) {
    return;
  }
  let script = existingDynamic;
  if (!script || !script.isConnected) {
    script = document.createElement('script');
    script.id = 'dynamic-seo-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

/**
 * Parse route state from window.location.pathname or legacy hash routes
 */
export function parseRouteFromUrl(): RouteState | null {
  try {
    if (typeof window === 'undefined') return null;

    const pathname = window.location.pathname;
    const hash = window.location.hash;

    // 1. Only treat hash as a legacy SPA route if it starts with #/ or matches a known portal slug;
    //    preserve normal in-page #anchor links untouched.
    if (isLegacyHashRoute(hash)) {
      const parsedFromHash = resolveRouteFromPath(hash);
      if (parsedFromHash.isNotFound) {
        return parsedFromHash;
      }
      const cleanPath = getRoutePath(
        parsedFromHash.portal,
        parsedFromHash.section,
        parsedFromHash.targetId,
        parsedFromHash.lang || 'tr'
      );
      window.history.replaceState(null, '', cleanPath);
      return parsedFromHash;
    }

    // 2. Parse clean HTML5 pathname (including /en and /en/...)
    if (pathname && pathname !== '/') {
      return resolveRouteFromPath(pathname);
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Update the URL pathname (and optional validated query string) using HTML5 history API
 */
export function updateRouteUrl(
  route: RouteState,
  replace: boolean = false,
  preserveSearch: string = ''
): void {
  try {
    if (typeof window === 'undefined') return;
    if (route.isNotFound) return;

    const newPath = getRoutePath(
      route.portal,
      route.section,
      route.targetId,
      route.lang || 'tr'
    );
    const normalizedSearch = preserveSearch
      ? preserveSearch.startsWith('?')
        ? preserveSearch
        : `?${preserveSearch}`
      : '';
    const targetUrl = `${newPath}${normalizedSearch}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;

    if (currentUrl !== targetUrl) {
      if (replace) {
        window.history.replaceState(null, '', targetUrl);
      } else {
        window.history.pushState(null, '', targetUrl);
      }
    }
  } catch {
    // fallback
  }
}

/**
 * Update document title dynamically based on active state
 */
export function syncDocumentTitle(title: string, _lang: AppLanguage = 'tr'): void {
  try {
    if (typeof document === 'undefined') return;
    document.title = `${title} | TRPsikiyatri`;
  } catch {
    // ignore
  }
}

export function getRobotsDirectiveForRoute(route: RouteState, search: string = ''): string {
  const shouldNoIndex = Boolean(
    isNoIndexRoute(route) || hasFilterOrWorkspaceQuery(route.portal, search)
  );
  return shouldNoIndex
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
}

let seoSyncSequence = 0;

/**
 * Update complete SEO metadata (html[lang], title, description, robots, canonical,
 * reciprocal hreflang alternates, OpenGraph, Twitter, and route-level JSON-LD).
 * Synchronously updates lang & robots while lazy-loading full seoConfig metadata off the critical startup path.
 */
export function syncSeoMetadata(
  route: RouteState,
  customTitle?: string,
  customDesc?: string,
  activeSearch?: string
): void {
  try {
    if (typeof document === 'undefined') return;

    const currentSeq = ++seoSyncSequence;
    const syncLang: AppLanguage = route.lang === 'en' ? 'en' : 'tr';
    const effectiveSearch =
      activeSearch !== undefined
        ? activeSearch
        : typeof window !== 'undefined'
        ? window.location.search
        : '';

    document.documentElement.lang = syncLang;
    upsertMetaTag('name', 'robots', getRobotsDirectiveForRoute(route, effectiveSearch));
    if (customTitle) {
      document.title = customTitle;
    }
    if (route.isNotFound) {
      removeLinkTag('canonical');
      removeLinkTag('alternate', 'tr');
      removeLinkTag('alternate', 'en');
      removeLinkTag('alternate', 'x-default');
      upsertJsonLdScript(undefined);
    }

    const canonicalHref = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
    const expectedHomePath = syncLang === 'en' ? '/en' : '/';
    let staticHomeMetaAlreadySynced = false;
    if (
      route.portal === 'home' &&
      !route.isNotFound &&
      !customTitle &&
      !customDesc &&
      !effectiveSearch &&
      canonicalHref
    ) {
      try {
        staticHomeMetaAlreadySynced = new URL(canonicalHref).pathname === expectedHomePath;
      } catch {
        staticHomeMetaAlreadySynced = false;
      }
    }
    if (staticHomeMetaAlreadySynced) {
      return;
    }

    void import('./seoConfig')
      .then(({ getSeoMetadataForRoute }) => {
        if (currentSeq !== seoSyncSequence || typeof document === 'undefined') return;

        const seo = getSeoMetadataForRoute(route);
        const title = customTitle || seo.title;
        const description = customDesc || seo.description;
        const ogImageUrl = `${PRODUCTION_DOMAIN}/og-cover.jpg`;
        const robotsDirective = Boolean(
          seo.is404 || seo.noIndex || hasFilterOrWorkspaceQuery(route.portal, effectiveSearch)
        )
          ? 'noindex, follow'
          : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

        // 0. Document lang attribute
        document.documentElement.lang = seo.lang;

        // 1. Document Title
        document.title = title;

        // 2. Meta Description & Robots (clean canonicals; noindex on query/filter workspace states)
        upsertMetaTag('name', 'description', description);
        upsertMetaTag('name', 'robots', robotsDirective);

        // 3. Canonical URL & Bilingual hreflang Alternates (omitted on 404 routes)
        if (seo.is404) {
          removeLinkTag('canonical');
          removeLinkTag('alternate', 'tr');
          removeLinkTag('alternate', 'en');
          removeLinkTag('alternate', 'x-default');
        } else {
          upsertLinkTag('canonical', seo.canonicalUrl);
          upsertLinkTag('alternate', seo.alternateUrls.tr, 'tr');
          upsertLinkTag('alternate', seo.alternateUrls.en, 'en');
          upsertLinkTag('alternate', seo.alternateUrls.xDefault, 'x-default');
        }

        // 4. OpenGraph Tags
        upsertMetaTag('property', 'og:type', seo.ogType);
        upsertMetaTag('property', 'og:site_name', seo.siteName);
        upsertMetaTag('property', 'og:locale', seo.ogLocale);
        upsertMetaTag('property', 'og:locale:alternate', seo.lang === 'en' ? 'tr_TR' : 'en_US');
        upsertMetaTag('property', 'og:title', title);
        upsertMetaTag('property', 'og:description', description);
        upsertMetaTag(
          'property',
          'og:url',
          seo.is404 ? window.location.href : seo.canonicalUrl
        );
        upsertMetaTag('property', 'og:image', ogImageUrl);

        // 5. Twitter Card Tags
        upsertMetaTag('name', 'twitter:title', title);
        upsertMetaTag('name', 'twitter:description', description);
        upsertMetaTag('name', 'twitter:image', ogImageUrl);

        // 6. Dynamic Route-Level Schema.org JSON-LD (removes #static-seo-jsonld when runtime takes over)
        upsertJsonLdScript(seo.jsonLd);
      })
      .catch(() => {
        // Ignore dynamic SEO chunk failures offline
      });
  } catch {
    // ignore
  }
}
