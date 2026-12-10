import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import {
  renderStaticRouteHtml,
  buildNotFoundRouteSpec,
  type SerializedSeoRoute
} from './scripts/seoHtmlRenderer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction =
  process.env.NODE_ENV === 'production' ||
  (process.env.npm_lifecycle_event === 'start' && fs.existsSync(path.resolve(__dirname, 'dist/index.html')));
function resolveServerPort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && args[i + 1]) {
      const parsed = parseInt(args[i + 1], 10);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    } else if (args[i].startsWith('--port=')) {
      const parsed = parseInt(args[i].slice('--port='.length), 10);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  const envPort = process.env.PORT;
  const nginxPort = process.env.NGINX_PORT;
  if (envPort && (!nginxPort || envPort !== nginxPort)) {
    const parsed = parseInt(envPort, 10);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  const fallback = parseInt(process.env.DEFAULT_APP_PORT || '3000', 10);
  return Number.isFinite(fallback) && fallback > 0 ? fallback : 3000;
}

const PORT = resolveServerPort();
const rawExplicitDomain = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const EXPLICIT_DOMAIN = /^https?:\/\/[^/\s]+\.[^/\s]+/i.test(rawExplicitDomain) ? rawExplicitDomain : '';
const PRODUCTION_DOMAIN = EXPLICIT_DOMAIN || 'https://psikiyatri.io';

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
  const notFoundRoute = buildNotFoundRouteSpec(PRODUCTION_DOMAIN, cleanPath, isEn ? 'en' : 'tr');

  return { route: notFoundRoute, is404: true };
}

async function startServer() {
  const app = express();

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

  // 2b. AI Discoverability llms.txt routes & Lazy Language Search Indexes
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

  for (const idxFile of ['search-index-tr.json', 'search-index-en.json']) {
    app.get(`/${idxFile}`, (_req: Request, res: Response) => {
      const prodPath = path.resolve(__dirname, `dist/${idxFile}`);
      const pubPath = path.resolve(__dirname, `public/${idxFile}`);
      const targetPath = isProduction && fs.existsSync(prodPath) ? prodPath : pubPath;
      if (fs.existsSync(targetPath)) {
        res.setHeader('Cache-Control', 'no-cache, must-revalidate');
        res.type('application/json; charset=utf-8').sendFile(targetPath);
      } else {
        res.status(404).send(`${idxFile} not found`);
      }
    });
  }

  // 2c. RFC 9116 security.txt
  app.get('/.well-known/security.txt', (_req: Request, res: Response) => {
    const prodPath = path.resolve(__dirname, 'dist/.well-known/security.txt');
    const pubPath = path.resolve(__dirname, 'public/.well-known/security.txt');
    const targetPath = isProduction && fs.existsSync(prodPath) ? prodPath : pubPath;
    if (fs.existsSync(targetPath)) {
      res.type('text/plain; charset=utf-8').sendFile(targetPath);
    } else {
      res.status(404).send('Not Found');
    }
  });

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
    app.use(
      express.static(path.resolve(__dirname, 'dist'), {
        index: false,
        redirect: false,
        setHeaders: (res, filePath) => {
          if (/\.html$/i.test(filePath) && path.basename(filePath) !== '404.html') {
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
            res.setHeader('Link', '</llms.txt>; rel="describedby"');
          } else if (/\.(html|json)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
          } else if (/^.+-[A-Za-z0-9_-]{6,}\.(js|css|jpe?g|png|webp|svg|woff2?)$/i.test(filePath)) {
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
      const htmlWithSeo = renderStaticRouteHtml(rawTemplate, route, PRODUCTION_DOMAIN, is404);
      const statusCode = is404 ? 404 : 200;

      if (!is404) {
        res.setHeader('Link', '</llms.txt>; rel="describedby"');
      }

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
