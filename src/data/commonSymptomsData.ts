import { MOOD_AFFECT_ANXIETY_AZ } from './psychiatryAZ/moodAffectAnxietyAZ';
import { PSYCHOSIS_DISSOC_THOUGHT_AZ } from './psychiatryAZ/psychosisDissocThoughtAZ';
import { MOTOR_SLEEP_COG_INTERPERSONAL_AZ } from './psychiatryAZ/motorSleepCogInterpersonalAZ';
import { DYNAMIC_NEURO_SYNDROMES_PHARMA_THERAPY_AZ } from './psychiatryAZ/dynamicNeuroSyndromesPharmaTherapyAZ';

export type PsychiatryAZCategory =
  | 'Duygudurum & Affekt'
  | 'Psikoz, Gerçeklik & Algı'
  | 'Kaygı, Takıntı & Stres'
  | 'Dissosiyasyon & Benlik'
  | 'Düşünce Akışı, İçerik & Konuşma'
  | 'Psikomotor & Katatonik Belirtiler'
  | 'Uyku, Enerji & Biyolojik Ritim'
  | 'Bellek, Dikkat & Bilişsel İşlevler'
  | 'Psikolojik & Kişilerarası Dinamikler'
  | 'Psikodinamik Temel Kavramlar'
  | 'Nöropsikiyatri & Tıbbi Ayrım'
  | 'Özel Psikiyatrik Sendromlar'
  | 'Psikofarmakoloji, Seyir & Yan Etki'
  | 'Psikoterapi & Klinik Terimler';

export type PsychiatryAZEntryType = 'symptom' | 'phenomenon' | 'syndrome' | 'treatment';

export interface CommonSymptomTerm {
  slug: string;
  label: string;
  medicalTerm: string;
  englishTerm: string;
  category: PsychiatryAZCategory;
  entryType: PsychiatryAZEntryType;
  laySynonyms: string[];
  seoTitle: string;
  seoDescription: string;
  shortAnswer: string;
  keySigns: string[];
  dailyLifeExamples: string[];
  clinicalFeatures: string[];
  associatedConditions: {
    psychiatric: string[];
    medicalNeuroDrug: string[];
    nonPathological?: string[];
  };
  comparisonWithSimilar: string;
  evaluationProcess: string;
  whenToSeekHelp: string;
  emergencySigns?: string[];
  faqs?: { q: string; a: string }[];
  relatedSlugs?: string[];
  targetDisorderKey: string;
  targetLabel: string;
  references: string[];
}

