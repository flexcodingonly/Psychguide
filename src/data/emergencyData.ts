export interface EmergencyTopic {
  id: string;
  title: string;
  category: 'Ajitasyon & Şiddet' | 'Katatoni' | 'Delirium' | 'İntihar Krizi' | 'Yoksunluk Sendromları' | 'Toksisiteler & Sendromlar';
  urgencyLevel: 'Hayati Acil (Kırmızı)' | 'Yüksek Öncelikli (Sarı)' | 'Acil Değerlendirme';
  quickSummary: string;
  coreChecklist: string[];
  diagnosticCriteria: string[];
  firstLineManagement: {
    step: string;
    action: string;
    cautionNote?: string;
  }[];
  pharmacotherapyDosing: {
    drug: string;
    route: string;
    dose: string;
    frequency: string;
    pearl: string;
  }[];
  contraindicationsAndTraps: string[];
  monitoringParameters: string[];
}

export const EMERGENCY_TOPICS_DATA: EmergencyTopic[] = [
  {
    id: 'agitation-violence',
    title: 'Akut Ajitasyon ve Şiddet Yönetimi',
    category: 'Ajitasyon & Şiddet',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Hastane ve acil servis koşullarında akut psikomotor ajitasyon yönetimi: ABCDE/vital stabilizasyon ve organik nedenlerin dışlanması, çevre güvenliği, sözlü yatıştırma (de-eskalasyon) ve gerektiğinde hiyerarşik farmakoterapi (Project BETA Konsensüsü ilkeleri).',
    coreChecklist: [
      'ABCDE, vital bulgular, SpO2 ve kapiller kan şekeri (hipoglisemi!) ilk anda değerlendirildi mi?',
      'Organik nedenler (hipoksi, hipoglisemi, kafa travması, sepsis, akut intoksikasyon/yoksunluk) tarandı mı?',
      'Personel ve hasta güvenliği ile açık kaçış alanı sağlandı mı?',
      'Farmakoloji öncesi yapılandırılmış sözlü de-eskalasyon uygulandı mı?',
      'Oral yol mümkünse öncelendi mi; parenteral Olanzapin ile parenteral Benzodiazepin eşzamanlılığından kaçınıldı mı (EMA en az ≥1 saat, acil servis protokollerinde genellikle ≥2 saat aralık)?'
    ],
    diagnosticCriteria: [
      'Project BETA (Best Practices in Evaluation and Treatment of Agitation) güvenlik, triyaj ve de-eskalasyon ilkeleri',
      'Richmond Agitation-Sedation Scale (RASS) skoru ≥ +2 (Ajite) veya +3/+4 (Çok ajite / kavgacı)',
      'Sözel/fiziksel zarar verme riski, amaçsız motor taşkınlık veya medikal müdahalenin güvenliğini tehdit eden durum'
    ],
    firstLineManagement: [
      {
        step: '1. ABCDE, Organik Dışlama & Sözlü Yatıştırma',
        action: 'Öncelikle hipoglisemi, hipoksi, kafa travması veya akut toksisite/deliryum dışlanır. Sakin, yargılayıcı olmayan alçak ses tonu, güvenli mesafe ve kısıtlı uyaran ortamıyla sözlü de-eskalasyon uygulanır.'
      },
      {
        step: '2. Oral Farmakoterapi (Hasta İşbirliği Varsa Birinci Tercih)',
        action: 'Etiyolojiye göre ağızda dağılan Olanzapin (5-10 mg oral) veya Risperidon (1-2 mg oral) ve/veya Lorazepam (1-2 mg oral/SL). Psikoz dışı akut anksiyete/alkol yoksunluğu kökenli ajitasyonda benzodiazepin tek başına tercih edilebilir.'
      },
      {
        step: '3. Zorunlu Parenteral (IM) Müdahale (Yalnızca Hastane/Acil Monitörizasyonuyla)',
        action: 'Oral reddediliyor ve ciddi güvenlik riski sürüyorsa: etiyolojiye göre Haloperidol 5 mg IM + Lorazepam 2 mg IM VEYA tek başına Olanzapin 10 mg IM (yaşlı/frajilde 2.5-5 mg IM). IV uygulama rutin ilk seçenek değildir; olanzapinin IV formu yoktur.',
        cautionNote: 'KRİTİK GÜVENLİK UYARISI: IM Olanzapin ile parenteral Benzodiazepin eşzamanlı uygulanması önerilmez (ABD FDA uyarısı; AB EMA EPAR aşırı sedasyon ve kardiyorespiratuar depresyon nedeniyle zorunluysa en az 1 saat, pek çok acil servis protokolünde ise ≥2 saat ara ve yakın vital/SpO2 monitörizasyonu şartı koyar; TR TİTCK KÜB metni bağımsız doğrulanmalıdır).'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Haloperidol + Lorazepam (veya monoterapi)',
        route: 'Oral veya İntramüsküler (IM)',
        dose: 'Haloperidol 2.5-5 mg + Lorazepam 1-2 mg (yaşlıda daha düşük)',
        frequency: 'Klinik yanıta göre tekrarlanabilir; parenteral formda vital/QTc/EPS takibiyle',
        pearl: 'Parkinson hastalığı veya Lewy cisimcikli demansta haloperidol KONTRENDİKEDİR. Rutin IV haloperidol yüksek QTc/TdP riski taşır ve sürekli EKG monitörizasyonu olmadan verilmez.'
      },
      {
        drug: 'Olanzapin',
        route: 'Oral (ODT) veya İntramüsküler (IM)',
        dose: '5 - 10 mg (yaşlı/frajil hastada 2.5 - 5 mg IM)',
        frequency: 'AB EMA EPAR kombine (oral+IM) tavan: 20 mg/gün; ABD FDA kısa etkili IM etiket maks: 30 mg/gün (TR TİTCK KÜB tavanı ve formülasyon erişimi bağımsız doğrulanmalıdır)',
        pearl: 'Yalnızca IM parenteral formu vardır (IV verilmez). ABD FDA parenteral BZD ile eşzamanlı kullanımı önermez; AB EMA EPAR zorunluysa ≥1 saat ara (pek çok acil protokolü ≥2 saat) öngörür, TİTCK KÜB koşulları bağımsız kontrol edilmelidir. Akut alkol/opioid zehirlenmesinde ağır solunum depresyonu riski taşır.'
      },
      {
        drug: 'Aripiprazol',
        route: 'İntramüsküler (IM)',
        dose: '9.75 mg IM (genellikle 5.25 - 9.75 mg)',
        frequency: 'En az 2 saat sonra gerekirse tekrar (maks 30 mg/gün)',
        pearl: 'Aşırı sedasyon istenmeyen seçilmiş olgularda alternatiftir; TR KÜB erişilebilirliği ve formülasyonu kontrol edilmelidir.'
      }
    ],
    contraindicationsAndTraps: [
      'ABCDE ve kapiller glukoz/SpO2 bakılmadan ajitasyonu "saf psikiyatrik" kabul etmek (hipoglisemiyi veya hipoksiyi atlamak ölümcüldür).',
      'IM Diazepam uygulamak (emilimi düzensiz ve ağrılıdır; IM gerekirse lorazepam veya midazolam tercih edilir).',
      'Akut alkol/sedatif intoksikasyonunda veya solunum depresyonunda benzodiazepin eklemek.'
    ],
    monitoringParameters: [
      'SpO2, solunum sayısı ve sedasyon derinliği',
      'Kan basıncı, kalp hızı ve gerekirse EKG/QTc',
      'Akut distoni (antidot: biperiden 5 mg IM/IV) ve ortostatik hipotansiyon takibi'
    ]
  },
  {
    id: 'catatonia-emergency',
    title: 'Akut Katatoni ve Malign Katatoni',
    category: 'Katatoni',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Mutizm, stupor, posturing, balmumu esnekliği, ekolali veya negativizmle seyreden akut nöropsikiyatrik acil. Malign formda ateş ve otonom instabilite gelişerek yüksek mortalite riski doğurur (BAP 2023 Katatoni Kılavuzu ilkeleri).',
    coreChecklist: [
      'ABCDE, ateş, kan basıncı dalgalanmaları, nabız, kapiller glukoz ve SpO2 değerlendirildi mi?',
      'Ayırıcı tanılar (Malign Katatoni, NMS, otoimmün/anti-NMDAR ensefalit, non-konvülsif status epileptikus [NCSE], serebral/metabolik nedenler) araştırıldı mı?',
      'Serum CK, elektrolitler, tam kan sayımı ve böbrek fonksiyonları istendi mi?',
      'Katatoniyi tetikleyen veya kötüleştiren özellikle yüksek potensli D2 blokajı yapan antipsikotikler durduruldu mu?'
    ],
    diagnosticCriteria: [
      'Bush-Francis Catatonia Rating Scale (BFCRS): Tarama maddelerinden ≥2 bulgu varlığı (duyarlı tarama aracı)',
      'DSM-5-TR: Stupor, katalepsi, balmumu esnekliği, mutizm, negativizm, posturing, manyerizm, stereotipi, ajitasyon, yüz buruşturma, ekolali, ekopraksiden ≥3\'ü',
      'Malign Katatoni şüphesi: Katatonik belirtilere ek olarak hipertermi, taşikardi, labil kan basıncı, diyaforez ve yükselmiş CK'
    ],
    firstLineManagement: [
      {
        step: '1. Etken İlaçların Gözden Geçirilmesi & Organik Ayırıcı Tanı',
        action: 'Katatoni özellikle 1. kuşak/yüksek potensli antipsikotiklerle kötüleşip malign katatoni veya NMS\'ye ilerleyebileceğinden nöroleptikler durdurulur (ancak altta yatan ağır psikozda EKT veya katatoni çözüldükten sonra düşük D2 riskli ajan planlaması uzman değerlendirmesiyle yapılır). EEG/MRG/otoantikorlarla NCSE ve otoimmün ensefalit dışlanır.'
      },
      {
        step: '2. Lorazepam Deneme Testi (Lorazepam Challenge) — Destekleyici Değerlendirme',
        action: '1 - 2 mg Lorazepam IV (veya IM/SL) uygulanıp klinik yanıt gözlenir. Belirgin geçici iyileşme tanıyı GÜÇLÜ ŞEKİLDE DESTEKLER; ancak kısmi veya negatif yanıt katatoniyi kesin olarak dışlamaz (özellikle yapısal/otoimmün veya kronik olgularda yanıt sınırlı kalabilir). Yanıt varsa bölünmüş dozlarda yüksek dozlara titre edilebilir.'
      },
      {
        step: '3. Erken Elektrokonvülsif Terapi (EKT)',
        action: 'BAP 2023 Katatoni Kılavuzu uyarınca Malign Katatoni şüphesinde, ağır dehidratasyon/beslenme reddi varsa veya yüksek doz lorazepama 48-72 saat içinde yeterli yanıt alınamıyorsa EKT en etkili hayat kurtarıcı birinci/erken müdahaledir.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Lorazepam',
        route: 'IV, IM veya SL/Oral',
        dose: 'Test dozu: 1 - 2 mg; ardından yanıta göre bölünmüş dozlarda günde 4 - 16 mg (nadir olgularda daha yüksek) hastane içi titre edilebilir',
        frequency: 'Günde 3 - 4 bölünmüş doz',
        pearl: 'Klozapin kesilmesi sonrası gelişen rebound katatonide lorazepam yanıtı değişken olabilir; klozapinin yeniden değerlendirilmesi veya EKT gerekebilir.'
      },
      {
        drug: 'Amantadin / Memantin (İkinci Basamak Ek Destek)',
        route: 'Oral / Nazogastrik',
        dose: 'Amantadin 100-300 mg/gün veya Memantin 10-20 mg/gün (sınırlı kanıt)',
        frequency: 'Günde 1 - 2 kez',
        pearl: 'BAP 2023 kılavuzunda benzodiazepine yanıtsız ve EKT\'ye erişilemeyen/bekleyen seçilmiş vakalarda NMDA antagonisti eklemesi düşünülebilir.'
      }
    ],
    contraindicationsAndTraps: [
      'Malign katatoni ile NMS\'yi ayırmadan D2 blokajını sürdürmek (malign süreçleri ve rabdomiyolizi tırmandırır).',
      'Genç kadınlarda akut katatoni + psikoz/otonom instabilitede anti-NMDAR otoimmün ensefaliti atlamak.',
      'Stupor ve hareketsizliği olan hastada DVT/pulmoner emboli profilaksisi (LMWH), hidrasyon ve basınç ülseri korumasını ihmal etmek.'
    ],
    monitoringParameters: [
      'Vital bulgular (ateş, KB dalgalanmaları, nabız) ve SpO2',
      'Serum CK, elektrolitler, böbrek fonksiyonları',
      'Sıvı-elektrolit dengesi, oral alım ve DVT bulguları'
    ]
  },
  {
    id: 'delirium-acute',
    title: 'Akut Deliryum (Konfüzyonel Durum)',
    category: 'Delirium',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Akut gelişen, dalgalı seyirli dikkat, farkındalık ve bilişsel bozukluk tablosudur. Antipsikotikler deliryumun rutin veya iyileştirici tedavisi DEĞİLDİR; temel yönetim organik nedenin bulunup düzeltilmesi ve non-farmakolojik (HELP) destektir.',
    coreChecklist: [
      'ABCDE, vital bulgular, SpO2 ve kapiller kan şekeri kontrol edildi mi?',
      'Dikkat muayenesi ve dalgalı seyir (CAM veya 4AT) sorgulandı mı?',
      'Antikolinerjik yük, opioidler, benzodiazepinler ve yeni başlanan/kesilen ilaçlar tarandı mı?',
      'Enfeksiyon, hiponatremi/elektrolit bozukluğu, idrar retansiyonu, fekal impaksiyon ve yoksunluk araştırıldı mı?'
    ],
    diagnosticCriteria: [
      'CAM (Confusion Assessment Method): Akut başlangıç + dalgalı seyir + dikkatsizlik + (dezorganize düşünce veya bilinç değişikliği)',
      '4AT Skoru ≥ 4 (olası deliryum/bilişsel bozukluk için ileri tıbbi değerlendirme gerekir)',
      'Hipoaktif deliryum alt tipi (letarji, psikomotor yavaşlama) sıklıkla depresyonla karıştırılıp atlanır'
    ],
    firstLineManagement: [
      {
        step: '1. Altta Yatan Tıbbi Nedenin Tedavisi',
        action: 'Hipoksi, hipoglisemi, sepsis/enfeksiyon (İYE, pnömoni), elektrolit bozuklukları (hiponatremi, hiperkalsemi), böbrek/karaciğer yetmezliği, ilaç toksisitesi ve idrar retansiyonu acilen tedavi edilir.'
      },
      {
        step: '2. Çevresel ve Non-Farmakolojik Girişimler (Birinci Basamak Esas Tedavi)',
        action: 'HELP modeli ilkeleri: gündüz doğal ışık, gece sessiz uyku hijyeni, gözlük/işitme cihazının sağlanması, saat/takvim oryantasyonu, gereksiz sonda/kateterlerin çıkarılması, erken mobilizasyon ve aile desteği.'
      },
      {
        step: '3. Seçilmiş Ağır Ajitasyon / Güvenlik Riskinde Kısa Süreli Farmakoterapi',
        action: 'NICE/kılavuzlar uyarınca antipsikotikler deliryum süresini kısaltmaz ve rutin verilmez! Yalnızca non-farmakolojik önlemlere rağmen hastanın kendisine/tedaviye (damar yolu çekme vb.) ciddi tehlikesi veya yoğun psikotik distresi varsa en düşük etkin dozda ve mümkün en kısa sürede kullanılır.',
        cautionNote: 'Parkinson hastalığı veya Lewy cisimcikli demansı (LBD) olan hastalarda haloperidol resmi ürün bilgisinde KONTRENDİKEDİR; risperidon gibi yüksek potensli D2 antagonistleri ve (NICE NG71 uyarınca) olanzapin dahil motor durumu/nöroleptik duyarlılığı kötüleştiren antipsikotiklerden de kaçınılmalıdır.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Haloperidol (Seçilmiş Kısa Süreli Ajitasyon)',
        route: 'Oral veya IM',
        dose: 'Yaşlı/frajilde 0.25 - 0.5 mg (genç erişkinde 0.5 - 1 mg)',
        frequency: 'Gereğinde 1-2 gün sınırlı, sık yeniden değerlendirmeyle (Parkinson/LBD hariç!)',
        pearl: 'NICE NG103/deliryum kılavuzları uyarınca yaşlı demanslı hastalarda artmış inme/mortalite ve QTc uzaması riski nedeniyle yalnızca acil sıkıntıda kısa süreli kullanılır.'
      },
      {
        drug: 'Ketiapin (Parkinson / LBD Zemininde Seçilmiş Durumda)',
        route: 'Oral',
        dose: '12.5 - 25 mg',
        frequency: 'Gece veya gereğinde düşük doz',
        pearl: 'Parkinson veya Lewy cisimcikli demansta motor kötüleşme riski görece daha düşüktür; ancak ortostatik hipotansiyon ve sedasyon izlenmelidir.'
      }
    ],
    contraindicationsAndTraps: [
      'Deliryumu antipsikotikle "tedavi ettiğini" sanıp altta yatan sepsis, hiponatremi veya idrar retansiyonunu atlamak.',
      'Alkol veya benzodiazepin yoksunluğu DIŞINDAKİ deliryum olgularında benzodiazepin vermek (deliryumu ve düşme/solunum depresyonu riskini belirgin ağırlaştırır!).',
      'Parkinson/LBD hastasına haloperidol veya metoklopramid uygulamak.'
    ],
    monitoringParameters: [
      'Vital bulgular, SpO2 ve kapiller kan şekeri',
      'Elektrolitler (Na, K, Ca, Mg), tam kan, CRP, TİT, böbrek/karaciğer fonksiyonları',
      'Antipsikotik gerekirse bazal EKG/QTc ve günlük yeniden değerlendirmeyle kesim planı'
    ]
  },
  {
    id: 'suicide-crisis',
    title: 'Akut İntihar Krizi ve Güvenlik Değerlendirmesi',
    category: 'İntihar Krizi',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Aktif intihar düşüncesi, planı veya kendine zarar verme krizi olan hastalarda kapsamlı psikososyal değerlendirme, araçlara erişimin kısıtlanması, güvenlik planı ve uygun koruma düzeyinin belirlenmesi (NICE NG225 ilkeleri).',
    coreChecklist: [
      'Kendi kendine zarar verme / zehirlenme öyküsü varsa önce tıbbi ABCDE, vital bulgular ve toksikoloji değerlendirildi mi?',
      'Öldürücü araçlara erişim (ilaç stokları, kesici aletler, ateşli silahlar, yüksek pencereler) kısıtlandı mı?',
      'Gözlem ve refakat düzeyi (1:1 sürekli gözetim vb.) belirlendi mi?',
      'Ölüm düşünceleri, plan, niyet, akut psikoz (emredici varsanılar), akatizi ve koruyucu faktörler yargısız biçimde değerlendirildi mi?'
    ],
    diagnosticCriteria: [
      'NICE NG225 Kuralı: Gelecekteki intiharı veya kendine zarar vermeyi öngörmek, acil yatış ya da taburculuk kararı vermek için TEK BAŞINA skorlama/risk sınıflama araçları (SAD PERSONS veya ölçek puanı kesmeleri) KULLANILMAZ!',
      'Yapılandırılmış psikososyal değerlendirme: mevcut niyet/plan, tetikleyici stresörler, akut ajitasyon/psikoz, madde kullanımı ve destek ağlarının bütüncül analizi esas alınır.'
    ],
    firstLineManagement: [
      {
        step: '1. Tıbbi Stabilizasyon ve Fiziksel Güvenlik',
        action: 'İlaç alımı veya fiziksel yaralanma şüphesi varsa öncelik acil tıbbi müdahaledir. Ortamdaki tehlikeli nesneler ve ilaçlar uzaklaştırılır; yüksek akut endişede kesintisiz refakat/gözetim sağlanır.'
      },
      {
        step: '2. Kapsamlı Psikososyal Değerlendirme ve Bakım Düzeyi Kararı',
        action: 'Skorlara göre "düşük/yüksek risk etiketi" basmak yerine bireysel güvenlik gereksinimi belirlenir. Gönüllü yatış tercih edilir; kişinin karar verme yetisi ağır biçimde bozulmuş ve yakın yaşam tehlikesi varsa ilgili Türk Medeni Kanunu (TMK m. 432 ve ilişkili vesayet/koruma süreçleri) çerçevesinde yalnızca acil tıbbi/yasal yetkili adli-idari başvuru yolları işletilir (hekim tek başına süresiz kısıtlayamaz, yasal bildirim/sulh hukuk süreci gerektirir).'
      },
      {
        step: '3. Güvenlik Planlaması (Stanley-Brown) ve Uzun Dönemli Tedavi',
        action: 'Taburculuk veya ayaktan izlemde işbirlikçi yazılı Güvenlik Planı, araçlara erişimin azaltılması (lethal means counseling) ve yakın takip randevusu oluşturulur. Uzun dönemde bipolar bozuklukta lityum, şizofrenide klozapin değerlendirilir; ancak hiçbir ilaç akut güvenlik planlamasının yerini tutmaz!'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Lityum Karbonat (Uzun Dönem İdame Seçeneği)',
        route: 'Oral',
        dose: 'Serum trough düzeyine (genellikle 0.6 - 0.8 mEq/L) göre titre edilir',
        frequency: 'Günlük idame (akut aşırı doz letalitesi nedeniyle krizdeki hastaya büyük kutu reçete edilmez!)',
        pearl: 'Gözlemsel ve meta-analitik veriler uzun vadede intihar riskinde azalmayla ilişkilendirilse de kısa süreli RKÇ kanıtları heterojendir; kesin korunma garanti etmez ve akut krizde korumanın yerini almaz.'
      },
      {
        drug: 'Klozapin (Şizofreni / Şizoafektif Bozuklukta)',
        route: 'Oral',
        dose: 'ANC ve kardiyak güvenlik izlemiyle yavaş titrasyon',
        frequency: 'Uzman psikiyatri takibinde',
        pearl: 'Şizofreni ve şizoafektif bozuklukta tekrarlayan intihar davranışı riskini azaltmada kanıta sahip seçenektir; ancak ani kriz yatıştırıcısı değildir.'
      },
      {
        drug: 'Esketamin / Ketamin (Seçilmiş Ağır Dirençli MDB Krizinde)',
        route: 'İntranazal (esketamin onaylı merkezde) veya IV (ketamin - endikasyon dışı uzman merkez)',
        dose: 'Resmi protokol dozları (örn. esketamin 56-84 mg nazal; ketamin 0.5 mg/kg IV)',
        frequency: 'İlk uygulama sonrası ≥2 saat tansiyon/dissosiyasyon monitörizasyonu',
        pearl: 'Depresif belirtileri ve intihar düşüncesini saatler/günler içinde hızlı azaltabilse de tamamlanmış intiharı veya gelecekteki girişimleri önlediğine dair kesin kanıt henüz YOKTUR; güvenlik planının yerini alamaz.'
      }
    ],
    contraindicationsAndTraps: [
      'Risk ölçeği puanını "düşük" bularak hastayı güvenlik planı ve destek olmadan taburcu etmek (NICE NG225 ihlali!).',
      '"İntihar etmeyeceğine söz verdi" (sözleşme/contract for safety) yaklaşımına güvenmek (kanıta dayalı değildir).',
      'Krizdeki hastaya yüksek dozda letal olabilen (TSA, lityum) büyük ilaç kutuları yazmak.'
    ],
    monitoringParameters: [
      'İşbirlikçi Güvenlik Planı ve 112 / acil başvuru yollarının netleştirilmesi',
      'Yeni başlanan antidepresan veya antipsikotiklerde ilk haftalarda akatizi ve ajitasyon izlemi'
    ]
  },
  {
    id: 'withdrawal-syndromes',
    title: 'Akut Yoksunluk ve Aşırı Doz Yönetimi (Alkol, BZD, Opioid)',
    category: 'Yoksunluk Sendromları',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Hastane ve acil servis koşullarında alkol yoksunluğu / Deliryum Tremens (ASAM Alkol Yoksunluk Kılavuzu), benzodiazepin yoksunluğu ve opioid aşırı dozu / yoksunluğu yönetim ilkeleri.',
    coreChecklist: [
      'ABCDE, solunum sayısı, SpO2 ve kapiller kan şekeri bakıldı mı? (HİPOGLİSEMİ VARSA DERHAL IV GLUKOZ VERİLİR — TİAMİN BEKLENMEZ!)',
      'Son madde/alkol kullanım zamanı, miktarı ve ek madde alımı sorgulandı mı?',
      'Alkol yoksunluğunda CIWA-Ar skoru ve hastanın puanlamaya uygunluğu (deliryum/ensefalopati yokluğu!) değerlendirildi mi?',
      'Opioid solunum depresyonu varsa derhal hava yolu desteği + Nalokson değerlendirildi mi?'
    ],
    diagnosticCriteria: [
      'ASAM Alkol Yoksunluğu Kılavuzu: CIWA-Ar ≥ 19 "şiddetli yoksunluk" eşiğidir; orta-ağır yoksunluk (genellikle ≥10-15) farmakoterapi gerektirir. DİKKAT: CIWA-Ar kooperatif hasta beyanına dayanır; Deliryum Tremens, ağır hepatik ensefalopati veya iletişim engeli varsa tek başına CIWA-Ar\'a güvenilmez!',
      'Wernicke Ensefalopatisi şüphesi (oftalmopleji, ataksi, konfüzyon — çoğu hastada klasik üçlü tam değildir!): profilaksi dozunun değil yüksek tedavi dozunun acilen başlanmasını gerektirir.',
      'COWS (Clinical Opiate Withdrawal Scale): Opioid yoksunluğunda ≥12-13 düzeyi (yalnızca tıbbi gözetimli indüksiyon bağlamında!) değerlendirilir.'
    ],
    firstLineManagement: [
      {
        step: '1. Acil Hipoglisemi Düzeltilmesi ve Tiamin (B1 Vitamini) Protokolü',
        action: 'KRİTİK GÜVENLİK KURALI: Hastada hipoglisemi saptanırsa ASLA tiamin uygulaması beklenerek dekstroz geciktirilmez! Hipoglisemi derhal IV dekstrozla düzeltilir ve IV tiamin en kısa sürede eşzamanlı/hemen ardından verilir. Şüpheli Wernicke ensefalopatisinde tedavi dozu: 500 mg IV (100 mL SF içinde 30 dk) günde 3 kez (3-5 gün); yüksek riskli malnütre olguda profilaksi genellikle 250-500 mg/gün parenteral olarak uygulanır.',
        cautionNote: 'Oral tiaminin akut alkolizm ve malnütrisyonda bağırsak emilimi çok yetersizdir; şüpheli Wernicke\'de mutlaka parenteral (IV/IM) uygulanmalıdır.'
      },
      {
        step: '2. Alkol Yoksunluğu ve Deliryum Tremens (Benzodiazepin Protokolü)',
        action: 'Klasik protokolde Diazepam 10-20 mg oral veya IV (ağır/DT tablosunda titre edilen IV dozlar) veya karaciğer yetmezliği/yaşlıda Lorazepam 1-4 mg kullanılır. Benzodiazepin dirençli yoğun bakım DT olgularında fenobarbital/propofol yalnızca yoğun bakım entübasyon koşullarında değerlendirilir.'
      },
      {
        step: '3. Opioid Aşırı Dozu (Solunum Depresyonu) ve Yoksunluk İlkeleri',
        action: 'Solunum depresyonu/bilinç kaybında öncelik hava yolu + oksijen + Nalokson (örn. 0.04-0.4 mg IV/IM titre edilerek veya nazal 4 mg; sentetik opioidlerde tekrar doz gerekebilir). Opioid yoksunluğunda evde denetimsiz buprenorfin detoksu ÖNERİLMEZ; OUD tedavisi bağımlılık/acil hekim değerlendirmesiyle planlanır.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Tiamin (B1 Vitamini)',
        route: 'IV infüzyon (öncelikli)',
        dose: 'Şüpheli Wernicke: 500 mg IV günde 3 kez (3-5 gün); yüksek risk profilaksisi: ~250-500 mg/gün parenteral',
        frequency: 'Yukarıdaki şemaya göre; hipoglisemi düzeltmesini GECİKTİRMEDEN eşzamanlı',
        pearl: 'Hipoglisemi beyni dakikalar içinde öldürür; önce/eşzamanlı dekstroz verilmesi zorunlu klinik önceliktir!'
      },
      {
        drug: 'Diazepam / Lorazepam',
        route: 'Oral veya IV (sirotik/yaşlıda Lorazepam)',
        dose: 'Diazepam 10-20 mg veya Lorazepam 1-2 mg (DT\'de yoğun bakımda IV titre edilir)',
        frequency: 'Semptom tetiklemeli (ASAM protokolü) veya sabit azaltmalı şema',
        pearl: 'Antipsikotikler tek başına Deliryum Tremens\'i tedavi etmez ve nöbet eşiğini düşürür; temel ilaç benzodiazepindir.'
      },
      {
        drug: 'Nalokson (Opioid Aşırı Dozu Antidotu)',
        route: 'IV, IM veya İntranazal',
        dose: '0.04 - 0.4 mg IV/IM titre (şiddetli solunum arrestinde 0.4-2 mg IV/IM veya nazal 4 mg)',
        frequency: 'Solunum düzelene kadar 2-3 dakikada bir tekrar; yarı ömrü (~30-90 dk) birçok opioidden kısa olduğundan en az 2-4 saat re-sedasyon izlemi şarttır!',
        pearl: 'Hedef hastayı tamamen uyandırmak değil yeterli spontan solunumu sağlamaktır; aşırı hızlı yüksek doz akut şiddetli yoksunluk ve ajitasyon tetikler.'
      }
    ],
    contraindicationsAndTraps: [
      'Hipoglisemik alkolik hastada "önce tiamin gidecek" diye IV glukozu geciktirmek (hipoglisemik beyin hasarı riski!).',
      'Deliryum gelişmiş veya iletişim kurulamayan hastada CIWA-Ar skorunu düşük/sıfır sanıp tedaviyi kesmek.',
      'Ev ortamında denetimsiz buprenorfin veya opioid/benzodiazepin detoksu önermek.'
    ],
    monitoringParameters: [
      'Kapiller glukoz, SpO2, solunum sayısı ve vital bulgular',
      'Magnezyum, potasyum, fosfat (refeeding riski) ve karaciğer enzimleri',
      'Nalokson sonrası en az 2-4 saat tekrar solunum depresyonu izlemi'
    ]
  },
  {
    id: 'toxicities-poisoning',
    title: 'İlaç Toksisiteleri ve Sendromlar (Yalnızca Hastane/Acil Protokolleri)',
    category: 'Toksisiteler & Sendromlar',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'UYARI: Bu bölümdeki tüm müdahaleler YALNIZCA hastane acil servisi, yoğun bakım ve klinik toksikoloji/zehir danışma (UZEM 114) gözetiminde uygulanır; kesinlikle evde uygulanmaz. Lityum (EXTRIP), TSA, Valproat, Serotonin Sendromu, NMS, Antikolinerjik Toksisite ve Hiponatremi protokolleri.',
    coreChecklist: [
      'ABCDE, monitörizasyon, 12 derivasyonlu EKG (QRS >100 ms / QTc), SpO2 ve kapiller kan şekeri alındı mı?',
      'Alınan ilaçların saati, miktarı (akut tek alım mı, kronik birikim mi?) ve eşlik eden maddeler öğrenildi mi?',
      'Zehir Danışma Merkezi (Türkiye: 114 UZEM) ve/veya nefroloji/toksikoloji konsültasyonu istendi mi?'
    ],
    diagnosticCriteria: [
      'EXTRIP Lityum Hemodiyaliz Kriterleri (2015): KESİN ÖNERİ: >4.0 mEq/L + böbrek fonksiyon bozukluğu VEYA lityum düzeyinden bağımsız bilinç düzeyinde bozulma, nöbet ya da yaşamı tehdit eden disritmi. ÖNERİLİR: >5.0 mEq/L, belirgin konfüzyon varlığı veya beklenen sürede (>36 saat) <1.0 mEq/L\'ye düşmeyecekse.',
      'Akut vs Kronik Lityum Farkı: Kronik toksisitede beyin dokusu lityumla doymuştur; daha düşük serum düzeylerinde (örn. 1.5-2.5 mEq/L) dahi ağır nörotoksisite gelişebilir! Seri düzeyler ve diyaliz sonrası doku geri dönüşü (rebound) mutlaka izlenmelidir.',
      'TSA Kardiyotoksisitesi: EKG\'de QRS >100 ms (nöbet/aritmi uyarısı) veya aVR\'de R dalgası >3 mm.'
    ],
    firstLineManagement: [
      {
        step: '1. Lityum Zehirlenmesi (Acil / Nefroloji Protokolü)',
        action: 'Lityum kesilir; %0.9 NaCl (SF) ile övolemik hidrasyon sağlanır (diüretik VERİLMEZ; akut aşırı dozda uygun seçilmiş erken olgularda polietilen glikol tüm bağırsak irrigasyonu değerlendirilebilir, aktif kömür lityumu bağlamaz!). EXTRIP kesin/önerilen kriterlerinde acil aralıklı hemodiyaliz başlatılır ve diyaliz sonrası rebound nedeniyle 6-12 saatte bir seri lityum ölçülür.'
      },
      {
        step: '2. TSA, Serotonin Sendromu, NMS ve Antikolinerjik Sendrom (Hastane Protokolleri)',
        action: 'TSA aşırı dozunda QRS >100 ms veya hipotansiyonda %8.4 Sodyum Bikarbonat (1-2 mEq/kg IV bolus, kan gazı izlemiyle). Serotonin Sendromunda (SS): destek bakım, soğutma, benzodiazepinler ve orta-ağır olguda siproheptadin değerlendirilir. NMS\'de: D2 antagonisti kesilir, agresif hidrasyon, soğutma, seçilmiş ağır olguda bromokriptin/dantrolen veya BZD/EKT. Antikolinerjik deliryumda fizostigmin yalnızca monitörize acilde, TSA/QRS genişlemesi dışlanmışsa toksikoloji/acil kararıyla düşünülür.'
      },
      {
        step: '3. Valproat Hiperamonyemisi & Ciddi Hiponatremi',
        action: 'Valproat toksisitesi/hiperamonyemik ensefalopatide L-karnitin protokolü ve ağır aşırı doz/hiperamonyemide EXTRIP valproat hemodiyaliz kriterleri (örn. >1300 mg/L, serebral ödem/şok) değerlendirilir. SSRI/karbamazepin kaynaklı ciddi semptomatik hiponatremide (nöbet, bilinç değişikliği) acil hastane koşullarında %3 hipertonik salin protokolleri uygulanır; ozmotik demiyelinizasyon sendromunu (ODS) önlemek için 24 saatlik düzeltme sınırına (genellikle ≤8 mEq/L) uyulur.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Sodyum Bikarbonat (%8.4 NaHCO3) [Yalnızca Acil/YB]',
        route: 'IV Bolus & İnfüzyon',
        dose: 'Bolus: 1 - 2 mEq/kg IV; yanıt verenlerde sürekli infüzyonla arteriyel pH ~7.45-7.55 ve QRS daralması izlenir',
        frequency: 'Sürekli EKG ve kan gazı kontrolü altında',
        pearl: 'TSA zehirlenmesinde Sınıf IA/IC antiaritmikler (prokainamid vb.) KESİNLİKLE kontrendikedir.'
      },
      {
        drug: 'L-Karnitin (Valproat Hiperamonyemisi - Hastane Protokolü)',
        route: 'IV',
        dose: 'Klinik toksikoloji protokolüne göre yükleme (örn. 50-100 mg/kg IV, maks 3 g), ardından bölünmüş idame',
        frequency: 'Amonyak ve bilinç normale dönene kadar',
        pearl: 'Özellikle yüksek serum amonyak ve ensefalopati varlığında acil/toksikoloji ekibiyle planlanır.'
      }
    ],
    contraindicationsAndTraps: [
      'Lityum toksisitesinde aktif kömürün bağlayıcı olduğunu sanmak veya tiyazid/loop diüretik vermek.',
      'TSA zehirlenmesinde antikolinerjik bulgulara aldanıp fizostigmin uygulamak (asistoli ve nöbete yol açabilir!).',
      'Kronik hiponatremiyi 24 saatte 8-10 mEq/L\'den hızlı düzeltmek (ozmotik demiyelinizasyon sendromu riski!).'
    ],
    monitoringParameters: [
      'Lityumda 4-6 saatte bir seri serum lityum, eGFR/kreatinin ve diyaliz sonrası rebound düzeyi',
      'TSA ve diğer kardiyotoksik ajanlarda sürekli telemetri ve seri EKG (QRS, QTc)',
      'Arteriyel kan gazı, elektrolitler (Na, K, Mg) ve vücut ısısı'
    ]
  }
];
