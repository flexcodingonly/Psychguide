import { ClinicalScale } from '../../types';

export const SCHEMA_SCALES: ClinicalScale[] = [
  {
    id: 'yso_kf3',
    code: 'YSÖ-KF3',
    name: 'Young Şema Ölçeği - Kısa Form 3 (YSÖ-KF3)',
    officialName: 'Young Schema Questionnaire — Short Form 3 (YSQ-S3)',
    officialVersion: '90 Maddelik Öz-Bildirim Envanteri (18 Şema x 5 Madde)',
    officialItemCount: 90,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Erişkin psikoterapi danışanları',
    ageRange: '18+ yaş',
    category: 'Şema Ölçekleri',
    targetCondition: '18 Erken Dönem Uyumsuz Şema Boyutu',
    description:
      'Orijinal YSQ-S3 18 erken dönem uyumsuz şemayı 90 maddede (her şema 5 madde) ölçer ve Schema Therapy Institute telif hakkı altındadır. Arayüzde yalnızca 7 özet madde yer aldığı için puanlama kapalıdır.',
    timeframe: 'Süreğen yaşam örüntüleri',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Soygüt G, Karaosmanoğlu A, Çakır Z. Erken Dönem Uyumsuz Şemaların Değerlendirilmesi: Young Şema Ölçeği Kısa Form-3\'ün Psikometrik Özelliklerine İlişkin Bir İnceleme. Türk Psikiyatri Dergisi. 2009;20(1):75-84.',
    licenseNote: 'Young JE & Schema Therapy Institute telif/kullanım haklarına tabidir; 7/90 özet form ile skorlama yapılamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal YSÖ-KF3 90 maddeden oluşur ve 18 şema alt boyutu ayrı ayrı hesaplanır; 7 madde üzerinden şema skoru üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve eksik madde (7/90) nedeniyle puanlama kapalıdır.',
    limitations: [
      'YSÖ-KF3 psikiyatrik tanı koyma ölçeği değil, psikoterapi formülasyon aracıdır; toplam skor yerine şema alt ölçek ortalamaları yorumlanır.'
    ],
    questions: [
      { id: 1, text: '18 Şema / 5 Üst Alan: Ayrılma-Reddedilme, Zedelenmiş Özerklik, Zedelenmiş Sınırlar, Başkalarına Yönelimlilik, Aşırı Tetikte Olma ve Baskılama (90 madde)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 1, maxScore: 6, severity: 'Orijinal 90 Maddelik YSÖ-KF3 Referansı (Her Şema 1–6 Ortalama / 5–30 Toplam)', actionAdvice: 'Resmi 90 maddelik uygulamada her şema alt ölçeği ayrı hesaplanır ve Soygüt ve ark. (2009) Türk örneklemi faktör yapısı dikkate alınır.' }
    ],
    reference: 'Young JE, Klosko JS, Weishaar ME. Schema Therapy. Guilford Press; 2003; Soygüt G, et al. Türk Psikiyatri Derg. 2009.',
    references: [
      'Soygüt G, Karaosmanoğlu A, Çakır Z. Türk Psikiyatri Dergisi. 2009;20(1):75-84.'
    ]
  },
  {
    id: 'bcsl',
    code: 'BCSL / BÇÖ',
    name: 'Bilişsel Çarpıtmalar Değerlendirme Özeti (BCSL)',
    officialName: 'Cognitive Distortions Scale / Bilişsel Çarpıtmalar Ölçeği Uyarlama Özeti',
    officialVersion: 'Özetlenmiş 6 Maddelik Eğitim Listesi (Standart tam ölçek formu doğrulanmadı)',
    officialItemCount: 20,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Psikoterapi eğitimi ve bilişsel formülasyon',
    ageRange: '18+ yaş',
    category: 'Şema Ölçekleri',
    targetCondition: 'Bilişsel Çarpıtma Örüntülerinin Tanıtımı',
    description:
      'Bu kayıt Beck ve Leahy literatüründeki temel bilişsel çarpıtmaların 6 maddelik bir eğitim özetidir; doğrulanmış bir Türkçe kesme puanı ve tekil orijinal BCSL formu bulunmadığı için puanlama devre dışıdır.',
    timeframe: 'Son 1 ay (eğitim özeti)',
    turkishFormStatus: 'Uyarlanmış eğitim özeti (resmi ölçek değil)',
    turkishValidationRef: 'Bu 6 maddelik biçim ve "BCSL" kodu için doğrulanmış bir Türkçe geçerlik-güvenirlik yayını bulunmamaktadır (UNRESOLVED).',
    licenseNote: 'Eğitsel kavram özetidir; doğrulanmış psikometrik normu ve kesme puanı olmadığından puanlama kapatılmıştır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Bu içerik standart/valide edilmiş tekil bir resmi ölçek formu değil, 6 maddelik eğitsel bir bilişsel çarpıtma özetidir.',
    scoringMode: 'disabled',
    missingItemRule: 'Valide tam ölçek formu olmadığı için puanlama kapalıdır.',
    limitations: [
      'Klinik BDT uygulamalarında onaylı Türkçe bilişsel çarpıtma/otomatik düşünce ölçekleri (örn. Otomatik Düşünceler Ölçeği / ATQ veya Covin CDS Türkçe geçerleme çalışmaları) birincil yayınlarıyla kullanılmalıdır.'
    ],
    questions: [
      { id: 1, text: 'Temel Bilişsel Hatalar: Hep ya da hiç düşüncesi, zihin okuma, felaketleştirme, -meli/-malı zorunlulukları, kişiselleştirme, aşırı genelleme', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 0, severity: 'Eğitsel Kavram Özeti — Geçerli Kesme Puanı Yoktur', actionAdvice: 'BDT psikoeğitimi ve otomatik düşünce farkındalığı amacıyla bilgilendirme olarak kullanılır.' }
    ],
    reference: 'Beck AT. Cognitive Therapy of Depression. Guilford Press; 1979; Leahy RL. Cognitive Therapy Techniques. 2003.',
    references: [
      'Beck AT, Rush AJ, Shaw BF, Emery G. Cognitive Therapy of Depression. Guilford Press; 1979.'
    ]
  },
  {
    id: 'pbq_kf',
    code: 'PBQ-KF',
    name: 'Kişilik İnançları Ölçeği - Kısa Form (PBQ-KF)',
    officialName: 'Personality Belief Questionnaire — Short Form (PBQ-SF)',
    officialVersion: '65 Maddelik Öz-Bildirim Envanteri (10 Kişilik Örüntüsü Alt Ölçeği)',
    officialItemCount: 65,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Kişilik örüntüsü değerlendirilen erişkinler',
    ageRange: '18+ yaş',
    category: 'Şema Ölçekleri',
    targetCondition: 'Kişilik Bozukluklarına Özgü Çekirdek İnançlar',
    description:
      'Orijinal PBQ-SF 65 maddeden oluşur ve Beck Institute / Aaron T. Beck telif koruması altındadır. Arayüzde yalnızca 6 özet madde yer aldığı için puanlama ve eksen/tanısal yorum kapalıdır.',
    timeframe: 'Süreğen inançlar',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Taymur İ, Türkçapar MH, Örsel S, Sargın E, Akkoyunlu S. Kişilik İnanç Ölçeği-Kısa Formu\'nun (PBQ-SF) Türkçe uyarlaması, geçerlik ve güvenirliği. Klinik Psikiyatri Dergisi (birincil yayın detayları doğrulanmalıdır).',
    licenseNote: 'Beck Institute telif haklarına tabi olup 6/65 özet maddeden skor üretilemez.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal PBQ-SF 65 maddedir (her kişilik boyutu ayrı alt ölçekte değerlendirilir) ve telif koruması altındadır.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve eksik madde (6/65) nedeniyle puanlama kapalıdır.',
    limitations: [
      'PBQ-SF kişilik bozukluğu tanısı koymaz; BDT formülasyonunda baskın inanç örüntülerini tanımlar.'
    ],
    questions: [
      { id: 1, text: '65 Maddelik 10 Alt Ölçek: Kaçıngan, Bağımlı, Pasif-Agresif, Obsesif-Kompulsif, Antisosyal, Narsisistik, Histriyonik, Şizoid, Paranoid ve Borderline inançlar', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 260, severity: 'Orijinal 65 Maddelik PBQ-SF Referansı (Toplam Skor Yerine Alt Ölçek Profilleri)', actionAdvice: 'Resmi 65 maddelik formda her kişilik örüntüsünün alt ölçek ortalaması/puanı ayrı değerlendirilir.' }
    ],
    reference: 'Butler AC, Beck AT, Cohen LH. The Personality Belief Questionnaire-Short Form: development and preliminary findings. Cognit Ther Res. 2007;31(3):357-370.',
    references: [
      'Butler AC, Beck AT, Cohen LH. Cognit Ther Res. 2007;31(3):357-370.'
    ]
  }
];
