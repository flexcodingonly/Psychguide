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
    preservedPreEngine6Dates >= 400 && preservedPreEngine6Dates < datedManifestEntries,
    `Expected >=400 preserved pre-Engine-6 editorial dates (and < total ${datedManifestEntries}), got ${preservedPreEngine6Dates}`
  );

  assert.equal(PRODUCTION_DOMAIN, 'https://trpsikiyatri.com');
  assert.equal(SECONDARY_MAIN_DOMAIN, 'https://psikiyatri.io');

  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  assert.match(htaccess, /reports/i);
  assert.match(htaccess, /editorial-archive/i);
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/reports')), false);
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/editorial-archive')), false);
});

test('Engine 6.1: all 458 A-Z entries avoid generic templates, clinical misassociations, and uniform citation stamping', async () => {
  const { COMMON_SYMPTOMS_DATA } = await import('../src/data/commonSymptomsData');
  const { EXPANDED_AZ_ENTRIES } = await import('../src/data/psychiatryAZ/expandedAZCatalog');
  const { getLocalizedSymptom, getSymptomEnSlug } = await import('../src/i18n/enSymptomsData');
  const { getEnglishSymptomSeo, getEnglishSymptomView } = await import('../src/i18n/enContentMap');
  const { getSeoMetadataForRoute } = await import('../src/utils/seoConfig');

  const { resolveRouteFromPath } = await import('../src/utils/navigation');

  assert.equal(COMMON_SYMPTOMS_DATA.length, 176);
  assert.equal(EXPANDED_AZ_ENTRIES.length, 282);

  const allAZSlugs = new Set([
    ...COMMON_SYMPTOMS_DATA.map((s) => s.slug),
    ...EXPANDED_AZ_ENTRIES.map((e) => e.slug)
  ]);

  const refSigs = new Set<string>();
  for (const sym of COMMON_SYMPTOMS_DATA) {
    const loc = getLocalizedSymptom(sym, 'en');
    const view = getEnglishSymptomView(sym);
    const seo = getEnglishSymptomSeo(sym);
    const enSlug = getSymptomEnSlug(sym);
    const meta = getSeoMetadataForRoute(resolveRouteFromPath(`/en/everyone/symptoms/${enSlug}`));

    assert.equal(loc.label, view.label, `Label mismatch on ${sym.slug}`);
    assert.equal(loc.shortAnswer, view.shortAnswer, `shortAnswer mismatch on ${sym.slug}`);
    assert.equal(loc.seoDescription, seo.description, `seoDescription mismatch on ${sym.slug}`);

    assert.doesNotMatch(
      loc.shortAnswer,
      /\bevaluated in relation to\b|\bcomprehensive clinical overview\b/i,
      `Generic shortAnswer on ${sym.slug}`
    );
    assert.doesNotMatch(
      meta.description,
      /\bevaluated in relation to\b|\bis a psychiatric symptom or clinical manifestation\b|\bdifferential features, medical rule-outs\b/i,
      `Generic meta.description on ${sym.slug}: ${meta.description}`
    );
    assert.ok(loc.references && loc.references.length > 0, `Missing references on ${sym.slug}`);
    refSigs.add(loc.references.join('|'));

    for (const rel of sym.relatedSlugs || []) {
      assert.ok(allAZSlugs.has(rel), `Broken relatedSlug ${sym.slug} -> ${rel}`);
    }

    const serialized = JSON.stringify(loc);
    if (/katatoni|akatizi/i.test(sym.slug)) {
      assert.doesNotMatch(serialized, /\bDementia\b|\bDelirium\b/i, `Misassociated neurocog profile on ${sym.slug}`);
    }
    if (/takinti|okb/i.test(sym.slug)) {
      assert.doesNotMatch(
        loc.associatedConditions.psychiatric.join(' '),
        /Generalized Anxiety Disorder|Panic Disorder/i,
        `Misassociated GAD/Panic profile on ${sym.slug}`
      );
    }
    if (/yeme-bozuklugu/i.test(sym.slug)) {
      assert.doesNotMatch(
        loc.associatedConditions.psychiatric.join(' '),
        /Insomnia Disorder|Somatic Symptom Disorder/i,
        `Misassociated Insomnia/Somatic profile on ${sym.slug}`
      );
    }
    if (/^psikiyatri-/.test(sym.slug)) {
      assert.doesNotMatch(
        serialized,
        /Body Dysmorphic Disorder/i,
        `Misassociated OCD/BDD profile on ${sym.slug}`
      );
    }
  }

  assert.ok(refSigs.size >= 100, `Expected entity-specific references (>=100 distinct sets), got ${refSigs.size}`);

  for (const exp of EXPANDED_AZ_ENTRIES) {
    assert.doesNotMatch(
      exp.shortAnswerEn || '',
      /\bevaluated in relation to\b|\bcomprehensive clinical overview\b/i,
      `Generic shortAnswerEn on expanded ${exp.slug}`
    );
    for (const rel of exp.relatedSlugs || []) {
      assert.ok(allAZSlugs.has(rel), `Broken expanded relatedSlug ${exp.slug} -> ${rel}`);
    }
  }
});

