import { ClinicalScale } from '../../types';

export const OCD_SCALES: ClinicalScale[] = [
  {
    id: 'ybocs',
    code: 'Y-BOCS',
    name: 'Yale-Brown Obsesif Kompulsif Ölçeği (Y-BOCS)',
    officialName: 'Yale-Brown Obsessive Compulsive Scale (Y-BOCS)',
    officialVersion: '10 Şiddet Maddesi (Madde 1–5 Obsesyon, 6–10 Kompulsiyon; 0–40 Puan) + Belirti Listesi',
    officialItemCount: 10,
    administrationType: 'Yarı-yapılandırılmış Görüşme',
    targetPopulation: 'OKB tanısı veya şüphesi olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Obsesif Kompulsif Bozukluk (OKB) Ölçekleri',
    targetCondition: 'OKB Şiddeti ve Tedavi Takibi',
    description:
      'Orijinal Y-BOCS 10 şiddet maddesinden (0–40 puan) ve kapsamlı belirti kontrol listesinden oluşur. Bu sayfada yalnızca 7 madde bulunduğu ve orijinal kullanım/telif izinleri doğrulanmadığı için otomatik puanlama devre dışıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Karamustafalıoğlu KO, Üçışık AM, Ulusoy M, Erkmen H. Yale-Brown Obsesyon-Kompulsiyon Derecelendirme Ölçeğinin geçerlik ve güvenilirlik çalışması. Bursa Savaştepe Kongresi / Türk Psikiyatri literatürü 1993 (tam makale doğrulaması gerekir).',
    licenseNote: 'Y-BOCS (Goodman et al., 1989) akademik ve ticari kullanım haklarına tabidir; eksik 7/10 form ile skorlama kapatılmıştır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal Y-BOCS 10 şiddet maddesi (0–40 puan) içerir; burada 7 madde yer aldığı için skor ve tedavi eşiği üretimi devre dışıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (7/10) ve telif izni doğrulaması nedeniyle puanlama kapalıdır.',
    limitations: [
      'OKB ilaç dozları ve augmentasyon kararları hekim tarafından tanı, yan etki ve önceki tedavi yanıtına göre verilir.'
    ],
    questions: [
      { id: 1, text: '10 Madde Yapısı: Obsesyonlar için 5 madde (zaman, engelleme, sıkıntı, direnme, kontrol; 0–20) + Kompulsiyonlar için 5 madde (zaman, engelleme, sıkıntı, direnme, kontrol; 0–20)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 40, severity: 'Orijinal 10 Maddelik Y-BOCS Referansı (0–40 Puan)', actionAdvice: 'Tam 10 maddelik formda 0–7 subklinik, 8–15 hafif, 16–23 orta, 24–31 ağır, 32–40 çok ağır OKB aralıkları literatürde yer alır.' }
    ],
    reference: 'Goodman WK, Price LH, Rasmussen SA, et al. Arch Gen Psychiatry. 1989;46(11):1006-1011.',
    references: [
      'Goodman WK, Price LH, Rasmussen SA, et al. Arch Gen Psychiatry. 1989;46(11):1006-1011.'
    ]
  },
  {
    id: 'cybocs',
    code: 'Ç-YBOCS / CY-BOCS',
    name: 'Çocuklar İçin Yale-Brown Obsesyon Kompülsiyon Ölçeği (CY-BOCS)',
    officialName: 'Children\'s Yale-Brown Obsessive Compulsive Scale (CY-BOCS)',
    officialVersion: '10 Şiddet Maddesi (0–40 Puan) + Gelişimsel Belirti Listesi',
    officialItemCount: 10,
    administrationType: 'Yarı-yapılandırılmış Görüşme',
    targetPopulation: 'OKB şüphesi veya tanısı olan çocuk ve ergenler',
    ageRange: '6–17 yaş',
    category: 'Obsesif Kompulsif Bozukluk (OKB) Ölçekleri',
    targetCondition: 'Pediatrik OKB Şiddeti',
    description:
      'Orijinal CY-BOCS çocuk ve ebeveynle birlikte uygulanan 10 şiddet maddesinden (0–40 puan) oluşur. Arayüzde yalnızca 5 özet madde yer aldığı için puanlama kapalıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Çocuklar için Yale-Brown Türkçe form doğrulama çalışması birincil yayından teyit edilmelidir.',
    licenseNote: 'Tam 10 maddelik CY-BOCS formu bulunmadığı ve telif/uyarlama doğrulaması eksik olduğu için puanlama devre dışıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal CY-BOCS 10 şiddet maddesi (0–40 puan) içerir; 5 maddelik özet üzerinden skorlama ve pediatrik ilaç önerisi üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (5/10) nedeniyle puanlama kapalıdır.',
    limitations: [
      'Çocuk ve ergen OKB olgularında çocuk-ergen psikiyatrisi muayenesi ve aile akomodasyonunun değerlendirilmesi esastır.'
    ],
    questions: [
      { id: 1, text: '10 Şiddet Maddesi: Çocuk ve ebeveyn görüşmesine dayalı obsesyon (5 madde) ve kompulsiyon (5 madde) değerlendirmesi', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 40, severity: 'Orijinal 10 Maddelik CY-BOCS Referansı (0–40 Puan)', actionAdvice: 'Tam 10 maddelik formda tedaviye yanıt ve remisyon çocuk-ergen psikiyatrisi uzmanlığıyla izlenir.' }
    ],
    reference: 'Scahill L, Riddle MA, McSwiggin-Hardin M, et al. J Am Acad Child Adolesc Psychiatry. 1997;36(6):844-852.',
    references: [
      'Scahill L, Riddle MA, McSwiggin-Hardin M, et al. J Am Acad Child Adolesc Psychiatry. 1997;36(6):844-852.'
    ]
  }
];
