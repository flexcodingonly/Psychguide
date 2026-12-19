import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getSeoMetadataForRoute, resolveRouteFromPath } from '../src/utils/seoConfig';

const ROOT = process.cwd();

interface SerializedSeoRoute {
  path: string;
  h1?: string;
  lead?: string;
  bullets?: string[];
  editorialNote?: string;
  summaryMeta?: string[];
  warnings?: string[];
  sections?: Array<{
    title?: string;
    heading?: string;
    paragraphs?: string[];
    items?: string[];
    definitionList?: Array<{ term: string; description: string }>;
  }>;
  tables?: Array<{ caption?: string; headers?: string[]; rows?: string[][] }>;
  citations?: string[];
  relatedLinks?: Array<{ href: string; label?: string }>;
}

function measureRenderedTextLength(route: SerializedSeoRoute): number {
  const parts: string[] = [];
  if (route.h1) parts.push(route.h1);
  if (route.lead) parts.push(route.lead);
  if (route.bullets) parts.push(...route.bullets);
  if (route.editorialNote) parts.push(route.editorialNote);
  if (route.summaryMeta) parts.push(...route.summaryMeta);
  if (route.warnings) parts.push(...route.warnings);
  if (route.citations) parts.push(...route.citations);
  for (const s of route.sections || []) {
    if (s.title) parts.push(s.title);
    if (s.heading) parts.push(s.heading);
    if (s.paragraphs) parts.push(...s.paragraphs);
    if (s.items) parts.push(...s.items);
    for (const dl of s.definitionList || []) {
      parts.push(dl.term, dl.description);
    }
  }
  for (const t of route.tables || []) {
    if (t.caption) parts.push(t.caption);
    if (t.headers) parts.push(...t.headers);
    for (const row of t.rows || []) {
      parts.push(...row);
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim().length;
}

test('Dual-domain .htaccess, _redirects, and server.ts preserve independent domains and legacy 301 redirects', () => {
  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  const redirects = fs.readFileSync(path.resolve(ROOT, 'public/_redirects'), 'utf-8');
  const serverTs = fs.readFileSync(path.resolve(ROOT, 'server.ts'), 'utf-8');

  // Same-domain www normalization for both domains without merging psikiyatri.io -> trpsikiyatri.com
  assert.match(htaccess, /RewriteCond %\{HTTP_HOST\} \^www\\\.psikiyatri\\\.io/);
  assert.match(htaccess, /RewriteRule \^ https:\/\/psikiyatri\.io%\{REQUEST_URI\} \[R=301,L\]/);
  assert.match(serverTs, /hostOnly === 'www\.psikiyatri\.io'/);

  // Legacy URL redirects in .htaccess, _redirects, and server.ts
  for (const expectedRule of [
    'kanit-takimyildizi',
    'avolisyon-nedir',
    'social-anxiety',
    'bireysel/hastalik/sosyal-kaygi',
    'psikodinamik',
    '/en/clinical/medications'
  ]) {
    assert.ok(htaccess.includes(expectedRule), `.htaccess missing redirect pattern for ${expectedRule}`);
    assert.ok(serverTs.includes(expectedRule), `server.ts missing redirect pattern for ${expectedRule}`);
  }
  assert.match(htaccess, /en\/clinical\/treatments/);
  assert.match(serverTs, /en\\\/clinical\\\/treatments/);
  assert.ok(redirects.includes('/kanit-takimyildizi /kanit-agi 301'));
  assert.ok(redirects.includes('/bireysel/hastalik/social-anxiety /bireysel/hastalik/sosyal-kaygi 301'));
  assert.ok(redirects.includes('/* /404.html 404'));
});

test('Runtime seoConfig keeps valid EN patient routes indexable and invalid slugs 404 noindex', () => {
  const validEnPatient = resolveRouteFromPath('/en/everyone/condition/depression');
  assert.equal(Boolean(validEnPatient.isNotFound), false);
  const validMeta = getSeoMetadataForRoute(validEnPatient);
  assert.equal(validMeta.noIndex, false);

  const validEnDraftPatient = resolveRouteFromPath('/en/everyone/condition/bipolar');
  assert.equal(Boolean(validEnDraftPatient.isNotFound), false);
  assert.equal(getSeoMetadataForRoute(validEnDraftPatient).noIndex, false);

  const invalidEnPatient = resolveRouteFromPath('/en/everyone/condition/nonexistent-condition-slug');
  assert.equal(invalidEnPatient.isNotFound, true);
  const invalidMeta = getSeoMetadataForRoute(invalidEnPatient);
  assert.equal(invalidMeta.noIndex, true);
});

test('Generated seo-routes.json has 2694 indexable routes, zero noindex, zero thin (<350 chars) pages, and zero unreachable orphans', () => {
  const seoRoutesPath = path.resolve(ROOT, 'public/seo-routes.json');
  const payload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8')) as {
    counts: { indexableTotal: number; noIndexTotal: number };
    routes: Record<string, SerializedSeoRoute>;
  };

  assert.equal(payload.counts.indexableTotal, 2694);
  assert.equal(payload.counts.noIndexTotal, 0);

  const routes = Object.values(payload.routes);
  assert.equal(routes.length, 2694);

  const thinRoutes: string[] = [];
  for (const r of routes) {
    const textLen = measureRenderedTextLength(r);
    if (textLen < 350) {
      thinRoutes.push(`${r.path} (${textLen})`);
    }
  }
  assert.deepEqual(thinRoutes, [], `Found thin prerendered routes (<350 chars): ${thinRoutes.slice(0, 10).join(', ')}`);

  // BFS crawlability graph from '/' and '/en' across relatedLinks
  const normalizeRoute = (p: string): string => {
    const clean = p.split('#')[0].split('?')[0].replace(/\/+$/, '');
    return clean === '' ? '/' : clean;
  };
  const routeMap = new Map<string, SerializedSeoRoute>();
  for (const r of routes) {
    routeMap.set(normalizeRoute(r.path), r);
  }

  const visited = new Set<string>();
  const queue: string[] = ['/', '/en'];
  for (const seed of queue) {
    if (routeMap.has(seed)) visited.add(seed);
  }

  while (queue.length > 0) {
    const curr = queue.shift()!;
    const node = routeMap.get(curr);
    if (!node) continue;
    for (const link of node.relatedLinks || []) {
      if (!link.href || link.href.startsWith('http')) continue;
      const next = normalizeRoute(link.href);
      if (routeMap.has(next) && !visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }

  const unreachable = Array.from(routeMap.keys()).filter((p) => !visited.has(p));
  assert.deepEqual(
    unreachable,
    [],
    `Found ${unreachable.length} orphan routes unreachable via relatedLinks: ${unreachable.slice(0, 10).join(', ')}`
  );
});

test('Generated SEO_KEYWORD_REGISTRY.json passes cannibalization, destination, and gap-status checks', () => {
  const regPath = path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json');
  const reg = JSON.parse(fs.readFileSync(regPath, 'utf-8')) as {
    cannibalizationAudit: {
      status: string;
      primaryKeywordCollisionCount: number;
      invalidClusterPaths: string[];
      invalidConversationalPaths: string[];
    };
    destinationAudit: {
      counts: Record<string, number>;
      missingDestinations: unknown[];
    };
    contentGaps: Array<{ id: string; status: string }>;
  };

  assert.equal(reg.cannibalizationAudit.status, 'PASS');
  assert.equal(reg.cannibalizationAudit.primaryKeywordCollisionCount, 0);
  assert.deepEqual(reg.cannibalizationAudit.invalidClusterPaths, []);
  assert.deepEqual(reg.cannibalizationAudit.invalidConversationalPaths, []);
  assert.equal(reg.destinationAudit.counts.missing_or_invalid_destination, 0);
  assert.deepEqual(reg.destinationAudit.missingDestinations, []);

  const legacyNoIndexGaps = reg.contentGaps.filter((g) => g.status === 'excluded_noindex');
  assert.deepEqual(legacyNoIndexGaps, [], 'Legacy excluded_noindex gap status must be retired across published routes');
});
