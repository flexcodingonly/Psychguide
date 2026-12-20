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
  targetPortal:
    | 'patient'
    | 'professional'
    | 'psychodynamic'
    | 'about'
    | 'contact'
    | 'experimental'
    | 'medcalc_hub'
    | 'lab_atlas'
    | 'medpsych_nexus'
    | 'sexual_health'
    | 'prescribing_assistant'
    | 'evidence_hub'
    | 'evidence_constellation'
    | 'merak'
    | 'neuropsychiatry'
    | 'research'
    | 'child_psychiatry';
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
  perinatal: ['perinatal', 'gebelik', 'emzirme', 'postpartum', 'lactmed', 'epds'],
  'beyin sisi': ['beyin sisi', 'brain fog', 'bilissel sis', 'odaklanma'],
  'brain fog': ['brain fog', 'beyin sisi', 'cognitive fog', 'fatigue'],
  intruzif: ['intruzif dusunce', 'intrusive thoughts', 'obsesyon', 'okb'],
  'intrusive thoughts': ['intrusive thoughts', 'intruzif dusunce', 'obsession', 'ocd'],
  'duygu duzenleme': ['duygu duzenleme', 'emotional dysregulation', 'borderline'],
  'emotional dysregulation': ['emotional dysregulation', 'duygu duzenleme', 'affective lability'],
  anhedoni: ['anhedoni', 'anhedonia', 'zevk alamama', 'isteksizlik'],
  anhedonia: ['anhedonia', 'anhedoni', 'loss of pleasure', 'depression'],
  ferritin: ['ferritin', 'demir deposu', 'anemi', 'akatizi', 'huzursuz bacak'],
  b12: ['vitamin b12', 'kobalamin', 'cobalamin', 'folat', 'mcv'],
  tsh: ['tsh', 'tiroid', 'hipotiroidi', 'hipertiroidi', 'lityum', 'serbest t4'],
  prolaktin: ['prolaktin', 'prolactin', 'hiperprolaktinemi', 'risperidon', 'amisulpirid'],
  prolactin: ['prolactin', 'prolaktin', 'hyperprolactinemia', 'risperidone', 'galactorrhea'],
  kortizol: ['kortizol', 'cortisol', 'hpa', 'cushing', 'addison'],
  cortisol: ['cortisol', 'kortizol', 'hpa axis', 'cushing'],
  hba1c: ['hba1c', 'eag', 'diyabet', 'olanzapin', 'klozapin', 'metabolik'],
  egfr: ['egfr', 'ckd-epi', 'bobek fonksiyonu', 'kreatinin', 'mutlak egfr'],
  'homa-ir': ['homa-ir', 'insulin direnci', 'insulin resistance', 'homa-b'],
  'child-pugh': ['child-pugh', 'siroz', 'karaciger yetmezligi', 'bilirubin', 'albumin'],
  'fib-4': ['fib-4', 'karaciger fibrozis', 'apri', 'ast alt'],
  'anyon acigi': ['anyon acigi', 'anion gap', 'metabolik asidoz', 'bikarbonat'],
  'anion gap': ['anion gap', 'anyon acigi', 'metabolic acidosis', 'figge'],
  'duzeltilmis sodyum': ['duzeltilmis sodyum', 'corrected sodium', 'hiperglisemi', 'hiponatremi'],
  'corrected sodium': ['corrected sodium', 'duzeltilmis sodyum', 'katz', 'hillier'],
  'duzeltilmis kalsiyum': ['duzeltilmis kalsiyum', 'corrected calcium', 'payne', 'albumin'],
  'corrected calcium': ['corrected calcium', 'duzeltilmis kalsiyum', 'payne', 'lithium'],
  klozapin: ['klozapin', 'clozapine', 'anc', 'miyokardit', 'crp', 'cyp1a2'],
  clozapine: ['clozapine', 'klozapin', 'anc', 'agranulocytosis', 'myocarditis', 'crp'],
  fluoksetin: ['fluoksetin', 'fluoxetine', 'prozac', 'ssri'],
  essitalopram: ['essitalopram', 'escitalopram', 'cipralex', 'ssri', 'qtc'],
  sertralin: ['sertralin', 'sertraline', 'lustral', 'zoloft', 'ssri'],
  venlafaksin: ['venlafaksin', 'venlafaxine', 'efexor', 'snri'],
  duloksetin: ['duloksetin', 'duloxetine', 'cymbalta', 'snri'],
  olanzapin: ['olanzapin', 'olanzapine', 'zyprexa', 'metabolik'],
  valproat: ['valproat', 'valproate', 'depakin', 'depakote', 'trombosit'],
  libido: ['cinsel istek', 'libido', 'hipoaktif cinsel istek', 'cinsellik', 'ssri cinsel'],
  sirkadiyen: ['sirkadiyen ritim', 'circadian rhythm', 'uykusuzluk', 'uyku mimarisi'],
  noropsikiyatri: ['noropsikiyatri', 'neuropsychiatry', 'fnd', 'demans', 'epilepsi', 'parkinson'],
  neuropsychiatry: ['neuropsychiatry', 'noropsikiyatri', 'fnd', 'autoimmune encephalitis', 'dementia'],
  'otoimmun ensefalit': ['otoimmun ensefalit', 'nmdar', 'lgi1', 'otoimmun psikoz', 'autoimmune encephalitis'],
  'autoimmune encephalitis': ['autoimmune encephalitis', 'nmdar', 'lgi1', 'otoimmun ensefalit'],
  akatizi: ['akatizi', 'akathisia', 'huzursuzluk', 'propranolol', 'aripiprazol'],
  akathisia: ['akathisia', 'akatizi', 'restlessness', 'propranolol', 'eps'],
  'tardiv diskinezi': ['tardiv diskinezi', 'tardive dyskinesia', 'valbenazin', 'deutetrabenazin', 'aims'],
  'tardive dyskinesia': ['tardive dyskinesia', 'tardiv diskinezi', 'valbenazine', 'aims'],
  'serotonin sendromu': ['serotonin sendromu', 'serotonin syndrome', 'klonus', 'hiperrefleksi', 'hunter'],
  'serotonin syndrome': ['serotonin syndrome', 'serotonin sendromu', 'clonus', 'hunter criteria'],
  cobenfy: ['cobenfy', 'karxt', 'xanomeline', 'trospium', 'muskarinik'],
  fnd: ['fnd', 'fonksiyonel norolojik bozukluk', 'functional neurological disorder', 'hoover sign', 'konversiyon'],
  'functional neurological disorder': ['fnd', 'functional neurological disorder', 'fonksiyonel norolojik bozukluk', 'conversion disorder', 'pnes'],
  'fonksiyonel norolojik bozukluk': ['fnd', 'fonksiyonel norolojik bozukluk', 'functional neurological disorder', 'konversiyon', 'hoover bulgusu'],
  'conversion disorder': ['fnd', 'functional neurological disorder', 'konversiyon bozuklugu', 'fonksiyonel norolojik bozukluk'],
  'thought disorder': ['thought disorder', 'formal thought disorder', 'dusunce bozuklugu', 'tangentiality', 'circumstantiality', 'derailment', 'loosening of associations'],
  'dusunce bozuklugu': ['dusunce bozuklugu', 'formal dusunce bozuklugu', 'thought disorder', 'cagrisim gevsekligi', 'tegetsel konusma'],
  'electroconvulsive therapy': ['ect', 'electroconvulsive therapy', 'ekt', 'elektrokonvulsif terapi', 'neuromodulation'],
  'elektrokonvulsif terapi': ['ekt', 'elektrokonvulsif terapi', 'ect', 'electroconvulsive therapy', 'noromodulasyon'],
  ect: ['ect', 'ekt', 'electroconvulsive therapy', 'elektrokonvulsif terapi'],
  'salience network': ['salience network', 'belirginlik agi', 'insula', 'dacc', 'triple network model'],
  'belirginlik agi': ['belirginlik agi', 'salience network', 'insula', 'dacc', 'uclu ag modeli'],
  dmn: ['default mode network', 'varsayilan mod agi', 'dmn', 'salience network', 'triple network'],
  psikoseksuel: ['psikoseksuel', 'cinsellik', 'vajinismus', 'erektil', 'ssri cinsel'],
  psychosexual: ['psychosexual', 'sexual medicine', 'erectile dysfunction', 'vaginismus'],
  glp1: ['glp-1', 'semaglutid', 'liraglutid', 'tirzepatid', 'yan etki', 'ozempic', 'wegovy'],
  semaglutid: ['glp-1', 'semaglutid', 'semaglutide', 'depresyon', 'intihar', 'yan etki'],
  izotretinoin: ['izotretinoin', 'isotretinoin', 'roaccutane', 'zoretanin', 'akne', 'yan etki'],
  finasterid: ['finasterid', 'finasteride', 'propecia', 'post-finasterid', 'depresyon', 'cinsel'],
  montelukast: ['montelukast', 'singulair', 'uyku', 'kabus', 'ajite', 'black box'],
  kortikosteroid: ['kortikosteroid', 'prednizolon', 'deksametazon', 'steroid', 'mani', 'psikoz'],
  dora: ['dora', 'daridorexant', 'suvorexant', 'lemborexant', 'oreksin', 'insomni'],
  daridorexant: ['daridorexant', 'quviviq', 'dora', 'oreksin', 'uykusuzluk'],
  suvorexant: ['suvorexant', 'belsomra', 'dora', 'oreksin', 'uykusuzluk'],
  pnes: ['pnes', 'fonksiyonel nobet', 'fnd', 'konversiyon', 'psikojenik'],
  tapering: ['tapering', 'deprescribing', 'ilac azaltma', 'kesilme', 'hyperbolic tapering'],
  'hyperbolic tapering': ['hyperbolic tapering', 'maudsley deprescribing', 'ilac azaltma', 'kesilme'],
  'clozapine monitoring': ['clozapine monitoring', 'klozapin anc', 'myocarditis', 'rems'],
  'lithium toxicity': ['lithium toxicity', 'lityum toksisitesi', 'extrip', 'nefrojenik', 'tdm'],
  'metabolik sendrom': ['metabolik sendrom', 'olanzapin', 'klozapin', 'homa-ir', 'hba1c'],
  'erectile dysfunction': ['erectile dysfunction', 'erektil disfonksiyon', 'ssri cinsel', 'cinsellik']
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
  },
  // 17. CLINICAL EXPANSION & DECISION SUPPORT CLUSTERS (TR + EN)
  {
    id: 'medcalc-hub-tr',
    category: 'CLINICAL_SCALE_CALCULATOR',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'clinical_tool_usage',
    canonicalPath: '/klinik/hesaplayicilar',
    primaryKeyword: 'MedCalc Hub klinik hesaplayıcılar',
    secondaryKeywords: [
      'eGFR CKD-EPI 2021 hesaplama',
      'Child-Pugh skorlaması',
      'FIB-4 karaciğer fibrozis indeksi',
      'anyon açığı hesaplama',
      'düzeltilmiş sodyum ve kalsiyum',
      'HOMA-IR insülin direnci hesaplama',
      'ortostatik kan basıncı değerlendirmesi',
      'HbA1c ortalama glukoz çevirici'
    ],
    abbreviations: ['eGFR', 'CKD-EPI', 'uACR', 'BSA', 'MAP', 'HOMA-IR', 'HbA1c'],
    synonyms: ['tıbbi klinik hesaplayıcılar', 'nefrolog ve hepatoloji hesaplayıcıları'],
    naturalLanguageQuestions: [
      'Irksız CKD-EPI 2021 eGFR nasıl hesaplanır?',
      'Hiperglisemide düzeltilmiş sodyum formülü nedir?'
    ],
    relatedEntities: ['ckd-epi-2021', 'child-pugh', 'fib-4', 'homa-ir', 'anion-gap', 'corrected-calcium']
  },
  {
    id: 'medcalc-hub-en',
    category: 'CLINICAL_SCALE_CALCULATOR',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'clinical_tool_usage',
    canonicalPath: '/en/clinical/medcalc',
    primaryKeyword: 'MedCalc Hub multidisciplinary medical calculators',
    secondaryKeywords: [
      'race-free CKD-EPI 2021 eGFR calculator',
      'Child-Pugh classification calculator',
      'FIB-4 and APRI hepatic fibrosis score',
      'albumin-corrected calcium Payne formula',
      'hyperglycemia-corrected sodium calculator',
      'anion gap with albumin correction',
      'HOMA-IR insulin resistance index',
      'Sampson NIH 2020 estimated LDL cholesterol'
    ],
    abbreviations: ['eGFR', 'CKD-EPI', 'uACR', 'MAP', 'HOMA-IR', 'HbA1c', 'eAG'],
    synonyms: ['evidence-based clinical medicine calculators', 'de-indexed eGFR calculator'],
    naturalLanguageQuestions: [
      'How do you calculate race-free eGFR with CKD-EPI 2021?',
      'When should albumin-corrected calcium and anion gap be used?'
    ],
    relatedEntities: ['ckd-epi-2021', 'child-pugh', 'fib-4', 'homa-ir', 'anion-gap', 'corrected-calcium']
  },
  {
    id: 'lab-atlas-tr',
    category: 'CLINICAL_SCALE_CALCULATOR',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik/laboratuvar',
    primaryKeyword: 'LabAtlas klinik laboratuvar referans aralıkları',
    secondaryKeywords: [
      'lityum serum düzeyi 12 saat çukur',
      'klozapin ANC mutlak nötrofil izlemi',
      'TSH ve serbest T4 klinik yorumu',
      'ferritin ve B12 nöropsikiyatrik eksikliği',
      'prolaktin yüksekliği ve antipsikotikler',
      'sodyum SIADH ve hiponatremi takibi',
      'HbA1c ve lipid metabolik izlem'
    ],
    abbreviations: ['TSH', 'fT4', 'ANC', 'TDM', 'CRP', 'HbA1c', 'MCV'],
    synonyms: ['terapötik ilaç izlemi referans atlası', 'psikiyatride laboratuvar tetkikleri'],
    naturalLanguageQuestions: [
      'Lityum kan düzeyi kaç olmalı ve ne zaman alınır?',
      'Psikiyatrik hastalarda ferritin, B12 ve TSH neden istenir?'
    ],
    relatedEntities: ['tsh', 'ferritin', 'vitamin-b12', 'prolactin', 'lithium', 'clozapine', 'anc']
  },
  {
    id: 'lab-atlas-en',
    category: 'CLINICAL_SCALE_CALCULATOR',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/clinical/laboratory',
    primaryKeyword: 'LabAtlas clinical laboratory reference intervals and TDM',
    secondaryKeywords: [
      'lithium 12-hour trough therapeutic drug monitoring',
      'clozapine ANC hematologic safety thresholds',
      'prolactin elevation from D2 antagonist antipsychotics',
      'TSH and free T4 psychiatric workup',
      'ferritin deficiency in akathisia and RLS',
      'serum sodium SIADH monitoring on SSRIs',
      'phosphate refeeding syndrome biomarker'
    ],
    abbreviations: ['TDM', 'ANC', 'TSH', 'fT4', 'HbA1c', 'eGFR', 'CRP'],
    synonyms: ['psychiatric laboratory workup reference', 'therapeutic drug monitoring ranges'],
    naturalLanguageQuestions: [
      'What is the therapeutic target range for serum lithium 12h trough?',
      'Why check prolactin, TSH, and ferritin in psychiatric evaluations?'
    ],
    relatedEntities: ['tsh', 'ferritin', 'vitamin-b12', 'prolactin', 'lithium', 'clozapine', 'anc']
  },
  {
    id: 'medpsych-nexus-tr',
    category: 'SPECIAL_POPULATION',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik/sistemik-tip',
    primaryKeyword: 'MedPsych Nexus sistemik tıp ve organik ayırıcı tanı',
    secondaryKeywords: [
      'hipotiroidi ve depresyon ilişkisi',
      'hipertiroidi panik ve mani taklidi',
      'kronik böbrek hastalığında lityum kullanımı',
      'karaciğer yetmezliğinde psikotrop dozajı',
      'QTc uzaması ve torsades de pointes riski',
      'B12 eksikliği bilişsel bozukluk ve psikoz'
    ],
    abbreviations: ['CLP', 'KBH', 'QTc', 'SIADH', 'HPA'],
    synonyms: ['tıbbi hastalıkların psikiyatrik yansımaları', 'konsültasyon liyezon klinik kılavuzu'],
    naturalLanguageQuestions: [
      'Hangi tıbbi hastalıklar depresyon veya anksiyeteyi taklit eder?',
      'Böbrek veya karaciğer yetmezliğinde psikotrop seçimi nasıl yapılır?'
    ],
    relatedEntities: ['hypothyroidism', 'hyperthyroidism', 'chronic-kidney-disease', 'hepatic-impairment']
  },
  {
    id: 'medpsych-nexus-en',
    category: 'SPECIAL_POPULATION',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/clinical/systemic-medicine',
    primaryKeyword: 'MedPsych Nexus systemic medicine and psychiatric differentials',
    secondaryKeywords: [
      'hypothyroidism mimicking major depression',
      'hyperthyroidism panic and mania differential',
      'psychotropic dosing in chronic kidney disease',
      'hepatic encephalopathy and liver impairment psychopharmacology',
      'B12 deficiency neuropsychiatric syndromes',
      'QTc prolongation cardiac safety in psychiatry'
    ],
    abbreviations: ['CLP', 'CKD', 'DILI', 'SIADH', 'QTc'],
    synonyms: ['consultation-liaison medical psychiatry', 'organic causes of psychiatric symptoms'],
    naturalLanguageQuestions: [
      'Which systemic medical conditions mimic psychiatric disorders?',
      'How are psychotropic medications adjusted in renal or hepatic impairment?'
    ],
    relatedEntities: ['hypothyroidism', 'hyperthyroidism', 'chronic-kidney-disease', 'hepatic-impairment']
  },
  {
    id: 'prescribing-assistant-tr',
    category: 'PSYCHOPHARMACOLOGY_MEDICATION',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'medication_information',
    canonicalPath: '/receteleme-asistani',
    primaryKeyword: 'psikotrop reçeteleme asistanı ve organ güvenliği',
    secondaryKeywords: [
      'renal yetmezlikte psikiyatri ilaçları',
      'hepatik yetmezlikte antidepresan seçimi',
      'kardiyak QTc güvenliği ve psikotroplar',
      'psikiyatri ilaçları yan yana karşılaştırma'
    ],
    abbreviations: ['CrCl', 'Child-Pugh', 'QTc', 'CYP450'],
    synonyms: ['organ fonksiyonuna göre psikotrop seçimi'],
    naturalLanguageQuestions: ['Böbrek, karaciğer ve kalp hastalıklarında psikotrop ilaç güvenliği nasıl değerlendirilir?'],
    relatedEntities: ['lithium', 'sertraline', 'quetiapine', 'paliperidone']
  },
  {
    id: 'prescribing-assistant-en',
    category: 'PSYCHOPHARMACOLOGY_MEDICATION',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'medication_information',
    canonicalPath: '/en/prescribing-assistant',
    primaryKeyword: 'psychotropic prescribing assistant organ safety',
    secondaryKeywords: [
      'psychotropic prescribing in renal impairment',
      'antidepressants and antipsychotics in hepatic disease',
      'cardiac QTc monitoring psychopharmacology',
      'side-by-side psychotropic medication comparison'
    ],
    abbreviations: ['CrCl', 'Child-Pugh', 'QTc', 'CYP450'],
    synonyms: ['organ-guided psychiatric prescribing tool'],
    naturalLanguageQuestions: ['How do renal, hepatic, and cardiac profiles guide psychotropic prescribing?'],
    relatedEntities: ['lithium', 'sertraline', 'quetiapine', 'paliperidone']
  },
  {
    id: 'evidence-hub-tr',
    category: 'RESEARCH_TRIALS',
    language: 'tr',
    audience: 'academic',
    searchIntent: 'academic_research',
    canonicalPath: '/kanit-merkezi',
    primaryKeyword: 'psikiyatri kanıt merkezi ve kılavuz karşılaştırma',
    secondaryKeywords: [
      'APA CANMAT NICE WFSBP kılavuz karşılaştırması',
      'FDA EMA TİTCK psikotrop güvenlik güncellemeleri',
      'psikiyatri klinik araştırma özetleri',
      'Academix 2.0 kanıt merceği ve A-Z akademik dizin',
      'psikiyatrik araştırma metodolojisi ve GRADE kanıt düzeyleri'
    ],
    abbreviations: ['APA', 'CANMAT', 'NICE', 'WFSBP', 'FDA', 'EMA', 'GRADE', 'CEBM'],
    synonyms: ['kanıta dayalı psikiyatri merkezi', 'academix hub', 'kanıt merceği', 'akademik dizin'],
    naturalLanguageQuestions: ['APA, CANMAT ve NICE psikiyatri kılavuzları arasındaki temel farklar nelerdir?'],
    relatedEntities: ['references', 'research']
  },
  {
    id: 'evidence-hub-en',
    category: 'RESEARCH_TRIALS',
    language: 'en',
    audience: 'academic',
    searchIntent: 'academic_research',
    canonicalPath: '/en/evidence-hub',
    primaryKeyword: 'psychiatry evidence hub and guideline comparison',
    secondaryKeywords: [
      'APA CANMAT NICE WFSBP guideline comparison',
      'FDA EMA MHRA psychiatric medication safety alerts',
      'clinical trial synthesis psychiatry',
      'Academix 2.0 evidence lens and A-Z academic index',
      'psychiatric research methodology and GRADE certainty levels'
    ],
    abbreviations: ['APA', 'CANMAT', 'NICE', 'WFSBP', 'FDA', 'EMA', 'MHRA', 'GRADE', 'CEBM'],
    synonyms: ['evidence-based psychiatry synthesis hub', 'academix hub', 'evidence lens', 'academic index'],
    naturalLanguageQuestions: ['How do APA, CANMAT, NICE, and WFSBP clinical guidelines compare?'],
    relatedEntities: ['references', 'research']
  },
  {
    id: 'evidence-constellation-tr',
    category: 'ACADEMIC_EVIDENCE',
    language: 'tr',
    audience: 'academic',
    searchIntent: 'academic_research',
    canonicalPath: '/kanit-agi',
    primaryKeyword: 'psikiyatri kanıt ağı ve bilimsel ilişki haritası',
    secondaryKeywords: [
      'psikiyatrik bozukluk ilaç nörobiyoloji bağlantı haritası',
      'academix kanıt ağı ve kılavuz ilişkileri',
      'psikofarmakoloji literatür ve kaynak doğrulama ağı',
      'DSM-5-TR ICD-11 nörobilim kılavuz bağlantıları'
    ],
    abbreviations: ['DSM-5-TR', 'ICD-11', 'CYP450', 'DOI', 'PMID'],
    synonyms: ['kanıt ağı', 'bilimsel kanıt ağı', 'psikiyatri bilgi ağı', 'kanıt merceği ağı'],
    naturalLanguageQuestions: ['Psikiyatrik bozukluklar, ilaçlar, nörobiyoloji ve kılavuzlar birbirine nasıl bağlanır?'],
    relatedEntities: ['mdd', 'lithium', 'sertraline']
  },
  {
    id: 'evidence-constellation-en',
    category: 'ACADEMIC_EVIDENCE',
    language: 'en',
    audience: 'academic',
    searchIntent: 'academic_research',
    canonicalPath: '/en/evidence-constellation',
    primaryKeyword: 'psychiatry evidence constellation and scientific knowledge network',
    secondaryKeywords: [
      'psychiatric disorder medication neurobiology knowledge graph',
      'academix evidence constellation and guideline links',
      'psychopharmacology citation and evidence lens network',
      'DSM-5-TR ICD-11 neurobiology clinical linkage map'
    ],
    abbreviations: ['DSM-5-TR', 'ICD-11', 'CYP450', 'DOI', 'PMID'],
    synonyms: ['evidence constellation', 'psychiatry knowledge network', 'evidence graph'],
    naturalLanguageQuestions: ['How are psychiatric disorders, medications, neurobiology, and guidelines connected?'],
    relatedEntities: ['mdd', 'lithium', 'sertraline']
  },
  {
    id: 'merak-tr',
    category: 'PSYCHIATRY_AZ',
    language: 'tr',
    audience: 'both',
    searchIntent: 'general_informational',
    canonicalPath: '/merak',
    primaryKeyword: 'merak psikiyatri fenomenoloji ve nadir sendrom keşfi',
    secondaryKeywords: [
      'nadir nöropsikiyatrik sendromlar ve algı fenomenleri',
      'bellek yanılsamaları bilişsel anomaliler',
      'kültürel psikiyatri kavramları ve psikopatoloji terimleri'
    ],
    abbreviations: ['DSM-5-TR', 'ICD-11'],
    synonyms: ['merak laboratuvarı', 'psikopatoloji keşif alanı', 'fenomenoloji sözlüğü'],
    naturalLanguageQuestions: ['Nadir psikiyatrik fenomenler, algı yanılsamaları ve bilişsel sendromlar nelerdir?'],
    relatedEntities: ['capgras', 'jamais-vu', 'mythomania']
  },
  {
    id: 'merak-en',
    category: 'PSYCHIATRY_AZ',
    language: 'en',
    audience: 'both',
    searchIntent: 'general_informational',
    canonicalPath: '/en/curiosity',
    primaryKeyword: 'the curiosity lab psychiatric phenomenology discovery',
    secondaryKeywords: [
      'rare neuropsychiatric syndromes and perceptual phenomena',
      'memory illusions cognitive anomalies and psychopathology',
      'culture-bound psychiatric concepts and clinical phenomenology'
    ],
    abbreviations: ['DSM-5-TR', 'ICD-11'],
    synonyms: ['curiosity lab', 'phenomenology discovery', 'rare psychiatric phenomena'],
    naturalLanguageQuestions: ['What are rare psychiatric phenomena, perceptual anomalies, and cognitive illusions?'],
    relatedEntities: ['capgras', 'jamais-vu', 'mythomania']
  },
  {
    id: 'neuropsychiatry-tr',
    category: 'NEUROPSYCHIATRY',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/noropsikiyatri',
    primaryKeyword: 'klinik nöropsikiyatri merkezi 12 alan 96 başlık',
    secondaryKeywords: [
      'nörodejeneratif demans davranışsal belirtiler',
      'otoimmün ensefalit ve organik psikoz ayırıcı tanısı',
      'fonksiyonel nörolojik bozukluk ve epilepsi psikiyatrisi',
      'EEG MRI PET nöropsikiyatrik biyobelirteçler'
    ],
    abbreviations: ['FND', 'PNES', 'NMDAR', 'EEG', 'FDG-PET', 'DSM-5-TR'],
    synonyms: ['nöropsikiyatri portali', 'organik psikiyatri rehberi'],
    naturalLanguageQuestions: ['Otoimmün ensefalit, epilepsi ve nörodejeneratif hastalıklarda psikiyatrik ayırıcı tanı nasıl yapılır?'],
    relatedEntities: ['otoimmun-ensefalit', 'deliryum', 'katatoni']
  },
  {
    id: 'neuropsychiatry-en',
    category: 'NEUROPSYCHIATRY',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/neuropsychiatry',
    primaryKeyword: 'clinical neuropsychiatry 12 domains and 96 dossiers',
    secondaryKeywords: [
      'neurodegenerative disorders behavioral neurology psychiatry',
      'autoimmune encephalitis psychosis organic differential',
      'functional neurological disorder and epilepsy psychiatry',
      'neuroimaging EEG CSF biomarkers clinical reference'
    ],
    abbreviations: ['FND', 'PNES', 'NMDAR', 'EEG', 'FDG-PET', 'ICD-11'],
    synonyms: ['behavioral neurology psychiatry reference', 'neuropsychiatry clinical atlas'],
    naturalLanguageQuestions: ['How should clinicians evaluate autoimmune encephalitis, FND, and neuropsychiatric syndromes?'],
    relatedEntities: ['delirium', 'catatonia', 'autoimmune-encephalitis']
  },
  {
    id: 'sexual-health-tr',
    category: 'PSYCHOSEXUAL_MEDICINE',
    language: 'tr',
    audience: 'both',
    searchIntent: 'patient_education',
    canonicalPath: '/cinsellik-ve-psikoloji',
    primaryKeyword: 'psikoseksüel tıp ve cinsel sağlık psikiyatri rehberi',
    secondaryKeywords: [
      'antidepresanlara bağlı cinsel yan etkiler ve yönetim',
      'performans kaygısı vajinismus ve erektil disfonksiyon psikiyatrisi',
      'bağlanma travma ve cinsel işlev bozuklukları'
    ],
    abbreviations: ['PED', 'PSSD', 'SSRI'],
    synonyms: ['cinsellik ve psikoloji merkezi', 'cinsel işlev bozuklukları rehberi'],
    naturalLanguageQuestions: ['Psikiyatrik ilaçların cinsel yan etkileri ve psikoseksüel bozukluklar nasıl değerlendirilir?'],
    relatedEntities: ['ssri-cinsel-yan-etki', 'anksiyete', 'depresyon']
  },
  {
    id: 'sexual-health-en',
    category: 'PSYCHOSEXUAL_MEDICINE',
    language: 'en',
    audience: 'both',
    searchIntent: 'patient_education',
    canonicalPath: '/en/sexuality-and-psychology',
    primaryKeyword: 'psychosexual medicine and sexual health psychiatry',
    secondaryKeywords: [
      'SSRI sexual side effects clinical management',
      'performance anxiety erectile dysfunction vaginismus psychiatry',
      'attachment trauma and sexual function disorders'
    ],
    abbreviations: ['PED', 'PSSD', 'SSRI'],
    synonyms: ['sexuality and psychology hub', 'psychosexual psychiatry reference'],
    naturalLanguageQuestions: ['How are antidepressant-associated sexual side effects and psychosexual concerns evaluated?'],
    relatedEntities: ['ssri', 'anxiety', 'depression']
  },
  {
    id: 'psychodynamic-tr',
    category: 'PSYCHODYNAMIC_CONCEPT',
    language: 'tr',
    audience: 'both',
    searchIntent: 'general_informational',
    canonicalPath: '/psikodinamik',
    primaryKeyword: 'psikodinamik psikiyatri savunma mekanizmaları ve kuramlar',
    secondaryKeywords: [
      'bilinçdışı aktarım karşı aktarım ve nesne ilişkileri',
      'olgun nevrotik ve ilkel savunma mekanizmaları',
      'Freud Klein Winnicott Kohut Jung psikodinamik formülasyon'
    ],
    abbreviations: ['OPD', 'PDM-2'],
    synonyms: ['psikodinamik içgörüler', 'ego savunma mekanizmaları rehberi'],
    naturalLanguageQuestions: ['Psikodinamik savunma mekanizmaları, aktarım ve nesne ilişkileri klinikte ne anlama gelir?'],
    relatedEntities: ['bolme', 'yansitma', 'aktarim']
  },
  {
    id: 'psychodynamic-en',
    category: 'PSYCHODYNAMIC_CONCEPT',
    language: 'en',
    audience: 'both',
    searchIntent: 'general_informational',
    canonicalPath: '/en/psychodynamic',
    primaryKeyword: 'psychodynamic psychiatry ego defenses and clinical formulation',
    secondaryKeywords: [
      'transference countertransference object relations attachment',
      'mature neurotic and primitive ego defense mechanisms',
      'Freud Klein Winnicott Kohut psychodynamic theory'
    ],
    abbreviations: ['OPD', 'PDM-2'],
    synonyms: ['psychodynamic insights archive', 'ego defence mechanisms guide'],
    naturalLanguageQuestions: ['How do psychodynamic defense mechanisms, transference, and object relations inform care?'],
    relatedEntities: ['splitting', 'projection', 'transference']
  },
  {
    id: 'child-psychiatry-tr',
    category: 'SPECIAL_POPULATION',
    language: 'tr',
    audience: 'both',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/cocuk-ergen-psikiyatrisi',
    primaryKeyword: 'çocuk ve ergen ruh sağlığı gelişimsel psikiyatri rehberi',
    secondaryKeywords: [
      'çocuklarda DEHB otizm spektrum bozukluğu ve öğrenme güçlüğü',
      'ergen depresyonu okul reddi ve gelişimsel psikopatoloji',
      'pediatrik psikofarmakoloji güvenlik ve aile rehberliği'
    ],
    abbreviations: ['DEHB', 'OSB', 'DSM-5-TR'],
    synonyms: ['çocuk ergen psikiyatri portali', 'gelişimsel psikiyatri merkezi'],
    naturalLanguageQuestions: ['Çocuk ve ergenlerde DEHB, otizm ve duygudurum belirtileri nasıl değerlendirilir?'],
    relatedEntities: ['dehb', 'otizm', 'ergenlik']
  },
  {
    id: 'child-psychiatry-en',
    category: 'SPECIAL_POPULATION',
    language: 'en',
    audience: 'both',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/child-adolescent-psychiatry',
    primaryKeyword: 'child and adolescent psychiatry developmental reference',
    secondaryKeywords: [
      'pediatric ADHD autism spectrum disorder paediatric psychopharmacology',
      'adolescent mood anxiety school refusal assessment',
      'developmental psychopathology and family psychoeducation'
    ],
    abbreviations: ['ADHD', 'ASD', 'DSM-5-TR'],
    synonyms: ['pediatric psychiatry portal', 'paediatric child and adolescent mental health'],
    naturalLanguageQuestions: ['How are pediatric ADHD, autism spectrum, and adolescent mood presentations assessed?'],
    relatedEntities: ['adhd', 'autism', 'adolescent']
  },
  {
    id: 'thought-disorder-tr',
    category: 'PSYCHOPATHOLOGY_MSE',
    language: 'tr',
    audience: 'both',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/bireysel/belirtiler/kardiyak-paraklinik-parafazi-konfab',
    primaryKeyword: 'düşünce bozukluğu ve formal düşünce süreci muayenesi',
    secondaryKeywords: [
      'formal düşünce bozukluğu belirtileri',
      'teğetsel konuşma çevresel düşünce raydan çıkma',
      'çağrışım gevşekliği ve düşünce akışı',
      'ruhsal durum muayenesinde düşünce değerlendirmesi'
    ],
    abbreviations: ['MSE', 'RDM'],
    synonyms: ['düşünce akışı bozukluğu', 'formal düşünce bozuklukları'],
    naturalLanguageQuestions: [
      'Formal düşünce bozukluğu nedir ve MSE muayenesinde nasıl ayrıştırılır?',
      'Teğetsel düşünce ile çevresel düşünce arasındaki fark nedir?'
    ],
    relatedEntities: ['schizophrenia', 'catatonia', 'mse']
  },
  {
    id: 'thought-disorder-en',
    category: 'PSYCHOPATHOLOGY_MSE',
    language: 'en',
    audience: 'both',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/everyone/symptoms/tangential-vs-circumstantial-vs-derailment',
    primaryKeyword: 'formal thought disorder and speech disorganization in psychiatry',
    secondaryKeywords: [
      'thought disorder symptoms clinical definition',
      'tangential vs circumstantial thinking derailment',
      'loosening of associations flight of ideas',
      'mental status examination thought process'
    ],
    abbreviations: ['MSE', 'FTD'],
    synonyms: ['formal thought disorder', 'disorganized thought process'],
    naturalLanguageQuestions: [
      'What is formal thought disorder in psychiatry?',
      'How do tangentiality, circumstantiality, and derailment differ on the MSE?'
    ],
    relatedEntities: ['schizophrenia', 'catatonia', 'mse']
  },
  {
    id: 'ect-neuromodulation-tr',
    category: 'NEUROSCIENCE_PHARMACOLOGY',
    language: 'tr',
    audience: 'both',
    searchIntent: 'patient_education',
    canonicalPath: '/bireysel/belirtiler/kardiyak-elektrokonvulsif-tedavi-mitleri',
    primaryKeyword: 'elektrokonvülsif terapi (EKT) endikasyonları ve güvenliği',
    secondaryKeywords: [
      'elektrokonvülsif tedavi nedir nasıl uygulanır',
      'EKT modern anestezi ve kas gevşetici güvenliği',
      'dirençli depresyon katatoni ve ağır manide EKT',
      'EKT bilişsel bellek yan etkileri ve kılavuz kanıtları'
    ],
    abbreviations: ['EKT', 'rTMS'],
    synonyms: ['elektrokonvülsif tedavi', 'EKT tedavisi'],
    naturalLanguageQuestions: [
      'Elektrokonvülsif terapi (EKT) nedir ve hangi durumlarda uygulanır?',
      'Modern EKT tedavisi güvenli midir?'
    ],
    relatedEntities: ['catatonia', 'mdd', 'neuromodulation']
  },
  {
    id: 'ect-neuromodulation-en',
    category: 'NEUROSCIENCE_PHARMACOLOGY',
    language: 'en',
    audience: 'both',
    searchIntent: 'patient_education',
    canonicalPath: '/en/everyone/symptoms/ect-myths-vs-modern-anesthesia-evidence',
    primaryKeyword: 'electroconvulsive therapy (ECT) clinical evidence and safety',
    secondaryKeywords: [
      'what is electroconvulsive therapy ECT',
      'modern modified ECT anesthesia and muscle relaxation',
      'ECT indications treatment-resistant depression catatonia',
      'electroconvulsive therapy cognitive side effects evidence'
    ],
    abbreviations: ['ECT', 'rTMS'],
    synonyms: ['electroconvulsive treatment', 'modified ECT'],
    naturalLanguageQuestions: [
      'What is electroconvulsive therapy (ECT) and when is it recommended?',
      'How safe is modern electroconvulsive therapy with anesthesia?'
    ],
    relatedEntities: ['catatonia', 'mdd', 'neuromodulation']
  },
  {
    id: 'fnd-disorder-tr',
    category: 'CLINICAL_DISORDER',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik/tanilar/fnd_conversion',
    primaryKeyword: 'fonksiyonel nörolojik bozukluk (FND / konversiyon) tanı ve yaklaşım',
    secondaryKeywords: [
      'fonksiyonel nörolojik semptom bozukluğu DSM-5-TR',
      'Hoover bulgusu pozitif klinik işaretler',
      'fonksiyonel nöbetler PNES ayırıcı tanısı',
      'konversiyon bozukluğu tanı iletişimi ve rehabilitasyon'
    ],
    abbreviations: ['FND', 'PNES', 'DSM-5-TR', 'ICD-11'],
    synonyms: ['konversiyon bozukluğu', 'fonksiyonel nörolojik semptom bozukluğu'],
    naturalLanguageQuestions: [
      'Fonksiyonel nörolojik bozukluk (FND) nasıl tanınır ve Hoover bulgusu nedir?'
    ],
    relatedEntities: ['neuropsychiatry', 'pnes', 'dissociation']
  },
  {
    id: 'fnd-disorder-en',
    category: 'CLINICAL_DISORDER',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/clinical/disorders/fnd_conversion',
    primaryKeyword: 'functional neurological disorder (FND / conversion) diagnosis and management',
    secondaryKeywords: [
      'functional disorder neurology psychiatry intersection',
      'functional neurological symptom disorder DSM-5-TR',
      'Hoover sign and positive rule-in clinical signs',
      'functional seizures PNES differential diagnosis'
    ],
    abbreviations: ['FND', 'PNES', 'DSM-5-TR', 'ICD-11'],
    synonyms: ['functional disorder', 'conversion disorder', 'functional neurological symptom disorder'],
    naturalLanguageQuestions: [
      'What is functional neurological disorder (FND) and how are positive signs evaluated?'
    ],
    relatedEntities: ['neuropsychiatry', 'pnes', 'dissociation']
  },
  {
    id: 'salience-network-tr',
    category: 'NEUROSCIENCE_PHARMACOLOGY',
    language: 'tr',
    audience: 'both',
    searchIntent: 'medical_student_education',
    canonicalPath: '/bireysel/belirtiler/salience-agi-belirginlik',
    primaryKeyword: 'belirginlik ağı (salience network) ve üçlü beyin ağı modeli',
    secondaryKeywords: [
      'anterior insula ve dorsal anterior singulat korteks dACC',
      'DMN ve yürütücü kontrol ağı CEN geçiş anahtarı',
      'psikiyatride üçlü ağ modeli nörobiyolojisi',
      'anksiyete psikoz ve depresyonda belirginlik ağı'
    ],
    abbreviations: ['SN', 'DMN', 'CEN', 'dACC'],
    synonyms: ['salience ağı', 'belirginlik ağı nörobiyolojisi'],
    naturalLanguageQuestions: [
      'Belirginlik ağı (salience network) nedir ve DMN ile CEN arasında nasıl geçiş sağlar?'
    ],
    relatedEntities: ['dmn', 'cen', 'neuroscience']
  },
  {
    id: 'salience-network-en',
    category: 'NEUROSCIENCE_PHARMACOLOGY',
    language: 'en',
    audience: 'both',
    searchIntent: 'medical_student_education',
    canonicalPath: '/en/everyone/symptoms/salience-network-insula-dacc',
    primaryKeyword: 'salience network (anterior insula and dACC) triple network model',
    secondaryKeywords: [
      'salience network neurobiology in psychiatry',
      'triple network model DMN salience CEN switching',
      'anterior insula dorsal anterior cingulate cortex',
      'aberrant salience network psychosis anxiety mood'
    ],
    abbreviations: ['SN', 'DMN', 'CEN', 'dACC'],
    synonyms: ['brain salience network', 'Menon triple network model'],
    naturalLanguageQuestions: [
      'What is the salience network in neuroscience and psychiatry?'
    ],
    relatedEntities: ['dmn', 'cen', 'neuroscience']
  },
  {
    id: 'adverse-effects-atlas-tr',
    category: 'MEDICATION_MONOGRAPH',
    language: 'tr',
    audience: 'both',
    searchIntent: 'medication_information',
    canonicalPath: '/ilaclarin-psikiyatrik-yan-etkileri',
    primaryKeyword: 'psikiyatri dışı ilaçların psikiyatrik yan etkileri ve güvenlik kanıt atlası',
    secondaryKeywords: [
      'GLP-1 agonistleri depresyon ve intihar riski',
      'finasterid ve izotretinoin psikiyatrik yan etkileri',
      'montelukast kortikosteroid florokinolon ruhsal etkiler',
      'ilaç kaynaklı mani psikoz ve anksiyete'
    ],
    abbreviations: ['GLP-1', 'FDA', 'EMA', 'FAERS'],
    synonyms: ['ilaçların psikiyatrik yan etkileri', 'farmakovijilans ruhsal güvenlik atlası'],
    naturalLanguageQuestions: [
      'Hangi psikiyatri dışı ilaçlar depresyon, anksiyete veya mani yapabilir?'
    ],
    relatedEntities: ['semaglutid', 'izotretinoin', 'finasterid', 'montelukast', 'kortikosteroid']
  },
  {
    id: 'adverse-effects-atlas-en',
    category: 'MEDICATION_MONOGRAPH',
    language: 'en',
    audience: 'both',
    searchIntent: 'medication_information',
    canonicalPath: '/en/psychiatric-side-effects-of-medications',
    primaryKeyword: 'psychiatric side effects of non-psychiatric medications evidence atlas',
    secondaryKeywords: [
      'GLP-1 receptor agonists depression suicidality pharmacovigilance',
      'isotretinoin finasteride montelukast psychiatric safety',
      'corticosteroid-induced mania psychosis depression',
      'beta blockers statins fluoroquinolones neuropsychiatric risks'
    ],
    abbreviations: ['GLP-1', 'FDA', 'EMA', 'MHRA'],
    synonyms: ['psychiatric adverse effects atlas', 'drug-induced depression anxiety mania'],
    naturalLanguageQuestions: [
      'Which non-psychiatric medications can cause depression, anxiety, insomnia, or mania?'
    ],
    relatedEntities: ['semaglutide', 'isotretinoin', 'finasteride', 'montelukast', 'corticosteroids']
  },
  {
    id: 'sleep-dora-insomnia-tr',
    category: 'CLINICAL_DISORDER',
    language: 'tr',
    audience: 'both',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik/tanilar/insomnia',
    primaryKeyword: 'kronik insomni bozukluğu, BDT-İ ve DORA oreksin tedavileri',
    secondaryKeywords: [
      'kronik uykusuzluk DSM-5-TR tanı kriterleri',
      'BDT-İ uyku kısıtlama ve uyaran kontrolü',
      'daridorexant suvorexant lemborexant mekanizması',
      'melatonin ve sirkadiyen ritim uyku bozuklukları'
    ],
    abbreviations: ['BDT-İ', 'CBT-I', 'DORA', 'DSM-5-TR'],
    synonyms: ['kronik uykusuzluk tedavisi', 'insomni BDT-İ kılavuzu'],
    naturalLanguageQuestions: [
      'Kronik uykusuzlukta birinci basamak tedavi neden uyku ilacı değil BDT-İ dir?'
    ],
    relatedEntities: ['insomnia', 'daridorexant', 'melatonin']
  },
  {
    id: 'sleep-dora-insomnia-en',
    category: 'CLINICAL_DISORDER',
    language: 'en',
    audience: 'both',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/clinical/disorders/insomnia',
    primaryKeyword: 'chronic insomnia disorder CBT-I and DORA orexin treatments',
    secondaryKeywords: [
      'chronic insomnia DSM-5-TR ICD-11 diagnostic criteria',
      'cognitive behavioral therapy for insomnia CBT-I protocol',
      'dual orexin receptor antagonists daridorexant lemborexant suvorexant',
      'circadian rhythm and hyperarousal differential diagnosis'
    ],
    abbreviations: ['CBT-I', 'DORA', 'DSM-5-TR', 'ICD-11'],
    synonyms: ['chronic insomnia clinical guide', 'orexin antagonist sleep medications'],
    naturalLanguageQuestions: [
      'Why is CBT-I first-line treatment for chronic insomnia and when are DORAs considered?'
    ],
    relatedEntities: ['insomnia', 'daridorexant', 'suvorexant']
  },
  {
    id: 'perinatal-psychiatry-tr',
    category: 'SPECIAL_POPULATION',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/klinik/ozel-alanlar/perinatal-pregnancy',
    primaryKeyword: 'gebelik ve emzirme döneminde psikiyatri ve psikotrop güvenliği',
    secondaryKeywords: [
      'perinatal depresyon ve postpartum psikoz yönetimi',
      'gebelikte SSRI lityum valproat risk analizi',
      'emzirme döneminde psikotrop ilaç LactMed',
      'zuranolon ve perinatal ruh sağlığı kılavuzları'
    ],
    abbreviations: ['EPDS', 'LactMed', 'NICE NG192'],
    synonyms: ['perinatal psikiyatri rehberi', 'gebelikte antidepresan kullanımı'],
    naturalLanguageQuestions: [
      'Gebelik ve emzirme döneminde antidepresan ve duygudurum dengeleyici güvenliği nasıl değerlendirilir?'
    ],
    relatedEntities: ['epds', 'lithium', 'valproate', 'zuranolone']
  },
  {
    id: 'perinatal-psychiatry-en',
    category: 'SPECIAL_POPULATION',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'physician_clinical_reference',
    canonicalPath: '/en/clinical/special-areas/perinatal-pregnancy',
    primaryKeyword: 'perinatal psychiatry, pregnancy and lactation psychotropic safety',
    secondaryKeywords: [
      'perinatal depression and postpartum psychosis clinical management',
      'SSRI lithium valproate pregnancy teratogenicity counseling',
      'breastfeeding psychiatric medication LactMed RID',
      'zuranolone postpartum depression clinical evidence'
    ],
    abbreviations: ['EPDS', 'LactMed', 'RID', 'NICE'],
    synonyms: ['perinatal psychopharmacology guide', 'antidepressants in pregnancy and lactation'],
    naturalLanguageQuestions: [
      'How are SSRIs, lithium, and antipsychotics managed during pregnancy and breastfeeding?'
    ],
    relatedEntities: ['epds', 'lithium', 'valproate', 'zuranolone']
  },
  {
    id: 'clozapine-lithium-tdm-tr',
    category: 'CLINICAL_SCALE_CALCULATOR',
    language: 'tr',
    audience: 'clinician',
    searchIntent: 'clinical_tool_usage',
    canonicalPath: '/klinik/tablolar',
    primaryKeyword: 'lityum ve klozapin terapötik ilaç izlemi (TDM) ve toksisite protokolleri',
    secondaryKeywords: [
      'klozapin ANC nötrofil ve miyokardit CRP troponin izlemi',
      'lityum serum düzeyi eGFR tiroid paratiroid izlemi',
      'antipsikotik klorpromazin eşdeğerlik ve QTc hesaplama',
      'antidepresan geçiş ve hiperbolik azaltma tabloları'
    ],
    abbreviations: ['TDM', 'ANC', 'QTc', 'CrCl', 'EXTRIP'],
    synonyms: ['klozapin izlem protokolü', 'lityum kan düzeyi izlemi'],
    naturalLanguageQuestions: [
      'Lityum ve klozapin tedavisinde zorunlu laboratuvar ve kardiyak izlem kuralları nelerdir?'
    ],
    relatedEntities: ['clozapine', 'lithium', 'qtc', 'crcl']
  },
  {
    id: 'clozapine-lithium-tdm-en',
    category: 'CLINICAL_SCALE_CALCULATOR',
    language: 'en',
    audience: 'clinician',
    searchIntent: 'clinical_tool_usage',
    canonicalPath: '/en/clinical/calculators',
    primaryKeyword: 'lithium and clozapine therapeutic drug monitoring (TDM) and clinical safety matrices',
    secondaryKeywords: [
      'clozapine ANC neutrophil monitoring myocarditis troponin CRP',
      'lithium 12-hour trough level renal eGFR EXTRIP dialysis criteria',
      'antipsychotic chlorpromazine dose equivalence and QTc risk',
      'antidepressant cross-tapering washout and MAOI safety tables'
    ],
    abbreviations: ['TDM', 'ANC', 'QTc', 'CrCl', 'EXTRIP'],
    synonyms: ['clozapine monitoring matrix', 'lithium therapeutic drug monitoring table'],
    naturalLanguageQuestions: [
      'What are the baseline and ongoing lab monitoring protocols for clozapine and lithium?'
    ],
    relatedEntities: ['clozapine', 'lithium', 'qtc', 'crcl']
  },
  {
    id: 'psychotherapy-modalities-en',
    category: 'PSYCHOTHERAPY_APPROACH',
    language: 'en',
    audience: 'both',
    searchIntent: 'patient_education',
    canonicalPath: '/en/everyone/therapies',
    primaryKeyword: 'evidence-based psychotherapy modalities CBT ERP DBT EMDR IPT ACT',
    secondaryKeywords: [
      'cognitive behavioral therapy CBT clinical indications',
      'exposure and response prevention ERP for OCD',
      'dialectical behavior therapy DBT borderline emotional regulation',
      'EMDR trauma-focused psychotherapy and schema therapy'
    ],
    abbreviations: ['CBT', 'ERP', 'DBT', 'EMDR', 'ACT', 'IPT'],
    synonyms: ['types of psychotherapy clinical guide', 'choosing evidence-based therapy'],
    naturalLanguageQuestions: [
      'How do CBT, ERP, DBT, EMDR, and psychodynamic psychotherapy differ clinically?'
    ],
    relatedEntities: ['cbt', 'erp', 'dbt', 'emdr']
  },
  {
    id: 'psychotherapy-modalities-tr',
    category: 'PSYCHOTHERAPY_APPROACH',
    language: 'tr',
    audience: 'both',
    searchIntent: 'patient_education',
    canonicalPath: '/bireysel/terapiler',
    primaryKeyword: 'kanıta dayalı psikoterapi yöntemleri BDT ERP DBT EMDR şema terapi',
    secondaryKeywords: [
      'bilişsel davranışçı terapi BDT ve maruz bırakma ERP',
      'diyalektik davranışçı terapi DBT ve kabul kararlılık ACT',
      'EMDR travma terapisi ve kişilerarası terapi IPT',
      'psikodinamik ve destekleyici psikoterapi endikasyonları'
    ],
    abbreviations: ['BDT', 'ERP', 'DBT', 'EMDR', 'ACT', 'IPT'],
    synonyms: ['psikoterapi türleri rehberi', 'hangi psikoterapi yöntemi seçilir'],
    naturalLanguageQuestions: [
      'BDT, ERP, DBT, EMDR ve psikodinamik psikoterapi hangi durumlarda tercih edilir?'
    ],
    relatedEntities: ['bdt', 'erp', 'dbt', 'emdr']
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
  },
  {
    id: 'conv-dehb-belirtileri',
    language: 'tr',
    expressions: ['dehb belirtileri nelerdir', 'dehb nedir yetişkinlerde', 'adhd symptoms in adults', 'what are adhd symptoms'],
    targetPortal: 'patient',
    targetId: 'dehb',
    titleTr: 'DEHB (Dikkat Eksikliği ve Hiperaktivite Bozukluğu) Belirtileri & Rehber',
    titleEn: 'Adult & Childhood ADHD Symptoms, Criteria & Assessment Guide',
    subtitleTr: 'Dikkatsizlik, yürütücü işlev güçlüğü, dürtüsellik, tıbbi ayırıcılar ve kanıta dayalı değerlendirme.',
    subtitleEn: 'Inattention, executive dysfunction, impulsivity, developmental criteria, and medical rule-outs.',
    clinicalCautionTr: 'Kısa tarama testleri tek başına tanı koymaz; gelişimsel öyküyle uzman hekim değerlendirmesi gerekir.',
    clinicalCautionEn: 'Screening checklists alone do not establish ADHD; structured clinical evaluation is required.',
    canonicalTr: '/bireysel/hastalik/dehb',
    canonicalEn: '/en/everyone/condition/adhd'
  },
  {
    id: 'conv-brain-fog',
    language: 'en',
    expressions: ['beyin sisi neden olur', 'why do i have brain fog', 'brain fog causes', 'zihin bulanıklığı', 'mental fog'],
    targetPortal: 'patient',
    targetId: 'belirtiler/beyin-sisi',
    titleTr: 'Beyin Sisi (Bilişsel Sis) Nedir? Nedenleri ve Klinik Yaklaşım',
    titleEn: 'Brain Fog (Cognitive Clouding): Medical & Psychiatric Causes',
    subtitleTr: 'Zihinsel yavaşlama, odaklanma ve bellek bulanıklığının uyku, tiroid, demir/B12, stres ve duygudurumla ilişkisi.',
    subtitleEn: 'Cognitive sluggishness linked to sleep disruption, thyroid/ferritin/B12 deficiencies, post-viral states, and mood.',
    clinicalCautionTr: 'Yeni başlayan veya ani ilerleyen bilişsel değişimlerde tıbbi/nörolojik inceleme önceliklidir.',
    clinicalCautionEn: 'New or rapidly worsening cognitive decline requires prompt medical and neurological workup.',
    canonicalTr: '/bireysel/belirtiler/beyin-sisi',
    canonicalEn: '/en/everyone/symptoms/brain-fog'
  },
  {
    id: 'conv-emotional-dysregulation',
    language: 'en',
    expressions: [
      'duygu düzenleme güçlüğü nedir',
      'duygularımı kontrol edemiyorum',
      'what is emotional dysregulation',
      'why do my emotions feel so intense'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/duygu-duzenleme-guclugu',
    titleTr: 'Duygu Düzenleme Güçlüğü Nedir? — Psikiyatri A–Z',
    titleEn: 'What Is Emotional Dysregulation? — Psychiatry A–Z',
    subtitleTr: 'Yoğun ve hızlı değişen duygusal tepkilerin DEHB, travma, duygudurum spektrumu ve DBT becerileriyle ilişkisi.',
    subtitleEn: 'Understanding intense emotional reactivity across mood, trauma, ADHD, and evidence-based DBT skills.',
    clinicalCautionTr: 'Duygusal dalgalanmalar tanısal bir etiket değil, klinik değerlendirmede ele alınan bir süreçtir.',
    clinicalCautionEn: 'Emotional dysregulation is a transdiagnostic feature, not a standalone diagnosis.',
    canonicalTr: '/bireysel/belirtiler/duygu-duzenleme-guclugu',
    canonicalEn: '/en/everyone/symptoms/emotional-dysregulation'
  },
  {
    id: 'conv-hypervigilance',
    language: 'en',
    expressions: ['sürekli tetikte hissediyorum', 'surekli tetikte hissediyorum', 'what is hypervigilance', 'always on edge'],
    targetPortal: 'patient',
    targetId: 'belirtiler/hipervijilans-nedir',
    titleTr: 'Hipervijilans (Aşırı Tetikte Olma) Nedir?',
    titleEn: 'What Is Hypervigilance? — Trauma & Anxiety Response',
    subtitleTr: 'Sürekli tehdit taraması, irkilme tepkisi, uyku bölünmesi ve TSSB/anksiyete ile ilişkisi.',
    subtitleEn: 'Chronic threat scanning, heightened startle, autonomic hyperarousal, and trauma recovery.',
    clinicalCautionTr: 'Fiziksel nedenler (tiroid, kafein/stimülanlar) ve uyku bozuklukları birlikte gözden geçirilir.',
    clinicalCautionEn: 'Autonomic arousal warrants reviewing medical mimics such as hyperthyroidism or stimulants.',
    canonicalTr: '/bireysel/belirtiler/hipervijilans-nedir',
    canonicalEn: '/en/everyone/symptoms/hypervigilance'
  },
  {
    id: 'conv-rejection-sensitivity',
    language: 'en',
    expressions: ['reddedilmeye aşırı hassasiyet', 'what is rejection sensitivity', 'rejection sensitive dysphoria'],
    targetPortal: 'patient',
    targetId: 'belirtiler/reddedilme-duyarliligi',
    titleTr: 'Reddedilme Duyarlılığı & Sosyal Hassasiyet Rehberi',
    titleEn: 'Rejection Sensitivity & Interpersonal Distress Guide',
    subtitleTr: 'İlişkisel reddedilme beklentisi, yoğun duygusal incinme ve klinik ayırıcı değerlendirme.',
    subtitleEn: 'Heightened emotional sensitivity to perceived rejection in mood, anxiety, ADHD, and attachment contexts.',
    clinicalCautionTr: 'Belirtiler bağlanma, kaygı ve duygudurum örüntüleriyle birlikte hekimce değerlendirilir.',
    clinicalCautionEn: 'Interpreted within overall developmental, mood, and interpersonal clinical history.',
    canonicalTr: '/bireysel/belirtiler/reddedilme-duyarliligi',
    canonicalEn: '/en/everyone/symptoms/rejection-sensitivity'
  },
  {
    id: 'conv-ssri-sexual-effects',
    language: 'tr',
    expressions: [
      'antidepresanlar cinsel isteği azaltır mı',
      'ssri cinsel yan etkiler',
      'do ssris cause sexual side effects',
      'antidepressant low libido'
    ],
    targetPortal: 'sexual_health',
    targetId: 'ssri-ve-snri-iliskili-cinsel-yan-etkiler',
    titleTr: 'SSRI ve SNRI İlişkili Cinsel Yan Etkiler — Bilimsel Rehber',
    titleEn: 'SSRI & SNRI Sexual Side Effects — Evidence-Based Guide',
    subtitleTr: 'Serotonerjik ilaçlara bağlı libido azalması, orgazm gecikmesi ve hekim eşliğinde yönetim seçenekleri.',
    subtitleEn: 'Mechanisms, clinical prevalence, and physician-guided management of antidepressant sexual side effects.',
    clinicalCautionTr: 'Cinsel yan etkiler nedeniyle ilacınızı hekime danışmadan aniden bırakmayınız.',
    clinicalCautionEn: 'Do not stop antidepressant therapy abruptly because of sexual side effects; discuss options with your prescriber.',
    canonicalTr: '/cinsellik-ve-psikoloji/ssri-ve-snri-iliskili-cinsel-yan-etkiler',
    canonicalEn: '/en/sexuality-and-psychology/ssri-and-snri-sexual-side-effects'
  },
  {
    id: 'conv-lab-ferritin',
    language: 'en',
    expressions: ['what is normal ferritin level', 'low ferritin anxiety fatigue', 'ferritin düşüklüğü belirtileri', 'ferritin kaç olmalı'],
    targetPortal: 'lab_atlas',
    targetId: 'ferritin',
    titleTr: 'Ferritin Referans Aralığı, Demir Deposu & Nöropsikiyatrik Etki',
    titleEn: 'Ferritin Reference Range, Iron Stores & Psychiatric Correlation',
    subtitleTr: 'Anemi olmadan demir eksikliği, yorgunluk, huzursuz bacak sendromu ve akatizi değerlendirmesi.',
    subtitleEn: 'Interpreting low ferritin in fatigue, RLS, akathisia, and acute-phase confounding.',
    clinicalCautionTr: 'Ferritin bir akut faz reaktanı olduğundan inflamasyon varlığında CRP ve TSAT ile yorumlanır.',
    clinicalCautionEn: 'Because ferritin is an acute-phase reactant, interpret alongside CRP and transferrin saturation.',
    canonicalTr: '/klinik/laboratuvar/ferritin',
    canonicalEn: '/en/clinical/laboratory/ferritin'
  },
  {
    id: 'conv-lab-tsh',
    language: 'en',
    expressions: ['tsh yüksekliği belirtileri', 'what does high tsh mean', 'tsh test depression lithium', 'tiroid tsh normal değerleri'],
    targetPortal: 'lab_atlas',
    targetId: 'tsh',
    titleTr: 'TSH Referans Değerleri & Psikiyatride Tiroid İzlemi',
    titleEn: 'TSH Reference Range & Thyroid Monitoring in Psychiatry',
    subtitleTr: 'Depresyon, anksiyete ve mani ayırıcı tanısı ile lityum/ketiapin tiroid izlem kuralları.',
    subtitleEn: 'First-line thyroid screening in mood differential diagnosis and lithium/quetiapine monitoring.',
    clinicalCautionTr: 'İzole TSH tek başına yeterli olmadığında serbest T4 (fT4) ile birlikte değerlendirilir.',
    clinicalCautionEn: 'Abnormal TSH values are interpreted alongside free T4 and clinical thyroid status.',
    canonicalTr: '/klinik/laboratuvar/tsh',
    canonicalEn: '/en/clinical/laboratory/tsh'
  },
  {
    id: 'conv-lab-prolactin',
    language: 'en',
    expressions: ['prolaktin yüksekliği neden olur', 'antipsychotic high prolactin', 'risperidone prolactin test'],
    targetPortal: 'lab_atlas',
    targetId: 'prolactin',
    titleTr: 'Prolaktin Düzeyi & Antipsikotik İlişkili Hiperprolaktinemi',
    titleEn: 'Serum Prolactin & Antipsychotic-Induced Hyperprolactinemia',
    subtitleTr: 'D2 antagonisti antipsikotiklerde prolaktin artışı, amenore, galaktore ve ayırıcı tanı.',
    subtitleEn: 'Monitoring D2-antagonist prolactin elevation and differentiating pituitary causes.',
    clinicalCautionTr: 'Belirgin veya persistan yüksekliklerde ilaç değişikliği kadar hipofiz değerlendirmesi de gerekir.',
    clinicalCautionEn: 'Marked or persistent hyperprolactinemia warrants ruling out non-drug pituitary etiologies.',
    canonicalTr: '/klinik/laboratuvar/prolaktin',
    canonicalEn: '/en/clinical/laboratory/prolactin'
  },
  {
    id: 'conv-medcalc-egfr',
    language: 'en',
    expressions: ['how to calculate egfr ckd epi 2021', 'ckd epi 2021 hesaplama', 'race free egfr formula'],
    targetPortal: 'medcalc_hub',
    targetId: 'ckd-epi-2021-egfr',
    titleTr: 'Yetişkin Irksız eGFR (CKD-EPI 2021) Hesaplayıcısı',
    titleEn: 'Adult Race-Free eGFR (CKD-EPI 2021) Calculator',
    subtitleTr: '2021 kreatinin bazlı ırksız denklem ile KBH evrelemesi ve lityum renal güvenliği değerlendirmesi.',
    subtitleEn: 'CKD-EPI 2021 creatinine-based glomerular filtration rate estimation for KDIGO staging and lithium safety.',
    clinicalCautionTr: 'Aşırı kas kütlesi, amputasyon veya akut böbrek hasarında tek başına eGFR yanıltıcı olabilir.',
    clinicalCautionEn: 'Do not rely on eGFR equations in acute kidney injury or extreme muscle mass without clinical correlation.',
    canonicalTr: '/klinik/hesaplayicilar/ckd-epi-2021-egfr',
    canonicalEn: '/en/clinical/medcalc/ckd-epi-2021-egfr'
  },
  {
    id: 'conv-medcalc-homair',
    language: 'en',
    expressions: ['what is homa ir normal range', 'homa ir insülin direnci hesaplama', 'homa ir formula'],
    targetPortal: 'medcalc_hub',
    targetId: 'homa-ir',
    titleTr: 'HOMA-IR İnsülin Direnci Hesaplayıcısı',
    titleEn: 'HOMA-IR Insulin Resistance Index Calculator',
    subtitleTr: 'Açlık glukozu ve insülininden insülin direnci hesabı ve antipsikotik metabolik izlem yorumu.',
    subtitleEn: 'Homeostatic model assessment of insulin resistance during metabolic monitoring.',
    clinicalCautionTr: 'HOMA-IR yalnızca açlık örneklerinde ve klinik metabolik bağlamla birlikte yorumlanmalıdır.',
    clinicalCautionEn: 'Requires verified fasting blood draw and clinical correlation; not a standalone diabetes diagnostic.',
    canonicalTr: '/klinik/hesaplayicilar/homa-ir',
    canonicalEn: '/en/clinical/medcalc/homa-ir'
  },
  {
    id: 'conv-medcalc-childpugh',
    language: 'en',
    expressions: ['child pugh score calculation', 'child pugh skoru hesaplama', 'hepatic psychotropic dosing child pugh'],
    targetPortal: 'medcalc_hub',
    targetId: 'child-pugh-skoru',
    titleTr: 'Child-Pugh Sınıflaması & Hepatik Doz Güvenliği',
    titleEn: 'Child-Pugh Cirrhosis Classification Calculator',
    subtitleTr: 'Bilirubin, albümin, INR, asit ve ensefalopati ile siroz evrelemesi ve hepatik psikotrop uyarlaması.',
    subtitleEn: 'Class A–C hepatic reserve scoring guiding psychotropic dose adjustments in liver disease.',
    clinicalCautionTr: 'Akut hepatitte değil, kronik karaciğer hastalığı/siroz değerlendirmesinde valide edilmiştir.',
    clinicalCautionEn: 'Validated for chronic liver disease/cirrhosis staging rather than acute liver injury.',
    canonicalTr: '/klinik/hesaplayicilar/child-pugh-skoru',
    canonicalEn: '/en/clinical/medcalc/child-pugh-classification'
  },
  {
    id: 'conv-medcalc-calcium',
    language: 'en',
    expressions: ['corrected calcium formula albumin', 'düzeltilmiş kalsiyum hesaplama', 'payne corrected calcium'],
    targetPortal: 'medcalc_hub',
    targetId: 'duzeltilmis-kalsiyum',
    titleTr: 'Albümin-Düzeltilmiş Kalsiyum (Payne) Hesaplayıcısı',
    titleEn: 'Albumin-Corrected Calcium (Payne) Calculator',
    subtitleTr: 'Hipoalbüminemi varlığında düzeltilmiş total kalsiyum tahmini ve lityum/paratiroid izlemi.',
    subtitleEn: 'Estimating corrected total calcium when serum albumin is low; check ionized calcium when critical.',
    clinicalCautionTr: 'Asit-baz bozukluğu veya kritik hipoalbüminemide iyonize kalsiyum ölçümü esastır.',
    clinicalCautionEn: 'Direct ionized calcium measurement is preferred in acid-base disturbances or critical illness.',
    canonicalTr: '/klinik/hesaplayicilar/duzeltilmis-kalsiyum',
    canonicalEn: '/en/clinical/medcalc/albumin-corrected-calcium'
  },
  {
    id: 'conv-medcalc-aniongap',
    language: 'en',
    expressions: ['anion gap calculation albumin', 'anyon açığı hesaplama', 'high anion gap metabolic acidosis'],
    targetPortal: 'medcalc_hub',
    targetId: 'anyon-acigi',
    titleTr: 'Anyon Açığı & Figge Albümin Düzeltmesi Hesaplayıcısı',
    titleEn: 'Serum Anion Gap (+ Albumin Correction) Calculator',
    subtitleTr: 'Metabolik asidoz ve toksikolojik aşırı doz taramasında standart ve albümin düzeltmeli anyon açığı.',
    subtitleEn: 'Standard and Figge albumin-corrected anion gap for metabolic acidosis and toxicology triage.',
    clinicalCautionTr: 'Hipoalbüminemi yüksek anyon açıklı asidozu maskeleyebileceğinden albümin düzeltmesi gerekir.',
    clinicalCautionEn: 'Severe hypoalbuminemia can mask high-anion-gap acidosis without Figge albumin correction.',
    canonicalTr: '/klinik/hesaplayicilar/anyon-acigi',
    canonicalEn: '/en/clinical/medcalc/serum-anion-gap'
  },
  {
    id: 'conv-medpsych-hypothyroid',
    language: 'en',
    expressions: ['can hypothyroidism cause depression', 'hipotiroidi depresyon yapar mı', 'thyroid and mood disorders'],
    targetPortal: 'medpsych_nexus',
    targetId: 'hipotiroidi',
    titleTr: 'Hipotiroidi ve Duygudurum / Bilişsel Sendromlar',
    titleEn: 'Hypothyroidism & Mood / Cognitive Syndromes',
    subtitleTr: 'Depresyon, psikomotor yavaşlama ve lityum/ketiapin ilişkili tiroid hipofonksiyonunun organik ayrımı.',
    subtitleEn: 'Differentiating primary mood disorders from hypothyroidism and lithium-induced thyroid dysfunction.',
    clinicalCautionTr: 'Tiroksin replasmanına rağmen süren depresif belirtiler ayrı bir psikiyatrik değerlendirme gerektirir.',
    clinicalCautionEn: 'Persistent depressive symptoms after euthyroidism is restored require dedicated mood evaluation.',
    canonicalTr: '/klinik/sistemik-tip/hipotiroidi',
    canonicalEn: '/en/clinical/systemic-medicine/hypothyroidism'
  },
  {
    id: 'conv-phq9-scale',
    language: 'en',
    expressions: ['phq 9 depresyon testi', 'phq-9 scoring', 'depression severity screening scale'],
    targetPortal: 'professional',
    targetSection: 'scales',
    targetId: 'phq9',
    titleTr: 'PHQ-9 Hasta Sağlık Anketi — Depresyon Tarama Ölçeği',
    titleEn: 'PHQ-9 Patient Health Questionnaire — Depression Screening Scale',
    subtitleTr: '9 maddelik valide depresyon şiddet ölçeği, kesme puanları ve klinik yorumlama rehberi.',
    subtitleEn: '9-item validated depression severity scale with score interpretation and clinical guidance.',
    clinicalCautionTr: 'PHQ-9 bir tarama ve izlem aracıdır; tek başına tanı koymaz.',
    clinicalCautionEn: 'PHQ-9 is a screening and severity-tracking tool, not a standalone diagnostic substitute.',
    canonicalTr: '/klinik/olcekler/phq9',
    canonicalEn: '/en/clinical/scales/phq9'
  },
  {
    id: 'conv-academix-evidence',
    language: 'tr',
    expressions: [
      'kanıt ağı nasıl çalışır',
      'kanıt merceği kaynak doğrulama',
      'psikiyatri kılavuz karşılaştırması',
      'psychiatry evidence network',
      'evidence lens citation check'
    ],
    targetPortal: 'evidence_constellation',
    titleTr: 'Kanıt Ağı & Academix Bilimsel İlişki Haritası',
    titleEn: 'Evidence Constellation — Psychiatric Knowledge Network',
    subtitleTr: 'Bozukluk, ilaç, nörobiyoloji, klinik araç ve doğrulanmış kılavuz bağlantılarının etkileşimli keşfi.',
    subtitleEn: 'Interactive exploration of disorders, medications, neurobiology, tools, and validated guidelines.',
    clinicalCautionTr: 'Yalnızca mevcut akademik kaynak eşleşmelerini gösterir; klinik yargının yerine geçmez.',
    clinicalCautionEn: 'Displays curated bibliographic and clinical links only; never substitutes clinical judgment.',
    canonicalTr: '/kanit-agi',
    canonicalEn: '/en/evidence-constellation'
  },
  {
    id: 'conv-merak-phenomenology',
    language: 'tr',
    expressions: [
      'nadir psikiyatrik sendromlar',
      'algı ve bellek yanılsamaları',
      'merak psikopatoloji kavramları',
      'rare psychiatric phenomena',
      'psychiatric phenomenology archive'
    ],
    targetPortal: 'merak',
    titleTr: 'MERAK — Zihin, Fenomenoloji ve 100 Kavram Arşivi',
    titleEn: 'MERAK — The Curiosity Lab & 100-Concept Archive',
    subtitleTr: 'Capgras, Jamais vu, Alice Harikalar Diyarında Sendromu ve 100 bilimsel psikopatoloji kavramı.',
    subtitleEn: 'Explore Capgras, Jamais vu, Alice in Wonderland Syndrome, and 100 phenomenological concepts.',
    clinicalCautionTr: 'Eğitsel ve akademik başvuru niteliğindedir; bireysel tanı koyma amacıyla kullanılmaz.',
    clinicalCautionEn: 'Educational academic reference; not intended for self-diagnosis or clinical triage.',
    canonicalTr: '/merak',
    canonicalEn: '/en/curiosity'
  },
  {
    id: 'conv-neuropsychiatry-fnd-autoimmune',
    language: 'tr',
    expressions: [
      'otoimmün ensefalit psikoz belirtileri',
      'fonksiyonel nörolojik bozukluk nedir',
      'organik psikoz ayırıcı tanısı',
      'autoimmune encephalitis psychosis red flags',
      'functional neurological disorder hoover sign'
    ],
    targetPortal: 'neuropsychiatry',
    titleTr: 'Klinik Nöropsikiyatri — Otoimmün Ensefalit, FND ve Nörolojik Ayırıcı Tanı',
    titleEn: 'Clinical Neuropsychiatry — Autoimmune Encephalitis, FND & Differential Diagnosis',
    subtitleTr: '12 nöropsikiyatri alanında EEG, MRI, otoantikorlar ve fonksiyonel nörolojik bulgular.',
    subtitleEn: 'EEG, MRI, autoantibody red flags, and functional neurological workup across 12 clinical domains.',
    clinicalCautionTr: 'Akut bilinç değişikliği, nöbet veya fokal nörolojik defisit acil tıbbi değerlendirme gerektirir.',
    clinicalCautionEn: 'Acute encephalopathy, seizures, or focal deficits require urgent medical and neurological evaluation.',
    canonicalTr: '/noropsikiyatri',
    canonicalEn: '/en/neuropsychiatry'
  },
  {
    id: 'conv-prescribing-organ-safety',
    language: 'en',
    expressions: [
      'psikotrop renal hepatik doz ayarı',
      'qtc uzaması antipsikotik seçimi',
      'psychiatric medication renal hepatic qtc safety',
      'clozapine agranulocytosis myocarditis monitoring'
    ],
    targetPortal: 'prescribing_assistant',
    titleTr: 'Psikotrop Reçeteleme Asistanı — Organ Güvenliği ve Etkileşimler',
    titleEn: 'Psychotropic Prescribing Assistant — Organ Safety & Interactions',
    subtitleTr: 'Renal/hepatik klirens, QTc profili, CYP450 etkileşimleri ve özel popülasyon güvenliği.',
    subtitleEn: 'Renal/hepatic dosing precautions, QTc risk stratification, CYP450 profiles, and special populations.',
    clinicalCautionTr: 'Nihai reçeteleme kararı güncel KÜB/SmPC ve hasta kliniği ile hekime aittir.',
    clinicalCautionEn: 'Final prescribing decisions must follow verified product labeling and individualized clinical assessment.',
    canonicalTr: '/receteleme-asistani',
    canonicalEn: '/en/prescribing-assistant'
  },
  {
    id: 'conv-child-adolescent-guidance',
    language: 'tr',
    expressions: [
      'çocuklarda dehb ve otizm belirtileri',
      'ergenlerde depresyon ve kaygı',
      'pediatric adhd autism assessment',
      'child and adolescent psychiatry guide'
    ],
    targetPortal: 'child_psychiatry',
    titleTr: 'Çocuk ve Ergen Psikiyatrisi — Gelişimsel Ruh Sağlığı Rehberi',
    titleEn: 'Child & Adolescent Psychiatry — Developmental Mental Health Reference',
    subtitleTr: 'DEHB, otizm spektrumu, ergen duygudurum bozuklukları ve aileler için kanıta dayalı rehberlik.',
    subtitleEn: 'Evidence-based clinical and family guidance for pediatric ADHD, autism spectrum, and mood disorders.',
    clinicalCautionTr: 'Çocuk ve ergen değerlendirmesinde yaşa özgü çoklu bilgi kaynağı (aile, okul, hekim) esastır.',
    clinicalCautionEn: 'Pediatric assessment requires multi-informant developmental evaluation by qualified specialists.',
    canonicalTr: '/cocuk-ergen-psikiyatrisi',
    canonicalEn: '/en/child-adolescent-psychiatry'
  },
  {
    id: 'conv-thought-disorder',
    language: 'en',
    expressions: [
      'what is thought disorder',
      'formal thought disorder in psychiatry',
      'tangential vs circumstantial speech',
      'düşünce bozukluğu nedir',
      'formal düşünce bozukluğu belirtileri'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/kardiyak-paraklinik-parafazi-konfab',
    titleTr: 'Formal Düşünce Bozukluğu: Teğetsellik, Çevresellik & Raydan Çıkma',
    titleEn: 'Formal Thought Disorder: Tangential, Circumstantial & Derailment',
    subtitleTr: 'Ruhsal durum muayenesinde konuşma ve düşünce akışı düzeninin anksiyete, mani ve psikoz açısından klinik ayrımı.',
    subtitleEn: 'Distinguishing over-detailed speech from formal thought disorder across anxiety, mania, and psychotic conditions.',
    clinicalCautionTr: 'Konuşma örüntüsü tek başına tanı koydurmaz; klinik bağlam, uyku ve tıbbi nedenlerle birlikte değerlendirilir.',
    clinicalCautionEn: 'Speech pattern observations require comprehensive clinical, neurological, and longitudinal context.',
    canonicalTr: '/bireysel/belirtiler/kardiyak-paraklinik-parafazi-konfab',
    canonicalEn: '/en/everyone/symptoms/tangential-vs-circumstantial-vs-derailment'
  },
  {
    id: 'conv-ect-evidence',
    language: 'en',
    expressions: [
      'what is electroconvulsive therapy',
      'is ect safe modern anesthesia',
      'elektrokonvülsif terapi nedir',
      'ekt tedavisi zararlı mı'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/kardiyak-elektrokonvulsif-tedavi-mitleri',
    titleTr: 'Elektrokonvülsif Terapi (EKT): Modern Kanıtlar ve Güvenlik',
    titleEn: 'Electroconvulsive Therapy (ECT): Clinical Evidence & Modern Safety',
    subtitleTr: 'Genel anestezi ve kas gevşetici eşliğinde uygulanan EKT tedavisinin dirençli depresyon, katatoni ve ağır manideki yeri.',
    subtitleEn: 'Evidence-based overview of modified ECT under anesthesia for severe treatment-resistant mood and catatonic syndromes.',
    clinicalCautionTr: 'EKT endikasyonu ve risk-yarar değerlendirmesi uzman psikiyatrist ve anestezi ekibince bireysel olarak yapılır.',
    clinicalCautionEn: 'ECT candidacy and risk-benefit counseling are determined individually by psychiatry and anesthesiology teams.',
    canonicalTr: '/bireysel/belirtiler/kardiyak-elektrokonvulsif-tedavi-mitleri',
    canonicalEn: '/en/everyone/symptoms/ect-myths-vs-modern-anesthesia-evidence'
  },
  {
    id: 'conv-fnd-symptoms',
    language: 'en',
    expressions: [
      'what is functional neurological disorder',
      'functional disorder symptoms neurology',
      'fonksiyonel nörolojik bozukluk nedir',
      'konversiyon bozukluğu belirtileri'
    ],
    targetPortal: 'professional',
    targetSection: 'disorders',
    targetId: 'fnd_conversion',
    titleTr: 'Fonksiyonel Nörolojik Bozukluk (FND / Konversiyon) Klinik Rehberi',
    titleEn: 'Functional Neurological Disorder (FND) — Clinical Diagnostic Guide',
    subtitleTr: 'Pozitif nörolojik muayene bulguları (Hoover), fonksiyonel nöbetler (PNES) ve DSM-5-TR / ICD-11 yaklaşımı.',
    subtitleEn: 'Positive clinical rule-in signs, functional seizures (PNES), DSM-5-TR/ICD-11 criteria, and multidisciplinary care.',
    clinicalCautionTr: 'FND tanısı dışlama değil, tutarlı pozitif nörolojik muayene bulgularının saptanmasıyla konur.',
    clinicalCautionEn: 'FND is diagnosed via positive neurological rule-in signs alongside appropriate medical exclusion.',
    canonicalTr: '/klinik/tanilar/fnd_conversion',
    canonicalEn: '/en/clinical/disorders/fnd_conversion'
  },
  {
    id: 'conv-salience-network',
    language: 'en',
    expressions: [
      'what is salience network',
      'salience network insula dacc',
      'belirginlik ağı nedir',
      'üçlü beyin ağı modeli'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/salience-agi-belirginlik',
    titleTr: 'Belirginlik Ağı (Salience Network) & Üçlü Beyin Ağı Modeli',
    titleEn: 'Salience Network (Insula & dACC) & Triple Network Model',
    subtitleTr: 'Anterior insula ve dACC devresinin içsel DMN ile görev odaklı CEN ağları arasındaki anahtar rolü.',
    subtitleEn: 'How anterior insula and dorsal ACC regulate switching between the Default Mode and Central Executive Networks.',
    clinicalCautionTr: 'Nörogörüntüleme ağ modelleri araştırma düzeyinde kavramsal çerçeve sunar; tek başına klinik tanı aracı değildir.',
    clinicalCautionEn: 'Brain network connectivity models inform neurobiology research and do not serve as standalone clinical diagnostics.',
    canonicalTr: '/bireysel/belirtiler/salience-agi-belirginlik',
    canonicalEn: '/en/everyone/symptoms/salience-network-insula-dacc'
  },
  {
    id: 'conv-nonpsych-drug-side-effects',
    language: 'tr',
    expressions: [
      'psikiyatri dışı ilaçların ruhsal yan etkileri',
      'glp-1 depresyon intihar riski',
      'izotretinoin finasterid montelukast depresyon',
      'psychiatric side effects of non-psychiatric medications',
      'steroids glp-1 montelukast psychiatric risk'
    ],
    targetPortal: 'patient',
    titleTr: 'İlaçların Psikiyatrik Yan Etkileri ve Güvenlik Kanıt Atlası',
    titleEn: 'Psychiatric Side Effects of Non-Psychiatric Medications — Evidence Atlas',
    subtitleTr: 'GLP-1, finasterid, izotretinoin, montelukast, kortikosteroidler ve sistemik ilaçların ruhsal yan etki incelemeleri.',
    subtitleEn: 'Pharmacovigilance evidence syntheses on GLP-1, finasteride, isotretinoin, montelukast, steroids, and varenicline.',
    clinicalCautionTr: 'Hiçbir sistemik ilacı hekiminize danışmadan ani kesmeyiniz; yeni ruhsal belirtilerde reçeteleyen hekime başvurunuz.',
    clinicalCautionEn: 'Do not discontinue prescribed systemic medications abruptly; report new mood or behavioral changes to your physician.',
    canonicalTr: '/ilaclarin-psikiyatrik-yan-etkileri',
    canonicalEn: '/en/psychiatric-side-effects-of-medications'
  },
  {
    id: 'conv-clozapine-monitoring',
    language: 'en',
    expressions: [
      'clozapine blood test anc monitoring',
      'clozapine myocarditis warning signs',
      'klozapin kan tahlili anc izlemi',
      'klozapin miyokardit belirtileri'
    ],
    targetPortal: 'professional',
    targetSection: 'treatments',
    targetId: 'clozapine',
    titleTr: 'Klozapin Monografı — ANC, Miyokardit & Terapötik İzlem',
    titleEn: 'Clozapine Clinical Monograph — ANC, Myocarditis & Monitoring',
    subtitleTr: 'Tedaviye dirençli şizofrenide klozapin doz titrasyonu, ANC izlemi ve erken miyokardit taraması.',
    subtitleEn: 'Clozapine titration, hematologic ANC monitoring, myocarditis surveillance, and CYP1A2 interactions.',
    clinicalCautionTr: 'Ateş, taşikardi, göğüs ağrısı veya enfeksiyon belirtilerinde acil tıbbi değerlendirme gerekir.',
    clinicalCautionEn: 'Fever, unexplained tachycardia, chest pain, or infection signs require urgent medical evaluation.',
    canonicalTr: '/klinik/tedaviler/clozapine',
    canonicalEn: '/en/clinical/medications/clozapine'
  },
  {
    id: 'conv-lithium-safety',
    language: 'en',
    expressions: [
      'lithium therapeutic blood level range',
      'lithium toxicity symptoms dehydration',
      'lityum kan düzeyi kaç olmalı',
      'lityum zehirlenmesi belirtileri'
    ],
    targetPortal: 'professional',
    targetSection: 'treatments',
    targetId: 'lithium',
    titleTr: 'Lityum Monografı — Terapötik Düzey, Böbrek & Toksisite İzlemi',
    titleEn: 'Lithium Monograph — Serum Trough Levels, Renal & Toxicity Care',
    subtitleTr: '12 saatlik çukur serum lityum hedefi, NSAİİ/diüretik etkileşimleri, eGFR/TSH ve toksisite belirtileri.',
    subtitleEn: '12-hour trough targets, renal/thyroid monitoring, NSAID/ACEi interactions, and toxicity signs.',
    clinicalCautionTr: 'Kaba tremor, ataksi, dizartri veya kusma gelişirse acil lityum düzeyi ve hekim başvurusu gerekir.',
    clinicalCautionEn: 'Coarse tremor, ataxia, confusion, or persistent vomiting warrant urgent serum lithium evaluation.',
    canonicalTr: '/klinik/tedaviler/lithium',
    canonicalEn: '/en/clinical/medications/lithium'
  },
  {
    id: 'conv-perinatal-ssri',
    language: 'tr',
    expressions: [
      'gebelikte antidepresan kullanılır mı',
      'emzirirken psikiyatri ilacı kullanımı',
      'antidepressants during pregnancy safety',
      'psychiatric medications while breastfeeding'
    ],
    targetPortal: 'professional',
    targetSection: 'special_areas',
    targetId: 'perinatal-pregnancy',
    titleTr: 'Gebelik ve Emzirme Döneminde Psikofarmakoloji — Klinik Rehber',
    titleEn: 'Perinatal Psychiatry — Medication Safety in Pregnancy & Lactation',
    subtitleTr: 'Tedavisiz maternal hastalık riski ile SSRI, duygudurum dengeleyici ve antipsikotik kanıtlarının dengelenmesi.',
    subtitleEn: 'Balancing untreated maternal illness risks with SSRI, mood stabilizer, and lactation safety data.',
    clinicalCautionTr: 'Gebelik öğrenildiğinde psikiyatrik ilaçlar hekime danışmadan aniden kesilmemelidir.',
    clinicalCautionEn: 'Do not abruptly discontinue psychiatric medication upon pregnancy discovery without consulting your physician.',
    canonicalTr: '/klinik/ozel-alanlar/perinatal-pregnancy',
    canonicalEn: '/en/clinical/special-areas/perinatal-pregnancy'
  },
  {
    id: 'conv-insomnia-cbti',
    language: 'en',
    expressions: [
      'what is cbti for insomnia',
      'how to treat chronic insomnia without sleeping pills',
      'uykusuzluk için bdt-i tedavisi',
      'kronik insomni uyku ilacı olmadan tedavi'
    ],
    targetPortal: 'patient',
    targetId: 'uykusuzluk',
    titleTr: 'Kronik Uykusuzluk (İnsomni) & BDT-İ Tedavisi Rehberi',
    titleEn: 'Chronic Insomnia & CBT-I Evidence-Based Guide',
    subtitleTr: 'Uyaran kontrolü, uyku kısıtlama, sirkadiyen hijyen ve birinci basamak davranışsal insomni tedavisi.',
    subtitleEn: 'Stimulus control, sleep restriction, sleep hygiene, and first-line cognitive-behavioral insomnia care.',
    clinicalCautionTr: 'Horlama, nefes durması (apne) veya huzursuz bacak belirtilerinde uyku tıbbı incelemesi gerekir.',
    clinicalCautionEn: 'Snoring, witnessed apneas, or restless legs require sleep-medicine medical evaluation.',
    canonicalTr: '/bireysel/hastalik/uykusuzluk',
    canonicalEn: '/en/everyone/condition/insomnia'
  },
  {
    id: 'conv-catatonia-lorazepam',
    language: 'en',
    expressions: [
      'what is catatonia lorazepam challenge',
      'malignant catatonia emergency signs',
      'katatoni nedir lorazepam testi',
      'malign katatoni acil belirtileri'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/katatoni-nedir',
    titleTr: 'Katatoni Nedir? — Belirtiler, Tıbbi Nedenler & Acil Yaklaşım',
    titleEn: 'What Is Catatonia? — Motor Signs, Lorazepam & Medical Causes',
    subtitleTr: 'Mutizm, stupor, balmumu esnekliği, tıbbi/otoimmün ayırıcılar ve acil tedavi yanıtı.',
    subtitleEn: 'Stupor, mutism, waxy flexibility, autoimmune/medical rule-outs, and rapid benzodiazepine/ECT care.',
    clinicalCautionTr: 'Ateş, otonom dengesizlik veya katı rijidite eşlik eden katatoni tıbbi acil durumdur.',
    clinicalCautionEn: 'Catatonia with fever, autonomic instability, or rigidity is a medical emergency requiring urgent hospital care.',
    canonicalTr: '/bireysel/belirtiler/katatoni-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-catatonia'
  },
  {
    id: 'conv-anhedonia-depression',
    language: 'en',
    expressions: [
      'what is anhedonia in depression',
      'unable to feel pleasure emotional numbness',
      'anhedoni neden olur nasıl geçer',
      'zevk alamama duygusal körelme'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/anhedoni-nedir',
    titleTr: 'Anhedoni (Zevk Alamama) Nedir? — Klinik Anlam ve Ayırıcı Tanı',
    titleEn: 'What Is Anhedonia? — Loss of Pleasure & Clinical Evaluation',
    subtitleTr: 'Depresyon, tükenmişlik, negatif belirtiler ve ilaç yan etkilerinde anhedoninin klinik ayrımı.',
    subtitleEn: 'Understanding motivational and consummatory anhedonia across mood disorders and medical rule-outs.',
    clinicalCautionTr: 'Haftalarca süren zevk alamama ve işlev kaybı hekim değerlendirmesi gerektirir.',
    clinicalCautionEn: 'Persistent inability to experience pleasure with functional decline warrants clinical assessment.',
    canonicalTr: '/bireysel/belirtiler/anhedoni-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-anhedonia'
  },
  {
    id: 'conv-dpdr-derealization',
    language: 'en',
    expressions: [
      'why does everything feel dreamlike unreal',
      'depersonalization derealization panic stress',
      'her şey rüya gibi geliyor gerçek değilmiş gibi',
      'derealizasyon depersonalizasyon tehlikeli mi'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/derealizasyon-nedir',
    titleTr: 'Derealizasyon & Depersonalizasyon Nedir? — Gerçeklik Testi ve Ayırıcı Tanı',
    titleEn: 'Depersonalization & Derealization — Non-Psychotic Dissociation Guide',
    subtitleTr: 'Panik atak, yoğun stres veya uykusuzluk sonrası yabancılaşma hissinin psikozdan klinik farkı.',
    subtitleEn: 'Why feeling detached or dreamlike with intact insight differs from psychosis, plus medical rule-outs.',
    clinicalCautionTr: 'Ani baş ağrısı, nöbet veya bilinç kaybı eşlik ediyorsa nörolojik inceleme gerekir.',
    clinicalCautionEn: 'Sudden onset accompanied by aura, confusion, or seizure-like episodes requires neurological evaluation.',
    canonicalTr: '/bireysel/belirtiler/derealizasyon-nedir',
    canonicalEn: '/en/everyone/symptoms/what-is-derealization'
  },
  {
    id: 'conv-tardive-dyskinesia',
    language: 'en',
    expressions: [
      'what is tardive dyskinesia vmat2',
      'involuntary tongue facial movements antipsychotic',
      'tardiv diskinezi belirtileri tedavisi',
      'istemsiz ağız yüz hareketleri ilaç yan etkisi'
    ],
    targetPortal: 'patient',
    targetId: 'belirtiler/tardif-diskinezi',
    titleTr: 'Tardif Diskinezi Nedir? — AIMS Tarama & VMAT2 Yaklaşımları',
    titleEn: 'Tardive Dyskinesia — Clinical Features, AIMS & VMAT2 Management',
    subtitleTr: 'Dopamin reseptör blokerlerine bağlı geç istemsiz hareketlerin erken tanınması ve yönetimi.',
    subtitleEn: 'Early recognition of late-onset involuntary movements from dopamine blockers and evidence-based options.',
    clinicalCautionTr: 'Antipsikotik ilacı hekiminize danışmadan aniden kesmeyiniz; ani kesme belirtileri artırabilir.',
    clinicalCautionEn: 'Do not abruptly stop dopamine-blocking therapy; sudden cessation can worsen withdrawal dyskinesias.',
    canonicalTr: '/bireysel/belirtiler/tardif-diskinezi',
    canonicalEn: '/en/everyone/symptoms/tardive-dyskinesia'
  }
];
