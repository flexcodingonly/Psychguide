import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getVerifiedDateForRoute } from '../src/components/VerifiedFreshnessTag';
import { getSeoMetadataForRoute } from '../src/utils/seoConfig';
import { extractVerifiedAcademicLinks } from '../src/utils/verifiedAcademicLinks';

const ROOT = path.resolve(import.meta.dirname, '..');

test('Domain normalization configures single-hop www.trpsikiyatri.com and .org/.online -> https://trpsikiyatri.com while keeping psikiyatri.io independent', () => {
  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  const serverTs = fs.readFileSync(path.resolve(ROOT, 'server.ts'), 'utf-8');

  assert.ok(htaccess.includes('RewriteCond %{HTTP_HOST} ^www\\.trpsikiyatri\\.com(:\\d+)?$ [NC]'));
  assert.ok(htaccess.includes('RewriteCond %{HTTP_HOST} ^(www\\.)?trpsikiyatri\\.(org|online)(:\\d+)?$ [NC]'));
  assert.ok(htaccess.includes('RewriteRule ^ https://trpsikiyatri.com%{REQUEST_URI} [R=301,L]'));
  assert.ok(htaccess.includes('RewriteCond %{HTTP_HOST} ^(trpsikiyatri\\.com|(www\\.)?psikiyatri\\.io)(:\\d+)?$ [NC]'));
  assert.equal(/RewriteCond %\{HTTP_HOST\}[^]*psikiyatri\\\.io[^]*RewriteRule \^ https:\/\/trpsikiyatri\.com/i.test(htaccess), false);

  assert.ok(serverTs.includes("if (hostOnly === 'www.trpsikiyatri.com')"));
  assert.ok(serverTs.includes("'trpsikiyatri.org'"));
  assert.ok(serverTs.includes("'www.trpsikiyatri.org'"));
  assert.ok(serverTs.includes("'trpsikiyatri.online'"));
  assert.ok(serverTs.includes("'www.trpsikiyatri.online'"));
  assert.ok(serverTs.includes('return res.redirect(301, `https://trpsikiyatri.com${req.originalUrl}`);'));
});

test('Rendering performance trims unused font axes/weights in index.html while keeping display=swap, preconnects, and CSP safety', () => {
  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  assert.ok(indexHtml.includes('rel="preconnect" href="https://fonts.googleapis.com"'));
  assert.ok(indexHtml.includes('rel="preconnect" href="https://fonts.gstatic.com" crossorigin'));
  assert.ok(indexHtml.includes('JetBrains+Mono:wght@400;600'));
  assert.ok(indexHtml.includes('Manrope:wght@400;500;600;700'));
  assert.ok(indexHtml.includes('Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700'));
  assert.ok(indexHtml.includes('display=swap'));
  assert.equal(indexHtml.includes('1,8..60,500'), false, 'Unused Source Serif 4 italic axis should be removed');
  assert.equal(/\bonload\s*=/.test(indexHtml), false, 'Must not use inline onload handlers restricted by CSP');
});

test('Optimized WebP responsive assets exist and components emit srcset, sizes, intrinsic dimensions, and proper LCP vs lazy attributes', () => {
  const expectedWebp = [
    'src/assets/images/hero_warm_study_1794669477320.webp',
    'src/assets/images/hero_warm_study_1794669477320-800w.webp',
    'src/assets/images/hero_clinical_books_1794669479336.webp',
    'src/assets/images/hero_clinical_books_1794669479336-800w.webp',
    'src/assets/images/card_open_book_1794669478620.webp',
    'src/assets/images/card_open_book_1794669478620-600w.webp',
    'public/og-cover.jpg'
  ];
  for (const rel of expectedWebp) {
    assert.ok(fs.existsSync(path.resolve(ROOT, rel)), `Expected optimized asset ${rel}`);
  }

  const homeTsx = fs.readFileSync(path.resolve(ROOT, 'src/components/HomePortalView.tsx'), 'utf-8');
  assert.ok(homeTsx.includes('type="image/webp"'));
  assert.ok(homeTsx.includes('width={1376}') && homeTsx.includes('height={768}'));
  assert.ok(homeTsx.includes('fetchPriority="high"'));
  assert.equal(homeTsx.includes('loading="lazy"'), false, 'Home hero LCP image must not be lazy-loaded');

  const clinicalTsx = fs.readFileSync(path.resolve(ROOT, 'src/components/ClinicalHubView.tsx'), 'utf-8');
  assert.ok(clinicalTsx.includes('type="image/webp"'));
  assert.ok(clinicalTsx.includes('width={1376}') && clinicalTsx.includes('height={768}'));
  assert.ok(clinicalTsx.includes('fetchPriority="high"'));
  assert.equal(clinicalTsx.includes('loading="lazy"'), false, 'Clinical hero image must not be lazy-loaded');

  const resourcesTsx = fs.readFileSync(path.resolve(ROOT, 'src/components/ResourcesPortalView.tsx'), 'utf-8');
  assert.ok(resourcesTsx.includes('width={1376}') && resourcesTsx.includes('height={768}'));
  assert.ok(resourcesTsx.includes('width={1200}') && resourcesTsx.includes('height={896}'));
  assert.ok(resourcesTsx.includes('loading="lazy"'), 'Below-the-fold book card image should lazy-load');

  const distAssetsDir = path.resolve(ROOT, 'dist/assets');
  if (fs.existsSync(distAssetsDir)) {
    const assets = fs.readdirSync(distAssetsDir);
    assert.ok(assets.some((f) => f.startsWith('hero_warm_study_') && f.endsWith('.webp')));
    assert.ok(assets.some((f) => f.startsWith('hero_clinical_books_') && f.endsWith('.webp')));
    assert.ok(assets.some((f) => f.startsWith('card_open_book_') && f.endsWith('.webp')));
  }
});

