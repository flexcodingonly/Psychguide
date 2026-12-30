import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import {
  renderStaticRouteHtml,
  renderRouteMarkdown,
  buildNotFoundRouteSpec,
  type SerializedSeoRoute
} from './scripts/seoHtmlRenderer.mjs';
import { resolveConfiguredPrimaryDomain } from './src/utils/domainConfig.ts';
import { calculateQtcMetrics, type QtcGender } from './src/utils/qtcCalculator.ts';
import {
  buildStaticRoutePath,
  filterAndRankSearchEntries,
  isApprovedSearchIndexEntry,
  type SearchIndexRecord
} from './src/utils/searchFilter.ts';
import { SYMPTOM_SLUG_PAIRS } from './src/data/symptomSlugPairs.generated.ts';
import { INTERNAL_SEARCH_SYNONYM_MAP } from './src/i18n/seoKeywordRegistry.ts';
import type { AppLanguage, NavSection, UserPortalMode } from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, 'dist');
const distIndexPath = path.resolve(distDir, 'index.html');
const hasBuiltDist = fs.existsSync(distIndexPath);
const isExplicitDev =
  process.env.NODE_ENV === 'development' ||
  process.env.npm_lifecycle_event === 'dev';
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (hasBuiltDist && !isExplicitDev);

const MAX_STATIC_CACHE_ENTRIES = 600;
const MAX_STATIC_CACHE_BYTES = 32 * 1024 * 1024;
const MAX_SINGLE_CACHE_ENTRY_BYTES = 4 * 1024 * 1024;
const STATIC_ASSET_EXT_RE = /\.(js|css|map|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|json|xml|txt|md)$/i;

function resolveServerPort(): { port: number; portGuardTriggered: boolean } {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && args[i + 1]) {
      const parsed = parseInt(args[i + 1], 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) {
        return { port: parsed, portGuardTriggered: false };
      }
    } else if (args[i].startsWith('--port=')) {
      const parsed = parseInt(args[i].slice('--port='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) {
        return { port: parsed, portGuardTriggered: false };
      }
    }
  }
  const appPort = process.env.APP_PORT;
  if (appPort) {
    const parsed = parseInt(appPort, 10);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) {
      return { port: parsed, portGuardTriggered: false };
    }
  }
  const envPort = process.env.PORT;
  const nginxPort = process.env.NGINX_PORT;
  if (envPort && (!nginxPort || envPort !== nginxPort)) {
    const parsed = parseInt(envPort, 10);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) {
      return { port: parsed, portGuardTriggered: false };
    }
  }
  const portGuardTriggered = Boolean(envPort && nginxPort && envPort === nginxPort);
  const fallback = parseInt(process.env.DEFAULT_APP_PORT || '3000', 10);
  return {
    port: Number.isFinite(fallback) && fallback >= 1 && fallback <= 65535 ? fallback : 3000,
    portGuardTriggered
  };
}

const { port: PORT, portGuardTriggered } = resolveServerPort();
const PRODUCTION_DOMAIN = resolveConfiguredPrimaryDomain();
const PRIMARY_HOSTNAME = new URL(PRODUCTION_DOMAIN).hostname.toLowerCase();

interface SeoRoutesFile {
  routes: Record<string, SerializedSeoRoute>;
  noIndexRoutes: Record<string, SerializedSeoRoute>;
}

function loadSeoRoutes(): SeoRoutesFile {
  const candidates = [
    path.resolve(__dirname, 'dist/seo-routes.json'),
    path.resolve(__dirname, 'public/seo-routes.json')
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as Partial<SeoRoutesFile>;
        if (parsed.routes && typeof parsed.routes === 'object') {
          return {
            routes: parsed.routes,
            noIndexRoutes: parsed.noIndexRoutes || {}
          };
        }
      }
    } catch (err) {
      console.error(`[server] Failed to parse SEO route catalog (${path.basename(filePath)}):`, (err as Error).message);
    }
  }
  return { routes: {}, noIndexRoutes: {} };
}

let SEO_ROUTES_DATA = loadSeoRoutes();

// Legacy alias redirect/lookup normalization so alternate slugs resolve gracefully
const LEGACY_PATH_ALIASES: Record<string, string> = {
  '/index.html': '/',
  '/hakkimizda': '/hakkinda',
  '/en/hakkimizda': '/en/about',
  '/hikaye': '/hikayemiz',
  '/en/our-journey': '/en/journey',
  '/arastirma': '/arastirmalar',
  '/en/child-psychiatry': '/en/child-adolescent-psychiatry',
  '/kanit-takimyildizi': '/kanit-agi',
  '/psikopedi': '/psychopedia',
  '/en/psikopedi': '/en/psychopedia',
  '/psychopedia/phenomena': '/phenomena',
  '/en/psychopedia/phenomena': '/en/phenomena',
  '/bireysel/belirtiler/avolisyon-nedir': '/bireysel/belirtiler/avolisiyon-nedir',
  '/bireysel/yaygin-sikayetler': '/bireysel/belirtiler',
  '/bireysel/disorders': '/bireysel/hastaliklar',
  '/en/everyone/disorders': '/en/everyone/conditions',
  '/bireysel/hastalik/depression': '/bireysel/hastalik/depresyon',
  '/bireysel/hastalik/anxiety': '/bireysel/hastalik/anksiyete',
  '/bireysel/hastalik/yab': '/bireysel/hastalik/anksiyete',
  '/bireysel/hastalik/panic': '/bireysel/hastalik/panik-atak',
  '/bireysel/hastalik/panik': '/bireysel/hastalik/panik-atak',
  '/bireysel/hastalik/ocd': '/bireysel/hastalik/okb',
  '/bireysel/hastalik/adhd': '/bireysel/hastalik/dehb',
  '/bireysel/hastalik/ptsd': '/bireysel/hastalik/tssb',
  '/bireysel/hastalik/travma': '/bireysel/hastalik/tssb',
  '/bireysel/hastalik/social_anxiety': '/bireysel/hastalik/sosyal-kaygi',
  '/bireysel/hastalik/social-anxiety': '/bireysel/hastalik/sosyal-kaygi',
  '/bireysel/hastalik/sosyal-fobi': '/bireysel/hastalik/sosyal-kaygi',
  '/bireysel/hastalik/sosyal_fobi': '/bireysel/hastalik/sosyal-kaygi',
  '/bireysel/hastalik/sosyalfobi': '/bireysel/hastalik/sosyal-kaygi',
  '/bireysel/hastalik/insomnia': '/bireysel/hastalik/uykusuzluk',
  '/bireysel/hastalik/uyku': '/bireysel/hastalik/uykusuzluk',
  '/bireysel/hastalik/insomni': '/bireysel/hastalik/uykusuzluk',
  '/bireysel/hastalik/somatization': '/bireysel/hastalik/bedensellestirme',
  '/bireysel/hastalik/hipokondriazis': '/bireysel/hastalik/bedensellestirme',
  '/bireysel/hastalik/hastalik-kaygisi': '/bireysel/hastalik/bedensellestirme',
  '/bireysel/hastalik/somatic': '/bireysel/hastalik/bedensellestirme',
  '/bireysel/hastalik/illness_anxiety': '/bireysel/hastalik/bedensellestirme',
  '/bireysel/hastalik/schizophrenia': '/bireysel/hastalik/sizofreni',
  '/bireysel/hastalik/psikoz': '/bireysel/hastalik/sizofreni',
  '/bireysel/hastalik/eating_disorders': '/bireysel/hastalik/yeme-bozuklugu',
  '/bireysel/hastalik/eating-disorders': '/bireysel/hastalik/yeme-bozuklugu',
  '/bireysel/hastalik/yeme_bozukluklari': '/bireysel/hastalik/yeme-bozuklugu',
  '/bireysel/hastalik/anoreksiya': '/bireysel/hastalik/yeme-bozuklugu',
  '/bireysel/hastalik/bulimiya': '/bireysel/hastalik/yeme-bozuklugu',
  '/bireysel/hastalik/burnout': '/bireysel/hastalik/tukenmislik',
  '/bireysel/hastalik/tukenmislik-sendromu': '/bireysel/hastalik/tukenmislik',
  '/bireysel/hastalik/addiction': '/bireysel/hastalik/bagimlilik',
  '/bireysel/hastalik/alkol-bagimliligi': '/bireysel/hastalik/bagimlilik',
  '/bireysel/hastalik/grief': '/bireysel/hastalik/yas',
  '/bireysel/hastalik/komplike-yas': '/bireysel/hastalik/yas',
  '/bireysel/hastalik/uzamis-yas': '/bireysel/hastalik/yas',
  '/bireysel/hastalik/prolonged_grief': '/bireysel/hastalik/yas',
  '/bireysel/hastalik/sinir-kisilik': '/bireysel/hastalik/borderline',
  '/bireysel/hastalik/specific_phobia': '/bireysel/hastalik/ozgul-fobi',
  '/bireysel/hastalik/childhood_adhd': '/bireysel/hastalik/cocuk-dehb',
  '/bireysel/hastalik/tourette_tic': '/bireysel/hastalik/tourette-tik',
  '/bireysel/hastalik/binge_eating': '/bireysel/hastalik/tikinircasina-yeme',
  '/bireysel/hastalik/postpartum_psychosis': '/bireysel/hastalik/postpartum-psikoz',
  '/en/everyone/condition/social_anxiety': '/en/everyone/condition/social-anxiety',
  '/en/everyone/condition/eating_disorders': '/en/everyone/condition/eating-disorders',
  '/en/everyone/condition/specific_phobia': '/en/everyone/condition/specific-phobia',
  '/en/everyone/condition/childhood_adhd': '/en/everyone/condition/childhood-adhd',
  '/en/everyone/condition/tourette_tic': '/en/everyone/condition/tourette-tic',
  '/en/everyone/condition/binge_eating': '/en/everyone/condition/binge-eating',
  '/en/everyone/condition/postpartum_psychosis': '/en/everyone/condition/postpartum-psychosis',
  '/en/clinical/references': '/en/clinical/guidelines',
  '/klinik/references': '/klinik/kilavuzlar',
  '/yasal': '/kullanim-kosullari',
  '/yasal-uyari': '/kullanim-kosullari',
  '/gizlilik': '/kullanim-kosullari',
  '/terms': '/kullanim-kosullari',
  '/legal': '/kullanim-kosullari',
  '/privacy': '/kullanim-kosullari',
  '/en/legal': '/en/terms',
  '/en/privacy': '/en/terms',
  '/ilaclarin-psikiyatrik-yan-etkileri/levetirasetam-kepprarage-irritabilite':
    '/ilaclarin-psikiyatrik-yan-etkileri/levetirasetam-keppra-ofke-irritabilite'
};

