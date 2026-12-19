// src/utils/routeCore.ts
// Lightweight, prose-free URL routing and bilingual slug resolution module.
// Safe for main bundle & runtime navigation without importing heavy clinical datasets.

import type { AppLanguage, NavSection, UserPortalMode } from '../types';
import {
  DISORDER_ROUTE_IDS,
  MEDICATION_ROUTE_IDS,
  SCALE_ROUTE_IDS,
  EMERGENCY_ROUTE_IDS,
  SPECIAL_AREA_ROUTE_IDS,
  EXPERIMENTAL_ROUTE_TUPLES,
  CANONICAL_AZ_ROUTE_TUPLES,
  EXPANDED_AZ_ROUTE_TUPLES,
  EXPANDED_AZ_ROUTE_ALIASES_COMPACT,
  SEXUAL_HEALTH_TOPIC_TUPLES,
  NEUROPSYCH_TOPIC_TUPLES,
  MEDCALC_ROUTE_TUPLES,
  LAB_ATLAS_ROUTE_TUPLES,
  MEDPSYCH_ROUTE_TUPLES,
  ADVERSE_EFFECT_ROUTE_TUPLES,
  ADVERSE_EFFECTS_LEGACY_SLUGS_COMPACT,
  MERAK_ARCHIVE_TOTAL_PAGES_COMPACT,
  MERAK_CONCEPT_TUPLES,
  RARE25_STANDALONE_TUPLES,
  PHENOMENA_STANDALONE_ROUTE_IDS
} from '../data/routeLookup.generated';
import {
  PATIENT_GUIDE_REGISTRY,
  findPatientGuideBySlugOrKey
} from '../data/publicationRegistry';
import { findSexualHealthModuleBySlug } from '../data/sexualHealthMeta';
import {
  ALLOWED_ECOSYSTEM_HOSTS,
  DEFAULT_PRIMARY_DOMAIN,
  resolveConfiguredPrimaryDomain
} from './domainConfig';

export const PRODUCTION_DOMAIN = resolveConfiguredPrimaryDomain();
export const PRIMARY_DOMAIN_HOST = new URL(PRODUCTION_DOMAIN).hostname;
export { ALLOWED_ECOSYSTEM_HOSTS, DEFAULT_PRIMARY_DOMAIN };

export const BRAND_NAME = 'TRPsikiyatri';
export const BRAND_ALTERNATE_NAMES = [
  'TR Psikiyatri',
  'trpsikiyatri.com',
  'psikiyatri.io',
  'TRPsych Labs'
];

export interface RouteState {
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  lang?: AppLanguage;
  isNotFound?: boolean;
}

export interface SeoBreadcrumb {
  name: string;
  url: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: string;
  lang: AppLanguage;
  ogLocale: 'tr_TR' | 'en_US';
  siteName: 'TRPsikiyatri';
  alternateUrls: {
    tr: string;
    en: string;
    xDefault: string;
  };
  breadcrumbs?: SeoBreadcrumb[];
  jsonLd?: Record<string, unknown>;
  dateModified?: string;
  is404?: boolean;
  noIndex?: boolean;
}

// Map internal NavSection IDs to clean Turkish URL slugs
export const SECTION_TO_SLUG: Record<NavSection, string> = {
  tables: 'tablolar',
  assessment: 'degerlendirme',
  scales: 'olcekler',
  disorders: 'tanilar',
  treatments: 'tedaviler',
  emergency: 'acil',
  special_areas: 'ozel-alanlar',
  references: 'kilavuzlar'
};

// Map internal NavSection IDs to clean English URL slugs
export const SECTION_TO_SLUG_EN: Record<NavSection, string> = {
  tables: 'calculators',
  assessment: 'assessment',
  scales: 'scales',
  disorders: 'disorders',
  treatments: 'medications',
  emergency: 'emergency',
  special_areas: 'special-areas',
  references: 'guidelines'
};

// Map URL slugs back to internal NavSection (accepts both TR and EN)
export const SLUG_TO_SECTION: Record<string, NavSection> = {
  tablolar: 'tables',
  tables: 'tables',
  calculators: 'tables',
  degerlendirme: 'assessment',
  assessment: 'assessment',
  olcekler: 'scales',
  scales: 'scales',
  tanilar: 'disorders',
  disorders: 'disorders',
  tedaviler: 'treatments',
  treatments: 'treatments',
  medications: 'treatments',
  acil: 'emergency',
  emergency: 'emergency',
  'ozel-alanlar': 'special_areas',
  special_areas: 'special_areas',
  'special-areas': 'special_areas',
  kilavuzlar: 'references',
  references: 'references',
  guidelines: 'references',
  rehberler: 'references'
};

