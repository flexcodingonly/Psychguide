import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

function hasUnbalancedParens(text: string): boolean {
  let depth = 0;
  for (const ch of text) {
    if (ch === '(') depth++;
    else if (ch === ')') {
      if (depth === 0) return true;
      depth--;
    }
  }
  return depth !== 0;
}

test('Baseline preservation: zero lost indexable routes, canonicals, hreflang alternates, or keywords', () => {
  const baselinePath = path.resolve(ROOT, 'reports/SEO_PRESERVATION_BASELINE.json');
  assert.ok(fs.existsSync(baselinePath), 'reports/SEO_PRESERVATION_BASELINE.json must exist');
  const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf-8')) as {
    counts: {
      indexableTotal: number;
      keywordClusterRecords: number;
      keywordEntityRecords: number;
      searchSynonymKeys: number;
    };
    routesInventory: Array<{
      path: string;
      canonicalUrl: string;
      alternateTr: string;
      alternateEn: string;
      noIndex: boolean;
    }>;
  };

  const seoRoutes = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')
  ) as {
    routes: Record<
      string,
      {
        path: string;
        canonicalUrl: string;
        noIndex: boolean;
        alternateUrls: { tr: string; en: string };
      }
    >;
  };

  assert.ok(baseline.routesInventory.length >= 2722);
  for (const row of baseline.routesInventory) {
    if (row.noIndex) continue;
    const current = seoRoutes.routes[row.path];
    assert.ok(current, `Baseline route ${row.path} must still exist`);
    assert.equal(current.noIndex, false, `Baseline route ${row.path} must remain indexable (noIndex=false)`);
    assert.equal(
      current.canonicalUrl,
      row.canonicalUrl,
      `Canonical changed for ${row.path}`
    );
    assert.equal(
      current.alternateUrls?.tr,
      row.alternateTr,
      `TR hreflang changed for ${row.path}`
    );
    assert.equal(
      current.alternateUrls?.en,
      row.alternateEn,
      `EN hreflang changed for ${row.path}`
    );
  }

  const registry = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8')) as {
    coreStrategicClusters?: unknown[];
    entityKeywords?: unknown[];
    internalSearchOnlySynonymMap?: { map?: Record<string, unknown> } & Record<string, unknown>;
  };
  assert.ok(
    (registry.coreStrategicClusters?.length || 0) >= baseline.counts.keywordClusterRecords,
    'Keyword cluster registry must not shrink'
  );
  assert.ok(
    (registry.entityKeywords?.length || 0) >= baseline.counts.keywordEntityRecords,
    'Keyword entity registry must not shrink'
  );
  const synMap = registry.internalSearchOnlySynonymMap?.map || registry.internalSearchOnlySynonymMap || {};
  assert.ok(
    Object.keys(synMap).length >= baseline.counts.searchSynonymKeys,
    'Internal search synonym map must not shrink'
  );
});

