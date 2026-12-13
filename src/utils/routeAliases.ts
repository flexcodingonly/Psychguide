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

export const SEXUAL_HEALTH_MODULE_ALIASES: SlugAliasEntry[] = [
  { key: 'm1', tr: 'psikoseksuel-temeller', en: 'psychosexual-foundations' },
  { key: 'm2', tr: 'cinsel-islev-bozukluklari', en: 'sexual-dysfunctions' },
  { key: 'm3', tr: 'psikiyatri-ve-cinsellik', en: 'psychiatry-and-sexuality' },
  { key: 'm4', tr: 'psikofarmakoloji-ve-cinsel-saglik', en: 'psychopharmacology-and-sexual-health' },
  { key: 'm5', tr: 'cinsel-terapi', en: 'sex-therapy' },
  { key: 'm6', tr: 'iliskiler-ve-yakinlik', en: 'relationships-and-intimacy' },
  { key: 'm7', tr: 'ozel-klinik-konular', en: 'special-clinical-topics' },
  { key: 'm8', tr: 'klinik-degerlendirme', en: 'clinical-assessment' }
];

export const SEXUAL_HEALTH_TOPIC_ALIASES: SlugAliasEntry[] = [
  { key: 'sexuality-and-mental-health', tr: 'cinsellik-ve-ruh-sagligi', en: 'sexuality-and-mental-health' },
  { key: 'sexual-response-cycle', tr: 'cinsel-yanit-dongusu', en: 'sexual-response-cycle' },
  { key: 'sexual-desire-and-libido', tr: 'cinsel-istek-ve-libido', en: 'sexual-desire-and-libido' },
  { key: 'sexual-arousal', tr: 'cinsel-uyarilma', en: 'sexual-arousal' },
  { key: 'physiology-and-psychology-of-orgasm', tr: 'orgazm-fizyolojisi-ve-psikolojisi', en: 'physiology-and-psychology-of-orgasm' },
  { key: 'neurobiology-of-sexual-response', tr: 'cinsel-yanitin-norobiyolojisi', en: 'neurobiology-of-sexual-response' },
  { key: 'psychosexual-development', tr: 'psikoseksuel-gelisim', en: 'psychosexual-development' },
  { key: 'body-image-and-sexuality', tr: 'beden-algisi-ve-cinsellik', en: 'body-image-and-sexuality' },
  { key: 'erectile-dysfunction', tr: 'erektil-disfonksiyon', en: 'erectile-dysfunction' },
  { key: 'premature-ejaculation', tr: 'erken-bosalma', en: 'premature-ejaculation' },
  { key: 'delayed-ejaculation', tr: 'gec-bosalma', en: 'delayed-ejaculation' },
  { key: 'male-hypoactive-sexual-desire', tr: 'erkekte-hipoaktif-cinsel-istek', en: 'male-hypoactive-sexual-desire' },
  { key: 'female-sexual-interest-and-arousal-disorder', tr: 'kadinda-cinsel-ilgi-ve-uyarilma-bozuklugu', en: 'female-sexual-interest-and-arousal-disorder' },
  { key: 'hypoactive-sexual-desire-disorder', tr: 'hipoaktif-cinsel-istek-bozuklugu', en: 'hypoactive-sexual-desire-disorder' },
  { key: 'female-orgasmic-disorder', tr: 'kadinda-orgazm-bozuklugu', en: 'female-orgasmic-disorder' },
  { key: 'anorgasmia', tr: 'anorgazmi', en: 'anorgasmia' },
  { key: 'genito-pelvic-pain-penetration-disorder', tr: 'genito-pelvik-agri-ve-penetrasyon-bozuklugu', en: 'genito-pelvic-pain-penetration-disorder' },
  { key: 'vaginismus', tr: 'vajinismus', en: 'vaginismus' },
  { key: 'dyspareunia-and-vulvodynia', tr: 'disparoni-ve-vulvodini', en: 'dyspareunia-and-vulvodynia' },
  { key: 'medication-induced-sexual-dysfunction', tr: 'ilac-iliskili-cinsel-islev-bozuklugu', en: 'medication-induced-sexual-dysfunction' },
  { key: 'depression-and-sexuality', tr: 'depresyon-ve-cinsellik', en: 'depression-and-sexuality' },
  { key: 'anxiety-and-sexual-function', tr: 'anksiyete-ve-cinsel-islev', en: 'anxiety-and-sexual-function' },
  { key: 'sexual-performance-anxiety', tr: 'cinsel-performans-anksiyetesi', en: 'sexual-performance-anxiety' },
  { key: 'bipolar-disorder-and-sexuality', tr: 'bipolar-bozukluk-ve-cinsellik', en: 'bipolar-disorder-and-sexuality' },
  { key: 'schizophrenia-and-sexual-health', tr: 'sizofreni-ve-cinsel-saglik', en: 'schizophrenia-and-sexual-health' },
  { key: 'ocd-and-sexual-obsessions', tr: 'okb-ve-cinsel-obsesyonlar', en: 'ocd-and-sexual-obsessions' },
  { key: 'ptsd-dissociation-and-intimacy', tr: 'tssb-dissosiyasyon-ve-yakinlik', en: 'ptsd-dissociation-and-intimacy' },
  { key: 'ssri-snri-sexual-side-effects', tr: 'ssri-ve-snri-iliskili-cinsel-yan-etkiler', en: 'ssri-and-snri-sexual-side-effects' },
  { key: 'post-ssri-sexual-dysfunction-pssd', tr: 'pssd-ssri-sonrasi-cinsel-islev-bozuklugu', en: 'post-ssri-sexual-dysfunction-pssd' },
  { key: 'antipsychotics-and-sexual-function', tr: 'antipsikotikler-ve-cinsel-islev', en: 'antipsychotics-and-sexual-function' },
  { key: 'antipsychotic-hyperprolactinemia', tr: 'antipsikotik-iliskili-hiperprolaktinemi', en: 'antipsychotic-induced-hyperprolactinemia' },
  { key: 'mood-stabilizers-and-sexuality', tr: 'duygudurum-dengeleyiciler-ve-cinsellik', en: 'mood-stabilizers-and-sexuality' },
  { key: 'antidepressants-comparative-sexual-profile', tr: 'antidepresanlarin-karsilastirmali-cinsel-yan-etki-profilleri', en: 'comparative-sexual-side-effect-profiles-of-antidepressants' },
  { key: 'clinical-management-medication-sexual-side-effects', tr: 'ilac-iliskili-cinsel-yan-etkilerin-klinik-yonetimi', en: 'clinical-management-of-medication-sexual-side-effects' },
  { key: 'hormones-and-sexual-function', tr: 'hormonlar-ve-cinsel-islev', en: 'hormones-and-sexual-function' },
  { key: 'dopamine-agonists-and-impulse-control', tr: 'dopamin-agonistleri-ve-durtu-kontrol-sorunlari', en: 'dopamine-agonists-and-impulse-control' },
  { key: 'principles-of-sex-therapy', tr: 'cinsel-terapinin-temel-ilkeleri', en: 'core-principles-of-sex-therapy' },
  { key: 'psychoeducation-and-sexual-myths', tr: 'psikoegitim-ve-cinsel-mitler', en: 'psychoeducation-and-sexual-myths' },
  { key: 'sensate-focus', tr: 'sensate-focus-yaklasimi', en: 'sensate-focus-approach' },
  { key: 'cognitive-behavioral-sex-therapy', tr: 'bilissel-davranisci-cinsel-terapi', en: 'cognitive-behavioral-sex-therapy' },
  { key: 'couple-based-sex-therapy', tr: 'cift-temelli-cinsel-terapi', en: 'couple-based-sex-therapy' },
  { key: 'mindfulness-sex-therapy', tr: 'farkindalik-temelli-cinsel-mudahaleler', en: 'mindfulness-based-interventions' },
  { key: 'trauma-informed-sex-therapy', tr: 'travma-duyarli-cinsel-terapi', en: 'trauma-informed-sex-therapy' },
  { key: 'multidisciplinary-pelvic-floor-approach', tr: 'multidisipliner-pelvik-taban-yaklasimi', en: 'multidisciplinary-pelvic-floor-approach' },
  { key: 'attachment-patterns-and-intimacy', tr: 'baglanma-oruntuleri-ve-cinsel-yakinlik', en: 'attachment-patterns-and-sexual-intimacy' },
  { key: 'sexual-desire-discrepancy', tr: 'cinsel-istek-farkliliklari', en: 'sexual-desire-discrepancies' },
  { key: 'emotional-intimacy-and-communication', tr: 'duygusal-yakinlik-ve-iletisim', en: 'emotional-intimacy-and-communication' },
  { key: 'rejection-sensitivity-and-sexual-self-esteem', tr: 'reddedilme-hassasiyeti-ve-cinsel-ozsaygi', en: 'rejection-sensitivity-and-sexual-self-esteem' },
  { key: 'relationship-conflict-and-sexual-function', tr: 'iliski-catismasi-ve-cinsel-islev', en: 'relationship-conflict-and-sexual-function' },
  { key: 'sexual-satisfaction-and-quality-of-life', tr: 'cinsel-doyum-ve-yasam-kalitesi', en: 'sexual-satisfaction-and-quality-of-life' },
  { key: 'compulsive-sexual-behaviour-disorder-csbd', tr: 'kompulsif-cinsel-davranis-bozuklugu-csbd', en: 'compulsive-sexual-behaviour-disorder-csbd' },
  { key: 'paraphilias-and-paraphilic-disorders', tr: 'parafili-ve-parafilik-bozukluklarin-ayrimi', en: 'paraphilias-and-paraphilic-disorders-distinction' },
  { key: 'sexual-orientation-and-mental-health', tr: 'cinsel-yonelim-ve-ruh-sagligi', en: 'sexual-orientation-and-mental-health' },
  { key: 'gender-identity-and-mental-health', tr: 'cinsiyet-kimligi-ve-ruh-sagligi', en: 'gender-identity-and-mental-health' },
  { key: 'sexual-trauma-and-psychological-effects', tr: 'cinsel-travma-ve-psikolojik-etkileri', en: 'sexual-trauma-and-psychological-effects' },
  { key: 'consent-boundaries-and-safety', tr: 'riza-sinirlar-ve-guvenlik', en: 'consent-boundaries-and-safety' },
  { key: 'menopause-and-sexual-health', tr: 'menopoz-ve-cinsel-saglik', en: 'menopause-and-sexual-health' },
  { key: 'perinatal-period-and-sexual-health', tr: 'perinatal-donem-ve-cinsel-saglik', en: 'perinatal-period-and-sexual-health' },
  { key: 'chronic-illness-and-sexual-function', tr: 'kronik-hastaliklar-ve-cinsel-islev', en: 'chronic-illness-and-sexual-function' },
  { key: 'sexual-history-taking', tr: 'cinsel-oyku-alma', en: 'sexual-history-taking' },
  { key: 'biopsychosocial-psychosexual-formulation', tr: 'biyopsikososyal-psikoseksuel-formulasyon', en: 'biopsychosocial-psychosexual-formulation' },
  { key: 'differential-diagnosis-sexual-dysfunctions', tr: 'cinsel-islev-bozukluklarinda-ayirici-tani', en: 'differential-diagnosis-of-sexual-dysfunctions' },
  { key: 'sexual-function-assessment-scales', tr: 'cinsel-islev-degerlendirme-olcekleri', en: 'sexual-function-assessment-scales' },
  { key: 'multidisciplinary-referral-and-care-planning', tr: 'multidisipliner-yonlendirme-ve-tedavi-planlamasi', en: 'multidisciplinary-referral-and-care-planning' }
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
const SEXUAL_HEALTH_MODULE_MAP = buildLookupMap(SEXUAL_HEALTH_MODULE_ALIASES);
const SEXUAL_HEALTH_TOPIC_MAP = buildLookupMap(SEXUAL_HEALTH_TOPIC_ALIASES);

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

export function resolveSexualHealthSlugAlias(rawTarget: string, lang: 'tr' | 'en'): string {
  const clean = rawTarget.trim();
  const lower = clean.toLowerCase();
  if (lower.startsWith('modul/') || lower.startsWith('module/')) {
    const modRaw = lower.startsWith('modul/') ? lower.slice('modul/'.length) : lower.slice('module/'.length);
    const mod = SEXUAL_HEALTH_MODULE_MAP.get(modRaw);
    const slug = mod ? (lang === 'en' ? mod.en : mod.tr) : modRaw;
    return lang === 'en' ? `module/${slug}` : `modul/${slug}`;
  }
  const directMod = SEXUAL_HEALTH_MODULE_MAP.get(lower);
  if (directMod) {
    return lang === 'en' ? `module/${directMod.en}` : `modul/${directMod.tr}`;
  }
  const topic = SEXUAL_HEALTH_TOPIC_MAP.get(lower);
  if (topic) {
    return lang === 'en' ? topic.en : topic.tr;
  }
  return clean;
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
