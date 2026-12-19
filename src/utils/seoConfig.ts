// src/utils/seoConfig.ts
import { AppLanguage, NavSection, UserPortalMode } from '../types';
import { DISORDERS_DATA } from '../data/disordersData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { SCALES_DATA } from '../data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../data/specialAreasData';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';
import {
  ENGLISH_DISORDER_GUIDES,
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  ENGLISH_EMERGENCY_META,
  ENGLISH_SPECIAL_AREA_META,
  ENGLISH_SCALE_TITLES,
  ENGLISH_SCALE_CODES,
  ENGLISH_DISORDER_NAMES,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_DRUG_CLASS,
  cleanEnglishBrandList,
  EN_EXP_BY_KEY,
  EN_EXP_BY_TR_SLUG,
  EN_EXP_BY_EN_SLUG,
  getEnglishSymptomSeo,
  getEnglishDisorderSeo,
  getEnglishMedicationSeo
} from '../i18n/enContentMap';
import {
  findAnyAZEntryBySlug,
  findSymptomByAnySlug,
  getLocalizedPatientConditionSlug,
  getLocalizedSymptom,
  getSymptomEnSlug
} from '../i18n/enSymptomsData';
import { getLocalizedDisorder, getLocalizedMedication } from '../i18n/enClinicalData';
import {
  ACTIVE_PATIENT_CONDITION_PAIRS_FROM_REGISTRY,
  DRAFT_PATIENT_CONDITION_KEYS_FROM_REGISTRY,
  findPatientGuideBySlugOrKey,
  isDraftPatientGuideTarget
} from '../data/publicationRegistry';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../data/psychiatryAZ/expandedAZRouteIndex';
import { MEDCALC_META_ITEMS, findMedCalcBySlug } from '../data/medCalcMeta';
import { LAB_ATLAS_META_ITEMS, findLabAtlasMetaBySlug } from '../data/labAtlasMeta';
import { MEDPSYCH_META_ITEMS, findMedPsychMetaBySlug } from '../data/medPsychNexusMeta';
import {
  ADVERSE_EFFECTS_BIBLIOGRAPHY_57,
  findAdverseEffectArticleBySlug
} from '../data/psychiatricAdverseEffectsData';
import {
  MERAK_ARCHIVE_TOTAL_PAGES,
  MERAK_CATEGORIES_MAP,
  MERAK_EDITORIAL_NOTE,
  MERAK_ENTRIES,
  MERAK_SOURCES,
  getMerakArchiveTargetId,
  getMerakSourcesForEntry,
  parseMerakTarget
} from '../data/merakData';
import {
  PHENOMENA_CATEGORIES_MAP,
  findPhenomenaStandaloneBySlug,
  getPhenomenaStandaloneSummary
} from '../data/phenomenaData';
import { findRare25StandaloneBySlug } from '../data/psychopediaAddendumData';
import { SEO_VERIFIED_DATES } from '../data/seoLastmodDates.generated';
import {
  SEXUAL_HEALTH_MODULES,
  SEXUAL_HEALTH_TOPICS,
  SEXUAL_HEALTH_TEXTBOOKS,
  SEXUAL_HEALTH_GUIDELINES,
  SEXUAL_HEALTH_BIBLIOGRAPHY_MAP,
  findSexualHealthModuleBySlug,
  findSexualHealthTopicBySlug,
  getLocalizedSexualHealthTargetSlug
} from '../data/sexualHealthData';
import {
  NEUROPSYCHIATRY_CATEGORIES,
  NEUROPSYCHIATRY_CATEGORY_MAP,
  NEUROPSYCHIATRY_TOPICS,
  findNeuropsychTopicBySlug,
  getLocalizedNeuropsychSlug
} from '../data/neuropsychiatry';

import {
  ALLOWED_ECOSYSTEM_HOSTS,
  DEFAULT_PRIMARY_DOMAIN,
  EDITORIAL_CONTACT_EMAIL,
  getSecondaryMainDomains,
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

export const ACTIVE_PATIENT_CONDITION_PAIRS: Array<{ tr: string; en: string; guideKey: keyof typeof ENGLISH_DISORDER_GUIDES }> =
  ACTIVE_PATIENT_CONDITION_PAIRS_FROM_REGISTRY as Array<{
    tr: string;
    en: string;
    guideKey: keyof typeof ENGLISH_DISORDER_GUIDES;
  }>;

/**
 * Patient guide topics that currently display an editorial draft placeholder.
 * Derived dynamically from centralized src/data/publicationRegistry.ts.
 */
export const DRAFT_PATIENT_CONDITION_KEYS = DRAFT_PATIENT_CONDITION_KEYS_FROM_REGISTRY;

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

export function getExperimentalSlug(targetId: string | undefined, lang: AppLanguage = 'tr'): string | undefined {
  if (!targetId) return undefined;
  const clean = targetId.toLowerCase();
  const matched = EN_EXP_BY_KEY[clean] || EN_EXP_BY_TR_SLUG[clean] || EN_EXP_BY_EN_SLUG[clean];
  if (matched) {
    return lang === 'en' ? matched.enSlug : matched.trSlug;
  }
  return targetId;
}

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

function normalizeBrandSuffix(title: string): string {
  return title
    .replace(/\|\s*PSİKİYATRİ\s*$/i, '| TRPsikiyatri')
    .replace(/\|\s*PSYCHIATRY\s*$/i, '| TRPsikiyatri');
}

function getCanonicalAuthorNode(lang: AppLanguage) {
  return {
    '@type': 'Person',
    '@id': `${PRODUCTION_DOMAIN}/#author`,
    name: 'Dr. Mehmet Doğuş Sönmez',
    alternateName: ['Dr. Doğuş Sönmez'],
    jobTitle: lang === 'en' ? 'Medical Doctor Working in Psychiatry' : 'Psikiyatri Doktoru',
    url: `${PRODUCTION_DOMAIN}${lang === 'en' ? '/en/about' : '/hakkinda'}`,
    description:
      lang === 'en'
        ? 'Independent physician-led scientific editor and founder of TRPsikiyatri and TRPsych Labs.'
        : 'TRPsikiyatri ve TRPsych Labs kurucusu; bağımsız hekim liderliğinde bilimsel psikiyatri içerik editörü.'
  };
}

function getCanonicalOrganizationNode(lang: AppLanguage) {
  const envMeta =
    typeof import.meta !== 'undefined'
      ? (import.meta as unknown as { env?: Record<string, string> })?.env
      : undefined;
  const contactEmail = (envMeta?.VITE_SITE_CONTACT_EMAIL || EDITORIAL_CONTACT_EMAIL).trim();
  const contactPhone = (envMeta?.VITE_SITE_CONTACT_PHONE || '').trim();

  const contactPoint: Record<string, unknown> = {
    '@type': 'ContactPoint',
    contactType: 'editorial support',
    url: `${PRODUCTION_DOMAIN}${lang === 'en' ? '/en/contact' : '/iletisim'}`,
    availableLanguage: ['Turkish', 'English']
  };
  if (contactEmail) {
    contactPoint.email = contactEmail;
  }

  const secondaryDomains = getSecondaryMainDomains(PRODUCTION_DOMAIN);

  const node: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${PRODUCTION_DOMAIN}/#organization`,
    name: 'TRPsych Labs',
    alternateName: ['TRPsikiyatri', 'trpsikiyatri.com', 'psikiyatri.io'],
    url: `${PRODUCTION_DOMAIN}/`,
    ...(secondaryDomains.length > 0 ? { sameAs: secondaryDomains } : {}),
    logo: {
      '@type': 'ImageObject',
      url: `${PRODUCTION_DOMAIN}/og-cover.jpg`,
      width: 1200,
      height: 800
    },
    description:
      lang === 'en'
        ? 'Independent physician-led psychiatry education, psychopharmacology, and clinical decision-support initiative.'
        : 'Bağımsız, hekim liderliğinde psikiyatri eğitimi, psikofarmakoloji ve klinik karar destek yazılım girişimi.',
    founder: { '@id': `${PRODUCTION_DOMAIN}/#author` },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'TR'
    },
    contactPoint
  };

  if (contactEmail) {
    node.email = contactEmail;
  }
  if (contactPhone) {
    node.telephone = contactPhone;
  }

  return node;
}

function getCanonicalWebAppNode(lang: AppLanguage) {
  return {
    '@type': 'WebApplication',
    '@id': `${PRODUCTION_DOMAIN}/#webapp`,
    name:
      lang === 'en'
        ? 'TRPsikiyatri Clinical Decision Support & Psychopharmacology Platform'
        : 'TRPsikiyatri Klinik Karar Destek ve Psikofarmakoloji Platformu',
    url: `${PRODUCTION_DOMAIN}${lang === 'en' ? '/en/clinical' : '/klinik'}`,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'All',
    inLanguage: ['tr-TR', 'en-US'],
    description:
      lang === 'en'
        ? `${DISORDERS_DATA.length} psychiatric disorder guides, ${MEDICATIONS_DATA.length} psychotropic monographs, QTc/CrCl/CYP450 calculators, ${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} validated interactive clinical scales, and 10 interactive 3D neurobiology laboratories.`
        : `${DISORDERS_DATA.length} psikiyatrik tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, QTc/CrCl/CYP450 hesaplayıcıları, ${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} valide edilmiş interaktif klinik ölçek ve 10 interaktif 3D nörobiyoloji laboratuvarı.`,
    author: { '@id': `${PRODUCTION_DOMAIN}/#author` },
    publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: lang === 'en' ? 'USD' : 'TRY'
    }
  };
}

