import React, { useState, useEffect } from 'react';
import {
  Heart,
  AlertTriangle,
  HelpCircle,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Brain,
  BookOpen,
  Clock,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Users,
  ShieldCheck,
  Check,
  X,
  Compass,
  MessageCircle,
  Sparkles,
  Info
} from 'lucide-react';

import { PsychiatricFactsExplorer } from './PsychiatricFactsExplorer';
import { updateRouteUrl, syncSeoMetadata, RouteState } from '../utils/navigation';

interface PatientGuideViewProps {
  onSwitchToProfessional: () => void;
  initialTarget?: string;
}

export type DisorderKey = 'depression' | 'anxiety' | 'panic' | 'bipolar' | 'ocd' | 'adhd' | 'ptsd';

interface DisorderInfo {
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
  whenToDoctor: string;
  faqs: { q: string; a: string }[];
}

const DISORDERS_PATIENT_DATA: Record<DisorderKey, DisorderInfo> = {
  depression: {
    key: 'depression',
    slug: 'depression',
    name: 'Depresyon (Majör Depresif Bozukluk)',
    shortTag: 'Depresyon Nedir?',
    seoHeading: 'Depresyon Nedir? Belirtileri, Nedenleri ve Tedavi Yolları',
    warmIntro: 'Depresyon bir irade zayıflığı, tembellik veya şımarıklık değildir. Beynin duygu, motivasyon ve enerji merkezlerini etkileyen, tıbbi tedavisi olan biyolojik bir sağlık durumudur. Yalnız değilsiniz; her 5 kişiden biri yaşamının bir döneminde bu tabloyu deneyimler ve doğru tedaviyle iyileşme oranı %80\'in üzerindedir.',
    whatIs: 'Depresyon, kişinin günün büyük bölümünde derin bir hüzün, içsel boşluk, çaresizlik hissetmesi ve eskiden keyif aldığı hiçbir şeyden zevk alamaması (anhedoni) ile seyreden tıbbi bir durumdur. Sıradan can sıkıntısı birkaç günde geçer; depresyon ise haftalarca sürer ve kişinin sabah yataktan kalkmasını, ailesiyle konuşmasını ve günlük sorumluluklarını yerine getirmesini zorlaştırır.',
    whatIsNot: 'Depresyon "kafaya takmamakla", "tatile gitmekle" ya da "iradeni zorlamakla" geçmez. Kırık bir bacağı olan birine "iradenle yürü" denilemeyeceği gibi, depresyondaki birine de "iradenle neşelen" denilemez.',
    symptomsEmotions: [
      'Sürekli bir hüzün, keder, içsel boşluk ve ağlama hissi',
      'Hiçbir şeyden zevk alamama (en sevilen yemekler, hobiler veya sohbetler anlamsız gelir)',
      'Aşırı değersizlik hissi ve geçmişteki küçük hatalar için kendini acımasızca suçlama',
      'Geleceğe dair yoğun umutsuzluk ("Hiçbir şey asla düzelmeyecek" inancı)'
    ],
    symptomsBody: [
      'Sürekli kronik yorgunluk; sabahları hiç uyumamış gibi tükenmiş uyanma',
      'Uyku bozukluğu (özellikle sabaha karşı 04:00-05:00 gibi uyanıp tekrar uyuyamama veya aşırı uyuma)',
      'İştah ve kilo değişiklikleri (yemeden içmeden kesilme ya da tam tersine aşırı yeme)',
      'Tıbbi bir sebebi bulunamayan baş ağrıları, boyun ve sırt tutulmaları, mide-bağırsak krampları'
    ],
    symptomsMind: [
      'Dikkati toplayamama, okunan bir sayfayı defalarca baştan okuma',
      'Karar vermede felç olma (en basit gündelik kararları bile verememe)',
      'Unutkanlık ve zihinsel yavaşlama',
      'Yaşamın anlamsızlaştığı hissi ve ölüme dair tekrarlayan düşünceler'
    ],
    causes: [
      'Beyin Kimyası: Nöronlar arası iletişimi sağlayan serotonin, noradrenalin ve dopamin ileticilerinin dengesi ve beyin nöroplastisitesinin azalması.',
      'Genetik Yatkınlık: Ailede benzer öykü bulunması kişinin biyolojik hassasiyetini artırabilir.',
      'Ağır Yaşam Olayları: Yas, ayrılık, boşanma, iş kaybı, ekonomik kriz ya da çocukluk dönemi travmaları.',
      'Kronik Beden Hastalıkları: Tiroid bozuklukları, vitamin eksiklikleri (B12, D), kronik ağrılar veya kalp hastalıkları.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi (BDT): Kişinin kendisi, dünya ve gelecek hakkındaki otomatik olumsuz düşünce kalıplarını fark edip sağlıklı alternatifler geliştirmesine ve davranışsal aktivasyonla hayata dönmesine yardımcı olur.',
      meds: 'Antidepresan İlaçlar: Beyindeki biyokimyasal dengeyi ve nöral bağları (BDNF) onarır. Kesinlikle uyuşturucu veya bağımlılık yapıcı değildir; kişiyi robotlaştırmaz, tam tersine hastalığın örttüğü kendi doğal canlılığına kavuşturur. Etkisi 2-4 haftada başlar.',
      lifestyle: 'Düzenli sabah güneşi, sirkadiyen uyku ritmi, her gün 20-30 dakika hafif tempolu yürüyüş ve sosyal izolasyonu kademeli olarak kırmak iyileşmeyi hızlandırır.'
    },
    familyGuide: {
      whatToSay: [
        '“Senin yanındayım, yalnız değilsin.”',
        '“Bu bir hastalık, senin suçun ya da iradesizliğin değil.”',
        '“Nasıl hissettiğini tam olarak anlayamasam da hissettiklerine saygı duyuyorum.”',
        '“Birlikte bir psikiyatri uzmanına gidelim, ben seni destekleyeceğim.”',
        '“Bugün canın hiçbir şey yapmak istemiyorsa sadece yanında oturabilirim.”'
      ],
      whatNotToSay: [
        '“Kafaya takma, geçer.” (Hastalığı değersizleştirir ve yalnız hissettirir)',
        '“Neyin eksik ki? Bak senden daha kötü durumda olanlar var.” (Ağır suçluluk yaratır)',
        '“Her şey insanın kendi beyninde biter, iradeni topla.” (Biyolojik gerçeği inkar eder)',
        '“Tatile gidelim, biraz hava al düzelirsin.” (Tatilde de beyin biyokimyası değişmez)'
      ]
    },
    whenToDoctor: 'Belirtileriniz aralıksız 2 haftayı aştıysa, günlük işlerinizi yapmanızı engelliyorsa, sabahları yataktan kalkmak bir dağa tırmanmak gibi geliyorsa veya yaşamdan vazgeçme düşünceleriniz varsa vakit kaybetmeden bir psikiyatri hekimine başvurunuz.',
    faqs: [
      {
        q: 'Depresyon kendi kendine geçer mi?',
        a: 'Bazen aylar sonra hafifleme görülebilir ancak profesyonel tedavi alınmadığında hastalığın kronikleşme ve tekrarlama (nüks) riski çok yüksektir. Doğru tedavi hem süreci kısaltır hem de beyni kalıcı hasardan korur.'
      },
      {
        q: 'Antidepresanlar insanı uyuşturur mu ya da bağımlılık yapar mı?',
        a: 'Hayır. Antidepresanlar uyuşturucu değildir ve bağımlılık yapmaz. Doğru dozda kullanıldığında zihni köreltmez; bilakis çökkünlüğü ve zihinsel sisi kaldırarak dikkati ve berraklığı artırır.'
      },
      {
        q: 'İlacımı ne kadar süre kullanmalıyım?',
        a: 'Belirtiler tamamen düzeldikten sonra dahi beynin onarım sürecini kalıcı kılmak için ilk atakta en az 6 ila 9 ay hekim kontrolünde sürdürüm tedavisi önerilir. Erken bırakmak nüksün en büyük nedenidir.'
      }
    ]
  },
  anxiety: {
    key: 'anxiety',
    slug: 'anxiety',
    name: 'Yaygın Anksiyete (Kaygı Bozukluğu)',
    shortTag: 'Anksiyete Nedir?',
    seoHeading: 'Anksiyete (Kaygı Bozukluğu) Nedir? Belirtileri ve Nasıl Geçer?',
    warmIntro: 'Anksiyete aslında insanı tehlikelerden koruyan doğal bir alarm mekanizmasıdır. Ancak bu alarm sistemi aşırı hassaslaşıp ortada gerçek bir tehlike yokken bile sürekli “Kötü bir şey olacak!” uyarısı veriyorsa buna Yaygın Anksiyete Bozukluğu denir. Bu bir kuruntu değil, tedavi edilebilir bir otonom sinir sistemi tablosudur.',
    whatIs: 'Kişinin en az 6 aydır kontrol etmekte zorlandığı; sağlık, aile, para ya da günlük işler hakkında orantısız ve yıpratıcı bir endişe hali yaşamasıdır. Zihin sürekli en kötü senaryoları (felaket senaryoları) üretir ve beden sanki her an bir tehditle savaşacakmış gibi gergin bekler.',
    whatIsNot: 'Anksiyete “evhamlılık” ya da “boş yere dert aramak” değildir. Beyindeki amigdala (alarm radarı) bölgesinin susturulamayan bir yangın dedektörü gibi aşırı aktif çalışmasıdır.',
    symptomsEmotions: [
      'Günün büyük bölümünde içsel huzursuzluk ve “tetikte olma” hissi',
      'Endişeleri ve felaket senaryolarını bir türlü durduramama',
      'Tahammülsüzlük, çabuk parlama veya kolayca irkilme',
      'Belirsizliğe hiç dayanamama (her şeyin garantisini arama)'
    ],
    symptomsBody: [
      'Sürekli boyun, omuz ve sırt kaslarında gerginlik ve ağrılar',
      'Göğüste daralma hissi, nefes açlığı ve kalp çarpıntısı',
      'Mide bulantısı, karın ağrısı veya huzursuz bağırsak (IBS)',
      'Uykuya dalarken zihnin susmaması ve çene sıkma (bruksizm)'
    ],
    symptomsMind: [
      'Zihnin birden boşalması veya dikkatini toparlayamama',
      'Sürekli en kötü ihtimali düşünme döngüsü',
      'Olayları kontrol etme ihtiyacı ve aşırı plan yapma'
    ],
    causes: [
      'Biyolojik Yatkınlık: Beyindeki GABA ve serotonin reseptörlerinin sinirsel uyarımı yatıştırmada yetersiz kalması.',
      'Çocukluk Dönemi Güvensizliği: Öngörülemeyen veya aşırı kaygılı aile ortamında büyümek.',
      'Kronik Günlük Stres: Yoğun iş temposu, ekonomik belirsizlik ve tükenmişlik.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi (özellikle Belirsizliğe Tahammül Çalışmaları): Zihnin ürettiği felaket senaryolarını gerçekçi delillerle sorgulamayı ve bedensel kaygıyı yatıştırma egzersizlerini öğretir.',
      meds: 'SSRI / SNRI grubu tedaviler: Beynin alarm merkezinin aşırı duyarlılığını sakinleştirir. Bağımlılık yapmaz.',
      lifestyle: 'Kafein ve enerji içeceklerini sınırlandırmak, diyafram nefesi ve ilerleyici kas gevşetme egzersizleri otonom sinir sistemini dengeler.'
    },
    familyGuide: {
      whatToSay: [
        '“Endişelendiğini görüyorum, şu an yanındayım ve güvendesin.”',
        '“Birlikte derin bir nefes alalım, acelemiz yok.”',
        '“Zihninin sana en kötüyü düşündürdüğünü biliyorum, gel gerçekçi ihtimalleri konuşalım.”'
      ],
      whatNotToSay: [
        '“Boşuna büyütüyorsun, ne var bunda dert edecek?”',
        '“Sakin ol desene kendine!” (Kaygı yaşayan birine sakin ol demek kaygıyı ikiye katlar)'
      ]
    },
    whenToDoctor: 'Kaygılarınız uyku kalitenizi bozuyorsa, kas ağrıları ve mide problemleri yapıyorsa ve gününüzün çoğunu endişeyle geçiriyorsanız yardım alınız.',
    faqs: [
      {
        q: 'Anksiyete kalp krizine ya da felce yol açar mı?',
        a: 'Hayır. Anksiyete çarpıntı ve göğüs sıkışması yapsa da doğrudan kalbi durdurmaz veya damar tıkamaz. Bedensel bir tehlike yaratmaz.'
      },
      {
        q: 'Kaygıyla yaşamak zorunda mıyım?',
        a: 'Kesinlikle hayır. Anksiyete bozukluğu psikiyatride tedavisi en yüz güldürücü durumlardan biridir; terapi ve gerekirse ilaçla hayat kalitesi tamamen geri kazanılır.'
      }
    ]
  },
  panic: {
    key: 'panic',
    slug: 'panic',
    name: 'Panik Atak & Panik Bozukluk',
    shortTag: 'Panik Atak Nedir?',
    seoHeading: 'Panik Atak Nedir? Belirtileri ve Kalp Krizinden Farkı',
    warmIntro: 'Panik atak o kadar şiddetli hissedilir ki kişiler sıklıkla kalp krizi geçirdiğini, boğulduğunu ya da aklını kaybetmek üzere olduğunu düşünür. Ancak kritik tıbbi gerçek şudur: Panik atak ne kadar korkutucu olursa olsun kesinlikle ölümcül değildir, kalbi durdurmaz ve aklı kaybettirmez. Bu sadece sempatik sinir sisteminin yanlış bir yangın alarmıdır.',
    whatIs: 'Aniden başlayan, dakikalar içinde doruk noktasına ulaşan, yoğun bir dehşet hissi, göğüs sıkışması, kalp çarpıntısı ve nefes darlığı ile seyreden epizodik bir tablodur. Kişi acil servise koşar ancak yapılan EKG ve tahliller tamamen temiz çıkar.',
    whatIsNot: 'Panik atak kalp krizi, beyin kanaması ya da delirme belirtisi değildir. Bedende bir yangın olmadığı halde duman dedektörünün çalması gibidir.',
    symptomsEmotions: [
      'Yoğun ölüm korkusu (“Ölüyorum / kalp krizi geçiriyorum”)',
      'Kontrolünü kaybetme veya çıldırma korkusu',
      'Kendine yabancılaşma (depersonalizasyon) ya da ortamın rüya gibi gerçekdışı gelmesi (derealizasyon)'
    ],
    symptomsBody: [
      'Kalbin göğüsten fırlayacakmış gibi hızlı ve sert atması (taşikardi)',
      'Nefes alamama, boğazda tıkanma ve hava açlığı hissi',
      'Göğüste baskı, batma veya yanma hissi',
      'Ellerde, kollarda veya dudaklarda uyuşma ve karıncalanma',
      'Baş dönmesi, sersemlik ve bayılacak gibi olma hissi'
    ],
    symptomsMind: [
      '“Ya yine olursa?” korkusuyla evden yalnız çıkamama (beklenti anksiyetesi)',
      'Hastanelere, acil servislere ya da kaçması zor kalabalık yerlere girmekten kaçınma (Agorafobi)'
    ],
    causes: [
      'Otonom Sinir Sistemi Boşalması: Sempatik sinir sisteminin "Savaş ya da Kaç" tepkisinin sebepsiz yere tetiklenmesi.',
      'Bedensel Duyumları Felaketleştirme: Normal bir kalp atışı hızlanmasını "kalp krizi geçiriyorum" şeklinde yanlış yorumlama.',
      'Ağır Stres veya Uykusuzluk: Fazla kafein, uykusuzluk veya yoğun stres dönemlerinde eşiğin düşmesi.'
    ],
    treatments: {
      therapy: 'Panik Odaklı BDT: Bedensel duyumların tehlikesiz olduğunu öğretir; nefes kontrolü ve kaçınılan yerlere kademeli maruz bırakma (exposure) ile atak döngüsünü tamamen kırar.',
      meds: 'SSRI / SNRI tedavisi: Beynin panik eşiğini yükselterek atakların frekansını ve şiddetini sıfırlar.',
      lifestyle: 'Atak geldiğinde 4 saniye burundan nefes alıp 6 saniye yavaşça ağızdan vermek sempatik sistemi yatıştırır.'
    },
    familyGuide: {
      whatToSay: [
        '“Bu bir panik atak, kalbin sağlıklı ve tehlikede değilsin.”',
        '“En fazla 10-15 dakika sürecek ve bedeninin alarmı yatışacak, yanındayım.”',
        '“Nefesini yavaşça ver, ayaklarını yere bas ve benim sesime odaklan.”'
      ],
      whatNotToSay: [
        '“Yine mi numara yapıyorsun?”',
        '“Hemen acile koşalım bir şeyin var!” (Kişinin panik inancını pekiştirir)'
      ]
    },
    whenToDoctor: 'İlk kez yaşanıyorsa organik kalp hastalığını dışlamak için acil kardiyoloji kontrolü önemlidir; kalp temiz çıktığı halde tekrarlıyorsa doğrudan psikiyatriye başvurulmalıdır.',
    faqs: [
      {
        q: 'Panik atak ne kadar sürer?',
        a: 'Genellikle 10 ila 20 dakika içinde fizyolojik olarak doruğa ulaşıp kendiliğinden yatışır. Beden sonsuza kadar o alarm durumunda kalamaz.'
      },
      {
        q: 'Panik ataktan ölen kimse var mıdır?',
        a: 'Tıp tarihinde sadece panik atak geçirdiği için ölen veya kalbi duran tek bir vaka bile yoktur.'
      }
    ]
  },
  bipolar: {
    key: 'bipolar',
    slug: 'bipolar',
    name: 'Bipolar Bozukluk (İki Uçlu Duygudurum)',
    shortTag: 'Bipolar Nedir?',
    seoHeading: 'Bipolar Bozukluk Nedir? Evreleri, Belirtileri ve Tedavisi',
    warmIntro: 'Bipolar bozukluk, kişinin duygudurumunun, enerjisinin ve aktivitesinin taştığı dönemler (Mani/Hipomani) ile derin bir çökkünlük (Depresyon) dönemleri arasında dalgalandığı biyolojik bir sağlık tablosudur. Doğru koruyucu tedavi ile bireyler tamamen sağlıklı, üretken ve dengeli bir yaşam sürerler.',
    whatIs: 'Kişi mani döneminde günlerce sadece 2-3 saat uyuyup enerjik hisseder, düşünceleri yarışır, aşırı para harcayabilir veya büyük projelere girişebilir. Depresif dönemde ise yataktan çıkamayacak kadar yorgun, moralsiz ve içine kapanık hale gelir.',
    whatIsNot: 'Bipolar bozukluk gün içinde aniden bir gülüp bir ağlamak (ani mizaç değişimi) değildir. Ataklar genellikle haftalar veya aylar sürer ve biyolojik sirkadiyen ritimlerle ilişkilidir.',
    symptomsEmotions: [
      'Mani Dönemi: Aşırı coşku, öfori, büyüklük fikirleri ya da aşırı öfke ve tahammülsüzlük',
      'Depresyon Dönemi: Derin keder, hiçbir şeyden tat alamama, boşluk hissi ve ağlama krizleri'
    ],
    symptomsBody: [
      'Mani Dönemi: Uyku ihtiyacında dramatik azalma (Günde 2 saat uyuyup hiç yorulmama)',
      'Mani Dönemi: Çok hızlı ve kesintisiz konuşma, yerinde duramama',
      'Depresyon Dönemi: Sürekli uyuma isteği ya da uyuyamama, aşırı bitkinlik'
    ],
    symptomsMind: [
      'Mani Dönemi: Fikirlerin zihinde yarışması, aşırı riskli kararlar (büyük borçlar, riskli yatırımlar)',
      'Depresyon Dönemi: Düşüncelerin yavaşlaması, karar verememe ve derin umutsuzluk'
    ],
    causes: [
      'Genetik Yatkınlık: Psikiyatride genetik geçişi en yüksek tablolardan biridir.',
      'Nörobiyoloji ve Sirkadiyen Saat: Beynin biyolojik saati ve nörotransmitter regülasyonundaki hassasiyet. Uykusuzluk mani atağını tetikleyebilir.'
    ],
    treatments: {
      therapy: 'Psikoeğitim & Sosyal Ritim Terapisi: Hastaya ve ailesine erken atak işaretlerini tanımayı ve düzenli uyku ritmini korumayı öğretir.',
      meds: 'Duygudurum Dengeleyiciler (Lityum vb.) ve yeni nesil tedaviler: Atakları tamamen önlemenin ve dengede kalmanın altın standardıdır.',
      lifestyle: 'En kritik kural: Her gün aynı saatte yatıp aynı saatte kalkmak; uyku düzenini asla bozmamak.'
    },
    familyGuide: {
      whatToSay: [
        '“İlacını düzenli aldığın sürece hayatının kontrolü senin elinde, yanındayız.”',
        '“Uyku saatlerinin bozulduğunu fark ettim, gel bir hekimimizle konuşalım.”'
      ],
      whatNotToSay: [
        '“Biraz moralin düzelince hemen havalandın.” (Hastalık belirtisiyle dalga geçmeyin)',
        '“İyileştin artık ilacı bırakabilirsin.” (En tehlikeli tavsiyedir, yeni bir maniyi tetikler)'
      ]
    },
    whenToDoctor: 'Uyku ihtiyacında ani azalma, çok hızlı konuşma, riskli harcamalar veya derin çökkünlük fark edildiğinde hemen psikiyatri uzmanına başvurulmalıdır.',
    faqs: [
      {
        q: 'Bipolar bireyler evlenebilir, çocuk sahibi olabilir mi?',
        a: 'Evet. Düzenli hekim takibi ve koruyucu tedavi ile bipolar bireyler mutlu bir aile kurabilir, kariyerlerinde son derece başarılı olabilirler.'
      }
    ]
  },
  ocd: {
    key: 'ocd',
    slug: 'ocd',
    name: 'Obsesif Kompulsif Bozukluk (OKB & Takıntı)',
    shortTag: 'OKB Nedir?',
    seoHeading: 'OKB (Obsesif Kompulsif Bozukluk) Nedir? Takıntılar Nasıl Geçer?',
    warmIntro: 'OKB, kişinin aklına iradesi dışında gelen rahatsız edici düşünceler (obsesyonlar) ve bu düşüncelerin yarattığı yoğun sıkıntıyı dindirmek için yaptığı tekrarlayıcı davranışlardır (kompulsiyonlar). Kişi bu düşüncelerin mantıksız olduğunu bilir ama durduramaz. Bu bir karakter kusuru değil, beynin filtreleme sistemindeki bir aksamadır.',
    whatIs: 'Örneğin; ellerin mikroplu olduğu takıntısıyla saatlerce el yıkamak, kapının kilitli olduğundan emin olamayıp 10 kere kontrol etmek ya da zihne gelen dini/cinsel rahatsız edici düşünceleri içinden sayılar sayarak savuşturmaya çalışmak tipik OKB örnekleridir.',
    whatIsNot: 'OKB sıradan bir titizlik ya da düzen merakı değildir. Kişiye saatlerce acı çektiren ve günlük yaşamını felç eden bir kaygı tablosudur.',
    symptomsEmotions: [
      'İstenmeyen bir düşünce akla geldiğinde duyulan yoğun suçluluk ve panik hissi',
      'Bir şeylerin eksik, kirli ya da tam olmadığına dair dayanılmaz iç sıkıntısı'
    ],
    symptomsBody: [
      'Aşırı el yıkamaktan tahriş olmuş ve kanayan eller',
      'Kontrol etmekten ve ritüelleri tekrarlamaktan kaynaklanan fiziksel tükenmişlik'
    ],
    symptomsMind: [
      'Bulaşma ve kirlenme takıntısı (kapı kollarına, paralara dokunamama)',
      'Kuşku takıntısı (ocağı, ütüyü, kapıyı defalarca kontrol etme)',
      'Simetri ve düzen takıntısı',
      'Zihinsel ritüeller (içinden dua tekrarlama, kötü kelimeleri iyi kelimelerle iptal etme)'
    ],
    causes: [
      'Beyindeki Striatum ve Ön Beyin Devresi (CSTC): Önemsiz düşünceleri filtreleyen beyin filtresinin takılı kalması.',
      'Serotonin İletimindeki Dengesizlikler ve genetik faktörler.'
    ],
    treatments: {
      therapy: 'Maruz Bırakma ve Tepki Önleme (ERP): OKB tedavisinde kanıtlanmış en güçlü psikoterapi yöntemidir; kişiye kaygıyla ritüel yapmadan kalabilmeyi öğretir.',
      meds: 'Serotonin geri-alım inhibitörleri (SSRI) yüksek dozlarda beyin devresini rahatlatır.',
      lifestyle: 'Ritüelleri ertelemeyi denemek (örneğin el yıkamayı 5 dakika geciktirmek).'
    },
    familyGuide: {
      whatToSay: [
        '“Takıntının sana acı verdiğini biliyorum, bu senin karakterin değil bir hastalık.”',
        '“Sana kapının kilitli olduğunu 10 kere teyit etmem takıntını büyütüyor, gel birlikte terapistimizin önerisine uyalım.”'
      ],
      whatNotToSay: [
        '“Yıkama şu elini, saçmalama!” (Kişi zaten saçma olduğunu bilir ama durduramaz)',
        'Ritüellere ortak olmak (onun yerine kapıları kontrol etmek OKB\'yi besler)'
      ]
    },
    whenToDoctor: 'Takıntılar ve ritüeller günde 1 saatten fazla vaktinizi alıyorsa ve hayatınızı kısıtlıyorsa mutlaka uzmana danışınız.',
    faqs: [
      {
        q: 'Aklıma gelen kötü düşünceler benim kötü bir insan olduğumu mu gösterir?',
        a: 'Kesinlikle hayır! OKB zihni en çok korktuğunuz ve en değer verdiğiniz şeylerle tehdit eder. Bu düşünceler sizin gerçek arzularınız değil, beynin ürettiği parazit sinyallerdir.'
      }
    ]
  },
  adhd: {
    key: 'adhd',
    slug: 'adhd',
    name: 'Yetişkin DEHB (Dikkat Eksikliği ve Hiperaktivite)',
    shortTag: 'Yetişkin DEHB Nedir?',
    seoHeading: 'Yetişkin DEHB Nedir? Belirtileri ve Tanı Yolları',
    warmIntro: 'Yetişkin DEHB bir tembellik, disiplinsizlik ya da zeka eksikliği değildir. Beynin ön bölgesinde odaklanmayı, plan yapmayı ve motivasyonu yöneten dopamin sinyallerindeki biyolojik yetersizliktir. Kişi bir işe başlamakta devasa bir zihinsel felç yaşar ama ilgi duyduğu bir alanda saatlerce odaklanabilir (hiperfokus).',
    whatIs: 'Çocukluktan itibaren süregelen; işleri sürekli son dakikaya erteleme, zamanın nasıl geçtiğini tahmin edememe (zaman körlüğü), eşyaları sürekli kaybetme ve içsel huzursuzlukla seyreden nörogelişimsel bir tablodur.',
    whatIsNot: 'DEHB sadece "çocukların yaramazlığı" değildir; yetişkinlerin kariyer, evlilik ve günlük düzenlerinde büyük kayıplara yol açan gerçek bir durumdur.',
    symptomsEmotions: [
      'Sürekli bir yetersizlik hissi ve potansiyelini hayata geçirememe hayal kırıklığı',
      'Duygusal iniş çıkışlar ve çabuk hayal kırıklığına uğrama (Rejection Sensitive Dysphoria)'
    ],
    symptomsBody: [
      'Yerinde duramama, sürekli ayak sallama ya da parmaklarla ritim tutma',
      'İçsel motorun hiç durmadan çalıştığı hissi'
    ],
    symptomsMind: [
      'Kronik erteleme (procrastination) ve işlere başlamada felç olma',
      'Zaman körlüğü (işlerin ne kadar süreceğini hesaplayamama, sürekli randevulara geç kalma)',
      'Sık sık telefon, anahtar, cüzdan kaybetme',
      'Birini dinlerken zihnin uçup gitmesi ve önemli detayları kaçırma'
    ],
    causes: [
      'Prefrontal Korteks Dopamin Yetersizliği: Beynin ödül ve odaklanma mekanizmasındaki genetik temelli sinyal düşüklüğü.'
    ],
    treatments: {
      therapy: 'DEHB Koçluğu ve BDT: Zaman yönetimi, ajanda kullanımı, görevleri küçük parçalara bölme stratejileri.',
      meds: 'Psikiyatrist kontrolünde verilen stimülan ve noradrenerjik ilaçlar beyindeki odaklanma kimyasını dengeleyerek olağanüstü verim artışı sağlar.',
      lifestyle: 'Çalışma alanındaki görsel dağınıklığı kaldırmak, Pomodoro tekniği (25 dk odaklanma, 5 dk mola) ve düzenli kardiyo egzersizleri dopamin salınımını destekler.'
    },
    familyGuide: {
      whatToSay: [
        '“Bunu beni umursamadığın için unutmadığını biliyorum.”',
        '“İşleri küçük parçalara bölelim, ilk adımı birlikte atalım.”'
      ],
      whatNotToSay: [
        '“Biraz kafanı versen her şeyi yaparsın ama tembelsin!”',
        '“Neden herkes gibi düzenli olamıyorsun?”'
      ]
    },
    whenToDoctor: 'Çocukluğunuzdan beri süregelen dikkat dağınıklığı ve erteleme iş veya evlilik hayatınızı baltalıyorsa psikiyatri uzmanına danışınız.',
    faqs: [
      {
        q: 'DEHB ilaçları bağımlılık yapar mı?',
        a: 'Uzman psikiyatrist takibinde uygun dozda kullanıldığında bağımlılık yapmaz; aksine DEHB\'li bireylerin madde ve sigara bağımlılığına yönelmesini engeller.'
      }
    ]
  },
  ptsd: {
    key: 'ptsd',
    slug: 'ptsd',
    name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
    shortTag: 'Travma (TSSB) Nedir?',
    seoHeading: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir? Belirtileri ve Tedavisi',
    warmIntro: 'Ağır bir kaza, deprem, afet, fiziksel şiddet veya kayıp sonrası zihin olayı geride bırakamayabilir. TSSB\'de travmatik anı beyinde "geçmişte kalmış bir anı" olarak arşivlenemez; sanki olay her an yeniden yaşanıyormuş gibi bedende dehşet hissi uyandırır. Bu durum iyileşebilen bir travma tablosudur.',
    whatIs: 'Olay anının zihne istemsizce hücum etmesi (flashback), kabuslar, travmayı hatırlatan mekanlardan kaçınma ve sürekli tetikte olma haliyle seyreden nöropsikiyatrik bir durumdur.',
    whatIsNot: 'TSSB "unutamamaktan" ibaret değildir; beynin hafıza merkezi olan Hipokampus ile alarm merkezi Amigdala arasındaki iletişimin kopmasıdır.',
    symptomsEmotions: [
      'Duygusal hissizleşme, kimseye sevgi hissedememe',
      'Geleceğe dair plan yapamama ve derin bir güvensizlik hissi'
    ],
    symptomsBody: [
      'Ani seslerde veya beklenmedik durumlarda yerinden sıçrama (aşırı irkilme)',
      'Geceleri ter içinde kabuslarla uyanma ve uykuya dalamama'
    ],
    symptomsMind: [
      'Flashback: Olay sanki şu an tekrar yaşanıyormuş gibi hissetme',
      'Olayı hatırlatan kişilerden, sokaklardan ya da konuşmalardan yoğun kaçınma'
    ],
    causes: [
      'Amigdala-Hipokampus Aşırı Yüklenmesi: Beynin travma anındaki dehşet nedeniyle olayı normal hafıza kütüphanesine yerleştirememesi.'
    ],
    treatments: {
      therapy: 'EMDR (Göz Hareketleriyle Duyarsızlaştırma) ve Travma Odaklı BDT: Travmatik anının güvenli şekilde yeniden işlenip güvenli arşive kaldırılmasını sağlar.',
      meds: 'Yoğun anksiyete, kabus ve çökkünlüğü yatıştırmak için hekim kontrolünde ilaç tedavisi.',
      lifestyle: 'Topraklama teknikleri (5-4-3-2-1 duyusal farkındalık egzersizi), güvenli ortam oluşturma ve destekleyici sosyal çevre.'
    },
    familyGuide: {
      whatToSay: [
        '“Olay geçti, şu an benimlesin ve güvendesin.”',
        '“Konuşmak istediğinde buradayım, anlatmak istemezsen de seni zorlamayacağım.”'
      ],
      whatNotToSay: [
        '“Üzerinden aylar geçti, artık unutmalısın.”',
        '“Sürekli bunu konuşarak hayatı kendine zindan ediyorsun.”'
      ]
    },
    whenToDoctor: 'Olayın üzerinden 1 ay geçmesine rağmen kabuslar ve irkilmeler devam ediyorsa travma uzmanı bir hekime başvurulmalıdır.',
    faqs: [
      {
        q: 'EMDR terapisi nasıl etki eder?',
        a: 'EMDR, iki yönlü göz hareketleri veya dokunsal uyarımlarla beynin travmatik anıyı işleme mekanizmasını yeniden aktive eder; anı silinmez ama artık acı vermeyen normal bir geçmiş anısına dönüşür.'
      }
    ]
  }
};

