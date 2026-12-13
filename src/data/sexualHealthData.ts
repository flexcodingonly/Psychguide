export type SexualHealthContentStatus = 'substantive' | 'developing';
export type SexualHealthReviewStatus = 'physician_reviewed' | 'pending_review';
export type SexualHealthRefId =
  | 'B1' | 'B2' | 'B3' | 'B4'
  | 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | 'G6' | 'G7' | 'G8' | 'G9' | 'G10' | 'G11';

export interface SexualHealthBibliographyItem {
  id: SexualHealthRefId;
  kind: 'textbook' | 'guideline';
  code: string;
  citationTr: string;
  citationEn: string;
  scopeTr: string;
  scopeEn: string;
  url: string;
}

export interface SexualHealthStructuredTable {
  captionTr: string;
  captionEn: string;
  headersTr: string[];
  headersEn: string[];
  rowsTr: string[][];
  rowsEn: string[][];
}

export interface SexualHealthModuleMeta {
  id: string;
  number: string;
  trSlug: string;
  enSlug: string;
  titleTr: string;
  titleEn: string;
  summaryTr: string;
  summaryEn: string;
  scopeTr: string;
  scopeEn: string;
  keyRefs: SexualHealthRefId[];
}

export interface SexualHealthCrossLinks {
  disorders?: string[];
  medications?: string[];
  patientGuides?: string[];
  therapies?: string[];
  scales?: string[];
  specialAreas?: string[];
  clinicalSections?: Array<{ section: 'tables' | 'assessment' | 'scales' | 'disorders' | 'treatments' | 'emergency' | 'special_areas' | 'references'; labelTr: string; labelEn: string }>;
}

export interface SexualHealthTopic {
  number: number;
  id: string;
  moduleId: string;
  trSlug: string;
  enSlug: string;
  titleTr: string;
  titleEn: string;
  paragraphsTr: string[];
  paragraphsEn: string[];
  bulletsTr?: string[];
  bulletsEn?: string[];
  table?: SexualHealthStructuredTable;
  clinicalNoteTr?: string;
  clinicalNoteEn?: string;
  references: SexualHealthRefId[];
  contentStatus: SexualHealthContentStatus;
  clinicalReviewStatus: SexualHealthReviewStatus;
  searchAliasesTr?: string[];
  searchAliasesEn?: string[];
  crossLinks?: SexualHealthCrossLinks;
}

export const SEXUAL_HEALTH_THEME = {
  deepPlum: '#292333',
  mutedPlum: '#514156',
  dustyMauve: '#80677E',
  softMauve: '#B1A0AE',
  border: '#E2D9DF',
  ivory: '#F7F5F2'
} as const;

export const SEXUAL_HEALTH_TEXTBOOKS: SexualHealthBibliographyItem[] = [
  {
    id: 'B1',
    kind: 'textbook',
    code: 'B1',
    citationTr: 'Psychiatry and Sexual Medicine. Springer.',
    citationEn: 'Psychiatry and Sexual Medicine. Springer.',
    scopeTr: 'Klinik psikiyatri, psikiyatrik bozukluklar, psikofarmakoloji ve psikoseksüel değerlendirme için kavramsal temel kaynak.',
    scopeEn: 'Foundational conceptual reference covering clinical psychiatry, psychiatric disorders, psychopharmacology, and psychosexual assessment.',
    url: 'https://doi.org/10.1007/978-3-030-52298-8'
  },
  {
    id: 'B2',
    kind: 'textbook',
    code: 'B2',
    citationTr: 'Hall KSK, Binik YM, eds. Principles and Practice of Sex Therapy. Sixth Edition. Guilford Press, 2020.',
    citationEn: 'Hall KSK, Binik YM, eds. Principles and Practice of Sex Therapy. Sixth Edition. Guilford Press, 2020.',
    scopeTr: 'Psikoseksüel terapi, psikolojik müdahaleler, ilişki dinamikleri ve klinik cinsel işlev bozuklukları.',
    scopeEn: 'Psychosexual therapy, psychological interventions, relationship dynamics, and clinical sexual dysfunction.',
    url: 'https://www.guilford.com/books/Principles-and-Practice-of-Sex-Therapy/Hall-Binik/9781462543397'
  },
  {
    id: 'B3',
    kind: 'textbook',
    code: 'B3',
    citationTr: 'IsHak WW, ed. The Textbook of Clinical Sexual Medicine. Springer, 2017.',
    citationEn: 'IsHak WW, ed. The Textbook of Clinical Sexual Medicine. Springer, 2017.',
    scopeTr: 'Klinik cinsel tıp, biyopsikososyal değerlendirme, fizyoloji, ayırıcı tanı ve multidisipliner yönetim.',
    scopeEn: 'Clinical sexual medicine, biopsychosocial assessment, physiology, differential diagnosis, and multidisciplinary management.',
    url: 'https://doi.org/10.1007/978-3-319-52539-6'
  },
  {
    id: 'B4',
    kind: 'textbook',
    code: 'B4',
    citationTr: 'Goldstein I, Clayton AH, Goldstein AT, Kim NN, Kingsberg SA, eds. Textbook of Female Sexual Function and Dysfunction: Diagnosis and Treatment. Wiley, 2018.',
    citationEn: 'Goldstein I, Clayton AH, Goldstein AT, Kim NN, Kingsberg SA, eds. Textbook of Female Sexual Function and Dysfunction: Diagnosis and Treatment. Wiley, 2018.',
    scopeTr: 'Kadın cinsel sağlığı, cinsel istek, uyarılma, orgazm, cinsel ağrı ve multidisipliner tedavi.',
    scopeEn: 'Female sexual health, desire, arousal, orgasm, sexual pain, and multidisciplinary treatment.',
    url: 'https://doi.org/10.1002/9781119266136'
  }
];

export const SEXUAL_HEALTH_GUIDELINES: SexualHealthBibliographyItem[] = [
  {
    id: 'G1',
    kind: 'guideline',
    code: 'G1',
    citationTr: 'APA DSM-5-TR (Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, Text Revision).',
    citationEn: 'APA DSM-5-TR (Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, Text Revision).',
    scopeTr: 'Psikiyatrik tanı ölçütleri ve cinsel işlev/parafilik/cinsiyet hoşnutsuzluğu sınıflandırması.',
    scopeEn: 'Diagnostic criteria and classification for sexual dysfunctions, paraphilic disorders, and gender dysphoria.',
    url: 'https://www.psychiatry.org/psychiatrists/practice/dsm'
  },
  {
    id: 'G2',
    kind: 'guideline',
    code: 'G2',
    citationTr: 'WHO ICD-11 (International Classification of Diseases, 11th Revision).',
    citationEn: 'WHO ICD-11 (International Classification of Diseases, 11th Revision).',
    scopeTr: 'Cinsel sağlıkla ilişkili durumlar (Bölüm 17), kompulsif cinsel davranış bozukluğu ve uluslararası tanı ayrımı.',
    scopeEn: 'Conditions related to sexual health (Chapter 17), compulsive sexual behaviour disorder, and international diagnostic distinctions.',
    url: 'https://icd.who.int/'
  },
  {
    id: 'G3',
    kind: 'guideline',
    code: 'G3',
    citationTr: 'EAU Sexual and Reproductive Health Guidelines.',
    citationEn: 'EAU Sexual and Reproductive Health Guidelines.',
    scopeTr: 'Erektil disfonksiyon, erken boşalma, geç boşalma ve ürolojik/kardiyovasküler değerlendirme kılavuzu.',
    scopeEn: 'Clinical guidelines on erectile dysfunction, premature ejaculation, delayed ejaculation, and urological/cardiovascular workup.',
    url: 'https://uroweb.org/guidelines/sexual-and-reproductive-health'
  },
  {
    id: 'G4',
    kind: 'guideline',
    code: 'G4',
    citationTr: 'ISSWSH Clinical Practice Guideline for the Use of Systemic Testosterone for Hypoactive Sexual Desire Disorder in Women, 2021.',
    citationEn: 'ISSWSH Clinical Practice Guideline for the Use of Systemic Testosterone for Hypoactive Sexual Desire Disorder in Women, 2021.',
    scopeTr: 'Postmenopozal HSDD’de sistemik testosteron kullanımı, kanıt sınırları ve güvenlik izlemi.',
    scopeEn: 'Evidence-calibrated use, regulatory limits, and safety monitoring of systemic testosterone in postmenopausal women with HSDD.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33792440/'
  },
  {
    id: 'G5',
    kind: 'guideline',
    code: 'G5',
    citationTr: 'ACOG Practice Bulletin No. 213: Female Sexual Dysfunction.',
    citationEn: 'ACOG Practice Bulletin No. 213: Female Sexual Dysfunction.',
    scopeTr: 'Kadın cinsel işlev bozukluklarında jinekolojik, ağrı odaklı ve multidisipliner değerlendirme.',
    scopeEn: 'Gynecologic, pain-focused, and multidisciplinary assessment of female sexual dysfunction.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31241598/'
  },
  {
    id: 'G6',
    kind: 'guideline',
    code: 'G6',
    citationTr: 'EMA PRAC Signal Recommendation (May 2019): Persistent sexual dysfunction following SSRI/SNRI discontinuation.',
    citationEn: 'EMA PRAC Signal Recommendation (May 2019): Persistent sexual dysfunction following SSRI/SNRI discontinuation.',
    scopeTr: 'SSRI/SNRI tedavisi kesildikten sonra sürebilen cinsel işlev belirtilerine ilişkin düzenleyici ürün bilgisi güncellemesi.',
    scopeEn: 'Regulatory product-information update signal addressing persistent sexual dysfunction after SSRI/SNRI discontinuation.',
    url: 'https://www.ema.europa.eu/en/documents/prac-recommendation/prac-recommendations-signals-adopted-13-16-may-2019-prac-meeting_en.pdf'
  },
  {
    id: 'G7',
    kind: 'guideline',
    code: 'G7',
    citationTr: 'Pituitary Society International Consensus on Hyperprolactinemia and Prolactinomas, 2023.',
    citationEn: 'Pituitary Society International Consensus on Hyperprolactinemia and Prolactinomas, 2023.',
    scopeTr: 'İlaç ilişkili hiperprolaktinemi değerlendirmesi, ayırıcı tanı ve hipofiz görüntüleme kararları.',
    scopeEn: 'Diagnosis and differential evaluation of hyperprolactinemia, including drug-induced causes and imaging thresholds.',
    url: 'https://doi.org/10.1038/s41574-023-00886-5'
  },
  {
    id: 'G8',
    kind: 'guideline',
    code: 'G8',
    citationTr: 'WFSBP Guidelines on the Assessment and Treatment of Compulsive Sexual Behaviour Disorder (CSBD).',
    citationEn: 'WFSBP Guidelines on the Assessment and Treatment of Compulsive Sexual Behaviour Disorder (CSBD).',
    scopeTr: 'Kompulsif cinsel davranış bozukluğunun klinik değerlendirmesi, ayırıcı tanısı ve kanıt sınırlılıkları.',
    scopeEn: 'Clinical assessment, differential diagnosis, psychotherapeutic framing, and pharmacological evidence limitations in CSBD.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10408697/'
  },
  {
    id: 'G9',
    kind: 'guideline',
    code: 'G9',
    citationTr: 'WFSBP Guidelines for the Biological Treatment of Paraphilic Disorders, 2020.',
    citationEn: 'WFSBP Guidelines for the Biological Treatment of Paraphilic Disorders, 2020.',
    scopeTr: 'Parafilik bozukluklarda klinik sınıflandırma, etik, güvenlik ve uzmanlaşmış yaklaşım.',
    scopeEn: 'Clinical classification, risk ethics, safety, and specialized biological/psychotherapeutic frameworks for paraphilic disorders.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32452729/'
  },
  {
    id: 'G10',
    kind: 'guideline',
    code: 'G10',
    citationTr: 'NICE Guideline NG222: Depression in Adults — Treatment and Management.',
    citationEn: 'NICE Guideline NG222: Depression in Adults — Treatment and Management.',
    scopeTr: 'Depresyon tedavisinde ilaç seçimi, cinsel yan etki tartışması ve kişiye özgü yönetim.',
    scopeEn: 'Antidepressant selection, shared decision-making regarding sexual adverse effects, and individualized depression management.',
    url: 'https://www.nice.org.uk/guidance/ng222'
  },
  {
    id: 'G11',
    kind: 'guideline',
    code: 'G11',
    citationTr: 'WHO Sexual Health — World Health Organization Topic Overview.',
    citationEn: 'WHO Sexual Health — World Health Organization Topic Overview.',
    scopeTr: 'Cinsel sağlığın bütüncül tanımı, insan hakları, rıza, güvenlik ve damgalanmasız sağlık hizmeti.',
    scopeEn: 'Holistic definition of sexual health emphasizing physical, emotional, mental, and social well-being, safety, and autonomy.',
    url: 'https://www.who.int/health-topics/sexual-health'
  }
];

export const SEXUAL_HEALTH_BIBLIOGRAPHY_MAP: Record<SexualHealthRefId, SexualHealthBibliographyItem> = Object.fromEntries(
  [...SEXUAL_HEALTH_TEXTBOOKS, ...SEXUAL_HEALTH_GUIDELINES].map((item) => [item.id, item])
) as Record<SexualHealthRefId, SexualHealthBibliographyItem>;

