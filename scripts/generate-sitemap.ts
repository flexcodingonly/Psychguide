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
import { PSYCHODYNAMIC_INSIGHTS_TR } from '../src/data/psychodynamicsData';
import { RESEARCH_STUDIES_DATA } from '../src/data/researchHubData';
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
  cleanEnglishBrandList
} from '../src/i18n/enContentMap';
import {
  AFFINITY_EN_MAP,
  getLocalizedDisorder,
  getLocalizedMedication
} from '../src/i18n/enClinicalData';
import { getLocalizedSymptom, getSymptomEnSlug } from '../src/i18n/enSymptomsData';
import { buildUniversalSemanticSeo } from './semanticSeoEngine';
import {
  ACTIVE_PATIENT_CONDITION_PAIRS,
  DRAFT_PATIENT_CONDITION_KEYS,
  PSYCHODYNAMIC_TITLES,
  RouteState,
  getRoutePath,
  getSeoMetadataForRoute
} from '../src/utils/seoConfig';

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
    leadTr: `TRPsikiyatri (${PRIMARY_HOST}), Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız, hekim liderliğinde bilimsel ve eğitici psikiyatri platformudur. ${DISORDERS_DATA.length} tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, ${COMMON_SYMPTOMS_DATA.length} Psikiyatri A–Z kavramı ve klinik araçlar sunar.`,
    leadEn: `TRPsikiyatri (${PRIMARY_HOST}) is an independent, physician-led bilingual scientific psychiatry and psychopharmacology platform curated by Dr. Mehmet Doğuş Sönmez and TRPsych Labs, featuring ${DISORDERS_DATA.length} diagnostic guides, ${MEDICATIONS_DATA.length} medication monographs, ${COMMON_SYMPTOMS_DATA.length} Psychiatry A–Z concepts, and validated clinical tools.`,
    bulletsTr: [
      'Herkes İçin Psikiyatri: Depresyon, anksiyete, panik atak, bipolar, OKB, DEHB, TSSB ve psikoterapi rehberleri',
      `Psikiyatri A–Z Ansiklopedisi: ${COMMON_SYMPTOMS_DATA.length} belirti, sendrom ve klinik kavram`,
      `Klinik Portal: ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, QTc/CrCl/CYP450 hesaplayıcıları`,
      `${activeScales.length} valide edilmiş interaktif klinik ölçek (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND, ASEX)`
    ],
    bulletsEn: [
      'Psychiatry for Everyone: Plain-language medical guides on depression, anxiety, panic, bipolar, OCD, ADHD, PTSD, and therapies',
      `Psychiatry A–Z Encyclopedia: ${COMMON_SYMPTOMS_DATA.length} clinical symptoms, phenomena, syndromes, and treatment concepts`,
      `Clinical Portal: ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 disorder guides, ${MEDICATIONS_DATA.length} psychotropic monographs, and QTc/CrCl/CYP450 calculators`,
      `${activeScales.length} validated interactive psychiatric rating scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND, ASEX)`
    ],
    relatedTr: CORE_PILLAR_LINKS_TR,
    relatedEn: CORE_PILLAR_LINKS_EN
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
    leadTr: `TRPsikiyatri Keşfet panosu üzerinden ${DISORDERS_DATA.length} tanı rehberi, ${MEDICATIONS_DATA.length} ilaç monografı, ${COMMON_SYMPTOMS_DATA.length} Psikiyatri A–Z kavramı, ${activeScales.length} aktif klinik ölçek (${disabledScales.length} referans ölçek özeti), QTc/CYP450 hesaplayıcıları ve 10 interaktif 3D laboratuvara tek noktadan ulaşın.`,
    leadEn: `Unified Explore directory connecting ${DISORDERS_DATA.length} DSM-5-TR/ICD-11 disorder guides, ${MEDICATIONS_DATA.length} medication monographs, ${COMMON_SYMPTOMS_DATA.length} Psychiatry A–Z concepts, ${activeScales.length} active clinical scales (${disabledScales.length} reference-only summaries), QTc/CYP450 tools, and 10 interactive 3D labs.`,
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
    leadTr: 'TRPsikiyatri, Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez tarafından kurulan TRPsych Labs çatısı altındaki bağımsız bilimsel psikiyatri bilgi ve eğitim girişimidir.',
    leadEn: 'TRPsikiyatri is an independent physician-led scientific psychiatry education and clinical reference initiative developed under TRPsych Labs by Psychiatrist & Psychotherapist Dr. Mehmet Doğuş Sönmez.',
    bulletsTr: [
      'Bağımsız bilimsel yayın ve eğitim girişimi (kamu kurumu, hastane veya üniversite bağlılığı iddiası taşımaz)',
      `Birincil kanonik alan adı: ${PRIMARY_HOST} (ikincil aktif alan adı: psikiyatri.io)`,
      'DSM-5-TR, ICD-11, Maudsley, Stahl, APA, CANMAT, NICE ve TPD kaynaklarıyla uyumlu içerik politikası'
    ],
    bulletsEn: [
      'Independent physician-led scientific and educational platform (not affiliated with any ministry, hospital, or university authority)',
      `Primary canonical domain: ${PRIMARY_HOST} (secondary active domain: psikiyatri.io)`,
      'Evidence-based editorial methodology grounded in DSM-5-TR, ICD-11, Maudsley, Stahl, APA, CANMAT, NICE, and WHO guidance'
    ],
    relatedTr: [
      { label: 'İletişim & Editöryal Geri Bildirim', href: '/iletisim' },
      ...CORE_PILLAR_LINKS_TR.slice(0, 4)
    ],
    relatedEn: [
      { label: 'Contact & Editorial Feedback', href: '/en/contact' },
      ...CORE_PILLAR_LINKS_EN.slice(0, 4)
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
      'Kullanıcı hesabı, reklam izleyicisi veya sunucu taraflı kişisel sağlık verisi kaydı yoktur',
      'Resmi reçeteleme için TİTCK, EMA ve FDA güncel KÜB/SmPC metinleri esastır'
    ],
    bulletsEn: [
      'Strictly for medical education and clinical decision-support preparation; not diagnosis or prescribing',
      'Zero user accounts, zero advertising trackers, and no backend collection of personal health inputs',
      'Official national regulatory labeling (FDA, EMA, MHRA, TITCK) governs prescribing decisions'
    ],
    relatedTr: [{ label: 'Hakkında · TRPsych Labs', href: '/hakkinda' }, { label: 'İletişim & Editöryal Geri Bildirim', href: '/iletisim' }],
    relatedEn: [{ label: 'About · TRPsych Labs', href: '/en/about' }, { label: 'Contact & Editorial Feedback', href: '/en/contact' }]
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
    leadTr: 'Uluslararası psikiyatri kılavuzları, psikotrop ilaç monografları, valide klinik ölçekler ve psikoterapi yaklaşımlarına hızlı erişim merkezi.',
    leadEn: 'Central directory for international psychiatry guidelines, psychotropic monographs, validated clinical rating scales, and psychotherapy frameworks.',
    bulletsTr: ['CANMAT, APA, NICE, Maudsley, Stahl ve TPD kılavuz haritası', 'Klinik ölçekler ve ilaç güvenliği araçları'],
    bulletsEn: ['CANMAT, APA, NICE, Maudsley, Stahl, and WHO guideline matrix', 'Validated clinical scales and medication safety tools'],
    relatedTr: [{ label: 'Klinik Kılavuzlar', href: '/klinik/kilavuzlar' }, { label: 'İlaç Monografları', href: '/klinik/tedaviler' }],
    relatedEn: [{ label: 'Clinical Guidelines', href: '/en/clinical/guidelines' }, { label: 'Medication Monographs', href: '/en/clinical/medications' }]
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
      { label: `Psikotrop İlaç Monografları (${MEDICATIONS_DATA.length})`, href: '/klinik/tedaviler' }
    ],
    relatedEn: [
      { label: 'Clinical Guidelines (25)', href: '/en/clinical/guidelines' },
      { label: `Psychotropic Monographs (${MEDICATIONS_DATA.length})`, href: '/en/clinical/medications' }
    ],
    semanticTr: {
      summaryMeta: [
        { label: 'Kayıtlı Çalışma', value: `${RESEARCH_STUDIES_DATA.length} Kritik Yayın & Karar` },
        { label: 'Kapsam', value: '9 Güncel Araştırma Alanı + Klasik RKÇ Arşivi' }
      ],
      editorialNote:
        'Bu merkez hakemli klinik araştırmaları ve FDA/EMA/MHRA/TİTCK düzenleyici otorite kararlarını nesnel olarak değerlendirir; erken faz çalışmaların rutin tedavi yerine geçmediğini özellikle vurgular.',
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
        { label: 'Scope', value: '9 Emerging Domains + Landmark Trials Archive' }
      ],
      editorialNote:
        'Critical synthesis separating peer-reviewed evidence and regulatory labeling (FDA/EMA/MHRA/TITCK) from unvalidated clinical hype; investigational agents remain outside routine care.',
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
      '15 kapsamlı hasta ve aile hastalık rehberi (Depresyon, Anksiyete, Panik Atak, Bipolar, OKB, DEHB, TSSB ve daha fazlası)',
      `${COMMON_SYMPTOMS_DATA.length} maddelik Belirtiler & Psikiyatri A–Z Ansiklopedisi`,
      '19 psikoterapi yaklaşımı ve psikiyatri ilaçları sıkça sorulan sorular rehberi'
    ],
    bulletsEn: [
      '15 comprehensive patient & family condition guides (Depression, Anxiety, Panic, Bipolar, OCD, Adult ADHD, PTSD, and more)',
      `${COMMON_SYMPTOMS_DATA.length}-entry Symptoms & Psychiatry A–Z Encyclopedia`,
      '19 evidence-based psychotherapy overviews and psychiatric medication FAQs'
    ],
    relatedTr: CORE_PILLAR_LINKS_TR,
    relatedEn: CORE_PILLAR_LINKS_EN
  },
  {
    routeBase: { portal: 'patient', targetId: 'hastaliklar' },
    cluster: 'patient_conditions_hub',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.9',
    changefreq: 'weekly',
    h1Tr: 'Sık Görülen Ruh Sağlığı Durumları ve Belirtileri',
    h1En: 'Common Mental Health Conditions & Symptoms',
    leadTr: 'Depresyon, yaygın anksiyete, panik atak, bipolar bozukluk, OKB, yetişkin DEHB, TSSB, sosyal kaygı, insomni ve şizofreni hakkında hasta ve aile rehberleri.',
    leadEn: 'Accessible, medically reviewed guides explaining symptoms, causes, treatments, and family support across 15 common mental health conditions.',
    bulletsTr: ['Belirtiler, ayırıcı tanı uyarıları, kanıtlı terapiler ve aile yaklaşım rehberi'],
    bulletsEn: ['Emotional, physical, and cognitive signs, evidence-based care, and family support guidance'],
    relatedTr: ACTIVE_PATIENT_CONDITION_PAIRS.slice(0, 8).map(p => ({ label: p.tr, href: `/bireysel/hastalik/${p.tr}` })),
    relatedEn: ACTIVE_PATIENT_CONDITION_PAIRS.slice(0, 8).map(p => ({ label: ENGLISH_DISORDER_GUIDES[p.guideKey].name, href: `/en/everyone/condition/${p.en}` }))
  },
  {
    routeBase: { portal: 'patient', targetId: 'belirtiler' },
    cluster: 'psychiatry_az_hub',
    audience: 'both',
    intent: 'general_informational',
    priority: '0.95',
    changefreq: 'weekly',
    includeImageInSitemap: true,
    h1Tr: `Belirtiler & Psikiyatri A–Z Ansiklopedisi (${COMMON_SYMPTOMS_DATA.length} Kavram)`,
    h1En: `Symptoms & Psychiatry A–Z Encyclopedia (${COMMON_SYMPTOMS_DATA.length} Concepts)`,
    leadTr: 'Psikiyatri nedir, psikiyatrist-psikolog farkı, mani, psikoz, halüsinasyon, hezeyan, anhedoni, dissosiyasyon, katatoni ve 14 klinik kategoride 176 temel psikiyatri kavramı.',
    leadEn: 'Searchable A–Z reference covering what psychiatry is, psychiatrist vs. psychologist, mania, psychosis, anhedonia, dissociation, hallucinations, delusions, catatonia, and 176 psychiatric terms.',
    bulletsTr: ['14 klinik kategori · Belirtiler, psikopatolojik fenomenler, sendromlar ve tedavi kavramları'],
    bulletsEn: ['14 clinical categories · Symptoms, psychopathological phenomena, syndromes, and treatments'],
    relatedTr: CORE_PILLAR_LINKS_TR,
    relatedEn: CORE_PILLAR_LINKS_EN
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
    leadTr: '19 kanıta dayalı psikoterapi ekolünün çalışma mekanizmaları, hangi durumlarda tercih edildiği, seans yapıları ve etik standartları.',
    leadEn: 'Structured guide to 19 psychotherapy modalities including CBT, ERP, EMDR, DBT, ACT, IPT, Schema Therapy, and psychodynamic therapy.',
    bulletsTr: ['BDT (CBT), ERP, EMDR, DBT, ACT, Şema Terapi, Kişilerarası Terapi (IPT) ve Psikodinamik Terapi'],
    bulletsEn: ['CBT, ERP, EMDR, DBT, ACT, Schema Therapy, Interpersonal Therapy (IPT), and Psychodynamic Therapy'],
    relatedTr: [
      { label: 'Psikiyatrist ve psikolog farkı', href: '/bireysel/belirtiler/psikiyatrist-psikolog-farki' },
      { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' }
    ],
    relatedEn: [
      { label: 'Psychiatrist vs. Psychologist', href: '/en/everyone/symptoms/psychiatrist-vs-psychologist' },
      { label: 'Psychiatric Medications FAQ', href: '/en/everyone/medications-faq' }
    ]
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
    bulletsTr: ['SSRI/SNRI etki başlangıcı (2–4 hafta)', 'Bağımlılık ile kesilme belirtisi arasındaki bilimsel fark', 'Hekim kontrolünde kademeli azaltma'],
    bulletsEn: ['SSRI/SNRI onset timeline (2–4 weeks)', 'Scientific distinction between addiction and discontinuation symptoms', 'Clinician-guided tapering'],
    relatedTr: [{ label: `${MEDICATIONS_DATA.length} Psikotrop İlaç Monografı (Klinik)`, href: '/klinik/tedaviler' }, { label: 'Doğrular ve Yanlışlar', href: '/bireysel/yaklasimlar-ve-bilgiler' }],
    relatedEn: [{ label: `${MEDICATIONS_DATA.length} Psychotropic Drug Monographs (Clinical)`, href: '/en/clinical/medications' }, { label: 'Mental Health Facts & Myths', href: '/en/everyone/facts-myths' }]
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
    bulletsTr: ['DSÖ, APA, NICE ve Maudsley klinik uzlaşılarıyla uyumlu 50 temel bilgi'],
    bulletsEn: ['50 core clarifications aligned with WHO, APA, NICE, and Maudsley clinical consensus'],
    relatedTr: CORE_PILLAR_LINKS_TR.slice(0, 4),
    relatedEn: CORE_PILLAR_LINKS_EN.slice(0, 4)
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
    relatedTr: [{ label: 'Acil Psikiyatri Protokolleri (Hekimler)', href: '/klinik/acil' }],
    relatedEn: [{ label: 'Emergency Psychiatry Protocols (Clinicians)', href: '/en/clinical/emergency' }]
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
      { label: 'Klinik Ölçekler', href: '/klinik/olcekler' },
      { label: 'Acil Psikiyatri Protokolleri', href: '/klinik/acil' }
    ],
    relatedEn: [
      { label: `Psychiatric Disorders (${DISORDERS_DATA.length})`, href: '/en/clinical/disorders' },
      { label: `Psychotropic Monographs (${MEDICATIONS_DATA.length})`, href: '/en/clinical/medications' },
      { label: 'Clinical Calculators (QTc/CYP)', href: '/en/clinical/calculators' },
      { label: 'Clinical Scales', href: '/en/clinical/scales' },
      { label: 'Emergency Psychiatry Protocols', href: '/en/clinical/emergency' }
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
    relatedTr: [{ label: `${MEDICATIONS_DATA.length} İlaç Monografı`, href: '/klinik/tedaviler' }, { label: '3D İlaç Etkileşim Ağı', href: '/deneysel/ilac-etkilesimi' }],
    relatedEn: [{ label: `${MEDICATIONS_DATA.length} Drug Monographs`, href: '/en/clinical/medications' }, { label: '3D Drug Interaction Network', href: '/en/experimental/drug-interactions' }]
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
    relatedTr: [{ label: 'Klinik Ölçekler', href: '/klinik/olcekler' }, { label: 'Acil Psikiyatri', href: '/klinik/acil' }],
    relatedEn: [{ label: 'Clinical Scales', href: '/en/clinical/scales' }, { label: 'Emergency Psychiatry', href: '/en/clinical/emergency' }]
  },
  {
    routeBase: { portal: 'professional', section: 'scales' },
    cluster: 'clinical_scales_hub',
    audience: 'clinician',
    intent: 'clinical_tool_usage',
    priority: '0.9',
    changefreq: 'weekly',
    h1Tr: 'Klinik Psikiyatri Ölçekleri (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND, ASEX)',
    h1En: 'Clinical Psychiatry Rating Scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND, ASEX)',
    leadTr: `${activeScales.length} valide edilmiş interaktif klinik ölçek (otomatik puanlama ve kesme değeri yorumu) ile ${disabledScales.length} telifli/referans ölçeğin klinik kullanım özeti.`,
    leadEn: `${activeScales.length} validated interactive psychiatric rating scales with automated scoring and cutoffs, alongside structured clinical reference summaries for ${disabledScales.length} additional instruments.`,
    bulletsTr: activeScales.map(s => `${s.code} — ${s.name}`),
    bulletsEn: activeScales.map(s => `${s.code} — ${ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name}`),
    relatedTr: activeScales.map(s => ({ label: `${s.code} — ${s.name}`, href: `/klinik/olcekler/${s.id}` })),
    relatedEn: activeScales.map(s => ({ label: `${s.code} — ${ENGLISH_SCALE_TITLES[s.id] || s.name}`, href: `/en/clinical/scales/${s.id}` }))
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
    relatedTr: DISORDERS_DATA.slice(0, 8).map(d => ({ label: d.name, href: `/klinik/tanilar/${d.id}` })),
    relatedEn: DISORDERS_DATA.slice(0, 8).map(d => ({ label: ENGLISH_DISORDER_NAMES[d.id]?.name || d.name, href: `/en/clinical/disorders/${d.id}` }))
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
    relatedTr: MEDICATIONS_DATA.slice(0, 8).map(m => ({ label: m.genericName, href: `/klinik/tedaviler/${m.id}` })),
    relatedEn: MEDICATIONS_DATA.slice(0, 8).map(m => ({ label: ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName, href: `/en/clinical/medications/${m.id}` }))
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
    h1Tr: 'Uluslararası Psikiyatri Kılavuzları ve Literatür Matrisi',
    h1En: 'International Psychiatry Guidelines & Evidence Matrix',
    leadTr: 'CANMAT, APA, NICE, RANZCP, BAP, WHO, TPD ve Maudsley klinik uygulama kılavuzlarının karşılaştırmalı özet haritası.',
    leadEn: 'Comparative synthesis of CANMAT, APA, NICE, RANZCP, BAP, WHO, and Maudsley international psychiatric clinical practice guidelines.',
    bulletsTr: ['Depresyon, Bipolar, Şizofreni, Anksiyete, OKB, DEHB, TSSB ve Özel Popülasyon kılavuzları'],
    bulletsEn: ['Depression, Bipolar, Schizophrenia, Anxiety, OCD, ADHD, PTSD, and Special Populations guidelines'],
    relatedTr: [{ label: 'Psikiyatrik Tanılar', href: '/klinik/tanilar' }, { label: 'Psikotrop İlaçlar', href: '/klinik/tedaviler' }],
    relatedEn: [{ label: 'Psychiatric Disorders', href: '/en/clinical/disorders' }, { label: 'Psychotropic Medications', href: '/en/clinical/medications' }]
  },

  // 4. Psychodynamic Hub
  {
    routeBase: { portal: 'psychodynamic' },
    cluster: 'psychodynamic_hub',
    audience: 'both',
    intent: 'general_informational',
    priority: '0.85',
    changefreq: 'weekly',
    h1Tr: 'Psikodinamik İçgörüler ve Ego Savunma Mekanizmaları (20 Makale)',
    h1En: 'Psychodynamic Insights & Ego Defense Mechanisms (20 Readings)',
    leadTr: 'Bilinçdışı süreçler, bağlanma örüntüleri, bölme, yansıtma, yansıtmalı özdeşim, aktarım ve Winnicott/Freud/Klein/Jung temelli 20 klinik okuma.',
    leadEn: '20 accessible clinical readings examining unconscious patterns, attachment templates, ego defenses (splitting, projection, sublimation), and everyday transference.',
    bulletsTr: ['20 yapılandırılmış psikodinamik okuma · Savunma mekanizmaları, ilişkiler, ego ve gelişim'],
    bulletsEn: ['20 structured psychodynamic essays · Ego defenses, relationships, attachment, and insight'],
    relatedTr: [1, 2, 3, 4, 5].map(id => ({ label: PSYCHODYNAMIC_TITLES[id].title, href: `/psikodinamik/makale/${id}` })),
    relatedEn: [1, 2, 3, 4, 5].map(id => ({ label: ENGLISH_PSYCHODYNAMIC_ARTICLES[id].title, href: `/en/psychodynamic/article/${id}` }))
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
    relatedTr: ENGLISH_EXPERIMENTAL_META.slice(0, 5).map(e => ({ label: e.label, href: `/deneysel/${e.trSlug}` })),
    relatedEn: ENGLISH_EXPERIMENTAL_META.slice(0, 5).map(e => ({ label: e.label, href: `/en/experimental/${e.enSlug}` }))
  }
];

