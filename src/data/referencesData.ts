import { AcademicReference } from '../types';

export const ACADEMIC_REFERENCES_DATA: AcademicReference[] = [
  {
    id: 'maudsley',
    title: 'The Maudsley Prescribing Guidelines in Psychiatry (14th Edition)',
    authors: 'David M. Taylor, Thomas R. E. Barnes, Allan H. Young',
    journalOrPublisher: 'Wiley-Blackwell, Oxford',
    year: 2021,
    category: 'Kılavuz',
    summary: 'Dünya çapında psikiyatristlerin klinik pratikte ilaç seçimi, eşdeğer dozlar, yan etki yönetimi, laboratuvar izlemi ve ilaç etkileşimlerinde başvurduğu önde gelen kanıta dayalı reçeteleme rehberidir.',
    doiOrLink: 'https://www.wiley.com/en-us/The+Maudsley+Prescribing+Guidelines+in+Psychiatry',
    relevance: 'Klozapin ANC protokolü, Lityum yönetimi, QTc aralıkları, antipsikotik eşdeğerlikleri ve ilaç değişim algoritmaları.'
  },
  {
    id: 'stahl',
    title: 'Stahl\'s Essential Psychopharmacology: Neuroscientific Basis and Practical Applications (5th Edition)',
    authors: 'Stephen M. Stahl',
    journalOrPublisher: 'Cambridge University Press, Cambridge',
    year: 2021,
    category: 'Temel Kitap',
    summary: 'Psikotrop ilaçların etki mekanizmaları, sinaptik iletim, nörotransmiter devreleri, reseptör bağlanma afiniteleri ve farmakodinamik ilkelerin küresel başucu kaynağıdır.',
    doiOrLink: 'https://www.cambridge.org/stahl',
    relevance: 'İlaç etki mekanizmaları, reseptör profilleri ve klinik farmakoloji temeli.'
  },
  {
    id: 'kaplan_sadock',
    title: 'Kaplan & Sadock\'s Comprehensive Textbook of Psychiatry (10th Edition)',
    authors: 'Benjamin J. Sadock, Virginia A. Sadock, Pedro Ruiz',
    journalOrPublisher: 'Wolters Kluwer / Lippincott Williams & Wilkins, Philadelphia',
    year: 2017,
    category: 'Temel Kitap',
    summary: 'Dünya psikiyatri eğitiminin ve klinik uygulamasının en kapsamlı, iki ciltlik temel başvuru ansiklopedisidir. Tüm klinik tabloların etiyolojisi, epidemiyolojisi, fenomenolojisi, ayırıcı tanısı ve tedavi protokollerini ayrıntılı olarak sunar.',
    doiOrLink: 'https://shop.lww.com/Kaplan-and-Sadock-s-Comprehensive-Textbook-of-Psychiatry/p/9781451100471',
    relevance: 'Etiyoloji, klinik tanı ölçütleri, ayırıcı tanı ve biyopsikososyal yaklaşımların ana referansı.'
  },
  {
    id: 'oxford_psychiatry',
    title: 'New Oxford Textbook of Psychiatry (3rd Edition)',
    authors: 'John R. Geddes, Nancy C. Andreasen, Guy M. Goodwin',
    journalOrPublisher: 'Oxford University Press, Oxford',
    year: 2020,
    category: 'Temel Kitap',
    summary: 'Uluslararası saygınlığa sahip, kanıta dayalı tıp prensipleri ve modern nörobiyolojik temeller üzerine yapılandırılmış en üst düzey akademik psikiyatri ders kitabıdır.',
    doiOrLink: 'https://global.oup.com/academic/product/new-oxford-textbook-of-psychiatry-9780198713005',
    relevance: 'Kanıta dayalı klinik değerlendirme, kognitif işlevler ve küresel psikiyatri standartları.'
  },
  {
    id: 'dsm5tr',
    title: 'Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, Text Revision (DSM-5-TR)',
    authors: 'American Psychiatric Association (APA)',
    journalOrPublisher: 'American Psychiatric Association Publishing, Washington, DC',
    year: 2022,
    category: 'Temel Kitap',
    summary: 'Psikiyatrik tanıların uluslararası standart tanı ölçütleri, prevalans, ayırıcı tanı ve kodlama rehberidir. DSM-5-TR, 70\'ten fazla bozukluk için metin güncellemeleri ve yeni Uzamış Yas Bozukluğu tanısını içerir.',
    doiOrLink: 'https://doi.org/10.1176/appi.books.9780890425787',
    relevance: 'Tüm tanı kriterleri, alt tipler, süre şartları ve ayırıcı tanı maddelerinin birincil kaynağı.'
  },
  {
    id: 'who_icd11',
    title: 'WHO ICD-11 Clinical Descriptions and Diagnostic Requirements for Mental, Behavioural or Neurodevelopmental Disorders & mhGAP Guidelines',
    authors: 'World Health Organization (WHO / Dünya Sağlık Örgütü)',
    journalOrPublisher: 'World Health Organization, Geneva',
    year: 2022,
    category: 'Kılavuz',
    summary: 'Dünya Sağlık Örgütü\'nün küresel hastalık sınıflandırması ve birinci/ikinci basamak ruh sağlığı klinik uygulama kılavuzu. Küresel yeti yitimi ve hastalık yükü analizlerinin temelidir.',
    doiOrLink: 'https://icd.who.int/en',
    relevance: 'Küresel tanı ölçütleri, epidemiyoloji, birinci basamak ve toplum ruh sağlığı ilkeleri.'
  },
  {
    id: 'tpd_guidelines',
    title: 'Türkiye Psikiyatri Derneği (TPD) Klinik Uygulama ve Tedavi Kılavuzları',
    authors: 'Türkiye Psikiyatri Derneği Bilimsel Çalışma Birimleri',
    journalOrPublisher: 'TPD Yayınları, Ankara',
    year: 2023,
    category: 'Kılavuz',
    summary: 'Depresyon, bipolar bozukluk, şizofreni, anksiyete, alkol-madde ve acil psikiyatri alanlarında Türkiye koşullarına ve kanıta dayalı uluslararası literatüre uygun klinik konsensüs rehberleri.',
    doiOrLink: 'https://www.psikiyatri.org.tr',
    relevance: 'Ulusal tedavi basamakları, yasal mevzuat, koruyucu faz süreleri ve klinik etik ilkeler.'
  },
  {
    id: 'canmat_mdd',
    title: 'Canadian Network for Mood and Anxiety Treatments (CANMAT) 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder in Adults',
    authors: 'Lam RW, Kennedy SH, Adams C, et al.',
    journalOrPublisher: 'The Canadian Journal of Psychiatry (2024; 2016 kılavuzunun güncellemesi)',
    year: 2024,
    category: 'Kılavuz',
    summary: 'Major depresif bozukluğun akut, sürdürüm ve tedaviye dirençli evrelerinde psikoterapi, farmakoterapi (SSRI/SNRI/Vortioksetin/Bupropion), augmentasyon (Aripiprazol, Brekspiprazol, Ketiapin, Lityum) ve nörostimülasyon (rTMS, EKT) basamaklarını günceller.',
    doiOrLink: 'https://doi.org/10.1177/07067437241245384',
    relevance: 'Depresyonda güncel 1. ve 2. basamak farmakoterapi, güçlendirme ve direnç algoritmaları (Can J Psychiatry 2024;69(9):641-687; önceki 2016 basımı DOI: 10.1177/0706743716659418).'
  },
  {
    id: 'canmat_isbd_bipolar',
    title: 'CANMAT and ISBD Guidelines for the Management of Patients with Bipolar Disorder',
    authors: 'Yatham LN, Kennedy SH, Parikh SV, et al.',
    journalOrPublisher: 'Bipolar Disorders, 20(2), 97-170',
    year: 2018,
    category: 'Kılavuz',
    summary: 'Bipolar I ve II bozukluğun akut mani, akut depresyon ve idame evreleri için birinci, ikinci ve üçüncü basamak farmakoterapi önerileri.',
    doiOrLink: 'https://doi.org/10.1111/bdi.12609',
    relevance: 'Bipolar bozuklukta Lityum, Valproat, Ketiapin ve atipik antipsikotik basamakları.'
  },
  {
    id: 'nice_ng222',
    title: 'NICE Guideline NG222: Depression in Adults: Treatment and Management',
    authors: 'National Institute for Health and Care Excellence (NICE)',
    journalOrPublisher: 'NICE, London',
    year: 2022,
    category: 'Kılavuz',
    summary: 'Yalnızca erişkinler (≥18 yaş) için depresyon tanı ve tedavisini kapsar; daha hafif depresyonda ilaç dışı yaklaşımları önceler, antidepresanların kademeli kesilmesi ve nüks önleme ilkelerini tanımlar (gençler için ayrı NG134 uygulanır).',
    doiOrLink: 'https://www.nice.org.uk/guidance/ng222',
    relevance: 'Erişkin depresyonunda basamaklı bakım ve antidepresan kesim güvenliği.'
  },
  {
    id: 'nice_ng225',
    title: 'NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence',
    authors: 'National Institute for Health and Care Excellence (NICE)',
    journalOrPublisher: 'NICE, London',
    year: 2022,
    category: 'Kılavuz',
    summary: 'Kendine zarar verme ve özkıyım krizi değerlendirmesinde risk tahmin araçlarının veya sayısal skorların tek başına yatış/taburculuk veya özkıyımı öngörme kararında KULLANILMAMASINI, bunun yerine bireysel psikososyal değerlendirme ve güvenlik planlaması yapılmasını şart koşar.',
    doiOrLink: 'https://www.nice.org.uk/guidance/ng225',
    relevance: 'İntihar/kendine zarar krizinde güvenli triyaj ve skor-tabanlı kararların sınırlandırılması.'
  },
  {
    id: 'extrip_lithium',
    title: 'Extracorporeal Treatment for Lithium Poisoning: Systematic Review and Recommendations (EXTRIP Workgroup)',
    authors: 'Decker BS, Goldfarb DS, Dargan PI, et al.',
    journalOrPublisher: 'Clinical Journal of the American Society of Nephrology (EXTRIP Consensus)',
    year: 2015,
    category: 'Kılavuz',
    summary: 'Lityum toksisitesinde hemodiyaliz/ekstrakorporeal tedavi endikasyonlarını netleştirir: böbrek yetmezliği ile birlikte >4.0 mEq/L veya düzeyden bağımsız olarak bilinç azalması/nöbet/hayatı tehdit eden aritmi varlığında diyaliz önerilir; >5.0 mEq/L, belirgin konfüzyon veya >36 saatte <1.0 mEq/L bekleniyorsa öneri olarak sunulur.',
    doiOrLink: 'https://www.extrip-workgroup.org/lithium',
    relevance: 'Acil lityum zehirlenmesi ve ekstrakorporeal tedavi karar eşikleri.'
  },
  {
    id: 'asam_bzd_tapering',
    title: 'Joint Clinical Practice Guideline on Benzodiazepine Tapering: Considerations When Benzodiazepine Risks Outweigh Benefits',
    authors: 'American Society of Addiction Medicine (ASAM) & Multi-Society Workgroup',
    journalOrPublisher: 'ASAM Clinical Practice Guidelines',
    year: 2025,
    category: 'Kılavuz',
    summary: 'Uzun süreli benzodiazepin kullanımında yarar-risk dengesi bozulduğunda ani kesmeden kaçınmayı, hasta işbirliği ile çok haftalı-aylı kademeli doz azaltımını (genellikle her 2-4 haftada %5-%10) ve yoksunluk/bipolar/gebelik risk yönetimini tanımlar.',
    doiOrLink: 'https://www.asam.org/quality-care/clinical-guidelines/benzodiazepine-tapering',
    relevance: 'Benzodiazepin bağımlılığı ve güvenli kademeli azaltım protokolleri.'
  },
  {
    id: 'fda_clozapine_2025',
    title: 'FDA Drug Safety Information on Clozapine (Feb 24 Enforcement Pause & June 13, 2025 REMS Removal)',
    authors: 'U.S. Food and Drug Administration (FDA)',
    journalOrPublisher: 'FDA Center for Drug Evaluation and Research (February 24 & June 13, 2025 Updates)',
    year: 2025,
    category: 'Kılavuz',
    summary: 'FDA 24 Şubat 2025\'te Clozapine REMS yaptırımını durdurmuş ve 13 Haziran 2025 itibarıyla merkezi Clozapine REMS programını resmen kaldırmış; ancak ciddi nötropeni/agranülositoz kutu uyarısı ile düzenli ANC izleminin klinik gerekliliğini korumuştur.',
    doiOrLink: 'https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/information-clozapine',
    relevance: 'Klozapin hematolojik izlem rejimi, kesinti sonrası re-titrasyon ve ABD vs EMA/TİTCK bölgesel farkları.'
  },
  {
    id: 'bap_catatonia_2023',
    title: 'Evidence-based Consensus Guidelines for the Management of Catatonia (BAP)',
    authors: 'Rogers JP, Oldham MA, Fricchione G, et al.',
    journalOrPublisher: 'Journal of Psychopharmacology (British Association for Psychopharmacology)',
    year: 2023,
    category: 'Kılavuz',
    summary: 'Katatoni tanı ve yönetiminde lorazepam testinin destekleyici olduğunu (yanıtsızlığın katatoniyi veya altta yatan otoimmün/nörolojik nedenleri dışlamadığını), malign katatoni/NMS ve anti-NMDAR ensefaliti ayırımını ve EKT zamanlamasını ortaya koyar.',
    doiOrLink: 'https://www.bap.org.uk/guidelines',
    relevance: 'Acil katatoni, malign katatoni ve otoimmün ensefalit ayırıcı tanısı.'
  },
  {
    id: 'acog_perinatal_2023',
    title: 'ACOG Clinical Practice Guideline No. 5: Treatment and Management of Mental Health Conditions During Pregnancy and Postpartum',
    authors: 'American College of Obstetricians and Gynecologists (ACOG)',
    journalOrPublisher: 'Obstetrics & Gynecology',
    year: 2023,
    category: 'Kılavuz',
    summary: 'Gebelik ve postpartum dönemde depresyon, anksiyete, bipolar bozukluk ve psikozun tarama, psikoterapi ve psikofarmakoloji yönetimini kanıta dayalı olarak sunar; eski FDA harf kategorileri yerine bireysel yarar-risk değerlendirmesi esas alınır.',
    doiOrLink: 'https://www.acog.org/clinical',
    relevance: 'Perinatal psikofarmakoloji, gebelik ve postpartum psikiyatrik aciller.'
  },
  {
    id: 'nih_lactmed',
    title: 'Drugs and Lactation Database (LactMed®)',
    authors: 'National Institute of Child Health and Human Development / National Library of Medicine (NIH)',
    journalOrPublisher: 'NCBI Bookshelf, Bethesda, MD',
    year: 2024,
    category: 'Kılavuz',
    summary: 'Emzirme döneminde psikotrop ilaçların anne sütüne geçiş oranları (RID), bebek serum düzeyleri ve klinik izlem önerileri için sürekli güncellenen ücretsiz referans veritabanıdır.',
    doiOrLink: 'https://www.ncbi.nlm.nih.gov/books/NBK501922/',
    relevance: 'Laktasyonda ilaç seçimi (ör. Sertralin, Lityum, Lamotrijin, Klozapin izlemi).'
  },
  {
    id: 'stard_trial',
    title: 'Sequenced Treatment Alternatives to Relieve Depression (STAR*D) Study',
    authors: 'Rush AJ, Trivedi MH, Wisniewski SR, et al.',
    journalOrPublisher: 'American Journal of Psychiatry & NEJM',
    year: 2006,
    category: 'Dönüm Noktası Klinik Çalışma (RCT)',
    summary: 'Majör depresyonda ardışık tedavi adımlarını inceleyen büyük ölçekli pratik klinik çalışma. 2-4. basamaklarda sertralin, bupropion, venlafaksin, buspiron, lityum, T3, mirtazapin ve tranilsipromin karşılaştırılmıştır (not: aripiprazol STAR*D kollarında yer almamıştır).',
    doiOrLink: 'https://doi.org/10.1176/ajp.2006.163.11.1905',
    relevance: 'Antidepresan tedavi basamakları ve ardışık strateji verileri.'
  },
  {
    id: 'catie_trial',
    title: 'Effectiveness of Antipsychotic Drugs in Patients with Chronic Schizophrenia (CATIE Trial)',
    authors: 'Lieberman JA, Stroup TS, McEvoy JP, et al.',
    journalOrPublisher: 'New England Journal of Medicine, 353(12), 1209-1223',
    year: 2005,
    category: 'Dönüm Noktası Klinik Çalışma (RCT)',
    summary: 'Tipik (Perfenazin) ve atipik (Olanzapin, Ketiapin, Risperidon, Ziprasidon) antipsikotiklerin etkinlik, devamlılık ve metabolik yan etki profillerini karşılaştıran bağımsız dönüm noktası çalışması.',
    doiOrLink: 'https://doi.org/10.1056/NEJMoa051688',
    relevance: 'Antipsikotik ilaçların etkinlik ve metabolik bırakma oranları.'
  },
  {
    id: 'balance_trial',
    title: 'Lithium plus valproate combination therapy versus monotherapy for relapse prevention in bipolar I (BALANCE)',
    authors: 'Geddes JR, Goodwin GM, Rendell J, et al.',
    journalOrPublisher: 'The Lancet, 375(9712), 385-395',
    year: 2010,
    category: 'Dönüm Noktası Klinik Çalışma (RCT)',
    summary: 'Bipolar I bozukluk idame tedavisinde Lityum monoterapisinin Valproat monoterapisinden relapsı önlemede üstün olduğunu ve kombinasyon tedavisinin daha da etkili olduğunu gösteren dönüm noktası RKÇ.',
    doiOrLink: 'https://doi.org/10.1016/S0140-6736(09)61828-6',
    relevance: 'Bipolar idame tedavisinde Lityumun yeri.'
  },
  {
    id: 'aasm_rls_2025',
    title: 'Treatment of Restless Legs Syndrome and Periodic Limb Movement Disorder in Adults and Children: An American Academy of Sleep Medicine Clinical Practice Guideline',
    authors: 'Winkelman JW, Berkowski JA, DelRosso LM, et al.',
    journalOrPublisher: 'Journal of Clinical Sleep Medicine, 21(1), 137-152',
    year: 2025,
    category: 'Kılavuz',
    summary: 'Huzursuz Bacak Sendromunda (HBS) dopamin agonistlerini augmentasyon riski nedeniyle standart ilk basamaktan çıkarır; alfa-2-delta ligandlarını (gabapentin, enakarbil, pregabalin) güçlü ilk basamak önerir ve açlık serum ferritin (≤75 ng/mL veya TSAT <%20 oral/IV demir; 75-100 ng/mL YALNIZCA IV demir) kurallarını tanımlar.',
    doiOrLink: 'https://doi.org/10.5664/jcsm.11390',
    relevance: 'Huzursuz Bacak Sendromu demir eşikleri (ferritin/TSAT) ve güncel ilk basamak farmakoterapi.'
  },
  {
    id: 'acog_pmdd_2023',
    title: 'ACOG Clinical Practice Guideline No. 7: Management of Premenstrual Disorders',
    authors: 'American College of Obstetricians and Gynecologists (ACOG)',
    journalOrPublisher: 'Obstetrics & Gynecology, 142(6), 1516-1533',
    year: 2023,
    category: 'Kılavuz',
    summary: 'Premenstrüel Disforik Bozukluk (PMDB) tanısı için en az 2 siklus prospektif günlük semptom kaydını vurgular; sürekli veya luteal faz SSRI tedavisi ile drospirenon içeren kombine oral kontraseptifler ve BDT için kanıta dayalı öneri derecelerini sunar.',
    doiOrLink: 'https://doi.org/10.1097/AOG.0000000000005426',
    relevance: 'PMDB tanısal doğrulama, luteal/sürekli SSRI ve hormonal tedavi kanıtları.'
  },
  {
    id: 'maudsley_deprescribing_2024',
    title: 'The Maudsley Deprescribing Guidelines: Antidepressants, Benzodiazepines, Gabapentinoids and Z-drugs',
    authors: 'Mark Horowitz, David M. Taylor',
    journalOrPublisher: 'Wiley-Blackwell, Oxford',
    year: 2024,
    category: 'Kılavuz',
    summary: 'Antidepresan, benzodiazepin, gabapentinoid ve Z-ilaçlarının kesilmesinde hiperbolik reseptör doluluğu eğrilerine dayalı orantılı doz azaltım protokollerini ve kesilme-relaps ayrımını sunar.',
    doiOrLink: 'https://www.wiley.com/en-us/The+Maudsley+Deprescribing+Guidelines%3A+Antidepressants%2C+Benzodiazepines%2C+Gabapentinoids+and+Z-drugs-p-9781119823025',
    relevance: 'Hiperbolik antidepresan azaltımı ve güvenli deprescribing algoritmaları.'
  },
  {
    id: 'ema_mhra_valproate_2024',
    title: 'EMA PRAC & UK MHRA Valproate Safety Measures (Pregnancy Prevention Programme & Male Patient Precautions)',
    authors: 'European Medicines Agency (EMA) / MHRA',
    journalOrPublisher: 'EMA Pharmacovigilance Risk Assessment Committee (2023-2024)',
    year: 2024,
    category: 'Kılavuz',
    summary: 'Kadınlarda Gebelik Önleme Programına (PPP) ek olarak erkek hastalarda tedavi süresince ve kesildikten sonraki en az 3 ay etkili kontrasepsiyon + sperm bağışı yapmama tedbirlerini ve hiçbir hastanın uzmana danışmadan valproatı aniden kesmemesi uyarısını getirir.',
    doiOrLink: 'https://www.ema.europa.eu/en/medicines/human/referrals/valproate-containing-medicines-0',
    relevance: 'EMA/TİTCK PPP ve erkek ≥3 ay kontrasepsiyon tedbirleri, Birleşik Krallık MHRA <55 yaş iki uzman onayı ve ani kesim yasağı uyarısı.'
  },
  {
    id: 'va_dod_ptsd_2023',
    title: 'VA/DoD Clinical Practice Guideline for the Management of Posttraumatic Stress Disorder and Acute Stress Disorder',
    authors: 'U.S. Department of Veterans Affairs & Department of Defense (VA/DoD)',
    journalOrPublisher: 'VA/DoD Evidence-Based Practice Guideline',
    year: 2023,
    category: 'Kılavuz',
    summary: 'TSSB\'de travma odaklı psikoterapiyi (PE, CPT, EMDR) farmakoterapiye öncelikli önerir; prazosini yalnızca TSSB ilişkili kabuslar için "Weak For" olarak sınıflandırırken genel TSSB semptomları için "Suggests Against" önerisi verir ve benzodiazepin/esrardan kaçınmayı şart koşar.',
    doiOrLink: 'https://www.healthquality.va.gov/guidelines/MH/ptsd/',
    relevance: 'TSSB vs kabus prazosin ayrımı ve travma odaklı birinci basamak terapi.'
  }
];