// Turkish 20 Psychodynamic Insight titles for clean meta & breadcrumbs
export const PSYCHODYNAMIC_TITLES: Record<number, { title: string; concept: string; summary: string }> = {
  1: {
    title: 'Bilinçdışı ve Buzdağı: Bizi Yöneten Görünmez Akıntılar',
    concept: 'Bilinçdışı Zihin (Freud)',
    summary: 'Gündelik kararlarımızın, ani öfkelerimizin ve ısrarlı tercihlerimizin büyük bir kısmı bilincimizin farkında olmadığı arzu, korku ve anılardan beslenir.'
  },
  2: {
    title: 'Çocukluk Şablonları: Yetişkin İlişkilerinde Sahnelenen Eski Oyunlar',
    concept: 'İçsel Nesne İlişkileri & Bağlanma',
    summary: 'Çocukken bakım verenlerle kurulan ilişki biçimi zihnimize bir şablon olarak kazınır ve yetişkin ilişkilerinde yeniden sahnelenir.'
  },
  3: {
    title: 'Bölme (Splitting): İnsanları Melek ya da Şeytan Yapmak',
    concept: 'Bölme Savunma Mekanizması',
    summary: 'İnsanları aynı anda hem iyi hem kusurlu yönleriyle kabul etmek yerine tamamen iyi ya da tamamen kötü diye iki uca bölme savunması.'
  },
  4: {
    title: 'Yansıtma (Projeksiyon): "Bende Yok, Sende Var"',
    concept: 'Yansıtma Mekanizması',
    summary: 'Kendi içimizde kabul etmekte zorlandığımız öfke, kusur veya haset duygularını bilinçdışı olarak karşımızdakine mal etme mekanizması.'
  },
  5: {
    title: 'Yansıtmalı Özdeşim: Karşı Tarafa Duyguyu Yaşatma Sanatı',
    concept: 'Yansıtmalı Özdeşim (Melanie Klein)',
    summary: 'Kendi içimizdeki yoğun çaresizlik veya öfkeyi taşıyamayıp karşımızdaki insana da tam o duyguyu hissettirecek sinyaller gönderme süreci.'
  },
  6: {
    title: 'Yer Değiştirme (Displacement): Gücünün Yettiğine Çıkışmak',
    concept: 'Yer Değiştirme Savunması',
    summary: 'Asıl tehdit oluşturan kaynağa ifade edilemeyen öfke ve gerilimin daha güvenli ve yakın bir hedefe yönlendirilmesi.'
  },
  7: {
    title: 'Yüceltme (Sublimation): Dürtüleri Sanata ve Başarıya Dönüştürmek',
    concept: 'Matür (Olgun) Savunma',
    summary: 'Zorlayıcı ve agresif içsel enerjilerin sanat, spor, bilim veya üretken emeğe kanalize edilmesi.'
  },
  8: {
    title: 'Bastırma vs. İnkar: Görmezden Gelmenin Ağır Bedeli',
    concept: 'Represyon & Denial',
    summary: 'Acı veren gerçekleri bilinçten uzaklaştırma (bastırma) veya gözümüzün önündeki somut gerçeği reddetme (inkar) dinamikleri.'
  },
  9: {
    title: 'Gölge Arketipi: Kendimizden Gizlediğimiz Karanlık Güç',
    concept: 'Gölge (Carl Gustav Jung)',
    summary: 'Jung\'un gölge kuramı: Onay görmeyeceği için gizlenen hırs, öfke ve kıskançlıkla yüzleşmenin benlik bütünlüğündeki rolü.'
  },
  10: {
    title: 'Günlük Hayatta Aktarım: Eski Hayaletleri Yeni İnsanlara Giydirmek',
    concept: 'Transference (Aktarım)',
    summary: 'Geçmişteki önemli figürlere yönelik sevgi, korku veya öfkeyi bugünkü ilişkilere taşıma örüntüsü.'
  },
  11: {
    title: 'İçsel Eleştirmen: Kafamızın İçindeki Acımasız Yargıç',
    concept: 'Katı Süperego (Freud)',
    summary: 'Erken dönemde içselleştirilmiş yargılayıcı standartların depresyon ve tükenmişliği nasıl beslediği.'
  },
  12: {
    title: '"Yeterince İyi Ebeveyn": Kusursuzluk İllüzyonunu Yıkmak',
    concept: 'Good Enough Parent (Donald Winnicott)',
    summary: 'Çocuğun sağlıklı gelişimi için kusursuz değil, hataları onarabilen şefkatli ve "yeterince iyi" ebeveynlik yaklaşımı.'
  },
  13: {
    title: 'Geçiş Nesnesi: İç Dünya ile Dış Gerçeklik Arasındaki Güvenli Köprü',
    concept: 'Transitional Object (Winnicott)',
    summary: 'Çocukluktan yetişkinliğe içsel güvenliği dış dünyadaki sembollere ve ritüellere bağlama süreci.'
  },
  14: {
    title: 'Sahte Kendilik vs. Gerçek Kendilik: Başkalarını Memnun Etme Maskesi',
    concept: 'False Self vs. True Self (Winnicott)',
    summary: 'Sevilme uğruna özgün duyguları saklayıp aşırı uyumlu bir maske takmanın yarattığı içsel boşluk.'
  },
  15: {
    title: 'Yas ve Melankoli: Kaybı Bırakabilmek ile Kendini Cezalandırmak',
    concept: 'Mourning and Melancholia (Freud)',
    summary: 'Sağlıklı yasta dünya boşalırken melankolide (depresyonda) kişinin benliğinin değersizleşmesi ve öfkenin içe dönmesi.'
  },
  16: {
    title: 'Karşı-Bağımlılık (Counter-dependency): Yakınlıktan Kaçış Kalkanı',
    concept: 'Kaçıngan Bağlanma Savunması',
    summary: 'Aşırı bağımsızlık zırhının ardındaki terk edilme ve boğulma kaygısını anlama.'
  },
  17: {
    title: 'Tekrarlama Zorlantısı: Eski Yarayı Yeniden Açma Takıntısı',
    concept: 'Repetition Compulsion (Freud)',
    summary: 'Çözülememiş erken dönem ilişki acılarının bilinçdışı bir umutla benzer partnerlerle tekrar sahnelenmesi.'
  },
  18: {
    title: 'Haset vs. Kıskançlık: Başkasının İyiliğini Tahrip Etme Dürtüsü',
    concept: 'Envy and Gratitude (Melanie Klein)',
    summary: 'Kıskançlık ile haset arasındaki fark ve yetersizlik duygusuyla şefkatle temas etme yolları.'
  },
  19: {
    title: 'Somatizasyon: Söylenemeyen Sözlerin Beden Diline Dönüşmesi',
    concept: 'Psikosomatik Dönüşüm',
    summary: 'Söze dökülemeyen duygusal yüklerin bedensel ağrılar ve gerginlik sinyalleri üzerinden konuşması.'
  },
  20: {
    title: 'İçgörü ve İyileşme: Otomatik Pilotu Kapatıp Seçme Özgürlüğü',
    concept: 'Psikodinamik İçgörü (Insight)',
    summary: 'Otomatik tepkilerden bilinçli seçimlere geçiş ve kendi yaşam öyküsünün öznesi olma süreci.'
  }
};

