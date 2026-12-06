import { ClinicalScale } from '../../types';

export const DEPRESSION_SCALES: ClinicalScale[] = [
  {
    id: 'bss',
    code: 'BSS',
    name: 'Beck İntihar Düşüncesi Ölçeği (BSS / BSSI)',
    officialName: 'Beck Scale for Suicide Ideation (BSSI)',
    officialVersion: '21 Maddelik Tam Ölçek (İlk 5 Tarama + 14 Şiddet + 2 Geçmiş Girişim)',
    officialItemCount: 21,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'İntihar düşüncesi şüphesi olan ergen/erişkin hastalar',
    ageRange: '17+ yaş',
    category: 'Depresyon Ölçekleri',
    targetCondition: 'İntihar Düşüncesi ve Niyetinin Değerlendirilmesi',
    description:
      'Orijinal BSSI 21 maddeden oluşur ve ilk 5 tarama maddesine göre dallanmalı puanlama kullanır. Telif hakkı (Pearson) ve arayüzde yalnızca 10 özet madde yer alması nedeniyle otomatik puanlama devre dışıdır.',
    timeframe: 'Son 1 hafta (Madde 20–21 yaşam boyu girişim öyküsü)',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Dilbaz N, Holat H, Bayam G, Tüzer T, Şenol S. İntihar Düşüncesi Ölçeğinin geçerlik ve güvenirliği. XXXI. Ulusal Psikiyatri Kongresi; 1995 (tam birincil dergi makalesi doğrulanmalıdır).',
    licenseNote: 'Beck Scale for Suicide Ideation (BSSI) telif hakkı Pearson Assessments / Beck Institute\'e aittir.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal BSSI 21 maddeden (ve 5 maddelik ön tarama geçiş kuralından) oluşur ve Pearson telif koruması altındadır; 10 maddelik özet üzerinden skor üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve eksik madde nedeniyle puanlama kapalıdır.',
    safetyAlertMessage:
      'KRİTİK GÜVENLİK UYARISI: Hiçbir ölçek puanı tek başına intihar riskini dışlayamaz veya yatış/taburculuk kararına tek başına dayanak yapılamaz. Kendine zarar verme düşüncesi, planı veya acil kriz varlığında hemen 112 Acil veya en yakın acil servise başvurulmalıdır.',
    limitations: [
      'Hiçbir intihar tarama/şiddet ölçeği intihar davranışını kesin olarak öngörmez (NICE NG225).',
      'Kapsamlı yüz yüze psikososyal risk değerlendirmesi ve güvenlik planlaması ölçek puanından bağımsız olarak yapılmalıdır.'
    ],
    questions: [
      { id: 1, text: 'Yaşam/ölüm dengesi, aktif/pasif istek, süre, kontrol, caydırıcı etkenler, plan ve hazırlık boyutları (21 maddelik tam form özeti)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 38, severity: 'Orijinal 21 Maddelik BSSI Referansı (0–38 Puan, Madde 1–19 Toplamı)', actionAdvice: 'Ölçek puanı tek başına triyaj, taburculuk veya istemsiz yatış belirleyicisi değildir; klinik güvenlik değerlendirmesi esastır.' }
    ],
    reference: 'Beck AT, Kovacs M, Weissman A. Assessment of suicidal intention: The Scale for Suicide Ideation. J Consult Clin Psychol. 1979;47(2):343-352.',
    references: [
      'Beck AT, Kovacs M, Weissman A. J Consult Clin Psychol. 1979;47(2):343-352.',
      'NICE Guideline NG225: Self-harm: assessment, management and preventing recurrence. 2022.'
    ]
  },
  {
    id: 'edsdo',
    code: 'EDSDÖ / EPDS',
    name: 'Edinburgh Doğum Sonrası Depresyon Ölçeği (EDSDÖ / EPDS)',
    officialName: 'Edinburgh Postnatal Depression Scale (EPDS)',
    officialVersion: '10 Maddelik Tam Öz-Bildirim Ölçeği (0–30 Puan)',
    officialItemCount: 10,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Gebeler ve doğum sonrası (postpartum) dönemdeki anneler',
    ageRange: 'Doğurganlık çağındaki erişkinler',
    category: 'Depresyon Ölçekleri',
    targetCondition: 'Perinatal / Postpartum Depresyon Taraması',
    description:
      'Gebelik ve doğum sonrası dönemde depresif belirtileri somatik yakınmalardan (yorgunluk, uyku/iştah değişimi) bağımsız olarak taramak için geliştirilmiş 10 maddelik standart tarama ölçeğidir. Tarama sonucudur; tek başına tanı koydurmaz.',
    timeframe: 'Son 7 gün',
    turkishFormStatus: 'Tam ve geçerli açık form',
    turkishValidationRef: 'Aydın N, İnandı T, Yiğit A, Hodoglugil NN. Validation of the Turkish version of the Edinburgh Postnatal Depression Scale among women within their first postpartum year. Soc Psychiatry Psychiatr Epidemiol. 2004;39(6):483-486; Engindeniz AN, et al. 1996.',
    licenseNote: 'Cox JL, Holden JM, Sagovsky R (1987); özgün yazar ve yayın atfıyla ticari olmayan klinik ve akademik taramada ücretsiz kullanım izni mevcuttur (değişiklik yapılmaksızın).',
    scoringEnabled: true,
    validationStatus: 'active',
    scoringMode: 'sum',
    missingItemRule: 'Toplam puan ve kesme değerlendirmesi için 10 maddenin tamamının yanıtlanması gerekir; ancak 10. madde > 0 işaretlendiğinde ölçek bitmeden anında perinatal güvenlik uyarısı gösterilir.',
    safetyAlertQuestionIds: [10],
    safetyAlertMessage:
      'ACİL PERİNATAL GÜVENLİK UYARISI (10. Madde): Kendine veya bebeğe zarar verme düşüncesi bildirildiğinde toplam puan beklenmeden aynı gün acil psikiyatrik değerlendirme, anne-bebek güvenliği ve gerekirse 112 / acil servis başvurusu sağlanmalıdır.',
    limitations: [
      'EPDS bir tarama ölçeğidir; kesin majör depresyon veya postpartum psikoz tanısı klinik görüşme ile konur.',
      'Doğum sonrası ilk 2 haftadaki geçici "annelik hüznü" (maternity blues) ile postpartum depresyon ayrımı klinik izlemle yapılmalıdır.',
      'Madde 3, 5, 6, 7, 8, 9, 10 ters (3→0) puanlıdır; sistem seçenek değerleri buna göre kodlanmıştır.'
    ],
    questions: [
      { id: 1, text: 'Gülebiliyor ve olayların komik tarafını görebiliyorum', options: [{ label: 'Her zaman olduğu kadar (0)', value: 0 }, { label: 'Şimdi pek o kadar değil (1)', value: 1 }, { label: 'Kesinlikle şimdi o kadar değil (2)', value: 2 }, { label: 'Artık hiç değil (3)', value: 3 }] },
      { id: 2, text: 'Geleceğe hevesle bakabiliyorum', options: [{ label: 'Her zaman olduğu kadar (0)', value: 0 }, { label: 'Eskisinden biraz daha az (1)', value: 1 }, { label: 'Eskisinden kesinlikle daha az (2)', value: 2 }, { label: 'Neredeyse hiç (3)', value: 3 }] },
      { id: 3, text: 'Bir şeyler ters gittiğinde kendimi gereksiz yere suçluyorum', options: [{ label: 'Evet, çoğu zaman (3)', value: 3 }, { label: 'Evet, bazen (2)', value: 2 }, { label: 'Pek sık değil (1)', value: 1 }, { label: 'Hayır, hiçbir zaman (0)', value: 0 }] },
      { id: 4, text: 'Nedensiz yere kendimi endişeli veya kaygılı hissediyorum', options: [{ label: 'Hayır, hiç (0)', value: 0 }, { label: 'Pek az (1)', value: 1 }, { label: 'Evet, bazen (2)', value: 2 }, { label: 'Evet, çok sık (3)', value: 3 }] },
      { id: 5, text: 'İyi bir neden yokken içimi bir korku veya panik kaplıyor', options: [{ label: 'Evet, oldukça fazla (3)', value: 3 }, { label: 'Evet, bazen (2)', value: 2 }, { label: 'Pek sık değil (1)', value: 1 }, { label: 'Hayır, hiç (0)', value: 0 }] },
      { id: 6, text: 'Her şey üstüme üstüme geliyor, işlerin altından kalkamıyorum', options: [{ label: 'Evet, çoğu zaman baş edemiyorum (3)', value: 3 }, { label: 'Bazen eskisi kadar iyi baş edemiyorum (2)', value: 2 }, { label: 'Hayır, çoğu zaman baş edebiliyorum (1)', value: 1 }, { label: 'Hayır, her zamanki gibi başa çıkıyorum (0)', value: 0 }] },
      { id: 7, text: 'O kadar mutsuzum ki uyumakta zorlanıyorum', options: [{ label: 'Evet, çoğu zaman (3)', value: 3 }, { label: 'Evet, bazen (2)', value: 2 }, { label: 'Pek sık değil (1)', value: 1 }, { label: 'Hayır, hiç (0)', value: 0 }] },
      { id: 8, text: 'Kendimi üzüntülü veya perişan hissediyorum', options: [{ label: 'Evet, çoğu zaman (3)', value: 3 }, { label: 'Evet, oldukça sık (2)', value: 2 }, { label: 'Pek sık değil (1)', value: 1 }, { label: 'Hayır, hiç (0)', value: 0 }] },
      { id: 9, text: 'O kadar mutsuzum ki ağlıyorum', options: [{ label: 'Evet, çoğu zaman (3)', value: 3 }, { label: 'Evet, oldukça sık (2)', value: 2 }, { label: 'Yalnızca ara sıra (1)', value: 1 }, { label: 'Hayır, asla (0)', value: 0 }] },
      { id: 10, text: 'Kendime zarar verme düşüncesi aklıma geldi', options: [{ label: 'Evet, oldukça sık (3)', value: 3 }, { label: 'Bazen (2)', value: 2 }, { label: 'Pek seyrek (1)', value: 1 }, { label: 'Asla (0)', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 9, severity: 'Tarama Eşiği Altı', actionAdvice: 'Klinik perinatal depresyon tarama eşiğinin altındadır. Yakınma sürerse 2 hafta içinde yeniden değerlendirme ve rutin doğum sonrası takip önerilir.' },
      { minScore: 10, maxScore: 12, severity: 'Sınırda / Olası Perinatal Depresyon Riski', actionAdvice: 'Uluslararası 9/10 duyarlılık eşiği üzerindedir; psikososyal destek, uyku yükü değerlendirmesi ve 2 hafta içinde tekrar tarama ile hekim görüşmesi önerilir.' },
      { minScore: 13, maxScore: 30, severity: 'Pozitif Tarama (Olası Klinik Perinatal Depresyon)', actionAdvice: 'Türkiye validasyon kesme puanı (>=13) üzerindedir. Kesin tanı, emzirme güvenliği ve bireyselleştirilmiş tedavi planı için psikiyatri uzmanı değerlendirmesi gerekir.' }
    ],
    reference: 'Cox JL, Holden JM, Sagovsky R. Detection of postnatal depression. Br J Psychiatry. 1987;150:782-786; Aydın N, et al. Soc Psychiatry Psychiatr Epidemiol. 2004.',
    references: [
      'Cox JL, Holden JM, Sagovsky R. Br J Psychiatry. 1987;150:782-786.',
      'Aydın N, İnandı T, Yiğit A, Hodoglugil NN. Soc Psychiatry Psychiatr Epidemiol. 2004;39(6):483-486.'
    ]
  },
  {
    id: 'gds30',
    code: 'GDS-30 / GDS-15',
    name: 'Geriatrik Depresyon Ölçeği (GDS-30)',
    officialName: 'Geriatric Depression Scale (GDS-30)',
    officialVersion: '30 Maddelik Uzun Form (Ertan 1997) / 15 Maddelik Kısa Form (Durmaz 2018)',
    officialItemCount: 30,
    administrationType: 'Öz-bildirim',
    targetPopulation: '65 yaş ve üzeri geriatrik bireyler',
    ageRange: '65+ yaş',
    category: 'Depresyon Ölçekleri',
    targetCondition: 'İleri Yaş Depresyon Taraması',
    description:
      'Orijinal GDS-30 30 maddeden oluşurken burada 15 madde yer almakta ve kesme aralıkları 30 maddelik uzun form ile 15 maddelik kısa form arasında uyumsuzluk göstermektedir; bu nedenle otomatik puanlama kapalıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Ertan T, Eker E, Şar V. Geriatrik Depresyon Ölçeğinin Türk yaşlı nüfusunda geçerlilik ve güvenilirliği. Nöropsikiyatri Arşivi. 1997;34(2):62-71 (30 maddelik form).',
    licenseNote: 'Yesavage JA et al. (1982) kamu malı araştırma ölçeğidir; ancak madde sayısı ile başlık/kesme puanı tutarsızlığı giderilene dek puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Ölçek GDS-30 (30 madde) adıyla listelenmesine rağmen 15 madde içermekte ve kesme puanı aralığı GDS-15 ile GDS-30 arasında uyumsuz olduğundan devre dışıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Form sürümü ve madde uyumsuzluğu nedeniyle puanlama kapalıdır.',
    limitations: [
      'İleri derecede demansı olan hastalarda GDS öz-bildirim güvenilirliği düşer.',
      'Tam 30 maddelik GDS-30 kesme noktaları (0–10 normal, 11–13 olası, >=14 kesin) ile GDS-15 (>=5/6) kesme noktaları birbirine karıştırılmamalıdır.'
    ],
    questions: [
      { id: 1, text: 'Hayat memnuniyeti, ilgi kaybı, umutsuzluk, hafıza kaygısı ve enerjiyi değerlendiren 30 Evet/Hayır maddesi (özet)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 30, severity: 'Orijinal 30 Maddelik GDS-30 Referansı (0–30 Puan)', actionAdvice: 'Ertan ve ark. (1997) GDS-30 uyarlamasında >=14 kesin, 11–13 olası depresyon; GDS-15 (Durmaz ve ark. 2018) için ayrı kısa form normları kullanılmalıdır.' }
    ],
    reference: 'Yesavage JA, et al. J Psychiatr Res. 1982;17(1):37-49; Ertan T, Eker E, Şar V. Nöropsikiyatri Arşivi. 1997.',
    references: [
      'Yesavage JA, Brink TL, Rose TL, et al. J Psychiatr Res. 1982;17(1):37-49.',
      'Ertan T, Eker E, Şar V. Nöropsikiyatri Arşivi. 1997;34(2):62-71.'
    ]
  },
  {
    id: 'hamd',
    code: 'HAM-D-17',
    name: 'Hamilton Depresyon Derecelendirme Ölçeği (HAM-D-17)',
    officialName: 'Hamilton Depression Rating Scale (HDRS / HAM-D 17-Item)',
    officialVersion: '17 Maddelik Yapılandırılmış Klinisyen Formu (0–52 Puan)',
    officialItemCount: 17,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Tanı konmuş majör depresif epizotlu erişkin hastalar',
    ageRange: '18+ yaş',
    category: 'Depresyon Ölçekleri',
    targetCondition: 'Depresyon Şiddeti Derecelendirmesi',
    description:
      'Orijinal HAM-D-17 17 maddeden oluşur (maksimum puan 52; bazı maddeler 0–2, bazıları 0–4). Arayüzde yalnızca 8 madde yer aldığı için puanlama ve kesme eşiği hesaplaması devre dışıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Akdemir A, Örsel S, Dağ İ, Türkçapar H, İşcan N, Özbay H. Hamilton Depresyon Derecelendirme Ölçeği (HDDÖ)\'nin geçerliliği, güvenilirliği ve klinikte kullanımı. Psikiyatri Psikoloji Psikofarmakoloji (3P) Dergisi. 1996;4(4):251-259.',
    licenseNote: 'Hamilton M. (1960) klasik klinisyen ölçeğidir; tam 17 maddelik yapılandırılmış görüşme kılavuzu olmadan kısmi form skorlanamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal HAM-D-17 17 maddeden oluşur (maks 52 puan); burada 8 madde bulunduğu için kesme puanı ve yanıt/remisyon hesabı bilimsel olarak geçersizdir.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (8/17) nedeniyle puanlama kapalıdır.',
    limitations: [
      'HAM-D-17 bir tanı koyma değil şiddet derecelendirme ölçeğidir.',
      'Tam formda remisyon <=7, tedavi yanıtı >= %50 azalma olarak tanımlanır; yanıt ve remisyon kavramları aynı değildir.'
    ],
    questions: [
      { id: 1, text: 'Depresif duygudurum, suçluluk, intihar, insomni (erken/orta/geç), iş-ilgi, retardasyon, ajitasyon, psişik/somatik anksiyete, GI/genel somatik, genital belirtiler, hipokondriyazis, kilo kaybı ve içgörü (17 madde özeti)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 52, severity: 'Orijinal 17 Maddelik HAM-D Referansı (0–52 Puan)', actionAdvice: 'Tam 17 maddelik uygulamada 0–7 remisyon/normal, 8–16 hafif, 17–23 orta, >=24 ağır şiddet kategorileri (APA/Zimmerman) literatürde bildirilmektedir.' }
    ],
    reference: 'Hamilton M. A rating scale for depression. J Neurol Neurosurg Psychiatry. 1960;23(1):56-62; Akdemir A, et al. 3P Dergisi. 1996.',
    references: [
      'Hamilton M. J Neurol Neurosurg Psychiatry. 1960;23(1):56-62.',
      'Akdemir A, Örsel S, Dağ İ, Türkçapar H, İşcan N, Özbay H. 3P Dergisi. 1996;4(4):251-259.'
    ]
  },
  {
    id: 'phq9',
    code: 'PHQ-9',
    name: 'Hasta Sağlığı Anketi-9 (PHQ-9)',
    officialName: 'Patient Health Questionnaire-9 (PHQ-9)',
    officialVersion: '9 Maddelik Tam Öz-Bildirim Ölçeği (0–27 Puan)',
    officialItemCount: 9,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Birinci basamak ve psikiyatri erişkin hastaları (ergen uyarlaması PHQ-A ayrıdır)',
    ageRange: '18+ yaş',
    category: 'Depresyon Ölçekleri',
    targetCondition: 'Depresif Belirti Taraması ve Şiddet İzlemi',
    description:
      'DSM majör depresyon tanı ölçütlerinin 9 belirtisini son 2 hafta sıklığına göre (0–3) tarayan tam 9 maddelik ücretsiz ve açık erişimli öz-bildirim ölçeğidir. Klinik tanı yerine geçmez; tarama ve izlem aracıdır.',
    timeframe: 'Son 2 hafta',
    turkishFormStatus: 'Tam ve geçerli açık form',
    turkishValidationRef: 'Sarı YE, Kökoğlu B, Balcıoğlu H, Bilge U, Çolak E, Ünlüoğlu İ. Turkish reliability of the Patient Health Questionnaire-9. Biomed Res. 2016; Güleç MY, et al. (Türkçe güvenirlik/geçerlik bildirimi).',
    licenseNote: 'Pfizer Inc. (Kroenke, Spitzer & Williams, 2001) tarafından geliştirilmiş olup değişiklik yapılmaksızın klinik ve akademik kullanım için ücretsizdir.',
    scoringEnabled: true,
    validationStatus: 'active',
    scoringMode: 'sum',
    missingItemRule: 'Toplam puan ve şiddet yorumu 9 maddenin tamamı yanıtlandıktan sonra gösterilir; ancak 9. madde > 0 seçildiğinde ölçek tamamlanmadan önce anında güvenlik uyarısı tetiklenir.',
    safetyAlertQuestionIds: [9],
    safetyAlertMessage:
      'ÖZKIYIM DÜŞÜNCESİ GÜVENLİK UYARISI (9. Madde): Bu maddeye 1–3 arası puan verilmesi, kapsamlı intihar riski görüşmesi ve güvenlik planı yapılmasını gerektirir. Acil risk varsa 112 / acil psikiyatri değerlendirmesi geciktirilmemelidir.',
    limitations: [
      'PHQ-9 puanı >=10 tarama duyarlılığı sağlar ancak tek başına Majör Depresif Bozukluk tanısı koydurmaz; bipolar depresyon, yas, tıbbi nedenler ve madde kullanımı dışlanmalıdır.',
      'Tedavi kararı mutlaka yüz yüze psikiyatrik muayene ile verilir.'
    ],
    questions: [
      { id: 1, text: 'İş yapmaya karşı ilgi veya zevk duyamama', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 2, text: 'Kendini moralsiz, kederli veya umutsuz hissetme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 3, text: 'Uykuya dalmakta veya uykuyu sürdürmekte zorluk çekme ya da çok fazla uyuma', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 4, text: 'Kendini yorgun hissetme veya enerjisinin az olması', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 5, text: 'İştahın azalması ya da aşırı yemek yeme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 6, text: 'Kendini kötü hissetme ya da kendisini bir başarısızlık olarak görme veya ailesini hayal kırıklığına uğrattığını hissetme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 7, text: 'Gazete okumak veya televizyon izlemek gibi şeylere odaklanmakta zorlanma', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 8, text: 'Başkalarının fark edebileceği kadar yavaş hareket etme veya konuşma ya da tam tersine huzursuzca fazla kıpırdanıp gezinme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] },
      { id: 9, text: 'Ölmüş olmanın daha iyi olacağını düşünme ya da kendine bir şekilde zarar vermeyi düşünme', options: [{ label: 'Hiç (0)', value: 0 }, { label: 'Birkaç gün (1)', value: 1 }, { label: 'Günlerin yarısından fazla (2)', value: 2 }, { label: 'Neredeyse her gün (3)', value: 3 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 4, severity: 'Minimal / Belirti Yok Düzeyi', actionAdvice: 'Tarama puanı düşüktür; klinik şüphe yoksa rutin izlem yeterlidir. 9. madde pozitifse ayrıca güvenlik görüşmesi gerekir.' },
      { minScore: 5, maxScore: 9, severity: 'Hafif Düzey Belirti Yükü', actionAdvice: 'Hafif depresif yakınmalarla uyumludur. Psikoeğitim, aktif izlem ve işlevsellik değerlendirmesi önerilir.' },
      { minScore: 10, maxScore: 14, severity: 'Orta Düzey Belirti Yükü', actionAdvice: 'Klinik tarama eşiği (>=10) üzerindedir. Yapılandırılmış psikiyatrik değerlendirme ve psikoterapi/farmakoterapi seçeneklerinin hekimce ele alınması gerekir.' },
      { minScore: 15, maxScore: 19, severity: 'Orta-Ağır Düzey Belirti Yükü', actionAdvice: 'Belirgin depresif semptom yükü ile uyumludur. Hekim değerlendirmesi, ayırıcı tanı (bipolarite, tıbbi nedenler) ve kanıta dayalı tedavi planı gerektirir.' },
      { minScore: 20, maxScore: 27, severity: 'Ağır Düzey Belirti Yükü', actionAdvice: 'Yüksek semptom şiddeti; yüz yüze psikiyatrik muayene, ayrıntılı güvenlik/intihar değerlendirmesi ve yakın klinik izlem gerektirir.' }
    ],
    reference: 'Kroenke K, Spitzer RL, Williams JB. The PHQ-9: validity of a brief depression severity measure. J Gen Intern Med. 2001;16(9):606-613.',
    references: [
      'Kroenke K, Spitzer RL, Williams JB. J Gen Intern Med. 2001;16(9):606-613. DOI: 10.1046/j.1525-1497.2001.016009606.x',
      'Sarı YE, et al. Biomed Res. 2016;27(4).'
    ]
  },
  {
    id: 'madrs',
    code: 'MADRS',
    name: 'Montgomery-Åsberg Depresyon Değerlendirme Ölçeği (MADRS)',
    officialName: 'Montgomery-Åsberg Depression Rating Scale (MADRS)',
    officialVersion: '10 Maddelik Klinisyen Ölçeği (Her madde 0–6 arası tek ve çift tüm tam sayılar)',
    officialItemCount: 10,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Depresyon tanılı erişkin hastalar',
    ageRange: '18+ yaş',
    category: 'Depresyon Ölçekleri',
    targetCondition: 'Depresyon Şiddeti ve Tedavi Değişimine Duyarlılık',
    description:
      'Orijinal MADRS 10 maddeden oluşur ve klinisyenin ara değerleri (1, 3, 5) de kullanabildiği 0–6 arası puanlama içerir. Mevcut dijital formda ara puanlar eksik ve telifli resmi Türkçe uygulama yönergesi yer almadığı için puanlama devre dışıdır.',
    timeframe: 'Son 1 hafta',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Kara Özer S, Demir B, Tuğal Ö, Kabakçı E, Yazıcı MK. Montgomery-Åsberg Depresyon Değerlendirme Ölçeği Türkçe geçerlilik ve güvenilirliği. Türk Psikiyatri Dergisi. 2001;12(3):185-194.',
    licenseNote: 'Mapi Research Trust / SIGMA yapılandırılmış görüşme lisansına tabi olup resmi Türkçe tam uygulama yönergesi olmadan otomatik puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal MADRS maddeleri 0–6 arası ara basamakları (1, 3, 5) gerektirir ve mevcut içerik resmi yapılandırılmış görüşme/lisans doğrulamasına sahip değildir.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik ara basamak puanlaması ve lisans doğrulaması nedeniyle kapalıdır.',
    limitations: [
      '0, 2, 4, 6 seçenekleriyle sınırlandırmak orijinal MADRS klinisyen puanlama hassasiyetini bozar.',
      'Kapsamlı klinik değerlendirme olmadan kesme puanı üzerinden remisyon veya tedavi değişikliği kararı verilmemelidir.'
    ],
    questions: [
      { id: 1, text: '10 Madde: Gözlenen keder, bildirilen keder, içsel gerilim, uykunun azalması, iştah azalması, konsantrasyon güçlüğü, halsizlik, hissedememe, karamsar düşünceler, intihar düşünceleri', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 60, severity: 'Orijinal 10 Maddelik MADRS Referansı (0–60 Puan)', actionAdvice: 'Resmi 0–6 aralıklı uygulamada genellikle 0–6 normal/remisyon sınırları (veya <=10 remisyon), 7–19 hafif, 20–34 orta, >=35 ağır aralıkları literatürde yer alır.' }
    ],
    reference: 'Montgomery SA, Åsberg M. A new depression scale designed to be sensitive to change. Br J Psychiatry. 1979;134:382-389; Kara Özer S, et al. Türk Psikiyatri Derg. 2001.',
    references: [
      'Montgomery SA, Åsberg M. Br J Psychiatry. 1979;134:382-389.',
      'Kara Özer S, Demir B, Tuğal Ö, Kabakçı E, Yazıcı MK. Türk Psikiyatri Dergisi. 2001;12(3):185-194.'
    ]
  }
];
