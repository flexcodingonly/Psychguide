import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction =
  process.env.NODE_ENV === 'production' ||
  (process.env.npm_lifecycle_event === 'start' && fs.existsSync(path.resolve(__dirname, 'dist/index.html')));
const PORT = parseInt(process.env.PORT || '3000', 10);
const rawExplicitDomain = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const EXPLICIT_DOMAIN = /^https?:\/\/[^/\s]+\.[^/\s]+/i.test(rawExplicitDomain) ? rawExplicitDomain : '';
const PRODUCTION_DOMAIN = EXPLICIT_DOMAIN || 'https://psikiyatri.io';

interface SeoRoutesJson {
  counts?: {
    disorders?: number;
    medications?: number;
    symptoms?: number;
    scales?: number;
  };
  disorders?: Record<string, { title: string; patientTitle?: string; desc: string }>;
  medications?: Record<string, { title: string; desc: string }>;
  symptoms?: Record<string, { title: string; desc: string }>;
  scales?: Record<string, { title: string; desc: string }>;
  emergencies?: Record<string, { title: string; desc: string }>;
  specialAreas?: Record<string, { title: string; desc: string }>;
}

let SEO_ROUTES_CACHE: SeoRoutesJson = {};
try {
  const seoJsonPath = path.resolve(__dirname, 'public/seo-routes.json');
  if (fs.existsSync(seoJsonPath)) {
    SEO_ROUTES_CACHE = JSON.parse(fs.readFileSync(seoJsonPath, 'utf-8')) as SeoRoutesJson;
  }
} catch {
  SEO_ROUTES_CACHE = {};
}

