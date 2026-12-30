import { Medication } from '../../types';

export const NEWER_AND_ATYPICAL_MEDS: Medication[] = [
  {
    id: 'zuranolone',
    genericName: 'Zuranolon',
    brandNamesTR: ['Zurzuvae (ABD/AB/Birleşik Krallık — TR’de henüz rutin ticari ruhsat yok)'],
    drugClass: 'Diğer Antidepresan',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (Ağustos 2023), MHRA (Ağustos 2025) ve Avrupa Komisyonu/EMA (2025) tarafından erişkin Postpartum Depresyon (PPD) için 14 günlük oral kür olarak onaylanmıştır; TİTCK/TR rutin ruhsatı henüz bulunmamaktadır.',
    indications: ['Erişkin Postpartum Depresyon (PPD — 14 günlük kısa oral tedavi)'],
    startingDose: '50 mg/gün akşamları yağ içeren bir öğünle birlikte 14 gün süreyle',
    targetDose: '50 mg/gün × 14 gün (sedasyon/MSS depresyonunda 40 mg/gün\'e düşülür)',
    maxDose: '50 mg/gün (orta-ağır böbrek yetmezliği, ağır karaciğer yetmezliği veya güçlü CYP3A4 inhibitörleriyle 30 mg/gün)',
    halfLife: '~19 - 24 saat',
    metabolismEnzymes: ['CYP3A4 (ana metabolik yol)'],
    receptorProfile: [
      { target: 'Sinaptik ve Ekstrasinaptik GABA-A Reseptörü (PAM)', affinity: 'Çok Yüksek', clinicalEffect: 'Allopregnanolon benzeri nörosteroid mekanizmayla hızlı (3. günde başlayan) antidepresan etki' }
    ],
    commonSideEffects: ['Somnolans ve sedasyon', 'Baş dönmesi', 'Diyare', 'Yorgunluk', 'Nazofarenjit / İYE'],
    blackBoxWarnings: [
      'UYARI — ARAÇ KULLANMA BOZUKLUĞU (FDA Kutu Uyarısı): İlaç alımından sonra EN AZ 12 SAAT boyunca araç kullanma, makine işletme veya tam uyanıklık gerektiren tehlikeli aktiviteler YASAKTIR; hastalar bozulmayı subjektif olarak fark edemeyebilir.'
    ],
    monitoringLabs: ['Tedavinin ilk 3–14 gününde gün içi sedasyon, intihar riski ve eşzamanlı MSS depresan (alkol, opioid, benzodiazepin) kullanımının sorgulanması; böbrek/karaciğer fonksiyonu.'],
    pregnancyLactation: 'Gebelikte fetüse zarar potansiyeli nedeniyle kontrasepsiyon önerilir (ACOG/FDA). Emzirmede anne sütüne geçişi çok düşüktür (RID <%1, ~%0,35–0,74); ancak resmi etiketlerde sınırlı insan verisi nedeniyle yarar-risk ve kısa süre pompa-at veya bebek sedasyon/hipotoni izlemi tartılır.',
    clinicalPearls: [
      'Klasik SSRI\'lardan farklı olarak 14 günlük sabit kür halinde uygulanır ve etki genellikle 3. günden itibaren görülür; yağlı öğünle alınmazsa emilimi dramatik düşer.',
      'FDA yalnızca Postpartum Depresyon için onaylamıştır; genel Major Depresif Bozukluk (MDB) için onaylanmamıştır.'
    ],
    formulationsTR: 'TR\'de henüz standart eczane piyasasında yer almamaktadır; uluslararası ruhsatlı 20 mg, 25 mg ve 30 mg kapsül formları mevcuttur.',
    regulatoryNotes: 'FDA (2023 — Schedule IV), MHRA (Ağustos 2025) ve EC/EMA (2025) onaylıdır.',
    references: ['FDA DailyMed: Zurzuvae (Zuranolone)', 'MHRA Public Assessment (2025)', 'ACOG CPG No. 5 (2023)', 'NIH LactMed: Zuranolone']
  },
  {
    id: 'brexanolone',
    genericName: 'Breksanolon',
    brandNamesTR: ['Zulresso (ABD’de 1 Ocak 2025 itibarıyla piyasadan çekilmiştir / TR ruhsatı yok)'],
    drugClass: 'Diğer Antidepresan',
    clinicalStatus: 'historical_restricted',
    regionalApprovals: 'FDA tarafından 2019\'da onaylanmış ancak yüksek lojistik yük ve REMS zorunluluğu nedeniyle üretici tarafından 1 Ocak 2025\'te ABD ticari piyasasından çekilmiştir; EMA/TİTCK onayı yoktur.',
    indications: ['Erişkin Postpartum Depresyon (Tarihsel — 60 saatlik sürekli IV infüzyon; günümüzde oral zuranolon öne geçmiştir)'],
    startingDose: '60 saatlik sabit IV titrasyon protokolü: 0–4 saat 30 mcg/kg/saat → 4–24 saat 60 mcg/kg/saat → 24–52 saat 90 mcg/kg/saat',
    targetDose: '60 - 90 mcg/kg/saat sürekli IV infüzyon (52–56 saat 60 mcg/kg/saat; 56–60 saat 30 mcg/kg/saat azaltım)',
    maxDose: '90 mcg/kg/saat (yalnızca sürekli puls oksimetri ve sertifikalı sağlık merkezi gözetiminde)',
    halfLife: '~9 saat (IV kesildikten sonra)',
    metabolismEnzymes: ['Ekstrahepatik keto-redüksiyon, glukuronidasyon ve sülfatasyon (CYP enzimlerinden bağımsız)'],
    receptorProfile: [
      { target: 'GABA-A Reseptör Pozitif Allosterik Modülatörü (IV Allopregnanolon)', affinity: 'Çok Yüksek', clinicalEffect: 'Saatler içinde hızlı antidepresan yanıt ve ani bilinç kaybı/sedasyon riski' }
    ],
    commonSideEffects: ['Aşırı sedasyon ve ani bilinç kaybı (presenkop/senkop)', 'Ağız kuruluğu', 'Yüz kızarması', 'Baş dönmesi'],
    blackBoxWarnings: [
      'AŞIRI SEDASYON VE ANİ BİLİNÇ KAYBI (FDA Kutu Uyarısı): İnfüzyon sırasında hastada ani bilinç kaybı gelişebileceğinden 60 saat boyunca sürekli puls oksimetri ve anne-bebek gözetimi zorunludur.'
    ],
    monitoringLabs: ['Sürekli puls oksimetri, her 2 saatte bir uyanıkken sedasyon değerlendirmesi, laktasyon ve damar yolu takibi.'],
    pregnancyLactation: 'Sütteki düzey düşüktür; ancak resmi ABD REMS protokolünde infüzyon süresince ve sonrasında geçici emzirme kesilmesi tartışılmıştır.',
    clinicalPearls: [
      'Psikiyatri tarihindeki ilk PPD-spesifik nörosteroid onaylı ajandır; pratikte 60 saatlik hastane infüzyonu yerine oral 14 günlük zuranolon (Zurzuvae) protokolü geliştirildiği için Zulresso 2025 başında ticari olarak sonlandırılmıştır.'
    ],
    formulationsTR: 'TR\'de ruhsatlı değildir; ABD\'de 1 Ocak 2025 itibarıyla ticari üretimi durdurulmuştur.',
    regulatoryNotes: 'Tarihsel FDA onayı (2019); ticari kullanımdan çekilme (2025).',
    references: ['FDA DailyMed: Zulresso Archive', 'ACOG CPG No. 5', 'NIH LactMed: Brexanolone']
  },
  {
    id: 'dextromethorphan_bupropion',
    genericName: 'Dekstrometorfan / Bupropion',
    brandNamesTR: ['Auvelity (ABD FDA onaylı — TR ve EMA ruhsatı henüz yok)'],
    drugClass: 'Diğer Antidepresan',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA: Erişkin MDB (Ağustos 2022) ve Alzheimer Hastalığına Bağlı Ajitasyon (Nisan 2026) onaylı; EMA ve TİTCK/TR ruhsatı henüz bulunmamaktadır.',
    indications: ['Erişkin Major Depresif Bozukluk (MDB)', 'Alzheimer Hastalığına Bağlı Ajitasyon (FDA — Nisan 2026)'],
    startingDose: 'İlk 3 gün: Günde 1 kez sabah 1 tablet (45 mg dekstrometorfan / 105 mg bupropion ER)',
    targetDose: '4. günden itibaren: Günde 2 kez (en az 8 saat arayla) 1 tablet (toplam 90 mg / 210 mg/gün)',
    maxDose: '90 mg dekstrometorfan / 210 mg bupropion/gün (güçlü CYP2D6 inhibitörleri veya orta böbrek yetmezliğinde günde 1 kez 45/105 mg!)',
    halfLife: 'Dekstrometorfan ~22 saat (bupropion CYP2D6 inhibisyonuyla uzar); Bupropion ~21 saat',
    metabolismEnzymes: ['CYP2D6 (bupropion dekstrometorfan yıkımını bloke ederek plazma düzeyini artırır)', 'CYP2B6'],
    receptorProfile: [
      { target: 'NMDA Reseptörü (Non-kompetitif Antagonist)', affinity: 'Orta', clinicalEffect: 'Glutamaterjik hızlı antidepresan etki (1. haftada belirgin yanıt)' },
      { target: 'Sigma-1 Reseptörü (Agonist)', affinity: 'Yüksek', clinicalEffect: 'Ek antidepresan ve ajitasyon modülasyonu' },
      { target: 'SERT & NET / DAT (Bupropion + DXM)', affinity: 'Orta', clinicalEffect: 'Monoaminerjik destek (cinsel yan etki oranı görece düşük)' }
    ],
    commonSideEffects: ['Baş dönmesi (en sık)', 'Baş ağrısı', 'Diyare', 'Somnolans', 'Ağız kuruluğu', 'Cinsel işlev bozukluğu (düşük oran)', 'Hiperhidroz'],
    blackBoxWarnings: [
      '1. Genç bireylerde (≤24 yaş) antidepresanlara bağlı intihar düşünce ve davranış artışı (FDA Kutu Uyarısı).',
      '2. Kutu Uyarısı olmamakla birlikte KRİTİK KONTRENDİKASYON: Nöbet öyküsü, anoreksiya/bulimiya nervoza, ani alkol/sedatif kesilmesi ve 14 gün içinde MAOI kullanımı KESİNLİKLE KONTRENDİKEDİR!'
    ],
    monitoringLabs: ['Başlangıç ve periyodik kan basıncı, nöbet risk taraması, eGFR, CYP2D6/2B6 ilaç etkileşimi ve serotonin sendromu bulguları (başka SSRI/SNRI ile birleştirilirken dikkat!).'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır; bupropion süte düşük oranda geçse de kombinasyonun verisi azdır (bireysel yarar-risk değerlendirmesi gerekir).',
    clinicalPearls: [
      'Bupropion burada güçlü CYP2D6 inhibitörü olarak "farmakokinetik güçlendirici (booster)" görevi görür ve dekstrometorfanın hızla dekstrorfana yıkılmasını önleyerek NMDA/Sigma-1 düzeylerini korur.',
      'Serotonerjik etki taşıdığı için diğer yüksek doz SSRI/SNRI veya linezolid/MAOI ile serotonin toksisitesi açısından dikkatli olunmalıdır.'
    ],
    formulationsTR: 'TR\'de mevcut değildir; ABD\'de 45 mg dekstrometorfan HBr / 105 mg bupropion HCl ER tablet olarak bulunur.',
    regulatoryNotes: 'FDA onaylı (MDB 2022; Alzheimer Ajitasyonu Nisan 2026); EMA/TİTCK onayı bulunmamaktadır.',
    references: ['FDA DailyMed: Auvelity', 'GEMINI Phase 3 Trial (Iosifescu et al., J Clin Psychiatry 2022)']
  },
  {
    id: 'xanomeline_trospium',
    genericName: 'Ksanomelin / Trospiyum',
    brandNamesTR: ['Cobenfy (ABD FDA onaylı — EMA ve TR ruhsatı henüz yok)'],
    drugClass: 'Atipik Antipsikotik (Muskarinik M1/M4 Agonisti)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA tarafından 26 Eylül 2024\'te erişkin şizofreni için onaylanmıştır (dopamin D2 blokajı içermeyen ilk sınıf); EMA ve TİTCK/TR onayı henüz yoktur.',
    indications: ['Erişkin Şizofreni (D2-bağımsız M1/M4 muskarinik agonisti — EMERGENT-1/2/3 faz çalışmaları)'],
    startingDose: '1–2. günler: Günde 2 kez 50 mg ksanomelin / 20 mg trospiyum (yemeklerden EN AZ 1 saat önce veya 2 saat sonra aç karnına!)',
    targetDose: '3–7. günler: Günde 2 kez 100/20 mg; 8. günden itibaren tolerabiliteye göre günde 2 kez 100/20 mg veya 125/30 mg',
    maxDose: '125 mg ksanomelin / 30 mg trospiyum günde 2 kez (yaşlılarda 100/20 mg BID ile sınırlandırılır)',
    halfLife: 'Ksanomelin ~5 saat; Trospiyum ~6 saat',
    metabolismEnzymes: ['CYP2D6 & FMO (ksanomelin)', 'Trospiyum başlıca renal tübüler sekresyonla değişmeden atılır'],
    receptorProfile: [
      { target: 'Santral Muskarinik M1 & M4 Reseptörleri (Agonist)', affinity: 'Çok Yüksek', clinicalEffect: 'Striatal dopamini dolaylı düzenleyerek pozitif/negatif şizofreni belirtilerini azaltır' },
      { target: 'Periferik Muskarinik Reseptörler (Trospiyum Antagonisti)', affinity: 'Çok Yüksek', clinicalEffect: 'KBB\'yi geçmeden periferik bulantı, kusma, ishal ve bradikardiyi azaltır' },
      { target: 'Dopamin D2 Reseptörü', affinity: 'Yok', clinicalEffect: 'EPS, akatizi, hiperprolaktinemi ve kilo alımı riskini belirgin azaltır' }
    ],
    commonSideEffects: ['Bulantı, kusma ve dispepsi', 'Kabızlık', 'Hipertansiyon ve taşikardi', 'Baş dönmesi', 'Gastroözofageal reflü', 'İdrar retansiyonu (trospiyum)'],
    blackBoxWarnings: [
      'Demanslı yaşlı hastalarda artmış mortalite (antipsikotik sınıf uyarısı) yerine FDA etiketinde başlıca UYARILAR: Üriner retansiyon, aktif biliyer/karaciğer yetmezliğinde kontrendikasyon, mide boşalmasında gecikme, kalp hızı/kan basıncı artışı ve anjiyoödem.'
    ],
    monitoringLabs: ['Başlangıç ve düzenli karaciğer enzimleri (AST/ALT/bilirubin — hafif hepatik yetmezlikte bile önerilmez/kontrendikedir!), kan basıncı, kalp hızı ve üriner/biliyer semptom taraması.'],
    pregnancyLactation: 'İnsan gebelik ve emzirme verisi henüz sınırlıdır; üreme çağında prospektif gebelik kaydı ve bireysel risk-yarar değerlendirmesi gerekir.',
    clinicalPearls: [
      'AÇ KARNINA ALIM KRİTİKTİR: Yağlı/tok öğünle alındığında periferik trospiyum emilimi dramatik düşer ve ksanomelinin bulantı/kusma yan etkileri şiddetlenir!',
      'D2 reseptörüne bağlanmadığı için klasik akatizi, parkinsonizm ve hiperprolaktinemi yapmaz; ancak güçlü antikolinerjiklerle (benztropin, biperiden) kombine edilmemelidir.'
    ],
    formulationsTR: 'TR\'de mevcut değildir; ABD\'de 50/20 mg, 100/20 mg ve 125/30 mg oral kapsüller halinde bulunur.',
    regulatoryNotes: 'FDA onaylı (Eylül 2024); EMA ve TİTCK değerlendirme/ruhsat süreci tamamlanmamıştır.',
    references: ['FDA DailyMed: Cobenfy (2024)', 'EMERGENT-2 (Kaul et al., Lancet 2024)', 'EMERGENT-3 (Kaul et al., JAMA Psychiatry 2024)']
  },
  {
    id: 'lumateperone',
    genericName: 'Lumateperon',
    brandNamesTR: ['Caplyta (ABD FDA onaylı — EMA ve TR ruhsatı yok)'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA: Şizofreni, Bipolar I/II Depresyon (monoterapi veya lityum/valproata ek) ve MDB ek tedavisi onaylı; EMA ve TİTCK/TR ruhsatı yoktur.',
    indications: ['Erişkin Şizofreni', 'Bipolar I ve II Depresif Epizod (monoterapi veya lityum/valproat eki)', 'MDB Ek (Adjunctive) Tedavisi'],
    startingDose: '42 mg/gün tek doz (titrasyon gerektirmez!)',
    targetDose: '42 mg/gün (aç veya tok)',
    maxDose: '42 mg/gün (orta/güçlü CYP3A4 inhibitörleri veya orta-ağır karaciğer yetmezliğinde 21 mg/gün; güçlü CYP3A4 indükleyicilerden kaçınılır)',
    halfLife: '~18 saat (IV), oral terminal ~18 saat',
    metabolismEnzymes: ['CYP3A4', 'UGT1A1 / UGT1A4', 'CYP2C8', 'CYP1A2'],
    receptorProfile: [
      { target: '5-HT2A Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'D2 afinitesine göre ~60 kat güçlü serotonerjik antagonizma' },
      { target: 'D2 Presinaptik Parsiyel Agonist / Postsinaptik Antagonist', affinity: 'Yüksek', clinicalEffect: '~%39 düşük D2 doluluğunda düşük EPS ve düşük metabolik/prolaktin riski' },
      { target: 'SERT & D1 (Dolaylı NMDA GluN2B fosforilasyonu)', affinity: 'Orta', clinicalEffect: 'Bipolar ve unipolar depresyonda ek etki' }
    ],
    commonSideEffects: ['Somnolans/sedasyon', 'Baş dönmesi', 'Mide bulantısı', 'Ağız kuruluğu'],
    blackBoxWarnings: [
      '1. Demansla ilişkili psikozu olan yaşlı hastalarda artmış mortalite riski.',
      '2. Antidepresan sınıf uyarısı: Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşüncesi/davranışı artışı.'
    ],
    monitoringLabs: ['Başlangıç/periyodik metabolik panel (kilo, açlık glukoz, lipid — görece olumlu profilde de olsa standart izlem), gebelik ve CYP3A4 etkileşim kontrolü.'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır; 3. trimester maruziyetinde yenidoğanda EPS/çekilme izlemi gerekir.',
    clinicalPearls: [
      'Klasik atipik antipsikotiklerden farklı olarak tek standart hedef doz olan 42 mg ile başlanır ve yüksek metabolik/prolaktin nötralitesi gösterir.'
    ],
    formulationsTR: 'TR\'de ruhsatlı değildir; ABD\'de 10.5 mg, 21 mg ve 42 mg kapsül formları vardır.',
    regulatoryNotes: 'FDA onaylı; EMA ve TİTCK onayı bulunmamaktadır.',
    references: ['FDA DailyMed: Caplyta', 'CANMAT Bipolar Depression Update']
  },
  {
    id: 'iloperidone',
    genericName: 'İloperidon',
    brandNamesTR: ['Fanapt (ABD FDA onaylı — EMA reddetmiş olup TR ruhsatı yok)'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA: Erişkin şizofreni (2009) ve Bipolar I akut manik/karma epizod (2024) onaylı; EMA pazarlama onayını QTc uzaması ve yavaş titrasyon gerekçeleriyle reddetmiştir; TR\'de yoktur.',
    indications: ['Erişkin Şizofreni', 'Bipolar I Bozukluk Akut Manik veya Karma Epizod (FDA)'],
    startingDose: '1 mg günde 2 kez (ortostatik hipotansiyon nedeniyle 4-7 günlük yavaş titrasyon zorunludur!)',
    targetDose: '6 - 12 mg günde 2 kez (toplam 12 - 24 mg/gün)',
    maxDose: '24 mg/gün (CYP2D6 yavaş metabolize edicilerde veya güçlü CYP2D6/3A4 inhibitörleriyle doz %50 azaltılır!)',
    halfLife: '18 saat (CYP2D6 hızlı metabolize edici) - 33 saat (yavaş metabolize edici)',
    metabolismEnzymes: ['CYP2D6', 'CYP3A4'],
    receptorProfile: [
      { target: 'Alfa-1 Adrenerjik Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Belirgin ortostatik hipotansiyon ve taşikardi (yavaş titrasyon şart!)' },
      { target: '5-HT2A & D2 Antagonisti', affinity: 'Çok Yüksek', clinicalEffect: 'Çok düşük EPS/akatizi profili ancak belirgin QTc uzatma potansiyeli' }
    ],
    commonSideEffects: ['Ortostatik hipotansiyon ve baş dönmesi', 'QTc uzaması', 'Ağız kuruluğu', 'Nazal konjesyon', 'Kilo artışı', 'Ejakuasyon hacminde azalma'],
    blackBoxWarnings: ['Demanslı yaşlı hastalarda artmış mortalite riski (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıç ve doz artırımında EKG (QTc — ziprasidon benzeri orta-yüksek QTc uzaması!), ortostatik kan basıncı, metabolik panel.'],
    pregnancyLactation: 'Gebelik ve emzirme verisi sınırlıdır; alternatif ajanlar genellikle tercih edilir.',
    clinicalPearls: [
      'Akatizi ve EPS oranı son derece düşüktür; ancak alfa-1 blokajı nedeniyle 1 mg BID\'den yavaş titrasyon gerektirir ve >3 gün kesilirse baştan titre edilmelidir.',
      'QTc uzatan ilaçlarla (ziprasidon, pimozid, sotalol, amiodaron) kombinasyondan kaçınılır.'
    ],
    formulationsTR: 'TR ve AB\'de ruhsatlı değildir.',
    regulatoryNotes: 'FDA onaylı; EMA 2017\'de QTc/yarar-risk dengesi nedeniyle reddetmiştir.',
    references: ['FDA DailyMed: Fanapt', 'EMA Assessment Report: Fanaptum']
  },
  {
    id: 'pimavanserin',
    genericName: 'Pimavanserin',
    brandNamesTR: ['Nuplazid (ABD FDA onaylı — EMA ve TR ruhsatı yok)'],
    drugClass: 'Atipik Antipsikotik (Selektif 5-HT2A Ters Agonisti)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2016): Yalnızca Parkinson Hastalığı Psikozu (PDP) halüsinasyon ve hezeyanları için onaylıdır; EMA ve TİTCK/TR ruhsatı yoktur.',
    indications: ['Parkinson Hastalığı Psikozuna (PDP) Bağlı Halüsinasyonlar ve Hezeyanlar (motor semptomları kötüleştirmeden)'],
    startingDose: '34 mg/gün tek doz (titrasyon gerektirmez)',
    targetDose: '34 mg/gün (aç veya tok)',
    maxDose: '34 mg/gün (güçlü CYP3A4 inhibitörleriyle 10 mg/gün; güçlü CYP3A4 indükleyicilerle birlikte kullanılmaz!)',
    halfLife: '~57 saat (aktif metabolit AC-279: ~200 saat!)',
    metabolismEnzymes: ['CYP3A4', 'CYP3A5'],
    receptorProfile: [
      { target: '5-HT2A Ters Agonist / Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Dopamin D2 blokajı OLMADAN görsel halüsinasyon ve hezeyanları azaltır' },
      { target: 'Dopamin D2 Reseptörü', affinity: 'Yok', clinicalEffect: 'Parkinson motor fonksiyonlarını (bradikinezi, rijidite) bozmaz!' }
    ],
    commonSideEffects: ['Periferik ödem', 'Bulantı', 'Konfüzyon durumu', 'QTc uzaması', 'Düşme'],
    blackBoxWarnings: [
      'DEMANSLI YAŞLI HASTALARDA MORTALİTE ARTIŞI (FDA Kutu Uyarısı): Parkinson psikozu DIŞINDAKİ demansa bağlı psikozda (örn. Alzheimer psikozu) ONAYLI DEĞİLDİR!'
    ],
    monitoringLabs: ['Başlangıç ve izlemde EKG (QTc uzaması — eşzamanlı QTc uzatan antiaritmikler/sitalopram/antipsikotiklerden kaçınılır), elektrolitler (K, Mg) ve düşme/konfüzyon takibi.'],
    pregnancyLactation: 'Genellikle ileri yaş popülasyonunda kullanılır; gebelik/emzirme insan verisi yoktur.',
    clinicalPearls: [
      '57 saatlik yarılanma ömrü nedeniyle tam klinik yanıt 4–6 haftada ortaya çıkar; acil akut ajitasyonda hızlı etki sağlamaz.',
      'FDA 2022\'de genel Alzheimer/demans psikozu genişletme başvurusunu reddetmiştir—onay yalnızca Parkinson Hastalığı Psikozu ile sınırlıdır.'
    ],
    formulationsTR: 'TR\'de ruhsatlı değildir (AB EMA onayı da bulunmamaktadır).',
    regulatoryNotes: 'FDA onaylı (PDP); EMA ve TR onayı yoktur.',
    references: ['FDA DailyMed: Nuplazid', 'Cummings et al., Lancet 2014 (Pimavanserin PDP Trial)']
  },
  {
    id: 'gepirone',
    genericName: 'Gepiron',
    brandNamesTR: ['Exxua (ABD FDA onaylı — EMA ve TR ruhsatı yok)'],
    drugClass: 'Diğer Antidepresan',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA tarafından Eylül 2023\'te erişkin MDB için onaylanmıştır (selektif 5-HT1A agonisti); EMA ve TİTCK/TR ruhsatı bulunmamaktadır.',
    indications: ['Erişkin Major Depresif Bozukluk (MDB — cinsel yan etki riski düşük selektif 5-HT1A agonisti)'],
    startingDose: '18.2 mg/gün yemekle birlikte tek doz (aynı saatte)',
    targetDose: '36.3 - 54.5 mg/gün (4. günde 36.3 mg; haftalık basamaklarla artırılır)',
    maxDose: '72.6 mg/gün (yaşlılarda, orta böbrek/hafif hepatik yetmezlikte maks 36.3 mg/gün; güçlü CYP3A4 inhibitörleri KONTRENDİKEDİR!)',
    halfLife: '~5 saat (ER formülasyon; aktif metabolit 1-PP)',
    metabolismEnzymes: ['CYP3A4 (ana yol)'],
    receptorProfile: [
      { target: '5-HT1A Reseptörü (Selektif Parsiyel/Tam Agonist)', affinity: 'Çok Yüksek', clinicalEffect: 'SERT blokajı yapmadan antidepresan ve anksiyolitik etki; düşük cinsel işlev bozukluğu' }
    ],
    commonSideEffects: ['Baş dönmesi', 'Mide bulantısı', 'Uykusuzluk', 'Karın ağrısı', 'Dispepsi'],
    blackBoxWarnings: [
      '1. ≤24 yaş genç bireylerde intihar düşünce/davranış artışı (FDA sınıf uyarısı).',
      '2. KRİTİK QTc UYARISI & KONTRENDİKASYON: Başlangıç QTc > 450 ms ise, konjenital uzun QT sendromunda veya güçlü CYP3A4 inhibitörleri ile birlikte kullanımı KONTRENDİKEDİR! Elektrolit bozuklukları tedavi öncesi düzeltilmelidir.'
    ],
    monitoringLabs: ['Tedavi öncesi ZORUNLU EKG (QTc ≤450 ms teyidi) ve serum K/Mg; doz artışlarında ve CYP3A4 etkileşimlerinde EKG tekrarı.'],
    pregnancyLactation: 'Yeni onaylı ajan olması nedeniyle insan gebelik/emzirme verileri sınırlıdır.',
    clinicalPearls: [
      'Buspiron ailesi azapironlar sınıfındandır ancak erken salımlı değil uzatılmış salımlı (ER) formda MDD etkinliği kanıtlanarak FDA onayı almıştır; SERT inhibisyonu olmadığı için cinsel disfonksiyon ve kilo alımı düşüktür.'
    ],
    formulationsTR: 'TR ve AB\'de ruhsatlı değildir.',
    regulatoryNotes: 'FDA onaylı (Eylül 2023); EMA/TİTCK onayı yok.',
    references: ["Gepirone extended-release in adult outpatients with major depressive disorder: a randomized placebo-controlled study (2008) · PMID: 18373383", "Gepirone extended-release: new evidence for efficacy in major depressive disorder (2003) · PMID: 12716264", "Assessing Drug Efficacy After Multiple Negative Trials—Gepirone's Journey Through the FDA (2026) · PMID: 42340691"]
  },
  {
    id: 'olanzapine_samidorphan',
    genericName: 'Olanzapin / Samidorfan',
    brandNamesTR: ['Lybalvi (ABD FDA onaylı — EMA ve TR ruhsatı yok)'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (Mayıs 2021): Şizofreni ve Bipolar I Bozukluk (akut manik/karma ve idame) onaylı; EMA ve TİTCK/TR ruhsatı yoktur.',
    indications: ['Erişkin Şizofreni', 'Bipolar I Bozukluk (Akut Manik/Karma Epizod ve İdame — monoterapi veya lityum/valproat eki)'],
    startingDose: '5 mg olanzapin / 10 mg samidorfan veya 10/10 mg günde 1 kez (opioid maruziyetinin Dışlanması ŞART!)',
    targetDose: '10/10 mg - 20/10 mg/gün',
    maxDose: '20 mg olanzapin / 10 mg samidorfan/gün',
    halfLife: 'Olanzapin ~30 saat; Samidorfan ~7 - 11 saat',
    metabolismEnzymes: ['CYP1A2 & UGT1A4 (olanzapin — sigara kesiminde düzeyi artar!)', 'CYP3A4 (samidorfan)'],
    receptorProfile: [
      { target: 'D2 / 5-HT2A Antagonisti (Olanzapin)', affinity: 'Çok Yüksek', clinicalEffect: 'Yüksek antipsikotik ve antimanik etkinlik' },
      { target: 'Mü-Opioid Antagonisti (Samidorfan)', affinity: 'Çok Yüksek', clinicalEffect: 'ENLIGHTEN-2 çalışmasında olanzapine bağlı kilo ve bel çevresi artışını %37-50 civarında hafiflettiği gösterilmiştir (ancak tamamen sıfırlamaz!)' }
    ],
    commonSideEffects: ['Kilo artışı (olanzapin monoterapisinden az ama yine de anlamlı)', 'Somnolans', 'Ağız kuruluğu', 'Baş ağrısı', 'Dislipidemi/hiperglisemi'],
    blackBoxWarnings: [
      '1. Demanslı yaşlı hastalarda artmış mortalite riski.',
      '2. MUTLAK KONTRENDİKASYON: Halen opioid (kronik ağrı, metadon, buprenorfin dahil!) kullanan veya akut opioid yoksunluğundaki hastalarda şiddetli/ölümcül opioid yoksunluğu tetikler! Başlamadan önce kısa etkili opioidlerde ≥7 gün, uzun etkililerde ≥14 gün arınma şarttır.'
    ],
    monitoringLabs: ['Opioid taraması (başlamadan önce!), tam metabolik panel (HbA1c, açlık glukoz, lipid, kilo, BKİ), sigara durumu takibi (CYP1A2).'],
    pregnancyLactation: 'Samidorfan gebelikte opioid antagonizması ve olanzapin metabolik etkileri açısından sınırlı veriye sahiptir; standart olanzapin laktasyon/gebelik profili daha iyi bilinir.',
    clinicalPearls: [
      'Hasta kaza veya cerrahi geçirirse opioid analjeziklerin samidorfan tarafından bloke edileceği ve acil ekiplere kartla bildirilmesi gerektiği öğretilmelidir; samidorfan kesildikten sonra da ~5 gün opioid duyarlılığı dalgalanabilir.'
    ],
    formulationsTR: 'TR\'de mevcut değildir; ABD\'de 5/10, 10/10, 15/10 ve 20/10 mg sabit doz tabletleri bulunur.',
    regulatoryNotes: 'FDA onaylı (2021); EMA ve TİTCK onayı bulunmamaktadır.',
    references: ['FDA DailyMed: Lybalvi', 'ENLIGHTEN-2 Study (Correll et al., Am J Psychiatry 2020)']
  },
  {
    id: 'suvorexant',
    genericName: 'Suvoreksant',
    brandNamesTR: ['Belsomra (ABD/Japonya onaylı — EMA ve TR ruhsatı yok)'],
    drugClass: 'Non-Benzodiazepin Hipnotik',
    clinicalStatus: 'standard_approved',
    regionalApprovals: 'FDA (2014) ve PMDA (Japonya) uykusuzluk için onaylıdır; EMA pazarlama yetkisi vermemiştir; TR\'de ruhsatlı değildir.',
    indications: ['İnsomni Bozukluğu (Uykuya dalma ve uykuyu sürdürme güçlüğü — Dual Oreksin Reseptör Antagonisti / DORA)'],
    startingDose: '10 mg gece yatmadan ~30 dakika önce (uyanmaya EN AZ 7 saat kalmış olmalıdır)',
    targetDose: '10 - 20 mg gece yatmadan önce',
    maxDose: '20 mg/gün (orta CYP3A4 inhibitörleriyle 5 mg başlanır, maks 10 mg; güçlü CYP3A4 inhibitörleriyle kullanılmaz)',
    halfLife: '~12 saat',
    metabolismEnzymes: ['CYP3A4 (ana yol)', 'CYP2C19 (minör)'],
    receptorProfile: [
      { target: 'OX1R & OX2R Oreksin Reseptörleri (Dual Antagonist)', affinity: 'Çok Yüksek', clinicalEffect: 'GABA sedasyonu yerine uyanıklık/uyanık tutma sinyalini geçici olarak kapatır' }
    ],
    commonSideEffects: ['Ertesi gün somnolansı', 'Baş ağrısı', 'Canlı rüyalar / geçici uyku paralizisi', 'Kompleks uyku davranışları (nadir)'],
    blackBoxWarnings: [
      'Narkolepsi hastalarında KONTRENDİKEDİR! Ertesi gün araç kullanma bozukluğu, uyku paralizisi, hipnagojik halüsinasyonlar ve kompleks uyku davranışları açısından izlenmelidir.'
    ],
    monitoringLabs: ['Gün içi sedasyon, kompleks uyku davranışı öyküsü, eşzamanlı CYP3A4 inhibitörleri ve alkol/opioid sorgulaması.'],
    pregnancyLactation: 'İnsan gebelik/emzirme verileri sınırlıdır; ilk sıra insomni tedavisi daima CBT-I\'dır.',
    clinicalPearls: [
      'İlk onaylanan Dual Oreksin Reseptör Antagonistidir (DORA); ancak 12 saatlik yarı ömrü nedeniyle özellikle 20 mg\'da ertesi gün uyuşukluk riski daridoreksanta (~8 saat) kıyasla daha yüksektir.'
    ],
    formulationsTR: 'TR ve AB\'de ruhsatlı değildir; ABD\'de 5, 10, 15 ve 20 mg tabletler bulunur.',
    regulatoryNotes: 'FDA onaylı; EMA ve TİTCK onayı bulunmamaktadır.',
    references: ['FDA DailyMed: Belsomra', 'AASM Chronic Insomnia Pharmacotherapy Guideline']
  }
];
