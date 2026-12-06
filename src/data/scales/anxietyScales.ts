import { ClinicalScale } from '../../types';

export const ANXIETY_SCALES: ClinicalScale[] = [
  {
    id: 'gad7',
    code: 'GAD-7',
    name: 'Yaygın Anksiyete Bozukluğu Ölçeği-7 (GAD-7)',
    officialName: 'Generalized Anxiety Disorder-7 (GAD-7)',
    officialVersion: '7 Maddelik Tam Öz-Bildirim Ölçeği (0–21 Puan)',
    officialItemCount: 7,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Birinci basamak ve psikiyatri erişkin hastaları',
    ageRange: '18+ yaş (ergen uyarlamaları ayrı değerlendirilir)',
    category: 'Anksiyete Ölçekleri',
    targetCondition: 'Yaygın Anksiyete Belirtileri Taraması ve Şiddet İzlemi',
    description:
      'Son 2 haftadaki kaygı, huzursuzluk ve gerginlik sıklığını 7 maddede (0–21) değerlendiren tam ve açık erişimli tarama ölçeğidir. Panik bozukluğu, sosyal anksiyete ve TSSB için de yüksek duyarlılığa sahip olmakla birlikte tanı koydurucu değildir.',
    timeframe: 'Son 2 hafta',
    turkishFormStatus: 'Tam ve geçerli açık form',
    turkishValidationRef: 'Konkan R, Şenormancı Ö, Güçlü O, Aydın E, Sungur MZ. Yaygın Anksiyete Bozukluğu-7 (YAB-7) Testi Türkçe uyarlaması, geçerlik ve güvenirliği. Nöropsikiyatri Arşivi. 2013;50(1):53-58.',
    licenseNote: 'Pfizer Inc. (Spitzer, Kroenke, Williams & Löwe, 2006) tarafından kamuya açık ve ücretsiz kullanım için sunulmuştur.',
    scoringEnabled: true,
    validationStatus: 'active',
    scoringMode: 'sum',
    missingItemRule: 'Toplam puan ve klinik yorum için 7 maddenin tamamı yanıtlanmalıdır.',
    limitations: [
      'GAD-7 >=10 tarama pozitifliği sağlar; kesin YAB tanısı en az 6 aylık süreklilik ve tıbbi/madde nedenlerinin (hipertiroidi, kafein, stimülanlar) dışlanmasını gerektirir.',
      'Konkan ve ark. (2013) Türkçe uyarlamasında kesme puanı farklı klinik örneklemlerde duyarlılık/özgüllük açısından değerlendirilmelidir.'
    ],
    questions: [
      { id: 1, text: 'Kendini sinirli, kaygılı veya çok gergin hissetme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 2, text: 'Kaygılanmayı durduramama veya kontrol edememe', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 3, text: 'Farklı şeyler hakkında çok fazla kaygılanma', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 4, text: 'Rahatlamakta ve gevşemekte zorlanma', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 5, text: 'Hareketsiz oturamayacak kadar huzursuz hissetme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 6, text: 'Kolayca canı sıkılma veya çabuk öfkelenme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 7, text: 'Sanki korkunç bir şey olacakmış gibi korku hissetme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 4, severity: 'Minimal Kaygı Düzeyi', actionAdvice: 'Anksiyete tarama eşiği altındadır; yakınma sürerse hekim takibi yeterlidir.' },
      { minScore: 5, maxScore: 9, severity: 'Hafif Kaygı Belirtileri', actionAdvice: 'Hafif düzeyde kaygı yükü; uyku düzeni, kafein/uyarıcı değerlendirmesi ve psikoeğitim uygundur.' },
      { minScore: 10, maxScore: 14, severity: 'Orta Düzey Kaygı (Tarama Eşiği Üstü)', actionAdvice: 'Orta şiddette anksiyete yükü (>=10 kesme eşiği). Klinik görüşme ile YAB ve eşlik eden depresyon/tıbbi nedenler değerlendirilmelidir.' },
      { minScore: 15, maxScore: 21, severity: 'Ağır Düzey Kaygı Belirtileri', actionAdvice: 'Yüksek kaygı yükü. Kapsamlı psikiyatrik değerlendirme, eşlik eden panik/depresyon/suisidalite taraması ve hekim tarafından kanıta dayalı tedavi planlaması gerekir.' }
    ],
    reference: 'Spitzer RL, Kroenke K, Williams JB, Löwe B. A brief measure for assessing generalized anxiety disorder: the GAD-7. Arch Intern Med. 2006;166(10):1092-1097.',
    references: [
      'Spitzer RL, Kroenke K, Williams JB, Löwe B. Arch Intern Med. 2006;166(10):1092-1097. DOI: 10.1001/archinte.166.10.1092',
      'Konkan R, Şenormancı Ö, Güçlü O, Aydın E, Sungur MZ. Nöropsikiyatri Arşivi. 2013;50(1):53-58.'
    ]
  },
  {
    id: 'bai',
    code: 'BAI',
    name: 'Beck Anksiyete Ölçeği (BAI)',
    officialName: 'Beck Anxiety Inventory (BAI)',
    officialVersion: '21 Maddelik Tam Ölçek (0–63 Puan)',
    officialItemCount: 21,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Erişkin ve geç ergenlik dönemi hastalar',
    ageRange: '17+ yaş',
    category: 'Anksiyete Ölçekleri',
    targetCondition: 'Anksiyetenin Somatik ve Bilişsel Şiddeti',
    description:
      'Orijinal BAI 21 maddeden (0–63) oluşur ve Pearson Assessments telif hakkı altındadır. Arayüzde yalnızca 10 özet madde yer aldığı için puanlama ve kesme eşiği hesaplaması devre dışıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Ulusoy M, Şahin NH, Erkmen H. Turkish version of the Beck Anxiety Inventory: Psychometric properties. J Cogn Psychother. 1998;12(2):163-172.',
    licenseNote: 'Beck Anxiety Inventory (BAI) telif hakkı Pearson Assessments\'a aittir; lisanssız tam form yayımlanamaz ve kısmi form skorlanamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal BAI 21 maddedir (0–63 puan) ve Pearson telif koruması altındadır; 10 maddelik özet üzerinden kesme puanı hesaplanamaz.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve eksik madde (10/21) nedeniyle puanlama kapalıdır.',
    limitations: [
      'BAI somatik uyarılma belirtilerine (çarpıntı, baş dönmesi) ağırlık verdiği için kardiyopulmoner/tiroid hastalıklarında puan yükselebilir.'
    ],
    questions: [
      { id: 1, text: '21 maddelik somatik, otonomik ve öznel panik/kaygı belirtileri taraması (özet)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 63, severity: 'Orijinal 21 Maddelik BAI Referansı (0–63 Puan)', actionAdvice: 'Resmi tam 21 maddelik uygulamada 0–7 minimal, 8–15 hafif, 16–25 orta, 26–63 ağır aralıkları literatürde tanımlanmıştır.' }
    ],
    reference: 'Beck AT, Epstein N, Brown G, Steer RA. J Consult Clin Psychol. 1988;56(6):893-897; Ulusoy M, et al. J Cogn Psychother. 1998.',
    references: [
      'Beck AT, Epstein N, Brown G, Steer RA. J Consult Clin Psychol. 1988;56(6):893-897.',
      'Ulusoy M, Şahin NH, Erkmen H. J Cogn Psychother. 1998;12(2):163-172.'
    ]
  },
  {
    id: 'hama',
    code: 'HAM-A',
    name: 'Hamilton Anksiyete Değerlendirme Ölçeği (HAM-A)',
    officialName: 'Hamilton Anxiety Rating Scale (HAM-A)',
    officialVersion: '14 Maddelik Klinisyen Ölçeği (0–56 Puan)',
    officialItemCount: 14,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Anksiyete bozukluğu şüphesi/tanısı olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Anksiyete Ölçekleri',
    targetCondition: 'Psişik ve Somatik Anksiyete Şiddeti',
    description:
      'Orijinal HAM-A 14 maddeden (0–56 puan) oluşur. Arayüzde yalnızca 7 madde bulunduğu için puanlama ve kesme eşiği hesaplaması devre dışıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Yazıcı MK, Demir B, Tanrıverdi N, Karaağaoğlu E, Yolaç P. Hamilton Anksiyete Değerlendirme Ölçeği, değerlendiriciler arası güvenirlik ve geçerlik çalışması. Türk Psikiyatri Dergisi. 1998;9(2):114-117.',
    licenseNote: 'Klasik klinisyen görüşme ölçeğidir; tam 14 madde yer almadığından otomatik puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal HAM-A 14 maddeden oluşur (0–56 puan); burada 7 madde yer aldığı için toplam skor ve şiddet sınıflaması kapalıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (7/14) nedeniyle puanlama kapalıdır.',
    limitations: [
      'Somatik alt maddeler organik hastalıklarla (tiroid, aritmi, ağrı) örtüşebilir.'
    ],
    questions: [
      { id: 1, text: '14 Madde: Kaygılı ruh hali, gerginlik, korkular, uykusuzluk, entelektüel, depresif ruh hali, somatik müsküler/duyusal, kardiyovasküler, solunum, GI, genitoüriner, otonomik ve görüşme davranışı', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 56, severity: 'Orijinal 14 Maddelik HAM-A Referansı (0–56 Puan)', actionAdvice: 'Tam 14 maddelik uygulamada <=17 hafif, 18–24 hafif-orta, 25–30 orta-ağır, >30 ağır düzey literatürde bildirilir.' }
    ],
    reference: 'Hamilton M. Br J Med Psychol. 1959;32(1):50-55; Yazıcı MK, et al. Türk Psikiyatri Derg. 1998.',
    references: [
      'Hamilton M. Br J Med Psychol. 1959;32(1):50-55.',
      'Yazıcı MK, Demir B, Tanrıverdi N, Karaağaoğlu E, Yolaç P. Türk Psikiyatri Dergisi. 1998;9(2):114-117.'
    ]
  },
  {
    id: 'pdss',
    code: 'PDSS',
    name: 'Panik Bozukluğu Şiddet Ölçeği (PDSS)',
    officialName: 'Panic Disorder Severity Scale (PDSS)',
    officialVersion: '7 Maddelik Yapılandırılmış Klinisyen Görüşmesi (0–28 Puan)',
    officialItemCount: 7,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Panik bozukluğu tanılı erişkinler',
    ageRange: '18+ yaş',
    category: 'Anksiyete Ölçekleri',
    targetCondition: 'Panik Bozukluğu Şiddeti',
    description:
      'Orijinal PDSS 7 boyut içerir ancak resmi yapılandırılmış görüşme kılavuzu ve ayrıntılı davranışsal puanlama çapaları (anchors) ile izin gerektirir; mevcut metin özet paraphrase olduğundan puanlama kapalıdır.',
    timeframe: 'Son 1 hafta (veya son 1 ay sürümü)',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Monkul ES, Tural Ü, Onur E, Fidaner H, Alkin T, Shear MK. Panic Disorder Severity Scale: reliability and validity of the Turkish version. Depress Anxiety. 2004;20(1):8-16.',
    licenseNote: 'M. Katherine Shear / University of Pittsburgh telif/lisans koşullarına tabidir; resmi tam görüşme çapaları olmadan özet metinle klinik skorlama yapılamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Mevcut maddeler resmi yarı-yapılandırılmış görüşme çapalarının (anchors) tam Türkçe metni değil, özet uyarlamasıdır; ayrıca orijinal telif/kullanım izni doğrulanmadığı için puanlama kapalıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Resmi görüşme metni ve kullanım izni gereği puanlama kapalıdır.',
    limitations: [
      'PDSS tanı koyma ölçeği değildir; klinik tanı konulmuş panik bozukluğunda şiddet takibi içindir.',
      'Göğüs ağrısı ve çarpıntı şikayetleri ilk başvuruda mutlaka kardiyak ve tıbbi nedenler açısından dışlanmalıdır.'
    ],
    questions: [
      { id: 1, text: '7 Boyut: Panik sıklığı, ataklar sırasındaki distres, beklenti anksiyetesi, agorafobik kaçınma, bedensel duyumlardan kaçınma, iş/ev işlevselliği, sosyal işlevsellik', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 28, severity: 'Orijinal 7 Maddelik PDSS Referansı (0–28 Puan)', actionAdvice: 'Resmi yarı-yapılandırılmış görüşmede Furukawa ve ark. normlarına göre sınırda/hafif/orta/belirgin/ağır kategorileri değerlendirilir.' }
    ],
    reference: 'Shear MK, Brown TA, Barlow DH, et al. Am J Psychiatry. 1997;154(11):1571-1575; Monkul ES, et al. Depress Anxiety. 2004.',
    references: [
      'Shear MK, et al. Am J Psychiatry. 1997;154(11):1571-1575.',
      'Monkul ES, Tural Ü, Onur E, Fidaner H, Alkin T, Shear MK. Depress Anxiety. 2004;20(1):8-16.'
    ]
  },
  {
    id: 'phq15',
    code: 'PHQ-15',
    name: 'Hasta Sağlığı Anketi-15 (PHQ-15)',
    officialName: 'Patient Health Questionnaire-15 (PHQ-15)',
    officialVersion: '15 Maddelik Tam Somatik Semptom Ölçeği (0–30 Puan)',
    officialItemCount: 15,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Erişkin ayaktan hastalar',
    ageRange: '18+ yaş',
    category: 'Anksiyete Ölçekleri',
    targetCondition: 'Somatik Belirti Şiddeti Taraması',
    description:
      'Orijinal PHQ-15 toplam 15 bedensel semptomdan (0–30 puan) oluşur. Bu sayfada yalnızca 10 madde yer aldığı (adet ağrısı, cinsel ağrı, bayılma vb. 5 madde eksik olduğu) için otomatik puanlama devre dışıdır.',
    timeframe: 'Son 4 hafta',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Güleç MY, Güleç H, Şimşek G, Turhan M, Sünbül EA. Psychometric properties of the Turkish version of the Patient Health Questionnaire-Somatic, Anxiety, and Depressive Symptoms (PHQ-SADS) / PHQ-15 Türkçe uyarlama doğrulaması gerekir.',
    licenseNote: 'Pfizer Inc. (Kroenke et al., 2002) açık formdur ancak burada yalnızca 10/15 madde bulunduğu için skorlama kapatılmıştır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal PHQ-15 15 maddeden (0–30 puan) oluşur; 5 madde eksik olduğundan 0–20 üzerinden yapılan kesme değerlendirmesi geçersizdir.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (10/15) nedeniyle puanlama kapalıdır.',
    limitations: [
      'Somatik belirti puanı yüksekliği öncelikle altta yatan organik tıbbi hastalıkların ekartasyonunu gerektirir.'
    ],
    questions: [
      { id: 1, text: '15 bedensel semptom alanı (mide, sırt, eklem, adet ağrısı, baş ağrısı, göğüs ağrısı, baş dönmesi, bayılma, çarpıntı, nefes darlığı, cinsel ağrı, bağırsak, bulantı/gaz, yorgunluk, uyku)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 30, severity: 'Orijinal 15 Maddelik PHQ-15 Referansı (0–30 Puan)', actionAdvice: 'Tam 15 maddelik uygulamada 0–4 minimal, 5–9 hafif, 10–14 orta, 15–30 yüksek somatik belirti şiddeti olarak tanımlanır.' }
    ],
    reference: 'Kroenke K, Spitzer RL, Williams JB. Psychosom Med. 2002;64(2):258-266.',
    references: [
      'Kroenke K, Spitzer RL, Williams JB. Psychosom Med. 2002;64(2):258-266. DOI: 10.1097/00006842-200203000-00008'
    ]
  },
  {
    id: 'sascr',
    code: 'SASC-R',
    name: 'Çocuklar İçin Sosyal Anksiyete Ölçeği — Yenilenmiş (SASC-R)',
    officialName: 'Social Anxiety Scale for Children-Revised (SASC-R)',
    officialVersion: '18 Maddelik (5\'li Likert, 18–90 Puan) Çocuk Öz-Bildirim Ölçeği',
    officialItemCount: 18,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'İlköğretim ve erken ergenlik dönemi çocuklar',
    ageRange: '7–13 yaş',
    category: 'Anksiyete Ölçekleri',
    targetCondition: 'Çocuklarda Sosyal Anksiyete',
    description:
      'Orijinal SASC-R 18 maddeden ve 5 basamaklı Likert puanlamasından oluşur. Arayüzde yalnızca 6 madde ve 3 basamaklı özet puanlama yer aldığı için puanlama devre dışıdır.',
    timeframe: 'Genel okul/akran yaşamı',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Aydın A, Tekinsav Sütcü S. Çocuklar için Sosyal Anksiyete Ölçeğinin (ÇSAÖ-Y) geçerlik ve güvenirliğinin incelenmesi. Çocuk ve Gençlik Ruh Sağlığı Dergisi. 2007;14(2):79-89 (tam doğrulama gerekir).',
    licenseNote: 'Akademik çocuk psikiyatrisi ölçeğidir; tam 18 maddelik 5\'li Likert form bulunmadığından puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal SASC-R 18 madde ve 1–5 Likert puanlamasına sahiptir; 6 maddelik 1–3 uyarlama üzerinden klinik skor hesaplanamaz.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (6/18) ve bozulmuş Likert ölçeği nedeniyle puanlama kapalıdır.',
    limitations: [
      'Çocukluk çağı sosyal anksiyetesi seçici konuşmazlık, otizm spektrumu ve okul reddi gibi durumlarla klinik değerlendirme gerektirir.'
    ],
    questions: [
      { id: 1, text: 'Olumsuz Değerlendirilme Korkusu (FNE), Yeni Durumlarda Sosyal Kaçınma/Distres (SAD-New), Genel Sosyal Kaçınma (SAD-G)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 18, maxScore: 90, severity: 'Orijinal 18 Maddelik SASC-R Referansı (18–90 Puan)', actionAdvice: 'Tam 18 maddelik 5\'li Likert uygulamada alt ölçekler yaş ve cinsiyete göre değerlendirilir.' }
    ],
    reference: 'La Greca AM, Stone WL. Social Anxiety Scale for Children-Revised. J Clin Child Psychol. 1993;22(1):17-27.',
    references: [
      'La Greca AM, Stone WL. J Clin Child Psychol. 1993;22(1):17-27.',
      'Aydın A, Tekinsav Sütcü S. Çocuk ve Gençlik Ruh Sağlığı Dergisi. 2007;14(2):79-89.'
    ]
  }
];
