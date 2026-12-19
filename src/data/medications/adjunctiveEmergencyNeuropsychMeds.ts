import { Medication } from '../../types';

export const ADJUNCTIVE_EMERGENCY_NEUROPSYCH_MEDS: Medication[] = [
  {
    id: 'l_methylfolate',
    genericName: 'L-Metilfolat',
    brandNamesTR: ['Deplin (ABD Medikal Gıda) / Çeşitli L-metilfolat 7.5–15 mg müstahzarları'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    clinicalStatus: 'adjunctive',
    regionalApprovals: 'ABD\'de antidepresan yanıtı yetersiz MDB\'de tıbbi gıda (Deplin 15 mg) olarak kullanılır; CANMAT kılavuzunda ek (adjunctive) tedavi kanıtına sahiptir; rutin ilaç ruhsatı yerine nutrisyonel/ek destek statüsündedir.',
    indications: ['SSRI/SNRI Yanıtı Yetersiz Major Depresyona Ek Tedavi (özellikle obezite/enflamasyon veya folat eksikliği eşliğinde — Papakostas RCT’leri)'],
    startingDose: '7.5 - 15 mg/gün',
    targetDose: '15 mg/gün (7.5 mg dozunda faz-3 yarar plasebodan anlamlı ayrışmamıştır)',
    maxDose: '15 mg/gün',
    halfLife: '~3 - 5 saat (aktif KBB geçen tek karbon donörü)',
    metabolismEnzymes: ['DHFR/MTHFR basamağını bypass ederek doğrudan beyinde BH4 ve monoamin sentezine katılır (CYP etkileşimi yok)'],
    receptorProfile: [
      { target: 'Tetrahidrobiopterin (BH4) Kofaktör Sentez Desteği', affinity: 'Orta', clinicalEffect: 'Tirozin hidroksilaz ve triptofan hidroksilaz üzerinden dolaylı 5-HT, NE ve DA sentezini destekler' }
    ],
    commonSideEffects: ['Genellikle plaseboya yakın tolerabilite', 'Nadir hafif GI rahatsızlık veya baş ağrısı'],
    blackBoxWarnings: ['Yüksek doz folat takviyesi B12 eksikliğini hematolojik olarak maskeleyip nörolojik progresyonu gizleyebilir — BAŞLAMADAN ÖNCE SERUM B12 KONTROL EDİLMELİDİR!'],
    monitoringLabs: ['Başlangıç serum Vitamin B12 ve folat düzeyi, metotreksat/antiepileptik (lamotrijin/fenitoin) etkileşim kontrolü.'],
    pregnancyLactation: 'Fizyolojik doz folat gebelikte nöral tüp defektini önlemede koruyucudur; yüksek 15 mg ek dozda obstetrik hekim onayı alınmalıdır.',
    clinicalPearls: [
      'Folik asit (inaktif sentetik form) yerine doğrudan kan-beyin bariyerini geçen L-metilfolatın 15 mg/gün dozunda SSRI eklentisi olarak RCT verileri vardır; rutin MTHFR gen testi kılavuzlarca zorunlu önerilmez (APA/CANMAT).'
    ],
    formulationsTR: 'TR\'de takviye/nutrisyonel preparat formunda düşük-orta mg dozları mevcuttur; 15 mg farmasötik doz eşdeğerliği ürün etiketinden doğrulanmalıdır.',
    regulatoryNotes: 'Ek/Destekleyici Ajan (US Medical Food — klasik FDA ilaç onayı değildir).',
    references: ['Papakostas et al., Am J Psychiatry 2012', 'CANMAT 2023/2024 Depression Guideline']
  },
  {
    id: 'liothyronine',
    genericName: 'Liyotironin (T3)',
    brandNamesTR: ['Tiromel (Türkiye’de mevcut!) / Cytomel'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    clinicalStatus: 'adjunctive',
    regionalApprovals: 'FDA/TİTCK hipotiroidizm için onaylıdır; CANMAT, Maudsley ve STAR*D kılavuzlarında tedaviye dirençli depresyonda (TRD) güçlü endikasyon dışı (off-label) antidepresan güçlendirme stratejisidir.',
    indications: ['Tedaviye Dirençli Major Depresyonda (TRD) Antidepresan Güçlendirme (STAR*D Seviye 3 — off-label)', 'Miksedema / Hipotiroidi'],
    startingDose: '25 mcg/gün sabah aç karnına',
    targetDose: '25 - 50 mcg/gün (1 hafta sonra 50 mcg\'a çıkılabilir)',
    maxDose: '50 mcg/gün (psikiyatrik güçlendirme için bu tavan genellikle aşılmaz!)',
    halfLife: '~1 - 2.5 gün (T4\'e göre çok hızlı etki başlangıcı)',
    metabolismEnzymes: ['Karaciğerde deiyodinasyon ve glukuronidasyon (CYP450 değil)'],
    receptorProfile: [
      { target: 'Nükleer Tiroid Reseptörleri (TR-alfa / TR-beta)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Santral katekolamin ve beta-adrenerjik sinyal duyarlılığını artırarak antidepresan yanıtı güçlendirir' }
    ],
    commonSideEffects: ['Çarpıntı ve taşikardi', 'Terleme ve tremor', 'Uykusuzluk ve sinirlilik', 'Uzun sürede subklinik hipertiroidi/osteopeni/atriyal fibrilasyon riski'],
    blackBoxWarnings: ['OBEZİTE TEDAVİSİ VEYA KİLO VERDİRİCİ OLARAK KULLANIMI KONTRENDİKEDİR (ölümcül kardiyak toksisite — FDA Kutu Uyarısı). Koroner arter hastalığı/aritmi hastalarında yüksek risk taşır.'],
    monitoringLabs: ['Başlangıç ve 4–8 haftada bir TSH, serbest T3/T4, kalp hızı ve EKG (özellikle ≥60 yaş veya kardiyak riskte).'],
    pregnancyLactation: 'Gebelikte tiroid replasmanı için genellikle levotiroksin (T4) tercih edilir çünkü T3 plasentayı yeterince geçip fetal beyin için T4 sağlayamaz.',
    clinicalPearls: [
      'STAR*D çalışmasında T3 (25-50 mcg/gün) güçlendirmesi lityum güçlendirmesine kıyasla daha iyi tolere edilmiş ve benzer/sayısal olarak daha yüksek remisyon oranları (%24.7) göstermiştir.',
      'Demir, kalsiyum, antiasitler ve sukralfat T3 emilimini bozar—sabah aç karnına suyla alınıp ≥30–60 dk beklenmelidir.'
    ],
    formulationsTR: 'Türkiye\'de 25 mcg oral tablet (Tiromel) formunda mevcuttur.',
    regulatoryNotes: 'Psikiyatride kılavuz destekli endikasyon dışı (off-label) TRD güçlendirme ajanıdır.',
    references: ['STAR*D Level 3 (Nierenberg et al., Am J Psychiatry 2006)', 'CANMAT 2023/2024 Depression Guideline', 'TR KÜB: Tiromel']
  },
  {
    id: 'levothyroxine',
    genericName: 'Levotiroksin (T4)',
    brandNamesTR: ['Levotiron / Euthyrox / Tefor (Türkiye’de yaygın mevcut)'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    clinicalStatus: 'adjunctive',
    regionalApprovals: 'FDA/EMA/TİTCK hipotiroidizm için standart birinci sıra tedavidir; psikiyatride özellikle lityum ilişkili hipotiroidizm tedavisi ve yüksek doz T4 ile hızlı döngülü dirençli bipolar depresyon (uzman/off-label) bağlamında önemlidir.',
    indications: ['Lityuma Bağlı Hipotiroidizm (lityum kesilmeden T4 başlanır!)', 'Primer/Subklinik Hipotiroidizme Bağlı Depresif Sendrom', 'Dirençli Hızlı Döngülü Bipolar Bozuklukta Suprafizyolojik T4 (3. basamak off-label — Bauer RCT’leri)'],
    startingDose: 'Hipotiroidizmde 25 - 50 mcg/gün sabah aç karnına (yaşlı/koroner hastada 12.5-25 mcg/gün!)',
    targetDose: 'TSH\'yi normalleştirecek doz (~1.6 mcg/kg/gün); bipolar uzman protokolünde ~150-300 mcg/gün sıkı kardiyak izlemle',
    maxDose: 'TSH ve kardiyak toleransa göre bireyselleştirilir',
    halfLife: '~6 - 7 gün (ötiroidi)',
    metabolismEnzymes: ['Periferik T4 → T3 deiyodinasyon; CYP3A4 indükleyicileri (KARBAMAZEPİN, fenitoin, rifampisin) ve sertralin T4 gereksinimini artırabilir!'],
    receptorProfile: [
      { target: 'Prohormon T4 → Aktif T3 (TR-alfa / TR-beta)', affinity: 'Çok Yüksek', clinicalEffect: 'Hipotiroidide depresyon ve bilişsel yavaşlamayı düzeltir; lityum tedavisine devam edilmesini sağlar' }
    ],
    commonSideEffects: ['Doz aşımında taşikardi, tremor, uykusuzluk, anksiyete', 'Atriyal fibrilasyon ve kemik yoğunluğu azalması (TSH aşırı baskılanırsa)'],
    blackBoxWarnings: ['Kilo verme amaçlı kullanımı ölümcül kardiyak toksisite nedeniyle KONTRENDİKEDİR!'],
    monitoringLabs: ['Başlangıç ve her doz değişikliğinden 6–8 hafta sonra TSH + serbest T4 (TRD/hipotiroidide TSH < 2.0-2.5 hedefi sık gözetilir).'],
    pregnancyLactation: 'Gebelikte gereksinim %25-50 artar—hipotiroidi gebelikte fetal nörogelişim için derhal tedavi edilmelidir; laktasyonla tam uyumludur (LactMed).',
    clinicalPearls: [
      'LİTYUM KULLANAN HASTADA HİPOTİROİDİ GELİŞİRSE LİTYUM KESİLMEZ! Yerine levotiroksin eklenerek lityumun duygu durum koruyuculuğu güvenle sürdürülür.',
      'Kalsiyum, demir, PPİ, soya ve kahveyle aynı anda alınması emilimi bozar—sabah aç karnına suyla alınmalıdır.'
    ],
    formulationsTR: 'TR\'de 25, 50, 75, 100, 125, 150, 200 mcg tabletleri mevcuttur.',
    regulatoryNotes: 'Hipotiroidi standart onayı (lityum hipotiroidisinde zorunlu); hızlı döngülü bipolar depresyonda yüksek doz T4 uzman off-label seçenektir.',
    references: ['Bauer et al. (Int J Bipolar Disord / Lancet Psychiatry)', 'TR KÜB: Euthyrox / Levotiron', 'CANMAT Bipolar Guideline']
  },
  {
    id: 'benztropine',
    genericName: 'Benztropin',
    brandNamesTR: ['Cogentin (ABD — Türkiye’de muadil olarak Biperiden/Akineton ve Bornaprin/Sormodren kullanılır)'],
    drugClass: 'Antikolinerjik / Düzeltici',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA ilaca bağlı EPS (akut distoni, parkinsonizm) onaylıdır; TR\'de bulunmadığından eşdeğer antikolinerjik olarak Biperiden (Akineton) kullanılır.',
    indications: ['Antipsikotiğe Bağlı Akut Distoni (PO/IM/IV) ve İlaca Bağlı Parkinsonizm'],
    startingDose: 'Akut distoni: 1 - 2 mg IM/IV; İlaca bağlı parkinsonizm: 1 mg PO günde 1-2 kez',
    targetDose: '1 - 4 mg/gün',
    maxDose: '6 mg/gün (rutin profilaktik uzun süreli kullanım önerilmez; 3 ayda bir kesme denenmelidir!)',
    halfLife: '~12 - 24 saat',
    metabolismEnzymes: ['Karaciğer metabolizması (ve güçlü antikolinerjik sinerji!)'],
    receptorProfile: [
      { target: 'M1 Muskarinik Antikolinerjik + Zayıf DAT İnhibitörü', affinity: 'Son Derece Yüksek', clinicalEffect: 'Striatal asetilkolin/dopamin dengesini hızla düzelterek distoni ve rijiditeyi çözer' }
    ],
    commonSideEffects: ['Ağız kuruluğu, kabızlık (Klozapin ile paralitik ileus riski!)', 'Bulanık görme, üriner retansiyon', 'Bellek bozukluğu ve yaşlıda antikolinerjik deliryum', 'Tardif diskineziyi KÖTÜLEŞTİRME!'],
    blackBoxWarnings: ['KRİTİK KONTRAENDİKASYON / UYARI: TARDİF DİSKİNEZİYİ (TD) İYİLEŞTİRMEZ, AKSİNE KÖTÜLEŞTİRİR! Ksantoma/glokom, obstrüktif GI hastalık ve miyastenia graviste kontrendikedir; ≤3 yaş çocukta kullanılmaz.'],
    monitoringLabs: ['AIMS (tardif diskinezi gelişirse kes!), kabızlık, dar açılı glokom, yaşlılarda bilişsel/deliryum taraması ve klozapinle çift antikolinerjik yük kontrolü.'],
    pregnancyLactation: 'Gebelik ve emzirmede veriler sınırlıdır; antikolinerjik maruziyeti en aza indirmek tercih edilir.',
    clinicalPearls: [
      'Akatizide etkinliği zayıftır (akatizide birinci basamak propranolol veya düşük doz mirtazapin/antipsikotik azaltmadır!); benztropin/biperiden başlıca akut distoni ve rijidite/tremor içindir.'
    ],
    formulationsTR: 'TR piyasasında mevcut değildir; TR karşılığı Biperiden (Akineton 2 mg tb / 5 mg ampul)\'dir.',
    regulatoryNotes: 'FDA onaylı; TR\'de muadili Biperiden kullanılır.',
    references: ['FDA DailyMed: Cogentin', 'APA Schizophrenia Guideline']
  },
  {
    id: 'amantadine',
    genericName: 'Amantadin',
    brandNamesTR: ['PK-Merz / Amantadin (Türkiye’de mevcut!)'],
    drugClass: 'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı',
    clinicalStatus: 'adjunctive',
    regionalApprovals: 'FDA/EMA/TİTCK Parkinson ve ilaca bağlı EPS için onaylı; psikiyatride antikolinerjiklerden kaçınmak istendiğinde ilaca bağlı parkinsonizmde, travmatik beyin hasarında (Giacino NEJM RCT) ve kilo artışı/TD yönetiminde kullanılır.',
    indications: ['Antipsikotiğe Bağlı Parkinsonizm ve Diskinezi (antikolinerjik kontrendikasyonunda/yaşlıda)', 'Şiddetli Travmatik Beyin Hasarında Bilinç/Uyanıklık Toparlanması (NEJM RCT)', 'Tardif Diskinezi / Kilo Artışı Ek Stratejisi (off-label 2./3. sıra)'],
    startingDose: '100 mg/gün (veya 100 mg BID; yaşlı ve böbrek hastalarında mutlaka azaltılır!)',
    targetDose: '100 - 300 mg/gün (2 bölünmüş doz; uykusuzluk için 2. doz 16:00 öncesi verilir)',
    maxDose: '400 mg/gün (eGFR < 50 mL/dk\'da ciddi toksisite — eGFR\'ye göre sıkı doz azaltımı şarttır!)',
    halfLife: '10 - 17 saat (böbrek yetmezliğinde günlere uzar)',
    metabolismEnzymes: ['Metabolize olmaz; %90+ DEĞİŞMEDEN RENAL ATILIM!'],
    receptorProfile: [
      { target: 'Zayıf NMDA Antagonisti & Presinaptik Dopamin Salıcı', affinity: 'Orta', clinicalEffect: 'Antikolinerjik hafıza yükünü artırmadan EPS\'yi azaltır ve uyanıklığı destekler' }
    ],
    commonSideEffects: ['Livedo retikülaris (bacaklarda morumsu ağsı görünüm — zararsız/geri dönüşümlü)', 'Uykusuzluk ve canlı rüyalar', 'Görsel halüsinasyon ve psikoz alevlenmesi!', 'Periferik ödem'],
    blackBoxWarnings: ['Aşırı doz veya böbrek yetmezliğinde ölümcül aritmi, nöbet ve deliryum; ani kesmede Parkinson/NMS benzeri hipertermik kriz (akut dopamin çekilmesi) tetiklenebilir!'],
    monitoringLabs: ['Başlangıç ve periyodik böbrek fonksiyonu (kreatinin/eGFR), psikotik belirti artışı ve kornea/ödem muayenesi.'],
    pregnancyLactation: 'Gebelikte teratojenite/hayvan riski nedeniyle kaçınılır; emzirmede süt salgısını azaltabilir ve bebeğe geçer (LactMed kaçınır).',
    clinicalPearls: [
      'Antikolinerjiklerden (biperiden/benztropin) farklı olarak tardif diskineziyi kötüleştirmez ve bilişsel yıkımı daha az tetikler; ancak psikozlu hastada dopaminerjik etkiyle halüsinasyonları alevlendirebilir!'
    ],
    formulationsTR: 'TR\'de 100 mg film tablet ve IV infüzyon formları mevcuttur.',
    regulatoryNotes: 'FDA/EMA/TİTCK (EPS/Parkinson) onaylı; TBH uyanıklık ve metabolik kullanım off-label kanıta dayalıdır.',
    references: ['Giacino et al., NEJM 2012 (TBI Amantadine)', 'TR KÜB: PK-Merz', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'pramipexole',
    genericName: 'Pramipeksol',
    brandNamesTR: ['Pexola / Parkyn / Sifrol (Türkiye’de yaygın mevcut)'],
    drugClass: 'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı',
    clinicalStatus: 'adjunctive',
    regionalApprovals: 'FDA/EMA/TİTCK Parkinson hastalığı ve Huzursuz Bacaklar Sendromu (RLS) onaylıdır; DİKKAT: AASM 2024/2025 RLS kılavuzu uzun dönem augmentasyon nedeniyle RLS’de rutin ilk sıra yerine koşullu aleyhte önerir! Dirençli bipolar/unipolar anhedonik depresyonda 3. basamak off-label çalışılmıştır.',
    indications: ['Parkinson Hastalığı', 'Orta-Ağır Huzursuz Bacaklar Sendromu (yalnızca alfa-2-delta ligand ve demir başarısızlığında — AASM 2025)', 'Dirençli Bipolar Depresyon / Anhedoni (3. basamak uzman off-label — Goldberg RCT)'],
    startingDose: 'RLS: 0.125 mg akşam yatmadan 2-3 saat önce; Bipolar depresyon çalışmaları: 0.125-0.25 mg/gün yavaş titrasyon',
    targetDose: 'RLS: 0.25 - 0.5 mg/gün; Bipolar Depresyon çalışmaları: 1 - 2.25 mg/gün (yüksek dozda mani/dürtü riski!)',
    maxDose: 'RLS max 0.5 mg/gün (AASM uyardığı augmentasyon eşiği!); Parkinson/uzman maks 4.5 mg/gün (böbrekte doz düşülür)',
    halfLife: '8 - 12 saat (renal ekskresyon)',
    metabolismEnzymes: ['Minimal CYP metabolizması; >%90 renal tübüler sekresyon (simetidin klirensi azaltır)'],
    receptorProfile: [
      { target: 'D3 > D2 Dopamin Reseptör Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü mezolimbik D3 uyarısı ile antianhedonik etki ancak CİDDİ dürtü kontrol bozukluğu ve manik kayma riski' }
    ],
    commonSideEffects: ['DÜRTÜ KONTROL BOZUKLUKLARI (kumar, hiperseksüalite, aşırı alışveriş/tıkınma)', 'Ani uyku atakları (sürüş tehlikesi!)', 'RLS Augmentasyonu', 'Bulantı ve ortostatik hipotansiyon', 'Halüsinasyon / mani tetiklenmesi'],
    blackBoxWarnings: ['Gün içi ani uyku atakları, halüsinasyonlar ve geri dönüşlü olsa da yıkıcı DÜRTÜ KONTROL BOZUKLUĞU (patolojik kumar/hiperseksüalite) riski her vizitte sorgulanmalıdır! Ani kesilmesi DAWS (Dopamin Agonisti Çekilme Sendromu) ve NMS benzeri tablo yapabilir!'],
    monitoringLabs: ['Böbrek fonksiyonu (eGFR), her vizitte kumar/harcama/cinsel dürtü taraması, hipomani/mani kontrolü ve RLS\'de augmentasyon/ferritin değerlendirmesi.'],
    pregnancyLactation: 'Prolaktini baskılayıp laktasyonu durdurabilir; gebelikte insan verisi yetersizdir.',
    clinicalPearls: [
      'AASM 2025 Kılavuzu: RLS\'de pramipeksol/ropinirol rutin ilk sıra OLMAKTAN ÇIKARILMIŞTIR ("Conditional Against" — çünkü yıllık ~%7-10 augmentasyon ve şiddetlenme yapar); önce demir/ferritin ve gabapentin/pregabalin değerlendirilir.',
      'Bipolar II veya TRD\'de uzman düzeyde kullanılırken daima eşzamanlı güçlü duygudurum dengeleyici şemsiyesi altında olmalıdır.'
    ],
    formulationsTR: 'TR\'de 0.125, 0.25, 1 mg IR ve ER tabletleri mevcuttur.',
    regulatoryNotes: 'Parkinson/RLS onaylı (AASM 2025\'te RLS ilk sıradan düşürülmüştür); depresyon kullanımı off-labeldır.',
    references: ['AASM Clinical Practice Guideline for RLS (Jan 2025)', 'Goldberg et al., Am J Psychiatry 2004 (Bipolar Depression)', 'TR KÜB: Pexola']
  },
  {
    id: 'ropinirole',
    genericName: 'Ropinirol',
    brandNamesTR: ['Requip / Ropirex (Türkiye’de mevcut)'],
    drugClass: 'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı',
    clinicalStatus: 'adjunctive',
    regionalApprovals: 'FDA/EMA/TİTCK Parkinson ve RLS onaylıdır; AASM Ocak 2025 kılavuzu standart RLS kullanımına karşı koşullu öneri ("Conditional Against" — yüksek augmentasyon oranı nedeniyle) vermiştir.',
    indications: ['Parkinson Hastalığı', 'Huzursuz Bacaklar Sendromu (yalnızca demir ve alfa-2-delta ligandlarına dirençli seçilmiş vakalarda)'],
    startingDose: 'RLS: 0.25 mg yatmadan 1-3 saat önce',
    targetDose: 'RLS: 0.5 - 2 mg/gün (mümkün olan en düşük doz)',
    maxDose: 'RLS max 4 mg/gün; Parkinson max 24 mg/gün',
    halfLife: '~6 saat',
    metabolismEnzymes: ['CYP1A2 (ANA YOL! Siprofloksasin/fluvoksamin düzeyi artırır; sigara düzeyi düşürür!)'],
    receptorProfile: [
      { target: 'D2 / D3 / D4 Dopamin Reseptör Agonisti (Non-ergolin)', affinity: 'Çok Yüksek', clinicalEffect: 'Düşük dozlarda RLS semptomlarını baskılar ancak yüksek augmentasyon ve dürtü kontrol riski taşır' }
    ],
    commonSideEffects: ['Bulantı', 'Ortostatik hipotansiyon ve senkop', 'Ani uyku atakları', 'Dürtü kontrol bozuklukları (kumar, hiperseksüalite)', 'RLS augmentasyonu'],
    blackBoxWarnings: ['Gün içi ani uyku atakları, dürtü kontrol bozukluğu ve ani kesimde DAWS/hiperpireksi-konfüzyon sendromu.'],
    monitoringLabs: ['CYP1A2 etkileşimleri (siprofloksasin, fluvoksamin, sigara!), TA, dürtü kontrol taraması ve RLS augmentasyon bulguları.'],
    pregnancyLactation: 'Prolaktini baskılar ve anne sütünü keser; gebelikte güvenlik verisi yetersizdir.',
    clinicalPearls: [
      'Pramipeksolden farklı olarak karaciğerde CYP1A2 ile metabolize edilir; dolayısıyla böbrekten bağımsızdır ancak fluvoksamin veya siprofloksasinle düzeyleri keskin yükselir.'
    ],
    formulationsTR: 'TR\'de 0.25, 1, 2, 5 mg ve uzatılmış salımlı tabletleri mevcuttur.',
    regulatoryNotes: 'FDA/EMA/TİTCK onaylı; AASM 2025 RLS\'de rutinden çıkarılmıştır.',
    references: ['AASM RLS Guideline (2025)', 'TR KÜB: Requip']
  },
  {
    id: 'cyproheptadine',
    genericName: 'Siproheptadin',
    brandNamesTR: ['Sipraktin / Prakten (Türkiye’de pediyatrik iştah/alerji şurubu/tablet olarak mevcut)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'emergency_antidote',
    regionalApprovals: 'Klasik H1 antihistaminik ve 5-HT2A antagonisti; akut Serotonin Sendromunda oral antidot olarak acil toksikoloji ve psikiyatride kılavuzlarda yer alır.',
    indications: ['Orta-Ağır Serotonin Sendromu (oral/nazogastrik antidot — Boyer & Shannon NEJM)', 'Alerjik Rinit / İştah Kaybı (onaylı)', 'SSRI İlişkili Anorgazmi / Kabuslar (düşük kanıtlı off-label; SSRI antidepresan etkisini geri çevirebilir!)'],
    startingDose: 'Serotonin Sendromu: 12 mg PO başlangıç yükleme dozu → ardından 2 saatte bir 2 mg (yanıta göre)',
    targetDose: 'Serotonin Sendromu idame: Yanıt sonrası her 6 saatte bir 8 mg (maks ~32 mg/24 saat)',
    maxDose: '32 mg/gün (sedasyon ve antikolinerjik etkiler sınırlayıcıdır; yalnızca oral/NG verilebilir, IV formu yoktur!)',
    halfLife: '~8 - 16 saat',
    metabolismEnzymes: ['Karaciğer glukuronidasyon ve oksidasyon'],
    receptorProfile: [
      { target: '5-HT2A & 5-HT2C Antagonisti + H1 Antihistaminik + Antikolinerjik', affinity: 'Çok Yüksek', clinicalEffect: 'Serotonin sendromunda merkezi hipertermiyi ve nöromüsküler klonusu bloke eder' }
    ],
    commonSideEffects: ['Belirgin sedasyon', 'Ağız kuruluğu ve antikolinerjik yan etkiler', 'İştah artışı ve kilo alımı', 'Dikkat: SSRI/SNRI alan hastada düzenli verilirse depresyon nüksü yapabilir!'],
    blackBoxWarnings: ['Ciddi Serotonin Sendromunda tek başına siproheptadine güvenilip soğutma, BZD sedasyonu, paralizi ve entübasyon ASLA geciktirilmemelidir! Glokom ve idrar retansiyonunda kontrendikedir.'],
    monitoringLabs: ['Vücut sıcaklığı, klonus/rijidite, kalp hızı, CK ve hidrasyon takibi.'],
    pregnancyLactation: 'Gebelikte kısa acil toksikoloji dışında dikkatli olunur; laktasyonda bebekte sedasyon/süt azalması yapabilir.',
    clinicalPearls: [
      'IV formu olmadığı için bilinci kapalı/entübe ağır Serotonin Sendromu hastasında tabletler ezilerek nazogastrik (NG) tüpten verilir; tedavinin temel direği ise tetikleyici serotonerjik ilacı kesmek + IV benzodiazepin + aktif soğutmadır.'
    ],
    formulationsTR: 'TR\'de 4 mg tablet (Prakten) ve 2 mg/5 mL şurup (Sipraktin) mevcuttur.',
    regulatoryNotes: 'Antihistaminik ruhsatlı; Serotonin Sendromu standart acil toksikoloji antidotudur.',
    references: ['Boyer & Shannon, NEJM 2005 (The Serotonin Syndrome)', 'TR KÜB: Prakten / Sipraktin']
  },
  {
    id: 'acetylcysteine',
    genericName: 'N-Asetilsistein (NAC)',
    brandNamesTR: ['Asist / Mucomyst / NAC 600 (Türkiye’de yaygın mevcut)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'adjunctive',
    regionalApprovals: 'FDA/EMA/TİTCK parasetamol (asetaminofen) zehirlenmesinde hayat kurtarıcı antidot ve mukolitiktir; psikiyatride trikotillomani ve deri yolma bozukluğunda yüksek tolerabiliteli RCT kanıtlı off-label eklenti ajanıdır (şizofreni/bipolar çalışmaları karışık sonuçludur).',
    indications: ['Parasetamol (Asetaminofen) İntihar/Aşırı Doz Antidotu (Hayati Acil!)', 'Trikotillomani & Ekskoriasyon (Deri Yolma) Bozukluğu (Grant RCT’leri — off-label)', 'Madde Aşermesi / Şizofreni-Bipolar Ek Çalışmaları (karışık/ikincil kanıt)'],
    startingDose: 'Psikiyatri off-label: 600 - 1200 mg/gün; Parasetamol zehirlenmesi: Standart 20-21 saatlik IV veya 72 saatlik PO protokolü',
    targetDose: 'Trikotillomani/Ekskoriasyon: 1200 - 2400 mg/gün (2 bölünmüş doz — 12 hafta değerlendirilir)',
    maxDose: 'Psikiyatri: 2400 - 3000 mg/gün (overdose IV protokolü kg bazlıdır)',
    halfLife: '~5.6 saat',
    metabolismEnzymes: ['Karaciğer deasetilasyon → sistein → glutatyon + sistin/glutamat antiporter modülasyonu'],
    receptorProfile: [
      { target: 'Sistin-Glutamat Antiporter (xCT) & Glutatyon Öncülü', affinity: 'Orta', clinicalEffect: 'Nükleus akumbenste ekstrasellüler glutamatı düzenleyerek kompulsif motor dürtüleri hafifletir; parasetamol NAPQI toksinini nötralize eder' }
    ],
    commonSideEffects: ['Hafif bulantı, sülfür/yumurta kokusu, mide yanması', 'IV yüksek dozda nadir anafilaktoid reaksiyon (cilt kızarıklığı/bronkospazm)'],
    blackBoxWarnings: ['İntihar girişimiyle çoklu ilaç/parasetamol alan acil psikiyatri hastasında 4. saat Rumack-Matthew nomogramı beklenir ama şüpheli/geç başvuruda IV NAC ASLA GECİKTİRİLMEZ!'],
    monitoringLabs: ['Overdose acilinde serum parasetamol düzeyi (4. saat), AST/ALT, INR, kan şekeri ve kreatinin.'],
    pregnancyLactation: 'Parasetamol zehirlenmesinde gebelikte bile hayat kurtarıcı olarak gecikmeden verilir; genel takviyede yarar-risk gözetilir.',
    clinicalPearls: [
      'Grant ve ark. RCT\'lerinde trikotillomani ve ekskoriasyon bozukluğunda 1200–2400 mg/gün NAC anlamlı yarar göstermiştir (BDP ile kombine edildiğinde). Büyük çok merkezli bipolar depresyon/şizofreni çalışmalarında ise sonuçlar tutarsız kalmıştır.'
    ],
    formulationsTR: 'TR\'de 200, 600, 900, 1200 mg efervesan/granül ve IV ampul (Asist %10) formları mevcuttur.',
    regulatoryNotes: 'Parasetamol antidotu onaylı; psikiyatrik kullanım (trikotillomani/ekskoriasyon) off-labeldır.',
    references: ['Grant et al., Arch Gen Psychiatry 2009 (Trichotillomania)', 'Grant et al., JAMA Psychiatry 2016 (Excoriation)', 'TR KÜB: Asist']
  },
  {
    id: 'nicotine_replacement',
    genericName: 'Nikotin Replasman Tedavisi (NRT)',
    brandNamesTR: ['Nicorette / Nicotinell (Bant, Sakız, Pastil — Türkiye’de mevcut)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA, EMA, MHRA, NICE (NG209) ve TİTCK tarafından tütün kullanım bozukluğunda birinci basamak standart tedavi olarak onaylıdır.',
    indications: ['Tütün / Nikotin Kullanım Bozukluğu ve Akut Yatan Hasta Nikotin Yoksunluğu Kontrolü'],
    startingDose: '>10 sigara/gün: 21 mg/24h (veya 15 mg/16h) transdermal bant + ani aşerme için 2-4 mg sakız/pastil KOMBİNASYONU!',
    targetDose: 'Kombinasyon NRT (Bant + Hızlı Etki Sakız/Pastil — tekli banta göre bırakma oranını belirgin artırır!)',
    maxDose: '21 mg bant + günde maks 12-15 adet 2 mg/4 mg sakız/pastil (8–12 haftada basamaklı azaltım)',
    halfLife: '~2 saat (kotinine dönüşür)',
    metabolismEnzymes: ['CYP2A6; ÇOK ÖNEMLİ: Saf NRT tütün dumanı hidrokarbonları İÇERMEDİĞİ için CYP1A2’yi İNDÜKLEMEZ!'],
    receptorProfile: [
      { target: 'Nikotinik Asetilkolin Reseptörleri (nAChR Agonisti)', affinity: 'Yüksek', clinicalEffect: 'Karbonmonoksit ve katran olmadan yoksunluk ve aşermeyi giderir' }
    ],
    commonSideEffects: ['Bant yerinde cilt kızarıklığı/canlı rüyalar (gece çıkarılabilir)', 'Sakızda çene ağrısı/hıçkırık ("chew and park" tekniği öğretilir!)', 'Hafif bulantı'],
    blackBoxWarnings: ['Akut miyokard infarktüsü sonrası ilk 2 haftada/kararsız anjinada risk-yarar değerlendirmesi (ancak stabil kalp hastasında sigara içmekten çok daha güvenlidir!).'],
    monitoringLabs: ['KRİTİK PSİKİYATRİ İZLEMİ: Sigarayı bırakıp yalnızca NRT\'ye geçen klozapin/olanzapin hastalarında CYP1A2 indüksiyonu kalktığı için klozapin/olanzapin düzeyi %30-50+ YÜKSELİR — doz azaltımı ve kan düzeyi şarttır!'],
    pregnancyLactation: 'Gebelikte önce davranışsal terapi; bırakılamazsa aralıklı hızlı etki NRT (sakız/pastil) veya gün içi bant, devam eden tütün dumanına göre çok daha az zararlıdır (NICE NG209).',
    clinicalPearls: [
      'Klinik altın kural: Hastaneye yatan ağır sigara içicisine nikotin bandı takılsa dahi CYP1A2 enzim indüksiyonu DUMANDAKİ poliaromatik hidrokarbonlara bağlıdır—NRT CYP1A2\'yi uyarmaz! Bu nedenle sigara kesilince klozapin düzeyi fırlayabilir.'
    ],
    formulationsTR: 'TR\'de nikotin sakızı ve transdermal bant formları eczanelerde mevcuttur.',
    regulatoryNotes: 'FDA, EMA, MHRA ve TİTCK onaylı birinci basamak sigara bırakma tedavisi.',
    references: ['NICE NG209 Tobacco Guideline', 'Cochrane NRT Review', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'cytisine',
    genericName: 'Sitizin (Sitiziklin)',
    brandNamesTR: ['Tabex / Desmoxan (Orta/Doğu AB ve Kanada/İngiltere’de yaygın; TR aktif ruhsat TİTCK’ten doğrulanır)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'MHRA (İngiltere 2024), Kanada (Cravv) ve çok sayıda AB ülkesinde sigara bırakma için onaylı bitkisel alkaloid; ABD Faz-3 (ORCA-2/ORCA-3) tamamlanmış olup FDA başvuru aşamasındadır.',
    indications: ['Erişkin Tütün / Nikotin Bağımlılığı Tedavisi (25 günlük standart kür veya 6-12 haftalık modern ORCA rejimi)'],
    startingDose: 'Klasik 25 günlük protokol: 1–3. günler her 2 saatte 1.5 mg (6 tablet/gün); 4–12. günler 2.5 saatte 1.5 mg (5 tb/gün) → 25. günde 1-2 tb\'ye azaltılır',
    targetDose: 'Klasik 25 gün (1.5 mg tablet) veya modern ORCA Faz-3 rejimi (3 mg günde 3 kez — 6-12 hafta)',
    maxDose: 'Klasik: 9 mg/gün (6 × 1.5 mg) — 5. günden itibaren sigara tamamen bırakılır',
    halfLife: '~4.8 saat',
    metabolismEnzymes: ['Metabolize olmaz; değişmeden renal atılım (CYP450 ilaç etkileşimi yok!)'],
    receptorProfile: [
      { target: 'Alfa-4 Beta-2 Nikotinik Reseptör Parsiyel Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Varenikline benzer mekanizmayla hem aşermeyi azaltır hem sigaranın ödül etkisini bloke eder' }
    ],
    commonSideEffects: ['Bulantı ve dispepsi', 'Ağız kuruluğu', 'Canlı rüyalar / hafif uyku bozukluğu', 'Baş ağrısı'],
    blackBoxWarnings: ['Akut anjina, yakın MI/inme, kontrolsüz hipertansiyon, feokromositoma, gebelik ve emzirme dönemlerinde kontrendikedir; diğer tüm sigara bırakma ilaçlarında olduğu gibi nikotinden bağımsız psikiyatrik durum izlenmelidir.'],
    monitoringLabs: ['Kan basıncı, uyku ve ruh hali takibi; klozapin/olanzapin kullanan hastalarda sigarayı bırakmaya bağlı CYP1A2 düzey artışı izlemi.'],
    pregnancyLactation: 'Gebelik ve emzirmede kontrendikedir.',
    clinicalPearls: [
      'Varenikline ilham veren doğal bitkisel alkaloiddir (Laburnum/Sophora tohumu); NEJM ve JAMA RCT\'lerinde (Walker et al.; Courtney et al.; Rigotti ORCA) yüksek etkinlik ve varenikline göre belirgin maliyet avantajı ile öne çıkmaktadır.'
    ],
    formulationsTR: 'TR piyasasında güncel ruhsatlı preparat durumu TİTCK\'ten teyit edilmelidir.',
    regulatoryNotes: 'Birçok AB ülkesi, Kanada ve Birleşik Krallık (MHRA 2024) onaylıdır; ABD FDA ruhsat süreci tamamlanmaktadır.',
    references: ['Rigotti et al., JAMA 2023 (ORCA-2)', 'MHRA Cytisine Approval (2024)', 'NICE NG209']
  },
  {
    id: 'flumazenil',
    genericName: 'Flumazenil',
    brandNamesTR: ['Anexate (Türkiye’de hastane acil/anestezi stoklarında mevcut!)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'emergency_antidote',
    regionalApprovals: 'FDA, EMA ve TİTCK tarafından iatrojenik (prosedürel) benzodiazepin sedasyonunu veya izole aşırı dozu geri çevirmek için hastane içi IV antidot olarak onaylıdır.',
    indications: ['Prosedürel Benzodiazepin Sedasyonunun Geri Çevrilmesi', 'Seçilmiş İzole İatrojenik/Pediatrik Benzodiazepin Aşırı Dozu'],
    startingDose: '0.2 mg IV 15-30 saniyede (gereğinde 1 dk arayla 0.1 - 0.2 mg tekrarlar)',
    targetDose: '0.5 - 1 mg toplam IV doz',
    maxDose: '3 mg (1 saat içinde — tekrar sedasyon gelişebilir çünkü flumazenil çok kısa etkilidir!)',
    halfLife: '40 - 80 dakika (tüm benzodiazepinlerden ÇOK DAHA KISA!)',
    metabolismEnzymes: ['Karaciğer esteraz hidrolizi (çok hızlı klirens)'],
    receptorProfile: [
      { target: 'GABA-A Benzodiazepin Bağlanma Bölgesi (Kompetitif Antagonist)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Benzodiazepin ve Z-ilaçlarının sedatif etkisini hızla tersine çevirir' }
    ],
    commonSideEffects: ['Ajitasyon, panik ve bulantı', 'Resedasyon (etki 1 saatte geçince hastanın tekrar solunum depresyonuna girmesi!)', 'ÖLÜMCÜL DİRENÇLİ STATUS EPİLEPTİKUS VE VENTRİKÜLER ARİTMİ (riskli hastada!)'],
    blackBoxWarnings: [
      'HAYATİ ACİL KONTRENDİKASYON (FDA Kutu Uyarısı): Karışık (polidrug) aşırı dozda — özellikle TRİSİKLİK ANTİDEPRESAN (TSA) alımı şüphesinde — VEYA kronik benzodiazepin kullanan/nöbet eşiği düşük hastalarda flumazenil verilmesi DİRENÇLİ ÖLÜMCÜL NÖBETLERİ VE KARDİYAK ARRESTİ TETİKLER! Şüpheli çoklu intihar vakasında HAVA YOLU DESTEĞİ (destekleyici bakım) esastır, rutinde flumazenil VERİLMEZ!'
    ],
    monitoringLabs: ['Sürekli kardiyak EKG (QRS > 100 ms varsa TSA dışlanmadan ASLA verilmez!), puls oksimetri ve en az 2 saat resedasyon gözlemi.'],
    pregnancyLactation: 'Yalnızca hayat kurtarıcı akut prosedürel/iyatrojenik endikasyonda kullanılır.',
    clinicalPearls: [
      'Psikiyatri acilinde en önemli toksikoloji kurallarından biri: İntihar amaçlı ilaç içen hastada benzodiazepinle birlikte TSA/bupropion/tramadol olma ihtimali nedeniyle flumazenil rutinde KONTRENDİKEDİR—destekleyici solunum yönetimi güvenlidir!'
    ],
    formulationsTR: 'TR\'de 0.5 mg / 5 mL ve 1 mg / 10 mL IV ampul (Anexate) formları hastane kullanımındadır.',
    regulatoryNotes: 'FDA / EMA / TİTCK onaylı hastane acil antidotu (kesin kontrendikasyon kurallarıyla).',
    references: ['FDA DailyMed: Flumazenil', 'TR KÜB: Anexate', 'Goldfrank Toxicologic Emergencies']
  },
  {
    id: 'thiamine',
    genericName: 'Tiamin (Vitamin B1)',
    brandNamesTR: ['Benerva / Bemiks / Magnezyum-B1 veya Saf IV Tiamin Müstahzarları (TR’de mevcut)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'emergency_antidote',
    regionalApprovals: 'Tüm uluslararası kılavuzlarda (EFNS, NICE CG100, ASAM) Wernicke Ensefalopatisi ve Korsakoff Psikozu önleme/tedavisinde standart hayati acil tedavidir.',
    indications: ['Wernicke Ensefalopatisi (ACİL YÜKSEK DOZ IV!)', 'Alkol Kullanım Bozukluğu / Malnütrisyon / Hiperemezis Gravidarumda Profilaksi'],
    startingDose: 'ŞÜPHELİ WERNİCKE ACİLİ: 500 mg IV (100 mL SF içinde ≥30 dk infüzyonla) günde 3 kez 2–3 gün → ardından 250 mg IV/IM günde 1 kez 3–5 gün!',
    targetDose: 'Profilaksi (stabil ayaktan/detoks): 100 - 300 mg/gün PO (yüksek riskte parenteral 250 mg IM/IV tercih edilir çünkü alkol enteral emilimi bozar!)',
    maxDose: '1500 mg/gün IV (Wernicke şüphesinde)',
    halfLife: 'Biyolojik depolar ~2 - 3 haftada tükenebilir',
    metabolismEnzymes: ['Karbonhidrat metabolizmasında (pirüvat dehidrogenaz, transketolaz) zorunlu TPP kofaktörü'],
    receptorProfile: [
      { target: 'Tiamin Pirofosfat (TPP) Mitokondriyal Kofaktör', affinity: 'Son Derece Yüksek', clinicalEffect: 'Mamiller cisimcikler, talamus ve periakuaduktal gri maddede akut nöronal nekrozu önler' }
    ],
    commonSideEffects: ['Son derece güvenlidir; nadiren hızlı IV bolusta hafif flushing veya çok nadir anafilaksi (bu nedenle ≥30 dk yavaş infüzyon önerilir)'],
    blackBoxWarnings: [
      'HAYATİ HİPOGLİSEMİ KURALI: Alkolik/malnütrisyonlu hastada tiamin verilmesi geciktirilmeden IV/IM uygulanmalıdır; ANCAK hastada hayatı tehdit eden HİPOGLİSEMİ varsa dekstroz infüzyonu tiamin bulunana kadar ASLA DURDURULMAZ/GECİKTİRİLMEZ—glukozla eşzamanlı veya hemen ardından verilir!'
    ],
    monitoringLabs: ['Klinik triad (konfüzyon, ataksi, oftalmopleji/nistagmus — yalnızca %10-20 olguda tamdır!), kan şekeri, magnezyum (hipomagnezemi tiamin kofaktör dönüşümünü bozduğu için mutlaka replase edilmelidir!).'],
    pregnancyLactation: 'Gebelikte ve emzirmede genellikle güvenli ve esastır (özellikle hiperemezis gravidarumda Wernicke ensefalopatisini önlemede hayati önem taşır; nadir IV anafilaksi riskine karşı yavaş infüzyon ve klinik izlem önerilir).',
    clinicalPearls: [
      'Wernicke en sık atlanan acildir; hastada yalnızca açıklanamayan konfüzyon, taşikardi veya dengesizlik olsa bile yüksek doz IV tiamin + Magnezyum sülfat derhal başlanmalıdır.'
    ],
    formulationsTR: 'TR\'de parenteral B kompleks ve oral B1 (250 mg tablet vb.) formları mevcuttur; yüksek tekli IV tiamin stok durumu hastane eczanesinden doğrulanmalıdır.',
    regulatoryNotes: 'EFNS / NICE CG100 / ASAM birinci basamak hayati standart tedavi.',
    references: ['EFNS Wernicke Encephalopathy Guidelines', 'NICE CG100 Alcohol-Use Disorders']
  },
  {
    id: 'dantrolene',
    genericName: 'Dantrolen',
    brandNamesTR: ['Dantrium / Revonto / Ryanodex (Türkiye’de hastane acil/ameliyathane stokları — TİTCK’ten teyit edilir)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'emergency_antidote',
    regionalApprovals: 'FDA/EMA/ulusal acil stoklarında Malign Hipertermi ve ağır Nöroleptik Malign Sendrom (NMS) kas rijiditesi tedavisinde kritik hayat kurtarıcı antidottur.',
    indications: ['Ağır Nöroleptik Malign Sendrom (NMS — ekstrem hipertermi/rijidite/rabdomiyoliz, off-label kılavuz standartı)', 'Malign Hipertermi (onaylı)'],
    startingDose: '1 - 2.5 mg/kg hızlı IV (yanıta göre tekrarlanarak)',
    targetDose: '1 - 2.5 mg/kg IV her 6 saatte bir (veya stabilizasyon sonrası oral geçiş)',
    maxDose: '10 mg/kg/gün IV (kümülatif; ağır hepatotoksisite riski nedeniyle yalnızca yoğun bakım gözetiminde)',
    halfLife: '~4 - 8 saat (IV)',
    metabolismEnzymes: ['CYP3A4 / Hepatik 5-hidroksilasyon'],
    receptorProfile: [
      { target: 'İskelet Kası Sarkoplazmik Retikulum RYR1 (Ryanodin Reseptör Antagonisti)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Kas liflerinden Ca2+ salınımını doğrudan bloke ederek ısı üretimini ve rabdomiyolizi durdurur' }
    ],
    commonSideEffects: ['Kas güçsüzlüğü / solunum kası zayıflığı', 'Doz bağımlı HEPATOTOKSİSİTE', 'Flebit (klasik mannitol bazlı Dantrium yüksek hacim gerektirir)', 'Sedasyon'],
    blackBoxWarnings: ['ÖLÜMCÜL HEPATOTOKSİSİTE (özellikle uzun oral kullanımda ve >400 mg/gün); kalsiyum kanal blokerleri (özellikle VERAPAMİL/DİLTİAZEM) ile birlikte IV dantrolen HİPERKALEMİ VE KARDİYAK KOLLAPS yapabilir!'],
    monitoringLabs: ['Yoğun bakım şartları, CK, miyoglobinüri/böbrek fonksiyonu, AST/ALT, elektrolitler (K+) ve arter kan gazı.'],
    pregnancyLactation: 'Yalnızca hayat kurtarıcı malign hipertermi / ağır NMS acilinde yarar-risk gözetilerek kullanılır.',
    clinicalPearls: [
      'NMS tedavisinde ilk basamak TÜM dopamin blokerlerini derhal kesmek + agresif hidrasyon/soğutma + IV benzodiazepinlerdir; ağır/refrakter ateş ve kurşun boru rijiditede IV Dantrolen (ve/veya oral/NG Bromokriptin) eklenir.'
    ],
    formulationsTR: 'TR\'de ameliyathane/yoğun bakım acil antidot stoklarında (IV flakon) bulunabilir; erişim hastane eczanesinden doğrulanmalıdır.',
    regulatoryNotes: 'Malign Hipertermide onaylı; ağır NMS yoğun bakım kılavuzlarında standart acil tedavidir.',
    references: ['Maudsley Prescribing Guidelines (NMS Section)', 'FDA DailyMed: Dantrium IV']
  },
  {
    id: 'bromocriptine',
    genericName: 'Bromokriptin',
    brandNamesTR: ['Parlodel (Türkiye’de mevcut!)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'emergency_antidote',
    regionalApprovals: 'FDA/EMA/TİTCK hiperprolaktinemi ve Parkinson onaylıdır; ağır Nöroleptik Malign Sendromda (NMS) merkezi dopamin tonusunu geri kazandırmak için standart ek yoğun bakım ajanıdır.',
    indications: ['Orta-Ağır Nöroleptik Malign Sendrom (NMS — oral/NG merkezi D2 restorasyonu)', 'Prolaktinoma / Akromegali (onaylı)'],
    startingDose: 'NMS: 2.5 mg PO/NG günde 2-3 kez (yemekle/süt tüpüyle)',
    targetDose: 'NMS: 2.5 - 10 mg günde 3 kez (ateş ve rijidite çözülene kadar)',
    maxDose: 'NMS: ~30 - 40 mg/gün (kademeli olarak 10+ gün boyunca azaltılarak kesilir — ani kesmede NMS nüksedebilir!)',
    halfLife: '~6 - 15 saat',
    metabolismEnzymes: ['CYP3A4 (ana yol — makrolidler/azollerle toksik artış!)'],
    receptorProfile: [
      { target: 'Merkezi Dopamin D2 Agonisti (Ergot Alkaloidi)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Antipsikotiğin hipotalamik ve nigrostriatal D2 blokajını doğrudan geri çevirir' }
    ],
    commonSideEffects: ['Ağır hipotansiyon', 'Bulantı ve kusma (aspirasyon riski!)', 'Altta yatan psikozu alevlendirme', 'Nadir retroperitoneal/pulmoner fibrozis (uzun ergot kullanımında)'],
    blackBoxWarnings: ['Kontrolsüz hipertansiyon ve postpartum periyodda inme/nöbet/MI riski nedeniyle laktasyon kesimi için KULLANILMAZ; kusma nedeniyle NMS hastasında hava yolu korunmalıdır!'],
    monitoringLabs: ['Kan basıncı, ateş, CK, rijidite, bilincin açıklığı (NG yolu) ve psikoz bulguları.'],
    pregnancyLactation: 'Anne sütünü keser; psikiyatrik prolaktin düşürmede kabergolin genellikle endokrinolojiye bırakılır, akut NMS dışında emzirmede kullanılmaz.',
    clinicalPearls: [
      'NMS düzeldiğinde bromokriptin hemen değil en az 7–10 gün devam ettirilip kademeli azaltılmalıdır; aksi takdirde rezidüel depo/uzun etkili antipsikotik NMS\'yi yeniden tetikleyebilir!'
    ],
    formulationsTR: 'TR\'de 2.5 mg tablet (Parlodel) mevcuttur.',
    regulatoryNotes: 'Endokrin onaylı; NMS\'de kılavuz destekli off-label acil tedavidir.',
    references: ['Maudsley Prescribing Guidelines (NMS)', 'TR KÜB: Parlodel']
  },
  {
    id: 'sodium_bicarbonate',
    genericName: 'Sodyum Bikarbonat (IV — TSA Kardiyotoksisite Antidotu)',
    brandNamesTR: ['%8.4 Sodyum Bikarbonat IV Ampul/Flakon (Tüm acil servislerde mevcut)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    clinicalStatus: 'emergency_antidote',
    regionalApprovals: 'Tüm uluslararası toksikoloji ve acil tıp kılavuzlarında (AHA, ACMT, TPD Acil) Trisiklik Antidepresan (TSA — amitriptilin, klomipramin, desipramin, maprotilin) aşırı dozu kardiyotoksisitesinde İLK SIRA HAYAT KURTARICI ANTİDOTTU.',
    indications: ['TSA (ve Diphenhydramine/Bupropion bazı Na+ kanal blokerleri) Aşırı Dozunda QRS > 100 ms, Ventriküler Aritmi veya Dirençli Hipotansiyon'],
    startingDose: '1 - 2 mEq/kg IV bolus (erişkinde tipik olarak 1–2 ampul [50–100 mEq] hızlı IV)',
    targetDose: 'QRS < 100 ms olana ve arteriyel kan pH 7.45 - 7.55 (aşırı alkalemi < 7.55!) hedefini tutturana kadar tekrar bolus ve ardından 150 mEq / 1 L D5W infüzyonu',
    maxDose: 'Arteriyel pH > 7.55 - 7.60 üzerine çıkarılmamalı ve serum Na+ / K+ yakından izlenmelidir!',
    halfLife: 'Akut fizyolojik asit-baz ve sodyum yükü etkisi dakikalar içindedir',
    metabolismEnzymes: ['Biyokimyasal tampon + Yüksek ekstrasellüler Na+ gradienti'],
    receptorProfile: [
      { target: 'Kardiyak Hızlı Sodyum (Nav1.5) Kanalları + Serum pH Yükseltme', affinity: 'Son Derece Yüksek', clinicalEffect: '1) Ekstrasellüler Na+ yüküyle TSA blokajını yarışmalı aşar; 2) Alkalemi TSA’nın plazma proteinlerine bağlanmasını artırarak serbest kardiyotoksik fraksiyonu düşürür!' }
    ],
    commonSideEffects: ['Aşırı alkalemi (pH > 7.55 — oksijen ayrışmasını bozar)', 'Hipokalemi (alkaloz K+\'u hücre içine sokar!)', 'Hipernatremi ve sıvı yüklenmesi'],
    blackBoxWarnings: ['QRS genişlemesi > 100 ms veya AVR derivasyonunda R dalgası > 3 mm görülen TSA intihar vakasında fizostigmin KESİNLİKLE KONTRENDİKEDİR (asistol yapar!) — yalnızca Sodyum Bikarbonat + BZD (nöbet) + Lipid emülsiyonu kurtarıcıdır!'],
    monitoringLabs: ['Sürekli EKG monitörizasyonu (QRS süresi, AVR R dalgası), arteriyel/venöz kan gazı (pH 7.45-7.55), serum K+ ve Na+!'],
    pregnancyLactation: 'Acil resüsitasyonda hayati endikasyon.',
    clinicalPearls: [
      'Ağır TSA aşırı dozunda ölümün birincil nedeni Na+ kanal blokajına bağlı geniş kompleks taşikardi ve hipotansiyondur; Flumazenil ve Fizostigmin yasaktır, sodyum bikarbonat hayat kurtarır.'
    ],
    formulationsTR: 'Tüm TR acil servis ve yoğun bakımlarında %8.4 IV ampul/flakon mevcuttur.',
    regulatoryNotes: 'ACMT / AHA Toksikoloji Resüsitasyon 1. Sıra Standart Antidot.',
    references: ['AHA Toxicology Resuscitation Guidelines (2023)', 'Body et al., Emerg Med J (TCA QRS >100 ms)']
  },
  {
    id: 'dextromethorphan_quinidine',
    genericName: 'Dekstrometorfan / Kinidin',
    brandNamesTR: ['Nuedexta (ABD FDA onaylı — AB pazarlama yetkisi sonradan geri çekilmiş; TR’de yok)'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2010): Psödobulber Afekt (PBA — kontrolsüz ağlama/gülme atakları) için onaylı; EMA onayı şirket talebiyle geri çekilmiş olup TR\'de mevcut değildir.',
    indications: ['Psödobulber Afekt (PBA — ALS, MS, inme veya TBH zemininde patolojik ağlama/gülme)'],
    startingDose: 'İlk 7 gün: Günde 1 kez 20 mg dekstrometorfan / 10 mg kinidin kapsül',
    targetDose: '8. günden itibaren: Her 12 saatte 1 kapsül (40 mg / 20 mg/gün)',
    maxDose: '2 kapsül/gün (kinidin yalnızca düşük doz CYP2D6 inhibitörüdür)',
    halfLife: 'Dekstrometorfan ~13 saat (kinidinle); Kinidin ~6 - 8 saat',
    metabolismEnzymes: ['CYP2D6 (kinidin tarafından bloke edilir) & CYP3A4'],
    receptorProfile: [
      { target: 'NMDA Antagonisti & Sigma-1 Agonisti (Dekstrometorfan)', affinity: 'Orta', clinicalEffect: 'Beyin sapı/kortikobulber afektif deşarj eşiğini stabilize eder' }
    ],
    commonSideEffects: ['İshal ve baş dönmesi', 'Öksürük ve kusma', 'Düşme (demanslı hastalarda dikkat)', 'Nadir kinidin ilişkili trombositopeni ve QTc uzaması'],
    blackBoxWarnings: ['QTc uzaması, Torsades de Pointes, AV blok, kinidin ilişkili trombositopeni/hipersensitivite ve 14 gün içinde MAOI ile Serotonin Sendromu KONTRENDİKASYONU!'],
    monitoringLabs: ['Başlangıç ve riskli hastada EKG (QTc), trombosit sayısı (döküntü/peteşi varsa), CYP2D6 etkileşimleri ve düşme riski.'],
    pregnancyLactation: 'Gebelik ve emzirmede veriler sınırlıdır.',
    clinicalPearls: [
      'PBA depresyondan farklıdır: hasta üzgün değilken dahi saniyeler içinde uygunsuz/kontrolsüz ağlama veya gülme nöbeti yaşar (duygu-ifade ayrışması). Kinidin olmadan tekli dekstrometorfan çok hızlı yıkıldığı için kinidinle kombine edilmiştir.'
    ],
    formulationsTR: 'TR ve AB\'de aktif ticari bulunurluğu yoktur.',
    regulatoryNotes: 'FDA onaylı (PBA); EMA/TR onayı yoktur.',
    references: ["Dextromethorphan plus ultra low-dose quinidine reduces pseudobulbar affect (2010) · PMID: 20839238 · DOI: 10.1002/ana.22093", "Randomized, controlled trial of dextromethorphan/quinidine for pseudobulbar affect in multiple sclerosis (2006) · PMID: 16634036", "Treatment of pseudobulbar affect in ALS with dextromethorphan/quinidine: a randomized trial (2004) · PMID: 15505150"]
  },
  {
    id: 'lecanemab',
    genericName: 'Lekanemab',
    brandNamesTR: ['Leqembi (FDA, MHRA ve Nisan 2025 EMA onaylı — TR’de rutin SGK/ticari erişim henüz sınırlı/yok)'],
    drugClass: 'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA Tam Onay (tedavi öncesi APOE4 testi ve ARIA risk danışmanlığı önerilir; test yokluğu veya APOE4 homozigotluğu ABD etiketinde mutlak yasak değildir); Avrupa Komisyonu / EMA (Nisan 2025) ve MHRA tarafından YALNIZCA APOE4 non-carrier (0 kopya) veya heterozigot (1 kopya) erken Alzheimer hastaları için onaylanmıştır (APOE4 homozigotları EMA/MHRA kapsamı dışındadır); TİTCK rutin erişimi henüz tamamlanmamıştır.',
    indications: ['Erken Evre Alzheimer Hastalığı (Hafif Kognitif Bozukluk [MCI] veya Hafif Demans — amiloid pozitifliği PET/BOS ile kanıtlı!)'],
    startingDose: '10 mg/kg IV infüzyon 2 haftada bir (yaklaşık 1 saatlik infüzyon)',
    targetDose: '10 mg/kg IV her 2 haftada bir (Clarity AD: 18 ayda CDR-SB değişimi 1,21 vs 1,66; fark −0,45 puan)',
    maxDose: '10 mg/kg her 2 haftada bir',
    halfLife: '~5 - 7 gün',
    metabolismEnzymes: ['Monoklonal IgG1 antikor proteolitik katabolizması (CYP450 etkileşimi yok)'],
    receptorProfile: [
      { target: 'Çözünür Amiloid-Beta (Aβ) Protofibrilleri', affinity: 'Son Derece Yüksek', clinicalEffect: 'Beyin amiloid plak yükünü temizleyerek erken klinik progresyonu mütevazı düzeyde yavaşlatır (iyileştirmez/durdurmaz!)' }
    ],
    commonSideEffects: ['İnfüzyon reaksiyonları (~%26)', 'ARIA-E (beyin vazojenik ödemi — ~%12.6)', 'ARIA-H (serebral mikrohemoraji/yüzeysel sideroz — ~%17.3)', 'Baş ağrısı'],
    blackBoxWarnings: [
      'ARIA (AMİLOİD İLİŞKİLİ GÖRÜNTÜLEME ANORMALLİKLERİ — FDA Kutu Uyarısı): Ölümcül olabilen beyin ödemi (ARIA-E) ve beyin kanaması (ARIA-H)! APOE4 homozigot (2 kopya) hastalarda risk en yüksektir: FDA tedavi öncesi APOE4 testi ve risk danışmanlığı önerir (homozigotları otomatik yasaklamaz); EMA (Nisan 2025) ve MHRA ise homozigotları HARİÇ TUTAR (yalnızca 0 veya 1 kopya)! ANTİKOAGÜLAN kullananlarda veya tPA trombolizi sırasında ağır ölümcül beyin kanaması riski nedeniyle yüksek tedbir/kaçınma şarttır!'
    ],
    monitoringLabs: ['ZORUNLU: Başlangıç APOE4 genotiplemesi, PET/BOS amiloid teyidi, bazal beyin MRG + FDA (28 Ağustos 2025 güncellemesi) ve EMA uyarınca 3., 5., 7. ve 14. infüzyonlar öncesi planlı seri beyin MRG + semptom şüphesinde acil MRG takibi!'],
    pregnancyLactation: 'Geriatrik popülasyon endikasyonudur.',
    clinicalPearls: [
      'Klinik beklenti dürüstçe yönetilmelidir: Lekanemab hastalığı iyileştirmez veya durdurmaz; Clarity AD çalışmasında 18 ayda 18 puanlık CDR-SB ölçeğinde −0,45 puanlık ortalama fark (1,21 vs 1,66) sağlamıştır. Çalışmaya özgü göreceli skor farkları farklı kohortlara veya garantili kazanılmış ay süresine genellenmemelidir.'
    ],
    formulationsTR: 'TR\'de henüz yaygın geri ödeme/ticari ruhsatı bulunmamaktadır.',
    regulatoryNotes: 'FDA (28 Ağustos 2025 güncellemesiyle 3. infüzyon öncesi MRG eklendi; homozigotlara danışmanlıkla açık) vs EMA (Nisan 2025) & MHRA (APOE4 ≤1 kopya kısıtlı) düzenlemeleri farklılaşır.',
    references: ['FDA Safety Update: Leqembi Pre-3rd-Infusion MRI (August 28, 2025)', 'FDA DailyMed: Leqembi', 'EMA Decision on Leqembi (April 2025)', 'Clarity AD Trial (van Dyck et al., NEJM 2023)']
  },
  {
    id: 'donanemab',
    genericName: 'Donanemab',
    brandNamesTR: ['Kisunla (FDA 2024, MHRA ve 2025 EMA onaylı — TR’de rutin ticari erişim yok)'],
    drugClass: 'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2024; APOE4 testi/danışmanlık şartlı, homozigotları dışlamaz), MHRA ve EMA/EC (2025 — modifiye yavaş titrasyonla APOE4 0 veya 1 kopya hastalar için) erken semptomatik Alzheimer onaylıdır; TİTCK rutin geri ödeme/erişimi henüz yoktur.',
    indications: ['Erken Semptomatik Alzheimer Hastalığı (MCI veya Hafif Demans — amiloid patolojisi doğrulanmış)'],
    startingDose: 'Modifiye yavaş titrasyon (TRAILBLAZER-ALZ 6): 1. infüzyon 350 mg → 2. infüzyon 700 mg → 3. infüzyon 1050 mg → 4. ve sonrası 1400 mg 4 haftada bir IV',
    targetDose: '1400 mg IV her 4 haftada bir (amiloid plaklar PET\'te temizlendiğinde tedavi kesilebilir!)',
    maxDose: '1400 mg her 4 haftada bir (sınırlı kür konsepti — plak temizlenince durdurulabilir)',
    halfLife: '~12 gün',
    metabolismEnzymes: ['Monoklonal antikor proteolitik katabolizması'],
    receptorProfile: [
      { target: 'N3pG Modifiye İnfolübl Amiloid-Beta Plakları', affinity: 'Son Derece Yüksek', clinicalEffect: 'Plakları hızla temizleyip erken progresyonu mütevazı yavaşlatır' }
    ],
    commonSideEffects: ['ARIA-E (~%24 klasik dozda; TRAILBLAZER-ALZ 6 yavaş titrasyonda ~%14’e düşmüştür)', 'ARIA-H (mikrokanama)', 'İnfüzyon reaksiyonları', 'Baş ağrısı'],
    blackBoxWarnings: [
      'ARIA (FDA Kutu Uyarısı): Ölüme yol açabilen serebral ödem ve hemoraji; FDA başlangıç öncesi APOE4 testi ve risk danışmanlığı ister (homozigotları dışlamaz), EMA ve MHRA ise APOE4 homozigotlarını (2 kopya) hariç tutmuştur; antikoagülan/trombolitiklerle kanama riski yüksektir.'
    ],
    monitoringLabs: ['ZORUNLU APOE4 testi, amiloid PET/BOS, bazal beyin MRG + 2., 3., 4. ve 7. infüzyonlar öncesi beyin MRG izlemi.'],
    pregnancyLactation: 'Geriatrik popülasyon ilacıdır.',
    clinicalPearls: [
      'Lekanemabdan önemli farkları: 4 haftada bir verilir, modifiye yavaş titrasyonla ARIA-E riski belirgin azaltılmıştır ve amiloid PET temizlendiğinde (~12–18 ayda) infüzyon sonlandırılabilir.'
    ],
    formulationsTR: 'TR\'de henüz yaygın ticari piyasada yer almamaktadır.',
    regulatoryNotes: 'FDA + MHRA + EMA (2025, APOE4 ≤1 kopya kısıtlı) onaylı.',
    references: ['FDA DailyMed: Kisunla', 'TRAILBLAZER-ALZ 2 (Sims et al., JAMA 2023)', 'EMA Re-examination Approval (2025)']
  },
  {
    id: 'sodium_oxybate',
    genericName: 'Sodyum Oksibat (ve Düşük Sodyumlu Oksibat)',
    brandNamesTR: ['Xyrem / Xywav (ABD REMS / AB EMA onaylı — TR’de çok kısıtlı özel izin)'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (REMS) ve EMA (Xyrem): Narkolepsi Tip 1/2 katapleksi ve aşırı gündüz uykululuğu için birinci basamak onaylıdır (idiyopatik hipersomni için FDA Xywav onaylı); TR\'de sıkı narkotik özel kontrol/ithalat kapsamındadır.',
    indications: ['Narkolepsi Tip 1 Katapleksi ve Aşırı Gündüz Uykululuğu (AASM Güçlü Öneri)', 'İdiyopatik Hipersomni (Xywav — FDA)'],
    startingDose: '4.5 g/gece (2 eşit bölünmüş doz: 2.25 g yatarken + 2.25 g 2.5–4 saat sonra alarm ile; veya tek doz Lumryz ER)',
    targetDose: '6 - 9 g/gece (haftalık 1.5 g/gece artışlarla)',
    maxDose: '9 g/gece (karaciğer yetmezliğinde yarı doz; yüksek tuz yüküne dikkat: Xyrem 9 g\'da ~1.6 g ekstra sodyum içerir — Xywav\'da %92 daha azdır!)',
    halfLife: '~30 - 60 dakika (çok hızlı emilim/klirens — bu yüzden gece ortası 2. doz gerekir)',
    metabolismEnzymes: ['GHB dehidrogenaz → süksinik semialdehit → Krebs döngüsü (CYP450 değil; valproat GHB dehidrogenazı inhibe ederek düzeyi artırır!)'],
    receptorProfile: [
      { target: 'GABA-B Reseptör Agonisti & GHB Reseptörü', affinity: 'Yüksek', clinicalEffect: 'Derin yavaş dalga (N3) uykusunu konsolide ederek katapleksi ve gündüz uykululuğunu dramatik azaltır' }
    ],
    commonSideEffects: ['Bulantı', 'Enürezis (gece yatak ıslatma!)', 'Uyurgezerlik / kompleks gece davranışları', 'Depresyon ve intihar düşüncesi', 'Yüksek tuz yükü (Xyrem\'de HT/KY riski)'],
    blackBoxWarnings: [
      '1. ÖLÜMCÜL MSS VE SOLUNUM DEPRESYONU (FDA Kutu Uyarısı — REMS): Alkol ve sedatif-hipnotiklerle (benzodiazepin, Z-ilaçları, opioid) BİRLİKTE KULLANIMI KESİNLİKLE KONTRENDİKEDİR!',
      '2. KÖTÜYE KULLANIM / SUİSTİMAL POTANSİYELİ (GHB — Schedule III ilaç / I yasa dışı form).'
    ],
    monitoringLabs: ['Her vizitte solunum/uyku apnesi, depresyon/intihar taraması, enürezis, kan basıncı ve alkol/BZD dışlaması.'],
    pregnancyLactation: 'Gebelik ve emzirmede veriler sınırlıdır; kaçınılır.',
    clinicalPearls: [
      'Hasta ilacı yatak başında YATARKEN içmelidir çünkü 10-15 dakika içinde ani uyku başlar; gece 2. dozun da uyandıktan hemen sonra yatakta alınıp hemen yatılması şarttır.'
    ],
    formulationsTR: 'TR rutin eczane piyasasında yoktur; nadir uyku tıbbı vakalarında özel prosedür gerektirir.',
    regulatoryNotes: 'FDA (REMS) & EMA onaylı narkolepsi temel ilacı; TR\'de rutin bulunmaz.',
    references: ['FDA DailyMed: Xyrem / Xywav', 'AASM Central Disorders of Hypersomnolence Guideline (2021)']
  },
  {
    id: 'riluzole',
    genericName: 'Riluzol',
    brandNamesTR: ['Rilutek (Türkiye’de ALS için mevcut!)'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    clinicalStatus: 'investigational_offlabel',
    regionalApprovals: 'FDA, EMA ve TİTCK yalnızca Amyotrofik Lateral Skleroz (ALS) için onaylamıştır; dirençli OKB, depresyon ve anksiyetede araştırma/off-label glutamaterjik modülatör olarak incelenmiştir (büyük RCT kanıtları karmaşıktır).',
    indications: ['ALS (Onaylı Endikasyon)', 'Dirençli OKB / TRD Ek Tedavisi (Araştırma / Off-label — düşük-orta ve karmaşık RCT kanıtı; rutin standart değildir)'],
    startingDose: '50 mg günde 2 kez (aç karnına: yemekten ≥1 saat önce veya 2 saat sonra)',
    targetDose: '100 mg/gün (50 mg BID)',
    maxDose: '100 mg/gün (CYP1A2 inhibitörleri olan fluvoksamin/siprofloksasinle riluzol toksisitesi artar!)',
    halfLife: '~12 saat',
    metabolismEnzymes: ['CYP1A2 (ANA YOL! Fluvoksaminle düzey yükselir!) & UGT glukuronidasyon'],
    receptorProfile: [
      { target: 'Presinaptik Glutamat Salınım İnhibitörü & EAAT2 Artırıcı', affinity: 'Orta', clinicalEffect: 'Eksitotoksik glutamat aşırılığını azaltır; psikiyatride troriluzol ve riluzol büyük Faz-2/3 çalışmalarında tutarlı birincil sonlanım tutturamamıştır' }
    ],
    commonSideEffects: ['Karaciğer transaminaz (ALT/AST) yüksekliği (~%10-15)', 'Asteni/yorgunluk', 'Bulantı', 'Baş dönmesi', 'Çok nadir interstisyel akciğer hastalığı / nötropeni'],
    blackBoxWarnings: ['HEPATOSELLÜLER KARACİĞER HASARI VE İNTERSTİSYEL PNÖMONİTİ: İlk 3 ayda aylık, ardından 3 ayda bir ALT/AST takibi şarttır; ALT > 5× ULN olursa kesilir.'],
    monitoringLabs: ['Başlangıçta ve ilk 3 ayda AYLIK ALT/AST + CBC; yeni öksürük/dispne olursa akciğer değerlendirmesi; fluvoksamin (CYP1A2!) etkileşim kontrolü.'],
    pregnancyLactation: 'Gebelik ve emzirmede veriler yetersizdir; kaçınılır.',
    clinicalPearls: [
      'OKB\'de küçük açık etiketli serilerde umut vermiş olsa da daha büyük plasebo kontrollü çalışmalarda (ve ön-ilaç troriluzol Faz-3\'te) rutinde güçlü kanıt oluşturamamıştır; bu nedenle psikiyatrik kullanımı kesinlikle araştırma/off-label statüsündedir.'
    ],
    formulationsTR: 'TR\'de 50 mg tablet (Rilutek vb.) ALS hastaları için mevcuttur.',
    regulatoryNotes: 'ALS onaylı; psikiyatride araştırma/off-label statüsündedir.',
    references: ['FDA DailyMed: Rilutek', 'Pittenger et al. (OCD Riluzole RCT)', 'TR KÜB: Rilutek']
  }
];
