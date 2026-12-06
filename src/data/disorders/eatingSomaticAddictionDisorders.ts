import { Disorder } from '../../types';

export const EATING_SOMATIC_ADDICTION_DISORDERS: Disorder[] = [
  {
    id: 'binge_eating',
    name: 'Tıkınırcasına Yeme Bozukluğu (TYB)',
    category: 'Yeme Bozuklukları',
    dsmCode: '307.51 (F50.81)',
    icd11Code: '6B82',
    summary: 'Kontrol kaybı hissiyle belirli bir sürede olağandışı miktarda yiyecek tüketilen yineleyici tıkınırcasına yeme dönemleri; Bulimiya Nervoza’dan farklı olarak düzenli telafi edici davranışlar (kusma, laksatif) görülmez.',
    coreCriteria: [
      'Ayrı zaman dilimlerinde (örn. 2 saat içinde) çoğu kişinin aynı koşullarda yiyebileceğinden belirgin ölçüde fazla yiyeceği, yeme üzerindeki kontrolün kalktığı hissiyle tüketme.',
      'Aşağıdakilerden ≥3’ü: normalden çok hızlı yeme, rahatsız edici tokluğa dek yeme, fiziksel açlık yokken büyük miktarda yeme, utançla tek başına yeme, sonrasında tiksinti/suçluluk/çökkünlük.',
      'Ortalama en az 3 ay süreyle haftada ≥1 kez tıkınırcasına yeme atağı (ICD-11 sıklık kılavuzunda birkaç ay boyunca haftada en az 1 veya benzeri düzenli örüntü).',
      'Bulimiya Nervoza’daki düzenli uygunsuz telafi edici davranışların bulunmaması.'
    ],
    durationRequired: 'DSM-5-TR: ≥3 ay süreyle ortalama haftada ≥1 atak.',
    exclusions: ['Bulimiya nervoza, Anoreksiya nervoza (tıkınırcasına yeme/çıkarma alt tipi)'],
    differentialDiagnosis: [
      { condition: 'Bulimiya Nervoza', distinguishingFeatures: 'Ataklar sonrası düzenli kendini kusturma, laksatif/diüretik kötüye kullanımı, ağır aç kalma veya aşırı egzersiz vardır.' },
      { condition: 'Normatif Aşırı Yeme / Obezite', distinguishingFeatures: 'Yeme sırasında belirgin kontrol kaybı hissi ve yoğun ruhsal sıkıntı TYB’yi sıradan porsiyon fazlalığından ayırır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Yeme bozukluklarına uyarlanmış BDT (CBT-E), Kişilerarası Terapi (IPT) ve Diyalektik Davranışçı Terapi (DBT) duygusal tetikleyicileri ve atak sıklığını azaltmada 1. sıradır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (APA / NICE NG69)' },
      { category: 'Farmakoterapi', recommendation: 'Erişkin orta-şiddetli TYB’de lisdeksamfetamin (FDA onaylı; Türkiye ruhsat/erişim durumu ayrıca doğrulanmalıdır, kötüye kullanım ve kardiyovasküler tarama şart!) veya SSRI (fluoksetin, sertralin — off-label) ve seçilmiş olgularda topiramat (off-label) değerlendirilebilir.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (APA Eating Disorders 2023)' }
    ],
    clinicalPearls: [
      'Aşırı kısıtlayıcı diyetler tıkınırcasına yeme döngüsünü biyolojik ve psikolojik olarak tetikler; tedavide kilo kaybından önce düzenli öğün örüntüsünün kurulması hedeflenir.'
    ],
    dsm5TrNotes: 'En sık görülen yeme bozukluğudur.',
    icd11Notes: 'ICD-11 (6B82) objektif miktara ek olarak öznel kontrol kaybı deneyimini de dikkate alır.',
    references: ['APA DSM-5-TR (2022)', 'APA Eating Disorders Guideline (2023)', 'NICE NG69']
  },
  {
    id: 'arfid',
    name: 'Kaçıngan / Kısıtlı Besin Alımı Bozukluğu (ARFID)',
    category: 'Yeme Bozuklukları',
    dsmCode: '307.59 (F50.82)',
    icd11Code: '6B83',
    summary: 'Kilo alma korkusu veya beden algısı bozukluğu olmaksızın duyusal hassasiyet, boğulma/kusma korkusu ya da beslenmeye ilgi azlığı nedeniyle ciddi kilo kaybı, büyüme geriliği veya beslenme yetersizliği.',
    coreCriteria: [
      'Beslenme/yeme bozukluğu sonucunda şunlardan ≥1’inin gelişmesi: belirgin kilo kaybı (çocukta beklenen kiloyu alamama), ciddi besin eksikliği, enteral beslenmeye/oral desteğe bağımlılık veya belirgin psikososyal işlev bozukluğu.',
      'Kısıtlamanın nedeninin gıdaya ulaşamama, kültürel uygulama ya da kilo/vücut biçimi kaygısı olmaması.'
    ],
    durationRequired: 'Beslenme veya psikososyal bozulma yaratacak düzeyde kalıcı örüntü.',
    exclusions: ['Anoreksiya nervoza, Bulimiya nervoza (kilo/beden biçimi kaygısı varsa ARFID tanısı konmaz)', 'Organik disfaji, akalazya, çölyak veya eozinofilik özofajit'],
    differentialDiagnosis: [
      { condition: 'Anoreksiya Nervoza', distinguishingFeatures: 'Anoreksiyada kilo alma korkusu ve beden imgesi bozukluğu çekirdektir; ARFID’de hasta genellikle kilo almak istediğini söyler ama yiyemez.' },
      { condition: 'Otizm Spektrum Bozukluğu', distinguishingFeatures: 'OSB hastalarında duyusal aşırı seçicilik sıktır; tıbbi besin eksikliği düzeyindeyse ek ARFID tanısı da konulabilir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'ARFID’e uyarlanmış Bilişsel Davranışçı Terapi (CBT-AR) ve çocuk/ergenlerde Aile Temelli Tedavi (FBT-ARFID) ile kademeli duyusal maruziyet.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi (Thomas & Eddy CBT-AR)' },
      { category: 'Farmakoterapi', recommendation: 'Özgün onaylı ilaç yoktur; şiddetli yeme kaygısında/iştahsızlıkta kısa süreli siproheptadin (pediatride), düşük doz mirtazapin veya olanzapin sınırlı olgu bazlı (off-label) bildirilmiştir; multivitamin/tıbbi beslenme desteği esastır.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi (Off-label)' }
    ],
    clinicalPearls: [
      'Üç temel fenotip sıklıkla iç içe geçer: (1) Duyusal kaçınma (doku/renk/koku), (2) Yemeğe/açlığa ilgi azlığı, (3) Olumsuz sonuç korkusu (boğulma, kusma fobisi).'
    ],
    dsm5TrNotes: 'Yaş sınırı olmaksızın hem çocuklarda hem erişkinlerde tanı konabilir.',
    icd11Notes: 'ICD-11 (6B83) aynı eksende ARFID’i resmi olarak sınıflar.',
    references: ['APA DSM-5-TR (2022)', 'Thomas JJ & Eddy KT (CBT-AR)', 'WHO ICD-11 CDDR (6B83)']
  },
  {
    id: 'pica',
    name: 'Pika',
    category: 'Yeme Bozuklukları',
    dsmCode: '307.52 (F98.3 çocuk / F50.8 diğer)',
    icd11Code: '6B84',
    summary: 'En az 1 ay boyunca besleyici değeri olmayan ve gıda dışı maddelerin (toprak, kil, kireç, kağıt, saç, buz dışı katı cisimler vb.) gelişimsel düzeye uygunsuz şekilde yinelenerek yenmesi.',
    coreCriteria: [
      'En az 1 ay süreyle besleyici olmayan, gıda dışı maddelerin ısrarla yenmesi.',
      'Yeme davranışının kişinin gelişimsel düzeyiyle (normalde ≥2 yaş altı ağıza götürme dönemi hariç) uyumsuz olması.',
      'Kültürel/sosyal olarak onaylanan bir uygulamanın parçası olmaması.'
    ],
    durationRequired: '≥1 ay (ve gelişimsel yaş ≥2 yıl).',
    exclusions: ['Demir/çinko eksikliğine bağlı geçici durumlarda tıbbi araştırma şarttır; OSB, şizofreni veya zihinsel yetersizlik zemininde yeterince şiddetliyse ek klinik ilgi gerektirir ve eş tanı konabilir.'],
    differentialDiagnosis: [
      { condition: 'Demir / Çinko Eksikliği Anemisi (Sadece Kompansatuar)', distinguishingFeatures: 'Pika çoğu kez demir/çinko eksikliğinin hem sonucu hem tetikleyicisidir; laboratuvar taraması zorunludur.' },
      { condition: 'Anoreksiya Nervoza (Açlık Bastırma)', distinguishingFeatures: 'Açlığı bastırmak amacıyla peçete/buz yeme primer kilo korkusuna ikincildir.' }
    ],
    firstLineTreatments: [
      { category: 'Biyolojik / Diğer', recommendation: 'Öncelikle tam kan sayımı, ferritin, demir, çinko, kurşun düzeyi, parazitoloji ve gastrointestinal obstrüksiyon/bezoar değerlendirmesi yapılır; eksik eser elementler yerine konur.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' },
      { category: 'Psikoterapi', recommendation: 'Uygulamalı Davranış Analizi (ABA), uyaran kontrolü, güvenli çevresel düzenleme ve diferansiyel pekiştirme.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Gebelikte (özellikle demir eksikliğiyle ilişkili toprak/kil yeme) ağır kurşun toksisitesi ve parazit riskine dikkat edilmelidir.'
    ],
    dsm5TrNotes: 'Başlangıç genellikle çocuklukta olsa da her yaşta görülebilir.',
    icd11Notes: 'ICD-11 (6B84) gelişimsel olarak 2 yaş altını dışlar.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (6B84)', 'Hartmann AS et al. Int J Eat Disord']
  },
  {
    id: 'rumination_disorder',
    name: 'Ruminasyon (Geri Çıkarma) Bozukluğu',
    category: 'Yeme Bozuklukları',
    dsmCode: '307.53 (F98.21)',
    icd11Code: '6B85',
    summary: 'En az 1 ay boyunca yutulmuş besinlerin bulantı, öğürme veya tiksinti olmaksızın zahmetsizce ağza geri getirilip tekrar çiğnenmesi, yutulması ya da tükürülmesi.',
    coreCriteria: [
      'En az 1 ay boyunca yiyeceklerin yineleyici biçimde ağza geri çıkarılması (regürjitasyon); tekrar çiğnenebilir, yutulabilir veya tükürülebilir.',
      'Eşlik eden bir gastrointestinal hastalığa (gastroözofageal reflü, pilor stenozu, akalazya) bağlı olmaması.',
      'Bulimiya/anoreksiyadaki gibi kilo kontrolü amaçlı istemli kusma şeklinde ortaya çıkmaması.'
    ],
    durationRequired: '≥1 ay.',
    exclusions: ['GÖRH, gastroparezi, özofageal striktür, Bulimiya Nervoza'],
    differentialDiagnosis: [
      { condition: 'Gastroözofageal Reflü (GÖRH)', distinguishingFeatures: 'Ruminasyon tipik olarak yemekten sonraki ilk 15–30 dakika içinde abdominal kasların istemsiz/öğrenilmiş kasılmasıyla gerçekleşir ve asit tadı gelişene dek tatlı/nötr besin tadı sürer.' },
      { condition: 'Bulimiya Nervoza', distinguishingFeatures: 'İstemli parmak atma veya kilo verme amacıyla çıkarma vardır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Diyafragmatik nefes yeniden eğitimi (postprandiyal diyafram nefesiyle abdominal basınç refleksini kırma — ters alışkanlık) 1. basamak kanıta dayalı tedavidir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Mayo Clinic / ACG Behavioral Protocol)' },
      { category: 'Farmakoterapi', recommendation: 'Dirençli olgularda gastroenteroloji konsültasyonu ile baklofen (alt özofagus sfinkter gevşemelerini azaltmak için — off-label) araştırılmıştır.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' }
    ],
    clinicalPearls: [
      'Hastalar çoğunlukla "yemekten hemen sonra reflü/kusma" şikayetiyle yıllarca yanlış PPI tedavisi alırlar; oysa öğürme olmaması ve yemek bitiminden hemen sonra başlaması ayırıcıdır.'
    ],
    dsm5TrNotes: 'GÖRH ile ayırıcı tanı vurgulanır.',
    icd11Notes: 'ICD-11 (6B85) regürjitasyon-ruminasyon spektrumunu kodlar.',
    references: ['APA DSM-5-TR (2022)', 'Murray HB et al. Gastroenterol Hepatol', 'WHO ICD-11 CDDR (6B85)']
  },
  {
    id: 'illness_anxiety',
    name: 'Hastalık Kaygısı Bozukluğu (Hipokondriazis)',
    category: 'Somatoform & İlişkili',
    dsmCode: '300.7 (F45.21)',
    icd11Code: '6B23 (ICD-11’de OKB ve İlişkili Bozukluklar altında!)',
    summary: 'Bedensel belirtiler hiç yokken ya da çok hafif düzeydeyken ciddi ve tanı konmamış bir hastalığa sahip olma ya da yakalanma konusunda en az 6 ay süren aşırı zihinsel uğraşı.',
    coreCriteria: [
      'Ciddi bir hastalığı olduğu ya da yakalanacağı yönünde en az 6 ay süren aşırı uğraşı.',
      'Somatik semptomlar bulunmaz; varsa dahi çok hafiftir (eğer belirgin fiziksel hastalık varsa kaygı açıkça orantısızdır).',
      'Sağlıkla ilgili yüksek kaygı düzeyi ve kolayca alarma geçme.',
      'Aşırı sağlıkla ilişkili davranışlar ("care-seeking": sık doktor/tahlil/internet taraması) VEYA uyumsuz kaçınma ("care-avoidant": doktordan ve hastaneden kaçınma).'
    ],
    durationRequired: '≥6 ay (hastalık odağı zamanla değişebilir).',
    exclusions: ['Somatik Belirti Bozukluğu (belirgin ve rahatsız edici fiziksel belirtiler ön plandadır)', 'Sanrısal düzeydeki somatik hezeyanlar'],
    subtypesOrSpecifiers: ['Bakım arayan tip (care-seeking)', 'Bakımdan kaçınan tip (care-avoidant)'],
    differentialDiagnosis: [
      { condition: 'Somatik Belirti Bozukluğu', distinguishingFeatures: 'Hastalık kaygısında fiziksel yakınmalar minimal/yoktur, asıl acı "kanser/MS/kalp hastası olma fikri"dir.' },
      { condition: 'OKB / YAB', distinguishingFeatures: 'YAB’da endişe birçok alanı (finans, aile, iş) kapsar; Hastalık Kaygısında odak neredeyse tamamen bedensel hastalıktır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Sağlık kaygısına özgü BDT (yanlış bedensel yorumlama, güvence/tahlil arama ve siberkondri döngüsünün kırılması, tepki önleme) en yüksek kanıt düzeyine sahiptir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Tyrer et al. Lancet RCT)' },
      { category: 'Farmakoterapi', recommendation: 'Orta-şiddetli olgularda SSRI’lar (fluoksetin, paroksetin, sertralin — off-label/anksiyete yelpazesi) belirgin fayda sağlar; ancak aşırı yan etki taraması nedeniyle düşük doz başlanır.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'Aşırı tetkik tekrarları ("bir kez daha MR çekelim rahatlasın") hastayı yalnızca saatler/günler rahatlatır, uzun vadede sağlık anksiyetesini pekiştirir; bunun yerine tek bir düzenli primer hekim randevusu planlanmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5 sonrası eski Hipokondriazis ikiye ayrıldı: belirgin somatik belirti varsa Somatik Belirti Bozukluğu (%75), yoksa Hastalık Kaygısı Bozukluğu (%25).',
    icd11Notes: 'ICD-11 "Hipokondriazis (6B23)" adını koruyarak obsesif güvence arama benzerliği nedeniyle OKB İlişkili Bozukluklara taşımıştır.',
    references: ['APA DSM-5-TR (2022)', 'Tyrer P et al. Lancet (2014)', 'WHO ICD-11 CDDR (6B23)']
  },
  {
    id: 'fnd_conversion',
    name: 'İşlevsel Nörolojik Belirti Bozukluğu (Konversiyon Bozukluğu)',
    category: 'Somatoform & İlişkili',
    dsmCode: '300.11 (F44.4–F44.7)',
    icd11Code: '6B60 (Dissosiyatif Nörolojik Belirti Bozukluğu)',
    summary: 'İstemli motor veya duyusal işlevlerde (paralizi, psikojenik non-epileptik nöbet, afoni, körlük, yürüyüş bozukluğu) bilinen nörolojik/tıbbi hastalıklarla uyumsuz ve pozitif klinik muayene bulgularıyla desteklenen tablo.',
    coreCriteria: [
      'İstemli motor ya da duyu işlevlerinde bir veya daha fazla değişmiş işlev belirtisi.',
      'Klinik bulguların belirti ile bilinen nörolojik veya tıbbi durumlar arasında uyumsuzluk kanıtı göstermesi (Hoover testi, tremor entrainment, iktal göz kapama vb. "pozitif muayene bulguları"!).',
      'Belirgin sıkıntı veya işlevsellikte bozulma; temaruz (kasıtlı numara yapma) değildir.'
    ],
    durationRequired: 'Akut (<6 ay) veya kalıcı (≥6 ay).',
    exclusions: ['Myastenia gravis, MS, epilepsi, Guillain-Barré, vasküler inme mutlaka nörolojik olarak dışlanmalıdır', 'Yapay bozukluk ve temaruz'],
    subtypesOrSpecifiers: ['Güçsüzlük/felç', 'Anormal hareket', 'Yutma belirtisi', 'Konuşma belirtisi (afoni)', 'Nöbetler/epileptik olmayan ataklar (PNES)', 'Duyu kaybı'],
    differentialDiagnosis: [
      { condition: 'Gerçek Epilepsi vs PNES', distinguishingFeatures: 'PNES’te asenkron ekstremite hareketi, pelvik itme, gözlerin sıkıca kapalı olması, uzun süren dalgalı seyir ve postiktal laktat/prolaktin normalliği saptanabilir; ayırt edici temel referans test video-EEG’dir.' },
      { condition: 'Organik Hemiparezi', distinguishingFeatures: 'Pozitif Hoover bulgusu (karşı sağlam bacağı kaldırırken paretik bacağın ekstansör gücü normale döner) fonksiyonel güçsüzlüğü gösterir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Tanının empatik ve damgalamadan açıkça paylaşılması ("sinir sistemi yazılımında geçici devre aksaması"), özelleşmiş fizik tedavi (motor FND için 1. sıra!) ve BDT (özellikle PNES için CODES çalışması temelli psikoeğitim + BDT).', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (CODES Trial / Espay et al. JAMA Neurology)' },
      { category: 'Farmakoterapi', recommendation: 'Doğrudan FND’ye yönelik ilaç yoktur; antiepileptikler sadece eşlik eden gerçek epilepsi yoksa kesilir; eşlik eden depresyon/anksiyete için SSRI/SNRI kullanılır.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'DSM-5/DSM-5-TR ile "öncesinde psikolojik stresör bulunması zorunluluğu" kaldırılmıştır; her FND hastasında görünür akut stresör saptanmayabilir.',
      '"Hiçbir şeyiniz yok, tamamen psikolojik" demek ittifakı yıkar; semptomun gerçek ve tedavi edilebilir olduğu pozitif muayene bulgularıyla anlatılmalıdır.'
    ],
    dsm5TrNotes: 'Pozitif nörolojik uyumsuzluk bulgusu şarttır, sadece "testler normal" demek yetmez.',
    icd11Notes: 'ICD-11 Dissosiyatif Nörolojik Belirti Bozukluğu (6B60) olarak sınıflandırır.',
    references: ['APA DSM-5-TR (2022)', 'Goldstein LH et al. Lancet Psychiatry (CODES 2020)', 'Stone J et al. BMJ FND Review']
  },
  {
    id: 'factitious',
    name: 'Yapay Bozukluk (Kendine / Başkasına Yönelik)',
    category: 'Somatoform & İlişkili',
    dsmCode: '300.19 (F68.10 / F68.A)',
    icd11Code: '6D50 / 6D51',
    summary: 'Belirgin dışsal çıkar (para, hukuki kaçış, işten kaytarma) olmaksızın tıbbi/psikiyatrik belirtileri kasıtlı olarak üretme, çarpıtma veya hastalık/yaralanma oluşturma örüntüsü.',
    coreCriteria: [
      'Açık bir dışsal ödül olmaksızın fiziksel veya psikolojik belirtilerin/bulguların tahrifi ya da hastalık/yaralanma indüklenmesi.',
      'Kişinin kendisini (veya başkasına yönelik alt tipte bakımı altındaki bir çocuğu/yaşlıyı) hasta, engelli ya da yaralı olarak sunması.',
      'Aldatma davranışının açık maddi çıkar yokluğunda dahi sürmesi.'
    ],
    durationRequired: 'Tek epizod veya yineleyici epizodlar.',
    exclusions: ['Temaruz (Malingering — dışsal finansal/hukuki çıkar amaçlıdır; hastalık değildir)', 'Gerçek tıbbi veya somatik belirti bozukluğu'],
    differentialDiagnosis: [
      { condition: 'Temaruz (Malingering)', distinguishingFeatures: 'Temaruzda askerlikten kaçma, tazminat alma, ceza indirimi veya narkotik ilaç temini gibi açık dışsal kazanç vardır.' },
      { condition: 'Somatik Belirti / FND', distinguishingFeatures: 'FND ve SSD’de belirtiler istemsiz ve bilinçdışı olarak yaşanır; oysa yapay bozuklukta belirti üretimi (insülin enjekte etme, idrara kan damlatma) bilinçlidir (dürtü bilinçdışı olsa bile).' }
    ],
    firstLineTreatments: [
      { category: 'Biyolojik / Diğer', recommendation: 'Öncelik hastanın (ve özellikle başkasına yönelik/Munchausen by proxy olgularında mağdur çocuğun!) hayati güvenliğinin sağlanması ve gereksiz cerrahi/invaziv iyatrojenik girişimlerin durdurulmasıdır.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' },
      { category: 'Psikoterapi', recommendation: 'Suçlayıcı/mahkemeci yüzleştirme yerine ekip koordinasyonu, destekleyici terapötik ilişki ve altta yatan kişilik/bağlanma travmasının uzunlamasına çalışılması.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'Başkasına yönelik Yapay Bozukluk (eski Munchausen by Proxy), özellikle çocuk hastada adli bildirim ve koruma gerektiren ciddi bir çocuk istismarı biçimidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR iki alt biçim tanımlar: Kendine yönelik ve Başkasına yönelik.',
    icd11Notes: 'ICD-11 (6D50/6D51) aynı ayrımı korur.',
    references: ['APA DSM-5-TR (2022)', 'Bass C & Halligan P. Lancet (2014)', 'WHO ICD-11 CDDR']
  },
  {
    id: 'opioid_use',
    name: 'Opioid Kullanım Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '304.00 (F11.20) / 305.50 (F11.10)',
    icd11Code: '6C43.2',
    summary: 'Opioidlerin (eroin, morfin, oksikodon, tramadol, fentanil) tolerans, şiddetli yoksunluk, kontrol kaybı ve hayati risklere karşın süregen kullanımı.',
    coreCriteria: [
      '12 aylık sürede en az 2 belirti: planlanandan fazla/uzun alma, bırakamama, aşırı zaman harcama, şiddetli aşerme (craving), sorumlulukları aksatma, sosyal çatışmalara rağmen sürdürme, tehlikeli durumlarda kullanım, tolerans ve yoksunluk.',
      'Yoksunluk belirtileri: disforik duygudurum, bulantı/kusma, kas ağrıları, lakrimasyon/rinore, midriyazis, piloereksiyon, terleme, ishal, esneme, ateş, uykusuzluk.'
    ],
    durationRequired: '12 aylık dönemde ≥2 ölçüt.',
    exclusions: ['Ağrı tedavisi altında tıbbi gözetimle alınan opioidlerde yalnızca tolerans ve yoksunluk tek başına tanı koydurmaz!'],
    differentialDiagnosis: [
      { condition: 'Kronik Ağrı Tedavisi (Fiziksel Bağımlılık)', distinguishingFeatures: 'Kontrol kaybı, aşerme ve zararlı kullanım davranışları yoksa yalnızca fizyolojik adaptasyon söz konusudur.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Opioid Agonist Tedavisi (OAT) birinci basamak kanıta dayalı yaklaşımdır ve mortaliteyi anlamlı azaltır: Buprenorfin/Nalokson (Suboxone — Türkiye AMATEM’lerde ruhsatlı ve yaygın) veya Metadon (ülke erişim protokolüne tabi), nüks önlemede uzun etkili naltrekson (detoks tamamlandıktan sonra). Doz aşımında acil Nalokson!', levelOfEvidence: 'WHO / SAMHSA / APA / ASAM Birinci Sıra Öneri' },
      { category: 'Psikoterapi', recommendation: 'Psikososyal destek, motivasyonel görüşme ve nüks önleme BDT ile ilaç tedavisi birlikte yürütülür; sadece detoks (ilaçsız bırakma) yüksek erken relaps ve ölümcül doz aşımı riski taşır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Buprenorfin parsiyel mu-agonisttir ve yüksek afinitelidir; tam agonist (eroin/metadon) vücuttan kısmen çekilip objektif yoksunluk (COWS ≥8–12) başlamadan verilirse "presipite yoksunluk" tetikler!'
    ],
    dsm5TrNotes: 'Şiddet: 2–3 hafif, 4–5 orta, ≥6 ağır.',
    icd11Notes: 'ICD-11 (6C43) Zararlı Kullanım ve Bağımlılık eksenini ayırır.',
    references: ['APA DSM-5-TR (2022)', 'ASAM Opioid Use Disorder Guideline (2020)', 'WHO Guidelines for Opioid Dependence']
  },
  {
    id: 'cannabis_use',
    name: 'Kannabis (Esrar) Kullanım Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '304.30 (F12.20) / 305.20 (F12.10)',
    icd11Code: '6C41.2',
    summary: 'Doğal esrar veya sentetik kannabinoidlerin işlevsellikte bozulmaya, motivasyon düşüklüğüne, psikoz riskine veya yoksunluk belirtilerine karşın kontrolsüz ve yineleyici kullanımı.',
    coreCriteria: [
      '12 ay içinde ≥2 bağımlılık/kullanım bozukluğu ölçütü (aşerme, tolerans, kontrol kaybı, sosyal/mesleki ihmal vb.).',
      'DSM-5-TR’de tanımlı Kannabis Yoksunluğu: yoğun kullanımın kesilmesinden sonraki 1 hafta içinde ≥3 belirti (sinirlilik/öfke, kaygı, uykusuzluk/rahatsız edici rüyalar, iştah/kilo kaybı, huzursuzluk, depresif duygudurum, karın ağrısı/terleme/titreme).'
    ],
    durationRequired: '12 aylık dönemde ≥2 ölçüt.',
    exclusions: ['Sentetik kannabinoidlerin ("bonzai") akut deliryum/psikoz toksisitesi ayrıca acil yönetilir'],
    differentialDiagnosis: [
      { condition: 'Birincil Depresyon / Psikoz', distinguishingFeatures: 'Yoğun kannabis kullanımı apati, anhedoni ("amotivasyonel sendrom") ve psikotik atakları taklit veya tetikleyebilir; en az 4 haftalık temiz dönem gözlemi tanıyı netleştirir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Motivasyonel Artırma Terapisi (MET), BDT ve Olumsallık Yönetimi (Contingency Management) birinci sıra kanıta dayalı tedavilerdir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'FDA/EMA tarafından onaylanmış spesifik bir farmakoterapi yoktur; yoksunluk uykusuzluğu/ajitasyonu veya eşlik eden komorbidite hekim gözetiminde yönetilir.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' }
    ],
    clinicalPearls: [
      'Ergenlik döneminde düzenli ve yüksek THC’li kannabis kullanımı genetik yatkınlığı olan bireylerde ilk epizod psikoz riskini belirgin artırır.',
      'Kannabinoid Hiperemezis Sendromu (CHS): kronik yoğun kullanıcılarda sıcak duşla geçici rahatlayan dirençli kusma ataklarıyla seyreder; temel ve en etkili yönetimi kannabis kullanımının sonlandırılmasıdır.'
    ],
    dsm5TrNotes: 'Kannabis yoksunluk sendromu DSM-5 itibarıyla klinik tanı olarak tanınmaktadır.',
    icd11Notes: 'ICD-11 sentetik kannabinoidleri (6C42) doğal kannabisten (6C41) ayrı kodlar!',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (6C41/6C42)', 'Marconi A et al. Schizophr Bull']
  },
  {
    id: 'stimulant_use',
    name: 'Stimülan (Uyarıcı) Kullanım Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '304.20 / 304.40 (F14.x / F15.x)',
    icd11Code: '6C45 (Kokain) / 6C46 (Amfetamin/Metamfetamin)',
    summary: 'Kokain, metamfetamin, amfetamin veya diğer stimülanların tekrarlayan tüketimi; şiddetli aşerme, paranoid psikoz, kardiyovasküler toksisite ve bırakma sonrası derin "crash" depresyonu ile karakterizedir.',
    coreCriteria: [
      '12 aylık dönemde ≥2 bağımlılık ölçütünün karşılanması.',
      'Yoksunluk (Crash): yoğun kullanımın kesilmesinden saatler–günler sonra ortaya çıkan disforik duygudurum + ≥2 belirti (yorgunluk, canlı/kötü rüyalar, uykusuzluk veya hipersomni, iştah artışı, psikomotor retardasyon veya ajitasyon).'
    ],
    durationRequired: '12 aylık dönemde ≥2 ölçüt.',
    exclusions: ['DEHB için hekim kontrolünde reçeteli alınan metilfenidat/amfetaminde yalnızca fizyolojik alışma kötüye kullanım sayılmaz (ancak kötüye kullanım şüphesinde izlenir)'],
    differentialDiagnosis: [
      { condition: 'Bipolar I Mani / Şizofreni', distinguishingFeatures: 'Metamfetamin kullanımı manik grandiyöziteyi ve paranoid/taktil halüsinasyonları (formikasyon) birebir taklit edebilir; idrar toksikolojisi ve akut zehirlenme süresinin geçmesi ayırıcıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Olumsallık Yönetimi (Contingency Management — en yüksek etki!), BDT ve Matrix Modeli (yoğun ayaktan yapılandırılmış bağımlılık programı) 1. basamaktır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (ASAM / NIDA)' },
      { category: 'Farmakoterapi', recommendation: 'Genel onaylı standart bir agonist/antagonist yoktur; seçilmiş kokain/metamfetamin kullanım bozukluğu araştırmalarında bupropion + uzun etkili naltrekson, topiramat veya mirtazapin off-label incelenmiştir. Akut ajitasyonda benzodiazepinler 1. sıradır.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi (Off-label)' }
    ],
    clinicalPearls: [
      'Stimülan yoksunluğu fizyolojik olarak alkol veya BZD yoksunluğu gibi konvülzif/ölümcül olmasa da ağır anhedoni ve akut İNTİHAR RİSKİ taşır — özellikle ilk 72 saatte ("crash") yakın takip gerekir!'
    ],
    dsm5TrNotes: 'Kokain ve amfetamin tipi/diğer stimülanlar ayrı kodlanır.',
    icd11Notes: 'ICD-11 kokain (6C45), amfetamin/metamfetamin (6C46) ve sentetik katinonları (6C47) ayrı sınıflandırır.',
    references: ['APA DSM-5-TR (2022)', 'ASAM/AAAP Stimulant Use Disorder Guideline (2023)', 'Trivedi MH et al. NEJM (2021)']
  },
  {
    id: 'sedative_use',
    name: 'Sedatif, Hipnotik veya Anksiyolitik Kullanım Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '304.10 (F13.20) / 305.40 (F13.10)',
    icd11Code: '6C44',
    summary: 'Benzodiazepinler, Z-ilaçları (zolpidem, zopiklon) veya barbitüratların reçete sınırlarının dışında ya da tolerans-yoksunluk döngüsüyle süregen kullanımı.',
    coreCriteria: [
      '12 aylık dönemde ≥2 bağımlılık ölçütü (doz tırmandırma, erken reçete bitirme, doktor gezme, kesememe, aşerme).',
      'Yoksunluk sendromu: otonomik hiperaktivite (terleme, taşikardi >100/dk), el tremoru artışı, insomni, bulantı/kusma, geçici görsel/işitsel/dokunsal illüzyon veya varsanılar, psikomotor ajitasyon, anksiyete ve GRAND MAL NÖBETLER.'
    ],
    durationRequired: '12 aylık dönemde ≥2 ölçüt.',
    exclusions: ['Düşük doz stabil tıbbi kullanımda tek başına rebound kaygı kötüye kullanım kanıtı değildir; nöbet riski her ani kesmede ciddiye alınmalıdır'],
    differentialDiagnosis: [
      { condition: 'Alkol Yoksunluğu', distinguishingFeatures: 'Çapraz tolerans ve birebir benzer GABA-A yoksunluk tablosu vardır; madde öyküsü ve toksikoloji ayırt eder.' },
      { condition: 'Altta Yatan Anksiyete Nüksü', distinguishingFeatures: 'Yeni otonomik bulgular, algısal bozulma, kulak çınlaması, kas seğirmesi ve nöbetler yoksunluğu destekler.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'ANİ KESME KONTRENDİKEDİR (nöbet ve deliryum riski)! Uzun yarı ömürlü eşdeğer benzodiazepine (genellikle diazepam; hepatik yetmezlikte lorazepam/oksazepam) geçiş yapılarak haftalar–aylar süren kademeli azaltma (tapering) uygulanır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Ashton Protocol / Maudsley / NICE)' },
      { category: 'Psikoterapi', recommendation: 'Azaltma sürecine paralel BDT (özellikle panik/insomni için CBT-I) nüks ve başarısızlık oranını belirgin düşürür.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Kısa yarı ömürlü yüksek potensli ajanlarda (alprazolam, lorazepam) dozlar arası yoksunluk (interdose withdrawal) sıktır ve hastalar ilacı her 4–6 saatte bir almak zorunda kalır.'
    ],
    dsm5TrNotes: 'Opioidlerle eşzamanlı kullanım ölümcül solunum depresyonu riski taşır.',
    icd11Notes: 'ICD-11 (6C44) sedatif bağımlılık ve yoksunluk deliryumunu ayrıntılar.',
    references: ['APA DSM-5-TR (2022)', 'Maudsley Prescribing Guidelines (BZD Taper)', 'Ashton CH Protocol']
  },
  {
    id: 'gambling_disorder',
    name: 'Kumar Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '312.31 (F63.0)',
    icd11Code: '6C50',
    summary: 'Madde dışı davranışsal bağımlılık modeli: büyüyen bahis ihtiyacı (tolerans), bırakınca huzursuzluk (yoksunluk), kayıpları telafi etmek için tekrar oynama ("kayıp kovalama") ve ağır finansal-ilişkisel yıkım.',
    coreCriteria: [
      '12 aylık süre içinde şu belirtilerden ≥4’ünün varlığı:',
      'İstenen heyecan için artan miktarda parayla oynama; bırakmaya çalışırken huzursuzluk/sinirlilik; başarısız kontrol girişimleri; kumarla zihinsel meşguliyet; sıkıntılıyken oynama; kaybettikten sonra geri kazanmak için geri dönme ("chasing losses"); yalan söyleme; ilişki/iş tehlikesi; borçlar için başkalarına güvenme.'
    ],
    durationRequired: '12 ay içinde ≥4 ölçüt.',
    exclusions: ['Yalnızca manik veya hipomanik epizod sırasında ortaya çıkan dürtüsel kumar oynama (Bipolar dışlanmalıdır!)'],
    differentialDiagnosis: [
      { condition: 'Bipolar I (Manik Epizod)', distinguishingFeatures: 'Kumar yalnızca manik taşkınlık ve grandiyözite günleriyle sınırlıysa birincil tanı Bipolardır.' },
      { condition: 'Dopamin Agonisti İlişkili Dürtü Kontrol Bozukluğu', distinguishingFeatures: 'Parkinson/HBS hastalarında pramipeksol veya aripiprazol (parsiyel D2/D3 agonisti) ile yeni başlangıçlı kumar öyküsü mutlaka sorgulanmalıdır!' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'BDT (bilişsel çarpıtmaların — "kontrol yanılsaması", "gambler’s fallacy" — düzeltilmesi, finansal bariyerler), Motivasyonel Görüşme ve aile destek programları (Türkiye’de YEDAM 115 ücretsiz hizmet verir) 1. basamaktır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Kesin onaylı spesifik ilaç yoktur; güçlü aşerme (craving) baskınlığında naltrekson veya nalmefen (opioid antagonisti — off-label) üzerine pozitif RCT kanıtları vardır.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (Off-label)' }
    ],
    clinicalPearls: [
      'İntihar düşüncesi ve girişimi oranı davranışsal bozukluklar içinde en yüksek gruplardan biridir — özellikle ağır borç krizinin açığa çıktığı günlerde mutlaka taranmalıdır.',
      'Pramipeksol, ropinirol ve nadir durumlarda aripiprazol reçetelenen hastalarda yeni gelişen kumar veya aşırı alışveriş dürtüsü sorgulanmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5 ve DSM-5-TR’de Madde İle İlişkili ve Bağımlılık Bozuklukları altında yer alan ilk madde dışı bağımlılıktır.',
    icd11Notes: 'ICD-11 (6C50) Bağımlılık Davranışlarına Bağlı Bozukluklar bölümünde Oyun Bozukluğu (6C51) ile birlikte yer alır.',
    references: ['APA DSM-5-TR (2022)', 'Grant JE et al. Am J Psychiatry (Naltrexone RCT)', 'YEDAM / WHO ICD-11 (6C50)']
  }
];
