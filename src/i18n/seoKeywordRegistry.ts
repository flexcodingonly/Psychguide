// src/i18n/seoKeywordRegistry.ts
// Centralized bilingual SEO Keyword Intelligence Registry, Conversational Search Mapper & Internal Alias Normalizer
// Pure TypeScript module (safe for Node build scripts and browser client bundle)

export type SearchIntentType =
  | 'brand_navigation'
  | 'general_informational'
  | 'patient_education'
  | 'physician_clinical_reference'
  | 'medical_student_education'
  | 'academic_research'
  | 'medication_information'
  | 'clinical_tool_usage';

export type AudienceType = 'public' | 'clinician' | 'student_resident' | 'academic' | 'both';

export interface KeywordCluster {
  id: string;
  category: string;
  language: 'tr' | 'en';
  audience: AudienceType;
  searchIntent: SearchIntentType;
  canonicalPath: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  synonyms: string[];
  abbreviations?: string[];
  naturalLanguageQuestions: string[];
  relatedEntities: string[];
}

export interface ConversationalQueryMapping {
  id: string;
  language: 'tr' | 'en';
  expressions: string[];
  targetPortal: 'patient' | 'professional' | 'psychodynamic' | 'about' | 'contact' | 'experimental';
  targetSection?: 'tables' | 'assessment' | 'scales' | 'disorders' | 'treatments' | 'emergency' | 'special_areas' | 'references';
  targetId?: string;
  titleTr: string;
  titleEn: string;
  subtitleTr: string;
  subtitleEn: string;
  clinicalCautionTr: string;
  clinicalCautionEn: string;
  canonicalTr: string;
  canonicalEn: string;
}

/**
 * Internal-only search misspelling & shorthand normalization map.
 * Never displayed publicly; used strictly to help users who mistype brand or clinical terms in QuickSearchModal.
 */
export const INTERNAL_SEARCH_SYNONYM_MAP: Record<string, string[]> = {
  trpsikiyari: ['trpsikiyatri', 'psikiyatri'],
  trpsikiyatri: ['trpsikiyatri', 'psikiyatri', 'trpsych'],
  trpsikiyatr: ['trpsikiyatri', 'psikiyatri'],
  pskiyatri: ['psikiyatri', 'psikiyatrist'],
  psikiyatr: ['psikiyatrist', 'psikiyatri'],
  psikyatri: ['psikiyatri', 'psikiyatrist'],
  psikolog: ['psikiyatrist', 'psikoterapi', 'terapi'],
  depresyon: ['depresyon', 'mdd', 'anhedoni', 'major depresif'],
  anksiyete: ['anksiyete', 'kaygi', 'gad', 'yab', 'panik'],
  okb: ['okb', 'ocd', 'obsesyon', 'kompulsiyon', 'takinti'],
  dehb: ['dehb', 'adhd', 'dikkat eksikligi', 'metilfenidat', 'atomoksetin'],
  tssb: ['tssb', 'ptsd', 'travma', 'flashback', 'emdr'],
  bipolar: ['bipolar', 'mani', 'hipomani', 'lityum', 'valproat', 'lamotrijin'],
  sizofreni: ['sizofreni', 'psikoz', 'halusinasyon', 'hezeyan', 'sanri', 'klozapin'],
  uykusuzluk: ['uykusuzluk', 'insomni', 'uyku', 'melatonin'],
  qtc: ['qtc', 'bazett', 'fridericia', 'ekg', 'hesaplayici'],
  lityum: ['lityum', 'lithium', 'duygudurum', 'extrip', 'tdm'],
  ssri: ['ssri', 'sertralin', 'essitalopram', 'fluoksetin', 'paroksetin', 'fluvoksamin', 'antidepresan'],
  snri: ['snri', 'venlafaksin', 'duloksetin', 'desvenlafaksin', 'antidepresan'],
  bdt: ['bdt', 'cbt', 'bilissel davranisci terapi', 'psikoterapi'],
  ekt: ['ekt', 'ect', 'elektrokonvulsif', 'noromodulasyon'],
  tms: ['tms', 'rtms', 'transkraniyal', 'noromodulasyon'],
  nms: ['nms', 'noroleptik malign sendrom', 'acil'],
  dsm5: ['dsm-5-tr', 'dsm-5', 'tani kriterleri'],
  icd11: ['icd-11', 'tani kriterleri', 'siniflandirma'],
  adhd: ['dehb', 'adhd', 'dikkat eksikligi', 'executive', 'odaklanma'],
  otizm: ['otizm', 'autism', 'osb', 'asd', 'camouflaging', 'maskeleme'],
  autism: ['otizm', 'autism', 'asd', 'sensory', 'duyusal'],
  bpd: ['borderline', 'sinir kisilik', 'bpd', 'duygu duzenleme'],
  agorafobi: ['agorafobi', 'agoraphobia', 'kapali alan', 'kalabalik kaygisi'],
  parasomni: ['parasomni', 'uyurgezerlik', 'gece teroru', 'rem', 'kabus'],
  deprescribing: ['deprescribing', 'ilac azaltma', 'ilac kesme', 'tapering'],
  ruminasyon: ['ruminasyon', 'rumination', 'overthinking', 'asiri dusunme', 'kafam susmuyor'],
  ketiapin: ['ketiapin', 'quetiapine', 'seroquel', 'antipsikotik'],
  aripiprazol: ['aripiprazol', 'aripiprazole', 'abilify', 'antipsikotik'],
  risperidon: ['risperidon', 'risperidone', 'risperdal', 'antipsikotik'],
  lamotrijin: ['lamotrijin', 'lamotrigine', 'lamictal', 'bipolar'],
  karxt: ['karxt', 'xanomeline', 'ksanomelin', 'cobenfy', 'sizofreni'],
  zuranolon: ['zuranolon', 'zuranolone', 'zurzuvae', 'postpartum'],
  esketamin: ['esketamin', 'esketamine', 'spravato', 'ketamin', 'trd'],
  katatoni: ['katatoni', 'catatonia', 'lorazepam', 'bfcrs', 'malign katatoni'],
  deliryum: ['deliryum', 'delirium', 'akut konfuzyon', 'drsr98'],
  perinatal: ['perinatal', 'gebelik', 'emzirme', 'postpartum', 'lactmed', 'epds']
};

/**
 * Core Bilingual Keyword Pillars (15 TR Strategic Domains + Comprehensive EN International Architecture)
 */
