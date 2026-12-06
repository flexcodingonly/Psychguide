import { ClinicalScale } from '../../types';

export const PSYCHOSIS_SCALES: ClinicalScale[] = [
  {
    id: 'icgoru',
    code: 'SAI / SUMD',
    name: 'İçgörü Değerlendirme Ölçekleri Özeti (SAI / SUMD)',
    officialName: 'Schedule for the Assessment of Insight (SAI / SAI-E) & Scale to Assess Unawareness of Mental Disorder (SUMD)',
    officialVersion: 'Ayrı İki Klinik Ölçek: SAI-E (8 Madde) ve SUMD (9–20 Madde)',
    officialItemCount: 8,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Psikotik veya bipolar bozukluğu olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Psikoz Ölçekleri',
    targetCondition: 'Hastalığa Yönelik İçgörünün Değerlendirilmesi',
    description:
      'İçgörü değerlendirmesinde literatürde kullanılan iki farklı ölçek (David SAI/SAI-E ile Amador SUMD) burada 4 maddelik tek bir özet olarak birleştirilmişti. Standart form bütünlüğü bulunmadığından otomatik puanlama devre dışıdır.',
    timeframe: 'Klinik görüşme anı',
    turkishFormStatus: 'Uyarlanmış eğitim özeti (resmi ölçek değil)',
    turkishValidationRef: 'Arslan S, Günay H, et al. (SAI-E Türkçe geçerliği / Bora E, et al. SUMD Türkçe geçerliği birincil yayınlarla ayrı ayrı doğrulanmalıdır).',
    licenseNote: 'Eğitimsel özet metindir; resmi ölçek puanlaması ve tedavi önerisi (istemsiz yatış, depo antipsikotik vb.) buradan üretilemez.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Bu kayıt birbirinden farklı iki ayrı ölçeği (SAI ve SUMD) 4 maddelik bir eğitim özetinde birleştirmektedir; geçerli bir kesme puanı yoktur.',
    scoringMode: 'disabled',
    missingItemRule: 'Resmi tekil ölçek formu olmadığı için puanlama kapalıdır.',
    limitations: [
      'İçgörü yokluğu tek başına istemsiz yatış veya zorunlu tedavi kararı için yeterli değildir; Türk Medeni Kanunu (TMK) hukuki ölçütleri ve acil tehlikelilik ayrıca değerlendirilir.'
    ],
    questions: [
      { id: 1, text: 'Temel İçgörü Boyutları: Ruhsal hastalığın farkındalığı, belirtilerin hastalığa atfedilmesi ve tedavi gerekliliğinin kavranması', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 24, severity: 'Bilgilendirme Modu (SAI ve SUMD Farklı Puanlama Yönlerine Sahiptir)', actionAdvice: 'Dikkat: SAI\'de yüksek puan iyi içgörüyü, SUMD\'de ise yüksek puan daha zayıf içgörüyü (unawareness) gösterir; bu nedenle iki ölçek asla aynı ölçek gibi puanlanmamalıdır.' }
    ],
    reference: 'David AS. Insight and psychosis. Br J Psychiatry. 1990;156:798-808; Amador XF, et al. Arch Gen Psychiatry. 1993;50:873-882.',
    references: [
      'David AS. Br J Psychiatry. 1990;156:798-808.',
      'Amador XF, Strauss DH, Yale SA, Flaum MM, Endicott J, Gorman JM. Arch Gen Psychiatry. 1993;50(11):873-882.'
    ]
  },
  {
    id: 'bprs',
    code: 'BPRS',
    name: 'Kısa Psikiyatrik Değerlendirme Ölçeği (BPRS)',
    officialName: 'Brief Psychiatric Rating Scale (BPRS-18 / BPRS-E 24)',
    officialVersion: '18 Maddelik (18–126 Puan) veya Genişletilmiş 24 Maddelik Klinisyen Ölçeği',
    officialItemCount: 18,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Psikotik ve ağır duygudurum bozukluğu olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Psikoz Ölçekleri',
    targetCondition: 'Genel Psikopatoloji Şiddeti ve Tedavi Takibi',
    description:
      'Orijinal BPRS 18 maddeden (genişletilmiş BPRS-E 24 madde) oluşur ve 1–7 arası puanlanır (18–126 puan). Arayüzde yalnızca 6 madde bulunduğu için otomatik puanlama devre dışıdır.',
    timeframe: 'Son 2–3 gün ve görüşme anı',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Soykan Ç. Kısa Psikiyatrik Değerlendirme Ölçeği (BPRS) Türkçe güvenirlik çalışması birincil kaynaktan doğrulanmalıdır.',
    licenseNote: 'Akademik/klinisyen eğitim ölçeğidir; tam 18/24 madde yer almadığı için puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal BPRS 18 (veya 24) maddeden oluşur; 6 maddelik kısmi örneklemden toplam puan veya akut tedavi önerisi üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (6/18) nedeniyle puanlama kapalıdır.',
    limitations: [
      'BPRS şiddet izleminde kullanılır; tanı koydurucu değildir.'
    ],
    questions: [
      { id: 1, text: '18 Madde: Somatik kaygı, anksiyete, duygusal çekilme, kavramsal dağınıklık, suçluluk, gerginlik, manyerizm, grandiyözite, depresif mizaç, hostilite, şüphecilik, halüsinasyon, retardasyon, işbirliği eksikliği, olağandışı düşünce, küntlük, eksitasyon, dezoryantasyon', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 18, maxScore: 126, severity: 'Orijinal 18 Maddelik BPRS Referansı (18–126 Puan)', actionAdvice: 'Tam 18 maddelik görüşmede Leucht ve ark. (2005) analizine göre ~31 hafif, ~41 orta, ~53 belirgin hasta düzeyi olarak referans gösterilmiştir.' }
    ],
    reference: 'Overall JE, Gorham DR. The Brief Psychiatric Rating Scale. Psychol Rep. 1962;10:799-812.',
    references: [
      'Overall JE, Gorham DR. Psychol Rep. 1962;10:799-812.',
      'Leucht S, et al. Clinical implications of Brief Psychiatric Rating Scale scores. Br J Psychiatry. 2005;187:366-371.'
    ]
  },
  {
    id: 'panss',
    code: 'PANSS',
    name: 'Pozitif ve Negatif Sendrom Ölçeği (PANSS)',
    officialName: 'Positive and Negative Syndrome Scale (PANSS)',
    officialVersion: '30 Maddelik Tam Yapılandırılmış Ölçek (P1–P7, N1–N7, G1–G16; 30–210 Puan)',
    officialItemCount: 30,
    administrationType: 'Yarı-yapılandırılmış Görüşme',
    targetPopulation: 'Şizofreni ve psikotik bozukluğu olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Psikoz Ölçekleri',
    targetCondition: 'Pozitif, Negatif ve Genel Psikopatoloji Boyutları',
    description:
      'Orijinal PANSS 30 maddeden (30–210 puan) oluşur ve MHS Inc. telif koruması altındadır. Bu sayfada yalnızca 7 özet örnek madde bulunduğundan ve telif izni gerektirdiğinden puanlama devre dışıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Kostakoğlu AE, Batur S, Tiryaki A, Göğüş A. Pozitif ve Negatif Sendrom Ölçeğinin (PANSS) Türkçe uyarlamasının geçerlilik ve güvenilirliği. Türk Psikoloji Dergisi. 1999;14(44):23-32.',
    licenseNote: 'PANSS telif hakları Multi-Health Systems Inc. (MHS) tarafından korunmaktadır; ayrıca 7/30 kısmi form ile puanlama geçersizdir.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal PANSS 30 maddedir ve MHS telif/kullanım lisansı gerektirir; 7 madde üzerinden skor veya klozapin önerisi üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve eksik madde (7/30) nedeniyle puanlama kapalıdır.',
    limitations: [
      'PANSS puanı tek başına klozapin veya antipsikotik değişim endikasyonu koymaz; tedaviye dirençli şizofreni kriterleri (en az 2 yeterli doz/süreli antipsikotik denemesi + işlev kaybı) esastır.'
    ],
    questions: [
      { id: 1, text: '30 Madde Yapısı: Pozitif Alt Ölçek (P1–P7: 7–49), Negatif Alt Ölçek (N1–N7: 7–49), Genel Psikopatoloji (G1–G16: 16–112)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 30, maxScore: 210, severity: 'Orijinal 30 Maddelik PANSS Referansı (30–210 Puan)', actionAdvice: 'Lisanslı tam SCI-PANSS görüşmesinde Kay et al. (1987) ve Andreasen (2005) remisyon ölçütleri çerçevesinde değerlendirilir.' }
    ],
    reference: 'Kay SR, Fiszbein A, Opler LA. Schizophr Bull. 1987;13(2):261-276; Kostakoğlu AE, et al. Türk Psikoloji Derg. 1999.',
    references: [
      'Kay SR, Fiszbein A, Opler LA. Schizophr Bull. 1987;13(2):261-276.',
      'Kostakoğlu AE, Batur S, Tiryaki A, Göğüş A. Türk Psikoloji Dergisi. 1999;14(44):23-32.'
    ]
  }
];
