import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction =
  process.env.NODE_ENV === 'production' ||
  (process.env.npm_lifecycle_event === 'start' && fs.existsSync(path.resolve(__dirname, 'dist/index.html')));
const PORT = parseInt(process.env.PORT || '3000', 10);
const rawExplicitDomain = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const EXPLICIT_DOMAIN = /^https?:\/\/[^/\s]+\.[^/\s]+/i.test(rawExplicitDomain) ? rawExplicitDomain : '';
const PRODUCTION_DOMAIN = EXPLICIT_DOMAIN || 'https://psikiyatri.io';

interface PrerenderLink {
  label: string;
  href: string;
}

interface SerializedSeoRoute {
  path: string;
  lang: 'tr' | 'en';
  cluster: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: string;
  ogLocale: 'tr_TR' | 'en_US';
  noIndex: boolean;
  alternateUrls: {
    tr: string;
    en: string;
    xDefault: string;
  };
  h1: string;
  lead: string;
  bullets: string[];
  relatedLinks: PrerenderLink[];
  breadcrumbs: Array<{ name: string; url: string }>;
  jsonLd?: Record<string, unknown>;
}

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
        if (parsed.routes) {
          return {
            routes: parsed.routes,
            noIndexRoutes: parsed.noIndexRoutes || {}
          };
        }
      }
    } catch {
      // fall through
    }
  }
  return { routes: {}, noIndexRoutes: {} };
}

let SEO_ROUTES_DATA = loadSeoRoutes();

// Legacy alias redirect/lookup normalization so alternate slugs resolve gracefully
const LEGACY_PATH_ALIASES: Record<string, string> = {
  '/hakkimizda': '/hakkinda',
  '/en/hakkimizda': '/en/about',
  '/bireysel/yaygin-sikayetler': '/bireysel/belirtiler',
  '/bireysel/disorders': '/bireysel/hastaliklar',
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
  '/en/everyone/condition/eating_disorders': '/en/everyone/condition/eating-disorders'
};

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

