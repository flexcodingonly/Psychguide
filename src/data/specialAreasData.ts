export interface SpecialAreaSubtopic {
  id: string;
  title: string;
  category: 'Konsültasyon-Liyezon (CLP)' | 'Bağımlılık Psikiyatrisi' | 'Çocuk ve Ergen' | 'Geriatrik Psikiyatri' | 'Gebelik ve Emzirme' | 'Uyku Bozuklukları' | 'Nöropsikiyatri' | 'Adli Psikiyatri & Hukuk';
  summary: string;
  corePrinciples: string[];
  clinicalMatrix: {
    label: string;
    description: string;
    recommendation: string;
  }[];
  highYieldPearls: string[];
  legalOrProtocolReference: string;
}

export const SPECIAL_AREAS_DATA: SpecialAreaSubtopic[] = [
  {
    id: 'clp-medicine',
    title: 'Konsültasyon-Liyezon Psikiyatrisi (CLP)',
    category: 'Konsültasyon-Liyezon (CLP)',
    summary: 'Genel tıp servislerinde (dahiliye, cerrahi, yoğun bakım, onkoloji) yatan hastalarda psikiyatrik semptomların yönetimi, preoperatif değerlendirme, steroid psikozu ve kapasite değerlendirmesi.',
    corePrinciples: [
      'Organik dışlama her zaman birinci basamaktır (vital bulgular, enfeksiyon, elektrolit, oksijenasyon).',
      'İlaç seçiminde kardiyotoksisite (QTc), karaciğer/böbrek klerensi ve polifarmasi etkileşimleri gözetilmelidir.',
      'Aydınlatılmış onam ve tedaviye ret durumunda karar verme yeterliği spesifik olarak değerlendirilmelidir.'
    ],
    clinicalMatrix: [
      {
        label: 'Steroid Kaynaklı Psikoz / Mani',
        description: 'Yüksek doz kortikosteroid (Prednizolon >40 mg/gün) kullanımı sırasında gelişen akut mani, öfori veya paranoid psikoz.',
        recommendation: 'Mümkünse steroid dozu azaltılır. Semptomatik kontrol için düşük doz Atipik Antipsikotikler (Olanzapin 2.5-5 mg veya Risperidon 1 mg) ilk tercihtir.'
      },
      {
        label: 'Kardiyak Hastalık & Post-MI Depresyon',
        description: 'Miyokard enfarktüsü sonrası depresyon mortalite ve morbidite riskini belirgin artırır. QTc uzaması ve antiplatelet/antikoagülanlarla kanama etkileşimi gözetilmelidir.',
        recommendation: 'İlk tercih SERTRALİN (SADHART çalışması kardiyovasküler güvenlik verisi). Sitalopram ve essitalopramda yüksek dozlarda QTc uzaması sınırlarına uyulmalı; tüm SSRI\'larda antiplatelet ajanlarla GI kanama riski izlenmelidir.'
      },
      {
        label: 'Kanser ve Onkolojik Palyatif Bakım',
        description: 'Depresyon, anhedoni, iştahsızlık, ağrı ve bulantı tablosu.',
        recommendation: 'MİRTAZAPİN (iştah, bulantı ve uyku üzerine olumlu profili nedeniyle sık tercih edilir). Seçilmiş olgularda halsizlik ve psikomotor yavaşlama için düşük doz metilfenidat yalnızca kontrendikasyon dışlanarak ve uzman değerlendirmesiyle düşünülür.'
      }
    ],
    highYieldPearls: [
      'Karaciğer yetmezliği olan hastada benzodiazepin gerekiyorsa: L-O-T kuralı (Lorazepam, Oksazepam, Temazepam) - esas olarak hepatik glukuronidasyonla atılırlar; yine de ağır sirozda ensefalopati riski nedeniyle dikkatle ve düşük dozda kullanılmalıdır.',
      'Cerrahi öncesi Lityum yönetimi elektif/acil cerrahi türüne, böbrek fonksiyonuna ve anestezi konsültasyonuna göre bireyselleştirilir (elektif majör cerrahilerde sıvı kaybı ve nöromüsküler bloker etkileşimi nedeniyle genellikle 24-72 saat önce kesilmesi planlanır).'
    ],
    legalOrProtocolReference: 'Academy of Consultation-Liaison Psychiatry (ACLP) & EAPM Guidelines'
  },
  {
    id: 'addiction-psychiatry',
    title: 'Bağımlılık Psikiyatrisi & Toksikoloji',
    category: 'Bağımlılık Psikiyatrisi',
    summary: 'Alkol, opioid, kannabinoid ve stimülan kullanım bozukluklarında kanıta dayalı sürdürüm tedavileri, idrar tarama pencereleri ve nüks önleme farmakoterapileri.',
    corePrinciples: [
      'Bağımlılık biyopsikososyal kronik bir beyin hastalığıdır; biyolojik idame tedavileri (MAT) mortaliteyi en çok düşüren yaklaşımdır.',
      'İdrar toksikoloji sonuçları klinik tabloyla birlikte yorumlanmalıdır (yanlış pozitiflikler: örn. sertralin/benzodiazepin, efedrin/amfetamin).',
      'Nüks (relaps) durumlarında ceza yerine tedavi planı revizyonu esastır.'
    ],
    clinicalMatrix: [
      {
        label: 'Alkol Bağımlılığı Nüks Önleme',
        description: 'Detoksifikasyon sonrası aşermeyi (craving) azaltma ve alkolsüzlüğü sürdürme.',
        recommendation: '1. Tercih: AKAMPROSAT (3x666 mg, glutamat modülasyonu, KC yetmezliğinde güvenli) veya NALTREKSON (50 mg/gün oral, opioid kullanmıyorsa!). Karaciğer enzim yüksekliğinde Akamprosat tercih edilir.'
      },
      {
        label: 'Opioid Kullanım Bozukluğu İdamesi (MAT)',
        description: 'Eroin veya reçeteli/sentetik opioid bağımlılığında aşerme ve aşırı doz ölümünü önleme.',
        recommendation: 'BUPRENORFİN/NALOKSON (dilaltı). Parsiyel agonisttir; tavan etkisi solunum depresyonu riskini azaltır ancak tam yoksunluk bulguları başlamadan verilmesi ağır presipite (hızlandırılmış) yoksunluk tetikler. Fentanil gibi potent/lipofilik maruziyette mikro-indüksiyon protokolleri gerekebilir.'
      },
      {
        label: 'İdrarda Madde Saptanma Pencereleri',
        description: 'Rutin immunoassay idrar tarama testlerinde maddelerin pozitif kalma süreleri.',
        recommendation: 'Alkol (EtG): 24-72 saat; Benzodiazepinler: 3-30 gün (klorazepat/diazepam uzun kalır); Esrar (THC): Tek kullanımda 3 gün, kronik yoğun kullanımda 30 güne kadar; Amfetaminler: 2-4 gün; Kokain: 2-3 gün.'
      }
    ],
    highYieldPearls: [
      'Disülfiram (Antabus) başlanmadan önce hastanın son 12-24 saatte alkol almadığından kesinlikle emin olunmalı ve gizli alkol içeren maddeler (kolonya, sirke, öksürük şurubu) konusunda hasta bilgilendirilmelidir.',
      'Naltrekson alan bir hasta acil cerrahiye girerse standart opioid analjezikler yetersiz kalır; çok yüksek doz veya non-opioid multimodal anestezi gerektirir.'
    ],
    legalOrProtocolReference: 'ASAM (American Society of Addiction Medicine) & Sağlık Bakanlığı AMATEM Protokolü'
  },
  {
    id: 'child-adolescent',
    title: 'Çocuk ve Ergen Psikiyatrisi',
    category: 'Çocuk ve Ergen',
    summary: 'Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB), Otizm Spektrum Bozukluğu, Ergenlikte Depresyon/Anksiyete ve FDA SSRI "Black Box" intihar düşüncesi uyarısı yönetimi.',
    corePrinciples: [
      'Çocuk ve ergenlerde ilaç tedavisi daima aile eğitimi, okul yapılandırması ve psikoterapi ile birlikte yürütülmelidir.',
      'Stimülan tedavisi öncesinde mutlaka kardiyak öykü (ani ölüm, senkop) ve büyüme parametreleri (boy, kilo) kaydedilmelidir.',
      'Pediatrik grupta off-label ilaç kullanımında veli aydınlatılmış onamı yazılı olarak alınmalıdır.'
    ],
    clinicalMatrix: [
      {
        label: 'DEHB Farmakoterapisi',
        description: 'Okul işlevselliği, impulsivite ve dikkat dağınıklığı.',
        recommendation: '1. Tercih: METİLFENİDAT (Kısa veya uzun salınımlı preparatlar). Yanıtsızlık veya tike bağlı kısıtlılıkta non-stimülan ATOMOKSETİN (Türkiye\'de ruhsatlı erişim mevcut; guanfasin/lisdeksamfetamin için güncel Türkiye ruhsat ve geri ödeme durumu reçeteleme öncesi kontrol edilmelidir).'
      },
      {
        label: 'Ergen Depresyonu & SSRI "Black Box" Uyarısı',
        description: 'Çocuk, ergen ve genç erişkinlerde (<25 yaş) antidepresan başlangıç döneminde intihar düşüncesi/davranışında artış riski açısından yakın izlem gerekir.',
        recommendation: 'Pediatrik majör depresyonda FDA onaylı SSRI\'lar: FLUOKSETİN (≥8 yaş) ve ESSİTALOPRAM (≥12 yaş); pediatrik OKB\'de sertralin/fluoksetin/fluvoksamin yaş sınırlarına göre onaylıdır (Türkiye KÜB yaş ve endikasyon sınırları doğrulanmalıdır). İlk 4 haftada hasta ve aile yakın takip edilmelidir.'
      },
      {
        label: 'Otizmde İrritabilite ve Öfke Nöbetleri',
        description: 'Öz kıyım, saldırganlık ve şiddetli ajitasyon nöbetleri.',
        recommendation: 'FDA onaylı ajanlar: RİSPERİDON (≥5 yaş) ve ARİPİPRAZOL (≥6 yaş). Metabolik parametreler, kilo, lipid ve prolaktin düzenli izlenmelidir.'
      }
    ],
    highYieldPearls: [
      'Stimülanlar iştahı baskılayabilir; ilacın yemeklerle zamanlanması ve boy/kilo eğrisi takibi önemlidir. Hafta sonu "ilaç tatilleri" rutin değildir; yalnızca klinisyen ve aile tarafından bireyselleştirilerek planlanır.',
      'Ergenlerde bipolar bozukluk sıklıkla depresif atakla başlar; aile öyküsü pozitif olan bir ergene SSRI başlarken manik kayma riski çok yakından izlenmelidir.'
    ],
    legalOrProtocolReference: 'AACAP Practice Parameters & TİTCK Pediatrik KÜB Sınırları'
  },
  {
    id: 'geriatric-psychiatry',
    title: 'Geriatrik Psikiyatri & Demans',
    category: 'Geriatrik Psikiyatri',
    summary: 'Yaşlı popülasyonda farmakokinetik değişiklikler, Beers Kriterleri, Antikolinerjik Bilişsel Yük (ACB), Demansın Davranışsal ve Psikolojik Belirtileri (BPSD).',
    corePrinciples: [
      '"Start Low, Go Slow, but Aim High Enough": Başlangıç dozu genç yetişkin dozunun 1/3 - 1/2\'si olmalı, titrasyon yavaş yapılmalı ancak hedeflenen terapötik doza ulaşılmalıdır.',
      'Antikolinerjik yük bilişsel yıkımı ve düşme riskini katlar; antikolinerjik ilaçlar en aza indirilmelidir.',
      'Demans hastalarında antipsikotiklerin kardiyovasküler/serebrovasküler olay ve mortalite riskini (Black Box Warning) artırdığı hasta yakınıyla paylaşılmalıdır.'
    ],
    clinicalMatrix: [
      {
        label: 'Demansın Davranışsal Belirtileri (BPSD)',
        description: 'Alzheimer veya vasküler demansta şiddetli ajitasyon, şüphecilik ve kendine/çevreye zarar riski.',
        recommendation: 'Önce non-farmakolojik çevresel ve ağrı/enfeksiyon odaklı müdahale esastır. İlaç zorunluysa düşük doz Risperidon (kısa süreli) düşünülebilir; Brekspiprazol ABD\'de Alzheimer ajitasyonu için FDA onaylıdır ancak demans ilişkili psikoz/ajitasyonda tüm antipsikotikler gibi Boxed Mortality Warning taşır ve Türkiye ruhsat/erişilebilirlik durumu klinik olarak kontrol edilmelidir.'
      },
      {
        label: 'Yaşlıda Antidepresan Seçimi',
        description: 'Hiponatremi (SIADH), antikolinerjik yük ve düşme riski en aza indirilmelidir.',
        recommendation: 'İlk seçenekler arasında ESSİTALOPRAM (QTc sınırlarına uyularak, yaşlıda maksimum 10 mg/gün) veya SERTRALİN yer alır. İştahsızlık ve uyku sorunu eşlik ediyorsa MİRTAZAPİN düşünülebilir. Hiponatremi için ilk 2-4 haftada serum sodyumu izlenmelidir.'
      },
      {
        label: 'Beers Kriterlerine Göre Kaçınılacaklar',
        description: 'Yaşlılarda yüksek riskli psikotropik ilaçlar.',
        recommendation: 'Trisiklik antidepresanlar (Amitriptilin vb.), antikolinerjikler (Biperiden), kısa ve uzun etkili tüm benzodiazepinler ile Z-ilaçlar (düşme, kalça kırığı, deliryum ve kognitif bozulma riski nedeniyle).'
      }
    ],
    highYieldPearls: [
      'Lewy Cisimli Demansı veya Parkinson Demansı olan bir yaşlıya Haloperidol gibi tipik antipsikotik verilmesi ÖLÜMCÜL AKUT AKİNEZİ ve nöroleptik duyarlılık reaksiyonuna yol açar.',
      'Geriatride ani başlayan davranış değişikliği daima idrar yolu enfeksiyonu veya kabızlık (fekal impaksiyon) taranmasını gerektirir.'
    ],
    legalOrProtocolReference: 'AGS Beers Criteria 2023 & IPA (International Psychogeriatric Association) Guidelines'
  },
  {
    id: 'perinatal-pregnancy',
    title: 'Perinatal Psikiyatri (Gebelik ve Emzirme)',
    category: 'Gebelik ve Emzirme',
    summary: 'Gebelikte psikotrop kullanımı, organogenez dönemi riskleri, teratojenite, neonatal adaptasyon sendromu, emzirme güvenliği ve postpartum psikoz acili.',
    corePrinciples: [
      'Risk-fayda dengesi altta yatan hastalığın şiddetine, ilacın farmakolojik profiline ve gebelik dönemine göre bireysel olarak değerlendirilir; tedavi edilmemiş hastalığın her durumda ilaç tedavisinden daha riskli olduğu genellenmemelidir.',
      'Monoterapi ve en düşük etkili doz esastır; çoklu ilaç kombinasyonlarından kaçınılmalıdır.',
      'Valproat gebelikte KESİNLİKLE KONTRENDİKEDİR (nöral tüp defekti ve IQ kaybı).'
    ],
    clinicalMatrix: [
      {
        label: 'Gebelikte Antidepresan Seçimi',
        description: 'Majör depresyon ve anksiyete bozukluğu idamesi.',
        recommendation: 'En fazla güvenlik verisi birikimi olan ajanlar arasında SERTRALİN ve SİTALOPRAM bulunur (hastanın önceden yanıt verdiği ilaca devam etmek de klinik kararda önem taşır). Paroksetin konjenital kardiyak risk şüphesi nedeniyle genellikle ilk basamakta tercih edilmez. Doğum sonrası geçici Neonatal Adaptasyon Sendromu için yenidoğan izlemi planlanmalıdır.'
      },
      {
        label: 'Bipolar Bozukluk ve Lityum Yönetimi',
        description: 'Ebstein anomalisi mutlak riski tarihsel tahminlerin aksine düşüktür; ancak 1. trimesterde riske karşı yüksek nüks riski dengelenmelidir.',
        recommendation: 'Yüksek nüks riskli bipolar gebede multidisipliner kararla lityuma devam edilebilir. İkinci trimesterde (16-20. haftalarda) detaylı Fetal Ekokardiyografi ve anomali taraması önerilir. Doğum yaklaşınca dehidratasyon ve renal klirens değişimi nedeniyle lityum düzeyi sıkı izlenmeli, doz doğuma yakın azaltılmalı veya kadın doğum/anestezi ile geçici kesim planlanmalıdır.'
      },
      {
        label: 'Emzirme Dönemi Güvenliği',
        description: 'Anne sütüne geçen rölatif bebek dozu (RID - Relative Infant Dose) ve ilaç-özgü NIH LactMed güvenliği.',
        recommendation: 'RID < %10 genel bir referans eşiği olmakla birlikte RID tek başına emzirme güvenliğini belirlemez; bebek kliniği, farmakokinetik ve NIH LactMed verileri birlikte değerlendirilir (ör. lamotrijinde RID >%10 çıkabildiği için bebek yakından izlenmelidir). SERTRALİN emzirmede en çok veri birikimi olan tercihlerdendir. KLOZAPİN agranülositoz riski nedeniyle emzirmede kontrendikedir; LİTYUM bebekte renal/tiroid riskleri nedeniyle genel olarak önerilmez veya yalnızca çok sıkı pediatrik ve serum düzey takibiyle uzman eşliğinde değerlendirilir.'
      },
      {
        label: 'Postpartum Psikoz (Tıbbi Acil)',
        description: 'Doğum sonrası ilk 2-4 haftada akut başlangıçlı konfüzyon, delüzyonel inançlar ve infantisit/özkıyım riski.',
        recommendation: 'HAYATİ ACİLDİR. Anne ve bebeğin güvenliğinin sağlanması (gözetimli temas / gerektiğinde güvenli ayrılma), acil psikiyatri yatışı, atipik antipsikotikler ve lityum. Ağır, katatonik veya dirençli olgularda EKT yüksek etkinlikli temel tedavi seçeneğidir.'
      }
    ],
    highYieldPearls: [
      'Valproat doğurganlık potansiyeli olan bireylerde Gebelik Önleme Programı (PPP) olmadan kullanılmamalıdır (yüksek majör malformasyon ve nörogelişimsel bozukluk riski). Güncel EMA/MHRA uyarıları erkek hastalarda da çocuk sahibi olmadan önceki 3 ay boyunca üreme önlemleri önermektedir.',
      'Gebeliğin 3. trimesterinde plazma hacmi ve renal klirens arttığı için lityum veya bazı antidepresan kan düzeyleri düşebilir; doz ayarı gerekebilir, doğum sonrasında toksisiteyi önlemek için kan düzeyi kontrol edilerek doz hızla güncellenmelidir.'
    ],
    legalOrProtocolReference: 'ACOG Clinical Practice Guideline No. 5 (2023) & NIH LactMed'
  },
  {
    id: 'sleep-disorders',
    title: 'Uyku Bozuklukları & İnsomni Algoritması',
    category: 'Uyku Bozuklukları',
    summary: 'Kronik insomni tanı ve tedavisi, BDT-I (İnsomni Bilişsel Davranışçı Terapisi), hipnotik ilaçların rasyonel kullanımı ve huzursuz bacaklar sendromu.',
    corePrinciples: [
      'Kronik insomnide birinci basamak kanıta dayalı standart tedavi BDT-I\'dir (CBT-I); ilaçlar yalnızca kısa süreli tamamlayıcı destek olmalıdır.',
      'Uyku hijyeni tek başına yeterli bir tedavi değildir; uyku kısıtlaması (bipolar bozukluk, nöbet öyküsü, tedavi edilmemiş uyku apnesi veya düşme riskinde modifiye edilerek) ve stimulus kontrolü gereklidir.',
      'Sedatif benzodiazepinler ve Z-ilaçlar tolerans, rebound insomni, düşme ve bilişsel risk taşır.'
    ],
    clinicalMatrix: [
      {
        label: 'Kronik İnsomni Tedavi Basamakları',
        description: 'Haftada en az 3 gece, 3 aydan uzun süren uykuya dalamama veya sürdürememe.',
        recommendation: '1. Basamak: BDT-I (Yatakta kalış penceresi, uyuyamayınca yataktan çıkma). 2. Basamak: Kısa süreli veya eşlik eden duruma göre seçenekler (Trazodon kronik insomnide endikasyon dışıdır ve AASM kılavuzları rutin kronik insomni tedavisinde önermez; Mirtazapin veya melatonin agonistleri komorbiditeye göre değerlendirilir).'
      },
      {
        label: 'Huzursuz Bacaklar Sendromu (RLS / Willis-Ekbom)',
        description: 'İstirahatle artan, hareketle azalan bacaklarda karşı konulmaz hareket ettirme isteği.',
        recommendation: 'Serum Ferritin ve Transferrin Satürasyonu kontrolü (Ferritin ≤75-100 mcg/L veya TSAT <%20 ise uygun demir preparatı [oral vs IV] ve uygulama yolu seçilerek demir replasmanı temeldir). Güncel AASM/IRLSSG kılavuzuna göre farmakoterapide birinci basamak: Alfa-2-delta ligandları (Gabapentin veya Pregabalin). Dopamin agonistleri augmentasyon (semptomların şiddetlenmesi ve erkene kayması) riski nedeniyle artık standart ilk basamakta önerilmemektedir.'
      },
      {
        label: 'REM Uykusu Davranış Bozukluğu (RBD)',
        description: 'Rüyaları yaşama (rüya sırasında tekmeleme, yumruklama), REM atonisinin kaybı.',
        recommendation: 'Sinükleinopati (Parkinson, Lewy Cisimli Demans) öncüsü olabilir; güvenli uyku ortamı şarttır. Tedavi: Düşük doz KLONAZEPAM (düşme/apne dikkat edilerek) veya MELATONİN (3 - 10 mg; yaşlıda genellikle daha iyi tolere edilir).'
      }
    ],
    highYieldPearls: [
      'SSRI ve SNRI\'lar huzursuz bacaklar sendromunu (RLS) ve periyodik bacak hareketlerini (PLMD) tetikleyebilir veya şiddetlendirebilir.',
      'Mirtazapinin sedatif etkisi düşük dozlarda (7.5 - 15 mg, belirgin H1 blokajı) klinik olarak daha ön planda hissedilebilir; yüksek dozlarda noradrenerjik aktivite artışı sedasyonu dengeleyebilir.'
    ],
    legalOrProtocolReference: 'AASM Clinical Practice Guidelines (2017 Insomni / 2025 RLS Güncellemesi)'
  },
  {
    id: 'neuropsychiatry',
    title: 'Nöropsikiyatri & Organik Sendromlar',
    category: 'Nöropsikiyatri',
    summary: 'Frontal lob sendromları, İnme Sonrası Depresyon (PSD), Parkinson Hastalığı Psikozu, Temporal Lob Epilepsisi ve Normal Basınçlı Hidrosefali.',
    corePrinciples: [
      'Geç yaşta (>40 yaş) ilk kez ortaya çıkan psikoz veya kişilik değişikliğinde sekonder tıbbi, nörolojik, metabolik, otoimmün ve ilaca bağlı nedenler kapsamlı biçimde araştırılmalıdır.',
      'Fokal nörolojik defisit, istemsiz hareketler ve kognitif disfonksiyon detaylı taranmalıdır.',
      'Nörodejeneratif hastalıklarda standart antipsikotik dozları tolere edilemez; minimal dozlar kullanılmalıdır.'
    ],
    clinicalMatrix: [
      {
        label: 'Parkinson Hastalığı Psikozu (PDP)',
        description: 'Dopaminerjik tedavi altındaki Parkinson hastasında gelişen görsel varsanılar ve persekütuar sanrılar.',
        recommendation: 'Motor tabloyu kötüleştirmeden ilk olarak antiparkinson ilaçların gözden geçirilmesi ve organik nedenlerin dışlanması gerekir. ABD\'de FDA onaylı PİMAVANSERİN seçici 5-HT2A invers agonistidir; ancak Türkiye\'de ruhsatlı/mevcut değildir (EMA onayı da yoktur). Türkiye klinik pratiğinde motor semptomları en az bozan düşük doz KETİAPİN veya kan sayımı takibiyle çok düşük doz KLOZAPİN kullanılır; tipik antipsikotikler ve risperidon/olanzapinden kaçınılır.'
      },
      {
        label: 'İnme Sonrası Depresyon (Post-Stroke Depression)',
        description: 'Serebrovasküler olay sonrası hastaların önemli bir bölümünde gelişen ve rehabilitasyon sürecini olumsuz etkileyen tablo.',
        recommendation: 'Tanı almış İnme Sonrası Depresyonda (PSD) SSRI tedavisi depresif belirtileri düzeltmede etkilidir. Ancak FOCUS, AFFINITY ve EFFECTS büyük randomize kontrollü çalışmaları, depresyon tanısı olmayan inme hastalarında motor iyileşmeyi/nöroplastisiteyi artırmak için rutin profilaktik SSRI başlanmasının fonksiyonel iyileşme sağlamadığını ve kemik kırığı/kanama riskini artırdığını göstermiştir.'
      },
      {
        label: 'Normal Basınçlı Hidrosefali (NPH / Hakim Triadı)',
        description: 'Triad: 1. Yürüme bozukluğu (manyetik/apraksik), 2. İdrar inkontinansı, 3. Subkortikal demans.',
        recommendation: 'Tanı: Kraniyal MRG (ventrikülomegali, Evans indeksi >0.3) ve Lomber Ponksiyon Tap Testi (30-50 ml BOS boşaltımı sonrası yürümenin değerlendirilmesi). Tedavi: Uygun olgularda şant cerrahisi.'
      }
    ],
    highYieldPearls: [
      'Orbitofrontal korteks lezyonları disinhibisyon ve fevri davranışlara yol açarken; Dorsolateral prefrontal korteks lezyonları apati, yürütücü işlev bozukluğu ve planlama kaybı yapar.',
      'Anti-NMDA Reseptör Ensefaliti: Genç kadınlarda ani başlayan psikoz, katatoni, ajitasyon, otonom instabilite ve hipoventilasyon ile seyreder. Over teratomu taranmalıdır.'
    ],
    legalOrProtocolReference: 'BNPA, MDS Evidence-Based Review & FOCUS/AFFINITY/EFFECTS Trials'
  },
  {
    id: 'forensic-psychiatry',
    title: 'Adli Psikiyatri ve Türk Hukuk Mevzuatı',
    category: 'Adli Psikiyatri & Hukuk',
    summary: 'Türk Medeni Kanunu (TMK) vesayet ve kısıtlama maddeleri, TMK 432 koruma amacıyla özgürlüğün kısıtlanması, Türk Ceza Kanunu (TCK) m. 32 ceza sorumluluğu ve resmi raporlama ilkeleri.',
    corePrinciples: [
      'Hekim hukuki kısıtlama veya zorunlu yerleştirme karar makamı değildir; tıbbi bulguları ve değerlendirmeyi bildirir, kararı yetkili mahkeme verir.',
      'Vesayet altına alma (kısıtlama) için resmi sağlık kurulu raporu ve mahkeme kararı şarttır (TMK 409).',
      'Koruma amacıyla özgürlüğün kısıtlanması (zorunlu yatış) yalnızca hastanın kendine veya çevreye ağır tehlike oluşturduğu ve başka çare kalmadığı hallerde TMK 432 kapsamında yargı kararıyla uygulanır.'
    ],
    clinicalMatrix: [
      {
        label: 'TMK Madde 405 (Akıl Hastalığı / Zayıflığı Nedeniyle Kısıtlama)',
        description: 'İşlerini göremeyen, sürekli yardım gereken veya başkalarının güvenliğini tehlikeye sokan ergin kişi kısıtlanır.',
        recommendation: 'Klinik MSE\'de yönelim, gerçeği değerlendirme, karar verme kapasitesi ve hastalığın sürekliliği belgelenmelidir.'
      },
      {
        label: 'TMK Madde 432 (Koruma Amacıyla Özgürlüğün Kısıtlanması)',
        description: 'Akıl hastalığı, akıl zayıflığı, alkol veya uyuşturucu madde bağımlılığı nedeniyle toplum için tehlike oluşturan ve bakımı başka türlü sağlanamayan kişinin kuruma yerleştirilmesi.',
        recommendation: 'TMK 432 uyarınca koruma amacıyla özgürlüğü kısıtlayıcı yerleştirme kararı verme yetkisi Sulh Hukuk Mahkemesine aittir. Acil serviste akut yaşamsal tehlike durumunda acil tıbbi müdahale ve güvenlik önlemleri uygulanarak vakit kaybetmeden Sulh Hukuk Mahkemesine bildirim yapılır.'
      },
      {
        label: 'TCK Madde 32 (Ceza Sorumluluğu)',
        description: '1. Fıkra: İşlediği fiilin hukuki anlam ve sonuçlarını algılayamayan veya bu fiille ilgili davranışlarını yönlendirme yeteneği önemli derecede azalmış kişiye ceza verilmez; TCK 57 uyarınca yüksek güvenlikli sağlık kurumlarında koruma ve tedavi uygulanır (2. fıkrada ise kısmi azalma durumunda indirimli ceza/güvenlik tedbiri değerlendirilir).',
        recommendation: 'Fiil anında psikotik veya ağır akıl hastalığı bulgularının algılama/yönlendirme yeteneğine etkisi (illiyet bağı) adli psikiyatrik muayene ile incelenir.'
      }
    ],
    highYieldPearls: [
      'TCK Madde 34: İradi olarak alınan alkol veya uyuşturucu madde etkisi altında işlenen suçlarda kusur yeteneğini ortadan kaldıran geçici neden hükmü uygulanmaz.',
      'Resmi raporlarda "Hasta vesayet altına alınmalıdır" gibi yargısal emir dili yerine; "Hastalığı nedeniyle kendi işlerini görecek durumda olmadığı, fiil ehliyetini etkileyen durumun tıbben bulunduğu ve TMK ilgili hükümleri kapsamında mahkemece değerlendirilmesinin uygun olduğu" şeklinde klinik görüş bildirilmelidir.'
    ],
    legalOrProtocolReference: 'Türk Medeni Kanunu (4721 sayılı Kanun) & Türk Ceza Kanunu (5237 sayılı Kanun)'
  }
];