test('Engine 6.1: all 159 medications translate cleanly to English without generic boilerplate or false CYP claims', async () => {
  const { MEDICATIONS_DATA } = await import('../src/data/medicationsData');
  const { getLocalizedMedication } = await import('../src/i18n/enClinicalData');
  const { getSeoMetadataForRoute } = await import('../src/utils/seoConfig');
  const { resolveRouteFromPath } = await import('../src/utils/navigation');

  for (const med of MEDICATIONS_DATA) {
    const lm = getLocalizedMedication(med, 'en');
    const serialized = JSON.stringify({
      ind: lm.indications,
      hl: lm.halfLife,
      met: lm.metabolismEnzymes,
      mon: lm.monitoringLabs
    });
    assert.doesNotMatch(
      serialized,
      /[çğıöşüÇĞİÖŞÜ]/,
      `Untranslated Turkish characters in EN medication ${med.id}`
    );
    assert.doesNotMatch(
      serialized,
      /Evidence-based clinical indications|verify interaction matrix|See official pharmacokinetic|See clinical pharmacokinetic & interaction table/i,
      `Generic medication fallback on ${med.id}: ${serialized}`
    );

    const meta = getSeoMetadataForRoute(resolveRouteFromPath(`/en/clinical/medications/${med.id}`));
    assert.doesNotMatch(
      meta.description,
      /monograph covering indications, dosing, CYP450 metabolism/i,
      `Generic medication SEO boilerplate on ${med.id}: ${meta.description}`
    );
  }
});

