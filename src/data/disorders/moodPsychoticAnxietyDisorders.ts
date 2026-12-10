import { Disorder } from '../../types';

export const MOOD_PSYCHOTIC_ANXIETY_OCD_DISORDERS: Disorder[] = [
  {
    id: 'cyclothymia',
    name: 'Siklotimik Bozukluk (Siklotimi)',
    category: 'Duygudurum Bozuklukları',
    dsmCode: '301.13 (F34.0)',
    icd11Code: '6A62',
    summary: 'En az 2 yıl boyunca (çocuk/ergende 1 yıl) tam hipomani ve majör depresyon eşiklerini karşılamayan, ancak çok sayıda hipomanik ve depresif belirti dönemleriyle seyreden kronik dalgalı duygudurum bozukluğu.',
    coreCriteria: [
      'En az 2 yıl (çocuk ve ergenlerde en az 1 yıl) boyunca çok sayıda hipomanik belirti dönemi ile çok sayıda depresif belirti döneminin bulunması.',
      'Bu 2 yıllık süre içinde semptomların en az yarısında mevcut olması ve kişinin semptomsuz kaldığı en uzun dönemin ardışık 2 ayı geçmemesi.',
      'Majör depresif, manik veya hipomanik epizod tanı ölçütlerinin hiçbir zaman tam karşılanmamış olması.',
      'Klinik açıdan belirgin işlevsellik kaybı veya öznel sıkıntı oluşturması.'
    ],
    durationRequired: 'Erişkinlerde ≥2 yıl (semptomsuz aralık ≤2 ay); çocuk/ergende ≥1 yıl.',
    exclusions: [
      'Şizoaffektif bozukluk, şizofreni, sanrılı bozukluk gibi psikotik bozukluklar',
      'Hipotiroidi/hipertiroidi, Cushing, stimülan/madde etkisi veya steroid kullanımı',
      'Tam epizod öyküsü varsa Bipolar I veya Bipolar II tanısı konulur.'
    ],
    subtypesOrSpecifiers: ['Anksiyete özellikleri eşlik eden'],
    differentialDiagnosis: [
      { condition: 'Bipolar II Bozukluk', distinguishingFeatures: 'Tam kriterleri karşılayan ≥4 gün hipomani ve ≥2 hafta majör depresif epizod öyküsü vardır.' },
      { condition: 'Borderline Kişilik Bozukluğu', distinguishingFeatures: 'Duygudurum oynamaları genellikle kişilerarası reddedilme/terk edilme tetikleyicilerine saniyeler-saatler içinde tepki verir.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Siklotimiye özgü geniş RKÇ kanıtları sınırlı olduğundan farmakoterapi önerileri (lityum, lamotrijin, valproat — doğurganlık/üreme kısıtlılıkları gözetilerek — veya düşük doz ketiapin) CANMAT/ISBD ve BAP Bipolar I/II kılavuzlarından EKSTRAPOLE edilmektedir; duygudurum düzenleyicilerle "düşük başla, yavaş çık" ilkesi uygulanır ve antidepresan monoterapisinden hipomanik kayma/hızlı döngü riskiyle kaçınılır.', levelOfEvidence: 'Bipolar Kılavuzlarından Ekstrapolasyon & Uzman Konsensüsü (CANMAT/ISBD, BAP)' },
      { category: 'Psikoterapi', recommendation: 'Doğrudan siklotimide en güçlü kontrollü klinik çalışma (RKÇ) kanıtı psikoterapilere aittir: Fava ve ark.’nın ardışık BDT + İyi Oluş Terapisi (Well-Being Therapy — WBT) protokolü, psikoeğitim ve Kişilerarası ve Sosyal Ritim Terapisi (IPSRT).', levelOfEvidence: 'Kontrollü Klinik Çalışma (Fava et al. RCT) / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Siklotimi hastalarının yaklaşık %15–50’sinde izlemde tam Bipolar I veya Bipolar II epizodları gelişebilir; uzunlamasına izlem şarttır.',
      'Hastalar genellikle yalnızca depresif ya da huzursuz dönemlerde başvurur; hipomanik yükselmeleri "üretken karakter" sanabilir ve yüksek ilaç dozlarına aşırı duyarlılık gösterebilirler.'
    ],
    dsm5TrNotes: 'DSM-5-TR Bipolar ve İlişkili Bozukluklar bölümünde tanımlanır.',
    icd11Notes: 'ICD-11 (6A62) eşikaltı hipomanik ve depresif belirti kümelerinin süregen döngüsünü vurgular.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (2024)', 'Fava GA et al. Psychother Psychosom (2011)', 'CANMAT/ISBD & BAP Bipolar Guidelines']
  },
  {
    id: 'pmdd',
    name: 'Adet Öncesi Disforik Bozukluk (PMDB)',
    category: 'Duygudurum Bozuklukları',
    dsmCode: '625.4 (N94.3)',
    icd11Code: 'GA34.41',
    summary: 'Menstrüel döngünün geç luteal fazında başlayıp kanamanın başlamasından birkaç gün sonra hızla düzelen, belirgin emosyonel labilite, irritabilite ve işlevsellik kaybı yaratan ağır premenstrüel duygudurum bozukluğu.',
    coreCriteria: [
      'Menstrüel döngülerin çoğunda, adet başlangıcından önceki son hafta içinde en az 5 belirtinin ortaya çıkması; adet başladıktan sonraki birkaç gün içinde gerilemesi ve adet sonrası haftada minimal/yok düzeyde olması.',
      'Çekirdek belirtilerden en az 1’i: belirgin emosyonel labilite, belirgin sinirlilik/öfke, belirgin çökkünlük/umutsuzluk veya belirgin anksiyete/gerginlik.',
      'Ek belirtiler: ilgi kaybı, odaklanma güçlüğü, letarji, iştah/aşerme değişimi, hipersomni/insomni, bunalmışlık hissi, meme hassasiyeti/ödem.',
      'Tanı prospektif en az 2 semptomatik döngü boyunca günlük belirti takibi ile doğrulanmalıdır.'
    ],
    durationRequired: 'Geçen yılki döngülerin çoğunda luteal fazda yineleyen seyir + en az 2 prospektif döngü günlüğü.',
    exclusions: [
      'Altta yatan Majör Depresyon, Panik Bozukluk veya Kişilik Bozukluğunun yalnızca premenstrüel alevlenmesi (foliküler fazda tamamen düzelmemesi)',
      'Tiroid bozuklukları, anemi veya endometriozis kaynaklı izole fiziksel ağrı'
    ],
    differentialDiagnosis: [
      { condition: 'Premenstrüel Sendrom (PMS)', distinguishingFeatures: 'PMS daha yaygındır ve 5 semptom veya belirgin affektif işlev kaybı şartını gerektirmez.' },
      { condition: 'Premenstrüel Alevlenen Depresyon (PME)', distinguishingFeatures: 'Semptomlar foliküler fazda sıfırlanmaz; tüm ay boyunca sürer.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'ACOG Clinical Practice Guideline No. 7 (Aralık 2023) orta-yüksek kanıt kesinliğiyle SSRI tedavisini (fluoksetin, sertralin, paroksetin — FDA onaylı; ayrıca sitalopram/essitalopram çalışma verisi) hem sürekli hem de yalnızca luteal faz (beklenen adetten ~14 gün önce başlayıp adetle kesilen aralıklı dozlama) olarak GÜÇLÜ ÖNERİ ile 1. basamakta önerir. Kontrasepsiyon veya fiziksel/duygudurum ovülasyon baskılanması isteyenlerde drospirenon içeren kombine oral kontraseptifler (drospirenon/etinilestradiol — FDA PMDD onaylı) etkilidir.', levelOfEvidence: 'Güçlü Öneri / Orta Kanıt Kesinliği (ACOG CPG No. 7, 2023 / RCOG / FDA)' },
      { category: 'Psikoterapi', recommendation: 'BDT, prospektif semptom günlüğü, düzenli aerobik egzersiz ve stres düzenleme yaklaşımları multimodal bakımda önerilir; şiddetli dirençli olgularda GnRH agonistleri uzman 2. basamak olarak değerlendirilir.', levelOfEvidence: 'Klinik Çalışmalar / ACOG CPG No. 7 (2023)' }
    ],
    clinicalPearls: [
      'PMDB hormon düzeylerindeki mutlak bir eksiklikten değil, östrojen ve progesteron dalgalanmalarına (özellikle allopregnanolon-GABA-A duyarlılığına) santral sinir sisteminin aşırı yanıtından kaynaklanır.',
      'Sadece retrospektif hatırlamaya dayalı tanı yüksek yanlış pozitiflik taşır; iki aylık prospektif günlük takibi tanısal standart yöntemdir (ACOG CPG No. 7).'
    ],
    dsm5TrNotes: 'DSM-5-TR’de Depresif Bozukluklar ana başlığı altında yer alır.',
    icd11Notes: 'ICD-11 üreme sistemi hastalıkları (GA34.41) ve depresif belirtilerle çapraz referanslıdır.',
    references: ['APA DSM-5-TR (2022)', 'ACOG Clinical Practice Guideline No. 7: Management of Premenstrual Disorders (Obstet Gynecol, Dec 2023)', 'RCOG Green-top Guideline No. 48']
  },
  {
    id: 'brief_psychotic',
    name: 'Kısa Psikotik Bozukluk',
    category: 'Psikotik Bozukluklar',
    dsmCode: '298.8 (F23)',
    icd11Code: '6A23 (Akut ve Geçici Psikotik Bozukluk)',
    summary: 'En az 1 gün süren ancak 1 aydan kısa sürede tam premorbid işlevselliğe dönüşle sonlanan ani başlangıçlı psikotik tablo.',
    coreCriteria: [
      'Şu belirtilerden en az 1’inin (ve ilk 3’ünden en az biri olmak üzere) bulunması: sanrılar, varsanılar, dezorganize konuşma veya ileri derecede dezorganize/katatonik davranış.',
      'Bozukluk döneminin süresi en az 1 gün olup 1 aydan kısadır.',
      'Sonunda hastalık öncesi işlevsellik düzeyine tam dönüş sağlanır.'
    ],
    durationRequired: '≥1 gün ve <1 ay (tam iyileşme şarttır).',
    exclusions: [
      'Madde/ilaç veya genel tıbbi durum (otoimmün ensefalit, deliryum, SLE, epilepsi) kaynaklı psikoz',
      'Psikotik özellikli majör depresyon veya mani',
      '1 ayı aşarsa Şizofreniform Bozukluk olarak yeniden sınıflandırılır.'
    ],
    subtypesOrSpecifiers: ['Belirgin stresörle birlikte', 'Belirgin stresör olmaksızın', 'Postpartum başlangıçlı (doğum sonrası 4 hafta içinde)'],
    differentialDiagnosis: [
      { condition: 'Şizofreniform Bozukluk', distinguishingFeatures: 'Süre 1 ay ile 6 ay arasındadır.' },
      { condition: 'Deliryum / Ensefalit', distinguishingFeatures: 'Dikkat ve bilinç düzeyinde dalgalanma, otonomik dengesizlik ve nörolojik bulgular eşlik eder.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Düşük-orta doz atipik antipsikotikler (risperidon, olanzapin, aripiprazol, ketiapin) ve akut ajitasyon varsa kısa süreli benzodiazepin desteği; organik dışlama (tam kan, metabolik panel, idrar toksikolojisi, gerekirse beyin görüntüleme) zorunludur.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi / APA / Maudsley' },
      { category: 'Psikoterapi', recommendation: 'Kriz sonrası psikoeğitim, aile bilgilendirmesi ve nüks erken uyarı planı.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Başlangıç ani ("thunderclap" gibi) olduğunda ve yoğun stresör eşlik ettiğinde kısa dönem prognoz görece iyidir, ancak hastalar intihar riski açısından yakından izlenmelidir.',
      'Postpartum başlangıçlı kısa psikotik tablolarda infanticide/kendine zarar riski yönünden acil yatış ve değerlendirme şarttır.'
    ],
    dsm5TrNotes: 'Eğer belirtiler 1 ayı aşarsa geçici olarak "Şizofreniform" tanısına geçilir.',
    icd11Notes: 'ICD-11 "Akut ve Geçici Psikotik Bozukluk (6A23)" kapsamında semptomların hızla değişkenliğini (polimorfizm) vurgular ve 3 aya kadar süre tanıyabilir.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (2024)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'schizophreniform',
    name: 'Şizofreniform Bozukluk',
    category: 'Psikotik Bozukluklar',
    dsmCode: '295.40 (F20.81)',
    icd11Code: '6A20 (Şizofreni spektrumu içinde süreye göre ayrışır)',
    summary: 'Semptom profili şizofreni ile aynı olan, ancak prodromal, aktif ve rezidüel evrelerin toplam süresi en az 1 ay olup 6 aydan kısa süren psikotik bozukluk.',
    coreCriteria: [
      '1 aylık dönem boyunca şizofreninin en az 2 A-kriteri semptomu (en az 1’i sanrı, varsanı veya dezorganize konuşma olmalı).',
      'Bozukluğun toplam süresi en az 1 ay, ancak 6 aydan kısadır.',
      'İşlevsellikte düşüş tanının konması için zorunlu kriter değildir (ortaya çıkabilse de).'
    ],
    durationRequired: '≥1 ay ve <6 ay.',
    exclusions: [
      'Şizoaffektif bozukluk, psikotik duygudurum bozukluğu ve madde/tıbbi duruma bağlı psikoz',
      'Toplam süre 6 ayı aşarsa tanı Şizofreni olarak güncellenir.'
    ],
    subtypesOrSpecifiers: ['İyi prognostik özelliklerle (ilk 4 hafta içinde ani başlangıç, konfüzyon, iyi premorbid işlevsellik, künt/yüzeyel duygulanım olmaması)', 'İyi prognostik özellikler olmaksızın'],
    differentialDiagnosis: [
      { condition: 'Kısa Psikotik Bozukluk', distinguishingFeatures: 'Süre 1 aydan kısadır.' },
      { condition: 'Şizofreni', distinguishingFeatures: 'Toplam bozukluk süresi ≥6 ay ve en az 1 aylık aktif evre gerektirir.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'İlk epizod psikoz protokolü: Düşük başlangıç dozu ve yavaş titrasyonla 2. kuşak antipsikotikler (aripiprazol, risperidon, olanzapin, paliperidon, ketiapin). İlk atakta hastalar yan etkilere (EPS, akatizi, kilo artışı) daha duyarlıdır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (APA / NICE / Port)' },
      { category: 'Psikoterapi', recommendation: 'Erken Psikoz Müdahale Ekipleri (EPİ): BDT-p, aile psikoeğitimi ve mesleki/eğitim rehabilitasyonu.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Tanı 6. ay dolmadan konulduğunda "geçici (provisional)" ibaresiyle kaydedilir; hastaların önemli bir bölümü uzun izlemde şizofreni veya şizoaffektif bozukluğa evrilebilir.',
      'Antipsikotik yanıtı sağlandıktan sonra en az 1–2 yıl sürdürüm tedavisi planlanması relapsı anlamlı azaltır.'
    ],
    dsm5TrNotes: 'DSM-5-TR’de şizofreni ile aynı semptom ölçütlerini paylaşır, temel ayrım 1–6 ay süre penceresidir.',
    icd11Notes: 'ICD-11 bağımsız "Şizofreniform" kategorisini kaldırmıştır; ≥1 ay süren belirtiler Şizofreni (6A20) veya Akut/Geçici Psikotik Bozukluk (6A23) içinde kodlanır.',
    references: ['APA DSM-5-TR (2022)', 'APA Schizophrenia Guideline (2020)', 'NICE CG178']
  },
  {
    id: 'substance_psychosis',
    name: 'Madde / İlaç İlişkili Psikotik Bozukluk',
    category: 'Psikotik Bozukluklar',
    dsmCode: '292.9 / 291.9 (F1x.5)',
    icd11Code: '6C4x.6',
    summary: 'Bir maddenin (kannabis, metamfetamin, kokain, halüsinojen, alkol) veya ilacın (kortikosteroidler, L-dopa, stimülanlar) zehirlenmesi ya da yoksunluğu sırasında veya kısa süre sonrasında ortaya çıkan sanrı veya varsanılar.',
    coreCriteria: [
      'Sanrı ve/veya varsanıların belirgin olması.',
      'Semptomların madde/ilaç entoksikasyonu ya da yoksunluğu sırasında veya maruziyetten kısa süre sonra başlaması ve söz konusu ajanın bu psikozu üretebilmesi.',
      'Belirtiler madde kullanımı kesildikten sonra uzamış bir süre (örn. yaklaşık 1 aydan uzun) kalıcı ise bağımsız bir psikotik bozukluk (şizofreni vb.) yönünden yeniden değerlendirilir.'
    ],
    durationRequired: 'Madde etkisine zamansal bağlılık; yoksunluk/temizlenme sonrası genellikle günler–haftalar içinde gerilemesi beklenir.',
    exclusions: [
      'Yalnızca deliryum seyri sırasında görülen varsanılar (deliryum ayrı kodlanır)',
      'Madde kullanımından önce zaten var olan primer psikotik bozukluk'
    ],
    differentialDiagnosis: [
      { condition: 'Maddeyle Tetiklenen Primer Şizofreni', distinguishingFeatures: 'Madde kesilmesinden haftalar sonra dahi tam psikoz sürüyorsa primer bozukluk olasılığı yükselir.' },
      { condition: 'Antikolinerjik / Serotonerjik Deliryum', distinguishingFeatures: 'Yönelim bozukluğu, midriyazis, taşikardi ve ateş/bilinç dalgalanması eşlik eder.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Güvenli ortam sağlama, toksikoloji ve vital stabilizasyon; ajitasyon/psikozda kısa süreli benzodiazepin (lorazepam/diazepam) ve/veya atipik antipsikotikler (olanzapin, risperidon).', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (Maudsley / APA)' },
      { category: 'Psikoterapi', recommendation: 'Psikoz yatıştıktan sonra motivasyonel görüşme ve nüks önleme (madde kullanım bozukluğu tedavisi).', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Yüksek THC içerikli kannabis ve sentetik kannabinoid ("bonzai"), ayrıca metamfetamin kaynaklı psikotik epizodların önemli bir kısmı sonraki yıllarda şizofreni spektrumuna dönüşebilir.',
      'Alkol yoksunluğunda görülen izole canlı işitsel halüsinasyonlar (alkolik halüsinozis), bilinç berraklığı korunmasıyla deliryum tremens’ten ayrılır.'
    ],
    dsm5TrNotes: 'DSM-5-TR ilgili madde sınıfına göre alt kodlama gerektirir (entoksikasyon vs. yoksunluk başlangıçlı).',
    icd11Notes: 'ICD-11 (6C4x.6) hangi psikoaktif maddeye bağlı olduğunu etken bazında ayrıntılı kodlar.',
    references: ['APA DSM-5-TR (2022)', 'WHO ICD-11 CDDR (2024)', 'Starzer et al. AJP (2018)']
  },
  {
    id: 'specific_phobia',
    name: 'Özgül Fobi',
    category: 'Anksiyete Bozuklukları',
    dsmCode: '300.29 (F40.2xx)',
    icd11Code: '6B03',
    summary: 'Belirli bir nesneye veya duruma (yükseklik, uçak, kan/iğne, hayvan, kapalı alan) karşı orantısız, ani ve ısrarcı korku ya da aktif kaçınma davranışı.',
    coreCriteria: [
      'Özgül bir nesne veya durumla karşılaşıldığında neredeyse her zaman ani korku veya kaygı tepkisi ortaya çıkması.',
      'Nesne/durumdan aktif biçimde kaçınılması ya da yoğun korkuyla katlanılması.',
      'Korkunun gerçek tehlikeyle ve sosyokültürel bağlamla orantısız olması.',
      'Belirtilerin en az 6 ay sürmesi ve işlevselliği bozması.'
    ],
    durationRequired: 'Genellikle ≥6 ay.',
    exclusions: [
      'Agorafobi, sosyal anksiyete bozukluğu, OKB veya TSSB ile daha iyi açıklanan kaçınmalar'
    ],
    subtypesOrSpecifiers: ['Hayvan', 'Doğal çevre (yükseklik, fırtına, su)', 'Kan-iğne-yaralanma (vazovagal bayılma eşlik edebilir)', 'Durumsal (uçak, asansör, kapalı alan)', 'Diğer'],
    differentialDiagnosis: [
      { condition: 'Agorafobi', distinguishingFeatures: 'Korku tek bir uyarandan ziyade "kaçmanın veya yardım almanın zor olduğu" kalabalık/açık/ulaşım durumlarına yöneliktir.' },
      { condition: 'Panik Bozukluk', distinguishingFeatures: 'Beklenmedik yineleyici panik ataklar ve atak geçirme korkusu ön plandadır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Maruz Bırakma Terapisi (In vivo Exposure / Sistematik Duyarsızlaştırma / VR maruziyet) kılavuzlarda önerilen birinci sıra tedavidir.', levelOfEvidence: 'APA / NICE / TPD Birinci Sıra Öneri' },
      { category: 'Farmakoterapi', recommendation: 'İlaçlar birinci basamak değildir; yalnızca nadiren karşılaşılan (örn. uçuş) durumlarda kısa süreli seçilmiş vakalarda değerlendirilebilir, ancak uzun süreli BZD kullanımı maruziyet öğrenmesini bozar.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Kan-iğne-yaralanma fobisi diğer tüm fobilerden farklı olarak sempatik artışın hemen ardından parasempatik vazovagal bradikardi/hipotansiyon ve bayılma (senkop) gösterebilir.',
      'Bayılma riski olan kan fobilerinde "uygulamalı kas germe (applied tension)" tekniği tansiyonu koruyarak maruziyeti mümkün kılar.'
    ],
    dsm5TrNotes: 'Kan-iğne-yaralanma tipi belirtilmelidir.',
    icd11Notes: 'ICD-11 (6B03) klinik yarar odaklı olarak alt tipleri ayrı kodlamak yerine ortak tanı ölçütü kullanır.',
    references: ['APA DSM-5-TR (2022)', 'Öst LG / Applied Tension Protocol', 'BAP Anxiety Guideline (Baldwin et al.)']
  },
  {
    id: 'separation_anxiety',
    name: 'Ayrılma Anksiyetesi Bozukluğu',
    category: 'Anksiyete Bozuklukları',
    dsmCode: '309.21 (F93.0)',
    icd11Code: '6B05',
    summary: 'Bağlanma figürlerinden (ebeveyn, eş, çocuk) ayrılmayla ilgili gelişimsel olarak uygunsuz, aşırı korku ve kaygı durumu; çocuklarda olduğu kadar erişkinlerde de tanı alabilir.',
    coreCriteria: [
      'Bağlanma figürlerinden ayrılma beklendiğinde ya da yaşandığında tekrarlayan aşırı sıkıntı.',
      'Bağlanma figürlerini kaybetme veya başlarına kaza/hastalık geleceği yönünde sürekli endişe.',
      'Ayrılma korkusu nedeniyle okul/iş reddi, yalnız kalmaktan veya evden uzakta uyumaktan kaçınma.',
      'Ayrılma temalı kabuslar ve ayrılık öncesinde tekrarlayan bedensel yakınmalar (karın/baş ağrısı, bulantı).'
    ],
    durationRequired: 'Çocuk ve ergenlerde ≥4 hafta; erişkinlerde tipik olarak ≥6 ay.',
    exclusions: [
      'Otizm spektrumunda değişim direnci, psikozda sanrısal korkular veya yaygın anksiyetenin diğer alanları'
    ],
    differentialDiagnosis: [
      { condition: 'Agorafobi', distinguishingFeatures: 'Korku bir bağlanma kişisinden ayrılmaktan çok panik anında yardımsız kalma kaygısıdır.' },
      { condition: 'Bağımlı Kişilik Bozukluğu', distinguishingFeatures: 'Karar alma ve bakım konusunda yaygın bağımlılık mevcuttur; ayrılma figürüne yönelik akut felaket anksiyetesi ana tablo değildir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Ebeveyn/aile katılımlı Bilişsel Davranışçı Terapi (kademeli ayrılma maruziyeti, güvenlik davranışlarının azaltılması).', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AACAP / NICE)' },
      { category: 'Farmakoterapi', recommendation: 'Orta-şiddetli veya terapiye yetersiz yanıtlı olgularda SSRI’lar (sertralin, fluoksetin) eklenebilir.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'DSM-5 ve DSM-5-TR ile 18 yaş öncesi başlangıç şartı kaldırılmıştır; erişkinlikte yeni başlangıçlı olgular artık tanınmaktadır.',
      'Erişkin hastalarda yoğun kontrol arama (eşini günde onlarca kez arama, yalnız seyahat edememe) panik bozuklukla karışabilir.'
    ],
    dsm5TrNotes: 'Yaşam boyu tanı kriterleri yetişkin ayrılma temalarını da kapsayacak şekilde genişletilmiştir.',
    icd11Notes: 'ICD-11 (6B05) Anksiyete Bozuklukları altında yetişkin ve çocukları tek başlıkta değerlendirir.',
    references: ['APA DSM-5-TR (2022)', 'AACAP Anxiety Clinical Practice Guideline (2020)', 'WHO ICD-11 CDDR']
  },
  {
    id: 'selective_mutism',
    name: 'Selektif Mutizm (Seçici Konuşmazlık)',
    category: 'Anksiyete Bozuklukları',
    dsmCode: '313.23 (F94.0)',
    icd11Code: '6B06',
    summary: 'Konuşma beklentisi olan belirli sosyal ortamlarda (örn. okul) konuşma becerisi ve anlama kapasitesi normal olmasına karşın kişinin tutarlı biçimde konuşamaması.',
    coreCriteria: [
      'Konuşmasının beklendiği özgül sosyal durumlarda (örn. okul, yabancı yetişkinler) tutarlı konuşamama; oysa evde/yakın aile yanında akıcı konuşur.',
      'Eğitim/mesleki başarıyı veya sosyal iletişimi bozması.',
      'Sürenin en az 1 ay olması (okula başlamanın ilk ayı hariç).',
      'Konuşulan dili bilmemekten veya kekemelik/iletişim bozukluğundan kaynaklanmaması.'
    ],
    durationRequired: '≥1 ay (okulun ilk ayı dahil edilmez).',
    exclusions: [
      'Otizm spektrum bozukluğu, şizofreni veya dil gelişim bozukluğu'
    ],
    differentialDiagnosis: [
      { condition: 'Otizm Spektrum Bozukluğu', distinguishingFeatures: 'Tüm ortamlarda (ev dahil) karşılıklı sosyal iletişim ve pragmatiklik kısıtlılıkları mevcuttur.' },
      { condition: 'Sosyal Anksiyete Bozukluğu', distinguishingFeatures: 'Selektif mutizm olgularının çok büyük kısmına sosyal kaygı eşlik eder; konuşmama davranışı yüksek kaygıya bağlı donma yanıtıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Okul-aile işbirliğiyle davranışsal müdahaleler: stimulus fading (uyaran silikleştirme), şekillendirme (shaping) ve kaygı odaklı BDT.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Davranışsal terapiye yanıt vermeyen şiddetli ve dirençli olgularda SSRI (özellikle fluoksetin/sertralin; pediatrik yaş grubunda yakın monitorizasyonla) yararlı olabilir.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Çocuğu konuşmaya zorlamak veya cezalandırmak kaygıyı katlayarak konuşmazlığı pekiştirir.',
      'Erken okul öncesi dönemde tanı konup okul içi aşamalı konuşma basamakları kurulduğunda yanıt oranı belirgin artar.'
    ],
    dsm5TrNotes: 'Anksiyete Bozuklukları kategorisi içinde sınıflandırılır.',
    icd11Notes: 'ICD-11 (6B06) Anksiyete veya Korku ile İlişkili Bozukluklar altında yer alır.',
    references: ['APA DSM-5-TR (2022)', 'AACAP Anxiety Disorders Guideline', 'Oerbeck et al. Eur Child Adolesc Psychiatry']
  },
  {
    id: 'trichotillomania',
    name: 'Trikotillomani (Saç Yolma Bozukluğu)',
    category: 'Obsesif-Kompulsif ve İlişkili Bozukluklar',
    dsmCode: '312.39 (F63.3)',
    icd11Code: '6B25.0',
    summary: 'Saç veya vücut kıllarını (kaş, kirpik, sakal vb.) yineleyici biçimde yolma ve buna bağlı gözle görülür kıl kaybı ile azaltma girişimlerinin başarısız kalması.',
    coreCriteria: [
      'Belirgin saç/kıl kaybına yol açacak şekilde yineleyici yolma.',
      'Yolma davranışını azaltmaya veya durdurmaya yönelik tekrarlayan başarısız girişimler.',
      'Belirgin sıkıntı veya sosyal/mesleki işlevsellik kaybı.',
      'Başka bir tıbbi duruma (dermatolojik mantar, alopesi areata) ya da başka bir ruhsal bozukluğa (BDD görünümü düzeltme amacıyla) atfedilememesi.'
    ],
    durationRequired: 'Yineleyici kronik/dalgalı seyir (sabit ay eşiği aranmaz).',
    exclusions: [
      'Dermatolojik alopesi hastalıkları',
      'Beden dismorfik bozukluğunda simetri/kusur düzeltme amaçlı kıl alma'
    ],
    differentialDiagnosis: [
      { condition: 'OKB', distinguishingFeatures: 'Yolma davranışı tipik obsesif düşünce/kirlilik ritüellerinden çok otomatik veya gerginlik azaltıcı duygusal düzenlemeyle bağlantılıdır.' },
      { condition: 'Alopesi Areata', distinguishingFeatures: 'Keskin sınırlı ünlem işareti kılları ve yama tarzı dökülme görülür; aktif koparma/yutma (trikobezoar riski!) öyküsü yoktur.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Alışkanlığı Tersine Çevirme Eğitimi (Habit Reversal Training — HRT) ve Kapsamlı Davranışsal Model (ComB) tüm kılavuzlarda 1. sıradır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Kesin onaylı monoterapi bulunmamakla birlikte, N-asetilsistein (NAC, 1200–2400 mg/gün; yetişkin çalışmalarında etkinlik sinyali) veya eşlik eden depresyon/anksiyete varsa SSRI/olanzapin/klomipramin (off-label) değerlendirilebilir.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi (Off-label)' }
    ],
    clinicalPearls: [
      'Yolunan saçların ağızda çiğnenmesi veya yutulması (trikofaji), mide-bağırsak tıkanıklığına yol açabilen hayati "trikobezoar" (Rapunzel sendromu) açısından mutlaka sorgulanmalıdır!',
      '"Otomatik yolma" (TV izlerken/okurken farkında olmadan) ve "odaklanmış yolma" (stresle başa çıkmak için bilinçli) alt örüntüleri terapi planını belirler.'
    ],
    dsm5TrNotes: 'OKB ve İlişkili Bozukluklar bölümünde "vücut odaklı yineleyici davranışlar (BFRB)" eksenindedir.',
    icd11Notes: 'ICD-11 (6B25.0) Beden Odaklı Yineleyici Davranış Bozuklukları altında kodlanır.',
    references: ['APA DSM-5-TR (2022)', 'Grant JE et al. Arch Gen Psychiatry (NAC Trial)', 'TLC Foundation Clinical Guidelines']
  },
  {
    id: 'excoriation',
    name: 'Ekskoriyasyon (Deri Yolma) Bozukluğu',
    category: 'Obsesif-Kompulsif ve İlişkili Bozukluklar',
    dsmCode: '698.4 (L98.1)',
    icd11Code: '6B25.1',
    summary: 'Cilt lezyonlarına (yara, kabuk, enfeksiyon, skar) yol açacak düzeyde yineleyici deri yolma ve azaltma çabalarına rağmen sürdürülmesi.',
    coreCriteria: [
      'Deri lezyonlarıyla sonuçlanan yineleyici deri yolma davranışı.',
      'Davranışı durdurmaya veya azaltmaya yönelik tekrarlayıcı girişimler.',
      'Belirgin klinik sıkıntı veya toplumsal/mesleki işlev kaybı.',
      'Madde (kokain, metamfetamin formikasyonu), dermatolojik (uyuz, egzama) veya başka ruhsal bozukluğa (sanrısal parazitoz, BDD) bağlı olmaması.'
    ],
    durationRequired: 'Yineleyici klinik tablo.',
    exclusions: [
      'Stimülan kaynaklı kaşıntı/parazit sanrısı',
      'Kasıtlı kendine zarar verme (NSSI) — burada amaç acı/ceza değil kaşıma, pürüz giderme veya gerilim boşaltmadır'
    ],
    differentialDiagnosis: [
      { condition: 'Delüzyonel Parazitoz (Ekbom)', distinguishingFeatures: 'Cilt altında böcek/parazit bulunduğuna dair sabit sanrı vardır.' },
      { condition: 'İntihar Dışı Kendine Zarar Verme', distinguishingFeatures: 'Ağrı arama veya affektif cezalandırma niyeti taşır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Alışkanlığı Tersine Çevirme Eğitimi (HRT), uyaran kontrolü (tırnak bakımı, eldiven/bariyer, tetikleyici ayna kısıtlaması) ve ACT destekli BDT.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Onaylı spesifik ilaç yoktur; N-asetilsistein (NAC; randomize kontrollü kanıt) ve komorbid OKB/depresyonda SSRI (fluoksetin, sertralin) off-label değerlendirilebilir.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi (Off-label)' }
    ],
    clinicalPearls: [
      'Dermatoloji polikliniklerine "iyileşmeyen akne veya kaşıntı" yakınmasıyla başvuran hastaların önemli bir kısmında tanı gecikmektedir.',
      'Derin enfeksiyon, selülit veya doku nekrozu riskinde tıbbi yara bakımı eşzamanlı sağlanmalıdır.'
    ],
    dsm5TrNotes: 'Trikotillomani ile birlikte BFRB kümesinde yer alır.',
    icd11Notes: 'ICD-11 (6B25.1) Beden Odaklı Yineleyici Davranış Bozuklukları altındadır.',
    references: ['APA DSM-5-TR (2022)', 'Grant JE et al. JAMA Psychiatry (2016)', 'WHO ICD-11 CDDR']
  },
  {
    id: 'hoarding',
    name: 'Biriktirme (İstifleme) Bozukluğu',
    category: 'Obsesif-Kompulsif ve İlişkili Bozukluklar',
    dsmCode: '300.3 (F42.3)',
    icd11Code: '6B24',
    summary: 'Gerçek değerinden bağımsız olarak eşyalardan vazgeçme veya onları elden çıkarma konusunda kalıcı güçlük; yaşam alanlarının işlevini yitirecek biçimde eşyayla dolması.',
    coreCriteria: [
      'Gerçek değeri ne olursa olsun sahip olunan nesneleri elden çıkarmakta/atmada ısrarlı güçlük.',
      'Bu güçlüğün nesneleri saklama ihtiyacı algısından ve atma düşüncesinin yarattığı belirgin sıkıntıdan kaynaklanması.',
      'Eşyaların aktif yaşam alanlarını doldurması, kullanım amacını (uyuma, yemek pişirme, yürüme) tehlikeye düşürmesi (başkaları temizlemezse yaşanmaz hale gelmesi).',
      'Yangın, düşme, hijyen ve sosyal izolasyon riski oluşturması.'
    ],
    durationRequired: 'Kalıcı ve ilerleyici seyir (genellikle ergenlikte başlar, orta/ileri yaşta klinik hale gelir).',
    exclusions: [
      'Beyin hasarı, frontotemporal demans, Prader-Willi veya şiddetli depresyon/psikoz nedeniyle biriktirme',
      'OKB’deki spesifik bir obsesyona ikincil (ör. zarar görme korkusuyla) atamama'
    ],
    subtypesOrSpecifiers: ['Aşırı satın alma/edinme eşlik eden', 'İçgörü düzeyi: İyi/Orta, Zayıf veya Yok/Sanrısal'],
    differentialDiagnosis: [
      { condition: 'Normal Koleksiyonculuk', distinguishingFeatures: 'Koleksiyonlar düzenlidir, kategorize edilmiştir ve yaşam alanını/hijyeni bloke etmez.' },
      { condition: 'OKB (Klasik)', distinguishingFeatures: 'OKB’de biriktirme istenmeyen intrusive bir korkuyla bağlantılıdır; Biriktirme Bozukluğunda ise eşyaya duygusal bağ/ihtiyaç algısı ego-sentonik olabilir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Biriktirme Bozukluğuna özgü BDT (karar verme ve kategorizasyon eğitimi, elden çıkarmaya maruz bırakma, bilişsel esneklik ve motivasyonel görüşme). Zorla/habersiz ev temizliği travmatiktir ve hızlı nüksle sonuçlanır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' },
      { category: 'Farmakoterapi', recommendation: 'Özel FDA onaylı ilaç yoktur; eşlik eden anksiyete/depresyon veya OKB belirtilerinde venlafaksin XR veya SSRI’lar (off-label) değerlendirilebilir.', levelOfEvidence: 'Kısıtlı Çalışma / Uzman Konsensüsü' }
    ],
    clinicalPearls: [
      'İleri yaşta yeni başlayan akut çöp biriktirme ("Diogenes sendromu") mutlaka frontotemporal demans veya nörobilişsel gerileme yönünden taranmalıdır.',
      'Hayvan biriktirme (animal hoarding) alt tipi zayıf içgörü ve yüksek halk sağlığı/hijyen riski taşır.'
    ],
    dsm5TrNotes: 'OKB’den bağımsız ayrı bir bozukluktur.',
    icd11Notes: 'ICD-11 (6B24) içgörü düzeyini özellikle kodlar.',
    references: ['APA DSM-5-TR (2022)', 'Frost & Steketee CBT for Hoarding', 'WHO ICD-11 CDDR']
  },
  {
    id: 'bdd',
    name: 'Beden Dismorfik Bozukluğu (BDB)',
    category: 'Obsesif-Kompulsif ve İlişkili Bozukluklar',
    dsmCode: '300.7 (F45.22)',
    icd11Code: '6B21',
    summary: 'Başkalarınca fark edilmeyen ya da önemsiz görülen bir veya daha fazla bedensel görünüm kusuruyla aşırı zihinsel meşguliyet ve buna eşlik eden yineleyici kontrol/gizleme davranışları.',
    coreCriteria: [
      'Başkalarına göre görünmeyen ya da çok hafif bir fiziksel görünüm kusuruyla aşırı meşguliyet (genellikle günde ≥1 saat).',
      'Seyrin bir döneminde aynaya bakma, aşırı süslenme, deri yolma, kıyaslama ya da güvence arama gibi yineleyici davranışlar/zihinsel eylemler.',
      'Belirgin sıkıntı veya sosyal, akademik, mesleki işlevsellikte bozulma.',
      'Kaygının yalnızca kilo ve vücut yağ oranıyla sınırlı olması halinde Yeme Bozuklukları öncelikle düşünülür.'
    ],
    durationRequired: 'Süregen/kronik zihinsel meşguliyet (sıklıkla günde 3–8 saat).',
    exclusions: [
      'Anoreksiya/Bulimiya nervoza ile daha iyi açıklanan kilo/vücut biçimi memnuniyetsizliği',
      'Gerçek ve belirgin fiziksel anomaliye verilen orantılı tepki'
    ],
    subtypesOrSpecifiers: ['Kas dismorfisi ile birlikte (erkeklerde sık)', 'İçgörü düzeyi: İyi, Zayıf veya Yok/Sanrısal'],
    differentialDiagnosis: [
      { condition: 'Sosyal Anksiyete Bozukluğu', distinguishingFeatures: 'Olumsuz değerlendirilme korkusu belirli bir hayali bedensel kusurdan ziyade sosyal performansla ilgilidir.' },
      { condition: 'Yeme Bozuklukları', distinguishingFeatures: 'Temel odak vücut ağırlığı, kalori ve yağ oranıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Yüksek doz ve uzun süreli (en az 12 hafta) SSRI tedavisi (fluoksetin, essitalopram, sertralin, fluvoksamin) — sanrısal içgörüsüz olgularda dahi tek başına antipsikotik yerine yüksek doz SSRI 1. sıradır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (NICE CG31 / BAP)' },
      { category: 'Psikoterapi', recommendation: 'BDB’ye özgü BDT (algısal yeniden eğitim, ayna/kontrol ritüellerinin önlenmesi ve sosyal maruziyet). Kozmetik/plastik cerrahi girişimler BDB’yi düzeltmez ve sıklıkla memnuniyetsizliği artırır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'BDB hastaları yüksek intihar düşüncesi ve girişimi oranına sahiptir; aktif intihar riski her vizitte sorgulanmalıdır.',
      'Dermatoloji ve estetik cerrahi hastalarında tarama yapılmadan işlem yapılması, hukuki anlaşmazlıklara ve semptom kötüleşmesine yol açar.'
    ],
    dsm5TrNotes: 'Sanrısal inanç taşısa dahi Şizofreni/Sanrılı Bozukluk değil, BDB "içgörüsü yok/sanrısal inançlar" belirteciyle kodlanır.',
    icd11Notes: 'ICD-11 (6B21) BDB’yi OKB ve İlişkili Bozukluklar altında kodlar.',
    references: ['APA DSM-5-TR (2022)', 'NICE CG31 OCD & BDD Guideline', 'Phillips KA / Oxford BDD Guidelines']
  }
];