const SYMPTOM_SEO_TITLES: Record<string, { title: string; desc: string }> = {
  'mani-nedir': {
    title: 'Mani Nedir? Belirtileri ve Bipolar İlişkisi | PSİKİYATRİ',
    desc: 'Mani nedir, aileler nasıl fark eder? Azalmış uyku ihtiyacı, aşırı enerji, hızlı konuşma ve riskli davranışlar hakkında anlaşılır rehber.'
  },
  'psikoz-nedir': {
    title: 'Psikoz Nedir? Belirtileri, Nedenleri ve Tedavisi | PSİKİYATRİ',
    desc: 'Psikoz nedir? Gerçeklik algısında geçici ya da süregen bozulma, hezeyan, halüsinasyon ve aileler için erken uyarı işaretleri.'
  },
  'halusinasyon-nedir': {
    title: 'Halüsinasyon (Varsanı) Nedir? Neden Olur? | PSİKİYATRİ',
    desc: 'Halüsinasyon nedir? Dışarıda bir uyaran yokken ses duyma, görüntü görme veya dokunma hissi neden oluşur?'
  },
  'hezeyan-nedir': {
    title: 'Hezeyan (Sanrı) Nedir? Nasıl Anlaşılır? | PSİKİYATRİ',
    desc: 'Hezeyan (sanrı) nedir? Mantıklı kanıtlara rağmen değişmeyen sabit inançlar ve ailelerin nasıl yaklaşması gerektiği.'
  },
  'hipomani-nedir': {
    title: 'Hipomani Nedir? Mani ile Farkı Nelerdir? | PSİKİYATRİ',
    desc: 'Hipomani nedir? Maniye göre daha hafif seyreden ancak normalden belirgin yüksek enerji ve üretkenlik artışıyla giden dönem.'
  },
  'panik-atak': {
    title: 'Panik Atak Nedir? Belirtileri ve Başa Çıkma | PSİKİYATRİ',
    desc: 'Panik atak nedir? Ani çarpıntı, nefes darlığı, ölüm korkusu ve kalp kriziyle farkı hakkında net bilgiler.'
  },
  'depresyon-nedir': {
    title: 'Depresyon Nedir? Belirtileri ve Tedavi Yolları | PSİKİYATRİ',
    desc: 'Depresyon nedir? En az iki hafta süren çökkünlük, isteksizlik, uyku ve enerji değişimleri.'
  },
  'anksiyete-nedir': {
    title: 'Anksiyete (Kaygı) Nedir? Belirtileri ve Tedavisi | PSİKİYATRİ',
    desc: 'Anksiyete nedir? Kontrol edilemeyen endişe döngüsü, kas gerginliği ve bedensel kaygı belirtileri.'
  },
  uykusuzluk: {
    title: 'Uykusuzluk (İnsomni) Nedir? Nedenleri ve Çözümü | PSİKİYATRİ',
    desc: 'Uykusuzluk (insomni) nedir? Uykuya dalamama, gece sık uyanma ve kalıcı uyku tedavisi.'
  },
  'takinti-okb': {
    title: 'Takıntı (OKB) Nedir? Obsesyon ve Kompulsiyonlar | PSİKİYATRİ',
    desc: 'Takıntı hastalığı (OKB) nedir? İstenmeyen düşünceler ve tekrarlayan kontrol davranışları.'
  },
  'dikkat-eksikligi': {
    title: 'Dikkat Eksikliği (DEHB) Nedir? Belirtileri | PSİKİYATRİ',
    desc: 'Dikkat eksikliği ve hiperaktivite (DEHB) nedir? Unutkanlık, erteleme ve odaklanma sorunları.'
  },
  'sosyal-fobi': {
    title: 'Sosyal Fobi (Sosyal Kaygı) Nedir? | PSİKİYATRİ',
    desc: 'Sosyal fobi nedir? Kalabalıkta yargılanma korkusu, yüz kızarması ve kaçınma davranışları.'
  },
  tukenmislik: {
    title: 'Tükenmişlik Sendromu (Burnout) Nedir? | PSİKİYATRİ',
    desc: 'Tükenmişlik sendromu nedir? Kronik iş stresi, duygusal bitkinlik ve yabancılaşma belirtileri.'
  },
  'travma-tssb': {
    title: 'Travma Sonrası Stres (TSSB) Nedir? | PSİKİYATRİ',
    desc: 'Travma sonrası stres bozukluğu nedir? Kabuslar, flashback ve aşırı irkilme tepkileri.'
  },
  'anhedoni-nedir': {
    title: 'Anhedoni (Keyif Alamama) Nedir? Neden Olur? | PSİKİYATRİ',
    desc: 'Anhedoni nedir? Eskiden sevilen aktivitelere karşı ilgi ve haz kaybı neden görülür?'
  },
  'deliryum-nedir': {
    title: 'Deliryum Nedir? Belirtileri ve Aciliyeti | PSİKİYATRİ',
    desc: 'Deliryum nedir? Özellikle yaşlılarda ani başlayan bilinç bulanıklığı, yer-zaman şaşkınlığı ve halüsinasyon.'
  },
  'katatoni-nedir': {
    title: 'Katatoni Nedir? Belirtileri ve Acil Müdahale | PSİKİYATRİ',
    desc: 'Katatoni nedir? Donup kalma, konuşmama, tepkisizlik veya amaçsız aşırı hareketlilik tablosu.'
  },
  'dissosiyasyon-nedir': {
    title: 'Dissosiyasyon (Çözülme) Nedir? Kendine Yabancılaşma | PSİKİYATRİ',
    desc: 'Dissosiyasyon nedir? Kendini dışarıdan izliyormuş hissi, gerçeklikten kopma ve bellek boşlukları.'
  },
  'hastalik-kaygisi': {
    title: 'Hastalık Kaygısı (Hipokondriazis) Nedir? | PSİKİYATRİ',
    desc: 'Hastalık kaygısı nedir? Tüm tetkikler temiz çıkmasına rağmen ciddi hastalık korkusu.'
  },
  'yeme-bozuklugu': {
    title: 'Yeme Bozuklukları Nedir? Anoreksiya ve Bulimiya | PSİKİYATRİ',
    desc: 'Yeme bozukluğu nedir? Aşırı kilo verme takıntısı, tıkınırcasına yeme ve çıkarma davranışları.'
  },
  bagimlilik: {
    title: 'Bağımlılık Nedir? Alkol, Madde ve Davranışsal | PSİKİYATRİ',
    desc: 'Bağımlılık nedir? Kontrol kaybı, tolerans gelişimi, yoksunluk belirtileri ve tedavi.'
  },
  'uzamis-yas': {
    title: 'Uzamış (Komplike) Yas Nedir? | PSİKİYATRİ',
    desc: 'Uzamış yas nedir? Sevilen birinin kaybı sonrası aylarca dinmeyen derin acı ve işlev kaybı.'
  },
  'intihar-dusuncesi': {
    title: 'İntihar Düşüncesi ve Kriz Durumunda Ne Yapılmalı? | PSİKİYATRİ',
    desc: 'Kendine zarar verme veya intihar düşüncesi acil destek hatları ve ailelerin yapması gerekenler.'
  },
  'duygudurum-dalgalanmasi': {
    title: 'Duygudurum Dalgalanması Nedir? Neden Olur? | PSİKİYATRİ',
    desc: 'Aşırı neşe ve öfkeden derin çökkünlüğe geçiş nedenleri ve bipolar değerlendirmesi.'
  }
};

