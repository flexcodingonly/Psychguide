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
const STATIC_ASSET_EXT_RE = /\.(js|css|map|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|json|xml|txt|md)$/i;

function resolveServerPort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && args[i + 1]) {
      const parsed = parseInt(args[i + 1], 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) return parsed;
    } else if (args[i].startsWith('--port=')) {
      const parsed = parseInt(args[i].slice('--port='.length), 10);
      if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) return parsed;
    }
  }
  const envPort = process.env.PORT;
  const nginxPort = process.env.NGINX_PORT;
  if (envPort && (!nginxPort || envPort !== nginxPort)) {
    const parsed = parseInt(envPort, 10);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 65535) return parsed;
  }
  const fallback = parseInt(process.env.DEFAULT_APP_PORT || '3000', 10);
  return Number.isFinite(fallback) && fallback >= 1 && fallback <= 65535 ? fallback : 3000;
}

const PORT = resolveServerPort();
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
  '/bireysel/yaygin-sikayetler': '/bireysel/belirtiler',
  '/bireysel/disorders': '/bireysel/hastaliklar',
  '/en/everyone/disorders': '/en/everyone/conditions',
  '/bireysel/hastalik/depression': '/bireysel/hastalik/depresyon',
  '/bireysel/hastalik/anxiety': '/bireysel/hastalik/anksiyete',
  '/bireysel/hastalik/panic': '/bireysel/hastalik/panik-atak',
  '/bireysel/hastalik/ocd': '/bireysel/hastalik/okb',
  '/bireysel/hastalik/adhd': '/bireysel/hastalik/dehb',
  '/bireysel/hastalik/ptsd': '/bireysel/hastalik/tssb',
  '/bireysel/hastalik/social_anxiety': '/bireysel/hastalik/sosyal-kaygi',
  '/bireysel/hastalik/insomnia': '/bireysel/hastalik/uykusuzluk',
  '/bireysel/hastalik/somatization': '/bireysel/hastalik/bedensellestirme',
  '/bireysel/hastalik/schizophrenia': '/bireysel/hastalik/sizofreni',
  '/bireysel/hastalik/eating_disorders': '/bireysel/hastalik/yeme-bozuklugu',
  '/bireysel/hastalik/burnout': '/bireysel/hastalik/tukenmislik',
  '/bireysel/hastalik/addiction': '/bireysel/hastalik/bagimlilik',
  '/bireysel/hastalik/grief': '/bireysel/hastalik/yas',
  '/en/everyone/condition/social_anxiety': '/en/everyone/condition/social-anxiety',
  '/en/everyone/condition/eating_disorders': '/en/everyone/condition/eating-disorders',
  '/yasal': '/kullanim-kosullari',
  '/yasal-uyari': '/kullanim-kosullari',
  '/gizlilik': '/kullanim-kosullari',
  '/terms': '/kullanim-kosullari',
  '/legal': '/kullanim-kosullari',
  '/privacy': '/kullanim-kosullari',
  '/en/legal': '/en/terms',
  '/en/privacy': '/en/terms'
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

function resolveRouteFromCatalog(rawUrl: string): { route: SerializedSeoRoute; is404: boolean } {
  const cleanPath = normalizePath(rawUrl);
  const resolvedAlias = LEGACY_PATH_ALIASES[cleanPath] || cleanPath;

  const exact = SEO_ROUTES_DATA.routes[resolvedAlias];
  if (exact) {
    return { route: exact, is404: false };
  }

  const noIndexHit = SEO_ROUTES_DATA.noIndexRoutes[resolvedAlias];
  if (noIndexHit) {
    return { route: noIndexHit, is404: false };
  }

  const isEn = cleanPath === '/en' || cleanPath.startsWith('/en/');
  const notFoundRoute = buildNotFoundRouteSpec(PRODUCTION_DOMAIN, cleanPath, isEn ? 'en' : 'tr');

  return { route: notFoundRoute, is404: true };
}

function setBoundedCache<T>(cache: Map<string, T>, key: string, value: T, maxEntries = MAX_STATIC_CACHE_ENTRIES): void {
  if (cache.has(key)) {
    cache.delete(key);
  } else if (cache.size >= maxEntries) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey !== undefined) {
      cache.delete(oldestKey);
    }
  }
  cache.set(key, value);
}

function getBoundedCache<T>(cache: Map<string, T>, key: string): T | undefined {
  const val = cache.get(key);
  if (val !== undefined) {
    cache.delete(key);
    cache.set(key, val);
  }
  return val;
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

const ALLOWED_MCP_HOSTS = new Set<string>([
  PRIMARY_HOSTNAME,
  `www.${PRIMARY_HOSTNAME}`,
  'trpsikiyatri.com',
  'www.trpsikiyatri.com',
  'psikiyatri.io',
  'www.psikiyatri.io',
  'localhost',
  '127.0.0.1',
  '[::1]'
]);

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
    const requestHostHeader = String(req.headers.host || '').split(':')[0].toLowerCase();
    if (ALLOWED_MCP_HOSTS.has(originHost) || (requestHostHeader && originHost === requestHostHeader)) {
      return { allowed: true, originHeader: rawOrigin };
    }
    return { allowed: false, originHeader: null };
  } catch {
    return { allowed: false, originHeader: null };
  }
}

