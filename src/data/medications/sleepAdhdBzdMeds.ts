import { Medication } from '../../types';

export const SLEEP_ADHD_BZD_MEDS: Medication[] = [
  {
    id: 'chlordiazepoxide',
    genericName: 'Klordiazepoksit',
    brandNamesTR: ['Klipaks (Klidinium kombinasyonu; tekli saf form TR’de kısıtlı/yok — Diazepam en yaygın muadil)', 'Librium'],
    drugClass: 'Benzodiazepin',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA ve uluslararası standart alkol yoksunluğu (detoksifikasyon) ajanı; TR\'de saf oral tablet bulunurluğu kısıtlı olduğundan pratikte eşdeğer uzun etkili diazepam veya LOT ajanlar kullanılır.',
    indications: ['Akut Alkol Yoksunluk Sendromu ve Deliryum Tremens Profilaksisi (CIWA-Ar Protokolü)', 'Kısa Süreli Şiddetli Anksiyete'],
    startingDose: 'Alkol yoksunluğunda CIWA-Ar skoruna göre 25 - 100 mg PO (her 4-6 saatte bir tekrarla)',
    targetDose: 'İlk 24 saat 100 - 300 mg/gün bölünmüş doz → 4–5 günde azaltılarak kesilir',
    maxDose: '300 mg/gün (karaciğer yetmezliği ve yaşlılarda KESİNLİKLE kaçınılıp Lorazepam/Oksazepam seçilmelidir!)',
    halfLife: '5 - 30 saat (aktif metabolitleri desmetildiazepam/oksazepam ile toplam 36 - 200+ saat!)',
    metabolismEnzymes: ['CYP3A4 / Hepatik oksidasyon (karaciğer hastalığında birikim!)'],
    receptorProfile: [
      { target: 'GABA-A Benzodiazepin Bağlanma Bölgesi (PAM)', affinity: 'Yüksek', clinicalEffect: 'Uzun etkili otokapering (kendiliğinden azalan düzey) sayesinde alkol yoksunluğu nöbetlerini ve deliryum tremensi önler' }
    ],
    commonSideEffects: ['Uzamış sedasyon ve birikici uyuşukluk', 'Ataksi ve düşme riski', 'Solunum depresyonu (opioid/alkolle ölümcül)', 'Bağımlılık ve çekilme'],
    blackBoxWarnings: ['Opioidlerle birlikte kullanımda derin sedasyon, solunum depresyonu, koma ve ölüm; kötüye kullanım/bağımlılık ve ani kesmede nöbet riski (FDA Kutu Uyarısı).'],
    monitoringLabs: ['CIWA-Ar skoru, karaciğer enzimleri/Child-Pugh (sirozda birikim ve hepatik ensefalopati riski!), solunum ve düşme takibi.'],
    pregnancyLactation: 'Gebelikte kronik kullanımdan kaçınılır; emzirmede uzun yarı ömürlü aktif metabolitler nedeniyle bebekte birikim riski yüksektir.',
    clinicalPearls: [
      'ASAM Alkol Yoksunluk Kılavuzu: Karaciğeri sağlam erişkinde klordiazepoksit veya diazepam uzun yarı ömürleriyle konforlu "self-tapering" sağlar; ancak yaşlılarda veya siroz/hepatik yetmezlikte "LOT" ajanları (Lorazepam, Oksazepam, Temazepam) seçilmelidir.'
    ],
    formulationsTR: 'TR\'de GI endikasyonlu sabit kombinasyonu (Klipaks) bulunur; tek başına saf klordiazepoksit bulunurluğu TİTCK listelerinden doğrulanmalıdır.',
    regulatoryNotes: 'ASAM Alkol Yoksunluğu standart referans ajanıdır.',
    references: ['ASAM Alcohol Withdrawal Clinical Guideline (2020)', 'FDA DailyMed: Librium']
  },
  {
    id: 'temazepam',
    genericName: 'Temazepam',
    brandNamesTR: ['Restoril (ABD/İngiltere — TR’de ruhsatlı ticari preparatı yok)'],
    drugClass: 'Benzodiazepin',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA ve MHRA/UK kısa süreli insomni için onaylı; karaciğer yetmezliğinde güvenli LOT (Lorazepam-Oksazepam-Temazepam) grubundadır; TR\'de pazarlanmamaktadır.',
    indications: ['Kısa Süreli İnsomni (7–10 gün sınırlı kullanım)'],
    startingDose: '7.5 mg gece yatmadan önce (yaşlı/güçsüz hastada)',
    targetDose: '15 mg gece yatmadan önce',
    maxDose: '30 mg/gün',
    halfLife: '8 - 15 saat (aktif metaboliti YOKTUR!)',
    metabolismEnzymes: ['UGT2B7 (Doğrudan glukuronidasyon — CYP450/oksidasyondan bağımsız!)'],
    receptorProfile: [
      { target: 'GABA-A Reseptör PAM (Hipnotik/Anksiyolitik)', affinity: 'Yüksek', clinicalEffect: 'Aktif metabolitsiz orta yarı ömür ve karaciğer yetmezliğinde birikmeme avantajı' }
    ],
    commonSideEffects: ['Ertesi gün sersemlik', 'Düşme ve kalça kırığı riski (yaşlılarda Beers Kriteri uyarısı)', 'Anterograd amnezi', 'Kompleks uyku davranışları'],
    blackBoxWarnings: ['Opioidlerle solunum depresyonu ve ölüm; fiziksel bağımlılık ve ani kesmede şiddetli rebound insomni/yoksunluk (ASAM 2025 kademeli azaltım uyarısı).'],
    monitoringLabs: ['Düşme riski, eşzamanlı opioid/alkol taraması, kısa süreli kullanım kontrolü.'],
    pregnancyLactation: 'Gebelik ve emzirmede mümkünse CBT-I tercih edilir.',
    clinicalPearls: [
      'LOT grubunun (Lorazepam, Oksazepam, Temazepam) bir üyesidir: yalnızca glukuronidasyonla atıldığı için sirozda güvenle kullanılabilir, ancak yaşlılarda düşme riski nedeniyle yine kaçınılmalıdır.'
    ],
    formulationsTR: 'TR piyasasında mevcut değildir.',
    regulatoryNotes: 'FDA/MHRA onaylı; TR\'de ruhsatlı değildir.',
    references: ['FDA DailyMed: Restoril', 'AGS Beers Criteria (2023)', 'ASAM Benzodiazepine Tapering Guideline (2025)']
  },
  {
    id: 'triazolam',
    genericName: 'Triazolam',
    brandNamesTR: ['Halcion (ABD — yüksek amnezi/rebound nedeniyle Birleşik Krallık’ta yasaklanmış/çekilmiştir; TR’de yok)'],
    drugClass: 'Benzodiazepin',
    clinicalStatus: 'historical_restricted',
    regionalApprovals: 'FDA kısa süreli insomni (7-10 gün) onaylıdır; ancak 1991\'de MHRA tarafından yüksek doz psikiyatrik/amnestik yan etkiler nedeniyle İngiltere\'de yasaklanmış/çekilmiştir; TR\'de yoktur.',
    indications: ['Aşırı Kısa Süreli Uykuya Dalma İnsomnisi / Tek Doz Dental Anksiyete (yüksek rebound/amnezi riski nedeniyle son seçenek)'],
    startingDose: '0.125 mg gece yatmadan hemen önce',
    targetDose: '0.125 - 0.25 mg/gece',
    maxDose: '0.5 mg/gün (yaşlıda maks 0.25 mg; güçlü CYP3A4 inhibitörleriyle KESİNLİKLE KONTRENDİKEDİR!)',
    halfLife: '1.5 - 5.5 saat (en kısa etkili oral BZD!)',
    metabolismEnzymes: ['CYP3A4 (zorunlu ana yol — ritonavir, ketokonazol, nefazodon vb. ile ölümcül solunum depresyonu!)'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü (Ultra-Kısa Etkili PAM)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Hızlı uyku başlangıcı ancak gece ortası rebound anksiyete ve anterograd amnezi ("yolcu amnezisi")' }
    ],
    commonSideEffects: ['Belirgin anterograd amnezi ve sabah erken uyanma/gün içi rebound anksiyete', 'Kompleks uyku davranışları (uykuda araç kullanma)', 'Ataksi'],
    blackBoxWarnings: ['Opioidlerle solunum depresyonu; güçlü CYP3A4 inhibitörleriyle KONTRENDİKE; bağımlılık/çekilme uyarıları.'],
    monitoringLabs: ['CYP3A4 inhibitörü (özellikle HIV proteaz inhibitörleri, azoller, makrolidler!) taraması.'],
    pregnancyLactation: 'Gebelikte kontrendikedir (eski Kategori X etiketi); laktasyonda kaçınılır.',
    clinicalPearls: [
      'Aşırı kısa yarı ömrü ve yüksek GABA-A afinitesi nedeniyle "yolcu amnezisi" (uçuş sonrası hiçbir şey hatırlamama) ve sabah belirgin rebound anksiyete/agresyon yapar; günümüzde neredeyse tamamen Z-ilaçları veya DORA\'larla ikame edilmiştir.'
    ],
    formulationsTR: 'TR ve Birleşik Krallık\'ta mevcut değildir.',
    regulatoryNotes: 'FDA onaylı (dar sınırla); UK çekilişi; TR ruhsatı yok.',
    references: ['FDA DailyMed: Halcion', 'NICE Insomnia Evidence Summary']
  },
  {
    id: 'flurazepam',
    genericName: 'Flurazepam',
    brandNamesTR: ['Dalmane (ABD — TR’de yok)'],
    drugClass: 'Benzodiazepin',
    clinicalStatus: 'historical_restricted',
    regionalApprovals: 'Klasik çok uzun etkili BZD hipnotik (FDA; ABD üretimi tarihsel olarak kısıtlanmıştır); aşırı birikim ve kalça kırığı riski nedeniyle modern kılavuzlarca önerilmez.',
    indications: ['Tarihsel İnsomni (aşırı uzun aktif metabolit birikimi nedeniyle günümüzde önerilmez)'],
    startingDose: '15 mg gece',
    targetDose: '15 - 30 mg gece (yalnızca tarihsel)',
    maxDose: '30 mg/gün (yaşlılarda AGS Beers kriterlerine göre KESİNLİKLE kaçınılmalıdır!)',
    halfLife: 'Ana ilaç 2.3 saat; AKTİF METABOLİT N-desalkilflurazepam: 47 - 100+ SAAT (yaşlıda 160 saate kadar!)',
    metabolismEnzymes: ['CYP3A4 / Hepatik oksidasyon'],
    receptorProfile: [
      { target: 'GABA-A Reseptör PAM', affinity: 'Yüksek', clinicalEffect: 'Haftalarca süren birikici gün içi sedasyon ve psikomotor yavaşlama' }
    ],
    commonSideEffects: ['Aşırı birikici gün içi somnolans', 'Yaşlılarda düşme/kalça kırığı ve bilişsel yıkım', 'Kaza riski'],
    blackBoxWarnings: ['Opioidlerle solunum depresyonu ve koma/ölüm; bağımlılık ve çekilme nöbet riski.'],
    monitoringLabs: ['Yaşlı hastalarda reçete yenilemek yerine ASAM 2025 uyumlu kademeli azaltma/kesme planlanmalıdır.'],
    pregnancyLactation: 'Gebelik ve laktasyonda kontrendikedir/kaçınılır.',
    clinicalPearls: [
      'N-desalkilflurazepam metaboliti 4–5 günden uzun sürdüğü için her gece alınan tablet vücutta hızla birikerek yaşlılarda deliryum ve düşme salgınlarına yol açmıştır.'
    ],
    formulationsTR: 'TR\'de mevcut değildir.',
    regulatoryNotes: 'Beers Kriteri Yüksek Riskli İlaç; modern insomni pratiğinde terk edilmiştir.',
    references: ['AGS Beers Criteria (2023)', 'ASAM 2025 Benzodiazepine Tapering Guideline']
  },
  {
    id: 'bromazepam',
    genericName: 'Bromazepam',
    brandNamesTR: ['Lexotan (AB/Dünya çapında yaygın; TR’de aktif ticari bulunurluk TİTCK’ten doğrulanmalıdır)'],
    drugClass: 'Benzodiazepin',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'EMA/ulusal AB ülkeleri ve Latin Amerika/Asya\'da anksiyete için ruhsatlıdır; ABD FDA onaylı değildir.',
    indications: ['Kısa Süreli Şiddetli Anksiyete ve Panik Köprüleme (≤2–4 hafta)'],
    startingDose: '1.5 - 3 mg günde 2-3 kez',
    targetDose: '3 - 18 mg/gün (bölünmüş doz)',
    maxDose: '30 - 60 mg/gün (yalnızca yatan ağır olgularda; ayaktan genelde ≤18 mg/gün)',
    halfLife: '10 - 20 saat',
    metabolismEnzymes: ['CYP1A2', 'CYP2D6 / CYP3A4 / UGT konjugasyonu'],
    receptorProfile: [
      { target: 'GABA-A Reseptör PAM', affinity: 'Yüksek', clinicalEffect: 'Orta etkili anksiyolitik ve kas gevşetici' }
    ],
    commonSideEffects: ['Sedasyon ve dikkat azalması', 'Ataksi ve bellek bozukluğu', 'Uzun kullanımda fiziksel bağımlılık ve yoksunluk'],
    blackBoxWarnings: ['Opioid/alkolle solunum depresyonu; 4 haftadan uzun düzenli kullanımda bağımlılık ve ani kesmede yoksunluk/rebound anksiyete.'],
    monitoringLabs: ['Kullanım süresi (≤2-4 hafta sınırı), ASAM 2025 taper planı, düşme ve solunum taraması.'],
    pregnancyLactation: 'Gebelik ve emzirmede mümkünse kaçınılır; doğum yakını maruziyet yenidoğanda floppy-infant yapabilir.',
    clinicalPearls: [
      'Orta yarı ömürlü olduğu için diazepam kadar birikmez ama alprazolam kadar hızlı kesilme pikleri yapmaz; yine de kronik anksiyetenin temel tedavisi SSRI/SNRI ve BDT\'dir.'
    ],
    formulationsTR: 'TR yeşil reçete / aktif tedarik durumu güncel TİTCK kayıtlarından doğrulanmalıdır.',
    regulatoryNotes: 'AB/Uluslararası ulusal ruhsatlı; FDA onayı yoktur.',
    references: ['EMC / AB Ulusal KÜB: Lexotan', 'ASAM 2025 Benzodiazepine Tapering Guideline']
  },
  {
    id: 'medazepam',
    genericName: 'Medazepam',
    brandNamesTR: ['Nobrium / Rudotel (Bazı AB ülkelerinde ve Türkiye’de tarihsel/ulusal ruhsat referansı)'],
    drugClass: 'Benzodiazepin',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'Bazı Avrupa ülkelerinde (Almanya/Doğu Avrupa vb.) anksiyete ve psikovejetatif gerginlik için ulusal ruhsatlı ön-ilaç BZD; FDA onaylı değildir.',
    indications: ['Kısa Süreli Akut Anksiyete ve Gerginlik (SSRI etkisi başlayana kadar kısa köprüleme)'],
    startingDose: '5 - 10 mg günde 2-3 kez',
    targetDose: '10 - 30 mg/gün',
    maxDose: '40 - 60 mg/gün (kısa süreli)',
    halfLife: 'Medazepam 1-2 saat; ANCAK aktif metabolitleri (Diazepam & Desmetildiazepam): 36 - 200 saat!',
    metabolismEnzymes: ['CYP3A4', 'CYP2C19 (diazepam ve nordiazepam metabolitlerine dönüşen ön ilaç!)'],
    receptorProfile: [
      { target: 'GABA-A Reseptör PAM (Aktif Metabolitler Üzerinden)', affinity: 'Yüksek', clinicalEffect: 'Diazepam benzeri çok uzun etkili anksiyolitik birikim' }
    ],
    commonSideEffects: ['Birikici sedasyon ve yorgunluk', 'Düşme riski', 'Bağımlılık ve kesilme belirtileri'],
    blackBoxWarnings: ['Opioidlerle solunum depresyonu; yaşlılarda ve karaciğer hastalarında uzun aktif metabolit birikimi; uzun süreli kullanımdan kaçınılmalıdır.'],
    monitoringLabs: ['Karaciğer fonksiyonları, kullanım süresi ve düşme riski.'],
    pregnancyLactation: 'Diazepam metabolitleri plasenta ve süte geçer; gebelik/emzirmede kaçınılır.',
    clinicalPearls: [
      'Klinik olarak birçok hekimin sandığının aksine "hafif/kısa etkili" DEĞİLDİR—karaciğerde doğrudan diazepam ve nordiazepama dönüştüğü için günlerce süren aktif metabolit birikimi gösterir!'
    ],
    formulationsTR: 'TR piyasasında güncel bulunurluğu ve yeşil reçete statüsü TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'Avrupa ulusal ruhsatlı diazepam ön-ilacı; FDA onayı yoktur.',
    references: ['BfArM / EMA Ulusal SmPC: Medazepam', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'clobazam',
    genericName: 'Klobazam',
    brandNamesTR: ['Onfi / Frisium (Türkiye’de nöroloji/epilepsi yurt dışı veya özel temin listeleri — TİTCK’ten doğrulanır)'],
    drugClass: 'Benzodiazepin',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2011): Lennox-Gastaut Sendromu ≥2 yaş; AB/Birleşik Krallık: Epilepsi ek tedavisi ve seçilmiş kısa süreli anksiyete; TR\'de nöroloji üzerinden özel temin/KÜB kapsamı teyit edilir.',
    indications: ['Lennox-Gastaut Sendromu ve Dirençli Epilepsi Ek Tedavisi', 'Kısa Süreli Şiddetli Anksiyete (bazı AB ülkeleri)'],
    startingDose: '5 mg günde 1-2 kez (≤30 kg çocukta 5 mg/gün)',
    targetDose: '10 - 20 mg günde 2 kez (20-40 mg/gün)',
    maxDose: '40 mg/gün (CYP2C19 yavaş metabolize edicilerde N-desmetilklobazam 3-5 kat birikir -> yarı doz!)',
    halfLife: 'Klobazam 36 - 42 saat; aktif metabolit N-desmetilklobazam (norclobazam): 71 - 82 saat!',
    metabolismEnzymes: ['CYP3A4 (ana ilaç yıkımı)', 'CYP2C19 (aktif metabolit yıkımı — CYP2C19 polimorfizmi ve fluvoksamin/ompeazol etkileşimi kritik!)'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü (1,5-Benzodiazepin)', affinity: 'Yüksek', clinicalEffect: 'Klasik 1,4-benzodiazepinlere göre daha az sedasyonla güçlü antikonvülzan etki' }
    ],
    commonSideEffects: ['Somnolans ve letarji', 'Salya artışı ve disfaji', 'Ataksi ve agresif/iritabl davranış', 'Nadir SJS/TEN ve DRESS (FDA uyarısı!)'],
    blackBoxWarnings: [
      '1. Opioidlerle ölümcül solunum depresyonu ve koma (FDA Kutu Uyarısı).',
      '2. CİDDİ CİLT REAKSİYONLARI (SJS / TEN) ve DRESS sendromu (ilk 8 hafta içinde döküntüde derhal kesilir).',
      '3. Ani kesmede status epileptikus!'
    ],
    monitoringLabs: ['Döküntü/mukozal lezyon takibi, CYP2C19/3A4 ilaç etkileşimleri (kannabidiol/CBD klobazam aktif metabolitini belirgin yükseltir!), solunum ve sedasyon.'],
    pregnancyLactation: 'Epilepsi kontrolünde nöroloji-psikiyatri-obstetrik ortak kararı gerektirir.',
    clinicalPearls: [
      '1,5-benzodiazepin halkalı yapısıyla diazepam/klonazepamdan ayrılır; kannabidiol (Epidiolex) kullanan hastalarda N-desmetilklobazam düzeyini 3 kat artırdığı için doz azaltımı gerekir.'
    ],
    formulationsTR: 'TR piyasasında aktif ticari tedarik/ithalat durumu TİTCK üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'FDA (LGS epilepsi) & AB/UK onaylıdır.',
    references: ["Randomized, phase III study results of clobazam in Lennox-Gastaut syndrome (2011) · PMID: 21956725", "Are anti-seizure medications effective and safe treatments for Lennox-Gastaut syndrome? (2021) · Cochrane CD003277", "Long-term safety and efficacy of clobazam for Lennox-Gastaut syndrome: interim open-label extension results (2012) · PMID: 23141144"]
  },
  {
    id: 'eszopiclone',
    genericName: 'Eszopiklon',
    brandNamesTR: ['Lunesta (ABD FDA onaylı — TR’de zopiklon formu daha yaygındır)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA tarafından kronik insomni için onaylıdır (zopiklonun aktif S-izomeri); EMA 2009\'da yeni aktif madde statüsü tanımayınca Avrupa\'da geliştirme durmuştur; TR\'de bulunmaz (rasemik zopiklon vardır).',
    indications: ['İnsomni Bozukluğu (Uykuya dalma ve sürdürme güçlüğü — S-izomer Z-ilacı)'],
    startingDose: '1 mg gece yatmadan hemen önce (FDA güvenlik güncellemesi sonrası tüm hastalarda 1 mg ile başlanır!)',
    targetDose: '1 - 2 mg gece',
    maxDose: '3 mg/gece (yaşlılarda ve ağır karaciğer yetmezliğinde MAKS 2 mg/gece; 3 mg ertesi gün sürüş bozukluğu nedeniyle yaşlıda yasaktır)',
    halfLife: '~6 saat (yaşlıda ~9 saat)',
    metabolismEnzymes: ['CYP3A4', 'CYP2E1'],
    receptorProfile: [
      { target: 'GABA-A Alfa-1/Alfa-2 Subünit PAM (Z-ilacı)', affinity: 'Yüksek', clinicalEffect: 'Uyku latansını kısaltır ve uyku sürdürümünü iyileştirir' }
    ],
    commonSideEffects: ['Kötü/metalik tat (disgüzi — çok sık!)', 'Ertesi gün somnolansı ve sürüş bozukluğu', 'Baş ağrısı', 'Kompleks uyku davranışları'],
    blackBoxWarnings: ['KOMPLEKS UYKU DAVRANIŞLARI (FDA Kutu Uyarısı): Uykuda yürüme, yemek yeme ve araba kullanma gibi ölümcül olabilen amnestik davranışlar bildirilmiştir; tek bir epizod görülürse İLAÇ DERHAL VE KALICI OLARAK KESİLMELİDİR!'],
    monitoringLabs: ['Ertesi gün dikkat/sürüş güvenliği, kompleks uyku davranışı öyküsü, CYP3A4 inhibitörleri.'],
    pregnancyLactation: 'Gebelik ve emzirmede ilk basamak CBT-I tercih edilir; veri sınırlıdır.',
    clinicalPearls: [
      'Zopiklonun yalnızca aktif (S)-enantiyomeridir; FDA 2014\'te ertesi sabah araç kullanma kazalarını önlemek için başlangıç dozunu 2 mg\'dan 1 mg\'a indirmiştir.'
    ],
    formulationsTR: 'TR\'de eszopiklon tek başına yoktur; bunun yerine rasemik zopiklon (Imovane) ruhsatlıdır.',
    regulatoryNotes: 'FDA onaylı; AB ve TR\'de ruhsatlı değildir.',
    references: ["Eszopiclone for insomnia (2018) · PMID: 30303519", "Eszopiclone for the treatment of primary insomnia: a systematic review and meta-analysis of randomized trials (2019) · PMID: 31518944", "Sustained efficacy of eszopiclone over 6 months of nightly treatment: randomized double-blind study (2003) · PMID: 14655910"]
  },
  {
    id: 'zaleplon',
    genericName: 'Zaleplon',
    brandNamesTR: ['Sonata (ABD — AB’de ruhsat çekilmiştir; TR’de yok)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA tarafından kısa süreli uykuya dalma insomnisi için onaylıdır; Avrupa ruhsatı ticari/güvenlik nedenleriyle sonlandırılmıştır; TR\'de bulunmamaktadır.',
    indications: ['İzole Uykuya Dalma İnsomnisi (uyku sürdürmede etkisizdir!)'],
    startingDose: '5 mg (yaşlı/düşük kilo) - 10 mg yatmadan hemen önce',
    targetDose: '5 - 10 mg/gece',
    maxDose: '20 mg/gün (yaşlı ve hafif-orta hepatik yetmezlikte maks 5 mg!)',
    halfLife: '~1 saat (en kısa etkili hipnotik!)',
    metabolismEnzymes: ['Aldehit oksidaz (ana yol)', 'CYP3A4 (minör)'],
    receptorProfile: [
      { target: 'GABA-A Alfa-1 Selektif PAM', affinity: 'Yüksek', clinicalEffect: 'Çok hızlı pik ve ~1 saatlik yarı ömürle ertesi sabah rezidüel sedasyon riski düşüktür; ancak gece sık uyanmayı önleyemez' }
    ],
    commonSideEffects: ['Baş ağrısı', 'Baş dönmesi', 'Anterograd amnezi (uyandıktan sonra 4 saat içinde kalkılırsa)', 'Kompleks uyku davranışları'],
    blackBoxWarnings: ['KOMPLEKS UYKU DAVRANIŞLARI (FDA Kutu Uyarısı): Uykuda yürüme/sürüş gelişirse derhal kesilir.'],
    monitoringLabs: ['Yağlı ağır öğünden hemen sonra alınırsa emilim gecikip ertesi güne sarkabileceğinden aç/hafif mideye dikkat.'],
    pregnancyLactation: 'Gebelik ve emzirmede sınırlı veri.',
    clinicalPearls: [
      'Aşırı kısa yarı ömrü (~1 saat) nedeniyle yalnızca uykuya dalamama şikayetinde işe yarar; orta/erken uyanma insomnisinde etkisizdir.'
    ],
    formulationsTR: 'TR ve AB\'de aktif ticari bulunurluğu yoktur.',
    regulatoryNotes: 'FDA onaylı; AB ve TR\'de pazarda değildir.',
    references: ["Comparative effects of pharmacological interventions for insomnia: systematic review and network meta-analysis (2022) · PMID: 35843245", "Zaleplon, a novel nonbenzodiazepine hypnotic, effectively treats insomnia in elderly patients without causing rebound effects (1999) · PMID: 15014684", "Clinical Practice Guideline for the Pharmacologic Treatment of Chronic Insomnia in Adults (2017) · PMID: 27998379 · DOI: 10.5664/jcsm.6470"]
  },
  {
    id: 'ramelteon',
    genericName: 'Ramelteon',
    brandNamesTR: ['Rozerem (ABD/Japonya onaylı — EMA ve TR ruhsatı yok)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2005) uykuya dalma insomnisi onaylı (kontrollü/yeşil reçete sınıfında DEĞİLDİR); EMA tarafından reddedilmiştir; TR\'de yoktur.',
    indications: ['Uykuya Dalma Güçlüğü Olan İnsomni (bağımlılık/kötüye kullanım riski olan hastalarda melatonin reseptör agonisti)'],
    startingDose: '8 mg gece yatmadan ~30 dakika önce (ağır yağlı yemekle birlikte ALINMAZ!)',
    targetDose: '8 mg/gece',
    maxDose: '8 mg/gün (FLUVOKSAMİN ile KESİNLİKLE KONTRENDİKEDİR — plazma düzeyi ~190 kat artar!)',
    halfLife: '1 - 2.6 saat (aktif metabolit M-II: 2 - 5 saat)',
    metabolismEnzymes: ['CYP1A2 (ANA YOL!)', 'CYP2C alt ailesi', 'CYP3A4'],
    receptorProfile: [
      { target: 'MT1 & MT2 Melatonin Reseptör Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'GABA reseptörüne bağlanmadan suprakiazmatik çekirdek üzerinden uyku-uyanıklık fazını destekler; kötüye kullanım potansiyeli yoktur' }
    ],
    commonSideEffects: ['Somnolans', 'Baş dönmesi', 'Yorgunluk', 'Nadir hiperprolaktinemi / testosteron düşüşü (uzun kullanımda)'],
    blackBoxWarnings: ['KRİTİK KONTRENDİKASYON: Güçlü CYP1A2 inhibitörü olan FLUVOKSAMİN ile birlikte kullanımı KESİNLİKLE KONTRENDİKEDİR (Eğri altı alan ~190 kat artar!). Ağır karaciğer yetmezliğinde kullanılmaz.'],
    monitoringLabs: ['Fluvoksamin ve siprofloksasin başta olmak üzere CYP1A2 inhibitör taraması; amenore/galaktore gelişirse prolaktin.'],
    pregnancyLactation: 'Gebelik ve emzirmede insan verisi sınırlıdır.',
    clinicalPearls: [
      'AASM Kılavuzu ramelteonun uyku latansında mütevazı bir kısalma sağladığını ancak bağımlılık yapmayan profili nedeniyle madde kullanım öykülü hastalarda avantajlı olabileceğini belirtir; fluvoksamin yasağı mutlaka akılda tutulmalıdır.'
    ],
    formulationsTR: 'TR ve AB\'de ruhsatlı değildir.',
    regulatoryNotes: 'FDA onaylı (non-scheduled); EMA ve TR onayı yoktur.',
    references: ['FDA DailyMed: Rozerem', 'AASM Insomnia Guideline']
  },
  {
    id: 'lemborexant',
    genericName: 'Lemboreksant',
    brandNamesTR: ['Dayvigo (ABD/Japonya/Kanada onaylı — AB ve TR ruhsatı yok)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2019), Kanada ve Japonya insomni onaylı Dual Oreksin Reseptör Antagonisti (DORA); merkezi EMA ve TİTCK/TR ruhsatı henüz yoktur.',
    indications: ['İnsomni Bozukluğu (uykuya dalma ve uykuyu sürdürme güçlüğü)'],
    startingDose: '5 mg gece yatmadan hemen önce (uyanmaya ≥7 saat kalmış olmalıdır)',
    targetDose: '5 - 10 mg/gece',
    maxDose: '10 mg/gece (orta CYP3A4 inhibitörleriyle maks 5 mg; güçlü CYP3A4 inhibitörleri/indükleyicilerle KULLANILMAZ; orta karaciğer yetmezliğinde maks 5 mg)',
    halfLife: '17 - 19 saat (efektif yarı ömür)',
    metabolismEnzymes: ['CYP3A4 (ana yol)', 'CYP3A5'],
    receptorProfile: [
      { target: 'OX2R > OX1R Dual Oreksin Antagonisti', affinity: 'Çok Yüksek', clinicalEffect: 'Uykuyu başlatmada ve gece uyanmalarını azaltmada güçlü etki; benzodiazepin/Z-ilaçlarına göre daha az denge/bellek bozukluğu' }
    ],
    commonSideEffects: ['Somnolans (~%7-10)', 'Baş ağrısı', 'Kabus/anormal rüyalar', 'Uyku paralizisi (nadir)'],
    blackBoxWarnings: ['Narkolepsi hastalarında KONTRENDİKEDİR! Ertesi gün sürüş bozukluğu ve kompleks uyku davranışları açısından dikkatli olunmalıdır.'],
    monitoringLabs: ['CYP3A4 ilaç etkileşimleri (flukonazol/verapamil/eritromisin ile doz 5 mg\'ı geçmemelidir!), hepatik fonksiyon, gündüz uyanıklık.'],
    pregnancyLactation: 'Gebelik/emzirme insan verisi yetersizdir.',
    clinicalPearls: [
      'Meta-analizlerde (De Crescenzo et al., Lancet 2022) hem uykuya dalma hem uyku sürdürümünde güçlü DORA etkinliği göstermiş; ancak ~17-19 saatlik yarı ömrü nedeniyle özellikle 10 mg dozda sabah somnolansı daridoreksanta göre daha sık olabilmektedir.'
    ],
    formulationsTR: 'TR ve AB\'de ruhsatlı değildir (5 mg ve 10 mg tabletler ABD/Japonya/Kanada\'dadır).',
    regulatoryNotes: 'FDA / Health Canada / PMDA onaylı; EMA/TİTCK onayı yok.',
    references: ['FDA DailyMed: Dayvigo', 'SUNRISE-1 & SUNRISE-2 Phase 3 Trials']
  },
  {
    id: 'daridorexant',
    genericName: 'Daridoreksant',
    brandNamesTR: ['Quviviq (FDA, EMA ve MHRA onaylı — TR’de rutin geri ödeme/eczanede yok)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (Ocak 2022), EMA (Nisan 2022) ve MHRA/UK tarafından onaylanmış tek büyük DORA (Dual Oreksin Reseptör Antagonisti); TİTCK/TR rutin eczane piyasasında henüz yer almamaktadır.',
    indications: ['Kronik İnsomni Bozukluğu (≥3 aydır süren ve gün içi işlevselliği bozan uykusuzluk — EMA/FDA)'],
    startingDose: '25 - 50 mg gece yatmadan 30 dk önce (uyanmaya ≥7 saat kala)',
    targetDose: '50 mg/gece (AB/İngiltere önerilen standart doz; orta karaciğer yetmezliği veya orta CYP3A4 inhibitörlerinde 25 mg)',
    maxDose: '50 mg/gece (güçlü CYP3A4 inhibitörleriyle veya ağır karaciğer yetmezliğinde KONTRENDİKEDİR!)',
    halfLife: '~8 saat (ertesi gün birikimi önleyecek şekilde optimize kısa yarı ömür!)',
    metabolismEnzymes: ['CYP3A4 (%89 ana yol)'],
    receptorProfile: [
      { target: 'OX1R & OX2R Dual Oreksin Reseptör Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: '8 saatlik yarı ömür sayesinde ertesi gün rezidüel uyuşukluk minimumken hem uyku hem gün içi işlevsellik iyileşir' }
    ],
    commonSideEffects: ['Baş ağrısı', 'Hafif somnolans/yorgunluk', 'Baş dönmesi', 'Mide bulantısı'],
    blackBoxWarnings: ['Narkolepsi hastalarında KONTRENDİKEDİR! Güçlü CYP3A4 inhibitörleri (ritonavir, itrakonazol, klaritromisin) ile birlikte kullanılmamalıdır.'],
    monitoringLabs: ['Ağır karaciğer yetmezliği ve CYP3A4 etkileşim taraması; depresyon/intihar düşüncesi izlemi.'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır.',
    clinicalPearls: [
      'EMA ve NICE (TA922) onaylı tek DORA ajanıdır; farmakokinetiği ~8 saatlik yarı ömürle gün içi kalıntı sedasyonu en aza indirecek şekilde tasarlanmıştır.'
    ],
    formulationsTR: 'TR\'de henüz yaygın eczane satışı bulunmamaktadır; ABD/AB\'de 25 mg ve 50 mg film tabletleri bulunur.',
    regulatoryNotes: 'FDA + EMA + MHRA + NICE onaylı; TR rutin ruhsatı henüz bulunmamaktadır.',
    references: ['FDA DailyMed: Quviviq', 'EMA EPAR: Quviviq', 'Mignot et al., Lancet Neurology 2022']
  },
  {
    id: 'mixed_amphetamine_salts',
    genericName: 'Mikst Amfetamin Tuzları',
    brandNamesTR: ['Adderall / Adderall XR (ABD/Kanada onaylı — TR ve birçok AB ülkesinde ruhsatlı/mevcut DEĞİL)'],
    drugClass: 'DEHB İlacı',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA ve Kanada\'da DEHB ve narkolepsi için birinci basamak uyarıcıdır; Türkiye\'de ve pek çok Avrupa ülkesinde ruhsatlı değildir (TR\'de metilfenidat ve lisdeksamfetamin mevcuttur).',
    indications: ['Dikkat Eksikliği Hiperaktivite Bozukluğu (DEHB ≥3/6 yaş ve erişkin)', 'Narkolepsi'],
    startingDose: 'IR: 5 mg günde 1-2 kez; XR: 10 - 20 mg sabah günde 1 kez',
    targetDose: '20 - 40 mg/gün',
    maxDose: 'DEHB\'de erişkinde genellikle 40 mg/gün (XR 40 mg; bazı etiketlerde narkolepside 60 mg/gün)',
    halfLife: 'd-Amfetamin ~10 saat; l-Amfetamin ~13 saat (idrar pH\'sından etkilenir!)',
    metabolismEnzymes: ['CYP2D6', 'Deaminasyon/Glisin konjugasyonu + Renal pH-bağımlı atılım (asidik idrar atılımı hızlandırır!)'],
    receptorProfile: [
      { target: 'DAT & NET Ters Taşınım (Presinaptik Salınım) + VMAT2', affinity: 'Çok Yüksek', clinicalEffect: 'Dopamin ve norepinefrini hem geri alım inhibisyonu hem de veziküler salınımla güçlü biçimde artırır' }
    ],
    commonSideEffects: ['İştahsızlık ve kilo kaybı', 'Uykusuzluk', 'Kalp hızı ve kan basıncı artışı', 'Ağız kuruluğu', 'İrritabilite / akşam reboundu'],
    blackBoxWarnings: [
      'KÖTÜYE KULLANIM VE BAĞIMLILIK POTANSİYELİ (FDA Kutu Uyarısı — Schedule II): Kişisel/ailevi kalp hastalığı, ani ölüm, aritmi öyküsünde kullanılmadan kardiyak değerlendirme; MAOI ile 14 gün içinde KONTRENDİKEDİR!'
    ],
    monitoringLabs: ['Başlangıç ve her ziyarette TA, nabız, çocuklarda boy/kilo büyüme eğrisi; ailevi ani ölüm/kardiyomiyopati öyküsü varsa EKG.'],
    pregnancyLactation: 'Gebelikte büyüme geriliği/erken doğum riskleri açısından bireysel karar; emzirmede süte geçer (yüksek dozlarda bebekte huzursuzluk/uykusuzluk izlemi).',
    clinicalPearls: [
      'Asidik içecekler/C vitamini amfetamin emilimini azaltır ve renal klirensi hızlandırır; sodyum bikarbonat/antiasitler kan düzeyini artırır.',
      'Reçetesiz suistimal riski nedeniyle kırmızı/sıkı kontrollü ilaç sınıfındadır.'
    ],
    formulationsTR: 'TR\'de ruhsatlı ticari Adderall formu yoktur; amfetamin sınıfı olarak yalnızca ön-ilaç lisdeksamfetamin (Elvanse) ruhsatlıdır.',
    regulatoryNotes: 'FDA onaylı; TR\'de bulunmamaktadır.',
    references: ['FDA DailyMed: Adderall XR', 'NICE NG87 ADHD Guideline']
  },
  {
    id: 'dexmethylphenidate',
    genericName: 'Deksmetilfenidat',
    brandNamesTR: ['Focalin / Focalin XR (ABD — TR’de rasemik metilfenidat ruhsatlıdır)'],
    drugClass: 'DEHB İlacı',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA DEHB (≥6 yaş ve erişkin) onaylı; metilfenidatın farmakolojik olarak aktif d-threo enantiyomeridir; TR\'de saf d-izomer yerine rasemik metilfenidat (Ritalin, Concerta, Medikinet) pazarlanmaktadır.',
    indications: ['Dikkat Eksikliği Hiperaktivite Bozukluğu (DEHB ≥6 yaş ve erişkin)'],
    startingDose: 'IR: 2.5 mg günde 2 kez; XR: 5 - 10 mg sabah tek doz (rasemik metilfenidat dozunun ~YARISI yeterlidir!)',
    targetDose: '10 - 30 mg/gün',
    maxDose: 'IR: 20 mg/gün; XR: 30 mg/gün (çocuk/ergen), 40 mg/gün (erişkin)',
    halfLife: '~2.2 - 3 saat (XR çift pik salınım ile 8–12 saat klinik etki)',
    metabolismEnzymes: ['CES1A1 (Karboksilesteraz-1 de-esterifikasyonu — CYP450 etkileşimi minimal)'],
    receptorProfile: [
      { target: 'DAT & NET İnhibisyonu (Aktif d-izomer)', affinity: 'Çok Yüksek', clinicalEffect: 'Rasemik metilfenidata kıyasla yarı miligram dozda eşdeğer odaklanma etkisi' }
    ],
    commonSideEffects: ['İştah azalması', 'Uykusuzluk', 'Baş ağrısı', 'Karın ağrısı', 'TA ve nabız artışı'],
    blackBoxWarnings: ['Yüksek suistimal/bağımlılık potansiyeli (Schedule II — FDA Kutu Uyarısı); ciddi yapısal kalp hastalığı/aritmi ve 14 gün içi MAOI kullanımında KONTRENDİKEDİR.'],
    monitoringLabs: ['Her ziyarette kan basıncı, kalp hızı, boy/kilo büyüme eğrisi ve kardiyak öykü.'],
    pregnancyLactation: 'Rasemik metilfenidat verilerine göre düşük-orta geçiş; bireysel yarar-risk değerlendirmesi yapılır.',
    clinicalPearls: [
      'Rasemik metilfenidattan deksmetilfenidata geçerken doz yarı yarıya azaltılır (örn. 20 mg metilfenidat ≈ 10 mg deksmetilfenidat).'
    ],
    formulationsTR: 'TR\'de bulunmamaktadır; rasemik metilfenidat formları kullanılır.',
    regulatoryNotes: 'FDA onaylı; TR\'de rasemik metilfenidat eşdeğerleri kullanılır.',
    references: ["Efficacy and safety of dexmethylphenidate extended-release capsules in adults with ADHD (2006) · PMID: 17137560", "Efficacy and safety of dexmethylphenidate extended-release capsules in children with ADHD (2009) · PMID: 19702487", "Double-blind, placebo-controlled trial of dexmethylphenidate and racemic methylphenidate in children with ADHD (2004) · PMID: 15502600"]
  },
  {
    id: 'viloxazine',
    genericName: 'Viloksazin',
    brandNamesTR: ['Qelbree (ABD FDA onaylı DEHB ilacı — TR ruhsatı yok)'],
    drugClass: 'DEHB İlacı',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2021-2022) ≥6 yaş çocuk/ergen ve erişkin DEHB için stimülan-olmayan (non-stimulant) SNRI-benzeri ajan olarak onaylıdır; TR\'de ruhsatlı değildir.',
    indications: ['DEHB (≥6 yaş Çocuk, Ergen ve Erişkin — Non-stimülan seçenek)'],
    startingDose: '6–11 yaş: 100 mg/gün; 12–17 yaş & Erişkin: 200 mg/gün tek doz',
    targetDose: 'Çocuk: 100 - 400 mg/gün; Erişkin: 200 - 600 mg/gün',
    maxDose: 'Çocuk/Ergen: 400 mg/gün; Erişkin: 600 mg/gün (ağır böbrek yetmezliğinde maks 200 mg/gün)',
    halfLife: '~7 saat',
    metabolismEnzymes: ['CYP2D6 & UGT1A9/2B15; KENDİSİ GÜÇLÜ CYP1A2 İNHİBİTÖRÜDÜR!'],
    receptorProfile: [
      { target: 'NET İnhibisyonu & 5-HT2B Antagonisti / 5-HT2C Agonisti', affinity: 'Yüksek', clinicalEffect: 'Stimülan olmayan DEHB etkinliği; kapsül açılarak elma püresine serpilebilir' }
    ],
    commonSideEffects: ['Somnolans ve yorgunluk', 'İştah azalması', 'Mide bulantısı / kusma', 'Uykusuzluk', 'Hafif nabız/TA artışı'],
    blackBoxWarnings: [
      '1. İNTİHAR DÜŞÜNCE VE DAVRANIŞLARI (FDA Kutu Uyarısı — çocuk/ergen/erişkinlerde %0.9 vs plasebo %0.4!).',
      '2. KRİTİK CYP1A2 KONTRENDİKASYONU: GÜÇLÜ CYP1A2 İNHİBİTÖRÜ olması nedeniyle RAMELTEON, TİZANİDİN, ALOSETRON, duloksetin, teofilin ve KLOZAPİN/OLANZAPİN düzeylerini TEHLİKELİ DÜZEYDE YÜKSELTİR!'
    ],
    monitoringLabs: ['Her ziyarette intihar düşüncesi, kan basıncı/kalp hızı ve CYP1A2 substrat ilaç (özellikle klozapin, olanzapin, duloksetin, melatonin, kafein!) kontrolü.'],
    pregnancyLactation: 'Gebelik ve emzirmede insan verisi sınırlıdır (hayvan çalışmalarında maternal toksisite nedeniyle gebelikte dikkat).',
    clinicalPearls: [
      'En kritik farmakolojik tuzak: Atomoksetinden farklı olarak viloksazin ÇOK GÜÇLÜ BİR CYP1A2 İNHİBİTÖRÜDÜR — kliniğe başvuran hastada klozapin/olanzapin/kafein/melatonin toksisitesi yapabilir!'
    ],
    formulationsTR: 'TR\'de ruhsatlı değildir; ABD\'de 100, 150 ve 200 mg ER kapsüller mevcuttur.',
    regulatoryNotes: 'FDA onaylı (non-scheduled); TR ve EMA onayı yoktur.',
    references: ["Phase III randomized trial of viloxazine extended-release capsules in adults with ADHD (2022) · PMID: 35896943 · DOI: 10.1007/s40263-022-00938-w", "Phase III randomized placebo-controlled trial of viloxazine extended-release in school-age children with ADHD (2020) · PMID: 32723670", "Efficacy and Safety of Extended-Release Viloxazine in Children and Adolescents with ADHD: systematic review and meta-analysis (2023) · PMID: 38137075"]
  },
  {
    id: 'solriamfetol',
    genericName: 'Solriamfetol',
    brandNamesTR: ['Sunosi (FDA, EMA ve MHRA onaylı — TR’de yalnızca özel ithalat)'],
    drugClass: 'DEHB İlacı',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA, EMA ve MHRA: Narkolepsi ve Obstrüktif Uyku Apnesine (OUAS) bağlı aşırı gündüz uykululuğu (EDS) için onaylıdır; TR\'de rutin eczane listesinde değildir.',
    indications: ['Narkolepsi veya Obstrüktif Uyku Apnesine (OUAS) Bağlı Aşırı Gündüz Uykululuğu (EDS)'],
    startingDose: 'Narkolepsi: 75 mg sabah uyanınca; OUAS: 37.5 mg sabah uyanınca (uykudan ≥9 saat önce!)',
    targetDose: '75 - 150 mg sabah günde 1 kez',
    maxDose: '150 mg/gün (300 mg/gün ek yarar olmadan hipertansiyon riskini artırır! Orta/ağır böbrek yetmezliğinde doz düşürülür, ESRD\'de önerilmez)',
    halfLife: '~7.1 saat (değişmeden böbrekten atılır)',
    metabolismEnzymes: ['Minimal hepatik metabolizma; %95 DEĞİŞMEDEN RENAL ATILIM (CYP450 etkileşimi yok!)'],
    receptorProfile: [
      { target: 'DAT & NET İnhibitörü (NDRI — Amfetamin gibi veziküler salınım yapmaz)', affinity: 'Orta', clinicalEffect: 'OUAS (CPAP devam ederken!) ve narkolepside güçlü uyanıklık artışı' }
    ],
    commonSideEffects: ['Baş ağrısı', 'Bulantı', 'İştah azalması', 'Anksiyete/sinirlilik', 'Kan basıncı ve kalp hızı artışı', 'Uykusuzluk'],
    blackBoxWarnings: ['Kardiyovasküler Riskler: TA ve kalp hızı yükseltir (stabil olmayan kardiyovasküler hastalık ve yakın MI/aritmi hastalarında kaçınılır); 14 gün içinde MAOI ile KONTRENDİKEDİR.'],
    monitoringLabs: ['Başlangıç ve düzenli TA, kalp hızı ve eGFR (böbrek fonksiyonu!); OUAS hastalarında altta yatan CPAP tedavisi ASLA bırakılmamalıdır!'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır.',
    clinicalPearls: [
      'Neredeyse tamamen böbrekten değişmeden atıldığı için CYP450 üzerinden hormonal kontraseptiflerin (modafinil aksine!) etkinliğini DÜŞÜRMEZ!',
      'OUAS\'ta hava yolu tıkanıklığını tedavi etmez—hastanın CPAP/maske tedavisini sürdürmesi zorunludur.'
    ],
    formulationsTR: 'TR\'de rutin ticari satışı yoktur; AB/ABD\'de 75 mg ve 150 mg bölünebilir tabletler mevcuttur.',
    regulatoryNotes: 'FDA + EMA + MHRA onaylı; TR\'de özel ithalat kapsamındadır.',
    references: ['FDA DailyMed: Sunosi', 'EMA EPAR: Sunosi']
  },
  {
    id: 'pitolisant',
    genericName: 'Pitolisant',
    brandNamesTR: ['Wakix (FDA, EMA ve MHRA onaylı — TR’de yalnızca özel ithalat)'],
    drugClass: 'DEHB İlacı',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'EMA (2016), MHRA ve FDA (yetişkin ve ≥6 yaş pediyatrik narkolepsi/katapleksi) onaylı tek H3 reseptör ters agonisti; kontrollü/suistimal sınıfında DEĞİLDİR (non-scheduled); TR\'de özel ithalattır.',
    indications: ['Narkolepside Aşırı Gündüz Uykululuğu (EDS) ve Katapleksi (FDA/EMA; non-scheduled)'],
    startingDose: 'Hafta 1: 8.9 mg (ABD) / 9 mg (AB) sabah kahvaltıyla; Hafta 2: 17.8 mg/gün',
    targetDose: '17.8 - 35.6 mg/gün sabah günde 1 kez (3. haftadan itibaren maks 35.6 mg [AB 36 mg eşdeğeri])',
    maxDose: '35.6 mg/gün (CYP2D6 yavaş metabolize edici veya güçlü inhibitörlerle maks 17.8 mg/gün; ağır karaciğer yetmezliğinde KONTRENDİKE)',
    halfLife: '~10 - 20 saat',
    metabolismEnzymes: ['CYP2D6 (ana yol!)', 'CYP3A4 (ve kendisi zayıf-orta CYP3A4 indükleyicisi -> hormonal kontraseptifleri azaltabilir!)'],
    receptorProfile: [
      { target: 'Histamin H3 Otoreseptör Antagonisti / Ters Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Tüberomamiller çekirdekte histamin, dopamin, NE ve asetilkolin salınımını artırarak uyanıklığı ve katapleksi kontrolünü sağlar' }
    ],
    commonSideEffects: ['Uykusuzluk', 'Bulantı', 'Anksiyete / sinirlilik', 'Baş ağrısı', 'QTc uzaması (özellikle supraterapötik/CYP2D6 inhibisyonunda)'],
    blackBoxWarnings: ['QTc UZAMASI: Konjenital uzun QT, QTc > 500 ms veya QTc uzatan ilaçlarla kaçınılır; ağır karaciğer yetmezliğinde kontrendikedir. Hormonal doğum kontrol etkinliğini tedavi sırasında ve kesildikten sonra 21 gün boyunca azaltabilir!'],
    monitoringLabs: ['Kardiyak risk veya CYP2D6 inhibitörlü hastalarda EKG (QTc), hepatik/renal fonksiyon ve kadın hastalarda alternatif doğum kontrolü (bariyer/RİA) uyarısı!'],
    pregnancyLactation: 'Gebelikte kaçınılır (hayvan teratojenite/kontraseptif etkileşim uyarısı); emzirme insan verisi düşüktür.',
    clinicalPearls: [
      'Diğer narkolepsi ilaçlarından (modafinil/amfetamin/oksibat) farklı olarak mezolimbik dopamin artışı yapmadığı için ABD DEA tarafından "kontrollü/bağımlılık yapan" madde sınıfına ALINMAMIŞTIR!',
      'H1-antihistaminikler (difenhidramin, hidroksizin, ketyapin/mirtazapin H1 etkisi) santral histamini bloke ederek pitolisantın etkisini azaltabilir.'
    ],
    formulationsTR: 'TR\'de rutin eczanede yoktur; AB/ABD\'de 4.45 mg (4.5 mg) ve 17.8 mg (18 mg) tabletleri bulunur.',
    regulatoryNotes: 'FDA + EMA + MHRA onaylı; TR\'de özel temin yoluyla ulaşılabilir.',
    references: ['FDA DailyMed: Wakix', 'EMA EPAR: Wakix', 'HARMONY-1 Trial (Dauvilliers et al., Lancet Neurol 2013)']
  },
  {
    id: 'armodafinil',
    genericName: 'Armodafinil',
    brandNamesTR: ['Nuvigil (ABD FDA onaylı R-modafinil — TR’de rasemik Modafinil/Modiodal mevcuttur)'],
    drugClass: 'DEHB İlacı',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA narkolepsi, OUAS kalıntı uykululuğu ve vardiya çalışması uyku bozukluğu için onaylıdır; TR\'de rasemik modafinil ruhsatlıdır.',
    indications: ['Narkolepsi', 'OUAS Tedavisine Rağmen Kalıntı Gündüz Uykululuğu', 'Vardiya Çalışması Uyku Bozukluğu (Shift Work Disorder)'],
    startingDose: '150 mg sabah (vardiya bozukluğunda işten 1 saat önce)',
    targetDose: '150 - 250 mg/gün tek doz',
    maxDose: '250 mg/gün (ağır karaciğer yetmezliğinde doz yarıya indirilir)',
    halfLife: '~15 saat (rasemik modafinilin uzun etkili aktif R-enantiyomeri; gün boyu daha stabil plazma düzeyi)',
    metabolismEnzymes: ['Karaciğer hidroliz & CYP3A4; KENDİSİ CYP3A4 İNDÜKLEYİCİSİ VE CYP2C19 İNHİBİTÖRÜDÜR!'],
    receptorProfile: [
      { target: 'Zayıf DAT İnhibitörü (Atipik Uyanıklık Ajanı)', affinity: 'Orta', clinicalEffect: 'Günün ilerleyen saatlerinde S-modafinile göre daha kalıcı uyanıklık sağlar' }
    ],
    commonSideEffects: ['Baş ağrısı', 'Bulantı', 'Baş dönmesi', 'Uykusuzluk', 'Anksiyete', 'Nadir ciddi cilt reaksiyonları (SJS / TEN / DRESS)'],
    blackBoxWarnings: ['CİDDİ DERİ DÖKÜNTÜSÜ (SJS, TEN, DRESS — herhangi bir döküntüde DERHAL kesilir!); hormonal doğum kontrol hapı/implant başarısızlığı (CYP3A4 indüksiyonu — tedavi ve sonrası 1 ay ek koruma şart!).'],
    monitoringLabs: ['TA ve nabız, cilt döküntüsü uyarısı, doğum kontrolü yöntemi sorgulaması ve CYP3A4/CYP2C19 etkileşimleri (sitalopram/klomipramin/diazepam artışı, ketiapin/hormonal kontraseptif düşüşü!).'],
    pregnancyLactation: 'FDA/MHRA gebelik kayıtları konjenital malformasyon riskinde artışa işaret etmiştir—gebelikte kaçınılır!',
    clinicalPearls: [
      'Aynen modafinil gibi, etinilestradiol içeren tüm hormonal kontraseptiflerin (hap, yama, halka, implant) etkinliğini bozar ve gebelikte teratojenite kuşkusu nedeniyle mutlaka bariyer/hormonsuz yöntem eklenmelidir.'
    ],
    formulationsTR: 'TR\'de armodafinil yerine rasemik modafinil (Modiodal, Modiwake vb.) mevcuttur.',
    regulatoryNotes: 'FDA onaylı; TR\'de rasemik modafinil bulunur.',
    references: ['FDA DailyMed: Nuvigil', 'MHRA Modafinil Pregnancy Safety Update']
  }
];
