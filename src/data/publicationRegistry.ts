import type { AppLanguage } from '../types';

export type GuideContentCompletion = 'complete' | 'partial' | 'stub';
export type GuideClinicalReviewStatus = 'reviewed' | 'pending_review';
export type PublicationState = 'published_indexable' | 'editorial_draft_noindex';

export interface PatientGuideRegistryItem {
  key: string;
  enGuideKey: string;
  trSlug: string;
  enSlug: string;
  aliases: string[];
  trName: string;
  trSeoTitle: string;
  trSeoDesc: string;
  trKeywords: string[];
  enKeywords: string[];
  contentStatusTr: GuideContentCompletion;
  contentStatusEn: GuideContentCompletion;
  clinicalReviewStatus: GuideClinicalReviewStatus;
  /**
   * Derived readiness: a patient guide enters public sitemaps and static indexable builds
   * ONLY when both TR and EN guides are complete AND physician clinical review is marked 'reviewed'.
   */
  isIndexable: boolean;
  publicationStatus: PublicationState;
  exclusionReason?: string;
}

interface RawPatientGuideDefinition {
  key: string;
  enGuideKey?: string;
  trSlug: string;
  enSlug: string;
  aliases?: string[];
  trName: string;
  trSeoTitle: string;
  trSeoDesc: string;
  trKeywords: string[];
  enKeywords: string[];
  contentStatusTr: GuideContentCompletion;
  contentStatusEn: GuideContentCompletion;
  clinicalReviewStatus: GuideClinicalReviewStatus;
  exclusionReason?: string;
}

