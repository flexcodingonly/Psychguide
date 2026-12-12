// Pure Node v22 native ESM-compatible route alias & slug normalization registry
// Kept in sync with src/data/publicationRegistry.ts, src/i18n/enContentMap.ts, and src/utils/seoConfig.ts.

export interface SlugAliasEntry {
  key?: string;
  tr: string;
  en: string;
  aliases?: string[];
}

export const SECTION_TO_SLUG_TR: Record<string, string> = {
  tables: 'tablolar',
  assessment: 'degerlendirme',
  scales: 'olcekler',
  disorders: 'tanilar',
  treatments: 'tedaviler',
  emergency: 'acil',
  special_areas: 'ozel-alanlar',
  references: 'kilavuzlar'
};

export const SECTION_TO_SLUG_EN: Record<string, string> = {
  tables: 'calculators',
  assessment: 'assessment',
  scales: 'scales',
  disorders: 'disorders',
  treatments: 'medications',
  emergency: 'emergency',
  special_areas: 'special-areas',
  references: 'guidelines'
};

export const EXPERIMENTAL_LAB_ALIASES: SlugAliasEntry[] = [
  { key: 'interactions', tr: 'ilac-etkilesimi', en: 'drug-interactions' },
  { key: 'synapse', tr: 'sinaps', en: 'synapse' },
  { key: 'pk', tr: 'farmakokinetik', en: 'pharmacokinetics' },
  { key: 'circuits', tr: 'beyin-devreleri', en: 'brain-circuits' },
  { key: 'sleep', tr: 'uyku-mimarisi', en: 'sleep-architecture' },
  { key: 'hpa', tr: 'hpa-stres', en: 'hpa-stress' },
  { key: 'autonomic', tr: 'otonom-vagus', en: 'autonomic-vagus' },
  { key: 'neuromodulation', tr: 'noromodulasyon', en: 'neuromodulation' },
  { key: 'mindmap', tr: 'zihin-haritasi', en: 'mind-map' },
  { key: 'defense', tr: 'savunma-mekanizmalari', en: 'defense-mechanisms' }
];

export const PATIENT_CONDITION_ALIASES: SlugAliasEntry[] = [
  { key: 'depression', tr: 'depresyon', en: 'depression', aliases: ['mdd', 'pdd', 'perinatal_depression'] },
  { key: 'anxiety', tr: 'anksiyete', en: 'anxiety', aliases: ['yab', 'gad', 'separation_anxiety', 'selective_mutism'] },
  { key: 'panic', tr: 'panik-atak', en: 'panic', aliases: ['panik'] },
  { key: 'bipolar', tr: 'bipolar', en: 'bipolar', aliases: ['bipolar2', 'cyclothymia'] },
  { key: 'ocd', tr: 'okb', en: 'ocd', aliases: ['hoarding'] },
  { key: 'adhd', tr: 'dehb', en: 'adhd' },
  { key: 'ptsd', tr: 'tssb', en: 'ptsd', aliases: ['travma', 'complex_ptsd', 'acute_stress', 'adjustment_disorder'] },
  { key: 'social_anxiety', tr: 'sosyal-kaygi', en: 'social-anxiety', aliases: ['social_anxiety', 'sosyal_fobi', 'sosyalfobi'] },
  { key: 'insomnia', tr: 'uykusuzluk', en: 'insomnia', aliases: ['uyku', 'insomni'] },
  { key: 'somatization', tr: 'bedensellestirme', en: 'somatization', aliases: ['hipokondriazis', 'hastalik-kaygisi', 'somatic', 'illness_anxiety'] },
  { key: 'schizophrenia', tr: 'sizofreni', en: 'schizophrenia', aliases: ['psikoz', 'schizoaffective'] },
  { key: 'eating_disorders', tr: 'yeme-bozuklugu', en: 'eating-disorders', aliases: ['eating_disorders', 'yeme_bozukluklari', 'anoreksiya', 'bulimiya'] },
  { key: 'burnout', tr: 'tukenmislik', en: 'burnout', aliases: ['tukenmislik-sendromu'] },
  { key: 'addiction', tr: 'bagimlilik', en: 'addiction', aliases: ['alkol-bagimliligi'] },
  { key: 'grief', tr: 'yas', en: 'grief', aliases: ['komplike-yas', 'uzamis-yas', 'prolonged_grief'] },
  { key: 'borderline', tr: 'borderline', en: 'borderline', aliases: ['sinir-kisilik'] },
  { key: 'specific_phobia', tr: 'ozgul-fobi', en: 'specific-phobia', aliases: ['specific_phobia'] },
  { key: 'agoraphobia', tr: 'agorafobi', en: 'agoraphobia' },
  { key: 'postpartum', tr: 'dogum-sonrasi', en: 'postpartum' },
  { key: 'pmdd', tr: 'pmdb', en: 'pmdd' },
  { key: 'dissociative', tr: 'dissosiyatif', en: 'dissociative' },
  { key: 'bdd', tr: 'beden-dismorfik', en: 'bdd' },
  { key: 'trichotillomania', tr: 'trikotillomani', en: 'trichotillomania' },
  { key: 'dementia', tr: 'demans', en: 'dementia' },
  { key: 'autism', tr: 'otizm', en: 'autism' },
  { key: 'childhood_adhd', tr: 'cocuk-dehb', en: 'childhood-adhd', aliases: ['childhood_adhd'] },
  { key: 'tourette_tic', tr: 'tourette-tik', en: 'tourette-tic', aliases: ['tourette_tic'] },
  { key: 'excoriation', tr: 'deri-yolma', en: 'excoriation' },
  { key: 'binge_eating', tr: 'tikinircasina-yeme', en: 'binge-eating', aliases: ['binge_eating'] },
  { key: 'postpartum_psychosis', tr: 'postpartum-psikoz', en: 'postpartum-psychosis', aliases: ['postpartum_psychosis'] }
];

