// src/utils/seoConfig.ts
import { NavSection, UserPortalMode } from '../types';
import { DISORDERS_DATA } from '../data/disordersData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { SCALES_DATA } from '../data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../data/specialAreasData';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';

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
  isNotFound?: boolean;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: string;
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

// Map URL slugs back to internal NavSection
export const SLUG_TO_SECTION: Record<string, NavSection> = {
  tablolar: 'tables',
  tables: 'tables',
  degerlendirme: 'assessment',
  assessment: 'assessment',
  olcekler: 'scales',
  scales: 'scales',
  tanilar: 'disorders',
  disorders: 'disorders',
  tedaviler: 'treatments',
  treatments: 'treatments',
  acil: 'emergency',
  emergency: 'emergency',
  'ozel-alanlar': 'special_areas',
  special_areas: 'special_areas',
  'special-areas': 'special_areas',
  kilavuzlar: 'references',
  references: 'references',
  rehberler: 'references'
};

// Turkish 20 Psychodynamic Insight titles for clean meta & breadcrumbs
export const PSYCHODYNAMIC_TITLES: Record<number, { title: string; concept: string; summary: string }> = {
  1: {
    title: 'Neden Sürekli Aynı Hatalı İnsanları Çekiyorum?',
    concept: 'Tekrarlama Zorlantısı & Bilinçdışı Çekim',
    summary: 'Freud\'un Wiederholungszwang kavramı: Bilinçdışı, çocuklukta çözülmemiş duygusal travmaları tanıdık gelen yeni ilişkilerde tekrar sahneye koyarak iyileştirmeye çalışır.'
  },
  2: {
    title: 'Kendini Sabote Etme: Başarıdan Neden Korkarız?',
    concept: 'Bilinçdışı Suçluluk & Kendi Kendini Cezalandırma',
    summary: 'Kişi ebeveyninden daha başarılı olmaktan veya sevgiyi kaybetmekten korktuğunda görünmez bir içsel fren mekanizması devreye girer.'
  },
  3: {
    title: 'Aşırı Uyumlu İnsanların Gizli Öfkesi',
    concept: 'Sahte Benlik (Winnicott) & Pasif Agresyon',
    summary: 'Çocuklukta sevilmek için kendi özgün duygularını bastıran bireyler, yetişkinlikte aşırı uyumlu bir maske geliştirir; ancak bastırılan öfke tükenmişlik ve bedensel belirtilerle patlar.'
  },
  4: {
    title: 'Başkalarında En Çok Rahatsız Olduğumuz Şey',
    concept: 'Gölge Arketipleri & Projeksiyon (Yansıtma)',
    summary: 'Jung\'un gölge teorisi: Kendi içimizde kabul edemediğimiz hırs, kıskançlık veya öfkeyi başkalarına yansıtarak onları yargılarız.'
  },
  5: {
    title: 'Mükemmeliyetçilik Bir Başarı Tutkusu Değildir',
    concept: 'İlkel Utanç Kalkanı & Kırılgan Narsisizm',
    summary: 'Mükemmeliyetçilik yetenek göstergesi değil; kusurlu olma korkusuna karşı inşa edilmiş katı bir ego savunma zırhıdır.'
  },
  6: {
    title: 'İnsanları Ya Göklere Çıkarıp Ya Yerin Dibine Batırmak',
    concept: 'Bölme (Splitting) & Nesne İlişkileri',
    summary: 'Borderline dinamiklerde sık görülen nesneleri ya tamamen iyi ya tamamen kötü olarak algılama savunması.'
  },
  7: {
    title: 'Öfkeyi Kendine Yöneltmek: Depresyonun Psikanalizi',
    concept: 'İçe Yansıtılmış Öfke (Freud)',
    summary: 'Sevilen nesneye duyulan ancak ifade edilemeyen öfke, egonun kendisine yöneldiğinde derin suçluluk ve depresif çökkünlük yaratır.'
  },
  8: {
    title: 'Sürekli Verici Olmak: Kurtarıcı Fantezisi',
    concept: 'Karşı-Bağımlılık & Reaksiyon Formasyon',
    summary: 'Kendi muhtaçlığını ve kırılganlığını inkar etmek için başkalarını sürekli kurtarma rolüne bürünme.'
  },
  9: {
    title: 'Duyguları Mantığa Boğmak: Zihinselleştirme',
    concept: 'İzolasyon & Entelektüalizasyon',
    summary: 'Ağır duygusal acıdan kaçınmak için olayları aşırı teorik ve rasyonel analizlerle hissizleştirme.'
  },
  10: {
    title: 'Aşkta Yakınlaşınca Kaçma Arzusu',
    concept: 'Yutulma & Terk Edilme İkilemi',
    summary: 'Bağlanma travması yaşayanlarda yakınlaşmanın bağımsızlığı yok edeceği fantezisi.'
  },
  11: {
    title: 'Kötü Muameleye Rağmen İlişkiden Kopamamak',
    concept: 'Travmatik Bağlanma & Tanıdık Cehennem',
    summary: 'Çocuklukta sevgi ile acının eşleştiği ortamlarda büyüyenlerin sakin ilişkileri sıkıcı, kaotik ilişkileri ise çekici bulması.'
  },
  12: {
    title: 'Gereksiz Eşya İstifleme ve Kontrol Tutkusu',
    concept: 'Anatomi & Düzen Savunmaları',
    summary: 'İç dünyadaki kontrol kaybı kaygısını dış dünyadaki nesneleri biriktirerek yatıştırma girişimi.'
  },
  13: {
    title: 'Hastalık Hastalığı (Hipokondriazis) ve Beden Dili',
    concept: 'Somatizasyon & Ruhsal Acının Bedenlenmesi',
    summary: 'Söze dökülemeyen duyguların bedensel belirtiler, ağrılar ve çarpıntılar üzerinden yardım çağrısına dönüşmesi.'
  },
  14: {
    title: 'Sürekli Şakaya Vurmak: Mizahın Savunma Rolü',
    concept: 'Manik Savunma & İnkar',
    summary: 'Hüzün ve kayıp duygularını aşırı neşe ve alaycılıkla örtme çabası.'
  },
  15: {
    title: 'İlişkilerde Partnerinize Hissettirdikleriniz',
    concept: 'Yansıtmalı Özdeşim (Projective Identification)',
    summary: 'Melanie Klein kavramı: Kendi dayanılmaz kaygısını bilinçdışı sinyallerle partnerine aktarıp ona o duyguyu yaşatma mekanizması.'
  },
  16: {
    title: 'Sınır Koyamamaktan Doğan Tükenmişlik',
    concept: 'Ayrışma-Bireyleşme Güçlüğü (Mahler)',
    summary: '"Hayır" demenin terk edilmeyle eşdeğer hissedildiği erken dönem bağımlı ilişki modelleri.'
  },
  17: {
    title: 'Geçmişi İdealize Etme: Nostalji Tuzağı',
    concept: 'Gerileme (Regresyon) & Güvenli Anne Kucağı',
    summary: 'Bugünün zorluklarıyla yüzleşmek yerine geçmişi kusursuzlaştırarak ruhsal sığınak arama.'
  },
  18: {
    title: 'Sorumlulukları Erteleme (Procrastination)',
    concept: 'Oidipal Çatışma & Yargılayıcı Üstbenlik',
    summary: 'Başarısızlık korkusu veya otoriteye karşı pasif direncin erteleme davranışı olarak ortaya çıkışı.'
  },
  19: {
    title: 'Sürekli Yargılayan İç Ses: Yıkıcı Üstbenlik',
    concept: 'Sert Superego & İçselleştirilmiş Ebeveyn',
    summary: 'Kişinin kendine karşı acımasız ve suçlayıcı bir hakim gibi davranmasının psikanalitik kökenleri.'
  },
  20: {
    title: 'Ruhsal İyileşme Nedir: Sağlıklı Bir Benlik',
    concept: 'Bütünleşme, Yas ve Gerçeklikle Barışma',
    summary: 'Freud\'un "Sevmek ve çalışmak" tanımı: Ruhsal sağlık kusursuzluk değil; çelişkileri, kayıpları ve insan olmanın sınırlarını kabullenebilmektir.'
  }
};

