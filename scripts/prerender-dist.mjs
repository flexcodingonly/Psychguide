// scripts/prerender-dist.mjs
// Fail-fast post-build static SEO HTML prerenderer & artifact verifier for Vite deployments.
// Reads public/seo-routes.json, renders TR + EN static HTML pages + 404.html,
// verifies sitemaps, referenced assets, and emits dist/version.json.

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import {
  renderStaticRouteHtml,
  renderRouteMarkdown,
  buildNotFoundRouteSpec
} from './seoHtmlRenderer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(rootDir, 'public');
const distDir = path.resolve(rootDir, 'dist');
const indexHtmlPath = path.resolve(distDir, 'index.html');
const seoRoutesPath = path.resolve(publicDir, 'seo-routes.json');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[prerender-dist] dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

if (!fs.existsSync(seoRoutesPath)) {
  console.error('[prerender-dist] public/seo-routes.json is missing. Run `npm run seo:generate` first.');
  process.exit(1);
}

const rawRoutesText = fs.readFileSync(seoRoutesPath, 'utf-8');
let seoRoutesData;
try {
  seoRoutesData = JSON.parse(rawRoutesText);
} catch (err) {
  console.error('[prerender-dist] public/seo-routes.json is invalid JSON:', err);
  process.exit(1);
}

if (
  !seoRoutesData ||
  typeof seoRoutesData.primaryDomain !== 'string' ||
  !seoRoutesData.routes ||
  typeof seoRoutesData.routes !== 'object' ||
  !seoRoutesData.noIndexRoutes ||
  typeof seoRoutesData.noIndexRoutes !== 'object' ||
  !seoRoutesData.counts ||
  typeof seoRoutesData.counts !== 'object'
) {
  console.error('[prerender-dist] public/seo-routes.json failed schema validation.');
  process.exit(1);
}

const indexableEntries = Object.values(seoRoutesData.routes);
const noIndexEntries = Object.values(seoRoutesData.noIndexRoutes);

if (indexableEntries.length === 0) {
  console.error('[prerender-dist] public/seo-routes.json has 0 indexable routes.');
  process.exit(1);
}

if (
  seoRoutesData.counts.indexableTotal !== indexableEntries.length ||
  seoRoutesData.counts.noIndexTotal !== noIndexEntries.length
) {
  console.error(
    `[prerender-dist] Route count mismatch in seo-routes.json (indexable ${seoRoutesData.counts.indexableTotal} vs ${indexableEntries.length}, noIndex ${seoRoutesData.counts.noIndexTotal} vs ${noIndexEntries.length}).`
  );
  process.exit(1);
}

const requiredPublicFiles = [
  'sitemap.xml',
  'sitemap-tr.xml',
  'sitemap-en.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  '.well-known/mcp/server-card.json'
];
for (const file of requiredPublicFiles) {
  const distFile = path.resolve(distDir, file);
  if (!fs.existsSync(distFile) || fs.statSync(distFile).size === 0) {
    console.error(`[prerender-dist] Required build artifact missing or empty in dist/: ${file}`);
    process.exit(1);
  }
}

const baseIndexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
const primaryDomain = seoRoutesData.primaryDomain || 'https://trpsikiyatri.com';

// Verify all JS/CSS assets referenced by dist/index.html actually exist in dist/
const assetAttrRegex = /(?:src|href)=["'](\/assets\/[^"']+)["']/gi;
let assetMatch;
const verifiedAssets = new Set();
while ((assetMatch = assetAttrRegex.exec(baseIndexHtml)) !== null) {
  const relAsset = assetMatch[1].replace(/^\/+/, '');
  if (!verifiedAssets.has(relAsset)) {
    const fullAssetPath = path.resolve(distDir, relAsset);
    if (!fs.existsSync(fullAssetPath)) {
      console.error(`[prerender-dist] Missing asset referenced by dist/index.html: ${assetMatch[1]}`);
      process.exit(1);
    }
    verifiedAssets.add(relAsset);
  }
}

const allRoutesToRender = [...indexableEntries, ...noIndexEntries];
const agentMdDir = path.resolve(distDir, 'agent-md');
fs.mkdirSync(agentMdDir, { recursive: true });
let count = 0;

for (const route of allRoutesToRender) {
  const renderedHtml = renderStaticRouteHtml(baseIndexHtml, route, primaryDomain, false);
  const renderedMd = renderRouteMarkdown(route, primaryDomain, false);
  const outPath =
    route.path === '/'
      ? path.resolve(distDir, 'index.html')
      : path.resolve(distDir, route.path.replace(/^\/+/, ''), 'index.html');
  const mdOutPath =
    route.path === '/'
      ? path.resolve(agentMdDir, 'index.md')
      : path.resolve(agentMdDir, route.path.replace(/^\/+/, ''), 'index.md');

  if (route.path !== '/') {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.mkdirSync(path.dirname(mdOutPath), { recursive: true });
  }
  fs.writeFileSync(outPath, renderedHtml, 'utf-8');
  fs.writeFileSync(mdOutPath, renderedMd, 'utf-8');

  if (!fs.existsSync(outPath) || !fs.existsSync(mdOutPath)) {
    console.error(`[prerender-dist] Failed to emit HTML/Markdown files for ${route.path}`);
    process.exit(1);
  }
  count++;
}

const notFoundSpec = buildNotFoundRouteSpec(primaryDomain, '/404', 'tr');
const notFoundHtmlPath = path.resolve(distDir, '404.html');
fs.writeFileSync(
  notFoundHtmlPath,
  renderStaticRouteHtml(baseIndexHtml, notFoundSpec, primaryDomain, true),
  'utf-8'
);

if (!fs.existsSync(notFoundHtmlPath)) {
  console.error('[prerender-dist] Failed to emit dist/404.html');
  process.exit(1);
}

const publicHtaccess = path.resolve(publicDir, '.htaccess');
if (!fs.existsSync(publicHtaccess)) {
  console.error('[prerender-dist] Missing public/.htaccess');
  process.exit(1);
}
fs.copyFileSync(publicHtaccess, path.resolve(distDir, '.htaccess'));

// Emit dist/version.json with real build metadata (null gitSha when unavailable)
let appVersion = '0.0.0';
try {
  const pkg = JSON.parse(fs.readFileSync(path.resolve(rootDir, 'package.json'), 'utf-8'));
  if (typeof pkg.version === 'string' && pkg.version.trim()) {
    appVersion = pkg.version.trim();
  }
} catch {
  // ignore
}

let gitSha = null;
try {
  const sha = execSync('git rev-parse HEAD', { cwd: rootDir, stdio: ['ignore', 'pipe', 'ignore'] })
    .toString()
    .trim();
  if (/^[0-9a-f]{7,40}$/i.test(sha)) {
    gitSha = sha;
  }
} catch {
  gitSha = null;
}

const versionPayload = {
  version: appVersion,
  buildTimestamp: new Date().toISOString(),
  gitSha,
  primaryDomain,
  counts: {
    ...seoRoutesData.counts,
    renderedHtmlPages: count
  }
};
fs.writeFileSync(path.resolve(distDir, 'version.json'), JSON.stringify(versionPayload, null, 2) + '\n', 'utf-8');

console.log(
  `[prerender-dist] Generated ${count} bilingual static SEO HTML pages (${seoRoutesData.counts.indexableTr ?? 0} TR + ${seoRoutesData.counts.indexableEn ?? 0} EN indexable + ${seoRoutesData.counts.noIndexTotal ?? 0} noindex), 404.html, version.json, and .htaccess in dist/.`
);