// 6. Active Patient Guide Conditions (15 complete TR <-> EN pairs)
for (const pair of ACTIVE_PATIENT_CONDITION_PAIRS) {
  const enGuide = ENGLISH_DISORDER_GUIDES[pair.guideKey];
  routeSpecs.push({
    routeBase: { portal: 'patient', targetId: pair.tr },
    cluster: 'patient_condition',
    audience: 'public',
    intent: 'patient_education',
    priority: '0.9',
    changefreq: 'monthly',
    h1Tr: `${enGuide.name} — Hasta ve Aile Rehberi`,
    h1En: enGuide.seoHeading,
    leadTr: `${pair.tr} belirtileri, tıbbi ayırıcı tanısı, psikoterapi ve ilaç tedavisi seçenekleri ile aileler için pratik yaklaşım rehberi.`,
    leadEn: enGuide.warmIntro,
    bulletsTr: ['Duygusal, bedensel ve zihinsel belirtiler', 'Kanıta dayalı terapi ve tıbbi tedavi seçenekleri', 'Aileler için iletişim rehberi ve hekime başvuru zamanı'],
    bulletsEn: enGuide.symptomsEmotions.slice(0, 3),
    relatedTr: [
      { label: 'Tüm Ruh Sağlığı Durumları', href: '/bireysel/hastaliklar' },
      { label: 'Psikoterapi Rehberi', href: '/bireysel/terapiler' },
      { label: 'Psikiyatri İlaçları SSS', href: '/bireysel/ilaclar-sss' }
    ],
    relatedEn: [
      { label: 'All Mental Health Conditions', href: '/en/everyone/conditions' },
      { label: 'Psychotherapy Guide', href: '/en/everyone/therapies' },
      { label: 'Medications FAQ', href: '/en/everyone/medications-faq' }
    ]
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

  const relTr: PrerenderLink[] = (sym.relatedSlugs || [])
    .map(slug => COMMON_SYMPTOMS_DATA.find(s => s.slug === slug))
    .filter((s): s is typeof sym => Boolean(s))
    .slice(0, 5)
    .map(s => ({ label: s.label, href: `/bireysel/belirtiler/${s.slug}` }));
  if (relTr.length < 3) {
    relTr.push({ label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' });
  }

  const relEn: PrerenderLink[] = (sym.relatedSlugs || [])
    .map(slug => COMMON_SYMPTOMS_DATA.find(s => s.slug === slug))
    .filter((s): s is typeof sym => Boolean(s))
    .slice(0, 5)
    .map(s => ({ label: getLocalizedSymptom(s, 'en').label, href: `/en/everyone/symptoms/${getSymptomEnSlug(s)}` }));
  if (relEn.length < 3) {
    relEn.push({ label: 'Symptoms & Psychiatry A–Z', href: '/en/everyone/symptoms' });
  }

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
    h1Tr: `${sym.label} (${sym.medicalTerm})`,
    h1En: `${localizedEn.label} (${sym.englishTerm})`,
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

// 8. All 20 Psychodynamic Articles
for (const trInsight of PSYCHODYNAMIC_INSIGHTS_TR) {
  const i = trInsight.id;
  const enArt = ENGLISH_PSYCHODYNAMIC_ARTICLES[i];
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
    relatedTr: [{ label: 'Tüm Psikodinamik İçgörüler (20)', href: '/psikodinamik' }],
    relatedEn: [{ label: 'All Psychodynamic Readings (20)', href: '/en/psychodynamic' }],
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
      ]
    }
  });
}

// 9. All 10 Experimental 3D Labs
for (const exp of ENGLISH_EXPERIMENTAL_META) {
  routeSpecs.push({
    routeBase: { portal: 'experimental', targetId: exp.trSlug },
    cluster: 'experimental_3d_lab',
    audience: 'both',
    intent: 'medical_student_education',
    priority: '0.75',
    changefreq: 'monthly',
    h1Tr: `Deneysel 3D: ${exp.label}`,
    h1En: `Experimental 3D: ${exp.label}`,
    leadTr: exp.seoDesc,
    leadEn: exp.caption,
    bulletsTr: [`Etkileşimli 3D nörobiyoloji ve psikofarmakoloji modeli (${exp.badge})`],
    bulletsEn: [`Interactive 3D neurobiology & pharmacology simulation (${exp.badge})`],
    relatedTr: [{ label: 'Tüm 3D Laboratuvarlar', href: '/deneysel' }, { label: 'Klinik Portal', href: '/klinik' }],
    relatedEn: [{ label: 'All 3D Laboratories', href: '/en/experimental' }, { label: 'Clinical Portal', href: '/en/clinical' }]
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
    relatedTr: [
      { label: `Tüm Psikiyatrik Tanılar (${DISORDERS_DATA.length})`, href: '/klinik/tanilar' },
      { label: 'Psikotrop İlaç Monografları', href: '/klinik/tedaviler' },
      { label: 'Klinik Kılavuzlar', href: '/klinik/kilavuzlar' }
    ],
    relatedEn: [
      { label: `All Psychiatric Disorders (${DISORDERS_DATA.length})`, href: '/en/clinical/disorders' },
      { label: 'Psychotropic Drug Monographs', href: '/en/clinical/medications' },
      { label: 'Clinical Guidelines', href: '/en/clinical/guidelines' }
    ],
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
      : `${enName} (${enClass}) clinical psychopharmacology monograph: starting dose ${locEn.startingDose}, target dose ${locEn.targetDose}, half-life ${locEn.halfLife}, CYP450 profile, adverse-effect management, and perinatal safety.`,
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
    relatedTr: [
      { label: `Tüm İlaç Monografları (${MEDICATIONS_DATA.length})`, href: '/klinik/tedaviler' },
      { label: 'QTc & CYP450 Hesaplayıcıları', href: '/klinik/tablolar' },
      { label: '3D İlaç Etkileşim Ağı', href: '/deneysel/ilac-etkilesimi' }
    ],
    relatedEn: [
      { label: `All Psychotropic Monographs (${MEDICATIONS_DATA.length})`, href: '/en/clinical/medications' },
      { label: 'QTc & CYP450 Calculators', href: '/en/clinical/calculators' },
      { label: '3D Drug Interaction Network', href: '/en/experimental/drug-interactions' }
    ],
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
    relatedTr: [{ label: 'Tüm Klinik Ölçekler', href: '/klinik/olcekler' }, { label: 'Klinik Değerlendirme (MSE)', href: '/klinik/degerlendirme' }],
    relatedEn: [{ label: 'All Clinical Scales', href: '/en/clinical/scales' }, { label: 'Clinical Assessment (MSE)', href: '/en/clinical/assessment' }]
  });
}

// 13. All 6 Emergency Topics
for (const e of EMERGENCY_TOPICS_DATA) {
  const enEm = ENGLISH_EMERGENCY_META[e.id];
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
    bulletsEn: ['Rapid medical/toxicologic differential, stabilization steps, and evidence-based acute management'],
    relatedTr: [{ label: 'Tüm Acil Psikiyatri Protokolleri', href: '/klinik/acil' }],
    relatedEn: [{ label: 'All Emergency Psychiatry Protocols', href: '/en/clinical/emergency' }]
  });
}