// Psychodynamic 20 Articles Titles Dictionary
const PSYCHODYNAMIC_TITLES: Record<number, { title: string; concept: string; summary: string }> = {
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

const CLINICAL_SECTION_TITLES: Record<string, { title: string; desc: string }> = {
  tablolar: {
    title: 'Hızlı Klinik Tablolar & Hesaplayıcılar (QTc, CYP, CrCl) | PSİKİYATRİ',
    desc: 'QTc otomatik hesaplayıcı, Cockcroft-Gault CrCl, CYP450 etkileşim matrisi, antipsikotik ve benzodiazepin eşdeğerlik tabloları.'
  },
  degerlendirme: {
    title: 'Klinik Değerlendirme & Ruhsal Durum Muayenesi (MSE) Atlası | PSİKİYATRİ',
    desc: 'Yapılandırılmış psikiyatrik görüşme adımları, SAFE-T intihar risk protokolü ve interaktif Mental Durum Muayenesi (MSE) atlası.'
  },
  olcekler: {
    title: 'Valide Edilmiş 41 Klinik Psikiyatri Ölçeği & Puanlama | PSİKİYATRİ',
    desc: 'PHQ-9, GAD-7, YMRS, HAM-D, PANSS, ASRS, BDI ve SMMT dahil 41 psikiyatrik ölçek ve otomatik klinik yorumlama.'
  },
  tanilar: {
    title: 'Psikiyatrik Tanılar & DSM-5-TR / ICD-11 Hastalık Rehberleri | PSİKİYATRİ',
    desc: `${SEO_ROUTES_CACHE.counts?.disorders || 76} psikiyatrik bozukluk ve klinik tablonun tanı kriterleri, ayırıcı tanı tabloları ve kanıta dayalı tedavi algoritmaları.`
  },
  tedaviler: {
    title: 'Tedaviler, Psikotrop İlaç Monografları & Algoritmalar | PSİKİYATRİ',
    desc: `${SEO_ROUTES_CACHE.counts?.medications || 99} psikotrop ilaç monografı, psikoterapiler, nöromodülasyon (EKT/rTMS) ve yan etki yönetim algoritmaları.`
  },
  acil: {
    title: 'Acil Psikiyatri Protokolleri & Kriz Müdahale Rehberi | PSİKİYATRİ',
    desc: 'Akut ajitasyon, malign katatoni, deliryum, intihar riski, alkol/BZD yoksunluğu ve NMS/Serotonin sendromu acil protokolleri.'
  },
  'ozel-alanlar': {
    title: 'Özel Alanlar & Konsültasyon-Liyezon Psikiyatrisi (CLP) | PSİKİYATRİ',
    desc: 'CLP, gebelik ve emzirme (perinatal), geriatri, bağımlılık, çocuk-ergen, uyku bozuklukları ve adli psikiyatri kılavuzları.'
  },
  kilavuzlar: {
    title: 'Uluslararası Psikiyatri Kılavuzları & Literatür Matrisi | PSİKİYATRİ',
    desc: 'Hangi hastalıkta hangi kılavuz? CANMAT, APA, NICE, RANZCP, BAP ve Maudsley kılavuzlarının tam haritası.'
  }
};

// Known Valid Slugs for Routing Verification
const VALID_SECTION_SLUGS = new Set([
  'tablolar', 'degerlendirme', 'olcekler', 'tanilar', 'tedaviler', 'acil', 'ozel-alanlar', 'kilavuzlar'
]);

interface ServerRouteState {
  portal: 'home' | 'patient' | 'professional' | 'psychodynamic' | 'resources' | 'experimental' | 'about' | 'contact';
  section?: string;
  targetId?: string;
  isNotFound?: boolean;
}

interface ServerSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  is404?: boolean;
}

