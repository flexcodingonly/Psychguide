import { ClinicalScale } from '../../types';

export const ADHD_MANIA_SCALES: ClinicalScale[] = [
  {
    id: 'asrs',
    code: 'ASRS-v1.1 (A)',
    name: 'Erişkin DEHB Öz-Bildirim Ölçeği (ASRS-v1.1 — Bölüm A Tarama)',
    officialName: 'WHO Adult ADHD Self-Report Scale (ASRS-v1.1) 6-Item Screener (Part A)',
    officialVersion: 'DSÖ 6 Maddelik Bölüm A Tarama Formu (Tam 18 Maddelik ASRS\'nin Tarama Bölümü)',
    officialItemCount: 6,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Erişkinlerde DEHB taraması',
    ageRange: '18+ yaş',
    category: 'DEHB Ölçekleri',
    targetCondition: 'Erişkin DEHB Ön Taraması (Bölüm A)',
    description:
      'Dünya Sağlık Örgütü (DSÖ) işbirliğiyle geliştirilen ASRS-v1.1 ölçeğinin 6 maddelik resmi Bölüm A tarama formudur. Resmi puanlama toplam ham skorla DEĞİL, maddelere özgü gölgeli kutu eşik kuralıyla yapılır (Madde 1–3 için >=2 "Bazen", Madde 4–6 için >=3 "Sık sık"; en az 4 maddede eşik üstü yanıt pozitif taramadır).',
    timeframe: 'Son 6 ay',
    turkishFormStatus: 'Tam ve geçerli açık form',
    turkishValidationRef: 'Doğan S, Öncü B, Varol Saraçoğlu G, Küçükgöncü S. Erişkin Dikkat Eksikliği Hiperaktivite Bozukluğu Kendi Bildirim Ölçeği (ASRS-v1.1): Türkçe formunun geçerlilik ve güvenilirliği. Anadolu Psikiyatri Dergisi. 2009;10(2):77-87.',
    licenseNote: 'WHO / Kessler RC et al. (2005); kamuya açık resmi DSÖ tarama ölçeği olarak atıf yapılarak kullanılabilir. Not: 12 maddelik Bölüm B bu arayüze dahil değildir; yalnızca 6 maddelik Bölüm A tarama algoritması çalıştırılır.',
    scoringEnabled: true,
    validationStatus: 'active',
    scoringMode: 'asrs_part_a',
    missingItemRule: 'Resmi DSÖ Bölüm A gölgeli kutu kuralı için 6 maddenin tamamı yanıtlanmalıdır.',
    limitations: [
      'ASRS Bölüm A yalnızca ön tarama aracıdır; kesin DEHB tanısı koymaz.',
      'Tanı için 12 yaş öncesi çocukluk çağı başlangıcının doğrulanması, birden fazla yaşam alanında işlev bozulması ve anksiyete, depresyon, bipolar bozukluk, uyku apnesi veya madde kullanımının dışlanması gerekir.',
      '12 maddelik ASRS Bölüm B (ek belirti profili) bu ekranda yer almamaktadır.'
    ],
    questions: [
      { id: 1, subscale: 'Gölgeli Eşik: >= 2 (Bazen)', text: 'Üzerinde çalıştığınız bir projenin veya işin zor kısımlarını hallettikten sonra son ayrıntılarını tamamlamakta ne sıklıkla zorlanırsınız?', options: [{ label: 'Hiçbir zaman (0)', value: 0 }, { label: 'Nadiren (1)', value: 1 }, { label: 'Bazen (2) [Eşik]', value: 2 }, { label: 'Sık sık (3) [Eşik]', value: 3 }, { label: 'Çok sık (4) [Eşik]', value: 4 }] },
      { id: 2, subscale: 'Gölgeli Eşik: >= 2 (Bazen)', text: 'Düzen gerektiren bir işi yaparken işleri sıraya koymakta ne sıklıkla zorlanırsınız?', options: [{ label: 'Hiçbir zaman (0)', value: 0 }, { label: 'Nadiren (1)', value: 1 }, { label: 'Bazen (2) [Eşik]', value: 2 }, { label: 'Sık sık (3) [Eşik]', value: 3 }, { label: 'Çok sık (4) [Eşik]', value: 4 }] },
      { id: 3, subscale: 'Gölgeli Eşik: >= 2 (Bazen)', text: 'Randevularınızı veya yapmanız gereken yükümlülükleri ne sıklıkla hatırlamakta zorlanırsınız / unutursunuz?', options: [{ label: 'Hiçbir zaman (0)', value: 0 }, { label: 'Nadiren (1)', value: 1 }, { label: 'Bazen (2) [Eşik]', value: 2 }, { label: 'Sık sık (3) [Eşik]', value: 3 }, { label: 'Çok sık (4) [Eşik]', value: 4 }] },
      { id: 4, subscale: 'Gölgeli Eşik: >= 3 (Sık sık)', text: 'Çok fazla düşünmeyi gerektiren bir işe başlamaktan ne sıklıkla kaçınır veya başlamayı ertelersiniz?', options: [{ label: 'Hiçbir zaman (0)', value: 0 }, { label: 'Nadiren (1)', value: 1 }, { label: 'Bazen (2)', value: 2 }, { label: 'Sık sık (3) [Eşik]', value: 3 }, { label: 'Çok sık (4) [Eşik]', value: 4 }] },
      { id: 5, subscale: 'Gölgeli Eşik: >= 3 (Sık sık)', text: 'Uzun süre oturmanız gerektiğinde ellerinizi veya ayaklarınızı kıpırdatmadan durmakta ne sıklıkla zorlanırsınız?', options: [{ label: 'Hiçbir zaman (0)', value: 0 }, { label: 'Nadiren (1)', value: 1 }, { label: 'Bazen (2)', value: 2 }, { label: 'Sık sık (3) [Eşik]', value: 3 }, { label: 'Çok sık (4) [Eşik]', value: 4 }] },
      { id: 6, subscale: 'Gölgeli Eşik: >= 3 (Sık sık)', text: 'Kendinizi bir motor tarafından sürülüyormuş gibi aşırı aktif ve sürekli bir şeyler yapmak zorunda ne sıklıkla hissedersiniz?', options: [{ label: 'Hiçbir zaman (0)', value: 0 }, { label: 'Nadiren (1)', value: 1 }, { label: 'Bazen (2)', value: 2 }, { label: 'Sık sık (3) [Eşik]', value: 3 }, { label: 'Çok sık (4) [Eşik]', value: 4 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 3, severity: 'Negatif Tarama (DSÖ Bölüm A: <4/6 Gölgeli Kutu)', actionAdvice: 'Resmi DSÖ ASRS-v1.1 Bölüm A tarama eşiğinin (<4 işaretli kutu) altındadır. Klinik şüphe sürüyorsa kapsamlı gelişim öyküsü hekimce alınmalıdır.' },
      { minScore: 4, maxScore: 6, severity: 'Pozitif Tarama (DSÖ Bölüm A: >=4/6 Gölgeli Kutu — Erişkin DEHB İle Tutarlı Belirti Kümesi)', actionAdvice: 'Resmi DSÖ Bölüm A eşiği (>=4/6) pozitiftir. Tanısal doğrulama için 12 yaş öncesi başlangıç, işlevsellik ve ayırıcı tanıların (depresyon, anksiyete, uyku bozuklukları, bipolarite) değerlendirildiği uzman psikiyatrik görüşme (örn. DIVA-5) gerekir.' }
    ],
    reference: 'Kessler RC, Adler L, Ames M, et al. Psychol Med. 2005;35(2):245-256; Doğan S, et al. Anadolu Psikiyatri Derg. 2009.',
    references: [
      'Kessler RC, Adler L, Ames M, et al. Psychol Med. 2005;35(2):245-256.',
      'Doğan S, Öncü B, Varol Saraçoğlu G, Küçükgöncü S. Anadolu Psikiyatri Dergisi. 2009;10(2):77-87.'
    ]
  },
  {
    id: 'ymrs',
    code: 'YMRS',
    name: 'Young Mani Derecelendirme Ölçeği (YMRS)',
    officialName: 'Young Mania Rating Scale (YMRS)',
    officialVersion: '11 Maddelik Klinisyen Ölçeği (0–60 Puan; Madde 5, 6, 8, 9 Çift Ağırlıklı 0–8)',
    officialItemCount: 11,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Mani / hipomani değerlendirilen hastalar',
    ageRange: '18+ yaş',
    category: 'Mani Ölçekleri',
    targetCondition: 'Manik / Hipomanik Belirti Şiddeti',
    description:
      'Orijinal YMRS 11 maddeden oluşur ve 0–60 arası puanlanır (Madde 5 İrritabilite, 6 Konuşma, 8 Düşünce İçeriği, 9 Yıkıcı-Saldırgan Davranış 0–8 puanlıdır). Arayüzde yalnızca 8 madde yer aldığı ve 6. madde ağırlığı eksik olduğu için puanlama kapalıdır.',
    timeframe: 'Son 48 saat ve görüşme anı',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Karadağ F, Oral T, Yalçın FA, Erten E. Young Mani Derecelendirme Ölçeğinin Türkiye\'de geçerlik ve güvenilirliği. Türk Psikiyatri Dergisi. 2002;13(2):107-114.',
    licenseNote: 'Young RC et al. (1978); burada 8/11 madde ve hatalı ağırlıklandırma bulunduğundan skorlama devre dışıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal YMRS 11 maddeden (0–60 puan; 4 çift ağırlıklı madde) oluşur; burada 3 madde (Yıkıcı-Saldırgan Davranış, Dış Görünüm, İçgörü) eksiktir ve 6. madde 0–8 yerine 0–4 verilmiştir.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (8/11) ve hatalı madde ağırlığı nedeniyle puanlama kapalıdır.',
    limitations: [
      'Manik krizde güvenlik ve yatış kararı ölçek puanına göre değil klinik risk ve fonksiyon kaybına göre hekim tarafından verilir.'
    ],
    questions: [
      { id: 1, text: '11 Madde Yapısı: Yükselmiş duygudurum, Motor enerji, Cinsel ilgi, Uyku, İrritabilite (0–8), Konuşma hız/miktar (0–8), Dil/düşünce bozukluğu, Düşünce içeriği (0–8), Yıkıcı/saldırgan davranış (0–8), Dış görünüm, İçgörü (0–60)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 60, severity: 'Orijinal 11 Maddelik YMRS Referansı (0–60 Puan)', actionAdvice: 'Tam 11 maddelik formda <=12 ötimi/remisyon eşiği ve >=20 klinik mani şiddeti referans olarak kullanılır.' }
    ],
    reference: 'Young RC, Biggs JT, Ziegler VE, Meyer DA. Br J Psychiatry. 1978;133:429-435; Karadağ F, et al. Türk Psikiyatri Derg. 2002.',
    references: [
      'Young RC, Biggs JT, Ziegler VE, Meyer DA. Br J Psychiatry. 1978;133:429-435.',
      'Karadağ F, Oral T, Yalçın FA, Erten E. Türk Psikiyatri Dergisi. 2002;13(2):107-114.'
    ]
  }
];
