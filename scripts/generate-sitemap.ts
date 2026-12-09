// scripts/generate-sitemap.ts
// Single-source-of-truth bilingual SEO generator:
// Emits sitemap.xml, sitemap-tr.xml, sitemap-en.xml, sitemap-trpsikiyatri.xml,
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
  ENGLISH_EXPERIMENTAL_META,
  ENGLISH_DISORDER_GUIDES,
  ENGLISH_DISORDER_NAMES,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_SCALE_TITLES,
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  ENGLISH_EMERGENCY_META,
  ENGLISH_SPECIAL_AREA_META
} from '../src/i18n/enContentMap';
import { getLocalizedSymptom, getSymptomEnSlug } from '../src/i18n/enSymptomsData';
import {
  CORE_SEO_KEYWORD_CLUSTERS,
  CONVERSATIONAL_QUERY_MAPPINGS,
  INTERNAL_SEARCH_SYNONYM_MAP
} from '../src/i18n/seoKeywordRegistry';
import {
  ACTIVE_PATIENT_CONDITION_PAIRS,
  DRAFT_PATIENT_CONDITION_KEYS,
  PSYCHODYNAMIC_TITLES,
  RouteState,
  getRoutePath,
  getSeoMetadataForRoute
} from '../src/utils/seoConfig';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');

const rawDomain = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const PRIMARY_DOMAIN = /^https?:\/\/[^/\s]+\.[^/\s]+/i.test(rawDomain) ? rawDomain : 'https://psikiyatri.io';
const SECONDARY_DOMAIN = 'https://trpsikiyatri.com';
const TODAY = new Date().toISOString().split('T')[0];

interface PrerenderLink {
  label: string;
  href: string;
}

export interface SerializedSeoRoute {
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
    leadTr: `TRPsikiyatri (psikiyatri.io), Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız, hekim liderliğinde bilimsel ve eğitici psikiyatri platformudur. ${DISORDERS_DATA.length} tanı rehberi, ${MEDICATIONS_DATA.length} psikotrop ilaç monografı, ${COMMON_SYMPTOMS_DATA.length} Psikiyatri A–Z kavramı ve klinik araçlar sunar.`,
    leadEn: `TRPsikiyatri (psikiyatri.io) is an independent, physician-led bilingual scientific psychiatry and psychopharmacology platform curated by Dr. Mehmet Doğuş Sönmez and TRPsych Labs, featuring ${DISORDERS_DATA.length} diagnostic guides, ${MEDICATIONS_DATA.length} medication monographs, ${COMMON_SYMPTOMS_DATA.length} Psychiatry A–Z concepts, and validated clinical tools.`,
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
      'Bağımsız bilimsel yayın ve eğitim girişimi (kamu kurumu veya üniversite bağlılığı iddiası taşımaz)',
      'Ekosistem alan adları: psikiyatri.io (ana kanonik alan), trpsikiyatri.com, trpsikiyatri.org ve trpsikiyatri.online',
      'DSM-5-TR, ICD-11, Maudsley, Stahl, APA, CANMAT, NICE ve TPD kaynaklarıyla uyumlu içerik politikası'
    ],
    bulletsEn: [
      'Independent physician-led scientific and educational platform (not a government or university authority)',
      'Domain ecosystem under TRPsych Labs: psikiyatri.io (primary canonical domain), trpsikiyatri.com, trpsikiyatri.org, trpsikiyatri.online',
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
    relatedTr: [{ label: 'Hakkında · TRPsych Labs', href: '/hakkinda' }, { label: 'Acil Destek Hatları', href: '/bireysel/acil-durumlar' }],
    relatedEn: [{ label: 'About · TRPsych Labs', href: '/en/about' }, { label: 'Crisis Support Helplines', href: '/en/everyone/emergency' }]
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
    relatedTr: [{ label: '99 Psikotrop İlaç Monografı (Klinik)', href: '/klinik/tedaviler' }, { label: 'Doğrular ve Yanlışlar', href: '/bireysel/yaklasimlar-ve-bilgiler' }],
    relatedEn: [{ label: '99 Psychotropic Drug Monographs (Clinical)', href: '/en/clinical/medications' }, { label: 'Mental Health Facts & Myths', href: '/en/everyone/facts-myths' }]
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
    h1Tr: 'Acil Durumlar ve 7/24 Kriz Destek Hatları (112, 182 MHRS, 115 YEDAM)',
    h1En: 'Crisis Support & 24/7 Mental Health Emergency Helplines (988, 112, 999)',
    leadTr: 'Kendine veya başkasına zarar verme riski, akut psikoz veya şiddetli kriz anlarında acil başvuru adımları ve resmi destek hatları.',
    leadEn: 'Immediate safety steps during acute psychiatric emergencies alongside international and Turkish 24/7 crisis support numbers.',
    bulletsTr: ['112 Acil Çağrı Merkezi · 182 MHRS · 115 YEDAM (Yeşilay Danışmanlık Merkezi)'],
    bulletsEn: ['988 Suicide & Crisis Lifeline (US/Canada) · 112 (EU/Turkey) · 999 / NHS 111 (UK)'],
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
      { label: 'Psikiyatrik Tanılar (76)', href: '/klinik/tanilar' },
      { label: 'İlaç Monografları (99)', href: '/klinik/tedaviler' },
      { label: 'Klinik Hesaplayıcılar (QTc/CYP)', href: '/klinik/tablolar' },
      { label: 'Klinik Ölçekler', href: '/klinik/olcekler' },
      { label: 'Acil Psikiyatri Protokolleri', href: '/klinik/acil' }
    ],
    relatedEn: [
      { label: 'Psychiatric Disorders (76)', href: '/en/clinical/disorders' },
      { label: 'Psychotropic Monographs (99)', href: '/en/clinical/medications' },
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
    relatedTr: [{ label: '99 İlaç Monografı', href: '/klinik/tedaviler' }, { label: '3D İlaç Etkileşim Ağı', href: '/deneysel/ilac-etkilesimi' }],
    relatedEn: [{ label: '99 Drug Monographs', href: '/en/clinical/medications' }, { label: '3D Drug Interaction Network', href: '/en/experimental/drug-interactions' }]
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
    relatedEn: relEn
  });
}

