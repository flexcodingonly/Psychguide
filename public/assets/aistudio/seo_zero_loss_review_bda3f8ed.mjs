#!/usr/bin/env node
/**
 * TRPsych Labs Targeted SEO Repair - zero-dependency, READ-ONLY source audit.
 * Source pinned to GitHub main commit 9c33f5b... (2026-12-21).
 * Usage: node seo_zero_loss_review.mjs /path/to/Psychguide
 * This script writes reports ONLY to <repo>/.seo-targeted-review/.
 * It NEVER edits app code, production SEO inputs, keyword registry or archives.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : process.cwd());
const OUTPUT_DIR = path.join(ROOT, '.seo-targeted-review');
const SOURCE_COMMIT = '9c33f5bb8c25774ea7bbd568b8e9a79c041e958f';
const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const hash = (o) => crypto.createHash('sha256').update(typeof o === 'string' ? o : (JSON.stringify(o) ?? 'null')).digest('hex');
const reportPath = (name) => path.join(OUTPUT_DIR, name);
const writeJSON = (name, data) => fs.writeFileSync(reportPath(name), JSON.stringify(data, null, 2) + '\n');
const normal = (str) => String(str || '')
  .toLocaleLowerCase('tr-TR').replace(/ğ/g, 'g').replace(/ü/g, 'u')
  .replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9\s/-]/g, ' ').replace(/\s+/g, ' ').trim();
const escapeCSV = (v) => '"' + String(v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : v).replace(/"/g, '""') + '"';
function writeCSV(filename, records, cols) {
  fs.writeFileSync(reportPath(filename),
    [cols.map(escapeCSV).join(','), ...records.map(row => cols.map(c => escapeCSV(row[c])).join(','))].join('\n') + '\n');
}
function loadAdjacentJson(name) {
  const a = path.join(SCRIPT_DIR, name);
  const b = path.join(ROOT, name);
  const p = fs.existsSync(a) ? a : b;
  if (!fs.existsSync(p)) throw Error(`Missing attachment: ${name}; keep it next to seo_zero_loss_review.mjs`);
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}
function getCommit() {
  try { return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore','pipe','ignore'] }).trim(); }
  catch { return null; }
}
function assertHas(p) {
  if (!fs.existsSync(path.join(ROOT, p))) throw Error(`Missing repo file: ${p}. Run from the Psychguide checkout, not a blank project.`);
}

const required = [
  'SEO_KEYWORD_REGISTRY.json', 'public/seo-routes.json',
  'editorial-archive/SEO_HISTORICAL_INVENTORY.json',
  'editorial-archive/SEO_HISTORICAL_META_BASELINE.json',
  'SEO_CONTENT_MAP.json', 'src/data/seoLastmodManifest.json'
];
for (const f of required) assertHas(f);
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const inventory = readJSON('editorial-archive/SEO_HISTORICAL_INVENTORY.json');
const registry = readJSON('SEO_KEYWORD_REGISTRY.json');
const routeJson = readJSON('public/seo-routes.json');
const histMeta = readJSON('editorial-archive/SEO_HISTORICAL_META_BASELINE.json');
const contentMap = readJSON('SEO_CONTENT_MAP.json');
const manifest = readJSON('src/data/seoLastmodManifest.json');
const targets148 = loadAdjacentJson('SEO_TARGETS_148.json');
const priorities = loadAdjacentJson('PRIORITY_META_ROUTES.json');
const routeMap = routeJson.routes;
const routes = Object.values(routeMap);
const targetIds = Array.isArray(targets148.targetIds) ? targets148.targetIds : targets148.targetIds.split(',');
const targetSet = new Set(targetIds);
const topPriority = new Map(priorities.priorityRoutes.map(x => [x.path, x.reason]));

const protectedRouteFields = [
  'title', 'h1', 'lead', 'bullets', 'sections', 'tables', 'citations',
  'relatedLinks', 'noIndex', 'canonicalUrl', 'alternateUrls', 'dateModified', 'cluster'
];
function protectedData(x) { return Object.fromEntries(protectedRouteFields.map(f => [f, x[f] ?? null])); }
function createSnapshot() {
  return {
    createdAt: new Date().toISOString(),
    sourceCommit: getCommit(),
    routePaths: Object.keys(routeMap).sort(),
    routeProtectedHashes: Object.fromEntries(Object.entries(routeMap).map(([p,v]) => [p, hash(protectedData(v))])),
    routeDescriptionHashes: Object.fromEntries(Object.entries(routeMap).map(([p,v]) => [p, hash(v.description || '')])),
    keywordEntityIdList: registry.entityKeywords.map(x => x.id).sort(),
    keywordEntityRegistryHash: hash(registry.entityKeywords),
    strategicClustersHash: hash(registry.coreStrategicClusters),
    conversationGroupsHash: hash(registry.conversationalQueryMappings),
    synonymMapHash: hash(registry.internalSearchOnlySynonymMap),
    summary: {
      routes: routes.length,
      tr: routes.filter(x => x.lang === 'tr').length,
      en: routes.filter(x => x.lang === 'en').length,
      noindex: routes.filter(x => x.noIndex).length,
      entities: registry.entityKeywords.length,
      uniqueQueries: registry.summary?.uniqueMappedQueries,
      intents: registry.summary?.distinctSearchIntents
    }
  };
}
const snapshot = createSnapshot();
const snapshotFile = reportPath('00_immutable_prechange_snapshot.json');
const baselineAlreadyPresent = fs.existsSync(snapshotFile);
if (!baselineAlreadyPresent) writeJSON('00_immutable_prechange_snapshot.json', snapshot);
const baseline = JSON.parse(fs.readFileSync(snapshotFile, 'utf8'));
const oldPaths = new Set(baseline.routePaths);
const newPaths = new Set(snapshot.routePaths);
const routeAdditions = snapshot.routePaths.filter(p => !oldPaths.has(p));
const routeRemovals = baseline.routePaths.filter(p => !newPaths.has(p));
const protectedChanges = snapshot.routePaths.filter(p => oldPaths.has(p) && baseline.routeProtectedHashes[p] !== snapshot.routeProtectedHashes[p]);
const descriptionChanges = snapshot.routePaths.filter(p => oldPaths.has(p) && baseline.routeDescriptionHashes[p] !== snapshot.routeDescriptionHashes[p]);

// 1. Exactly detect 148 currently generic English medication descriptions.
const medicationRows = routes
  .filter(x => x.lang === 'en' && x.cluster === 'clinical_medication')
  .map(x => {
    const id = x.path.split('/').pop();
    const generic = /\bCYP450 interactions and monitoring\b/i.test(x.description || '');
    const vals = (x.summaryMeta || []).filter(v => /metaboli|CYP450|excretion|renal|clearance/i.test(v.label || ''));
    const metabolism = vals.map(x => x.value).join(' | ');
    const cypEvidence = [...new Set((metabolism.match(/CYP(?:1A2|2B6|2C8|2C9|2C19|2D6|3A4|3A5)/gi) || []).map(s => s.toUpperCase()))].join(', ');
    const nonCypSignals = /not hepatically metabolized|no hepatic metabolism|glucuronidation|\bUGT\b|renal excretion|renally|excreted unchanged|minimal hepatic metabolism|no CYP450 interactions/i.test(metabolism);
    const definiteNoCyp = /\blithium\b|\bpregabalin\b|\bgabapentin\b|\bamisulpride\b|\bsulpiride\b/i.test(id) || /no hepatic metabolism|not hepatically metabolized|no CYP450 interactions/i.test(metabolism);
    const englishMetaLanguageLeak = /[çğıöşüÇĞİÖŞÜ]|\b(?:hepatik|metabolizma|karaciğer|böbrek|ve|ilaç|gün)\b/i.test(`${x.title} ${x.description}`);
    return {
      path: x.path, id, isInFrozen148: targetSet.has(id), genericCypTemplate: generic,
      title: x.title, currentDescription: x.description,
      currentDescriptionLength: x.description.length,
      metabolismFromRoute: metabolism,
      discoveredCypEnzymes: cypEvidence,
      noCypOrUgtSignals: nonCypSignals,
      definitelyMisleadingCypFocus: definiteNoCyp,
      englishMetaLanguageLeak,
      suggestedAction: englishMetaLanguageLeak ? 'FIX_MIXED_TURKISH_ENGLISH_META' : generic ? (definiteNoCyp ? 'FIX_CYP_MISATTRIBUTION_HIGH_PRIORITY' : 'REWRITE_SOURCE_SPECIFIC_CLINICALLY_VERIFIED') : 'PRESERVE_IF_ACCURATE'
    };
  });
const genericRows = medicationRows.filter(x => x.genericCypTemplate);
const unexpectedIds = genericRows.map(x => x.id).filter(x => !targetSet.has(x));
const frozenIdsNoLongerGeneric = targetIds.filter(id => !genericRows.some(x => x.id === id));
writeJSON('01_medication_source_grounded_targets.json', medicationRows);
writeCSV('01_medication_targeted_fix.csv', medicationRows, [
  'path','id','isInFrozen148','genericCypTemplate','suggestedAction','title',
  'currentDescription','metabolismFromRoute','discoveredCypEnzymes',
  'noCypOrUgtSignals','definitelyMisleadingCypFocus','englishMetaLanguageLeak'
]);

// 2. Real historical keyword equivalence checks, not status-label-only checks.
const keywordFields = ['primaryKeyword', 'secondaryKeywords','synonyms','regionalVariants','naturalLanguageQuestions'];
const byEntity = new Map();
const globally = new Map();
for (const ent of registry.entityKeywords) {
  const set = new Set();
  for (const f of keywordFields) {
    const v = ent[f];
    const values = typeof v === 'string' ? [v] : Array.isArray(v) ? v : [];
    for (const raw of values) {
      if (typeof raw !== 'string' || !raw.trim()) continue;
      const n = normal(raw);
      set.add(n);
      if (!globally.has(n)) globally.set(n, new Set());
      globally.get(n).add(ent.id);
    }
  }
  byEntity.set(ent.id, set);
}
const exceptionRows = [];
let sameEntity = 0;
for (const rec of inventory.records) {
  if (!['active_in_registry','restored_to_active'].includes(rec.currentStatus)) continue;
  const n = normal(rec.expression);
  if (byEntity.get(rec.entityId)?.has(n)) { sameEntity++; continue; }
  const other = [...(globally.get(n) || [])];
  const crossLang = rec.entityId.startsWith('med-en-') || rec.entityId.startsWith('az-en-');
  const phrase = rec.expression;
  const generic = /Evidence-based clinical indications under|Severity specifiers|clinical indications under|^Mood, anxiety, trauma-related|^Document relevant clinical/i.test(phrase);
  const likelyTrLeak = /[ğışçöüĞİŞÇÖÜ]/.test(phrase) && rec.language === 'en';
  const nearLongClinical = /(≥|≤|\d.*mg|\d.*mcg|CYP|UGT|renal|hepat|QTc|DSM|ICD|titration|lithium|valproat|tamoxifen|serotonin|sedation)/i.test(phrase);
  let reviewClass = 'CLINICAL_EDITORIAL_REVIEW';
  if (generic) reviewClass = 'GENERIC_OR_TEMPLATE_TERM_DO_NOT_RESTORE_BLINDLY';
  else if (likelyTrLeak) reviewClass = 'ENGLISH_ENTITY_TURKISH_LEAK_REVIEW';
  else if (other.length) reviewClass = 'MAPPED_TO_DIFFERENT_ENTITY_CHECK_INTENT';
  else if (rec.currentStatus === 'active_in_registry') reviewClass = 'STALE_ARCHIVE_ACTIVE_LABEL_OR_GENUINE_LOSS';
  else if (nearLongClinical) reviewClass = 'POTENTIALLY_IMPORTANT_CLINICAL_LONG_TAIL_MANUAL_VERIFY';
  exceptionRows.push({
    entityId: rec.entityId, language: rec.language, field: rec.field,
    expression: phrase, classification: rec.classification,
    historicalStatus: rec.currentStatus, historicalReason: rec.reason,
    presentOnAnyActiveEntity: other.length > 0,
    matchedOtherEntityIds: other.join('; '),
    exemptedByExistingEngine6_1Test: crossLang,
    suggestedReviewClass: reviewClass,
    manualDecision: 'PENDING_REVIEW'
  });
}
writeJSON('02_historical_keyword_527_exceptions.json', exceptionRows);
writeCSV('02_historical_keyword_527_exceptions.csv', exceptionRows, [
  'entityId','language','field','expression','classification','historicalStatus',
  'presentOnAnyActiveEntity','matchedOtherEntityIds',
  'exemptedByExistingEngine6_1Test','suggestedReviewClass','manualDecision','historicalReason'
]);

// 3. Compare all 2,722 historical vs current descriptions, preserving actual semantic route bodies.
const metaRows = [];
const criticalRisk = /lithium|valproat|naloxon|clozapin|pregnan|gebelik|teratogen|intihar|suicid|deliryum|delirium|demans|dementia|katatoni|catatonia|QTc|MAOI|serotonin|neuroleptic|noroleptik|hiponatrem|toxicity|toksisite|safety|guvenlik|risk|acil|antikoagulan|treatment-resistant|tardif|tardive|iletişim|monitoring/i;
for (const [p, older] of Object.entries(histMeta.routeDescriptions)) {
  const cur = routeMap[p];
  if (!cur) continue;
  const oldD = older.description || '';
  const curD = cur.description || '';
  if (oldD === curD) continue;
  const delta = oldD.length - curD.length;
  const protectedBodyText = JSON.stringify({lead:cur.lead,sections:cur.sections,bullets:cur.bullets,tables:cur.tables,editorialNote:cur.editorialNote});
  const exactOldInLead = (cur.lead || '').includes(oldD);
  const exactOldInBody = exactOldInLead || protectedBodyText.includes(JSON.stringify(oldD).slice(1, -1));
  const pinned = topPriority.get(p) || '';
  const clinical = criticalRisk.test(`${p} ${oldD}`);
  const priorityScore = (pinned ? 1000 : 0) + Math.max(0, delta) + (clinical ? 90 : 0) + (!exactOldInBody ? 70 : 0);
  metaRows.push({
    path: p, lang: cur.lang, cluster: cur.cluster,
    oldLength: oldD.length, newLength: curD.length, removedCharacters: delta,
    historicalDescription: oldD, currentDescription: curD,
    existingPageLead: cur.lead || '',
    identicalHistoricalTextPreservedInLead: exactOldInLead,
    identicalHistoricalTextPreservedElsewhereInSemanticBody: exactOldInBody,
    clinicalSensitivityHeuristic: clinical,
    selectedByClinicianPriorityList: !!pinned,
    priorityReason: pinned,
    reviewScore: priorityScore,
    suggestedDecision: delta <= 0 ? 'KEEP_OR_REVIEW_LONGER' : (pinned || delta >= 90 && clinical && !exactOldInBody) ? 'MANUAL_MEANING_REVIEW_FIRST' : 'DO_NOT_AUTOMATICALLY_EXPAND',
    appliedChange: 'NONE'
  });
}
const shorterMeta = metaRows.filter(x => x.removedCharacters > 0);
const prioritizedMeta = shorterMeta.slice().sort((a,b) => b.reviewScore - a.reviewScore).slice(0,120);
writeJSON('03_meta_historical_all_changed.json', metaRows);
writeCSV('03_meta_1044_shorter.csv', shorterMeta, [
  'path','lang','cluster','oldLength','newLength','removedCharacters',
  'historicalDescription','currentDescription','existingPageLead',
  'identicalHistoricalTextPreservedInLead','identicalHistoricalTextPreservedElsewhereInSemanticBody',
  'clinicalSensitivityHeuristic','selectedByClinicianPriorityList','priorityReason',
  'reviewScore','suggestedDecision'
]);
writeCSV('04_meta_prioritized_120.csv', prioritizedMeta, [
  'path','lang','cluster','oldLength','newLength','removedCharacters',
  'historicalDescription','currentDescription','existingPageLead',
  'identicalHistoricalTextPreservedInLead','clinicalSensitivityHeuristic',
  'selectedByClinicianPriorityList','priorityReason','reviewScore','suggestedDecision'
]);

const descStats = routes.map(x => x.description || '');
const summary = {
  sourceRepo: 'flexcodingonly/Psychguide',
  sourceCommitAuditedByAuthor: SOURCE_COMMIT,
  workingGitCommit: getCommit(),
  generatedAt: new Date().toISOString(),
  note: 'This is a read-only source audit. It does not validate live HTML or Google indexing. The 527 exception labels are NOT all valid missing keywords.',
  routeParity: {
    currentRoutes: routes.length,
    en: routes.filter(x=>x.lang==='en').length,
    tr: routes.filter(x=>x.lang==='tr').length,
    noindex: routes.filter(x=>x.noIndex).length,
    sitemapContentMapMissing: Object.keys(routeMap).filter(p => !contentMap.routes.some(x => x.path === p)).length,
    missingMeta: routes.filter(x=>!x.title || !x.description).length,
    duplicateTitles: routes.length - new Set(routes.map(x=>x.title)).size,
    duplicateDescriptions: routes.length - new Set(descStats).size,
    descriptionsOver225: routes.filter(x => (x.description || '').length>225).map(x=>x.path),
    descriptionsUnder60: routes.filter(x => (x.description||'').length<60).map(x=>x.path)
  },
  medicationAudit: {
    currentEnglishMedications: medicationRows.length,
    frozenTargetCount: targetIds.length,
    genericDescriptionDetected: genericRows.length,
    extraGenericIdsNotInFrozenList: unexpectedIds,
    frozenIdsAlreadyRepaired: frozenIdsNoLongerGeneric,
    flaggedDefiniteMisattribution: genericRows.filter(x=>x.definitelyMisleadingCypFocus).map(x=>x.id),
    mixedLanguageEnglishMetadata: medicationRows.filter(x=>x.englishMetaLanguageLeak).map(x=>x.id)
  },
  keywordAudit: {
    archiveTotal: inventory.records.length,
    declaredUniqueMappedQueries: registry.summary.uniqueMappedQueries,
    activeOrRestoredHistoricallyClassified: sameEntity+exceptionRows.length,
    exactMatchSameEntity: sameEntity,
    exceptions: exceptionRows.length,
    foundOnDifferentEntity: exceptionRows.filter(x=>x.presentOnAnyActiveEntity).length,
    absentFromActiveEntityKeywordFields: exceptionRows.filter(x=>!x.presentOnAnyActiveEntity).length,
    testsWithExplicitMedEnAzEnExemption: exceptionRows.filter(x=>x.exemptedByExistingEngine6_1Test).length,
    byReviewClass: exceptionRows.reduce((m,r)=>(m[r.suggestedReviewClass]=(m[r.suggestedReviewClass]||0)+1,m),{})
  },
  historicalMetaAudit: {
    originalRoutes: Object.keys(histMeta.routeDescriptions).length,
    changed: metaRows.length,
    shortened: shorterMeta.length,
    lengthened: metaRows.filter(x => x.removedCharacters<0).length,
    shortenedByAtLeast30: shorterMeta.filter(x=>x.removedCharacters>=30).length,
    shortenedByAtLeast70: shorterMeta.filter(x=>x.removedCharacters>=70).length,
    shorterAndExactOldDescriptionInLead: shorterMeta.filter(x=>x.identicalHistoricalTextPreservedInLead).length,
    userCuratedPriorityCases: [...topPriority.keys()].length
  },
  preservationGate: {
    baselineAlreadyPresent,
    addedRoutePaths: routeAdditions,
    removedRoutePaths: routeRemovals,
    changedProtectedRouteFields: protectedChanges,
    changedMetaDescriptionsSinceSnapshot: descriptionChanges,
    keywordEntityRegistryHashChanged: baseline.keywordEntityRegistryHash !== snapshot.keywordEntityRegistryHash,
    strategicClustersHashChanged: baseline.strategicClustersHash !== snapshot.strategicClustersHash,
    conversationGroupsHashChanged: baseline.conversationGroupsHash !== snapshot.conversationGroupsHash,
    synonymMapHashChanged: baseline.synonymMapHash !== snapshot.synonymMapHash,
    baselineVsCurrentCounts: {before:baseline.summary,after:snapshot.summary},
    safeToClaimZeroLossOfProtectedFields: routeAdditions.length===0 && routeRemovals.length===0 && protectedChanges.length===0 &&
      baseline.keywordEntityRegistryHash === snapshot.keywordEntityRegistryHash &&
      baseline.strategicClustersHash === snapshot.strategicClustersHash &&
      baseline.conversationGroupsHash === snapshot.conversationGroupsHash &&
      baseline.synonymMapHash === snapshot.synonymMapHash
  }
};
writeJSON('05_machine_readable_summary.json', summary);
const md = [
  '# TRPsych Targeted SEO Source Audit',
  '',
  `- Git HEAD: ${summary.workingGitCommit || 'unavailable (workspace missing .git history)'}`,
  `- Indexable routes: ${summary.routeParity.currentRoutes} (TR ${summary.routeParity.tr}, EN ${summary.routeParity.en}); noindex: ${summary.routeParity.noindex}`,
  `- English generic CYP450 medication descriptions: **${summary.medicationAudit.genericDescriptionDetected}** / ${summary.medicationAudit.currentEnglishMedications}`,
  `- Historical active/restored keyword expressions: ${summary.keywordAudit.activeOrRestoredHistoricallyClassified}; same-entity exact normalized match: **${sameEntity}**`,
  `- Mismatched historical active/restored keywords: **${exceptionRows.length}**; found under another entity: ${summary.keywordAudit.foundOnDifferentEntity}; absent from core active entity fields: ${summary.keywordAudit.absentFromActiveEntityKeywordFields}`,
  `- Meta descriptions shorter than pre-Engine-5: **${shorterMeta.length}**; shorter >=70 chars: ${summary.historicalMetaAudit.shortenedByAtLeast70}`,
  `- High-priority meta review: 24 curated targets plus ranked review CSV. **Do not bulk lengthen all shortened descriptions.**`,
  `- Protected-field preservation check: **${summary.preservationGate.safeToClaimZeroLossOfProtectedFields ? 'PASS' : 'NEEDS REVIEW'}**`,
  '',
  '## Critical caveats',
  '1. A historical keyword classified as active may be absent from active entity fields; 527 exceptions require classification, **not automatic restoration**.',
  '2. Shorter meta descriptions often coexist with full clinical information in `lead`/`sections`; shortening alone does not demonstrate page content loss.',
  '3. Do not change canonical, redirects, two-domain access, sitemap strategy, keyword inventory or scientific content as part of this targeted repair.',
  '4. Live browser, Hostinger, GSC and Google index status cannot be established from these local source files.',
  '',
  '## Generated files',
  '- `00_immutable_prechange_snapshot.json` (written once only)',
  '- `01_medication_source_grounded_targets.json` / `01_medication_targeted_fix.csv`',
  '- `02_historical_keyword_527_exceptions.json` / `.csv`',
  '- `03_meta_historical_all_changed.json` / `03_meta_1044_shorter.csv`',
  '- `04_meta_prioritized_120.csv`',
  '- `05_machine_readable_summary.json`',
  '',
  'Run the script again after modifications to see protected-field and keyword-baseline comparisons. **Never delete the initial snapshot to suppress a failed test.**',
  ''
].join('\n');
fs.writeFileSync(reportPath('README_AUDIT_RESULTS.md'), md);
console.log(md);