/**
 * Generate human-readable Turkish clean URL path from route state
 */
export function getRoutePath(portal: UserPortalMode, section?: NavSection, targetId?: string): string {
  if (portal === 'home') {
    return '/';
  }

  if (portal === 'resources') {
    return '/kaynaklar';
  }

  if (portal === 'experimental') {
    return targetId ? `/deneysel/${encodeURIComponent(targetId)}` : '/deneysel';
  }

  if (portal === 'about') {
    return '/hakkinda';
  }

  if (portal === 'contact') {
    return '/iletisim';
  }

  if (portal === 'patient') {
    if (!targetId || targetId === 'hastaliklar' || targetId === 'disorders') {
      return targetId ? `/bireysel/hastaliklar` : `/bireysel`;
    }
    if (targetId === 'yaklasimlar_bilgiler' || targetId === 'yaklasimlar-ve-bilgiler') {
      return `/bireysel/yaklasimlar-ve-bilgiler`;
    }
    if (targetId === 'terapiler' || targetId === 'therapies') {
      return `/bireysel/terapiler`;
    }
    if (targetId === 'ilaclar_sss' || targetId === 'ilaclar-sss') {
      return `/bireysel/ilaclar-sss`;
    }
    if (targetId === 'acil_durumlar' || targetId === 'acil-durumlar') {
      return `/bireysel/acil-durumlar`;
    }
    if (targetId === 'belirtiler' || targetId === 'yaygin-sikayetler') {
      return `/bireysel/belirtiler`;
    }
    if (targetId.startsWith('belirtiler/')) {
      const slug = targetId.slice('belirtiler/'.length);
      return slug ? `/bireysel/belirtiler/${encodeURIComponent(slug)}` : `/bireysel/belirtiler`;
    }
    // Specific disorder under patient portal
    return `/bireysel/hastalik/${encodeURIComponent(targetId)}`;
  }

  if (portal === 'psychodynamic') {
    if (targetId) {
      return `/psikodinamik/makale/${encodeURIComponent(targetId)}`;
    }
    return `/psikodinamik`;
  }

  // Professional / Clinical portal
  if (!section) {
    return '/klinik';
  }
  const slug = SECTION_TO_SLUG[section] || 'tablolar';
  if (targetId) {
    return `/klinik/${slug}/${encodeURIComponent(targetId)}`;
  }
  return `/klinik/${slug}`;
}

