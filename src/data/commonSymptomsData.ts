export interface CommonSymptomTerm {
  slug: string;
  label: string;
  seoTitle: string;
  seoDescription: string;
  shortAnswer: string;
  keySigns: string[];
  targetDisorderKey: string;
  targetLabel: string;
}

export const COMMON_SYMPTOMS_DATA: CommonSymptomTerm[] = [
  {
    slug: 'mani-nedir',
    label: 'Mani nedir?',
    seoTitle: 'Mani Nedir? Belirtileri ve Bipolar İlişkisi | PSİKİYATRİ',
    seoDescription: 'Mani nedir, aileler nasıl fark eder? Azalmış uyku ihtiyacı, aşırı enerji, hızlı konuşma ve riskli davranışlar hakkında anlaşılır rehber.',
    shortAnswer:
      'Mani; kişinin normal halinden belirgin biçimde farklı olarak günlerce süren aşırı enerji, azalmış uyku ihtiyacı, olağanüstü taşkınlık veya şiddetli sinirlilik yaşadığı tıbbi bir duygudurum dönemidir. En sık Bipolar Bozukluk içinde görülür ve tıbbi değerlendirme gerektirir.',
    keySigns: ['Günde 2–3 saat uykuyla bile aşırı enerjik hissetme', 'Çok hızlı konuşma ve düşüncelerin yarışması', 'Gerçekçi olmayan büyük projeler, aşırı harcama veya riskli kararlar'],
    targetDisorderKey: 'bipolar',
    targetLabel: 'Bipolar Bozukluk Rehberi'
  },
  {
    slug: 'psikoz-nedir',
    label: 'Psikoz nedir?',
    seoTitle: 'Psikoz Nedir? Belirtileri, Nedenleri ve Tedavisi | PSİKİYATRİ',
    seoDescription: 'Psikoz nedir? Gerçeklik algısında geçici ya da süregen bozulma, hezeyan, halüsinasyon ve aileler için erken uyarı işaretleri.',
    shortAnswer:
      'Psikoz, kişinin gerçeklikle bağının geçici veya süregen olarak zayıfladığı tıbbi bir tablodur. Kişi başkalarının duymadığı sesler duyabilir, gerçekte olmayan inançlara kesin olarak inanabilir ve konuşma-düşünce akışı karışabilir. Erken dönemde psikiyatri başvurusuyla kontrol altına alınabilir.',
    keySigns: ['Gerçekte olmayan sesler duyma veya görüntüler görme', 'Şüphecilik, takip edilme veya zarar görme inançları', 'Konuşmada dağınıklık ve sosyal içe çekilme'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi'
  },
  {
    slug: 'halusinasyon-nedir',
    label: 'Halüsinasyon',
    seoTitle: 'Halüsinasyon (Varsanı) Nedir? Neden Olur? | PSİKİYATRİ',
    seoDescription: 'Halüsinasyon nedir? Dışarıda bir uyaran yokken ses duyma, görüntü görme veya dokunma hissi neden oluşur?',
    shortAnswer:
      'Halüsinasyon (varsanı), dış dünyada gerçek bir uyaran olmadığı halde kişinin duyu organlarıyla net biçimde bir ses duyması, görüntü görmesi ya da bedensel bir his algılamasıdır. Kişi için tamamen gerçekmiş gibi yaşanır; psikoz, ağır uykusuzluk, ateşli hastalıklar veya madde kullanımıyla ilişkili olabilir.',
    keySigns: ['Kimse yokken konuşma sesleri duyma (işitsel varsanı)', 'Başkalarının görmediği şekil veya kişiler görme', 'Kendi kendine konuşma veya boşluğa bakıp tepki verme'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi'
  },
  {
    slug: 'hezeyan-nedir',
    label: 'Hezeyan (Sanrı)',
    seoTitle: 'Hezeyan (Sanrı) Nedir? Nasıl Anlaşılır? | PSİKİYATRİ',
    seoDescription: 'Hezeyan (sanrı) nedir? Mantıklı kanıtlara rağmen değişmeyen sabit inançlar ve ailelerin nasıl yaklaşması gerektiği.',
    shortAnswer:
      'Hezeyan (sanrı), gerçekle uyuşmayan ve aksini gösteren açık kanıtlara rağmen kişinin ikna edilemediği sarsılmaz yanlış inançlardır. Örneğin takip edildiğine, zehirleneceğine veya özel güçlere sahip olduğuna kesin inanma sık görülür. Tartışarak ikna etmeye çalışmak yerine uzman desteği alınmalıdır.',
    keySigns: ['Yakınlarının bile kendine komplo kurduğuna inanma', 'TV, radyo veya sosyal medyadan gizli mesaj aldığı düşüncesi', 'Kanıt gösterildiğinde dahi inancın değişmemesi'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi'
  },
  {
    slug: 'hipomani-nedir',
    label: 'Hipomani nedir?',
    seoTitle: 'Hipomani Nedir? Mani ile Farkı Nelerdir? | PSİKİYATRİ',
    seoDescription: 'Hipomani nedir? Maniye göre daha hafif seyreden ancak normalden belirgin yüksek enerji ve üretkenlik artışıyla giden dönem.',
    shortAnswer:
      'Hipomani, maniye benzer biçimde enerji artışı, neşe veya huzursuzluk ve uyku ihtiyacında azalma ile giden; ancak kişinin işlevselliğini tamamen yıkmayan ve psikoz içermeyen daha hafif duygudurum yükselmesidir. Genellikle kişi "kendini harika ve çok üretken" hissettiği için hastalık olarak fark edilmeyebilir.',
    keySigns: ['Az uykuya rağmen dinç uyanma ve hızlanmış konuşma', 'Normalden belirgin şekilde artan sosyallik ve özgüven', 'Aşırı para harcama veya aceleci kararlar'],
    targetDisorderKey: 'bipolar',
    targetLabel: 'Bipolar Bozukluk Rehberi'
  },
  {
    slug: 'panik-atak',
    label: 'Panik atak',
    seoTitle: 'Panik Atak Nedir? Belirtileri ve Başa Çıkma | PSİKİYATRİ',
    seoDescription: 'Panik atak nedir? Ani çarpıntı, nefes darlığı, ölüm korkusu ve kalp kriziyle farkı hakkında net bilgiler.',
    shortAnswer:
      'Panik atak; ortada gerçek bir fiziksel tehlike yokken beynin alarm sisteminin aniden devreye girmesiyle 10 dakika içinde zirveye ulaşan yoğun korku ve bedensel belirti nöbetidir. Kalp krizi değildir ve doğrudan ölüme yol açmaz.',
    keySigns: ['Ani kalp çarpıntısı, göğüs sıkışması ve terleme', 'Nefes alamama veya boğuluyormuş hissi', 'Ölecekmiş ya da kontrolünü kaybedecekmiş korkusu'],
    targetDisorderKey: 'panic',
    targetLabel: 'Panik Atak Rehberi'
  },
  {
    slug: 'depresyon-nedir',
    label: 'Depresyon nedir?',
    seoTitle: 'Depresyon Nedir? Belirtileri ve Tedavi Yolları | PSİKİYATRİ',
    seoDescription: 'Depresyon nedir? En az iki hafta süren çökkünlük, isteksizlik, uyku ve enerji değişimleri.',
    shortAnswer:
      'Depresyon, kişinin iradesiyle aşabileceği geçici bir moral bozukluğu değildir; beynin duygu, enerji, uyku ve motivasyon düzenini etkileyen, en az iki hafta kesintisiz süren tedavi edilebilir bir tıbbi hastalıktır.',
    keySigns: ['Eskiden keyif alınan şeylere karşı tamamen isteksizlik', 'Sürekli bitkinlik ve sabah yataktan kalkamama', 'Değersizlik, suçluluk ve umutsuzluk düşünceleri'],
    targetDisorderKey: 'depression',
    targetLabel: 'Depresyon Rehberi'
  },
  {
    slug: 'anksiyete-nedir',
    label: 'Anksiyete nedir?',
    seoTitle: 'Anksiyete (Kaygı) Nedir? Belirtileri ve Tedavisi | PSİKİYATRİ',
    seoDescription: 'Anksiyete nedir? Kontrol edilemeyen endişe döngüsü, kas gerginliği ve bedensel kaygı belirtileri.',
    shortAnswer:
      'Anksiyete (yaygın kaygı), günlük yaşam olaylarına karşı orantısız, sürekli ve kontrol edilmesi güç bir endişe halidir. Zihinsel huzursuzluğa kas ağrıları, çarpıntı, mide sorunları ve uyku güçlüğü eşlik eder.',
    keySigns: ['Her an kötü bir şey olacakmış beklentisi', 'Kaslarda gerginlik, çabuk yorulma ve tahammülsüzlük', 'Zihni susturamama ve odaklanma güçlüğü'],
    targetDisorderKey: 'anxiety',
    targetLabel: 'Anksiyete Rehberi'
  },
  {
    slug: 'uykusuzluk',
    label: 'Uykusuzluk',
    seoTitle: 'Uykusuzluk (İnsomni) Nedir? Nedenleri ve Çözümü | PSİKİYATRİ',
    seoDescription: 'Uykusuzluk (insomni) nedir? Uykuya dalamama, gece sık uyanma ve kalıcı uyku tedavisi.',
    shortAnswer:
      'Uykusuzluk (insomni), yeterli fırsat olmasına rağmen uykuya dalmakta, uykuyu sürdürmekte zorlanma ya da sabah dinlenmemiş uyanma durumudur. Stres, depresyon, kaygı ve sirkadiyen ritim bozukluklarıyla sık görülür.',
    keySigns: ['Yatakta saatlerce dönüp uyuyamama', 'Sabaha karşı uyanıp bir daha dalamama', 'Gündüz bitkinliği, unutkanlık ve sinirlilik'],
    targetDisorderKey: 'insomnia',
    targetLabel: 'Uykusuzluk Rehberi'
  },
  {
    slug: 'takinti-okb',
    label: 'Takıntı (OKB)',
    seoTitle: 'Takıntı (OKB) Nedir? Obsesyon ve Kompulsiyonlar | PSİKİYATRİ',
    seoDescription: 'Takıntı hastalığı (OKB) nedir? İstenmeyen düşünceler ve tekrarlayan kontrol davranışları.',
    shortAnswer:
      'OKB; kişinin istemediği halde zihnine gelen rahatsız edici takıntılı düşünceler (obsesyon) ve bu kaygıyı yatıştırmak için kendini yapmak zorunda hissettiği tekrarlayıcı davranışlar (kompulsiyon) döngüsüdür.',
    keySigns: ['Kapı, ocak, kilit gibi şeyleri defalarca kontrol etme', 'Kirlenme korkusu ve uzun süren yıkama ritüelleri', 'Zihne gelen istem dışı korkutucu düşünceler'],
    targetDisorderKey: 'ocd',
    targetLabel: 'OKB Rehberi'
  },
  {
    slug: 'dikkat-eksikligi',
    label: 'Dikkat eksikliği',
    seoTitle: 'Dikkat Eksikliği (DEHB) Nedir? Belirtileri | PSİKİYATRİ',
    seoDescription: 'Dikkat eksikliği ve hiperaktivite (DEHB) nedir? Unutkanlık, erteleme ve odaklanma sorunları.',
    shortAnswer:
      'DEHB; çocukluktan başlayıp yetişkinlikte de sürebilen, beynin dikkat, planlama, zaman yönetimi ve dürtü kontrolü devrelerini etkileyen nörogelişimsel bir durumdur.',
    keySigns: ['İşleri sürekli son ana bırakma ve erteleme', 'Eşyaları kaybetme, randevuları unutma', 'Konuşulanları dinlerken zihnin başka yere kayması'],
    targetDisorderKey: 'adhd',
    targetLabel: 'Yetişkin DEHB Rehberi'
  },
  {
    slug: 'sosyal-fobi',
    label: 'Sosyal fobi',
    seoTitle: 'Sosyal Fobi (Sosyal Kaygı) Nedir? | PSİKİYATRİ',
    seoDescription: 'Sosyal fobi nedir? Kalabalıkta yargılanma korkusu, yüz kızarması ve kaçınma davranışları.',
    shortAnswer:
      'Sosyal fobi, başkaları tarafından değerlendirileceği, eleştirileceği veya küçük düşeceği korkusuyla sosyal ortamlardan, konuşmaktan ya da kalabalıkta yemek-yazmak gibi eylemlerden yoğun kaygı duyma halidir.',
    keySigns: ['Topluluk önünde kızarma, titreme, ses titremesi', 'Toplantı ve sosyal davetlerden kaçınma', 'Yanlış bir şey söyleme korkusuyla suskun kalma'],
    targetDisorderKey: 'social_anxiety',
    targetLabel: 'Sosyal Kaygı Rehberi'
  },
  {
    slug: 'tukenmislik',
    label: 'Tükenmişlik',
    seoTitle: 'Tükenmişlik Sendromu (Burnout) Nedir? | PSİKİYATRİ',
    seoDescription: 'Tükenmişlik sendromu nedir? Kronik iş stresi, duygusal bitkinlik ve yabancılaşma belirtileri.',
    shortAnswer:
      'Tükenmişlik (burnout), uzun süreli ve yönetilemeyen iş veya bakım yükü sonrası gelişen derin duygusal, zihinsel ve bedensel bitkinlik durumudur. Tatil ya da hafta sonu dinlenmesiyle tek başına geçmez.',
    keySigns: ['İşe ve sorumluluklara karşı duygusal kopuş', 'Tahammülsüzlük ve performans düşüşü', 'Kronik yorgunluk ve uyku kalitesinde bozulma'],
    targetDisorderKey: 'burnout',
    targetLabel: 'Tükenmişlik Rehberi'
  },
  {
    slug: 'travma-tssb',
    label: 'Travma (TSSB)',
    seoTitle: 'Travma Sonrası Stres (TSSB) Nedir? | PSİKİYATRİ',
    seoDescription: 'Travma sonrası stres bozukluğu nedir? Kabuslar, flashback ve aşırı irkilme tepkileri.',
    shortAnswer:
      'TSSB, ağır bir kaza, şiddet, afet veya kayıp gibi sarsıcı bir olay sonrası zihnin tehlikeyi atlatamayıp olayı kabuslar ve canlı anılarla (flashback) yeniden yaşamaya devam etmesidir.',
    keySigns: ['Olayı yeniden yaşıyormuş gibi hissetme (flashback)', 'Kabuslar ve en küçük seste aşırı irkilme', 'Travmayı hatırlatan yer ve kişilerden kaçınma'],
    targetDisorderKey: 'ptsd',
    targetLabel: 'Travma (TSSB) Rehberi'
  },
  {
    slug: 'anhedoni-nedir',
    label: 'Anhedoni nedir?',
    seoTitle: 'Anhedoni (Keyif Alamama) Nedir? Neden Olur? | PSİKİYATRİ',
    seoDescription: 'Anhedoni nedir? Eskiden sevilen aktivitelere karşı ilgi ve haz kaybı neden görülür?',
    shortAnswer:
      'Anhedoni, kişinin daha önce keyif aldığı hobi, yemek, sosyal buluşma veya başarılardan artık hiçbir haz ve heyecan duyamamasıdır. Depresyonun ve bazı tükenmişlik tablolarının temel belirtisidir.',
    keySigns: ['Sevilen müzik, yemek veya sohbetlere karşı hissizlik', 'Hiçbir şeye heves duymama', 'Duygusal olarak donuk veya boş hissetme'],
    targetDisorderKey: 'depression',
    targetLabel: 'Depresyon Rehberi'
  },
  {
    slug: 'deliryum-nedir',
    label: 'Deliryum nedir?',
    seoTitle: 'Deliryum Nedir? Belirtileri ve Aciliyeti | PSİKİYATRİ',
    seoDescription: 'Deliryum nedir? Özellikle yaşlılarda ani başlayan bilinç bulanıklığı, yer-zaman şaşkınlığı ve halüsinasyon.',
    shortAnswer:
      'Deliryum; saatler veya günler içinde aniden gelişen bilinç bulanıklığı, dikkat dağınıklığı, yer-zaman-kişi şaşkınlığı ve bazen hayaller görmeyle giden tıbbi bir acil durumdur. Enfeksiyon, ilaç etkileşimi veya sıvı-elektrolit dengesizliği gibi altta yatan fiziksel bir nedenin habercisidir.',
    keySigns: ['Aniden ortaya çıkan şaşkınlık ve tanıyamama', 'Geceleri artan huzursuzluk ve hayal görme', 'Gün içinde dalgalanan bilinç düzeyi'],
    targetDisorderKey: 'dementia',
    targetLabel: 'Demans & Bilişsel Rehber'
  },
  {
    slug: 'katatoni-nedir',
    label: 'Katatoni nedir?',
    seoTitle: 'Katatoni Nedir? Belirtileri ve Acil Müdahale | PSİKİYATRİ',
    seoDescription: 'Katatoni nedir? Donup kalma, konuşmama, tepkisizlik veya amaçsız aşırı hareketlilik tablosu.',
    shortAnswer:
      'Katatoni, kişinin tamamen hareketsiz ve tepkisiz kalabildiği (konuşmama, yememe, aynı pozisyonda donup kalma) ya da tam tersine amaçsız aşırı hareketlilik gösterdiği ciddi bir nöropsikiyatrik sendromdur. Acil psikiyatrik değerlendirme gerektirir.',
    keySigns: ['Saatlerce kıpırdamadan tek pozisyonda durma', 'Sorulara hiç yanıt vermeme (mutizm) ve yemeyi reddetme', 'Başkasının söz veya hareketlerini tekrarlama'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi'
  },
  {
    slug: 'dissosiyasyon-nedir',
    label: 'Dissosiyasyon',
    seoTitle: 'Dissosiyasyon (Çözülme) Nedir? Kendine Yabancılaşma | PSİKİYATRİ',
    seoDescription: 'Dissosiyasyon nedir? Kendini dışarıdan izliyormuş hissi, gerçeklikten kopma ve bellek boşlukları.',
    shortAnswer:
      'Dissosiyasyon, yoğun stres veya travma karşısında zihnin kendini korumak için algı, bellek veya kimlik bütünlüğünü geçici olarak koparmasıdır. Kişi kendini bir rüyada gibi veya bedenine dışarıdan bakıyormuş gibi hissedebilir.',
    keySigns: ['Kendini dışarıdan izliyormuş hissi (depersonalizasyon)', 'Çevrenin gerçek değilmiş ya da sisli görünmesi (derealizasyon)', 'Zaman atlamaları ve kısa süreli unutma boşlukları'],
    targetDisorderKey: 'dissociative',
    targetLabel: 'Dissosiyatif Bozukluklar'
  },
  {
    slug: 'hastalik-kaygisi',
    label: 'Hastalık kaygısı',
    seoTitle: 'Hastalık Kaygısı (Hipokondriazis) Nedir? | PSİKİYATRİ',
    seoDescription: 'Hastalık kaygısı nedir? Tüm tetkikler temiz çıkmasına rağmen ciddi hastalık korkusu.',
    shortAnswer:
      'Hastalık kaygısı (hipokondriazis), doktor muayeneleri ve kan-görüntüleme sonuçları normal çıkmasına rağmen kişinin ciddi bir hastalığı olduğuna dair yoğun ve dinmeyen bir korku taşımasıdır.',
    keySigns: ['Bedendeki en küçük ağrı veya seğirmeyi ölümcül yoruma bağlama', 'Sık sık doktor değiştirme ve internetten hastalık araştırma', 'Normal tahlil sonuçlarının kısa süreli rahatlatması'],
    targetDisorderKey: 'somatization',
    targetLabel: 'Hastalık Kaygısı Rehberi'
  },
  {
    slug: 'yeme-bozuklugu',
    label: 'Yeme bozukluğu',
    seoTitle: 'Yeme Bozuklukları Nedir? Anoreksiya ve Bulimiya | PSİKİYATRİ',
    seoDescription: 'Yeme bozukluğu nedir? Aşırı kilo verme takıntısı, tıkınırcasına yeme ve çıkarma davranışları.',
    shortAnswer:
      'Yeme bozuklukları; beden algısı ve kilo üzerine aşırı zihinsel meşguliyetle birlikte ciddi beslenme kısıtlaması (anoreksiya) veya kontrolsüz yeme atakları ve ardından kusma/telafi davranışlarıyla (bulimiya) giden tıbbi tablolardır.',
    keySigns: ['Aşırı zayıflığa rağmen kendini kilolu algılama', 'Gizli tıkınırcasına yeme nöbetleri', 'Yemek sonrası kusma, aşırı egzersiz veya müshil kullanımı'],
    targetDisorderKey: 'eating_disorders',
    targetLabel: 'Yeme Bozuklukları Rehberi'
  },
  {
    slug: 'bagimlilik',
    label: 'Bağımlılık',
    seoTitle: 'Bağımlılık Nedir? Alkol, Madde ve Davranışsal | PSİKİYATRİ',
    seoDescription: 'Bağımlılık nedir? Kontrol kaybı, tolerans gelişimi, yoksunluk belirtileri ve tedavi.',
    shortAnswer:
      'Bağımlılık, kişinin zararlı sonuçlarına rağmen alkol, madde veya kumar gibi davranışlar üzerinde kontrolünü kaybettiği, beynin ödül devrelerini etkileyen kronik ancak tedavi edilebilir bir beyin hastalığıdır.',
    keySigns: ['Bırakmayı istemesine rağmen kullanmaya devam etme', 'Aynı etki için miktarı artırma (tolerans)', 'Bırakıldığında titreme, terleme veya yoğun huzursuzluk'],
    targetDisorderKey: 'addiction',
    targetLabel: 'Bağımlılık Rehberi'
  },
  {
    slug: 'uzamis-yas',
    label: 'Uzamış yas',
    seoTitle: 'Uzamış (Komplike) Yas Nedir? | PSİKİYATRİ',
    seoDescription: 'Uzamış yas nedir? Sevilen birinin kaybı sonrası aylarca dinmeyen derin acı ve işlev kaybı.',
    shortAnswer:
      'Uzamış (komplike) yas, sevilen bir kişinin kaybının üzerinden uzun zaman geçmesine rağmen yoğun özlem, inanamama ve hayata devam edememe halinin ilk günkü şiddette sürmesidir.',
    keySigns: ['Kaybın üzerinden aylar geçmesine rağmen şiddetli acının sürmesi', 'Günlük yaşama, işe ve ilişkilere dönememe', 'Hayatın kayıp sonrası tamamen anlamsızlaştığı hissi'],
    targetDisorderKey: 'grief',
    targetLabel: 'Komplike Yas Rehberi'
  },
  {
    slug: 'intihar-dusuncesi',
    label: 'İntihar düşüncesi',
    seoTitle: 'İntihar Düşüncesi ve Kriz Durumunda Ne Yapılmalı? | PSİKİYATRİ',
    seoDescription: 'Kendine zarar verme veya intihar düşüncesi acil destek hatları ve ailelerin yapması gerekenler.',
    shortAnswer:
      'Ölüm arzusu, yaşamaya devam etmenin anlamsız görünmesi veya kendine zarar verme düşünceleri her zaman acil bir tıbbi kriz sinyalidir. Kişi yalnız bırakılmamalı; derhal 112 Acil Çağrı veya en yakın hastane acil servisine başvurulmalıdır.',
    keySigns: ['"Keşke uyumasam / yok olsam" veya vedalaşma ifadeleri', 'Aşırı umutsuzluk ve değerli eşyaları dağıtma', 'Acil tıbbi başvuru ve yakın gözetim gerektirir'],
    targetDisorderKey: 'acil-durumlar',
    targetLabel: 'Acil Destek Hatları (112)'
  },
  {
    slug: 'duygudurum-dalgalanmasi',
    label: 'Duygudurum dalgalanması',
    seoTitle: 'Duygudurum Dalgalanması Nedir? Neden Olur? | PSİKİYATRİ',
    seoDescription: 'Aşırı neşe ve öfkeden derin çökkünlüğe geçiş nedenleri ve bipolar değerlendirmesi.',
    shortAnswer:
      'Duygudurum dalgalanması; kişinin duygu durumunun aşırı enerjik, taşkın ya da öfkeli bir dönemden derin çökkünlüğe ve isteksizliğe doğru belirgin uçlar arasında gidip gelmesidir. Süre ve şiddete göre bipolar spektrum veya kişilik-stres etkenleri açısından değerlendirilir.',
    keySigns: ['Günler veya haftalar süren enerjik ve çökkün dönem geçişleri', 'Dönemlerle birlikte uyku ve konuşma hızında değişim', 'İlişki ve iş düzeninde dalgalanma'],
    targetDisorderKey: 'bipolar',
    targetLabel: 'Bipolar Bozukluk Rehberi'
  }
];