function prefersMarkdownResponse(req: Request): boolean {
  const accept = String(req.headers.accept || '').toLowerCase();
  if (!accept.includes('text/markdown') && !accept.includes('text/x-markdown')) {
    return false;
  }
  const best = req.accepts(['text/markdown', 'text/x-markdown', 'text/html']);
  return best === 'text/markdown' || best === 'text/x-markdown';
}

function normalizePath(rawUrl: string): string {
  let clean = (rawUrl || '/').split('?')[0].split('#')[0].trim();
  try {
    clean = decodeURIComponent(clean);
  } catch {
    // keep raw if malformed percent-encoding
  }
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (clean.length > 1 && clean.endsWith('/')) clean = clean.slice(0, -1);
  return clean;
}

const CLINICAL_SHORTCUT_PREFIX_RE =
  /^\/(tablolar|degerlendirme|olcekler|tanilar|tedaviler|acil|ozel-alanlar|kilavuzlar)(\/.*)?$/i;

function resolveLegacyRedirectTarget(reqPathRaw: string): string | null {
  const normalized = normalizePath(reqPathRaw);
  const lower = normalized.toLowerCase();
  const direct = LEGACY_PATH_ALIASES[lower];
  if (direct && direct !== lower) {
    return direct;
  }
  const psychTrMatch = lower.match(/^\/psikodinamik\/([0-9]+)$/i);
  if (psychTrMatch) {
    return `/psikodinamik/makale/${psychTrMatch[1]}`;
  }
  const psychEnMatch = lower.match(/^\/en\/psychodynamic\/([0-9]+)$/i);
  if (psychEnMatch) {
    return `/en/psychodynamic/article/${psychEnMatch[1]}`;
  }
  const enClinicalTables = lower.match(/^\/en\/clinical\/tables(\/.*)?$/i);
  if (enClinicalTables) {
    return `/en/clinical/calculators${enClinicalTables[1] || ''}`;
  }
  const enClinicalTreatments = lower.match(/^\/en\/clinical\/treatments(\/.*)?$/i);
  if (enClinicalTreatments) {
    return `/en/clinical/medications${enClinicalTreatments[1] || ''}`;
  }
  const enClinicalSpecial = lower.match(/^\/en\/clinical\/special_areas(\/.*)?$/i);
  if (enClinicalSpecial) {
    return `/en/clinical/special-areas${enClinicalSpecial[1] || ''}`;
  }
  const trClinicalSpecial = lower.match(/^\/klinik\/special_areas(\/.*)?$/i);
  if (trClinicalSpecial) {
    return `/klinik/ozel-alanlar${trClinicalSpecial[1] || ''}`;
  }
  const shortcutMatch = lower.match(CLINICAL_SHORTCUT_PREFIX_RE);
  if (shortcutMatch) {
    return `/klinik/${shortcutMatch[1].toLowerCase()}${shortcutMatch[2] || ''}`;
  }
  if (normalized !== lower && (SEO_ROUTES_DATA.routes[lower] || SEO_ROUTES_DATA.noIndexRoutes[lower])) {
    return lower;
  }
  return null;
}

