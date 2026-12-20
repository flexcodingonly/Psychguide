import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { auditMetaDescriptionQuality } from '../src/utils/seoDescHelper';
import { PRODUCTION_DOMAIN } from '../src/utils/seoConfig';
import { SECONDARY_MAIN_DOMAIN } from '../src/utils/domainConfig';

const ROOT = process.cwd();

interface InventoryRecord {
  entityId: string;
  expression: string;
  classification: string;
  currentStatus: string;
  language: 'tr' | 'en';
}

interface HistoricalInventory {
  preEngine5Commit: string;
  engine5HeadCommit: string;
  engine6Verified?: boolean;
  summary: {
    uniqueHistoricalEntityCount: number;
    uniqueHistoricalRawExpressionsAllCommits: number;
    uniqueHistoricalRawExpressions96b3afa: number;
    totalHistoricalTuples: number;
    byCurrentStatus: Record<string, number>;
  };
  records: InventoryRecord[];
}

interface MetaBaseline {
  commit: string;
  routeDescriptions: Record<string, string>;
  lastmodManifest?: Record<string, string | null>;
}

type LastmodManifest = Record<string, { hash: string; clinicalHash?: string; lastmod?: string | null }>;

const registry = JSON.parse(
  fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8')
);
const seoRoutes = JSON.parse(
  fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')
);
const inventory = JSON.parse(
  fs.readFileSync(path.resolve(ROOT, 'editorial-archive/SEO_HISTORICAL_INVENTORY.json'), 'utf-8')
) as HistoricalInventory;
const metaBaseline = JSON.parse(
  fs.readFileSync(path.resolve(ROOT, 'editorial-archive/SEO_HISTORICAL_META_BASELINE.json'), 'utf-8')
) as MetaBaseline;
const lastmodManifest = JSON.parse(
  fs.readFileSync(path.resolve(ROOT, 'src/data/seoLastmodManifest.json'), 'utf-8')
) as LastmodManifest;

test('Engine 6.0: zero historical valid clinical/search expressions remain missing_in_current', () => {
  assert.equal(inventory.preEngine5Commit, '96b3afa1f64df56ba2deee02e5efaf291692e711');
  assert.equal(inventory.engine5HeadCommit, 'ea7251c653f041d5c514a9125cbeb78778c47462');
  assert.equal(inventory.engine6Verified, true);
  assert.ok(inventory.summary.uniqueHistoricalEntityCount >= 3622);
  assert.equal(inventory.records.length, inventory.summary.totalHistoricalTuples);

  const missingValid = inventory.records.filter(
    (r) =>
      r.currentStatus === 'missing_in_current' &&
      r.classification !== 'malformed_expression' &&
      r.classification !== 'unsupported_or_misleading_expression'
  );
  assert.equal(
    missingValid.length,
    0,
    `Expected 0 missing_in_current valid expressions, found ${missingValid.length}`
  );
  assert.equal(inventory.summary.byCurrentStatus.missing_in_current ?? 0, 0);
  assert.ok((inventory.summary.byCurrentStatus.restored_to_active ?? 0) >= 3500);
});