// Compact pre-indexed lookup sets/maps (zero heavy prose)
const DISORDER_ID_SET = new Set(DISORDER_ROUTE_IDS);
const DISORDER_ID_LOWER_SET = new Set(DISORDER_ROUTE_IDS.map((id) => id.toLowerCase()));
const MEDICATION_ID_SET = new Set(MEDICATION_ROUTE_IDS);
const SCALE_ID_SET = new Set(SCALE_ROUTE_IDS);
const EMERGENCY_ID_SET = new Set(EMERGENCY_ROUTE_IDS);
const SPECIAL_AREA_ID_SET = new Set(SPECIAL_AREA_ROUTE_IDS);

const EXP_BY_ANY = new Map<string, readonly [string, string, string]>();
for (const tuple of EXPERIMENTAL_ROUTE_TUPLES) {
  EXP_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  EXP_BY_ANY.set(tuple[1].toLowerCase(), tuple);
  EXP_BY_ANY.set(tuple[2].toLowerCase(), tuple);
}

const CANONICAL_AZ_BY_ANY = new Map<string, readonly [string, string]>();
for (const [slug, enSlug, englishKebab] of CANONICAL_AZ_ROUTE_TUPLES) {
  const pair: readonly [string, string] = [slug, enSlug];
  CANONICAL_AZ_BY_ANY.set(slug.toLowerCase(), pair);
  CANONICAL_AZ_BY_ANY.set(enSlug.toLowerCase(), pair);
  CANONICAL_AZ_BY_ANY.set(englishKebab.toLowerCase(), pair);
}

const EXPANDED_AZ_BY_ANY = new Map<string, readonly [string, string]>();
for (const tuple of EXPANDED_AZ_ROUTE_TUPLES) {
  EXPANDED_AZ_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  EXPANDED_AZ_BY_ANY.set(tuple[1].toLowerCase(), tuple);
}
for (const [alias, canonical] of Object.entries(EXPANDED_AZ_ROUTE_ALIASES_COMPACT)) {
  const target = EXPANDED_AZ_BY_ANY.get(canonical.toLowerCase());
  if (target) EXPANDED_AZ_BY_ANY.set(alias.toLowerCase(), target);
}

function findAnyAZSlugPair(rawSlug: string | undefined): { slug: string; enSlug: string } | undefined {
  if (!rawSlug) return undefined;
  const clean = rawSlug.trim().toLowerCase();
  const canonical = CANONICAL_AZ_BY_ANY.get(clean);
  if (canonical) return { slug: canonical[0], enSlug: canonical[1] };
  const expanded = EXPANDED_AZ_BY_ANY.get(clean);
  if (expanded) return { slug: expanded[0], enSlug: expanded[1] };
  return undefined;
}

const PATIENT_CONDITION_TR_TO_EN: Record<string, string> = {};
const PATIENT_CONDITION_EN_TO_TR: Record<string, string> = {};
for (const guide of PATIENT_GUIDE_REGISTRY) {
  for (const alias of guide.aliases) {
    PATIENT_CONDITION_TR_TO_EN[alias] = guide.enSlug;
    PATIENT_CONDITION_EN_TO_TR[alias] = guide.trSlug;
  }
}

function getLocalizedPatientConditionSlugCompact(rawTarget: string, lang: AppLanguage): string {
  const key = rawTarget.toLowerCase();
  if (lang === 'en') {
    return PATIENT_CONDITION_TR_TO_EN[key] || rawTarget;
  }
  return PATIENT_CONDITION_EN_TO_TR[key] || rawTarget;
}

const MEDCALC_BY_ANY = new Map<string, readonly [string, string, string]>();
for (const tuple of MEDCALC_ROUTE_TUPLES) {
  MEDCALC_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  MEDCALC_BY_ANY.set(tuple[1].toLowerCase(), tuple);
  MEDCALC_BY_ANY.set(tuple[2].toLowerCase(), tuple);
}

const LAB_ATLAS_BY_ANY = new Map<string, readonly [string, string, string]>();
for (const tuple of LAB_ATLAS_ROUTE_TUPLES) {
  LAB_ATLAS_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  LAB_ATLAS_BY_ANY.set(tuple[1].toLowerCase(), tuple);
  LAB_ATLAS_BY_ANY.set(tuple[2].toLowerCase(), tuple);
}

const MEDPSYCH_BY_ANY = new Map<string, readonly [string, string, string]>();
for (const tuple of MEDPSYCH_ROUTE_TUPLES) {
  MEDPSYCH_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  MEDPSYCH_BY_ANY.set(tuple[1].toLowerCase(), tuple);
  MEDPSYCH_BY_ANY.set(tuple[2].toLowerCase(), tuple);
}

const ADVERSE_EFFECT_BY_ANY = new Map<string, readonly [string, string]>();
for (const tuple of ADVERSE_EFFECT_ROUTE_TUPLES) {
  ADVERSE_EFFECT_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  ADVERSE_EFFECT_BY_ANY.set(tuple[1].toLowerCase(), tuple);
}

function findAdverseEffectTupleBySlug(rawSlug: string | undefined): readonly [string, string] | undefined {
  if (!rawSlug) return undefined;
  const clean = rawSlug.replace(/^\/+|\/+$/g, '').toLowerCase();
  const canonical = ADVERSE_EFFECTS_LEGACY_SLUGS_COMPACT[clean] || clean;
  return ADVERSE_EFFECT_BY_ANY.get(canonical);
}

const MERAK_BY_KEY = new Map<string, readonly [string, string, string]>();
for (const tuple of MERAK_CONCEPT_TUPLES) {
  MERAK_BY_KEY.set(tuple[0].toLowerCase(), tuple);
  MERAK_BY_KEY.set(tuple[1].toLowerCase(), tuple);
  MERAK_BY_KEY.set(tuple[2].toLowerCase(), tuple);
}

const RARE25_BY_KEY = new Map<string, readonly [string, string, string]>();
for (const tuple of RARE25_STANDALONE_TUPLES) {
  RARE25_BY_KEY.set(tuple[0].toLowerCase(), tuple);
  RARE25_BY_KEY.set(tuple[1].toLowerCase(), tuple);
  RARE25_BY_KEY.set(tuple[2].toLowerCase(), tuple);
}

