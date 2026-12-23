import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT = process.cwd();

test('Repair 7.1 (a): all 159 English medications have source-grounded non-generic pharmacokinetic meta descriptions', async () => {
  const { MEDICATIONS_DATA } = await import('../src/data/medicationsData');
  const { getSeoMetadataForRoute } = await import('../src/utils/seoConfig');
  const { resolveRouteFromPath } = await import('../src/utils/navigation');
  const { auditMetaDescriptionQuality } = await import('../src/utils/seoDescHelper');

  assert.equal(MEDICATIONS_DATA.length, 159);
  const seenDescs = new Set<string>();

  for (const med of MEDICATIONS_DATA) {
    const meta = getSeoMetadataForRoute(resolveRouteFromPath(`/en/clinical/medications/${med.id}`));
    const desc = meta.description;

    assert.doesNotMatch(
      desc,
      /\bCYP450 interactions and monitoring\b/i,
      `Generic CYP450 fallback remained on ${med.id}: ${desc}`
    );
    assert.doesNotMatch(
      desc,
      /[çğıöşüÇĞİÖŞÜ]|\b(hepatik|metabolizma|karaciğer|böbrek|daysde|ana metaboliti|aktif|yoluyla|olabilir|hidroksilasyon|Mide asidinde)\b/i,
      `Turkish leakage detected in EN med description for ${med.id}: ${desc}`
    );
    assert.doesNotMatch(
      desc,
      /\b(actiand|inactiand|leandls|conandrsion|conandrted|haland)\b|%\d/i,
      `Corrupted text token detected in EN med description for ${med.id}: ${desc}`
    );
    assert.equal(
      auditMetaDescriptionQuality(desc, 'en').valid,
      true,
      `Quality audit failed for ${med.id}: ${desc}`
    );
    assert.equal(seenDescs.has(desc), false, `Duplicate EN med description on ${med.id}`);
    seenDescs.add(desc);
  }

  // Spot-check no-CYP renal agents (must NOT claim CYP450 metabolism)
  for (const renalId of ['lithium', 'pregabalin', 'gabapentin', 'amisulpride', 'sulpiride', 'acamprosate', 'varenicline', 'paliperidone_lai_1m', 'solriamfetol']) {
    const desc = getSeoMetadataForRoute(resolveRouteFromPath(`/en/clinical/medications/${renalId}`)).description;
    assert.match(desc, /renal/i, `Expected renal elimination signal on ${renalId}: ${desc}`);
    assert.doesNotMatch(desc, /CYP(?:1A2|2D6|3A4) metabolism/i, `False CYP metabolism attribution on ${renalId}: ${desc}`);
  }

  // Spot-check UGT / glucuronidation & esterase agents
  for (const ugtId of ['lamotrigine', 'lorazepam', 'oxazepam', 'temazepam']) {
    const desc = getSeoMetadataForRoute(resolveRouteFromPath(`/en/clinical/medications/${ugtId}`)).description;
    assert.match(desc, /UGT|glucuronidation/i, `Expected UGT glucuronidation signal on ${ugtId}: ${desc}`);
  }
  assert.match(
    getSeoMetadataForRoute(resolveRouteFromPath('/en/clinical/medications/methylphenidate')).description,
    /CES1A1|esterase/i
  );

  // Spot-check Category A CYP-named agents & decimal half-life preservation
  assert.match(
    getSeoMetadataForRoute(resolveRouteFromPath('/en/clinical/medications/sertraline')).description,
    /(CYP2B6\/CYP2C19\/CYP2D6|desmethylsertraline metabolite.*62–104 hours)/
  );
  assert.match(
    getSeoMetadataForRoute(resolveRouteFromPath('/en/clinical/medications/acetylcysteine')).description,
    /5\.6h/
  );
  assert.match(
    getSeoMetadataForRoute(resolveRouteFromPath('/en/clinical/medications/cytisine')).description,
    /4\.8h/
  );
  assert.match(
    getSeoMetadataForRoute(resolveRouteFromPath('/en/clinical/medications/naloxone')).description,
    /recurrent respiratory depression/i
  );
});

