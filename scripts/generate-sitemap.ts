// scripts/generate-sitemap.ts
// Single-source-of-truth bilingual SEO generator:
// Emits sitemap.xml, sitemap-tr.xml, sitemap-en.xml,
// public/seo-routes.json, public/llms.txt, public/llms-full.txt,
// SEO_KEYWORD_REGISTRY.json, and SEO_CONTENT_MAP.json.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { SCALES_DATA } from '../src/data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../src/data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../src/data/specialAreasData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import {
  EXPANDED_AZ_ENTRIES,
  TOTAL_ENCYCLOPEDIA_COUNT
} from '../src/data/psychiatryAZ/expandedAZCatalog';
import {
  DRAFT_PATIENT_GUIDES,
  PATIENT_GUIDE_REGISTRY
} from '../src/data/publicationRegistry';
import {
  DEFENSE_MECHANISMS_DATA,
  PSYCHODYNAMIC_INSIGHTS_TR,
  PSYCHODYNAMIC_SCHOOLS_DATA
} from '../src/data/psychodynamicsData';
import { PSYCHOLOGY_EXPANDED_CONCEPTS } from '../src/data/psychodynamicsExpandedData';
import { RESEARCH_STUDIES_DATA } from '../src/data/researchHubData';
import { RESEARCH_METHODOLOGY_DATA } from '../src/data/researchMethodologyData';
import { CLINICAL_COMPARISONS_DATA } from '../src/data/clinicalComparisonsData';
import { NEUROSCIENCE_CONCEPTS_DATA } from '../src/data/neuroscienceEducationData';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../src/data/officialGuidelinesRegistry';
import { THERAPIES_DATA } from '../src/data/patientTherapiesData';
import { MSE_DATA } from '../src/data/mseData';
import {
  ANTIPSYCHOTIC_EQUIVALENCE_DATA,
  BENZODIAZEPINE_DATA,
  CYP_MATRIX_DATA,
  QTC_RISK_DATA
} from '../src/data/clinicalTablesData';
import {
  SEXUAL_HEALTH_BIBLIOGRAPHY_MAP,
  SEXUAL_HEALTH_GUIDELINES,
  SEXUAL_HEALTH_MODULES,
  SEXUAL_HEALTH_TEXTBOOKS,
  SEXUAL_HEALTH_TOPICS
} from '../src/data/sexualHealthData';
import {
  MERAK_ARCHIVE_PAGE_SIZE,
  MERAK_ARCHIVE_TOTAL_PAGES,
  MERAK_CATEGORIES_MAP,
  MERAK_EDITORIAL_NOTE,
  MERAK_ENTRIES,
  MERAK_SOURCES,
  filterMerakArchiveEntries,
  getMerakArchiveTargetId,
  getMerakSourcesForEntry
} from '../src/data/merakData';
import {
  PHENOMENA_CATEGORIES,
  PHENOMENA_CATEGORIES_MAP,
  PHENOMENA_STANDALONE_TERMS,
  getPhenomenaStandaloneSummary
} from '../src/data/phenomenaData';
import {
  RARE25_STANDALONE_CONCEPTS,
  extractRare25DomainLabel,
  getExisting20ForPhenomenaId
} from '../src/data/psychopediaAddendumData';
import {
  NEUROPSYCHIATRY_CATEGORIES,
  NEUROPSYCHIATRY_CATEGORY_MAP,
  NEUROPSYCHIATRY_TOPICS,
  NEUROPSYCHIATRY_TOPICS_BY_CATEGORY,
  resolveNeuropsychTopicRef
} from '../src/data/neuropsychiatry';
import {
  ENGLISH_EXPERIMENTAL_META,
  ENGLISH_DISORDER_GUIDES,
  ENGLISH_DISORDER_NAMES,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_SCALE_TITLES,
  ENGLISH_SCALE_CODES,
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  ENGLISH_AZ_CATEGORIES,
  ENGLISH_ENTRY_TYPE_LABELS,
  ENGLISH_EMERGENCY_META,
  ENGLISH_SPECIAL_AREA_META,
  ENGLISH_THERAPIES_DATA,
  ENGLISH_MYTHS_DATA,
  ENGLISH_MEDICATION_FAQS,
  cleanEnglishBrandList
} from '../src/i18n/enContentMap';
import { CLINICAL_GUIDELINES_DATA_EN } from '../src/i18n/enGuidelinesData';
import { SPECIAL_AREAS_DATA_EN } from '../src/i18n/enProtocolsPart1';
import {
  ACADEMIC_REFERENCES_DATA_EN,
  OFFICIAL_GUIDELINES_REGISTRY_EN
} from '../src/i18n/enOfficialRegistryAndRefs';
import { PSYCHIATRIC_FACTS_50 } from '../src/data/psychiatricFactsData';
import { ACADEMIC_REFERENCES_DATA } from '../src/data/referencesData';
import { MSE_DATA_EN } from '../src/i18n/enMseGroups';
import { DISORDERS_PATIENT_DATA, type DisorderKey } from '../src/data/patientGuidesData';
import {
  AFFINITY_EN_MAP,
  getLocalizedDisorder,
  getLocalizedMedication,
  getLocalizedScale
} from '../src/i18n/enClinicalData';
import { findAnyAZEntryBySlug, getLocalizedSymptom, getSymptomEnSlug, toKebabSlug } from '../src/i18n/enSymptomsData';
import { EXPANDED_AZ_ROUTE_META_LIST, EXPANDED_AZ_ROUTE_ALIASES } from '../src/data/psychiatryAZ/expandedAZRouteIndex';
import { buildUniversalSemanticSeo } from './semanticSeoEngine';
import {
  reconcileSeoLastmodManifest,
  type SeoLastmodManifest
} from './seoLastmodHelper';
import {
  ACTIVE_PATIENT_CONDITION_PAIRS,
  PSYCHODYNAMIC_TITLES,
  RouteState,
  getRoutePath,
  getSeoMetadataForRoute
} from '../src/utils/seoConfig';
import { MEDCALC_META_ITEMS } from '../src/data/medCalcMeta';
import { LAB_ATLAS_META_ITEMS } from '../src/data/labAtlasMeta';
import { MEDPSYCH_META_ITEMS } from '../src/data/medPsychNexusMeta';
import {
  ADVERSE_EFFECT_CATEGORY_LABELS,
  ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL,
  ADVERSE_EFFECTS_EVIDENCE_METHOD,
  ADVERSE_EFFECTS_LEGACY_SLUG_MAP,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES,
  mapConfidenceLabel
} from '../src/data/psychiatricAdverseEffectsData';
import { MEDCALC_DETAILS_BY_ID } from '../src/data/medCalcRegistry';
import { LAB_ATLAS_BY_ID } from '../src/data/labAtlasData';
import { MEDPSYCH_BY_ID } from '../src/data/medPsychNexusData';
import {
  getConnectionHref,
  getConnectionLabel,
  getContextualRelatedLinksForSymptom,
  getContextualRelatedLinksForDisorder,
  getContextualRelatedLinksForMedication
} from '../src/data/clinicalConnections';
import {
  EVIDENCE_SUMMARY_CARDS,
  VERIFIED_REGULATORY_UPDATES
} from '../src/data/prescribingEvidenceAdapter';

import { resolveConfiguredPrimaryDomain, SECONDARY_MAIN_DOMAIN } from '../src/utils/domainConfig';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');

const PRIMARY_DOMAIN = resolveConfiguredPrimaryDomain();
const PRIMARY_HOST = new URL(PRIMARY_DOMAIN).hostname;
const TODAY = new Date().toISOString().split('T')[0];

interface PrerenderLink {
  label: string;
  href: string;
}

const dedupeLinks = (items: PrerenderLink[]): PrerenderLink[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.href)) return false;
    seen.add(item.href);
    return true;
  });
};

const AZ_HEADING_STOP_WORDS = new Set([
  'nedir',
  'what',
  'is',
  'are',
  'how',
  'why',
  'does',
  'the',
  'and',
  've',
  'ile',
  'vs',
  'key',
  'differences',
  'symptoms',
  'disorder',
  'response',
  'therapy',
  'guide',
  'overview',
  'in',
  'of',
  'for',
  'to',
  'a',
  'an'
]);

const normalizeAzHeadingTokens = (str: string): string[] =>
  str
    .toLocaleLowerCase('tr-TR')
    .replace(/[^a-zçğıöşü0-9]+/gi, ' ')
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2)
    .map((t) => (t.length >= 5 && t.endsWith('s') ? t.slice(0, -1) : t));

const formatAZHeading = (
  rawLabel: string,
  rawTerm: string,
  requireExistingParen = false
): string => {
  let label = rawLabel.trim();
  const term = rawTerm.trim();
  if (/^What is Salience Network\b/i.test(label)) {
    label = label.replace(/^What is\s+/i, '').replace(/\?$/, '');
  }
  if (!term) return label;
  if (requireExistingParen && !(label.includes('(') && label.includes(')'))) {
    return label === term ? label : `${label} (${term})`;
  }
  const normLabel = label.toLocaleLowerCase('tr-TR').replace(/[?!.:]+$/g, '').trim();
  const normTerm = term.toLocaleLowerCase('tr-TR').trim();
  if (normLabel === normTerm || normLabel.includes(normTerm)) {
    return label;
  }
  const labelTokenSet = new Set(normalizeAzHeadingTokens(label));
  const termSegments = term.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean);
  const allTermTokens = normalizeAzHeadingTokens(term).filter((t) => !AZ_HEADING_STOP_WORDS.has(t));
  if (allTermTokens.length > 0 && allTermTokens.every((t) => labelTokenSet.has(t))) {
    return label;
  }
  if (termSegments.some((seg) => {
    const segTokens = normalizeAzHeadingTokens(seg).filter((t) => !AZ_HEADING_STOP_WORDS.has(t));
    return segTokens.length > 0 && segTokens.every((t) => labelTokenSet.has(t));
  })) {
    return label;
  }
  if (term.includes('(') && term.includes(')')) {
    const headOnly = term.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    const headTokens = normalizeAzHeadingTokens(headOnly).filter((t) => !AZ_HEADING_STOP_WORDS.has(t));
    if (headTokens.length > 0 && headTokens.every((t) => labelTokenSet.has(t))) {
      return label;
    }
  }
  return `${label} (${term})`;
};

const PATIENT_CONDITION_CROSSLINK_MAP: Record<
  string,
  { disorderId?: string; scaleId?: string; azSlugTr?: string }
> = {
  depression: { disorderId: 'mdd', scaleId: 'phq9', azSlugTr: 'depresyon-nedir' },
  anxiety: { disorderId: 'gad', scaleId: 'gad7', azSlugTr: 'anksiyete-nedir' },
  panic: { disorderId: 'panic', scaleId: 'pdss', azSlugTr: 'panik-atak' },
  bipolar: { disorderId: 'bipolar', scaleId: 'ymrs', azSlugTr: 'mani-nedir' },
  ocd: { disorderId: 'ocd', scaleId: 'ybocs', azSlugTr: 'takinti-okb' },
  adhd: { disorderId: 'adhd', scaleId: 'asrs', azSlugTr: 'dikkat-eksikligi' },
  ptsd: { disorderId: 'ptsd', scaleId: 'caps', azSlugTr: 'travma-tssb' },
  social_anxiety: { disorderId: 'social_anxiety', scaleId: 'gad7', azSlugTr: 'sosyal-fobi' },
  insomnia: { disorderId: 'insomnia', azSlugTr: 'uykusuzluk' },
  somatization: { disorderId: 'somatic', scaleId: 'phq15', azSlugTr: 'hastalik-kaygisi' },
  schizophrenia: { disorderId: 'schizophrenia', scaleId: 'panss', azSlugTr: 'psikoz-nedir' },
  eating_disorders: { disorderId: 'anorexia', azSlugTr: 'yeme-bozuklugu' },
  burnout: { disorderId: 'adjustment_disorder', azSlugTr: 'tukenmislik' },
  addiction: { disorderId: 'alcohol_use', scaleId: 'audit', azSlugTr: 'bagimlilik' },
  grief: { disorderId: 'prolonged_grief', scaleId: 'icg_yas', azSlugTr: 'uzamis-yas' },
  borderline: { disorderId: 'borderline', scaleId: 'borderline_best', azSlugTr: 'duygu-duzenleme-guclugu' },
  specific_phobia: { disorderId: 'specific_phobia', azSlugTr: 'kacinma-ogrenmesi-ve-guvenlik-davranislari' },
  agoraphobia: { disorderId: 'agoraphobia', azSlugTr: 'agorafobi-nedir' },
  postpartum: { disorderId: 'perinatal_depression', scaleId: 'edsdo', azSlugTr: 'perinatal-anksiyete-ve-postpartum-takintilar' },
  pmdd: { disorderId: 'pmdd', azSlugTr: 'premenstruel-disforik-bozukluk-pmdb-cerceve' },
  dissociative: { disorderId: 'did', azSlugTr: 'dissosiyasyon-nedir' },
  bdd: { disorderId: 'bdd', azSlugTr: 'beden-dismorfik-algisi-ve-ayna' },
  trichotillomania: { disorderId: 'trichotillomania', azSlugTr: 'trikotillomani-ve-bfrb' },
  dementia: { disorderId: 'alzheimer_ncd', scaleId: 'mmse', azSlugTr: 'demans-davranissal-belirti' },
  autism: { disorderId: 'autism_spectrum', azSlugTr: 'kardiyak-ve-sosyal-maskeleme-otizm' },
  childhood_adhd: { disorderId: 'childhood_adhd', azSlugTr: 'yurutucu-islev-bozuklugu' },
  tourette_tic: { disorderId: 'tourette_tic', azSlugTr: 'stereotipi-nedir' },
  excoriation: { disorderId: 'excoriation', azSlugTr: 'kompulsivite-nedir' },
  binge_eating: { disorderId: 'binge_eating', azSlugTr: 'istah-kilo-degisimi' },
  postpartum_psychosis: { disorderId: 'postpartum_psychosis', azSlugTr: 'postpartum-psikoz-acil-farki' }
};

const buildPatientConditionRelatedLinks = (
  guideKey: string,
  lang: 'tr' | 'en',
  fallbackLinks: PrerenderLink[]
): PrerenderLink[] => {
  const mapping = PATIENT_CONDITION_CROSSLINK_MAP[guideKey];
  if (!mapping) return fallbackLinks;
  const links: PrerenderLink[] = [];

  if (mapping.disorderId) {
    const dis = DISORDERS_DATA.find((d) => d.id === mapping.disorderId);
    if (dis) {
      const disLabel =
        lang === 'en'
          ? `${ENGLISH_DISORDER_NAMES[dis.id] || dis.name} — Clinical Reference`
          : `${dis.name} — Klinik Tanı Rehberi`;
      links.push({
        label: disLabel,
        href: getRoutePath('professional', 'disorders', dis.id, lang)
      });
    }
  }

  if (mapping.azSlugTr) {
    const sym = COMMON_SYMPTOMS_DATA.find((s) => s.slug === mapping.azSlugTr);
    if (sym) {
      const localized = lang === 'en' ? getLocalizedSymptom(sym, 'en') : sym;
      links.push({
        label: localized.label,
        href: getRoutePath('patient', undefined, `belirtiler/${sym.slug}`, lang)
      });
    } else {
      const exp = EXPANDED_AZ_ENTRIES.find((e) => e.slug === mapping.azSlugTr);
      if (exp) {
        links.push({
          label: lang === 'en' ? exp.labelEn : exp.labelTr,
          href: getRoutePath('patient', undefined, `belirtiler/${lang === 'en' ? exp.enSlug : exp.slug}`, lang)
        });
      }
    }
  }

  if (mapping.scaleId) {
    const scale = SCALES_DATA.find((s) => s.id === mapping.scaleId);
    if (scale) {
      const scaleTitle =
        lang === 'en'
          ? `${ENGLISH_SCALE_TITLES[scale.id] || scale.name} (${ENGLISH_SCALE_CODES[scale.id] || scale.code})`
          : `${scale.name} (${scale.code})`;
      links.push({
        label: scaleTitle,
        href: getRoutePath('professional', 'scales', scale.id, lang)
      });
    }
  }

  return dedupeLinks([...links, ...fallbackLinks]);
};

export interface SemanticSectionBlock {
  heading: string;
  paragraphs?: string[];
  listType?: 'ul' | 'ol';
  items?: string[];
  definitionList?: Array<{ term: string; description: string }>;
}

export interface SemanticTableBlock {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface SemanticWarningBlock {
  title: string;
  items: string[];
}

export interface SemanticRoutePayload {
  summaryMeta?: Array<{ label: string; value: string }>;
  editorialNote?: string;
  warnings?: SemanticWarningBlock[];
  sections?: SemanticSectionBlock[];
  tables?: SemanticTableBlock[];
  citations?: string[];
}

export interface SerializedSeoRoute extends SemanticRoutePayload {
  path: string;
  lang: 'tr' | 'en';
  cluster: string;
  audience: 'public' | 'clinician' | 'both';
  intent: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: string;
  ogLocale: 'tr_TR' | 'en_US';
  noIndex: boolean;
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  alternateUrls: {
    tr: string;
    en: string;
    xDefault: string;
  };
  h1: string;
  lead: string;
  bullets: string[];
  relatedLinks: PrerenderLink[];
  breadcrumbs: Array<{ name: string; url: string }>;
  dateModified?: string;
  jsonLd?: Record<string, unknown>;
}

interface RoutePairSpec {
  routeBase: Omit<RouteState, 'lang'>;
  cluster: string;
  audience: 'public' | 'clinician' | 'both';
  intent: string;
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  h1Tr: string;
  h1En: string;
  leadTr: string;
  leadEn: string;
  bulletsTr: string[];
  bulletsEn: string[];
  relatedTr: PrerenderLink[];
  relatedEn: PrerenderLink[];
  semanticTr?: SemanticRoutePayload;
  semanticEn?: SemanticRoutePayload;
  forceNoIndex?: boolean;
  includeImageInSitemap?: boolean;
}

const CORE_PILLAR_LINKS_TR: PrerenderLink[] = [
  { label: 'Psikiyatri nedir?', href: '/bireysel/belirtiler/psikiyatri-nedir' },
  { label: 'Psikiyatrist nedir?', href: '/bireysel/belirtiler/psikiyatrist-nedir' },
  { label: 'Psikiyatrist ve psikolog farkı', href: '/bireysel/belirtiler/psikiyatrist-psikolog-farki' },
  { label: 'Psikiyatri neye bakar?', href: '/bireysel/belirtiler/psikiyatri-neye-bakar' },
  { label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' },
  { label: 'Klinik Portal (Hekimler İçin)', href: '/klinik' }
];

const CORE_PILLAR_LINKS_EN: PrerenderLink[] = [
  { label: 'What Is Psychiatry?', href: '/en/everyone/symptoms/what-is-psychiatry' },
  { label: 'What Is a Psychiatrist?', href: '/en/everyone/symptoms/what-is-a-psychiatrist' },
  { label: 'Psychiatrist vs. Psychologist', href: '/en/everyone/symptoms/psychiatrist-vs-psychologist' },
  { label: 'What Does Psychiatry Treat?', href: '/en/everyone/symptoms/what-does-psychiatry-treat' },
  { label: 'Symptoms & Psychiatry A–Z', href: '/en/everyone/symptoms' },
  { label: 'Clinical Portal (Clinicians)', href: '/en/clinical' }
];

const activeScales = SCALES_DATA.filter(s => s.scoringEnabled !== false);
const disabledScales = SCALES_DATA.filter(s => s.scoringEnabled === false);

const TR_MEDICATION_FAQS: Array<{ q: string; a: string }> = [
  {
    q: 'Antidepresanlar bağımlılık yapar mı?',
    a: 'Hayır. Antidepresanlar, antipsikotikler ve duygudurum dengeleyiciler aşerme veya öfori arama ile giden tipik madde bağımlılığı örüntüsü oluşturmaz. İlaç aniden kesildiğinde görülebilen baş dönmesi, elektrik çarpması hissi veya huzursuzluk fizyolojik uyum tepkisidir (kesilme sendromu). Hekim kontrolünde haftalara yayılarak kademeli azaltıldığında bu belirtiler belirgin biçimde hafifletilir.'
  },
  {
    q: 'Psikiyatri ilaçları ne kadar sürede etki göstermeye başlar?',
    a: 'Uyku düzenleyiciler ve anksiyolitikler ilk saatlerde, stimülanlar aynı gün etki gösterirken; antidepresanların klinik belirtilerde belirgin düzelme sağlaması genellikle 2 ila 6 hafta sürer. İlk günlerde görülebilen hafif uyum belirtileri sıklıkla 1–2 haftada yatışır.'
  },
  {
    q: 'Antidepresanlar duygusal küntleşmeye neden olur mu?',
    a: 'Bazı bireylerde özellikle yüksek doz SSRI kullanımında duygusal düzleşme görülebilir; kalıcı kişilik değişimi değildir. Hekim değerlendirmesiyle doz ayarı veya molekül değişikliği ile yönetilebilir.'
  },
  {
    q: 'Bir doz ilacımı almayı unutursam ne yapmalıyım?',
    a: 'Çoğu günlük ilaçta hatırladığınızda alın; bir sonraki doz saati yaklaşmışsa unutulan dozu atlayın ve ASLA çift doz almayın. Klozapin (>48 saat ara) veya lamotrijin (~5 gün ara) gibi ilaçlarda tam doza hekime danışmadan yeniden başlanmamalıdır.'
  },
  {
    q: 'Cinsel yan etkiler yaşarsam ne yapmalıyım?',
    a: 'SSRI/SNRI grubunda libido azalması veya orgazm gecikmesi sık görülür ve hekim eşliğinde doz ayarı ya da molekül değişikliği ile çoğunlukla yönetilir. Nadiren kesilme sonrası uzayan cinsel belirtiler bildirilmiştir; ilacı aniden bırakmadan hekiminizle görüşün.'
  },
  {
    q: 'Psikiyatrik ilaç tedavisi ne kadar sürmelidir?',
    a: 'İlk depresyon veya panik atağında tam düzelme sonrası nüksü önlemek için genellikle en az 6–9 ay koruyucu tedavi önerilir; yineleyen ataklarda veya bipolar bozukluk ile şizofrenide daha uzun süreli koruyucu izlem gerekir.'
  },
  {
    q: 'İlaç güvenli şekilde nasıl bırakılır?',
    a: 'Hekim değerlendirmesi olmadan aniden kesilmemelidir. Haftalara veya aylara yayılan kademeli azaltma (tapering) kesilme belirtilerini azaltır ve nüks izlemini güvenceye alır.'
  },
  {
    q: 'Psikiyatri ilaçları kilo aldırır mı?',
    a: 'Risk ilaca göre belirgin biçimde değişir; bazı ajanlar iştah ve metabolik yükü artırırken bazıları kilo açısından daha nötrdür. Tedavi planı metabolik risk profiline göre bireyselleştirilir.'
  },
  {
    q: 'İlaç kullanırken alkol tüketebilir miyim?',
    a: 'Alkol merkezi sinir sistemini baskılayarak sedasyonu, uyku bozulmasını, ertesi gün kaygısını ve hepatik/ilaç etkileşimlerini artırır; tedavi süresince alkolden kaçınılmalıdır.'
  },
  {
    q: 'Hafif ve orta düzey durumlarda terapi mi yoksa ilaç mı daha etkilidir?',
    a: 'Hafif-orta depresyon ve anksiyetede kanıta dayalı BDT temel ilk basamak seçeneklerdendir. Şiddetli depresyon, bipolar bozukluk ve psikotik bozukluklarda ise farmakoterapi psikososyal destekle birlikte temel tedavidir.'
  }
];

const HOME_PORTAL_LINKS_TR: PrerenderLink[] = dedupeLinks([
  ...CORE_PILLAR_LINKS_TR,
  { label: 'Keşfet Panosu', href: '/kesfet' },
  { label: 'Herkes İçin Psikiyatri', href: '/bireysel' },
  { label: 'Ruh Sağlığı Durumları (30 Rehber)', href: '/bireysel/hastaliklar' },
  { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' },
  { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' },
  { label: '50 Ruh Sağlığı Gerçeği & Yanlışlar', href: '/bireysel/yaklasimlar-ve-bilgiler' },
  { label: 'Acil Destek Hatları (112 / 115 / 182)', href: '/bireysel/acil-durumlar' },
  { label: 'Çocuk ve Ergen Psikiyatrisi', href: '/cocuk-ergen-psikiyatrisi' },
  { label: 'Cinsellik & Psikoloji (8 Modül)', href: '/cinsellik-ve-psikoloji' },
  { label: 'Klinik Nöropsikiyatri (12 Alan · 96 Başlık)', href: '/noropsikiyatri' },
  { label: 'Evidence Hub — Bilimsel Kanıt Merkezi', href: '/kanit-merkezi' },
  { label: 'Kanıt Ağı — Bilimsel Bilgi Ağı', href: '/kanit-agi' },
  { label: 'Klinik Farmakoloji & Farmakovijilans', href: '/ilaclar' },
  { label: 'Reçeteleme Asistanı (Renal / Hepatik / Kardiyak)', href: '/receteleme-asistani' },
  { label: 'Araştırmalar & Bilimsel Yenilikler', href: '/arastirmalar' },
  { label: 'Akademik Kaynaklar Merkezi', href: '/kaynaklar' },
  { label: 'Deneysel 3D Laboratuvar (10 Simülasyon)', href: '/deneysel' },
  { label: 'Psikodinamik İçgörüler (20 Okuma)', href: '/psikodinamik' },
  { label: 'Psychopedia · Zihin Ansiklopedisi', href: '/psychopedia' },
  { label: 'Merak · Fenomenoloji Arşivi (100 Kavram)', href: '/merak' },
  { label: 'Phenomena · Kavramsal Dizin', href: '/phenomena' },
  { label: 'Hakkında · TRPsych Labs', href: '/hakkinda' },
  { label: 'Hikâyemiz', href: '/hikayemiz' },
  { label: 'İletişim & Geri Bildirim', href: '/iletisim' },
  { label: 'Kullanım Koşulları & Gizlilik', href: '/kullanim-kosullari' }
]);

const HOME_PORTAL_LINKS_EN: PrerenderLink[] = dedupeLinks([
  ...CORE_PILLAR_LINKS_EN,
  { label: 'Explore Dashboard', href: '/en/explore' },
  { label: 'Psychiatry for Everyone', href: '/en/everyone' },
  { label: 'Mental Health Conditions (30 Guides)', href: '/en/everyone/conditions' },
  { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' },
  { label: 'Psychiatric Medications FAQ', href: '/en/everyone/medications-faq' },
  { label: '50 Mental Health Facts & Myths', href: '/en/everyone/facts-myths' },
  { label: 'Emergency & Crisis Helplines', href: '/en/everyone/emergency' },
  { label: 'Child & Adolescent Psychiatry', href: '/en/child-adolescent-psychiatry' },
  { label: 'Sexuality & Psychology (8 Modules)', href: '/en/sexuality-and-psychology' },
  { label: 'Clinical Neuropsychiatry (12 Domains · 96 Topics)', href: '/en/neuropsychiatry' },
  { label: 'Evidence Hub', href: '/en/evidence-hub' },
  { label: 'Evidence Constellation', href: '/en/evidence-constellation' },
  { label: 'Clinical Pharmacology & Pharmacovigilance', href: '/en/medications-hub' },
  { label: 'Prescribing Assistant (Renal / Hepatic / Cardiac)', href: '/en/prescribing-assistant' },
  { label: 'Research & Scientific Innovation Hub', href: '/en/research' },
  { label: 'Clinical Resources Center', href: '/en/resources' },
  { label: 'Experimental 3D Lab (10 Simulations)', href: '/en/experimental' },
  { label: 'Psychodynamic Readings (20 Essays)', href: '/en/psychodynamic' },
  { label: 'Psychopedia · Encyclopedia of Mind', href: '/en/psychopedia' },
  { label: 'Merak · The Curiosity Lab (100 Concepts)', href: '/en/curiosity' },
  { label: 'Phenomena · Conceptual Directory', href: '/en/phenomena' },
  { label: 'About · TRPsych Labs', href: '/en/about' },
  { label: 'Our Journey', href: '/en/journey' },
  { label: 'Contact & Editorial Feedback', href: '/en/contact' },
  { label: 'Terms of Use & Privacy', href: '/en/terms' }
]);

const routeSpecs: RoutePairSpec[] = [
  // 1. Core Hubs
  {
    routeBase: { portal: 'home' },
    cluster: 'brand_home',
    audience: 'both',
    intent: 'brand_navigation',
    priority: '1.0',
    changefreq: 'daily',
    includeImageInSitemap: true,
    h1Tr: 'TRPsikiyatri — Psikiyatriye dair güvenilir, güncel ve bilimsel bilgiler',
    h1En: 'TRPsikiyatri — Physician-Led Psychiatry & Psychopharmacology Reference',
    leadTr: `TRPsikiyatri (${PRIMARY_HOST}), Psikiyatri Doktoru Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız, hekim liderliğinde bilimsel ve eğitici psikiyatri platformudur. ${DISORDERS_DATA.length} tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, ${TOTAL_ENCYCLOPEDIA_COUNT} Psikiyatri A–Z kavramı (${COMMON_SYMPTOMS_DATA.length} çekirdek kavram + ${EXPANDED_AZ_ENTRIES.length} genişletilmiş referans kavramı) ve klinik araçlar sunar.`,
    leadEn: `TRPsikiyatri (${PRIMARY_HOST}) is an independent, physician-led bilingual scientific psychiatry and psychopharmacology platform curated by Dr. Mehmet Doğuş Sönmez and TRPsych Labs, featuring ${DISORDERS_DATA.length} diagnostic guides, ${MEDICATIONS_DATA.length} medication monographs, ${TOTAL_ENCYCLOPEDIA_COUNT} Psychiatry A–Z concepts (${COMMON_SYMPTOMS_DATA.length} core concepts + ${EXPANDED_AZ_ENTRIES.length} expanded reference entries), and validated clinical tools.`,
    bulletsTr: [
      'Herkes İçin Psikiyatri: Depresyon, anksiyete, panik atak, bipolar, OKB, DEHB, TSSB ve psikoterapi rehberleri',
      `Psikiyatri A–Z Ansiklopedisi: ${TOTAL_ENCYCLOPEDIA_COUNT} belirti, sendrom ve klinik kavram (${COMMON_SYMPTOMS_DATA.length} çekirdek kavram + ${EXPANDED_AZ_ENTRIES.length} genişletilmiş referans)`,
      `Klinik Portal: ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, QTc/CrCl/CYP450 hesaplayıcıları`,
      `${activeScales.length} valide edilmiş interaktif klinik ölçek (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND)`
    ],
    bulletsEn: [
      'Psychiatry for Everyone: Plain-language medical guides on depression, anxiety, panic, bipolar, OCD, ADHD, PTSD, and therapies',
      `Psychiatry A–Z Encyclopedia: ${TOTAL_ENCYCLOPEDIA_COUNT} clinical symptoms, phenomena, and syndromes (${COMMON_SYMPTOMS_DATA.length} core concepts + ${EXPANDED_AZ_ENTRIES.length} expanded reference entries)`,
      `Clinical Portal: ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 disorder guides, ${MEDICATIONS_DATA.length} psychotropic monographs, and QTc/CrCl/CYP450 calculators`,
      `${activeScales.length} validated interactive psychiatric rating scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND)`
    ],
    relatedTr: HOME_PORTAL_LINKS_TR,
    relatedEn: HOME_PORTAL_LINKS_EN
  },
  {
    routeBase: { portal: 'explore' },
    cluster: 'platform_explore',
    audience: 'both',
    intent: 'brand_navigation',
    priority: '0.95',
    changefreq: 'daily',
    includeImageInSitemap: true,
    h1Tr: 'Keşfet — TRPsikiyatri Modüller, Klinik Araçlar ve Kaynaklar',
    h1En: 'Explore — TRPsikiyatri Clinical Tools, Guides & 3D Labs',
    leadTr: `TRPsikiyatri Keşfet panosu üzerinden ${DISORDERS_DATA.length} tanı rehberi, ${MEDICATIONS_DATA.length} ilaç monografı, ${TOTAL_ENCYCLOPEDIA_COUNT} Psikiyatri A–Z kavramı, ${activeScales.length} aktif klinik ölçek (${disabledScales.length} referans ölçek özeti), QTc/CYP450 hesaplayıcıları ve 10 interaktif 3D laboratuvara tek noktadan ulaşın.`,
    leadEn: `Unified Explore directory connecting ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 disorder guides, ${MEDICATIONS_DATA.length} medication monographs, ${TOTAL_ENCYCLOPEDIA_COUNT} Psychiatry A–Z concepts, ${activeScales.length} active clinical scales (${disabledScales.length} reference-only summaries), QTc/CYP450 tools, and 10 interactive 3D labs.`,
    bulletsTr: [
      'Ruh Sağlığı, Klinik Psikiyatri, Psikodinamik, Psikofarmakoloji ve Psikiyatri A–Z modülleri',
      `${activeScales.length} aktif interaktif skorlanan ölçek ve ${disabledScales.length} telif/referans özeti ayrımı`,
      'Klinik hesaplayıcılar, ilaç etkileşim radarı, acil psikiyatri, akademik kaynaklar ve TRPsych Labs 3D'
    ],
    bulletsEn: [
      'Direct access to Mental Health, Clinical Psychiatry, Psychodynamics, Psychopharmacology, and Psychiatry A–Z',
      `Clear separation between ${activeScales.length} active scoring scales and ${disabledScales.length} reference-only scale summaries`,
      'Clinical calculators, drug interaction radar, emergency protocols, academic library, and TRPsych Labs 3D'
    ],
    relatedTr: [
      { label: 'Herkes İçin Psikiyatri', href: '/bireysel' },
      { label: 'Klinik Portal', href: '/klinik' },
      { label: 'Psikofarmakoloji Monografları', href: '/klinik/tedaviler' },
      { label: 'Deneysel 3D Laboratuvar', href: '/deneysel' }
    ],
    relatedEn: [
      { label: 'Psychiatry for Everyone', href: '/en/everyone' },
      { label: 'Clinical Portal', href: '/en/clinical' },
      { label: 'Psychopharmacology Monographs', href: '/en/clinical/medications' },
      { label: 'Experimental 3D Lab', href: '/en/experimental' }
    ]
  },
  {
    routeBase: { portal: 'about' },
    cluster: 'brand_authority',
    audience: 'both',
    intent: 'brand_navigation',
    priority: '0.85',
    changefreq: 'monthly',
    includeImageInSitemap: true,
    h1Tr: 'Hakkında · TRPsych Labs ve Dr. Mehmet Doğuş Sönmez',
    h1En: 'About · TRPsych Labs & Dr. Mehmet Doğuş Sönmez',
    leadTr: 'TRPsikiyatri, Psikiyatri Doktoru Dr. Mehmet Doğuş Sönmez tarafından kurulan TRPsych Labs çatısı altındaki bağımsız bilimsel psikiyatri bilgi ve eğitim girişimidir.',
    leadEn: 'TRPsikiyatri is an independent physician-led scientific psychiatry education and clinical reference initiative developed under TRPsych Labs by Dr. Mehmet Doğuş Sönmez — Medical Doctor Working in Psychiatry.',
    bulletsTr: [
      'Bağımsız bilimsel yayın ve eğitim girişimi (kamu kurumu, hastane veya üniversite bağlılığı iddiası taşımaz)',
      `Birincil kanonik alan adı: ${PRIMARY_HOST} (ikincil aktif ana alan adı: psikiyatri.io; trpsikiyatri.org ve trpsikiyatri.online doğrudan ${PRIMARY_HOST} adresine 301 ile yönlendirilir)`,
      'DSM-5-TR, ICD-11, Maudsley, Stahl, APA, CANMAT, NICE ve TPD kaynaklarıyla uyumlu içerik politikası'
    ],
    bulletsEn: [
      'Independent physician-led scientific and educational platform (not affiliated with any ministry, hospital, or university authority)',
      `Primary canonical domain: ${PRIMARY_HOST} (secondary active main domain: psikiyatri.io; trpsikiyatri.org and trpsikiyatri.online 301-redirect directly to ${PRIMARY_HOST})`,
      'Evidence-based editorial methodology grounded in DSM-5-TR, ICD-11, Maudsley, Stahl, APA, CANMAT, NICE, and WHO guidance'
    ],
    relatedTr: [
      { label: 'İletişim & Editöryal Geri Bildirim', href: '/iletisim' },
      { label: 'Hikâyemiz · TRPsych Labs', href: '/hikayemiz' },
      ...CORE_PILLAR_LINKS_TR.slice(0, 4)
    ],
    relatedEn: [
      { label: 'Contact & Editorial Feedback', href: '/en/contact' },
      { label: 'Our Journey · TRPsych Labs', href: '/en/journey' },
      ...CORE_PILLAR_LINKS_EN.slice(0, 4)
    ]
  },
  {
    routeBase: { portal: 'journey' },
    cluster: 'brand_authority',
    audience: 'both',
    intent: 'brand_navigation',
    priority: '0.75',
    changefreq: 'monthly',
    h1Tr: 'Hikâyemiz · Klinik Nottan TRPsych Labs’a',
    h1En: 'Our Journey · From Clinical Pearls to TRPsych Labs',
    leadTr: 'TRPsych Labs’ın kişisel klinik başvuru notlarından PsikiyatriDB, PSYCHDS sürümleri ve bugünkü çift dilli bilimsel psikiyatri platformuna uzanan kronolojik gelişim hikâyesi.',
    leadEn: 'The chronological evolution of TRPsych Labs from personal clinical pearl notes through PsikiyatriDB and PSYCHDS editions to today’s bilingual scientific digital platform.',
    bulletsTr: [
      'Clinical Pearls DS arşiv notları, PsikiyatriDB (3 Eylül 2026) ve PSYCHDS sürümleri',
      'Çift dilli (TR/EN) klinik başvuru, psikofarmakoloji, psikodinamik ve 3D nörobilim mimarisi',
      'Arşiv belgeleri tarihsel bağlam sunar; güncel klinik kılavuz yerine geçmez'
    ],
    bulletsEn: [
      'Archival Clinical Pearls DS notes, PsikiyatriDB (September 3, 2026), and PSYCHDS editions',
      'Bilingual (TR/EN) clinical reference, psychopharmacology, psychodynamics, and 3D neurobiology architecture',
      'Historical artifacts document design evolution and are not published as current clinical guidance'
    ],
    relatedTr: [
      { label: 'Hakkında · TRPsych Labs', href: '/hakkinda' },
      { label: 'Araştırmalar Merkezi', href: '/arastirmalar' },
      { label: 'Deneysel 3D Laboratuvar', href: '/deneysel' }
    ],
    relatedEn: [
      { label: 'About · TRPsych Labs', href: '/en/about' },
      { label: 'Research Hub', href: '/en/research' },
      { label: 'Experimental 3D Lab', href: '/en/experimental' }
    ]
  },
  {
    routeBase: { portal: 'contact' },
    cluster: 'brand_authority',
    audience: 'both',
    intent: 'brand_navigation',
    priority: '0.75',
    changefreq: 'monthly',
    h1Tr: 'İletişim ve Editöryal Geri Bildirim · TRPsikiyatri',
    h1En: 'Contact & Editorial Feedback · TRPsikiyatri',
    leadTr: 'TRPsikiyatri ve TRPsych Labs projeleri için bilimsel geri bildirim, kaynak düzeltme önerileri ve resmi acil destek hatları (112, 182 MHRS, 115 YEDAM). Platform randevu veya uzaktan muayene hizmeti sunmaz.',
    leadEn: 'Editorial feedback, scientific reference corrections, and technical contact for TRPsikiyatri / TRPsych Labs, plus emergency crisis helplines (988, 112, 999). This platform does not provide clinical appointments or telehealth consultations.',
    bulletsTr: [
      'Acil psikiyatrik krizlerde 112 Acil Çağrı Merkezi veya en yakın acil servise başvurun',
      'Devlet hastaneleri randevu sistemi: 182 MHRS · Bağımlılık danışma hattı: 115 YEDAM',
      'Bilimsel kaynak önerisi ve editöryal düzeltme kanalları'
    ],
    bulletsEn: [
      'For psychiatric emergencies call 988 (US/Canada), 112 (EU/Turkey), or 999/111 (UK)',
      'Educational platform only — no medical prescribing, personal diagnosis, or appointment booking',
      'Editorial feedback and scientific citation updates for TRPsych Labs'
    ],
    relatedTr: [{ label: 'Hakkında · TRPsych Labs', href: '/hakkinda' }, { label: 'Kullanım Koşulları & Gizlilik', href: '/kullanim-kosullari' }, { label: 'Acil Destek Hatları', href: '/bireysel/acil-durumlar' }],
    relatedEn: [{ label: 'About · TRPsych Labs', href: '/en/about' }, { label: 'Terms & Privacy', href: '/en/terms' }, { label: 'Crisis Support Helplines', href: '/en/everyone/emergency' }]
  },
  {
    routeBase: { portal: 'legal' },
    cluster: 'brand_authority',
    audience: 'both',
    intent: 'brand_navigation',
    priority: '0.7',
    changefreq: 'monthly',
    h1Tr: 'Kullanım Koşulları, Gizlilik ve Tıbbi Sorumluluk · TRPsikiyatri',
    h1En: 'Terms of Use, Privacy Policy & Medical Disclaimer · TRPsikiyatri',
    leadTr: `TRPsikiyatri (${PRIMARY_HOST}) ve TRPsych Labs kullanım koşulları, KVKK/GDPR uyumlu veri toplamama ilkesi, telif hakkı çerçevesi ve tıbbi sorumluluk sınırları.`,
    leadEn: `Institutional terms of use, zero-tracking privacy policy, regulatory independence, and clinical scope boundaries for TRPsikiyatri (${PRIMARY_HOST}) and TRPsych Labs.`,
    bulletsTr: [
      'Yalnızca eğitim ve klinik karar destek hazırlığı amaçlıdır; tanı veya reçete yerine geçmez',
      'Klinik ölçekler ve hesaplayıcılar tarayıcıda çalışır; salt okunur /mcp sorguları kişisel veri veya günlük tutmaz',
      'Resmi reçeteleme için TİTCK, EMA ve FDA güncel KÜB/SmPC metinleri esastır'
    ],
    bulletsEn: [
      'Strictly for medical education and clinical decision-support preparation; not diagnosis or prescribing',
      'Clinical scales and calculators run locally in browser; read-only /mcp lookups are stateless with zero personal data logging',
      'Official national regulatory labeling (FDA, EMA, MHRA, TITCK) governs prescribing decisions'
    ],
    relatedTr: [
      { label: 'Hakkında · TRPsych Labs', href: '/hakkinda' },
      { label: 'İletişim & Editöryal Geri Bildirim', href: '/iletisim' },
      { label: 'Bilimsel Kanıt Merkezi (Evidence Hub)', href: '/kanit-merkezi' },
      { label: 'Klinik Kaynaklar Merkezi', href: '/kaynaklar' }
    ],
    relatedEn: [
      { label: 'About · TRPsych Labs', href: '/en/about' },
      { label: 'Contact & Editorial Feedback', href: '/en/contact' },
      { label: 'Evidence Hub', href: '/en/evidence-hub' },
      { label: 'Clinical Resources Center', href: '/en/resources' }
    ]
  },
  {
    routeBase: { portal: 'resources' },
    cluster: 'clinical_resources',
    audience: 'both',
    intent: 'academic_research',
    priority: '0.85',
    changefreq: 'weekly',
    h1Tr: 'Klinik Kaynaklar Merkezi | TRPsikiyatri',
    h1En: 'Clinical Resources Center | TRPsikiyatri',
    leadTr: 'Uluslararası psikiyatri kılavuzları, temel ders kitapları, psikotrop ilaç monografları, valide klinik ölçekler ve psikoterapi yaklaşımlarına tek merkezden erişin.',
    leadEn: 'Central directory for international psychiatry guidelines, foundational textbooks, psychotropic monographs, validated clinical rating scales, and landmark studies.',
    bulletsTr: [
      'CANMAT, APA, NICE, Maudsley, Stahl, DSM-5-TR, ICD-11 ve TPD kaynak haritası',
      `${ACADEMIC_REFERENCES_DATA.length} birincil akademik kaynak, kılavuz ve dönüm noktası çalışması`
    ],
    bulletsEn: [
      'CANMAT, APA, NICE, Maudsley, Stahl, DSM-5-TR, ICD-11, and WHO guideline matrix',
      `${ACADEMIC_REFERENCES_DATA_EN.length} primary textbooks, guidelines, and landmark clinical trials`
    ],
    relatedTr: [
      { label: 'Klinik Kılavuzlar', href: '/klinik/kilavuzlar' },
      { label: 'İlaç Monografları', href: '/klinik/tedaviler' },
      { label: 'Evidence Hub — Bilimsel Kanıt Merkezi', href: '/kanit-merkezi' },
      { label: 'Kanıt Ağı — Bilimsel Bilgi Ağı', href: '/kanit-agi' },
      { label: 'Araştırmalar & Bilimsel Yenilikler', href: '/arastirmalar' }
    ],
    relatedEn: [
      { label: 'Clinical Guidelines', href: '/en/clinical/guidelines' },
      { label: 'Medication Monographs', href: '/en/clinical/medications' },
      { label: 'Evidence Hub', href: '/en/evidence-hub' },
      { label: 'Evidence Constellation', href: '/en/evidence-constellation' },
      { label: 'Research & Scientific Innovation Hub', href: '/en/research' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Kayıtlı Birincil Kaynak', value: `${ACADEMIC_REFERENCES_DATA.length} Kitap, Kılavuz & RKÇ` },
        { label: 'Kapsam', value: 'Psikofarmakoloji · Tanısal Sınıflandırma · Acil Protokoller' }
      ],
      editorialNote:
        'Bu merkezdeki birincil akademik kaynaklar, kılavuzlar ve dönüm noktası çalışmaları klinik kararlarda güncel KÜB/SmPC, TİTCK, EMA ve FDA bilgileriyle birlikte değerlendirilmelidir.',
      tables: [
        {
          caption: `Temel Akademik Kaynaklar ve Kılavuz Dizini (${ACADEMIC_REFERENCES_DATA.length})`,
          headers: ['Kaynak / Kitap / Kılavuz', 'Kategori', 'Yıl', 'Klinik Kapsam'],
          rows: ACADEMIC_REFERENCES_DATA.map((ref) => [
            ref.title,
            ref.category,
            String(ref.year),
            ref.relevance
          ])
        }
      ],
      citations: ACADEMIC_REFERENCES_DATA.slice(0, 12).map((ref) => `${ref.authors} (${ref.year}). ${ref.title}. ${ref.journalOrPublisher}.`)
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Indexed Primary Sources', value: `${ACADEMIC_REFERENCES_DATA_EN.length} Textbooks, Guidelines & Trials` },
        { label: 'Coverage', value: 'Psychopharmacology · Classification · Emergency & Perinatal Care' }
      ],
      editorialNote:
        'Primary textbooks, guidelines, and landmark clinical studies should always be interpreted alongside current regulatory labeling (FDA, EMA, MHRA, TITCK).',
      tables: [
        {
          caption: `Foundational Academic References & Clinical Guidelines (${ACADEMIC_REFERENCES_DATA_EN.length})`,
          headers: ['Title', 'Category', 'Year', 'Clinical Scope'],
          rows: ACADEMIC_REFERENCES_DATA_EN.map((ref) => [
            ref.title,
            ref.category === 'Kılavuz' ? 'Guideline' : ref.category === 'Temel Kitap' ? 'Textbook' : 'Landmark Study',
            String(ref.year),
            ref.relevance
          ])
        }
      ],
      citations: ACADEMIC_REFERENCES_DATA_EN.slice(0, 12).map((ref) => `${ref.authors} (${ref.year}). ${ref.title}. ${ref.journalOrPublisher}.`)
    }
  },
  {
    routeBase: { portal: 'child_psychiatry' },
    cluster: 'clinical_special_area',
    audience: 'both',
    intent: 'patient_education',
    priority: '0.9',
    changefreq: 'weekly',
    h1Tr: 'Çocuk ve Ergen Psikiyatrisi Merkezi | TRPsikiyatri',
    h1En: 'Child & Adolescent Psychiatry Center | TRPsikiyatri',
    leadTr: 'Çocukluk ve ergenlik dönemindeki ruhsal, davranışsal ve nörogelişimsel güçlüklerin değerlendirilmesine yönelik bilimsel bir bilgi merkezi. Ebeveynlere anlaşılır psikoeğitim; hekimlere gelişimsel değerlendirme, klinik tanılar ve kanıta dayalı tedavi kaynakları sunar.',
    leadEn: 'A scientific educational center covering mental health, behavioural and neurodevelopmental difficulties during childhood and adolescence. Provides accessible information for parents and developmentally informed clinical resources for healthcare professionals.',
    bulletsTr: [
      'Ebeveynler İçin: 0–3, 3–6, 6–12 ve 12–18 yaş gelişim dönemleri ile aile rehberleri',
      'Hekimler İçin: 6 kategoride klinik tanı dizini, 10 alanlı pediatrik değerlendirme ve tedavi ilkeleri',
      'Kriz ve güvenlik: acil değerlendirme gerektiren durumlar ve özel alanlar bağlantısı'
    ],
    bulletsEn: [
      'For Parents: Developmental expectations across ages 0–3, 3–6, 6–12, and 12–18 plus family guides',
      'For Clinicians: 6-category clinical directory, 10-point pediatric assessment, and treatment principles',
      'Safety and emergencies: urgent criteria and direct link to Child & Adolescent Special Area'
    ],
    relatedTr: [
      { label: 'Özel Alanlar: Çocuk ve Ergen Psikiyatrisi', href: '/klinik/ozel-alanlar/child-adolescent' },
      { label: 'Psikiyatrik Tanılar', href: '/klinik/tanilar' },
      { label: 'Acil Destek Hatları', href: '/bireysel/acil-durumlar' }
    ],
    relatedEn: [
      { label: 'Special Areas: Child & Adolescent', href: '/en/clinical/special-areas/child-adolescent' },
      { label: 'Psychiatric Disorders', href: '/en/clinical/disorders' },
      { label: 'Crisis Support Helplines', href: '/en/everyone/emergency' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Hedef Kitle', value: 'Ebeveynler ve Hekimler (Çift Modlu Merkez)' },
        { label: 'Kapsam', value: 'Nörogelişimsel, Davranış, İletişim, Duygudurum, Travma, Yeme/Uyku/Boşaltım' }
      ],
      tables: [
        {
          caption: 'Çocuk ve Ergen Psikiyatrisi — Klinik Alanlar ve Gelişimsel Dönemler',
          headers: ['Klinik Alan', 'Kapsam ve Örnek Başlıklar', 'Gelişimsel Odak'],
          rows: [
            ['Nörogelişimsel Bozukluklar', 'DEHB, Otizm Spektrum Bozukluğu, Öğrenme Güçlükleri, Tik Bozuklukları', 'Okul Öncesi – Ergenlik'],
            ['Kaygı ve İletişim', 'Ayrılma Kaygısı, Seçici Konuşmazlık, Sosyal Kaygı, OKB', 'Çocukluk – Ergenlik'],
            ['Duygudurum ve Davranış', 'Pediatrik Depresyon, DMDD, Karşıt Olma-Karşı Gelme (ODD), Davranım Bozukluğu', 'Okul Çağı – Ergenlik'],
            ['Travma, Yeme, Uyku ve Boşaltım', 'TSSB, Enürezis, Enkoprezis, ARFID, Gece Terörü', 'Erken Çocukluk – Gençlik']
          ]
        }
      ],
      editorialNote: 'Çocukların ruhsal değerlendirmesi yaş, gelişim düzeyi, aile ilişkileri, okul ortamı, tıbbi durumlar ve bireysel güçlü yönler dikkate alınarak yapılmalıdır. Erişkin dozları doğrudan çocuklara uygulanmamalıdır.',
      citations: [
        'https://www.nice.org.uk/guidance/ng87',
        'https://www.nice.org.uk/guidance/cg128',
        'https://www.nice.org.uk/guidance/cg170',
        'https://www.nice.org.uk/guidance/cg158',
        'https://www.nice.org.uk/guidance/ng134',
        'https://www.nice.org.uk/guidance/ng225'
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Audience', value: 'Parents and Clinicians (Dual-Mode Center)' },
        { label: 'Scope', value: 'Neurodevelopmental, Behavioural, Communication, Mood, Trauma, Eating/Sleep/Elimination' }
      ],
      tables: [
        {
          caption: 'Child & Adolescent Psychiatry — Clinical Domains & Developmental Stages',
          headers: ['Clinical Domain', 'Representative Topics', 'Developmental Focus'],
          rows: [
            ['Neurodevelopmental Disorders', 'ADHD, Autism Spectrum Disorder, Specific Learning Disorders, Tic Disorders', 'Preschool – Adolescence'],
            ['Anxiety & Communication', 'Separation Anxiety, Selective Mutism, Social Anxiety, Pediatric OCD', 'Childhood – Adolescence'],
            ['Mood & Disruptive Behaviour', 'Pediatric Depression, DMDD, Oppositional Defiant Disorder, Conduct Disorder', 'School Age – Adolescence'],
            ['Trauma, Eating, Sleep & Elimination', 'PTSD, Enuresis, Encopresis, ARFID, Sleep Terrors', 'Early Childhood – Youth']
          ]
        }
      ],
      editorialNote: 'Assessment should consider age, developmental stage, family relationships, educational setting, medical factors and individual strengths. Adult doses must not be directly extrapolated to children.',
      citations: [
        'https://www.nice.org.uk/guidance/ng87',
        'https://www.nice.org.uk/guidance/cg128',
        'https://www.nice.org.uk/guidance/cg170',
        'https://www.nice.org.uk/guidance/cg158',
        'https://www.nice.org.uk/guidance/ng134',
        'https://www.nice.org.uk/guidance/ng225'
      ]
    }
  },
  {
    routeBase: { portal: 'sexual_health' },
    cluster: 'sexual_health_portal',
    audience: 'both',
    intent: 'patient_education',
    priority: '0.95',
    changefreq: 'weekly',
    includeImageInSitemap: true,
    h1Tr: 'Cinsellik & Psikoloji — Psikoseksüel Sağlık ve Cinsel Tıp',
    h1En: 'Sexuality & Psychology — Psychosexual Health & Clinical Sexual Medicine',
    leadTr: `Psikiyatrik bakış açısıyla psikoseksüel sağlık, cinsel işlev bozuklukları, psikiyatri ilaçlarının cinsel etkileri, cinsel terapi ve klinik değerlendirme için ${SEXUAL_HEALTH_MODULES.length} modüllü bilimsel bilgi merkezi.`,
    leadEn: `Independent physician-led ${SEXUAL_HEALTH_MODULES.length}-module clinical reference integrating psychosexual health, sexual dysfunctions, psychiatric comorbidities, psychotropic sexual side effects, sex therapy, and structured evaluation.`,
    bulletsTr: [
      `${SEXUAL_HEALTH_MODULES.length} ana klinik modül ve ${SEXUAL_HEALTH_TOPICS.length} yapılandırılmış konu başlığı`,
      'Psikiyatri ilaçlarına bağlı cinsel yan etkiler, hiperprolaktinemi ve EMA/NICE/FDA güncellemeleri',
      'DSM-5-TR, ICD-11, EAU, ISSWSH, ACOG, WFSBP ve WHO kılavuzları ile temel ders kitapları'
    ],
    bulletsEn: [
      `${SEXUAL_HEALTH_MODULES.length} structured clinical modules spanning ${SEXUAL_HEALTH_TOPICS.length} psychosexual topics`,
      'Psychotropic sexual adverse effects, hyperprolactinemia, and EMA/NICE/FDA regulatory safeguards',
      'Aligned with DSM-5-TR, ICD-11, EAU, ISSWSH, ACOG, WFSBP, NICE, and WHO guidance'
    ],
    relatedTr: [
      ...SEXUAL_HEALTH_MODULES.map((m) => ({
        label: `${m.number} · ${m.titleTr}`,
        href: `/cinsellik-ve-psikoloji/modul/${m.trSlug}`
      })),
      { label: 'Klinik Portal: Psikofarmakoloji Monografları', href: '/klinik/tedaviler' },
      { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' }
    ],
    relatedEn: [
      ...SEXUAL_HEALTH_MODULES.map((m) => ({
        label: `${m.number} · ${m.titleEn}`,
        href: `/en/sexuality-and-psychology/module/${m.enSlug}`
      })),
      { label: 'Clinical Portal: Psychotropic Monographs', href: '/en/clinical/medications' },
      { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Alt Başlık', value: 'Psikoseksüel Sağlık ve Cinsel Tıp' },
        { label: 'Kapsam', value: `${SEXUAL_HEALTH_MODULES.length} Modül · ${SEXUAL_HEALTH_TOPICS.length} Başlık` }
      ],
      editorialNote:
        'Klinik uygulama açısından güncel uluslararası kılavuzlar (DSM-5-TR, ICD-11, EAU, ISSWSH, ACOG, WFSBP, NICE NG222, WHO) ve EMA/FDA/TİTCK düzenleyici uyarıları daha eski ders kitabı ifadelerine göre önceliklidir.',
      tables: [
        {
          caption: `Cinsellik & Psikoloji — ${SEXUAL_HEALTH_MODULES.length} Klinik Modül Dizini`,
          headers: ['Modül', 'Başlık', 'Özet Kapsam', 'Başlık Sayısı'],
          rows: SEXUAL_HEALTH_MODULES.map((m) => [
            m.number,
            m.titleTr,
            m.scopeTr,
            String(SEXUAL_HEALTH_TOPICS.filter((t) => t.moduleId === m.id).length)
          ])
        }
      ],
      citations: [
        ...SEXUAL_HEALTH_TEXTBOOKS.map((b) => b.citationTr),
        ...SEXUAL_HEALTH_GUIDELINES.map((g) => g.citationTr)
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Subtitle', value: 'Psychosexual Health & Clinical Sexual Medicine' },
        { label: 'Scope', value: `${SEXUAL_HEALTH_MODULES.length} Modules · ${SEXUAL_HEALTH_TOPICS.length} Topics` }
      ],
      editorialNote:
        'For clinical practice, current international clinical guidelines (DSM-5-TR, ICD-11, EAU, ISSWSH, ACOG, WFSBP, NICE NG222, WHO) and FDA/EMA/MHRA/TITCK regulatory notices take precedence over older textbook formulations.',
      tables: [
        {
          caption: `Sexuality & Psychology — ${SEXUAL_HEALTH_MODULES.length}-Module Directory`,
          headers: ['Module', 'Title', 'Clinical Scope', 'Topics'],
          rows: SEXUAL_HEALTH_MODULES.map((m) => [
            m.number,
            m.titleEn,
            m.scopeEn,
            String(SEXUAL_HEALTH_TOPICS.filter((t) => t.moduleId === m.id).length)
          ])
        }
      ],
      citations: [
        ...SEXUAL_HEALTH_TEXTBOOKS.map((b) => b.citationEn),
        ...SEXUAL_HEALTH_GUIDELINES.map((g) => g.citationEn)
      ]
    }
  },
  ...SEXUAL_HEALTH_MODULES.map((mod): RoutePairSpec => {
    const modTopics = SEXUAL_HEALTH_TOPICS.filter((t) => t.moduleId === mod.id);
    const modRefsTr = mod.keyRefs.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationTr).filter(Boolean);
    const modRefsEn = mod.keyRefs.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationEn).filter(Boolean);
    return {
      routeBase: { portal: 'sexual_health', targetId: `modul/${mod.trSlug}` },
      cluster: 'sexual_health_module',
      audience: 'both',
      intent: 'patient_education',
      priority: '0.9',
      changefreq: 'weekly',
      h1Tr: `${mod.titleTr} — Cinsellik & Psikoloji`,
      h1En: `${mod.titleEn} — Sexuality & Psychology`,
      leadTr: mod.summaryTr,
      leadEn: mod.summaryEn,
      bulletsTr: modTopics.map((t) => `${t.number}. ${t.titleTr}`),
      bulletsEn: modTopics.map((t) => `${t.number}. ${t.titleEn}`),
      relatedTr: [
        { label: 'Cinsellik & Psikoloji Ana Sayfası', href: '/cinsellik-ve-psikoloji' },
        ...modTopics.map((t) => ({
          label: t.titleTr,
          href: `/cinsellik-ve-psikoloji/${t.trSlug}`
        }))
      ],
      relatedEn: [
        { label: 'Sexuality & Psychology Overview', href: '/en/sexuality-and-psychology' },
        ...modTopics.map((t) => ({
          label: t.titleEn,
          href: `/en/sexuality-and-psychology/${t.enSlug}`
        }))
      ],
      semanticTr: {
        summaryMeta: [
          { label: 'Modül', value: `${mod.number} · ${mod.titleTr}` },
          { label: 'Başlık Sayısı', value: String(modTopics.length) }
        ],
        editorialNote: mod.scopeTr,
        tables: [
          {
            caption: `${mod.titleTr} — Modül Konu Başlıkları`,
            headers: ['No', 'Konu Başlığı', 'Özet Kapsam'],
            rows: modTopics.map((t) => [
              String(t.number),
              t.titleTr,
              t.paragraphsTr[0] || ''
            ])
          }
        ],
        citations: modRefsTr
      },
      semanticEn: {
        summaryMeta: [
          { label: 'Module', value: `${mod.number} · ${mod.titleEn}` },
          { label: 'Topics Included', value: String(modTopics.length) }
        ],
        editorialNote: mod.scopeEn,
        tables: [
          {
            caption: `${mod.titleEn} — Module Topics`,
            headers: ['No', 'Topic', 'Clinical Overview'],
            rows: modTopics.map((t) => [
              String(t.number),
              t.titleEn,
              t.paragraphsEn[0] || ''
            ])
          }
        ],
        citations: modRefsEn
      }
    };
  }),
  {
    routeBase: { portal: 'research' },
    cluster: 'research_hub',
    audience: 'both',
    intent: 'academic_research',
    priority: '0.9',
    changefreq: 'weekly',
    h1Tr: 'Araştırmalar & Bilimsel Yenilikler Merkezi | Psikiyatri Literatürü',
    h1En: 'Research & Scientific Innovation Hub | Psychiatry Trials & Appraisal',
    leadTr: `Yeni psikofarmakoloji (KarXT, zuranolon), girişimsel psikiyatri (ELEKT-D, SAINT), GLP-1 AKB çalışması, CPIC farmakogenomik ve ${RESEARCH_STUDIES_DATA.length} kritik çalışmanın kanıta dayalı eleştirel analizi.`,
    leadEn: `Critical appraisal of ${RESEARCH_STUDIES_DATA.length} pivotal clinical trials and regulatory milestones separating peer-reviewed breakthroughs from premature hype.`,
    bulletsTr: [
      'Her çalışmada doğrulanmış PMID/DOI, sınırlılıklar ve çıkar çatışması beyanı',
      'Bugün Klinik Pratiği Değiştirir mi? açık karar çerçevesi ve STAR*D / CATIE / BALANCE klasik arşivi'
    ],
    bulletsEn: [
      'Verified PMID/DOI identifiers, methodological limitations, and funding disclosures',
      'Explicit "Does This Change Practice Today?" verdict alongside STAR*D, CATIE, CUtLASS, and BALANCE archive'
    ],
    relatedTr: [
      { label: 'Klinik Kılavuzlar (25)', href: '/klinik/kilavuzlar' },
      { label: `Psikotrop İlaç Monografları (${MEDICATIONS_DATA.length})`, href: '/klinik/tedaviler' },
      { label: 'Evidence Hub — Bilimsel Kanıt Merkezi', href: '/kanit-merkezi' },
      { label: 'Kanıt Ağı — Bilimsel Bilgi Ağı', href: '/kanit-agi' },
      { label: 'Deneysel 3D Laboratuvar', href: '/deneysel' }
    ],
    relatedEn: [
      { label: 'Clinical Guidelines (25)', href: '/en/clinical/guidelines' },
      { label: `Psychotropic Monographs (${MEDICATIONS_DATA.length})`, href: '/en/clinical/medications' },
      { label: 'Evidence Hub', href: '/en/evidence-hub' },
      { label: 'Evidence Constellation', href: '/en/evidence-constellation' },
      { label: 'Experimental 3D Lab', href: '/en/experimental' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Kayıtlı Çalışma', value: `${RESEARCH_STUDIES_DATA.length} Kritik Yayın & Karar` },
        { label: 'Araştırma Metodolojisi', value: `${RESEARCH_METHODOLOGY_DATA.length} Kanıta Dayalı Tıp Kavramı` },
        { label: 'Kapsam', value: '9 Güncel Araştırma Alanı + Klasik RKÇ Arşivi' }
      ],
      editorialNote:
        'Bu merkez hakemli klinik araştırmaları ve FDA/EMA/MHRA/TİTCK düzenleyici otorite kararlarını nesnel olarak değerlendirir; erken faz çalışmaların rutin tedavi yerine geçmediğini özellikle vurgular.',
      sections: [
        {
          heading: `Araştırma Metodolojisi & Kanıta Dayalı Tıp Kavramları (${RESEARCH_METHODOLOGY_DATA.length})`,
          definitionList: RESEARCH_METHODOLOGY_DATA.map((rm) => ({
            term: rm.titleTr,
            description: rm.definitionTr
          }))
        }
      ],
      tables: [
        {
          caption: 'Öne Çıkan Araştırma ve Düzenleyici Karar Özeti',
          headers: ['Çalışma / Otorite', 'Yıl', 'Dergi / Kurum', 'Pratiği Değiştirir mi?'],
          rows: RESEARCH_STUDIES_DATA.map((st) => [
            st.title.tr,
            String(st.year),
            st.journalOrAuthority,
            st.changesPractice ? 'Evet (belirtilen kapsamda)' : 'Henüz Hayır / Araştırma'
          ])
        }
      ],
      citations: RESEARCH_STUDIES_DATA.map((st) => st.citation)
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Indexed Entries', value: `${RESEARCH_STUDIES_DATA.length} Trials & Regulatory Milestones` },
        { label: 'Methodology Curriculum', value: `${RESEARCH_METHODOLOGY_DATA.length} Evidence-Based Medicine Concepts` },
        { label: 'Scope', value: '9 Emerging Domains + Landmark Trials Archive' }
      ],
      editorialNote:
        'Critical synthesis separating peer-reviewed evidence and regulatory labeling (FDA/EMA/MHRA/TITCK) from unvalidated clinical hype; investigational agents remain outside routine care.',
      sections: [
        {
          heading: `Research Methodology & Evidence Appraisal (${RESEARCH_METHODOLOGY_DATA.length} Concepts)`,
          definitionList: RESEARCH_METHODOLOGY_DATA.map((rm) => ({
            term: rm.titleEn,
            description: rm.definitionEn
          }))
        }
      ],
      tables: [
        {
          caption: 'Research Hub Appraisal Summary Matrix',
          headers: ['Study / Milestone', 'Year', 'Journal / Authority', 'Changes Practice Today?'],
          rows: RESEARCH_STUDIES_DATA.map((st) => [
            st.title.en,
            String(st.year),
            st.journalOrAuthority,
            st.changesPractice ? 'Yes (within approved scope)' : 'Not Routine Yet'
          ])
        }
      ],
      citations: RESEARCH_STUDIES_DATA.map((st) => st.citation)
    }
  },
  {
    routeBase: { portal: 'evidence_hub' },
    cluster: 'evidence_hub',
    audience: 'clinician',
    intent: 'academic_research',
    priority: '0.92',
    changefreq: 'weekly',
    h1Tr: 'Evidence Hub — Bilimsel Kanıt Merkezi | TRPsych Labs',
    h1En: 'Evidence Hub — Clinical Guidelines, Trials & Regulatory Intelligence',
    leadTr: `Tedavi kılavuzları (${CLINICAL_GUIDELINES_DATA.length} algoritma), APA/CANMAT/NICE/WFSBP/TPD kılavuz karşılaştırmaları, ${RESEARCH_STUDIES_DATA.length} araştırma kaydı, FDA/EMA/MHRA/TİTCK düzenleyici güncellemeleri, kanıt özetleri ve akademik kaynak kütüphanesi tek merkezde.`,
    leadEn: `Unified academic intelligence workspace bringing together ${CLINICAL_GUIDELINES_DATA.length} treatment guideline algorithms, APA/CANMAT/NICE/WFSBP guideline comparison, ${RESEARCH_STUDIES_DATA.length} clinical research records, FDA/EMA/MHRA/TITCK regulatory updates, structured evidence summaries, and academic references.`,
    bulletsTr: [
      '01 Tedavi Kılavuzları · 02 Kılavuz Karşılaştırmaları · 03 Araştırma Kütüphanesi',
      '04 Düzenleyici Güncellemeler (FDA/EMA/MHRA/TİTCK) · 05 Bilimsel Kanıt Özetleri · 06 Kaynak Kütüphanesi'
    ],
    bulletsEn: [
      '01 Treatment Guidelines · 02 Guideline Compare · 03 Research Library',
      '04 Regulatory Updates (FDA/EMA/MHRA/TITCK) · 05 Evidence Summaries · 06 Reference Library'
    ],
    relatedTr: [
      { label: 'Reçeteleme Asistanı', href: '/receteleme-asistani' },
      { label: 'Araştırmalar & Bilimsel Yenilikler', href: '/arastirmalar' },
      { label: 'Deneysel 3D Laboratuvar', href: '/deneysel' }
    ],
    relatedEn: [
      { label: 'Prescribing Assistant', href: '/en/prescribing-assistant' },
      { label: 'Research & Scientific Innovation Hub', href: '/en/research' },
      { label: 'Experimental 3D Lab', href: '/en/experimental' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Kapsam', value: '6 Modül · Kılavuz, RKÇ, Düzenleyici & Kaynakça' },
        { label: 'Algoritmalar', value: `${CLINICAL_GUIDELINES_DATA.length} Tedavi Kılavuzu` },
        { label: 'Çalışmalar', value: `${RESEARCH_STUDIES_DATA.length} Hakemli Araştırma` }
      ],
      editorialNote:
        'Evidence Hub yalnızca mevcut doğrulanmış kılavuzları, araştırma bulgularını ve gerçek karar tarihli FDA/EMA/MHRA/TİTCK duyurularını düzenler; canlı izleme iddiası taşımaz ve doğrulanmamış öneri üretmez.',
      sections: [
        {
          heading: 'Altı İşlevsel Kanıt Modülü',
          definitionList: [
            { term: '01 · Tedavi Kılavuzları', description: 'Mevcut psikofarmakoloji, psikoterapi, tedavi direnci ve izlem algoritmaları.' },
            { term: '02 · Kılavuz Karşılaştırmaları', description: 'APA, CANMAT, NICE, WFSBP ve TPD uzlaşı ile farklılıklarının analizi.' },
            { term: '03 · Araştırma Kütüphanesi', description: 'Dönüm noktası klinik araştırmalar, sınırlılıklar ve klinik çıkarımlar.' },
            { term: '04 · Düzenleyici Güncellemeler', description: 'Doğrulanmış FDA, EMA, MHRA ve TİTCK karar tarihleri ve klinik etkileri.' },
            { term: '05 · Bilimsel Kanıt Özetleri', description: 'Klinik soru, bulgu, kanıt türü, sınırlılıklar ve kaynakça kartları.' },
            { term: '06 · Kaynak Kütüphanesi', description: 'Temel ders kitapları, kılavuzlar ve düzenleyici birincil kaynaklar.' }
          ]
        }
      ],
      citations: [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)'
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Architecture', value: '6 Modules · Guidelines, Trials, Regulatory & References' },
        { label: 'Algorithms', value: `${CLINICAL_GUIDELINES_DATA.length} Treatment Guidelines` },
        { label: 'Trials', value: `${RESEARCH_STUDIES_DATA.length} Curated Clinical Studies` }
      ],
      editorialNote:
        'Evidence Hub organizes verified international guidelines, peer-reviewed studies, and dated FDA/EMA/MHRA/TITCK regulatory updates without claiming live monitoring or fabricating evidence grades.',
      sections: [
        {
          heading: 'Six Functional Evidence Modules',
          definitionList: [
            { term: '01 · Treatment Guidelines', description: 'Pharmacotherapy, psychotherapy, treatment resistance, and clinical monitoring pathways.' },
            { term: '02 · Guideline Compare', description: 'Consensus, conflicts, publication year, and regional scope across APA, CANMAT, NICE, WFSBP, and TPD.' },
            { term: '03 · Research Library', description: 'Landmark clinical trials, emerging therapeutics, limitations, and clinical implications.' },
            { term: '04 · Regulatory Updates', description: 'Verified FDA, EMA, MHRA, and TITCK regulatory actions with actual decision dates.' },
            { term: '05 · Evidence Summaries', description: 'Structured clinical question, available findings, evidence type, limitations, and citations.' },
            { term: '06 · Reference Library', description: 'Core psychiatry textbooks, official guidelines, and primary regulatory sources.' }
          ]
        }
      ],
      citations: [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)'
      ]
    }
  },
  {
    routeBase: { portal: 'evidence_constellation' },
    cluster: 'evidence_hub',
    audience: 'clinician',
    intent: 'academic_research',
    priority: '0.88',
    changefreq: 'weekly',
    h1Tr: 'Kanıt Ağı — Bilimsel Bilgi ve Klinik İlişki Ağı',
    h1En: 'Evidence Constellation — Psychiatric Knowledge Network',
    leadTr:
      'Psikiyatrik bozukluklar, belirtiler, psikotrop ilaçlar, nörobiyoloji modülleri, klinik araçlar, kılavuzlar ve akademik kaynaklar arasındaki doğrulanmış ilişkileri bütüncül ağ görünümünde inceleyin.',
    leadEn:
      'Explore verified relationships across psychiatric disorders, clinical symptoms, psychotropic medications, neurobiology, clinical tools, treatment guidelines, and academic references.',
    bulletsTr: [
      '8 bilimsel katman: Bozukluklar, Belirtiler, İlaçlar, Nörobiyoloji, Tedavi, Klinik Araçlar, Kılavuzlar, Akademik Kaynaklar',
      'Kanonik sayfalara doğrudan erişim ve erişilebilir yapılandırılmış ilişki dizini'
    ],
    bulletsEn: [
      '8 scientific layers: Disorders, Symptoms, Medications, Neurobiology, Treatment, Clinical Tools, Guidelines, Academic References',
      'Direct links to canonical pages alongside an accessible structured relationship directory'
    ],
    relatedTr: [
      { label: 'Evidence Hub — Bilimsel Kanıt Merkezi', href: '/kanit-merkezi' },
      { label: 'DSM-5-TR / ICD-11 Tanı Rehberleri', href: '/klinik/tanilar' },
      { label: 'Psikofarmakoloji Monografları', href: '/klinik/tedaviler' },
      { label: 'Klinik Nöropsikiyatri', href: '/noropsikiyatri' }
    ],
    relatedEn: [
      { label: 'Evidence Hub', href: '/en/evidence-hub' },
      { label: 'DSM-5-TR / ICD-11 Disorder Guides', href: '/en/clinical/disorders' },
      { label: 'Psychotropic Medication Monographs', href: '/en/clinical/medications' },
      { label: 'Clinical Neuropsychiatry', href: '/en/neuropsychiatry' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Katmanlar', value: '8 Doğrulanmış Bilgi Alanı' },
        { label: 'Kapsam', value: 'Klinik Bağlantılar · Nörobiyoloji · Kılavuzlar' }
      ],
      editorialNote:
        'Kanıt Ağı yalnızca mevcut platform veri setlerindeki küratörlü bağlantıları ve doğrulanmış kaynak eşleşmelerini görselleştirir; doğrulanmamış nedensellik üretmez.',
      sections: [
        {
          heading: 'Bilgi Ağı Katmanları',
          definitionList: [
            { term: 'Klinik & Tanısal', description: 'DSM-5-TR / ICD-11 bozuklukları, belirtiler A–Z ve sistemik ayırıcı tanılar.' },
            { term: 'Farmakoloji & Araçlar', description: 'Psikotrop ilaçlar, Reçeteleme Asistanı, MedCalc, LabAtlas ve ölçekler.' },
            { term: 'Akademik & Nörobiyoloji', description: 'Nöropsikiyatri, 3D Nörobilim Laboratuvarı, kılavuzlar ve birincil kaynaklar.' }
          ]
        }
      ],
      citations: [
        'DSM-5-TR (American Psychiatric Association, 2022)',
        'ICD-11 Clinical Descriptions and Diagnostic Requirements (WHO)',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology (5th Ed.)'
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Layers', value: '8 Verified Knowledge Domains' },
        { label: 'Scope', value: 'Clinical Connections · Neurobiology · Guidelines' }
      ],
      editorialNote:
        'Evidence Constellation visualizes only curated connections and validated citation links across existing datasets without inferring unverified causal links.',
      sections: [
        {
          heading: 'Knowledge Network Layers',
          definitionList: [
            { term: 'Clinical & Diagnostic', description: 'DSM-5-TR / ICD-11 disorders, Symptoms A–Z, and systemic differentials.' },
            { term: 'Pharmacology & Tools', description: 'Psychotropic medications, Prescribing Assistant, MedCalc, LabAtlas, and clinical scales.' },
            { term: 'Academic & Neurobiology', description: 'Neuropsychiatry, 3D Neuroscience Lab, clinical guidelines, and primary literature.' }
          ]
        }
      ],
      citations: [
        'DSM-5-TR (American Psychiatric Association, 2022)',
        'ICD-11 Clinical Descriptions and Diagnostic Requirements (WHO)',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology (5th Ed.)'
      ]
    }
  },
  {
    routeBase: { portal: 'medications_hub' },
    cluster: 'clinical_pharmacology_hub',
    audience: 'clinician',
    intent: 'medication_information',
    priority: '0.94',
    changefreq: 'weekly',
    h1Tr: 'Klinik Farmakoloji & Farmakovijilans',
    h1En: 'Clinical Pharmacology & Pharmacovigilance',
    leadTr: 'Psikofarmakoloji, tedavi güvenliği, etkileşimler ve bilimsel klinik karar desteği.',
    leadEn: 'Psychopharmacology, medication safety, interactions and evidence-based clinical decision support.',
    bulletsTr: [
      `${MEDICATIONS_DATA.length} psikotrop ilaç monografı (reseptör, CYP450, doz ve özel popülasyonlar)`,
      `Psikiyatri dışı tedavilerin ruhsal etkileri (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} kanıt incelemesi · ${Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL).length} kaynak)`,
      'Klinik Reçeteleme Asistanı, QTc/CrCl/CYP450 ve yan yana ilaç karşılaştırma'
    ],
    bulletsEn: [
      `${MEDICATIONS_DATA.length} psychotropic medication monographs (receptors, CYP450, dosing and special populations)`,
      `Psychiatric effects of non-psychiatric treatments (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} evidence reviews · ${Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL).length} sources)`,
      'Clinical Prescribing Assistant, QTc/CrCl/CYP450 tools and side-by-side medication comparison'
    ],
    relatedTr: [
      { label: `Psikofarmakoloji Kütüphanesi (${MEDICATIONS_DATA.length} Monograf)`, href: '/klinik/tedaviler' },
      { label: `Psikiyatri Dışı Tedavilerin Ruhsal Etkileri (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} İnceleme)`, href: '/ilaclarin-psikiyatrik-yan-etkileri' },
      { label: 'Klinik Reçeteleme Asistanı', href: '/receteleme-asistani' },
      { label: 'Klinik Hesaplayıcılar (QTc / CrCl / CYP450)', href: '/klinik/tablolar' },
      { label: 'MedPsych Nexus', href: '/klinik/sistemik-tip' },
      { label: 'Bilimsel Kanıtlar (Academix)', href: '/kanit-merkezi' },
      { label: 'Psikiyatri İlaçları SSS (Hasta & Aile)', href: '/bireysel/ilaclar-sss' }
    ],
    relatedEn: [
      { label: `Psychopharmacology Library (${MEDICATIONS_DATA.length} Monographs)`, href: '/en/clinical/medications' },
      { label: `Psychiatric Effects of Non-Psychiatric Treatments (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} Reviews)`, href: '/en/psychiatric-side-effects-of-medications' },
      { label: 'Clinical Prescribing Assistant', href: '/en/prescribing-assistant' },
      { label: 'Clinical Calculators (QTc / CrCl / CYP450)', href: '/en/clinical/calculators' },
      { label: 'MedPsych Nexus', href: '/en/clinical/systemic-medicine' },
      { label: 'Scientific Evidence (Academix)', href: '/en/evidence-hub' },
      { label: 'Psychiatric Medications FAQ (Patients & Families)', href: '/en/everyone/medications-faq' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Psikotrop Monograflar', value: `${MEDICATIONS_DATA.length} İlaç` },
        { label: 'Yan Etki Atlası', value: `${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} Kanıt İncelemesi` },
        { label: 'Reçeteleme Desteği', value: 'Böbrek · Karaciğer · Kalp · CYP450' }
      ],
      editorialNote:
        'Bu merkez psikofarmakoloji monograflarını, psikiyatri dışı ilaçların ruhsal yan etki incelemelerini ve organ fonksiyonuna dayalı reçeteleme araçlarını tek çatı altında toplar; hekim değerlendirmesi ve resmî KÜB/SmPC bilgisinin yerini almaz.',
      sections: [
        {
          heading: 'Temel Farmakoloji Bölümleri',
          definitionList: [
            { term: 'Psikofarmakoloji Kütüphanesi', description: `${MEDICATIONS_DATA.length} psikotrop ilaç için reseptör afinitesi, farmakokinetik, CYP450, doz ve kesme rehberi.` },
            { term: 'Psikiyatri Dışı Tedavilerin Ruhsal Etkileri', description: `${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} sistemik tedavide depresyon, anksiyete, mani, psikoz ve özkıyım düşüncesi kanıt incelemeleri.` },
            { term: 'Klinik Reçeteleme Asistanı', description: 'Renal (CrCl), hepatik (Child-Pugh/CYP450), kardiyak (QTc) güvenlik profilleri ve 2–3 ilaç karşılaştırma.' }
          ]
        }
      ],
      citations: [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber’s Guide.',
        'FDA / EMA / MHRA / TITCK Official Prescribing Information'
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Psychotropic Monographs', value: `${MEDICATIONS_DATA.length} Agents` },
        { label: 'Adverse Effects Atlas', value: `${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} Evidence Reviews` },
        { label: 'Prescribing Support', value: 'Renal · Hepatic · Cardiac · CYP450' }
      ],
      editorialNote:
        'This hub unifies psychotropic medication monographs, psychiatric adverse-effect reviews of non-psychiatric medications, and organ-function prescribing tools; it supports rather than replaces clinical judgment and official KÜB/SmPC/FDA labeling.',
      sections: [
        {
          heading: 'Core Pharmacology Destinations',
          definitionList: [
            { term: 'Psychopharmacology Library', description: `Receptor binding, pharmacokinetics, CYP450 interactions, dosing and discontinuation guidance across ${MEDICATIONS_DATA.length} agents.` },
            { term: 'Psychiatric Effects of Non-Psychiatric Treatments', description: `${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} outcome-specific reviews examining depression, anxiety, mania, psychosis and suicidality.` },
            { term: 'Clinical Prescribing Assistant', description: 'Renal (CrCl), hepatic (Child-Pugh/CYP450), cardiac (QTc) safety profiling and 2–3 drug comparison.' }
          ]
        }
      ],
      citations: [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber’s Guide.',
        'FDA / EMA / MHRA / TITCK Official Prescribing Information'
      ]
    }
  },
  {
    routeBase: { portal: 'prescribing_assistant' },
    cluster: 'prescribing_assistant',
    audience: 'clinician',
    intent: 'clinical_tool_usage',
    priority: '0.92',
    changefreq: 'weekly',
    h1Tr: 'Reçeteleme Asistanı — Organ Fonksiyonu & İlaç Güvenliği',
    h1En: 'Prescribing Assistant — Organ Function & Medication Safety',
    leadTr: `Tüm ${MEDICATIONS_DATA.length} psikotrop ilaç monografında arama yapın; doğrulanmış böbrek (CrCl), karaciğer (Child-Pugh / CYP450) ve kardiyak (QTc) güvenlik verilerini inceleyin, en fazla 3 ilacı yan yana karşılaştırın.`,
    leadEn: `Search across all ${MEDICATIONS_DATA.length} psychotropic monographs, review verified Renal (CrCl), Hepatic (CYP450 / Child-Pugh), and Cardiac (QTc) prescribing profiles, and compare 2 to 3 medications side by side.`,
    bulletsTr: [
      'Üç eşit organ sekmesi: Böbrek (Renal) · Karaciğer (Hepatic) · Kalp (Cardiac)',
      'Entegre Cockcroft-Gault CrCl ve QTc hesaplayıcıları + Klinik Güvenlik Filtreleri + 2–3 ilaç karşılaştırma'
    ],
    bulletsEn: [
      'Three primary organ tabs: Renal · Hepatic · Cardiac',
      'Embedded Cockcroft-Gault CrCl and QTc calculators, Clinical Safety Filters, and 2–3 drug side-by-side comparison'
    ],
    relatedTr: [
      { label: 'Evidence Hub — Bilimsel Kanıt Merkezi', href: '/kanit-merkezi' },
      { label: `Psikofarmakoloji Monografları (${MEDICATIONS_DATA.length})`, href: '/klinik/tedaviler' },
      { label: 'Klinik Hesaplayıcılar (QTc / CrCl / CYP450)', href: '/klinik/tablolar' }
    ],
    relatedEn: [
      { label: 'Evidence Hub', href: '/en/evidence-hub' },
      { label: `Psychotropic Monographs (${MEDICATIONS_DATA.length})`, href: '/en/clinical/medications' },
      { label: 'Clinical Calculators (QTc / CrCl / CYP450)', href: '/en/clinical/calculators' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Aranabilir Monograf', value: `${MEDICATIONS_DATA.length} Psikiyatrik ve Nöropsikiyatrik İlaç` },
        { label: 'Organ Sekmeleri', value: 'Böbrek · Karaciğer · Kalp' },
        { label: 'Karşılaştırma', value: '2–3 İlaç Yan Yana Tablo' }
      ],
      editorialNote:
        'Doğrulanmamış organ fonksiyonu verileri normal doz veya risk yokluğu olarak yorumlanmaz; CrCl ve eGFR otomatik olarak birbirinin yerine kullanılmaz.',
      sections: [
        {
          heading: 'Klinik Çalışma Alanı Modülleri',
          definitionList: [
            { term: 'Böbrek (Renal)', description: 'Renal eliminasyon, CrCl/eGFR gereksinimleri, aktif metabolit birikimi, diyaliz, nefrotoksisite ve TDM.' },
            { term: 'Karaciğer (Hepatic)', description: 'Hepatik metabolizma, CYP450 yolakları, Child-Pugh kısıtlamaları, hepatotoksisite ve LFT izlemi.' },
            { term: 'Kalp (Cardiac)', description: 'QTc uzaması, Torsades de Pointes, PR/QRS iletimi, ortostaz, miyokardit/kardiyomiyopati uyarıları ve EKG izlemi.' }
          ]
        }
      ],
      citations: [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber’s Guide.',
        'FDA / EMA / TITCK Official Prescribing Information'
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Searchable Monographs', value: `${MEDICATIONS_DATA.length} Psychiatric & Related Neuropsychiatric Agents` },
        { label: 'Organ Tabs', value: 'Renal · Hepatic · Cardiac' },
        { label: 'Drug Compare', value: '2–3 Medications Side by Side' }
      ],
      editorialNote:
        'Unverified organ-specific prescribing data is explicitly flagged and never interpreted as normal dosing or absence of risk; CrCl and eGFR are never automatically interchanged.',
      sections: [
        {
          heading: 'Organ Function & Safety Modules',
          definitionList: [
            { term: 'Renal', description: 'Renal elimination, CrCl/eGFR thresholds, active metabolite accumulation, dialysis, nephrotoxicity, and TDM.' },
            { term: 'Hepatic', description: 'Hepatic metabolism, CYP450 pathways, Child-Pugh considerations, hepatotoxicity, and LFT monitoring.' },
            { term: 'Cardiac', description: 'QTc prolongation, Torsades de Pointes risk, PR/QRS conduction, orthostasis, myocarditis warnings, and ECG monitoring.' }
          ]
        }
      ],
      citations: [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber Guide.',
        'FDA / EMA / MHRA / TITCK Official Prescribing Information'
      ]
    }
  },

  // 2. Patient / Everyone Portal Hubs
  {
    routeBase: { portal: 'patient' },
    cluster: 'patient_hub',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.95',
    changefreq: 'weekly',
    includeImageInSitemap: true,
    h1Tr: 'Herkes İçin Psikiyatri — Kanıta Dayalı Ruh Sağlığı ve Aile Rehberi',
    h1En: 'Psychiatry for Everyone — Evidence-Based Mental Health & Family Guide',
    leadTr: 'Ruh sağlığı sorunları, belirtiler, psikoterapiler, psikiyatri ilaçları hakkında merak edilenler ve aile rehberleri için hekim editörlüğünde anlaşılır başvuru portalı.',
    leadEn: 'Physician-edited, plain-language mental health reference covering common psychiatric conditions, Psychiatry A–Z concepts, psychotherapy modalities, medication FAQs, and 24/7 crisis helplines.',
    bulletsTr: [
      `${ACTIVE_PATIENT_CONDITION_PAIRS.length} kapsamlı hasta ve aile hastalık rehberi (Depresyon, Anksiyete, Panik Atak, Bipolar, OKB, DEHB, TSSB ve daha fazlası)`,
      `${TOTAL_ENCYCLOPEDIA_COUNT} maddelik Belirtiler & Psikiyatri A–Z Ansiklopedisi (${COMMON_SYMPTOMS_DATA.length} yayınlanmış + ${EXPANDED_AZ_ENTRIES.length} genişletilmiş kavram)`,
      `${THERAPIES_DATA.length} psikoterapi yaklaşımı ve psikiyatri ilaçları sıkça sorulan sorular rehberi`
    ],
    bulletsEn: [
      `${ACTIVE_PATIENT_CONDITION_PAIRS.length} comprehensive patient & family condition guides (Depression, Anxiety, Panic, Bipolar, OCD, Adult ADHD, PTSD, and more)`,
      `${TOTAL_ENCYCLOPEDIA_COUNT}-entry Symptoms & Psychiatry A–Z Encyclopedia (${COMMON_SYMPTOMS_DATA.length} published + ${EXPANDED_AZ_ENTRIES.length} expanded entries)`,
      `${THERAPIES_DATA.length} evidence-based psychotherapy overviews and psychiatric medication FAQs`
    ],
    relatedTr: dedupeLinks([
      { label: 'Ruh Sağlığı Durumları (30 Rehber)', href: '/bireysel/hastaliklar' },
      { label: 'Belirtiler & Psikiyatri A–Z (458 Kavram)', href: '/bireysel/belirtiler' },
      { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' },
      { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' },
      { label: '50 Ruh Sağlığı Gerçeği & Yanlışlar', href: '/bireysel/yaklasimlar-ve-bilgiler' },
      { label: 'Acil Destek Hatları (112 / 115 / 182)', href: '/bireysel/acil-durumlar' },
      { label: 'Çocuk ve Ergen Psikiyatrisi', href: '/cocuk-ergen-psikiyatrisi' },
      ...CORE_PILLAR_LINKS_TR
    ]),
    relatedEn: dedupeLinks([
      { label: 'Mental Health Conditions (30 Guides)', href: '/en/everyone/conditions' },
      { label: 'Symptoms & Psychiatry A–Z (458 Concepts)', href: '/en/everyone/symptoms' },
      { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' },
      { label: 'Psychiatric Medications FAQ', href: '/en/everyone/medications-faq' },
      { label: '50 Mental Health Facts & Myths', href: '/en/everyone/facts-myths' },
      { label: 'Emergency & Crisis Helplines', href: '/en/everyone/emergency' },
      { label: 'Child & Adolescent Psychiatry', href: '/en/child-adolescent-psychiatry' },
      ...CORE_PILLAR_LINKS_EN
    ])
  },
  {
    routeBase: { portal: 'patient', targetId: 'hastaliklar' },
    cluster: 'patient_conditions_hub',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.9',
    changefreq: 'weekly',
    h1Tr: 'Sık Görülen Ruh Sağlığı Durumları ve Belirtileri (30 Rehber)',
    h1En: 'Common Mental Health Conditions & Symptoms (30 Guides)',
    leadTr: `Depresyon, yaygın anksiyete, panik atak, bipolar bozukluk, OKB, yetişkin ve çocuk DEHB, TSSB, sosyal kaygı, insomni, yeme bozuklukları ve şizofreni dahil ${PATIENT_GUIDE_REGISTRY.length} hasta ve aile rehberi.`,
    leadEn: `Accessible, physician-edited guides explaining symptoms, biological/psychosocial causes, evidence-based treatments, and family support across all ${PATIENT_GUIDE_REGISTRY.length} mental health condition topics.`,
    bulletsTr: [
      `${ACTIVE_PATIENT_CONDITION_PAIRS.length} tam hekim onaylı + ${DRAFT_PATIENT_GUIDES.length} genişletilmiş aile ve hasta rehberi`,
      'Duygusal, bedensel ve zihinsel belirtiler, ayırıcı tanı uyarıları ve aile iletişim kılavuzu'
    ],
    bulletsEn: [
      `${ACTIVE_PATIENT_CONDITION_PAIRS.length} physician-reviewed + ${DRAFT_PATIENT_GUIDES.length} expanded educational condition guides`,
      'Emotional, physical, and cognitive signs, evidence-based care, and family support guidance'
    ],
    relatedTr: dedupeLinks([
      ...PATIENT_GUIDE_REGISTRY.map(p => ({ label: p.trName, href: `/bireysel/hastalik/${p.trSlug}` })),
      { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' },
      { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' }
    ]),
    relatedEn: dedupeLinks([
      ...PATIENT_GUIDE_REGISTRY.map(p => ({
        label: ENGLISH_DISORDER_GUIDES[p.enGuideKey as keyof typeof ENGLISH_DISORDER_GUIDES]?.name || p.trName,
        href: `/en/everyone/condition/${p.enSlug}`
      })),
      { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' },
      { label: 'Psychiatric Medications FAQ', href: '/en/everyone/medications-faq' }
    ]),
    semanticTr: {
      summaryMeta: [
        { label: 'Toplam Hasta Rehberi', value: `${PATIENT_GUIDE_REGISTRY.length} Konu` },
        { label: 'Kapsam', value: 'Belirtiler · Ayırıcı Tanı · Terapi · İlaç · Aile İletişimi' }
      ],
      editorialNote:
        'Bu dizindeki her rehber hasta ve yakınları için bilimsel bilgilendirme amacıyla sunulur; bireysel tıbbi tanı veya reçete yerine geçmez.',
      tables: [
        {
          caption: `Ruh Sağlığı Durumları Dizini (${PATIENT_GUIDE_REGISTRY.length} Başlık)`,
          headers: ['Durum', 'Editöryal Durum', 'Kısa Açıklama'],
          rows: PATIENT_GUIDE_REGISTRY.map((p) => [
            p.trName,
            p.clinicalReviewedAt && p.reviewerIdOrRole && p.clinicalReviewStatus === 'reviewed'
              ? 'Hekim İncelemesinden Geçmiş'
              : p.isIndexable
                ? 'Yayında · İmza Kaydı Bekliyor'
                : 'Eğitsel Referans (Klinik İnceleme Sürecinde)',
            p.trSeoDesc
          ])
        }
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Total Condition Guides', value: `${PATIENT_GUIDE_REGISTRY.length} Topics` },
        { label: 'Scope', value: 'Symptoms · Rule-Outs · Psychotherapy · Medication · Family Support' }
      ],
      editorialNote:
        'All condition guides provide accessible educational information for patients and families and never replace professional medical evaluation.',
      tables: [
        {
          caption: `Mental Health Conditions Directory (${PATIENT_GUIDE_REGISTRY.length} Guides)`,
          headers: ['Condition', 'Editorial Status', 'Overview'],
          rows: PATIENT_GUIDE_REGISTRY.map((p) => {
            const enG = ENGLISH_DISORDER_GUIDES[p.enGuideKey as keyof typeof ENGLISH_DISORDER_GUIDES];
            return [
              enG?.name || p.enSlug,
              p.clinicalReviewedAt && p.reviewerIdOrRole && p.clinicalReviewStatus === 'reviewed'
                ? 'Physician Reviewed'
                : p.isIndexable
                  ? 'Published · Formal Sign-Off Pending'
                  : 'Educational Reference (In Clinical Review Queue)',
              enG?.warmIntro || `${enG?.name || p.enSlug} patient and family mental health guide.`
            ];
          })
        }
      ]
    }
  },
  {
    routeBase: { portal: 'patient', targetId: 'belirtiler' },
    cluster: 'psychiatry_az_hub',
    audience: 'both',
    intent: 'general_informational',
    priority: '0.95',
    changefreq: 'weekly',
    includeImageInSitemap: true,
    h1Tr: `Belirtiler & Psikiyatri A–Z Ansiklopedisi (${TOTAL_ENCYCLOPEDIA_COUNT} Kavram)`,
    h1En: `Symptoms & Psychiatry A–Z Encyclopedia (${TOTAL_ENCYCLOPEDIA_COUNT} Concepts)`,
    leadTr: `Psikiyatri nedir, psikiyatrist-psikolog farkı, mani, psikoz, halüsinasyon, hezeyan, anhedoni, dissosiyasyon, katatoni dahil ${COMMON_SYMPTOMS_DATA.length} hekim onaylı ve ${EXPANDED_AZ_ENTRIES.length} genişletilmiş kavram (${TOTAL_ENCYCLOPEDIA_COUNT} toplam), ${CLINICAL_COMPARISONS_DATA.length} ayırıcı karşılaştırma ve ${NEUROSCIENCE_CONCEPTS_DATA.length} nörobilim kavramı.`,
    leadEn: `Searchable A–Z reference featuring ${COMMON_SYMPTOMS_DATA.length} physician-reviewed entries and ${EXPANDED_AZ_ENTRIES.length} expanded reference entries (${TOTAL_ENCYCLOPEDIA_COUNT} total), ${CLINICAL_COMPARISONS_DATA.length} differential comparisons, and ${NEUROSCIENCE_CONCEPTS_DATA.length} neuroscience education concepts.`,
    bulletsTr: [
      `14 klinik kategori · ${COMMON_SYMPTOMS_DATA.length} çekirdek kavram + ${EXPANDED_AZ_ENTRIES.length} genişletilmiş referans maddesi`,
      `${CLINICAL_COMPARISONS_DATA.length} yapılandırılmış ayırıcı tanı & kavram karşılaştırması`,
      `${NEUROSCIENCE_CONCEPTS_DATA.length} beyin devresi, nörotransmitter, plastisite ve biyobelirteç eğitimi`
    ],
    bulletsEn: [
      `14 clinical categories · ${COMMON_SYMPTOMS_DATA.length} published core concepts + ${EXPANDED_AZ_ENTRIES.length} expanded reference entries`,
      `${CLINICAL_COMPARISONS_DATA.length} structured clinical & psychological comparisons`,
      `${NEUROSCIENCE_CONCEPTS_DATA.length} brain-circuit, neurotransmitter, plasticity, and biomarker literacy topics`
    ],
    relatedTr: dedupeLinks([
      ...CORE_PILLAR_LINKS_TR,
      ...COMMON_SYMPTOMS_DATA.map((s) => ({ label: s.label, href: `/bireysel/belirtiler/${s.slug}` })),
      ...EXPANDED_AZ_ENTRIES.map((e) => ({ label: e.labelTr, href: `/bireysel/belirtiler/${e.slug}` }))
    ]),
    relatedEn: dedupeLinks([
      ...CORE_PILLAR_LINKS_EN,
      ...COMMON_SYMPTOMS_DATA.map((s) => ({ label: getLocalizedSymptom(s, 'en').label, href: `/en/everyone/symptoms/${getSymptomEnSlug(s)}` })),
      ...EXPANDED_AZ_ENTRIES.map((e) => ({ label: e.labelEn, href: `/en/everyone/symptoms/${e.enSlug}` }))
    ]),
    semanticTr: {
      summaryMeta: [
        { label: 'Psikiyatri A–Z Toplamı', value: `${TOTAL_ENCYCLOPEDIA_COUNT} Kavram (${COMMON_SYMPTOMS_DATA.length} Çekirdek + ${EXPANDED_AZ_ENTRIES.length} Genişletilmiş Referans)` },
        { label: 'Karşılaştırma & Nörobilim', value: `${CLINICAL_COMPARISONS_DATA.length} Karşılaştırma · ${NEUROSCIENCE_CONCEPTS_DATA.length} Nörobilim Kavramı` }
      ],
      tables: [
        {
          caption: `Yapılandırılmış Klinik & Kavramsal Karşılaştırmalar (${CLINICAL_COMPARISONS_DATA.length})`,
          headers: ['Karşılaştırma Başlığı', 'Kavram A', 'Kavram B'],
          rows: CLINICAL_COMPARISONS_DATA.map((c) => [c.titleTr, c.entityATr, c.entityBTr])
        },
        {
          caption: `Nörobilim ve Nörobiyoloji Eğitimi (${NEUROSCIENCE_CONCEPTS_DATA.length})`,
          headers: ['Konu', 'Klinik Bağlantı'],
          rows: NEUROSCIENCE_CONCEPTS_DATA.map((n) => [n.titleTr, n.clinicalLinkTr])
        }
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Psychiatry A–Z Catalog', value: `${TOTAL_ENCYCLOPEDIA_COUNT} Concepts (${COMMON_SYMPTOMS_DATA.length} Published + ${EXPANDED_AZ_ENTRIES.length} Expanded Reference)` },
        { label: 'Comparisons & Neuroscience', value: `${CLINICAL_COMPARISONS_DATA.length} Comparisons · ${NEUROSCIENCE_CONCEPTS_DATA.length} Neuroscience Concepts` }
      ],
      tables: [
        {
          caption: `Structured Clinical & Conceptual Comparisons (${CLINICAL_COMPARISONS_DATA.length})`,
          headers: ['Comparison Topic', 'Concept A', 'Concept B'],
          rows: CLINICAL_COMPARISONS_DATA.map((c) => [c.titleEn, c.entityAEn, c.entityBEn])
        },
        {
          caption: `Psychiatric Neuroscience Education (${NEUROSCIENCE_CONCEPTS_DATA.length})`,
          headers: ['Concept', 'Clinical Relevance'],
          rows: NEUROSCIENCE_CONCEPTS_DATA.map((n) => [n.titleEn, n.clinicalLinkEn])
        }
      ]
    }
  },
  {
    routeBase: { portal: 'patient', targetId: 'terapiler' },
    cluster: 'psychotherapy_hub',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.85',
    changefreq: 'weekly',
    h1Tr: 'Psikoterapi Rehberi: BDT, EMDR, Şema Terapi, ACT ve Dinamik Terapi',
    h1En: 'Psychotherapy Guide: CBT, EMDR, Schema Therapy, ACT & Psychodynamic Care',
    leadTr: `${THERAPIES_DATA.length} kanıta dayalı psikoterapi ekolünün çalışma mekanizmaları, hangi durumlarda tercih edildiği, seans yapıları ve etik standartları.`,
    leadEn: `Structured guide to ${THERAPIES_DATA.length} psychotherapy modalities including CBT, ERP, EMDR, DBT, ACT, IPT, Schema Therapy, and psychodynamic therapy.`,
    bulletsTr: ['BDT (CBT), ERP, EMDR, DBT, ACT, Şema Terapi, Kişilerarası Terapi (IPT) ve Psikodinamik Terapi'],
    bulletsEn: ['CBT, ERP, EMDR, DBT, ACT, Schema Therapy, Interpersonal Therapy (IPT), and Psychodynamic Therapy'],
    relatedTr: [
      { label: 'Psikiyatrist ve psikolog farkı', href: '/bireysel/belirtiler/psikiyatrist-psikolog-farki' },
      { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' },
      { label: 'Ruh Sağlığı Durumları', href: '/bireysel/hastaliklar' },
      { label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' },
      { label: 'Psikodinamik İçgörüler', href: '/psikodinamik' }
    ],
    relatedEn: [
      { label: 'Psychiatrist vs. Psychologist', href: '/en/everyone/symptoms/psychiatrist-vs-psychologist' },
      { label: 'Psychiatric Medications FAQ', href: '/en/everyone/medications-faq' },
      { label: 'Mental Health Conditions', href: '/en/everyone/conditions' },
      { label: 'Symptoms & Psychiatry A–Z', href: '/en/everyone/symptoms' },
      { label: 'Psychodynamic Insights', href: '/en/psychodynamic' }
    ],
    semanticTr: {
      tables: [
        {
          caption: `Psikoterapi Yaklaşımları ve Endikasyon Matrisi (${THERAPIES_DATA.length} Yaklaşım)`,
          headers: ['Terapi Ekolü', 'Kategori', 'Temel Uygulama Alanları', 'Seans Yapısı'],
          rows: THERAPIES_DATA.map((th) => [
            `${th.name} (${th.code})`,
            th.categoryLabel,
            th.bestFor.join(', '),
            th.sessionInfo
          ])
        }
      ]
    },
    semanticEn: {
      tables: [
        {
          caption: `Evidence-Based Psychotherapy Modalities (${THERAPIES_DATA.length} Approaches)`,
          headers: ['Modality', 'Category', 'Primary Indications', 'Typical Format'],
          rows: THERAPIES_DATA.map((th) => {
            const enTh = ENGLISH_THERAPIES_DATA[th.id];
            return [
              `${enTh?.name || th.name} (${enTh?.code || th.code})`,
              enTh?.categoryLabel || th.categoryLabel,
              (enTh?.bestFor || th.bestFor).join(', '),
              enTh?.sessionInfo || th.sessionInfo
            ];
          })
        }
      ]
    }
  },
  {
    routeBase: { portal: 'patient', targetId: 'ilaclar-sss' },
    cluster: 'medication_faq',
    audience: 'public',
    intent: 'medication_information',
    priority: '0.85',
    changefreq: 'weekly',
    h1Tr: 'Psikiyatri İlaçları Hakkında Sıkça Sorulan Sorular',
    h1En: 'Psychiatric Medications: Frequently Asked Questions',
    leadTr: 'Antidepresanlar bağımlılık yapar mı, ne zaman etki eder, yan etkiler nasıl yönetilir ve ilaç bırakma süreci nasıl planlanır? Bilimsel ve net yanıtlar.',
    leadEn: 'Evidence-based answers on antidepressant onset, non-addiction vs. gradual tapering, side-effect management, and maintenance duration.',
    bulletsTr: ['SSRI/SNRI etki başlangıcı (2–6 hafta)', 'Bağımlılık ile kesilme belirtisi arasındaki bilimsel fark', 'Hekim kontrolünde kademeli azaltma'],
    bulletsEn: ['SSRI/SNRI onset timeline (2–6 weeks)', 'Scientific distinction between addiction and discontinuation symptoms', 'Clinician-guided tapering'],
    relatedTr: [
      { label: `${MEDICATIONS_DATA.length} Psikotrop İlaç Monografı (Klinik)`, href: '/klinik/tedaviler' },
      { label: 'Doğrular ve Yanlışlar', href: '/bireysel/yaklasimlar-ve-bilgiler' },
      { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' }
    ],
    relatedEn: [
      { label: `${MEDICATIONS_DATA.length} Psychotropic Drug Monographs (Clinical)`, href: '/en/clinical/medications' },
      { label: 'Mental Health Facts & Myths', href: '/en/everyone/facts-myths' },
      { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Soru Sayısı', value: `${TR_MEDICATION_FAQS.length} Temel Soru-Yanıt` },
        { label: 'Klinik Dayanak', value: 'NICE NG222 · Maudsley · TPD Uzlaşı İlkeleri' }
      ],
      editorialNote:
        'Psikiyatri ilaçlarına başlama, doz artırma, değiştirme veya bırakma kararları daima takip eden hekimle birlikte planlanmalıdır; ilaçları aniden kesmeyiniz.',
      sections: [
        {
          heading: 'Sıkça Sorulan Sorular ve Bilimsel Yanıtlar',
          definitionList: TR_MEDICATION_FAQS.map((item) => ({ term: item.q, description: item.a }))
        }
      ],
      citations: [
        'NICE Guideline NG222: Depression in Adults: Treatment and Management',
        'Horowitz MA, Taylor D. The Maudsley Deprescribing Guidelines (2024)',
        'Türkiye Psikiyatri Derneği (TPD) Uzlaşı Metinleri'
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'FAQ Entries', value: `${ENGLISH_MEDICATION_FAQS.length} Evidence-Based Q&As` },
        { label: 'Clinical Basis', value: 'NICE NG222 · Maudsley Deprescribing · APA Guidance' }
      ],
      editorialNote:
        'Decisions to start, adjust, switch, or taper psychiatric medications should always be made collaboratively with your prescribing clinician.',
      sections: [
        {
          heading: 'Common Questions & Evidence-Based Answers',
          definitionList: ENGLISH_MEDICATION_FAQS.map((item) => ({ term: item.q, description: item.a }))
        }
      ],
      citations: [
        'NICE Guideline NG222: Depression in Adults: Treatment and Management',
        'Horowitz MA, Taylor D. The Maudsley Deprescribing Guidelines (2024)',
        'American Psychiatric Association Clinical Practice Guidelines'
      ]
    }
  },
  {
    routeBase: { portal: 'patient', targetId: 'yaklasimlar-ve-bilgiler' },
    cluster: 'myths_facts',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.8',
    changefreq: 'weekly',
    h1Tr: '50 Önemli Ruh Sağlığı Gerçeği ve Doğru Bilinen Yanlışlar',
    h1En: '50 Key Mental Health Facts & Common Myths',
    leadTr: 'Ruh sağlığı, psikiyatrik tanılar, psikoterapi ve ilaç tedavileri hakkında toplumda sık görülen yanlış inanışların bilimsel açıklamaları.',
    leadEn: 'Evidence-based clarifications countering common public myths about psychiatric diagnoses, psychotherapy, and psychotropic medications.',
    bulletsTr: ['DSÖ, APA, NICE ve Maudsley klinik uzlaşılarıyla uyumlu 50 temel bilgi', 'Damgalama karşıtı bilimsel psikoeğitim'],
    bulletsEn: ['Core clarifications aligned with WHO, APA, NICE, and Maudsley clinical consensus', 'Anti-stigma evidence-based psychoeducation'],
    relatedTr: dedupeLinks([
      ...CORE_PILLAR_LINKS_TR.slice(0, 4),
      { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' },
      { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' }
    ]),
    relatedEn: dedupeLinks([
      ...CORE_PILLAR_LINKS_EN.slice(0, 4),
      { label: 'Psychiatric Medications FAQ', href: '/en/everyone/medications-faq' },
      { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' }
    ]),
    semanticTr: {
      summaryMeta: [
        { label: 'Kapsam', value: `${PSYCHIATRIC_FACTS_50.length} Bilimsel Gerçek & Doğru Bilinen Yanlışlar` },
        { label: 'Kaynak Kurumlar', value: 'WHO · APA · TPD · NICE' }
      ],
      editorialNote:
        'Ruhsal bozukluklara ilişkin yanlış inanışlar tedavi başvurusunu yıllarca geciktirebilir. Aşağıdaki veriler uluslararası kurumların bilimsel uzlaşılarından derlenmiştir.',
      tables: [
        {
          caption: `50 Bilimsel Ruh Sağlığı Gerçeği (WHO / APA / TPD) — Seçilmiş Özet (${PSYCHIATRIC_FACTS_50.length} Kayıt)`,
          headers: ['Alan', 'Bilimsel Gerçek', 'Kurum', 'Klinik Çıkarım'],
          rows: PSYCHIATRIC_FACTS_50.map((f) => [f.category, f.title, f.org, f.implication])
        }
      ],
      citations: ['WHO World Mental Health Report', 'APA Clinical Practice Guidelines', 'Türkiye Psikiyatri Derneği (TPD) Uzlaşı Metinleri']
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Scope', value: `${ENGLISH_MYTHS_DATA.length} Clarified Myths & 50 Mental Health Facts` },
        { label: 'Sources', value: 'WHO · APA · NICE · Maudsley · FDA / EMA' }
      ],
      editorialNote:
        'Misconceptions and stigma delay mental health care by years. These evidence-based clarifications separate clinical science from common myths.',
      sections: [
        {
          heading: `Common Myths vs. Scientific Facts (${ENGLISH_MYTHS_DATA.length} Core Clarifications)`,
          definitionList: ENGLISH_MYTHS_DATA.map((m) => ({
            term: m.myth,
            description: `${m.truth} Clinical takeaway: ${m.doctorNote} (${m.source})`
          }))
        }
      ],
      citations: ['WHO World Mental Health Report', 'NICE NG222', 'American Psychiatric Association Guidelines', 'Maudsley Deprescribing Guidelines']
    }
  },
  {
    routeBase: { portal: 'patient', targetId: 'acil-durumlar' },
    cluster: 'crisis_help',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: 'Acil Durumlar, Kriz Destek Hatları ve Başvuru Bilgisi',
    h1En: 'Emergency Medical Services, Crisis Helplines & Outpatient Care Guide',
    leadTr: 'Kendine veya başkasına zarar verme riski, akut psikoz veya şiddetli kriz anlarında hayati acil çağrı hatları, bağımlılık danışmanlığı ve poliklinik randevu kanalları arasındaki farklar.',
    leadEn: 'Immediate safety steps during psychiatric crises clearly distinguishing life-threatening emergency dispatch, crisis counseling helplines, and routine outpatient scheduling.',
    bulletsTr: [
      'Acil Tıbbi Müdahale (Hayati Tehlike): 112 Acil Çağrı Merkezi',
      'Bağımlılık Danışma Hattı (Destek / Acil Sevk Dışı): 115 YEDAM (Yeşilay Danışmanlık Merkezi)',
      'Kamu Hastanesi Poliklinik Randevusu (Acil Dışı): 182 MHRS (Merkezi Hekim Randevu Sistemi)'
    ],
    bulletsEn: [
      'Immediate Emergency Medical Dispatch: 112 (Turkey / EU), 999 (UK), 911 (US / Canada)',
      'Crisis & Addiction Counseling Helplines (Support / Non-Dispatch): 988 (US / Canada), NHS 111 Mental Health (UK), 115 YEDAM (Turkey)',
      'Public Hospital Outpatient Appointment Scheduling (Non-Emergency): 182 MHRS (Turkey)'
    ],
    relatedTr: [
      { label: 'Acil Psikiyatri Protokolleri (Hekimler)', href: '/klinik/acil' },
      { label: 'Psikiyatri Neye Bakar?', href: '/bireysel/belirtiler/psikiyatri-neye-bakar' },
      { label: 'Depresyon Rehberi', href: '/bireysel/hastalik/depresyon' },
      { label: 'Panik Atak Rehberi', href: '/bireysel/hastalik/panik-atak' }
    ],
    relatedEn: [
      { label: 'Emergency Psychiatry Protocols (Clinicians)', href: '/en/clinical/emergency' },
      { label: 'What Conditions Does Psychiatry Treat?', href: '/en/everyone/symptoms/what-does-psychiatry-treat' },
      { label: 'Depression Guide', href: '/en/everyone/condition/depression' },
      { label: 'Panic Disorder Guide', href: '/en/everyone/condition/panic' }
    ]
  },

  // 3. Clinical Portal Hubs
  {
    routeBase: { portal: 'professional' },
    cluster: 'clinical_hub',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.95',
    changefreq: 'daily',
    includeImageInSitemap: true,
    h1Tr: 'TRPsikiyatri Klinik Portal — Hekimler İçin Karar Destek ve Psikofarmakoloji',
    h1En: 'TRPsikiyatri Clinical Portal — Psychiatry & Psychopharmacology Reference',
    leadTr: `Psikiyatristler, asistan hekimler ve tıp öğrencileri için ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, QTc/CrCl/CYP450 hesaplayıcıları ve acil protokoller.`,
    leadEn: `Structured clinical reference for psychiatrists, residents, and physicians featuring ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 disorder guides, ${MEDICATIONS_DATA.length} psychotropic monographs, QTc/CrCl/CYP450 calculators, and emergency protocols.`,
    bulletsTr: [
      `${DISORDERS_DATA.length} Psikiyatrik Tanı & Tedavi Algoritması`,
      `${MEDICATIONS_DATA.length} Psikotrop İlaç Monografı (doz, CYP450, reseptör profili, izlem)`,
      'QTc (Bazett/Fridericia/Hodges), CrCl (Cockcroft-Gault), CPZ & BZD eşdeğerlik araçları',
      `${activeScales.length} interaktif valide klinik ölçek ve 6 acil psikiyatri protokolü`
    ],
    bulletsEn: [
      `${DISORDERS_DATA.length} Psychiatric Disorder Guides (DSM-5-TR / ICD-11)`,
      `${MEDICATIONS_DATA.length} Psychotropic Medication Monographs (dosing, CYP450, receptors, monitoring)`,
      'QTc (Bazett/Fridericia/Hodges), CrCl (Cockcroft-Gault), CPZ & BZD equivalence calculators',
      `${activeScales.length} validated interactive psychiatric scales and 6 emergency psychiatry protocols`
    ],
    relatedTr: [
      { label: `Psikiyatrik Tanılar (${DISORDERS_DATA.length})`, href: '/klinik/tanilar' },
      { label: `İlaç Monografları (${MEDICATIONS_DATA.length})`, href: '/klinik/tedaviler' },
      { label: 'Klinik Hesaplayıcılar (QTc/CYP)', href: '/klinik/tablolar' },
      { label: 'Klinik Değerlendirme (MSE)', href: '/klinik/degerlendirme' },
      { label: 'Klinik Ölçekler (41 Ölçek)', href: '/klinik/olcekler' },
      { label: 'Acil Psikiyatri Protokolleri', href: '/klinik/acil' },
      { label: 'Özel Klinik Alanlar (CLP)', href: '/klinik/ozel-alanlar' },
      { label: 'Uluslararası Klinik Kılavuzlar', href: '/klinik/kilavuzlar' },
      { label: 'MedCalc Hub (20 Hesaplayıcı)', href: '/klinik/hesaplayicilar' },
      { label: 'LabAtlas (50 Parametre)', href: '/klinik/laboratuvar' },
      { label: 'MedPsych Nexus (40 Sistemik Konu)', href: '/klinik/sistemik-tip' },
      { label: `İlaçların Psikiyatrik Yan Etkileri (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} Atlas)`, href: '/ilaclarin-psikiyatrik-yan-etkileri' },
      { label: 'Klinik Farmakoloji & Farmakovijilans', href: '/ilaclar' },
      { label: 'Klinik Nöropsikiyatri', href: '/noropsikiyatri' },
      { label: 'Reçeteleme Asistanı', href: '/receteleme-asistani' },
      { label: 'Evidence Hub', href: '/kanit-merkezi' },
      { label: 'Kanıt Ağı', href: '/kanit-agi' },
      { label: 'Akademik Kaynaklar', href: '/kaynaklar' }
    ],
    relatedEn: [
      { label: `Psychiatric Disorders (${DISORDERS_DATA.length})`, href: '/en/clinical/disorders' },
      { label: `Psychotropic Monographs (${MEDICATIONS_DATA.length})`, href: '/en/clinical/medications' },
      { label: 'Clinical Calculators (QTc/CYP)', href: '/en/clinical/calculators' },
      { label: 'Clinical Assessment (MSE)', href: '/en/clinical/assessment' },
      { label: 'Clinical Scales (41 Scales)', href: '/en/clinical/scales' },
      { label: 'Emergency Psychiatry Protocols', href: '/en/clinical/emergency' },
      { label: 'Special Populations (CLP)', href: '/en/clinical/special-areas' },
      { label: 'International Clinical Guidelines', href: '/en/clinical/guidelines' },
      { label: 'MedCalc Hub (20 Calculators)', href: '/en/clinical/medcalc' },
      { label: 'LabAtlas (50 Parameters)', href: '/en/clinical/laboratory' },
      { label: 'MedPsych Nexus (40 Topics)', href: '/en/clinical/systemic-medicine' },
      { label: `Psychiatric Side Effects Atlas (${PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length} Reviews)`, href: '/en/psychiatric-side-effects-of-medications' },
      { label: 'Clinical Pharmacology & Pharmacovigilance', href: '/en/medications-hub' },
      { label: 'Clinical Neuropsychiatry', href: '/en/neuropsychiatry' },
      { label: 'Prescribing Assistant', href: '/en/prescribing-assistant' },
      { label: 'Evidence Hub', href: '/en/evidence-hub' },
      { label: 'Evidence Constellation', href: '/en/evidence-constellation' },
      { label: 'Clinical Resources Center', href: '/en/resources' }
    ]
  },
  {
    routeBase: { portal: 'professional', section: 'tables' },
    cluster: 'clinical_calculators',
    audience: 'clinician',
    intent: 'clinical_tool_usage',
    priority: '0.9',
    changefreq: 'weekly',
    h1Tr: 'Klinik Psikiyatri Hesaplayıcıları ve Tablolar (QTc, CrCl, CYP450, CPZ)',
    h1En: 'Clinical Psychiatry Calculators & Matrices (QTc, CrCl, CYP450, CPZ)',
    leadTr: 'EKG QTc hesaplayıcı (Bazett, Fridericia, Framingham, Hodges), Cockcroft-Gault CrCl, CYP450 ilaç etkileşim matrisi, lityum doz tahmincisi ve antipsikotik/benzodiazepin eşdeğerlik tabloları.',
    leadEn: 'Automated ECG QTc calculator (Bazett, Fridericia, Framingham, Hodges), Cockcroft-Gault CrCl, CYP450 interaction matrix, lithium estimator, and antipsychotic/benzodiazepine equivalence tables.',
    bulletsTr: ['QTc otomatik düzeltme formülleri', 'CYP450 inhibitör/indükleyici etkileşim matrisi', 'Antipsikotik CPZ eşdeğerlik ve geçiş (switch) rehberi'],
    bulletsEn: ['Automated QTc correction formulas', 'CYP450 inhibitor/inducer interaction matrix', 'Antipsychotic CPZ equivalence and cross-titration reference'],
    relatedTr: [
      { label: `${MEDICATIONS_DATA.length} İlaç Monografı`, href: '/klinik/tedaviler' },
      { label: 'Reçeteleme Asistanı (Organ Güvenliği)', href: '/receteleme-asistani' },
      { label: 'MedCalc Hub (20 Multidisipliner Hesaplayıcı)', href: '/klinik/hesaplayicilar' },
      { label: '3D İlaç Etkileşim Ağı', href: '/deneysel/ilac-etkilesimi' }
    ],
    relatedEn: [
      { label: `${MEDICATIONS_DATA.length} Drug Monographs`, href: '/en/clinical/medications' },
      { label: 'Prescribing Assistant (Organ Safety)', href: '/en/prescribing-assistant' },
      { label: 'MedCalc Hub (20 Multidisciplinary Calculators)', href: '/en/clinical/medcalc' },
      { label: '3D Drug Interaction Network', href: '/en/experimental/drug-interactions' }
    ],
    semanticTr: {
      editorialNote:
        'QTc, Cockcroft-Gault CrCl ve lityum izlem araçları tarayıcı içinde çalışır ve hasta verisi kaydetmez. Doz kararları hastanın klinik durumu, elektrolitleri ve güncel KÜB/SmPC sınırlarıyla birlikte verilmelidir.',
      sections: [
        {
          heading: 'Klinik Hesaplayıcı Metodolojisi ve Sınırlılıklar',
          definitionList: [
            {
              term: 'QTc Düzeltmesi (Bazett, Fridericia, Framingham, Hodges)',
              description: 'Bazett taşikardide (>100 atım/dk) QTc değerini olduğundan yüksek ölçebilir; psikofarmakolojide hız bağımlı hatayı azaltmak için Fridericia ve Framingham formülleri sıklıkla tercih edilir. QRS ≥ 120 ms varlığında JTc değerlendirilmesi gerekir.'
            },
            {
              term: 'Cockcroft-Gault Kreatinin Klirensi (CrCl)',
              description: 'Birçok psikotrop ilacın renal doz ayarlama prospektüs eşiği mL/dk cinsinden Cockcroft-Gault formülüne dayanır; 1,73 m² normalize eGFR ile doğrudan eşdeğer kabul edilmemelidir.'
            },
            {
              term: 'Lityum Serum İzlemi ve Eşdeğerlik Tabloları',
              description: 'Serum lityum örneği son dozdan yaklaşık 12 saat sonra (vadi düzey) alınır; CPZ ve benzodiazepin eşdeğerlik oranları klinik geçişlerde başlangıç referansıdır, bireysel yanıt ve toleransa göre titre edilir.'
            }
          ]
        }
      ],
      tables: [
        {
          caption: 'Antipsikotik Klorpromazin & Olanzapin Eşdeğerlik Özeti',
          headers: ['Antipsikotik', 'CPZ 100 mg Eşdeğeri (mg)', 'Olanzapin 5 mg Eşdeğeri (mg)', 'QTc Riski'],
          rows: ANTIPSYCHOTIC_EQUIVALENCE_DATA.map((a) => {
            const qtc = QTC_RISK_DATA.find((q) => q.drug.toLowerCase().includes(a.genericName.toLowerCase().slice(0, 5)));
            return [a.genericName, String(a.chlorpromazineEq), String(a.olanzapineEq), qtc?.credibleMedsCategory || '—'];
          })
        },
        {
          caption: 'Benzodiazepin Eşdeğerlik & CYP450 Özeti',
          headers: ['Ajan', 'Diazepam 10 mg Eşdeğeri (mg)', 'Yarı Ömür (t½)'],
          rows: BENZODIAZEPINE_DATA.map((b) => [b.name, String(b.equivalentDose), b.halfLifeHours])
        },
        {
          caption: 'Majör CYP450 Psikotrop Enzim Matrisi',
          headers: ['Enzim', 'Başlıca Substratlar', 'Güçlü İnhibitörler'],
          rows: CYP_MATRIX_DATA.map((c) => [c.enzyme, c.majorSubstrates.join(', '), c.strongInhibitors.join(', ')])
        }
      ],
      citations: [
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.). Wiley-Blackwell.',
        'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron. 1976;16(1):31-41.',
        'CredibleMeds / AZCERT QTdrugs Risk Stratification Categories.'
      ]
    },
    semanticEn: {
      editorialNote:
        'QTc, Cockcroft-Gault CrCl, and lithium reference tools run locally in the browser without storing clinical inputs. Prescribing decisions must integrate electrolytes, concomitant CYP450 modifiers, and official SmPC/FDA labeling.',
      sections: [
        {
          heading: 'Clinical Calculator Methodology & Limitations',
          definitionList: [
            {
              term: 'QTc Correction (Bazett, Fridericia, Framingham, Hodges)',
              description: 'Bazett overcorrects at higher heart rates (>100 bpm); Fridericia or Framingham formulas reduce rate-related bias when assessing antipsychotic or antidepressant QTc prolongation. Wide QRS (>=120 ms) requires JTc evaluation.'
            },
            {
              term: 'Cockcroft-Gault Creatinine Clearance (CrCl)',
              description: 'Regulatory renal dosing thresholds for several psychotropics remain anchored to Cockcroft-Gault mL/min rather than body-surface-area-indexed eGFR (mL/min/1.73 m2).'
            },
            {
              term: 'Lithium Trough Timing & Equivalence Tables',
              description: 'Standardized serum lithium levels require a 12-hour post-dose trough at steady state. Chlorpromazine and benzodiazepine equivalence tables provide initial cross-titration orientation rather than rigid conversion ratios.'
            }
          ]
        }
      ],
      tables: [
        {
          caption: 'Antipsychotic Chlorpromazine & Olanzapine Dose Equivalence Summary',
          headers: ['Agent', 'CPZ 100 mg Eq (mg)', 'Olanzapine 5 mg Eq (mg)', 'QTc Risk Profile'],
          rows: ANTIPSYCHOTIC_EQUIVALENCE_DATA.map((a) => {
            const qtc = QTC_RISK_DATA.find((q) => q.drug.toLowerCase().includes(a.genericName.toLowerCase().slice(0, 5)));
            return [a.genericName, String(a.chlorpromazineEq), String(a.olanzapineEq), qtc?.credibleMedsCategory || 'See monograph'];
          })
        },
        {
          caption: 'Benzodiazepine Equivalence & CYP450 Reference',
          headers: ['Benzodiazepine', 'Diazepam 10 mg Eq (mg)', 'Half-Life (t½)'],
          rows: BENZODIAZEPINE_DATA.map((b) => [b.name, String(b.equivalentDose), b.halfLifeHours])
        },
        {
          caption: 'Major CYP450 Psychotropic Enzymatic Matrix',
          headers: ['Enzyme', 'Major Substrates', 'Strong Inhibitors'],
          rows: CYP_MATRIX_DATA.map((c) => [c.enzyme, c.majorSubstrates.join(', '), c.strongInhibitors.join(', ')])
        }
      ],
      citations: [
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.). Wiley-Blackwell.',
        'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron. 1976;16(1):31-41.',
        'CredibleMeds / AZCERT QTdrugs Risk Stratification Categories.'
      ]
    }
  },
  {
    routeBase: { portal: 'professional', section: 'assessment' },
    cluster: 'clinical_assessment',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.85',
    changefreq: 'weekly',
    h1Tr: 'Klinik Değerlendirme ve Ruhsal Durum Muayenesi (MSE) Atlası',
    h1En: 'Psychiatric Assessment & Mental Status Examination (MSE) Atlas',
    leadTr: 'Yapılandırılmış psikiyatrik görüşme, Mental Durum Muayenesi (MSE) terminoloji atlası, SAFE-T intihar risk değerlendirmesi ve organik dışlama tetkik listesi.',
    leadEn: 'Structured psychiatric interview guide, Mental Status Examination (MSE) terminology atlas, SAFE-T suicide risk stratification, and medical rule-out workup.',
    bulletsTr: ['Ruhsal Durum Muayenesi (MSE) sistematik bileşenleri', 'SAFE-T intihar risk çerçevesi', 'Organik nedenlerin tıbbi dışlanması'],
    bulletsEn: ['Systematic Mental Status Examination (MSE) domains', 'SAFE-T suicide risk framework', 'Medical and toxicological differential workup'],
    relatedTr: [
      { label: 'Klinik Ölçekler', href: '/klinik/olcekler' },
      { label: 'Acil Psikiyatri', href: '/klinik/acil' },
      { label: 'Psikiyatrik Tanılar', href: '/klinik/tanilar' },
      { label: 'Klinik Hesaplayıcılar', href: '/klinik/tablolar' },
      { label: 'LabAtlas Klinik Laboratuvar', href: '/klinik/laboratuvar' }
    ],
    relatedEn: [
      { label: 'Clinical Scales', href: '/en/clinical/scales' },
      { label: 'Emergency Psychiatry', href: '/en/clinical/emergency' },
      { label: 'Psychiatric Disorders', href: '/en/clinical/disorders' },
      { label: 'Clinical Calculators', href: '/en/clinical/calculators' },
      { label: 'LabAtlas Laboratory Reference', href: '/en/clinical/laboratory' }
    ],
    semanticTr: {
      sections: [
        {
          heading: `Ruhsal Durum Muayenesi (MSE) Alanları (${MSE_DATA.length} Modül)`,
          paragraphs: [
            'Ruhsal Durum Muayenesi; görünüm, davranış, konuşma, duygudurum, duygulanım, düşünce süreci ve içeriği, algı, biliş, içgörü ve yargılama alanlarının sistematik klinik kaydını sağlar.'
          ],
          definitionList: MSE_DATA.map((grp) => ({
            term: grp.title,
            description: `${grp.description} — Örnek bulgular: ${grp.options.slice(0, 4).map((o) => o.term).join(' · ')}`
          }))
        }
      ],
      citations: [
        'American Psychiatric Association. DSM-5-TR (2022).',
        'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
        'SAMHSA SAFE-T (Suicide Assessment Five-Step Evaluation and Triage) Protocol.',
        'NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence.'
      ]
    },
    semanticEn: {
      sections: [
        {
          heading: `Mental Status Examination (MSE) Structured Domains (${MSE_DATA_EN.length} Modules)`,
          paragraphs: [
            'The Mental Status Examination provides a systematic clinical record across appearance, behavior, speech, mood, affect, thought process and content, perception, cognition, insight, and judgment.'
          ],
          definitionList: MSE_DATA_EN.map((grp) => ({
            term: grp.title,
            description: `${grp.description} — Key terms: ${grp.options.slice(0, 4).map((o) => o.term).join(' · ')}`
          }))
        }
      ],
      citations: [
        'American Psychiatric Association. DSM-5-TR (2022).',
        'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
        'SAMHSA SAFE-T (Suicide Assessment Five-Step Evaluation and Triage) Protocol.',
        'NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence.'
      ]
    }
  },
  {
    routeBase: { portal: 'professional', section: 'scales' },
    cluster: 'clinical_scales_hub',
    audience: 'clinician',
    intent: 'clinical_tool_usage',
    priority: '0.9',
    changefreq: 'weekly',
    h1Tr: 'Klinik Psikiyatri Ölçekleri (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND)',
    h1En: 'Clinical Psychiatry Rating Scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND)',
    leadTr: `${activeScales.length} valide edilmiş interaktif klinik ölçek (otomatik puanlama ve kesme değeri yorumu) ile ${disabledScales.length} telifli/referans ölçeğin klinik kullanım özeti.`,
    leadEn: `${activeScales.length} validated interactive psychiatric rating scales with automated scoring and cutoffs, alongside structured clinical reference summaries for ${disabledScales.length} additional instruments.`,
    bulletsTr: activeScales.map(s => `${s.code} — ${s.name}`),
    bulletsEn: activeScales.map(s => `${s.code} — ${ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name}`),
    relatedTr: [
      ...activeScales.map(s => ({ label: `${s.code} — ${s.name}`, href: `/klinik/olcekler/${s.id}` })),
      ...disabledScales.map(s => ({ label: `${s.code} — ${s.name} [Referans]`, href: `/klinik/olcekler/${s.id}` }))
    ],
    relatedEn: [
      ...activeScales.map(s => ({ label: `${ENGLISH_SCALE_CODES[s.id] || s.code} — ${ENGLISH_SCALE_TITLES[s.id] || s.name}`, href: `/en/clinical/scales/${s.id}` })),
      ...disabledScales.map(s => ({ label: `${ENGLISH_SCALE_CODES[s.id] || s.code} — ${ENGLISH_SCALE_TITLES[s.id] || s.name} [Reference]`, href: `/en/clinical/scales/${s.id}` }))
    ]
  },
  {
    routeBase: { portal: 'professional', section: 'disorders' },
    cluster: 'clinical_disorders_hub',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.95',
    changefreq: 'weekly',
    h1Tr: `Psikiyatrik Tanılar ve DSM-5-TR / ICD-11 Rehberi (${DISORDERS_DATA.length} Tanı)`,
    h1En: `Psychiatric Disorders & DSM-5-TR / ICD-11 Reference (${DISORDERS_DATA.length} Conditions)`,
    leadTr: `${DISORDERS_DATA.length} psikiyatrik bozukluk için DSM-5-TR ve ICD-11 tanı ölçütleri, ayırıcı tanı, kırmızı bayraklar ve kanıta dayalı tedavi algoritmaları.`,
    leadEn: `DSM-5-TR and ICD-11 diagnostic criteria, differential diagnosis, red flags, and first-line evidence-based treatment algorithms across ${DISORDERS_DATA.length} psychiatric disorders.`,
    bulletsTr: ['Duygudurum, psikotik, anksiyete, OKB, travma, dissosiyatif, kişilik, nörogelişimsel, uyku, yeme ve madde kullanım bozuklukları'],
    bulletsEn: ['Mood, psychotic, anxiety, OCD-related, trauma, dissociative, personality, neurodevelopmental, sleep, eating, and substance-use disorders'],
    relatedTr: DISORDERS_DATA.map(d => ({ label: `${d.name} (${d.dsmCode})`, href: `/klinik/tanilar/${d.id}` })),
    relatedEn: DISORDERS_DATA.map(d => ({ label: `${ENGLISH_DISORDER_NAMES[d.id]?.name || d.name} (${d.dsmCode})`, href: `/en/clinical/disorders/${d.id}` })),
    semanticTr: {
      summaryMeta: [
        { label: 'Toplam Tanı Monografı', value: `${DISORDERS_DATA.length} Bozukluk` },
        { label: 'Sınıflandırma', value: 'DSM-5-TR ve ICD-11 Çift Kodlama' }
      ],
      editorialNote:
        'Her tanı sayfası süre ölçütleri, tıbbi/toksikolojik dışlama kriterleri, ayırıcı tanı tabloları ve birinci basamak tedavi algoritmalarını içerir; telifli ölçütlerin tam metni yerine klinik sentez sunar.',
      tables: [
        {
          caption: `Klinik Tanı Kategorileri Özeti (${DISORDERS_DATA.length} Tanı)`,
          headers: ['Kategori', 'Tanı Sayısı', 'Örnek Başlıklar'],
          rows: Array.from(
            DISORDERS_DATA.reduce<Map<string, string[]>>((acc, d) => {
              const list = acc.get(d.category) || [];
              list.push(d.name);
              acc.set(d.category, list);
              return acc;
            }, new Map())
          ).map(([cat, names]) => [cat, String(names.length), names.slice(0, 4).join(' · ')])
        }
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Disorder Monographs', value: `${DISORDERS_DATA.length} Conditions` },
        { label: 'Classification', value: 'Dual DSM-5-TR & ICD-11 Framework' }
      ],
      editorialNote:
        'Each disorder dossier provides structured duration thresholds, medical/toxicological exclusions, differential diagnosis tables, and first-line evidence hierarchies.',
      tables: [
        {
          caption: `Psychiatric Disorder Categories Overview (${DISORDERS_DATA.length} Conditions)`,
          headers: ['Clinical Category', 'Count', 'Representative Disorders'],
          rows: Array.from(
            DISORDERS_DATA.reduce<Map<string, string[]>>((acc, d) => {
              const enCat = ENGLISH_DISORDER_NAMES[d.id]?.category || 'Psychiatric Disorders';
              const enName = ENGLISH_DISORDER_NAMES[d.id]?.name || d.name;
              const list = acc.get(enCat) || [];
              list.push(enName);
              acc.set(enCat, list);
              return acc;
            }, new Map())
          ).map(([cat, names]) => [cat, String(names.length), names.slice(0, 4).join(' · ')])
        }
      ]
    }
  },
  {
    routeBase: { portal: 'professional', section: 'treatments' },
    cluster: 'clinical_medications_hub',
    audience: 'clinician',
    intent: 'medication_information',
    priority: '0.95',
    changefreq: 'weekly',
    h1Tr: `Psikotrop İlaç Monografları ve Tedavi Algoritmaları (${MEDICATIONS_DATA.length} İlaç)`,
    h1En: `Psychotropic Medication Monographs & Treatment Algorithms (${MEDICATIONS_DATA.length} Agents)`,
    leadTr: `${MEDICATIONS_DATA.length} psikotrop ilaç için başlangıç ve hedef dozaj, reseptör farmakolojisi, yarı ömür, CYP450 etkileşimleri, gebelik/laktasyon ve laboratuvar izlem protokolleri.`,
    leadEn: `Comprehensive psychopharmacology monographs covering starting/target dosing, receptor binding, half-life, CYP450 interactions, perinatal safety, and monitoring across ${MEDICATIONS_DATA.length} agents.`,
    bulletsTr: ['SSRI, SNRI, Atipik Antidepresanlar, Duygudurum Dengeleyiciler, Antipsikotikler (oral & LAI), DEHB, Bağımlılık ve Demans ilaçları'],
    bulletsEn: ['SSRIs, SNRIs, Atypical Antidepressants, Mood Stabilizers, Oral & LAI Antipsychotics, ADHD, Addiction, and Dementia pharmacotherapy'],
    relatedTr: MEDICATIONS_DATA.map(m => ({ label: `${m.genericName} (${m.drugClass})`, href: `/klinik/tedaviler/${m.id}` })),
    relatedEn: MEDICATIONS_DATA.map(m => ({ label: `${ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName} (${ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass})`, href: `/en/clinical/medications/${m.id}` })),
    semanticTr: {
      summaryMeta: [
        { label: 'Toplam İlaç Monografı', value: `${MEDICATIONS_DATA.length} Psikiyatrik ve Nöropsikiyatrik Ajan` },
        { label: 'Kapsam', value: 'Dozaj · CYP450 · Reseptör · Gebelik/Emzirme · İzlem' }
      ],
      editorialNote:
        'Dozaj ve kontrendikasyon bilgileri Maudsley, Stahl, FDA, EMA ve TİTCK KÜB kaynaklarına dayanır; klinik reçeteleme öncesinde güncel yerel ruhsat metinleri doğrulanmalıdır.',
      tables: [
        {
          caption: `Psikofarmakoloji ve Nöropsikiyatrik İlaç Sınıfları Özeti (${MEDICATIONS_DATA.length} Monograf)`,
          headers: ['İlaç Sınıfı', 'Ajan Sayısı', 'Örnek İlaçlar'],
          rows: Array.from(
            MEDICATIONS_DATA.reduce<Map<string, string[]>>((acc, m) => {
              const list = acc.get(m.drugClass) || [];
              list.push(m.genericName);
              acc.set(m.drugClass, list);
              return acc;
            }, new Map())
          ).map(([cls, names]) => [cls, String(names.length), names.slice(0, 5).join(' · ')])
        }
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Medication Monographs', value: `${MEDICATIONS_DATA.length} Psychiatric & Neuropsychiatric Agents` },
        { label: 'Scope', value: 'Dosing · CYP450 · Receptors · Perinatal · Lab Monitoring' }
      ],
      editorialNote:
        'Prescribing ranges and safety profiles are synthesized from Maudsley, Stahl, FDA, EMA, and TITCK regulatory labeling; confirm local official SmPC/package inserts prior to prescribing.',
      tables: [
        {
          caption: `Psychotropic Drug Classes Overview (${MEDICATIONS_DATA.length} Monographs)`,
          headers: ['Pharmacologic Class', 'Agents', 'Representative Medications'],
          rows: Array.from(
            MEDICATIONS_DATA.reduce<Map<string, string[]>>((acc, m) => {
              const enCls = ENGLISH_DRUG_CLASS[m.drugClass] || 'Psychotropic Agent';
              const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
              const list = acc.get(enCls) || [];
              list.push(enName);
              acc.set(enCls, list);
              return acc;
            }, new Map())
          ).map(([cls, names]) => [cls, String(names.length), names.slice(0, 5).join(' · ')])
        }
      ]
    }
  },
  {
    routeBase: { portal: 'professional', section: 'emergency' },
    cluster: 'clinical_emergency_hub',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: 'Acil Psikiyatri Protokolleri ve Kriz Yönetimi',
    h1En: 'Emergency Psychiatry Protocols & Crisis Management',
    leadTr: 'Akut ajitasyon, malign katatoni, deliryum, intihar krizi, alkol/sedatif yoksunluğu, NMS ve serotonin sendromu için kanıta dayalı acil müdahale protokolleri.',
    leadEn: 'Evidence-based clinical protocols for acute agitation, catatonia, delirium, suicide crisis, withdrawal syndromes, NMS, and serotonin syndrome.',
    bulletsTr: EMERGENCY_TOPICS_DATA.map(e => e.title),
    bulletsEn: EMERGENCY_TOPICS_DATA.map(e => ENGLISH_EMERGENCY_META[e.id]?.title || e.title),
    relatedTr: EMERGENCY_TOPICS_DATA.map(e => ({ label: e.title, href: `/klinik/acil/${e.id}` })),
    relatedEn: EMERGENCY_TOPICS_DATA.map(e => ({ label: ENGLISH_EMERGENCY_META[e.id]?.title || e.title, href: `/en/clinical/emergency/${e.id}` }))
  },
  {
    routeBase: { portal: 'professional', section: 'special_areas' },
    cluster: 'clinical_special_areas_hub',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: 'Özel Klinik Alanlar ve Konsültasyon-Liyezon Psikiyatrisi (CLP)',
    h1En: 'Special Populations & Consultation-Liaison Psychiatry (CLP)',
    leadTr: 'Konsültasyon-liyezon, perinatal/gebelik, geriatri, çocuk-ergen, bağımlılık, uyku tıbbı, nöropsikiyatri ve adli psikiyatri rehberleri.',
    leadEn: 'Subspecialty guidance covering consultation-liaison, perinatal/lactation, geriatric, child-adolescent, addiction, sleep, neuropsychiatry, and forensic care.',
    bulletsTr: SPECIAL_AREAS_DATA.map(s => s.title),
    bulletsEn: SPECIAL_AREAS_DATA.map(s => ENGLISH_SPECIAL_AREA_META[s.id]?.title || s.title),
    relatedTr: SPECIAL_AREAS_DATA.map(s => ({ label: s.title, href: `/klinik/ozel-alanlar/${s.id}` })),
    relatedEn: SPECIAL_AREAS_DATA.map(s => ({ label: ENGLISH_SPECIAL_AREA_META[s.id]?.title || s.title, href: `/en/clinical/special-areas/${s.id}` }))
  },
  {
    routeBase: { portal: 'professional', section: 'references' },
    cluster: 'clinical_guidelines',
    audience: 'clinician',
    intent: 'academic_research',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: `Uluslararası Psikiyatri Kılavuzları ve Literatür Matrisi (${CLINICAL_GUIDELINES_DATA.length} Kılavuz)`,
    h1En: `International Psychiatry Guidelines & Evidence Matrix (${CLINICAL_GUIDELINES_DATA_EN.length} Guidelines)`,
    leadTr: 'CANMAT, APA, NICE, RANZCP, BAP, WHO, TPD ve Maudsley klinik uygulama kılavuzlarının karşılaştırmalı özet haritası.',
    leadEn: 'Comparative synthesis of CANMAT, APA, NICE, RANZCP, BAP, WHO, and Maudsley international psychiatric clinical practice guidelines.',
    bulletsTr: ['Depresyon, Bipolar, Şizofreni, Anksiyete, OKB, DEHB, TSSB ve Özel Popülasyon kılavuzları'],
    bulletsEn: ['Depression, Bipolar, Schizophrenia, Anxiety, OCD, ADHD, PTSD, and Special Populations guidelines'],
    relatedTr: [
      { label: 'Psikiyatrik Tanılar', href: '/klinik/tanilar' },
      { label: 'Psikotrop İlaçlar', href: '/klinik/tedaviler' },
      { label: 'Evidence Hub — Bilimsel Kanıt Merkezi', href: '/kanit-merkezi' },
      { label: 'Araştırmalar & Bilimsel Yenilikler', href: '/arastirmalar' },
      { label: 'Klinik Farmakoloji & Farmakovijilans', href: '/ilaclar' }
    ],
    relatedEn: [
      { label: 'Psychiatric Disorders', href: '/en/clinical/disorders' },
      { label: 'Psychotropic Medications', href: '/en/clinical/medications' },
      { label: 'Evidence Hub', href: '/en/evidence-hub' },
      { label: 'Research & Scientific Innovation Hub', href: '/en/research' },
      { label: 'Clinical Pharmacology & Pharmacovigilance', href: '/en/medications-hub' }
    ],
    semanticTr: {
      tables: [
        {
          caption: `Klinik Tedavi Kılavuzları & Algoritmalar (${CLINICAL_GUIDELINES_DATA.length})`,
          headers: ['Kılavuz', 'Kategori', 'Kaynak'],
          rows: CLINICAL_GUIDELINES_DATA.map((g) => [g.title, g.category, g.sourceReference])
        },
        {
          caption: `Resmi Kurumsal Kılavuz Dizini (${OFFICIAL_GUIDELINES_REGISTRY.length})`,
          headers: ['Kurum', 'Kılavuz Başlığı', 'Yıl'],
          rows: OFFICIAL_GUIDELINES_REGISTRY.map((o) => [o.organizationAcronym, o.guidelineName, String(o.year)])
        }
      ],
      citations: [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Türkiye Psikiyatri Derneği (TPD) Klinik Uygulama ve Tedavi Kılavuzları',
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
      ]
    },
    semanticEn: {
      tables: [
        {
          caption: `Clinical Treatment Guidelines & Algorithms (${CLINICAL_GUIDELINES_DATA_EN.length})`,
          headers: ['Guideline', 'Category', 'Source Reference'],
          rows: CLINICAL_GUIDELINES_DATA_EN.map((g) => [g.title, g.category, g.sourceReference])
        },
        {
          caption: `Official Institutional Guidelines Registry (${OFFICIAL_GUIDELINES_REGISTRY_EN.length})`,
          headers: ['Organization', 'Guideline Title', 'Year'],
          rows: OFFICIAL_GUIDELINES_REGISTRY_EN.map((o) => [o.organizationAcronym, o.guidelineName, String(o.year)])
        }
      ],
      citations: [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Psychiatric Association of Turkey (TPD) Treatment Guidelines',
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
      ]
    }
  },

  // 4. Psychodynamic Hub
  {
    routeBase: { portal: 'psychodynamic' },
    cluster: 'psychodynamic_hub',
    audience: 'both',
    intent: 'general_informational',
    priority: '0.85',
    changefreq: 'weekly',
    h1Tr: 'Psikodinamik İçgörüler, Savunma Mekanizmaları ve Klinik Psikoloji (20 Makale + 86 Kavram)',
    h1En: 'Psychodynamic Insights, Ego Defenses & Clinical Psychology (20 Readings + 86 Concepts)',
    leadTr: `Bilinçdışı süreçler, bağlanma örüntüleri, ${DEFENSE_MECHANISMS_DATA.length} ego savunma mekanizması, ${PSYCHODYNAMIC_SCHOOLS_DATA.length} psikodinamik kuram ve ${PSYCHOLOGY_EXPANDED_CONCEPTS.length} genişletilmiş klinik psikoloji kavramı.`,
    leadEn: `20 structured clinical readings plus ${DEFENSE_MECHANISMS_DATA.length} ego defense mechanisms, ${PSYCHODYNAMIC_SCHOOLS_DATA.length} psychodynamic schools, and ${PSYCHOLOGY_EXPANDED_CONCEPTS.length} clinical psychology & attachment concepts.`,
    bulletsTr: [
      `20 yapılandırılmış psikodinamik okuma · ${DEFENSE_MECHANISMS_DATA.length} ego savunma mekanizması`,
      `${PSYCHODYNAMIC_SCHOOLS_DATA.length} kuramsal okul ve ${PSYCHOLOGY_EXPANDED_CONCEPTS.length} klinik psikoloji kavramı`
    ],
    bulletsEn: [
      `20 structured psychodynamic essays · ${DEFENSE_MECHANISMS_DATA.length} ego defense mechanisms`,
      `${PSYCHODYNAMIC_SCHOOLS_DATA.length} theoretical schools and ${PSYCHOLOGY_EXPANDED_CONCEPTS.length} clinical psychology concepts`
    ],
    relatedTr: PSYCHODYNAMIC_INSIGHTS_TR.map(t => ({ label: `#${t.id} ${t.title}`, href: `/psikodinamik/makale/${t.id}` })),
    relatedEn: PSYCHODYNAMIC_INSIGHTS_TR.map(t => ({ label: `#${t.id} ${ENGLISH_PSYCHODYNAMIC_ARTICLES[t.id].title}`, href: `/en/psychodynamic/article/${t.id}` })),
    semanticTr: {
      tables: [
        {
          caption: `Ego Savunma Mekanizmaları Atlası (${DEFENSE_MECHANISMS_DATA.length})`,
          headers: ['Savunma Mekanizması', 'Düzey', 'Klinik Tanım'],
          rows: DEFENSE_MECHANISMS_DATA.map((d) => [`${d.turkishName} (${d.name})`, d.level, d.definition])
        },
        {
          caption: `Psikodinamik Kuramlar ve Okullar (${PSYCHODYNAMIC_SCHOOLS_DATA.length})`,
          headers: ['Okul / Model', 'Kuramcılar', 'Klinik Önem'],
          rows: PSYCHODYNAMIC_SCHOOLS_DATA.map((s) => [s.title, s.theorists, s.clinicalRelevanceInPsychiatry])
        },
        {
          caption: `Psikoloji, Bağlanma ve Duygu Düzenleme Kavramları (${PSYCHOLOGY_EXPANDED_CONCEPTS.length})`,
          headers: ['Kavram', 'Çerçeve', 'Klinik Özet'],
          rows: PSYCHOLOGY_EXPANDED_CONCEPTS.map((c) => [c.titleTr, c.frameworkLabelTr, c.summaryTr])
        }
      ]
    },
    semanticEn: {
      tables: [
        {
          caption: `Ego Defense Mechanisms Atlas (${DEFENSE_MECHANISMS_DATA.length})`,
          headers: ['Defense Mechanism', 'Clinical Concept', 'Psychodynamic Context'],
          rows: DEFENSE_MECHANISMS_DATA.map((d) => [d.name, d.turkishName, d.level])
        },
        {
          caption: `Psychodynamic Schools & Formulations (${PSYCHODYNAMIC_SCHOOLS_DATA.length})`,
          headers: ['School / Framework', 'Key Theorists', 'Core Concepts'],
          rows: PSYCHODYNAMIC_SCHOOLS_DATA.map((s) => [
            s.theorists,
            s.title,
            s.coreConcepts.map((c) => c.term).join(' · ')
          ])
        },
        {
          caption: `Clinical Psychology, CBT & Attachment Concepts (${PSYCHOLOGY_EXPANDED_CONCEPTS.length})`,
          headers: ['Concept', 'Framework', 'Summary'],
          rows: PSYCHOLOGY_EXPANDED_CONCEPTS.map((c) => [c.titleEn, c.frameworkLabelEn, c.summaryEn])
        }
      ]
    }
  },

  // 5. Experimental 3D Lab Hub
  {
    routeBase: { portal: 'experimental' },
    cluster: 'experimental_3d_hub',
    audience: 'both',
    intent: 'medical_student_education',
    priority: '0.85',
    changefreq: 'weekly',
    h1Tr: 'Deneysel 3D Psikiyatri ve Nörobiyoloji Laboratuvarı (10 İnteraktif Simülasyon)',
    h1En: 'Experimental 3D Psychiatry & Neurobiology Laboratory (10 Interactive Simulations)',
    leadTr: '3D ilaç etkileşim ağı, sinaptik reseptör farmakolojisi, farmakokinetik, beyin devreleri, uyku mimarisi, HPA stres ekseni, vagal regülasyon ve rTMS/EKT simülasyonları.',
    leadEn: '10 interactive 3D visualizations covering psychotropic drug interactions, synaptic receptors, pharmacokinetics, brain circuits, sleep architecture, HPA stress axis, autonomic/vagus, and neuromodulation.',
    bulletsTr: ['Tıp öğrencileri, asistan hekimler ve görsel psikoeğitim için 10 interaktif 3D model'],
    bulletsEn: ['10 interactive WebGL 3D models built for medical education and visual psychoeducation'],
    relatedTr: ENGLISH_EXPERIMENTAL_META.map(e => ({ label: e.label, href: `/deneysel/${e.trSlug}` })),
    relatedEn: ENGLISH_EXPERIMENTAL_META.map(e => ({ label: e.label, href: `/en/experimental/${e.enSlug}` })),
    semanticTr: {
      summaryMeta: [
        { label: 'Modül Sayısı', value: `${ENGLISH_EXPERIMENTAL_META.length} İnteraktif 3D Simülasyon` },
        { label: 'Kapsam', value: 'Nörobiyoloji · Psikofarmakoloji · Otonom & Psikodinamik Modeller' }
      ],
      editorialNote:
        'Deneysel 3D Laboratuvar tıp eğitimi ve görsel psikoeğitim için tasarlanmış kavramsal modeller içerir; bireysel doz veya tedavi kararı amacıyla kullanılmaz.',
      tables: [
        {
          caption: `TRPsych Labs — ${ENGLISH_EXPERIMENTAL_META.length} İnteraktif 3D Model`,
          headers: ['Model', 'Odak Parametreleri', 'Klinik & Eğitsel Amaç'],
          rows: ENGLISH_EXPERIMENTAL_META.map((e) => [e.label, e.badge, e.seoDesc])
        }
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Lab Modules', value: `${ENGLISH_EXPERIMENTAL_META.length} Interactive 3D Simulations` },
        { label: 'Coverage', value: 'Neurobiology · Psychopharmacology · Autonomic & Neuromodulation' }
      ],
      editorialNote:
        'Interactive 3D simulations are conceptual educational tools for students, residents, and visual psychoeducation; they do not replace individualized prescribing.',
      tables: [
        {
          caption: `TRPsych Labs — ${ENGLISH_EXPERIMENTAL_META.length} Interactive 3D Simulations`,
          headers: ['Module', 'Key Parameters', 'Educational Objective'],
          rows: ENGLISH_EXPERIMENTAL_META.map((e) => [e.label, e.badge, e.caption])
        }
      ]
    }
  }
];

const buildScaleSemanticPayload = (
  s: (typeof SCALES_DATA)[number],
  lang: 'tr' | 'en'
): SemanticRoutePayload => {
  const loc = getLocalizedScale(s, lang);
  const isDisabled = s.scoringEnabled === false;
  const citationList = Array.from(
    new Set([s.reference, ...(s.references || []), s.turkishValidationRef].filter((x): x is string => Boolean(x && x.trim())))
  );

  if (lang === 'en') {
    const enCode = ENGLISH_SCALE_CODES[s.id] || s.code;
    return {
      summaryMeta: [
        { label: 'Instrument Code', value: enCode },
        { label: 'Category', value: loc.category },
        { label: 'Administration', value: loc.administrationType },
        { label: 'Target Population', value: loc.targetPopulation },
        { label: 'Interactive Scoring', value: isDisabled ? 'Reference-Only (Copyright / Manual Required)' : 'Active Validated Scoring' }
      ],
      editorialNote: isDisabled
        ? loc.disabledReason ||
          'Clinical metadata and cutoff interpretation reference only; proprietary item wording is omitted to respect copyright and psychometric validity.'
        : 'Validated psychiatric assessment reference. Scores support clinical decision-making and never replace a diagnostic interview.',
      warnings: loc.safetyAlertMessage
        ? [{ title: 'Clinical Safety Warning', items: [loc.safetyAlertMessage] }]
        : undefined,
      sections: [
        {
          heading: 'Clinical Purpose & Scope',
          paragraphs: [loc.description, `Assessment Timeframe: ${loc.timeframe}. Official Version: ${loc.officialVersion} (${s.officialItemCount} items).`]
        },
        ...(loc.interpretation?.length
          ? [
              {
                heading: 'Cutoff & Interpretation Framework',
                definitionList: loc.interpretation.map((band) => ({
                  term: `${band.minScore}–${band.maxScore}: ${band.severity}`,
                  description: band.actionAdvice
                }))
              }
            ]
          : []),
        {
          heading: 'Methodological Limitations & Licensing',
          listType: 'ul' as const,
          items: [
            ...(loc.limitations || []),
            loc.missingItemRule,
            loc.licenseNote
          ].filter(Boolean)
        }
      ],
      citations: citationList
    };
  }

  return {
    summaryMeta: [
      { label: 'Ölçek Kodu', value: s.code },
      { label: 'Kategori', value: s.category },
      { label: 'Uygulama Biçimi', value: s.administrationType },
      { label: 'Hedef Popülasyon', value: s.targetPopulation },
      { label: 'Etkileşimli Puanlama', value: isDisabled ? 'Yalnızca Klinik Referans (Telif / Tam Form Kısıtı)' : 'Aktif Valide Puanlama' }
    ],
    editorialNote: isDisabled
      ? s.disabledReason ||
        'Bu sayfada yalnızca klinik kapsam, kesme değerleri ve psikometrik referans özeti yer alır; telifli veya tam geçerleme gerektiren ölçek maddeleri korunmuştur.'
      : 'Valide edilmiş klinik değerlendirme aracıdır; elde edilen puan klinik görüşmenin yerini almaz.',
    warnings: s.safetyAlertMessage
      ? [{ title: 'Klinik Güvenlik Uyarısı', items: [s.safetyAlertMessage] }]
      : undefined,
    sections: [
      {
        heading: 'Klinik Kapsam & Kullanım Amacı',
        paragraphs: [s.description, `Değerlendirme Zaman Dilimi: ${s.timeframe}. Resmî Sürüm: ${s.officialVersion} (${s.officialItemCount} madde).`]
      },
      ...(s.interpretation?.length
        ? [
            {
              heading: 'Kesme Değerleri ve Yorumlama Çerçevesi',
              definitionList: s.interpretation.map((band) => ({
                term: `${band.minScore}–${band.maxScore} Puan: ${band.severity}`,
                description: band.actionAdvice
              }))
            }
          ]
        : []),
      {
        heading: 'Psikometrik Sınırlılıklar, Türkçe Geçerlik ve Telif Notu',
        listType: 'ul' as const,
        items: [
          ...(s.limitations || []),
          `Eksik Madde Kuralı: ${s.missingItemRule}`,
          `Türkçe Form Durumu: ${s.turkishFormStatus}`,
          `Telif / Lisans Notu: ${s.licenseNote}`
        ].filter(Boolean)
      }
    ],
    citations: citationList
  };
};

const buildPatientGuideSemanticPayload = (
  guideKey: string,
  lang: 'tr' | 'en',
  fallbackDesc = '',
  fallbackKeywords: string[] = []
): SemanticRoutePayload => {
  if (lang === 'en') {
    const enGuide = ENGLISH_DISORDER_GUIDES[guideKey as keyof typeof ENGLISH_DISORDER_GUIDES];
    const trSource = DISORDERS_PATIENT_DATA[guideKey as DisorderKey];
    if (!enGuide) {
      return {
        summaryMeta: [{ label: 'Editorial Status', value: 'Educational Reference' }],
        sections: fallbackDesc ? [{ heading: 'Overview', paragraphs: [fallbackDesc] }] : undefined
      };
    }
    const regGuide = PATIENT_GUIDE_REGISTRY.find((g) => g.enGuideKey === guideKey || g.key === guideKey);
    const hasFormalSignoff = Boolean(regGuide?.clinicalReviewedAt && regGuide?.reviewerIdOrRole && trSource?.clinicalReviewStatus === 'reviewed');
    return {
      summaryMeta: [
        { label: 'Audience', value: 'Patients, Families & Caregivers' },
        {
          label: 'Editorial Status',
          value: hasFormalSignoff
            ? 'Physician-Reviewed Educational Guide'
            : trSource?.clinicalReviewStatus === 'reviewed'
              ? 'Published Educational Guide (Formal Sign-Off Pending)'
              : 'Educational Reference (In Clinical Review Queue)'
        },
        { label: 'Clinical Basis', value: 'DSM-5-TR / ICD-11 / NICE / NHS Consensus' }
      ],
      editorialNote:
        'Evidence-based mental health information for public education. It does not establish a medical diagnosis or replace physician consultation.',
      warnings: [
        ...(enGuide.whenToDoctor ? [{ title: 'When to Seek Medical Care', items: [enGuide.whenToDoctor] }] : []),
        ...(enGuide.suicideRiskNotice ? [{ title: 'Urgent Safety Warning', items: [enGuide.suicideRiskNotice] }] : [])
      ],
      sections: [
        { heading: 'What Is It & What Is It Not?', paragraphs: [enGuide.whatIs, enGuide.whatIsNot].filter(Boolean) },
        ...(enGuide.symptomsEmotions?.length
          ? [{ heading: 'Emotional & Mood Symptoms', listType: 'ul' as const, items: enGuide.symptomsEmotions }]
          : []),
        ...(enGuide.symptomsBody?.length
          ? [{ heading: 'Physical & Somatic Symptoms', listType: 'ul' as const, items: enGuide.symptomsBody }]
          : []),
        ...(enGuide.symptomsMind?.length
          ? [{ heading: 'Cognitive & Behavioural Signs', listType: 'ul' as const, items: enGuide.symptomsMind }]
          : []),
        ...(enGuide.causes?.length
          ? [{ heading: 'Biological & Psychosocial Factors', listType: 'ul' as const, items: enGuide.causes }]
          : []),
        {
          heading: 'Evidence-Based Treatment Approaches',
          definitionList: [
            { term: 'Psychotherapy', description: enGuide.treatments.therapy },
            { term: 'Pharmacotherapy', description: enGuide.treatments.meds },
            { term: 'Lifestyle & Daily Support', description: enGuide.treatments.lifestyle }
          ]
        },
        ...(enGuide.differentialDiagnosis
          ? [{ heading: 'Differential Considerations', paragraphs: [enGuide.differentialDiagnosis] }]
          : []),
        {
          heading: 'Support Guide for Family & Loved Ones',
          listType: 'ul' as const,
          items: [
            ...enGuide.familyGuide.whatToSay.map((s) => `Helpful approach: ${s}`),
            ...enGuide.familyGuide.whatNotToSay.map((s) => `Avoid saying: ${s}`)
          ]
        },
        ...(enGuide.faqs?.length
          ? [
              {
                heading: 'Frequently Asked Questions',
                definitionList: enGuide.faqs.map((f) => ({ term: f.q, description: f.a }))
              }
            ]
          : [])
      ],
      citations: trSource?.sources
    };
  }

  const trGuide = DISORDERS_PATIENT_DATA[guideKey as DisorderKey];
  if (!trGuide) {
    return {
      summaryMeta: [{ label: 'Editöryal Durum', value: 'Eğitsel Referans' }],
      sections: [
        ...(fallbackDesc ? [{ heading: 'Genel Çerçeve', paragraphs: [fallbackDesc] }] : []),
        ...(fallbackKeywords.length ? [{ heading: 'Klinik Kapsam', listType: 'ul' as const, items: fallbackKeywords }] : [])
      ]
    };
  }

  const regGuide = PATIENT_GUIDE_REGISTRY.find((g) => g.enGuideKey === guideKey || g.key === guideKey);
  const hasFormalSignoff = Boolean(regGuide?.clinicalReviewedAt && regGuide?.reviewerIdOrRole && trGuide.clinicalReviewStatus === 'reviewed');
  return {
    summaryMeta: [
      { label: 'Hedef Kitle', value: 'Hasta, Aile ve Yakınlar İçin Rehber' },
      {
        label: 'Editöryal Durum',
        value: hasFormalSignoff
          ? 'Hekim İncelemesinden Geçmiş Bilimsel Rehber'
          : trGuide.clinicalReviewStatus === 'reviewed'
            ? 'Yayınlanmış Eğitsel Rehber (İmza Kaydı Bekliyor)'
            : 'Eğitsel Referans (Klinik İnceleme Sürecinde)'
      },
      { label: 'Bilimsel Dayanak', value: 'DSM-5-TR / ICD-11 / NICE / NHS İlkeleri' }
    ],
    editorialNote:
      'Bu rehber hasta ve aileler için bilimsel bilgilendirme amacıyla hazırlanmıştır; bireysel tanı koymaz ve hekim muayenesinin yerine geçmez.',
    warnings: [
      ...(trGuide.whenToDoctor ? [{ title: 'Ne Zaman Hekime Başvurulmalı?', items: [trGuide.whenToDoctor] }] : []),
      ...(trGuide.suicideRiskNotice ? [{ title: 'Acil Güvenlik Uyarısı (112)', items: [trGuide.suicideRiskNotice] }] : [])
    ],
    sections: [
      { heading: 'Nedir ve Ne Değildir?', paragraphs: [trGuide.whatIs, trGuide.whatIsNot].filter(Boolean) },
      ...(trGuide.symptomsEmotions?.length
        ? [{ heading: 'Duygusal Belirtiler', listType: 'ul' as const, items: trGuide.symptomsEmotions }]
        : []),
      ...(trGuide.symptomsBody?.length
        ? [{ heading: 'Bedensel (Fiziksel) Belirtiler', listType: 'ul' as const, items: trGuide.symptomsBody }]
        : []),
      ...(trGuide.symptomsMind?.length
        ? [{ heading: 'Zihinsel ve Davranışsal Belirtiler', listType: 'ul' as const, items: trGuide.symptomsMind }]
        : []),
      ...(trGuide.causes?.length
        ? [{ heading: 'Olası Nedenler ve Risk Etkenleri', listType: 'ul' as const, items: trGuide.causes }]
        : []),
      {
        heading: 'Kanıta Dayalı Tedavi Yaklaşımları',
        definitionList: [
          { term: 'Psikoterapi', description: trGuide.treatments.therapy },
          { term: 'İlaç Tedavisi', description: trGuide.treatments.meds },
          { term: 'Günlük Yaşam & Özbakım', description: trGuide.treatments.lifestyle }
        ]
      },
      ...(trGuide.differentialDiagnosis
        ? [{ heading: 'Ayırıcı Tanı ve Tıbbi Değerlendirme', paragraphs: [trGuide.differentialDiagnosis] }]
        : []),
      {
        heading: 'Aile ve Yakınlar İçin İletişim Rehberi',
        listType: 'ul' as const,
        items: [
          ...trGuide.familyGuide.whatToSay.map((s) => `Destekleyici yaklaşım: ${s}`),
          ...trGuide.familyGuide.whatNotToSay.map((s) => `Kaçınılması gereken tutum: ${s}`)
        ]
      },
      ...(trGuide.faqs?.length
        ? [
            {
              heading: 'Sıkça Sorulan Sorular',
              definitionList: trGuide.faqs.map((f) => ({ term: f.q, description: f.a }))
            }
          ]
        : [])
    ],
    citations: trGuide.sources
  };
};

// 6. Active Patient Guide Conditions (15 complete TR <-> EN pairs)
for (const pair of ACTIVE_PATIENT_CONDITION_PAIRS) {
  const enGuide = ENGLISH_DISORDER_GUIDES[pair.guideKey];
  const regGuide = PATIENT_GUIDE_REGISTRY.find((g) => g.trSlug === pair.tr);
  const trGuide = DISORDERS_PATIENT_DATA[pair.guideKey as DisorderKey];
  routeSpecs.push({
    routeBase: { portal: 'patient', targetId: pair.tr },
    cluster: 'patient_condition',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.9',
    changefreq: 'monthly',
    h1Tr: `${regGuide?.trName || enGuide.name} — Hasta ve Aile Rehberi`,
    h1En: enGuide.seoHeading,
    leadTr: trGuide?.warmIntro || regGuide?.trSeoDesc || `${pair.tr} belirtileri, tıbbi ayırıcı tanısı, psikoterapi ve ilaç tedavisi seçenekleri ile aileler için pratik yaklaşım rehberi.`,
    leadEn: enGuide.warmIntro,
    bulletsTr: trGuide?.symptomsEmotions?.slice(0, 3) || ['Duygusal, bedensel ve zihinsel belirtiler', 'Kanıta dayalı terapi ve tıbbi tedavi seçenekleri', 'Aileler için iletişim rehberi ve hekime başvuru zamanı'],
    bulletsEn: enGuide.symptomsEmotions.slice(0, 3),
    semanticTr: buildPatientGuideSemanticPayload(pair.guideKey, 'tr', regGuide?.trSeoDesc, regGuide?.trKeywords),
    semanticEn: buildPatientGuideSemanticPayload(pair.guideKey, 'en'),
    relatedTr: buildPatientConditionRelatedLinks(pair.guideKey, 'tr', [
      { label: 'Tüm Ruh Sağlığı Durumları', href: '/bireysel/hastaliklar' },
      { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' },
      { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' }
    ]),
    relatedEn: buildPatientConditionRelatedLinks(pair.guideKey, 'en', [
      { label: 'All Mental Health Conditions', href: '/en/everyone/conditions' },
      { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' },
      { label: 'Medications FAQ', href: '/en/everyone/medications-faq' }
    ])
  });
}

// 7. All 176 Psychiatry A–Z Entries (including the 4 new pillar pages!)
for (const sym of COMMON_SYMPTOMS_DATA) {
  const localizedEn = getLocalizedSymptom(sym, 'en');
  const isPillar = [
    'psikiyatri-nedir',
    'psikiyatrist-nedir',
    'psikiyatrist-psikolog-farki',
    'psikiyatri-neye-bakar'
  ].includes(sym.slug);

  const relTr: PrerenderLink[] = dedupeLinks([
    ...getContextualRelatedLinksForSymptom(sym.slug, 'tr'),
    ...(sym.relatedSlugs || [])
      .map(slug => COMMON_SYMPTOMS_DATA.find(s => s.slug === slug))
      .filter((s): s is typeof sym => Boolean(s))
      .slice(0, 4)
      .map(s => ({ label: s.label, href: `/bireysel/belirtiler/${s.slug}` })),
    { label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' }
  ]).slice(0, 6);

  const relEn: PrerenderLink[] = dedupeLinks([
    ...getContextualRelatedLinksForSymptom(sym.slug, 'en'),
    ...(sym.relatedSlugs || [])
      .map(slug => COMMON_SYMPTOMS_DATA.find(s => s.slug === slug))
      .filter((s): s is typeof sym => Boolean(s))
      .slice(0, 4)
      .map(s => ({ label: getLocalizedSymptom(s, 'en').label, href: `/en/everyone/symptoms/${getSymptomEnSlug(s)}` })),
    { label: 'Symptoms & Psychiatry A–Z', href: '/en/everyone/symptoms' }
  ]).slice(0, 6);

  const semanticTr: SemanticRoutePayload = {
    summaryMeta: [
      { label: 'Kategori', value: sym.category },
      { label: 'Kayıt Türü', value: sym.entryType },
      { label: 'Tıbbi / İngilizce Terim', value: `${sym.medicalTerm} · ${sym.englishTerm}` }
    ],
    warnings:
      sym.emergencySigns && sym.emergencySigns.length > 0
        ? [{ title: 'Acil Uyarı İşaretleri', items: sym.emergencySigns }]
        : undefined,
    sections: [
      { heading: 'Kısa Klinik Tanım', paragraphs: [sym.shortAnswer] },
      ...(sym.keySigns?.length
        ? [{ heading: 'Temel Belirtiler ve Göstergeler', listType: 'ul' as const, items: sym.keySigns }]
        : []),
      ...(sym.dailyLifeExamples?.length
        ? [{ heading: 'Günlük Yaşamdan Örnekler', listType: 'ul' as const, items: sym.dailyLifeExamples }]
        : []),
      ...(sym.clinicalFeatures?.length
        ? [{ heading: 'Klinik Özellikler', listType: 'ul' as const, items: sym.clinicalFeatures }]
        : []),
      ...(sym.comparisonWithSimilar
        ? [{ heading: 'Benzer Kavramlarla Ayrımı', paragraphs: [sym.comparisonWithSimilar] }]
        : []),
      ...(sym.evaluationProcess
        ? [{ heading: 'Klinik Değerlendirme Süreci', paragraphs: [sym.evaluationProcess] }]
        : []),
      ...(sym.whenToSeekHelp
        ? [{ heading: 'Ne Zaman Uzman Desteği Alınmalı?', paragraphs: [sym.whenToSeekHelp] }]
        : []),
      ...(sym.faqs?.length
        ? [
            {
              heading: 'Sıkça Sorulan Sorular',
              definitionList: sym.faqs.map((f) => ({ term: f.q, description: f.a }))
            }
          ]
        : [])
    ],
    tables: sym.associatedConditions
      ? [
          {
            caption: 'İlişkili Durumlar ve Ayırıcı Nedenler',
            headers: ['Klinik Kategori', 'İlişkili Durumlar / Etkenler'],
            rows: [
              ...(sym.associatedConditions.psychiatric?.length
                ? [['Psikiyatrik Durumlar', sym.associatedConditions.psychiatric.join(' · ')]]
                : []),
              ...(sym.associatedConditions.medicalNeuroDrug?.length
                ? [['Tıbbi, Nörolojik & İlaca Bağlı Nedenler', sym.associatedConditions.medicalNeuroDrug.join(' · ')]]
                : []),
              ...(sym.associatedConditions.nonPathological?.length
                ? [['Patolojik Olmayan / Gündelik Varyasyonlar', sym.associatedConditions.nonPathological.join(' · ')]]
                : [])
            ]
          }
        ]
      : undefined,
    citations: sym.references
  };

  const semanticEn: SemanticRoutePayload = {
    summaryMeta: [
      { label: 'Category', value: ENGLISH_AZ_CATEGORIES[sym.category] || sym.category },
      { label: 'Entry Type', value: ENGLISH_ENTRY_TYPE_LABELS[sym.entryType] || sym.entryType },
      { label: 'Clinical / Medical Term', value: `${sym.englishTerm} (${sym.medicalTerm})` }
    ],
    warnings:
      localizedEn.emergencySigns && localizedEn.emergencySigns.length > 0
        ? [{ title: 'Emergency Warning Signs', items: localizedEn.emergencySigns }]
        : undefined,
    sections: [
      { heading: 'Concise Clinical Definition', paragraphs: [localizedEn.shortAnswer] },
      ...(localizedEn.keySigns?.length
        ? [{ heading: 'Key Signs & Features', listType: 'ul' as const, items: localizedEn.keySigns }]
        : []),
      ...(localizedEn.dailyLifeExamples?.length
        ? [{ heading: 'Everyday Clinical Examples', listType: 'ul' as const, items: localizedEn.dailyLifeExamples }]
        : []),
      ...(localizedEn.clinicalFeatures?.length
        ? [{ heading: 'Clinical Characteristics', listType: 'ul' as const, items: localizedEn.clinicalFeatures }]
        : []),
      ...(localizedEn.comparisonWithSimilar
        ? [{ heading: 'Distinction From Related Concepts', paragraphs: [localizedEn.comparisonWithSimilar] }]
        : []),
      ...(localizedEn.evaluationProcess
        ? [{ heading: 'Clinical Assessment Process', paragraphs: [localizedEn.evaluationProcess] }]
        : []),
      ...(localizedEn.whenToSeekHelp
        ? [{ heading: 'When to Seek Clinical Evaluation', paragraphs: [localizedEn.whenToSeekHelp] }]
        : []),
      ...(localizedEn.faqs?.length
        ? [
            {
              heading: 'Frequently Asked Questions',
              definitionList: localizedEn.faqs.map((f) => ({ term: f.q, description: f.a }))
            }
          ]
        : [])
    ],
    tables: localizedEn.associatedConditions
      ? [
          {
            caption: 'Associated Conditions & Differential Considerations',
            headers: ['Clinical Domain', 'Associated Conditions / Triggers'],
            rows: [
              ...(localizedEn.associatedConditions.psychiatric?.length
                ? [['Psychiatric Conditions', localizedEn.associatedConditions.psychiatric.join(' · ')]]
                : []),
              ...(localizedEn.associatedConditions.medicalNeuroDrug?.length
                ? [['Medical, Neurological & Medication Causes', localizedEn.associatedConditions.medicalNeuroDrug.join(' · ')]]
                : []),
              ...(localizedEn.associatedConditions.nonPathological?.length
                ? [['Non-Pathological / Everyday Variation', localizedEn.associatedConditions.nonPathological.join(' · ')]]
                : [])
            ]
          }
        ]
      : undefined,
    citations: localizedEn.references
  };

  routeSpecs.push({
    routeBase: { portal: 'patient', targetId: `belirtiler/${sym.slug}` },
    cluster: isPillar ? 'pillar_psychiatry' : 'psychiatry_az',
    audience: 'both',
    intent: isPillar ? 'general_informational' : 'patient_education',
    priority: isPillar ? '0.95' : '0.8',
    changefreq: 'monthly',
    h1Tr: formatAZHeading(sym.label, sym.medicalTerm, true),
    h1En: formatAZHeading(localizedEn.label, sym.englishTerm, false),
    leadTr: sym.shortAnswer,
    leadEn: localizedEn.shortAnswer,
    bulletsTr: (sym.keySigns || []).slice(0, 4),
    bulletsEn: (localizedEn.keySigns || []).slice(0, 4),
    relatedTr: relTr,
    relatedEn: relEn,
    semanticTr,
    semanticEn
  });
}

// 7B. All Expanded Psychiatry A–Z Entries (Part 1–10 + Part 4B = 282 entries)
// Standalone localized routes emitted for every valid unique entry; clinical signoff is tracked separately via editorialReviewStatus and never inferred from indexability.
const EXPANDED_AZ_LAB_LINK_MAP: Record<string, { tr: PrerenderLink; en: PrerenderLink }> = {
  circadian: {
    tr: { label: '3D Uyku Mimarisi & Sirkadiyen Laboratuvarı', href: '/deneysel/uyku-mimarisi' },
    en: { label: '3D Sleep Architecture & Circadian Lab', href: '/en/experimental/sleep-architecture' }
  },
  synapse: {
    tr: { label: '3D Sinaptik Reseptör Laboratuvarı', href: '/deneysel/sinaps' },
    en: { label: '3D Synaptic Receptor Lab', href: '/en/experimental/synapse' }
  },
  dopamine: {
    tr: { label: '3D Beyin Devreleri & Limbik Atlas', href: '/deneysel/beyin-devreleri' },
    en: { label: '3D Brain Circuits & Limbic Atlas', href: '/en/experimental/brain-circuits' }
  },
  plasticity: {
    tr: { label: '3D Nöromodülasyon (rTMS/EKT) Lab', href: '/deneysel/noromodulasyon' },
    en: { label: '3D Neuromodulation (rTMS/ECT) Lab', href: '/en/experimental/neuromodulation' }
  },
  fear: {
    tr: { label: '3D HPA Ekseni & Stres Döngüsü', href: '/deneysel/hpa-stres' },
    en: { label: '3D HPA Axis & Stress Lab', href: '/en/experimental/hpa-stress' }
  }
};

for (const exp of EXPANDED_AZ_ENTRIES) {
  const isReviewed = exp.editorialReviewStatus === 'physician_reviewed';
  const targetGuide = exp.targetDisorderKey
    ? PATIENT_GUIDE_REGISTRY.find((g) => g.enGuideKey === exp.targetDisorderKey)
    : undefined;
  const targetGuideTr: PrerenderLink | null =
    exp.targetDisorderKey === 'acil-durumlar'
      ? { label: 'Acil Psikiyatrik Destek ve Başvuru', href: '/bireysel/acil-durumlar' }
      : targetGuide
        ? { label: exp.targetLabelTr || `${targetGuide.trName} Rehberi`, href: `/bireysel/hastalik/${targetGuide.trSlug}` }
        : null;
  const targetGuideEn: PrerenderLink | null =
    exp.targetDisorderKey === 'acil-durumlar'
      ? { label: 'Crisis & Emergency Support Guide', href: '/en/everyone/emergency' }
      : targetGuide
        ? {
            label:
              exp.targetLabelEn ||
              `${targetGuide.enGuideKey.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} Guide`,
            href: `/en/everyone/condition/${targetGuide.enSlug}`
          }
        : null;
  const labLink = exp.relatedLabModule ? EXPANDED_AZ_LAB_LINK_MAP[exp.relatedLabModule] : undefined;

  const relTr: PrerenderLink[] = dedupeLinks([
    ...getContextualRelatedLinksForSymptom(exp.slug, 'tr'),
    ...(exp.relatedSlugs || [])
      .map((slug) => findAnyAZEntryBySlug(slug))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .slice(0, 4)
      .map((m) =>
        m.kind === 'canonical'
          ? { label: m.term.label, href: `/bireysel/belirtiler/${m.term.slug}` }
          : { label: m.meta.labelTr, href: `/bireysel/belirtiler/${m.meta.slug}` }
      ),
    ...(targetGuideTr ? [targetGuideTr] : []),
    ...(labLink ? [labLink.tr] : []),
    { label: `Belirtiler & Psikiyatri A–Z (${TOTAL_ENCYCLOPEDIA_COUNT} Kavram)`, href: '/bireysel/belirtiler' },
    { label: 'Ruh Sağlığı Durumları Rehberi', href: '/bireysel/hastaliklar' },
    { label: 'DSM-5-TR / ICD-11 Klinik Tanılar', href: '/klinik/tanilar' }
  ]).slice(0, 6);

  const relEn: PrerenderLink[] = dedupeLinks([
    ...getContextualRelatedLinksForSymptom(exp.slug, 'en'),
    ...(exp.relatedSlugs || [])
      .map((slug) => findAnyAZEntryBySlug(slug))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .slice(0, 4)
      .map((m) =>
        m.kind === 'canonical'
          ? { label: getLocalizedSymptom(m.term, 'en').label, href: `/en/everyone/symptoms/${getSymptomEnSlug(m.term)}` }
          : { label: m.meta.labelEn, href: `/en/everyone/symptoms/${m.meta.enSlug}` }
      ),
    ...(targetGuideEn ? [targetGuideEn] : []),
    ...(labLink ? [labLink.en] : []),
    { label: `Symptoms & Psychiatry A–Z (${TOTAL_ENCYCLOPEDIA_COUNT} Concepts)`, href: '/en/everyone/symptoms' },
    { label: 'Mental Health Condition Guides', href: '/en/everyone/conditions' },
    { label: 'DSM-5-TR / ICD-11 Clinical Disorders', href: '/en/clinical/disorders' }
  ]).slice(0, 6);

  const semanticTr: SemanticRoutePayload = {
    summaryMeta: [
      { label: 'Kategori', value: exp.category },
      { label: 'Klinik Statü', value: exp.clinicalStatus },
      { label: 'Editöryal İnceleme Durumu', value: isReviewed ? 'Hekim Gözden Geçirilmiş' : 'Editöryal Referans (Klinik İnceleme Sürecinde)' },
      { label: 'Tıbbi / İngilizce Terim', value: `${exp.medicalTermTr} · ${exp.englishTerm}` }
    ],
    editorialNote: isReviewed
      ? 'Hekim tarafından gözden geçirilmiş bilimsel Psikiyatri A–Z başvurusu. Listelenen kaynakça konu düzeyinde genel referans niteliğindedir; tanı ve tedavi hekim değerlendirmesi gerektirir.'
      : 'Bilimsel Psikiyatri A–Z referans girişi. Listelenen kaynakça konu düzeyinde genel bibliyografya olup bireysel iddia bazlı doğrulama yerine geçmez; tanı ve tedavi için hekim değerlendirmesi gereklidir.',
    warnings:
      exp.emergencySignsTr && exp.emergencySignsTr.length > 0
        ? [{ title: 'Acil Uyarı İşaretleri', items: exp.emergencySignsTr }]
        : undefined,
    sections: [
      { heading: 'Kısa Klinik Tanım', paragraphs: [exp.shortAnswerTr] },
      ...(exp.professionalExplanationTr
        ? [{ heading: 'Klinik Çerçeve ve Psikopatoloji', paragraphs: [exp.professionalExplanationTr] }]
        : []),
      ...(exp.mechanismsAndModelsTr
        ? [{ heading: 'Olası Mekanizmalar ve Modeller', paragraphs: [exp.mechanismsAndModelsTr] }]
        : []),
      ...(exp.keySignsTr?.length
        ? [{ heading: 'Temel Belirtiler ve Göstergeler', listType: 'ul' as const, items: exp.keySignsTr }]
        : []),
      ...(exp.dailyLifeExamplesTr?.length
        ? [{ heading: 'Günlük Yaşamdan Örnekler', listType: 'ul' as const, items: exp.dailyLifeExamplesTr }]
        : []),
      ...(exp.clinicalFeaturesTr?.length
        ? [{ heading: 'Klinik Özellikler', listType: 'ul' as const, items: exp.clinicalFeaturesTr }]
        : []),
      ...(exp.comparisonWithSimilarTr
        ? [{ heading: 'Benzer Kavramlarla Ayrımı', paragraphs: [exp.comparisonWithSimilarTr] }]
        : []),
      ...(exp.evaluationProcessTr
        ? [{ heading: 'Klinik Değerlendirme Süreci', paragraphs: [exp.evaluationProcessTr] }]
        : []),
      ...(exp.whenToSeekHelpTr
        ? [{ heading: 'Ne Zaman Uzman Desteği Alınmalı?', paragraphs: [exp.whenToSeekHelpTr] }]
        : [])
    ],
    tables: exp.associatedConditionsTr
      ? [
          {
            caption: 'İlişkili Durumlar ve Ayırıcı Nedenler',
            headers: ['Klinik Kategori', 'İlişkili Durumlar / Etkenler'],
            rows: [
              ...(exp.associatedConditionsTr.psychiatric?.length
                ? [['Psikiyatrik Durumlar', exp.associatedConditionsTr.psychiatric.join(' · ')]]
                : []),
              ...(exp.associatedConditionsTr.medicalNeuroDrug?.length
                ? [['Tıbbi, Nörolojik & İlaca Bağlı Nedenler', exp.associatedConditionsTr.medicalNeuroDrug.join(' · ')]]
                : []),
              ...(exp.associatedConditionsTr.nonPathological?.length
                ? [['Patolojik Olmayan / Gündelik Varyasyonlar', exp.associatedConditionsTr.nonPathological.join(' · ')]]
                : [])
            ]
          }
        ]
      : undefined,
    citations: exp.references
  };

  const semanticEn: SemanticRoutePayload = {
    summaryMeta: [
      { label: 'Category', value: ENGLISH_AZ_CATEGORIES[exp.category] || exp.category },
      { label: 'Clinical Status', value: exp.clinicalStatus },
      { label: 'Editorial Status', value: isReviewed ? 'Physician Reviewed' : 'Editorial Reference (In Clinical Review Queue)' },
      { label: 'Clinical Term', value: exp.englishTerm }
    ],
    editorialNote: isReviewed
      ? 'Physician-reviewed scientific Psychiatry A–Z reference entry. Listed references reflect topic-level bibliography; individualized diagnosis requires clinical evaluation.'
      : 'Scientific Psychiatry A–Z reference entry for educational purposes. Listed references reflect general topic bibliography rather than individual claim verification; clinical diagnosis requires qualified evaluation.',
    warnings:
      exp.emergencySignsEn && exp.emergencySignsEn.length > 0
        ? [{ title: 'Emergency Warning Signs', items: exp.emergencySignsEn }]
        : undefined,
    sections: [
      { heading: 'Concise Clinical Definition', paragraphs: [exp.shortAnswerEn] },
      ...(exp.professionalExplanationEn
        ? [{ heading: 'Clinical Framework & Psychopathology', paragraphs: [exp.professionalExplanationEn] }]
        : []),
      ...(exp.mechanismsAndModelsEn
        ? [{ heading: 'Proposed Mechanisms & Models', paragraphs: [exp.mechanismsAndModelsEn] }]
        : []),
      ...(exp.keySignsEn?.length
        ? [{ heading: 'Key Signs & Features', listType: 'ul' as const, items: exp.keySignsEn }]
        : []),
      ...(exp.dailyLifeExamplesEn?.length
        ? [{ heading: 'Everyday Clinical Examples', listType: 'ul' as const, items: exp.dailyLifeExamplesEn }]
        : []),
      ...(exp.clinicalFeaturesEn?.length
        ? [{ heading: 'Clinical Characteristics', listType: 'ul' as const, items: exp.clinicalFeaturesEn }]
        : []),
      ...(exp.comparisonWithSimilarEn
        ? [{ heading: 'Distinction From Related Concepts', paragraphs: [exp.comparisonWithSimilarEn] }]
        : []),
      ...(exp.evaluationProcessEn
        ? [{ heading: 'Clinical Assessment Process', paragraphs: [exp.evaluationProcessEn] }]
        : []),
      ...(exp.whenToSeekHelpEn
        ? [{ heading: 'When to Seek Clinical Evaluation', paragraphs: [exp.whenToSeekHelpEn] }]
        : [])
    ],
    tables: exp.associatedConditionsEn
      ? [
          {
            caption: 'Associated Conditions & Differential Considerations',
            headers: ['Clinical Domain', 'Associated Conditions / Triggers'],
            rows: [
              ...(exp.associatedConditionsEn.psychiatric?.length
                ? [['Psychiatric Conditions', exp.associatedConditionsEn.psychiatric.join(' · ')]]
                : []),
              ...(exp.associatedConditionsEn.medicalNeuroDrug?.length
                ? [['Medical, Neurological & Medication Causes', exp.associatedConditionsEn.medicalNeuroDrug.join(' · ')]]
                : []),
              ...(exp.associatedConditionsEn.nonPathological?.length
                ? [['Non-Pathological / Everyday Variation', exp.associatedConditionsEn.nonPathological.join(' · ')]]
                : [])
            ]
          }
        ]
      : undefined,
    citations: exp.references
  };

  routeSpecs.push({
    routeBase: { portal: 'patient', targetId: `belirtiler/${exp.slug}` },
    cluster: 'psychiatry_az_expanded',
    audience: 'both',
    intent: exp.clinicalStatus === 'research_concept' ? 'academic_research' : 'patient_education',
    priority: isReviewed ? '0.8' : '0.7',
    changefreq: 'monthly',
    forceNoIndex: false,
    h1Tr: formatAZHeading(exp.labelTr, exp.medicalTermTr, true),
    h1En: formatAZHeading(exp.labelEn, exp.englishTerm, false),
    leadTr: exp.shortAnswerTr,
    leadEn: exp.shortAnswerEn,
    bulletsTr: (exp.keySignsTr || []).slice(0, 4),
    bulletsEn: (exp.keySignsEn || []).slice(0, 4),
    relatedTr: relTr,
    relatedEn: relEn,
    semanticTr,
    semanticEn
  });
}

// 8. All 20 Psychodynamic Articles
for (let idx = 0; idx < PSYCHODYNAMIC_INSIGHTS_TR.length; idx++) {
  const trInsight = PSYCHODYNAMIC_INSIGHTS_TR[idx];
  const prevInsight = PSYCHODYNAMIC_INSIGHTS_TR[(idx - 1 + PSYCHODYNAMIC_INSIGHTS_TR.length) % PSYCHODYNAMIC_INSIGHTS_TR.length];
  const nextInsight = PSYCHODYNAMIC_INSIGHTS_TR[(idx + 1) % PSYCHODYNAMIC_INSIGHTS_TR.length];
  const i = trInsight.id;
  const enArt = ENGLISH_PSYCHODYNAMIC_ARTICLES[i];
  const enPrev = ENGLISH_PSYCHODYNAMIC_ARTICLES[prevInsight.id];
  const enNext = ENGLISH_PSYCHODYNAMIC_ARTICLES[nextInsight.id];
  const trArt = PSYCHODYNAMIC_TITLES[i];
  routeSpecs.push({
    routeBase: { portal: 'psychodynamic', targetId: String(i) },
    cluster: 'psychodynamic_article',
    audience: 'both',
    intent: 'general_informational',
    priority: '0.7',
    changefreq: 'monthly',
    h1Tr: `#${i} ${trInsight.title}`,
    h1En: `#${i} ${enArt.title}`,
    leadTr: trInsight.summary,
    leadEn: enArt.summary,
    bulletsTr: [`Temel kavram: ${trArt.concept}`],
    bulletsEn: [`Core concept: ${enArt.concept}`, enArt.practicalInsight],
    relatedTr: dedupeLinks([
      { label: 'Tüm Psikodinamik İçgörüler (20)', href: '/psikodinamik' },
      { label: `Önceki: #${prevInsight.id} ${prevInsight.title}`, href: `/psikodinamik/makale/${prevInsight.id}` },
      { label: `Sonraki: #${nextInsight.id} ${nextInsight.title}`, href: `/psikodinamik/makale/${nextInsight.id}` },
      { label: '3D Savunma Mekanizmaları Modeli', href: '/deneysel/savunma-mekanizmalari' },
      { label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' }
    ]),
    relatedEn: dedupeLinks([
      { label: 'All Psychodynamic Readings (20)', href: '/en/psychodynamic' },
      { label: `Previous: #${prevInsight.id} ${enPrev?.title || prevInsight.title}`, href: `/en/psychodynamic/article/${prevInsight.id}` },
      { label: `Next: #${nextInsight.id} ${enNext?.title || nextInsight.title}`, href: `/en/psychodynamic/article/${nextInsight.id}` },
      { label: '3D Defense Mechanisms Model', href: '/en/experimental/defense-mechanisms' },
      { label: 'Symptoms & Psychiatry A–Z', href: '/en/everyone/symptoms' }
    ]),
    semanticTr: {
      summaryMeta: [
        { label: 'Kavram', value: trInsight.concept },
        { label: 'Kategori', value: trInsight.category }
      ],
      editorialNote:
        'Freud, Melanie Klein, Donald Winnicott ve Carl Gustav Jung kuramlarından hareketle sunulan bu okuma, ampirik nörobiyolojiden ziyade klasik psikodinamik kavramsal modeller çerçevesinde içgörü kazandırmayı amaçlar.',
      sections: [
        { heading: 'Kuramsal Özet', paragraphs: [trInsight.summary] },
        { heading: 'Günlük Yaşamdan Klinik Örnek', paragraphs: [trInsight.realLifeExample] },
        { heading: 'Klinik ve Pratik İçgörü', paragraphs: [trInsight.practicalInsight] }
      ],
      citations: [
        'Gabbard GO. Psychodynamic Psychiatry in Clinical Practice (5th Ed.).',
        'McWilliams N. Psychoanalytic Diagnosis (2nd Ed.).'
      ]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Core Concept', value: enArt.concept },
        { label: 'Category', value: enArt.categoryLabel }
      ],
      editorialNote:
        'Drawing from classical psychodynamic frameworks (Freud, Melanie Klein, Donald Winnicott, Carl Gustav Jung), this essay offers reflective clinical insight rather than empirical neurobiological certainty or individualized treatment advice.',
      sections: [
        { heading: 'Conceptual Overview', paragraphs: [enArt.summary] },
        { heading: 'Everyday Clinical Example', paragraphs: [enArt.realLifeExample] },
        { heading: 'Practical & Reflective Insight', paragraphs: [enArt.practicalInsight] }
      ],
      citations: [
        'Gabbard GO. Psychodynamic Psychiatry in Clinical Practice (5th Ed.).',
        'McWilliams N. Psychoanalytic Diagnosis (2nd Ed.).'
      ]
    }
  });
}

const EXPERIMENTAL_CITATIONS_BY_KEY: Record<string, string[]> = {
  interactions: [
    'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).',
    'Stahl SM. Stahl’s Essential Psychopharmacology (5th Edition).',
    'FDA Drug Safety Information on Clozapine (2025 Update).'
  ],
  synapse: [
    'Stahl SM. Stahl’s Essential Psychopharmacology (5th Edition).',
    'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).'
  ],
  pk: [
    'EXTRIP Workgroup. Extracorporeal Treatment for Lithium Poisoning.',
    'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).',
    'Horowitz MA, Taylor D. The Maudsley Deprescribing Guidelines (2024).'
  ],
  circuits: [
    'American Psychiatric Association. DSM-5-TR (2022).',
    'CANMAT 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder.',
    'NICE Guideline NG222: Depression in Adults: Treatment and Management.'
  ],
  sleep: [
    'AASM Clinical Practice Guidelines for Sleep Disorders.',
    'American Psychiatric Association. DSM-5-TR (2022).',
    'World Health Organization. ICD-11 Clinical Descriptions and Diagnostic Requirements (2022).'
  ],
  hpa: [
    'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
    'VA/DoD Clinical Practice Guideline for PTSD and Acute Stress Disorder (2023).'
  ],
  autonomic: [
    'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
    'American Psychiatric Association. DSM-5-TR (2022).'
  ],
  neuromodulation: [
    'CANMAT 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder.',
    'NICE Guideline NG222: Depression in Adults: Treatment and Management.',
    'Türkiye Psikiyatri Derneği (TPD) Klinik Uygulama ve Tedavi Kılavuzları.'
  ],
  mindmap: [
    'American Psychiatric Association. DSM-5-TR (2022).',
    'World Health Organization. ICD-11 Clinical Descriptions and Diagnostic Requirements (2022).',
    'Geddes JR, Andreasen NC, Goodwin GM. New Oxford Textbook of Psychiatry (3rd Edition).'
  ],
  defense: [
    'Geddes JR, Andreasen NC, Goodwin GM. New Oxford Textbook of Psychiatry (3rd Edition).',
    'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.'
  ]
};

// 9. All 10 Experimental 3D Labs
for (const exp of ENGLISH_EXPERIMENTAL_META) {
  const expCitations = EXPERIMENTAL_CITATIONS_BY_KEY[exp.key] || [
    'Stahl SM. Stahl’s Essential Psychopharmacology (5th Edition).',
    'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Edition).'
  ];
  routeSpecs.push({
    routeBase: { portal: 'experimental', targetId: exp.trSlug },
    cluster: 'experimental_3d_lab',
    audience: 'both',
    intent: 'medical_student_education',
    priority: '0.75',
    changefreq: 'monthly',
    h1Tr: `Deneysel 3D: ${exp.label}`,
    h1En: `Experimental 3D: ${exp.label}`,
    leadTr: `${exp.seoDesc} (${exp.badge})`,
    leadEn: exp.caption,
    bulletsTr: [
      `Etkileşimli 3D nörobiyoloji ve psikofarmakoloji modeli (${exp.badge})`,
      'Gerçek zamanlı parametre kontrolü ve kavramsal görselleştirme'
    ],
    bulletsEn: [
      `Interactive 3D neurobiology & pharmacology simulation (${exp.badge})`,
      'Real-time conceptual parameter controls for medical education and visual learning'
    ],
    relatedTr: [
      { label: 'Tüm 3D Laboratuvarlar', href: '/deneysel' },
      { label: 'Klinik Portal', href: '/klinik' },
      { label: 'Psikofarmakoloji Monografları', href: '/klinik/tedaviler' }
    ],
    relatedEn: [
      { label: 'All 3D Laboratories', href: '/en/experimental' },
      { label: 'Clinical Portal', href: '/en/clinical' },
      { label: 'Psychotropic Monographs', href: '/en/clinical/medications' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Laboratuvar Modülü', value: exp.label },
        { label: 'Biyolojik Odak', value: exp.badge },
        { label: 'Kapsam', value: 'Eğitim & Görsel Psikoeğitim Simülasyonu' }
      ],
      editorialNote:
        'Bu etkileşimli 3D model karmaşık psikofarmakolojik ve nörobiyolojik süreçleri görselleştirmek üzere kavramsal olarak tasarlanmıştır; klinik kararlarda resmi kılavuz ve prospektüsler esas alınmalıdır.',
      sections: [
        {
          heading: 'Simülasyon Çerçevesi ve Eğitsel Amaç',
          paragraphs: [
            exp.seoDesc,
            `${exp.label} simülasyonu, temel biyolojik mekanizmaları (${exp.badge}) üç boyutlu dinamik uzayda inceleyerek tıp öğrencileri, asistan hekimler ve görsel öğrenenler için kavramsal içgörü sunar.`
          ]
        }
      ],
      citations: expCitations
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Simulation Module', value: exp.label },
        { label: 'Primary Parameters', value: exp.badge },
        { label: 'Format', value: 'Interactive WebGL 3D Educational Model' }
      ],
      editorialNote:
        'This 3D module is a conceptual educational visualization designed for medical students, trainees, and clinicians; it does not predict individual patient dosing or clinical outcomes.',
      sections: [
        {
          heading: 'Conceptual Architecture & Learning Objectives',
          paragraphs: [
            exp.caption,
            `By adjusting core parameters (${exp.badge}), learners observe qualitative neurobiological, pharmacokinetic, or physiological dynamics in real time alongside canonical clinical references.`
          ]
        }
      ],
      citations: expCitations
    }
  });
}

// 10. All 120 Clinical Disorders
for (const d of DISORDERS_DATA) {
  const enMeta = ENGLISH_DISORDER_NAMES[d.id];
  const enName = enMeta?.name || d.name;
  const enCat = enMeta?.category || 'Clinical Psychiatry';
  const locEn = getLocalizedDisorder(d, 'en');

  const semanticTr: SemanticRoutePayload = {
    summaryMeta: [
      { label: 'DSM-5-TR Kodu', value: d.dsmCode },
      { label: 'ICD-11 Kodu', value: d.icd11Code || 'Ölçütlere bakınız' },
      { label: 'Klinik Kategori', value: d.category },
      { label: 'Zaman & Süre Kriteri', value: d.durationRequired }
    ],
    editorialNote:
      'Tanısal Sınırlılık & Telif Notu: Bu bölüm DSM-5-TR ve ICD-11 sınıflandırma çerçevelerinin özet eğitim sentezidir; resmi telifli metinlerin tam karşılığı değildir. Kesin psikiyatrik tanı, tıbbi/organik nedenlerin dışlanması ve kapsamlı ruh sağlığı hekimi muayenesi gerektirir.',
    warnings: d.exclusions?.length
      ? [{ title: 'Dışlama Kriterleri & Organik Ayırıcılar', items: d.exclusions }]
      : undefined,
    sections: [
      ...(d.coreCriteria?.length
        ? [{ heading: 'Temel Klinik Tanı Çerçevesi (DSM-5-TR & ICD-11 Özeti)', listType: 'ol' as const, items: d.coreCriteria }]
        : []),
      ...(d.subtypesOrSpecifiers?.length
        ? [{ heading: 'Klinik Belirleyiciler & Alt Tipler', listType: 'ul' as const, items: d.subtypesOrSpecifiers }]
        : []),
      ...(d.dsm5TrNotes || d.icd11Notes
        ? [
            {
              heading: 'Sınıflandırma Notları (DSM-5-TR & ICD-11)',
              definitionList: [
                ...(d.dsm5TrNotes ? [{ term: 'DSM-5-TR Yapısal Notu', description: d.dsm5TrNotes }] : []),
                ...(d.icd11Notes ? [{ term: 'ICD-11 Farkları & Çerçevesi', description: d.icd11Notes }] : [])
              ]
            }
          ]
        : []),
      ...(d.clinicalPearls?.length
        ? [{ heading: 'Klinik İpuçları (Pearls)', listType: 'ul' as const, items: d.clinicalPearls }]
        : [])
    ],
    tables: [
      ...(d.differentialDiagnosis?.length
        ? [
            {
              caption: 'Ayırıcı Tanı Tablosu',
              headers: ['Ayırıcı Tanı', 'Ayırt Edici Klinik Özellikler'],
              rows: d.differentialDiagnosis.map((item) => [item.condition, item.distinguishingFeatures])
            }
          ]
        : []),
      ...(d.firstLineTreatments?.length
        ? [
            {
              caption: 'İlk Seçenek Kanıta Dayalı Tedaviler',
              headers: ['Tedavi Alanı', 'Öneri', 'Kanıt Düzeyi'],
              rows: d.firstLineTreatments.map((t) => [t.category, t.recommendation, t.levelOfEvidence])
            }
          ]
        : [])
    ],
    citations: d.references
  };

  const semanticEn: SemanticRoutePayload = {
    summaryMeta: [
      { label: 'DSM-5-TR Code', value: locEn.dsmCode },
      { label: 'ICD-11 Code', value: locEn.icd11Code || 'See criteria' },
      { label: 'Clinical Category', value: locEn.category },
      { label: 'Duration & Time Criterion', value: locEn.durationRequired }
    ],
    editorialNote:
      'Diagnostic Scope & Copyright Notice: This module provides a structured educational synthesis of DSM-5-TR and ICD-11 frameworks and is not a verbatim substitute for copyrighted diagnostic manuals. Definitive psychiatric diagnosis requires ruling out medical/organic etiologies and comprehensive physician evaluation.',
    warnings: locEn.exclusions?.length
      ? [{ title: 'Exclusion Criteria & Organic Rule-Outs', items: locEn.exclusions }]
      : undefined,
    sections: [
      ...(locEn.coreCriteria?.length
        ? [{ heading: 'Core Diagnostic Framework (DSM-5-TR & ICD-11 Synthesis)', listType: 'ol' as const, items: locEn.coreCriteria }]
        : []),
      ...(locEn.subtypesOrSpecifiers?.length
        ? [{ heading: 'Clinical Specifiers & Subtypes', listType: 'ul' as const, items: locEn.subtypesOrSpecifiers }]
        : []),
      ...(locEn.dsm5TrNotes || locEn.icd11Notes
        ? [
            {
              heading: 'Classification Notes (DSM-5-TR & ICD-11)',
              definitionList: [
                ...(locEn.dsm5TrNotes ? [{ term: 'DSM-5-TR Structural Note', description: locEn.dsm5TrNotes }] : []),
                ...(locEn.icd11Notes ? [{ term: 'ICD-11 Distinctions & Framework', description: locEn.icd11Notes }] : [])
              ]
            }
          ]
        : []),
      ...(locEn.clinicalPearls?.length
        ? [{ heading: 'Clinical Pearls', listType: 'ul' as const, items: locEn.clinicalPearls }]
        : [])
    ],
    tables: [
      ...(locEn.differentialDiagnosis?.length
        ? [
            {
              caption: 'Differential Diagnosis Table',
              headers: ['Condition', 'Distinguishing Clinical Features'],
              rows: locEn.differentialDiagnosis.map((item) => [item.condition, item.distinguishingFeatures])
            }
          ]
        : []),
      ...(locEn.firstLineTreatments?.length
        ? [
            {
              caption: 'First-Line Evidence-Based Treatments',
              headers: ['Modality', 'Recommendation', 'Level of Evidence'],
              rows: locEn.firstLineTreatments.map((t) => [t.category, t.recommendation, t.levelOfEvidence])
            }
          ]
        : [])
    ],
    citations: locEn.references
  };

  const matchingGuide = PATIENT_GUIDE_REGISTRY.find(
    (g) => g.isIndexable && (g.aliases.includes(d.id.toLowerCase()) || g.key === d.id.toLowerCase())
  );

  const clinicalSignalBlob = [
    d.name,
    d.id,
    d.category,
    d.summary,
    ...(d.firstLineTreatments || []).map(t => `${t.category} ${t.recommendation}`),
    ...(d.clinicalPearls || []),
    locEn.name,
    locEn.summary,
    ...(locEn.firstLineTreatments || []).map(t => `${t.category} ${t.recommendation}`)
  ]
    .join(' ')
    .toLowerCase();

  const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matchedMeds = MEDICATIONS_DATA.filter((m) => {
    if (m.isDraft) return false;
    const enGeneric = (ENGLISH_GENERIC_MED_NAMES[m.id] || '').toLowerCase();
    const trGeneric = m.genericName.toLowerCase();
    const candidates = [trGeneric, enGeneric].filter(Boolean);
    return candidates.some((cand) => new RegExp(`(^|[^a-zçğıöşü])${escapeRegex(cand)}([^a-zçğıöşü]|$)`, 'i').test(clinicalSignalBlob));
  }).slice(0, 3);

  const scaleMatchId =
    /postpartum|peripartum|lohusa|edinburgh/.test(clinicalSignalBlob)
      ? 'edsdo'
      : /depres|mdd|distimi|dysthym|persistent_depressive/.test(clinicalSignalBlob)
        ? 'phq9'
        : /anksiyet|kaygi|anxiety|panik|panic|agorafobi|sosyal|fobi|phobia|yaygin/.test(clinicalSignalBlob)
          ? 'gad7'
          : /dehb|adhd|dikkat eksik/.test(clinicalSignalBlob)
            ? 'asrs'
            : /tütün|tutun|nikotin|nicotine|tobacco|sigara/.test(clinicalSignalBlob)
              ? 'fnbt'
              : 'cgi';
  const matchedScale = activeScales.find((s) => s.id === scaleMatchId);

  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'disorders', targetId: d.id },
    cluster: 'clinical_disorder',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: `${d.name} (${d.dsmCode}${d.icd11Code ? ` / ${d.icd11Code}` : ''})`,
    h1En: `${enName} (${locEn.dsmCode}${locEn.icd11Code ? ` / ${locEn.icd11Code}` : ''})`,
    leadTr: d.summary,
    leadEn: locEn.summary,
    bulletsTr: [
      `Kategori: ${d.category}`,
      ...(d.coreCriteria || []).slice(0, 3)
    ],
    bulletsEn: [
      `Category: ${enCat}`,
      `DSM-5-TR Code: ${locEn.dsmCode}${locEn.icd11Code ? ` · ICD-11: ${locEn.icd11Code}` : ''}`,
      'Includes differential diagnosis, red flags, and evidence-based first-line treatment guidance'
    ],
    relatedTr: dedupeLinks([
      ...(matchingGuide
        ? [{ label: `${matchingGuide.trName} (Hasta ve Aile Rehberi)`, href: `/bireysel/hastalik/${matchingGuide.trSlug}` }]
        : []),
      ...getContextualRelatedLinksForDisorder(d.id, 'tr'),
      ...matchedMeds.map((m) => ({
        label: `${m.genericName} (${m.drugClass})`,
        href: `/klinik/tedaviler/${m.id}`
      })),
      ...(matchedScale
        ? [{ label: `${matchedScale.code} — ${matchedScale.name}`, href: `/klinik/olcekler/${matchedScale.id}` }]
        : []),
      { label: 'Psikoterapi Yaklaşımları', href: '/bireysel/terapiler' },
      { label: 'Klinik Hesaplayıcılar & Etkileşimler', href: '/klinik/tablolar' },
      { label: `Tüm Psikiyatrik Tanılar (${DISORDERS_DATA.length})`, href: '/klinik/tanilar' },
      { label: 'Klinik Kılavuzlar', href: '/klinik/kilavuzlar' }
    ]),
    relatedEn: dedupeLinks([
      ...(matchingGuide
        ? [
            {
              label: `${ENGLISH_DISORDER_GUIDES[matchingGuide.enGuideKey as keyof typeof ENGLISH_DISORDER_GUIDES]?.name || matchingGuide.trName} (Patient & Family Guide)`,
              href: `/en/everyone/condition/${matchingGuide.enSlug}`
            }
          ]
        : []),
      ...getContextualRelatedLinksForDisorder(d.id, 'en'),
      ...matchedMeds.map((m) => ({
        label: `${ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName} (${ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass})`,
        href: `/en/clinical/medications/${m.id}`
      })),
      ...(matchedScale
        ? [
            {
              label: `${ENGLISH_SCALE_CODES[matchedScale.id] || matchedScale.code} — ${ENGLISH_SCALE_TITLES[matchedScale.id] || matchedScale.name}`,
              href: `/en/clinical/scales/${matchedScale.id}`
            }
          ]
        : []),
      { label: 'Psychotherapy Approaches', href: '/en/everyone/therapies' },
      { label: 'Clinical Calculators & Interactions', href: '/en/clinical/calculators' },
      { label: `All Psychiatric Disorders (${DISORDERS_DATA.length})`, href: '/en/clinical/disorders' },
      { label: 'Clinical Guidelines', href: '/en/clinical/guidelines' }
    ]),
    semanticTr,
    semanticEn
  });
}

// 11. All 159 Clinical Medications (strictly guarding isDraft placeholders)
for (const m of MEDICATIONS_DATA) {
  const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
  const enClass = ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
  const locEn = getLocalizedMedication(m, 'en');
  const cleanEnBrands = cleanEnglishBrandList(m.brandNamesTR);
  const isDraftMed = Boolean(m.isDraft);

  const semanticTr: SemanticRoutePayload | undefined = isDraftMed
    ? undefined
    : {
        summaryMeta: [
          { label: 'İlaç Sınıfı', value: m.drugClass },
          { label: 'Türkiye Ticari İsimleri', value: m.brandNamesTR.join(', ') },
          { label: 'Yarılanma Ömrü (t½)', value: m.halfLife },
          { label: 'Metabolizma / CYP450', value: m.metabolismEnzymes.join(', ') }
        ],
        editorialNote: [m.formulationsTR, m.regulatoryNotes]
          .filter(Boolean)
          .join(' · ') || 'Bu monograf hekimler ve tıp eğitimi için yapılandırılmış bilimsel başvuru özetidir; reçeteleme öncesinde güncel KÜB/TİTCK, FDA ve EMA bilgileri doğrulanmalıdır.',
        warnings:
          m.blackBoxWarnings && m.blackBoxWarnings.length > 0
            ? [{ title: 'Önemli Güvenlilik Uyarısı (FDA / EMA)', items: m.blackBoxWarnings }]
            : undefined,
        sections: [
          ...(m.indications?.length
            ? [{ heading: 'Temel Endikasyonlar', listType: 'ul' as const, items: m.indications }]
            : []),
          ...(m.monitoringLabs?.length
            ? [{ heading: 'Laboratuvar & Klinik İzlem', listType: 'ul' as const, items: m.monitoringLabs }]
            : []),
          ...(m.commonSideEffects?.length
            ? [{ heading: 'Sık Görülen Yan Etkiler', listType: 'ul' as const, items: m.commonSideEffects }]
            : []),
          { heading: 'Gebelik ve Emzirme', paragraphs: [m.pregnancyLactation] },
          ...(m.clinicalPearls?.length
            ? [{ heading: 'Klinik İpuçları (Pearls)', listType: 'ul' as const, items: m.clinicalPearls }]
            : []),
          ...(m.offLabelNotes?.length
            ? [{ heading: 'Endikasyon Dışı / Özel Kullanım Notları', listType: 'ul' as const, items: m.offLabelNotes }]
            : [])
        ],
        tables: [
          {
            caption: 'Dozaj ve Titrasyon Kılavuzu',
            headers: ['Başlangıç Dozu', 'Hedef Terapötik Doz', 'Maksimum Güvenli Doz', 'Yarılanma Ömrü (t½)'],
            rows: [[m.startingDose, m.targetDose, m.maxDose, m.halfLife]]
          },
          ...(m.receptorProfile?.length
            ? [
                {
                  caption: 'Reseptör Bağlanma Profili & Klinik Yansıması',
                  headers: ['Hedef Reseptör / Taşıyıcı', 'Bağlanma Afinitesi', 'Klinik Etki / Yan Etki Açıklaması'],
                  rows: m.receptorProfile.map((r) => [r.target, r.affinity, r.clinicalEffect])
                }
              ]
            : [])
        ],
        citations: m.references
      };

  const semanticEn: SemanticRoutePayload | undefined = isDraftMed
    ? undefined
    : {
        summaryMeta: [
          { label: 'Drug Class', value: enClass },
          { label: 'Brand References', value: cleanEnBrands.length > 0 ? cleanEnBrands.join(', ') : enName },
          { label: 'Half-Life (t½)', value: locEn.halfLife },
          { label: 'Metabolism / CYP450', value: locEn.metabolismEnzymes.join(', ') }
        ],
        editorialNote: [locEn.formulationsTR, locEn.regulatoryNotes]
          .filter(Boolean)
          .join(' · ') || 'Educational psychopharmacology monograph; verify local regulatory labeling (FDA / EMA / local SmPC) before clinical prescribing.',
        warnings:
          locEn.blackBoxWarnings && locEn.blackBoxWarnings.length > 0
            ? [{ title: 'Boxed / Major Safety Warning (FDA / EMA)', items: locEn.blackBoxWarnings }]
            : undefined,
        sections: [
          ...(locEn.indications?.length
            ? [{ heading: 'Key Clinical Indications', listType: 'ul' as const, items: locEn.indications }]
            : []),
          ...(locEn.monitoringLabs?.length
            ? [{ heading: 'Laboratory & Clinical Monitoring', listType: 'ul' as const, items: locEn.monitoringLabs }]
            : []),
          ...(locEn.commonSideEffects?.length
            ? [{ heading: 'Common Adverse Effects', listType: 'ul' as const, items: locEn.commonSideEffects }]
            : []),
          { heading: 'Pregnancy & Lactation', paragraphs: [locEn.pregnancyLactation] },
          ...(locEn.clinicalPearls?.length
            ? [{ heading: 'Clinical Pearls', listType: 'ul' as const, items: locEn.clinicalPearls }]
            : []),
          ...(locEn.offLabelNotes?.length
            ? [{ heading: 'Off-Label & Regulatory Considerations', listType: 'ul' as const, items: locEn.offLabelNotes }]
            : [])
        ],
        tables: [
          {
            caption: 'Dosing & Titration Guide',
            headers: ['Starting Dose', 'Target Therapeutic Dose', 'Maximum Safe Dose', 'Half-Life (t½)'],
            rows: [[locEn.startingDose, locEn.targetDose, locEn.maxDose, locEn.halfLife]]
          },
          ...(locEn.receptorProfile?.length
            ? [
                {
                  caption: 'Receptor Binding Profile & Clinical Correlates',
                  headers: ['Target Receptor / Transporter', 'Binding Affinity', 'Clinical Effect / Adverse Effect Profile'],
                  rows: locEn.receptorProfile.map((r) => [
                    r.target,
                    AFFINITY_EN_MAP[r.affinity] || r.affinity,
                    r.clinicalEffect
                  ])
                }
              ]
            : [])
        ],
        citations: locEn.references
      };

  const metEnJoined = (locEn.metabolismEnzymes || []).join(' ');
  const isRenalClearedEn =
    ['lithium', 'pregabalin', 'gabapentin', 'amisulpride', 'sulpiride', 'acamprosate', 'varenicline', 'memantine', 'solriamfetol', 'amantadine', 'pramipexole', 'cytisine', 'paliperidone', 'paliperidone_lai_1m', 'paliperidone_lai_3m', 'topiramate'].includes(m.id);
  const hasCypEn = /CYP(?:1A2|2A6|2B6|2C8|2C9|2C19|2D6|2E1|3A4|3A5)/i.test(metEnJoined) && !isRenalClearedEn && !['lorazepam', 'oxazepam', 'temazepam', 'lamotrigine', 'rivastigmine', 'methylphenidate', 'dexmethylphenidate', 'lisdexamfetamine', 'naloxone', 'flumazenil', 'thiamine', 'sodium_bicarbonate', 'acetylcysteine', 'lecanemab', 'donanemab', 'l_methylfolate', 'brexanolone', 'sodium_oxybate', 'liothyronine', 'tianeptine', 'naltrexone', 'disulfiram', 'tranylcypromine', 'phenelzine', 'molindone', 'biperiden', 'trihexyphenidyl', 'benztropine', 'prazosin', 'cyproheptadine'].includes(m.id);
  const pkLeadEnClause = isRenalClearedEn
    ? 'renal clearance and pharmacokinetic profile'
    : hasCypEn
      ? 'CYP450 and pharmacokinetic profile'
      : 'non-CYP pharmacokinetic and interaction profile';

  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'treatments', targetId: m.id },
    cluster: 'clinical_medication',
    audience: 'clinician',
    intent: 'medication_information',
    priority: '0.85',
    changefreq: 'monthly',
    forceNoIndex: isDraftMed,
    h1Tr: `${m.genericName} (${m.drugClass})`,
    h1En: `${enName} (${enClass})`,
    leadTr: isDraftMed
      ? `${m.genericName}: editöryal hazırlık aşamasında ilaç monografı.`
      : `${m.genericName} (${m.brandNamesTR.slice(0, 4).join(', ')}): ${m.drugClass}. Başlangıç dozu: ${m.startingDose}; hedef doz: ${m.targetDose}; yarı ömür: ${m.halfLife}.`,
    leadEn: isDraftMed
      ? `${enName}: medication monograph currently in editorial preparation.`
      : `${enName} (${enClass}) clinical psychopharmacology monograph: starting dose ${locEn.startingDose}, target dose ${locEn.targetDose}, half-life ${locEn.halfLife}, ${pkLeadEnClause}, adverse-effect management, and perinatal safety.`,
    bulletsTr: isDraftMed
      ? []
      : [
          `Sınıf: ${m.drugClass}`,
          `Başlangıç / Hedef Doz: ${m.startingDose} → ${m.targetDose}`,
          `Yarı Ömür: ${m.halfLife}`,
          ...(m.blackBoxWarnings && m.blackBoxWarnings.length > 0 ? [`Önemli Güvenlik Uyarısı: ${m.blackBoxWarnings[0]}`] : [])
        ],
    bulletsEn: isDraftMed
      ? []
      : [
          `Drug Class: ${enClass}`,
          `Starting / Target Dose: ${locEn.startingDose} → ${locEn.targetDose}`,
          `Half-Life: ${locEn.halfLife}`,
          ...(cleanEnBrands.length > 0 ? [`Brand References: ${cleanEnBrands.slice(0, 4).join(', ')}`] : [])
        ],
    relatedTr: dedupeLinks([
      ...getContextualRelatedLinksForMedication(m.id, 'tr'),
      { label: `Tüm İlaç Monografları (${MEDICATIONS_DATA.length})`, href: '/klinik/tedaviler' },
      { label: 'QTc & CYP450 Hesaplayıcıları', href: '/klinik/tablolar' },
      { label: '3D İlaç Etkileşim Ağı', href: '/deneysel/ilac-etkilesimi' }
    ]),
    relatedEn: dedupeLinks([
      ...getContextualRelatedLinksForMedication(m.id, 'en'),
      { label: `All Psychotropic Monographs (${MEDICATIONS_DATA.length})`, href: '/en/clinical/medications' },
      { label: 'QTc & CYP450 Calculators', href: '/en/clinical/calculators' },
      { label: '3D Drug Interaction Network', href: '/en/experimental/drug-interactions' }
    ]),
    semanticTr,
    semanticEn
  });
}

// 12. Validated Active Interactive Scales ONLY (7 indexable TR <-> EN pairs)
for (const s of activeScales) {
  const enName = ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name;
  const enCode = ENGLISH_SCALE_CODES[s.id] || s.code;
  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'scales', targetId: s.id },
    cluster: 'clinical_scale',
    audience: 'clinician',
    intent: 'clinical_tool_usage',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: `${s.code} — ${s.name}`,
    h1En: `${enCode} — ${enName}`,
    leadTr: s.description,
    leadEn: `${enName.includes(`(${enCode})`) ? enName : `${enName} (${enCode})`}: validated clinical psychiatric rating scale with structured items, cutoff thresholds, and interpretation guidance.`,
    bulletsTr: [
      `Hedef alan: ${s.targetCondition}`,
      `Değerlendirme süresi: ${s.timeframe}`,
      `Madde sayısı: ${s.questions.length}`
    ],
    bulletsEn: [
      `Scale Code: ${enCode}`,
      `Item Count: ${s.questions.length}`,
      'Educational & clinical decision-support scoring tool (does not replace diagnostic clinical interviewing)'
    ],
    semanticTr: buildScaleSemanticPayload(s, 'tr'),
    semanticEn: buildScaleSemanticPayload(s, 'en'),
    relatedTr: dedupeLinks([
      { label: 'Tüm Klinik Ölçekler', href: '/klinik/olcekler' },
      { label: 'Klinik Değerlendirme (MSE)', href: '/klinik/degerlendirme' },
      { label: 'Klinik Hesaplayıcılar & Tablolar', href: '/klinik/tablolar' },
      {
        label: 'İlişkili Klinik Tanı Rehberi',
        href: `/klinik/tanilar/${
          s.id === 'phq9' || s.id === 'edsdo'
            ? 'mdd'
            : s.id === 'gad7'
              ? 'gad'
              : s.id === 'asrs'
                ? 'adhd'
                : s.id === 'fnbt'
                  ? 'tobacco_use'
                  : 'schizophrenia'
        }`
      }
    ]),
    relatedEn: dedupeLinks([
      { label: 'All Clinical Scales', href: '/en/clinical/scales' },
      { label: 'Clinical Assessment (MSE)', href: '/en/clinical/assessment' },
      { label: 'Clinical Calculators & Tables', href: '/en/clinical/calculators' },
      {
        label: 'Related Disorder Monograph',
        href: `/en/clinical/disorders/${
          s.id === 'phq9' || s.id === 'edsdo'
            ? 'mdd'
            : s.id === 'gad7'
              ? 'gad'
              : s.id === 'asrs'
                ? 'adhd'
                : s.id === 'fnbt'
                  ? 'tobacco_use'
                  : 'schizophrenia'
        }`
      }
    ])
  });
}

const EMERGENCY_CITATIONS_MAP: Record<string, string[]> = {
  'agitation-violence': [
    'Project BETA Consensus Guidelines for Evaluation and Treatment of Agitation.',
    'FDA / EMA / TITCK Official Prescribing Information (Olanzapine & Haloperidol).'
  ],
  'catatonia-emergency': [
    'British Association for Psychopharmacology (BAP) 2023 Consensus Guidelines for Catatonia.',
    'American Psychiatric Association. DSM-5-TR (2022).'
  ],
  'delirium-acute': [
    'NICE Guideline NG103 / CG103: Delirium: Prevention, Diagnosis and Management.',
    'Hospital Elder Life Program (HELP) Non-Pharmacological Delirium Standards.'
  ],
  'suicide-crisis': [
    'NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence.',
    'SAMHSA SAFE-T (Suicide Assessment Five-Step Evaluation and Triage) Protocol.'
  ],
  'withdrawal-syndromes': [
    'ASAM Clinical Practice Guideline on Alcohol Withdrawal Management.',
    'Joint Clinical Practice Guideline on Benzodiazepine Tapering.'
  ],
  'toxicities-poisoning': [
    'EXTRIP Workgroup. Extracorporeal Treatment for Lithium Poisoning.',
    'T.C. Sağlık Bakanlığı Ulusal Zehir Danışma Merkezi (UZEM 114) Klinik Toksikoloji İlkeleri.'
  ]
};

// 13. All 6 Emergency Topics
for (const e of EMERGENCY_TOPICS_DATA) {
  const enEm = ENGLISH_EMERGENCY_META[e.id];
  const emCitations = EMERGENCY_CITATIONS_MAP[e.id] || [
    'NICE Guideline NG225 & NG103 Emergency Mental Health Guidance',
    'British Association for Psychopharmacology (BAP) Consensus Guidelines',
    'Project BETA / ASAM / EXTRIP Acute Clinical Consensus References'
  ];
  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'emergency', targetId: e.id },
    cluster: 'clinical_emergency',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.8',
    changefreq: 'monthly',
    h1Tr: e.title,
    h1En: enEm?.title || e.title,
    leadTr: e.quickSummary,
    leadEn: enEm?.desc || e.quickSummary,
    bulletsTr: (e.coreChecklist || []).slice(0, 4),
    bulletsEn: [
      'Immediate ABCDE airway, breathing, circulation, capillary glucose, and SpO2 stabilization',
      'Rapid medical, toxicological, and neurological differential diagnosis before attributing symptoms to primary psychiatric illness',
      'Structured hospital monitoring, dosing safety boundaries, and international emergency guideline references'
    ],
    relatedTr: [
      { label: 'Tüm Acil Psikiyatri Protokolleri', href: '/klinik/acil' },
      { label: 'Klinik Değerlendirme (MSE)', href: '/klinik/degerlendirme' },
      { label: 'QTc & CYP450 Hesaplayıcıları', href: '/klinik/tablolar' }
    ],
    relatedEn: [
      { label: 'All Emergency Psychiatry Protocols', href: '/en/clinical/emergency' },
      { label: 'Clinical Assessment (MSE)', href: '/en/clinical/assessment' },
      { label: 'QTc & CYP450 Calculators', href: '/en/clinical/calculators' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Acil Kategori', value: e.category },
        { label: 'Öncelik Düzeyi', value: e.urgencyLevel }
      ],
      editorialNote:
        'Acil psikiyatri protokolleri hastane ve acil servis koşullarında hekim klinik değerlendirmesini desteklemek içindir; bireysel acil müdahale daima ABCDE stabilizasyonu ile başlar.',
      warnings: e.contraindicationsAndTraps?.length
        ? [{ title: 'Kontrendikasyonlar ve Kritik Klinik Tuzaklar', items: e.contraindicationsAndTraps }]
        : undefined,
      sections: [
        { heading: 'Tanısal Çerçeve ve Triyaj Ölçütleri', listType: 'ul', items: e.diagnosticCriteria },
        {
          heading: 'Birinci Basamak Acil Yönetim Adımları',
          definitionList: e.firstLineManagement.map((step) => ({
            term: step.step,
            description: step.cautionNote ? `${step.action} Uyarı: ${step.cautionNote}` : step.action
          }))
        },
        { heading: 'Klinik ve Laboratuvar İzlem Parametreleri', listType: 'ul', items: e.monitoringParameters }
      ],
      tables: e.pharmacotherapyDosing?.length
        ? [
            {
              caption: 'Acil Farmakoterapi Doz ve Güvenlik Özeti',
              headers: ['Ajan', 'Yol', 'Doz Aralığı', 'Klinik Not'],
              rows: e.pharmacotherapyDosing.map((d) => [d.drug, d.route, d.dose, d.pearl])
            }
          ]
        : undefined,
      citations: emCitations
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Emergency Protocol', value: enEm?.title || e.id },
        { label: 'Urgency Tier', value: 'High-Priority Acute Clinical Protocol' }
      ],
      editorialNote:
        'Emergency psychiatry protocols support hospital and emergency-department clinicians; immediate stabilization begins with ABCDE, vital signs, oxygen saturation, and point-of-care glucose.',
      sections: [
        {
          heading: 'Acute Clinical Approach & Safety Framework',
          paragraphs: [
            enEm?.desc || 'Structured emergency triage and stabilization protocol.',
            'Clinicians should systematically exclude reversible medical, metabolic, infectious, and toxicological emergencies while applying non-pharmacologic de-escalation, minimum effective pharmacotherapy where indicated, and continuous physiological monitoring.'
          ],
          listType: 'ul',
          items: [
            'Prioritize airway, breathing, circulation, vital signs, pulse oximetry, and rapid glucose check',
            'Review concomitant medications, substance/alcohol history, QTc risk, and organ impairment',
            'Verify local emergency department dosing protocols and regulatory labeling (FDA/EMA/MHRA/TITCK)'
          ]
        }
      ],
      citations: [
        'NICE Guideline NG225 & NG103 Emergency Mental Health Guidance',
        'British Association for Psychopharmacology (BAP) Consensus Guidelines',
        'Project BETA / ASAM / EXTRIP Acute Clinical Consensus References'
      ]
    }
  });
}

// 14. All 8 Special Areas
for (const sp of SPECIAL_AREAS_DATA) {
  const enSp = ENGLISH_SPECIAL_AREA_META[sp.id];
  const enArea = SPECIAL_AREAS_DATA_EN.find((item) => item.id === sp.id);
  const enPrinciples = enArea?.corePrinciples || [
    'Subspecialty organic differential diagnosis and organ-function screening',
    'Individualized benefit-risk assessment and minimum effective dosing',
    'Cross-specialty clinical coordination and structured safety monitoring'
  ];
  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'special_areas', targetId: sp.id },
    cluster: 'clinical_special_area',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.8',
    changefreq: 'monthly',
    h1Tr: sp.title,
    h1En: enSp?.title || sp.title,
    leadTr: sp.summary,
    leadEn: enArea?.summary || enSp?.desc || sp.summary,
    bulletsTr: (sp.corePrinciples || []).slice(0, 4),
    bulletsEn: enPrinciples.slice(0, 4),
    relatedTr: [
      { label: 'Tüm Özel Klinik Alanlar', href: '/klinik/ozel-alanlar' },
      { label: 'Reçeteleme Asistanı', href: '/receteleme-asistani' },
      { label: 'MedPsych Nexus (Sistemik Tıp)', href: '/klinik/sistemik-tip' }
    ],
    relatedEn: [
      { label: 'All Special Populations', href: '/en/clinical/special-areas' },
      { label: 'Prescribing Assistant', href: '/en/prescribing-assistant' },
      { label: 'MedPsych Nexus (Systemic Medicine)', href: '/en/clinical/systemic-medicine' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Özel Alan', value: sp.category },
        { label: 'Referans Çerçeve', value: sp.legalOrProtocolReference }
      ],
      editorialNote:
        'Özel popülasyonlarda farmakokinetik değişiklikler, teratojenik/perinatal riskler, antikolinerjik yük ve yasal mevzuat yerel kılavuzlarla birlikte değerlendirilmelidir.',
      sections: [
        { heading: 'Temel Klinik İlkeler', listType: 'ul', items: sp.corePrinciples },
        { heading: 'Yüksek Verimli Klinik İnciler', listType: 'ul', items: sp.highYieldPearls }
      ],
      tables: sp.clinicalMatrix?.length
        ? [
            {
              caption: 'Klinik Karar Matrisi',
              headers: ['Klinik Durum', 'Özellikler', 'Klinik Yaklaşım'],
              rows: sp.clinicalMatrix.map((row) => [row.label, row.description, row.recommendation])
            }
          ]
        : undefined,
      citations: [sp.legalOrProtocolReference]
    },
    semanticEn: {
      summaryMeta: [
        { label: 'Subspecialty Focus', value: enSp?.title || enArea?.title || sp.id },
        { label: 'Clinical Basis', value: enArea?.legalOrProtocolReference || sp.legalOrProtocolReference.replace(/[çğıöşüÇĞİÖŞÜ]/g, '') || 'International Clinical Consensus' }
      ],
      editorialNote:
        'Subspecialty psychiatric care requires heightened vigilance for altered pharmacokinetics, organ dysfunction, drug-disease interactions, and reproductive or developmental safety.',
      sections: [
        {
          heading: 'Core Clinical Principles',
          paragraphs: [enArea?.summary || enSp?.desc || 'Subspecialty clinical psychiatry guidance.'],
          listType: 'ul',
          items: enPrinciples
        },
        ...(enArea?.highYieldPearls?.length
          ? [
              {
                heading: 'High-Yield Clinical Pearls',
                listType: 'ul' as const,
                items: enArea.highYieldPearls
              }
            ]
          : [])
      ],
      tables: enArea?.clinicalMatrix?.length
        ? [
            {
              caption: 'Clinical Condition Matrix & Evidence-Based Recommendations',
              headers: ['Clinical Condition', 'Features', 'Recommendation & Protocol'],
              rows: enArea.clinicalMatrix.map((row) => [row.label, row.description, row.recommendation])
            }
          ]
        : undefined,
      citations: [
        enArea?.legalOrProtocolReference || 'International Clinical Consensus',
        'Maudsley Prescribing Guidelines (14th Ed.)'
      ]
    }
  });
}

// Materialize all indexable TR + EN and noIndex route entries
const indexableRoutesByPath: Record<string, SerializedSeoRoute> = {};
const noIndexRoutesByPath: Record<string, SerializedSeoRoute> = {};
const trIndexableList: SerializedSeoRoute[] = [];
const enIndexableList: SerializedSeoRoute[] = [];

for (const spec of routeSpecs) {
  for (const lang of ['tr', 'en'] as const) {
    const state: RouteState = { ...spec.routeBase, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    const seo = getSeoMetadataForRoute(state);

    // Fix patient condition TR H1 to clean Turkish title
    const h1 =
      lang === 'tr' && spec.cluster === 'patient_condition'
        ? seo.title.replace(/\s*\|\s*TRPsikiyatri\s*$/i, '')
        : lang === 'en'
          ? spec.h1En
          : spec.h1Tr;

    const semanticPayload = lang === 'en' ? spec.semanticEn : spec.semanticTr;
    const isNoIndex = Boolean(seo.noIndex || spec.forceNoIndex);

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: spec.cluster,
      audience: spec.audience,
      intent: spec.intent,
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: isNoIndex,
      priority: spec.priority,
      changefreq: spec.changefreq,
      alternateUrls: seo.alternateUrls,
      h1,
      lead: lang === 'en' ? spec.leadEn : spec.leadTr,
      bullets: lang === 'en' ? spec.bulletsEn : spec.bulletsTr,
      ...(semanticPayload || {}),
      relatedLinks: lang === 'en' ? spec.relatedEn : spec.relatedTr,
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: isNoIndex ? undefined : seo.dateModified,
      jsonLd: isNoIndex ? undefined : seo.jsonLd
    };

    if (!entry.noIndex) {
      indexableRoutesByPath[routePath] = entry;
      if (lang === 'tr') trIndexableList.push(entry);
      else enIndexableList.push(entry);
    } else {
      noIndexRoutesByPath[routePath] = entry;
    }
  }
}

// Materialize reference-only scales, patient guides, sexuality & psychology topics, and clinical medicine expansion routes as full indexable pages
for (const s of disabledScales) {
  for (const lang of ['tr', 'en'] as const) {
    const state: RouteState = { portal: 'professional', section: 'scales', targetId: s.id, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const loc = getLocalizedScale(s, lang);
    const enCode = ENGLISH_SCALE_CODES[s.id] || s.code;
    const enTitle = ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name;
    const semanticPayload = buildScaleSemanticPayload(s, lang);
    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'disabled_scale_reference',
      audience: 'clinician',
      intent: 'clinical_tool_usage',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.7',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? `${enCode} — ${enTitle}` : `${s.code} — ${s.name}`,
      lead: loc.description || seo.description,
      bullets:
        lang === 'en'
          ? [
              `Category: ${loc.category}`,
              `Administration: ${loc.administrationType} (${s.officialItemCount} official items)`,
              'Reference metadata & cutoff guide (scoring disabled to protect copyright/psychometric integrity)'
            ]
          : [
              `Kategori: ${s.category}`,
              `Uygulama: ${s.administrationType} (${s.officialItemCount} resmî madde)`,
              'Klinik referans & kesme değeri özeti (telif/tam form koruması nedeniyle puanlama kapalıdır)'
            ],
      ...semanticPayload,
      relatedLinks:
        lang === 'en'
          ? [
              { label: 'Validated Active Clinical Scales', href: '/en/clinical/scales' },
              { label: 'Clinical Assessment (MSE)', href: '/en/clinical/assessment' },
              { label: 'DSM-5-TR / ICD-11 Clinical Disorders', href: '/en/clinical/disorders' },
              { label: 'MedCalc Hub', href: '/en/clinical/medcalc' }
            ]
          : [
              { label: 'Valide Aktif Klinik Ölçekler', href: '/klinik/olcekler' },
              { label: 'Klinik Değerlendirme (MSE)', href: '/klinik/degerlendirme' },
              { label: 'DSM-5-TR / ICD-11 Klinik Tanılar', href: '/klinik/tanilar' },
              { label: 'MedCalc Hub', href: '/klinik/hesaplayicilar' }
            ],
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

for (const draft of DRAFT_PATIENT_GUIDES) {
  const enGuide = ENGLISH_DISORDER_GUIDES[draft.enGuideKey as keyof typeof ENGLISH_DISORDER_GUIDES];
  const trGuide = DISORDERS_PATIENT_DATA[draft.enGuideKey as DisorderKey];
  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? draft.enSlug : draft.trSlug;
    const state: RouteState = { portal: 'patient', targetId: slug, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);

    const semanticPayload = buildPatientGuideSemanticPayload(
      draft.enGuideKey,
      lang,
      draft.trSeoDesc,
      draft.trKeywords
    );

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'draft_patient_condition',
      audience: 'public',
      intent: 'patient_education',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.75',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: seo.title.replace(/\s*\|\s*TRPsikiyatri\s*$/i, ''),
      lead: lang === 'en' ? enGuide?.warmIntro || seo.description : trGuide?.warmIntro || draft.trSeoDesc,
      bullets:
        lang === 'en'
          ? (enGuide?.symptomsEmotions || []).slice(0, 3)
          : (trGuide?.symptomsEmotions || draft.trKeywords).slice(0, 3),
      ...semanticPayload,
      relatedLinks: buildPatientConditionRelatedLinks(
        draft.enGuideKey,
        lang,
        lang === 'en'
          ? [
              { label: 'Mental Health Conditions', href: '/en/everyone/conditions' },
              { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' },
              { label: 'Medications FAQ', href: '/en/everyone/medications-faq' }
            ]
          : [
              { label: 'Ruh Sağlığı Durumları', href: '/bireysel/hastaliklar' },
              { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' },
              { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' }
            ]
      ),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

for (const topic of SEXUAL_HEALTH_TOPICS) {
  const mod = SEXUAL_HEALTH_MODULES.find((m) => m.id === topic.moduleId);
  const isPendingOrDevelopingTopic =
    topic.clinicalReviewStatus !== 'physician_reviewed' || topic.contentStatus !== 'substantive';
  if (!isPendingOrDevelopingTopic) continue;

  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? topic.enSlug : topic.trSlug;
    const state: RouteState = { portal: 'sexual_health', targetId: slug, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const modPath = mod
      ? lang === 'en'
        ? `/en/sexuality-and-psychology/module/${mod.enSlug}`
        : `/cinsellik-ve-psikoloji/modul/${mod.trSlug}`
      : lang === 'en'
        ? '/en/sexuality-and-psychology'
        : '/cinsellik-ve-psikoloji';

    const semanticPayload: SemanticRoutePayload =
      lang === 'en'
        ? {
            summaryMeta: [
              { label: 'Module', value: mod ? `${mod.number} · ${mod.titleEn}` : 'Sexuality & Psychology' },
              { label: 'Editorial Status', value: 'Educational Reference (In Clinical Review Queue)' }
            ],
            editorialNote:
              topic.contentStatus === 'developing'
                ? 'This topic is undergoing further evidence-based development for educational use.'
                : 'Evidence-based clinical sexual medicine and psychosexual educational reference.',
            sections: [
              {
                heading: topic.titleEn,
                paragraphs: topic.paragraphsEn,
                ...(topic.bulletsEn?.length ? { listType: 'ul' as const, items: topic.bulletsEn } : {})
              },
              ...(topic.sectionsEn || []).map((sec) => ({
                heading: sec.heading,
                paragraphs: sec.paragraphs
              })),
              ...(topic.limitationsEn?.length
                ? [
                    {
                      heading: 'Clinical Boundaries',
                      listType: 'ul' as const,
                      items: topic.limitationsEn
                    }
                  ]
                : [])
            ],
            ...(topic.table
              ? {
                  tables: [
                    {
                      caption: topic.table.captionEn,
                      headers: topic.table.headersEn,
                      rows: topic.table.rowsEn
                    }
                  ]
                }
              : {}),
            citations: topic.references
              .map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationEn)
              .filter(Boolean)
          }
        : {
            summaryMeta: [
              { label: 'Modül', value: mod ? `${mod.number} · ${mod.titleTr}` : 'Cinsellik & Psikoloji' },
              { label: 'Editöryal Durum', value: 'Eğitsel Referans (Klinik İnceleme Sürecinde)' }
            ],
            editorialNote:
              topic.contentStatus === 'developing'
                ? 'Bu konu bilimsel kaynaklar doğrultusunda geliştirilmektedir.'
                : 'Cinsel tıp ve psikoseksüel sağlık alanında bilimsel başvuru içeriği.',
            sections: [
              {
                heading: topic.titleTr,
                paragraphs: topic.paragraphsTr,
                ...(topic.bulletsTr?.length ? { listType: 'ul' as const, items: topic.bulletsTr } : {})
              },
              ...(topic.sectionsTr || []).map((sec) => ({
                heading: sec.heading,
                paragraphs: sec.paragraphs
              })),
              ...(topic.limitationsTr?.length
                ? [
                    {
                      heading: 'Klinik Sınırlar',
                      listType: 'ul' as const,
                      items: topic.limitationsTr
                    }
                  ]
                : [])
            ],
            ...(topic.table
              ? {
                  tables: [
                    {
                      caption: topic.table.captionTr,
                      headers: topic.table.headersTr,
                      rows: topic.table.rowsTr
                    }
                  ]
                }
              : {}),
            citations: topic.references
              .map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationTr)
              .filter(Boolean)
          };

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'sexual_health_topic_pending',
      audience: 'both',
      intent: 'patient_education',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.7',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? `${topic.titleEn} — Sexuality & Psychology` : `${topic.titleTr} — Cinsellik & Psikoloji`,
      lead: (lang === 'en' ? topic.paragraphsEn[0] : topic.paragraphsTr[0]) || seo.description,
      bullets: (lang === 'en' ? topic.bulletsEn : topic.bulletsTr) || [],
      ...semanticPayload,
      relatedLinks: (() => {
        const modTopics = SEXUAL_HEALTH_TOPICS.filter((t) => t.moduleId === topic.moduleId);
        const tIdx = modTopics.findIndex((t) => t.id === topic.id);
        const prevTopic = modTopics.length > 1 ? modTopics[(tIdx - 1 + modTopics.length) % modTopics.length] : undefined;
        const nextTopic = modTopics.length > 1 ? modTopics[(tIdx + 1) % modTopics.length] : undefined;
        if (lang === 'en') {
          return dedupeLinks([
            ...(mod ? [{ label: `${mod.number} · ${mod.titleEn}`, href: modPath }] : []),
            { label: 'Sexuality & Psychology', href: '/en/sexuality-and-psychology' },
            ...(prevTopic && prevTopic.id !== topic.id
              ? [{ label: prevTopic.titleEn, href: getRoutePath('sexual_health', undefined, prevTopic.enSlug, 'en') }]
              : []),
            ...(nextTopic && nextTopic.id !== topic.id
              ? [{ label: nextTopic.titleEn, href: getRoutePath('sexual_health', undefined, nextTopic.enSlug, 'en') }]
              : []),
            { label: 'Psychiatric Side Effects Atlas', href: '/en/psychiatric-side-effects-of-medications' },
            { label: 'Perinatal & Pregnancy Psychiatry', href: '/en/clinical/special-areas/perinatal-pregnancy' }
          ]).slice(0, 5);
        }
        return dedupeLinks([
          ...(mod ? [{ label: `${mod.number} · ${mod.titleTr}`, href: modPath }] : []),
          { label: 'Cinsellik & Psikoloji', href: '/cinsellik-ve-psikoloji' },
          ...(prevTopic && prevTopic.id !== topic.id
            ? [{ label: prevTopic.titleTr, href: getRoutePath('sexual_health', undefined, prevTopic.trSlug, 'tr') }]
            : []),
          ...(nextTopic && nextTopic.id !== topic.id
            ? [{ label: nextTopic.titleTr, href: getRoutePath('sexual_health', undefined, nextTopic.trSlug, 'tr') }]
            : []),
          { label: 'İlaçların Psikiyatrik Yan Etkileri Atlası', href: '/ilaclarin-psikiyatrik-yan-etkileri' },
          { label: 'Perinatal & Gebelik Psikiyatrisi', href: '/klinik/ozel-alanlar/perinatal-pregnancy' }
        ]).slice(0, 5);
      })(),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

// Clinical Medicine Expansion V1.0 (MedCalc Hub + LabAtlas + MedPsych Nexus)
const expansionHubConfigs: Array<{
  portal: 'medcalc_hub' | 'lab_atlas' | 'medpsych_nexus';
  cluster: string;
  trTitle: string;
  enTitle: string;
  trLead: string;
  enLead: string;
}> = [
  {
    portal: 'medcalc_hub',
    cluster: 'clinical_medcalc_pending',
    trTitle: 'MedCalc Hub — Multidisipliner Klinik Hesaplayıcılar',
    enTitle: 'MedCalc Hub — Multidisciplinary Clinical Calculators',
    trLead: 'Nefroloji, hepatoloji, kardiyometabolik tıp, elektrolitler ve önleyici hekimlik için klinik hesaplama araçları.',
    enLead: 'Multidisciplinary renal, hepatic, cardiovascular, metabolic, electrolyte, and preventive clinical calculators.'
  },
  {
    portal: 'lab_atlas',
    cluster: 'clinical_lab_atlas_pending',
    trTitle: 'LabAtlas — Klinik Laboratuvar & TDM Referans Atlası',
    enTitle: 'LabAtlas — Clinical Laboratory & TDM Reference Atlas',
    trLead: 'Referans aralıkları, tanısal eşikler, terapötik ilaç izlemi hedefleri ve kritik değerleri ayıran klinik laboratuvar atlası.',
    enLead: 'Bilingual laboratory reference separating physiological intervals, diagnostic thresholds, therapeutic targets, and critical alerts.'
  },
  {
    portal: 'medpsych_nexus',
    cluster: 'clinical_medpsych_nexus_pending',
    trTitle: 'MedPsych Nexus — Sistemik Tıp & Psikiyatri Kesişimi',
    enTitle: 'MedPsych Nexus — Systemic Medicine & Psychiatry Nexus',
    trLead: 'Endokrin, kardiyovasküler, renal/hepatik, nörolojik ve hematolojik durumların psikiyatrik yansımaları ve psikofarmakoloji güvenliği.',
    enLead: 'Clinical interface between systemic medical conditions and psychiatry with evidence-relationship grading.'
  }
];

for (const hub of expansionHubConfigs) {
  for (const lang of ['tr', 'en'] as const) {
    const state: RouteState = { portal: hub.portal, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);

    const childLinks: PrerenderLink[] =
      hub.portal === 'medcalc_hub'
        ? MEDCALC_META_ITEMS.map((c) => ({
            label: lang === 'en' ? c.titleEn : c.titleTr,
            href: getRoutePath('medcalc_hub', undefined, lang === 'en' ? c.enSlug : c.trSlug, lang)
          }))
        : hub.portal === 'lab_atlas'
          ? LAB_ATLAS_META_ITEMS.map((l) => ({
              label: lang === 'en' ? l.nameEn : l.nameTr,
              href: getRoutePath('lab_atlas', undefined, lang === 'en' ? l.enSlug : l.trSlug, lang)
            }))
          : MEDPSYCH_META_ITEMS.map((t) => ({
              label: lang === 'en' ? t.titleEn : t.titleTr,
              href: getRoutePath('medpsych_nexus', undefined, lang === 'en' ? t.enSlug : t.trSlug, lang)
            }));

    const hubTables: SemanticTableBlock[] =
      hub.portal === 'medcalc_hub'
        ? [
            {
              caption:
                lang === 'en'
                  ? `MedCalc Hub Directory (${MEDCALC_META_ITEMS.length} Clinical Calculators)`
                  : `MedCalc Hub Dizini (${MEDCALC_META_ITEMS.length} Klinik Hesaplayıcı)`,
              headers: lang === 'en' ? ['Calculator', 'Scope'] : ['Hesaplayıcı', 'Klinik Kapsam'],
              rows: MEDCALC_META_ITEMS.map((c) => [
                lang === 'en' ? c.titleEn : c.titleTr,
                lang === 'en' ? c.shortDescEn : c.shortDescTr
              ])
            }
          ]
        : hub.portal === 'lab_atlas'
          ? [
              {
                caption:
                  lang === 'en'
                    ? `LabAtlas Directory (${LAB_ATLAS_META_ITEMS.length} Laboratory Markers)`
                    : `LabAtlas Dizini (${LAB_ATLAS_META_ITEMS.length} Laboratuvar Parametresi)`,
                headers: lang === 'en' ? ['Marker', 'Clinical Summary'] : ['Parametre', 'Klinik Özet'],
                rows: LAB_ATLAS_META_ITEMS.map((l) => [
                  lang === 'en' ? l.nameEn : l.nameTr,
                  lang === 'en' ? l.shortSummaryEn : l.shortSummaryTr
                ])
              }
            ]
          : [
              {
                caption:
                  lang === 'en'
                    ? `MedPsych Nexus Directory (${MEDPSYCH_META_ITEMS.length} Systemic Topics)`
                    : `MedPsych Nexus Dizini (${MEDPSYCH_META_ITEMS.length} Sistemik Tıp Konusu)`,
                headers: lang === 'en' ? ['Condition / Topic', 'Psychiatric Interface'] : ['Hastalık / Konu', 'Psikiyatrik Kesişim'],
                rows: MEDPSYCH_META_ITEMS.map((t) => [
                  lang === 'en' ? t.titleEn : t.titleTr,
                  lang === 'en' ? t.shortSummaryEn : t.shortSummaryTr
                ])
              }
            ];

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: hub.cluster,
      audience: 'clinician',
      intent: 'clinical_tool_usage',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.85',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? hub.enTitle : hub.trTitle,
      lead: lang === 'en' ? hub.enLead : hub.trLead,
      bullets:
        lang === 'en'
          ? [
              'Bilingual physician-oriented clinical reference across internal medicine and psychiatry',
              'Structured cross-links to medication monographs, QTc/CYP450 tables, and clinical scales'
            ]
          : [
              'Dahili tıp ve psikiyatri kesişiminde iki dilli hekim odaklı klinik başvuru',
              'İlaç monografları, QTc/CYP450 tabloları ve klinik ölçeklerle çapraz bağlantılar'
            ],
      editorialNote:
        lang === 'en'
          ? 'Educational clinical decision-support reference; verify local institutional protocols and patient-specific labs.'
          : 'Sağlık profesyonelleri için eğitici klinik karar desteği başvurusu; yerel kurum protokollerini ve hasta laboratuvarlarını doğrulayın.',
      tables: hubTables,
      relatedLinks: dedupeLinks([
        ...(lang === 'en'
          ? [
              { label: 'Clinical Portal', href: '/en/clinical' },
              { label: 'MedCalc Hub (20 Calculators)', href: '/en/clinical/medcalc' },
              { label: 'LabAtlas (50 Parameters)', href: '/en/clinical/laboratory' },
              { label: 'MedPsych Nexus (40 Topics)', href: '/en/clinical/systemic-medicine' },
              { label: 'Prescribing Assistant', href: '/en/prescribing-assistant' }
            ]
          : [
              { label: 'Klinik Portal', href: '/klinik' },
              { label: 'MedCalc Hub (20 Hesaplayıcı)', href: '/klinik/hesaplayicilar' },
              { label: 'LabAtlas (50 Parametre)', href: '/klinik/laboratuvar' },
              { label: 'MedPsych Nexus (40 Konu)', href: '/klinik/sistemik-tip' },
              { label: 'Reçeteleme Asistanı', href: '/receteleme-asistani' }
            ]),
        ...childLinks
      ]),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

for (const calc of MEDCALC_META_ITEMS) {
  const detail = MEDCALC_DETAILS_BY_ID[calc.id];
  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? calc.enSlug : calc.trSlug;
    const state: RouteState = { portal: 'medcalc_hub', targetId: slug, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const connLinks: PrerenderLink[] = (detail?.connections || []).slice(0, 4).map((c) => ({
      label: getConnectionLabel(c, lang),
      href: getConnectionHref(c, lang)
    }));
    const sections: SemanticSectionBlock[] = detail
      ? [
          {
            heading: lang === 'en' ? 'Formula & Clinical Methodology' : 'Formül ve Klinik Metodoloji',
            definitionList: [
              { term: lang === 'en' ? 'Formula' : 'Formül', description: lang === 'en' ? detail.formulaEn : detail.formulaTr },
              { term: lang === 'en' ? 'Methodology' : 'Metodoloji', description: lang === 'en' ? detail.methodologyEn : detail.methodologyTr },
              { term: lang === 'en' ? 'Psychiatry & Psychopharmacology Context' : 'Psikiyatri ve Psikofarmakoloji Bağlamı', description: lang === 'en' ? detail.psychiatryRelevanceEn : detail.psychiatryRelevanceTr }
            ]
          },
          ...((lang === 'en' ? detail.limitationsEn : detail.limitationsTr).length > 0
            ? [
                {
                  heading: lang === 'en' ? 'Clinical Limitations & Safety Caveats' : 'Klinik Sınırlılıklar ve Güvenlik Uyarıları',
                  listType: 'ul' as const,
                  items: lang === 'en' ? detail.limitationsEn : detail.limitationsTr
                }
              ]
            : [])
        ]
      : [];
    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'clinical_medcalc_pending',
      audience: 'clinician',
      intent: 'clinical_tool_usage',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.75',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? calc.titleEn : calc.titleTr,
      lead: lang === 'en' ? calc.shortDescEn : calc.shortDescTr,
      bullets: lang === 'en' ? calc.keywordsEn : calc.keywordsTr,
      editorialNote:
        lang === 'en'
          ? 'Client-side clinical calculator; verify formula applicability against patient clinical context (pending formal physician sign-off).'
          : 'İstemci tarafında çalışan klinik hesaplayıcı; formül uygunluğunu hastanın klinik bağlamında doğrulayın (hekim inceleme kuyruğunda).',
      sections: sections.length > 0 ? sections : undefined,
      citations: detail?.references?.length ? detail.references : undefined,
      relatedLinks: dedupeLinks(
        lang === 'en'
          ? [{ label: 'MedCalc Hub', href: '/en/clinical/medcalc' }, ...connLinks]
          : [{ label: 'MedCalc Hub', href: '/klinik/hesaplayicilar' }, ...connLinks]
      ),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

for (const lab of LAB_ATLAS_META_ITEMS) {
  const detail = LAB_ATLAS_BY_ID[lab.id];
  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? lab.enSlug : lab.trSlug;
    const state: RouteState = { portal: 'lab_atlas', targetId: slug, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const connLinks: PrerenderLink[] = (detail?.connections || []).slice(0, 4).map((c) => ({
      label: getConnectionLabel(c, lang),
      href: getConnectionHref(c, lang)
    }));
    const sections: SemanticSectionBlock[] = detail
      ? [
          {
            heading: lang === 'en' ? 'Reference Intervals, Thresholds & Clinical Interpretation' : 'Referans Aralıkları, Eşikler ve Klinik Yorum',
            paragraphs: [
              lang === 'en'
                ? `${lab.nameEn} (${lab.abbreviation}) evaluation for psychiatric differential diagnosis, baseline medical screening, and psychotropic safety monitoring.`
                : `${lab.nameTr} (${lab.abbreviation}) parametresi psikiyatrik ayırıcı tanı, bazal tıbbi tarama ve psikotrop ilaç güvenliği izleminde değerlendirilir.`
            ],
            definitionList: [
              { term: lang === 'en' ? 'Specimen & Units' : 'Örnek ve Birim Dönüşümü', description: `${lang === 'en' ? detail.sampleSpecimenEn : detail.sampleSpecimenTr} — ${lang === 'en' ? detail.unitsAndConversionEn : detail.unitsAndConversionTr}` },
              { term: lang === 'en' ? 'Physiological Reference Intervals' : 'Fizyolojik Referans Aralıkları', description: lang === 'en' ? detail.referenceIntervalsEn : detail.referenceIntervalsTr },
              ...((lang === 'en' ? detail.diagnosticThresholdsEn : detail.diagnosticThresholdsTr)
                ? [{ term: lang === 'en' ? 'Diagnostic Thresholds' : 'Tanısal Eşikler', description: lang === 'en' ? detail.diagnosticThresholdsEn : detail.diagnosticThresholdsTr }]
                : []),
              ...((lang === 'en' ? detail.therapeuticTargetsEn : detail.therapeuticTargetsTr)
                ? [{ term: lang === 'en' ? 'Therapeutic Targets' : 'Terapötik Hedefler', description: lang === 'en' ? detail.therapeuticTargetsEn : detail.therapeuticTargetsTr }]
                : []),
              ...((lang === 'en' ? detail.criticalValuesEn : detail.criticalValuesTr)
                ? [{ term: lang === 'en' ? 'Critical Alerts' : 'Kritik Değerler', description: lang === 'en' ? detail.criticalValuesEn : detail.criticalValuesTr }]
                : []),
              { term: lang === 'en' ? 'Psychiatric & Psychopharmacologic Impact' : 'Psikiyatrik ve Psikofarmakolojik Etki', description: `${lang === 'en' ? detail.psychiatricManifestationsEn : detail.psychiatricManifestationsTr} — ${lang === 'en' ? detail.psychopharmacologyImpactEn : detail.psychopharmacologyImpactTr}` },
              { term: lang === 'en' ? 'Monitoring Schedule' : 'İzlem Sıklığı', description: lang === 'en' ? detail.monitoringFrequencyEn : detail.monitoringFrequencyTr }
            ]
          },
          ...((lang === 'en' ? detail.clinicalPearlsEn : detail.clinicalPearlsTr)?.length
            ? [
                {
                  heading: lang === 'en' ? 'Clinical Pearls & Preanalytical Caveats' : 'Klinik İpuçları ve Preanalitik Notlar',
                  listType: 'ul' as const,
                  items: [
                    ...(lang === 'en' ? detail.clinicalPearlsEn : detail.clinicalPearlsTr),
                    ...(lang === 'en' ? detail.preanalyticalFactorsEn : detail.preanalyticalFactorsTr).slice(0, 2)
                  ]
                }
              ]
            : [])
        ]
      : [
          {
            heading: lang === 'en' ? 'Clinical Psychiatric Laboratory Overview' : 'Psikiyatrik Laboratuvar Klinik Özeti',
            paragraphs: [
              lang === 'en'
                ? `${lab.nameEn} (${lab.abbreviation}) is assessed in psychiatric care to rule out systemic, metabolic, hepatic, renal, endocrine, or hematologic contributors to neuropsychiatric symptoms and monitor psychotropic pharmacotherapy.`
                : `${lab.nameTr} (${lab.abbreviation}) testi psikiyatri pratiğinde nöropsikiyatrik belirtilerin sistemik, metabolik, hepatik, renal, endokrin veya hematolojik nedenlerini dışlamak ve psikotrop güvenliğini izlemek amacıyla kullanılır.`
            ]
          }
        ];
    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'clinical_lab_atlas_pending',
      audience: 'clinician',
      intent: 'clinical_tool_usage',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.75',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? lab.nameEn : lab.nameTr,
      lead: lang === 'en' ? lab.shortSummaryEn : lab.shortSummaryTr,
      bullets: lang === 'en' ? lab.aliasesEn : lab.aliasesTr,
      editorialNote:
        lang === 'en'
          ? 'Clinical laboratory reference; interpret alongside local assay methodology and patient age/sex reference intervals.'
          : 'Klinik laboratuvar başvurusu; yerel analiz yöntemi ve yaş/cinsiyet referans aralıklarıyla birlikte yorumlayın.',
      sections: sections.length > 0 ? sections : undefined,
      citations: detail?.references?.length ? detail.references : undefined,
      relatedLinks: dedupeLinks(
        lang === 'en'
          ? [{ label: 'LabAtlas', href: '/en/clinical/laboratory' }, ...connLinks]
          : [{ label: 'LabAtlas', href: '/klinik/laboratuvar' }, ...connLinks]
      ),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

for (const topic of MEDPSYCH_META_ITEMS) {
  const detail = MEDPSYCH_BY_ID[topic.id];
  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? topic.enSlug : topic.trSlug;
    const state: RouteState = { portal: 'medpsych_nexus', targetId: slug, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const connLinks: PrerenderLink[] = (detail?.connections || []).slice(0, 4).map((c) => ({
      label: getConnectionLabel(c, lang),
      href: getConnectionHref(c, lang)
    }));
    const sections: SemanticSectionBlock[] = detail
      ? [
          {
            heading: lang === 'en' ? 'Clinical Definition & Psychiatric Presentation' : 'Klinik Tanım ve Psikiyatrik Sunum',
            paragraphs: [
              lang === 'en' ? detail.definitionEn : detail.definitionTr,
              lang === 'en' ? detail.psychiatricPresentationEn : detail.psychiatricPresentationTr
            ],
            listType: 'ul' as const,
            items: (lang === 'en' ? detail.organicDifferentialsEn : detail.organicDifferentialsTr).slice(0, 4)
          },
          {
            heading: lang === 'en' ? 'Organic Differentials, Workup & Psychopharmacology' : 'Organik Ayırıcı Tanı, Tetkik ve Psikofarmakoloji',
            definitionList: [
              { term: lang === 'en' ? 'Evidence Summary' : 'Kanıt Özeti', description: lang === 'en' ? detail.evidenceSummaryEn : detail.evidenceSummaryTr },
              { term: lang === 'en' ? 'Recommended Workup' : 'Önerilen Tetkikler', description: (lang === 'en' ? detail.recommendedWorkupEn : detail.recommendedWorkupTr).slice(0, 4).join(' · ') },
              { term: lang === 'en' ? 'Psychopharmacology Considerations' : 'Psikofarmakoloji Dikkat Noktaları', description: lang === 'en' ? detail.psychopharmacologyConsiderationsEn : detail.psychopharmacologyConsiderationsTr }
            ]
          }
        ]
      : [];
    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'clinical_medpsych_nexus_pending',
      audience: 'clinician',
      intent: 'clinical_tool_usage',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.75',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? topic.titleEn : topic.titleTr,
      lead: lang === 'en' ? topic.shortSummaryEn : topic.shortSummaryTr,
      bullets: lang === 'en' ? topic.keywordsEn : topic.keywordsTr,
      editorialNote:
        lang === 'en'
          ? 'Consultation-liaison educational reference; verify clinical workup and drug-disease interactions in patient context.'
          : 'Konsültasyon-liyezon eğitici başvurusu; klinik tetkik ve ilaç-hastalık etkileşimlerini hasta bağlamında doğrulayın.',
      sections: sections.length > 0 ? sections : undefined,
      citations: detail?.references?.length ? detail.references : undefined,
      relatedLinks: dedupeLinks(
        lang === 'en'
          ? [{ label: 'MedPsych Nexus', href: '/en/clinical/systemic-medicine' }, ...connLinks]
          : [{ label: 'MedPsych Nexus', href: '/klinik/sistemik-tip' }, ...connLinks]
      ),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

// Psychiatric Adverse Effects Atlas (1 Hub + 24 Articles in TR & EN = 50 indexable routes)
for (const lang of ['tr', 'en'] as const) {
  const hubState: RouteState = { portal: 'adverse_effects', lang };
  const hubPath = getRoutePath(hubState.portal, hubState.section, hubState.targetId, lang);
  if (!indexableRoutesByPath[hubPath]) {
    const hubSeo = getSeoMetadataForRoute(hubState);
    const articleCount = PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length;
    const articleLinks: PrerenderLink[] = PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.map((art) => ({
      label: lang === 'en' ? art.titleEN : art.titleTR,
      href: lang === 'en' ? art.canonicalPathEN : art.canonicalPathTR
    }));
    const hubEntry: SerializedSeoRoute = {
      path: hubPath,
      lang,
      cluster: 'adverse_effects_atlas_pending',
      audience: 'both',
      intent: 'clinical_tool_usage',
      title: hubSeo.title,
      description: hubSeo.description,
      canonicalUrl: hubSeo.canonicalUrl,
      ogType: hubSeo.ogType,
      ogLocale: hubSeo.ogLocale,
      noIndex: false,
      priority: '0.8',
      changefreq: 'monthly',
      alternateUrls: hubSeo.alternateUrls,
      h1:
        lang === 'en'
          ? 'Psychiatric Side Effects of Non-Psychiatric & Systemic Medications'
          : 'İlaçların Psikiyatrik Yan Etkileri ve Güvenlik Kanıt Atlası',
      lead:
        lang === 'en'
          ? `${articleCount} outcome-specific bilingual evidence reviews evaluating depression, anxiety, mania, psychosis and suicidality across metabolic, dermatologic, respiratory, steroid, anti-infective, hormonal, cardiovascular, urologic and neurologic medicines.`
          : `Metabolik, dermatolojik, solunum, kortikosteroid, antienfektif, hormonal, kardiyovasküler, ürolojik ve nörolojik ilaçlarda depresyon, anksiyete, mani, psikoz ve intihar düşüncesi kanıtlarını sonlanım düzeyinde inceleyen ${articleCount} yapılandırılmış rehber.`,
      bullets: PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.map((art) =>
        lang === 'en' ? art.titleEN : art.titleTR
      ),
      editorialNote:
        lang === 'en'
          ? `Under development · Pending physician review. ${ADVERSE_EFFECTS_EVIDENCE_METHOD.interpretationEN}`
          : `Geliştiriliyor · Hekim incelemesi bekliyor. ${ADVERSE_EFFECTS_EVIDENCE_METHOD.interpretationTR}`,
      sections: [
        {
          heading:
            lang === 'en'
              ? `Outcome-Specific Evidence Reviews (${articleCount} Topics)`
              : `Sonlanım Odaklı Kanıt İncelemeleri (${articleCount} Başlık)`,
          definitionList: PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.map((art) => ({
            term: lang === 'en' ? art.titleEN : art.titleTR,
            description: lang === 'en' ? art.directAnswerEN : art.directAnswerTR
          }))
        }
      ],
      tables: [
        {
          caption:
            lang === 'en'
              ? 'Psychiatric Side Effects Atlas Directory'
              : 'Psikiyatrik Yan Etkiler Atlası Dizini',
          headers:
            lang === 'en'
              ? ['Topic', 'Therapeutic Area', 'Direct Summary']
              : ['Başlık', 'Tedavi Alanı', 'Kanıt Özeti'],
          rows: PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.map((art) => {
            const cat = ADVERSE_EFFECT_CATEGORY_LABELS[art.category];
            return [
              lang === 'en' ? art.titleEN : art.titleTR,
              cat ? (lang === 'en' ? cat.en : cat.tr) : art.category,
              lang === 'en' ? art.directAnswerEN : art.directAnswerTR
            ];
          })
        }
      ],
      relatedLinks: dedupeLinks([
        ...articleLinks,
        {
          label:
            lang === 'en'
              ? 'Clinical Pharmacology & Pharmacovigilance'
              : 'Klinik Farmakoloji & Farmakovijilans',
          href: lang === 'en' ? '/en/medications-hub' : '/ilaclar'
        },
        {
          label: lang === 'en' ? 'Prescribing Assistant' : 'Reçeteleme Asistanı',
          href: lang === 'en' ? '/en/prescribing-assistant' : '/receteleme-asistani'
        },
        {
          label: 'MedPsych Nexus',
          href: lang === 'en' ? '/en/clinical/systemic-medicine' : '/klinik/sistemik-tip'
        }
      ]),
      breadcrumbs: hubSeo.breadcrumbs || [],
      dateModified: hubSeo.dateModified,
      jsonLd: hubSeo.jsonLd
    };
    indexableRoutesByPath[hubPath] = hubEntry;
    if (lang === 'tr') trIndexableList.push(hubEntry);
    else enIndexableList.push(hubEntry);
  }
}

for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? art.slugEN : art.slug;
    const state: RouteState = { portal: 'adverse_effects', targetId: slug, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const coreSections = lang === 'en' ? art.sectionsEN : art.sectionsTR;
    const deepSections = lang === 'en' ? art.deepSectionsEN : art.deepSectionsTR;
    const faqs = lang === 'en' ? art.faqsEN : art.faqsTR;

    const sections: SemanticSectionBlock[] = [
      {
        heading: lang === 'en' ? 'Direct Answer & Clinical Context' : 'Doğrudan Yanıt ve Klinik Bağlam',
        paragraphs: [
          lang === 'en' ? art.directAnswerEN : art.directAnswerTR,
          lang === 'en' ? art.clinicianAbstractEN : art.clinicianAbstractTR
        ]
      },
      ...coreSections.map((s) => ({
        heading: s.heading,
        paragraphs: [s.body]
      })),
      ...deepSections.map((ds) => ({
        heading: ds.heading,
        paragraphs: [ds.body]
      })),
      {
        heading: lang === 'en' ? 'Outcome-Specific Evidence Claims' : 'Sonlanıma Özgü Kanıt İddiaları',
        definitionList: art.claimMap.map((cm) => ({
          term: `${lang === 'en' ? 'Tier' : 'Düzey'} ${cm.evidenceTier} (${mapConfidenceLabel(cm.confidence, lang === 'en')})`,
          description:
            lang === 'en'
              ? cm.claimEN
              : `${cm.claimTR}${cm.limitationsTR ? ` — Kısıtlılık: ${cm.limitationsTR}` : ''}`
        }))
      },
      {
        heading: lang === 'en' ? 'Frequently Asked Clinical Questions' : 'Sık Sorulan Klinik Sorular',
        definitionList: faqs.map((f) => ({
          term: f.question,
          description: f.answer
        }))
      }
    ];

    const citations = art.referenceIds
      .map((id) => {
        const ref = ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL[id];
        if (!ref) return null;
        return `${ref.title} (${ref.year})${ref.pmid ? ` · PMID: ${ref.pmid}` : ''}${ref.doi ? ` · DOI: ${ref.doi}` : ''}`;
      })
      .filter((x): x is string => Boolean(x));

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'adverse_effects_atlas_pending',
      audience: 'both',
      intent: 'clinical_tool_usage',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.78',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? art.titleEN : art.titleTR,
      lead: lang === 'en' ? art.directAnswerEN : art.directAnswerTR,
      bullets: (lang === 'en' ? art.seoKeywordsEN : art.seoKeywordsTR).slice(0, 5),
      editorialNote:
        lang === 'en'
          ? `${art.clinicalSafety.notMedicalAdviceEN} ${art.clinicalSafety.urgentEvaluationEN}`
          : `${art.clinicalSafety.notMedicalAdviceTR} ${art.clinicalSafety.urgentEvaluationTR}`,
      sections,
      citations: citations.length > 0 ? citations : undefined,
      relatedLinks: dedupeLinks([
        {
          label:
            lang === 'en'
              ? 'Clinical Pharmacology & Pharmacovigilance'
              : 'Klinik Farmakoloji & Farmakovijilans',
          href: lang === 'en' ? '/en/medications-hub' : '/ilaclar'
        },
        {
          label: lang === 'en' ? 'Psychiatric Side Effects Atlas' : 'Psikiyatrik Yan Etkiler Atlası',
          href: lang === 'en' ? '/en/psychiatric-side-effects-of-medications' : '/ilaclarin-psikiyatrik-yan-etkileri'
        },
        ...art.relatedMedicationIds.map((medId) => ({
          label: medId,
          href: lang === 'en' ? `/en/clinical/medications/${medId}` : `/klinik/tedaviler/${medId}`
        })),
        {
          label: lang === 'en' ? 'Prescribing Assistant' : 'Reçeteleme Asistanı',
          href: lang === 'en' ? '/en/prescribing-assistant' : '/receteleme-asistani'
        }
      ]),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

// Merak — The Curiosity Lab (Discovery, Crawlable Paginated Archive & 100 Concepts)
for (const lang of ['tr', 'en'] as const) {
  const discoveryState: RouteState = { portal: 'merak', lang };
  const discoveryPath = getRoutePath(discoveryState.portal, discoveryState.section, discoveryState.targetId, lang);
  if (!indexableRoutesByPath[discoveryPath]) {
    const discoverySeo = getSeoMetadataForRoute(discoveryState);
    const spotlightLinks: PrerenderLink[] = MERAK_ENTRIES.slice(0, 6).map((c) => ({
      label: c.name[lang],
      href: getRoutePath('merak', undefined, lang === 'en' ? c.slugEn : c.slugTr, lang)
    }));
    const archivePageLinks: PrerenderLink[] = Array.from({ length: MERAK_ARCHIVE_TOTAL_PAGES }, (_, idx) => {
      const p = idx + 1;
      return {
        label: lang === 'en' ? `Curiosity Archive · Page ${p}` : `Merak Arşivi · Sayfa ${p}`,
        href: getRoutePath('merak', undefined, getMerakArchiveTargetId(p), lang)
      };
    });
    const rare25Links: PrerenderLink[] = RARE25_STANDALONE_CONCEPTS.map((c) => ({
      label: c.name[lang],
      href: getRoutePath('merak', undefined, lang === 'en' ? c.slugEn : c.slugTr, lang)
    }));
    const discoveryEntry: SerializedSeoRoute = {
      path: discoveryPath,
      lang,
      cluster: 'curiosity_merak_pending',
      audience: 'both',
      intent: 'general_informational',
      title: discoverySeo.title,
      description: discoverySeo.description,
      canonicalUrl: discoverySeo.canonicalUrl,
      ogType: discoverySeo.ogType,
      ogLocale: discoverySeo.ogLocale,
      noIndex: false,
      priority: '0.72',
      changefreq: 'monthly',
      alternateUrls: discoverySeo.alternateUrls,
      h1: lang === 'en' ? 'Merak · The Curiosity Lab' : 'Merak · Psikoloji ve Bilim Merakı',
      lead:
        lang === 'en'
          ? `Curated bilingual discovery hub of ${MERAK_ENTRIES.length} rare psychiatric phenomena, cognitive anomalies, and neuropsychiatric constructs linked to ${MERAK_SOURCES.length} academic sources.`
          : `${MERAK_ENTRIES.length} nadir psikiyatrik fenomen, bilişsel anomali ve nöropsikiyatrik kavramı ${MERAK_SOURCES.length} akademik kaynakla sunan keşif alanı.`,
      bullets:
        lang === 'en'
          ? ['100 curated concepts across 10 domains', '62 mapped academic sources', 'Alphabetical bilingual archive (12 per page)']
          : ['10 alanda 100 kavram', '62 eşleştirilmiş akademik kaynak', 'Sayfa başına 12 kavramlı alfabetik arşiv'],
      editorialNote: MERAK_EDITORIAL_NOTE[lang],
      tables: [
        {
          caption: lang === 'en' ? 'Merak Phenomenology Categories' : 'Merak Fenomenoloji Alanları',
          headers: lang === 'en' ? ['Domain', 'Concept Count'] : ['Alan', 'Kavram Sayısı'],
          rows: Object.entries(MERAK_CATEGORIES_MAP).map(([catId, cat]) => [
            cat[lang],
            String(MERAK_ENTRIES.filter((m) => m.categoryId === catId).length)
          ])
        }
      ],
      relatedLinks: dedupeLinks([
        ...archivePageLinks,
        ...spotlightLinks,
        ...rare25Links
      ]),
      breadcrumbs: discoverySeo.breadcrumbs || [],
      dateModified: discoverySeo.dateModified,
      jsonLd: discoverySeo.jsonLd
    };
    indexableRoutesByPath[discoveryPath] = discoveryEntry;
    if (lang === 'tr') trIndexableList.push(discoveryEntry);
    else enIndexableList.push(discoveryEntry);
  }

  const sortedEntries = filterMerakArchiveEntries({ lang });
  for (let page = 1; page <= MERAK_ARCHIVE_TOTAL_PAGES; page++) {
    const archiveTarget = getMerakArchiveTargetId(page);
    const archiveState: RouteState = { portal: 'merak', targetId: archiveTarget, lang };
    const archivePath = getRoutePath(archiveState.portal, archiveState.section, archiveState.targetId, lang);
    if (indexableRoutesByPath[archivePath]) continue;
    const archiveSeo = getSeoMetadataForRoute(archiveState);
    const startIdx = (page - 1) * MERAK_ARCHIVE_PAGE_SIZE;
    const pageEntries = sortedEntries.slice(startIdx, startIdx + MERAK_ARCHIVE_PAGE_SIZE);
    const pageConceptLinks: PrerenderLink[] = pageEntries.map((c) => ({
      label: `${c.name[lang]} (${c.clinicalStatus[lang]})`,
      href: getRoutePath('merak', undefined, lang === 'en' ? c.slugEn : c.slugTr, lang)
    }));
    const paginationLinks: PrerenderLink[] = [
      {
        label: lang === 'en' ? 'Return to Curiosity Discovery' : 'Merak Keşif Alanına Dön',
        href: getRoutePath('merak', undefined, undefined, lang)
      }
    ];
    if (page > 1) {
      paginationLinks.push({
        label: lang === 'en' ? `Previous Archive Page (${page - 1})` : `Önceki Arşiv Sayfası (${page - 1})`,
        href: getRoutePath('merak', undefined, getMerakArchiveTargetId(page - 1), lang)
      });
    }
    if (page < MERAK_ARCHIVE_TOTAL_PAGES) {
      paginationLinks.push({
        label: lang === 'en' ? `Next Archive Page (${page + 1})` : `Sonraki Arşiv Sayfası (${page + 1})`,
        href: getRoutePath('merak', undefined, getMerakArchiveTargetId(page + 1), lang)
      });
    }
    const archiveEntry: SerializedSeoRoute = {
      path: archivePath,
      lang,
      cluster: 'curiosity_merak_pending',
      audience: 'both',
      intent: 'general_informational',
      title: archiveSeo.title,
      description: archiveSeo.description,
      canonicalUrl: archiveSeo.canonicalUrl,
      ogType: archiveSeo.ogType,
      ogLocale: archiveSeo.ogLocale,
      noIndex: false,
      priority: page === 1 ? '0.70' : '0.62',
      changefreq: 'monthly',
      alternateUrls: archiveSeo.alternateUrls,
      h1:
        lang === 'en'
          ? `Curiosity Lab Archive — Page ${page} of ${MERAK_ARCHIVE_TOTAL_PAGES}`
          : `Merak Kavram Arşivi — Sayfa ${page} / ${MERAK_ARCHIVE_TOTAL_PAGES}`,
      lead:
        lang === 'en'
          ? `Showing concepts ${startIdx + 1}–${startIdx + pageEntries.length} of ${sortedEntries.length} in alphabetical bilingual order.`
          : `Alfabetik dizinde ${sortedEntries.length} kavramdan ${startIdx + 1}–${startIdx + pageEntries.length} arası gösteriliyor.`,
      bullets: pageEntries.map((c) => `${c.name[lang]} — ${c.clinicalStatus[lang]}`),
      editorialNote: MERAK_EDITORIAL_NOTE[lang],
      sections: [
        {
          heading: lang === 'en' ? `Concepts on Page ${page}` : `Sayfa ${page} Kavramları`,
          definitionList: pageEntries.map((c) => ({
            term: `${c.name[lang]} (${c.clinicalStatus[lang]})`,
            description: c.definition[lang]
          }))
        }
      ],
      relatedLinks: dedupeLinks([...pageConceptLinks, ...paginationLinks]),
      breadcrumbs: archiveSeo.breadcrumbs || [],
      dateModified: archiveSeo.dateModified,
      jsonLd: archiveSeo.jsonLd
    };
    indexableRoutesByPath[archivePath] = archiveEntry;
    if (lang === 'tr') trIndexableList.push(archiveEntry);
    else enIndexableList.push(archiveEntry);
  }
}

for (let i = 0; i < MERAK_ENTRIES.length; i++) {
  const concept = MERAK_ENTRIES[i];
  const prevConcept = MERAK_ENTRIES[(i - 1 + MERAK_ENTRIES.length) % MERAK_ENTRIES.length];
  const nextConcept = MERAK_ENTRIES[(i + 1) % MERAK_ENTRIES.length];
  const cat = MERAK_CATEGORIES_MAP[concept.categoryId];
  const sources = getMerakSourcesForEntry(concept);

  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? concept.slugEn : concept.slugTr;
    const state: RouteState = { portal: 'merak', targetId: slug, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const prevSlug = lang === 'en' ? prevConcept.slugEn : prevConcept.slugTr;
    const nextSlug = lang === 'en' ? nextConcept.slugEn : nextConcept.slugTr;

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'curiosity_merak_pending',
      audience: 'both',
      intent: 'general_informational',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.66',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: concept.name[lang],
      lead: concept.definition[lang],
      bullets: [
        cat ? cat[lang] : 'Merak',
        concept.clinicalStatus[lang],
        `${concept.name.tr} / ${concept.name.en}`
      ],
      editorialNote: MERAK_EDITORIAL_NOTE[lang],
      sections: [
        {
          heading: lang === 'en' ? 'Concept Overview & Phenomenological Classification' : 'Kavram Özeti ve Fenomenolojik Sınıflandırma',
          definitionList: [
            { term: lang === 'en' ? 'Domain' : 'Alan', description: cat ? cat[lang] : 'Merak' },
            { term: lang === 'en' ? 'Clinical Status' : 'Klinik Durum', description: concept.clinicalStatus[lang] },
            {
              term: lang === 'en' ? 'Bilingual Counterpart' : 'İki Dilli Karşılık',
              description: lang === 'en' ? concept.name.tr : concept.name.en
            },
            {
              term: lang === 'en' ? 'Review Status' : 'İnceleme Durumu',
              description:
                lang === 'en'
                  ? 'Pending physician review (bibliographic records linked, not auto-approved)'
                  : 'Hekim incelemesi bekliyor (bibliyografik kayıtlar bağlıdır, otomatik onaylı değildir)'
            }
          ]
        }
      ],
      citations: sources.map((s) => `${s.title} (${s.url})`),
      relatedLinks: dedupeLinks([
        {
          label: lang === 'en' ? 'Curiosity Lab Discovery' : 'Merak Keşif Alanı',
          href: getRoutePath('merak', undefined, undefined, lang)
        },
        {
          label: lang === 'en' ? 'Curiosity Lab Archive' : 'Merak Kavram Arşivi',
          href: getRoutePath('merak', undefined, 'archive', lang)
        },
        {
          label: prevConcept.name[lang],
          href: getRoutePath('merak', undefined, prevSlug, lang)
        },
        {
          label: nextConcept.name[lang],
          href: getRoutePath('merak', undefined, nextSlug, lang)
        }
      ]),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

// 22 Standalone Rare25 Emerging Concepts under Merak (3 canonical A-Z overlaps stay canonicalized on A-Z)
for (let i = 0; i < RARE25_STANDALONE_CONCEPTS.length; i++) {
  const cand = RARE25_STANDALONE_CONCEPTS[i];
  const prevCand = RARE25_STANDALONE_CONCEPTS[(i - 1 + RARE25_STANDALONE_CONCEPTS.length) % RARE25_STANDALONE_CONCEPTS.length];
  const nextCand = RARE25_STANDALONE_CONCEPTS[(i + 1) % RARE25_STANDALONE_CONCEPTS.length];
  const cat = MERAK_CATEGORIES_MAP[cand.merakCategoryId];

  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? cand.slugEn : cand.slugTr;
    const prevSlug = lang === 'en' ? prevCand.slugEn : prevCand.slugTr;
    const nextSlug = lang === 'en' ? nextCand.slugEn : nextCand.slugTr;
    const state: RouteState = { portal: 'merak', targetId: slug, lang };
    const routePath = getRoutePath('merak', undefined, slug, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const faqs = lang === 'en' ? cand.faqEn : cand.faqTr;

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'curiosity_merak_pending',
      audience: 'both',
      intent: 'general_informational',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.66',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: cand.name[lang],
      lead: cand.intro[lang],
      bullets: [
        cat ? cat[lang] : lang === 'en' ? 'Curiosity Lab' : 'Merak',
        cand.clinicalStatusLabel[lang],
        lang === 'en' ? 'Under Development · Pending Physician Review' : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'
      ],
      editorialNote: MERAK_EDITORIAL_NOTE[lang],
      sections: [
        {
          heading: lang === 'en' ? 'Differential Context & Clinical Caveat' : 'Ayırıcı Çerçeve ve Klinik Not',
          paragraphs: [lang === 'en' ? cand.clinicalNoteEn : cand.clinicalDifferentialAndCaveatsTr]
        },
        ...(faqs.length > 0
          ? [
              {
                heading: lang === 'en' ? 'Common Questions & Clinical Clarification' : 'Sık Sorulanlar ve Kavramsal Netlik',
                definitionList: faqs.map((item) => ({ term: item.question, description: item.answer }))
              }
            ]
          : [])
      ],
      citations: cand.references.map((ref) => `${extractRare25DomainLabel(ref.url, lang)} (${ref.url})`),
      relatedLinks: dedupeLinks([
        {
          label: lang === 'en' ? 'Curiosity Lab Discovery' : 'Merak Keşif Alanı',
          href: getRoutePath('merak', undefined, undefined, lang)
        },
        {
          label: lang === 'en' ? 'Curiosity Lab Archive' : 'Merak Kavram Arşivi',
          href: getRoutePath('merak', undefined, 'archive', lang)
        },
        ...cand.crossLinks.map((cl) => ({
          label: lang === 'en' ? cl.labelEn : cl.labelTr,
          href: getRoutePath(cl.portal, undefined, (lang === 'en' ? cl.targetIdEn : cl.targetIdTr) || undefined, lang)
        })),
        {
          label: prevCand.name[lang],
          href: getRoutePath('merak', undefined, prevSlug, lang)
        },
        {
          label: nextCand.name[lang],
          href: getRoutePath('merak', undefined, nextSlug, lang)
        }
      ]),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

// Psychopedia Hub (/psychopedia | /en/psychopedia) & Phenomena Hub + 36 Standalone Pages
for (const lang of ['tr', 'en'] as const) {
  const psychState: RouteState = { portal: 'psychopedia', lang };
  const psychPath = getRoutePath('psychopedia', undefined, undefined, lang);
  if (!indexableRoutesByPath[psychPath]) {
    const psychSeo = getSeoMetadataForRoute(psychState);
    const psychEntry: SerializedSeoRoute = {
      path: psychPath,
      lang,
      cluster: 'psychopedia_hub',
      audience: 'both',
      intent: 'general_informational',
      title: psychSeo.title,
      description: psychSeo.description,
      canonicalUrl: psychSeo.canonicalUrl,
      ogType: psychSeo.ogType,
      ogLocale: psychSeo.ogLocale,
      noIndex: false,
      priority: '0.88',
      changefreq: 'weekly',
      alternateUrls: psychSeo.alternateUrls,
      h1: lang === 'en' ? 'Psychopedia — The Encyclopedia of Mind & Psychopathology' : 'Psychopedia — Psikiyatri ve İnsan Zihni Ansiklopedisi',
      lead: psychSeo.description,
      bullets:
        lang === 'en'
          ? [
              `Psychiatry A–Z: ${TOTAL_ENCYCLOPEDIA_COUNT} clinical concepts, symptoms, and psychiatric syndromes`,
              `Merak · Curiosity Lab: ${MERAK_ENTRIES.length} rare phenomena + ${RARE25_STANDALONE_CONCEPTS.length} emerging concepts`,
              `Phenomena: ${PHENOMENA_CATEGORIES.length} phenomenological and cognitive domains`
            ]
          : [
              `Psikiyatri A–Z: ${TOTAL_ENCYCLOPEDIA_COUNT} klinik belirti, sendrom ve psikiyatrik kavram`,
              `Merak · Keşif Alanı: ${MERAK_ENTRIES.length} nadir fenomen + ${RARE25_STANDALONE_CONCEPTS.length} güncel kavram`,
              `Phenomena: ${PHENOMENA_CATEGORIES.length} fenomenolojik ve bilişsel alan dizini`
            ],
      relatedLinks: dedupeLinks([
        {
          label: lang === 'en' ? 'Psychiatry A–Z Terms' : 'Psikiyatri A–Z Terimler',
          href: getRoutePath('patient', undefined, lang === 'en' ? 'symptoms' : 'belirtiler', lang)
        },
        {
          label: lang === 'en' ? 'Merak · Curiosity Lab' : 'Merak · Keşif Alanı',
          href: getRoutePath('merak', undefined, undefined, lang)
        },
        {
          label: 'Phenomena',
          href: getRoutePath('phenomena', undefined, undefined, lang)
        }
      ]),
      breadcrumbs: psychSeo.breadcrumbs || [],
      dateModified: psychSeo.dateModified,
      jsonLd: psychSeo.jsonLd
    };
    indexableRoutesByPath[psychPath] = psychEntry;
    if (lang === 'tr') trIndexableList.push(psychEntry);
    else enIndexableList.push(psychEntry);
  }

  const phenState: RouteState = { portal: 'phenomena', lang };
  const phenPath = getRoutePath('phenomena', undefined, undefined, lang);
  if (!indexableRoutesByPath[phenPath]) {
    const phenSeo = getSeoMetadataForRoute(phenState);
    const standalonePhenLinks: PrerenderLink[] = PHENOMENA_STANDALONE_TERMS.map((term) => ({
      label: lang === 'en' ? term.nameEn : term.nameTr,
      href: getRoutePath('phenomena', undefined, term.id, lang)
    }));
    const phenEntry: SerializedSeoRoute = {
      path: phenPath,
      lang,
      cluster: 'phenomena_hub',
      audience: 'both',
      intent: 'general_informational',
      title: phenSeo.title,
      description: phenSeo.description,
      canonicalUrl: phenSeo.canonicalUrl,
      ogType: phenSeo.ogType,
      ogLocale: phenSeo.ogLocale,
      noIndex: false,
      priority: '0.78',
      changefreq: 'monthly',
      alternateUrls: phenSeo.alternateUrls,
      h1: 'Phenomena — Psychopedia',
      lead: phenSeo.description,
      bullets:
        lang === 'en'
          ? [
              '8 conceptual domains covering self-consciousness, time, memory, perception, psychosexual science, sleep, and culture',
              'Distinguishes descriptive phenomenology from formal psychiatric diagnostic categories',
              'Direct cross-links to existing Psychiatry A–Z, Merak, and Sexual Health entries plus 36 standalone phenomenon entries'
            ]
          : [
              'Benlik, zaman, bellek, algı, psikoseksüel bilim, uyku ve kültürel psikiyatri ekseninde 8 kavramsal alan',
              'Tanımlayıcı fenomenolojiyi resmî psikiyatrik tanı kategorilerinden net biçimde ayrıştırır',
              'Mevcut Psikiyatri A–Z, Merak ve Cinsel Sağlık maddelerine bağlantılar ile 36 müstakil fenomen sayfası'
            ],
      editorialNote:
        lang === 'en'
          ? 'Under development: Conceptual inventory entries remain open for physician editorial review and primary source verification.'
          : 'Geliştiriliyor: Kavramsal dizin maddeleri hekim editöryal incelemesi ve birincil kaynak doğrulaması için açıktır.',
      tables: [
        {
          caption: lang === 'en' ? 'Phenomena Domains (8)' : 'Phenomena Alanları (8)',
          headers: lang === 'en' ? ['Domain', 'Focus', 'Count'] : ['Alan', 'Kapsam', 'Sayı'],
          rows: PHENOMENA_CATEGORIES.map((cat) => [
            lang === 'en' ? cat.nameEn : cat.nameTr,
            lang === 'en' ? cat.subtitleEn : cat.subtitleTr,
            String(cat.expectedCount)
          ])
        }
      ],
      relatedLinks: dedupeLinks([
        {
          label: 'Psychopedia',
          href: psychPath
        },
        {
          label: lang === 'en' ? 'Merak · Curiosity Lab' : 'Merak · Keşif Alanı',
          href: getRoutePath('merak', undefined, undefined, lang)
        },
        ...standalonePhenLinks
      ]),
      breadcrumbs: phenSeo.breadcrumbs || [],
      dateModified: phenSeo.dateModified,
      jsonLd: phenSeo.jsonLd
    };
    indexableRoutesByPath[phenPath] = phenEntry;
    if (lang === 'tr') trIndexableList.push(phenEntry);
    else enIndexableList.push(phenEntry);
  }
}

for (let i = 0; i < PHENOMENA_STANDALONE_TERMS.length; i++) {
  const term = PHENOMENA_STANDALONE_TERMS[i];
  const prevTerm = PHENOMENA_STANDALONE_TERMS[(i - 1 + PHENOMENA_STANDALONE_TERMS.length) % PHENOMENA_STANDALONE_TERMS.length];
  const nextTerm = PHENOMENA_STANDALONE_TERMS[(i + 1) % PHENOMENA_STANDALONE_TERMS.length];
  const cat = PHENOMENA_CATEGORIES_MAP[term.categoryId];
  const addendum = getExisting20ForPhenomenaId(term.id);

  for (const lang of ['tr', 'en'] as const) {
    const state: RouteState = { portal: 'phenomena', targetId: term.id, lang };
    const routePath = getRoutePath('phenomena', undefined, term.id, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    const summary = getPhenomenaStandaloneSummary(term, lang);

    const sections: SerializedSeoRoute['sections'] = [
      {
        heading: summary.framingHeading,
        paragraphs: [summary.framingBody]
      }
    ];
    if (addendum) {
      sections.push({
        heading: lang === 'en' ? 'Clinical & Differential Addendum' : 'Klinik ve Ayırıcı Değerlendirme Notu',
        paragraphs: [lang === 'en' ? addendum.proposedAddendumEn : addendum.proposedAddendumTr]
      });
    }

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'phenomena_concept',
      audience: 'both',
      intent: 'general_informational',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.64',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? term.nameEn : term.nameTr,
      lead: summary.summaryParagraphs.join(' '),
      citations: summary.references?.map((r) => `${r.label} — ${r.url}`) ?? [],
      bullets: [
        lang === 'en' ? cat.nameEn : cat.nameTr,
        summary.classificationLabel,
        lang === 'en' ? 'Scientific sources mapped · Physician review pending' : 'Bilimsel kaynaklı · Hekim incelemesi bekliyor'
      ],
      editorialNote: summary.emptyReferencesNote,
      sections,
      relatedLinks: dedupeLinks([
        {
          label: 'Phenomena',
          href: getRoutePath('phenomena', undefined, undefined, lang)
        },
        {
          label: 'Psychopedia',
          href: getRoutePath('psychopedia', undefined, undefined, lang)
        },
        {
          label: lang === 'en' ? prevTerm.nameEn : prevTerm.nameTr,
          href: getRoutePath('phenomena', undefined, prevTerm.id, lang)
        },
        {
          label: lang === 'en' ? nextTerm.nameEn : nextTerm.nameTr,
          href: getRoutePath('phenomena', undefined, nextTerm.id, lang)
        }
      ]),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

// Neuropsychiatry Hub (TR & EN) + 96 Clinical Topic Dossiers (A-L)
for (const lang of ['tr', 'en'] as const) {
  const hubState: RouteState = { portal: 'neuropsychiatry', lang };
  const hubPath = getRoutePath('neuropsychiatry', undefined, undefined, lang);
  if (!indexableRoutesByPath[hubPath]) {
    const hubSeo = getSeoMetadataForRoute(hubState);
    const domainLeadLinks: PrerenderLink[] = NEUROPSYCHIATRY_CATEGORIES.map((cat) => {
      const firstTopic = (NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[cat.id] || [])[0];
      return {
        label: `${cat.code} · ${lang === 'en' ? cat.nameEn : cat.nameTr}`,
        href: firstTopic
          ? getRoutePath('neuropsychiatry', undefined, lang === 'en' ? firstTopic.enSlug : firstTopic.trSlug, lang)
          : hubPath
      };
    });

    const hubEntry: SerializedSeoRoute = {
      path: hubPath,
      lang,
      cluster: 'neuropsychiatry_hub',
      audience: 'clinician',
      intent: 'physician_clinical_reference',
      title: hubSeo.title,
      description: hubSeo.description,
      canonicalUrl: hubSeo.canonicalUrl,
      ogType: hubSeo.ogType,
      ogLocale: hubSeo.ogLocale,
      noIndex: false,
      priority: '0.95',
      changefreq: 'weekly',
      alternateUrls: hubSeo.alternateUrls,
      h1: lang === 'en' ? 'Clinical Neuropsychiatry' : 'Klinik Nöropsikiyatri',
      lead:
        lang === 'en'
          ? 'Clinical sciences at the intersection of neurology and psychiatry.'
          : 'Nöroloji ve psikiyatrinin kesişiminde klinik bilimler.',
      bullets:
        lang === 'en'
          ? [
              `${NEUROPSYCHIATRY_CATEGORIES.length} core domains (A–L) and ${NEUROPSYCHIATRY_TOPICS.length} clinical dossiers`,
              'Neurodegeneration, vascular, movement, epilepsy, TBI, autoimmune, FND, circadian, neuroimaging & CNS toxicity',
              'Copyright-compliant bedside cognitive assessment guidance (principles only, zero restricted test items)'
            ]
          : [
              `${NEUROPSYCHIATRY_CATEGORIES.length} klinik alan (A–L) ve ${NEUROPSYCHIATRY_TOPICS.length} uzmanlık başlığı`,
              'Nörodejenerasyon, inme, hareket, epilepsi, TBH, otoimmün, FND, uyku, nörogörüntüleme ve SSS toksisitesi',
              'Telifli ölçek metni ihlali olmadan yatakbaşı bilişsel değerlendirme ve yorumlama ilkeleri'
            ],
      summaryMeta:
        lang === 'en'
          ? [
              { label: 'Domains', value: '12 Domains (A–L)' },
              { label: 'Scope', value: `${NEUROPSYCHIATRY_TOPICS.length} Clinical Dossiers` }
            ]
          : [
              { label: 'Alanlar', value: '12 Ana Alan (A–L)' },
              { label: 'Kapsam', value: `${NEUROPSYCHIATRY_TOPICS.length} Klinik Başlık` }
            ],
      editorialNote:
        lang === 'en'
          ? 'Structured around DSM-5-TR, ICD-11, AAN, MDS, ILAE, EFNS/EAN, and neuropsychiatry consensus references.'
          : 'DSM-5-TR, ICD-11, AAN, MDS, ILAE, EAN ve nöropsikiyatri uzlaşı kaynakları temel alınarak hazırlanmıştır.',
      tables: [
        lang === 'en'
          ? {
              caption: 'Clinical Neuropsychiatry — 12 Domains (A–L)',
              headers: ['Code', 'Domain', 'Core Focus', 'Topics'],
              rows: NEUROPSYCHIATRY_CATEGORIES.map((c) => [
                c.code,
                c.nameEn,
                c.shortEn,
                String((NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[c.id] || []).length)
              ])
            }
          : {
              caption: 'Klinik Nöropsikiyatri — 12 Ana Alan (A–L)',
              headers: ['Kod', 'Alan', 'Temel Odak', 'Başlık'],
              rows: NEUROPSYCHIATRY_CATEGORIES.map((c) => [
                c.code,
                c.nameTr,
                c.shortTr,
                String((NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[c.id] || []).length)
              ])
            }
      ],
      relatedLinks: dedupeLinks([
        ...domainLeadLinks,
        ...NEUROPSYCHIATRY_TOPICS.map((t) => ({
          label: `${t.code} · ${lang === 'en' ? t.titleEn : t.titleTr}`,
          href: getRoutePath('neuropsychiatry', undefined, lang === 'en' ? t.enSlug : t.trSlug, lang)
        })),
        {
          label: lang === 'en' ? 'Clinical Psychiatry Portal' : 'Klinik Psikiyatri Portalı',
          href: getRoutePath('professional', undefined, undefined, lang)
        },
        {
          label: lang === 'en' ? 'MedPsych Nexus (Systemic Medicine)' : 'MedPsych Nexus (Sistemik Tıp)',
          href: getRoutePath('medpsych_nexus', undefined, undefined, lang)
        }
      ]),
      breadcrumbs: hubSeo.breadcrumbs || [],
      dateModified: hubSeo.dateModified,
      jsonLd: hubSeo.jsonLd
    };
    indexableRoutesByPath[hubPath] = hubEntry;
    if (lang === 'tr') trIndexableList.push(hubEntry);
    else enIndexableList.push(hubEntry);
  }
}

for (let i = 0; i < NEUROPSYCHIATRY_TOPICS.length; i++) {
  const topic = NEUROPSYCHIATRY_TOPICS[i];
  const prevTopic = NEUROPSYCHIATRY_TOPICS[(i - 1 + NEUROPSYCHIATRY_TOPICS.length) % NEUROPSYCHIATRY_TOPICS.length];
  const nextTopic = NEUROPSYCHIATRY_TOPICS[(i + 1) % NEUROPSYCHIATRY_TOPICS.length];
  const cat = NEUROPSYCHIATRY_CATEGORY_MAP[topic.categoryId];

  for (const lang of ['tr', 'en'] as const) {
    const slug = lang === 'en' ? topic.enSlug : topic.trSlug;
    const state: RouteState = { portal: 'neuropsychiatry', targetId: slug, lang };
    const routePath = getRoutePath('neuropsychiatry', undefined, slug, lang);
    if (indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);

    const crossModuleLinks: PrerenderLink[] = topic.crossLinks.map((cl) => {
      if (cl.portal === 'neuropsychiatry' && cl.targetId) {
        const resolved = resolveNeuropsychTopicRef(cl.targetId);
        const resolvedSlug = resolved ? (lang === 'en' ? resolved.enSlug : resolved.trSlug) : cl.targetId;
        return {
          label: lang === 'en' ? cl.labelEn : cl.labelTr,
          href: getRoutePath('neuropsychiatry', undefined, resolvedSlug, lang)
        };
      }
      return {
        label: lang === 'en' ? cl.labelEn : cl.labelTr,
        href: getRoutePath(cl.portal, cl.section, cl.targetId, lang)
      };
    });

    const entry: SerializedSeoRoute = {
      path: routePath,
      lang,
      cluster: 'neuropsychiatry_topic',
      audience: 'clinician',
      intent: 'physician_clinical_reference',
      title: seo.title,
      description: seo.description,
      canonicalUrl: seo.canonicalUrl,
      ogType: seo.ogType,
      ogLocale: seo.ogLocale,
      noIndex: false,
      priority: '0.78',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: lang === 'en' ? topic.titleEn : topic.titleTr,
      lead: lang === 'en' ? topic.summaryEn : topic.summaryTr,
      bullets: (lang === 'en' ? topic.clinicalFeaturesEn : topic.clinicalFeaturesTr).slice(0, 3),
      summaryMeta:
        lang === 'en'
          ? [
              { label: 'Code', value: topic.code },
              { label: 'Domain', value: cat ? `${cat.code} · ${cat.nameEn}` : 'Neuropsychiatry' },
              { label: 'Classification', value: topic.icdDsmFramingEn }
            ]
          : [
              { label: 'Kod', value: topic.code },
              { label: 'Alan', value: cat ? `${cat.code} · ${cat.nameTr}` : 'Nöropsikiyatri' },
              { label: 'Sınıflandırma', value: topic.icdDsmFramingTr }
            ],
      warnings: [
        {
          title:
            lang === 'en'
              ? 'Red Flags & Urgent Neuropsychiatric Assessment'
              : 'Kırmızı Bayraklar ve Acil Nöropsikiyatrik Değerlendirme',
          items: lang === 'en' ? topic.redFlagsEn : topic.redFlagsTr
        }
      ],
      sections:
        lang === 'en'
          ? [
              {
                heading: 'Neurobiology & Circuit Localization',
                paragraphs: [topic.neurobiologyEn]
              },
              {
                heading: 'Clinical Phenotype & Features',
                listType: 'ul',
                items: topic.clinicalFeaturesEn
              },
              {
                heading: 'Differential Diagnosis',
                listType: 'ul',
                items: topic.differentialDiagnosisEn
              },
              {
                heading: 'Diagnostic Workup & Biomarkers',
                listType: 'ul',
                items: topic.workupAndBiomarkersEn
              },
              {
                heading: 'Management Hierarchy',
                listType: 'ul',
                items: topic.managementHierarchyEn
              },
              {
                heading: 'High-Yield Clinical Pearls',
                listType: 'ul',
                items: topic.clinicalPearlsEn
              }
            ]
          : [
              {
                heading: 'Nörobiyoloji ve Devre Lokalizasyonu',
                paragraphs: [topic.neurobiologyTr]
              },
              {
                heading: 'Klinik Özellikler ve Fenotip',
                listType: 'ul',
                items: topic.clinicalFeaturesTr
              },
              {
                heading: 'Ayırıcı Tanı',
                listType: 'ul',
                items: topic.differentialDiagnosisTr
              },
              {
                heading: 'Tanısal İnceleme ve Biyobelirteçler',
                listType: 'ul',
                items: topic.workupAndBiomarkersTr
              },
              {
                heading: 'Tedavi ve Yönetim Hiyerarşisi',
                listType: 'ul',
                items: topic.managementHierarchyTr
              },
              {
                heading: 'Yüksek Verimli Klinik İnciler',
                listType: 'ul',
                items: topic.clinicalPearlsTr
              }
            ],
      citations: topic.references,
      relatedLinks: dedupeLinks([
        {
          label: lang === 'en' ? 'Clinical Neuropsychiatry Hub' : 'Klinik Nöropsikiyatri Merkezi',
          href: getRoutePath('neuropsychiatry', undefined, undefined, lang)
        },
        ...crossModuleLinks,
        {
          label: `${prevTopic.code} · ${lang === 'en' ? prevTopic.titleEn : prevTopic.titleTr}`,
          href: getRoutePath('neuropsychiatry', undefined, lang === 'en' ? prevTopic.enSlug : prevTopic.trSlug, lang)
        },
        {
          label: `${nextTopic.code} · ${lang === 'en' ? nextTopic.titleEn : nextTopic.titleTr}`,
          href: getRoutePath('neuropsychiatry', undefined, lang === 'en' ? nextTopic.enSlug : nextTopic.trSlug, lang)
        }
      ]),
      breadcrumbs: seo.breadcrumbs || [],
      dateModified: seo.dateModified,
      jsonLd: seo.jsonLd
    };
    indexableRoutesByPath[routePath] = entry;
    if (lang === 'tr') trIndexableList.push(entry);
    else enIndexableList.push(entry);
  }
}

// Strip any accidental self-referential relatedLinks across all generated indexable routes
for (const entry of [...trIndexableList, ...enIndexableList]) {
  if (Array.isArray(entry.relatedLinks) && entry.relatedLinks.length > 0) {
    entry.relatedLinks = entry.relatedLinks.filter(
      (link) =>
        Boolean(link.href) &&
        link.href !== entry.path &&
        (entry.cluster !== 'patient_condition' && entry.cluster !== 'draft_patient_condition'
          ? true
          : Boolean(indexableRoutesByPath[link.href]))
    );
  }
}

// Reconcile verified content-hash lastmod ledger (single source of truth across XML sitemaps, seo-routes.json, JSON-LD, runtime & Markdown)
const lastmodManifestPath = path.resolve(ROOT_DIR, 'src/data/seoLastmodManifest.json');
const existingLastmodManifest: SeoLastmodManifest = fs.existsSync(lastmodManifestPath)
  ? JSON.parse(fs.readFileSync(lastmodManifestPath, 'utf-8'))
  : {};
const baselineMetaPath = path.resolve(ROOT_DIR, 'editorial-archive/SEO_HISTORICAL_META_BASELINE.json');
const baselineLastmodManifest: SeoLastmodManifest = fs.existsSync(baselineMetaPath)
  ? ((JSON.parse(fs.readFileSync(baselineMetaPath, 'utf-8')) as { lastmodManifest?: SeoLastmodManifest }).lastmodManifest || {})
  : {};

const { manifest: nextLastmodManifest, stats: lastmodStats } = reconcileSeoLastmodManifest({
  currentRoutes: [...trIndexableList, ...enIndexableList],
  existingManifest: existingLastmodManifest,
  baselineManifest: baselineLastmodManifest,
  todayIso: TODAY
});

const verifiedDatesLookup: Record<string, string> = {};
for (const entry of [...trIndexableList, ...enIndexableList]) {
  const verifiedDate = nextLastmodManifest[entry.path]?.lastmod;
  if (verifiedDate) {
    entry.dateModified = verifiedDate;
    verifiedDatesLookup[entry.path] = verifiedDate;
  } else {
    delete entry.dateModified;
  }
  const graph = entry.jsonLd?.['@graph'];
  if (Array.isArray(graph)) {
    for (const rawNode of graph) {
      if (!rawNode || typeof rawNode !== 'object') continue;
      const node = rawNode as Record<string, unknown>;
      const typeVal = node['@type'];
      const isWebPageNode =
        typeVal === 'WebPage' ||
        typeVal === 'MedicalWebPage' ||
        typeVal === 'Article' ||
        (typeof node['@id'] === 'string' && node['@id'].endsWith('#webpage'));
      if (isWebPageNode) {
        if (verifiedDate) {
          node.dateModified = verifiedDate;
        } else {
          delete node.dateModified;
        }
      }
    }
  }
}

fs.writeFileSync(lastmodManifestPath, `${JSON.stringify(nextLastmodManifest, null, 2)}\n`, 'utf-8');
const generatedDatesSource = `// Auto-generated by scripts/generate-sitemap.ts from src/data/seoLastmodManifest.json.
// Verified modification dates only; undated routes omit dateModified cleanly.
export const SEO_VERIFIED_DATES: Record<string, string> = ${JSON.stringify(verifiedDatesLookup, null, 2)};
`;
fs.writeFileSync(
  path.resolve(ROOT_DIR, 'src/data/seoLastmodDates.generated.ts'),
  generatedDatesSource,
  'utf-8'
);

const symptomSlugPairs: Array<[string, string]> = [
  ...COMMON_SYMPTOMS_DATA.map((sym): [string, string] => [sym.slug, getSymptomEnSlug(sym)]),
  ...EXPANDED_AZ_ENTRIES.map((exp): [string, string] => [exp.slug, exp.enSlug])
];
const generatedSymptomPairsSource = `// Auto-generated by scripts/generate-sitemap.ts from COMMON_SYMPTOMS_DATA and EXPANDED_AZ_ENTRIES.
export const SYMPTOM_SLUG_PAIRS: ReadonlyArray<[string, string]> = ${JSON.stringify(symptomSlugPairs, null, 2)};
`;
fs.writeFileSync(
  path.resolve(ROOT_DIR, 'src/data/symptomSlugPairs.generated.ts'),
  generatedSymptomPairsSource,
  'utf-8'
);

const generatedRouteLookupSource = `// Auto-generated by scripts/generate-sitemap.ts.
// Compact, prose-free route & slug lookup tables so navigation/routeCore avoids bundling heavy clinical datasets.

export const DISORDER_ROUTE_IDS: readonly string[] = ${JSON.stringify(DISORDERS_DATA.map((d) => d.id))};
export const MEDICATION_ROUTE_IDS: readonly string[] = ${JSON.stringify(MEDICATIONS_DATA.map((m) => m.id))};
export const SCALE_ROUTE_IDS: readonly string[] = ${JSON.stringify(SCALES_DATA.map((s) => s.id))};
export const EMERGENCY_ROUTE_IDS: readonly string[] = ${JSON.stringify(EMERGENCY_TOPICS_DATA.map((e) => e.id))};
export const SPECIAL_AREA_ROUTE_IDS: readonly string[] = ${JSON.stringify(SPECIAL_AREAS_DATA.map((sp) => sp.id))};

export const EXPERIMENTAL_ROUTE_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  ENGLISH_EXPERIMENTAL_META.map((item) => [item.key, item.trSlug, item.enSlug])
)};

export const CANONICAL_AZ_ROUTE_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  COMMON_SYMPTOMS_DATA.map((sym) => [sym.slug, getSymptomEnSlug(sym), toKebabSlug(sym.englishTerm)])
)};

export const EXPANDED_AZ_ROUTE_TUPLES: ReadonlyArray<readonly [string, string]> = ${JSON.stringify(
  EXPANDED_AZ_ROUTE_META_LIST.map((exp) => [exp.slug, exp.enSlug])
)};

export const EXPANDED_AZ_ROUTE_ALIASES_COMPACT: Record<string, string> = ${JSON.stringify(EXPANDED_AZ_ROUTE_ALIASES)};

export const SEXUAL_HEALTH_TOPIC_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  SEXUAL_HEALTH_TOPICS.map((t) => [t.id, t.trSlug, t.enSlug])
)};

export const NEUROPSYCH_TOPIC_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  NEUROPSYCHIATRY_TOPICS.map((t) => [t.id, t.trSlug, t.enSlug])
)};

export const MEDCALC_ROUTE_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  MEDCALC_META_ITEMS.map((item) => [item.id, item.trSlug, item.enSlug])
)};

export const LAB_ATLAS_ROUTE_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  LAB_ATLAS_META_ITEMS.map((item) => [item.id, item.trSlug, item.enSlug])
)};

export const MEDPSYCH_ROUTE_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  MEDPSYCH_META_ITEMS.map((item) => [item.id, item.trSlug, item.enSlug])
)};

export const ADVERSE_EFFECT_ROUTE_TUPLES: ReadonlyArray<readonly [string, string]> = ${JSON.stringify(
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.map((a) => [a.slug, a.slugEN])
)};

export const ADVERSE_EFFECTS_LEGACY_SLUGS_COMPACT: Record<string, string> = ${JSON.stringify(ADVERSE_EFFECTS_LEGACY_SLUG_MAP)};

export const MERAK_ARCHIVE_TOTAL_PAGES_COMPACT: number = ${MERAK_ARCHIVE_TOTAL_PAGES};

export const MERAK_CONCEPT_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  MERAK_ENTRIES.map((e) => [e.id, e.slugTr, e.slugEn])
)};

export const RARE25_STANDALONE_TUPLES: ReadonlyArray<readonly [string, string, string]> = ${JSON.stringify(
  RARE25_STANDALONE_CONCEPTS.map((c) => [c.id, c.slugTr, c.slugEn])
)};

export const PHENOMENA_STANDALONE_ROUTE_IDS: readonly string[] = ${JSON.stringify(
  PHENOMENA_STANDALONE_TERMS.map((t) => t.id)
)};

export const CLINICAL_GUIDELINE_ROUTE_IDS: readonly string[] = ${JSON.stringify(
  CLINICAL_GUIDELINES_DATA.map((g) => g.id)
)};

export const OFFICIAL_GUIDELINE_ROUTE_IDS: readonly string[] = ${JSON.stringify(
  OFFICIAL_GUIDELINES_REGISTRY.map((g) => g.id)
)};

export const RESEARCH_STUDY_ROUTE_IDS: readonly string[] = ${JSON.stringify(
  RESEARCH_STUDIES_DATA.map((s) => s.id)
)};

export const ACADEMIC_REFERENCE_ROUTE_IDS: readonly string[] = ${JSON.stringify(
  ACADEMIC_REFERENCES_DATA.map((r) => r.id)
)};

export const EVIDENCE_SUMMARY_ROUTE_IDS: readonly string[] = ${JSON.stringify(
  EVIDENCE_SUMMARY_CARDS.map((c) => c.id)
)};

export const REGULATORY_UPDATE_ROUTE_IDS: readonly string[] = ${JSON.stringify(
  VERIFIED_REGULATORY_UPDATES.map((u) => u.id)
)};
`;

fs.writeFileSync(
  path.resolve(ROOT_DIR, 'src/data/routeLookup.generated.ts'),
  generatedRouteLookupSource,
  'utf-8'
);

console.log(
  `[SEO Lastmod] Reconciled manifest: preservedDated=${lastmodStats.preservedDated}, updatedToday=${lastmodStats.updatedToday}, omittedUndated=${lastmodStats.omittedUndated}, scrubbedInvalid=${lastmodStats.scrubbedInvalid}`
);

// Helper: Escape XML
function escXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildXmlSitemap(routes: SerializedSeoRoute[], domain: string): string {
  const rewriteOrigin = (url: string) => url.replace(PRIMARY_DOMAIN, domain);
  const urlBlocks = routes.map(r => {
    const loc = escXml(rewriteOrigin(r.canonicalUrl));
    const trAlt = escXml(rewriteOrigin(r.alternateUrls.tr));
    const enAlt = escXml(rewriteOrigin(r.alternateUrls.en));
    const xDef = escXml(rewriteOrigin(r.alternateUrls.xDefault));
    const isHub = r.priority === '1.0' || r.priority === '0.95';
    const verifiedLastmod =
      r.dateModified && /^\d{4}-\d{2}-\d{2}$/.test(r.dateModified)
        ? `\n    <lastmod>${escXml(r.dateModified)}</lastmod>`
        : '';
    const imageTag = isHub
      ? `\n    <image:image>\n      <image:loc>${escXml(domain)}/og-cover.jpg</image:loc>\n      <image:title>${escXml(r.title)}</image:title>\n    </image:image>`
      : '';
    return `  <url>
    <loc>${loc}</loc>${verifiedLastmod}
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
    <xhtml:link rel="alternate" hreflang="tr" href="${trAlt}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enAlt}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${xDef}" />${imageTag}
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks.join('\n')}
</urlset>
`;
}

// 1. Emit Sitemaps (single canonical domain inventory; never emit competing secondary sitemap inventories)
const allIndexableRoutes = [...trIndexableList, ...enIndexableList];
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap.xml'), buildXmlSitemap(allIndexableRoutes, PRIMARY_DOMAIN), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap-tr.xml'), buildXmlSitemap(trIndexableList, PRIMARY_DOMAIN), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap-en.xml'), buildXmlSitemap(enIndexableList, PRIMARY_DOMAIN), 'utf-8');
fs.rmSync(path.resolve(PUBLIC_DIR, 'sitemap-trpsikiyatri.xml'), { force: true });

// 1b. Emit Bilingual RSS 2.0 Feeds (public/feed.xml & public/en/feed.xml) from verified-date substantive routes only
const RSS_ELIGIBLE_CLUSTERS = new Set([
  'clinical_disorder',
  'clinical_medication',
  'clinical_emergency',
  'clinical_special_area',
  'pillar_psychiatry',
  'psychiatry_az',
  'patient_condition',
  'psychodynamic_article',
  'adverse_effects_atlas_pending'
]);

function buildRssFeed(routes: SerializedSeoRoute[], lang: 'tr' | 'en', domain: string): string {
  const datedItems = routes
    .filter(
      (r) =>
        !r.noIndex &&
        RSS_ELIGIBLE_CLUSTERS.has(r.cluster) &&
        typeof r.dateModified === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(r.dateModified)
    )
    .sort((a, b) => {
      const dateCmp = String(b.dateModified).localeCompare(String(a.dateModified));
      if (dateCmp !== 0) return dateCmp;
      const prioCmp = Number(b.priority || 0) - Number(a.priority || 0);
      if (prioCmp !== 0) return prioCmp;
      return a.canonicalUrl.localeCompare(b.canonicalUrl);
    })
    .slice(0, 40);

  const feedUrl = lang === 'en' ? `${domain}/en/feed.xml` : `${domain}/feed.xml`;
  const homeUrl = lang === 'en' ? `${domain}/en` : `${domain}/`;
  const channelTitle =
    lang === 'en'
      ? 'TRPsikiyatri — Scientific Psychiatry & Psychopharmacology Updates'
      : 'TRPsikiyatri — Bilimsel Psikiyatri ve Psikofarmakoloji Güncellemeleri';
  const channelDesc =
    lang === 'en'
      ? 'Physician-led DSM-5-TR/ICD-11 clinical monographs, psychotropic pharmacology updates, and evidence-based mental health guides.'
      : 'Hekim liderliğinde DSM-5-TR/ICD-11 tanı rehberleri, psikotrop ilaç monografları ve kanıta dayalı ruh sağlığı güncellemeleri.';

  const latestBuildDate =
    datedItems[0]?.dateModified
      ? new Date(`${datedItems[0].dateModified}T09:00:00Z`).toUTCString()
      : undefined;

  const itemsXml = datedItems
    .map((item) => {
      const pubDate = new Date(`${item.dateModified}T09:00:00Z`).toUTCString();
      const itemTitle = escXml(item.h1 || item.title.replace(/\s*\|\s*TRPsikiyatri\s*$/i, ''));
      const itemDesc = escXml(item.description || item.lead);
      const itemLink = escXml(item.canonicalUrl);
      const itemCat = escXml(item.cluster.replace(/_/g, ' '));
      return `    <item>
      <title>${itemTitle}</title>
      <link>${itemLink}</link>
      <guid isPermaLink="true">${itemLink}</guid>
      <pubDate>${escXml(pubDate)}</pubDate>
      <category>${itemCat}</category>
      <description>${itemDesc}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escXml(channelTitle)}</title>
    <link>${escXml(homeUrl)}</link>
    <atom:link href="${escXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <description>${escXml(channelDesc)}</description>
    <language>${lang === 'en' ? 'en-us' : 'tr-tr'}</language>${
      latestBuildDate ? `\n    <lastBuildDate>${escXml(latestBuildDate)}</lastBuildDate>` : ''
    }
${itemsXml}
  </channel>
</rss>
`;
}

fs.mkdirSync(path.resolve(PUBLIC_DIR, 'en'), { recursive: true });
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'feed.xml'), buildRssFeed(trIndexableList, 'tr', PRIMARY_DOMAIN), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'en/feed.xml'), buildRssFeed(enIndexableList, 'en', PRIMARY_DOMAIN), 'utf-8');

// 2. Emit public/seo-routes.json (consumed by server.ts and build-cpanel.ts prerenderer)
const clusterCountsTr = trIndexableList.reduce<Record<string, number>>((acc, route) => {
  acc[route.cluster] = (acc[route.cluster] || 0) + 1;
  return acc;
}, {});

const noIndexValues = Object.values(noIndexRoutesByPath);
const expandedAzIndexableTr = clusterCountsTr.psychiatry_az_expanded || 0;
const expandedAzNoIndexTr = noIndexValues.filter(
  r => r.lang === 'tr' && r.cluster === 'psychiatry_az_expanded'
).length;

const seoRoutesPayload = {
  generatedAt: TODAY,
  primaryDomain: PRIMARY_DOMAIN,
  counts: {
    indexableTotal: allIndexableRoutes.length,
    indexableTr: trIndexableList.length,
    indexableEn: enIndexableList.length,
    noIndexTotal: noIndexValues.length,
    disorders: clusterCountsTr.clinical_disorder || 0,
    medications: clusterCountsTr.clinical_medication || 0,
    symptoms: (clusterCountsTr.pillar_psychiatry || 0) + (clusterCountsTr.psychiatry_az || 0) + expandedAzIndexableTr,
    canonicalSymptoms: (clusterCountsTr.pillar_psychiatry || 0) + (clusterCountsTr.psychiatry_az || 0),
    expandedAzTotal: EXPANDED_AZ_ENTRIES.length,
    expandedAzIndexable: expandedAzIndexableTr,
    expandedAzNoIndex: expandedAzNoIndexTr,
    totalAzCatalog: TOTAL_ENCYCLOPEDIA_COUNT,
    activeScales: clusterCountsTr.clinical_scale || 0,
    disabledScales: clusterCountsTr.disabled_scale_reference || 0,
    patientConditionsTotal: PATIENT_GUIDE_REGISTRY.length,
    patientConditionsActive:
      (clusterCountsTr.patient_condition || 0) + (clusterCountsTr.draft_patient_condition || 0),
    patientConditionsDraft: 0,
    emergencies: clusterCountsTr.clinical_emergency || 0,
    specialAreas: clusterCountsTr.clinical_special_area || 0,
    sexualHealthModules: clusterCountsTr.sexual_health_module || 0,
    sexualHealthTopicsNoIndex: 0,
    neuropsychiatryTopics: clusterCountsTr.neuropsychiatry_topic || 0,
    psychodynamicArticles: clusterCountsTr.psychodynamic_article || 0,
    experimental3DLabs: clusterCountsTr.experimental_3d_lab || 0,
    medCalcNoIndex: 0,
    labAtlasNoIndex: 0,
    medPsychNoIndex: 0
  },
  routes: indexableRoutesByPath,
  noIndexRoutes: noIndexRoutesByPath
};
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'seo-routes.json'), JSON.stringify(seoRoutesPayload), 'utf-8');

const platformMetricsSource = `// Auto-generated by scripts/generate-sitemap.ts from authoritative datasets.
// Keeps JourneyView bundle lightweight while distinguishing total content from indexable content.
export const PLATFORM_METRICS = {
  disordersTotal: ${DISORDERS_DATA.length},
  disordersIndexable: ${seoRoutesPayload.counts.disorders},
  medicationsTotal: ${MEDICATIONS_DATA.length},
  medicationsIndexable: ${seoRoutesPayload.counts.medications},
  guidelinesTotal: ${CLINICAL_GUIDELINES_DATA.length},
  azTotal: ${seoRoutesPayload.counts.totalAzCatalog},
  azIndexable: ${seoRoutesPayload.counts.symptoms},
  azDraftNoIndex: ${seoRoutesPayload.counts.expandedAzNoIndex},
  patientGuidesTotal: ${seoRoutesPayload.counts.patientConditionsTotal},
  patientGuidesIndexable: ${seoRoutesPayload.counts.patientConditionsActive},
  patientGuidesDraftNoIndex: ${seoRoutesPayload.counts.patientConditionsDraft},
  scalesTotal: ${SCALES_DATA.length},
  scalesActiveIndexable: ${seoRoutesPayload.counts.activeScales},
  scalesReferenceNoIndex: ${seoRoutesPayload.counts.disabledScales},
  researchStudiesTotal: ${RESEARCH_STUDIES_DATA.length},
  experimental3DLabsTotal: ${seoRoutesPayload.counts.experimental3DLabs},
  psychodynamicArticlesTotal: ${seoRoutesPayload.counts.psychodynamicArticles},
  indexableRoutesTotal: ${seoRoutesPayload.counts.indexableTotal},
  indexableRoutesTr: ${seoRoutesPayload.counts.indexableTr},
  indexableRoutesEn: ${seoRoutesPayload.counts.indexableEn},
  noIndexRoutesTotal: ${seoRoutesPayload.counts.noIndexTotal}
} as const;
`;
fs.writeFileSync(
  path.resolve(ROOT_DIR, 'src/data/platformMetrics.generated.ts'),
  platformMetricsSource,
  'utf-8'
);

// 3. Emit Bilingual public/llms.txt & public/llms-full.txt (route-registry derived, separate links, validated)
function approvedRouteMarkdown(routePath: string, customLabel?: string): string {
  const entry = indexableRoutesByPath[routePath];
  if (!entry || entry.noIndex) {
    throw new Error(`[llms generator] Unapproved or missing indexable route: ${routePath}`);
  }
  const label = (customLabel || entry.h1 || entry.title)
    .replace(/\s*\|\s*TRPsikiyatri\s*$/i, '')
    .replace(/[\[\]\r\n|]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return `- [${label}](${entry.canonicalUrl})`;
}

function getApprovedClusterLinks(lang: 'tr' | 'en', cluster: string): string[] {
  const sourceList = lang === 'tr' ? trIndexableList : enIndexableList;
  return sourceList
    .filter(route => route.cluster === cluster)
    .map(route => {
      const cleanLabel = route.h1
        .replace(/\s*\|\s*TRPsikiyatri\s*$/i, '')
        .replace(/[\[\]\r\n|]+/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();
      return `- [${cleanLabel}](${route.canonicalUrl})`;
    });
}

const llmsApprovedAssetUrls = new Set<string>([
  `${PRIMARY_DOMAIN}/llms.txt`,
  `${PRIMARY_DOMAIN}/llms-full.txt`,
  `${PRIMARY_DOMAIN}/sitemap.xml`,
  `${PRIMARY_DOMAIN}/sitemap-tr.xml`,
  `${PRIMARY_DOMAIN}/sitemap-en.xml`
]);

function validateLlmsMarkdownLinks(content: string, filename: string): void {
  const lines = content.split('\n');
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    if (line.includes('http') && line.includes('|')) {
      throw new Error(`[llms validator] Combined pipe-separated URL detected in ${filename}:${idx + 1}: ${line}`);
    }
    const matches = [...line.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
    if (matches.length > 1) {
      throw new Error(`[llms validator] Multiple links on a single line in ${filename}:${idx + 1}: ${line}`);
    }
    for (const match of matches) {
      const targetUrl = match[2].trim();
      if (!targetUrl.startsWith(`${PRIMARY_DOMAIN}/`)) {
        throw new Error(`[llms validator] Invalid origin in ${filename}:${idx + 1}: ${targetUrl}`);
      }
      if (llmsApprovedAssetUrls.has(targetUrl)) continue;
      const routePath = targetUrl === `${PRIMARY_DOMAIN}/` ? '/' : targetUrl.slice(PRIMARY_DOMAIN.length);
      const entry = indexableRoutesByPath[routePath];
      if (!entry || entry.noIndex) {
        throw new Error(`[llms validator] Unapproved or non-indexable route in ${filename}:${idx + 1}: ${targetUrl}`);
      }
    }
  }
}

const counts = seoRoutesPayload.counts;

const llmsTxt = `# TRPsikiyatri — Bilingual Psychiatry & Psychopharmacology Reference

> TRPsikiyatri (canonical site: ${PRIMARY_DOMAIN}) is an independent bilingual (Turkish and English) scientific psychiatry, mental health, and psychopharmacology educational platform curated by Dr. Mehmet Doğuş Sönmez and TRPsych Labs.
> Scope & Disclaimer: Educational and clinical decision-support reference only. TRPsikiyatri does not diagnose individuals, prescribe medications, provide telehealth, schedule clinical appointments, operate emergency dispatch, or replace medical evaluation. TRPsikiyatri is an independent publication with no government, regulatory, or university endorsement claimed.

## Core Identity & Scope
- Brand: TRPsikiyatri (TRPsych Labs)
- Editor / Founder: Dr. Mehmet Doğuş Sönmez (Medical Doctor Working in Psychiatry)
- Primary Canonical Domain: ${PRIMARY_DOMAIN}
- Secondary Active Main Domain: ${SECONDARY_MAIN_DOMAIN}
- Languages: Turkish (default: /) and English (/en) across ${counts.indexableTotal} approved indexable routes (${counts.indexableTr} TR + ${counts.indexableEn} EN)
- Referenced Evidence Literature: DSM-5-TR, ICD-11, Maudsley Prescribing Guidelines, Stahl's Essential Psychopharmacology, APA, CANMAT, NICE, WHO, and Psychiatric Association of Turkey (TPD)

## Primary Pillar Pages (Turkish)
${approvedRouteMarkdown('/', 'TRPsikiyatri Ana Sayfa (TR)')}
${approvedRouteMarkdown('/bireysel/belirtiler/psikiyatri-nedir')}
${approvedRouteMarkdown('/bireysel/belirtiler/psikiyatrist-nedir')}
${approvedRouteMarkdown('/bireysel/belirtiler/psikiyatrist-psikolog-farki')}
${approvedRouteMarkdown('/bireysel/belirtiler/psikiyatri-neye-bakar')}

## Primary Pillar Pages (English)
${approvedRouteMarkdown('/en', 'TRPsikiyatri Home (EN)')}
${approvedRouteMarkdown('/en/everyone/symptoms/what-is-psychiatry')}
${approvedRouteMarkdown('/en/everyone/symptoms/what-is-a-psychiatrist')}
${approvedRouteMarkdown('/en/everyone/symptoms/psychiatrist-vs-psychologist')}
${approvedRouteMarkdown('/en/everyone/symptoms/what-does-psychiatry-treat')}

## Major Portals & Sections (Turkish)
${approvedRouteMarkdown('/kesfet', 'Keşfet Panosu — Tüm Modüller ve Klinik Araçlar (TR)')}
${approvedRouteMarkdown('/bireysel', 'Herkes İçin Psikiyatri (TR)')}
${approvedRouteMarkdown('/bireysel/hastaliklar', `Ruh Sağlığı Hastalık Rehberleri (${counts.patientConditionsActive})`)}
${approvedRouteMarkdown('/bireysel/belirtiler', `Belirtiler & Psikiyatri A–Z (${counts.symptoms} Kavram)`)}
${approvedRouteMarkdown('/bireysel/terapiler')}
${approvedRouteMarkdown('/bireysel/ilaclar-sss')}
${approvedRouteMarkdown('/bireysel/yaklasimlar-ve-bilgiler')}
${approvedRouteMarkdown('/klinik', 'Klinik Portal (TR)')}
${approvedRouteMarkdown('/klinik/tanilar', `DSM-5-TR / ICD-11 Tanı Rehberleri (${counts.disorders})`)}
${approvedRouteMarkdown('/klinik/tedaviler', `Psikotrop İlaç Monografları (${counts.medications})`)}
${approvedRouteMarkdown('/klinik/tablolar', 'Klinik Hesaplayıcılar (QTc, CrCl, CYP450)')}
${approvedRouteMarkdown('/klinik/olcekler', `Valide Aktif Klinik Ölçekler (${counts.activeScales})`)}
${approvedRouteMarkdown('/klinik/acil', `Acil Psikiyatri Protokolleri (${counts.emergencies})`)}
${approvedRouteMarkdown('/klinik/ozel-alanlar', `Özel Klinik Alanlar (${counts.specialAreas})`)}
${approvedRouteMarkdown('/cocuk-ergen-psikiyatrisi', 'Çocuk ve Ergen Psikiyatrisi Merkezi')}
${approvedRouteMarkdown('/cinsellik-ve-psikoloji', 'Cinsellik & Psikoloji — Psikoseksüel Sağlık ve Cinsel Tıp (TR)')}
${approvedRouteMarkdown('/noropsikiyatri', `Klinik Nöropsikiyatri — 12 Alan & ${counts.neuropsychiatryTopics} Başlık (TR)`)}
${approvedRouteMarkdown('/kaynaklar')}
${approvedRouteMarkdown('/kanit-merkezi', 'Evidence Hub — Bilimsel Kanıt Merkezi (TR)')}
${approvedRouteMarkdown('/kanit-agi', 'Kanıt Ağı — Bilimsel Bilgi ve Klinik İlişki Ağı (TR)')}
${approvedRouteMarkdown('/arastirmalar', `Araştırmalar & Bilimsel Yenilikler Merkezi (${RESEARCH_STUDIES_DATA.length} Çalışma)`)}
${approvedRouteMarkdown('/deneysel', `Deneysel 3D Nörobiyoloji Laboratuvarı (${counts.experimental3DLabs})`)}
${approvedRouteMarkdown('/psikodinamik', `Psikodinamik İçgörüler (${counts.psychodynamicArticles} Makale)`)}
${approvedRouteMarkdown('/hakkinda')}
${approvedRouteMarkdown('/hikayemiz', 'Hikâyemiz — TRPsych Labs Gelişim Kronolojisi (TR)')}
${approvedRouteMarkdown('/iletisim')}
${approvedRouteMarkdown('/kullanim-kosullari')}

## Major Portals & Sections (English)
${approvedRouteMarkdown('/en/explore', 'Explore Dashboard — All Modules & Clinical Tools (EN)')}
${approvedRouteMarkdown('/en/everyone', 'Psychiatry for Everyone (EN)')}
${approvedRouteMarkdown('/en/everyone/conditions', `Mental Health Condition Guides (${counts.patientConditionsActive})`)}
${approvedRouteMarkdown('/en/everyone/symptoms', `Symptoms & Psychiatry A–Z (${counts.symptoms} Concepts)`)}
${approvedRouteMarkdown('/en/everyone/therapies')}
${approvedRouteMarkdown('/en/everyone/medications-faq')}
${approvedRouteMarkdown('/en/everyone/facts-myths')}
${approvedRouteMarkdown('/en/clinical', 'Clinical Portal (EN)')}
${approvedRouteMarkdown('/en/clinical/disorders', `DSM-5-TR / ICD-11 Disorder Guides (${counts.disorders})`)}
${approvedRouteMarkdown('/en/clinical/medications', `Psychotropic Medication Monographs (${counts.medications})`)}
${approvedRouteMarkdown('/en/clinical/calculators', 'Clinical Calculators (QTc, CrCl, CYP450)')}
${approvedRouteMarkdown('/en/clinical/scales', `Validated Active Clinical Scales (${counts.activeScales})`)}
${approvedRouteMarkdown('/en/clinical/emergency', `Emergency Psychiatry Protocols (${counts.emergencies})`)}
${approvedRouteMarkdown('/en/clinical/special-areas', `Special Populations & CLP (${counts.specialAreas})`)}
${approvedRouteMarkdown('/en/child-adolescent-psychiatry', 'Child & Adolescent Psychiatry Center')}
${approvedRouteMarkdown('/en/sexuality-and-psychology', 'Sexuality & Psychology — Psychosexual Health & Clinical Sexual Medicine (EN)')}
${approvedRouteMarkdown('/en/neuropsychiatry', `Clinical Neuropsychiatry — 12 Domains & ${counts.neuropsychiatryTopics} Topics (EN)`)}
${approvedRouteMarkdown('/en/resources')}
${approvedRouteMarkdown('/en/evidence-hub', 'Evidence Hub — Clinical Guidelines, Trials & Regulatory (EN)')}
${approvedRouteMarkdown('/en/evidence-constellation', 'Evidence Constellation — Psychiatric Knowledge Network (EN)')}
${approvedRouteMarkdown('/en/research', `Research & Scientific Innovation Hub (${RESEARCH_STUDIES_DATA.length} Entries)`)}
${approvedRouteMarkdown('/en/experimental', `Experimental 3D Neurobiology Lab (${counts.experimental3DLabs})`)}
${approvedRouteMarkdown('/en/psychodynamic', `Psychodynamic Insights (${counts.psychodynamicArticles} Articles)`)}
${approvedRouteMarkdown('/en/about')}
${approvedRouteMarkdown('/en/journey', 'Our Journey — Origin Story of TRPsych Labs (EN)')}
${approvedRouteMarkdown('/en/contact')}
${approvedRouteMarkdown('/en/terms')}

## Emergency, Crisis & Public Appointment Services (Not Operated by TRPsikiyatri)
${approvedRouteMarkdown('/bireysel/acil-durumlar', 'Acil Psikiyatrik Başvuru Bilgisi (TR)')}
${approvedRouteMarkdown('/en/everyone/emergency', 'Crisis & Emergency Information Guide (EN)')}
- Immediate Life-Threatening Medical Emergencies: 112 (Turkey / EU), 999 (UK), 911 (US / Canada)
- Crisis & Addiction Counseling Helplines (Support / Non-Dispatch): 988 Suicide & Crisis Lifeline (US / Canada), NHS 111 Mental Health (UK), 115 YEDAM Addiction Counseling Helpline (Turkey)
- Public Hospital Outpatient Appointment Scheduling (Non-Emergency): 182 MHRS Central Physician Appointment System (Turkey — routine outpatient appointments only, not an emergency hotline)

## Directory & Sitemaps
- [Expanded Bilingual Route Directory (llms-full.txt)](${PRIMARY_DOMAIN}/llms-full.txt)
- [Primary Bilingual XML Sitemap (sitemap.xml)](${PRIMARY_DOMAIN}/sitemap.xml)
`;

const llmsFullTxt = `# TRPsikiyatri — Expanded Bilingual Route Directory (llms-full.txt)

> Directory Scope: This file is an expanded bilingual route directory listing approved indexable routes (${counts.indexableTr} Turkish + ${counts.indexableEn} English = ${counts.indexableTotal} total) derived from the canonical route registry. Full clinical sections, diagnostic criteria tables, pharmacological warnings, and peer-reviewed citations are published inside each linked HTML page and are not reproduced in full text here.

${llmsTxt}
---

## Expanded Directory by Content Cluster (${counts.indexableTotal} Approved Indexable Routes)

### Patient & Family Condition Guides — Turkish (${counts.patientConditionsActive})
${getApprovedClusterLinks('tr', 'patient_condition').join('\n')}

### Patient & Family Condition Guides — English (${counts.patientConditionsActive})
${getApprovedClusterLinks('en', 'patient_condition').join('\n')}

### Emergency Psychiatry Protocols — Turkish (${counts.emergencies})
${getApprovedClusterLinks('tr', 'clinical_emergency').join('\n')}

### Emergency Psychiatry Protocols — English (${counts.emergencies})
${getApprovedClusterLinks('en', 'clinical_emergency').join('\n')}

### Special Populations & CLP Guides — Turkish (${counts.specialAreas})
${getApprovedClusterLinks('tr', 'clinical_special_area').join('\n')}

### Special Populations & CLP Guides — English (${counts.specialAreas})
${getApprovedClusterLinks('en', 'clinical_special_area').join('\n')}

### Sexuality & Psychology Modules — Turkish (${counts.sexualHealthModules})
${getApprovedClusterLinks('tr', 'sexual_health_module').join('\n')}

### Sexuality & Psychology Modules — English (${counts.sexualHealthModules})
${getApprovedClusterLinks('en', 'sexual_health_module').join('\n')}

### Clinical Neuropsychiatry Dossiers — Turkish (${counts.neuropsychiatryTopics})
${getApprovedClusterLinks('tr', 'neuropsychiatry_topic').join('\n')}

### Clinical Neuropsychiatry Dossiers — English (${counts.neuropsychiatryTopics})
${getApprovedClusterLinks('en', 'neuropsychiatry_topic').join('\n')}

### Validated Interactive Clinical Scales — Turkish (${counts.activeScales})
${getApprovedClusterLinks('tr', 'clinical_scale').join('\n')}

### Validated Interactive Clinical Scales — English (${counts.activeScales})
${getApprovedClusterLinks('en', 'clinical_scale').join('\n')}

### Experimental 3D Neurobiology & Psychopharmacology Labs — Turkish (${counts.experimental3DLabs})
${getApprovedClusterLinks('tr', 'experimental_3d_lab').join('\n')}

### Experimental 3D Neurobiology & Psychopharmacology Labs — English (${counts.experimental3DLabs})
${getApprovedClusterLinks('en', 'experimental_3d_lab').join('\n')}

### Clinical Disorder Guides — Turkish (${counts.disorders})
${getApprovedClusterLinks('tr', 'clinical_disorder').join('\n')}

### Clinical Disorder Guides — English (${counts.disorders})
${getApprovedClusterLinks('en', 'clinical_disorder').join('\n')}

### Psychotropic Medication Monographs — Turkish (${counts.medications})
${getApprovedClusterLinks('tr', 'clinical_medication').join('\n')}

### Psychotropic Medication Monographs — English (${counts.medications})
${getApprovedClusterLinks('en', 'clinical_medication').join('\n')}

### Psychodynamic Insights — Turkish (${counts.psychodynamicArticles})
${getApprovedClusterLinks('tr', 'psychodynamic_article').join('\n')}

### Psychodynamic Insights — English (${counts.psychodynamicArticles})
${getApprovedClusterLinks('en', 'psychodynamic_article').join('\n')}

### Psychiatry A–Z Concepts & Symptoms — Turkish (${counts.symptoms})
${[...getApprovedClusterLinks('tr', 'pillar_psychiatry'), ...getApprovedClusterLinks('tr', 'psychiatry_az')].join('\n')}

### Psychiatry A–Z Concepts & Symptoms — English (${counts.symptoms})
${[...getApprovedClusterLinks('en', 'pillar_psychiatry'), ...getApprovedClusterLinks('en', 'psychiatry_az')].join('\n')}
`;

const normalizedLlmsTxt = llmsTxt.trim() + '\n';
const normalizedLlmsFullTxt = llmsFullTxt.trim() + '\n';

validateLlmsMarkdownLinks(normalizedLlmsTxt, 'public/llms.txt');
validateLlmsMarkdownLinks(normalizedLlmsFullTxt, 'public/llms-full.txt');

fs.writeFileSync(path.resolve(PUBLIC_DIR, 'llms.txt'), normalizedLlmsTxt, 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'llms-full.txt'), normalizedLlmsFullTxt, 'utf-8');

// 4. Emit Root Deliverable: SEO_KEYWORD_REGISTRY.json & Language-Specific Lazy Search Indexes
const {
  registryPayload,
  searchIndexTr,
  searchIndexEn,
  summary: semanticSummary
} = buildUniversalSemanticSeo(PRIMARY_DOMAIN, TODAY);
fs.writeFileSync(path.resolve(ROOT_DIR, 'SEO_KEYWORD_REGISTRY.json'), JSON.stringify(registryPayload, null, 2), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'search-index-tr.json'), JSON.stringify(searchIndexTr), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'search-index-en.json'), JSON.stringify(searchIndexEn), 'utf-8');

// 5. Emit Root Deliverable: SEO_CONTENT_MAP.json
const contentMapPayload = {
  generatedAt: TODAY,
  primaryDomain: PRIMARY_DOMAIN,
  summary: seoRoutesPayload.counts,
  clusters: Object.entries(
    allIndexableRoutes.reduce<Record<string, { trCount: number; enCount: number; sampleTr: string; sampleEn: string }>>(
      (acc, r) => {
        if (!acc[r.cluster]) {
          acc[r.cluster] = { trCount: 0, enCount: 0, sampleTr: '', sampleEn: '' };
        }
        if (r.lang === 'tr') {
          acc[r.cluster].trCount++;
          if (!acc[r.cluster].sampleTr) acc[r.cluster].sampleTr = r.path;
        } else {
          acc[r.cluster].enCount++;
          if (!acc[r.cluster].sampleEn) acc[r.cluster].sampleEn = r.path;
        }
        return acc;
      },
      {}
    )
  ).map(([cluster, info]) => ({ cluster, ...info })),
  routes: allIndexableRoutes.map(r => ({
    path: r.path,
    lang: r.lang,
    cluster: r.cluster,
    audience: r.audience,
    intent: r.intent,
    title: r.title,
    canonicalUrl: r.canonicalUrl,
    alternateTr: r.alternateUrls.tr,
    alternateEn: r.alternateUrls.en,
    priority: r.priority,
    relatedLinksCount: r.relatedLinks.length
  })),
  excludedNoIndexRoutes: Object.values(noIndexRoutesByPath).map(r => ({
    path: r.path,
    lang: r.lang,
    cluster: r.cluster,
    reason:
      r.cluster === 'disabled_scale_reference'
        ? 'scoringEnabled === false (reference-only / licensed scale)'
        : r.cluster === 'psychiatry_az_expanded'
          ? 'editorialReviewStatus !== physician_reviewed (expanded A–Z draft)'
          : r.cluster === 'clinical_medcalc_pending' ||
              r.cluster === 'clinical_lab_atlas_pending' ||
              r.cluster === 'clinical_medpsych_nexus_pending'
            ? 'clinical_expansion_pending_physician_review'
            : 'editorial_draft_pending_clinical_review'
  }))
};
fs.writeFileSync(path.resolve(ROOT_DIR, 'SEO_CONTENT_MAP.json'), JSON.stringify(contentMapPayload, null, 2), 'utf-8');

console.log(
  `[SEO Generator] Built bilingual sitemaps (${trIndexableList.length} TR + ${enIndexableList.length} EN = ${allIndexableRoutes.length} indexable URLs; ${Object.keys(noIndexRoutesByPath).length} noindex routes excluded), seo-routes.json, llms.txt, llms-full.txt, SEO_KEYWORD_REGISTRY.json (${semanticSummary.categoriesCovered}/15 categories, ${semanticSummary.entityKeywordEntries} entities, ${semanticSummary.uniqueMappedQueries} unique queries, ${semanticSummary.duplicatesRemoved} duplicates removed), search-index-tr/en.json, and SEO_CONTENT_MAP.json.`
);
