import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { getSeoMetadataForRoute } from '../src/utils/seoConfig';
import { resolveRouteFromPath } from '../src/utils/navigation';
import { auditMetaDescriptionQuality } from '../src/utils/seoDescHelper';

const ROOT = process.cwd();

test('SEO 7.2 (Step 1): all 17 TR medication decimal half-life ranges are preserved without decimal-dot truncation', () => {
  const expectedDecimalIds = [
    'methylphenidate',
    'tianeptine',
    'midazolam',
    'zolpidem',
    'rivastigmine',
    'racemic_ketamine',
    'tranylcypromine',
    'phenelzine',
    'molindone',
    'triazolam',
    'flurazepam',
    'ramelteon',
    'dexmethylphenidate',
    'solriamfetol',
    'liothyronine',
    'acetylcysteine',
    'cytisine'
  ];

  for (const id of expectedDecimalIds) {
    const desc = getSeoMetadataForRoute(resolveRouteFromPath(`/klinik/tedaviler/${id}`)).description;
    assert.match(desc, /\d+[.,]\d+/, `Decimal half-life truncated on TR medication ${id}: ${desc}`);
    assert.doesNotMatch(desc, /yarı ömür\s*\([^)]*(?:2-3|1\.5|2\.5)\s*\)/i);
  }
});

test('SEO 7.2 (Step 2): all 159 TR medications avoid generic CYP450 boilerplate and pass quality audit', () => {
  assert.equal(MEDICATIONS_DATA.length, 159);
  const seen = new Set<string>();

  for (const med of MEDICATIONS_DATA) {
    const meta = getSeoMetadataForRoute(resolveRouteFromPath(`/klinik/tedaviler/${med.id}`));
    const desc = meta.description;

    assert.doesNotMatch(
      desc,
      /CYP450 ve izlem\.?$|CYP450 etkileşimleri ve klinik izlem monografı|CYP450 etkileşimleri ve güvenlik izlemi/i,
      `Generic TR CYP450 boilerplate remained on ${med.id}: ${desc}`
    );
    assert.equal(auditMetaDescriptionQuality(desc, 'tr').valid, true, `Quality audit failed for ${med.id}: ${desc}`);
    assert.equal(seen.has(desc), false, `Duplicate TR medication meta description on ${med.id}: ${desc}`);
    seen.add(desc);
  }

  // Non-CYP renal agents must reflect renal elimination rather than false CYP metabolism
  for (const renalId of ['lithium', 'pregabalin', 'gabapentin', 'acamprosate', 'varenicline', 'solriamfetol']) {
    const desc = getSeoMetadataForRoute(resolveRouteFromPath(`/klinik/tedaviler/${renalId}`)).description;
    assert.match(desc, /renal/i, `Expected renal elimination signal on ${renalId}: ${desc}`);
  }

  // Naloxone selective override preserved verbatim
  const naloxoneDesc = getSeoMetadataForRoute(resolveRouteFromPath('/klinik/tedaviler/naloxone')).description;
  assert.match(naloxoneDesc, /re-sedasyon/i);
  assert.match(naloxoneDesc, /UGT2B7/i);
});

test('SEO 7.2 (Step 3 & 4): previously truncated symptom/adverse routes >= 100 chars and sitemap leadEn distinguishes non-CYP meds', () => {
  const shortSymptomRoutes = [
    '/bireysel/belirtiler/pure-o-saf-obsesyonel-okb-kavrami',
    '/bireysel/belirtiler/kafam-susmuyor-yarisan-dusunce-halk',
    '/bireysel/belirtiler/duygu-patlamasi-ve-ofke-nobeti',
    '/bireysel/belirtiler/kling-ekstrakampin-halusinasyon',
    '/bireysel/belirtiler/kardiyak-narsistik-kirilganlik',
    '/en/everyone/symptoms/ocd-vs-ocpd-personality',
    '/en/everyone/symptoms/benzodiazepine-dependence-and-safe-tapering',
    '/bireysel/belirtiler/lewy-cisimcikli-demans-ozeti',
    '/en/everyone/symptoms/clozapine-anc-monitoring-constipation-rems-update',
    '/en/everyone/symptoms/chemical-imbalance-myth-vs-modern-neuroscience',
    '/bireysel/belirtiler/serotonin-reseptor-cesitliligi',
    '/en/everyone/symptoms/fear-conditioning-and-extinction-learning',
    '/en/everyone/symptoms/qeeg-brainwaves-biomarkers-clinical-limits',
    '/bireysel/belirtiler/golge-ve-bireylesme-jung',
    '/en/everyone/symptoms/psychopharmacology-core-principles-overview',
    '/bireysel/belirtiler/kardiyak-anksiyete-vs-dehb-farki',
    '/en/everyone/symptoms/overthinking-worry-vs-rumination-vs-obsessions',
    '/bireysel/belirtiler/kardiyak-agorafobi-panik-iliskisi',
    '/bireysel/belirtiler/kardiyak-rehabilitasyon-iyilesme-modeli',
    '/bireysel/belirtiler/nrem-parasomni-uyurgezerlik-ve-gece-teroru',
    '/en/everyone/symptoms/medication-adherence-vs-compliance',
    '/bireysel/belirtiler/yuksek-duygudurum-spektrumu-ve-uyku-ihtiyaci',
    '/en/everyone/symptoms/me-cfs-post-exertional-malaise-vs-depression',
    '/ilaclarin-psikiyatrik-yan-etkileri/levotiroksin-fazla-doz-anksiyete-uykusuzluk',
    '/en/psychiatric-side-effects-of-medications/levothyroxine-overreplacement-anxiety-insomnia'
  ];

  for (const routePath of shortSymptomRoutes) {
    const resolved = resolveRouteFromPath(routePath);
    const meta = getSeoMetadataForRoute(resolved);
    const desc = meta.description;
    assert.ok(desc.length >= 100, `Route still too short (${desc.length}): ${routePath} -> ${desc}`);
    assert.equal(
      auditMetaDescriptionQuality(desc, resolved.lang === 'en' ? 'en' : 'tr').valid,
      true,
      `Quality audit failed on ${routePath}: ${desc}`
    );
  }

  const sitemapScript = fs.readFileSync(path.join(ROOT, 'scripts/generate-sitemap.ts'), 'utf-8');
  assert.equal(
    sitemapScript.includes('receptor binding affinities, and CYP450 profile.'),
    false,
    'Blanket leadEn CYP450 phrase must remain replaced by conditional non-CYP/renal/CYP logic'
  );
  assert.match(sitemapScript, /renal clearance and pharmacokinetic profile/);
  assert.match(sitemapScript, /non-CYP pharmacokinetic and interaction profile/);
});
