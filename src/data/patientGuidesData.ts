export type DisorderKey = 
  | 'depression' 
  | 'anxiety' 
  | 'panic' 
  | 'bipolar' 
  | 'ocd' 
  | 'adhd' 
  | 'ptsd' 
  | 'social_anxiety'
  | 'insomnia'
  | 'somatization'
  | 'schizophrenia'
  | 'eating_disorders'
  | 'burnout'
  | 'addiction'
  | 'grief'
  | 'borderline'
  | 'specific_phobia'
  | 'agoraphobia'
  | 'postpartum'
  | 'pmdd'
  | 'dissociative'
  | 'bdd'
  | 'trichotillomania'
  | 'dementia'
  | 'autism'
  | 'childhood_adhd'
  | 'tourette_tic'
  | 'excoriation'
  | 'binge_eating'
  | 'postpartum_psychosis';

export interface DisorderInfo {
  key: DisorderKey;
  slug: string;
  name: string;
  shortTag: string;
  seoHeading: string;
  warmIntro: string;
  whatIs: string;
  whatIsNot: string;
  symptomsEmotions: string[];
  symptomsBody: string[];
  symptomsMind: string[];
  causes: string[];
  treatments: {
    therapy: string;
    meds: string;
    lifestyle: string;
  };
  familyGuide: {
    whatToSay: string[];
    whatNotToSay: string[];
  };
  differentialDiagnosis?: string;
  suicideRiskNotice?: string;
  whenToDoctor: string;
  faqs: { q: string; a: string }[];
  isDraft?: boolean;
  contentStatus?: 'complete' | 'placeholder';
  clinicalReviewStatus?: 'reviewed' | 'pending_review';
  clinicalDisorderIds?: string[];
  sources?: string[];
}

