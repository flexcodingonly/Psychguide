import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../src/i18n/enGuidelinesData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { EXPANDED_AZ_ENTRIES, TOTAL_ENCYCLOPEDIA_COUNT } from '../src/data/psychiatryAZ/expandedAZCatalog';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../src/data/psychiatryAZ/expandedAZRouteIndex';
import { SCALES_DATA } from '../src/data/scalesData';
import { SEXUAL_HEALTH_TOPICS } from '../src/data/sexualHealthData';
import {
  ADVERSE_EFFECTS_BIBLIOGRAPHY_57,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES
} from '../src/data/psychiatricAdverseEffectsData';
import { PATIENT_GUIDE_REGISTRY } from '../src/data/publicationRegistry';
import { NEUROPSYCH_SEXUAL_PERINATAL_DISORDERS } from '../src/data/disorders/neuropsychSexualPerinatalDisorders';
import { CLINICAL_COMPARISONS_DATA } from '../src/data/clinicalComparisonsData';
import { NEUROSCIENCE_CONCEPTS_DATA } from '../src/data/neuroscienceEducationData';
import { PSYCHODYNAMIC_INSIGHTS_TR } from '../src/data/psychodynamicsData';
import { ENGLISH_DISORDER_GUIDES, ENGLISH_PSYCHODYNAMIC_ARTICLES } from '../src/i18n/enContentMap';
import { DISORDERS_PATIENT_DATA } from '../src/data/patientGuidesData';

const ROOT_DIR = path.resolve(process.cwd());

test('CLIN-001 & CLIN-002 & CLIN-003 & CLIN-004: acute agitation and withdrawal guideline accuracy (TR & EN)', () => {
  const agitationTr = CLINICAL_GUIDELINES_DATA.find((g) => g.id === 'emergency-agitation-guideline');
  const agitationEn = CLINICAL_GUIDELINES_DATA_EN.find((g) => g.id === 'emergency-agitation-guideline');
  const alcoholTr = CLINICAL_GUIDELINES_DATA.find((g) => g.id === 'alcohol-withdrawal-guideline');
  const alcoholEn = CLINICAL_GUIDELINES_DATA_EN.find((g) => g.id === 'alcohol-withdrawal-guideline');
  assert.ok(agitationTr && agitationEn && alcoholTr && alcoholEn);

  const agTrJson = JSON.stringify(agitationTr);
  const agEnJson = JSON.stringify(agitationEn);
  const alcTrJson = JSON.stringify(alcoholTr);
  const alcEnJson = JSON.stringify(alcoholEn);

  // CLIN-001: ODT is not sublingual or parenteral-speed rapid absorption
  assert.equal(agTrJson.includes('oral/dil altı'), false);
  assert.equal(agTrJson.includes('Hızlı emilir'), false);
  assert.equal(agEnJson.includes('oral/sublingual'), false);
  assert.equal(agEnJson.includes('Rapid absorption'), false);
  assert.ok(agTrJson.includes('biyoeşdeğer'));
  assert.ok(/bioequivalent/i.test(agEnJson));

  // CLIN-002: IM olanzapine + parenteral BZD avoids false blanket NEVER phrasing while preserving warnings
  assert.equal(agTrJson.includes('ASLA parenteral Benzodiazepin ile kombine edilmez'), false);
  assert.equal(agEnJson.includes('NEVER combine with parenteral benzodiazepines'), false);
  assert.ok(agTrJson.includes('önerilmez'));
  assert.ok(/not recommended/i.test(agEnJson));

  // CLIN-003: Remove unsafe 'safest' superlative on lorazepam
  assert.equal(agTrJson.includes('en güvenli tercihtir'), false);
  assert.equal(alcTrJson.includes('en güvenli tercihtir'), false);
  assert.equal(agEnJson.includes('Safest first choice'), false);
  assert.equal(alcEnJson.includes('Safest choice'), false);
  assert.ok(agTrJson.includes('solunum'));
  assert.ok(agEnJson.includes('respiratory'));

  // CLIN-004: Haloperidol + Lorazepam IM carries QTc/respiratory/prior-dose caveats
  assert.ok(agTrJson.includes('QTc') && agTrJson.includes('kümülatif'));
  assert.ok(agEnJson.includes('QTc') && agEnJson.includes('cumulative'));
});

