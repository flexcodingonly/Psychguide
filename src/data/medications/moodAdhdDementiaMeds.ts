import { Medication } from '../../types';

export const MOOD_ADHD_DEMENTIA_MEDS: Medication[] = [
  {
    id: 'carbamazepine',
    genericName: 'Karbamazepin',
    brandNamesTR: ['Tegretol', 'Karazepin', 'Temporol'],
    drugClass: 'Duygudurum Dengeleyici',
    indications: ['Bipolar I Bozukluk (akut mani ve karma dönem — uzatılmış salımlı formülasyonlar / sürdürüm 2. sıra)', 'Epilepsi', 'Trigeminal Nevralji'],
    startingDose: '200 mg akşam veya 2x100–200 mg',
    targetDose: '400–1200 mg/gün (Hedef kan düzeyi genellikle 4–12 mcg/mL)',
    maxDose: '1600 mg/gün (nadir; oto-indüksiyona bağlı plazma düzeyi 2–4. haftada düşer!)',
    halfLife: 'Başlangıçta 25–65 saat; OTO-İNDÜKSİYON sonrası kronikte 12–17 saat!',
    metabolismEnzymes: ['GÜÇLÜ CYP3A4, CYP2C9, CYP1A2 ve UGT İNDÜKLEYİCİSİ!'],
    receptorProfile: [
      { target: 'Voltaj Kapılı Sodyum Kanalı Blokajı', affinity: 'Yüksek', clinicalEffect: 'Yüksek frekanslı nöronal deşarjı stabilize eder; glutamat salınımını azaltır' }
    ],
    commonSideEffects: ['Baş dönmesi, diplopi, ataksi', 'HİPONATREMİ (SIADH — yaşlılarda sık!)', 'Lökopeni / hafif transaminaz artışı', 'Bulantı, sedasyon'],
    blackBoxWarnings: [
      'CİDDİ DERMATOLOJİK REAKSİYONLAR (SJS / TEN): Özellikle Asya kökenlilerde HLA-B*1502 taşıyıcılığında ölümcül Stevens-Johnson Sendromu; ayrıca tüm etnik gruplarda HLA-A*3101 ile DRESS riski!',
      'APLASTİK ANEMİ VE AGRANÜLOSİTOZ (nadir ama ölümcül — tam kan sayımı izlemi şart).'
    ],
    monitoringLabs: ['Başlangıç ve düzenli: Hemogram (CBC), Karaciğer enzimleri, Serum Sodyum (Na+), gerektiğinde kan ilaç düzeyi ve HLA-B*1502 (riskli popülasyon).'],
    pregnancyLactation: 'Nöral tüp defekti (spina bifida ~%1), kraniyofasiyal defekt ve gelişimsel gecikme açısından TERATOJENDİR! Doğurganlık çağındaki kadınlarda yüksek riskli olup oral kontraseptifleri CYP3A4 indüksiyonuyla ETKİSİZLEŞTİRİR!',
    clinicalPearls: [
      'OTOINDUKSİYON TUZAĞI: Karbamazepin kendi metabolizmasını 3–4 hafta içinde hızlandırır, bu yüzden başlangıçta yeterli olan doz 1 ay sonra düşüp maninin tekrarlamasına yol açabilir.',
      'KLOZAPİNLE EŞZAMANLI KULLANIM KESİNLİKLE KONTRENDİKEDİR (kombine agranülositoz + klozapin düzeyini %50 düşürme riski)!'
    ],
    formulationsTR: 'Türkiye’de tablet, CR (kontrollü salım) tablet ve oral süspansiyon formları mevcuttur.',
    regulatoryNotes: 'Güçlü CYP3A4 indüksiyonu nedeniyle oral kontraseptifler, varfarin, DOAC’lar, lamotrijin, aripiprazol, ketiapin ve lurasidon düzeylerini dramatik düşürür.',
    references: ['FDA DailyMed: Equetro / Tegretol', 'CANMAT/ISBD Bipolar Guidelines', 'TR KÜB: Tegretol']
  },
  {
    id: 'oxcarbazepine',
    genericName: 'Okskarbazepin',
    brandNamesTR: ['Trileptal'],
    drugClass: 'Duygudurum Dengeleyici',
    indications: ['Parsiyel Epilepsi (onaylı)', 'Bipolar Bozukluk (off-label — kanıt düzeyi lityum/valproat/karbamazepinden daha sınırlıdır!)'],
    startingDose: '150–300 mg günde 2 kez (bölünmüş dozda)',
    targetDose: '600–1200 mg/gün',
    maxDose: '2400 mg/gün',
    halfLife: 'Ana aktif metabolit MHD (10-monohidroksi türevi) 8–10 saat',
    metabolismEnzymes: ['Karaciğer sitozolik redüksiyon + UGT (CYP450 indüksiyonu karbamazepinden ÇOK daha zayıftır; yalnızca yüksek dozda >900 mg CYP3A4 indükleyebilir)'],
    receptorProfile: [
      { target: 'Voltaj Kapılı Sodyum Kanalı İnhibisyonu (MHD üzerinden)', affinity: 'Yüksek', clinicalEffect: 'Nöronal membran stabilizasyonu; oto-indüksiyon yapmaz' }
    ],
    commonSideEffects: ['CİDDİ HİPONATREMİ (karbamazepinden BİLE daha sıktır!)', 'Baş dönmesi, somnolans', 'Diplopi, ataksi', 'Çapraz aşırı duyarlılık (~%25–30 karbamazepin alerjisi olanlarda döküntü!)'],
    monitoringLabs: ['Serum Sodyum (özellikle ilk 3 ay ve SSRI/diüretik kullanan yaşlılarda!), başlangıç böbrek fonksiyonu (MHD böbrekten atılır).'],
    pregnancyLactation: 'Oral kontraseptiflerin (etinilestradiol/levonorgestrel) etkinliğini hâlâ azaltabilir! Gebelik verileri karbamazepine göre daha az olsa da risk-yarar tartılır.',
    clinicalPearls: [
      'Bipolar bozuklukta karbamazepinle aynı etkinlikte olduğu varsayımı YANLIŞTIR; büyük ölçekli kanıtları lityum/valproat/karbamazepine kıyasla zayıftır ve psikiyatride endikasyon dışıdır.',
      'SSRI ile birlikte kullanıldığında SIADH kaynaklı derin hiponatremi (Na+ <125 mEq/L) riski belirgin artar.'
    ],
    formulationsTR: 'Türkiye’de film tablet ve oral süspansiyon formları ruhsatlıdır.',
    regulatoryNotes: 'Bipolar bozukluk ve duygudurum stabilizasyonu FDA/EMA/TİTCK’te resmi onaylı DEĞİLDİR (off-label).',
    offLabelNotes: ['Karbamazepine göre daha az CYP etkileşimi istendiğinde seçilmiş bipolar olgularında 2./3. sıra off-label'],
    references: ['FDA DailyMed: Trileptal', 'CANMAT/ISBD Bipolar Guidelines', 'TR KÜB: Trileptal']
  },
  {
    id: 'atomoxetine',
    genericName: 'Atomoksetin',
    brandNamesTR: ['Strattera', 'Atominex', 'Atomoksetin jenerikleri'],
    drugClass: 'DEHB İlacı',
    indications: ['Dikkat Eksikliği ve Hiperaktivite Bozukluğu — Çocuk (≥6 yaş), Ergen ve Erişkin (Non-stimülan 1./2. sıra)'],
    startingDose: 'Erişkin/≥70 kg: 40 mg/gün (≥3 gün–1 hafta); <70 kg çocuk: 0.5 mg/kg/gün',
    targetDose: 'Erişkin: 80 mg/gün; Çocuk: ~1.2 mg/kg/gün (etki 4–8 haftada tam oturur!)',
    maxDose: '100 mg/gün (veya 1.4 mg/kg/gün hangisi düşükse; CYP2D6 inhibitörleriyle maks yarılanır)',
    halfLife: '5 saat (CYP2D6 yavaş metabolize edicilerde ~21 saat!)',
    metabolismEnzymes: ['CYP2D6 (DİKKAT: Fluoksetin, paroksetin, bupropion atomoksetin düzeyini 3–5 kat yükseltir!)'],
    receptorProfile: [
      { target: 'NET (Noradrenalin Geri Alım Pompası) Seçici İnhibitörü', affinity: 'Son Derece Yüksek', clinicalEffect: 'Prefrontal kortekste hem noradrenalin hem dolaylı dopamin artışı; striatal ödül merkezini uyarmadığı için KÖTÜYE KULLANIM RİSKİ YOKTUR' }
    ],
    commonSideEffects: ['İştahsızlık ve bulantı (yemekle alınması azaltır)', 'Ağız kuruluğu', 'İdrar yapmada zorluk / cinsel yan etkiler (erkeklerde)', 'Hafif nabız ve tansiyon artışı', 'Uykusuzluk veya yorgunluk'],
    blackBoxWarnings: ['ÇOCUK VE ERGENLERDE İNTİHAR DÜŞÜNCESİ ARTIŞI (%0.4 vs %0 plasebo — FDA Kutu Uyarısı); başlangıç ve doz artışında yakın izlem şart!'],
    monitoringLabs: ['Başlangıç ve düzenli nabız, kan basıncı, çocuklarda boy/kilo eğrisi, nadir hepatotoksisite belirtileri (sarılık, koyu idrar -> DERHAL kesilir!) ve CYP2D6 ilaç etkileşimleri.'],
    pregnancyLactation: 'Gebelikte güvenlilik verisi sınırlıdır; klinik zorunlulukta yarar-risk değerlendirilir.',
    clinicalPearls: [
      'Stimülanlardan farklı olarak aynı gün etki ETMEZ; tam klinik yanıt için 4–6 (bazen 8–12) hafta düzenli günlük kullanım gerekir ve etkisi 24 saat kesintisizdir.',
      'Aktif madde bağımlılığı, belirgin tik bozukluğu veya şiddetli kaygısı olan DEHB hastalarında stimülanlara güçlü non-stimülan alternatiftir; Türkiye’de normal (beyaz) reçete ile erişilebilir olması pratikte büyük kolaylık sağlar (SGK SUT yaş/rapor kuralları kontrol edilmelidir).'
    ],
    formulationsTR: 'Türkiye’de çoklu miligram kapsül formları mevcuttur.',
    regulatoryNotes: 'Non-stimülan olması nedeniyle kırmızı reçeteye tabi değildir; SGK geri ödeme koşulları yaş grubuna göre SUT üzerinden doğrulanmalıdır.',
    references: ['FDA DailyMed: Strattera', 'NICE NG87 ADHD', 'TR KÜB: Strattera']
  },
  {
    id: 'lisdexamfetamine',
    genericName: 'Lisdeksamfetamin Dimesilat',
    brandNamesTR: ['Elvanse / Vyvanse (Türkiye’de aktif ruhsatlı ticari bulunurluğu TİTCK listesi üzerinden mutlaka doğrulanmalıdır)'],
    drugClass: 'DEHB İlacı',
    indications: ['Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB — 6 yaş+ ve erişkin)', 'Orta-Şiddetli Tıkınırcasına Yeme Bozukluğu (TYB — FDA onaylı)'],
    startingDose: '20–30 mg sabahları günde tek doz',
    targetDose: '30–50 mg/gün',
    maxDose: '70 mg/gün',
    halfLife: 'Ön-ilaç <1 saat (eritrositlerde L-lizin + D-amfetamine dönüşür); D-amfetamin t½ ~10–12 saat; klinik etki 12–14 saat',
    metabolismEnzymes: ['Eritrosit hidrolizi (CYP450’den etkilenmez!) -> aktif d-amfetamin (CYP2D6 ve renal pH bağımlı atılım)'],
    receptorProfile: [
      { target: 'DAT / NET Geri Alım İnhibisyonu & VMAT2 Etkileşimi (d-Amfetamin üzerinden)', affinity: 'Çok Yüksek', clinicalEffect: 'Yavaş salınan uzun süreli presinaptik dopamin ve noradrenalin artışı' }
    ],
    commonSideEffects: ['İştah baskılanması ve kilo kaybı', 'İnsomni', 'Ağız kuruluğu', 'Nabız/tansiyon artışı ve anksiyete', 'Akşam etki bitiminde hafif rebound'],
    blackBoxWarnings: ['YÜKSEK KÖTÜYE KULLANIM VE BAĞIMLILIK POTANSİYELİ (Kontrollü Stimülan); kardiyak yapısal anomalisi olanlarda ani ölüm riski!'],
    monitoringLabs: ['Başlangıçta kardiyak öykü/EKG (şüphe varsa), her vizitte TA/nabız, çocuklarda büyüme eğrisi ve psikoz/mani taraması.'],
    pregnancyLactation: 'Gebelikte fetüste büyüme kısıtlılığı/preterm riski açısından risk-yarar tartılır; emzirmede amfetamin süte geçer (genellikle kaçınılır).',
    clinicalPearls: [
      'Bir ön-ilaç (prodrug) olduğu için burundan çekilerek veya enjekte edilerek hızlı pik öfori üretmesi zordur; bu özelliği kötüye kullanım profilini klasik hızlı salımlı amfetaminlere göre azaltır.',
      'Metilfenidata yanıt vermeyen DEHB’de kılavuzlar (NICE/CADDRA) amfetamin türevine (lisdeksamfetamin) geçişi önerir; ancak Türkiye’de ruhsat/erişim kısıtlılığı nedeniyle erişilebilirlik TİTCK yurtdışı/güncel listesinden kontrol edilmelidir!'
    ],
    formulationsTR: 'Türkiye ticari piyasasında standart yaygın erişim yoktur; yurtdışı ilaç listesi veya güncel TİTCK onay durumu kontrol edilmelidir.',
    regulatoryNotes: 'FDA ve EMA/UK (NICE) tarafından DEHB 1./2. basamak onaylı; ABD FDA erişkin Tıkınırcasına Yeme Bozukluğu onaylı.',
    references: ['FDA DailyMed: Vyvanse', 'NICE NG87', 'APA Eating Disorders Guideline (2023)']
  },
  {
    id: 'guanfacine',
    genericName: 'Guanfasin (Uzatılmış Salımlı — XR)',
    brandNamesTR: ['Intuniv (Türkiye piyasasındaki aktif ticari bulunurluğu ve ruhsat durumu TİTCK üzerinden doğrulanmalıdır)'],
    drugClass: 'DEHB İlacı',
    indications: ['6–17 yaş DEHB (monoterapi veya stimülana ekleme — FDA/EMA onaylı)', 'Tourette / Tik Bozukluğu (AAN kılavuzu 1. sıra)', 'Erişkin DEHB (off-label)'],
    startingDose: '1 mg/gün (ezilmeden/çiğnenmeden tam yutulur, yüksek yağlı öğünle verilmez!)',
    targetDose: '0.05–0.12 mg/kg/gün (genellikle 2–4 mg/gün)',
    maxDose: '4–7 mg/gün (yaş ve kiloya göre; hızlı salımlı formlarla miligram eşdeğer DEĞİLDİR!)',
    halfLife: '17 saat (XR formülasyon)',
    metabolismEnzymes: ['CYP3A4 (güçlü CYP3A4 inhibitörleri dozu %50 düşürmeyi, indükleyiciler artırmayı gerektirir)'],
    receptorProfile: [
      { target: 'Postsinaptik Alfa-2A Adrenerjik Reseptör Seçici Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Prefrontal korteks HCN kanallarını kapatarak çalışma belleği, dürtü kontrolü ve hiperaktivite/tik kontrolünü artırır' }
    ],
    commonSideEffects: ['Somnolans ve yorgunluk (en sık, özellikle ilk 2 haftada)', 'HİPOTANSİYON ve BRADİKARDİ', 'Baş ağrısı / karın ağrısı', 'ANİ KESMEDE REBOUND HİPERTANSİYON!'],
    monitoringLabs: ['Başlangıçta ve her doz artışında nabız ve ortostatik tansiyon; keserken kademeli azaltma (en fazla her 3–7 günde 1 mg düşüm!).'],
    pregnancyLactation: 'Gebelik ve emzirme verisi çok kısıtlıdır; zorunlu olmadıkça kullanılmaz.',
    clinicalPearls: [
      'Klonidine kıyasla alfa-2A reseptörüne çok daha seçicidir; bu nedenle sedasyon ve hipotansiyon riski klonidinden görece daha azdır.',
      'Asla yüksek yağlı bir kahvaltıyla alınmamalıdır (emilim pikini %75 artırıp bayılmaya yol açabilir).'
    ],
    formulationsTR: 'Türkiye’de aktif ticari bulunurluğu TİTCK onay/ithalat durumu üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'EMA & FDA (6–17 yaş DEHB) onaylı; AAN Tourette/Tik kılavuzunda 1. basamak alfa-2 agonisti; erişkin DEHB off-label.',
    offLabelNotes: ['Tourette / Tik Bozuklukları', 'Travma/DEHB ilişkili emosyonel disregülasyon ve erişkin DEHB'],
    references: ['FDA DailyMed: Intuniv', 'AAN Tourette Syndrome Guideline (2019)', 'NICE NG87']
  },
  {
    id: 'clonidine',
    genericName: 'Klonidin (Oral / Uzatılmış Salımlı)',
    brandNamesTR: ['Catapres / Kapvay (Türkiye’de aktif bulunurluğu TİTCK üzerinden teyit edilmelidir)'],
    drugClass: 'DEHB İlacı',
    indications: ['DEHB (6–17 yaş XR form — FDA onaylı)', 'Tourette / Tik Bozuklukları (AAN 1. sıra)', 'Opioid Yoksunluğu otonomik belirtileri (off-label)', 'Hipertansiyon'],
    startingDose: '0.05–0.1 mg gece (veya DEHB XR: 0.1 mg gece; yavaş titre edilir)',
    targetDose: '0.1–0.4 mg/gün (2 bölünmüş dozda)',
    maxDose: '0.4 mg/gün (DEHB XR için)',
    halfLife: '12–16 saat (böbrek yetmezliğinde uzar)',
    metabolismEnzymes: ['~%50 karaciğer, ~%50 böbrekten değişmeden atılım (CYP2D6 minör katkı)'],
    receptorProfile: [
      { target: 'Alfa-2 (2A, 2B, 2C) ve İmidazolin Reseptör Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Santral sempatik çıkışı baskılar (locus coeruleus); sedasyon, bradikardi ve tik/hiperaktivite azalması' }
    ],
    commonSideEffects: ['BELİRGİN SEDASYON / yorgunluk', 'HİPOTANSİYON, ortostatik baş dönmesi ve bradikardi', 'Ağız kuruluğu ve kabızlık', 'ANİ KESİLİRSE ŞİDDETLİ REBOUND HİPERTANSİF KRİZ!'],
    monitoringLabs: ['Her doz değişikliğinde kan basıncı, nabız, EKG (PR/AV blok riski olanlarda beta-blokörlerle kombinasyonda aşırı bradikardi!).'],
    pregnancyLactation: 'Gebelikte plasentadan geçer ve yenidoğanda geçici hipertansiyon/hipotoni bildirilmiştir; emzirmede süte geçer (prolaktini düşürebilir ve bebekte sedasyon yapabilir).',
    clinicalPearls: [
      'ASLA ANİ KESİLMEMELİDİR: Özellikle beta-blokör kullanan bir hastada klonidin aniden kesilirse karşılanmamış alfa-adrenerjik vazokonstriksiyon ile ölümcül hipertansif kriz tetiklenebilir!',
      'Opioid yoksunluğunda terleme, taşikardi ve piloereksiyon gibi otonomik fırtınayı yatıştırmada güçlü non-opioid destek ajandır.'
    ],
    formulationsTR: 'Türkiye piyasasında oral klonidinin ticari stok/ruhsat durumu sınırlı veya dönemlik olduğundan TİTCK listesinden kontrol edilmelidir.',
    regulatoryNotes: 'DEHB (XR), Hipertansiyon; opioid yoksunluğu, tik ve uyku başlangıç hiperarousal’ında yaygın off-label kullanım.',
    offLabelNotes: ['Opioid yoksunluğu semptomatik tedavisi', 'Stimülanlara bağlı DEHB uykusuzluğu ve çocuk/ergen tik bozukluğu'],
    references: ['FDA DailyMed: Kapvay / Catapres', 'AAN Tourette Guideline (2019)', 'ASAM Opioid Withdrawal Guideline']
  },
  {
    id: 'donepezil',
    genericName: 'Donepezil',
    brandNamesTR: ['Aricept', 'Doenza', 'Alzil', 'Donefix'],
    drugClass: 'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)',
    indications: ['Hafif, Orta ve Şiddetli Alzheimer Hastalığı Demansı', 'Lewy Cisimcikli Demans & Parkinson Demansı (uygun kılavuzlarda/off-label)'],
    startingDose: '5 mg günde 1 kez (genellikle akşam veya canlı rüya varsa sabah!) en az 4–6 hafta',
    targetDose: '10 mg günde 1 kez',
    maxDose: '10 mg/gün (FDA’da çok ağır evre için 23 mg formu olsa da belirgin yan etki artışı nedeniyle nadiren tercih edilir; TR’de genellikle 5–10 mg)',
    halfLife: '~70 saat (uzun yarı ömür — günde tek doz avantajı)',
    metabolismEnzymes: ['CYP2D6 ve CYP3A4 + glukuronidasyon'],
    receptorProfile: [
      { target: 'Reversibl Asetilkolinesteraz (AChE) İnhibitörü', affinity: 'Son Derece Yüksek', clinicalEffect: 'Sinaptik asetilkolini artırarak dikkat, bellek ve günlük işlevlerde semptomatik destek' }
    ],
    commonSideEffects: ['Bulantı, kusma, ishal (kolinerjik GI yan etkiler — ilk haftalarda geçici, yemekle alınması azaltır)', 'CANLI RÜYALAR / kabuslar ve uykusuzluk (akşam alınırsa sabah dozuna geçin!)', 'BRADİKARDİ / AV blok / senkop!', 'Kas krampları, kilo kaybı'],
    monitoringLabs: ['Başlangıç nabız ve EKG (hasta sinüs sendromu veya AV iletim bloğunda senkop/kalp pili gereksinimi riski!), kilo takibi, peptik ülser/GİS kanama öyküsü (NSAID ile kombine dikkat).'],
    pregnancyLactation: 'Hedef popülasyon yaşlılardır; gebelik ve emzirme güvenlilik verisi yetersizdir.',
    clinicalPearls: [
      'Asetilkolinesteraz inhibitörleri hastalığı kür ETMEZ veya altta yatan amiloid/tau nörodejenerasyonunu durdurmaz; ancak bilişsel ve işlevsel düşüş eğrisini ~6–12 ay geciktirerek semptomatik plato sağlar.',
      'Bir demans hastasında hem Donepezil hem de mesane için yüksek antikolinerjik (oksibutinin/tolterodin) ya da TSA/klorpromazin kullanmak doğrudan farmakodinamik çelişki ("prescribing cascade") yaratır ve bilişi hızla bozar!'
    ],
    formulationsTR: 'Türkiye’de 5 mg ve 10 mg film tablet / ağızda dağılan formlar nöroloji/psikiyatri uzman hekim raporuyla ruhsatlıdır.',
    regulatoryNotes: 'Alzheimer Demansı için tüm dünyada 1. basamak onaylı; yüksek antikolinerjiklerle kombinasyondan kaçınılmalıdır.',
    references: ['FDA DailyMed: Aricept', 'NICE NG97 Dementia', 'TR KÜB: Aricept']
  },
  {
    id: 'rivastigmine',
    genericName: 'Rivastigmin',
    brandNamesTR: ['Exelon', 'Rivastigmin transdermal / kapsül eşdeğerleri'],
    drugClass: 'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)',
    indications: ['Hafif-Orta Alzheimer Hastalığı Demansı', 'Parkinson Hastalığına Bağlı Demans (FDA/EMA onaylı!)', 'Lewy Cisimcikli Demans (NICE 1. basamak)'],
    startingDose: 'Transdermal Flaster: 4.6 mg/24 saat (en az 4 hafta); Oral: 1.5 mg 2x1 yemekle',
    targetDose: 'Transdermal: 9.5 mg/24 saat (veya 13.3 mg/24 saat); Oral: 3–6 mg 2x1',
    maxDose: 'Flaster 13.3 mg/24 saat; Oral 12 mg/gün',
    halfLife: 'Plazma 1.5 saat (psödo-irreversibl enzim inhibisyonu ~9–10 saat sürer!)',
    metabolismEnzymes: ['Hedef enzim esterazları ile hidroliz (CYP450’Yİ KULLANMAZ — ilaç etkileşimi çok azdır!)'],
    receptorProfile: [
      { target: 'Hem AChE Hem Bütirilkolinesteraz (BuChE) İkili İnhibitörü', affinity: 'Yüksek', clinicalEffect: 'Kortikal/subkortikal kolinerjik iletimi artırır; görsel halüsinasyonlar ve dikkat dalgalanmasında güçlü kanıt' }
    ],
    commonSideEffects: ['Oral formda şiddetli bulantı, kusma ve iştah kaybı (FLASTER FORMU GİS YAN ETKİYİ 3 KAT AZALTIR!)', 'Cilt reaksiyonu/kızarıklık (flaster rotasyonu şart)', 'Bradikardi / senkop', 'Kilo kaybı'],
    monitoringLabs: ['Flaster uygulama hatası kontrolü (ESKİ FLASTER MUTLAKA ÇIKARILMALIDIR; üst üste iki flaster takmak akut kolinerjik kriz yapar!), kilo, nabız.'],
    pregnancyLactation: 'Gebelik ve emzirme verisi yetersizdir.',
    clinicalPearls: [
      'Parkinson Demansı için resmi onaylı temel AChE inhibitörüdür ve Lewy Cisimcikli Demansta görsel halüsinasyonları azaltmada ilk tercihlerdendir.',
      'Oral rivastigmin 3 günden fazla kesilirse doğrudan eski yüksek dozdan devam EDİLMEMELİ, GİS kusma/özofagus rüptürü riski nedeniyle 1.5 mg 2x1’den yeniden titre edilmelidir!'
    ],
    formulationsTR: 'Türkiye’de transdermal flaster (4.6 mg, 9.5 mg, 13.3 mg) ve kapsül formları ruhsatlıdır.',
    regulatoryNotes: 'CYP450 etkileşimsizliği nedeniyle çoklu ilaç kullanan geriatrik hastalarda avantajlıdır.',
    references: ['FDA DailyMed: Exelon', 'NICE NG97', 'TR KÜB: Exelon']
  },
  {
    id: 'galantamine',
    genericName: 'Galantamin',
    brandNamesTR: ['Reminyl', 'Galantamin jenerikleri'],
    drugClass: 'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)',
    indications: ['Hafif ve Orta Şiddette Alzheimer Hastalığı Demansı', 'Vasküler bileşenli Mikst Demans (klinik kanıt)'],
    startingDose: '4 mg günde 2 kez (veya uzatılmış salımlı 8 mg sabah) en az 4 hafta',
    targetDose: '16–24 mg/gün',
    maxDose: '24 mg/gün (orta karaciğer/böbrek yetmezliğinde maks 16 mg/gün; ağırda kontrendike)',
    halfLife: '7 saat',
    metabolismEnzymes: ['CYP2D6 ve CYP3A4 + renal atılım'],
    receptorProfile: [
      { target: 'Reversibl AChE İnhibitörü + Nikotinik Asetilkolin Reseptörü (nAChR) Allosterik Modülatörü', affinity: 'Yüksek', clinicalEffect: 'İkili kolinerjik etki mekanizması' }
    ],
    commonSideEffects: ['Bulantı, kusma, iştah ve kilo kaybı', 'Baş dönmesi', 'Bradikardi / AV blok', 'Nadir ciddi cilt reaksiyonları (SJS/AGEP — ilk döküntüde kesilir)'],
    monitoringLabs: ['Nabız/EKG, böbrek/karaciğer fonksiyonları, kilo ve yemekle alınmasının sağlanması.'],
    pregnancyLactation: 'Gebelik ve emzirme verisi sınırlıdır.',
    clinicalPearls: [
      'Hem AChE inhibisyonu hem nikotinik reseptör duyarlılaştırması yapan tek ajandır; ancak iki kez dozlama (veya PR kapsül) ve CYP2D6/3A4 etkileşimleri nedeniyle donepezil/rivastigmine alternatif olarak konumlanır.'
    ],
    formulationsTR: 'Türkiye’de uzatılmış salımlı kapsül/tablet bulunurluğu TİTCK aktif listesi üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'Ağır renal (CrCl <9 mL/dk) ve ağır hepatik yetmezlikte kontrendikedir.',
    references: ['FDA DailyMed: Razadyne', 'TR KÜB: Reminyl', 'NICE NG97']
  },
  {
    id: 'memantine',
    genericName: 'Memantin',
    brandNamesTR: ['Ebixa', 'Alzant', 'Demax', 'Melanda'],
    drugClass: 'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)',
    indications: ['Orta ve Şiddetli Alzheimer Hastalığı Demansı (monoterapi veya AChE inhibitörüne ekleme)', 'Dirençli OKB ekleme tedavisi (off-label glutamaterjik modülasyon)'],
    startingDose: '5 mg günde 1 kez (haftalık 5 mg artışlarla 4 haftada hedefe çıkılır!)',
    targetDose: '20 mg/gün (günde tek doz veya 10 mg 2x1; ağır böbrek yetmezliğinde CrCl 5–29 maks 10 mg/gün)',
    maxDose: '20 mg/gün',
    halfLife: '60–80 saat (uzun yarı ömür)',
    metabolismEnzymes: ['Karaciğerde minimal metabolizma (%50–80 BÖBREKTEN DEĞİŞMEDEN ATILIR; idrar pH’ı alkaliyse atılım yavaşlar!)'],
    receptorProfile: [
      { target: 'Düşük-Orta Afiniteli Voltaj Bağımlı NMDA Glutamat Reseptör Antagonisti', affinity: 'Orta', clinicalEffect: 'Aşırı glutamat eksitotoksisitesini bloke ederken normal fizyolojik LTP bellek sinyallerini korur' }
    ],
    commonSideEffects: ['Baş dönmesi', 'Baş ağrısı', 'Konfüzyon veya ajitasyon (nadiren başlangıçta)', 'Kabızlık'],
    monitoringLabs: ['Böbrek fonksiyonu (CrCl <30 mL/dk ise maks 10 mg/gün!); idrar pH’ını alkali yapan karbonik anhidraz inhibitörleri/sodyum bikarbonat memantin klirensini %80 düşürür!'],
    pregnancyLactation: 'Gebelik ve emzirme verisi sınırlıdır.',
    clinicalPearls: [
      'Orta-ağır Alzheimer’da donepezil veya rivastigmin ile kombinasyon, tek başına AChE inhibitörüne kıyasla bilişsel ve davranışsal parametrelerde (özellikle ajitasyon/agresyonda) ek koruma sağlar.',
      'Hafif Alzheimer demansında rutin kullanımı kılavuzlarda önerilmez (endikasyon orta-şiddetli evredir).'
    ],
    formulationsTR: 'Türkiye’de 10 mg, 20 mg tablet ve oral damla formları ruhsatlıdır.',
    regulatoryNotes: 'Orta-şiddetli Alzheimer onaylı; dirençli OKB ve otizm irritabilitesinde araştırılan glutamaterjik off-label seçenektir.',
    offLabelNotes: ['Tedaviye dirençli OKB’de SSRI’a glutamaterjik ekleme (küçük ölçekli RCT’ler)'],
    references: ['FDA DailyMed: Namenda', 'NICE NG97', 'TR KÜB: Ebixa']
  }
];
