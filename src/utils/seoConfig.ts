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
  ENGLISH_DISORDER_NAMES,
  EN_EXP_BY_KEY,
  EN_EXP_BY_TR_SLUG,
  EN_EXP_BY_EN_SLUG,
  getEnglishSymptomSeo,
  getEnglishDisorderSeo,
  getEnglishMedicationSeo
} from '../i18n/enContentMap';

const rawEnvSiteUrl =
  typeof import.meta !== 'undefined' &&
  (import.meta as unknown as { env?: Record<string, string> })?.env?.VITE_SITE_URL
    ? (import.meta as unknown as { env?: Record<string, string> }).env.VITE_SITE_URL.trim().replace(/\/+$/, '')
    : '';

const ENV_SITE_URL = /^https?:\/\/[^/\s]+\.[^/\s]+/i.test(rawEnvSiteUrl) ? rawEnvSiteUrl : '';

export const PRODUCTION_DOMAIN =
  ENV_SITE_URL ||
  (typeof window !== 'undefined' && window.location?.origin
    ? window.location.origin.replace(/\/+$/, '')
    : 'https://psikiyatri.io');

export interface RouteState {
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  lang?: AppLanguage;
  isNotFound?: boolean;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: string;
  lang: AppLanguage;
  ogLocale: 'tr_TR' | 'en_US';
  siteName: 'PSİKİYATRİ' | 'PSYCHIATRY';
  alternateUrls: {
    tr: string;
    en: string;
    xDefault: string;
  };
  jsonLd?: Record<string, unknown>;
  is404?: boolean;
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

/**
 * Generate clean bilingual URL path from route state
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

  if (portal === 'resources') {
    return isEn ? '/en/resources' : '/kaynaklar';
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

  if (portal === 'contact') {
    return isEn ? '/en/contact' : '/iletisim';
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
      const slug = targetId.startsWith('belirtiler/')
        ? targetId.slice('belirtiler/'.length)
        : targetId.slice('symptoms/'.length);
      if (isEn) {
        return slug ? `${base}/symptoms/${encodeURIComponent(slug)}` : `${base}/symptoms`;
      }
      return slug ? `${base}/belirtiler/${encodeURIComponent(slug)}` : `${base}/belirtiler`;
    }
    // Specific disorder under patient/everyone portal
    return isEn
      ? `${base}/condition/${encodeURIComponent(targetId)}`
      : `${base}/hastalik/${encodeURIComponent(targetId)}`;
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

/**
 * Parse an incoming path string (e.g. /klinik/tanilar/mdd or /en/clinical/disorders/mdd) into RouteState
 */
export function resolveRouteFromPath(rawPath: string): RouteState {
  let cleaned = rawPath.trim();

  // Strip hash prefix if present
  if (cleaned.startsWith('#')) {
    cleaned = cleaned.replace(/^#\/?/, '/');
  }

  // Remove query parameters and trailing slashes (except root)
  cleaned = cleaned.split('?')[0].split('#')[0];
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }

  if (!cleaned || cleaned === '/') {
    return { portal: 'home', lang: 'tr' };
  }

  const allSegments = cleaned.split('/').filter(Boolean).map(decodeURIComponent);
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

  if (first === 'kaynaklar' || first === 'resources') {
    return { portal: 'resources', lang };
  }

  if (first === 'deneysel' || first === 'experimental') {
    return { portal: 'experimental', targetId: segments[1], lang };
  }

  if (first === 'hakkinda' || first === 'hakkimizda' || first === 'about') {
    return { portal: 'about', lang };
  }

  if (first === 'iletisim' || first === 'contact') {
    return { portal: 'contact', lang };
  }

  // 1. Bireysel / Everyone / Patient Portal
  if (first === 'bireysel' || first === 'patient' || first === 'everyone') {
    const second = segments[1]?.toLowerCase();
    if (!second) {
      return { portal: 'patient', lang };
    }
    if ((second === 'hastalik' || second === 'condition') && segments[2]) {
      return { portal: 'patient', targetId: segments[2], lang };
    }
    if (second === 'conditions' || second === 'hastaliklar' || second === 'disorders') {
      return { portal: 'patient', targetId: 'hastaliklar', lang };
    }
    if (second === 'belirtiler' || second === 'yaygin-sikayetler' || second === 'symptoms') {
      return {
        portal: 'patient',
        targetId: segments[2] ? `belirtiler/${segments[2]}` : 'belirtiler',
        lang
      };
    }
    if (second === 'terapiler' || second === 'therapies') {
      return { portal: 'patient', targetId: 'terapiler', lang };
    }
    if (second === 'ilaclar-sss' || second === 'ilaclar_sss' || second === 'medications-faq') {
      return { portal: 'patient', targetId: 'ilaclar-sss', lang };
    }
    if (second === 'yaklasimlar-ve-bilgiler' || second === 'yaklasimlar_bilgiler' || second === 'facts-myths') {
      return { portal: 'patient', targetId: 'yaklasimlar-ve-bilgiler', lang };
    }
    if (second === 'acil-durumlar' || second === 'acil_durumlar' || second === 'emergency') {
      return { portal: 'patient', targetId: 'acil-durumlar', lang };
    }
    return { portal: 'patient', targetId: second, lang };
  }

  // 2. Psikodinamik / Psychodynamic Portal
  if (first === 'psikodinamik' || first === 'psychodynamic') {
    const second = segments[1]?.toLowerCase();
    if ((second === 'makale' || second === 'article') && segments[2]) {
      return { portal: 'psychodynamic', targetId: segments[2], lang };
    }
    if (second) {
      return { portal: 'psychodynamic', targetId: second, lang };
    }
    return { portal: 'psychodynamic', lang };
  }

  // 3. Klinik / Clinical / Professional Portal
  if (first === 'klinik' || first === 'professional' || first === 'clinical') {
    const second = segments[1]?.toLowerCase();
    if (!second) {
      return { portal: 'professional', lang };
    }
    const section = SLUG_TO_SECTION[second];
    if (section) {
      return {
        portal: 'professional',
        section,
        targetId: segments[2],
        lang
      };
    }
    return { portal: 'professional', section: 'tables', lang, isNotFound: true };
  }

  // 4. Direct top-level shortcuts (e.g. /tanilar/mdd -> /klinik/tanilar/mdd)
  if (SLUG_TO_SECTION[first]) {
    return {
      portal: 'professional',
      section: SLUG_TO_SECTION[first],
      targetId: segments[1],
      lang
    };
  }

  return { portal: 'home', lang, isNotFound: true };
}

/**
 * Get comprehensive, accurate bilingual SEO metadata for any route
 */
export function getSeoMetadataForRoute(route: RouteState): SeoMetadata {
  const lang: AppLanguage = route.lang === 'en' ? 'en' : 'tr';
  const trPath = getRoutePath(route.portal, route.section, route.targetId, 'tr');
  const enPath = getRoutePath(route.portal, route.section, route.targetId, 'en');
  const currentPath = lang === 'en' ? enPath : trPath;

  const trUrl = `${PRODUCTION_DOMAIN}${trPath === '/' ? '' : trPath}`;
  const enUrl = `${PRODUCTION_DOMAIN}${enPath === '/' ? '' : enPath}`;
  const canonicalUrl = `${PRODUCTION_DOMAIN}${currentPath === '/' ? '' : currentPath}`;
  const ogLocale: 'tr_TR' | 'en_US' = lang === 'en' ? 'en_US' : 'tr_TR';
  const siteName: 'PSİKİYATRİ' | 'PSYCHIATRY' = lang === 'en' ? 'PSYCHIATRY' : 'PSİKİYATRİ';
  const alternateUrls = {
    tr: trUrl,
    en: enUrl,
    xDefault: trUrl
  };

  if (route.isNotFound) {
    return lang === 'en'
      ? {
          title: 'Page Not Found (404) | PSYCHIATRY',
          description: 'The requested psychiatry guide or clinical reference page could not be found.',
          canonicalUrl,
          ogType: 'website',
          lang,
          ogLocale,
          siteName,
          alternateUrls,
          is404: true
        }
      : {
          title: 'Sayfa Bulunamadı (404) | PSİKİYATRİ',
          description: 'Aradığınız psikiyatri rehberi veya klinik içerik sayfası bulunamadı.',
          canonicalUrl,
          ogType: 'website',
          lang,
          ogLocale,
          siteName,
          alternateUrls,
          is404: true
        };
  }

  if (lang === 'en') {
    return getEnglishSeoMetadata(route, canonicalUrl, alternateUrls);
  }

  // Default fallback (TR)
  const baseTitle = 'PSİKİYATRİ | Kanıta Dayalı Klinik Psikiyatri Rehberi & Karar Destek';
  const baseDescription =
    'Dr. Mehmet Doğuş Sönmez koordinatörlüğünde hazırlanan, DSM-5-TR, Maudsley, Stahl, Oxford, APA ve TPD kılavuzlarıyla yapılandırılmış akademik psikiyatri portalı.';

  if (route.portal === 'home') {
    return {
      title: 'PSİKİYATRİ | Psikiyatri Bilgi ve Klinik Destek Platformu',
      description:
        'Ruh sağlığı, psikoterapi yaklaşımları, psikiyatri ilaçları ve hekimler için kanıta dayalı klinik araçlara ilişkin bilimsel, tarafsız ve anlaşılır başvuru kaynağı.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (route.portal === 'resources') {
    return {
      title: 'Klinik Kaynaklar Merkezi | Ölçekler, İlaç Bilgileri & Kılavuzlar | PSİKİYATRİ',
      description: 'Tanı ölçekleri, psikotrop ilaç rehberleri, uluslararası klinik kılavuzlar ve terapötik yaklaşımlar tek merkezde.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (route.portal === 'about') {
    return {
      title: 'Hakkında · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | PSİKİYATRİ',
      description:
        'TRPsych Labs çatısı altındaki psikiyatri.io, trpsikiyatri.com, trpsikiyatri.org ve trpsikiyatri.online yayın ekosistemi ile Psikiyatrist & Psikoterapist Dr. Mehmet Doğuş Sönmez hakkında.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (route.portal === 'contact') {
    return {
      title: 'İletişim & Editöryal Geri Bildirim · TRPsych Labs | PSİKİYATRİ',
      description:
        'TRPsych Labs projeleri için editöryal geri bildirim, bilimsel kaynak önerileri ve Türkiye resmi acil ruh sağlığı destek hatları (112, 182 MHRS, 115 YEDAM).',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (route.portal === 'experimental') {
    const expTitles: Record<string, { title: string; desc: string }> = {
      'ilac-etkilesimi': {
        title: '3D İlaç Etkileşim Ağı | Deneysel Lab | PSİKİYATRİ',
        desc: 'Lityum, Klozapin, CYP450 ve QTc ilaç etkileşimlerini 3D ağ üzerinde adım adım anlatımla inceleyin.'
      },
      sinaps: {
        title: '3D Sinaptik Reseptör Laboratuvarı | Deneysel Lab | PSİKİYATRİ',
        desc: 'SERT, 5-HT2A, D2 ve GABA-A reseptör farmakolojisini interaktif 3D sinaps simülasyonu ile gözlemleyin.'
      },
      farmakokinetik: {
        title: '3D Farmakokinetik & Kararlı Durum | Deneysel Lab | PSİKİYATRİ',
        desc: 'Psikotrop ilaçlarda doz, yarı ömür ve klirensin plazma düzeyleri ile terapötik pencereye etkisinin 3D modeli.'
      },
      'beyin-devreleri': {
        title: '3D Beyin Devreleri & Limbik Atlas | Deneysel Lab | PSİKİYATRİ',
        desc: 'Prefrontal korteks, amigdala, hipokampus ve CSTC devrelerinin depresyon, anksiyete ve OKB’deki 3D modeli.'
      },
      'uyku-mimarisi': {
        title: '3D Uyku Mimarisi & Sirkadiyen Ritim | Deneysel Lab | PSİKİYATRİ',
        desc: 'REM/N3 evreleri, SCN sirkadiyen ritim ve mavi ışık yükünün uyku hipnogramına 3D etkisi.'
      },
      'hpa-stres': {
        title: '3D HPA Ekseni & Kortizol Döngüsü | Deneysel Lab | PSİKİYATRİ',
        desc: 'CRH, ACTH ve kortizol geri bildirim döngüsünün stres yükü altındaki 3D simülasyonu.'
      },
      'otonom-vagus': {
        title: '3D Otonom Sinir Sistemi & Vagus | Deneysel Lab | PSİKİYATRİ',
        desc: 'Sempatik alarm ve vagal regülasyonun kalp hızı ve HRV üzerindeki 3D etkileşimi.'
      },
      noromodulasyon: {
        title: '3D rTMS, tDCS & EKT Laboratuvarı | Deneysel Lab | PSİKİYATRİ',
        desc: 'Manyetik bobin alanları ve nöromodülasyon tedavilerinin kortikal etkilerinin 3D görselleştirmesi.'
      },
      'zihin-haritasi': {
        title: '3D Psikiyatrik Zihin & Tanı Haritası | Deneysel Lab | PSİKİYATRİ',
        desc: 'Klinik tanılar, nörobiyolojik/psikodinamik çekirdek ve tedaviler arasındaki 3 katmanlı 3D ağ.'
      },
      'savunma-mekanizmalari': {
        title: '3D Savunma Mekanizmaları & Benlik | Deneysel Lab | PSİKİYATRİ',
        desc: 'Ego savunma kalkanları, id dürtü çekirdeği ve süperego baskısının 3D psikodinamik modeli.'
      }
    };
    const trSlug = getExperimentalSlug(route.targetId, 'tr');
    const match = trSlug ? expTitles[trSlug] : undefined;
    return {
      title: match?.title || 'Deneysel (Experimental) — 10 İnteraktif 3D Psikiyatri Laboratuvarı | PSİKİYATRİ',
      description:
        match?.desc ||
        '3D ilaç etkileşim ağı, beyin devreleri, farmakokinetik, uyku mimarisi, HPA ekseni, vagal regülasyon ve psikodinamik savunma simülasyonları.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  // 1. Bireysel Portal (TR)
  if (route.portal === 'patient') {
    if (!route.targetId) {
      return {
        title: 'Herkes İçin Psikiyatri — Ruh Sağlığı & Aile Rehberi | PSİKİYATRİ',
        description:
          'Herkes için anlaşılır, sıcak ve tıbbi olarak doğrulanmış psikiyatri rehberi. Depresyon, anksiyete, panik atak ve kriz destek hatları.',
        canonicalUrl,
        ogType: 'website',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    if (route.targetId === 'hastaliklar' || route.targetId === 'disorders') {
      return {
        title: 'Sık Görülen Ruh Sağlığı Sorunları ve Belirtileri | Hasta & Aile | PSİKİYATRİ',
        description: 'Depresyon, anksiyete, panik atak, bipolar, OKB, DEHB ve travma hakkında en çok merak edilen sorular ve anlaşılır yanıtlar.',
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    if (route.targetId === 'yaklasimlar-ve-bilgiler' || route.targetId === 'yaklasimlar_bilgiler') {
      return {
        title: '50 Önemli Ruh Sağlığı Gerçeği & Doğru Bilinen Yanlışlar (Mitler) | PSİKİYATRİ',
        description: 'Psikiyatri ilaçları bağımlılık yapar mı? İradeyle geçer mi? Toplumda sık rastlanan yanılgıların bilimsel ve net açıklamaları.',
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return {
        title: 'Psikoterapi Rehberi: Hangi Terapi Ne İşe Yarar? Ekoller & Uzman Seçimi | PSİKİYATRİ',
        description: 'Bilişsel Davranışçı Terapi (BDT), EMDR, Şema, Dinamik Terapi ve ACT. İlaç mı terapi mi? Doğru psikoterapist seçimi ve seans süreçleri.',
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    if (route.targetId === 'ilaclar-sss' || route.targetId === 'ilaclar_sss') {
      return {
        title: 'Psikiyatri İlaçları Hakkında Merak Edilenler (Sıkça Sorulan Sorular) | PSİKİYATRİ',
        description: 'Antidepresanlar ne zaman etki eder? Kilo aldırır mı? İlaç nasıl bırakılır? Hekim onaylı açık ve net cevaplar.',
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    if (route.targetId === 'acil-durumlar' || route.targetId === 'acil_durumlar') {
      return {
        title: 'Acil Durumlar & 7/24 Kriz Destek Hatları (112, 182, 115 YEDAM) | PSİKİYATRİ',
        description: 'Psikiyatrik kriz anında ve acil durumlarda nereye başvurulmalı? 112 Acil Çağrı, 182 MHRS ve YEDAM ücretsiz destek hatları.',
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    if (route.targetId === 'belirtiler' || route.targetId === 'yaygin-sikayetler') {
      return {
        title: `Belirtiler & Psikiyatri A–Z (${COMMON_SYMPTOMS_DATA.length} Kavram) | PSİKİYATRİ`,
        description:
          'Mani nedir, psikoz nedir, halüsinasyon, hezeyan, katatoni, dissosiyasyon ve sık aranan tüm psikiyatri kavramları için kanıta dayalı Türkçe ansiklopedi.',
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    if (route.targetId.startsWith('belirtiler/')) {
      const symptomSlug = route.targetId.slice('belirtiler/'.length).toLowerCase();
      const sym = COMMON_SYMPTOMS_DATA.find(item => item.slug === symptomSlug);
      if (sym) {
        return {
          title: sym.seoTitle,
          description: sym.seoDescription,
          canonicalUrl,
          ogType: 'article',
          lang,
          ogLocale,
          siteName,
          alternateUrls
        };
      }
    }

    const key = route.targetId.toLowerCase();
    const trDisorderSeoMap: Record<string, { title: string; desc: string }> = {
      depression: {
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Geçer? | PSİKİYATRİ',
        desc: 'Depresyon nedir, neden olur? En yaygın belirtileri, bilimsel tedavi seçenekleri ve ailelerin yaklaşım rehberi.'
      },
      depresyon: {
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Geçer? | PSİKİYATRİ',
        desc: 'Depresyon nedir, neden olur? En yaygın belirtileri, bilimsel tedavi seçenekleri ve ailelerin yaklaşım rehberi.'
      },
      anxiety: {
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir ve Nasıl Geçer? | PSİKİYATRİ',
        desc: 'Sürekli kötü bir şey olacak hissi ve nefes darlığı. Anksiyete belirtileri, bedensel yansımaları ve kanıtlanmış tedavi yolları.'
      },
      anksiyete: {
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir ve Nasıl Geçer? | PSİKİYATRİ',
        desc: 'Sürekli kötü bir şey olacak hissi ve nefes darlığı. Anksiyete belirtileri, bedensel yansımaları ve kanıtlanmış tedavi yolları.'
      },
      yab: {
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir ve Nasıl Geçer? | PSİKİYATRİ',
        desc: 'Sürekli kötü bir şey olacak hissi ve nefes darlığı. Anksiyete belirtileri, bedensel yansımaları ve kanıtlanmış tedavi yolları.'
      },
      panic: {
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | PSİKİYATRİ',
        desc: 'Panik atak anında bedende neler olur? Ölüm korkusu, nefes açlığı, çarpıntı ve tıbbi değerlendirme rehberi.'
      },
      panik: {
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | PSİKİYATRİ',
        desc: 'Panik atak anında bedende neler olur? Ölüm korkusu, nefes açlığı, çarpıntı ve tıbbi değerlendirme rehberi.'
      },
      'panik-atak': {
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | PSİKİYATRİ',
        desc: 'Panik atak anında bedende neler olur? Ölüm korkusu, nefes açlığı, çarpıntı ve tıbbi değerlendirme rehberi.'
      },
      bipolar: {
        title: 'Bipolar Bozukluk Nedir, Evreleri ve Belirtileri Nelerdir? | PSİKİYATRİ',
        desc: 'Mani, hipomani ve ağır depresyon döngüleri. İki uçlu duygudurum bozukluğu nedir, nasıl tedavi edilir ve aileler nasıl destek olur?'
      },
      ocd: {
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir, Takıntılar Nasıl Geçer? | PSİKİYATRİ',
        desc: 'Zihne gelen takıntılı düşünceler ve tekrarlayıcı davranışlar. OKB neden olur, iradeyle düzelir mi ve etkili tedavisi nasıldır?'
      },
      okb: {
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir, Takıntılar Nasıl Geçer? | PSİKİYATRİ',
        desc: 'Zihne gelen takıntılı düşünceler ve tekrarlayıcı davranışlar. OKB neden olur, iradeyle düzelir mi ve etkili tedavisi nasıldır?'
      },
      adhd: {
        title: 'Yetişkin DEHB Nedir, Belirtileri Nelerdir? | PSİKİYATRİ',
        desc: 'Sürekli erteleme, dikkat dağınıklığı ve içsel huzursuzluk. Yetişkinlerde dikkat eksikliği ve hiperaktivite tanı ve tedavisi.'
      },
      dehb: {
        title: 'Yetişkin DEHB Nedir, Belirtileri Nelerdir? | PSİKİYATRİ',
        desc: 'Sürekli erteleme, dikkat dağınıklığı ve içsel huzursuzluk. Yetişkinlerde dikkat eksikliği ve hiperaktivite tanı ve tedavisi.'
      },
      ptsd: {
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Nasıl Tedavi Edilir? | PSİKİYATRİ',
        desc: 'Travmatik anıların zihinden silinmemesi, flashback ve kabuslar. Travma neden kronikleşir ve EMDR/terapi ile nasıl iyileşir?'
      },
      travma: {
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Nasıl Tedavi Edilir? | PSİKİYATRİ',
        desc: 'Travmatik anıların zihinden silinmemesi, flashback ve kabuslar. Travma neden kronikleşir ve EMDR/terapi ile nasıl iyileşir?'
      },
      tssb: {
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Nasıl Tedavi Edilir? | PSİKİYATRİ',
        desc: 'Travmatik anıların zihinden silinmemesi, flashback ve kabuslar. Travma neden kronikleşir ve EMDR/terapi ile nasıl iyileşir?'
      }
    };
    if (trDisorderSeoMap[key]) {
      return {
        title: trDisorderSeoMap[key].title,
        description: trDisorderSeoMap[key].desc,
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    const draftDisorderTitles: Record<string, string> = {
      social_anxiety: 'Sosyal Anksiyete (Sosyal Fobi)',
      sosyal_fobi: 'Sosyal Anksiyete (Sosyal Fobi)',
      'sosyal-kaygi': 'Sosyal Anksiyete (Sosyal Fobi)',
      insomnia: 'Kronik Uykusuzluk (İnsomni)',
      uykusuzluk: 'Kronik Uykusuzluk (İnsomni)',
      somatization: 'Hastalık Kaygısı ve Bedenselleştirme',
      bedensellestirme: 'Hastalık Kaygısı ve Bedenselleştirme',
      schizophrenia: 'Şizofreni ve Psikotik Bozukluklar',
      sizofreni: 'Şizofreni ve Psikotik Bozukluklar',
      eating_disorders: 'Yeme Bozuklukları',
      'yeme-bozuklugu': 'Yeme Bozuklukları',
      burnout: 'Tükenmişlik Sendromu (Burnout)',
      tukenmislik: 'Tükenmişlik Sendromu (Burnout)',
      addiction: 'Alkol ve Madde Bağımlılığı',
      bagimlilik: 'Alkol ve Madde Bağımlılığı',
      grief: 'Uzamış & Komplike Yas',
      yas: 'Uzamış & Komplike Yas',
      borderline: 'Borderline (Sınır) Kişilik Bozukluğu',
      'sinir-kisilik': 'Borderline (Sınır) Kişilik Bozukluğu',
      specific_phobia: 'Özgül Fobiler',
      'ozgul-fobi': 'Özgül Fobiler',
      agoraphobia: 'Agorafobi',
      agorafobi: 'Agorafobi',
      postpartum: 'Doğum Sonrası (Postpartum) Depresyon',
      'dogum-sonrasi': 'Doğum Sonrası (Postpartum) Depresyon',
      pmdd: 'Adet Öncesi Disforik Bozukluk (PMDB)',
      pmdb: 'Adet Öncesi Disforik Bozukluk (PMDB)',
      dissociative: 'Dissosiyatif Bozukluklar',
      dissosiyatif: 'Dissosiyatif Bozukluklar',
      bdd: 'Beden Algısı (Beden Dismorfik) Bozukluğu',
      'beden-dismorfik': 'Beden Algısı (Beden Dismorfik) Bozukluğu',
      trichotillomania: 'Saç ve Deri Yolma Bozukluğu (Trikotillomani)',
      trikotillomani: 'Saç ve Deri Yolma Bozukluğu (Trikotillomani)',
      dementia: 'Demans ve Bilişsel Bozukluklar',
      demans: 'Demans ve Bilişsel Bozukluklar',
      autism: 'Otizm Spektrum Bozukluğu',
      otizm: 'Otizm Spektrum Bozukluğu'
    };

    if (draftDisorderTitles[key]) {
      return {
        title: `${draftDisorderTitles[key]} Nedir? | Herkes İçin Psikiyatri | PSİKİYATRİ`,
        description: `${draftDisorderTitles[key]} hasta ve aile bilgilendirme rehberi.`,
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    const clinicalMatch = DISORDERS_DATA.find(d => d.id.toLowerCase() === key);
    if (clinicalMatch) {
      return {
        title: `${clinicalMatch.name} Nedir, Belirtileri ve Tedavisi | PSİKİYATRİ`,
        description: `${clinicalMatch.summary.slice(0, 155)}...`,
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    return {
      title: `${route.targetId.toUpperCase()} Nedir, Belirtileri ve Tedavisi | PSİKİYATRİ`,
      description: `${route.targetId} hakkında anlaşılır bilgilendirme rehberi.`,
      canonicalUrl,
      ogType: 'article',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  // 2. Psikodinamik Portal (TR)
  if (route.portal === 'psychodynamic') {
    const numId = route.targetId ? parseInt(route.targetId, 10) : null;
    if (numId && PSYCHODYNAMIC_TITLES[numId]) {
      const insight = PSYCHODYNAMIC_TITLES[numId];
      return {
        title: `#${numId} ${insight.title} (${insight.concept}) | PSİKİYATRİ`,
        description: `${insight.summary} Dr. Mehmet Doğuş Sönmez psikanalitik psikiyatri içgörüleri.`,
        canonicalUrl,
        ogType: 'article',
        lang,
        ogLocale,
        siteName,
        alternateUrls
      };
    }

    return {
      title: 'Psikodinamik Yaklaşım & İçgörüler (20 Klinik Makale) | PSİKİYATRİ',
      description: 'Bilinçdışı süreçler, ego savunma mekanizmaları, aktarım-karşı aktarım ve günlük yaşamda psikanalitik farkındalık rehberi.',
      canonicalUrl,
      ogType: 'article',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  // 3. Klinik Portal (TR)
  if (!route.section) {
    return {
      title: 'Profesyoneller İçin Klinik Destek Merkezi | PSİKİYATRİ',
      description: 'Klinik karar süreçlerinizi destekleyen hesaplayıcılar, tedavi rehberleri, ilaç güvenliği araçları ve tanı ölçütleri.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }
  const sec = route.section;

  if (sec === 'tables') {
    return {
      title: 'Hızlı Klinik Tablolar & Hesaplayıcılar (QTc, CYP, CrCl) | PSİKİYATRİ',
      description: 'QTc otomatik hesaplayıcı, Cockcroft-Gault CrCl, CYP450 etkileşim matrisi, antipsikotik ve benzodiazepin eşdeğerlik tabloları.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (sec === 'assessment') {
    return {
      title: 'Klinik Değerlendirme & Ruhsal Durum Muayenesi (MSE) Atlası | PSİKİYATRİ',
      description: 'Yapılandırılmış psikiyatrik görüşme adımları, SAFE-T intihar risk protokolü ve interaktif Mental Durum Muayenesi (MSE) atlası.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (sec === 'scales') {
    if (route.targetId) {
      const scale = SCALES_DATA.find(s => s.id === route.targetId);
      if (scale) {
        return {
          title: `${scale.code} - ${scale.name} Skorlama & Yorumlama | PSİKİYATRİ`,
          description: `${scale.description.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article',
          lang,
          ogLocale,
          siteName,
          alternateUrls
        };
      }
    }
    return {
      title: 'Valide Edilmiş 41 Klinik Psikiyatri Ölçeği & Puanlama | PSİKİYATRİ',
      description: 'PHQ-9, GAD-7, YMRS, HAM-D, PANSS, ASRS, BDI ve SMMT dahil 41 psikiyatrik ölçek ve otomatik klinik yorumlama.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (sec === 'disorders') {
    if (route.targetId) {
      const disorder = DISORDERS_DATA.find(d => d.id === route.targetId);
      if (disorder) {
        return {
          title: `${disorder.name} (DSM-5 / ICD-11) Tanı & Tedavi | PSİKİYATRİ`,
          description: `${disorder.summary.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article',
          lang,
          ogLocale,
          siteName,
          alternateUrls
        };
      }
    }
    return {
      title: 'Psikiyatrik Tanılar & DSM-5-TR / ICD-11 Hastalık Rehberleri | PSİKİYATRİ',
      description: `${DISORDERS_DATA.length} psikiyatrik bozukluk ve klinik tablonun tanı kriterleri, ayırıcı tanı tabloları ve kanıta dayalı tedavi algoritmaları.`,
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (sec === 'treatments') {
    if (route.targetId) {
      const med = MEDICATIONS_DATA.find(m => m.id === route.targetId);
      if (med) {
        return {
          title: `${med.genericName} (${med.drugClass}) Dozaj, CYP & Monograf | PSİKİYATRİ`,
          description: `${med.genericName} (${med.brandNamesTR.join(', ')}): Başlangıç ve hedef dozu, yarı ömrü, CYP metabolizması ve yan etki yönetimi.`,
          canonicalUrl,
          ogType: 'article',
          lang,
          ogLocale,
          siteName,
          alternateUrls
        };
      }
    }
    return {
      title: 'Tedaviler, Psikotrop İlaç Monografları & Algoritmalar | PSİKİYATRİ',
      description: `${MEDICATIONS_DATA.length} psikotrop ilaç monografı, psikoterapiler, nöromodülasyon (EKT/rTMS) ve yan etki yönetim algoritmaları.`,
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (sec === 'emergency') {
    if (route.targetId) {
      const emergency = EMERGENCY_TOPICS_DATA.find(e => e.id === route.targetId);
      if (emergency) {
        return {
          title: `${emergency.title} Acil Psikiyatri Protokolü | PSİKİYATRİ`,
          description: `${emergency.quickSummary.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article',
          lang,
          ogLocale,
          siteName,
          alternateUrls
        };
      }
    }
    return {
      title: 'Acil Psikiyatri Protokolleri & Kriz Müdahale Rehberi | PSİKİYATRİ',
      description: 'Akut ajitasyon, malign katatoni, deliryum, intihar riski, alkol/BZD yoksunluğu ve NMS/Serotonin sendromu acil protokolleri.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (sec === 'special_areas') {
    if (route.targetId) {
      const special = SPECIAL_AREAS_DATA.find(s => s.id === route.targetId);
      if (special) {
        return {
          title: `${special.title} Rehberi | PSİKİYATRİ`,
          description: `${special.summary.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article',
          lang,
          ogLocale,
          siteName,
          alternateUrls
        };
      }
    }
    return {
      title: 'Özel Alanlar & Konsültasyon-Liyezon Psikiyatrisi (CLP) | PSİKİYATRİ',
      description: 'CLP, gebelik ve emzirme (perinatal), geriatri, bağımlılık, çocuk-ergen, uyku bozuklukları ve adli psikiyatri kılavuzları.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  if (sec === 'references') {
    return {
      title: 'Uluslararası Psikiyatri Kılavuzları & Literatür Matrisi | PSİKİYATRİ',
      description: 'Hangi hastalıkta hangi kılavuz? CANMAT, APA, NICE, RANZCP, BAP ve Maudsley kılavuzlarının tam haritası.',
      canonicalUrl,
      ogType: 'website',
      lang,
      ogLocale,
      siteName,
      alternateUrls
    };
  }

  return {
    title: baseTitle,
    description: baseDescription,
    canonicalUrl,
    ogType: 'website',
    lang,
    ogLocale,
    siteName,
    alternateUrls
  };
}

function getEnglishSeoMetadata(
  route: RouteState,
  canonicalUrl: string,
  alternateUrls: { tr: string; en: string; xDefault: string }
): SeoMetadata {
  const base = {
    canonicalUrl,
    ogType: 'website',
    lang: 'en' as AppLanguage,
    ogLocale: 'en_US' as const,
    siteName: 'PSYCHIATRY' as const,
    alternateUrls
  };

  if (route.portal === 'home') {
    return {
      ...base,
      title: 'PSYCHIATRY | Evidence-Based Psychiatry & Clinical Support Platform',
      description:
        'Scientific, impartial, and accessible mental health guides, psychotherapy overviews, psychotropic references, and clinical decision-support tools curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs).'
    };
  }

  if (route.portal === 'resources') {
    return {
      ...base,
      title: 'Clinical Resources Center | Scales, Medications & Guidelines | PSYCHIATRY',
      description: 'Validated diagnostic scales, psychotropic medication monographs, international clinical guidelines, and therapy modalities.'
    };
  }

  if (route.portal === 'about') {
    return {
      ...base,
      title: 'About · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | PSYCHIATRY',
      description:
        'About TRPsych Labs (psikiyatri.io, trpsikiyatri.com, trpsikiyatri.org, trpsikiyatri.online) and Psychiatrist & Psychotherapist Dr. Mehmet Doğuş Sönmez.'
    };
  }

  if (route.portal === 'contact') {
    return {
      ...base,
      title: 'Contact & Editorial Feedback · TRPsych Labs | PSYCHIATRY',
      description:
        'Editorial feedback, scientific citation inquiries, technical contact for TRPsych Labs, and international crisis helplines (988, 112, 999).'
    };
  }

  if (route.portal === 'experimental') {
    const enSlug = getExperimentalSlug(route.targetId, 'en');
    const exp = enSlug ? EN_EXP_BY_EN_SLUG[enSlug] : undefined;
    return {
      ...base,
      title: exp?.seoTitle || 'Experimental — 10 Interactive 3D Psychiatry Laboratories | PSYCHIATRY',
      description:
        exp?.seoDesc ||
        'Interactive 3D simulations covering drug-drug interactions, synaptic pharmacology, pharmacokinetics, brain circuits, sleep architecture, and HPA stress regulation.'
    };
  }

  if (route.portal === 'patient') {
    if (!route.targetId) {
      return {
        ...base,
        title: 'Psychiatry for Everyone — Mental Health & Family Guide | PSYCHIATRY',
        description:
          'Accessible, compassionate, medically verified guides on depression, anxiety, panic attacks, therapy options, medication FAQs, and 24/7 crisis helplines.'
      };
    }

    if (route.targetId === 'hastaliklar' || route.targetId === 'disorders' || route.targetId === 'conditions') {
      return {
        ...base,
        ogType: 'article',
        title: 'Common Mental Health Conditions & Symptoms | Patient Guide | PSYCHIATRY',
        description: 'Plain-language evidence-based guides on depression, anxiety, panic disorder, bipolar disorder, OCD, adult ADHD, and PTSD.'
      };
    }

    if (route.targetId === 'yaklasimlar-ve-bilgiler' || route.targetId === 'yaklasimlar_bilgiler' || route.targetId === 'facts-myths') {
      return {
        ...base,
        ogType: 'article',
        title: '50 Key Mental Health Facts & Common Myths | PSYCHIATRY',
        description: 'Clear evidence-based answers addressing psychiatric myths using WHO, APA, NICE, and Maudsley clinical consensus.'
      };
    }

    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return {
        ...base,
        ogType: 'article',
        title: 'Psychotherapy Guide: CBT, EMDR, Schema, DBT & Choosing a Therapist | PSYCHIATRY',
        description: 'Explore 19 evidence-based psychotherapy modalities, clinical indications, session formats, and ethical standards.'
      };
    }

    if (route.targetId === 'ilaclar-sss' || route.targetId === 'ilaclar_sss' || route.targetId === 'medications-faq') {
      return {
        ...base,
        ogType: 'article',
        title: 'Psychiatric Medications: Frequently Asked Questions | PSYCHIATRY',
        description: 'Clear clinical answers on antidepressant onset, non-addiction vs. tapering, side-effect management, and treatment duration.'
      };
    }

    if (route.targetId === 'acil-durumlar' || route.targetId === 'acil_durumlar' || route.targetId === 'emergency') {
      return {
        ...base,
        ogType: 'article',
        title: 'Crisis Support & 24/7 Mental Health Emergency Helplines (988 / 112 / 999) | PSYCHIATRY',
        description: 'Immediate steps during a psychiatric emergency plus international and Turkish crisis numbers (988, 112, 999, 115 YEDAM).'
      };
    }

    if (route.targetId === 'belirtiler' || route.targetId === 'yaygin-sikayetler' || route.targetId === 'symptoms') {
      return {
        ...base,
        ogType: 'article',
        title: `Symptoms & Psychiatry A–Z (${COMMON_SYMPTOMS_DATA.length} Clinical Concepts) | PSYCHIATRY`,
        description:
          'A–Z psychiatric symptom and terminology encyclopedia covering mania, psychosis, dissociation, hallucinations, delusions, catatonia, and defenses.'
      };
    }

    if (route.targetId.startsWith('belirtiler/') || route.targetId.startsWith('symptoms/')) {
      const symptomSlug = (
        route.targetId.startsWith('belirtiler/')
          ? route.targetId.slice('belirtiler/'.length)
          : route.targetId.slice('symptoms/'.length)
      ).toLowerCase();
      const sym = COMMON_SYMPTOMS_DATA.find(item => item.slug === symptomSlug);
      if (sym) {
        const symSeo = getEnglishSymptomSeo(sym);
        return {
          ...base,
          ogType: 'article',
          title: symSeo.title,
          description: symSeo.description
        };
      }
    }

    const cleanKey = route.targetId.toLowerCase();
    const aliasToPatientKey: Record<string, keyof typeof ENGLISH_DISORDER_GUIDES> = {
      depression: 'depression',
      depresyon: 'depression',
      anxiety: 'anxiety',
      anksiyete: 'anxiety',
      yab: 'anxiety',
      panic: 'panic',
      panik: 'panic',
      'panik-atak': 'panic',
      bipolar: 'bipolar',
      ocd: 'ocd',
      okb: 'ocd',
      adhd: 'adhd',
      dehb: 'adhd',
      ptsd: 'ptsd',
      travma: 'ptsd',
      tssb: 'ptsd',
      social_anxiety: 'social_anxiety',
      sosyal_fobi: 'social_anxiety',
      'sosyal-kaygi': 'social_anxiety',
      insomnia: 'insomnia',
      uykusuzluk: 'insomnia',
      somatization: 'somatization',
      bedensellestirme: 'somatization',
      schizophrenia: 'schizophrenia',
      sizofreni: 'schizophrenia',
      eating_disorders: 'eating_disorders',
      'yeme-bozuklugu': 'eating_disorders',
      burnout: 'burnout',
      tukenmislik: 'burnout',
      addiction: 'addiction',
      bagimlilik: 'addiction',
      grief: 'grief',
      yas: 'grief',
      borderline: 'borderline',
      'sinir-kisilik': 'borderline',
      specific_phobia: 'specific_phobia',
      'ozgul-fobi': 'specific_phobia',
      agoraphobia: 'agoraphobia',
      agorafobi: 'agoraphobia',
      postpartum: 'postpartum',
      'dogum-sonrasi': 'postpartum',
      pmdd: 'pmdd',
      pmdb: 'pmdd',
      dissociative: 'dissociative',
      dissosiyatif: 'dissociative',
      bdd: 'bdd',
      'beden-dismorfik': 'bdd',
      trichotillomania: 'trichotillomania',
      trikotillomani: 'trichotillomania',
      dementia: 'dementia',
      demans: 'dementia',
      autism: 'autism',
      otizm: 'autism'
    };

    const patientKey = aliasToPatientKey[cleanKey];
    if (patientKey && ENGLISH_DISORDER_GUIDES[patientKey]) {
      const g = ENGLISH_DISORDER_GUIDES[patientKey];
      return {
        ...base,
        ogType: 'article',
        title: `${g.seoHeading} | PSYCHIATRY`,
        description: g.warmIntro ? g.warmIntro.slice(0, 158) : `${g.name}: accessible patient and family mental health guide.`
      };
    }

    const clinicalMatch = DISORDERS_DATA.find(d => d.id.toLowerCase() === cleanKey);
    if (clinicalMatch) {
      const enDisorder = getEnglishDisorderSeo(clinicalMatch.id, clinicalMatch.name);
      return {
        ...base,
        ogType: 'article',
        title: enDisorder.patientTitle,
        description: enDisorder.desc
      };
    }

    return {
      ...base,
      ogType: 'article',
      title: `${route.targetId.toUpperCase()} — Symptoms & Care Guide | PSYCHIATRY`,
      description: `Accessible patient and family overview for ${route.targetId}.`
    };
  }

  if (route.portal === 'psychodynamic') {
    const numId = route.targetId ? parseInt(route.targetId, 10) : null;
    if (numId && ENGLISH_PSYCHODYNAMIC_ARTICLES[numId]) {
      const article = ENGLISH_PSYCHODYNAMIC_ARTICLES[numId];
      return {
        ...base,
        ogType: 'article',
        title: `#${numId} ${article.title} (${article.concept}) | PSYCHIATRY`,
        description: `${article.summary.slice(0, 155)}...`
      };
    }
    return {
      ...base,
      ogType: 'article',
      title: 'Psychodynamic Insights & Ego Defenses (20 Readings) | PSYCHIATRY',
      description: 'Accessible clinical readings exploring unconscious patterns, ego defenses, attachment, and everyday transference.'
    };
  }

  // Professional / Clinical Portal (EN)
  if (!route.section) {
    return {
      ...base,
      title: 'Clinical Decision Support Portal for Clinicians | PSYCHIATRY',
      description: 'Evidence-based clinical calculators, DSM-5-TR/ICD-11 criteria, 99 psychotropic monographs, and 41 validated psychiatric scales.'
    };
  }

  const sec = route.section;
  if (sec === 'tables') {
    return {
      ...base,
      title: 'Clinical Calculators & Matrices (QTc, CYP450, CrCl) | PSYCHIATRY',
      description: 'Automated QTc calculator, Cockcroft-Gault CrCl, CYP450 interaction matrix, and antipsychotic/benzodiazepine equivalence tables.'
    };
  }

  if (sec === 'assessment') {
    return {
      ...base,
      title: 'Psychiatric Assessment & Mental Status Exam (MSE) Atlas | PSYCHIATRY',
      description: 'Structured clinical interview framework, SAFE-T suicide risk protocol, organic rule-out workup, and MSE builder.'
    };
  }

  if (sec === 'scales') {
    if (route.targetId) {
      const scale = SCALES_DATA.find(s => s.id === route.targetId);
      if (scale) {
        const enName = ENGLISH_SCALE_TITLES[scale.id] || scale.officialName || scale.name;
        return {
          ...base,
          ogType: 'article',
          title: `${scale.code} — ${enName} Scoring & Interpretation | PSYCHIATRY`,
          description: `${enName}: clinical target, cutoff thresholds, scoring rules, and structured psychiatric interpretation.`
        };
      }
    }
    return {
      ...base,
      title: '41 Validated Clinical Psychiatry Scales & Cutoffs | PSYCHIATRY',
      description: 'PHQ-9, GAD-7, YMRS, HAM-D, PANSS, Y-BOCS, ASRS, and MMSE with validated scoring and safety alert cutoffs.'
    };
  }

  if (sec === 'disorders') {
    if (route.targetId) {
      const disorder = DISORDERS_DATA.find(d => d.id === route.targetId);
      if (disorder) {
        const enDisorder = getEnglishDisorderSeo(disorder.id, disorder.name);
        return {
          ...base,
          ogType: 'article',
          title: enDisorder.title,
          description: enDisorder.desc
        };
      }
    }
    return {
      ...base,
      title: `Psychiatric Disorders & DSM-5-TR / ICD-11 Reference (${DISORDERS_DATA.length} Conditions) | PSYCHIATRY`,
      description: `Criteria, differential diagnosis tables, and first-line treatments across ${DISORDERS_DATA.length} psychiatric disorders.`
    };
  }

  if (sec === 'treatments') {
    if (route.targetId) {
      const med = MEDICATIONS_DATA.find(m => m.id === route.targetId);
      if (med) {
        const enMed = getEnglishMedicationSeo(med.id, med.drugClass, med.brandNamesTR, med.halfLife);
        return {
          ...base,
          ogType: 'article',
          title: enMed.title,
          description: enMed.desc
        };
      }
    }
    return {
      ...base,
      title: `Psychotropic Drug Monographs & Treatment Algorithms (${MEDICATIONS_DATA.length} Medications) | PSYCHIATRY`,
      description: `Detailed dosing, receptor profiles, CYP450 interactions, pregnancy safety, and ECT/rTMS protocols across ${MEDICATIONS_DATA.length} agents.`
    };
  }

  if (sec === 'emergency') {
    if (route.targetId) {
      const em = ENGLISH_EMERGENCY_META[route.targetId];
      if (em) {
        return {
          ...base,
          ogType: 'article',
          title: `${em.title} | Emergency Psychiatry | PSYCHIATRY`,
          description: em.desc
        };
      }
    }
    return {
      ...base,
      title: 'Emergency Psychiatry Protocols & Crisis Algorithms | PSYCHIATRY',
      description: 'Clinical protocols for acute agitation, catatonia, delirium, suicide crisis, withdrawal, NMS, and serotonin syndrome.'
    };
  }

  if (sec === 'special_areas') {
    if (route.targetId) {
      const sp = ENGLISH_SPECIAL_AREA_META[route.targetId];
      if (sp) {
        return {
          ...base,
          ogType: 'article',
          title: `${sp.title} | Special Areas | PSYCHIATRY`,
          description: sp.desc
        };
      }
    }
    return {
      ...base,
      title: 'Special Populations & Consultation-Liaison Psychiatry (CLP) | PSYCHIATRY',
      description: 'Clinical guidelines for perinatal, geriatric, child-adolescent, addiction, sleep, neuropsychiatry, and forensic care.'
    };
  }

  if (sec === 'references') {
    return {
      ...base,
      title: 'International Psychiatry Guidelines & Evidence Matrix | PSYCHIATRY',
      description: 'Consensus comparison matrix of CANMAT, APA, NICE, RANZCP, BAP, WHO, and Maudsley guidelines.'
    };
  }

  return {
    ...base,
    title: 'PSYCHIATRY | Evidence-Based Clinical Psychiatry Reference',
    description: 'Academic and accessible clinical psychiatry reference curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs).'
  };
}

export function getEnglishDisorderDisplayName(id: string, fallback: string): string {
  return ENGLISH_DISORDER_NAMES[id]?.name || fallback;
}