export const CURATED_SYMPTOM_SLUG_ALIASES: SlugAliasEntry[] = [
  { tr: 'mani-nedir', en: 'what-is-mania' },
  { tr: 'psikoz-nedir', en: 'what-is-psychosis' },
  { tr: 'halusinasyon-nedir', en: 'what-is-hallucination' },
  { tr: 'hezeyan-nedir', en: 'what-is-delusion' },
  { tr: 'hipomani-nedir', en: 'what-is-hypomania' },
  { tr: 'panik-atak', en: 'panic-attack' },
  { tr: 'depresyon-nedir', en: 'major-depression' },
  { tr: 'anksiyete-nedir', en: 'anxiety' },
  { tr: 'uykusuzluk', en: 'insomnia' },
  { tr: 'takinti-okb', en: 'obsessive-compulsive-symptoms' },
  { tr: 'dikkat-eksikligi', en: 'inattention' },
  { tr: 'sosyal-fobi', en: 'social-anxiety' },
  { tr: 'tukenmislik', en: 'burnout' },
  { tr: 'travma-tssb', en: 'ptsd' },
  { tr: 'anhedoni-nedir', en: 'what-is-anhedonia' },
  { tr: 'deliryum-nedir', en: 'what-is-delirium' },
  { tr: 'katatoni-nedir', en: 'what-is-catatonia' },
  { tr: 'dissosiyasyon-nedir', en: 'what-is-dissociation' },
  { tr: 'hastalik-kaygisi', en: 'illness-anxiety' },
  { tr: 'yeme-bozuklugu', en: 'eating-disorder-symptoms' },
  { tr: 'bagimlilik', en: 'addiction' },
  { tr: 'uzamis-yas', en: 'prolonged-grief-disorder' },
  { tr: 'intihar-dusuncesi', en: 'suicidal-ideation' },
  { tr: 'duygudurum-dalgalanmasi', en: 'mood-swings' },
  { tr: 'psikiyatri-nedir', en: 'what-is-psychiatry' },
  { tr: 'psikiyatrist-nedir', en: 'what-is-a-psychiatrist' },
  { tr: 'psikiyatrist-psikolog-farki', en: 'psychiatrist-vs-psychologist' },
  { tr: 'psikiyatri-neye-bakar', en: 'what-does-psychiatry-treat' },
  { tr: 'obsesyon-nedir', en: 'what-is-obsession' },
  { tr: 'kompulsiyon-nedir', en: 'what-is-compulsion' },
  { tr: 'ruminasyon-nedir', en: 'what-is-rumination' },
  { tr: 'akatizi-nedir', en: 'what-is-akathisia' },
  { tr: 'flashback-nedir', en: 'what-is-flashback' },
  { tr: 'depersonalizasyon-nedir', en: 'what-is-depersonalization' },
  { tr: 'derealizasyon-nedir', en: 'what-is-derealization' },
  { tr: 'avolisiyon-nedir', en: 'what-is-avolition', aliases: ['avolisyon-nedir'] },
  { tr: 'aloji-nedir', en: 'what-is-alogia' }
];

function buildLookupMap(entries: SlugAliasEntry[]): Map<string, SlugAliasEntry> {
  const map = new Map<string, SlugAliasEntry>();
  for (const entry of entries) {
    if (entry.key) map.set(entry.key.toLowerCase(), entry);
    map.set(entry.tr.toLowerCase(), entry);
    map.set(entry.en.toLowerCase(), entry);
    for (const alias of entry.aliases || []) {
      map.set(alias.toLowerCase(), entry);
    }
  }
  return map;
}

const EXPERIMENTAL_MAP = buildLookupMap(EXPERIMENTAL_LAB_ALIASES);
const CONDITION_MAP = buildLookupMap(PATIENT_CONDITION_ALIASES);
const SYMPTOM_MAP = buildLookupMap(CURATED_SYMPTOM_SLUG_ALIASES);

export function resolveExperimentalSlugAlias(rawSlug: string, lang: 'tr' | 'en'): string {
  const clean = rawSlug.trim().toLowerCase();
  const matched = EXPERIMENTAL_MAP.get(clean);
  if (matched) return lang === 'en' ? matched.en : matched.tr;
  return rawSlug.trim();
}

export function resolvePatientConditionSlugAlias(rawSlug: string, lang: 'tr' | 'en'): string {
  const clean = rawSlug.trim().toLowerCase();
  const matched = CONDITION_MAP.get(clean);
  if (matched) return lang === 'en' ? matched.en : matched.tr;
  return rawSlug.trim();
}

export function resolveSymptomSlugAlias(
  rawSlug: string,
  lang: 'tr' | 'en',
  extraPairs?: ReadonlyArray<[string, string]>
): string {
  const clean = rawSlug.trim().toLowerCase();
  const matched = SYMPTOM_MAP.get(clean);
  if (matched) return lang === 'en' ? matched.en : matched.tr;
  if (extraPairs) {
    for (const [trSlug, enSlug] of extraPairs) {
      if (trSlug.toLowerCase() === clean || enSlug.toLowerCase() === clean) {
        return lang === 'en' ? enSlug : trSlug;
      }
    }
  }
  return rawSlug.trim();
}