function resolveServerRoute(rawPath: string): ServerRouteState {
  let cleaned = rawPath.trim();
  if (cleaned.startsWith('#')) {
    cleaned = cleaned.replace(/^#\/?/, '/');
  }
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
    const validBireyselSubpages = new Set(['hastaliklar', 'yaklasimlar-ve-bilgiler', 'terapiler', 'ilaclar-sss', 'acil-durumlar']);
    if (validBireyselSubpages.has(second)) {
      return { portal: 'patient', targetId: second };
    }
    return { portal: 'patient', targetId: second };
  }

  // 2. Psikodinamik / Psychodynamic Portal
  if (first === 'psikodinamik' || first === 'psychodynamic') {
    const second = segments[1]?.toLowerCase();
    if (second === 'makale' && segments[2]) {
      const artNum = parseInt(segments[2], 10);
      if (artNum >= 1 && artNum <= 20) {
        return { portal: 'psychodynamic', targetId: String(artNum) };
      }
      return { portal: 'psychodynamic', isNotFound: true };
    }
    if (!second) {
      return { portal: 'psychodynamic' };
    }
    return { portal: 'psychodynamic', targetId: second };
  }

  // 3. Klinik / Professional Portal
  if (first === 'klinik' || first === 'professional' || first === 'clinical') {
    const second = segments[1]?.toLowerCase();
    if (!second) {
      return { portal: 'professional' };
    }
    if (VALID_SECTION_SLUGS.has(second)) {
      return {
        portal: 'professional',
        section: second,
        targetId: segments[2]
      };
    }
    return { portal: 'professional', section: 'tablolar', isNotFound: true };
  }

  // 4. Direct top-level shortcuts (e.g. /tanilar/mdd)
  if (VALID_SECTION_SLUGS.has(first)) {
    return {
      portal: 'professional',
      section: first,
      targetId: segments[1]
    };
  }

  return { portal: 'home', isNotFound: true };
}

