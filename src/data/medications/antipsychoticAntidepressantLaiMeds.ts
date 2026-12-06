import { Medication } from '../../types';

export const ANTIPSYCHOTIC_ANTIDEPRESSANT_LAI_MEDS: Medication[] = [
  // Antipsikotikler (3)
  {
    id: 'fluphenazine',
    genericName: 'Flufenazin (Oral / Dekanoat Depo)',
    brandNamesTR: ['Modecate / Prolixin (Türkiye’de aktif ticari bulunurluğu ve ruhsat durumu TİTCK üzerinden kontrol edilmelidir)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Şizofreni ve kronik psikotik bozukluklar (idame için dekanoat depo formu dahil)'],
    startingDose: 'Oral: 2.5–5 mg/gün; Dekanoat Depo: 12.5–25 mg IM 2–4 haftada bir (test toleransı sonrası)',
    targetDose: 'Oral 2.5–10 mg/gün; Depo 12.5–50 mg IM her 2–4 hafta',
    maxDose: 'Oral 20–40 mg/gün; Depo 100 mg/doz',
    halfLife: 'Oral 15 saat; Dekanoat IM tek doz ~7–10 gün (kararlı durumda ~14+ gün)',
    metabolismEnzymes: ['CYP2D6 ve UGT (güçlü CYP2D6 inhibitörleriyle düzey yükselir)'],
    receptorProfile: [
      { target: 'D2 Dopamin Reseptör Antagonisti (Yüksek Potensli Piperazin Fenotiyazin)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü antipsikotik etki + YÜKSEK EPS, AKATİZİ VE TARDİF DİSKİNEZİ RİSKİ' }
    ],
    commonSideEffects: ['Şiddetli EPS (distoni, parkinsonizm, akatizi)', 'Tardif diskinezi', 'Hiperprolaktinemi (galaktore, amenore)', 'Nöroleptik Malign Sendrom (NMS)', 'Sedasyon ve antikolinerjik yan etkiler (klorpromazine kıyasla düşük)'],
    blackBoxWarnings: ['Demanslı yaşlı psikoz hastalarında mortalite artışı (FDA Kutu Uyarısı).'],
    monitoringLabs: ['AIMS (6 ayda bir), EPS skoru, prolaktin semptomları, EKG (QTc) ve yıllık metabolik panel.'],
    pregnancyLactation: 'Gebelikte yalnızca yüksek risk-yarar durumunda; son trimesterde neonatal EPS/yoksunluk izlemi gerekir.',
    clinicalPearls: [
      'Haloperidol ile eşdeğer düzeyde yüksek potensli bir 1. kuşak antipsikotiktir; uzun etkili dekanoat formu (2–4 hafta aralıklı) tarihi öneme sahiptir, ancak günümüzde EPS ve TD riski daha düşük olan 2. kuşak LAI’lar önceliklendirilmektedir.'
    ],
    formulationsTR: 'Türkiye’de aktif bulunurluğu zaman içinde değişmiş olup reçete öncesi TİTCK güncel listesi doğrulanmalıdır.',
    regulatoryNotes: 'Yüksek potensli klasik antipsikotik; yüksek TD insidansı nedeniyle yakından izlenir.',
    references: ['FDA DailyMed: Fluphenazine', 'APA Schizophrenia Guideline', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'asenapine',
    genericName: 'Asenapin',
    brandNamesTR: ['Sycrest / Saphris (Türkiye’de aktif ticari bulunurluğu ve ruhsat durumu TİTCK üzerinden kontrol edilmelidir)'],
    drugClass: 'Atipik Antipsikotik (2./3. Kuşak)',
    indications: ['Bipolar I Bozukluk (akut mani/karma dönem ve idame)', 'Şizofreni (erişkin)'],
    startingDose: '5 mg DİL ALTI (SUBLİNGUAL) günde 2 kez (Bipolar manide doğrudan 10 mg 2x1 başlanabilir)',
    targetDose: '10–20 mg/gün (5–10 mg 2x1)',
    maxDose: '20 mg/gün',
    halfLife: '24 saat',
    metabolismEnzymes: ['UGT1A4 doğrudan glukuronidasyonu + CYP1A2 (fluvoksamin CYP1A2 yoluyla düzeyini artırır!)'],
    receptorProfile: [
      { target: '5-HT2A, 5-HT2C, D2, Alfa-2 ve H1 Antagonisti (M1 affinitesi çok düşük)', affinity: 'Çok Yüksek', clinicalEffect: 'Sublingual emilimle yüksek antimanik ve antipsikotik etkinlik; görece nötr metabolik profil' }
    ],
    commonSideEffects: ['ORAL HİPOESTEZİ (DİLDE VE AĞIZDA GEÇİCİ UYUŞMA / ACI TAT!)', 'Sedasyon/somnolans', 'Akatizi ve EPS (orta-düşük)', 'Alerjik dil/boğaz ödemi (nadir anaflaksi uyarısı!)', 'Hafif kilo artışı (olanzapinden belirgin düşük)'],
    blackBoxWarnings: ['Demanslı yaşlı psikoz hastalarında mortalite artışı (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Metabolik panel (açlık glukoz, lipid, BKİ), ağız içi mukozal iritasyon veya aşırı duyarlılık reaksiyonu, EPS.'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlı olup 3. trimesterde neonatal EPS/yoksunluk açısından izlem önerilir.',
    clinicalPearls: [
      'MUTLAK UYGULAMA KURALI: Asenapin YUTULURSA karaciğerde ilk geçiş metabolizması nedeniyle biyoyararlanımı <%2’ye düşer (NEREDEYSE TAMAMEN ETKİSİZLEŞİR)! Tablet dil altında hızla eritilmeli ve SONRASINDA EN AZ 10 DAKİKA SU İÇİLMEMELİ / YEMEK YENMEMELİDİR!',
      'Dilde hafif uyuşma (5-HT/lokal etki) beklenen bir yan etkidir; ancak dilde/boğazda şişme ve nefes darlığı görülürse Tip-1 aşırı duyarlılık açısından hemen kesilmelidir.'
    ],
    formulationsTR: 'Türkiye piyasasında standart ticari erişimi sınırlı/yoktur; yurtdışı kılavuz referansıdır.',
    regulatoryNotes: 'EMA (Sycrest — Bipolar I mani) ve FDA (Saphris — Şizofreni & Bipolar I) onaylıdır.',
    references: ['FDA DailyMed: Saphris', 'EMA EPAR: Sycrest', 'CANMAT Bipolar Guidelines']
  },
  {
    id: 'levomepromazine',
    genericName: 'Levomepromazin (Metotrimeprazin)',
    brandNamesTR: ['Nozinan (Türkiye’de aktif ticari bulunurluğu ve ruhsat durumu TİTCK üzerinden kontrol edilmelidir)'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Şizofreni / şiddetli psikomotor ajitasyon (güçlü sedasyon gereken seçilmiş vakalar)', 'Palyatif bakımda dirençli bulantı/kusma ve terminal ajitasyon/ağrı'],
    startingDose: 'Ayaktan 25–50 mg/gün (bölünmüş veya akşam); palyatifte 6.25–25 mg/gün; yaşlılarda belirgin ortostatik risk nedeniyle kaçınılır',
    targetDose: '75–200 mg/gün (ajitasyon/psikozda)',
    maxDose: '300–600 mg/gün (ağır yatan hasta dışında nadiren çıkılır)',
    halfLife: '15–30 saat',
    metabolismEnzymes: ['CYP2D6 ve CYP3A4 (güçlü CYP2D6 inhibitörü olabilir!)'],
    receptorProfile: [
      { target: 'Histamin H1, Alfa-1 Adrenerjik, D2, 5-HT2A ve Muskarinik Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Klorpromazine benzer çok yüksek sedasyon, güçlü alfa-1 blokajı ve hipotansiyon' }
    ],
    commonSideEffects: ['ŞİDDETLİ ORTOSTATİK HİPOTANSİYON VE BAYILMA!', 'Ağır sedasyon', 'Güçlü antikolinerjik etkiler', 'QTc uzaması', 'EPS / NMS'],
    blackBoxWarnings: ['Demanslı yaşlı hastalarda ölüm riski artışı (tüm antipsikotikler sınıf uyarısı).'],
    monitoringLabs: ['Yatarak ve ayakta kan basıncı (ilk dozlardan sonra düşme/senkop riski!), EKG (QTc), antikolinerjik yük.'],
    pregnancyLactation: 'Gebelik ve emzirmede veriler sınırlıdır; zorunlu değilse kaçınılır.',
    clinicalPearls: [
      'Düşük potensli fenotiyazin grubu üyesidir; günlük pratikte Türkiye’de sedatif antipsikotik olarak klorpromazin, ketiapin ve olanzapin çok daha yaygın kullanılsa da Avrupa/Türkiye klasik psikiyatri ve palyatif tıp literatüründe yeri vardır.'
    ],
    formulationsTR: 'Türkiye piyasasında aktif tedarik durumu dönemlik olduğundan TİTCK üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Klasik fenotiyazin antipsikotik; ağır ortostatik hipotansiyon ve QT riski nedeniyle dikkatle kullanılır.',
    references: ['Maudsley Prescribing Guidelines', 'WHO Model Formulary / Palliative Care Guidelines', 'UK EMC: Nozinan SmPC']
  },
  // Özel antidepresanlar (5)
  {
    id: 'esketamine',
    genericName: 'Esketamin Nazal Sprey (S-Ketamin)',
    brandNamesTR: ['Spravato (Türkiye’de aktif ticari erişimi, ruhsat ve özel klinik REMS/uygulama koşulları TİTCK üzerinden doğrulanmalıdır)'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Tedaviye Dirençli Majör Depresif Bozukluk (TRD — en az 2 antidepresana yanıtsızlıkta; FDA/EMA onaylı)', 'Akut İntihar Düşüncesi/Davranışı Eşlik Eden MDB’de hızlı semptomatik etki (FDA)'],
    startingDose: '56 mg intranazal (2 sprey cihazı) haftada 2 kez (1–4. haftalar) -> sonrasında klinik yanıtla 56–84 mg haftada 1 ve 2 haftada 1 idame; genellikle oral antidepresana eklenir (FDA yeni monoterapi onay güncellemesi mevcut)',
    targetDose: '56 mg veya 84 mg intranazal seans başı (ASLA EVE VERİLMEZ — yalnızca sertifikalı klinikte uygulanır!)',
    maxDose: '84 mg / seans',
    halfLife: '7–12 saat (S-izomer ketamin; pik plazma 20–40 dk)',
    metabolismEnzymes: ['CYP2B6 ve CYP3A4 (noresketamin)'],
    receptorProfile: [
      { target: 'NMDA Glutamat Reseptör Antagonisti (Non-kompetitif)', affinity: 'Yüksek', clinicalEffect: 'Saatler–günler içinde hızlı AMPA aktivasyonu, BDNF salınımı ve prefrontal sinaptogenez (hızlı antidepresan etki!)' }
    ],
    commonSideEffects: ['GEÇİCİ DİSSOSİYASYON (uygulama sonrası 15–90 dk; kendi kendine geçer)', 'AKUT HİPERTANSİYON PİKİ (uygulamadan 40 dk sonra pik!)', 'Sedasyon, baş dönmesi/vertigo', 'Bulantı (2 saat öncesinden aç kalınması önerilir)'],
    blackBoxWarnings: [
      'SEDASYON, DİSSOSİYASYON VE SOLUNUM DEPRESYONU: Hasta sertifikalı sağlık kuruluşunda uygulamadan sonra EN AZ 2 SAAT GÖZLEM ALTINDA TUTULMALI ve O GÜN ARAÇ KULLANMAMALIDIR (FDA REMS Programı)!',
      'Kötüye kullanım potansiyeli ve intihar düşüncesi izlemi.'
    ],
    monitoringLabs: ['Her uygulamadan önce ve uygulamadan ~40 dk sonra (ve taburcu öncesi) KAN BASINCI ölçümü (TA >140/90 yüksek seyrediyorsa kontrendike/ertelenir!); anevrizmal vasküler hastalık ve intrakraniyal kanama öyküsü KESİN KONTRENDİKASYON!'],
    pregnancyLactation: 'Gebelikte fetüs için olası risk nedeniyle ÖNERİLMEZ (üreme çağında kontrasepsiyon); uygulamadan sonra emzirmede geçiş riski nedeniyle kaçınılır.',
    clinicalPearls: [
      'Klasik SSRI’ların 4–6 haftada çıkardığı etkiyi 4–24 saat içinde başlatabilen ilk mekanizmalı onaylı intranazal hızlı etkili antidepresandır.',
      'Başarılı bir klinikte dahi hasta uygulamayı kendisi cihazla sıkar ama ASLA eczaneden eve götürüp tek başına kullanamaz.'
    ],
    formulationsTR: 'Türkiye ruhsat/geri ödeme ve hastane/REMS uygulama merkezi koşulları TİTCK resmi durumuyla doğrulanmalıdır.',
    regulatoryNotes: 'FDA (Spravato) ve EMA onaylı; kısıtlı sağlık merkezi gözetim programına tabidir.',
    references: ['FDA DailyMed: Spravato', 'EMA EPAR: Spravato', 'CANMAT MDD Guidelines (2023/2024)']
  },
  {
    id: 'racemic_ketamine',
    genericName: 'Rasemik Ketamin (IV / SC — Depresyon İçin Off-Label)',
    brandNamesTR: ['Ketalar (Türkiye’de anestezik olarak ruhsatlıdır; DEPRESYONDA KULLANIMI ENDİKASYON DIŞIDIR — OFF-LABEL!)'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Genel Anestezi / Prosedürel Sedasyon (onaylı)', 'Tedaviye Dirençli Depresyon & Akut İntihar Krizi (OFF-LABEL — akademik merkez ve CANMAT 3. sıra/hızlı müdahale protokolleri)'],
    startingDose: 'Sub-anestezik IV infüzyon: 0.5 mg/kg (ideal/düzeltilmiş vücut ağırlığı üzerinden) 40 dakikada yavaş IV infüzyon (sadece tam monitörize hastane/klinik ortamda!)',
    targetDose: '0.5 mg/kg IV (haftada 2 kez 2–4 hafta akut faz; yanıt sonrası klinik takip)',
    maxDose: '0.5–1 mg/kg IV sub-anestezik psikiyatri protokolü sınırları',
    halfLife: '2.5–3 saat (antidepresan etki metabolit ve sinaptogenez nedeniyle 3–7 gün sürebilir!)',
    metabolismEnzymes: ['CYP2B6, CYP3A4, CYP2C9 (aktif norketamin ve hidroksinorketamin)'],
    receptorProfile: [
      { target: 'NMDA Reseptör Kanal Blokörü (R- ve S-Enantiyomer Rasemik Karışım)', affinity: 'Yüksek', clinicalEffect: 'Hızlı glutamat patlaması, mTOR/BDNF yolağı aktivasyonu ve hızlı anti-suisidal/antidepresan yanıt' }
    ],
    commonSideEffects: ['Akut dissosiyasyon ve algısal değişiklikler', 'Geçici hipertansiyon ve taşikardi', 'Bulantı', 'Kronik sık kötüye kullanımda ÜLSERATİF SİSTİT ("ketamin mesanesi") ve hepatotoksisite'],
    monitoringLabs: ['İnfüzyon süresince sürekli EKG, SpO2, kan basıncı ve acil resüsitasyon hazırlığı; kontrolsüz hipertansiyon, anevrizma ve aktif psikoz/mani dışlaması!'],
    pregnancyLactation: 'Depresyon amacıyla gebelikte ve emzirmede kullanılmaz.',
    clinicalPearls: [
      'AÇIK OFF-LABEL UYARI: Nazal esketamin (Spravato) TRD için FDA/EMA onaylı iken, parenteral rasemik ketamin IV/SC formu psikiyatrik endikasyonlarda OFF-LABEL statüdedir ve Türkiye’de yalnızca anesteziyoloji/hastane gözetim ve yasal endikasyon dışı izin koşullarıyla değerlendirilebilir.',
      'Uzun süreli idame sıklığı artarsa mesane semptomları (dizüri, hematüri) ve karaciğer enzimleri mutlaka sorgulanmalıdır.'
    ],
    formulationsTR: 'Türkiye’de yalnızca anestezik IV/IM flakon formu ruhsatlıdır; evde kullanım veya kontrolsüz klinik infüzyonu kesinlikle güvensizdir.',
    regulatoryNotes: 'Anestezik ilaç (kırmızı/özel hastane kontrolü); depresyonda kullanımı tüm büyük kurumlarda resmi olarak OFF-LABEL’dır.',
    offLabelNotes: ['Tedaviye dirençli majör/bipolar depresyon ve akut intihar krizinde sub-anestezik IV infüzyon (CANMAT/APA konsensüs bildirisi)'],
    references: ['Sanacora G et al. JAMA Psychiatry (APA Ketamine Consensus)', 'CANMAT MDD Guidelines', 'TR KÜB: Ketalar']
  },
  {
    id: 'nortriptyline',
    genericName: 'Nortriptilin',
    brandNamesTR: ['Pamelor / Aventyl (DİKKAT: Türkiye piyasasında standart ticari oral tablet müstahzarı bulunmamaktadır!)'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    indications: ['Major Depresif Bozukluk (2./3. sıra)', 'Nöropatik ağrı ve sigara bırakma (off-label 2. sıra)'],
    startingDose: '25 mg gece (yaşlılarda 10–25 mg)',
    targetDose: '75–150 mg/gün (TERAPÖTİK KAN PENCERESİ: 50–150 ng/mL! Hem altı hem üstü etkisiz/toksik — "terapötik pencere" özelliği!)',
    maxDose: '150 mg/gün (amitriptiline kıyasla miligram gücü yaklaşık eşittir ancak çok daha az ortostatik hipotansiyon ve antikolinerjik yan etki yapar)',
    halfLife: '18–44 saat',
    metabolismEnzymes: ['CYP2D6 (amitriptilinin aktif sekonder amin metabolitidir)'],
    receptorProfile: [
      { target: 'NET (Noradrenalin) > SERT İnhibitörü', affinity: 'Çok Yüksek', clinicalEffect: 'Amitriptiline kıyasla H1, M1 ve Alfa-1 blokajı BELİRGİN DAHA DÜŞÜKTÜR — yaşlıda TSA zorunluysa en iyi tolere edilendir!' }
    ],
    commonSideEffects: ['Orta düzey ağız kuruluğu ve kabızlık', 'Hafif sedasyon', 'Aşırı dozda QRS genişlemesi ve lethal aritmi (tüm TSA’lar gibi!)'],
    blackBoxWarnings: ['Gençlerde intihar düşüncesi artışı; DOZ AŞIMINDA YÜKSEK ÖLÜMCÜL KARDİYOTOKSİSİTE!'],
    monitoringLabs: ['Başlangıç EKG (QRS/QTc), >100 mg veya yaşlıda EKG tekrar, mümkünse plazma düzeyi (50–150 ng/mL terapötik pencere!).'],
    pregnancyLactation: 'Gebelikte zorunlu değilse SSRI’lar tercih edilir; laktasyonda süt geçişi düşüktür ancak TSA sınıfında doktor gözetimi gerekir.',
    clinicalPearls: [
      'Amitriptilinin aktif metabolitidir; sekonder amin yapısı sayesinde antikolinerjik yan etkileri, kilo alımı ve baş dönmesi amitriptilin ile imipramine kıyasla çok daha azdır.',
      'Kan düzeyi 150 ng/mL’nin üzerine çıkınca antidepresan yanıtın paradoxically düştüğü ("inverted U-curve" / terapötik pencere) nadir psikiyatri ilaçlarındandır.'
    ],
    formulationsTR: 'Türkiye’de standart ticari satışı yoktur (TR’de TSA olarak amitriptilin, klomipramin, imipramin ve opipramol ruhsatlıdır).',
    regulatoryNotes: 'FDA ve NICE depresyon/nöropatik ağrı kılavuzlarında önemli sekonder amin TSA referansıdır; Türkiye’de erişimi kısıtlıdır.',
    offLabelNotes: ['Nöropatik ağrı, postherpetik nevralji, sigara bırakma'],
    references: ['FDA DailyMed: Pamelor', 'NICE NG222 Depression', 'Stahl Essential Psychopharmacology']
  },
  {
    id: 'doxepin',
    genericName: 'Doksepin (Düşük Doz İnsomni vs Antidepresan Doz)',
    brandNamesTR: ['Silenor / Sinequan (Türkiye’de oral psikiyatrik tablet/kapsül bulunurluğu sınırlı/yoktur; TİTCK listesi teyit edilmelidir)'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    indications: ['Düşük Doz (3–6 mg): UYKU SÜRDÜRME GÜÇLÜĞÜ (FDA onaylı; AASM/ESRS kılavuzlarında önerilen)', 'Yüksek Doz (75–300 mg): Majör Depresyon ve Anksiyete'],
    startingDose: 'İnsomnide 3–6 mg yatmadan 30 dk önce; Depresyonda 25–50 mg gece',
    targetDose: 'İnsomnide 3–6 mg/gün; Depresyonda 75–150 mg/gün',
    maxDose: 'İnsomnide 6 mg; Depresyonda 300 mg/gün',
    halfLife: '15 saat (aktif metabolit desmetildoksepin 31 saat)',
    metabolismEnzymes: ['CYP2C19 ve CYP2D6'],
    receptorProfile: [
      { target: 'Histamin H1 Antagonisti (Ultra-Düşük Dozda 3–6 mg SEÇİCİ H1 BLOKAJI!)', affinity: 'Son Derece Yüksek', clinicalEffect: '3–6 mg’da neredeyse tamamen H1 blokajıyla bağımlılıksız uyku sürdürme sağlar; ≥75 mg’da TSA antikolinerjik/kardiyotoksik etkileri açığa çıkar!' }
    ],
    commonSideEffects: ['Düşük dozda (3–6 mg): hafif sedasyon, çok nadir yan etki', 'Yüksek antidepresan dozda (>75 mg): ağır sedasyon, ağız kuruluğu, ortostatik hipotansiyon, kilo artışı ve QRS aritmi!'],
    blackBoxWarnings: ['Antidepresan dozlarda TSA intihar uyarısı ve aşırı doz kardiyotoksisitesi.'],
    monitoringLabs: ['Yüksek doz kullanılacaksa EKG ve antikolinerjik yan etki taraması; 3–6 mg uyku formunda yüksek yağlı yemekten sonraki 3 saat içinde alınmamalıdır!'],
    pregnancyLactation: 'Aktif metaboliti süte geçebildiğinden emzirilen bebekte solunum/sedasyon olgu bildirimi nedeniyle LAKTASYONDA KAÇINILIR (LactMed uyarısı!).',
    clinicalPearls: [
      'Doksepin doz bağımlı seçiciliğin ders kitabı örneğidir: 3–6 mg dozda saf bir histamin-1 reseptör antagonisti gibi davranarak antikolinerjik/QT/bağımlılık riski olmadan gece ortası uyanmalarını önler; 150 mg’da ise tam bir TSA’dır!'
    ],
    formulationsTR: 'Türkiye piyasasında düşük doz 3–6 mg oral insomni tableti veya yaygın TSA kapsülü bulunurluğu TİTCK üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'AASM ve Avrupa İnsomni Kılavuzu (2023) düşük doz doksepini (3–6 mg) kısa süreli farmakoterapide önerir.',
    references: ['FDA DailyMed: Silenor', 'ESRS European Insomnia Guideline (2023)', 'NIH LactMed: Doxepin']
  },
  {
    id: 'maprotiline',
    genericName: 'Maprotilin',
    brandNamesTR: ['Ludiomil (Türkiye’de aktif ticari erişimi TİTCK üzerinden doğrulanmalıdır)'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    indications: ['Major Depresif Bozukluk (2./3. sıra tetrasiklik antidepresan — yüksek nöbet ve kardiyotoksisite riski nedeniyle günümüzde nadiren seçilir!)'],
    startingDose: '25–75 mg/gün (tek akşam veya bölünmüş)',
    targetDose: '75–150 mg/gün (Nöbet riski nedeniyle >150–200 mg kesinlikle çıkılmaması önerilir)',
    maxDose: '225 mg/gün (ancak 150 mg üstünde konvülsiyon riski belirgin yükselir!)',
    halfLife: '27–58 saat (çok uzun)',
    metabolismEnzymes: ['CYP2D6 (ve CYP1A2)'],
    receptorProfile: [
      { target: 'Seçici NET (Noradrenalin) Geri Alım İnhibitörü + Güçlü H1 Antagonisti (Tetrasiklik)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü noradrenerjik aktivite + belirgin sedasyon' }
    ],
    commonSideEffects: ['DOZA BAĞLI YÜKSEK EPİLEPTİK NÖBET RİSKİ (özellikle >150 mg/gün ve hızlı doz artışında!)', 'Ağır sedasyon, kilo alımı', 'Antikolinerjik yan etkiler (ağız kuruluğu, kabızlık)', 'Kardiyotoksisite (QRS/QTc uzaması, aritmi)'],
    blackBoxWarnings: ['Gençlerde intihar düşüncesi artışı uyarısı; aşırı dozda ağır kardiyotoksisite ve refrakter nöbet!'],
    monitoringLabs: ['Başlangıç EKG, nöbet eşiği sorgulaması (epilepsi öyküsü/alkol kesilmesi/bupropion kombinasyonu KONTRENDİKEDİR!), yavaş titrasyon.'],
    pregnancyLactation: 'Gebelikte ve emzirmede daha güvenli SSRI alternatifleri varken kaçınılır.',
    clinicalPearls: [
      'Klasik "tetrasiklik" yapıdadır ancak farmakolojik ve toksikolojik açıdan TSA’lar gibi davranır; klomipramin ve bupropionla birlikte nöbet eşiğini en belirgin düşüren antidepresanlardan biri olduğu için modern pratikte büyük ölçüde yerini SSRI/SNRI’lara bırakmıştır.'
    ],
    formulationsTR: 'Türkiye’de tarihsel Ludiomil tabletleri yaygın bilinmekle birlikte aktif ticari bulunurluğu TİTCK üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'Yüksek nöbet ve doz aşımı kardiyotoksisitesi nedeniyle 1. basamak tedavi değildir.',
    references: ['FDA DailyMed: Maprotiline', 'Maudsley Prescribing Guidelines', 'TR KÜB: Ludiomil']
  },
  // LAI FORMÜLASYONA ÖZGÜ ALT-MONOGRAFLAR (7)
  {
    id: 'paliperidone_lai_1m',
    genericName: 'Paliperidon Palmitat — 1 Aylık Depo (PP1M)',
    brandNamesTR: ['Xeplion (50, 75, 100, 150 mg kullanıma hazır şırınga)'],
    drugClass: 'Uzun Etkili Depo Antipsikotik (LAI)',
    indications: ['Şizofreni idame tedavisi (Türkiye’de ve EMA/FDA’da onaylı; oral paliperidon veya risperidona tolerans doğrulandıktan sonra!)'],
    startingDose: 'YÜKLEME ŞEMASI ZORUNLUDUR: Gün 1: 150 mg DELTOİD IM + Gün 8 (±4 gün): 100 mg DELTOİD IM! (Oral takviye gerektirmez; ilk iki doz deltoid kasından yapılır!)',
    targetDose: 'İdame (Gün 36’dan itibaren ayda 1): 75 mg IM (aralık: 25–150 mg deltoid veya gluteal — çoğu hastada 75–100 mg/ay)',
    maxDose: '150 mg / ay (orta-ağır böbrek yetmezliğinde ClCr <50 mL/dk ise KULLANILMAZ; ClCr 50–80 aralığında yükleme 100/75 mg düşürülür!)',
    halfLife: '25–49 GÜN (tek enjeksiyondan sonra aylarca plazmada kalabilir)',
    metabolismEnzymes: ['Karaciğerde minimal metabolizma (%59 BÖBREKTEN DEĞİŞMEDEN ATILIR — CYP etkileşimi yok!)'],
    receptorProfile: [
      { target: 'D2 & 5-HT2A Antagonisti (9-OH-Risperidon Palmitat Nanokristal Süspansiyon)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Oral takviye gerektirmeden 1 ay süren kesintisiz antipsikotik kan düzeyi' }
    ],
    commonSideEffects: ['BELİRGİN PROLAKTİN ARTIŞI (galaktore, amenore, jinekomasti, osteopeni riski)', 'Enjeksiyon yeri ağrısı/sertliği', 'EPS / akatizi ve kilo artışı', 'Böbrek yetmezliğinde birikim riski'],
    blackBoxWarnings: ['Demanslı yaşlı hastalarda mortalite artışı (FDA/EMA Kutu Uyarısı).'],
    monitoringLabs: ['BAŞLANGIÇ BÖBREK FONKSİYONU (eGFR/CrCl ŞART!), prolaktin belirtileri, metabolik panel (glukoz/lipid/kilo), EKG ve AIMS.'],
    pregnancyLactation: 'Gebelikte ve emzirmede uzun depo yarı ömrü nedeniyle bireysel risk-yarar değerlendirmesi gerekir; bebekte uzun süre ilaç etkisi gözlenebilir.',
    clinicalPearls: [
      'GÜN 1 (150 mg) ve GÜN 8 (100 mg) yükleme dozları DELTOİD kasına 22G/23G iğneyle yapılmalıdır (gluteal enjeksiyon emilim kinetiğini yavaşlatıp yetersiz kan düzeyine yol açar; idame aylarında deltoid veya gluteal seçilebilir).',
      'Kullanmadan önce enjektör EN AZ 10–15 SANİYE KUVVETLİCE ÇALKALANMALIDIR; aksi halde kristal dibe çöker ve eksik doz uygulanır!'
    ],
    formulationsTR: 'Türkiye’de Xeplion 50/75/100/150 mg IM enjeksiyon formları ruhsatlı ve geri ödemeli erişilebilir durumdadır.',
    regulatoryNotes: 'PP3M (3 aylık) veya PP6M (6 aylık) formuna geçmeden önce hastanın en az 4 ay boyunca PP1M ile stabil olması zorunludur.',
    references: ['FDA DailyMed: Invega Sustenna', 'TR KÜB: Xeplion', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'paliperidone_lai_3m',
    genericName: 'Paliperidon Palmitat — 3 Aylık (PP3M) & 6 Aylık (PP6M) Depo',
    brandNamesTR: ['Trevicta (3 aylık: 175, 263, 350, 525 mg)', 'Byannli (6 aylık: 700, 1000 mg — TR erişimi/SGK durumu TİTCK/SUT üzerinden doğrulanmalıdır)'],
    drugClass: 'Uzun Etkili Depo Antipsikotik (LAI)',
    indications: ['En az 4 ay boyunca PP1M (Xeplion) ile klinik olarak stabil tutulmuş Şizofreni hastalarında idame tedavisi (DOĞRUDAN BAŞLANMAZ!)'],
    startingDose: 'Son PP1M dozunun 3.5 katı eşdeğeri PP3M (örn. 100 mg PP1M -> 350 mg PP3M; 150 mg PP1M -> 525 mg PP3M) bir sonraki planlı 1 aylık enjeksiyon gününde uygulanır',
    targetDose: '3 Ayda Bir: 175–525 mg IM (veya PP3M/PP1M stabilizasyonu sonrası 6 Ayda Bir PP6M 700/1000 mg YALNIZCA gluteal)',
    maxDose: 'PP3M: 525 mg / 3 ay; PP6M: 1000 mg / 6 ay (CrCl <50 mL/dk KONTRENDİKE!)',
    halfLife: 'Deltoid PP3M: 84–95 gün; Gluteal PP3M: 118–139 gün (6 aylık formda aylarca sistemde kalır!)',
    metabolismEnzymes: ['Karaciğerde minimal metabolizma (Böbrekten değişmeden atılım)'],
    receptorProfile: [
      { target: 'D2 & 5-HT2A Antagonisti (Daha Büyük Partikül Boyutlu Nanokristal Depo)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Yılda sadece 4 (PP3M) veya 2 (PP6M) enjeksiyonla sürdürülebilir nüks koruması' }
    ],
    commonSideEffects: ['Prolaktin yükselmesi', 'Kilo artışı, glukoz/lipid değişimi', 'Enjeksiyon yeri reaksiyonu', 'EPS / akatizi (ortaya çıkarsa aylarca sistemde kaldığı unutulmamalı!)'],
    blackBoxWarnings: ['Demanslı yaşlı hastalarda mortalite artışı.'],
    monitoringLabs: ['Her doz öncesi böbrek fonksiyonu (CrCl <50’de kullanılmaz!), son 2 PP1M dozunun aynı ve stabil olduğunun teyidi, metabolik/AIMS/prolaktin takibi.'],
    pregnancyLactation: 'Çok uzun yarı ömrü nedeniyle gebelik planlayan kadınlarda önceden değiştirilmesi tercih edilir.',
    clinicalPearls: [
      'ÖLÜMCÜL HATA ÖNLEME: PP3M veya PP6M ASLA İLK DEFA ANTİPSİKOTİK BAŞLANAN BİR HASTAYA UYGULANMAZ! Önce en az 4 ay 1 aylık PP1M ile tolerans ve hedef doz kanıtlanmalıdır.',
      'Enjektörü homojenleştirmek için uygulama öncesi KUVVETLİCE en az 15–30 saniye çalkalanmalıdır ve yalnızca kalın duvarlı özel güvenlik iğneleri kullanılmalıdır.'
    ],
    formulationsTR: 'Türkiye’de Trevicta (3 aylık) ruhsatlıdır; Byannli (6 aylık) bulunurluk ve SGK SUT geri ödeme şartları kontrol edilmelidir.',
    regulatoryNotes: 'PP1M -> PP3M dönüşüm katsayısı tam olarak 3.5 katıdır (50->175, 75->263, 100->350, 150->525 mg).',
    references: ['FDA DailyMed: Invega Trinza / Hafyera', 'TR KÜB: Trevicta', 'EMA EPAR: Trevicta / Byannli']
  },
  {
    id: 'aripiprazole_lai',
    genericName: 'Aripiprazol Uzun Etkili Enjeksiyon — 1 Aylık / 2 Aylık (LAI)',
    brandNamesTR: ['Abilify Maintena (300/400 mg aylık — TR ruhsatlı)', 'Abilify Asimtufii (2 aylık) / Aristada (aripiprazol lauroksil — ABD; TR’de erişim TİTCK üzerinden teyit edilmelidir)'],
    drugClass: 'Uzun Etkili Depo Antipsikotik (LAI)',
    indications: ['Şizofreni idame tedavisi', 'Bipolar I Bozukluk idame monoterapisi (Abilify Maintena — FDA/EMA)'],
    startingDose: 'Abilify Maintena 400 mg IM (gluteal veya deltoid): İlk enjeksiyonda 14 GÜN BOYUNCA ORAL ARİPİPRAZOL (10–20 mg/gün) TAKVİYESİ VEYA alternatif 2x400 mg tek gün başlangıç + tek oral doz (KÜB teyitli protokol!)',
    targetDose: '400 mg IM her 28 günde bir (yan etki veya CYP2D6/3A4 inhibitörleriyle 300 mg IM’ye düşülür; ikili güçlü inhibitörde 200 mg!)',
    maxDose: '400 mg / ay (Abilify Maintena)',
    halfLife: '30–47 gün (300–400 mg sonrası)',
    metabolismEnzymes: ['CYP2D6 ve CYP3A4 (DİKKAT: Fluoksetin/paroksetin/bupropion veya karbamazepin ile ZORUNLU DOZ DÜZENLEMESİ!)'],
    receptorProfile: [
      { target: 'D2 & 5-HT1A Parsiyel Agonisti + 5-HT2A Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Düşük kilo alımı/prolaktin profiliyle uzun etkili stabilizasyon; DÜŞÜK AKATİZİ/UYARILMA takibi gerekir' }
    ],
    commonSideEffects: ['AKATİZİ (ilk haftalarda dikkatle taranmalı!)', 'Enjeksiyon yeri ağrısı', 'Kilo artışı (olanzapin/risperidondan daha az)', 'İnsomni veya sedasyon', 'Dürtü kontrol davranışları (nadir kumar/alışveriş uyarısı)'],
    blackBoxWarnings: ['Demanslı yaşlı psikoz hastalarında mortalite artışı.'],
    monitoringLabs: ['Oral aripiprazol tolerabilitesinin önceden doğrulanması, CYP2D6 yavaş metabolize edici/ilaç etkileşimi doz tablosu kontrolü, akatizi ve dürtü kontrolü sorgulaması.'],
    pregnancyLactation: 'Parsiyel agonizm nedeniyle prolaktini düşürebileceğinden laktasyonda süt miktarı azalabilir; gebelikte uzun depo dikkatle tartılır.',
    clinicalPearls: [
      'Paliperidon PP1M’den farklı olarak Abilify Maintena klasik 1x400 mg başlatıldığında ilk 14 gün oral aripiprazol desteği şarttır (veya güncel KÜB onaylı iki farklı koldan/kalçadan 2x400 mg + tek oral 20 mg yükleme rejimine bakılır).',
      'Klinik avantajı: Prolaktin yükseltmemesi, QTc uzatmaması ve metabolik yan etkisinin düşük olması nedeniyle genç, aktif veya metabolik riski yüksek şizofreni/bipolar I hastalarında öne çıkar.'
    ],
    formulationsTR: 'Türkiye’de Abilify Maintena 300 mg ve 400 mg toz/çözücü IM kullanıma hazır şırınga ruhsatlıdır; Aristada (lauroksil) ve Asimtufii erişimi TİTCK üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'Bipolar I idamede onaylı olan iki LAI’dan biridir (diğeri risperidon LAI).',
    references: ['FDA DailyMed: Abilify Maintena', 'TR KÜB: Abilify Maintena', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'risperidone_lai',
    genericName: 'Risperidon Uzun Etkili Enjeksiyon (Mikrosfer 2 Haftalık / SC Aylık)',
    brandNamesTR: ['Risperdal Consta (25, 37.5, 50 mg 2 haftada bir IM — TR ruhsatlı)', 'Perseris / Uzedy / Okedi (aylık SC/ISM formlar — TR erişimi TİTCK teyit edilmelidir)'],
    drugClass: 'Uzun Etkili Depo Antipsikotik (LAI)',
    indications: ['Şizofreni idame tedavisi', 'Bipolar I Bozukluk idame (monoterapi veya lityum/valproata ekleme — FDA)'],
    startingDose: 'Risperdal Consta: 25 mg IM 2 haftada bir + İLK ENJEKSİYONDAN SONRA 3 HAFTA (21 GÜN!) KESİNTİSİZ ORAL ANTİPSİKOTİK TAKVİYESİ ŞARTTIR! (Mikrosferlerden ilaç salımı ~3. haftaya dek başlamaz!)',
    targetDose: '25–50 mg IM her 2 haftada bir (gluteal veya deltoid; böbrek/karaciğer yetmezliğinde ve yaşlıda 12.5–25 mg)',
    maxDose: '50 mg her 2 haftada bir (daha yüksek doz ek yarar sağlamaz, EPS’yi artırır!)',
    halfLife: 'Salım gecikmesi 3 hafta -> 4–6. haftalarda ana salım; kesildikten ~7–8 hafta sonra tamamen temizlenir',
    metabolismEnzymes: ['CYP2D6 (-> aktif 9-OH-risperidon = paliperidon!)'],
    receptorProfile: [
      { target: 'D2 ve 5-HT2A Güçlü Antagonisti (PLGA Polimer Mikrosfer)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü dopamin/serotonin blokajı; 2 haftalık enjeksiyon aralığı gerektirir' }
    ],
    commonSideEffects: ['HİPERPROLAKTİNEMİ (galaktore, amenore)', 'Doza bağlı EPS (>37.5–50 mg’da artar)', 'Kilo artışı', 'Enjeksiyon yeri ağrısı / nodül', 'SOĞUK ZİNCİR (+2°C–+8°C BUZDOLABINDA SAKLAMA ZORUNLULUĞU!)'],
    blackBoxWarnings: ['Demanslı yaşlı hastalarda mortalite artışı.'],
    monitoringLabs: ['SOĞUK ZİNCİR KONTROLÜ, 21 günlük oral örtüşme uyumu, prolaktin belirtileri, metabolik panel ve AIMS.'],
    pregnancyLactation: 'Gebelik ve emzirmede yarar-risk değerlendirmesi gerekir.',
    clinicalPearls: [
      'EN SIK YAPILAN KLİNİK HATA: İlk Risperdal Consta enjeksiyonu günü oral risperidonu hemen kesmektir! Polimer mikrosferler ilk 21 gün boyunca belirgin ilaç salmaz; oral tedavi 3 hafta sürdürülmezse hasta korunmasız kalıp 2. haftada psikotik relaps geçirir!',
      'Soğuk zincir (+2–8°C) gerektirir ve sulandırıldıktan sonra oda sıcaklığında kısa sürede enjekte edilmelidir (yeni nesil paliperidon/SC aylık formlar soğuk zincir ve 3 haftalık oral takviye sorununu çözmek için geliştirilmiştir).'
    ],
    formulationsTR: 'Türkiye’de Risperdal Consta 25 / 37.5 / 50 mg IM yaygın ruhsatlıdır.',
    regulatoryNotes: 'Buzdolabında saklanan klasik 2 haftalık mikrosfer LAI formülasyonudur.',
    references: ['FDA DailyMed: Risperdal Consta', 'TR KÜB: Risperdal Consta', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'olanzapine_lai',
    genericName: 'Olanzapin Pamoat Uzun Etkili Depo (LAI)',
    brandNamesTR: ['Zypadhera (210, 300, 405 mg — Türkiye’de özel hastane/klinik gözlem ve ruhsat/erişim durumu TİTCK üzerinden kontrol edilmelidir)'],
    drugClass: 'Uzun Etkili Depo Antipsikotik (LAI)',
    indications: ['Oral olanzapinle yeterli düzeyde stabilize olmuş erişkin Şizofreni idame tedavisi'],
    startingDose: 'Oral eşdeğere göre yükleme (ör. 10 mg/gün oral -> 210 mg/2 hafta veya 405 mg/4 hafta; 15–20 mg/gün oral -> ilk 8 hafta 300 mg/2 hafta); ORAL TAKVİYE GEREKMEZ, ANCAK HER ENJEKSİYONDAN SONRA 3 SAAT SAĞLIK KURULUŞUNDA GÖZLEM ZORUNLUDUR!',
    targetDose: '150–300 mg / 2 hafta veya 300–405 mg / 4 hafta (yalnızca DERİN GLUTEAL IM)',
    maxDose: '300 mg / 2 hafta (veya 405 mg / 4 hafta)',
    halfLife: '~30 gün (yalnızca derin gluteal kas içi)',
    metabolismEnzymes: ['UGT1A4 ve CYP1A2 (sigara düzeyini düşürür!)'],
    receptorProfile: [
      { target: 'D2, 5-HT2A, 5-HT2C, H1, M1 Multireseptör Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Yüksek antipsikotik etkinlik + BELİRGİN METABOLİK SENDROM VE PDSS RİSKİ' }
    ],
    commonSideEffects: ['POST-İNJEKSİYON DELİRYUM/SEDASYON SENDROMU (PDSS — ~%0.07 enjeksiyonda kazaen kan temasıyla ani doz boşalması -> koma/deliryum/konfüzyon!)', 'BELİRGİN KİLO ARTIŞI, DİYABET VE HİPERLİPİDEMİ', 'Sedasyon', 'Enjeksiyon yeri ağrısı'],
    blackBoxWarnings: [
      'POST-İNJEKSİYON DELİRYUM / SEDASYON SENDROMU (PDSS — FDA/EMA KUTU UYARISI): Her enjeksiyon sonrasında hasta en az 3 SAAT BOYUNCA sağlık tesisinde tıbbi personel tarafından gözlenmeli ve tek başına evine gitmesine/araç kullanmasına izin verilmemelidir!'
    ],
    monitoringLabs: ['Her enjeksiyon sonrası 3 saat PDSS vital & bilinç gözlemi (çoğu vaka ilk 1 saatte başlasa da 3 saat şarttır!), açlık glukoz/HbA1c, lipid profili, kilo ve bel çevresi.'],
    pregnancyLactation: 'Metabolik/gestasyonel diyabet riski ve uzun depo yarı ömrü nedeniyle gebelikte dikkatle değerlendirilir.',
    clinicalPearls: [
      'PDSS’nin nedeni kristal pamoat tuzunun yanlışlıkla damar içi/kanla temas edip hızla çözünmesidir; bu nedenle asla deltoid kasına veya IV/SC yapılmaz, yalnızca aspirasyonla derin gluteal kasa uygulanır.',
      'Oral olanzapin kadar yüksek metabolik yan etki taşır ancak ağır tedavi dirençli/uyumsuz şizofrenide klozapin alamayan seçilmiş hastalarda güçlü bir seçenektir.'
    ],
    formulationsTR: 'Türkiye’de kullanımı KÜB güvenlik programı (3 saatlik gözlem ve sertifikalı merkez) ve aktif tedarik/ithalat durumuna bağlıdır.',
    regulatoryNotes: 'FDA REMS ve EMA Risk Yönetim Planı (3 saat gözlem) zorunluluğuna tabidir.',
    references: ['FDA DailyMed: Zyprexa Relprevv', 'EMA EPAR: Zypadhera', 'Detke HC et al. BMC Psychiatry']
  },
  {
    id: 'zuclopenthixol_depo',
    genericName: 'Zuklopentiksol Dekanoat (Depo) vs Asetat (Acuphase) — Formülasyon Rehberi',
    brandNamesTR: ['Clopixol Depot 200 mg/mL (2–4 haftalık idame)', 'Clopixol Acuphase 50 mg/mL (2–3 günlük akut ara form — KARIŞTIRILMAMALI!)'],
    drugClass: 'Uzun Etkili Depo Antipsikotik (LAI)',
    indications: ['Dekanoat: Kronik şizofreni ve psikotik bozuklukların 2–4 haftalık uzun dönem idamesi', 'Asetat (Acuphase): Akut psikoz ve mani eksitasyonunda 48–72 saatlik kısa köprü enjeksiyonu'],
    startingDose: 'Dekanoat: Test sonrası 200–400 mg IM her 2–4 haftada bir; Acuphase: 50–150 mg IM (etki 2–3 gün sürer; en fazla 2–3 enjeksiyonluk akut faz!)',
    targetDose: 'Dekanoat: 200–400 mg IM 2–4 haftada bir',
    maxDose: 'Dekanoat: 600 mg/hafta (nadir üst limit); Acuphase: kümülatif max 400 mg veya max 4 enjeksiyon / 2 hafta',
    halfLife: 'Dekanoat IM ~19 gün; Asetat (Acuphase) IM ~32 saat (2–3 gün)',
    metabolismEnzymes: ['CYP2D6 (ana yol — fluoksetin/paroksetin/bupropion düzeyini artırır!)'],
    receptorProfile: [
      { target: 'D2 & D1 Dopamin Antagonisti (+ Alfa-1 Blokajı)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Belirgin sedatif-antipsikotik etkinlik + YÜKSEK EPS/AKATİZİ RİSKİ' }
    ],
    commonSideEffects: ['Akut distoni, parkinsonizm, akatizi', 'Tardif diskinezi', 'Sedasyon ve ortostatik hipotansiyon', 'Hiperprolaktinemi ve antikolinerjik etkiler'],
    monitoringLabs: ['AIMS, EPS kontrolü, EKG (QTc), ilaç etken formu doğrulaması (Depot vs Acuphase karışıklığını önleme!).'],
    pregnancyLactation: 'Gebelikte zorunlulukta değerlendirilir; son trimesterde neonatal EPS izlemi gerekir.',
    clinicalPearls: [
      'KRİTİK GÜVENLİK AYRIMI: "Clopixol Depot (Dekanoat 200 mg/mL)" 2–4 haftalık uzun etkili depodur; "Clopixol Acuphase (Asetat 50 mg/mL)" ise 2–3 günlük akut ara enjeksiyondur! Acuphase’in idame niyetiyle haftalarca tekrarlanması ya da yanlış ampulün verilmesi ciddi EPS ve aşırı sedasyona yol açar!',
      'Acuphase acil psikiyatride rutin ilk tercih olarak DEĞİL (NICE/Maudsley daha güvenli kısa etkili oral/IM atipikler veya BZD’yi öne koyar), yalnızca daha güvenli yöntemlerin başarısız olduğu aşırı eksitasyon olgularında 2–3 günlük köprü için düşünülür.'
    ],
    formulationsTR: 'Türkiye’de Clopixol Depot ve Clopixol Acuphase ampulleri hastane/klinik uygulamalarında KÜB’e göre mevcuttur.',
    regulatoryNotes: 'Formülasyonlar arası miligram ve süre farkı nedeniyle reçete/hemşire orderlarında daima "Dekanoat (Depot)" veya "Asetat (Acuphase)" açıkça yazılmalıdır.',
    references: ['TR KÜB: Clopixol Depot & Acuphase', 'Maudsley Prescribing Guidelines', 'Cochrane Zuclopenthixol Acetate Review']
  },
  {
    id: 'haloperidol_depo',
    genericName: 'Haloperidol Dekanoat (Uzun Etkili Depo — LAI)',
    brandNamesTR: ['Haldol Decanoate (Türkiye aktif ticari erişimi/ruhsatı dönemsel değişebilir — TİTCK kontrol edilmelidir)'],
    drugClass: 'Uzun Etkili Depo Antipsikotik (LAI)',
    indications: ['Kronik Şizofreni (oral haloperidolle stabilize olmuş hastalarda 4 haftalık idame)'],
    startingDose: 'Oral günlük haloperidol dozunun 10–15 katı (yaşlıda veya yüksek dozda 10x) ilk ayda IM; ASLA IV VERİLMEZ (yağ bazlı susam yağı taşıyıcısı ölümcül yağ embolisi yapar!)',
    targetDose: '50–200 mg IM her 4 haftada bir (genellikle 100 mg/ay civarı)',
    maxDose: '300–450 mg / ay (yüksek dozlarda ciddi EPS ve TD riski!)',
    halfLife: '~21 gün (susam yağı ester salımı — 3 ayda kararlı durum)',
    metabolismEnzymes: ['CYP3A4, CYP2D6 ve karbonil redüktaz'],
    receptorProfile: [
      { target: 'Yüksek Afiniteli Saf D2 Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü dopamin blokajı; metabolik nötr ancak YÜKSEK EPS VE TARDİF DİSKİNEZİ riski' }
    ],
    commonSideEffects: ['Akut distoni, parkinsonizm, akatizi', 'Yüksek Tardif Diskinezi insidansı', 'Hiperprolaktinemi', 'QTc uzaması (oral/parenterale göre daha az pik yapar ama izlenir)', 'Enjeksiyon yeri ağrısı'],
    blackBoxWarnings: ['Demanslı yaşlı psikoz hastalarında mortalite artışı; DİKKAT: Dekanoat formu ASLA İNTRAVENÖZ UYGULANMAZ!'],
    monitoringLabs: ['Başlangıç oral haloperidol tolerans doğrulaması, 6 ayda bir AIMS (tardif diskinezi), EKG ve serum K/Mg.'],
    pregnancyLactation: 'Uzun depo formu gebelikte zorunlu değilse tercih edilmez.',
    clinicalPearls: [
      'İlk ay yüksek yükleme yapılmazsa kararlı duruma ulaşması 3 ay sürebileceğinden kılavuzlar ilk birkaç hafta düşük doz oral köprü veya 10–15x/20x dönüşüm protokolleri tarifler (ancak ilk ay 100 mg üzeri enjeksiyonlar genelde iki bölgeye bölünür).',
      'Klasik 1. kuşak LAI içinde maliyet-etkinlik ve metabolik nötrlüğü yüksek olsa da daha düşük EPS ve TD oranı nedeniyle modern kılavuzlarda aripiprazol/paliperidon LAI daha sık tercih edilir.'
    ],
    formulationsTR: 'Türkiye piyasasında standart eczane stoğu dönemlik olarak sınırlı olabileceğinden TİTCK/ithalat durumu kontrol edilmelidir.',
    regulatoryNotes: 'WHO Temel İlaç Listesinde yer alır; yalnızca derin IM (gluteal) uygulanır.',
    references: ['FDA DailyMed: Haldol Decanoate', 'APA Schizophrenia Guideline', 'Maudsley Prescribing Guidelines']
  }
];