test('Engine 6.1 / Repair 7.1: independent verification of all active/restored historical keywords and all 527 substantiated exception dispositions', async () => {
  const { normalizeSearchText } = await import('../src/utils/searchNormalization');
  const dispositionsDoc = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'reports/SEO_527_EXCEPTION_DISPOSITIONS.json'), 'utf-8')
  ) as {
    totalExceptionsEvaluated: number;
    records: Array<{
      entityId: string;
      expression: string;
      disposition: string;
      matchedOtherEntityIds: string[];
      rationale: string;
    }>;
  };

  const VALID_DISPOSITIONS = new Set([
    'VALID_RESTORE',
    'VALID_MAPPED_ELSEWHERE',
    'INVALID_BOILERPLATE',
    'CROSS_LANGUAGE_LEAK',
    'STALE_ARCHIVE_STATUS',
    'REQUIRES_CLINICAL_REVIEW'
  ]);

  const byEntity = new Map<string, Set<string>>();
  for (const ent of registry.entityKeywords as Array<Record<string, unknown>>) {
    const set = new Set<string>();
    for (const field of [
      'primaryKeyword',
      'secondaryKeywords',
      'synonyms',
      'regionalVariants',
      'naturalLanguageQuestions'
    ]) {
      const val = ent[field];
      if (typeof val === 'string' && val.trim()) {
        set.add(normalizeSearchText(val));
      } else if (Array.isArray(val)) {
        for (const item of val) {
          if (typeof item === 'string' && item.trim()) set.add(normalizeSearchText(item));
        }
      }
    }
    byEntity.set(String(ent.id), set);
  }

  const dispositionByKey = new Map<string, (typeof dispositionsDoc.records)[number]>();
  for (const rec of dispositionsDoc.records) {
    assert.ok(VALID_DISPOSITIONS.has(rec.disposition), `Invalid disposition ${rec.disposition}`);
    assert.ok(rec.rationale && rec.rationale.length >= 20, `Missing rationale for ${rec.entityId}: ${rec.expression}`);
    dispositionByKey.set(`${rec.entityId}|||${normalizeSearchText(rec.expression)}`, rec);
  }

  const INTENTIONALLY_SUPERSEDED_ANTIPSYCHOTIC_CLASS_TEXT = new Set([
    normalizeSearchText('Atipik Antipsikotik (2./3. Kuşak)'),
    normalizeSearchText('Atypical Antipsychotic (2nd/3rd Gen)')
  ]);
  const INTENTIONALLY_SUPERSEDED_TREATMENT_IDS = new Set([
    'az-tr-bdt-nedir',
    'az-tr-emdr-nedir',
    'az-tr-erp-terapisi',
    'az-tr-dbt-nedir',
    'az-tr-sema-terapi',
    'az-tr-ekt-nedir',
    'az-tr-tms-nedir',
    'az-en-cognitive-behavioral-therapy',
    'az-en-eye-movement-desensitization-and-reprocessing',
    'az-en-exposure-and-response-prevention',
    'az-en-dialectical-behavior-therapy',
    'az-en-schema-therapy',
    'az-en-electroconvulsive-therapy',
    'az-en-transcranial-magnetic-stimulation'
  ]);

  let verifiedCount = 0;
  let explainedExceptions = 0;
  let intentionallySuperseded2026_12_30 = 0;
  const unexpectedMissing: string[] = [];
  for (const r of inventory.records) {
    if (r.currentStatus === 'active_in_registry' || r.currentStatus === 'restored_to_active') {
      const entitySet = byEntity.get(r.entityId);
      assert.ok(entitySet && entitySet.size > 0, `Missing entity ${r.entityId} in SEO_KEYWORD_REGISTRY for ${r.expression}`);
      const normExpr = normalizeSearchText(r.expression);
      if (entitySet.has(normExpr)) {
        verifiedCount++;
      } else {
        const disp = dispositionByKey.get(`${r.entityId}|||${normExpr}`);
        if (!disp) {
          const isAntipsychoticSplit =
            (r.entityId.startsWith('med-tr-') || r.entityId.startsWith('med-en-')) &&
            INTENTIONALLY_SUPERSEDED_ANTIPSYCHOTIC_CLASS_TEXT.has(normExpr);
          const isRepairedTreatmentReplacement = INTENTIONALLY_SUPERSEDED_TREATMENT_IDS.has(r.entityId);
          if (isAntipsychoticSplit || isRepairedTreatmentReplacement) {
            intentionallySuperseded2026_12_30++;
          } else {
            unexpectedMissing.push(`${r.entityId}: ${r.expression}`);
          }
        } else {
          if (disp.disposition === 'VALID_MAPPED_ELSEWHERE') {
            assert.ok(
              disp.matchedOtherEntityIds.length > 0 &&
                disp.matchedOtherEntityIds.some((otherId) => byEntity.get(otherId)?.has(normExpr)),
              `VALID_MAPPED_ELSEWHERE failed live registry proof for ${r.entityId}: ${r.expression}`
            );
          } else if (disp.disposition === 'CROSS_LANGUAGE_LEAK') {
            assert.ok(
              /[ğışçöüĞİŞÇÖÜ]|\b(ve|yol|Mide asidinde|aktif|hidroksilasyon)\b/i.test(r.expression),
              `CROSS_LANGUAGE_LEAK claim unsupported for ${r.entityId}: ${r.expression}`
            );
          } else if (disp.disposition === 'INVALID_BOILERPLATE') {
            assert.ok(
              /verify interaction matrix|Evidence-based clinical indications/i.test(r.expression),
              `INVALID_BOILERPLATE claim unsupported for ${r.entityId}: ${r.expression}`
            );
          }
          explainedExceptions++;
        }
      }
    }
  }
  assert.deepEqual(unexpectedMissing, [], `Unexpected unverified historical keywords: ${unexpectedMissing.slice(0, 5).join('; ')}`);
  assert.equal(intentionallySuperseded2026_12_30, 63);
  assert.equal(dispositionsDoc.totalExceptionsEvaluated, 527);
  assert.ok(explainedExceptions >= 526 && explainedExceptions <= 527);
  assert.ok(
    verifiedCount + intentionallySuperseded2026_12_30 >= 43653,
    `Expected >=43,653 verified+superseded same-entity keywords, got ${verifiedCount} + ${intentionallySuperseded2026_12_30}`
  );
});