// 8. All 20 Psychodynamic Articles
for (let i = 1; i <= 20; i++) {
  const trArt = PSYCHODYNAMIC_TITLES[i];
  const enArt = ENGLISH_PSYCHODYNAMIC_ARTICLES[i];
  routeSpecs.push({
    routeBase: { portal: 'psychodynamic', targetId: String(i) },
    cluster: 'psychodynamic_article',
    audience: 'both',
    intent: 'general_informational',
    priority: '0.7',
    changefreq: 'monthly',
    h1Tr: `#${i} ${trArt.title}`,
    h1En: `#${i} ${enArt.title}`,
    leadTr: trArt.summary,
    leadEn: enArt.summary,
    bulletsTr: [`Temel kavram: ${trArt.concept}`],
    bulletsEn: [`Core concept: ${enArt.concept}`, enArt.practicalInsight],
    relatedTr: [{ label: 'Tüm Psikodinamik İçgörüler (20)', href: '/psikodinamik' }],
    relatedEn: [{ label: 'All Psychodynamic Readings (20)', href: '/en/psychodynamic' }]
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

// 10. All 76 Clinical Disorders
for (const d of DISORDERS_DATA) {
  const enMeta = ENGLISH_DISORDER_NAMES[d.id];
  const enName = enMeta?.name || d.name;
  const enCat = enMeta?.category || 'Clinical Psychiatry';
  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'disorders', targetId: d.id },
    cluster: 'clinical_disorder',
    audience: 'clinician',
    intent: 'physician_clinical_reference',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: `${d.name} (${d.dsmCode}${d.icd11Code ? ` / ${d.icd11Code}` : ''})`,
    h1En: `${enName} (${d.dsmCode}${d.icd11Code ? ` / ${d.icd11Code}` : ''})`,
    leadTr: d.summary,
    leadEn: `${enName} (${enCat}): structured DSM-5-TR (${d.dsmCode}) and ICD-11 (${d.icd11Code || 'See criteria'}) diagnostic reference, differential diagnosis, and evidence-based first-line treatment pathways.`,
    bulletsTr: [
      `Kategori: ${d.category}`,
      ...(d.coreCriteria || []).slice(0, 3)
    ],
    bulletsEn: [
      `Category: ${enCat}`,
      `DSM-5-TR Code: ${d.dsmCode}${d.icd11Code ? ` · ICD-11: ${d.icd11Code}` : ''}`,
      'Includes differential diagnosis, red flags, and evidence-based first-line treatment guidance'
    ],
    relatedTr: [
      { label: 'Tüm Psikiyatrik Tanılar (76)', href: '/klinik/tanilar' },
      { label: 'Psikotrop İlaç Monografları', href: '/klinik/tedaviler' },
      { label: 'Klinik Kılavuzlar', href: '/klinik/kilavuzlar' }
    ],
    relatedEn: [
      { label: 'All Psychiatric Disorders (76)', href: '/en/clinical/disorders' },
      { label: 'Psychotropic Drug Monographs', href: '/en/clinical/medications' },
      { label: 'Clinical Guidelines', href: '/en/clinical/guidelines' }
    ]
  });
}