test('CLIN-005 & CLIN-006: Parkinson antipsychotic terminology and buprenorphine induction scope', () => {
  const pd = NEUROPSYCH_SEXUAL_PERINATAL_DISORDERS.find((d) => d.id === 'parkinson_ncd');
  assert.ok(pd);
  const pdPearl = pd.clinicalPearls.join(' ');
  assert.ok(pdPearl.includes('haloperidol'));
  assert.ok(pdPearl.includes('NICE NG71'));
  assert.equal(
    /haloperidol,\s*risperidon,\s*olanzapin\s*ve\s*flufenazin.*KONTRENDİKEDİR/i.test(pdPearl),
    false
  );

  const bup = MEDICATIONS_DATA.find((m) => m.id === 'buprenorphine');
  assert.ok(bup);
  assert.ok(bup.startingDose.includes('Geleneksel'));
  assert.ok(bup.startingDose.includes('mikro-indüksiyon'));
  assert.equal(bup.startingDose.startsWith('İndüksiyon yalnızca'), false);
});

test('CLIN-007, CLIN-008, CLIN-011, CLIN-012: qualified diagnostic/tapering/metaphor/causality wording', () => {
  const comp = CLINICAL_COMPARISONS_DATA.find((c) => c.id === 'schizophrenia-vs-bipolar-psychosis');
  assert.ok(comp);
  assert.equal(comp.distinctionsTr.join(' ').includes('tam sönümlenir'), false);
  assert.ok(comp.distinctionsTr.join(' ').includes('boylamsal'));

  assert.equal(ENGLISH_DISORDER_GUIDES.depression.treatments.meds.includes('prevents discontinuation discomfort'), false);
  assert.ok(ENGLISH_DISORDER_GUIDES.depression.treatments.meds.includes('may reduce the likelihood'));
  const trFaq = DISORDERS_PATIENT_DATA.depression.faqs.map((f) => f.a).join(' ');
  assert.equal(trFaq.includes('kesilme belirtilerini önlemek için'), false);

  assert.ok(PSYCHODYNAMIC_INSIGHTS_TR[0].summary.includes('metafordur'));
  assert.ok(ENGLISH_PSYCHODYNAMIC_ARTICLES[1].summary.includes('metaphor'));

  const sleepConcept = NEUROSCIENCE_CONCEPTS_DATA.find((n) => n.id === 'neurobiology-sleep-glymphatic-cleanup');
  assert.ok(sleepConcept);
  assert.equal(sleepConcept.clinicalLinkTr.includes('bilişsel rezervi bozar'), false);
  assert.ok(sleepConcept.clinicalLinkTr.includes('ilişkilendirilmiştir'));
});

test('CLIN-010: zero unattributed synthetic Level 1 / Düzey 1 labels in treatment guidelines', () => {
  for (const g of CLINICAL_GUIDELINES_DATA) {
    assert.equal(/\bDüzey\s*1[AB]?\b/i.test(g.evidenceCertainty || ''), false, `Synthetic TR evidenceCertainty in ${g.id}`);
    for (const s of g.algorithmSteps) {
      assert.equal(
        /\bDüzey\s*1[AB]?\b/i.test(s.evidenceGrade),
        false,
        `Synthetic TR Düzey 1 found in ${g.id} step ${s.stepNumber}: ${s.evidenceGrade}`
      );
    }
  }
  for (const g of CLINICAL_GUIDELINES_DATA_EN) {
    assert.equal(/\bLevel\s*1[AB]?\b/i.test(g.evidenceCertainty || ''), false, `Synthetic EN evidenceCertainty in ${g.id}`);
    for (const s of g.algorithmSteps) {
      assert.equal(
        /\bLevel\s*1[AB]?\b/i.test(s.evidenceGrade),
        false,
        `Synthetic EN Level 1 found in ${g.id} step ${s.stepNumber}: ${s.evidenceGrade}`
      );
    }
  }
});

