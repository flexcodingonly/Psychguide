// scripts/validate-seo.ts
// Automated SEO Regression & Verification Suite for TRPsikiyatri (psikiyatri.io)
// Validates bilingual routes, metadata uniqueness, canonical/hreflang reciprocity,
// sitemap integrity, noindex exclusions, JSON-LD parsing, prerendered HTML, and dist-cpanel sync.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { SCALES_DATA } from '../src/data/scalesData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import {
  computeRouteContentHash,
  isValidPastOrPresentIsoDate,
  type HashableSeoRoute,
  type SeoLastmodManifest
} from './seoLastmodHelper';
import { auditMetaDescriptionQuality } from '../src/utils/seoDescHelper';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(ROOT, 'public');
const DIST_DIR = path.resolve(ROOT, 'dist');
const CPANEL_DIR = path.resolve(ROOT, 'dist-cpanel');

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
  alternateUrls: { tr: string; en: string; xDefault: string };
  h1: string;
  lead: string;
  relatedLinks: Array<{ label: string; href: string }>;
  dateModified?: string;
  jsonLd?: Record<string, unknown>;
}

interface SeoRoutesPayload {
  generatedAt: string;
  primaryDomain: string;
  counts: Record<string, number>;
  routes: Record<string, SerializedSeoRoute>;
  noIndexRoutes: Record<string, SerializedSeoRoute>;
}

interface CheckResult {
  id: string;
  name: string;
  status: 'PASS' | 'WARN' | 'FAIL';
  details: string;
}

const results: CheckResult[] = [];

function record(id: string, name: string, passed: boolean, details: string, warnOnly = false) {
  results.push({
    id,
    name,
    status: passed ? 'PASS' : warnOnly ? 'WARN' : 'FAIL',
    details
  });
}

const seoRoutesPath = path.resolve(PUBLIC_DIR, 'seo-routes.json');
if (!fs.existsSync(seoRoutesPath)) {
  console.error('Missing public/seo-routes.json. Run `npm run seo:generate` first.');
  process.exit(1);
}

const payload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8')) as SeoRoutesPayload;
const routes = Object.values(payload.routes);
const noIndexRoutes = Object.values(payload.noIndexRoutes);
const validPaths = new Set<string>([
  ...Object.keys(payload.routes),
  ...Object.keys(payload.noIndexRoutes)
]);

// 1. Exact Homepage Titles & Brand Authority
const trHome = payload.routes['/'];
const enHome = payload.routes['/en'];
const expectedTrHomeTitle = 'TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber';
const expectedEnHomeTitle = 'TRPsikiyatri | Psychiatry & Psychopharmacology Reference';
record(
  'CHK-01',
  'Homepage Exact Titles (TR & EN)',
  trHome?.title === expectedTrHomeTitle && enHome?.title === expectedEnHomeTitle,
  `TR="${trHome?.title}" | EN="${enHome?.title}"`
);

// 2. Missing or Duplicate Titles / Descriptions across indexable routes
const titleMap = new Map<string, string[]>();
const descMap = new Map<string, string[]>();
const legacyBrandTitles: string[] = [];
const emptyMetaRoutes: string[] = [];

for (const r of routes) {
  if (!r.title?.trim() || !r.description?.trim()) {
    emptyMetaRoutes.push(r.path);
  }
  if (/\|\s*(PSİKİYATRİ|PSYCHIATRY)\s*$/i.test(r.title)) {
    legacyBrandTitles.push(`${r.path} -> ${r.title}`);
  }
  titleMap.set(r.title, [...(titleMap.get(r.title) || []), r.path]);
  descMap.set(r.description, [...(descMap.get(r.description) || []), r.path]);
}

const dupTitles = [...titleMap.entries()].filter(([, paths]) => paths.length > 1);
const dupDescs = [...descMap.entries()].filter(([, paths]) => paths.length > 1);

record(
  'CHK-02',
  'Unique Titles & Descriptions Across All Indexable Routes',
  emptyMetaRoutes.length === 0 && dupTitles.length === 0 && dupDescs.length === 0,
  `Checked ${routes.length} routes: empty=${emptyMetaRoutes.length}, duplicateTitles=${dupTitles.length}${
    dupTitles.length ? ` (${dupTitles.slice(0, 3).map(d => d[1].join(' & ')).join('; ')})` : ''
  }, duplicateDescriptions=${dupDescs.length}${
    dupDescs.length ? ` (${dupDescs.slice(0, 3).map(d => d[1].join(' & ')).join('; ')})` : ''
  }`
);

record(
  'CHK-03',
  'Consistent TRPsikiyatri Brand Suffix (Zero Legacy PSİKİYATRİ / PSYCHIATRY Suffixes)',
  legacyBrandTitles.length === 0,
  legacyBrandTitles.length === 0
    ? `All ${routes.length} indexable titles use TRPsikiyatri branding.`
    : `Legacy suffixes found: ${legacyBrandTitles.slice(0, 5).join(', ')}`
);

// 3. Canonical Self-Reference & Reciprocal Hreflang Symmetry
const canonicalErrors: string[] = [];
const hreflangErrors: string[] = [];

