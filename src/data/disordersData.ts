import { Disorder } from '../types';
import { MOOD_PSYCHOTIC_ANXIETY_OCD_DISORDERS } from './disorders/moodPsychoticAnxietyDisorders';
import { TRAUMA_DISSOC_PERSONALITY_DISORDERS } from './disorders/traumaDissocPersonalityDisorders';
import { EATING_SOMATIC_ADDICTION_DISORDERS } from './disorders/eatingSomaticAddictionDisorders';
import { NEUROCOG_NEURODEV_SLEEP_SYNDROMES } from './disorders/neurocogNeurodevSleepSyndromes';
import { CHILD_ADOLESCENT_DISORDERS } from './disorders/childAdolescentDisorders';
import { IMPULSE_ADDICTION_SLEEP_DISORDERS } from './disorders/impulseAddictionSleepDisorders';
import { NEUROPSYCH_SEXUAL_PERINATAL_DISORDERS } from './disorders/neuropsychSexualPerinatalDisorders';

export const DISORDERS_DATA: Disorder[] = [
  {
    id: 'mdd',
    name: 'Major Depresif Bozukluk (MDB)',
    category: 'Duygudurum Bozuklukları',
    dsmCode: '296.xx (F32/F33)',
    icd11Code: '6A70 / 6A71',
    summary: 'En az 2 hafta süren çökkün duygudurum veya ilgi/istek kaybı ile birlikte otonomik ve bilişsel semptom kümesi.',
    durationRequired: 'En az 2 ardışık hafta boyunca semptomların neredeyse her gün ve gün boyu sürmesi.',
    coreCriteria: [
      'Temel Belirti 1: Çökkün duygudurum (hüzün, boşluk, çaresizlik hissi veya gözlenmesi).',
      'Temel Belirti 2: Anhedoni (hemen tüm etkinliklere karşı belirgin ilgi ve zevk kaybı).',
      'Önemli kilo kaybı veya alımı / iştah azalması veya artması.',
      'Uykusuzluk (insomni: erken uyanma, terminal) veya aşırı uyku (hipersomni).',
      'Psikomotor ajitasyon veya retardasyon (başkalarınca gözlenebilir düzeyde).',
      'Halsizlik, bitkinlik ve enerji azlığı.',
      'Değersizlik veya aşırı/uygunsuz suçluluk duyguları.',
      'Düşünme veya konsantre olma yetisinde azalma, kararsızlık.',
      'Tekrarlayan ölüm düşünceleri, intihar planı veya girişimi (Kritik güvenlik değerlendirmesi).'
    ],
    exclusions: [
      'Belirtiler bir maddenin (örn. alkol, uyuşturucu, ilaç) fizyolojik etkilerine bağlanamaz.',
      'Belirtiler genel tıbbi bir duruma (örn. hipotiroidizm, B12 eksikliği, Cushing) bağlanamaz.',
      'Hiçbir zaman mani veya hipomani atağı yaşanmamış olması (bipolar bozukluk dışlanmalıdır).'
    ],
    subtypesOrSpecifiers: [
      'Anksiyeteli Sıkıntı ile (With anxious distress)',
      'Karma Özellikli (With mixed features — epizodun günlerinin çoğunda ≥3 özgül karşı kutup belirtisi)',
      'Melankolik Özellikli (Sabah kötüleşmesi, erken uyanma, şiddetli psikomotor yavaşlama)',
      'Atipik Özellikli (Duygudurum tepkiselliği + 4 ölçütten ≥2\'si: kurşun felci, hipersomni, aşırı yeme/kilo artışı, reddedilme duyarlılığı)',
      'Psikotik Özellikli (Duygudurumla uyumlu / uyumsuz hezeyan veya varsanılar)',
      'Peripartum Başlangıçlı (Gebelikte veya doğumdan sonraki 4 hafta içinde)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Bipolar Depresyon',
        distinguishingFeatures: 'Geçmişte en az 1 manik (Tip I) veya hipomanik (Tip II) dönem mevcuttur. Antidepresan monoterapisinden kaçınılmalıdır.'
      },
      {
        condition: 'Hipotiroidizm & Endokrin Bozukluklar',
        distinguishingFeatures: 'TSH yüksekliği, serbest T4 düşüklüğü, belirgin soğuk intoleransı, bradikardi, cilt kuruluğu.'
      },
      {
        condition: 'Normal Yas (Grief / Bereavement)',
        distinguishingFeatures: 'Dalgalar halinde gelir (acı dalgaları), benlik saygısı genellikle korunur, temel odak kaybedilen kişidir; MDB\'de yaygın değersizlik hissi hakimdir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'İkinci Kuşak Antidepresanlar (SSRI: Sertralin, Essitalopram; SNRI: Venlafaksin, Duloksetin). Yan etki profili ve komorbiditeye göre seçilir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Bilişsel Davranışçı Terapi (BDT) veya Kişilerarası İlişkiler Terapisi (KİT) hafif-orta şiddette monoterapi, ağır olgularda kombine.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Elektrokonvülsif Terapi (EKT): Şiddetli intihar riski, psikotik depresyon, beslenme/sıvı reddi ile seyreden katatoni veya farmakoterapiye dirençli ağır olgularda hızlı yanıt için en güçlü endikasyonlu somatik tedavilerden biridir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Akut fazda anlamlı klinik yanıt genellikle 2-4. haftalarda belirginleşir; yeterli doz ve uyum doğrulanmadan (en az 4-6 hafta) etkisizlik kararı erken verilmemelidir.',
      'Remisyon sağlandıktan sonra ilk atakta nüksü önlemek için idame tedavisi genellikle en az 6-9 ay (yineleyen/kronik olgularda daha uzun) sürdürülür.',
      'Özellikle <25 yaş genç erişkinlerde antidepresan başlangıcında veya doz değişiminde ilk haftalarda ajitasyon ve intihar düşüncesi açısından yakın klinik izlem şarttır.'
    ],
    dsm5TrNotes: 'DSM-5-TR (2022), DSM-5 tanı eşiklerini büyük ölçüde korurken Uzamış Yas Bozukluğu ile yas ayrımını netleştirir; şiddet ve belirleyiciler (melankolik, atipik, karma, psikotik, peripartum) kodlanır.',
    icd11Notes: 'ICD-11 (6A70/6A71) tek dönem ve yineleyen depresif bozukluğu ayırır; şiddet derecesini, psikotik belirtileri, panik atak eşliğini ve melankoli/mevsimsellik nitelik belirleyicilerini kodlar.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (6A70/6A71)', 'CANMAT MDD 2023 Update (2024)', 'NICE NG222 (2022)']
  },
  {
    id: 'bipolar',
    name: 'Bipolar I ve II Bozukluk',
    category: 'Duygudurum Bozuklukları',
    dsmCode: '296.4x - 296.89 (F31)',
    icd11Code: '6A60 / 6A61',
    summary: 'Taşkın, kabarmış veya irritabl duygudurum ve artmış amaca yönelik etkinlik atakları ile seyreden kronik döngüsel bozukluk.',
    durationRequired: 'Bipolar I (Mani): En az 1 hafta (veya yatış gerektiren herhangi bir süre). Bipolar II (Hipomani): En az 4 ardışık gün.',
    coreCriteria: [
      'Kabarmış, taşkın veya aşırı irritabl duygudurum ve amaca yönelik enerji artışı.',
      'Benlik saygısında abartılı artış veya grandiyözite (büyüklük fikirleri).',
      'Uyku gereksiniminde belirgin azalma (örn. 2-3 saat uykuyla dinlenmiş hissetme).',
      'Basınçlı konuşma (aşırı konuşkanlık, söz kesilememesi).',
      'Fikir uçuşması (flight of ideas) veya düşüncelerin yarışması sübjektif hissi.',
      'Aşırı dikkatsizlik ve kolay çelinebilirlik.',
      'Amaca yönelik etkinlikte artış (sosyal, iş, okul veya cinsel alanda) veya psikomotor ajitasyon.',
      'Kötü sonuçlar doğurma potansiyeli yüksek etkinliklere kontrolsüzce atılma (aşırı alışveriş, kumar, riskli cinsel davranışlar).'
    ],
    exclusions: [
      'Mani belirtileri madde kullanımına (kokain, amfetamin, steroid) veya başka tıbbi duruma (hipertiroidizm) bağlanamaz.',
      'Bipolar I tanısı için yaşam boyu tek bir manik atak yeterlidir (depresyon atağı şart değildir ancak sıklıkla görülür).',
      'Bipolar II tanısı için en az 1 hipomani atağı ve en az 1 major depresyon atağı bulunmalıdır; ASLA manik atak geçirilmemiş olmalıdır.'
    ],
    subtypesOrSpecifiers: [
      'Hızlı Döngülü (Rapid Cycling: Yılda ≥4 duygudurum atağı)',
      'Karma Özellikli (Mani/hipomani içinde depresif belirtiler veya tam tersi)',
      'Psikotik Özellikli (Mani döneminde büyüklük veya perseküsyon sanrıları)',
      'Anksiyeteli Sıkıntı ile (With anxious distress)',
      'Mevsimsel Örüntü Gösteren (Genellikle ilkbahar/yaz mani, sonbahar/kış depresyon)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Şizofreni / Şizoafektif Bozukluk',
        distinguishingFeatures: 'Şizoafektifte belirgin duygudurum belirtileri olmaksızın en az 2 hafta süren hezeyan veya varsanılar vardır.'
      },
      {
        condition: 'Borderline Kişilik Bozukluğu',
        distinguishingFeatures: 'Duygudurum dalgalanmaları saatler/günler içinde tetikleyicilerle (ilişkisel reddedilme) değişir; bipolar dönemler ise haftalar/aylar sürer.'
      },
      {
        condition: 'DEHB (Dikkat Eksikliği ve Hiperaktivite)',
        distinguishingFeatures: 'DEHB çocukluktan itibaren kronik ve kesintisizdir; bipolar bozukluk ise epizodiktir (dönemler arası ötimi vardır).'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Akut Mani: Lityum, Valproat, veya 2. Kuşak Antipsikotik (Ketiapin, Olanzapin, Risperidon, Aripiprazol). Şiddetli ajitasyonda kombinasyon.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Bipolar I Akut Depresyon: Ketiapin, Lurasidon, Kariprazin veya Olanzapin-Fluoksetin kombinasyonu (FDA onaylıdır; Türkiye ruhsat ve geri ödeme durumu ayrı doğrulanmalıdır). Bipolar I depresyonda antidepresan monoterapisinden KAÇINILMALIDIR.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Sosyal Ritim Terapisi (IPSRT), Aile Odaklı Terapi (FFT) ve psikoeğitim: Uyku-uyanıklık ritminin korunması ve erken nüks sinyallerinin tanınması.',
        levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'Bipolar depresyonda özellikle Bipolar I olgularında antidepresan monoterapisi manik kayma (switch) ve hızlı döngü riskini artırabilir.',
      'Lityum, özellikle gözlemsel çalışmalar ve meta-analizlerde intihar ve kendine zarar verme riskinde azalma ile en tutarlı ilişki gösteren duygudurum dengeleyicidir (ancak tek başına ilaç, akut güvenlik planı ve klinik izlemin yerini tutmaz).',
      'Valproat doğurganlık çağındaki kadınlarda yüksek majör konjenital malformasyon ve nörogelişimsel risk nedeniyle Gebelik Önleme Programı (PPP) olmadan kontrendikedir; EMA ve TİTCK erkek hastalarda da gözlemsel potansiyel baba maruziyeti sinyali (nedensellik kesinleşmemiş olsa da) nedeniyle kesim sonrası ≥3 ay kontrasepsiyon + sperm bağışı yasağı uygular, Birleşik Krallık MHRA ise ek olarak <55 yaş hastalarda iki uzman imzalı onay şartı arar. Hastalar uzmana danışmadan ilacı asla aniden kesmemelidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR Bipolar I için yaşam boyu en az bir manik dönem (≥7 gün veya yatış/psikoz) gerektirir; yüksek enerjili hedefe yönelik etkinlik artışı Kriter A\'nın zorunlu parçasıdır.',
    icd11Notes: 'ICD-11 (6A60/6A61) mani ve hipomani tanımında artmış enerji/aktiviteyi temel eşik sayar; madde/antidepresan ile tetiklenen manik dönemlerin tam sendrom sürüyorsa bipolar tanısına katkısını yapılandırır.',
    references: ['CANMAT/ISBD Bipolar Guidelines (2018)', 'NICE CG185 (Updated 2023/2025)', 'BALANCE Trial (2010)', 'EMA/TİTCK Valproat Güvenlik Uyarıları']
  },
  {
    id: 'schizophrenia',
    name: 'Şizofreni ve Psikotik Bozukluklar',
    category: 'Psikotik Bozukluklar',
    dsmCode: '295.90 (F20.9)',
    icd11Code: '6A20',
    summary: 'Gerçeği değerlendirme yetisinde bozulma, pozitif semptomlar (sanrılar, halüsinasyonlar), negatif semptomlar ve bilişsel yıkımla karakterize kronik nörogelişimsel bozukluk.',
    durationRequired: 'En az 6 ay süren hastalık belirtileri (en az 1 ay aktif evre belirtisi içermelidir).',
    coreCriteria: [
      'Kriter A (En az ikisi bulunmalı, en az biri 1, 2 veya 3 olmalıdır):',
      '1. Sanrılar (Delüzyonlar: persekütif, referans, grandiyöz, erotomanik, somatik veya bizar).',
      '2. Halüsinasyonlar (Varsanılar: en sık işitsel - yorum yapan, emir veren veya tartışan sesler).',
      '3. Dezorganize (darmadağınık) konuşma (örn. çağrışım çözülmesi, teğetsellik, neolojizm).',
      '4. Belirgin dezorganize veya katatonik davranış.',
      '5. Negatif belirtiler (Duygusal küntleşme, avolisyon/isteksizlik, aloji/konuşma fakirliği, anhedoni, asosyallik).',
      'İşlevsellikte belirgin düşüş (iş, ilişkiler veya özbakım alanında).'
    ],
    exclusions: [
      'Şizoafektif bozukluk ve psikotik özellikli duygudurum bozuklukları dışlanmıştır.',
      'Madde kötüye kullanımı (esrar, metamfetamin, sentetik kannabinoid) veya genel tıbbi durum dışlanmıştır.',
      'Otizm spektrum bozukluğu öyküsü varsa, en az 1 ay belirgin sanrı veya varsanı bulunmalıdır.'
    ],
    subtypesOrSpecifiers: [
      'İlk Atak (Akut evre, kısmi remisyon, tam remisyon)',
      'Çoklu Ataklar (Akut alevlenme veya stabil dönem)',
      'Katatoni ile giden (Waxy flexibility, stupor, mutizm, ekopraksi)',
      'Semptom şiddet boyutları (Clinician-Rated Dimensions of Psychosis)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Maddeye Bağlı Psikotik Bozukluk',
        distinguishingFeatures: 'Toksikoloji taraması pozitiftir, madde arınmasıyla belirtiler genellikle 1 ay içinde geriler.'
      },
      {
        condition: 'Şizoafektif Bozukluk',
        distinguishingFeatures: 'Hastalığın aktif evresinde duygudurum atağı (depresyon/mani) bulunur; fakat en az 2 hafta boyunca duygudurum atağı OLMADAN sanrı/varsanı devam etmelidir.'
      },
      {
        condition: 'Sanrılı (Delüzyonel) Bozukluk',
        distinguishingFeatures: 'Sanrılar genellikle bizar değildir; halüsinasyonlar ve dezorganize konuşma veya belirgin negatif belirtiler YOKTUR.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'İkinci Kuşak (Atipik) Antipsikotikler: Aripiprazol, Risperidon, Olanzapin, Paliperidon. Tolerabilite ve metabolik risk profiline göre bireyselleştirilir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Tedaviye Dirençli Şizofreni (TRS): Uygun doz, yeterli süre (genellikle ≥6 hafta) ve doğrulanmış ilaç uyumu ile en az iki farklı antipsikotiğe yetersiz yanıtta en güçlü kanıta sahip ajan KLOZAPİN\'dir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Psikoeğitim, aile müdahaleleri, psikoz için BDT (CBTp) ve bilişsel/mesleki rehabilitasyon.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Tedavi uyumsuzluğu ve sık nüks öyküsünde Uzun Etkili Enjektabl (LAI / Depo) antipsikotikler relaps ve yeniden yatış riskini anlamlı ölçüde azaltabilir; karar hasta ile ortak verilmelidir.',
      'İlk psikotik atakta (FEP) D2 reseptör duyarlılığı yüksektir; düşük dozlarla başlanmalı ve EPS/akut distoni ile metabolik parametreler yakından taranmalıdır.',
      'Klozapin tedavisinde düzenli ANC (Mutlak Nötrofil Sayısı) izlemi ve KÜB/ulusal kayıt kuralları kritik önem taşır (ABD FDA 13 Haziran 2025\'te merkezi REMS programını kaldırmış olmakla birlikte hematolojik izlem gerekliliği sürmektedir).'
    ],
    dsm5TrNotes: 'DSM-5-TR (2022) total ≥6 ay süreyi ve en az 1 ay aktif evreyi şart koşar; negatif belirtiler ve işlevsellik düşüşü ayrıntılı tanımlanır.',
    icd11Notes: 'ICD-11 (6A20) alt tipleri (paranoid, hebefrenik vb.) kaldırmış, bunun yerine ilk atak/çoklu atak/sürekli gidiş belirleyicilerini ve 6 boyutlu semptom şiddet profilini benimsemiştir.',
    references: ['APA Schizophrenia Guideline (2021)', 'NICE CG178', 'CATIE Trial (2005)', 'FDA Clozapine Safety/REMS Update (June 2025)']
  },
  {
    id: 'gad',
    name: 'Yaygın Anksiyete Bozukluğu (YAB)',
    category: 'Anksiyete Bozuklukları',
    dsmCode: '300.02 (F41.1)',
    icd11Code: '6B00',
    summary: 'Birçok olay veya etkinlik hakkında aşırı, kontrol edilemeyen endişe ve kuruntu ile birlikte somatik gerginlik semptomları.',
    durationRequired: 'En az 6 ay boyunca çoğu gün mevcut olması.',
    coreCriteria: [
      'Çeşitli konulara (sağlık, para, aile, iş) dair aşırı kaygı ve evham (beklenti anksiyetesi).',
      'Kişinin endişeyi kontrol etmekte zorlanması.',
      'Aşağıdaki 6 belirtiden en az üçünün eşlik etmesi (çocuklarda 1 tanesi yeterlidir):',
      '1. Huzursuzluk, aşırı gerginlik veya diken üstünde hissetme.',
      '2. Kolay yorulma.',
      '3. Konsantrasyon güçlüğü veya zihnin boşalması.',
      '4. İrritabilite (kolay öfkelenme).',
      '5. Kas gerginliği (kronik boyun/omuz/sırt ağrıları).',
      '6. Uyku bozukluğu (uykuya dalma güçlüğü, dinlendirmeyen uyku).'
    ],
    exclusions: [
      'Kaygı başka bir anksiyete bozukluğuna (örn. panik atağı geçirme korkusu, sosyal değerlendirilme endişesi) özgü değildir.',
      'Kafein aşırı tüketimi, hipertiroidizm, feokromositoma veya madde yoksunluğu dışlanmalıdır.'
    ],
    differentialDiagnosis: [
      {
        condition: 'Major Depresif Bozukluk',
        distinguishingFeatures: 'YAB\'da odak geleceğe yönelik felaket senaryolarıdır; MDB\'de geçmişe yönelik pişmanlık, suçluluk ve umutsuzluk öndedir.'
      },
      {
        condition: 'Panik Bozukluk',
        distinguishingFeatures: 'Panik bozuklukta ani paroksismal ataklar ve beklenti anksiyetesi vardır; YAB\'da serbest yüzen, sürekli bir endişe durumu hakimdir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'SSRI (Essitalopram, Paroksetin, Sertralin) veya SNRI (Venlafaksin, Duloksetin). Alternatif: Pregabalin.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Bilişsel Davranışçı Terapi (Belirsizliğe tahammülsüzlük ve bilişsel yeniden yapılandırma).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Benzodiazepinler akut krizde yalnızca çok kısa süreli (en fazla 2-4 hafta) düşünülebilir; tolerans, bağımlılık ve düşme/bilişsel etki riski nedeniyle uzun dönem tedavide önerilmez.',
      'Anksiyolitik etkinin tam yerleşmesi 4-6 hafta sürebilir; başlangıçta geçici anksiyete artışını önlemek için düşük dozla başlanmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR YAB tanısı için en az 6 ay süren çoklu alan endişesi ve ≥3 somatik/bilişsel belirti (çocuklarda ≥1) gerektirir.',
    icd11Notes: 'ICD-11 (6B00) serbest yüzen kaygı veya günlük yaşama yaygın endişe ile otonomik/gerginlik belirtilerini vurgular; süre şartı esnek "birkaç ay veya daha uzun" olarak ifade edilir.',
    references: ['NICE CG113', 'Canadian Anxiety Guidelines (2014)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'panic',
    name: 'Panik Bozukluk ve Agorafobi',
    category: 'Anksiyete Bozuklukları',
    dsmCode: '300.01 (F41.0) / 300.22 (F40.00)',
    icd11Code: '6B01 / 6B02',
    summary: 'Beklenmedik tekrarlayan panik atakları ve atakların ardından gelen sürekli yeni bir atak geçirme kaygısı (beklenti anksiyetesi) veya davranış değişiklikleri.',
    durationRequired: 'En az 1 panik atağını takip eden 1 ay veya daha uzun süreli beklenti kaygısı veya uyumsuz kaçınma davranışı.',
    coreCriteria: [
      'Dakikalar içinde zirveye ulaşan yoğun korku veya dehşet atağı ile aşağıdaki 13 belirtiden en az dördü:',
      '1. Çarpıntı, kalp atışlarını duyumsama veya taşikardi.',
      '2. Terleme.',
      '3. Titreme veya sarsılma hissi.',
      '4. Nefes darlığı veya boğulma hissi.',
      '5. Soluğun tıkanması hissi (hava açlığı).',
      '6. Göğüs ağrısı veya göğüste sıkışma.',
      '7. Mide bulantısı veya karın ağrısı.',
      '8. Baş dönmesi, sersemlik, dengesizlik veya bayılacak gibi olma.',
      '9. Titreme, ürperme veya ateş basması hissi.',
      '10. Parestezi (uyuşma veya karıncalanma duyumu).',
      '11. Derealizasyon (gerçekdışılık) veya depersonalizasyon (kendine yabancılaşma).',
      '12. Kontrolü kaybetme veya çıldırma korkusu.',
      '13. Ölüm korkusu.'
    ],
    exclusions: [
      'Kardiyak nedenler (aritmi, mitral kapak prolapsusu, AKS), pulmoner emboli, hipertiroidizm, feokromositoma dışlanmalıdır.'
    ],
    differentialDiagnosis: [
      {
        condition: 'Akut Koroner Sendrom',
        distinguishingFeatures: 'EKG, kardiyak troponin ve kardiyovasküler risk faktörleri acil serviste değerlendirilmelidir.'
      },
      {
        condition: 'Sosyal Anksiyete Bozukluğu',
        distinguishingFeatures: 'Panik ataklar yalnızca sosyal değerlendirilme ve performans durumlarında tetiklenir; beklenmedik/spontan değildir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'SSRI\'lar (Sertralin, Paroksetin, Sitalopram, Essitalopram) veya SNRI (Venlafaksin). Doz aşamalı artırılmalıdır.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Panik Odaklı BDT (İç algısal maruz bırakma / interoceptive exposure ve felaketleştirici yorumların düzeltilmesi).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Panik hastaları otonomik uyarılmaya duyarlıdır; antidepresan tedavisi genellikle standart başlangıç dozunun yarısıyla (örn. Sertralin 25 mg) başlatılır.',
      'İlk kez ortaya çıkan şiddetli göğüs ağrısı, senkop veya dispne varlığında psikolojik etiketlemeden önce kardiyopulmoner/metabolik aciller ekarte edilmelidir; agorafobi kaçınma döngüsü kırılarak tedavi edilir.'
    ],
    dsm5TrNotes: 'DSM-5-TR panik atak belirleyicisini diğer tanılara da eklenebilir kılar; Panik Bozukluk için yineleyen beklenmedik ataklar + ≥1 ay beklenti kaygısı/kaçınma şarttır.',
    icd11Notes: 'ICD-11 (6B01) agorafobiyi (6B02) ayrı tanımlar; yineleyen beklenmedik panik ataklarını kültürel bağlamla birlikte değerlendirir.',
    references: ['NICE CG113', 'APA Panic Guideline', 'Canadian Anxiety Guidelines (2014)']
  },
  {
    id: 'ocd',
    name: 'Obsesif Kompulsif Bozukluk (OKB)',
    category: 'Obsesif-Kompulsif ve İlişkili Bozukluklar',
    dsmCode: '300.3 (F42)',
    icd11Code: '6B20',
    summary: 'İstenmeden gelen, yineleyici, rahatsız edici düşünceler (obsesyonlar) ve bunları nötralize etmek için yapılan yineleyici davranışlar veya zihinsel eylemler (kompulsiyonlar).',
    durationRequired: 'Obsesyon ve kompulsiyonların günde 1 saatten fazla zaman alması veya belirgin sıkıntıya / işlevsellik kaybına yol açması.',
    coreCriteria: [
      'Obsesyonlar: İstenç dışı gelen, kaygı veya sıkıntıya yol açan yineleyici dürtü, düşünce veya imgeler (örn. bulaşma, simetri/düzen, saldırganlık/zarar verme, kuşku, cinsel veya dini tabular).',
      'Kompulsiyonlar: Obsesyonun yarattığı anksiyeteyi azaltmak veya korkulan bir olayı önlemek amacıyla katı kurallara göre yapılan eylemler (yıkama/temizleme, kontrol etme, sayma, düzenleme, zihinsel tekrarlar).',
      'İçgörü Düzeyi Belirleyicisi: İyi/orta içgörülü, zayıf içgörülü, içgörüsüz/sanrısal inançlı.'
    ],
    exclusions: [
      'Aşırı endişeler YAB ile ilişkili değildir; anoreksiya nevrozada yeme ile, trikotilomanide saç yolma ile sınırlı değildir.'
    ],
    differentialDiagnosis: [
      {
        condition: 'Obsesif Kompulsif Kişilik Bozukluğu (OKKB)',
        distinguishingFeatures: 'OKKB ego-sintoniktir (kişi kurallarından memnundur, doğru olduğuna inanır); OKB ise ego-distoniktir (kişi düşüncelerinden muzdariptir).'
      },
      {
        condition: 'Psikotik Bozukluklar',
        distinguishingFeatures: 'İçgörüsüz OKB sanrıya benzeyebilir; ancak düşüncelerin zihne dışarıdan sokulduğu hissi (düşünce sokulması) şizofreniye özgüdür.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'SSRI\'lar (onaylı üst tedavi dozlarına çıkılarak: örn. Fluoksetin 60 mg, Sertralin 200 mg, Paroksetin 60 mg, Fluvoksamin 300 mg; ruhsat üstü supraterapötik dozlar yalnızca uzman değerlendirmesi, KÜB dışı onay ve yakın EKG/QTc/yan etki takibiyle düşünülür). Dirençte Klomipramin veya düşük doz antipsikotik güçlendirmesi (Aripiprazol, Risperidon).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Maruz Bırakma ve Tepki Önleme (ERP - Exposure and Response Prevention): Kanıt düzeyi en yüksek temel psikoterapi müdahalesidir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'OKB\'de antidepresan yanıtı depresyona kıyasla daha geç ortaya çıkar (tam dozda en az 8-12 hafta değerlendirme gerektirir) ve genellikle onaylı doz aralığının üst sınırlarına ihtiyaç duyulur.',
      'Çocukluk çağında ani başlangıçlı OKB/tik tablolarında PANS/PANDAS ayırıcı tanısı da dahil olmak üzere pediatrik/nörolojik değerlendirme düşünülmelidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR OKB\'yi Anksiyete Bozukluklarından ayrı bir bölümde sınıflandırır; içgörü belirleyicisi ve tik ilişkili alt tip içerir.',
    icd11Notes: 'ICD-11 (6B20) içgörü düzeyini iki kategoride (iyi/orta vs zayıf/yok) sınıflar ve beden odaklı yineleyici davranışlar ile istifleme bozukluğunu aynı spektrumda ayırır.',
    references: ['NICE CG31', 'Canadian OCD Guidelines (2014)', 'APA OCD Guideline & Watch']
  },
  {
    id: 'ptsd',
    name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
    category: 'Travma ve Stresörle İlişkili Bozukluklar',
    dsmCode: '309.81 (F43.10)',
    icd11Code: '6B40',
    summary: 'Gerçek veya tehdit edici ölüm, ağır yaralanma ya da cinsel şiddet olayına maruz kalmanın ardından gelişen yeniden yaşantılama, kaçınma, bilişsel/duygudurum değişiklikleri ve aşırı uyarılmışlık.',
    durationRequired: 'Belirtilerin travmatik olaydan sonra 1 aydan uzun sürmesi (ilk 1 ay içinde Akut Stres Bozukluğu adını alır).',
    coreCriteria: [
      'Kriter A: Travmatik olaya doğrudan maruz kalma, tanık olma, yakınının başına geldiğini öğrenme veya ayrıntılara aşırı maruz kalma.',
      'Kriter B (İstemsiz Girişim / Yeniden Yaşantılama): İstençdışı rahatsız edici anılar, travmatik kabuslar, dissosiyatif tepkiler (flashback\'ler), tetikleyicilerle yoğun psikolojik/fizyolojik tepki.',
      'Kriter C (Kaçınma): Travmayı anımsatan düşünce, anı veya dışsal uyarıcılardan (yer, kişi, konuşma) ısrarlı kaçınma.',
      'Kriter D (Olumsuz Değişiklikler): Travmanın önemli kısımlarını hatırlayamama, kendisi veya dünya hakkında abartılı olumsuz inançlar, yabancılaşma hissi, anhedoni.',
      'Kriter E (Uyarılmışlık ve Tepkisellikte Değişim): İrritabilite ve öfke patlamaları, pervasızca davranışlar, hipervijilans (aşırı tetikte olma), abartılı irkilme tepkisi, uyku bozukluğu.'
    ],
    exclusions: [
      'Maddenin fizyolojik etkilerine veya başka bir tıbbi duruma bağlanamaz.'
    ],
    differentialDiagnosis: [
      {
        condition: 'Akut Stres Bozukluğu',
        distinguishingFeatures: 'Belirtiler travmadan sonraki 3 gün ile 1 ay arasında mevcuttur; 1 ayı aşarsa TSSB tanısı alır.'
      },
      {
        condition: 'Uyum Bozukluğu',
        distinguishingFeatures: 'Stresör hayati tehlike içermeyen olağan yaşam olaylarıdır (boşanma, iş kaybı).'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Travma Odaklı BDT (TF-CBT / CPT / PE) veya EMDR (Göz Hareketleriyle Duyarsızlaştırma ve Yeniden İşleme): VA/DoD 2023 ve NICE kılavuzlarında farmakoterapiye göre öncelikli 1. basamaktır.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'SSRI\'lar (Sertralin, Paroksetin) veya SNRI (Venlafaksin). VA/DoD 2023 kılavuzu Prazosin konusunda kritik bir ayrım yapar: Yalnızca travma ilişkili KABUSLAR için "Zayıf/Koşullu Öneri (Weak For)" sunarken, GENEL/GLOBAL TSSB semptomları için (monoterapi veya ekleme) KULLANILMAMASINI ("Suggests Against") önermektedir.',
        levelOfEvidence: 'Birinci Basamak (SSRI/SNRI) | Zayıf Öneri (Kabuslar) vs Karşı Öneri (Genel TSSB - VA/DoD 2023)'
      }
    ],
    clinicalPearls: [
      'TSSB\'de benzodiazepinler ve kannabis kılavuzlar (VA/DoD 2023, NICE NG116) tarafından etkisiz ve zararlı (bağımlılık, korku sönmesinin engellenmesi) kabul edildiğinden kaçınılmalıdır.',
      'Prazosin yalnızca seçilmiş gece hiperarousal/kabus olgularında değerlendirilmeli (VA PACT 2018 nötr sonuçları sonrası genel TSSB için önerilmez) ve ilk doz senkopu/ortostatik hipotansiyon riski nedeniyle yatmadan hemen önce düşük dozla başlanmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR 4 belirti kümesi (girici anılar, kaçınma, biliş/duygudurumda olumsuz değişimler, aşırı uyarılmışlık) ve dissosiyatif alt tipi tanımlar.',
    icd11Notes: 'ICD-11 (6B40/6B41) TSSB\'yi daha dar 3 çekirdek belirti kümesine odaklar ve ek olarak Karmaşık TSSB (Complex PTSD - 6B41) tanısını ayrı tanımlar.',
    references: ['VA/DoD PTSD CPG (2023 Update)', 'NICE NG116 (2018)', 'WHO ICD-11 (6B40/6B41)']
  },
  {
    id: 'adhd',
    name: 'Erişkin Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '314.0x (F90.x)',
    icd11Code: '6A05',
    summary: 'Gelişimsel düzeye uygun olmayan kalıcı dikkatsizlik, dağınıklık ve/veya hiperaktivite-dürtüsellik örüntüsü.',
    durationRequired: 'En az 6 ay sürmesi ve belirtilerin 12 yaşından önce başlamış olması gerekir (erişkinde en az 5 belirti yeterlidir).',
    coreCriteria: [
      'Dikkatsizlik Kümesi (Erişkinde en az 5 belirti):',
      'Detaylara dikkat edememe, iş veya projelerde dikkatsizce hatalar yapma.',
      'Görev veya etkinliklerde dikkati sürdürmekte zorlanma.',
      'Kendisiyle doğrudan konuşulurken dinlemiyormuş gibi görünme.',
      'Talimatları takip edememe, işyerinde başladığı işleri yarım bırakma.',
      'Görev ve aktiviteleri organize etmekte, planlamakta kronik güçlük.',
      'Sürekli zihinsel çaba gerektiren işlerden kaçınma veya erteleme (prokrastinasyon).',
      'Eşyaları kaybetme (anahtar, telefon, evrak, cüzdan).',
      'Dış uyaranlarla dikkatin kolayca dağılması.',
      'Günlük etkinliklerde unutkanlık (randevuları, faturaları unutma).',
      'Hiperaktivite ve Dürtüsellik Kümesi (Erişkinde en az 5 belirti):',
      'Otururken kıpırdanma, elleri ayakları oynatma, içsel huzursuzluk.',
      'Soru tamamlanmadan yanıtı yapıştırma, başkalarının sözünü kesme, sırasını bekleyememe.'
    ],
    exclusions: [
      'Belirtiler şizofreni veya başka bir psikotik bozukluk gidişinde ortaya çıkmamıştır; anksiyete veya duygudurum bozukluğu ile daha iyi açıklanamaz.'
    ],
    differentialDiagnosis: [
      {
        condition: 'Bipolar Bozukluk',
        distinguishingFeatures: 'DEHB süreklidir ve erken çocukluktan beri vardır; Bipolar bozukluk epizodiktir (ötimik bazal çizgi vardır).'
      },
      {
        condition: 'Madde Kullanım Bozukluğu',
        distinguishingFeatures: 'Erişkin DEHB hastaları sıklıkla kendilerini regüle etmek için aşırı kafein veya nikotin/uyarıcı kullanır; dikkatli ayrım yapılmalıdır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Psikostimulanlar: Metilfenidat (kısa, orta veya uzun etkili OROS formları) veya Deksamfetamin/Lisdeksamfetamin. Yanıtsızlık veya bağımlılık riskinde Atomoksetin (SNRI).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Erişkin DEHB Odaklı Bilişsel Davranışçı Terapi (Zaman yönetimi, organizasyon, erteleme ile başa çıkma stratejileri).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Erişkinlerde hiperaktivite fiziksel koşuşturmadan ziyade içsel huzursuzluk, zihinsel dağınıklık ve dürtüsel kararlarla kendini gösterebilir.',
      'Stimülan başlamadan önce kardiyovasküler öykü (ailede ani kardiyak ölüm, aritmi, yapısal kalp hastalığı), kan basıncı ve nabız kontrol edilmeli; madde suistimali/komorbid bipolarite dışlanmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR erişkinlerde (≥17 yaş) her kümede 5 belirtiyi yeterli görür; başlangıç yaşı <12 yaş ve ≥2 yaşam ortamında bozulma şarttır.',
    icd11Notes: 'ICD-11 (6A05) çocukluktan süreklilik gösteren gelişimsel dikkat/hiperaktivite örüntüsünü tanımlar; baskın görünümleri kodlar.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 (6A05)', 'NICE NG87 ADHD Guideline']
  },
  {
    id: 'borderline',
    name: 'Sınırda (Borderline) Kişilik Bozukluğu',
    category: 'Kişilik Bozuklukları (Küme B)',
    dsmCode: '301.83 (F60.3)',
    icd11Code: '6D10 / Kişilik Güçlüğü',
    summary: 'Kişilerarası ilişkilerde, benlik algısında ve duygulanımda tutarsızlık ve belirgin dürtüsellik ile giden yaygın örüntü.',
    durationRequired: 'Erken erişkinlikte başlayan ve çeşitli koşullar altında ortaya çıkan yaygın örüntü.',
    coreCriteria: [
      'Aşağıdakilerden en az beşinin bulunması:',
      '1. Gerçek ya da hayali bir terk edilmeden kaçınmak için çılgınca çabalar.',
      '2. Gözünde aşırı büyütme (idealizasyon) ve değersizleştirme (devalüasyon) uçları arasında giden dengesiz ilişkiler (bölme / splitting).',
      '3. Kimlik karmaşası: Benlik algısında belirgin ve ısrarlı tutarsızlık.',
      '4. Kendine zarar verme potansiyeli yüksek en az iki alanda dürtüsellik (para harcama, cinsel ilişki, madde, tıkınırcasına yeme, pervasız araç kullanma).',
      '5. Tekrarlayan intihar davranışları, girişimleri veya kendine kıyım (kendini kesme, yakma).',
      '6. Duygulanımda belirgin tepkiselliğe bağlı instabilite (saatler süren yoğun disfori, anksiyete, öfke).',
      '7. Kronik boşluk duygusu.',
      '8. Uygunsuz yoğun öfke veya öfkeyi kontrol edememe.',
      '9. Strese bağlı geçici paranoit düşünceler veya şiddetli dissosiyatif belirtiler.'
    ],
    exclusions: [
      'Madde kötüye kullanımı veya organik beyin patolojisi etkileri dışlanmalıdır.'
    ],
    differentialDiagnosis: [
      {
        condition: 'Bipolar II Bozukluk',
        distinguishingFeatures: 'Bipolar duygudurum dönemleri haftalar/aylar sürer ve içsel biyolojik ritimlerle ilişkilidir; Borderline duygulanım dalgalanmaları dakikalar/saatler içinde ilişkisel tetikleyicilerle (terk edilme) tetiklenir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Yapılandırılmış Psikoterapiler birincil ve temel tedavidir: Diyalektik Davranış Terapisi (DDT / DBT), Mentalizasyon Temelli Terapi (MBT), Şema Odaklı Terapi (SFT) veya Aktarım Odaklı Psikoterapi (TFP).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Çekirdek BPD patolojisi için onaylı ilaç YOKTUR; rutin veya uzun süreli polifarmasiden kaçınılmalıdır. Yalnızca belirgin komorbidite veya akut krizde (kısa süreli) hedef semptom odaklı değerlendirme yapılabilir; valproat üreme çağında kontrendikasyon/kısıtlamalara tabidir ve lamotrijin büyük RKÇ\'de (LABILE) plaseboya üstünlük göstermemiştir.',
        levelOfEvidence: 'Sınırlı / Semptomatik (Komorbidite odaklı)'
      }
    ],
    clinicalPearls: [
      'İlaç tedavisi psikoterapinin yerini tutmaz; acil krizler geçtikten sonra gereksiz ilaçların azaltılarak kesilmesi (deprescribing) planlanmalıdır.',
      'Terapötik sınırların net, şeffaf ve tutarlı çizilmesi tedavi ittifakı ve kriz güvenliğinde kritiktir.'
    ],
    dsm5TrNotes: 'DSM-5-TR Kategorik Bölüm II\'de 9 kriterden ≥5\'ini arar; Bölüm III\'te Alternatif Boyutsal Kişilik Modeli de yer alır.',
    icd11Notes: 'ICD-11 (6D10/6D11.5) ayrı kişilik bozukluğu tipleri yerine şiddet temelli tek tanı + Borderline örüntü belirleyicisi kullanır.',
    references: ['NICE CG78 Borderline Personality Disorder', 'APA BPD Guideline', 'LABILE Trial (Crawford et al., 2018)']
  },
  {
    id: 'delirium',
    name: 'Deliryum (Akut Konfüzyonel Durum)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '293.0 (F05)',
    icd11Code: '6D70',
    summary: 'Dikkat ve farkındalıkta akut başlangıçlı, dalgalanma gösteren bozulma ve bilişsel değişikliklerle seyreden tıbbi acil durum.',
    durationRequired: 'Kısa süre içinde (genellikle saatler veya birkaç gün) gelişir ve gün içinde dalgalanma eğilimindedir.',
    coreCriteria: [
      'Dikkatte bozulma (dikkati odaklama, sürdürme ve kaydırma yetisinde azalma) ve farkındalıkta azalma.',
      'Bilişte ek bozulma (bellek kusuru, yönelim bozukluğu, dil bozukluğu, algı bozukluğu - görsel illüzyon ve halüsinasyonlar).',
      'Akut başlangıç ve gün boyunca (özellikle gece "sundowning") dalgalı seyir.',
      'Doğrudan tıbbi durum, madde zehirlenmesi/yoksunluğu veya ilaç toksisitesinin fizyolojik sonucu olduğuna dair kanıt.'
    ],
    exclusions: [
      'Önceden var olan koma durumunda açıklanamaz; hafif evre demans deliryum için risk faktörüdür ancak deliryumla karıştırılmamalıdır.'
    ],
    subtypesOrSpecifiers: [
      'Hiperaktif (Ajitasyon, halüsinasyon, çekilme)',
      'Hipoaktif (Uyuşukluk, apati, sedasyon - en sık atlanan formdur)',
      'Karma Tip (Gündüz hipoaktif, gece hiperaktif)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Demans (Majör Nörobilişsel Bozukluk)',
        distinguishingFeatures: 'Demans aylar/yıllar içinde sinsi ilerler, dikkat erken evrede korunur; deliryum akut saatler/günler içinde başlar ve dikkat ilk bozulan alandır.'
      },
      {
        condition: 'Akut Psikoz',
        distinguishingFeatures: 'Psikozda yönelim ve dikkat genellikle korunur, görselden ziyade işitsel halüsinasyonlar öndedir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Etiyolojinin Tespiti ve Düzeltilmesi (Enfeksiyon, elektrolit, hipoksi, idrar retansiyonu, antikolinerjik ilaçların kesilmesi).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Çevresel ve Destekleyici Müdahaleler (Re-oryantasyon, gün ışığı, saat/takvim, gözlük/işitme cihazının takılması, uyku hijyeni).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Antipsikotikler deliryumun rutin tedavisi DEĞİLDİR (klinik seyri veya mortaliteyi iyileştirmez). Yalnızca altta yatan neden ve çevresel önlemlerle kontrol edilemeyen ciddi tehlike/distres varsa en düşük etkin dozda çok kısa süreli düşünülür; Parkinson/Lewy Cisimcikli Demansta tipik ve çoğu yüksek potensli antipsikotikten KAÇINILMALIDIR. Benzodiazepinler (alkol/sedatif yoksunluğu hariç) deliryumu kötüleştirir.',
        levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (Kısıtlı/Semptomatik)'
      }
    ],
    clinicalPearls: [
      'Deliryum mortalitesi yüksek bir tıbbi acildir; temel tedavi altta yatan enfeksiyon, hipoksi, metabolik/elektrolit bozukluğu ve suçlu ilaçların saptanıp düzeltilmesidir.',
      'Hipoaktif deliryum yaşlılarda sıklıkla depresyonla karıştırılır ve saptanamazsa prognozu daha kötüdür.',
      'Antikolinerjik yük ve polifarmasi deliryumun en sık iyatrojenik nedenlerindendir.'
    ],
    dsm5TrNotes: 'DSM-5-TR dikkat ve farkındalıkta saatler/günler içinde akut ve dalgalı bozulmayı + en az 1 ek bilişsel kusuru zorunlu kılar.',
    icd11Notes: 'ICD-11 (6D70) deliryumu etiyolojiye göre (madde dışı fizyolojik, madde entoksikasyonu, madde yoksunluğu, çoklu/belirsiz) kodlar.',
    references: ['NICE CG103 Delirium', 'SIGN 157 Delirium', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'bipolar2',
    name: 'Bipolar II Bozukluk (Hipomani + Depresyon)',
    category: 'Duygudurum Bozuklukları',
    dsmCode: '296.89 (F31.81)',
    icd11Code: '6A61',
    summary: 'En az bir hipomanik atak ve en az bir majör depresif atak ile karakterizedir; hiçbir zaman tam manik atak yaşanmamıştır.',
    durationRequired: 'Hipomani için en az 4 ardışık gün; Depresif atak için en az 2 hafta.',
    coreCriteria: [
      'En az 1 Hipomanik Atak (En az 4 gün süren kabarmış, taşkın veya irritabl duygudurum + amaca yönelik etkinlik artışı; işlevsellikte açık değişim ancak hastaneye yatış gerektirmez, psikotik özellik içermez).',
      'En az 1 Majör Depresif Atak (En az 2 hafta süren çökkün duygudurum veya anhedoni + en az 4 ek vejetatif/bilişsel semptom).',
      'Hiçbir zaman tam bir Manik Atak (en az 7 gün veya yatış gerektiren) geçirilmemiş olması.',
      'Semptomlar veya ataklar arası dalgalanma klinik açıdan belirgin sıkıntıya veya işlevsellikte bozulmaya yol açar.'
    ],
    exclusions: [
      'Ataklar şizoaffektif bozukluk, şizofreni veya diğer psikotik bozukluklarla daha iyi açıklanamaz.',
      'Belirtiler bir maddenin (örn. antidepresan kesilmesi, kokain, steroid) doğrudan fizyolojik etkilerine bağlanamaz.'
    ],
    subtypesOrSpecifiers: [
      'Mevcut Atak: Hipomanik / Depresif',
      'Anksiyeteli Sıkıntı ile (With Anxious Distress)',
      'Karma Özellikli (With Mixed Features)',
      'Hızlı Döngülü (Rapid Cycling: Yılda ≥4 atak)',
      'Mevsimsel Örüntülü (Seasonal Pattern)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Bipolar I Bozukluk',
        distinguishingFeatures: 'Bipolar I\'de en az 1 manik dönem vardır (≥7 gün veya hastaneye yatış veya psikotik özellik). Bipolar II\'de psikoz veya yatış hipomanide ASLA bulunmaz (varsa Bipolar I olur).'
      },
      {
        condition: 'Majör Depresif Bozukluk',
        distinguishingFeatures: 'MDB\'de hipomanik öykü yoktur. Antidepresan yanıtında taşkınlık/irritabilite sorgulanmalıdır.'
      },
      {
        condition: 'Sınırda (Borderline) Kişilik Bozukluğu',
        distinguishingFeatures: 'BPD\'de duygudurum saatler içinde stresörle değişir; Bipolar II atakları günlerce sürer ve otonomik semptomlar eşlik eder.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Bipolar II Akut Depresyon: Ketiapin 1. sıra; Lityum, Lamotrijin veya seçilmiş saf Bipolar II depresyon olgularında (kılavuzlar arası görüş ayrılığı bulunmakla birlikte CANMAT) yakın hipomani takibiyle sertralin/bupropion değerlendirilebilir; hızlı döngü/karma özellikte antidepresandan kaçınılmalıdır.',
        levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'İdame Tedavi: Ketiapin, Lityum ve Lamotrijin (özellikle depresif nükslerin önlenmesinde). Bipolar I\'den farklı olarak Bipolar II\'de antidepresan monoterapisi konusunda kılavuzlar arasında tartışma olmakla birlikte, pek çok uzman güvenlik için duygudurum dengeleyici şemsiyesi altında veya tercihen duygudurum dengeleyici monoterapisi ile başlamayı önerir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Bipolar II hastaları yaşamlarının büyük bölümünü depresif dönemlerde geçirir; hipomanik dönemler sıklıkla "verimli ve enerjik günler" olarak algılanıp bildirilmeyebilir.',
      'Bipolar II\'de intihar riski yüksektir; uzun depresif yük ve karma özellikler mutlaka taranmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR Bipolar II için ≥4 gün hipomani + ≥2 hafta majör depresif atak gerektirir ve yaşam boyu tam mani öyküsünü dışlar.',
    icd11Notes: 'ICD-11 (6A61) hipomanide belirgin enerji artışı + duygudurum değişiminin "birkaç gün" sürmesini arar; sabit 4 gün sınırını esnetir.',
    references: ['CANMAT/ISBD Bipolar Guidelines (2018)', 'NICE CG185', 'Parker et al. Consensus Study (2017)']
  },
  {
    id: 'schizoaffective',
    name: 'Şizoaffektif Bozukluk',
    category: 'Psikotik Bozukluklar',
    dsmCode: '295.70 (F25.0 / F25.1)',
    icd11Code: '6A21',
    summary: 'Şizofreninin A ölçütü semptomları ile birlikte majör duygudurum atağının (depresif veya manik) eşzamanlı bulunduğu ve duygudurum atağı yokken en az 2 hafta süren sanrı/halüsinasyon dönemi olan bozukluk.',
    durationRequired: 'Duygudurum belirtileri olmaksızın en az 2 hafta boyunca belirgin sanrı veya varsanıların sürmesi.',
    coreCriteria: [
      'Kesintisiz bir hastalık dönemi sırasında majör duygudurum atağı (depresif veya manik) ile birlikte Şizofreni A ölçütünün karşılanması.',
      'Hastalığın ömür boyu süresi içinde, belirgin bir duygudurum atağının (depresif veya manik) bulunmadığı EN AZ 2 HAFTA süresince sanrılar veya varsanıların bulunması (Kilit Ölçüt).',
      'Majör duygudurum atağı ölçütlerini karşılayan belirtilerin, hastalığın aktif ve rezidüel dönemlerinin toplam süresinin çoğunluğunda bulunması.',
      'Madde veya genel tıbbi duruma bağlı olmama.'
    ],
    exclusions: [
      'Madde kötüye kullanımı veya genel tıbbi duruma bağlı değildir.'
    ],
    subtypesOrSpecifiers: [
      'Bipolar Tip (Bir manik veya karma atak varsa)',
      'Depresif Tip (Yalnızca majör depresif ataklar varsa)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Psikotik Özellikli Bipolar I veya Majör Depresyon',
        distinguishingFeatures: 'Psikotik duygudurum bozukluklarında psikoz SADECE duygudurum atağı varken görülür. Şizoaffektifte ise duygudurum düzeldiğinde en az 2 hafta psikoz tek başına devam eder.'
      },
      {
        condition: 'Şizofreni',
        distinguishingFeatures: 'Şizofrenide duygudurum atakları toplam hastalık süresinin azınlığında kalır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Bipolar Tip: Paliperidon (FDA onaylı tek monoterapi) veya diğer ikinci kuşak antipsikotikler + Duygudurum dengeleyici (Lityum / Valproat).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Depresif Tip: Atipik Antipsikotik + Antidepresan kombinasyonu.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Klinik tanıda temel ayrım sorusu: "Duygudurum belirtilerinin tamamen yatıştığı dönemde en az 2 hafta tek başına sanrı veya varsanı sürdü mü?"'
    ],
    dsm5TrNotes: 'DSM-5-TR şizoafektif tanı için duygudurum belirtilerinin toplam hastalık süresinin çoğunluğunda (>%50) bulunmasını ve ≥2 hafta psikoz-only pencereyi şart koşar.',
    icd11Notes: 'ICD-11 (6A21) duygudurum ve şizofreni belirtilerinin aynı epizod içinde eşzamanlı ve belirgin olarak birlikte bulunmasını esas alır.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 (6A21)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'delusional',
    name: 'Sanrılı (Hezeyanlı) Bozukluk',
    category: 'Psikotik Bozukluklar',
    dsmCode: '297.1 (F22)',
    icd11Code: '6A24',
    summary: 'En az 1 ay süren bir veya daha fazla sanrının varlığı ile karakterize; şizofreni A ölçütünün karşılanmadığı ve sanrının etkisi dışında işlevselliğin belirgin bozulmadığı tablo.',
    durationRequired: 'En az 1 ay boyunca süren bir veya daha fazla sanrı.',
    coreCriteria: [
      'En az 1 ay süren bir veya daha fazla sanrının varlığı.',
      'Şizofreni A ölçütü hiçbir zaman karşılanmamıştır. Not: Varsanılar varsa bile belirgin değildir ve sanrı temasıyla ilişkilidir (ör. parazit sanrısına eşlik eden böcek gezme hissi; baskın/bağımsız işitsel veya görsel varsanılar beklenmez).',
      'Sanrının veya sonuçlarının doğrudan etkisi dışında işlevsellik belirgin olarak bozulmamıştır ve davranışlar açıkça tuhaf ya da garip değildir.',
      'Varsa duygudurum atakları sanrılı dönemlerin süresine göre kısa sürmüştür.'
    ],
    exclusions: [
      'Madde, ilaç veya tıbbi duruma bağlı değildir.'
    ],
    subtypesOrSpecifiers: [
      'Erotomanik Tip (Yüksek statülü birinin kendine aşık olduğuna inanma)',
      'Büyüklük (Grandiöz) Tipi (Özel yetenek, keşif veya statü)',
      'Kıskançlık (Othello Sendromu) Tipi (Eşin sadakatsizliğine sarsılmaz inanç)',
      'Kötülük Görme (Persekütuvar) Tipi (En sık görülen form)',
      'Somatik Tip (Bedenin koktuğu, parazit olduğu, çürüdüğü sanrısı - Ekbom)',
      'Karma veya Belirlenmemiş Tip'
    ],
    differentialDiagnosis: [
      {
        condition: 'Paranoid Şizofreni',
        distinguishingFeatures: 'Şizofrenide bizar sanrılar, belirgin işitsel halüsinasyonlar, dağınık konuşma ve negatif semptomlar eşlik eder; sanrılı bozuklukta sanrılar daha sistematiktir ve genel kişilik/işlevsellik korunur.'
      },
      {
        condition: 'Demans (Alzheimer vb.)',
        distinguishingFeatures: 'Kognitif testlerde bozulma (MMSE/MoCA) eşlik eder.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'İkinci Kuşak Antipsikotikler (Aripiprazol, Risperidon, Paliperidon). Tedaviye uyum en büyük zorluktur; terapötik ittifak sanrıyı doğrudan sorgulamadan kurulmalıdır.',
        levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'Hekim asla sanrıyı onaylamamalı ancak hastayla doğrudan inatlaşarak sanrıyı çürütmeye de çalışmamalıdır ("Bu durumun sizi ne kadar yorduğunu ve kaygılandırdığını anlıyorum" yaklaşımı).'
    ],
    dsm5TrNotes: 'DSM-5-TR (2022) en az 1 ay süren bir veya daha fazla sanrıyı arar; şizofreni Kriter A hiç karşılanmamıştır ve sanrı alanı dışında işlevsellik büyük ölçüde korunur.',
    icd11Notes: 'ICD-11 (6A24) en az 3 ay süren (kültürel bağlama uymayan) sanrıyı temel alır; eşlik eden belirgin varsanı veya dezorganizasyon bulunmamasını vurgular.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 (6A24)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'pdd',
    name: 'İnatçı Depresif Bozukluk (Distimi)',
    category: 'Duygudurum Bozuklukları',
    dsmCode: '300.4 (F34.1)',
    icd11Code: '6A72',
    summary: 'En az 2 yıl boyunca (çocuk/ergenlerde 1 yıl) günün büyük bölümünde çökkün duygudurum ve kronik depresif semptomlar.',
    durationRequired: 'Erişkinlerde en az 2 yıl boyunca kesintisiz devam etmesi (semptomsuz dönem 2 ayı geçemez).',
    coreCriteria: [
      'En az 2 yıl boyunca günün büyük bölümünde, günlerin çoğunda çökkün duygudurum.',
      'Depresyondayken şunlardan en az ikisinin varlığı: İştah azalması/artması, insomni/hipersomni, düşük enerji/yorgunluk, düşük benlik saygısı, zayıf konsantrasyon/karar verme güçlüğü, umutsuzluk hissi.',
      '2 yıllık süre boyunca belirtilerin olmadığı dönem hiçbir zaman 2 aydan uzun sürmemiştir.',
      'Klinik olarak belirgin sıkıntı veya mesleki/toplumsal işlevsellikte bozulma.'
    ],
    exclusions: [
      'Hiçbir zaman manik veya hipomanik atak yaşanmamıştır.',
      'Tıbbi durum veya madde kullanımına bağlanamaz.'
    ],
    subtypesOrSpecifiers: [
      'Erken Başlangıçlı (21 yaşından önce)',
      'Geç Başlangıçlı (21 yaş ve sonrası)',
      'Sürekli Majör Depresif Atak ile ("Çifte Depresyon / Double Depression")'
    ],
    differentialDiagnosis: [
      {
        condition: 'Majör Depresif Bozukluk',
        distinguishingFeatures: 'MDB epizodiktir; distimi ise kişinin temel kişilik yapısı haline gelmiş gibi algılanan kronik, düşük şiddetli seyir gösterir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'SSRI veya SNRI antidepresanlar. Yanıt oranı epizodik MDB\'ye göre daha yavaş gelişebilir; en az 8-12 hafta beklenmelidir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Kişilerarası İlişkiler Terapisi (KİT) ve CBASP (Kognitif Davranışçı Kişilerarası Sistem Terapisi - kronik depresyon için özel geliştirilmiştir).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'Hastalar sıklıkla "Ben kendimi bildim bileli böyleyim, bu benim karakterim" derler; kanıta dayalı psikoterapi (CBASP/BDT/KİT) ve gerektiğinde farmakoterapi ile anlamlı iyileşme sağlanabilir.'
    ],
    dsm5TrNotes: 'DSM-5-TR önceki "Distimik Bozukluk" ve "Kronik Majör Depresyon" tanımlarını İnatçı Depresif Bozukluk (≥2 yıl; çocuk/ergende ≥1 yıl) altında birleştirir.',
    icd11Notes: 'ICD-11 (6A72) Distimik Bozukluk için ≥2 yıl süren kalıcı çökkün duygudurumu (ilk 2 yılda MDB eşiğine ulaşmayan) kodlar.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 (6A72)', 'CANMAT MDD 2023 Update (2024)']
  },
  {
    id: 'social_anxiety',
    name: 'Sosyal Anksiyete Bozukluğu (Sosyal Fobi)',
    category: 'Anksiyete & Travma',
    dsmCode: '300.23 (F40.10)',
    icd11Code: '6B04',
    summary: 'Başkaları tarafından incelenebilecek olduğu bir ya da birden fazla toplumsal durumda belirgin korku ya da kaygı duyma.',
    durationRequired: 'Korku, kaygı veya kaçınma en az 6 aydır devam ediyor olmalıdır.',
    coreCriteria: [
      'Başkaları tarafından değerlendirilebilecek olduğu durumlara ilişkin belirgin korku veya kaygı (sosyal etkileşimler, gözlenme, başkaları önünde bir eylem gerçekleştirme).',
      'Birey, olumsuz olarak değerlendirilecek (küçük düşecek, mahcup olacak, reddedilecek) şekilde davranmaktan veya anksiyete belirtileri (kızarma, titreme, terleme) göstermekten korkar.',
      'Toplumsal durumlar neredeyse her zaman korku veya kaygı doğurur.',
      'Toplumsal durumlardan kaçınılır ya da yoğun korkuyla katlanılır.',
      'Korku veya kaygı, toplumsal durumun gerçek tehlikesiyle ve sosyokültürel bağlamla orantısızdır.'
    ],
    exclusions: [
      'Madde etkisi veya tıbbi duruma bağlanamaz; agorafobi, panik bozukluk veya beden algısı bozukluğu ile daha iyi açıklanamaz.'
    ],
    subtypesOrSpecifiers: [
      'Yalnızca Performans ile Kısıtlı (Topluluk önünde konuşma veya sunum yapma ile sınırlı)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Çekingen (Kaçıngan) Kişilik Bozukluğu',
        distinguishingFeatures: 'Çekingen KB daha yaygın, derin ve erken başlangıçlıdır; sıklıkla sosyal fobi ile komorbid seyreder ve spektrumun ağır ucu kabul edilir.'
      },
      {
        condition: 'Agorafobi',
        distinguishingFeatures: 'Agorafobide temel korku panik belirtileri geliştiğinde kaçamamak veya yardım bulamamaktır; sosyal fobide ise temel korku başkalarınca olumsuz değerlendirilmek/küçük düşmektir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Yaygın tip: SSRI (Sertralin, Paroksetin, Essitalopram) veya SNRI (Venlafaksin). Yalnızca performans tipi: Durumsal Beta-bloker (Propranolol 10-40 mg, olaydan 1 saat önce).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Sosyal Anksiyete için Bilişsel Davranışçı Terapi (Maruz bırakma / Exposure, video geribildirim, dikkat odaklama eğitimi).',
        levelOfEvidence: 'NICE CG159 Birinci Sıra Öneri'
      }
    ],
    clinicalPearls: [
      'Performans anksiyetesinde düşük doz Propranolol periferik otonomik semptomları (titreme, taşikardi, terleme) azaltabilir; astım, bradikardi ve hipotansiyon kontrendikasyonları mutlaka dışlanmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR yalnızca performansla kısıtlı belirleyicisini ekler ve yetişkinlerde de ≥6 ay süre şartını korur.',
    icd11Notes: 'ICD-11 (6B04) sosyal etkileşim, gözlenme ve performans korkularını içerir; korkunun olumsuz değerlendirilme/küçük düşme odaklı olmasını vurgular.',
    references: ['NICE CG159 Social Anxiety Disorder', 'Canadian Anxiety Guidelines (2014)', 'APA DSM-5-TR (2022)']
  },
  {
    id: 'agoraphobia',
    name: 'Agorafobi',
    category: 'Anksiyete & Travma',
    dsmCode: '300.22 (F40.00)',
    icd11Code: '6B02',
    summary: 'Panik benzeri belirtiler veya çaresizlik durumunda kaçmanın zor olabileceği veya yardım sağlanamayabileceği 5 durumdan en az 2\'sinde belirgin korku veya kaygı duyma.',
    durationRequired: 'En az 6 aydır sürmesi.',
    coreCriteria: [
      'Şu 5 durumdan en az 2\'sinde belirgin korku veya kaygı:\n 1) Toplu taşıma araçlarını kullanma,\n 2) Açık alanlarda bulunma (otoparklar, köprüler),\n 3) Kapalı alanlarda bulunma (mağazalar, sinema),\n 4) Sırada bekleme veya kalabalıkta bulunma,\n 5) Tek başına evin dışında olma.',
      'Kaçmanın zor olabileceği veya panik benzeri belirtiler çıktığında yardım alamayacağı düşüncesiyle bu durumlardan kaçınma.',
      'Bu durumlar neredeyse her zaman korku/kaygı tetikler ve durumlardan kaçınılır ya da bir eşlikçiye ihtiyaç duyulur.'
    ],
    exclusions: [
      'Özgül fobi, sosyal fobi, OKB veya beden dismorfik bozukluğuna bağlanamaz.'
    ],
    subtypesOrSpecifiers: [
      'Panik Bozukluk Eşlik Eden / Etmeyen'
    ],
    differentialDiagnosis: [
      {
        condition: 'Panik Bozukluk',
        distinguishingFeatures: 'DSM-5\'te agorafobi bağımsız bir tanı olmuştur; panik atak olmaksızın da agorafobi gelişebilir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'İn vivo (Canlı) Aşamalı Maruz Bırakma Terapisi (Exposure).',
        levelOfEvidence: 'NICE CG113 / APA Birinci Sıra Öneri'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'SSRI (Sertralin, Essitalopram) veya SNRI.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'Agorafobide kaçınma davranışı kısa süreli rahatlama sağladığı için pekişir; güvenlik davranışlarının kademeli azaltılması maruz bırakma tedavisinin temelidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR agorafobiyi Panik Bozukluktan bağımsız ayrı bir tanı olarak kodlar (5 ortamdan ≥2\'si, ≥6 ay).',
    icd11Notes: 'ICD-11 (6B02) çoklu kamusal/açık/kapalı ortamlarda panik veya yetersizlik korkusuyla kaçınmayı tanımlar; panik bozukluk eşliği ayrı kodlanır.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 (6B02)', 'NICE CG113']
  },
  {
    id: 'antisocial',
    name: 'Antisosyal Kişilik Bozukluğu (ASPD)',
    category: 'Kişilik Bozuklukları',
    dsmCode: '301.7 (F60.2)',
    icd11Code: '6D10 / 6D11',
    summary: '15 yaşından beri süregelen, başkalarının haklarını hiçe sayma ve çiğneme ile karakterize yaygın örüntü; en az 18 yaşında olma şartı.',
    durationRequired: '15 yaşından beri süregelmesi ve tanı konabilmesi için en az 18 yaşında olunması (15 yaşından önce davranım bozukluğu kanıtı şarttır).',
    coreCriteria: [
      'Şu 7 kriterden en az üçü:\n 1) Yasalara aykırı davranışlar sergileme ve tutuklanmaya yol açan eylemleri tekrarlama,\n 2) Kişisel çıkar veya zevk için sürekli yalan söyleme, takma isimler kullanma veya dolandırıcılık,\n 3) Dürtüsellik veya geleceği tasarlayamama,\n 4) Yineleyen kavgalar ve saldırganlıkla belirlenen hırçınlık,\n 5) Kendi veya başkalarının güvenliğini pervasızca hiçe sayma,\n 6) Bir işi sürekli götürememe veya mali yükümlülükleri yerine getirmeme (sorumsuzluk),\n 7) Başkasına zarar verdiğinde kayıtsız kalma veya rasyonelleştirme (vicdan azabı / pişmanlık duymama).',
      'Birey en az 18 yaşındadır.',
      '15 yaşından önce başlayan Davranım Bozukluğu (Conduct Disorder) kanıtı vardır.'
    ],
    exclusions: [
      'Yalnızca şizofreni veya bipolar mani gidişi sırasında ortaya çıkmaz.'
    ],
    subtypesOrSpecifiers: [
      'Psikopati Özellikli (Yüzeysel cazibe, empati yoksunluğu, pişmanlık eksikliği)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Madde Kullanım Bozuklukları',
        distinguishingFeatures: 'Madde bağımlılığında suç eylemleri çoğunlukla madde teminine yöneliktir; ASPD\'de remisyon döneminde de hak ihlalleri devam eder.'
      },
      {
        condition: 'Narsisistik Kişilik Bozukluğu',
        distinguishingFeatures: 'NPD\'de fiziksel şiddet ve yasal suç daha nadirdir; statü ve hayranlık arayışı öndedir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Yapılandırılmış BDT veya Şema Terapi (Grup terapisinde kurallar net olmalı, suistimal ve manipülasyon sınırlandırılmalıdır).',
        levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'ASPD için onaylı ilaç yoktur; eşlik eden agresyon ve dürtüsellik için Duygudurum Dengeleyiciler (Valproat, Lityum) veya Düşük Doz Atipik Antipsikotikler.',
        levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi / Semptomatik'
      }
    ],
    clinicalPearls: [
      '15 yaşından önce Davranım Bozukluğu öyküsü kanıtı yoksa teknik olarak ASPD tanısı konmaz.',
      'Suistimal ve yönlendirme riski nedeniyle bağımlılık potansiyeli yüksek ilaçların (benzodiazepinler, stimülanlar) reçetelenmesinde son derece sıkı klinik sınırlar gözetilmelidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR ≥18 yaş + 15 yaş öncesi Davranım Bozukluğu kanıtı şart koşar; Bölüm III alternatif modelde psikopati belirleyicisi yer alır.',
    icd11Notes: 'ICD-11 (6D10/6D11) ayrı ASPD kategorisi yerine Kişilik Bozukluğu şiddeti + Dissosyallik ve Dürtüsellik/Disinhibisyon özellik belirleyicilerini kullanır.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 (6D10/6D11)', 'NICE CG77 Antisocial Personality Disorder']
  },
  {
    id: 'anorexia',
    name: 'Anoreksiya Nervoza (AN)',
    category: 'Yeme Bozuklukları',
    dsmCode: '307.1 (F50.01 / F50.02)',
    icd11Code: '6B80',
    summary: 'Gereksinimlere göre enerji alımını kısıtlama, belirgin düşük vücut ağırlığı, kilo almaktan aşırı korkma ve beden imgesinde ciddi bozukluk.',
    durationRequired: 'En az 3 ay süresince kısıtlayıcı veya tıkınırcasına yeme/çıkarma davranışları.',
    coreCriteria: [
      'Yaş, cinsiyet, gelişimsel basamak ve fiziksel sağlık bağlamında belirgin düşük vücut ağırlığına yol açacak biçimde enerji alımının kısıtlanması (erişkinlerde sıklıkla BKİ < 18.5 kg/m² referans alınır; ancak tek başına sabit eşik yerine bireysel gelişim eğrisi ve fiziksel sağlık esas alınır).',
      'Belirgin düşük vücut ağırlığına rağmen kilo almaktan veya şişmanlamaktan aşırı korkma ya da kilo almayı engelleyici sürekli davranışlar.',
      'Bireyin vücut ağırlığını veya biçimini algılama şeklinde bozukluk, ağırlığın öz-değerlendirme üzerinde orantısız etkisi veya düşük kilonun ciddiyetini inkar etme.'
    ],
    exclusions: [
      'Kanser, hipertiroidi, malabsorpsiyon gibi kilo kaybına yol açan genel tıbbi durumların dışlanması.'
    ],
    subtypesOrSpecifiers: [
      'Kısıtlayıcı Tip (Son 3 ayda diyet, oruç ve aşırı egzersiz; tıkınma/çıkarma atağı yok)',
      'Tıkınırcasına Yiyip / Çıkaran Tip (Kusma, laksatif, diüretik suistimali)',
      'Ağırlık Şiddeti: Hafif (BKİ ≥17), Orta (16-16.99), Ağır (15-15.99), Aşırı Ağır (BKİ < 15)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Bulimiya Nervoza',
        distinguishingFeatures: 'Bulimiya hastalarının vücut ağırlığı NORMAL veya hafif fazladır (BKİ ≥ 18.5). Anoreksiya için düşük kilo şarttır.'
      },
      {
        condition: 'Majör Depresif Bozukluk',
        distinguishingFeatures: 'Depresyonda iştahsızlık vardır ancak kilo alma korkusu veya beden algı bozukluğu yoktur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Tıbbi Stabilizasyon ve Beslenme Rehabilitasyonu (Yeniden Besleme / Refeeding Sendromu - hipofosfatemi riskine dikkat!). Hedef haftalık 0.5-1 kg artış.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Hayati)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Ergenlerde Aile Temelli Tedavi (FBT / Maudsley Modeli); Erişkinlerde BDT-E (Yeme Bozuklukları için Geliştirilmiş BDT).',
        levelOfEvidence: 'NICE NG69 / APA Birinci Sıra Öneri'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Tek başına farmakoterapi kilo restorasyonu sağlamaz ve düşük kiloda antidepresanların etkinliği sınırlıdır. Seçilmiş dirençli erişkin olgularda düşük doz Olanzapin (2.5-10 mg/gün) kilo artışında mütevazı destek sağlayabilir (ruhsat dışı / off-label kullanım, somatik ve QT izlemi gerektirir).',
        levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi (Yardımcı/Mütevazı Etki)'
      }
    ],
    clinicalPearls: [
      'Anoreksiya nervoza tıbbi risk ve mortalitesi (aritmi, elektrolit imbalansı, intihar) yüksek bir bozukluktur; bradikardi, hipotansiyon, hipotermi veya ciddi düşük BKİ hastaneye yatış ve tıbbi stabilizasyon gerektirir.',
      'Refeeding Sendromu: Kronik açlıkta hızlı karbonhidrat yüklemesi hipofosfatemi, hipokalemi ve hipomagnezemiye yol açarak kalp yetmezliği/aritmi gelişebilir; fosfat ve elektrolitler yakından izlenmelidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR amenore şartını kaldırmış; düşük kilo ağırlık şiddetini erişkin BKİ düzeyine göre derecelendirir.',
    icd11Notes: 'ICD-11 (6B80) düşük kiloyu BKİ <18.5 kg/m² (ergenlerde <5. persentil) olarak tanımlar ve ciddi düşük kilo (<14.0 kg/m²) kategorisini ayırır.',
    references: ['NICE NG69 Eating Disorders', 'APA Eating Disorders Guideline (2023)', 'Attia et al. Am J Psychiatry (2019)']
  },
  {
    id: 'bulimia',
    name: 'Bulimiya Nervoza (BN)',
    category: 'Yeme Bozuklukları',
    dsmCode: '307.51 (F50.2)',
    icd11Code: '6B81',
    summary: 'Yineleyen tıkınırcasına yeme nöbetleri ve kilo almayı önlemek için uygunsuz telafi edici davranışlar (kusma, laksatif, aşırı egzersiz).',
    durationRequired: 'Tıkınırcasına yeme ve telafi edici davranışların en az 3 ay boyunca haftada en az bir kez olması.',
    coreCriteria: [
      'Yineleyen tıkınırcasına yeme nöbetleri (Benzer sürede çoğu insanın yiyebileceğinden belirgin fazla miktarda yeme ve yeme kontrolünü kaybetme hissi).',
      'Kilo almayı önlemek için uygunsuz ödünleyici davranışlar (kendi kendini kusturma, laksatif, lavman, diüretik suistimali, aşırı egzersiz).',
      'Öz-değerlendirmenin vücut biçimi ve ağırlığından aşırı biçimde etkilenmesi.',
      'Bozukluk yalnızca anoreksiya nervoza dönemleri sırasında ortaya çıkmaz (BKİ normal sınırlardadır).'
    ],
    exclusions: [
      'Anoreksiya nervoza dışlanmalıdır (düşük kilo varsa tanı Anoreksiya tıkınan/çıkaran tip olur).'
    ],
    subtypesOrSpecifiers: [
      'Hafif (Haftada 1-3 telafi atağı)',
      'Orta (Haftada 4-7 atak)',
      'Ağır (Haftada 8-13 atak)',
      'Aşırı (Haftada ≥14 atak)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Tıkınırcasına Yeme Bozukluğu (BED)',
        distinguishingFeatures: 'BED\'de telafi edici çıkarma (kusma/laksatif) davranışları YOKTUR.'
      },
      {
        condition: 'Anoreksiya Nervoza',
        distinguishingFeatures: 'Bulimiya hastalarının vücut ağırlığı normal veya üzerindedir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Yeme Bozuklukları İçin Bilişsel Davranışçı Terapi (CBT-ED / BDT-E) erişkinlerde en güçlü ilk sıra tedavidir; ergenlerde Aile Temelli Tedavi (FBT).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Fluoksetin (60 mg/gün hedef doz): Bulimiya Nervoza\'da tıkınma ve telafi davranışlarını azaltmada FDA onaylı antidepresandır (psikoterapiye ek veya erişilemediğinde); yanıt bireyseldir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      }
    ],
    clinicalPearls: [
      'Russell Belirtisi: El sırtında tekrarlayan kendini kusturmaya bağlı kallus ve sıyrıklar.',
      'Kusmaya bağlı hipokalemi, metabolik alkaloz, diş minesi erozyonu ve parotis hipertrofisi taranmalıdır.',
      'Bupropion, bulimiya ve anoreksiya nervozada nöbet eşiğini düşürdüğü için KONTRENDİKEDİR.'
    ],
    dsm5TrNotes: 'DSM-5-TR şiddet derecelendirmesini haftalık uygunsuz telafi edici davranış sıklığına göre yapar (≥3 ay boyunca ≥1/hafta).',
    icd11Notes: 'ICD-11 (6B81) tıkınma-telafi sıklığını ≥1 ay boyunca haftada en az 1 kez olarak tanımlar; öznel kontrol kaybını vurgular.',
    references: ['NICE NG69 Eating Disorders', 'APA Eating Disorders Guideline (2023)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'somatic',
    name: 'Somatik Belirti Bozukluğu (SSD)',
    category: 'Somatoform & İlişkili',
    dsmCode: '300.82 (F45.1)',
    icd11Code: '6C20',
    summary: 'Sıkıntı veren veya günlük yaşamı aksatan bir veya daha fazla bedensel belirti ile bu belirtilere yönelik aşırı ve orantısız düşünce, kaygı ve davranışlar.',
    durationRequired: 'Herhangi bir bedensel belirti sürekli mevcut olmasa da belirtili olma durumu tipik olarak 6 aydan uzun sürer.',
    coreCriteria: [
      'Sıkıntı veren veya günlük yaşamı belirgin derecede aksatan bir veya daha fazla bedensel belirti.',
      'Bedensel belirtiler veya bunlarla ilişkili sağlık kaygılarıyla ilgili aşırı düşünce, duygu veya davranışlar:\n 1) Belirtilerin ciddiyetine ilişkin orantısız ve kalıcı düşünceler,\n 2) Sağlık veya belirtiler hakkında sürekli yüksek düzeyde anksiyete,\n 3) Bu belirtilere veya sağlık kaygılarına aşırı zaman ve enerji harcanması.',
      'Bedensel belirti tıbbi olarak açıklansın veya açıklanmasın bu tanı konabilir.'
    ],
    exclusions: [
      'Hastalık Kaygısı Bozukluğu (belirti yok veya minimaldir; sadece hastalık kapma korkusu vardır).'
    ],
    subtypesOrSpecifiers: [
      'Baskın Ağrı ile (Ağrı Bozukluğu)',
      'Kalıcı (Persistan - 6 aydan uzun şiddetli seyir)',
      'Hafif / Orta / Ağır'
    ],
    differentialDiagnosis: [
      {
        condition: 'Hastalık Kaygısı Bozukluğu (Hipokondriyazis)',
        distinguishingFeatures: 'Hastalık kaygısında ya hiç somatik belirti yoktur ya da çok hafiftir (örn. nabız sayma); Somatik Belirti Bozukluğunda ise hastayı tüketen gerçek bir bedensel belirti (ağrı, nefes darlığı, uyuşma) vardır.'
      },
      {
        condition: 'Konversiyon Bozukluğu (Fonksiyonel Nörolojik)',
        distinguishingFeatures: 'Nörolojik anatomik yollarla uyumsuz istemli motor veya duyusal kayıp (felç, yalancı nöbet) vardır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Tek Bir Birincil Hekimle Düzenli Randevular (Semptoma göre değil takvime bağlı örn. ayda 1 kontrol; gereksiz invaziv tetkik ve ameliyatların önlenmesi).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Temel Klinik İlke)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Somatik Belirtiler için BDT (Belirtilere odaklanmayı azaltma, aktivite çizelgeleme, bedensel duyumların felaketleştirilmesini yeniden yapılandırma).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Eşlik eden anksiyete/depresyon veya santral ağrı sensitizasyonu için SNRI (Duloksetin, Milnasipran) veya Pregabalin.',
        levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'Asla "Sizin hiçbir şeyiniz yok, hepsi psikolojik" denmemelidir; hastanın yaşadığı ağrı ve sıkıntı gerçektir. Terapötik hedef organik tetkikleri gereksiz yinelemeden işlevselliği desteklemektir.'
    ],
    dsm5TrNotes: 'DSM-5-TR belirtinin tıbbi olarak açıklanabilir olup olmamasından ziyade belirtilere eşlik eden orantısız bilişsel, duygusal ve davranışsal yükü esas alır.',
    icd11Notes: 'ICD-11 (6C20) Bedensel Sıkıntı Bozukluğu (Bodily Distress Disorder) adını kullanır ve hafif/orta/ağır şiddet derecelerini ayırır.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 (6C20)', 'Kaplan & Sadock Comprehensive Textbook']
  },
  {
    id: 'alcohol_use',
    name: 'Alkol Kullanım Bozukluğu (AUD)',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '303.90 / 305.00 (F10.xx)',
    icd11Code: '6C40',
    summary: 'Klinik olarak belirgin bozulma veya sıkıntıya yol açan, son 12 aylık dönemde en az 2 kriterin karşılandığı problemli alkol kullanım örüntüsü.',
    durationRequired: 'Son 12 ay içinde en az 2 kriterin karşılanması.',
    coreCriteria: [
      '12 aylık dönemde şu 11 kriterden en az ikisi:\n 1) Tasarlandığından daha büyük miktarlarda veya uzun sürede alkol alma,\n 2) Bırakmak veya denetlemek için sürekli istek veya boşa çıkan çabalar,\n 3) Alkol elde etmek, kullanmak veya etkisinden kurtulmak için çok zaman harcama,\n 4) Şiddetli alkol aşermesi (craving),\n 5) İşte, okulda veya evdeki temel yükümlülükleri yerine getirememe,\n 6) Alkolün yol açtığı toplumsal/kişilerarası sorunlara rağmen kullanıma devam etme,\n 7) Önemli etkinlikleri alkol kullanımı yüzünden bırakma veya azaltma,\n 8) Fiziksel olarak tehlikeli durumlarda yineleyici biçimde alkol alma (örn. araç kullanma),\n 9) Fiziksel veya psikolojik soruna yol açtığını bilmesine rağmen sürdürme,\n 10) Tolerans gelişimi (aynı etki için belirgin artmış miktara ihtiyaç),\n 11) Yoksunluk (Withdrawal) belirtileri veya yoksunluğu gidermek için alkol/benzo alma.'
    ],
    exclusions: [
      'Sosyal veya kültürel kabul gören hafif kullanım kriterleri karşılamaz.'
    ],
    subtypesOrSpecifiers: [
      'Hafif (2-3 belirti)',
      'Orta (4-5 belirti)',
      'Ağır (6 veya daha fazla belirti)',
      'Erken Remisyonda (3-12 ay belirtisiz) / Sürekli Remisyonda (≥12 ay)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Bipolar Bozukluk ve Öz-Tedavi (Self-Medication)',
        distinguishingFeatures: 'Mani veya depresyon dönemlerinde aşırı alkol kullanımı sekonder olabilir; primer duygudurum atağının ayrımı esastır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Nüks Önleme / Aşerme Azaltma: Naltrekson (50 mg/gün - opioid almayanlarda), Akamprosat (karaciğer yetmezliğinde güvenli), Disülfiram (kararlı ve motivasyonu yüksek hastalarda caydırıcı).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Akut Detoksifikasyon & Yoksunluk: Diazepam veya Klordiazepoksit (karaciğer yetersizliğinde Lorazepam/Oksazepam; CIWA-Ar takibine uygun protokol). Wernicke ensefalopatisinden şüphelenildiğinde veya riskli hastada parenteral yüksek doz Tiamin (B1) derhal başlanır; ancak hayatı tehdit eden hipoglisemi varsa glukoz tedavisi tiamin beklenerek GECİKTİRİLMEZ (tiamin glukozla eşzamanlı veya hemen ardından uygulanır).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Hayati)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Motivasyonel Görüşme (Motivational Interviewing), BDT ve yapılandırılmış nüks önleme programları.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'Wernicke Triadı (konfüzyon, ataksi, okülomotor bulgular) olguların yalnızca küçük bir kısmında tam bulunur; şüphede yüksek doz parenteral tiamin geciktirilmemeli, ancak akut hipoglisemide dekstroz infüzyonu da asla durdurulmamalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR bağımlılık ve kötüye kullanımı tek spektrumda (11 kriter: Hafif 2-3, Orta 4-5, Ağır ≥6) birleştirir.',
    icd11Notes: 'ICD-11 (6C40) Zararlı Alkol Kullanımı ve Alkol Bağımlılığı ayrımını korur; bağımlılık için temel olarak 3 çekirdek özellik kümesini (kontrol kaybı, öncelik, fizyolojik nöroadaptasyon) esas alır.',
    references: ['ASAM Alcohol Withdrawal Clinical Guideline (2020)', 'EFNS Wernicke Encephalopathy Guidelines (2010)', 'Canadian AUD Guideline (2023)']
  },
  {
    id: 'insomnia',
    name: 'İnsomni (Uykusuzluk) Bozukluğu',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '307.42 (F51.01)',
    icd11Code: '7A00',
    summary: 'Uyku için yeterli fırsat olmasına karşın uykuya dalma, uykuyu sürdürme veya sabah erken uyanmada güçlük ve gün içi işlevsellik bozulması.',
    durationRequired: 'Haftada en az 3 gece ortaya çıkması ve en az 3 aydır sürmesi.',
    coreCriteria: [
      'Aşağıdaki belirtilerden biri veya daha fazlası ile karakterize uyku miktarı veya kalitesinden belirgin yakınma:\n 1) Uykuya dalmada güçlük (çocuklarda yatıştırıcı olmadan uyuyamama),\n 2) Uykuyu sürdürmede güçlük (sık uyanma veya uyandıktan sonra tekrar dalamama),\n 3) Sabah erkenden uyanma ve tekrar uyuyamama (terminal insomni).',
      'Uyku bozukluğu gün içinde klinik açıdan belirgin sıkıntıya veya yorgunluk, dikkat azalması, irritabilite gibi işlevsellik bozulmasına yol açar.',
      'Uyku güçlüğü haftada en az 3 gece ortaya çıkar ve en az 3 aydır mevcuttur.',
      'Uyku için yeterli fırsat ve koşulların varlığına rağmen ortaya çıkar.'
    ],
    exclusions: [
      'Narkolepsi, obstrüktif uyku apnesi veya sirkadiyen ritim bozukluğuna bağlanamaz; madde etkisine bağlı değildir.'
    ],
    subtypesOrSpecifiers: [
      'Epizodik (1-3 ay)',
      'Kalıcı (≥3 ay)',
      'Tekrarlayıcı (Yılda ≥2 epizod)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Obstrüktif Uyku Apne Sendromu (OUAS)',
        distinguishingFeatures: 'Horlama, tanıklı apne, sabah baş ağrısı ve aşırı gündüz uykululuğu öndedir. Polisomnografi gereklidir.'
      },
      {
        condition: 'Huzursuz Bacaklar Sendromu (RLS)',
        distinguishingFeatures: 'İstirahatle gelen bacaklarda karşı konulmaz hareket ettirme isteği ve hareketle rahatlama.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'İnsomni için Bilişsel Davranışçı Terapi (CBT-I): Uyku kısıtlaması, uyaran kontrolü, uyku hijyeni ve bilişsel yeniden yapılandırma tüm kılavuzlarda 1. sıradır. Uyku kısıtlama bileşeni bipolar bozuklukta (mani tetiklenmesi), epilepside, tedavi edilmemiş uyku apnesinde ve yüksek düşme riskinde modifiye edilmeli/kaçınılmalıdır.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Kısa süreli değerlendirilebilecek seçenekler: Düşük doz Doksepin (uyku sürdürme), melatonin agonistleri veya dual oreksin reseptör antagonistleri (ülke ruhsat/erişim durumuna göre), kısa süreli Z-ilaçları (Zopiklon/Zolpidem ≤2-4 hafta; bağımlılık ve kompleks uyku davranışı riski). Trazodon primer insomni için ruhsat dışı (off-label) olup uzun dönem etkinliği zayıftır.',
        levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'Uyaran Kontrolü: "Yatakta yaklaşık 20 dakika içinde uyuyamazsanız kalkın, loş ışıkta sakin bir etkinliğe geçin ve uykunuz geldiğinde yatağa dönün."',
      'Sedatif-hipnotiklerde yaşlılarda düşme/deliryum riski ve parasomni (uykuda yürüme/araç kullanma) uyarıları mutlaka göz önünde bulundurulmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR birincil/ikincil insomni ayrımını kaldırarak komorbid durumlardan bağımsız İnsomni Bozukluğu tanısını kodlar (≥3 gece/hafta, ≥3 ay).',
    icd11Notes: 'ICD-11 (7A00) Kronik İnsomni (≥3 ay) ile Kısa Süreli İnsomniyi (7A01, <3 ay) ayrı sınıflar.',
    references: ['ESR/European Insomnia Guideline (2023)', 'AASM Chronic Insomnia Guideline', 'VA/DoD Insomnia Guideline']
  },
  ...MOOD_PSYCHOTIC_ANXIETY_OCD_DISORDERS,
  ...TRAUMA_DISSOC_PERSONALITY_DISORDERS,
  ...EATING_SOMATIC_ADDICTION_DISORDERS,
  ...NEUROCOG_NEURODEV_SLEEP_SYNDROMES,
  ...CHILD_ADOLESCENT_DISORDERS,
  ...IMPULSE_ADDICTION_SLEEP_DISORDERS,
  ...NEUROPSYCH_SEXUAL_PERINATAL_DISORDERS
];