export const CORE_SEO_KEYWORD_CLUSTERS: KeywordCluster[] = [
  // 1. BRAND (TR)
  {
    id: 'brand-tr',
    category: 'BRAND',
    language: 'tr',
    audience: 'both',
    searchIntent: 'brand_navigation',
    canonicalPath: '/',
    primaryKeyword: 'TRPsikiyatri',
    secondaryKeywords: ['TR Psikiyatri', 'psikiyatri.io', 'TRPsych Labs', 'TRPsikiyatri rehberi', 'TR psikiyatri platformu'],
    synonyms: ['Türkiye psikiyatri', 'Türkçe psikiyatri', 'Dr. Mehmet Doğuş Sönmez psikiyatri', 'trpsikiyatri.com', 'trpsikiyatri.org', 'trpsikiyatri.online'],
    naturalLanguageQuestions: ['TRPsikiyatri nedir?', 'TRPsych Labs nedir?'],
    relatedEntities: ['TRPsych Labs', 'Dr. Mehmet Doğuş Sönmez', 'psikiyatri.io']
  },
  // 2. GENERAL PSYCHIATRY (TR)
  {
    id: 'general-psychiatry-tr',
    category: 'GENERAL_PSYCHIATRY',
    language: 'tr',
    audience: 'public',
    searchIntent: 'general_informational',
    canonicalPath: '/bireysel/belirtiler/psikiyatri-nedir',
    primaryKeyword: 'psikiyatri nedir',
    secondaryKeywords: [
      'psikiyatri',
      'ruh sağlığı',
      'psikiyatri rehberi',
      'dijital psikiyatri',
      'bilimsel psikiyatri',
      'mental sağlık',
      'psikolojik sağlık',
      'ruhsal sağlık',
      'psikiyatri bilgi platformu',
      'psikiyatri bilgi merkezi',
      'online psikiyatri rehberi',
      'Türkçe psikiyatri kaynakları'
    ],
    synonyms: ['ruh sağlığı ve hastalıkları', 'bilimsel ruh sağlığı rehberi'],
    naturalLanguageQuestions: ['Psikiyatri nedir?', 'Psikiyatri ne ile ilgilenir?', 'Bilimsel psikiyatri rehberi nereden okunur?'],
    relatedEntities: ['psikiyatrist-nedir', 'psikiyatrist-psikolog-farki', 'psikiyatri-neye-bakar']
  },
  // 3. PSYCHIATRIST & MEDICAL SPECIALTY (TR)
  {
    id: 'psychiatrist-specialty-tr',
    category: 'PSYCHIATRIST_AND_SPECIALTY',
    language: 'tr',
    audience: 'public',
    searchIntent: 'general_informational',
    canonicalPath: '/bireysel/belirtiler/psikiyatrist-nedir',
    primaryKeyword: 'psikiyatrist nedir',
    secondaryKeywords: [
      'psikiyatrist',
      'psikiyatri doktoru',
      'psikiyatr',
      'psikiyatri hekimi',
      'psikiyatri uzmanı',
      'ruh sağlığı doktoru',
      'ruh sağlığı ve hastalıkları uzmanı',
      'psikiyatrist ne yapar',
      'psikiyatri muayenesi',
      'psikiyatrik değerlendirme'
    ],
    synonyms: ['psikiyatriye ne zaman gidilmeli', 'psikiyatri doktoru ne yapar'],
    naturalLanguageQuestions: [
      'Psikiyatrist nedir?',
      'Psikiyatrist ne yapar?',
      'Psikiyatriye ne zaman gidilmeli?',
      'Psikiyatri muayenesi nasıl yapılır?'
    ],
    relatedEntities: ['psikiyatri-nedir', 'psikiyatrist-psikolog-farki', 'psikiyatri-neye-bakar']
  },
  // 3b. PSYCHIATRIST VS PSYCHOLOGIST (TR)
  {
    id: 'psychiatrist-vs-psychologist-tr',
    category: 'PSYCHIATRIST_AND_SPECIALTY',
    language: 'tr',
    audience: 'public',
    searchIntent: 'general_informational',
    canonicalPath: '/bireysel/belirtiler/psikiyatrist-psikolog-farki',
    primaryKeyword: 'psikiyatrist ve psikolog farkı',
    secondaryKeywords: ['psikiyatri ve psikoloji arasındaki farklar', 'psikiyatrist mi psikolog mu', 'psikolog ilaç yazar mı'],
    synonyms: ['psikiyatri psikoloji farkı', 'psikoterapist kimdir'],
    naturalLanguageQuestions: ['Psikiyatrist ile psikolog arasındaki fark nedir?', 'Psikoloğa mı psikiyatriste mi gitmeliyim?'],
    relatedEntities: ['psikiyatrist-nedir', 'terapiler', 'psikiyatri-nedir']
  },
  // 3c. WHAT DOES PSYCHIATRY TREAT (TR)
  {
    id: 'psychiatry-scope-tr',
    category: 'PSYCHIATRIST_AND_SPECIALTY',
    language: 'tr',
    audience: 'public',
    searchIntent: 'general_informational',
    canonicalPath: '/bireysel/belirtiler/psikiyatri-neye-bakar',
    primaryKeyword: 'psikiyatri neye bakar',
    secondaryKeywords: ['psikiyatri bölümü', 'psikiyatri hangi hastalıklara bakar', 'ruh sağlığı bölümü'],
    synonyms: ['psikiyatri hastalıkları nelerdir', 'psikiyatri polikliniği'],
    naturalLanguageQuestions: ['Psikiyatri neye bakar?', 'Psikiyatri hangi hastalıklara bakar?'],
    relatedEntities: ['hastaliklar', 'psikiyatri-nedir', 'psikiyatrist-nedir']
  },
  // 4. PUBLIC MENTAL HEALTH (TR)
  {
    id: 'public-mental-health-tr',
    category: 'PUBLIC_MENTAL_HEALTH',
    language: 'tr',
    audience: 'public',
    searchIntent: 'patient_education',
    canonicalPath: '/bireysel',
    primaryKeyword: 'psikolojik hastalıklar',
    secondaryKeywords: [
      'psikiyatrik belirtiler',
      'ruhsal bozukluklar',
      'ruhsal hastalıklar',
      'psikolojik rahatsızlıklar',
      'psikiyatrik hastalıklar',
      'psikolojik belirtiler',
      'mental hastalıklar',
      'ruh sağlığı sorunları',
      'psikolojik destek',
      'psikiyatrik tedavi',
      'ruh sağlığı rehberi',
      'hasta bilgilendirme',
      'hasta ve hasta yakını rehberi'
    ],
    synonyms: ['herkes için psikiyatri', 'ruh sağlığı hasta rehberi'],
    naturalLanguageQuestions: ['En sık görülen psikiyatrik hastalıklar nelerdir?', 'Hasta yakınları nasıl destek olabilir?'],
    relatedEntities: ['depresyon', 'anksiyete', 'bipolar', 'okb', 'dehb', 'tssb']
  },
  // 5. PHYSICIANS & CLINICAL PSYCHIATRY (TR)
  {
    id: 'clinical-psychiatry-tr',
    category: 'PHYSICIANS_CLINICAL_PSYCHIATRY',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik',
    primaryKeyword: 'klinik psikiyatri',
    secondaryKeywords: [
      'psikiyatri kılavuzu',
      'psikiyatri klinik rehberi',
      'hekimler için psikiyatri',
      'psikiyatristler için klinik kaynaklar',
      'psikiyatri asistanları için rehber',
      'pratisyen hekim psikiyatri',
      'aile hekimliği psikiyatri',
      'konsültasyon psikiyatrisi',
      'acil psikiyatri',
      'klinik psikopatoloji',
      'psikiyatrik ayırıcı tanı'
    ],
    synonyms: ['klinik karar destek psikiyatri', 'hekim psikiyatri portalı'],
    naturalLanguageQuestions: ['Klinik psikiyatride ayırıcı tanı nasıl yapılır?', 'Acil psikiyatri protokolleri nelerdir?'],
    relatedEntities: ['tablolar', 'degerlendirme', 'olcekler', 'tanilar', 'tedaviler', 'acil']
  },
  // 6. ACADEMIC PSYCHIATRY (TR)
  {
    id: 'academic-psychiatry-tr',
    category: 'ACADEMIC_PSYCHIATRY',
    language: 'tr',
    audience: 'academic',
    searchIntent: 'academic_research',
    canonicalPath: '/klinik/kilavuzlar',
    primaryKeyword: 'DSM-5-TR',
    secondaryKeywords: [
      'DSM 5',
      'DSM-5',
      'ICD-11',
      'ICD-10',
      'psikiyatri tanı kriterleri',
      'psikiyatrik sınıflandırma',
      'psikiyatri tanıları',
      'psikiyatri textbook',
      'psikiyatri literatürü',
      'psikiyatri akademik kaynaklar',
      'psikiyatri makaleleri',
      'psikiyatri araştırmaları',
      'kanıta dayalı psikiyatri',
      'psikiyatri bilimsel yayınlar',
      'psikiyatri meta analizleri',
      'güncel psikiyatri kılavuzları'
    ],
    abbreviations: ['DSM-5-TR', 'ICD-11', 'APA', 'NICE', 'CANMAT', 'BAP', 'TPD', 'WHO'],
    synonyms: ['uluslararası psikiyatri kılavuzları', 'kanıta dayalı kılavuz matrisi'],
    naturalLanguageQuestions: ['Güncel uluslararası psikiyatri kılavuzları hangileridir?', 'DSM-5-TR ve ICD-11 farkı nedir?'],
    relatedEntities: ['CANMAT', 'NICE NG222', 'Maudsley', 'APA', 'TPD']
  },
  // 7. PSYCHOPHARMACOLOGY (TR)
  {
    id: 'psychopharmacology-tr',
    category: 'PSYCHOPHARMACOLOGY',
    language: 'tr',
    audience: 'both',
    searchIntent: 'medication_information',
    canonicalPath: '/klinik/tedaviler',
    primaryKeyword: 'psikofarmakoloji',
    secondaryKeywords: [
      'psikiyatri ilaçları',
      'antidepresanlar',
      'antipsikotikler',
      'psikiyatrik ilaçlar',
      'duygudurum düzenleyiciler',
      'anksiyolitikler',
      'benzodiazepinler',
      'SSRI',
      'SNRI',
      'trisiklik antidepresanlar',
      'MAOI',
      'atipik antipsikotikler',
      'tipik antipsikotikler',
      'depo antipsikotikler',
      'psikiyatri ilaç rehberi',
      'psikofarmakoloji rehberi',
      'psikofarmakoloji ders notları',
      'ilaç etki mekanizmaları',
      'reseptör profilleri',
      'psikiyatrik ilaç farmakolojisi'
    ],
    abbreviations: ['SSRI', 'SNRI', 'TCA', 'MAOI', 'SGA', 'FGA', 'LAI', 'CYP450'],
    synonyms: ['psikotrop ilaç monografları', 'antidepresan etki mekanizması'],
    naturalLanguageQuestions: ['SSRI ve SNRI farkı nedir?', 'Antipsikotik ilaçlar nasıl etki eder?'],
    relatedEntities: ['sertraline', 'escitalopram', 'lithium', 'olanzapine', 'clozapine', 'quetiapine']
  },
  // 8. MEDICATION SAFETY (TR)
  {
    id: 'medication-safety-tr',
    category: 'MEDICATION_SAFETY',
    language: 'tr',
    audience: 'both',
    searchIntent: 'medication_information',
    canonicalPath: '/bireysel/ilaclar-sss',
    primaryKeyword: 'psikiyatri ilaç yan etkileri',
    secondaryKeywords: [
      'antidepresan yan etkileri',
      'antipsikotik yan etkileri',
      'psikiyatri ilaçları bağımlılık yapar mı',
      'ilaç kesilme belirtileri',
      'antidepresan kesilme sendromu',
      'serotonin sendromu',
      'nöroleptik malign sendrom',
      'akatizi',
      'tardif diskinezi',
      'ilaç ilişkili kilo artışı',
      'ilaç ilişkili cinsel disfonksiyon',
      'ilaç güvenliği',
      'psikiyatrik ilaç monitorizasyonu'
    ],
    abbreviations: ['NMS', 'SJS', 'SIADH', 'EPS', 'TD', 'TDM'],
    synonyms: ['antidepresan bırakma belirtileri', 'psikiyatri ilaçları ne zaman etki eder'],
    naturalLanguageQuestions: ['Psikiyatri ilaçları bağımlılık yapar mı?', 'Antidepresan kesilme belirtileri nelerdir?'],
    relatedEntities: ['serotonin-sendromu', 'noroleptik-malign-sendrom', 'akatizi-nedir', 'tardif-diskinezi']
  },
  // 9. CLINICAL PRACTICE (TR)
  {
    id: 'clinical-practice-tr',
    category: 'CLINICAL_PRACTICE',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik/tablolar',
    primaryKeyword: 'psikiyatrik tedavi algoritmaları',
    secondaryKeywords: [
      'ilaç etkileşimleri',
      'ilaç karşılaştırmaları',
      'psikiyatri tedavi basamakları',
      'psikiyatrik ayırıcı tanı',
      'antidepresan karşılaştırması',
      'antipsikotik karşılaştırması',
      'ilaç geçişleri',
      'cross taper',
      'ilaç titrasyonu',
      'psikiyatrik ilaç dozları',
      'tedaviye dirençli depresyon',
      'tedaviye dirençli şizofreni',
      'psikiyatri augmentasyon',
      'psikiyatri kombinasyon tedavisi',
      'psikiyatrik laboratuvar izlemi'
    ],
    synonyms: ['çapraz titrasyon', 'CYP450 ilaç etkileşim kontrolü'],
    naturalLanguageQuestions: ['Antidepresan geçişi (cross taper) nasıl yapılır?', 'Klozapin ve lityum laboratuvar izlemi nasıldır?'],
    relatedEntities: ['tablolar', 'tedaviler', 'acil']
  },
  // 10. CLINICAL CALCULATORS & SCALES (TR)
  {
    id: 'calculators-scales-tr',
    category: 'CLINICAL_CALCULATORS_SCALES',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'clinical_tool_usage',
    canonicalPath: '/klinik/olcekler',
    primaryKeyword: 'psikiyatrik ölçekler',
    secondaryKeywords: [
      'QTc hesaplama',
      'lityum düzeyi',
      'QTc hesaplayıcı',
      'Bazett formülü',
      'Fridericia formülü',
      'klinik hesaplayıcılar',
      'psikiyatri hesaplayıcıları',
      'benzodiazepin eşdeğerliği',
      'antipsikotik eşdeğerliği',
      'klorpromazin eşdeğerliği',
      'lityum monitorizasyonu',
      'PHQ-9',
      'GAD-7',
      'PANSS',
      'YMRS',
      'HAM-D',
      'HAM-A',
      'MADRS',
      'Y-BOCS',
      'ASRS',
      'AIMS',
      'CIWA-Ar',
      'psikiyatrik değerlendirme ölçekleri'
    ],
    abbreviations: ['QTc', 'CrCl', 'PHQ-9', 'GAD-7', 'ASRS', 'CGI', 'ASEX', 'AIMS', 'CIWA-Ar', 'PANSS', 'YMRS', 'MADRS'],
    synonyms: ['valide psikiyatri ölçekleri', 'klinik puanlama araçları'],
    naturalLanguageQuestions: ['Fridericia ve Bazett QTc formülü nasıl hesaplanır?', 'PHQ-9 ve GAD-7 kesme puanları nedir?'],
    relatedEntities: ['phq9', 'gad7', 'asrs', 'cgi', 'asex', 'edsdo', 'fnbt']
  },
  // 11. EDUCATION & PROFESSIONAL DEVELOPMENT (TR)
  {
    id: 'education-development-tr',
    category: 'EDUCATION_PROFESSIONAL_DEV',
    language: 'tr',
    audience: 'student_resident',
    searchIntent: 'medical_student_education',
    canonicalPath: '/kaynaklar',
    primaryKeyword: 'psikiyatri uzmanlık eğitimi',
    secondaryKeywords: [
      'psikiyatri ders notları',
      'psikiyatrik terimler',
      'psikiyatri asistanlığı',
      'psikiyatri asistan eğitimi',
      'TUS psikiyatri',
      'psikiyatri stajı',
      'tıp öğrencileri için psikiyatri',
      'psikiyatri eğitim kaynakları',
      'psikofarmakoloji eğitimi',
      'psikiyatri klinik bilgiler',
      'psikiyatri clinical pearls',
      'psikiyatri vaka eğitimi',
      'psikiyatri öğrenme rehberi'
    ],
    synonyms: ['tıp fakültesi psikiyatri stajı', 'asistanlık psikiyatri başvuru kaynağı'],
    naturalLanguageQuestions: ['Psikiyatri stajı ve uzmanlık eğitimi için temel kaynaklar nelerdir?'],
    relatedEntities: ['kaynaklar', 'degerlendirme', 'kilavuzlar']
  },
  // 12. PSYCHIATRIC TERMINOLOGY & GLOSSARY (TR)
  {
    id: 'terminology-glossary-tr',
    category: 'PSYCHIATRIC_TERMINOLOGY_GLOSSARY',
    language: 'tr',
    audience: 'both',
    searchIntent: 'general_informational',
    canonicalPath: '/bireysel/belirtiler',
    primaryKeyword: 'psikiyatri sözlüğü',
    secondaryKeywords: [
      'psikoloji sözlüğü',
      'psikiyatrik kavramlar',
      'psikiyatrik terimler sözlüğü',
      'psikopatoloji sözlüğü',
      'psikiyatri A-Z',
      'psikiyatrik fenomenler',
      'psikiyatrik sendromlar',
      'mental durum muayenesi',
      'ruhsal durum muayenesi',
      'düşünce bozuklukları',
      'duygudurum bozuklukları',
      'algı bozuklukları',
      'psikolojik savunma mekanizmaları'
    ],
    synonyms: ['belirtiler ve psikiyatrik kavramlar', 'psikopatoloji A-Z'],
    naturalLanguageQuestions: ['Mani, psikoz, dissosiyasyon ve anhedoni ne demektir?', 'Ruhsal durum muayenesi terimleri nelerdir?'],
    relatedEntities: ['mani-nedir', 'psikoz-nedir', 'anhedoni-nedir', 'dissosiyasyon-nedir', 'katatoni-nedir']
  },
  // 13. PSYCHOTHERAPY & TREATMENTS (TR)
  {
    id: 'psychotherapy-treatments-tr',
    category: 'PSYCHOTHERAPY_TREATMENTS',
    language: 'tr',
    audience: 'both',
    searchIntent: 'patient_education',
    canonicalPath: '/bireysel/terapiler',
    primaryKeyword: 'psikoterapi nedir',
    secondaryKeywords: [
      'psikoterapi',
      'psikiyatrik tedavi yöntemleri',
      'bilişsel davranışçı terapi',
      'BDT',
      'EMDR',
      'DBT',
      'ACT',
      'şema terapi',
      'psikodinamik terapi',
      'psikanaliz',
      'metakognitif terapi',
      'ERP',
      'mentalizasyon temelli terapi',
      'EKT',
      'elektrokonvülsif terapi',
      'TMS',
      'transkraniyal manyetik stimülasyon',
      'nöromodülasyon',
      'ketamin tedavisi',
      'esketamin tedavisi'
    ],
    abbreviations: ['BDT', 'CBT', 'EMDR', 'DBT', 'ACT', 'ERP', 'MBT', 'EKT', 'rTMS'],
    synonyms: ['hangi terapi ne işe yarar', 'psikoterapi ekolleri'],
    naturalLanguageQuestions: ['Hangi psikoterapi türü hangi sorunda etkilidir?', 'EKT ve rTMS tedavisi nasıl uygulanır?'],
    relatedEntities: ['terapiler', 'psikodinamik', 'noromodulasyon']
  },
  // 14. SPECIAL POPULATIONS (TR)
  {
    id: 'special-populations-tr',
    category: 'SPECIAL_POPULATIONS',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik/ozel-alanlar',
    primaryKeyword: 'perinatal psikiyatri',
    secondaryKeywords: [
      'çocuk ve ergen psikiyatrisi',
      'erişkin psikiyatrisi',
      'çocuk psikiyatrisi',
      'geriatri psikiyatrisi',
      'postpartum depresyon',
      'postpartum psikoz',
      'gebelikte psikiyatrik ilaçlar',
      'emzirme ve psikiyatrik ilaçlar',
      'nöropsikiyatri',
      'adli psikiyatri',
      'bağımlılık psikiyatrisi',
      'konsültasyon liyezon psikiyatrisi',
      'uyku psikiyatrisi'
    ],
    abbreviations: ['CLP', 'ACOG', 'LactMed', 'TMK', 'TCK'],
    synonyms: ['özel popülasyonlarda psikiyatri', 'gebelikte antidepresan güvenliği'],
    naturalLanguageQuestions: ['Gebelikte ve emzirme döneminde psikiyatrik ilaç güvenliği nasıl değerlendirilir?'],
    relatedEntities: ['perinatal', 'clp', 'geriatric', 'child_adolescent', 'addiction', 'forensic', 'sleep_medicine']
  },
  // 15. TECHNOLOGY & INNOVATION (TR)
  {
    id: 'technology-innovation-tr',
    category: 'TECHNOLOGY_INNOVATION',
    language: 'tr',
    audience: 'both',
    searchIntent: 'general_informational',
    canonicalPath: '/deneysel',
    primaryKeyword: 'dijital psikiyatri',
    secondaryKeywords: [
      'dijital ruh sağlığı',
      'psikiyatri teknolojileri',
      'mental sağlık teknolojileri',
      'interaktif psikiyatri',
      'dijital klinik rehber',
      'psikiyatri karar destek araçları',
      'klinik karar destek sistemleri',
      'psikiyatri yazılımları',
      'sağlık bilişimi',
      'nörobilim simülasyonları',
      'interaktif psikofarmakoloji',
      'bilimsel sağlık teknolojileri'
    ],
    synonyms: ['3D psikiyatri laboratuvarı', 'TRPsych Labs 3D simülasyonlar'],
    naturalLanguageQuestions: ['3D sinaptik reseptör ve beyin devreleri simülasyonları nasıl çalışır?'],
    relatedEntities: ['ilac-etkilesimi', 'sinaps', 'farmakokinetik', 'beyin-devreleri', 'uyku-mimarisi']
  },
  // 16. INTERNATIONAL ENGLISH PILLARS (EN)
  {
    id: 'brand-en',
    category: 'BRAND',
    language: 'en',
    audience: 'both',
    searchIntent: 'brand_navigation',
    canonicalPath: '/en',
    primaryKeyword: 'TRPsikiyatri',
    secondaryKeywords: ['TRPsych Labs', 'psikiyatri.io', 'TRPsikiyatri Psychiatry Reference', 'Psychiatry & Psychopharmacology Reference'],
    synonyms: ['TR Psychiatry', 'Dr. Mehmet Doğuş Sönmez Psychiatry'],
    naturalLanguageQuestions: ['What is TRPsikiyatri?', 'What is TRPsych Labs?'],
    relatedEntities: ['TRPsych Labs', 'Dr. Mehmet Doğuş Sönmez', 'psikiyatri.io']
  },
  {
    id: 'general-psychiatry-en',
    category: 'INTERNATIONAL_ENGLISH',
    language: 'en',
    audience: 'both',
    searchIntent: 'general_informational',
    canonicalPath: '/en/everyone/symptoms/what-is-psychiatry',
    primaryKeyword: 'psychiatry',
    secondaryKeywords: [
      'psychiatrist',
      'mental health',
      'mental illness',
      'psychiatric disorders',
      'clinical psychiatry',
      'psychopharmacology',
      'psychiatric reference',
      'psychiatry handbook',
      'psychiatry textbook',
      'psychiatry knowledge base',
      'psychiatry encyclopedia',
      'psychiatric terminology',
      'psychiatry glossary',
      'mental health education',
      'digital psychiatry',
      'mental health technology'
    ],
    synonyms: ['what is psychiatry', 'psychiatry medical specialty'],
    naturalLanguageQuestions: [
      'What is psychiatry?',
      'What does a psychiatrist do?',
      'Psychiatrist vs psychologist',
      'When to see a psychiatrist?'
    ],
    relatedEntities: ['what-is-a-psychiatrist', 'psychiatrist-vs-psychologist', 'what-does-psychiatry-treat']
  },
  {
    id: 'clinical-psychopharmacology-en',
    category: 'INTERNATIONAL_ENGLISH',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/clinical',
    primaryKeyword: 'clinical psychiatry reference',
    secondaryKeywords: [
      'psychiatric medications',
      'psychiatric medication guide',
      'psychiatry guidelines',
      'psychiatry treatment guidelines',
      'psychiatric drug interactions',
      'psychiatric assessment tools',
      'psychiatric rating scales',
      'clinical psychiatry calculators',
      'psychiatric differential diagnosis',
      'psychiatry clinical pearls',
      'DSM-5-TR diagnostic criteria',
      'ICD-11 psychiatry',
      'psychiatry medical education',
      'psychiatry resident resources',
      'psychiatry for medical students',
      'psychiatry treatment algorithms',
      'psychiatric emergency management',
      'antidepressant comparison',
      'antipsychotic side effects'
    ],
    abbreviations: ['DSM-5-TR', 'ICD-11', 'CYP450', 'QTc', 'SSRI', 'SNRI', 'MSE', 'ECT', 'rTMS'],
    synonyms: ['psychopharmacology clinical decision support', 'psychiatry resident handbook'],
    naturalLanguageQuestions: [
      'What is mania vs hypomania?',
      'What is apathy vs anhedonia?',
      'What is obsession vs rumination?',
      'What is depersonalization vs derealization?',
      'What does akathisia feel like?'
    ],
    relatedEntities: ['calculators', 'scales', 'disorders', 'medications', 'emergency', 'guidelines']
  }
];