const RAW_PATIENT_GUIDES: RawPatientGuideDefinition[] = [
  // -------------------------------------------------------------------------
  // 15 Published & Physician-Reviewed Guides
  // -------------------------------------------------------------------------
  {
    key: 'depression',
    trSlug: 'depresyon',
    enSlug: 'depression',
    aliases: ['depresyon', 'depression', 'mdd', 'pdd', 'perinatal_depression'],
    trName: 'Depresyon (Majör Depresif Bozukluk)',
    trSeoTitle: 'Depresyon Nedir, Belirtileri Nelerdir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
    trSeoDesc:
      'Depresyon (Majör Depresif Bozukluk) nedir, belirtileri nelerdir? Kanıta dayalı tedavi seçenekleri, ayırıcı tanı ve aile yaklaşım rehberi.',
    trKeywords: ['depresyon nedir', 'depresyon belirtileri', 'majör depresyon tedavisi', 'anhedoni', 'depresyon aile rehberi'],
    enKeywords: ['depression symptoms', 'major depressive disorder guide', 'depression treatment', 'depression family support'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'anxiety',
    trSlug: 'anksiyete',
    enSlug: 'anxiety',
    aliases: ['anksiyete', 'anxiety', 'yab', 'gad', 'separation_anxiety', 'selective_mutism'],
    trName: 'Anksiyete (Yaygın Kaygı Bozukluğu)',
    trSeoTitle: 'Anksiyete (Kaygı Bozukluğu) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
    trSeoDesc:
      'Yaygın anksiyete bozukluğu belirtileri, bedensel yansımaları, tıbbi ayırıcı tanısı ve BDT ile kanıta dayalı tedavi yolları.',
    trKeywords: ['anksiyete nedir', 'kaygı bozukluğu belirtileri', 'yaygın anksiyete tedavisi', 'anksiyete fiziksel belirtileri'],
    enKeywords: ['generalized anxiety disorder', 'anxiety symptoms', 'anxiety treatment CBT SSRI'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'panic',
    trSlug: 'panik-atak',
    enSlug: 'panic',
    aliases: ['panik-atak', 'panik', 'panic'],
    trName: 'Panik Atak ve Panik Bozukluk',
    trSeoTitle: 'Panik Atak Nedir, Belirtileri ve Kalp Krizinden Farkı | TRPsikiyatri',
    trSeoDesc:
      'Panik atak anında bedende neler olur? Çarpıntı, nefes darlığı, kardiyolojik ayırıcı tanı ve kanıta dayalı tedavi rehberi.',
    trKeywords: ['panik atak nedir', 'panik atak belirtileri', 'panik atak kalp krizi farkı', 'panik bozukluk tedavisi'],
    enKeywords: ['panic attack symptoms', 'panic disorder treatment', 'panic attack vs heart attack'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'bipolar',
    trSlug: 'bipolar',
    enSlug: 'bipolar',
    aliases: ['bipolar', 'bipolar2', 'cyclothymia'],
    trName: 'Bipolar Bozukluk',
    trSeoTitle: 'Bipolar Bozukluk Nedir, Evreleri ve Tedavisi | TRPsikiyatri',
    trSeoDesc:
      'Mani, hipomani ve depresyon dönemleri. İki uçlu duygudurum bozukluğu belirtileri, uyku düzeni ve uzun dönem tedavi rehberi.',
    trKeywords: ['bipolar bozukluk nedir', 'mani hipomani belirtileri', 'iki uçlu duygudurum bozukluğu', 'bipolar tedavi'],
    enKeywords: ['bipolar disorder guide', 'mania vs hypomania', 'bipolar mood stabilizer treatment'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'ocd',
    trSlug: 'okb',
    enSlug: 'ocd',
    aliases: ['okb', 'ocd', 'hoarding'],
    trName: 'Obsesif Kompulsif Bozukluk (OKB)',
    trSeoTitle: 'OKB (Obsesif Kompulsif Bozukluk) Nedir ve Nasıl Tedavi Edilir? | TRPsikiyatri',
    trSeoDesc:
      'Obsesyonlar (takıntılar), kompulsiyonlar (zorlantılar), ERP psikoterapisi ve tıbbi tedavi yaklaşımları hakkında bilimsel rehber.',
    trKeywords: ['OKB nedir', 'obsesif kompulsif bozukluk', 'takıntı hastalığı belirtileri', 'ERP terapisi'],
    enKeywords: ['OCD symptoms', 'obsessive compulsive disorder guide', 'ERP exposure response prevention'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'adhd',
    trSlug: 'dehb',
    enSlug: 'adhd',
    aliases: ['dehb', 'adhd'],
    trName: 'Yetişkin DEHB',
    trSeoTitle: 'Yetişkin DEHB Nedir, Belirtileri ve Tanı Süreci | TRPsikiyatri',
    trSeoDesc:
      'Dikkat dağınıklığı, yürütücü işlev güçlüğü, erteleme ve dürtüsellik. Yetişkin DEHB belirtileri ve bilimsel tedavi seçenekleri.',
    trKeywords: ['yetişkin DEHB nedir', 'dikkat eksikliği belirtileri', 'yürütücü işlev güçlüğü', 'yetişkin DEHB tedavisi'],
    enKeywords: ['adult ADHD symptoms', 'executive dysfunction ADHD', 'adult ADHD diagnosis treatment'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'ptsd',
    trSlug: 'tssb',
    enSlug: 'ptsd',
    aliases: ['tssb', 'travma', 'ptsd', 'complex_ptsd', 'acute_stress', 'adjustment_disorder'],
    trName: 'Travma Sonrası Stres Bozukluğu (TSSB)',
    trSeoTitle: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir ve Tedavisi | TRPsikiyatri',
    trSeoDesc:
      'Travma sonrası flashback, kabuslar, kaçınma ve aşırı uyarılmışlık. EMDR ve travma odaklı BDT yaklaşımları.',
    trKeywords: ['TSSB nedir', 'travma sonrası stres bozukluğu', 'flashback kabus belirtileri', 'EMDR travma tedavisi'],
    enKeywords: ['PTSD symptoms', 'post-traumatic stress disorder guide', 'EMDR trauma-focused CBT'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'social_anxiety',
    trSlug: 'sosyal-kaygi',
    enSlug: 'social-anxiety',
    aliases: ['sosyal-kaygi', 'sosyal_fobi', 'social_anxiety', 'social-anxiety', 'sosyalfobi'],
    trName: 'Sosyal Anksiyete (Sosyal Fobi)',
    trSeoTitle: 'Sosyal Anksiyete (Sosyal Fobi) Nedir, Belirtileri ve Tedavisi | TRPsikiyatri',
    trSeoDesc:
      'Sosyal ortamlarda değerlendirilme korkusu, utangaçlıktan farkı, bedensel belirtileri ve BDT ile kanıta dayalı tedavi rehberi.',
    trKeywords: ['sosyal anksiyete nedir', 'sosyal fobi belirtileri', 'yüz kızarması kaygı', 'sosyal kaygı tedavisi'],
    enKeywords: ['social anxiety disorder', 'social phobia vs shyness', 'social anxiety CBT treatment'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'insomnia',
    trSlug: 'uykusuzluk',
    enSlug: 'insomnia',
    aliases: ['uykusuzluk', 'insomnia', 'uyku', 'insomni'],
    trName: 'Kronik Uykusuzluk (İnsomni)',
    trSeoTitle: 'Kronik Uykusuzluk (İnsomni) Nedir, Nedenleri ve BDT-İ Tedavisi | TRPsikiyatri',
    trSeoDesc:
      'Uykuya dalma ve sürdürme güçlüğü, uyku hijyeni, BDT-İ (CBT-I) ve tıbbi ayırıcı tanı hakkında bilimsel rehber.',
    trKeywords: ['insomni nedir', 'kronik uykusuzluk nedenleri', 'BDT-İ uyku terapisi', 'uyku hijyeni'],
    enKeywords: ['chronic insomnia guide', 'CBT-I insomnia treatment', 'sleep hygiene medical rule-out'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'somatization',
    trSlug: 'bedensellestirme',
    enSlug: 'somatization',
    aliases: ['bedensellestirme', 'somatization', 'hipokondriazis', 'hastalik-kaygisi', 'somatic', 'illness_anxiety'],
    trName: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları',
    trSeoTitle: 'Somatik Belirti ve Hastalık Kaygısı Bozuklukları Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Somatik belirti bozukluğu ile hastalık kaygısı bozukluğu arasındaki farklar, yeni tıbbi belirtilerin değerlendirilmesi ve bilimsel yaklaşım.',
    trKeywords: ['bedenselleştirme nedir', 'somatik belirti bozukluğu', 'hastalık kaygısı hipokondriazis', 'psikosomatik belirtiler'],
    enKeywords: ['somatic symptom disorder', 'illness anxiety disorder', 'health anxiety guide'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'schizophrenia',
    trSlug: 'sizofreni',
    enSlug: 'schizophrenia',
    aliases: ['sizofreni', 'schizophrenia', 'psikoz', 'schizoaffective'],
    trName: 'Şizofreni ve Psikotik Bozukluklar',
    trSeoTitle: 'Şizofreni ve Psikotik Bozukluklar Nedir? Belirtiler ve Tedavi | TRPsikiyatri',
    trSeoDesc:
      'Şizofreni belirtileri (halüsinasyon, hezeyan, negatif belirtiler), erken müdahale, modern tedavi ve aile desteği rehberi.',
    trKeywords: ['şizofreni nedir', 'psikoz erken belirtileri', 'halüsinasyon hezeyan', 'şizofreni aile desteği'],
    enKeywords: ['schizophrenia symptoms', 'psychosis early intervention', 'schizophrenia family support'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'eating_disorders',
    trSlug: 'yeme-bozuklugu',
    enSlug: 'eating-disorders',
    aliases: ['yeme-bozuklugu', 'eating_disorders', 'eating-disorders', 'yeme_bozukluklari', 'anoreksiya', 'bulimiya'],
    trName: 'Yeme Bozuklukları',
    trSeoTitle: 'Yeme Bozuklukları (Anoreksiya, Bulimiya, Tıkınırcasına Yeme) | TRPsikiyatri',
    trSeoDesc:
      'Anoreksiya nervoza, bulimiya nervoza ve tıkınırcasına yeme bozukluğu: tıbbi riskler, belirtiler ve multidisipliner tedavi.',
    trKeywords: ['yeme bozuklukları nedir', 'anoreksiya nervoza', 'bulimiya nervoza', 'yeme bozukluğu tedavisi'],
    enKeywords: ['eating disorders guide', 'anorexia nervosa signs', 'bulimia nervosa treatment'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'burnout',
    trSlug: 'tukenmislik',
    enSlug: 'burnout',
    aliases: ['tukenmislik', 'burnout', 'tukenmislik-sendromu'],
    trName: 'Tükenmişlik (Burnout) — ICD-11 Mesleki Fenomen',
    trSeoTitle: 'Tükenmişlik (Burnout) Nedir? ICD-11 Mesleki Fenomen & Ayırıcı Tanı | TRPsikiyatri',
    trSeoDesc:
      'ICD-11’de kronik iş yeri stresiyle ilişkili mesleki fenomen olarak tanımlanan tükenmişlik ile depresyon ve anksiyete ayırıcı tanısı.',
    trKeywords: ['tükenmişlik sendromu nedir', 'ICD-11 burnout', 'tükenmişlik depresyon farkı', 'iş stresi tükenmişlik'],
    enKeywords: ['burnout syndrome ICD-11', 'burnout vs depression', 'occupational stress recovery'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'addiction',
    trSlug: 'bagimlilik',
    enSlug: 'addiction',
    aliases: ['bagimlilik', 'addiction', 'alkol-bagimliligi'],
    trName: 'Alkol ve Madde Bağımlılığı',
    trSeoTitle: 'Alkol ve Madde Bağımlılığı Nedir? Tedavi ve Destek (115 YEDAM) | TRPsikiyatri',
    trSeoDesc:
      'Bağımlılık nörobiyolojisi, yoksunluk güvenliği, tıbbi tedavi seçenekleri ve Türkiye ücretsiz destek kaynakları.',
    trKeywords: ['alkol bağımlılığı tedavisi', 'madde bağımlılığı', 'yoksunluk belirtileri', '115 YEDAM destek'],
    enKeywords: ['alcohol use disorder guide', 'substance addiction treatment', 'withdrawal medical safety'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },
  {
    key: 'grief',
    trSlug: 'yas',
    enSlug: 'grief',
    aliases: ['yas', 'grief', 'komplike-yas', 'uzamis-yas', 'prolonged_grief'],
    trName: 'Uzamış Yas Bozukluğu ve Yas Süreci',
    trSeoTitle: 'Yas Süreci ve Uzamış Yas Bozukluğu (DSM-5-TR / ICD-11) Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Normal yas ile uzamış yas bozukluğu arasındaki farklar, DSM-5-TR/ICD-11 zaman çerçeveleri ve yas odaklı psikoterapi yaklaşımları.',
    trKeywords: ['uzamış yas bozukluğu', 'yas süreci evreleri', 'yas ve depresyon farkı', 'yas terapisi'],
    enKeywords: ['prolonged grief disorder', 'grief vs depression', 'DSM-5-TR prolonged grief'],
    contentStatusTr: 'complete',
    contentStatusEn: 'complete',
    clinicalReviewStatus: 'reviewed'
  },

  // -------------------------------------------------------------------------
  // 15 Populated Draft Guides (TR complete; EN partial; pending clinical review)
  // -------------------------------------------------------------------------
  {
    key: 'borderline',
    trSlug: 'borderline',
    enSlug: 'borderline',
    aliases: ['borderline', 'sinir-kisilik'],
    trName: 'Borderline Kişilik Bozukluğu',
    trSeoTitle: 'Borderline Kişilik Bozukluğu Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Borderline kişilik bozukluğu, duyguların düzenlenmesi, kendilik algısı ve kişilerarası ilişkilerde süreğen güçlüklerle karakterize bir ruhsal bozukluktur. Uygun psikoterapiyle belirtiler ve işlevsellik önemli ölçüde düzelebilir.',
    trKeywords: ['borderline nedir', 'borderline belirtileri', 'sınırda kişilik bozukluğu', 'bipolar borderline farkı', 'terk edilme korkusu'],
    enKeywords: ['borderline personality disorder', 'BPD symptoms', 'BPD vs bipolar', 'emotional dysregulation'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'specific_phobia',
    trSlug: 'ozgul-fobi',
    enSlug: 'specific-phobia',
    aliases: ['ozgul-fobi', 'specific_phobia', 'specific-phobia'],
    trName: 'Özgül Fobi',
    trSeoTitle: 'Özgül Fobi Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Özgül fobi, belirli bir nesne veya durum karşısında gerçek tehlikeyle orantısız korku yaşanmasıdır. Hayvanlar, yükseklik, uçak yolculuğu, enjeksiyonlar ve kapalı alanlar sık görülen örneklerdir.',
    trKeywords: ['fobi nedir', 'özgül fobi', 'uçak korkusu', 'yükseklik korkusu', 'iğne korkusu', 'klostrofobi'],
    enKeywords: ['specific phobia', 'fear of flying', 'fear of heights', 'exposure therapy'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'agoraphobia',
    trSlug: 'agorafobi',
    enSlug: 'agoraphobia',
    aliases: ['agorafobi', 'agoraphobia'],
    trName: 'Agorafobi',
    trSeoTitle: 'Agorafobi Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Agorafobi, kaçmanın zor olacağı veya ihtiyaç duyulduğunda yardım alınamayacağı düşünülen ortamlara yönelik yoğun korkudur.',
    trKeywords: ['agorafobi nedir', 'evden çıkma korkusu', 'kalabalık korkusu', 'agorafobi panik atak farkı'],
    enKeywords: ['agoraphobia symptoms', 'fear of leaving home', 'agoraphobia treatment'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'postpartum',
    trSlug: 'dogum-sonrasi',
    enSlug: 'postpartum',
    aliases: ['dogum-sonrasi', 'postpartum'],
    trName: 'Doğum Sonrası Depresyon',
    trSeoTitle: 'Doğum Sonrası Depresyon Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Doğum sonrası depresyon, doğumdan sonraki dönemde gelişebilen ve kişinin duygudurumunu, günlük işlevlerini ve yaşam kalitesini etkileyen depresif bir tablodur.',
    trKeywords: ['doğum sonrası depresyon', 'lohusa depresyonu', 'postpartum depresyon belirtileri', 'emzirme ve depresyon'],
    enKeywords: ['postpartum depression', 'postnatal depression', 'PPD symptoms', 'breastfeeding and depression'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'pmdd',
    trSlug: 'pmdb',
    enSlug: 'pmdd',
    aliases: ['pmdb', 'pmdd'],
    trName: 'Premenstrüel Disforik Bozukluk (PMDB)',
    trSeoTitle: 'Premenstrüel Disforik Bozukluk (PMDB) Nedir? | TRPsikiyatri',
    trSeoDesc:
      'PMDB, adet döngüsünün adet öncesi döneminde belirgin duygusal ve fiziksel belirtiler oluşturan, günlük yaşamı ve ilişkileri etkileyebilen bir bozukluktur.',
    trKeywords: ['PMDD', 'PMDB', 'PMS', 'adet öncesi depresyon', 'adet öncesi sinirlilik', 'PMS PMDD farkı'],
    enKeywords: ['PMDD symptoms', 'PMS vs PMDD', 'premenstrual depression', 'PMDD treatment'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'dissociative',
    trSlug: 'dissosiyatif',
    enSlug: 'dissociative',
    aliases: ['dissosiyatif', 'dissociative'],
    trName: 'Dissosiyatif Bozukluklar',
    trSeoTitle: 'Dissosiyatif Bozukluklar Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Dissosiyasyon; bilinç, bellek, kimlik, algı ve kendilik deneyimi arasındaki bütünleşmenin geçici veya süreğen biçimde bozulmasıdır.',
    trKeywords: ['dissosiyasyon nedir', 'kendime yabancılaşıyorum', 'depersonalizasyon', 'derealizasyon', 'dissosiyatif amnezi'],
    enKeywords: ['dissociation symptoms', 'depersonalisation', 'derealisation', 'dissociative disorders'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'bdd',
    trSlug: 'beden-dismorfik',
    enSlug: 'bdd',
    aliases: ['beden-dismorfik', 'bdd'],
    trName: 'Beden Dismorfik Bozukluğu',
    trSeoTitle: 'Beden Dismorfik Bozukluğu Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Beden dismorfik bozukluğu, başkaları tarafından fark edilmeyen veya hafif görülen fiziksel özelliklerle yoğun ve sıkıntı verici biçimde uğraşılmasıdır.',
    trKeywords: ['beden dismorfik bozukluğu', 'beden algısı bozukluğu', 'dismorfofobi', 'görünüş takıntısı'],
    enKeywords: ['body dysmorphic disorder', 'BDD symptoms', 'appearance obsession', 'dysmorphophobia'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'trichotillomania',
    trSlug: 'trikotillomani',
    enSlug: 'trichotillomania',
    aliases: ['trikotillomani', 'trichotillomania'],
    trName: 'Trikotillomani (Saç Yolma Bozukluğu)',
    trSeoTitle: 'Trikotillomani (Saç Yolma Bozukluğu) Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Trikotillomani, saçların veya vücuttaki diğer kılların tekrarlayıcı biçimde yolunması ve bu davranışı durdurmakta güçlük yaşanmasıdır.',
    trKeywords: ['saç yolma hastalığı', 'trikotillomani nedir', 'kaş yolma', 'kirpik yolma'],
    enKeywords: ['trichotillomania', 'hair pulling disorder', 'eyebrow pulling', 'habit reversal training'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'dementia',
    trSlug: 'demans',
    enSlug: 'dementia',
    aliases: ['demans', 'dementia'],
    trName: 'Demans',
    trSeoTitle: 'Demans Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Demans, bilişsel işlevlerde önceki düzeye göre gelişen ve bağımsız günlük yaşamı etkileyen gerilemeyi tanımlayan bir klinik sendromdur.',
    trKeywords: ['demans nedir', 'Alzheimer belirtileri', 'unutkanlık', 'demans Alzheimer farkı', 'erken demans'],
    enKeywords: ['dementia symptoms', 'Alzheimer’s disease', 'dementia vs Alzheimer’s', 'cognitive decline'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'autism',
    trSlug: 'otizm',
    enSlug: 'autism',
    aliases: ['otizm', 'autism'],
    trName: 'Otizm Spektrum Bozukluğu',
    trSeoTitle: 'Otizm Spektrum Bozukluğu Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Otizm, sosyal iletişim ve etkileşim özellikleriyle, sınırlı veya tekrarlayıcı davranış ve ilgi örüntüleriyle karakterize nörogelişimsel bir durumdur.',
    trKeywords: ['otizm belirtileri', 'otizm nedir', 'yetişkin otizm', 'erken otizm belirtileri', 'otizm DEHB farkı'],
    enKeywords: ['autism symptoms', 'adult autism', 'autism in women', 'autism assessment', 'autism spectrum disorder'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'childhood_adhd',
    trSlug: 'cocuk-dehb',
    enSlug: 'childhood-adhd',
    aliases: ['cocuk-dehb', 'childhood_adhd', 'childhood-adhd'],
    trName: 'Çocuklarda DEHB',
    trSeoTitle: 'Çocuklarda DEHB Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Dikkat eksikliği ve hiperaktivite bozukluğu, gelişim düzeyiyle uyumsuz dikkat, hareketlilik veya dürtü kontrolü güçlükleriyle karakterize nörogelişimsel bir bozukluktur.',
    trKeywords: ['çocuklarda DEHB', 'dikkat eksikliği belirtileri', 'hiperaktivite', 'çocuk DEHB tedavisi'],
    enKeywords: ['ADHD in children', 'childhood ADHD symptoms', 'hyperactivity', 'pediatric ADHD'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'tourette_tic',
    trSlug: 'tourette-tik',
    enSlug: 'tourette-tic',
    aliases: ['tourette-tik', 'tourette_tic', 'tourette-tic'],
    trName: 'Tourette Sendromu ve Tik Bozuklukları',
    trSeoTitle: 'Tourette Sendromu ve Tik Bozuklukları | TRPsikiyatri',
    trSeoDesc:
      'Tikler, ani, tekrarlayıcı motor hareketler veya seslerdir. Tourette sendromunda çocukluk döneminde başlayan motor ve vokal tiklerin bir yıldan uzun süreli öyküsü bulunur.',
    trKeywords: ['Tourette sendromu', 'tik bozukluğu', 'çocuklarda tik', 'göz kırpma tiki', 'istemsiz hareketler'],
    enKeywords: ['Tourette syndrome', 'motor tics', 'vocal tics', 'tic disorders', 'CBIT'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'excoriation',
    trSlug: 'deri-yolma',
    enSlug: 'excoriation',
    aliases: ['deri-yolma', 'excoriation'],
    trName: 'Deri Yolma Bozukluğu',
    trSeoTitle: 'Deri Yolma Bozukluğu Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Ekskoriyasyon bozukluğu, kişinin cildini tekrarlayıcı biçimde yolması sonucunda lezyonların oluşması ve davranışı kontrol etmekte zorlanmasıdır.',
    trKeywords: ['deri yolma hastalığı', 'dermatillomani', 'ekskoriyasyon', 'sürekli cilt yolma'],
    enKeywords: ['skin picking disorder', 'dermatillomania', 'excoriation disorder'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'binge_eating',
    trSlug: 'tikinircasina-yeme',
    enSlug: 'binge-eating',
    aliases: ['tikinircasina-yeme', 'binge_eating', 'binge-eating'],
    trName: 'Tıkınırcasına Yeme Bozukluğu',
    trSeoTitle: 'Tıkınırcasına Yeme Bozukluğu Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Tıkınırcasına yeme bozukluğu, tekrarlayan aşırı yeme atakları sırasında kontrol kaybı yaşanması ve bunun belirgin sıkıntıya neden olmasıyla karakterizedir.',
    trKeywords: ['tıkınırcasına yeme', 'binge eating', 'yeme atakları', 'yeme kontrolü kaybı'],
    enKeywords: ['binge eating disorder', 'BED symptoms', 'loss of control eating', 'binge eating vs bulimia'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  },
  {
    key: 'postpartum_psychosis',
    trSlug: 'postpartum-psikoz',
    enSlug: 'postpartum-psychosis',
    aliases: ['postpartum-psikoz', 'postpartum_psychosis', 'postpartum-psychosis'],
    trName: 'Postpartum Psikoz',
    trSeoTitle: 'Postpartum Psikoz Nedir? | TRPsikiyatri',
    trSeoDesc:
      'Postpartum psikoz, doğum sonrasında çoğunlukla ilk haftalarda ortaya çıkan ağır bir psikiyatrik acildir. Hızlı değerlendirme ve tedavi gerektirir.',
    trKeywords: ['postpartum psikoz', 'lohusa psikozu', 'doğum sonrası psikoz', 'postpartum depresyon psikoz farkı'],
    enKeywords: ['postpartum psychosis', 'postnatal psychosis', 'postpartum mania', 'psychiatric emergency'],
    contentStatusTr: 'complete',
    contentStatusEn: 'partial',
    clinicalReviewStatus: 'pending_review',
    exclusionReason: 'editorial_draft_pending_clinical_review_and_full_en_expansion'
  }
];

export const PATIENT_GUIDE_REGISTRY: PatientGuideRegistryItem[] = RAW_PATIENT_GUIDES.map((def) => {
  const isIndexable =
    def.contentStatusTr === 'complete' &&
    def.contentStatusEn === 'complete' &&
    def.clinicalReviewStatus === 'reviewed';

  const aliases = Array.from(
    new Set([def.key, def.trSlug, def.enSlug, ...(def.aliases || [])].map((s) => s.toLowerCase()))
  );

  return {
    key: def.key,
    enGuideKey: def.enGuideKey || def.key,
    trSlug: def.trSlug,
    enSlug: def.enSlug,
    aliases,
    trName: def.trName,
    trSeoTitle: def.trSeoTitle,
    trSeoDesc: def.trSeoDesc,
    trKeywords: def.trKeywords,
    enKeywords: def.enKeywords,
    contentStatusTr: def.contentStatusTr,
    contentStatusEn: def.contentStatusEn,
    clinicalReviewStatus: def.clinicalReviewStatus,
    isIndexable,
    publicationStatus: isIndexable ? 'published_indexable' : 'editorial_draft_noindex',
    ...(isIndexable
      ? {}
      : {
          exclusionReason:
            def.exclusionReason ||
            (def.clinicalReviewStatus !== 'reviewed'
              ? 'pending_clinical_review'
              : 'incomplete_bilingual_content')
        })
  };
});

export const INDEXABLE_PATIENT_GUIDES: PatientGuideRegistryItem[] = PATIENT_GUIDE_REGISTRY.filter(
  (g) => g.isIndexable
);

export const DRAFT_PATIENT_GUIDES: PatientGuideRegistryItem[] = PATIENT_GUIDE_REGISTRY.filter(
  (g) => !g.isIndexable
);

const GUIDE_BY_ALIAS: Map<string, PatientGuideRegistryItem> = (() => {
  const map = new Map<string, PatientGuideRegistryItem>();
  for (const g of PATIENT_GUIDE_REGISTRY) {
    for (const alias of g.aliases) {
      map.set(alias, g);
    }
  }
  return map;
})();

export function findPatientGuideBySlugOrKey(rawSlugOrKey: string | undefined): PatientGuideRegistryItem | undefined {
  if (!rawSlugOrKey) return undefined;
  return GUIDE_BY_ALIAS.get(rawSlugOrKey.trim().toLowerCase());
}

export function isDraftPatientGuideTarget(rawSlugOrKey: string | undefined): boolean {
  const found = findPatientGuideBySlugOrKey(rawSlugOrKey);
  return Boolean(found && !found.isIndexable);
}

export function getCanonicalPatientGuideSlug(rawSlugOrKey: string, lang: AppLanguage): string {
  const found = findPatientGuideBySlugOrKey(rawSlugOrKey);
  if (!found) return rawSlugOrKey;
  return lang === 'en' ? found.enSlug : found.trSlug;
}

// Derived backward-compatible constants for consumers
export const ACTIVE_PATIENT_CONDITION_PAIRS_FROM_REGISTRY = INDEXABLE_PATIENT_GUIDES.map((g) => ({
  tr: g.trSlug,
  en: g.enSlug,
  guideKey: g.enGuideKey
}));

export const DRAFT_PATIENT_CONDITION_KEYS_FROM_REGISTRY = new Set<string>(
  DRAFT_PATIENT_GUIDES.flatMap((g) => g.aliases)
);
