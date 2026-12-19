import { ClinicalGuideline } from '../../types';

export const EATING_SLEEP_BPD_SELFHARM_GUIDELINES: ClinicalGuideline[] = [
  {
    id: 'bpd-guideline',
    title: 'Borderline (Sınırda) Kişilik Bozukluğu Klinik Tedavi Kılavuzu',
    shortTitle: 'Borderline Kişilik Kılavuzu',
    category: 'Kişilik & Öz-Zarar',
    sourceReference: 'APA BPD Practice Guideline, NICE CG78 & Cochrane DBT Review',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (DBT / MBT / Şema Terapi İçin Çoklu RKÇ Kanıtı)',
    recommendationStrength: 'Güçlü Öneri (Yapılandırılmış Psikoterapi Temelli Tedavi)',
    regionalDifferences: 'NICE CG78 psikofarmakoterapinin Borderline kişiliğin çekirdek belirtileri için kullanılmaması gerektiğini vurgular (yalnızca komorbid akut kriz/psikotik-benzeri belirtide kısa süreli); APA kılavuzu semptom-hedefli ek ilaç yaklaşımlarına biraz daha esnek yaklaşır.',
    executiveSummary:
      'Borderline Kişilik Bozukluğunda (BKB) temel ve hastalığı modifiye eden birinci basamak tedavi yapılandırılmış psikoterapidir: Diyalektik Davranış Terapisi (DBT), Mentalizasyon Temelli Terapi (MBT), Aktarım Odaklı Psikoterapi (TFP) ve Şema Terapi. Hiçbir ilacın BKB için FDA/EMA/TİTCK onayı yoktur; polifarmasiden kaçınılmalı, ilaçlar yalnızca belirgin komorbiditeler veya kısa süreli krizler için kullanılmalıdır.',
    diagnosticWorkup: [
      'Terk edilme korkusu, kimlik dağınıklığı, kronik boşluk hissi, dürtüsellik ve tekrarlayan öz-zarar örüntüsünün uzunlamasına değerlendirilmesi',
      'Bipolar II bozukluk (günler-haftalar süren epizodik taşkınlık vs BKB’nin dakikalar-saatler içinde kişilerarası tetiklenen duygudurum dalgalanmaları) ve C-PTSD ayrımı',
      'Kapsamlı güvenlik planı (intihar ve intihar-dışı kendine zarar verme öyküsü)',
      'Mevcut gereksiz çoklu ilaç yükünün (polifarmasi — özellikle kronik benzodiazepinler ve çoklu antipsikotiklerin) ayıklanması'
    ],
    corePrinciples: [
      '⚠️ BKB’nin birincil tedavisi İLAÇ DEĞİL, yapılandırılmış psikoterapidir; yalnızca ilaç yazıp terapi planlamamak standart dışı bakımdır.',
      'Acil servis veya kriz başvurularında kısa yatışlar bazen gerekse de uzun süreli tekrarlayan psikiyatri yatışları regresyonu ve öz-zarar döngüsünü artırabilir; kriz sonrası hızla ayaktan DBT/bakım planına dönüş hedeflenir.',
      'Polifarmasi ("belirti çıktıkça yeni ilaç ekle") en sık klinik hatadır; BKB hastaları sıkça 4–5 ilaca maruz kalır. Deprescribing (fazla ilaçların azaltılması) tedavinin önemli bir parçasıdır.',
      'Benzodiazepinler BKB’de disinhibisyon, dürtüsellik artışı ve intihar girişimi riskini artırabildiğinden KAÇINILMALIDIR.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Kanıta Dayalı Yapılandırılmış Psikoterapi',
        indication: 'Erişkin ve ergen Borderline Kişilik Bozukluğu',
        recommendation: 'DBT, MBT, TFP veya Şema Terapi programına yönlendirme + yapılandırılmış İyi Psikiyatrik Yönetim (GPM).',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (Cochrane & NICE CG78)',
        options: [
          {
            name: 'Diyalektik Davranış Terapisi (DBT)',
            classType: 'Yapılandırılmış Psikoterapi',
            dosageGuide: 'Bireysel terapi + grup beceri eğitimi (farkındalık, sıkıntıya dayanma, duygu düzenleme, kişilerarası etkililik)',
            clinicalNote: 'Tekrarlayan kendine zarar verme davranışını, intihar girişimlerini ve acil başvurularını azaltmada en geniş RKÇ kanıtına sahiptir.'
          },
          {
            name: 'Mentalizasyon Temelli Terapi (MBT) / Şema Terapi / TFP',
            classType: 'Psikodinamik / Bütünleştirici Terapi',
            dosageGuide: 'Haftalık 1–2 seans yapılandırılmış protokol (12–18 ay)',
            clinicalNote: 'Bağlanma stresinde zihinselleştirme kapasitesini koruyarak kimlik dağınıklığını ve duygusal çalkantıyı azaltır.'
          }
        ],
        durationBeforeSwitch: 'En az 6 - 12 Ay süreklilik',
        decisionPoints: [
          'Terapi çerçevesi, sınırlar ve kriz planı baştan net biçimde sözleşilmelidir; ani terk etme duygusu krizleri tetikleyebilir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Kısa Süreli Semptom / Kriz Farmakoterapisi ve Deprescribing',
        indication: 'Eşlik eden gerçek Majör Depresyon, akut stresle ilişkili mikropsikotik belirti veya kısa süreli kriz',
        recommendation: 'Komorbidite varsa tek hedefe yönelik minimal farmakoterapi; aşırı doz güvenliği gözetilmelidir.',
        evidenceGrade: 'Kılavuz Konsensüsü / Kısa Süreli Kriz Seçeneği (NICE CG78)',
        options: [
          {
            name: 'Komorbid Depresyon/Anksiyete İçin SSRI (Aşırı Doz Güvenli)',
            classType: 'SSRI',
            dosageGuide: 'Standart dozlar (Sertralin/Essitalopram); TSA ve eski MAOI’lerden letalite nedeniyle kaçının',
            clinicalNote: 'Duygu dalgalanmalarını tek başına düzeltmez; yalnızca gerçek epizodik majör depresyon eşlik ediyorsa eklenir.'
          },
          {
            name: 'Kısa Süreli Sedatif/Antipsikotik Kriz Yönetimi (Ketiapin/Aripiprazol/Prometazin)',
            classType: 'Kısa Süreli Kriz Desteği',
            dosageGuide: 'NICE CG78: Krizde en fazla 1 hafta ile sınırlı değerlendirme',
            clinicalNote: 'Stres-ilişkili paranoid fikirler veya şiddetli dissosiyatif ajitasyonda kısa süre kullanılır; kriz geçince kesilmek üzere planlanır.'
          }
        ],
        durationBeforeSwitch: 'Kriz ilaçları 1 haftada gözden geçirilir',
        decisionPoints: [
          'Antidepresan veya duygudurum dengeleyici 8–12 haftada nesnel yarar göstermediyse kesilmeli, üzerine yeni ilaç eklenmemelidir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Uygun terapiye erişim sorunları veya tekrarlayan ağır krizler/hospitalizasyonlar.',
      nextSteps: [
        'Terapiyi kesmek yerine ekibin kendi karşı-aktarım ve tükenmişliğini süpervizyon ile yönetin.',
        'Tüm gereksiz ilaçları (BZD, çoklu antipsikotik) güvenli biçimde azaltın ve ortak İyi Psikiyatrik Yönetim (GPM) çerçevesini uygulayın.'
      ]
    },
    specialPopulations: [
      {
        population: 'Ergenler',
        recommendation: 'BKB tanısı 18 yaş altında da örüntü ≥1 yıl süreğense güvenle konulabilir; erken dönemde DBT-A veya MBT-A ile müdahale erişkin kronikleşmesini önler.'
      }
    ],
    clinicalPearls: [
      'Hastaya tanısını şeffaf, damgalayıcı olmayan bir dille açıklamak ve duygusal hassasiyetin nörobiyolojisini anlatmak (psikoeğitim) terapi ittifakını dramatik biçimde güçlendirir.',
      'BKB’de TSA (amitriptilin/klomipramin) ve lityum gibi dar terapötik indeksli ilaçlar dürtüsel aşırı doz riskinde yüksek letalite taşır; çok dikkatli olunmalıdır.'
    ]
  },
  {
    id: 'self-harm-guideline',
    title: 'Öz-Zarar Verme ve İntihar Riski Değerlendirme Kılavuzu',
    shortTitle: 'Öz-Zarar & Güvenlik (NICE NG225)',
    category: 'Kişilik & Öz-Zarar',
    sourceReference: 'NICE NG225 (Self-harm: assessment, management and preventing recurrence, 2022) & APA',
    lastUpdated: '2024 (NICE NG225 Standartları)',
    evidenceCertainty: 'Orta-Yüksek (Risk Ölçeklerinin Yetersizliğine Dair Güçlü Kanıt)',
    recommendationStrength: 'Güçlü Öneri (Psikososyal Formülasyon + İşbirlikçi Güvenlik Planı; Risk Puanı Yasaklı)',
    regionalDifferences: 'NICE NG225 (2022) sayısal risk tarama araçlarının (örn. SAD PERSONS) hastaneye yatış, taburculuk veya tedavi kararı için KULLANILMAMASINI açıkça emreder; Stanley-Brown Güvenlik Planlama Müdahalesi (SPI) standart yaklaşımdır.',
    executiveSummary:
      'NICE NG225 kılavuzunun en kritik ilkesi şudur: Sayısal intihar/öz-zarar risk araçları ve "düşük-orta-yüksek risk" etiketlemeleri tekrarlamayı ve mortaliteyi öngörmede yetersizdir; ASLA tedavi veya yatış hizmetinden mahrum bırakmak için kullanılmamalıdır. Her başvuru şefkatli, yargılayıcı olmayan bir kapsamlı psikososyal değerlendirme, değiştirilebilir risk/koruyucu faktörlerin formülasyonu ve işbirlikçi bir Güvenlik Planı ile karşılanmalıdır.',
    diagnosticWorkup: [
      'Her öz-zarar başvurusunda (fiziksel tedavi beklenirken bile gecikmeden) kapsamlı psikososyal değerlendirme',
      'İntihar niyeti, plan, letal araçlara erişim (silah, yüksek doz ilaç, yüksekten düşme alanları), umutsuzluk ve yalnızlık sorgulaması',
      'Altta yatan psikiyatrik bozukluk (MDD, bipolar karma epizod, psikoz, madde kullanımı) ve akut sosyal stresörlerin (şiddet, istismar, borç) taranması',
      'Zehirlenme/kesi olgularında eşzamanlı tıbbi toksikoloji ve fiziksel stabilizasyon'
    ],
    corePrinciples: [
      '⚠️ KESİN KURAL (NICE NG225): Risk skorlama ölçeklerini (risk checklists/tools) kullanarak intihar veya öz-zarar tekrarını öngörmeye çalışmayın ve risk skoruna dayanarak hastaya bakım/yatış verilip verilmeyeceğine KARAR VERMEYİN.',
      'Hastaya şefkat, saygı ve yargılamadan uzak yaklaşın; öz-zararı "dikkat çekme" veya "manipülasyon" olarak etiketlemek bakım kalitesini bozar ve tekrar riskini artırır.',
      'Ölümcül araçların kısıtlanması (lethal means counseling — evde fazla ilaç bulundurmama, kesici/ateşli silahlara erişimi aile desteğiyle güvenli kılma) hayat kurtaran en güçlü koruyucu müdahaledir.',
      'Kontrat ("intihar etmeyeceğime söz veriyorum" anlaşmaları) ETKİSİZDİR ve yerine işbirlikçi Stanley-Brown Güvenlik Planı uygulanmalıdır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Acil Psikososyal Değerlendirme ve Güvenlik Planlaması',
        indication: 'Aktif intihar düşüncesi veya yeni öz-zarar verme başvurusu',
        recommendation: 'Tıbbi stabilizasyonla eşzamanlı şefkatli psikososyal değerlendirme ve 6 adımlı Güvenlik Planı oluşturulması.',
        evidenceGrade: 'Kılavuz Standardı (NICE NG225)',
        options: [
          {
            name: 'Kapsamlı Psikososyal Formülasyon',
            classType: 'Klinik Değerlendirme',
            dosageGuide: 'Risk faktörleri + koruyucu bağlar + son tetikleyici + baş etme kapasitesinin anlatısal sentezi',
            clinicalNote: 'Sayılara indirgenmiş risk puanı yerine "bu kişi için şu anda neyi değiştirebiliriz?" sorusuna odaklanır.'
          },
          {
            name: 'İşbirlikçi Güvenlik Planı (Stanley-Brown SPI)',
            classType: 'Yapılandırılmış Müdahale',
            dosageGuide: 'Uyarı işaretleri -> İçsel baş etme -> Dikkat dağıtan sosyal ortam -> Yardım istenecek yakınlar -> Profesyonel/Acil (112) -> Ortam güvenliği',
            clinicalNote: 'Kontrollü çalışmalarda taburculuk sonrası intihar davranışını anlamlı düzeyde azalttığı gösterilmiştir.'
          }
        ],
        durationBeforeSwitch: 'Taburculuk öncesi / Aynı gün içinde (takip randevusu genellikle 48 saat - 7 gün içinde)',
        decisionPoints: [
          'Hastanın güvenli kalamadığı, akut psikoz/komuta halüsinasyonu, ağır depresyon veya letal niyet taşıdığı durumlarda gönüllü/gerekirse yasal yataklı psikiyatrik bakım sağlanır.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Tekrarlamayı Önleme: Terapi ve Altta Yatan Tanı Tedavisi',
        indication: 'Öz-zarar sonrası ayaktan veya taburculuk sonrası takip',
        recommendation: 'Erişkinlerde BDT temelli öz-zarar müdahalesi; gençlerde DBT-A; altta yatan depresyon/bipolar/psikoz tedavisi.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (NICE NG225 & Cochrane)',
        options: [
          {
            name: 'Öz-Zarar Odaklı BDT / Problem Çözme Terapisi',
            classType: 'Psikoterapi',
            dosageGuide: '4–10+ yapılandırılmış seans (kriz anında hızlı erişimle)',
            clinicalNote: 'Tekrarlayan öz-zarar olasılığını ve umutsuzluğu azaltır.'
          },
          {
            name: 'Altta Yatan Tanının Etkin Tedavisi & İlaç Miktarı Kısıtlaması',
            classType: 'Klinik Güvenlik',
            dosageGuide: 'Reçeteleri kısa süreli/az kutulu düzenleme; letalitesi yüksek ilaçlardan (TSA) kaçınma',
            clinicalNote: 'Taburculuk sonrası ilk 7–30 gün intihar riskinin en yüksek olduğu dönemdir; aktif telefon/randevu takibi yapılmalıdır.'
          }
        ],
        durationBeforeSwitch: 'Taburculuktan sonraki ilk 48–72 saatte ilk temas',
        decisionPoints: [
          'Lityum veya klozapin bipolar/şizofreni hastalarında uzun dönem özkıyım riski azaltımında kanıta sahip olsa da asla akut kriz planının yerine geçmez.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Tekrarlayan yüksek letaliteli girişimler veya bakım sisteminden kopma.',
      nextSteps: [
        'Hasta, aile ve acil servis arasında kriz kartı / ortak bakım planı oluştur.',
        'Aktif madde kullanımı veya travma komorbiditesini eşzamanlı ele al.'
      ]
    },
    specialPopulations: [
      {
        population: 'Çocuk ve Ergenler (NICE NG225)',
        recommendation: 'Tekrarlayan öz-zarar ve duygusal düzensizlikte aile bileşeni içeren DBT-A önerilir; okul ve aile işbirliği gizlilik ilkeleri gözetilerek planlanır.'
      }
    ],
    clinicalPearls: [
      'İntihar düşüncesini doğrudan sormak hastanın aklına intihar fikri SOKMAZ; aksine yükünü hafifletir ve güven kurar.',
      'Reçete yazarken kendi kendinize şu soruyu sorun: "Hasta bu kutunun tamamını bir kerede içerse sonuç ne olur?" — yüksek riskte TSA yerine düşük letaliteli SSRI ve haftalık reçete tercih edin.'
    ]
  },
  {
    id: 'anorexia-nervosa-guideline',
    title: 'Anoreksiya Nervoza Klinik Tedavi ve Yeniden Besleme Kılavuzu',
    shortTitle: 'Anoreksiya Nervoza Kılavuzu',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'APA Eating Disorders Guideline (2023), NICE NG69 & Maudsley',
    lastUpdated: '2024 (APA 2023 Güncellemesi)',
    evidenceCertainty: 'Orta-Yüksek (Ergenlerde FBT Güçlü; İlaçların Çekirdek Kilo Alımında Kısıtlılığı)',
    recommendationStrength: 'Güçlü Öneri (Tıbbi Stabilizasyon + FBT / CBT-ED / MANTRA)',
    regionalDifferences: 'APA 2023 yeni tıbbi izlem ve hızlı beslenme güvenliği protokollerini detaylandırırken, NICE NG69 erişkinlerde CBT-ED, MANTRA ve SSCM’yi eşit ilk basamak seçenekler olarak sıralar. Olanzapin yalnızca etiket dışı kilo/obsesif kaygı desteği olarak tartışılır.',
    executiveSummary:
      'Anoreksiya Nervoza (AN) tüm psikiyatrik bozukluklar içinde en yüksek mortaliteye sahip hastalıklardan biridir. Tedavinin temeli tıbbi risk değerlendirmesi, kontrollü beslenme rehabilitasyonu (Refeeding Sendromu takibi) ve yeme bozukluğuna özgü psikoterapidir: ergenlerde Aile Temelli Terapi (FBT), erişkinlerde CBT-ED, MANTRA veya SSCM. Antidepresanlar çok düşük kiloda ETKİSİZDİR; BUPROPİON nöbet riski nedeniyle KESİNLİKLE KONTRENDİKEDİR.',
    diagnosticWorkup: [
      'Ağırlık, boy, VKİ (çocuklarda yaşa göre %medyan VKİ) ve kilo kaybı hızı',
      'Ortostatik vital bulgular (yatar-ayakta nabız ve kan basıncı — ağır bradikardi <40–45/dk yatış alarmıdır!)',
      'EKG (QTc uzaması, sinüs bradikardisi, aritmiler)',
      'Tam kan, böbrek/karaciğer, Elektrolitler: POTASYUM, FOSFOR, MAGNEZYUM (Refeeding takibi!), glukoz, TSH/fT4',
      'Kemik dansitometrisi (DEXA — özellikle ≥6-12 ay amenore veya uzun süreli düşük VKİ)'
    ],
    corePrinciples: [
      '⚠️ BUPROPİON KONTRENDİKEDİR! Anoreksiya ve Bulimia Nervozada elektrolit dengesizliğiyle birlikte nöbet eşiğini ciddi düşürdüğü için kesin kontrendikedir.',
      'Çok düşük vücut ağırlığında SSRI’lar nörotransmitter öncülleri yetersiz olduğundan depresyonu dahi düzeltemez; öncelik beslenme rehabilitasyonudur.',
      'Yeniden Besleme Sendromu (Refeeding Syndrome): Fosfor, potasyum ve magnezyum hızla hücre içine geçer → hipofosfatemi, kardiyak arrest ve deliryum! Güncel kılavuzlar tıbbi izlem ve günlük elektrolit+tiamin desteğiyle erken dönem yeterli kalorik artışı destekler.',
      'Hastalığın benlik-uyumlu doğası nedeniyle hasta kilo almaktan dehşet duyar; yargılamayan ancak tıbbi sınırlar konusunda kararlı ekip tutumu gerekir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Tıbbi Risk Triyajı, Beslenme Rehabilitasyonu & Psikoterapi',
        indication: 'Tanı almış Anoreksiya Nervoza (kısıtlayıcı veya tıkınırcasına/çıkartıcı alt tip)',
        recommendation: 'Tıbbi stabilizasyon (ayakta/yataklı karar) + ergenlerde FBT; erişkinlerde CBT-ED, MANTRA veya SSCM.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (Ergen FBT & Erişkin CBT-ED/MANTRA/SSCM — NICE NG69 / APA 2023)',
        options: [
          {
            name: 'Aile Temelli Terapi (FBT — Maudsley Modeli)',
            classType: 'Ergen Birinci Basamak Terapisi',
            dosageGuide: '18–20 seans / 6–12 ay (Faz 1: Aile beslenmeyi devralır -> Faz 2: Kontrol gence döner -> Faz 3: Gelişim)',
            clinicalNote: 'Çocuk ve ergen anoreksiyasında en güçlü kanıta sahip tedavidir; aileyi suçlamadan iyileşmenin motoru yapar.'
          },
          {
            name: 'CBT-ED / MANTRA / SSCM',
            classType: 'Erişkin Yeme Bozukluğu Terapisi',
            dosageGuide: '20–40 yapılandırılmış seans (haftada 1–2)',
            clinicalNote: 'Kilo/beden algısı aşırı değerliliğini, katı diyet kurallarını ve idame ettirici döngüyü hedefler.'
          }
        ],
        durationBeforeSwitch: 'Tıbbi acilde derhal yatış; ayakta terapide ilk 4-6 haftada kilo trendi izlenir',
        decisionPoints: [
          'Nabız <40–45/dk, SKB <80–90 mmHg, hipokalemi (<3.0), hipofosfatemi, senkop, hipotermi (<35.5°C) veya VKİ <14–15 ise ACİL TIBBİ/YATAKLI YATIŞ gerekir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Seçilmiş Yardımcı Farmakoterapi (Kilo Alma / Ağır Obsesif Anksiyete)',
        indication: 'Beslenme programına rağmen aşırı kilo fobisi ve obsesif ruminasyonların direnci (etiket dışı)',
        recommendation: 'Düşük doz olanzapin (etiket dışı) değerlendirilmesi; metabolik/EKG izlemiyle.',
        evidenceGrade: 'Sınırlı / Etiket Dışı Seçenek (Attia et al. 2019 RKÇ — Ilımlı Kilo Artışı)',
        options: [
          {
            name: 'Olanzapin (Düşük Doz — Etiket Dışı)',
            classType: 'Atipik Antipsikotik',
            dosageGuide: '2.5 mg gece başla; 5–10 mg/gün (yakın QTc ve lipid izlemiyle)',
            clinicalNote: 'Ayaktan erişkin RKÇ’de VKİ artış hızını ve bir miktar obsesif yeme kaygısını desteklemiştir; ancak tek başına psikoterapinin ve beslenmenin yerini tutmaz.'
          }
        ],
        durationBeforeSwitch: '4 - 8 Hafta',
        decisionPoints: [
          'Kilo restorasyonu sağlandıktan sonra kalıcı majör depresyon veya OKB devam ediyorsa o zaman SSRI düşünülebilir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Tekrarlayan ayakta tedavi başarısızlığı veya tıbbi instabilite.',
      nextSteps: [
        'Kısmi hastanede yatış (gündüz hastanesi) veya uzmanlaşmış yeme bozukluğu yataklı ünitesi.',
        'Refeeding öncesi mutlaka Tiamin (B1) ve fosfor takibi; gerekirse nazogastrik beslenme.'
      ]
    },
    specialPopulations: [
      {
        population: 'Atipik Anoreksiya Nervoza',
        recommendation: 'VKİ normal veya yüksek olsa bile hızlı ve ciddi kilo kaybı aynı şiddette bradikardi, ortostatik hipotansiyon ve elektrolit riski taşır; tıbbi ciddiyeti düşük görülmemelidir!'
      }
    ],
    clinicalPearls: [
      'Amenoreyi düzeltmek için rutin oral östrojen-progestin doğum kontrol hapları kemik mineral yoğunluğunu gerçek anlamda korumaz ve yapay adet kanamasıyla sahte iyileşme hissi verir; kemik sağlığının tek gerçek tedavisi kilo ve enerji dengesinin restorasyonudur.',
      'Su yüklemesi (tartı öncesi aşırı su içme) idrar dansitesi veya sabah açlık/kıyafetsiz tartımla fark edilebilir; aynı zamanda hiponatremi riski taşır.'
    ]
  },
  {
    id: 'bulimia-nervosa-guideline',
    title: 'Bulimia Nervoza Klinik Tedavi Kılavuzu',
    shortTitle: 'Bulimia Nervoza Kılavuzu',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'APA Eating Disorders Guideline (2023) & NICE NG69',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (CBT-ED ve Fluoksetin 60 mg/gün İçin Çoklu RKÇ)',
    recommendationStrength: 'Güçlü Öneri (CBT-ED + Gerektiğinde Yüksek Doz Fluoksetin)',
    regionalDifferences: 'Fluoksetin 60 mg/gün hem FDA hem EMA/TİTCK onaylı tek veya temel SSRI dozudur; NICE NG69 rehberli öz-yardım (guided self-help) veya CBT-ED’yi ilk basamakta öne çıkarır.',
    executiveSummary:
      'Bulimia Nervozada birinci basamak tedavi yeme bozukluklarına odaklı Bilişsel Davranışçı Terapidir (CBT-ED / rehberli BDT öz-yardımı). Farmakoterapi eklendiğinde veya tercih edildiğinde depresyon dozunun üzerinde YÜKSEK DOZ FLUOKSETİN (60 mg/gün) kanıt düzeyi en yüksek ve onaylı seçenektir. Çıkartıcı davranışların (kusma/laksatif) yol açtığı hipokalemi nedeniyle BUPROPİON KESİNLİKLE KONTRENDİKEDİR.',
    diagnosticWorkup: [
      'Serum Elektrolitleri: POTASYUM (hipokalemi ve hipokloremik metabolik alkaloz), magnezyum, sodyum, bikarbonat',
      'EKG (Hipokalemiye ikincil U dalgaları ve QTc uzaması / Torsades de Pointes riski)',
      'Parotis bezi şişliği, diş minesi erozyonu (perimolizis) ve el sırtında Russell belirtisi muayenesi',
      'Kendi kendine kusma, laksatif, diüretik veya tiroid hormonu kötüye kullanımının ayrıntılı sorgulanması'
    ],
    corePrinciples: [
      '⚠️ BUPROPİON KESİN KONTRENDİKEDİR (nöbet riski %0.4 -> %4+ artışı)!',
      'Fluoksetinin bulimia nervozada etkinliği doz bağımlıdır: 20 mg/gün plasebodan farksızken, 60 mg/gün tıkınma ve çıkartma ataklarını anlamlı biçimde azaltır.',
      'Düzenli öğün planlaması ("günde 3 ana + 2–3 ara öğün mekanik yeme") açlık döngüsünü kırarak akşam tıkınmalarını azaltır.',
      'Hastaların yaklaşık yarısı normal kilodadır; tıbbi risk kilodan değil çıkartma davranışlarından kaynaklanır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: CBT-ED / Rehberli Öz-Yardım ve Yüksek Doz Fluoksetin',
        indication: 'Erişkin ve ergen Bulimia Nervoza',
        recommendation: 'CBT-ED (veya ergenlerde BN-odaklı FBT) başlanması; ilaç gereksiniminde Fluoksetin 60 mg/gün.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (NICE NG69 / APA 2023)',
        options: [
          {
            name: 'CBT-ED (Yeme Bozukluğu Odaklı BDT)',
            classType: 'Psikoterapi',
            dosageGuide: 'Haftada 1–2 kez toplam ~20 seans (düzenli beslenme, tetikleyici analizi, beden algısı)',
            clinicalNote: 'Uzun dönem tam remisyon sağlamada tek başına ilaçtan üstündür.'
          },
          {
            name: 'Fluoksetin',
            classType: 'SSRI',
            dosageGuide: '20 mg başlanabilir veya doğrudan / hızlıca 60 mg/gün hedef dozuna çıkılır',
            clinicalNote: 'Bulimia nervozada ruhsatlı ve yüksek kanıtlı hedef doz 60 mg/gündür; hastanın tıbbi durumu elveriyorsa tek veya bölünmüş dozda uygulanır. Kusma sık ise ilaçtan hemen sonra kusulmamasına dikkat edilmelidir.'
          }
        ],
        durationBeforeSwitch: '4 - 8 Hafta (Terapi ve/veya 60 mg Fluoksetin yanıtı)',
        decisionPoints: [
          'Kısmi yanıtta CBT-ED + Fluoksetin 60 mg kombinasyonu uygulanır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'CBT-ED ve Fluoksetin 60 mg/gün sonrası dirençli tıkınma/çıkartma atakları.',
      nextSteps: [
        'Komorbid Borderline kişilik bozukluğu (DBT entegrasyonu), DEHB veya travma varlığını ele al.',
        'Hipokalemiyi potasyum replasmanı ve kusmanın durdurulmasıyla aktif tedavi et (tek başına hap potasyum kusma sürerken hızla kaybedilir).',
        'Topiramat etiket dışı sınırlı kanıt taşır ancak kognitif yan etki ve anoreksiya riski nedeniyle yalnızca uzman takibinde tartışılır.'
      ]
    },
    specialPopulations: [
      {
        population: 'Diyabet (Tip 1) + Bulimia ("Diabulimia")',
        recommendation: 'Kilo vermek için insülin dozunu atlamak hızla diyabetik ketoasidoza yol açar; acil endokrinoloji + yeme bozukluğu işbirliği gerektirir.'
      }
    ],
    clinicalPearls: [
      'Hasta ilacı aldıktan sonraki 1–2 saat içinde kusarsa ilaç emilmemiş olabilir; bu nedenle fluoksetin genellikle kusma riskinin en düşük olduğu sabah saatinde önerilir.',
      'Ağır hipokalemide (K+ <3.0 mEq/L) kalp ritim bozukluğu riski nedeniyle acil tıbbi düzeltme gerekir.'
    ]
  },
  {
    id: 'binge-eating-disorder-guideline',
    title: 'Tıkınırcasına Yeme Bozukluğu (TYB / BED) Klinik Tedavi Kılavuzu',
    shortTitle: 'Tıkınırcasına Yeme Kılavuzu',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'APA Eating Disorders Guideline (2023), NICE NG69 & Regulatory Labels',
    lastUpdated: '2024 Güncellemesi',
    evidenceCertainty: 'Yüksek (CBT-ED / KİT ve Lisdeksamfetamin İçin Çoklu RKÇ)',
    recommendationStrength: 'Güçlü Öneri (CBT-ED / IPT; İlaçta Lisdeksamfetamin veya SSRI)',
    regionalDifferences: 'Lisdeksamfetamin ABD FDA ve bazı ülkelerde orta-ağır TYB için onaylıyken EMA/İngiltere/Türkiye’de TYB için ruhsatlı değildir (NICE NG69 ilaç tedavisini ilk sıra yapmaz ve yalnızca CBT-ED yetersiz/reddedildiğinde SSRI veya ek seçenekleri tartışır).',
    executiveSummary:
      'Tıkınırcasına Yeme Bozukluğunda (BED) temel birinci basamak tedavi Yeme Bozukluğu Odaklı BDT (CBT-ED), rehberli öz-yardım veya Kişilerarası İlişkiler Terapisidir (IPT). Farmakoterapi gerektiğinde yüksek doz SSRI (fluoksetin/sertralin/essitalopram) veya FDA onaylı bölgelerde lisdeksamfetamin (50–70 mg/gün) tıkınma günlerini azaltır; obezite yönetimi varsa yeme psikopatolojisini bozmayan bütüncül metabolik izlem uygulanır.',
    diagnosticWorkup: [
      'Çıkartma/telafi davranışlarının (kusma, laksatif, aşırı aç kalma) olmadığının doğrulanması (Bulimia ayrımı)',
      'Metabolik tarama: Açlık glukozu, HbA1c, lipid profili, kan basıncı, karaciğer enzimleri (MASLD)',
      'Uyku apnesi (OSA), depresyon ve erişkin DEHB taraması',
      'Kilo damgalaması yapılmadan beslenme düzeni ve gece yeme örüntülerinin sorgulanması'
    ],
    corePrinciples: [
      'Kısıtlayıcı katı diyet reçeteleri tıkınma döngüsünü tetikler; öncelik kaotik yemeyi düzenlemek ve tıkınırcasına yeme ataklarını durdurmaktır.',
      'CBT-ED tıkınma ataklarını durdurmada çok etkilidir ancak tek başına büyük kilo kaybı sağlamaz; hastaya gerçekçi tedavi hedefleri açıklanmalıdır.',
      'Lisdeksamfetamin FDA tarafından orta-ağır erişkin TYB için onaylıdır ancak kilo verme ilacı değildir; kardiyovasküler risk ve kötüye kullanım potansiyeli taşır ve birçok ülkede (TR/EMA) ruhsatı DEHB ile sınırlıdır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: CBT-ED / Rehberli Öz-Yardım veya KİT (IPT)',
        indication: 'Erişkin Tıkınırcasına Yeme Bozukluğu',
        recommendation: 'Rehberli CBT-ED öz-yardım veya bireysel/grup CBT-ED başlanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (NICE NG69 & APA 2023)',
        options: [
          {
            name: 'CBT-ED / Rehberli BDT Öz-Yardım',
            classType: 'Psikoterapi',
            dosageGuide: '16–20 seans bireysel/grup veya 12–16 haftalık rehberli program',
            clinicalNote: 'Öğün düzenliliği, duygusal tetikleyiciler ve beden memnuniyetsizliği üzerinde çalışarak ~%50–60 tam tıkınma remisyonu sağlar.'
          },
          {
            name: 'Kişilerarası Psikoterapi (IPT)',
            classType: 'Psikoterapi',
            dosageGuide: '16–20 haftalık yapılandırılmış seans',
            clinicalNote: 'Uzun dönem izlemde CBT-ED’ye yakın remisyon oranları gösterir.'
          }
        ],
        durationBeforeSwitch: '8 - 12 Hafta',
        decisionPoints: [
          'Kısmi yanıt veya psikoterapi reddi/erişim kısıtlılığında farmakoterapi eklenir.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Farmakoterapi Seçenekleri (Bölgesel Ruhsat Farklılıklarıyla)',
        indication: 'Psikoterapiye yetersiz yanıt, komorbid depresyon/DEHB veya terapi erişim kısıtlılığı',
        recommendation: 'FDA-onaylı bölgelerde lisdeksamfetamin; TR/AB’de SSRI veya dikkatli seçilmiş topiramat (etiket dışı).',
        evidenceGrade: 'Kılavuz Seçeneği (FDA-Onaylı Lisdeksamfetamin / Etiket-Dışı SSRI & Topiramat)',
        options: [
          {
            name: 'Lisdeksamfetamin (Ruhsatlı Bölgelerde)',
            classType: 'Stimülan Ön İlacı',
            dosageGuide: 'Başlangıç 30 mg/gün; Hedef 50–70 mg/gün',
            clinicalNote: 'FDA’nın TYB için onayladığı tek ilaçtır (TR/EMA’da TYB onayı yoktur). Kardiyovasküler kontrol şarttır; suistimal öyküsünde kaçınılır.'
          },
          {
            name: 'SSRI (Sertralin / Fluoksetin / Essitalopram)',
            classType: 'SSRI',
            dosageGuide: 'Üst terapötik dozlar (örn. Sertralin 100–200 mg; Fluoksetin 40–60 mg)',
            clinicalNote: 'Özellikle depresyon/anksiyete komorbiditesinde yardımcıdır; tıkınma üzerindeki kısa dönem etkisi orta düzeydedir.'
          },
          {
            name: 'Topiramat (Etiket Dışı — Sınırlı Seçenek)',
            classType: 'Antikonvülsan',
            dosageGuide: '25 mg gece başla; çok yavaş 100–200 mg/gün titre et',
            clinicalNote: 'Tıkınma sıklığını ve kiloyu azaltabilir; ancak parestezi, kelime bulma güçlüğü, böbrek taşı ve teratojenite (yarık damak + oral kontraseptif etkileşimi) nedeniyle tolerabilitesi düşüktür.'
          }
        ],
        durationBeforeSwitch: '6 - 8 Hafta',
        decisionPoints: [
          'Ağır obezite + TYB’de GLP-1 agonistleri gibi metabolik tedaviler değerlendiriliyorsa eşzamanlı yeme bozukluğu psikolojisi izlenmelidir.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'CBT-ED ve birinci basamak farmakoterapiye rağmen haftalık tıkınma ataklarının sürmesi.',
      nextSteps: [
        'Erişkin DEHB veya bipolar II komorbiditesini yeniden değerlendir.',
        'Duygu düzenleme odaklı DBT-BED protokolüne geç.'
      ]
    },
    specialPopulations: [
      {
        population: 'Eşlik Eden DEHB ve TYB',
        recommendation: 'Dürtüsel yeme ve erteleme DEHB’de sık görülür; her iki durumun eşzamanlı ele alınması prognozu iyileştirir.'
      }
    ],
    clinicalPearls: [
      'Tıkınırcasına yeme hastalarına "daha az ye, iradeli ol" demek utancı ve ardından gelen gizli tıkınmaları artırır.',
      'Topiramat ≥200 mg/gün dozunda kombine oral kontraseptiflerin etkinliğini düşürebilir ve gebelikte yarık dudak/damak riski taşır.'
    ]
  },
  {
    id: 'chronic-insomnia-guideline',
    title: 'Kronik Uykusuzluk (İnsomni) Klinik Tedavi Kılavuzu',
    shortTitle: 'Kronik İnsomni Kılavuzu',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'ESRS European Insomnia Guideline 2023 (DOI: 10.1111/jsr.14035), AASM & VA/DoD',
    lastUpdated: '2024 (ESRS 2023 Güncellemesi)',
    evidenceCertainty: 'Yüksek (BDT-I Tüm Yaşlarda Birinci Basamak — ESRS 2023 Grade A / AASM Strong)',
    recommendationStrength: 'Güçlü Öneri (BDT-I Birinci Basamak; Kronik BZD Önerilmez)',
    regionalDifferences: 'ESRS 2023 Avrupa’da daridoreksantı ≤3 ay (ve klinik yararla uzatılabilir) 2. basamak farmakoterapiye dahil etmiştir; ABD AASM suvoreksant/lemboreksant/daridoreksant (DORA), doksepin (3-6 mg), eszopiklon, zolpidem ve ramelteon seçeneklerini içerir. Türkiye’de DORA ajanları henüz yaygın ruhsatlı değildir.',
    executiveSummary:
      'Erişkin Kronik İnsomni Bozukluğunda (haftada ≥3 gece, ≥3 ay) TARTIŞMASIZ BİRİNCİ BASAMAK TEDAVİ Uykusuzluk İçin Bilişsel Davranışçı Terapidir (BDT-I). İlaçlar (ESRS 2023’e göre kısa süreli ≤4 hafta benzodiazepin/Z-ilaç, seçilmiş bölgelerde DORA’lar veya 55 yaş üstü uzatılmış salınımlı melatonin) yalnızca BDT-I yetersiz kaldığında veya erişilemediğinde ikinci basamaktır. Antihistaminikler, antipsikotikler (ketiapin) ve kronik BZD’ler birinci/rutin insomni tedavisi olarak ÖNERİLMEZ.',
    diagnosticWorkup: [
      '2 haftalık Uyku Günlüğü (yatma, uykuya dalma, gece uyanma, kalkma saati ve uyku verimliliği hesabı)',
      'Sekonder uyku bozukluklarının dışlanması: Obstrüktif Uyku Apnesi (horlama/tanıklı apne), Huzursuz Bacaklar Sendromu (akşam bacaklarda huzursuzluk), Gecikmiş Uyku Fazı',
      'Kafein, alkol ("uyku açıcı sanılan alkol gece yarısı REM/uyku parçalanması yapar"), nikotin ve ilaçlar (DEHB stimülanları, kortikosteroid, akşam SSRI/bupropion)',
      'Psikiyatrik komorbidite: Depresyon, mani prodromu, TSSB kabusları veya anksiyete'
    ],
    corePrinciples: [
      '⚠️ BDT-I (CBT-I) her zaman ilaçtan ÖNCE gelir (ESRS 2023 Grade A / AASM Strong Recommendation) ve etkisi tedavi bittikten yıllar sonra bile devam eder.',
      'BDT-I’nin ana bileşenleri Uyku Kısıtlama (yatakta kalma süresini gerçek uyku süresine yaklaştırarak uyku baskısını artırma) ve Uyaran Kontrolüdür (yatak = sadece uyku/cinsellik; 20 dk uyuyamayınca yataktan çıkma).',
      'Ketiapin (Seroquel 25 mg) veya olanzapini birincil insomni için "uyku ilacı" olarak reçete etmek ESRS 2023 tarafından metabolik ve ekstrapiramidal riskler nedeniyle AÇIKÇA ÖNERİLMEZ.',
      'Benzodiazepinler ve Z-ilaçlar (zolpidem/zopiklon) düşme, kırık, kognitif bozulma ve tolerans nedeniyle ≤4 hafta ile sınırlandırılmalıdır.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Basamak: Uykusuzluk İçin Bilişsel Davranışçı Terapi (BDT-I)',
        indication: 'Kronik İnsomni (≥3 ay) — komorbid depresyon/ağrı varlığında dahi geçerlidir',
        recommendation: 'Yüz yüze, grup veya dijital yapılandırılmış BDT-I uygulanması.',
        evidenceGrade: 'Güçlü Kılavuz Önerisi (ESRS 2023 Grade A & AASM Strong Recommendation)',
        options: [
          {
            name: 'BDT-I (Uyku Kısıtlama + Uyaran Kontrolü + Bilişsel Yeniden Yapılandırma)',
            classType: 'Yapılandırılmış Davranışsal Terapi',
            dosageGuide: '4–8 haftalık yapılandırılmış seanslar (uyku verimliliği >%85 olana dek yatış penceresi haftalık artırılır)',
            clinicalNote: 'Uyku hijyeni TEK BAŞINA kronik insomnide yetersizdir; uyku kısıtlama ve uyaran kontrolü esas aktif bileşenlerdir. Bipolar maniyi tetiklememek için uyku kısıtlama bipolar hastalarda uyarlanmalıdır.'
          }
        ],
        durationBeforeSwitch: '4 - 8 Hafta',
        decisionPoints: [
          'BDT-I’ye erişim yoksa dijital BDT-I veya kısa davranışsal insomni tedavisi (BBTI) başlanır.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Basamak: Kısa Süreli / Seçilmiş Farmakoterapi',
        indication: 'BDT-I’ye yetersiz yanıt veren veya akut stresle kısa süreli destek gerektiren kronik insomni',
        recommendation: 'Bölgesel erişime göre DORA (daridoreksant/lemboreksant/suvoreksant), kısa süreli Z-ilaç (≤4 hafta), düşük doz doksepin veya ≥55 yaş uzatılmış melatonin.',
        evidenceGrade: 'İkinci Basamak Kılavuz Seçenekleri (ESRS 2023 & AASM)',
        options: [
          {
            name: 'Dual Oreksin Reseptör Antagonistleri (Daridoreksant / Lemboreksant)',
            classType: 'DORA',
            dosageGuide: 'Daridoreksant: 25–50 mg yatmadan 30 dk önce; Lemboreksant: 5–10 mg',
            clinicalNote: 'Uyanıklık oreksin sinyalini bloke eder; GABAerjik BZD’lere kıyasla fiziksel bağımlılık/yoksunluk sinyali çok düşüktür. Narkolepside KONTRENDİKEDİR. (TR erişimi kısıtlı; EMA/FDA onaylı).'
          },
          {
            name: 'Zolpidem / Zopiklon / Eszopiklon (Kısa Süreli)',
            classType: 'Z-İlaç (GABA-A Alfa-1)',
            dosageGuide: 'Zolpidem: 5–10 mg (kadınlarda/yaşlıda 5 mg); Zopiklon: 3.75–7.5 mg (≤2–4 hafta)',
            clinicalNote: 'Yalnızca kısa süreli kullanılmalı; karmaşık uyku davranışları (uyurgezerlik/uyku sürüşü) açısından uyarılmalıdır.'
          },
          {
            name: 'Düşük Doz Doksepin / Trazodon (Uyku İdame / Komorbidite)',
            classType: 'H1 Antagonist / SARI',
            dosageGuide: 'Doksepin: 3–6 mg (uyku sürdürme); Trazodon (etiket dışı, ESRS 2023 genel kronik insomnide sınırlı destek)',
            clinicalNote: '3–6 mg doksepin selektif H1 blokajıyla antikolinerjik etki olmadan uyku sürdürmeye yardımcı olur. Trazodonun kronik primer insomnide risk-yarar dengesi kılavuzlarca tartışmalıdır.'
          }
        ],
        durationBeforeSwitch: 'Hipnotiklerde 2-4 haftada gözden geçirme ve azaltma planı',
        decisionPoints: [
          '≥55 yaş hastalarda uzatılmış salınımlı melatonin 2 mg ESRS 2023’te ≤3 ay kullanım için olumlu değerlendirilmiştir; gençlerde primer insomni için kanıt zayıftır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Kaliteli BDT-I ve uygun değerlendirmeye rağmen süren ağır uykusuzluk.',
      nextSteps: [
        'Polisomnografi (PSG) düşün: Gizli uyku apnesi veya periyodik bacak hareketleri.',
        'Sirkadiyen ritim faz kayması (DLMO / uyku günlüğü) veya kronik hipnotik rebound insomnisini araştır.'
      ]
    },
    specialPopulations: [
      {
        population: 'Bipolar Bozukluk',
        recommendation: 'Uyku kaybı maniyi hızla tetikleyebilir! Agresif uyku kısıtlaması (<5.5 saat yatakta kalma) yerine sabit kalkış saati, karanlık terapi ve düzenli sosyal ritim tercih edilir.'
      },
      {
        population: 'Yaşlı Hastalar',
        recommendation: 'Benzodiazepinler, Z-ilaçlar ve difenhidramin/hidroksizin gibi antikolinerjik antihistaminikler düşme ve deliryum riski nedeniyle kaçınılmalıdır.'
      }
    ],
    clinicalPearls: [
      'Ketiapin 25–50 mg’ı "zararsız uyku hapı" gibi görmek önemli bir hatadır; düşük dozlarda dahi kilo artışı, lipid bozukluğu ve ortostatik hipotansiyon gelişebilir.',
      'Alkol uykuya dalmayı hızlandırsa da 3–4 saat sonra sempatik aktivasyon ve REM rebounduyla uykuyu parçalar.'
    ]
  },
  {
    id: 'restless-legs-guideline',
    title: 'Huzursuz Bacaklar Sendromu (RLS) Klinik Tedavi Kılavuzu',
    shortTitle: 'Huzursuz Bacaklar (AASM 2025)',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'AASM Clinical Practice Guideline (Winkelman et al., J Clin Sleep Med Jan 2025; DOI: 10.5664/jcsm.11390)',
    lastUpdated: '2025 (AASM Ocak 2025 Paradigma Değişimi)',
    evidenceCertainty: 'Yüksek (Alfa-2-Delta Ligandları & Demir; Dopamin Agonistlerine Karşı Şartlı Öneri)',
    recommendationStrength: 'Güçlü Öneri (Alfa-2-Delta Ligandları + Demir Takviyesi; Dopamin Agonistlerinden Kaçınma)',
    regionalDifferences: 'AASM Ocak 2025 kılavuzu tarihî bir değişimle pramipeksol, ropinirol ve rotigotini "augmentasyon" (belirtilerin gün içine yayılıp şiddetlenmesi) nedeniyle rutin kullanıma KARŞI koşullu öneri (Conditional Against) kapsamına almıştır; Türkiye/Avrupa pratiğinde halihazırda dopamin agonisti kullanan hastalarda ani kesmeden yavaş azaltma + alfa-2-delta geçişi planlanmalıdır.',
    executiveSummary:
      'Ocak 2025 AASM kılavuzu Huzursuz Bacaklar Sendromu (RLS) yönetiminde iki temel ilke getirmiştir: (1) Tüm hastalarda serum ferritin VE transferrin satürasyonu (TSAT) ölçülmeli; ferritin ≤75 ng/mL veya TSAT <%20 ise oral/IV demir, ferritin 76–100 ng/mL arasında ise IV ferrik karboksimaltoz düşünülmelidir. (2) Uzun dönem farmakoterapide BİRİNCİ BASAMAK alfa-2-delta ligandlarıdır (gabapentin enakarbil, gabapentin, pregabalin); dopamin agonistleri (pramipeksol, ropinirol, rotigotin) yüksek augmentasyon riski nedeniyle artık standart 1. basamak değildir.',
    diagnosticWorkup: [
      '4 temel URGE kriterinin doğrulanması: Hareket ettirme dürtüsü + istirahatte başlama/artma + hareketle kısmen/tam geçme + akşam/gece kötüleşme',
      '⚠️ AÇLIK SERUM DEMİR ÇALIŞMASI (Sabah, demir takviyesi almadan): Ferritin VE Transferrin Satürasyonu (TSAT) birlikte bakılmalı (inflamasyonda ferritin yalancı yüksek çıkabilir!)',
      'Kötüleştiren ilaçların taranması: Antihistaminikler (difenhidramin!), antiemetikler/antipsikotikler (metoklopramid, risperidon, olanzapin, haloperidol), çoğu SSRI/SNRI ve mirtazapin!',
      'Böbrek fonksiyonları (KBH/diyaliz), gebelik ve periferik nöropati ayrımı'
    ],
    corePrinciples: [
      '⚠️ AASM 2025 DEMİR EŞİKLERİ: Ferritin ≤75 ng/mL veya TSAT <%20 ise demir tedavisi (oral demir + C vit veya IV demir) önerilir; ferritin ≤100 ng/mL iken uygun olgularda IV ferrik karboksimaltoz güçlü kanıtla desteklenir (≥75–100 arasında oral emilim kısıtlıdır!).',
      '⚠️ DOPAMİN AGONİSTİ UYARISI (AASM 2025): Pramipeksol, ropinirol ve rotigotin ilk aylarda çarpıcı rahatlama sağlasa da yılda %7–10 oranında "augmentasyon" (semptomların öğleden sonraya kayması, kola yayılması ve doz artışı gerektirmesi) ve dürtü kontrol bozukluğu yaptığından artık rutin 1. basamak ÖNERİLMEZ.',
      'Halihazırda dopamin agonisti kullanan ve augmentasyon gelişen hastalarda ilaç ASLA aniden kesilmez (şiddetli rebound/DAWS gelişir); önce alfa-2-delta ve demir optimize edilir, ardından agonist çok yavaş azaltılır.',
      'Antidepresan gerekiyorsa bupropion RLS’yi kötüleştirmez (hatta azaltabilir); SSRI/mirtazapin ise sıklıkla alevlendirir.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Birinci Adım: Tetikleyicileri Kaldır & Demir Durumunu Düzelt',
        indication: 'Tüm tanı almış erişkin RLS hastaları',
        recommendation: 'Açlık ferritin ve TSAT bak; eşik altındaysa oral veya IV demir başla; alevlendiren antihistaminik/antidopaminerjikleri kes.',
        evidenceGrade: 'AASM 2025 Güçlü/Koşullu Öneri (Demir Durumu & Tetikleyici Temizliği)',
        options: [
          {
            name: 'Oral Demir (Ferritin ≤75 ng/mL veya TSAT <%20)',
            classType: 'Demir Replasmanı',
            dosageGuide: 'Elemental demir 65 mg (örn. 325 mg ferröz sülfat) + 100–200 mg C vit — günaşırı/günlük aç karnına',
            clinicalNote: '8–12 hafta sonra ferritin tekrarlanır. GI yan etki varsa veya ferritin 76–100 arasıysa oral emilim hepsidin nedeniyle düşüktür; IV demir tercih edilir.'
          },
          {
            name: 'IV Ferrik Karboksimaltoz (Ferritin ≤100 ng/mL veya TSAT <%20)',
            classType: 'İntravenöz Demir',
            dosageGuide: 'Tek seferde 1000 mg veya 2×750 mg IV infüzyon (AASM 2025 Strong Recommendation)',
            clinicalNote: 'Oral demire yanıt vermeyen veya ferritin 76–100 aralığındaki orta-ağır hastalarda haftalar içinde belirgin iyileşme sağlar (hipofosfatemi izlemiyle).'
          }
        ],
        durationBeforeSwitch: 'Oral demirde 8–12 hafta; IV demirde 4–6 hafta',
        decisionPoints: [
          'Demir düzeltmesi tek başına hastaların önemli bir kısmında ilaç ihtiyacını ortadan kaldırır veya azaltır.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'İkinci Adım: Birinci Basamak Semptomatik Tedavi (Alfa-2-Delta Ligandları)',
        indication: 'Demir düzeltilmesine rağmen uyku ve yaşam kalitesini bozan orta-ağır RLS',
        recommendation: 'Gabapentin enakarbil, gabapentin veya pregabalin başlanması.',
        evidenceGrade: 'AASM 2025 Strong Recommendation (Güçlü Öneri)',
        options: [
          {
            name: 'Pregabalin',
            classType: 'Alfa-2-Delta Ligandı',
            dosageGuide: 'Akşam 50–75 mg başla; tipik etkin doz 150–300 mg akşam/yatmadan 2 saat önce',
            clinicalNote: 'Augmentasyon riski dopamin agonistlerine göre minimaldir (Allen et al. NEJM). Baş dönmesi, kilo artışı ve suistimal potansiyeli izlenmelidir.'
          },
          {
            name: 'Gabapentin / Gabapentin Enakarbil',
            classType: 'Alfa-2-Delta Ligandı',
            dosageGuide: 'Gabapentin 100–300 mg akşam başla -> 600–1200 mg/gün (böbrek fonksiyonuna göre); Enakarbil 600 mg akşam',
            clinicalNote: 'Böbrek yetmezliğinde doz düşürülmelidir; AASM 2025 güçlü öneri taşır.'
          }
        ],
        durationBeforeSwitch: '2 - 4 Hafta',
        decisionPoints: [
          'Dopamin agonistleri (pramipeksol/ropinirol) artık yalnızca diğer seçenekleri reddeden ve kısa süreli rahatlamayı augmentasyon riskine tercih eden bilgilendirilmiş hastalarda sınırlı olarak tartışılır.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Demir optimizasyonu ve alfa-2-delta ligandlarına dirençli ağır RLS veya şiddetli dopamin agonisti augmentasyonu.',
      nextSteps: [
        'AASM 2025: Dirençli seçilmiş olgularda uzman merkezde düşük doz uzatılmış salınımlı oksikodon veya metadon/buprenorfin (koşullu öneri; solunum depresyonu ve bağımlılık sıkı takibiyle).',
        'Bilaterally yüksek frekanslı tonik motor aktivasyon (TOMAC) cihazı (erişilebilir bölgelerde).'
      ]
    },
    specialPopulations: [
      {
        population: 'Gebelikte RLS',
        recommendation: 'Gebelikte %20–30 sıklıkla görülür ve 3. trimesterde pik yapar. Çoğunlukla doğum sonrası düzelir; ilk basamak güvenle demir replasmanıdır (ferritin/TSAT). Zorunlu olmadıkça ilaçtan kaçınılır.'
      },
      {
        population: 'Depresyon Eşlik Eden RLS Hastası',
        recommendation: 'SSRI/SNRI ve özellikle mirtazapin RLS’yi alevlendirir; komorbid depresyonda BUPROPİON en dost seçenektir.'
      }
    ],
    clinicalPearls: [
      'Ağır RLS’li bir hastada akşam bulantısı için metoklopramid veya uykusuzluk için difenhidramin verilmesi dakikalar-saatler içinde dayanılmaz bir bacak krizi tetikleyebilir!',
      'Dopamin agonisti altındaki hastada "ilacı 1 saat geç alınca öğleden sonra kollarımda bile karıncalanma başlıyor" cümlesi augmentasyonun tipik klinik ipucudur — dozu artırmayın, azaltıp alfa-2-delta + IV demire geçin.'
    ]
  }
];