for (const r of routes) {
  const expectedCanonical = `${payload.primaryDomain}${r.path === '/' ? '/' : r.path}`;
  if (r.canonicalUrl !== expectedCanonical) {
    canonicalErrors.push(`${r.path}: expected ${expectedCanonical}, got ${r.canonicalUrl}`);
  }

  const trAltPath = r.alternateUrls.tr.replace(payload.primaryDomain, '') || '/';
  const enAltPath = r.alternateUrls.en.replace(payload.primaryDomain, '') || '/en';
  const trPeer = payload.routes[trAltPath];
  const enPeer = payload.routes[enAltPath];

  if (!trPeer || !enPeer) {
    hreflangErrors.push(`${r.path}: missing peer (tr=${trAltPath}, en=${enAltPath})`);
  } else if (
    trPeer.alternateUrls.en !== r.alternateUrls.en ||
    enPeer.alternateUrls.tr !== r.alternateUrls.tr ||
    r.alternateUrls.xDefault !== r.alternateUrls.tr
  ) {
    hreflangErrors.push(`${r.path}: non-reciprocal hreflang pair`);
  }
}

record(
  'CHK-04',
  'Self-Referencing Canonical URLs (https://trpsikiyatri.com)',
  payload.primaryDomain === 'https://trpsikiyatri.com' && canonicalErrors.length === 0,
  canonicalErrors.length === 0
    ? `All ${routes.length} routes emit valid self-referencing canonicals on ${payload.primaryDomain}.`
    : `${canonicalErrors.length} errors (first: ${canonicalErrors[0]})`
);

record(
  'CHK-05',
  'Reciprocal Bilingual Hreflang (TR <-> EN + x-default)',
  hreflangErrors.length === 0,
  hreflangErrors.length === 0
    ? `All ${routes.length} routes have 100% symmetric TR <-> EN reciprocal hreflang pairs.`
    : `${hreflangErrors.length} errors (first: ${hreflangErrors[0]})`
);

// 4. Sitemap Coverage & Strict Exclusion of Disabled Scales / Draft Pages
const sitemapXml = fs.readFileSync(path.resolve(PUBLIC_DIR, 'sitemap.xml'), 'utf-8');
const sitemapTrXml = fs.readFileSync(path.resolve(PUBLIC_DIR, 'sitemap-tr.xml'), 'utf-8');
const sitemapEnXml = fs.readFileSync(path.resolve(PUBLIC_DIR, 'sitemap-en.xml'), 'utf-8');

const locRegex = /<loc>(.*?)<\/loc>/g;
const extractLocs = (xml: string): string[] => {
  const out: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = locRegex.exec(xml)) !== null) out.push(m[1]);
  return out;
};

const allLocs = extractLocs(sitemapXml);
const trLocs = extractLocs(sitemapTrXml);
const enLocs = extractLocs(sitemapEnXml);
const allLocSet = new Set(allLocs);

const missingFromSitemap = routes.filter(r => !allLocSet.has(r.canonicalUrl));
const leakedNoIndex = noIndexRoutes.filter(r => allLocSet.has(r.canonicalUrl));
const hasXhtmlLinks = sitemapXml.includes('xhtml:link rel="alternate" hreflang="en"');

const manifestPath = path.resolve(ROOT, 'src/data/seoLastmodManifest.json');
const manifestExists = fs.existsSync(manifestPath);
const manifest: SeoLastmodManifest = manifestExists
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
  : {};

const todayIso = new Date().toISOString().split('T')[0];
const parseSitemapLastmods = (xml: string): Map<string, string | undefined> => {
  const map = new Map<string, string | undefined>();
  const urlBlockRegex = /<url>\s*<loc>(.*?)<\/loc>(?:\s*<lastmod>(.*?)<\/lastmod>)?/g;
  let ubMatch: RegExpExecArray | null;
  while ((ubMatch = urlBlockRegex.exec(xml)) !== null) {
    map.set(ubMatch[1], ubMatch[2]);
  }
  return map;
};

const sitemapLastmodByUrl = parseSitemapLastmods(sitemapXml);
const sitemapTrLastmodByUrl = parseSitemapLastmods(sitemapTrXml);
const sitemapEnLastmodByUrl = parseSitemapLastmods(sitemapEnXml);

let invalidOrFutureDates = 0;
let manifestMismatchCount = 0;
let hashMismatchCount = 0;
let segmentedSitemapDateMismatchCount = 0;
let jsonLdDateMismatchCount = 0;
let todayStampedCount = 0;
let datedCount = 0;

for (const r of routes) {
  const manifestEntry = manifest[r.path];
  const manifestDate = manifestEntry?.lastmod;
  const expectedHash = computeRouteContentHash(r as unknown as HashableSeoRoute);
  if (!manifestEntry || manifestEntry.hash !== expectedHash) {
    hashMismatchCount++;
  }

  const sitemapDate = sitemapLastmodByUrl.get(r.canonicalUrl);
  const segmentedMap = r.lang === 'en' ? sitemapEnLastmodByUrl : sitemapTrLastmodByUrl;
  const segmentedDate = segmentedMap.get(r.canonicalUrl);
  const routeDate = r.dateModified;

  if (routeDate !== manifestDate || sitemapDate !== manifestDate) {
    manifestMismatchCount++;
  }
  if (!segmentedMap.has(r.canonicalUrl) || segmentedDate !== manifestDate) {
    segmentedSitemapDateMismatchCount++;
  }
  if (manifestDate !== undefined) {
    datedCount++;
    if (!isValidPastOrPresentIsoDate(manifestDate, todayIso)) {
      invalidOrFutureDates++;
    }
    if (manifestDate === todayIso) {
      todayStampedCount++;
    }
  }

  const graph = Array.isArray(r.jsonLd?.['@graph']) ? (r.jsonLd!['@graph'] as Array<Record<string, unknown>>) : [];
  const webpageNode = graph.find(
    n =>
      n &&
      typeof n === 'object' &&
      (n['@type'] === 'WebPage' ||
        n['@type'] === 'MedicalWebPage' ||
        n['@type'] === 'Article' ||
        (typeof n['@id'] === 'string' && n['@id'].endsWith('#webpage')))
  );
  if (webpageNode) {
    const ldDate = typeof webpageNode.dateModified === 'string' ? webpageNode.dateModified : undefined;
    if (ldDate !== manifestDate) {
      jsonLdDateMismatchCount++;
    }
  }
}

