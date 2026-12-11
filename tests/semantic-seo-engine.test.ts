import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildUniversalSemanticSeo } from '../scripts/semanticSeoEngine';
import { normalizeSearchText, generateEnRegionalVariants } from '../src/utils/searchNormalization';
import { PRODUCTION_DOMAIN } from '../src/utils/seoConfig';

const ROOT = process.cwd();

test('Universal Semantic SEO Engine covers all 15 categories bilingually with deduplication and gap auditing', () => {
  const { registryPayload, searchIndexTr, searchIndexEn, summary } = buildUniversalSemanticSeo(
    PRODUCTION_DOMAIN,
    '2026-12-10'
  );

  assert.equal(summary.categoriesCovered, 15, 'All 15 platform categories must be covered');
  assert.equal(summary.coverageByCategory.length, 15);
  for (const cat of summary.coverageByCategory) {
    assert.ok(cat.entitiesTr + cat.entitiesEn > 0, `Category ${cat.category} must have generated entities`);
    assert.ok(cat.uniqueQueries > 0, `Category ${cat.category} must map unique queries`);
  }

  assert.ok(summary.uniqueMappedQueries > 2000, `Expected broad semantic query coverage, got ${summary.uniqueMappedQueries}`);
  assert.ok(summary.duplicatesRemoved > 0, 'Deduplication engine should detect and strip duplicate modifier variants');
  assert.ok(summary.totalCandidatesGenerated > summary.uniqueMappedQueries);
  assert.ok(summary.coverageByLanguage.tr > 1000);
  assert.ok(summary.coverageByLanguage.enUsAndCanonical > 1000);
  assert.ok(summary.coverageByLanguage.enGbVariants > 20);

  // Content gap detection checks
  assert.ok(registryPayload.contentGaps.some(g => g.gapType === 'draft_condition_guide'));
  assert.ok(registryPayload.contentGaps.some(g => g.gapType === 'disabled_licensed_scale'));
  assert.ok(registryPayload.contentGaps.some(g => g.gapType === 'unreviewed_az_draft'));

  // Destination & publication audit checks
  assert.equal(registryPayload.destinationAudit.counts.missing_or_invalid_destination, 0, 'All semantic entity keyword URLs must resolve to valid routes');
  assert.ok(registryPayload.destinationAudit.counts.published_indexable > 0);
  assert.ok(registryPayload.destinationAudit.counts.shared_canonical > 0);
  assert.ok(registryPayload.destinationAudit.counts.internal_search_alias > 0);
  assert.ok(registryPayload.destinationAudit.counts.unreviewed_draft_noindex > 0);

  const expandedKeywordRecords = registryPayload.entityKeywords.filter(e => e.id.startsWith('az-exp-'));
  assert.equal(expandedKeywordRecords.length, 564, 'Expected 282 TR + 282 EN expanded A-Z keyword records');
  for (const expRec of expandedKeywordRecords) {
    assert.equal(expRec.canonicalUrl.includes('?term='), false, `Legacy ?term= URL leaked in ${expRec.id}`);
    assert.equal(expRec.indexingStatus, 'noindex_reference', `Expected unreviewed draft to stay noindex_reference: ${expRec.id}`);
  }

  // Search indexes should stay lightweight and populated
  assert.ok(searchIndexTr.length > 50);
  assert.ok(searchIndexEn.length > 50);
  for (const item of [...searchIndexTr, ...searchIndexEn]) {
    assert.ok(item.id && item.title && item.terms.length > 0);
  }
});

test('US <-> UK regional spelling equivalence and Turkish diacritic folding behave deterministically', () => {
  assert.equal(normalizeSearchText('Öfke Kontrolü & Şizofreni'), 'ofke kontrolu sizofreni');
  assert.equal(normalizeSearchText('Aşırı Düşünme (Ruminasyon)'), 'asiri dusunme ruminasyon');

  const cbtUk = generateEnRegionalVariants('Cognitive Behavioral Therapy counseling');
  assert.ok(cbtUk.includes('cognitive behavioural therapy counseling'));
  assert.ok(cbtUk.includes('cognitive behavioral therapy counselling'));

  const paracetamolUs = generateEnRegionalVariants('Paracetamol and pediatric anemia');
  assert.ok(paracetamolUs.includes('acetaminophen and pediatric anemia'));
  assert.ok(paracetamolUs.includes('paracetamol and paediatric anemia'));
  assert.ok(paracetamolUs.includes('paracetamol and pediatric anaemia'));
});

test('Generated public/search-index-tr.json and search-index-en.json avoid HTML keyword stuffing', () => {
  const trIndexPath = path.resolve(ROOT, 'public/search-index-tr.json');
  const enIndexPath = path.resolve(ROOT, 'public/search-index-en.json');
  if (fs.existsSync(trIndexPath) && fs.existsSync(enIndexPath)) {
    const trData = JSON.parse(fs.readFileSync(trIndexPath, 'utf-8'));
    const enData = JSON.parse(fs.readFileSync(enIndexPath, 'utf-8'));
    assert.ok(Array.isArray(trData) && trData.length > 50);
    assert.ok(Array.isArray(enData) && enData.length > 50);
  }

  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  const kwMatch = indexHtml.match(/<meta[^>]+name=["']keywords["'][^>]+content=["']([^"']*)["']/i);
  assert.ok(!kwMatch || kwMatch[1].length < 350, 'index.html meta keywords must remain compact and free of keyword dumps');
  assert.equal(indexHtml.includes('28464') || indexHtml.includes('CLINICAL_DISORDER'), false, 'index.html must not dump generated SEO registry entries');

  const auditPath = path.resolve(ROOT, 'CONTENT_INDEXABILITY_REPORT.json');
  if (fs.existsSync(auditPath)) {
    const audit = JSON.parse(fs.readFileSync(auditPath, 'utf-8'));
    assert.ok(audit.indexabilityBoundary?.repositoryBuildIndexability);
    assert.ok(audit.indexabilityBoundary?.actualGoogleSearchIndexing?.includes('NOT VERIFIED'));
    assert.equal(audit.keywordAuditSummary?.missingDestinations?.length ?? 0, 0);
    assert.equal(audit.afterCounts?.azExpandedStandaloneTotal, 282);
    assert.equal(audit.afterCounts?.azCatalogTotal, 458);
    assert.ok(Array.isArray(audit.items) && audit.items.length > 1000);
  }
});