function resolveRouteFromCatalog(rawUrl: string): { route: SerializedSeoRoute; is404: boolean } {
  const cleanPath = normalizePath(rawUrl).toLowerCase();
  const resolvedAlias = LEGACY_PATH_ALIASES[cleanPath] || cleanPath;

  const exact = SEO_ROUTES_DATA.routes[resolvedAlias];
  if (exact) {
    return { route: exact, is404: false };
  }

  const noIndexHit = SEO_ROUTES_DATA.noIndexRoutes[resolvedAlias];
  if (noIndexHit) {
    return { route: noIndexHit, is404: false };
  }

  if (
    resolvedAlias === '/psychopedia' ||
    resolvedAlias === '/en/psychopedia' ||
    resolvedAlias === '/phenomena' ||
    resolvedAlias === '/en/phenomena'
  ) {
    const isEn = resolvedAlias.startsWith('/en/');
    const isPhenomena = resolvedAlias.endsWith('/phenomena');
    const langCode: 'tr' | 'en' = isEn ? 'en' : 'tr';
    const trPath = isPhenomena ? '/phenomena' : '/psychopedia';
    const enPath = isPhenomena ? '/en/phenomena' : '/en/psychopedia';
    const title = isPhenomena
      ? 'Phenomena — Psychopedia | TRPsych Labs'
      : isEn
      ? 'Psychopedia — The Encyclopedia of Mind & Psychopathology | TRPsych Labs'
      : 'Psychopedia — Psikiyatri ve İnsan Zihni Ansiklopedisi | TRPsych Labs';
    const description = isPhenomena
      ? isEn
        ? 'Beyond the familiar mind. Initial editorial inventory across eight psychiatric and neurocognitive domains.'
        : 'Alışılmış zihnin ötesinde. Sekiz psikiyatrik ve nörobilişsel alanda başlangıç fenomen dizini.'
      : isEn
      ? 'One encyclopedia. Three ways to explore the mind: A–Z Terms, Merak, and Phenomena.'
      : 'Tek bir ansiklopedi. A–Z Terimler, Merak ve Phenomena üzerinden insan zihnini keşfedin.';

    return {
      route: {
        path: resolvedAlias,
        lang: langCode,
        cluster: isPhenomena ? 'phenomena' : 'psychopedia',
        title,
        description,
        canonicalUrl: `${PRODUCTION_DOMAIN}${resolvedAlias}`,
        ogType: 'website',
        ogLocale: isEn ? 'en_US' : 'tr_TR',
        noIndex: false,
        alternateUrls: {
          tr: `${PRODUCTION_DOMAIN}${trPath}`,
          en: `${PRODUCTION_DOMAIN}${enPath}`,
          xDefault: `${PRODUCTION_DOMAIN}${trPath}`
        },
        h1: isPhenomena ? 'Phenomena' : 'Psychopedia',
        lead: description,
        bullets: [],
        relatedLinks: [
          { label: isEn ? 'A–Z Terms' : 'A–Z Terimler', href: isEn ? '/en/everyone/symptoms' : '/bireysel/belirtiler' },
          { label: 'Merak', href: isEn ? '/en/curiosity' : '/merak' }
        ],
        breadcrumbs: [
          { name: isEn ? 'Home' : 'Ana Sayfa', url: `${PRODUCTION_DOMAIN}${isEn ? '/en' : '/'}` },
          { name: isPhenomena ? 'Phenomena' : 'Psychopedia', url: `${PRODUCTION_DOMAIN}${resolvedAlias}` }
        ]
      },
      is404: false
    };
  }

  const isEn = cleanPath === '/en' || cleanPath.startsWith('/en/');
  const notFoundRoute = buildNotFoundRouteSpec(PRODUCTION_DOMAIN, cleanPath, isEn ? 'en' : 'tr');

  return { route: notFoundRoute, is404: true };
}

class ByteBoundedStringCache {
  private readonly store = new Map<string, { value: string; bytes: number }>();
  private readonly maxEntries: number;
  private readonly maxBytes: number;
  private totalBytes = 0;

  constructor(
    maxEntries = MAX_STATIC_CACHE_ENTRIES,
    maxBytes = MAX_STATIC_CACHE_BYTES
  ) {
    this.maxEntries = maxEntries;
    this.maxBytes = maxBytes;
  }

  get(key: string): string | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value;
  }

  set(key: string, value: string): void {
    const bytes = Buffer.byteLength(value, 'utf8');
    if (bytes > MAX_SINGLE_CACHE_ENTRY_BYTES) return;
    const prev = this.store.get(key);
    if (prev) {
      this.totalBytes -= prev.bytes;
      this.store.delete(key);
    }
    while (
      this.store.size >= this.maxEntries ||
      (this.store.size > 0 && this.totalBytes + bytes > this.maxBytes)
    ) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey === undefined) break;
      const oldest = this.store.get(oldestKey);
      if (oldest) this.totalBytes -= oldest.bytes;
      this.store.delete(oldestKey);
    }
    this.store.set(key, { value, bytes });
    this.totalBytes += bytes;
  }
}

function readConfinedFile(baseDir: string, relativePath: string): string | null {
  const cleanRel = relativePath.replace(/^\/+/, '');
  const resolved = path.resolve(baseDir, cleanRel);
  const baseWithSep = baseDir.endsWith(path.sep) ? baseDir : `${baseDir}${path.sep}`;
  if (resolved !== baseDir && !resolved.startsWith(baseWithSep)) {
    return null;
  }
  if (!fs.existsSync(resolved)) return null;
  try {
    if (!fs.statSync(resolved).isFile()) return null;
    return fs.readFileSync(resolved, 'utf-8');
  } catch {
    return null;
  }
}

const LIVE_CANONICAL_HOSTS = new Set<string>([
  'trpsikiyatri.com',
  'www.trpsikiyatri.com',
  'psikiyatri.io',
  'www.psikiyatri.io'
]);

const REDIRECT_TO_PRIMARY_ALIAS_HOSTS = new Set<string>([
  'trpsikiyatri.org',
  'www.trpsikiyatri.org',
  'trpsikiyatri.online',
  'www.trpsikiyatri.online'
]);

const ALLOWED_MCP_HOSTS = new Set<string>([
  PRIMARY_HOSTNAME,
  `www.${PRIMARY_HOSTNAME}`,
  ...LIVE_CANONICAL_HOSTS,
  'localhost',
  '127.0.0.1',
  '[::1]',
  '::1'
]);

function extractHostname(rawHeader: string | undefined): string {
  if (!rawHeader) return '';
  const trimmed = rawHeader.trim().toLowerCase();
  if (trimmed.startsWith('[')) {
    const endBracket = trimmed.indexOf(']');
    if (endBracket !== -1) {
      return trimmed.slice(0, endBracket + 1);
    }
  }
  return trimmed.split(':')[0];
}

function isAllowedMcpHost(req: Request): boolean {
  const host = extractHostname(typeof req.headers.host === 'string' ? req.headers.host : undefined);
  return Boolean(host && ALLOWED_MCP_HOSTS.has(host));
}

function evaluateMcpOrigin(req: Request): { allowed: boolean; originHeader: string | null } {
  const rawOrigin = req.headers.origin;
  if (!rawOrigin || typeof rawOrigin !== 'string') {
    return { allowed: true, originHeader: null };
  }
  try {
    const parsed = new URL(rawOrigin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { allowed: false, originHeader: null };
    }
    const originHost = parsed.hostname.toLowerCase();
    const requestHostHeader = extractHostname(typeof req.headers.host === 'string' ? req.headers.host : undefined);
    if (
      ALLOWED_MCP_HOSTS.has(originHost) &&
      (!requestHostHeader || ALLOWED_MCP_HOSTS.has(requestHostHeader))
    ) {
      return { allowed: true, originHeader: rawOrigin };
    }
    return { allowed: false, originHeader: null };
  } catch {
    return { allowed: false, originHeader: null };
  }
}

const VALID_MCP_PORTALS = new Set<UserPortalMode>([
  'home',
  'explore',
  'patient',
  'professional',
  'evidence_hub',
  'evidence_constellation',
  'prescribing_assistant',
  'psychodynamic',
  'child_psychiatry',
  'sexual_health',
  'neuropsychiatry',
  'resources',
  'experimental',
  'research',
  'about',
  'journey',
  'contact',
  'legal'
]);

const VALID_MCP_SECTIONS = new Set<NavSection>([
  'tables',
  'assessment',
  'scales',
  'disorders',
  'treatments',
  'emergency',
  'special_areas',
  'references'
]);