const fabricatedBulkToday = routes.length > 0 && todayStampedCount === routes.length;
const competingSecondarySitemapExists = fs.existsSync(path.resolve(PUBLIC_DIR, 'sitemap-trpsikiyatri.xml'));

record(
  'CHK-06',
  'Bilingual Sitemap Coverage, Content-Hash Verified <lastmod> & Hreflang Annotations',
  missingFromSitemap.length === 0 &&
    trLocs.length + enLocs.length === allLocs.length &&
    hasXhtmlLinks &&
    manifestExists &&
    hashMismatchCount === 0 &&
    manifestMismatchCount === 0 &&
    segmentedSitemapDateMismatchCount === 0 &&
    jsonLdDateMismatchCount === 0 &&
    invalidOrFutureDates === 0 &&
    !fabricatedBulkToday &&
    !competingSecondarySitemapExists,
  `sitemap.xml=${allLocs.length} URLs (tr=${trLocs.length}, en=${enLocs.length}), manifest=${manifestExists}, dated=${datedCount}/${routes.length} (omitted=${routes.length - datedCount}, todayUpdates=${todayStampedCount}, hashMismatches=${hashMismatchCount}, mismatches=${manifestMismatchCount}, segmentedMismatches=${segmentedSitemapDateMismatchCount}, jsonLdMismatches=${jsonLdDateMismatchCount}, invalidDates=${invalidOrFutureDates}, bulkToday=${fabricatedBulkToday}), competingSitemap=${competingSecondarySitemapExists}, missing=${missingFromSitemap.length}, xhtml:link=${hasXhtmlLinks}`
);

const indexedConflicts = routes.filter(r => r.noIndex || !allLocSet.has(r.canonicalUrl));
const distinctCanonicals = new Set(routes.map(r => r.canonicalUrl));
record(
  'CHK-07',
  'Sitemap and route eligibility parity, independent of scoring and review',
  routes.length > 0 && allLocSet.size === routes.length && allLocs.length === routes.length &&
    distinctCanonicals.size === routes.length && indexedConflicts.length === 0 && leakedNoIndex.length === 0,
  `indexable=${routes.length}, sitemap=${allLocSet.size}, conflicts=${indexedConflicts.length}, excluded=${noIndexRoutes.length}, leaked=${leakedNoIndex.length}`
);

// 5. Internal Link Integrity in Prerendered Snapshots
const brokenInternalLinks: string[] = [];
for (const r of routes) {
  for (const link of r.relatedLinks || []) {
    const cleanHref = link.href.split('?')[0].split('#')[0];
    if (cleanHref.startsWith('/') && !validPaths.has(cleanHref)) {
      brokenInternalLinks.push(`${r.path} -> ${cleanHref}`);
    }
  }
}

record(
  'CHK-08',
  'Internal Related-Link Integrity (Zero Broken Internal Targets)',
  brokenInternalLinks.length === 0,
  brokenInternalLinks.length === 0
    ? `All prerendered related links across ${routes.length} routes resolve to valid paths.`
    : `${brokenInternalLinks.length} broken links (first: ${brokenInternalLinks[0]})`
);

// 6. Prerendered Static HTML Verification (dist/ & dist-cpanel/)
const distExists = fs.existsSync(DIST_DIR);
const cpanelExists = fs.existsSync(CPANEL_DIR);
let missingPrerenderFiles = 0;
let invalidJsonLdFiles = 0;
let langMismatchFiles = 0;
let noIndexHtmlErrors = 0;