// 11. All 99 Clinical Medications
for (const m of MEDICATIONS_DATA) {
  const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
  const enClass = ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'treatments', targetId: m.id },
    cluster: 'clinical_medication',
    audience: 'clinician',
    intent: 'medication_information',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: `${m.genericName} (${m.drugClass})`,
    h1En: `${enName} (${enClass})`,
    leadTr: `${m.genericName} (${m.brandNamesTR.slice(0, 4).join(', ')}): ${m.drugClass}. Başlangıç dozu: ${m.startingDose}; hedef doz: ${m.targetDose}; yarı ömür: ${m.halfLife}.`,
    leadEn: `${enName} (${enClass}) clinical psychopharmacology monograph: starting dose ${m.startingDose}, target dose ${m.targetDose}, half-life ${m.halfLife}, CYP450 profile, adverse-effect management, and perinatal safety.`,
    bulletsTr: [
      `Sınıf: ${m.drugClass}`,
      `Başlangıç / Hedef Doz: ${m.startingDose} → ${m.targetDose}`,
      `Yarı Ömür: ${m.halfLife}`,
      ...(m.blackBoxWarnings && m.blackBoxWarnings.length > 0 ? [`Önemli Güvenlik Uyarısı: ${m.blackBoxWarnings[0]}`] : [])
    ],
    bulletsEn: [
      `Drug Class: ${enClass}`,
      `Starting / Target Dose: ${m.startingDose} → ${m.targetDose}`,
      `Half-Life: ${m.halfLife}`,
      `Local Brand Names (TR): ${m.brandNamesTR.slice(0, 4).join(', ')}`
    ],
    relatedTr: [
      { label: 'Tüm İlaç Monografları (99)', href: '/klinik/tedaviler' },
      { label: 'QTc & CYP450 Hesaplayıcıları', href: '/klinik/tablolar' },
      { label: '3D İlaç Etkileşim Ağı', href: '/deneysel/ilac-etkilesimi' }
    ],
    relatedEn: [
      { label: 'All Psychotropic Monographs (99)', href: '/en/clinical/medications' },
      { label: 'QTc & CYP450 Calculators', href: '/en/clinical/calculators' },
      { label: '3D Drug Interaction Network', href: '/en/experimental/drug-interactions' }
    ]
  });
}

