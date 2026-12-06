import { Disorder } from '../../types';

export const TRAUMA_DISSOC_PERSONALITY_DISORDERS: Disorder[] = [
  {
    id: 'acute_stress',
    name: 'Akut Stres Bozukluğu (ASB)',
    category: 'Travma ve Stresörle İlişkili Bozukluklar',
    dsmCode: '308.3 (F43.0)',
    icd11Code: 'QE84 (Akut Stres Tepkisi — hastalık değil faktör olarak sınıflanır)',
    summary: 'Ölüm, ağır yaralanma veya cinsel şiddete maruz kalma sonrası ilk 3 gün ile 1 ay arasında ortaya çıkan istemsiz anılar, dissosiyasyon, kaçınma ve aşırı uyarılmışlık belirtileri.',
    coreCriteria: [
      'Gerçek veya tehdit eden ölüm, ağır yaralanma veya cinsel şiddet travmasına doğrudan maruziyet, tanıklık veya yakınından öğrenme.',
      'İntruzyon (kabuslar, flashback), olumsuz duygudurum, dissosiyatif belirtiler (amnezi, derealizasyon), kaçınma ve aşırı uyarılmışlık kategorilerinden en az 9 belirtinin varlığı.',
      'Semptomların travma sonrası 3 gün ile 1 ay içinde başlaması ve sürmesi.'
    ],
    durationRequired: 'Travma sonrası 3 gün – 1 ay arası (1 ayı aşarsa TSSB düşünülür).',
    exclusions: ['Travmanın hemen ardından dakikalar-saatler içinde geçen fizyolojik şok yanıtı (<3 gün)', 'Kafa travması veya madde intoksikasyonuna bağlı bilinç değişikliği'],
    differentialDiagnosis: [
      { condition: 'Travma Sonrası Stres Bozukluğu (TSSB)', distinguishingFeatures: 'Belirtiler travmadan itibaren 1 aydan uzun sürer.' },
      { condition: 'Uyum Bozukluğu', distinguishingFeatures: 'Stresör A-kriteri düzeyinde yaşamsal travma olmak zorunda değildir (boşanma, iş kaybı vb.).' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Travma odaklı kısa Bilişsel Davranışçı Terapi (TF-CBT, genellikle 4–6 seans) TSSB gelişimini önlemede en güçlü kanıta sahiptir; erken dönemde zorunlu grup debriefing (olay anlattırma) önerilmez.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (ISTSS / NICE / APA)' },
      { category: 'Farmakoterapi', recommendation: 'Rutin ilk sıra farmakoterapi veya profilaktik benzodiazepin önerilmez (BZD erken korku sönmesini engelleyebilir); şiddetli uykusuzluk/ajitasyonda kısa destek dikkatle değerlendirilir.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'İlk 48–72 saatteki yoğun ağlama, şaşkınlık veya titreme "akut stres tepkisi" olabilir; hemen patolojik hastalık etiketi verilmeden Psikolojik İlk Yardım (PİY) uygulanır.',
      'ICD-11 akut stres tepkisini bir ruhsal bozukluk değil, sağlık hizmetleriyle temas nedeni ("QE84") olarak sınıflandırır.'
    ],
    dsm5TrNotes: 'DSM-5-TR en az 9/14 semptom ve 3 gün–1 ay süresi gerektirir.',
    icd11Notes: 'ICD-11’de bozukluk kategorisi yerine QE84 faktörü olarak yer alır.',
    references: ['APA DSM-5-TR (2022)', 'ISTSS PTSD Prevention Guidelines', 'NICE NG116']
  },
  {
    id: 'complex_ptsd',
    name: 'Kompleks Travma Sonrası Stres Bozukluğu (K-TSSB)',
    category: 'Travma ve Stresörle İlişkili Bozukluklar',
    dsmCode: 'DSM-5-TR’de bağımsız kod yoktur (TSSB altında ele alınır)',
    icd11Code: '6B41',
    summary: 'Çoğunlukla uzun süreli, tekrarlayan ve kaçışın zor olduğu travmalara (çocukluk çağı istismarı, savaş esareti, aile içi şiddet) maruziyet sonrası klasik TSSB çekirdeğine eklenen duygu düzenleme güçlüğü, olumsuz benlik algısı ve ilişkisel kopukluk tablosu.',
    coreCriteria: [
      'ICD-11 temel TSSB çekirdek kümesinin (yeniden yaşantılama, kaçınma, süregen tehdit algısı) tümünün karşılanması.',
      'Öz-örgütlenme Bozuklukları (DSO — Disturbances in Self-Organization) üçlüsünün hepsinin bulunması:',
      '1) Şiddetli duygu düzenleme güçlüğü (duygusal patlamalar veya kronik hissizleşme), 2) Kalıcı derin utanç, suçluluk veya kendini değersiz/hasarlı algılama, 3) Yakın ilişkileri sürdürmede veya başkalarına yakın hissetmede süregen güçlük.'
    ],
    durationRequired: 'Kalıcı ve işlevselliği ciddi bozan kronik seyir (≥birkaç hafta/ay).',
    exclusions: ['Borderline Kişilik Bozukluğu veya yalnızca tekil olay kaynaklı klasik TSSB ile karışım'],
    differentialDiagnosis: [
      { condition: 'Borderline Kişilik Bozukluğu (BKB)', distinguishingFeatures: 'BKB’de kimlik tutarsızlığı, terk edilme paniği ve yoğun kararsız ilişkiler ön plandayken; K-TSSB’de travma odaklı yeniden yaşantılama, kalıcı olumsuz benlik ve ilişkilerden uzak durma daha belirgindir.' },
      { condition: 'Klasik TSSB (ICD-11 6B40)', distinguishingFeatures: 'DSO (duygu regülasyonu, benlik algısı, ilişki örüntüsü) çekirdek bozulması olmaksızın temel TSSB üçlüsü vardır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Faz temelli yaklaşım ve travma odaklı tedaviler (STAIR + Uzamış Maruziyet, BDT, EMDR, DBT becerileri ile duygu düzenleme desteği). Güvenlik ve stabilizasyon ile travma işlemesi esnek biçimde entegre edilir.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (ISTSS / UKPTS)' },
      { category: 'Farmakoterapi', recommendation: 'SSRI/SNRI’lar eşlik eden depresyon, kaygı ve TSSB aşırı uyarılmışlığında yardımcı olabilir; kabuslar için prazosin klinik deneylerde değerlendirilmiştir (yanıt değişken).', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'DSM-5-TR K-TSSB’yi ayrı bir tanı olarak almamış, TSSB ölçütlerini genişletmiştir; buna karşın ICD-11 (6B41) resmi ve bağımsız bir tanı olarak tanımlamıştır.',
      'K-TSSB olguları sıklıkla yalnızca depresyon veya sınırda kişilik bozukluğu sanılarak eksik travma odağıyla tedavi edilir.'
    ],
    dsm5TrNotes: 'DSM-5-TR’de bağımsız tanı değildir; "TSSB" ve "TSSB dissosiyatif alt tip" içinde değerlendirilir.',
    icd11Notes: 'ICD-11 (6B41) TSSB (6B40) ile aynı anda kodlanmaz; K-TSSB hiyerarşik olarak kapsayıcıdır.',
    references: ['WHO ICD-11 CDDR (6B41)', 'ISTSS Complex PTSD Position Paper', 'Cloitre M et al. Eur J Psychotraumatol']
  },
  {
    id: 'adjustment_disorder',
    name: 'Uyum Bozukluğu',
    category: 'Travma ve Stresörle İlişkili Bozukluklar',
    dsmCode: '309.xx (F43.2x)',
    icd11Code: '6B43',
    summary: 'Boşanma, iş kaybı, göç, kronik hastalık tanısı gibi tanımlanabilir bir yaşam stresörüne yanıt olarak 3 ay içinde başlayan, toplumsal/kültürel normlara göre orantısız duygusal veya davranışsal belirtiler.',
    coreCriteria: [
      'Tanımlanabilir bir veya daha fazla stresörün ortaya çıkışından itibaren 3 ay içinde duygusal/davranışsal semptomların gelişmesi.',
      'Stresörün şiddetiyle orantısız belirgin sıkıntı veya sosyal/mesleki işlevsellikte önemli bozulma.',
      'Stresör veya sonuçları sona erdikten sonra belirtilerin 6 aydan uzun sürmemesi.'
    ],
    durationRequired: 'Başlangıç stresörden ≤3 ay içinde; stresör bitiminden sonra ≤6 ay içinde gerilemeli.',
    exclusions: [
      'Majör Depresif Bozukluk, Yaygın Anksiyete Bozukluğu veya TSSB ölçütlerini tam karşılayan durumlar',
      'Normal yas tepkisi'
    ],
    subtypesOrSpecifiers: ['Çökkün duygudurumlu', 'Anksiyeteli', 'Karışık anksiyeteli ve çökkün', 'Davranım bozukluğu ile', 'Karışık duygu ve davranım bozukluğu ile'],
    differentialDiagnosis: [
      { condition: 'Majör Depresif Bozukluk', distinguishingFeatures: 'MDB tüm tanı ölçütlerini (≥5 belirti, ≥2 hafta) tam karşıladığında stresör olsa dahi öncelikle MDB tanısı konulur.' },
      { condition: 'Normal Stres Tepkisi', distinguishingFeatures: 'İşlevsellikte anlamlı düşüş veya klinik eşiği aşan belirgin sıkıntı yaratmaz.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Kısa süreli BDT, problem çözme terapisi, destekleyici psikoterapi ve stres yönetimi 1. sıradır.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Rutin ilk tercih ilaç değildir; geçici yoğun uykusuzluk veya eşlik eden şiddetli kaygı varsa kısa süreli semptomatik destek dikkatle değerlendirilir. İntihar riski eşlik edebilir — mutlaka taranmalıdır!', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' }
    ],
    clinicalPearls: [
      '"Hafif" bir tanı gibi görünse de uyum bozukluğu acil servislerde ve konsültasyon-liyezon psikiyatrisinde intihar girişimleriyle en sık ilişkili tanılardan biridir.',
      'ICD-11 stresörle ilgili "preoküpasyon (zihinsel takılma)" ve "uyum sağlayamama" çekirdeğini öne çıkarır.'
    ],
    dsm5TrNotes: 'Altta yatan stresör kronikleşirse (ör. süregelen kronik hastalık), uyum bozukluğu 6 aydan uzun sürebilir (süreğen belirteci).',
    icd11Notes: 'ICD-11 (6B43) alt tip ayırmaksızın zihinsel preoküpasyon ve başarısız adaptasyonu ölçer.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (6B43)', 'Casey P. World Psychiatry']
  },
  {
    id: 'prolonged_grief',
    name: 'Uzamış Yas Bozukluğu',
    category: 'Travma ve Stresörle İlişkili Bozukluklar',
    dsmCode: 'F43.8',
    icd11Code: '6B42',
    summary: 'Sevilen bir kişinin kaybının ardından beklenen kültürel süreyi aşacak biçimde (DSM-5-TR ≥12 ay, ICD-11 ≥6 ay) süren yoğun özlem, zihinsel meşguliyet ve işlev kaybı.',
    coreCriteria: [
      'Yakın bir kişinin ölümünün ardından geçen süreçte (DSM-5-TR: erişkinde ≥12 ay, çocuk/ergende ≥6 ay; ICD-11: ≥6 ay) neredeyse her gün yoğun özlem veya ölen kişiyle zihinsel meşguliyet.',
      'Eşlik eden belirtiler (DSM-5-TR ≥3): kimliğin bir parçasının ölmüş gibi hissetme, ölümü kabullenememe, hatırlatıcılardan kaçınma, yoğun duygusal acı, hayata yeniden katılamama, duygusal hissizlik, hayatın anlamsızlığı ve yoğun yalnızlık.',
      'Süre ve yoğunluğun kişinin kültürel/dini normlarını açıkça aşması ve işlevselliği bozması.'
    ],
    durationRequired: 'DSM-5-TR: Erişkinde ≥12 ay (çocuk/ergende ≥6 ay); ICD-11: ≥6 ay.',
    exclusions: ['Normal kültürel yas süreci', 'Majör depresif bozukluk (özlem nesnesinden bağımsız yaygın değersizlik/anhedoni) veya TSSB'],
    differentialDiagnosis: [
      { condition: 'Majör Depresif Bozukluk', distinguishingFeatures: 'MDB’de suçluluk ve boşluk geneldir; uzamış yasta acının ve özlemin odağı doğrudan kaybedilen kişidir.' },
      { condition: 'Normal Yas', distinguishingFeatures: 'Zamanla dalgalar halinde hafifler ve yaşamın diğer alanlarıyla bağ kurulabilir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Uzamış Yas Terapisi (Prolonged Grief Therapy — Shear protokolü) veya yas odaklı BDT birincil kanıta dayalı tedavidir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (JAMA Psychiatry RCTs)' },
      { category: 'Farmakoterapi', recommendation: 'Yalnızca komorbid Majör Depresyon varsa antidepresanlar (SSRI) depresif semptomları azaltır; tek başına özlem çekirdeğini hedeflemede psikoterapi kadar etkili değildir.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'DSM-5-TR (2022) ile önceki "Araştırma Kriteri" olmaktan çıkarılarak resmi ana tanı haline getirilmiştir.',
      'Normal yas sürecini erken dönemde antidepresan veya benzodiazepinlerle bastırmak yerine doğal yas ve sosyal destek teşvik edilmelidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR 12 aylık eşik belirler; ICD-11 6 aylık süreyi yeterli görür.',
    icd11Notes: 'ICD-11 (6B42) yoğun özlem veya preoküpasyon + emosyonel acı üzerine kuruludur.',
    references: ['APA DSM-5-TR (2022)', 'Shear MK et al. JAMA Psychiatry (2016)', 'WHO ICD-11 CDDR (6B42)']
  },
  {
    id: 'did',
    name: 'Dissosiyatif Kimlik Bozukluğu (DKB)',
    category: 'Dissosiyatif Bozukluklar',
    dsmCode: '300.14 (F44.81)',
    icd11Code: '6B64',
    summary: 'Bilinç, bellek, kimlik, algı veya motor kontrolde süreksizlikle birlikte iki veya daha fazla belirgin kişilik durumunun varlığı ve günlük olaylara dair yineleyici bellek boşlukları.',
    coreCriteria: [
      'İki veya daha fazla belirgin kişilik durumunun (bazı kültürlerde sahiplenilme/trance deneyimi) bulunması; benlik duyumu ve faillik hissinde belirgin süreksizlik.',
      'Günlük olaylar, kişisel bilgiler ve travmatik anılarla ilgili sıradan unutkanlıkla açıklanamayan yineleyici amnezi boşlukları.',
      'Belirgin klinik sıkıntı veya işlevsellik kaybı; yaygın kabul gören dini/kültürel uygulamaların parçası olmaması.'
    ],
    durationRequired: 'Genellikle erken dönem ağır ilişkisel travma kökenli kronik seyir.',
    exclusions: ['Madde etkisi (alkol blackout), kompleks parsiyel nöbetler, beyin tümörü/travması, yapay bozukluk veya temaruz'],
    differentialDiagnosis: [
      { condition: 'Borderline Kişilik Bozukluğu', distinguishingFeatures: 'Duygu ve kimlik karmaşası sık olsa da farklı kimlik durumları arası belirgin amnestik geçişler bulunmaz.' },
      { condition: 'Şizofreni', distinguishingFeatures: 'İç sesler çoğu kez "içeriden/kendi başının içinden" konuşan ayrı kişilik parçaları olarak yaşanır ve primer sanrısal sistem veya düşünce bozukluğu görülmez.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'ISSTD üç fazlı travma odaklı psikoterapi: (1) Güvenlik, stabilizasyon ve semptom azaltma, (2) Travmatik anıların tolere edilebilir işlenmesi, (3) Kimlik bütünleşmesi ve rehabilitasyon.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi (ISSTD Guidelines)' },
      { category: 'Farmakoterapi', recommendation: 'Dissosiyasyonun çekirdek tedavisi için onaylı bir ilaç yoktur; eşlik eden depresyon, TSSB veya uyku sorunları için SSRI, antidepresan veya prazosin gibi ajanlar yardımcı kullanılır.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'DKB olgularının %85–90’ından fazlasında çocukluk çağı ağır ve tekrarlayıcı ihmal/istismar öyküsü saptanır.',
      'Yapay veya öneri (iatrojenik) kaynaklı tablolardan ayırt etmek için yönlendirici olmayan görüşme ve uzunlamasına tutarlılık esastır.'
    ],
    dsm5TrNotes: 'Dissosiyatif Bozukluklar bölümünde en ağır tablodur.',
    icd11Notes: 'ICD-11 (6B64) tam DKB ile Kısmi DKB’yi (6B65 — tam amnezisiz intrüzyonlar) ayırır.',
    references: ['APA DSM-5-TR (2022)', 'ISSTD Adult DID Treatment Guidelines (2011)', 'WHO ICD-11 CDDR']
  },
  {
    id: 'dissociative_amnesia',
    name: 'Dissosiyatif Amnezi',
    category: 'Dissosiyatif Bozukluklar',
    dsmCode: '300.12 (F44.0) / Füg: 300.13 (F44.1)',
    icd11Code: '6B61',
    summary: 'Sıradan unutkanlıkla açıklanamayan, çoğunlukla travmatik veya yoğun stresli otobiyografik bilgileri anımsayamama; nadiren amaçlı yolculuk/kayıp kimlik içeren dissosiyatif füg eşlik edebilir.',
    coreCriteria: [
      'Sıradan unutkanlıkla tutarsız, genellikle travmatik/stresli nitelikte önemli otobiyografik bilgileri anımsayamama.',
      'Amnezinin lokalize (belirli zaman dilimi), selektif (olayın belirli parçaları) veya jeneralize (kimlik ve yaşam öyküsü) olabilmesi.',
      'Nörolojik/tıbbi bir nedene, maddeye veya DKB/TSSB’ye bağlı olmaması.'
    ],
    durationRequired: 'Dakikalardan yıllara değişebilir; sıklıkla akut stresör sonrası başlar.',
    exclusions: ['Geçici global amnezi (TGA), epileptik nöbet, kafa travması, demans, Wernicke-Korsakoff, alkol/BZD blackout'],
    subtypesOrSpecifiers: ['Dissosiyatif füg ile birlikte (amaçlı seyahat veya şaşkın dolaşma + kimlik unutulması)'],
    differentialDiagnosis: [
      { condition: 'Geçici Global Amnezi (TGA)', distinguishingFeatures: 'Yeni bilgi kaydetme (anterograd amnezi) bozuktur; kişi kendi adını ve kimliğini genellikle unutmaz.' },
      { condition: 'Demans / Organik Amnezi', distinguishingFeatures: 'Görsel-mekansal, yürütücü veya yeni öğrenme bozulur; otobiyografik travma seçiciliği yoktur.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Güvenli ortamda stresin yatıştırılması, destekleyici psikoterapi, bilişsel terapi ve travma odaklı yaklaşımlar (spontan geri dönüş sıktır).', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' },
      { category: 'Farmakoterapi', recommendation: 'Spesifik farmakolojik tedavi yoktur; komorbid anksiyete ve uyku bozukluğu hedeflenir.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'Yeni başlayan jeneralize amnezide nörolojik dışlama (difüzyon MRG, EEG, tiamin/toksikoloji) zorunludur.',
      'Dissosiyatif fügde kişi yeni ve basit bir kimlik veya şaşkın gezinme geliştirebilir; kendine geldiğinde füg sırasındaki anıları hatırlamaz.'
    ],
    dsm5TrNotes: 'Dissosiyatif füg artık bağımsız bir tanı değil, Dissosiyatif Amnezi’nin bir belirtecidir.',
    icd11Notes: 'ICD-11 (6B61) füg durumunu da amnezi alt tipleri içinde kodlar.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (6B61)', 'Staniloiu & Markowitsch Lancet Psychiatry']
  },
  {
    id: 'dpdr',
    name: 'Depersonalizasyon / Derealizasyon Bozukluğu',
    category: 'Dissosiyatif Bozukluklar',
    dsmCode: '300.6 (F48.1)',
    icd11Code: '6B66',
    summary: 'Gerçeklik değerlendirmesi tamamen sağlam kalmakla birlikte kişinin kendi bedenine/zihnine dışarıdan bakıyormuş gibi yabancılaşması (depersonalizasyon) veya çevrenin yapay/sisli/rüya gibi algılanması (derealizasyon).',
    coreCriteria: [
      'Yineleyici veya kalıcı depersonalizasyon ve/veya derealizasyon yaşantıları.',
      'Bu yaşantılar sırasında gerçeği değerlendirme yetisinin bozulmamış olması (kişi bunun tuhaf bir his olduğunu bilir).',
      'Belirgin sıkıntı veya toplumsal/mesleki işlev kaybı.'
    ],
    durationRequired: 'Yineleyici ya da kalıcı seyir (sıklıkla aylar/yıllar).',
    exclusions: ['Kannabis, halüsinojen veya ketamin etkisi; temporal lob epilepsisi; şizofreni/panik bozukluk seyriyle sınırlı olması'],
    differentialDiagnosis: [
      { condition: 'Psikoz', distinguishingFeatures: 'Psikozda gerçeklik testi bozulur ve kişi bedeninin gerçekten başkasınca yönetildiğine sanrısal düzeyde inanır; DPDR’de ise "...gibi geliyor" ("as if") niteliğindedir.' },
      { condition: 'Panik Atak', distinguishingFeatures: 'DPDR hissi yalnızca akut panik atak dakikaları içinde ortaya çıkıyorsa ayrı tanı konmaz.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Depersonalizasyona uyarlanmış BDT (bedensel belirtileri felaketleştirmeyi kırma, dikkati dış dünyaya/duyulara odaklama ve topraklama egzersizleri).', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Kanıtlanmış standart monoterapi yoktur; SSRI’lar komorbid anksiyete/depresyona yardımcı olabilir, lamotrijin + SSRI veya naltrekson üzerine küçük ölçekli çalışmalar (off-label) mevcuttur.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' }
    ],
    clinicalPearls: [
      'Başlangıç sıklıkla akut stres, ağır uykusuzluk veya tek seferlik bir kannabis kullanımıyla tetiklenen panik atağın ardından kalıcılaşabilir.',
      'Hastaya bunun beyin tümörü ya da delilik belirtisi değil, yoğun kaygıya bağlı gelişen ve gerçeklik algısının korunduğu bir "duygusal sigorta atması" olduğunu açıklamak bile kaygıyı yarıya indirir.'
    ],
    dsm5TrNotes: 'Gerçeklik testi daima korunmuştur ("as if" fenomeni).',
    icd11Notes: 'ICD-11 (6B66) temel dissosiyatif bozukluklar içinde yer alır.',
    references: ['APA DSM-5-TR (2022)', 'Simeon D & Abugel J (Feeling Unreal)', 'Hunter ECM et al. CBT for DPD']
  },
  {
    id: 'narcissistic_pd',
    name: 'Narsisistik Kişilik Bozukluğu (NKB)',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.81 (F60.81)',
    icd11Code: '6D10 (Kişilik Bozukluğu — dissocial/anankastic/narcissistic trait specifiers)',
    summary: 'Görkemlilik (grandiyözite), hayranlık beklentisi ve empati kısıtlılığıyla giden; sıklıkla kırılgan özsaygı ve eleştiriye aşırı öfke/utanç duyarlılığını gizleyen süregen kişilik örüntüsü.',
    coreCriteria: [
      'Erken erişkinlikte başlayan yaygın grandiyözite, hayranlık gereksinimi ve empati yoksunluğu (DSM-5-TR’de ≥5 kriter):',
      '1) Kendini aşırı önemli görme, 2) Sınırsız güç/başarı/güzellik fantezileri, 3) Özel ve yalnızca yüksek statülü kişilerce anlaşılabilir olduğuna inanma, 4) Aşırı hayranlık bekleme, 5) Hak görme (entitlement), 6) Kişilerarası sömürücülük, 7) Empati eksikliği, 8) Başkalarını kıskanma veya kıskanıldığına inanma, 9) Kibirli/tepeden bakan tutumlar.'
    ],
    durationRequired: 'Erken erişkinlikten itibaren süregen ve esnek olmayan örüntü.',
    exclusions: ['Manik/hipomanik epizoddaki geçici grandiyözite', 'Stimülan/kokain intoksikasyonu'],
    differentialDiagnosis: [
      { condition: 'Bipolar I (Mani)', distinguishingFeatures: 'Grandiyözite dönemseldir ve uyku ihtiyacında azalma, uçuşan fikirler eşlik eder.' },
      { condition: 'Antisosyal Kişilik Bozukluğu', distinguishingFeatures: 'Antisosyalde çocukluk davranım bozukluğu, dürtüsel suçluluk ve hayranlık yerine çıkar/zarar ekseni öndedir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Aktarım Odaklı Psikoterapi (TFP), Şema Terapi veya Mentalizasyon Temelli Terapi (MBT) uzunlamasına ana tedavidir; narsisistik kırılganlık, utanç ve empati gelişimini hedefler.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' },
      { category: 'Farmakoterapi', recommendation: 'Doğrudan NKB için ilaç yoktur; yalnızca eşlik eden majör depresyon ("narsisistik çöküş"), ağır kaygı veya dürtüsellik hedeflenir.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'Klinikte gösterişçi (overt) NKB kadar, dışarıdan utangaç/çekingen görünüp içten yüksek hak görme ve incinmiş öfke taşıyan "kırılgan (covert) narsisizm" de sıktır.',
      'Hastalar çoğunlukla statü, ilişki veya iş kaybı sonrası gelişen ağır depresyonla başvururlar.'
    ],
    dsm5TrNotes: 'Küme B kişilik bozukluğu (DSM-5-TR Alternatif Model’de kimlik ve empati eksenli).',
    icd11Notes: 'ICD-11 ayrı narsisistik kategori yerine Kişilik Bozukluğu (6D10) şiddeti ve kişilik özellik alanlarıyla değerlendirir.',
    references: ['APA DSM-5-TR (2022)', 'Caligor E & Kernberg OF (TFP)', 'Ronningstam E. Psychiatric Clinics']
  },
  {
    id: 'paranoid_pd',
    name: 'Paranoid Kişilik Bozukluğu',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.0 (F60.0)',
    icd11Code: '6D10',
    summary: 'Başkalarının güdülerini kötü niyetli ve aldatıcı yorumlama eğilimiyle karakterize, erken erişkinlikte başlayan yaygın güvensizlik ve kuşkuculuk örüntüsü.',
    coreCriteria: [
      'Yeterli kanıt olmadan başkalarının kendisini sömürdüğünden, aldattığından veya zarar vereceğinden şüphelenme.',
      'Arkadaş/iş arkadaşlarının sadakatine dair nedensiz kuşkular; bilgi paylaşmaktan korkma.',
      'Sıradan sözlerde gizli aşağılama/tehdit anlamı arama; kin tutma ve affedememe.',
      'Eşinin/partnerinin sadakatinden kanıt olmadan tekrarlayan kuşkulanma.'
    ],
    durationRequired: 'Erken erişkinlikten itibaren yaşam boyu tutarlı örüntü.',
    exclusions: ['Sanrılı Bozukluk (sabit bizar olmayan sanrı), Şizofreni veya psikotik depresyon'],
    differentialDiagnosis: [
      { condition: 'Sanrılı Bozukluk (Persekütuar)', distinguishingFeatures: 'Paranoid kişilikte şüpheler esnek kalabilir veya sabit tek bir sanrı sistemine dönüşmemiştir.' },
      { condition: 'TSSB', distinguishingFeatures: 'Güvensizlik ve hipervijilans travmatik olay sonrası gelişmiştir ve travma hatırlatıcılarıyla ilişkilidir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Bilişsel Davranışçı Terapi veya destekleyici psikoterapi; tedavide aşırı sıcak/yakın veya tartışmacı olmayan, net, şeffaf ve saygılı profesyonel sınırlar güven inşası için esastır.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' },
      { category: 'Farmakoterapi', recommendation: 'Birincil ilaç tedavisi yoktur; yoğun kaygı veya stres altında geçici mikro-psikotik şüphelenmeler gelişirse kısa süreli düşük doz SSRI veya atipik antipsikotik düşünülebilir.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'Şüpheleri doğrudan "bu doğru değil" diyerek çürütmeye çalışmak yerine "bu durumun sizde güvensizlik ve gerginlik yarattığını görüyorum" biçiminde duyguyu onaylamak ittifakı korur.',
      'Şizofreni aile öyküsü bulunan bireylerde genetik spektrum yakınlığı gözlenebilir.'
    ],
    dsm5TrNotes: 'Küme A kişilik bozukluğu.',
    icd11Notes: 'ICD-11 şiddet sınıflaması (hafif/orta/ağır) + özellik alanları altında yer alır.',
    references: ['APA DSM-5-TR (2022)', 'Beck AT / Cognitive Therapy of Personality Disorders']
  },
  {
    id: 'schizoid_pd',
    name: 'Şizoid Kişilik Bozukluğu',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.20 (F60.1)',
    icd11Code: '6D10 (Detachment trait)',
    summary: 'Toplumsal ilişkilerden yaygın kopukluk ve kişilerarası ortamlarda duygusal ifade kısıtlılığıyla giden, yalnızlığı bilinçli tercih eden kişilik örüntüsü.',
    coreCriteria: [
      'Aile dahil yakın ilişkilerden keyif almama ve istememe; neredeyse daima tek başına etkinlikleri seçme.',
      'Cinsel deneyime ilginin az veya hiç olmaması; çok az etkinlikten zevk alma.',
      'Birinci derece akrabalar dışında yakın arkadaş veya sırdaşının olmaması.',
      'Övgü ve eleştiriye kayıtsızlık; duygusal soğukluk, kopukluk veya tekdüze duygulanım.'
    ],
    durationRequired: 'Erken erişkinlikten itibaren süregen.',
    exclusions: ['Otizm spektrum bozukluğu (kısıtlı/yineleyici motor veya duyusal örüntüler), Şizofreni prodromu/negatif semptomlar, Ağır depresyon'],
    differentialDiagnosis: [
      { condition: 'Kaçıngan Kişilik Bozukluğu', distinguishingFeatures: 'Kaçıngan kişi yakınlık arzular ama reddedilme korkusuyla uzak durur; Şizoid kişi gerçekten yakınlık arzusu duymaz.' },
      { condition: 'Otizm Spektrum Bozukluğu', distinguishingFeatures: 'Çocukluk başlangıçlı sosyal-iletişimsel ipucu eksikliği ve sınırlı/yoğun ilgi alanları vardır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Hastalar genellikle kendi istekleriyle tedavi aramaz; destekleyici terapi ve sosyal uyum becerileri (aşırı yakınlık baskısı kurmadan) tercih edilir.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' },
      { category: 'Farmakoterapi', recommendation: 'Önerilen bir ilaç yoktur; yalnızca komorbid majör depresyon varsa antidepresan düşünülür.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'Hastalar yalnız yaşamlarından rahatsız olmayabilir; klinik başvuru çoğunlukla iş yeri değişimi, depresyon veya yakınların ısrarıyla gerçekleşir.'
    ],
    dsm5TrNotes: 'Küme A kişilik bozukluğu.',
    icd11Notes: 'ICD-11 "Detachment (Kopukluk)" kişilik özelliği alanıyla güçlü örtüşme gösterir.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR']
  },
  {
    id: 'schizotypal_pd',
    name: 'Şizotipal Kişilik Bozukluğu',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.22 (F21)',
    icd11Code: '6A22 (ICD-11’de Şizofreni Spektrumu altında!)',
    summary: 'Yakın ilişkilerde akut rahatsızlık, bilişsel/algısal çarpıtmalar (büyüsel düşünce, referans fikirleri) ve garip/eksantrik davranışlarla seyreden, biyolojik olarak şizofreni spektrumuyla ilişkili bozukluk.',
    coreCriteria: [
      'Referans fikirleri (açık referans sanrısı değil), tuhaf inançlar ve büyüsel düşünce (altıncı his, telepati, batıl inançla aşırı meşguliyet).',
      'Olağandışı algısal yaşantılar (bedensel illüzyonlar, olmayan bir varlığı hissetme).',
      'Garip düşünce ve konuşma (belirsiz, ayrıntılı, metaforik); kuşkuculuk; uygunsuz/kısıtlı duygulanım; eksantrik görünüm/davranış; sosyal kaygı.'
    ],
    durationRequired: 'Erken erişkinlikte başlayan süregen tablo.',
    exclusions: ['Şizofreni (tam sanrı/varsanı epizodu), Otizm spektrum bozukluğu'],
    differentialDiagnosis: [
      { condition: 'Şizofreni', distinguishingFeatures: 'Şizofrenide tam gelişmiş sabit sanrılar ve halüsinasyonlar en az 1 ay aktif sürer; şizotipalde ise geçici ve içgörü kırıntısı taşıyan algısal çarpıtmalar vardır.' },
      { condition: 'Şizoid Kişilik Bozukluğu', distinguishingFeatures: 'Şizoidde büyüsel düşünce ve algısal çarpıtma yoktur.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Destekleyici BDT ve sosyal beceri eğitimi; yapılandırılmış ve somut hedefli görüşmeler.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' },
      { category: 'Farmakoterapi', recommendation: 'Stres altında belirgin referans düşünceleri ve algısal bozulmalar artıyorsa düşük doz atipik antipsikotikler (risperidon, olanzapin, aripiprazol — off-label) yarar sağlayabilir.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi (RCTs exist for low-dose risperidone)' }
    ],
    clinicalPearls: [
      'ICD-11 şizotipal bozukluğu Kişilik Bozuklukları arasından çıkarıp Şizofreni ve Primer Psikotik Bozukluklar (6A22) içine yerleştirmiştir.',
      'Birinci derece şizofreni akrabalarında genetik kümeleşme gösterir.'
    ],
    dsm5TrNotes: 'DSM-5-TR hem Küme A Kişilik Bozukluğu hem de Şizofreni Spektrumu başlığında çapraz kodlar.',
    icd11Notes: 'ICD-11 (6A22) primer psikotik spektrum içinde kodlanır.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (6A22)', 'Koenigsberg HW et al. J Clin Psychiatry']
  },
  {
    id: 'histrionic_pd',
    name: 'Histriyonik Kişilik Bozukluğu',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.50 (F60.4)',
    icd11Code: '6D10',
    summary: 'Aşırı duygusallık ve sürekli ilgi odağı olma arayışı; dramatik, kolay etkilenen ve yüzeyel/değişken duygulanımlı kişilerarası stil.',
    coreCriteria: [
      'İlgi odağı olmadığı ortamlarda rahatsızlık hissetme.',
      'Başkalarıyla etkileşimde sıklıkla uygunsuz biçimde cinsel açıdan baştan çıkarıcı veya provokatif davranış.',
      'Hızlı değişen ve yüzeyel kalan duygu dışavurumları; ilgiyi çekmek için sürekli fiziksel görünümü kullanma.',
      'Aşırı izlenimci ve ayrıntıdan yoksun konuşma; kolay etkilenebilirlik (telkine açıklık); ilişkileri olduğundan daha yakın varsayma.'
    ],
    durationRequired: 'Erken erişkinlikten itibaren yaygın örüntü.',
    exclusions: ['Borderline veya Narsisistik kişilik bozukluğu, somatik belirti bozukluğu'],
    differentialDiagnosis: [
      { condition: 'Borderline Kişilik Bozukluğu', distinguishingFeatures: 'BKB’de kendine zarar verme, kronik boşluk ve yıkıcı öfke patlamaları belirgindir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Psikodinamik psikoterapi veya BDT: duygusal yüzeysellikten gerçek içsel duyguların tanınmasına, onay arayışının düzenlenmesine odaklanır.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' },
      { category: 'Farmakoterapi', recommendation: 'Özel farmakoterapisi yoktur; eşlik eden depresyon veya kaygıya yönelik semptomatik tedavi verilir.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'Terapötik ilişkide sınırların net, tutarlı ve profesyonel korunması esastır.',
      'Kadın ve erkeklerde tanısal cinsiyet yanlılığından kaçınmak için somut işlev bozukluğu ölçüt alınmalıdır.'
    ],
    dsm5TrNotes: 'Küme B kişilik bozukluğu.',
    icd11Notes: 'ICD-11 boyutsal Kişilik Bozukluğu (6D10) kapsamında değerlendirilir.',
    references: ['APA DSM-5-TR (2022)', 'Gabbard GO (Psychodynamic Psychiatry)']
  },
  {
    id: 'avoidant_pd',
    name: 'Kaçıngan (Çekingen) Kişilik Bozukluğu',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.82 (F60.6)',
    icd11Code: '6D10',
    summary: 'Toplumsal ketlenme, yetersizlik duyguları ve olumsuz değerlendirilmeye aşırı duyarlılıkla giden; yakınlık arzulamasına karşın reddedilme korkusuyla geri çekilen örüntü.',
    coreCriteria: [
      'Eleştiri, onaylanmama veya reddedilme korkusuyla önemli kişilerarası temas gerektiren işlerden kaçınma.',
      'Sevileceğinden emin olmadıkça insanlarla ilişkiye girmek istememe.',
      'Alay edilme korkusuyla yakın ilişkilerde bile kendini kısıtlama; sosyal durumlarda yetersiz/çekici olmayan/aşağılık görme; yeni aktivitelere girmekten çekinme.'
    ],
    durationRequired: 'Erken erişkinlikten itibaren yaşam boyu örüntü.',
    exclusions: ['Agorafobi, Şizoid kişilik bozukluğu, Sosyal anksiyete ile sınırlı performans kaygısı'],
    differentialDiagnosis: [
      { condition: 'Sosyal Anksiyete Bozukluğu (Genelleşmiş)', distinguishingFeatures: 'Yüksek örtüşme vardır; kaçıngan kişilikte yaygın benlik yetersizliği ve tüm yaşam alanlarını kapsayan kronik çekinme daha derindir.' },
      { condition: 'Şizoid Kişilik Bozukluğu', distinguishingFeatures: 'Şizoidde yalnızlık arzu edilir; kaçınganda yalnızlıktan derin acı ve aidiyet özlemi duyulur.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'BDT (kademeli sosyal maruziyet, çekirdek utanç şemalarının yeniden yapılandırılması) ve Şema Terapi.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Komorbid yaygın sosyal anksiyete ve depresyon için SSRI (sertralin, essitalopram, paroksetin) veya SNRI (venlafaksin) yararlı olabilir.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Kişilik bozuklukları arasında tedavi ittifakı en iyi kurulan ama ilk görüşmelerde eleştiri korkusuyla terk etmeye en yatkın gruplardandır.'
    ],
    dsm5TrNotes: 'Küme C kişilik bozukluğu.',
    icd11Notes: 'ICD-11 Negatif Affektivite ve Kopukluk boyutlarıyla örtüşür.',
    references: ['APA DSM-5-TR (2022)', 'Lampe L & Malhi GS (Psychiatry Research)']
  },
  {
    id: 'dependent_pd',
    name: 'Bağımlı Kişilik Bozukluğu',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.6 (F60.7)',
    icd11Code: '6D10',
    summary: 'Bakılma ve gözetilme yönünde yaygın ve aşırı gereksinim; boyun eğici, yapışkan davranışlar ve ayrılma korkusu.',
    coreCriteria: [
      'Başkalarından aşırı öğüt ve güvence almadan günlük kararları vermekte güçlük.',
      'Yaşamının çoğu önemli alanında sorumluluğu başkalarının üstlenmesine gereksinim duyma.',
      'Desteği kaybetme korkusuyla görüş ayrılığını ifade edememe; tek başına iş başlatamama.',
      'Yalnız kaldığında kendine bakamayacağı korkusuyla rahatsız/çaresiz hissetme ve bir ilişki bitince acilen yeni destek ilişkisi arama.'
    ],
    durationRequired: 'Erken erişkinlikte başlayan süregen örüntü.',
    exclusions: ['Ağır depresyon, agorafobi veya bedensel sakatlığa bağlı gerçekçi bağımlılık; kültürel normlara uygun saygı tutumları'],
    differentialDiagnosis: [
      { condition: 'Borderline Kişilik Bozukluğu', distinguishingFeatures: 'Terk edilme korkusuna Borderline öfke/boşluk ve kaotik ayrılmalarla tepki verirken; Bağımlı kişilik itaat ve boyun eğme artışı gösterir.' },
      { condition: 'Ayrılma Anksiyetesi', distinguishingFeatures: 'Özgül bağlanma figürünün güvenliği üzerine akut kaygı baskındır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'BDT (atılganlık eğitimi, özerk karar alma pratikleri) veya psikodinamik psikoterapi (regresyonu ve terapiste aşırı bağımlılığı dikkatle yöneterek).', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' },
      { category: 'Farmakoterapi', recommendation: 'Birincil ilaç tedavisi yoktur; eşlik eden anksiyete veya depresif bozukluklarda SSRI değerlendirilir.', levelOfEvidence: 'Uzman Konsensüsü / Olgu Deneyimi' }
    ],
    clinicalPearls: [
      'Klinik ilişkide "benim yerime ne yapmam gerektiğine karar verin" talebi güçlüdür; terapist kararı hasta adına almak yerine özerkliği desteklemelidir.'
    ],
    dsm5TrNotes: 'Küme C kişilik bozukluğu.',
    icd11Notes: 'ICD-11 (6D10) altında değerlendirilir.',
    references: ['APA DSM-5-TR (2022)', 'Bornstein RF (The Dependent Patient)']
  },
  {
    id: 'ocpd',
    name: 'Obsesif Kompulsif Kişilik Bozukluğu (OKKB)',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.4 (F60.5)',
    icd11Code: '6D10 + Anankastic trait (6D11.4)',
    summary: 'Esneklik, açıklık ve verimlilik pahasına düzenlilik, mükemmeliyetçilik, zihinsel ve kişilerarası kontrolle aşırı uğraşı.',
    coreCriteria: [
      'Etkinliğin ana amacını kaçıracak derecede ayrıntılar, kurallar, listeler ve düzenle uğraşma.',
      'Görevin tamamlanmasını engelleyen mükemmeliyetçilik; eğlence ve arkadaşlıktan vazgeçerek aşırı işe adanma.',
      'Ahlak, etik ve değer konularında aşırı vicdanlılık ve katılık; yıpranmış/değersiz nesneleri atamama.',
      'Kendi yöntemine göre yapılmadıkça başkalarına iş devretmeme; harcamalarda cimrilik ve aşırı inatçılık.'
    ],
    durationRequired: 'Erken erişkinlikten itibaren yaşam boyu tutarlı kişilik örüntüsü.',
    exclusions: ['Obsesif Kompulsif Bozukluk (OKB — gerçek obsesyon ve kompulsiyonlar)'],
    differentialDiagnosis: [
      { condition: 'Obsesif Kompulsif Bozukluk (OKB)', distinguishingFeatures: 'OKB’de ego-distonik, rahatsız edici istenmeyen obsesyonlar ve bunları nötralize eden kompulsiyonlar vardır. OKKB’de mükemmeliyetçilik ve kontrol ego-sentoniktir (kişi kurallarını doğru bulur).' },
      { condition: 'Narsisistik Kişilik Bozukluğu', distinguishingFeatures: 'Narsisist kendini kuralların üstünde görebilir; OKKB kendi sert kurallarına da bizzat uyar.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Şema Terapi, BDT (katı kuralları esnetme, belirsizliğe ve hataya tahammül) ve Radikal Açık DBT (RO-DBT — aşırı kontrol bozukluklarında yüksek kanıt).', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Özgün ilacı yoktur; eşlik eden depresyon, tükenmişlik veya kaygı/OKB komorbiditesinde SSRI değerlendirilir.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' }
    ],
    clinicalPearls: [
      'OKKB en sık görülen kişilik bozukluklarındandır ve sıklıkla işkoliklik veya yöneticilik rolleriyle maskelenir; ancak tükenmişlik, uyku bozukluğu ve ilişkisel çatışmalar hastayı kliniğe getirir.'
    ],
    dsm5TrNotes: 'Küme C kişilik bozukluğu.',
    icd11Notes: 'ICD-11 "Anankastia (6D11.4)" belirteci ile doğrudan temsil edilir.',
    references: ['APA DSM-5-TR (2022)', 'Lynch TR (RO-DBT)', 'WHO ICD-11 CDDR']
  }
];
