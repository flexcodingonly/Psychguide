import { DrugInteraction, CypEnzymeProfile } from '../types';

export const DRUG_INTERACTIONS_DATA: DrugInteraction[] = [
  {
    drugA: 'SSRI / SNRI (Fluoksetin, Sertralin, Paroksetin, Essitalopram, Sitalopram, Venlafaksin, Duloksetin)',
    drugB: 'İrreversibl MAO İnhibitörleri (Fenelzin, Tranilsipromin)',
    severity: 'contraindicated',
    clinicalCategory: 'official_contraindication',
    title: 'Ölümcül Serotonin Sendromu Riski (Resmi Kontrendikasyon)',
    mechanism: 'Geri dönüşsüz MAO-A/B inhibisyonu ile SERT blokajının sinerjisi sinaptik aralıkta aşırı serotonin birikimine yol açar.',
    clinicalRisk: 'Hipertermi, spontan/oküler klonus, ajitasyon, otonom instabilite, rabdomiyoliz ve kardiyovasküler kollaps.',
    management: 'Birlikte kullanımı RESMİ OLARAK KONTRENDİKEDİR. İlaç değişiminde katı yıkama (washout) gerekir: Fluoksetin sonrası >=5–6 hafta; diğer SSRI/SNRI sonrası >=14 gün; irreversibl MAOI kesimi sonrası >=14 gün beklenmelidir.',
    evidenceSource: 'FDA/EMA Ürün Bilgisi · NHS SPS Switching Guidance · Maudsley Prescribing Guidelines'
  },
  {
    drugA: 'SSRI / SNRI (Fluoksetin, Sertralin, Paroksetin, Essitalopram, Venlafaksin)',
    drugB: 'Reversibl MAO-A İnhibitörü (Moklobemid) / Linezolid / IV Metilen Mavisi',
    severity: 'contraindicated',
    clinicalCategory: 'avoid_recommended',
    title: 'Yüksek Serotonin Toksisitesi Riski (RIMA & MAO İnhibitör Özellikli Ajanlar)',
    mechanism: 'Moklobemid (reversibl MAO-A inhibitörü), linezolid (zayıf reversibl non-selektif MAO inhibitörü) ve IV metilen mavisi (güçlü MAO-A inhibitörü) SSRI/SNRI ile sinerjistik serotonerjik yük oluşturur.',
    clinicalRisk: 'Ajitasyon, hiperrefleksi, klonus, terleme ve ciddi serotonin sendromu. İrreversibl MAOI ile karıştırılmamalıdır: moklobemid ve linezolid sonrası yıkama kuralları ajan yarı ömrüne göre farklıdır.',
    management: 'Rutin kombinasyondan kaçınılır. Moklobemidden SSRI\'ya geçerken 24–48 saat, SSRI\'dan moklobemide geçerken ajan yarı ömrüne göre (fluoksetinde >=5 hafta, kısa etkili SSRI\'da 4–7 gün) beklenir. Acil linezolid/metilen mavisi gereksiniminde yarar-zarar ve yakın klinik monitörizasyon uygulanır.',
    evidenceSource: 'NHS SPS · FDA Drug Safety Communication (Linezolid/Methylene Blue)'
  },
  {
    drugA: 'Lityum',
    drugB: 'NSAİİ (İbuprofen, Naproksen, Diklofenak, Meloksikam, Selekoksib)',
    severity: 'major',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Lityum Klerensinde Değişken Azalma ve Toksisite Riski',
    mechanism: 'Renal prostaglandin sentezinin inhibisyonu GFR\'yi ve renal lityum klirensini düşürerek proksimal tübülden geri emilimi artırabilir.',
    clinicalRisk: 'Serum lityum düzeyinde yükselme (bireye, hidrasyona ve NSAİİ ajanına göre değişken derecede); tremor, ataksi, disartri, konfüzyon ve akut böbrek hasarı.',
    management: 'Ağrı/ateş için öncelikle NSAİİ dışı seçenekler (ör. uygun hastada parasetamol) değerlendirilir. NSAİİ kullanımı gerekiyorsa otomatik sabit doz azaltımı uygulanmaz; bazal ve kısa aralıklı serum lityum (TDM), kreatinin ve hidrasyon izlemi ile doz bireyselleştirilir. Kısa süreli/aralıklı reçetesiz NSAİİ kullanımından kaçınılması hastaya anlatılır.',
    evidenceSource: 'FDA Lithium PI · Maudsley Prescribing Guidelines · BNF'
  },
  {
    drugA: 'Lityum',
    drugB: 'ACE İnhibitörleri ve ARB\'ler (Ramipril, Enalapril, Perindopril, Kandesartan, Losartan)',
    severity: 'major',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Gecikmiş Lityum Düzeyi Artışı (1–4 Haftada Gelişebilir)',
    mechanism: 'Renal perfüzyon ve sodyum dengesindeki değişiklikler üzerinden tübüler lityum geri emilimini artırabilir; özellikle eşlik eden dehidratasyon veya kalp/böbrek hastalığında belirgindir.',
    clinicalRisk: '1–4 hafta içinde yavaş gelişen serum lityum artışı ve kronik lityum intoksikasyonu.',
    management: 'Otomatik yarı doz indirimi yerine, kombinasyon başlangıcında veya doz artışında 5–7 gün içinde ve sonraki haftalarda serum lityum, kreatinin ve elektrolit takibi yapılır; klinik/laboratuvar bulgulara göre doz ayarlanır. Alternatif antihipertansifler klinik uygunluğa göre değerlendirilir.',
    evidenceSource: 'DailyMed Lithium PI · BNF'
  },
  {
    drugA: 'Lityum',
    drugB: 'Tiyazid ve Benzeri Diüretikler (Hidroklorotiyazid, İndapamid, Klortalidon)',
    severity: 'major',
    clinicalCategory: 'avoid_recommended',
    title: 'Belirgin Lityum Retansiyonu — Yüksek Toksisite Riski (Yakın İzlemle Yönetilir)',
    mechanism: 'Distal tübül sodyum atılımına bağlı volüm kontraksiyonu, proksimal tübülde kompansatuvar sodyum ve lityum geri emilimini belirgin artırır.',
    clinicalRisk: 'Serum lityum düzeyinde hızlı artış ve klinik toksisite. Mutlak resmi kontrendikasyondan ziyade rutin olarak kaçınılması önerilen yüksek riskli bir kombinasyondur.',
    management: 'Mümkünse tiyazid dışı seçenekler tercih edilir. Birlikte kullanımı zorunlu ise lityum dozunda bireyselleştirilmiş azaltım, sık serum lityum ve elektrolit (Na, K) takibi ve hasta hidrasyon eğitimi şarttır.',
    evidenceSource: 'FDA Lithium Prescribing Information · Maudsley Guidelines'
  },
  {
    drugA: 'Klozapin',
    drugB: 'Fluvoksamin',
    severity: 'major',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Güçlü CYP1A2 İnhibisyonu — Klozapin Düzeyinde Belirgin Artış',
    mechanism: 'Fluvoksamin çok güçlü bir CYP1A2 (ve CYP2C19) inhibitörüdür; klozapin klirensini belirgin şekilde azaltır ve plazma konsantrasyonunu katlayabilir.',
    clinicalRisk: 'Şiddetli sedasyon, nöbet, ortostatik hipotansiyon, paralitik ileus, aritmi ve miyokardit/toksisite riskinde artış.',
    management: 'Rutin pratikte birlikte kullanımdan kaçınılması önerilir; ancak her ülkede/ürün bilgisinde evrensel mutlak kontrendikasyon değildir. Güncel DailyMed klozapin ürün bilgisine göre güçlü CYP1A2 inhibitörleri ile birlikte kullanım gerekiyorsa klozapin dozu genellikle yaklaşık 1/3\'üne azaltılmalı, fluvoksamin kesildiğinde kademeli yeniden artırılmalı ve sık TDM + uzman gözetimi uygulanmalıdır.',
    evidenceSource: 'DailyMed Clozapine Prescribing Information (CYP1A2 Inhibitors) · AGNP TDM Consensus'
  },
  {
    drugA: 'Klozapin',
    drugB: 'Karbamazepin',
    severity: 'contraindicated',
    clinicalCategory: 'official_contraindication',
    title: 'Aditif Kemik İliği Baskılanması & Agranülositoz + Enzim İndüksiyonu',
    mechanism: 'Her iki ajan da nötropeni/agranülositoz riski taşır (aditif hematolojik risk); ayrıca karbamazepin CYP3A4/CYP1A2 indüksiyonuyla klozapin düzeyini düşürür.',
    clinicalRisk: 'Şiddetli agranülositoz, nötropenik sepsis ve klozapin düzeyinde öngörülemeyen düşüş.',
    management: 'Birlikte kullanımı KONTRENDİKEDİR. Alternatif duygudurum dengeleyici seçimi hastaya göre yapılır; valproat (klozapinle birlikte erken miyokardit/hematolojik risk açısından dikkat gerektirir) veya lityum (renal/tiroid/nörotoksisite izlemi gerekir) koşulsuz güvenli değildir ve ayrı monitörizasyon ister.',
    evidenceSource: 'DailyMed / KÜB Clozapine PI · Maudsley Prescribing Guidelines'
  },
  {
    drugA: 'Valproat (Sodyum Valproat / Divalproeks)',
    drugB: 'Lamotrijin',
    severity: 'major',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'UGT1A4 İnhibisyonu ve Ciddi Deri Reaksiyonu (SJS/TEN) Riski',
    mechanism: 'Valproat, lamotrijinin hepatik glukuronidasyonunu inhibe ederek yarı ömrünü yaklaşık iki katına çıkarır ve plazma düzeyini belirgin artırır.',
    clinicalRisk: 'Yaşamı tehdit eden Stevens-Johnson sendromu (SJS), toksik epidermal nekroliz (TEN) ve DRESS riski.',
    management: 'Birlikte kullanımda lamotrijin mutlaka valproata özel resmi KÜB/FDA başlangıç ve titrasyon şemasına (ör. 1–2. hafta gün aşırı 25 mg, 3–4. hafta günde 25 mg vb.) göre uygulanmalıdır; hedef idame dozu tek başına veya eşlik eden enzim indükleyicilere ve endikasyona göre ürün bilgisinden doğrulanır.',
    evidenceSource: 'FDA / EMA Lamotrigine PI (Adjunctive with Valproate)'
  },
  {
    drugA: 'Paroksetin / Fluoksetin',
    drugB: 'Tamoksifen',
    severity: 'major',
    clinicalCategory: 'variable_clinical_significance',
    title: 'CYP2D6 İnhibisyonu: Endoksifen Düzeyinde Azalma (Değişken Klinik Nüks Kanıtları)',
    mechanism: 'Tamoksifenin aktif metaboliti endoksifene dönüşümünde CYP2D6 kilit rol oynar; güçlü CYP2D6 inhibitörleri (paroksetin, fluoksetin, bupropion) plazma endoksifen düzeyini belirgin azaltır.',
    clinicalRisk: 'Biyokimyasal olarak endoksifen azalması güçlü biçimde gösterilmişse de, bunun meme kanseri nüksü ve mortalite üzerindeki klinik sonuçlarına dair gözlemsel çalışmalar çelişkili/heterojen sonuçlar bildirmiştir.',
    management: 'Önleyici yaklaşım olarak tamoksifen kullanan hastalarda güçlü CYP2D6 inhibitörlerinden (paroksetin, fluoksetin, bupropion) kaçınılması tercih edilir; CYP2D6 inhibisyonu zayıf alternatifler (venlafaksin, essitalopram, sitalopram veya klinik değerlendirmeye göre sertralin) onkoloji/psikiyatri eşgüdümüyle değerlendirilir.',
    evidenceSource: 'CPIC Guideline for CYP2D6 and Tamoxifen (2018) · FDA Tamoxifen PI'
  },
  {
    drugA: 'Karbamazepin',
    drugB: 'Kombine Oral Kontraseptifler',
    severity: 'major',
    clinicalCategory: 'avoid_recommended',
    title: 'Kontraseptif Başarısızlık Riski (Güçlü CYP3A4 İndüksiyonu)',
    mechanism: 'Karbamazepin güçlü CYP3A4 indüksiyonu ile östrojen ve progestin metabolizmasını hızlandırarak kontraseptif serum düzeylerini düşürür.',
    clinicalRisk: 'İstenmeyen gebelik ve teratojenik maruziyet riski.',
    management: 'Kombine hormonal kontraseptifler tek başına güvenilir kabul edilmez. Bakırlı veya levonorgestrelli rahim içi araç (RİA) ya da alternatif güvenilir korunma yöntemleri önerilir.',
    evidenceSource: 'WHO Medical Eligibility Criteria for Contraceptive Use · Carbamazepine KÜB'
  },
  {
    drugA: 'Benzodiazepinler (Diazepam, Alprazolam, Lorazepam, Klonazepam)',
    drugB: 'Opioid Analjezikler / OUD İlaçları (Morfin, Fentanil, Tramadol, Metadon, Buprenorfin)',
    severity: 'major',
    clinicalCategory: 'avoid_recommended',
    title: 'Solunum Depresyonu & Aşırı Doz Riski (FDA Boxed Warning & OUD İstisnası)',
    mechanism: 'GABA-A ve mü-opioid reseptörleri üzerinden santral solunum dürtüsünün sinerjistik baskılanması.',
    clinicalRisk: 'Derin sedasyon, hipoksi, hiperkapnik koma ve ölümcül solunum arresti.',
    management: 'Ağrı yönetiminde rutin eşzamanlı reçeteden kaçınılmalıdır. KRİTİK FDA UYARISI: Opioid kullanım bozukluğu (OUD) tedavisindeki metadon veya buprenorfin, hasta yalnızca benzodiazepin kullanıyor diye otomatik olarak kesilmemeli veya esirgenmemelidir; tedavi edilmeyen OUD\'un mortalite riski daha yüksektir. Bakım koordinasyonu ve nalokson eğitimi sağlanır.',
    evidenceSource: 'FDA Drug Safety Communication (2017 OUD/BZD Guidance) & Boxed Warning (2016)'
  },
  {
    drugA: 'Sitalopram / Essitalopram / Haloperidol / Ketiapin',
    drugB: 'Diğer QTc Uzatan İlaçlar (Amiodaron, Sotalol, Metadon, Florokinolonlar, Makrolidler)',
    severity: 'major',
    clinicalCategory: 'avoid_recommended',
    title: 'Aditif QTc Uzaması ve Torsades de Pointes (TdP) Riski',
    mechanism: 'Miyokardiyal hERG (IKr) potasyum kanallarının eşzamanlı blokajı ile ventriküler repolarizasyon gecikmesi.',
    clinicalRisk: 'Mutlak QTc > 500 ms veya bazale göre ΔQTc >= 60 ms artışı, Torsades de Pointes ve aritmik senkop.',
    management: 'Bilinen konjenital uzun QT veya bilinen yüksek riskli Sınıf IA/III antiaritmiklerle kombinasyonlardan ürün bilgisine göre kaçınılmalıdır. Gereklilik halinde bazal/seri EKG, serum K+ (>4.0 mEq/L) ve Mg2+ (>2.0 mg/dL) izlemi yapılır.',
    evidenceSource: 'CredibleMeds QT Drug Lists · AHA/ACC Scientific Statement'
  },
  {
    drugA: 'SSRI / SNRI Antidepresanlar',
    drugB: 'NSAİİ / Aspirin / Antikoagülanlar',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Üst GİS ve Sistemik Kanama Riskinde Artış',
    mechanism: 'Trombosit SERT inhibisyonu ile trombosit içi serotonin deposunun azalması ve NSAİİ/antikoagülan etkisiyle hemostaz bozukluğunun birleşmesi.',
    clinicalRisk: 'Kanama riski sabit bir kat sayı olmayıp hastanın yaşına (>65), geçirilmiş GİS ülser/kanama öyküsüne, eş zamanlı antikoagülan/kortikosteroid kullanımına göre değişir.',
    management: 'Risk faktörü taşıyan hastalarda mümkünse NSAİİ dışı analjezik tercih edilir; birlikte kullanım gerekiyorsa gastroproteksiyon (PPI: ör. pantoprazol — sitalopram/essitalopram ile CYP2C19 etkileşimi düşük olan ajan) ve kanama takibi değerlendirilir.',
    evidenceSource: 'Cochrane / Observational GI Bleeding Reviews · Maudsley'
  },
  {
    drugA: 'Klozapin',
    drugB: 'Siprofloksasin',
    severity: 'contraindicated',
    clinicalCategory: 'avoid_recommended',
    title: 'Klozapin Toksisitesi Riski (Güçlü CYP1A2 İnhibisyonu)',
    mechanism: 'Siprofloksasin güçlü CYP1A2 inhibisyonu ile klozapin plazma düzeyini belirgin şekilde artırır.',
    clinicalRisk: 'Şiddetli sedasyon, nöbet, ortostatik hipotansiyon ve kardiyotoksisite.',
    management: 'Mümkün olduğunda CYP1A2\'yi inhibe etmeyen alternatif antibiyotik seçilmelidir. Zorunlu kullanımda DailyMed güçlü CYP1A2 inhibitörü doz azaltımı (~1/3 doz) ve sık TDM uygulanır.',
    evidenceSource: 'DailyMed Clozapine PI · Maudsley Guidelines'
  },
  {
    drugA: 'SSRI / SNRI',
    drugB: 'Tramadol',
    severity: 'major',
    clinicalCategory: 'avoid_recommended',
    title: 'Serotonin Toksisitesi ve Nöbet Eşiği Düşüşü (+ CYP2D6 Etkileşimi)',
    mechanism: 'Tramadol zayıf serotonin-noradrenalin geri alım inhibisyonu ve mü-opioid etkisi gösterir; SSRI/SNRI ile serotonerjik yükü artırır. Ayrıca fluoksetin/paroksetin CYP2D6\'yı bloke ederek tramadolün aktif analjezik metaboliti M1 oluşumunu azaltır.',
    clinicalRisk: 'Serotonin sendromu (klonus, ajitasyon, hipertermi), nöbet eşiği düşüşü ve güçlü CYP2D6 inhibitörleriyle analjezik etkinlik kaybı.',
    management: 'Birlikte kullanımdan kaçınılması önerilir; serotonerjik olmayan analjezik alternatifler değerlendirilir.',
    evidenceSource: 'FDA Tramadol Prescribing Information · CPIC CYP2D6 Opioid Guideline'
  },
  {
    drugA: 'Haloperidol / Antipsikotikler',
    drugB: 'Metoklopramid (Metpamid)',
    severity: 'major',
    clinicalCategory: 'avoid_recommended',
    title: 'Aditif D2 Antagonizması — Şiddetli EPS ve Tardif Diskinezi Riski',
    mechanism: 'Santral kan-beyin bariyerini geçen metoklopramid ile antipsikotiklerin nigrostriatal D2 blokajının birleşmesi.',
    clinicalRisk: 'Akut distoni (okülojirik kriz, laringeal distoni), şiddetli akatizi, parkinsonizm, NMS ve tardif diskinezi.',
    management: 'Antipsikotik alan hastalarda antiemetik olarak santral D2 blokajı yapmayan alternatifler tercih edilir (ondansetron seçilirse QTc aditif yükü kontrol edilir).',
    evidenceSource: 'FDA Metoclopramide Boxed Warning · BNF'
  },
  {
    drugA: 'Karbamazepin',
    drugB: 'Valproat (Sodyum Valproat)',
    severity: 'major',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Karbamazepin-10,11-Epoksit Birikimi ve Valproat Düzeyinde Düşüş',
    mechanism: 'Valproat toksik epoksit metabolitinin yıkımını inhibe ederken karbamazepin valproat klirensini indükler.',
    clinicalRisk: 'Toplam karbamazepin düzeyi normal görünse bile serbest fraksiyon ve epoksit metabolitine bağlı diplopi, ataksi, sedasyon veya hiperamonyemi riski artabilir.',
    management: 'Klinik toksisite bulguları ve mümkünse epoksit/serbest düzey izlenir; dozlar klinik yanıt ve yan etkilere göre ayarlanır.',
    evidenceSource: 'ILAE / Clinical Pharmacokinetics · DailyMed'
  },
  {
    drugA: 'Fluoksetin / Paroksetin / Bupropion',
    drugB: 'Risperidon / Aripiprazol',
    severity: 'major',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Güçlü CYP2D6 İnhibisyonu: Antipsikotik Plazma Düzeyinde Artış',
    mechanism: 'CYP2D6 inhibisyonu risperidon ve aripiprazol klirensini belirgin şekilde azaltır.',
    clinicalRisk: 'Artmış EPS, akatizi, sedasyon ve hiperprolaktinemi (risperidon).',
    management: 'Ürün bilgilerine göre güçlü CYP2D6 inhibitörleri ile birlikte kullanıldığında aripiprazol dozu genellikle yarıya indirilir; risperidon dozu düşük tutulup EPS/prolaktin izlenir.',
    evidenceSource: 'DailyMed Aripiprazole & Risperidone Prescribing Information'
  }
];