export const CORE_COMMON_SYMPTOMS: CommonSymptomTerm[] = [
  {
    slug: 'mani-nedir',
    label: 'Mani nedir?',
    medicalTerm: 'Manik Epizod (Mani)',
    englishTerm: 'Mania / Manic Episode',
    category: 'Duygudurum & Affekt',
    entryType: 'syndrome',
    laySynonyms: ['Uyku ihtiyacım kalmadı çok enerjik hissediyorum', 'aşırı taşkınlık', 'bipolar atak', 'uyumadan durma', 'çok hızlı konuşma'],
    seoTitle: 'Mani Nedir? Belirtileri ve Bipolar İlişkisi | PSİKİYATRİ',
    seoDescription: 'Mani nedir, aileler nasıl fark eder? Azalmış uyku ihtiyacı, aşırı enerji, hızlı konuşma ve riskli davranışlar hakkında anlaşılır rehber.',
    shortAnswer:
      'Mani; kişinin olağan halinden belirgin biçimde farklı olarak günlerce süren aşırı enerji, azalmış uyku ihtiyacı, olağanüstü taşkınlık veya şiddetli sinirlilik yaşadığı tıbbi bir duygudurum dönemidir. En sık Bipolar I Bozukluk içinde görülse de tiroid, ilaç (ör. kortikosteroid) veya madde etkileri dahil tıbbi nedenlerin dışlanması için uzman hekim değerlendirmesi gerektirir.',
    keySigns: ['Günde 2–3 saat uykuyla bile aşırı enerjik hissetme', 'Çok hızlı konuşma ve düşüncelerin yarışması', 'Gerçekçi olmayan büyük projeler, aşırı harcama veya riskli kararlar'],
    dailyLifeExamples: [
      'Gecenin bir yarısı hiç yorulmadan evi boyamaya veya peş peşe iş planları kurmaya başlamak',
      'Normalde temkinli bir kişinin birkaç gün içinde yüksek borca girmesi ya da hız sınırlarını aşması'
    ],
    clinicalFeatures: [
      'En az 7 gün süren (veya hastane yatışı gerektiren) yükselmiş, taşkın ya da irritabl duygudurum',
      'Grandiyöz özgüven artışı, basınçlı konuşma, fikir uçuşması ve hedefe yönelik aktivite artışı',
      'Şiddetli olgularda psikotik özellikler (hezeyan veya varsanı) eşlik edebilir'
    ],
    associatedConditions: {
      psychiatric: ['Bipolar I Bozukluk', 'Şizoaffektif Bozukluk'],
      medicalNeuroDrug: ['Kortikosteroidler, L-Dopa, tiroid toksikozu (hipertiroidi)', 'Amfetamin/kokain intoksikasyonu veya antidepresanla tetiklenen kayma']
    },
    comparisonWithSimilar: 'Hipomanide işlevsellik tamamen yıkılmaz ve psikoz görülmez; manide ise belirgin işlev kaybı, psikotik belirtiler veya hastaneye yatış ihtiyacı ortaya çıkabilir.',
    evaluationProcess: 'Hekim öyküyü hem hastadan hem yakınlarından alır; tiroid (TSH), tam kan, metabolik panel ve toksikoloji taraması ile tıbbi/ilaç kaynaklı sekonder mani dışlanır.',
    whenToSeekHelp: 'Kişi birkaç gündür neredeyse hiç uyumadan aşırı enerji, öfke patlaması veya kontrolsüz harcama/riskli davranış gösteriyorsa gecikmeden psikiyatri başvurusu yapılmalıdır.',
    emergencySigns: ['Kendine veya başkasına zarar verme riski, şiddetli saldırganlık', 'Gerçeklikten tamamen kopma (psikoz), beslenmeyi/sıvı alımını reddetme — acilde 112 / acil servis'],
    faqs: [
      { q: 'Mani geçiren kişi hasta olduğunu kabul eder mi?', a: 'Çoğu zaman hayır; kişi kendini olağanüstü güçlü ve haklı hissettiğinden içgörü azalmış olabilir. Bu nedenle aile desteği ve sakin iletişim çok önemlidir.' }
    ],
    relatedSlugs: ['hipomani-nedir', 'uyku-ihtiyacinda-azalma', 'fikir-ucusmasi', 'basincli-konusma'],
    targetDisorderKey: 'bipolar',
    targetLabel: 'Bipolar Bozukluk Rehberi',
    references: ['DSM-5-TR (APA)', 'CANMAT/ISBD Bipolar Guidelines', 'Kaplan & Sadock\'s Synopsis of Psychiatry']
  },
  {
    slug: 'psikoz-nedir',
    label: 'Psikoz nedir?',
    medicalTerm: 'Psikotik Sendrom',
    englishTerm: 'Psychosis',
    category: 'Psikoz, Gerçeklik & Algı',
    entryType: 'syndrome',
    laySynonyms: ['gerçeklikten kopma', 'aklı karışma', 'halüsinasyon ve sanrı', 'takip edilme şüphesi', 'sesler duyma'],
    seoTitle: 'Psikoz Nedir? Belirtileri, Nedenleri ve Tedavisi | PSİKİYATRİ',
    seoDescription: 'Psikoz nedir? Gerçeklik algısında geçici ya da süregen bozulma, hezeyan, halüsinasyon ve aileler için erken uyarı işaretleri.',
    shortAnswer:
      'Psikoz, kişinin gerçeklikle bağının geçici veya süregen olarak zayıfladığı tıbbi bir sendromdur (tek bir hastalık adı değildir). Kişi başkalarının duymadığı sesler duyabilir, gerçekte olmayan inançlara kesin olarak inanabilir ve konuşma-düşünce akışı karışabilir. Psikiyatrik nedenler yanında enfeksiyon, metabolik bozukluk, nörolojik durum veya madde etkilerini dışlamak için erken tıbbi ve psikiyatrik değerlendirme gerekir.',
    keySigns: ['Gerçekte olmayan sesler duyma veya görüntüler görme', 'Şüphecilik, takip edilme veya zarar görme inançları', 'Konuşmada dağınıklık ve sosyal içe çekilme'],
    dailyLifeExamples: [
      'Perdeleri kapatıp komşuların ya da televizyonun kendisi hakkında şifreli mesaj verdiğini düşünmek',
      'Odasında tek başına iken görünmeyen bir sesle tartışır gibi konuşmak'
    ],
    clinicalFeatures: [
      'Hezeyanlar (sanrılar) ve/veya halüsinasyonlar (varsanılar)',
      'Dezorganize düşünce/konuşma ve ileri düzeyde dezorganize ya da katatonik davranış',
      'İçgörü (hastalığı fark etme) sıklıkla azalmıştır'
    ],
    associatedConditions: {
      psychiatric: ['Şizofreni', 'Şizofreniform Bozukluk', 'Kısa Psikotik Bozukluk', 'Psikotik Özellikli Depresyon veya Mani'],
      medicalNeuroDrug: ['Deliryum, otoimmün ensefalit (ör. anti-NMDAR), epilepsi, tümör/inme', 'Kannabis, metamfetamin, sentetik kannabinoidler, yüksek doz steroid']
    },
    comparisonWithSimilar: 'Psikozda bilinç genellikle açıktır (uyanık ve çevreyi tanır); deliryumda ise dikkat ve bilinç düzeyinde saatler içinde dalgalanan bulanıklık esastır.',
    evaluationProcess: 'İlk psikoz atağında tam kan, biyokimya, tiroid, B12/folat, idrar madde taraması ve gerekirse beyin MR/EEG ile organik nedenlerin dışlanması zorunludur.',
    whenToSeekHelp: 'İlk belirtiler (çekilme, tuhaf kuşkular, algı değişimleri) fark edildiğinde beklemeden psikiyatri değerlendirmesi almak uzun dönem iyileşmeyi belirgin biçimde iyileştirir.',
    emergencySigns: ['Emir veren sesler, intihar/saldırganlık riski, katatoni veya tamamen yemek-su kesilmesi halinde acil servis / 112'],
    relatedSlugs: ['halusinasyon-nedir', 'hezeyan-nedir', 'paranoya-nedir', 'deliryum-nedir'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE CG178 Psychosis and Schizophrenia', 'Maudsley Prescribing Guidelines']
  },
  {
    slug: 'halusinasyon-nedir',
    label: 'Halüsinasyon (Varsanı)',
    medicalTerm: 'Halüsinasyon / Varsanı',
    englishTerm: 'Hallucination',
    category: 'Psikoz, Gerçeklik & Algı',
    entryType: 'symptom',
    laySynonyms: ['Sesler duyuyorum', 'olmayan şeyler görme', 'hayal görme', 'görüntü görme', 'varsanı'],
    seoTitle: 'Halüsinasyon (Varsanı) Nedir? Neden Olur? | PSİKİYATRİ',
    seoDescription: 'Halüsinasyon nedir? Dışarıda bir uyaran yokken ses duyma, görüntü görme veya dokunma hissi neden oluşur?',
    shortAnswer:
      'Halüsinasyon (varsanı), dış dünyada gerçek bir fiziksel uyaran olmadığı halde kişinin duyu organlarıyla net biçimde bir ses duyması, görüntü görmesi, koku alması ya da bedensel bir temas hissetmesidir. Kişi için tamamen gerçek algı gibidir; tek başına şizofreni anlamına gelmez, ateş, ağır uykusuzluk, deliryum, nörolojik durumlar ve madde etkileriyle de ortaya çıkabilir.',
    keySigns: ['Kimse yokken konuşma sesleri duyma (işitsel varsanı)', 'Başkalarının görmediği şekil veya kişiler görme (görsel varsanı)', 'Kendi kendine konuşma veya boşluğa bakıp tepki verme'],
    dailyLifeExamples: [
      'Boş odada birden fazla kişinin kendi hakkında konuştuğunu veya emir verdiğini duymak',
      'Yüksek ateşli bir enfeksiyon ya da alkol yoksunluğu sırasında duvarda yürüyen böcekler görmek'
    ],
    clinicalFeatures: [
      'Modalite ipucu: İşitsel varsanılar birincil psikozlarda sıkken, görsel/taktil varsanılar deliryum, Lewy cisimcikli demans veya toksik-metabolik nedenleri düşündürür',
      'Kişinin zihninin içinde değil dış dünyadan geliyormuş gibi gerçeklik niteliği taşır'
    ],
    associatedConditions: {
      psychiatric: ['Şizofreni ve şizoaffektif bozukluk', 'Psikotik depresyon veya mani', 'Ağır travma ilişkili çözülme'],
      medicalNeuroDrug: ['Deliryum, alkol yoksunluğu (deliryum tremens)', 'Lewy cisimcikli demans, Parkinson hastalığı, migren/temporal lob epilepsisi', 'Uyarıcı/halüsinojen maddeler, antikolinerjik toksisite'],
      nonPathological: ['Uykuya dalarken (hipnagojik) veya uyanırken (hipnopompik) görülen geçici ses/görüntüler', 'Yas sürecinde kısa süreli vefat eden kişinin sesini duyma hissi']
    },
    comparisonWithSimilar: 'İllüzyonda gerçek bir nesne (ör. askıdaki palto) yanlış yorumlanır; halüsinasyonda ise ortada hiçbir dış uyaran yokken algı oluşur. Psödohalüsinasyonda ise ses "kafanın içinden" gelir ve gerçekliği sorgulanabilir.',
    evaluationProcess: 'Varsanının hangi duyuda (işitsel/görsel/dokunsal), hangi saatte ve bilinç açıklığıyla ortaya çıktığı sorgulanır; ateş, ilaç listesi ve metabolik tetkikler incelenir.',
    whenToSeekHelp: 'Uyanıkken ve bilinç açıkken tekrarlayan ses veya görüntü algıları başladığında vakit kaybetmeden hekim değerlendirmesi gereklidir.',
    emergencySigns: ['Kendine veya başkasına zarar vermeyi emreden sesler, ateşle birlikte ani bilinç bulanıklığı (acilde 112)'],
    relatedSlugs: ['illuzyon-nedir', 'psedohalusinasyon', 'hipnagojik-varsani', 'psikoz-nedir'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi',
    references: ['Sims\' Symptoms in the Mind (Oyebode)', 'DSM-5-TR (APA)', 'Kaplan & Sadock']
  },
  {
    slug: 'hezeyan-nedir',
    label: 'Hezeyan (Sanrı)',
    medicalTerm: 'Hezeyan / Sanrı',
    englishTerm: 'Delusion',
    category: 'Psikoz, Gerçeklik & Algı',
    entryType: 'symptom',
    laySynonyms: ['yanlış sabit inanç', 'takip ediliyorum düşüncesi', 'zehirlenme korkusu', 'sanrı', 'biri komplo kuruyor'],
    seoTitle: 'Hezeyan (Sanrı) Nedir? Nasıl Anlaşılır? | PSİKİYATRİ',
    seoDescription: 'Hezeyan (sanrı) nedir? Mantıklı kanıtlara rağmen değişmeyen sabit inançlar ve ailelerin nasıl yaklaşması gerektiği.',
    shortAnswer:
      'Hezeyan (sanrı), gerçekle bağdaşmayan ve aksini gösteren açık mantıksal kanıtlara rağmen kişinin ikna edilemediği sarsılmaz yanlış inançlardır. Kişinin kültürünün ve inanç sisteminin olağan öğeleri sanrı sayılmaz. Tartışarak veya mantıkla ikna etmeye çalışmak genelde gerilimi artırır; hekim değerlendirmesi ve tedavi planı gerekir.',
    keySigns: ['Yakınlarının bile kendine komplo kurduğuna kesin inanma', 'TV, radyo veya sosyal medyadan kendine gizli mesaj yollandığı inancı', 'Açık kanıt gösterildiğinde dahi inancın değişmemesi'],
    dailyLifeExamples: [
      'Aile bireylerinin yemeğe ilaç veya zehir koyduğuna inanıp yemek yemeyi reddetmek',
      'Sokaktaki plakaların veya haber spikerinin cümlelerinin doğrudan kendine yönelik şifre olduğuna inanmak'
    ],
    clinicalFeatures: [
      'Kesinlik (sarsılmaz inanç), düzeltilemezlik (karşı kanıta direnç) ve gerçek dışı içerik (Jasper ölçütleri)',
      'Temaları: Perseküsyon (kötülük görme), referans, grandiyöz, somatik, kıskançlık (Othello), nihilistik (Cotard)'
    ],
    associatedConditions: {
      psychiatric: ['Sanrısal Bozukluk', 'Şizofreni', 'Bipolar Mani veya Psikotik Depresyon'],
      medicalNeuroDrug: ['Demans (ör. hırsızlık/aldatılma sanrıları)', 'Otoimmün/metabolik ensefalopatiler, stimülan madde kullanımı']
    },
    comparisonWithSimilar: 'Aşırı değer verilmiş düşüncede (overvalued idea) kişi inancına tutkuyla bağlıdır ancak kesin gerçek dışılık veya tam sarsılmazlık yoktur; OKB takıntısında ise kişi düşüncesinin mantıksız olduğunu genellikle bilir (ego-distonik).',
    evaluationProcess: 'Sanrının süresi, işlevselliğe etkisi, duygudurumla uyumu ve organik/bilişsel etkenler psikiyatrik muayenede değerlendirilir.',
    whenToSeekHelp: 'Sabit inançlar kişinin beslenmesini, uyumasını, işini veya yakın ilişkilerini bozuyorsa psikiyatrik destek alınmalıdır.',
    emergencySigns: ['Sanrıya dayanarak saldırganlık, kendini koruma adına tehlikeli eylem veya aç-susuz kalma durumunda acil müdahale'],
    relatedSlugs: ['persekusyon-sanrisi', 'referans-dusunceleri', 'buyukluk-sanrisi', 'psikoz-nedir'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi',
    references: ['Sims\' Symptoms in the Mind (Oyebode)', 'DSM-5-TR (APA)']
  },
  {
    slug: 'hipomani-nedir',
    label: 'Hipomani nedir?',
    medicalTerm: 'Hipomanik Epizod',
    englishTerm: 'Hypomania',
    category: 'Duygudurum & Affekt',
    entryType: 'syndrome',
    laySynonyms: ['hafif mani', 'çok enerjik ve az uykulu dönem', 'aşırı üretkenlik dönemi', 'bipolar tip 2'],
    seoTitle: 'Hipomani Nedir? Mani ile Farkı Nelerdir? | PSİKİYATRİ',
    seoDescription: 'Hipomani nedir? Maniye göre daha hafif seyreden ancak normalden belirgin yüksek enerji ve üretkenlik artışıyla giden dönem.',
    shortAnswer:
      'Hipomani, maniye benzer biçimde enerji artışı, neşe veya huzursuzluk ve uyku ihtiyacında azalma ile giden; ancak en az 4 gün süren, kişinin işlevselliğini ağır biçimde yıkmayan ve psikoz içermeyen daha hafif duygudurum yükselmesidir. Kişi kendini sıklıkla "harika ve çok verimli" hissettiği için hastalık olarak fark edilmeyebilir; özellikle Bipolar II Bozukluğun ana parçasıdır.',
    keySigns: ['Az uykuya rağmen dinç uyanma ve hızlanmış konuşma', 'Normalden belirgin şekilde artan sosyallik, özgüven ve proje üretimi', 'Çevredekilerin "bu aralar çok hızlı ve farklısın" demesi'],
    dailyLifeExamples: [
      '4 saat uyuyup sabaha kadar sunum hazırlamak ve ertesi gün hiçbir yorgunluk hissetmemek',
      'İçe dönük bir kişinin birkaç gün boyunca art arda sosyal ortamlara girip normalden fazla konuşması'
    ],
    clinicalFeatures: [
      'DSM-5-TR\'ye göre en az 4 ardışık gün süren belirgin duygudurum yükselmesi/irritabilite ve enerji artışı',
      'Psikotik belirti YOKTUR ve hastaneye yatış gerektirmez; ancak dışarıdan gözlemlenebilir değişim mevcuttur'
    ],
    associatedConditions: {
      psychiatric: ['Bipolar II Bozukluk', 'Bipolar I (geçiş dönemleri)', 'Siklotimik Bozukluk'],
      medicalNeuroDrug: ['Antidepresan tedavisi altında tetiklenen hipomanik kayma', 'Kafein/uyarıcı aşırı tüketimi, steroid veya tiroid yüksekliği']
    },
    comparisonWithSimilar: 'Normal neşe birkaç saat–gün sürer ve uyku ihtiyacını ortadan kaldırmaz. Hipomani ise maniden farklı olarak psikoz ve ağır yıkım içermez, ancak sıklıkla ardından ağır depresyon gelir.',
    evaluationProcess: 'Depresyon şikayetiyle başvuran her hastada geçmişteki 4+ günlük uyku azalması ve enerji taşkınlığı dönemleri sorgulanmalıdır; aksi halde yanlışlıkla tek kutuplu depresyon tanısı konabilir.',
    whenToSeekHelp: 'Depresyon dönemleri arasında kısa süreli çok enerjik, az uykulu ve dürtüsel ataklar yaşanıyorsa psikiyatriste mutlaka bildirilmelidir.',
    relatedSlugs: ['mani-nedir', 'duygudurum-dalgalanmasi', 'uyku-ihtiyacinda-azalma'],
    targetDisorderKey: 'bipolar',
    targetLabel: 'Bipolar Bozukluk Rehberi',
    references: ['DSM-5-TR (APA)', 'CANMAT Bipolar Disorder Guidelines']
  },
  {
    slug: 'panik-atak',
    label: 'Panik atak',
    medicalTerm: 'Panik Atak',
    englishTerm: 'Panic Attack',
    category: 'Kaygı, Takıntı & Stres',
    entryType: 'syndrome',
    laySynonyms: ['Gece uyanınca nefesim kesiliyor çarpıntı oluyor', 'kalp çarpıntısı ve ölüm korkusu', 'panik krizi', 'nefes alamama nöbeti'],
    seoTitle: 'Panik Atak Nedir? Belirtileri ve Başa Çıkma | PSİKİYATRİ',
    seoDescription: 'Panik atak nedir? Ani çarpıntı, nefes darlığı, ölüm korkusu ve kalp kriziyle farkı hakkında net bilgiler.',
    shortAnswer:
      'Panik atak; ortada gerçek bir fiziksel tehlike yokken sempatik sinir sisteminin alarm tepkisinin aniden devreye girmesiyle dakikalar içinde zirveye ulaşan yoğun korku ve bedensel belirti nöbetidir. Tek başına panik atak kalp krizi değildir; ancak belirtiler ilk kez ortaya çıkıyorsa ya da göğüs ağrısı, nefes darlığı veya bayılma hissi eşlik ediyorsa kalp ve diğer tıbbi nedenlerin dışlanması için acil hekim değerlendirmesi gerekir.',
    keySigns: ['Ani kalp çarpıntısı, göğüs sıkışması ve terleme', 'Nefes alamama, boğuluyormuş hissi veya baş dönmesi', 'Ölecekmiş, çıldıracakmış ya da kontrolü kaybedecekmiş korkusu'],
    dailyLifeExamples: [
      'Metroda veya kapalı bir yerde otururken aniden nabzın fırlaması, ellerin uyuşması ve hemen dışarı çıkma isteği',
      'Gece uykudan çarpıntı ve nefes açlığı ile sıçrayarak uyanmak (noktürnal panik atak)'
    ],
    clinicalFeatures: [
      'Genellikle 10 dakika içinde zirveye ulaşır ve çoğu atakta 20–30 dakika içinde kendiliğinden yatışır',
      'Beklenen (tetikleyicili) veya beklenmedik (spontan) olabilir; tek başına panik atak bir tanı değil, çeşitli durumlarda görülebilen bir belirteçtir'
    ],
    associatedConditions: {
      psychiatric: ['Panik Bozukluk', 'Agorafobi, Sosyal Anksiyete, TSSB, Depresyon'],
      medicalNeuroDrug: ['Kardiyak aritmiler, anjina, hipertiroidi, astım atağı, feokromositoma, hipoglisemi', 'Kafein fazlalığı, uyarıcılar, dekonjestanlar veya alkol/BZD yoksunluğu']
    },
    comparisonWithSimilar: 'Yaygın anksiyetede endişe saatlerce/günlerce sinsi sürer; panik atakta ise dakikalar içinde şiddetle fırlayan bedensel alarm ve yoğun felaket hissi ön plandadır.',
    evaluationProcess: 'İlk ataklarda EKG, tiroid fonksiyonları, kan şekeri ve hemogram ile kalp/akciğer/tiroid nedenleri dışlanır; ardından Panik Bozukluk varlığı değerlendirilir.',
    whenToSeekHelp: 'Tekrarlayan ataklar "ya yine olursa" beklenti kaygısına ve yerlerden kaçınmaya yol açıyorsa BDT ve hekim değerlendirmesiyle yüksek oranda iyileşebilir.',
    emergencySigns: ['İlk kez yaşanan şiddetli göğüs ağrısı, kola/çeneye yayılan ağrı, bayılma veya bilinen kalp hastalığı varsa derhal 112 / Acil Servis'],
    relatedSlugs: ['beklenti-anksiyetesi', 'agorafobi-nedir', 'olum-korkusu-tanatofobi', 'anksiyete-nedir'],
    targetDisorderKey: 'panic',
    targetLabel: 'Panik Atak Rehberi',
    references: ['DSM-5-TR (APA)', 'APA & NICE Anxiety Guidelines']
  },
  {
    slug: 'depresyon-nedir',
    label: 'Depresyon nedir?',
    medicalTerm: 'Majör Depresif Epizod',
    englishTerm: 'Major Depression',
    category: 'Duygudurum & Affekt',
    entryType: 'syndrome',
    laySynonyms: ['sürekli üzüntü ve isteksizlik', 'yataktan çıkamama', 'hayattan tat alamama', 'ağır bunalım'],
    seoTitle: 'Depresyon Nedir? Belirtileri ve Tedavi Yolları | PSİKİYATRİ',
    seoDescription: 'Depresyon nedir? En az iki hafta süren çökkünlük, isteksizlik, uyku ve enerji değişimleri.',
    shortAnswer:
      'Klinik depresyon, kişinin yalnızca "iradesiyle" aşabileceği geçici bir moral bozukluğu değildir; duygu düzenlenmesi, enerji, uyku, iştah ve düşünce biçimini etkileyen, en az iki hafta boyunca günün büyük bölümünde süren tedavi edilebilir bir tıbbi tablodur.',
    keySigns: ['Eskiden keyif alınan şeylere karşı tamamen isteksizlik (anhedoni)', 'Sürekli bitkinlik ve sabah yataktan kalkamama', 'Değersizlik, suçluluk ve umutsuzluk düşünceleri'],
    dailyLifeExamples: [
      'En basit günlük işlerin (duş almak, mesaj yanıtlamak) bile devasa bir yük gibi gelmesi',
      'Tatilde veya sevilen bir ortamda bile içteki boşluk ve ağırlık hissinin dağılmaması'
    ],
    clinicalFeatures: [
      'En az 2 hafta süreyle çökkün duygudurum ve/veya belirgin ilgi-haz kaybı (anhedoni)',
      'Uyku ve iştah değişimleri, psikomotor yavaşlama/ajitasyon, konsantrasyon güçlüğü ve ölüm düşünceleri'
    ],
    associatedConditions: {
      psychiatric: ['Majör Depresif Bozukluk', 'Bipolar Depresyon (mutlaka sorgulanır!)', 'Kalıcı Depresif Bozukluk (Distimi)'],
      medicalNeuroDrug: ['Hipotiroidi, B12/demir/folat eksikliği, anemi, uyku apnesi, kronik ağrı/inflamasyon', 'İnterferon, bazı beta blokerler, steroid kesilmesi veya alkol kullanımı'],
      nonPathological: ['Kayıp sonrası normal akut yas veya kısa süreli yaşam stresi tepkisi']
    },
    comparisonWithSimilar: 'Normal üzüntüde olumlu anlar hala neşe verebilir ve benlik saygısı tamamen çökmez; depresyonda ise haz alma kapasitesi silinir, değersizlik/suçluluk yerleşir.',
    evaluationProcess: 'Fizik muayene, TSH/tam kan/metabolik tarama yanında geçmişte hipomani/mani dönemi olup olmadığı mutlaka araştırılır.',
    whenToSeekHelp: 'Belirtiler 2 haftayı aşmışsa ve iş, okul ya da aile işlevini aksatıyorsa psikiyatri doktoru veya aile hekimiyle görüşülmelidir.',
    emergencySigns: ['Yaşamına son verme düşüncesi, planı veya ağır özbakım kaybında acil 112 / Acil Servis'],
    relatedSlugs: ['anhedoni-nedir', 'disfori-nedir', 'psikomotor-retardasyon', 'melankoli-nedir'],
    targetDisorderKey: 'depression',
    targetLabel: 'Depresyon Rehberi',
    references: ['DSM-5-TR (APA)', 'CANMAT Depression Guidelines', 'TPD Depresyon Rehberi']
  },
  {
    slug: 'anksiyete-nedir',
    label: 'Anksiyete nedir?',
    medicalTerm: 'Anksiyete / Yaygın Kaygı',
    englishTerm: 'Anxiety',
    category: 'Kaygı, Takıntı & Stres',
    entryType: 'symptom',
    laySynonyms: ['Sürekli kötü bir şey olacakmış gibi hissediyorum', 'iç sıkıntısı', 'vesvese ve endişe', 'huzursuzluk'],
    seoTitle: 'Anksiyete (Kaygı) Nedir? Belirtileri ve Tedavisi | PSİKİYATRİ',
    seoDescription: 'Anksiyete nedir? Kontrol edilemeyen endişe döngüsü, kas gerginliği ve bedensel kaygı belirtileri.',
    shortAnswer:
      'Anksiyete (kaygı), gelecekte kötü ya da tehdit edici bir durum olabileceği beklentisiyle ortaya çıkan içsel huzursuzluk ve bedensel uyarılma halidir. Tehlike karşısında normal bir koruyucu tepki iken, orantısızlaşıp kontrol edilemez hale geldiğinde yaşam kalitesini bozan bir klinik tabloya dönüşür.',
    keySigns: ['Her an kötü bir şey olacakmış beklentisi', 'Kaslarda gerginlik, omuz-boyun ağrısı, çabuk yorulma ve tahammülsüzlük', 'Zihni susturamama, çarpıntı, mide sorunları ve odaklanma güçlüğü'],
    dailyLifeExamples: [
      'Aile bireyleri 10 dakika geç kaldığında hemen kaza geçirdikleri senaryosunu kurmak',
      'İşler yolunda gitse bile zihnin sürekli "ya ters giderse" listesi üretmesi'
    ],
    clinicalFeatures: [
      'Bilişsel bileşen (felaketleştirme, belirsizliğe tahammülsüzlük) + Otonomik/bedensel bileşen (gerginlik, mide-bağırsak belirtileri, terleme)'
    ],
    associatedConditions: {
      psychiatric: ['Yaygın Anksiyete Bozukluğu', 'Panik Bozukluk, Sosyal Anksiyete, OKB, Depresyon'],
      medicalNeuroDrug: ['Hipertiroidi, aritmiler, astım, B12 eksikliği', 'Yüksek kafein, stimülanlar, tiroid hormonu fazlalığı, alkol/BZD çekilmesi'],
      nonPathological: ['Sınav, yeni iş veya belirsiz gerçek yaşam sorunları öncesi uyumsal kaygı']
    },
    comparisonWithSimilar: 'Korku şimdiki somut bir tehdide karşıdır ("karşımda yılan var"); anksiyete ise belirsiz, gelecek odaklı ve yaygın tehdit beklentisidir ("ya yarın başıma kötü bir şey gelirse").',
    evaluationProcess: 'Kaygının süresi, tetikleyicileri, uyku ve kaçınmalara etkisi ile kafein/tiroid gibi fiziksel etkenler birlikte değerlendirilir.',
    whenToSeekHelp: 'Endişe haftalarca kontrol edilemiyor, uykuyu bölüyor veya günlük kararları engelliyorsa kanıta dayalı BDT ve hekim değerlendirmesi önerilir.',
    relatedSlugs: ['beklenti-anksiyetesi', 'felaketlestirme', 'panik-atak', 'hipervijilans-nedir'],
    targetDisorderKey: 'anxiety',
    targetLabel: 'Anksiyete Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE CG113 Anxiety Guideline']
  },
  {
    slug: 'uykusuzluk',
    label: 'Uykusuzluk (İnsomni)',
    medicalTerm: 'İnsomni',
    englishTerm: 'Insomnia',
    category: 'Uyku, Enerji & Biyolojik Ritim',
    entryType: 'symptom',
    laySynonyms: ['uyuyamıyorum', 'gece sık uyanıyorum', 'sabaha karşı uyanıp uyuyamama', 'uyku bozukluğu'],
    seoTitle: 'Uykusuzluk (İnsomni) Nedir? Nedenleri ve Çözümü | PSİKİYATRİ',
    seoDescription: 'Uykusuzluk (insomni) nedir? Uykuya dalamama, gece sık uyanma ve kalıcı uyku tedavisi.',
    shortAnswer:
      'Uykusuzluk (insomni), yeterli uyuma fırsatı ve uygun ortam olmasına rağmen uykuya dalmakta zorlanma, gece sık uyanma ya da sabah normalden erken uyanıp dinlenmemiş hissetme durumudur. Gündüz işlevselliğini bozar; stres, depresyon, kaygı yanında uyku apnesi, huzursuz bacak veya ilaç/kafein etkileriyle de ortaya çıkabilir.',
    keySigns: ['Yatakta saatlerce dönüp uyuyamama', 'Sabaha karşı uyanıp bir daha dalamama', 'Gündüz bitkinliği, unutkanlık ve sinirlilik'],
    dailyLifeExamples: [
      'Bütün gün yorgun olduğu halde başını yastığa koyar koymaz zihnin açılması',
      'Saate bakıp "uyumazsam yarın mahvolurum" kaygısıyla daha da uyanık kalmak'
    ],
    clinicalFeatures: [
      'Başlangıç insomnisi (dalma güçlüğü), sürdürüm insomnisi (bölünme) veya erken uyanma',
      '3 aydan uzun sürerse kronik insomni olarak tanımlanır ve ilk basamak tedavisi CBT-I (Bilişsel Davranışçı Uyku Terapisi) olarak önerilir'
    ],
    associatedConditions: {
      psychiatric: ['İnsomni Bozukluğu', 'Depresyon, Yaygın Anksiyete, TSSB', 'Bipolar Mani (farkı: manide kişi yorgun hissetmez!)'],
      medicalNeuroDrug: ['Obstrüktif uyku apnesi, huzursuz bacak sendromu, reflü, kronik ağrı, hipertiroidi', 'Akşam kafeini, nikotin, steroidler, stimülanlar, bazı antidepresanlar']
    },
    comparisonWithSimilar: 'İnsomnide kişi uyumak ister ama uyuyamaz ve gündüz bitkindir; manik/hipomanik uyku ihtiyacında azalmada ise 2–3 saat uykuyla bile enerji taşar ve yorgunluk duyulmaz.',
    evaluationProcess: 'Uyku günlüğü, horlama/nefes durması, bacaklarda gece huzursuzluğu ve eşlik eden depresyon/anksiyete taraması yapılır.',
    whenToSeekHelp: 'Haftada 3 geceden fazla ve en az birkaç haftadır sürüyorsa uyku hijyeni, CBT-I ve tıbbi nedenlerin değerlendirilmesi gerekir.',
    relatedSlugs: ['uyku-ihtiyacinda-azalma', 'hipersomni-nedir', 'sirkadiyen-ritim-bozuklugu', 'uyku-paralizisi'],
    targetDisorderKey: 'insomnia',
    targetLabel: 'Uykusuzluk Rehberi',
    references: ['AASM Chronic Insomnia Guideline', 'ESRS European Insomnia Guideline (2023)']
  },
  {
    slug: 'takinti-okb',
    label: 'Takıntı (OKB)',
    medicalTerm: 'Obsesif-Kompulsif Belirtiler',
    englishTerm: 'Obsessive-Compulsive Symptoms',
    category: 'Kaygı, Takıntı & Stres',
    entryType: 'syndrome',
    laySynonyms: ['kapıyı kilitledim mi tekrar bakıyorum', 'el yıkama takıntısı', 'kötü düşüncelerden kurtulamıyorum', 'vesvese'],
    seoTitle: 'Takıntı (OKB) Nedir? Obsesyon ve Kompulsiyonlar | PSİKİYATRİ',
    seoDescription: 'Takıntı hastalığı (OKB) nedir? İstenmeyen düşünceler ve tekrarlayan kontrol davranışları.',
    shortAnswer:
      'Takıntı (OKB) döngüsü; kişinin değerlerine ve isteğine tamamen aykırı biçimde zihnine giren rahatsız edici düşünceler (obsesyon) ile bu sıkıntıyı geçici olarak azaltmak için yaptığı tekrarlayıcı davranış veya zihinsel ritüellerden (kompulsiyon) oluşur.',
    keySigns: ['Kapı, ocak, kilit gibi şeyleri defalarca kontrol etme', 'Kirlenme korkusu ve uzun süren yıkama ritüelleri', 'Zihne gelen istem dışı zarar verme, dini veya cinsel içerikli korkutucu düşünceler'],
    dailyLifeExamples: [
      'Evden çıkarken ocağı kontrol edip emin olamadığı için üç kez geri dönmek',
      'İstemeden zihnine gelen korkutucu bir düşünceyi "nötrlemek" için içinden belirli sayıları saymak'
    ],
    clinicalFeatures: [
      'Düşünceler ego-distoniktir (kişi bunları kendi karakterine yabancı ve rahatsız edici bulur)',
      'Kompulsiyonlar kısa süreli rahatlama sağlasa da uzun vadede obsesyon döngüsünü güçlendirir'
    ],
    associatedConditions: {
      psychiatric: ['Obsesif Kompulsif Bozukluk (OKB)', 'Beden Dismorfik Bozukluğu, Biriktirme Bozukluğu, Tourette/Tik Bozuklukları'],
      medicalNeuroDrug: ['PANDAS/PANS (çocuklukta enfeksiyon ilişkili ani başlangıç şüphesi), bazal gangliyon lezyonları'],
      nonPathological: ['Günlük hayatta geçici kontrol alışkanlıkları veya batıl inançlar (sıkıntı ve zaman kaybı yaratmıyorsa)']
    },
    comparisonWithSimilar: 'Ruminasyonda kişi gerçek bir sorunu veya geçmiş hatasını analiz edip durur; OKB\'de ise istenmeyen dürtü/görüntüye karşı nötrleyici bir ritüel zorlantısı vardır.',
    evaluationProcess: 'Y-BOCS gibi ölçeklerle obsesyon/kompulsiyon içeriği, harcanan süre ve içgörü düzeyi değerlendirilir.',
    whenToSeekHelp: 'Takıntı ve tekrarlayıcı davranışlar günde 1 saatten fazla sürüyor ya da okul/iş/aile düzenini bozuyorsa ERP ve psikiyatrik destek çok etkilidir.',
    relatedSlugs: ['obsesyon-nedir', 'kompulsiyon-nedir', 'intruzif-dusunce', 'ego-distonik-dusunce', 'erp-terapisi'],
    targetDisorderKey: 'ocd',
    targetLabel: 'OKB Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE CG31 OCD Guideline']
  },
  {
    slug: 'dikkat-eksikligi',
    label: 'Dikkat eksikliği',
    medicalTerm: 'Dikkat Eksikliği / Yürütücü İşlev Güçlüğü',
    englishTerm: 'Inattention / ADHD Symptoms',
    category: 'Bellek, Dikkat & Bilişsel İşlevler',
    entryType: 'symptom',
    laySynonyms: ['odaklanamıyorum', 'her şeyi unutuyorum', 'son ana bırakıyorum', 'hiperaktivite'],
    seoTitle: 'Dikkat Eksikliği (DEHB) Nedir? Belirtileri | PSİKİYATRİ',
    seoDescription: 'Dikkat eksikliği ve hiperaktivite (DEHB) nedir? Unutkanlık, erteleme ve odaklanma sorunları.',
    shortAnswer:
      'Dikkat eksikliği; dikkati sürdürmede, ayrıntıları takip etmede, görevleri sıraya koymada ve zaman yönetiminde süreğen güçlük yaşanmasıdır. Çocukluktan beri sürüyorsa DEHB lehineyken; yeni başlamışsa depresyon, kaygı, uyku bozukluğu, tiroid/B12 eksikliği gibi pek çok durumdan kaynaklanabilir.',
    keySigns: ['İşleri sürekli son ana bırakma ve başlatmakta zorlanma', 'Eşyaları kaybetme, randevuları ve ayrıntıları unutma', 'Konuşulanları dinlerken zihnin başka yere kayması'],
    dailyLifeExamples: [
      'Bir odaya bir şey almak için girip ne alacağını unutmak veya aynı anda 5 yarım iş bırakmak',
      'Çok sevilen bir konuda saatlerce odaklanabilip (hiperfokus) rutin evrak işine 5 dakika bile oturamamak'
    ],
    clinicalFeatures: [
      'Sürdürülebilir dikkat eksikliği + çalışma belleği ve zaman körlüğü',
      'DEHB tanısı için çocukluk (12 yaş öncesi) başlangıçlı öykü esastır'
    ],
    associatedConditions: {
      psychiatric: ['DEHB (Yetişkin & Çocuk)', 'Depresyon, Yaygın Anksiyete, Bipolar, Uyku Yoksunluğu'],
      medicalNeuroDrug: ['Tiroid bozuklukları, B12/demir/D vitamini eksikliği, uyku apnesi', 'Antihistaminikler, benzodiazepinler veya madde kullanımı']
    },
    comparisonWithSimilar: 'DEHB dikkat sorunu yaşam boyu ve çoklu ortamlarda süregendir; depresyon veya tükenmişlik kaynaklı dikkat dağınıklığı ise hastalık dönemiyle başlar ve iyileşince düzelir.',
    evaluationProcess: 'Başlangıç yaşı, okul/iş geçmişi, ASRS ölçeği ve tıbbi kan taramasıyla ayırıcı tanı yapılır.',
    whenToSeekHelp: 'Dikkat ve organizasyon sorunları akademik/mesleki başarısızlığa veya kronik yetersizlik hissine yol açıyorsa klinik değerlendirme önerilir.',
    relatedSlugs: ['yurutucu-islev-bozuklugu', 'calisma-bellegi-sorunu', 'beyin-sisi', 'dikkat-daginikligi'],
    targetDisorderKey: 'adhd',
    targetLabel: 'Yetişkin DEHB Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE NG87 ADHD Guideline']
  },
  {
    slug: 'sosyal-fobi',
    label: 'Sosyal fobi',
    medicalTerm: 'Sosyal Anksiyete',
    englishTerm: 'Social Anxiety',
    category: 'Kaygı, Takıntı & Stres',
    entryType: 'syndrome',
    laySynonyms: ['kalabalıkta konuşamıyorum', 'yüzüm kızarıyor', 'rezil olma korkusu', 'çekingenlik değil korku'],
    seoTitle: 'Sosyal Fobi (Sosyal Kaygı) Nedir? | PSİKİYATRİ',
    seoDescription: 'Sosyal fobi nedir? Kalabalıkta yargılanma korkusu, yüz kızarması ve kaçınma davranışları.',
    shortAnswer:
      'Sosyal fobi (sosyal anksiyete), başkaları tarafından izleneceği, eleştirileceği ya da küçük düşeceği korkusuyla sosyal ortamlardan, konuşmaktan veya kalabalıkta yemek-imza atmak gibi eylemlerden yoğun kaygı duyma halidir.',
    keySigns: ['Topluluk önünde yüz kızarması, ellerin veya sesin titremesi', 'Toplantı, telefon görüşmesi ve davetlerden kaçınma', 'Yanlış bir şey söyleme korkusuyla suskun kalma'],
    dailyLifeExamples: [
      'Toplantıda söz almamak için bildiği soruya bile sessiz kalmak, sonra saatlerce pişman olmak',
      'İnsanların içinde elinin titrediğini fark etmesinler diye çay bardağını tutmaktan kaçınmak'
    ],
    clinicalFeatures: [
      'Olumsuz değerlendirilme korkusu ve güvenlik davranışları (göz temasından kaçma, önceden cümle ezberleme)',
      'Sıkça "olay sonrası geviş getirme" (post-event processing) eşlik eder'
    ],
    associatedConditions: {
      psychiatric: ['Sosyal Anksiyete Bozukluğu', 'Çekingen Kişilik Bozukluğu, Panik/Agorafobi, Depresyon'],
      medicalNeuroDrug: ['Esansiyel tremor veya hipertiroidi (titreme ve kızarma kaygısını artırabilir)'],
      nonPathological: ['Doğal utangaçlık veya yeni ortama alışma çekingenliği (işlevselliği bozmuyorsa)']
    },
    comparisonWithSimilar: 'Agorafobide korkulan şey yardım alamamaktır ("kalabalıkta panik olursam çıkamam"); sosyal fobide ise korkulan şey başkalarının gözü önünde rezil olmaktır.',
    evaluationProcess: 'Korkulan sosyal durumlar, güvenlik davranışları ve performans vs yaygın alt tipi değerlendirilir.',
    whenToSeekHelp: 'Eğitim, iş veya sosyal ilişkiler sırf yargılanma korkusuyla kısıtlanıyorsa BDT ve uygun tıbbi yaklaşımla yüksek yanıt alınır.',
    relatedSlugs: ['kacinma-davranisi', 'beklenti-anksiyetesi', 'agorafobi-nedir'],
    targetDisorderKey: 'social_anxiety',
    targetLabel: 'Sosyal Kaygı Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE CG159 Social Anxiety Disorder']
  },
  {
    slug: 'tukenmislik',
    label: 'Tükenmişlik',
    medicalTerm: 'Tükenmişlik Sendromu (Burnout)',
    englishTerm: 'Burnout',
    category: 'Uyku, Enerji & Biyolojik Ritim',
    entryType: 'syndrome',
    laySynonyms: ['işten soğuma', 'hiç enerjim kalmadı', 'mesleki tükenme', 'duygusal bitkinlik'],
    seoTitle: 'Tükenmişlik Sendromu (Burnout) Nedir? | PSİKİYATRİ',
    seoDescription: 'Tükenmişlik sendromu nedir? Kronik iş stresi, duygusal bitkinlik ve yabancılaşma belirtileri.',
    shortAnswer:
      'Tükenmişlik (burnout), ICD-11\'de baş edilemeyen kronik iş yeri stresine bağlı mesleki bir fenomen olarak tanımlanır; derin enerji tükenmesi, işe karşı zihinsel uzaklaşma/sinisizm ve mesleki yeterlilik azalması ile gider. Tatille tek başına düzelmez ve sıklıkla klinik depresyonla karışır.',
    keySigns: ['İşe ve sorumluluklara karşı duygusal kopuş (duyarsızlaşma)', 'Tahammülsüzlük ve performans düşüşü', 'Kronik yorgunluk ve dinlenemeyen uyku'],
    dailyLifeExamples: [
      'Pazar akşamı başlayan yoğun mide ağrısı ve işe dönme düşüncesiyle gelen nefes darlığı',
      'İzin dönüşü daha ilk günün öğleninde eski bitkinliğin geri gelmesi'
    ],
    clinicalFeatures: [
      'Maslach 3 boyutu: Duygusal tükenme, duyarsızlaşma (sinizm) ve düşük kişisel başarı hissi',
      'ICD-11\'e göre bağımsız bir ruhsal hastalık tanısı değil mesleki fenomendir; ancak depresyon veya uyum bozukluğu gelişip gelişmediği mutlaka araştırılır'
    ],
    associatedConditions: {
      psychiatric: ['Majör Depresif Bozukluk', 'Uyum Bozukluğu, Yaygın Anksiyete'],
      medicalNeuroDrug: ['Demir/B12/D vitamini eksikliği, hipotiroidi, uyku apnesi, kronik yorgunluk sendromu']
    },
    comparisonWithSimilar: 'Depresyon hayatın tüm alanlarını (aile, hobiler, özdeğer) kapsar; saf tükenmişlikte ise kişi iş dışı ortamlarda kısmen canlanabilir, ancak kronikleşirse gerçek depresyona dönüşebilir.',
    evaluationProcess: 'Depresyon, kaygı, tiroid/anemi taraması ve iş yükü-sınır dinamikleri birlikte değerlendirilir.',
    whenToSeekHelp: 'Dinlenmeye rağmen geçmeyen bitkinlik, uyku bozukluğu ve hayattan kopma başladıysa uzman desteği alınmalıdır.',
    relatedSlugs: ['mental-yorgunluk', 'depresyon-nedir', 'beyin-sisi'],
    targetDisorderKey: 'burnout',
    targetLabel: 'Tükenmişlik Rehberi',
    references: ['WHO ICD-11 Burn-out (QD85)', 'Maslach & Leiter']
  },
  {
    slug: 'travma-tssb',
    label: 'Travma (TSSB)',
    medicalTerm: 'Travma Sonrası Stres Tepkisi',
    englishTerm: 'PTSD / Trauma Response',
    category: 'Kaygı, Takıntı & Stres',
    entryType: 'syndrome',
    laySynonyms: ['kaza sonrası kabuslar', 'olay gözümün önünden gitmiyor', 'irkilme', 'travma tepkisi'],
    seoTitle: 'Travma Sonrası Stres (TSSB) Nedir? | PSİKİYATRİ',
    seoDescription: 'Travma sonrası stres bozukluğu nedir? Kabuslar, flashback ve aşırı irkilme tepkileri.',
    shortAnswer:
      'Travma sonrası stres tepkisi; ağır bir kaza, şiddet, deprem/afet veya ölüm tehdidi sonrası sinir sisteminin tehlikeyi atlatamayıp olayı kabuslar ve canlı sahnelerle (flashback) yeniden yaşaması, hatırlatıcılardan kaçınması ve sürekli tetikte kalmasıdır.',
    keySigns: ['Olayı şu an yeniden yaşıyormuş gibi hissetme (flashback)', 'Kabuslar ve en küçük seste aşırı irkilme (hipervijilans)', 'Travmayı hatırlatan yer, konuşma ve kişilerden kaçınma'],
    dailyLifeExamples: [
      'Ani bir kapı çarpması veya fren sesiyle o an kaza anına dönmüş gibi kaskatı kesilmek',
      'Bütün gece kapıların kilidini ve sesleri dinleyerek uyuyamamak'
    ],
    clinicalFeatures: [
      '4 belirti kümesi: Yeniden yaşantılama, kaçınma, biliş-duygudurumda olumsuz değişim ve aşırı uyarılmışlık',
      'İlk 1 ayda Akut Stres Bozukluğu, 1 aydan uzun sürdüğünde TSSB açısından değerlendirilir'
    ],
    associatedConditions: {
      psychiatric: ['TSSB & Kompleks TSSB', 'Akut Stres Bozukluğu, Depresyon, Dissosiyatif Bozukluklar, Madde Kullanımı'],
      medicalNeuroDrug: ['Kafa travması / sarsıntı sonrası semptomlar (post-konküzyon)']
    },
    comparisonWithSimilar: 'Basit stres tepkisi günler içinde azalır; TSSB\'de ise sinir sistemi aylar geçmesine rağmen alarm konumunda takılı kalır ve bellek travmayı "geçmiş" olarak dosyalayamaz.',
    evaluationProcess: 'Travma öyküsü kişiyi yeniden travmatize etmeden, güvenli bir tempoda ele alınır; uyku, dissosiyasyon ve intihar riski taranır.',
    whenToSeekHelp: 'Olaydan 1 ay geçmesine rağmen kabuslar, irkilme ve kaçınma devam ediyorsa EMDR veya travma odaklı BDT oldukça etkilidir.',
    relatedSlugs: ['flashback-nedir', 'hipervijilans-nedir', 'emosyonel-uyusma', 'emdr-nedir'],
    targetDisorderKey: 'ptsd',
    targetLabel: 'Travma (TSSB) Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE NG116 PTSD Guideline']
  },
  {
    slug: 'anhedoni-nedir',
    label: 'Anhedoni nedir?',
    medicalTerm: 'Anhedoni (Haz Yitimi)',
    englishTerm: 'Anhedonia',
    category: 'Duygudurum & Affekt',
    entryType: 'symptom',
    laySynonyms: ['Hiçbir şeyden zevk alamıyorum', 'keyif alamama', 'isteksizlik', 'hiçbir şey heyecan vermiyor'],
    seoTitle: 'Anhedoni (Keyif Alamama) Nedir? Neden Olur? | PSİKİYATRİ',
    seoDescription: 'Anhedoni nedir? Eskiden sevilen aktivitelere karşı ilgi ve haz kaybı neden görülür?',
    shortAnswer:
      'Anhedoni, kişinin daha önce keyif aldığı yemek, müzik, sohbet, hobi veya başarılardan artık hiçbir haz ve heyecan duyamamasıdır. Beynin ödül (mezolimbik dopamin) devresindeki işlev azalmasını yansıtır; yalnızca depresyonda değil şizofreni negatif belirtilerinde, tükenmişlikte ve bazı tıbbi durumlarda da görülür.',
    keySigns: ['Sevilen müzik, yemek veya sohbetlere karşı tam hissizlik', 'Hiçbir aktiviteye heves duymama (beklenti hazzı kaybı)', 'Duygusal olarak donuk veya boş hissetme'],
    dailyLifeExamples: [
      'En sevdiği yemeğin tadının "karton gibi" gelmesi',
      'Çocuğunun başarısı veya iyi bir haber karşısında bile sevinemeyip buna suçluluk duymak'
    ],
    clinicalFeatures: [
      'İki alt bileşeni vardır: Beklenti anhedonisi ("yapmaya değer görmeme") ve tüketim anhedonisi ("yapsa da keyif alamama")',
      'Depresyon tanısının iki temel çekirdek ölçütünden biridir'
    ],
    associatedConditions: {
      psychiatric: ['Majör Depresif Bozukluk', 'Şizofreni (negatif belirti)', 'TSSB, Bağımlılık (özellikle uyarıcı/alkol yoksunluğu)'],
      medicalNeuroDrug: ['Parkinson hastalığı, hipotiroidi, kronik inflamasyon', 'Bazı SSRI\'lara bağlı emosyonel küntleşme veya antipsikotik D2 blokajı']
    },
    comparisonWithSimilar: 'Apatide genel bir ilgisizlik ve motivasyon yokluğu varken; anhedonide kişi keyif almak ister ama ödül sisteminin kapısı kapalı gibi haz alamaz. Duygulanım küntleşmesinde ise hem üzüntü hem sevinç kısılır.',
    evaluationProcess: 'Depresyon taraması yanında kullanılan ilaçlar (özellikle SSRI/antipsikotik), uyku apnesi ve madde kullanımı sorgulanır.',
    whenToSeekHelp: 'Keyif alamama hali 2 haftadan uzun sürüyorsa uzman değerlendirmesi ve hedefe yönelik tedavi planı gerekir.',
    relatedSlugs: ['apati-nedir', 'avolisyon-nedir', 'duygulanmada-kuntlesme', 'depresyon-nedir'],
    targetDisorderKey: 'depression',
    targetLabel: 'Depresyon Rehberi',
    references: ['DSM-5-TR (APA)', 'Sims\' Symptoms in the Mind']
  },
  {
    slug: 'deliryum-nedir',
    label: 'Deliryum nedir?',
    medicalTerm: 'Deliryum (Akut Konfüzyonel Durum)',
    englishTerm: 'Delirium',
    category: 'Nöropsikiyatri & Tıbbi Ayrım',
    entryType: 'syndrome',
    laySynonyms: ['ani şaşkınlık', 'nerede olduğunu bilmeme', 'yaşlıda ani kafa karışıklığı', 'gece hayal görme'],
    seoTitle: 'Deliryum Nedir? Belirtileri ve Aciliyeti | PSİKİYATRİ',
    seoDescription: 'Deliryum nedir? Özellikle yaşlılarda ani başlayan bilinç bulanıklığı, yer-zaman şaşkınlığı ve halüsinasyon.',
    shortAnswer:
      'Deliryum; saatler veya günler içinde aniden gelişen bilinç bulanıklığı, dikkat dağınıklığı, yer-zaman-kişi şaşkınlığı ve bazen görsel hayallerle giden TIBBİ BİR ACİL DURUMDUR. Primer bir akıl hastalığı değil; enfeksiyon, ilaç etkileşimi, sıvı-elektrolit bozukluğu veya organ yetmezliği gibi altta yatan fiziksel bir sorunun beyindeki alarm sinyalidir.',
    keySigns: ['Saatler–günler içinde aniden başlayan şaşkınlık ve tanıyamama', 'Geceleri artan huzursuzluk veya aşırı uyuklama (hipoaktif deliryum!)', 'Gün içinde dalgalanan bilinç ve dikkat düzeyi'],
    dailyLifeExamples: [
      'Düne kadar tamamen normal olan yaşlı bir hastanın idrar yolu enfeksiyonu sonrası gece evi hastane sanıp çıkmaya çalışması',
      'Ameliyat sonrası yakınlarının isimlerini karıştırıp tavanda böcekler gördüğünü söylemesi'
    ],
    clinicalFeatures: [
      'Çekirdek bulgu: Dikkat ve farkındalık bozukluğu + gün içi dalgalanma',
      'Hiperaktif (ajitasyon), hipoaktif (sessiz uyuşukluk — sık gözden kaçar!) veya karma tipte olabilir'
    ],
    associatedConditions: {
      psychiatric: ['Demans üzerine binen deliryum sık görülür'],
      medicalNeuroDrug: ['İdrar/akciğer enfeksiyonu, sepsis, hiponatremi, hipoksi, idrar retansiyonu, kabızlık', 'Antikolinerjikler, benzodiazepinler, opioidler, alkol/sedatif yoksunluğu']
    },
    comparisonWithSimilar: 'Demans aylar-yıllar içinde yavaş ilerler ve bilinç açıktır; deliryum ise saatler-günler içinde ani başlar, dikkat ağır bozuktur ve altta yatan tıbbi neden tedavi edilirse geri döner.',
    evaluationProcess: 'Acil serviste vital bulgular, oksijen düzeyi, enfeksiyon taraması, elektrolitler, böbrek/karaciğer testleri ve ilaç listesi derhal incelenir.',
    whenToSeekHelp: 'Bir kişide saatler ya da günler içinde ani kafa karışıklığı, dalgalı uyuklama veya hayal görme başladıysa beklemeden acil servise başvurulmalıdır.',
    emergencySigns: ['Ani başlayan her türlü bilinç bulanıklığı, yer-zaman şaşkınlığı ve yüksek ateş/nefes darlığı — DERHAL 112 / Acil Servis!'],
    relatedSlugs: ['psikoz-nedir', 'halusinasyon-nedir', 'demans-davranissal-belirti', 'organik-beyin-sendromu'],
    targetDisorderKey: 'dementia',
    targetLabel: 'Demans & Bilişsel Rehber',
    references: ['NICE CG103 Delirium Guideline', 'DSM-5-TR (APA)']
  },
  {
    slug: 'katatoni-nedir',
    label: 'Katatoni nedir?',
    medicalTerm: 'Katatonik Sendrom',
    englishTerm: 'Catatonia',
    category: 'Psikomotor & Katatonik Belirtiler',
    entryType: 'syndrome',
    laySynonyms: ['donup kalma', 'kaskatı kesilme', 'konuşmama ve yememe', 'heykel gibi durma'],
    seoTitle: 'Katatoni Nedir? Belirtileri ve Acil Müdahale | PSİKİYATRİ',
    seoDescription: 'Katatoni nedir? Donup kalma, konuşmama, tepkisizlik veya amaçsız aşırı hareketlilik tablosu.',
    shortAnswer:
      'Katatoni, kişinin tamamen hareketsiz ve tepkisiz kalabildiği (konuşmama, yememe, aynı pozisyonda donup kalma) ya da tam tersine amaçsız aşırı hareketlilik gösterdiği ciddi bir nöropsikiyatrik hareket-irade sendromudur. Sanılanın aksine şizofreniden çok duygudurum bozukluklarında ve tıbbi hastalıklarda görülür; malign formu hayati tehlike taşır.',
    keySigns: ['Saatlerce kıpırdamadan tek pozisyonda durma (stupor / postür)', 'Sorulara hiç yanıt vermeme (mutizm) ve yemeyi-içmeyi reddetme', 'Başkasının söz veya hareketlerini tekrarlama (ekolali / ekopraksi)'],
    dailyLifeExamples: [
      'Ağır depresyondaki bir hastanın yatağında gözleri açık olduğu halde hiç konuşmaması ve lokmayı yutmadan ağzında tutması',
      'Kolu muayene için kaldırıldığında indirmeden öylece tutması (balmumu esnekliği)'
    ],
    clinicalFeatures: [
      'DSM-5-TR\'ye göre 12 belirtiden en az 3\'ü: Stupor, katalepsi, balmumu esnekliği, mutizm, negativizm, postür alma, manyerizm, stereotipi, ajitasyon, yüz buruşturma, ekolali, ekopraksi',
      'Malign katatonide ateş, taşikardi ve kan basıncı dalgalanması eklenir — tıbbi acildir'
    ],
    associatedConditions: {
      psychiatric: ['Bipolar Mani / Depresyon (en sık nedenlerden)', 'Majör Depresif Bozukluk, Şizofreni, Otizm'],
      medicalNeuroDrug: ['Anti-NMDAR ve otoimmün ensefalitler, inme, epilepsi', 'Klozapin veya benzodiazepin ani kesilmesi, antipsikotik maruziyeti (NMS örtüşmesi)']
    },
    comparisonWithSimilar: 'Kişi bilinci kapalı komada değildir (gözler etrafı izleyebilir); ilk sıra akut tedavide benzodiazepinlere (lorazepam testi) ve dirençli/malign olgularda EKT\'ye çarpıcı yanıt verir.',
    evaluationProcess: 'Bush-Francis Katatoni Ölçeği, ateş/nabız/tansiyon takibi, CK düzeyi ve otoimmün/nörolojik dışlama acilen yapılır.',
    whenToSeekHelp: 'Bir kişi günlerdir konuşmuyor, tepki vermiyor, donup kalıyor ve sıvı/besin almıyorsa acil tıbbi yardım gerekir.',
    emergencySigns: ['Ateş, hızlı nabız, aşırı kas sertliği veya günlerce su-yemek içememe varsa ACİL SERVİS / 112!'],
    relatedSlugs: ['stupor-nedir', 'mutizm-nedir', 'balmumu-esnekligi', 'noroleptik-malign-sendrom'],
    targetDisorderKey: 'schizophrenia',
    targetLabel: 'Şizofreni & Psikoz Rehberi',
    references: ['DSM-5-TR (APA)', 'Fink & Taylor: Catatonia', 'BAP Catatonia Consensus Guideline (2023)']
  },
  {
    slug: 'dissosiyasyon-nedir',
    label: 'Dissosiyasyon',
    medicalTerm: 'Dissosiyasyon (Çözülme)',
    englishTerm: 'Dissociation',
    category: 'Dissosiyasyon & Benlik',
    entryType: 'phenomenon',
    laySynonyms: ['kopma hissi', 'kendine yabancılaşma', 'zaman atlaması', 'rüyada gibi hissetme'],
    seoTitle: 'Dissosiyasyon (Çözülme) Nedir? Kendine Yabancılaşma | PSİKİYATRİ',
    seoDescription: 'Dissosiyasyon nedir? Kendini dışarıdan izliyormuş hissi, gerçeklikten kopma ve bellek boşlukları.',
    shortAnswer:
      'Dissosiyasyon, yoğun stres, panik veya travma karşısında beynin ruhsal bütünlüğü korumak için algı, bellek, bilinç veya kimlik bağlantısını geçici olarak gevşetmesidir. Kişi kendini bedenine dışarıdan bakıyormuş ya da sisli bir rüyadaymış gibi hissedebilir.',
    keySigns: ['Kendini dışarıdan izliyormuş hissi (depersonalizasyon)', 'Çevrenin gerçek değilmiş ya da cam arkasındaymış gibi görünmesi (derealizasyon)', 'Zaman atlamaları ve kısa süreli unutma boşlukları'],
    dailyLifeExamples: [
      'Ağır bir kayıp haberi aldıktan sonra sanki olay başkasının başına geliyormuş gibi hiçbir şey hissedememek',
      'Sıkıntılı bir anın ortasında etraftaki seslerin boğuklaşıp uzaklaşması'
    ],
    clinicalFeatures: [
      'Hafif gündelik dalıp gitmeden (otoyol hipnozu) patolojik amnezi ve kimlik bölünmesine kadar uzanan bir spektrumdur',
      'Genellikle geçmiş travma veya yoğun anksiyete karşısında otomatik bir tampon işlevi görür'
    ],
    associatedConditions: {
      psychiatric: ['Depersonalizasyon/Derealizasyon Bozukluğu, Dissosiyatif Amnezi, DKB', 'TSSB, Panik Bozukluk, Borderline Kişilik Bozukluğu, Ağır Depresyon'],
      medicalNeuroDrug: ['Temporal lob epilepsisi, migren aurası, şiddetli uyku yoksunluğu', 'Kannabis, ketamin, halüsinojen kullanımı'],
      nonPathological: ['Aşırı yorgunlukta kısa süreli dalıp gitme (otoyol hipnozu)']
    },
    comparisonWithSimilar: 'Psikozda kişi gerçeklik testini yitirir ("gerçekten öldüm/robotum" der); dissosiyasyonda ise "sanki gerçek değilmiş gibi geliyor ama öyle olmadığını biliyorum" şeklinde içgörü korunur.',
    evaluationProcess: 'Travma öyküsü, panik/anksiyete eşlikleri, madde/uyku durumu ve gerekirse epilepsi ayırıcı tanısı (EEG) değerlendirilir.',
    whenToSeekHelp: 'Bu kopma hissi günlerce sürüp iş, araç kullanımı veya ilişkileri aksatıyorsa psikiyatrik değerlendirme alınmalıdır.',
    relatedSlugs: ['depersonalizasyon-nedir', 'derealizasyon-nedir', 'dissosiyatif-amnezi', 'emosyonel-uyusma'],
    targetDisorderKey: 'dissociative',
    targetLabel: 'Dissosiyatif Bozukluklar',
    references: ['DSM-5-TR (APA)', 'ISSTD Treatment Guidelines']
  },
  {
    slug: 'hastalik-kaygisi',
    label: 'Hastalık kaygısı',
    medicalTerm: 'Hastalık Kaygısı (Hipokondriazis)',
    englishTerm: 'Illness Anxiety / Health Anxiety',
    category: 'Kaygı, Takıntı & Stres',
    entryType: 'syndrome',
    laySynonyms: ['hastalık hastalığı', 'kanser olacağım korkusu', 'tahliller temiz ama ikna olamıyorum', 'beden dinleme'],
    seoTitle: 'Hastalık Kaygısı (Hipokondriazis) Nedir? | PSİKİYATRİ',
    seoDescription: 'Hastalık kaygısı nedir? Tüm tetkikler temiz çıkmasına rağmen ciddi hastalık korkusu.',
    shortAnswer:
      'Hastalık kaygısı (hipokondriazis), doktor muayeneleri ve kan-görüntüleme sonuçları normal çıkmasına rağmen kişinin ciddi ya da ölümcül bir hastalığa yakalandığına veya yakalanacağına dair yoğun, dinmeyen bir korku taşımasıdır.',
    keySigns: ['Bedendeki en küçük ağrı veya seğirmeyi ölümcül hastalığa yorma', 'Sık sık doktor değiştirme ve internetten belirti araştırma (siberkondri)', 'Normal tahlil sonuçlarının yalnızca çok kısa süreli rahatlatması'],
    dailyLifeExamples: [
      'Göz seğirmesini ALS ya da baş ağrısını beyin tümörü olarak yorumlayıp gece acile gitmek',
      'Günde defalarca nabzını, lenf bezlerini veya benlerini kontrol etmek'
    ],
    clinicalFeatures: [
      'Bakım arama tipi (sık hastane-tetkik) veya bakım kaçınma tipi (kötü haber almaktan korkup doktora gidememe) şeklinde olabilir',
      'İnternetten kontrol arama davranışı kısa vadede rahatlatıp uzun vadede kaygıyı besler'
    ],
    associatedConditions: {
      psychiatric: ['Hastalık Kaygısı Bozukluğu', 'Bedensel Belirti Bozukluğu, OKB, Panik Bozukluk'],
      medicalNeuroDrug: ['Gerçek ancak henüz tanı konmamış bedensel hastalıklar her zaman başlangıçta temel tıbbi muayeneyle değerlendirilmelidir']
    },
    comparisonWithSimilar: 'Somatik sanrıda kişi "organlarım çürüdü" diye sarsılmaz biçimde inanır; hastalık kaygısında ise "ya kötü bir şey varsa" korkusu ve belirsizliğe tahammülsüzlük ön plandadır.',
    evaluationProcess: 'Önce hekimle gereksiz tekrarları önleyen tutarlı bir tıbbi temel kontrol yapılır; ardından sağlık kaygısına odaklı BDT planlanır.',
    whenToSeekHelp: 'Normal sonuçlara rağmen internet aramaları ve hastalık korkusu günlük yaşamı kaplıyorsa psikiyatrik destek çok yararlıdır.',
    relatedSlugs: ['guvence-arama', 'felaketlestirme', 'anksiyete-nedir', 'somatik-sanri'],
    targetDisorderKey: 'somatization',
    targetLabel: 'Hastalık Kaygısı Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE Health Anxiety Guidance']
  },
  {
    slug: 'yeme-bozuklugu',
    label: 'Yeme bozukluğu',
    medicalTerm: 'Yeme Bozukluğu Belirtileri',
    englishTerm: 'Eating Disorder Symptoms',
    category: 'Uyku, Enerji & Biyolojik Ritim',
    entryType: 'syndrome',
    laySynonyms: ['yemekten korkma', 'gizli tıkınırcasına yeme', 'yemek sonrası kusma', 'kilo takıntısı'],
    seoTitle: 'Yeme Bozuklukları Nedir? Anoreksiya ve Bulimiya | PSİKİYATRİ',
    seoDescription: 'Yeme bozukluğu nedir? Aşırı kilo verme takıntısı, tıkınırcasına yeme ve çıkarma davranışları.',
    shortAnswer:
      'Yeme bozuklukları; kilo, beden algısı ve yeme kontrolü üzerinde yoğun zihinsel meşguliyetle giden ciddi tıbbi-psikiyatrik tablolardır. Ağır beslenme kısıtlaması (anoreksiya), kontrolsüz tıkınırcasına yeme sonrası kusma/telafi (bulimiya) ya da telafisiz tıkınırcasına yeme ataklarını kapsar.',
    keySigns: ['Aşırı zayıflığa rağmen kendini kilolu algılama veya tartı fobisi', 'Gizli tıkınırcasına yeme nöbetleri ve yoğun suçluluk', 'Yemek sonrası kusma, aşırı egzersiz veya müshil kullanımı'],
    dailyLifeExamples: [
      'Aile sofrasında yemiş gibi görünüp yemeği saklamak veya saatlerce kalori hesaplamak',
      'Stresli bir akşamda kısa sürede aşırı miktarda yemek yiyip ardından pişmanlıkla banyoya gitmek'
    ],
    clinicalFeatures: [
      'Elektrolit bozuklukları (hipokalemi), bradikardi, amenore ve kemik erimesi gibi ciddi tıbbi komplikasyon riskleri taşır'
    ],
    associatedConditions: {
      psychiatric: ['Anoreksiya Nervoza, Bulimiya Nervoza, Tıkınırcasına Yeme Bozukluğu, ARFID', 'Depresyon, OKB, Borderline Kişilik Özellikleri'],
      medicalNeuroDrug: ['Endokrin/GI hastalıklar (çölyak, hipertiroidi, inflamatuvar bağırsak hastalığı) dışlanmalıdır']
    },
    comparisonWithSimilar: 'Basit diyetten farkı; yeme ve kilo kontrolünün tüm özdeğeri ele geçirmesi ve fiziksel sağlığı tehdit eden kısıtlama/çıkarma döngüsüne girmesidir.',
    evaluationProcess: 'VKİ, tansiyon/nabız, EKG, elektrolitler (K, Mg, P) ve psikiyatrik değerlendirme birlikte yürütülür.',
    whenToSeekHelp: 'Hızlı kilo kaybı, adet kesilmesi, bayılma veya tekrarlayan kusma atakları varsa gecikmeden uzman yardımı alınmalıdır.',
    emergencySigns: ['Aşırı düşük vücut ağırlığı, bayılma, çarpıntı/göğüs ağrısı, kanlı kusma — acil tıbbi değerlendirme / 112'],
    relatedSlugs: ['istah-kilo-degisimi', 'kompulsivite-nedir', 'takinti-okb'],
    targetDisorderKey: 'eating_disorders',
    targetLabel: 'Yeme Bozuklukları Rehberi',
    references: ['DSM-5-TR (APA)', 'NICE NG69 Eating Disorders']
  },
  {
    slug: 'bagimlilik',
    label: 'Bağımlılık',
    medicalTerm: 'Madde / Davranışsal Bağımlılık',
    englishTerm: 'Addiction / Substance Use Disorder',
    category: 'Psikofarmakoloji, Seyir & Yan Etki',
    entryType: 'syndrome',
    laySynonyms: ['bırakamıyorum', 'aşerme', 'alkol madde bağımlılığı', 'kumar bağımlılığı'],
    seoTitle: 'Bağımlılık Nedir? Alkol, Madde ve Davranışsal | PSİKİYATRİ',
    seoDescription: 'Bağımlılık nedir? Kontrol kaybı, tolerans gelişimi, yoksunluk belirtileri ve tedavi.',
    shortAnswer:
      'Bağımlılık, kişinin zararlı fiziksel, ruhsal veya sosyal sonuçlarını görmesine rağmen alkol, madde veya kumar gibi davranışlar üzerinde kontrolünü kaybettiği, beynin ödül ve dürtü kontrol devrelerini etkileyen kronik ancak tedavi edilebilir bir hastalıktır.',
    keySigns: ['Bırakmayı veya azaltmayı istemesine rağmen sürdürme', 'Aynı etki için dozu artırma (tolerans)', 'Bırakıldığında titreme, terleme, uykusuzluk veya yoğun aşerme (yoksunluk)'],
    dailyLifeExamples: [
      'Sadece 1–2 kadeh diye başlayıp kendini durduramamak',
      'Borç ve aile çatışmalarına rağmen kumar/madde döngüsünü kesememek'
    ],
    clinicalFeatures: [
      '4 temel eksen: Kontrol kaybı, sosyal bozulma, riskli kullanım ve farmakolojik kriterler (tolerans + yoksunluk)'
    ],
    associatedConditions: {
      psychiatric: ['Alkol/Madde Kullanım Bozuklukları, Kumar Bozukluğu', 'Eşlik eden Depresyon, DEHB, TSSB, Bipolar Bozukluk ("ikili tanı")'],
      medicalNeuroDrug: ['Alkol veya benzodiazepin yoksunluğu nöbet ve deliryum tremens riski taşır — tıbbi gözetimsiz ani kesilmemelidir!']
    },
    comparisonWithSimilar: 'Sadece fiziksel bağımlılıkta (ör. kan basıncı ilacı veya SSRI) tolerans/kesilme olabilir ama aşerme ve zararlı kontrol kaybı yoktur; bağımlılıkta ise zorlantılı arayış ve kontrol kaybı esastır.',
    evaluationProcess: 'Kullanılan madde miktarı, yoksunluk riski, karaciğer/metabolik testler ve eşlik eden psikiyatrik tanılar taranır.',
    whenToSeekHelp: 'Bırakma girişimleri başarısız oluyorsa AMATEM/psikiyatri klinikleri veya 115 YEDAM danışma hattı üzerinden destek alınabilir.',
    emergencySigns: ['Alkol/madde kesilince titreme, halüsinasyon, nöbet veya aşırı doz solunum yavaşlaması — DERHAL 112!'],
    relatedSlugs: ['tolerans-vs-bagimlilik', 'kesilme-sendromu', 'durtusellik-nedir'],
    targetDisorderKey: 'addiction',
    targetLabel: 'Bağımlılık Rehberi',
    references: ['DSM-5-TR (APA)', 'ASAM Addiction Criteria']
  },
  {
    slug: 'uzamis-yas',
    label: 'Uzamış yas',
    medicalTerm: 'Uzamış Yas Bozukluğu',
    englishTerm: 'Prolonged Grief Disorder',
    category: 'Duygudurum & Affekt',
    entryType: 'syndrome',
    laySynonyms: ['kayıp acısı hiç dinmiyor', 'yas sürecinden çıkamama', 'komplike yas'],
    seoTitle: 'Uzamış (Komplike) Yas Nedir? | PSİKİYATRİ',
    seoDescription: 'Uzamış yas nedir? Sevilen birinin kaybı sonrası aylarca dinmeyen derin acı ve işlev kaybı.',
    shortAnswer:
      'Uzamış (komplike) yas, sevilen bir kişinin kaybının üzerinden uzun zaman geçmesine (yetişkinlerde genellikle en az 6–12 ay) rağmen yoğun özlem, inanamama, duygusal acı ve yaşama yeniden bağlanamama halinin ilk günkü şiddette saplanıp kalmasıdır.',
    keySigns: ['Aylar geçmesine rağmen şiddetli özlem ve acının hiç hafiflememesi', 'Günlük yaşama, işe ve ilişkilere dönememe', 'Kayıp sonrası kimliğin bir parçasını yitirmiş ve hayatın tamamen durmuş hissi'],
    dailyLifeExamples: [
      'Kaybın üzerinden bir yılı aşkın süre geçmesine rağmen kişinin odasını veya eşyalarını olduğu gibi tutmak zorunda hissetmek',
      'İyi bir an yaşandığında ölen kişiye ihanet ediyormuş gibi ağır suçluluk hissetmek'
    ],
    clinicalFeatures: [
      'Normal yas dalgalıdır ve zamanla acının arasına nefes alan anlar girer; uzamış yasta yas dondurulmuş gibidir'
    ],
    associatedConditions: {
      psychiatric: ['Uzamış Yas Bozukluğu (DSM-5-TR / ICD-11)', 'Majör Depresif Bozukluk, TSSB (özellikle travmatik/ani kayıplarda)'],
      medicalNeuroDrug: ['Yoğun stres kaynaklı uyku ve bağışıklık bozulması'],
      nonPathological: ['Kültürel ve dini geleneklere uygun normal yas süreci']
    },
    comparisonWithSimilar: 'Depresyonda genel değersizlik ve her şeye karşı ilgisizlik varken; uzamış yasta acı ve özlemin odak noktası doğrudan kaybedilen kişidir.',
    evaluationProcess: 'Kaybın şekli, geçen süre, eşlik eden depresyon/travma ve güvenlik riski değerlendirilir.',
    whenToSeekHelp: 'Yas süreci aylardır aynı şiddette kilitlenmişse ve hayata dönüşü engelliyorsa yas odaklı psikoterapi büyük rahatlama sağlar.',
    relatedSlugs: ['depresyon-nedir', 'travma-tssb', 'anhedoni-nedir'],
    targetDisorderKey: 'grief',
    targetLabel: 'Komplike Yas Rehberi',
    references: ['DSM-5-TR (APA)', 'WHO ICD-11 Prolonged Grief Disorder']
  },
  {
    slug: 'intihar-dusuncesi',
    label: 'İntihar düşüncesi',
    medicalTerm: 'Suisidal İdeasyon (İntihar Düşüncesi)',
    englishTerm: 'Suicidal Ideation',
    category: 'Duygudurum & Affekt',
    entryType: 'symptom',
    laySynonyms: ['yaşamak istemiyorum', 'keşke uyumasam uyanmasam', 'kendime zarar verme düşüncesi', 'intihar krizi'],
    seoTitle: 'İntihar Düşüncesi ve Kriz Durumunda Ne Yapılmalı? | PSİKİYATRİ',
    seoDescription: 'Kendine zarar verme veya intihar düşüncesi acil destek hatları ve ailelerin yapması gerekenler.',
    shortAnswer:
      'Ölüm arzusu, yaşamaya devam etmenin anlamsız görünmesi veya kendine zarar verme düşünceleri her zaman ciddiye alınması gereken bir acil kriz sinyalidir. Kişi yalnız bırakılmamalı; derhal 112 Acil Çağrı veya en yakın hastane acil servisine başvurulmalıdır.',
    keySigns: ['"Keşke uyumasam / yok olsam" ya da vedalaşma ifadeleri', 'Aşırı umutsuzluk, yük olma düşüncesi ve değerli eşyaları dağıtma', 'Aktif plan veya hazırlık varsa saniyeler bile önemlidir — derhal acil destek'],
    dailyLifeExamples: [
      '"Bensiz daha rahat edersiniz" gibi ifadeler kurmak veya sosyal çevreden aniden tamamen çekilmek',
      'İlaç biriktirme veya vedalaşma mesajları gönderme'
    ],
    clinicalFeatures: [
      'Pasif ölüm düşüncesinden ("ölmeyi dilemek") aktif plan ve niyete kadar derecelenir; ikincisi acil tıbbi müdahale gerektirir',
      'Kriz anları geçici olabilir; güvenli ortam ve hızlı tıbbi destek hayat kurtarır'
    ],
    associatedConditions: {
      psychiatric: ['Ağır Depresyon, Bipolar Karma/Depresif Dönem, Şizofreni/Psikoz, Borderline Kriz, Madde Kullanımı'],
      medicalNeuroDrug: ['Şiddetli kronik ağrı, uyku yoksunluğu, bazı ilaç başlangıç dönemleri veya akatizi']
    },
    comparisonWithSimilar: 'Zihne istenmeden gelip kişiyi korkutan zarar verme obsesyonları (OKB — ego-distonik) ile gerçekten ölmeyi arzulama düşüncesi mutlaka uzman tarafından ayrılmalıdır.',
    evaluationProcess: 'SAFE-T / Columbia C-SSRS gibi yapılandırılmış güvenlik değerlendirmesi ve yakınların katılımıyla güvenli planlama yapılır.',
    whenToSeekHelp: 'Bu düşünceler akla geldiği an yalnız kalınmamalı, bir yakına haber verilmeli ve profesyonel yardım alınmalıdır.',
    emergencySigns: ['Her türlü aktif niyet, plan, hazırlık veya kendine zarar verme davranışı — DERHAL 112 ACİL ÇAĞRI veya en yakın Acil Servis!'],
    relatedSlugs: ['depresyon-nedir', 'disfori-nedir', 'akatizi-nedir', 'intruzif-dusunce'],
    targetDisorderKey: 'acil-durumlar',
    targetLabel: 'Acil Destek Hatları (112)',
    references: ['SAMHSA SAFE-T Protocol', 'WHO Suicide Prevention Guidance']
  },
  {
    slug: 'duygudurum-dalgalanmasi',
    label: 'Duygudurum dalgalanması',
    medicalTerm: 'Duygudurum Değişkenliği / Bipolar Dalgalanma',
    englishTerm: 'Mood Swings / Affective Instability',
    category: 'Duygudurum & Affekt',
    entryType: 'symptom',
    laySynonyms: ['Kendimi ya çok iyi ya çok kötü hissediyorum', 'bir gün neşeli bir gün çökmüş', 'ani duygu değişimi'],
    seoTitle: 'Duygudurum Dalgalanması Nedir? Neden Olur? | PSİKİYATRİ',
    seoDescription: 'Aşırı neşe ve öfkeden derin çökkünlüğe geçiş nedenleri ve bipolar değerlendirmesi.',
    shortAnswer:
      'Duygudurum dalgalanması; kişinin duygu durumunun aşırı enerjik, taşkın ya da öfkeli bir halden derin çökkünlüğe ve isteksizliğe doğru belirgin uçlar arasında gidip gelmesidir. Geçişlerin süresi ve tetikleyicisi (saatler içinde ilişkiye bağlı mı, yoksa günler-haftalar süren uyku azalmalı dönemler mi) tanıda belirleyicidir.',
    keySigns: ['Günler/haftalar süren yüksek enerjili ve çökkün dönem geçişleri', 'Dönemlerle birlikte uyku, konuşma hızı ve para harcama alışkanlığında değişim', 'İlişki ve iş düzeninde belirgin dalgalanma'],
    dailyLifeExamples: [
      'Bir hafta boyunca durmaksızın planlar yapıp çok az uyurken, sonraki hafta yataktan çıkamamak',
      'Gün içinde en küçük bir eleştiriyle dakikalar içinde aşırı öfkeden derin üzüntüye savrulmak (affektif labilite)'
    ],
    clinicalFeatures: [
      'Episodik (günler-haftalar süren, uyku ihtiyacını azaltan) dalgalanma Bipolar Spektrumu düşündürürken; dakikalar-saatler içinde kişilerarası tetikleyicilerle değişen dalgalanma emosyonel disregülasyonu düşündürür'
    ],
    associatedConditions: {
      psychiatric: ['Bipolar I/II ve Siklotimi', 'Borderline Kişilik Bozukluğu, DEHB, PMDB (adet öncesi disfori)'],
      medicalNeuroDrug: ['Tiroid hastalıkları, kortikosteroidler, perimenopozal hormonal dalgalanmalar, kafein/madde kullanımı'],
      nonPathological: ['Yoğun stres ve uykusuzluk dönemlerinde normal duygusal hassasiyet']
    },
    comparisonWithSimilar: 'Kişilik/stres kaynaklı affektif labilite saatler içinde ve çevreye bağlı değişirken; bipolar hipomani/mani atakları en az 4–7 gün kesintisiz sürer ve uyku-enerji biyolojisini değiştirir.',
    evaluationProcess: 'Duygudurum günlüğü, uyku süreleri ve tiroid/hormonal incelemelerle ayırıcı tanı yapılır.',
    whenToSeekHelp: 'Duygu geçişleri uyku düzenini, ilişkileri veya güvenli kararları etkiliyorsa psikiyatrik değerlendirme alınmalıdır.',
    relatedSlugs: ['affektif-labilite', 'duygu-duzenleme-guclugu', 'hipomani-nedir', 'mani-nedir'],
    targetDisorderKey: 'bipolar',
    targetLabel: 'Bipolar Bozukluk Rehberi',
    references: ['DSM-5-TR (APA)', 'BAP Bipolar Guidelines']
  },
  {
    slug: 'psikiyatri-nedir',
    label: 'Psikiyatri nedir?',
    medicalTerm: 'Psikiyatri (Ruh Sağlığı ve Hastalıkları Tıp Dalı)',
    englishTerm: 'Psychiatry (Medical Specialty)',
    category: 'Psikoterapi & Klinik Terimler',
    entryType: 'phenomenon',
    laySynonyms: [
      'psikiyatri bölümü nedir',
      'ruh sağlığı ve hastalıkları',
      'bilimsel psikiyatri',
      'psikiyatri rehberi',
      'psikiyatri bilgi merkezi',
      'psikiyatrik değerlendirme nedir'
    ],
    seoTitle: 'Psikiyatri Nedir? Bilimsel Kapsamı, Tanı ve Tedavi | TRPsikiyatri',
    seoDescription:
      'Psikiyatri nedir? Ruhsal, duygusal ve davranışsal bozuklukların tıbbi tanı, biyopsikososyal değerlendirme, psikoterapi ve ilaç tedavisi süreçleri hakkında bilimsel rehber.',
    shortAnswer:
      'Psikiyatri; duygudurum, düşünce, algı, davranış ve bilişsel işlevleri etkileyen ruhsal bozuklukların önlenmesi, tıbbi tanısı, ayırıcı tanısı ve kanıta dayalı tedavisiyle ilgilenen tıp uzmanlık dalıdır. Biyopsikososyal tıp modeliyle beyin nörobiyolojisini, psikolojik süreçleri ve sosyal bağlamı birlikte değerlendirir.',
    keySigns: [
      'Tıbbi tıp eğitimi ve uzmanlık temelli biyolojik, psikolojik ve sosyal değerlendirme (biyopsikososyal model)',
      'DSM-5-TR ve ICD-11 uluslararası tanı sistemlerine dayalı yapılandırılmış klinik sınıflandırma',
      'Kanıta dayalı psikoterapiler (BDT, psikodinamik terapi, EMDR, DBT), psikofarmakoloji ve nöromodülasyon (EKT, rTMS) yaklaşımları'
    ],
    dailyLifeExamples: [
      'Aylardır süren uykusuzluk, isteksizlik veya panik belirtilerinin altında tiroid/vitamin eksikliği gibi tıbbi nedenler mi yoksa bir ruhsal bozukluk mu bulunduğunun araştırılması',
      'Kişiye özgü olarak psikoterapi, yaşam düzenlemeleri ve gerektiğinde tıbbi ilaç tedavisinin birlikte planlanması'
    ],
    clinicalFeatures: [
      'Psikiyatrik değerlendirme; ayrıntılı öykü, Ruhsal Durum Muayenesi (MSE), tıbbi/nörolojik dışlama tetkikleri ve risk değerlendirmesinden oluşur',
      'TRPsikiyatri bağımsız, hekim liderliğinde bir bilimsel bilgi ve eğitim girişimidir; muayene, randevu veya reçeteleme hizmeti sunmaz'
    ],
    associatedConditions: {
      psychiatric: [
        'Duygudurum bozuklukları (depresyon, bipolar bozukluk)',
        'Anksiyete, panik, OKB ve travma ilişkili bozukluklar',
        'Psikotik, nörogelişimsel, nörobilişsel ve bağımlılık bozuklukları'
      ],
      medicalNeuroDrug: [
        'Endokrin (tiroid, adrenal), nörolojik (epilepsi, demans), otoimmün ve metabolik hastalıkların psikiyatrik yansımaları',
        'İlaç yan etkileri ve madde ilişkili ruhsal sendromlar'
      ],
      nonPathological: [
        'Gündelik yaşam stresleri, olağan yas süreçleri ve geçici zorlanmalar her zaman psikiyatrik tanı gerektirmez'
      ]
    },
    comparisonWithSimilar:
      'Psikiyatri bir tıp uzmanlık dalıdır ve biyolojik/tıbbi tanı ile ilaç tedavisini de kapsar; klinik psikoloji ise davranış ve ruhsal süreçleri psikoterapi ve psikometrik testlerle ele alan tamamlayıcı bir bilim disiplinidir.',
    evaluationProcess:
      'İlk psikiyatri muayenesinde şikayetlerin başlangıcı, süresi, şiddeti, tıbbi hastalıklar, kullanılan ilaçlar ve aile öyküsü dinlenir; gerekli görülürse kan tahlilleri (TSH, hemogram, B12 vb.) veya görüntüleme istenir.',
    whenToSeekHelp:
      'Duygusal, düşünsel veya davranışsal belirtiler haftalarca sürüyorsa, uyku-iş-eğitim işlevselliğini bozuyorsa ya da yoğun zorlanma yaratıyorsa bir Ruh Sağlığı ve Hastalıkları Uzmanına (psikiyatriste) başvurulması önerilir.',
    emergencySigns: [
      'Kendine zarar verme veya intihar düşüncesi varsa Türkiye’de 112 Acil Çağrı Merkezi’ne veya en yakın acil servise başvurun',
      'Ani bilinç bulanıklığı, şiddetli ajitasyon veya gerçeklikten kopma durumlarında acil tıbbi değerlendirme gerekir'
    ],
    faqs: [
      {
        q: 'Psikiyatriye başvurmak mutlaka ilaç kullanmak anlamına mı gelir?',
        a: 'Hayır. Psikiyatrist değerlendirme sonucunda yalnızca psikoeğitim, psikoterapi, yaşam tarzı düzenlemesi veya takip önerebilir; ilaç tedavisi klinik gereklilik ve kılavuz ölçütlerine göre planlanır.'
      },
      {
        q: 'TRPsikiyatri üzerinden randevu veya online muayene alınabilir mi?',
        a: 'Hayır. TRPsikiyatri yalnızca bilimsel eğitim ve bilgilendirme amaçlı bağımsız bir bilgi platformudur; muayene, randevu veya reçeteleme hizmeti sunmaz. Türkiye’de kamu hastaneleri için 182 MHRS kullanılabilir.'
      }
    ],
    relatedSlugs: ['psikiyatrist-nedir', 'psikiyatrist-psikolog-farki', 'psikiyatri-neye-bakar'],
    targetDisorderKey: 'hastaliklar',
    targetLabel: 'Sık Görülen Ruh Sağlığı Durumları',
    references: [
      'American Psychiatric Association (APA). DSM-5-TR (2022)',
      'World Health Organization (WHO). ICD-11 Clinical Descriptions (2022)',
      'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Synopsis of Psychiatry'
    ]
  },
  {
    slug: 'psikiyatrist-nedir',
    label: 'Psikiyatrist nedir ve ne yapar?',
    medicalTerm: 'Ruh Sağlığı ve Hastalıkları Uzmanı (Psikiyatri Hekimi)',
    englishTerm: 'Psychiatrist (Medical Doctor)',
    category: 'Psikoterapi & Klinik Terimler',
    entryType: 'phenomenon',
    laySynonyms: [
      'psikiyatri doktoru nedir',
      'psikiyatrist ne yapar',
      'psikiyatri uzmanı',
      'psikiyatri hekimi',
      'ruh sağlığı doktoru',
      'psikiyatriste ne zaman gidilmeli',
      'psikiyatriste gitmeli miyim'
    ],
    seoTitle: 'Psikiyatrist Nedir? Ne Yapar ve Ne Zaman Başvurulur? | TRPsikiyatri',
    seoDescription:
      'Psikiyatrist (psikiyatri doktoru) kimdir, eğitimi nedir, muayenede ne yapar ve hangi durumlarda psikiyatri hekimine başvurulmalıdır?',
    shortAnswer:
      'Psikiyatrist; 6 yıllık tıp fakültesi eğitimini tamamladıktan sonra 4 yıllık Ruh Sağlığı ve Hastalıkları uzmanlık eğitimi alan tıp doktorudur. Tıbbi ve psikiyatrik ayırıcı tanı koyar, gerekli laboratuvar/görüntüleme tetkiklerini ister, ilaç tedavisi düzenler ve yetkinlik alanına göre psikoterapi uygular.',
    keySigns: [
      'Tıp doktoru (MD) unvanı ve uzmanlık eğitimi ile hem bedensel hem ruhsal nedenleri birlikte değerlendirme yetkisi',
      'Ruhsal Durum Muayenesi (MSE), klinik görüşme ve ayırıcı tanı süreci yönetimi',
      'Psikofarmakoloji (ilaç seçimi, doz ayarı, etkileşim ve yan etki izlemi) ile psikoterapi planlaması'
    ],
    dailyLifeExamples: [
      'Çarpıntı ve nefes darlığı yaşayan bir kişide kardiyolojik/tiroid dışlamasının ardından panik bozukluk tanısı ve tedavi planının oluşturulması',
      'Mevcut bir antidepresan veya duygudurum dengeleyici tedavinin etkinlik, kan düzeyi ve yan etki açısından düzenli takibi'
    ],
    clinicalFeatures: [
      'Psikiyatri hekimleri erişkin psikiyatrisi, çocuk-ergen psikiyatrisi, konsültasyon-liyezon, geriatri, bağımlılık ve adli psikiyatri gibi alanlarda çalışır',
      'Tedavi kararları hastayla paylaşımlı karar alma (shared decision-making) ve güncel klinik kılavuzlar doğrultusunda yürütülür'
    ],
    associatedConditions: {
      psychiatric: [
        'Depresyon, bipolar bozukluk, anksiyete ve panik bozukluklar',
        'OKB, TSSB, şizofreni ve diğer psikotik bozukluklar',
        'DEHB, uyku bozuklukları, yeme bozuklukları ve bağımlılıklar'
      ],
      medicalNeuroDrug: [
        'Tıbbi hastalıklara ikincil psikiyatrik tablolar (deliryum, demans, postpartum bozukluklar, kanser/kronik hastalık eşlikli depresyon)'
      ],
      nonPathological: [
        'Kişisel gelişim, yas veya geçici uyum zorluklarında psikoterapi veya danışmanlık yönlendirmesi yapılabilir'
      ]
    },
    comparisonWithSimilar:
      'Psikiyatrist tıp fakültesi mezunu uzman hekimdir ve tıbbi tanı koyma, tetkik isteme ve ilaç reçete etme yetkisine sahiptir. Klinik psikolog ise psikoloji alanında lisans ve klinik yüksek lisans/doktora eğitimi almış uzmandır; psikoterapi ve psikometrik testler uygular ancak ilaç reçete etmez.',
    evaluationProcess:
      'Psikiyatri muayenesi gizlilik ilkesi çerçevesinde yürütülen yapılandırılmış bir hekim görüşmesidir; kan tahlilleri, EKG veya nörolojik konsültasyon yalnızca klinik gereklilik olduğunda istenir.',
    whenToSeekHelp:
      'Belirtiler 2 haftadan uzun sürüyorsa, günlük yaşamı zorlaştırıyorsa, uyku/enerji belirgin değiştiyse, tekrarlayan panik/takıntılar varsa veya ilaç değerlendirmesi gerekiyorsa bir psikiyatriste başvurulabilir.',
    emergencySigns: [
      'İntihar düşüncesi, kendine zarar verme riski veya akut psikoz durumunda derhal 112’yi arayın ya da acil servise başvurun'
    ],
    faqs: [
      {
        q: 'İlk psikiyatri muayenesinde ne sorulur?',
        a: 'Mevcut yakınmaların süresi ve seyri, uyku-iştah düzeni, geçmiş tıbbi hastalıklar, kullanılan ilaçlar, aile öyküsü ve günlük yaşamı nasıl etkilediği değerlendirilir.'
      },
      {
        q: 'Psikiyatri kayıtları gizli midir?',
        a: 'Tüm hekim-hasta görüşmeleri tıbbi gizlilik ve hasta hakları mevzuatı kapsamındadır; yalnızca kişinin veya başkalarının hayati tehlikesi ya da yasal zorunluluk hallerinde istisnalar uygulanır.'
      }
    ],
    relatedSlugs: ['psikiyatri-nedir', 'psikiyatrist-psikolog-farki', 'psikiyatri-neye-bakar'],
    targetDisorderKey: 'hastaliklar',
    targetLabel: 'Herkes İçin Psikiyatri Rehberi',
    references: [
      'Türkiye Psikiyatri Derneği (TPD) Mesleki Etik İlkeleri',
      'World Psychiatric Association (WPA) Educational Standards',
      'Kaplan & Sadock’s Comprehensive Textbook of Psychiatry'
    ]
  },
  {
    slug: 'psikiyatrist-psikolog-farki',
    label: 'Psikiyatrist ve psikolog farkı nedir?',
    medicalTerm: 'Psikiyatri ve Klinik Psikoloji Disiplinleri Karşılaştırması',
    englishTerm: 'Psychiatrist vs Psychologist',
    category: 'Psikoterapi & Klinik Terimler',
    entryType: 'phenomenon',
    laySynonyms: [
      'psikiyatrist ile psikolog arasındaki fark',
      'psikiyatri ve psikoloji farkı',
      'psikoloğa mı psikiyatriste mi gitmeliyim',
      'kim ilaç yazar',
      'psikoterapist kimdir'
    ],
    seoTitle: 'Psikiyatrist ve Psikolog Farkı Nedir? Hangisine Başvurulmalı? | TRPsikiyatri',
    seoDescription:
      'Psikiyatrist ile klinik psikolog arasındaki eğitim, tanı, ilaç reçeteleme ve psikoterapi farkları. Hangi durumda hangi uzmandan destek alınmalıdır?',
    shortAnswer:
      'Temel fark eğitim ve tıbbi yetkidedir: Psikiyatrist tıp fakültesi mezunu uzman doktordur; tıbbi tanı koyabilir, tahlil isteyebilir, ilaç reçete edebilir ve psikoterapi uygulayabilir. Klinik psikolog ise psikoloji lisans ve klinik yüksek lisans/doktora eğitimi almış ruh sağlığı uzmanıdır; psikoterapi ve psikolojik testler uygular ancak ilaç reçete etmez.',
    keySigns: [
      'Eğitim: Psikiyatrist (6 yıl Tıp + 4 yıl Psikiyatri uzmanlığı) vs. Klinik Psikolog (4 yıl Psikoloji + Klinik Psikoloji yüksek lisans/doktora)',
      'Tıbbi Yetki: Tıbbi dışlama, kan tahlili/EKG isteme ve reçeteleme yalnızca psikiyatriste aittir',
      'İş Birliği: Orta-ağır depresyon, OKB, bipolar veya travma gibi birçok tabloda psikiyatrist ve klinik psikolog eşgüdümlü çalışır'
    ],
    dailyLifeExamples: [
      'Şiddetli uykusuzluk, iştah kaybı ve tıbbi dışlama gerektiren belirtilerde ilk adımın psikiyatrist değerlendirmesi olması',
      'İlişki sorunları, stres yönetimi veya tanı sonrası yapılandırılmış haftalık terapi sürecinde klinik psikolog veya psikoterapist psikiyatrist ile çalışılması'
    ],
    clinicalFeatures: [
      '“Psikoterapist” unvanı belirli bir terapi ekolünde (BDT, psikodinamik, EMDR, şema vb.) yapılandırılmış eğitim ve süpervizyon tamamlamış psikiyatrist veya klinik psikologlar için kullanılır',
      'Doğru uzman seçimi belirtilerin şiddetine, tıbbi eşlikçi durumlara ve güvenlik riskine göre belirlenir'
    ],
    associatedConditions: {
      psychiatric: [
        'Bipolar bozukluk, şizofreni, ağır depresyon, şiddetli panik/OKB ve DEHB’de tıbbi psikiyatri değerlendirmesi esastır',
        'Hafif-orta anksiyete, uyum zorlukları ve ilişki örüntülerinde kanıta dayalı psikoterapi birinci basamak seçenek olabilir'
      ],
      medicalNeuroDrug: [
        'Tiroid, anemi, nörolojik hastalık veya ilaç etkileşimi şüphesinde hekim değerlendirmesi zorunludur'
      ],
      nonPathological: [
        'Yaşam geçişleri, mesleki stres ve kendini tanıma amaçlı başvurularda psikolojik danışmanlık ve psikoterapi faydalı olabilir'
      ]
    },
    comparisonWithSimilar:
      'Psikiyatri ve klinik psikoloji birbirinin rakibi değil, ruh sağlığı bakımında birbirini tamamlayan iki bilimsel alandır; uluslararası kılavuzlar (NICE, APA) birçok bozuklukta bütüncül yaklaşımı önerir.',
    evaluationProcess:
      'Başvuru öncesinde uzmanın diploma/uzmanlık alanı ve terapi eğitimi sorgulanmalı; ağır belirti veya bedensel semptom eşlik ediyorsa öncelikle tıbbi hekim muayenesi planlanmalıdır.',
    whenToSeekHelp:
      'Hangi uzmana başvuracağınızdan emin değilseniz ve belirtiler işlevselliğinizi belirgin biçimde etkiliyorsa ilk değerlendirmeyi bir psikiyatri uzmanı ile yapmak güvenli bir başlangıçtır.',
    emergencySigns: [
      'Kendine zarar verme düşüncesi, şiddetli ajitasyon veya gerçeklik algısında bozulma acil tıbbi durumdur (112 veya acil servis)'
    ],
    faqs: [
      {
        q: 'Psikiyatristler de psikoterapi yapar mı?',
        a: 'Evet. Psikiyatri uzmanlık eğitimi temel psikoterapi yetkinliklerini içerir ve birçok psikiyatrist BDT, psikodinamik terapi, EMDR veya destekleyici psikoterapi alanında ileri eğitim alarak aktif psikoterapi uygular.'
      },
      {
        q: 'Hem ilaç hem psikoterapi birlikte alınabilir mi?',
        a: 'Evet. Orta-ağır depresyon, OKB, panik bozukluk ve TSSB gibi birçok durumda ilaç ve psikoterapinin birlikte yürütülmesi tek başına yaklaşımlara göre daha yüksek iyileşme oranları sağlayabilir.'
      }
    ],
    relatedSlugs: ['psikiyatri-nedir', 'psikiyatrist-nedir', 'psikiyatri-neye-bakar'],
    targetDisorderKey: 'terapiler',
    targetLabel: 'Psikoterapi Yaklaşımları Rehberi',
    references: [
      'NICE Clinical Guideline NG222 (Depression in Adults)',
      'American Psychological Association & American Psychiatric Association Scope Summaries',
      'Türkiye Psikiyatri Derneği Bilgilendirme Metinleri'
    ]
  },
  {
    slug: 'psikiyatri-neye-bakar',
    label: 'Psikiyatri neye ve hangi hastalıklara bakar?',
    medicalTerm: 'Psikiyatri Bölümünün İlgilendiği Klinik Alanlar',
    englishTerm: 'What Conditions Does Psychiatry Treat?',
    category: 'Psikoterapi & Klinik Terimler',
    entryType: 'phenomenon',
    laySynonyms: [
      'psikiyatri bölümü neye bakar',
      'psikiyatri hangi hastalıklara bakar',
      'ruh sağlığı bölümü',
      'psikiyatri kliniği',
      'psikiyatrik hastalıklar listesi'
    ],
    seoTitle: 'Psikiyatri Neye Bakar? Hangi Hastalıklarla İlgilenir? | TRPsikiyatri',
    seoDescription:
      'Psikiyatri bölümü hangi hastalıklara bakar? Depresyon, anksiyete, bipolar, OKB, DEHB, uyku, yeme, bağımlılık ve nörobilişsel bozuklukların kapsamlı özeti.',
    shortAnswer:
      'Psikiyatri bölümü; duygudurum bozuklukları (depresyon, bipolar), anksiyete ve panik bozuklukları, OKB, travma sonrası stres, psikotik bozukluklar, DEHB, uyku ve yeme bozuklukları, bağımlılıklar, somatik belirti bozuklukları ve demans/deliryum gibi nörobilişsel tabloların tanı ve tedavisiyle ilgilenir.',
    keySigns: [
      'Duygudurum ve kaygı spektrumu: Depresyon, distimi, bipolar I/II, yaygın anksiyete, panik, sosyal fobi ve özgül fobiler',
      'Takıntı, travma ve psikoz spektrumu: OKB, beden dismorfik bozukluğu, TSSB, şizofreni ve şizoaffektif bozukluk',
      'Nörogelişimsel, davranışsal ve tıbbi-psikiyatrik alanlar: Erişkin/çocuk DEHB, otizm, insomni, yeme bozuklukları, alkol-madde bağımlılığı, deliryum ve demans'
    ],
    dailyLifeExamples: [
      'Tüm tıbbi tetkikleri normal çıkmasına rağmen süregelen yoğun sağlık kaygısı veya açıklanamayan bedensel yakınmaların değerlendirilmesi',
      'Doğum sonrası yoğun çökkünlük/kaygı (perinatal psikiyatri) veya ileri yaşta bellek ve davranış değişikliklerinin (geriatrik psikiyatri) incelenmesi'
    ],
    clinicalFeatures: [
      'Alt uzmanlık ve özel klinik alanlar: Erişkin, Çocuk-Ergen, Geriatri, Perinatal (Gebelik/Emzirme), Bağımlılık, Konsültasyon-Liyezon (CLP), Uyku, Nöropsikiyatri ve Adli Psikiyatri',
      'Belirtiler her zaman tek bir psikiyatrik tanıya işaret etmez; tıbbi dışlama psikiyatrik değerlendirmenin ayrılmaz parçasıdır'
    ],
    associatedConditions: {
      psychiatric: [
        'Majör depresif bozukluk, bipolar bozukluk, anksiyete ve panik bozukluk',
        'OKB, TSSB, şizofreni, kişilik bozuklukları, yeme ve uyku bozuklukları',
        'Alkol/madde ve davranışsal bağımlılıklar, DEHB ve demans sendromları'
      ],
      medicalNeuroDrug: [
        'Tıbbi hastalıkların (kanser, kalp hastalığı, epilepsi, tiroid, otoimmün bozukluklar) ruhsal etkileri konsültasyon-liyezon psikiyatrisi kapsamında yönetilir'
      ],
      nonPathological: [
        'Geçici stres, sınav kaygısı veya yas reaksiyonları kapsamlı değerlendirme ile bozukluklardan ayırt edilir'
      ]
    },
    comparisonWithSimilar:
      'Nöroloji öncelikle sinir sisteminin yapısal, damarsal ve elektriksel hastalıklarına (inme, epilepsi, MS, migren) odaklanırken; psikiyatri duygu, düşünce, algı ve davranış bozukluklarına odaklanır. Demans, deliryum ve fonksiyonel nörolojik bozukluklarda iki branş birlikte çalışır.',
    evaluationProcess:
      'Başvuruda kapsamlı öykü alınır, eşlik eden tıbbi nedenler taranır ve kişiye özel psikoterapi, psikofarmakoloji veya multidisipliner takip planlanır.',
    whenToSeekHelp:
      'Süreğen üzüntü, kaygı, uykusuzluk, dikkat/bellek güçlüğü, takıntılar, madde kullanım kontrol kaybı veya yoğun stres günlük işlevselliğinizi etkiliyorsa psikiyatri polikliniğine başvurabilirsiniz.',
    emergencySigns: [
      'Kendine veya başkasına zarar verme riski, akut konfüzyon/deliryum ya da şiddetli psikotik kriz durumlarında 112’yi arayın'
    ],
    faqs: [
      {
        q: 'Uyku sorunları veya kronik yorgunluk için psikiyatriye gidilebilir mi?',
        a: 'Evet. Öncelikle dahili/nörolojik nedenlerin (anemi, tiroid, uyku apnesi) dışlanmasıyla birlikte kronik insomni, sirkadiyen ritim bozuklukları ve depresyon/kaygı ilişkili uyku sorunları psikiyatri alanında değerlendirilir.'
      },
      {
        q: 'Çocuk ve ergenler için ayrı bir bölüm mü vardır?',
        a: 'Evet. 18 yaş altı bireylerin ruhsal ve gelişimsel değerlendirmeleri Çocuk ve Ergen Ruh Sağlığı ve Hastalıkları uzmanları tarafından yürütülür.'
      }
    ],
    relatedSlugs: ['psikiyatri-nedir', 'psikiyatrist-nedir', 'psikiyatrist-psikolog-farki'],
    targetDisorderKey: 'hastaliklar',
    targetLabel: 'Tüm Ruh Sağlığı Rehberleri',
    references: [
      'APA DSM-5-TR (2022)',
      'WHO ICD-11 Mental, Behavioural or Neurodevelopmental Disorders (2022)',
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.)'
    ]
  }
];

export const COMMON_SYMPTOMS_DATA: CommonSymptomTerm[] = [
  ...CORE_COMMON_SYMPTOMS,
  ...MOOD_AFFECT_ANXIETY_AZ,
  ...PSYCHOSIS_DISSOC_THOUGHT_AZ,
  ...MOTOR_SLEEP_COG_INTERPERSONAL_AZ,
  ...DYNAMIC_NEURO_SYNDROMES_PHARMA_THERAPY_AZ
];