test('Engine 6.0: semantic registry preserves baselines, recovers query depth, and passes all quality audits', () => {
  assert.equal(registry.engineVersion, '4.0-global-intelligence');
  assert.equal(registry.seoEngine5Revision, '6.0-zero-loss-recovery');
  assert.equal(registry.summary.editorialPendingReviewCount, 298);
  assert.ok(registry.entityKeywords.length >= 3622);
  assert.ok(registry.summary.uniqueMappedQueries >= 47000);
  assert.ok(registry.summary.coreStrategicClusters >= 60);
  assert.ok(registry.summary.conversationalQueryGroups >= 52);
  assert.ok(registry.summary.internalSearchSynonymKeys >= 121);

  assert.equal(registry.semanticQualityAudit.status, 'PASS');
  assert.equal(registry.semanticQualityAudit.collapsedSpacingDefectCount, 0);
  assert.equal(registry.semanticQualityAudit.crossLanguageLeakCount, 0);
  assert.equal(registry.semanticQualityAudit.oversizedKeywordCount, 0);
  assert.equal(registry.semanticQualityAudit.conjunctionFragmentCount, 0);
  assert.equal(registry.semanticQualityAudit.copulaAgreementDefectCount, 0);

  assert.equal(registry.cannibalizationAudit.status, 'PASS');
  assert.equal(registry.cannibalizationAudit.primaryKeywordCollisionCount, 0);
  assert.equal(registry.cannibalizationAudit.invalidClusterPaths.length, 0);
  assert.equal(registry.cannibalizationAudit.invalidConversationalPaths.length, 0);

  assert.equal(registry.intentCollisionAudit.status, 'PASS');
  assert.equal(registry.intentCollisionAudit.primaryKeywordCollisionCount, 0);
  assert.equal(registry.intentCollisionAudit.bareDisorderSynonymOnSymptomCount, 0);

  // Guard against mid-word .slice() truncations or chemical notation breaking
  const mythsEntity = registry.entityKeywords.find((e: { id: string }) => e.id === 'patient-facts-myths-en');
  assert.ok(mythsEntity);
  for (const kw of mythsEntity.secondaryKeywords as string[]) {
    assert.ok(!/change who$|willpower or tak$|beat p$/i.test(kw), `Truncated myth keyword remained: ${kw}`);
  }
  const vitD = registry.entityKeywords.find((e: { id: string }) => e.id === 'labatlas-tr-vitamin-d');
  assert.ok(vitD);
  assert.ok((vitD.secondaryKeywords as string[]).includes('25(OH)D'), '25(OH)D notation must stay intact');
});

test('Engine 6.0: meta descriptions restore specificity with zero generic boilerplate templates', () => {
  const routes = Object.values(seoRoutes.routes) as Array<{
    path: string;
    lang: 'tr' | 'en';
    description: string;
  }>;
  assert.ok(routes.length >= 2722);

  for (const r of routes) {
    const audit = auditMetaDescriptionQuality(r.description, r.lang);
    assert.equal(
      audit.valid,
      true,
      `Meta audit failed for ${r.path}: ${audit.issues.join(', ')} | "${r.description}"`
    );
    assert.doesNotMatch(
      r.description,
      /\bis a psychiatric symptom or clinical manifestation\b/i,
      `Generic EN boilerplate leaked back onto ${r.path}`
    );
  }

  // Verify the 7 previously-unlocalized curated EN A-Z symptoms now carry specific clinical copy
  for (const enSlug of [
    'secondary',
    'autoimmune-encephalitis',
    'behavioral-and-psychological-symptoms-of-dementia',
    'serotonin-norepinephrine-reuptake-inhibitor',
    'treatment-resistant-depression',
    'tolerance-physical-dependence-vs-addiction',
    'antidepressant-discontinuation-syndrome'
  ]) {
    const routePath = `/en/everyone/symptoms/${enSlug}`;
    const r = seoRoutes.routes[routePath];
    assert.ok(r, `Missing curated EN A-Z route: ${routePath}`);
    assert.ok(r.description.length >= 80 && r.description.length <= 245);
    assert.doesNotMatch(r.description, /\bis a psychiatric symptom or clinical manifestation\b/i);
  }
});

test('Engine 6.0: historical lastmod preservation and non-public report/archive protection', () => {
  const baselinePaths = Object.keys(metaBaseline.routeDescriptions);
  assert.ok(baselinePaths.length >= 2600);

  let datedManifestEntries = 0;
  let preservedPreEngine6Dates = 0;
  for (const entry of Object.values(lastmodManifest)) {
    if (entry.lastmod) {
      datedManifestEntries += 1;
      if (entry.lastmod < '2026-12-20') {
        preservedPreEngine6Dates += 1;
      }
    }
  }
  assert.ok(datedManifestEntries >= 2700, `Expected >=2700 dated lastmod entries, got ${datedManifestEntries}`);
  assert.ok(
    preservedPreEngine6Dates >= 500 && preservedPreEngine6Dates < datedManifestEntries,
    `Expected >=500 preserved pre-Engine-6 editorial dates (and < total ${datedManifestEntries}), got ${preservedPreEngine6Dates}`
  );

  assert.equal(PRODUCTION_DOMAIN, 'https://trpsikiyatri.com');
  assert.equal(SECONDARY_MAIN_DOMAIN, 'https://psikiyatri.io');

  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  assert.match(htaccess, /reports/i);
  assert.match(htaccess, /editorial-archive/i);
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/reports')), false);
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/editorial-archive')), false);
});