function sliceAtWordBoundary(text: string, maxLength = 155): string {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const safe = lastSpace > Math.floor(maxLength * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${safe.replace(/[,:;.\-–—\s]+$/g, '')}…`;
}

function buildBreadcrumbs(route: RouteState, pageLabel: string, canonicalUrl: string): SeoBreadcrumb[] {
  const isEn = route.lang === 'en';
  const homeUrl = isEn ? `${PRODUCTION_DOMAIN}/en` : `${PRODUCTION_DOMAIN}/`;
  const crumbs: SeoBreadcrumb[] = [
    { name: isEn ? 'TRPsikiyatri Home' : 'TRPsikiyatri Ana Sayfa', url: homeUrl }
  ];

  if (route.portal === 'home') {
    return crumbs;
  }

  if (route.portal === 'explore') {
    crumbs.push({ name: isEn ? 'Explore' : 'Keşfet', url: canonicalUrl });
    return crumbs;
  }

  if (route.portal === 'patient') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('patient', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri', url: portalUrl });
    if (route.targetId?.startsWith('belirtiler/') || route.targetId?.startsWith('symptoms/')) {
      const azUrl = `${PRODUCTION_DOMAIN}${getRoutePath('patient', undefined, 'belirtiler', route.lang)}`;
      crumbs.push({ name: isEn ? 'Symptoms & Psychiatry A–Z' : 'Belirtiler & Psikiyatri A–Z', url: azUrl });
    }
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'professional') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: portalUrl });
    if (route.section) {
      const secNamesTr: Record<NavSection, string> = {
        tables: 'Klinik Hesaplayıcılar',
        assessment: 'Klinik Değerlendirme',
        scales: 'Klinik Ölçekler',
        disorders: 'Psikiyatrik Tanılar',
        treatments: 'İlaçlar ve Tedaviler',
        emergency: 'Acil Psikiyatri',
        special_areas: 'Özel Alanlar',
        references: 'Klinik Kılavuzlar'
      };
      const secNamesEn: Record<NavSection, string> = {
        tables: 'Clinical Calculators',
        assessment: 'Clinical Assessment',
        scales: 'Clinical Scales',
        disorders: 'Psychiatric Disorders',
        treatments: 'Medications & Treatments',
        emergency: 'Emergency Psychiatry',
        special_areas: 'Special Areas',
        references: 'Clinical Guidelines'
      };
      const secUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', route.section, undefined, route.lang)}`;
      crumbs.push({ name: isEn ? secNamesEn[route.section] : secNamesTr[route.section], url: secUrl });
      if (route.targetId) {
        crumbs.push({ name: pageLabel, url: canonicalUrl });
      }
    }
    return crumbs;
  }

  if (route.portal === 'psychodynamic') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('psychodynamic', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Psychodynamic Insights' : 'Psikodinamik İçgörüler', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'experimental') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('experimental', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Experimental 3D Lab' : 'Deneysel 3D Laboratuvar', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'research') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('research', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Research Hub' : 'Araştırmalar', url: base });
    return crumbs;
  }

  if (route.portal === 'evidence_hub') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('evidence_hub', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Evidence Hub' : 'Bilimsel Kanıt Merkezi', url: base });
    return crumbs;
  }

  if (route.portal === 'evidence_constellation') {
    const hubUrl = `${PRODUCTION_DOMAIN}${getRoutePath('evidence_hub', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('evidence_constellation', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Evidence Hub' : 'Bilimsel Kanıt Merkezi', url: hubUrl });
    crumbs.push({ name: isEn ? 'Evidence Constellation' : 'Kanıt Ağı', url: base });
    return crumbs;
  }

  if (route.portal === 'prescribing_assistant') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('prescribing_assistant', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı', url: base });
    return crumbs;
  }

  if (route.portal === 'medcalc_hub') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('medcalc_hub', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: 'MedCalc Hub', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'lab_atlas') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('lab_atlas', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: 'LabAtlas', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'medpsych_nexus') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('medpsych_nexus', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({ name: 'MedPsych Nexus', url: base });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'adverse_effects') {
    const clinUrl = `${PRODUCTION_DOMAIN}${getRoutePath('professional', undefined, undefined, route.lang)}`;
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('adverse_effects', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Clinical Portal' : 'Klinik Portal', url: clinUrl });
    crumbs.push({
      name: isEn ? 'Psychiatric Side Effects Atlas' : 'Psikiyatrik Yan Etkiler Atlası',
      url: base
    });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'merak') {
    const base = `${PRODUCTION_DOMAIN}${getRoutePath('merak', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'The Curiosity Lab' : 'Merak Keşif Alanı', url: base });
    if (route.targetId) {
      const parsed = parseMerakTarget(route.targetId);
      if (parsed?.kind === 'archive' && parsed.page > 1) {
        const archiveBase = `${PRODUCTION_DOMAIN}${getRoutePath('merak', undefined, 'archive', route.lang)}`;
        crumbs.push({ name: isEn ? 'Archive' : 'Arşiv', url: archiveBase });
      }
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'psychopedia') {
    crumbs.push({ name: 'Psychopedia', url: canonicalUrl });
    return crumbs;
  }

  if (route.portal === 'phenomena') {
    const hubUrl = `${PRODUCTION_DOMAIN}${getRoutePath('psychopedia', undefined, undefined, route.lang)}`;
    const phenBaseUrl = `${PRODUCTION_DOMAIN}${getRoutePath('phenomena', undefined, undefined, route.lang)}`;
    crumbs.push({ name: 'Psychopedia', url: hubUrl });
    crumbs.push({ name: 'Phenomena', url: phenBaseUrl });
    if (route.targetId) {
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'child_psychiatry') {
    crumbs.push({ name: isEn ? 'Child & Adolescent Psychiatry' : 'Çocuk & Ergen Psikiyatrisi', url: canonicalUrl });
    return crumbs;
  }

  if (route.portal === 'sexual_health') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('sexual_health', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji', url: portalUrl });
    if (route.targetId) {
      if (route.targetId.startsWith('modul/') || route.targetId.startsWith('module/')) {
        crumbs.push({ name: pageLabel, url: canonicalUrl });
      } else {
        const topic = findSexualHealthTopicBySlug(route.targetId);
        const mod = topic ? SEXUAL_HEALTH_MODULES.find((m) => m.id === topic.moduleId) : undefined;
        if (mod) {
          const modPath = getRoutePath(
            'sexual_health',
            undefined,
            isEn ? `module/${mod.enSlug}` : `modul/${mod.trSlug}`,
            route.lang
          );
          crumbs.push({
            name: isEn ? mod.titleEn : mod.titleTr,
            url: `${PRODUCTION_DOMAIN}${modPath}`
          });
        }
        crumbs.push({ name: pageLabel, url: canonicalUrl });
      }
    }
    return crumbs;
  }

  if (route.portal === 'neuropsychiatry') {
    const portalUrl = `${PRODUCTION_DOMAIN}${getRoutePath('neuropsychiatry', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri', url: portalUrl });
    if (route.targetId && !route.targetId.startsWith('cat:')) {
      const topic = findNeuropsychTopicBySlug(route.targetId);
      const cat = topic ? NEUROPSYCHIATRY_CATEGORY_MAP[topic.categoryId] : undefined;
      if (cat) {
        crumbs.push({
          name: `${cat.code} · ${isEn ? cat.nameEn : cat.nameTr}`,
          url: `${portalUrl}?cat=${cat.code}`
        });
      }
      crumbs.push({ name: pageLabel, url: canonicalUrl });
    }
    return crumbs;
  }

  if (route.portal === 'journey') {
    const aboutUrl = `${PRODUCTION_DOMAIN}${getRoutePath('about', undefined, undefined, route.lang)}`;
    crumbs.push({ name: isEn ? 'About' : 'Hakkında', url: aboutUrl });
    crumbs.push({ name: isEn ? 'Our Journey' : 'Hikâyemiz', url: canonicalUrl });
    return crumbs;
  }

  crumbs.push({ name: pageLabel, url: canonicalUrl });
  return crumbs;
}

function buildRouteJsonLd(
  route: RouteState,
  title: string,
  description: string,
  canonicalUrl: string,
  breadcrumbs: SeoBreadcrumb[],
  extraNodes: Array<Record<string, unknown>> = [],
  citations?: string[],
  dateModified?: string
): Record<string, unknown> {
  const lang: AppLanguage = route.lang === 'en' ? 'en' : 'tr';
  const inLanguage = lang === 'en' ? 'en-US' : 'tr-TR';

  const pageType =
    route.portal === 'about' || route.portal === 'journey'
      ? 'AboutPage'
      : route.portal === 'contact'
        ? 'ContactPage'
        : route.portal === 'psychodynamic' && route.targetId
          ? 'Article'
          : 'MedicalWebPage';

  const includeWebApp =
    route.portal === 'home' ||
    route.portal === 'professional' ||
    route.portal === 'prescribing_assistant' ||
    route.portal === 'evidence_hub' ||
    route.portal === 'evidence_constellation' ||
    route.portal === 'experimental';

  const normalizedExtraNodes = extraNodes.map((node) => {
    const nodeType = String(node['@type'] || '');
    if (node['@id']) return node;
    if (nodeType === 'FAQPage') {
      return { '@id': `${canonicalUrl}#faq`, ...node };
    }
    if (nodeType === 'DefinedTerm' || nodeType === 'MedicalCondition' || nodeType === 'Drug') {
      return { '@id': `${canonicalUrl}#entity`, ...node };
    }
    return node;
  });

  const entityNode = normalizedExtraNodes.find((n) => String(n['@id'] || '').endsWith('#entity'));
  const faqNode = normalizedExtraNodes.find((n) => String(n['@id'] || '').endsWith('#faq'));

  const webpageNode: Record<string, unknown> = {
    '@type': pageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage,
    isPartOf: { '@id': `${PRODUCTION_DOMAIN}/#website` },
    author: { '@id': `${PRODUCTION_DOMAIN}/#author` },
    publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${PRODUCTION_DOMAIN}/og-cover.jpg`
    }
  };

  if (entityNode?.['@id']) {
    webpageNode.mainEntity = { '@id': String(entityNode['@id']) };
  } else if (faqNode?.['@id']) {
    webpageNode.mainEntity = { '@id': String(faqNode['@id']) };
  } else if (includeWebApp && (!route.targetId || route.portal === 'home')) {
    webpageNode.mainEntity = { '@id': `${PRODUCTION_DOMAIN}/#webapp` };
  }

  if (dateModified) {
    webpageNode.dateModified = dateModified;
  }

  if (citations && citations.length > 0) {
    webpageNode.citation = citations.slice(0, 8);
  }

  if (pageType === 'MedicalWebPage') {
    webpageNode.medicalAudience =
      route.portal === 'professional' ||
      route.portal === 'prescribing_assistant' ||
      route.portal === 'evidence_hub' ||
      route.portal === 'evidence_constellation' ||
      route.portal === 'medcalc_hub' ||
      route.portal === 'lab_atlas' ||
      route.portal === 'medpsych_nexus' ||
      route.portal === 'adverse_effects'
        ? [{ '@type': 'MedicalAudience', audienceType: 'Clinician' }]
        : route.portal === 'patient'
          ? [{ '@type': 'MedicalAudience', audienceType: 'Patient' }]
          : [
              { '@type': 'MedicalAudience', audienceType: 'Patient' },
              { '@type': 'MedicalAudience', audienceType: 'Clinician' }
            ];
  }

  if (pageType === 'Article') {
    webpageNode.headline = title;
  }

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': `${PRODUCTION_DOMAIN}/#website`,
      url: `${PRODUCTION_DOMAIN}/`,
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAMES,
      inLanguage: ['tr-TR', 'en-US'],
      publisher: { '@id': `${PRODUCTION_DOMAIN}/#organization` }
    },
    getCanonicalOrganizationNode(lang),
    getCanonicalAuthorNode(lang),
    ...(includeWebApp ? [getCanonicalWebAppNode(lang)] : []),
    webpageNode,
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumbs`,
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.url
      }))
    },
    ...normalizedExtraNodes
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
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

  if (portal === 'prescribing_assistant') {
    return isEn ? '/en/prescribing-assistant' : '/receteleme-asistani';
  }

  if (portal === 'medcalc_hub') {
    const base = isEn ? '/en/clinical/medcalc' : '/klinik/hesaplayicilar';
    if (!targetId) return base;
    const matched = findMedCalcBySlug(targetId);
    const localizedSlug = matched ? (isEn ? matched.enSlug : matched.trSlug) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'lab_atlas') {
    const base = isEn ? '/en/clinical/laboratory' : '/klinik/laboratuvar';
    if (!targetId) return base;
    const matched = findLabAtlasMetaBySlug(targetId);
    const localizedSlug = matched ? (isEn ? matched.enSlug : matched.trSlug) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'medpsych_nexus') {
    const base = isEn ? '/en/clinical/systemic-medicine' : '/klinik/sistemik-tip';
    if (!targetId) return base;
    const matched = findMedPsychMetaBySlug(targetId);
    const localizedSlug = matched ? (isEn ? matched.enSlug : matched.trSlug) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'adverse_effects') {
    const base = isEn
      ? '/en/psychiatric-side-effects-of-medications'
      : '/ilaclarin-psikiyatrik-yan-etkileri';
    if (!targetId) return base;
    const matched = findAdverseEffectArticleBySlug(targetId);
    const localizedSlug = matched ? (isEn ? matched.slugEN : matched.slug) : targetId;
    return `${base}/${encodeURIComponent(localizedSlug)}`;
  }

  if (portal === 'merak') {
    const base = isEn ? '/en/curiosity' : '/merak';
    if (!targetId || targetId.startsWith('candidate:')) return base;
    const parsed = parseMerakTarget(targetId);
    if (parsed?.kind === 'archive') {
      if (parsed.page <= 1) {
        return isEn ? `${base}/archive` : `${base}/arsiv`;
      }
      return isEn ? `${base}/archive/page/${parsed.page}` : `${base}/arsiv/sayfa/${parsed.page}`;
    }
    if (parsed?.kind === 'concept') {
      return `${base}/${encodeURIComponent(isEn ? parsed.entry.slugEn : parsed.entry.slugTr)}`;
    }
    const rare25 = findRare25StandaloneBySlug(targetId);
    if (rare25) {
      return `${base}/${encodeURIComponent(isEn ? rare25.slugEn : rare25.slugTr)}`;
    }
    return `${base}/${encodeURIComponent(targetId)}`;
  }

  if (portal === 'psychopedia') {
    return isEn ? '/en/psychopedia' : '/psychopedia';
  }

  if (portal === 'phenomena') {
    const base = isEn ? '/en/phenomena' : '/phenomena';
    const matched = targetId ? findPhenomenaStandaloneBySlug(targetId) : undefined;
    if (matched) {
      return `${base}/${encodeURIComponent(matched.id)}`;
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
    const localized = getLocalizedSexualHealthTargetSlug(targetId, lang) || targetId;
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
    const localized = getLocalizedNeuropsychSlug(clean, lang) || clean;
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
      const matchedAZ = findAnyAZEntryBySlug(rawSlug);
      const localizedSlug = matchedAZ
        ? matchedAZ.kind === 'canonical'
          ? isEn
            ? getSymptomEnSlug(matchedAZ.term)
            : matchedAZ.term.slug
          : isEn
            ? matchedAZ.meta.enSlug
            : matchedAZ.meta.slug
        : rawSlug;
      if (isEn) {
        return localizedSlug ? `${base}/symptoms/${encodeURIComponent(localizedSlug)}` : `${base}/symptoms`;
      }
      return localizedSlug ? `${base}/belirtiler/${encodeURIComponent(localizedSlug)}` : `${base}/belirtiler`;
    }
    // Specific condition under patient/everyone portal (symmetric TR <-> EN slug)
    const localizedConditionSlug = getLocalizedPatientConditionSlug(targetId, lang);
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
  return DISORDERS_DATA.some(d => d.id.toLowerCase() === clean);
}

function isValidClinicalTarget(section: NavSection, targetId?: string): boolean {
  if (!targetId) return true;
  if (section === 'disorders') return DISORDERS_DATA.some(d => d.id === targetId);
  if (section === 'treatments') return MEDICATIONS_DATA.some(m => m.id === targetId);
  if (section === 'scales') return SCALES_DATA.some(s => s.id === targetId);
  if (section === 'emergency') return EMERGENCY_TOPICS_DATA.some(e => e.id === targetId);
  if (section === 'special_areas') return SPECIAL_AREAS_DATA.some(sp => sp.id === targetId);
  // tables, assessment, references do not have item sub-routes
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
      const matchedPhen = findPhenomenaStandaloneBySlug(segments[1]);
      if (matchedPhen) {
        return { portal: 'phenomena', targetId: matchedPhen.id, lang };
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
      const matched = EN_EXP_BY_KEY[cleanExp] || EN_EXP_BY_TR_SLUG[cleanExp] || EN_EXP_BY_EN_SLUG[cleanExp];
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
        if (pageNum >= 1 && pageNum <= MERAK_ARCHIVE_TOTAL_PAGES) {
          return { portal: 'merak', targetId: getMerakArchiveTargetId(pageNum), lang };
        }
      }
      return { portal: 'merak', targetId: segments.slice(1).join('/'), lang, isNotFound: true };
    }
    if (segments.length === 2 && segments[1]) {
      const parsedConcept = parseMerakTarget(segments[1]);
      if (parsedConcept?.kind === 'concept') {
        return {
          portal: 'merak',
          targetId: lang === 'en' ? parsedConcept.entry.slugEn : parsedConcept.entry.slugTr,
          lang
        };
      }
      const rare25 = findRare25StandaloneBySlug(segments[1]);
      if (rare25) {
        return {
          portal: 'merak',
          targetId: lang === 'en' ? rare25.slugEn : rare25.slugTr,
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
      const topic = findSexualHealthTopicBySlug(segments[1]);
      if (!topic) {
        return { portal: 'sexual_health', targetId: segments[1], lang, isNotFound: true };
      }
      return {
        portal: 'sexual_health',
        targetId: lang === 'en' ? topic.enSlug : topic.trSlug,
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
      const topic = findNeuropsychTopicBySlug(segments[1]);
      if (!topic) {
        return { portal: 'neuropsychiatry', targetId: segments[1], lang, isNotFound: true };
      }
      return {
        portal: 'neuropsychiatry',
        targetId: lang === 'en' ? topic.enSlug : topic.trSlug,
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
      const matchedArticle = findAdverseEffectArticleBySlug(segments[1]);
      if (!matchedArticle) {
        return { portal: 'adverse_effects', targetId: segments[1], lang, isNotFound: true };
      }
      return {
        portal: 'adverse_effects',
        targetId: lang === 'en' ? matchedArticle.slugEN : matchedArticle.slug,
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
        const resolvedAZ = findAnyAZEntryBySlug(segments[2]);
        if (!resolvedAZ) {
          return { portal: 'patient', targetId: `belirtiler/${segments[2]}`, lang, isNotFound: true };
        }
        const canonicalTargetSlug =
          resolvedAZ.kind === 'canonical' ? resolvedAZ.term.slug : resolvedAZ.meta.slug;
        return {
          portal: 'patient',
          targetId: `belirtiler/${canonicalTargetSlug}`,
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
      const matchedCalc = segments[2] ? findMedCalcBySlug(segments[2]) : undefined;
      if (!matchedCalc) {
        return { portal: 'medcalc_hub', targetId: segments[2], lang, isNotFound: true };
      }
      return {
        portal: 'medcalc_hub',
        targetId: lang === 'en' ? matchedCalc.enSlug : matchedCalc.trSlug,
        lang
      };
    }
    if (second === 'laboratuvar' || second === 'laboratory') {
      if (segments.length === 2) {
        return { portal: 'lab_atlas', lang };
      }
      const matchedLab = segments[2] ? findLabAtlasMetaBySlug(segments[2]) : undefined;
      if (!matchedLab) {
        return { portal: 'lab_atlas', targetId: segments[2], lang, isNotFound: true };
      }
      return {
        portal: 'lab_atlas',
        targetId: lang === 'en' ? matchedLab.enSlug : matchedLab.trSlug,
        lang
      };
    }
    if (second === 'sistemik-tip' || second === 'systemic-medicine') {
      if (segments.length === 2) {
        return { portal: 'medpsych_nexus', lang };
      }
      const matchedTopic = segments[2] ? findMedPsychMetaBySlug(segments[2]) : undefined;
      if (!matchedTopic) {
        return { portal: 'medpsych_nexus', targetId: segments[2], lang, isNotFound: true };
      }
      return {
        portal: 'medpsych_nexus',
        targetId: lang === 'en' ? matchedTopic.enSlug : matchedTopic.trSlug,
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

/**
 * Get comprehensive, accurate bilingual SEO metadata & Schema.org JSON-LD for any route.
 */
export function getSeoMetadataForRoute(route: RouteState): SeoMetadata {
  const lang: AppLanguage = route.lang === 'en' ? 'en' : 'tr';
  const trPath = getRoutePath(route.portal, route.section, route.targetId, 'tr');
  const enPath = getRoutePath(route.portal, route.section, route.targetId, 'en');
  const currentPath = lang === 'en' ? enPath : trPath;

  const trUrl = `${PRODUCTION_DOMAIN}${trPath === '/' ? '/' : trPath}`;
  const enUrl = `${PRODUCTION_DOMAIN}${enPath === '/' ? '/' : enPath}`;
  const canonicalUrl = `${PRODUCTION_DOMAIN}${currentPath === '/' ? '/' : currentPath}`;
  const ogLocale: 'tr_TR' | 'en_US' = lang === 'en' ? 'en_US' : 'tr_TR';
  const siteName: 'TRPsikiyatri' = 'TRPsikiyatri';
  const alternateUrls = {
    tr: trUrl,
    en: enUrl,
    xDefault: trUrl
  };
  const noIndex = isNoIndexRoute(route);

  if (route.isNotFound) {
    return lang === 'en'
      ? {
          title: 'Page Not Found (404) | TRPsikiyatri',
          description: 'The requested psychiatry guide or clinical reference page could not be found on TRPsikiyatri.',
          canonicalUrl: '',
          ogType: 'website',
          lang,
          ogLocale,
          siteName,
          alternateUrls: { tr: '', en: '', xDefault: '' },
          is404: true,
          noIndex: true
        }
      : {
          title: 'Sayfa Bulunamadı (404) | TRPsikiyatri',
          description: 'Aradığınız psikiyatri rehberi veya klinik başvuru sayfası TRPsikiyatri üzerinde bulunamadı.',
          canonicalUrl: '',
          ogType: 'website',
          lang,
          ogLocale,
          siteName,
          alternateUrls: { tr: '', en: '', xDefault: '' },
          is404: true,
          noIndex: true
        };
  }

  const finalize = (
    titleRaw: string,
    description: string,
    ogType: string,
    crumbLabel: string,
    extraNodes: Array<Record<string, unknown>> = [],
    overrideNoIndex?: boolean,
    citations?: string[],
    dateModified?: string
  ): SeoMetadata => {
    const title = normalizeBrandSuffix(titleRaw);
    const breadcrumbs = buildBreadcrumbs(route, crumbLabel, canonicalUrl);
    const effectiveNoIndex = overrideNoIndex ?? noIndex;
    const verifiedDateModified = effectiveNoIndex
      ? undefined
      : dateModified ?? SEO_VERIFIED_DATES[currentPath];
    return {
      title,
      description,
      canonicalUrl,
      ogType,
      lang,
      ogLocale,
      siteName,
      alternateUrls,
      breadcrumbs,
      dateModified: verifiedDateModified,
      noIndex: effectiveNoIndex,
      jsonLd: effectiveNoIndex
        ? undefined
        : buildRouteJsonLd(
            route,
            title,
            description,
            canonicalUrl,
            breadcrumbs,
            extraNodes,
            citations,
            verifiedDateModified
          )
    };
  };

  if (lang === 'en') {
    return getEnglishSeoMetadata(route, finalize);
  }

  // --- TURKISH ROUTES ---
  if (route.portal === 'home') {
    return finalize(
      'TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber',
      'Hekim liderliğinde bilimsel psikiyatri, ruh sağlığı ve psikofarmakoloji platformu. Klinik rehberler, ilaç bilgileri ve hesaplayıcılar.',
      'website',
      'TRPsikiyatri Ana Sayfa',
      [],
      undefined,
      [
        'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR), 2022.',
        'World Health Organization (WHO). International Classification of Diseases 11th Revision (ICD-11), 2022.',
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
      ]
    );
  }

  if (route.portal === 'explore') {
    return finalize(
      'Keşfet — Tüm Modüller, Klinik Araçlar ve Kaynaklar | TRPsikiyatri',
      `TRPsikiyatri Keşfet paneli: ${DISORDERS_DATA.length} tanı rehberi, ${MEDICATIONS_DATA.length} ilaç monografı, ${COMMON_SYMPTOMS_DATA.length} Psikiyatri A–Z kavramı, klinik ölçekler, QTc/CYP450 araçları ve 3D laboratuvarlara hızlı erişim.`,
      'website',
      'Keşfet'
    );
  }

  if (route.portal === 'resources') {
    return finalize(
      'Klinik Kaynaklar Merkezi | Ölçekler, İlaç Bilgileri & Kılavuzlar | TRPsikiyatri',
      `Valide edilmiş psikiyatri ölçekleri, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, 25 klinik kılavuz ve psikoterapi yaklaşımları tek merkezde.`,
      'website',
      'Klinik Kaynaklar',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  if (route.portal === 'research') {
    return finalize(
      'Araştırmalar & Bilimsel Yenilikler Merkezi | Psikiyatri Literatürü | TRPsikiyatri',
      'Ksanomelin-trospiyum (EMERGENT), zuranolon (SKYLARK), ELEKT-D ketamin vs EKT, GLP-1 AKB çalışması, CPIC farmakogenomik ve STAR*D/CATIE/BALANCE klasik çalışmaları.',
      'website',
      'Araştırmalar & Bilimsel Yenilikler',
      [],
      undefined,
      [
        'Kaul I, et al. EMERGENT-2 KarXT Phase 3 RCT. Lancet 2024; PMID: 38104575',
        'Anand A, et al. ELEKT-D Ketamine vs ECT. N Engl J Med 2023; DOI: 10.1056/NEJMoa2302399',
        'Hendershot CS, et al. Semaglutide in Alcohol Use Disorder. JAMA Psychiatry 2025; PMID: 39937469',
        'Bousman CA, et al. CPIC Guideline for CYP2D6/CYP2C19 & SSRIs. Clin Pharmacol Ther 2023; PMID: 37032427'
      ]
    );
  }

  if (route.portal === 'evidence_hub') {
    return finalize(
      'Evidence Hub — Bilimsel Kanıt Merkezi | TRPsych Labs | TRPsikiyatri',
      'Tedavi kılavuzları, APA/CANMAT/NICE/TPD kılavuz karşılaştırmaları, araştırma kütüphanesi, FDA/EMA/MHRA/TİTCK düzenleyici güncellemeleri ve kanıt özetleri tek merkezde.',
      'website',
      'Bilimsel Kanıt Merkezi',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)'
      ]
    );
  }

  if (route.portal === 'evidence_constellation') {
    return finalize(
      'Kanıt Ağı — Bilimsel Bilgi ve Klinik İlişki Ağı | TRPsikiyatri',
      'Psikiyatrik bozukluklar, belirtiler, psikotrop ilaçlar, nörobiyoloji devreleri, klinik araçlar, kılavuzlar ve akademik kaynaklar arasındaki doğrulanmış ilişkileri etkileşimli ağ olarak keşfedin.',
      'website',
      'Kanıt Ağı',
      [],
      undefined,
      [
        'DSM-5-TR (American Psychiatric Association, 2022)',
        'ICD-11 Clinical Descriptions and Diagnostic Requirements (WHO)',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology (5th Ed.)'
      ]
    );
  }

  if (route.portal === 'prescribing_assistant') {
    return finalize(
      'Reçeteleme Asistanı — Organ Fonksiyonu & İlaç Güvenliği | TRPsikiyatri',
      `Psikofarmakolojide böbrek (CrCl), karaciğer (Child-Pugh / CYP450) ve kardiyak (QTc) ilaç güvenliği, yan yana karşılaştırma ve ${MEDICATIONS_DATA.length} ilaç monografı erişimi.`,
      'website',
      'Reçeteleme Asistanı',
      [],
      undefined,
      [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber’s Guide.',
        'FDA / EMA / TITCK Official Prescribing Information'
      ]
    );
  }

  if (route.portal === 'medcalc_hub') {
    if (route.targetId) {
      const calc = findMedCalcBySlug(route.targetId);
      if (calc) {
        return finalize(
          `${calc.titleTr} — MedCalc Hub | TRPsikiyatri`,
          calc.shortDescTr,
          'article',
          calc.titleTr
        );
      }
    }
    return finalize(
      'MedCalc Hub — Multidisipliner Klinik Hesaplayıcılar | TRPsikiyatri',
      'Renal (CKD-EPI 2021, VYA, uACR), hepatoloji (Child-Pugh, FIB-4, APRI), kardiyovasküler, endokrin ve elektrolit hesaplayıcıları.',
      'website',
      'MedCalc Hub'
    );
  }

  if (route.portal === 'lab_atlas') {
    if (route.targetId) {
      const lab = findLabAtlasMetaBySlug(route.targetId);
      if (lab) {
        return finalize(
          `${lab.nameTr} — LabAtlas Klinik Laboratuvar | TRPsikiyatri`,
          lab.shortSummaryTr,
          'article',
          lab.nameTr
        );
      }
    }
    return finalize(
      'LabAtlas — Multidisipliner Klinik Laboratuvar Atlası | TRPsikiyatri',
      '50 klinik laboratuvar parametresi: referans aralıkları, tanısal eşikler, terapötik hedefler, kritik değerler ve psikofarmakoloji TDM izlemi.',
      'website',
      'LabAtlas'
    );
  }

  if (route.portal === 'medpsych_nexus') {
    if (route.targetId) {
      const topic = findMedPsychMetaBySlug(route.targetId);
      if (topic) {
        return finalize(
          `${topic.titleTr} — MedPsych Nexus | TRPsikiyatri`,
          topic.shortSummaryTr,
          'article',
          topic.titleTr
        );
      }
    }
    return finalize(
      'MedPsych Nexus — Sistemik Tıp & Psikiyatri Rehberi | TRPsikiyatri',
      'Endokrin, kardiyovasküler, renal, hepatik, nörolojik ve hematolojik hastalıklar ile psikiyatri/psikofarmakoloji arasındaki 40 klinik etkileşim başlığı.',
      'website',
      'MedPsych Nexus'
    );
  }

  if (route.portal === 'adverse_effects') {
    if (route.targetId) {
      const art = findAdverseEffectArticleBySlug(route.targetId);
      if (art) {
        const citations = art.referenceIds
          .map((id) => ADVERSE_EFFECTS_BIBLIOGRAPHY_57[id]?.title)
          .filter((t): t is string => Boolean(t));
        return finalize(
          art.metaTitleTR,
          art.metaDescriptionTR,
          'article',
          art.titleTR,
          [],
          undefined,
          citations,
          art.structuredMetadata.editorialDate
        );
      }
    }
    return finalize(
      'İlaçların Psikiyatrik Yan Etkileri ve Güvenlik Atlası | TRPsikiyatri',
      'GLP-1, finasterid, izotretinoin, montelukast, kortikosteroidler, florokinolonlar, doğum kontrol hapları, levetirasetam ve vareniklin için psikiyatrik güvenlik kanıt incelemeleri.',
      'website',
      'Psikiyatrik Yan Etkiler Atlası',
      [],
      undefined,
      undefined,
      '2026-12-19'
    );
  }

  if (route.portal === 'merak') {
    const parsed = parseMerakTarget(route.targetId);
    if (parsed?.kind === 'archive') {
      if (parsed.page <= 1) {
        return finalize(
          'Merak Arşivi — 100 Psikiyatri ve Fenomenoloji Kavramı | TRPsikiyatri',
          `Merak keşif alanının ${MERAK_ENTRIES.length} çift dilli psikiyatri fenomeni, nöropsikiyatri sendromu ve kültür kavramını kapsayan alfabetik arşivi (${MERAK_SOURCES.length} kaynak bağlantılı).`,
          'website',
          'Merak Arşivi'
        );
      }
      return finalize(
        `Merak Arşivi · Sayfa ${parsed.page} / ${MERAK_ARCHIVE_TOTAL_PAGES} | TRPsikiyatri`,
        `Merak alfabetik arşivinin ${parsed.page}. sayfası (sayfa başına 12 kavram): kaynak bağlantılı psikiyatri ve fenomenoloji terimleri.`,
        'website',
        `Sayfa ${parsed.page}`
      );
    }
    if (parsed?.kind === 'concept') {
      const entry = parsed.entry;
      const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
      const citations = getMerakSourcesForEntry(entry).map((s) => s.title);
      return finalize(
        `${entry.name.tr} (${entry.clinicalStatus.tr}) — Merak | TRPsikiyatri`,
        `${cat ? `${cat.tr} · ` : ''}${entry.clinicalStatus.tr} (#${entry.indexNumber}): ${entry.definition.tr}`,
        'article',
        entry.name.tr,
        [
          {
            '@type': 'DefinedTerm',
            name: entry.name.tr,
            alternateName: entry.name.en,
            description: entry.definition.tr,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/merak/arsiv`
          }
        ],
        undefined,
        citations
      );
    }
    const rare25 =
      route.targetId && !route.targetId.startsWith('candidate:')
        ? findRare25StandaloneBySlug(route.targetId)
        : undefined;
    if (rare25) {
      const cat = MERAK_CATEGORIES_MAP[rare25.merakCategoryId];
      return finalize(
        `${rare25.name.tr} — Merak | TRPsikiyatri`,
        `${cat ? `${cat.tr} · ` : ''}${rare25.clinicalStatusLabel.tr}: ${rare25.intro.tr}`,
        'article',
        rare25.name.tr,
        [
          {
            '@type': 'DefinedTerm',
            name: rare25.name.tr,
            alternateName: rare25.name.en,
            description: rare25.intro.tr,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/merak`
          }
        ]
      );
    }
    return finalize(
      'MERAK — Psikiyatri ve Zihin Bilimi Keşif Alanı | TRPsikiyatri',
      `Midnight Psychology keşif alanı: hekim incelemesi bekleyen ${MERAK_ENTRIES.length} psikopatoloji fenomeni, nöropsikiyatri sendromu ve ${MERAK_SOURCES.length} kaynak bağlantılı eğitsel kavram. ${MERAK_EDITORIAL_NOTE.tr}`,
      'website',
      'Merak'
    );
  }

  if (route.portal === 'psychopedia') {
    return finalize(
      'Psychopedia — Psikiyatri ve İnsan Zihni Ansiklopedisi | TRPsych Labs',
      'TRPsych Labs Knowledge Series çatısı altında A–Z Terimler, Merak ve Phenomena bölümlerini bir araya getiren Psychopedia portalı.',
      'website',
      'Psychopedia'
    );
  }

  if (route.portal === 'phenomena') {
    const matchedPhen = route.targetId ? findPhenomenaStandaloneBySlug(route.targetId) : undefined;
    if (matchedPhen) {
      const cat = PHENOMENA_CATEGORIES_MAP[matchedPhen.categoryId];
      const summary = getPhenomenaStandaloneSummary(matchedPhen, 'tr');
      const titleText =
        matchedPhen.nameTr === matchedPhen.nameEn
          ? `${matchedPhen.nameTr} — Phenomena Kavram Dizini | TRPsych Labs`
          : `${matchedPhen.nameTr} — Phenomena | TRPsych Labs`;
      return finalize(
        titleText,
        `${cat.nameTr}: ${summary.summaryParagraphs[0]}`,
        'article',
        matchedPhen.nameTr,
        [
          {
            '@type': 'DefinedTerm',
            name: matchedPhen.nameTr,
            alternateName: matchedPhen.nameEn,
            description: summary.summaryParagraphs[0],
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/phenomena`
          }
        ]
      );
    }
    return finalize(
      'Phenomena — Psychopedia Fenomenoloji Dizini | TRPsych Labs',
      'Alışılmış zihnin ötesinde: bilinç, nöropsikiyatri, psikofarmakoloji, algı, uyku ve kültürel psikiyatri eksenli 80 kavramlık fenomenoloji dizini.',
      'website',
      'Phenomena'
    );
  }

  if (route.portal === 'about') {
    return finalize(
      'Hakkında · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | TRPsikiyatri',
      `TRPsikiyatri ve TRPsych Labs çatısı altındaki bağımsız, hekim liderliğinde bilimsel psikiyatri platformu (${PRIMARY_DOMAIN_HOST}) ile Psikiyatri Doktoru Dr. Mehmet Doğuş Sönmez hakkında.`,
      'website',
      'Hakkında'
    );
  }

  if (route.portal === 'journey') {
    return finalize(
      'Hikâyemiz · Klinik Nottan TRPsych Labs’a | TRPsikiyatri',
      'Clinical Pearls DS notlarından PsikiyatriDB, PSYCHDS sürümleri ve bugünkü çift dilli TRPsych Labs bilimsel dijital psikiyatri platformuna uzanan kronolojik yolculuk.',
      'website',
      'Hikâyemiz'
    );
  }

  if (route.portal === 'contact') {
    return finalize(
      'İletişim & Editöryal Geri Bildirim · TRPsych Labs | TRPsikiyatri',
      'TRPsikiyatri ve TRPsych Labs için editöryal geri bildirim, bilimsel kaynak önerileri ve Türkiye resmi acil ruh sağlığı destek hatları (112, 182 MHRS, 115 YEDAM).',
      'website',
      'İletişim'
    );
  }

  if (route.portal === 'legal') {
    return finalize(
      'Kullanım Koşulları, Gizlilik ve Yasal Uyarı · TRPsych Labs | TRPsikiyatri',
      `TRPsikiyatri (${PRIMARY_DOMAIN_HOST}) ve TRPsych Labs kullanım koşulları, KVKK uyumlu veri toplamama taahhüdü ve tıbbi sorumluluk sınırları.`,
      'website',
      'Kullanım Koşulları & Yasal Uyarı'
    );
  }

  if (route.portal === 'child_psychiatry') {
    return finalize(
      'Çocuk ve Ergen Psikiyatrisi | Ebeveyn ve Hekim Rehberi | TRPsikiyatri',
      'Çocukluk ve ergenlik dönemindeki ruhsal, davranışsal ve nörogelişimsel güçlüklerin değerlendirilmesine yönelik bilimsel bilgi merkezi: DEHB, otizm, tik bozuklukları ve yaşa göre gelişim.',
      'website',
      'Çocuk & Ergen Psikiyatrisi',
      [],
      undefined,
      [
        'https://www.nice.org.uk/guidance/ng87',
        'https://www.nice.org.uk/guidance/cg128',
        'https://www.nice.org.uk/guidance/cg170',
        'https://www.nice.org.uk/guidance/cg158',
        'https://www.nice.org.uk/guidance/ng134',
        'https://www.nice.org.uk/guidance/ng225'
      ]
    );
  }

  if (route.portal === 'sexual_health') {
    const baseCitations = [
      ...SEXUAL_HEALTH_TEXTBOOKS.map((b) => b.citationTr),
      ...SEXUAL_HEALTH_GUIDELINES.slice(0, 4).map((g) => g.citationTr)
    ];
    if (route.targetId) {
      if (route.targetId.startsWith('modul/') || route.targetId.startsWith('module/')) {
        const rawModSlug = route.targetId.split('/')[1];
        const mod = findSexualHealthModuleBySlug(rawModSlug);
        if (mod) {
          const modCitations = mod.keyRefs.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationTr).filter(Boolean);
          return finalize(
            `${mod.titleTr} · Cinsellik & Psikoloji | TRPsikiyatri`,
            sliceAtWordBoundary(`${mod.summaryTr} ${mod.scopeTr}`, 158),
            'article',
            mod.titleTr,
            [],
            false,
            modCitations.length > 0 ? modCitations : baseCitations
          );
        }
      }
      const topic = findSexualHealthTopicBySlug(route.targetId);
      if (topic) {
        const topicCitations = topic.references.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationTr).filter(Boolean);
        return finalize(
          `${topic.titleTr} — Cinsellik & Psikoloji | TRPsikiyatri`,
          sliceAtWordBoundary(topic.paragraphsTr.join(' '), 158),
          'article',
          topic.titleTr,
          [],
          false,
          topicCitations
        );
      }
    }
    return finalize(
      'Cinsellik & Psikoloji — Psikoseksüel Sağlık ve Cinsel Tıp | TRPsikiyatri',
      `Psikoseksüel sağlık, cinsel işlev bozuklukları, psikiyatrik eş tanılar, antidepresanlara bağlı cinsel yan etkiler ve cinsel terapi için ${SEXUAL_HEALTH_MODULES.length} modüllü, ${SEXUAL_HEALTH_TOPICS.length} başlıklı bilimsel bilgi merkezi.`,
      'website',
      'Cinsellik & Psikoloji',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'neuropsychiatry') {
    const baseCitations = [
      'DSM-5-TR — American Psychiatric Association (2022)',
      'WHO ICD-11 — International Classification of Diseases 11th Revision',
      'Kaufman DM, Milstein MJ — Kaufman’s Clinical Neurology for Psychiatrists',
      'Arciniegas DB, Yudofsky SC, Hales RE — The American Psychiatric Association Publishing Textbook of Neuropsychiatry and Clinical Neurosciences'
    ];
    if (route.targetId && !route.targetId.startsWith('cat:')) {
      const topic = findNeuropsychTopicBySlug(route.targetId);
      if (topic) {
        return finalize(
          `${topic.titleTr} — Nöropsikiyatri | TRPsikiyatri`,
          sliceAtWordBoundary(`${topic.summaryTr}`, 158),
          'article',
          topic.titleTr,
          [],
          false,
          topic.references.length > 0 ? topic.references : baseCitations
        );
      }
    }
    return finalize(
      'Klinik Nöropsikiyatri — Nöroloji ve Psikiyatrinin Kesişimi | TRPsikiyatri',
      `Nöroloji ve psikiyatrinin kesişiminde klinik bilimler: ${NEUROPSYCHIATRY_CATEGORIES.length} ana alan (A–L) ve ${NEUROPSYCHIATRY_TOPICS.length} uzmanlık başlığı.`,
      'website',
      'Klinik Nöropsikiyatri',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'experimental') {
    const expTitles: Record<string, { title: string; desc: string; label: string }> = {
      'ilac-etkilesimi': {
        label: '3D İlaç Etkileşim Ağı',
        title: '3D İlaç Etkileşim Ağı | Deneysel Lab | TRPsikiyatri',
        desc: 'Lityum, Klozapin, CYP450 ve QTc ilaç etkileşimlerini 3D ağ üzerinde adım adım anlatımla inceleyin.'
      },
      sinaps: {
        label: '3D Sinaptik Reseptör Laboratuvarı',
        title: '3D Sinaptik Reseptör Laboratuvarı | Deneysel Lab | TRPsikiyatri',
        desc: 'SERT, 5-HT2A, D2 ve GABA-A reseptör farmakolojisini interaktif 3D sinaps simülasyonu ile gözlemleyin.'
      },
      farmakokinetik: {
        label: '3D Farmakokinetik',
        title: '3D Farmakokinetik & Kararlı Durum | Deneysel Lab | TRPsikiyatri',
        desc: 'Psikotrop ilaçlarda doz, yarı ömür ve klirensin plazma düzeyleri ile terapötik pencereye etkisinin 3D modeli.'
      },
      'beyin-devreleri': {
        label: '3D Beyin Devreleri',
        title: '3D Beyin Devreleri & Limbik Atlas | Deneysel Lab | TRPsikiyatri',
        desc: 'Prefrontal korteks, amigdala, hipokampus ve CSTC devrelerinin depresyon, anksiyete ve OKB’deki 3D modeli.'
      },
      'uyku-mimarisi': {
        label: '3D Uyku Mimarisi',
        title: '3D Uyku Mimarisi & Sirkadiyen Ritim | Deneysel Lab | TRPsikiyatri',
        desc: 'REM/N3 evreleri, SCN sirkadiyen ritim ve mavi ışık yükünün uyku hipnogramına 3D etkisi.'
      },
      'hpa-stres': {
        label: '3D HPA Ekseni',
        title: '3D HPA Ekseni & Kortizol Döngüsü | Deneysel Lab | TRPsikiyatri',
        desc: 'CRH, ACTH ve kortizol geri bildirim döngüsünün stres yükü altındaki 3D simülasyonu.'
      },
      'otonom-vagus': {
        label: '3D Otonom Sinir Sistemi',
        title: '3D Otonom Sinir Sistemi & Vagus | Deneysel Lab | TRPsikiyatri',
        desc: 'Sempatik alarm ve vagal regülasyonun kalp hızı ve HRV üzerindeki 3D etkileşimi.'
      },
      noromodulasyon: {
        label: '3D rTMS, tDCS & EKT',
        title: '3D rTMS, tDCS & EKT Laboratuvarı | Deneysel Lab | TRPsikiyatri',
        desc: 'Manyetik bobin alanları ve nöromodülasyon tedavilerinin kortikal etkilerinin 3D görselleştirmesi.'
      },
      'zihin-haritasi': {
        label: '3D Zihin & Tanı Haritası',
        title: '3D Psikiyatrik Zihin & Tanı Haritası | Deneysel Lab | TRPsikiyatri',
        desc: 'Klinik tanılar, nörobiyolojik/psikodinamik çekirdek ve tedaviler arasındaki 3 katmanlı 3D ağ.'
      },
      'savunma-mekanizmalari': {
        label: '3D Savunma Mekanizmaları',
        title: '3D Savunma Mekanizmaları & Benlik | Deneysel Lab | TRPsikiyatri',
        desc: 'Ego savunma kalkanları, id dürtü çekirdeği ve süperego baskısının 3D psikodinamik modeli.'
      }
    };
    const trSlug = getExperimentalSlug(route.targetId, 'tr');
    const match = trSlug ? expTitles[trSlug] : undefined;
    return finalize(
      match?.title || 'Deneysel — 10 İnteraktif 3D Psikiyatri Laboratuvarı | TRPsikiyatri',
      match?.desc ||
        '3D ilaç etkileşim ağı, beyin devreleri, farmakokinetik, uyku mimarisi, HPA ekseni, vagal regülasyon ve psikodinamik savunma simülasyonları.',
      'website',
      match?.label || 'Deneysel 3D Laboratuvar'
    );
  }

  // 1. Bireysel Portal (TR)
  if (route.portal === 'patient') {
    if (!route.targetId) {
      return finalize(
        'Herkes İçin Psikiyatri — Ruh Sağlığı & Aile Rehberi | TRPsikiyatri',
        'Herkes için anlaşılır, bilimsel ve hekim editörlüğünde hazırlanmış ruh sağlığı rehberi: depresyon, anksiyete, panik atak, terapiler, ilaç SSS ve acil destek hatları.',
        'website',
        'Herkes İçin Psikiyatri'
      );
    }

    if (route.targetId === 'hastaliklar' || route.targetId === 'disorders') {
      return finalize(
        'Sık Görülen Ruh Sağlığı Sorunları ve Belirtileri | Herkes İçin | TRPsikiyatri',
        'Depresyon, anksiyete, panik atak, bipolar bozukluk, OKB, DEHB, TSSB, sosyal kaygı, uykusuzluk ve şizofreni hakkında anlaşılır bilimsel rehberler.',
        'article',
        'Ruh Sağlığı Durumları'
      );
    }

    if (route.targetId === 'yaklasimlar-ve-bilgiler' || route.targetId === 'yaklasimlar_bilgiler') {
      return finalize(
        '50 Önemli Ruh Sağlığı Gerçeği & Doğru Bilinen Yanlışlar | TRPsikiyatri',
        'Psikiyatri ilaçları bağımlılık yapar mı? İradeyle geçer mi? Toplumda sık rastlanan psikiyatri yanılgılarının kanıta dayalı açıklamaları.',
        'article',
        'Doğrular ve Yanlışlar'
      );
    }

    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return finalize(
        'Psikoterapi Rehberi: BDT, EMDR, Şema, Dinamik Terapi & ACT | TRPsikiyatri',
        'Bilişsel Davranışçı Terapi (BDT), EMDR, Şema Terapi, Psikodinamik Terapi ve ACT yaklaşımları, seans süreçleri ve kanıt düzeyleri.',
        'article',
        'Psikoterapi Rehberi'
      );
    }

    if (route.targetId === 'ilaclar-sss' || route.targetId === 'ilaclar_sss') {
      return finalize(
        'Psikiyatri İlaçları Hakkında Sıkça Sorulan Sorular | TRPsikiyatri',
        'Antidepresanlar ne zaman etki eder, bağımlılık yapar mı, kilo aldırır mı, nasıl bırakılır? Bilimsel ve anlaşılır hekim yanıtları.',
        'article',
        'İlaçlar SSS'
      );
    }

    if (route.targetId === 'acil-durumlar' || route.targetId === 'acil_durumlar') {
      return finalize(
        'Acil Durumlar & 7/24 Kriz Destek Hatları (112, 182 MHRS, 115 YEDAM) | TRPsikiyatri',
        'Psikiyatrik kriz anında yapılacaklar ve Türkiye resmi acil ruh sağlığı destek hatları: 112 Acil Çağrı, 182 MHRS ve 115 YEDAM.',
        'article',
        'Acil Destek Hatları'
      );
    }

    if (route.targetId === 'belirtiler' || route.targetId === 'yaygin-sikayetler') {
      const totalAZCount = COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ROUTE_META_LIST.length;
      return finalize(
        `Belirtiler & Psikiyatri A–Z (${totalAZCount} Kavram) | TRPsikiyatri`,
        `Psikiyatri nedir, psikiyatrist-psikolog farkı, mani, psikoz, halüsinasyon, hezeyan, anhedoni, katatoni ve dissosiyasyon dahil ${totalAZCount} kavramlık Türkçe psikiyatri ansiklopedisi (${COMMON_SYMPTOMS_DATA.length} hekim incelemeli + ${EXPANDED_AZ_ROUTE_META_LIST.length} genişletilmiş kavram).`,
        'article',
        'Belirtiler & Psikiyatri A–Z'
      );
    }

    if (route.targetId.startsWith('belirtiler/') || route.targetId.startsWith('symptoms/')) {
      const symptomSlug = (
        route.targetId.startsWith('belirtiler/')
          ? route.targetId.slice('belirtiler/'.length)
          : route.targetId.slice('symptoms/'.length)
      ).toLowerCase();
      const resolvedAZ = findAnyAZEntryBySlug(symptomSlug);
      if (resolvedAZ?.kind === 'canonical') {
        const sym = resolvedAZ.term;
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: sym.label,
            alternateName: [sym.medicalTerm, sym.englishTerm],
            description: sym.shortAnswer,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/bireysel/belirtiler`
          }
        ];
        if (sym.faqs && sym.faqs.length > 0) {
          extraNodes.push({
            '@type': 'FAQPage',
            mainEntity: sym.faqs.slice(0, 6).map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          });
        }
        return finalize(
          sym.seoTitle,
          sym.seoDescription,
          'article',
          sym.label,
          extraNodes,
          undefined,
          sym.references
        );
      }
      if (resolvedAZ?.kind === 'expanded') {
        const meta = resolvedAZ.meta;
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: meta.labelTr,
            alternateName: [meta.medicalTermTr, meta.englishTerm],
            description: meta.shortAnswerTr,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/bireysel/belirtiler`
          }
        ];
        return finalize(
          normalizeBrandSuffix(meta.seoTitleTr),
          meta.seoDescriptionTr || meta.shortAnswerTr,
          'article',
          meta.labelTr,
          extraNodes,
          false,
          meta.references
        );
      }
    }

    const key = route.targetId.toLowerCase();
    const trConditionSeoMap: Record<string, { title: string; desc: string; name: string }> = {
      depression: {
        name: 'Depresyon (Majör Depresif Bozukluk)',
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Depresyon (Majör Depresif Bozukluk) nedir, belirtileri nelerdir? Kanıta dayalı tedavi seçenekleri, ayırıcı tanı ve aile yaklaşım rehberi.'
      },
      depresyon: {
        name: 'Depresyon (Majör Depresif Bozukluk)',
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Depresyon (Majör Depresif Bozukluk) nedir, belirtileri nelerdir? Kanıta dayalı tedavi seçenekleri, ayırıcı tanı ve aile yaklaşım rehberi.'
      },
      anxiety: {
        name: 'Anksiyete (Yaygın Kaygı Bozukluğu)',
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Yaygın anksiyete bozukluğu belirtileri, bedensel yansımaları, tıbbi ayırıcı tanısı ve BDT ile kanıta dayalı tedavi yolları.'
      },
      anksiyete: {
        name: 'Anksiyete (Yaygın Kaygı Bozukluğu)',
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Yaygın anksiyete bozukluğu belirtileri, bedensel yansımaları, tıbbi ayırıcı tanısı ve BDT ile kanıta dayalı tedavi yolları.'
      },
      yab: {
        name: 'Anksiyete (Yaygın Kaygı Bozukluğu)',
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Yaygın anksiyete bozukluğu belirtileri, bedensel yansımaları, tıbbi ayırıcı tanısı ve BDT ile kanıta dayalı tedavi yolları.'
      },
      panic: {
        name: 'Panik Atak ve Panik Bozukluk',
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | TRPsikiyatri',
        desc: 'Panik atak anında bedende neler olur? Çarpıntı, nefes darlığı, kardiyolojik ayırıcı tanı ve kanıta dayalı tedavi rehberi.'
      },
      panik: {
        name: 'Panik Atak ve Panik Bozukluk',
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | TRPsikiyatri',
        desc: 'Panik atak anında bedende neler olur? Çarpıntı, nefes darlığı, kardiyolojik ayırıcı tanı ve kanıta dayalı tedavi rehberi.'
      },
      'panik-atak': {
        name: 'Panik Atak ve Panik Bozukluk',
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | TRPsikiyatri',
        desc: 'Panik atak anında bedende neler olur? Çarpıntı, nefes darlığı, kardiyolojik ayırıcı tanı ve kanıta dayalı tedavi rehberi.'
      },
      bipolar: {
        name: 'Bipolar Bozukluk',
        title: 'Bipolar Bozukluk Nedir, Evreleri ve Tedavisi | TRPsikiyatri',
        desc: 'Mani, hipomani ve depresyon dönemleri. İki uçlu duygudurum bozukluğu belirtileri, uyku düzeni ve uzun dönem tedavi rehberi.'
      },
      ocd: {
        name: 'Obsesif Kompulsif Bozukluk (OKB)',
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Obsesyonlar (takıntılar), kompulsiyonlar (zorlantılar), ERP psikoterapisi ve tıbbi tedavi yaklaşımları hakkında bilimsel rehber.'
      },
      okb: {
        name: 'Obsesif Kompulsif Bozukluk (OKB)',
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
        desc: 'Obsesyonlar (takıntılar), kompulsiyonlar (zorlantılar), ERP psikoterapisi ve tıbbi tedavi yaklaşımları hakkında bilimsel rehber.'
      },
      adhd: {
        name: 'Yetişkin DEHB',
        title: 'Yetişkin DEHB Nedir, Belirtileri ve Tanı Süreci | TRPsikiyatri',
        desc: 'Dikkat dağınıklığı, yürütücü işlev güçlüğü, erteleme ve dürtüsellik. Yetişkin DEHB belirtileri ve bilimsel tedavi seçenekleri.'
      },
      dehb: {
        name: 'Yetişkin DEHB',
        title: 'Yetişkin DEHB Nedir, Belirtileri ve Tanı Süreci | TRPsikiyatri',
        desc: 'Dikkat dağınıklığı, yürütücü işlev güçlüğü, erteleme ve dürtüsellik. Yetişkin DEHB belirtileri ve bilimsel tedavi seçenekleri.'
      },
      ptsd: {
        name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Tedavisi | TRPsikiyatri',
        desc: 'Travma sonrası flashback, kabuslar, kaçınma ve aşırı uyarılmışlık. EMDR ve travma odaklı BDT yaklaşımları.'
      },
      travma: {
        name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Tedavisi | TRPsikiyatri',
        desc: 'Travma sonrası flashback, kabuslar, kaçınma ve aşırı uyarılmışlık. EMDR ve travma odaklı BDT yaklaşımları.'
      },
      tssb: {
        name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Tedavisi | TRPsikiyatri',
        desc: 'Travma sonrası flashback, kabuslar, kaçınma ve aşırı uyarılmışlık. EMDR ve travma odaklı BDT yaklaşımları.'
      },
      'sosyal-kaygi': {
        name: 'Sosyal Anksiyete (Sosyal Fobi)',
        title: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Sosyal ortamlarda değerlendirilme korkusu, utangaçlıktan farkı, bedensel belirtileri ve BDT ile kanıta dayalı tedavi rehberi.'
      },
      social_anxiety: {
        name: 'Sosyal Anksiyete (Sosyal Fobi)',
        title: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Sosyal ortamlarda değerlendirilme korkusu, utangaçlıktan farkı, bedensel belirtileri ve BDT ile kanıta dayalı tedavi rehberi.'
      },
      'social-anxiety': {
        name: 'Sosyal Anksiyete (Sosyal Fobi)',
        title: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
        desc: 'Sosyal ortamlarda değerlendirilme korkusu, utangaçlıktan farkı, bedensel belirtileri ve BDT ile kanıta dayalı tedavi rehberi.'
      },
      uykusuzluk: {
        name: 'Kronik Uykusuzluk (İnsomni)',
        title: 'Kronik Uykusuzluk (İnsomni) Nedir, Nedenleri ve BDT-İ Tedavisi | TRPsikiyatri',
        desc: 'Uykuya dalma ve sürdürme güçlüğü, uyku hijyeni, BDT-İ (CBT-I) ve tıbbi ayırıcı tanı hakkında bilimsel rehber.'
      },
      insomnia: {
        name: 'Kronik Uykusuzluk (İnsomni)',
        title: 'Kronik Uykusuzluk (İnsomni) Nedir, Nedenleri ve BDT-İ Tedavisi | TRPsikiyatri',
        desc: 'Uykuya dalma ve sürdürme güçlüğü, uyku hijyeni, BDT-İ (CBT-I) ve tıbbi ayırıcı tanı hakkında bilimsel rehber.'
      },
      bedensellestirme: {
        name: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları',
        title: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları Nedir? | TRPsikiyatri',
        desc: 'Somatik belirti bozukluğu ile hastalık kaygısı bozukluğu arasındaki farklar, yeni tıbbi belirtilerin değerlendirilmesi ve bilimsel yaklaşım.'
      },
      somatization: {
        name: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları',
        title: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları Nedir? | TRPsikiyatri',
        desc: 'Somatik belirti bozukluğu ile hastalık kaygısı bozukluğu arasındaki farklar, yeni tıbbi belirtilerin değerlendirilmesi ve bilimsel yaklaşım.'
      },
      sizofreni: {
        name: 'Şizofreni ve Psikotik Bozukluklar',
        title: 'Şizofreni ve Psikotik Bozukluklar Nedir? Belirtiler ve Tedavi | TRPsikiyatri',
        desc: 'Şizofreni belirtileri (halüsinasyon, hezeyan, negatif belirtiler), erken müdahale, modern tedavi ve aile desteği rehberi.'
      },
      schizophrenia: {
        name: 'Şizofreni ve Psikotik Bozukluklar',
        title: 'Şizofreni ve Psikotik Bozukluklar Nedir? Belirtiler ve Tedavi | TRPsikiyatri',
        desc: 'Şizofreni belirtileri (halüsinasyon, hezeyan, negatif belirtiler), erken müdahale, modern tedavi ve aile desteği rehberi.'
      },
      'yeme-bozuklugu': {
        name: 'Yeme Bozuklukları',
        title: 'Yeme Bozuklukları (Anoreksiya, Bulimiya, Tıkınırcasına Yeme) | TRPsikiyatri',
        desc: 'Anoreksiya nervoza, bulimiya nervoza ve tıkınırcasına yeme bozukluğu: tıbbi riskler, belirtiler ve multidisipliner tedavi.'
      },
      eating_disorders: {
        name: 'Yeme Bozuklukları',
        title: 'Yeme Bozuklukları (Anoreksiya, Bulimiya, Tıkınırcasına Yeme) | TRPsikiyatri',
        desc: 'Anoreksiya nervoza, bulimiya nervoza ve tıkınırcasına yeme bozukluğu: tıbbi riskler, belirtiler ve multidisipliner tedavi.'
      },
      'eating-disorders': {
        name: 'Yeme Bozuklukları',
        title: 'Yeme Bozuklukları (Anoreksiya, Bulimiya, Tıkınırcasına Yeme) | TRPsikiyatri',
        desc: 'Anoreksiya nervoza, bulimiya nervoza ve tıkınırcasına yeme bozukluğu: tıbbi riskler, belirtiler ve multidisipliner tedavi.'
      },
      tukenmislik: {
        name: 'Tükenmişlik (Burnout) — ICD-11 Mesleki Fenomen',
        title: 'Tükenmişlik (Burnout) Nedir? ICD-11 Mesleki Fenomen & Ayırıcı Tanı | TRPsikiyatri',
        desc: 'ICD-11’de kronik iş yeri stresiyle ilişkili mesleki fenomen olarak tanımlanan tükenmişlik ile depresyon ve anksiyete ayırıcı tanısı.'
      },
      burnout: {
        name: 'Tükenmişlik (Burnout) — ICD-11 Mesleki Fenomen',
        title: 'Tükenmişlik (Burnout) Nedir? ICD-11 Mesleki Fenomen & Ayırıcı Tanı | TRPsikiyatri',
        desc: 'ICD-11’de kronik iş yeri stresiyle ilişkili mesleki fenomen olarak tanımlanan tükenmişlik ile depresyon ve anksiyete ayırıcı tanısı.'
      },
      bagimlilik: {
        name: 'Alkol ve Madde Bağımlılığı',
        title: 'Alkol ve Madde Bağımlılığı Nedir? Tedavi ve Destek (115 YEDAM) | TRPsikiyatri',
        desc: 'Bağımlılık nörobiyolojisi, yoksunluk güvenliği, tıbbi tedavi seçenekleri ve Türkiye ücretsiz destek kaynakları.'
      },
      addiction: {
        name: 'Alkol ve Madde Bağımlılığı',
        title: 'Alkol ve Madde Bağımlılığı Nedir? Tedavi ve Destek (115 YEDAM) | TRPsikiyatri',
        desc: 'Bağımlılık nörobiyolojisi, yoksunluk güvenliği, tıbbi tedavi seçenekleri ve Türkiye ücretsiz destek kaynakları.'
      },
      yas: {
        name: 'Uzamış Yas Bozukluğu ve Yas Süreci',
        title: 'Yas Süreci ve Uzamış Yas Bozukluğu (DSM-5-TR / ICD-11) Nedir? | TRPsikiyatri',
        desc: 'Normal yas ile uzamış yas bozukluğu arasındaki farklar, DSM-5-TR/ICD-11 zaman çerçeveleri ve yas odaklı psikoterapi yaklaşımları.'
      },
      grief: {
        name: 'Uzamış Yas Bozukluğu ve Yas Süreci',
        title: 'Yas Süreci ve Uzamış Yas Bozukluğu (DSM-5-TR / ICD-11) Nedir? | TRPsikiyatri',
        desc: 'Normal yas ile uzamış yas bozukluğu arasındaki farklar, DSM-5-TR/ICD-11 zaman çerçeveleri ve yas odaklı psikoterapi yaklaşımları.'
      }
    };

    const registryGuide = findPatientGuideBySlugOrKey(key);
    if (registryGuide) {
      const enGuideName = ENGLISH_DISORDER_GUIDES[registryGuide.enGuideKey as keyof typeof ENGLISH_DISORDER_GUIDES]?.name;
      if (registryGuide.isIndexable && trConditionSeoMap[key]) {
        const c = trConditionSeoMap[key];
        return finalize(c.title, c.desc, 'article', c.name, [
          {
            '@type': 'MedicalCondition',
            name: c.name,
            ...(enGuideName && enGuideName !== c.name ? { alternateName: enGuideName } : {}),
            description: c.desc
          }
        ]);
      }
      return finalize(
        registryGuide.trSeoTitle,
        registryGuide.trSeoDesc,
        'article',
        registryGuide.trName,
        [
          {
            '@type': 'MedicalCondition',
            name: registryGuide.trName,
            ...(enGuideName && enGuideName !== registryGuide.trName ? { alternateName: enGuideName } : {}),
            description: registryGuide.trSeoDesc
          }
        ],
        false
      );
    }

    if (trConditionSeoMap[key]) {
      const c = trConditionSeoMap[key];
      return finalize(c.title, c.desc, 'article', c.name, [
        { '@type': 'MedicalCondition', name: c.name, description: c.desc }
      ]);
    }

    const clinicalMatch = DISORDERS_DATA.find(d => d.id.toLowerCase() === key);
    if (clinicalMatch) {
      return finalize(
        `${clinicalMatch.name} Nedir, Belirtileri ve Tedavisi | TRPsikiyatri`,
        `${clinicalMatch.summary.slice(0, 155)}...`,
        'article',
        clinicalMatch.name,
        [{ '@type': 'MedicalCondition', name: clinicalMatch.name, description: clinicalMatch.summary }]
      );
    }

    return finalize(
      `${route.targetId} — Ruh Sağlığı Rehberi | TRPsikiyatri`,
      `${route.targetId} hakkında kanıta dayalı bilgilendirme rehberi.`,
      'article',
      route.targetId,
      [],
      false
    );
  }

  // 2. Psikodinamik Portal (TR)
  if (route.portal === 'psychodynamic') {
    const numId = route.targetId ? parseInt(route.targetId, 10) : null;
    if (numId && PSYCHODYNAMIC_TITLES[numId]) {
      const insight = PSYCHODYNAMIC_TITLES[numId];
      return finalize(
        `#${numId} ${insight.title} (${insight.concept}) | TRPsikiyatri`,
        `${insight.summary} Dr. Mehmet Doğuş Sönmez psikodinamik psikiyatri içgörüleri.`,
        'article',
        insight.title
      );
    }

    return finalize(
      'Psikodinamik Yaklaşım & İçgörüler (20 Klinik Makale) | TRPsikiyatri',
      'Bilinçdışı süreçler, ego savunma mekanizmaları, aktarım-karşı aktarım ve günlük yaşamda psikanalitik farkındalık rehberi.',
      'article',
      'Psikodinamik İçgörüler'
    );
  }

  // 3. Klinik Portal (TR)
  if (!route.section) {
    return finalize(
      'Profesyoneller İçin Klinik Destek Merkezi | TRPsikiyatri',
      `Hekimler ve ruh sağlığı profesyonelleri için ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, QTc/CrCl/CYP450 hesaplayıcıları ve valide klinik ölçekler.`,
      'website',
      'Klinik Portal'
    );
  }
  const sec = route.section;

  if (sec === 'tables') {
    return finalize(
      'Hızlı Klinik Tablolar & Hesaplayıcılar (QTc, CYP450, CrCl) | TRPsikiyatri',
      'QTc hesaplayıcı (Bazett/Fridericia/Hodges), Cockcroft-Gault CrCl, CYP450 ilaç etkileşim matrisi, antipsikotik ve benzodiazepin eşdeğerlik tabloları.',
      'website',
      'Klinik Hesaplayıcılar'
    );
  }

  if (sec === 'assessment') {
    return finalize(
      'Klinik Değerlendirme & Ruhsal Durum Muayenesi (MSE) Atlası | TRPsikiyatri',
      'Yapılandırılmış psikiyatrik görüşme adımları, SAFE-T intihar risk değerlendirmesi, organik dışlama tetkikleri ve Mental Durum Muayenesi (MSE) atlası.',
      'website',
      'Klinik Değerlendirme'
    );
  }

  if (sec === 'scales') {
    if (route.targetId) {
      const scale = SCALES_DATA.find(s => s.id === route.targetId);
      if (scale) {
        const scaleRefs = scale.reference ? [scale.reference] : undefined;
        return finalize(
          `${scale.code} — ${scale.name} Skorlama & Klinik Yorumlama | TRPsikiyatri`,
          sliceAtWordBoundary(scale.description, 155),
          'article',
          `${scale.code} (${scale.name})`,
          [],
          false,
          scaleRefs
        );
      }
    }
    return finalize(
      'Klinik Psikiyatri Ölçekleri (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) | TRPsikiyatri',
      `${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} interaktif valide klinik ölçek (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) ve ${SCALES_DATA.filter((s) => s.scoringEnabled === false).length} referans ölçek özeti ile yapılandırılmış klinik puanlama rehberi.`,
      'website',
      'Klinik Ölçekler'
    );
  }

  if (sec === 'disorders') {
    if (route.targetId) {
      const disorder = DISORDERS_DATA.find(d => d.id === route.targetId);
      if (disorder) {
        const enCounterpart = ENGLISH_DISORDER_NAMES[disorder.id]?.name;
        const medicalCodes = [
          ...(disorder.icd11Code
            ? [{ '@type': 'MedicalCode', code: disorder.icd11Code, codingSystem: 'ICD-11' }]
            : []),
          ...(disorder.dsmCode
            ? [{ '@type': 'MedicalCode', code: disorder.dsmCode, codingSystem: 'DSM-5-TR' }]
            : [])
        ];
        const possibleTreatment = (disorder.firstLineTreatments || [])
          .slice(0, 3)
          .map(t => ({ '@type': 'MedicalTherapy', name: t.recommendation }));
        const differentialDiagnosis = (disorder.differentialDiagnosis || [])
          .slice(0, 4)
          .map(ddx => ({
            '@type': 'DDxElement',
            diagnosis: { '@type': 'MedicalCondition', name: ddx.condition }
          }));
        return finalize(
          `${disorder.name} (DSM-5-TR / ICD-11) Tanı & Tedavi | TRPsikiyatri`,
          sliceAtWordBoundary(disorder.summary, 155),
          'article',
          disorder.name,
          [
            {
              '@type': 'MedicalCondition',
              name: disorder.name,
              ...(enCounterpart && enCounterpart !== disorder.name ? { alternateName: enCounterpart } : {}),
              description: disorder.summary,
              ...(medicalCodes.length === 1
                ? { code: medicalCodes[0] }
                : medicalCodes.length > 1
                  ? { code: medicalCodes }
                  : {}),
              ...(possibleTreatment.length > 0 ? { possibleTreatment } : {}),
              ...(differentialDiagnosis.length > 0 ? { differentialDiagnosis } : {})
            }
          ],
          undefined,
          disorder.references
        );
      }
    }
    return finalize(
      `Psikiyatrik Tanılar & DSM-5-TR / ICD-11 Rehberi (${DISORDERS_DATA.length} Tanı) | TRPsikiyatri`,
      `${DISORDERS_DATA.length} psikiyatrik bozukluğun DSM-5-TR ve ICD-11 tanı kriterleri, ayırıcı tanı tabloları ve kanıta dayalı tedavi algoritmaları.`,
      'website',
      'Psikiyatrik Tanılar'
    );
  }

  if (sec === 'treatments') {
    if (route.targetId) {
      const med = MEDICATIONS_DATA.find(m => m.id === route.targetId);
      if (med) {
        return finalize(
          `${med.genericName} (${med.drugClass}) Dozaj, CYP450 & Monograf | TRPsikiyatri`,
          `${med.genericName} (${med.brandNamesTR.slice(0, 3).join(', ')}): endikasyonlar, başlangıç-hedef doz, yarı ömür (${med.halfLife}), CYP metabolizması ve izlem.`,
          'article',
          med.genericName,
          [
            {
              '@type': 'Drug',
              name: med.genericName,
              nonProprietaryName: med.genericName,
              alternateName: med.brandNamesTR,
              drugClass: { '@type': 'DrugClass', name: med.drugClass },
              clinicalPharmacology: med.receptorProfile.slice(0, 3).map(r => `${r.target} (${r.affinity})`).join(', ') || undefined,
              warning: med.blackBoxWarnings && med.blackBoxWarnings.length > 0 ? med.blackBoxWarnings[0] : undefined
            }
          ],
          Boolean(med.isDraft),
          med.references
        );
      }
    }
    return finalize(
      `Psikotrop İlaç Monografları & Tedavi Algoritmaları (${MEDICATIONS_DATA.length} İlaç) | TRPsikiyatri`,
      `${MEDICATIONS_DATA.length} psikotrop ilaç monografı (SSRI, SNRI, antipsikotikler, duygudurum dengeleyiciler), psikoterapiler ve nöromodülasyon (EKT/rTMS) kılavuzları.`,
      'website',
      'İlaçlar ve Tedaviler'
    );
  }

  if (sec === 'emergency') {
    if (route.targetId) {
      const emergency = EMERGENCY_TOPICS_DATA.find(e => e.id === route.targetId);
      if (emergency) {
        return finalize(
          `${emergency.title} Acil Psikiyatri Protokolü | TRPsikiyatri`,
          sliceAtWordBoundary(emergency.quickSummary, 155),
          'article',
          emergency.title
        );
      }
    }
    return finalize(
      'Acil Psikiyatri Protokolleri & Kriz Müdahale Rehberi | TRPsikiyatri',
      'Akut ajitasyon, malign katatoni, deliryum, intihar krizi, alkol/sedatif yoksunluğu ve NMS/Serotonin sendromu acil psikiyatri protokolleri.',
      'website',
      'Acil Psikiyatri'
    );
  }

  if (sec === 'special_areas') {
    if (route.targetId) {
      const special = SPECIAL_AREAS_DATA.find(s => s.id === route.targetId);
      if (special) {
        return finalize(
          `${special.title} Rehberi | TRPsikiyatri`,
          sliceAtWordBoundary(special.summary, 155),
          'article',
          special.title
        );
      }
    }
    return finalize(
      'Özel Alanlar & Konsültasyon-Liyezon Psikiyatrisi (CLP) | TRPsikiyatri',
      'CLP, gebelik ve emzirme (perinatal), geriatri, bağımlılık, çocuk-ergen, uyku bozuklukları, nöropsikiyatri ve adli psikiyatri kılavuzları.',
      'website',
      'Özel Alanlar'
    );
  }

  if (sec === 'references') {
    return finalize(
      'Uluslararası Psikiyatri Kılavuzları & Literatür Matrisi | TRPsikiyatri',
      'CANMAT, APA, NICE, RANZCP, BAP, WHO, TPD ve Maudsley klinik psikiyatri kılavuzlarının karşılaştırmalı literatür haritası.',
      'website',
      'Klinik Kılavuzlar',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  return finalize(
    'TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber',
    'Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız bilimsel psikiyatri ve psikofarmakoloji platformu.',
    'website',
    'TRPsikiyatri'
  );
}

function getEnglishSeoMetadata(
  route: RouteState,
  finalize: (
    titleRaw: string,
    description: string,
    ogType: string,
    crumbLabel: string,
    extraNodes?: Array<Record<string, unknown>>,
    overrideNoIndex?: boolean,
    citations?: string[],
    dateModified?: string
  ) => SeoMetadata
): SeoMetadata {
  if (route.portal === 'home') {
    return finalize(
      'TRPsikiyatri | Psychiatry & Psychopharmacology Reference',
      'Physician-led psychiatry, mental health and psychopharmacology resource with clinical guidelines, medication references and calculators.',
      'website',
      'TRPsikiyatri Home',
      [],
      undefined,
      [
        'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR), 2022.',
        'World Health Organization (WHO). International Classification of Diseases 11th Revision (ICD-11), 2022.',
        'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
      ]
    );
  }

  if (route.portal === 'explore') {
    return finalize(
      'Explore — Clinical Tools, Guides & 3D Labs Directory | TRPsikiyatri',
      `TRPsikiyatri Explore dashboard: unified navigation across ${DISORDERS_DATA.length} disorder guides, ${MEDICATIONS_DATA.length} medication monographs, ${COMMON_SYMPTOMS_DATA.length} Psychiatry A–Z concepts, clinical scales, calculators, and 3D labs.`,
      'website',
      'Explore'
    );
  }

  if (route.portal === 'resources') {
    return finalize(
      'Clinical Resources Center | Scales, Medications & Guidelines | TRPsikiyatri',
      `Validated diagnostic scales, ${MEDICATIONS_DATA.length} psychotropic medication monographs, 25 international clinical guidelines, and psychotherapy modalities.`,
      'website',
      'Clinical Resources',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  if (route.portal === 'research') {
    return finalize(
      'Research & Scientific Innovation Hub | Psychiatry Trials & Appraisal | TRPsikiyatri',
      'Critical appraisal of EMERGENT KarXT, SKYLARK zuranolone, ELEKT-D ketamine vs ECT, Hendershot semaglutide AUD RCT, CPIC pharmacogenomics, and STAR*D/CATIE/BALANCE.',
      'website',
      'Research Hub',
      [],
      undefined,
      [
        'Kaul I, et al. EMERGENT-2 KarXT Phase 3 RCT. Lancet 2024; PMID: 38104575',
        'Anand A, et al. ELEKT-D Ketamine vs ECT. N Engl J Med 2023; DOI: 10.1056/NEJMoa2302399',
        'Hendershot CS, et al. Semaglutide in Alcohol Use Disorder. JAMA Psychiatry 2025; PMID: 39937469',
        'Bousman CA, et al. CPIC Guideline for CYP2D6/CYP2C19 & SSRIs. Clin Pharmacol Ther 2023; PMID: 37032427'
      ]
    );
  }

  if (route.portal === 'evidence_hub') {
    return finalize(
      'Evidence Hub — Clinical Guidelines, Trials & Regulatory Intelligence | TRPsikiyatri',
      'Unified academic workspace integrating treatment guidelines, APA/CANMAT/NICE/WFSBP guideline comparison, research library, FDA/EMA/MHRA updates, and evidence summaries.',
      'website',
      'Evidence Hub',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)'
      ]
    );
  }

  if (route.portal === 'evidence_constellation') {
    return finalize(
      'Evidence Constellation — Psychiatric Knowledge Network | TRPsikiyatri',
      'Explore verified connections across psychiatric disorders, symptoms, psychotropic medications, neurobiology circuits, clinical tools, guidelines, and academic references.',
      'website',
      'Evidence Constellation',
      [],
      undefined,
      [
        'DSM-5-TR (American Psychiatric Association, 2022)',
        'ICD-11 Clinical Descriptions and Diagnostic Requirements (WHO)',
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology (5th Ed.)'
      ]
    );
  }

  if (route.portal === 'prescribing_assistant') {
    return finalize(
      'Prescribing Assistant — Organ Function & Medication Safety | TRPsikiyatri',
      `Renal (CrCl), hepatic (CYP450 / Child-Pugh), and cardiac (QTc) psychotropic prescribing safety, side-by-side medication comparison, and ${MEDICATIONS_DATA.length} monographs.`,
      'website',
      'Prescribing Assistant',
      [],
      undefined,
      [
        'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)',
        'Stahl SM. Essential Psychopharmacology Prescriber Guide.',
        'FDA / EMA / MHRA / TITCK Official Prescribing Information'
      ]
    );
  }

  if (route.portal === 'medcalc_hub') {
    if (route.targetId) {
      const calc = findMedCalcBySlug(route.targetId);
      if (calc) {
        return finalize(
          `${calc.titleEn} — MedCalc Hub | TRPsikiyatri`,
          calc.shortDescEn,
          'article',
          calc.titleEn
        );
      }
    }
    return finalize(
      'MedCalc Hub — Multidisciplinary Clinical Calculators | TRPsikiyatri',
      '20 multidisciplinary renal, hepatic, cardiovascular, metabolic, electrolyte, and preventive medicine calculators integrated with psychiatry tools.',
      'website',
      'MedCalc Hub'
    );
  }

  if (route.portal === 'lab_atlas') {
    if (route.targetId) {
      const lab = findLabAtlasMetaBySlug(route.targetId);
      if (lab) {
        return finalize(
          `${lab.nameEn} — LabAtlas Laboratory Reference | TRPsikiyatri`,
          lab.shortSummaryEn,
          'article',
          lab.nameEn
        );
      }
    }
    return finalize(
      'LabAtlas — Multidisciplinary Clinical Laboratory Atlas | TRPsikiyatri',
      '50 laboratory parameters across 9 clinical domains separating reference intervals, diagnostic thresholds, therapeutic targets, critical values, and TDM rules.',
      'website',
      'LabAtlas'
    );
  }

  if (route.portal === 'medpsych_nexus') {
    if (route.targetId) {
      const topic = findMedPsychMetaBySlug(route.targetId);
      if (topic) {
        return finalize(
          `${topic.titleEn} — MedPsych Nexus | TRPsikiyatri`,
          topic.shortSummaryEn,
          'article',
          topic.titleEn
        );
      }
    }
    return finalize(
      'MedPsych Nexus — Systemic Medicine & Psychiatry Reference | TRPsikiyatri',
      '40 consultation-liaison and systemic medical topics detailing organic differentials, medical red flags, and psychopharmacology precautions.',
      'website',
      'MedPsych Nexus'
    );
  }

  if (route.portal === 'adverse_effects') {
    if (route.targetId) {
      const art = findAdverseEffectArticleBySlug(route.targetId);
      if (art) {
        const citations = art.referenceIds
          .map((id) => ADVERSE_EFFECTS_BIBLIOGRAPHY_57[id]?.title)
          .filter((t): t is string => Boolean(t));
        return finalize(
          art.metaTitleEN,
          art.metaDescriptionEN,
          'article',
          art.titleEN,
          [],
          undefined,
          citations,
          art.structuredMetadata.editorialDate
        );
      }
    }
    return finalize(
      'Psychiatric Side Effects of Medications — Evidence Atlas | TRPsikiyatri',
      'Outcome-specific bilingual evidence reviews evaluating depression, anxiety, mania, psychosis and suicidality across GLP-1, finasteride, isotretinoin, montelukast, steroids, fluoroquinolones, hormonal contraception, levetiracetam and varenicline.',
      'website',
      'Psychiatric Side Effects Atlas',
      [],
      undefined,
      undefined,
      '2026-12-19'
    );
  }

  if (route.portal === 'merak') {
    const parsed = parseMerakTarget(route.targetId);
    if (parsed?.kind === 'archive') {
      if (parsed.page <= 1) {
        return finalize(
          'The Curiosity Archive — 100 Psychiatry & Mind Concepts | TRPsikiyatri',
          `Alphabetical archive of ${MERAK_ENTRIES.length} bilingual psychiatric phenomena, neuropsychiatric syndromes, and cultural constructs linked to ${MERAK_SOURCES.length} academic sources.`,
          'website',
          'Curiosity Archive'
        );
      }
      return finalize(
        `The Curiosity Archive · Page ${parsed.page} of ${MERAK_ARCHIVE_TOTAL_PAGES} | TRPsikiyatri`,
        `Page ${parsed.page} of ${MERAK_ARCHIVE_TOTAL_PAGES} in the alphabetical Curiosity Lab archive (12 concepts per page), linking source-backed mental phenomena.`,
        'website',
        `Page ${parsed.page}`
      );
    }
    if (parsed?.kind === 'concept') {
      const entry = parsed.entry;
      const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
      const citations = getMerakSourcesForEntry(entry).map((s) => s.title);
      return finalize(
        `${entry.name.en} (${entry.clinicalStatus.en}) — Curiosity Lab | TRPsikiyatri`,
        `${cat ? `${cat.en} · ` : ''}${entry.clinicalStatus.en} (#${entry.indexNumber}): ${entry.definition.en}`,
        'article',
        entry.name.en,
        [
          {
            '@type': 'DefinedTerm',
            name: entry.name.en,
            alternateName: entry.name.tr,
            description: entry.definition.en,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/curiosity/archive`
          }
        ],
        undefined,
        citations
      );
    }
    const rare25 =
      route.targetId && !route.targetId.startsWith('candidate:')
        ? findRare25StandaloneBySlug(route.targetId)
        : undefined;
    if (rare25) {
      const cat = MERAK_CATEGORIES_MAP[rare25.merakCategoryId];
      return finalize(
        `${rare25.name.en} — Curiosity Lab | TRPsikiyatri`,
        `${cat ? `${cat.en} · ` : ''}${rare25.clinicalStatusLabel.en}: ${rare25.intro.en}`,
        'article',
        rare25.name.en,
        [
          {
            '@type': 'DefinedTerm',
            name: rare25.name.en,
            alternateName: rare25.name.tr,
            description: rare25.intro.en,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/curiosity`
          }
        ]
      );
    }
    return finalize(
      'The Curiosity Lab — Psychiatry & Mind Phenomena Discovery | TRPsikiyatri',
      `Midnight Psychology discovery workspace featuring ${MERAK_ENTRIES.length} source-linked psychopathology phenomena and neuropsychiatric constructs awaiting physician review. ${MERAK_EDITORIAL_NOTE.en}`,
      'website',
      'The Curiosity Lab'
    );
  }

  if (route.portal === 'psychopedia') {
    return finalize(
      'Psychopedia — The Encyclopedia of Mind & Psychopathology | TRPsych Labs',
      'One encyclopedia. Three ways to explore the mind: A–Z Terms, Merak, and Phenomena within TRPsych Labs Knowledge Series.',
      'website',
      'Psychopedia'
    );
  }

  if (route.portal === 'phenomena') {
    const matchedPhen = route.targetId ? findPhenomenaStandaloneBySlug(route.targetId) : undefined;
    if (matchedPhen) {
      const cat = PHENOMENA_CATEGORIES_MAP[matchedPhen.categoryId];
      const summary = getPhenomenaStandaloneSummary(matchedPhen, 'en');
      return finalize(
        `${matchedPhen.nameEn} — Phenomena | TRPsych Labs`,
        `${cat.nameEn}: ${summary.summaryParagraphs[0]}`,
        'article',
        matchedPhen.nameEn,
        [
          {
            '@type': 'DefinedTerm',
            name: matchedPhen.nameEn,
            alternateName: matchedPhen.nameTr,
            description: summary.summaryParagraphs[0],
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/phenomena`
          }
        ]
      );
    }
    return finalize(
      'Phenomena — Psychopedia Phenomenology Directory | TRPsych Labs',
      'Beyond the familiar mind. Bilingual editorial inventory of 80 concepts spanning self and consciousness, neuropsychiatry, psychopharmacology, sleep, and cultural psychiatry.',
      'website',
      'Phenomena'
    );
  }

  if (route.portal === 'about') {
    return finalize(
      'About · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | TRPsikiyatri',
      `About TRPsikiyatri and TRPsych Labs (${PRIMARY_DOMAIN_HOST}) — an independent physician-led scientific psychiatry initiative founded by Dr. Mehmet Doğuş Sönmez — Medical Doctor Working in Psychiatry.`,
      'website',
      'About'
    );
  }

  if (route.portal === 'journey') {
    return finalize(
      'Our Journey · From Clinical Pearls to TRPsych Labs | TRPsikiyatri',
      'Chronological origin story of TRPsych Labs: from personal Clinical Pearls DS notes through PsikiyatriDB and PSYCHDS editions to our bilingual scientific digital platform.',
      'website',
      'Our Journey'
    );
  }

  if (route.portal === 'contact') {
    return finalize(
      'Contact & Editorial Feedback · TRPsych Labs | TRPsikiyatri',
      'Editorial feedback, scientific citation inquiries for TRPsikiyatri / TRPsych Labs, and international crisis helplines (988, 112, 999).',
      'website',
      'Contact'
    );
  }

  if (route.portal === 'legal') {
    return finalize(
      'Terms of Use, Privacy & Medical Disclaimer · TRPsych Labs | TRPsikiyatri',
      `Terms of use, zero-tracking privacy commitment, regulatory independence, and medical disclaimer for TRPsikiyatri (${PRIMARY_DOMAIN_HOST}) and TRPsych Labs.`,
      'website',
      'Terms & Privacy'
    );
  }

  if (route.portal === 'child_psychiatry') {
    return finalize(
      'Child & Adolescent Psychiatry | Parents & Clinicians Center | TRPsikiyatri',
      'A scientific educational center covering mental health, behavioural and neurodevelopmental difficulties during childhood and adolescence, with age-band parent guides and pediatric clinical references.',
      'website',
      'Child & Adolescent Psychiatry',
      [],
      undefined,
      [
        'https://www.nice.org.uk/guidance/ng87',
        'https://www.nice.org.uk/guidance/cg128',
        'https://www.nice.org.uk/guidance/cg170',
        'https://www.nice.org.uk/guidance/cg158',
        'https://www.nice.org.uk/guidance/ng134',
        'https://www.nice.org.uk/guidance/ng225'
      ]
    );
  }

  if (route.portal === 'sexual_health') {
    const baseCitations = [
      ...SEXUAL_HEALTH_TEXTBOOKS.map((b) => b.citationEn),
      ...SEXUAL_HEALTH_GUIDELINES.slice(0, 4).map((g) => g.citationEn)
    ];
    if (route.targetId) {
      if (route.targetId.startsWith('modul/') || route.targetId.startsWith('module/')) {
        const rawModSlug = route.targetId.split('/')[1];
        const mod = findSexualHealthModuleBySlug(rawModSlug);
        if (mod) {
          const modCitations = mod.keyRefs.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationEn).filter(Boolean);
          return finalize(
            `${mod.titleEn} · Sexuality & Psychology | TRPsikiyatri`,
            sliceAtWordBoundary(`${mod.summaryEn} ${mod.scopeEn}`, 158),
            'article',
            mod.titleEn,
            [],
            false,
            modCitations.length > 0 ? modCitations : baseCitations
          );
        }
      }
      const topic = findSexualHealthTopicBySlug(route.targetId);
      if (topic) {
        const topicCitations = topic.references.map((refId) => SEXUAL_HEALTH_BIBLIOGRAPHY_MAP[refId]?.citationEn).filter(Boolean);
        return finalize(
          `${topic.titleEn} — Sexuality & Psychology | TRPsikiyatri`,
          sliceAtWordBoundary(topic.paragraphsEn.join(' '), 158),
          'article',
          topic.titleEn,
          [],
          false,
          topicCitations
        );
      }
    }
    return finalize(
      'Sexuality & Psychology — Psychosexual Health & Clinical Sexual Medicine | TRPsikiyatri',
      `Evidence-based clinical portal spanning ${SEXUAL_HEALTH_MODULES.length} modules and ${SEXUAL_HEALTH_TOPICS.length} bilingual topics on psychosexual health, sexual dysfunctions, psychiatric comorbidities, SSRI/SNRI sexual side effects, and sex therapy.`,
      'website',
      'Sexuality & Psychology',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'neuropsychiatry') {
    const baseCitations = [
      'DSM-5-TR — American Psychiatric Association (2022)',
      'WHO ICD-11 — International Classification of Diseases 11th Revision',
      'Kaufman DM, Milstein MJ — Clinical Neurology for Psychiatrists',
      'Arciniegas DB, Yudofsky SC, Hales RE — Textbook of Neuropsychiatry and Clinical Neurosciences'
    ];
    if (route.targetId && !route.targetId.startsWith('cat:')) {
      const topic = findNeuropsychTopicBySlug(route.targetId);
      if (topic) {
        return finalize(
          `${topic.titleEn} — Neuropsychiatry | TRPsikiyatri`,
          sliceAtWordBoundary(`${topic.summaryEn}`, 158),
          'article',
          topic.titleEn,
          [],
          false,
          topic.references.length > 0 ? topic.references : baseCitations
        );
      }
    }
    return finalize(
      'Clinical Neuropsychiatry — Neurology & Psychiatry Intersection | TRPsikiyatri',
      `Clinical sciences at the intersection of neurology and psychiatry: ${NEUROPSYCHIATRY_CATEGORIES.length} core domains (A–L) and ${NEUROPSYCHIATRY_TOPICS.length} clinical dossiers.`,
      'website',
      'Clinical Neuropsychiatry',
      [],
      false,
      baseCitations
    );
  }

  if (route.portal === 'experimental') {
    const enSlug = getExperimentalSlug(route.targetId, 'en');
    const exp = enSlug ? EN_EXP_BY_EN_SLUG[enSlug] : undefined;
    return finalize(
      exp?.seoTitle || 'Experimental — 10 Interactive 3D Psychiatry Laboratories | TRPsikiyatri',
      exp?.seoDesc ||
        'Interactive 3D simulations covering drug-drug interactions, synaptic pharmacology, pharmacokinetics, brain circuits, sleep architecture, and HPA stress regulation.',
      'website',
      exp?.label || 'Experimental 3D Lab'
    );
  }

  if (route.portal === 'patient') {
    if (!route.targetId) {
      return finalize(
        'Psychiatry for Everyone — Mental Health & Family Guide | TRPsikiyatri',
        'Accessible, physician-edited guides on depression, anxiety, panic attacks, psychotherapy, medication FAQs, Psychiatry A–Z, and 24/7 crisis helplines.',
        'website',
        'Psychiatry for Everyone'
      );
    }

    if (route.targetId === 'hastaliklar' || route.targetId === 'disorders' || route.targetId === 'conditions') {
      return finalize(
        'Common Mental Health Conditions & Symptoms | Patient Guide | TRPsikiyatri',
        'Plain-language, evidence-based guides on depression, anxiety, panic disorder, bipolar disorder, OCD, adult ADHD, PTSD, insomnia, and schizophrenia.',
        'article',
        'Mental Health Conditions'
      );
    }

    if (route.targetId === 'yaklasimlar-ve-bilgiler' || route.targetId === 'yaklasimlar_bilgiler' || route.targetId === 'facts-myths') {
      return finalize(
        '50 Key Mental Health Facts & Common Myths | TRPsikiyatri',
        'Clear evidence-based answers addressing psychiatric myths using WHO, APA, NICE, and Maudsley clinical consensus.',
        'article',
        'Facts & Myths'
      );
    }

    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return finalize(
        'Psychotherapy Guide: CBT, EMDR, Schema, DBT & Choosing a Therapist | TRPsikiyatri',
        'Explore 19 evidence-based psychotherapy modalities, clinical indications, session formats, and ethical standards.',
        'article',
        'Psychotherapy Guide'
      );
    }

    if (route.targetId === 'ilaclar-sss' || route.targetId === 'ilaclar_sss' || route.targetId === 'medications-faq') {
      return finalize(
        'Psychiatric Medications: Frequently Asked Questions | TRPsikiyatri',
        'Clear clinical answers on antidepressant onset, non-addiction vs. tapering, side-effect management, and treatment duration.',
        'article',
        'Medications FAQ'
      );
    }

    if (route.targetId === 'acil-durumlar' || route.targetId === 'acil_durumlar' || route.targetId === 'emergency') {
      return finalize(
        'Crisis Support & 24/7 Mental Health Emergency Helplines (988 / 112 / 999) | TRPsikiyatri',
        'Immediate steps during a psychiatric emergency plus international and Turkish crisis numbers (988, 112, 999, 115 YEDAM).',
        'article',
        'Crisis Support'
      );
    }

    if (route.targetId === 'belirtiler' || route.targetId === 'yaygin-sikayetler' || route.targetId === 'symptoms') {
      const totalAZCount = COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ROUTE_META_LIST.length;
      return finalize(
        `Symptoms & Psychiatry A–Z (${totalAZCount} Clinical Concepts) | TRPsikiyatri`,
        `Bilingual A–Z psychiatric encyclopedia covering ${totalAZCount} concepts (${COMMON_SYMPTOMS_DATA.length} physician-reviewed core terms + ${EXPANDED_AZ_ROUTE_META_LIST.length} expanded clinical & lay concepts) across mania, psychosis, dissociation, hallucinations, delusions, and catatonia.`,
        'article',
        'Symptoms & Psychiatry A–Z'
      );
    }

    if (route.targetId.startsWith('belirtiler/') || route.targetId.startsWith('symptoms/')) {
      const symptomSlug = (
        route.targetId.startsWith('belirtiler/')
          ? route.targetId.slice('belirtiler/'.length)
          : route.targetId.slice('symptoms/'.length)
      ).toLowerCase();
      const resolvedAZ = findAnyAZEntryBySlug(symptomSlug);
      if (resolvedAZ?.kind === 'canonical') {
        const sym = resolvedAZ.term;
        const localized = getLocalizedSymptom(sym, 'en');
        const symSeo = getEnglishSymptomSeo(sym);
        const title = localized.seoTitle ? normalizeBrandSuffix(localized.seoTitle) : symSeo.title;
        const desc = localized.seoDescription || symSeo.description;
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: localized.label,
            alternateName: [sym.englishTerm, sym.medicalTerm],
            description: localized.shortAnswer,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/everyone/symptoms`
          }
        ];
        if (localized.faqs && localized.faqs.length > 0) {
          extraNodes.push({
            '@type': 'FAQPage',
            mainEntity: localized.faqs.slice(0, 6).map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          });
        }
        return finalize(
          title,
          desc,
          'article',
          localized.label,
          extraNodes,
          undefined,
          localized.references
        );
      }
      if (resolvedAZ?.kind === 'expanded') {
        const meta = resolvedAZ.meta;
        const title = normalizeBrandSuffix(meta.seoTitleEn || `${meta.labelEn} | TRPsikiyatri`);
        const desc = meta.seoDescriptionEn || meta.shortAnswerEn;
        const extraNodes: Array<Record<string, unknown>> = [
          {
            '@type': 'DefinedTerm',
            name: meta.labelEn,
            alternateName: [meta.englishTerm, meta.medicalTermTr],
            description: meta.shortAnswerEn,
            inDefinedTermSet: `${PRODUCTION_DOMAIN}/en/everyone/symptoms`
          }
        ];
        return finalize(
          title,
          desc,
          'article',
          meta.labelEn,
          extraNodes,
          false,
          meta.references
        );
      }
    }

    const cleanKey = route.targetId.toLowerCase();
    const registryGuide = findPatientGuideBySlugOrKey(cleanKey);
    const patientKey = (registryGuide?.enGuideKey || cleanKey) as keyof typeof ENGLISH_DISORDER_GUIDES;
    if (registryGuide && !registryGuide.isIndexable) {
      const draftGuide = ENGLISH_DISORDER_GUIDES[patientKey];
      return finalize(
        draftGuide ? `${draftGuide.seoHeading} | TRPsikiyatri` : `${route.targetId} — Patient Guide | TRPsikiyatri`,
        draftGuide?.warmIntro ? draftGuide.warmIntro.slice(0, 165) : 'Evidence-based mental health patient and family overview.',
        'article',
        draftGuide?.name || route.targetId,
        draftGuide ? [{ '@type': 'MedicalCondition', name: draftGuide.name, description: draftGuide.warmIntro }] : [],
        false
      );
    }

    if (patientKey && ENGLISH_DISORDER_GUIDES[patientKey]) {
      const g = ENGLISH_DISORDER_GUIDES[patientKey];
      const extraNodes: Array<Record<string, unknown>> = [
        { '@type': 'MedicalCondition', name: g.name, description: g.warmIntro }
      ];
      if (g.faqs && g.faqs.length > 0) {
        extraNodes.push({
          '@type': 'FAQPage',
          mainEntity: g.faqs.slice(0, 6).map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        });
      }
      return finalize(
        `${g.seoHeading} | TRPsikiyatri`,
        g.warmIntro ? g.warmIntro.slice(0, 158) : `${g.name}: accessible patient and family mental health guide.`,
        'article',
        g.name,
        extraNodes
      );
    }

    const clinicalMatch = DISORDERS_DATA.find(d => d.id.toLowerCase() === cleanKey);
    if (clinicalMatch) {
      const enDisorder = getEnglishDisorderSeo(clinicalMatch.id, clinicalMatch.name);
      return finalize(enDisorder.patientTitle, enDisorder.desc, 'article', getEnglishDisorderDisplayName(clinicalMatch.id, clinicalMatch.name), [
        { '@type': 'MedicalCondition', name: getEnglishDisorderDisplayName(clinicalMatch.id, clinicalMatch.name), description: enDisorder.desc }
      ]);
    }

    return finalize(
      `${route.targetId} — Mental Health Guide | TRPsikiyatri`,
      `Accessible patient and family overview for ${route.targetId}.`,
      'article',
      route.targetId,
      [],
      false
    );
  }

  if (route.portal === 'psychodynamic') {
    const numId = route.targetId ? parseInt(route.targetId, 10) : null;
    if (numId && ENGLISH_PSYCHODYNAMIC_ARTICLES[numId]) {
      const article = ENGLISH_PSYCHODYNAMIC_ARTICLES[numId];
      return finalize(
        `#${numId} ${article.title} (${article.concept}) | TRPsikiyatri`,
        `${article.summary.slice(0, 155)}`,
        'article',
        article.title
      );
    }
    return finalize(
      'Psychodynamic Insights & Ego Defenses (20 Readings) | TRPsikiyatri',
      'Accessible clinical readings exploring unconscious patterns, ego defenses, attachment, and everyday transference.',
      'article',
      'Psychodynamic Insights'
    );
  }

  // Professional / Clinical Portal (EN)
  if (!route.section) {
    return finalize(
      'Clinical Psychiatry Decision Support Portal | TRPsikiyatri',
      `Evidence-based clinical calculators, ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 disorder guides, ${MEDICATIONS_DATA.length} psychotropic monographs, and validated psychiatric rating scales.`,
      'website',
      'Clinical Portal'
    );
  }

  const sec = route.section;
  if (sec === 'tables') {
    return finalize(
      'Clinical Calculators & Matrices (QTc, CYP450, CrCl) | TRPsikiyatri',
      'Automated QTc calculator, Cockcroft-Gault CrCl, CYP450 interaction matrix, and antipsychotic/benzodiazepine equivalence tables.',
      'website',
      'Clinical Calculators'
    );
  }

  if (sec === 'assessment') {
    return finalize(
      'Psychiatric Assessment & Mental Status Exam (MSE) Atlas | TRPsikiyatri',
      'Structured clinical interview framework, SAFE-T suicide risk protocol, organic rule-out workup, and Mental Status Examination (MSE) atlas.',
      'website',
      'Clinical Assessment'
    );
  }

  if (sec === 'scales') {
    if (route.targetId) {
      const scale = SCALES_DATA.find(s => s.id === route.targetId);
      if (scale) {
        const enName = ENGLISH_SCALE_TITLES[scale.id] || scale.officialName || scale.name;
        const enCode = ENGLISH_SCALE_CODES[scale.id] || scale.code;
        const scaleRefs = scale.reference ? [scale.reference] : undefined;
        const scaleLabelWithCode = enName.includes(`(${enCode})`) ? enName : `${enName} (${enCode})`;
        return finalize(
          `${enCode} — ${enName} Scoring & Interpretation | TRPsikiyatri`,
          `${scaleLabelWithCode}: clinical target, cutoff thresholds, scoring rules, and structured psychiatric interpretation.`,
          'article',
          `${enCode} (${enName})`,
          [],
          false,
          scaleRefs
        );
      }
    }
    return finalize(
      'Clinical Psychiatry Rating Scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) | TRPsikiyatri',
      `${SCALES_DATA.filter((s) => s.scoringEnabled !== false).length} interactive validated psychiatric scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND) plus ${SCALES_DATA.filter((s) => s.scoringEnabled === false).length} reference summaries for standardized clinician assessments.`,
      'website',
      'Clinical Scales'
    );
  }

  if (sec === 'disorders') {
    if (route.targetId) {
      const disorder = DISORDERS_DATA.find(d => d.id === route.targetId);
      if (disorder) {
        const localized = getLocalizedDisorder(disorder, 'en');
        const enDisorder = getEnglishDisorderSeo(disorder.id, disorder.name);
        const enName = getEnglishDisorderDisplayName(disorder.id, disorder.name);
        const medicalCodes = [
          ...(localized.icd11Code
            ? [{ '@type': 'MedicalCode', code: localized.icd11Code, codingSystem: 'ICD-11' }]
            : []),
          ...(localized.dsmCode
            ? [{ '@type': 'MedicalCode', code: localized.dsmCode, codingSystem: 'DSM-5-TR' }]
            : [])
        ];
        const possibleTreatment = (localized.firstLineTreatments || [])
          .slice(0, 3)
          .map(t => ({ '@type': 'MedicalTherapy', name: t.recommendation }));
        const differentialDiagnosis = (localized.differentialDiagnosis || [])
          .slice(0, 4)
          .map(ddx => ({
            '@type': 'DDxElement',
            diagnosis: { '@type': 'MedicalCondition', name: ddx.condition }
          }));
        return finalize(
          enDisorder.title,
          sliceAtWordBoundary(enDisorder.desc, 160),
          'article',
          enName,
          [
            {
              '@type': 'MedicalCondition',
              name: enName,
              ...(disorder.name !== enName ? { alternateName: disorder.name } : {}),
              description: enDisorder.desc,
              ...(medicalCodes.length === 1
                ? { code: medicalCodes[0] }
                : medicalCodes.length > 1
                  ? { code: medicalCodes }
                  : {}),
              ...(possibleTreatment.length > 0 ? { possibleTreatment } : {}),
              ...(differentialDiagnosis.length > 0 ? { differentialDiagnosis } : {})
            }
          ],
          undefined,
          localized.references
        );
      }
    }
    return finalize(
      `Psychiatric Disorders & DSM-5-TR / ICD-11 Reference (${DISORDERS_DATA.length} Conditions) | TRPsikiyatri`,
      `Criteria, differential diagnosis tables, and first-line treatments across ${DISORDERS_DATA.length} psychiatric disorders.`,
      'website',
      'Psychiatric Disorders'
    );
  }

  if (sec === 'treatments') {
    if (route.targetId) {
      const med = MEDICATIONS_DATA.find(m => m.id === route.targetId);
      if (med) {
        const localized = getLocalizedMedication(med, 'en');
        const cleanBrands = cleanEnglishBrandList(med.brandNamesTR);
        const enMed = getEnglishMedicationSeo(med.id, med.drugClass, cleanBrands, localized.halfLife);
        const enName = ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName;
        const enClass = ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass;
        return finalize(
          enMed.title,
          enMed.desc,
          'article',
          enName,
          [
            {
              '@type': 'Drug',
              name: enName,
              nonProprietaryName: enName,
              ...(cleanBrands.length > 0 ? { alternateName: cleanBrands } : {}),
              drugClass: { '@type': 'DrugClass', name: enClass }
            }
          ],
          Boolean(med.isDraft),
          localized.references
        );
      }
    }
    return finalize(
      `Psychotropic Drug Monographs & Treatment Algorithms (${MEDICATIONS_DATA.length} Medications) | TRPsikiyatri`,
      `Detailed dosing, receptor profiles, CYP450 interactions, pregnancy safety, and ECT/rTMS protocols across ${MEDICATIONS_DATA.length} psychotropic agents.`,
      'website',
      'Medications & Treatments'
    );
  }

  if (sec === 'emergency') {
    if (route.targetId) {
      const em = ENGLISH_EMERGENCY_META[route.targetId];
      if (em) {
        return finalize(`${em.title} | Emergency Psychiatry | TRPsikiyatri`, em.desc, 'article', em.title);
      }
    }
    return finalize(
      'Emergency Psychiatry Protocols & Crisis Algorithms | TRPsikiyatri',
      'Clinical protocols for acute agitation, catatonia, delirium, suicide crisis, withdrawal, NMS, and serotonin syndrome.',
      'website',
      'Emergency Psychiatry'
    );
  }

  if (sec === 'special_areas') {
    if (route.targetId) {
      const sp = ENGLISH_SPECIAL_AREA_META[route.targetId];
      if (sp) {
        return finalize(`${sp.title} | Special Areas | TRPsikiyatri`, sp.desc, 'article', sp.title);
      }
    }
    return finalize(
      'Special Populations & Consultation-Liaison Psychiatry (CLP) | TRPsikiyatri',
      'Clinical guidelines for perinatal, geriatric, child-adolescent, addiction, sleep, neuropsychiatry, and forensic care.',
      'website',
      'Special Areas'
    );
  }

  if (sec === 'references') {
    return finalize(
      'International Psychiatry Guidelines & Evidence Matrix | TRPsikiyatri',
      'Consensus comparison matrix of CANMAT, APA, NICE, RANZCP, BAP, WHO, and Maudsley guidelines.',
      'website',
      'Clinical Guidelines',
      [],
      undefined,
      [
        'CANMAT 2023/2024 Mood Disorder Guidelines',
        'APA Clinical Practice Guidelines',
        'NICE Mental Health Guidelines',
        'FDA Clozapine Safety & REMS Removal Update (June 13, 2025)'
      ]
    );
  }

  return finalize(
    'TRPsikiyatri | Psychiatry & Psychopharmacology Reference',
    'Independent physician-led scientific psychiatry and psychopharmacology reference curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs).',
    'website',
    'TRPsikiyatri'
  );
}

export function getEnglishDisorderDisplayName(id: string, fallback: string): string {
  return ENGLISH_DISORDER_NAMES[id]?.name || fallback;
}
