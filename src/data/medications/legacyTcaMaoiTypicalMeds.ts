import { Medication } from '../../types';

export const LEGACY_TCA_MAOI_TYPICAL_MEDS: Medication[] = [
  {
    id: 'desipramine',
    genericName: 'Desipramin',
    brandNamesTR: ['Norpramin (ABD/Uluslararası — TR’de aktif ticari bulunurluk sınırlı/yok)'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA erişkin MDB onaylı; imipraminin aktif sekonder amin metabolitidir; TR\'de aktif ticari müstahzarı bulunmamaktadır.',
    indications: ['Major Depresif Bozukluk (MDB)', 'Nöropatik Ağrı / Dirençli DEHB (off-label 3. sıra)'],
    startingDose: '25 - 50 mg/gün (yaşlı/ergende 10-25 mg/gün)',
    targetDose: '100 - 200 mg/gün (terapötik plazma düzeyi ~125-300 ng/mL)',
    maxDose: '300 mg/gün (yatan hastada sıkı EKG takibiyle)',
    halfLife: '12 - 27 saat',
    metabolismEnzymes: ['CYP2D6 (ana yol — güçlü CYP2D6 inhibitörleri toksisiteye yol açar!)'],
    receptorProfile: [
      { target: 'NET (Norepinefrin Taşıyıcı)', affinity: 'Son Derece Yüksek', clinicalEffect: 'En yüksek NET selektiviteli klasik TSA' },
      { target: 'M1 Muskarinik & H1 Histamin', affinity: 'Orta', clinicalEffect: 'Amitriptilin/imipramine göre daha az sedatif ve daha az antikolinerjik; ancak kardiyak Na+ kanal blokajı yüksektir!' }
    ],
    commonSideEffects: ['Taşikardi ve ortostatik hipotansiyon', 'Ağız kuruluğu ve kabızlık', 'Terleme ve tremor', 'Uykusuzluk veya hafif sedasyon'],
    blackBoxWarnings: ['Genç bireylerde (≤24 yaş) intihar riski artışı (FDA Kutu Uyarısı); aşırı dozda QRS > 100 ms ile ölümcül ventriküler aritmi ve nöbet riski (diğer TSA\'lardan daha yüksek ani kardiyak risk!).'],
    monitoringLabs: ['Başlangıç ve yüksek dozda EKG (PR, QRS, QTc), kan basıncı, terapötik ilaç düzeyi (TDM) ve CYP2D6 etkileşimleri.'],
    pregnancyLactation: 'Gebelikte ve emzirmede veriler sınırlıdır; genellikle nortriptilin veya SSRI tercih edilir.',
    clinicalPearls: [
      'Aşırı dozda (overdose) kardiyotoksisitesi yüksek olduğu için aktif intihar riski olan hastalarda asla yüksek miktarlarda reçete edilmemelidir (Acil antidot: IV Sodyum Bikarbonat).'
    ],
    formulationsTR: 'Türkiye piyasasında aktif ticari preparatı bulunmamaktadır.',
    regulatoryNotes: 'FDA onaylı; 2./3. sıra TSA ajanı.',
    references: ['FDA DailyMed: Desipramine', 'Maudsley Prescribing Guidelines 14th Ed.']
  },
  {
    id: 'protriptyline',
    genericName: 'Protriptilin',
    brandNamesTR: ['Vivactil (ABD — TR ruhsatlı preparatı yok)'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    clinicalStatus: 'historical_restricted',
    regionalApprovals: 'FDA eski MDB onaylı (sekonder amin aktive edici TSA); güncel pratikte nadir kullanılır ve TR\'de ruhsatlı değildir.',
    indications: ['Major Depresif Bozukluk (tarihsel / 3. sıra aktive edici TSA)'],
    startingDose: '5 mg günde 3 kez (15 mg/gün)',
    targetDose: '15 - 40 mg/gün (bölünmüş doz — gece uyku bozabileceği için gündüz verilir)',
    maxDose: '60 mg/gün',
    halfLife: '54 - 92 saat (en uzun yarı ömürlü TSA!)',
    metabolismEnzymes: ['CYP2D6', 'Hepatik N-demetilasyon'],
    receptorProfile: [
      { target: 'NET > SERT', affinity: 'Yüksek', clinicalEffect: 'Aktive edici / uyanıklık artırıcı profil' },
      { target: 'Muskarinik M1 & Kardiyak Na+ Kanalları', affinity: 'Yüksek', clinicalEffect: 'Güçlü antikolinerjik ve yüksek taşikardi/aritmi riski' }
    ],
    commonSideEffects: ['Belirgin ağız kuruluğu, bulanık görme, kabızlık', 'Uykusuzluk ve anksiyete artışı', 'Taşikardi ve iletim blokları'],
    blackBoxWarnings: ['Genç erişkinlerde intihar riski artışı (FDA Kutu Uyarısı); aşırı dozda ağır kardiyak aritmi ve nöbet riski.'],
    monitoringLabs: ['Başlangıç ve kontrol EKG, kalp hızı, dar açılı glokom / prostatizm taraması.'],
    pregnancyLactation: 'Gebelik ve laktasyon güvenlik verisi çok sınırlıdır; kaçınılır.',
    clinicalPearls: [
      'TSA\'lar içinde en uzun yarılanma ömrüne (~3-4 gün) sahip olanlardandır ve H1 afinitesi düşük olduğu için sedasyon yerine uykusuzluk yapabilir.'
    ],
    formulationsTR: 'TR piyasasında mevcut değildir.',
    regulatoryNotes: 'Klasik tarihsel TSA; güvenli SSRI/SNRI seçenekleri nedeniyle güncel kullanımı son derece nadirdir.',
    references: ['FDA DailyMed: Protriptyline', 'Stahl Essential Psychopharmacology']
  },
  {
    id: 'tranylcypromine',
    genericName: 'Tranilsipromin',
    brandNamesTR: ['Parnate (ABD/AB — TR’de yalnızca yurt dışı ilaç temin yoluyla özel kullanım)'],
    drugClass: 'MAOI',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA, MHRA ve birçok AB ülkesinde dirençli/atipik depresyon için onaylıdır; TR rutin eczane piyasasında yoktur (özel ithalat kapsamı).',
    indications: ['Tedaviye Dirençli Major Depresyon (TRD) ve Atipik Özellikli Depresyon (diğer tedavilere yanıtsız)'],
    startingDose: '10 mg günde 2 kez (sabah ve öğle — uykusuzluk nedeniyle akşam geç verilmez)',
    targetDose: '30 - 60 mg/gün (yavaş haftalık artışlarla)',
    maxDose: '60 mg/gün (dirençli uzman pratiğinde nadiren daha yüksek dozlar literatürde bildirilmiştir)',
    halfLife: '~2.5 saat (ANCİKL/GERİ DÖNÜŞÜMSÜZ MAO inhibisyonu nedeniyle farmakodinamik etki kesildikten sonra 14 gün sürer!)',
    metabolismEnzymes: ['Karaciğerde hızla metabolize olur; temel risk sistemik MAO-A ve MAO-B irreversibl inhibisyonudur'],
    receptorProfile: [
      { target: 'MAO-A & MAO-B (İrreversibl Non-selektif İnhibitör)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Serotonin, NE ve dopamini güçlü biçimde artırır; hafif amfetamin benzeri salıcı/uyarıcı özellik taşır' }
    ],
    commonSideEffects: ['Belirgin ortostatik hipotansiyon (paradoksal hipertansif kriz dışı rutin yan etki!)', 'Uykusuzluk', 'Ağız kuruluğu', 'Cinsel işlev bozukluğu', 'Ödem'],
    blackBoxWarnings: [
      '1. TİRAMİN HİPERTANSİF KRİZİ ("Cheese Reaction"): Yıllanmış peynir, tütsülenmiş/kürlenmiş etler, fıçı bira, fermente soya ürünleriyle ölümcül hipertansif kriz ve inme riski!',
      '2. SEROTONİN SENDROMU: Tüm SSRI, SNRI, TSA (klomipramin/imipramin), meperidin, tramadol, dekstrometorfan, linezolid ve IV metilen mavisi ile BİRLİKTE KULLANIMI KESİNLİKLE KONTRENDİKEDİR! İlaç değişiminde ≥14 gün (fluoksetin sonrası ≥5 hafta!) arınma şarttır.',
      '3. ≤24 yaş intihar riski uyarısı.'
    ],
    monitoringLabs: ['Her vizitte ortostatik kan basıncı, sıkı diyet ve OTC ilaç (dekstrometorfan, psödoefedrin/fenilefrin!) eğitimi, kesme/başlama washout takvimi.'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır; hipertansif kriz ve plasental vazokonstriksiyon riskleri nedeniyle genellikle kaçınılır.',
    clinicalPearls: [
      'Eski tiramin listelerine kıyasla modern gıda işlemede birçok taze süt ürünü/pastörize peynir güvenlidir; ancak hasta olgunlaştırılmış peynir, fermente et/balık ve fıçı biradan KESİNLİKLE kaçınmalıdır.',
      'Paradoksal olarak günlük pratikte en sık doz kısıtlayan yan etki hipertansiyon değil ortostatik hipotansiyondur; akşam üzeri dozu uyku bozar.'
    ],
    formulationsTR: 'TR\'de ticari müstahzarı yoktur; yalnızca TİTCK yurt dışı ilaç temin listesi/uzman raporu çerçevesinde değerlendirilir.',
    regulatoryNotes: 'FDA & MHRA onaylı; yüksek ilaç/diyet etkileşim riski nedeniyle yalnızca deneyimli merkezlerce kullanılır.',
    references: ['FDA DailyMed: Parnate', '2022 International Consensus on MAOIs (Van den Eynde et al., CNS Spectr)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'phenelzine',
    genericName: 'Fenelzin',
    brandNamesTR: ['Nardil (ABD/İngiltere/Kanada — TR’de rutin ruhsatlı değil)'],
    drugClass: 'MAOI',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA, MHRA ve Kanada\'da atipik/dirençli depresyon ve dirençli sosyal fobi/panik için onaylı; zaman zaman küresel tedarik kısıtları yaşanmıştır; TR\'de rutin satışı yoktur.',
    indications: ['Tedaviye Dirençli Depresyon (özellikle Atipik Depresyon)', 'Dirençli Sosyal Anksiyete ve Panik Bozukluk (kılavuz 3. sıra)'],
    startingDose: '15 mg günde 3 kez (veya 15 mg/gün başlanıp 45 mg/gün\'e çıkılır)',
    targetDose: '45 - 75 mg/gün (2-3 bölünmüş doz)',
    maxDose: '90 mg/gün (45 mg/gün altı genelde yetersiz MAO inhibisyonu sağlar)',
    halfLife: '~11.6 saat (farmakodinamik etki ~14 gün)',
    metabolismEnzymes: ['MAO tarafından asetilasyon ve oksidasyon (kendi kendini metabolize eder)'],
    receptorProfile: [
      { target: 'MAO-A & MAO-B (İrreversibl İnhibitör) + GABA-Transaminaz İnhibisyonu', affinity: 'Son Derece Yüksek', clinicalEffect: 'GABA artırıcı ek mekanizma sayesinde ağır sosyal anksiyete ve panikte yüksek etkinlik' }
    ],
    commonSideEffects: ['Kilo artışı ve ödem', 'Belirgin ortostatik hipotansiyon', 'Sedasyon ve B6 vitamini (piridoksin) eksikliğine bağlı nöropati', 'Anorgazmi / cinsel disfonksiyon'],
    blackBoxWarnings: [
      '1. TİRAMİN HİPERTANSİF KRİZİ (sıkı tiramin diyeti zorunludur).',
      '2. SEROTONİN SENDROMU / SEMPATOMİMETİKLERLE ÖLÜMCÜL ETKİLEŞİM: SSRI/SNRI/TSA/tramadol/meperidin/dekstrometorfan/linezolid/dekonjestanlarla KONTRENDİKEDİR (≥14 gün — fluoksetin sonrası ≥5 hafta washout!).'
    ],
    monitoringLabs: ['Ortostatik TA, karaciğer fonksiyonları (nadir hepatotoksisite), periferik nöropati gelişirse B6 vitamini takviyesi, kilo ve ilaç etkileşim kontrolü.'],
    pregnancyLactation: 'Gebelik ve emzirmede güvenlik verisi yetersizdir; tercih edilmez.',
    clinicalPearls: [
      'GABA-T inhibisyonu nedeniyle anksiyete ve atipik depresyonda tranilsiprominden daha sedatif ve anksiyolitiktir; ancak daha fazla kilo alımı ve cinsel disfonksiyon yapabilir.'
    ],
    formulationsTR: 'TR piyasasında ticari olarak bulunmamaktadır.',
    regulatoryNotes: 'FDA / MHRA onaylı; TR\'de özel ithalat prosedürü gerektirir.',
    references: ['FDA DailyMed: Nardil', '2022 MAOI International Prescriber Consensus']
  },
  {
    id: 'selegiline_transdermal',
    genericName: 'Selegilin Transdermal',
    brandNamesTR: ['Emsam (ABD FDA onaylı transdermal yama — TR’de yalnızca oral Parkinsona yönelik form mevcut)'],
    drugClass: 'MAOI',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2006) Major Depresif Bozukluk onaylı transdermal flaster; TR ve AB\'de yalnızca oral Parkinsona yönelik (Moverdin vb.) selegilin mevcuttur, transdermal MDB formu ruhsatlı değildir.',
    indications: ['Erişkin Major Depresif Bozukluk (FDA — Emsam 6, 9, 12 mg/24h yama)'],
    startingDose: '6 mg/24 saat günde 1 kez kuru sağlam cilde (üst gövde/uyluk) yapıştırılır',
    targetDose: '6 - 12 mg/24 saat (2 haftada bir 3 mg/24h artırılabilir)',
    maxDose: '12 mg/24 saat (6 mg/24 saat dozunda tiramin diyeti gerekmez; ≥9 mg/24 saatte TAM tiramin diyeti şarttır!)',
    halfLife: '~18 - 25 saat',
    metabolismEnzymes: ['CYP2B6', 'CYP2C19', 'CYP3A4 (l-metamfetamin ve l-amfetamin minör metabolitleri oluşur)'],
    receptorProfile: [
      { target: 'Santral MAO-A & MAO-B (Bypass: Barsak MAO-A korunur)', affinity: 'Çok Yüksek', clinicalEffect: '6 mg/24h yamada barsak tiramin metabolizması korunduğu için diyet kısıtlaması gerekmez' }
    ],
    commonSideEffects: ['Uygulama yerinde cilt reaksiyonu/kızarıklık', 'Uykusuzluk', 'Baş ağrısı', 'Ağız kuruluğu', 'Ortostatik hipotansiyon (≥9 mg)'],
    blackBoxWarnings: [
      '1. ≤24 yaş intihar düşüncesi artışı (FDA Kutu Uyarısı).',
      '2. SEROTONİN SENDROMU: Tüm SSRI, SNRI, TCA, meperidin, tramadol, dekstrometorfan, karbamazepin ve sempatomimetiklerle TÜM YAMA DOZLARINDA (6 mg dahil!) KONTRENDİKEDİR (14 gün washout şart!).'
    ],
    monitoringLabs: ['Cilt uygulama yeri rotasyonu, kan basıncı, ilaç etkileşim kontrolü; MRG öncesi metal/folyo içerikli yama varsa çıkarılmalıdır!'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır.',
    clinicalPearls: [
      'En önemli tuzak: 6 mg/24h yama TİRAMİN diyetinden muaf olsa da SEROTONİN SENDROMU / SSRI / TCA / Tramadol / Karbamazepin kontrendikasyonlarından ASLA muaf değildir!',
      '9 mg ve 12 mg/24h dozlarda sistemik absorpsiyon arttığı için tam düşük tiramin diyeti uygulanmalıdır.'
    ],
    formulationsTR: 'Transdermal depresyon yaması TR\'de mevcut değildir (oral selegilin yalnızca Parkinson endikasyonludur).',
    regulatoryNotes: 'FDA onaylı (Emsam); EMA/TİTCK transdermal MDB onayı yoktur.',
    references: ["Transdermal selegiline in major depression: a double-blind, placebo-controlled, parallel-group study in outpatients (2002) · PMID: 12411221", "Selegiline transdermal system for major depressive disorder: an 8-week, double-blind placebo-controlled trial (2006) · PMID: 17017821", "Selegiline transdermal system in the prevention of relapse of major depressive disorder: a 52-week randomized trial (2006) · PMID: 17110814"]
  },
  {
    id: 'perphenazine',
    genericName: 'Perfenazin',
    brandNamesTR: ['Trilafon (TR’de aktif ticari bulunurluğu kısıtlı/yok — klasik orta potensli FGA)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA ve birçok uluslararası formülerde şizofreni/akut psikoz için klasik orta potensli FGA (CATIE çalışmasında yüksek maliyet-etkinlik karşılaştırma kolu).',
    indications: ['Şizofreni (CATIE çalışması FGA referans kolu)', 'Psikotik Özellikli Depresyon (tarihsel amitriptilin kombinasyonu)', 'Şiddetli Bulantı/Kusma'],
    startingDose: '4 - 8 mg günde 2-3 kez',
    targetDose: '12 - 24 mg/gün (ayaktan); 16 - 64 mg/gün (yatan ciddi vaka)',
    maxDose: '64 mg/gün (CYP2D6 yavaş metabolize edici veya güçlü inhibitör varlığında ciddi EPS riski nedeniyle dikkat!)',
    halfLife: '9 - 12 saat',
    metabolismEnzymes: ['CYP2D6 (ana metabolik yol ve kendisi de CYP2D6 zayıf-orta inhibitörüdür)'],
    receptorProfile: [
      { target: 'D2 Antagonisti (Orta Potensli Piperazin Fenotiyazin)', affinity: 'Çok Yüksek', clinicalEffect: 'Klorpromazinden az sedasyon/hipotansiyon, haloperidolden biraz az akut distoni; orta düzeyde EPS ve metabolik risk' }
    ],
    commonSideEffects: ['Akut distoni, parkinsonizm, akatizi', 'Tardif diskinezi', 'Hiperprolaktinemi', 'Hafif-orta sedasyon ve ortostaz'],
    blackBoxWarnings: ['Demansla ilişkili psikozu olan yaşlı hastalarda artmış mortalite riski (FDA Kutu Uyarısı).'],
    monitoringLabs: ['AIMS tardif diskinezi izlemi, CYP2D6 ilaç etkileşimleri (fluoksetin/paroksetin düzeyini katlar!), bazal EKG ve metabolik takip.'],
    pregnancyLactation: 'Klasik fenotiyazin deneyimi mevcuttur; 3. trimester maruziyetinde yenidoğan EPS/yoksunluk izlemi gerekir.',
    clinicalPearls: [
      'Landmark NIMH CATIE çalışmasında şizofreni tedavisinde orta potensli perfenazinin (8-32 mg/gün) kalıcılık ve etkinlik açısından bazı 2. kuşak antipsikotiklere yakın performans göstermesi (olanzapin hariç) modern kılavuz tartışmalarını şekillendirmiştir.'
    ],
    formulationsTR: 'TR piyasasında aktif ticari preparat durumu güncel TİTCK listelerinden teyit edilmelidir.',
    regulatoryNotes: 'Klasik 1. kuşak fenotiyazin; günümüzde çoğunlukla atipik ajanlardan sonra veya seçilmiş vakalarda yer alır.',
    references: ['FDA DailyMed: Perphenazine', 'CATIE Trial (Lieberman et al., NEJM 2005)']
  },
  {
    id: 'loxapine',
    genericName: 'Loksapin',
    brandNamesTR: ['Loxitane / Adasuve (İnhale — AB/ABD onaylı; TR’de rutin ticari bulunurluk yok)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'Oral loksapin: FDA/Kanada şizofreni; İnhale loksapin (Adasuve): FDA & EMA akut ajitasyon (REMS/bronkospazm uyarılı acil hastane kullanımı).',
    indications: ['Şizofreni (Oral)', 'Şizofreni veya Bipolar I İlişkili Akut Ajitasyon (Adasuve İnhale — yalnızca REMS hastane ortamında)'],
    startingDose: 'Oral: 10 mg günde 2 kez; İnhale (Adasuve): Tek doz 10 mg 24 saatte en fazla 1 kez',
    targetDose: 'Oral: 60 - 100 mg/gün (2-4 bölünmüş doz)',
    maxDose: 'Oral: 250 mg/gün; İnhale: 10 mg/24 saat',
    halfLife: '4 - 12 saat (aktif metabolit amoksapin benzeri etki taşır!)',
    metabolismEnzymes: ['CYP1A2', 'CYP2D6', 'CYP3A4'],
    receptorProfile: [
      { target: 'D2 & 5-HT2A Antagonisti (Dibenzoksazepin)', affinity: 'Çok Yüksek', clinicalEffect: 'Yapısal olarak klozapine yakın ancak klinik davranışı klasik yüksek-orta potens FGA (yüksek EPS) şeklindedir' }
    ],
    commonSideEffects: ['EPS ve tardif diskinezi', 'Sedasyon ve antikolinerjik etkiler', 'İnhale formda CİDDİ BRONKOSPAZM (REMS!)'],
    blackBoxWarnings: [
      '1. İNHALE LOKSAPİN (ADASUVE) KUTU UYARISI: Ölümcül olabilen akut BRONKOSPAZM riski! Astım, KOAH veya akut solunum sıkıntısı olanlarda KESİNLİKLE KONTRENDİKEDİR; yalnızca solunum acil müdahale imkanı bulunan sertifikalı kurumlarda uygulanır.',
      '2. Demanslı yaşlı hastalarda mortalite artışı.'
    ],
    monitoringLabs: ['İnhale form öncesi akciğer oskültasyonu/astım-KOAH dışlaması ve sonrası 1 saat boyunca 15 dk\'da bir solunum takibi; oralde EPS/AIMS izlemi.'],
    pregnancyLactation: 'Gebelik ve emzirmede veriler sınırlıdır; kaçınılır.',
    clinicalPearls: [
      'Yapısal olarak bir N-metil grubu farkıyla amoksapinin akrabasıdır; aktif metaboliti 8-hidroksiamoksapin ek antidepresan/noradrenerjik özellik verir.'
    ],
    formulationsTR: 'TR\'de aktif ticari preparatı bulunmamaktadır.',
    regulatoryNotes: 'Oral ve inhale (REMS) formlar ABD/AB\'de mevcuttur; TR ruhsatlı preparatı yoktur.',
    references: ['FDA DailyMed: Loxapine & Adasuve', 'EMA SmPC: Adasuve']
  },
  {
    id: 'molindone',
    genericName: 'Molindon',
    brandNamesTR: ['Moban (ABD’de aralıklı tedarik — TR ruhsatı yok)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    clinicalStatus: 'historical_restricted',
    regionalApprovals: 'FDA şizofreni onaylı klasik indol türevi FGA; kilo aldırmama/hafif kilo kaybı özelliğiyle bilinir ancak uzun dönem sınırlı ticari tedarik nedeniyle günümüzde çok nadir kullanılır; TR\'de yoktur.',
    indications: ['Şizofreni (Tarihsel / kilo nötr FGA alternatifi)'],
    startingDose: '50 - 75 mg/gün (bölünmüş dozda)',
    targetDose: '50 - 150 mg/gün',
    maxDose: '225 mg/gün',
    halfLife: '~1.5 - 2 saat (klinik etki daha uzundur, genelde günde 3-4 kez veya 1-2 kez)',
    metabolismEnzymes: ['Karaciğerde yoğun metabolizma'],
    receptorProfile: [
      { target: 'D2 Antagonisti (Dihidroindolon)', affinity: 'Yüksek', clinicalEffect: 'Klasik antipsikotik etki; diğer pek çok ajanın aksine kilo artışı yapmaz' }
    ],
    commonSideEffects: ['EPS / akatizi', 'Bulantı ve hafif iştah azalması', 'Başlangıç sedasyonu veya ajitasyon', 'Tablet formundaki kalsiyum sülfatın fenitoin/tetrasiklin emilimini azaltması'],
    blackBoxWarnings: ['Demansla ilişkili psikozu olan yaşlı hastalarda artmış mortalite riski.'],
    monitoringLabs: ['AIMS tardif diskinezi takibi, fenitoin düzey kontrolü (birlikteyse).'],
    pregnancyLactation: 'İnsan verisi yetersizdir.',
    clinicalPearls: [
      'TEOSS (Treatment of Early-Onset Schizophrenia Spectrum) çocuk-ergen çalışmasında olanzapin ve risperidon ile benzer etkinlik göstermiş ancak olanzapine kıyasla belirgin kilo nötrlüğüyle dikkat çekmiştir (ancak akatizi oranı yüksekti).'
    ],
    formulationsTR: 'TR\'de mevcut değildir.',
    regulatoryNotes: 'ABD FDA onaylı eski indol türevi; düşük ticari kullanım.',
    references: ['FDA DailyMed: Molindone', 'TEOSS Trial (Sikich et al., Am J Psychiatry 2008)']
  },
  {
    id: 'thiothixene',
    genericName: 'Tiyotiksen',
    brandNamesTR: ['Navane (ABD — TR ruhsatı yok)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA şizofreni onaylı klasik yüksek potensli tiyoksanten FGA; TR ve modern AB pratiğinde yerini flupentiksol/zuklopentiksol veya atipiklere bırakmıştır.',
    indications: ['Şizofreni'],
    startingDose: '2 mg günde 3 kez (ağır vakada 5 mg günde 2 kez)',
    targetDose: '15 - 30 mg/gün',
    maxDose: '60 mg/gün',
    halfLife: '~34 saat',
    metabolismEnzymes: ['CYP1A2 (sigara düzeyi düşürür)', 'Hepatik demetilasyon/sülfoksidasyon'],
    receptorProfile: [
      { target: 'D2 Antagonisti (Yüksek Potens Tiyoksanten)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Belirgin EPS ve akatizi, düşük sedasyon/antikolinerjik etki' }
    ],
    commonSideEffects: ['Yüksek EPS (distoni, akatizi, parkinsonizm)', 'Tardif diskinezi', 'Hiperprolaktinemi', 'Hafif fotosensitivite'],
    blackBoxWarnings: ['Demansla ilişkili psikozlu yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı).'],
    monitoringLabs: ['AIMS ve EPS izlemi, CYP1A2 (sigara) etkileşimi, periyodik göz/KFT kontrolü.'],
    pregnancyLactation: 'Veri sınırlıdır; alternatif tercih edilir.',
    clinicalPearls: [
      'Yüksek potensli klasik tiyoksanten yapısı nedeniyle antikolinerjik ve hipotansif etkisi düşüktür ama EPS riski haloperidole benzer biçimde yüksektir.'
    ],
    formulationsTR: 'TR\'de mevcut değildir.',
    regulatoryNotes: 'FDA onaylı klasik 1. kuşak ajan; TR\'de ruhsatlı değildir.',
    references: ["The assessment of thiothixene in chronic schizophrenia: a double-blind controlled trial (1975) · PMID: 1102277", "Comparison of efficacy of zotepine and thiothixene in schizophrenia in a double-blind study (1987) · PMID: 2883680"]
  },
  {
    id: 'thioridazine',
    genericName: 'Tiyoridazin',
    brandNamesTR: ['Melleril / Mellerettes (ÖLÜMCÜL QTc NEDENİYLE KÜRESEL OLARAK ÇEKİLMİŞ / AĞIR KISITLI)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    clinicalStatus: 'historical_restricted',
    regionalApprovals: 'TR dahil birçok ülkede ve marka üreticisi tarafından ölümcül QTc uzaması/Torsades de Pointes riski nedeniyle PİYASADAN ÇEKİLMİŞTİR; ABD\'de yalnızca tüm tedavilere dirençli şizofrenide dar kutu uyarılı jenerik referansı kalmıştır.',
    indications: ['TARİHSEL / KISITLI: Yalnızca diğer tüm antipsikotiklere yanıtsız şizofreni (güncel birinci/ikinci basamak kullanımı YASAK/TERK EDİLMİŞTİR!)'],
    startingDose: 'TARİHSEL REFERANS (Güncel başlanmaz): 50 - 100 mg günde 3 kez',
    targetDose: '200 - 600 mg/gün (yalnızca tarihsel)',
    maxDose: '800 mg/gün (800 mg/gün üzeri geri dönüşsüz PİGMENTER RETİNOPATİ ve körlük riski!)',
    halfLife: '21 - 24 saat',
    metabolismEnzymes: ['CYP2D6 (ANA YOL! CYP2D6 yavaş metabolize edicilerde veya fluoksetin/paroksetin/propranolol/fluvoksamin ile ÖLÜMCÜL ARİTMİ!)'],
    receptorProfile: [
      { target: 'D2 & M1 Muskarinik & Alfa-1 Antagonisti', affinity: 'Yüksek', clinicalEffect: 'Düşük EPS ancak aşırı antikolinerjik, retrograd ejakülasyon ve ağır hERG K+ kanal blokajı' }
    ],
    commonSideEffects: ['Ölümcül QTc uzaması ve Torsades de Pointes', '800 mg/gün üstü geri dönüşsüz pigmenter retinopati', 'Ağır ortostatik hipotansiyon', 'Retrograd ejakülasyon'],
    blackBoxWarnings: [
      '1. ÖLÜMCÜL KARDİYAK ARİTMİ / TORSADES DE POINTES: Doz bağımlı ağır QTc uzaması yapar; QTc > 450 ms, konjenital uzun QT, fluvoksamin, fluoksetin, paroksetin, propranolol, pindolol ve CYP2D6 inhibitörleriyle KESİNLİKLE KONTRENDİKEDİR!',
      '2. 800 mg/gün üzerinde kalıcı pigmenter retinopati.',
      '3. Demanslı yaşlı hastalarda artmış mortalite.'
    ],
    monitoringLabs: ['Başlatılması önerilmez; eski idame hastası devralınırsa acil EKG (QTc), serum K/Mg, göz dibi muayenesi ve güvenli alternatife geçiş planlanır.'],
    pregnancyLactation: 'Kontrendike/kaçınılır.',
    clinicalPearls: [
      'Tarihsel olarak "düşük EPS" nedeniyle sık kullanılmış olsa da yüksek ani kardiyak ölüm oranı ve kalıcı retina toksisitesi nedeniyle modern psikiyatride terk edilmiştir.'
    ],
    formulationsTR: 'Türkiye\'de marka preparatı (Melleril) güvenlik nedeniyle piyasadan çekilmiştir.',
    regulatoryNotes: 'Tarihsel / Ağır Kısıtlı Ajan (pazar çekilişi ve sıkı kontrendikasyonlar).',
    references: ['FDA Boxed Warning Archive: Thioridazine', 'CredibleMeds Known TdP Risk List', 'EMA/MHRA Safety Reviews']
  },
  {
    id: 'pericyazine',
    genericName: 'Perisiyazin',
    brandNamesTR: ['Neuleptil (Bazı AB/Kanada pazarlarında mevcut — TR’de aktif ticari bulunurluk yok)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    clinicalStatus: 'historical_restricted',
    regionalApprovals: 'Kanada, Fransa, Birleşik Krallık ve bazı ülkelerde şizofreni ve şiddetli dürtüsel/agresif davranışların kısa süreli ek yönetimi için ruhsatlıdır; FDA ve TİTCK/TR ruhsatı yoktur.',
    indications: ['Şizofreni ve Psikotik Bozukluklar', 'Şiddetli İmpulsivite/Agresyonun Kısa Süreli Yönetimi (Kanada/AB klasik ruhsatları — güçlü kanıtı sınırlıdır)'],
    startingDose: '5 - 15 mg/gün (bölünmüş dozda)',
    targetDose: '15 - 75 mg/gün',
    maxDose: '100 - 150 mg/gün (ülke etiketine göre değişir)',
    halfLife: '~12 saat',
    metabolismEnzymes: ['Karaciğer oksidasyonu ve konjugasyon (CYP2D6/CYP3A4)'],
    receptorProfile: [
      { target: 'D2, Alfa-1 & H1 Antagonisti (Düşük/Orta Potens Piperidin Fenotiyazin)', affinity: 'Yüksek', clinicalEffect: 'Belirgin sedasyon ve hipotansiyon, görece orta EPS, potansiyel QT uzaması' }
    ],
    commonSideEffects: ['Belirgin sedasyon', 'Ortostatik hipotansiyon', 'Antikolinerjik yan etkiler', 'QTc uzaması', 'EPS ve hiperprolaktinemi'],
    blackBoxWarnings: ['Demanslı yaşlı hastalarda artmış serebrovasküler olay ve mortalite riski; ağır santral depresyonda ve koma durumlarında kontrendikedir.'],
    monitoringLabs: ['Başlangıç EKG (QTc), ortostatik kan basıncı, karaciğer/metabolik izlem ve AIMS.'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır; kaçınılır.',
    clinicalPearls: [
      'Bazı Avrupa/Kanada kurumlarında tarihsel olarak davranışsal dürtü kontrolünde kullanılsa da modern kanıta dayalı kılavuzlar güvenlik ve kanıt kalitesi nedeniyle yerini psikososyal müdahalelere ve yeni kuşak ajanlara bırakmaktadır.'
    ],
    formulationsTR: 'TR\'de rutin olarak pazarlanmamaktadır.',
    regulatoryNotes: 'ABD FDA ve TR\'de ruhsatlı değildir; seçilmiş AB/Kanada pazarlarında tarihsel ruhsatı sürer.',
    references: ['Health Canada Product Monograph: Neuleptil', 'EMC UK SmPC: Pericyazine']
  }
];