/**
 * Parse an incoming path string (e.g. /klinik/tanilar/mdd) or hash (e.g. #/bireysel) into RouteState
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
    return { portal: 'home' };
  }

  const segments = cleaned.split('/').filter(Boolean).map(decodeURIComponent);
  const first = segments[0]?.toLowerCase();

  if (first === 'kaynaklar' || first === 'resources') {
    return { portal: 'resources' };
  }

  if (first === 'deneysel' || first === 'experimental') {
    return { portal: 'experimental', targetId: segments[1] };
  }

  if (first === 'hakkinda' || first === 'hakkimizda' || first === 'about') {
    return { portal: 'about' };
  }

  if (first === 'iletisim' || first === 'contact') {
    return { portal: 'contact' };
  }

  // 1. Bireysel / Patient Portal
  if (first === 'bireysel' || first === 'patient') {
    const second = segments[1]?.toLowerCase();
    if (!second) {
      return { portal: 'patient' };
    }
    if (second === 'hastalik' && segments[2]) {
      return { portal: 'patient', targetId: segments[2] };
    }
    if (second === 'belirtiler' || second === 'yaygin-sikayetler') {
      return {
        portal: 'patient',
        targetId: segments[2] ? `belirtiler/${segments[2]}` : 'belirtiler'
      };
    }
    if (second === 'terapiler' || second === 'therapies') {
      return { portal: 'patient', targetId: 'terapiler' };
    }
    return { portal: 'patient', targetId: second };
  }

  // 2. Psikodinamik / Psychodynamic Portal
  if (first === 'psikodinamik' || first === 'psychodynamic') {
    const second = segments[1]?.toLowerCase();
    if (second === 'makale' && segments[2]) {
      return { portal: 'psychodynamic', targetId: segments[2] };
    }
    if (second) {
      return { portal: 'psychodynamic', targetId: second };
    }
    return { portal: 'psychodynamic' };
  }

  // 3. Klinik / Professional Portal
  if (first === 'klinik' || first === 'professional' || first === 'clinical') {
    const second = segments[1]?.toLowerCase();
    if (!second) {
      return { portal: 'professional' };
    }
    const section = SLUG_TO_SECTION[second];
    if (section) {
      return {
        portal: 'professional',
        section,
        targetId: segments[2]
      };
    }
    return { portal: 'professional', section: 'tables', isNotFound: true };
  }

  // 4. Direct top-level shortcuts (e.g. /tanilar/mdd -> /klinik/tanilar/mdd)
  if (SLUG_TO_SECTION[first]) {
    return {
      portal: 'professional',
      section: SLUG_TO_SECTION[first],
      targetId: segments[1]
    };
  }

  return { portal: 'home', isNotFound: true };
}

/**
 * Get comprehensive, accurate SEO metadata for any route
 */