function parseMerakTargetCompact(
  targetId?: string
):
  | { kind: 'discovery' }
  | { kind: 'archive'; page: number }
  | { kind: 'concept'; slugTr: string; slugEn: string }
  | null {
  if (!targetId) return { kind: 'discovery' };
  const cleaned = targetId.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!cleaned) return { kind: 'discovery' };

  if (cleaned === 'archive' || cleaned === 'arsiv') {
    return { kind: 'archive', page: 1 };
  }

  const pageMatch = cleaned.match(/^(?:archive|arsiv)\/(?:page|sayfa)\/(\d+)$/);
  if (pageMatch) {
    const pageNum = Number(pageMatch[1]);
    if (Number.isInteger(pageNum) && pageNum >= 1 && pageNum <= MERAK_ARCHIVE_TOTAL_PAGES_COMPACT) {
      return { kind: 'archive', page: pageNum };
    }
    return null;
  }

  const tuple = MERAK_BY_KEY.get(cleaned);
  if (tuple) {
    return { kind: 'concept', slugTr: tuple[1], slugEn: tuple[2] };
  }

  return null;
}

function getMerakArchiveTargetIdCompact(page = 1): string {
  const safePage = Number.isInteger(page) && page >= 2 && page <= MERAK_ARCHIVE_TOTAL_PAGES_COMPACT ? page : 1;
  return safePage === 1 ? 'archive' : `archive/page/${safePage}`;
}

const PHENOMENA_BY_LOWER = new Map<string, string>();
for (const id of PHENOMENA_STANDALONE_ROUTE_IDS) {
  PHENOMENA_BY_LOWER.set(id.toLowerCase(), id);
}

const SEXUAL_TOPIC_BY_ANY = new Map<string, readonly [string, string, string]>();
for (const tuple of SEXUAL_HEALTH_TOPIC_TUPLES) {
  SEXUAL_TOPIC_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  SEXUAL_TOPIC_BY_ANY.set(tuple[1].toLowerCase(), tuple);
  SEXUAL_TOPIC_BY_ANY.set(tuple[2].toLowerCase(), tuple);
}

