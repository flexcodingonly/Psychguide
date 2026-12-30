export type SexualHealthRefId =
  | 'B1' | 'B2' | 'B3' | 'B4'
  | 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | 'G6' | 'G7' | 'G8' | 'G9' | 'G10' | 'G11'
  | 'G12' | 'G13' | 'G14' | 'G15' | 'G16' | 'G17';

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

export const SEXUAL_HEALTH_THEME = {
  deepPlum: '#292333',
  mutedPlum: '#514156',
  dustyMauve: '#80677E',
  softMauve: '#B1A0AE',
  border: '#E2D9DF',
  ivory: '#F7F5F2'
} as const;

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