export const CYP_ENZYMES_DATA: CypEnzymeProfile[] = [
  {
    enzyme: 'CYP1A2',
    substrates: ['Klozapin', 'Olanzapin', 'Duloksetin', 'Fluvoksamin', 'Teofilin', 'Kafein', 'Mirtazapin (kısmen)'],
    inhibitorsStrong: ['Fluvoksamin', 'Siprofloksasin'],
    inhibitorsModerate: ['Kombine Oral Kontraseptifler', 'Simetidin'],
    inducers: ['Tütün dumanındaki polisiklik aromatik hidrokarbonlar (nikotin değil yanma ürünleri)', 'Karbamazepin', 'Omeprazol (değişken)'],
    clinicalNote: 'Sigara dumanı CYP1A2\'yi indükleyerek klozapin ve olanzapin klirensini artırır. Hasta sigarayı aniden bıraktığında (veya yatışta sigarasız ortama geçtiğinde) klirens hızla düşer ve klozapin toksisitesi gelişebilir; TDM ile doz azaltımı gerekir.'
  },
  {
    enzyme: 'CYP2D6',
    substrates: ['Risperidon', 'Aripiprazol', 'Venlafaksin', 'Duloksetin', 'Vortioksetin', 'Haloperidol (kısmen)', 'Klomipramin', 'Tamoksifen (ön-ilaç)', 'Kodein / Tramadol (ön-ilaç)'],
    inhibitorsStrong: ['Fluoksetin', 'Paroksetin', 'Bupropion', 'Kinidin'],
    inhibitorsModerate: ['Duloksetin', 'Sertralin (yüksek dozda değişken)', 'Terbinafin'],
    inducers: ['Klasik ilaçlarla klinik açıdan anlamlı indüksiyona dirençlidir (genetik polimorfizm esas belirleyicidir)'],
    clinicalNote: 'Toplumda yavaş/ultra-hızlı metabolize edici polimorfizmler yaygındır. Güçlü CYP2D6 inhibitörleri fenokopi yaratarak aripiprazol/risperidon/vortioksetin/TSA düzeylerini artırırken, kodein ve tamoksifen gibi ön-ilaçların aktivasyonunu azaltır.'
  },
  {
    enzyme: 'CYP3A4',
    substrates: ['Ketiapin', 'Aripiprazol', 'Lurasidon', 'Alprazolam', 'Diazepam', 'Zolpidem', 'Sertralin (kısmen)', 'Klozapin (kısmen)'],
    inhibitorsStrong: ['Ketokonazol / İtrakonazol', 'Klaritromisin', 'Ritonavir', 'Greyfurt suyu (yüksek miktarda intestinal CYP3A4)'],
    inhibitorsModerate: ['Diltiazem', 'Verapamil', 'Eritromisin', 'Flukonazol'],
    inducers: ['Karbamazepin', 'Fenitoin', 'Rifampisin', 'St. John\'s Wort (Sarı Kantaron)'],
    clinicalNote: 'Güçlü CYP3A4 indükleyicileri ketiapin ve lurasidon düzeylerini anlamlı ölçüde düşürürken, güçlü CYP3A4 inhibitörleri lurasidon ve ketiapin maruziyetini aşırı yükseltebilir (ürün bilgisi kısıtlamaları geçerlidir).'
  },
  {
    enzyme: 'CYP2C19',
    substrates: ['Essitalopram', 'Sitalopram', 'Sertralin', 'Diazepam', 'Klomipramin', 'Moklobemid'],
    inhibitorsStrong: ['Fluvoksamin', 'Tiklopidin'],
    inhibitorsModerate: ['Omeprazol / Esomeprazol', 'Fluoksetin'],
    inducers: ['Rifampisin', 'Karbamazepin'],
    clinicalNote: 'CYP2C19 yavaş metabolize edicilerde veya omeprazol/fluvoksamin ile birlikte kullanımda sitalopram/essitalopram maruziyeti artar; FDA/EMA maksimum doz sınırları (örn. sitalopram 20 mg, essitalopram 10 mg) göz önünde bulundurulmalıdır.'
  }
];