// 12. Validated Active Interactive Scales ONLY (7 indexable TR <-> EN pairs)
for (const s of activeScales) {
  const enName = ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name;
  routeSpecs.push({
    routeBase: { portal: 'professional', section: 'scales', targetId: s.id },
    cluster: 'clinical_scale',
    audience: 'clinician',
    intent: 'clinical_tool_usage',
    priority: '0.85',
    changefreq: 'monthly',
    h1Tr: `${s.code} — ${s.name}`,
    h1En: `${s.code} — ${enName}`,
    leadTr: s.description,
    leadEn: `${enName} (${s.code}): validated clinical psychiatric rating scale with structured items, cutoff thresholds, and interpretation guidance.`,
    bulletsTr: [
      `Hedef alan: ${s.targetCondition}`,
      `Değerlendirme süresi: ${s.timeframe}`,
      `Madde sayısı: ${s.questions.length}`
    ],
    bulletsEn: [
      `Scale Code: ${s.code}`,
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

// Materialize all indexable TR + EN route entries
const indexableRoutesByPath: Record<string, SerializedSeoRoute> = {};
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
      noIndex: Boolean(seo.noIndex),
      priority: spec.priority,
      changefreq: spec.changefreq,
      alternateUrls: seo.alternateUrls,
      h1,
      lead: lang === 'en' ? spec.leadEn : spec.leadTr,
      bullets: lang === 'en' ? spec.bulletsEn : spec.bulletsTr,
      relatedLinks: lang === 'en' ? spec.relatedEn : spec.relatedTr,
      breadcrumbs: seo.breadcrumbs || [],
      jsonLd: seo.jsonLd
    };

    if (!entry.noIndex) {
      indexableRoutesByPath[routePath] = entry;
      if (lang === 'tr') trIndexableList.push(entry);
      else enIndexableList.push(entry);
    }
  }
}

// Materialize noIndex routes (disabled reference-only scales + draft patient guides) so server returns 200 + noindex, follow
const noIndexRoutesByPath: Record<string, SerializedSeoRoute> = {};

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
    const imageTag = isHub
      ? `\n    <image:image>\n      <image:loc>${escXml(domain)}/og-cover.jpg</image:loc>\n      <image:title>${escXml(r.title)}</image:title>\n    </image:image>`
      : '';
    return `  <url>
    <loc>${loc}</loc>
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

// 1. Emit Sitemaps
const allIndexableRoutes = [...trIndexableList, ...enIndexableList];
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap.xml'), buildXmlSitemap(allIndexableRoutes, PRIMARY_DOMAIN), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap-tr.xml'), buildXmlSitemap(trIndexableList, PRIMARY_DOMAIN), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap-en.xml'), buildXmlSitemap(enIndexableList, PRIMARY_DOMAIN), 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap-trpsikiyatri.xml'), buildXmlSitemap(allIndexableRoutes, SECONDARY_DOMAIN), 'utf-8');

// 2. Emit public/seo-routes.json (consumed by server.ts and build-cpanel.ts prerenderer)
const seoRoutesPayload = {
  generatedAt: TODAY,
  primaryDomain: PRIMARY_DOMAIN,
  counts: {
    indexableTotal: allIndexableRoutes.length,
    indexableTr: trIndexableList.length,
    indexableEn: enIndexableList.length,
    noIndexTotal: Object.keys(noIndexRoutesByPath).length,
    disorders: DISORDERS_DATA.length,
    medications: MEDICATIONS_DATA.length,
    symptoms: COMMON_SYMPTOMS_DATA.length,
    activeScales: activeScales.length,
    disabledScales: disabledScales.length,
    patientConditionsActive: ACTIVE_PATIENT_CONDITION_PAIRS.length,
    emergencies: EMERGENCY_TOPICS_DATA.length,
    specialAreas: SPECIAL_AREAS_DATA.length,
    psychodynamicArticles: 20,
    experimental3DLabs: ENGLISH_EXPERIMENTAL_META.length
  },
  routes: indexableRoutesByPath,
  noIndexRoutes: noIndexRoutesByPath
};
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'seo-routes.json'), JSON.stringify(seoRoutesPayload), 'utf-8');

// 3. Emit Bilingual public/llms.txt & public/llms-full.txt
const llmsTxt = `# TRPsikiyatri (psikiyatri.io) — Bilingual Scientific Psychiatry & Psychopharmacology Reference

> TRPsikiyatri (primary canonical domain: ${PRIMARY_DOMAIN}) is an independent, physician-led bilingual (Turkish and English) scientific psychiatry, mental health, and psychopharmacology knowledge platform curated by Psychiatrist & Psychotherapist Dr. Mehmet Doğuş Sönmez and TRPsych Labs.
> Educational & clinical decision-support reference only: TRPsikiyatri does not diagnose individuals, prescribe medications, offer telehealth/appointments, or replace emergency medical evaluation. Not affiliated with any government or university authority.

## Core Identity & Ecosystem
- Brand: TRPsikiyatri (alternate names: TR Psikiyatri, psikiyatri.io, TRPsych Labs)
- Editor / Founder: Dr. Mehmet Doğuş Sönmez (Psychiatrist & Psychotherapist)
- Languages: Turkish (default: /) and English (/en) with reciprocal hreflang
- Official Domains: psikiyatri.io, trpsikiyatri.com, trpsikiyatri.org, trpsikiyatri.online
- Evidence Frameworks: DSM-5-TR, ICD-11, Maudsley Prescribing Guidelines, Stahl's Essential Psychopharmacology, APA, CANMAT, NICE, WHO, and Psychiatric Association of Turkey (TPD)

## Primary Pillar Pages (Turkish & English)
- [TRPsikiyatri Ana Sayfa (TR)](${PRIMARY_DOMAIN}/)
- [TRPsikiyatri Home (EN)](${PRIMARY_DOMAIN}/en)
- [Psikiyatri nedir?](${PRIMARY_DOMAIN}/bireysel/belirtiler/psikiyatri-nedir) | [What Is Psychiatry?](${PRIMARY_DOMAIN}/en/everyone/symptoms/what-is-psychiatry)
- [Psikiyatrist nedir?](${PRIMARY_DOMAIN}/bireysel/belirtiler/psikiyatrist-nedir) | [What Is a Psychiatrist?](${PRIMARY_DOMAIN}/en/everyone/symptoms/what-is-a-psychiatrist)
- [Psikiyatrist ve psikolog farkı](${PRIMARY_DOMAIN}/bireysel/belirtiler/psikiyatrist-psikolog-farki) | [Psychiatrist vs. Psychologist](${PRIMARY_DOMAIN}/en/everyone/symptoms/psychiatrist-vs-psychologist)
- [Psikiyatri neye bakar?](${PRIMARY_DOMAIN}/bireysel/belirtiler/psikiyatri-neye-bakar) | [What Does Psychiatry Treat?](${PRIMARY_DOMAIN}/en/everyone/symptoms/what-does-psychiatry-treat)

## Major Portals & Trust Pages
- [Herkes İçin Psikiyatri (TR)](${PRIMARY_DOMAIN}/bireysel) | [Psychiatry for Everyone (EN)](${PRIMARY_DOMAIN}/en/everyone)
- [Belirtiler & Psikiyatri A–Z (${COMMON_SYMPTOMS_DATA.length} Kavram)](${PRIMARY_DOMAIN}/bireysel/belirtiler) | [Symptoms & Psychiatry A–Z (${COMMON_SYMPTOMS_DATA.length} Concepts)](${PRIMARY_DOMAIN}/en/everyone/symptoms)
- [Klinik Portal (TR)](${PRIMARY_DOMAIN}/klinik) | [Clinical Portal (EN)](${PRIMARY_DOMAIN}/en/clinical)
- [${DISORDERS_DATA.length} Psikiyatrik Tanı Rehberi (DSM-5-TR / ICD-11)](${PRIMARY_DOMAIN}/klinik/tanilar) | [${DISORDERS_DATA.length} Psychiatric Disorders (EN)](${PRIMARY_DOMAIN}/en/clinical/disorders)
- [${MEDICATIONS_DATA.length} Psikotrop İlaç Monografı](${PRIMARY_DOMAIN}/klinik/tedaviler) | [${MEDICATIONS_DATA.length} Psychotropic Monographs (EN)](${PRIMARY_DOMAIN}/en/clinical/medications)
- [Klinik Hesaplayıcılar (QTc, CrCl, CYP450)](${PRIMARY_DOMAIN}/klinik/tablolar) | [Clinical Calculators (EN)](${PRIMARY_DOMAIN}/en/clinical/calculators)
- [Valide Klinik Ölçekler (${activeScales.length} İnteraktif)](${PRIMARY_DOMAIN}/klinik/olcekler) | [Validated Clinical Scales (EN)](${PRIMARY_DOMAIN}/en/clinical/scales)
- [Acil Psikiyatri Protokolleri (${EMERGENCY_TOPICS_DATA.length})](${PRIMARY_DOMAIN}/klinik/acil) | [Emergency Psychiatry Protocols (EN)](${PRIMARY_DOMAIN}/en/clinical/emergency)
- [Özel Klinik Alanlar (${SPECIAL_AREAS_DATA.length})](${PRIMARY_DOMAIN}/klinik/ozel-alanlar) | [Special Populations & CLP (EN)](${PRIMARY_DOMAIN}/en/clinical/special-areas)
- [Klinik Kaynaklar Merkezi](${PRIMARY_DOMAIN}/kaynaklar) | [Clinical Resources Center (EN)](${PRIMARY_DOMAIN}/en/resources)
- [Deneysel 3D Nörobiyoloji Laboratuvarı (${ENGLISH_EXPERIMENTAL_META.length})](${PRIMARY_DOMAIN}/deneysel) | [Experimental 3D Lab (EN)](${PRIMARY_DOMAIN}/en/experimental)
- [Psikodinamik İçgörüler (20 Makale)](${PRIMARY_DOMAIN}/psikodinamik) | [Psychodynamic Insights (EN)](${PRIMARY_DOMAIN}/en/psychodynamic)
- [Hakkında · TRPsych Labs](${PRIMARY_DOMAIN}/hakkinda) | [About · TRPsych Labs (EN)](${PRIMARY_DOMAIN}/en/about)
- [İletişim & Editöryal Geri Bildirim](${PRIMARY_DOMAIN}/iletisim) | [Contact & Editorial Feedback (EN)](${PRIMARY_DOMAIN}/en/contact)

## Emergency & Crisis Notice
- [Acil Durumlar & Kriz Hatları (TR)](${PRIMARY_DOMAIN}/bireysel/acil-durumlar) | [Crisis Support Helplines (EN)](${PRIMARY_DOMAIN}/en/everyone/emergency)
- Turkey: 112 Emergency, 182 MHRS, 115 YEDAM
- International: 988 (US/Canada), 112 (EU), 999 / NHS 111 (UK)

## Full Structured Index
- [llms-full.txt](${PRIMARY_DOMAIN}/llms-full.txt)
- [Primary Bilingual Sitemap](${PRIMARY_DOMAIN}/sitemap.xml)
`;

const llmsFullTxt = `${llmsTxt}
---

## Extended Machine-Readable Catalog (${allIndexableRoutes.length} Indexable Routes: ${trIndexableList.length} TR + ${enIndexableList.length} EN)
> Scope: Complete bilingual directory of published patient guides, clinical protocols, validated interactive rating scales, DSM-5-TR/ICD-11 disorders, psychotropic monographs, 3D simulations, psychodynamic essays, and Psychiatry A–Z terms.

## Active Patient & Family Condition Guides (${ACTIVE_PATIENT_CONDITION_PAIRS.length} Bilingual Pairs)
${ACTIVE_PATIENT_CONDITION_PAIRS.map(p => `- TR: ${PRIMARY_DOMAIN}/bireysel/hastalik/${p.tr} | EN: ${PRIMARY_DOMAIN}/en/everyone/condition/${p.en} (${ENGLISH_DISORDER_GUIDES[p.guideKey].name})`).join('\n')}

## Emergency Psychiatry Protocols (${EMERGENCY_TOPICS_DATA.length} Bilingual Pairs)
${EMERGENCY_TOPICS_DATA.map(e => `- ${e.title} / ${ENGLISH_EMERGENCY_META[e.id]?.title || e.title}: ${PRIMARY_DOMAIN}/klinik/acil/${e.id} | ${PRIMARY_DOMAIN}/en/clinical/emergency/${e.id}`).join('\n')}

## Special Populations & CLP Guides (${SPECIAL_AREAS_DATA.length} Bilingual Pairs)
${SPECIAL_AREAS_DATA.map(sp => `- ${sp.title} / ${ENGLISH_SPECIAL_AREA_META[sp.id]?.title || sp.title}: ${PRIMARY_DOMAIN}/klinik/ozel-alanlar/${sp.id} | ${PRIMARY_DOMAIN}/en/clinical/special-areas/${sp.id}`).join('\n')}

## Validated Interactive Clinical Scales (${activeScales.length} Bilingual Pairs)
${activeScales.map(s => `- ${s.code}: ${PRIMARY_DOMAIN}/klinik/olcekler/${s.id} | ${PRIMARY_DOMAIN}/en/clinical/scales/${s.id} (${ENGLISH_SCALE_TITLES[s.id] || s.name})`).join('\n')}

## Experimental 3D Neurobiology & Psychopharmacology Labs (${ENGLISH_EXPERIMENTAL_META.length} Bilingual Pairs)
${ENGLISH_EXPERIMENTAL_META.map(exp => `- ${exp.label}: ${PRIMARY_DOMAIN}/deneysel/${exp.trSlug} | ${PRIMARY_DOMAIN}/en/experimental/${exp.enSlug}`).join('\n')}

## Clinical Disorder Guides (${DISORDERS_DATA.length} Bilingual Pairs)
${DISORDERS_DATA.map(d => `- ${d.name} (${d.dsmCode}): ${PRIMARY_DOMAIN}/klinik/tanilar/${d.id} | ${PRIMARY_DOMAIN}/en/clinical/disorders/${d.id}`).join('\n')}

## Psychotropic Medication Monographs (${MEDICATIONS_DATA.length} Bilingual Pairs)
${MEDICATIONS_DATA.map(m => `- ${m.genericName} (${m.drugClass}): ${PRIMARY_DOMAIN}/klinik/tedaviler/${m.id} | ${PRIMARY_DOMAIN}/en/clinical/medications/${m.id}`).join('\n')}

## Psychodynamic Insights (20 Bilingual Essays)
${Array.from({ length: 20 }, (_, idx) => idx + 1).map(id => `- #${id} ${PSYCHODYNAMIC_TITLES[id].title} / ${ENGLISH_PSYCHODYNAMIC_ARTICLES[id].title}: ${PRIMARY_DOMAIN}/psikodinamik/makale/${id} | ${PRIMARY_DOMAIN}/en/psychodynamic/article/${id}`).join('\n')}

## Psychiatry A–Z Concepts & Symptoms (${COMMON_SYMPTOMS_DATA.length} Bilingual Pairs)
${COMMON_SYMPTOMS_DATA.map(s => `- ${s.label} / ${s.englishTerm}: ${PRIMARY_DOMAIN}/bireysel/belirtiler/${s.slug} | ${PRIMARY_DOMAIN}/en/everyone/symptoms/${getSymptomEnSlug(s)}`).join('\n')}
`;

fs.writeFileSync(path.resolve(PUBLIC_DIR, 'llms.txt'), llmsTxt.trim() + '\n', 'utf-8');
fs.writeFileSync(path.resolve(PUBLIC_DIR, 'llms-full.txt'), llmsFullTxt.trim() + '\n', 'utf-8');

// 4. Emit Root Deliverable: SEO_KEYWORD_REGISTRY.json
const entityKeywords = [
  // Disorders (76 TR + 76 EN)
  ...DISORDERS_DATA.flatMap(d => {
    const enMeta = ENGLISH_DISORDER_NAMES[d.id];
    const enName = enMeta?.name || d.name;
    return [
      {
        id: `disorder-tr-${d.id}`,
        category: 'CLINICAL_DISORDER',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        canonicalUrl: `${PRIMARY_DOMAIN}/klinik/tanilar/${d.id}`,
        primaryKeyword: `${d.name.toLowerCase()} tanı kriterleri`,
        secondaryKeywords: [d.name, d.dsmCode, d.icd11Code || '', `${d.name} tedavisi`, `${d.name} DSM-5-TR`].filter(Boolean),
        synonyms: [d.category, enName],
        relatedEntities: [d.category, d.dsmCode]
      },
      {
        id: `disorder-en-${d.id}`,
        category: 'CLINICAL_DISORDER_EN',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'physician_clinical_reference',
        canonicalUrl: `${PRIMARY_DOMAIN}/en/clinical/disorders/${d.id}`,
        primaryKeyword: `${enName.toLowerCase()} DSM-5-TR criteria`,
        secondaryKeywords: [enName, `${enName} treatment guidelines`, d.dsmCode, d.icd11Code || ''].filter(Boolean),
        synonyms: [enMeta?.category || 'Psychiatry', d.name],
        relatedEntities: [enMeta?.category || 'Psychiatry', d.dsmCode]
      }
    ];
  }),
  // Medications (99 TR + 99 EN)
  ...MEDICATIONS_DATA.flatMap(m => {
    const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
    const enClass = ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
    return [
      {
        id: `med-tr-${m.id}`,
        category: 'MEDICATION_MONOGRAPH',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'medication_information',
        canonicalUrl: `${PRIMARY_DOMAIN}/klinik/tedaviler/${m.id}`,
        primaryKeyword: `${m.genericName.toLowerCase()} dozaj ve yan etkileri`,
        secondaryKeywords: [m.genericName, m.drugClass, ...m.brandNamesTR.slice(0, 4), `${m.genericName} CYP450`],
        synonyms: [enName, enClass],
        relatedEntities: [m.drugClass, ...m.indications.slice(0, 3)]
      },
      {
        id: `med-en-${m.id}`,
        category: 'MEDICATION_MONOGRAPH_EN',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'medication_information',
        canonicalUrl: `${PRIMARY_DOMAIN}/en/clinical/medications/${m.id}`,
        primaryKeyword: `${enName.toLowerCase()} dosing and pharmacology`,
        secondaryKeywords: [enName, enClass, `${enName} CYP450 interactions`, `${enName} side effects`],
        synonyms: [m.genericName, ...m.brandNamesTR.slice(0, 3)],
        relatedEntities: [enClass]
      }
    ];
  }),
  // Symptoms & Psychiatry A–Z (176 TR + 176 EN)
  ...COMMON_SYMPTOMS_DATA.flatMap(sym => {
    const enSlug = getSymptomEnSlug(sym);
    const locEn = getLocalizedSymptom(sym, 'en');
    return [
      {
        id: `az-tr-${sym.slug}`,
        category: 'PSYCHIATRY_AZ',
        language: 'tr',
        audience: 'both',
        searchIntent: 'patient_education',
        canonicalUrl: `${PRIMARY_DOMAIN}/bireysel/belirtiler/${sym.slug}`,
        primaryKeyword: sym.label.toLowerCase(),
        secondaryKeywords: [sym.medicalTerm, sym.englishTerm, sym.category],
        synonyms: sym.laySynonyms,
        naturalLanguageQuestions: (sym.faqs || []).map(f => f.q),
        relatedEntities: sym.relatedSlugs || []
      },
      {
        id: `az-en-${enSlug}`,
        category: 'PSYCHIATRY_AZ_EN',
        language: 'en',
        audience: 'both',
        searchIntent: 'patient_education',
        canonicalUrl: `${PRIMARY_DOMAIN}/en/everyone/symptoms/${enSlug}`,
        primaryKeyword: locEn.label.toLowerCase(),
        secondaryKeywords: [sym.englishTerm, sym.medicalTerm],
        synonyms: [sym.label],
        naturalLanguageQuestions: (locEn.faqs || []).map(f => f.q),
        relatedEntities: sym.relatedSlugs || []
      }
    ];
  }),
  // Validated Active Scales (7 TR + 7 EN)
  ...activeScales.flatMap(s => {
    const enName = ENGLISH_SCALE_TITLES[s.id] || s.name;
    return [
      {
        id: `scale-tr-${s.id}`,
        category: 'CLINICAL_SCALE',
        language: 'tr',
        audience: 'clinician',
        searchIntent: 'clinical_tool_usage',
        canonicalUrl: `${PRIMARY_DOMAIN}/klinik/olcekler/${s.id}`,
        primaryKeyword: `${s.code} ölçeği puanlama`,
        secondaryKeywords: [s.code, s.name, `${s.code} kesme değeri`, s.targetCondition],
        synonyms: [enName],
        relatedEntities: [s.targetCondition]
      },
      {
        id: `scale-en-${s.id}`,
        category: 'CLINICAL_SCALE_EN',
        language: 'en',
        audience: 'clinician',
        searchIntent: 'clinical_tool_usage',
        canonicalUrl: `${PRIMARY_DOMAIN}/en/clinical/scales/${s.id}`,
        primaryKeyword: `${s.code} psychiatric rating scale scoring`,
        secondaryKeywords: [s.code, enName, `${s.code} cutoffs`],
        synonyms: [s.name],
        relatedEntities: [s.code]
      }
    ];
  })
];

const keywordRegistryPayload = {
  generatedAt: TODAY,
  brand: {
    primaryName: 'TRPsikiyatri',
    canonicalDomain: PRIMARY_DOMAIN,
    developmentIdentity: 'TRPsych Labs',
    editor: 'Dr. Mehmet Doğuş Sönmez',
    legitimateAlternateNames: ['TR Psikiyatri', 'psikiyatri.io', 'trpsikiyatri.com', 'trpsikiyatri.org', 'trpsikiyatri.online', 'TRPsych Labs'],
    note: 'No search volumes, keyword difficulties, or external ranking figures are fabricated in this registry.'
  },
  summary: {
    coreStrategicClusters: CORE_SEO_KEYWORD_CLUSTERS.length,
    conversationalQueryGroups: CONVERSATIONAL_QUERY_MAPPINGS.length,
    entityKeywordEntries: entityKeywords.length,
    internalSearchSynonymKeys: Object.keys(INTERNAL_SEARCH_SYNONYM_MAP).length
  },
  coreStrategicClusters: CORE_SEO_KEYWORD_CLUSTERS.map(c => ({
    ...c,
    canonicalUrl: `${PRIMARY_DOMAIN}${c.canonicalPath === '/' ? '/' : c.canonicalPath}`
  })),
  conversationalQueryMappings: CONVERSATIONAL_QUERY_MAPPINGS,
  internalSearchOnlySynonymMap: {
    internalSearchOnly: true,
    note: 'Used exclusively inside QuickSearchModal for typo and shorthand tolerance; misspellings are never shown in public copy.',
    map: INTERNAL_SEARCH_SYNONYM_MAP
  },
  entityKeywords
};
fs.writeFileSync(path.resolve(ROOT_DIR, 'SEO_KEYWORD_REGISTRY.json'), JSON.stringify(keywordRegistryPayload, null, 2), 'utf-8');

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
  `[SEO Generator] Built bilingual sitemaps (${trIndexableList.length} TR + ${enIndexableList.length} EN = ${allIndexableRoutes.length} indexable URLs; ${Object.keys(noIndexRoutesByPath).length} noindex routes excluded), seo-routes.json, llms.txt, llms-full.txt, SEO_KEYWORD_REGISTRY.json, and SEO_CONTENT_MAP.json.`
);
