import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { auditMetaDescriptionQuality } from '../src/utils/seoDescHelper';
import { SELECTIVE_META_DESC_OVERRIDES } from '../src/utils/selectiveMetaOverrides';

const ROOT = process.cwd();

interface RouteRecord {
  path: string;
  lang: 'tr' | 'en';
  cluster: string;
  h1: string;
  title: string;
  description: string;
  canonicalUrl: string;
  noIndex?: boolean;
  relatedLinks?: Array<{ label: string; href: string }>;
}

test('Targeted SEO Recovery 9.1: zero meta defects, zero self-links, clean EN A-Z H1s, contextual patient cross-links, and protected overrides', () => {
  const seoRoutes = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')
  ) as {
    counts: { indexableTotal: number; indexableTr: number; indexableEn: number; noIndexTotal: number };
    routes: Record<string, RouteRecord>;
  };

  assert.equal(seoRoutes.counts.indexableTotal, 2722);
  assert.equal(seoRoutes.counts.indexableTr, 1361);
  assert.equal(seoRoutes.counts.indexableEn, 1361);
  assert.equal(seoRoutes.counts.noIndexTotal, 0);

  const registry = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'SEO_KEYWORD_REGISTRY.json'), 'utf-8')
  ) as { summary?: { uniqueMappedQueries?: number; entityKeywordEntries?: number } };
  assert.ok((registry.summary?.uniqueMappedQueries || 0) >= 48141);
  assert.equal(registry.summary?.entityKeywordEntries, 3622);

  for (const [routePath, r] of Object.entries(seoRoutes.routes)) {
    const audit = auditMetaDescriptionQuality(r.description, r.lang);
    assert.equal(audit.valid, true, `Meta quality failed on ${routePath}: ${audit.issues.join(', ')} -> ${r.description}`);

    if (Array.isArray(r.relatedLinks)) {
      for (const link of r.relatedLinks) {
        assert.notEqual(link.href, routePath, `Self-link detected on ${routePath}`);
      }
    }

    if (r.cluster === 'patient_condition' || r.cluster === 'draft_patient_condition') {
      assert.ok((r.relatedLinks || []).length >= 4, `Expected >=4 contextual relatedLinks on ${routePath}`);
      for (const link of r.relatedLinks || []) {
        assert.ok(Boolean(seoRoutes.routes[link.href]), `Broken patient cross-link ${link.href} on ${routePath}`);
      }
    }

    if (r.lang === 'en' && (r.cluster === 'psychiatry_az' || r.cluster === 'pillar_psychiatry' || r.cluster === 'psychiatry_az_expanded')) {
      const m = r.h1.match(/^(.+?)\s*\(([^()]+(?:\([^()]+\))?[^()]*)\)$/);
      if (m) {
        const prefix = m[1].toLowerCase();
        const paren = m[2].toLowerCase();
        assert.equal(
          prefix.includes(paren),
          false,
          `Duplicate parenthetical EN H1 on ${routePath}: ${r.h1}`
        );
      }
    }
  }

  // Protected selective meta overrides (238 routes) remain verbatim
  for (const [protectedPath, expectedDesc] of Object.entries(SELECTIVE_META_DESC_OVERRIDES)) {
    assert.equal(
      seoRoutes.routes[protectedPath]?.description,
      expectedDesc,
      `Protected selective override mutated on ${protectedPath}`
    );
  }

  // Priority English URLs & Turkish controls verification
  const ect = seoRoutes.routes['/en/everyone/symptoms/electroconvulsive-therapy'];
  assert.equal(ect.h1, 'What is Electroconvulsive Therapy (ECT)?');
  assert.match(ect.description, /general anesthesia and muscle relaxation/i);

  const serotonin = seoRoutes.routes['/en/everyone/symptoms/serotonin-syndrome'];
  assert.equal(serotonin.h1, 'What is Serotonin Syndrome / Toxicity?');
  assert.match(serotonin.description, /urgent medical assessment/i);

  const fnd = seoRoutes.routes['/en/everyone/symptoms/functional-neurological-disorder-fnd'];
  assert.equal(fnd.h1, 'What is Functional Neurological Symptom Disorder (FND / Conversion)?');

  const salience = seoRoutes.routes['/en/everyone/symptoms/salience-network-insula-dacc'];
  assert.equal(salience.h1, 'Salience Network (Anterior Insula & Dorsal ACC)');

  const waxy = seoRoutes.routes['/en/everyone/symptoms/waxy-flexibility'];
  assert.equal(waxy.h1, 'What is Waxy Flexibility?');
  assert.match(waxy.description, /remains fixed in the new position\.$/);

  const ekbom = seoRoutes.routes['/en/everyone/symptoms/delusional-parasitosis'];
  assert.equal(ekbom.h1, 'What is Ekbom Syndrome (Delusional Parasitosis)?');

  const panic = seoRoutes.routes['/en/everyone/condition/panic'];
  assert.match(panic.description, /urgent medical evaluation/i);
  assert.ok(panic.relatedLinks?.some((l) => l.href === '/en/clinical/disorders/panic'));

  const ed = seoRoutes.routes['/en/everyone/condition/eating-disorders'];
  assert.match(ed.description, /anorexia nervosa, bulimia nervosa, binge eating disorder, and ARFID/i);

  const grief = seoRoutes.routes['/en/everyone/condition/grief'];
  assert.doesNotMatch(grief.description, /accessible patient and family mental health guide/i);
  assert.match(grief.description, /DSM-5-TR.*ICD-11/i);

  const asd = seoRoutes.routes['/en/clinical/disorders/autism_spectrum'];
  assert.match(asd.description, /developmental pattern of social-communication differences/i);

  const daws = seoRoutes.routes['/noropsikiyatri/dopamin-agonisti-yoksunluk-sendromu-daws'];
  assert.match(daws.description, /ortaya çıkabilir\.$/);

  const akathisiaTr = seoRoutes.routes['/noropsikiyatri/ilac-kaynakli-akatizi'];
  assert.match(akathisiaTr.description, /karıştırılmamalıdır\.$/);

  const postpartumTr = seoRoutes.routes['/klinik/tanilar/postpartum_psychosis'];
  assert.match(postpartumTr.description, /taşıyan sendromdur\.$/);
});
