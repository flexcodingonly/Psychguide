// scripts/build-cpanel.ts
// Complete TRPsikiyatri production build, bilingual static HTML prerenderer,
// cPanel package builder, and automated SEO validation runner.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

import {
  renderStaticRouteHtml,
  renderRouteMarkdown,
  buildNotFoundRouteSpec,
  type SerializedSeoRoute
} from './seoHtmlRenderer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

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
execSync('npx vite build', {
  cwd: rootDir,
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'production' }
});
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

const agentMdDir = path.resolve(distDir, 'agent-md');
fs.mkdirSync(agentMdDir, { recursive: true });

for (const route of allRoutesToRender) {
  const renderedHtml = renderStaticRouteHtml(baseIndexHtml, route, seoRoutesData.primaryDomain, false);
  const renderedMd = renderRouteMarkdown(route, seoRoutesData.primaryDomain, false);
  if (route.path === '/') {
    fs.writeFileSync(path.resolve(distDir, 'index.html'), renderedHtml, 'utf-8');
    fs.writeFileSync(path.resolve(agentMdDir, 'index.md'), renderedMd, 'utf-8');
  } else {
    const relPath = route.path.replace(/^\/+/, '');
    const outDir = path.resolve(distDir, relPath);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.resolve(outDir, 'index.html'), renderedHtml, 'utf-8');
    const mdOutDir = path.resolve(agentMdDir, relPath);
    fs.mkdirSync(mdOutDir, { recursive: true });
    fs.writeFileSync(path.resolve(mdOutDir, 'index.md'), renderedMd, 'utf-8');
  }
  prerenderCount++;
}

// Generate dedicated dist/404.html with noindex, follow
const notFoundSpec = buildNotFoundRouteSpec(seoRoutesData.primaryDomain, '/404', 'tr');
fs.writeFileSync(
  path.resolve(distDir, '404.html'),
  renderStaticRouteHtml(baseIndexHtml, notFoundSpec, seoRoutesData.primaryDomain, true),
  'utf-8'
);

let pkgVersion = '0.0.0';
try {
  const pkgJson = JSON.parse(fs.readFileSync(path.resolve(rootDir, 'package.json'), 'utf-8'));
  if (typeof pkgJson.version === 'string' && pkgJson.version.trim()) {
    pkgVersion = pkgJson.version.trim();
  }
} catch {
  // ignore
}

let gitSha: string | null = null;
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

fs.writeFileSync(
  path.resolve(distDir, 'version.json'),
  JSON.stringify(
    {
      version: pkgVersion,
      buildTimestamp: new Date().toISOString(),
      gitSha,
      primaryDomain: seoRoutesData.primaryDomain,
      counts: {
        ...seoRoutesData.counts,
        renderedHtmlPages: prerenderCount
      }
    },
    null,
    2
  ) + '\n',
  'utf-8'
);

console.log(
  `  [✓] ${prerenderCount} statik HTML sayfası (${seoRoutesData.counts.indexableTr} TR + ${seoRoutesData.counts.indexableEn} EN indekslenebilir + ${seoRoutesData.counts.noIndexTotal} noindex), 404.html ve version.json üretildi.`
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
TRPsikiyatri (${seoRoutesData.primaryDomain.replace(/^https?:\/\//, '')} · psikiyatri.io · TRPsych Labs) — cPanel / Apache KURULUM TALİMATI
================================================================================

Bu klasör ("dist-cpanel"), TRPsikiyatri platformunun iki dilli (TR + EN) statik
ön-derlenmiş (prerendered) üretim paketidir.

İÇERİK ÖZETİ:
- Toplam indekslenebilir statik sayfa: ${seoRoutesData.counts.indexableTotal} (${seoRoutesData.counts.indexableTr} TR + ${seoRoutesData.counts.indexableEn} EN)
- Noindex korunan taslak/referans sayfa: ${seoRoutesData.counts.noIndexTotal}
- 404.html (Gerçek HTTP 404 + noindex, follow)
- sitemap.xml, sitemap-tr.xml, sitemap-en.xml, robots.txt, llms.txt, llms-full.txt
- .htaccess ve htaccess_yedek.txt

ALAN ADI POLİTİKASI:
- Ana siteler: ${seoRoutesData.primaryDomain.replace(/^https?:\/\//, '')} (birincil kanonik) ve psikiyatri.io (bağımsız ikincil ana site).
- Yönlendirme alan adları: trpsikiyatri.org ve trpsikiyatri.online (www dahil) .htaccess ile doğrudan ${seoRoutesData.primaryDomain} adresine 301 ile yönlendirilir.

KURULUM:
1. cPanel -> Dosya Yöneticisi (File Manager) -> public_html dizinine girin.
2. "dist-cpanel" klasörünün içindeki tüm dosya ve klasörleri public_html içine yükleyin.
3. ".htaccess" dosyasının görünür olduğundan emin olun (Ayarlar -> Gizli Dosyaları Göster).
4. Google Search Console ve Bing Webmaster Tools üzerinden ${seoRoutesData.primaryDomain}/sitemap.xml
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

const auditScript = path.resolve(rootDir, 'scripts/audit-content-indexability.ts');
if (fs.existsSync(auditScript)) {
  console.log('\n[+] Kapsamlı İçerik İndekslenebilirlik Denetimi Üretiliyor...');
  execSync('npx tsx scripts/audit-content-indexability.ts', { cwd: rootDir, stdio: 'inherit' });
}

console.log('\n======================================================');
console.log('✓ TRPsikiyatri üretim derlemesi ve dist-cpanel tamamlandı.');
console.log('======================================================\n');