test('Repair 7.1 (b): all 527 historical keyword exceptions have substantiated dispositions without silent waivers', async () => {
  const { normalizeSearchText } = await import('../src/utils/searchNormalization');
  const doc = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'reports/SEO_527_EXCEPTION_DISPOSITIONS.json'), 'utf-8')
  ) as {
    totalExceptionsEvaluated: number;
    countsByDisposition: Record<string, number>;
    records: Array<{
      entityId: string;
      expression: string;
      disposition: string;
      matchedOtherEntityIds: string[];
      rationale: string;
    }>;
  };
  const registry = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8'));

  assert.equal(doc.totalExceptionsEvaluated, 527);
  assert.equal(doc.records.length, 527);
  const sumCounts = Object.values(doc.countsByDisposition).reduce((a, b) => a + b, 0);
  assert.equal(sumCounts, 527);

  const entityLookup = new Map<string, Set<string>>();
  for (const ent of registry.entityKeywords) {
    const set = new Set<string>();
    for (const f of ['primaryKeyword', 'secondaryKeywords', 'synonyms', 'regionalVariants', 'naturalLanguageQuestions']) {
      const v = ent[f];
      const arr = typeof v === 'string' ? [v] : Array.isArray(v) ? v : [];
      for (const s of arr) {
        if (typeof s === 'string' && s.trim()) set.add(normalizeSearchText(s));
      }
    }
    entityLookup.set(ent.id, set);
  }

  for (const rec of doc.records) {
    assert.ok(rec.rationale.length >= 20, `Insufficient rationale for ${rec.entityId}`);
    if (rec.disposition === 'VALID_MAPPED_ELSEWHERE') {
      const norm = normalizeSearchText(rec.expression);
      assert.ok(
        rec.matchedOtherEntityIds.some((otherId) => entityLookup.get(otherId)?.has(norm)),
        `Missing active-entity proof for ${rec.entityId}: ${rec.expression}`
      );
    }
  }
});

test('Repair 7.1 (c): selective meta preservation passes quality checks across all 2,722 routes and fixes priority defects', async () => {
  const { getSeoMetadataForRoute } = await import('../src/utils/seoConfig');
  const { resolveRouteFromPath } = await import('../src/utils/navigation');
  const { auditMetaDescriptionQuality } = await import('../src/utils/seoDescHelper');

  const routeJson = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')) as {
    routes: Record<string, { path: string; lang: 'tr' | 'en'; description: string }>;
  };
  const decisionsDoc = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'reports/SEO_SELECTIVE_META_DECISIONS.json'), 'utf-8')
  ) as {
    curatedPriorityTotal: number;
    prioritizedQueueTotal: number;
    allPriorityPre71HashesVerified: boolean;
    preservationGatePassed: boolean;
    priorityDecisions: Array<{ path: string; decision: string; current71Description: string }>;
    prioritizedQueueDecisions: Array<{ path: string; decision: string; repairSource: string }>;
  };

  assert.equal(Object.keys(routeJson.routes).length, 2722);
  assert.equal(decisionsDoc.curatedPriorityTotal, 24);
  assert.equal(decisionsDoc.prioritizedQueueTotal, 120);
  assert.equal(decisionsDoc.prioritizedQueueDecisions.length, 120);
  assert.equal(decisionsDoc.allPriorityPre71HashesVerified, true);
  assert.equal(decisionsDoc.preservationGatePassed, true);

  for (const route of Object.values(routeJson.routes)) {
    const q = auditMetaDescriptionQuality(route.description, route.lang);
    assert.equal(q.valid, true, `Route ${route.path} failed audit: ${q.issues.join(', ')} -> ${route.description}`);
  }

  // Verify key clinical/safety priority fixes directly
  const naloxoneTr = getSeoMetadataForRoute(resolveRouteFromPath('/klinik/tedaviler/naloxone')).description;
  assert.doesNotMatch(naloxoneTr, /CYP450/i);
  assert.match(naloxoneTr, /re-sedasyon|solunum depresyonu/i);

  const pregnancyTr = getSeoMetadataForRoute(resolveRouteFromPath('/bireysel/belirtiler/gebelikte-psikotrop-karar-dengesi')).description;
  assert.equal(((pregnancyTr.match(/"/g) || []).length % 2), 0, `Unclosed quote in ${pregnancyTr}`);

  const nmsVsSs = getSeoMetadataForRoute(resolveRouteFromPath('/bireysel/belirtiler/kardiyak-noroleptik-malign-vs-serotonin')).description;
  assert.doesNotMatch(nmsVsSs, /klinik belirtiler, ayırıcı değerlendirme ve psikiyatrik yaklaşım/i);
  assert.match(nmsVsSs, /klonus/i);
  assert.match(nmsVsSs, /kurşun boru/i);

  const epsVsTd = getSeoMetadataForRoute(resolveRouteFromPath('/bireysel/belirtiler/kardiyak-ekstrapiramidal-tardif-ayrim')).description;
  assert.match(epsVsTd, /VMAT2/i);
  assert.match(epsVsTd, /kötüleşir/i);

  const cannabis = getSeoMetadataForRoute(resolveRouteFromPath('/bireysel/belirtiler/esrar-psikoz-ve-dpdr-riski')).description;
  assert.match(cannabis, /tetikleyebilir/i);
});