export const SEXUAL_HEALTH_MODULES: SexualHealthModuleMeta[] = [
  {
    id: 'm1',
    number: '01',
    trSlug: 'psikoseksuel-temeller',
    enSlug: 'psychosexual-foundations',
    titleTr: 'Psikoseksüel Temeller',
    titleEn: 'Psychosexual Foundations',
    summaryTr:
      'Cinsel sağlığın bütüncül tanımı, cinsel yanıt modelleri (Masters–Johnson, Kaplan, Basson), istek, uyarılma, orgazm, nörobiyoloji, psikoseksüel gelişim ve beden algısı.',
    summaryEn:
      'Comprehensive foundations covering sexual health definitions, response cycle models (Masters–Johnson, Kaplan, Basson), desire, arousal, orgasm physiology, neurobiology, development, and body image.',
    scopeTr: 'Normal cinsel çeşitliliği patolojiden ayıran temel biyopsikososyal ve fizyolojik çerçeve.',
    scopeEn: 'Biopsychosocial and physiological foundations distinguishing normative sexual variation from clinical dysfunction.',
    keyRefs: ['B1', 'B2', 'B3', 'B4', 'G1', 'G2', 'G11']
  },
  {
    id: 'm2',
    number: '02',
    trSlug: 'cinsel-islev-bozukluklari',
    enSlug: 'sexual-dysfunctions',
    titleTr: 'Cinsel İşlev Bozuklukları',
    titleEn: 'Sexual Dysfunctions',
    summaryTr:
      'DSM-5-TR ve ICD-11 ayrımlarıyla erektil disfonksiyon, erken ve geç boşalma, hipoaktif cinsel istek, uyarılma, orgazm, genito-pelvik ağrı, vajinismus, disparoni/vulvodini ve ilaç ilişkili işlev bozuklukları.',
    summaryEn:
      'Diagnostic differentiation and multidisciplinary clinical workup across erectile dysfunction, premature and delayed ejaculation, hypoactive desire, FSIAD, orgasmic dysfunction, genito-pelvic pain, vaginismus, dyspareunia/vulvodynia, and medication-induced dysfunction.',
    scopeTr: 'Organik, tıbbi, ilişkisel ve psikojenik etkenleri dışlamadan ele alan klinik değerlendirme.',
    scopeEn: 'Clinical evaluation integrating medical, pharmacological, pelvic-floor, relational, and psychological dimensions.',
    keyRefs: ['B1', 'B2', 'B3', 'B4', 'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G10']
  },
  {
    id: 'm3',
    number: '03',
    trSlug: 'psikiyatri-ve-cinsellik',
    enSlug: 'psychiatry-and-sexuality',
    titleTr: 'Psikiyatri ve Cinsellik',
    titleEn: 'Psychiatry and Sexuality',
    summaryTr:
      'Depresyon, anksiyete, cinsel performans kaygısı, bipolar bozukluk, şizofreni, OKB’de cinsel içerikli obsesyonlar ve TSSB/dissosiyasyon bağlamında psikoseksüel değerlendirme.',
    summaryEn:
      'Interactions between major psychiatric conditions and sexuality: depression, anxiety, performance anxiety, bipolar disorder, schizophrenia, sexual obsessions in OCD, and trauma/dissociation.',
    scopeTr: 'Altta yatan psikiyatrik belirtiler ile tedavi yan etkilerini ayıran klinik yaklaşım.',
    scopeEn: 'Distinguishing primary psychiatric symptomatology from medication effects and trauma-informed care needs.',
    keyRefs: ['B1', 'B2', 'G1', 'G2']
  },
  {
    id: 'm4',
    number: '04',
    trSlug: 'psikofarmakoloji-ve-cinsel-saglik',
    enSlug: 'psychopharmacology-and-sexual-health',
    titleTr: 'Psikofarmakoloji ve Cinsel Sağlık',
    titleEn: 'Psychopharmacology and Sexual Health',
    summaryTr:
      'SSRI/SNRI cinsel yan etkileri, PSSD kanıt ve düzenleyici durumu, antipsikotikler, hiperprolaktinemi, duygudurum dengeleyiciler, karşılaştırmalı antidepresan profil tablosu ve basamaklı klinik yönetim.',
    summaryEn:
      'Psychotropic sexual adverse effects covering SSRIs/SNRIs, PSSD evidence and regulatory notices, antipsychotics, hyperprolactinemia, mood stabilizers, qualitative antidepressant comparisons, and stepwise management.',
    scopeTr: 'Mevcut ilaç monografları ve EMA/NICE/Pituitary Society güncellemeleriyle uyumlu farmakovijilans.',
    scopeEn: 'Pharmacovigilance and clinical management aligned with EMA PRAC, NICE NG222, and Pituitary Society consensus.',
    keyRefs: ['B1', 'G6', 'G7', 'G10']
  },
  {
    id: 'm5',
    number: '05',
    trSlug: 'cinsel-terapi',
    enSlug: 'sex-therapy',
    titleTr: 'Cinsel Terapi',
    titleEn: 'Sex Therapy',
    summaryTr:
      'Cinsel terapinin etik ve klinik ilkeleri, psikoeğitim, Sensate Focus, bilişsel davranışçı cinsel terapi, çift ve farkındalık temelli yaklaşımlar, travma duyarlı terapi ve pelvik taban işbirliği.',
    summaryEn:
      'Ethical and clinical foundations of sex therapy: psychoeducation, Sensate Focus, CBT for sexual concerns, couple-based and mindfulness interventions, trauma-informed practice, and pelvic-floor rehabilitation.',
    scopeTr: 'Kanıt sınırlarına ve gönüllü onama saygılı yapılandırılmış psikoseksüel müdahaleler.',
    scopeEn: 'Evidence-calibrated psychosexual interventions grounded in informed consent, safety, and clinical formulation.',
    keyRefs: ['B1', 'B2']
  },
  {
    id: 'm6',
    number: '06',
    trSlug: 'iliskiler-ve-yakinlik',
    enSlug: 'relationships-and-intimacy',
    titleTr: 'İlişkiler ve Yakınlık',
    titleEn: 'Relationships and Intimacy',
    summaryTr:
      'Bağlanma örüntüleri, partnerler arası istek farklılıkları, duygusal yakınlık, reddedilme hassasiyeti, ilişki çatışmaları ve cinsel doyumun öznel yaşam kalitesiyle ilişkisi.',
    summaryEn:
      'Attachment patterns, partner desire discrepancies, emotional intimacy and communication, rejection sensitivity, relational conflict, and subjective sexual satisfaction.',
    scopeTr: 'İlişki bağlamını deterministik veya patolojik etiketlere indirgemeyen bütüncül bakış.',
    scopeEn: 'Understanding relational dynamics without reducing variation or partner differences to pathology.',
    keyRefs: ['B2', 'B3']
  },
  {
    id: 'm7',
    number: '07',
    trSlug: 'ozel-klinik-konular',
    enSlug: 'special-clinical-topics',
    titleTr: 'Özel Klinik Konular',
    titleEn: 'Special Clinical Topics',
    summaryTr:
      'CSBD (ICD-11), parafili vs. parafilik bozukluk ayrımı, cinsel yönelim ve cinsiyet kimliği, cinsel travma, rıza ve güvenlik sınırları, menopoz, perinatal dönem ve kronik tıbbi hastalıklar.',
    summaryEn:
      'Compulsive sexual behaviour disorder (ICD-11), paraphilia vs. paraphilic disorder distinction, sexual orientation and gender diversity, sexual trauma, consent and safety, menopause, perinatal care, and chronic illness.',
    scopeTr: 'Yüksek etik duyarlılık, damgalama karşıtlığı ve güncel DSM-5-TR/ICD-11/WFSBP ayrımları.',
    scopeEn: 'High ethical rigor, non-stigmatizing care, and strict adherence to DSM-5-TR, ICD-11, and WFSBP distinctions.',
    keyRefs: ['B1', 'B2', 'G1', 'G2', 'G8', 'G9', 'G11']
  },
  {
    id: 'm8',
    number: '08',
    trSlug: 'klinik-degerlendirme',
    enSlug: 'clinical-assessment',
    titleTr: 'Klinik Değerlendirme',
    titleEn: 'Clinical Assessment',
    summaryTr:
      'Mahremiyete saygılı cinsel öykü alma, 4P biyopsikososyal psikoseksüel formülasyon, 8 eksenli ayırıcı tanı matrisi, değerlendirme ölçekleri (ASEX, IIEF, FSFI, PEDT, CSBD-19) ve multidisipliner yönlendirme.',
    summaryEn:
      'Consent-centered sexual history taking, 4P biopsychosocial formulation, 8-axis differential diagnosis table, psychometric scale summaries (ASEX, IIEF, FSFI, PEDT, CSBD-19), and multidisciplinary planning.',
    scopeTr: 'Otomatik tanı koymadan yapılandırılmış klinik değerlendirme ve konsültasyon planlaması.',
    scopeEn: 'Structured clinical assessment, copyrighted scale safeguards, and specialist referral planning without automated diagnosis.',
    keyRefs: ['B1', 'B2', 'B3', 'G3', 'G5']
  }
];

