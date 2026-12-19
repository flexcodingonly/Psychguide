import { ClinicalGuideline } from '../../types';

export const ADDICTION_EMERGENCY_NEUROPSYCH_GUIDELINES: ClinicalGuideline[] = [
  {
    id: 'benzodiazepine-tapering-guideline',
    title: 'Benzodiazepin Azaltma ve Kesme (Tapering) Kılavuzu',
    shortTitle: 'Benzodiazepin Tapering (ASAM 2025)',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM 2025 Joint Clinical Practice Guideline on Benzodiazepine Tapering',
    lastUpdated: '2025 (ASAM 2025 Ortak Kılavuzu)',
    evidenceCertainty: 'Orta-Yüksek (Kademeli Kişiselleştirilmiş Azaltma Konsensüsü)',
    recommendationStrength: 'Güçlü Öneri (Ani Kesmeden Kaçınma; Bireyselleştirilmiş Hızda %5–%10 Azaltma)',
    regionalDifferences: 'ASAM 2025 ortak kılavuzu (ASAM, APA, AAN, AGS, ACMT vb.) katı sabit zaman çizelgeleri yerine hasta merkezli, ortak karar alma temelli hız ayarlı taperingi zorunlu kılar; yaşlılar ve yüksek doz kullanıcılarda süre aylar-yıllar alabilir.',
    executiveSummary:
      'ASAM 2025 Ortak Kılavuzu, uzun süreli (≥4 hafta veya fiziksel bağımlılık gelişmiş) benzodiazepin (BZD) kullanan hastalarda risklerin yararları aştığı durumlarda ani veya hızlı kesimden KESİNLİKLE kaçınılmasını vurgular (nöbet, deliryum, uzamış yoksunluk ve intihar riski). Başlangıç hızı tipik olarak her 2–4 haftada bir mevcut dozun %5–%10 azaltılması şeklindedir ve 2 haftada %25’i geçmemelidir; semptom çıkarsa tapering duraklatılır veya yavaşlatılır.',
    diagnosticWorkup: [
      'Kullanılan tüm BZD ve Z-ilaçların süresi, günlük toplam dozu (diazepam eşdeğeri hesabı) ve eşzamanlı opioid/alkol kullanımının saptanması',
      'Komorbid anksiyete, insomni, travma ve nöbet öyküsü',
      'Yaşlılarda düşme, kognitif bozulma, araç kullanma güvenliği ve polifarmasi taraması',
      'Birden fazla kaynaktan temin veya kullanım bozukluğu şiddetinin değerlendirilmesi'
    ],
    corePrinciples: [
      '⚠️ ASLA ANİDEN KESMEYİN: Fiziksel bağımlılık gelişmiş hastalarda BZD’nin aniden kesilmesi hayatı tehdit eden yoksunluk nöbeti, psikoz ve deliryuma yol açabilir.',
      'Standart Başlangıç Hızı (ASAM 2025): Genellikle her 2–4 haftada mevcut dozun %5–%10’u azaltılır; azaltma hızı hiçbir rutin fazda 2 haftada %25’i AŞMAMALIDIR.',
      'Hiperbolik / Düşük Doz Sonu Hassasiyeti: Toplam doz küçüldükçe (son basamaklar) GABA-A reseptör doluluk değişimi büyür; bu nedenle son dönemlerde doz adımları daha da küçültülüp süre uzatılmalıdır.',
      'Hasta yoksunluk belirtisi yaşarsa hızı artırmayın — hastayla ortak kararla mevcut dozu birkaç hafta sabit tutun (hold/pause) ve ancak stabilleşince devam edin.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Risk-Yarar Ortak Kararı ve Azaltma Planı Oluşturma',
        indication: 'Kronik günlük BZD kullanımı (≥4 hafta), özellikle yaşlılar veya eşzamanlı opioid kullanımı',
        recommendation: 'Ortak karar alma ile bireyselleştirilmiş azaltma hızı belirle; eşzamanlı opioid alanlarda aşırı doz riskini azalt.',
        evidenceGrade: 'ASAM 2025 Kılavuz Standardı',
        options: [
          {
            name: 'Mevcut Ajanla Yavaş Tapering (%5–%10 / 2–4 Hafta)',
            classType: 'Ayaktan BZD Azaltma Stratejisi',
            dosageGuide: 'Her 2–4 haftada mevcut dozdan %5–%10 düşüm (maks <%25 / 2 hafta)',
            clinicalNote: 'Kısa etkili ajanda (alprazolam/lorazepam) dozlar arası çekilme çok şiddetliyse veya küçük tablet bölünemiyorsa uzun etkili diazepam/klonazepama eşdeğer çapraz geçiş düşünülebilir.'
          },
          {
            name: 'Bireyselleştirilmiş Diazepam Eşdeğer Geçişi (Seçilmiş Olgularda)',
            classType: 'Uzun Etkili BZD Geçişi',
            dosageGuide: 'Örn. Alprazolam/Lorazepam -> eşdeğer Diazepam (yarı ömür uzunluğu sayesinde dalgalanmayı azaltır; yaşlı ve sirozda DİKKAT!)',
            clinicalNote: 'ASAM 2025 herkesi otomatik diazepama çevirmeyi şart koşmaz; mevcut ilacından memnunsa aynı ilaçla sıvı/küçük doz azaltımı yeterlidir. Karaciğer yetmezliğinde lorazepamla devam daha güvenlidir.'
          }
        ],
        durationBeforeSwitch: 'Aylar – 1+ Yıl (Kullanım süresine ve tolerabiliteye göre)',
        decisionPoints: [
          'Çok yüksek doz veya gebelik / ağır komorbiditede ayaktan plan güvenli değilse yatarak detoks/stabilizasyon değerlendirilir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Yoksunluk Yönetimi ve Psikososyal Destek',
        indication: 'Tapering sürecinde gelişen rebound anksiyete, uykusuzluk veya somatik yoksunluk',
        recommendation: 'Azaltmayı geçici duraklatma + BDT / BDT-I desteği (rutin antikonvülsan/gabapentinoid ekleme zorunlu değildir).',
        evidenceGrade: 'ASAM 2025 Kılavuzu',
        options: [
          {
            name: 'BDT / BDT-I ve Davranışsal Destek',
            classType: 'Psikososyal Müdahale',
            dosageGuide: 'Tapering sürecine eşlik eden BDT başarı oranını anlamlı ölçüde artırır',
            clinicalNote: 'Hastanın bedensel yoksunluk duyumlarını "kalıcı hastalık dönüşü" olarak yorumlamasını düzeltir.'
          },
          {
            name: 'Ek İlaçlar (Gabapentin / Karbamazepin — Seçilmiş Durumlar)',
            classType: 'Yardımcı Farmakoterapi',
            dosageGuide: 'Rutin ayaktan taperingde önerilmez; yatarak hızlı/kompleks detoksta seçilmiş hastalarda düşünülebilir',
            clinicalNote: 'Opioid ile birlikte kullanılıyorsa nalokson reçetelenmesi unutulmamalıdır.'
          }
        ],
        durationBeforeSwitch: 'Semptom stabilize olana dek bekle',
        decisionPoints: [
          'Kısa süreli (<2-4 hafta) kullanımda daha hızlı azaltma veya durdurma mümkün olabilir; ancak >1 yıl kullanımda sabır temel ilaçtır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Çok düşük son dozlarda tekrarlayan başarısız kesim veya ağır uzamış yoksunluk sendromu (BIND).',
      nextSteps: [
        'Sıvı formülasyon veya hassas bölme ile mikro-azaltma (%2–%5 aylık) uygula.',
        'Bazı yaşlı veya dirençli hastalarda tamamen sıfırlamaktansa güvenli düşük idame doza inmek (harm reduction) dahi anlamlı kazanım kabul edilir.'
      ]
    },
    specialPopulations: [
      {
        population: 'Eşzamanlı Opioid Kullanan Hastalar',
        recommendation: 'Opioid + BZD solunum arresti riskini katlar! ASAM 2025 yüksek risk durumunda öncelikle daha tehlikeli ajanı belirleyip aşamalı azaltmayı ve hastaya mutlaka NALOKSON sağlanmasını önerir.'
      },
      {
        population: 'Gebelik',
        recommendation: 'İlk trimesterde ani kesim nöbet ve yoğun stres yaratabileceğinden yavaş ve dikkatli tıbbi gözetimle planlanır.'
      }
    ],
    clinicalPearls: [
      'ASAM 2025’in en net mesajı: Hasta üzerinde baskı kurup "ya tamamen kesersin ya da reçete yazmam" demek hastayı yasadışı sahte/fentanilli tabletlere veya acil servislere iter.',
      'Rebound anksiyete/insomni 1–4 hafta içinde zirve yapıp yatışma eğilimindedir; gerçek temel bozukluk nüksü ise haftalar içinde kademeli olarak yerleşir.'
    ]
  },
  {
    id: 'opioid-use-disorder-guideline',
    title: 'Opioid Kullanım Bozukluğu (OKB / OUD) Klinik Tedavi Kılavuzu',
    shortTitle: 'Opioid Kullanım Bozukluğu Kılavuzu',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM National Practice Guideline for OUD (2020 Update), NICE TA114 & SAMHSA',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (Buprenorfin ve Metadon İçin Mortalite Azaltıcı Birinci Basamak Kanıtları)',
    recommendationStrength: 'Güçlü Öneri (MOUD İdame Tedavisi > Yalnızca Detoksifikasyon)',
    regionalDifferences: 'Türkiye’de AMATEM merkezlerinde Buprenorfin/Nalokson (Suboxone) ve Naltrekson yaygın temel ajanlardır; metadon idamesi düzenlemesi sınırlıyken ABD/AB’de metadon, buprenorfin (oral ve aylık depo) ve uzun etkili IM naltrekson standarttır.',
    executiveSummary:
      'Opioid Kullanım Bozukluğunda (OUD) "yalnızca arındırma/detoksifikasyon" (ilaçsız bırakma) yüksek nüks ve aşırı doz ölüm riski nedeniyle tek başına ÖNERİLMEZ. Kanıta dayalı standart bakım Opioid Kullanım Bozukluğu İlaçları (MOUD) ile idamedir: Buprenorfin/Nalokson (kısmi mü-agonisti — presipite yoksunluk önlemi için COWS ≥8–12 beklenir veya mikro-indüksiyon uygulanır), Metadon ve tamamen detoksifiye hastalarda Uzatılmış Salınımlı Naltrekson. Tüm hastalara ve yakınlarına NALOKSON kurtarma eğitimi verilmelidir.',
    diagnosticWorkup: [
      'Son opioid alım saati, formu (kısa etkili eroin/oksikodon vs uzun etkili metadon/fentanil analogları) ve COWS (Clinical Opiate Withdrawal Scale) skoru',
      'İdrar madde taraması, Hepatit B/C, HIV, gebelik testi ve EKG (metadon QTc takibi)',
      'Eşlik eden benzodiazepin, alkol veya stimülan kullanımı (solunum depresyonu riski!)'
    ],
    corePrinciples: [
      '⚠️ TEK BAŞINA DETOKS ÖLÜMCÜL OLABİLİR: Arındırma sonrası tolerans hızla kaybolur; hasta ilk nükste önceki dozunu aldığında fatal aşırı doz gerçekleşir! Uzun dönem MOUD idamesi mortaliteyi ~%50 azaltır.',
      'Presipite Yoksunluk Kuralı: Buprenorfin mü reseptörüne çok yüksek afiniteyle bağlanan kısmi agonisttir. Hasta tam opioid etkisindeyken (COWS <8) verilirse mevcut tam agonisti yerinden sökerek şiddetli ani yoksunluk başlatır! Geleneksel indüksiyon için orta düzey objektif yoksunluk (COWS ≥8–12) beklenmelidir.',
      'Nalokson Kurtarma Kuralı: Her OUD hastasına ve ailesine solunum depresyonunda kullanılmak üzere intranazal/IM nalokson eğitimi verilmelidir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Opioid Agonist/Parsiyel Agonist İdame Tedavisi (MOUD)',
        indication: 'Orta-ağır Opioid Kullanım Bozukluğu',
        recommendation: 'Buprenorfin/Nalokson (sublingual veya depo) ya da Metadon (yetkili programlarda) başlanması.',
        evidenceGrade: 'Mortalite Azaltıcı Birinci Basamak Standardı (ASAM / NICE TA114)',
        options: [
          {
            name: 'Buprenorfin / Nalokson (Suboxone — Dilaltı)',
            classType: 'Parsiyel Mü-Opioid Agonisti + Antagonist',
            dosageGuide: 'COWS ≥8–12 iken 2–4 mg dilaltı başla; 1. gün 8–12 mg; İdame 8–24 mg/gün (maks 24 mg)',
            clinicalNote: 'Tavan etkisi sayesinde solunum depresyonu riski metadondan çok düşüktür. İkinci gün idameye çıkılır; yutulmaz, dilaltında eritilir (nalokson yalnızca IV enjeksiyonu caydırmak için eklenmiştir).'
          },
          {
            name: 'Metadon (Yetkili Merkezlerde)',
            classType: 'Tam Mü-Opioid Agonisti',
            dosageGuide: 'Başlangıç ≤20–30 mg/gün (aşırı doz riski nedeniyle ilk haftalarda çok yavaş artış); İdame 60–120 mg/gün',
            clinicalNote: 'Çok yüksek toleranslı ve şiddetli bağımlılıkta retansiyonu yüksek ancak QTc uzaması ve ilk 2 haftada birikimli solunum depresyonu riski nedeniyle yakın izlem gerektirir.'
          },
          {
            name: 'Uzatılmış Salınımlı Naltrekson (Vivitrol) / Oral Naltrekson',
            classType: 'Tam Mü-Opioid Antagonisti',
            dosageGuide: '380 mg IM ayda 1 (EN AZ 7–14 GÜN tam opioid-serbest yıkama sonrası!)',
            clinicalNote: 'Agonist tedavi istemeyen veya yüksek motivasyonlu olgularda seçenektir. Yıkama tamamlanmadan verilirse şiddetli presipite yoksunluk gelişir; ilaç bırakıldığında tolerans düştüğü için aşırı doz uyarısı yapılmalıdır.'
          }
        ],
        durationBeforeSwitch: 'İndüksiyon 1–3 gün; idame uzun dönem',
        decisionPoints: [
          'Fentanil veya metadon gibi uzun/lipofilik opioid kullananlarda klasik COWS beklemesi zorsa uzman protokolü olarak "düşük doz (Bernese) mikro-indüksiyon" tercih edilebilir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Buprenorfin/nalokson maksimum dozlarına rağmen devam eden enjeksiyon opioid kullanımı veya şiddetli aşerme.',
      nextSteps: [
        'Buprenorfin dozunu 16–24 mg bandına optimize et veya metadon programına geçişi değerlendir.',
        'Eşlik eden psikososyal destek, barınma ve komorbid depresyon/TSSB tedavisini entegre et (ancak psikoterapiye katılmama gerekçesiyle MOUD ASLA kesilmemelidir).'
      ]
    },
    specialPopulations: [
      {
        population: 'Gebelikte Opioid Kullanım Bozukluğu',
        recommendation: 'Gebelikte detoksifikasyon fetal stres ve yüksek nüks riski nedeniyle ÖNERİLMEZ! Buprenorfin (gebelikte monoproduct veya gerekirse bup/nal) ya da metadon idamesi standarttır; doğum sonrası yenidoğan opioid yoksunluk sendromu (NOWS) için pediatri hazırlığı yapılır.'
      }
    ],
    clinicalPearls: [
      'Buprenorfin yüksek afinitesi sayesinde yalnızca başka opioidlerin etkisini bloke etmekle kalmaz; cerrahi veya akut şiddetli ağrı gerekirse buprenorfini kesmeden multimodal analjezi ve anestezi konsültasyonu gerekir.',
      'Nalokson kısa yarı ömürlüdür (30–90 dk); uzun etkili opioid veya fentanil aşırı dozunda hasta tekrar solunum arrestine girebilir — mutlaka 112 ve acil hastane izlemi gerekir.'
    ]
  },
  {
    id: 'stimulant-use-disorder-guideline',
    title: 'Uyarıcı (Stimülan) Kullanım Bozukluğu Klinik Tedavi Kılavuzu',
    shortTitle: 'Stimülan Kullanım Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM / AAAP Clinical Practice Guideline on Stimulant Use Disorder (2023–2024)',
    lastUpdated: '2024 (ASAM/AAAP 2023-2024 Kılavuzu)',
    evidenceCertainty: 'Yüksek (Kontinjans Yönetimi) / Düşük-Orta (Etiket Dışı İlaçlar)',
    recommendationStrength: 'Güçlü Öneri (Kontinjans Yönetimi + BDT); Şartlı/Etiket Dışı İlaç Seçenekleri',
    regionalDifferences: 'Kokain veya amfetamin/metamfetamin kullanım bozukluğu için FDA, EMA veya TİTCK tarafından RESMİ ONAYLI HİÇBİR FARMAKOTERAPİ YOKTUR! Tüm ilaçlar (naltrekson+bupropion ADAPT-2 rejimi, mirtazapin, topiramat) etiket dışıdır.',
    executiveSummary:
      'Kokain ve amfetamin/metamfetamin kullanım bozukluklarında FDA/EMA/TİTCK onaylı spesifik ilaç yoktur; bu nedenle KANIT DÜZEYİ EN YÜKSEK BİRİNCİ BASAMAK TEDAVİ Kontinjans Yönetimi (Contingency Management — CM), Bilişsel Davranışçı Terapi (BDT) ve Toplum Pekiştirme Yaklaşımıdır (CRA). Seçilmiş metamfetamin olgularında naltrekson + bupropion XL (ADAPT-2 çalışması, NNT ~9) veya mirtazapin etiket dışı olarak değerlendirilebilir; ancak etki büyüklükleri mütevazıdır.',
    diagnosticWorkup: [
      'Kardiyovasküler değerlendirme: Hipertansiyon, göğüs ağrısı, aritmi ve kardiyomiyopati taraması (kokain/metamfetamin vazospazm yapar!)',
      'Uyarıcı-ilişkili psikoz ile primer şizofreni ayrımı',
      'İntihar/depresyon değerlendirmesi (özellikle kullanım sonrası "crash" döneminde şiddetli disfori ve intihar riski)',
      'Enjeksiyon kullanımında HIV/HCV/HBV taraması ve fentanil bulaşı açısından zarar azaltma (nalokson!)'
    ],
    corePrinciples: [
      'Kontinjans Yönetimi (CM — negatif idrar testine anında somut/maddi olmayan veya kupon ödüllü pekiştirme) şu anda uyarıcı kullanım bozukluğunda EN GÜÇLÜ kanıta sahip müdahaledir.',
      'Hiçbir ilacın resmi onayı olmadığını açıkça belirtin; aşırı psikomotor stimülasyon/psikoz gelişiminde akut tedavi benzodiazepin ± antipsikotiktir.',
      'Kokain kullanımına bağlı akut hipertansif kriz veya göğüs ağrısında tek başına seçici olmayan beta-blokörlerin ("unopposed alpha stimulation" tartışmalı olmakla birlikte) yerine benzodiazepin ve nitrat/kalsiyum kanal blokörü acil tıpta tercih edilir.',
      'Kaçak sokak uyarıcılarında (kokain/metamfetamin) giderek artan oranda fentanil kontaminasyonu görülebildiğinden zarar azaltma kapsamında nalokson eğitimi hayati önem taşır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Kontinjans Yönetimi (CM) ve BDT / CRA',
        indication: 'Kokain veya Amfetamin/Metamfetamin Kullanım Bozukluğu',
        recommendation: 'Kontinjans Yönetimi programı (mümkünse BDT veya Toplum Pekiştirme Yaklaşımı ile kombine) uygulanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (ASAM / AAAP)',
        options: [
          {
            name: 'Kontinjans Yönetimi (Contingency Management)',
            classType: 'Davranışsal Müdahale',
            dosageGuide: '12+ hafta boyunca düzenli doğrulanan negatif toksikoloji/katılıma anında pekiştirme',
            clinicalNote: 'Dopaminerjik ödül sistemini doğrudan hedefleyerek yoksunluk ve tedavide kalma oranlarını anlamlı artırır.'
          },
          {
            name: 'BDT + Motivasyonel Görüşme / Matrix Modeli',
            classType: 'Yapılandırılmış Terapi',
            dosageGuide: 'Haftalık bireysel/grup seansları (tetikleyici kaçınma, aşerme sörfü)',
            clinicalNote: 'CM ile birleştirildiğinde uzun dönem relaps önlemeyi güçlendirir.'
          }
        ],
        durationBeforeSwitch: '12 Hafta (Davranışsal takip)',
        decisionPoints: [
          'Orta-ağır metamfetamin kullanım bozukluğunda hastayla şeffaf paylaşımla etiket dışı farmakoterapi eklenmesi tartışılabilir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Seçilmiş Etiket Dışı Farmakoterapi (Şeffaf Kanıt Sınırlarıyla)',
        indication: 'Yüksek yoğunluklu psikososyal müdahaleye ek destek arayan orta-ağır olgular',
        recommendation: 'Metamfetaminde Naltrekson + Bupropion XL (ADAPT-2) veya Mirtazapin; kokainde topiramat/psikostimülan (komorbid DEHB varsa uzman takibinde).',
        evidenceGrade: 'Koşullu / Etiket Dışı Seçenek (Mütevazı Etki Büyüklüğü — Resmi Onay Yok)',
        options: [
          {
            name: 'Uzatılmış Salınımlı Naltrekson + Bupropion XL (ADAPT-2 Protokolü)',
            classType: 'Etiket Dışı Kombinasyon',
            dosageGuide: 'XR Naltrekson 380 mg IM (3 haftada bir) + Bupropion XL 450 mg/gün',
            clinicalNote: 'Trivedi et al. (NEJM 2021) ADAPT-2 RKÇ’sinde metamfetamin kullanım bozukluğunda plaseboya kıyasla anlamlı ancak mütevazı fark (%13.6 vs %2.5 ağırlıklı yanıt) göstermiştir. Nöbet öyküsünde ve opioid kullanımında KONTRENDİKEDİR!'
          },
          {
            name: 'Mirtazapin (Metamfetaminde Seçilmiş Olgular)',
            classType: 'NaSSA (Etiket Dışı)',
            dosageGuide: '30 mg gece',
            clinicalNote: 'Coffin et al. çalışmalarında MSM popülasyonunda metamfetamin kullanımını azalttığına dair pozitif RKÇ verisi vardır.'
          }
        ],
        durationBeforeSwitch: '6 - 12 Hafta (Yarar yoksa kesilmelidir)',
        decisionPoints: [
          'Eşlik eden gerçek çocukluk başlangıçlı DEHB varsa ASAM/AAAP 2023-2024 yüksek doz kontrollü stimülan tedavisinin dikkatli tıbbi izlemle değerlendirilebileceğini belirtir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Psikososyal programa rağmen süren yoğun kullanım veya tekrarlayan stimülan psikozu.',
      nextSteps: [
        'Madde-ilişkili psikoz tekrarlıyorsa geçici kısa süreli atipik antipsikotik ve yoğun yatarak stabilizasyon.',
        'Zarar azaltma (nalokson dağıtımı, steril malzeme, hepatit/HIV önleme) ve barınma/istihdam desteği.'
      ]
    },
    specialPopulations: [
      {
        population: 'Stimülan İntoksikasyonu ve Akut Psikoz',
        recommendation: 'Ajitasyonda birinci basamak benzodiazepindir (lorazepam/diazepam) — hipertansiyonu ve nöbet eşiğini düzeltir. Antipsikotik yalnızca belirgin halüsinasyon/hezeyan sürerse düşük dozda eklenir.'
      }
    ],
    clinicalPearls: [
      'Disülfiram kokainde geçmişte çalışılmış olsa da hepatotoksisite ve alkol etkileşimi riski nedeniyle güncel ASAM/AAAP kılavuzunda tipik rutin tercih değildir.',
      'Hastada şiddetli paranoya ve işitsel halüsinasyonlar görülse bile ilk 1–2 hafta madde kesildikten sonra hızlı düzelme varsa tanı primer şizofreni değil stimülan-ilişkili psikozdur.'
    ]
  },
  {
    id: 'tobacco-use-disorder-guideline',
    title: 'Tütün Kullanım Bozukluğu ve Psikiyatride Sigara Bırakma Kılavuzu',
    shortTitle: 'Tütün Kullanımı & CYP1A2 Uyarısı',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'NICE NG209, USPSTF, ATS Guideline & Maudsley CYP1A2 Safety',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (Vareniklin, Kombine NRT ve Sitizin İçin Güçlü Kılavuz Kanıtı)',
    recommendationStrength: 'Güçlü Öneri (Vareniklin veya Kombine NRT + Davranışsal Destek)',
    regionalDifferences: 'Vareniklin EAGLES çalışması sonrasında FDA ve EMA kara kutu nöropsikiyatrik uyarısı kaldırılmış olup psikiyatrik hastalarda dahi birinci basamak en etkin tek ajandır; Sitizin (Cytisine) Türkiye/AB’de (Tabex vb.) ruhsatlı etkin bir bitkisel-kökenli alfa4-beta2 parsiyel agonistidir.',
    executiveSummary:
      'Tütün Kullanım Bozukluğunda (nikotin bağımlılığı) en yüksek bırakma oranlarını Vareniklin veya Kombine Nikotin Replasman Tedavisi (NRT bant + hızlı etkili sakız/pastil) ile davranışsal danışmanlık kombinasyonu sağlar; Bupropion SR ve Sitizin diğer kanıtlı seçeneklerdir. PSİKİYATRİDE KRİTİK KURAL: Tütün dumanındaki polisiklik aromatik hidrokarbonlar (nikotin DEĞİL!) CYP1A2’yi güçlü indükler — KLOZAPİN veya OLANZAPİN kullanan hasta sigarayı bıraktığında (NRT alsa bile!) kan düzeyi %50–100 fırlayarak ağır toksisiteye yol açar!',
    diagnosticWorkup: [
      'Fagerström Nikotin Bağımlılık Testi ve günlük sigara adedi / uyanınca ilk sigara süresi',
      '⚠️ Güncel psikiyatrik ilaç listesinin CYP1A2 açısından taranması: KLOZAPİN, OLANZAPİN, haloperidol, duloksetin, fluvoksamin!',
      'Nöbet eşiği (bupropion öncesi), kardiyovasküler durum ve gebelik değerlendirmesi'
    ],
    corePrinciples: [
      '⚠️ SİGARA BIRAKMA = CYP1A2 İNDÜKSİYONUNUN KALKMA ALARMIDIR! İndüksiyon nikotinden değil dumanın kendisinden kaynaklanır; bu nedenle hasta nikotin bandı kullansa bile sigarayı bıraktığı 3–7 gün içinde klozapin ve olanzapin düzeyleri hızla yükselir (gerekirse bazal/kontrol klozapin düzeyi + %25–50 doz azaltımı planlayın!).',
      'Vareniklin EAGLES (8.144 hasta) RKÇ’sinde stabil psikiyatrik hastalarda (depresyon, bipolar, şizofreni) plasebodan fazla nöropsikiyatrik yan etki yapmamış ve plasebo/NRT/bupropiondan daha yüksek bırakma oranı sağlamıştır.',
      'Tek başına nikotin bandı yerine "Bant (bazal) + Sakız/Pastil/Sprey (ani aşerme)" kombine NRT neredeyse varenikline eşdeğer etkinlik sunar.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Vareniklin, Kombine NRT veya Sitizin + Davranışsal Destek',
        indication: 'Sigara / tütün bırakmak isteyen veya zarar azaltmaya hazır tüm erişkinler',
        recommendation: 'Vareniklin veya kombine NRT (bant + hızlı form) ya da sitizin + kısa davranışsal destek.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (ATS / NICE NG209)',
        options: [
          {
            name: 'Vareniklin (Champix)',
            classType: 'Alfa-4 Beta-2 Nikotinik Parsiyel Agonist',
            dosageGuide: '1–3. gün 0.5 mg 1×1; 4–7. gün 0.5 mg 2×1; 8. gün–12. hafta 1 mg 2×1 (yemekle/bol suyla)',
            clinicalNote: 'En yüksek tek ajan bırakma oranına sahiptir. Bulantı ve canlı rüyalar en sık yan etkidir; yemek sonrası almak bulantıyı azaltır.'
          },
          {
            name: 'Kombine Nikotin Replasman Tedavisi (NRT)',
            classType: 'Nikotinik Agonist',
            dosageGuide: '21 mg/24s (veya 14 mg) transdermal bant + aşerme anında 2–4 mg nikotin sakızı/pastili (8–12 hafta)',
            clinicalNote: 'Stabil psikiyatrik hastalarda güvenlik profili mükemmeldir; CYP1A2’yi indüklemez!'
          },
          {
            name: 'Bupropion SR veya Sitizin (Cytisine)',
            classType: 'NDRI / Alfa-4 Beta-2 Parsiyel Agonist',
            dosageGuide: 'Bupropion SR: 150 mg 3 gün -> 150 mg 2×1 (7–12 hafta); Sitizin: 25 günlük standart azalan şema (TR erişilebilir)',
            clinicalNote: 'Bupropion kilo artışını hafifletir ve eşlik eden depresyonda avantajlıdır (nöbet/yeme bozukluğunda KONTRENDİKE). Sitizin maliyet-etkin güçlü alternatiftir.'
          }
        ],
        durationBeforeSwitch: '12 Hafta (Bırakma başarısında vareniklin ek 12 hafta uzatılabilir)',
        decisionPoints: [
          'Klozapin veya Olanzapin kullanan hastada bırakma gününden önce eczane/psikiyatri koordinasyonu yapılıp 5–7 gün içinde serum düzeyi ve sedasyon kontrolü planlanır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'İlk standart kürde relaps veya yoğun nikotin aşermesi.',
      nextSteps: [
        'Bırakma başarısızlığı "başarısızlık" değil öğrenme adımıdır; ortalama başarılı bırakma çoklu deneme sonrası gelir.',
        'Vareniklin + NRT bandı kombinasyonu veya vareniklin süresinin 24 haftaya uzatılması değerlendirilebilir.'
      ]
    },
    specialPopulations: [
      {
        population: 'Şizofreni / Klozapin Kullanan Hastalar',
        recommendation: 'Vareniklin veya kombine NRT güvenle ve etkinlikle kullanılabilir; ancak duman kesildiğinde klozapin toksisitesini (aşırı sedasyon, nöbet, miyoklonus, hipersalivasyon) önlemek için proaktif doz düşümü/düzey ölçümü ZORUNLUDUR.'
      },
      {
        population: 'Gebelik',
        recommendation: 'Davranışsal destek ilk seçenektir; sigarayı bırakamayan gebelerde hızlı etkili/aralıklı NRT (veya yakın izlemli bant) devam eden sigara içiminden daha güvenlidir.'
      }
    ],
    clinicalPearls: [
      'Hasta "nikotin bandı takıyorum, o yüzden klozapin dozumu değiştirmeye gerek yok" diyorsa mutlaka uyarın: CYP1A2’yi indükleyen madde nikotin değil yanmış tütün dumanıdır!',
      'Hastanın sigarayı bıraktığını söylemeden akut klozapin zehirlenmesiyle acile gelmesi psikiyatri pratiğinin klasik önlenebilir acillerindendir.'
    ]
  },
  {
    id: 'perinatal-depression-guideline',
    title: 'Perinatal Depresyon (Gebelik ve Doğum Sonrası) Tedavi Kılavuzu',
    shortTitle: 'Perinatal Depresyon (ACOG No.5)',
    category: 'Özel Popülasyonlar',
    sourceReference: 'ACOG Clinical Practice Guideline No. 5 (2023), NICE CG192 & LactMed',
    lastUpdated: '2025 (Zuranolon FDA/EMA/MHRA Güncellemesi Dahil)',
    evidenceCertainty: 'Yüksek (BDT/KİT, Sertralin ve Doğum Sonrası Zuranolon İçin Çoklu RKÇ)',
    recommendationStrength: 'Güçlü Öneri (Psikoterapi; Orta-Ağır Olguda SSRI veya Seçilmiş PPD’de Zuranolon)',
    regionalDifferences: 'ACOG CPG No. 5 (2023) gebelikte yeni başlangıçta sertralin/essitalopramı önceler; postpartum depresyonda (PPD) hızlı etkili oral 14 günlük zuranolon ABD (FDA 2023), BK (MHRA) ve AB (EC/EMA 2025) onayı almıştır (TR’de henüz yaygın erişimi yoktur); breksanolon IV ABD pazarından Ocak 2025 itibarıyla çekilmiştir.',
    executiveSummary:
      'Tedavi edilmemiş perinatal depresyon hem anne hem fetüs/bebek bağlanması ve gelişimi için ciddi riskler taşır ("bebek için ilacı kesmek" yanlış ve zararlı bir yaklaşımdır). Hafif-orta depresyonda BDT veya Kişilerarası Terapi (KİT) birinci basamaktır. Orta-ağır olgularda gebelikte daha önce iyi yanıt alınan antidepresanın sürdürülmesi veya yeni başlangıçta sertralin/essitalopram önerilir; emzirmede sertralin (en düşük süt geçişi) ilk tercihtir. Ağır doğum sonrası depresyonda (PPD) 14 günlük oral Zuranolon hızlı remisyon seçeneği sunar.',
    diagnosticWorkup: [
      'EPDS (Edinburgh Doğum Sonrası Depresyon Ölçeği) ile tüm gebelik ve postpartum vizitlerde tarama',
      '⚠️ MUTLAKA BİPOLAR SPEKTRUM VE POSTPARTUM PSİKOZ DIŞLAMASI (geçmiş hipomani/mani, aile öyküsü, bebeğe/kendine zarar düşünceleri)',
      'Anemi, ferritin, TSH/fT4, B12 ve D vitamini düzeylerinin kontrolü (postpartum tiroidit sık taklitçidir!)'
    ],
    corePrinciples: [
      'Klasik hatalı refleksten kaçının: İyi yanıt alınan bir SSRI’yı gebelik öğrenilir öğrenilmez aniden kesmek %50–70 oranında ağır relaps riski yaratır!',
      'Karşılaştırma "ilaç vs sıfır risk" değildir; gerçek karşılaştırma "tedavi edilmemiş depresyonun obstetrik/gelişimsel riskleri vs ilacın mutlak küçük riskleri" arasındadır.',
      'Paroksetin ilk trimester kardiyovasküler malformasyon sinyali nedeniyle yeni başlangıçta ilk tercih değildir (ancak hali hazırda paroksetinle stabil gebede ani değişim bireysel değerlendirilir).',
      'Zuranolon 50 mg akşam yağlı öğünle × 14 gün alınır; en az 12 saat araç/makine kullanmama uyarısı ve anne sütüne çok düşük geçiş (RID <%1) bilgisiyle yönetilir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Hafif-Orta Perinatal Depresyon: BDT / Kişilerarası Terapi (KİT)',
        indication: 'Hafif veya orta şiddette antenatal/postnatal depresyon',
        recommendation: 'Yapılandırılmış perinatal BDT veya KİT başlanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (ACOG No. 5 & NICE CG192)',
        options: [
          {
            name: 'Perinatal KİT (Kişilerarası Terapi) / BDT',
            classType: 'Psikoterapi',
            dosageGuide: '8–16 seans (anneliğe geçiş, eş desteği, uyku/bakım paylaşımı odaklı)',
            clinicalNote: 'Hafif-orta olgularda ilaç maruziyeti olmadan etkin iyileşme sağlar; ağır olgularda ilaçla birleştirilir.'
          }
        ],
        durationBeforeSwitch: '4 - 6 Hafta',
        decisionPoints: [
          'Orta-ağır şiddet, intihar düşüncesi, işlev kaybı veya psikoterapiye yanıtsızlıkta Adım 2 farmakoterapiye geçilir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Orta-Ağır Olgular: SSRI (Sertralin/Essitalopram) veya PPD’de Zuranolon',
        indication: 'Orta-ağır gebelik/doğum sonrası depresyonu (bipolarite dışlanmış!)',
        recommendation: 'Gebelik ve emzirmede Sertralin/Essitalopram; ağır PPD’de erişilebilen ülkelerde oral Zuranolon.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi / RKÇ Kanıtı (ACOG No. 5 / SKYLARK & ROBIN RKÇ)',
        options: [
          {
            name: 'Sertralin',
            classType: 'SSRI (LactMed En Tercih Edilen)',
            dosageGuide: '25–50 mg başla; 50–150 mg/gün (gebelikte 3. trimesterde artan dağılım hacmi nedeniyle doz ayarı gerekebilir)',
            clinicalNote: 'Emzirmede anne sütüne geçişi en düşük (%<0.5–2 RID) ve yenidoğan serumunda genellikle saptanamayan seviyededir.'
          },
          {
            name: 'Essitalopram / Sitalopram',
            classType: 'SSRI',
            dosageGuide: 'Essitalopram 10–20 mg/gün',
            clinicalNote: 'ACOG No. 5’te sertralinle birlikte yeni başlangıç birinci basamak olarak önerilir.'
          },
          {
            name: 'Zuranolon (Zurzuvae — Erişilebilen Bölgelerde PPD İçin)',
            classType: 'Nörosteroid GABA-A PAM',
            dosageGuide: '50 mg akşamları yağlı öğünle × 14 gün (sedasyonda 40 mg; CYP3A4 inh/orta-ağır böbrek/ağır KC’de 30 mg)',
            clinicalNote: 'SKYLARK (Deligiannidis 2023) çalışmasında 3. günden itibaren hızlı yanıt ve 15. günde belirgin HAM-D düşüşü sağlamıştır. 12 saat araç kullanma yasağı ve gebelik kontrasepsiyon uyarısı şarttır.'
          }
        ],
        durationBeforeSwitch: 'SSRI 4-6 hafta; Zuranolon 15. gün',
        decisionPoints: [
          'Zuranolon 14 gün sonunda yanıt verirse kronik anksiyete/depresyon öyküsü olanlarda standart idame SSRI planı ayrıca değerlendirilir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Yeterli doz SSRI ve terapiye yanıtsızlık veya şiddetli intihar riski / beslenme reddi.',
      nextSteps: [
        'Tanıyı gözden geçir: Gizli Bipolar II depresyonu veya Postpartum Psikoz!',
        'Gebelikte yüksek riskli ağır depresyonda Elektrokonvülsif Terapi (EKT) fetal monitörizasyon eşliğinde güvenli ve hızlı hayat kurtarıcı bir seçenektir.'
      ]
    },
    specialPopulations: [
      {
        population: 'Yenidoğan Adaptasyonu (PNAS)',
        recommendation: '3. trimesterde SSRI kullanan gebelerin bebeklerinin ~%20–30’unda geçici, kendini sınırlayan titreme/huzursuzluk görülebilir (PNAS); bunun için doğum öncesi ilacı aniden kesmek önerilmez çünkü anne doğum sonrası ağır nüks yaşar.'
      }
    ],
    clinicalPearls: [
      'Anne adayının "ilacı bırakırsam bebeğim zarar görmez" düşüncesini verilerle düzeltin: Tedavi edilmemiş maternal depresyon preterm doğum, düşük doğum ağırlığı ve bağlanma sorunlarıyla doğrudan ilişkilidir.',
      'Doğum sonrası intruzif "bebeğe zarar verme" takıntılı düşünceleri (PPD/OKB — hasta ağlar, bıçakları saklar, içgörü tamdır) ile postpartum psikoz hezeyanlarını (ego-sintonik, gerçeği değerlendirme bozuk!) birbirinden mutlaka ayırın.'
    ]
  },
  {
    id: 'postpartum-psychosis-guideline',
    title: 'Postpartum Psikoz Acil Müdahale ve Klinik Tedavi Kılavuzu',
    shortTitle: 'Postpartum Psikoz (ACİL)',
    category: 'Acil Psikiyatri & Kriz',
    sourceReference: 'NICE CG192, ACOG CPG No. 5 (2023), Bergink et al. & Maudsley',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Orta-Yüksek (Doğal Seyir Aciliyeti Nedeniyle Prospektif Klinik Algoritmalar)',
    recommendationStrength: 'Güçlü Öneri (Acil Yatış + Antipsikotik + Lityum / EKT)',
    regionalDifferences: 'İngiltere/Hollanda (NICE CG192) mümkün olan yerlerde Anne-Bebek Psikiyatri Ünitelerini (MBU) önceler; MBU yoksa anne yatışı sırasında bebek güvenliği güvenli ikinci ebeveyn/yakın gözetimiyle sağlanır.',
    executiveSummary:
      'Postpartum Psikoz (PPP) genellikle doğumdan sonraki ilk 2–4 hafta içinde (çoğunlukla 3–14. günler) aniden patlak veren, anne ve bebek yaşamı için ACİL BİR PSİKİYATRİK TABLODUR (infantisid ve intihar riski!). Bipolar spektrum bozukluğuyla kuvvetle ilişkilidir; tanı konur konmaz ACİL YATIŞ, anne-bebek güvenliğinin sağlanması, medikal dışlama (otoimmün ensefalit/tiroid/enfeksiyon) ve hızla ANTİPSİKOTİK + LİTYUM veya ağır olgularda EKT başlanması gerekir.',
    diagnosticWorkup: [
      'Acil organik dışlama: Tam kan, CRP/prokalsitonin (puerperal sepsis!), elektrolitler, TSH/fT4/tiroid otoantikorları, idrar kültürü, karaciğer/böbrek fonksiyonları',
      'Gerekirse Beyin MRG, EEG ve Anti-NMDA reseptör ensefaliti / serebral venöz tromboz dışlaması (postpartum koagülopati riski!)',
      'Bebekle yalnız kalma durumunun acilen sonlandırılması ve bebeğin fiziksel sağlık/güvenlik kontrolü'
    ],
    corePrinciples: [
      '⚠️ TEK BAŞINA ANTİDEPRESAN VEYA "BİRAZ DİNLENSİN" YAKLAŞIMI ÖLÜMCÜLDÜR: Postpartum psikoz saatler içinde deliryum-benzeri şaşkınlık, konfüzyon, hızlı duygu kayması ve hezeyanlı davranışa dönüşebilir.',
      'Postpartum psikozu olan kadınların ~%50’sinde geçmişte bipolar öyküsü vardır; kalan yarısında ise ilk tezahür postpartum dönemdir — uzun dönem bipolar spektrum izlemi gerekir.',
      'Elektrokonvülsif Terapi (EKT) katatoni, beslenme reddi, intihar veya infantisid hezeyanları varsa en hızlı remisyon sağlayan tedavidir.',
      'Lityum akut dönem ve sonrasındaki profilakside temel seçenektir; ancak emzirme planlanıyorsa lityum düzeyi ve bebek izlemi çok sıkı yürütülür (çoğunlukla akut dönemde emzirmeye ara verilmesi/anne güvenliği öncelenir).'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Acil Güvenlik, Medikal Dışlama & Antipsikotik + Kısa BZD Başlangıcı',
        indication: 'Doğum sonrası ani başlayan psikoz, ağır uykusuzluk, konfüzyon, mani veya hezeyanlar',
        recommendation: 'Acil psikiyatrik yatış + 2. kuşak antipsikotik (Olanzapin, Haloperidol veya Risperidon) + akut uykusuzluk/ajitasyon için Lorazepam.',
        evidenceGrade: 'Klinik Uzlaşı Algoritması (Bergink et al. Standart Klinik Protokol)',
        options: [
          {
            name: 'Olanzapin / Risperidon / Haloperidol',
            classType: 'Antipsikotik',
            dosageGuide: 'Olanzapin: 10–20 mg/gün; Risperidon: 2–6 mg/gün; Haloperidol: 2.5–10 mg/gün',
            clinicalNote: 'Psikotik ajitasyonu, maniyi ve persekütuar/bebekle ilgili hezeyanları saatler-günler içinde baskılamaya başlar.'
          },
          {
            name: 'Lorazepam (Akut Uyku Restorasyonu & Ajitasyon)',
            classType: 'Benzodiazepin',
            dosageGuide: '1–2 mg gerektiğinde kısa süreli (uykuyu düzenlemek için ilk birkaç gün)',
            clinicalNote: 'Ağır uykusuzluk psikozu körüklediğinden ilk günlerde uyku restorasyonu kritik önem taşır.'
          }
        ],
        durationBeforeSwitch: 'Saatler–3 Gün içinde yanıt izlemi; hızlıca Lityum eklenmesi değerlendirilir',
        decisionPoints: [
          'Antipsikotik monoterapisi 2–4 günde yeterli yanıt vermezse veya bipolar tablo belirginse Adım 2 Lityum eklenir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Lityum Kombinasyonu veya Acil Elektrokonvülsif Terapi (EKT)',
        indication: 'Antipsikotiklere kısmi yanıt, ağır bipolar/karma epizod, katatoni veya yüksek intihar/infantisid riski',
        recommendation: 'Lityum eklenmesi (hedef serum 0.8–1.0 mEq/L akut) veya acil EKT.',
        evidenceGrade: 'Klinik Remisyon & Nüks Önleme Protokolü (Bergink AJP 2015 / NICE CG192)',
        options: [
          {
            name: 'Lityum Karbonat',
            classType: 'Duygudurum Dengeleyici',
            dosageGuide: '600–900 mg/gün başla -> Akut hedef serum: 0.8–1.0 mEq/L; İdame: 0.6–0.8 mEq/L',
            clinicalNote: 'Nüks oranını en güçlü azaltan ajandır. Emzirme devam edecekse lityum süte yüksek (~%30–50) geçtiğinden bebekte TSH, kreatinin, lityum düzeyi yakın izlenmeli veya mama desteği planlanmalıdır.'
          },
          {
            name: 'Elektrokonvülsif Terapi (EKT)',
            classType: 'Acil Somatik Tedavi',
            dosageGuide: 'Haftada 2–3 seans (katatoni veya ağır riskte derhal)',
            clinicalNote: 'Postpartum psikoz EKT’ye olağanüstü hızlı ve tam yanıt verir.'
          }
        ],
        durationBeforeSwitch: 'EKT 1-2 haftada belirgin iyileşme; Lityum + AP idamesi en az 6-9 ay',
        decisionPoints: [
          'Bipolar tip I tanılı bir kadının sonraki gebeliklerinde postpartum nüks riski %30–50’nin üzerindedir; doğum hemen sonrasında profilaktik lityum planlanmalıdır!'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Antipsikotik + lityum kombinasyonuna rağmen ağır psikoz veya katatoni devamı.',
      nextSteps: [
        'Hemen EKT başlatın.',
        'Anti-NMDA reseptör ensefalitini, steroid psikozunu ve otoimmün tiroid ensefalopatisini tekrar dışlayın.'
      ]
    },
    specialPopulations: [
      {
        population: 'Bilinen Bipolar I Öyküsü Olan Gebeler (Koruyucu Yaklaşım)',
        recommendation: 'Doğum sonrası ilk 24–48 saat içinde profilaktik lityum veya antipsikotik başlatılması (veya gebelikte sürdürülmesi) postpartum psikoz relapsını dramatik olarak düşürür.'
      }
    ],
    clinicalPearls: [
      'Postpartum psikozda belirtiler gün içinde dalgalanabilir ("sabah tamamen normal görünüp akşam akut konfüze ve hezeyanlı olabilir"); tek iyi görünümlü muayeneye aldanıp hastayı eve göndermeyin!',
      'Bebeği etkileyen hezeyanlarda ("bebek şeytani", "bebeği korumak için dünyadan götürmeliyim") acil koruma tartışmasız önceliktir.'
    ]
  },
  {
    id: 'catatonia-guideline',
    title: 'Katatoni Tanı ve Acil Klinik Tedavi Kılavuzu (BAP 2023)',
    shortTitle: 'Katatoni Kılavuzu (BAP 2023)',
    category: 'Acil Psikiyatri & Kriz',
    sourceReference: 'British Association for Psychopharmacology (BAP) 2023 Consensus Guidelines (Rogers et al., J Psychopharmacol 2023)',
    lastUpdated: '2024 (BAP 2023 Güncellemesi)',
    evidenceCertainty: 'Orta-Yüksek (Lorazepam ve EKT İçin Tutarlı Yüksek Yanıt Verisi)',
    recommendationStrength: 'Güçlü Öneri (Lorazepam Testi & Yüksek Doz Titrasyonu; Malign Katatonide Acil EKT)',
    regionalDifferences: 'BAP 2023 kılavuzu katatoni etiyolojisinde %20+ oranında genel tıbbi/otoimmün (anti-NMDAR ensefaliti) neden bulunduğunu vurgular ve güçlü D2 blokörü antipsikotiklerden kaçınılmasını (malign dönüşüm/NMS riski!) standart kılar.',
    executiveSummary:
      'Katatoni yalnızca şizofreninin değil, çoğunlukla duygudurum bozukluklarının (bipolar/depresyon), otizm spektrumunun ve otoimmün/nörolojik hastalıkların (anti-NMDAR ensefaliti) hayatı tehdit edebilen nöropsikiyatrik sendromudur. Tanı ve izlem Bush-Francis Katatoni Değerlendirme Ölçeği (BFCRS) ile yapılır. Birinci basamak tedavi LORAZEPAM meydan okuma testi (1–2 mg IV/IM/PO) ve takibinde günlük bölünmüş yüksek doz lorazepam titrasyonudur; yanıtsızlıkta veya Malign Katatonide (ateş, otonom instabilite, CK artışı) ACİL BİLATERAL EKT hayat kurtarıcıdır.',
    diagnosticWorkup: [
      'Bush-Francis Catatonia Rating Scale (BFCRS) ile bazal skorlama ve lorazepam sonrası objektif yanıt takibi',
      'Hayati bulgular (ateş, taşikardi, labil kan basıncı -> Malign Katatoni / NMS alarmı!)',
      'Laboratuvar: CK (kreatin kinaz), tam kan, böbrek/elektrolit (dehidratasyon, hipernatremi!), lökositoz, demir (düşük serum demiri katatoni/NMS risk faktörüdür)',
      'Organik/otoimmün tarama: Anti-NMDA reseptör ensefaliti, Beyin MRG, EEG (non-konvülsif status epileptikus dışlaması!)',
      'Fiziksel komplikasyon izlemi: DVT/Pulmoner Emboli profilaksisi (DMAH), bası yarası, aspirasyon ve malnütrisyon'
    ],
    corePrinciples: [
      '⚠️ GÜÇLÜ D2 BLOKÖRÜ ANTİPSİKOTİKLERDEN KAÇININ (BAP 2023): Haloperidol veya tipik/yüksek potensli antipsikotik vermek katatoniyi Malign Katatoniye / Nöroleptik Malign Sendroma (NMS) çevirebilir! Tüm şüpheli antipsikotikleri derhal kesin.',
      'Lorazepam Meydan Okuma Testi: 1–2 mg IV/IM (veya 2 mg PO) sonrası 5–30 dk içinde BFCRS’de ≥%50 dramatik açılma tanıyı doğrular (negatif kalması tanıyı dışlamaz).',
      'Katatonik hastalarda yüksek lorazepam dozlarına (6–16+ mg/gün) şaşırtıcı biçimde sedasyon olmadan tam motor açılma yanıtı görülür.',
      'Malign Katatoni (hipertermi + otonomik fırtına + rijidite/stupor) geliştiyse vakit kaybetmeden ACİL BİLATERAL EKT planlanmalıdır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Lorazepam Testi, Yüksek Doz Titrasyonu & Etiyoloji Araştırması',
        indication: 'BFCRS/DSM-5-TR katatoni tanısı (stupor, mutizm, postür alma, balmumu esnekliği, negativizm veya katatonik eksitasyon)',
        recommendation: 'D2 blokörlerini kes; Lorazepam 1–2 mg IV/IM test yap ve yanıt/kısmi yanıtta 6–16 mg/gün bölünmüş doza titre et.',
        evidenceGrade: 'Kılavuz Standartı (BAP 2023 Uzlaşı Önerisi)',
        options: [
          {
            name: 'Lorazepam (Test & Titrasyon)',
            classType: 'Benzodiazepin (GABA-A PAM)',
            dosageGuide: 'Test: 1–2 mg IV/IM/PO; İdame/Titrasyon: 1–2 mg günde 3–4 kez (gerektiğinde uzman gözetiminde 8–16+ mg/gün)',
            clinicalNote: 'Akut katatonide %70–80 civarı yanıt sağlar. Hasta tamamen açıldıktan sonra bile erken kesilirse katatoni hızla nükseder — altta yatan hastalık tedavi edilene kadar sürdürülüp çok yavaş azaltılır.'
          },
          {
            name: 'DVT Profilaksisi & Hidrasyon',
            classType: 'Medikal Koruma',
            dosageGuide: 'Düşük molekül ağırlıklı heparin (DMAH), IV sıvı ve elektrolit takibi',
            clinicalNote: 'Hareketsiz katatonik hastalarda pulmoner emboli en sık önlenebilir ölüm nedenlerinden biridir!'
          }
        ],
        durationBeforeSwitch: 'Testte 5-30 dk; titrasyonda 24-72 saat (Malign Katatonide hemen EKT!)',
        decisionPoints: [
          '48–72 saatte yeterli lorazepam yanıtı yoksa veya herhangi bir anda ateş/otonomik labilite başlarsa Adım 2 ACİL EKT’ye geçilir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak (Malign Katatonide İlk Basamak): Acil EKT ve Amantadin',
        indication: 'Benzodiazepin-dirençli katatoni, malign katatoni veya hayati sıvı/besin reddi',
        recommendation: 'Bilateral Elektrokonvülsif Terapi (EKT); EKT beklerken veya destek olarak NMDA antagonisti (amantadin/memantin).',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (BAP 2023)',
        options: [
          {
            name: 'Elektrokonvülsif Terapi (EKT — Tercihen Bilateral)',
            classType: 'Acil Nöromodülasyon',
            dosageGuide: 'Malign tabloda ilk birkaç gün ardışık günlük, sonra haftada 3 seans',
            clinicalNote: 'Lorazepamın etkinliğini kesmeye gerek olmadan (anestezi ile koordine flumazenil gerekebilir) çok yüksek (%80–90+) remisyon sağlar.'
          },
          {
            name: 'Amantadin / Memantin (Yardımcı Seçenek)',
            classType: 'NMDA Antagonisti / Dopaminerjik',
            dosageGuide: 'Amantadin: 100 mg 2×1 (maks 400 mg/gün); Memantin: 5–20 mg/gün',
            clinicalNote: 'BAP 2023 lorazepam sonrası veya kontrendikasyon/EKT gecikmesinde yardımcı seçenek olarak belirtir (böbrek dozuna dikkat).'
          }
        ],
        durationBeforeSwitch: 'EKT ilk 2–4 seansta klinik açılma',
        decisionPoints: [
          'Altta yatan şizofreni çok belirginse katatoni tamamen çözüldükten sonra antipsikotik gerekirse en düşük D2 riskli ajan (klozapin veya ketiapin/aripiprazol) çok dikkatle başlanır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Lorazepam ve ilk EKT seanslarına kısmi veya yavaş yanıt.',
      nextSteps: [
        'Anti-NMDA reseptör ensefalitini ve otoimmün ensefaliti mutlaka dışla (immünoterapi — steroid/IVIG/plazmaferez gerekebilir!).',
        'EKT seans sıklığını artır ve lorazepam etkileşimini (nöbet eşiğini yükseltmesi) anesteziyle yönet.'
      ]
    },
    specialPopulations: [
      {
        population: 'Otizm Spektrum Bozukluğu (OSB) ile İlişkili Katatoni',
        recommendation: 'Ergen ve genç erişkin OSB’de katatoni görece sıktır; yavaş ilerleyen hareket donması/konuşma kaybı şeklinde gelebilir. Lorazepam ve EKT temeldir.'
      },
      {
        population: 'Gebelikte Katatoni',
        recommendation: 'Yüksek fetal hipoksi ve anne tromboz riski taşır; EKT obstetrik izlem eşliğinde güvenli ve etkin seçenektir.'
      }
    ],
    clinicalPearls: [
      'Yatağında hareketsiz yatan, konuşmayan her hastaya otomatik "ağır şizofreni veya depresyon" deyip haloperidol enjekte etmek hastayı saatler içinde Malign Katatoniye sokabilir!',
      'Anti-NMDA ensefaliti klasik olarak genç kadınlarda başlangıçta psikiyatrik belirtiler ve katatoniyle başlar ve hem antipsikotiklere şiddetli NMS benzeri duyarlılık gösterir hem de immünoterapi gerektirir.'
    ]
  },
  {
    id: 'dementia-bpsd-guideline',
    title: 'Demans ve Davranışsal/Psikolojik Belirtiler (BPSD) Kılavuzu',
    shortTitle: 'Demans & BPSD Kılavuzu',
    category: 'Özel Popülasyonlar',
    sourceReference: 'NICE NG97, APA Antipsychotic Use in Dementia Guideline & FDA/EMA Anti-Amyloid Labels',
    lastUpdated: '2025 (Lecanemab / Donanemab APOE4 & ARIA Güncellemesi Dahil)',
    evidenceCertainty: 'Yüksek (Non-Farmakolojik DICE/HELP & Antipsikotik Mortalite Uyarısı)',
    recommendationStrength: 'Güçlü Öneri (İlaç-Dışı İlk Adım; BPSD’de Risperidon Kısa Süreli İstisnası / Lewy Body Yasağı)',
    regionalDifferences: 'Lecanemab ve Donanemab erken Alzheimer’da FDA onaylıdır; ancak EMA ve MHRA 2025 düzenlemeleri ARIA beyin ödemi/kanama riski nedeniyle bunları YALNIZCA APOE4 taşımayanlar veya heterozigotlarla (0 veya 1 kopya — homozigotlar hariç) sınırlandırmıştır. Türkiye’de kolinesteraz inhibitörleri ve memantin standarttır.',
    executiveSummary:
      'Demansın davranışsal ve psikolojik belirtilerinde (BPSD — ajitasyon, dolaşma, hezeyanlar) birinci basamak DAİMA non-farmakolojik müdahaleler (DICE modeli: ağrı, enfeksiyon, kabızlık, duyusal kayıp, çevre düzenlemesi) ve bakımveren eğitimidir. Tüm antipsikotikler demansa bağlı psikozda MORTALİTE VE İNME ARTIŞI kara kutu uyarısı taşır; yalnızca ağır saldırganlık veya şiddetli distreste diğer yöntemler başarısızsa çok düşük dozda ve 6–12 haftada kesilmek üzere değerlendirilir. LEWY CİSİMCİKLİ DEMANS ve Parkinson demansında yüksek potensli antipsikotikler (haloperidol/risperidon) KONTRENDİKEDİR!',
    diagnosticWorkup: [
      'Geri döndürülebilir nörobilişsel nedenler: B12, folat, TSH, böbrek/karaciğer, elektrolitler, HIV/sifiliz (endikasyon varsa), Beyin MRG',
      'Deliryum ve BPSD dışlaması (akut başlangıçlı ajitasyonda İYE, ağrı, fekal impaksiyon, idrar retansiyonu, yeni başlanan antikolinerjik ilaçlar!)',
      'Demans alt tipi ayrımı: Alzheimer, Vasküler, Frontotemporal (FTD) ve Lewy Cisimcikli Demans (DLB — görsel halüsinasyonlar + dalgalı dikkat + REM uyku davranış bozukluğu + nöroleptik duyarlılık)',
      'Anti-amyloid antikor adayı erken MCI/hafif AD hastalarında amiloid PET/BOS doğrulaması + APOE genotiplemesi (FDA’da risk danışmanlığı, EMA/MHRA’da 0–1 kopya uygunluk sınırı için) + bazal beyin MRG'
    ],
    corePrinciples: [
      '⚠️ ANTİPSİKOTİK KARA KUTU UYARISI (FDA/EMA/NICE NG97): Demanslı yaşlılarda hem tipik hem atipik antipsikotikler tüm nedenlere bağlı mortaliteyi (~1.6–1.7 kat) ve serebrovasküler olayları artırır!',
      '⚠️ LEWY CİSİMCİKLİ DEMANSTA HAYATİ YASAK: Haloperidol veya risperidon verilmesi ölümcül akinezi, ağır rijidite, otonomik çöküş ve NMS tetikler; mecbur kalınırsa yalnızca düşük doz ketiapin, pimavanserin (PD psikozu — erişime göre) veya klozapin düşünülür.',
      'Bilişsel tedavide hafif-orta Alzheimer ve DLB’de AChE inhibitörleri (donepezil, rivastigmin, galantamin), orta-ağır evrede memantin standarttır; FTD’de kolinesteraz inhibitörleri etkisizdir ve ajitasyonu artırabilir!',
      'Anti-amyloid monoklonal antikorlar (lekanemab, donanemab): Demansı iyileştirmez veya durdurmaz; farklı ölçek ve kohortlara genellenebilecek sabit bir yüzde ilerleme yavaşlaması yerine çalışmaya özgü birincil sonlanımlarda mütevazı farklar göstermiştir. ABD FDA tedavi öncesi APOE4 risk danışmanlığı ve seri MRG (lekanemab için 28 Ağustos 2025 etiketiyle 3., 5., 7. ve 14. infüzyonlar öncesi) isterken EMA ve MHRA ağır ARIA-E/ARIA-H riski nedeniyle APOE4 homozigotlarını kapsam dışı bırakmaktadır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Kognitif Standart Tedavi & BPSD İçin DICE Non-Farmakolojik Yaklaşımı',
        indication: 'Hafif-ağır Demans ve BPSD (ajitasyon, uykusuzluk, psikoz)',
        recommendation: 'Altta yatan ağrı/enfeksiyon/deliryumu düzelt; DICE yapılandırılmış çevre + bakımveren müdahalesi + Alzheimer/DLB’de ChEI/Memantin.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (NICE NG97 & APA)',
        options: [
          {
            name: 'Donepezil / Rivastigmin / Galantamin (± Memantin)',
            classType: 'Kolinesteraz İnhibitörü / NMDA Antagonisti',
            dosageGuide: 'Donepezil 5–10 mg; Rivastigmin 4.6–9.5 mg bant; Memantin 20 mg/gün',
            clinicalNote: 'AChEI’ler bilişsel destek yanında özellikle DLB ve AD’de apati ve görsel halüsinasyonları da hafifletebilir. Bradikardi/AV blok öyküsü sorgulanmalıdır.'
          },
          {
            name: 'DICE Davranışsal Protokolü (Describe-Investigate-Create-Evaluate)',
            classType: 'Non-Farmakolojik BPSD Yönetimi',
            dosageGuide: 'Tetikleyici analizi, müzik/ışık/rutin düzenleme, bakımveren iletişim eğitimi',
            clinicalNote: 'Fiziksel kısıtlamalar ve erken antipsikotik yerine yüksek güvenli etkinlik gösterir.'
          }
        ],
        durationBeforeSwitch: 'Tıbbi neden dışlaması derhal; davranışsal düzenleme 2–4 hafta',
        decisionPoints: [
          'Fiziksel saldırganlık, ağır sanrılı korku veya kendine/bakıcıya tehlike ilaç-dışı yöntemlerle yatışmıyorsa Adım 2 dikkatli kısa süreli farmakoterapi düşünülür.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Ağır BPSD’de Sıkı Sınırlı Farmakoterapi (Risperidon / Brekspiprazol / SSRI)',
        indication: 'Diğer yöntemlerin başarısız olduğu ağır psikotik ajitasyon ve distres (DLB dışı!)',
        recommendation: 'Hasta/aile ile mortalite riski onamından sonra en düşük doz risperidon (veya FDA bölgelerinde brekspiprazol) + 6–12 haftada azaltarak kesme planı.',
        evidenceGrade: 'Sıkı Koşullu Kılavuz Seçeneği (NICE NG97 / APA)',
        options: [
          {
            name: 'Risperidon (DLB Dışı Ağır Saldırganlıkta)',
            classType: 'Atipik Antipsikotik',
            dosageGuide: '0.25 mg/gün başla -> hedef 0.5–1 mg/gün (nadiren >1.5 mg; 6–12 haftada gözden geçir/kes)',
            clinicalNote: 'Birçok ülkede Alzheimer’da ağır kalıcı saldırganlıkta ≤6 hafta onaylı tek antipsikotiktir. İnme ve mortalite riski aileyle yazılı/sözlü paylaşılmalıdır.'
          },
          {
            name: 'Sitalopram / Sertralin (BPSD Ajitasyon/Depresyonunda)',
            classType: 'SSRI',
            dosageGuide: 'Sitalopram: ≤20 mg/gün (yaşlı QTc sınırı!); Sertralin: 25–100 mg/gün',
            clinicalNote: 'CitAD çalışmasında sitalopram ajitasyonu azaltmıştır ancak yaşlıda QTc uzaması ve düşme nedeniyle 20 mg/gün geçilmemelidir.'
          },
          {
            name: 'Ketiapin (YALNIZCA Lewy Body / Parkinson Psikozunda Zorunluysa)',
            classType: 'Düşük D2 Afiniteli Antipsikotik',
            dosageGuide: '12.5 mg gece başla; 25–75 mg/gün (pimavanserin erişimi olan yerde 34 mg PD psikozu)',
            clinicalNote: 'DLB/PD psikozunda risperidon/haloperidol YASAKTIR; ortostatik hipotansiyona çok dikkat edilir.'
          }
        ],
        durationBeforeSwitch: 'Her 4–6 haftada azaltıp kesme (deprescribing) denemesi',
        decisionPoints: [
          'APA Kılavuzu: 4 haftalık antipsikotik denemede klinik yarar yoksa ilacı azaltarak KESİN; yanıt verenlerde dahi 4 ay içinde azaltarak kesme denenmelidir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Ağır, tehlikeli BPSD ajitasyonunun sürmesi.',
      nextSteps: [
        'Tanıyı yeniden kontrol et: Atlanmış ağrı (kırık/diş), kronik kabızlık veya iatrojenik antikolinerjik deliryum!',
        'Prazosin veya dekstrometorfan/kinidin (psödobulber afektle karışan ajitasyonda; yeni FDA/2026 dekstrometorfan-bupropion AD ajitasyon endikasyonu dahil) kanıtları ve riskleri açısından uzman konsültasyonu.'
      ]
    },
    specialPopulations: [
      {
        population: 'Erken Alzheimer & Anti-Amiloid Tedaviler (Lecanemab / Donanemab)',
        recommendation: 'Yalnızca biyobelirteçle doğrulanmış MCI/hafif AD evresinde uygulanır. Serial beyin MRG ile ARIA izlemi gereklidir; APOE4 genotiplemesi ABD FDA etiketinde tedavi öncesi ARIA risk danışmanlığı için, EMA ve MHRA etiketlerinde ise APOE4 homozigotlarının dışlanması (≤1 kopya sınırı) için şarttır. Antikoagülan kullananlarda intraserebral kanama riski yüksektir.'
      }
    ],
    clinicalPearls: [
      'Demanslı yaşlı bir hastada ani başlayan ajitasyona sakinleştirici yazmadan önce 3 şeyi kontrol edin: Mesane retansiyonu, kabızlık/ağrı ve idrar yolu enfeksiyonu!',
      'Antikolinerjik yan etkili ilaçlar (difenhidramin, hidroksizin, biperiden, amitriptilin, oksibutinin) donepezilin etkisini sıfırlar ve ağır deliryuma sürükler.'
    ]
  }
];
