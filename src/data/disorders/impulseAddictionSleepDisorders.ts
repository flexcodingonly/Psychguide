import { Disorder } from '../../types';

export const IMPULSE_ADDICTION_SLEEP_DISORDERS: Disorder[] = [
  {
    id: 'pyromania',
    name: 'Piromani (Kasti Yangın Çıkarma Bozukluğu)',
    category: 'Dürtü Kontrol ve Davranım Bozuklukları',
    dsmCode: '312.33 (F63.1)',
    icd11Code: '6C70',
    summary:
      'Maddi kazanç, intikam, sabotaj veya psikotik motivasyon olmaksızın birden fazla kez kasıtlı yangın çıkarma, eylem öncesi içsel gerilim ve yangın sonrası yoğun haz/rahatlama yaşama.',
    durationRequired: 'Birden fazla kasıtlı ve amaçlı yangın çıkarma epizodu.',
    coreCriteria: [
      'Birden fazla olayda kasıtlı ve amaçlı yangın çıkarma.',
      'Eylem öncesinde artan gerilim veya affektif uyarılma.',
      'Ateşe, yangın söndürme ekipmanlarına ve yangın ortamına yönelik yoğun büyülenme, ilgi ve merak.',
      'Yangın çıkarırken ya da sonuçlarına tanıklık ederken haz, doyum veya rahatlama hissi.'
    ],
    exclusions: [
      'Maddi kazanç (sigorta dolandırıcılığı), ideolojik/politik ifade, suç gizleme, öfke/intikam, sanrı/halüsinasyon veya muhakeme bozukluğu (demans, zeka geriliği, madde entoksikasyonu) ile açıklanamaz; Davranım Bozukluğu, Manik Atak veya ASKB ile daha iyi açıklanamaz.'
    ],
    subtypesOrSpecifiers: ['Gerçek saf piromani adli popülasyonda oldukça nadirdir (<%5-10)'],
    differentialDiagnosis: [
      {
        condition: 'Kriminal Kundakçılık / Davranım Bozukluğu / Mani',
        distinguishingFeatures: 'Kişisel çıkar, öç alma, halüsinasyon veya manik dürtüsellik varsa piromani tanısı KONULMAZ.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Yangın güvenliği ve adli risk değerlendirmesi ile birlikte Bilişsel Davranışçı Terapi (dürtü kontrolü, uyaran önleme, duygudurum düzenleme).',
        levelOfEvidence: 'Olgu Serileri / Uzman Konsensüsü'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Onaylı spesifik ilaç yoktur; altta yatan komorbid depresyon, OKB veya dürtüsellik için SSRI veya seçilmiş olgularda naltrekson/duygudurum dengeleyiciler vaka düzeyinde araştırılmıştır.',
        levelOfEvidence: 'Sınırlı / Off-label'
      }
    ],
    clinicalPearls: [
      'Yangın çıkaran çocuk ve erişkinlerin büyük çoğunluğu piromani kriterlerini karşılamaz; çoğu davranım bozukluğu, madde etkisi, intikam veya ağır psikopatoloji kaynaklıdır.'
    ],
    dsm5TrNotes: 'Tüm dışlama kriterleri sağlandığında oldukça dar ve nadir bir tanıdır.',
    icd11Notes: 'ICD-11 (6C70) Dürtü Kontrol Bozuklukları içinde sınıflandırılır.',
    references: ['DSM-5-TR', 'ICD-11 CDDR', 'Grant JE & Chamberlain SR. Impulse Control Disorders']
  },
  {
    id: 'kleptomania',
    name: 'Kleptomani (Çalma Dürtüsü Bozukluğu)',
    category: 'Dürtü Kontrol ve Davranım Bozuklukları',
    dsmCode: '312.32 (F63.2)',
    icd11Code: '6C71',
    summary:
      'Kişisel kullanım veya maddi değeri için gereksinim duyulmayan nesneleri çalmaya yönelik karşı konulamaz yineleyici dürtüler, eylem öncesi artan gerilim ve eylem anında rahatlama/haz yaşama.',
    durationRequired: 'Yineleyici dürtüsel çalma atakları.',
    coreCriteria: [
      'Kişisel kullanım veya parasal değeri için gerekli olmayan nesneleri çalma dürtüsüne karşı koymada yineleyici başarısızlık.',
      'Çalmadan hemen önce artan öznel gerilim hissi.',
      'Çalma sırasında haz, doyum veya rahatlama hissi.'
    ],
    exclusions: ['Öfke/intikam ifadesi, sanrı/halüsinasyon yanıtı, Davranım Bozukluğu, Manik Epizod veya Antisosyal Kişilik Bozukluğu ile daha iyi açıklanamaz.'],
    subtypesOrSpecifiers: ['Sıklıkla gizli kalır ve yıllar sonra yasal yakalanma sonrası kliniğe başvurur'],
    differentialDiagnosis: [
      {
        condition: 'Sıradan Mağaza Hırsızlığı / ASKB / Mani',
        distinguishingFeatures: 'Kleptomanide çalınan nesneler çoğu kez biriktirilir, atılır veya gizlice iade edilir; kişi çoğunlukla eylemden derin utanç duyar ve çoğu kez nesneyi alacak maddi güce sahiptir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Bilişsel Davranışçı Terapi (gizli duyarlılaştırma/covert sensitization, uyaran kontrolü, dürtü sörfü ve nüks önleme).',
        levelOfEvidence: 'Birinci Basamak Psikoterapi'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Resmi onay yoktur; çift-kör küçük RKÇ\'de (Grant et al.) opioid antagonisti NALTREKSON (25-150 mg/gün) çalma dürtüsü ve davranışında plasebodan anlamlı üstünlük göstermiştir; komorbid depresyon/OKB\'de SSRI değerlendirilir.',
        levelOfEvidence: 'Küçük RKÇ Kanıtı (Naltrekson — Off-label)'
      }
    ],
    clinicalPearls: [
      'Duygudurum bozuklukları, yeme bozuklukları (özellikle bulimia) ve diğer bağımlılıklarla yüksek eş tanı görülür; parkinson hastalarında dopamin agonistleri yeni başlangıçlı kleptomaniyi tetikleyebilir!'
    ],
    dsm5TrNotes: 'Dürtü Kontrol Bozuklukları bölümünde yer alır.',
    icd11Notes: 'ICD-11 (6C71) Kleptomani.',
    references: ['Grant JE et al. Biol Psychiatry (Naltrexone RCT in Kleptomania)', 'DSM-5-TR', 'ICD-11 CDDR']
  },
  {
    id: 'gaming_disorder',
    name: 'Oyun Oynama Bozukluğu (Gaming Disorder)',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: 'DSM-5-TR Bölüm III (İleri Araştırma Durumu: IGD)',
    icd11Code: '6C51 (Çevrimiçi 6C51.0 / Çevrimdışı 6C51.1)',
    summary:
      'Dijital veya video oyunları üzerinde kontrol kaybı, oyunun diğer tüm yaşam ilgilerinin ve günlük sorumlulukların önüne geçmesi ve olumsuz sonuçlara karşın ısrarla sürdürülmesiyle karakterize davranışsal bağımlılık.',
    durationRequired: 'ICD-11: Genellikle ≥12 ay (tüm belirtiler ağırsa süre kısaltılabilir); belirgin kişisel, ailevi, eğitimsel veya mesleki işlev kaybı.',
    coreCriteria: [
      'Oyun oynama üzerinde kontrol bozulması (başlangıç, sıklık, yoğunluk, süre, sonlandırma).',
      'Oyuna diğer yaşam ilgileri ve günlük aktivitelerin önüne geçecek düzeyde artan öncelik verilmesi.',
      'Akademik başarısızlık, uyku tersinmesi, aile çatışması veya fiziksel zarar gibi olumsuz sonuçlara karşın oyunun sürdürülmesi ya da tırmanması.'
    ],
    exclusions: ['Yüksek saatli profesyonel espor veya sosyal hobi oyunculuğu işlev kaybı ve kontrol kaybı yoksa hastalık değildir; altta yatan DEHB, sosyal anksiyete veya depresyon taranmalıdır.'],
    subtypesOrSpecifiers: ['Ağırlıklı Çevrimiçi (6C51.0)', 'Ağırlıklı Çevrimdışı (6C51.1)'],
    differentialDiagnosis: [
      {
        condition: 'Aşırı ama Sağlıklı Oyun Oynama vs Sosyal Anksiyete/Depresyon Kaçışı',
        distinguishingFeatures: 'Süre tek başına tanı koydurmaz; kontrol kaybı + işlevsellik yıkımı şarttır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Bilişsel Davranışçı Terapi (CBT), motivasyonel görüşme, aile temelli dijital sınır ve uyku-ritim yapılandırması.',
        levelOfEvidence: 'Birinci Basamak Psikoterapi Kanıtı'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Doğrudan onaylı ilaç yoktur; eşlik eden DEHB veya majör depresyonun tedavisi oyun bağımlılığı belirtilerini belirgin azaltabilir.',
        levelOfEvidence: 'Komorbidite Odaklı'
      }
    ],
    clinicalPearls: [
      'Patolojik aşırı oyunculuğu "komorbid depresyon veya okul fobisi kaçış mekanizması"ndan ayırt etmek tedavi planını kökten değiştirir.'
    ],
    dsm5TrNotes: 'DSM-5-TR\'de İnternet Oyun Oynama Bozukluğu (IGD) hâlen Bölüm III Ek Araştırma Koşulları arasında yer alır.',
    icd11Notes: 'WHO ICD-11 (6C51) Kumar Oynama Bozukluğu ile birlikte Bağımlılık Davranışlarına Bağlı Bozukluklar içinde resmi tanı olarak kabul eder.',
    references: ['WHO ICD-11 CDDR (6C51)', 'DSM-5-TR Section III (IGD)']
  },
  {
    id: 'tobacco_use',
    name: 'Tütün / Nikotin Kullanım Bozukluğu ve Yoksunluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '305.1 (Z72.0 / F17.200) | Yoksunluk: 292.0 (F17.203)',
    icd11Code: '6C4A',
    summary:
      'Yoğun aşerme, kontrol kaybı, tolerans ve kesildiğinde/azaltıldığında irritabilite, anksiyete, konsantrasyon güçlüğü, iştah artışı ve uykusuzlukla seyreden yoksunluk sendromu yaratan nikotin bağımlılığı.',
    durationRequired: '12 aylık dönemde ≥2 DSM-5-TR kriteri; yoksunluk son kullanım veya azaltımdan sonraki 24 saat içinde ≥4 belirti.',
    coreCriteria: [
      'İstenenden fazla/uzun tütün kullanımı, bırakma girişimlerinde başarısızlık, yoğun aşerme, tehlikeli durumlarda kullanım ve tolerans/yoksunluk.',
      'Yoksunluk belirtileri (ilk 24 saatte başlar, 3. günde zirve yapar): irritabilite/öfke, kaygı, odaklanma güçlüğü, iştah artışı, huzursuzluk, çökkünlük, uykusuzluk.'
    ],
    exclusions: ['Eşlik eden ciddi psikiyatrik hastalıklarda (şizofreni, bipolar, MDB) sigara bırakma nüks korkusuyla ertelenmemeli, yakın izlemle desteklenmelidir.'],
    subtypesOrSpecifiers: ['Hafif / Orta / Ağır', 'Nikotin Yoksunluğu (6C4A.4)'],
    differentialDiagnosis: [
      {
        condition: 'Akut Nikotin Yoksunluğu vs Psikiyatrik Relaps',
        distinguishingFeatures: 'Şizofreni veya bipolar hastası aniden sigarayı kestiğinde CYP1A2 indüksiyonu ortadan kalkacağı için KLOZAPİN ve OLANZAPİN plazma düzeyleri günler-haftalar içinde tehlikeli şekilde yükselir (toksisite!).'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Erişkinlerde EN ETKİLİ monoterapi Vareniklin (EAGLES çalışması psikiyatrik hastalarda dahi güvenli olduğunu göstermiştir) veya Kombine Nikotin Replasman Tedavisi (NRT bant + hızlı etkili sakız/pastil/sprey — NICE NG209); alternatif olarak Bupropion SR veya Sitisin.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (NICE NG209 / ATS 2020)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Davranışsal danışmanlık + farmakoterapi kombinasyonu tek başına ilaçtan üstündür.',
        levelOfEvidence: 'Güçlü Kılavuz Önerisi'
      }
    ],
    clinicalPearls: [
      'KRİTİK İLAÇ ETKİLEŞİMİ: Sigarayı bırakan hastada nikotin değil Tütün Dumanındaki Polisiklik Aromatik Hidrokarbonlar kesildiği için CYP1A2 aktivitesi düşer — klozapin ve olanzapin dozunun azaltılması ve kan düzeyi takibi gerekebilir (NRT/elektronik sigara CYP1A2\'yi indüklemez!).'
    ],
    dsm5TrNotes: 'Sigara, nargile, tütün ve e-sigara/nikotin tuzlarını kapsar.',
    icd11Notes: 'ICD-11 (6C4A) Nikotin Kullanımına Bağlı Bozukluklar.',
    references: ['NICE NG209: Tobacco', 'ATS Guideline: Initiating Pharmacologic Treatment in Tobacco-Dependent Adults (2020)', 'Anthenelli RM et al. Lancet (EAGLES 2016)']
  },
  {
    id: 'inhalant_use',
    name: 'Uçucu Madde (İnhalan) Kullanım Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '305.90 / 304.60 (F18.10 / F18.20)',
    icd11Code: '6C4B',
    summary:
      'Yapıştırıcı, tiner, benzin, sprey itici gaz veya çözücü gibi uçucu hidrokarbonların inhalasyonu sonucu gelişen nörotoksik, kardiyotoksik ve ağır davranışsal bozukluk.',
    durationRequired: '12 ayda ≥2 DSM-5-TR kriteri (klinik entoksikasyon akut dakikalar sürer).',
    coreCriteria: [
      'Tehlikeli tekrarlayıcı uçucu madde soluma, aşerme, işlevsel bozulma ve sosyal sorunlara rağmen devam etme.',
      'Akut entoksikasyon: baş dönmesi, nistagmus, koordinasyon bozukluğu, peltek konuşma, dengesiz yürüyüş, letarji, öfori veya stupor/koma.'
    ],
    exclusions: ['Nörolojik demiyelinizan hastalıklar, ağır B12 eksikliği ve akut serebellar/metabolik ensefalopati dışlanmalıdır.'],
    subtypesOrSpecifiers: ['Uçucu madde kaynaklı nörobilişsel bozukluk / ensefalopati'],
    differentialDiagnosis: [
      {
        condition: 'Alkol Entoksikasyonu vs İnme/Nörotoksin Maruziyeti',
        distinguishingFeatures: 'Nefeste/giyside çözücü kokusu, perioral döküntü ("glue sniffer\'s rash"), kalıcı serebellar ataksi ve hızlı ayılma ipucu verir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: '"Sudden Sniffing Death Syndrome" (katekolamin duyarlılaşmasına bağlı ani ventriküler aritmi) riski nedeniyle akut inhalan entoksikasyonunda sempatomimetiklerden/egzersiz stresinden kaçınarak destekleyici tıbbi stabilizasyon.',
        levelOfEvidence: 'Acil Toksikoloji İlkesi'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Ergen odaklı aile terapisi, motivasyonel görüşme ve travma/sosyal destek hizmetleri (onaylı spesifik antikreving ilacı yoktur).',
        levelOfEvidence: 'Uzman Konsensüsü'
      }
    ],
    clinicalPearls: [
      'Toluen (tiner/yapıştırıcı) kronik kullanımda kalıcı beyaz cevher lökoensefalopatisi, renal tübüler asidoz ve işitme/görme kaybına yol açar.'
    ],
    dsm5TrNotes: 'DSM-5-TR anestezik gazları (azot protoksit/nitröz oksit ayrı veya diğer) dışında uçucu hidrokarbonları gruplar.',
    icd11Notes: 'ICD-11 (6C4B) Uçucu İnhalan Kullanımına Bağlı Bozukluklar.',
    references: ['DSM-5-TR', 'ICD-11 CDDR', 'ASAM Principles of Addiction Medicine']
  },
  {
    id: 'hallucinogen_use',
    name: 'Halüsinojen Kullanım Bozukluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '305.30 / 304.50 (F16.10 / F16.20)',
    icd11Code: '6C49',
    summary:
      'LSD, psilosibin, meskalin, DMT veya MDMA/entaktojen türevleri gibi halüsinojenik maddelerin tekrarlayıcı zararlı kullanımı ve akut algısal/otonomik bozuklukları (fensiklidin ayrı kodlanır).',
    durationRequired: '12 aylık dönemde ≥2 DSM-5-TR kriteri (klasik halüsinojenlerde tipik fiziksel yoksunluk sendromu tanımlanmamıştır).',
    coreCriteria: [
      'Tehlikeli ortamlarda halüsinojen kullanımı, rollerin aksaması, sosyal/kişilerarası sorunlara rağmen kullanım veya tolerans.',
      'Akut entoksikasyon: algısal yoğunlaşma, sinestezi, depersonalizasyon/derealizasyon, midriyazis, taşikardi, terleme, anksiyete/paranoya ("bad trip").'
    ],
    exclusions: ['Fensiklidin/ketamin grubu ayrı sınıflandırılır; MDMA/ekstazi stimülan-halüsinojen karma profil taşır (serotonin sendromu ve hiponatremi riski!).'],
    subtypesOrSpecifiers: ['Akut Halüsinojen Entoksikasyonu', 'Halüsinojen İlişkili Psikotik Bozukluk'],
    differentialDiagnosis: [
      {
        condition: 'Birincil Psikoz vs Antikolinerjik/Sentetik Katinon Toksisitesi',
        distinguishingFeatures: 'Gerçeklik testi genellikle korunan görsel illüzyonlar, midriyazis ve saatler içinde gerileyen toksidrom tablosu.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Akut "bad trip" yönetiminde düşük uyaranlı güvenli ortamda sözel güvence ("talking down"); ağır ajitasyon veya hipertansiyon/hipertermide birinci sıra BENZODİAZEPİN (lorazepam/diazepam).',
        levelOfEvidence: 'Acil Toksikoloji Konsensüsü'
      }
    ],
    clinicalPearls: [
      'Klinik araştırmalar (psilosibin/MDMA) sıkı tıbbi tarama ve kontrollü terapi ortamında yürütülür; rekreasyonel veya kontamine sokak maddesi kullanımıyla karıştırılmamalıdır.'
    ],
    dsm5TrNotes: 'Klasik serotonerjik halüsinojenler için yoksunluk kriteri yer almaz.',
    icd11Notes: 'ICD-11 (6C49) Halüsinojen Kullanımına Bağlı Bozukluklar.',
    references: ['DSM-5-TR', 'ICD-11 CDDR']
  },
  {
    id: 'hppd_perception',
    name: 'Halüsinojen Kalıcı Algı Bozukluğu (HPPD)',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '292.89 (F16.983)',
    icd11Code: '6C49.6',
    summary:
      'Halüsinojen kullanımının kesilmesinden çok sonra, yeniden madde almaksızın akut entoksikasyonda yaşanan görsel algı bozukluklarının (haleler, görsel kar/visual snow, iz bırakma/palinopsi, geometrik şekiller) kalıcı veya tekrarlayıcı biçimde yaşanması.',
    durationRequired: 'Madde kesildikten sonra kalıcı/yineleyici algısal fenomenler.',
    coreCriteria: [
      'Halüsinojen kullanımını bıraktıktan sonra bir veya daha fazla algısal belirtinin yeniden yaşanması (geometrik halüsinasyonlar, hareket izleri/palinopsi, renk parlamaları, nesne etrafında halo, mikropsi/makropsi).',
      'Gerçeklik değerlendirmesi SAĞLAMDIR (hasta gördüklerinin gerçek olmadığını, ilaç etkisinin artığı olduğunu bilir).',
      'Klinik açıdan belirgin sıkıntı veya işlevsellik kaybı.'
    ],
    exclusions: ['Migren görsel aurası, epilepsi, göz/retina patolojisi, beyin tümörü/inme ve şizofreni ekarte edilmelidir.'],
    subtypesOrSpecifiers: ['Tip I (kısa, aralıklı "flashback"ler)', 'Tip II (kronik, sürekli ve sıkıntı verici algısal değişiklikler)'],
    differentialDiagnosis: [
      {
        condition: 'Psikotik Bozukluk vs Oküler/Nörolojik Görsel Kar Sendromu',
        distinguishingFeatures: 'HPPD\'de hasta algıların gerçek olmadığını bilir (içgörü korunmuştur) ve işitsel halüsinasyon veya sanrı yoktur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Tüm halüsinojen, esrar ve uyarıcıların KESİN kesilmesi; nörolojik güvence ve görsel algıya odaklanan ikincil anksiyete/panik için BDT.',
        levelOfEvidence: 'Klinik Konsensüs'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Onaylı ilaç yoktur; küçük olgu serilerinde klonazepam, lamotrijin veya klonidin belirtileri hafifletmede bildirilmiştir. Dikkat: Risperidon gibi bazı antipsikotikler ve SSRI\'lar bazı olgularda HPPD algılarını geçici artırabilir.',
        levelOfEvidence: 'Olgu Serileri (Off-label)'
      }
    ],
    clinicalPearls: [
      'Esrar, kafein ve uyku yoksunluğu HPPD görsel semptomlarını sıkça tetikler/alevlendirir.'
    ],
    dsm5TrNotes: 'HPPD için madde kullanım bozukluğu eşlik etmese bile tek/nadir maruziyet sonrası tanı konulabilir.',
    icd11Notes: 'ICD-11\'de 6C49.6 halüsinojen ilişkili tanımlanmış diğer mental bozukluk altında sınıflandırılır.',
    references: ['DSM-5-TR', 'Halpern JH et al. Curr Top Behav Neurosci (HPPD)']
  },
  {
    id: 'ketamine_pcp_use',
    name: 'Fensiklidin / Ketamin (Arilsikloheksilamin) İlişkili Bozukluklar',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '305.90 / 304.60 (F16.10 / F16.20)',
    icd11Code: '6C4D',
    summary:
      'NMDA reseptör antagonisti olan fensiklidin (PCP) veya ketaminin rekreatif/kötüye kullanımına bağlı akut dissosiyatif entoksikasyon, ajitasyon, psikoz ve ürolojik/bilişsel hasar.',
    durationRequired: '12 ayda ≥2 DSM-5-TR kriteri (intoksikasyon akut dönemde gelişir).',
    coreCriteria: [
      'Kontrol kaybı, aşerme, tolerans ve zarar görmesine rağmen devam eden PCP veya ketamin kullanımı.',
      'Akut entoksikasyon: dikey veya yatay nistagmus, hipertansiyon/taşikardi, uyuşma veya ağrıya duyarsızlık (analjezi), ataksi, disartri, kas rijiditesi, hiperakuzi veya dissosiyatif koma ("K-hole").'
    ],
    exclusions: ['Akut mani, anti-NMDAR ensefaliti ve stimülan toksisitesinden ayırt edilmelidir.'],
    subtypesOrSpecifiers: ['Kronik ketamin kaynaklı ülseratif sistit ve bilişsel bozulma'],
    differentialDiagnosis: [
      {
        condition: 'Anti-NMDAR Ensefaliti / Şizofreni',
        distinguishingFeatures: 'Dikey/yatay nistagmus, ağrı duyarsızlığı ve idrar/serum toksikolojisi veya öykü hızlı ayırım sağlar.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Düşük uyaranlı sakin ortam ("dark/quiet room" — hastaya sık dokunmak PCP ajitasyonunu artırabilir!), ağır ajitasyon/hipertansiyonda BENZODİAZEPİN ve kronik ketamin kullananlarda erken ürolojik (ketamin sistiti) tarama.',
        levelOfEvidence: 'Acil Toksikoloji Konsensüsü'
      }
    ],
    clinicalPearls: [
      'Kronik yüksek doz ketamin kötüye kullanımı ağır hemorajik/ülseratif sistit ve geri dönüşsüz mesane küçülmesine ("ketamine bladder") yol açar; klinik esketamin protokollerinden farklı olarak kontrolsüz rekreatif ketamin kullanımı yüksek zarar taşır.'
    ],
    dsm5TrNotes: 'DSM-5-TR Fensiklidin Kullanım Bozukluğu altında ketamin ve dekstrometorfan benzeri NMDA dissosiyatiflerini gruplar.',
    icd11Notes: 'ICD-11 (6C4D) Ketamin ve Fensiklidin gibi dissosiyatif ilaç kullanım bozukluklarını ayrı tanımlar.',
    references: ['DSM-5-TR', 'ICD-11 CDDR (6C4D)']
  },
  {
    id: 'caffeine_disorders',
    name: 'Kafein Entoksikasyonu ve Kafein Yoksunluğu',
    category: 'Bağımlılık & Toksikoloji',
    dsmCode: '305.90 (F15.929) | Yoksunluk: 292.0 (F15.93)',
    icd11Code: '6C48.2 / 6C48.3',
    summary:
      'Yüksek doz kafein (>250 mg+) sonrası gelişen akut anksiyete, çarpıntı, tremor, uykusuzluk tablosu ve günlük düzenli tüketimin ani kesilmesiyle 24 saat içinde çıkan zonklayıcı baş ağrısı/yorgunluk yoksunluğu.',
    durationRequired: 'Entoksikasyon tüketim sırasında/hemen sonra; Yoksunluk ani kesilmeden sonraki 24 saat içinde (genellikle 2-9 gün sürer).',
    coreCriteria: [
      'Entoksikasyon: Yüksek doz kafein sonrası ≥5 bulgu (huzursuzluk, sinirlilik, heyecan, uykusuzluk, yüz kızarması, diürez, GI yakınma, kas seğirmesi, taşikardi/aritmi, psikomotor ajitasyon).',
      'Yoksunluk: Uzun süreli günlük kullanımın ani durdurulması sonrası 24 saatte ≥3 bulgu (baş ağrısı [en belirgin], belirgin yorgunluk/uyuşukluk, disforik/depresif duygudurum, odaklanma güçlüğü, grip benzeri kas ağrısı/bulantı).'
    ],
    exclusions: ['Panik bozukluk, YAB, hipertiroidizm, feokromositoma ve lityum/klozapin düzey değişimi (kafein CYP1A2 üzerinden klozapini yükseltir!).'],
    subtypesOrSpecifiers: ['Kafeine Bağlı Anksiyete / Uyku Bozukluğu'],
    differentialDiagnosis: [
      {
        condition: 'Panik Bozukluk / Lityum Tremoru',
        distinguishingFeatures: 'Enerji içecekleri, pre-workout takviyeleri ve kahve miktarı mutlaka sorgulanmalıdır. Ek olarak yüksek kafeinin aniden kesilmesi lityum klirensini azaltarak serum LİTYUM düzeyini yükseltebilir; yoğun kafein ise klozapin düzeyini yükseltebilir!'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Gizli kafein kaynaklarının (enerji içecekleri, çay, çikolata, ağrı kesiciler) saptanması ve yoksunluk baş ağrısını önlemek için 1-2 haftada kademeli azaltım.',
        levelOfEvidence: 'Klinik Standart'
      }
    ],
    clinicalPearls: [
      'Kafein + Lityum / Klozapin Etkileşimi: Lityum kullanan hasta kafeini aniden bırakırsa lityum düzeyi YÜKSELEBİLİR; klozapin kullanan hasta yüksek kafein alırsa CYP1A2 yarışması nedeniyle klozapin düzeyi YÜKSELEBİLİR!'
    ],
    dsm5TrNotes: 'DSM-5-TR\'de kafein entoksikasyonu ve yoksunluğu tanısaldır; "Kafein Kullanım Bozukluğu" ise Bölüm III araştırma durumundadır.',
    icd11Notes: 'ICD-11 (6C48) Zararlı Kullanım, Entoksikasyon ve Yoksunluk kodlarını içerir.',
    references: ['DSM-5-TR', 'ICD-11 CDDR (6C48)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'obstructive_sleep_apnea',
    name: 'Obstrüktif Uyku Apne Hipopne Sendromu (OUAHS)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '327.23 (G47.33)',
    icd11Code: '7A41',
    summary:
      'Uyku sırasında üst solunum yolunun tekrarlayan tam (apne) veya kısmi (hipopne) tıkanmalarına bağlı oksijen desatürasyonu, mikro-uyanmalar, tedaviye dirençli yorgunluk ve depresyon/bilişsel yıkım taklidi.',
    durationRequired: 'Polisomnografide saatte ≥5 obstrüktif olay + gündüz semptomu (veya ≥15 olay).',
    coreCriteria: [
      'Polisomnografide saatte ≥5 obstrüktif apne/hipopne + horlama, tanıklı solunum durması, uykuda nefes tıkanması, gündüz aşırı uykululuk veya yenileyici olmayan uyku.',
      'VEYA semptomdan bağımsız saatte ≥15 obstrüktif solunum olayı.'
    ],
    exclusions: ['Tedaviye Dirençli Depresyon (TRD) ve psödodemans ayırıcı tanısında mutlaka STOP-BANG ile taranmalıdır!'],
    subtypesOrSpecifiers: ['Hafif (AHI 5-14)', 'Orta (AHI 15-29)', 'Ağır (AHI ≥30)'],
    differentialDiagnosis: [
      {
        condition: 'Majör Depresyon / İnsomni / Narkolepsi',
        distinguishingFeatures: 'Sabah baş ağrısı, gürültülü horlama, hipertansiyon, artmış boyun çevresi/BMI ve gece noktüri OUAHS\'yi işaret eder.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Orta-ağır OUAHS\'de altın standart CPAP (Sürekli Pozitif Havayolu Basıncı) tedavisi; kilo verme, yan yatış ve seçilmiş hafif-orta olgularda mandibular ilerletme apareyi (AASM).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AASM)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'DİKKAT: Benzodiazepinler, Z-ilaçları ve alkol faringeal kas tonusunu azaltarak OUAHS\'yi ve gece hipoksisini AĞIRLAŞTIRIR — tedavi edilmemiş ağır apnede kaçınılmalıdır! CPAP\'a rağmen rezidüel uykululukta modafinil/armodafinil/solriamfetol veya pitolisant (bölgesel ruhsata göre) değerlendirilir.',
        levelOfEvidence: 'AASM Güvenlik Uyarısı'
      }
    ],
    clinicalPearls: [
      'Her "tedaviye dirençli depresyon" ve "kognitif yavaşlama" hastasında STOP-BANG sorgulanmalıdır; CPAP başlanması sıklıkla antidepresan yanıtını ve kan basıncını dramatik düzeltir.'
    ],
    dsm5TrNotes: 'Uyku ile İlişkili Solunum Bozuklukları altında polisomnografik eşiklerle tanımlanır.',
    icd11Notes: 'ICD-11 Bölüm 7 altında 7A41 Obstrüktif Uyku Apnesi olarak kodlanır.',
    references: ['AASM Clinical Practice Guideline for Adult OSA (Patil et al., JCSM 2019)', 'DSM-5-TR']
  },
  {
    id: 'central_sleep_apnea',
    name: 'Santral Uyku Apnesi (CSA)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '327.21 / 786.04 (G47.31 / R06.3)',
    icd11Code: '7A40',
    summary:
      'Üst havayolu tıkanıklığı olmaksızın solunum merkezinden gelen nöral dürtünün geçici durması veya Cheyne-Stokes solunumuyla seyreden uyku solunum bozukluğu (sıklıkla kalp yetmezliği, inme veya opioid kullanımına ikincil).',
    durationRequired: 'Polisomnografide saatte ≥5 santral apne/hipopne.',
    coreCriteria: [
      'Polisomnografide solunum çabasının eşlik etmediği ≥5 santral apne/saat.',
      'İdiyopatik, Cheyne-Stokes solunumu (kalp yetmezliği/inme) veya kronik opioid kullanımına bağlı alt tipler.'
    ],
    exclusions: ['Obstrüktif uyku apnesinden torakoabdominal solunum çabasının yokluğuyla ayırt edilir.'],
    subtypesOrSpecifiers: ['İdiyopatik CSA', 'Cheyne-Stokes Solunumu', 'Opioid/Madde İlişkili CSA (metadon/yüksek doz opioidler!)'],
    differentialDiagnosis: [
      {
        condition: 'Opioid Kaynaklı Solunum Depresyonu vs OUAHS',
        distinguishingFeatures: 'Uzun süreli metadon veya opioid tedavisi alan hastalarda gece hiperkapnik santral apne ani gece ölümlerinin önemli bir nedenidir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Altta yatan kalp yetmezliği veya inmenin optimizasyonu ve mümkünse kronik opioid/sedatif dozunun azaltılması. KRİTİK KARDİYAK UYARI (SERVE-HF çalışması): Düşük ejeksiyon fraksiyonlu (%45 ve altı LVEF) kronik kalp yetmezliği + predominant CSA hastalarında Adaptive Servo-Ventilation (ASV) kardiyovasküler mortaliteyi artırdığı için KONTRENDİKEDİR!',
        levelOfEvidence: 'SERVE-HF / AASM Güvenlik Uyarısı'
      }
    ],
    clinicalPearls: [
      'Psikiyatri ve bağımlılık kliniklerinde kronik opioid/benzodiazepin kombine kullanan hastalarda gece apnesi mutlaka sorgulanmalıdır.'
    ],
    dsm5TrNotes: 'Opioid bağımlılığı ile ilişkili CSA komorbiditesi özel dikkat gerektirir.',
    icd11Notes: 'ICD-11 Bölüm 7 (7A40) Santral Uyku Apneleri.',
    references: ['AASM Central Sleep Apnea Guideline Update', 'Cowie MR et al. NEJM (SERVE-HF 2015)']
  },
  {
    id: 'circadian_rhythm_sleep',
    name: 'Sirkadiyen Ritim Uyku-Uyanıklık Bozuklukları',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '307.45 (G47.20–G47.29)',
    icd11Code: '7A60–7A6Z',
    summary:
      'İçsel sirkadiyen saat ile çevresel/sosyal uyku-uyanıklık takvimi arasındaki kalıcı uyumsuzluğa bağlı aşırı uykululuk, uyuyamama ve işlev kaybı (Gecikmiş Uyku Evresi, Erken Evre, Vardiyalı Çalışma, Non-24 Saat).',
    durationRequired: 'Sürekli veya yineleyici uyumsuzluk (en az 1-3 ay uyku günlüğü/aktigrafi ile doğrulama önerilir).',
    coreCriteria: [
      'İçsel sirkadiyen sistem değişikliği veya çevre takvimiyle uyumsuzluk sonucu kalıcı/yineleyici uyku bölünmesi.',
      'Aşırı uykululuk, insomni veya her ikisi + belirgin sosyal/mesleki işlev kaybı.'
    ],
    exclusions: ['Primer insomni bozukluğundan ayrımı kritiktir: hasta kendi tercih ettiği saatte (ör. 04:00–12:00) uyuduğunda uyku kalitesi ve süresi tamamen NORMALDİR!'],
    subtypesOrSpecifiers: [
      'Gecikmiş Uyku Evresi Tipi (DSWPD — ergen/genç erişkinde en sık, 7A60)',
      'Erken Uyku Evresi (ASWPD — yaşlılarda sık, 7A61)',
      'Düzensiz Uyku-Uyanıklık Tipi (demans/nörogelişimsel, 7A63)',
      '24 Saatlik Olmayan (Non-24 — görme engellilerde sık, 7A62)',
      'Vardiyalı Çalışma Tipi (7A64)'
    ],
    differentialDiagnosis: [
      {
        condition: 'İnsomni Bozukluğu vs Bipolar Mani Uyku Azalması',
        distinguishingFeatures: 'DSWPD\'de kişi saat 03:00\'te yattığında 8 saat kesintisiz uyuyabilir ve sabah dinç uyanır; insomnide ise her saatte uyku bölünür. Bipolar hastada vardiya değişimi akut manik kaymayı tetikleyebilir!'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'AASM Sirkadiyen Kılavuzu: Gecikmiş Uyku Evresinde (DSWPD) uyanır uyanmaz parlak ışık terapisi (sabah 10.000 lüks) + hedeflenen uyku saatinden 3-5 saat önce düşük doz (0.5–3 mg) zamanlı MELATONİN (sadece uyku öncesi yüksek doz değil, faz kaydırıcı zamanlama!).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AASM)'
      }
    ],
    clinicalPearls: [
      'Ergenlikte "uykusuzluk" ve okul devamsızlığı şikayetiyle gelen ve "insomni" sanılan hastaların önemli bir kısmı aslında Gecikmiş Uyku Evresi (DSWPD) olup yanlış yere Z-ilaçları almaktadır.'
    ],
    dsm5TrNotes: 'Aktigrafi ve uyku günlüğü objektif doğrulamada önerilir.',
    icd11Notes: 'ICD-11 7A60–7A6Z alt kodlarıyla tüm sirkadiyen tipleri ayrıntılı sınıflar.',
    references: ['AASM Intrinsic Circadian Rhythm Sleep-Wake Disorders Guideline (Auger et al., JCSM)']
  },
  {
    id: 'nightmare_disorder',
    name: 'Kabus Bozukluğu (Nightmare Disorder)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '307.47 (F51.5)',
    icd11Code: '7B01.2',
    summary:
      'Genellikle REM uykusu sırasında (gecenin ikinci yarısında) ortaya çıkan, tehdit içeren, uyanıldığında hızlı yönelim ve rüya içeriğinin canlı biçimde hatırlandığı tekrarlayıcı disforik kabuslar.',
    durationRequired: 'Sık ve kalıcı tekrarlar; uyku korkusu, yorgunluk veya gündüz işlev kaybı yaratır.',
    coreCriteria: [
      'Hayatta kalma/güvenlik/bütünlüğe yönelik tehditler içeren çok iyi hatırlanan, uzun ve disforik rüyaların tekrarlaması (çoğunlukla gecenin ikinci yarısında).',
      'Uyanınca kişi hızla yönelim kazanır ve uyanık hale gelir (uyku teröründen en önemli fark!).'
    ],
    exclusions: ['NREM uyku terörü (çığlık, otonom taşkınlık, amnezi), REM uyku davranış bozukluğu (fiziksel eylem) ve ilaç yan etkileri (beta-bloker, SSRI, vareniklin, L-dopa) ekarte edilmelidir.'],
    subtypesOrSpecifiers: ['İdiyopatik Kabus Bozukluğu vs TSSB İlişkili Kabuslar', 'Akut / Subakut / Kalıcı'],
    differentialDiagnosis: [
      {
        condition: 'NREM Uyku Terörü vs REM Davranış Bozukluğu',
        distinguishingFeatures: 'Kabus sonrası kişi rüyayı detaylı anlatır ve tamamen uyanıktır; uyku teröründe sabah tam amnezi vardır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'AASM Position Paper: İMGELEME PROVA TERAPİSİ (IRT — Imagery Rehearsal Therapy) hem idiyopatik hem de TSSB ilişkili kabuslarda en güçlü kanıta sahip birinci basamak tedavidir (kabus senaryosunu uyanıkken yeniden yazma ve imgeleme).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AASM)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'TSSB ilişkili kabuslarda Prazosin (VA/DoD 2023 yalnızca kabuslar için zayıf/koşullu "Weak For" önerisi; ilk doz senkopuna dikkat!); idiyopatik kabuslarda ilaç dışı IRT önceliklidir.',
        levelOfEvidence: 'Koşullu / TSSB Kabusları'
      }
    ],
    clinicalPearls: [
      'AASM, nefazodon ve bazı diğer ajanlardan hepatotoksisite/yan etki nedeniyle kaçınılmasını, kabuslarda IRT\'nin ilk adım olmasını vurgular.'
    ],
    dsm5TrNotes: 'TSSB ile ilişkili veya bağımsız kodlanabilir.',
    icd11Notes: 'ICD-11 7B01.2 Parasomnia Bozuklukları altında yer alır.',
    references: ['AASM Position Paper for Treatment of Nightmare Disorder in Adults (Morgenthaler et al., JCSM 2018)', 'VA/DoD PTSD Guideline (2023)']
  },
  {
    id: 'rem_sleep_behavior',
    name: 'REM Uykusu Davranış Bozukluğu (RBD)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '327.42 (G47.52)',
    icd11Code: '7B01.0',
    summary:
      'REM uykusu sırasındaki fizyolojik kas atonisinin kaybı (RSWA) nedeniyle hastanın rüyalarını yumruk, tekme, bağırma ve yataktan fırlama gibi motor hareketlerle fiziksel olarak canlandırdığı parasomni.',
    durationRequired: 'Tekrarlayıcı rüya canlandırma epizodları + Video-Polisomnografide REM atoni kaybının gösterilmesi.',
    coreCriteria: [
      'REM uykusu sırasında ses çıkarma veya karmaşık motor davranışlarla seyreden yineleyici uyanma epizodları.',
      'Kişi uyandırıldığında hızla uyanık ve rüyayı hatırlayabilir haldedir; davranış rüya içeriğiyle uyumludur.',
      'Polisomnografide REM uykusu sırasında atoni kaybı (RSWA).'
    ],
    exclusions: ['NREM uyurgezerlik, gece frontal lob epilepsisi ve ilaca bağlı sekonder RBD (SSRI, SNRI, mirtazapin, TSA sıkça tetikleyebilir!) ayırt edilmelidir.'],
    subtypesOrSpecifiers: ['İzole/İdiyopatik RBD (alfa-sinükleinopati prodromu!)', 'İlaç İlişkili RBD (antidepresanlar)', 'Nörodejeneratif (Lewy Cisimcikli Demans, Parkinson, MSA)'],
    differentialDiagnosis: [
      {
        condition: 'NREM Parasomniler vs Ağır Uyku Apnesi ("Pseudo-RBD")',
        distinguishingFeatures: 'İzole idiyopatik RBD olgularının uzun dönem takibinde %70-80\'inden fazlası Parkinson Hastalığı, Lewy Cisimcikli Demans (DLB) veya MSA gibi bir alfa-sinükleinopatiye dönüşebilmektedir — bu nedenle nörolojik izlem şarttır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Yatak odası güvenliği (keskin nesnelerin kaldırılması, yatak yüksekliğinin düşürülmesi, gerekirse ayrı yatak) + tetikleyici antidepresanın (SSRI/SNRI — bupropion RBD yapmaz/daha güvenlidir) gözden geçirilmesi.',
        levelOfEvidence: 'Birinci Basamak Güvenlik Önlemi (AASM 2023)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'AASM 2023 RBD Kılavuzu: İzole RBD\'de acil/ilk basamak seçenekler KLONAZEPAM (0.25–1 mg gece; yaşlı ve apnede düşme/sedasyon dikkat!) veya yüksek doz hızlı salımlı MELATONİN (3–12 mg gece — bilişsel/solunum güvenliği nedeniyle yaşlıda sıklıkla tercih edilir).',
        levelOfEvidence: 'AASM 2023 Koşullu Öneri (Klonazepam / Melatonin)'
      }
    ],
    clinicalPearls: [
      'Klinik psikofarmakoloji incisi: Bir orta-ileri yaş hastada SSRI veya venlafaksin başlandıktan sonra yatakta eşine yumruk/tekme atma ve bağırma başlarsa ilaca bağlı RBD düşünülmelidir (bupropion alternatifi değerlendirilir).'
    ],
    dsm5TrNotes: 'Tanı kesinliği için polisomnografi (REM atonisiz uyku) vurgulanır.',
    icd11Notes: 'ICD-11 (7B01.0) REM Uykusu Davranış Bozukluğu.',
    references: ['Howell M et al. AASM Clinical Practice Guideline for Management of REM Sleep Behavior Disorder (JCSM 2023)']
  },
  {
    id: 'nrem_arousal_parasomnia',
    name: 'NREM Uykusundan Uyanma Bozuklukları (Uyurgezerlik & Uyku Terörü)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '307.46 (F51.3 Uyurgezerlik | F51.4 Uyku Terörü)',
    icd11Code: '7B00',
    summary:
      'Gecenin ilk üçte birindeki derin yavaş dalga (N3) uykusundan tam uyanamama sonucu gelişen uyurgezerlik (somnambulizm) veya yoğun otonomik panik/çığlıkla giden uyku terörü epizodları.',
    durationRequired: 'Yineleyici tam uyanamama epizodları.',
    coreCriteria: [
      'Derin NREM uykusundan (genellikle gecenin ilk üçte biri) eksik uyanma: Uyurgezerlik (yataktan kalkıp yürüme, boş bakış, iletişim kuramama) VEYA Uyku Terörü (ani panik çığlığı, midriyazis, taşikardi, terleme, avutulamama).',
      'Epizod sırasında rüya imgelemi çok az/yoktur ve sabah olaya yönelik TAM AMNEZİ mevcuttur.'
    ],
    exclusions: ['Noktürnal epilepsi (kısa, basmakalıp, gecede çok kez olan motor nöbetler), REM davranış bozukluğu, alkol/Z-ilaçları (zolpidem uyku sürüşü/yeme parasomnisi!).'],
    subtypesOrSpecifiers: ['Uyurgezerlik (7B00.1)', 'Uyku İlişkili Yeme (SRED)', 'Uyku Terörü (7B00.2)', 'Konfüzyonel Uyanmalar (7B00.0)'],
    differentialDiagnosis: [
      {
        condition: 'Kabus Bozukluğu vs Noktürnal Frontal Lob Epilepsisi',
        distinguishingFeatures: 'Uyku terörü gecenin ilk 1/3\'ünde olur ve sabah hatırlanmaz; kabus gecenin son yarısında olur ve ayrıntıyla hatırlanır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Pencere/kapı kilitleme, zemin güvenliği, uyku yoksunluğunu ve alkol/zolpidemi önleme; çocuğu epizod sırasında zorla sarsarak uyandırmaya çalışmama (konfüzyon/agresyonu artırır, sakince yatağa yönlendirme).',
        levelOfEvidence: 'Birinci Basamak Güvenlik & Uyku Hijyeni'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Çocuklarda sık ve saatlik tahmin edilebilir epizodlarda "Planlı Uyandırma (Scheduled Awakenings)"; erişkinde dirençli yaralanma riskli olgularda düşük doz klonazepam veya BDT/hipnoz uzman merkezde düşünülür.',
        levelOfEvidence: 'Klinik Konsensüs'
      }
    ],
    clinicalPearls: [
      'Zolpidem gibi non-BZD Z-hipnotikler ve bazı psikotroplar (lityum + antipsikotik kombinasyonları) erişkinlerde de novo uyurgezerlik ve uyku-yeme davranışlarını tetikleyebilir!'
    ],
    dsm5TrNotes: 'DSM-5-TR Uyurgezerlik altında uyku ilişkili yeme ve uykuda seksüel davranış (sexsomnia) belirleyicilerini içerir.',
    icd11Notes: 'ICD-11 (7B00) NREM Uykudan Uyanma Bozuklukları alt kodlarını tanımlar.',
    references: ['DSM-5-TR', 'ICD-11 CDDR (7B00)', 'AASM Sleep Disorders Practice Reviews']
  }
];