const REQUIRED_PRODUCTION_ARTIFACTS = [
  'sitemap.xml',
  'sitemap-tr.xml',
  'sitemap-en.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'feed.xml',
  'en/feed.xml',
  'c4bc19f0ed5871f4c62a076cc2ff09b2.txt',
  '.well-known/mcp/server-card.json',
  'search-index-tr.json',
  'search-index-en.json'
];

function evaluateProductionReadiness(cachedTemplate: string | null): {
  healthy: boolean;
  routesLoaded: number;
  templateReady: boolean;
  artifactsReady: boolean;
  bundleAssetsReady: boolean;
  issues: string[];
} {
  const issues: string[] = [];
  const routesLoaded = Object.keys(SEO_ROUTES_DATA.routes).length;
  const hasCoreRoutes = Boolean(SEO_ROUTES_DATA.routes['/'] && SEO_ROUTES_DATA.routes['/en']);

  if (routesLoaded === 0) {
    issues.push('seo_catalog_empty');
  } else if (isProduction && (routesLoaded < 1000 || !hasCoreRoutes)) {
    issues.push('seo_catalog_incomplete');
  }

  const templateReady = !isProduction || Boolean(cachedTemplate && cachedTemplate.includes('<div id="root">'));
  if (!templateReady) {
    issues.push('dist_template_missing');
  }

  let artifactsReady = true;
  let bundleAssetsReady = true;
  if (isProduction) {
    const requiredDistArtifacts = [...REQUIRED_PRODUCTION_ARTIFACTS, '404.html', 'version.json'];
    for (const rel of requiredDistArtifacts) {
      const distTarget = path.resolve(distDir, rel);
      const pubTarget = path.resolve(__dirname, 'public', rel);
      const mustExistInDist = rel === '404.html' || rel === 'version.json';
      const exists = mustExistInDist
        ? fs.existsSync(distTarget)
        : fs.existsSync(distTarget) || fs.existsSync(pubTarget);
      if (!exists) {
        artifactsReady = false;
        issues.push(`missing_artifact:${rel}`);
        break;
      }
    }
    if (cachedTemplate) {
      const assetRefs = [...cachedTemplate.matchAll(/(?:src|href)=["'](\/assets\/[^"'?#]+)["']/g)].map((m) => m[1]);
      for (const ref of assetRefs) {
        const target = path.resolve(distDir, ref.replace(/^\/+/, ''));
        if (!fs.existsSync(target) || fs.statSync(target).size === 0) {
          bundleAssetsReady = false;
          issues.push(`missing_bundle_asset:${ref}`);
          break;
        }
        if (ref.endsWith('.js')) {
          try {
            const jsBody = fs.readFileSync(target, 'utf-8');
            const lazyChunkMatches = [...jsBody.matchAll(/["'](assets\/[^"']+\.(?:js|css))["']/g)].map((m) => m[1]);
            for (const lazyRel of lazyChunkMatches) {
              const lazyTarget = path.resolve(distDir, lazyRel);
              if (!fs.existsSync(lazyTarget) || fs.statSync(lazyTarget).size === 0) {
                bundleAssetsReady = false;
                issues.push(`missing_lazy_asset:/${lazyRel}`);
                break;
              }
            }
            if (!bundleAssetsReady) break;
          } catch {
            bundleAssetsReady = false;
            issues.push(`unreadable_bundle_asset:${ref}`);
            break;
          }
        }
      }
    }
  }

  return {
    healthy: issues.length === 0,
    routesLoaded,
    templateReady,
    artifactsReady,
    bundleAssetsReady,
    issues
  };
}