export function getSeoMetadataForRoute(route: RouteState): SeoMetadata {
  const path = getRoutePath(route.portal, route.section, route.targetId);
  const canonicalUrl = `${PRODUCTION_DOMAIN}${path === '/' ? '' : path}`;

  // Default fallback
  const baseTitle = 'PSİKİYATRİ | Kanıta Dayalı Klinik Psikiyatri Rehberi & Karar Destek';
  const baseDescription = 'Dr. Doğuş Sönmez koordinatörlüğünde hazırlanan, DSM-5-TR, Maudsley, Stahl, Oxford, APA ve TPD kılavuzlarıyla yapılandırılmış akademik psikiyatri portalı.';

  if (route.isNotFound) {
    return {
      title: 'Sayfa Bulunamadı (404) | PSİKİYATRİ',
      description: 'Aradığınız psikiyatri rehberi veya klinik içerik sayfası bulunamadı.',
      canonicalUrl,
      ogType: 'website',
      is404: true
    };
  }

  if (route.portal === 'home') {
    return {
      title: 'PSİKİYATRİ | Psikiyatri Bilgi ve Klinik Destek Platformu',
      description: 'Ruh sağlığı, psikoterapi yaklaşımları, psikiyatri ilaçları ve hekimler için kanıta dayalı klinik araçlara ilişkin bilimsel, tarafsız ve anlaşılır başvuru kaynağı.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  if (route.portal === 'resources') {
    return {
      title: 'Klinik Kaynaklar Merkezi | Ölçekler, İlaç Bilgileri & Kılavuzlar | PSİKİYATRİ',
      description: 'Tanı ölçekleri, psikotrop ilaç rehberleri, uluslararası klinik kılavuzlar ve terapötik yaklaşımlar tek merkezde.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  if (route.portal === 'about') {
    return {
      title: 'Hakkında · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | PSİKİYATRİ',
      description: 'TRPsych Labs çatısı altındaki psikiyatri.io, trpsikiyatri.com, trpsikiyatri.org ve trpsikiyatri.online yayın ekosistemi ile Psikiyatrist & Psikoterapist Dr. Mehmet Doğuş Sönmez hakkında.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  if (route.portal === 'contact') {
    return {
      title: 'İletişim & Editöryal Geri Bildirim · TRPsych Labs | PSİKİYATRİ',
      description: 'TRPsych Labs projeleri için editöryal geri bildirim, bilimsel kaynak önerileri ve Türkiye resmi acil ruh sağlığı destek hatları (112, 182 MHRS, 115 YEDAM).',
      canonicalUrl,
      ogType: 'website'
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
    const match = route.targetId ? expTitles[route.targetId] : undefined;
    return {
      title: match?.title || 'Deneysel (Experimental) — 10 İnteraktif 3D Psikiyatri Laboratuvarı | PSİKİYATRİ',
      description: match?.desc || '3D ilaç etkileşim ağı, beyin devreleri, farmakokinetik, uyku mimarisi, HPA ekseni, vagal regülasyon ve psikodinamik savunma simülasyonları.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  // 1. Bireysel Portal
  if (route.portal === 'patient') {
    if (!route.targetId) {
      return {
        title: 'Herkes İçin Psikiyatri — Ruh Sağlığı & Aile Rehberi | PSİKİYATRİ',
        description: 'Herkes için anlaşılır, sıcak ve tıbbi olarak doğrulanmış psikiyatri rehberi. Depresyon, anksiyete, panik atak ve kriz destek hatları.',
        canonicalUrl,
        ogType: 'website'
      };
    }

    if (route.targetId === 'hastaliklar' || route.targetId === 'disorders') {
      return {
        title: 'Sık Görülen Ruh Sağlığı Sorunları ve Belirtileri | Hasta & Aile | PSİKİYATRİ',
        description: 'Depresyon, anksiyete, panik atak, bipolar, OKB, DEHB ve travma hakkında en çok merak edilen sorular ve anlaşılır yanıtlar.',
        canonicalUrl,
        ogType: 'article'
      };
    }

    if (route.targetId === 'yaklasimlar-ve-bilgiler' || route.targetId === 'yaklasimlar_bilgiler') {
      return {
        title: '50 Önemli Ruh Sağlığı Gerçeği & Doğru Bilinen Yanlışlar (Mitler) | PSİKİYATRİ',
        description: 'Psikiyatri ilaçları bağımlılık yapar mı? İradeyle geçer mi? Toplumda sık rastlanan yanılgıların bilimsel ve net açıklamaları.',
        canonicalUrl,
        ogType: 'article'
      };
    }

    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return {
        title: 'Psikoterapi Rehberi: Hangi Terapi Ne İşe Yarar? Ekoller & Uzman Seçimi | PSİKİYATRİ',
        description: 'Bilişsel Davranışçı Terapi (BDT), EMDR, Şema, Dinamik Terapi ve ACT. İlaç mı terapi mi? Doğru psikoterapist seçimi ve seans süreçleri.',
        canonicalUrl,
        ogType: 'article'
      };
    }

    if (route.targetId === 'ilaclar-sss' || route.targetId === 'ilaclar_sss') {
      return {
        title: 'Psikiyatri İlaçları Hakkında Merak Edilenler (Sıkça Sorulan Sorular) | PSİKİYATRİ',
        description: 'Antidepresanlar ne zaman etki eder? Kilo aldırır mı? İlaç nasıl bırakılır? Hekim onaylı açık ve net cevaplar.',
        canonicalUrl,
        ogType: 'article'
      };
    }

    if (route.targetId === 'acil-durumlar' || route.targetId === 'acil_durumlar') {
      return {
        title: 'Acil Durumlar & 7/24 Kriz Destek Hatları (112, 182, 115 YEDAM) | PSİKİYATRİ',
        description: 'Psikiyatrik kriz anında ve acil durumlarda nereye başvurulmalı? 112 Acil Çağrı, 182 MHRS ve YEDAM ücretsiz destek hatları.',
        canonicalUrl,
        ogType: 'article'
      };
    }

    if (route.targetId === 'belirtiler' || route.targetId === 'yaygin-sikayetler') {
      return {
        title: `Belirtiler & Psikiyatri A–Z (${COMMON_SYMPTOMS_DATA.length} Kavram) | PSİKİYATRİ`,
        description: 'Mani nedir, psikoz nedir, halüsinasyon, hezeyan, katatoni, dissosiyasyon ve sık aranan tüm psikiyatri kavramları için kanıta dayalı Türkçe ansiklopedi.',
        canonicalUrl,
        ogType: 'article'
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
          ogType: 'article'
        };
      }
    }

    // Specific disorders with real search query optimization (e.g. "depresyon nedir")
    const key = route.targetId.toLowerCase();
    if (key === 'depression' || key === 'depresyon') {
      return {
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Geçer? | PSİKİYATRİ',
        description: 'Depresyon nedir, neden olur? En yaygın 8 belirtisi, tatile gidince neden geçmediği, bilimsel tedavi seçenekleri ve ailelerin yaklaşım rehberi.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'anxiety' || key === 'anksiyete' || key === 'yab') {
      return {
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir ve Nasıl Geçer? | PSİKİYATRİ',
        description: 'Sürekli kötü bir şey olacak hissi ve nefes darlığı. Anksiyete belirtileri, bedensel yansımaları ve kanıtlanmış tedavi yolları.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'panic' || key === 'panik' || key === 'panik-atak') {
      return {
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | PSİKİYATRİ',
        description: 'Panik atak anında bedende neler olur? Ölüm korkusu, nefes açlığı, çarpıntı ve atak anında yapılması gerekenler.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'bipolar') {
      return {
        title: 'Bipolar Bozukluk Nedir, Evreleri ve Belirtileri Nelerdir? | PSİKİYATRİ',
        description: 'Mani, hipomani ve ağır depresyon döngüleri. İki uçlu duygudurum bozukluğu nedir, nasıl tedavi edilir ve aileler nasıl destek olur?',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'ocd' || key === 'okb') {
      return {
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir, Takıntılar Nasıl Geçer? | PSİKİYATRİ',
        description: 'Zihne gelen takıntılı düşünceler ve tekrarlayıcı davranışlar. OKB neden olur, iradeyle düzelir mi ve etkili tedavisi nasıldır?',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'adhd' || key === 'dehb') {
      return {
        title: 'Yetişkin DEHB Nedir, Belirtileri Nelerdir? | PSİKİYATRİ',
        description: 'Sürekli erteleme, dikkat dağınıklığı ve içsel huzursuzluk. Yetişkinlerde dikkat eksikliği ve hiperaktivite tanı ve tedavisi.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'ptsd' || key === 'travma' || key === 'tssb') {
      return {
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Nasıl Tedavi Edilir? | PSİKİYATRİ',
        description: 'Travmatik anıların zihinden silinmemesi, flashback ve kabuslar. Travma neden kronikleşir ve EMDR/terapi ile nasıl iyileşir?',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'social_anxiety' || key === 'sosyal_fobi' || key === 'sosyal-kaygi' || key === 'sosyalfobi') {
      return {
        title: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | PSİKİYATRİ',
        description: 'Toplulukta konuşma korkusu, rezil olma endişesi ve kızarma. Sosyal anksiyete nedenleri ve kanıtlanmış BDT tedavi yöntemleri.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'insomnia' || key === 'uyku' || key === 'uykusuzluk' || key === 'insomni') {
      return {
        title: 'Kronik Uykusuzluk (İnsomni) Nedir, Neden Olur ve Nasıl Çözülür? | PSİKİYATRİ',
        description: 'Yatakta dönüp durma, gece uyanma ve sabah yorgunluğu. İnsomni tedavisi, uyku hijyeni kuralları ve CBT-I protokolü.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'somatization' || key === 'bedensellestirme' || key === 'hipokondriazis' || key === 'hastalik-kaygisi') {
      return {
        title: 'Hastalık Kaygısı (Hipokondriazis) & Bedenselleştirme Nedir? | PSİKİYATRİ',
        description: 'Tüm tahliller temizken ağrı ve çarpıntı hissetme. Ruhsal gerginliğin bedensel yansıması ve etkili tedavi yolları.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'schizophrenia' || key === 'sizofreni' || key === 'psikoz') {
      return {
        title: 'Şizofreni Nedir, Belirtileri Nelerdir ve Nasıl Tedavi Edilir? | PSİKİYATRİ',
        description: 'Gerçeklik algısında kırılma, varsanılar ve hezeyanlar. Şizofreni nedenleri, antipsikotik tedaviler ve aile yaklaşım rehberi.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'eating_disorders' || key === 'yeme_bozukluklari' || key === 'anoreksiya' || key === 'bulimiya' || key === 'yeme-bozuklugu') {
      return {
        title: 'Yeme Bozuklukları (Anoreksiya & Bulimiya) Nedir, Nasıl Tedavi Edilir? | PSİKİYATRİ',
        description: 'Kilo takıntısı, tıkınırcasına yeme ve kendini kusturma. Yeme bozukluklarının psikiyatrik nedenleri ve multidisipliner tedavisi.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'burnout' || key === 'tukenmislik' || key === 'tukenmislik-sendromu') {
      return {
        title: 'Tükenmişlik Sendromu (Burnout) Nedir, Belirtileri ve Kurtulma Yolları | PSİKİYATRİ',
        description: 'Dinlenmeyle geçmeyen yorgunluk ve işe yabancılaşma. Tükenmişliğin evreleri, sınır koyma sanatı ve psikiyatrik çözümler.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'addiction' || key === 'bagimlilik' || key === 'alkol-bagimliligi') {
      return {
        title: 'Bağımlılık Nedir, Nasıl Tedavi Edilir ve Aile Yaklaşımı | PSİKİYATRİ',
        description: 'Alkol, madde ve davranışsal bağımlılık bir irade sorunu değil beyin hastalığıdır. Detoks, AMATEM ve YEDAM rehberi.',
        canonicalUrl,
        ogType: 'article'
      };
    }
    if (key === 'grief' || key === 'yas' || key === 'komplike-yas' || key === 'uzamis-yas') {
      return {
        title: 'Uzamış & Komplike Yas Nedir, Normal Yastan Farkı ve Tedavisi | PSİKİYATRİ',
        description: 'Kaybın üzerinden aylar geçmesine rağmen dinmeyen yangı. Tıkanmış yas süreci nasıl açılır ve ne zaman destek alınmalı?',
        canonicalUrl,
        ogType: 'article'
      };
    }

    const draftDisorderTitles: Record<string, string> = {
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
      alzheimer: 'Demans ve Bilişsel Bozukluklar',
      autism: 'Otizm Spektrum Bozukluğu',
      otizm: 'Otizm Spektrum Bozukluğu'
    };

    if (draftDisorderTitles[key]) {
      return {
        title: `${draftDisorderTitles[key]} | Herkes İçin Psikiyatri | PSİKİYATRİ`,
        description: `${draftDisorderTitles[key]} hasta ve aile bilgilendirme rehberi.`,
        canonicalUrl,
        ogType: 'article'
      };
    }

    const clinicalMatch = DISORDERS_DATA.find(d => d.id.toLowerCase() === key);
    if (clinicalMatch) {
      return {
        title: `${clinicalMatch.name} Nedir, Belirtileri ve Tedavisi | PSİKİYATRİ`,
        description: `${clinicalMatch.summary.slice(0, 155)}...`,
        canonicalUrl,
        ogType: 'article'
      };
    }

    return {
      title: `${route.targetId.toUpperCase()} Nedir, Belirtileri ve Tedavisi | PSİKİYATRİ`,
      description: `${route.targetId} hakkında anlaşılır bilgilendirme rehberi.`,
      canonicalUrl,
      ogType: 'article'
    };
  }

  // 2. Psikodinamik Portal
  if (route.portal === 'psychodynamic') {
    const numId = route.targetId ? parseInt(route.targetId, 10) : null;
    if (numId && PSYCHODYNAMIC_TITLES[numId]) {
      const insight = PSYCHODYNAMIC_TITLES[numId];
      return {
        title: `#${numId} ${insight.title} (${insight.concept}) | PSİKİYATRİ`,
        description: `${insight.summary} Dr. Doğuş Sönmez psikanalitik psikiyatri içgörüleri.`,
        canonicalUrl,
        ogType: 'article'
      };
    }

    return {
      title: 'Psikodinamik Yaklaşım & İçgörüler (20 Klinik Makale) | PSİKİYATRİ',
      description: 'Bilinçdışı süreçler, ego savunma mekanizmaları, aktarım-karşı aktarım ve günlük yaşamda psikanalitik farkındalık rehberi.',
      canonicalUrl,
      ogType: 'article'
    };
  }

  // 3. Klinik Portal (Professional)
  if (!route.section) {
    return {
      title: 'Profesyoneller İçin Klinik Destek Merkezi | PSİKİYATRİ',
      description: 'Klinik karar süreçlerinizi destekleyen hesaplayıcılar, tedavi rehberleri, ilaç güvenliği araçları ve tanı ölçütleri.',
      canonicalUrl,
      ogType: 'website'
    };
  }
  const sec = route.section;

  // Section 1: Tables
  if (sec === 'tables') {
    return {
      title: 'Hızlı Klinik Tablolar & Hesaplayıcılar (QTc, CYP, CrCl) | PSİKİYATRİ',
      description: 'QTc otomatik hesaplayıcı, Cockcroft-Gault CrCl, CYP450 etkileşim matrisi, antipsikotik ve benzodiazepin eşdeğerlik tabloları.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  // Section 2: Assessment
  if (sec === 'assessment') {
    return {
      title: 'Klinik Değerlendirme & Ruhsal Durum Muayenesi (MSE) Atlası | PSİKİYATRİ',
      description: 'Yapılandırılmış psikiyatrik görüşme adımları, SAFE-T intihar risk protokolü ve interaktif Mental Durum Muayenesi (MSE) atlası.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  // Section 3: Scales
  if (sec === 'scales') {
    if (route.targetId) {
      const scale = SCALES_DATA.find(s => s.id === route.targetId);
      if (scale) {
        return {
          title: `${scale.code} - ${scale.name} Skorlama & Yorumlama | PSİKİYATRİ`,
          description: `${scale.description.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article'
        };
      }
    }
    return {
      title: 'Valide Edilmiş 41 Klinik Psikiyatri Ölçeği & Puanlama | PSİKİYATRİ',
      description: 'PHQ-9, GAD-7, YMRS, HAM-D, PANSS, ASRS, BDI ve SMMT dahil 41 psikiyatrik ölçek ve otomatik klinik yorumlama.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  // Section 4: Disorders
  if (sec === 'disorders') {
    if (route.targetId) {
      const disorder = DISORDERS_DATA.find(d => d.id === route.targetId);
      if (disorder) {
        return {
          title: `${disorder.name} (DSM-5 / ICD-11) Tanı & Tedavi | PSİKİYATRİ`,
          description: `${disorder.summary.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article'
        };
      }
    }
    return {
      title: 'Psikiyatrik Tanılar & DSM-5-TR / ICD-11 Hastalık Rehberleri | PSİKİYATRİ',
      description: `${DISORDERS_DATA.length} psikiyatrik bozukluk ve klinik tablonun tanı kriterleri, ayırıcı tanı tabloları ve kanıta dayalı tedavi algoritmaları.`,
      canonicalUrl,
      ogType: 'website'
    };
  }

  // Section 5: Treatments
  if (sec === 'treatments') {
    if (route.targetId) {
      const med = MEDICATIONS_DATA.find(m => m.id === route.targetId);
      if (med) {
        return {
          title: `${med.genericName} (${med.drugClass}) Dozaj, CYP & Monograf | PSİKİYATRİ`,
          description: `${med.genericName} (${med.brandNamesTR.join(', ')}): Başlangıç ve hedef dozu, yarı ömrü, CYP metabolizması ve yan etki yönetimi.`,
          canonicalUrl,
          ogType: 'article'
        };
      }
    }
    return {
      title: 'Tedaviler, Psikotrop İlaç Monografları & Algoritmalar | PSİKİYATRİ',
      description: `${MEDICATIONS_DATA.length} psikotrop ilaç monografı, psikoterapiler, nöromodülasyon (EKT/rTMS) ve yan etki yönetim algoritmaları.`,
      canonicalUrl,
      ogType: 'website'
    };
  }

  // Section 6: Emergency
  if (sec === 'emergency') {
    if (route.targetId) {
      const emergency = EMERGENCY_TOPICS_DATA.find(e => e.id === route.targetId);
      if (emergency) {
        return {
          title: `${emergency.title} Acil Psikiyatri Protokolü | PSİKİYATRİ`,
          description: `${emergency.quickSummary.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article'
        };
      }
    }
    return {
      title: 'Acil Psikiyatri Protokolleri & Kriz Müdahale Rehberi | PSİKİYATRİ',
      description: 'Akut ajitasyon, malign katatoni, deliryum, intihar riski, alkol/BZD yoksunluğu ve NMS/Serotonin sendromu acil protokolleri.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  // Section 7: Special Areas
  if (sec === 'special_areas') {
    if (route.targetId) {
      const special = SPECIAL_AREAS_DATA.find(s => s.id === route.targetId);
      if (special) {
        return {
          title: `${special.title} Rehberi | PSİKİYATRİ`,
          description: `${special.summary.slice(0, 155)}...`,
          canonicalUrl,
          ogType: 'article'
        };
      }
    }
    return {
      title: 'Özel Alanlar & Konsültasyon-Liyezon Psikiyatrisi (CLP) | PSİKİYATRİ',
      description: 'CLP, gebelik ve emzirme (perinatal), geriatri, bağımlılık, çocuk-ergen, uyku bozuklukları ve adli psikiyatri kılavuzları.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  // Section 8: References / Guidelines
  if (sec === 'references') {
    return {
      title: 'Uluslararası Psikiyatri Kılavuzları & Literatür Matrisi | PSİKİYATRİ',
      description: 'Hangi hastalıkta hangi kılavuz? CANMAT, APA, NICE, RANZCP, BAP ve Maudsley kılavuzlarının tam haritası.',
      canonicalUrl,
      ogType: 'website'
    };
  }

  return {
    title: baseTitle,
    description: baseDescription,
    canonicalUrl,
    ogType: 'website'
  };
}