test('EDIT-001, EDIT-002, EDIT-003: Expanded A–Z titles varied, descriptions un-truncated, EN labels grammatical', () => {
  assert.equal(EXPANDED_AZ_ENTRIES.length, 282);
  assert.equal(EXPANDED_AZ_ROUTE_META_LIST.length, 282);

  assert.equal(
    EXPANDED_AZ_ROUTE_META_LIST.filter((e) => e.seoTitleTr.includes('Nedir? Bilimsel Çerçeve')).length,
    0,
    'Old repetitive TR title template must be eliminated'
  );
  assert.equal(new Set(EXPANDED_AZ_ROUTE_META_LIST.map((e) => e.seoTitleTr)).size, 282);
  assert.equal(new Set(EXPANDED_AZ_ROUTE_META_LIST.map((e) => e.seoTitleEn)).size, 282);
  assert.equal(new Set(EXPANDED_AZ_ROUTE_META_LIST.map((e) => e.seoDescriptionTr)).size, 282);
  assert.equal(new Set(EXPANDED_AZ_ROUTE_META_LIST.map((e) => e.seoDescriptionEn)).size, 282);

  for (const item of EXPANDED_AZ_ROUTE_META_LIST) {
    assert.ok(
      /[.!?]$/.test(item.seoDescriptionTr),
      `TR description must end with terminal punctuation on ${item.slug}: ${item.seoDescriptionTr}`
    );
    assert.ok(
      /[.!?]$/.test(item.seoDescriptionEn),
      `EN description must end with terminal punctuation on ${item.slug}: ${item.seoDescriptionEn}`
    );
    for (const [langCode, desc] of [
      ['TR', item.seoDescriptionTr],
      ['EN', item.seoDescriptionEn]
    ] as const) {
      const withoutListNums = desc.replace(/(?:^|\s)[1-9]\)/g, '');
      let depth = 0;
      for (const ch of withoutListNums) {
        if (ch === '(') depth++;
        else if (ch === ')') depth--;
        assert.ok(depth >= 0, `Unmatched closing paren in ${langCode} description on ${item.slug}: ${desc}`);
      }
      assert.equal(depth, 0, `Unclosed parenthesis in ${langCode} description on ${item.slug}: ${desc}`);
      assert.equal(
        /\b(ör|vb|vs|bkz|vd|e\.g|i\.e|and|or|while|where|cessation|kişi|bozulduğu|bağlayan|davranışın|hazırladığı|bulanıklaştığı|olduğu|edildiği)\.?$/i.test(
          desc.replace(/[.!?]+$/, '').trim()
        ),
        false,
        `Truncated/dangling ending in ${langCode} description on ${item.slug}: ${desc}`
      );
    }
  }

  const atypical = EXPANDED_AZ_ROUTE_META_LIST.find((e) => e.slug === 'atipik-depresyon-ozellikleri');
  const bipolarMiss = EXPANDED_AZ_ROUTE_META_LIST.find((e) => e.slug === 'bipolar-2-hipomani-neden-atlanir');
  const glutGaba = EXPANDED_AZ_ROUTE_META_LIST.find((e) => e.slug === 'glutamat-gaba-eksitasyon-inhibisyon');
  assert.equal(atypical?.labelEn, 'What are Atypical Depression Features?');
  assert.equal(bipolarMiss?.labelEn, 'Why Is Bipolar II Hypomania Often Missed?');
  assert.equal(glutGaba?.labelEn, 'What are Glutamate & GABA (Excitation / Inhibition Balance)?');
});