if (distExists) {
  for (const r of routes) {
    const htmlPath =
      r.path === '/' ? path.resolve(DIST_DIR, 'index.html') : path.resolve(DIST_DIR, r.path.replace(/^\/+/, ''), 'index.html');
    if (!fs.existsSync(htmlPath)) {
      missingPrerenderFiles++;
      continue;
    }
    const html = fs.readFileSync(htmlPath, 'utf-8');
    if (!html.includes(`<html lang="${r.lang}"`)) {
      langMismatchFiles++;
    }
    if (
      r.path !== '/' &&
      html.includes('<h1>TRPsikiyatri — Psikiyatriye dair güvenilir, güncel ve bilimsel bilgiler</h1>')
    ) {
      missingPrerenderFiles++;
    }
    const jsonLdMatch = html.match(/<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
    if (!jsonLdMatch) {
      invalidJsonLdFiles++;
    } else {
      try {
        const parsed = JSON.parse(jsonLdMatch[1]);
        if (!parsed['@context'] || !Array.isArray(parsed['@graph'])) {
          invalidJsonLdFiles++;
        }
      } catch {
        invalidJsonLdFiles++;
      }
    }
  }

  for (const r of noIndexRoutes) {
    const htmlPath = path.resolve(DIST_DIR, r.path.replace(/^\/+/, ''), 'index.html');
    if (!fs.existsSync(htmlPath)) {
      noIndexHtmlErrors++;
      continue;
    }
    const html = fs.readFileSync(htmlPath, 'utf-8');
    if (!html.includes('content="noindex, follow"')) {
      noIndexHtmlErrors++;
    }
  }
}

record(
  'CHK-09',
  'Static HTML Prerendering Coverage, Language Consistency & Valid JSON-LD',
  distExists && missingPrerenderFiles === 0 && invalidJsonLdFiles === 0 && langMismatchFiles === 0,
  distExists
    ? `Verified ${routes.length} static HTML files in dist/: missing=${missingPrerenderFiles}, invalidJsonLd=${invalidJsonLdFiles}, langMismatch=${langMismatchFiles}`
    : 'dist/ directory not built yet.'
);

record(
  'CHK-10',
  'Noindex Directives on Draft Guides, Disabled Scales & 404.html',
  distExists &&
    noIndexHtmlErrors === 0 &&
    fs.existsSync(path.resolve(DIST_DIR, '404.html')) &&
    fs.readFileSync(path.resolve(DIST_DIR, '404.html'), 'utf-8').includes('content="noindex, follow"'),
  `noIndexRouteErrors=${noIndexHtmlErrors}, dist/404.html exists & noindex=${
    fs.existsSync(path.resolve(DIST_DIR, '404.html')) &&
    fs.readFileSync(path.resolve(DIST_DIR, '404.html'), 'utf-8').includes('content="noindex, follow"')
  }`
);

// 7. Key Pillar Pages Presence (TR & EN)
const requiredPillars = [
  '/bireysel/belirtiler/psikiyatri-nedir',
  '/bireysel/belirtiler/psikiyatrist-nedir',
  '/bireysel/belirtiler/psikiyatrist-psikolog-farki',
  '/bireysel/belirtiler/psikiyatri-neye-bakar',
  '/en/everyone/symptoms/what-is-psychiatry',
  '/en/everyone/symptoms/what-is-a-psychiatrist',
  '/en/everyone/symptoms/psychiatrist-vs-psychologist',
  '/en/everyone/symptoms/what-does-psychiatry-treat'
];
const missingPillars = requiredPillars.filter(p => !payload.routes[p]);
record(
  'CHK-11',
  '4 Core Psychiatry Pillar Pages Present in Both TR & EN',
  missingPillars.length === 0,
  missingPillars.length === 0
    ? `All 8 bilingual pillar routes present and indexable.`
    : `Missing: ${missingPillars.join(', ')}`
);

// 8. Synchronization Between public/, dist/, and dist-cpanel/
const syncFiles = [
  'sitemap.xml',
  'sitemap-tr.xml',
  'sitemap-en.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'feed.xml',
  'en/feed.xml',
  'c4bc19f0ed5871f4c62a076cc2ff09b2.txt',
  'search-index-tr.json',
  'search-index-en.json',
  '.well-known/mcp/server-card.json',
  '.htaccess'
];
const syncMismatches: string[] = [];
if (distExists && cpanelExists) {
  for (const f of syncFiles) {
    const pubPath = path.resolve(PUBLIC_DIR, f);
    const distPath = path.resolve(DIST_DIR, f);
    const cpanelPath = path.resolve(CPANEL_DIR, f);
    if (!fs.existsSync(pubPath) || !fs.existsSync(distPath) || !fs.existsSync(cpanelPath)) {
      syncMismatches.push(`${f} (missing in one of public/dist/dist-cpanel)`);
      continue;
    }
    const pubBuf = fs.readFileSync(pubPath);
    const distBuf = fs.readFileSync(distPath);
    const cpanelBuf = fs.readFileSync(cpanelPath);
    if (!pubBuf.equals(distBuf) || !pubBuf.equals(cpanelBuf)) {
      syncMismatches.push(`${f} (content mismatch)`);
    }
  }
}
record(
  'CHK-12',
  'Deployment Artifact Synchronization (public/ == dist/ == dist-cpanel/)',
  distExists && cpanelExists && syncMismatches.length === 0,
  syncMismatches.length === 0 && distExists && cpanelExists
    ? `All ${syncFiles.length} SEO & Apache files match byte-for-byte across public/, dist/, and dist-cpanel/.`
    : `Mismatches: ${syncMismatches.join(', ') || 'dist/dist-cpanel missing'}`
);

// 9. Required Root Deliverables & Clinical Reference Coverage
const requiredDeliverables = ['SEO_KEYWORD_REGISTRY.json', 'SEO_CONTENT_MAP.json'];
const missingDeliverables = requiredDeliverables.filter(f => !fs.existsSync(path.resolve(ROOT, f)));
const activeScalesCount = SCALES_DATA.filter(s => s.scoringEnabled !== false).length;
const disabledScalesCount = SCALES_DATA.filter(s => s.scoringEnabled === false).length;
const disordersWithRefs = DISORDERS_DATA.filter(d => (d.references || []).length > 0).length;
const medsWithRefs = MEDICATIONS_DATA.filter(m => (m.references || []).length > 0).length;
let semanticCategoriesCovered = 0;
let semanticUniqueQueries = 0;
if (fs.existsSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'))) {
  try {
    const reg = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8'));
    semanticCategoriesCovered = reg?.summary?.categoriesCovered || 0;
    semanticUniqueQueries = reg?.summary?.uniqueMappedQueries || 0;
  } catch {
    semanticCategoriesCovered = 0;
  }
}

record(
  'CHK-13',
  'SEO Deliverables, Universal 15-Category Coverage & Clinical Data Integrity',
  missingDeliverables.length === 0 &&
    semanticCategoriesCovered === 15 &&
    semanticUniqueQueries > 0 &&
    disordersWithRefs === DISORDERS_DATA.length &&
    medsWithRefs === MEDICATIONS_DATA.length,
  `Deliverables missing=${missingDeliverables.length}; Semantic categories=${semanticCategoriesCovered}/15 (${semanticUniqueQueries} unique queries); Disorders with refs=${disordersWithRefs}/${DISORDERS_DATA.length}; Medications with refs=${medsWithRefs}/${MEDICATIONS_DATA.length}; A-Z terms=${COMMON_SYMPTOMS_DATA.length}; Active scales=${activeScalesCount} (disabled=${disabledScalesCount})`
);

// 10. GEO Semantic HTML, Schema Integrity & Separated llms.txt Links
const llmsTxtContent = fs.existsSync(path.resolve(PUBLIC_DIR, 'llms.txt'))
  ? fs.readFileSync(path.resolve(PUBLIC_DIR, 'llms.txt'), 'utf-8')
  : '';
const llmsFullContent = fs.existsSync(path.resolve(PUBLIC_DIR, 'llms-full.txt'))
  ? fs.readFileSync(path.resolve(PUBLIC_DIR, 'llms-full.txt'), 'utf-8')
  : '';
const hasCombinedPipeUrls = [llmsTxtContent, llmsFullContent].some(txt =>
  txt.split('\n').some(line => line.includes('http') && line.includes('|'))
);
const hasDirectoryScopeLabel = llmsFullContent.includes('Expanded Bilingual Route Directory');
const hasServiceSeparation =
  llmsTxtContent.includes('112 (Turkey / EU)') &&
  llmsTxtContent.includes('115 YEDAM') &&
  llmsTxtContent.includes('182 MHRS');

let semanticRichHtmlOk = true;
let schemaCleanOk = true;
if (distExists) {
  const samplePages = [
    'klinik/tanilar/mdd/index.html',
    'en/clinical/disorders/mdd/index.html',
    'klinik/tedaviler/sertraline/index.html',
    'en/clinical/medications/sertraline/index.html',
    'bireysel/belirtiler/psikiyatri-nedir/index.html',
    'en/everyone/symptoms/what-is-psychiatry/index.html',
    'psikodinamik/makale/1/index.html',
    'en/psychodynamic/article/1/index.html'
  ];
  for (const rel of samplePages) {
    const fp = path.resolve(DIST_DIR, rel);
    if (!fs.existsSync(fp)) {
      semanticRichHtmlOk = false;
      continue;
    }
    const pageHtml = fs.readFileSync(fp, 'utf-8');
    if (!pageHtml.includes('<section') || !pageHtml.includes('<h2>') || !pageHtml.includes('id="static-seo-jsonld"')) {
      semanticRichHtmlOk = false;
    }
    if (rel.includes('tanilar/mdd') || rel.includes('tedaviler/sertraline') || rel.includes('disorders/mdd') || rel.includes('medications/sertraline')) {
      if (!pageHtml.includes('<table') || !pageHtml.includes('<caption') || !pageHtml.includes('<th scope="col"')) {
        semanticRichHtmlOk = false;
      }
    }
    if (
      pageHtml.includes('"reviewedBy"') ||
      !pageHtml.includes(`rel="canonical" href="${payload.primaryDomain}/`) ||
      !pageHtml.includes('"https://psikiyatri.io/"')
    ) {
      schemaCleanOk = false;
    }
  }
}

const rssTrContent = fs.existsSync(path.resolve(PUBLIC_DIR, 'feed.xml'))
  ? fs.readFileSync(path.resolve(PUBLIC_DIR, 'feed.xml'), 'utf-8')
  : '';
const rssEnContent = fs.existsSync(path.resolve(PUBLIC_DIR, 'en/feed.xml'))
  ? fs.readFileSync(path.resolve(PUBLIC_DIR, 'en/feed.xml'), 'utf-8')
  : '';
const indexNowKeyContent = fs.existsSync(path.resolve(PUBLIC_DIR, 'c4bc19f0ed5871f4c62a076cc2ff09b2.txt'))
  ? fs.readFileSync(path.resolve(PUBLIC_DIR, 'c4bc19f0ed5871f4c62a076cc2ff09b2.txt'), 'utf-8').trim()
  : '';
const rssAndIndexNowOk =
  rssTrContent.includes('<rss version="2.0"') &&
  rssTrContent.includes('<item>') &&
  rssEnContent.includes('<rss version="2.0"') &&
  rssEnContent.includes('<item>') &&
  indexNowKeyContent === 'c4bc19f0ed5871f4c62a076cc2ff09b2';

record(
  'CHK-14',
  'GEO Semantic HTML, Schema Hygiene, RSS Feeds & Validated llms.txt Directory',
  !hasCombinedPipeUrls &&
    hasDirectoryScopeLabel &&
    hasServiceSeparation &&
    semanticRichHtmlOk &&
    schemaCleanOk &&
    rssAndIndexNowOk,
  `pipeUrls=${hasCombinedPipeUrls}, dirLabel=${hasDirectoryScopeLabel}, serviceSeparation=${hasServiceSeparation}, semanticHtml=${semanticRichHtmlOk}, cleanSchema=${schemaCleanOk}, rssAndIndexNow=${rssAndIndexNowOk}`
);

// 11. Dual-Domain Integrity, Robots.txt Directive Preservation & Markdown Indexing Controls
const robotsTxtContent = fs.existsSync(path.resolve(PUBLIC_DIR, 'robots.txt'))
  ? fs.readFileSync(path.resolve(PUBLIC_DIR, 'robots.txt'), 'utf-8')
  : '';
const htaccessContent = fs.existsSync(path.resolve(PUBLIC_DIR, '.htaccess'))
  ? fs.readFileSync(path.resolve(PUBLIC_DIR, '.htaccess'), 'utf-8')
  : '';
const serverTsContent = fs.existsSync(path.resolve(ROOT, 'server.ts'))
  ? fs.readFileSync(path.resolve(ROOT, 'server.ts'), 'utf-8')
  : '';

const robotsPreservedOk =
  robotsTxtContent.includes('User-agent: Googlebot') &&
  robotsTxtContent.includes('User-agent: Bingbot') &&
  robotsTxtContent.includes('OAI-SearchBot') &&
  robotsTxtContent.includes('Claude-SearchBot') &&
  robotsTxtContent.includes('User-agent: *') &&
  robotsTxtContent.includes('Allow: /') &&
  robotsTxtContent.includes('Disallow: /api/') &&
  !/^\s*Content-Signal\s*:/im.test(robotsTxtContent) &&
  robotsTxtContent.includes('Disallow: /*?*q=') &&
  robotsTxtContent.includes('Disallow: /*?*search=') &&
  robotsTxtContent.includes(`Sitemap: ${payload.primaryDomain}/sitemap.xml`);

const htaccessLines = htaccessContent.split('\n');
const hasActiveCrossDomainRedirect = htaccessLines.some((line, idx) => {
  const t = line.trim();
  if (!t || t.startsWith('#')) return false;
  if (!/RewriteRule.*\b(psikiyatri\.io|trpsikiyatri\.com)\b.*R=301/i.test(t)) return false;
  const prevCond = (htaccessLines[idx - 1] || '').trim();
  const isSameDomainWwwCanon =
    (/^RewriteCond\s+%\{HTTP_HOST\}\s+\^www\\\.trpsikiyatri\\\.com/i.test(prevCond) &&
      /https:\/\/trpsikiyatri\.com%\{REQUEST_URI\}/i.test(t)) ||
    (/^RewriteCond\s+%\{HTTP_HOST\}\s+\^www\\\.psikiyatri\\\.io/i.test(prevCond) &&
      /https:\/\/psikiyatri\.io%\{REQUEST_URI\}/i.test(t));
  const isAllowedCompanionAliasRedirect =
    /^RewriteCond\s+%\{HTTP_HOST\}\s+\^\(www\\\.\)\?trpsikiyatri\\\.\(org\|online\)/i.test(prevCond) &&
    /https:\/\/trpsikiyatri\.com%\{REQUEST_URI\}/i.test(t);
  return !isSameDomainWwwCanon && !isAllowedCompanionAliasRedirect;
});

const markdownNoIndexOk =
  htaccessContent.includes('Header set X-Robots-Tag "noindex, follow"') &&
  serverTsContent.includes("res.setHeader('X-Robots-Tag', 'noindex, follow')");

record(
  'CHK-15',
  'Dual-Domain Integrity, Robots.txt Preservation & Markdown Indexing Controls',
  robotsPreservedOk && !hasActiveCrossDomainRedirect && markdownNoIndexOk,
  `robotsPreserved=${robotsPreservedOk}, crossDomainRedirect=${hasActiveCrossDomainRedirect}, markdownNoIndex=${markdownNoIndexOk}`
);

// 12. Count Sync, Keyword Registry Route Parity & English Localization Hygiene
const indexHtmlContent = fs.existsSync(path.resolve(ROOT, 'index.html'))
  ? fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8')
  : '';
const hasStaleCounts =
  /\b76\s+psikiyatrik/i.test(indexHtmlContent) ||
  /\b99\s+psikotrop/i.test(indexHtmlContent);

let registryMissingRoutes = -1;
if (fs.existsSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'))) {
  try {
    const reg = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8'));
    const regUrls = new Set<string>();
    for (const item of [...(reg.coreStrategicClusters || []), ...(reg.entityKeywords || [])]) {
      if (item.canonicalUrl) regUrls.add(item.canonicalUrl);
      if (item.url) regUrls.add(item.url);
    }
    registryMissingRoutes = routes.filter(r => !regUrls.has(r.canonicalUrl)).length;
  } catch {
    registryMissingRoutes = -1;
  }
}

const trCharRe = /[çğıöşüÇĞİÖŞÜ]/;
const stripAllowedProperNouns = (s: string) => s.replace(/Fagerström/g, 'Fagerstrom');
const enMetaLeaks = routes.filter(
  r =>
    r.lang === 'en' &&
    r.cluster !== 'brand_home' &&
    r.cluster !== 'brand_authority' &&
    (trCharRe.test(stripAllowedProperNouns(r.h1 || '')) ||
      trCharRe.test(stripAllowedProperNouns(r.title || '')) ||
      trCharRe.test(stripAllowedProperNouns(r.description || '')))
);

record(
  'CHK-16',
  'Dynamic Count Sync, Registry-Route Parity & Zero Turkish Leakage on EN Routes',
  !hasStaleCounts && registryMissingRoutes === 0 && enMetaLeaks.length === 0,
  `staleIndexCounts=${hasStaleCounts}, registryMissingRoutes=${registryMissingRoutes}, enTurkishLeaks=${enMetaLeaks.length}`
);

// 13. Engine 4.0 Google Safe SEO Protection Shield & Cannibalization Guard
let engine4RegistryOk = false;
let cannibalizationClean = false;
let engine4SummaryDetail = 'missing SEO_KEYWORD_REGISTRY.json';
const registryFilePath = path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json');
if (fs.existsSync(registryFilePath)) {
  try {
    const reg = JSON.parse(fs.readFileSync(registryFilePath, 'utf-8'));
    engine4RegistryOk = reg?.engineVersion === '4.0-global-intelligence';
    const audit = reg?.cannibalizationAudit;
    cannibalizationClean =
      audit?.status === 'PASS' &&
      audit?.primaryKeywordCollisionCount === 0 &&
      Array.isArray(audit?.invalidClusterPaths) &&
      audit.invalidClusterPaths.length === 0 &&
      Array.isArray(audit?.invalidConversationalPaths) &&
      audit.invalidConversationalPaths.length === 0;
    engine4SummaryDetail = `engine=${reg?.engineVersion}, audit=${audit?.status}, collisions=${audit?.primaryKeywordCollisionCount}, invalidClusters=${audit?.invalidClusterPaths?.length ?? -1}, invalidConv=${audit?.invalidConversationalPaths?.length ?? -1}, intents=${reg?.summary?.distinctSearchIntents ?? 0}`;
  } catch {
    engine4RegistryOk = false;
  }
}

const kwMetaMatch = indexHtmlContent.match(/<meta[^>]+name=["']keywords["'][^>]+content=["']([^"']*)["']/i);
const noHiddenKeywordDumps =
  (!kwMetaMatch || kwMetaMatch[1].length < 400) &&
  !indexHtmlContent.includes('CLINICAL_DISORDER') &&
  !indexHtmlContent.includes('"AggregateRating"');

record(
  'CHK-17',
  'Google Safe SEO Protection Shield & Cannibalization Guard',
  engine4RegistryOk &&
    cannibalizationClean &&
    noHiddenKeywordDumps &&
    routes.length >= 2134 &&
    noIndexRoutes.length === 0,
  `${engine4SummaryDetail}; noHiddenKeywordDumps=${noHiddenKeywordDumps}; indexable=${routes.length}; noIndex=${noIndexRoutes.length}`
);

// 14. Expansion Modules Search Index Honesty & Semantic Link Integrity
let expansionSearchOk = false;
let enSearchClean = true;
let expansionDetails = 'missing search-index files';
const trSearchPath = path.resolve(PUBLIC_DIR, 'search-index-tr.json');
const enSearchPath = path.resolve(PUBLIC_DIR, 'search-index-en.json');
if (fs.existsSync(trSearchPath) && fs.existsSync(enSearchPath)) {
  try {
    const trSearch = JSON.parse(fs.readFileSync(trSearchPath, 'utf-8')) as Array<{
      id?: string;
      title?: string;
      catLabel?: string;
      sub?: string;
      badge?: string;
      approved?: boolean;
      reviewStatus?: string;
    }>;
    const enSearch = JSON.parse(fs.readFileSync(enSearchPath, 'utf-8')) as Array<{
      id?: string;
      title?: string;
      catLabel?: string;
      sub?: string;
      badge?: string;
      approved?: boolean;
      reviewStatus?: string;
    }>;
    const trExp = trSearch.filter(
      e => e.id?.startsWith('medcalc-') || e.id?.startsWith('labatlas-') || e.id?.startsWith('medpsych-')
    );
    const enExp = enSearch.filter(
      e => e.id?.startsWith('medcalc-') || e.id?.startsWith('labatlas-') || e.id?.startsWith('medpsych-')
    );
    const allPendingHonest = [...trExp, ...enExp].every(
      e => e.approved === false && e.reviewStatus === 'pending_physician_review'
    );
    for (const item of enSearch) {
      const hay = stripAllowedProperNouns(`${item.title || ''} ${item.catLabel || ''} ${item.sub || ''} ${item.badge || ''}`);
      if (trCharRe.test(hay)) {
        enSearchClean = false;
        break;
      }
    }
    const expRouteLinksOk = routes
      .filter(
        r =>
          (r.path.startsWith('/klinik/hesaplayicilar/') ||
            r.path.startsWith('/en/clinical/medcalc/') ||
            r.path.startsWith('/klinik/laboratuvar/') ||
            r.path.startsWith('/en/clinical/laboratory/') ||
            r.path.startsWith('/klinik/sistemik-tip/') ||
            r.path.startsWith('/en/clinical/systemic-medicine/'))
      )
      .every(r => Array.isArray(r.relatedLinks) && r.relatedLinks.length >= 2);
    expansionSearchOk = trExp.length === 110 && enExp.length === 110 && allPendingHonest && expRouteLinksOk;
    expansionDetails = `trExpansion=${trExp.length}/110, enExpansion=${enExp.length}/110, honestPendingStatus=${allPendingHonest}, enSearchClean=${enSearchClean}, expRouteLinksOk=${expRouteLinksOk}`;
  } catch {
    expansionSearchOk = false;
  }
}

record(
  'CHK-18',
  'Clinical Expansion Search Integrity, Review Status Honesty & Cross-Links',
  expansionSearchOk && enSearchClean,
  expansionDetails
);

// 15. Engine 5.0 Meta-Description Quality & Semantic Keyword Hygiene Gates
const metaDescFails = routes.filter(r => !auditMetaDescriptionQuality(r.description, r.lang).valid);
record(
  'CHK-19',
  'Meta Description Quality Audit (Length, Terminal Punctuation, Balanced Parens, Zero Truncation)',
  metaDescFails.length === 0,
  metaDescFails.length === 0
    ? `All ${routes.length} indexable routes passed meta description quality gates (0 failures).`
    : `${metaDescFails.length} failures (first: ${metaDescFails[0].path} -> ${auditMetaDescriptionQuality(metaDescFails[0].description, metaDescFails[0].lang).issues.join(', ')})`
);

let engine5SemanticOk = false;
let engine5Details = 'missing SEO_KEYWORD_REGISTRY.json';
let zeroLossOk = true;
let zeroLossDetails = 'archive not present';
if (fs.existsSync(registryFilePath)) {
  try {
    const reg = JSON.parse(fs.readFileSync(registryFilePath, 'utf-8'));
    const sq = reg?.semanticQualityAudit;
    const ic = reg?.intentCollisionAudit;
    const pendingCount = reg?.summary?.editorialPendingReviewCount;
    const entityCount = Array.isArray(reg?.entityKeywords) ? reg.entityKeywords.length : 0;
    engine5SemanticOk =
      sq?.status === 'PASS' &&
      sq?.crossLanguageLeakCount === 0 &&
      sq?.collapsedSpacingDefectCount === 0 &&
      sq?.oversizedKeywordCount === 0 &&
      (sq?.conjunctionFragmentCount ?? 0) === 0 &&
      (sq?.copulaAgreementDefectCount ?? 0) === 0 &&
      ic?.status === 'PASS' &&
      ic?.primaryKeywordCollisionCount === 0 &&
      ic?.bareDisorderSynonymOnSymptomCount === 0 &&
      pendingCount === 298 &&
      entityCount >= 3622;
    engine5Details = `semanticQuality=${sq?.status} (leaks=${sq?.crossLanguageLeakCount}, spacing=${sq?.collapsedSpacingDefectCount}, oversized=${sq?.oversizedKeywordCount}, conj=${sq?.conjunctionFragmentCount ?? 0}, copula=${sq?.copulaAgreementDefectCount ?? 0}), intentCollision=${ic?.status} (collisions=${ic?.primaryKeywordCollisionCount}, bareSym=${ic?.bareDisorderSynonymOnSymptomCount}), entities=${entityCount}, pendingReview=${pendingCount}`;
  } catch {
    engine5SemanticOk = false;
  }
}

record(
  'CHK-20',
  'Engine 6.0 Semantic Keyword Hygiene, Grammar Integrity & Intent Collision Guard',
  engine5SemanticOk,
  engine5Details
);

const archiveInvPath = path.resolve(ROOT, 'editorial-archive/SEO_HISTORICAL_INVENTORY.json');
if (fs.existsSync(archiveInvPath) && fs.existsSync(registryFilePath)) {
  try {
    const inv = JSON.parse(fs.readFileSync(archiveInvPath, 'utf-8')) as {
      records?: Array<{
        classification: string;
        currentStatus: string;
        normalizedEquivalent?: string;
        language: string;
      }>;
    };
    const missingValid = (inv.records || []).filter(
      (r) =>
        r.currentStatus === 'missing_in_current' &&
        r.classification !== 'malformed_expression' &&
        r.classification !== 'unsupported_or_misleading_expression'
    );
    zeroLossOk = missingValid.length === 0;
    zeroLossDetails = `archiveRecords=${(inv.records || []).length}, unrecoveredValidTerms=${missingValid.length}`;
  } catch {
    zeroLossOk = false;
    zeroLossDetails = 'failed parsing SEO_HISTORICAL_INVENTORY.json';
  }
}

record(
  'CHK-21',
  'Engine 6.0 Zero-Loss Historical Keyword Preservation Gate',
  zeroLossOk,
  zeroLossDetails
);

// Write SEO_VALIDATION_REPORT.md
const passedCount = results.filter(r => r.status === 'PASS').length;
const failedCount = results.filter(r => r.status === 'FAIL').length;
const warnCount = results.filter(r => r.status === 'WARN').length;

const reportMd = `# TRPsikiyatri — Automated SEO Validation Report

- **Generated:** ${new Date().toISOString()}
- **Primary Canonical Domain:** \`${payload.primaryDomain}\`
- **Summary:** **${passedCount} PASS** · **${warnCount} WARN** · **${failedCount} FAIL** (${results.length} total checks)

## Verified Indexable & Excluded Route Counts
| Metric | Count |
| --- | ---: |
| Total Indexable URLs (\`sitemap.xml\`) | ${allLocs.length} |
| Turkish Indexable URLs (\`sitemap-tr.xml\`) | ${trLocs.length} |
| English Indexable URLs (\`sitemap-en.xml\`) | ${enLocs.length} |
| Excluded \`noindex, follow\` Routes | ${noIndexRoutes.length} |
| Clinical Disorders (DSM-5-TR / ICD-11) | ${DISORDERS_DATA.length} |
| Psychotropic Medication Monographs | ${MEDICATIONS_DATA.length} |
| Psychiatry A–Z Entries (incl. 4 Pillar Pages) | ${COMMON_SYMPTOMS_DATA.length} |
| Interactive Validated Scales (Indexable) | ${activeScalesCount} |
| Reference-Only Scales (\`scoringEnabled: false\`) | ${disabledScalesCount} |

## Validation Suite Results
| Check ID | Verification Check | Status | Measured Result |
| --- | --- | :---: | --- |
${results.map(r => `| ${r.id} | ${r.name} | **${r.status}** | ${r.details.replace(/\|/g, '\\|')} |`).join('\n')}

## Re-Running This Verification Suite
\`\`\`bash
npm run build:cpanel
# or standalone after build:
npm run seo:validate
\`\`\`
`;

fs.writeFileSync(path.resolve(ROOT, 'SEO_VALIDATION_REPORT.md'), reportMd, 'utf-8');

for (const r of results) {
  const icon = r.status === 'PASS' ? '✓' : r.status === 'WARN' ? '!' : '✗';
  console.log(`  [${icon}] ${r.id} ${r.name}: ${r.details}`);
}
console.log(`\n[SEO Validator] Wrote SEO_VALIDATION_REPORT.md (${passedCount}/${results.length} PASS, ${failedCount} FAIL).`);

if (failedCount > 0) {
  process.exit(1);
}
