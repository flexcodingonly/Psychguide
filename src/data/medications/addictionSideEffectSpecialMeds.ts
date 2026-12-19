import { Medication } from '../../types';

export const ADDICTION_SIDEEFFECT_SPECIAL_MEDS: Medication[] = [
  {
    id: 'naltrexone',
    genericName: 'Naltrekson (Oral & Uzun Etkili Depo)',
    brandNamesTR: ['Ethylex / Nalorex / Vivitrol (Türkiye ruhsat ve aktif stok durumu TİTCK listesi üzerinden kontrol edilmelidir)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    indications: ['Alkol Kullanım Bozukluğu (nüks ve yoğun içme günlerini azaltma — 1. basamak)', 'Opioid Kullanım Bozukluğu (detoks sonrası tam temiz dönemde nüks önleme)', 'Kumar Bozukluğu (off-label)'],
    startingDose: 'Oral: 25 mg/gün 1–3 gün (GI tolerabilite), ardından 50 mg/gün; Opioid için ÖNCE ≥7–10 gün tam temizlik + nalokson testi şart!',
    targetDose: 'Oral 50 mg/gün (veya 380 mg IM her 4 haftada bir — depo form erişime bağlı)',
    maxDose: 'Oral 50–100 mg/gün (hepatotoksisite sinyali yüksek dozlarda izlenir)',
    halfLife: 'Oral naltrekson 4 saat; aktif metabolit 6-beta-naltreksol 13 saat',
    metabolismEnzymes: ['Karaciğer sitozolik dihidrodiol dehidrogenaz (CYP450 KULLANMAZ!)'],
    receptorProfile: [
      { target: 'Mü (μ), Kappa (κ) ve Delta (δ) Opioid Reseptör Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Alkolün endojen opioid aracılı ödül etkisini ve eksojen opioidlerin öforisini bloke eder; aşermeyi azaltır' }
    ],
    commonSideEffects: ['Bulantı, karın ağrısı, baş ağrısı', 'Yorgunluk veya disfori', 'Karaciğer transaminaz yükselmesi (doz bağımlı)', 'OPIOİD KULLANICISINDA ANİ ŞİDDETLİ PRESİPİTE YOKSUNLUK!'],
    monitoringLabs: ['Başlangıç ve düzenli karaciğer fonksiyon testleri (AST/ALT — akut hepatitte ve karaciğer yetmezliğinde kontrendike!), son 7–10 gün opioid almadığının idrar testiyle doğrulanması!'],
    pregnancyLactation: 'Gebelikte ve emzirmede insan verisi sınırlı (opioid bağımlılığında gebelikte buprenorfin/metadon standarttır; alkolde psikososyal önceliklidir).',
    clinicalPearls: [
      'Akamprosat’tan farklı olarak naltreksona başlamak için hastanın tamamen ayık olması ŞART DEĞİLDİR (alkol alırken dahi başlanıp içme günlerini azaltabilir); fakat OPIOİD kullanan birine verilirse dakikalar içinde hayati presipite yoksunluk krizi yaratır!',
      'Naltrekson kullanan hastalarda akut travma/ameliyatta opioid analjezisi ETKİSİZ kalır — hastanın yanında uyarı kartı taşıması önerilir!'
    ],
    formulationsTR: 'Türkiye piyasasında oral naltrekson preparatlarının aktif ruhsat/bulunurluk durumu dönemsel değiştiğinden TİTCK üzerinden kontrol edilmelidir; depo formu (Vivitrol) TR’de standart yaygın bulunmayabilir.',
    regulatoryNotes: 'APA Alkol Kullanım Bozukluğu Kılavuzu 1. basamak ajanıdır.',
    offLabelNotes: ['Kumar Bozukluğu (aşerme azaltma)', 'Depersonalizasyon / trikotillomani / kendine zarar verme (sınırlı off-label araştırma)'],
    references: ['APA Alcohol Use Disorder Guideline', 'FDA DailyMed: Revia / Vivitrol', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'acamprosate',
    genericName: 'Akamprosat Kalsiyum',
    brandNamesTR: ['Campral (Türkiye aktif bulunurluğu TİTCK üzerinden kontrol edilmelidir)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    indications: ['Alkol Kullanım Bozukluğu (alkol bırakıldıktan sonra ayıklığın sürdürülmesi — 1. basamak)'],
    startingDose: '666 mg (2x333 mg tablet) günde 3 kez (yemeklerle); orta böbrek yetmezliğinde (CrCl 30–50) 333 mg 3x1',
    targetDose: '1998 mg/gün (666 mg 3x1)',
    maxDose: '1998 mg/gün (CrCl <30 mL/dk KONTRENDİKEDİR!)',
    halfLife: '20–33 saat (oral emilimi düşük, %11)',
    metabolismEnzymes: ['Karaciğerde metabolize OLMAZ (büyük ölçüde böbrekten değişmeden atılır — alkol ve karaciğer hastalarında büyük avantaj!)'],
    receptorProfile: [
      { target: 'NMDA Glutamat Modülasyonu / GABAerjik Denge', affinity: 'Orta', clinicalEffect: 'Uzun süreli alkol sonrası gelişen hiperglutamaterjik durumu yatıştırıp ayıklığı korur' }
    ],
    commonSideEffects: ['İshal (en sık yan etki)', 'Gaz, bulantı', 'Kaşıntı veya hafif baş dönmesi'],
    monitoringLabs: ['Başlangıç ve düzenli serum kreatinin / CrCl (ağır böbrek yetmezliğinde kontrendike; sirozda ve aktif opioid kullanıcılarında güvenle seçilebilir!).'],
    pregnancyLactation: 'Gebelikte ve emzirmede insan güvenlilik verisi sınırlıdır.',
    clinicalPearls: [
      'KARACİĞER YETMEZLİĞİNDE ve EŞZAMANLI OPIOİD KULLANAN ALKOL HASTALARINDA (naltrekson kontrendikeyken) akamprosat 1. tercihtir!',
      'En iyi sonucu detoks tamamlanıp alkol tamamen bırakıldıktan hemen sonra başlandığında ve tam ayıklığı sürdürmeyi hedefleyen hastalarda verir (günde 3 kez alma uyum gerektirir).'
    ],
    formulationsTR: 'Enterik kaplı 333 mg tabletlerin Türkiye aktif piyasası TİTCK üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'APA ve NICE alkol bağımlılığı kılavuzlarında 1. basamak onaylı ilaçtır.',
    references: ['FDA DailyMed: Campral', 'APA Alcohol Use Disorder Guideline', 'NICE CG115']
  },
  {
    id: 'disulfiram',
    genericName: 'Disülfiram',
    brandNamesTR: ['Antabuse / Esperal / Disülfiram (Türkiye güncel ruhsat/erişim durumu TİTCK listesinden teyit edilmelidir)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    indications: ['Seçilmiş motive hastalarda Alkol Kullanım Bozukluğu (tam ayıklıkta caydırıcı 2. sıra tedavi)'],
    startingDose: 'En az 12–24 saat hiç alkol alınmadığından emin olduktan sonra 250–500 mg/gün 1–2 hafta',
    targetDose: '250 mg günde 1 kez (sıklıkla aile/klinik gözetimli alım en etkilidir)',
    maxDose: '500 mg/gün',
    halfLife: '60–120 saat (ALDH enzimini İRREVERSİBL bloke ettiği için etki kesildikten sonra 7–14 GÜN SÜRER!)',
    metabolismEnzymes: ['Aldehit Dehidrogenaz (ALDH) irreversibl inhibisyonu + CYP2E1/2C9 inhibisyonu (varfarin ve fenitoin düzeyini artırır!)'],
    receptorProfile: [
      { target: 'Asetaldehit Dehidrogenaz İnhibitörü (+ Dopamin Beta-Hidroksilaz inhibisyonu)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Alkol alındığında kanda toksik asetaldehit birikerek şiddetli caydırıcı reaksiyon yapar' }
    ],
    commonSideEffects: ['DISÜLFİRAM-ALKOL REAKSİYONU: kızarma, zonklayıcı baş ağrısı, bulantı-kusma, taşikardi, HİPOTANSİYON/ŞOK, göğüs ağrısı!', 'İdiyosinkratik fulminan hepatit (nadir ama ölümcül)', 'Periferik nöropati, optik nörit', 'Psikoz/deliryum tetiklenmesi (DBH inhibisyonuna bağlı — şizofrenide kontrendike!)'],
    monitoringLabs: ['Başlangıç ve ilk 3–6 ayda düzenli ALT/AST/bilirubin (hepatotoksisite!), kalp hastalığı dışlaması (koroner arter hastalarında reaksiyon riski nedeniyle kaçınılır!).'],
    pregnancyLactation: 'Gebelikte teratojenite kuşkusu ve disülfiram-alkol reaksiyonunun fetüse riski nedeniyle KONTRENDİKEDİR.',
    clinicalPearls: [
      'Asetaldehit birikimi çok tehlikeli olabileceğinden kolonya, ağız gargarası, sirke bazlı soslar, alkol içeren öksürük şurupları dahi reaksiyon yapabilir; hasta mutlaka bilgilendirilmiş onam vermelidir.',
      'İlacı kestikten sonra yeni ALDH enzimi sentezlenmesi 1–2 hafta sürdüğü için son dozdan itibaren en az 14 gün alkol alınmamalıdır.'
    ],
    formulationsTR: 'Türkiye piyasasında aktif ruhsat/ithalat durumu dönemsel değişkenlik gösterdiğinden TİTCK listesinden kontrol edilmelidir.',
    regulatoryNotes: 'Koroner arter hastalığı, ağır miyokard hastalığı, psikoz ve aktif alkol entoksikasyonunda KESİNLİKLE KONTRENDİKEDİR.',
    references: ['FDA DailyMed: Antabuse', 'APA Alcohol Use Disorder Guideline', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'buprenorphine',
    genericName: 'Buprenorfin / Nalokson',
    brandNamesTR: ['Suboxone (dil altı film/tablet — Türkiye AMATEM’lerde kırmızı/özel protokol reçeteli)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    indications: ['Opioid Kullanım Bozukluğu idame ve detoksifikasyon tedavisi (1. basamak)'],
    startingDose: 'Geleneksel (standart) indüksiyonda hastada OBJEKTİF ORTA YOKSUNLUK (tipik olarak COWS ≥8–12) başladıktan sonra 2–4 mg dil altı ile başlatılır; uzun etkili/lipofilik opioidlerden (örn. metadon veya fentanil) geçişte seçilmiş olgularda yalnızca bağımlılık uzmanı gözetiminde düşük doz (mikro-indüksiyon) protokolleri uygulanabilir.',
    targetDose: '8–16 mg/gün (çoğu hastada idame aralığı)',
    maxDose: '24 mg/gün (buprenorfin eşdeğeri; tavan etki nedeniyle >24 mg ek yarar sağlamaz)',
    halfLife: '24–42 saat (dil altı)',
    metabolismEnzymes: ['CYP3A4 (aktif norbuprenorfin) + UGT1A1/1A3 (hepatotoksisite ve güçlü CYP3A4 etkileşimleri izlenir)'],
    receptorProfile: [
      { target: 'Mü (μ) Opioid Reseptörü Yüksek Afiniteli Parsiyel Agonist + Kappa Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Tavan (ceiling) solunum depresyonu güvenliğiyle yoksunluğu ve aşermeyi giderir; nalokson IV suistimali caydırır (sublingual emilmez)' }
    ],
    commonSideEffects: ['Baş ağrısı, kabızlık, terleme', 'PRESİPİTE YOKSUNLUK (eroin/metadon üstüne erken verilirse!)', 'Benzodiazepin/alkolle solunum depresyonu!', 'Uzun süreli sublingual kullanımda diş çürüğü (FDA uyarısı — alımdan sonra su ile ağız çalkalama!)'],
    blackBoxWarnings: ['Benzodiazepin/MSS depresanlarıyla solunum depresyonu; çocuklarda kazaen tek doz yutumunda dahi ÖLÜMCÜL solunum depresyonu!'],
    monitoringLabs: ['Başlangıç ve düzenli karaciğer enzimleri (LFT), idrar toksikolojisi, COWS skoru ve Türkiye AMATEM/e-reçete uyum kontrolleri.'],
    pregnancyLactation: 'Gebelikte opioid kullanım bozukluğunun tedavisinde standart kabul edilen ajanlardandır (monoterapi buprenorfin veya metadon — annede yoksunluk/tekrar eroin kullanımını önlemek fetüsü korur); emzirmede süt geçişi minimaldir (anne stabilse desteklenir).',
    clinicalPearls: [
      'Parsiyel agonist olmasına karşın mü reseptörüne afinitesi morfin/eroin/metadondan YÜKSEKTİR; bu nedenle geleneksel indüksiyonda hasta tam opioid etkisi altındayken verilirse diğer opioidleri yerinden söküp şiddetli presipite yoksunluk yaratır (bu yüzden standart indüksiyonda COWS ≥8–12 beklenir; özel düşük doz/mikro-indüksiyon protokolleri uzman merkezlerle sınırlıdır).',
      'Dil altı tablet/film YUTULMAZ ve ezilmez; dil altında tamamen erimesi beklenir (yutulursa ilk geçişte etkisizleşir).'
    ],
    formulationsTR: 'Türkiye’de Suboxone dil altı formları yetkili bağımlılık tedavi merkezleri (AMATEM) ve özel mevzuat protokolüyle kırmızı reçeteli olarak uygulanır.',
    regulatoryNotes: 'WHO Temel İlaç Listesinde yer alır; çoklu kohort çalışmalarında aşırı doz mortalitesini anlamlı ölçüde azaltan temel idame tedavilerindendir.',
    references: ['FDA DailyMed: Suboxone', 'ASAM Opioid Use Disorder Guideline (2020)', 'TR KÜB: Suboxone']
  },
  {
    id: 'methadone',
    genericName: 'Metadon',
    brandNamesTR: ['Dolophine / Methadose (DİKKAT: Türkiye’de opioid bağımlılığı idamesinde ruhsatlı/erişilebilir standart preparat DEĞİLDİR!)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    indications: ['Opioid Kullanım Bozukluğu İdame Tedavisi (uluslararası kılavuzlarda temel idame seçeneklerindendir — özel lisanslı kliniklerde)', 'Şiddetli kronik kanser/nöropatik ağrı'],
    startingDose: 'Opioid idamesinde 10–30 mg/gün (ilk 1–2 haftada ASLA hızlı artırılmaz — birikim ölümcül solunum depresyonu yapar!)',
    targetDose: '60–120 mg/gün (özel klinik gözetim)',
    maxDose: 'Klinik tolerans ve QTc limitine göre bireyselleştirilir',
    halfLife: '24–36+ saat (8–59 saat arası geniş bireysel değişkenlik! Kararlı durum 5–7 gün)',
    metabolismEnzymes: ['CYP3A4, CYP2B6, CYP2C19 (çok sayıda ilaç etkileşimi!)'],
    receptorProfile: [
      { target: 'Tam Mü (μ) Opioid Agonisti + NMDA Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Uzun süreli reseptör doygunluğuyla yoksunluk ve aşermeyi tamamen bastırır' }
    ],
    commonSideEffects: ['CİDDİ SOLUNUM DEPRESYONU (özellikle indüksiyonun ilk 2 haftasında!)', 'QTc UZAMASI ve TORSADES DE POINTES (CredibleMeds Bilinen Risk!)', 'Terleme, ağır kabızlık, kilo artışı', 'BZD/alkolle ölümcül sinerji'],
    blackBoxWarnings: [
      'YAŞAMI TEHDİT EDEN SOLUNUM DEPRESYONU: Uzun ve değişken yarı ömür nedeniyle pik solunum baskılanması analjezik etkiden daha geç ortaya çıkar ve dozlar hızla artırılırsa ölümcül birikim oluşur!',
      'QTc UZAMASI VE TORSADES DE POINTES (FDA Kutu Uyarısı).'
    ],
    monitoringLabs: ['Başlangıçta, 30. günde ve yılda bir (veya >100 mg/gün üzerindeyse sık) ZORUNLU EKG QTc izlemi!'],
    pregnancyLactation: 'Uluslararası kılavuzlarda gebelikte buprenorfin ile birlikte standart opioid idame tedavisidir (ancak neonatal opioid yoksunluk sendromu — NOWS doğum sonrası izlenir).',
    clinicalPearls: [
      'TÜRKİYE ERİŞİM NOTU: ABD ve Batı Avrupa’da opioid bağımlılığında birinci sıra standart olan metadon, Türkiye’de aktif ruhsatlı ve AMATEM’lerde rutin uygulanan bir idame ajanı DEĞİLDİR (Türkiye’de standart agonist idamesi buprenorfin/nalokson ve antagonist olarak naltrekson üzerinden yürütülür).',
      'CredibleMeds "Bilinen QT Riski" listesinde olduğu için sitalopram, essitalopram, haloperidol, ziprasidon ve sertindol ile kombinasyondan kaçınılmalıdır!'
    ],
    formulationsTR: 'Türkiye piyasasında opioid idamesi için standart ticari müstahzarı bulunmamaktadır.',
    regulatoryNotes: 'Uluslararası kılavuz referansı (WHO / ASAM / SAMHSA); Türkiye’de opioid bağımlılığı klinik uygulamasında pratik yeri bulunmaz.',
    references: ['FDA DailyMed: Methadone', 'ASAM OUD Guideline (2020)', 'CredibleMeds QT List']
  },
  {
    id: 'varenicline',
    genericName: 'Vareniklin',
    brandNamesTR: ['Champix (Türkiye’de aktif tedarik/ruhsat ve N-nitrozo-vareniklin geri çağırma/jenerik durumu TİTCK üzerinden kontrol edilmelidir)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    indications: ['Tütün / Nikotin Bağımlılığı (Sigara Bırakma — monoterapide en yüksek etkinlik!)'],
    startingDose: 'Gün 1–3: 0.5 mg 1x1 -> Gün 4–7: 0.5 mg 2x1 -> Gün 8+: 1 mg 2x1 (8. gün veya ilk ay içinde sigara bırakma günü belirlenir; total 12 hafta)',
    targetDose: '1 mg günde 2 kez (tok karnına ve bir bardak su ile!)',
    maxDose: '2 mg/gün (CrCl <30 ise başlangıç 0.5 mg 1x1, maks 0.5 mg 2x1)',
    halfLife: '24 saat',
    metabolismEnzymes: ['Karaciğerde minimal metabolizma (%92 BÖBREKTEN DEĞİŞMEDEN ATILIR — CYP etkileşimi YOK!)'],
    receptorProfile: [
      { target: 'α4β2 Nikotinik Asetilkolin Reseptörü Parsiyel Agonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Nikotin yoksunluğunu hafifletirken (parsiyel agonizm) dışarıdan alınan sigaranın ödülünü bloke eder (antagonizm)' }
    ],
    commonSideEffects: ['BULANTI (yemekle alınmazsa çok sıktır)', 'Anormal canlı rüyalar ve uykusuzluk', 'Baş ağrısı', 'Duygudurum değişimi / irritabilite (EAGLES çalışmasında plasebodan anlamlı yüksek bulunmasa da klinik izlem sürdürülür!)'],
    monitoringLabs: ['Böbrek fonksiyonu (CrCl), başlangıçta ve bırakma sürecinde psikiyatrik semptom izlemi (EAGLES RCT şizofreni/bipolar/depresyonda da genel güvenliğini göstermiştir; ancak stabilizasyon şarttır).'],
    pregnancyLactation: 'Gebelikte güvenlilik verisi sınırlıdır; davranışsal terapi önceliklidir.',
    clinicalPearls: [
      'Sigara BIRAKMAYA BAĞLI OLARAK kandaki kafein ve KLOZAPİN / OLANZAPİN / HALOPERİDOL düzeyleri hızla YÜKSELİR (tütündeki polisiklik aromatik hidrokarbonların CYP1A2 indüksiyonu ortadan kalktığı için)! Bu nedenle vareniklinle sigarayı bırakan klozapin/olanzapin hastalarında toksisiteyi önlemek için ilaç düzeyi izlenmelidir!',
      '2016 yılında FDA, EAGLES büyük klinik çalışmasına dayanarak vareniklin üzerindeki psikiyatrik Kutu Uyarısını kaldırmıştır.'
    ],
    formulationsTR: 'Geçmişte Sağlık Bakanlığı sigara bırakma merkezlerinde yaygın kullanılmış olup güncel tedarik/ruhsat durumu TİTCK ve ALO 171 üzerinden teyit edilmelidir.',
    regulatoryNotes: 'ATS 2020 ve NICE sigara bırakma kılavuzlarında nikotin replasmanı ve bupropiondan daha yüksek bırakma oranlarıyla 1. sıradadır.',
    references: ['Anthenelli RM et al. Lancet (EAGLES 2016)', 'ATS Tobacco Dependence Guideline (2020)', 'FDA DailyMed: Chantix']
  },
  {
    id: 'naloxone',
    genericName: 'Nalokson',
    brandNamesTR: ['Nalokson HCl parenteral ampuller (hastane acil; intranazal sprey erişimi ülkeye bağlıdır)'],
    drugClass: 'Bağımlılık Tedavisi / Antidot',
    indications: ['Akut Opioid Doz Aşımı (solunum depresyonu/koma acil geri çevirme antidotu)'],
    startingDose: 'Acil IV/IM/SC/IN: 0.4–2 mg IV/IM (veya 4 mg intranazal sprey); yanıt yoksa 2–3 dk’da bir tekrarlanabilir (total 10 mg yanıt vermezse opioid dışı neden araştır!) — kronik bağımlıda solunumu döndürecek en düşük titre doz (0.04–0.4 mg) ağır yoksunluğu önleyebilir',
    targetDose: 'Spontan yeterli solunumun (SpO2 & solunum hızı) geri gelmesi',
    maxDose: '10 mg kümülatif acil yanıt eşiği',
    halfLife: '30–90 dakika (ÖNEMLİ: Çoğu opioid — özellikle metadon, uzun salımlı oksikodon, buprenorfin — naloksondan ÇOK DAHA UZUN YARI ÖMÜRLÜDÜR -> RE-SEDATİVE NÜKS RİSKİ!)',
    metabolismEnzymes: ['Karaciğer UGT2B7 glukuronidasyon (oral alındığında tamamen ilk geçişte yıkılır; yalnızca parenteral/intranazal aktiftir)'],
    receptorProfile: [
      { target: 'Mü (μ), Kappa, Delta Opioid Reseptör Kompetitif Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Dakikalar içinde opioid kaynaklı solunum ve MSS depresyonunu tersine çevirir' }
    ],
    commonSideEffects: ['Akut opioid presipite yoksunluk (kusma, ajitasyon, taşikardi, hipertansiyon)', 'Akciğer ödemi (nadir, aşırı yüksek doz geri çevirmede)'],
    monitoringLabs: ['Opioid doz aşımından uyanan hasta ASLA erken taburcu edilmemelidir; nalokson etkisi 45–60 dk’da bitince hasta yeniden solunum arrestine girebilir! En az 2–6 saat (uzun etkili opioidde daha uzun) gözlem şarttır.'],
    pregnancyLactation: 'Anneye hayat kurtarıcı acil antidottur (ancak fetüste akut opioid yoksunluğunu tetikleyebileceğinden solunumu döndüren en düşük titre doz tercih edilir).',
    clinicalPearls: [
      'Suboxone içindeki nalokson tablet ezilip damardan enjekte edilirse aktifleşerek akut yoksunluk yaptırmak içindir; normal dil altı kullanımda emilimi ihmal edilebilir düzeydedir.',
      'Yüksek güçlü fentanil analoglarında standart 0.4 mg yetmeyip tekrarlayan dozlar gerekebilir.'
    ],
    formulationsTR: 'Türkiye’de hastane acil servislerinde 0.4 mg/mL ampuller mevcuttur; toplum içi halka dağıtılan nazal sprey formların erişimi mevzuata/ithalata bağlıdır.',
    regulatoryNotes: 'WHO Temel İlaç Listesinde zorunlu acil antidot.',
    references: ['WHO Community Management of Opioid Overdose', 'AHA ACLS Opioid Overdose Guidelines', 'FDA DailyMed: Narcan']
  },
  {
    id: 'biperiden',
    genericName: 'Biperiden',
    brandNamesTR: ['Akineton'],
    drugClass: 'Antikolinerjik / Düzeltici',
    indications: ['İlaçlara Bağlı Akut Distoni (IM/IV acil geri çevirme!)', 'İlaca Bağlı Parkinsonizm (bradikinezi, rijidite, tremor)', 'Parkinson Hastalığı (yardımcı)'],
    startingDose: 'Oral: 1–2 mg günde 1–3 kez; Akut Distoni Acili: 2.5–5 mg IM veya yavaş IV (gerekirse 30 dk sonra bir kez tekrar)',
    targetDose: '2–6 mg/gün (bölünmüş dozlarda)',
    maxDose: '16 mg/gün (psikiyatride nadiren >6–8 mg aşılır; yaşlıda kaçınılır)',
    halfLife: '18–24 saat',
    metabolismEnzymes: ['Karaciğer hidroksilasyonu (CYP katkısı)'],
    receptorProfile: [
      { target: 'Santral Muskarinik M1 Asetilkolin Reseptör Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'Nigrostriatal yolakta D2 blokajıyla artan göreceli kolinerjik aktiviteyi dengeleyerek akut distoni ve parkinsonizmi çözer' }
    ],
    commonSideEffects: ['Ağız kuruluğu, bulanık görme (midriyazis — dar açılı glokomda KONTRENDİKE!)', 'Kabızlık, idrar retansiyonu (BPH’da dikkat!)', 'Bellek bozulması ve DELİRYUM (yaşlıda yüksek risk!)', 'Kötüye kullanım / hafif öforizan etki potansiyeli!'],
    monitoringLabs: ['Dar açılı glokom, prostat hipertrofisi, ileus/megakolon taraması; ANTİKOLİNERJİK KÖTÜYE KULLANIM ve TARDİF DİSKİNEZİYİ KÖTÜLEŞTİRME riski!'],
    pregnancyLactation: 'İlk trimesterde zorunlu değilse kaçınılır; emzirmede süt miktarını azaltabilir.',
    clinicalPearls: [
      'KRİTİK KURAL: Biperiden AKATİZİDE GENELLİKLE ETKİSİZDİR (akatizi için propranolol veya düşük doz BZD/mirtazapin seçilir) ve TARDİF DİSKİNEZİYİ DAHA DA ŞİDDETLENDİRİR!',
      'Rutin antipsikotik başlanırken her hastaya profilaktik biperiden eklenmesi artık önerilmez; distoni/parkinsonizm geliştiğinde başlanır ve 3–6 ay sonra kesilmesi denenir. Ayrıca "Akineton kötüye kullanımı" (halüsinojenik/öforizan amaçlı yüksek doz) kliniklerde mutlaka akılda tutulmalıdır!'
    ],
    formulationsTR: 'Türkiye’de 2 mg tablet ve 5 mg/1 mL ampul formları ruhsatlıdır.',
    regulatoryNotes: 'Akut distoni nöbetlerinde hastane acillerinde temel düzeltici ajandır; kronik gereksiz devamından kaçınılmalıdır.',
    references: ['Maudsley Prescribing Guidelines', 'APA Schizophrenia Guideline', 'TR KÜB: Akineton']
  },
  {
    id: 'propranolol',
    genericName: 'Propranolol',
    brandNamesTR: ['Dideral'],
    drugClass: 'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı',
    indications: ['Antipsikotik / SSRI İlişkili AKATİZİ (1. sıra tedavi!)', 'Lityuma Bağlı İnce Tremor (1. sıra tedavi!)', 'Performans Tipi Sosyal Anksiyete (topluluk önünde konuşma/sahne — off-label)', 'Hipertansiyon, migren profilaksisi, esansiyel tremor'],
    startingDose: '10–20 mg günde 2–3 kez (performans kaygısında sunumdan 30–60 dk önce tek doz 10–40 mg)',
    targetDose: 'Akatizi ve lityum tremorunda 30–80 mg/gün (bölünmüş dozlarda; veya LA formu)',
    maxDose: '120–160 mg/gün (psikiyatrik/tremor endikasyonlarında)',
    halfLife: '3–6 saat',
    metabolismEnzymes: ['CYP2D6 ve CYP1A2 (DİKKAT: Fluoksetin/paroksetin propranolol düzeyini artırır! RİSK: Klorpromazin veya tiyoridazin ile ciddi hipotansiyon!)'],
    receptorProfile: [
      { target: 'Non-selektif Beta-1 ve Beta-2 Adrenerjik Antagonist (Lipofilik — KBB’yi geçer)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Periferik ve santral adrenerjik titreşimi, çarpıntıyı ve akatizi içsel motor huzursuzluğunu azaltır' }
    ],
    commonSideEffects: ['BRADİKARDİ ve HİPOTANSİYON', 'BRONKOSPAZM (ASTIM VE KOAH’TA KESİNLİKLE KONTRENDİKE!)', 'Yorgunluk, soğuk ekstremiteler', 'Erektil disfonksiyon, canlı kabuslar (lipofilik)', 'Diyabetiklerde hipoglisemi semptomlarını maskeleme!'],
    monitoringLabs: ['Başlangıçta mutlaka ASTIM/reaktif havayolu, sinüs bradikardisi (<55/dk), 2./3. derece AV blok ve dekompanse kalp yetmezliği dışlanmalıdır!'],
    pregnancyLactation: 'Gebelikte intrauterin büyüme geriliği ve yenidoğanda bradikardi/hipoglisemi açısından yakın takip gerekir; emzirmede süte geçişi oldukça düşüktür (laktasyonda genellikle kabul edilebilir beta-blokörlerdendir — LactMed).',
    clinicalPearls: [
      'Akatizide antikolinerjiklerden (biperiden) ÇOK DAHA ETKİLİDİR ve bilişsel yan etki/tardif diskinezi kötüleşmesi yapmaz!',
      'Yüksek doz propranolol kullanan hastalarda ilaç aniden kesilirse rebound taşikardi ve anjina gelişebilir; 1–2 haftada azaltılarak kesilmelidir.'
    ],
    formulationsTR: 'Türkiye’de 40 mg çentikli tablet (Dideral) yaygın erişilebilir ve düşük maliyetlidir.',
    regulatoryNotes: 'Kardiyolojik/migren/tremor onaylı; akatizi, lityum tremoru ve performans anksiyetesinde tüm uluslararası psikiyatri kılavuzlarının (APA, NICE, Maudsley, CANMAT) önerdiği standart tedavidir.',
    offLabelNotes: ['Antipsikotik/SSRI akatizisi', 'Lityuma bağlı ince el tremoru', 'Durumsal performans anksiyetesi'],
    references: ['Maudsley Prescribing Guidelines', 'Pringsheim T et al. Neuropsychiatr Dis Treat (Akathisia)', 'TR KÜB: Dideral']
  },
  {
    id: 'trihexyphenidyl',
    genericName: 'Triheksifenidil',
    brandNamesTR: ['Artane (Türkiye’de aktif ticari bulunurluğu ve ruhsat durumu TİTCK üzerinden kontrol edilmelidir)'],
    drugClass: 'Antikolinerjik / Düzeltici',
    indications: ['İlaca Bağlı Ekstrapiramidal Semptomlar (parkinsonizm, distoni)', 'Parkinson Hastalığı ve Primer Distoniler'],
    startingDose: '1 mg gün 1 -> 2 mg/gün (yavaş titre edilir)',
    targetDose: '4–10 mg/gün (2–3 bölünmüş dozda yemeklerle)',
    maxDose: '15 mg/gün (yaşlıda bilişsel çöküş ve deliryum nedeniyle kaçınılır)',
    halfLife: '6–10 saat',
    metabolismEnzymes: ['Karaciğer hidroksilasyonu'],
    receptorProfile: [
      { target: 'Santral M1 Muskarinik Antagonisti (+ zayıf DA geri alım inhibisyonu)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Striatal kolinerjik hiperaktiviteyi baskılar' }
    ],
    commonSideEffects: ['Kuvvetli antikolinerjik sendrom (ağız kuruluğu, bulanık görme, kabızlık, idrar retansiyonu)', 'Hafıza kaybı ve halüsinasyonlar/deliryum', 'Öfori / suistimal riski (tablet ezme/yüksek doz)!'],
    monitoringLabs: ['Glokom/BPH dışlaması, bilişsel izlem, tardif diskinezi taraması (TD’yi kötüleştirir!).'],
    pregnancyLactation: 'Gebelik ve emzirme verisi yetersizdir.',
    clinicalPearls: [
      'Antipsikotik hastalarında biperidene alternatif antikolinerjiktir ancak öforizan ve halüsinojenik kötüye kullanım potansiyeli belirgindir; Türkiye’de uzun yıllardır biperiden (Akineton) ve bornaprin klinik pratikte daha yaygın kullanılmıştır.'
    ],
    formulationsTR: 'Türkiye aktif piyasasında bulunurluğu sınırlı olabildiğinden güncel TİTCK listesi kontrol edilmelidir.',
    regulatoryNotes: 'Beers kriterlerine göre yaşlılarda yüksek antikolinerjik yük nedeniyle kaçınılır.',
    references: ['FDA DailyMed: Artane', 'Maudsley Prescribing Guidelines', 'APA Schizophrenia Guideline']
  },
  {
    id: 'valbenazine',
    genericName: 'Valbenazin',
    brandNamesTR: ['Ingrezza (Türkiye’de aktif ruhsatı ve standart eczane erişimi bulunmamaktadır; yurtdışı/APA kılavuz referansıdır)'],
    drugClass: 'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı',
    indications: ['Tardif Diskinezi (TD — FDA onaylı 1. sıra VMAT2 inhibitörü)', 'Huntington Hastalığı ilişkili kore (FDA)'],
    startingDose: '40 mg günde 1 kez (1 hafta), ardından 80 mg/gün',
    targetDose: '40–80 mg/gün',
    maxDose: '80 mg/gün (orta-ağır hepatik yetmezlikte veya güçlü CYP2D6/CYP3A4 inhibitörleriyle maks 40 mg/gün)',
    halfLife: '15–22 saat (günde tek doz!)',
    metabolismEnzymes: ['Hidroliz + CYP3A4 + CYP2D6 (güçlü CYP3A4 indükleyicileriyle — karbamazepin — ÖNERİLMEZ!)'],
    receptorProfile: [
      { target: 'Yüksek Seçici VMAT2 (Veziküler Monoamin Taşıyıcı-2) İnhibitörü', affinity: 'Son Derece Yüksek', clinicalEffect: 'Presinaptik dopamin paketlemesini azaltarak D2 süpersensitivitesine bağlı tardif diskineziyi (ağız-dil-yüz-ekstremite koreoatetoid hareketlerini) anlamlı düzeltir' }
    ],
    commonSideEffects: ['Somnolans', 'QTc uzaması (hafif–orta; yüksek konsantrasyonlarda veya konjenital uzun QT’de dikkat)', 'Parkinsonizm (nadir)', 'Akatizi / antikolinerjik benzeri ağız kuruluğu'],
    monitoringLabs: ['AIMS (Anormal İstemsiz Hareket Ölçeği) ile izlem, CYP2D6/3A4 etkileşimleri ve ağır QT uzaması riski olanlarda EKG.'],
    pregnancyLactation: 'Gebelik ve emzirme verisi insanlarda yetersizdir; kaçınılır.',
    clinicalPearls: [
      'Eski nesil tetrabenazine kıyasla aktif metabolitlerinin yalnızca (+) izomere dönüşmesi sayesinde depresyon ve intihar riski uyarısı (Huntington dışı TD endikasyonunda) kutu uyarısı olarak yer almaz ve günde tek doz kullanılır.',
      'DÜZENLEYİCİ DURUM: APA 2020 Şizofreni Kılavuzunda tardif diskinezi için 1. basamak VMAT2 inhibitörü olsa da Türkiye’de TİTCK ruhsatlı standart satışı henüz bulunmamaktadır!'
    ],
    formulationsTR: 'Türkiye’de standart ticari eczane satışı bulunmamaktadır; yalnızca uluslararası kılavuz ve yurtdışı tedavi seçeneği olarak bilinmelidir.',
    regulatoryNotes: 'ABD FDA onaylı (Ingrezza); EMA ve TİTCK onay/ruhsat durumu ayrıca kontrol edilmelidir.',
    references: ['APA Schizophrenia Guideline (2020)', 'FDA DailyMed: Ingrezza', 'Hauser RA et al. Am J Psychiatry (KINECT-3)']
  },
  {
    id: 'deutetrabenazine',
    genericName: 'Deutetrabenazin',
    brandNamesTR: ['Austedo (Türkiye’de aktif standart ruhsatı ve eczane erişimi bulunmamaktadır)'],
    drugClass: 'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı',
    indications: ['Tardif Diskinezi (TD — FDA onaylı)', 'Huntington Hastalığına Bağlı Kore (FDA onaylı)'],
    startingDose: 'TD’de 12 mg/gün (6 mg 2x1 yemekle; haftalık 6 mg artış; yeni XR formu günde tek doz)',
    targetDose: '24–36 mg/gün (yemeklerle; yetersiz yanıtta 48 mg)',
    maxDose: '48 mg/gün (güçlü CYP2D6 inhibitörleriyle — paroksetin, fluoksetin, bupropion — maks 36 mg/gün!)',
    halfLife: 'Döteryum ikameli aktif metabolitler ~9–10 saat',
    metabolismEnzymes: ['CYP2D6 (güçlü CYP2D6 inhibitörleri maksimum dozu 36 mg/gün ile sınırlar!)'],
    receptorProfile: [
      { target: 'Reversibl VMAT2 İnhibitörü (Döteryumlanmış Tetrabenazin)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Pik konsantrasyon dalgalanmalarını azaltarak presinaptik dopamin salınımını düşürür ve TD hareketlerini azaltır' }
    ],
    commonSideEffects: ['Somnolans, yorgunluk', 'İshal, ağız kuruluğu', 'Depresyon / intihar düşüncesi riski (özellikle Huntington hastalarında Kutu Uyarısı!)', 'Parkinsonizm, akatizi, QTc uzaması'],
    blackBoxWarnings: ['HUNTINGTON HASTALIĞINDA DEPRESYON VE İNTİHAR DÜŞÜNCESİ/DAVRANIŞI ARTIŞI (FDA Kutu Uyarısı); karaciğer yetmezliğinde ve tedavi edilmemiş aktif depresyonda/intihar riskinde kontrendikedir!'],
    monitoringLabs: ['AIMS skoru, depresyon/intihar izlemi, CYP2D6 inhibitörü kontrolü ve QTc risk değerlendirmesi.'],
    pregnancyLactation: 'Gebelik ve emzirme verisi sınırlıdır.',
    clinicalPearls: [
      'Döteryum (ağır hidrojen) atomları sayesinde tetrabenazine göre daha yavaş yıkılır ve daha düz bir kan düzeyi profili sunarak günde 2 (XR’de 1) dozla daha iyi tolere edilir.',
      'Türkiye’de ruhsatlı ticari erişimi bulunmadığından pratikte TD yönetiminde nedensel antipsikotiğin klozapin veya ketiapin/aripiprazole geçilmesi temel yaklaşım olmaya devam etmektedir.'
    ],
    formulationsTR: 'Türkiye’de standart ticari bulunurluğu yoktur; yurtdışı ilaç listesi ve TİTCK durumu kontrol edilmelidir.',
    regulatoryNotes: 'ABD FDA onaylı (Austedo); Türkiye/EMA erişim durumu farklıdır.',
    references: ['FDA DailyMed: Austedo', 'APA Schizophrenia Guideline (2020)', 'Fernandez HH et al. Neurology (ARM-TD)']
  },
  {
    id: 'modafinil',
    genericName: 'Modafinil',
    brandNamesTR: ['Modiodal', 'Modiwake', 'Sleepvigil'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    indications: ['Narkolepsi (1. basamak)', 'Vardiyalı Çalışma Uyku Bozukluğu ve CPAP’a rağmen süren Obstrüktif Uyku Apnesi gündüz uykululuğu (ülke onayına göre)', 'Bipolar Depresyon / MDB dirençli yorgunluk eklemesi (off-label)'],
    startingDose: '100 mg sabahları (bölünmüş veya tek doz; öğleden sonra alınırsa uykusuzluk yapar)',
    targetDose: '200 mg/gün (sabah)',
    maxDose: '400 mg/gün (>200 mg dozların ek faydası tutarlı değildir)',
    halfLife: '12–15 saat',
    metabolismEnzymes: ['CYP3A4 (substrat + ZAYIF/ORTA CYP3A4 İNDÜKLEYİCİSİ — DOĞUM KONTROL HAPLARINI ETKİSİZLEŞTİRİR! + CYP2C19 İNHİBİTÖRÜ!)'],
    receptorProfile: [
      { target: 'Zayıf Dopamin Taşıyıcı (DAT) İnhibitörü (+ Oreksin/Histamin/Noradrenalin uyanıklık ağ aktivasyonu)', affinity: 'Orta', clinicalEffect: 'Klasik amfetaminlere göre düşük kötüye kullanım profiliyle uyanıklık artışı' }
    ],
    commonSideEffects: ['Baş ağrısı (en sık)', 'İnsomni, anksiyete, çarpıntı', 'Mide bulantısı, iştah azalması', 'NADİR AMA ÖLÜMCÜL STEVENS-JOHNSON SENDROMU / TEN / DRESS (her yeni döküntüde DERHAL kesilir!)', 'KARDİYOVASKÜLER / PSİKİYATRİK (mani/psikoz tetiklenmesi)'],
    monitoringLabs: ['Herhangi bir cilt döküntüsü durumunda ACİL KESİLME uyarısı; TA/nabız; hormonal kontraseptif kullanan kadınlarda EK BARİYER YÖNTEMİ zorunluluğu!'],
    pregnancyLactation: 'Gebelik maruziyet kayıtlarında konjenital malformasyon (özellikle kardiyak anomali) riskinde artış sinyali nedeniyle GEBELİKTE KAÇINILIR ve ilacı kestikten sonra 2 ay daha ek doğum kontrolü önerilir!',
    clinicalPearls: [
      'Steroidal doğum kontrol haplarının (ve implant/vajinal halkanın) kan düzeyini CYP3A4 indüksiyonuyla düşürerek istenmeyen gebeliklere ve teratojenite maruziyetine yol açabilir!',
      'Türkiye’de Uyku Bozuklukları ve Narkolepsi endikasyonlarında SUT/rapor kurallarına göre reçetelenir; MDB’de rezidüel yorgunluk veya bipolar depresyon güçlendirmesinde off-label pozitif meta-analizler mevcuttur (maniye kayma riski izlenerek).'
    ],
    formulationsTR: 'Türkiye’de 100 mg ve 200 mg tabletler halinde ruhsatlıdır (geri ödeme SUT endikasyonları kontrol edilmelidir).',
    regulatoryNotes: 'Narkolepsi 1. sıra; depresyon rezidüel yorgunluğu, antipsikotik sedasyonu ve erişkin DEHB’de off-label kullanım (çocuk DEHB’de SJS riski nedeniyle FDA reddetmiştir!).',
    offLabelNotes: ['Tedaviye dirençli Bipolar / Unipolar depresyonda aşırı yorgunluk/hipersomni eklemesi', 'Klozapin/antipsikotik sedasyonuna bağlı gündüz uyuklaması (psikoz alevlenmesi izlenerek)'],
    references: ['FDA DailyMed: Provigil', 'EMA PRAC Modafinil Pregnancy & Skin Warning', 'TR KÜB: Modiodal']
  },
  {
    id: 'topiramate',
    genericName: 'Topiramat',
    brandNamesTR: ['Topamax', 'Xamate', 'Topiramate jenerikleri'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    indications: ['Epilepsi & Migren Profilaksisi (onaylı)', 'Alkol Kullanım Bozukluğu (APA 2. basamak / off-label)', 'Antipsikotik/Olanzapin/Klozapine Bağlı Kilo Artışı Yönetimi (off-label)', 'Tıkınırcasına Yeme Bozukluğu & Bulimiya (off-label)'],
    startingDose: '25 mg akşam (1 hafta; KOGNİTİF YAN ETKİLERİ ÖNLEMEK İÇİN ÇOK YAVAŞ ARTIŞ!)',
    targetDose: '100–200 mg/gün (bölünmüş dozlarda)',
    maxDose: '300–400 mg/gün (psikiyatride nadiren >200 mg çıkılır)',
    halfLife: '21 saat',
    metabolismEnzymes: ['Karaciğerde az metabolize olur (%70 böbrekten atılır); ≥200 mg/gün dozda CYP3A4 zayıf indüksiyonuyla ORAL KONTRASEPTİF etkinliğini azaltabilir'],
    receptorProfile: [
      { target: 'AMPA/Kainat Glutamat Antagonizması + GABA-A Potansiyalizasyonu + Voltaj Na+ Kanal Blokajı + Karbonik Anhidraz İnhibisyonu', affinity: 'Yüksek', clinicalEffect: 'İştah/aşerme baskılanması (alkol & tıkınırcasına yeme) ve nöronal stabilizasyon' }
    ],
    commonSideEffects: ['BİLİŞSEL YAVAŞLAMA VE KELİME BULMA GÜÇLÜĞÜ ("Dopamax" lakabı!)', 'Kilo kaybı, iştahsızlık ve tat değişikliği (gazlı içeceklerin tadının bozulması)', 'El/ayak parestezisi (karbonik anhidraz inhibisyonu)', 'BÖBREK TAŞI (nefrolitiazis — bol su içme şart) ve metabolik asidoz', 'AKUT DAR AÇILI GLOKOM VE MİYOPİ (ilk ayda ani göz ağrısı/bulanık görmede ACİL KESİLİR!)'],
    monitoringLabs: ['Serum bikarbonat (metabolik asidoz), bol hidrasyon/böbrek taşı öyküsü, ani görme değişikliği taraması, gebelik testi!'],
    pregnancyLactation: 'YARIK DUDAK / YARIK DAMAK ve SGA (düşük doğum ağırlığı) riskini belirgin artıran TERATOJENDİR (valproattan sonra yüksek riskli gruptadır; doğurganlık çağında zorunlu değilse kaçınılır!).',
    clinicalPearls: [
      'Bipolar bozuklukta AKUT MANİ TEDAVİSİNDE ETKİSİZ bulunmuştur — kesinlikle birinci sıra duygudurum dengeleyici yerine kullanılmamalıdır!',
      'Buna karşın alkol kullanım bozukluğunda (APA Kılavuzu tarafından naltrekson/akamprosat sonrası önerilir), tıkınırcasına yeme bozukluğunda ve olanzapin/klozapin kaynaklı şiddetli kilo alımını sınırlandırmada güçlü kanıtlara sahiptir.'
    ],
    formulationsTR: 'Türkiye’de 25 mg, 50 mg ve 100 mg film tablet formları ruhsatlıdır.',
    regulatoryNotes: 'Epilepsi ve migren onaylı; alkol kullanım bozukluğu, olanzapin kilo yönetimi ve TYB’de off-label.',
    offLabelNotes: ['Alkol Kullanım Bozukluğu (APA 2018 Önerilen İkinci Basamak)', 'Antipsikotik ilişkili kilo artışı / metabolik sendrom azaltımı', 'Tıkınırcasına Yeme Bozukluğu / Bulimiya'],
    references: ['FDA DailyMed: Topamax', 'APA Alcohol Use Disorder Guideline', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'gabapentin',
    genericName: 'Gabapentin',
    brandNamesTR: ['Neurontin', 'Gabaset', 'Gabateva', 'Nepentin'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    indications: ['Nöropatik ağrı ve fokal epilepsi (onaylı)', 'Alkol Kullanım Bozukluğu (özellikle hafif alkol yoksunluğu ve nüks önleme — APA 2. sıra off-label)', 'Huzursuz Bacak Sendromu (AASM 2024 1. sıra — off-label / enakarbil)', 'Sosyal Anksiyete (off-label; kanıt pregabaline göre daha sınırlı)'],
    startingDose: '100–300 mg gece veya 300 mg/gün',
    targetDose: '900–1800 mg/gün (günde 3 bölünmüş dozda — absorpsiyonu saturabldır!)',
    maxDose: '3600 mg/gün (böbrek yetmezliğinde CrCl’ye göre ciddi doz düşümü şart)',
    halfLife: '5–7 saat (CrCl düştükçe uzar)',
    metabolismEnzymes: ['Karaciğerde metabolize OLMAZ (neredeyse tamamen böbrekten değişmeden atılır — CYP etkileşimi yok!)'],
    receptorProfile: [
      { target: 'Voltaj Kapılı Ca2+ Kanalı α2δ Alt Ünitesi Modülatörü', affinity: 'Yüksek', clinicalEffect: 'Glutamat/noradrenalin salınımını azaltır, derin uyku (N3/yavaş dalga) mimarisini bozmaz aksine artırabilir' }
    ],
    commonSideEffects: ['Somnolans, baş dönmesi, ataksi', 'Periferik ödem ve kilo artışı', 'Opioidlerle birleştiğinde solunum depresyonu (FDA uyarısı)', 'Suistimal / kötüye kullanım potansiyeli'],
    monitoringLabs: ['CrCl / böbrek fonksiyonları, opioid/alkol eşzamanlı kullanımı ve antiasitlerle aralık (Maalox/alüminyum-magnezyum gabapentin emilimini %20 azaltır — 2 saat ara!).'],
    pregnancyLactation: 'Gebelikte teratojenite verisi valproat/karbamazepinden düşük olsa da preterm/düşük doğum ağırlığı sinyalleri nedeniyle yarar-risk değerlendirilir.',
    clinicalPearls: [
      'LAT1 bağırsak taşıyıcısı yüksek dozlarda doygunluğa ulaştığı için tek seferde 1200 mg yutulması yerine 3x400 mg bölünerek verilmesi biyoyararlanımı belirgin artırır.',
      'APA Alkol Kullanım Bozukluğu Kılavuzunda naltrekson/akamprosat alamayan veya eşlik eden uyku/kaygı sorunu olan alkol hastalarında ikinci sıra olarak önerilir.'
    ],
    formulationsTR: 'Türkiye’de kapsül ve tablet formları mevcuttur; kontrollü/özel reçete düzenlemeleri TİTCK üzerinden takip edilmelidir.',
    regulatoryNotes: 'Epilepsi ve nöropatik ağrı onaylı; psikiyatride alkol kullanım bozukluğu, akatizi, BZD kesilme desteği ve HBS için off-label kullanılır.',
    offLabelNotes: ['Alkol Kullanım Bozukluğu ve hafif yoksunluk (APA 2018)', 'Huzursuz Bacak Sendromu (AASM 2024)', 'Anksiyete & sıcak basması'],
    references: ['APA Alcohol Use Disorder Guideline', 'AASM RLS Guideline (2024)', 'TR KÜB: Neurontin']
  },
  {
    id: 'prazosin',
    genericName: 'Prazosin',
    brandNamesTR: ['Minipress (DİKKAT: Türkiye piyasasında aktif ticari preparatı bulunmayabilir / temin güçlüğü — TİTCK kontrol edilmelidir)'],
    drugClass: 'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan',
    indications: ['Hipertansiyon (onaylı)', 'TSSB İlişkili Kabuslar (VA/DoD 2023: yalnızca kabuslar için "Weak For"; genel/global TSSB belirtileri için önerilmez — off-label)'],
    startingDose: '1 mg YATMADAN HEMEN ÖNCE ("İlk Doz Senkopu" riskini önlemek için yatağın kenarında alınıp hemen yatılmalıdır!)',
    targetDose: '2–10 mg/gün (kabuslarda akşam/bölünmüş; erkek savaş gazilerinde daha yüksek dozlar çalışılmıştır)',
    maxDose: '15–20 mg/gün',
    halfLife: '2–3 saat',
    metabolismEnzymes: ['Karaciğerde yoğun metabolizma'],
    receptorProfile: [
      { target: 'Santral & Periferik Alfa-1 Adrenerjik Reseptör Seçici Antagonisti', affinity: 'Son Derece Yüksek', clinicalEffect: 'KBB’yi geçerek locus coeruleus kaynaklı gece noradrenerjik taşkınlığını ve REM bozucu travmatik kabusları baskılar' }
    ],
    commonSideEffects: ['İLK DOZ ORTOSTATİK HİPOTANSİYON VE SENKOP (en kritik risk!)', 'Baş dönmesi, çarpıntı', 'Nazal konjesyon', 'Çok nadir priapizm'],
    monitoringLabs: ['Her doz artışında yatarak-ayakta kan basıncı (ortostatik TA); PDE-5 inhibitörleriyle (sildenafil/tadalafil) birlikte ciddi hipotansiyon riski!'],
    pregnancyLactation: 'Gebelik ve emzirmede kabus tedavisi için güvenlilik verisi yetersizdir.',
    clinicalPearls: [
      'VA/DoD 2023 TSSB Kılavuzu kritik ayrımı: Prazosin YALNIZCA TSSB ilişkili kabuslar için zayıf/koşullu öneri ("Weak For") alır; buna karşılık genel/global TSSB semptomları için monoterapi veya güçlendirme olarak KULLANILMAMASI önerilir ("Suggests Against" — büyük VA PACT RKÇ [Raskind et al. NEJM 2018] dahil kanıtlara dayanarak).',
      'TÜRKİYE ERİŞİM NOTU: Türkiye piyasasında prazosin bulunmadığı dönemlerde hekimler kanıta dayalı travma odaklı psikoterapiyi ve kabuslarda IRT (İmgeleme Prova Terapisi) yaklaşımını önceliklendirir; alternatif alfa-blokörler (ör. doksazosin) KBB geçişi ve sınırlı veri nedeniyle dikkatle değerlendirilmelidir.'
    ],
    formulationsTR: 'Türkiye piyasasında standart eczane erişimi sınırlı/yoktur; reçetelemeden önce TİTCK ithalat/stok durumu teyit edilmelidir.',
    regulatoryNotes: 'TSSB ilişkili kabuslar için dünya genelinde off-label statüdedir; genel TSSB belirtileri için kılavuzlar önermemektedir.',
    offLabelNotes: ['TSSB ilişkili kabuslar (VA/DoD 2023: yalnızca kabuslara yönelik "Weak For"; genel TSSB belirtileri için "Suggests Against")'],
    references: ['VA/DoD Clinical Practice Guideline for PTSD (2023)', 'Raskind MA et al. NEJM (2018)', 'AASM Nightmare Disorder Position Paper', 'FDA DailyMed: Minipress']
  }
];