/**
 * Section 4: Natural-Language & Conversational Public Search Mapping
 * Maps everyday distress expressions safely to scientific educational pages WITHOUT diagnosing the reader.
 */
export const CONVERSATIONAL_QUERY_MAPPINGS: ConversationalQueryMapping[] = [
  {
    id: 'conv-anhedonia',
    language: 'tr',
    expressions: [
      'hiçbir şeyden zevk alamıyorum',
      'hicbir seyden zevk alamiyorum',
      'zevk alamamak',
      'hiçbir şey yapmak istemiyorum',
      'isteksizlik',
      'why do i feel empty inside',
      'feel empty inside'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/anhedoni-nedir',
    titleTr: 'Anhedoni (Keyif Alamama) Nedir? — Belirti Rehberi',
    titleEn: 'What is Anhedonia & Feeling Empty Inside? — Symptom Guide',
    subtitleTr: 'İlgi ve haz kaybı; depresyonun yanı sıra tükenmişlik, uyku bozukluğu, tiroid/B12 eksikliği veya ilaç etkileriyle de ilişkili olabilir.',
    subtitleEn: 'Loss of pleasure or inner emptiness can relate to mood disorders, burnout, sleep deprivation, medical deficiencies, or medication effects.',
    clinicalCautionTr: 'Tek başına bir belirti tanı anlamına gelmez; kapsamlı hekim değerlendirmesi gerektirir.',
    clinicalCautionEn: 'A single symptom does not constitute a diagnosis; consult a qualified physician.',
    canonicalTr: '/bireysel/belirtiler/anhedoni-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-anhedonia'
  },
  {
    id: 'conv-low-mood',
    language: 'tr',
    expressions: [
      'sürekli mutsuz hissediyorum',
      'surekli mutsuz hissediyorum',
      'psikolojik olarak iyi hissetmiyorum',
      'duygularımı hissedemiyorum',
      'duygularimi hissedemiyorum',
      'why do i feel emotionally numb',
      'emotionally numb'
    ],
    targetPortal: 'patient',
    targetId: 'depresyon',
    titleTr: 'Süreğen Mutsuzluk, Duygusal Küntleşme & Depresyon Rehberi',
    titleEn: 'Persistent Low Mood, Emotional Numbness & Depression Guide',
    subtitleTr: 'Süreğen çökkünlük, duygusal küntleşme, tıbbi dışlama (tiroid, anemi) ve bilimsel destek seçenekleri.',
    subtitleEn: 'Understanding persistent low mood, emotional numbness, medical rule-outs, and evidence-based care.',
    clinicalCautionTr: 'Bu içerik eğitim amaçlıdır; tanı koymaz.',
    clinicalCautionEn: 'Educational overview only; not a clinical diagnosis.',
    canonicalTr: '/bireysel/hastalik/depresyon',
    canonicalEn: '/en/everyone/condition/depression'
  },
  {
    id: 'conv-sleep',
    language: 'tr',
    expressions: ['uyuyamıyorum', 'uyuyamiyorum', 'sürekli uyumak istiyorum', 'surekli uyumak istiyorum', 'gece uyanıyorum', 'uyurgezerlik', 'gece terörü', 'gece teroru'],
    targetPortal: 'patient',
    targetId: 'belirtiler/uykusuzluk',
    titleTr: 'Uykusuzluk (İnsomni), Parasomniler ve Uyku Değişimleri Rehberi',
    titleEn: 'Insomnia, Parasomnias & Sleep Disturbance Guide',
    subtitleTr: 'Uykuya dalamama, aşırı uyuma isteği veya uyku sırasındaki davranışlar; sirkadiyen ritim, uyku apnesi, tiroid ve stresle birlikte değerlendirilir.',
    subtitleEn: 'Sleep difficulties and parasomnias are evaluated alongside circadian patterns, sleep apnea, thyroid function, and stress.',
    clinicalCautionTr: 'Kronik uyku sorunlarında tıbbi ve psikiyatrik değerlendirme birlikte yapılmalıdır.',
    clinicalCautionEn: 'Chronic sleep disturbance warrants both medical and psychiatric assessment.',
    canonicalTr: '/bireysel/belirtiler/uykusuzluk',
    canonicalEn: '/en/everyone/symptoms/insomnia'
  },
  {
    id: 'conv-rumination',
    language: 'tr',
    expressions: [
      'kafam susmuyor',
      'sürekli düşünüyorum',
      'surekli dusunuyorum',
      'zihnim durmuyor',
      'neden aşırı düşünüyorum',
      'neden asiri dusunuyorum',
      'why do i overthink everything',
      'overthink everything'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/ruminasyon-nedir',
    titleTr: 'Ruminasyon (Aşırı Düşünme / Zihinsel Geviş Getirme) Nedir?',
    titleEn: 'Why Do I Overthink Everything? — What Is Rumination?',
    subtitleTr: 'Tekrarlayıcı düşünce döngüleri; kaygı, depresyon, uykusuzluk veya stres tepkisiyle ilişkili olabilir.',
    subtitleEn: 'Repetitive negative thought loops evaluated in context of stress, anxiety, sleep, or mood.',
    clinicalCautionTr: 'Zihinsel yorgunluk birçok farklı nedene bağlı olabilir.',
    clinicalCautionEn: 'Mental overactivity has multiple possible clinical and situational causes.',
    canonicalTr: '/bireysel/belirtiler/ruminasyon-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-rumination'
  },
  {
    id: 'conv-racing-thoughts',
    language: 'tr',
    expressions: ['düşüncelerim çok hızlı', 'dusuncelerim cok hizli', 'fikir uçuşması', 'uyumadan çok enerjik'],
    targetPortal: 'patient',
    targetId: 'belirtiler/mani-nedir',
    titleTr: 'Düşüncelerin Hızlanması, Fikir Uçuşması & Mani Rehberi',
    titleEn: 'Racing Thoughts, Flight of Ideas & Mania Guide',
    subtitleTr: 'Hızlanmış düşünce ve azalmış uyku ihtiyacı; bipolar spektrum kadar tiroid, kafein/stimülan veya stresle de ayrıştırılır.',
    subtitleEn: 'Racing thoughts are differentiated across bipolar mood states, anxiety, ADHD, thyroid, and stimulants.',
    clinicalCautionTr: 'Azalmış uyku ihtiyacı ile birlikteyse erken hekim değerlendirmesi önemlidir.',
    clinicalCautionEn: 'Prompt physician evaluation is advised when paired with reduced need for sleep.',
    canonicalTr: '/bireysel/belirtiler/mani-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-mania'
  },
  {
    id: 'conv-depersonalization',
    language: 'tr',
    expressions: [
      'kendimi gerçek dışı hissediyorum',
      'kendimi gercek disi hissediyorum',
      'kendimi gerçek hissetmiyorum',
      'kendimi gercek hissetmiyorum',
      'dünya gerçek değilmiş gibi geliyor',
      'dunya gercek degilmis gibi geliyor',
      'dünya rüya gibi geliyor',
      'dunya ruya gibi geliyor',
      'kendime yabancı hissediyorum',
      'kendime yabanci hissediyorum',
      'why do i feel disconnected from reality',
      'disconnected from reality'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/dissosiyasyon-nedir',
    titleTr: 'Dissosiyasyon, Depersonalizasyon & Derealizasyon Nedir?',
    titleEn: 'Feeling Disconnected From Reality: Dissociation & DPDR Guide',
    subtitleTr: 'Kendine veya çevreye yabancılaşma hissi; yoğun kaygı, panik, uykusuzluk, travma veya nörolojik/migren süreçleriyle ilişkili olabilir.',
    subtitleEn: 'Detachment feelings often arise with panic, severe stress, sleep loss, trauma, or migraine aura.',
    clinicalCautionTr: 'Gerçeklik testi korunur; yineleyici durumlarda nörolojik ve psikiyatrik değerlendirme önerilir.',
    clinicalCautionEn: 'Usually non-psychotic; persistent episodes benefit from clinical evaluation.',
    canonicalTr: '/bireysel/belirtiler/dissosiyasyon-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-dissociation'
  },
  {
    id: 'conv-intrusive',
    language: 'tr',
    expressions: ['aklıma istemediğim düşünceler geliyor', 'aklima istemedigim dusunceler geliyor', 'takıntılı düşünceler'],
    targetPortal: 'patient',
    targetId: 'belirtiler/obsesyon-nedir',
    titleTr: 'İntruzif Düşünceler & Obsesyon Nedir?',
    titleEn: 'Intrusive Thoughts & Obsessions — Psychiatry A–Z',
    subtitleTr: 'İstemsiz ve rahatsız edici düşüncelerin doğası, OKB ile ilişkisi ve kanıta dayalı yaklaşım.',
    subtitleEn: 'Understanding unwanted intrusive thoughts, ego-dystonic distress, and ERP/CBT evidence.',
    clinicalCautionTr: 'İstemsiz düşünceler kişinin karakterini veya niyetini yansıtmaz.',
    clinicalCautionEn: 'Intrusive thoughts do not reflect personal intent or character.',
    canonicalTr: '/bireysel/belirtiler/obsesyon-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-obsession'
  },
  {
    id: 'conv-anxiety-impending',
    language: 'tr',
    expressions: ['sürekli kötü bir şey olacakmış gibi hissediyorum', 'surekli kotu bir sey olacakmis gibi', 'içimde huzursuzluk var', 'sürekli huzursuzum', 'surekli huzursuzum'],
    targetPortal: 'patient',
    targetId: 'anksiyete',
    titleTr: 'Beklenti Kaygısı & Yaygın Anksiyete Rehberi',
    titleEn: 'Anticipatory Dread & Generalized Anxiety Guide',
    subtitleTr: 'Sürekli tehlike beklentisi, bedensel gerginlik, tıbbi nedenlerin dışlanması ve kanıta dayalı tedaviler.',
    subtitleEn: 'Persistent worry loops, autonomic arousal, medical rule-outs, and evidence-based treatment.',
    clinicalCautionTr: 'Ani göğüs ağrısı veya nefes darlığında önce acil tıbbi değerlendirme gerekir.',
    clinicalCautionEn: 'New severe chest pain or dyspnea always requires immediate medical rule-out.',
    canonicalTr: '/bireysel/hastalik/anksiyete',
    canonicalEn: '/en/everyone/condition/anxiety'
  },
  {
    id: 'conv-akathisia',
    language: 'tr',
    expressions: ['yerimde duramıyorum', 'yerimde duramiyorum', 'bacaklarım durmuyor', 'içsel huzursuzluk ilaç'],
    targetPortal: 'patient',
    targetId: 'belirtiler/akatizi-nedir',
    titleTr: 'Akatizi (İçsel Motor Huzursuzluk) Nedir?',
    titleEn: 'What Does Akathisia Feel Like? — Psychiatry A–Z',
    subtitleTr: 'Özellikle psikiyatrik ilaç başlangıcı veya doz değişimi sonrası görülebilen, yerinde duramama hissi ve hekim yönetimi.',
    subtitleEn: 'Distressing inner motor restlessness linked to certain medications; always consult your prescriber.',
    clinicalCautionTr: 'İlaç kullanıyorsanız dozunuzu kendi başınıza kesmeden hekiminize bildirin.',
    clinicalCautionEn: 'Never stop prescribed medication abruptly; contact your clinician promptly.',
    canonicalTr: '/bireysel/belirtiler/akatizi-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-akathisia'
  },
  {
    id: 'conv-social-withdrawal',
    language: 'tr',
    expressions: ['insanlardan uzaklaşmak istiyorum', 'insanlardan uzaklasmak istiyorum', 'kimseyle görüşmek istemiyorum'],
    targetPortal: 'patient',
    targetId: 'sosyal-kaygi',
    titleTr: 'Sosyal Geri Çekilme & Sosyal Kaygı Rehberi',
    titleEn: 'Social Withdrawal & Social Anxiety Guide',
    subtitleTr: 'Sosyal izolasyon; sosyal kaygı, depresif çökkünlük, tükenmişlik veya stres yüküyle ilişkili olabilir.',
    subtitleEn: 'Social withdrawal may reflect social anxiety, burnout, depression, or acute stress.',
    clinicalCautionTr: 'Uzun süreli sosyal geri çekilme profesyonel değerlendirme ile aydınlatılabilir.',
    clinicalCautionEn: 'Persistent social withdrawal warrants thoughtful clinical evaluation.',
    canonicalTr: '/bireysel/hastalik/sosyal-kaygi',
    canonicalEn: '/en/everyone/condition/social-anxiety'
  },
  {
    id: 'conv-hallucinations-paranoia',
    language: 'tr',
    expressions: ['sesler duyuyorum', 'aşırı şüpheci oldum', 'asiri supheci oldum', 'takip ediliyorum'],
    targetPortal: 'patient',
    targetId: 'belirtiler/psikoz-nedir',
    titleTr: 'Sesler Duyma (Halüsinasyon), Şüphecilik & Psikoz Rehberi',
    titleEn: 'Hearing Voices, Suspiciousness & Psychosis Guide',
    subtitleTr: 'Algı ve gerçeklik algısı değişimleri; uyku yoksunluğu, enfeksiyon/deliryum, madde etkisi veya psikotik sendromlarla ilişkili olabilir.',
    subtitleEn: 'Perceptual shifts require prompt medical assessment to separate delirium, medical causes, and primary psychosis.',
    clinicalCautionTr: 'Yeni başlayan ses duyma veya yoğun korkuda erken tıbbi değerlendirme esastır.',
    clinicalCautionEn: 'New-onset hallucinations or severe fear require timely medical evaluation.',
    canonicalTr: '/bireysel/belirtiler/psikoz-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-psychosis'
  },
  {
    id: 'conv-health-anxiety',
    language: 'tr',
    expressions: ['sürekli hastalanmaktan korkuyorum', 'surekli hastalanmaktan korkuyorum', 'kanser olacağım korkusu'],
    targetPortal: 'patient',
    targetId: 'bedensellestirme',
    titleTr: 'Hastalık Kaygısı & Bedenselleştirme Rehberi',
    titleEn: 'Health Anxiety & Somatization Guide',
    subtitleTr: 'Tıbbi tetkikler normal çıkmasına rağmen süregelen ciddi hastalık korkusu ve kanıta dayalı BDT yaklaşımı.',
    subtitleEn: 'Persistent illness worry despite reassuring medical workups and evidence-based CBT.',
    clinicalCautionTr: 'Yeni bedensel belirtiler önce ilgili branş hekimince değerlendirilmelidir.',
    clinicalCautionEn: 'New physical symptoms should always be evaluated medically first.',
    canonicalTr: '/bireysel/hastalik/bedensellestirme',
    canonicalEn: '/en/everyone/condition/somatization'
  },
  {
    id: 'conv-see-psychiatrist',
    language: 'tr',
    expressions: ['psikiyatriste gitmeli miyim', 'psikiyatriye ne zaman gidilmeli', 'when to see a psychiatrist', 'psychiatrist vs psychologist'],
    targetPortal: 'patient',
    targetId: 'belirtiler/psikiyatrist-nedir',
    titleTr: 'Psikiyatriste Ne Zaman Gidilmeli? & Psikiyatrist Nedir?',
    titleEn: 'When to See a Psychiatrist? & What a Psychiatrist Does',
    subtitleTr: 'Psikiyatri muayenesi, tıbbi değerlendirme süreci ve psikolog ile temel farklar hakkında tarafsız rehber.',
    subtitleEn: 'Objective guide to psychiatric evaluation, training, and differences from clinical psychology.',
    clinicalCautionTr: 'TRPsikiyatri yalnızca bilgilendirme sunar; randevu veya muayene hizmeti vermez.',
    clinicalCautionEn: 'TRPsikiyatri is an educational resource only and does not offer appointments.',
    canonicalTr: '/bireysel/belirtiler/psikiyatrist-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-a-psychiatrist'
  },
  {
    id: 'conv-adhd-focus',
    language: 'en',
    expressions: [
      'dikkatimi toplayamıyorum',
      'dikkatimi toplayamiyorum',
      'why cant i concentrate',
      'why can t i concentrate',
      'odaklanamıyorum',
      'adult adhd assessment'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/dikkat-eksikligi',
    titleTr: 'Dikkat Güçlüğü, Odaklanma Sorunu & Erişkin DEHB Değerlendirmesi',
    titleEn: 'Difficulty Concentrating & Adult ADHD Assessment Guide',
    subtitleTr: 'Konsantrasyon güçlüğü; DEHB kadar uyku bozuklukları, anksiyete, depresyon, tiroid ve demir/B12 eksikliğiyle de ilişkili olabilir.',
    subtitleEn: 'Impaired focus can stem from ADHD, depression, sleep disorders, anxiety, or medical rule-outs; formal developmental assessment is essential.',
    clinicalCautionTr: 'Çevrimiçi kontrol listeleri tanı koymaz; gelişimsel öykü ile klinik değerlendirme gerekir.',
    clinicalCautionEn: 'Online checklists cannot diagnose ADHD; a structured developmental evaluation is required.',
    canonicalTr: '/bireysel/belirtiler/dikkat-eksikligi',
    canonicalEn: '/en/everyone/symptoms/inattention'
  },
  {
    id: 'conv-panic-heart',
    language: 'tr',
    expressions: ['panik atak kalp krizi', 'panik atak mı kalp krizi mi', 'kalbim çok hızlı çarpıyor panik', 'panic attack vs heart attack'],
    targetPortal: 'patient',
    targetId: 'belirtiler/panik-atak',
    titleTr: 'Panik Atak & Kalp Çarpıntısı — Acil Tıbbi Ayrım Rehberi',
    titleEn: 'Panic Attack vs Medical Emergency — Symptom Guide',
    subtitleTr: 'Ani çarpıntı, nefes darlığı ve ölüm korkusu ataklarının fizyolojisi ve kardiyak nedenlerden klinik ayrımı.',
    subtitleEn: 'Autonomic physiology of panic attacks and mandatory first-time medical/cardiac evaluation.',
    clinicalCautionTr: 'Yeni veya tipik olmayan göğüs ağrısında önce acil tıbbi değerlendirme (112 / Acil) esastır.',
    clinicalCautionEn: 'First-time or atypical chest pain requires urgent medical evaluation before assuming panic.',
    canonicalTr: '/bireysel/belirtiler/panik-atak',
    canonicalEn: '/en/everyone/symptoms/panic-attack'
  },
  {
    id: 'conv-autism-adult',
    language: 'en',
    expressions: ['autism assessment', 'adult autism assessment', 'otizm değerlendirmesi', 'erişkin otizm'],
    targetPortal: 'patient',
    targetId: 'autism',
    titleTr: 'Otizm Spektrum Bozukluğu & Erişkin Değerlendirme Rehberi',
    titleEn: 'Autism Spectrum & Adult Assessment Guide',
    subtitleTr: 'Sosyal iletişim farklılıkları, duyusal hassasiyet, kamuflaj/maskeleme ve çok yönlü klinik değerlendirme.',
    subtitleEn: 'Developmental social communication profile, sensory processing, camouflaging, and multidisciplinary evaluation.',
    clinicalCautionTr: 'Erişkin değerlendirmesinde erken çocukluk gelişim öyküsü esastır.',
    clinicalCautionEn: 'Adult autism evaluation relies on developmental history and structured multidisciplinary review.',
    canonicalTr: '/bireysel/hastalik/otizm',
    canonicalEn: '/en/everyone/condition/autism'
  },
  {
    id: 'conv-talking-therapies',
    language: 'en',
    expressions: ['talking therapies', 'konuşma terapileri', 'which therapy should i choose', 'psikoterapi seçimi'],
    targetPortal: 'patient',
    targetId: 'terapiler',
    titleTr: 'Psikoterapi Türleri & Kanıta Dayalı Konuşma Terapileri',
    titleEn: 'Talking Therapies & Evidence-Based Psychotherapies',
    subtitleTr: 'BDT, ERP, DBT, ACT, EMDR, IPT ve psikodinamik terapilerin endikasyon ve mekanizma rehberi.',
    subtitleEn: 'Evidence-based overview of CBT, ERP, DBT, ACT, EMDR, IPT, and psychodynamic therapy.',
    clinicalCautionTr: 'Terapi seçimi bireyin belirtileri, eşlik eden durumları ve hedeflerine göre planlanır.',
    clinicalCautionEn: 'Therapy modality selection depends on clinical formulation, comorbidities, and patient goals.',
    canonicalTr: '/bireysel/terapiler',
    canonicalEn: '/en/everyone/therapies'
  },
  {
    id: 'conv-deprescribing',
    language: 'tr',
    expressions: ['doktorların ilaç kesmesi deprescribing', 'ilaç azaltma deprescribing', 'antidepresan bırakma planı', 'deprescribing'],
    targetPortal: 'patient',
    targetId: 'ilaclar-sss',
    titleTr: 'İlaç Azaltma (Deprescribing) & Kesilme Belirtileri Rehberi',
    titleEn: 'Medication Tapering, Deprescribing & Discontinuation FAQ',
    subtitleTr: 'Psikiyatrik ilaçların hekim kontrolünde kademeli azaltılması, kesilme belirtileri ile nüks arasındaki ayrım.',
    subtitleEn: 'Structured clinician-supervised tapering and distinguishing discontinuation symptoms from relapse.',
    clinicalCautionTr: 'Hiçbir psikiyatrik ilacı hekiminize danışmadan aniden kesmeyiniz.',
    clinicalCautionEn: 'Never discontinue psychiatric medications abruptly without consulting your prescribing clinician.',
    canonicalTr: '/bireysel/ilaclar-sss',
    canonicalEn: '/en/everyone/medications-faq'
  }
];
