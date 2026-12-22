/**
 * TRPsych SCI2 — repository-local read-only SEO preservation guard.
 * Node >=22. No dependencies. Does not modify application source.
 * Usage (from repository root):
 *   node SCI2_ZERO_LOSS_GUARD.mjs snapshot reports/SCI2_BEFORE.json
 *   node SCI2_ZERO_LOSS_GUARD.mjs verify reports/SCI2_BEFORE.json reports/SCI2_AFTER.json
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const digest = x => crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const readJson = rel => JSON.parse(fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8'));
const writeJson = (rel, data) => {
  const p = path.resolve(process.cwd(), rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
};
const lengthOf = x => typeof x === 'string' ? x.length : Array.isArray(x) ? x.length : x && typeof x === 'object' ? Object.keys(x).length : 0;
const fingerprints = (r, fields) => Object.fromEntries(fields.map(f => [f, { hash: digest(r?.[f] ?? null), size: lengthOf(r?.[f]), present: r?.[f] !== undefined && r?.[f] !== null }]));
const clinicalFields = ['h1','lead','bullets','sections','tables','citations','relatedLinks','editorialNote'];
const metaFields = ['title','description','canonicalUrl','alternateUrls','noIndex'];
function getSnapshot() {
  const seo = readJson('public/seo-routes.json');
  const kw = readJson('SEO_KEYWORD_REGISTRY.json');
  const routes = seo.routes || {};
  const kwItems = kw.entityKeywords || [];
  const paths = Object.keys(routes).sort();
  const byLang = {};
  const collisions = [];
  const routeData = {};
  for (const key of paths) {
    const r = routes[key];
    byLang[r.lang || 'unknown'] = (byLang[r.lang || 'unknown'] || 0) + 1;
    if (!r.path || r.path !== key) collisions.push(`route-key-mismatch: ${key}`);
    routeData[key] = { lang: r.lang, canonicalUrl: r.canonicalUrl, noIndex: Boolean(r.noIndex), clinical: fingerprints(r, clinicalFields), metadata: fingerprints(r, metaFields) };
  }
  const kwData = {};
  for (const e of kwItems) {
    const id = String(e.id || '');
    if (!id || Object.hasOwn(kwData, id)) collisions.push(`duplicate/missing-keyword-id: ${id}`);
    kwData[id] = digest(e);
  }
  return {
    generatedAt: new Date().toISOString(),
    primaryDomain: seo.primaryDomain,
    routesTotal: paths.length,
    routesByLanguage: byLang,
    indexableRoutePaths: paths.filter(k => !routes[k].noIndex),
    noIndexRoutePaths: paths.filter(k => routes[k].noIndex),
    routeData,
    keywordSummary: {
      entityCount: kwItems.length,
      uniqueMappedQueries: Number(kw.summary?.uniqueMappedQueries ?? 0),
      distinctSearchIntents: Number(kw.summary?.distinctSearchIntents ?? 0),
      rejectedLowQualityCandidates: Number(kw.summary?.rejectedLowQualityCandidates ?? 0)
    },
    keywordEntities: kwData,
    collisions
  };
}
const command = process.argv[2];
if (command === 'snapshot') {
  const out = process.argv[3] || 'reports/SCI2_BEFORE.json';
  const s = getSnapshot();
  writeJson(out, s);
  console.log(`SCI2 baseline saved: ${out}; routes ${s.routesTotal}; keyword entities ${s.keywordSummary.entityCount}; mapped queries ${s.keywordSummary.uniqueMappedQueries}`);
  if (s.collisions.length) { console.error(s.collisions.slice(0,12)); process.exitCode = 1; }
} else if (command === 'verify') {
  const beforePath = process.argv[3] || 'reports/SCI2_BEFORE.json';
  const afterPath = process.argv[4] || 'reports/SCI2_AFTER.json';
  const before = readJson(beforePath);
  const after = getSnapshot();
  writeJson(afterPath, after);
  const fails = [], warnings = [];
  if (before.primaryDomain !== after.primaryDomain) fails.push(`primaryDomain changed: ${before.primaryDomain} -> ${after.primaryDomain}`);
  if (after.routesTotal < before.routesTotal) fails.push(`route total decreased: ${before.routesTotal} -> ${after.routesTotal}`);
  if (after.routesByLanguage.tr < before.routesByLanguage.tr || after.routesByLanguage.en < before.routesByLanguage.en) fails.push('TR/EN route counts decreased');
  if (after.keywordSummary.entityCount < before.keywordSummary.entityCount) fails.push('keyword entity count decreased');
  if (after.keywordSummary.uniqueMappedQueries < before.keywordSummary.uniqueMappedQueries) fails.push('mapped queries decreased');
  if (after.keywordSummary.distinctSearchIntents < before.keywordSummary.distinctSearchIntents) fails.push('distinct search intents decreased');
  if (after.collisions.length) fails.push(`route/keyword collision errors: ${after.collisions.slice(0,5).join(', ')}`);
  for (const p of before.indexableRoutePaths) {
    if (!after.routeData[p]) { fails.push(`INDEXABLE ROUTE REMOVED: ${p}`); continue; }
    const prev = before.routeData[p], curr = after.routeData[p];
    if (curr.noIndex) fails.push(`NEW NOINDEX: ${p}`);
    if (prev.lang !== curr.lang) fails.push(`LANG CHANGED: ${p}`);
    if (prev.canonicalUrl !== curr.canonicalUrl) fails.push(`CANONICAL CHANGED: ${p}`);
    if (prev.metadata.alternateUrls.hash !== curr.metadata.alternateUrls.hash) fails.push(`HREFLANG/ALTERNATE CHANGED: ${p}`);
    for (const field of clinicalFields) {
      const oldF = prev.clinical[field], newF = curr.clinical[field];
      if (!oldF || !newF) continue;
      if (oldF.present && !newF.present) fails.push(`CLINICAL FIELD REMOVED: ${p} (${field})`);
      if (oldF.size > 0 && newF.size === 0) fails.push(`NONEMPTY CLINICAL FIELD EMPTIED: ${p} (${field})`);
      if (oldF.hash !== newF.hash) {
        warnings.push({path:p,field,beforeSize:oldF.size,afterSize:newF.size,shrunk:newF.size < oldF.size});
      }
    }
  }
  for (const [id,oldHash] of Object.entries(before.keywordEntities)) {
    if (!Object.hasOwn(after.keywordEntities,id)) fails.push(`KEYWORD ENTITY REMOVED: ${id}`);
    else if (after.keywordEntities[id] !== oldHash) warnings.push({keywordEntity:id,modified:true,manualEvidenceRequired:true});
  }
  const result = {status: fails.length ? 'FAIL' : warnings.length ? 'PASS_WITH_MANUAL_DIFF_REVIEW' : 'PASS',baseline:beforePath,after:afterPath,routeCountBefore:before.routesTotal,routeCountAfter:after.routesTotal,keywordCountBefore:before.keywordSummary.entityCount,keywordCountAfter:after.keywordSummary.entityCount,queriesBefore:before.keywordSummary.uniqueMappedQueries,queriesAfter:after.keywordSummary.uniqueMappedQueries,criticalFailures:fails.length,changeWarnings:warnings.length,failures:fails.slice(0,250),warnings:warnings.slice(0,400)};
  console.log(JSON.stringify(result,null,2));
  if (fails.length) process.exitCode = 1;
} else {
  console.error('Usage: node SCI2_ZERO_LOSS_GUARD.mjs snapshot <out.json> | verify <before.json> <after.json>');
  process.exitCode = 2;
}