async function startServer() {
  const app = express();

  const textFileCache = new Map<string, string>();
  const prerenderHtmlCache = new Map<string, string>();
  const prerenderMdCache = new Map<string, string>();
  const searchIndexCache = new Map<AppLanguage, SearchIndexRecord[]>();

  let cachedDistTemplate: string | null = null;
  if (isProduction) {
    if (fs.existsSync(distIndexPath)) {
      try {
        cachedDistTemplate = fs.readFileSync(distIndexPath, 'utf-8');
      } catch (err) {
        console.error('[server] Unable to read dist/index.html:', (err as Error).message);
      }
    } else {
      console.error('[server] Production mode active but dist/index.html is missing.');
    }
    if (Object.keys(SEO_ROUTES_DATA.routes).length === 0) {
      console.error('[server] Production SEO route catalog is empty; run npm run build:cpanel before starting production server.');
    }
  }

  function loadCachedPublicFile(relPath: string): string | null {
    if (isProduction) {
      const cached = getBoundedCache(textFileCache, relPath);
      if (cached !== undefined) return cached;
    }
    const candidates = isProduction
      ? [path.resolve(distDir, relPath), path.resolve(__dirname, 'public', relPath)]
      : [path.resolve(__dirname, 'public', relPath), path.resolve(distDir, relPath)];

    for (const target of candidates) {
      try {
        if (fs.existsSync(target) && fs.statSync(target).isFile()) {
          const content = fs.readFileSync(target, 'utf-8');
          if (isProduction) {
            setBoundedCache(textFileCache, relPath, content);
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
    if (isProduction) {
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
      if (isProduction) {
        searchIndexCache.set(lang, approvedList);
      }
      return approvedList;
    } catch {
      return [];
    }
  }

  const isIframeSandbox = Boolean(process.env.CSP_HEADER_VALUE || process.env.NGINX_PORT);
  const cspReportOnly =
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'";

  // Security & referrer headers (preserve AI Studio iframe preview compatibility)
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');

    if (isProduction && !isIframeSandbox) {
      res.setHeader('X-Frame-Options', 'SAMEORIGIN');
      res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
      res.setHeader('Content-Security-Policy-Report-Only', cspReportOnly);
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
      );
    const isProductionOnlyBlockedPath =
      isProduction &&
      (/\/\.(?!well-known(?:\/|$))/i.test(reqPath) ||
        /^\/(src|scripts|tests|node_modules)\//i.test(reqPath) ||
        /\.md$/i.test(reqPath) ||
        /\.map$/i.test(reqPath));

    if (isExplicitSensitiveDotPath || isSensitiveRootFile || isProductionOnlyBlockedPath) {
      return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
    }

    next();
  });

  // 0. Lightweight Health Endpoint
  for (const healthPath of ['/health', '/healthz']) {
    app.get(healthPath, (_req: Request, res: Response) => {
      const routesLoaded = Object.keys(SEO_ROUTES_DATA.routes).length;
      const templateReady = !isProduction || Boolean(cachedDistTemplate);
      const healthy = routesLoaded > 0 && templateReady;
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Robots-Tag', 'noindex');
      return res.status(healthy ? 200 : 503).json({
        status: healthy ? 'ok' : 'degraded',
        mode: isProduction ? 'production' : 'development',
        routesLoaded,
        templateReady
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

  // 2d. Hardened read-only MCP Streamable HTTP endpoint (/mcp) with Origin validation
  app.use('/mcp', (req: Request, res: Response, next: NextFunction) => {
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
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, MCP-Protocol-Version');
    }
    res.setHeader('X-Robots-Tag', 'noindex');
    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }
    return next();
  });

  app.get('/mcp', (_req: Request, res: Response) => {
    res.status(200).json({
      name: 'TRPsikiyatri / TRPsych Labs Reference',
      version: '1.0.0',
      protocol: 'mcp',
      transport: 'streamable-http',
      serverCard: `${PRODUCTION_DOMAIN}/.well-known/mcp/server-card.json`,
      documentationUrl: `${PRODUCTION_DOMAIN}/llms.txt`
    });
  });

  app.post('/mcp', express.json({ limit: '64kb' }), (req: Request, res: Response) => {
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
                properties: {
                  query: { type: 'string', description: 'Search keyword in Turkish or English.' },
                  lang: { type: 'string', enum: ['tr', 'en'] }
                },
                required: ['query']
              }
            },
            {
              name: 'resolve_psychiatry_route',
              description:
                'Resolve a TRPsikiyatri portal section or entity identifier to its canonical Turkish or English URL.',
              inputSchema: {
                type: 'object',
                properties: {
                  portal: { type: 'string' },
                  section: { type: 'string' },
                  targetId: { type: 'string' },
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
                properties: {
                  qtMs: { type: 'number', description: 'Uncorrected QT interval in ms (200-800).' },
                  heartRateBpm: { type: 'number', description: 'Heart rate in bpm (30-220).' },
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
      const params = (body.params || {}) as { name?: unknown; arguments?: Record<string, unknown> };
      const toolName = typeof params.name === 'string' ? params.name : '';
      const args = (params.arguments && typeof params.arguments === 'object' ? params.arguments : {}) as Record<
        string,
        unknown
      >;

      if (toolName === 'search_psychiatry_reference') {
        const q = String(args.query || '').trim();
        const lang: AppLanguage = args.lang === 'en' ? 'en' : 'tr';
        if (!q) {
          return res.status(200).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'Invalid params: query is required' }
          });
        }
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
        const portal = String(args.portal || 'home') as UserPortalMode;
        const section = args.section ? (String(args.section) as NavSection) : undefined;
        const targetId = args.targetId ? String(args.targetId) : undefined;
        const lang: AppLanguage = args.lang === 'en' ? 'en' : 'tr';
        const routePath = buildStaticRoutePath(portal, section, targetId, lang);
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
        const qt = Number(args.qtMs);
        const hr = Number(args.heartRateBpm);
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

      return res.status(404).json({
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

  if (!isProduction) {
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
            res.setHeader('Link', '</llms.txt>; rel="describedby"');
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

  // 4. Universal Bilingual SSR-Meta & Semantic Snapshot Handler with True 404 Status
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    const url = req.originalUrl;
    const cleanUrlPath = url.split('?')[0];

    // Return true HTTP 404 for missing static assets instead of rendering HTML shells
    if (STATIC_ASSET_EXT_RE.test(cleanUrlPath)) {
      res.setHeader('X-Robots-Tag', 'noindex');
      return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
    }

    if (cleanUrlPath.includes('.') && !cleanUrlPath.endsWith('.html')) {
      return next();
    }

    // Reload SEO route catalog in dev if regenerated during session
    if (!isProduction && Object.keys(SEO_ROUTES_DATA.routes).length === 0) {
      SEO_ROUTES_DATA = loadSeoRoutes();
    }

    try {
      const { route, is404 } = resolveRouteFromCatalog(url);
      const statusCode = is404 ? 404 : 200;

      if (!is404) {
        res.setHeader('Link', '</llms.txt>; rel="describedby"');
      }
      res.setHeader('Vary', 'Accept');

      if (prefersMarkdownResponse(req)) {
        res.setHeader('X-Robots-Tag', 'noindex, follow');
        if (!is404 && route.canonicalUrl) {
          res.setHeader(
            'Link',
            `<${route.canonicalUrl}>; rel="canonical", </llms.txt>; rel="describedby"`
          );
        }

        let markdown: string | undefined;
        if (isProduction && !is404) {
          const mdRel = route.path === '/' ? 'index.md' : `${route.path.replace(/^\/+/, '')}/index.md`;
          markdown = getBoundedCache(prerenderMdCache, mdRel);
          if (markdown === undefined) {
            const preMd = readConfinedFile(path.resolve(distDir, 'agent-md'), mdRel);
            if (preMd !== null) {
              setBoundedCache(prerenderMdCache, mdRel, preMd);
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

      if (isProduction && !is404) {
        const htmlRel = route.path === '/' ? 'index.html' : `${route.path.replace(/^\/+/, '')}/index.html`;
        let cachedHtml = getBoundedCache(prerenderHtmlCache, htmlRel);
        if (cachedHtml === undefined) {
          const preHtml = readConfinedFile(distDir, htmlRel);
          if (preHtml !== null) {
            setBoundedCache(prerenderHtmlCache, htmlRel, preHtml);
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
      if (!isProduction && viteDevServer) {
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

      if (isProduction) {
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
      if (!isProduction && viteDevServer) {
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

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `TRPsikiyatri bilingual SEO server running on http://0.0.0.0:${PORT} [mode: ${isProduction ? 'production' : 'development'}, routes: ${Object.keys(SEO_ROUTES_DATA.routes).length}]`
    );
  });

  let shuttingDown = false;
  const handleShutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    server.close(async () => {
      if (viteDevServer && typeof viteDevServer.close === 'function') {
        try {
          await viteDevServer.close();
        } catch {
          // ignore close errors during shutdown
        }
      }
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 3000).unref();
  };

  process.once('SIGTERM', handleShutdown);
  process.once('SIGINT', handleShutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
