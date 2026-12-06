import { ClinicalScale } from '../../types';

export const PERSONALITY_SCALES: ClinicalScale[] = [
  {
    id: 'borderline_best',
    code: 'BEST',
    name: 'Borderline Şiddet Değerlendirme Ölçeği (BEST)',
    officialName: 'Borderline Evaluation of Severity Over Time (BEST)',
    officialVersion: '15 Maddelik Öz-Bildirim Ölçeği (Alt Ölçek A: 8 madde 1–5, B: 4 madde 1–5, C: 3 madde 5–1; 12–72 Puan)',
    officialItemCount: 15,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Borderline kişilik bozukluğu tanılı veya değerlendirilen erişkinler',
    ageRange: '18+ yaş',
    category: 'Kişilik Ölçekleri',
    targetCondition: 'Sınırda Kişilik Belirtilerinin Zaman İçindeki Değişimi',
    description:
      'Orijinal BEST 15 maddeden (3 alt ölçek: A Düşünce/Duygular, B Olumsuz Davranışlar, C Olumlu Davranışlar ters) ve 12–72 puan aralığından oluşur. Arayüzde yalnızca 6 özet madde yer aldığı ve 15 maddelik orijinal puanlama yapısı korunmadığı için puanlama devre dışıdır.',
    timeframe: 'Son 7 gün (veya son 30 gün)',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'BEST ölçeği Türkçe geçerlik-güvenirlik çalışması birincil hakemli makaleden doğrulanmalıdır.',
    licenseNote: 'Pfohl B, Blum N, St. John D et al. (2009); tam 15 maddelik resmi form bulunmadığından puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal BEST 15 maddelik 3 alt ölçekten (12–72 puan) oluşur; 6 madde üzerinden skor hesaplanması geçersizdir.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (6/15) nedeniyle puanlama kapalıdır.',
    safetyAlertMessage:
      'Kendine zarar verme veya intihar düşüncesi varsa ölçek puanına bakılmaksızın derhal 112 Acil veya en yakın acil psikiyatri değerlendirmesi sağlanmalıdır.',
    limitations: [
      'BEST tanı koymaz; tanı konmuş olgularda psikoterapi sürecindeki haftalık şiddet değişimini izlemek için geliştirilmiştir.'
    ],
    questions: [
      { id: 1, text: '15 Maddelik Yapı: Alt Ölçek A (8 duygu/düşünce maddesi), Alt Ölçek B (4 olumsuz davranış maddesi), Alt Ölçek C (3 olumlu baş etme maddesi)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 12, maxScore: 72, severity: 'Orijinal 15 Maddelik BEST Referansı (Puan = 15 + A + B - C)', actionAdvice: 'Resmi 15 maddelik formda tedaviye yanıt ve değişim takibi uzman klinisyen tarafından değerlendirilir.' }
    ],
    reference: 'Pfohl B, Blum N, St. John D, McCormick B, Allen J, Black DW. Reliability and validity of the Borderline Evaluation of Severity Over Time (BEST). J Pers Disord. 2009;23(3):281-293.',
    references: [
      'Pfohl B, et al. J Pers Disord. 2009;23(3):281-293. DOI: 10.1521/pedi.2009.23.3.281'
    ]
  },
  {
    id: 'pid5',
    code: 'PID-5',
    name: 'DSM-5 İçin Kişilik Envanteri (PID-5)',
    officialName: 'The Personality Inventory for DSM-5 (PID-5)',
    officialVersion: '220 Maddelik Tam Form / 100 Maddelik Kısa Form (PID-5-SF) / 25 Maddelik Kısa Tarama (PID-5-BF)',
    officialItemCount: 220,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'DSM-5 Alternatif Model (AMPD) değerlendirilen erişkinler (11–17 yaş için ayrı form)',
    ageRange: '18+ yaş',
    category: 'Kişilik Ölçekleri',
    targetCondition: '5 Boyut ve 25 Maladaptif Kişilik Özelliği Faseti',
    description:
      'Orijinal PID-5 tam formu 220 madde (PID-5-BF kısa tarama ise 25 madde) içerir ve American Psychiatric Association (APA) telif haklarına tabidir. Arayüzde yalnızca 5 örnek madde yer aldığı için puanlama devre dışıdır.',
    timeframe: 'Genel kişilik özellikleri',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'PID-5 Türkçe geçerlik çalışmasının (Akın S ve ark. / Alkan ve ark.) birincil dergi yayını doğrulanmalıdır.',
    licenseNote: 'American Psychiatric Association (APA) DSM-5 ölçek telif ve kullanım haklarına tabidir; 5 maddeden puanlama yapılamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal PID-5 220 (kısa tarama formu 25) maddeden oluşur ve APA telif koruması altındadır; 5 örnek maddeden boyut puanı üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve eksik madde (5/220) nedeniyle puanlama kapalıdır.',
    limitations: [
      'PID-5 yalnızca DSM-5 Kriter B kişilik özelliklerini değerlendirir; kişilik bozukluğu tanısı için Kriter A (kişilik işlevsellik düzeyi) klinik görüşmesi şarttır.'
    ],
    questions: [
      { id: 1, text: '5 Üst Boyut ve 25 Faset: Olumsuz Duygulanım, Kopukluk (Detachment), Antagonizma, Disinhibisyon, Psikotizm', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 3, severity: 'Orijinal PID-5 Referansı (Faset ve Boyut Ortalama Puanları 0.00–3.00)', actionAdvice: 'Resmi 220/100/25 maddelik APA formlarında boyutlar ortalama skorlarla değerlendirilir.' }
    ],
    reference: 'Krueger RF, Derringer J, Markon KE, Watson D, Skodol AE. Psychol Med. 2012;42(9):1879-1890.',
    references: [
      'Krueger RF, Derringer J, Markon KE, Watson D, Skodol AE. Psychol Med. 2012;42(9):1879-1890.'
    ]
  }
];
