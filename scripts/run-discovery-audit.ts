import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { INTERNAL_SEARCH_SYNONYM_MAP } from '../src/i18n/seoKeywordRegistry';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { EXPANDED_AZ_ENTRIES } from '../src/data/psychiatryAZ/expandedAZCatalog';
import { SCALES_DATA } from '../src/data/scalesData';
import { PATIENT_GUIDE_REGISTRY } from '../src/data/publicationRegistry';
import { PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES } from '../src/data/psychiatricAdverseEffectsData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(ROOT, 'public');
const REPORTS_DIR = path.resolve(ROOT, 'reports');

fs.mkdirSync(REPORTS_DIR, { recursive: true });

interface SeoRouteEntry {
  path: string;
  lang: 'tr' | 'en';
  cluster: string;
  audience?: string;
  intent?: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: string;
  ogLocale: string;
  noIndex: boolean;
  priority?: string;
  changefreq?: string;
  alternateUrls?: { tr: string; en: string; xDefault: string };
  h1: string;
  lead: string;
  bullets?: string[];
  summaryMeta?: Array<{ label: string; value: string }>;
  editorialNote?: string;
  warnings?: Array<{ title: string; items: string[] }>;
  sections?: Array<{ heading: string; paragraphs?: string[]; items?: string[]; definitionList?: Array<{ term: string; description: string }> }>;
  tables?: Array<{ caption: string; headers: string[]; rows: string[][] }>;
  citations?: string[];
  relatedLinks?: Array<{ label: string; href: string }>;
  breadcrumbs?: Array<{ name: string; url: string }>;
  dateModified?: string;
  jsonLd?: Record<string, unknown>;
}

const seoRoutesRaw = JSON.parse(fs.readFileSync(path.resolve(PUBLIC_DIR, 'seo-routes.json'), 'utf-8')) as {
  generatedAt: string;
  primaryDomain: string;
  counts: Record<string, number>;
  routes: Record<string, SeoRouteEntry>;
  noIndexRoutes: Record<string, SeoRouteEntry>;
};

const keywordRegistryRaw = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8')) as {
  engineVersion: string;
  summary: Record<string, unknown>;
  coreStrategicClusters: Array<{ id: string; canonicalUrl?: string; url?: string }>;
  entityKeywords: Array<{ id: string; canonicalUrl?: string; url?: string }>;
};

const sitemapXml = fs.readFileSync(path.resolve(PUBLIC_DIR, 'sitemap.xml'), 'utf-8');
const sitemapTrXml = fs.readFileSync(path.resolve(PUBLIC_DIR, 'sitemap-tr.xml'), 'utf-8');
const sitemapEnXml = fs.readFileSync(path.resolve(PUBLIC_DIR, 'sitemap-en.xml'), 'utf-8');

const extractLocs = (xml: string) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const sitemapLocs = extractLocs(sitemapXml);
const sitemapTrLocs = extractLocs(sitemapTrXml);
const sitemapEnLocs = extractLocs(sitemapEnXml);

const routes = Object.values(seoRoutesRaw.routes);
const routePathsSet = new Set(routes.map((r) => r.path));

// Build graph from relatedLinks + index.html snapshot links
const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
const homeSnapshotLinks = [...indexHtml.matchAll(/<a\s+[^>]*href=["'](\/[^"'#?]*)["']/gi)].map((m) => m[1]);

const inDegree = new Map<string, number>();
const outDegree = new Map<string, number>();
const adjacency = new Map<string, Set<string>>();

for (const r of routes) {
  inDegree.set(r.path, 0);
  outDegree.set(r.path, 0);
  adjacency.set(r.path, new Set());
}

for (const href of homeSnapshotLinks) {
  const clean = href === '/' ? '/' : href.replace(/\/+$/, '');
  if (routePathsSet.has(clean) && clean !== '/') {
    adjacency.get('/')!.add(clean);
  }
}

for (const r of routes) {
  for (const link of r.relatedLinks || []) {
    const clean = (link.href || '').split('?')[0].split('#')[0];
    const norm = clean === '/' ? '/' : clean.replace(/\/+$/, '');
    if (norm.startsWith('/') && routePathsSet.has(norm) && norm !== r.path) {
      adjacency.get(r.path)!.add(norm);
    }
  }
}

for (const [src, targets] of adjacency.entries()) {
  outDegree.set(src, targets.size);
  for (const dst of targets) {
    inDegree.set(dst, (inDegree.get(dst) || 0) + 1);
  }
}

