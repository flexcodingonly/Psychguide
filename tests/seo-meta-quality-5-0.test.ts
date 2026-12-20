import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { auditMetaDescriptionQuality } from '../src/utils/seoDescHelper';
import {
  CORE_SEO_KEYWORD_CLUSTERS,
  CONVERSATIONAL_QUERY_MAPPINGS,
  INTERNAL_SEARCH_SYNONYM_MAP
} from '../src/i18n/seoKeywordRegistry';
import {
  getContextualRelatedLinksForDisorder,
  getContextualRelatedLinksForSymptom
} from '../src/data/clinicalConnections';
import { PRODUCTION_DOMAIN } from '../src/utils/seoConfig';
import { getSecondaryMainDomains, SECONDARY_MAIN_DOMAIN } from '../src/utils/domainConfig';

const ROOT = process.cwd();

interface SerializedSeoRoute {
  path: string;
  lang: 'tr' | 'en';
  description: string;
  canonicalUrl: string;
  relatedLinks?: Array<{ label: string; href: string }>;
}

interface SeoRoutesFile {
  routes: Record<string, SerializedSeoRoute>;
  noIndexRoutes: Record<string, SerializedSeoRoute>;
}

interface EntityKeywordRecord {
  id: string;
  language: 'tr' | 'en';
  primaryKeyword: string;
  secondaryKeywords: string[];
  synonyms: string[];
  crossLanguageEquivalents?: string[];
}

interface SeoRegistryFile {
  engineVersion: string;
  summary: {
    entityRecordCount: number;
    coreClusterCount: number;
    conversationalQueryCount: number;
    editorialPendingReviewCount: number;
    [key: string]: unknown;
  };
  intentCollisionAudit: {
    status: string;
    primaryKeywordCollisionCount: number;
    bareDisorderSynonymOnSymptomCount: number;
  };
  semanticQualityAudit: {
    status: string;
    collapsedSpacingDefectCount: number;
    crossLanguageLeakCount: number;
    oversizedKeywordCount: number;
    conjunctionFragmentCount?: number;
    copulaAgreementDefectCount?: number;
  };
  entityKeywords: EntityKeywordRecord[];
}

const seoRoutes = JSON.parse(
  fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')
) as SeoRoutesFile;
const registry = JSON.parse(
  fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8')
) as SeoRegistryFile;

test('Engine 5.0: all 2,722+ indexable routes pass meta description quality audit with zero malformed outputs', () => {
  const routes = Object.values(seoRoutes.routes);
  assert.ok(routes.length >= 2722, `Expected >= 2722 indexable routes, got ${routes.length}`);

  const failures: Array<{ path: string; issues: string[]; desc: string }> = [];
  for (const r of routes) {
    const check = auditMetaDescriptionQuality(r.description, r.lang);
    if (!check.valid) {
      failures.push({ path: r.path, issues: check.issues, desc: r.description });
    }
  }
  assert.equal(
    failures.length,
    0,
    `Meta description failures found: ${JSON.stringify(failures.slice(0, 5))}`
  );

  // Spot-check repaired showcase routes
  for (const checkPath of [
    '/hikayemiz',
    '/klinik/olcekler/audit',
    '/klinik/tedaviler/fluoxetine',
    '/en/everyone/symptoms/what-is-mania',
    '/en/everyone/symptoms/what-is-anhedonia',
    '/en/everyone/symptoms/what-is-delirium',
    '/en/everyone/symptoms/what-is-catatonia'
  ]) {
    const route = seoRoutes.routes[checkPath];
    assert.ok(route, `Missing expected route: ${checkPath}`);
    assert.equal(auditMetaDescriptionQuality(route.description, route.lang).valid, true);
  }
  assert.doesNotMatch(seoRoutes.routes['/klinik/olcekler/audit'].description, /\(AUDIT\)\s*\(AUDIT\)/i);
  assert.doesNotMatch(seoRoutes.routes['/klinik/tedaviler/fluoxetine'].description, /Fluoxetine \(Fluoksetin\)/i);
});

