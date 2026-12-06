// scripts/prerender-dist.mjs
// Zero-dependency post-build static SEO HTML prerenderer for Hostinger / Vite deployments.
// Reads public/seo-routes.json and renders all 967 TR + EN static HTML pages + 404.html + .htaccess directly into dist/.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const indexHtmlPath = path.resolve(distDir, 'index.html');
const seoRoutesPath = path.resolve(rootDir, 'public/seo-routes.json');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[prerender-dist] dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

if (!fs.existsSync(seoRoutesPath)) {
  console.warn('[prerender-dist] public/seo-routes.json not found — skipping static SEO prerendering.');
  process.exit(0);
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSemanticSnapshot(route, primaryDomain, is404) {
  const isEn = route.lang === 'en';
  const altTrPath = (route.alternateUrls?.tr || '/').replace(primaryDomain, '') || '/';
  const altEnPath = (route.alternateUrls?.en || '/en').replace(primaryDomain, '') || '/en';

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
        { label: 'Türkçe', href: altTrPath }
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
        { label: 'English', href: altEnPath }
      ];

  const bulletsHtml =
    Array.isArray(route.bullets) && route.bullets.length > 0
      ? `<section><h2>${isEn ? 'Key Clinical & Educational Points' : 'Öne Çıkan Klinik ve Eğitici Noktalar'}</h2><ul>${route.bullets
          .map((b) => `<li>${escapeHtmlText(b)}</li>`)
          .join('')}</ul></section>`
      : '';

  const relatedHtml =
    Array.isArray(route.relatedLinks) && route.relatedLinks.length > 0
      ? `<section><h2>${isEn ? 'Related Guides & Resources' : 'İlgili Rehberler ve Kaynaklar'}</h2><ul>${route.relatedLinks
          .map((l) => `<li><a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a></li>`)
          .join('')}</ul></section>`
      : '';

  const disclaimer = isEn
    ? 'Independent physician-led scientific and educational reference curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs). Not intended for individual diagnosis, prescribing, or emergency medical care. Emergencies: 988 (US/Canada), 112 (EU/Turkey), 999 (UK).'
    : 'Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız bilimsel ve eğitici başvuru platformudur. Bireysel tanı, reçete veya acil müdahale yerine geçmez. Acil durumlar: 112.';

  return `
      <header style="max-width:1120px;margin:0 auto;padding:24px 20px;border-bottom:1px solid #D5DEE7;">
        <strong>TRPsikiyatri</strong> · <span>psikiyatri.io · TRPsych Labs</span>
        <nav aria-label="${isEn ? 'Primary Navigation' : 'Ana Menü'}" style="margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;">
          ${navLinks.map((n) => `<a href="${escapeHtmlAttr(n.href)}">${escapeHtmlText(n.label)}</a>`).join('')}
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

function renderStaticRouteHtml(templateHtml, route, primaryDomain, is404 = false) {
  let html = templateHtml;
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

  html = html.replace(/<html\s+lang=["'][^"']*["']/i, `<html lang="${route.lang}"`);
  html = html.replace(/<title>.*?<\/title>/is, () => `<title>${safeTitleText}</title>`);
  html = html.replace(
    /<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+name=["']robots["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="robots" content="${robotsContent}" />`
  );
  html = html.replace(
    /<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="canonical" href="${safeUrlAttr}" />`
  );
  html = html.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']tr["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="alternate" hreflang="tr" href="${safeTrAlt}" />`
  );
  html = html.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']en["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="alternate" hreflang="en" href="${safeEnAlt}" />`
  );
  html = html.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']x-default["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="alternate" hreflang="x-default" href="${safeXDef}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:locale["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:locale" content="${route.ogLocale}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:locale:alternate["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:locale:alternate" content="${route.lang === 'en' ? 'tr_TR' : 'en_US'}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:type["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:type" content="${escapeHtmlAttr(route.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:url" content="${safeUrlAttr}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  if (!is404 && !route.noIndex && route.jsonLd && route.path !== '/') {
    const safeJsonLd = JSON.stringify(route.jsonLd).replace(/</g, '\\u003c');
    html = html.replace(
      /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      () => `<script id="static-seo-jsonld" type="application/ld+json">${safeJsonLd}</script>`
    );
  } else if (is404 || route.noIndex) {
    html = html.replace(
      /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      ''
    );
  }

  if (route.path !== '/') {
    const snapshot = buildSemanticSnapshot(route, primaryDomain, is404);
    html = html.replace(
      /<div id="root">[\s\S]*?<\/div>\s*(?=<script\b)/i,
      () => `<div id="root">${snapshot}\n    </div>\n    `
    );
  }

  return html;
}

const baseIndexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
const seoRoutesData = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8'));
const primaryDomain = seoRoutesData.primaryDomain || 'https://psikiyatri.io';

const allRoutesToRender = [
  ...Object.values(seoRoutesData.routes || {}),
  ...Object.values(seoRoutesData.noIndexRoutes || {})
];

let count = 0;
for (const route of allRoutesToRender) {
  const renderedHtml = renderStaticRouteHtml(baseIndexHtml, route, primaryDomain, false);
  if (route.path === '/') {
    fs.writeFileSync(path.resolve(distDir, 'index.html'), renderedHtml, 'utf-8');
  } else {
    const relPath = route.path.replace(/^\/+/, '');
    const outDir = path.resolve(distDir, relPath);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.resolve(outDir, 'index.html'), renderedHtml, 'utf-8');
  }
  count++;
}

const notFoundSpec = {
  path: '/404',
  lang: 'tr',
  cluster: 'not_found',
  title: 'Sayfa Bulunamadı (404) | TRPsikiyatri',
  description: 'Aradığınız psikiyatri rehberi veya klinik başvuru sayfası TRPsikiyatri üzerinde bulunamadı.',
  canonicalUrl: `${primaryDomain}/404`,
  ogType: 'website',
  ogLocale: 'tr_TR',
  noIndex: true,
  alternateUrls: {
    tr: `${primaryDomain}/`,
    en: `${primaryDomain}/en`,
    xDefault: `${primaryDomain}/`
  },
  h1: 'Sayfa Bulunamadı (404)',
  lead: 'Aradığınız psikiyatri rehberi, ilaç monografı veya klinik başvuru sayfası bulunamadı.',
  bullets: [],
  relatedLinks: [
    { label: 'TRPsikiyatri Ana Sayfa (TR)', href: '/' },
    { label: 'TRPsikiyatri Home (EN)', href: '/en' },
    { label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' },
    { label: 'Klinik Portal', href: '/klinik' }
  ],
  breadcrumbs: []
};

fs.writeFileSync(
  path.resolve(distDir, '404.html'),
  renderStaticRouteHtml(baseIndexHtml, notFoundSpec, primaryDomain, true),
  'utf-8'
);

const publicHtaccess = path.resolve(rootDir, 'public/.htaccess');
if (fs.existsSync(publicHtaccess)) {
  fs.copyFileSync(publicHtaccess, path.resolve(distDir, '.htaccess'));
}

console.log(
  `[prerender-dist] Generated ${count} bilingual static SEO HTML pages (${seoRoutesData.counts?.indexableTr ?? 0} TR + ${seoRoutesData.counts?.indexableEn ?? 0} EN indexable + ${seoRoutesData.counts?.noIndexTotal ?? 0} noindex), 404.html, and .htaccess in dist/.`
);