export const SEXUAL_HEALTH_TOPICS: SexualHealthTopic[] = [
  // =========================================================================
  // MODULE 01 — PSİKOSEKSÜEL TEMELLER / PSYCHOSEXUAL FOUNDATIONS
  // =========================================================================
  {
    number: 1,
    id: 'sexuality-and-mental-health',
    moduleId: 'm1',
    trSlug: 'cinsellik-ve-ruh-sagligi',
    enSlug: 'sexuality-and-mental-health',
    titleTr: 'Cinsellik ve Ruh Sağlığı',
    titleEn: 'Sexuality and Mental Health',
    paragraphsTr: [
      'Cinsel sağlık; fiziksel, duygusal, zihinsel ve sosyal iyilik halinin bir bileşenidir. Yalnızca hastalık veya cinsel işlev bozukluğunun bulunmamasıyla tanımlanmaz.',
      'Cinsel işlevler biyolojik özellikler, genel sağlık durumu, ruhsal belirtiler, kullanılan ilaçlar, ilişki dinamikleri, kültürel koşullar ve kişisel deneyimlerin etkileşimiyle şekillenebilir.',
      'Klinik değerlendirmede kişinin kendi yakınması, beklentileri, yaşadığı sıkıntı, güvenliği ve işlevselliği esas alınmalıdır.',
      'Cinsel ilgi ve davranışların toplumsal ortalamadan farklı olması tek başına hastalık göstergesi değildir.'
    ],
    paragraphsEn: [
      'Sexual health is an integral component of physical, emotional, mental, and social well-being. It is not merely defined by the absence of disease, dysfunction, or infirmity.',
      'Sexual functioning is shaped by the interplay of biological factors, general medical status, psychiatric symptoms, medications, relationship dynamics, cultural context, and personal life experiences.',
      'Clinical evaluation should center on the individual’s own concern, expectations, experienced distress, physical and psychological safety, and functional impact.',
      'Variations in sexual interest or behaviour from perceived social averages do not by themselves indicate psychiatric or medical pathology.'
    ],
    references: ['B1', 'B3', 'G11'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsellik ve psikoloji', 'psikoseksüel sağlık', 'cinsel sağlık ruh sağlığı', 'cinsel iyilik hali'],
    searchAliasesEn: ['sexual health psychiatry', 'psychology of sexuality', 'psychosexual health', 'holistic sexual well-being'],
    crossLinks: {
      patientGuides: ['depression', 'anxiety'],
      disorders: ['sexual_dysfunctions_overview']
    }
  },
  {
    number: 2,
    id: 'sexual-response-cycle',
    moduleId: 'm1',
    trSlug: 'cinsel-yanit-dongusu',
    enSlug: 'sexual-response-cycle',
    titleTr: 'Cinsel Yanıt Döngüsü',
    titleEn: 'Sexual Response Cycle',
    paragraphsTr: [
      'Masters ve Johnson’ın uyarılma, plato, orgazm ve çözülme evrelerinden oluşan modeli cinsel fizyolojinin anlaşılmasında tarihsel öneme sahiptir.',
      'Kaplan’ın modeli cinsel isteği ayrı bir bileşen olarak ele alırken Basson’un döngüsel modeli, isteğin bazı kişilerde yakınlık veya uyarılmaya yanıt olarak gelişebileceğini vurgular.',
      'Cinsel yanıt her zaman doğrusal ilerlemez. Bu modeller evrensel biyolojik yasalar değil, klinik ve kuramsal açıklama çerçeveleridir.'
    ],
    paragraphsEn: [
      'Masters and Johnson’s model—comprising excitement, plateau, orgasm, and resolution—holds foundational historical value in describing physiological sexual response.',
      'Kaplan’s model introduced sexual desire as a distinct phase, whereas Basson’s circular model highlights that responsive desire may emerge during intimacy or stimulation rather than preceding them.',
      'Sexual response does not always progress linearly. These frameworks represent conceptual clinical models rather than rigid universal biological laws.'
    ],
    references: ['B2', 'B3', 'B4'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel yanıt döngüsü', 'Masters Johnson', 'Basson modeli', 'Kaplan cinsel yanıt'],
    searchAliasesEn: ['sexual response cycle', 'Masters and Johnson', 'Basson circular model', 'Kaplan triphasic model']
  },
  {
    number: 3,
    id: 'sexual-desire-and-libido',
    moduleId: 'm1',
    trSlug: 'cinsel-istek-ve-libido',
    enSlug: 'sexual-desire-and-libido',
    titleTr: 'Cinsel İstek ve Libido',
    titleEn: 'Sexual Desire and Libido',
    paragraphsTr: [
      'Cinsel istek, cinsel etkinliğe yönelik öznel ilgi ve motivasyonu ifade eder. Kendiliğinden ortaya çıkabileceği gibi uygun koşullara ve uyarılmaya yanıt olarak da gelişebilir.',
      'Stres, uyku, depresyon, kronik hastalıklar, ilaçlar, hormonal durum ve ilişkisel faktörler cinsel istekle ilişkili olabilir.',
      'Düşük cinsel istek tek başına bozukluk değildir. Süreklilik, kişisel sıkıntı, bağlam ve bireyin beklentileri değerlendirilmelidir.',
      'Aseksüellik cinsel işlev bozukluğuyla eş anlamlı değildir.'
    ],
    paragraphsEn: [
      'Sexual desire refers to subjective interest in and motivation for sexual activity. It may arise spontaneously or develop responsively in favourable contexts and with stimulation.',
      'Stress, sleep quality, depression, chronic medical illness, medications, endocrine status, and relational dynamics can all interact with sexual desire.',
      'Low sexual desire by itself is not a disorder. Duration, personal distress, interpersonal context, and individual expectations must be carefully evaluated.',
      'Asexuality is not synonymous with sexual dysfunction.'
    ],
    references: ['B1', 'B4', 'G1', 'G2'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel istek', 'libido azalması', 'düşük libido', 'cinsel isteksizlik', 'aseksüellik'],
    searchAliasesEn: ['sexual desire', 'low libido', 'low sexual desire', 'spontaneous and responsive desire', 'asexuality'],
    crossLinks: {
      patientGuides: ['depression'],
      disorders: ['mdd', 'sexual_dysfunctions_overview'],
      medications: ['sertraline', 'bupropion']
    }
  },
  {
    number: 4,
    id: 'sexual-arousal',
    moduleId: 'm1',
    trSlug: 'cinsel-uyarilma',
    enSlug: 'sexual-arousal',
    titleTr: 'Cinsel Uyarılma',
    titleEn: 'Sexual Arousal',
    paragraphsTr: [
      'Cinsel uyarılmanın öznel ve fizyolojik bileşenleri vardır. Bu bileşenler her zaman eşzamanlı veya aynı yoğunlukta ortaya çıkmayabilir.'
    ],
    paragraphsEn: [
      'Sexual arousal involves both subjective and physiological components, which do not always occur simultaneously or at the same intensity.'
    ],
    references: ['B3', 'B4'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel uyarılma', 'öznel uyarılma', 'genital uyarılma'],
    searchAliasesEn: ['sexual arousal', 'subjective arousal', 'physiological arousal']
  },
  {
    number: 5,
    id: 'physiology-and-psychology-of-orgasm',
    moduleId: 'm1',
    trSlug: 'orgazm-fizyolojisi-ve-psikolojisi',
    enSlug: 'physiology-and-psychology-of-orgasm',
    titleTr: 'Orgazm Fizyolojisi ve Psikolojisi',
    titleEn: 'Physiology and Psychology of Orgasm',
    paragraphsTr: [
      'Orgazm, fizyolojik ve öznel deneyimlerin etkileşimini içerir. Deneyimin yoğunluğu, süresi ve özellikleri bireysel farklılıklar gösterebilir.'
    ],
    paragraphsEn: [
      'Orgasm involves the interaction of physiological and subjective processes, with substantial individual variation in intensity, duration, and perceived features.'
    ],
    references: ['B3', 'B4'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['orgazm fizyolojisi', 'orgazm psikolojisi'],
    searchAliasesEn: ['physiology of orgasm', 'psychology of orgasm']
  },
  {
    number: 6,
    id: 'neurobiology-of-sexual-response',
    moduleId: 'm1',
    trSlug: 'cinsel-yanitin-norobiyolojisi',
    enSlug: 'neurobiology-of-sexual-response',
    titleTr: 'Cinsel Yanıtın Nörobiyolojisi',
    titleEn: 'Neurobiology of Sexual Response',
    paragraphsTr: [
      'Dopamin, serotonin, noradrenalin, hormonal süreçler ve otonom sinir sistemi cinsel yanıtın farklı bileşenleriyle ilişkilidir. Cinsel işlevlerin tamamı tek bir nörotransmitter üzerinden açıklanamaz.'
    ],
    paragraphsEn: [
      'Dopamine, serotonin, norepinephrine, endocrine signaling, and the autonomic nervous system relate to different aspects of sexual response; sexual functioning cannot be reduced to any single neurotransmitter.'
    ],
    references: ['B1', 'B3'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel yanıt nörobiyolojisi', 'dopamin serotonin cinsellik'],
    searchAliasesEn: ['neurobiology of sexual response', 'dopamine serotonin sexual function']
  },
  {
    number: 7,
    id: 'psychosexual-development',
    moduleId: 'm1',
    trSlug: 'psikoseksuel-gelisim',
    enSlug: 'psychosexual-development',
    titleTr: 'Psikoseksüel Gelişim',
    titleEn: 'Psychosexual Development',
    paragraphsTr: [
      'Psikoseksüel gelişim biyolojik, psikolojik ve toplumsal etkenlerin etkileşimiyle şekillenir. Tarihsel psikodinamik gelişim modelleri kanıtlanmış evrensel gelişim mekanizmaları olarak değil, kuramsal çerçeveler olarak sunulmalıdır.'
    ],
    paragraphsEn: [
      'Psychosexual development is shaped by interacting biological, psychological, and social influences; historical psychodynamic developmental stages should be understood as theoretical frameworks rather than proven universal mechanisms.'
    ],
    references: ['B1', 'B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['psikoseksüel gelişim', 'psikodinamik gelişim modelleri'],
    searchAliasesEn: ['psychosexual development', 'psychodynamic developmental theory']
  },
  {
    number: 8,
    id: 'body-image-and-sexuality',
    moduleId: 'm1',
    trSlug: 'beden-algisi-ve-cinsellik',
    enSlug: 'body-image-and-sexuality',
    titleTr: 'Beden Algısı ve Cinsellik',
    titleEn: 'Body Image and Sexuality',
    paragraphsTr: [
      'Beden algısı cinsel özsaygı, yakınlık ve öznel cinsel doyumla ilişkili olabilir. Bu ilişkiler bireyseldir ve tek yönlü nedensellik göstermez.'
    ],
    paragraphsEn: [
      'Body image may be associated with sexual self-esteem, intimacy, and subjective sexual satisfaction; these links vary individually and do not reflect simple one-way causation.'
    ],
    references: ['B2', 'B4'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['beden algısı ve cinsellik', 'cinsel özsaygı'],
    searchAliasesEn: ['body image and sexuality', 'sexual self-esteem']
  },

  // =========================================================================
  // MODULE 02 — CİNSEL İŞLEV BOZUKLUKLARI / SEXUAL DYSFUNCTIONS
  // =========================================================================
  {
    number: 9,
    id: 'erectile-dysfunction',
    moduleId: 'm2',
    trSlug: 'erektil-disfonksiyon',
    enSlug: 'erectile-dysfunction',
    titleTr: 'Erektil Disfonksiyon',
    titleEn: 'Erectile Dysfunction',
    paragraphsTr: [
      'Erektil disfonksiyon, tatmin edici cinsel etkinlik için yeterli ereksiyonun sağlanması veya sürdürülmesinde tekrarlayan güçlük yaşanmasıdır.',
      'Vasküler, nörolojik, endokrin, psikolojik, ilişkisel ve ilaç ilişkili faktörler birlikte veya ayrı ayrı rol oynayabilir.',
      'Sabah ereksiyonlarının bulunması ya da yakınmanın durumsal olması değerlendirmeye katkı sağlayabilir ancak organik nedenleri kesin olarak dışlamaz.',
      'Klinik değerlendirmede başlangıç, süre, eşlik eden hastalıklar, ilaçlar, kardiyovasküler risk, gerektiğinde fizik muayene ve laboratuvar incelemeleri ele alınır.',
      'Tedavide değiştirilebilir risk faktörlerinin yönetimi, psikoseksüel müdahaleler ve uygun hastalarda PDE5 inhibitörleri değerlendirilebilir.',
      'PDE5 inhibitörlerinin nitratlarla birlikte kullanılması kontrendikedir.',
      'Yeni başlayan erektil disfonksiyon bazı kişilerde kardiyovasküler risk değerlendirmesi gerektirebilir.'
    ],
    paragraphsEn: [
      'Erectile dysfunction is the recurrent inability to attain or maintain an erection sufficient for satisfactory sexual activity.',
      'Vascular, neurological, endocrine, psychological, relational, and medication-related factors may operate independently or together.',
      'The presence of nocturnal/morning erections or situational variability can inform clinical assessment, but does not definitively exclude organic pathology.',
      'Clinical evaluation covers onset, duration, medical comorbidities, current medications, cardiovascular risk assessment, and targeted physical examination or laboratory testing when indicated.',
      'Management may include addressing modifiable risk factors, psychosexual interventions, and—where medically appropriate—phosphodiesterase-5 (PDE5) inhibitors.',
      'Co-administration of PDE5 inhibitors with organic nitrates is contraindicated due to severe hypotension risk.',
      'New-onset erectile dysfunction may warrant cardiovascular risk stratification in relevant patients.'
    ],
    clinicalNoteTr: 'Güvenlik Uyarısı: PDE5 inhibitörleri ile nitratların (ve guanilat siklaz uyarıcılarının) eşzamanlı kullanımı yaşamı tehdit eden hipotansiyon nedeniyle kontrendikedir.',
    clinicalNoteEn: 'Safety Warning: Concomitant use of PDE5 inhibitors and nitrates (or guanylate cyclase stimulators) is contraindicated due to risk of severe hypotension.',
    references: ['B3', 'G3'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['erektil disfonksiyon', 'sertleşme sorunu', 'sertleşme bozukluğu', 'PDE5 inhibitörü', 'kardiyovasküler risk'],
    searchAliasesEn: ['erectile dysfunction', 'ED assessment', 'PDE5 inhibitors nitrates contraindication', 'cardiovascular erectile dysfunction'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview'],
      scales: ['asex']
    }
  },
  {
    number: 10,
    id: 'premature-ejaculation',
    moduleId: 'm2',
    trSlug: 'erken-bosalma',
    enSlug: 'premature-ejaculation',
    titleTr: 'Erken Boşalma',
    titleEn: 'Premature Ejaculation',
    paragraphsTr: [
      'Erken boşalma, ejakülasyon zamanlaması üzerindeki kontrolün azalması ve bunun belirgin kişisel sıkıntı veya ilişkisel güçlüklere yol açmasıyla karakterize bir klinik yakınmadır.',
      'Yaşam boyu ve sonradan gelişen örüntüler ayırt edilmelidir. Tanı yalnızca dakika hesabıyla konulmamalıdır.',
      'Eşlik eden erektil işlev sorunları, anksiyete, tıbbi durumlar ve ilişkisel etkenler değerlendirilir.',
      'Psikoseksüel müdahaleler, seçilmiş topikal veya sistemik ilaç seçenekleri ve kombine yaklaşımlar kullanılabilir.',
      'Dapoksetinin ruhsat durumu ülkeye göre değişebilir. Diğer SSRI’ların bu amaçla kullanımı birçok bölgede endikasyon dışıdır.'
    ],
    paragraphsEn: [
      'Premature ejaculation is a clinical complaint characterized by reduced perceived control over ejaculatory timing accompanied by marked personal distress or interpersonal difficulty.',
      'Lifelong and acquired patterns should be differentiated; diagnosis must not rely solely on a rigid stopwatch threshold.',
      'Co-occurring erectile difficulties, anxiety, underlying medical conditions, and relational factors require evaluation.',
      'Management options include psychosexual interventions, selected topical or systemic pharmacotherapies, and combined approaches.',
      'Regulatory approval of dapoxetine varies by jurisdiction, and the use of other SSRIs for premature ejaculation is off-label in many regions.'
    ],
    references: ['B2', 'B3', 'G3'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['erken boşalma', 'prematür ejakülasyon', 'dapoksetin', 'ejakülasyon kontrolü'],
    searchAliasesEn: ['premature ejaculation', 'PE guidelines', 'dapoxetine off-label SSRI', 'ejaculatory control'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview']
    }
  },
  {
    number: 11,
    id: 'delayed-ejaculation',
    moduleId: 'm2',
    trSlug: 'gec-bosalma',
    enSlug: 'delayed-ejaculation',
    titleTr: 'Geç Boşalma',
    titleEn: 'Delayed Ejaculation',
    paragraphsTr: [
      'Geç boşalma, ejakülasyonun belirgin biçimde gecikmesi, seyrekleşmesi veya gerçekleşmemesiyle ilişkili bir yakınmadır.',
      'Orgazm ve ejakülasyon farklı fizyolojik olaylar olduğundan değerlendirmede birbirinden ayrılmalıdır.',
      'Serotonerjik antidepresanlar, nörolojik hastalıklar, cerrahi girişimler, psikolojik ve ilişkisel faktörler katkıda bulunabilir.',
      'Tedavi olası nedenlere göre bireyselleştirilir. Bütün hastalar için kanıtlanmış tek bir farmakolojik tedavi bulunmamaktadır.'
    ],
    paragraphsEn: [
      'Delayed ejaculation involves a marked delay, infrequency, or absence of ejaculation despite adequate sexual stimulation and desire.',
      'Because orgasm and ejaculation are distinct physiological events, clinical evaluation should distinguish between them.',
      'Serotonergic antidepressants, neurological conditions, pelvic or spinal surgeries, and psychological or relational factors may contribute.',
      'Treatment is individualized to likely contributing factors; no single universally proven pharmacological agent exists for all patients.'
    ],
    references: ['B1', 'B3', 'G3'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['geç boşalma', 'anekülasayon', 'orgazm gecikmesi', 'SSRI geç boşalma'],
    searchAliasesEn: ['delayed ejaculation', 'anejaculation', 'SSRI delayed orgasm', 'ejaculation vs orgasm'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview', 'hyperprolactinemia_iatrogenic'],
      medications: ['paroxetine', 'sertraline', 'clomipramine']
    }
  },
  {
    number: 12,
    id: 'male-hypoactive-sexual-desire',
    moduleId: 'm2',
    trSlug: 'erkekte-hipoaktif-cinsel-istek',
    enSlug: 'male-hypoactive-sexual-desire',
    titleTr: 'Erkekte Hipoaktif Cinsel İstek',
    titleEn: 'Male Hypoactive Sexual Desire',
    paragraphsTr: [
      'Erkekte cinsel isteğin azalması ruhsal, hormonal, tıbbi veya ilişkisel faktörlerle bağlantılı olabilir. Klinik sıkıntı, yakınmanın seyri ve diğer cinsel işlev alanları değerlendirilmelidir.'
    ],
    paragraphsEn: [
      'Reduced sexual desire in men may relate to psychological, endocrine, general medical, or relational factors; clinical distress, longitudinal course, and other sexual domains should be assessed together.'
    ],
    references: ['B1', 'B3', 'G1', 'G3'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['erkekte düşük cinsel istek', 'erkekte hipoaktif cinsel istek', 'erkekte libido kaybı'],
    searchAliasesEn: ['male hypoactive sexual desire disorder', 'low male libido']
  },
  {
    number: 13,
    id: 'female-sexual-interest-and-arousal-disorder',
    moduleId: 'm2',
    trSlug: 'kadinda-cinsel-ilgi-ve-uyarilma-bozuklugu',
    enSlug: 'female-sexual-interest-and-arousal-disorder',
    titleTr: 'Kadında Cinsel İlgi ve Uyarılma Bozukluğu',
    titleEn: 'Female Sexual Interest and Arousal Disorder',
    paragraphsTr: [
      'Cinsel istekte, öznel uyarılmada veya cinsel etkinliğe yönelik ilgi ve yanıtta azalma ile ilişkili klinik tablodur.',
      'DSM-5-TR ve ICD-11 sınıflandırmaları farklılık gösterebilir. Tanı ölçütleri birbirine karıştırılmamalıdır.',
      'Depresyon, anksiyete, ilaçlar, menopoz, ağrı, kronik hastalıklar ve ilişki bağlamı araştırılmalıdır.',
      'Öznel uyarılma ile genital fizyolojik yanıt her zaman paralel seyretmez.',
      'Tedavi, katkıda bulunan etkenlerin değerlendirilmesi ve uygun psikoseksüel veya tıbbi müdahalelerin bireyselleştirilmesine dayanır.'
    ],
    paragraphsEn: [
      'Female sexual interest and arousal disorder describes a persistent reduction in sexual interest, subjective excitement, or responsive engagement with sexual cues.',
      'DSM-5-TR and ICD-11 diagnostic frameworks classify desire and arousal differently; their respective criteria must not be conflated.',
      'Evaluation should examine depression, anxiety, medications, menopausal status, sexual pain, chronic illness, and relationship context.',
      'Subjective sexual arousal and physiological genital vasocongestion do not always correlate closely.',
      'Management relies on identifying modifiable contributors and tailoring appropriate psychosexual or medical interventions.'
    ],
    references: ['B4', 'G1', 'G2', 'G5'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['kadında cinsel ilgi ve uyarılma bozukluğu', 'FSIAD', 'kadın cinsel işlev bozuklukları'],
    searchAliasesEn: ['female sexual interest and arousal disorder', 'FSIAD', 'female sexual dysfunction DSM-5-TR ICD-11'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview']
    }
  },
  {
    number: 14,
    id: 'hypoactive-sexual-desire-disorder',
    moduleId: 'm2',
    trSlug: 'hipoaktif-cinsel-istek-bozuklugu',
    enSlug: 'hypoactive-sexual-desire-disorder',
    titleTr: 'Hipoaktif Cinsel İstek Bozukluğu',
    titleEn: 'Hypoactive Sexual Desire Disorder',
    paragraphsTr: [
      'Cinsel istekte azalma kişisel sıkıntıyla ilişkili olduğunda klinik değerlendirme gerektirebilir.',
      'HSDD kavramı DSM-5-TR’deki kadın cinsel ilgi/uyarılma bozukluğuyla tamamen özdeş değildir.',
      'Hormonal incelemeler klinik endikasyona göre yapılmalıdır. Tek bir hormon ölçümü cinsel istek bozukluğunu doğrulamaz.',
      'Sistemik testosteron, belirli postmenopozal HSDD hastalarında uzman değerlendirmesiyle düşünülebilir. Genel bir libido artırıcı tedavi olarak sunulmamalıdır.',
      'Uzun dönem güvenlilik verilerinin sınırlılıkları ve bölgesel ruhsat farklılıkları belirtilmelidir.'
    ],
    paragraphsEn: [
      'Reduced sexual desire warrants clinical assessment when accompanied by personal distress and not better explained by contextual or medical factors.',
      'The clinical construct of HSDD is not identical to DSM-5-TR Female Sexual Interest/Arousal Disorder.',
      'Endocrine testing should follow clinical indication; a single hormone measurement does not establish or confirm a sexual desire disorder.',
      'Systemic testosterone may be considered under specialist supervision for selected postmenopausal women with HSDD, and must not be framed as a general libido-enhancing treatment.',
      'Limitations in long-term safety data and regional differences in regulatory approval should be explicitly discussed.'
    ],
    references: ['B4', 'G4', 'G5'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['HSDD', 'hipoaktif cinsel istek bozukluğu', 'testosteron HSDD', 'cinsel isteksizlik tanı'],
    searchAliasesEn: ['hypoactive sexual desire disorder', 'HSDD', 'ISSWSH testosterone guideline', 'differential diagnosis of low sexual desire'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview']
    }
  },
  {
    number: 15,
    id: 'female-orgasmic-disorder',
    moduleId: 'm2',
    trSlug: 'kadinda-orgazm-bozuklugu',
    enSlug: 'female-orgasmic-disorder',
    titleTr: 'Kadında Orgazm Bozukluğu',
    titleEn: 'Female Orgasmic Disorder',
    paragraphsTr: [
      'Orgazmın gecikmesi, seyrekleşmesi, gerçekleşmemesi veya yoğunluğunda belirgin azalma ile ilişkili olabilir.',
      'Cinsel uyarılma koşulları, ilaç kullanımı, nörolojik ve endokrin faktörler, psikolojik durum ve ilişkisel özellikler değerlendirilir.',
      'Orgazmın belirli bir cinsel etkinlik sırasında gerçekleşmemesi tek başına bozukluk anlamına gelmez.',
      'Klinik önem, kişinin yakınması ve yaşadığı sıkıntıya göre belirlenir.',
      'Tedavide bilgilendirme, psikoseksüel değerlendirme ve uygun psikoterapötik müdahaleler düşünülebilir.'
    ],
    paragraphsEn: [
      'Female orgasmic disorder may involve marked delay, infrequency, absence, or significantly reduced intensity of orgasmic sensation.',
      'Assessment covers adequacy of sexual stimulation, medication effects, neurological and endocrine factors, psychological state, and relationship context.',
      'Absence of orgasm during a specific type of sexual activity does not by itself constitute a disorder.',
      'Clinical significance depends on the individual’s own experience and associated distress.',
      'Management may involve accurate psychoeducation, psychosexual assessment, and tailored psychotherapeutic interventions.'
    ],
    references: ['B2', 'B4', 'G5'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['kadında orgazm bozukluğu', 'orgazm güçlüğü', 'FOD'],
    searchAliasesEn: ['female orgasmic disorder', 'FOD', 'female sexual dysfunction'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview']
    }
  },
  {
    number: 16,
    id: 'anorgasmia',
    moduleId: 'm2',
    trSlug: 'anorgazmi',
    enSlug: 'anorgasmia',
    titleTr: 'Anorgazmi',
    titleEn: 'Anorgasmia',
    paragraphsTr: [
      'Anorgazmi, orgazmın gerçekleşmemesini tanımlayan klinik bir terimdir. Yaşam boyu veya sonradan gelişebilir; tıbbi, farmakolojik ve psikososyal etkenler birlikte değerlendirilmelidir.'
    ],
    paragraphsEn: [
      'Anorgasmia is a clinical term describing the absence of orgasm; it may be lifelong or acquired and requires combined evaluation of medical, pharmacological, and psychosocial factors.'
    ],
    references: ['B1', 'B4'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['anorgazmi', 'orgazm olamama'],
    searchAliasesEn: ['anorgasmia', 'inability to reach orgasm']
  },
  {
    number: 17,
    id: 'genito-pelvic-pain-penetration-disorder',
    moduleId: 'm2',
    trSlug: 'genito-pelvik-agri-ve-penetrasyon-bozuklugu',
    enSlug: 'genito-pelvic-pain-penetration-disorder',
    titleTr: 'Genito-Pelvik Ağrı ve Penetrasyon Bozukluğu',
    titleEn: 'Genito-Pelvic Pain and Penetration Disorder',
    paragraphsTr: [
      'Ağrı, korku, kaçınma ve pelvik taban kaslarının aşırı aktivitesi gibi farklı bileşenlerle ortaya çıkabilir.',
      'Vulvodini, enfeksiyonlar, dermatolojik durumlar, genitoüriner menopoz sendromu, endometriozis ve pelvik taban işlev bozuklukları ayırıcı değerlendirmede yer alabilir.',
      'Yakınmalar otomatik olarak psikolojik kökenli kabul edilmemelidir.',
      'Muayene ve tedavi bilgilendirilmiş onamla, kişinin kontrolü ve güvenliği korunarak yürütülmelidir.',
      'Tedavi jinekolojik değerlendirme, pelvik taban fizyoterapisi, ağrı yönetimi ve uygun psikoseksüel müdahaleleri içerebilir.'
    ],
    paragraphsEn: [
      'Genito-pelvic pain/penetration disorder can present with varying combinations of pain, fear, avoidance, and pelvic-floor muscle overactivity.',
      'Differential evaluation should consider vulvodynia, infections, vulvar dermatoses, genitourinary syndrome of menopause, endometriosis, and pelvic-floor dysfunction.',
      'Presenting symptoms must never be presumed automatically psychological in origin.',
      'Physical examination and care must proceed with explicit informed consent, preserving the patient’s control and sense of safety.',
      'Multidisciplinary care may combine gynecologic assessment, pelvic-floor physiotherapy, targeted pain management, and psychosexual interventions.'
    ],
    references: ['B2', 'B4', 'G1', 'G5'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['genito-pelvik ağrı', 'penetrasyon bozukluğu', 'cinsel ağrı', 'pelvik taban', 'GPPPD'],
    searchAliasesEn: ['genito-pelvic pain', 'penetration disorder', 'GPPPD', 'genito-pelvic pain differential diagnosis'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview']
    }
  },
  {
    number: 18,
    id: 'vaginismus',
    moduleId: 'm2',
    trSlug: 'vajinismus',
    enSlug: 'vaginismus',
    titleTr: 'Vajinismus',
    titleEn: 'Vaginismus',
    paragraphsTr: [
      'Vajinismus terimi güncel klinik kullanımda varlığını sürdürmektedir. DSM-5-TR’deki genito-pelvik ağrı/penetrasyon bozukluğu sınıflandırmasıyla ilişkisi açıklanmalıdır.',
      'Pelvik taban yanıtları, ağrı, korku, kaçınma ve diğer tıbbi veya psikososyal etkenler değerlendirilmelidir.',
      'Vajinismus yalnızca psikolojik bir sorun veya yalnızca kas spazmı olarak açıklanmamalıdır.',
      'Tedavi kişinin yakınmaları, güvenliği, tercihleri ve klinik gereksinimlerine göre multidisipliner olarak planlanabilir.'
    ],
    paragraphsEn: [
      'The term vaginismus remains widely used in clinical practice, and its conceptual relationship to DSM-5-TR genito-pelvic pain/penetration disorder should be clearly explained.',
      'Assessment addresses pelvic-floor muscle guarding, pain, anticipatory fear, avoidance, and medical or psychosocial contributors.',
      'Vaginismus should not be reduced exclusively to either a purely psychological condition or an isolated muscular spasm.',
      'Management is planned multidisciplinary according to individual symptoms, physical and psychological safety, preferences, and clinical findings.'
    ],
    references: ['B2', 'B4', 'G1'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['vajinismus', 'vajinismus nedir', 'vajinismus genito-pelvik ağrı farkı'],
    searchAliasesEn: ['vaginismus', 'vaginismus vs genito-pelvic pain', 'pelvic floor guarding'],
    crossLinks: {
      disorders: ['sexual_dysfunctions_overview']
    }
  },
  {
    number: 19,
    id: 'dyspareunia-and-vulvodynia',
    moduleId: 'm2',
    trSlug: 'disparoni-ve-vulvodini',
    enSlug: 'dyspareunia-and-vulvodynia',
    titleTr: 'Disparoni ve Vulvodini',
    titleEn: 'Dyspareunia and Vulvodynia',
    paragraphsTr: [
      'Disparoni cinsel etkinlikle ilişkili ağrıyı tanımlarken vulvodini, belirgin bir nedene bağlanamayan ve tanımlanmış süre ölçütünü karşılayan vulvar ağrı durumunu ifade eder.',
      'İki terim eş anlamlı değildir. Jinekolojik ve multidisipliner değerlendirme gerekebilir.'
    ],
    paragraphsEn: [
      'Dyspareunia refers to pain associated with sexual activity, whereas vulvodynia denotes chronic vulvar pain lacking an identifiable specific cause and meeting established duration criteria.',
      'These terms are not synonymous, and gynecological as well as multidisciplinary evaluation may be required.'
    ],
    references: ['B4', 'G5'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['disparoni', 'vulvodini', 'cinsel ağrı'],
    searchAliasesEn: ['dyspareunia', 'vulvodynia', 'sexual pain']
  },
  {
    number: 20,
    id: 'medication-induced-sexual-dysfunction',
    moduleId: 'm2',
    trSlug: 'ilac-iliskili-cinsel-islev-bozuklugu',
    enSlug: 'medication-induced-sexual-dysfunction',
    titleTr: 'İlaç İlişkili Cinsel İşlev Bozukluğu',
    titleEn: 'Medication-Induced Sexual Dysfunction',
    paragraphsTr: [
      'Psikotrop ilaçlar cinsel istek, uyarılma, ereksiyon, lubrikasyon, orgazm ve ejakülasyon üzerinde farklı etkiler gösterebilir.',
      'Depresyon ve anksiyete de benzer yakınmalara neden olabileceğinden tedavi öncesindeki cinsel işlev düzeyi önemlidir.',
      'Yakınmanın başlangıcı, ilaç ve doz değişiklikleriyle zamansal ilişkisi, ruhsal belirtilerin seyri ve diğer tıbbi nedenler değerlendirilmelidir.',
      'Yönetim seçenekleri arasında uygun olgularda doz düzenlemesi, görece düşük cinsel yan etki riskine sahip ilaca geçiş veya seçilmiş ek tedaviler bulunabilir.',
      'İlaç değişiklikleri hekim değerlendirmesiyle yapılmalıdır.'
    ],
    paragraphsEn: [
      'Psychotropic medications can affect sexual desire, subjective arousal, erection, lubrication, orgasm, and ejaculation through distinct receptor and endocrine pathways.',
      'Because depression and anxiety themselves frequently impair sexual function, baseline pre-treatment sexual functioning is critical to clarify attribution.',
      'Assessment tracks symptom onset, temporal relationship to medication initiation or dose changes, psychiatric symptom course, and medical differentials.',
      'Management options in suitable cases include dose adjustment, switching to an agent with lower sexual adverse-effect liability, or selected adjunctive strategies.',
      'Any medication modification should be carried out under physician supervision.'
    ],
    references: ['B1', 'B3', 'G6', 'G10'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['ilaç ilişkili cinsel işlev bozukluğu', 'psikotrop cinsel yan etki', 'antidepresan cinsel yan etkileri'],
    searchAliasesEn: ['medication-induced sexual dysfunction', 'psychotropic sexual side effects', 'sexual dysfunction during antidepressant treatment'],
    crossLinks: {
      disorders: ['hyperprolactinemia_iatrogenic'],
      medications: ['sertraline', 'paroxetine', 'bupropion', 'risperidone'],
      patientGuides: ['depression'],
      scales: ['asex']
    }
  },

  // =========================================================================
  // MODULE 03 — PSİKİYATRİ VE CİNSELLİK / PSYCHIATRY AND SEXUALITY
  // =========================================================================
  {
    number: 21,
    id: 'depression-and-sexuality',
    moduleId: 'm3',
    trSlug: 'depresyon-ve-cinsellik',
    enSlug: 'depression-and-sexuality',
    titleTr: 'Depresyon ve Cinsellik',
    titleEn: 'Depression and Sexuality',
    paragraphsTr: [
      'Depresyon cinsel istek, haz deneyimi, enerji düzeyi ve yakınlık üzerinde etkili olabilir. Hastalığın kendisi ile tedavinin olası cinsel yan etkileri ayrı değerlendirilmelidir.'
    ],
    paragraphsEn: [
      'Depression can affect sexual desire, hedonic capacity, energy, and relational closeness; clinical effects of the depressive episode should be distinguished from potential treatment-related sexual side effects.'
    ],
    references: ['B1', 'G10'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['depresyon ve cinsellik', 'depresyon ve libido azalması'],
    searchAliasesEn: ['depression and sexuality', 'depression low libido'],
    crossLinks: {
      patientGuides: ['depression'],
      disorders: ['mdd']
    }
  },
  {
    number: 22,
    id: 'anxiety-and-sexual-function',
    moduleId: 'm3',
    trSlug: 'anksiyete-ve-cinsel-islev',
    enSlug: 'anxiety-and-sexual-function',
    titleTr: 'Anksiyete ve Cinsel İşlev',
    titleEn: 'Anxiety and Sexual Function',
    paragraphsTr: [
      'Anksiyete dikkat süreçleri, beklentiler ve otonom uyarılma üzerinden cinsel deneyimi etkileyebilir. Eşlik eden tıbbi ve ilişkisel faktörler göz ardı edilmemelidir.'
    ],
    paragraphsEn: [
      'Anxiety can alter sexual experience through attentional bias, anticipatory expectations, and autonomic arousal; co-occurring medical and relational factors should not be overlooked.'
    ],
    references: ['B1', 'B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['anksiyete ve cinsel işlev', 'kaygı ve cinsellik'],
    searchAliasesEn: ['anxiety and sexual function'],
    crossLinks: {
      patientGuides: ['anxiety']
    }
  },
  {
    number: 23,
    id: 'sexual-performance-anxiety',
    moduleId: 'm3',
    trSlug: 'cinsel-performans-anksiyetesi',
    enSlug: 'sexual-performance-anxiety',
    titleTr: 'Cinsel Performans Anksiyetesi',
    titleEn: 'Sexual Performance Anxiety',
    paragraphsTr: [
      'Cinsel performansa ilişkin endişeler kişinin dikkatini bedensel duyumlardan ve duygusal yakınlıktan uzaklaştırabilir.',
      'Kendini sürekli değerlendirme, başarısızlık beklentisi ve kaçınma bazı kişilerde güçlüklerin sürmesine katkıda bulunabilir.',
      'Bu süreç yalnızca psikolojik nedenlere bağlanmamalıdır. Tıbbi durumlar, ilaçlar, ağrı ve ilişki bağlamı da değerlendirilmelidir.',
      'Psikoeğitim, bilişsel davranışçı müdahaleler ve performans baskısını azaltmayı amaçlayan cinsel terapi yaklaşımları uygun hastalarda kullanılabilir.'
    ],
    paragraphsEn: [
      'Worries about sexual performance can shift attention away from bodily sensations and emotional intimacy toward self-monitoring.',
      'Spectatoring, catastrophic expectation of failure, and avoidance can maintain sexual difficulties over time.',
      'Performance anxiety must not be assumed to explain difficulties without evaluating medical conditions, medications, pain, and relationship context.',
      'Psychoeducation, cognitive-behavioral interventions, and sex therapy strategies designed to reduce performance demand may help appropriate patients.'
    ],
    references: ['B1', 'B2'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel performans anksiyetesi', 'cinsel performans kaygısı', 'performans kaygısı ve erektil işlev'],
    searchAliasesEn: ['sexual performance anxiety', 'sexual performance anxiety and erectile dysfunction', 'spectatoring'],
    crossLinks: {
      patientGuides: ['anxiety'],
      therapies: ['cbt']
    }
  },
  {
    number: 24,
    id: 'bipolar-disorder-and-sexuality',
    moduleId: 'm3',
    trSlug: 'bipolar-bozukluk-ve-cinsellik',
    enSlug: 'bipolar-disorder-and-sexuality',
    titleTr: 'Bipolar Bozukluk ve Cinsellik',
    titleEn: 'Bipolar Disorder and Sexuality',
    paragraphsTr: [
      'Mani ve hipomani dönemlerinde bazı kişilerde cinsel ilgi veya dürtüsel davranışlar artabilir. Depresif dönemlerde ise azabilir. Bu değişiklikler bütün hastalar için geçerli değildir.'
    ],
    paragraphsEn: [
      'During manic or hypomanic episodes, some individuals experience increased sexual drive or impulsive sexual behaviour, whereas depressive episodes may reduce desire; these patterns do not apply universally to every patient.'
    ],
    references: ['B1', 'G1'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['bipolar bozukluk ve cinsellik', 'mani hiperseksüalite'],
    searchAliasesEn: ['bipolar disorder and sexuality', 'mania impulse control'],
    crossLinks: {
      patientGuides: ['bipolar']
    }
  },
  {
    number: 25,
    id: 'schizophrenia-and-sexual-health',
    moduleId: 'm3',
    trSlug: 'sizofreni-ve-cinsel-saglik',
    enSlug: 'schizophrenia-and-sexual-health',
    titleTr: 'Şizofreni ve Cinsel Sağlık',
    titleEn: 'Schizophrenia and Sexual Health',
    paragraphsTr: [
      'Şizofrenide cinsel sağlık ruhsal belirtiler, ilaç etkileri, genel sağlık ve sosyal koşullarla ilişkili olabilir. Cinsel gereksinimler ve yakınlık beklentileri bireysel olarak ele alınmalıdır.'
    ],
    paragraphsEn: [
      'In schizophrenia, sexual health intersects with psychiatric symptoms, antipsychotic side effects, medical comorbidities, and social circumstances; intimacy needs and expectations should be addressed individually.'
    ],
    references: ['B1', 'G7'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['şizofreni ve cinsel sağlık', 'psikoz cinsellik'],
    searchAliasesEn: ['schizophrenia and sexual health'],
    crossLinks: {
      patientGuides: ['schizophrenia'],
      medications: ['risperidone', 'aripiprazole']
    }
  },
  {
    number: 26,
    id: 'ocd-and-sexual-obsessions',
    moduleId: 'm3',
    trSlug: 'okb-ve-cinsel-obsesyonlar',
    enSlug: 'ocd-and-sexual-obsessions',
    titleTr: 'OKB ve Cinsel Obsesyonlar',
    titleEn: 'OCD and Sexual Obsessions',
    paragraphsTr: [
      'OKB’de kişinin istemediği, yineleyici ve sıkıntı verici cinsel içerikli düşünceler veya imgeler ortaya çıkabilir.',
      'Bu düşünceler kontrol etme, güvence arama, zihinsel ritüeller ve kaçınmayla ilişkili olabilir.',
      'Bir düşüncenin bulunması kişinin niyetini, tercihlerini veya davranışlarını tek başına göstermez.',
      'Ego-distonik özellikler klinik değerlendirmeye katkı sağlayabilir ancak kesin tanısal ayrım veya risk değerlendirmesi için yeterli değildir.',
      'Tedavide OKB’ye yönelik kanıta dayalı psikoterapi, özellikle uygun olgularda ERP ve farmakolojik seçenekler değerlendirilir.',
      'Yargılayıcı veya damgalayıcı yaklaşım kullanılmamalıdır.'
    ],
    paragraphsEn: [
      'In obsessive-compulsive disorder (OCD), unwanted, recurrent, and highly distressing intrusive sexual thoughts or images may emerge.',
      'These intrusions are often accompanied by checking, reassurance seeking, mental rituals, and avoidance.',
      'The presence of an intrusive thought does not by itself signify intent, desire, sexual preference, or likelihood of action.',
      'While ego-dystonic quality informs clinical assessment, it is not sufficient alone for definitive diagnostic differentiation or risk assessment.',
      'Evidence-based OCD management includes exposure and response prevention (ERP) when appropriate and pharmacological options.',
      'Clinical communication must remain strictly non-judgmental and non-stigmatizing.'
    ],
    references: ['B1', 'G1', 'G2'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['OKB cinsel obsesyonlar', 'cinsel obsesyonlar ve OKB', 'istenmeyen cinsel düşünceler', 'ERP terapisi'],
    searchAliasesEn: ['sexual OCD', 'OCD and sexual obsessions', 'intrusive sexual thoughts', 'ERP sexual obsessions'],
    crossLinks: {
      patientGuides: ['ocd'],
      therapies: ['erp'],
      disorders: ['paraphilic_disorders_overview']
    }
  },
  {
    number: 27,
    id: 'ptsd-dissociation-and-intimacy',
    moduleId: 'm3',
    trSlug: 'tssb-dissosiyasyon-ve-yakinlik',
    enSlug: 'ptsd-dissociation-and-intimacy',
    titleTr: 'TSSB, Dissosiyasyon ve Yakınlık',
    titleEn: 'PTSD, Dissociation and Intimacy',
    paragraphsTr: [
      'Travma sonrası belirtiler ve dissosiyatif deneyimler bazı kişilerde güvenlik hissini, bedensel deneyimi ve duygusal yakınlığı etkileyebilir. Değerlendirme travma duyarlı olmalı ve kişinin tercihlerine saygı göstermelidir.'
    ],
    paragraphsEn: [
      'Post-traumatic symptoms and dissociative experiences can affect perceived safety, bodily awareness, and emotional closeness; clinical care must be trauma-informed and respectful of personal boundaries and preferences.'
    ],
    references: ['B1', 'B2', 'G11'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['TSSB dissosiyasyon yakınlık', 'travma cinsellik'],
    searchAliasesEn: ['PTSD dissociation intimacy', 'trauma-informed sexual healthcare'],
    crossLinks: {
      patientGuides: ['ptsd', 'dissociative'],
      therapies: ['tf_cbt', 'emdr']
    }
  },

  // =========================================================================
  // MODULE 04 — PSİKOFARMAKOLOJİ VE CİNSEL SAĞLIK / PSYCHOPHARMACOLOGY
  // =========================================================================
  {
    number: 28,
    id: 'ssri-snri-sexual-side-effects',
    moduleId: 'm4',
    trSlug: 'ssri-ve-snri-iliskili-cinsel-yan-etkiler',
    enSlug: 'ssri-and-snri-sexual-side-effects',
    titleTr: 'SSRI ve SNRI İlişkili Cinsel Yan Etkiler',
    titleEn: 'SSRI and SNRI Sexual Side Effects',
    paragraphsTr: [
      'SSRI ve SNRI kullanımı sırasında orgazm gecikmesi, cinsel istekte azalma, erektil güçlükler ve diğer cinsel işlev değişiklikleri görülebilir.',
      'Yan etki sıklığı kullanılan ilaca, doza, çalışma yöntemine ve hasta popülasyonuna göre değişebilir.',
      'Başlangıç değerlendirmesi, ilaç öyküsü, ruhsal belirtilerin seyri ve diğer tıbbi nedenler önemlidir.',
      'İlaç değişiklikleri, doz düzenlemeleri ve ek tedavi seçenekleri bireysel yarar-risk değerlendirmesiyle planlanmalıdır.'
    ],
    paragraphsEn: [
      'During SSRI and SNRI therapy, delayed orgasm/anorgasmia, reduced sexual desire, erectile difficulties, and altered arousal or genital sensation may occur.',
      'Reported adverse-effect rates vary depending on specific agent, dosage, study methodology (spontaneous report vs. structured inquiry), and patient population.',
      'Baseline sexual functioning, longitudinal medication history, psychiatric symptom course, and medical contributors are essential to clarify causality.',
      'Dose adjustments, switching, or adjunctive strategies require individualized benefit-risk decision-making with the treating clinician.'
    ],
    references: ['B1', 'G6', 'G10'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['SSRI cinsel yan etkileri', 'SNRI cinsel yan etkileri', 'antidepresanların orgazm üzerindeki etkileri'],
    searchAliasesEn: ['SSRI sexual side effects', 'SNRI sexual side effects', 'antidepressant sexual dysfunction'],
    crossLinks: {
      disorders: ['hyperprolactinemia_iatrogenic'],
      medications: ['sertraline', 'escitalopram', 'fluoxetine', 'paroxetine', 'venlafaxine', 'duloxetine']
    }
  },
  {
    number: 29,
    id: 'post-ssri-sexual-dysfunction-pssd',
    moduleId: 'm4',
    trSlug: 'pssd-ssri-sonrasi-cinsel-islev-bozuklugu',
    enSlug: 'post-ssri-sexual-dysfunction-pssd',
    titleTr: 'PSSD — Post-SSRI Sexual Dysfunction',
    titleEn: 'PSSD — Post-SSRI Sexual Dysfunction',
    paragraphsTr: [
      'SSRI veya SNRI tedavisinin kesilmesinden sonra da devam eden cinsel işlev belirtileri bildirilmiştir. Bu bildirimler bazı düzenleyici kurumların ürün bilgilerini güncellemesine yol açmıştır.',
      'PSSD terimi özellikle SSRI sonrası sürebilen cinsel işlev sorunlarını tanımlamak için kullanılmaktadır.',
      'Bildirilen belirtiler arasında istekte azalma, orgazm güçlüğü ve genital duyum değişiklikleri bulunabilir.',
      'Kesin görülme sıklığı, mekanizması ve bireysel prognozu yeterince belirlenmemiştir.',
      'Benzer belirtiler başka tıbbi veya psikiyatrik durumlarda da ortaya çıkabileceğinden kapsamlı değerlendirme gerekir.',
      'Belirtileri güvenilir biçimde ortadan kaldırdığı gösterilmiş standart bir tedavi bulunmamaktadır. Hasta yakınmaları ciddiye alınmalı, gereksiz kesinlik ve umutsuzluk yaratan ifadelerden kaçınılmalıdır.'
    ],
    paragraphsEn: [
      'Persistent sexual dysfunction symptoms continuing after discontinuation of SSRI or SNRI treatment have been reported, prompting regulatory product-information updates such as the May 2019 EMA PRAC recommendation.',
      'The term PSSD (Post-SSRI Sexual Dysfunction) is used to describe persistent sexual symptoms following serotonergic antidepressant exposure.',
      'Reported manifestations include reduced sexual desire, orgasmic difficulties, erectile/lubrication changes, and altered genital sensation.',
      'Exact incidence, underlying pathophysiology, and individual prognosis remain insufficiently established.',
      'Because overlapping presentations can arise from recurrent mood/anxiety symptoms or other medical factors, comprehensive differential assessment is required.',
      'No standardized therapy has been proven to reliably resolve symptoms. Patient reports should be taken seriously while avoiding both premature diagnostic certainty and fatalistic messaging.'
    ],
    clinicalNoteTr: 'Kanıt Sınırları: PSSD’nin kesin sıklığı, mekanizması ve bireysel seyri halen belirsizdir; doğrulanmış standart bir iyileştirici tedavi yoktur.',
    clinicalNoteEn: 'Evidence Limitations: Exact incidence, mechanism, and individual prognosis of PSSD remain uncertain, and no validated standard curative treatment exists.',
    references: ['G6', 'G10'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['PSSD nedir', 'PSSD belirtileri', 'SSRI kesildikten sonra devam eden cinsel yan etkiler', 'EMA PRAC PSSD'],
    searchAliasesEn: ['PSSD', 'post-SSRI sexual dysfunction', 'persistent sexual dysfunction after SSRI discontinuation', 'EMA PRAC 2019'],
    crossLinks: {
      medications: ['sertraline', 'paroxetine', 'escitalopram', 'fluoxetine']
    }
  },
  {
    number: 30,
    id: 'antipsychotics-and-sexual-function',
    moduleId: 'm4',
    trSlug: 'antipsikotikler-ve-cinsel-islev',
    enSlug: 'antipsychotics-and-sexual-function',
    titleTr: 'Antipsikotikler ve Cinsel İşlev',
    titleEn: 'Antipsychotics and Sexual Function',
    paragraphsTr: [
      'Antipsikotikler dopaminerjik, hormonal, otonomik ve metabolik etkileri aracılığıyla cinsel işlevlerde değişikliklere neden olabilir.',
      'Prolaktin yükselmesi, sedasyon, metabolik değişiklikler ve diğer reseptör etkileri katkıda bulunabilir.',
      'Bütün antipsikotiklerin cinsel yan etki profili aynı değildir. Karşılaştırmalar doz, hasta özellikleri ve araştırma yöntemlerine göre değerlendirilmelidir.'
    ],
    paragraphsEn: [
      'Antipsychotics can alter sexual functioning via dopaminergic, endocrine (prolactin), autonomic (alpha-adrenergic/anticholinergic), and metabolic pathways.',
      'Hyperprolactinemia, sedation, weight/metabolic changes, and peripheral receptor blockade can all contribute.',
      'Antipsychotic agents differ in sexual side-effect profiles; comparisons must account for dose, patient vulnerabilities, and trial methodology.'
    ],
    references: ['B1', 'G7'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['antipsikotikler ve cinsellik', 'antipsikotik cinsel yan etkileri'],
    searchAliasesEn: ['antipsychotic sexual dysfunction', 'sexual side effects of antipsychotic medication'],
    crossLinks: {
      disorders: ['hyperprolactinemia_iatrogenic'],
      medications: ['risperidone', 'amisulpride', 'aripiprazole', 'olanzapine', 'quetiapine', 'haloperidol']
    }
  },
  {
    number: 31,
    id: 'antipsychotic-hyperprolactinemia',
    moduleId: 'm4',
    trSlug: 'antipsikotik-iliskili-hiperprolaktinemi',
    enSlug: 'antipsychotic-induced-hyperprolactinemia',
    titleTr: 'Antipsikotik İlişkili Hiperprolaktinemi',
    titleEn: 'Antipsychotic-Induced Hyperprolactinemia',
    paragraphsTr: [
      'Hiperprolaktinemi cinsel istekte azalma, adet düzensizliği, galaktore veya hipogonadizmle ilişkili olabilir. Uzun süreli hipogonadizm kemik sağlığını etkileyebilir.',
      'Değerlendirmede ilaç öyküsü, klinik belirtiler ve gerektiğinde tekrarlanan prolaktin ölçümleri dikkate alınır.',
      'Hipotiroidizm, gebelik, böbrek hastalığı ve hipofiz patolojileri gibi diğer nedenler klinik duruma göre araştırılır.',
      'Hipofiz görüntülemesi kararı yalnızca sabit bir prolaktin eşiğine bağlanmamalıdır.',
      'Tedavi değişiklikleri psikiyatrik stabilite, ilaç yan etkileri ve endokrinolojik riskler birlikte değerlendirilerek yapılmalıdır.'
    ],
    paragraphsEn: [
      'Hyperprolactinemia may be associated with reduced sexual desire, menstrual irregularities, galactorrhea, or secondary hypogonadism; prolonged hypogonadism can adversely affect bone mineral density.',
      'Evaluation incorporates medication history, clinical symptoms, and repeat serum prolactin measurements under appropriate resting conditions when indicated.',
      'Alternative causes including pregnancy, hypothyroidism, renal impairment, and pituitary pathology must be investigated according to clinical presentation.',
      'Decisions regarding pituitary MRI should be guided by clinical context, symptom evolution, and endocrine consultation rather than a single rigid prolactin cutoff alone.',
      'Adjustments to antipsychotic therapy must balance psychiatric stability against endocrine and sexual adverse effects.'
    ],
    references: ['B1', 'G7'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['hiperprolaktinemi', 'antipsikotik kullanımı ve prolaktin yüksekliği', 'risperidon ve hiperprolaktinemi'],
    searchAliasesEn: ['antipsychotic hyperprolactinemia', 'hyperprolactinemia and sexual dysfunction', 'Pituitary Society 2023'],
    crossLinks: {
      disorders: ['hyperprolactinemia_iatrogenic'],
      medications: ['risperidone', 'amisulpride', 'haloperidol', 'aripiprazole']
    }
  },
  {
    number: 32,
    id: 'mood-stabilizers-and-sexuality',
    moduleId: 'm4',
    trSlug: 'duygudurum-dengeleyiciler-ve-cinsellik',
    enSlug: 'mood-stabilizers-and-sexuality',
    titleTr: 'Duygudurum Dengeleyiciler ve Cinsellik',
    titleEn: 'Mood Stabilizers and Sexuality',
    paragraphsTr: [
      'Duygudurum dengeleyicilerin cinsel işlev üzerindeki etkileri moleküle, doza ve kişisel özelliklere göre değişebilir. Ruhsal durum ve eşlik eden tıbbi nedenler birlikte değerlendirilmelidir.'
    ],
    paragraphsEn: [
      'Effects of mood stabilizers on sexual functioning vary by agent, dose, and individual susceptibility; mood episode status and medical comorbidities should be evaluated alongside pharmacotherapy.'
    ],
    references: ['B1'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['duygudurum dengeleyiciler ve cinsellik', 'lityum valproat cinsel yan etki'],
    searchAliasesEn: ['mood stabilizers and sexuality']
  },
  {
    number: 33,
    id: 'antidepressants-comparative-sexual-profile',
    moduleId: 'm4',
    trSlug: 'antidepresanlarin-karsilastirmali-cinsel-yan-etki-profilleri',
    enSlug: 'comparative-sexual-side-effect-profiles-of-antidepressants',
    titleTr: 'Antidepresanların Karşılaştırmalı Cinsel Yan Etki Profilleri',
    titleEn: 'Comparative Sexual Side-Effect Profiles of Antidepressants',
    paragraphsTr: [
      'Serotonerjik antidepresanların cinsel yan etki potansiyeli klinik açıdan önemlidir. Bupropion, mirtazapin ve bazı diğer antidepresanlar belirli karşılaştırmalarda görece düşük cinsel yan etki yüküyle ilişkilendirilmiştir.',
      'Düşük risk sıfır risk anlamına gelmez.',
      'Karşılaştırmalı veriler çalışma yöntemine, doza, popülasyona ve ölçüm aracına göre değişebilir.'
    ],
    paragraphsEn: [
      'The sexual adverse-effect liability of predominantly serotonergic antidepressants is clinically meaningful. Bupropion, mirtazapine, and several other agents have been associated with relatively lower sexual side-effect burden in specific comparisons.',
      'Relatively lower adverse-effect risk does not mean zero risk.',
      'Comparative estimates vary substantially across study designs, dosages, clinical populations, and assessment instruments.'
    ],
    table: {
      captionTr: 'Antidepresan Sınıflarının Niteliksel Cinsel Yan Etki Profil Özeti (Yüzdesel sıralama yapılmaz)',
      captionEn: 'Qualitative Comparison of Antidepressant Sexual Side-Effect Profiles (No universal percentages)',
      headersTr: ['Ajan / Sınıf', 'Görece Cinsel Yan Etki Yükü (Nitel)', 'Öne Çıkan Farmakolojik Özellikler & Klinik Not'],
      headersEn: ['Agent / Class', 'Relative Sexual Burden (Qualitative)', 'Pharmacological Context & Clinical Note'],
      rowsTr: [
        ['SSRI (Sertralin, Essitalopram, Fluoksetin, Paroksetin vb.)', 'Klinik açıdan belirgin / yüksek potansiyel', 'SERT inhibisyonu ve 5-HT2 aracılı etki; istek azalması, orgazm gecikmesi ve anorgazmi sık bildirilir. Doz ve moleküle göre değişir.'],
        ['SNRI (Venlafaksin, Duloksetin, Desvenlafaksin)', 'Orta – belirgin potansiyel', 'SERT ve NET inhibisyonu; özellikle yüksek dozlarda serotonerjik profil belirginleşebilir.'],
        ['Klomipramin (Clomipramine)', 'Belirgin / yüksek potansiyel', 'Güçlü SERT afinitesi nedeniyle orgazm/ejakülasyon gecikmesi yükü yüksektir.'],
        ['Bupropion', 'Görece düşük yük', 'NDRI profili; serotonerjik etki yokluğu nedeniyle düşük yük bildirilmiştir ancak sıfır risk değildir; nöbet eşiği ve anksiyete profili gözetilir.'],
        ['Mirtazapin (Mirtazapine)', 'Görece düşük yük', '5-HT2A/2C ve alfa-2 antagonizması; sedasyon ve kilo/metabolik etkiler yarar-risk dengesinde değerlendirilir.'],
        ['Vortioksetin (Vortioxetine)', 'Doza bağımlı / orta-düşük karşılaştırmalı profil', 'Multimodal 5-HT modülasyonu; bazı çalışmalarda standart SSRI’lara kıyasla daha az yan etki bildirilir, yüksek dozlarda risk artabilir.'],
        ['Agomelatin (Agomelatine)', 'Görece düşük yük', 'MT1/MT2 agonisti ve 5-HT2C antagonisti; düzenli karaciğer enzim (ALT/AST) takibi zorunludur.'],
        ['Trazodon (Trazodone)', 'Genellikle düşük yük; nadir priapizm riski', '5-HT2A antagonizması; özellikle düşük-orta dozlarda serotonerjik yan etki düşüktür ancak çok nadir priapizm uyarısı nedeniyle hekim bilgilendirmesi gerekir.']
      ],
      rowsEn: [
        ['SSRIs (Sertraline, Escitalopram, Fluoxetine, Paroxetine, etc.)', 'Clinically prominent / substantial potential', 'Strong SERT inhibition and downstream 5-HT2 signaling; delayed orgasm, anorgasmia, and reduced desire vary by agent and dose.'],
        ['SNRIs (Venlafaxine, Duloxetine, Desvenlafaxine)', 'Moderate to prominent potential', 'Dual SERT/NET reuptake inhibition; serotonergic sexual effects may increase with dose escalation.'],
        ['Clomipramine', 'Prominent / high potential', 'Potent SERT affinity confers notable liability for delayed orgasm and ejaculation.'],
        ['Bupropion', 'Relatively lower burden', 'NDRI mechanism without direct serotonergic agonism; lower sexual side-effect burden does not mean zero risk; seizure threshold and anxiety warrant consideration.'],
        ['Mirtazapine', 'Relatively lower burden', '5-HT2A/2C and alpha-2 antagonism; sedation and metabolic/weight effects must be weighed in individualized choice.'],
        ['Vortioxetine', 'Dose-sensitive / lower-to-moderate comparative profile', 'Multimodal serotonin modulation; lower rates reported in selected comparisons than standard SSRIs, though risk may rise at higher doses.'],
        ['Agomelatine', 'Relatively lower burden', 'MT1/MT2 agonism and 5-HT2C antagonism; mandatory baseline and periodic liver transaminase monitoring applies.'],
        ['Trazodone', 'Generally lower burden; rare priapism risk', '5-HT2A antagonism; low SSRI-like sexual burden, though patients must be counseled regarding rare priapism risk.']
      ]
    },
    references: ['B1', 'G6', 'G10'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['antidepresan cinsel yan etki karşılaştırma', 'bupropion ve cinsel yan etki profili', 'mirtazapin vortioksetin cinsellik'],
    searchAliasesEn: ['antidepressant sexual side effects comparison', 'bupropion mirtazapine vortioxetine sexual profile'],
    crossLinks: {
      medications: ['sertraline', 'venlafaxine', 'clomipramine', 'bupropion', 'mirtazapine', 'vortioxetine', 'agomelatine', 'trazodone']
    }
  },
  {
    number: 34,
    id: 'clinical-management-medication-sexual-side-effects',
    moduleId: 'm4',
    trSlug: 'ilac-iliskili-cinsel-yan-etkilerin-klinik-yonetimi',
    enSlug: 'clinical-management-of-medication-sexual-side-effects',
    titleTr: 'İlaç İlişkili Cinsel Yan Etkilerin Klinik Yönetimi',
    titleEn: 'Clinical Management of Medication-Related Sexual Side Effects',
    paragraphsTr: [
      'Aşağıdaki basamaklı eğitsel klinik yolak, değerlendirme ve ortak karar alma sürecini yapılandırmak için sunulmaktadır; bireysel reçeteleme veya otomatik tedavi önerisi yerine geçmez:'
    ],
    paragraphsEn: [
      'The following educational clinical pathway structures clinician-patient assessment and shared decision-making; it does not constitute automated prescribing or individualized medical advice:'
    ],
    bulletsTr: [
      '1. Tedavi öncesi cinsel işlev düzeyini belirleme (başlangıç öyküsü ve beklentiler).',
      '2. İlacın ve ruhsal bozukluğun (örn. depresyon, anhedoni, kaygı) katkılarını ayrı ayrı değerlendirme.',
      '3. Diğer tıbbi, hormonal, vasküler, ağrı odaklı ve ilişkisel nedenleri araştırma.',
      '4. Tedavi yararı (semptom remisyonu/nüks riski) ile cinsel yan etki yükünü birlikte değerlendirme.',
      '5. Uygun yönetim seçeneğini hasta ile ortak kararla planlama (kişiye özgü doz azaltımı, görece düşük riskli ilaca geçiş veya seçilmiş ek tedaviler hekim kararıyla uygulanır).',
      '6. Ruhsal belirtileri, nüks işaretlerini ve cinsel işlevleri düzenli olarak takip etme.'
    ],
    bulletsEn: [
      '1. Establish baseline pre-treatment sexual functioning and patient priorities.',
      '2. Distinguish medication effects from primary psychiatric symptoms (e.g., anhedonia, depression, anxiety).',
      '3. Investigate co-occurring medical, endocrine, vascular, pain-related, and relational contributors.',
      '4. Weigh therapeutic benefit and relapse risk against the burden of sexual adverse effects.',
      '5. Plan an individualized management approach via shared decision-making (dose reduction, switching, or selected adjunctive strategies remain individualized physician decisions).',
      '6. Monitor psychiatric stability, relapse warning signs, and sexual functioning longitudinally.'
    ],
    references: ['B1', 'G10'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel yan etki yönetimi', 'antidepresan doz azaltımı ilaç geçişi'],
    searchAliasesEn: ['managing antidepressant sexual side effects', 'shared decision-making sexual dysfunction'],
    crossLinks: {
      medications: ['bupropion', 'mirtazapine', 'sertraline']
    }
  },
  {
    number: 35,
    id: 'hormones-and-sexual-function',
    moduleId: 'm4',
    trSlug: 'hormonlar-ve-cinsel-islev',
    enSlug: 'hormones-and-sexual-function',
    titleTr: 'Hormonlar ve Cinsel İşlev',
    titleEn: 'Hormones and Sexual Function',
    paragraphsTr: [
      'Gonadal hormonlar, prolaktin ve tiroid fonksiyonları cinsel sağlıkla ilişkili olabilir. Laboratuvar değerleri klinik belirtilerden bağımsız yorumlanmamalıdır.'
    ],
    paragraphsEn: [
      'Gonadal hormones, prolactin, and thyroid function may relate to sexual health; laboratory values should never be interpreted in isolation from clinical history and symptoms.'
    ],
    references: ['B3', 'G4', 'G7'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['hormonlar ve cinsel işlev', 'testosteron östrojen prolaktin tiroid'],
    searchAliasesEn: ['hormones and sexual function']
  },
  {
    number: 36,
    id: 'dopamine-agonists-and-impulse-control',
    moduleId: 'm4',
    trSlug: 'dopamin-agonistleri-ve-durtu-kontrol-sorunlari',
    enSlug: 'dopamine-agonists-and-impulse-control',
    titleTr: 'Dopamin Agonistleri ve Dürtü Kontrol Sorunları',
    titleEn: 'Dopamine Agonists and Impulse Control',
    paragraphsTr: [
      'Dopamin agonistleri bazı kişilerde dürtü kontrol sorunlarıyla ilişkilendirilmiştir. Yeni davranış değişiklikleri tedaviyi düzenleyen hekim tarafından değerlendirilmelidir.'
    ],
    paragraphsEn: [
      'Dopamine agonists have been associated with impulse control disorders in some individuals; new behavioural changes should be promptly evaluated by the prescribing clinician.'
    ],
    references: ['B1', 'G8'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['dopamin agonistleri dürtü kontrol', 'ilaç ilişkili hiperseksüalite'],
    searchAliasesEn: ['dopamine agonists impulse control']
  },

  // =========================================================================
  // MODULE 05 — CİNSEL TERAPİ / SEX THERAPY
  // =========================================================================
  {
    number: 37,
    id: 'principles-of-sex-therapy',
    moduleId: 'm5',
    trSlug: 'cinsel-terapinin-temel-ilkeleri',
    enSlug: 'core-principles-of-sex-therapy',
    titleTr: 'Cinsel Terapinin Temel İlkeleri',
    titleEn: 'Core Principles of Sex Therapy',
    paragraphsTr: [
      'Cinsel terapi, cinsel sağlık ve işlevle ilişkili psikolojik ve ilişkisel güçlükleri değerlendiren yapılandırılmış psikoterapötik yaklaşımları içerir.',
      'Değerlendirme kişinin yakınmasına, beklentilerine, tıbbi durumuna ve ilişki bağlamına dayanır.',
      'Psikoeğitim, bilişsel müdahaleler, davranışsal yaklaşımlar ve çift temelli çalışmalar kullanılabilir.',
      'Tedavi yöntemlerinin etkinliği klinik probleme, araştırma kalitesine ve uygulama koşullarına göre değişebilir.',
      'Cinsel terapi tıbbi değerlendirmelerin yerine geçmez. Mesleki sınırlar, gönüllülük ve bilgilendirilmiş onam temel koşullardır.'
    ],
    paragraphsEn: [
      'Sex therapy encompasses structured psychotherapeutic approaches addressing psychological and relational aspects of sexual health and dysfunction.',
      'Assessment is grounded in the individual’s presenting concern, expectations, medical status, and relational context.',
      'Interventions may incorporate psychoeducation, cognitive restructuring, behavioural exercises, and couple-based sessions.',
      'Treatment efficacy varies according to clinical presentation, study quality, and clinical implementation conditions.',
      'Sex therapy does not substitute for medical evaluation; professional boundaries, voluntariness, and informed consent are foundational.'
    ],
    references: ['B1', 'B2'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel terapi', 'cinsel terapi nedir', 'cinsel psikoterapi'],
    searchAliasesEn: ['sex therapy', 'psychosexual therapy', 'principles of sex therapy'],
    crossLinks: {
      therapies: ['cbt', 'systemic']
    }
  },
  {
    number: 38,
    id: 'psychoeducation-and-sexual-myths',
    moduleId: 'm5',
    trSlug: 'psikoegitim-ve-cinsel-mitler',
    enSlug: 'psychoeducation-and-sexual-myths',
    titleTr: 'Psikoeğitim ve Cinsel Mitler',
    titleEn: 'Psychoeducation and Sexual Myths',
    paragraphsTr: [
      'Cinsel mitler bazı kişilerde performans baskısı ve gerçekçi olmayan beklentiler oluşturabilir. Psikoeğitim bilimsel bilgiler, normal varyasyon ve bireysel farklılıklara dayanmalıdır.'
    ],
    paragraphsEn: [
      'Sexual myths can foster performance pressure and unrealistic expectations; psychoeducation should rely on accurate scientific information, normative variation, and individual differences.'
    ],
    references: ['B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel mitler', 'cinsel psikoeğitim'],
    searchAliasesEn: ['sexual myths', 'sexual psychoeducation']
  },
  {
    number: 39,
    id: 'sensate-focus',
    moduleId: 'm5',
    trSlug: 'sensate-focus-yaklasimi',
    enSlug: 'sensate-focus-approach',
    titleTr: 'Sensate Focus Yaklaşımı',
    titleEn: 'Sensate Focus Approach',
    paragraphsTr: [
      'Masters ve Johnson geleneğinde geliştirilen Sensate Focus, performans odaklı beklentileri azaltmayı ve bedensel deneyime yönelik farkındalığı desteklemeyi amaçlayan bir psikoseksüel terapi yaklaşımıdır.',
      'Uygunluğu kişinin klinik yakınmasına, güvenliğine, tercihlerine ve ilişki koşullarına bağlıdır.',
      'Her cinsel işlev bozukluğu için garantili veya evrensel bir tedavi olarak sunulmamalıdır.'
    ],
    paragraphsEn: [
      'Developed within the Masters and Johnson tradition, Sensate Focus is a structured psychosexual therapy approach designed to reduce goal-oriented performance demand and support non-judgmental sensory awareness.',
      'Suitability depends on the presenting complaint, physical and psychological safety, individual preferences, and relational context.',
      'It should not be presented as a guaranteed or universal treatment for every sexual dysfunction.'
    ],
    references: ['B2'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['Sensate Focus', 'duyusal odaklanma'],
    searchAliasesEn: ['Sensate Focus', 'Masters and Johnson sex therapy']
  },
  {
    number: 40,
    id: 'cognitive-behavioral-sex-therapy',
    moduleId: 'm5',
    trSlug: 'bilissel-davranisci-cinsel-terapi',
    enSlug: 'cognitive-behavioral-sex-therapy',
    titleTr: 'Bilişsel Davranışçı Cinsel Terapi',
    titleEn: 'Cognitive-Behavioral Sex Therapy',
    paragraphsTr: [
      'Bilişsel davranışçı yaklaşımlar olumsuz beklentiler, performans kaygısı, kendini izleme, kaçınma ve işlevsiz inançlar üzerinde çalışabilir.',
      'Müdahaleler klinik formülasyona göre seçilmelidir. Tedavi sonuçları kişiye ve klinik probleme göre farklılık gösterebilir.'
    ],
    paragraphsEn: [
      'Cognitive-behavioral interventions target negative expectations, performance anxiety, self-monitoring, behavioural avoidance, and unhelpful sexual beliefs.',
      'Techniques should follow an individualized clinical formulation, recognizing that outcomes vary by patient and clinical problem.'
    ],
    references: ['B2'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['bilişsel davranışçı cinsel terapi', 'BDT cinsel terapi'],
    searchAliasesEn: ['cognitive behavioral sex therapy', 'CBT sexual dysfunction'],
    crossLinks: {
      therapies: ['cbt']
    }
  },
  {
    number: 41,
    id: 'couple-based-sex-therapy',
    moduleId: 'm5',
    trSlug: 'cift-temelli-cinsel-terapi',
    enSlug: 'couple-based-sex-therapy',
    titleTr: 'Çift Temelli Cinsel Terapi',
    titleEn: 'Couple-Based Sex Therapy',
    paragraphsTr: [
      'Çift temelli müdahaleler iletişim, karşılıklı beklentiler ve ortak problem çözmeyi ele alabilir. Güvenlik ve rıza değerlendirmesi önceliklidir.'
    ],
    paragraphsEn: [
      'Couple-based interventions can address communication, mutual expectations, and collaborative problem-solving; assessment of safety and genuine consent remains paramount.'
    ],
    references: ['B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['çift temelli cinsel terapi', 'çift terapisi cinsellik'],
    searchAliasesEn: ['couple-based sex therapy'],
    crossLinks: {
      therapies: ['systemic']
    }
  },
  {
    number: 42,
    id: 'mindfulness-sex-therapy',
    moduleId: 'm5',
    trSlug: 'farkindalik-temelli-cinsel-mudahaleler',
    enSlug: 'mindfulness-based-interventions',
    titleTr: 'Farkındalık Temelli Müdahaleler',
    titleEn: 'Mindfulness-Based Interventions',
    paragraphsTr: [
      'Farkındalık temelli müdahaleler dikkat süreçlerini ve bedensel deneyimle ilişkiyi düzenlemeyi hedefleyebilir. Etkinlik verileri klinik probleme ve uygulanan programa göre değişir.'
    ],
    paragraphsEn: [
      'Mindfulness-based interventions aim to regulate attentional focus and present-moment bodily awareness; efficacy evidence varies across specific conditions and structured protocols.'
    ],
    references: ['B2', 'B4'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['farkındalık temelli cinsel terapi', 'mindfulness cinsellik'],
    searchAliasesEn: ['mindfulness sex therapy'],
    crossLinks: {
      therapies: ['mbct']
    }
  },
  {
    number: 43,
    id: 'trauma-informed-sex-therapy',
    moduleId: 'm5',
    trSlug: 'travma-duyarli-cinsel-terapi',
    enSlug: 'trauma-informed-sex-therapy',
    titleTr: 'Travma Duyarlı Cinsel Terapi',
    titleEn: 'Trauma-Informed Sex Therapy',
    paragraphsTr: [
      'Travma duyarlı cinsel terapi kişinin güvenliğini, özerkliğini ve seçim hakkını önceliklendirir. Hiçbir müdahale zorlayıcı biçimde uygulanmamalıdır.'
    ],
    paragraphsEn: [
      'Trauma-informed sex therapy prioritizes physical and psychological safety, autonomy, and choice; no therapeutic exercise should ever be applied coercively.'
    ],
    references: ['B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['travma duyarlı cinsel terapi'],
    searchAliasesEn: ['trauma-informed sex therapy'],
    crossLinks: {
      therapies: ['tf_cbt']
    }
  },
  {
    number: 44,
    id: 'multidisciplinary-pelvic-floor-approach',
    moduleId: 'm5',
    trSlug: 'multidisipliner-pelvik-taban-yaklasimi',
    enSlug: 'multidisciplinary-pelvic-floor-approach',
    titleTr: 'Multidisipliner Pelvik Taban Yaklaşımı',
    titleEn: 'Multidisciplinary Pelvic-Floor Approach',
    paragraphsTr: [
      'Pelvik taban işlevleri bazı cinsel ağrı ve penetrasyon güçlüklerinde rol oynayabilir. Fizyoterapi gereksinimi uzman değerlendirmesiyle belirlenmelidir.'
    ],
    paragraphsEn: [
      'Pelvic-floor muscle function may contribute to certain sexual pain and penetration difficulties; referral for specialized pelvic-floor physiotherapy should follow expert evaluation.'
    ],
    references: ['B4', 'G5'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['pelvik taban fizyoterapisi', 'pelvik taban cinsel ağrı'],
    searchAliasesEn: ['pelvic floor physiotherapy', 'pelvic floor sexual pain']
  },

  // =========================================================================
  // MODULE 06 — İLİŞKİLER VE YAKINLIK / RELATIONSHIPS AND INTIMACY
  // =========================================================================
  {
    number: 45,
    id: 'attachment-patterns-and-intimacy',
    moduleId: 'm6',
    trSlug: 'baglanma-oruntuleri-ve-cinsel-yakinlik',
    enSlug: 'attachment-patterns-and-sexual-intimacy',
    titleTr: 'Bağlanma Örüntüleri ve Cinsel Yakınlık',
    titleEn: 'Attachment Patterns and Sexual Intimacy',
    paragraphsTr: [
      'Bağlanma örüntüleri yakınlık ve ilişki deneyimleriyle ilişkili olabilir. Bu ilişkilerden kişinin cinsel tercihleri veya davranışları hakkında deterministik çıkarımlar yapılmamalıdır.'
    ],
    paragraphsEn: [
      'Attachment patterns may relate to experiences of intimacy and relationship security; they do not permit deterministic inferences about an individual’s sexual preferences or behaviour.'
    ],
    references: ['B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['bağlanma ve yakınlık', 'bağlanma örüntüleri cinsellik'],
    searchAliasesEn: ['intimacy and attachment', 'attachment patterns sexuality']
  },
  {
    number: 46,
    id: 'sexual-desire-discrepancy',
    moduleId: 'm6',
    trSlug: 'cinsel-istek-farkliliklari',
    enSlug: 'sexual-desire-discrepancies',
    titleTr: 'Cinsel İstek Farklılıkları',
    titleEn: 'Sexual Desire Discrepancies',
    paragraphsTr: [
      'Partnerler arasındaki cinsel istek farklılıkları tek başına bozukluk değildir. Değerlendirme kişisel sıkıntı, iletişim, rıza ve karşılıklı beklentilere odaklanır.'
    ],
    paragraphsEn: [
      'Differences in sexual desire between partners are not inherently pathological; clinical evaluation focuses on distress, communication, mutual consent, and shared expectations.'
    ],
    references: ['B2', 'B4'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel istek farklılıkları', 'partnerler arası libido farkı'],
    searchAliasesEn: ['sexual desire discrepancy']
  },
  {
    number: 47,
    id: 'emotional-intimacy-and-communication',
    moduleId: 'm6',
    trSlug: 'duygusal-yakinlik-ve-iletisim',
    enSlug: 'emotional-intimacy-and-communication',
    titleTr: 'Duygusal Yakınlık ve İletişim',
    titleEn: 'Emotional Intimacy and Communication',
    paragraphsTr: [
      'Duygusal yakınlık ve iletişim cinsel iyilik haliyle ilişkili olabilir. Yakınlığın nasıl deneyimlendiği kişisel ve kültürel farklılıklar gösterir.'
    ],
    paragraphsEn: [
      'Emotional closeness and communication often intersect with sexual well-being; how intimacy is expressed and experienced differs across individuals and cultural contexts.'
    ],
    references: ['B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['duygusal yakınlık ve iletişim'],
    searchAliasesEn: ['emotional intimacy and communication']
  },
  {
    number: 48,
    id: 'rejection-sensitivity-and-sexual-self-esteem',
    moduleId: 'm6',
    trSlug: 'reddedilme-hassasiyeti-ve-cinsel-ozsaygi',
    enSlug: 'rejection-sensitivity-and-sexual-self-esteem',
    titleTr: 'Reddedilme Hassasiyeti ve Cinsel Özsaygı',
    titleEn: 'Rejection Sensitivity and Sexual Self-Esteem',
    paragraphsTr: [
      'Reddedilme hassasiyeti ve özsaygı bazı kişilerde yakınlık deneyimini etkileyebilir. Bunlar tek başına cinsel işlev bozukluğu nedeni olarak kabul edilmemelidir.'
    ],
    paragraphsEn: [
      'Rejection sensitivity and self-esteem can shape intimate experiences for some individuals, but they should not be regarded as sole causes of sexual dysfunction.'
    ],
    references: ['B2'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['reddedilme hassasiyeti', 'cinsel özsaygı'],
    searchAliasesEn: ['rejection sensitivity sexual self-esteem']
  },
  {
    number: 49,
    id: 'relationship-conflict-and-sexual-function',
    moduleId: 'm6',
    trSlug: 'iliski-catismasi-ve-cinsel-islev',
    enSlug: 'relationship-conflict-and-sexual-function',
    titleTr: 'İlişki Çatışması ve Cinsel İşlev',
    titleEn: 'Relationship Conflict and Sexual Function',
    paragraphsTr: [
      'İlişkisel çatışmalar ile cinsel güçlükler karşılıklı etkileşim gösterebilir. Nedensellik bireysel değerlendirme olmadan varsayılmamalıdır.'
    ],
    paragraphsEn: [
      'Relationship conflict and sexual difficulties can interact bidirectionally; causal direction must not be presumed without individualized clinical assessment.'
    ],
    references: ['B2', 'B3'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['ilişki çatışması ve cinsel işlev'],
    searchAliasesEn: ['relationship conflict sexual function']
  },
  {
    number: 50,
    id: 'sexual-satisfaction-and-quality-of-life',
    moduleId: 'm6',
    trSlug: 'cinsel-doyum-ve-yasam-kalitesi',
    enSlug: 'sexual-satisfaction-and-quality-of-life',
    titleTr: 'Cinsel Doyum ve Yaşam Kalitesi',
    titleEn: 'Sexual Satisfaction and Quality of Life',
    paragraphsTr: [
      'Cinsel doyum yalnızca fizyolojik performansla ölçülmez. Öznel iyilik hali, güvenlik, iletişim ve kişisel beklentiler önemlidir.'
    ],
    paragraphsEn: [
      'Sexual satisfaction is not measured by physiological performance alone; subjective well-being, emotional safety, communication, and personal expectations are central.'
    ],
    references: ['B3', 'G11'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel doyum', 'yaşam kalitesi'],
    searchAliasesEn: ['sexual satisfaction quality of life']
  },

  // =========================================================================
  // MODULE 07 — ÖZEL KLİNİK KONULAR / SPECIAL CLINICAL TOPICS
  // =========================================================================
  {
    number: 51,
    id: 'compulsive-sexual-behaviour-disorder-csbd',
    moduleId: 'm7',
    trSlug: 'kompulsif-cinsel-davranis-bozuklugu-csbd',
    enSlug: 'compulsive-sexual-behaviour-disorder-csbd',
    titleTr: 'Kompulsif Cinsel Davranış Bozukluğu — CSBD',
    titleEn: 'Compulsive Sexual Behaviour Disorder — CSBD',
    paragraphsTr: [
      'ICD-11’de kompulsif cinsel davranış bozukluğu dürtü kontrol bozuklukları arasında sınıflandırılır.',
      'Klinik özellik, yoğun ve yineleyici cinsel dürtü veya davranışların kontrolünde süreğen güçlük yaşanması ve bunun belirgin sıkıntı veya işlev kaybıyla ilişkili olmasıdır.',
      'Yüksek cinsel istek, sık cinsel etkinlik veya yalnızca ahlaki ve dini değerlendirmelerden kaynaklanan sıkıntı tanı için yeterli değildir.',
      'Mani, madde etkisi, dopaminerjik ilaçlar ve diğer psikiyatrik veya nörolojik durumlar ayırıcı tanıda dikkate alınmalıdır.',
      'Tedavi bireysel formülasyona dayanır. Psikoterapi ve seçilmiş olgularda uzman tarafından değerlendirilen farmakolojik seçenekler kullanılabilir.',
      'Farmakolojik kanıtların sınırlılıkları ve endikasyon dışı kullanım durumu açıkça belirtilmelidir.'
    ],
    paragraphsEn: [
      'In ICD-11, Compulsive Sexual Behaviour Disorder (CSBD) is classified under impulse control disorders.',
      'Its core clinical feature is a persistent pattern of failure to control intense, repetitive sexual impulses or urges resulting in repetitive sexual behaviour and marked distress or functional impairment.',
      'High sexual desire, frequent sexual activity, or distress arising solely from moral or religious disapproval is not sufficient for diagnosis.',
      'Differential diagnosis must rule out manic/hypomanic episodes, substance effects, dopaminergic medications, and other psychiatric or neurological conditions.',
      'Treatment follows individualized clinical formulation, centered on psychotherapy and—in carefully selected cases—specialist-evaluated pharmacological options.',
      'Limitations in pharmacological trial evidence and off-label prescribing status must be clearly acknowledged.'
    ],
    references: ['G2', 'G8'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['kompulsif cinsel davranış bozukluğu', 'CSBD', 'ICD-11 CSBD'],
    searchAliasesEn: ['compulsive sexual behaviour disorder', 'CSBD', 'ICD-11 CSBD', 'WFSBP CSBD']
  },
  {
    number: 52,
    id: 'paraphilias-and-paraphilic-disorders',
    moduleId: 'm7',
    trSlug: 'parafili-ve-parafilik-bozukluklarin-ayrimi',
    enSlug: 'paraphilias-and-paraphilic-disorders-distinction',
    titleTr: 'Parafili ve Parafilik Bozuklukların Ayrımı',
    titleEn: 'Distinction Between Paraphilias and Paraphilic Disorders',
    paragraphsTr: [
      'Atipik cinsel ilgi ile klinik bozukluk aynı kavram değildir. Rıza gösteren yetişkinler arasındaki zararsız cinsel çeşitlilik tek başına psikiyatrik bozukluk olarak değerlendirilmemelidir.',
      'DSM-5-TR ve ICD-11’deki tanı ölçütleri bozukluğa özgüdür. Sıkıntı, işlev kaybı, rıza, zarar ve güvenlik değerlendirmeleri ayrı ele alınmalıdır.',
      'Adli ve klinik risk değerlendirmesi yalnızca bir ilginin veya düşüncenin varlığından hareketle yapılamaz.',
      'Uzmanlaşmış değerlendirme, etik ilkeler, korunma ve yürürlükteki hukuki yükümlülükler önemlidir.',
      'Bu bölüm yalnızca bilimsel sınıflandırma, ayırıcı tanı, güvenlik ve profesyonel yardım çerçevesinde sunulmalıdır.'
    ],
    paragraphsEn: [
      'Atypical sexual interest is not synonymous with a clinical psychiatric disorder. Harmless consensual sexual diversity among adults should not be classified as psychopathology.',
      'Diagnostic criteria in DSM-5-TR and ICD-11 specify disorder-level thresholds; personal distress, functional impairment, consent, harm, and safety must be evaluated distinctly.',
      'Clinical or forensic risk assessment cannot rely solely on the presence of a sexual interest or intrusive thought.',
      'Specialized professional evaluation, ethical standards, safeguarding, and applicable legal duties are essential.',
      'This topic is presented strictly for scientific nosology, differential diagnosis, safety, and professional care framing.'
    ],
    references: ['G1', 'G2', 'G9'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['parafili ve parafilik bozukluk ayrımı', 'DSM-5-TR ICD-11 parafilik bozukluk'],
    searchAliasesEn: ['paraphilia vs paraphilic disorder', 'WFSBP paraphilic disorders 2020'],
    crossLinks: {
      disorders: ['paraphilic_disorders_overview']
    }
  },
  {
    number: 53,
    id: 'sexual-orientation-and-mental-health',
    moduleId: 'm7',
    trSlug: 'cinsel-yonelim-ve-ruh-sagligi',
    enSlug: 'sexual-orientation-and-mental-health',
    titleTr: 'Cinsel Yönelim ve Ruh Sağlığı',
    titleEn: 'Sexual Orientation and Mental Health',
    paragraphsTr: [
      'Cinsel yönelim tek başına ruhsal hastalık değildir. Ruh sağlığı değerlendirmesinde damgalanma, ayrımcılık, güvenlik ve kişinin destek gereksinimleri ele alınabilir.'
    ],
    paragraphsEn: [
      'Sexual orientation is not a mental disorder; mental health care may address minority stress, stigma, discrimination, safety, and individual support needs.'
    ],
    references: ['G1', 'G2', 'G11'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel yönelim ve ruh sağlığı', 'azınlık stresi'],
    searchAliasesEn: ['sexual orientation and mental health']
  },
  {
    number: 54,
    id: 'gender-identity-and-mental-health',
    moduleId: 'm7',
    trSlug: 'cinsiyet-kimligi-ve-ruh-sagligi',
    enSlug: 'gender-identity-and-mental-health',
    titleTr: 'Cinsiyet Kimliği ve Ruh Sağlığı',
    titleEn: 'Gender Identity and Mental Health',
    paragraphsTr: [
      'Cinsiyet kimliği çeşitliliği kendi başına psikopatoloji değildir. DSM-5-TR ve ICD-11 sınıflandırmalarının farklı klinik kavramları ayrı açıklanmalıdır.'
    ],
    paragraphsEn: [
      'Gender identity diversity is not psychopathology in itself; distinct clinical constructs in DSM-5-TR (Gender Dysphoria) and ICD-11 (Gender Incongruence under Chapter 17) must be clearly distinguished.'
    ],
    references: ['G1', 'G2', 'G11'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsiyet kimliği ve ruh sağlığı', 'DSM-5-TR ICD-11 cinsiyet uyumsuzluğu'],
    searchAliasesEn: ['gender identity and mental health', 'gender incongruence ICD-11'],
    crossLinks: {
      disorders: ['gender_incongruence']
    }
  },
  {
    number: 55,
    id: 'sexual-trauma-and-psychological-effects',
    moduleId: 'm7',
    trSlug: 'cinsel-travma-ve-psikolojik-etkileri',
    enSlug: 'sexual-trauma-and-psychological-effects',
    titleTr: 'Cinsel Travma ve Psikolojik Etkileri',
    titleEn: 'Sexual Trauma and Psychological Effects',
    paragraphsTr: [
      'Cinsel travmanın ruhsal ve ilişkisel etkileri kişiden kişiye farklılık gösterir.',
      'Travma sonrası stres belirtileri, kaçınma, dissosiyasyon, ağrı veya yakınlık güçlükleri görülebilir. Ancak tek bir belirti örüntüsü bütün kişiler için geçerli değildir.',
      'Travma duyarlı bakım kişinin güvenliğini, seçim hakkını, özerkliğini ve bilgilendirilmiş onamını önceliklendirir.',
      'Travmatik deneyimlerin açıklanması için baskı yapılmamalıdır.',
      'Güncel güvenlik riski veya cinsel şiddet durumunda uygun sağlık, psikososyal ve acil destek hizmetlerine erişim teşvik edilmelidir.'
    ],
    paragraphsEn: [
      'Psychological and relational sequelae of sexual trauma vary considerably from person to person.',
      'Post-traumatic stress symptoms, avoidance, dissociation, sexual pain, or intimacy difficulties may occur, though no single symptom pattern applies to everyone.',
      'Trauma-informed care prioritizes the person’s safety, choice, autonomy, and informed consent.',
      'Patients must never be pressured to disclose traumatic experiences.',
      'Where ongoing safety risks or sexual violence exist, timely access to medical, psychosocial, and emergency support services should be facilitated.'
    ],
    references: ['B1', 'B2', 'G11'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel travma', 'travma duyarlı bakım', 'TSSB cinsel travma'],
    searchAliasesEn: ['sexual trauma', 'trauma-informed care sexual health', 'PTSD sexual trauma'],
    crossLinks: {
      patientGuides: ['ptsd', 'dissociative'],
      therapies: ['tf_cbt', 'emdr']
    }
  },
  {
    number: 56,
    id: 'consent-boundaries-and-safety',
    moduleId: 'm7',
    trSlug: 'riza-sinirlar-ve-guvenlik',
    enSlug: 'consent-boundaries-and-safety',
    titleTr: 'Rıza, Sınırlar ve Güvenlik',
    titleEn: 'Consent, Boundaries and Safety',
    paragraphsTr: [
      'Rıza özgür iradeye dayanmalı, belirli bir etkinliğe ilişkin olmalı ve geri alınabilmelidir.',
      'İlişkinin veya evliliğin varlığı kendiliğinden rıza anlamına gelmez. Klinik değerlendirme kişinin güvenliğini, özerkliğini ve karar verme kapasitesini gözetmelidir.'
    ],
    paragraphsEn: [
      'Consent must be freely given, specific to the activity, and revocable at any time.',
      'The existence of a partnership or marriage never implies automatic consent; clinical care must safeguard personal safety, autonomy, and decision-making capacity.'
    ],
    references: ['G11'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['rıza sınırlar ve güvenlik'],
    searchAliasesEn: ['consent boundaries and safety']
  },
  {
    number: 57,
    id: 'menopause-and-sexual-health',
    moduleId: 'm7',
    trSlug: 'menopoz-ve-cinsel-saglik',
    enSlug: 'menopause-and-sexual-health',
    titleTr: 'Menopoz ve Cinsel Sağlık',
    titleEn: 'Menopause and Sexual Health',
    paragraphsTr: [
      'Menopoz döneminde hormonal değişiklikler, genitoüriner belirtiler ve yaşam koşulları cinsel deneyimi etkileyebilir. Değerlendirme kişisel yakınmaya ve tıbbi duruma göre yapılmalıdır.'
    ],
    paragraphsEn: [
      'During the menopausal transition, endocrine shifts, genitourinary symptoms, and psychosocial context can influence sexual experience; assessment should reflect individual symptoms and medical status.'
    ],
    references: ['B4', 'G4', 'G5'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['menopoz ve cinsellik', 'menopoz cinsel sağlık'],
    searchAliasesEn: ['menopause and sexual health']
  },
  {
    number: 58,
    id: 'perinatal-period-and-sexual-health',
    moduleId: 'm7',
    trSlug: 'perinatal-donem-ve-cinsel-saglik',
    enSlug: 'perinatal-period-and-sexual-health',
    titleTr: 'Perinatal Dönem ve Cinsel Sağlık',
    titleEn: 'Perinatal Period and Sexual Health',
    paragraphsTr: [
      'Gebelik ve doğum sonrası dönemde fiziksel iyileşme, uyku, hormonal değişiklikler ve ruhsal durum cinsel sağlığı etkileyebilir. Bütün bireyler için geçerli tek bir iyileşme süresi yoktur.'
    ],
    paragraphsEn: [
      'During pregnancy and the postpartum period, physical recovery, sleep disruption, hormonal changes, and mood can affect sexual well-being; there is no single universal recovery timeline.'
    ],
    references: ['B4', 'G5'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['perinatal dönem cinsellik', 'doğum sonrası cinsel sağlık'],
    searchAliasesEn: ['perinatal period sexual health', 'postpartum sexual health'],
    crossLinks: {
      patientGuides: ['postpartum'],
      disorders: ['peripartum_anxiety_ocd']
    }
  },
  {
    number: 59,
    id: 'chronic-illness-and-sexual-function',
    moduleId: 'm7',
    trSlug: 'kronik-hastaliklar-ve-cinsel-islev',
    enSlug: 'chronic-illness-and-sexual-function',
    titleTr: 'Kronik Hastalıklar ve Cinsel İşlev',
    titleEn: 'Chronic Illness and Sexual Function',
    paragraphsTr: [
      'Diyabet, kardiyovasküler hastalıklar, nörolojik hastalıklar ve kronik ağrı cinsel işlevle ilişkili olabilir. Tedavi ilgili tıbbi ve psikososyal etkenlere göre planlanmalıdır.'
    ],
    paragraphsEn: [
      'Diabetes, cardiovascular disease, neurological conditions, and chronic pain frequently intersect with sexual functioning; care should integrate relevant medical and psychosocial management.'
    ],
    references: ['B3', 'G3'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['kronik hastalıklar ve cinsel işlev', 'diyabet kardiyovasküler cinsellik'],
    searchAliasesEn: ['chronic illness sexual function']
  },

  // =========================================================================
  // MODULE 08 — KLİNİK DEĞERLENDİRME / CLINICAL ASSESSMENT
  // =========================================================================
  {
    number: 60,
    id: 'sexual-history-taking',
    moduleId: 'm8',
    trSlug: 'cinsel-oyku-alma',
    enSlug: 'sexual-history-taking',
    titleTr: 'Cinsel Öykü Alma',
    titleEn: 'Sexual History Taking',
    paragraphsTr: [
      'Psikoseksüel değerlendirme yargılayıcı olmayan, mahremiyete saygılı ve kişinin onamını temel alan bir görüşmeyle başlar.',
      'Gereksiz mahrem ayrıntılar istenmemelidir. Kişinin belirli soruları yanıtlamama hakkı korunmalıdır.'
    ],
    paragraphsEn: [
      'Psychosexual assessment begins with a non-judgmental, privacy-respecting interview grounded in explicit patient consent.',
      'Unnecessary intrusive details should never be requested, and the patient’s right to decline specific questions must be respected.'
    ],
    bulletsTr: [
      'Yakınmanın başlangıcı, süresi ve örüntüsü.',
      'İstek, uyarılma, orgazm, ağrı ve doyum alanları.',
      'Yaşam boyu veya sonradan gelişen (edinsel) özellikler.',
      'Genel tıbbi ve psikiyatrik öykü.',
      'Kullanılan ilaçlar ve maddeler.',
      'İlişki bağlamı, güvenlik ve kişisel sıkıntı düzeyi.',
      'Hastanın hedefleri ve tedavi tercihleri.'
    ],
    bulletsEn: [
      'Onset, duration, and situational vs. generalized pattern of the complaint.',
      'Desire, arousal, orgasm, sexual pain, and satisfaction domains.',
      'Lifelong vs. acquired clinical course.',
      'General medical and psychiatric history.',
      'Current medications and substance use.',
      'Relational context, physical/emotional safety, and personal distress.',
      'Patient goals, values, and treatment preferences.'
    ],
    references: ['B1', 'B3'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel öykü alma', 'psikoseksüel değerlendirme', 'cinsel işlev bozukluklarında psikiyatrik değerlendirme'],
    searchAliasesEn: ['sexual history taking', 'psychosexual assessment', 'psychosexual assessment in clinical psychiatry']
  },
  {
    number: 61,
    id: 'biopsychosocial-psychosexual-formulation',
    moduleId: 'm8',
    trSlug: 'biyopsikososyal-psikoseksuel-formulasyon',
    enSlug: 'biopsychosocial-psychosexual-formulation',
    titleTr: 'Biyopsikososyal Psikoseksüel Formülasyon',
    titleEn: 'Biopsychosocial Psychosexual Formulation',
    paragraphsTr: [
      'Biyopsikososyal formülasyon biyolojik, psikolojik ve ilişkisel etkenleri dört zaman/işlev ekseninde düzenler. Bu faktörler kesin tekil nedenler olarak sunulmamalıdır; formülasyon klinik değerlendirmeyle gelişen ve yeni bilgilerle değişebilen bir açıklama modelidir.'
    ],
    paragraphsEn: [
      'A biopsychosocial formulation organizes biological, psychological, and relational contributors across four clinical factors. These factors must not be presented as deterministic causes; formulation is a working clinical model that evolves as new information emerges.'
    ],
    table: {
      captionTr: '4P Biyopsikososyal Psikoseksüel Formülasyon Çerçevesi',
      captionEn: '4P Biopsychosocial Psychosexual Formulation Model',
      headersTr: ['Formülasyon Faktörü', 'Biyolojik Boyut Örnekleri', 'Psikolojik & İlişkisel Boyut Örnekleri'],
      headersEn: ['Formulation Factor', 'Biological Dimension Examples', 'Psychological & Relational Dimension Examples'],
      rowsTr: [
        ['Yatkınlaştırıcı Faktörler (Predisposing)', 'Vasküler/endokrin yatkınlık, pelvik taban özellikleri, nörobiyolojik duyarlılık', 'Erken dönem bağlanma deneyimleri, travma öyküsü, katı cinsel mitler veya kaygı yatkınlığı'],
        ['Tetikleyici Faktörler (Precipitating)', 'Yeni başlanan/dozu artırılan psikotrop ilaç, cerrahi, doğum sonrası dönem, akut hastalık', 'İlişkide kırılma, yaşam stresi, ilk olumsuz cinsel deneyim veya akut performans baskısı'],
        ['Sürdürücü Faktörler (Perpetuating)', 'Devam eden ilaç yan etkisi, kronik ağrı, uyku yoksunluğu, tedavi edilmemiş komorbidite', 'Kaçınma döngüsü, beklenti kaygısı, kendini izleme (spectatoring), iletişim kopukluğu'],
        ['Koruyucu Faktörler (Protective)', 'Genel sağlık kapasitesi, tedavi uyumu, modifiye edilebilir risklerin kontrolü', 'Güvenli iletişim, rıza ve sınır bilinci, esnek beklentiler, psikoterapötik ittifak']
      ],
      rowsEn: [
        ['Predisposing Factors', 'Vascular/endocrine vulnerability, baseline pelvic-floor tone, neurobiological sensitivity', 'Early attachment experiences, trauma history, rigid sexual myths, anxiety proneness'],
        ['Precipitating Factors', 'Psychotropic initiation/titration, surgery, postpartum recovery, acute medical illness', 'Relational rupture, acute life stress, distressing sexual event, acute performance pressure'],
        ['Perpetuating Factors', 'Ongoing medication side effect, chronic pain, sleep deprivation, untreated comorbidity', 'Avoidance cycle, anticipatory anxiety, spectatoring, partner communication breakdown'],
        ['Protective Factors', 'Physical resilience, modifiable risk management, medical stabilization', 'Safe partner communication, clear consent boundaries, flexible expectations, therapeutic alliance']
      ]
    },
    references: ['B1', 'B2', 'B3'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['biyopsikososyal psikoseksüel formülasyon', '4P formülasyon cinsellik'],
    searchAliasesEn: ['biopsychosocial psychosexual formulation', '4P formulation sexual medicine']
  },
  {
    number: 62,
    id: 'differential-diagnosis-sexual-dysfunctions',
    moduleId: 'm8',
    trSlug: 'cinsel-islev-bozukluklarinda-ayirici-tani',
    enSlug: 'differential-diagnosis-of-sexual-dysfunctions',
    titleTr: 'Cinsel İşlev Bozukluklarında Ayırıcı Tanı',
    titleEn: 'Differential Diagnosis of Sexual Dysfunctions',
    paragraphsTr: [
      'Psikolojik ve biyolojik nedenler birbirini dışlamaz; sıklıkla bir arada bulunur. Fizik muayene, laboratuvar ve uzmanlık konsültasyonları klinik endikasyona göre seçilir. Bu tablo eğitim amaçlıdır ve otomatik tanı koymaz.'
    ],
    paragraphsEn: [
      'Psychological and biological etiologies are not mutually exclusive and frequently coexist. Physical examination, laboratory testing, and specialist consultations should be selected according to clinical indication. This reference table does not establish automated diagnoses.'
    ],
    table: {
      captionTr: 'Cinsel İşlev Bozukluklarında 8 Eksenli Klinik Ayırıcı Tanı Özeti',
      captionEn: '8-Axis Clinical Differential Diagnosis Reference for Sexual Dysfunctions',
      headersTr: ['Etken Alanı', 'Örnek Klinik Durumlar', 'Klinik İpucu & Değerlendirme Notu'],
      headersEn: ['Domain', 'Representative Clinical Considerations', 'Clinical Clues & Workup Note'],
      rowsTr: [
        ['Psikiyatrik etkenler', 'Depresyon, anksiyete, OKB (cinsel obsesyonlar), TSSB, psikoz', 'Yakınmanın ruhsal dönemle zamansal ilişkisi ve performans kaygısı değerlendirilir.'],
        ['İlaç ilişkili etkenler', 'SSRI, SNRI, klomipramin, antipsikotikler, antihipertansifler, hormon modülatörleri', 'Başlangıç ve doz değişikliği zamanlaması; tedavi öncesi cinsel işlev düzeyi sorulur.'],
        ['Vasküler nedenler', 'Ateroskleroz, endotel disfonksiyonu, hipertansiyon, diyabetik mikroanjiyopati', 'Özellikle yeni başlayan ED’de kardiyovasküler risk değerlendirmesi önem taşır.'],
        ['Endokrin nedenler', 'Hiperprolaktinemi, hipogonadizm, tiroid bozuklukları, diyabet', 'Laboratuvar testleri klinik belirti ve öykü doğrultusunda istenir; tek değerle tanı konmaz.'],
        ['Nörolojik nedenler', 'Nöropati, omurilik lezyonları, multipl skleroz, pelvik sinir hasarı', 'Duyusal değişim, sfinkter belirtileri veya cerrahi/travma öyküsü sorgulanır.'],
        ['Jinekolojik ve ürolojik nedenler', 'Vulvodini, endometriozis, genitoüriner menopoz sendromu, enfeksiyon, Peyronie, prostatit', 'Ağrı, anatomik bulgu veya ürogenital yakınmada uzman muayenesi gerekir.'],
        ['Pelvik taban işlev bozuklukları', 'Pelvik taban kas hipertonisitesi veya koordinasyon bozukluğu', 'Penetrasyon ağrısı ve kas spazmında pelvik taban değerlendirmesi düşünülebilir.'],
        ['İlişkisel ve psikososyal etkenler', 'İstek uyumsuzluğu, çatışma, travma öyküsü, yorgunluk, mahremiyet ve güvenlik sorunları', 'Durumsallık, partner dinamikleri ve güvenlik/rıza koşulları değerlendirilir.']
      ],
      rowsEn: [
        ['Psychiatric factors', 'Depression, anxiety, OCD (sexual obsessions), PTSD, psychotic disorders', 'Evaluate temporal link to psychiatric episodes and performance anxiety.'],
        ['Medication-related factors', 'SSRIs, SNRIs, clomipramine, antipsychotics, antihypertensives, endocrine agents', 'Review onset/titration timing relative to drug changes and pre-treatment baseline.'],
        ['Vascular causes', 'Atherosclerosis, endothelial dysfunction, hypertension, diabetic angiopathy', 'New-onset ED warrants structured cardiovascular risk stratification.'],
        ['Endocrine causes', 'Hyperprolactinemia, hypogonadism, thyroid dysfunction, diabetes mellitus', 'Order targeted labs by clinical indication; single values never confirm diagnosis alone.'],
        ['Neurological causes', 'Peripheral neuropathy, spinal pathology, multiple sclerosis, pelvic nerve injury', 'Screen for sensory deficits, sphincter symptoms, or surgical/trauma history.'],
        ['Gynecological & urological causes', 'Vulvodynia, endometriosis, genitourinary syndrome of menopause, infections, Peyronie disease', 'Pain, anatomical findings, or urogenital symptoms require specialist exam.'],
        ['Pelvic-floor dysfunctions', 'Pelvic-floor muscle hypertonicity or coordination dysfunction', 'Consider targeted pelvic-floor assessment in penetration pain or guarding.'],
        ['Relational & psychosocial factors', 'Desire discrepancy, conflict, trauma history, fatigue, privacy or safety concerns', 'Explore situational context, partner dynamics, safety, and informed consent.']
      ]
    },
    references: ['B1', 'B3', 'G3', 'G5'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['cinsel işlev bozukluklarında ayırıcı tanı', 'psikolojik ve tıbbi nedenler'],
    searchAliasesEn: ['differential diagnosis of sexual dysfunctions', 'medical vs psychological sexual dysfunction']
  },
  {
    number: 63,
    id: 'sexual-function-assessment-scales',
    moduleId: 'm8',
    trSlug: 'cinsel-islev-degerlendirme-olcekleri',
    enSlug: 'sexual-function-assessment-scales',
    titleTr: 'Cinsel İşlev Değerlendirme Ölçekleri',
    titleEn: 'Sexual Function Assessment Scales',
    paragraphsTr: [
      'Aşağıdaki klinik ve araştırma ölçekleri cinsel işlev alanlarını standartlaştırmak amacıyla geliştirilmiştir. Tarama ve izlem ölçek sonuçları tek başına klinik tanı koydurmaz; telif korumalı soru formları izinsiz olarak çoğaltılmamalı ve etkileşimli puanlama yalnızca doğrulanmış lisanslı formlarla yapılmalıdır.'
    ],
    paragraphsEn: [
      'The following validated clinical and research instruments standardize assessment across sexual health domains. Screening scores alone do not establish clinical diagnoses; copyrighted questionnaires must not be reproduced without authorization, and interactive scoring must only run with verified licensing and validated logic.'
    ],
    table: {
      captionTr: 'Cinsel İşlev Değerlendirme Ölçekleri — Amaç, Hedef Popülasyon, Sınırlılıklar ve Kaynaklar',
      captionEn: 'Sexual Function Assessment Scales — Purpose, Target Population, Limitations & References',
      headersTr: ['Ölçek', 'Amaç & Hedef Popülasyon', 'Yorumlama Sınırlılıkları & Referans'],
      headersEn: ['Instrument', 'Purpose & Target Population', 'Interpretation Limitations & Reference'],
      rowsTr: [
        ['ASEX (Arizona Sexual Experiences Scale)', '5 alanlı kısa cinsel işlev taraması (dürtü, uyarılma, ereksiyon/lubrikasyon, orgazm kolaylığı ve doyumu); psikotrop kullanan veya yakınması olan erişkinler.', 'Telif korumalıdır (© Arizona Board of Regents). Türkçe Soykan (2004, PMID: 15175639) geçerliği hemodiyaliz kohortunda yapılmıştır; tanı koydurmaz. McGahuey ve ark., 2000.'],
        ['IIEF-15 (International Index of Erectile Function)', 'Erkeklerde 15 maddelik çok boyutlu değerlendirme (erektil işlev, orgazm, istek, ilişki ve genel doyum).', 'Partnerli vajinal penetrasyon varsayımına dayalı maddeler nedeniyle tüm erkekler ve yönelimler için doğrudan uygun değildir. Rosen ve ark., 1997.'],
        ['IIEF-5 / SHIM (Sexual Health Inventory for Men)', 'Erektil işlev taraması ve şiddet takibi için IIEF’den türetilmiş 5 maddelik kısa form.', 'Yalnızca erektil boyuta odaklanır; organik/psikojenik ayrımı yapmaz. Rosen ve ark., 1999.'],
        ['FSFI (Female Sexual Function Index)', 'Kadınlarda 19 maddelik çok alanlı ölçek (istek, uyarılma, lubrikasyon, orgazm, doyum, ağrı).', 'Son 4 haftada cinsel etkinlik bulunmayan kişilerde sıfır puanlama artefaktı oluşabilir; kişisel sıkıntıyı tek başına ölçmez. Rosen ve ark., 2000.'],
        ['FSDS-R (Female Sexual Distress Scale–Revised)', 'Kadınlarda cinsel işlevle ilişkili öznel sıkıntıyı değerlendiren 13 maddelik ölçek (HSDD madde 13 dahil).', 'Sıkıntının tıbbi, ilişkisel veya bağlamsal nedenlerini ayırt etmez. Derogatis ve ark., 2008.'],
        ['PEDT (Premature Ejaculation Diagnostic Tool)', 'DSM temelli erken boşalma olasılığını taramaya yönelik 5 maddelik kısa araç.', 'Yaşam boyu vs. sonradan gelişen alt tipleri ve eşlik eden ED’yi klinik görüşme olmadan ayıramaz. Symonds ve ark., 2007.'],
        ['CSFQ (Changes in Sexual Functioning Questionnaire)', 'İlaçlara veya hastalığa bağlı cinsel işlev değişimlerini cinsiyete özgü izlemek için geliştirilmiş 14 maddelik ölçek.', 'Değişimin ilaca mı hastalığa mı bağlı olduğunu tek başına kanıtlamaz. Clayton ve ark., 1997.'],
        ['DSDS (Decreased Sexual Desire Screener)', 'Kadınlarda edinsel yaygın HSDD için kısa klinisyen destekli tarama ve ayırıcı tanı kontrol aracı.', 'Klinisyen görüşmesi ile birlikte kullanılmak üzere tasarlanmıştır; tek başına tanı yerine geçmez. Clayton ve ark., 2009.'],
        ['CSBD-19 (Compulsive Sexual Behavior Disorder Scale)', 'ICD-11 CSBD ölçütlerine paralel olarak geliştirilmiş 19 maddelik öz-bildirim araştırma/tarama ölçeği.', 'Ahlaki/dini sıkıntı, mani veya ilaç ilişkili dürtüselliği tek başına dışlayamaz; klinik görüşme zorunludur. Bőthe ve ark., 2020.']
      ],
      rowsEn: [
        ['ASEX (Arizona Sexual Experiences Scale)', '5-domain brief screener (drive, arousal, erection/lubrication, ability to reach orgasm, satisfaction) for adults or psychotropic-treated patients.', 'Copyrighted (© Arizona Board of Regents). Does not establish diagnosis or differentiate depression vs. drug effect alone. McGahuey et al., 2000.'],
        ['IIEF-15 (International Index of Erectile Function)', '15-item multidimensional male assessment covering erectile function, orgasmic function, desire, intercourse, and overall satisfaction.', 'Items assume recent partnered intercourse and may not apply equitably across all relationships or orientations. Rosen et al., 1997.'],
        ['IIEF-5 / SHIM (Sexual Health Inventory for Men)', '5-item abbreviated version derived from IIEF for rapid erectile dysfunction screening and severity tracking.', 'Captures erectile domain only; cannot distinguish organic vs. psychogenic etiology. Rosen et al., 1999.'],
        ['FSFI (Female Sexual Function Index)', '19-item female multidimensional scale covering desire, arousal, lubrication, orgasm, satisfaction, and pain.', 'Zero-score artifact can inflate apparent dysfunction in sexually inactive respondents; does not measure personal distress directly. Rosen et al., 2000.'],
        ['FSDS-R (Female Sexual Distress Scale–Revised)', '13-item scale quantifying sexually related personal distress in women (including Item 13 for low desire distress).', 'Does not differentiate intrinsic sexual distress from relational conflict or contextual stressors. Derogatis et al., 2008.'],
        ['PEDT (Premature Ejaculation Diagnostic Tool)', '5-item brief screening tool aligned with premature ejaculation criteria (control, frequency, distress).', 'Cannot differentiate lifelong vs. acquired subtypes or coexisting erectile dysfunction without interview. Symonds et al., 2007.'],
        ['CSFQ (Changes in Sexual Functioning Questionnaire)', '14-item gender-specific instrument designed to monitor illness- and medication-related shifts across sexual cycle phases.', 'Does not establish causality between drug exposure and symptom shifts independently. Clayton et al., 1997.'],
        ['DSDS (Decreased Sexual Desire Screener)', 'Brief clinician-supported screener and differential checklist for acquired generalized HSDD in women.', 'Designed to accompany clinical interviewing; cannot replace diagnostic evaluation. Clayton et al., 2009.'],
        ['CSBD-19 (Compulsive Sexual Behavior Disorder Scale)', '19-item research and screening scale modeled on ICD-11 compulsive sexual behaviour disorder criteria.', 'Cannot exclude moral incongruence, mania, or dopaminergic medication effects; clinical interview is mandatory. Bőthe et al., 2020.']
      ]
    },
    references: ['B1', 'B3', 'B4', 'G8'],
    contentStatus: 'substantive',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['ASEX', 'IIEF-15', 'IIEF-5', 'SHIM', 'FSFI', 'FSDS-R', 'PEDT', 'CSFQ', 'DSDS', 'CSBD-19'],
    searchAliasesEn: ['ASEX', 'IIEF-15', 'IIEF-5', 'SHIM', 'FSFI', 'FSDS-R', 'PEDT', 'CSFQ', 'DSDS', 'CSBD-19'],
    crossLinks: {
      scales: ['asex']
    }
  },
  {
    number: 64,
    id: 'multidisciplinary-referral-and-care-planning',
    moduleId: 'm8',
    trSlug: 'multidisipliner-yonlendirme-ve-tedavi-planlamasi',
    enSlug: 'multidisciplinary-referral-and-care-planning',
    titleTr: 'Multidisipliner Yönlendirme ve Tedavi Planlaması',
    titleEn: 'Multidisciplinary Referral and Care Planning',
    paragraphsTr: [
      'Psikoseksüel yakınmalarda psikiyatri, üroloji, jinekoloji, endokrinoloji, fizyoterapi ve psikoterapi uzmanlıklarının işbirliği gerekebilir.',
      'Yönlendirme kişinin klinik gereksinimlerine, güvenliğine, tıbbi bulgularına ve tedavi tercihlerine göre belirlenmelidir.'
    ],
    paragraphsEn: [
      'Psychosexual complaints often benefit from coordinated collaboration across psychiatry, urology, gynecology, endocrinology, pelvic-floor physiotherapy, and psychotherapy.',
      'Referrals should be guided by clinical need, physical and psychological safety, medical findings, and the patient’s informed treatment preferences.'
    ],
    references: ['B3', 'B4', 'G3', 'G5'],
    contentStatus: 'developing',
    clinicalReviewStatus: 'pending_review',
    searchAliasesTr: ['multidisipliner yönlendirme', 'cinsel sağlık uzman işbirliği'],
    searchAliasesEn: ['multidisciplinary sexual medicine referral']
  }
];

export const SEXUAL_HEALTH_MODULES_MAP: Record<string, SexualHealthModuleMeta> = Object.fromEntries(
  SEXUAL_HEALTH_MODULES.map((m) => [m.id, m])
);

export function findSexualHealthModuleBySlug(rawSlug: string | undefined): SexualHealthModuleMeta | undefined {
  if (!rawSlug) return undefined;
  const clean = rawSlug.trim().toLowerCase();
  return SEXUAL_HEALTH_MODULES.find(
    (m) =>
      m.id.toLowerCase() === clean ||
      m.trSlug.toLowerCase() === clean ||
      m.enSlug.toLowerCase() === clean
  );
}

export function findSexualHealthTopicBySlug(rawSlug: string | undefined): SexualHealthTopic | undefined {
  if (!rawSlug) return undefined;
  const clean = rawSlug.trim().toLowerCase();
  return SEXUAL_HEALTH_TOPICS.find(
    (t) =>
      t.id.toLowerCase() === clean ||
      t.trSlug.toLowerCase() === clean ||
      t.enSlug.toLowerCase() === clean
  );
}

export function getLocalizedSexualHealthTargetSlug(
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
  const topic = findSexualHealthTopicBySlug(clean);
  if (topic) {
    return lang === 'en' ? topic.enSlug : topic.trSlug;
  }
  return clean;
}
