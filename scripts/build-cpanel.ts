// scripts/build-cpanel.ts
// Complete TRPsikiyatri production build, bilingual static HTML prerenderer,
// cPanel package builder, and automated SEO validation runner.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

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

interface SeoRoutesPayload {
  primaryDomain: string;
  counts: {
    indexableTotal: number;
    indexableTr: number;
    indexableEn: number;
    noIndexTotal: number;
  };
  routes: Record<string, SerializedSeoRoute>;
  noIndexRoutes: Record<string, SerializedSeoRoute>;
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

function buildSemanticSnapshot(route: SerializedSeoRoute, primaryDomain: string, is404: boolean): string {
  const isEn = route.lang === 'en';
  const altTrPath = route.alternateUrls.tr.replace(primaryDomain, '') || '/';
  const altEnPath = route.alternateUrls.en.replace(primaryDomain, '') || '/en';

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
    route.bullets.length > 0
      ? `<section><h2>${isEn ? 'Key Clinical & Educational Points' : 'Öne Çıkan Klinik ve Eğitici Noktalar'}</h2><ul>${route.bullets
          .map(b => `<li>${escapeHtmlText(b)}</li>`)
          .join('')}</ul></section>`
      : '';

  const relatedHtml =
    route.relatedLinks.length > 0
      ? `<section><h2>${isEn ? 'Related Guides & Resources' : 'İlgili Rehberler ve Kaynaklar'}</h2><ul>${route.relatedLinks
          .map(l => `<li><a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a></li>`)
          .join('')}</ul></section>`
      : '';

  const disclaimer = isEn
    ? 'Independent physician-led scientific and educational reference curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs). Not intended for individual diagnosis, prescribing, or emergency medical care. Emergencies: 988 (US/Canada), 112 (EU/Turkey), 999 (UK).'
    : 'Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız bilimsel ve eğitici başvuru platformudur. Bireysel tanı, reçete veya acil müdahale yerine geçmez. Acil durumlar: 112.';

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

function renderStaticRouteHtml(
  templateHtml: string,
  route: SerializedSeoRoute,
  primaryDomain: string,
  is404 = false
): string {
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

console.log('\n======================================================');
console.log('TRPsikiyatri (TRPsych Labs) - Bilingual SEO & cPanel Build');
console.log('======================================================\n');

// 1. Validate all JSON files in workspace
console.log('[1/6] JSON ve Yapılandırma Dosyaları Doğrulanıyor...');
for (const file of ['package.json', 'metadata.json', 'tsconfig.json']) {
  const filePath = path.resolve(rootDir, file);
  if (fs.existsSync(filePath)) {
    JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    console.log(`  [✓] ${file} geçerli JSON.`);
  }
}

// 2. Generate bilingual sitemaps, seo-routes.json, llms.txt, keyword registry & content map
console.log('\n[2/6] İki Dilli Sitemap, llms.txt ve SEO Kayıtları Üretiliyor...');
execSync('npx tsx scripts/generate-sitemap.ts', { cwd: rootDir, stdio: 'inherit' });

// 3. Build Vite Production Bundle
console.log('\n[3/6] Vite Production Bundle Derleniyor...');
execSync('npx vite build', { cwd: rootDir, stdio: 'inherit' });
console.log('  [✓] dist/ üretildi.');

// 4. Statically Prerender all TR + EN routes + 404.html into dist/
console.log('\n[4/6] İki Dilli Statik HTML Prerendering Uygulanıyor...');
const distDir = path.resolve(rootDir, 'dist');
const baseIndexHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
const seoRoutesData = JSON.parse(
  fs.readFileSync(path.resolve(rootDir, 'public/seo-routes.json'), 'utf-8')
) as SeoRoutesPayload;

let prerenderCount = 0;
const allRoutesToRender: SerializedSeoRoute[] = [
  ...Object.values(seoRoutesData.routes),
  ...Object.values(seoRoutesData.noIndexRoutes)
];

for (const route of allRoutesToRender) {
  const renderedHtml = renderStaticRouteHtml(baseIndexHtml, route, seoRoutesData.primaryDomain, false);
  if (route.path === '/') {
    fs.writeFileSync(path.resolve(distDir, 'index.html'), renderedHtml, 'utf-8');
  } else {
    const relPath = route.path.replace(/^\/+/, '');
    const outDir = path.resolve(distDir, relPath);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.resolve(outDir, 'index.html'), renderedHtml, 'utf-8');
  }
  prerenderCount++;
}

// Generate dedicated dist/404.html with noindex, follow
const notFoundSpec: SerializedSeoRoute = {
  path: '/404',
  lang: 'tr',
  cluster: 'not_found',
  title: 'Sayfa Bulunamadı (404) | TRPsikiyatri',
  description: 'Aradığınız psikiyatri rehberi veya klinik başvuru sayfası TRPsikiyatri üzerinde bulunamadı.',
  canonicalUrl: `${seoRoutesData.primaryDomain}/404`,
  ogType: 'website',
  ogLocale: 'tr_TR',
  noIndex: true,
  alternateUrls: {
    tr: `${seoRoutesData.primaryDomain}/`,
    en: `${seoRoutesData.primaryDomain}/en`,
    xDefault: `${seoRoutesData.primaryDomain}/`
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
  renderStaticRouteHtml(baseIndexHtml, notFoundSpec, seoRoutesData.primaryDomain, true),
  'utf-8'
);
console.log(
  `  [✓] ${prerenderCount} statik HTML sayfası (${seoRoutesData.counts.indexableTr} TR + ${seoRoutesData.counts.indexableEn} EN indekslenebilir + ${seoRoutesData.counts.noIndexTotal} noindex) ve 404.html üretildi.`
);

// 5. Sync .htaccess & create clean dist-cpanel export folder
console.log('\n[5/6] cPanel Dağıtım Klasörü (dist-cpanel) Senkronize Ediliyor...');
const publicHtaccess = path.resolve(rootDir, 'public/.htaccess');
const distHtaccess = path.resolve(distDir, '.htaccess');
if (fs.existsSync(publicHtaccess)) {
  fs.copyFileSync(publicHtaccess, distHtaccess);
}

const cpanelDir = path.resolve(rootDir, 'dist-cpanel');
if (fs.existsSync(cpanelDir)) {
  fs.rmSync(cpanelDir, { recursive: true, force: true });
}
fs.mkdirSync(cpanelDir, { recursive: true });

function copyDirRecursive(src: string, dest: string) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDirRecursive(distDir, cpanelDir);
fs.copyFileSync(distHtaccess, path.resolve(cpanelDir, 'htaccess_yedek.txt'));

const cpanelReadme = `================================================================================
TRPsikiyatri (psikiyatri.io · TRPsych Labs) — cPanel / Apache KURULUM TALİMATI
================================================================================

Bu klasör ("dist-cpanel"), TRPsikiyatri platformunun iki dilli (TR + EN) statik
ön-derlenmiş (prerendered) üretim paketidir.

İÇERİK ÖZETİ:
- Toplam indekslenebilir statik sayfa: ${seoRoutesData.counts.indexableTotal} (${seoRoutesData.counts.indexableTr} TR + ${seoRoutesData.counts.indexableEn} EN)
- Noindex korunan taslak/referans sayfa: ${seoRoutesData.counts.noIndexTotal}
- 404.html (Gerçek HTTP 404 + noindex, follow)
- sitemap.xml, sitemap-tr.xml, sitemap-en.xml, robots.txt, llms.txt, llms-full.txt
- .htaccess ve htaccess_yedek.txt

KURULUM:
1. cPanel -> Dosya Yöneticisi (File Manager) -> public_html dizinine girin.
2. "dist-cpanel" klasörünün içindeki tüm dosya ve klasörleri public_html içine yükleyin.
3. ".htaccess" dosyasının görünür olduğundan emin olun (Ayarlar -> Gizli Dosyaları Göster).
4. Google Search Console ve Bing Webmaster Tools üzerinden https://psikiyatri.io/sitemap.xml
   haritasını gönderin.

Hazırlayan: TRPsych Labs · Dr. Mehmet Doğuş Sönmez
================================================================================
`;
fs.writeFileSync(path.resolve(cpanelDir, 'CPANEL_KURULUM.txt'), cpanelReadme, 'utf-8');
console.log(`  [✓] dist-cpanel/ başarıyla güncellendi.`);

// 6. Run automated SEO validation suite if present
const validateScript = path.resolve(rootDir, 'scripts/validate-seo.ts');
if (fs.existsSync(validateScript)) {
  console.log('\n[6/6] Otomatik SEO Regresyon Doğrulama Testleri Çalıştırılıyor...');
  execSync('npx tsx scripts/validate-seo.ts', { cwd: rootDir, stdio: 'inherit' });
} else {
  console.log('\n[6/6] scripts/validate-seo.ts henüz oluşturulmadı, atlandı.');
}

console.log('\n======================================================');
console.log('✓ TRPsikiyatri üretim derlemesi ve dist-cpanel tamamlandı.');
console.log('======================================================\n');
