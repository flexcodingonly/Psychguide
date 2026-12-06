import { Medication } from '../../types';

export const BENZO_ANXIOLYTIC_SLEEP_MEDS: Medication[] = [
  {
    id: 'alprazolam',
    genericName: 'Alprazolam',
    brandNamesTR: ['Xanax', 'TR eşdeğerleri (TİTCK KÜB teyitli)'],
    drugClass: 'Benzodiazepin',
    indications: ['Panik Bozukluk (akut/kısa süreli kontrol)', 'Yaygın Anksiyete Bozukluğu (kısa süreli)'],
    startingDose: '0.25–0.5 mg günde 2–3 kez (yaşlı/düşkünlerde 0.25 mg)',
    targetDose: '0.5–4 mg/gün (bölünmüş dozlarda; kısa süreli)',
    maxDose: '4 mg/gün (anksiyete); panikte kılavuz üst sınırları KÜB ile doğrulanır',
    halfLife: '11–15 saat (hızlı absorbsiyon ve kısa-orta klinik etki)',
    metabolismEnzymes: ['CYP3A4 (ana yol — aktif olmayan metabolitler)'],
    receptorProfile: [
      { target: 'GABA-A Benzodiazepin Allosterik Bölgesi', affinity: 'Çok Yüksek', clinicalEffect: 'Klorür kanalı açılma sıklığını artırarak hızlı anksiyoliz ve sedasyon' }
    ],
    commonSideEffects: ['Sedasyon, baş dönmesi', 'Anterograd amnezi / bilişsel yavaşlama', 'Dozlar arası rebound anksiyete', 'Psikomotor koordinasyon kaybı / düşme riski'],
    blackBoxWarnings: [
      'OPIOİDLERLE EŞZAMANLI KULLANIMDA ÖLÜMCÜL SOLUNUM DEPRESYONU ve koma riski (FDA Kutu Uyarısı).',
      'Kötüye kullanım, fiziksel bağımlılık ve ANİ KESİLMEDE YAŞAMI TEHDİT EDEN NÖBET / YOKSUNLUK riski.'
    ],
    monitoringLabs: ['Sedasyon, düşme riski, alkol/opioid öyküsü ve tedavi süresi (genellikle 2–4 hafta ile sınırlandırılması hedeflenir).'],
    pregnancyLactation: 'İlk trimester ve doğum öncesi kullanımda yarık damak tartışmalı olmakla birlikte neonatal gevşek bebek (floppy infant) sendromu ve yoksunluk riski nedeniyle zorunlu değilse kaçınılır; emzirmede sedasyon açısından dikkat edilir.',
    clinicalPearls: [
      'Yüksek potens ve hızlı pik düzeyi nedeniyle tüm benzodiazepinler içinde bağımlılık potansiyeli ve "dozlar arası (interdose) anksiyete" ile bırakma güçlüğü en yüksek moleküllerden biridir.',
      'Kısa yarı ömrü sebebiyle alprazolamı doğrudan azaltmak zorlaştığında sıklıkla diazepam eşdeğerine geçilip uzun süreli yavaş taper yapılır.'
    ],
    formulationsTR: 'Oral tablet formları Türkiye’de yeşil reçeteye tabidir; mevcut miligram güçleri TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'Türkiye’de yeşil reçete kapsamında kontrollü; güçlü CYP3A4 inhibitörleri (ketokonazol, itrakonazol, ritonavir, fluvoksamin) alprazolam düzeyini belirgin artırır.',
    references: ['FDA DailyMed: Xanax', 'Maudsley Prescribing Guidelines', 'Ashton CH Benzodiazepine Manual']
  },
  {
    id: 'lorazepam',
    genericName: 'Lorazepam',
    brandNamesTR: ['Ativan', 'Lorazepam (TR ticari ruhsat/erişim durumu TİTCK listesi üzerinden teyit edilmelidir)'],
    drugClass: 'Benzodiazepin',
    indications: ['Akut Anksiyete ve Ajitasyon', 'Katatoni (1. basamak test & tedavi)', 'Alkol Yoksunluğu (özellikle hepatik yetmezlikte)', 'Status Epileptikus (parenteral)'],
    startingDose: '0.5–1 mg 1–3x1 (katatonide 1–2 mg test dozu)',
    targetDose: '1–4 mg/gün (katatonide yanıt alındıktan sonra kısa süreli yüksek doz gerekebilir)',
    maxDose: '6–10 mg/gün (yalnızca yatan hastada katatoni/acil protokollerinde)',
    halfLife: '10–20 saat (aktif metaboliti YOK)',
    metabolismEnzymes: ['UGT Glukuronidasyon (CYP450 KULLANMAZ — "LOT" ajanı)'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü anksiyolitik, antikonvülzan, kas gevşetici ve anti-katatonik etki' }
    ],
    commonSideEffects: ['Sedasyon', 'Ataksi ve düşme', 'Solunum depresyonu (özellikle parenteral veya opioidlerle)', 'Bellek bozukluğu'],
    blackBoxWarnings: [
      'Opioidlerle eşzamanlı kullanımda ağır sedasyon ve ölümcül solunum depresyonu riski.',
      'Fiziksel bağımlılık ve ani kesilmede nöbet riski.'
    ],
    monitoringLabs: ['Solunum hızı/SpO2 (IV/IM uygulamada), sedasyon ölçeği; karaciğer yetmezliğinde dahi güvenle tercih edilir.'],
    pregnancyLactation: 'Geç gebelikte neonatal solunum depresyonu ve yoksunluk riski nedeniyle yarar-risk tartılmalı; laktasyonda kısa yarı ömür ve aktif metabolit yokluğu nedeniyle tek doz gereksinimlerde diazepama yeğlenebilir.',
    clinicalPearls: [
      '"LOT" kuralı (Lorazepam, Oksazepam, Temazepam): Yalnızca faz-2 glukuronidasyon ile atılır, aktif metaboliti yoktur; bu nedenle yaşlılarda ve siroz/alkolik karaciğer hastalarında en güvenli benzodiazepindir.',
      'Hem psikojenik hem organik katatonide "Lorazepam Challenge Test" (1–2 mg) vakaların büyük kısmında hızlı yanıt verir.'
    ],
    formulationsTR: 'Türkiye’de ruhsatlı ticari müstahzar durumu ve parenteral/oral erişimi dönemsel ithalat veya hastane stoğuna göre değişebildiğinden TİTCK aktif listesi doğrulanmalıdır.',
    regulatoryNotes: 'BAP Katatoni ve Maudsley alkol yoksunluğu kılavuzlarında hepatik yetmezlikte 1. sıra ajandır.',
    references: ['FDA DailyMed: Ativan', 'BAP Catatonia Guidelines (2023)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'clonazepam',
    genericName: 'Klonazepam',
    brandNamesTR: ['Rivotril'],
    drugClass: 'Benzodiazepin',
    indications: ['Panik Bozukluk', 'Nöbet Bozuklukları', 'REM Uyku Davranış Bozukluğu (RBD — off-label)', 'Akatizi / Katatoni / Akut Mani adjuvanı (off-label)'],
    startingDose: '0.25–0.5 mg akşam veya 2x0.25 mg',
    targetDose: '0.5–2 mg/gün (RBD’de 0.25–1 mg gece)',
    maxDose: '4 mg/gün (panikte; epilepside daha yüksek çıkılabilir)',
    halfLife: '30–40 saat (uzun yarı ömür)',
    metabolismEnzymes: ['CYP3A4 (nitroredüksiyon ve asetilasyon)'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü', affinity: 'Son Derece Yüksek', clinicalEffect: 'Uzun etkili potansiyel anksiyolitik, antikonvülzan ve anti-panik etki' }
    ],
    commonSideEffects: ['Gündüz sedasyonu ve ertesi gün sersemlik', 'Ataksi / düşme (yaşlılarda)', 'Bilişsel yavaşlama', 'Bağımlılık ve kesilme anksiyetesi'],
    blackBoxWarnings: [
      'Opioidlerle eşzamanlı kullanımda solunum depresyonu ve ölüm riski.',
      'Uzun süreli kullanımda bağımlılık ve ani kesmede status epileptikus dahil ciddi yoksunluk.'
    ],
    monitoringLabs: ['Düşme öyküsü, solunum rezervi, eşzamanlı sedatifler ve düzenli kesme planı.'],
    pregnancyLactation: 'Gebelikte zorunlu epilepsi endikasyonu dışında kaçınılır; uzun yarı ömrü nedeniyle emzirilen bebekte birikim/sedasyon riski vardır.',
    clinicalPearls: [
      'Uzun yarı ömrü sayesinde alprazolama kıyasla dozlar arası rebound kaygı daha az görülür; ancak yine de SSRI yanıtı oturunca haftalar-aylar içinde kademeli kesilmelidir.',
      'Yaşlı RBD hastalarında düşme/konfüzyon riski nedeniyle ilk tercih genellikle melatonin olup klonazepam düşük doz (0.25–0.5 mg) ikinci seçenektir.'
    ],
    formulationsTR: 'Türkiye’de Rivotril (tablet ve damla formları açısından güncel TİTCK ruhsat/yeşil reçete durumu doğrulanmalıdır).',
    regulatoryNotes: 'Türkiye’de yeşil reçeteye tabidir.',
    offLabelNotes: ['REM Uyku Davranış Bozukluğu (RBD)', 'Antipsikotik kaynaklı dirençli akatizi ve akut mani kısa süreli ekleme'],
    references: ['FDA DailyMed: Klonopin', 'AASM RBD Guideline (2023)', 'TR KÜB: Rivotril']
  },
  {
    id: 'oxazepam',
    genericName: 'Oksazepam',
    brandNamesTR: ['Serax (Türkiye’de aktif ticari müstahzar bulunmayabilir — TİTCK teyit edilmelidir)'],
    drugClass: 'Benzodiazepin',
    indications: ['Alkol Yoksunluğu Sendromu (karaciğer hastalığında tercih)', 'Anksiyete Bozuklukları (kısa süreli)'],
    startingDose: '10–15 mg günde 3–4 kez (yaşlı/hepatik yetmezlikte 10 mg)',
    targetDose: '30–60 mg/gün (bölünmüş dozlarda)',
    maxDose: '120 mg/gün (ağır akut alkol yoksunluğunda gözetimli)',
    halfLife: '5–15 saat (aktif metaboliti YOK)',
    metabolismEnzymes: ['UGT Glukuronidasyon (CYP450 bağımsız — "LOT" ajanı)'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü', affinity: 'Yüksek', clinicalEffect: 'Yavaş başlangıçlı, aktif metabolitsiz güvenli GABAerjik anksiyoliz' }
    ],
    commonSideEffects: ['Sedasyon', 'Baş dönmesi', 'Düşme riski', 'Bağımlılık ve kesilme belirtileri'],
    blackBoxWarnings: ['Opioidlerle solunum depresyonu ve ani kesmede yoksunluk riski.'],
    monitoringLabs: ['CIWA-Ar alkol yoksunluğu skoru, karaciğer yetmezliği bulguları, sedasyon.'],
    pregnancyLactation: 'Aktif metaboliti olmamasına rağmen gebelikte geç dönem neonatal hipotoniyi önlemek için kaçınılır.',
    clinicalPearls: [
      'Diazepamın aktif son metabolitlerinden biri oksazepamdır; karaciğer sirozunda doğrudan oksazepam (veya lorazepam) verilmesi birikimi ve hepatik ensefalopatiyi önler.',
      'Oral emilimi diazepama göre daha yavaştır, bu nedenle akut panik veya kötüye kullanım açısından öfori potansiyeli daha düşüktür.'
    ],
    formulationsTR: 'Türkiye piyasasında aktif ticari bulunurluğu sınırlı/yoktur; yurtdışı kılavuz referansı olarak yer alır.',
    regulatoryNotes: 'FDA ve birçok AB ülkesinde ruhsatlıdır; Türkiye’de reçetelenmeden önce TİTCK ruhsat/ithalat durumu doğrulanmalıdır.',
    references: ['FDA DailyMed: Oxazepam', 'Maudsley Prescribing Guidelines', 'ASAM Alcohol Withdrawal Guideline']
  },
  {
    id: 'midazolam',
    genericName: 'Midazolam',
    brandNamesTR: ['Dormicum', 'Demizolam', 'Miloz', 'Zolamid'],
    drugClass: 'Benzodiazepin',
    indications: ['Prosedürel sedasyon ve EKT öncesi/acil hastane içi akut şiddetli ajitasyon (IM/IV — monitörizasyonla)', 'Status Epileptikus'],
    startingDose: 'Acil IM/IV ajitasyonda 2.5–5 mg IM (yalnızca hastane/acil koşullarında solunum desteği hazır iken)',
    targetDose: 'Klinik sedasyon/nöbet kontrolüne göre titre edilir (tek doz veya sınırlı tekrar)',
    maxDose: 'Hastane protokolü ve yaş/kilo bazlı monitörizasyon sınırları içinde',
    halfLife: '1.5–3 saat (ultra-kısa; lipofilik hızlı başlangıç)',
    metabolismEnzymes: ['CYP3A4 (hidroksimidazolam aktif metabolit — böbrekten atılır!)'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü', affinity: 'Son Derece Yüksek', clinicalEffect: 'Dakikalar içinde güçlü sedasyon, anterograd amnezi ve antikonvülzan etki' }
    ],
    commonSideEffects: ['ANİ SOLUNUM DEPRESYONU ve APNE', 'Hipotansiyon', 'Paradoksal ajitasyon (yaşlı/pediatrik)', 'Lokal enjeksiyon ağrısı'],
    blackBoxWarnings: [
      'SOLUNUM DEPRESYONU VE SOLUNUM ARRESTİ: Yalnızca resüsitasyon ve hava yolu ekipmanı ile sürekli nabız oksimetresi bulunan ortamlarda uygulanmalıdır!',
      'Opioidlerle kombinasyonda ağır kardiyopulmoner depresyon riski katlanır.'
    ],
    monitoringLabs: ['Sürekli SpO2, EKG, kan basıncı, solunum sayısı ve Flumazenil antidotunun hazır bulundurulması.'],
    pregnancyLactation: 'Acil obstetrik/status durumları dışında gebelikte kaçınılır; tek prosedürel dozdan sonra kısa süre emzirme kesilmesi konusunda literatür farklılaşabilir (LactMed).',
    clinicalPearls: [
      'Ruh sağlığı acil servislerinde tek başına haloperidolden daha hızlı sedasyon sağlayabilse de, solunum depresyonu riski lorazepama kıyasla belirgin yüksektir; böbrek yetmezliğinde aktif metaboliti (1-OH-midazolam glukuronid) birikir!',
      'Klinik psikiyatride ayaktan reçetelenen bir anksiyolitik DEĞİLDİR; yalnızca hastane/acil monitörize ajan olarak kullanılır.'
    ],
    formulationsTR: 'Parenteral ampuller Türkiye’de hastane ve acil koşullarında yeşil reçete kapsamında mevcuttur (oral tablet erişimi KÜB üzerinden teyit edilmelidir).',
    regulatoryNotes: 'Kırmızı/Yeşil reçete ve hastane içi kısıtlı uygulama protokollerine tabidir.',
    references: ['FDA DailyMed: Midazolam', 'TR KÜB: Dormicum', 'NICE NG10 Violence and Aggression']
  },
  {
    id: 'clorazepate',
    genericName: 'Klorazepat Dipotasyum',
    brandNamesTR: ['Tranxilene'],
    drugClass: 'Benzodiazepin',
    indications: ['Anksiyete Bozukluklarının kısa süreli giderilmesi', 'Akut Alkol Yoksunluğu (ülke/etiket onayına göre)', 'Parsiyel nöbetlerde yardımcı'],
    startingDose: '5–10 mg gece veya bölünmüş 10–15 mg/gün (yaşlılarda 5–7.5 mg)',
    targetDose: '15–30 mg/gün (bölünmüş veya tek gece dozu)',
    maxDose: '60–90 mg/gün (yalnızca şiddetli akut alkol yoksunluğunda kısa süreli)',
    halfLife: 'Aktif metaboliti desmetildiazepam (nordazepam) 40–100+ saat!',
    metabolismEnzymes: ['Mide asidinde nordazepama hidroliz + CYP3A4 / CYP2C19'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü (Nordazepam üzerinden)', affinity: 'Yüksek', clinicalEffect: 'Uzun ve pürüzsüz etkili ön-ilaç (prodrug) anksiyolizi' }
    ],
    commonSideEffects: ['Uzamış gündüz sedasyonu (özellikle yaşlılarda birikim!)', 'Psikomotor yavaşlama', 'Bağımlılık ve geç başlayan yoksunluk', 'Ataksi'],
    blackBoxWarnings: ['Opioidlerle ölümcül solunum depresyonu ve uzun süreli kullanımda bağımlılık/yoksunluk riski.'],
    monitoringLabs: ['Yaşlı ve karaciğer hastalarında gündüz uyuşukluk birikimi; antiasit/PPI kullanımı mide asidiyle aktivasyonu kısmen yavaşlatabilir.'],
    pregnancyLactation: 'Uzun yarı ömürlü desmetildiazepam plasentadan ve süte geçerek yenidoğanda birikir; gebelik ve emzirme döneminde kaçınılır.',
    clinicalPearls: [
      'Klorazepat bir ön-ilaçtır ve aktif metaboliti diazepamla aynı uzun etkili desmetildiazepam olduğundan yaşlılarda ve sirozda birikerek düşme ve deliryuma yol açabilir.',
      'Türkiye’de Tranxilene ticari adıyla bilinen klasik uzun etkili benzodiazepinlerden biridir.'
    ],
    formulationsTR: 'Türkiye’de yeşil reçete kapsamında kapsül/tablet formları mevcuttur; aktif ticari güçler TİTCK KÜB ile doğrulanmalıdır.',
    regulatoryNotes: 'Yeşil reçeteye tabidir.',
    references: ['FDA DailyMed: Tranxene', 'TR KÜB: Tranxilene', 'Stahl Essential Psychopharmacology']
  },
  {
    id: 'buspirone',
    genericName: 'Buspiron',
    brandNamesTR: ['Buspon (Türkiye piyasasındaki aktif bulunurluğu TİTCK KÜB/ecza stoğu ile teyit edilmelidir)'],
    drugClass: 'Anksiyolitik / Sedatif (Non-BZD)',
    indications: ['Yaygın Anksiyete Bozukluğu (YAB)', 'SSRI dirençli depresyonda güçlendirme (STAR*D — off-label)', 'SSRI ilişkili cinsel işlev bozukluğu yönetimi (off-label)'],
    startingDose: '5 mg günde 2–3 kez (veya 7.5 mg 2x1)',
    targetDose: '20–30 mg/gün (2–3 bölünmüş dozda)',
    maxDose: '60 mg/gün',
    halfLife: '2–3 saat (bu nedenle günde 2–3 kez verilir)',
    metabolismEnzymes: ['CYP3A4 (çok yüksek ilk geçiş etkisi — greyfurt suyu ile belirgin artar!)'],
    receptorProfile: [
      { target: '5-HT1A Parsiyel Agonisti', affinity: 'Çok Yüksek', clinicalEffect: 'Presinaptik otoreseptör desensitizasyonu ve postsinaptik anksiyolitik etki (etki 2–4 haftada başlar!)' },
      { target: 'GABA-A Reseptörü', affinity: 'Yok', clinicalEffect: 'Bağımlılık, sedasyon ve BZD çapraz toleransı YOKTUR' }
    ],
    commonSideEffects: ['Baş dönmesi, hafif sersemlik', 'Bulantı', 'Baş ağrısı', 'Huzursuzluk / parestezi (dozdan 30–60 dk sonra)'],
    monitoringLabs: ['MAOI ile eşzamanlı kullanımda hipertansif/serotonerjik risk (14 gün washout); güçlü CYP3A4 inhibitörleriyle doz düşürülür.'],
    pregnancyLactation: 'Gebelikte insan verisi sınırlı (tercih edilen ilk sıra genellikle sertralin/BDT’dir); laktasyonda veri yetersizdir.',
    clinicalPearls: [
      'LÜZUM HALİNDE (PRN) ÇALIŞMAZ ve PANİK ATAKTA ETKİLİ DEĞİLDİR! Etkisi SSRI’lar gibi 2–4 hafta düzenli kullanımda başlar.',
      'Benzodiazepinlerden farklı olarak tipik madde bağımlılığı örüntüsü oluşturmaz, kas gevşetici/antikonvülzan değildir ve BZD yoksunluğunu önlemez.'
    ],
    formulationsTR: 'Türkiye ruhsat/aktif ticari tedarik durumu dönemsel değişebildiğinden TİTCK üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'FDA onaylı non-BZD anksiyolitik; SSRI/SNRI toleransı olmayan veya bağımlılık öyküsü bulunan YAB hastalarında yararlı seçenektir.',
    offLabelNotes: ['STAR*D depresyon güçlendirmesi (off-label)', 'SSRI kaynaklı cinsel yan etki veya bruksizm azaltımı (sınırlı kanıt)'],
    references: ['FDA DailyMed: Buspar', 'STAR*D Trial (Trivedi et al. NEJM)', 'BAP Anxiety Guideline']
  },
  {
    id: 'pregabalin',
    genericName: 'Pregabalin',
    brandNamesTR: ['Lyrica', 'Regapen', 'Alyse', 'Gerica', 'Neurica'],
    drugClass: 'Anksiyolitik / Sedatif (Non-BZD)',
    indications: ['Yaygın Anksiyete Bozukluğu (EMA ve Türkiye’de onaylı; FDA’da YAB endikasyonu yok — off-label!)', 'Nöropatik ağrı, fibromiyalji, parsiyel epilepsi'],
    startingDose: '75–150 mg/gün (2 bölünmüş dozda; yaşlı/böbrek hastada 25–50 mg)',
    targetDose: '150–450 mg/gün (2–3 bölünmüş dozda)',
    maxDose: '600 mg/gün (böbrek fonksiyonuna göre kesin ayarlanır)',
    halfLife: '6 saat (%90–98 BÖBREKTEN DEĞİŞMEDEN ATILIR!)',
    metabolismEnzymes: ['Karaciğerde metabolize OLMAZ (CYP etkileşimi yok)'],
    receptorProfile: [
      { target: 'Voltaj Kapılı Kalsiyum Kanalı α2δ (alfa-2-delta) Alt Ünitesi', affinity: 'Çok Yüksek', clinicalEffect: 'Presinaptik eksitatör nörotransmitter (glutamat, noradrenalin, P maddesi) salınımını azaltarak hızlı anksiyoliz (~1 hafta)' }
    ],
    commonSideEffects: ['Baş dönmesi ve sedasyon', 'Kilo artışı ve periferik ödem', 'Bulanık görme', 'Kötüye kullanım / öfori / yoksunluk riski!'],
    blackBoxWarnings: ['Opioidler ve diğer MSS depresanlarıyla birlikte ciddi solunum depresyonu riski (FDA uyarısı).'],
    monitoringLabs: ['CrCl / eGFR (böbrek yetmezliğinde doz düşümü ZORUNLUDUR!), kötüye kullanım ve suistimal taraması, kilo/ödem.'],
    pregnancyLactation: 'Avrupa/EMA verilerinde ilk trimesterde majör konjenital malformasyon riskinde hafif artış sinyali nedeniyle üreme çağındaki kadınlarda gebelikten kaçınılır ve etkin kontrasepsiyon değerlendirilir; laktasyonda sütte belirgin geçebilir.',
    clinicalPearls: [
      'EMA ve Türkiye KÜB’ünde YAB’da 1. basamak/onaylı anksiyolitiklerden biridir ve etkisi SSRI’lardan daha erken (ilk 1 haftada) başlar.',
      'Gabapentinoid suistimali dünya genelinde arttığı için Türkiye’de yeşil/kırmızı kontrollü reçete kısıtlamaları ve yüksek doz aşerme öyküsü sorgulanmalıdır; aniden kesilmemelidir!'
    ],
    formulationsTR: 'Türkiye’de kapsül formları yaygın ruhsatlı olup kontrollü reçete statüsü TİTCK üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'EMA & TİTCK YAB onaylı; ABD FDA yalnızca ağrı/epilepsi onaylıdır (ABD’de YAB için off-label). Huzursuz bacak sendromu (off-label) AASM 2024’te ön plana çıkmıştır.',
    offLabelNotes: ['Sosyal anksiyete, Huzursuz Bacak Sendromu (AASM 2024 yüksek kanıt), Alkol/BZD kesilme desteği'],
    references: ['EMA EPAR: Lyrica', 'WFSBP & BAP Anxiety Guidelines', 'TR KÜB: Lyrica']
  },
  {
    id: 'hydroxyzine',
    genericName: 'Hidroksizin',
    brandNamesTR: ['Atarax', 'Validol (hidroksizin formları TİTCK KÜB üzerinden teyit edilmelidir)'],
    drugClass: 'Anksiyolitik / Sedatif (Non-BZD)',
    indications: ['Anksiyete belirtilerinin kısa süreli semptomatik giderilmesi', 'Pruritus / ürtiker', 'İnsomni (kısa süreli — off-label)'],
    startingDose: '12.5–25 mg lüzum halinde veya akşam (yaşlılarda antikolinerjik/QT riski nedeniyle kaçınılır)',
    targetDose: '25–100 mg/gün (bölünmüş dozlarda)',
    maxDose: '100 mg/gün (EMA/MHRA QTc uyarısı sonrası erişkin üst sınırı 100 mg/gün’e indirilmiştir; yaşlıda max 50 mg/gün veya kaçınılır)',
    halfLife: '14–25 saat (ana metaboliti setirizindir)',
    metabolismEnzymes: ['Karaciğer alkol dehidrogenaz / CYP3A4–2D6 katkısı'],
    receptorProfile: [
      { target: 'Histamin H1 Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü sedasyon ve hızlı anksiyoliz (tipik bağımlılık potansiyeli taşımaz; antikolinerjik etki izlenir)' },
      { target: 'Muskarinik M1 & hERG K+ Kanalı', affinity: 'Orta', clinicalEffect: 'Antikolinerjik ağız kuruluğu ve yüksek dozda QTc uzaması!' }
    ],
    commonSideEffects: ['Gündüz sersemliği ve sedasyon', 'Ağız kuruluğu', 'QTc uzaması (doza bağlı!)', 'Yaşlılarda deliryum ve idrar retansiyonu (Beers kriteri)'],
    monitoringLabs: ['Başka QTc uzatıcı ilaç alanlarda veya bradikardisi olanlarda EKG (CredibleMeds Risk sınıfı; EMA 100 mg/gün tavan sınırı!).'],
    pregnancyLactation: 'İlk trimesterde hayvan verilerinde yüksek doz teratojenite nedeniyle kaçınılır; emzirmede setirizin tercih edilebilir.',
    clinicalPearls: [
      'Bağımlılık yapmadığı için alkol/madde kullanım öyküsü olan hastalarda akut kaygı ve uykusuzlukta BZD yerine sık seçilir.',
      'Ancak birçok hekim tarafından tamamen zararsız sanılmasına karşın EMA/PRAC uyarısına göre yetişkinde maks 100 mg/gün sınırı aşılmamalı ve sitalopram/ziprasidon/haloperidol gibi QTc uzatıcılarla birleştirilmemelidir!'
    ],
    formulationsTR: 'Oral film tablet ve şurup formları Türkiye’de ruhsatlıdır.',
    regulatoryNotes: 'EMA QTc güvenlilik kısıtlaması (maks 100 mg/gün; yaşlılarda kullanılmaması tercih edilir).',
    references: ['EMA PRAC Hydroxyzine Safety Review', 'CredibleMeds QT Drug List', 'TR KÜB: Atarax']
  },
  {
    id: 'zolpidem',
    genericName: 'Zolpidem',
    brandNamesTR: ['Ambien / Stilnox (Türkiye’de aktif ticari bulunurluğu TİTCK üzerinden teyit edilmelidir)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    indications: ['Kısa Süreli İnsomni Bozukluğu (özellikle uykuya dalma güçlüğü)'],
    startingDose: 'Kadınlarda 5 mg gece; erkeklerde 5–10 mg gece (yatmadan hemen önce, ≥7–8 saat uyku süresi kalmışsa!)',
    targetDose: '5–10 mg gece (yaşlıda maks 5 mg; ≤2–4 hafta)',
    maxDose: '10 mg/gün (kadınlarda ve yaşlılarda 5 mg)',
    halfLife: '2.5 saat (hızlı etki başlangıcı)',
    metabolismEnzymes: ['CYP3A4 (ana yol), CYP2C9, CYP1A2'],
    receptorProfile: [
      { target: 'GABA-A α1 (alfa-1) Alt Ünitesi Seçici Agonisti (Z-İlaç)', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü hipnotik sedasyon; daha az miyorelaksan/antikonvülzan etki' }
    ],
    commonSideEffects: ['KOMPLEKS UYKU DAVRANIŞLARI (uykuda yemek yeme, yürüme, araç kullanma — amnezili!)', 'Ertesi sabah dikkat bozulması', 'Düşme / kırık', 'Rebound insomni ve bağımlılık'],
    blackBoxWarnings: [
      'KOMPLEKS UYKU DAVRANIŞLARI (FDA Kutu Uyarısı): Uykuda araba kullanma, yemek hazırlama ve tehlikeli yaralanma bildirilmiştir; tek bir atak dahi yaşanırsa ilaç DERHAL ve KALICI olarak kesilmelidir.'
    ],
    monitoringLabs: ['Kompleks uyku davranışı öyküsü, kadınlarda daha yavaş klirens nedeniyle 5 mg tavanı, sabah sürüş güvenliği.'],
    pregnancyLactation: 'İlk trimesterde kaçınılır, geç gebelikte neonatal solunum depresyonu riski vardır; kısa yarı ömürle süt geçişi düşük olsa da uzun dönem bebek uyku takibi önerilir.',
    clinicalPearls: [
      'FDA kadınlarda hepatik klirensin daha düşük olması sebebiyle sabah kanda yüksek zolpidem kalmasını ve trafik kazalarını önlemek için kadın başlangıç dozunu ZORUNLU 5 mg’a indirmiştir.',
      'Kronik insomnide CBT-I birincil tedavidir; Z-ilaçları kısa köprü tedavisi olmalıdır.'
    ],
    formulationsTR: 'Türkiye piyasasında zopiklon yaygınken zolpidem ticari tedarik/ithalat statüsü dönemsel olduğundan TİTCK’ten teyit edilmelidir.',
    regulatoryNotes: 'Kısa süreli hipnotik (≤4 hafta); yeşil/özel kontrollü reçete düzenlemelerine tabidir.',
    references: ['FDA DailyMed: Ambien', 'ESRS European Insomnia Guideline (2023)', 'AASM Pharmacologic Insomnia Guideline']
  },
  {
    id: 'zopiclone',
    genericName: 'Zopiklon',
    brandNamesTR: ['Imovane'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    indications: ['Kısa Süreli Şiddetli İnsomni (uykuya dalma ve sürdürme güçlüğü; ≤2–4 hafta)'],
    startingDose: '3.75 mg yatmadan hemen önce (yaşlı ve hepatik/renal yetmezlikte 3.75 mg)',
    targetDose: '3.75–7.5 mg gece',
    maxDose: '7.5 mg/gün (≥7–8 saat kesintisiz uyku penceresi olmadan alınmamalı!)',
    halfLife: '5 saat',
    metabolismEnzymes: ['CYP3A4 ve CYP2C8 (inaktif ve kısmen aktif metabolitler)'],
    receptorProfile: [
      { target: 'GABA-A Benzodiazepin Omega-1/2 Bölgesi (Siklopirrolon Z-İlaç)', affinity: 'Çok Yüksek', clinicalEffect: 'Uyku latansını kısaltır ve uyku süresini uzatır' }
    ],
    commonSideEffects: ['METALİK / ACI TAT (disgüzi — en sık şikayet!)', 'Sabah rezidüel uyuşukluk', 'Kompleks uyku davranışları (uyurgezerlik)', 'Tolerans ve kesilme rebound insomnisi'],
    monitoringLabs: ['Süre sınırı (≤4 hafta), yaşlıda düşme riski ve ertesi gün sürüş güvenliği (ilacı aldıktan sonra <12 saat içinde sürüş riski!).'],
    pregnancyLactation: 'Gebelikte ve emzirmede (sütte geçer, bebek sedasyonu riski) önerilmez.',
    clinicalPearls: [
      'Ağızda belirgin metalik/acı tat bırakması zopiklon için tipiktir ve hastalar tarafından sıkça bildirilir.',
      'Uzun süreli kullanımda BZD’lere benzer bağımlılık, hafıza bozukluğu ve düşme riski geliştirir; bu nedenle mutlaka CBT-I ile birlikte kesilme planı yapılmalıdır.'
    ],
    formulationsTR: 'Türkiye’de Imovane film kaplı tablet olarak yeşil reçeteye tabidir.',
    regulatoryNotes: 'Yeşil reçete kapsamında kısa süreli (maks 4 hafta) ruhsatlı hipnotik.',
    references: ['TR KÜB: Imovane', 'ESRS European Insomnia Guideline (2023)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'melatonin',
    genericName: 'Melatonin (Hızlı ve Uzatılmış Salımlı)',
    brandNamesTR: ['Circadin (uzatılmış salımlı 2 mg KÜB onaylı), çeşitli ruhsatlı/takviye formlar (kalite ve doz TİTCK onaylı müstahzardan seçilmelidir!)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    indications: ['55 yaş ve üzeri Primer İnsomni (uzatılmış salımlı 2 mg — EMA/TR onaylı)', 'Sirkadiyen Ritim / Gecikmiş Uyku Fazı Bozukluğu', 'Jet-lag & REM Uyku Davranış Bozukluğu (RBD — off-label)', 'OSB’li çocuklarda uyku bozukluğu (pediatrik PRM formülasyonları — EMA/AAN)'],
    startingDose: 'Sirkadiyen faz kaymasında 0.5–3 mg (hedef uykudan 3–5 saat önce); 55+ yaş PRM insomnide 2 mg yatmadan 1–2 saat önce',
    targetDose: '2–5 mg (RBD için 3–12 mg — off-label)',
    maxDose: '10–12 mg/gün (daha yüksek dozlar ek fayda sağlamaz ve sabah sedasyonu artırır)',
    halfLife: '35–50 dakika (hızlı salımlı); uzatılmış salımlı (PRM) 3.5–4 saat',
    metabolismEnzymes: ['CYP1A2 (DİKKAT: FLUVOKSAMİN melatoninin CYP1A2 yıkımını dramatik inhibe ederek plazma düzeyini 10–17 kat artırır!)'],
    receptorProfile: [
      { target: 'MT1 ve MT2 Melatonin Reseptör Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Suprakiazmatik çekirdekte (SCN) sirkadiyen faz düzenlemesi ve uyku başlatma sinyali' }
    ],
    commonSideEffects: ['Canlı rüyalar', 'Hafif sabah baş ağrısı veya uyku hali', 'Baş dönmesi'],
    monitoringLabs: ['Fluvoksamin veya siprofloksasin ile güçlü CYP1A2 etkileşimi kontrolü!'],
    pregnancyLactation: 'Gebelik ve emzirme döneminde yeterli güvenlilik verisi olmaması nedeniyle rutin olarak önerilmez.',
    clinicalPearls: [
      'Gecikmiş Uyku Fazı (gece 03:00’te uyuyan genç hasta) için melatonin yüksek dozda yatmadan hemen önce DEĞİL, düşük dozda (0.5–1 mg) hedeflenen uyku saatinden 4–5 saat önce kronobiyolojik zamanlamayla verilir.',
      'Reçetesiz "gıda takviyelerinde" etiketlenen ile gerçek melatonin içeriği arasında büyük tutarsızlıklar bildirilmiştir; tedavide standardize farmasötik müstahzar tercih edilmelidir.'
    ],
    formulationsTR: 'Uzatılmış salımlı 2 mg tablet farmasötik ilaç statüsünde iken OTC/takviye formlar değişkenlik gösterir; KÜB durumu doğrulanmalıdır.',
    regulatoryNotes: 'EMA 55 yaş+ primer insomnide 2 mg PR formu (13 haftaya kadar) ve pediatrik OSB uyku bozukluğu (Slenyto) onaylıdır.',
    offLabelNotes: ['REM Uyku Davranış Bozukluğu (RBD — AASM 2023 önerilen 1. sıra)', 'Gecikmiş Uyku Fazı Sendromu & Jet-lag'],
    references: ['EMA EPAR: Circadin', 'AASM Circadian & RBD Guidelines', 'TR KÜB: Circadin']
  }
];