export const PatientGuideView: React.FC<PatientGuideViewProps> = ({
  onSwitchToProfessional,
  initialTarget
}) => {
  // 4 Main Tabs:
  // 1. disorders -> "Hastalıklar & Kılavuzlar"
  // 2. approaches_info -> "50 Önemli Gerçek & Mitler"
  // 3. meds_faq -> "İlaçlar Sıkça Sorulan Sorular"
  // 4. emergencies -> "Acil Durumlar (112)"
  const getInitialTab = (target?: string): 'disorders' | 'approaches_info' | 'meds_faq' | 'emergencies' => {
    if (!target || target === 'hastaliklar' || target === 'disorders') return 'disorders';
    if (target === 'yaklasimlar-ve-bilgiler' || target === 'yaklasimlar_bilgiler') return 'approaches_info';
    if (target === 'ilaclar-sss' || target === 'ilaclar_sss') return 'meds_faq';
    if (target === 'acil-durumlar' || target === 'acil_durumlar') return 'emergencies';
    return 'disorders';
  };

  const getInitialDisorderKey = (target?: string): DisorderKey => {
    if (!target) return 'depression';
    const clean = target.toLowerCase();
    if (clean === 'depression' || clean === 'depresyon') return 'depression';
    if (clean === 'anxiety' || clean === 'anksiyete' || clean === 'yab') return 'anxiety';
    if (clean === 'panic' || clean === 'panik' || clean === 'panik-atak') return 'panic';
    if (clean === 'bipolar') return 'bipolar';
    if (clean === 'ocd' || clean === 'okb') return 'ocd';
    if (clean === 'adhd' || clean === 'dehb') return 'adhd';
    if (clean === 'ptsd' || clean === 'travma' || clean === 'tssb') return 'ptsd';
    return 'depression';
  };

  const [activeTab, setActiveTab] = useState<'disorders' | 'approaches_info' | 'meds_faq' | 'emergencies'>(() =>
    getInitialTab(initialTarget)
  );
  const [selectedDisorder, setSelectedDisorder] = useState<DisorderKey>(() =>
    getInitialDisorderKey(initialTarget)
  );

  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);
  const [expandedMythIndex, setExpandedMythIndex] = useState<number | null>(0);

  useEffect(() => {
    if (initialTarget) {
      setActiveTab(getInitialTab(initialTarget));
      if (initialTarget !== 'hastaliklar' && initialTarget !== 'disorders') {
        setSelectedDisorder(getInitialDisorderKey(initialTarget));
      }
    }
  }, [initialTarget]);

  const handleSelectTab = (tab: 'disorders' | 'approaches_info' | 'meds_faq' | 'emergencies') => {
    setActiveTab(tab);
    let target = 'hastaliklar';
    if (tab === 'disorders') target = selectedDisorder;
    else if (tab === 'approaches_info') target = 'yaklasimlar-ve-bilgiler';
    else if (tab === 'meds_faq') target = 'ilaclar-sss';
    else if (tab === 'emergencies') target = 'acil-durumlar';

    const route: RouteState = { portal: 'patient', targetId: target };
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDisorder = (key: DisorderKey) => {
    setSelectedDisorder(key);
    const route: RouteState = { portal: 'patient', targetId: key };
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
  };

  const currentDisorder = DISORDERS_PATIENT_DATA[selectedDisorder];

  // Common Myths
  const mythsData = [
    {
      myth: '“Psikiyatri ilaçları insanı uyuşturur, bağımlı yapar ve kişiliğini bozar.”',
      truth: 'Antidepresanlar ve duygudurum dengeleyiciler bağımlılık yapmaz. Doğru dozda verilen ilaç insanı uyuşturmaz; aksine hastalığın üzerinize örttüğü çökkünlük ve zihinsel sisi kaldırarak kendi doğal mizacınızı ve canlılığınızı geri kazandırır.',
      doctorNote: 'Hekimsiz aniden kesildiğinde görülen geçici sersemlik bağımlılık değil, "kesilme sendromu"dur. Kademeli bırakıldığında hiç yaşanmaz.'
    },
    {
      myth: '“Depresyon bir hastalık değildir; kafaya takmazsan, tatile çıkarsan veya iradeni zorlarsan geçer.”',
      truth: 'Depresyon beyindeki nöral bağların ve kimyasalların etkilendiği somut bir biyolojik tablodur. Kırık bir bacağı olan birine "iradenle yürü" denilemeyeceği gibi, depresyondaki birine de "iradenle neşelen" demek bilim dışıdır.',
      doctorNote: 'Profesyonel destek almak zayıflık değil, bilinçli bir sağlık adımıdır.'
    },
    {
      myth: '“Kendimi iyi hissettiğim gün ilacı hemen bırakabilirim.”',
      truth: 'En sık yapılan ve hastalığın tekrarlamasına (nüks) yol açan hata budur. Kendinizi iyi hissetmeniz ilacın çalıştığını gösterir. Beyindeki nöral iyileşmenin kalıcı hale gelmesi için ilk atakta en az 6-9 ay hekim kontrolünde sürdürüm şarttır.',
      doctorNote: 'İlacı bırakma kararı mutlaka doktorla birlikte kademeli olarak planlanmalıdır.'
    },
    {
      myth: '“Panik atak sırasında kalp krizi geçirebilirim, nefesim kesilip ölebilirim ya da çıldırabilirim.”',
      truth: 'Panik atak son derece korkutucu hissettirse de bedenin yanlış bir yangın alarmıdır. Doğrudan kalbi durdurmaz, felç yapmaz ve delirtmez. Genellikle 10-20 dakika içinde beden kendiliğinden yatışır.',
      doctorNote: 'Panik atak anında bedeninizin tehlikede olmadığını, yanlış bir biyolojik alarm çaldığını hatırlayın.'
    },
    {
      myth: '“Psikiyatriye başvurursam sicilime işler, geleceğim olumsuz etkilenir.”',
      truth: 'Sağlık verileri KVKK ve hekimlik meslek etiği kurallarıyla korunan en üst düzey gizli verilerdir. Rutin psikiyatri muayeneleri adli bir suç kaydı oluşturmaz; kişinin temel sağlık hakkıdır.',
      doctorNote: 'Toplumdaki tabular yardım arayışını ortalama 3-8 yıl geciktirmektedir. Sağlığınızı ertelemeyiniz.'
    }
  ];

  // Common Medication FAQs
  const medicationFaqs = [
    {
      q: 'Antidepresanlar bağımlılık yapar mı?',
      a: 'Kesinlikle hayır. SSRI ve SNRI grubu antidepresanlar, antipsikotikler ve duygudurum dengeleyiciler kimyasal bağımlılık yapmaz ve tolerans geliştirmez. İlaç aniden kesildiğinde görülen huzursuzluk bağımlılık değil kesilme belirtisidir ve kademeli bırakıldığında görülmez.'
    },
    {
      q: 'İlacımı almaya başladım, neden ilk günden iyi hissetmiyorum?',
      a: 'Psikiyatri ilaçları ağrı kesiciler gibi anlık etki etmez. Beyindeki nöronlar arası iletişimin dengelenmesi ve yeni nöral yolların onarılması (nöroplastisite) ortalama 2 ila 4 hafta sürer. İlk 1-2 haftadaki hafif yan etkiler hızla geçerken asıl tedavi edici etki 3. haftadan itibaren hissedilir.'
    },
    {
      q: 'Psikiyatri ilaçları kilo aldırır mı?',
      a: 'Her ilaç kilo aldırmaz. Bazı ilaçlar iştahı artırabilirken, bazıları nötrdür veya iştahı azaltabilir. Kilo kontrolü sizin için önemli bir kriterse bunu hekiminize açıkça belirtiniz; hekiminiz kilonuza ve yaşam tarzınıza en uygun ilacı seçecektir.'
    },
    {
      q: 'İlaç kullanırken alkol tüketebilir miyim?',
      a: 'Psikiyatri ilaçları karaciğerde metabolize edilir ve santral sinir sistemini etkiler. Alkol ise sinir sistemi baskılayıcıdır; ilacın tedavi edici etkisini bozar ve ertesi gün çökkünlüğü/kaygıyı tetikler. Tedavi sürecinde alkolden kaçınılmalıdır.'
    },
    {
      q: 'Hafif-orta düzey durumlarda terapi mi yoksa ilaç mı daha iyidir?',
      a: 'Hafif ve orta düzey depresyon ile anksiyetede kanıta dayalı Bilişsel Davranışçı Terapi (BDT) tek başına ilaç kadar etkilidir. Ancak şiddetli tablolarda ve bipolar bozukluk gibi biyolojik süreçlerde ilaç tedavisi vazgeçilmezdir. İkisi birbirinin rakibi değil, birbirini güçlendiren müttefikleridir.'
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-6">
      {/* Editorial Reassuring Welcome Header (Zero AI-slop, Human & Medical) */}
      <header className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 text-blue-800 rounded-full text-xs font-semibold">
              <Heart className="w-3.5 h-3.5 text-blue-600 fill-blue-600/20" />
              <span>Hasta & Aile Rehberi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-display">
              Ruh Sağlığı & Aile Bilgilendirme Portalı
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
              Kendiniz veya bir yakınınız için anlaşılır, tıbbi olarak doğrulanmış ve şefkatli rehber. Yalnız değilsiniz; her ruhsal sorunun bilimsel bir açıklaması ve kanıtlanmış bir tedavisi vardır.
            </p>
          </div>

          <button
            type="button"
            onClick={onSwitchToProfessional}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-900 hover:bg-black text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-sm active:scale-[0.98] shrink-0 self-start sm:self-auto"
          >
            <Stethoscope className="w-4 h-4 text-emerald-400" />
            <span>Klinik Portala Geç (Hekimler İçin)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Primary 4 Warm Navigation Tabs */}
        <nav aria-label="Bireysel Rehber Bölümleri" className="pt-2 border-t border-neutral-100 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'disorders', href: '/bireysel/hastaliklar', label: 'Hastalıklar & Rehberler', icon: <BookOpen className="w-4 h-4 text-blue-600" /> },
            { id: 'approaches_info', href: '/bireysel/yaklasimlar-ve-bilgiler', label: '50 Gerçek & Mitler', icon: <Sparkles className="w-4 h-4 text-purple-600" /> },
            { id: 'meds_faq', href: '/bireysel/ilaclar-sss', label: 'İlaçlar Sıkça Sorulanlar', icon: <HelpCircle className="w-4 h-4 text-teal-600" /> },
            { id: 'emergencies', href: '/bireysel/acil-durumlar', label: 'Acil Kriz Destek (112)', icon: <AlertTriangle className="w-4 h-4 text-rose-600" /> }
          ].map((tab) => (
            <a
              key={tab.id}
              href={tab.href}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab(tab.id as any);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer select-none active:scale-[0.98] ${
                activeTab === tab.id
                  ? 'bg-neutral-900 text-white shadow-xs font-bold'
                  : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border border-neutral-200/80 hover:border-neutral-300'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </a>
          ))}
        </nav>
      </header>

      {/* ========================================================
          TAB 1: HASTALIKLAR & TANI REHBERLERİ (SEO "NEDİR?" FORMATI)
          ======================================================== */}
      {activeTab === 'disorders' && (
        <main className="space-y-6">
          {/* Friendly Disease Selector Tabs */}
          <section aria-label="Hastalık Seçimi" className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 font-mono">
                Bilgi Almak İstediğiniz Konuyu Seçin:
              </span>
              <span className="text-xs text-neutral-400">7 Temel Konu</span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
              {[
                { key: 'depression', label: 'Depresyon Nedir?' },
                { key: 'anxiety', label: 'Anksiyete Nedir?' },
                { key: 'panic', label: 'Panik Atak Nedir?' },
                { key: 'bipolar', label: 'Bipolar Nedir?' },
                { key: 'ocd', label: 'OKB (Takıntı) Nedir?' },
                { key: 'adhd', label: 'Yetişkin DEHB Nedir?' },
                { key: 'ptsd', label: 'Travma (TSSB) Nedir?' }
              ].map((d) => (
                <a
                  key={d.key}
                  href={`/bireysel/hastalik/${d.key}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectDisorder(d.key as DisorderKey);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer select-none active:scale-[0.98] inline-flex items-center ${
                    selectedDisorder === d.key
                      ? 'bg-blue-600 text-white shadow-xs font-bold'
                      : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  {d.label}
                </a>
              ))}
            </div>
          </section>

          {/* Active Disease Comprehensive Human Guide Card */}
          <article className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-8">
            {/* Main Header & Warm Reassurance */}
            <header className="space-y-3 border-b border-neutral-100 pb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 border border-neutral-200 rounded-lg text-xs font-mono font-semibold text-neutral-700">
                <span>Hasta & Aile Kılavuzu</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-display">
                {currentDisorder.seoHeading}
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed bg-blue-50/60 border border-blue-100 rounded-xl p-4">
                {currentDisorder.warmIntro}
              </p>
            </header>

            {/* Section 1: What is it & What is it not */}
            <section className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-display flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>1. {currentDisorder.name} Nedir?</span>
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                {currentDisorder.whatIs}
              </p>
              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl text-xs sm:text-sm text-amber-900 leading-relaxed flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold block mb-0.5">Önemli Bir Yanılgı:</strong>
                  <span>{currentDisorder.whatIsNot}</span>
                </div>
              </div>
            </section>

            {/* Section 2: Symptoms categorized cleanly */}
            <section className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-display flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>2. En Yaygın Belirtileri Nelerdir?</span>
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500">
                Aşağıdaki belirtilerin birden fazlası en az 2 haftadır sürüyorsa ve günlük hayatınızı kısıtlıyorsa profesyonel değerlendirme önerilir.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                {/* Emotional */}
                <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-4 space-y-2.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 block">
                    Duygusal Belirtiler
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                    {currentDisorder.symptomsEmotions.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Body */}
                <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-4 space-y-2.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 block">
                    Bedensel & Fiziksel Belirtiler
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                    {currentDisorder.symptomsBody.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mind */}
                <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-4 space-y-2.5">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 block">
                    Zihinsel Belirtiler
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                    {currentDisorder.symptomsMind.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-2 shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3: Causes */}
            <section className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-display flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>3. Neden Olur? (Biyolojik ve Çevresel Nedenler)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentDisorder.causes.map((c, idx) => (
                  <div key={idx} className="p-4 bg-neutral-50 border border-neutral-200/80 rounded-xl text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    <span className="font-bold text-neutral-900 block mb-1">
                      {c.split(':')[0]}:
                    </span>
                    <span>{c.split(':')[1] || c}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: How it's treated */}
            <section className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-display flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>4. Nasıl Tedavi Edilir ve Nasıl Geçer?</span>
              </h3>
              <div className="space-y-3">
                <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-xl space-y-1">
                  <strong className="text-sm font-bold text-blue-900 block">
                    Psikoterapi (Konuşma Tedavisi):
                  </strong>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {currentDisorder.treatments.therapy}
                  </p>
                </div>

                <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-1">
                  <strong className="text-sm font-bold text-emerald-900 block">
                    İlaç Tedavisi (Hekim Kontrolünde):
                  </strong>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {currentDisorder.treatments.meds}
                  </p>
                </div>

                <div className="p-4 bg-purple-50/50 border border-purple-200 rounded-xl space-y-1">
                  <strong className="text-sm font-bold text-purple-900 block">
                    Günlük Yaşam ve Yaşam Tarzı Destekleri:
                  </strong>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {currentDisorder.treatments.lifestyle}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: Family & Loved Ones Communication Guide */}
            <section className="space-y-4 border-t border-neutral-100 pt-6">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-display flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span>5. Aileler ve Yakınlar İçin Rehber: Ne Söylemeli, Ne Söylememeli?</span>
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Bir yakınınız bu süreci yaşarken kelimeleriniz iyileştirici de olabilir, farkında olmadan yaralayıcı da.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* What to say */}
                <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Ne Söylenmeli? (Destekleyici Yaklaşım)</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-emerald-950">
                    {currentDisorder.familyGuide.whatToSay.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What NOT to say */}
                <div className="p-5 bg-rose-50/70 border border-rose-200 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                    <X className="w-4 h-4 text-rose-600" />
                    <span>Ne Asla Söylenmemeli? (Kaçınılması Gerekenler)</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-rose-950">
                    {currentDisorder.familyGuide.whatNotToSay.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-rose-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6: When to see a doctor */}
            <section className="p-4 bg-neutral-100 border border-neutral-300 rounded-xl flex items-start gap-3">
              <Clock className="w-5 h-5 text-neutral-800 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="text-sm font-bold text-neutral-900 block">
                  Ne Zaman Bir Psikiyatri Hekimine Başvurmalısınız?
                </strong>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                  {currentDisorder.whenToDoctor}
                </p>
              </div>
            </section>

            {/* Section 7: FAQs Accordion for SEO and Rich Results */}
            <section className="space-y-3 border-t border-neutral-100 pt-6">
              <h3 className="text-lg font-bold text-neutral-900 font-display flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-600" />
                <span>Sıkça Sorulan Sorular (SSS)</span>
              </h3>

              <div className="space-y-2">
                {currentDisorder.faqs.map((faq, idx) => {
                  const isOpen = expandedFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-neutral-200 rounded-xl overflow-hidden transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                        className="w-full p-4 text-left flex items-center justify-between gap-3 bg-neutral-50/70 hover:bg-neutral-100 text-neutral-900 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-neutral-500 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="p-4 bg-white text-xs sm:text-sm text-neutral-700 leading-relaxed border-t border-neutral-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </article>
        </main>
      )}

      {/* ========================================================
          TAB 2: 50 GERÇEK & DOĞRU BİLİNEN YANLIŞLAR (MİTLER)
          ======================================================== */}
      {activeTab === 'approaches_info' && (
        <main className="space-y-6">
          {/* Top Myths Card */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 border border-purple-200 rounded-lg text-xs font-mono font-semibold text-purple-900">
                <span>Toplum Bilgilendirme</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-display mt-2">
                Doğru Bilinen Yanlışlar (Mitler vs. Bilimsel Gerçekler)
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Toplumda kulaktan kulağa yayılan önyargılar insanların uzman hekime başvurmasını geciktirir. İşte bilimsel gerçekler:
              </p>
            </div>

            <div className="space-y-3">
              {mythsData.map((m, idx) => {
                const isOpen = expandedMythIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-neutral-200 rounded-xl overflow-hidden transition-all bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedMythIndex(isOpen ? null : idx)}
                      className="w-full p-4 text-left flex items-start justify-between gap-3 bg-neutral-50/70 hover:bg-neutral-100 text-neutral-900 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="text-rose-600 font-bold text-sm shrink-0">YANLIŞ:</span>
                        <span>{m.myth}</span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="p-5 bg-white space-y-3 border-t border-neutral-100 text-xs sm:text-sm leading-relaxed">
                        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                          <strong className="text-emerald-900 font-bold block mb-1">
                            DOĞRUSU (Bilimsel Gerçek):
                          </strong>
                          <p className="text-emerald-950">{m.truth}</p>
                        </div>
                        <p className="text-neutral-600 text-xs italic pl-1">
                          • Hekim Notu: {m.doctorNote}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 50 Facts Explorer Section */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-900 font-display">
                50 Kritik Ruh Sağlığı Gerçeği (WHO / TPD / APA)
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Dünya Sağlık Örgütü ve psikiyatri derneklerinin resmi kılavuzlarından derlenen temel bilgiler.
              </p>
            </div>
            <PsychiatricFactsExplorer />
          </section>
        </main>
      )}

      {/* ========================================================
          TAB 3: İLAÇLAR SSS (SIKÇA SORULAN SORULAR)
          ======================================================== */}
      {activeTab === 'meds_faq' && (
        <main className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-200 rounded-lg text-xs font-mono font-semibold text-teal-900">
              <span>İlaç Rehberi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-display mt-2">
              Psikiyatri İlaçları Hakkında En Çok Merak Edilenler
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              İlaç tedavisine başlarken aklınıza takılan sorular ve bilimsel, tarafsız hekim açıklamaları.
            </p>
          </div>

          <div className="space-y-3">
            {medicationFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 bg-neutral-50 border border-neutral-200 rounded-xl space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 flex items-start gap-2">
                  <span className="text-teal-600 font-mono font-bold">Q{idx + 1}.</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs sm:text-sm text-amber-900">
            <strong>Önemli Hatırlatma:</strong> Buradaki bilgiler genel bilgilendirme amaçlıdır. Her bireyin bünyesi ve hastalığı kendine özeldir; ilaç dozu veya başlama/bırakma kararları mutlaka sizi takip eden psikiyatri hekiminizle verilmelidir.
          </div>
        </main>
      )}

      {/* ========================================================
          TAB 4: ACİL DURUMLAR & KRİZ DESTEK HATLARI
          ======================================================== */}
      {activeTab === 'emergencies' && (
        <main className="space-y-6">
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 rounded-lg text-xs font-mono font-semibold text-rose-900">
                <span>7/24 Ücretsiz Hatlar</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-display mt-2">
                Acil Durumlar & Kriz Destek Hatları
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Kendiniz ya da bir yakınınız akut bir kriz, kendine zarar verme riski veya aşırı ilaç alımı durumundaysa lütfen aşağıdaki numaraları arayınız.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 112 */}
              <div className="p-5 bg-rose-50/60 border border-rose-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-rose-600 text-white font-mono font-bold text-xs rounded-md">
                    Acil Müdahale
                  </span>
                  <span className="text-xs text-rose-700 font-semibold">7/24 Ücretsiz</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 font-display">
                    112 Acil Çağrı Merkezi
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1">
                    Hayati tehlike, akut kendine veya başkasına zarar verme riski veya aşırı ilaç alımında ambulans ve tıbbi müdahale.
                  </p>
                </div>
                <a
                  href="tel:112"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl transition-all shadow-xs"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>112'yi Hemen Ara</span>
                </a>
              </div>

              {/* 182 */}
              <div className="p-5 bg-blue-50/60 border border-blue-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-blue-600 text-white font-mono font-bold text-xs rounded-md">
                    Poliklinik Randevu
                  </span>
                  <span className="text-xs text-blue-700 font-semibold">MHRS</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 font-display">
                    182 MHRS Hastane Randevu
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1">
                    Devlet, eğitim-araştırma ve üniversite hastanelerinden psikiyatri poliklinik randevusu oluşturmak için.
                  </p>
                </div>
                <a
                  href="tel:182"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-xs"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>182'yi Ara</span>
                </a>
              </div>

              {/* 115 YEDAM */}
              <div className="p-5 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-emerald-600 text-white font-mono font-bold text-xs rounded-md">
                    Bağımlılık Destek
                  </span>
                  <span className="text-xs text-emerald-700 font-semibold">Ücretsiz & Gizli</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 font-display">
                    115 YEDAM (Yeşilay Danışmanlık)
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1">
                    Alkol, tütün, madde, kumar ve internet bağımlılığı yaşayan kişiler ve aileleri için uzman klinik psikolojik destek.
                  </p>
                </div>
                <a
                  href="tel:115"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-xs"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>115 YEDAM'ı Ara</span>
                </a>
              </div>

              {/* 183 */}
              <div className="p-5 bg-purple-50/60 border border-purple-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-purple-600 text-white font-mono font-bold text-xs rounded-md">
                    Psikososyal Destek
                  </span>
                  <span className="text-xs text-purple-700 font-semibold">Bakanlık Hattı</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 font-display">
                    ALO 183 Sosyal Destek Hattı
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1">
                    Aile, kadın, çocuk, engelli ve yaşlı bireylere yönelik psikososyal rehberlik ve koruma yönlendirmesi.
                  </p>
                </div>
                <a
                  href="tel:183"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl transition-all shadow-xs"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>183'ü Ara</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  );
};
