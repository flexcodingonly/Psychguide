import { ClinicalGuideline } from '../../types';

export const ANXIETY_TRAUMA_NEURODEV_GUIDELINES: ClinicalGuideline[] = [
  {
    id: 'ocd-guideline',
    title: 'Obsesif-Kompulsif Bozukluk (OKB) Klinik Tedavi Kılavuzu',
    shortTitle: 'OKB Tedavi Kılavuzu',
    category: 'Anksiyete & Travma',
    sourceReference: 'APA OCD Guideline, NICE CG31 & Maudsley 14th Ed.',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (ERP/BDT ve Yüksek Doz SSRI İçin Kılavuz Birinci Basamak Kanıtları)',
    recommendationStrength: 'Güçlü Öneri (BDT-ERP ve/veya Yüksek Doz SSRI)',
    regionalDifferences: 'NICE CG31 hafif-orta işlev kaybında düşük/orta yoğunluklu ERP ile başlangıcı öncelerken, APA şiddetli olgularda başlangıçtan itibaren SSRI + BDT-ERP kombinasyonunu güçlü biçimde destekler.',
    executiveSummary:
      'OKB’de kanıta dayalı birinci basamak tedaviler Maruz Bırakma ve Tepki Önleme (ERP) içeren Bilişsel Davranışçı Terapi (BDT) ve yüksek hedef dozlu SSRI monoterapisidir. Depresyon ve yaygın anksiyeteden farklı olarak OKB’de SSRI yanıtı genellikle 8–12 hafta sürer ve üst terapötik dozlar gerekir; yetersiz yanıtta düşük doz antipsikotik (risperidon/aripiprazol) güçlendirmesi veya klomipramine geçiş değerlendirilir.',
    diagnosticWorkup: [
      'Yale-Brown Obsesyon Kompulsiyon Ölçeği (Y-BOCS) ile başlangıç şiddet ve izlem skorlaması',
      'İçgörü düzeyi, tik bozukluğu ve Tourette spektrumu öyküsü (güçlendirme seçimini etkiler)',
      'Bipolar spektrum, psikoz ve OKB-ilişkili bozuklukların (BDD, biriktirme, trikotillomani) ayrımı',
      'Klomipramin veya yüksek doz sitalopram/essitalopram öncesi EKG (QTc) ve bazal biyokimya',
      'Pediatrik olgularda ani başlangıçlı enfeksiyon-ilişkili tablolar (PANS/PANDAS klinik değerlendirmesi)'
    ],
    corePrinciples: [
      'OKB’de antidepresan yanıt değerlendirme penceresi depresyondan uzundur: Hedef veya tolere edilebilen yüksek dozda en az 8–12 hafta beklenmelidir.',
      'Klasik BDT’den farklı olarak terapide aktif bileşen Maruz Bırakma ve Tepki Önlemedir (ERP); yalnızca gevşeme eğitimi veya güvence verme kompulsiyonu pekiştirir.',
      'Aile ve yakınların ritüellere eşlik etmesi ("family accommodation") tedaviyi sabote eder; aile psikoeğitimi şarttır.',
      'Yüksek doz SSRI kullanımında (örn. sertralin >200 mg veya fluvoksamin/fluoksetin üst aralıkları) QTc, kanama riski ve serotonerjik yük yakından izlenmelidir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: BDT (ERP) ve/veya Yüksek Hedef Doz SSRI',
        indication: 'Erişkin veya ergen OKB (orta-ağır işlev bozukluğu)',
        recommendation: 'ERP temelli BDT ve birinci basamak SSRI monoterapisi (şiddetli olgularda kombinasyon).',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (APA / NICE CG31)',
        options: [
          {
            name: 'Fluoksetin / Sertralin / Fluvoksamin',
            classType: 'SSRI',
            dosageGuide: 'Fluoksetin: 40–80 mg/gün; Sertralin: 150–200 mg/gün (seçilmiş dirençte uzman takibinde yüksek doz); Fluvoksamin: 200–300 mg/gün',
            clinicalNote: 'OKB’de depresyona kıyasla üst terapötik dozlar gereklidir. Yanıt 4–6. haftada başlasa da tam etki 10–12 haftayı bulabilir.'
          },
          {
            name: 'Essitalopram / Paroksetin',
            classType: 'SSRI',
            dosageGuide: 'Essitalopram: 20 mg/gün (QTc uyarısı nedeniyle üst sınır); Paroksetin: 40–60 mg/gün',
            clinicalNote: 'Paroksetin güçlü CYP2D6 inhibisyonu ve antikolinerjik/kesilme profili nedeniyle etkileşim açısından dikkatle izlenir.'
          },
          {
            name: 'Maruz Bırakma ve Tepki Önleme (ERP)',
            classType: 'Yapılandırılmış Psikoterapi',
            dosageGuide: 'Haftalık veya yoğunlaştırılmış 12–20 seans ERP + günlük ev ödevi',
            clinicalNote: 'İlaç kesimi sonrası nüksü azaltmada farmakoterapiye kıyasla daha kalıcı koruma sağlar.'
          }
        ],
        durationBeforeSwitch: '8 - 12 Hafta (En az 4-6 haftası yüksek hedef dozda)',
        decisionPoints: [
          'Tam/belirgin yanıt (Y-BOCS ≥%35 azalma): En az 1–2 yıl idame tedavi önerilir.',
          'Kısmi yanıt: ERP yoğunluğunu artır veya Adım 2 güçlendirme/geçiş seçeneklerine geç.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: İkinci SSRI / Klomipramin Geçişi veya Antipsikotik Güçlendirme',
        indication: 'Tolere edilen yüksek doz SSRI + ERP’ye rağmen Y-BOCS azalması <%25–35 olan hastalar',
        recommendation: 'İkinci bir SSRI veya klomipramine geçiş ya da düşük doz atipik antipsikotik (özellikle risperidon/aripiprazol) eklenmesi.',
        evidenceGrade: 'İkinci Basamak Kılavuz Seçeneği (Antipsikotik Güçlendirme & Klomipramin)',
        options: [
          {
            name: 'Düşük Doz Risperidon veya Aripiprazol Güçlendirmesi',
            classType: 'Atipik Antipsikotik Augmentasyonu',
            dosageGuide: 'Risperidon: 0.5–2 mg/gün; Aripiprazol: 5–10 mg/gün',
            clinicalNote: 'Özellikle tik bozukluğu eşlik eden, içgörüsü zayıf veya ağır takıntılı olgularda etkilidir. SSRI ile birleşik 4–6 haftada yanıt yoksa kesilmelidir.'
          },
          {
            name: 'Klomipramin',
            classType: 'Güçlü Serotonerjik TSA',
            dosageGuide: '25 mg/gün başla; 150–250 mg/gün (maks 250 mg/gün — nöbet eşiği)',
            clinicalNote: 'Güçlü anti-obsesyonel etkinlik; ancak antikolinerjik yük, ortostatik hipotansiyon, QTc uzaması ve aşırı doz letalitesi nedeniyle ikinci basamakta tutulur.'
          }
        ],
        durationBeforeSwitch: 'Güçlendirmede 4-6 hafta; yeni ajanda 8-12 hafta',
        decisionPoints: [
          'Klomipramin ile fluvoksamin kombinasyonu CYP1A2/2C19 inhibisyonu nedeniyle klomipramin düzeyini toksik seviyelere çıkarabilir; EKG ve düzey izlemi yapılmadan kaçınılmalıdır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'En az iki SSRI (veya 1 SSRI + Klomipramin) yüksek doz denemesine, en az bir antipsikotik güçlendirmesine ve kaliteli ERP terapisine yanıtsızlık.',
      nextSteps: [
        'Glutamaterjik modülatörler (Memantin veya N-Asetilsistein ek tedavisi — ılımlı/karmaşık kanıt, etiket dışı) değerlendirilebilir.',
        'Derin rTMS (OKB’ye özgü H7 bobini ile dACC/mPFC hedeflemesi — FDA onaylı) veya yoğun yataklı ERP programları.',
        'Çok ağır, kronik ve tüm kanıta dayalı tedavilere dirençli seçilmiş olgularda uzman merkezde Derin Beyin Stimülasyonu (DBS — ALIC/STN).'
      ]
    },
    specialPopulations: [
      {
        population: 'Çocuk ve Ergen OKB',
        recommendation: 'ERP/aile katılımlı BDT ilk seçenektir. Farmakoterapi gerekirse sertralin (≥6 yaş), fluoksetin (≥7 yaş) veya fluvoksamin (≥8 yaş) tercih edilir.'
      },
      {
        population: 'Gebelik ve Perinatal Dönem',
        recommendation: 'Doğum sonrası dönemde zarar verme/bulaşma temalı OKB sık alevlenir; agresif/intruzif düşünceler psikotik hezeyandan ayırt edilmelidir (içgörü korunur ve benliğe yabancıdır).'
      }
    ],
    clinicalPearls: [
      'OKB’de görülen istenmeyen zarar verme veya dine/cinselliğe yönelik obsesif düşünceler ego-distoniktir; hasta bunlardan dehşete kapılır ve genellikle gerçekleştirme isteği taşımaz (yine de eşlik eden ağır depresyon, dürtüsellik veya madde kullanımı açısından bireysel risk değerlendirmesi yapılır).',
      'SSRI + antipsikotik eklemesinde 4–6 hafta sonunda net ek yarar yoksa antipsikotik gereksiz metabolik yük oluşturmamak için kesilmelidir.'
    ]
  },
  {
    id: 'ptsd-cptsd-guideline',
    title: 'TSSB ve Karmaşık TSSB (C-PTSD) Klinik Tedavi Kılavuzu',
    shortTitle: 'TSSB & C-PTSD Kılavuzu',
    category: 'Anksiyete & Travma',
    sourceReference: 'VA/DoD 2023 PTSD Guideline, NICE NG116 & WHO ICD-11 CDDR',
    lastUpdated: '2024 (VA/DoD 2023 Güncellemesi)',
    evidenceCertainty: 'Yüksek (Travma Odaklı BDT / EMDR / SSRI-Venlafaksin)',
    recommendationStrength: 'Güçlü Öneri (TF-CBT / CPT / PE / EMDR > İlaç)',
    regionalDifferences: 'ICD-11 "Karmaşık TSSB (C-PTSD)" tanısını ayrı bir kategori olarak tanımlar (duygudurum düzensizliği, olumsuz benlik algısı, ilişkisel güçlükler); DSM-5-TR bunu Dissosiyatif Alt Tip veya TSSB spektrumu içinde değerlendirir. VA/DoD 2023 prazosin’i genel TSSB için önermezken kabus alt kümesinde koşullu zayıf öneri sunar.',
    executiveSummary:
      'Travma Sonrası Stres Bozukluğunda (TSSB) bireysel travma odaklı psikoterapiler (Uzamış Maruz Bırakma [PE], Bilişsel İşleme Terapisi [CPT], Travma Odaklı BDT ve EMDR) birincil ve farmakoterapiden üstün ilk basamak yaklaşımdır. İlaç tedavisi gerektiğinde sertralin, paroksetin veya venlafaksin birinci basamaktır; BENZODİAZEPİNLER korku sönmesini bozduğu ve kötüleşmeye yol açtığı için VA/DoD 2023 tarafından güçlü biçimde ÖNERİLMEZ.',
    diagnosticWorkup: [
      'DSM-5-TR (PCL-5 / CAPS-5) ve ICD-11 C-PTSD (DSO — Kendilik Örgütlenmesi Bozuklukları) değerlendirmesi',
      'İntihar riski, dissosiyasyon düzeyi ve komorbid madde/alkol kullanım bozukluğu taraması',
      'Uyku apnesi ve gece kabuslarının sorgulanması (OSA tedavisi uyku kalitesini doğrudan etkiler)',
      'Somatik/nörolojik travmatik beyin hasarı (TBI) veya tıbbi ağrı sendromlarının araştırılması'
    ],
    corePrinciples: [
      'Travma odaklı psikoterapiler (PE, CPT, EMDR, TF-CBT) farmakoterapiden daha büyük etki büyüklüğüne ve daha kalıcı iyileşmeye sahiptir.',
      '⚠️ BENZODİAZEPİNLERDEN KAÇININ (VA/DoD 2023 Strong Against): Ekstinksiyon (korku sönme) öğrenmesini engeller, dissosiyasyonu artırır ve madde kullanım riskini yükseltir.',
      'Kanabis ve kanabinoidler TSSB tedavisi için kanıt yetersizliği ve zarar riski nedeniyle ÖNERİLMEZ.',
      'Karmaşık TSSB (C-PTSD) olgularında çok fazlı yaklaşım (güvenlik/duygu düzenleme becerileri + travma işleme + ilişkisel yeniden entegrasyon) klinik esneklikle uygulanır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Bireysel Travma Odaklı Psikoterapi',
        indication: 'Erişkin ve ergen TSSB veya C-PTSD',
        recommendation: 'Uzamış Maruz Bırakma (PE), Bilişsel İşleme Terapisi (CPT), EMDR veya Travma Odaklı BDT başlanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (VA/DoD 2023 & NICE NG116)',
        options: [
          {
            name: 'Uzamış Maruz Bırakma (PE) / CPT',
            classType: 'Travma Odaklı BDT',
            dosageGuide: '8–15 yapılandırılmış bireysel seans (haftada 1–2 kez)',
            clinicalNote: 'Kaçınmayı kırarak korku belleğinin söndürülmesini ve bilişsel yeniden yapılandırmayı sağlar.'
          },
          {
            name: 'EMDR (Göz Hareketleriyle Duyarsızlaştırma ve Yeniden İşleme)',
            classType: 'Travma Odaklı Terapi',
            dosageGuide: '8–12 seans yapılandırılmış protokol',
            clinicalNote: 'NICE NG116 tarafından sivil travma TSSB olgularında 1. basamak (savaş-ilişkili travmada TF-CBT sonrası veya tercihe göre) önerilir.'
          }
        ],
        durationBeforeSwitch: '8 - 12 Seans',
        decisionPoints: [
          'C-PTSD’de yoğun dissosiyasyon veya aktif kendine zarar varsa önce kısa bir stabilizasyon/beceri fazı (DBT/STAIR bileşenleri) uygulanır; ancak travma işlemesi gereksiz yere yıllarca ertelenmez.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Farmakoterapi (Terapiye Erişim Kısıtlıysa, Hasta Tercihi veya Ek Tedavi)',
        indication: 'Orta-ağır TSSB, eşlik eden majör depresyon veya psikoterapiye yetersiz yanıt',
        recommendation: 'Sertralin, Paroksetin veya Venlafaksin XR monoterapisi.',
        evidenceGrade: 'Kılavuz Önerisi (VA/DoD 2023 Önerilen Ajanlar)',
        options: [
          {
            name: 'Sertralin / Paroksetin',
            classType: 'SSRI',
            dosageGuide: 'Sertralin: 50–200 mg/gün; Paroksetin: 20–50 mg/gün',
            clinicalNote: 'FDA onaylı iki TSSB ilacıdır. İntruzif belirtiler, kaçınma ve hiperarousal kümelerini azaltır.'
          },
          {
            name: 'Venlafaksin XR',
            classType: 'SNRI',
            dosageGuide: '75–225 mg/gün (37.5 mg başlangıç)',
            clinicalNote: 'VA/DoD 2023 kılavuzunda sertralin ve paroksetin ile birlikte önerilen üç temel ajandan biridir.'
          },
          {
            name: 'Prazosin (YALNIZCA Kabus Hedefli)',
            classType: 'Santral Alfa-1 Blokör',
            dosageGuide: '1 mg gece başla; kan basıncı izlemiyle yavaşça 2–10 mg gece (veya bölünmüş) titre et',
            clinicalNote: 'VA/DoD 2023: Genel TSSB belirtileri için ZAYIF ALEYHTE ("suggests against"), ancak TSSB-ilişkili inatçı kabuslar için ZAYIF LEHTE ("weak for") öneri sunar. Ortostatik hipotansiyon ve ilk doz senkobuna dikkat!'
          }
        ],
        durationBeforeSwitch: '6 - 8 Hafta',
        decisionPoints: [
          'VA/DoD 2023 risperidon ve diğer atipik antipsikotikleri genel TSSB monoterapisi için önermez; psikotik bulgular yoksa rutin eklenmemelidir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Yeterli travma odaklı terapi ve optimize edilmiş SSRI/SNRI denemesine rağmen kalıcı işlev kaybı.',
      nextSteps: [
        'Terapi uyumunu, devam eden travma/güvensiz ortamı veya gizli madde kullanımını gözden geçir.',
        'Yoğunlaştırılmış (massed) PE/CPT protokolleri veya farklı travma terapisine geçiş (örn. PE -> EMDR).',
        'Kabuslar için Prazosin değerlendirmesi; uyku için BDT-I.'
      ]
    },
    specialPopulations: [
      {
        population: 'Karmaşık TSSB (C-PTSD — ICD-11)',
        recommendation: 'Klasik TSSB belirtilerine ek olarak kalıcı duygu düzensizliği, değersizlik/utanç ve ilişkisel kopukluk bulunur; çok fazlı travma terapisi + duygu düzenleme becerileri esastır.'
      },
      {
        population: 'Askeri / İlk Müdahale Ekipleri',
        recommendation: 'Ahlaki yaralanma (moral injury) ve uyku bozuklukları sorgulanmalı; grup terapisindense bireysel travma odaklı terapi öncelenmelidir.'
      }
    ],
    clinicalPearls: [
      'TSSB hastasına psikoterapi şansı verilmeden ilk günden alprazolam/klonazepam başlamak travma belleğinin işlenmesini engelleyerek kronikleşmeye katkıda bulunur.',
      'Prazosin kararı genel TSSB ile kabus alt kümesini ayırmalıdır: Raskind 2018 (NEJM) büyük çok merkezli çalışması genel TSSB/uyku sonuçlarında negatif çıkmıştır; fayda yalnızca seçilmiş kabus hastalarında aranmalıdır.'
    ]
  },
  {
    id: 'social-anxiety-guideline',
    title: 'Sosyal Anksiyete Bozukluğu (Sosyal Fobi) Klinik Tedavi Kılavuzu',
    shortTitle: 'Sosyal Anksiyete Kılavuzu',
    category: 'Anksiyete & Travma',
    sourceReference: 'NICE CG159, CANMAT Anxiety Guidelines & WFSBP 2023',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (Clark & Wells Bireysel BDT ve SSRI/Venlafaksin)',
    recommendationStrength: 'Güçlü Öneri (Bireysel BDT ve/veya SSRI/SNRI; Rutin BZD Kaçınımı)',
    regionalDifferences: 'NICE CG159 erişkinlerde bireysel sosyal anksiyete BDT’sini (Clark & Wells veya Heimberg modeli) ilk tercih olarak öne çıkarır ve ilaçsız reddedenlere SSRI sunar; grup BDT veya psikodinamik terapi ikinci sırada yer alır.',
    executiveSummary:
      'Sosyal Anksiyete Bozukluğunda (SAB) kanıt düzeyi en yüksek tedavi bireysel Bilişsel Davranışçı Terapidir (özellikle öz-odaklı dikkat ve güvenlik davranışlarını hedefleyen Clark & Wells veya Heimberg modelleri). Farmakoterapi tercih edildiğinde essitalopram, sertralin, paroksetin, fluvoksamin veya venlafaksin XR birinci basamaktır; rutin benzodiazepin kullanımından kaçınılmalıdır.',
    diagnosticWorkup: [
      'Liebowitz Sosyal Anksiyete Ölçeği (LSAS) ile korku ve kaçınma şiddetinin derecelendirilmesi',
      'Yaygın Sosyal Anksiyete ile "Yalnızca Performans Tipi" ayrımı (konuşma/müzik sahnesi vb.)',
      'Agorafobi, Otizm Spektrum Bozukluğu, Şizoid/Çekingen Kişilik ve Vücut Dismorfik Bozukluğunun dışlanması',
      'Komorbid alkol kullanım bozukluğu ("kendi kendini tedavi etme" amaçlı performans öncesi alkol kullanımı)'
    ],
    corePrinciples: [
      'Sosyal anksiyete hastaları göz kontağından kaçınma, içecek/kalem sıkma veya cümleleri zihninde prova etme gibi "güvenlik davranışları" geliştirir; BDT’de bu güvenlik davranışlarının kaldırılması temeldir.',
      'NICE CG159: Benzodiazepinler, antipsikotikler ve rutin antikonvülsanlar (gabapentin/pregabalin hariç özel durumlar) sosyal anksiyetede birinci basamak değildir.',
      'Yalnızca performans alt tipinde durumsal beta-blokör (propranolol) somatik titreme ve çarpıntıyı azaltabilir; ancak yaygın SAB’de etkisizdir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Bireysel Sosyal Anksiyete BDT’si ve/veya SSRI/SNRI',
        indication: 'Yaygın Sosyal Anksiyete Bozukluğu',
        recommendation: 'Clark & Wells / Heimberg BDT modeli veya essitalopram/sertralin/paroksetin/venlafaksin XR.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (NICE CG159 / CANMAT)',
        options: [
          {
            name: 'Sosyal Anksiyeteye Özgü Bireysel BDT',
            classType: 'Yapılandırılmış Psikoterapi',
            dosageGuide: '14–16 seans (60–90 dk, video geri bildirim ve davranışsal deneylerle)',
            clinicalNote: 'Ağ meta-analizlerinde ilaçlara göre nüks oranı daha düşük, uzun dönem etki büyüklüğü en yüksek müdahaledir.'
          },
          {
            name: 'Essitalopram / Sertralin / Paroksetin',
            classType: 'SSRI',
            dosageGuide: 'Essitalopram: 10–20 mg/gün; Sertralin: 50–200 mg/gün; Paroksetin: 20–50 mg/gün',
            clinicalNote: 'Etkinlik değerlendirmesi için 8–12 hafta gerekebilir. Yanıt sonrası en az 6–12 ay sürdürülmelidir.'
          },
          {
            name: 'Venlafaksin XR',
            classType: 'SNRI',
            dosageGuide: '75–225 mg/gün',
            clinicalNote: 'SSRI yanıtı yetersiz olanlarda veya eşlik eden depresyonda güçlü birinci basamak alternatifi.'
          }
        ],
        durationBeforeSwitch: '8 - 12 Hafta',
        decisionPoints: [
          'Performans-spesifik kaygıda (örn. topluluk önünde konuşma): Olaydan 30–60 dk önce tek doz Propranolol 10–40 mg (astım/bradikardi yoksa) değerlendirilebilir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: Sınıf Değişimi, Pregabalin veya Moklobemid / Fenelzin',
        indication: 'İlk SSRI ve BDT’ye yanıt alınamayan olgular',
        recommendation: 'Başka bir SSRI veya venlafaksine geçiş, kombinasyon (SSRI + BDT) veya pregabalin/MAOI düşünülmesi.',
        evidenceGrade: 'İkinci Basamak Kılavuz Seçeneği (WFSBP / Uzman Değerlendirmesi)',
        options: [
          {
            name: 'Pregabalin',
            classType: 'Alfa-2-Delta Ligandı',
            dosageGuide: '300–600 mg/gün (2-3 bölünmüş dozda)',
            clinicalNote: 'WFSBP kılavuzlarında yüksek doz (≥450–600 mg/gün) SAB’de kanıta sahiptir; sedasyon ve bağımlılık potansiyeli izlenmelidir.'
          },
          {
            name: 'Moklobemid / Fenelzin (Dirençte)',
            classType: 'MAOI',
            dosageGuide: 'Moklobemid: 300–600 mg/gün; Fenelzin: 45–90 mg/gün (uzman merkezde)',
            clinicalNote: 'Fenelzin şiddetli dirençli SAB’de tarihsel olarak yüksek etkilidir ancak tiramin diyeti ve ilaç etkileşimi kısıtlılığı nedeniyle son basamaktır.'
          }
        ],
        durationBeforeSwitch: '6 - 8 Hafta',
        decisionPoints: [
          'Klonazepam seçilmiş ağır dirençli olgularda yalnızca uzman değerlendirmesiyle kısa/ara dönemde düşünülür; bağımlılık riski yüksektir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'En az iki SSRI/SNRI denemesine ve bireysel maruz bırakma odaklı BDT’ye yetersiz yanıt.',
      nextSteps: [
        'Komorbid Çekingen Kişilik Bozukluğu, Otizm Spektrumu veya gizli alkol kullanımını değerlendir.',
        'Yoğunlaştırılmış davranışsal deney odaklı BDT + SSRI/SNRI kombinasyonu uygula.'
      ]
    },
    specialPopulations: [
      {
        population: 'Çocuk ve Ergenler (NICE CG159)',
        recommendation: 'Bireysel veya grup BDT (ebeveyn katılımlı) ilk basamaktır; rutin farmakoterapi çocuk/ergenlerde birincil seçenek olarak önerilmez.'
      }
    ],
    clinicalPearls: [
      'Sosyal anksiyete hastaları terapiye "hiç kaygı hissetmemeyi" hedefleyerek gelir; gerçekçi hedef kaygı olsa dahi güvenlik davranışlarını bırakıp sosyal yaşama katılabilmektir.',
      'Paroksetin veya essitalopramı yanıt alınır alınmaz erken kesmek 6 ay içinde yüksek relaps oranına yol açar; en az 6–12 ay idame önemlidir.'
    ]
  },
  {
    id: 'adhd-guideline',
    title: 'Erişkin ve Çocuk/Ergen DEHB Klinik Tedavi Kılavuzu',
    shortTitle: 'DEHB Tedavi Kılavuzu',
    category: 'Nörogelişimsel',
    sourceReference: 'NICE NG87, CADDRA 4th Ed. & AAP ADHD Clinical Practice Guideline',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (Stimülanların Çekirdek Semptomlarda Etkinliği)',
    recommendationStrength: 'Güçlü Öneri (Okul Öncesi Davranış Terapisi / ≥6 Yaş Stimülan + Psikososyal)',
    regionalDifferences: 'Türkiye’de metilfenidat (kırmızı reçete) ve atomoksetin ruhsatlıdır; lisdeksamfetamin, karışık amfetamin tuzları ve viloksazin erişimi ülke bazında farklılık gösterir. NICE NG87 hafif-orta çocuklarda aile eğitimini önceler.',
    executiveSummary:
      'DEHB yaşam boyu sürebilen nörogelişimsel bir bozukluktur. Okul öncesi (<6 yaş) çocuklarda birinci basamak kanıta dayalı ebeveyn davranış yönetimi eğitimidir. ≥6 yaş çocuk/ergenlerde ve erişkinlerde psikoeğitim + çevresel/davranışsal düzenlemeler eşliğinde stimülanlar (metilfenidat veya lisdeksamfetamin) en yüksek etki büyüklüğüne (~0.8–1.0) sahip birinci basamak farmakoterapidir; atomoksetin, guanfasin XR ve viloksazin temel stimülan-dışı seçeneklerdir.',
    diagnosticWorkup: [
      'Çocuklarda gelişimsel öykü + en az iki ortamdan (ev + okul öğretmen formları) ölçek; erişkinde 12 yaş öncesi başlangıcın doğrulanması',
      'Kardiyovasküler öykü ve ailede ani açıklanamayan ölüm / aritmi / hipertrofik kardiyomiyopati taraması',
      'Bazal boy, kilo (çocuklarda büyüme eğrisi), kan basıncı ve nabız ölçümü',
      'Komorbiditeler: Anksiyete, depresyon, bipolar spektrum, öğrenme güçlüğü, tik bozukluğu ve madde kullanımı',
      'EKG yalnızca kişisel/ailevi kardiyak risk öyküsü veya fizik muayenede anormal bulgu varsa zorunludur'
    ],
    corePrinciples: [
      'Stimülan başlanmadan önce komorbid mani/psikoz ve kontrolsüz hipertansiyon dışlanmalıdır.',
      'Klinik uygulamada stimülanların %70 civarı bir sınıfa (metilfenidat veya amfetamin) yanıt verir; ilk sınıfa yanıtsızlıkta diğer stimülan sınıfına geçmek toplam yanıtı %85–90’a çıkarır.',
      'Stimülan tedavisi madde kullanım bozukluğu riskini artırmaz; aksine çocuklukta uygun tedavi edilen DEHB’de ilerleyen dönemde madde kullanım riski azalabilir (aktif kullanım varsa kötüye kullanım riski düşük uzun salınımlı/stimülan-dışı formülasyonlar tercih edilir).',
      'Rutin boy-kilo, kan basıncı ve kalp hızı izlemi her takip vizitinde yapılmalıdır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Yaşa Göre Davranışsal Müdahale ve Stimülan Monoterapisi',
        indication: 'Okul çağı (≥6 yaş), ergen veya erişkin DEHB',
        recommendation: 'Eğitim/çevresel düzenlemeler + metilfenidat (OROS/uzun salınımlı) veya amfetamin sınıfı (lisdeksamfetamin).',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (NICE NG87 / AAP)',
        options: [
          {
            name: 'Metilfenidat (IR / XR / OROS — Concerta, Ritalin, Medikinet)',
            classType: 'Santral Sinir Sistemi Stimülanı (DAT/NET İnh.)',
            dosageGuide: 'Çocuk: 18–54 mg/gün (OROS); Erişkin: 18–72 mg/gün (TR/bölgesel üst sınırlara göre)',
            clinicalNote: 'Türkiye’de kırmızı reçete ile erişilebilir temel birinci basamak stimülandır. İştah azalması, uykusuzluk ve akşam "rebound" belirtileri izlenmelidir.'
          },
          {
            name: 'Lisdeksamfetamin (Elvanse / Vyvanse)',
            classType: 'Amfetamin Ön İlacı',
            dosageGuide: 'Başlangıç 30 mg sabah; Hedef 30–70 mg/gün',
            clinicalNote: 'Ön ilaç yapısı nedeniyle kötüye kullanım potansiyeli daha düşüktür ve gün boyu (~10–14 saat) düz salınım sağlar (erişime göre).'
          },
          {
            name: 'DEHB Ebeveyn Eğitimi / Erişkin BDT',
            classType: 'Psikososyal Müdahale',
            dosageGuide: 'Okul öncesi ilk basamak; tüm yaşlarda ilaçla birlikte yürütme işlevleri koçluğu/BDT',
            clinicalNote: 'Zaman yönetimi, organizasyon ve erteleme becerilerinde ilaç etkisini tamamlar.'
          }
        ],
        durationBeforeSwitch: '2 - 4 Hafta (Haftalık titre edilerek optimum doz değerlendirmesi)',
        decisionPoints: [
          'Metilfenidat etkisiz veya tolere edilemezse erişim varsa amfetamin sınıfına (lisdeksamfetamin); yoksa atomoksetin veya alfa-2 agoniste geç.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: Stimülan-Dışı Seçenekler (Atomoksetin, Guanfasin, Viloksazin)',
        indication: 'Stimülanlara yanıtsızlık, şiddetli tik/anksiyete/uykusuzluk, aktif stimülan kötüye kullanım riski',
        recommendation: 'Atomoksetin, guanfasin XR veya (erişilebilen ülkelerde) viloksazin ER başlanması.',
        evidenceGrade: 'Kılavuz Önerisi (Stimülan-Dışı Kanıtlı Seçenekler)',
        options: [
          {
            name: 'Atomoksetin (Strattera)',
            classType: 'Selektif Noradrenalin Geri Alım İnhibitörü (NRI)',
            dosageGuide: 'Çocuk (<70 kg): 0.5 mg/kg/gün -> 1.2 mg/kg/gün; Erişkin: 40 mg -> 80–100 mg/gün',
            clinicalNote: '24 saat kesintisiz etki ve sıfır suistimal potansiyeli. Tam etki 4–8 haftada çıkar. CYP2D6 yavaş metabolize edicilerde doz azaltılır; nadir karaciğer hasarı ve gençlerde intihar düşüncesi izlenir.'
          },
          {
            name: 'Guanfasin XR / Klonidin ER',
            classType: 'Alfa-2 Adrenerjik Agonist',
            dosageGuide: 'Guanfasin XR: 1 mg başla, haftada 1 mg artırarak 1–4 mg/gün (kilo/yaşa göre maks 7 mg)',
            clinicalNote: 'Özellikle eşlik eden tik bozukluğu, dürtüsellik/agresyon ve uyku sorunlarında yararlıdır. ANİDEN KESİLİRSE rebound hipertansiyon gelişir — kademeli azaltılmalıdır.'
          },
          {
            name: 'Viloksazin ER',
            classType: 'Stimülan-Dışı SNRI/Modülatör',
            dosageGuide: 'Erişkin 200–600 mg/gün (erişime göre)',
            clinicalNote: 'GÜÇLÜ CYP1A2 inhibitörüdür! Melatonin, tizanidin, teofilin ve klozapin düzeylerini dramatik artırır.'
          }
        ],
        durationBeforeSwitch: 'Atomoksetin için 6-8 hafta; Guanfasin için 2-4 hafta',
        decisionPoints: [
          'Kısmi stimülan yanıtında veya öğleden sonra/duygusal düzensizlikte stimülan + guanfasin XR kombinasyonu (NICE/AAP uyumlu) değerlendirilebilir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Hem metilfenidat hem amfetamin denemelerine ve uygun stimülan-dışı ajana rağmen işlevsel düzelme olmaması.',
      nextSteps: [
        'Tanıyı yeniden gözden geçir: Uyku bozuklukları (OSA/gecikmiş uyku fazı), hipotiroidi, demir eksikliği, bipolar II veya otizm/öğrenme güçlüğü ayrımı.',
        'İlaç uyumunu, öğün/asidik içecek zamanlamasını (amfetamin emilimini azaltır) ve dozlama saatlerini gözden geçir.'
      ]
    },
    specialPopulations: [
      {
        population: 'Okul Öncesi (<6 Yaş) Çocuklar (AAP)',
        recommendation: 'Birinci basamak kesinlikle ebeveyn davranış terapisidir; ilaç yalnızca ağır vakalarda ve davranış terapisi başarısızsa çok dikkatli uzman takibiyle düşünülür.'
      },
      {
        population: 'Erişkin DEHB ve Komorbid Anksiyete/Depresyon',
        recommendation: 'Önce en ağır/riskli tablo (örn. ağır majör depresyon veya mani) stabilize edilir; stabil depresyon/anksiyeteye eşlik eden DEHB’de stimülan veya atomoksetin güvenle başlanabilir.'
      }
    ],
    clinicalPearls: [
      'Çocuklarda metilfenidatın iştah kesici etkisini yönetmek için ilacı kahvaltıdan hemen sonra verin ve akşam yüksek kalorili öğün/ara öğün planlayın.',
      'Birçok ailede "ilaç bağımlılık yapar" korkusu tedaviyi yarıda bıraktırır; OROS metilfenidat ve lisdeksamfetamin gibi kontrollü salınımlı formlar yavaş yükselme kinetiği sayesinde bağımlılık riskini minimize eder.'
    ]
  }
];