function getLocalizedSexualHealthTargetSlugCompact(
  rawTargetId: string | undefined,
  lang: 'tr' | 'en'
): string | undefined {
  if (!rawTargetId) return undefined;
  const clean = rawTargetId.trim();
  if (clean.startsWith('modul/') || clean.startsWith('module/')) {
    const modSlug = clean.startsWith('modul/') ? clean.slice('modul/'.length) : clean.slice('module/'.length);
    const mod = findSexualHealthModuleBySlug(modSlug);
    if (mod) {
      return lang === 'en' ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`;
    }
    return lang === 'en' ? `module/${modSlug}` : `modul/${modSlug}`;
  }
  const modDirect = findSexualHealthModuleBySlug(clean);
  if (modDirect) {
    return lang === 'en' ? `module/${modDirect.enSlug}` : `modul/${modDirect.trSlug}`;
  }
  const topic = SEXUAL_TOPIC_BY_ANY.get(clean.toLowerCase());
  if (topic) {
    return lang === 'en' ? topic[2] : topic[1];
  }
  return clean;
}

const NEUROPSYCH_BY_ANY = new Map<string, readonly [string, string, string]>();
const NEUROPSYCH_BY_ID = new Map<string, readonly [string, string, string]>();
for (const tuple of NEUROPSYCH_TOPIC_TUPLES) {
  NEUROPSYCH_BY_ID.set(tuple[0].toLowerCase(), tuple);
  NEUROPSYCH_BY_ANY.set(tuple[0].toLowerCase(), tuple);
  NEUROPSYCH_BY_ANY.set(tuple[1].toLowerCase(), tuple);
  NEUROPSYCH_BY_ANY.set(tuple[2].toLowerCase(), tuple);
  if (tuple[0].startsWith('np-')) {
    NEUROPSYCH_BY_ANY.set(tuple[0].slice(3).toLowerCase(), tuple);
  }
}

function resolveNeuropsychTuple(ref?: string | null): readonly [string, string, string] | undefined {
  if (!ref) return undefined;
  const clean = ref.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean) return undefined;
  const exact = NEUROPSYCH_BY_ANY.get(clean);
  if (exact) return exact;
  if (/^[a-l][1-8]$/.test(clean)) {
    return NEUROPSYCH_BY_ID.get(`np-${clean}`);
  }
  return undefined;
}

export function getExperimentalSlug(targetId: string | undefined, lang: AppLanguage = 'tr'): string | undefined {
  if (!targetId) return undefined;
  const matched = EXP_BY_ANY.get(targetId.toLowerCase());
  if (matched) {
    return lang === 'en' ? matched[2] : matched[1];
  }
  return targetId;
}

/**
 * Generate clean bilingual URL path from route state with 1:1 symmetric TR <-> EN slugs.
 */
export function getRoutePath(
  portal: UserPortalMode,
  section?: NavSection,
  targetId?: string,
  lang: AppLanguage = 'tr'
): string {
  const isEn = lang === 'en';

  if (portal === 'home') {
    return isEn ? '/en' : '/';
  }

  if (portal === 'explore') {
    return isEn ? '/en/explore' : '/kesfet';
  }

  if (portal === 'resources') {
    return isEn ? '/en/resources' : '/kaynaklar';
  }

  if (portal === 'research') {
    return isEn ? '/en/research' : '/arastirmalar';
  }

  if (portal === 'evidence_hub') {
    return isEn ? '/en/evidence-hub' : '/kanit-merkezi';
  }

  if (portal === 'evidence_constellation') {
    return isEn ? '/en/evidence-constellation' : '/kanit-agi';
  }

  if (portal === 'medications_hub') {
    return isEn ? '/en/medications-hub' : '/ilaclar';
  }

  if (portal === 'prescribing_assistant') {
    return isEn ? '/en/prescribing-assistant' : '/receteleme-asistani';
  }

  if (portal === 'medcalc_hub') {
    const base = isEn ? '/en/clinical/medcalc' : '/klinik/hesaplayicilar';
    if (!targetId) return base;
    const matched = MEDCALC_BY_ANY.get(targetId.trim().toLowerCase());
    const localizedSlug = matched ? (isEn ? matched[2] : matched[1]) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'lab_atlas') {
    const base = isEn ? '/en/clinical/laboratory' : '/klinik/laboratuvar';
    if (!targetId) return base;
    const matched = LAB_ATLAS_BY_ANY.get(targetId.trim().toLowerCase());
    const localizedSlug = matched ? (isEn ? matched[2] : matched[1]) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'medpsych_nexus') {
    const base = isEn ? '/en/clinical/systemic-medicine' : '/klinik/sistemik-tip';
    if (!targetId) return base;
    const matched = MEDPSYCH_BY_ANY.get(targetId.trim().toLowerCase());
    const localizedSlug = matched ? (isEn ? matched[2] : matched[1]) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'adverse_effects') {
    const base = isEn
      ? '/en/psychiatric-side-effects-of-medications'
      : '/ilaclarin-psikiyatrik-yan-etkileri';
    if (!targetId) return base;
    const matched = findAdverseEffectTupleBySlug(targetId);
    const localizedSlug = matched ? (isEn ? matched[1] : matched[0]) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'merak') {
    const base = isEn ? '/en/curiosity' : '/merak';
    if (!targetId || targetId.startsWith('candidate:')) return base;
    const parsed = parseMerakTargetCompact(targetId);
    if (parsed?.kind === 'archive') {
      if (parsed.page <= 1) {
        return isEn ? `${base}/archive` : `${base}/arsiv`;
      }
      return isEn ? `${base}/archive/page/${parsed.page}` : `${base}/arsiv/sayfa/${parsed.page}`;
    }
    if (parsed?.kind === 'concept') {
      return `${base}/${encodeURIComponent(isEn ? parsed.slugEn : parsed.slugTr)}`;
    }
    const rare25 = RARE25_BY_KEY.get(targetId.trim().toLowerCase());
    if (rare25) {
      return `${base}/${encodeURIComponent(isEn ? rare25[2] : rare25[1])}`;
    }
    return `${base}/${encodeURIComponent(targetId)}`;
  }

  if (portal === 'psychopedia') {
    return isEn ? '/en/psychopedia' : '/psychopedia';
  }

  if (portal === 'phenomena') {
    const base = isEn ? '/en/phenomena' : '/phenomena';
    const matched = targetId ? PHENOMENA_BY_LOWER.get(targetId.trim().toLowerCase()) : undefined;
    if (matched) {
      return `${base}/${encodeURIComponent(matched)}`;
    }
    return base;
  }

  if (portal === 'experimental') {
    const expSlug = getExperimentalSlug(targetId, lang);
    if (isEn) {
      return expSlug ? `/en/experimental/${encodeURIComponent(expSlug)}` : '/en/experimental';
    }
    return expSlug ? `/deneysel/${encodeURIComponent(expSlug)}` : '/deneysel';
  }

  if (portal === 'about') {
    return isEn ? '/en/about' : '/hakkinda';
  }

  if (portal === 'journey') {
    return isEn ? '/en/journey' : '/hikayemiz';
  }

  if (portal === 'contact') {
    return isEn ? '/en/contact' : '/iletisim';
  }

  if (portal === 'legal') {
    return isEn ? '/en/terms' : '/kullanim-kosullari';
  }

  if (portal === 'child_psychiatry') {
    return isEn ? '/en/child-adolescent-psychiatry' : '/cocuk-ergen-psikiyatrisi';
  }

  if (portal === 'sexual_health') {
    const base = isEn ? '/en/sexuality-and-psychology' : '/cinsellik-ve-psikoloji';
    if (!targetId) return base;
    const localized = getLocalizedSexualHealthTargetSlugCompact(targetId, lang) || targetId;
    if (localized.startsWith('modul/') || localized.startsWith('module/')) {
      const idx = localized.indexOf('/');
      const prefix = localized.slice(0, idx);
      const slug = localized.slice(idx + 1);
      return `${base}/${prefix}/${encodeURIComponent(slug)}`;
    }
    return `${base}/${encodeURIComponent(localized)}`;
  }

  if (portal === 'neuropsychiatry') {
    const base = isEn ? '/en/neuropsychiatry' : '/noropsikiyatri';
    if (!targetId) return base;
    const clean = targetId.trim().replace(/^\/+|\/+$/g, '');
    if (clean.startsWith('cat:')) {
      const catCode = clean.slice(4).trim().toUpperCase();
      return catCode ? `${base}?cat=${encodeURIComponent(catCode)}` : base;
    }
    const matched = resolveNeuropsychTuple(clean);
    const localized = matched ? (isEn ? matched[2] : matched[1]) : clean;
    return `${base}/${encodeURIComponent(localized)}`;
  }

  if (portal === 'patient') {
    const base = isEn ? '/en/everyone' : '/bireysel';
    if (!targetId || targetId === 'hastaliklar' || targetId === 'disorders' || targetId === 'conditions') {
      if (!targetId) return base;
      return isEn ? `${base}/conditions` : `${base}/hastaliklar`;
    }
    if (
      targetId === 'yaklasimlar_bilgiler' ||
      targetId === 'yaklasimlar-ve-bilgiler' ||
      targetId === 'facts-myths'
    ) {
      return isEn ? `${base}/facts-myths` : `${base}/yaklasimlar-ve-bilgiler`;
    }
    if (targetId === 'terapiler' || targetId === 'therapies') {
      return isEn ? `${base}/therapies` : `${base}/terapiler`;
    }
    if (targetId === 'ilaclar_sss' || targetId === 'ilaclar-sss' || targetId === 'medications-faq') {
      return isEn ? `${base}/medications-faq` : `${base}/ilaclar-sss`;
    }
    if (targetId === 'acil_durumlar' || targetId === 'acil-durumlar' || targetId === 'emergency') {
      return isEn ? `${base}/emergency` : `${base}/acil-durumlar`;
    }
    if (targetId === 'belirtiler' || targetId === 'yaygin-sikayetler' || targetId === 'symptoms') {
      return isEn ? `${base}/symptoms` : `${base}/belirtiler`;
    }
    if (targetId.startsWith('belirtiler/') || targetId.startsWith('symptoms/')) {
      const rawSlug = targetId.startsWith('belirtiler/')
        ? targetId.slice('belirtiler/'.length)
        : targetId.slice('symptoms/'.length);
      const matchedAZ = findAnyAZSlugPair(rawSlug);
      const localizedSlug = matchedAZ
        ? isEn
          ? matchedAZ.enSlug
          : matchedAZ.slug
        : rawSlug;
      if (isEn) {
        return localizedSlug ? `${base}/symptoms/${encodeURIComponent(localizedSlug)}` : `${base}/symptoms`;
      }
      return localizedSlug ? `${base}/belirtiler/${encodeURIComponent(localizedSlug)}` : `${base}/belirtiler`;
    }
    const localizedConditionSlug = getLocalizedPatientConditionSlugCompact(targetId, lang);
    return isEn
      ? `${base}/condition/${encodeURIComponent(localizedConditionSlug)}`
      : `${base}/hastalik/${encodeURIComponent(localizedConditionSlug)}`;
  }

  if (portal === 'psychodynamic') {
    if (isEn) {
      return targetId ? `/en/psychodynamic/article/${encodeURIComponent(targetId)}` : '/en/psychodynamic';
    }
    return targetId ? `/psikodinamik/makale/${encodeURIComponent(targetId)}` : '/psikodinamik';
  }

  // Professional / Clinical portal
  if (!section) {
    return isEn ? '/en/clinical' : '/klinik';
  }
  const slug = isEn ? SECTION_TO_SLUG_EN[section] || 'calculators' : SECTION_TO_SLUG[section] || 'tablolar';
  const base = isEn ? '/en/clinical' : '/klinik';
  if (targetId) {
    return `${base}/${slug}/${encodeURIComponent(targetId)}`;
  }
  return `${base}/${slug}`;
}

function isValidPatientConditionSlug(rawSlug: string): boolean {
  const clean = rawSlug.toLowerCase();
  if (findPatientGuideBySlugOrKey(clean)) return true;
  return DISORDER_ID_LOWER_SET.has(clean);
}

function isValidClinicalTarget(section: NavSection, targetId?: string): boolean {
  if (!targetId) return true;
  if (section === 'disorders') return DISORDER_ID_SET.has(targetId);
  if (section === 'treatments') return MEDICATION_ID_SET.has(targetId);
  if (section === 'scales') return SCALE_ID_SET.has(targetId);
  if (section === 'emergency') return EMERGENCY_ID_SET.has(targetId);
  if (section === 'special_areas') return SPECIAL_AREA_ID_SET.has(targetId);
  return false;
}

/**
 * Parse an incoming path string (e.g. /klinik/tanilar/mdd or /en/clinical/disorders/mdd) into RouteState.
 * Validates entity slugs and exact segment counts so unknown paths resolve as isNotFound (preventing Soft 404s).
 */
export function resolveRouteFromPath(rawPath: string): RouteState {
  let cleaned = rawPath.trim();

  if (cleaned.startsWith('#')) {
    cleaned = cleaned.replace(/^#\/?/, '/');
  }

  cleaned = cleaned.split('?')[0].split('#')[0];
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }

  if (!cleaned || cleaned === '/') {
    return { portal: 'home', lang: 'tr' };
  }

  let allSegments: string[];
  try {
    allSegments = cleaned.split('/').filter(Boolean).map(decodeURIComponent);
  } catch {
    return { portal: 'home', lang: 'tr', isNotFound: true };
  }

  let lang: AppLanguage = 'tr';
  let segments = allSegments;

  if (allSegments[0]?.toLowerCase() === 'en') {
    lang = 'en';
    segments = allSegments.slice(1);
    if (segments.length === 0) {
      return { portal: 'home', lang: 'en' };
    }
  }

  const first = segments[0]?.toLowerCase();

  if (first === 'kesfet' || first === 'explore') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'explore', lang };
  }

  if (first === 'kaynaklar' || first === 'resources') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'resources', lang };
  }

  if (first === 'arastirmalar' || first === 'arastirma' || first === 'research') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'research', lang };
  }

  if (first === 'kanit-merkezi' || first === 'evidence-hub') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'evidence_hub', lang };
  }

  if (first === 'kanit-agi' || first === 'kanit-takimyildizi' || first === 'evidence-constellation') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'evidence_constellation', lang };
  }

  if (first === 'ilaclar' || first === 'medications-hub') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'medications_hub', lang };
  }

  if (first === 'receteleme-asistani' || first === 'prescribing-assistant') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'prescribing_assistant', lang };
  }

  if (first === 'psychopedia' || first === 'psikopedi') {
    if (segments.length === 2 && segments[1]?.toLowerCase() === 'phenomena') {
      return { portal: 'phenomena', lang };
    }
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'psychopedia', lang };
  }

  if (first === 'phenomena') {
    if (segments.length === 1) {
      return { portal: 'phenomena', lang };
    }
    if (segments.length === 2 && segments[1]) {
      const matchedPhen = PHENOMENA_BY_LOWER.get(segments[1].trim().toLowerCase());
      if (matchedPhen) {
        return { portal: 'phenomena', targetId: matchedPhen, lang };
      }
      return { portal: 'phenomena', targetId: segments[1], lang, isNotFound: true };
    }
    return { portal: 'phenomena', targetId: segments.slice(1).join('/'), lang, isNotFound: true };
  }

  if (first === 'deneysel' || first === 'experimental') {
    if (segments.length > 2) {
      return { portal: 'experimental', lang, isNotFound: true };
    }
    if (segments[1]) {
      const cleanExp = segments[1].toLowerCase();
      const matched = EXP_BY_ANY.get(cleanExp);
      if (!matched) {
        return { portal: 'experimental', targetId: segments[1], lang, isNotFound: true };
      }
      return { portal: 'experimental', targetId: segments[1], lang };
    }
    return { portal: 'experimental', lang };
  }

  if (first === 'hakkinda' || first === 'hakkimizda' || first === 'about') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'about', lang };
  }

  if (first === 'hikayemiz' || first === 'hikaye' || first === 'journey' || first === 'our-journey') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'journey', lang };
  }

  if (first === 'iletisim' || first === 'contact') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'contact', lang };
  }

  if (
    first === 'kullanim-kosullari' ||
    first === 'yasal-uyari' ||
    first === 'yasal' ||
    first === 'gizlilik' ||
    first === 'terms' ||
    first === 'legal' ||
    first === 'privacy'
  ) {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'legal', lang };
  }

  if (first === 'cocuk-ergen-psikiyatrisi' || first === 'child-adolescent-psychiatry' || first === 'child-psychiatry') {
    if (segments.length !== 1) return { portal: 'home', lang, isNotFound: true };
    return { portal: 'child_psychiatry', lang };
  }

  if (first === 'merak' || first === 'curiosity') {
    if (segments.length === 1) {
      return { portal: 'merak', lang };
    }
    const second = segments[1]?.toLowerCase();
    if (second === 'arsiv' || second === 'archive') {
      if (segments.length === 2) {
        return { portal: 'merak', targetId: 'archive', lang };
      }
      const third = segments[2]?.toLowerCase();
      if ((third === 'sayfa' || third === 'page') && segments.length === 4 && /^\d+$/.test(segments[3])) {
        const pageNum = Number(segments[3]);
        if (pageNum >= 1 && pageNum <= MERAK_ARCHIVE_TOTAL_PAGES_COMPACT) {
          return { portal: 'merak', targetId: getMerakArchiveTargetIdCompact(pageNum), lang };
        }
      }
      return { portal: 'merak', targetId: segments.slice(1).join('/'), lang, isNotFound: true };
    }
    if (segments.length === 2 && segments[1]) {
      const parsedConcept = parseMerakTargetCompact(segments[1]);
      if (parsedConcept?.kind === 'concept') {
        return {
          portal: 'merak',
          targetId: lang === 'en' ? parsedConcept.slugEn : parsedConcept.slugTr,
          lang
        };
      }
      const rare25 = RARE25_BY_KEY.get(segments[1].trim().toLowerCase());
      if (rare25) {
        return {
          portal: 'merak',
          targetId: lang === 'en' ? rare25[2] : rare25[1],
          lang
        };
      }
      return { portal: 'merak', targetId: segments[1], lang, isNotFound: true };
    }
    return { portal: 'merak', targetId: segments.slice(1).join('/'), lang, isNotFound: true };
  }

  if (first === 'cinsellik-ve-psikoloji' || first === 'sexuality-and-psychology') {
    if (segments.length === 1) {
      return { portal: 'sexual_health', lang };
    }
    const second = segments[1]?.toLowerCase();
    if (second === 'modul' || second === 'module') {
      if (segments.length !== 3 || !segments[2]) {
        return { portal: 'sexual_health', lang, isNotFound: true };
      }
      const mod = findSexualHealthModuleBySlug(segments[2]);
      if (!mod) {
        return { portal: 'sexual_health', targetId: `${second}/${segments[2]}`, lang, isNotFound: true };
      }
      return {
        portal: 'sexual_health',
        targetId: lang === 'en' ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`,
        lang
      };
    }
    if (segments.length === 2 && segments[1]) {
      const topic = SEXUAL_TOPIC_BY_ANY.get(segments[1].trim().toLowerCase());
      if (!topic) {
        return { portal: 'sexual_health', targetId: segments[1], lang, isNotFound: true };
      }
      return {
        portal: 'sexual_health',
        targetId: lang === 'en' ? topic[2] : topic[1],
        lang
      };
    }
    return { portal: 'sexual_health', lang, isNotFound: true };
  }

  if (first === 'noropsikiyatri' || first === 'neuropsychiatry') {
    if (segments.length === 1) {
      return { portal: 'neuropsychiatry', lang };
    }
    if (segments.length === 2 && segments[1]) {
      const topic = resolveNeuropsychTuple(segments[1]);
      if (!topic) {
        return { portal: 'neuropsychiatry', targetId: segments[1], lang, isNotFound: true };
      }
      return {
        portal: 'neuropsychiatry',
        targetId: lang === 'en' ? topic[2] : topic[1],
        lang
      };
    }
    return { portal: 'neuropsychiatry', lang, isNotFound: true };
  }

  if (
    first === 'ilaclarin-psikiyatrik-yan-etkileri' ||
    first === 'psychiatric-side-effects-of-medications'
  ) {
    if (segments.length === 1) {
      return { portal: 'adverse_effects', lang };
    }
    if (segments.length === 2 && segments[1]) {
      const matchedArticle = findAdverseEffectTupleBySlug(segments[1]);
      if (!matchedArticle) {
        return { portal: 'adverse_effects', targetId: segments[1], lang, isNotFound: true };
      }
      return {
        portal: 'adverse_effects',
        targetId: lang === 'en' ? matchedArticle[1] : matchedArticle[0],
        lang
      };
    }
    return { portal: 'adverse_effects', lang, isNotFound: true };
  }

  // 1. Bireysel / Everyone / Patient Portal
  if (first === 'bireysel' || first === 'patient' || first === 'everyone') {
    if (segments.length === 1) {
      return { portal: 'patient', lang };
    }
    const second = segments[1]?.toLowerCase();
    if (second === 'hastalik' || second === 'condition') {
      if (segments.length !== 3 || !segments[2] || !isValidPatientConditionSlug(segments[2])) {
        return { portal: 'patient', targetId: segments[2], lang, isNotFound: true };
      }
      return { portal: 'patient', targetId: segments[2], lang };
    }
    if (second === 'conditions' || second === 'hastaliklar' || second === 'disorders') {
      if (segments.length !== 2) return { portal: 'patient', lang, isNotFound: true };
      return { portal: 'patient', targetId: 'hastaliklar', lang };
    }
    if (second === 'belirtiler' || second === 'yaygin-sikayetler' || second === 'symptoms') {
      if (segments.length > 3) return { portal: 'patient', lang, isNotFound: true };
      if (segments[2]) {
        const resolvedAZ = findAnyAZSlugPair(segments[2]);
        if (!resolvedAZ) {
          return { portal: 'patient', targetId: `belirtiler/${segments[2]}`, lang, isNotFound: true };
        }
        return {
          portal: 'patient',
          targetId: `belirtiler/${resolvedAZ.slug}`,
          lang
        };
      }
      return { portal: 'patient', targetId: 'belirtiler', lang };
    }
    if (second === 'terapiler' || second === 'therapies') {
      if (segments.length !== 2) return { portal: 'patient', lang, isNotFound: true };
      return { portal: 'patient', targetId: 'terapiler', lang };
    }
    if (second === 'ilaclar-sss' || second === 'ilaclar_sss' || second === 'medications-faq') {
      if (segments.length !== 2) return { portal: 'patient', lang, isNotFound: true };
      return { portal: 'patient', targetId: 'ilaclar-sss', lang };
    }
    if (second === 'yaklasimlar-ve-bilgiler' || second === 'yaklasimlar_bilgiler' || second === 'facts-myths') {
      if (segments.length !== 2) return { portal: 'patient', lang, isNotFound: true };
      return { portal: 'patient', targetId: 'yaklasimlar-ve-bilgiler', lang };
    }
    if (second === 'acil-durumlar' || second === 'acil_durumlar' || second === 'emergency') {
      if (segments.length !== 2) return { portal: 'patient', lang, isNotFound: true };
      return { portal: 'patient', targetId: 'acil-durumlar', lang };
    }
    return { portal: 'patient', targetId: second, lang, isNotFound: true };
  }

  // 2. Psikodinamik / Psychodynamic Portal
  if (first === 'psikodinamik' || first === 'psychodynamic') {
    if (segments.length === 1) {
      return { portal: 'psychodynamic', lang };
    }
    const second = segments[1]?.toLowerCase();
    const hasArticlePrefix = second === 'makale' || second === 'article';
    if (hasArticlePrefix && (segments.length !== 3 || !segments[2])) {
      return { portal: 'psychodynamic', lang, isNotFound: true };
    }
    if (!hasArticlePrefix && segments.length > 2) {
      return { portal: 'psychodynamic', lang, isNotFound: true };
    }
    const rawArticleId = hasArticlePrefix ? segments[2] : segments[1];
    if (!/^\d+$/.test(rawArticleId)) {
      return { portal: 'psychodynamic', targetId: rawArticleId, lang, isNotFound: true };
    }
    const numId = Number(rawArticleId);
    if (!Number.isInteger(numId) || !PSYCHODYNAMIC_TITLES[numId]) {
      return { portal: 'psychodynamic', targetId: rawArticleId, lang, isNotFound: true };
    }
    return { portal: 'psychodynamic', targetId: String(numId), lang };
  }

  // 3. Klinik / Clinical / Professional Portal
  if (first === 'klinik' || first === 'professional' || first === 'clinical') {
    if (segments.length === 1) {
      return { portal: 'professional', lang };
    }
    if (segments.length > 3) {
      return { portal: 'professional', lang, isNotFound: true };
    }
    const second = segments[1]?.toLowerCase();
    if (second === 'hesaplayicilar' || second === 'medcalc') {
      if (segments.length === 2) {
        return { portal: 'medcalc_hub', lang };
      }
      const matchedCalc = segments[2] ? MEDCALC_BY_ANY.get(segments[2].trim().toLowerCase()) : undefined;
      if (!matchedCalc) {
        return { portal: 'medcalc_hub', targetId: segments[2], lang, isNotFound: true };
      }
      return {
        portal: 'medcalc_hub',
        targetId: lang === 'en' ? matchedCalc[2] : matchedCalc[1],
        lang
      };
    }
    if (second === 'laboratuvar' || second === 'laboratory') {
      if (segments.length === 2) {
        return { portal: 'lab_atlas', lang };
      }
      const matchedLab = segments[2] ? LAB_ATLAS_BY_ANY.get(segments[2].trim().toLowerCase()) : undefined;
      if (!matchedLab) {
        return { portal: 'lab_atlas', targetId: segments[2], lang, isNotFound: true };
      }
      return {
        portal: 'lab_atlas',
        targetId: lang === 'en' ? matchedLab[2] : matchedLab[1],
        lang
      };
    }
    if (second === 'sistemik-tip' || second === 'systemic-medicine') {
      if (segments.length === 2) {
        return { portal: 'medpsych_nexus', lang };
      }
      const matchedTopic = segments[2] ? MEDPSYCH_BY_ANY.get(segments[2].trim().toLowerCase()) : undefined;
      if (!matchedTopic) {
        return { portal: 'medpsych_nexus', targetId: segments[2], lang, isNotFound: true };
      }
      return {
        portal: 'medpsych_nexus',
        targetId: lang === 'en' ? matchedTopic[2] : matchedTopic[1],
        lang
      };
    }
    const section = second ? SLUG_TO_SECTION[second] : undefined;
    if (section) {
      const targetId = segments[2];
      if (targetId && !isValidClinicalTarget(section, targetId)) {
        return { portal: 'professional', section, targetId, lang, isNotFound: true };
      }
      return {
        portal: 'professional',
        section,
        targetId,
        lang
      };
    }
    return { portal: 'professional', section: 'tables', lang, isNotFound: true };
  }

  // 4. Direct top-level shortcuts (e.g. /tanilar/mdd -> /klinik/tanilar/mdd)
  if (SLUG_TO_SECTION[first]) {
    if (segments.length > 2) {
      return { portal: 'professional', lang, isNotFound: true };
    }
    const section = SLUG_TO_SECTION[first];
    const targetId = segments[1];
    if (targetId && !isValidClinicalTarget(section, targetId)) {
      return { portal: 'professional', section, targetId, lang, isNotFound: true };
    }
    return {
      portal: 'professional',
      section,
      targetId,
      lang
    };
  }

  return { portal: 'home', lang, isNotFound: true };
}

/**
 * Determine whether a route should carry noindex, follow (only true 404 routes).
 * Pending medical review / under development status never triggers automatic noindex.
 */
export function isNoIndexRoute(route: RouteState): boolean {
  return Boolean(route.isNotFound);
}
