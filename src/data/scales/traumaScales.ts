import { ClinicalScale } from '../../types';

export const TRAUMA_SCALES: ClinicalScale[] = [
  {
    id: 'caps',
    code: 'CAPS-5',
    name: 'Klinisyen Tarafından Uygulanan TSSB Ölçeği (CAPS-5)',
    officialName: 'Clinician-Administered PTSD Scale for DSM-5 (CAPS-5)',
    officialVersion: '30 Maddelik Yapılandırılmış Klinisyen Görüşmesi (20 DSM-5 Belirti + Süre/Distres/İşlev/Dissosiyasyon)',
    officialItemCount: 30,
    administrationType: 'Yarı-yapılandırılmış Görüşme',
    targetPopulation: 'Travma maruziyeti olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Travma Ölçekleri',
    targetCondition: 'DSM-5 TSSB Tanı ve Şiddet Değerlendirmesi',
    description:
      'CAPS-5, 20 DSM-5 semptom maddesi (0–80 toplam şiddet puanı) ve 10 ek tanı/işlev/dissosiyasyon maddesiyle toplam 30 maddelik yapılandırılmış görüşmedir. Arayüzde yalnızca 7 madde bulunduğundan puanlama devre dışıdır.',
    timeframe: 'Son 1 ay (veya geçen hafta sürümü)',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Boysan M, Güzel Özdemir P, Özdemir O, Selvi Y, Yılmaz E, Kaya N. Psychometric properties of the Turkish version of the Clinician-Administered PTSD Scale for DSM-5 (CAPS-5). Psychiatry Clin Psychopharmacol (birincil yayın detayları doğrulanmalıdır).',
    licenseNote: 'US Department of Veterans Affairs National Center for PTSD tarafından eğitimli klinisyenler için sunulur; eksik 7/30 form skorlanamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal CAPS-5 30 maddeden (20 semptom = 0–80 puan) oluşur; burada 7 madde bulunduğu ve eğitimli klinisyen görüşme kılavuzu gerektirdiği için puanlama kapalıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (7/30) nedeniyle puanlama kapalıdır.',
    limitations: [
      'TSSB tanısı için önce DSM-5 A ölçütü travmatik olay doğrulaması (örn. tam LEC-5 görüşmesi) şarttır; ayrıca başlangıç >=1 ay sürmüş olmalıdır.'
    ],
    questions: [
      { id: 1, text: '4 Belirti Kümesi (B: Yeniden Deneyimleme, C: Kaçınma, D: Biliş/Duygudurumda Olumsuz Değişiklik, E: Uyarılma) + F/G/H ölçütleri + Dissosiyatif alt tip', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 80, severity: 'Orijinal 30 Maddelik CAPS-5 Referansı (20 Semptom = 0–80 Puan)', actionAdvice: 'Tanı, B (>=1), C (>=1), D (>=2), E (>=2) küme kuralları (madde şiddeti >=2) ve F/G ölçütlerinin birlikte sağlanmasıyla konulur.' }
    ],
    reference: 'Weathers FW, Bovin MJ, Lee DJ, et al. The Clinician-Administered PTSD Scale for DSM-5 (CAPS-5): Development and initial psychometric evaluation in military veterans. Psychol Assess. 2018;30(3):383-395.',
    references: [
      'Weathers FW, Bovin MJ, Lee DJ, et al. Psychol Assess. 2018;30(3):383-395. DOI: 10.1037/pas0000486'
    ]
  },
  {
    id: 'ctq28',
    code: 'CTQ-28',
    name: 'Çocukluk Çağı Travmaları Ölçeği (CTQ-28)',
    officialName: 'Childhood Trauma Questionnaire — Short Form (CTQ-28)',
    officialVersion: '28 Maddelik Öz-Bildirim Envanteri (5 Alt Ölçek x 5 Madde + 3 Minimizasyon/İnkar)',
    officialItemCount: 28,
    administrationType: 'Öz-bildirim',
    targetPopulation: '12+ yaş ergen ve erişkinler',
    ageRange: '12+ yaş',
    category: 'Travma Ölçekleri',
    targetCondition: 'Çocukluk Çağı İstismar ve İhmal Öyküsü',
    description:
      'Orijinal CTQ-28 28 maddeden oluşur ve Pearson Assessments telif koruması altındadır. Arayüzde yalnızca 5 örnek madde yer aldığı için puanlama ve kesme değerlendirmesi devre dışıdır.',
    timeframe: '18 yaş öncesi çocukluk/ergenlik yaşantıları',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Şar V, Öztürk E, İkikardeş E. Çocukluk Çağı Ruhsal Travma Ölçeğinin Türkçe uyarlamasının geçerlilik ve güvenilirliği. Türkiye Klinikleri J Med Sci. 2012;32(4):1054-1063.',
    licenseNote: 'CTQ-28 telif hakkı NCS Pearson, Inc.\'e aittir; lisanssız elektronik form ve 5/28 özet puanlama yapılamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal CTQ-28 28 maddeden (her alt ölçek 5–25 puan, toplam klinik 25–125 puan) oluşur ve Pearson telif koruması altındadır.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve eksik madde (5/28) nedeniyle puanlama kapalıdır.',
    limitations: [
      'Geriye dönük travma taraması hassas duygusal tepki tetikleyebileceğinden destekleyici klinik ortamda ele alınmalıdır.'
    ],
    questions: [
      { id: 1, text: '5 Alt Boyut: Duygusal İstismar, Fiziksel İstismar, Cinsel İstismar, Duygusal İhmal, Fiziksel İhmal + 3 maddelik Minimizasyon/İnkar ölçeği', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 25, maxScore: 125, severity: 'Orijinal 28 Maddelik CTQ Referansı (5 Alt Boyut Ayrı Puanlanır)', actionAdvice: 'Şar ve ark. (2012) Türkçe normlarına göre her bir alt ölçek kendi kesme puanıyla ayrı ayrı yorumlanır.' }
    ],
    reference: 'Bernstein DP, Stein JA, Newcomb MD, et al. Child Abuse Negl. 2003; Şar V, Öztürk E, İkikardeş E. Türkiye Klinikleri J Med Sci. 2012.',
    references: [
      'Bernstein DP, Stein JA, Newcomb MD, et al. Child Abuse Negl. 2003;27(2):169-190.',
      'Şar V, Öztürk E, İkikardeş E. Türkiye Klinikleri J Med Sci. 2012;32(4):1054-1063.'
    ]
  },
  {
    id: 'dbgc',
    code: 'DBGÇ / DDIS',
    name: 'Dissosiyatif Bozukluklar İçin Görüşme Çizelgesi (DBGÇ / DDIS)',
    officialName: 'Dissociative Disorders Interview Schedule (DDIS)',
    officialVersion: '131 Maddelik Yapılandırılmış Tanısal Görüşme Çizelgesi',
    officialItemCount: 131,
    administrationType: 'Yarı-yapılandırılmış Görüşme',
    targetPopulation: 'Dissosiyatif bozukluk şüphesi olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Travma Ölçekleri',
    targetCondition: 'Dissosiyatif Kimlik Bozukluğu ve İlişkili Durumlar',
    description:
      'Orijinal DDIS (DBGÇ) 131 maddelik yarı-yapılandırılmış bir tanısal görüşme çizelgesidir (toplam skor ölçeği değildir). Arayüzde yalnızca 5 özet madde bulunduğu için puanlama ve tanısal eşik üretimi kapatılmıştır.',
    timeframe: 'Yaşam boyu',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Şar V, Yargıç İ, Tutkun H. Structured interview data on 35 cases of dissociative identity disorder in Turkey. Am J Psychiatry. 1996 (Türkçe uyarlama kaynağı birincil olarak teyit edilmelidir).',
    licenseNote: 'Colin Ross (1989) yapılandırılmış görüşme protokolüdür; sayısal toplama dayalı tanı üretimi orijinal DDIS yöntemi değildir.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal DDIS 131 maddeden oluşan tanısal alt bölümler içerir; 5 maddelik özet üzerinden sayısal skor ve DKB tanısı üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: '131 maddelik yapılandırılmış görüşme tam olmadığı için puanlama kapalıdır.',
    limitations: [
      'Dissosiyatif belirtiler nörolojik (epilepsi), madde kaynaklı ve psikotik durumlardan dikkatle ayırt edilmelidir.'
    ],
    questions: [
      { id: 1, text: '131 Maddelik Bölümler: Somatik yakınmalar, madde öyküsü, major depresyon, Schneider belirtileri, çocukluk travmaları ve ikincil/dissosiyatif kimlik belirtileri', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 16, severity: 'Orijinal DDIS Yapılandırılmış Tanısal Görüşme (Toplam Puanlı Ölçek Değildir)', actionAdvice: 'Tanı, tam 131 maddelik görüşmedeki DSM ölçütleri ve uzman klinik değerlendirmesi ile konulur.' }
    ],
    reference: 'Ross CA, Heber S, Norton GR, Anderson D, Anderson G, Barchet P. The Dissociative Disorders Interview Schedule. Dissociation. 1989.',
    references: [
      'Ross CA, Heber S, Norton GR, Anderson D, Anderson G, Barchet P. Dissociation. 1989;2(3):169-189.'
    ]
  },
  {
    id: 'icg_yas',
    code: 'ICG',
    name: 'Komplike Yas Ölçeği (ICG)',
    officialName: 'Inventory of Complicated Grief (ICG)',
    officialVersion: '19 Maddelik Öz-Bildirim Ölçeği (0–76 Puan)',
    officialItemCount: 19,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Yakın kaybı yaşamış erişkin yaslı bireyler',
    ageRange: '18+ yaş',
    category: 'Travma Ölçekleri',
    targetCondition: 'Uzamış / Komplike Yas Belirtileri',
    description:
      'Orijinal ICG 19 maddeden (0–76 puan; kesme eşiği genellikle >25 veya >=30) oluşur. Ayrıca DSM-5-TR Uzamış Yas Bozukluğu (PGD) süre ölçütü erişkinlerde en az 12 ay (ICD-11\'de 6 ay) olup tek başına ölçek skoru tanı koydurmaz. Burada 5 madde yer aldığı için puanlama kapalıdır.',
    timeframe: 'Kayıp sonrası mevcut durum (DSM-5-TR >=12 ay / ICD-11 >=6 ay)',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Komplike Yas Ölçeği Türkçe geçerlik-güvenirlik çalışması birincil makaleden doğrulanmalıdır.',
    licenseNote: 'Tam 19 maddelik form bulunmadığından otomatik puanlama devre dışıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal ICG 19 maddeden (0–76 puan) oluşur; burada yalnızca 5 madde bulunduğu için puanlama geçersizdir.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (5/19) nedeniyle puanlama kapalıdır.',
    limitations: [
      'Kayıptan sonraki ilk aylardaki akut yas tepkileri Uzamış Yas Bozukluğu olarak etiketlenmemelidir.'
    ],
    questions: [
      { id: 1, text: '19 Madde: Özlem, kabullenememe, öfke, yabancılaşma, anlamsızlık, kaçınma ve işlev kaybı', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 76, severity: 'Orijinal 19 Maddelik ICG Referansı (0–76 Puan)', actionAdvice: 'Prigerson ve ark. (1995) tam 19 maddelik formunda >25 puan (ve sonraki çalışmalarda >=30) klinik komplike yas riski ile ilişkilendirilmiştir.' }
    ],
    reference: 'Prigerson HG, Maciejewski PK, Reynolds CF 3rd, et al. Inventory of Complicated Grief. Psychiatry Res. 1995;59(1-2):65-79.',
    references: [
      'Prigerson HG, Maciejewski PK, Reynolds CF 3rd, et al. Psychiatry Res. 1995;59(1-2):65-79.'
    ]
  },
  {
    id: 'lec5',
    code: 'LEC-5',
    name: 'Yaşam Olayları Kontrol Listesi - 5 (LEC-5)',
    officialName: 'Life Events Checklist for DSM-5 (LEC-5)',
    officialVersion: '17 Maddelik Kategorik Travma Maruziyeti Kontrol Listesi (Toplam Puanı Yoktur)',
    officialItemCount: 17,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Travma taraması yapılan erişkinler',
    ageRange: '18+ yaş',
    category: 'Travma Ölçekleri',
    targetCondition: 'DSM-5 TSSB A Ölçütü Olay Maruziyeti Taraması',
    description:
      'LEC-5 toplam şiddet skoru üreten bir ölçek değildir; 17 yaşam olayında "Başıma geldi / Tanık oldum / Öğrendim / İşim gereği / Emin değilim / Geçerli değil" maruziyet biçimlerini saptayan bir kontrol listesidir. Bu nedenle toplam puanlama kaldırılmıştır.',
    timeframe: 'Tüm yaşam boyu',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Boysan M, et al. (LEC-5 Türkçe geçerlik çalışmasının birincil bibliyografik kaydı doğrulanmalıdır).',
    licenseNote: 'US VA National Center for PTSD tarafından sunulan kategorik kontrol listesidir; burada 7/17 madde bulunduğu ve LEC-5 toplam skor üretmediği için puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'LEC-5 resmi olarak 17 olay maddesinden oluşur ve toplam şiddet puanı veya kesme puanı yoktur; sayısal skor toplamak psikometrik olarak hatalıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Toplam puanı olmayan kategorik maruziyet envanteridir; ayrıca yalnızca 7/17 özet madde yer almaktadır.',
    limitations: [
      'Travmatik olaya maruz kalmak tek başına TSSB olduğu anlamına gelmez; semptom değerlendirmesi ayrıca yapılmalıdır.'
    ],
    questions: [
      { id: 1, text: '17 Potansiyel Travmatik Olay Kategorisi (6 maruziyet yanıt sütunu: Başıma geldi, Tanık oldum, Öğrendim, İşim gereği, Emin değilim, Geçerli değil)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 0, severity: 'Kategorik Kontrol Listesi — Resmi Puan veya Kesme Değeri Yoktur', actionAdvice: 'Her bir olayın maruziyet türü niteliksel olarak kaydedilir; en rahatsız edici indeks olay PCL-5 veya CAPS-5 görüşmesine temel oluşturur.' }
    ],
    reference: 'Weathers FW, Blake DD, Schnurr PP, Kaloupek DG, Marx BP, Keane TM. The Life Events Checklist for DSM-5 (LEC-5). National Center for PTSD; 2013.',
    references: [
      'Weathers FW, et al. The Life Events Checklist for DSM-5 (LEC-5). National Center for PTSD; 2013.'
    ]
  }
];