export const DISORDERS_PATIENT_DATA: Record<DisorderKey, DisorderInfo> = {
  depression: {
    key: 'depression',
    slug: 'depression',
    name: 'Depresyon (Majör Depresif Bozukluk)',
    shortTag: 'Depresyon Nedir?',
    seoHeading: 'Depresyon Nedir? Belirtileri, Nedenleri ve Tedavi Yolları',
    warmIntro: 'Depresyon irade zayıflığı ya da tembellik değildir; biyolojik, psikolojik ve sosyal etkenlerin etkileşimiyle gelişebilir. Tek bir nörotransmitter eksikliğiyle açıklanamaz. Tedavi seçimi belirtilerin şiddeti, önceki yanıt, riskler ve kişinin tercihleriyle belirlenir.',
    whatIs: 'Depresyon yalnızca üzgün hissetmek değildir. Bazen kişi eskiden keyif aldığı şeylere ilgisini kaybeder, günlük işlerini yapmakta zorlanır veya sürekli yorgun hisseder. Belirtiler herkeste aynı şekilde görülmez; kiminde uykusuzluk ve kilo kaybı, kiminde ise aşırı uyuma ve bedensel ağrılar ön plandadır. Haftalarca süren bu tablo kişinin çalışma, ilişki kurma ve karar alma kapasitesini doğrudan etkiler.',
    whatIsNot: 'Depresyon tavsiye dinlemekle, tatile çıkmakla ya da "güçlü durmaya çalışmakla" düzelmez. Kırık bir kemik iradeyle kaynamayacağı gibi, depresyon da biyolojik ve psikolojik destek gerektirir.',
    symptomsEmotions: [
      'Günün büyük bölümünde derin keder, içsel boşluk ve sebepsiz ağlama isteği',
      'Eski ilgi alanlarına ve hobilere karşı kayıtsızlık (anhedoni)',
      'Aşırı değersizlik hissi ve geçmişe dönük orantısız suçluluk duyguları',
      'Geleceğe dair umudun yitirilmesi'
    ],
    symptomsBody: [
      'Dinlenmeyle geçmeyen sürekli yorgunluk ve enerji kaybı',
      'Uyku düzeninde bozulma (özellikle sabaha karşı uyanıp tekrar dalamama ya da aşırı uyuma)',
      'İştah ve kilo değişiklikleri',
      'Tıbbi tetkiklerle açıklanamayan yaygın vücut ağrıları ve mide-bağırsak sorunları'
    ],
    symptomsMind: [
      'Odaklanma güçlüğü, okuduğunu anlamakta ve karar vermekte zorlanma',
      'Zihinsel yavaşlama ve unutkanlık',
      'Yaşamın anlamsızlaştığı hissi ve ölüme dair zihinsel meşguliyet'
    ],
    causes: [
      'Biyolojik ve Nöroplastik Faktörler: Depresyon indirgemeci bir "kimyasal dengesizlik" değildir; sinir hücreleri arasındaki bağlantıların (nöroplastisite), stres yanıt ekseninin (HPA aksı) ve ön beyin duygu devrelerinin karmaşık etkileşimidir.',
      'Genetik Yatkınlık: Birinci derece yakınlarında duygudurum bozukluğu öyküsü bulunan kişilerde biyolojik yatkınlık payı daha yüksek olabilir.',
      'Yaşam Olayları: Ağır kayıplar, yas, boşanma, kronik tükenmişlik, ekonomik baskı ya da çocukluk dönemi örselenmeleri.',
      'Fiziksel Sağlık: Tiroid bozuklukları (hipotiroidi), vitamin eksiklikleri (B12, D vitamini) ve kronik inflamatuar tablolar.'
    ],
    treatments: {
      therapy: 'Kanıta Dayalı Psikoterapiler: Bilişsel Davranışçı Terapi (BDT), Kişilerarası İlişkiler Terapisi (KİPT) ve Kabul ve Kararlılık Terapisi (ACT). Otomatik olumsuz düşünce kalıplarını, ruminasyonu ve sosyal geri çekilmeyi aşarak kalıcı baş etme becerileri kazandırır.',
      meds: 'Antidepresan ve Biyolojik Tedaviler: Beyindeki sinaptik plastisiteyi (BDNF salınımı) ve nöral devre dengesini destekler. Tipik madde bağımlılığı örüntüsü oluşturmaz ve kişiliği değiştirmez; fizyolojik uyum nedeniyle hekim eşliğinde azaltılarak kesilir. Hafif tablolarda terapi tek başına yeterli olabilirken; orta ve ağır depresyonda ilaç-terapi kombinasyonu, dirençli tablolarda ise güçlendirme (lityum vb.) veya nöromodülasyon (rTMS) uygulanır.',
      lifestyle: 'Sirkadiyen uyku ritminin korunması, sabah doğal gün ışığı, haftalık düzenli aerobik yürüyüşler ve sosyal bağların sürdürülmesi iyileşmeyi hızlandırır.'
    },
    differentialDiagnosis: 'Bipolar Bozukluk Ayırıcı Tanısı: Geçmişinizde uyku ihtiyacınızın belirgin azalmasına rağmen kendinizi olağanüstü enerjik hissettiğiniz, aşırı neşeli veya öfkeli olduğunuz, normalden çok hızlı konuştuğunuz veya riskli kararlar aldığınız dönemler olduysa hekiminize mutlaka bildirin. Bipolar depresyonda tek başına antidepresan kullanımı mani atağını tetikleyebilir; bu durumlarda duygudurum dengeleyiciler tedavinin temel omurgasını oluşturur.',
    suicideRiskNotice: 'İntihar Riski ve Acil Müdahale: Yoğun umutsuzluk, "artık kimseye yük olmak istemiyorum" hissi veya kendinize zarar verme düşünceleriniz varsa bu durum acil bir tıbbi tablodur. Bu hisleri yalnız taşımayın; derhal en yakın hastane acil servisine başvurun, güvendiğiniz bir yakınınızla paylaşın veya 112 Acil Çağrı Merkezini arayın.',
    familyGuide: {
      whatToSay: [
        '“Senin yanındayım, acele etmene gerek yok.”',
        '“Bu bir sağlık sorunu; senin hatan ya da iradesizliğin değil.”',
        '“Bugün hiçbir şey yapmak istemiyorsan sadece yanında oturabilirim.”',
        '“Birlikte bir uzmana gidelim, süreci beraber takip edelim.”'
      ],
      whatNotToSay: [
        '“Kafaya takma, geçer.”',
        '“Neyin eksik ki? Bak haline şükret.”',
        '“Her şey insanın kendi beyninde biter, biraz gayret et.”',
        '“Bir tatile çıksan hiçbir şeyin kalmaz.”'
      ]
    },
    whenToDoctor: 'Belirtileriniz iki haftadan uzun süredir kesintisiz devam ediyorsa, günlük sorumluluklarınızı aksatıyorsa ya da kendinize zarar verme düşünceleri eşlik ediyorsa vakit kaybetmeden bir psikiyatri hekimine başvurmalısınız.',
    faqs: [
      {
        q: 'Depresyon tedavi edilmezse kendi kendine geçer mi?',
        a: 'Kimi durumlarda aylar sonra hafifleme görülebilse de, tedavi edilmeyen depresyonun kronikleşme ve tekrarlama riski oldukça yüksektir. Profesyonel tedavi süreci hem kısaltır hem de yaşam kalitesini korur.'
      },
      {
        q: 'Antidepresanlar bağımlılık yapar mı?',
        a: 'Hayır. Antidepresanlar aşerme ve doz tırmandırma ile giden tipik madde bağımlılığı örüntüsü oluşturmaz. Ancak ilaç kesilirken fizyolojik adaptasyona bağlı kesilme belirtisi olasılığını ve şiddetini azaltmaya yardımcı olmak üzere hekim kontrolünde kademeli azaltım yapılır (yine de geçici belirtiler görülebilir).'
      },
      {
        q: 'İlaç tedavisi ne kadar sürer?',
        a: 'İlk depresyon atağında, belirtiler tamamen düzeldikten sonra beynin iyilik halini pekiştirmek için koruyucu tedaviye genellikle 6 ila 9 ay devam edilir. İlacı erken bırakmak nüks riskini artırır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['mdd', 'pdd'],
    sources: ['https://www.nice.org.uk/guidance/ng222']
  },
  anxiety: {
    key: 'anxiety',
    slug: 'anxiety',
    name: 'Yaygın Anksiyete (Kaygı Bozukluğu)',
    shortTag: 'Anksiyete Nedir?',
    seoHeading: 'Anksiyete (Kaygı Bozukluğu) Nedir? Belirtileri ve Nasıl Geçer?',
    warmIntro: 'Yaygın anksiyete bozukluğu, kontrol edilmesi güç ve işlevselliği etkileyen süreğen endişeyle karakterizedir. BDT ve uygun ilaç tedavileri etkili seçeneklerdir. Bu durum bir kuruntu değil, tedavi edilebilen bir tıbbi tablodur.',
    whatIs: 'Kişinin en az altı aydır kontrol etmekte zorlandığı; sağlık, iş, aile ya da para gibi günlük konular hakkında sürekli ve orantısız bir endişe yaşamasıdır. Zihin sürekli en kötü olasılıkları hesaplar; beden ise sanki her an bir tehditle karşılaşacakmış gibi kasılı kalır.',
    whatIsNot: 'Kaygı bozukluğu aşırı evhamlılık ya da gereksiz telaş değildir. Beynin tehdit algılama mekanizmasındaki işlevsel bir aşırı uyarılmadır.',
    symptomsEmotions: [
      'Günün büyük bölümünde dinmeyen huzursuzluk ve tetikte olma hali',
      'Endişe döngüsünü durdurmakta güçlük',
      'Çabuk parlama, sabırsızlık ve tahammül sınırının düşmesi',
      'Belirsizliğe karşı aşırı tahammülsüzlük'
    ],
    symptomsBody: [
      'Boyun, omuz ve sırt kaslarında kronik sertlik ve ağrılar',
      'Göğüste sıkışma hissi, nefes darlığı ve çarpıntı',
      'Mide krampları, sindirim düzensizlikleri ve bağırsak hassasiyeti',
      'Uykuya dalmakta zorlanma ve gece diş sıkma (bruksizm)'
    ],
    symptomsMind: [
      'Zihnin birden boşalması veya dikkatini toplayamama',
      'Her durumu en kötü senaryoyla sonuçlanacak gibi kurgulama',
      'Olayları sürekli kontrol etme ve aşırı tedbir alma ihtiyacı'
    ],
    causes: [
      'Biyolojik Faktörler: Genetik yatkınlık, tehdit işleme devrelerindeki duyarlılık ve stres yanıt sistemlerinin etkileşimi rol oynayabilir; tablo tek bir kimyasal dengesizliğe indirgenemez.',
      'Yaşam Öyküsü: Öngörülemeyen ya da aşırı koruyucu-kaygılı aile ortamında büyümek.',
      'Süreğen Stres: Uzun süreli iş yoğunluğu, ekonomik güvensizlik ya da tükenmişlik.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi: Zihnin ürettiği felaket senaryolarını rasyonel delillerle sınamayı, belirsizliğe tahammülü geliştirmeyi ve bedensel gerginliği yatıştıran teknikleri öğretir.',
      meds: 'SSRI ve SNRI grubu ilaçlar: Sinir sisteminin aşırı uyarılmışlığını yatıştırır ve alarm eşiğini dengeler. Tipik bağımlılık örüntüsü oluşturmaz; hekim kontrolünde azaltılarak kesilir.',
      lifestyle: 'Kafein tüketimini sınırlandırmak, diyafram nefesi egzersizleri ve düzenli fiziksel aktivite otonom sinir sistemini dengelemeye yardımcı olur.'
    },
    familyGuide: {
      whatToSay: [
        '“Kaygılandığını görüyorum; şu an güvendesin ve yanındayım.”',
        '“Nefesini yavaşlatmana eşlik edebilirim, acelemiz yok.”',
        '“Zihninin sana en kötüyü düşündürdüğünü biliyorum; gerçekçi olasılıkları sakin bir anında konuşabiliriz.”'
      ],
      whatNotToSay: [
        '“Boşuna büyütüyorsun, bunda dert edilecek ne var?”',
        '“Biraz sakin olsana!” (Kaygı anında bunu söylemek gerilimi artırır)'
      ]
    },
    whenToDoctor: 'Kaygılarınız uykunuzu kaçırıyorsa, kas ve mide ağrılarıyla bedeninize yansıyorsa ve günün çoğunu endişeli geçiriyorsanız profesyonel değerlendirme almalısınız.',
    faqs: [
      {
        q: 'Anksiyete kalp krizine ya da felce yol açar mı?',
        a: 'Daha önce tıbbi nedenleri dışlanmış anksiyete çarpıntısı sempatik alarm yanıtıdır; doğrudan kalp krizine ya da damar tıkanıklığına yol açmaz. Yeni veya atipik göğüs ağrısı, senkop ve nefes darlığında ise acil tıbbi değerlendirme gerekir.'
      },
      {
        q: 'Kaygıyla yaşamak bir kader midir?',
        a: 'Hayır. Anksiyete bozuklukları psikiyatride tedavi yanıtı en yüksek tablolardan biridir; terapi ve gerekirse ilaçla yaşam kalitesi yeniden kazanılır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['gad'],
    sources: ['https://www.nice.org.uk/guidance/cg113']
  },
  panic: {
    key: 'panic',
    slug: 'panic',
    name: 'Panik Atak & Panik Bozukluk',
    shortTag: 'Panik Atak Nedir?',
    seoHeading: 'Panik Atak Nedir? Belirtileri ve Kalp Krizinden Farkı',
    warmIntro: 'Panik atak belirtileri genellikle dakikalar içinde zirveye ulaşır. İlk kez ortaya çıkan, alışılmadık veya şiddetli göğüs ağrısı, nefes darlığı ve bayılma tıbbi değerlendirme gerektirebilir. Panik atak tanısı bütün tetkiklerin normal olmasını garanti etmez.',
    whatIs: 'Aniden başlayan ve yoğun korku ya da bedensel belirtilerle seyreden bir nöbettir. Tekrarlayan panik ataklarda çoğu zaman otonom sinir sisteminin yanlış alarmı rol oynasa da, yeni başlayan veya atipik belirtilerde gerekli tıbbi değerlendirme ihmal edilmemelidir.',
    whatIsNot: 'Bilinen ve tıbbi değerlendirmeden geçmiş panik ataklarda yaşanan belirtiler otonom alarm yanıtıyla ilişkilidir; ancak göğüs ağrısı veya bayılma gibi acil belirtiler her zaman ciddiyetle ele alınmalıdır.',
    symptomsEmotions: [
      'Yoğun ölüm korkusu (“Kalp krizi geçiriyorum” hissi)',
      'Kontrolünü kaybetme veya çıldırma endişesi',
      'Kendine yabancılaşma (depersonalizasyon) ya da çevrenin rüya gibi gerçekdışı gelmesi (derealizasyon)'
    ],
    symptomsBody: [
      'Kalbin çok hızlı ve sert çarpması (taşikardi)',
      'Nefes alamama, boğazda tıkanma ve hava açlığı hissi',
      'Göğüste baskı, yanma ya da batma',
      'Ellerde, kollarda ya da dudak çevresinde uyuşma ve karıncalanma',
      'Baş dönmesi, sersemlik ve bayılacak gibi olma'
    ],
    symptomsMind: [
      '“Ya yine olursa?” korkusuyla yalnız kalamama (beklenti anksiyetesi)',
      'Hastanelerden uzaklaşamama veya kalabalık mekanlara girmekten kaçınma (Agorafobi)'
    ],
    causes: [
      'Otonom Sinir Sistemi Uyarılması: “Savaş ya da kaç” mekanizmasının gereksiz yere devreye girmesi.',
      'Bedensel Duyumları Felaketleştirme: Normal bir nabız hızlanmasını doğrudan hayati bir tehlike olarak yorumlama eğilimi.',
      'Tetikleyici Faktörler: Ağır yorgunluk, uykusuzluk, yoğun kafein tüketimi ya da dönemsel krizler.'
    ],
    treatments: {
      therapy: 'Panik Odaklı BDT: Bedensel duyumların tehlikesiz olduğunu öğretir; solunum kontrolü ve kaçınılan durumlara aşamalı maruz bırakma ile atak döngüsünü kırar.',
      meds: 'SSRI / SNRI tedavisi: Beyindeki alarm eşiğini yükselterek atak sıklığını ve şiddetini kontrol altına alır.',
      lifestyle: 'Atak anında nefesi burundan 4 saniyede alıp ağızdan 6 saniyede yavaşça vermek parasempatik sistemi devreye sokar.'
    },
    familyGuide: {
      whatToSay: [
        '“Bu bir panik atak; kalbin sağlıklı ve güvendesin.”',
        '“Bu nöbet birkaç dakika içinde hafifleyecek, yanında bekliyorum.”',
        '“Nefesini yavaşça ver, ayaklarını yere bas ve sesime odaklan.”'
      ],
      whatNotToSay: [
        '“Yine mi numara yapıyorsun?”',
        '“Abartıyorsun, kendi kendine geçer!” (Yaşanan sıkıntıyı küçümsemek yalnızlık hissini artırır)'
      ]
    },
    whenToDoctor: 'İlk kez yaşanıyorsa kardiyak nedenleri dışlamak için acil değerlendirme gerekir; tıbbi incelemeler sonrasında tekrarlıyorsa psikiyatriye başvurulmalıdır.',
    faqs: [
      {
        q: 'Panik atak ne kadar sürer?',
        a: 'Genellikle dakikalar içinde doruğa ulaşıp kendiliğinden yatışır. Beden fizyolojik olarak o alarm seviyesinde uzun süre kalamaz.'
      },
      {
        q: 'Panik ataktan ölen kimse var mıdır?',
        a: 'Daha önce tıbbi olarak değerlendirilmiş izole bir panik atak doğrudan kalp durmasına yol açmaz; ancak ilk kez yaşanıyorsa ya da göğüs ağrısı, kola/çeneye yayılım, nefes darlığı veya bayılma eşlik ediyorsa kalp ve diğer acil tıbbi nedenleri dışlamak için 112 veya acil servise başvurulmalıdır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['panic'],
    sources: ['https://www.nice.org.uk/guidance/cg113']
  },
  bipolar: {
    key: 'bipolar',
    slug: 'bipolar',
    name: 'Bipolar Bozukluk (İki Uçlu Duygudurum)',
    shortTag: 'Bipolar Nedir?',
    seoHeading: 'Bipolar Bozukluk Nedir? Evreleri, Belirtileri ve Tedavisi',
    warmIntro: 'Bipolar bozukluk, kişinin duygu, enerji ve hareketlilik düzeyinde taşkınlık (mani ya da hipomani) ve çökkünlük dönemleriyle seyreden biyolojik bir duygudurum bozukluğudur. Koruyucu tedavi sürdürüldüğünde bireyler dengeli, üretken ve düzenli bir yaşam sürdürebilir.',
    whatIs: 'Bipolar I tanısı için mani öyküsü esastır; depresif epizod zorunlu değildir. Bipolar II ise hipomani ve majör depresif epizodlarla karakterizedir. Mani döneminde kişi günlerce az uyumasına rağmen kendini çok enerjik hisseder, düşünceleri hızlanır, çok konuşur ve riskli kararlar alabilir.',
    whatIsNot: 'Ataklar yalnızca gün içindeki olağan duygu değişimleri değildir; genellikle günler veya haftalar sürer ve biyolojik sirkadiyen ritimlerle ilişkilidir.',
    symptomsEmotions: [
      'Mani Dönemi: Aşırı coşku, büyüklük fikirleri ya da orantısız öfke ve tahammülsüzlük',
      'Depresyon Dönemi: Derin keder, hiçbir şeyden tat alamama ve yoğun suçluluk'
    ],
    symptomsBody: [
      'Mani Dönemi: Uyku ihtiyacında belirgin azalma (Günde 2 saat uyuyup yorgunluk hissetmeme)',
      'Mani Dönemi: Çok hızlı ve kesintisiz konuşma, yerinde duramama',
      'Depresyon Dönemi: Aşırı uyuma isteği ya da uyuyamama, ağır bitkinlik'
    ],
    symptomsMind: [
      'Mani Dönemi: Zihinde fikirlerin yarışması, riskli harcamalar ve düşüncesiz girişimler',
      'Depresyon Dönemi: Düşüncelerin yavaşlaması, karar verememe ve umutsuzluk'
    ],
    causes: [
      'Genetik Yatkınlık: Psikiyatride kalıtımsal geçişi en belirgin tablolardan biridir.',
      'Biyolojik Ritim ve Nörokimya: Beynin sirkadiyen saati ve iletici dengelerindeki hassasiyet. Uykusuzluk mani atağını tetikleyebilir.'
    ],
    treatments: {
      therapy: 'Psikoeğitim ve Sosyal Ritim Terapisi: Hastaya ve ailesine erken atak işaretlerini tanımayı ve düzenli uyku ritmini korumayı öğretir.',
      meds: 'Duygudurum Dengeleyiciler (Lityum vb.) ve yeni kuşak tedaviler: Atakları önlemenin ve dengede kalmanın temel dayanağıdır.',
      lifestyle: 'En önemli adımlardan biri: Her gün benzer saatte yatıp uyanmaya çalışmak ve uyku düzenini korumak.'
    },
    familyGuide: {
      whatToSay: [
        '“İlacını düzenli aldığın sürece hayatının kontrolü sende, yanındayız.”',
        '“Uyku saatlerinin bozulduğunu fark ettim; gel hekimimizle durumu paylaşalım.”'
      ],
      whatNotToSay: [
        '“Biraz neşelenince hemen havalandın.”',
        '“İyileştin artık, ilacı bırakabilirsin.” (En tehlikeli yaklaşımdır; yeni bir atağı tetikler)'
      ]
    },
    whenToDoctor: 'Uyku ihtiyacında ani azalma, aşırı hızlı konuşma, riskli harcamalar ya da derin çökkünlük fark edildiğinde gecikmeden psikiyatri doktoruna danışılmalıdır.',
    faqs: [
      {
        q: 'Bipolar tanısı alan kişiler evlenebilir ve çalışabilir mi?',
        a: 'Evet. Düzenli hekim takibi ve koruyucu tedavi ile bipolar bireyler aile kurabilir, mesleklerinde başarılı olabilir ve dengeli bir hayat sürebilirler.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['bipolar', 'bipolar2'],
    sources: ['https://www.nice.org.uk/guidance/cg185']
  },
  ocd: {
    key: 'ocd',
    slug: 'ocd',
    name: 'Obsesif Kompulsif Bozukluk (OKB & Takıntı)',
    shortTag: 'OKB Nedir?',
    seoHeading: 'OKB (Obsesif Kompulsif Bozukluk) Nedir? Takıntılar Nasıl Geçer?',
    warmIntro: 'OKB obsesyonlar, kompulsiyonlar veya her ikisiyle seyredebilir. İçgörü düzeyi değişkendir. ERP içeren BDT ve SSRI tedavileri temel seçenekler arasındadır.',
    whatIs: 'Bulaşma şüphesiyle defalarca el yıkamak, kapının ya da ocağın kapalı olduğundan emin olamayıp tekrar tekrar kontrol etmek veya içinden sayılar sayarak kötü bir şeyi engellemeye çalışmak tipik OKB örnekleridir. Ritüeller kısa süreli bir rahatlama sağlasa da kaygıyı uzun vadede sürdürür.',
    whatIsNot: 'OKB sıradan bir titizlik ya da düzen merakı değildir. Kişiye saatlerce acı çektiren ve günlük yaşamını kısıtlayan bir kaygı tablosudur.',
    symptomsEmotions: [
      'İstenmeyen bir düşünce akla geldiğinde duyulan yoğun suçluluk ve huzursuzluk',
      'Bir şeylerin eksik, kirli ya da tam olmadığına dair içsel baskı'
    ],
    symptomsBody: [
      'Aşırı el yıkamaktan tahriş olmuş cilt ve eller',
      'Ritüelleri tekrarlamaktan kaynaklanan fiziksel ve zihinsel tükenmişlik'
    ],
    symptomsMind: [
      'Bulaşma ve kirlenme şüpheleri (kapı kollarına dokunamama)',
      'Kuşku takıntıları (kapıyı, ütüyü, ocağı defalarca kontrol etme)',
      'Simetri ve düzen takıntıları',
      'Zihinsel ritüeller (belirli kelimeleri ya da duaları belirli sayılarda tekrarlama)'
    ],
    causes: [
      'Nörobiyolojik Devreler: Beynin ön bölgesi ile derin çekirdekleri arasındaki filtreleme sisteminin takılı kalması.',
      'Serotonin İletimi: Sinir hücreleri arasındaki iletim dengesizlikleri ve genetik etkenler.'
    ],
    treatments: {
      therapy: 'Tepki Önleme ile Maruz Bırakma (ERP): OKB tedavisinde kanıt gücü en yüksek psikoterapi yöntemidir; kaygıyla ritüel yapmadan kalabilme becerisini kazandırır.',
      meds: 'Serotonin geri alım inhibitörleri (SSRI) uygun dozlarda beyin devrelerindeki döngüyü rahatlatır.',
      lifestyle: 'Ritüelleri kademeli olarak ertelemeyi denemek (örneğin el yıkamayı birkaç dakika geciktirmek).'
    },
    familyGuide: {
      whatToSay: [
        '“Bu takıntıların sana sıkıntı verdiğini biliyorum; bu senin suçun değil, bir hastalık.”',
        '“Sana sürekli kapının kilitli olduğunu teyit etmem takıntıyı büyütüyor; gel terapistin planına sadık kalalım.”'
      ],
      whatNotToSay: [
        '“Yıkama şu elini, saçmalama!” (Utandırmak ve baskı kurmak sıkıntıyı artırır)',
        'Ritüellere ortak olmak (onun yerine kapıları kontrol etmek OKB\'yi besler)'
      ]
    },
    whenToDoctor: 'Takıntılar ve ritüeller günde bir saatten fazla vaktinizi alıyor, işinizi veya ilişkilerinizi aksatıyorsa mutlaka bir uzmana danışmalısınız.',
    faqs: [
      {
        q: 'Aklıma gelen kötü düşünceler kötü biri olduğumu mu gösterir?',
        a: 'Hayır. OKB zihni tam da kişinin en çok değer verdiği ve korktuğu konular üzerinden tehdit eder. Bu düşünceler gerçek isteklerinizi değil, istemsiz obsesif düşünceleri yansıtır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['ocd'],
    sources: ['https://www.nice.org.uk/guidance/cg31']
  },
  adhd: {
    key: 'adhd',
    slug: 'adhd',
    name: 'Yetişkin DEHB (Dikkat Eksikliği ve Hiperaktivite)',
    shortTag: 'Yetişkin DEHB Nedir?',
    seoHeading: 'Yetişkin DEHB Nedir? Belirtileri ve Tanı Yolları',
    warmIntro: 'DEHB nörogelişimsel bir bozukluktur; tembellik, disiplinsizlik ya da zeka eksikliği değildir. Hiperfokus ve zaman yönetimi güçlükleri görülebilir ancak tek başlarına tanı kriteri değildir. Tanı çocukluk öyküsü ve işlev kaybı değerlendirmesine dayanır.',
    whatIs: 'Çocukluktan itibaren süregelen; dikkat düzenleme güçlüğü, işleri sürekli erteleme, zaman yönetiminde zorlanma, eşyaları sık kaybetme ve içsel huzursuzlukla seyreden nörogelişimsel bir tablodur.',
    whatIsNot: 'DEHB sadece çocuklara özgü bir "yaramazlık" değildir; yetişkinlerin iş hayatını, ilişkilerini ve günlük düzenlerini doğrudan etkiler.',
    symptomsEmotions: [
      'Potansiyelini hayata geçirememe kaynaklı sürekli yetersizlik hissi',
      'Eleştiriye ve reddedilmeye karşı aşırı duygusal hassasiyet'
    ],
    symptomsBody: [
      'Sürekli ayak sallama ya da parmaklarla ritim tutma',
      'İçeride durmayan bir motor varmış gibi huzursuz hissetme'
    ],
    symptomsMind: [
      'Kronik erteleme ve işe başlamakta zorlanma',
      'Zamanı hesaplayamama ve randevulara sık geç kalma',
      'Telefon, cüzdan ve anahtarları sık kaybetme',
      'Karşısındakini dinlerken zihnin kolayca dağılması'
    ],
    causes: [
      'Ön Beyin Dopamin İletimi: Beynin ödül ve dikkat ağlarındaki genetik temelli sinyal farklılığı.'
    ],
    treatments: {
      therapy: 'DEHB Odaklı BDT: Zaman yönetimi, ajanda kullanımı ve görevleri küçük adımlara bölme stratejileri kazandırır.',
      meds: 'Psikiyatrist kontrolünde verilen ilaç tedavileri odaklanma kimyasını dengeleyerek işlevselliği belirgin ölçüde artırır.',
      lifestyle: 'Çalışma alanındaki görsel dağınıklığı azaltmak, kısa odaklanma aralıkları (Pomodoro) uygulamak ve düzenli egzersiz yapmak faydalıdır.'
    },
    familyGuide: {
      whatToSay: [
        '“Bunu beni önemsemediğin için unutmadığını biliyorum.”',
        '“İşi küçük adımlara bölelim, ilk adımı beraber atalım.”'
      ],
      whatNotToSay: [
        '“Biraz kafanı versen yaparsın, tembellik ediyorsun!”',
        '“Neden herkes gibi düzenli olamıyorsun?”'
      ]
    },
    whenToDoctor: 'Çocukluğunuzdan bu yana dikkat dağınıklığı ve erteleme iş ya da evlilik hayatınızı belirgin biçimde aksatıyorsa hekime başvurmalısınız.',
    differentialDiagnosis: 'Uyku bozuklukları, anksiyete, depresyon, bipolar bozukluk ve madde kullanımına bağlı dikkat güçlükleri ayırıcı tanıda mutlaka incelenir; sosyal medyada dolaşan belirti kümeleri ayrı bir DSM tanısı olarak değerlendirilmemelidir.',
    faqs: [
      {
        q: 'DEHB ilaçları bağımlılık yapar mı?',
        a: 'Uyarıcı (stimülan) ilaçlar kontrollü reçeteli statüdedir ve hekim dışı yüksek doz/uygunsuz kullanımda kötüye kullanım ve bağımlılık potansiyeli taşır. Bununla birlikte hekim gözetiminde ve terapötik oral dozlarda düzenli kullanıldığında kötüye kullanım riski düşüktür; uzun vadeli çalışmalarda tedavi edilen DEHB\'de madde kullanım riskinin artmadığı gösterilmiştir.'
      },
      {
        q: 'DEHB testi tek başına tanı koyar mı?',
        a: 'Hayır. Tarama ölçekleri veya bilgisayarlı dikkat testleri yalnızca yardımcı araçlardır; erişkin DEHB tanısı çocukluk döneminden başlayan belirtiler, birden fazla yaşam alanındaki işlev kaybı ve uzunlamasına klinik görüşme ile konur.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['adhd'],
    sources: ['https://www.nice.org.uk/guidance/ng87']
  },
  ptsd: {
    key: 'ptsd',
    slug: 'ptsd',
    name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
    shortTag: 'Travma (TSSB) Nedir?',
    seoHeading: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir? Belirtileri ve Tedavisi',
    warmIntro: 'Travma sonrası stres bozukluğu; yeniden yaşantılama, kaçınma ve diğer travmayla ilişkili belirtilerle seyredebilir. Travma odaklı psikoterapiler temel tedavilerdir. Belleğin beyinde kaydedilememesi tek ve kanıtlanmış bir mekanizma değildir.',
    whatIs: 'Travmatik olayın zihne istemsizce hücum etmesi (flashback), kabuslar, olayı hatırlatan ortamlardan kaçınma ve sürekli tetikte olma haliyle seyreden psikiyatrik bir tablodur.',
    whatIsNot: 'TSSB yalnızca unutamamak değildir; beynin hafıza ve korku merkezleri arasındaki işleme sürecinin kesintiye uğramasıdır.',
    symptomsEmotions: [
      'Duygusal hissizleşme ve sevdiklerine karşı sevgi hissedememe',
      'Geleceğe dair derin bir güvensizlik hissi'
    ],
    symptomsBody: [
      'Ani seslerde ya da hareketlerde yerinden sıçrama (aşırı irkilme)',
      'Geceleri terleme, kabuslarla uyanma ve uykuya dalamama'
    ],
    symptomsMind: [
      'Flashback: Olay sanki şu an tekrar yaşanıyormuş gibi hissetme',
      'Olayı hatırlatan kişilerden, mekanlardan ve sohbetlerden kaçınma'
    ],
    causes: [
      'Nörobiyolojik ve Bilişsel Etkenler: Ağır travmatik yaşantı sonrasında tehdit işleme devreleri, stres yanıt sistemi ve bellek işleme süreçleri çok boyutlu biçimde etkilenebilir.'
    ],
    treatments: {
      therapy: 'EMDR ve Travma Odaklı BDT: Travmatik anıların güvenli klinik ortamda yeniden işlenmesine ve travma ilişkili belirtilerin azalmasına yardımcı olur.',
      meds: 'Yoğun kaygı, uyku bozukluğu ve çökkünlüğü yatıştırmak için hekim kontrolünde ilaç tedavisi uygulanır.',
      lifestyle: 'Topraklama teknikleri (beş duyuya odaklanma egzersizleri) ve güvenli bir sosyal destek ortamı.'
    },
    familyGuide: {
      whatToSay: [
        '“Olay geride kaldı; şu an benimlesin ve güvendesin.”',
        '“Anlatmak istediğinde dinlerim, konuşmak istemezsen seni zorlamam.”'
      ],
      whatNotToSay: [
        '“Aylar geçti, artık unutmalısın.”',
        '“Bunu sürekli düşünerek hayatı kendine zehir ediyorsun.”'
      ]
    },
    whenToDoctor: 'Olayın üzerinden bir aydan fazla zaman geçmesine karşın kabuslar, kaçınmalar ve irkilmeler sürüyorsa uzmana başvurulmalıdır.',
    faqs: [
      {
        q: 'EMDR terapisi ne işe yarar?',
        a: 'EMDR ve travma odaklı BDT, travmatik yaşantıya bağlı aşırı tehdit algısının ve yeniden yaşantılama belirtilerinin güvenli biçimde azaltılmasına yardımcı olur.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['ptsd', 'complex_ptsd'],
    sources: ['https://www.nice.org.uk/guidance/ng116']
  },
  social_anxiety: {
    key: 'social_anxiety',
    slug: 'social_anxiety',
    name: 'Sosyal Anksiyete Bozukluğu (Sosyal Fobi)',
    shortTag: 'Sosyal Fobi Nedir?',
    seoHeading: 'Sosyal Anksiyete (Sosyal Fobi) Nedir? Belirtileri ve Tedavi Yolları',
    warmIntro: 'Sosyal anksiyete, olumsuz değerlendirilme korkusuyla ilişkili belirgin sıkıntı veya kaçınmadır. Sosyal anksiyeteye özgü BDT temel seçeneklerden biridir. Kişi aslında insanlarla bağ kurmak ister; ancak yargılanma korkusu iletişimin önüne geçer.',
    whatIs: 'Topluluk önünde konuşurken, kalabalık bir ortamda yemek yerken hatta birine adres sorarken ortaya çıkan yoğun kaygı, yüzde kızarma, seste titreme ve terleme gibi bedensel belirtilerle seyreder.',
    whatIsNot: 'Sosyal anksiyete asosyallik ya da insanları sevmeme durumu değildir; yargılanma kaygısının yarattığı bir geri çekilmedir.',
    symptomsEmotions: [
      'Topluluk içinde küçük düşme ve alay konusu olma endişesi',
      'Sosyal bir buluşma öncesinde günlerce süren beklenti kaygısı',
      'Sürekli kendini dışarıdan bir göz gibi izleyip kusur arama'
    ],
    symptomsBody: [
      'Yüzde ani kızarma ve sıcak basması',
      'Ellerde, seste ya da bacaklarda belirgin titreme',
      'Aşırı terleme, çarpıntı ve yutkunma güçlüğü'
    ],
    symptomsMind: [
      '“Herkes bana bakıyor ve beceriksiz olduğumu düşünüyor” inancı',
      'Buluşma bittikten sonra her cümleyi zihninde didikleme ve kendini eleştirme',
      'Konuşurken zihnin bir anda donması'
    ],
    causes: [
      'Sosyal İpuçlarına Karşı Aşırı Duyarlılık: Beynin tehdit algılayıcısının sosyal durumlarda alarm vermesi.',
      'Geçmiş Yaşantılar: Çocuklukta akran zorbalığı ya da aşırı eleştirel ebeveyn tutumları.',
      'Mizaç Özellikleri: Çevresel uyarılara karşı doğuştan gelen çekingen mizaç.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi: Rezil olma endişelerini gerçekçi deneylerle sınamayı ve aşamalı maruz bırakma ile sosyal becerileri güçlendirmeyi hedefler.',
      meds: 'Serotonin düzeyini dengeleyen ilaçlar ve belirli durumlarda bedensel belirtileri yatıştıran hekim kontrollü tedaviler.',
      lifestyle: 'Kişinin kendi değer ve hedefleriyle uyumlu, güvenli ve kademeli sosyal adımlar belirlemek ve öz-şefkat pratikleri.'
    },
    familyGuide: {
      whatToSay: [
        '“Heyecanlanman çok doğal ve insani, adım atman bile çok değerli.”',
        '“Kusursuz olmak zorunda değilsin; olduğun halinle yeterlisin.”'
      ],
      whatNotToSay: [
        '“Neden bu kadar pısırıksın, iki kelime konuşamadın!”',
        '“Korkacak ne var bunda, herkes konuşuyor işte!”'
      ]
    },
    whenToDoctor: 'Kaygı nedeniyle okulunuzu, iş görüşmelerinizi ya da ilişkilerinizi ertelemeye başladıysanız hekime başvurmalısınız.',
    faqs: [
      {
        q: 'Sosyal fobi ilaçsız düzelir mi?',
        a: 'Hafif ve orta düzey durumlarda Bilişsel Davranışçı Terapi tek başına son derece etkilidir ve kalıcı beceriler kazandırır.'
      },
      {
        q: 'Kızarmayı engellemeye çalışmak neden işe yaramaz?',
        a: 'Kızarmayı bastırmaya çalıştıkça beyin durumu tehlike olarak algılar ve kızarma artar. Tedavide amaç kızarmayı saklamak değil, kızarmanın dünyanın sonu olmadığını deneyimlemektir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['social_anxiety'],
    sources: ['https://www.nice.org.uk/guidance/cg159']
  },
  insomnia: {
    key: 'insomnia',
    slug: 'insomnia',
    name: 'Kronik Uykusuzluk Bozukluğu (İnsomni)',
    shortTag: 'Uykusuzluk Nedir?',
    seoHeading: 'Kronik Uykusuzluk (İnsomni) Nedir? Neden Olur ve Nasıl Çözülür?',
    warmIntro: 'Uykusuzluk yalnızca gece uyuyamamak değildir; yatağın bir dinlenme alanından çıkıp endişe üretilen bir mekana dönüşmesidir. Uyumaya çalıştıkça kaygının arttığı bu döngü, doğru yaklaşımlarla kalıcı biçimde kırılabilir.',
    whatIs: 'Kronik insomni, yeterli uyku fırsatına rağmen uyku güçlüğü ve gündüz işlev kaybının genellikle haftada en az üç gece, en az üç ay sürmesiyle karakterizedir. Gece bölünmesi gündüz yorgunluğuna, dikkat dağınıklığına ve tahammülsüzlüğe yol açar.',
    whatIsNot: 'Kronik uykusuzluk bir karakter kaderi ya da ömür boyu uyku hapına mahkumiyet değildir; beynin uyku-uyanıklık ritminin yeniden düzenlenmesiyle tedavi edilir.',
    symptomsEmotions: [
      'Akşam yaklaştıkça artan “Yine uyuyamayacağım” kaygısı',
      'Gün içinde sabırsızlık, gerginlik ve çabuk parlama',
      'Tükenmişlik ve motivasyon kaybı'
    ],
    symptomsBody: [
      'Gözlerde yanma, başta ağırlık ve boyun-omuz gerginliği',
      'Gündüz uyuklama hali varken yatağa girince aniden canlanma',
      'Bağışıklık direncinin düşmesi'
    ],
    symptomsMind: [
      'Gece boyunca saate bakıp kalan uyku süresini hesaplama',
      'Gün içinde konsantrasyon kaybı ve unutkanlık'
    ],
    causes: [
      'Yatakta ekran kullanımı nedeniyle melatonin salgılanmasının gecikmesi.',
      'Süreğen stres ve zihinsel uyarılmışlık hali.',
      'Düzensiz yatış-kalkış saatleri ve gün içi uzun kestirmeler.'
    ],
    treatments: {
      therapy: 'Uykusuzluk İçin BDT (CBT-I): Uluslararası kılavuzlarda ilk seçenek ve temel tedavi olarak önerilir; uyaran kontrolü ve uyku kısıtlama yöntemlerini kapsar.',
      meds: 'Gerekli durumlarda hekim kontrolünde kısa süreli ilaç tedavileri değerlendirilebilir; uyku ilaçlarının güvenlik ve bağımlılık riskleri etken maddeye göre farklıdır.',
      lifestyle: 'Her sabah aynı saatte uyanıp gün ışığı almak, 20 dakikadan fazla yatakta uyanık kalmamak ve öğleden sonra kafeini kesmek.'
    },
    familyGuide: {
      whatToSay: [
        '“Dinlenmek için uzanman bile bedenine iyi gelir, uyumak için kendini zorlama.”'
      ],
      whatNotToSay: [
        '“Gündüz uyumazsan gece uyursun işte, abartıyorsun.”',
        '“Kafanı yastığa koy ve hiçbir şey düşünme!”'
      ]
    },
    whenToDoctor: 'Uykusuzluğunuz haftada üç günden fazla sürüyor ve gündüz işlevlerinizi aksatıyorsa hekime başvurmalısınız.',
    faqs: [
      {
        q: 'Uyku ilaçları bağımlılık yapar mı?',
        a: 'Uyku ilaçlarının güvenlik, tolerans ve bağımlılık riskleri farklıdır. Birçok hipnotik veya sedatif ilaç uzun süreli ya da kontrolsüz kullanımda bağımlılık ve kesilme belirtilerine yol açabilir; bu nedenle yalnızca hekim planıyla değerlendirilir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['insomnia']
  },
  somatization: {
    key: 'somatization',
    slug: 'somatization',
    name: 'Somatik Belirti Bozukluğu & Hastalık Kaygısı Bozukluğu',
    shortTag: 'Hastalık Kaygısı Nedir?',
    seoHeading: 'Somatik Belirti ve Hastalık Kaygısı Bozukluğu Nedir?',
    warmIntro: 'Somatik belirti bozukluğunda belirtilerin tıbben açıklanamaması zorunlu değildir. Hastalık kaygısı bozukluğunda ciddi hastalığa sahip olma endişesi ön plandadır ve bedensel belirtiler bulunmayabilir veya hafif olabilir. Yeni tıbbi belirtiler uygun biçimde değerlendirilmelidir.',
    whatIs: 'Bu iki tanı birbiriyle karıştırılmamalıdır: Somatik belirti bozukluğunda kişi bir veya daha fazla bedensel belirtiye eşlik eden aşırı düşünce, duygu ve davranış yaşar (belirtiler tıbbi bir hastalıkla ilişkili olsa bile). Hastalık kaygısı bozukluğunda ise belirgin bedensel belirtiler olmaksızın ya da çok hafifken ciddi bir hastalığa yakalanma korkusu ön plandadır.',
    whatIsNot: 'Bu durum bir rol yapma değildir; kişi hissettiği ağrıyı ve çarpıntıyı bütünüyle gerçek olarak yaşar.',
    symptomsEmotions: [
      'Sürekli “Doktorların göremediği gizli bir hastalığım var” endişesi',
      'Tahlil sonuçlarını beklerken yaşanan yoğun ölüm korkusu'
    ],
    symptomsBody: [
      'Vücutta gezen kas ağrıları, batmalar, uyuşmalar ve nefes açlığı',
      'Sık sık tansiyon ölçme, nabız sayma ve lenf bezlerini kontrol etme'
    ],
    symptomsMind: [
      'Günde saatlerce internetten hastalık belirtisi araştırma (siberkondri)',
      'Hekimlerin güvence vermesine rağmen rahatlamanın birkaç gün sürmesi'
    ],
    causes: [
      'Geçmişte yaşanan ani bir yakının hastalığı ya da kaybı.',
      'Bedensel duyumlara aşırı odaklanma (içsel hiper-farkındalık).',
      'Duygusal sıkıntıları kelimelerle ifade etmekte zorlanma (aleksitimi).'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi: Bedensel kontrolleri (sürekli nabız sayma, internetten araştırma) azaltmayı ve felaket senaryolarını rasyonel düşüncelerle dönüştürmeyi öğretir.',
      meds: 'Serotonerjik tedaviler ve BDT birlikte aşırı bedensel odaklanmayı ve ağrı/tehdit algısındaki aşırı duyarlılığı azaltmaya yardımcı olabilir.',
      lifestyle: 'Doktor doktor gezmeyi bırakıp tek bir hekimle düzenli takipte kalmak ve internetten belirti aramayı sınırlamak.'
    },
    familyGuide: {
      whatToSay: [
        '“Hissettiğin acının farkındayım; testlerin temiz çıkması hayati bir tehlikede olmadığını gösteriyor.”'
      ],
      whatNotToSay: [
        '“Sen hastalık hastasısın, her şeyi kafanda kuruyorsun!”',
        '“Hiçbir şeyin yok, numara yapıyorsun!”'
      ]
    },
    whenToDoctor: 'Hastanelere gitmekten günlük yaşamınız, bütçeniz ya da ilişkileriniz aksıyorsa psikiyatrik destek alınmalıdır.',
    faqs: [
      {
        q: 'Psikiyatriye gidersem fiziksel bir hastalığım gözden kaçar mı?',
        a: 'Hayır. Psikiyatri hekimleri tıp doktorudur; yeni veya değişen bedensel belirtilerde gerekli dahili değerlendirmeleri gözden geçirir ve bedensel sağlığınızı bütüncül olarak korur.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['somatic', 'illness_anxiety']
  },
  schizophrenia: {
    key: 'schizophrenia',
    slug: 'schizophrenia',
    name: 'Şizofreni & Psikotik Bozukluklar',
    shortTag: 'Şizofreni Nedir?',
    seoHeading: 'Şizofreni Nedir? Belirtileri, Erken Tanı ve İyileşme Rehberi',
    warmIntro: 'Şizofreni heterojen bir psikiyatrik bozukluktur. Psikoz birden fazla psikiyatrik veya tıbbi durumda ortaya çıkabilir. Tedavi antipsikotik ilaçlar, psikososyal müdahaleler ve bireyselleştirilmiş rehabilitasyonu içerebilir.',
    whatIs: 'Gerçeklikle bağlantının zayıfladığı dönemlerle seyreder. Başkalarının duymadığı sesleri duyma (varsanı), çevredeki olayları kişisel tehdit olarak yorumlama (hezeyan) ve sosyal hayattan geri çekilme görülebilir. Şizofreni tanısı ve seyri kişiden kişiye önemli ölçüde değişir.',
    whatIsNot: 'Şizofreni çoklu kişilik bozukluğu değildir. Tanı kendi başına şiddet davranışı anlamına gelmez; toplumsal önyargı ve damgalama hastaların yaşam kalitesini olumsuz etkileyebilir.',
    symptomsEmotions: [
      'Duygusal ifadede donuklaşma (küntleşme)',
      'Sosyal ilişkilerden ve arkadaş çevresinden belirgin kopuş'
    ],
    symptomsBody: [
      'Özbakımda (yıkanma, giyinme) ve günlük düzende gerileme',
      'Amaçsız tekrarlayıcı hareketler ya da uzun süreli hareketsizlik'
    ],
    symptomsMind: [
      'İşitsel varsanılar (başkalarının duymadığı sesler ya da fısıltılar duyma)',
      'Kötülük görme şüpheleri (“Beni takip ediyorlar, bana zarar verecekler” inancı)',
      'Konuşmada mantık sıçramaları ve düşünce dağınıklığı'
    ],
    causes: [
      'Genetik, nörogelişimsel, nörobiyolojik ve çevresel etkenlerin karmaşık etkileşimi rol oynar; tablo tek bir kimyasal dengesizliğe indirgenemez.',
      'Aile öyküsü ve kalıtsal yatkınlık.',
      'Erken dönem beyin gelişimi etkenleri ve çevresel stresörler.'
    ],
    treatments: {
      therapy: 'Psikososyal rehabilitasyon, Toplum Ruh Sağlığı Merkezleri (TRSM) ve aile bilgilendirme çalışmaları.',
      meds: 'Düzenli antipsikotik ilaç tedavisi (günlük tabletler ya da ayda bir yapılan uzun etkili koruyucu enjeksiyonlar).',
      lifestyle: 'Düzenli uyku ritmi, alkol ve uyuşturucu maddelerden kesin uzak durma ve sosyal atölye katılımları.'
    },
    familyGuide: {
      whatToSay: [
        '“Duyduğun seslerin sana çok gerçek geldiğini biliyorum; ben o sesleri duymuyorum ama güvendesin ve yanındayım.”'
      ],
      whatNotToSay: [
        '“Uyduruyorsun, delirdin mi sen!”',
        '“Seslerle tartışma, mantıklı ol!”'
      ]
    },
    whenToDoctor: 'Kişi takip edildiğini söylüyor, kendi kendine konuşuyor ya da çevresinden aniden kopuyorsa acilen psikiyatri hekimine başvurulmalıdır.',
    faqs: [
      {
        q: 'Şizofreni tamamen geçer mi?',
        a: 'Şizofreni heterojen bir seyir gösterir; düzenli tedavi ve psikososyal rehabilitasyon ile birçok kişide belirtiler kontrol altına alınabilir ve işlevsellik desteklenebilir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['schizophrenia', 'schizoaffective', 'delusional'],
    sources: ['https://www.nice.org.uk/guidance/cg178']
  },
  eating_disorders: {
    key: 'eating_disorders',
    slug: 'eating_disorders',
    name: 'Yeme Bozuklukları (Anoreksiya, Bulimiya & Tıkınırcasına Yeme)',
    shortTag: 'Yeme Bozukluğu Nedir?',
    seoHeading: 'Yeme Bozuklukları Nedir? Nedenleri, Belirtileri ve Tedavisi',
    warmIntro: 'Yeme bozuklukları her beden ağırlığında görülebilir. Tedavi tanıya, yaşa ve tıbbi risklere göre değişir. Anoreksiya, bulimiya, tıkınırcasına yeme ve ARFID birbirinden farklı durumlardır.',
    whatIs: 'Aşırı yemek kısıtlaması (Anoreksiya), aşırı yeme atakları ve ardından telafi edici davranışlar (Bulimiya), telafi davranışı olmadan tekrarlayan tıkınırcasına yeme atakları ya da beden algısı kaygısı olmaksızın besin kısıtlaması (ARFID) şeklinde görülebilir.',
    whatIsNot: 'Bu durum şımarıklık ya da iradesizlik değildir; kalp, sindirim ve hormonal sistemleri doğrudan etkileyebilen ciddi bir sağlık sorunudur.',
    symptomsEmotions: [
      'Kilo alma korkusunun günlük yaşamın merkezine yerleşmesi',
      'Yemek yedikten sonra yoğun suçluluk, utanç ve pişmanlık'
    ],
    symptomsBody: [
      'Hızlı ve aşırı kilo kaybı, kadınlarda adet düzensizliği ya da kesilmesi',
      'Kusmaya bağlı diş minesinde aşınma, boğaz ağrısı ve halsizlik'
    ],
    symptomsMind: [
      'Aynaya baktığında zayıf olmasına karşın kendini aşırı kilolu görme (beden algısı bozukluğu)',
      'Sürekli kalori sayma, yiyecekleri gizleme ve yalnız başına yeme eğilimi'
    ],
    causes: [
      'Mükemmeliyetçi mizaç ve yüksek onay arayışı.',
      'Toplumsal zayıflık dayatmaları ve beden baskısı.',
      'Geçmiş travmalar ya da aile içi çatışmalar.'
    ],
    treatments: {
      therapy: 'Yeme Bozukluklarına Özgü BDT (CBT-E) ve Aile Temelli Terapi (Maudsley modeli).',
      meds: 'Eşlik eden obsesif düşünceler, dürtüsellik ve depresyonu yatıştırmak için hekim kontrolünde ilaç desteği.',
      lifestyle: 'Beslenme planlaması ve tıbbi takip tek tip kurallarla değil; hastanın tanısına, yaşına ve tıbbi risklerine göre klinik ekip eşliğinde bireyselleştirilerek yürütülür.'
    },
    familyGuide: {
      whatToSay: [
        '“Görünüşün ya da kilon ne olursa olsun bizim için çok değerlisin; bu zorluğu beraber aşacağız.”'
      ],
      whatNotToSay: [
        '“Bir deri bir kemik kaldın, ye şunu artık!”',
        '“Bu kadar kusarsan hasta olursun, iradene sahip çık!”'
      ]
    },
    whenToDoctor: 'Hızlı kilo kaybı varsa, kişi yemek yemeyi reddediyor ya da yemek sonrası kusuyorsa derhal tıbbi destek alınmalıdır.',
    faqs: [
      {
        q: 'Yeme bozukluğunda hastaneye yatış gerekir mi?',
        a: 'Aşırı zayıflık ya da kan elektrolitlerinde hayati risk oluşturacak düşüşler varsa önce dahili denge sağlanır; ardından ayaktan poliklinik takibiyle terapi yürütülür.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['anorexia', 'bulimia', 'binge_eating', 'arfid'],
    sources: ['https://www.nice.org.uk/guidance/ng69']
  },
  burnout: {
    key: 'burnout',
    slug: 'burnout',
    name: 'Tükenmişlik Sendromu (Burnout) & Kronik Stres',
    shortTag: 'Tükenmişlik Nedir?',
    seoHeading: 'Tükenmişlik Sendromu (Burnout) Nedir? Belirtileri ve Kurtulma Yolları',
    warmIntro: 'ICD-11’de tükenmişlik, başarıyla yönetilemeyen kronik iş yeri stresiyle ilişkili mesleki bir fenomen olarak tanımlanır; bağımsız bir tıbbi hastalık değildir. Depresyon, anksiyete ve diğer yorgunluk nedenleriyle ayırıcı tanı önemlidir.',
    whatIs: 'Süreğen iş yeri stresinin yol açtığı duygusal tükenme, işe karşı yabancılaşma ve mesleki etkinlik duygusunda azalmayla tanımlanan mesleki bir fenomendir. Dinlenmekle kolayca geçmeyen bitkinlik görülebilir.',
    whatIsNot: 'Tükenmişlik tembellik değildir; çoğunlukla en çok sorumluluk alan, fedakar ve işini titizlikle yapan kişilerde ortaya çıkar.',
    symptomsEmotions: [
      'Güne başlarken iç sıkıntısı ve boğulma hissi',
      'Eskiden heyecan veren işlere karşı kayıtsızlık ve alaycılık (sinizm)',
      'İçsel boşluk hissi'
    ],
    symptomsBody: [
      'Boyun, omuz ve sırt kaslarında geçmeyen tutulmalar',
      'Dinlenmeyle düzelmeyen sürekli halsizlik',
      'Mide ve bağırsak hassasiyetleri'
    ],
    symptomsMind: [
      '“Ne yapsam yetersiz kalıyorum” düşüncesi',
      'Küçük sorunları zihinde büyütme ve tahammülsüzlük',
      'Dikkat toplamada güçlük'
    ],
    causes: [
      'Aşırı iş yükü ve kontrol imkanının kısıtlılığı.',
      'Sınır koyamama ve hayır diyememe alışkanlığı.',
      'Emeğin karşılıksız ve takdirsiz kalması.'
    ],
    treatments: {
      therapy: 'Şema Terapi ve BDT: Fedakarlık ve yüksek standartlar şemalarını ele alarak sağlıklı sınırlar çizmeyi öğretir.',
      meds: 'Eşlik eden majör depresyon ya da anksiyete bozukluğu varsa hekim desteğiyle ilaç tedavisi planlanır.',
      lifestyle: 'Mesai saatleri dışında iş iletişimini kesmek, hayır deme alıştırmaları ve suçluluk duymadan dinlenme zamanları yaratmak.'
    },
    familyGuide: {
      whatToSay: [
        '“Her şeyi tek başına sırtlanmak zorunda değilsin; dinlenmeyi fazlasıyla hak ettin.”'
      ],
      whatNotToSay: [
        '“Herkes çalışıyor, bir tek sen mi yoruldun?”',
        '“İşi bırak o zaman, dert ettiğin şeye bak!”'
      ]
    },
    whenToDoctor: 'Tükenmişlik hissi bir aydan uzun süredir devam ediyor ve depresif çökkünlüğe dönüşüyorsa profesyonel destek şarttır.',
    faqs: [
      {
        q: 'Tükenmişlik depresyona dönüşür mü?',
        a: 'Tükenmişlik kendi başına bir hastalık değildir ancak depresyon, anksiyete ve tiroid/anemi gibi diğer yorgunluk nedenleriyle belirtileri örtüşebilir; bu nedenle klinik ayırıcı tanı önemlidir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['mdd', 'adjustment_disorder'],
    sources: ['https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon']
  },
  addiction: {
    key: 'addiction',
    slug: 'addiction',
    name: 'Bağımlılık (Alkol, Madde & Kumar/Davranışsal)',
    shortTag: 'Bağımlılık Nedir?',
    seoHeading: 'Bağımlılık Nedir? Bir İrade Sorunu Değil, Tedavi Edilebilir Beyin Hastalığıdır',
    warmIntro: 'Bağımlılık ve madde kullanım bozukluklarında tolerans veya yoksunluk her zaman bulunmaz. Alkol ve benzodiazepinlerin aniden kesilmesi bazı kişilerde tehlikeli olabilir. Opioid kullanım bozukluğunda yalnızca detoks uzun dönem tedavinin yerine geçmez.',
    whatIs: 'Zararlı sonuçlarına rağmen madde veya davranışın kontrolünü yitirme, kullanım isteği ve işlev kaybıyla seyreden tıbbi durumlardır. Tolerans gelişimi veya kesildiğinde yoksunluk görülmesi önemli bulgulardandır ancak tanı için her vakada bulunmaları şart değildir.',
    whatIsNot: 'Bağımlılık yalnızca keyif arayışı değildir; ilerleyen aşamalarda kişi zevk almak için değil, yoksunluğun yarattığı acıyı dindirebilmek için tüketmeye devam eder.',
    symptomsEmotions: [
      'Maddeye ulaşılamadığında aşırı öfke, saldırganlık ve huzursuzluk',
      'Bırakamamanın yarattığı suçluluk ve utanç duygusu'
    ],
    symptomsBody: [
      'Madde kesildiğinde titreme, terleme, mide bulantısı ve çarpıntı (yoksunluk tablosu)',
      'İştahsızlık, kilo kaybı ve uyku bozuklukları'
    ],
    symptomsMind: [
      'Aşerme (Craving): Zihnin gün boyu yalnızca maddeyi düşünmesi',
      'Kullanımı gizlemek için yalan söyleme ve inkar'
    ],
    causes: [
      'Genetik yatkınlık ve aile öyküsü.',
      'Çocukluk dönemi ihmalleri veya duygusal travmalar.',
      'Ruhsal acıyı uyuşturma ve kendi kendini tedavi etme arayışı.'
    ],
    treatments: {
      therapy: 'Motivasyonel Görüşme, Bağımlılık Odaklı BDT ve Adsız Alkolikler / YEDAM dayanışma grupları.',
      meds: 'Tıbbi arındırma (detoksifikasyon) ve aşermeyi azaltan koruyucu ilaç tedavileri (Naltrekson vb.).',
      lifestyle: 'Kullanıcı arkadaş çevresini ve mekanları değiştirmek; 115 YEDAM ücretsiz destek hattına başvurmak.'
    },
    familyGuide: {
      whatToSay: [
        '“Bu durumun bir hastalık olduğunu biliyoruz; tedavi olmak istediğinde sonuna kadar yanındayız.”'
      ],
      whatNotToSay: [
        '“Bizi hiç sevmiyorsun, bir türlü iradene sahip çıkamadın!”',
        '“Borçlarını bu sefer de ödeyelim, yeter ki bırak.” (Kurtarıcılık rolü bağımlılığı sürdürür)'
      ]
    },
    whenToDoctor: 'Madde miktarı arttığında, yoksunluk krizleri başladığında ya da aile ve iş hayatı bozulduğunda vakit kaybetmeden AMATEM ya da psikiyatri uzmanına gidilmelidir.',
    faqs: [
      {
        q: 'Bağımlı yakını olan aileler nasıl bir tutum sergilemeli?',
        a: 'Ailenin borçları ödemesi veya sonuçları örtbas etmesi hastalığı uzatır. Sağlıklı sınırlar çizerek kişiyi profesyonel tedaviye yönlendirmek esastır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['alcohol_use', 'opioid_use', 'cannabis_use', 'stimulant_use', 'sedative_use', 'gambling_disorder']
  },
  grief: {
    key: 'grief',
    slug: 'grief',
    name: 'Uzamış & Komplike Yas Bozukluğu',
    shortTag: 'Komplike Yas Nedir?',
    seoHeading: 'Uzamış Yas Nedir? Normal Yas ile Farkları ve Tedavisi',
    warmIntro: 'Uzamış yas bozukluğu normal yastan farklıdır. DSM-5-TR erişkinlerde kayıptan sonra en az 12 ay, çocuk ve ergenlerde en az 6 ay öngörür. ICD-11 yaklaşımında en az 6 ay ve kültürel beklentileri aşan süreğen belirtiler değerlendirilir. Yas odaklı psikoterapi temel yaklaşımlardandır.',
    whatIs: 'Sevilen bir kişinin kaybının ardından normal yas sürecinde acı dalgalar halinde hafifler. Uzamış yas bozukluğunda ise belirlenen süre eşiklerinin ötesinde, kültürel beklentileri aşan yoğun özlem ve günlük işlevlerde belirgin bozulma sürer.',
    whatIsNot: 'Yas desteği giden kişiyi unutturmayı amaçlamaz; yaşanan kaybı kabullenerek onun sevgisini yaşamın içinde güvenli bir yere yerleştirmeyi hedefler.',
    symptomsEmotions: [
      'Kaybedilen kişiye karşı dinmeyen derin sızı ve yoğun özlem',
      'Kaybı kabullenememe ve dünyanın anlamsızlaştığı inancı',
      '“Keşke onun yerine ben ölseydim” suçluluğu'
    ],
    symptomsBody: [
      'Göğüste fiziksel bir ağırlık ve nefes almada güçlük',
      'Uyku ve iştah düzeninin uzun süre toparlanamaması'
    ],
    symptomsMind: [
      'Kaybı hatırlatan her şeyden kaçınma ya da tam tersine eşyalarına saplanıp kalma',
      'Geleceğe dair hiçbir plan yapamama'
    ],
    causes: [
      'Beklenmedik, ani ya da travmatik kayıplar (kaza, afet, intihar).',
      'Geçmişte çözülememiş duygusal çatışmalar veya suçluluk duyguları.'
    ],
    treatments: {
      therapy: 'Komplike Yas Terapisi ve EMDR: Veda edilememiş duygusal yükleri çalışmak ve yaşamı yeniden kurmak.',
      meds: 'Yasa majör depresyon tablosu eşlik ediyorsa hekim gözetiminde ilaç tedavisi.',
      lifestyle: 'Duyguları bastırmadan güvenilen kişilerle paylaşmak ve küçük adımlarla günlük yaşama dönmek.'
    },
    familyGuide: {
      whatToSay: [
        '“Acını paylaşıyorum; ağlamak istediğinde yanındayım, sana zaman tanıyorum.”'
      ],
      whatNotToSay: [
        '“Artık toparlan, ölenle ölünmez!”',
        '“Güçlü olmak zorundasın, çocukların için gül!”'
      ]
    },
    whenToDoctor: 'Kayıp sonrası günlük yaşamınız belirgin biçimde bozuluyorsa, yoğun sıkıntı veya güvenlik endişesi yaşıyorsanız destek almak için belirli bir sürenin dolmasını beklemeniz gerekmez.',
    faqs: [
      {
        q: 'Normal yas ile depresyon nasıl ayırt edilir?',
        a: 'Normal yasta acı dalgalar halinde gelir; güzel anılar hatırlandığında tebessüm edilebilir. Depresyonda ise sürekli bir değersizlik hissi, anlamsızlık ve hiçbir şeyden tat alamama hakimdir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['prolonged_grief', 'mdd'],
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC7801836/']
  },
  borderline: {
    key: 'borderline',
    slug: 'borderline',
    name: 'Borderline Kişilik Bozukluğu',
    shortTag: 'Borderline Kişilik',
    seoHeading: 'Borderline Kişilik Bozukluğu Nedir?',
    warmIntro: 'Borderline kişilik bozukluğu, duyguların düzenlenmesi, kendilik algısı ve kişilerarası ilişkilerde süreğen güçlüklerle karakterize bir ruhsal bozukluktur. Uygun psikoterapiyle belirtiler ve işlevsellik önemli ölçüde düzelebilir.',
    whatIs: 'Duygu düzenleme, benlik algısı ve ilişkilerde süreğen istikrarsızlık ve dürtüsellikle seyreden klinik bir tablodur.',
    whatIsNot: 'Borderline kişilik bozukluğu "ilgi çekme çabası", "karakter zayıflığı" veya değişmez bir etiket değildir. Bipolar bozukluktan farklı olarak duygusal değişimler saatler içinde ve sıklıkla ilişkisel tetikleyicilerle gelişir; uzunlamasına izlemde yapılandırılmış terapiyle iyileşme oranları yüksektir.',
    symptomsEmotions: [
      'Yoğun ve hızlı değişen duygusal dalgalanmalar',
      'Gerçek veya algılanan terk edilmeye karşı yoğun korku',
      'Kronik içsel boşluk hissi',
      'Yoğun ve kontrolü güç öfke nöbetleri'
    ],
    symptomsBody: [
      'Yoğun duygusal stres dönemlerinde gerginlik, çarpıntı veya bedensel uyuşma hissi',
      'Duygu düzenleme güçlüğüne eşlik eden uyku düzensizliği ve stres kaynaklı yorgunluk'
    ],
    symptomsMind: [
      'İlişkilerde aşırı idealize etme ile değersizleştirme arasında gidip gelme',
      'Değişken benlik ve kimlik algısı',
      'Kendine zarar verebilecek alanlarda dürtüsel davranışlar',
      'Stres altında geçici kuşkuculuk veya dissosiyatif kopma yaşantıları'
    ],
    causes: [
      'Çok Etkenli Etkileşim: Genetik yatkınlık, mizaç (yüksek duygusal duyarlılık), gelişimsel deneyimler ve çevresel etkenlerin etkileşimi söz konusudur.',
      'Travma İlişkisi: Çocukluk travması veya duygusal geçersizleştirme ortamları görülebilir ancak tanı için zorunlu değildir.'
    ],
    treatments: {
      therapy: 'Yapılandırılmış psikoterapiler temel yaklaşımdır. Diyalektik Davranış Terapisi (DBT), Mentalizasyon Temelli Terapi (MBT), Şema Terapi ve Aktarım Odaklı Psikoterapi (TFP) kanıt temelli seçeneklerdir.',
      meds: 'İlaçlar temel kişilik örüntüsünü tedavi etmek için rutin olarak tek başına kullanılmaz; eşlik eden depresyon, kaygı veya yoğun dürtüsel kriz dönemlerinde hedefli olarak planlanabilir.',
      lifestyle: 'Duygu düzenleme becerilerini günlük rutine taşımak, düzenli uyku-beslenme ritmini korumak, alkol/madde kullanımından kaçınmak ve kriz anları için önceden yazılı güvenli başa çıkma planı hazırlamak tedaviyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Duyguları küçümsemeden ve yargılamadan dinlemek ("Şu an çok zorlandığını görüyorum")',
        'Tutarlı, öngörülebilir sınırlar koymak ve kriz anlarında profesyonel destek alınmasını desteklemek'
      ],
      whatNotToSay: [
        '"Abartıyorsun" veya "Bilerek kriz çıkarıyorsun" diyerek duygusal acıyı geçersizleştirmemek',
        'Kriz anlarında ani tehditler, tutarsız sınırlar veya suçlayıcı tartışmalara girmemek'
      ]
    },
    differentialDiagnosis: 'Bipolar bozukluktan farklı olarak duygusal değişimler sıklıkla kişilerarası olaylarla ilişkilidir. İki bozukluk birlikte bulunabilir.',
    suicideRiskNotice: 'Tekrarlayan kendine zarar verme, intihar düşünceleri veya ağır işlev kaybı acil klinik değerlendirme gerektirir. Yakın tehlikede vakit kaybetmeden acil servise başvurulmalı veya 112 aranmalıdır.',
    whenToDoctor: 'Tekrarlayan kendine zarar verme, intihar düşünceleri, dürtüsel riskli davranışlar veya ilişkilerde ağır işlev kaybı profesyonel değerlendirme gerektirir.',
    faqs: [
      {
        q: 'Borderline kişilik bozukluğu düzelebilir mi?',
        a: 'Evet. Uzunlamasına çalışmalarda yapılandırılmış psikoterapi ve düzenli takip ile birçok kişide belirtilerin önemli ölçüde azaldığı ve tanı ölçütlerinin gerilediği gösterilmiştir.'
      },
      {
        q: 'Borderline ile bipolar bozukluk nasıl ayrılır?',
        a: 'Borderline\'da duygu değişimleri genellikle saatler içinde ve ilişkisel tetikleyicilerle gelişirken, bipolar bozuklukta günler-haftalar süren, uyku ihtiyacında azalmayla giden otonom dönemler görülür.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['borderline'],
    sources: ['https://www.nice.org.uk/guidance/cg78']
  },
  specific_phobia: {
    key: 'specific_phobia',
    slug: 'ozgul-fobi',
    name: 'Özgül Fobi',
    shortTag: 'Özgül Fobi Nedir?',
    seoHeading: 'Özgül Fobi Nedir?',
    warmIntro: 'Özgül fobi, belirli bir nesne veya durum karşısında gerçek tehlikeyle orantısız korku yaşanmasıdır. Hayvanlar, yükseklik, uçak yolculuğu, enjeksiyonlar ve kapalı alanlar sık görülen örneklerdir.',
    whatIs: 'Belirli bir nesne, hayvan, yükseklik, uçuş, enjeksiyon veya kapalı alan gibi durumlara yönelik yoğun, tekrarlayıcı ve süreğen korkudur.',
    whatIsNot: 'Olağan temkinlilik veya geçici çekinmeden farklı olarak belirgin sıkıntı veya günlük işlev kaybı oluşturur; kişi çoğu zaman korkusunun gerçek tehlikeyle orantısız olduğunun farkındadır.',
    symptomsEmotions: [
      'Tetikleyiciyle karşılaşınca veya onu düşününce başlayan yoğun korku',
      'Yaklaşan tehlike, kontrol kaybı veya panik hissi'
    ],
    symptomsBody: [
      'Çarpıntı, terleme, titreme ve nefes darlığı',
      'Kan-enjeksiyon-yaralanma tipi fobilerde tansiyon düşmesine bağlı baş dönmesi veya bayılma görülebilir'
    ],
    symptomsMind: [
      'Tetikleyici nesne veya durumdan aktif biçimde kaçınma',
      'Karşılaşma beklentisiyle günler öncesinden başlayan yoğun endişe'
    ],
    causes: [
      'Öğrenme ve Mizaç: Öğrenilmiş korku koşullandırması, olumsuz deneyimler, gözlemsel öğrenme, mizaç özellikleri ve genetik yatkınlık rol oynayabilir.'
    ],
    treatments: {
      therapy: 'Aşamalı maruz bırakma temelli BDT (ekspojür) temel tedavidir. Kan-enjeksiyon fobisinde bayılmayı önlemek için uygulamalı kas germe (applied tension) tekniği değerlendirilebilir.',
      meds: 'Rutin uzun süreli ilaç tedavisi genellikle gerekli değildir; nadir özel durumlarda hekim değerlendirmesiyle kısa süreli destek planlanabilir.',
      lifestyle: 'Zorlayıcı ve hazırlıksız yüzleştirmelerden kaçınarak, uzman eşliğinde basamaklandırılmış hedeflerle ilerlemek ve kaçınma döngüsünü kademeli azaltmak iyileşmeyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Korkuyu küçümsemeden uzman eşliğinde aşamalı ve güvenli ilerlemeyi desteklemek',
        'Küçük adımlarla kazanılan cesaret ve ilerlemeleri takdir etmek'
      ],
      whatNotToSay: [
        'Kişiyi hazırlıksız biçimde korktuğu nesne veya durumla zorla yüzleştirmek',
        '"Koca insan bundan mı korkar?" şeklinde alaycı veya utandırıcı ifadeler kullanmak'
      ]
    },
    differentialDiagnosis: 'Olağan korkudan işlev kaybı ve kaçınma süresiyle (≥6 ay) ayrılır. Sosyal ortamlarda yargılanma korkusu sosyal anksiyete, kaçamama korkusu agorafobi kapsamında değerlendirilir.',
    whenToDoctor: 'Korku tıbbi muayene veya kan verme gibi sağlık hizmetlerini almayı, seyahati, okulu veya işi engelliyorsa destek alınmalıdır.',
    faqs: [
      {
        q: 'Fobi sonradan gelişebilir mi?',
        a: 'Evet. Çoğunlukla çocuklukta başlasa da stresli bir deneyim veya tıbbi olay sonrası erişkinlikte de başlayabilir.'
      },
      {
        q: 'Özgül fobiler terapiyle düzelir mi?',
        a: 'Evet. Kademeli maruz bırakma temelli BDT özgül fobilerde en yüksek başarı oranına sahip yöntemlerden biridir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['specific_phobia'],
    sources: ['https://www.nhs.uk/mental-health/conditions/phobias/']
  },
  agoraphobia: {
    key: 'agoraphobia',
    slug: 'agorafobi',
    name: 'Agorafobi',
    shortTag: 'Agorafobi Nedir?',
    seoHeading: 'Agorafobi Nedir?',
    warmIntro: 'Agorafobi, kaçmanın zor olacağı veya ihtiyaç duyulduğunda yardım alınamayacağı düşünülen ortamlara yönelik yoğun korkudur.',
    whatIs: 'Toplu taşıma, kalabalıklar, açık veya kapalı alanlar ya da tek başına ev dışında bulunma gibi ortamlardan yoğun kaygı nedeniyle kaçınmayla seyreden anksiyete bozukluğudur.',
    whatIsNot: 'Agorafobi yalnızca "açık alan korkusu" veya isteksizlik değildir; asıl çekirdek, yardım alamama ya da utanç verici/panik benzeri belirtiler sırasında ortamdan çıkamama korkusudur ve panik bozukluğu olmadan da görülebilir.',
    symptomsEmotions: [
      'Kaçmanın zor olacağı ortamlara yönelik yoğun korku ve çaresizlik beklentisi',
      'Güvende hissettiği alanın dışına çıkarken artan huzursuzluk'
    ],
    symptomsBody: [
      'Çarpıntı, baş dönmesi, terleme ve nefes açlığı gibi otonom alarm belirtileri',
      'Dışarı çıkmadan önce mide bulantısı veya kas gerginliği'
    ],
    symptomsMind: [
      'Toplu taşımadan, kalabalıklardan, açık/kapalı alanlardan veya tek başına ev dışında bulunmaktan kaçınma',
      'Dışarı çıkabilmek için mutlaka güvendiği bir refakatçiye ihtiyaç duyma'
    ],
    causes: [
      'Sürdürücü Etkenler: Korku öğrenmesi, bedensel duyumlara yüksek duyarlılık, genetik yatkınlık ve kaçınmanın sağladığı kısa süreli rahatlamanın uzun vadede korkuyu pekiştirmesi belirtileri sürdürebilir.'
    ],
    treatments: {
      therapy: 'Aşamalı maruz bırakma temelli BDT temel psikoterapi yaklaşımlarındandır; güven davranışlarının ve kaçınmaların kademeli azaltılması hedeflenir.',
      meds: 'Uygun hastalarda hekim değerlendirmesiyle SSRI veya SNRI tedavisi değerlendirilebilir.',
      lifestyle: 'Kaçınılan alanlara çok küçük ve planlı adımlarla (ör. ev önünden kısa yürüyüşlerle) düzenli pratik yapmak, kafein gibi uyarıcıları sınırlamak ve uyku düzenini korumak süreci destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Kişiyi zorlamadan, küçük hedeflerle bağımsızlığını artırma çabalarını desteklemek',
        'Panik veya kaçınma duygusunun gerçek sıkıntısını kabul etmek'
      ],
      whatNotToSay: [
        'Kişinin yerine tüm dışarı işlerini üstlenerek uzun vadeli kaçınmayı kalıcı hale getirmek',
        'Ani ve hazırlıksız biçimde kalabalık ortamlara girmeye zorlamak'
      ]
    },
    differentialDiagnosis: 'Agorafobi yalnızca açık alan korkusu değildir. Panik bozukluğu olmadan da görülebilir; ayrıca tek bir nesneye sınırlı özgül fobiden ve yargılanma odaklı sosyal anksiyeteden ayrılır.',
    whenToDoctor: 'Evden çıkmak, toplu taşıma kullanmak, sağlık hizmetlerine ulaşmak veya iş/okul sorumluluklarını yerine getirmek zorlaşıyorsa klinik değerlendirme gerekir.',
    faqs: [
      {
        q: 'Agorafobi tedavi edilebilir mi?',
        a: 'Evet. Aşamalı maruz bırakma temelli psikoterapi ve gerektiğinde medikal destekle kaçınmalar ve işlev kaybı belirgin biçimde azalabilir.'
      },
      {
        q: 'Agorafobi için mutlaka panik atak yaşamak gerekir mi?',
        a: 'Hayır. Panik bozuklukla sık birliktelik gösterse de tam panik atak öyküsü olmadan da agorafobi tanısı konabilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['agoraphobia'],
    sources: ['https://www.nhs.uk/mental-health/conditions/agoraphobia/']
  },
  postpartum: {
    key: 'postpartum',
    slug: 'dogum-sonrasi',
    name: 'Doğum Sonrası (Postpartum) Depresyon',
    shortTag: 'Doğum Sonrası Depresyon',
    seoHeading: 'Doğum Sonrası Depresyon Nedir?',
    warmIntro: 'Doğum sonrası depresyon, doğumdan sonraki dönemde gelişebilen ve kişinin duygudurumunu, günlük işlevlerini ve yaşam kalitesini etkileyen depresif bir tablodur.',
    whatIs: 'Doğum sonrası dönemde ortaya çıkan, süreğen çökkünlük, ilgi kaybı ve günlük işlevlerde zorlanmayla seyreden klinik depresyondur.',
    whatIsNot: 'Doğum sonrası depresyon "annelik yetersizliği", şımarıklık ya da ilk günlerde görülen ve iki haftada kendiliğinden düzelen geçici "annelik hüznü" (postpartum blues) değildir; tedavi edilebilir tıbbi bir durumdur.',
    symptomsEmotions: [
      'Süreğen çökkünlük, ağlama nöbetleri ve ilgi/zevk kaybı',
      'Yoğun suçluluk, yetersizlik hissi ve kaygı',
      'Bebekle bağ kurmakta zorlanma veya bebeğe zarar gelmesine dair bunaltıcı endişeler'
    ],
    symptomsBody: [
      'Dinlenmeyle geçmeyen aşırı yorgunluk ve enerji azalması',
      'Bebek uyuduğunda bile uyuyamama veya iştah değişiklikleri'
    ],
    symptomsMind: [
      'Karar vermede güçlük, dikkat dağınıklığı ve zihinsel sis hissi',
      '"İyi bir anne olamıyorum" şeklinde yoğun kendini suçlama düşünceleri',
      'Ağır olgularda kendine veya bebeğe zarar verme düşünceleri (acil değerlendirme gerektirir)'
    ],
    causes: [
      'Risk Etkenleri: Önceki depresyon veya bipolar bozukluk öyküsü, doğum sonrası ani hormonal değişimler, ağır uyku yoksunluğu, psikososyal stres ve yetersiz bakım desteği riske katkıda bulunabilir.'
    ],
    treatments: {
      therapy: 'Kişilerarası ilişkiler terapisi (KİT), BDT ve yapılandırılmış sosyal/bakım desteği hafif-orta ve ağır olgularda temel seçenekler arasındadır.',
      meds: 'Klinik gerekliliğe göre antidepresan tedavisi değerlendirilebilir. Emzirme güvenliliği (ör. düşük süt geçişli seçenekler), önceki tedavi yanıtı ve altta bipolar bozukluk olasılığı mutlaka hekimce değerlendirilmelidir.',
      lifestyle: 'Mümkün olduğunca kesintisiz gece uykusu blokları oluşturmak için bebek bakımını paylaşmak, kısa açık hava yürüyüşleri ve düzenli beslenmeyi ihmal etmemek iyileşmeyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Gece beslenmeleri veya ev işleri dahil bebek bakımını aktif biçimde paylaşarak dinlenme fırsatı sağlamak',
        'Suçlayıcı olmayan, dinleyici ve pratik destek sunmak'
      ],
      whatNotToSay: [
        '"Anne olan herkes yorulur, biraz sabret" veya "Bebeğin sağlıklı, neden üzülüyorsun?" diyerek duyguları küçümsememek',
        'Anneyi yalnızca eleştirmek veya bakım konusunda baskı kurmak'
      ]
    },
    differentialDiagnosis: 'Postpartum blues genellikle doğumdan sonraki ilk günlerde görülür ve iki hafta içinde hafifleyerek geçer. Postpartum psikoz ise uykusuzluk, taşkınlık, kafa karışıklığı ve gerçeklik değerlendirmesinde bozulmayla seyreden acil bir tablodur.',
    suicideRiskNotice: 'İntihar düşünceleri, psikotik belirtiler (sanrı/halüsinasyon) veya anne/bebek güvenliğini tehdit eden herhangi bir durum tıbbi acildir ve derhal acil değerlendirme gerektirir.',
    whenToDoctor: 'Belirtiler iki haftayı aşıyorsa, şiddetliyse veya günlük bakım ve işlevselliği bozuyorsa psikiyatri veya kadın-doğum ekibine başvurulmalıdır. Anne/bebek güvenliğine dair risk veya gerçeklik algısında bozulma acil başvuru nedenidir.',
    faqs: [
      {
        q: 'Emzirirken doğum sonrası depresyon tedavisi mümkün mü?',
        a: 'Evet. Psikoterapinin yanı sıra emzirmeyle uyumluluk verisi güçlü seçilmiş ilaçlar, anne ve bebeğin yarar-risk dengesi değerlendirilerek kişiselleştirilebilir.'
      },
      {
        q: 'Annelik hüznü (baby blues) ile doğum sonrası depresyon farkı nedir?',
        a: 'Annelik hüznü ilk 1–2 hafta içinde hafif dalgalanmalar şeklinde görülüp kendiliğinden geriler; postpartum depresyon ise daha şiddetli, iki haftadan uzun süren ve tedavi gerektiren bir klinik tablodur.'
      },
      {
        q: 'Doğum sonrası depresyon ne zaman başlar?',
        a: 'Belirtiler gebelik döneminde (peripartum) veya doğumdan sonraki ilk haftalar ve aylar içinde başlayabilir; iki haftayı aşan veya işlevselliği bozan belirtiler hekim değerlendirmesini gerektirir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['perinatal_depression'],
    sources: [
      'https://www.nice.org.uk/guidance/cg192',
      'https://pubmed.ncbi.nlm.nih.gov/37486661/'
    ]
  },
  pmdd: {
    key: 'pmdd',
    slug: 'pmdb',
    name: 'Premenstrüel Disforik Bozukluk (PMDB)',
    shortTag: 'PMDB Nedir?',
    seoHeading: 'Premenstrüel Disforik Bozukluk (PMDB) Nedir?',
    warmIntro: 'PMDB, adet döngüsünün adet öncesi döneminde belirgin duygusal ve fiziksel belirtiler oluşturan, günlük yaşamı ve ilişkileri etkileyebilen bir bozukluktur.',
    whatIs: 'Belirtilerin adet öncesindeki son haftada (luteal fazda) belirginleşip adet başladıktan sonraki birkaç gün içinde gerilediği ve günlük işlevselliği etkileyen döngüsel bir duygudurum bozukluğudur. En az iki ardışık döngü boyunca günlük belirti kaydı tanıyı doğrulamaya yardımcı olur.',
    whatIsNot: 'PMDB sıradan bir "adet öncesi gerginlik" (PMS) veya "hormonal kapris" değildir; iş, okul ve ilişkileri bozacak şiddette tekrarlayan bir duygudurum bozukluğudur ve mevcut depresyonun adet öncesi kötüleşmesinden ayrı değerlendirilir.',
    symptomsEmotions: [
      'Belirgin irritabilite, öfke veya kişilerarası çatışma artışı',
      'Duygusal dalgalanma, çökkünlük, umutsuzluk ve kaygı'
    ],
    symptomsBody: [
      'Belirgin enerji azalması, kolay yorulma ve uyku/iştah değişimleri',
      'Karında şişkinlik, meme hassasiyeti, eklem veya kas ağrıları'
    ],
    symptomsMind: [
      'Konsantrasyon güçlüğü ve bunalmış/kontrolü kaybetmiş hissetme',
      'Duygulara yönelik aşırı hassasiyet veya reddedilmeye duyarlılık artışı'
    ],
    causes: [
      'Döngüsel Duyarlılık: Normal döngüsel hormon değişimlerine (özellikle progesteron metabolitleri ve serotonerjik yanıt yollarına) artmış merkezi sinir sistemi duyarlılığının rol oynadığı düşünülmektedir. Kanda hormon düzeylerinin anormal olması gerekmez.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi (BDT) duygu düzenleme ve döngüsel başa çıkma becerileri için değerlendirilebilir.',
      meds: 'SSRI grubu ilaçlar (sürekli veya yalnızca luteal fazda kullanım şeklinde) ve uygun hastalarda hormonal ovülasyon baskılayıcı seçenekler hekimce değerlendirilebilir.',
      lifestyle: 'En az iki ay günlük belirti takibi yapmak, düzenli uyku ve aerobik egzersizi sürdürmek, luteal fazda kafein/alkolü azaltmak semptom yönetimini destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Döngüsel zorlanmayı küçümsemeden anlamaya çalışmak ve belirti takibini desteklemek',
        'Zor geçen günlerde rutin yükleri paylaşarak esneklik göstermek'
      ],
      whatNotToSay: [
        '"Yine günün mü geldi?" veya "Hepsi hormonlardan, abartıyorsun" şeklinde küçümseyici ifadeler kullanmak',
        'Kişinin yaşadığı belirgin sıkıntıyı gerçek dışı saymak'
      ]
    },
    differentialDiagnosis: 'PMS genellikle daha hafiftir ve ağır duygudurum/işlev kaybı ölçütlerini karşılamaz. Mevcut depresyon, panik bozukluk veya bipolar bozukluğun adet öncesi kötüleşmesi (premenstrüel alevlenme) PMDB ile aynı değildir.',
    whenToDoctor: 'Döngüsel duygusal ve fiziksel belirtiler her ay iş, eğitim veya ilişkileri bozuyorsa ya da yoğun umutsuzluk oluşturuyorsa psikiyatri veya kadın hastalıkları uzmanına başvurulmalıdır.',
    faqs: [
      {
        q: 'PMDB hormon testiyle anlaşılır mı?',
        a: 'Hayır. PMDB\'de genellikle hormon düzeyleri normal aralıktadır; tanı en az iki ardışık döngü boyunca tutulan prospektif belirti günlüğü ve klinik değerlendirme ile konur.'
      },
      {
        q: 'PMDB için ilaçlar sadece adet öncesi günlerde kullanılabilir mi?',
        a: 'Evet. Klinik kılavuzlar seçilmiş SSRI tedavilerinin sürekli kullanımın yanı sıra yalnızca luteal fazda (adet öncesi dönemde) de etkili olabildiğini göstermektedir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['pmdd'],
    sources: ['https://pubmed.ncbi.nlm.nih.gov/37973069/']
  },
  dissociative: {
    key: 'dissociative',
    slug: 'dissosiyatif',
    name: 'Dissosiyatif Bozukluklar',
    shortTag: 'Dissosiyatif Bozukluklar',
    seoHeading: 'Dissosiyatif Bozukluklar Nedir?',
    warmIntro: 'Dissosiyasyon; bilinç, bellek, kimlik, algı ve kendilik deneyimi arasındaki bütünleşmenin geçici veya süreğen biçimde bozulmasıdır.',
    whatIs: 'Başlıca türleri dissosiyatif amnezi, depersonalizasyon/derealizasyon bozukluğu ve dissosiyatif kimlik bozukluğudur.',
    whatIsNot: 'Dissosiyasyon "rol yapma", ilgi arayışı veya otomatik olarak psikoz (gerçeklikten kopuş) değildir; depersonalizasyon/derealizasyonda kişi yaşadığı yabancılaşmanın gerçek dışı göründüğünün farkındadır.',
    symptomsEmotions: [
      'Duygusal uyuşma, donuklaşma veya sanki duyguları dışarıdan izliyormuş hissi',
      'Zaman ve bellek boşluklarına eşlik eden kaygı veya şaşkınlık'
    ],
    symptomsBody: [
      'Bedeninin kendine ait değilmiş, hafiflemiş veya robotikmiş gibi hissedilmesi',
      'Stres altında bedensel duyumlarda azalma veya baş dönmesi/bulanıklık hissi'
    ],
    symptomsMind: [
      'Kendine yabancılaşma (depersonalizasyon) ve çevrenin sisli/gerçek dışı gelmesi (derealizasyon)',
      'Belirli kişisel dönemlere veya stresli olaylara ilişkin açıklanamayan bellek boşlukları',
      'Kimlik ve kendilik deneyiminde kesintiler veya süreklilik kaybı'
    ],
    causes: [
      'İlişkili Etkenler: Travmatik yaşantılar ve yoğun stres önemli ilişkili etkenlerdir. Ancak her dissosiyatif deneyim travma veya psikiyatrik bozukluk anlamına gelmez; geçici yorgunluk veya panik sırasında da hafif kopma yaşanabilir.'
    ],
    treatments: {
      therapy: 'Kişiye özgü travma ve dissosiyasyon odaklı psikoterapi, önce güvenlik ve duygusal stabilizasyonun sağlanması ve işlevselliğin desteklenmesi temel yaklaşımlardır.',
      meds: 'Dissosiyasyonu doğrudan tedavi ettiği kanıtlanmış özgül bir ilaç bulunmamaktadır; eşlik eden depresyon, kaygı veya uyku bozukluğu için destekleyici tedavi planlanabilir.',
      lifestyle: 'Duyusal "topraklama" (grounding — çevreye beş duyu ile odaklanma) pratikleri, düzenli uyku rutini ve alkol/maddeden kaçınma belirtilerin tetiklenmesini azaltmaya yardımcı olur.'
    },
    familyGuide: {
      whatToSay: [
        'Kişiyi travmatik anıları hemen anlatmaya zorlamadan, sakin, yargısız ve güvenli bir iletişim sürdürmek',
        'Kopma anlarında sakin ses tonuyla şimdi ve buradaya (ortama) nazikçe yönlendirmek'
      ],
      whatNotToSay: [
        '"Bunu uyduruyorsun" veya "Bilerek unutuyorsun" gibi geçersizleştirici ifadeler kullanmak',
        'Hazır değilken travmatik ayrıntıları sorgulayarak kişiyi bunaltmak'
      ]
    },
    differentialDiagnosis: 'Epilepsi (özellikle temporal lob nöbetleri), nörolojik hastalıklar, madde etkileri, panik atak ve psikotik bozukluklar değerlendirilmelidir. Depersonalizasyon/derealizasyonda gerçeklik değerlendirmesi korunur.',
    suicideRiskNotice: 'Kendine zarar verme, intihar düşünceleri veya ani/açıklanamayan bilinç kaybı ve kaçış dönemleri varsa vakit kaybetmeden tıbbi ve psikiyatrik değerlendirme alınmalıdır.',
    whenToDoctor: 'Tekrarlayan bellek boşlukları, günlük işlevi bozan kopma nöbetleri veya güvenlik sorunları psikiyatrik değerlendirme gerektirir. Ani başlayan bilinç değişikliği tıbbi açıdan acil inceleme gerektirir.',
    faqs: [
      {
        q: 'Dissosiyasyon psikoz mudur?',
        a: 'Hayır. Farklı klinik fenomenlerdir; depersonalizasyon/derealizasyonda gerçeği değerlendirme korunur, ancak bazı belirtiler örtüşebileceği için uzman ayırıcı tanısı gerekir.'
      },
      {
        q: 'Her gerçekdışılık hissi dissosiyatif bozukluk mudur?',
        a: 'Hayır. Yoğun stres, uykusuzluk, migren veya panik atak sırasında da geçici depersonalizasyon yaşanabilir; tanı için süreklilik ve belirgin işlev kaybı aranır.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['did', 'dissociative_amnesia', 'dpdr'],
    sources: ['https://www.nhs.uk/mental-health/conditions/dissociative-disorders/']
  },
  bdd: {
    key: 'bdd',
    slug: 'beden-dismorfik',
    name: 'Beden Dismorfik Bozukluğu',
    shortTag: 'Beden Dismorfik Bozukluğu',
    seoHeading: 'Beden Dismorfik Bozukluğu Nedir?',
    warmIntro: 'Beden dismorfik bozukluğu, başkaları tarafından fark edilmeyen veya hafif görülen fiziksel özelliklerle yoğun ve sıkıntı verici biçimde uğraşılmasıdır.',
    whatIs: 'Algılanan görünüm kusurlarıyla yoğun biçimde meşgul olma, tekrarlayıcı kontrol veya gizleme davranışları ve belirgin işlev kaybıyla seyreden bir bozukluktur.',
    whatIsNot: 'Beden dismorfik bozukluğu sıradan estetik beğeni kaygısı veya "kendini beğenmişlik" değildir; kişi çoğu zaman kusurlu algıladığı bölge nedeniyle yoğun utanç yaşar ve bu durum OKB ilişkili bozukluklar içinde tanımlanır.',
    symptomsEmotions: [
      'Algılanan fiziksel kusur nedeniyle yoğun utanç, tiksinti veya kaygı',
      'Sosyal ortamlarda fark edilme korkusu ve çökkünlük'
    ],
    symptomsBody: [
      'Cilt, burun, saç veya diğer bölgeleri saatlerce inceleme, makyajla/giysiyle gizleme ya da aşırı bakım ritüelleri',
      'Tekrarlayan dermatolojik veya estetik müdahale arayışı'
    ],
    symptomsMind: [
      'Sürekli aynaya bakma veya tam tersine aynalardan bütünüyle kaçınma',
      'Kendi görünümünü durmaksızın başkalarıyla veya eski fotoğraflarla karşılaştırma',
      'Başkalarından tekrar tekrar görünüm hakkında güvence arama ve sosyal kaçınma'
    ],
    causes: [
      'Çok Etkenli Etkileşim: Görsel ayrıntı işleme farklılıkları, bilişsel yanlılıklar, gelişimsel deneyimler, biyolojik/genetik yatkınlık ve sosyal etkenlerin etkileşimi rol oynayabilir.'
    ],
    treatments: {
      therapy: 'Beden dismorfik bozukluğuna uyarlanmış BDT (ayna ritüellerini ve kaçınmayı azaltan maruz bırakma ve tepki önleme) temel yaklaşımlardandır.',
      meds: 'Uygun hastalarda yeterli doz ve sürede SSRI tedavisi değerlendirilebilir. Kozmetik/cerrahi müdahaleler genellikle temel psikiyatrik sorunu çözmez.',
      lifestyle: 'Sosyal medyadaki filtreli görünüm karşılaştırmalarını sınırlamak, ayna kontrol sürelerini kademeli azaltmak ve tedavi planına sadık kalmak iyileşmeyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Görünüm ayrıntılarını tartışmadan kişinin yaşadığı yoğun sıkıntıyı ve acıyı ciddiye almak',
        'Kanıt temelli BDT ve psikiyatrik değerlendirmeyi nazikçe desteklemek'
      ],
      whatNotToSay: [
        '"Hiçbir şeyin yok, saçmalıyorsun" demek veya saatlerce görünüm hakkında tekrarlayan güvence vermeye devam etmek',
        'Sorunu çözeceği düşüncesiyle gereksiz estetik/kozmetik işlemleri teşvik etmek'
      ]
    },
    differentialDiagnosis: 'Olağan görünüm kaygısından çok daha yoğun, zaman alıcı (günde ≥1 saat) ve işlev bozucudur. Yalnızca kilo ve beden yağı odaklı kaygılarda yeme bozuklukları değerlendirilmelidir.',
    suicideRiskNotice: 'Beden dismorfik bozukluğunda yoğun utanç, umutsuzluk ve intihar düşünceleri görülebilir. Görünüm düşünceleri günlük yaşamı ağır etkiliyorsa veya intihar düşüncesi varsa derhal acil/uzman değerlendirmesi alınmalıdır.',
    whenToDoctor: 'Görünümle ilgili düşünceler günde saatler alıyorsa, evden çıkmayı/sosyal yaşamı engelliyorsa veya umutsuzluk yaratıyorsa psikiyatrik değerlendirme gerekir.',
    faqs: [
      {
        q: 'Estetik ameliyat veya dermatolojik işlemler BDD\'yi tedavi eder mi?',
        a: 'Genellikle temel bozukluğu tedavi etmez; işlemler sonrasında kaygı sıklıkla sürer veya başka bir beden bölgesine kayar. Bu nedenle psikiyatrik değerlendirme önemlidir.'
      },
      {
        q: 'Beden dismorfik bozukluğu OKB ile ilişkili midir?',
        a: 'Evet. Tekrarlayıcı zihinsel uğraşlar ve ayna/gizleme ritüelleri nedeniyle obsesif-kompulsif ve ilişkili bozukluklar grubunda sınıflandırılır.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['bdd'],
    sources: ['https://www.nice.org.uk/guidance/cg31']
  },
  trichotillomania: {
    key: 'trichotillomania',
    slug: 'trikotillomani',
    name: 'Trikotillomani (Saç Yolma Bozukluğu)',
    shortTag: 'Trikotillomani',
    seoHeading: 'Trikotillomani (Saç Yolma Bozukluğu) Nedir?',
    warmIntro: 'Trikotillomani, saçların veya vücuttaki diğer kılların tekrarlayıcı biçimde yolunması ve bu davranışı durdurmakta güçlük yaşanmasıdır.',
    whatIs: 'Saç, kaş veya kirpik gibi vücut kıllarının tekrarlayıcı biçimde yolunmasıyla giden ve klinik olarak deri yolma bozukluğundan ayrı ele alınan bir bozukluktur.',
    whatIsNot: 'Trikotillomani basit bir "kötü alışkanlık" veya irade zayıflığı değildir; kişi davranışı durdurmayı defalarca denediği halde istemsiz veya otomatik dürtü döngüleriyle karşılaşabilir.',
    symptomsEmotions: [
      'Davranış sonrasında yoğun utanç, suçluluk ve gizleme ihtiyacı',
      'Yolma öncesinde artan içsel gerginlik veya sıkılma hissi'
    ],
    symptomsBody: [
      'Saçlı deride bölgesel seyrelme/açılmalar, kaş veya kirpik kaybı',
      'Yolma bölgesinde hassasiyet ve nadiren saç yutmaya (trikofaji) bağlı mide-bağırsak şikayetleri'
    ],
    symptomsMind: [
      'Yolmaya yönelik tekrarlayan dürtü ve durdurma girişimlerinde zorlanma',
      'Bazen stres anında odaklı, bazen kitap okurken/ekran karşısında farkında olmadan (otomatik) yolma davranışı'
    ],
    causes: [
      'Katkı Sağlayan Etkenler: Duyusal düzenleme özellikleri, alışkanlık döngüleri, stres, kaygı ve bireysel yatkınlık etkili olabilir.'
    ],
    treatments: {
      therapy: 'Alışkanlığı tersine çevirme eğitimi (HRT) ve uyaran kontrolünü içeren davranışçı tedaviler temel kanıtlı yaklaşımlardır.',
      meds: 'İlaçların kanıtı davranışçı tedavilere kıyasla daha sınırlıdır; eşlik eden depresyon/OKB varsa veya uzman değerlendirmesiyle ek seçenekler tartışılabilir.',
      lifestyle: 'Yüksek riskli tetikleyici anları (ör. yalnız ders çalışma veya televizyon izleme) belirleyip elleri meşgul eden alternatif nesneler ve fiziksel bariyerler kullanmak tedaviyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Yargılamadan tetikleyici durumların fark edilmesini desteklemek',
        'Davranışçı terapi sürecindeki küçük ilerlemeleri cesaretlendirmek'
      ],
      whatNotToSay: [
        '"Ellerini çek, yapma artık!" diyerek cezalandırmak, azarlamak veya sürekli kontrol etmek',
        'Saç kaybı nedeniyle utandırıcı yorumlar yapmak'
      ]
    },
    differentialDiagnosis: 'Alopesi areata veya mantar enfeksiyonu gibi dermatolojik saç kaybı nedenleri dışlanmalıdır. Deri yolma bozukluğu (ekskoriyasyon) ve görünüm kusuru odaklı BDB ayrı durumlardır.',
    whenToDoctor: 'Belirgin saç kaybı, sosyal kaçınma veya davranışı kontrol etmekte güçlük varsa psikiyatrik değerlendirme alınmalıdır. Saç yutma (trikofaji) ve buna eşlik eden karın ağrısı/kusma acil tıbbi inceleme gerektirir.',
    faqs: [
      {
        q: 'Kişi saçını her zaman bilerek mi yolar?',
        a: 'Hayır. Davranış bazen gerginliği azaltmaya yönelik odaklı biçimde, bazen de kişi farkında olmadan (otomatik modda) ortaya çıkabilir.'
      },
      {
        q: 'Trikotillomani tedavisinde hangi terapi etkilidir?',
        a: 'Farkındalık eğitimi, rakip tepki geliştirme ve uyaran kontrolünü içeren Alışkanlığı Tersine Çevirme Eğitimi (HRT) birinci basamak yöntemdir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['trichotillomania'],
    sources: [
      'https://www.nhs.uk/mental-health/conditions/trichotillomania/',
      'https://pubmed.ncbi.nlm.nih.gov/30446196/'
    ]
  },
  dementia: {
    key: 'dementia',
    slug: 'demans',
    name: 'Demans',
    shortTag: 'Demans Nedir?',
    seoHeading: 'Demans Nedir?',
    warmIntro: 'Demans, bilişsel işlevlerde önceki düzeye göre gelişen ve bağımsız günlük yaşamı etkileyen gerilemeyi tanımlayan bir klinik sendromdur.',
    whatIs: 'Bellek, planlama, dil, yönelim veya davranış alanlarındaki gerilemenin günlük yaşamda bağımsızlığı etkilediği klinik bir sendromdur. Belirtiler altta yatan demans türüne göre değişebilir.',
    whatIsNot: 'Demans yaşlanmanın kaçınılmaz, normal bir sonucu değildir. Ayrıca ani başlayan dalgalı bilinç bulanıklığı (deliryum) ve tedavi edilebilir vitamin eksiklikleri veya depresyon kaynaklı unutkanlık (psödodemans) demansla karıştırılmamalıdır.',
    symptomsEmotions: [
      'Davranış, ilgi düzeyi (apati) veya kişilik örüntüsünde değişiklikler',
      'Alışılmış ortamlarda bile artan huzursuzluk, kaygı veya kuşkuculuk'
    ],
    symptomsBody: [
      'Uyku-uyanıklık döngüsünde bozulma (akşamüstü/gece ajitasyonu)',
      'İleri evrelerde veya belirli tiplerde yürüme, denge ve özbakım güçlükleri'
    ],
    symptomsMind: [
      'Yakın dönem olayları unutmaya başlama ve sözcük bulmada zorlanma',
      'İlaç takibi, fatura ödeme gibi planlama gerektiren işlerde güçlük ve yönelim bozukluğu'
    ],
    causes: [
      'Başlıca Nedenler: Alzheimer hastalığı, beyin damar hastalıkları (vasküler demans), Lewy cisimcikli demans ve frontotemporal dejenerasyon başlıca nedenler arasındadır.'
    ],
    treatments: {
      therapy: 'Bilişsel uyarım, günlük rutinlerin sadeleştirilmesi, ev güvenliği düzenlemeleri ve bakım veren destek programları temel bileşenlerdir.',
      meds: 'Altta yatan nedene özgü değerlendirme yapılır; geri döndürülebilir tıbbi nedenler taranır ve uygun hastalarda bilişsel belirtilere yönelik hekimce ilaç seçenekleri değerlendirilebilir.',
      lifestyle: 'Düzenli günlük rutin, görsel hatırlatıcılar, işitme/görme desteklerinin güncel tutulması, hafif fiziksel aktivite ve sosyal temasın korunması işlevselliği destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Kısa, sakin ve net cümlelerle konuşmak; günlük rutinleri öngörülebilir tutmak',
        'Kişinin yapabildiği alanlarda güvenli bağımsızlığını mümkün olduğunca korumak'
      ],
      whatNotToSay: [
        '"Bunu beş dakika önce söyledin, hiç dinlemiyorsun" diyerek sürekli düzeltmek veya tartışmaya girmek',
        'Bakım veren desteğini ihmal edip tüm yükü tek başına sırtlanmaya çalışmak'
      ]
    },
    differentialDiagnosis: 'Normal yaşlanma, hafif bilişsel bozukluk, depresyon, ilaç yan etkileri (ör. antikolinerjikler), B12/tiroid eksiklikleri ve deliryum değerlendirilmelidir. Ani bilinç veya dikkat değişikliği acil tıbbi neden düşündürür.',
    whenToDoctor: 'Bilişsel değişiklikler ilaç yönetimini, mali işleri, ev güvenliğini veya günlük yaşamı etkiliyorsa nöroloji/psikiyatri değerlendirmesi gerekir. Ani kötüleşme acil değerlendirme nedenidir.',
    faqs: [
      {
        q: 'Demans ve Alzheimer aynı şey midir?',
        a: 'Hayır. Demans bilişsel gerileme sendromunun genel adıdır; Alzheimer hastalığı ise demansın en sık görülen nedenlerinden biridir.'
      },
      {
        q: 'Her unutkanlık demans başlangıcı mıdır?',
        a: 'Hayır. Stres, uyku bozukluğu, depresyon, tiroid hastalıkları ve vitamin eksiklikleri de geri döndürülebilir unutkanlığa yol açabilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['alzheimer_ncd', 'vascular_ncd', 'lewy_body_ncd', 'frontotemporal_ncd', 'mild_ncd'],
    sources: ['https://www.nice.org.uk/guidance/ng97']
  },
  autism: {
    key: 'autism',
    slug: 'otizm',
    name: 'Otizm Spektrum Bozukluğu',
    shortTag: 'Otizm Spektrumu',
    seoHeading: 'Otizm Spektrum Bozukluğu Nedir?',
    warmIntro: 'Otizm, sosyal iletişim ve etkileşim özellikleriyle, sınırlı veya tekrarlayıcı davranış ve ilgi örüntüleriyle karakterize nörogelişimsel bir durumdur. Destek gereksinimleri kişiden kişiye değişir.',
    whatIs: 'Gelişimsel öykü, klinik gözlem, aile ve okul bilgilerinin birlikte değerlendirilmesiyle tanınan nörogelişimsel bir durumdur. Tek bir çevrimiçi test tanı koydurmaz.',
    whatIsNot: 'Otizm ebeveyn tutumlarından ("soğuk ebeveynlik") veya aşılardan kaynaklanmaz; "iyileştirilmesi gereken bir karakter kusuru" değil, farklı düzeylerde destek gereksinimi olabilen nörogelişimsel bir farklılıktır.',
    symptomsEmotions: [
      'Duyusal aşırı yüklenme veya öngörülemeyen değişimler sırasında yoğun bunalma ve stres',
      'Sosyal beklentileri sürekli telafi etmeye (maskelemeye) bağlı yorgunluk'
    ],
    symptomsBody: [
      'Ses, ışık, koku veya dokunma gibi duyusal uyaranlara aşırı ya da düşük hassasiyet',
      'Tekrarlayıcı motor hareketler (ör. el çırpma, sallanma) ve öz-düzenleyici davranışlar'
    ],
    symptomsMind: [
      'Karşılıklı sosyal iletişim ve sözel olmayan ipuçlarında farklılıklar',
      'Rutin değişikliklerinde ve geçişlerde zorlanma',
      'Belirli konulara yönelik derin ve yoğun ilgi alanları'
    ],
    causes: [
      'Gelişimsel ve Genetik Etkenler: Güçlü genetik katkı ve çeşitli erken beyin gelişimi etkenleri söz konusudur. Otizm ebeveyn tutumlarından veya çocukluk aşılarından kaynaklanmaz.'
    ],
    treatments: {
      therapy: 'Bireyin yaşına ve ihtiyaçlarına uyarlanmış gelişimsel, iletişimsel (dil-konuşma dahil), eğitsel müdahaleler ve aile destek programları temel yaklaşımdır.',
      meds: 'İlaçlar otizmin çekirdek nörogelişimsel özelliklerini ortadan kaldırmaz; eşlik eden DEHB, kaygı, uyku sorunu veya ciddi irritabilite gibi klinik durumlar için hekimce değerlendirilebilir.',
      lifestyle: 'Duyusal ortamı (gürültü/ışık) öngörülebilir hale getirmek, net iletişim kullanmak ve bireyin güçlü yanlarıyla özel ilgilerini desteklemek yaşam kalitesini artırır.'
    },
    familyGuide: {
      whatToSay: [
        'Çocuğun veya bireyin iletişim biçimini, duyusal ihtiyaçlarını ve güçlü yönlerini dikkate almak',
        'Değişiklikleri önceden haber vererek geçişleri kolaylaştırmak'
      ],
      whatNotToSay: [
        'Zararsız öz-düzenleyici hareketleri baskılamaya veya göz temasını zorla dayatmaya odaklanmak',
        'Aşıları veya ebeveynlik biçimini suçlayan bilimsellik dışı iddialara yönelmek'
      ]
    },
    differentialDiagnosis: 'Dil gecikmesi, işitme kaybı, DEHB, sosyal anksiyete ve zihinsel gelişim farklılıkları klinik değerlendirmede birlikte ele alınır.',
    whenToDoctor: 'Erken dönemde göz teması/ortak dikkat azlığı, konuşma gecikmesi, iletişim güçlüğü veya daha önce kazanılmış becerilerde kayıp fark edildiğinde çocuk psikiyatrisi değerlendirmesi alınmalıdır.',
    faqs: [
      {
        q: 'Otizm erişkinlikte fark edilebilir mi?',
        a: 'Evet. Özellikle sosyal maskeleme becerisi yüksek kişiler veya kadınlar, destek gereksinimleri belirginleştiğinde erişkin yaşta tanı alabilir.'
      },
      {
        q: 'Çevrimiçi testler otizm tanısı koyar mı?',
        a: 'Hayır. Tarama ölçekleri yalnızca ön fikir verir; kesin tanı kapsamlı gelişimsel öykü ve uzman klinik değerlendirmesiyle konur.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['autism_spectrum'],
    sources: [
      'https://www.nice.org.uk/guidance/cg128',
      'https://www.nice.org.uk/guidance/cg170',
      'https://www.nice.org.uk/guidance/cg142'
    ]
  },
  childhood_adhd: {
    key: 'childhood_adhd',
    slug: 'cocuk-dehb',
    name: 'Çocuklarda DEHB',
    shortTag: 'Çocuklarda DEHB',
    seoHeading: 'Çocuklarda DEHB Nedir?',
    warmIntro: 'Dikkat eksikliği ve hiperaktivite bozukluğu, gelişim düzeyiyle uyumsuz dikkat, hareketlilik veya dürtü kontrolü güçlükleriyle karakterize nörogelişimsel bir bozukluktur.',
    whatIs: 'Belirtilerin çocuklukta başlaması, birden fazla ortamda (ev ve okul gibi) görülmesi ve işlevselliği etkilemesi önemlidir. Değerlendirmede uyku sorunları, öğrenme bozuklukları ve anksiyete göz önünde bulundurulmalıdır.',
    whatIsNot: 'DEHB "şımarıklık", "tembellik" veya yetersiz anne-baba disiplini değildir; hareketli olan her çocukta DEHB bulunmaz ve dikkat güçlüğü yalnızca ders ilgisizliğinden ibaret değildir.',
    symptomsEmotions: [
      'Çabuk engellenme hissi, sabırsızlık ve duygu düzenlemede zorlanma',
      'Sürekli uyarı alma nedeniyle düşebilen özgüven'
    ],
    symptomsBody: [
      'Gelişim düzeyine göre aşırı hareketlilik, kıpırdanma ve oturması beklenen durumlarda yerinden kalkma',
      'Uyku saatine geçişte güçlük ve motor huzursuzluk'
    ],
    symptomsMind: [
      'Dikkatin kolay dağılması, yönergeleri takip edememe, görevleri tamamlayamama ve eşya unutkanlığı',
      'Söz kesme, sıra beklemekte zorlanma ve sonucu düşünmeden atılma (dürtüsellik)'
    ],
    causes: [
      'Nörogelişimsel Etkenler: Güçlü genetik yatkınlık ve yönetici işlev ağlarındaki nörogelişimsel etkenler önemlidir. Yetersiz disiplin DEHB\'nin nedeni değildir.'
    ],
    treatments: {
      therapy: 'Çocuk ve aileye yönelik psikoeğitim, ebeveyn davranış yönetimi eğitimi ve okul temelli bireyselleştirilmiş sınıf düzenlemeleri temel yaklaşımlardır.',
      meds: 'Orta-şiddetli olgularda veya davranışsal müdahalelerin yetersiz kaldığı durumlarda yaşa uygun ilaç tedavisi çocuk psikiyatristince değerlendirilir.',
      lifestyle: 'Kısa ve adım adım yönergeler, öngörülebilir günlük rutinler, düzenli uyku, ekran süresi dengesi ve öğretmenle yakın iş birliği süreci destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Büyük görevleri küçük, net parçalara bölmek ve anlık olumlu pekiştirme kullanmak',
        'Ev ile okul arasında tutarlı ve destekleyici iletişim kurmak'
      ],
      whatNotToSay: [
        '"Tembelsin" veya "İstesen yaparsın" gibi etiketleyici ve suçlayıcı ifadeler kullanmak',
        'Sadece hatalara odaklanıp uzun, soyut nutuklar çekmek'
      ]
    },
    differentialDiagnosis: 'Özgül öğrenme güçlüğü, uyku apnesi/yetersiz uyku, işitme-görme sorunları, kaygı bozuklukları ve yaşa uygun normal çocukluk hareketliliği ayırıcı tanıda değerlendirilir.',
    whenToDoctor: 'Dikkat, hareketlilik veya dürtü güçlükleri en az 6 aydır okul başarısını, ev içi uyumu veya akran ilişkilerini belirgin etkiliyorsa çocuk psikiyatrisi değerlendirmesi önerilir.',
    faqs: [
      {
        q: 'Hareketli her çocukta DEHB var mıdır?',
        a: 'Hayır. Çocuklarda hareketlilik çoğu zaman yaşına uygundur; tanı için belirtilerin birden fazla ortamda sürmesi ve belirgin işlev kaybı yaratması gerekir.'
      },
      {
        q: 'DEHB yalnızca hiperaktif erkek çocuklarda mı görülür?',
        a: 'Hayır. Dikkatsizliğin önde olduğu görünüm özellikle kız çocuklarında hiperaktivite olmadan sessizce seyredebildiği için geç fark edilebilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['childhood_adhd'],
    sources: ['https://www.nice.org.uk/guidance/ng87']
  },
  tourette_tic: {
    key: 'tourette_tic',
    slug: 'tourette-tik',
    name: 'Tourette Sendromu ve Tik Bozuklukları',
    shortTag: 'Tourette & Tikler',
    seoHeading: 'Tourette Sendromu ve Tik Bozuklukları',
    warmIntro: 'Tikler, ani, tekrarlayıcı motor hareketler veya seslerdir. Tourette sendromunda çocukluk döneminde başlayan motor ve vokal tiklerin bir yıldan uzun süreli öyküsü bulunur.',
    whatIs: 'Motor ve/veya vokal tiklerin türü ve şiddeti zamanla dalgalanabilir. Çocukluk ve ergenlikte başlayabilen bu nörogelişimsel durumda stres, heyecan ve yorgunluk bazı kişilerde tikleri artırabilir.',
    whatIsNot: 'Tikler çocuğun veya kişinin bilerek yaptığı "kötü alışkanlıklar" değildir. Ayrıca Tourette sendromu, sanıldığı gibi her hastada küfür etme (koprolali) ile seyretmez; bu belirti hastaların yalnızca küçük bir alt grubunda görülür.',
    symptomsEmotions: [
      'Tikler öncesinde artan rahatsız edici bedensel "öncül dürtü" (premonitory urge) ve sonrasında kısa süreli rahatlama',
      'Sosyal ortamlarda fark edilme kaygısı veya utanma'
    ],
    symptomsBody: [
      'Göz kırpma, yüz buruşturma, baş sallama ve omuz silkme gibi motor tikler',
      'Boğaz temizleme, burun çekme, öksürme veya kısa sesler çıkarma gibi vokal tikler'
    ],
    symptomsMind: [
      'Tikleri kısa süreliğine bastırmaya çalışmanın yarattığı zihinsel yorgunluk',
      'Sıklıkla eşlik edebilen DEHB veya obsesif-kompulsif belirtiler açısından değerlendirme ihtiyacı'
    ],
    causes: [
      'Nörogelişimsel Etkenler: Genetik ve nörogelişimsel etkenler (kortiko-striatal-talamo-kortikal devreler) rol oynar. Stres, uykusuzluk ve yorgunluk bazı kişilerde tikleri geçici olarak artırabilir.'
    ],
    treatments: {
      therapy: 'İşlev kaybı yaratmayan hafif tiklerde aile ve okulun bilgilendirilmesi ile izlem yeterli olabilir. Zorlayıcı tiklerde Tikler İçin Kapsamlı Davranışsal Müdahale (CBIT) kanıta dayalı bir yaklaşımdır.',
      meds: 'Tikler ağrıya, fiziksel yaralanmaya veya belirgin işlev kaybına yol açıyorsa uzman hekimce seçilmiş ilaçlar değerlendirilebilir.',
      lifestyle: 'Yeterli uyku, stres yönetiminin desteklenmesi, okul öğretmenlerinin bilgilendirilmesi ve tiklere odaklanmayan sakin bir ev ortamı belirti dalgalanmalarını hafifletir.'
    },
    familyGuide: {
      whatToSay: [
        'Tiklerin istemsiz olduğunu bilerek sakin kalmak ve okul ortamında damgalamayı önlemek',
        'Sadece tıbbi/psikolojik ihtiyaç varsa davranışsal destek (CBIT) arayışını desteklemek'
      ],
      whatNotToSay: [
        'Tikleri cezalandırmak, alay etmek veya çocuğu sürekli "Yapma, tut kendini!" diyerek zorlamak',
        'Her tik hareketini dikkatle izleyip uyarmak (bu durum stresi ve tikleri artırabilir)'
      ]
    },
    differentialDiagnosis: 'Gelişimsel stereotipiler, OKB kompulsiyonları, ilaç ilişkili hareketler, alerjik boğaz temizleme veya nörolojik hareket bozuklukları değerlendirilmelidir.',
    whenToDoctor: 'Tikler bir yılı aşkın sürüyorsa ya da boyun/kas ağrısına, kendine zarar vermeye, akran zorbalığına veya okul sorunlarına yol açıyorsa çocuk psikiyatrisi değerlendirmesi gerekir.',
    faqs: [
      {
        q: 'Tourette sendromunda herkes küfür eder mi?',
        a: 'Hayır. İstemsiz küfür veya uygunsuz söz söyleme (koprolali) tüm hastalarda bulunmaz; klinik olguların küçük bir bölümünde görülür.'
      },
      {
        q: 'Çocuklukta başlayan tikler erişkinlikte azalır mı?',
        a: 'Birçok kişide tik şiddeti geç ergenlik ve erken erişkinlik dönemine doğru kendiliğinden hafifler veya yönetilebilir düzeye iner.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['tourette_tic'],
    sources: [
      'https://www.cdc.gov/tourette-syndrome/diagnosis/',
      'https://www.cdc.gov/tourette-syndrome/articles/behavioral-treatment-for-tics-that-works.html'
    ]
  },
  excoriation: {
    key: 'excoriation',
    slug: 'deri-yolma',
    name: 'Deri Yolma Bozukluğu (Ekskoriyasyon)',
    shortTag: 'Deri Yolma Bozukluğu',
    seoHeading: 'Deri Yolma Bozukluğu Nedir?',
    warmIntro: 'Ekskoriyasyon bozukluğu, kişinin cildini tekrarlayıcı biçimde yolması sonucunda lezyonların oluşması ve davranışı kontrol etmekte zorlanmasıdır.',
    whatIs: 'Ciltteki kabukların, sivilcelerin veya sağlıklı derinin tekrarlayıcı biçimde yolunması, durdurma girişimlerine karşın lezyon ve izlerin gelişmesiyle seyreden ayrı bir tanıdır.',
    whatIsNot: 'Deri yolma bozukluğu basit bir bakım titizliği veya "el alışkanlığı" değildir; aynı zamanda yalnızca görünüm kusuru kaygısıyla yapılan BDB davranışlarından veya özkıyım amaçlı kendine zarar vermeden farklıdır.',
    symptomsEmotions: [
      'Yara izleri ve davranışı kontrol edememe nedeniyle yoğun utanç ve gizleme eğilimi',
      'Yolma öncesi gerginlik veya odaklanma, sonrasında geçici rahatlama ve pişmanlık'
    ],
    symptomsBody: [
      'Yüz, kollar, parmak kenarları veya vücuttaki kabukları, sivilceleri ya da sağlıklı cildi yolma',
      'Tekrarlayan açık yaralar, kabuklanmalar, kalıcı izler ve ikincil cilt enfeksiyonları'
    ],
    symptomsMind: [
      'Tekrarlanan bırakma girişimlerine karşın davranışı durduramama',
      'Ciltteki pürüzleri arama ve bazen farkında olmadan otomatik yolma döngüleri'
    ],
    causes: [
      'Katkı Sağlayan Etkenler: Alışkanlık döngüleri, dokunsal/duyusal tetikleyiciler, stres ve bireysel yatkınlık katkıda bulunabilir.'
    ],
    treatments: {
      therapy: 'Alışkanlığı tersine çevirme eğitimi (HRT), kabul ve kararlılık yaklaşımları ve uyaran kontrolünü içeren davranışçı tedaviler temel yöntemlerdir.',
      meds: 'Açık deri yaralarının tıbbi/dermatolojik bakımı önemlidir; davranışçı tedaviye ek ilaç seçenekleri gerekiyorsa uzman hekimce değerlendirilir.',
      lifestyle: 'Tırnakları kısa tutmak, banyo/ayna önünde geçirilen kontrol süresini sınırlamak, yara bölgelerini korumak ve elleri meşgul eden alternatifler kullanmak tetikleyicileri azaltır.'
    },
    familyGuide: {
      whatToSay: [
        'Eleştiri yerine anlayışlı destek sunmak ve davranışçı terapiye katılımı teşvik etmek',
        'Yolmanın arttığı stresli veya yorgun saatlerin fark edilmesini kolaylaştırmak'
      ],
      whatNotToSay: [
        '"Yine cildini mahvetmişsin, ellerine hakim ol" şeklinde utandırıcı eleştirilerde bulunmak',
        'Cilt yaralarını sürekli açıp kontrol etmeye zorlamak'
      ]
    },
    differentialDiagnosis: 'Primer dermatolojik hastalıklar (ör. kaşıntılı egzama), madde etkileri (ör. uyarıcılar), beden dismorfik bozukluğu ve farklı amaçlarla ortaya çıkan kendine zarar verme davranışları değerlendirilmelidir.',
    whenToDoctor: 'Tekrarlayan yaralar, izler, sosyal kaçınma veya kontrol güçlüğü varsa destek alınmalıdır. Kızarıklık, şişlik, sıcaklık artışı veya akıntı gibi enfeksiyon belirtileri tıbbi değerlendirme gerektirir.',
    faqs: [
      {
        q: 'Deri yolma bozukluğu OKB midir?',
        a: 'OKB ile ilişkili bozukluklar grubunda sınıflandırılır ancak obsesif düşüncelerden ziyade beden odaklı tekrarlayıcı davranış döngüsüyle tanımlanan ayrı bir tanıdır.'
      },
      {
        q: 'Cilt bakımına veya dermatolojik tedaviye ek psikolojik destek gerekir mi?',
        a: 'Evet. Yaraların tıbbi bakımı önemli olsa da tekrarlamayı durdurmak için davranışçı terapi (HRT) temel rol oynar.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['excoriation'],
    sources: [
      'https://www.nhs.uk/mental-health/conditions/skin-picking-disorder/',
      'https://pubmed.ncbi.nlm.nih.gov/30446196/'
    ]
  },
  binge_eating: {
    key: 'binge_eating',
    slug: 'tikinircasina-yeme',
    name: 'Tıkınırcasına Yeme Bozukluğu',
    shortTag: 'Tıkınırcasına Yeme',
    seoHeading: 'Tıkınırcasına Yeme Bozukluğu Nedir?',
    warmIntro: 'Tıkınırcasına yeme bozukluğu, tekrarlayan aşırı yeme atakları sırasında kontrol kaybı yaşanması ve bunun belirgin sıkıntıya neden olmasıyla karakterizedir.',
    whatIs: 'Kısa sürede olağandan belirgin ölçüde fazla yemek yeme ve bu sırada kontrol kaybı hissetmeyle seyreden, düzenli telafi edici davranışların (kusma, aşırı laksatif gibi) eşlik etmediği bir yeme bozukluğudur.',
    whatIsNot: 'Tıkınırcasına yeme bozukluğu "iradesizlik" veya bayram/kutlama günlerindeki olağan fazla yeme değildir; belirgin kontrol kaybı ve sonrasında yoğun ruhsal sıkıntıyla seyreder ve yalnızca yüksek kilolu kişilerde görülmez.',
    symptomsEmotions: [
      'Yeme atağı sonrasında yoğun suçluluk, utanç, kendinden tiksinme veya çökkünlük',
      'Ataklar öncesinde veya sırasında bunaltı ve duygusal gerginlik'
    ],
    symptomsBody: [
      'Normalden çok daha hızlı yemek yeme',
      'Fiziksel olarak aç olmadan yeme ve rahatsızlık verecek düzeyde dolgunluk hissedene kadar yemeyi sürdürme'
    ],
    symptomsMind: [
      'Ne kadar yediğinden utanma nedeniyle gizlice veya yalnız başına yeme',
      'Yeme sırasında duramama ve kontrolü kaybetmişlik hissi'
    ],
    causes: [
      'Çok Etkenli Yapı: Genetik yatkınlık, aşırı katı/kısıtlayıcı diyet döngüleri, duygu düzenleme güçlükleri, psikolojik ve sosyal etkenler rol oynayabilir.'
    ],
    treatments: {
      therapy: 'Yeme bozukluğuna özgü bilişsel davranışçı terapi (BDT-E), rehberli öz-yardım ve kişilerarası terapi temel kanıta dayalı yaklaşımlardır.',
      meds: 'İlaçlar seçilmiş hastalarda hekimce değerlendirilebilir ancak psikoterapi ve düzenli beslenme yapılandırması olmadan tek başına temel tedavi olarak sunulmamalıdır.',
      lifestyle: 'Öğün atlamayı ve katı yasaklı diyetleri bırakarak düzenli, yeterli ana ve ara öğünler oluşturmak biyolojik açlık ataklarını ve kontrol kaybını azaltmada kritiktir.'
    },
    familyGuide: {
      whatToSay: [
        'Katı diyet baskısı kurmadan düzenli öğünleri ve uzman psikoterapi desteğini teşvik etmek',
        'Kişinin kilo veya dış görünüşünden bağımsız olarak duygusal yükünü anlayışla dinlemek'
      ],
      whatNotToSay: [
        'Utandırma, yiyecekleri saklama/kilitleme, kilo odaklı eleştiri veya aşırı kısıtlayıcı diyet önerileri yapmak',
        '"Boğazını tutsan geçer" gibi damgalayıcı ifadeler kullanmak'
      ]
    },
    differentialDiagnosis: 'Bulimiya nervozadan farklı olarak düzenli telafi edici davranışlar (kendini kusturma, laksatif/diüretik kötüye kullanımı veya aşırı telafi egzersizi) bulunmaz. Her aşırı yeme olayı bozukluk anlamına gelmez.',
    suicideRiskNotice: 'Yeme bozukluğuna ağır çökkünlük, yoğun utanç veya kendine zarar verme/intihar düşünceleri eşlik ediyorsa gecikmeden profesyonel ve acil değerlendirme alınmalıdır.',
    whenToDoctor: 'Kontrol kaybı ve aşırı yeme atakları haftada en az bir kez tekrarlıyor, belirgin sıkıntı veya metabolik/ruhsal sorunlara yol açıyorsa profesyonel destek alınmalıdır.',
    faqs: [
      {
        q: 'Tıkınırcasına yeme bozukluğu yalnızca kilolu kişilerde mi görülür?',
        a: 'Hayır. Her beden ağırlığında görülebilir; tanı kilo veya beden kitle indeksi üzerinden değil, kontrol kaybı ve yeme ataklarının sıklığı üzerinden konur.'
      },
      {
        q: 'Sıkı diyet yapmak atakları azaltır mı?',
        a: 'Tam tersine; aşırı kısıtlayıcı diyetler biyolojik açlığı ve yoksunluk hissini artırarak tıkınırcasına yeme ataklarını daha sık tetikleyebilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['binge_eating'],
    sources: ['https://www.nice.org.uk/guidance/ng69']
  },
  postpartum_psychosis: {
    key: 'postpartum_psychosis',
    slug: 'postpartum-psikoz',
    name: 'Postpartum Psikoz',
    shortTag: 'Postpartum Psikoz',
    seoHeading: 'Postpartum Psikoz Nedir?',
    warmIntro: 'Postpartum psikoz, doğum sonrasında çoğunlukla ilk haftalarda ortaya çıkan ağır bir psikiyatrik acildir. Hızlı değerlendirme ve tedavi gerektirir.',
    whatIs: 'Doğum sonrasında ani başlayan, gerçeklik değerlendirmesinin ve düşünce süreçlerinin ağır biçimde etkilenebildiği acil klinik bir tablodur.',
    whatIsNot: 'Postpartum psikoz sıradan bir "lohusa hüznü" (baby blues) ya da hafif yorgunluk değildir; kendi kendine geçmesini beklemek tehlikelidir ve hızla dalgalanan ağır bir psikiyatrik acil durumdur.',
    symptomsEmotions: [
      'Mani (aşırı coşku, taşkınlık, öfke) veya ağır depresyon ve şaşkınlık belirtileri',
      'Saatler içinde hızla değişebilen yoğun duygusal dalgalanmalar'
    ],
    symptomsBody: [
      'Belirgin uykusuzluk veya uyku ihtiyacının neredeyse tamamen ortadan kalkması',
      'Huzursuzluk, yerinde duramama veya tam tersine donuklaşma/içe kapanma'
    ],
    symptomsMind: [
      'Düşünce ve davranışlarda saatler/günler içinde hızlı ve olağandışı değişiklik',
      'Kafa karışıklığı, zaman-yer şaşkınlığı, gerçek dışı sanrılar ve halüsinasyonlar'
    ],
    causes: [
      'Risk Faktörleri: Önceki postpartum psikoz öyküsü, bipolar bozukluk veya şizoafektif bozukluk tanısı ve bazı ailesel yatkınlıklar riski belirgin artırır. Önceden psikiyatrik tanısı olmayan kişilerde de ani olarak gelişebilir.'
    ],
    treatments: {
      therapy: 'Acil uzman psikiyatri değerlendirmesi ve çoğunlukla anne-bebek güvenliğini gözeten hastane ortamında yakın klinik izlem gerekir.',
      meds: 'Klinik duruma göre antipsikotikler, duygudurum düzenleyiciler veya ağır acil olgularda EKT değerlendirilebilir; uygun tedavide tam iyileşme şansı yüksektir.',
      lifestyle: 'Kriz yatışıp tıbbi stabilizasyon sağlandıktan sonra kesintisiz uyku düzeninin korunması, düzenli psikiyatrik takip ve sonraki gebelikler için önceden koruyucu plan yapılması hayati önem taşır.'
    },
    familyGuide: {
      whatToSay: [
        'Kişiyi yalnız bırakmamak, bebeğin güvenli bakımını derhal başka bir yetişkine devretmek ve vakit kaybetmeden acil servise/112\'ye başvurmak',
        'Sakin ve destekleyici bir tutumla tıbbi yardıma ulaşmayı sağlamak'
      ],
      whatNotToSay: [
        'Sanrılar veya halüsinasyonlarla tartışmaya girmek ya da "Kafanda kuruyorsun, biraz uyu geçer" diyerek acil başvuruyu ertelemek',
        'Kişiyi bebekle yalnız bırakmak'
      ]
    },
    differentialDiagnosis: 'Postpartum depresyon, postpartum blues, enfeksiyon/tiroid/eklampsi veya kanama gibi doğumla ilişkili tıbbi komplikasyonlara bağlı deliryum mutlaka acil tıbbi taramayla birlikte değerlendirilmelidir.',
    suicideRiskNotice: 'Postpartum psikoz şüphesinde beklenmemelidir. Anne veya bebeğin güvenliği açısından acil servise başvurulmalı ya da 112 Acil Çağrı Merkezi aranmalıdır.',
    whenToDoctor: 'Doğumdan sonraki günlerde/haftalarda ani uykusuzluk, kafa karışıklığı, tuhaf inançlar, halüsinasyonlar veya davranış değişimi varsa beklemeksizin acil tıbbi yardım alınmalıdır.',
    faqs: [
      {
        q: 'Postpartum psikoz ile lohusa depresyonu aynı mı?',
        a: 'Hayır. Lohusa depresyonunda çökkünlük ve kaygı öne çıkarken, postpartum psikozda gerçeklik değerlendirmesi, uyku düzeni ve düşünce süreçleri saatler-günler içinde ağır biçimde bozulabilir ve acil müdahale gerektirir.'
      },
      {
        q: 'Postpartum psikoz tedavi edilebilir mi?',
        a: 'Evet. Bir psikiyatrik acil olmasına karşın erken tıbbi müdahale ve uygun ilaç/hastane bakımıyla belirtiler genellikle iyi yanıt verir ve tam toparlanma sağlanabilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['postpartum_psychosis'],
    sources: [
      'https://www.nice.org.uk/guidance/cg192',
      'https://www.nhs.uk/mental-health/conditions/post-partum-psychosis/'
    ]
  }
};

// TRPSYCH_EVIDENCE_81_PATIENT_COMPLETIONS: Evidence-linked narrow additions.
  {
    const v = DISORDERS_PATIENT_DATA["autism"];
    const add = "Erişkin değerlendirmesinde çocukluktan süren sosyal iletişim ve yinelenen davranış örüntülerinin uzunlamasına öyküsü, duyusal profil, eş tanılar ve destek gereksinimi birlikte değerlendirilir. Sosyal maskeleme tek başına tanı koydurmaz; aşıların otizme neden olduğu iddiası bilimsel olarak desteklenmez.";
    if (v && !v.whatIs.includes(add)) v.whatIs += '\n\n' + add;
    if (v) {
      const delta = "DEHB, sosyal anksiyete, dil/iletişim bozuklukları, zihinsel gelişimsel farklılıklar ve obsesif örüntüler ayırıcı tanıda ve eş tanı olarak değerlendirilir; tek çevrim içi test tanı aracı değildir.";
      if (!v.differentialDiagnosis?.includes(delta)) v.differentialDiagnosis = [v.differentialDiagnosis, delta].filter(Boolean).join('\n\n');
      const faq = {
  "q": "Erişkin yaşta otizm tanısı konabilir mi?",
  "a": "Evet. Başlangıç çocukluktadır ancak tanı erişkinlikte konabilir; gelişimsel öykü ve güncel işlev klinik olarak birlikte değerlendirilir."
};
      if (!v.faqs.some((f) => f.q === faq.q)) v.faqs.push(faq);
      v.sources = [...new Set([...(v.sources || []), ...[
  "https://www.nice.org.uk/guidance/cg142/chapter/Recommendations",
  "https://www.nice.org.uk/guidance/ng87/chapter/recommendations"
]])];
    }
  }
  {
    const v = DISORDERS_PATIENT_DATA["borderline"];
    const add = "Duygusal dalgalanmalarla bipolar dönemlerin ayırımında yalnız tetikleyici veya saatlik süre yetmez: uyku ihtiyacı, enerji, dönemsellik, işlev değişimi, öykü ve eş tanılar birlikte araştırılır. Yapılandırılmış psikoterapi tedavinin merkezindedir; kişilik bozukluğunun kendisi için rutin ilaç başlanması önerilmez.";
    if (v && !v.whatIs.includes(add)) v.whatIs += '\n\n' + add;
    if (v) {
      const delta = "Bipolar I/II, travma ilişkili bozukluklar, duygudurum ve madde kullanım durumları ile eş tanılar uzunlamasına öyküyle ayırt edilir. Kendine zarar düşüncesinde yalnız kategorik risk puanı değil bütüncül güvenlik formülasyonu yapılır.";
      if (!v.differentialDiagnosis?.includes(delta)) v.differentialDiagnosis = [v.differentialDiagnosis, delta].filter(Boolean).join('\n\n');
      const faq = {
  "q": "Borderline kişilik bozukluğunda ilaç şart mıdır?",
  "a": "Hayır. NICE CG78 yapılandırılmış psikoterapiyi ve eşlik eden ayrı durumların değerlendirilmesini önerir; rutin ilaç tedavisi BKB çekirdek belirtileri için tek başına tercih edilmez."
};
      if (!v.faqs.some((f) => f.q === faq.q)) v.faqs.push(faq);
      v.sources = [...new Set([...(v.sources || []), ...[
  "https://www.nice.org.uk/guidance/cg78/chapter/Recommendations",
  "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
]])];
    }
  }
  {
    const v = DISORDERS_PATIENT_DATA["addiction"];
    const add = "Bağımlılıkta tolerans veya yoksunluk tanı için her zaman zorunlu değildir; maddeyle ilgili kontrol kaybı, zararına rağmen sürdürme ve işlevsellik esas alınır. Alkol ve benzodiazepin yoksunluğu ağır seyredebilir; opioid kullanım bozukluğunda yalnızca detoksifikasyon uzun dönem tedavinin yerine geçmez.";
    if (v && !v.whatIs.includes(add)) v.whatIs += '\n\n' + add;
    if (v) {
      const delta = "Alkol, opioid, sedatif, uyarıcı ve kumar oynama bozukluğu birbirinden farklı tedavi gerektirir. Maddeye bağlı belirtiler ile eşlik eden birincil duygudurum, psikotik veya anksiyete bozuklukları ayrıntılı olarak değerlendirilir; opioid tedavisinde kanıta dayalı ilaç seçenekleri ve nalokson erişimi ayrıca ele alınır.";
      if (!v.differentialDiagnosis?.includes(delta)) v.differentialDiagnosis = [v.differentialDiagnosis, delta].filter(Boolean).join('\n\n');
      const faq = {
  "q": "Bağımlılık tedavisinde yalnız detoks yeterli midir?",
  "a": "Genellikle hayır. Özellikle opioid kullanım bozukluğunda kanıta dayalı uzun dönem tedavi ve takip önemlidir; alkol veya benzodiazepin yoksunluğu ise hekim gözetimi gerektirebilir."
};
      if (!v.faqs.some((f) => f.q === faq.q)) v.faqs.push(faq);
      v.sources = [...new Set([...(v.sources || []), ...[
  "https://www.samhsa.gov/substance-use/treatment/options",
  "https://www.asam.org/quality-care/clinical-guidelines/alcohol-withdrawal-management-guideline"
]])];
    }
  }
  {
    const v = DISORDERS_PATIENT_DATA["dementia"];
    const add = "Demans yalnız unutkanlık değildir; bellek, dil, planlama, görsel-uzamsal beceriler ve davranış alanlarında gerileyen işlevsellik önemlidir. Hafif bilişsel bozukluk, depresyon, uyku/duyu kayıpları ve antikolinerjik ilaç yükü değerlendirilir; deliryumun ani başlangıcı ve dalgalanan dikkati tıbbi acil olabilir.";
    if (v && !v.whatIs.includes(add)) v.whatIs += '\n\n' + add;
    if (v) {
      const delta = "Deliryum saatler-günler içinde ortaya çıkan dikkat/bilinç değişiklikleriyle seyredebilir ve mevcut demansın üzerine eklenebilir. Alzheimer, vasküler, Lewy cisimcikli ve frontotemporal tablolar farklı klinik örüntülere sahiptir.";
      if (!v.differentialDiagnosis?.includes(delta)) v.differentialDiagnosis = [v.differentialDiagnosis, delta].filter(Boolean).join('\n\n');
      const faq = {
  "q": "Unutkanlık her zaman demans mıdır?",
  "a": "Hayır. Yaşla ilişkili değişiklikler, depresyon, uyku bozuklukları, ilaç etkileri veya hafif bilişsel bozukluk demansla aynı değildir; işlev kaybı ve nedenler klinik olarak incelenir."
};
      if (!v.faqs.some((f) => f.q === faq.q)) v.faqs.push(faq);
      v.sources = [...new Set([...(v.sources || []), ...[
  "https://www.nice.org.uk/guidance/ng97/chapter/recommendations",
  "https://www.who.int/publications/i/item/9789240077263"
]])];
    }
  }
  {
    const v = DISORDERS_PATIENT_DATA["postpartum"];
    const add = "Doğum sonrası hüznü genellikle kısa sürelidir; depresyon, intruzif düşünceler ve postpartum psikoz ayrı değerlendirilmelidir. İstenmeyen, kişiye yabancı düşünceler tek başına psikotik inanç veya zarar verme niyetini göstermez. Gerçeklik değerlendirmesinde bozulma, mani, dezorganizasyon ya da yakın riskte acil başvuru gerekir.";
    if (v && !v.whatIs.includes(add)) v.whatIs += '\n\n' + add;
    if (v) {
      const delta = "Postpartum obsesif intruzif düşünce ile sanrısal düşünce arasındaki içgörü/niyet ayrımı klinik güvenlik açısından önemlidir. Bipolar ve postpartum psikoz öyküsü, ağır uykusuzluk ve emzirme dönemi ilaç yarar-zarar dengesi ayrıca incelenir.";
      if (!v.differentialDiagnosis?.includes(delta)) v.differentialDiagnosis = [v.differentialDiagnosis, delta].filter(Boolean).join('\n\n');
      const faq = {
  "q": "Bebeğe zarar gelmesiyle ilgili istemsiz düşünceler psikoz mudur?",
  "a": "Hayır; istemsiz, rahatsız edici ego-distonik düşünceler tek başına psikoz demek değildir. Niyet, içgörü, eşlik eden mani/psikoz ve güvenlik riski uzman tarafından değerlendirilmelidir."
};
      if (!v.faqs.some((f) => f.q === faq.q)) v.faqs.push(faq);
      v.sources = [...new Set([...(v.sources || []), ...[
  "https://www.nice.org.uk/guidance/cg192/chapter/Recommendations",
  "https://www.nice.org.uk/guidance/ng225/chapter/Recommendations"
]])];
    }
  }