// 14. All 8 Special Areas
for (const sp of SPECIAL_AREAS_DATA) {
  const enSp = ENGLISH_SPECIAL_AREA_META[sp.id];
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
    leadEn: enSp?.desc || sp.summary,
    bulletsTr: (sp.corePrinciples || []).slice(0, 4),
    bulletsEn: ['Subspecialty clinical pearls, risk-benefit assessment, and safety monitoring'],
    relatedTr: [{ label: 'Tüm Özel Klinik Alanlar', href: '/klinik/ozel-alanlar' }],
    relatedEn: [{ label: 'All Special Populations', href: '/en/clinical/special-areas' }]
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

// Materialize remaining noIndex routes (disabled reference-only scales + draft patient guides) so server returns 200 + noindex, follow

for (const s of disabledScales) {
  for (const lang of ['tr', 'en'] as const) {
    const state: RouteState = { portal: 'professional', section: 'scales', targetId: s.id, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    const seo = getSeoMetadataForRoute(state);
    noIndexRoutesByPath[routePath] = {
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
      noIndex: true,
      priority: '0.0',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: `${s.code} — ${lang === 'en' ? ENGLISH_SCALE_TITLES[s.id] || s.name : s.name}`,
      lead: seo.description,
      bullets: [],
      relatedLinks: lang === 'en' ? [{ label: 'Validated Active Clinical Scales', href: '/en/clinical/scales' }] : [{ label: 'Valide Aktif Klinik Ölçekler', href: '/klinik/olcekler' }],
      breadcrumbs: seo.breadcrumbs || []
    };
  }
}

for (const draftKey of DRAFT_PATIENT_CONDITION_KEYS) {
  for (const lang of ['tr', 'en'] as const) {
    const state: RouteState = { portal: 'patient', targetId: draftKey, lang };
    const routePath = getRoutePath(state.portal, state.section, state.targetId, lang);
    if (noIndexRoutesByPath[routePath] || indexableRoutesByPath[routePath]) continue;
    const seo = getSeoMetadataForRoute(state);
    noIndexRoutesByPath[routePath] = {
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
      noIndex: true,
      priority: '0.0',
      changefreq: 'monthly',
      alternateUrls: seo.alternateUrls,
      h1: seo.title.replace(/\s*\|\s*TRPsikiyatri\s*$/i, ''),
      lead: seo.description,
      bullets: [],
      relatedLinks: lang === 'en' ? [{ label: 'Mental Health Conditions', href: '/en/everyone/conditions' }] : [{ label: 'Ruh Sağlığı Durumları', href: '/bireysel/hastaliklar' }],
      breadcrumbs: seo.breadcrumbs || []
    };
  }
}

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

// 2. Emit public/seo-routes.json (consumed by server.ts and build-cpanel.ts prerenderer)
const clusterCountsTr = trIndexableList.reduce<Record<string, number>>((acc, route) => {
  acc[route.cluster] = (acc[route.cluster] || 0) + 1;
  return acc;
}, {});

const seoRoutesPayload = {
  generatedAt: TODAY,
  primaryDomain: PRIMARY_DOMAIN,
  counts: {
    indexableTotal: allIndexableRoutes.length,
    indexableTr: trIndexableList.length,
    indexableEn: enIndexableList.length,
    noIndexTotal: Object.keys(noIndexRoutesByPath).length,
    disorders: clusterCountsTr.clinical_disorder || 0,
    medications: clusterCountsTr.clinical_medication || 0,
    symptoms: (clusterCountsTr.pillar_psychiatry || 0) + (clusterCountsTr.psychiatry_az || 0),
    activeScales: clusterCountsTr.clinical_scale || 0,
    disabledScales: Object.values(noIndexRoutesByPath).filter(
      r => r.lang === 'tr' && r.cluster === 'disabled_scale_reference'
    ).length,
    patientConditionsActive: clusterCountsTr.patient_condition || 0,
    emergencies: clusterCountsTr.clinical_emergency || 0,
    specialAreas: clusterCountsTr.clinical_special_area || 0,
    psychodynamicArticles: clusterCountsTr.psychodynamic_article || 0,
    experimental3DLabs: clusterCountsTr.experimental_3d_lab || 0
  },
  routes: indexableRoutesByPath,
  noIndexRoutes: noIndexRoutesByPath
};
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'seo-routes.json'), JSON.stringify(seoRoutesPayload), 'utf-8');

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
- Editor / Founder: Dr. Mehmet Doğuş Sönmez (Psychiatrist & Psychotherapist)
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
${approvedRouteMarkdown('/kaynaklar')}
${approvedRouteMarkdown('/arastirmalar', `Araştırmalar & Bilimsel Yenilikler Merkezi (${RESEARCH_STUDIES_DATA.length} Çalışma)`)}
${approvedRouteMarkdown('/deneysel', `Deneysel 3D Nörobiyoloji Laboratuvarı (${counts.experimental3DLabs})`)}
${approvedRouteMarkdown('/psikodinamik', `Psikodinamik İçgörüler (${counts.psychodynamicArticles} Makale)`)}
${approvedRouteMarkdown('/hakkinda')}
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
${approvedRouteMarkdown('/en/resources')}
${approvedRouteMarkdown('/en/research', `Research & Scientific Innovation Hub (${RESEARCH_STUDIES_DATA.length} Entries)`)}
${approvedRouteMarkdown('/en/experimental', `Experimental 3D Neurobiology Lab (${counts.experimental3DLabs})`)}
${approvedRouteMarkdown('/en/psychodynamic', `Psychodynamic Insights (${counts.psychodynamicArticles} Articles)`)}
${approvedRouteMarkdown('/en/about')}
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