export async function createApp(options?: { isProductionOverride?: boolean }) {
  const effectiveProduction = options?.isProductionOverride ?? isProduction;
  const app = express();

  const textFileCache = new ByteBoundedStringCache();
  const prerenderHtmlCache = new ByteBoundedStringCache();
  const prerenderMdCache = new ByteBoundedStringCache();
  const searchIndexCache = new Map<AppLanguage, SearchIndexRecord[]>();

  let cachedDistTemplate: string | null = null;
  if (effectiveProduction) {
    if (fs.existsSync(distIndexPath)) {
      try {
        cachedDistTemplate = fs.readFileSync(distIndexPath, 'utf-8');
      } catch (err) {
        console.error('[server] Unable to read dist/index.html:', (err as Error).message);
      }
    } else {
      console.error('[server] Production mode active but dist/index.html is missing.');
    }
  }

  const startupReadiness = evaluateProductionReadiness(cachedDistTemplate);
  if (effectiveProduction && !startupReadiness.healthy) {
    console.error(`[server] Production readiness degraded: ${startupReadiness.issues.join(', ')}`);
  }

  function loadCachedPublicFile(relPath: string): string | null {
    if (effectiveProduction) {
      const cached = textFileCache.get(relPath);
      if (cached !== undefined) return cached;
    }
    const candidates = effectiveProduction
      ? [path.resolve(distDir, relPath), path.resolve(__dirname, 'public', relPath)]
      : [path.resolve(__dirname, 'public', relPath), path.resolve(distDir, relPath)];

    for (const target of candidates) {
      try {
        if (fs.existsSync(target) && fs.statSync(target).isFile()) {
          const content = fs.readFileSync(target, 'utf-8');
          if (effectiveProduction) {
            textFileCache.set(relPath, content);
          }
          return content;
        }
      } catch {
        // try next candidate
      }
    }
    return null;
  }

  function loadApprovedSearchIndex(lang: AppLanguage): SearchIndexRecord[] {
    if (effectiveProduction) {
      const cached = searchIndexCache.get(lang);
      if (cached) return cached;
    }
    const idxFile = lang === 'en' ? 'search-index-en.json' : 'search-index-tr.json';
    const rawText = loadCachedPublicFile(idxFile);
    if (!rawText) return [];
    try {
      const parsed = JSON.parse(rawText) as unknown;
      const list: SearchIndexRecord[] = Array.isArray(parsed)
        ? (parsed as SearchIndexRecord[])
        : Array.isArray((parsed as { entries?: SearchIndexRecord[] })?.entries)
          ? (parsed as { entries: SearchIndexRecord[] }).entries
          : Array.isArray((parsed as { items?: SearchIndexRecord[] })?.items)
            ? (parsed as { items: SearchIndexRecord[] }).items
            : [];
    const approvedList = list.filter(isApprovedSearchIndexEntry);
    if (effectiveProduction) {
      searchIndexCache.set(lang, approvedList);
    }
    return approvedList;
    } catch {
      return [];
    }
  }

  const isIframeSandbox = Boolean(process.env.CSP_HEADER_VALUE);
  const productionCsp =
    "default-src 'self'; script-src 'self' https://www.googletagmanager.com https://tagmanager.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com; connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'";

  // Security, HTTPS & referrer headers (preserve AI Studio iframe preview compatibility)
  app.use((req: Request, res: Response, next: NextFunction) => {
    const rawForwardedProto = String(req.headers['x-forwarded-proto'] || '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const isHttpsRequest = req.secure || rawForwardedProto === 'https';

    if (
      effectiveProduction &&
      !isIframeSandbox &&
      (req.method === 'GET' || req.method === 'HEAD') &&
      req.path !== '/health' &&
      req.path !== '/healthz'
    ) {
      const hostHeader = String(req.headers.host || '').trim();
      const hostOnly = extractHostname(hostHeader);
      if (hostOnly === 'www.trpsikiyatri.com') {
        return res.redirect(301, `https://trpsikiyatri.com${req.originalUrl}`);
      }
      if (REDIRECT_TO_PRIMARY_ALIAS_HOSTS.has(hostOnly)) {
        return res.redirect(301, `https://trpsikiyatri.com${req.originalUrl}`);
      }
      if (hostOnly === 'www.psikiyatri.io') {
        return res.redirect(301, `https://psikiyatri.io${req.originalUrl}`);
      }
      if (!isHttpsRequest && rawForwardedProto === 'http' && LIVE_CANONICAL_HOSTS.has(hostOnly)) {
        return res.redirect(301, `https://${hostHeader}${req.originalUrl}`);
      }
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');

    if (effectiveProduction && !isIframeSandbox) {
      res.setHeader('X-Frame-Options', 'SAMEORIGIN');
      res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
      res.setHeader('Content-Security-Policy', productionCsp);
      if (isHttpsRequest) {
        res.setHeader('Strict-Transport-Security', 'max-age=31536000');
      }
    }

    const reqPath = (req.path || '/').toLowerCase();
    const isExplicitSensitiveDotPath =
      /(^|\/)\.env(?:\.|$)/i.test(reqPath) ||
      /(^|\/)\.git(?:\/|$)/i.test(reqPath) ||
      /(^|\/)\.aistudio(?:\/|$)/i.test(reqPath) ||
      /(^|\/)\.(?:htaccess|htpasswd|ds_store|npmrc|yarnrc)$/i.test(reqPath);
    const isSensitiveRootFile =
      /^\/(package(-lock)?\.json|bun\.lock|tsconfig\.json|vite\.config\..*|server\.ts|metadata\.json|seo[_-].*\.json)$/i.test(
        reqPath
      ) || /^\/(?:reports|editorial-archive)(?:\/|$)/i.test(reqPath);
    const isProductionOnlyBlockedPath =
      effectiveProduction &&
      (/\/\.(?!well-known(?:\/|$))/i.test(reqPath) ||
        /^\/(src|scripts|tests|node_modules)\//i.test(reqPath) ||
        /\.md$/i.test(reqPath) ||
        /\.map$/i.test(reqPath));

    if (isExplicitSensitiveDotPath || isSensitiveRootFile || isProductionOnlyBlockedPath) {
      return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
    }

    next();
  });

  // 0. Lightweight Health & Readiness Endpoint
  for (const healthPath of ['/health', '/healthz']) {
    app.get(healthPath, (_req: Request, res: Response) => {
      const readiness = evaluateProductionReadiness(cachedDistTemplate);
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Robots-Tag', 'noindex');
      return res.status(readiness.healthy ? 200 : 503).json({
        status: readiness.healthy ? 'ok' : 'degraded',
        mode: effectiveProduction ? 'production' : 'development',
        routesLoaded: readiness.routesLoaded,
        templateReady: readiness.templateReady,
        artifactsReady: readiness.artifactsReady,
        bundleAssetsReady: readiness.bundleAssetsReady
      });
    });
  }

  // 1. Robots.txt explicit route
  app.get('/robots.txt', (_req: Request, res: Response) => {
    const robotsText = loadCachedPublicFile('robots.txt');
    if (robotsText !== null) {
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.type('text/plain; charset=utf-8').send(robotsText);
    }
    return res
      .type('text/plain; charset=utf-8')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${PRODUCTION_DOMAIN}/sitemap.xml\n`);
  });

  // 2. Bilingual & Language-Segmented Sitemaps (always serve canonical trpsikiyatri.com sitemap inventory)
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const xml = loadCachedPublicFile('sitemap.xml');
    if (xml !== null) {
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.type('application/xml; charset=utf-8').send(xml);
    }
    return res.status(404).send('Sitemap not found');
  });

  app.get('/sitemap-trpsikiyatri.xml', (_req: Request, res: Response) => {
    res.redirect(301, '/sitemap.xml');
  });

  for (const mapName of ['sitemap-tr.xml', 'sitemap-en.xml']) {
    app.get(`/${mapName}`, (_req: Request, res: Response) => {
      const xml = loadCachedPublicFile(mapName);
      if (xml !== null) {
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.type('application/xml; charset=utf-8').send(xml);
      }
      return res.status(404).send('Sitemap not found');
    });
  }

  for (const feedSpec of [
    { route: '/feed.xml', file: 'feed.xml' },
    { route: '/en/feed.xml', file: 'en/feed.xml' }
  ]) {
    app.get(feedSpec.route, (_req: Request, res: Response) => {
      const rss = loadCachedPublicFile(feedSpec.file);
      if (rss !== null) {
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.type('application/rss+xml; charset=utf-8').send(rss);
      }
      return res.status(404).send('Feed not found');
    });
  }

  app.get('/c4bc19f0ed5871f4c62a076cc2ff09b2.txt', (_req: Request, res: Response) => {
    const keyTxt = loadCachedPublicFile('c4bc19f0ed5871f4c62a076cc2ff09b2.txt');
    if (keyTxt !== null) {
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.type('text/plain; charset=utf-8').send(keyTxt);
    }
    return res.status(404).send('Not Found');
  });

  // 2b. AI Discoverability llms.txt routes & Lazy Language Search Indexes
  for (const llmsFile of ['llms.txt', 'llms-full.txt']) {
    app.get(`/${llmsFile}`, (_req: Request, res: Response) => {
      const txt = loadCachedPublicFile(llmsFile);
      if (txt !== null) {
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.type('text/plain; charset=utf-8').send(txt);
      }
      return res.status(404).send(`${llmsFile} not found`);
    });
  }

  for (const idxFile of ['search-index-tr.json', 'search-index-en.json']) {
    app.get(`/${idxFile}`, (_req: Request, res: Response) => {
      const jsonText = loadCachedPublicFile(idxFile);
      if (jsonText !== null) {
        res.setHeader('Cache-Control', 'no-cache, must-revalidate');
        return res.type('application/json; charset=utf-8').send(jsonText);
      }
      return res.status(404).send(`${idxFile} not found`);
    });
  }

  // 2c. RFC 9116 security.txt & SEP-1649 MCP Server Card
  app.get('/.well-known/security.txt', (_req: Request, res: Response) => {
    const secText = loadCachedPublicFile('.well-known/security.txt');
    if (secText !== null) {
      return res.type('text/plain; charset=utf-8').send(secText);
    }
    return res.status(404).send('Not Found');
  });

  app.get('/.well-known/mcp/server-card.json', (_req: Request, res: Response) => {
    const cardText = loadCachedPublicFile('.well-known/mcp/server-card.json');
    if (cardText !== null) {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
      return res.type('application/json; charset=utf-8').send(cardText);
    }
    return res.status(404).json({ error: 'MCP server card not found' });
  });

  // 2d. Hardened read-only MCP Streamable HTTP endpoint (/mcp) with Host/Origin validation, protocol check & bounded rate limiting
  const MCP_RATE_WINDOW_MS = 60_000;
  const MCP_RATE_MAX_REQUESTS = 60;
  const MCP_RATE_MAX_IPS = 2000;
  const mcpRateBuckets = new Map<string, { count: number; resetAt: number }>();

  app.use('/mcp', (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Robots-Tag', 'noindex');
    res.setHeader('Cache-Control', 'no-store');

    if (!isAllowedMcpHost(req)) {
      return res.status(403).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32001, message: 'Forbidden Host header for MCP endpoint' }
      });
    }

    const originCheck = evaluateMcpOrigin(req);
    if (!originCheck.allowed) {
      return res.status(403).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32001, message: 'Forbidden origin for MCP endpoint' }
      });
    }
    if (originCheck.originHeader) {
      res.setHeader('Access-Control-Allow-Origin', originCheck.originHeader);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, MCP-Protocol-Version');
    }
    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }

    const protoVersionHeader = req.headers['mcp-protocol-version'];
    if (typeof protoVersionHeader === 'string' && protoVersionHeader.trim()) {
      const cleanProto = protoVersionHeader.trim();
      if (cleanProto !== '2024-11-05' && cleanProto !== '2025-03-26') {
        return res.status(400).json({
          jsonrpc: '2.0',
          id: null,
          error: { code: -32600, message: `Unsupported MCP-Protocol-Version: ${cleanProto}` }
        });
      }
    }

    const now = Date.now();
    const rateKey = req.socket.remoteAddress || req.ip || 'unknown';
    let bucket = mcpRateBuckets.get(rateKey);
    if (!bucket || now >= bucket.resetAt) {
      if (mcpRateBuckets.size >= MCP_RATE_MAX_IPS) {
        for (const [k, v] of mcpRateBuckets.entries()) {
          if (now >= v.resetAt) mcpRateBuckets.delete(k);
          if (mcpRateBuckets.size < MCP_RATE_MAX_IPS) break;
        }
        if (mcpRateBuckets.size >= MCP_RATE_MAX_IPS) {
          const oldestKey = mcpRateBuckets.keys().next().value;
          if (oldestKey !== undefined) mcpRateBuckets.delete(oldestKey);
        }
      }
      bucket = { count: 0, resetAt: now + MCP_RATE_WINDOW_MS };
    }
    bucket.count += 1;
    mcpRateBuckets.delete(rateKey);
    mcpRateBuckets.set(rateKey, bucket);

    if (bucket.count > MCP_RATE_MAX_REQUESTS) {
      const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32029, message: 'Rate limit exceeded for MCP endpoint' }
      });
    }

    return next();
  });

  app.get('/mcp', (req: Request, res: Response) => {
    const accept = String(req.headers.accept || '').toLowerCase();
    if (accept.includes('text/event-stream') && !accept.includes('application/json') && !accept.includes('*/*')) {
      return res.status(405).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32000, message: 'SSE stream not opened on stateless GET /mcp' }
      });
    }
    res.status(200).json({
      name: 'TRPsikiyatri / TRPsych Labs Reference',
      version: '1.0.0',
      protocol: 'mcp',
      transport: 'streamable-http',
      supportedProtocolVersions: ['2025-03-26', '2024-11-05'],
      serverCard: `${PRODUCTION_DOMAIN}/.well-known/mcp/server-card.json`,
      documentationUrl: `${PRODUCTION_DOMAIN}/llms.txt`
    });
  });

  app.delete('/mcp', (_req: Request, res: Response) => {
    res.status(405).json({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32000, message: 'Session termination is unsupported on stateless /mcp endpoint' }
    });
  });

  app.post('/mcp', express.json({ limit: '16kb' }), (req: Request, res: Response) => {
    const rawBody = req.body;
    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return res.status(400).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Invalid Request: expected JSON-RPC object' }
      });
    }

    const body = rawBody as {
      jsonrpc?: unknown;
      id?: string | number | null;
      method?: unknown;
      params?: Record<string, unknown>;
    };
    const id = body.id ?? null;

    if (body.jsonrpc !== '2.0' || typeof body.method !== 'string' || !body.method.trim()) {
      return res.status(400).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32600, message: 'Invalid Request: jsonrpc must equal "2.0" and method must be a string' }
      });
    }

    const method = body.method.trim();

    if (method === 'notifications/initialized' || (method.startsWith('notifications/') && body.id === undefined)) {
      return res.status(202).end();
    }

    if (method === 'initialize') {
      const requestedVersion =
        typeof body.params?.protocolVersion === 'string' ? body.params.protocolVersion : '2025-03-26';
      const negotiatedVersion =
        requestedVersion === '2024-11-05' || requestedVersion === '2025-03-26'
          ? requestedVersion
          : '2025-03-26';
      return res.status(200).json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: negotiatedVersion,
          serverInfo: { name: 'trpsikiyatri-mcp', version: '1.0.0' },
          capabilities: { tools: { listChanged: false }, resources: { subscribe: false, listChanged: false } }
        }
      });
    }

    if (method === 'ping') {
      return res.status(200).json({
        jsonrpc: '2.0',
        id,
        result: {}
      });
    }

    if (method === 'tools/list') {
      return res.status(200).json({
        jsonrpc: '2.0',
        id,
        result: {
          tools: [
            {
              name: 'search_psychiatry_reference',
              description:
                'Search approved TRPsikiyatri bilingual DSM-5-TR/ICD-11 disorders, psychotropic drug monographs, Psychiatry A-Z symptoms, and validated clinical scales.',
              inputSchema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  query: {
                    type: 'string',
                    minLength: 1,
                    maxLength: 160,
                    description: 'Search keyword in Turkish or English (1-160 characters).'
                  },
                  lang: { type: 'string', enum: ['tr', 'en'] }
                },
                required: ['query']
              }
            },
            {
              name: 'resolve_psychiatry_route',
              description:
                'Resolve a validated TRPsikiyatri portal section or entity identifier to its canonical Turkish or English URL.',
              inputSchema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  portal: { type: 'string', enum: Array.from(VALID_MCP_PORTALS) },
                  section: { type: 'string', enum: Array.from(VALID_MCP_SECTIONS) },
                  targetId: { type: 'string', minLength: 1, maxLength: 120 },
                  lang: { type: 'string', enum: ['tr', 'en'] }
                },
                required: ['portal']
              }
            },
            {
              name: 'calculate_qtc_interval',
              description:
                'Calculate Fridericia, Bazett, Framingham, and Hodges corrected QT interval for educational psychopharmacology review.',
              inputSchema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  qtMs: { type: 'number', minimum: 200, maximum: 800, description: 'Uncorrected QT interval in ms (200-800).' },
                  heartRateBpm: { type: 'number', minimum: 30, maximum: 220, description: 'Heart rate in bpm (30-220).' },
                  gender: { type: 'string', enum: ['male', 'female'] }
                },
                required: ['qtMs', 'heartRateBpm']
              }
            }
          ]
        }
      });
    }

    if (method === 'tools/call') {
      const params = (body.params || {}) as { name?: unknown; arguments?: unknown };
      const toolName = typeof params.name === 'string' ? params.name : '';
      if (params.arguments !== undefined && (!params.arguments || typeof params.arguments !== 'object' || Array.isArray(params.arguments))) {
        return res.status(200).json({
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: 'Invalid params: arguments must be an object' }
        });
      }
      const args = (params.arguments || {}) as Record<string, unknown>;

      if (toolName === 'search_psychiatry_reference') {
        if (typeof args.query !== 'string') {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid params: query must be a string' }
          });
        }
        const q = args.query.trim();
        if (!q || q.length > 160) {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid params: query must be 1-160 characters' }
          });
        }
        if (args.lang !== undefined && args.lang !== 'tr' && args.lang !== 'en') {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid params: lang must be "tr" or "en"' }
          });
        }
        const lang: AppLanguage = args.lang === 'en' ? 'en' : 'tr';
        const approvedEntries = loadApprovedSearchIndex(lang);
        const matches = filterAndRankSearchEntries(approvedEntries, q, lang, INTERNAL_SEARCH_SYNONYM_MAP);
        return res.status(200).json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    query: q,
                    lang,
                    totalMatches: matches.length,
                    matches,
                    disclaimer:
                      lang === 'en'
                        ? 'Educational reference only; approved content only; not a substitute for clinical evaluation.'
                        : 'Yalnızca onaylı eğitim ve başvuru içeriği sunulur; bireysel tıbbi muayene yerine geçmez.'
                  },
                  null,
                  2
                )
              }
            ]
          }
        });
      }

      if (toolName === 'resolve_psychiatry_route') {
        const portalRaw = typeof args.portal === 'string' ? args.portal.trim() : '';
        if (!VALID_MCP_PORTALS.has(portalRaw as UserPortalMode)) {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid params: unsupported portal identifier' }
          });
        }
        const portal = portalRaw as UserPortalMode;

        let section: NavSection | undefined;
        if (args.section !== undefined) {
          const secRaw = typeof args.section === 'string' ? args.section.trim() : '';
          if (!VALID_MCP_SECTIONS.has(secRaw as NavSection)) {
            return res.status(200).json({
              jsonrpc: '2.0',
              id,
              error: { code: -32602, message: 'Invalid params: unsupported section identifier' }
            });
          }
          section = secRaw as NavSection;
        }

        let targetId: string | undefined;
        if (args.targetId !== undefined) {
          if (typeof args.targetId !== 'string' || args.targetId.trim().length > 120) {
            return res.status(200).json({
              jsonrpc: '2.0',
              id,
              error: { code: -32602, message: 'Invalid params: targetId must be a string up to 120 characters' }
            });
          }
          targetId = args.targetId.trim() || undefined;
        }

        if (args.lang !== undefined && args.lang !== 'tr' && args.lang !== 'en') {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid params: lang must be "tr" or "en"' }
          });
        }
        const lang: AppLanguage = args.lang === 'en' ? 'en' : 'tr';

        const routePath = buildStaticRoutePath(portal, section, targetId, lang, SYMPTOM_SLUG_PAIRS);
        const indexableHit = SEO_ROUTES_DATA.routes[routePath];
        const noIndexHit = SEO_ROUTES_DATA.noIndexRoutes[routePath];
        if (!indexableHit && !noIndexHit) {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: `Invalid params: route could not be verified (${routePath})` }
          });
        }

        return res.status(200).json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    path: routePath,
                    canonicalUrl: `${PRODUCTION_DOMAIN}${routePath === '/' ? '/' : routePath}`,
                    valid: true,
                    indexable: Boolean(indexableHit),
                    markdownAcceptHeader: 'Accept: text/markdown'
                  },
                  null,
                  2
                )
              }
            ]
          }
        });
      }

      if (toolName === 'calculate_qtc_interval') {
        const qt = typeof args.qtMs === 'number' ? args.qtMs : Number(args.qtMs);
        const hr = typeof args.heartRateBpm === 'number' ? args.heartRateBpm : Number(args.heartRateBpm);
        if (args.gender !== undefined && args.gender !== 'male' && args.gender !== 'female') {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid params: gender must be "male" or "female"' }
          });
        }
        const gender: QtcGender = args.gender === 'female' ? 'female' : 'male';
        const calc = calculateQtcMetrics(
          Number.isFinite(qt) ? qt : null,
          Number.isFinite(hr) ? hr : null,
          gender,
          null,
          { minQtMs: 200, maxQtMs: 800, minHrBpm: 30, maxHrBpm: 220 }
        );
        if (!calc.valid || calc.rrSeconds === null) {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: {
              code: -32602,
              message: 'Invalid params: provide qtMs (200-800) and heartRateBpm (30-220)'
            }
          });
        }
        return res.status(200).json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    qtMs: calc.qtMs,
                    heartRateBpm: calc.heartRateBpm,
                    gender,
                    rrSeconds: Number(calc.rrSeconds.toFixed(3)),
                    resultsMs: {
                      bazett: calc.bazett,
                      fridericia: calc.fridericia,
                      framingham: calc.framingham,
                      hodges: calc.hodges
                    },
                    severityFridericia: calc.severity,
                    disclaimer:
                      'Educational calculation only. Clinical QT management requires 12-lead ECG review and physician evaluation.'
                  },
                  null,
                  2
                )
              }
            ]
          }
        });
      }

      return res.status(200).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: 'Tool not found' }
      });
    }

    if (method === 'resources/list') {
      return res.status(200).json({
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            { uri: `${PRODUCTION_DOMAIN}/llms.txt`, name: 'TRPsikiyatri AI Index', mimeType: 'text/plain' },
            { uri: `${PRODUCTION_DOMAIN}/llms-full.txt`, name: 'TRPsikiyatri Full Directory', mimeType: 'text/plain' },
            {
              uri: `${PRODUCTION_DOMAIN}/search-index-tr.json`,
              name: 'TRPsikiyatri Approved Search Index (TR)',
              mimeType: 'application/json'
            },
            {
              uri: `${PRODUCTION_DOMAIN}/search-index-en.json`,
              name: 'TRPsikiyatri Approved Search Index (EN)',
              mimeType: 'application/json'
            }
          ]
        }
      });
    }

    if (method === 'resources/read') {
      const uri = typeof body.params?.uri === 'string' ? body.params.uri.trim() : '';
      const allowedUris: Record<string, { file: string; mimeType: string; approvedFilterLang?: AppLanguage }> = {
        [`${PRODUCTION_DOMAIN}/llms.txt`]: { file: 'llms.txt', mimeType: 'text/plain' },
        [`${PRODUCTION_DOMAIN}/llms-full.txt`]: { file: 'llms-full.txt', mimeType: 'text/plain' },
        [`${PRODUCTION_DOMAIN}/search-index-tr.json`]: {
          file: 'search-index-tr.json',
          mimeType: 'application/json',
          approvedFilterLang: 'tr'
        },
        [`${PRODUCTION_DOMAIN}/search-index-en.json`]: {
          file: 'search-index-en.json',
          mimeType: 'application/json',
          approvedFilterLang: 'en'
        }
      };
      const spec = allowedUris[uri];
      if (!spec) {
        return res.status(200).json({
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: 'Resource not found' }
        });
      }
      const text = spec.approvedFilterLang
        ? JSON.stringify(loadApprovedSearchIndex(spec.approvedFilterLang))
        : loadCachedPublicFile(spec.file) ?? '';
      return res.status(200).json({
        jsonrpc: '2.0',
        id,
        result: {
          contents: [{ uri, mimeType: spec.mimeType, text }]
        }
      });
    }

    return res.status(200).json({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Unsupported method: ${method}` }
    });
  });

  app.use('/mcp', (err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object' && 'type' in err && (err as { type?: unknown }).type === 'entity.too.large') {
      return res.status(413).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Request payload too large' }
      });
    }
    if (err instanceof SyntaxError && 'body' in err) {
      return res.status(400).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON payload' }
      });
    }
    next(err);
  });

  // 3. Setup Vite (Development) vs Express Static (Production)
  let viteDevServer: any = null;

  if (!effectiveProduction) {
    const { createServer: createViteServer } = await import('vite');
    viteDevServer = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT, hmr: false, ws: false },
      appType: 'custom'
    });
    app.get('/@vite/client', async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const result = await viteDevServer.transformRequest('/@vite/client');
        if (!result?.code) return next();
        const patched = result.code.replace(
          'transport.connect(createHMRHandler(handleMessage));',
          '/* WebSocket HMR disabled in Express middlewareMode (ws: false, hmr: false) */'
        );
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        return res.status(200).send(patched);
      } catch (err) {
        return next(err);
      }
    });
    app.use(viteDevServer.middlewares);
  } else {
    app.use(
      express.static(distDir, {
        index: false,
        redirect: false,
        setHeaders: (res, filePath) => {
          if (/\.html$/i.test(filePath) && path.basename(filePath) !== '404.html') {
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
            res.setHeader(
              'Link',
              '</llms.txt>; rel="describedby", </.well-known/mcp/server-card.json>; rel="service-desc"'
            );
          } else if (/\.(html|json)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
          } else if (/^.+-[A-Za-z0-9_-]{6,}\.(js|css|jpe?g|png|webp|svg|woff2?)$/i.test(path.basename(filePath))) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=3600');
          }
        }
      })
    );
  }

  // 4. Universal Bilingual SSR-Meta & Semantic Snapshot Handler with True 404 Status & Legacy 301 Redirects
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    const url = req.originalUrl;
    const cleanUrlPath = url.split('?')[0];

    // Return true HTTP 404 for missing static assets instead of rendering HTML shells
    if (STATIC_ASSET_EXT_RE.test(cleanUrlPath) && cleanUrlPath !== '/index.html') {
      res.setHeader('X-Robots-Tag', 'noindex');
      return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
    }

    const querySuffix = url.includes('?') ? url.slice(url.indexOf('?')) : '';
    const legacyRedirectTarget = resolveLegacyRedirectTarget(cleanUrlPath);
    if (legacyRedirectTarget && legacyRedirectTarget !== cleanUrlPath) {
      return res.redirect(301, `${legacyRedirectTarget}${querySuffix}`);
    }

    if (cleanUrlPath.includes('.') && !cleanUrlPath.endsWith('.html')) {
      res.setHeader('X-Robots-Tag', 'noindex, follow');
      return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
    }

    // Reload SEO route catalog in dev if regenerated during session
    if (!effectiveProduction && Object.keys(SEO_ROUTES_DATA.routes).length === 0) {
      SEO_ROUTES_DATA = loadSeoRoutes();
    }

    try {
      const { route, is404 } = resolveRouteFromCatalog(url);
      const statusCode = is404 ? 404 : 200;

      if (!is404) {
        res.setHeader(
          'Link',
          '</llms.txt>; rel="describedby", </.well-known/mcp/server-card.json>; rel="service-desc"'
        );
        if (route.noIndex) {
          res.setHeader('X-Robots-Tag', 'noindex, follow');
        }
      } else {
        res.setHeader('X-Robots-Tag', 'noindex, follow');
      }
      res.setHeader('Vary', 'Accept');

      if (prefersMarkdownResponse(req)) {
        res.setHeader('X-Robots-Tag', 'noindex, follow');
        if (!is404 && route.canonicalUrl) {
          res.setHeader(
            'Link',
            `<${route.canonicalUrl}>; rel="canonical", </llms.txt>; rel="describedby", </.well-known/mcp/server-card.json>; rel="service-desc"`
          );
        }

        let markdown: string | undefined;
        if (effectiveProduction && !is404) {
          const mdRel = route.path === '/' ? 'index.md' : `${route.path.replace(/^\/+/, '')}/index.md`;
          markdown = prerenderMdCache.get(mdRel);
          if (markdown === undefined) {
            const preMd = readConfinedFile(path.resolve(distDir, 'agent-md'), mdRel);
            if (preMd !== null) {
              prerenderMdCache.set(mdRel, preMd);
              markdown = preMd;
            }
          }
        }
        if (markdown === undefined) {
          markdown = renderRouteMarkdown(route, PRODUCTION_DOMAIN, is404);
        }

        return res
          .status(statusCode)
          .set({
            'Content-Type': 'text/markdown; charset=utf-8',
            'Content-Language': route.lang === 'en' ? 'en-US' : 'tr-TR'
          })
          .send(markdown);
      }

      if (effectiveProduction && !is404) {
        const htmlRel = route.path === '/' ? 'index.html' : `${route.path.replace(/^\/+/, '')}/index.html`;
        let cachedHtml = prerenderHtmlCache.get(htmlRel);
        if (cachedHtml === undefined) {
          const preHtml = readConfinedFile(distDir, htmlRel);
          if (preHtml !== null) {
            prerenderHtmlCache.set(htmlRel, preHtml);
            cachedHtml = preHtml;
          }
        }
        if (cachedHtml !== undefined) {
          res.setHeader('Cache-Control', 'no-cache, must-revalidate');
          return res
            .status(200)
            .set({
              'Content-Type': 'text/html; charset=utf-8',
              'Content-Language': route.lang === 'en' ? 'en-US' : 'tr-TR'
            })
            .send(cachedHtml);
        }
      }

      let rawTemplate = '';
      if (!effectiveProduction && viteDevServer) {
        const indexPath = path.resolve(__dirname, 'index.html');
        rawTemplate = fs.readFileSync(indexPath, 'utf-8');
        rawTemplate = await viteDevServer.transformIndexHtml(url, rawTemplate);
      } else {
        if (!cachedDistTemplate) {
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader('Retry-After', '5');
          return res.status(503).type('text/plain; charset=utf-8').send('Service Temporarily Unavailable');
        }
        rawTemplate = cachedDistTemplate;
      }

      const htmlWithSeo = renderStaticRouteHtml(rawTemplate, route, PRODUCTION_DOMAIN, is404);

      if (effectiveProduction) {
        res.setHeader('Cache-Control', is404 ? 'no-store' : 'no-cache, must-revalidate');
      }

      return res
        .status(statusCode)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Language': route.lang === 'en' ? 'en-US' : 'tr-TR'
        })
        .send(htmlWithSeo);
    } catch (err) {
      if (!effectiveProduction && viteDevServer) {
        viteDevServer.ssrFixStacktrace(err as Error);
      }
      next(err);
    }
  });

  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    const statusCode =
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      typeof (err as { status?: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 500;
    const safeStatus = statusCode >= 400 && statusCode < 600 ? statusCode : 500;
    if (safeStatus >= 500) {
      const safePath = (req.path || '/').slice(0, 120);
      const errMsg = err instanceof Error ? err.message : 'Unexpected server error';
      console.error(`[server] ${req.method} ${safePath} -> ${safeStatus}: ${errMsg}`);
    }
    if (!res.headersSent) {
      res
        .status(safeStatus)
        .type('text/plain; charset=utf-8')
        .send(safeStatus >= 500 ? 'Internal Server Error' : 'Bad Request');
    }
  });

  return {
    app,
    isProduction: effectiveProduction,
    close: async () => {
      if (viteDevServer && typeof viteDevServer.close === 'function') {
        try {
          await viteDevServer.close();
        } catch {
          // ignore close errors during shutdown
        }
      }
    }
  };
}

async function startServer() {
  const { app, isProduction: effectiveProduction, close } = await createApp();

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `TRPsikiyatri bilingual SEO server running on http://0.0.0.0:${PORT} [mode: ${effectiveProduction ? 'production' : 'development'}, routes: ${Object.keys(SEO_ROUTES_DATA.routes).length}${portGuardTriggered ? ', portGuard: fallbackFromNgxMatch' : ''}]`
    );
  });

  let shuttingDown = false;
  const handleShutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    server.close(async () => {
      await close();
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 3000).unref();
  };

  process.once('SIGTERM', handleShutdown);
  process.once('SIGINT', handleShutdown);
}

const isMainModule =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === __filename;

if (isMainModule) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
