import { ClinicalGuideline } from '../types';
import { ANXIETY_TRAUMA_NEURODEV_GUIDELINES } from './guidelines/anxietyTraumaNeurodevGuidelines';
import { EATING_SLEEP_BPD_SELFHARM_GUIDELINES } from './guidelines/eatingSleepBpdSelfHarmGuidelines';
import { ADDICTION_EMERGENCY_NEUROPSYCH_GUIDELINES } from './guidelines/addictionEmergencyNeuropsychGuidelines';

export const CLINICAL_GUIDELINES_DATA: ClinicalGuideline[] = [
  {
    id: 'mdd-guideline',
    title: 'Majör Depresif Bozukluk Tedavi Kılavuzu',
    shortTitle: 'MDD Kılavuzu',
    category: 'Duygudurum Bozuklukları',
    sourceReference: 'CANMAT 2023 Update (Lam et al., Can J Psychiatry 2024; DOI: 10.1177/07067437241245384) / NICE NG222 & TPD Konsensüsü',
    lastUpdated: '2024 (CANMAT 2023 Güncellemesi)',
    evidenceCertainty: 'Yüksek (Çoklu RKÇ ve Meta-Analiz — Kılavuz Birinci Basamak)',
    recommendationStrength: 'Güçlü Öneri (Psikoterapi / 2. Kuşak Antidepresan)',
    regionalDifferences: 'NICE NG222 hafif depresyonda ilaç dışı yaklaşımları öncelerken CANMAT 2023/2024 orta-ağır depresyonda eşdeğer 1. basamak antidepresan/psikoterapi sunar; esketamin ruhsat ve erişim koşulları ülkeye göre değişir.',
    executiveSummary: 'Majör depresyon tedavisinde orta-ağır olgularda birinci basamak kanıta dayalı psikoterapi (BDT/KİT) ve/veya ikinci kuşak antidepresan monoterapisidir (SSRI/SNRI/Vortioksetin/Bupropion). Hafif depresyonda NICE psikoeğitim, aktif izlem ve düşük yoğunluklu psikoterapiyi ilaçtan önce değerlendirir. 4-6 haftalık yeterli dozda yetersiz yanıtta doz optimizasyonu, güçlendirme (atipik antipsikotik veya lityum) ya da antidepresan değişimi uygulanır.',
    diagnosticWorkup: [
      'Not: Aşağıdaki laboratuvar ve EKG incelemeleri tüm sunumlarda zorunlu evrensel tarama değildir; klinik öykü, fizik muayene, yaş/risk profili ve ayırıcı tanı endikasyonuna göre seçilir.',
      'Tam Kan Sayımı (CBC) ve Sedimentasyon / CRP (organik veya inflamatuar kuşku varsa)',
      'Tiroid Fonksiyon Testleri (TSH, Serbest T4 — gizli hipotiroidi kuşkusu/taraması)',
      'Serum B12 Vitamini ve Folat düzeyi (risk veya nöropsikiyatrik kuşku varsa)',
      'Açlık Kan Şekeri, Serum Elektrolitleri (Na, K, Ca) ve Karaciğer/Böbrek Fonksiyonları (bazal/farmakoterapi planına göre)',
      'EKG (özellikle QTc takibi, 50 yaş üstü veya kardiyovasküler risk taşıyan hastalar)'
    ],
    corePrinciples: [
      'Antidepresan etkinliğini değerlendirmek için genellikle en az 4-6 hafta terapötik hedef dozda beklenmelidir; ilaç uyumu doğrulanmadan erken kesilmemelidir.',
      'İlk 2-4 haftada klinik belirtilerde erken iyileşme görülmesi daha olumlu yanıt olasılığıyla ilişkilidir; hiç kıpırdama olmaması doz optimizasyonu veya tedavi planının yeniden gözden geçirilmesini gerektirir.',
      'İlk epizodda remisyon sağlandıktan sonra nüksü önlemek için tedavi genellikle en az 6-9 ay aynı terapötik dozda sürdürülmelidir.',
      'Antidepresan Kesimi (Maudsley Deprescribing Guidelines 2024 / NICE NG222): Uzun süreli kullanımda SERT reseptör doluluğundaki hiperbolik eğri nedeniyle son mg basamaklarında kademeli/orantılı (hiperbolik %10-%25) azaltım uygulanmalı; kesilme belirtileri depresyon relapsı ile karıştırılmamalıdır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'İlk Basamak: Monoterapi Başlangıcı',
        indication: 'Orta ve ağır şiddette unipolar majör depresyon',
        recommendation: 'Birinci basamak SSRI, SNRI, Vortioksetin veya Bupropion monoterapisi başlanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (CANMAT 2023 / NICE NG222)',
        options: [
          {
            name: 'Essitalopram / Sertralin',
            classType: 'SSRI',
            dosageGuide: 'Essitalopram: 10-20 mg/gün; Sertralin: 50-200 mg/gün',
            clinicalNote: 'Etkinlik-tolerabilite dengesi nedeniyle sık tercih edilen ilk basamak seçenekleridir. Emzirme döneminde düşük anne sütü geçişi nedeniyle Sertralin sık seçilir; gebelikte bireysel yarar-risk ve önceki yanıt birlikte değerlendirilir.'
          },
          {
            name: 'Venlafaksin / Duloksetin',
            classType: 'SNRI',
            dosageGuide: 'Venlafaksin XR: 75-225 mg/gün; Duloksetin: 30-60 mg/gün',
            clinicalNote: 'Ağrılı somatik yakınmaları, diyabetik nöropatisi veya fibromiyaljisi olan depresif hastalarda avantaj sağlayabilir; kan basıncı izlenmelidir.'
          },
          {
            name: 'Vortioksetin',
            classType: 'Multimodal Antidepresan',
            dosageGuide: '10-20 mg/gün',
            clinicalNote: 'Bilişsel yakınmaların eşlik ettiği veya cinsel yan etkiden kaçınılmak istenen erişkinlerde bir seçenektir.'
          },
          {
            name: 'Bupropion XL',
            classType: 'NDRI',
            dosageGuide: '150-300 mg/gün',
            clinicalNote: 'Enerji azlığı, hipersomni ve cinsel yan etki hassasiyetinde avantajlıdır. Nöbet öyküsü ve bulimia/anoreksiya nervozada KONTRENDİKEDİR.'
          }
        ],
        durationBeforeSwitch: '4 - 6 Hafta (Terapötik hedef dozda)',
        decisionPoints: [
          'Tam Yanıt: İdame fazına geç, aynı dozda genellikle en az 6-9 ay devam et.',
          'Kısmi Yanıt: Dozu tolere edilebilen hedef sınıra optimize et veya Güçlendirme (Adım 2) düşün.',
          'Yanıtsızlık: İlaç uyumunu doğrula; bipolar spektrum/organik komorbiditeyi yeniden değerlendir; farklı sınıftan ajana geçiş yap.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: Doz Artırımı veya Güçlendirme (Augmentasyon)',
        indication: 'Terapötik dozda 4-6 hafta denenmesine rağmen kısmi yanıt veren olgular',
        recommendation: 'Atipik antipsikotik (Aripiprazol, Ketiapin, Brekspiprazol) veya Lityum ile güçlendirme yapılması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (CANMAT 2023 — Kaynak-özgül derece)',
        options: [
          {
            name: 'Aripiprazol Augmentasyonu',
            classType: 'D2 Parsiyel Agonist',
            dosageGuide: '2 - 5 mg/gün (Maks 10-15 mg/gün; depresyon ek tedavisinde düşük doz)',
            clinicalNote: 'CANMAT 2023 kendi kanıt ölçeğinde yüksek destekli ve çoklu RKÇ meta-analizlerinde güçlü bir güçlendirme seçeneğidir (not: Aripiprazol STAR*D çalışmasında yer almamıştır; STAR*D basamaklarında bupropion, buspiron, lityum ve T3 değerlendirilmiştir). Akatizi izlenmelidir.'
          },
          {
            name: 'Lityum Karbonat Augmentasyonu',
            classType: 'Duygudurum Dengeleyici',
            dosageGuide: 'Hedef serum düzeyi genellikle 0.6 - 0.8 mEq/L (600-900 mg/gün tipik aralık)',
            clinicalNote: 'Geleneksel güçlendirme ajanıdır (STAR*D basamağında da yer almıştır). Duygudurum bozukluklarında özkıyım riski azalması ile en güçlü gözlemsel kanıtlara sahiptir; ancak akut güvenlik planının yerini tutmaz. Renal ve tiroid izlemi şarttır.'
          },
          {
            name: 'Ketiapin XR Augmentasyonu',
            classType: 'Atipik Antipsikotik',
            dosageGuide: '150 - 300 mg/gün (Gece tek doz)',
            clinicalNote: 'Şiddetli uykusuzluk ve anksiyetenin eşlik ettiği seçilmiş olgularda etkilidir. Metabolik ve sedasyon riski izlenmelidir.'
          }
        ],
        durationBeforeSwitch: '2 - 4 Hafta (Güçlendirme yanıtı değerlendirmesi)',
        decisionPoints: [
          'Güçlendirme ile remisyon sağlandıysa mevcut rejim klinik izlem altında sürdürülür ve periyodik yarar-risk değerlendirilir.',
          'Yanıtsızlık devam ediyorsa Tedaviye Dirençli Depresyon (TRD) protokolüne geçilir.'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Üçüncü Basamak: Tedaviye Dirençli Depresyon (TRD) Protokolü',
        indication: 'En az iki farklı antidepresanın yeterli doz, süre ve uyumda denenmesine rağmen remisyon/yanıt sağlanamaması',
        recommendation: 'Esketamin nazal sprey, EKT (Elektrokonvülsif Terapi) veya rTMS değerlendirmesi.',
        evidenceGrade: 'Yüksek Klinik Etkinlik / Kılavuz Önerisi',
        options: [
          {
            name: 'Elektrokonvülsif Terapi (EKT)',
            classType: 'Nörostimülasyon',
            dosageGuide: 'Genellikle haftada 2-3 seans, toplam 6-12 seans (klinik yanıta göre)',
            clinicalNote: 'Yüksek intihar riski, psikotik depresyon, beslenme/sıvı reddi ile giden katatoni ve ağır TRD olgularında hızlı ve yüksek remisyon olasılığı sunan temel somatik tedavidir.'
          },
          {
            name: 'Esketamin Nazal Sprey',
            classType: 'NMDA Reseptör Antagonisti',
            dosageGuide: '56 mg veya 84 mg haftada 2 kez (indüksiyon), oral antidepresan eşliğinde klinikte gözetim altında',
            clinicalNote: 'Hızlı etki başlangıcı sunabilir; ruhsat ve klinik erişim koşulları ülkeye göre değişir. Uygulama sonrası en az 2 saat kan basıncı, sedasyon ve dissosiyasyon izlemi şarttır.'
          },
          {
            name: 'MAO İnhibitörleri (Moklobemid veya Tranilsipromin)',
            classType: 'Monoamin Oksidaz İnhibitörü',
            dosageGuide: 'Moklobemid: 300 - 600 mg/gün (geri dönüşümlü RIMA); Tranilsipromin erişime göre uzman takibinde',
            clinicalNote: 'Atipik/dirençli depresyonda seçenektir. İrreversibl MAOI\'lerde sıkı tiramin diyeti ve tüm MAOI\'lerde serotonerjik/sempatomimetik ilaçlarla yıkama süresi şarttır.'
          }
        ],
        durationBeforeSwitch: 'Klinik yanıta göre 4-6 hafta',
        decisionPoints: [
          'Tedaviye dirençli olgularda tanı mutlaka revize edilmeli: Bipolar II, sınırda kişilik patolojisi, gizli alkol/madde kötüye kullanımı veya uyku apnesi araştırılmalıdır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Uygun doz, yeterli süre (en az 4-6 hafta) ve doğrulanmış uyumla uygulanmış en az iki farklı antidepresan denemesine klinik yanıt alınamaması (TRD).',
      nextSteps: [
        'Organik faktörleri yeniden dışla (tiroid hastalığı, anemi/B12 eksikliği, OSA, madde/ilaç etkisi).',
        'Hasta uyumunu doğrula.',
        'Bipolar spektrum olasılığını sorgula (hipomani öyküsü, ailede bipolarite varlığı).',
        'EKT, rTMS veya uzman merkezde esketamin gibi ileri tedavileri planla.'
      ]
    },
    specialPopulations: [
      {
        population: 'Gebelik ve Emzirme Döneminde Depresyon',
        recommendation: 'Karar bireysel yarar-risk dengesiyle verilir: Sertralin özellikle emzirme döneminde anne sütüne düşük geçişi ve geniş güvenlik verisi nedeniyle sık tercih edilir; gebe kalmadan önce başka bir SSRI\'ya iyi yanıt varsa ani değişim nüks riskini artırabilir. Paroksetinde erken gebelik kardiyovasküler malformasyon sinyali nedeniyle ek özen gösterilir.'
      },
      {
        population: 'Geriatrik Depresyon',
        recommendation: 'SIADH/hiponatremi riski nedeniyle Na takibi yapılmalıdır. Antikolinerjik yükü düşük olan Essitalopram veya Sertralin tercih edilir; sitalopram/essitalopramda yaşlı üst doz ve QTc sınırları gözetilmelidir.'
      },
      {
        population: 'Koroner Arter Hastalığı Olanlar',
        recommendation: 'Sertralin (SADHART çalışması verisiyle) sık tercih edilen seçeneklerdendir. QTc uzatan veya antikolinerjik/kardiyotoksik olan TSA’lardan kaçınılmalıdır.'
      }
    ],
    clinicalPearls: [
      'İlk 2 haftada hiç erken iyileşme görülmemesi 6-8 haftalık yanıt olasılığının daha düşük olduğuna işaret edebilir; ancak uyum ve ek stresörler gözden geçirilmeden erken değişiklik yapılmamalıdır.',
      'Tedavinin ilk haftalarında enerji artışı duygudurum düzelmesinden önce gelebilir; özellikle gençlerde ve yüksek riskli hastalarda yakın klinik izlem önemlidir.'
    ]
  },
  {
    id: 'bipolar-guideline',
    title: 'Bipolar Bozukluk Akut Mani ve İdame Tedavi Kılavuzu',
    shortTitle: 'Bipolar Bozukluk Kılavuzu',
    category: 'Duygudurum Bozuklukları',
    sourceReference: 'CANMAT / ISBD 2018 & 2023 Bipolar II Güncellemesi (PMC11058959), NICE CG185 & EMA/MHRA/TİTCK Valproat Önlemleri',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (Akut Mani, Bipolar I/II Depresyon ve İdame İçin Birinci Basamak Kılavuz Kanıtları)',
    recommendationStrength: 'Güçlü Öneri (Lityum / Atipik Antipsikotik / Lamotrijin İdame)',
    regionalDifferences: 'Kadınlarda PPP tüm Avrupa ve Türkiye\'de (EMA/MHRA/TİTCK) zorunludur; Birleşik Krallık MHRA ek olarak <55 yaş kadın ve erkek başlangıçlarında iki uzman imzalı onay uygular. EMA, TİTCK ve MHRA erkeklerde gözlemsel potansiyel baba maruziyeti sinyali nedeniyle kesim sonrası ≥3 ay kontrasepsiyon + sperm bağışı yasağı öngörür; ABD FDA temel olarak gebelik teratojenitesi/migren kontrendikasyonunu vurgular.',
    executiveSummary: 'Bipolar I ve Bipolar II ayrı klinik stratejiler gerektirir: Bipolar I bozuklukta antidepresan monoterapisi manik kayma ve hızlı döngülülük riski nedeniyle önerilmez; Bipolar II akut depresyonunda ise CANMAT/ISBD 2023 güncellemesine (https://pmc.ncbi.nlm.nih.gov/articles/PMC11058959/) göre tek birinci basamak ajan ketiapindir (ikinci basamakta lityum, lamotrijin, EKT, seçilmiş non-mikst sertralin/venlafaksin, ek bupropion ve lumateperon yer alır). Akut manide birinci basamak Lityum, Valproat veya Atipik Antipsikotiklerdir; idamede Lityum, Ketiapin veya Lamotrijin standart seçeneklerdir.',
    diagnosticWorkup: [
      'Serum Lityum Düzeyi (Lityum başlanacaksa başlangıç Kreatinin, GFR, TSH, Kalsiyum, EKG ve Gebelik Testi)',
      'Valproat başlanacaksa: Karaciğer Enzimleri (AST, ALT), Tam Kan Sayımı (Trombosit sayımı) ve Gebelik Testi',
      'İdrarda Madde Taraması (Amfetamin, kokain, esrar kaynaklı sekonder maninin ekarte edilmesi)',
      'Metabolik Panel: Açlık Kan Şekeri, HbA1c ve Lipid Profili'
    ],
    corePrinciples: [
      'Akut manide hasta antidepresan kullanıyorsa derhal kesilmelidir!',
      'Hafif-orta manide monoterapi (Lityum, Valproat veya 2. Kuşak Antipsikotik) yeterli olabilirken, şiddetli veya psikotik manide ikili kombinasyon (Lityum/Valproat + Antipsikotik) başlanmalıdır.',
      'Bipolar I depresyonda SSRI monoterapisi VERİLMEZ (Ketiapin, Lurasidon, Kariprazin, Lityum veya Olanzapin-Fluoksetin tercih edilir). Bipolar II depresyonunda CANMAT/ISBD 2023 tek birinci basamak ajan olarak ketiapini önerir; sertralin/venlafaksin yalnızca mikst özellik taşımayan seçilmiş olgularda ikinci basamak ve hipomani/manik kayma açısından sıkı izlemle değerlendirilir.',
      'İdame fazında Bipolar I\'de lityum/ketiapin/aripiprazol/lamotrijin, Bipolar II\'de CANMAT/ISBD 2023 birinci basamak olarak ketiapin, lityum ve lamotrijin öne çıkar.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Akut Mani ve Mikst Epizod Tedavisi',
        indication: 'DSM-5 kriterlerine göre mani veya hipomani epizodu',
        recommendation: 'Antidepresanları kes; Lityum veya Valproat + Atipik Antipsikotik (Olanzapin, Risperidon, Ketiapin veya Aripiprazol) başla.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (CANMAT / NICE / APA)',
        options: [
          {
            name: 'Lityum Karbonat',
            classType: 'Klasik Duygudurum Dengeleyici',
            dosageGuide: 'Başlangıç 600-900 mg/gün; Akut manide hedef serum düzeyi: 0.8 - 1.2 mEq/L',
            clinicalNote: 'Öforik klasik manide, ailede lityum yanıtı olanlarda ve uzun dönem profilakside en güçlü kanıt birikimine sahip seçeneklerden biridir.'
          },
          {
            name: 'Sodyum Valproat / Divalproeks',
            classType: 'Antikonvülsan Duygudurum Dengeleyici',
            dosageGuide: '20 mg/kg/gün yükleme dozu; Hedef serum düzeyi: 50 - 100 mcg/mL',
            clinicalNote: 'Mikst epizodlarda, disforik manide, hızlı döngülü olgularda ve kafa travması/komorbid madde öyküsünde tercih edilen seçenektir. Doğurganlık çağındaki kadınlarda PPP olmadan KONTRENDİKEDİR; EMA/TİTCK/MHRA önlemleri çerçevesinde erkeklerde potansiyel gözlemsel riske karşı tedavi boyunca ve kesim sonrası ≥3 ay etkili kontrasepsiyon + sperm bağışı yasağı önerilir (MHRA ayrıca <55 yaşta iki uzman onayı arar). Hastalar uzmana danışmadan valproatı ASLA aniden kesmemelidir.'
          },
          {
            name: 'Olanzapin / Risperidon / Ketiapin',
            classType: 'Atipik Antipsikotik',
            dosageGuide: 'Olanzapin: 10-20 mg/gün; Risperidon: 2-6 mg/gün; Ketiapin: 400-800 mg/gün',
            clinicalNote: 'Ajitasyon ve psikotik semptomları hızla baskılayabilir.'
          }
        ],
        durationBeforeSwitch: '1 - 2 Hafta (Akut semptom kontrolü)',
        decisionPoints: [
          'Semptomlar kontrol altına alındıktan sonra remisyon sağlanırsa idame dozlarına titre edilir.',
          'Yetersiz yanıtta ikili kombinasyon (Lityum + Antipsikotik veya Valproat + Antipsikotik) denenir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Bipolar Depresyon Tedavisi',
        indication: 'Bipolar I veya Bipolar II bozukluk zemininde majör depresif epizod',
        recommendation: 'Ketiapin monoterapi, Lurasidon, Kariprazin veya Lityum; idamede/nüks önlemede Lamotrijin eklenmesi.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (CANMAT/ISBD)',
        options: [
          {
            name: 'Ketiapin (Seroquel / XR)',
            classType: 'Atipik Antipsikotik',
            dosageGuide: '300 mg/gün (Akut bipolar depresyon hedef dozu)',
            clinicalNote: 'Bipolar I ve II depresyonunda tek ajan olarak en yüksek kanıta sahip seçeneklerden biridir.'
          },
          {
            name: 'Lurasidon',
            classType: 'Atipik Antipsikotik',
            dosageGuide: '20 - 80 mg/gün (En az ~350 kalorilik yemekle birlikte alınmalıdır)',
            clinicalNote: 'Kilo ve metabolik açıdan görece nötr profili nedeniyle öne çıkar; gebelik kararı eski harf kategorileri yerine güncel insan/hayvan verisi ve bireysel yarar-risk değerlendirmesiyle verilir.'
          },
          {
            name: 'Lamotrijin (Lamictal)',
            classType: 'Antikonvülsan',
            dosageGuide: 'Başlangıç 25 mg/gün, 2 haftada bir yavaş titrasyon; Hedef: 100-200 mg/gün (valproatla yarı doz)',
            clinicalNote: 'Stevens-Johnson sendromunu (SJS) önlemek için yavaş artırılmalı, ≥5 yarı ömür ara verilirse baştan titre edilmelidir. Akut manide etkisizdir, bipolar depresyon nüksünü önlemede etkilidir.'
          }
        ],
        durationBeforeSwitch: '4 - 6 Hafta',
        decisionPoints: [
          'Bipolar I depresyonda antidepresan monoterapisi verilmemelidir. Bipolar II akut depresyonunda CANMAT/ISBD 2023 tek birinci basamak olarak ketiapin önerir; ikinci basamakta lityum, lamotrijin, EKT, seçilmiş non-mikst sertralin/venlafaksin, ek bupropion ve lumateperon yer alır (daima hipomanik kayma riski izlenmelidir).'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Uzun Dönem İdame Fazı',
        indication: 'Epizod sonrası profilaksi ve nükslerin önlenmesi',
        recommendation: 'Lityum monoterapisi (Hedef serum: genellikle 0.6 - 0.8 mEq/L) veya tolere edilen başarılı akut rejimin devamı.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (İdame Standardı)',
        options: [
          {
            name: 'Lityum Karbonat',
            classType: 'Duygudurum Dengeleyici',
            dosageGuide: 'Serum düzeyi: genellikle 0.6 - 0.8 mEq/L (Her 3-6 ayda bir kontrol)',
            clinicalNote: 'Mani ve depresyon nükslerini azaltır; gözlemsel çalışmalarda intihar riskinde anlamlı azalma ile ilişkilidir.'
          }
        ],
        durationBeforeSwitch: 'Uzun dönem / Hekim değerlendirmesiyle sürekli idame',
        decisionPoints: [
          'İlacın aniden kesilmesi manik "rebound" atağını tetikler. Kesilecekse haftalar-aylar içinde kademeli azaltılmalıdır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Lityum ve Valproat terapötik düzeylerinde denenmesine ve atipik antipsikotik kombinasyonuna rağmen atakların tekrarlaması.',
      nextSteps: [
        'Tiroid fonksiyonlarını (TSH) ve ilaç düzeylerini kontrol et.',
        'Klozapin eklenmesini değerlendir (dirençli bipolar olgularda seçenek).',
        'EKT protokolünü değerlendir.'
      ]
    },
    specialPopulations: [
      {
        population: 'Üreme Çağındaki Kadın ve Erkek Hastalar',
        recommendation: 'Valproat doğurganlık çağındaki kadınlarda Gebelik Önleme Programı (PPP) olmaksızın kontrendikedir; EMA, TİTCK ve MHRA erkek hastalarda da potansiyel nörogelişimsel risk sinyaline (kesin nedensellik kanıtlanmamış olsa da) karşı tedavi süresince ve kesim sonrası en az 3 ay etkili kontrasepsiyon ile sperm bağışı yasağı önerir (Birleşik Krallık MHRA ayrıca <55 yaşta iki uzman onayı uygular). Hiçbir hasta uzman hekime danışmadan valproatı ANİDEN KESMEMELİDİR. Gebelikte Lityum/Lamotrijin veya seçilmiş antipsikotikler bireysel yarar-risk ile değerlendirilir.'
      },
      {
        population: 'Böbrek Yetmezliği Olan Hastalar',
        recommendation: 'Lityum renal klirensle atıldığı için ağır böbrek yetmezliğinde kontrendikedir; Valproat veya uygun dozlanmış atipik antipsikotikler tercih edilir.'
      }
    ],
    clinicalPearls: [
      'Bir hastada unipolar depresyon düşünülüp antidepresan başlandığında hasta "günler içinde aşırı enerjik" oluyorsa veya mikst semptomlar (ajitasyon, uykusuzluk, yarışan düşünceler) gelişiyorsa bipolar spektrum alarmıdır!',
      'Lityum toksisitesi doza bağımlıdır: Dehidratasyon, tuzsuz diyet, NSAİİ (İbuprofen) ve ADE inhibitörleri serum lityumunu ölümcül düzeylere çıkarabilir.'
    ]
  },
  {
    id: 'schizophrenia-guideline',
    title: 'Şizofreni ve Psikoz Klinik Tedavi Kılavuzu',
    shortTitle: 'Şizofreni Kılavuzu',
    category: 'Psikotik Bozukluklar',
    sourceReference: 'APA Schizophrenia Guideline (2020), NICE CG178 & Maudsley 14th Ed.',
    lastUpdated: '2025 (FDA REMS Kaldırımı & EMA Eylül 2025 DHPC Dahil)',
    evidenceCertainty: 'Yüksek (FEP Antipsikotik Monoterapi / TRS’de Klozapin Birinci Basamak Standardı)',
    recommendationStrength: 'Güçlü Öneri (FEP Düşük Doz SGA / TRS Klozapin)',
    regionalDifferences: 'ABD FDA 13 Haziran 2025\'te merkezi Clozapine REMS\'i kaldırmıştır (ABD etiketi: ilk 6 ay haftalık, 6-12 ay 2 haftada bir, sonra aylık ANC). EMA PRAC/CHMP Eylül 2025 DHPC ise nötropenisiz hastalarda 18 hafta haftalık -> 19-52. haftalar 4 haftada bir -> 2. yıl 12 haftada bir -> 2 yıl sonrası yıllık izlemi tanımlamıştır; yerel TİTCK ve MHRA kuralları bağımsız geçerlidir.',
    executiveSummary: 'Şizofreni tedavisinde temel amaç semptom remisyonu, nükslerin önlenmesi ve işlevselliğin korunmasıdır. İlk atak psikozda düşük doz 2. Kuşak Antipsikotik başlanır. Uyumsuzluk durumunda Uzun Etkili Enjekte Edilebilirler (LAI) hızla devreye sokulmalı; 2 başarısız antipsikotik denemesinden sonra vakit kaybetmeden KLOZAPİN başlanmalıdır.',
    diagnosticWorkup: [
      'İlk Atak Psikoz (FEP) için Kapsamlı Nörolojik / Organik Tarama',
      'Beyin MR veya BT (Özellikle atipik prezentasyon, ani başlangıç veya nörolojik defisit varsa)',
      'EEG (Kompleks parsiyel nöbet / temporal lob epilepsisi ekarte etmek için)',
      'Anti-NMDA Reseptör Ensefaliti Taraması (Genç kadın, ani psikoz, otonomik instabilite veya katatoni varsa)',
      'İdrarda Toksikoloji Taraması (Sentetik kannabinoid, metamfetamin, fensiklidin)',
      'Rutin Biyokimya, Lipid Profili, Açlık Glukozu, EKG (Bazal QTc ölçümü)'
    ],
    corePrinciples: [
      'Tedavi edilmemiş psikoz süresi (DUP - Duration of Untreated Psychosis) ne kadar kısa olursa prognoz ve beyin gri cevher kaybı o kadar az olur.',
      'İlk atakta hastalar antipsikotiklerin hem tedavi edici etkilerine hem de ekstrapiramidal yan etkilerine (akut distoni, akatizi) çok daha hassastır; bu nedenle düşük doz başlanmalıdır.',
      'Antipsikotik polifarmasisinden (aynı anda iki antipsikotik verme) kaçınılmalı, monoterapi hedeflenmelidir (Klozapin direnci veya LAI çapraz geçiş durumları hariç).',
      'Tedaviye direnç geliştiğinde (2 farklı antipsikotiğin uygun doz ve sürede başarısızlığı) en güçlü kanıta sahip birinci sıra direnç tedavisi KLOZAPİN’dir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'İlk Atak Psikoz (FEP): İkinci Kuşak Antipsikotik Monoterapisi',
        indication: 'İlk kez psikotik atak geçiren hasta',
        recommendation: 'Metabolik ve nörolojik yan etki profili dengeli bir 2. Kuşak Antipsikotik başlanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (APA / NICE)',
        options: [
          {
            name: 'Aripiprazol (Abilify)',
            classType: 'D2 Parsiyel Agonist (3. Kuşak)',
            dosageGuide: 'Başlangıç 5-10 mg/gün; Hedef 10-15 mg/gün',
            clinicalNote: 'Kilo alımı, sedasyon ve prolaktin yükselmesi riski düşüktür. Akatizi açısından izlenmelidir.'
          },
          {
            name: 'Risperidon (Risperdal)',
            classType: 'D2 / 5-HT2A Antagonisti',
            dosageGuide: 'Başlangıç 1-2 mg/gün; Hedef 2-4 mg/gün (Maks 6 mg)',
            clinicalNote: 'Düşük maliyet, güçlü antipsikotik etki. Doz >4-6 mg üstüne çıktığında Tipik antipsikotikler gibi EPS ve hiperprolaktinemi yapar.'
          },
          {
            name: 'Olanzapin (Zyprexa)',
            classType: 'Multi-Acting Receptor Targeted Antipsychotic (MARTA)',
            dosageGuide: 'Başlangıç 5-10 mg/gün; Hedef 10-20 mg/gün',
            clinicalNote: 'Güçlü antipsikotik ve sedatif etki sağlar; ancak ilk 6 ayda ciddi kilo alımı ve metabolik sendrom riski vardır.'
          }
        ],
        durationBeforeSwitch: '4 - 6 Hafta (Terapötik dozda)',
        decisionPoints: [
          'Yetersiz yanıt veya tolere edilemeyen yan etki (örn. aşırı prolaktin, EPS): Başka bir reseptör profiline sahip 2. Kuşak Antipsikotiğe geç.',
          'İlaç uyumsuzluğu saptanırsa derhal Uzun Etkili Enjekte Edilebilir (Depo) formülasyona geçilmelidir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: Alternatif Antipsikotik veya Uzun Etkili Enjekte Edilebilir (LAI)',
        indication: 'İlk antipsikotiğe yanıtsızlık, tolere edilememe veya nüks',
        recommendation: 'Farklı bir mekanizmaya sahip antipsikotiğe geçiş veya uyum sorununda LAI uygulanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (APA / NICE)',
        options: [
          {
            name: 'Paliperidon Palmitat (Xeplion / Trevicta)',
            classType: 'Uzun Etkili Enjekte Edilebilir (LAI)',
            dosageGuide: '1. Gün 150 mg deltoid, 8. Gün 100 mg deltoid yüklemesi; ardından ayda bir 75-100 mg idame',
            clinicalNote: 'Oral uyum sorununu azaltır; nüks ve hastaneye yatış riskini anlamlı ölçüde düşürmeye yardımcı olur.'
          },
          {
            name: 'Aripiprazol Monohidrat (Abilify Maintena)',
            classType: 'Aylık Depo Antipsikotik',
            dosageGuide: 'Ayda bir 400 mg gluteal/deltoid IM (İlk 14 gün oral aripiprazol ile örtüşme gerektirir)',
            clinicalNote: 'Metabolik güvenliği görece olumlu depo alternatifi.'
          }
        ],
        durationBeforeSwitch: '6 Hafta',
        decisionPoints: [
          'Hasta iki farklı antipsikotiği (genellikle en az 6 hafta, yeterli terapötik dozda ve doğrulanmış uyumla) kullanmasına rağmen belirtiler devam ediyorsa tanı: Tedaviye Dirençli Şizofreni (TRS) olur.'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Üçüncü Basamak: Tedaviye Dirençli Şizofrenide Klozapin',
        indication: 'En az 2 farklı antipsikotiğe dirençli şizofreni, inatçı intihar riski',
        recommendation: 'Zaman kaybetmeden KLOZAPİN başlanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (TRS\'de en güçlü kanıta sahip ajan)',
        options: [
          {
            name: 'Klozapin (Leponex)',
            classType: 'Atipik Antipsikotik',
            dosageGuide: '12.5 mg başla; yavaş titre ederek 300 - 450 mg/gün (Hedef vadi düzeyi genellikle ≥ 350 ng/mL)',
            clinicalNote: 'Agranülositoz riski nedeniyle rutin ANC izlemi şarttır: ABD FDA 13 Haziran 2025\'te merkezi REMS\'i kaldırsa da ABD etiketinde (6 ay haftalık -> 6-12 ay 2 haftada bir -> aylık) ve EMA Eylül 2025 DHPC\'sinde (18 hafta haftalık -> 19-52. hf 4 haftada bir -> 2. yıl 12 haftada bir -> 2 yıl+ yıllık; TİTCK/MHRA yerel kuralları ayrıdır) ANC takibi sürer. FDA DailyMed Böl. 2.6 uyarınca 1 gün ara %40-50, 2 gün ~%25, >2 gün (>48 saat) ara sonrası 12.5 mg\'dan yeniden titrasyon gerekir.'
          }
        ],
        durationBeforeSwitch: 'En az 3 - 6 Ay (Klozapin yanıtı 6 aya kadar gecikebilir)',
        decisionPoints: [
          'Standart izlemde ANC <1500/mm³ orta düzey uyarısı / yakın kontrol, ANC <1000/mm³ ise ilacı derhal kesme eşiğidir (Benign Etnik Nötropeni / Duffy-null için farklı eşikler kılavuzlarda tanımlanmıştır).'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Uygun doz ve sürede denenmiş en az 2 farklı antipsikotik tedavisine (biri ikinci kuşak olmak üzere) rağmen pozitif semptomların devam etmesi.',
      nextSteps: [
        'Zaman kaybetmeden KLOZAPİN protokolünü başlatın (Ortalama gecikme ne yazık ki dünyada 5 yıldır; geciktikçe yanıt oranı düşer).',
        'Klozapine kısmi yanıtta EKT augmentasyonu veya Aripiprazol eklenmesi (metabolik yan etkileri hafifletmek ve D2 parsiyel agonizmi için).'
      ]
    },
    specialPopulations: [
      {
        population: 'Yaşlı veya Demanslı Hastalar',
        recommendation: 'Kara kutu uyarısı: Demansa bağlı psikozda mortalite artışı! Minimum doz, kısa süre uygulanmalı; antikolinerjik yükten kaçınılmalıdır.'
      },
      {
        population: 'Tardif Diskinezi Gelişen Hastalar',
        recommendation: 'Mevcut antipsikotik hızla Klozapin veya Ketiapin gibi düşük D2 afiniteli ajana çevrilmeli; VMAT2 inhibitörleri (Valbenazin, Dötetrabenazin) değerlendirilmelidir.'
      }
    ],
    clinicalPearls: [
      'Antipsikotik etkinliğini sadece doza bağlamayın; D2 reseptör doluluğu %65-80 arasında terapötiktir, %80 üzerine çıktığında antipsikotik etki artmaz yalnızca EPS ve hiperprolaktinemi artar.',
      'Sigara dumanındaki polisiklik hidrokarbonlar CYP1A2’yi güçlü şekilde indükler. Günde 1 paket sigara içen bir hastada Klozapin ve Olanzapin kan düzeyleri yarı yarıya düşer; hasta sigarayı aniden bırakırsa toksisite gelişebilir!'
    ]
  },
  {
    id: 'anxiety-panic-guideline',
    title: 'Anksiyete ve Panik Bozukluk Tedavi Kılavuzu',
    shortTitle: 'Anksiyete & Panik Kılavuzu',
    category: 'Anksiyete & Travma',
    sourceReference: 'NICE Guidelines & Oxford / Maudsley Clinical Practice Guide',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (YAB ve Panik Bozuklukta SSRI/SNRI ve BDT Birinci Basamak)',
    recommendationStrength: 'Güçlü Öneri (SSRI/SNRI + BDT 1. Basamak; Kısa Köprüleme Dışında Kronik BZD Aleyhine)',
    regionalDifferences: 'Avrupa/EMA ve WFSBP kılavuzlarında Pregabalin YAB için 1. basamak onaylıyken, ABD FDA YAB ruhsatı SSRI/SNRI ve buspiron odaklıdır (pregabalin YAB off-label). NICE CG113 basamaklı bakım ve BDT önceliğini vurgular.',
    executiveSummary: 'Yaygın Anksiyete Bozukluğu (YAB) ve Panik Bozuklukta birinci basamak tedavi SSRI/SNRI grubu antidepresanlar ve Bilişsel Davranışçı Terapidir (BDT). Benzodiazepinler yalnızca ilk 2-4 haftalık köprüleme döneminde veya akut krizde kullanılmalı; bağımlılık riski nedeniyle kronik idame olarak önerilmemektedir.',
    diagnosticWorkup: [
      'Kardiyolojik Değerlendirme (Panik atakta göğüs ağrısı, taşikardi, mitral kapak prolapsusu veya aritmi dışlanması)',
      'Tiroid Fonksiyon Testleri (Hipertiroidi taraması)',
      'Feokromositoma veya Hipoglisemi Taraması (Atipik paroksismal otonomik deşarjlarda)',
      'Kafein ve Enerji İçeceği Tüketimi / Madde Kullanımı Öyküsü'
    ],
    corePrinciples: [
      'Anksiyete hastalarında antidepresan başlarken daima "Start Low, Go Slow" kuralı uygulanmalıdır: Normal başlangıç dozunun yarısı ile başlanmalı, ilk günlerdeki anksiyete alevlenmesi önlenmelidir.',
      'Panik atakların kontrol altına alınması ile beklenti anksiyetesinin ve agorafobik kaçınmanın kırılması farklı süreçlerdir; kaçınma için BDT veya maruz bırakma (exposure) şarttır.',
      'Benzodiazepinler hiçbir zaman tek başına uzun dönemli bir tedavi değildir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'İlk Basamak: SSRI / SNRI ve Bilişsel Davranışçı Terapi',
        indication: 'Yaygın Anksiyete Bozukluğu, Panik Bozukluk veya Sosyal Anksiyete',
        recommendation: 'Yarım doz SSRI/SNRI ile başlanıp 1 hafta sonra tam doza çıkılması + BDT.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (NICE / WFSBP)',
        options: [
          {
            name: 'Sertralin / Essitalopram',
            classType: 'SSRI',
            dosageGuide: 'Sertralin: 25 mg başla, 50-100 mg/gün hedef; Essitalopram: 5 mg başla, 10-20 mg/gün',
            clinicalNote: 'Mükemmel güvenlik profili. İlk 1-2 hafta hafif ajitasyon veya bulantı görülebilir, hastaya önceden bilgi verilmelidir.'
          },
          {
            name: 'Venlafaksin XR / Duloksetin',
            classType: 'SNRI',
            dosageGuide: 'Venlafaksin XR: 37.5 mg başla, 75-225 mg/gün; Duloksetin: 30-60 mg/gün',
            clinicalNote: 'Özellikle kronik yaygın anksiyetede ve somatik ağrı eşlik ettiğinde birinci basamak onaylı ajandır.'
          }
        ],
        durationBeforeSwitch: '6 - 8 Hafta',
        decisionPoints: [
          'Akut şiddetli panik krizlerinde ilk 2 hafta sınırlı süreyle kısa etkili benzodiazepin (örn. Alprazolam 0.5 mg veya Lorazepam 1 mg) reçete edilebilir; 2-4 hafta içinde kesilmelidir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: Pregabalin veya Buspiron Eklemesi / Değişimi',
        indication: 'İlk basamak SSRI/SNRI ile yetersiz yanıt veya tolere edememe',
        recommendation: 'Pregabalin başlanması (YAB için Avrupa kılavuzlarında 1. basamak) veya Buspiron eklenmesi.',
        evidenceGrade: 'Kılavuz Önerisi (Bölgesel ruhsata göre; EMA/WFSBP YAB\'da güçlü kanıt)',
        options: [
          {
            name: 'Pregabalin (Lyrica)',
            classType: 'Voltaj Kapılı Kalsiyum Kanal Alfa-2-Delta Ligandı',
            dosageGuide: '75 mg/gün başla; 150 - 300 mg/gün (Günde 2 dozda)',
            clinicalNote: 'Etkisi günler içinde başlar (hızlı anksiyolitik). SSRI’lar gibi 4 hafta bekleme süresi yoktur. Baş dönmesi ve suistimal potansiyeli izlenmelidir.'
          },
          {
            name: 'Buspiron',
            classType: '5-HT1A Parsiyel Agonisti',
            dosageGuide: '15 - 30 mg/gün (Günde 2-3 doza bölünerek)',
            clinicalNote: 'Sedasyon, bağımlılık veya tolerans yapmaz; ancak etkisi 2-4 haftada ortaya çıkar ve benzodiazepin geçmişi olanlarda yanıt düşüktür.'
          }
        ],
        durationBeforeSwitch: '4 - 6 Hafta',
        decisionPoints: [
          'Tedaviye dirençli olgularda düşük doz atipik antipsikotik (Ketiapin XR 50-150 mg) güçlendirmesi düşünülebilir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'İki farklı SSRI/SNRI ve BDT kombinasyonuna rağmen panik atakların veya yaygın anksiyetenin sürmesi.',
      nextSteps: [
        'Kardiyak disritmileri (Holter EKG) ve tiroid disfonksiyonunu tekrar değerlendir.',
        'Gizli madde, kafein veya alkol kötüye kullanımını araştır (rebound anksiyete).',
        'Trisiklik Antidepresan (Klomipramin veya İmipramin) denemesini gündeme al.'
      ]
    },
    specialPopulations: [
      {
        population: 'Yaşlı Hastalar',
        recommendation: 'Benzodiazepinler deliryum, sedasyon ve düşme/kalça kırığı riskini belirgin artırır! Yaşlılarda rutin kullanımdan kaçınılmalı; çok nadir zorunlu akut endikasyonda yalnızca düşük doz kısa etkili seçenekler uzman gözetiminde değerlendirilmelidir.'
      }
    ],
    clinicalPearls: [
      'Panik atak sırasında hiperventilasyon ve solunumsal alkaloz nedeniyle geçici parestezi/sersemlik hissi oluşabilir. Güncel kılavuzlar hipoksi ve kardiyak/pulmoner yanlış tanı riski nedeniyle KESE KAĞIDINA SOLUMAYI ÖNERMEZ; bunun yerine yavaş tempolu diyafram nefesi (zorlamalı nefes tutma olmadan) ve ilk atakta tıbbi dışlama esastır.',
      'Antidepresanı ilk gün tam depresyon dozuyla başlamak ilk hafta anksiyete artışına yol açabileceğinden başlangıçta düşük dozla başlayıp kademeli artırmak uyumu belirgin iyileştirir.'
    ]
  },
  {
    id: 'emergency-agitation-guideline',
    title: 'Acil Psikiyatri: Akut Ajitasyon ve Kriz Yönetimi',
    shortTitle: 'Acil Ajitasyon Yönetimi',
    category: 'Acil Psikiyatri & Kriz',
    sourceReference: 'Project BETA (Best practices in Evaluation and Treatment of Agitation) & APA / Maudsley',
    lastUpdated: '2024 Konsensüsü',
    evidenceCertainty: 'Orta-Yüksek (Project BETA Uzlaşı + Akut Ajitasyon RKÇ\'leri)',
    recommendationStrength: 'Güçlü Öneri (Sözel De-eskalasyon & Oral Öncelik; Eşzamanlı İM Olanzapin + Parenteral BZD Güçlü Aleyhine)',
    regionalDifferences: 'FDA İM olanzapin ile parenteral benzodiazepinin eşzamanlı kullanımına karşı uyarır; EMA ve TİTCK KÜB\'leri zorunluysa en az 1 saat ara (pek çok acil protokolü ≥2 saat) öngörür. Olanzapinin IV formu yoktur.',
    executiveSummary: 'Akut ajitasyon acil bir tıbbi ve psikiyatrik durumdur. İlk ve en önemli kural sözel de-eskalasyon (verbal de-escalation) ve güvenli ortam sağlamaktır. Farmakolojik müdahale gerektiğinde hasta ile işbirliği yapılarak oral ilaçlar öncelenmeli; reddedilmesi ve kendine/çevreye zarar riski halinde parenteral (IM) protokol uygulanmalıdır.',
    diagnosticWorkup: [
      'Hayati Bulguların Hızlı Ölçümü: Nabız, Kan Basıncı, Oksijen Satürasyonu, Ateş',
      'Parmak Ucu Kan Şekeri (Hipoglisemi agresyonun en sık taklitçisidir!)',
      'Pupil Muayenesi (Miyozis: Opioid toksisitesi; Midriyazis: Antikolinerjik, Sempatomimetik/Kokain)',
      'Organik Deliryum Taraması (Akut konfüzyon, dalgalı bilinç düzeyi)'
    ],
    corePrinciples: [
      'Ajitasyon tedavisinin amacı hastayı "bayıltmak" veya komaya sokmak değil, hastayı sakinleştirip güvenli iletişim kurabilmektir.',
      'Oral tedavi daima IM enjeksiyondan önceliklidir (hasta uyumu ve travmatizasyonu önlemek için).',
      '⚠️ KRİTİK UYARI: IM Olanzapin ile parenteral Benzodiazepin (Lorazepam/Midazolam) eşzamanlı uygulanması önerilmez (FDA uyarısı; EMA/TR KÜB\'ünde aşırı sedasyon ve kardiyorespiratuar depresyon riski nedeniyle zorunluysa en az 1 saat, birçok acil protokolünde ise ≥2 saat ara öngörülür; olanzapinin IV formu yoktur).'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Aşama: Sözel De-Eskalasyon ve Güvenlik',
        indication: 'Hafif-orta düzeyde huzursuzluk, ajitasyon başlangıcı',
        recommendation: 'Sakin tonlama, kişisel alan bırakma, tehditkar olmayan beden dili ve hastanın öfkesini doğrulama.',
        evidenceGrade: 'Uzlaşı Standardı (Project BETA Birinci Basamak İlkesi)',
        options: [
          {
            name: 'Sözel İkna & Ortam Değişimi',
            classType: 'Davranışsal Müdahale',
            dosageGuide: 'Uygulama: 10 Temel Kural (2 kol boyu mesafe, çıkış kapısını kapatmama, göz temasını abartmama)',
            clinicalNote: 'Hastaya su, dinlenme veya sessiz bir oda teklif edilmesi sözel de-eskalasyonu destekleyerek farmakolojik müdahale gereksinimini azaltabilir.'
          }
        ],
        durationBeforeSwitch: '15 - 30 Dakika',
        decisionPoints: [
          'Hasta sakinleşirse tanısal görüşmeye geçilir.',
          'Ajitasyon tırmanırsa oral farmakoterapi teklif edilir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Aşama: Oral / Ağızda Dağılan Sakinleştirici Tedavi',
        indication: 'Sözel iletişime yanıt vermeyen ancak oral ilacı kabul eden ajite hasta',
        recommendation: 'Ağızda dağılan tablet (ODT) veya oral solüsyon formunda atipik antipsikotik veya etiyolojiye uygun lorazepam.',
        evidenceGrade: 'Kılavuz / Uzlaşı Önerisi (Kaynak-özgül derece ve yerel protokoller gözetilmelidir)',
        options: [
          {
            name: 'Olanzapin ODT (Zydis)',
            classType: 'Atipik Antipsikotik ODT (Oral Yol)',
            dosageGuide: '5 - 10 mg ağızda dağılan oral tablet (tükürükte dağılır ve yutulur)',
            clinicalNote: 'Standart oral olanzapin tabletiyle biyoeşdeğerdir (dil altı/parenteral hızda emilim sağlamaz; yutmayı ve işbirliğini kolaylaştırır). Sedatif ve anksiyolitik etkisi vardır; haloperidole göre akut ekstrapiramidal yan etki riski düşüktür.'
          },
          {
            name: 'Lorazepam Oral / Dil altı',
            classType: 'Benzodiazepin',
            dosageGuide: '1 - 2 mg oral veya sublingual (yerel formülasyon ve protokole göre)',
            clinicalNote: 'Alkol/sedatif yoksunluğu veya psikotik olmayan akut anksiyete kaynaklı ajitasyonda sık tercih edilir; ancak belirsiz etiyolojili her olguda "en güvenli" genel seçenek değildir. Deliryum (paradoksal kötüleşme), solunum yetmezliği/KOAH, akut alkol-sedatif intoksikasyonu, travma/organik nedenler ve yaşlı/frajil hastalarda (düşme/deliryum/solunum depresyonu) kaçınılmalı veya yakın izlem uygulanmalıdır.'
          },
          {
            name: 'Haloperidol + Lorazepam Oral',
            classType: 'Kombine Tedavi',
            dosageGuide: 'Haloperidol 5 mg + Lorazepam 2 mg oral',
            clinicalNote: 'Klasik sinerjik kombinasyon; antipsikotik etki ile sedasyonu birleştirir, EPS riskini düşürür (deliryum/alkol intoksikasyonunda lorazepam riskleri ayrıca değerlendirilir).'
          }
        ],
        durationBeforeSwitch: '30 - 45 Dakika',
        decisionPoints: [
          'Hasta ilacı reddediyor ve şiddet/zarar verme davranışı gösteriyorsa parenteral aşamaya geçilir.'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Üçüncü Aşama: Parenteral (IM) Acil Sedasyon Protokolü',
        indication: 'Kendine veya başkalarına fiziksel zarar verme riski olan, oral tedaviyi reddeden ağır ajite hasta',
        recommendation: 'Etiyoloji ve komorbidite dışlamasından sonra İM Haloperidol ± Lorazepam veya tek başına İM Olanzapin uygulanması.',
        evidenceGrade: 'Yerleşik Acil Uzlaşı Protokolü (Kurumsal/ülke KÜB sınırları doğrulanmalıdır)',
        options: [
          {
            name: 'Haloperidol 5 mg IM + Lorazepam 2 mg IM',
            classType: 'Kanıta Dayalı Parenteral Protokol',
            dosageGuide: 'Ayrı enjektörlerde başlangıç IM dozu uygulanır; olası tekrar aralığı ve 24 saatlik toplam kümülatif tavan doz hastanın yaşı, kırılganlığı, önceki antipsikotik yükü, QTc/vital bulgular ile geçerli yerel KÜB ve kurumsal acil protokolüne göre belirlenir (yaşlı/frajil hastalarda başlangıç ve tavan dozlar belirgin şekilde düşüktür)',
            clinicalNote: 'Dünyada yaygın incelenmiş acil kombinasyondur. Uygulama öncesi önceki/kümülatif antipsikotik dozları, bazal EKG/QTc, solunum durumu, ileri yaş/kırılganlık, deliryum ve akut alkol/sedatif intoksikasyonu mutlaka kontrol edilmelidir; akut distonide Biperiden 5 mg IM hazır bulundurulur.'
          },
          {
            name: 'Olanzapin 10 mg IM',
            classType: 'Atipik Antipsikotik İM',
            dosageGuide: '10 mg tek doz IM (Yaşlı veya zayıf hastalarda 2.5 - 5 mg)',
            clinicalNote: '⚠️ Eşzamanlı IM olanzapin ve parenteral benzodiazepin uygulanması önerilmez (ABD FDA uyarısı): aşırı sedasyon, ortostatik hipotansiyon ve kardiyorespiratuvar depresyon riski taşır. AB EMA EPAR zorunluysa en az 1 saat ara (pek çok acil protokolü ≥2 saat) ve kesintisiz vital/SpO2 monitörizasyonu öngörür; Türkiye TİTCK KÜB metni bağımsız doğrulanmalıdır.'
          }
        ],
        durationBeforeSwitch: '30 Dakika (Hayati bulgular ve bilinç düzeyi sürekli monitörize edilmelidir)',
        decisionPoints: [
          'Her parenteral doz sonrası solunum, sedasyon derinliği, kan basıncı ve QTc/EPS izlemi sürdürülür; solunum sayısı <10/dk veya SpO2 <%92 düşerse oksijen desteği ve hava yolu güvenliği sağlanır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Parenteral iki doz müdahaleye rağmen yatışmayan şiddetli hiperaktif deliryum veya katatonik eksitasyon.',
      nextSteps: [
        'Etiyolojide intoksikasyon (Flakka, Bonzai, Metamfetamin, Fensiklidin) şüphesini derinleştir.',
        'Yoğun bakım koşullarında Midazolam veya Propofol infüzyonu için anestezi konsültasyonu isteyin.',
        'Katatonik eksitasyon ise acil EKT hayat kurtarıcıdır.'
      ]
    },
    specialPopulations: [
      {
        population: 'Yaşlı / Deliryumlu Hastalar',
        recommendation: 'Benzodiazepinler yaşlı deliryumunda paradoksal ajitasyonu artırır! Yalnızca çok düşük doz Haloperidol (0.5 - 1 mg oral/IM) veya Ketiapin (12.5 - 25 mg) tercih edilmelidir.'
      },
      {
        population: 'Alkol / Madde Yoksunluğu Ajitasyonu',
        recommendation: 'Antipsikotikler nöbet eşiğini düşürür! Bu grupta tek güvenli tercih Benzodiazepinlerdir (Diazepam veya Lorazepam).'
      }
    ],
    clinicalPearls: [
      'Ajite bir hastaya yaklaşırken odada kapı ile hasta arasına girmeyin; güvenli mesafeyi ve çıkış yolunu açık bırakın.',
      'Haloperidol IM sonrası gelişen boyunda kasılma, gözlerin yukarı kayması (okülojirik kriz) akut distonidir; hasta numara yapmıyordur. Tedavisi acil 1 ampul Biperiden (Akineton) IM veya IV yavaş enjeksiyondur.'
    ]
  },
  {
    id: 'alcohol-withdrawal-guideline',
    title: 'Alkol Yoksunluk Sendromu ve Delirium Tremens Kılavuzu',
    shortTitle: 'Alkol Yoksunluğu Kılavuzu',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM (American Society of Addiction Medicine) & WHO / TPD Kılavuzları',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (ASAM 2020 & Cochrane Benzodiazepin Protokolleri; Parenteral Tiamin Konsensüsü)',
    recommendationStrength: 'Güçlü Öneri (Uygun Hastada Semptom-Tetiklemeli BZD; Siroz/KC Yetmezliğinde LOT Grubu)',
    regionalDifferences: 'ASAM 2020 şiddetli yoksunlukta CIWA-Ar ≥19 eşiği ile yatarak izlemi tanımlar ve deliryumda nesnel skalaları (RASS/mMINDS) önceler. Dirençli olgularda fenobarbital kurtarma Kuzey Amerika acil protokollerinde daha yaygınken, Avrupa ve Türkiye pratiğinde titre edilen BZD ve tiamin omurgası temel alınır.',
    executiveSummary: 'Alkol yoksunluğu potansiyel olarak ölümcül bir tıbbi acildir. Tedavinin temel taşı uygun hastada CIWA-Ar eşliğinde semptom-tetiklemeli benzodiazepin protokolü (ASAM şiddetli eşik ≥19) ve Wernicke ensefalopatisini önlemek için parenteral Tiamin (B1) desteğidir; ancak hayatı tehdit eden hipoglisemi saptanırsa dekstroz infüzyonu tiamin beklenerek GECİKTİRİLMEZ.',
    diagnosticWorkup: [
      'CIWA-Ar (Clinical Institute Withdrawal Assessment for Alcohol) Skorlaması (işbirliği kurabilen hastalarda)',
      'Kan Alkol Düzeyi (KAD), Parmak Ucu Glukozu ve Karaciğer Enzimleri (AST, ALT, GGT)',
      'Elektrolit Paneli: Magnezyum, Potasyum, Fosfat, Kalsiyum (Hipomagnezemi nöbet eşiğini düşürür)',
      'Tam Kan Sayımı ve Koagülasyon Paneli (INR/PT - Siroz ve kanama diyatezi kontrolü)'
    ],
    corePrinciples: [
      '⚠️ KURAL 1 (TİAMİN & HİPOGLİSEMİ DENGESİ): Alkol kullanım bozukluğu olan hastaya glukozlu mayi başlanırken parenteral Tiamin (100-500 mg IV/IM) gecikmeden uygulanmalıdır; ANCAK ciddi hipoglisemide hayatı koruma önceliği nedeniyle glukoz tedavisi tiamin beklenerek ASLA ertelenmez (eşzamanlı veya hemen birlikte verilir).',
      'ASAM 2020 kılavuzuna göre CIWA-Ar 10-18 orta, ≥19 ağır yoksunluktur; bilinç bulanıklığı/deliryum nedeniyle öz-bildirim veremeyen hastalarda CIWA-Ar güvenilir değildir ve nesnel vital/ajitasyon skorları (ör. mMINDS/RASS) kullanılmalıdır.',
      'Karaciğer yetmezliği veya sirozu olan hastalarda "LOT" kuralı geçerlidir: Yalnızca Lorazepam veya Oksazepam tercih edilir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'İlk Basamak: Tiamin Desteği ve Değerlendirme',
        indication: 'Son alım üzerinden 6-24 saat geçmiş, titreme, terleme, taşikardi başlayan hasta',
        recommendation: 'Tiamin IV/IM başla (profilaksi 100-200 mg/gün; şüpheli Wernicke 500 mg IV 3x1) + uygun hastada CIWA-Ar skorlaması yap.',
        evidenceGrade: 'Hayati Klinik Standart (ASAM / WHO / TPD)',
        options: [
          {
            name: 'Tiamin (B1 Vitamini)',
            classType: 'Esansiyel Vitamin',
            dosageGuide: 'Profilaksi: 100-200 mg IV/IM; Şüpheli Wernicke: 500 mg IV (3x1, 3-5 gün)',
            clinicalNote: 'Okülomotor bulgular, ataksi ve konfüzyon triadı olguların yalnızca azınlığında tam görülür; şüphede hemen başlanmalı, akut hipoglisemi varsa glukozla eşzamanlı uygulanmalıdır.'
          }
        ],
        durationBeforeSwitch: 'Hemen başlanmalıdır',
        decisionPoints: [
          'CIWA-Ar < 10 ise hafif yoksunluk: Destekleyici takip ve vital izlem.',
          'CIWA-Ar 10-18 orta; ≥ 19 ise ağır yoksunluk (ASAM): Yatarak yakın izlem ve benzodiazepin protokolünü başlat.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: Semptom-Tetiklemeli Benzodiazepin Tedavisi',
        indication: 'CIWA-Ar skoru ≥ 10 (≥ 19 ağır), deliryum tremens veya yoksunluk nöbeti riski',
        recommendation: 'Diazepam veya Klordiazepoksit; Karaciğer yetmezliğinde Lorazepam verilmesi.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (ASAM / Cochrane)',
        options: [
          {
            name: 'Diazepam (Diazem)',
            classType: 'Uzun Etkili Benzodiazepin',
            dosageGuide: '10 - 20 mg oral veya 5-10 mg yavaş IV (solunum ve vital izlemle tekrarlanır)',
            clinicalNote: 'Uzun yarı ömrü ve aktif metabolitleri sayesinde "oto-azaltım" etkisi sağlar; ancak ileri yaş ve karaciğer yetmezliğinde birikim riski vardır.'
          },
          {
            name: 'Lorazepam (Ativan)',
            classType: 'Orta Etkili Benzodiazepin (LOT Grubu)',
            dosageGuide: '1 - 4 mg oral/IM/IV (klinik yanıta göre)',
            clinicalNote: 'Karaciğer fonksiyon testleri bozuk, sirotik veya yaşlı hastalarda glukuronidasyon ile atıldığından aktif metabolit birikimi olmadan tercih edilen LOT seçeneklerindendir.'
          }
        ],
        durationBeforeSwitch: 'Yoksunluk semptomları yatışana kadar (genellikle 3-5 gün)',
        decisionPoints: [
          'Hasta halüsinasyonlar, şiddetli ajitasyon ve otonomik instabiliteye girerse (Delirium Tremens): Yoğun bakım / yüksek düzey monitörizasyon ve dirençli yoksunluk protokolü uygulanır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Yüksek doz benzodiazepinlere (>50 mg diazepam eşdeğeri) rağmen kontrol altına alınamayan dirençli alkol yoksunluğu.',
      nextSteps: [
        'Fenobarbital (GABA-A reseptörünü benzodiazepinlerden farklı bir allosterik bölgeden açar ve glutamat NMDA reseptörünü bloke eder) yüklemesi yap.',
        'Yoğun bakımda Dexmedetomidin veya Propofol infüzyonu planla.'
      ]
    },
    specialPopulations: [
      {
        population: 'Karaciğer Sirozu Olan Hastalar',
        recommendation: 'Diazepam ve Klordiazepoksit kontrendikedir (yarı ömürleri günlerce uzar ve hepatik ensefalopatiyi tetikler). Sadece Lorazepam veya Oksazepam kullanılmalıdır.'
      }
    ],
    clinicalPearls: [
      'Alkol yoksunluk nöbetleri genellikle son kadehten sonraki 12-48 saat içinde ortaya çıkar ve jeneralize tonik-kloniktir. Antiepileptik ilaçlar (Fenitoin vb.) bu nöbetleri önlemede etkisizdir; birincil koruyucu ajanlar Benzodiazepinlerdir.',
      'Delirium Tremens (DT) ise tipik olarak 48-96 saat sonra başlar; mikropsuz görsel halüsinasyonlar (böcekler, küçük hayvanlar - lilliputian halüsinasyonlar) ve ağır taşikardi/hipertermi ile seyreder.'
    ]
  },
  ...ANXIETY_TRAUMA_NEURODEV_GUIDELINES,
  ...EATING_SLEEP_BPD_SELFHARM_GUIDELINES,
  ...ADDICTION_EMERGENCY_NEUROPSYCH_GUIDELINES
];