test('Homepage TR and EN meta descriptions match specification while preserving titles and canonical URLs', () => {
  const expectedTrDesc =
    'Hekim liderliğinde bilimsel psikiyatri, ruh sağlığı ve psikofarmakoloji platformu. Klinik rehberler, ilaç bilgileri ve hesaplayıcılar.';
  const expectedEnDesc =
    'Physician-led psychiatry, mental health and psychopharmacology resource with clinical guidelines, medication references and calculators.';

  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  assert.ok(indexHtml.includes('<title>TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber</title>'));
  assert.ok(indexHtml.includes(`name="description" content="${expectedTrDesc}"`));
  assert.ok(indexHtml.includes(`property="og:description" content="${expectedTrDesc}"`));
  assert.ok(indexHtml.includes(`name="twitter:description" content="${expectedTrDesc}"`));

  const trSeo = getSeoMetadataForRoute({ portal: 'home', lang: 'tr' });
  const enSeo = getSeoMetadataForRoute({ portal: 'home', lang: 'en' });
  assert.equal(trSeo.title, 'TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber');
  assert.equal(trSeo.description, expectedTrDesc);
  assert.equal(trSeo.canonicalUrl, 'https://trpsikiyatri.com/');
  assert.equal(enSeo.title, 'TRPsikiyatri | Psychiatry & Psychopharmacology Reference');
  assert.equal(enSeo.description, expectedEnDesc);
  assert.equal(enSeo.canonicalUrl, 'https://trpsikiyatri.com/en');
});

test('Scientific Transparency footer includes founder/editor credit and crawlable links across App.tsx and index.html', () => {
  const appTsx = fs.readFileSync(path.resolve(ROOT, 'src/App.tsx'), 'utf-8');
  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');

  assert.ok(appTsx.includes('Dr. Mehmet Doğuş Sönmez — Kurucu ve Bilimsel Editör'));
  assert.ok(appTsx.includes('Dr. Mehmet Doğuş Sönmez — Founder and Scientific Editor'));
  assert.ok(appTsx.includes("handleNavigatePortal('evidence_hub')"));
  assert.ok(appTsx.includes("handleNavigatePortal('research', undefined, 'methodology')"));

  assert.ok(indexHtml.includes('href="/hakkinda"'));
  assert.ok(indexHtml.includes('href="/kanit-merkezi"'));
  assert.ok(indexHtml.includes('href="/kaynaklar"'));
  assert.ok(indexHtml.includes('href="/arastirmalar"'));
});

test('Verified academic citation extraction resolves only authentic sources and content freshness matches SEO_VERIFIED_DATES', () => {
  const links = extractVerifiedAcademicLinks([
    'DSM-5-TR (American Psychiatric Association, 2022)',
    'The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
    'CANMAT 2023 MDD Guideline',
    'FDA Drugs@FDA & TİTCK KÜB/KT'
  ], true);

  assert.ok(links.some((l) => l.url === 'https://doi.org/10.1176/appi.books.9780890425787'));
  assert.ok(links.some((l) => l.url.includes('wiley.com')));
  assert.ok(links.some((l) => l.url.includes('fda.gov')));
  assert.deepEqual(extractVerifiedAcademicLinks(['Unverified blog post without identifiers'], true), []);

  const mddDate = getVerifiedDateForRoute('professional', 'disorders', 'mdd', 'tr');
  const mddSeo = getSeoMetadataForRoute({ portal: 'professional', section: 'disorders', targetId: 'mdd', lang: 'tr' });
  assert.equal(mddDate, mddSeo.dateModified);

  const undatedDate = getVerifiedDateForRoute('professional', 'disorders', 'non-existent-id-xyz', 'tr');
  assert.equal(undatedDate, undefined);
});

test('Google Tag (GTM-TLKVWKV9) loads once immediately after <head> via external gtm-init.js and CSP allows GTM/GA4 without unsafe-inline scripts', () => {
  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  const gtmInitPath = path.resolve(ROOT, 'public/gtm-init.js');
  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  const serverTs = fs.readFileSync(path.resolve(ROOT, 'server.ts'), 'utf-8');

  assert.ok(fs.existsSync(gtmInitPath), 'public/gtm-init.js must exist');
  const gtmInit = fs.readFileSync(gtmInitPath, 'utf-8');
  assert.ok(gtmInit.includes('window.dataLayer = window.dataLayer || []'));
  assert.ok(gtmInit.includes("gtag('js', new Date())"));

  const gtmMatches = indexHtml.match(/https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-TLKVWKV9/g) || [];
  assert.equal(gtmMatches.length, 1, 'Expected exactly one GTM-TLKVWKV9 script tag in index.html');
  assert.ok(indexHtml.includes('<script src="/gtm-init.js"></script>'));
  assert.ok(
    indexHtml.indexOf('<head>') < indexHtml.indexOf('/gtm-init.js') &&
      indexHtml.indexOf('/gtm-init.js') < indexHtml.indexOf('<meta charset="UTF-8"'),
    'Google Tag scripts must appear immediately after <head>'
  );

  for (const cspSource of [htaccess, serverTs]) {
    assert.ok(cspSource.includes('https://www.googletagmanager.com'));
    assert.ok(cspSource.includes('https://*.google-analytics.com'));
    assert.equal(/script-src[^;]*'unsafe-inline'/.test(cspSource), false, 'script-src must not enable unsafe-inline');
  }
});