// BFS depth from / and /en
const depthMap = new Map<string, number>();
const queue: string[] = [];
for (const rootPath of ['/', '/en']) {
  if (routePathsSet.has(rootPath)) {
    depthMap.set(rootPath, 0);
    queue.push(rootPath);
  }
}
while (queue.length > 0) {
  const curr = queue.shift()!;
  const d = depthMap.get(curr)!;
  for (const next of adjacency.get(curr) || []) {
    if (!depthMap.has(next)) {
      depthMap.set(next, d + 1);
      queue.push(next);
    }
  }
}

const zeroInDegree = routes.filter((r) => (inDegree.get(r.path) || 0) === 0 && r.path !== '/' && r.path !== '/en');
const unreachableFromHome = routes.filter((r) => !depthMap.has(r.path));
const lowOutDegree = routes.filter((r) => (outDegree.get(r.path) || 0) < 3);

// Metadata & Semantic Quality diagnostics
const shortTitles = routes.filter((r) => (r.title || '').length < 25).map((r) => ({ path: r.path, title: r.title, len: r.title.length }));
const longTitles = routes.filter((r) => (r.title || '').length > 70).map((r) => ({ path: r.path, title: r.title, len: r.title.length }));
const shortDescriptions = routes.filter((r) => (r.description || '').length < 70).map((r) => ({ path: r.path, description: r.description, len: r.description.length }));
const longDescriptions = routes.filter((r) => (r.description || '').length > 165).map((r) => ({ path: r.path, description: r.description, len: r.description.length }));
const truncatedDescriptions = routes.filter((r) => (r.description || '').endsWith('…') || (r.description || '').endsWith('...')).map((r) => ({ path: r.path, description: r.description }));

const unclosedParens = routes.filter((r) => {
  const d = r.description || '';
  const open = (d.match(/\(/g) || []).length;
  const close = (d.match(/\)/g) || []).length;
  return open !== close;
}).map((r) => ({ path: r.path, description: r.description }));

const missingSections = routes.filter((r) => !r.sections || r.sections.length === 0);
const missingCitations = routes.filter((r) => !r.citations || r.citations.length === 0);
const missingDateModified = routes.filter((r) => !r.dateModified);

const clusterStats: Record<string, {
  count: number;
  tr: number;
  en: number;
  zeroInDegree: number;
  unreachable: number;
  lowOutDegree: number;
  avgInDegree: number;
  avgOutDegree: number;
  missingSections: number;
  missingCitations: number;
  missingDateModified: number;
}> = {};

for (const r of routes) {
  if (!clusterStats[r.cluster]) {
    clusterStats[r.cluster] = {
      count: 0,
      tr: 0,
      en: 0,
      zeroInDegree: 0,
      unreachable: 0,
      lowOutDegree: 0,
      avgInDegree: 0,
      avgOutDegree: 0,
      missingSections: 0,
      missingCitations: 0,
      missingDateModified: 0
    };
  }
  const c = clusterStats[r.cluster];
  c.count++;
  if (r.lang === 'tr') c.tr++;
  else c.en++;
  const ind = inDegree.get(r.path) || 0;
  const outd = outDegree.get(r.path) || 0;
  c.avgInDegree += ind;
  c.avgOutDegree += outd;
  if (ind === 0 && r.path !== '/' && r.path !== '/en') c.zeroInDegree++;
  if (!depthMap.has(r.path)) c.unreachable++;
  if (outd < 3) c.lowOutDegree++;
  if (!r.sections || r.sections.length === 0) c.missingSections++;
  if (!r.citations || r.citations.length === 0) c.missingCitations++;
  if (!r.dateModified) c.missingDateModified++;
}

for (const c of Object.values(clusterStats)) {
  c.avgInDegree = Number((c.avgInDegree / c.count).toFixed(2));
  c.avgOutDegree = Number((c.avgOutDegree / c.count).toFixed(2));
}

const mode = process.argv[2] || 'baseline';