test('Engine 5.0: semantic keyword registry preserves baselines and eliminates spacing, boilerplate, length, and cross-language defects', () => {
  assert.equal(registry.engineVersion, '4.0-global-intelligence');
  assert.equal(registry.summary.editorialPendingReviewCount, 298);
  assert.ok(registry.entityKeywords.length >= 3622);
  assert.ok(CORE_SEO_KEYWORD_CLUSTERS.length >= 50);
  assert.ok(CONVERSATIONAL_QUERY_MAPPINGS.length >= 44);
  assert.ok(Object.keys(INTERNAL_SEARCH_SYNONYM_MAP).length >= 105);

  assert.equal(registry.semanticQualityAudit.status, 'PASS');
  assert.equal(registry.semanticQualityAudit.collapsedSpacingDefectCount, 0);
  assert.equal(registry.semanticQualityAudit.crossLanguageLeakCount, 0);
  assert.equal(registry.semanticQualityAudit.oversizedKeywordCount, 0);
  assert.equal(registry.semanticQualityAudit.conjunctionFragmentCount ?? 0, 0);
  assert.equal(registry.semanticQualityAudit.copulaAgreementDefectCount ?? 0, 0);

  assert.equal(registry.intentCollisionAudit.status, 'PASS');
  assert.equal(registry.intentCollisionAudit.primaryKeywordCollisionCount, 0);
  assert.equal(registry.intentCollisionAudit.bareDisorderSynonymOnSymptomCount, 0);

  for (const rec of registry.entityKeywords) {
    const terms = [...rec.secondaryKeywords, ...rec.synonyms];
    for (const kw of terms) {
      assert.ok(
        kw.length <= 280,
        `Oversized keyword (${kw.length} chars) in ${rec.id}: ${kw}`
      );
      assert.doesNotMatch(kw, /SınırdaKişilik|SanrılıBozukluk/);
      assert.doesNotMatch(kw, /Severity specifiers \(mild/i);
      assert.doesNotMatch(kw, /Document relevant clinical specifiers/i);
      assert.doesNotMatch(kw, /^(?:and|or|ve|veya)\s+.+\b(?:differential diagnosis|ayırıcı tanı)$/i);
    }
  }
});

test('Addendum 5.1: thought disorder, ECT, FND, and salience network bilingual coverage & contextual links are present and valid', () => {
  const registryText = JSON.stringify(registry.entityKeywords).toLocaleLowerCase('tr-TR');
  const clusterText = JSON.stringify(CORE_SEO_KEYWORD_CLUSTERS).toLocaleLowerCase('tr-TR');
  const convText = JSON.stringify(CONVERSATIONAL_QUERY_MAPPINGS).toLocaleLowerCase('tr-TR');
  const synKeys = Object.keys(INTERNAL_SEARCH_SYNONYM_MAP).map(k => k.toLocaleLowerCase('tr-TR'));

  for (const term of [
    'thought disorder',
    'electroconvulsive therapy',
    'functional neurological disorder',
    'salience network'
  ]) {
    assert.ok(registryText.includes(term), `Registry missing ${term}`);
    assert.ok(clusterText.includes(term), `Clusters missing ${term}`);
    assert.ok(convText.includes(term), `Conversational queries missing ${term}`);
    assert.ok(synKeys.includes(term), `Synonym map missing ${term}`);
  }

  for (const trTerm of [
    'düşünce bozukluğu',
    'elektrokonvülsif terapi',
    'fonksiyonel nörolojik bozukluk',
    'belirginlik ağı'
  ]) {
    assert.ok(registryText.includes(trTerm), `Registry missing TR term ${trTerm}`);
  }

  const mddLinks = getContextualRelatedLinksForDisorder('mdd', 'tr').map(l => l.href);
  assert.ok(mddLinks.includes('/bireysel/belirtiler/kardiyak-elektrokonvulsif-tedavi-mitleri'));

  const sczLinks = getContextualRelatedLinksForDisorder('schizophrenia', 'tr').map(l => l.href);
  assert.ok(sczLinks.includes('/bireysel/belirtiler/kardiyak-paraklinik-parafazi-konfab'));

  const fndLinks = getContextualRelatedLinksForDisorder('fnd_conversion', 'en').map(l => l.href);
  assert.ok(fndLinks.includes('/en/everyone/symptoms/functional-neurological-disorder-fnd'));

  const katLinks = getContextualRelatedLinksForSymptom('katatoni-nedir', 'tr').map(l => l.href);
  assert.ok(katLinks.includes('/bireysel/belirtiler/kardiyak-elektrokonvulsif-tedavi-mitleri'));

  const salLinks = getContextualRelatedLinksForSymptom('salience-agi-belirginlik', 'tr').map(l => l.href);
  assert.ok(salLinks.includes('/bireysel/belirtiler/varsayilan-mod-agi-dmn'));

  // Verify every relatedLink across all indexable routes resolves cleanly
  for (const r of Object.values(seoRoutes.routes)) {
    for (const link of r.relatedLinks || []) {
      const cleanHref = link.href.split('?')[0].split('#')[0];
      if (cleanHref.startsWith('/')) {
        assert.ok(
          seoRoutes.routes[cleanHref] || seoRoutes.noIndexRoutes[cleanHref],
          `Broken relatedLink from ${r.path} -> ${cleanHref}`
        );
      }
    }
  }
});

test('Four-domain architecture invariants preserved (.com primary, .io active, .org/.online 301)', () => {
  assert.equal(PRODUCTION_DOMAIN, 'https://trpsikiyatri.com');
  assert.equal(SECONDARY_MAIN_DOMAIN, 'https://psikiyatri.io');
  assert.ok(getSecondaryMainDomains('/').some(d => d.replace(/\/$/, '') === 'https://psikiyatri.io'));

  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  assert.match(htaccess, /trpsikiyatri\\?\.\(org\|online\)/i);
  assert.match(htaccess, /https:\/\/trpsikiyatri\.com%\{REQUEST_URI\}.*R=301/i);
  assert.doesNotMatch(htaccess, /RewriteCond\s+%\{HTTP_HOST\}\s+.*psikiyatri\\\.io.*[\r\n]+RewriteRule.*trpsikiyatri\.com/i);
});