test('Metadata hygiene & JSON-LD schema: zero unclosed parens, zero truncation ellipsis, ImageObject dimensions, zero reviewedBy', () => {
  const seoRoutes = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')
  ) as {
    routes: Record<
      string,
      {
        path: string;
        description: string;
        relatedLinks: Array<{ label: string; href: string }>;
        citations?: string[];
        jsonLd?: { '@graph'?: Array<Record<string, unknown>> };
      }
    >;
  };

  const routes = Object.values(seoRoutes.routes);
  assert.ok(routes.length >= 2722);

  for (const r of routes) {
    assert.equal(
      hasUnbalancedParens(r.description),
      false,
      `Unbalanced parentheses in description for ${r.path}: ${r.description}`
    );
    assert.equal(
      /(?:…|\.\.\.)\s*$/.test(r.description),
      false,
      `Truncated ellipsis ending in description for ${r.path}: ${r.description}`
    );
    assert.ok(
      Array.isArray(r.relatedLinks) && r.relatedLinks.length >= 3,
      `Route ${r.path} has fewer than 3 out-links (${r.relatedLinks?.length ?? 0})`
    );
    for (const link of r.relatedLinks) {
      const targetPath = link.href.split('?')[0].split('#')[0];
      assert.ok(seoRoutes.routes[targetPath], `Broken internal link ${link.href} on ${r.path}`);
    }

    const graph = r.jsonLd?.['@graph'] || [];
    const serialized = JSON.stringify(graph);
    assert.equal(serialized.includes('"reviewedBy"'), false, `Fabricated reviewedBy detected on ${r.path}`);

    const webpage = graph.find((n) => String(n['@id'] || '').endsWith('#webpage'));
    if (webpage) {
      const primaryImg = webpage.primaryImageOfPage as { width?: number; height?: number } | undefined;
      assert.equal(primaryImg?.width, 1200, `Missing primaryImageOfPage width on ${r.path}`);
      assert.equal(primaryImg?.height, 800, `Missing primaryImageOfPage height on ${r.path}`);
      if (webpage['@type'] === 'Article') {
        const artImg = webpage.image as { width?: number; height?: number } | undefined;
        assert.equal(artImg?.width, 1200, `Missing Article.image width on ${r.path}`);
        assert.equal(artImg?.height, 800, `Missing Article.image height on ${r.path}`);
      }
    }
  }
});

test('Runtime clinical views render contextual clinical connections with semantic href anchors', () => {
  const disordersView = fs.readFileSync(path.resolve(ROOT, 'src/components/DisordersView.tsx'), 'utf-8');
  const medicationsView = fs.readFileSync(path.resolve(ROOT, 'src/components/MedicationsView.tsx'), 'utf-8');
  assert.ok(disordersView.includes('getContextualRelatedLinksForDisorder'));
  assert.ok(disordersView.includes('href={item.href}'));
  assert.ok(medicationsView.includes('getContextualRelatedLinksForMedication'));
  assert.ok(medicationsView.includes('href={item.href}'));
});

test('Bilingual RSS feeds, IndexNow key/dry-run config, and /reports public access protection are active', () => {
  const feedTr = fs.readFileSync(path.resolve(ROOT, 'public/feed.xml'), 'utf-8');
  const feedEn = fs.readFileSync(path.resolve(ROOT, 'public/en/feed.xml'), 'utf-8');
  assert.ok(feedTr.includes('<rss version="2.0"'));
  assert.ok(feedTr.includes('https://trpsikiyatri.com/feed.xml'));
  assert.ok(feedTr.includes('<item>') && feedTr.includes('<pubDate>'));
  assert.ok(feedEn.includes('<rss version="2.0"'));
  assert.ok(feedEn.includes('https://trpsikiyatri.com/en/feed.xml'));
  assert.ok(feedEn.includes('<item>') && feedEn.includes('<pubDate>'));

  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  assert.ok(indexHtml.includes('type="application/rss+xml"') && indexHtml.includes('href="/feed.xml"'));
  assert.ok(indexHtml.includes('type="application/rss+xml"') && indexHtml.includes('href="/en/feed.xml"'));

  const keyFile = fs.readFileSync(path.resolve(ROOT, 'public/c4bc19f0ed5871f4c62a076cc2ff09b2.txt'), 'utf-8').trim();
  assert.equal(keyFile, 'c4bc19f0ed5871f4c62a076cc2ff09b2');

  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  const serverTs = fs.readFileSync(path.resolve(ROOT, 'server.ts'), 'utf-8');
  assert.match(htaccess, /RewriteRule\s+\^\([^)]*\breports\b[^)]*\)\/\s+-\s+\[F,L,NC\]/);
  assert.ok(serverTs.includes('^\\/(?:reports|editorial-archive)(?:\\/|$)') || serverTs.includes('^\\/reports(?:\\/|$)'));
});