> Directory Scope: This file is an expanded bilingual route directory listing all ${counts.indexableTotal} approved indexable routes (${counts.indexableTr} Turkish + ${counts.indexableEn} English) derived from the canonical route registry. Full clinical sections, diagnostic criteria tables, pharmacological warnings, and peer-reviewed citations are published inside each linked HTML page and are not reproduced in full text here. Draft guides and non-scoring scales are excluded.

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
    reason: r.cluster === 'disabled_scale_reference' ? 'scoringEnabled === false (reference-only / licensed scale)' : 'isDraft === true (editorial draft placeholder)'
  }))
};
fs.writeFileSync(path.resolve(ROOT_DIR, 'SEO_CONTENT_MAP.json'), JSON.stringify(contentMapPayload, null, 2), 'utf-8');

console.log(
  `[SEO Generator] Built bilingual sitemaps (${trIndexableList.length} TR + ${enIndexableList.length} EN = ${allIndexableRoutes.length} indexable URLs; ${Object.keys(noIndexRoutesByPath).length} noindex routes excluded), seo-routes.json, llms.txt, llms-full.txt, SEO_KEYWORD_REGISTRY.json (${semanticSummary.categoriesCovered}/15 categories, ${semanticSummary.entityKeywordEntries} entities, ${semanticSummary.uniqueMappedQueries} unique queries, ${semanticSummary.duplicatesRemoved} duplicates removed), search-index-tr/en.json, and SEO_CONTENT_MAP.json.`
);