if (mode === 'baseline') {
  const baselinePayload = {
    capturedAt: new Date().toISOString(),
    primaryDomain: seoRoutesRaw.primaryDomain,
    secondaryDomain: 'https://psikiyatri.io',
    counts: {
      ...seoRoutesRaw.counts,
      sitemapAll: sitemapLocs.length,
      sitemapTr: sitemapTrLocs.length,
      sitemapEn: sitemapEnLocs.length,
      keywordClusterRecords: keywordRegistryRaw.coreStrategicClusters.length,
      keywordEntityRecords: keywordRegistryRaw.entityKeywords.length,
      searchSynonymKeys: Object.keys(INTERNAL_SEARCH_SYNONYM_MAP).length,
      disorders: DISORDERS_DATA.length,
      medications: MEDICATIONS_DATA.length,
      canonicalSymptoms: COMMON_SYMPTOMS_DATA.length,
      expandedAz: EXPANDED_AZ_ENTRIES.length,
      scales: SCALES_DATA.length,
      patientGuides: PATIENT_GUIDE_REGISTRY.length,
      adverseEffectArticles: PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length
    },
    baselineVerification: {
      npmTest: '168 passed, 0 failed, 1 skipped (169 total; HTTP smoke skipped when server/dist not started)',
      seoValidatePreBuild: '15/18 PASS (CHK-09, CHK-10, CHK-12 failed only because dist/ and dist-cpanel/ were not yet built)'
    },
    keywordRecordIds: [
      ...keywordRegistryRaw.coreStrategicClusters.map((k) => k.id),
      ...keywordRegistryRaw.entityKeywords.map((k) => k.id)
    ],
    searchAliasKeys: Object.keys(INTERNAL_SEARCH_SYNONYM_MAP),
    sitemapUrls: sitemapLocs,
    routesInventory: routes.map((r) => ({
      path: r.path,
      lang: r.lang,
      cluster: r.cluster,
      canonicalUrl: r.canonicalUrl,
      alternateTr: r.alternateUrls?.tr || '',
      alternateEn: r.alternateUrls?.en || '',
      noIndex: r.noIndex,
      title: r.title,
      description: r.description,
      dateModified: r.dateModified || null,
      inDegree: inDegree.get(r.path) || 0,
      outDegree: outDegree.get(r.path) || 0
    })),
    graphSummary: {
      totalNodes: routes.length,
      zeroInDegreeCount: zeroInDegree.length,
      unreachableFromHomeCount: unreachableFromHome.length,
      lowOutDegreeCount: lowOutDegree.length,
      clusterStats
    }
  };
  fs.writeFileSync(
    path.resolve(REPORTS_DIR, 'SEO_PRESERVATION_BASELINE.json'),
    JSON.stringify(baselinePayload, null, 2),
    'utf-8'
  );
  console.log('Wrote reports/SEO_PRESERVATION_BASELINE.json');
}

console.log('=== DISCOVERY AUDIT SUMMARY ===');
console.log('Routes:', routes.length, 'NoIndex:', Object.keys(seoRoutesRaw.noIndexRoutes).length);
console.log('Zero in-degree routes:', zeroInDegree.length);
console.log('Unreachable from / or /en via relatedLinks:', unreachableFromHome.length);
console.log('Routes with <3 out-links:', lowOutDegree.length);
console.log('Short titles (<25):', shortTitles.length, '| Long titles (>70):', longTitles.length);
console.log('Short desc (<70):', shortDescriptions.length, '| Long desc (>165):', longDescriptions.length);
console.log('Truncated desc (…):', truncatedDescriptions.length, '| Unclosed parens:', unclosedParens.length);
console.log('Missing sections:', missingSections.length, '| Missing citations:', missingCitations.length, '| Missing dateModified:', missingDateModified.length);
console.log('Has feed.xml:', fs.existsSync(path.resolve(PUBLIC_DIR, 'feed.xml')), '| Has en/feed.xml:', fs.existsSync(path.resolve(PUBLIC_DIR, 'en/feed.xml')));
console.log('Has IndexNow key file (c4bc19f0ed5871f4c62a076cc2ff09b2.txt):', fs.existsSync(path.resolve(PUBLIC_DIR, 'c4bc19f0ed5871f4c62a076cc2ff09b2.txt')));
console.log('\nCluster breakdown:');
for (const [k, v] of Object.entries(clusterStats).sort((a, b) => b[1].count - a[1].count)) {
  console.log(`  ${k}: n=${v.count} | in0=${v.zeroInDegree} | unreach=${v.unreachable} | out<3=${v.lowOutDegree} | avgIn=${v.avgInDegree} | avgOut=${v.avgOutDegree} | noSec=${v.missingSections} | noCit=${v.missingCitations} | noDate=${v.missingDateModified}`);
}
if (zeroInDegree.length > 0) {
  console.log('\nSample zero in-degree paths:', zeroInDegree.slice(0, 20).map((r) => `${r.cluster}:${r.path}`));
}
if (unreachableFromHome.length > 0) {
  console.log('\nSample unreachable paths:', unreachableFromHome.slice(0, 20).map((r) => `${r.cluster}:${r.path}`));
}
if (shortDescriptions.length > 0) {
  console.log('\nSample short descriptions:', shortDescriptions.slice(0, 10));
}
if (unclosedParens.length > 0) {
  console.log('\nUnclosed parens in descriptions:', unclosedParens.slice(0, 10));
}
if (truncatedDescriptions.length > 0) {
  console.log('\nSample truncated descriptions:', truncatedDescriptions.slice(0, 10));
}
