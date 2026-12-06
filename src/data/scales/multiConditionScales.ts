import { ClinicalScale } from '../../types';

export const MULTI_CONDITION_SCALES: ClinicalScale[] = [
  {
    id: 'bfcrs',
    code: 'BFCRS',
    name: 'Bush-Francis Katatoni Derecelendirme Ölçeği (BFCRS)',
    officialName: 'Bush-Francis Catatonia Rating Scale (BFCRS)',
    officialVersion: '23 Maddeli Tam Klinisyen Derecelendirme Ölçeği (İlk 14 madde tarama: BFCSI)',
    officialItemCount: 23,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Katatoni şüphesi olan erişkin hastalar',
    ageRange: '18+ yaş (özel popülasyonlarda uyarlanmış klinik muayene)',
    category: 'Çoklu Durum Ölçekleri',
    targetCondition: 'Katatoni Taraması ve Şiddet Değerlendirmesi',
    description:
      'Katatonik sendromun ilk 14 maddelik tarama (BFCSI) ve 23 maddelik tam şiddet değerlendirmesi için yapılandırılmış klinisyen muayene ölçeğidir. Bu modülde yalnızca özet alan başlıkları bilgilendirme amaçlı sunulmaktadır; tam 23 madde yer almadığı için puanlama devre dışıdır.',
    timeframe: 'Muayene anı ve son 24 saat',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Resmi ve tam 23 maddelik Türkçe geçerlik/puanlama formu bu arayüzde yer almamaktadır (Doğrulanması gereken alan).',
    licenseNote: 'Akademik klinik literatürde yayımlanmış standart muayene protokolüdür; bu sitede tam 23 madde bulunmadığından skor üretimi kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal BFCRS 23 maddeden (ilk 14 madde tarama) oluşur; burada 9 özet başlık yer aldığı için toplam puanlama ve kesme eşiği hesaplanması geçersizdir.',
    scoringMode: 'disabled',
    missingItemRule: 'Tam form kullanılmadığından puanlama kapalıdır.',
    limitations: [
      'Katatoni değerlendirmesinde yalnızca ilk 14 tarama maddesinde >= 2 pozitif bulgu tarama pozitifliği sağlar; şiddet takibi 23 maddenin tamamıyla yapılmalıdır.',
      'Malign katatoni, nöroleptik malign sendrom (NMS), otoimmün ensefalit ve non-konvülsif status epileptikus mutlaka klinik ayırıcı tanıda değerlendirilmelidir.',
      'Puanlama bu arayüzde yalnızca tam 23 maddelik resmi muayene formunun yerini tutmaz; bilgilendirme modundadır.'
    ],
    questions: [
      {
        id: 1,
        text: 'Eksitasyon / Ajitasyon: Amaca yönelik olmayan aşırı motor aktivite',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '1: Hafif', value: 1 },
          { label: '2: Orta', value: 2 },
          { label: '3: Ağır', value: 3 }
        ]
      },
      {
        id: 2,
        text: 'Hareketsizlik / Stupor: Motor yanıtsızlık, uyarılara belirgin tepkisizlik',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '1: Hafif', value: 1 },
          { label: '2: Orta', value: 2 },
          { label: '3: Ağır', value: 3 }
        ]
      },
      {
        id: 3,
        text: 'Mutizm: Sözel yanıtsızlık veya aşırı azalmış konuşma',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '1: Hafif', value: 1 },
          { label: '2: Orta', value: 2 },
          { label: '3: Tam mutizm', value: 3 }
        ]
      },
      {
        id: 4,
        text: 'Bakakalma (Staring): Sabit, donuk bakış, göz kırpmada azalma',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '1: <1 dakika', value: 1 },
          { label: '2: 1-5 dakika', value: 2 },
          { label: '3: >5 dakika', value: 3 }
        ]
      },
      {
        id: 5,
        text: 'Postür Alma (Katalepsi): Yerçekimine karşı garip postürü koruma',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '1: <1 dakika', value: 1 },
          { label: '2: 1-5 dakika', value: 2 },
          { label: '3: >5 dakika', value: 3 }
        ]
      },
      {
        id: 6,
        text: 'Balmumu Esnekliği (Waxy Flexibility)',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '3: Mevcut (resmi formda var/yok 0-3 değerlendirilir)', value: 3 }
        ]
      },
      {
        id: 7,
        text: 'Negativizm: Talimatlara direnç gösterme veya zıddını yapma',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '1: Hafif', value: 1 },
          { label: '2: Orta', value: 2 },
          { label: '3: Ağır', value: 3 }
        ]
      },
      {
        id: 8,
        text: 'Yankı Belirtileri (Ekolali / Ekopraksi)',
        options: [
          { label: '0: Yok', value: 0 },
          { label: '1: Ara sıra', value: 1 },
          { label: '2: Sık', value: 2 },
          { label: '3: Sürekli', value: 3 }
        ]
      },
      {
        id: 9,
        text: 'Otonomik Anormallik (Ateş, kan basıncı/nabız/solunum veya terleme değişimi)',
        options: [
          { label: '0: Normal', value: 0 },
          { label: '1: 1 parametre', value: 1 },
          { label: '2: 2 parametre', value: 2 },
          { label: '3: >=3 parametre', value: 3 }
        ]
      }
    ],
    interpretation: [
      { minScore: 0, maxScore: 69, severity: 'Orijinal Tam 23 Maddelik BFCRS Referansı (0–69 Puan)', actionAdvice: 'Tarama için ilk 14 maddeden en az 2 tanesinin pozitif olması gerekir; tedavi kararları (lorazepam testi, antipsikotik kesilmesi veya EKT değerlendirmesi) yalnızca tam yatak başı muayene ile klinisyen tarafından verilir.' }
    ],
    reference: 'Bush G, Fink M, Petrides G, Dowling F, Francis A. Catatonia. I. Rating scale and standardized examination. Acta Psychiatr Scand. 1996;93(2):129-136.',
    references: [
      'Bush G, Fink M, Petrides G, Dowling F, Francis A. Acta Psychiatr Scand. 1996;93(2):129-136. DOI: 10.1111/j.1600-0447.1996.tb09814.x',
      'Rogers JP, et al. Evidence-based consensus guidelines for the management of catatonia (BAP). J Psychopharmacol. 2023.'
    ]
  },
  {
    id: 'cgi',
    code: 'CGI',
    name: 'Klinik Global İzlenim Ölçeği (CGI)',
    officialName: 'Clinical Global Impression (CGI) Scale',
    officialVersion: 'NIMH ECDEU 1976 — CGI-S (Severity) ve CGI-I (Improvement) Ayrı Alt Ölçekleri',
    officialItemCount: 2,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Tüm psikiyatrik bozukluklarda klinisyen küresel değerlendirmesi',
    ageRange: 'Tüm yaş grupları (klinisyen gözlemi)',
    category: 'Çoklu Durum Ölçekleri',
    targetCondition: 'Global Hastalık Şiddeti (CGI-S) ve Tedaviye Göre Global Değişim (CGI-I)',
    description:
      'Klinisyenin mevcut genel hastalık şiddetini (CGI-S, 1–7) ve tedavi başlangıcına göre genel değişimi (CGI-I, 1–7) iki bağımsız 7 puanlı ölçekte değerlendirdiği kamu malı uluslararası referans araçtır. CGI-S ve CGI-I asla toplanmaz; ayrı ayrı raporlanır.',
    timeframe: 'CGI-S: Mevcut klinik durum / CGI-I: Tedavi başlangıcına kıyasla değişim',
    turkishFormStatus: 'Tam ve geçerli açık form',
    turkishValidationRef: 'Guy W (1976) ECDEU Assessment Manual; Türkiye klinik araştırmalarında yaygın kullanılan standart klinisyen puanlama çerçevesi.',
    licenseNote: 'NIMH ECDEU (1976) kamu malı (public domain) ölçeğidir; serbestçe kullanılabilir.',
    scoringEnabled: true,
    validationStatus: 'active',
    scoringMode: 'cgi_dual',
    missingItemRule: 'CGI-S ve CGI-I bağımsız iki boyuttur ve asla toplanmaz. İlk vizitte yalnızca CGI-S, izlemde ise her ikisi ayrı ayrı raporlanır.',
    limitations: [
      'CGI-S ve CGI-I puanları matematiksel olarak toplanarak bileşik skor üretilemez.',
      'CGI-I puanı tedavi öncesi bazal değerlendirme olmadan tek başına yorumlanmamalıdır.',
      'Klinisyenin hastalık grubundaki klinik deneyimine dayalı küresel yargısını yansıtır; özgül semptom ölçeklerinin yerini almaz.'
    ],
    questions: [
      {
        id: 1,
        subscale: 'CGI-S (Şiddet)',
        text: 'CGI-S (Hastalık Şiddeti): Bu hasta popülasyonundaki klinik deneyiminize göre, hastanın ruhsal rahatsızlığı şu anda ne kadar şiddetlidir?',
        options: [
          { label: '1: Normal, hiç hasta değil', value: 1 },
          { label: '2: Sınırda ruhsal rahatsızlık', value: 2 },
          { label: '3: Hafif derecede hasta', value: 3 },
          { label: '4: Orta derecede hasta', value: 4 },
          { label: '5: Belirgin derecede hasta', value: 5 },
          { label: '6: Ağır derecede hasta', value: 6 },
          { label: '7: En ağır derecede hastalar arasında', value: 7 }
        ]
      },
      {
        id: 2,
        subscale: 'CGI-I (İyileşme)',
        text: 'CGI-I (Global İyileşme): Tedavi başlangıcındaki durumuna kıyasla hastanın genel durumunda ne kadar değişim oldu?',
        options: [
          { label: '1: Çok fazla düzeldi', value: 1 },
          { label: '2: Belirgin düzeldi', value: 2 },
          { label: '3: Minimal düzeldi', value: 3 },
          { label: '4: Değişiklik yok', value: 4 },
          { label: '5: Minimal kötüleşti', value: 5 },
          { label: '6: Belirgin kötüleşti', value: 6 },
          { label: '7: Çok fazla kötüleşti', value: 7 }
        ]
      }
    ],
    interpretation: [
      { minScore: 1, maxScore: 2, severity: 'CGI-S 1–2 / CGI-I 1–2: Normal-Sınırda Şiddet veya Belirgin Düzelme', actionAdvice: 'CGI-S ve CGI-I puanları ayrı okunmalıdır: CGI-I <= 2 genellikle klinik yanıtı, CGI-S <= 2 hafif/sınırda durumu gösterir. İzlem ve tedavi planı hekim tarafından sürdürülür.' },
      { minScore: 3, maxScore: 4, severity: 'CGI-S 3–4 / CGI-I 3–4: Hafif-Orta Şiddet veya Minimal/Değişmeyen Seyir', actionAdvice: 'CGI-S 3–4 hafif-orta hastalık şiddetini; CGI-I 3–4 ise minimal düzelme veya stabil/değişmemiş durumu ifade eder. Tedavi yanıtı ve psikososyal etkenler gözden geçirilir.' },
      { minScore: 5, maxScore: 7, severity: 'CGI-S 5–7 / CGI-I 5–7: Belirgin-Ağır Şiddet veya Klinik Kötüleşme', actionAdvice: 'CGI-S >= 5 ağır klinik şiddeti; CGI-I >= 5 bazale göre kötüleşmeyi gösterir. Risk değerlendirmesi, komorbiditeler ve tedavi revizyonu hekim tarafından değerlendirilir.' }
    ],
    reference: 'Guy W. ECDEU Assessment Manual for Psychopharmacology. Rockville, MD: US Department of Health, Education, and Welfare, NIMH; 1976.',
    references: [
      'Guy W. ECDEU Assessment Manual for Psychopharmacology. DHEW Pub No. (ADM) 76-338. NIMH; 1976.',
      'Busner J, Targum SD. The Clinical Global Impressions Scale: Applying a research tool in clinical practice. Psychiatry (Edgmont). 2007;4(7):28-37.'
    ]
  },
  {
    id: 'ddo',
    code: 'DRS-R-98',
    name: 'Deliryum Derecelendirme Ölçeği (DRS-R-98)',
    officialName: 'Delirium Rating Scale-Revised-98 (DRS-R-98)',
    officialVersion: '16 Maddeli Tam Ölçek (13 Şiddet + 3 Tanısal Madde)',
    officialItemCount: 16,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Deliryum şüphesi olan erişkin hastalar',
    ageRange: '18+ yaş (genellikle geriatrik/hastane yatan hastalar)',
    category: 'Çoklu Durum Ölçekleri',
    targetCondition: 'Deliryum Şiddeti ve Ayırıcı Tanı Değerlendirmesi',
    description:
      'Orijinal DRS-R-98 13 şiddet maddesi (0–39) ve 3 tanısal maddeden (toplam 16 madde, 0–46 puan) oluşur. Bu modülde yalnızca 7 özet alan bulunduğundan otomatik puanlama ve tanı eşiği hesaplaması devre dışıdır.',
    timeframe: 'Son 24 saatlik klinik gözlem',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'DRS-R-98 Türkçe form geçerliği ve tam 16 maddelik puanlama anahtarı birincil Türkçe validasyon yayını üzerinden doğrulanmalıdır.',
    licenseNote: 'Ölçek telifi Paula Trzepacz ve ilgili telif sahiplerine tabidir; ayrıca burada tam 16 madde yer almadığından puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal DRS-R-98 16 maddeden (13 şiddet + 3 tanısal madde) oluşur; 7 maddelik özet üzerinden kesme puanı hesaplanamaz.',
    scoringMode: 'disabled',
    missingItemRule: 'Tam form bulunmadığından puanlama kapalıdır.',
    limitations: [
      'Deliryum tıbbi bir acildir; tarama ölçeği sonucu beklenmeden altta yatan enfeksiyon, hipoksi, metabolik/ilaç nedenleri araştırılmalıdır.',
      'Demans ve hipoaktif deliryum ayrımında temel bilişsel öykü (bazal durum) olmadan yalnızca kesitsel gözlem yanıltıcı olabilir.'
    ],
    questions: [
      { id: 1, text: 'Uyku-Uyanıklık Döngüsü Bozukluğu', options: [{ label: '0: Yok', value: 0 }, { label: '1: Hafif', value: 1 }, { label: '2: Orta', value: 2 }, { label: '3: Ağır', value: 3 }] },
      { id: 2, text: 'Algı Bozuklukları ve Halüsinasyonlar', options: [{ label: '0: Yok', value: 0 }, { label: '1: Yanılsama', value: 1 }, { label: '2: Orta', value: 2 }, { label: '3: Ağır', value: 3 }] },
      { id: 3, text: 'Sanrılar (Hezeyanlar)', options: [{ label: '0: Yok', value: 0 }, { label: '1: Hafif', value: 1 }, { label: '2: Orta', value: 2 }, { label: '3: Ağır', value: 3 }] },
      { id: 4, text: 'Duygulanım Labilitesi', options: [{ label: '0: Yok', value: 0 }, { label: '1: Hafif', value: 1 }, { label: '2: Orta', value: 2 }, { label: '3: Ağır', value: 3 }] },
      { id: 5, text: 'Psikomotor Aktivite (Retardasyon / Ajitasyon)', options: [{ label: '0: Normal', value: 0 }, { label: '1: Hafif', value: 1 }, { label: '2: Orta', value: 2 }, { label: '3: Ağır', value: 3 }] },
      { id: 6, text: 'Dikkat ve Konsantrasyon Bozukluğu', options: [{ label: '0: Normal', value: 0 }, { label: '1: Hafif', value: 1 }, { label: '2: Orta', value: 2 }, { label: '3: Ağır', value: 3 }] },
      { id: 7, text: 'Belirtilerin Başlangıcı ve Dalgalanması', options: [{ label: '0: Stabil', value: 0 }, { label: '1: Hafif', value: 1 }, { label: '2: Dalgalı', value: 2 }, { label: '3: Akut/belirgin', value: 3 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 46, severity: 'Orijinal 16 Maddelik DRS-R-98 Referansı (0–46 Toplam / 0–39 Şiddet)', actionAdvice: 'Tam ölçekte >=15 şiddet veya >=17.75 toplam puanlar deliryum lehine bildirilmiştir; tanı tıbbi etiyoloji incelemesi ve klinik muayene ile konur.' }
    ],
    reference: 'Trzepacz PT, Mittal D, Torres R, Yang M, Jimerson DC. Validation of the Delirium Rating Scale-Revised-98. J Neuropsychiatry Clin Neurosci. 2001;13(2):229-242.',
    references: [
      'Trzepacz PT, et al. J Neuropsychiatry Clin Neurosci. 2001;13(2):229-242. DOI: 10.1176/jnp.13.2.229'
    ]
  },
  {
    id: 'hado',
    code: 'HADÖ',
    name: 'Hastane Anksiyete ve Depresyon Ölçeği (HADÖ / HADS)',
    officialName: 'Hospital Anxiety and Depression Scale (HADS)',
    officialVersion: '14 Maddelik Orijinal Ölçek (7 Anksiyete + 7 Depresyon)',
    officialItemCount: 14,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Bedensel hastalığı olan ve ayaktan başvuran hastalar',
    ageRange: '16+ yaş (erişkin)',
    category: 'Çoklu Durum Ölçekleri',
    targetCondition: 'Anksiyete (HAD-A) ve Depresyon (HAD-D) Alt Boyutları Taraması',
    description:
      'HADS, somatik belirtilerden arındırılmış 7 anksiyete ve 7 depresyon maddesi (toplam 14 madde) içerir. Telif hakkı kısıtlaması ve arayüzde yalnızca 10 madde bulunması nedeniyle puanlama devre dışıdır.',
    timeframe: 'Geçen hafta',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Aydemir Ö, Güvenir T, Küey L, Kültür S. Hastane Anksiyete ve Depresyon Ölçeği Türkçe formunun geçerlilik ve güvenilirlik çalışması. Türk Psikiyatri Dergisi. 1997;8(4):280-287.',
    licenseNote: 'HADS (Zigmond & Snaith, 1983) telif hakkı GL Assessment Ltd. / Mapi Research Trust tarafından yönetilmektedir; resmi lisanssız çoğaltma ve skorlama yapılamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal ölçek 14 maddedir (burada 10 madde mevcut) ve GL Assessment / Mapi Research Trust telif izni gerektirdiği için etkileşimli puanlama kapatılmıştır.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif kısıtlı ve eksik madde nedeniyle puanlama kapalıdır.',
    limitations: [
      'HADS toplam tek bir skor olarak yorumlanmaz; Anksiyete (0–21) ve Depresyon (0–21) alt puanları ayrı hesaplanır.',
      'Aydemir ve ark. (1997) Türkiye çalışmasında HAD-A kesme puanı 10/11, HAD-D kesme puanı 7/8 olarak bildirilmiştir.'
    ],
    questions: [
      { id: 1, subscale: 'Anksiyete', text: 'Gerginlik / patlayacak gibi hissetme (Madde özeti)', options: [{ label: '0', value: 0 }, { label: '1', value: 1 }, { label: '2', value: 2 }, { label: '3', value: 3 }] },
      { id: 2, subscale: 'Depresyon', text: 'Zevk alma kapasitesi (Madde özeti)', options: [{ label: '0', value: 0 }, { label: '1', value: 1 }, { label: '2', value: 2 }, { label: '3', value: 3 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 21, severity: 'Orijinal 14 Maddelik HADÖ Referansı (HAD-A 0–21 / HAD-D 0–21)', actionAdvice: 'Resmi lisanslı Türkçe form uygulamasında alt ölçekler ayrı puanlanır; yüksek puanlar klinik değerlendirme gerektirir.' }
    ],
    reference: 'Zigmond AS, Snaith RP. The hospital anxiety and depression scale. Acta Psychiatr Scand. 1983;67(6):361-370; Aydemir Ö, et al. Türk Psikiyatri Derg. 1997.',
    references: [
      'Zigmond AS, Snaith RP. Acta Psychiatr Scand. 1983;67(6):361-370.',
      'Aydemir Ö, Güvenir T, Küey L, Kültür S. Türk Psikiyatri Dergisi. 1997;8(4):280-287.'
    ]
  },
  {
    id: 'scl90',
    code: 'SCL-90-R',
    name: 'SCL-90-R Psikolojik Belirti Tarama Listesi',
    officialName: 'Symptom Checklist-90-Revised (SCL-90-R)',
    officialVersion: '90 Maddelik Çok Boyutlu Belirti Tarama Envanteri',
    officialItemCount: 90,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Genel psikiyatri ve toplum örneklemi',
    ageRange: '13+ yaş / erişkin',
    category: 'Çoklu Durum Ölçekleri',
    targetCondition: '9 Boyut ve Genel Semptom İndeksi (GSI / PST / PSDI)',
    description:
      'SCL-90-R, 90 maddeden oluşan ve Genel Semptom İndeksi (GSI = toplam/90) ile 9 alt boyutu ölçen telif korumalı bir envanterdir. Bu sayfada yalnızca alan özeti yer almakta olup puanlama kapalıdır.',
    timeframe: 'Son 7 gün',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Dağ İ. Belirti Tarama Listesi (SCL-90-R)\'nin üniversite öğrencileri için güvenirliği ve geçerliği. Türk Psikiyatri Dergisi. 1991;2(1):5-12.',
    licenseNote: 'SCL-90-R (Derogatis) telif hakları NCS Pearson, Inc. firmasına aittir; lisanssız elektronik form ve otomatik puanlama yapılamaz.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal ölçek 90 maddedir ve Pearson Assessments telif koruması altındadır; 10 maddelik özet üzerinden GSI veya alt ölçek skoru üretilemez.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve 90 maddelik tam form gereği puanlama kapalıdır.',
    limitations: [
      'SCL-90-R doğrudan tanı koymaz; psikolojik sıkıntı (distress) düzeyini indeksler (GSI, PST, PSDI) üzerinden gösterir.',
      '10 maddelik örneklem ile GSI puanı üretmek psikometrik olarak geçersizdir.'
    ],
    questions: [
      { id: 1, subscale: '9 Boyut Özeti', text: 'Somatizasyon, Obsesif-Kompulsif, Kişilerarası Duyarlık, Depresyon, Anksiyete, Öfke-Düşmanlık, Fobik Anksiyete, Paranoid Düşünce, Psikotizm ve Ek Maddeler', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 4, severity: 'Orijinal 90 Maddelik SCL-90-R GSI Referansı (0.00–4.00)', actionAdvice: 'Lisanslı tam 90 maddelik formda ortalama GSI >= 1.00 klinik distres artışı açısından değerlendirilir.' }
    ],
    reference: 'Derogatis LR. SCL-90-R Administration, Scoring, and Procedures Manual. 1994; Dağ İ. Türk Psikiyatri Derg. 1991.',
    references: [
      'Derogatis LR. SCL-90-R: Administration, Scoring and Procedures Manual-II. Towson, MD: Clinical Psychometric Research; 1983/1994.',
      'Dağ İ. Türk Psikiyatri Dergisi. 1991;2(1):5-12.'
    ]
  },
  {
    id: 'mmse',
    code: 'SMMT / MMSE',
    name: 'Standardize Mini Mental Test (SMMT / MMSE)',
    officialName: 'Mini-Mental State Examination (MMSE) / Standardize Mini Mental Test',
    officialVersion: 'Folstein (1975) 11 Görev / 30 Puanlık Yapılandırılmış Muayene',
    officialItemCount: 11,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Bilişsel bozukluk şüphesi olan erişkin ve yaşlı bireyler',
    ageRange: '18+ yaş (eğitim ve okuryazarlığa göre farklılaştırılmış versiyonlar gerekir)',
    category: 'Çoklu Durum Ölçekleri',
    targetCondition: 'Küresel Kognitif Tarama (Oryantasyon, Bellek, Dikkat, Lisan, Praksi)',
    description:
      'MMSE, yönelim, kayıt, dikkat/hesaplama, hatırlama, adlandırma, tekrarlama, 3 aşamalı komut, okuma, yazma ve şekil kopyalama basamaklarını içeren yapılandırılmış kognitif taramadır. PAR Inc. telif hakları nedeniyle etkileşimli puanlama kapalıdır.',
    timeframe: 'Muayene anı',
    turkishFormStatus: 'Telif/izin kısıtlı veya tam Türkçe form doğrulanmadı',
    turkishValidationRef: 'Güngen C, Ertan T, Eker E, Yaşar R, Engin F. Standardize Mini Mental Testin Türk toplumunda hafif demans tanısında geçerlik ve güvenilirliği. Türk Psikiyatri Dergisi. 2002;13(4):273-281.',
    licenseNote: 'MMSE telif hakkı Psychological Assessment Resources (PAR, Inc.) tarafından korunmaktadır; lisanssız elektronik skorlama yapılamaz. Alternatif olarak eğitimli uygulayıcılar için resmi onaylı Mini-Cog veya MoCA protokolleri resmi kanallarından temin edilebilir.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'MMSE (PAR, Inc.) telif hakları kapsamında izin gerektirir ve arayüzde birebir standart 11 alt görev yönergeleri yerine özet bloklar yer aldığı için puanlama kapatılmıştır.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif ve uygulama yönergesi gereği puanlama kapalıdır.',
    limitations: [
      'Okuryazarlığı düşük bireylerde veya eğitim süresine göre normlar değişir (eğitimsizler için ayrı SMMT-E formu kullanılır).',
      'Hafif bilişsel bozukluk (MCI) ve frontal/yürütücü işlev bozukluklarında tavan etkisi nedeniyle duyarlılığı sınırlıdır.',
      'Demans tanısı tek başına SMMT puanıyla konmaz; nörogörüntüleme, geri döndürülebilir metabolik nedenler ve işlevsellik değerlendirmesi şarttır.'
    ],
    questions: [
      { id: 1, text: 'Kapsanan Alanlar: Zaman Yönelimi (5), Mekan Yönelimi (5), Kayıt (3), Dikkat/Hesaplama (5), Hatırlama (3), Lisan ve Görsel-Mekansal Yapılandırma (9)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 30, severity: 'Orijinal 30 Puanlık SMMT Referansı (Eğitim Normuna Bağlı)', actionAdvice: 'Güngen ve ark. (2002) Türkiye çalışmasında hafif demans taraması için 23/24 kesme puanı bildirilmiştir; klinik tanı uzman nöroloji/psikiyatri değerlendirmesi ile konur.' }
    ],
    reference: 'Folstein MF, Folstein SE, McHugh PR. "Mini-mental state". J Psychiatr Res. 1975; Güngen C, et al. Türk Psikiyatri Derg. 2002.',
    references: [
      'Folstein MF, Folstein SE, McHugh PR. J Psychiatr Res. 1975;12(3):189-198.',
      'Güngen C, Ertan T, Eker E, Yaşar R, Engin F. Türk Psikiyatri Dergisi. 2002;13(4):273-281.'
    ]
  }
];