function getServerSeoMetadata(route: ServerRouteState, rawPath: string, requestOrigin?: string): ServerSeoMetadata {
  const cleanPath = rawPath.split('?')[0].split('#')[0];
  const baseDomain = (EXPLICIT_DOMAIN || requestOrigin || PRODUCTION_DOMAIN).replace(/\/+$/, '');
  const canonicalUrl = `${baseDomain}${cleanPath === '/' ? '' : cleanPath}`;

  if (route.isNotFound) {
    return {
      title: 'Sayfa Bulunamadı (404) | PSİKİYATRİ',
      description: 'Aradığınız klinik psikiyatri rehberi veya içerik sayfası bulunamadı.',
      canonicalUrl,
      is404: true
    };
  }

  // 0. Ana Sayfa & Kaynaklar
  if (route.portal === 'home') {
    return {
      title: 'PSİKİYATRİ | Psikiyatri Bilgi ve Klinik Destek Platformu',
      description: 'Ruh sağlığı, tedavi seçenekleri ve klinik uygulamalara ilişkin bilimsel, tarafsız ve pratik bir başvuru kaynağı.',
      canonicalUrl
    };
  }

  if (route.portal === 'resources') {
    return {
      title: 'Klinik Kaynaklar & Profesyonel Kaynak Merkezi | PSİKİYATRİ',
      description: 'Tanı ölçekleri, ilaç güvenliliği, klinik kılavuzlar ve terapötik yaklaşımlar için seçilmiş psikiyatri kaynak merkezi.',
      canonicalUrl
    };
  }

  if (route.portal === 'about') {
    return {
      title: 'Hakkında · TRPsych Labs & Dr. Mehmet Doğuş Sönmez | PSİKİYATRİ',
      description: 'TRPsych Labs çatısı altındaki psikiyatri.io, trpsikiyatri.com, trpsikiyatri.org ve trpsikiyatri.online yayın ekosistemi ile Psikiyatrist & Psikoterapist Dr. Mehmet Doğuş Sönmez hakkında.',
      canonicalUrl
    };
  }

  if (route.portal === 'contact') {
    return {
      title: 'İletişim & Editöryal Geri Bildirim · TRPsych Labs | PSİKİYATRİ',
      description: 'TRPsych Labs projeleri için editöryal geri bildirim, bilimsel kaynak önerileri ve Türkiye resmi acil ruh sağlığı destek hatları (112, 182 MHRS, 115 YEDAM).',
      canonicalUrl
    };
  }

  if (route.portal === 'experimental') {
    const expMeta: Record<string, { title: string; desc: string }> = {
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
    const match = route.targetId ? expMeta[route.targetId] : undefined;
    return {
      title: match?.title || 'Deneysel (Experimental) — 10 İnteraktif 3D Psikiyatri Laboratuvarı | PSİKİYATRİ',
      description: match?.desc || '3D ilaç etkileşim ağı, beyin devreleri, farmakokinetik, uyku mimarisi, HPA ekseni, vagal regülasyon ve psikodinamik savunma simülasyonları.',
      canonicalUrl
    };
  }

  // 1. Bireysel Portal
  if (route.portal === 'patient') {
    if (!route.targetId) {
      return {
        title: 'Herkes İçin Psikiyatri — Ruh Sağlığı & Aile Rehberi | PSİKİYATRİ',
        description: 'Hasta ve aileler için anlaşılır, sıcak ve tıbbi olarak doğrulanmış psikiyatri rehberi. Depresyon, anksiyete, panik atak ve kriz destek hatları.',
        canonicalUrl
      };
    }
    if (route.targetId === 'hastaliklar') {
      return {
        title: 'Sık Görülen Ruh Sağlığı Sorunları ve Belirtileri | Hasta & Aile | PSİKİYATRİ',
        description: 'Depresyon, anksiyete, panik atak, bipolar, OKB, DEHB ve travma hakkında en çok merak edilen sorular ve anlaşılır yanıtlar.',
        canonicalUrl
      };
    }
    if (route.targetId === 'yaklasimlar-ve-bilgiler') {
      return {
        title: '50 Önemli Ruh Sağlığı Gerçeği & Doğru Bilinen Yanlışlar (Mitler) | PSİKİYATRİ',
        description: 'Psikiyatri ilaçları bağımlılık yapar mı? İradeyle geçer mi? Toplumda sık rastlanan yanılgıların bilimsel ve net açıklamaları.',
        canonicalUrl
      };
    }
    if (route.targetId === 'terapiler' || route.targetId === 'therapies') {
      return {
        title: 'Psikoterapi Rehberi: Hangi Terapi Ne İşe Yarar? Ekoller & Uzman Seçimi | PSİKİYATRİ',
        description: 'Bilişsel Davranışçı Terapi (BDT), EMDR, Şema, Dinamik Terapi ve ACT. İlaç mı terapi mi? Doğru psikoterapist seçimi ve seans süreçleri.',
        canonicalUrl
      };
    }
    if (route.targetId === 'ilaclar-sss') {
      return {
        title: 'Psikiyatri İlaçları Hakkında Merak Edilenler (Sıkça Sorulan Sorular) | PSİKİYATRİ',
        description: 'Antidepresanlar ne zaman etki eder? Kilo aldırır mı? İlaç nasıl bırakılır? Hekim onaylı açık ve net cevaplar.',
        canonicalUrl
      };
    }
    if (route.targetId === 'acil-durumlar') {
      return {
        title: 'Acil Durumlar & 7/24 Kriz Destek Hatları (112, 182, 115 YEDAM) | PSİKİYATRİ',
        description: 'Psikiyatrik kriz anında ve acil durumlarda nereye başvurulmalı? 112 Acil Çağrı, 182 MHRS ve YEDAM ücretsiz destek hatları.',
        canonicalUrl
      };
    }
    if (route.targetId === 'belirtiler') {
      return {
        title: `Belirtiler & Psikiyatri A–Z (${SEO_ROUTES_CACHE.counts?.symptoms || 172} Kavram) | PSİKİYATRİ`,
        description: 'Mani nedir, psikoz nedir, halüsinasyon, hezeyan, katatoni, dissosiyasyon ve sık aranan tüm psikiyatri kavramları için kanıta dayalı Türkçe ansiklopedi.',
        canonicalUrl
      };
    }
    if (route.targetId.startsWith('belirtiler/')) {
      const symSlug = route.targetId.slice('belirtiler/'.length).toLowerCase();
      const sym = SEO_ROUTES_CACHE.symptoms?.[symSlug] || SYMPTOM_SEO_TITLES[symSlug];
      if (sym) {
        return {
          title: sym.title,
          description: sym.desc,
          canonicalUrl
        };
      }
    }

    const key = route.targetId.toLowerCase();
    if (key === 'depression' || key === 'depresyon') {
      return {
        title: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Geçer? | PSİKİYATRİ',
        description: 'Depresyon nedir, neden olur? En yaygın 8 belirtisi, tatile gidince neden geçmediği, bilimsel tedavi seçenekleri ve ailelerin yaklaşım rehberi.',
        canonicalUrl
      };
    }
    if (key === 'anxiety' || key === 'anksiyete' || key === 'yab') {
      return {
        title: 'Anksiyete (Kaygı Bozukluğu) Nedir ve Nasıl Geçer? | PSİKİYATRİ',
        description: 'Sürekli kötü bir şey olacak hissi ve nefes darlığı. Anksiyete belirtileri, bedensel yansımaları ve kanıtlanmış tedavi yolları.',
        canonicalUrl
      };
    }
    if (key === 'panic' || key === 'panik' || key === 'panik-atak') {
      return {
        title: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | PSİKİYATRİ',
        description: 'Panik atak anında bedende neler olur? Ölüm korkusu, nefes açlığı, çarpıntı ve atak anında yapılması gerekenler.',
        canonicalUrl
      };
    }
    if (key === 'bipolar') {
      return {
        title: 'Bipolar Bozukluk Nedir, Evreleri ve Belirtileri Nelerdir? | PSİKİYATRİ',
        description: 'Mani, hipomani ve ağır depresyon döngüleri. İki uçlu duygudurum bozukluğu nedir, nasıl tedavi edilir ve aileler nasıl destek olur?',
        canonicalUrl
      };
    }
    if (key === 'ocd' || key === 'okb') {
      return {
        title: 'OKB (Obsesif Kompulsif Bozukluk) Nedir, Takıntılar Nasıl Geçer? | PSİKİYATRİ',
        description: 'Zihne gelen takıntılı düşünceler ve tekrarlayıcı davranışlar. OKB neden olur, iradeyle düzelir mi ve etkili tedavisi nasıldır?',
        canonicalUrl
      };
    }
    if (key === 'adhd' || key === 'dehb') {
      return {
        title: 'Yetişkin DEHB Nedir, Belirtileri Nelerdir? | PSİKİYATRİ',
        description: 'Sürekli erteleme, dikkat dağınıklığı ve içsel huzursuzluk. Yetişkinlerde dikkat eksikliği ve hiperaktivite tanı ve tedavisi.',
        canonicalUrl
      };
    }
    if (key === 'ptsd' || key === 'travma' || key === 'tssb') {
      return {
        title: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Nasıl Tedavi Edilir? | PSİKİYATRİ',
        description: 'Travmatik anıların zihinden silinmemesi, flashback ve kabuslar. Travma neden kronikleşir ve EMDR/terapi ile nasıl iyileşir?',
        canonicalUrl
      };
    }

    const clinicalPatientMatch = SEO_ROUTES_CACHE.disorders?.[key];
    if (clinicalPatientMatch) {
      return {
        title: clinicalPatientMatch.patientTitle || clinicalPatientMatch.title,
        description: clinicalPatientMatch.desc,
        canonicalUrl
      };
    }

    return {
      title: `${route.targetId.toUpperCase()} Nedir, Belirtileri ve Tedavisi | PSİKİYATRİ`,
      description: `${route.targetId} hakkında anlaşılır hasta ve aile bilgilendirme rehberi.`,
      canonicalUrl
    };
  }

  // 2. Psikodinamik Portal
  if (route.portal === 'psychodynamic') {
    const artNum = route.targetId ? parseInt(route.targetId, 10) : 0;
    if (artNum && PSYCHODYNAMIC_TITLES[artNum]) {
      const art = PSYCHODYNAMIC_TITLES[artNum];
      return {
        title: `#${artNum} ${art.title} (${art.concept}) | PSİKİYATRİ`,
        description: `${art.summary} Dr. Doğuş Sönmez psikanalitik psikiyatri içgörüleri.`,
        canonicalUrl
      };
    }
    return {
      title: 'Psikodinamik Yaklaşım & İçgörüler (20 Klinik Makale) | PSİKİYATRİ',
      description: 'Bilinçdışı süreçler, ego savunma mekanizmaları, aktarım-karşı aktarım ve günlük yaşamda psikanalitik farkındalık rehberi.',
      canonicalUrl
    };
  }

  // 3. Klinik Portal
  if (!route.section) {
    return {
      title: 'Profesyoneller İçin Klinik Destek Merkezi | PSİKİYATRİ',
      description: 'Klinik karar süreçlerinizi destekleyen hesaplayıcılar, tedavi rehberleri, ilaç güvenliği araçları ve temel kaynaklar.',
      canonicalUrl
    };
  }
  const sec = route.section;
  if (route.targetId) {
    const targetKey = route.targetId.toLowerCase();
    if (sec === 'tanilar' && SEO_ROUTES_CACHE.disorders?.[targetKey]) {
      const dMeta = SEO_ROUTES_CACHE.disorders[targetKey];
      return { title: dMeta.title, description: dMeta.desc, canonicalUrl };
    }
    if (sec === 'tedaviler' && SEO_ROUTES_CACHE.medications?.[targetKey]) {
      const mMeta = SEO_ROUTES_CACHE.medications[targetKey];
      return { title: mMeta.title, description: mMeta.desc, canonicalUrl };
    }
    if (sec === 'olcekler' && SEO_ROUTES_CACHE.scales?.[targetKey]) {
      const sMeta = SEO_ROUTES_CACHE.scales[targetKey];
      return { title: sMeta.title, description: sMeta.desc, canonicalUrl };
    }
    if (sec === 'acil' && SEO_ROUTES_CACHE.emergencies?.[targetKey]) {
      const eMeta = SEO_ROUTES_CACHE.emergencies[targetKey];
      return { title: eMeta.title, description: eMeta.desc, canonicalUrl };
    }
    if (sec === 'ozel-alanlar' && SEO_ROUTES_CACHE.specialAreas?.[targetKey]) {
      const spMeta = SEO_ROUTES_CACHE.specialAreas[targetKey];
      return { title: spMeta.title, description: spMeta.desc, canonicalUrl };
    }

    const secName = sec.toUpperCase();
    return {
      title: `${route.targetId.toUpperCase()} - ${secName} Klinik Rehberi & Detaylar | PSİKİYATRİ`,
      description: `${route.targetId} hakkında DSM-5-TR, Maudsley, APA ve TPD kılavuzlarına dayalı kanıta dayalı klinik bilgiler.`,
      canonicalUrl
    };
  }

  if (CLINICAL_SECTION_TITLES[sec]) {
    return {
      title: CLINICAL_SECTION_TITLES[sec].title,
      description: CLINICAL_SECTION_TITLES[sec].desc,
      canonicalUrl
    };
  }

  return {
    title: 'PSİKİYATRİ | Kanıta Dayalı Klinik Psikiyatri Rehberi & Karar Destek',
    description: 'Dr. Doğuş Sönmez koordinatörlüğünde hazırlanan, DSM-5-TR, Maudsley, Stahl, Oxford, APA ve TPD kılavuzlarıyla yapılandırılmış akademik psikiyatri portalı.',
    canonicalUrl
  };
}

function escapeHtmlAttr(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectSeoIntoHtml(html: string, seo: ServerSeoMetadata): string {
  let result = html;
  const safeTitleText = escapeHtmlText(seo.title);
  const safeTitleAttr = escapeHtmlAttr(seo.title);
  const safeDescAttr = escapeHtmlAttr(seo.description);
  const safeUrlAttr = escapeHtmlAttr(seo.canonicalUrl);

  // 1. Replace Title
  result = result.replace(/<title>.*?<\/title>/is, () => `<title>${safeTitleText}</title>`);

  // 2. Replace Meta Description
  result = result.replace(
    /<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="description" content="${safeDescAttr}" />`
  );

  // 3. Replace Canonical Link
  result = result.replace(
    /<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/is,
    () => `<link rel="canonical" href="${safeUrlAttr}" />`
  );

  // 4. Replace OpenGraph
  result = result.replace(
    /<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  result = result.replace(
    /<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:description" content="${safeDescAttr}" />`
  );
  result = result.replace(
    /<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:url" content="${safeUrlAttr}" />`
  );

  // 5. Replace Twitter
  result = result.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  result = result.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  return result;
}

async function startServer() {
  const app = express();

  // 1. Robots.txt explicit route
  app.get('/robots.txt', (req: Request, res: Response) => {
    const forwardedProto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim();
    const forwardedHost = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim();
    const reqHost = forwardedHost || req.get('host');
    const reqOrigin = reqHost ? `${forwardedProto || req.protocol || 'https'}://${reqHost}` : undefined;
    const baseDomain = (EXPLICIT_DOMAIN || reqOrigin || PRODUCTION_DOMAIN).replace(/\/+$/, '');
    const robotsPath = path.resolve(__dirname, 'public/robots.txt');
    if (fs.existsSync(robotsPath)) {
      const content = fs.readFileSync(robotsPath, 'utf-8').replace(/https:\/\/psikiyatri\.io\/sitemap\.xml/g, `${baseDomain}/sitemap.xml`);
      res.type('text/plain; charset=utf-8').send(content);
    } else {
      res.type('text/plain; charset=utf-8').send(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${baseDomain}/sitemap.xml\n`);
    }
  });

  // 2. Sitemap.xml explicit route (serves origin-matched sitemap for psikiyatri.io & trpsikiyatri.com)
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const reqHost = ((req.headers['x-forwarded-host'] as string) || req.get('host') || '').toLowerCase();
    const secondaryPath = path.resolve(__dirname, 'public/sitemap-trpsikiyatri.xml');
    const sitemapPath = path.resolve(__dirname, 'public/sitemap.xml');
    if (reqHost.includes('trpsikiyatri.com') && fs.existsSync(secondaryPath)) {
      res.type('application/xml').sendFile(secondaryPath);
    } else if (fs.existsSync(sitemapPath)) {
      res.type('application/xml').sendFile(sitemapPath);
    } else {
      res.status(404).send('Sitemap not found');
    }
  });

  app.get('/sitemap-trpsikiyatri.xml', (_req: Request, res: Response) => {
    const secondaryPath = path.resolve(__dirname, 'public/sitemap-trpsikiyatri.xml');
    if (fs.existsSync(secondaryPath)) {
      res.type('application/xml').sendFile(secondaryPath);
    } else {
      res.status(404).send('Sitemap not found');
    }
  });

  // 2b. AI Discoverability llms.txt routes
  app.get('/llms.txt', (_req: Request, res: Response) => {
    const llmsPath = path.resolve(__dirname, 'public/llms.txt');
    if (fs.existsSync(llmsPath)) {
      res.type('text/plain; charset=utf-8').sendFile(llmsPath);
    } else {
      res.status(404).send('llms.txt not found');
    }
  });

  app.get('/llms-full.txt', (_req: Request, res: Response) => {
    const llmsFullPath = path.resolve(__dirname, 'public/llms-full.txt');
    if (fs.existsSync(llmsFullPath)) {
      res.type('text/plain; charset=utf-8').sendFile(llmsFullPath);
    } else {
      res.status(404).send('llms-full.txt not found');
    }
  });

  // 3. Setup Vite (Development) vs Express Static (Production)
  let viteDevServer: any = null;

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    viteDevServer = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT },
      appType: 'custom'
    });
    app.use(viteDevServer.middlewares);
  } else {
    // Serve production static assets from dist
    app.use(express.static(path.resolve(__dirname, 'dist'), { index: false }));
  }

  // 4. Universal SPA Fallback with Route-Aware SEO & 404 Status
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    const url = req.originalUrl;

    // Don't intercept static assets or files with extensions (.js, .css, .ico, etc.)
    if (url.includes('.') && !url.endsWith('.html')) {
      return next();
    }

    try {
      let rawTemplate = '';
      if (!isProduction && viteDevServer) {
        const indexPath = path.resolve(__dirname, 'index.html');
        rawTemplate = fs.readFileSync(indexPath, 'utf-8');
        rawTemplate = await viteDevServer.transformIndexHtml(url, rawTemplate);
      } else {
        const indexPath = path.resolve(__dirname, 'dist/index.html');
        if (fs.existsSync(indexPath)) {
          rawTemplate = fs.readFileSync(indexPath, 'utf-8');
        } else {
          rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        }
      }

      // Resolve route and fetch accurate medical metadata
      const forwardedProto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim();
      const forwardedHost = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim();
      const reqHost = forwardedHost || req.get('host');
      const reqOrigin = reqHost ? `${forwardedProto || req.protocol || 'https'}://${reqHost}` : undefined;
      const route = resolveServerRoute(url);
      const seo = getServerSeoMetadata(route, url, reqOrigin);
      const htmlWithSeo = injectSeoIntoHtml(rawTemplate, seo);

      const statusCode = seo.is404 ? 404 : 200;
      res.status(statusCode).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(htmlWithSeo);
    } catch (err) {
      if (!isProduction && viteDevServer) {
        viteDevServer.ssrFixStacktrace(err as Error);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PSİKİYATRİ SEO-enabled server running on http://0.0.0.0:${PORT} [mode: ${isProduction ? 'production' : 'development'}]`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