test('PUB-001, PUB-002, PUB-004, PUB-005, SRC-001, SRC-003 & preserved inventory counts', () => {
  const freshnessSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/components/VerifiedFreshnessTag.tsx'), 'utf-8');
  assert.equal(freshnessSrc.includes('Last verified update'), false);
  assert.equal(freshnessSrc.includes('Son doğrulanan güncelleme'), false);
  assert.ok(freshnessSrc.includes('Last content update:'));
  assert.ok(freshnessSrc.includes('Son içerik güncellemesi:'));

  const htmlRendererSrc = fs.readFileSync(path.join(ROOT_DIR, 'scripts/seoHtmlRenderer.mjs'), 'utf-8');
  assert.equal(htmlRendererSrc.includes('Son Doğrulanan İçerik Güncellemesi'), false);
  assert.equal(htmlRendererSrc.includes('Last Verified Content Update'), false);
  assert.equal(htmlRendererSrc.includes('Son Doğrulanan Güncelleme'), false);
  assert.equal(htmlRendererSrc.includes('Last Verified Update'), false);
  assert.ok(htmlRendererSrc.includes('Son içerik güncellemesi:'));
  assert.ok(htmlRendererSrc.includes('Last content update:'));

  const indexHtmlSrc = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf-8');
  const bodyTagMatch = indexHtmlSrc.match(/<body\b[^>]*>/i);
  assert.ok(bodyTagMatch, 'index.html must contain <body> tag');
  assert.equal(
    /style\s*=\s*"[^"]*font-family\s*:/i.test(bodyTagMatch[0]),
    false,
    'index.html <body> inline style must not override Manrope font-family'
  );

  const sitemapScript = fs.readFileSync(path.join(ROOT_DIR, 'scripts/generate-sitemap.ts'), 'utf-8');
  assert.equal(sitemapScript.includes('Hekim Gözden Geçirmeli'), false);
  assert.equal(sitemapScript.includes('isTopicNoIndex'), false);

  // Preserved live platform totals & non-fabricated clinical review flags
  assert.equal(MEDICATIONS_DATA.length, 159);
  assert.equal(DISORDERS_DATA.length, 120);
  assert.equal(COMMON_SYMPTOMS_DATA.length, 176);
  assert.equal(TOTAL_ENCYCLOPEDIA_COUNT, 458);
  assert.equal(SCALES_DATA.length, 41);
  assert.equal(SCALES_DATA.filter((s) => s.validationStatus === 'informational_only').length, 35);
  assert.equal(SEXUAL_HEALTH_TOPICS.length, 64);
  assert.equal(SEXUAL_HEALTH_TOPICS.filter((t) => t.contentStatus === 'substantive').length, 30);
  assert.equal(SEXUAL_HEALTH_TOPICS.filter((t) => t.contentStatus === 'developing').length, 34);
  assert.equal(SEXUAL_HEALTH_TOPICS.filter((t) => t.clinicalReviewStatus === 'physician_reviewed').length, 0);
  assert.equal(PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length, 11);
  assert.equal(PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.filter((a) => a.publication.physicianSignoff).length, 0);
  assert.equal(Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_57).length, 57);
  assert.ok(ADVERSE_EFFECTS_BIBLIOGRAPHY_57.dexmp_2006_adult.noteOnMetadata.includes('2006 vs 2007'));
  assert.ok(ADVERSE_EFFECTS_BIBLIOGRAPHY_57.clobazam_2013_extension.noteOnMetadata.includes('2013'));
  assert.equal(PATIENT_GUIDE_REGISTRY.filter((g) => g.clinicalReviewStatus === 'reviewed').length, 15);
  assert.equal(PATIENT_GUIDE_REGISTRY.filter((g) => g.clinicalReviewStatus === 'pending_review').length, 15);
});