function escapeHtmlAttr(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSemanticRootSnapshot(route: SerializedSeoRoute, is404: boolean): string {
  const isEn = route.lang === 'en';
  const navLinks = isEn
    ? [
        { label: 'Home', href: '/en' },
        { label: 'Psychiatry for Everyone', href: '/en/everyone' },
        { label: 'Psychiatry A–Z', href: '/en/everyone/symptoms' },
        { label: 'Clinical Portal', href: '/en/clinical' },
        { label: 'Psychodynamic', href: '/en/psychodynamic' },
        { label: '3D Lab', href: '/en/experimental' },
        { label: 'About (TRPsych Labs)', href: '/en/about' },
        { label: 'Contact', href: '/en/contact' },
        { label: 'Türkçe', href: route.alternateUrls.tr.replace(PRODUCTION_DOMAIN, '') || '/' }
      ]
    : [
        { label: 'Ana Sayfa', href: '/' },
        { label: 'Herkes İçin Psikiyatri', href: '/bireysel' },
        { label: 'Psikiyatri A–Z', href: '/bireysel/belirtiler' },
        { label: 'Klinik Portal', href: '/klinik' },
        { label: 'Psikodinamik', href: '/psikodinamik' },
        { label: '3D Laboratuvar', href: '/deneysel' },
        { label: 'Hakkında (TRPsych Labs)', href: '/hakkinda' },
        { label: 'İletişim', href: '/iletisim' },
        { label: 'English', href: route.alternateUrls.en.replace(PRODUCTION_DOMAIN, '') || '/en' }
      ];

  const bulletsHtml =
    route.bullets.length > 0
      ? `<section><h2>${isEn ? 'Key Clinical & Educational Points' : 'Öne Çıkan Klinik ve Eğitici Noktalar'}</h2><ul>${route.bullets
          .map(b => `<li>${escapeHtmlText(b)}</li>`)
          .join('')}</ul></section>`
      : '';

  const relatedHtml =
    route.relatedLinks.length > 0
      ? `<section><h2>${isEn ? 'Related Guides & Tools' : 'İlgili Rehberler ve Araçlar'}</h2><ul>${route.relatedLinks
          .map(l => `<li><a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a></li>`)
          .join('')}</ul></section>`
      : '';

  const disclaimer = isEn
    ? 'Independent physician-led scientific and educational reference curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs). Not for individual medical diagnosis, prescribing, or emergency intervention. For emergencies call 988 (US/Canada), 112 (EU/Turkey), or 999 (UK).'
    : 'Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız bilimsel ve eğitici başvuru platformudur. Tanı koyma, reçete yazma veya acil müdahale yerine geçmez. Acil durumlarda 112 Acil Çağrı Merkezi’ni arayın.';

  return `
      <header style="max-width:1120px;margin:0 auto;padding:24px 20px;border-bottom:1px solid #D5DEE7;">
        <strong>TRPsikiyatri</strong> · <span>psikiyatri.io · TRPsych Labs</span>
        <nav aria-label="${isEn ? 'Primary Navigation' : 'Ana Menü'}" style="margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;">
          ${navLinks.map(n => `<a href="${escapeHtmlAttr(n.href)}">${escapeHtmlText(n.label)}</a>`).join('')}
        </nav>
      </header>
      <main style="max-width:1120px;margin:0 auto;padding:32px 20px;">
        <h1>${escapeHtmlText(route.h1)}</h1>
        <p>${escapeHtmlText(route.lead)}</p>
        ${bulletsHtml}
        ${relatedHtml}
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #D5DEE7;font-size:13px;color:#4E616E;">
          <p>${escapeHtmlText(disclaimer)}</p>
          ${is404 ? `<p><a href="${isEn ? '/en' : '/'}">${isEn ? 'Return to TRPsikiyatri Home' : 'TRPsikiyatri Ana Sayfasına Dön'}</a></p>` : ''}
        </footer>
      </main>`;
}

function injectRouteSeoIntoHtml(html: string, route: SerializedSeoRoute, is404: boolean): string {
  let result = html;
  const safeTitleText = escapeHtmlText(route.title);
  const safeTitleAttr = escapeHtmlAttr(route.title);
  const safeDescAttr = escapeHtmlAttr(route.description);
  const safeUrlAttr = escapeHtmlAttr(route.canonicalUrl);
  const safeTrAlt = escapeHtmlAttr(route.alternateUrls.tr);
  const safeEnAlt = escapeHtmlAttr(route.alternateUrls.en);
  const safeXDef = escapeHtmlAttr(route.alternateUrls.xDefault);
  const robotsContent =
    is404 || route.noIndex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  // 1. HTML lang
  result = result.replace(/<html\s+lang=["'][^"']*["']/i, `<html lang="${route.lang}"`);

  // 2. Title & Description & Robots
  result = result.replace(/<title>.*?<\/title>/is, () => `<title>${safeTitleText}</title>`);
  result = result.replace(
    /<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="description" content="${safeDescAttr}" />`
  );
  result = result.replace(
    /<meta\s+name=["']robots["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="robots" content="${robotsContent}" />`
  );

  // 3. Canonical & Reciprocal hreflang alternates
  result = result.replace(
    /<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="canonical" href="${safeUrlAttr}" />`
  );
  result = result.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']tr["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="alternate" hreflang="tr" href="${safeTrAlt}" />`
  );
  result = result.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']en["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="alternate" hreflang="en" href="${safeEnAlt}" />`
  );
  result = result.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']x-default["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="alternate" hreflang="x-default" href="${safeXDef}" />`
  );

  // 4. OpenGraph & Twitter
  result = result.replace(
    /<meta\s+property=["']og:locale["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:locale" content="${route.ogLocale}" />`
  );
  result = result.replace(
    /<meta\s+property=["']og:locale:alternate["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:locale:alternate" content="${route.lang === 'en' ? 'tr_TR' : 'en_US'}" />`
  );
  result = result.replace(
    /<meta\s+property=["']og:type["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:type" content="${escapeHtmlAttr(route.ogType)}" />`
  );
  result = result.replace(
    /<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  result = result.replace(
    /<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:description" content="${safeDescAttr}" />`
  );
  result = result.replace(
    /<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:url" content="${safeUrlAttr}" />`
  );
  result = result.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  result = result.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  // 5. Route-specific JSON-LD (omit on 404/noindex or keep clean route graph)
  if (!is404 && !route.noIndex && route.jsonLd && route.path !== '/') {
    const safeJsonLd = JSON.stringify(route.jsonLd).replace(/</g, '\\u003c');
    result = result.replace(
      /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      () => `<script id="static-seo-jsonld" type="application/ld+json">${safeJsonLd}</script>`
    );
  } else if (is404 || route.noIndex) {
    result = result.replace(
      /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      ''
    );
  }

  // 6. Semantic root HTML snapshot for crawlers & zero-JS clients (replaced automatically when React mounts)
  if (route.path !== '/') {
    const snapshot = buildSemanticRootSnapshot(route, is404);
    result = result.replace(
      /<div id="root">[\s\S]*?<\/div>\s*(?=<script\s+type="module")/i,
      () => `<div id="root">${snapshot}\n    </div>\n    `
    );
  }

  return result;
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

  // Build clean 404 route matching detected language prefix
  const isEn = cleanPath === '/en' || cleanPath.startsWith('/en/');
  const notFoundRoute: SerializedSeoRoute = isEn
    ? {
        path: cleanPath,
        lang: 'en',
        cluster: 'not_found',
        title: 'Page Not Found (404) | TRPsikiyatri',
        description: 'The requested psychiatry guide or clinical reference page could not be found on TRPsikiyatri.',
        canonicalUrl: `${PRODUCTION_DOMAIN}${cleanPath}`,
        ogType: 'website',
        ogLocale: 'en_US',
        noIndex: true,
        alternateUrls: {
          tr: `${PRODUCTION_DOMAIN}/`,
          en: `${PRODUCTION_DOMAIN}/en`,
          xDefault: `${PRODUCTION_DOMAIN}/`
        },
        h1: 'Page Not Found (404)',
        lead: 'The psychiatry guide, medication monograph, or clinical page you requested could not be found.',
        bullets: [],
        relatedLinks: [
          { label: 'TRPsikiyatri Home (EN)', href: '/en' },
          { label: 'Psychiatry A–Z', href: '/en/everyone/symptoms' },
          { label: 'Clinical Portal', href: '/en/clinical' }
        ],
        breadcrumbs: []
      }
    : {
        path: cleanPath,
        lang: 'tr',
        cluster: 'not_found',
        title: 'Sayfa Bulunamadı (404) | TRPsikiyatri',
        description: 'Aradığınız psikiyatri rehberi veya klinik başvuru sayfası TRPsikiyatri üzerinde bulunamadı.',
        canonicalUrl: `${PRODUCTION_DOMAIN}${cleanPath}`,
        ogType: 'website',
        ogLocale: 'tr_TR',
        noIndex: true,
        alternateUrls: {
          tr: `${PRODUCTION_DOMAIN}/`,
          en: `${PRODUCTION_DOMAIN}/en`,
          xDefault: `${PRODUCTION_DOMAIN}/`
        },
        h1: 'Sayfa Bulunamadı (404)',
        lead: 'Aradığınız psikiyatri rehberi, ilaç monografı veya klinik başvuru sayfası bulunamadı.',
        bullets: [],
        relatedLinks: [
          { label: 'TRPsikiyatri Ana Sayfa', href: '/' },
          { label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' },
          { label: 'Klinik Portal', href: '/klinik' }
        ],
        breadcrumbs: []
      };

  return { route: notFoundRoute, is404: true };
}

async function startServer() {
  const app = express();

  // Lightweight security & referrer headers (iframe-safe for preview environments)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // 1. Robots.txt explicit route
  app.get('/robots.txt', (_req: Request, res: Response) => {
    const robotsPath = path.resolve(__dirname, 'public/robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.type('text/plain; charset=utf-8').sendFile(robotsPath);
    } else {
      res.type('text/plain; charset=utf-8').send(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${PRODUCTION_DOMAIN}/sitemap.xml\n`);
    }
  });

  // 2. Bilingual & Language-Segmented Sitemaps
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const reqHost = ((req.headers['x-forwarded-host'] as string) || req.get('host') || '').toLowerCase();
    const secondaryPath = path.resolve(__dirname, 'public/sitemap-trpsikiyatri.xml');
    const sitemapPath = path.resolve(__dirname, 'public/sitemap.xml');
    if (reqHost.includes('trpsikiyatri.com') && fs.existsSync(secondaryPath)) {
      res.type('application/xml').sendFile(secondaryPath);
    } else if (fs.existsSync(sitemapPath)) {
      res.type('application/xml').sendFile(sitemapPath);
    } else {
      res.status(404).send('Sitemap not found');
    }
  });

  for (const mapName of ['sitemap-tr.xml', 'sitemap-en.xml', 'sitemap-trpsikiyatri.xml']) {
    app.get(`/${mapName}`, (_req: Request, res: Response) => {
      const filePath = path.resolve(__dirname, `public/${mapName}`);
      if (fs.existsSync(filePath)) {
        res.type('application/xml').sendFile(filePath);
      } else {
        res.status(404).send('Sitemap not found');
      }
    });
  }

  // 2b. AI Discoverability llms.txt routes
  for (const llmsFile of ['llms.txt', 'llms-full.txt']) {
    app.get(`/${llmsFile}`, (_req: Request, res: Response) => {
      const filePath = path.resolve(__dirname, `public/${llmsFile}`);
      if (fs.existsSync(filePath)) {
        res.type('text/plain; charset=utf-8').sendFile(filePath);
      } else {
        res.status(404).send(`${llmsFile} not found`);
      }
    });
  }

  // 3. Setup Vite (Development) vs Express Static (Production)
  let viteDevServer: any = null;

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    viteDevServer = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT, hmr: false, ws: false },
      appType: 'custom'
    });
    app.use(viteDevServer.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist'), { index: false, maxAge: '7d' }));
  }

  // 4. Universal Bilingual SSR-Meta & Semantic Snapshot Handler with True 404 Status
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    const url = req.originalUrl;

    // Don't intercept static assets or files with extensions (.js, .css, .ico, .png, etc.)
    const cleanUrlPath = url.split('?')[0];
    if (cleanUrlPath.includes('.') && !cleanUrlPath.endsWith('.html')) {
      return next();
    }

    // Reload SEO route catalog in dev if regenerated during session
    if (!isProduction && Object.keys(SEO_ROUTES_DATA.routes).length === 0) {
      SEO_ROUTES_DATA = loadSeoRoutes();
    }

    try {
      let rawTemplate = '';
      if (!isProduction && viteDevServer) {
        const indexPath = path.resolve(__dirname, 'index.html');
        rawTemplate = fs.readFileSync(indexPath, 'utf-8');
        rawTemplate = await viteDevServer.transformIndexHtml(url, rawTemplate);
      } else {
        const indexPath = path.resolve(__dirname, 'dist/index.html');
        if (fs.existsSync(indexPath)) {
          rawTemplate = fs.readFileSync(indexPath, 'utf-8');
        } else {
          rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        }
      }

      const { route, is404 } = resolveRouteFromCatalog(url);
      const htmlWithSeo = injectRouteSeoIntoHtml(rawTemplate, route, is404);
      const statusCode = is404 ? 404 : 200;

      res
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `TRPsikiyatri bilingual SEO server running on http://0.0.0.0:${PORT} [mode: ${isProduction ? 'production' : 'development'}, routes: ${Object.keys(SEO_ROUTES_DATA.routes).length}]`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
