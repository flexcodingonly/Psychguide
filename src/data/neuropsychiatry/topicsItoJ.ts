import type { NeuropsychTopic } from './types';

export const NEUROPSYCH_TOPICS_I_TO_J: NeuropsychTopic[] = [
  // =========================================================================
  // CATEGORY I — Sleep-Wake & Circadian Neurobiology (8 topics)
  // =========================================================================
  {
    id: 'np-i1',
    categoryId: 'I',
    code: 'I.01',
    trSlug: 'rem-uyku-davranis-bozuklugu-rbd',
    enSlug: 'rem-sleep-behavior-disorder-synucleinopathy-prodrome',
    titleTr: 'REM Uyku Davranış Bozukluğu (RBD) ve Alfa-Sinükleinopati Prodromu',
    titleEn: 'REM Sleep Behavior Disorder (RBD) & Alpha-Synucleinopathy Prodrome',
    subtitleTr: 'REM atonisi kaybı, rüya canlandırma, antidepresanla tetiklenme ve uzun dönem nörolojik izlem',
    subtitleEn: 'Loss of REM atonia, dream enactment, antidepressant unmasking, and synucleinopathy risk',
    summaryTr:
      'REM uyku davranış bozukluğu (RBD), normalde REM uykusu sırasında görülmesi gereken kas atonisinin kaybolması sonucu kişinin canlı, genellikle savunmacı rüyalarını yumruk atma, tekmeleme veya bağırma şeklinde fiziksel olarak canlandırmasıdır. İdiyopatik/izole RBD, alfa-sinükleinopatilerin (Parkinson hastalığı, Lewy cisimcikli demans, MSA) en güçlü prodromal belirteçlerinden biridir (%80’in üzerinde uzun dönem fenokonversiyon); ayrıca SSRI/SNRI/venlafaksin kullanımı altta yatan yatkınlığı erkenden açığa çıkarabilir.',
    summaryEn:
      'REM sleep behavior disorder (RBD) results from loss of normal REM muscle atonia, causing patients to physically enact vivid, often defensive or combative dreams through punching, kicking, or vocalizing. Isolated RBD represents one of the strongest prodromal markers of alpha-synucleinopathies (Parkinson disease, DLB, multiple system atrophy), while SSRIs, SNRIs, and TCAs frequently unmask or precipitate RBD.',
    neurobiologyTr:
      'Sublaterodorsal tegmental çekirdek (SLD) ve ventromedial medulla glutamaterjik/GABAerjik REM-atoni devrelerinin erken sinüklein dejenerasyonu; serotonerjik/noradrenerjik antidepresanlar da pontin motor inhibisyonu baskılayarak REM atonisi kaybını artırabilir.',
    neurobiologyEn:
      'Early neurodegeneration within pontomedullary REM-atonia generators (sublaterodorsal nucleus and ventromedial medulla); serotonergic and noradrenergic antidepressants can pharmacologically increase muscle tone during REM sleep.',
    clinicalFeaturesTr: [
      'Gecenin ikinci yarısında (REM yoğunluğunun arttığı sabaha karşı saatlerde) yoğunlaşan rüya canlandırma hareketleri ve bağırma.',
      'Hasta uyandırıldığında hızla oryante olur ve tehditkâr rüyayı net biçimde hatırlar (uyurgezerlikten önemli fark!).',
      'Koku kaybı (hipozmi), kabızlık ve ortostatik düşme eğilimi ile birliktelik.'
    ],
    clinicalFeaturesEn: [
      'Dream-enactment movements and shouting clustering in the second half of the night when REM periods lengthen.',
      'Rapid post-awakening alertness with vivid recall of a congruent chase/defense dream (unlike NREM parasomnias).',
      'Frequent prodromal non-motor companions: hyposmia, chronic constipation, and mild orthostatic hypotension.'
    ],
    differentialDiagnosisTr: [
      'NREM parasomnileri (uyurgezerlik, gece terörü — gecenin ilk üçte birinde, amneziyle ve yavaş dalga uykusundan çıkar)',
      'Şiddetli obstrüktif uyku apnesi ("pseudo-RBD" — apne uyanmalarında çırpınma!)',
      'Nokturnal frontal lob epilepsisi ve TSSB travma kabusları'
    ],
    differentialDiagnosisEn: [
      'NREM parasomnias (sleepwalking, sleep terrors—typically first third of night with morning amnesia)',
      'Severe obstructive sleep apnea ("pseudo-RBD" arousal movements following apneas)',
      'Sleep-related hypermotor epilepsy or PTSD-associated trauma enactment'
    ],
    workupAndBiomarkersTr: [
      'Altın standart tanı için video-polisomnografi (vPSG): REM uykusunda artmış tonik/fazik EMG aktivitesi (RSWA) saptanmalı ve OSA dışlanmalıdır.',
      'Klinik öyküde tüm serotonerjik/noradrenerjik antidepresanlar ve beta-bloker maruziyeti sorgulanır; eşlik eden parkinsonizm, kognitif değişim ve otonomik bulgular taranır.'
    ],
    workupAndBiomarkersEn: [
      'Video-polysomnography (vPSG) is mandatory for definitive diagnosis, demonstrating REM sleep without atonia (RSWA) and excluding OSA-induced pseudo-RBD.',
      'Audit antidepressants (SSRIs, venlafaxine, mirtazapine, TCAs) and screen baseline motor, olfactory, and cognitive status.'
    ],
    redFlagsTr: [
      'Partnerde veya hastada ciddi travma/kırık riski ("düşüp yatak başlığına çarpma") acil yatak odası güvenliği gerektirir.',
      'İzole RBD hastasında antipsikotik veya klasik D2 blokeri seçilirken gizli DLB/sinükleinopati riski nedeniyle yüksek duyarlılık unutulmamalıdır.'
    ],
    redFlagsEn: [
      'Partner/patient physical injury from dream enactment warrants immediate bedroom environmental modifications.',
      'Recognize elevated neuroleptic sensitivity risk if psychiatric pharmacotherapy is later needed in patients with RBD.'
    ],
    managementHierarchyTr: [
      '1. Yatak odası güvenliği (zorunlu): Keskin eşyaları kaldır, yastık bariyeri/alçak yatak kullan, gerekirse geçici ayrı uyuma düzeni.',
      '2. Tetikleyici ilaçların (mümkünse SSRI/SNRI yerine bupropion gibi REM atoni dostu alternatiflere geçiş veya doz azaltımı) gözden geçirilmesi.',
      '3. Farmakoterapi: Melatonin (3–12 mg akşam — yüksek güvenlik profili sayesinde ilk tercih) veya düşük doz klonazepam (0.25–1 mg — ancak bilişsel etkilenme, düşme ve tedavi edilmemiş OSA varsa dikkatle).'
    ],
    managementHierarchyEn: [
      '1. Essential bedroom safety engineering (padded edges, remove breakables/weapons, lower mattress, separate beds if needed).',
      '2. Review and adjust aggravating antidepressants where clinically feasible (bupropion generally preserves REM atonia better than SSRIs/SNRIs).',
      '3. Pharmacotherapy: Immediate-release melatonin (3–12 mg bedtime; preferred safety profile) or cautious low-dose clonazepam (avoid/use extreme caution in untreated OSA, gait instability, or cognitive decline).'
    ],
    clinicalPearlsTr: [
      'Genç bir hastada antidepresan başlandıktan sonra rüya canlandırma başlarsa sadece ilaca bağlı olmayabilir; bu hastalar altta yatan uzun dönem sinükleinopati yatkınlığı taşıyabilir ve takip edilmelidir.',
      'Prognoz bilgisinin paylaşılması hastanın otonomisine ve nöroloji danışmanlığına saygılı, kaygıyı tırmandırmayan açık klinik iletişimle yapılmalıdır.'
    ],
    clinicalPearlsEn: [
      'Antidepressant-triggered RBD often unmasks an underlying latent vulnerability rather than representing a purely benign drug quirk.',
      'Always rule out severe sleep apnea via vPSG before prescribing clonazepam for suspected RBD.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: REM Uykusu Davranış Bozukluğu · ICD-11: 7B01.0',
    icdDsmFramingEn: 'DSM-5-TR: Rapid Eye Movement Sleep Behavior Disorder · ICD-11: 7B01.0',
    references: [
      'Howell M et al. — AASM Clinical Practice Guideline for Management of REM Sleep Behavior Disorder (JCSM)',
      'Postuma RB et al. — Risk and predictors of dementia and parkinsonism in idiopathic REM sleep behaviour disorder (Brain)'
    ],
    crossLinks: [
      { labelTr: 'Lewy Cisimcikli Demans', labelEn: 'Dementia with Lewy Bodies', portal: 'neuropsychiatry', targetId: 'np-a3' },
      { labelTr: 'OSA Nörokognitif Taklidi', labelEn: 'OSA Cognitive Mimicry', portal: 'neuropsychiatry', targetId: 'np-i5' }
    ]
  },
  {
    id: 'np-i2',
    categoryId: 'I',
    code: 'I.02',
    trSlug: 'narkolepsi-ve-hipokretin-oreksin-norobiyolojisi',
    enSlug: 'narcolepsy-and-hypocretin-orexin-neurobiology',
    titleTr: 'Narkolepsi Tip 1/2 ve Hipokretin (Oreksin) Nörobiyolojisi',
    titleEn: 'Narcolepsy Type 1 & Type 2: Hypocretin/Orexin Neurobiology',
    subtitleTr: 'Katapleksi, hipnagojik halüsinasyonlar, şizofreni/konversiyon yanlış tanıları ve REM uykusu',
    subtitleEn: 'Cataplexy, hypnagogic hallucinations, psychosis/FND misdiagnosis, and sleep-onset REM',
    summaryTr:
      'Narkolepsi Tip 1 (NT1), lateral hipotalamustaki oreksin/hipokretin üreten nöronların (büyük olasılıkla HLA-DQB1*06:02 ilişkili otoimmün) kaybıyla oluşan; gündüz dayanılmaz uyku atakları, katapleksi (gülme veya yoğun duyguyla tetiklenen ani iki taraflı kas tonusu kaybı), uyku paralizisi ve canlı hipnagojik/hipnopompik halüsinasyonlarla giden bir merkezi hipersomnidir. Özellikle canlı işitsel/dokunsal uyku halüsinasyonları nedeniyle genç hastalarda yıllarca yanlışlıkla şizofreni veya katapleksi yüzünden FND/epilepsi tanısı alabilir.',
    summaryEn:
      'Narcolepsy Type 1 (NT1) is caused by selective loss of lateral hypothalamic hypocretin (orexin) neurons—strongly linked to HLA-DQB1*06:02 autoimmune susceptibility—yielding excessive daytime sleepiness, cataplexy (emotion-triggered transient bilateral loss of postural tone with preserved consciousness), sleep paralysis, and vivid hypnagogic/hypnopompic hallucinations. Misdiagnosis as schizophrenia, depression, or functional drop attacks is remarkably common.',
    neurobiologyTr:
      'Lateral hipotalamik hipokretin-1/2 nöronlarının kaybı, uyanıklık-uyku "flip-flop" anahtarının kararsızlaşmasına ve REM fizyolojisinin (atoni + rüya imgelemi) doğrudan uyanıklığa sızmasına yol açar.',
    neurobiologyEn:
      'Loss of lateral hypothalamic orexin stabilization destabilizes the sleep-wake flip-flop switch, allowing REM phenomena (muscle atonia and dream imagery) to intrude abruptly into wakefulness.',
    clinicalFeaturesTr: [
      'Katapleksi (NT1 için özgül): Kahkaha, sürpriz veya öfke anında bilincin TAMAMEN açık kalmasına karşın dizlerde boşalma, çene/yüz sarkması veya tüm vücutta geçici felç (saniyeler-2 dk).',
      'Hipnagojik/hipnopompik halüsinasyonlar: Uykuya dalarken veya uyanırken odada birini görme/duyma ya da göğüste baskı hissi (çok canlı, çoklu duyusal, uyanıklıkla sınırlı).',
      'Narkolepsi Tip 2: Katapleksi ve BOS hipokretin düşüklüğü yoktur; gündüz aşırı uyuklama + MSLT’de erken REM başlangıcı bulunur.'
    ],
    clinicalFeaturesEn: [
      'Cataplexy (pathognomonic for NT1): brief (seconds to 2 min) symmetric weakness triggered by laughter or excitement with FULLY preserved consciousness and memory.',
      'Hypnagogic/hypnopompic hallucinations and sleep paralysis: multisensory sleep-wake transition intrusions distinct from waking auditory verbal hallucinations.',
      'High rates of comorbid anxiety, depression, fragmented nocturnal sleep, and automatic behaviors.'
    ],
    differentialDiagnosisTr: [
      'İlk epizod şizofreni (şizofrenide halüsinasyonlar gün boyu sürer ve katapleksi/uyku geçişi yoktur)',
      'Senkop, atonik epilepsi veya fonksiyonel düşme atakları (kataplekside bilinç korunur ve gülme tetikleyicisi öndedir)',
      'Obstrüktif uyku apnesi veya kronik uyku yoksunluğu (MSLT öncesi 2 haftalık yeterli uyku günlüğü/aktigrafi şarttır!)'
    ],
    differentialDiagnosisEn: [
      'Schizophrenia spectrum psychosis (lacks sleep-boundary gating, cataplexy, and nocturnal SOREMPs)',
      'Syncope, atonic seizures, or FND drop attacks',
      'Sleep apnea or chronic insufficient sleep syndrome (must be excluded prior to MSLT)'
    ],
    workupAndBiomarkersTr: [
      'Gece Polisomnografi (PSG) ardından Çoklu Uyku Latansı Testi (MSLT): Ortalama uyku latansı <=8 dakika ve >=2 Uyku Başlangıçlı REM Dönemi (SOREMP).',
      'BOS hipokretin-1 düzeyi (<=110 pg/mL NT1 için tanısal altın standart); HLA-DQB1*06:02 yardımcıdır ancak toplumda sık olduğu için tek başına tanı koydurmaz.'
    ],
    workupAndBiomarkersEn: [
      'Overnight PSG followed by Multiple Sleep Latency Test (MSLT): mean sleep latency <=8 min and >=2 SOREMPs (including nocturnal REM <=15 min).',
      'CSF hypocretin-1 <=110 pg/mL establishes NT1 definitively; HLA-DQB1*06:02 lacks standalone specificity.'
    ],
    redFlagsTr: [
      'MSLT testi öncesi hastanın kullandığı antidepresanların (SSRI/SNRI/TKA) REM uykusunu baskıladığı için mümkünse (psikiyatrik güvenlikle) 2 hafta önceden kesilmesi gerekir — aksi halde yalancı negatif MSLT çıkar; ancak ani kesilmede rebound katapleksi ("status cataplecticus") gelişebilir!',
      'Tedavisiz narkolepside trafik ve iş kazası riski yüksektir.'
    ],
    redFlagsEn: [
      'Abrupt withdrawal of venlafaxine/SSRIs/TCAs before MSLT can precipitate status cataplecticus—taper carefully with sleep medicine supervision.',
      'Mandate driving risk counseling until daytime wakefulness is stably controlled.'
    ],
    managementHierarchyTr: [
      'Non-farmakolojik: Planlı kısa gündüz şekerlemeleri (15–20 dk), tutarlı uyku saatleri ve destek grupları.',
      'Gündüz uyanıklık: Modafinil, armodafinil, pitolisant (H3 ters agonisti), solriamfetol veya metilfenidat/amfetaminler.',
      'Katapleksi & parçalı gece uykusu: Sodyum oksibat / düşük sodyumlu oksibat (solunum depresyonu ve alkol/sedatif kontrendikasyonlarıyla!), pitolisant veya REM baskılayıcı düşük doz venlafaksin/fluoksetin/klomipramin.'
    ],
    managementHierarchyEn: [
      'Structured short daytime naps, regular sleep-wake timing, and safety accommodations.',
      'Wake-promoting agents: modafinil/armodafinil, pitolisant, solriamfetol, or traditional stimulants.',
      'Cataplexy control: oxybates (strict CNS-depressant/alcohol warnings), pitolisant, or REM-suppressing venlafaxine/SSRIs/clomipramine.'
    ],
    clinicalPearlsTr: [
      '"Gülerken dizlerim boşalıyor ve uykuya dalarken göğsümde birini hissediyorum" yakınmasıyla gelen genç hastada antipsikotik yazmadan önce narkolepsi düşünülmelidir — birçok hasta yanlış psikoz tanısıyla yıllarca gereksiz antipsikotik almaktadır.',
      'Antipsikotikler narkolepsi uyanıklığını daha da kötüleştirip kilo alımını (zaten oreksin eksikliğinde obezite eğilimi vardır) artırır.'
    ],
    clinicalPearlsEn: [
      'Always inquire about sleep-wake transition timing and laughter-triggered weakness before diagnosing psychosis in an excessively sleepy adolescent or young adult.',
      'Low-dose venlafaxine suppresses cataplexy rapidly—conversely, stopping it abruptly triggers rebound cataplexy.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Narkolepsi (Hipokretin Eksikliği ile / Tip 1 ve 2) · ICD-11: 7A20',
    icdDsmFramingEn: 'DSM-5-TR: Narcolepsy (Type 1 & Type 2) · ICD-11: 7A20',
    references: [
      'Maski K et al. — AASM Clinical Practice Guideline: Treatment of Central Disorders of Hypersomnolence (JCSM)',
      'Scammell TE — Narcolepsy (New England Journal of Medicine)'
    ],
    crossLinks: [
      { labelTr: 'PSG & Aktigrafi Endikasyonları', labelEn: 'PSG & Actigraphy Indications', portal: 'neuropsychiatry', targetId: 'np-i8' },
      { labelTr: 'TBH Uyku Bozuklukları', labelEn: 'Post-TBI Sleep Disorders', portal: 'neuropsychiatry', targetId: 'np-e7' }
    ]
  },
  {
    id: 'np-i3',
    categoryId: 'I',
    code: 'I.03',
    trSlug: 'kleine-levin-sendromu-tekrarlayan-hipersomni',
    enSlug: 'kleine-levin-syndrome-recurrent-hypersomnia',
    titleTr: 'Kleine-Levin Sendromu (Tekrarlayan Hipersomni)',
    titleEn: 'Kleine-Levin Syndrome (Recurrent Hypersomnia)',
    subtitleTr: 'Epizodik günlerce uyuma, derealizasyon/bilişsel donukluk, hiperfaji ve bipolar/katatoni ayrımı',
    subtitleEn: 'Relapsing-remitting prolonged hypersomnia, derealization, hyperphagia, and bipolar/catatonia mimics',
    summaryTr:
      'Kleine-Levin sendromu (KLS), tipik olarak ergenlikte (erkeklerde biraz daha sık) başlayan; günler ila birkaç hafta süren tekrarlayıcı ağır hipersomni (günde 16–20 saat uyuma) epizodları sırasında belirgin derealizasyon ("rüya içinde gibi hissetme"), bilişsel yavaşlama, apati ve bazen hiperfaji veya cinsel/davranışsal disinhibisyonla seyreden nadir bir nöropsikiyatrik uyku bozukluğudur. Epizodlar arasında hasta TAMAMEN normale döner.',
    summaryEn:
      'Kleine-Levin syndrome (KLS) is a rare relapsing-remitting disorder typically beginning in adolescence, marked by recurrent episodes (lasting days to weeks) of severe hypersomnia (16–20 hours/day) accompanied by intense derealization, cognitive slowing, apathy, and variable megaphagia or disinhibition—with complete restoration of normal baseline cognition and sleep between episodes.',
    neurobiologyTr:
      'Epizodlar sırasında talamus, hipotalamus ve frontotemporal asosiyasyon kortekslerinde geçici hipoperfüzyon/hipometabolizma; sıklıkla ilk atak öncesinde viral enfeksiyon, uyku yoksunluğu veya alkol tetiklemesi bildirilmektedir.',
    neurobiologyEn:
      'Transient functional hypoperfusion/hypometabolism across thalamus, hypothalamus, and frontotemporal networks during active episodes; first episodes frequently follow febrile viral illness or sleep deprivation.',
    clinicalFeaturesTr: [
      'Klasik triad her hastada tam olmayabilir; tüm olgularda ortak olan üçlü: Hipersomni + kognitif bozukluk/derealizasyon + epizodlar arası tam iyilik.',
      'Davranışsal belirtiler (%40–65): Kompulsif yeme (hiperfaji), hiperseksüalite veya irritabilite/çocuksu konuşma.',
      'Epizod bittikten sonra kısa bir uykusuzluk/hafif taşkınlık geçişi ve döneme ait kısmi amnezi.'
    ],
    clinicalFeaturesEn: [
      'Core diagnostic pillars: episodic hypersomnia plus prominent derealization/cognitive confusion, with complete inter-episode normalization.',
      'Behavioral features (variable): compulsive eating (megaphagia), disinhibition/hypersexuality, or childlike regression.',
      'Brief insomnia/mild rebound elevation occasionally trails episode termination before full recovery.'
    ],
    differentialDiagnosisTr: [
      'Bipolar I/II depresif hipersomni veya hızlı döngülü bipolar bozukluk (en sık konulan yanlış tanı!)',
      'Üre döngüsü bozukluğu (hiperamonyemi!), periyodik katatoni veya otoimmün ensefalit',
      'İntrakraniyal üçüncü ventrikül tümörü (kolloid kist) veya madde entoksikasyonu'
    ],
    differentialDiagnosisEn: [
      'Bipolar depression or rapid-cycling bipolar disorder (most common misdiagnosis)',
      'Recurrent hyperammonemia (urea cycle defect), periodic catatonia, or autoimmune encephalopathy',
      'Third-ventricle colloid cyst or intermittent substance intoxication'
    ],
    workupAndBiomarkersTr: [
      'Atak sırasında metabolik-toksik dışlama (amonyak, laktat, toksikoloji, elektrolit), yapısal beyin MRI (hipotalamik/üçüncü ventrikül kitlelerini dışlamak için) ve EEG (epizodda genel yavaşlama görülür, epileptiform değildir).',
      'Gerektiğinde BOS/otoimmün dışlama ve uyku günlüğü.'
    ],
    workupAndBiomarkersEn: [
      'During an acute episode: check serum ammonia, metabolic/toxicology screen, EEG (often diffuse background slowing without ictal spikes), and brain MRI to rule out third-ventricle lesions.',
      'Rule out structural/autoimmune pathology before confirming diagnosis of exclusion.'
    ],
    redFlagsTr: [
      'Tekrarlayan hipersomni + konfüzyon ataklarında serum amonyak bakılmadan üre döngüsü defekti (ornitin transkarbamilaz eksikliği) atlanabilir!',
      'Atak sırasında antipsikotik veya lityum yan etkilerini KLS belirtisinden ayırmak zor olabilir.'
    ],
    redFlagsEn: [
      'Always measure serum ammonia during an episode of recurrent encephalopathy/hypersomnia to avoid missing late-onset urea cycle disorders.',
      'Avoid mistaking brief post-episode sleep rebound for bipolar mania requiring chronic polypharmacy.'
    ],
    managementHierarchyTr: [
      'Akut atak: Destekleyici güvenli ev bakımı, düzenli uyku-hijyen izlemi, tetikleyicilerden (alkol, uyku borcu, enfeksiyon) kaçınma. Kısa stimülanlar uykululuğu hafifletse de bilişsel sislenme/derealizasyonu genellikle çözmez; seçilmiş çok ağır uzamış atak başlangıçlarında nörolojiyle kısa IV metilprednizolon serisi verileri bildirilmiştir (kanıt sınırlı/uzman kararı).',
      'Profilaksi (sık, yılda birden çok ve şiddetli ataklarda): Lityum (serum düzeyi ve tiroid/böbrek izlemiyle atak sıklığını azaltmada en tutarlı gözlemsel veri) veya valproat; çoğu olgu 8–15 yıl içinde kendiliğinden sönümlenir.'
    ],
    managementHierarchyEn: [
      'Acute episode: safe home supportive care and trigger avoidance (alcohol, sleep deprivation); note that stimulants minimally relieve derealization.',
      'Preventive therapy for frequent disabling episodes: lithium (strongest observational evidence for reducing episode frequency/duration with standard renal/thyroid/level monitoring); most patients experience spontaneous remission over years.'
    ],
    clinicalPearlsTr: [
      'KLS hastasını bipolar depresyondan ayıran en çarpıcı bulgu, çocuğun atak bittiği sabah "hiçbir kalıntı depresyon ya da anksiyete olmadan tamamen eski haline dönmesi" ve atak sırasındaki yoğun derealizasyondur.',
      'Aileye hastalığın genellikle yaşla sönümlenen seyri hakkında bilgi vermek büyük rahatlama sağlar.'
    ],
    clinicalPearlsEn: [
      'Complete cognitive and affective return to baseline between discrete weeks-long episodes distinguishes KLS from chronic mood disorders.',
      'Provide reassuring long-term counseling: episode frequency and intensity typically fade into adulthood.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Hipersomnolans Bozukluğu / Kleine-Levin Sendromu · ICD-11: 7A21',
    icdDsmFramingEn: 'DSM-5-TR: Hypersomnolence Disorder (Kleine-Levin Syndrome) · ICD-11: 7A21',
    references: [
      'Arnulf I et al. — Kleine-Levin syndrome: a systematic study of 108 patients (Brain / Sleep Medicine Reviews)',
      'AASM International Classification of Sleep Disorders (ICSD-3-TR) — Kleine-Levin Syndrome'
    ],
    crossLinks: [
      { labelTr: 'Lityum Monografı', labelEn: 'Lithium Monograph', portal: 'professional', section: 'treatments', targetId: 'lithium' },
      { labelTr: 'Narkolepsi & Hipokretin', labelEn: 'Narcolepsy & Orexin', portal: 'neuropsychiatry', targetId: 'np-i2' }
    ]
  },
  {
    id: 'np-i4',
    categoryId: 'I',
    code: 'I.04',
    trSlug: 'sirkadiyen-ritim-uyku-uyaniklik-bozukluklari',
    enSlug: 'circadian-rhythm-sleep-wake-disorders',
    titleTr: 'Sirkadiyen Ritim Uyku-Uyanıklık Bozuklukları (DSWPD, ASWPD, Non-24)',
    titleEn: 'Circadian Rhythm Sleep-Wake Disorders: DSWPD, ASWPD & Non-24',
    subtitleTr: 'Suprakiazmatik çekirdek faz kaymaları, melatonin zamanlaması, ergen/DEHB/bipolar kesişimi',
    subtitleEn: 'Suprachiasmatic nucleus phase shifts, timed melatonin/light therapy, and ADHD/bipolar links',
    summaryTr:
      'Sirkadiyen ritim uyku-uyanıklık bozuklukları (gecikmiş uyku-uyanıklık fazı [DSWPD], ileri uyku fazı [ASWPD], düzensiz uyku-uyanıklık [ISWRD — demansta sık] ve 24 saatten farklı ritim [Non-24 — kör bireylerde klasik]), hipotalamik suprakiazmatik çekirdek (SCN) iç saati ile sosyal saat arasındaki uyumsuzluktan doğar. DSWPD özellikle ergenlerde, DEHB’de ve bipolar bozuklukta yanlışlıkla primer insomni olarak tedavi edilmeye çalışılır.',
    summaryEn:
      'Circadian rhythm sleep-wake disorders—Delayed Sleep-Wake Phase Disorder (DSWPD), Advanced Sleep-Wake Phase Disorder (ASWPD), Irregular Sleep-Wake Rhythm (common in dementia), and Non-24-Hour Sleep-Wake Rhythm (classic in total blindness)—arise from misalignment between the hypothalamic suprachiasmatic nucleus (SCN) pacemaker and social schedules. DSWPD is routinely misdiagnosed as primary insomnia in ADHD, depression, and bipolar disorder.',
    neurobiologyTr:
      'Retinadaki melanopsin içeren intrinsik ışığa duyarlı ganglion hücrelerinden (ipRGC) retinotalamik/retinohipotalamik traktusla SCN’ye giden mavi-ışık sinyali ve CLOCK/BMAL1/PER/CRY moleküler saat genleri ile pineal melatonin salınım eğrisi (DLMO).',
    neurobiologyEn:
      'Melanopsin-expressing retinal ganglion cells (ipRGCs) entrain the SCN molecular clock (CLOCK/BMAL1/PER/CRY) via the retinohypothalamic tract, gating nocturnal pineal melatonin (DLMO) and core body temperature nadir.',
    clinicalFeaturesTr: [
      'DSWPD: Kişi kendi doğal saatinde (ör. 03:00–11:00) uyuduğunda uyku kalitesi ve süresi TAMAMEN normaldir; yalnızca 23:00’te yatmaya zorlandığında uykuya dalamaz ve sabah uyanamaz!',
      'Bipolar bozuklukta sirkadiyen hassasiyet: Sosyal ritim bozulması ve gece parlak ekran ışığına maruziyet (melatonin baskılanması) manik/hipomanik kaymayı tetikleyebilir.',
      'ISWRD (Demans): 24 saate dağılmış kısa uyku parçaları ve gece "sundowning" ajitasyonu.'
    ],
    clinicalFeaturesEn: [
      'DSWPD hallmark: completely normal sleep architecture and duration when allowed to sleep on delayed biological schedule (e.g., 03:00–11:00), vs severe sleep-onset insomnia on conventional schedules.',
      'Bipolar circadian vulnerability: phase shifts, jet lag, and nocturnal blue-light exposure can precipitate mood switching.',
      'Irregular Sleep-Wake Rhythm Disorder (ISWRD): fragmented bouts across 24 h in neurodegeneration.'
    ],
    differentialDiagnosisTr: [
      'Kronik insomni bozukluğu (insomnide kişi hafta sonu/tatilde istediği saatte yatsa bile verimsiz/bölük uyur)',
      'Uyku yoksunluğu, gece yeme sendromu veya kaçıngan okul reddi',
      'Depresyona bağlı sirkadiyen düzleşme'
    ],
    differentialDiagnosisEn: [
      'Chronic insomnia disorder (poor sleep persists even when sleeping at preferred delayed hours)',
      'Behavioral insufficient sleep or school/work avoidance',
      'Depression-driven hypersomnia/insomnia'
    ],
    workupAndBiomarkersTr: [
      'En az 7–14 günlük uyku günlüğü ve mümkünse aktigrafi (tatil ve iş günlerinin karşılaştırılması tanıyı koyar)',
      'Gerekli karmaşık vakalarda Dim Light Melatonin Onset (DLMO) veya görme yolakları/kafein-ekran öyküsü'
    ],
    workupAndBiomarkersEn: [
      '7–14 day sleep diary and actigraphy comparing work/school nights with free weekends.',
      'Assess nocturnal screen light exposure, evening caffeine, and dim-light melatonin onset (DLMO) in specialized clinics.'
    ],
    redFlagsTr: [
      'DSWPD’li gence saat 22:00’de uyuması için yüksek doz hipnotik (zolpidem/ketiapin/trazodon) yüklemek biyolojik saati kaydırmaz, sadece ertesi gün şiddetli sersemlik yaratır.',
      'Melatonin faz kaydırmak için uyku saatinden 15 dk önce değil, Faz Cevap Eğrisine (PRC) uygun saatte (DLMO’dan birkaç saat önce, tipik olarak düşük doz 0.5–3 mg) verilmelidir!'
    ],
    redFlagsEn: [
      'Piling sedative hypnotics or low-dose quetiapine at 22:00 fails to shift SCN phase and creates severe morning hangover.',
      'Melatonin timing matters physiologically: chronobiotic phase advancement uses low doses (0.5–3 mg) 3–5 hours before habitual sleep onset rather than high-dose hypnotic dosing at bedtime.'
    ],
    managementHierarchyTr: [
      'DSWPD: Kademeli faz ilerletme + uyanır uyanmaz sabah parlak ışık terapisi (10.000 lüks, 30 dk, koruyucu göz uyarısıyla; bipolarda hipomani takibiyle!) + akşam düşük doz zamanlanmış melatonin + akşam mavi ışık kısıtlaması.',
      'Bipolar bozuklukta Kişilerarası ve Sosyal Ritim Terapisi (IPSRT) + sabah/öğlen ışık zamanlaması (bipolar depresyonda sabah değil gün ortası ışık daha güvenli manik risk profili taşıyabilir!).',
      'Demans ISWRD’de gündüz parlak ışık ve fiziksel aktivite, gece melatonin (hipnotiklerden kaçınma).'
    ],
    managementHierarchyEn: [
      'DSWPD: Morning bright light upon biological awakening + evening low-dose timed melatonin (0.5–3 mg) + strict evening dim light/screen reduction + gradual 15–30 min wake-time advancement.',
      'Bipolar spectrum: Interpersonal and Social Rhythm Therapy (IPSRT); caution with bright light in bipolar patients (consider midday timing and monitor hypomanic activation).',
      'Dementia ISWRD: Structured daytime light/activity exposure; avoid sedative-hypnotics.'
    ],
    clinicalPearlsTr: [
      '"Hafta içi 02:00’de yatıp 07:00’de sürünerek kalkıyorum ama tatilde 03:00–11:00 arası bebek gibi uyuyorum" cümlesi DSWPD tanısının anahtarıdır.',
      'Melatonin 0.5 mg kronobiyotik olarak sıklıkla 5–10 mg kadar etkilidir ve ertesi gün sersemliği önler.'
    ],
    clinicalPearlsEn: [
      'Ask every patient with "sleep-onset insomnia": "What happens to your sleep quality when you are on vacation with no morning alarm?"',
      'Low-dose melatonin (0.5–1 mg) timed several hours prior to biological bedtime often shifts circadian phase more cleanly than high bedtime doses.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Sirkadiyen Ritim Uyku-Uyanıklık Bozukluğu · ICD-11: 7A60–7A65',
    icdDsmFramingEn: 'DSM-5-TR: Circadian Rhythm Sleep-Wake Disorders · ICD-11: 7A60–7A65',
    references: [
      'Auger RR et al. — AASM Clinical Practice Guideline for the Treatment of Intrinsic Circadian Rhythm Sleep-Wake Disorders (JCSM)',
      'Frank E — Interpersonal and Social Rhythm Therapy (IPSRT) for Bipolar Disorder'
    ],
    crossLinks: [
      { labelTr: 'PSG & Aktigrafi Rehberi', labelEn: 'PSG & Actigraphy Indications', portal: 'neuropsychiatry', targetId: 'np-i8' },
      { labelTr: 'Bipolar Bozukluk Rehberi', labelEn: 'Bipolar Disorder Guide', portal: 'professional', section: 'disorders', targetId: 'bipolar' }
    ]
  },
  {
    id: 'np-i5',
    categoryId: 'I',
    code: 'I.05',
    trSlug: 'obstruktif-uyku-apnesi-norokognitif-ve-depresif-taklit',
    enSlug: 'obstructive-sleep-apnea-neurocognitive-depressive-mimicry',
    titleTr: 'Obstrüktif Uyku Apnesi (OSA): Nörokognitif ve Depresif Taklit',
    titleEn: 'Obstructive Sleep Apnea (OSA): Neurocognitive & Depressive Mimicry',
    subtitleTr: 'Aralıklı hipoksemi, antidepresan direnci, sabah baş ağrısı ve psikotrop sedasyon riski',
    subtitleEn: 'Intermittent hypoxia, treatment-resistant depression, morning headache, and psychotropic hazards',
    summaryTr:
      'Obstrüktif uyku apnesi (OSA), psikiyatri polikliniklerinde en sık gözden kaçan geri döndürülebilir organik bozukluklardan biridir. Yineleyen gece hipoksemi ve mikro-uyanmalar; tedaviye dirençli depresyon, dikkat/yürütücü bozukluk, sabah baş ağrısı, irritabilite ve vasküler bilişsel gerilemeyi birebir taklit eder. Üstelik pek çok psikotrop (kilo alımı ve kas gevşemesi yoluyla) OSA’yı daha da ağırlaştırır.',
    summaryEn:
      'Obstructive sleep apnea (OSA) is one of the most frequent missed reversible mimics in psychiatry. Nocturnal intermittent hypoxia and sleep fragmentation drive treatment-resistant depression, executive/memory impairment, morning headaches, and hypertension—while weight-promoting or sedating psychotropics often worsen upper-airway collapse.',
    neurobiologyTr:
      'Tekrarlayan gece hipoksemi-reoksijenasyon döngüleri (oksidatif stres, mikrovasküler endotel hasarı, hipokampal/prefrontal beyaz madde hasarı) ile kronik uyku fragmantasyonunun HPA eksenini ve sempatik tonusu sürekli yüksek tutması.',
    neurobiologyEn:
      'Repetitive intermittent hypoxia-reoxygenation induces microvascular endothelial injury and hippocampal/prefrontal vulnerability, while chronic sleep fragmentation sustains sympathetic and HPA-axis hyperarousal.',
    clinicalFeaturesTr: [
      'Gündüz aşırı yorgunluk/uyuklama, sabah ağzı kuru ve künt baş ağrısıyla uyanma, noktüri, konsantrasyon kaybı ve dirençli çökkünlük.',
      'Her OSA hastası obez veya gürültülü horlayan orta yaşlı erkek değildir! Zayıf, retrognatik veya menopoz sonrası kadınlarda da insomni/yorgunluk şikayetiyle sık görülür.',
      'CPAP tedavisiyle yalnızca apneler değil, sıklıkla "dirençli depresyon" ve bilişsel sislenme de anlamlı iyileşir.'
    ],
    clinicalFeaturesEn: [
      'Non-restorative sleep, morning dry mouth and dull headaches, nocturia, daytime cognitive fog, and refractory depressive symptoms.',
      'Clinical trap: not every OSA patient is obese or male; craniofacial anatomy and postmenopausal women frequently present as "insomnia" or "fatigue."',
      'Effective CPAP adherence measurably improves mood, blood pressure, and executive speed.'
    ],
    differentialDiagnosisTr: [
      'Tedaviye dirençli majör depresyon veya kronik yorgunluk sendromu',
      'Erken demans (MCI / vasküler bilişsel bozukluk)',
      'Erişkin DEHB veya narkolepsi'
    ],
    differentialDiagnosisEn: [
      'Treatment-resistant major depression or chronic fatigue states',
      'Vascular mild cognitive impairment or early AD',
      'Adult ADHD or central hypersomnia'
    ],
    workupAndBiomarkersTr: [
      'STOP-BANG / Epworth taraması sonrası kesin tanı için Evde Uyku Apne Testi (HSAT) veya laboratuvar Polisomnografi (AHI >=5 + semptom veya >=15)',
      'Kardiyometabolik profil, boyun çevresi, orofarenks anatomisi ve mevcut sedatif/kilo aldıran ilaç yükü'
    ],
    workupAndBiomarkersEn: [
      'Screen with STOP-BANG/bed-partner history and confirm via polysomnography or home sleep apnea testing (HSAT).',
      'Audit concurrent medications promoting weight gain or pharyngeal muscle relaxation.'
    ],
    redFlagsTr: [
      'Tedavi edilmemiş OSA hastasına benzodiazepin, Z-ilaç, alkol, opiyat veya ağır sedatif antipsikotik/antidepresan vermek gece hipoksisini ve kardiyopulmoner arrest riskini artırır!',
      'Atipik antipsikotiklerle (olanzapin, ketiapin, klozapin) hızlı kilo alımı hastada yeni veya ağırlaşmış OSA başlatabilir.'
    ],
    redFlagsEn: [
      'Avoid benzodiazepines, Z-drugs, opioids, and heavy sedatives in untreated OSA—they blunt ventilatory drive and worsen nocturnal desaturations.',
      'Monitor for emergent OSA whenever patients gain substantial weight on olanzapine, clozapine, or quetiapine.'
    ],
    managementHierarchyTr: [
      'Kesin birinci basamak tedavi: CPAP/BPAP pozitif hava yolu basıncı veya hafif-orta seçilmiş vakalarda oral mandibular ilerletme apareyi ve kilo yönetimi.',
      'CPAP kullanımını engelleyen klostrofobi/anksiyetede BDT ile maske duyarsızlaştırma (desensitizasyon) tedavisi.',
      'Psikotrop seçerken kilo nötr ve solunumu baskılamayan ajanlar tercih edilir.'
    ],
    managementHierarchyEn: [
      'Definitive care: PAP therapy (CPAP/APAP) or oral mandibular advancement devices plus weight/positional measures.',
      'Address mask claustrophobia via brief CBT desensitization so patients sustain CPAP adherence.',
      'Select weight-neutral, non-respiratory-depressant psychotropics.'
    ],
    clinicalPearlsTr: [
      'İki farklı antidepresana yanıt vermeyen, sabah baş ağrısı ve gece tuvalete kalkma (noktüri — ANP salınımı!) olan depresif hastada mutlaka uyku apnesi sorun.',
      'CPAP kullanan hastada artık rezidüel uykululuk yoksa veya depresyon tamamen düzelirse gereksiz polifarmasi sadeleştirilebilir.'
    ],
    clinicalPearlsEn: [
      'Nocturia and morning occipital headaches in "treatment-resistant depression" are classic hidden clues to OSA.',
      'CPAP mask claustrophobia is highly treatable with graded behavioral desensitization.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Obstrüktif Uyku Apnesi Hipopnesi · ICD-11: 7A41',
    icdDsmFramingEn: 'DSM-5-TR: Obstructive Sleep Apnea Hypopnea · ICD-11: 7A41',
    references: [
      'Patil SP et al. — AASM Clinical Practice Guideline: Treatment of Adult Obstructive Sleep Apnea with Positive Airway Pressure',
      'Edwards C et al. — Depressive symptoms before and after treatment of obstructive sleep apnea (JCSM)'
    ],
    crossLinks: [
      { labelTr: 'Vasküler Depresyon Hipotezi', labelEn: 'Vascular Depression Hypothesis', portal: 'neuropsychiatry', targetId: 'np-b3' },
      { labelTr: 'PSG Endikasyonları', labelEn: 'Polysomnography Indications', portal: 'neuropsychiatry', targetId: 'np-i8' }
    ]
  },
  {
    id: 'np-i6',
    categoryId: 'I',
    code: 'I.06',
    trSlug: 'huzursuz-bacak-sendromu-ve-augmentasyon',
    enSlug: 'restless-legs-syndrome-augmentation-and-psychotropics',
    titleTr: 'Huzursuz Bacak Sendromu (RLS): Dopaminerjik Augmentasyon ve Antidepresan Etkileşimi',
    titleEn: 'Restless Legs Syndrome: Dopaminergic Augmentation & Antidepressant Exacerbation',
    subtitleTr: 'Demir/ferritin eşikleri, akatiziden ayrımı, mirtazapin/SSRI alevlenmesi ve alfa-2-delta ilkeleri',
    subtitleEn: 'Brain iron/ferritin thresholds, differentiation from akathisia, and alpha-2-delta vs dopamine agonists',
    summaryTr:
      'Huzursuz bacak sendromu (RLS / Willis-Ekbom hastalığı), akşam ve istirahat saatlerinde ortaya çıkan, bacakları hareket ettirmeyle geçici rahatlayan dayanılmaz hareket ettirme dürtüsüdür. Psikiyatristler için üç kritik kesişim vardır: (1) Mirtazapin, SSRI/SNRI ve antikolinerjik/antihistaminikler (difenhidramin, hidroksizin, ketiapin) RLS’yi şiddetle alevlendirir; (2) Akatizi ile sık karıştırılır; (3) Tarihsel ilk seçenek olan dopamin agonistlerinin uzun vadede yol açtığı "augmentasyon" (belirtilerin daha erken saate ve kollara yayılması) günümüzde kılavuzların alfa-2-delta ligandlarını ilk sıraya taşımasına neden olmuştur.',
    summaryEn:
      'Restless legs syndrome (RLS) causes an irresistible urge to move the legs (often with unpleasant deep dysesthesias) peaking in the evening/night during rest and temporarily relieved by movement. For psychiatrists, three issues are pivotal: (1) mirtazapine, SSRIs/SNRIs, sedating antihistamines, and D2-blocking antipsychotics strongly trigger or worsen RLS; (2) RLS must be distinguished from akathisia; and (3) chronic dopamine-agonist "augmentation" has shifted modern guidelines toward alpha-2-delta ligands and iron repletion as first-line therapy.',
    neurobiologyTr:
      'Santral sinir sisteminde beyin demir eksikliği (periferik anemi olmadan bile düşük BOS/substantia nigra demiri) ve bunun yol açtığı striatal/spinal dopaminerjik regülasyon bozukluğu.',
    neurobiologyEn:
      'Central nervous system iron deficiency (even with normal hemoglobin) driving altered nigrostriatal and spinal diencephalospinal dopaminergic modulation and sensory excitability.',
    clinicalFeaturesTr: [
      'URGE kriterleri: (1) Bacakları hareket ettirme dürtüsü, (2) İstirahatte başlar/kötüleşir, (3) Hareketle (yürüme/esnetme) kısmen/tamamen geçer, (4) Akşam/gece belirginleşir, (5) Başka durumla (kas krampı, akatizi, ödem) açıklanamaz.',
      'Augmentasyon: Pramipeksol/ropinirol alan hastada belirtilerin öğleden sonraya kayması, kollara çıkması ve istirahatte başlama süresinin kısalması.'
    ],
    clinicalFeaturesEn: [
      'Classic evening/nocturnal worsening at rest, transiently relieved while pacing/stretching (unlike akathisia, which persists throughout the day).',
      'Augmentation phenomenon on dopamine agonists: paradoxical earlier daytime symptom onset, anatomical spread to arms, and shorter latency at rest.'
    ],
    differentialDiagnosisTr: [
      'İlaç kaynaklı akatizi (sirkadiyen akşam piki yoktur; gün boyu sürer)',
      'Periferik nöropati (yanma/uyuşma hareketle belirgin şekilde kaybolmaz) veya gece bacak krampları',
      'Venöz yetmezlik veya artrit ağrısı'
    ],
    differentialDiagnosisEn: [
      'Neuroleptic akathisia (lacks evening circadian peak and dramatic immediate relief upon movement)',
      'Peripheral polyneuropathy or nocturnal leg cramps',
      'Venous insufficiency or positional discomfort'
    ],
    workupAndBiomarkersTr: [
      'Açlık sabah demir paneli: Serum ferritin VE transferrin satürasyonu (TSAT) — RLS’de normal alt sınır 15 ng/mL DEĞİL, hedef genellikle ferritin >=75–100 ng/mL (ve TSAT >=%20) olarak değerlendirilir (AASM/IRLSSG)!',
      'Üre/kreatinin (üremik RLS) ve tüm RLS tetikleyici ilaçların (mirtazapin, antidepresanlar, antihistaminikler, metoklopramid, antipsikotikler) taranması.'
    ],
    workupAndBiomarkersEn: [
      'Morning fasting iron studies: serum ferritin AND transferrin saturation (TSAT); AASM/RLS guidelines recommend iron repletion when ferritin <=75–100 mcg/L (not just overt anemia!).',
      'Check renal function and audit offending agents (mirtazapine, SSRIs, SNRIs, antihistamines/diphenhydramine, metoclopramide, antipsychotics).'
    ],
    redFlagsTr: [
      'Uyku için sıkça verilen mirtazapin veya hidroksizin/difenhidramin/ketiapin RLS hastasında gece boyu dayanılmaz bacak huzursuzluğu fırtınası başlatabilir!',
      'Augmentasyon gelişen hastada dopamin agonisti dozunu daha da artırmak sorunu büyütür.'
    ],
    redFlagsEn: [
      'Prescribing mirtazapine, diphenhydramine, hydroxyzine, or low-dose quetiapine for sleep in RLS dramatically worsens nocturnal restlessness.',
      'Never escalate pramipexole/ropinirole to chase augmentation symptoms.'
    ],
    managementHierarchyTr: [
      '1. Tetikleyicileri azalt/değiştir (mümkünse depresyonda bupropion veya trazodon gibi daha RLS-nötr seçenekler değerlendirilir) ve demir eksikliği varsa oral (+ vitamin C) veya uygun kriterde IV demir replasmanı yap.',
      '2. Güncel birinci basamak farmakoterapi (AASM 2024/2025): Alfa-2-delta kalsiyum kanal ligandları (gabapentin, gabapentin enakarbil veya pregabalin — sedasyon, baş dönmesi, böbrek dozu ve solunum/bağımlılık uyarılarıyla).',
      '3. Dopamin agonistleri (pramipeksol, ropinirol, rotigotin) yüksek augmentasyon ve dürtü kontrol bozukluğu (kumar/hiperseksüalite!) riski nedeniyle artık rutin ilk tercih olmaktan çıkmıştır; dirençli olgularda uzman gözetiminde düşük doz opioid/seçili tedavi düşünülür.'
    ],
    managementHierarchyEn: [
      '1. Replete iron (oral or IV per ferritin/TSAT thresholds) and replace offending psychotropics where clinically appropriate (e.g., bupropion tends to spare RLS).',
      '2. Modern first-line AASM pharmacotherapy: Alpha-2-delta ligands (gabapentin, gabapentin enacarbil, or pregabalin—adjust for renal function and monitor sedation/respiratory/misuse risk).',
      '3. Avoid routine first-line dopamine agonists (pramipexole, ropinirole) due to high rates of augmentation and impulse control disorders.'
    ],
    clinicalPearlsTr: [
      'Normal laboratuvar referans aralığında ferritin "28 ng/mL" çıkan bir hastada "demir normal" deyip geçmek RLS tedavisinde en sık yapılan hatadır — beyin demiri için >=75–100 ng/mL hedeflenir.',
      'Akatizi ile RLS aynı hastada da bulunabilir; iyi öykü akşam-istirahat-hareket paternini çözer.'
    ],
    clinicalPearlsEn: [
      'A "normal" ferritin of 25 ng/mL is functionally iron-deficient for RLS management.',
      'Mirtazapine notoriously triggers acute RLS in up to a quarter of exposed patients.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Huzursuz Bacak Sendromu · ICD-11: 7A80',
    icdDsmFramingEn: 'DSM-5-TR: Restless Legs Syndrome · ICD-11: 7A80',
    references: [
      'Winkelman JW et al. — AASM Clinical Practice Guideline for Treatment of Restless Legs Syndrome and Periodic Limb Movement Disorder in Adults (JCSM)',
      'Garcia-Borreguero D et al. — Guidelines for the first-line treatment of restless legs syndrome: prevention and treatment of dopaminergic augmentation (Sleep Medicine)'
    ],
    crossLinks: [
      { labelTr: 'LabAtlas: Ferritin & TSAT', labelEn: 'LabAtlas: Ferritin & TSAT', portal: 'lab_atlas' },
      { labelTr: 'Dürtü Kontrol Bozuklukları', labelEn: 'Dopamine Agonist ICDs', portal: 'neuropsychiatry', targetId: 'np-c2' }
    ]
  },
  {
    id: 'np-i7',
    categoryId: 'I',
    code: 'I.07',
    trSlug: 'olumcul-ailesel-insomni-ve-prion-uyku-sendromlari',
    enSlug: 'fatal-familial-insomnia-and-prion-sleep-disorders',
    titleTr: 'Fatal Ailesel İnsomni (FFI) ve Talamik Prion Uyku Sendromları',
    titleEn: 'Fatal Familial Insomnia (FFI) & Thalamic Prion Sleep Syndromes',
    subtitleTr: 'Agripnia eksitata, otonomik fırtına, oneirik stupor ve yaygın uyku kaygısından ayrımı',
    subtitleEn: 'Agrypnia excitata, autonomic storm, oneiric stupor, and differentiating severe primary insomnia',
    summaryTr:
      'Fatal ailesel insomni (FFI) ve nadir sporadik fatal insomni, PRNP genindeki D178N-129M mutasyonu/prion patolojisinin özellikle ön-ventral ve mediyodorsal talamusu seçici olarak etkilemesiyle gelişen aşırı nadir, kalıtsal/sporadik prion hastalıklarıdır. Klinik pratiğin önemli bir noktası da şudur: Kronik insomnisi olup internette FFI okuyarak ölüm korkusu yaşayan yüksek sağlık kaygılı hastaları gerçek FFI’nin nesnel nörolojik ve polisomnografik bulgularından (agrypnia excitata, disotonomi, ataksi) net biçimde ayırt edebilmektir.',
    summaryEn:
      'Fatal familial insomnia (FFI) is an exceedingly rare autosomal dominant prion disease (PRNP D178N coupled with methionine at codon 129) selectively degenerating the anterior-ventral and mediodorsal thalamic nuclei. Clinically, psychiatrists encounter two scenarios: rare true thalamic prion encephalopathy (agrypnia excitata, autonomic hyperactivation, oneiric stupor, ataxia), and much more commonly, severe health-anxiety panic in chronic insomnia patients fearing they have FFI.',
    neurobiologyTr:
      'Talamusun anteroventral ve mediyodorsal çekirdeklerinde nöron kaybı ve astrogliyozis; uyku iğcikleri (sleep spindles) ile K-komplekslerinin üretilememesi sonucu derin NREM uykusunun tamamen silinmesi.',
    neurobiologyEn:
      'Selective severe degeneration of anterior-ventral and mediodorsal thalamic nuclei abolishes sleep spindles, K-complexes, and slow-wave sleep while disinhibiting brainstem autonomic outflow.',
    clinicalFeaturesTr: [
      'Gerçek FFI’de erken evre yalnızca "uyuyamama" değildir: Kısa sürede ilerleyici otonomik hiperaktivite (aşırı terleme, taşikardi, hipertansiyon, ateş, miyozis), diplopi, dizartri ve yürüyüş ataksisi eklenir.',
      '"Agrypnia excitata" ve oneirik stupor: Uyku iğcikleri olmadan uyanıklık-uyku sınırında rüya benzeri motor jestler (giyinme/çalışma hareketleri) ve halüsinasyonlar.',
      'Sağlık kaygılı insomni ayrımı: Primer insomnide hasta "hiç uyumuyorum" hissetse de PSG’de normal uyku iğcikleri ve uyku evreleri korunmuştur; FFI’da otonomik/nörolojik çöküş aylar içinde belirgindir ve tipik olarak otozomal dominant aile öyküsü vardır.'
    ],
    clinicalFeaturesEn: [
      'True FFI rapidly progresses beyond insomnia to marked dysautonomia (diaphoresis, persistent tachycardia, hypertension, hyperthermia), diplopia, dysarthria, myoclonus, and ataxia.',
      'Agrypnia excitata and oneiric stupor: loss of slow-wave sleep and sleep spindles with dream-like enacted gestures.',
      'Crucial reassurance for insomnia-health anxiety: primary insomnia retains intact sleep spindles/slow-wave architecture on PSG and lacks rapid progressive dysautonomia and ataxia.'
    ],
    differentialDiagnosisTr: [
      'Şiddetli primer insomni + hastalık kaygısı bozukluğu (klinikte çok daha sık!)',
      'Morvan sendromu (CASPR2 otoimmün ensefaliti — FFI’nin birebir TEDAVİ EDİLEBİLİR taklidi olarak agrypnia excitata yapar!)',
      'Deliryum tremens veya sporadik CJD'
    ],
    differentialDiagnosisEn: [
      'Primary chronic insomnia paired with somatic illness anxiety (vastly more common)',
      'Morvan syndrome (CASPR2 antibody encephalitis—the critical TREATABLE autoimmune mimic of agrypnia excitata!)',
      'Alcohol/sedative withdrawal (delirium tremens) or sCJD'
    ],
    workupAndBiomarkersTr: [
      'Polisomnografi (uyku iğciklerinin, K-komplekslerinin ve N3 yavaş dalga uykusunun erken kaybı)',
      'FDG-PET (belirgin bilateral talamik hipometabolizma; rutin MRI sıklıkla normaldir), BOS/serum CASPR2 antikoru (Morvan dışlaması!) ve doğrulanmış şüphede genetik danışmanlıklı PRNP analizi'
    ],
    workupAndBiomarkersEn: [
      'Polysomnography showing early loss of sleep spindles, K-complexes, and slow-wave sleep.',
      'Brain FDG-PET (marked thalamic hypometabolism even when MRI is unremarkable), serum/CSF CASPR2 antibody to rule out treatable Morvan syndrome, and genetic counseling before PRNP sequencing.'
    ],
    redFlagsTr: [
      'Agrypnia excitata + nöromiyotoni + otonom fırtına varsa mutlaka CASPR2 (Morvan sendromu) ekarte edilmelidir çünkü immünoterapiyle iyileşebilir.',
      'Hekim olarak gereksiz yere PRNP genetik testi istemek yerine sağlık kaygılı hastaya nesnel PSG/muayene farkını sakinçe anlatmak daha doğru tıbbi yaklaşımdır.'
    ],
    redFlagsEn: [
      'Always test CASPR2 antibodies in true agrypnia excitata—Morvan syndrome responds to immunotherapy.',
      'Avoid fueling health anxiety with unindicated prion workups in neurologically normal patients with primary insomnia.'
    ],
    managementHierarchyTr: [
      'Gerçek FFI’de küratif tedavi henüz yoktur; palyatif konfor, otonomik semptom kontrolü, güvenli bakım ve genetik aile danışmanlığı esas alınır (klasik hipnotikler genellikle etkisiz kalır).',
      'FFI korkusu yaşayan insomni hastasında: Açık psikoedikasyon + CBT-I + hastalık kaygısı odaklı terapi.'
    ],
    managementHierarchyEn: [
      'In true FFI, management is palliative—autonomic symptom control, family/caregiver support, and formal genetic counseling (hypnotics fail to restore physiological sleep).',
      'For FFI-fearing chronic insomnia patients, deliver empathetic neurological reassurance, CBT-I, and health-anxiety CBT.'
    ],
    clinicalPearlsTr: [
      'Agrypnia excitata üç klasik durumda görülür: Fatal ailesel insomni, Morvan sendromu (CASPR2) ve Deliryum tremens.',
      'Sağlık kaygılı hastanın "hiç uyuyamıyorum, öleceğim" korkusuna karşı normal nörolojik muayene ve otonomik stabilite güçlü ayırt edici güvencedir.'
    ],
    clinicalPearlsEn: [
      'Remember the classic triad of agrypnia excitata: Fatal Familial Insomnia, Morvan syndrome (CASPR2), and Delirium Tremens.',
      'Normal autonomic vitals and absence of ataxia/myoclonus strongly exclude FFI in anxious insomnia clinics.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Prion Hastalığına Bağlı Uyku-Nörobilişsel Sendrom · ICD-11: 8E02.1',
    icdDsmFramingEn: 'DSM-5-TR: Fatal Familial Insomnia / Thalamic Prion Syndrome · ICD-11: 8E02.1',
    references: [
      'Lugaresi E & Provini F — Agrypnia excitata: clinical features and pathophysiological implications (Sleep Medicine Reviews)',
      'Baldelli L & Provini F — Fatal familial insomnia and agrypnia excitata: autonomic dysfunctions and pathophysiological implications'
    ],
    crossLinks: [
      { labelTr: 'Prion Hastalıkları / sCJD', labelEn: 'Prion Diseases / sCJD', portal: 'neuropsychiatry', targetId: 'np-a7' },
      { labelTr: 'LGI1 & CASPR2 Ensefaliti', labelEn: 'LGI1 & CASPR2 Encephalitis', portal: 'neuropsychiatry', targetId: 'np-f2' }
    ]
  },
  {
    id: 'np-i8',
    categoryId: 'I',
    code: 'I.08',
    trSlug: 'polisomnografi-ve-aktigrafi-endikasyonlari',
    enSlug: 'polysomnography-and-actigraphy-clinical-indications',
    titleTr: 'Polisomnografi (PSG), MSLT ve Aktigrafinin Nöropsikiyatrik Endikasyonları',
    titleEn: 'Polysomnography (PSG), MSLT & Actigraphy: Clinical Indications in Psychiatry',
    subtitleTr: 'Hangi uyku testi ne zaman istenir? Primer insomnide neden PSG gerekmez ve ilaç etkileri',
    subtitleEn: 'Evidence-based test selection, why routine insomnia rarely needs PSG, and drug confounding',
    summaryTr:
      'Uyku tıbbı testlerinin doğru seçimi hem gizli organik nedenleri yakalar hem gereksiz tetkikleri önler. Rutin kronik insomnide polisomnografi (PSG) genellikle ENDİKE DEĞİLDİR (klinik öykü + uyku günlüğü esastır); buna karşın uyku apnesi şüphesi, şiddetli/yaralayıcı parasomni veya RBD şüphesi, narkolepsi araştırması (PSG + ertesi gün MSLT) ve nokturnal nöbet şüphesinde PSG vazgeçilmezdir.',
    summaryEn:
      'Appropriate sleep diagnostic selection prevents missed organic sleep disorders while curbing low-value testing. Uncomplicated chronic insomnia rarely warrants polysomnography (PSG); conversely, PSG (with or without video and subsequent MSLT) is essential when OSA, RBD, injurious parasomnias, narcolepsy, or nocturnal seizures are suspected, while actigraphy objectively maps circadian and mood-state rest-activity rhythms.',
    neurobiologyTr:
      'PSG; EEG, EOG, çene/bacak EMG, hava akımı, solunum çabası, oksimetri ve EKG kanallarını birleştirerek uyku makro/mikro mimarisini ve otonomik-solunumsal olayları eşzamanlı ölçer.',
    neurobiologyEn:
      'PSG integrates multi-channel EEG, EOG, submental/tibialis EMG, airflow, respiratory effort, pulse oximetry, and ECG to characterize sleep staging alongside cardiorespiratory and motor events.',
    clinicalFeaturesTr: [
      'PSG endikasyonları: Şüpheli uyku apnesi, şiddetli/atipik parasomni veya RBD (video-PSG), narkolepsi/hipersomni (PSG + MSLT öncesi) ve periyodik ekstremite hareketleri (PLMD).',
      'PSG’nin gerekmediği durumlar: Tipik primer kronik insomni veya açık sirkadiyen gecikmiş uyku fazı (bu ikisinde aktigrafi/uyku günlüğü daha değerlidir).',
      'Aktigrafi endikasyonları: DSWPD/ASWPD/Non-24 sirkadiyen bozukluklar, bipolar uyku-uyanıklık değişkenliği izlemi ve paradoksal insomni ("uyku durumunu yanlış algılama") değerlendirmesi.'
    ],
    clinicalFeaturesEn: [
      'Indicated for PSG: suspected OSA, suspected RBD or violent/atypical parasomnia (video-PSG), baseline preceding MSLT for narcolepsy/hypersomnia, and nocturnal epilepsy evaluation (extended EEG montage).',
      'Not routinely indicated: uncomplicated chronic insomnia or straightforward circadian phase delay (where 7–14 day sleep diary/actigraphy excels).',
      'Actigraphy excels in longitudinal circadian rhythm disorders, paradoxical insomnia (sleep-state misperception), and monitoring pre-MSLT sleep sufficiency.'
    ],
    differentialDiagnosisTr: [
      'Paradoksal insomni (PSG’de normal uyku süresi saptanmasına karşın öznel uykusuzluk algısı)',
      'İlaca bağlı REM baskılanması (SSRI/SNRI/TKA’lar REM latansını uzatıp MSLT sonucunu bozar!)',
      'Tüketici giyilebilir saat/yüzük verilerinin ("orthosomnia") aşırı yorumlanması (uyku evresi ayrımında tıbbi PSG yerine geçmez)'
    ],
    differentialDiagnosisEn: [
      'Paradoxical insomnia (sleep-state misperception confirmed when PSG shows normal architecture despite severe subjective insomnia)',
      'Pharmacological REM suppression confounding MSLT interpretation',
      '"Orthosomnia" (anxiety fueled by imprecise consumer sleep-tracker stage estimates)'
    ],
    workupAndBiomarkersTr: [
      'Test öncesi 2 haftalık uyku günlüğü/aktigrafi (MSLT öncesi kronik uyku yoksunluğunu dışlamak için zorunludur)',
      'Mevcut tüm psikotrop, stimülan, alkol ve nikotin kullanımının uyku teknisyenine/hekime bildirilmesi'
    ],
    workupAndBiomarkersEn: [
      'Obtain a 2-week sleep diary/actigraphy prior to MSLT to ensure >=6–7 hours average nocturnal sleep and eliminate sleep-deprivation false-positives.',
      'Document all antidepressants, sedatives, stimulants, and caffeine/nicotine exposure affecting sleep architecture.'
    ],
    redFlagsTr: [
      'MSLT öncesi REM baskılayıcı antidepresan kesilecekse şiddetli depresyon nüksü, çekilme veya status cataplecticus riski psikiyatristle birlikte yönetilmelidir.',
      'Uyurgezerlik veya nokturnal nöbet şüphesinde standart sınırlı EEG yerine genişletilmiş 10-20 EEG montajlı video-PSG istenmelidir.'
    ],
    redFlagsEn: [
      'Manage psychotropic tapering prior to MSLT collaboratively to prevent severe depressive relapse, withdrawal, or status cataplecticus.',
      'Request an extended 10-20 EEG montage on video-PSG whenever nocturnal frontal lobe epilepsy is on the differential.'
    ],
    managementHierarchyTr: [
      'Klinik şüpheye göre en hedefli testi seç (insomni -> CBT-I; sirkadiyen -> uyku günlüğü/aktigrafi; apne -> HSAT/PSG; RBD/nöbet -> genişletilmiş video-PSG; narkolepsi -> PSG+MSLT).',
      'Tüketici uyku takip cihazı skorları nedeniyle kaygı geliştiren ("orthosomnia") hastalara tıbbi doğrulanmış değerlendirme ilkelerini anlat.'
    ],
    managementHierarchyEn: [
      'Match test modality precisely to clinical question rather than ordering blanket PSG for insomnia.',
      'Counsel patients experiencing "orthosomnia" on the poor stage-classification validity of consumer wearables vs clinical evaluation.'
    ],
    clinicalPearlsTr: [
      'Evde uyku apnesi testi (HSAT), RBD veya narkolepsiyi değerlendiremez; bu durumlarda mutlaka laboratuvar video-PSG gerekir.',
      'Ağır depresyonda REM latansının kısalması ve yavaş dalga uykusunun azalması görülür ancak bu bulgu depresyon tanısı koydurmaz.'
    ],
    clinicalPearlsEn: [
      'Home sleep apnea tests (HSAT) cannot evaluate parasomnias, RBD, PLMD, or narcolepsy—order in-lab video-PSG for those indications.',
      'Although major depression classically shortens REM latency, PSG is never a diagnostic test for depression.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Uyku-Uyanıklık Bozukluklarında Nesnel Tanı İlkeleri · ICD-11: QA0Y / 7A00–7B0Y',
    icdDsmFramingEn: 'DSM-5-TR: Objective Sleep Diagnostic Modalities in Neuropsychiatry · ICD-11: QA0Y / 7A00–7B0Y',
    references: [
      'Kapur VK et al. — AASM Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea (JCSM)',
      'Smith MT et al. — Use of actigraphy for the evaluation of sleep disorders and circadian rhythm sleep-wake disorders (AASM)'
    ],
    crossLinks: [
      { labelTr: 'RBD & Sinükleinopati', labelEn: 'RBD & Synucleinopathy Prodrome', portal: 'neuropsychiatry', targetId: 'np-i1' },
      { labelTr: 'Sirkadiyen Ritim Bozuklukları', labelEn: 'Circadian Sleep Disorders', portal: 'neuropsychiatry', targetId: 'np-i4' }
    ]
  },

  // =========================================================================
  // CATEGORY J — Bedside Neuropsychiatric Exam & Cognitive Assessment (8 topics)
  // STRICT NO-COPYRIGHT RULE: principles, circuits, caveats ONLY!
  // =========================================================================
  {
    id: 'np-j1',
    categoryId: 'J',
    code: 'J.01',
    trSlug: 'bes-frontal-subkortikal-devre-anatomik-lokalizasyon',
    enSlug: 'five-frontal-subcortical-circuits-localization',
    titleTr: 'Beş Frontal-Subkortikal Devre ve Davranışsal Lokalizasyon İlkeleri',
    titleEn: 'The Five Frontal-Subcortical Circuits: Bedside Behavioral Localization',
    subtitleTr: 'DLPFC yürütücü, orbitofrontal sosyal fren, anterior singulat motivasyon, motor ve okülomotor döngüler',
    subtitleEn: 'Dorsolateral dysexecutive, orbitofrontal disinhibited, and anterior cingulate apathetic syndromes',
    summaryTr:
      'Alexander, DeLong ve Cummings tarafından tanımlanan beş paralel frontal-subkortikal devre, klinik nöropsikiyatrinin anatomik omurgasını oluşturur. Motor ve okülomotor döngülerin yanında üç davranışsal-bilişsel devre—Dorsolateral Prefrontal (DLPFC), Orbitofrontal (OFC) ve Anterior Singulat (ACC / Mediyal Frontal)—benzer derin subkortikal (kaudat, globus pallidus, talamus) lezyonlarda bile farklı psikiyatrik sendromlar üretir.',
    summaryEn:
      'The five parallel frontal-subcortical circuits described by Alexander, DeLong, and Cummings form the anatomical backbone of clinical neuropsychiatry. Alongside motor and oculomotor loops, three behavioral-cognitive circuits—Dorsolateral Prefrontal (DLPFC), Orbitofrontal (OFC), and Anterior Cingulate/Medial Frontal (ACC)—explain why frontal cortical lesions and focal basal ganglia or thalamic lesions yield distinct dysexecutive, disinhibited, or apathetic syndromes.',
    neurobiologyTr:
      'Her devre frontal korteks -> striatum (kaudat/putamen/ventral striatum) -> globus pallidus/substantia nigra -> talamus (ventral anterior/mediyodorsal) -> frontal korteks kapalı döngüsünü izler; direkt ve indirekt yolaklar üzerinden hareketin ve davranışın seçici kolaylaştırılması/baskılanması sağlanır.',
    neurobiologyEn:
      'Each loop runs Cortex -> Striatum (dorsolateral caudate, ventromedial caudate, nucleus accumbens) -> Globus Pallidus/SNr -> Thalamus -> Cortex, balancing direct excitatory and indirect inhibitory gating.',
    clinicalFeaturesTr: [
      '1. Dorsolateral Prefrontal (DLPFC) Sendromu: Planlama, sıralama, set değiştirme (cognitive flexibility), çalışma belleği ve sözel akıcılıkta bozulma; ipucuyla düzelen geri çağırma defisiti.',
      '2. Orbitofrontal (OFC) Sendromu: Sosyal uygunsuzluk, empati kaybı, dürtüsellik, taklit/kullanım davranışı ("environmental dependency"), duygusal sığlık veya taşkınlık.',
      '3. Anterior Singulat / Mediyal Frontal (ACC) Sendromu: Apati, kendiliğinden başlatma azalması, abuli ve ağır bilateral tutulumda akinetik mutizm.'
    ],
    clinicalFeaturesEn: [
      '1. Dorsolateral Prefrontal (DLPFC) Circuit: dysexecutive syndrome—impaired planning, working memory, set-shifting, and impaired retrieval aided by cueing.',
      '2. Orbitofrontal (OFC) Circuit: behavioral disinhibition, tactlessness, impaired social empathy, impulsivity, and environmental dependency.',
      '3. Anterior Cingulate / Medial Frontal (ACC) Circuit: profound apathy, diminished motivation, abulia, and akinetic mutism when bilateral.'
    ],
    differentialDiagnosisTr: [
      'DLPFC vs erken Alzheimer (Alzheimer’da ipucuyla tanıma düzelmezken DLPFC’de düzelir)',
      'OFC disinhibisyonu vs primer bipolar mani veya antisosyal kişilik',
      'ACC apatisi vs majör depresif bozukluk (hüzün/suçluluk yokluğu)'
    ],
    differentialDiagnosisEn: [
      'DLPFC executive dysfunction vs hippocampal amnesia (recognition cues rescue retrieval in DLPFC syndromes)',
      'OFC disinhibition vs primary bipolar mania',
      'ACC apathy vs major depression (absence of dysphoric suffering/guilt)'
    ],
    workupAndBiomarkersTr: [
      'Yatakbaşı yürütücü, inhibisyon ve motivasyon gözleminin hem kortikal hem subkortikal yapılar (kaudat, talamus, iç kapsül) açısından beyin MRI ile korelasyonu',
      'Kişilik değişiminde aile/yakın öyküsü (hasta kendi OFC disinhibisyonunu veya DLPFC dağınıklığını fark etmeyebilir)'
    ],
    workupAndBiomarkersEn: [
      'Correlate bedside executive, inhibitory, and motivational profiles with MRI across both frontal cortex and basal ganglia/thalamic relay nuclei.',
      'Obtain collateral history, as OFC and DLPFC injury commonly impair self-monitoring.'
    ],
    redFlagsTr: [
      'Bilateral anterior singulat veya kaudat lezyonlu apatik bir hastayı "tembel/depresif" diye yargılamak ve gereksiz sedasyon eklemek.',
      'Orbitofrontal tümör (ör. olfaktör oluk menenjiyomu) yıllarca yalnızca kişilik/duygudurum değişimi ve anosmi ile seyredebilir!'
    ],
    redFlagsEn: [
      'Slow-growing subfrontal masses (e.g., olfactory groove meningioma) can cause isolated OFC personality change and anosmia long before headache.',
      'Subcortical lacunes in the caudate head mimic cortical frontal lobe syndromes.'
    ],
    managementHierarchyTr: [
      'Devreye özgü rehabilitasyon: DLPFC için dışsal sıralama/liste stratejileri; OFC için yapılandırılmış sınır ve çevresel tetikleyici azaltma; ACC için dışsal başlatıcı ipuçları.',
      'Altta yatan etiyolojiye göre (vasküler, FTD, tümör, TBH) medikal ve davranışsal yönetim.'
    ],
    managementHierarchyEn: [
      'Tailor behavioral scaffolding to circuit profile: step-by-step checklists for DLPFC, structured behavioral boundaries for OFC, external initiation prompts for ACC.',
      'Target underlying vascular, neoplastic, neurodegenerative, or traumatic cause.'
    ],
    clinicalPearlsTr: [
      'Kaudat çekirdek başının hasarı, DLPFC/OFC korteksi sağlam kalsa bile frontal sendrom oluşturabilir — çünkü ilgili döngünün kritik geçiş istasyonudur.',
      'Koku alma duyusunun (CN I) muayenesi orbitofrontal lezyonları yakalamada yatakbaşında çok değerli ama sık unutulan bir adımdır.'
    ],
    clinicalPearlsEn: [
      'Notice the symmetry: cortical frontal lesions and focal caudate/thalamic lesions produce nearly identical neuropsychiatric syndromes because they break the same closed circuit.',
      'Checking olfaction helps catch subfrontal mass lesions driving OFC personality change.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Frontal-Subkortikal Devre Lokalizasyon Çerçevesi · ICD-11: MB21 / 6E68',
    icdDsmFramingEn: 'DSM-5-TR: Frontal-Subcortical Circuit Behavioral Localization · ICD-11: MB21 / 6E68',
    references: [
      'Cummings JL — Frontal-subcortical circuits and human behavior (Archives of Neurology)',
      'Tekin S & Cummings JL — Frontal-subcortical neuronal circuits and clinical neuropsychiatry: an update (Journal of Psychosomatic Research)'
    ],
    crossLinks: [
      { labelTr: 'Talamik & Subkortikal İnme', labelEn: 'Thalamic & Subcortical Stroke', portal: 'neuropsychiatry', targetId: 'np-b7' },
      { labelTr: 'Frontotemporal Demans', labelEn: 'Frontotemporal Dementia', portal: 'neuropsychiatry', targetId: 'np-a2' }
    ]
  },
  {
    id: 'np-j2',
    categoryId: 'J',
    code: 'J.02',
    trSlug: 'yatakbasi-yurutucu-islev-muayene-ilkeleri',
    enSlug: 'bedside-executive-function-examination-principles',
    titleTr: 'Yatakbaşı Yürütücü İşlev Muayene İlkeleri (Telifsiz Kavramsal Çerçeve)',
    titleEn: 'Bedside Executive Function Examination Principles (Non-Proprietary Framework)',
    subtitleTr: 'Set değiştirme, yanıt inhibisyonu, motor sıralama ve perseverasyon kavramlarının klinik yorumu',
    subtitleEn: 'Conceptual bedside evaluation of set-shifting, inhibitory control, motor programming, and perseveration',
    summaryTr:
      'Yürütücü işlevler; hedef belirleme, dikkat esnekliği, otomatik dürtüleri frenleme ve karmaşık motor/bilişsel adımları sıralama yeteneklerini kapsar. Yatakbaşında telifli ticari test formlarının madde metinlerini kullanmadan da hekim; hastanın konuşma akışı, günlük planlama öyküsü ve standart serbest klinik muayene ilkeleriyle (motor programlama, çelişen komutlarda yanıt baskılama, sözel akıcılık kavramı ve perseverasyon gözlemi) DLPFC/OFC işlevselliğini değerlendirebilir.',
    summaryEn:
      'Executive functions encompass goal formulation, cognitive flexibility (set-shifting), inhibitory control, working memory, and sequential motor programming. Without reproducing proprietary or copyrighted test items/sheets, clinicians can systematically assess executive capacity bedside through spontaneous behavioral observation plus conceptual domains: motor sequencing, response inhibition, generative fluency, and cognitive shifting.',
    neurobiologyTr:
      'Dorsolateral prefrontal korteks (çalışma belleği, planlama), inferior frontal girus/orbitofrontal korteks (yanıt inhibisyonu) ve dorsal anterior singulat korteks (hata izleme ve çatışma çözümü) arasındaki bütünleşik ağ.',
    neurobiologyEn:
      'Integrated recruitment of dorsolateral prefrontal cortex (working memory/planning), right inferior frontal/orbitofrontal cortex (inhibitory control), and dorsal anterior cingulate (conflict monitoring).',
    clinicalFeaturesTr: [
      'Motor programlama ve perseverasyon kavramı: Ardışık el hareketlerini sırayla değiştirme sırasında eski harekette takılıp kalma (perseverasyon) frontal-striatal disfonksiyonu gösterir.',
      'Yanıt inhibisyonu kavramı: Alışkanlık haline gelmiş otomatik tepkiyi bastırıp kurala göre zıt tepki verme (ör. go/no-go prensibi) orbitofrontal/inferior frontal kontrolü sınar.',
      'Üretici akıcılık kavramı: Fonemik (harf temelli — daha çok sol frontal) ve semantik (kategori temelli — daha çok temporal-semantik) üretim arasındaki ayrışma lokalizasyon ipucu sunar.'
    ],
    clinicalFeaturesEn: [
      'Motor sequencing & perseveration: difficulty switching cleanly across sequential motor patterns reflects frontal-striatal programming deficits.',
      'Response inhibition (go/no-go principles): failure to withhold prepotent habitual responses flags ventral/inferior frontal disinhibition.',
      'Generative fluency splits: letter/phonemic fluency depends heavily on left frontal search initiation, whereas semantic category fluency relies more on temporal semantic networks.'
    ],
    differentialDiagnosisTr: [
      'Deliryum (dikkat/uyanıklık bozuksa yürütücü işlev testi yorumlanamaz!)',
      'Düşük eğitim düzeyi, dil bariyeri, yorgunluk veya ağır performans kaygısı',
      'Kaba motor apraksi veya parkinsonizm bradikinezisi (motor hız yavaşlığını bilişsel hata sanmamak gerekir)'
    ],
    differentialDiagnosisEn: [
      'Acute delirium or inattention (executive failure secondary to impaired arousal/attention)',
      'Limited formal schooling, language discordance, fatigue, or severe anxiety',
      'Motor bradykinesia or limb apraxia confounding timed motor maneuvers'
    ],
    workupAndBiomarkersTr: [
      'Yürütücü performans daima temel dikkat, görme/işitme, eğitim ve motor hız düzeyiyle birlikte yorumlanmalıdır.',
      'Gerçek dünya ekolojik geçerliliği: Hastanın ilaçlarını, faturalarını ve günlük rutini bağımsız yönetip yönetemediğiyle korele edilir.'
    ],
    workupAndBiomarkersEn: [
      'Interpret all executive observations relative to baseline education, language, visual/motor speed, and attention.',
      'Correlate bedside findings with real-world functional autonomy (medication management, financial planning, safety).'
    ],
    redFlagsTr: [
      'Standartlaştırılmış nöropsikolojik bataryaların veya telifli ölçeklerin (ör. FAB, MoCA) birebir madde içerikleri lisanssız biçimde çoğaltılmamalı ve norm düzeltmesi yapılmadan demans tanısı için tek başına kullanılmamalıdır.',
      'Tek bir "kötü" yatakbaşı gözlemi asla tek başına demans veya kapasite yokluğu anlamına gelmez.'
    ],
    redFlagsEn: [
      'Respect licensing boundaries of proprietary instruments (FAB, MoCA, D-KEFS); never deploy unnormed single-task errors alone to adjudicate dementia or legal capacity.',
      'Never interpret executive tests during active intoxication or acute delirium.'
    ],
    managementHierarchyTr: [
      'Formal nicel ölçüm gerekiyorsa lisanslı/normlu nöropsikolojik değerlendirmeye yönlendirme.',
      'Bozuk alanın niteliğine göre çevresel/işlevsel destek planı (hatırlatıcılar, tek basamaklı yönergeler, karar destek düzenlemeleri).'
    ],
    managementHierarchyEn: [
      'Refer for formal licensed, demographically normed neuropsychological assessment when diagnostic precision or capacity determination is needed.',
      'Implement domain-tailored environmental scaffolding based on specific executive strengths and bottlenecks.'
    ],
    clinicalPearlsTr: [
      'Echolalia (karşıdakinin sözünü tekrarlama) ve kullanım davranışı (masadaki gözlüğü/kalemi komutu olmadan hemen takma/alma) ileri frontal disinhibisyonun en net yatakbaşı gözlemleridir.',
      'Fonemik akıcılığın kategori akıcılığından belirgin kötü olması frontal-subkortikal tutulum lehine, kategori akıcılığının çok daha düşük olması ise Alzheimer/temporal semantik ağ lehine pratik bir ipucudur.'
    ],
    clinicalPearlsEn: [
      'Utilization behavior (automatically reaching for objects on the desk without cue) and echopraxia are powerful unprompted bedside markers of frontal disinhibition.',
      'Comparing phonemic vs semantic fluency helps differentiate frontal-subcortical patterns from temporal semantic degradation.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Yürütücü İşlev Bilişsel Alanı Değerlendirme İlkeleri · ICD-11: 6D8Z / MB21',
    icdDsmFramingEn: 'DSM-5-TR: Executive Function Cognitive Domain Principles · ICD-11: 6D8Z / MB21',
    references: [
      'Lezak MD et al. — Neuropsychological Assessment (5th Ed.) — Executive Functions',
      'Luria AR — Higher Cortical Functions in Man (Conceptual Motor Sequencing & Inhibition)'
    ],
    crossLinks: [
      { labelTr: 'Ölçek Yorum & Telif Sınırları', labelEn: 'Screening Caveats & Licensing', portal: 'neuropsychiatry', targetId: 'np-j5' },
      { labelTr: 'Beş Frontal-Subkortikal Devre', labelEn: 'Frontal-Subcortical Circuits', portal: 'neuropsychiatry', targetId: 'np-j1' }
    ]
  },
  {
    id: 'np-j3',
    categoryId: 'J',
    code: 'J.03',
    trSlug: 'afazi-apraksi-ve-agnozi-kortikal-lokalizasyon',
    enSlug: 'aphasia-apraxia-and-agnosia-cortical-localization',
    titleTr: 'Afazi, Apraksi ve Agnozide Kortikal Lokalizasyon İlkeleri',
    titleEn: 'Aphasia, Apraxia & Agnosia: Cortical Localization Principles',
    subtitleTr: 'Wernicke afazisinin psikoz/mani sanılması, ideomotor apraksi ve görsel/taktil agnoziler',
    subtitleEn: 'Wernicke aphasia masquerading as thought disorder, ideomotor apraxia, and visual agnosia',
    summaryTr:
      'Kortikal yüksek işlev bozuklukları olan afazi, apraksi ve agnozi, psikiyatride şizofreni düşünce bozukluğu, katatoni veya demans/konversiyon ile sık karıştırılır. Özellikle hemiparezi olmaksızın gelişen akıcı Wernicke afazisi ("kelime salatası" benzeri parafazik konuşma ve anlama bozukluğu) acil serviste sıklıkla psikotik düşünce dağınıklığı ya da mani sanılarak yanlışlıkla psikiyatriye konsülte edilir.',
    summaryEn:
      'Cortical higher-order deficits—aphasia, apraxia, and agnosia—are classic traps in acute psychiatry. Notably, fluent Wernicke aphasia lacking hemiparesis produces rapid paraphasic speech and impaired comprehension that emergency teams frequently misidentify as psychotic thought disorder ("word salad"), mania, or delirium.',
    neurobiologyTr:
      'Sol perisilviyan dil ağı (Broca — inferior frontal, Wernicke — posterior superior temporal, arkuat fasikül), sol pariyetal praksi ağı (motor planlama engramları) ve oksipitotemporal ventral ("ne") / oksipitopariyetal dorsal ("nerede") tanıma yolakları.',
    neurobiologyEn:
      'Dominant perisylvian language network (Broca, Wernicke, arcuate fasciculus), left inferior parietal praxis hubs, and ventral/dorsal occipitotemporal-parietal recognition streams.',
    clinicalFeaturesTr: [
      'Wernicke afazisi vs Şizofreni kelime salatası: Wernicke hastası akıcı ve normal prozodili konuşur ama ses/anlam parafazileri ("kulaç" yerine "bulaş", uydurma sözcükler) yapar ve basit sözel komutları anlamaz; yazılı/görsel ipuçları da bozuktur; şizofreni hastasında genellikle nörolojik tekrarlama/adlandırma bozulmaz ve akuttur!',
      'Apraksi: Güçsüzlük, ataksi veya anlama sorunu olmadığı halde öğrenilmiş amaçlı motor eylemi (anahtar çevirme, saç tarama) yapamama (sol pariyetal/premotor veya kallozal).',
      'Agnozi: Primer duyu (görme/dokunma) sağlamken nesneyi veya yüzü (prosopagnozi — bilateral/sağ fuziform girus) tanıyamama.'
    ],
    clinicalFeaturesEn: [
      'Wernicke aphasia vs formal thought disorder: Wernicke presents abruptly with fluent yet paraphasic speech, impaired auditory comprehension, and impaired repetition despite absent limb weakness—whereas psychotic disorganized speech preserves basic comprehension and repetition.',
      'Ideomotor apraxia: inability to pantomime or execute skilled learned gestures despite intact strength, sensation, and comprehension.',
      'Visual/associative agnosia and prosopagnosia: intact visual acuity yet inability to recognize objects or familiar faces (fusiform gyrus).'
    ],
    differentialDiagnosisTr: [
      'Akut psikotik düşünce bozukluğu veya manik basınçlı konuşma',
      'Logopenik / semantik / akıcı olmayan Primer Progresif Afazi (PPA — sinsi başlangıç)',
      'Kortikobazal sendrom (asimetrik apraksi + yabancı uzuv / "alien limb" fenomeni)'
    ],
    differentialDiagnosisEn: [
      'Acute psychotic disorganization or manic flight of ideas',
      'Primary Progressive Aphasia variants (chronic insidious course vs acute stroke onset)',
      'Corticobasal syndrome (asymmetric limb apraxia, dystonia, alien limb phenomenon)'
    ],
    workupAndBiomarkersTr: [
      'Dil muayenesinin 6 temel ekseni: Spontan akıcılık, anlama, tekrarlama, adlandırma, okuma ve yazma (akıcı + bozuk anlama + bozuk tekrarlama = Wernicke!).',
      'Akut başlangıçlı Wernicke şüphesinde acil beyin BT/MRI-DWI (sol MCA posterior dal infarktı veya HSV ensefaliti ekartasyonu!)'
    ],
    workupAndBiomarkersEn: [
      'Evaluate the six bedside language pillars: fluency, comprehension, repetition, naming, reading, and writing.',
      'Urgent brain MRI-DWI (and rule out HSV encephalitis) for acute fluent aphasia.'
    ],
    redFlagsTr: [
      '60 yaş üstü hastada aniden başlayan anlamsız akıcı konuşma ve komutlara uymama acil İNME kodu (sol posterior temporal infarkt) açısından değerlendirilmelidir!',
      'Herpes ensefaliti de sıklıkla sol temporal afazi ve ateş/konfüzyonla başlayabilir.'
    ],
    redFlagsEn: [
      'Sudden-onset incoherent fluent speech in an older adult without psychiatric history is an acute stroke emergency until DWI MRI excludes left posterior MCA infarction.',
      'Fever plus acute temporal aphasia demands immediate evaluation for HSV encephalitis.'
    ],
    managementHierarchyTr: [
      'Akut vasküler veya enfeksiyöz nedene (tromboliz/asiklovir) zaman kaybetmeden müdahale etmek.',
      'Konuşma-dil terapisi (SLT), yazılı/görsel alternatif iletişim araçları ve aile eğitimi.'
    ],
    managementHierarchyEn: [
      'Immediate acute stroke or encephalitis management without delaying for psychiatric admission.',
      'Targeted speech-language therapy and multimodal visual/gestural communication aids.'
    ],
    clinicalPearlsTr: [
      'Wernicke hastası sıklıkla anksiyöz, kuşkucu ve konuşulanları anlamadığı için sinirli/paranoid tepkili olabilir — bu da "akut psikoz" yanlış etiketini güçlendirir.',
      'Basit bir tekrarlama ve adlandırma kontrolü dakikalar içinde inme ile psikozu birbirinden ayırabilir.'
    ],
    clinicalPearlsEn: [
      'Patients with acute Wernicke aphasia often become irritable and suspicious because they cannot understand people around them—do not mistake frustration for paranoia.',
      'Testing comprehension and simple repetition cleanly separates aphasia from psychotic derailment.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Dil (Afazi), Praksi ve Algısal Tanıma Alanları · ICD-11: MB44 / 6D8Y',
    icdDsmFramingEn: 'DSM-5-TR: Language (Aphasia), Praxis & Gnosis Neurocognitive Domains · ICD-11: MB44 / 6D8Y',
    references: [
      'Mesulam MM — Principles of Behavioral and Cognitive Neurology (Aphasia, Apraxia, Agnosia)',
      'Kertesz A — The Western Aphasia Battery & Bedside Localization Frameworks'
    ],
    crossLinks: [
      { labelTr: 'Posterior Kortikal Atrofi', labelEn: 'Posterior Cortical Atrophy', portal: 'neuropsychiatry', targetId: 'np-a8' },
      { labelTr: 'Sağ Hemisfer Sendromları', labelEn: 'Right-Hemisphere Syndromes', portal: 'neuropsychiatry', targetId: 'np-j4' }
    ]
  },
  {
    id: 'np-j4',
    categoryId: 'J',
    code: 'J.04',
    trSlug: 'sag-hemisfer-sendromlari-ihmal-anosognozi-aprozodi',
    enSlug: 'right-hemisphere-syndromes-neglect-anosognosia-aprosodia',
    titleTr: 'Sağ Hemisfer Sendromları: Hemispasyal İhmal, Anosognozi ve Aprozodi',
    titleEn: 'Right-Hemisphere Syndromes: Hemispatial Neglect, Anosognosia & Aprosodia',
    subtitleTr: 'Sol uzamı yok sayma, felci inkâr (Babinski anosognozisi), somatoparafreni ve düz duygu tonu',
    subtitleEn: 'Left spatial neglect, anosognosia for hemiplegia, somatoparaphrenia, and affective aprosodia',
    summaryTr:
      'Sağ hemisfer (çoğunlukla non-dominant paryetal ve frontal-limbik ağlar) lezyonları dil akıcılığını koruduğu için konuşma muayenesinde kolayca "normal" sanılabilir; oysa hastanın sol taraf uzamı algılayamaması (hemispasyal ihmal), kendi sol felcini kesin olarak reddetmesi (anosognozi), sol kolunun başkasına ait olduğunu sanması (somatoparafreni) ve ses tonundaki duygusal ifadeyi kaybetmesi/anlayamaması (aprozodi) psikiyatride sık yanlış tanılara yol açar.',
    summaryEn:
      'Right-hemisphere lesions spare basic propositional language yet produce striking neuropsychiatric syndromes frequently misinterpreted clinically: left hemispatial neglect, anosognosia for hemiplegia, somatoparaphrenia (disowning or attributing the left limb to someone else), and expressive/receptive aprosodia (flat vocal affect mistaken for depression or poor emotional comprehension).',
    neurobiologyTr:
      'Sağ hemisfer her iki görsel-mekansal alanı (hem sağı hem solu) tararken sol hemisfer esasen yalnızca sağ yarı alanı tarar; bu asimetri nedeniyle sağ inferior paryetal lobül, temporopariyetal bileşke veya superior longitudinal fasikül hasarında ağır sol ihmal oluşur.',
    neurobiologyEn:
      'Because the right hemisphere attends bilaterally across spatial hemifields while the left attends primarily rightward, right inferior parietal/temporoparietal injury selectively induces profound left-sided neglect and impaired bodily self-awareness.',
    clinicalFeaturesTr: [
      'Hemispasyal ihmal: Hastanın tabağın sadece sağ yarısındaki yemeği yemesi, yüzünün sol yarısını tıraş etmemesi, kapıların sol pervazına çarpması; çift taraflı eşzamanlı uyarıda (extinction) sol uyaranı söndürmesi.',
      'Anosognozi & Somatoparafreni: Sol kolu felçliyken "bir şeyim yok, yürüyebilirim" ısrarı veya "yatağımdaki bu kol başka bir hastanın" ifadesi (hemen "sanrısal psikoz" denmemelidir!).',
      'Aprozodi: Ekspresif aprozodide tekdüze robotik ses tonu (depresif küntlük sanılır); reseptif aprozodide karşısındakinin öfkeli mi üzgün mü konuştuğunu ses tonundan anlayamama.'
    ],
    clinicalFeaturesEn: [
      'Left hemispatial neglect: eating only food on the right half of the plate, ignoring people approaching from the left, or omitting left-side details when drawing; extinction on double simultaneous stimulation.',
      'Anosognosia & Somatoparaphrenia: adamant denial of left hemiplegia or claiming the paralyzed limb belongs to someone else—distinct from primary schizophrenia.',
      'Aprosodia: flat monotone vocal prosody (mimicking depressive psychomotor flatness) or inability to decode emotional tone in others.'
    ],
    differentialDiagnosisTr: [
      'Primer paranoid psikoz veya bizar somatik hezeyanlar (somatoparafreni organik sağ paryetal sendromdur)',
      'Majör depresyon (ekspresif aprozodi hastanın içsel olarak üzgün olmamasıyla ayrılır)',
      'Sol homonim hemianopsi (görme alanı kaybında hasta başını çevirerek telafi eder; ihmalde sol tarafa dikkat yönelmez)'
    ],
    differentialDiagnosisEn: [
      'Primary psychotic somatic delusions (somatoparaphrenia reflects right temporoparietal/insular disruption)',
      'Major depressive flatness (verify internal mood separately from vocal prosody)',
      'Isolated left homonymous hemianopia (patients actively turn gaze to compensate, unlike neglect)'
    ],
    workupAndBiomarkersTr: [
      'Yatakbaşı dikkat taraması: Çift taraflı eşzamanlı dokunsal/görsel uyaran (extinction), görsel arama ve basit serbest kopyalama/çizgi bölme kavramları.',
      'Beyin MRI/BT ile sağ paryetal, sağ insula, sağ talamus veya sağ frontal infarkt/tümör değerlendirmesi.'
    ],
    workupAndBiomarkersEn: [
      'Bedside double simultaneous tactile/visual extinction, visual scanning observation, and bisection concepts.',
      'Brain MRI/CT evaluating right parietal, insular, thalamic, or frontoparietal lesions.'
    ],
    redFlagsTr: [
      'Anosognozi + ihmal nedeniyle hasta yataktan yardımsız kalkıp sol tarafından ağır düşebilir.',
      'Somatoparafreniyi şizofreni sanıp yüksek doz antipsikotik vermek inme sonrası iyileşmeyi ve güvenliği bozar.'
    ],
    redFlagsEn: [
      'High fall risk as anosognosic patients attempt unassisted transfers despite dense hemiparesis.',
      'Avoid treating right-parietal somatoparaphrenia with heavy neuroleptics as idiopathic psychosis.'
    ],
    managementHierarchyTr: [
      'Öncelik düşme önleme, rehabilitasyon ekibinin yatak/masa düzenini sağ taraftan yaklaşarak (ancak sol tarafı tarama egzersizleriyle çalıştırarak) uyarlaması.',
      'Prizma adaptasyonu, sol uzva dikkat yönlendirme eğitimi ve aileye durumun nöroanatomik açıklamasının yapılması.'
    ],
    managementHierarchyEn: [
      'Fall prevention, caregiver education on spatial neglect/somatoparaphrenia, and visual-scanning or prism-adaptation rehabilitation.',
      'Assess mood via direct verbal/contextual inquiry rather than relying on prosody.'
    ],
    clinicalPearlsTr: [
      'Yüksek zekalı ve akıcı konuşan sağ hemisfer inmeli hastalar, standart sözel görüşmede şaşırtıcı biçimde "sağlıklı" görünebilir ta ki tabağının solunu yemediği veya sol kolundan yabancı diye şikayet ettiği fark edilene kadar.',
      'İnme sonrası sol tarafını ihmal eden hastada depresyon sorulurken sadece düz ses tonuna (ekspresif aprozodi) bakılmamalıdır.'
    ],
    clinicalPearlsEn: [
      'Right-hemisphere stroke patients often sound completely fluent and logical until neglect, aprosodia, or somatoparaphrenia is specifically examined.',
      'Double simultaneous stimulation is one of the fastest bedside checks to uncover subtle right parietal neglect.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Sağ Hemisfer / Görsel-Mekansal ve İçgörü Sendromları · ICD-11: MB41 / MB21',
    icdDsmFramingEn: 'DSM-5-TR: Right-Hemisphere Neglect, Anosognosia & Aprosodia Syndromes · ICD-11: MB41 / MB21',
    references: [
      'Heilman KM & Valenstein E — Clinical Neuropsychology (Hemispatial Neglect & Anosognosia)',
      'Ross ED & Monnot M — Neurology of affective prosody and its functional-anatomic organization (Brain and Language)'
    ],
    crossLinks: [
      { labelTr: 'İnme Sonrası Mani', labelEn: 'Post-Stroke Mania & Right Hemisphere', portal: 'neuropsychiatry', targetId: 'np-b4' },
      { labelTr: 'TBH Sonrası Anosognozi', labelEn: 'Post-TBI Anosognosia', portal: 'neuropsychiatry', targetId: 'np-e6' }
    ]
  },
  {
    id: 'np-j5',
    categoryId: 'J',
    code: 'J.05',
    trSlug: 'bilissel-tarama-araclari-yorum-ve-lisans-sinirlari',
    enSlug: 'cognitive-screening-tools-interpretation-and-licensing',
    titleTr: 'Bilişsel Tarama Araçları (MoCA, MMSE, FAB): Klinik Yorum, Hata Payları ve Telif İlkeleri',
    titleEn: 'Cognitive Screening Instruments (MoCA, MMSE, FAB): Clinical Caveats & Licensing Notice',
    subtitleTr: 'Tarama vs tanı ayrımı, eğitim/dil/duyu yanlılıkları, deliryum dışlaması ve telif/eğitim uyumu',
    subtitleEn: 'Screening vs. diagnosis, education/language/sensory bias, delirium exclusion, and copyright compliance',
    summaryTr:
      'Kısa bilişsel tarama araçları (MoCA, MMSE, FAB, Mini-Cog, ACE-III), demans veya fokal bilişsel bozukluk şüphesinde yapılandırılmış bir ilk basamak kesit sağlar; ancak HİÇBİRİ tek başına tanı koydurmaz. Güvenli klinik kullanım iki ilkeye dayanır: (1) Okuryazarlık, eğitim yılı, kültürel/dilsel uyum, görme-işitme kaybı, anksiyete ve deliryum puanları dramatik biçimde çarpıtabilir; (2) MoCA, MMSE ve benzeri araçlar telifli/lisanslı materyallerdir ve yalnızca hak sahiplerinin onayladığı resmi klinik sertifika/lisans koşulları altında uygulanmalıdır.',
    summaryEn:
      'Brief cognitive screening instruments (e.g., MoCA, MMSE, FAB, ACE-III) provide structured triage for cognitive impairment, yet NO screening score alone establishes or excludes dementia. Sound neuropsychiatric practice requires: (1) accounting for education, literacy, cultural/linguistic validity, sensory deficits, mood, and active delirium before interpreting scores; and (2) strict adherence to copyright, training certification, and licensing rules without reproducing proprietary test items.',
    neurobiologyTr:
      'Farklı tarama araçları kortikal ağları eşit ağırlıkta ölçmez: Bazı klasik araçlar oryantasyon ve basit dile ağırlık verip yürütücü/vizyospasyal defisitleri atlayabilirken, diğerleri yürütücü ve gecikmiş hatırlama hassasiyetini artırır.',
    neurobiologyEn:
      'Screening batteries differ markedly in anatomical coverage: orientation/language-heavy screens risk missing early subcortical/executive dysfunction, whereas multi-domain executive/visuospatial screens capture MCI and frontal-vascular deficits earlier.',
    clinicalFeaturesTr: [
      'Tavan (ceiling) ve taban (floor) etkileri: Çok yüksek eğitimli hastada hafif erken demansta puan "normal" görünebilir; düşük eğitim/okuryazarlıkta ise sağlıklı birey "bozuk" görünebilir.',
      'Deliryum tuzağı: Akut konfüzyon/deliryum sırasındaki düşük bir tarama puanı demans tanısı için GEÇERSİZDİR!',
      'Duyusal/motor engeller: Katarakt, işitme azlığı, dominant elde hemiparezi veya depresif "bilmiyorum" yanıtları gerçek bilişi olduğundan kötü gösterir.'
    ],
    clinicalFeaturesEn: [
      'Ceiling and floor effects: high baseline cognitive reserve can mask early neurodegeneration within "normal" cutoffs, while low schooling or literacy inflates false-positive scores.',
      'Delirium confounder: cognitive screening obtained during acute delirium, intoxication, or severe pain NEVER diagnoses chronic dementia.',
      'Sensory/motor bias: uncorrected hearing/vision loss or limb paresis artificially lowers scores unless domain accommodations or alternative screens are applied.'
    ],
    differentialDiagnosisTr: [
      'Deliryum vs demans',
      'Depresif bilişsel yavaşlama veya fonksiyonel bilişsel bozukluk',
      'Kültürel/dilsel uyumsuzluk veya test kaygısı'
    ],
    differentialDiagnosisEn: [
      'Acute delirium vs chronic neurocognitive disorder',
      'Depressive slowing or functional cognitive disorder',
      'Linguistic/educational norm mismatch'
    ],
    workupAndBiomarkersTr: [
      'Her zaman demografik (yaş ve eğitim düzeyi) normlara göre yorumlama + güvenilir yakın öyküsü (günlük yaşam aktivitelerindeki değişim)',
      'Telifli materyal uyumu: Resmi web sitelerinden lisanslı, geçerli yerel dil formlarının (ve gerekiyorsa eğitim sertifikasyonunun) kullanılması; izinsiz madde kopyalamaktan kaçınılması.'
    ],
    workupAndBiomarkersEn: [
      'Always interpret scores using validated age/education-adjusted local norms paired with collateral functional assessment (ADLs/IADLs).',
      'Ensure appropriate institutional licensing, formal training certification where required, and use of official validated language versions.'
    ],
    redFlagsTr: [
      'Tek bir sayısal kesme skoruna (cutoff) bakıp hastaya Alzheimer veya demans tanısı koymak ciddi klinik hatadır.',
      'Telifli test sorularını ve puanlama anahtarlarını herkese açık web sayfalarında/uygulamalarda yayınlamak telif ihlalidir ve test güvenliğini (practice/coaching effect) bozar.'
    ],
    redFlagsEn: [
      'Never diagnose dementia solely from a single screening cutoff score without longitudinal functional history and medical workup.',
      'Never publish or distribute proprietary scale questions, stimuli, or scoring sheets publicly—doing so violates copyright and compromises clinical test validity.'
    ],
    managementHierarchyTr: [
      'Tarama skoru sınırda veya klinik kuşkuluysa: Önce deliryum/ilaç/duyusal eksiklikleri düzelt -> 3–6 ay sonra paralel alternatif form veya kapsamlı resmi nöropsikolojik değerlendirme iste.',
      'Bilişsel tarama sonucunu hastaya aktarırken "testten kaldınız" değil, hangi bilişsel alanların desteklenmeye ihtiyaç duyduğunu açıkla.'
    ],
    managementHierarchyEn: [
      'When screening is equivocal: resolve reversible confounders first, then refer for comprehensive licensed neuropsychological testing or repeat using validated alternate forms.',
      'Communicate results in terms of functional domains and strengths rather than stigmatizing "pass/fail" labels.'
    ],
    clinicalPearlsTr: [
      'Önemli klinik kural: Hastanın gözlük ve işitme cihazı takılı olmadan uygulanan hiçbir bilişsel test geçerli değildir.',
      'Mekansal ve kültürel geçerliliği olmayan doğrudan çeviriler (ör. kültür-spesifik atasözü/hayvan/tarih soruları) ciddi yanlış sınıflamaya yol açar.'
    ],
    clinicalPearlsEn: [
      'Ensure patients wear their eyeglasses and hearing aids before beginning any cognitive assessment.',
      'Examine the pattern of errors across domains (e.g., impaired retrieval helped by cues vs rapid decay) rather than relying solely on the total score.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Nörobilişsel Tarama İlkeleri ve Telif Uyumu · ICD-11: QA0Y / 6D8Z',
    icdDsmFramingEn: 'DSM-5-TR: Cognitive Screening Interpretation & Licensing Principles · ICD-11: QA0Y / 6D8Z',
    references: [
      'Creavin ST et al. — Screening for cognitive impairment and dementia (NICE / Cochrane Diagnostic Test Accuracy Reviews)',
      'American Psychological Association (APA) — Guidelines for Psychological Assessment and Test Security / Copyright'
    ],
    crossLinks: [
      { labelTr: 'Klinik Ölçekler Merkezi', labelEn: 'Clinical Scales Registry', portal: 'professional', section: 'scales' },
      { labelTr: 'Performans Geçerliliği', labelEn: 'Performance Validity Caveats', portal: 'neuropsychiatry', targetId: 'np-j8' }
    ]
  },
  {
    id: 'np-j6',
    categoryId: 'J',
    code: 'J.06',
    trSlug: 'deliryum-yatakbasi-dikkat-muayenesi-ilkeleri',
    enSlug: 'delirium-bedside-attention-assessment-principles',
    titleTr: 'Deliryumda Yatakbaşı Dikkat Değerlendirmesi ve Hipoaktif Alt Tip Tuzakları',
    titleEn: 'Delirium Bedside Attention Assessment & Hypoactive Subtype Pitfalls',
    subtitleTr: 'CAM/4AT kavramsal mantığı, uyanıklık/dikkat bozukluğu ve yaşlıda depresyonla karışma riski',
    subtitleEn: 'CAM/4AT diagnostic logic, acute arousal/attention disturbance, and hypoactive vs depression mimics',
    summaryTr:
      'Deliryum, genel tıbbi veya toksik-metabolik bir etkene bağlı gelişen akut ve dalgalanan bir dikkat ve farkındalık bozukluğudur. Hastanede yatan yaşlıların %20–50’sinde görülmesine karşın özellikle sessiz seyreden HİPOAKTİF deliryum %60–70 oranında gözden kaçar ve sıklıkla "depresyon", "demans" ya da "yaşlılık yorgunluğu" sanılır.',
    summaryEn:
      'Delirium is an acute, fluctuating disturbance in attention, awareness, and cognition driven by underlying physiological stress, drugs, or metabolic illness. Although highly prevalent in hospitalized older adults, hypoactive delirium is missed in 60–70% of cases—frequently misattributed to depression, stable dementia, or hospital fatigue.',
    neurobiologyTr:
      'Asendan retiküler aktive edici sistem (ARAS) ile prefrontal-pariyetal dikkat ağları arasındaki nörotransmitter dengesizliği (özellikle akut kolinerjik yetmezlik ve dopaminerjik/GABAerjik dalgalanma + sistemik sitokin sinyallemesi).',
    neurobiologyEn:
      'Acute cholinergic deficiency combined with dopaminergic/GABAergic imbalance and systemic neuroinflammatory signaling across ascending reticular arousal and frontoparietal attention networks.',
    clinicalFeaturesTr: [
      'Çekirdek tanısal özellikler (CAM/DSM-5-TR mantığı): (1) Akut başlangıç ve gün içinde dalgalanan seyir, (2) Dikkat bozukluğu (sürdürme, odaklama ve kaydırma güçlüğü), (3) Değişmiş bilinç/uyanıklık düzeyi veya dezorganize düşünce.',
      'Alt tipler: Hiperaktif (ajitasyon, halüsinasyon), Hipoaktif (letarji, yavaşlık — EN YÜKSEK MORTALİTELİ ve en sık atlanan tip!) ve Mikst.',
      'Basit yatakbaşı dikkat kontrolü ilkeleri: Basit harf/sayı dizisi taraması veya ayları geriye sayma gibi sürdürülebilir dikkat görevleri sırasında hastanın kolayca dağılması/duraksaması (uyanıklık düzeyinden bağımsız olamaz).'
    ],
    clinicalFeaturesEn: [
      'Core diagnostic logic (DSM-5-TR / CAM / 4AT frameworks): acute onset and fluctuating course + impaired attention/awareness + disorganized thinking or altered arousal.',
      'Motor subtypes: Hyperactive, Hypoactive (quiet, lethargic, highest missed-diagnosis rate and elevated mortality), and Mixed.',
      'Bedside attention focus: evaluate sustained attention and arousal directly rather than jumping straight to memory questions.'
    ],
    differentialDiagnosisTr: [
      'Demans üzerine binmiş deliryum ("delirium superimposed on dementia" — demanslı hastada ani kötüleşme aksine kanıt olana kadar deliryumdur!)',
      'Hipoaktif deliryum vs majör depresyon (deliryum saatler/günler içinde başlar ve gün içinde dalgalanır; bilinç/dikkat sislenmesi vardır)',
      'Nonkonvülzif status epileptikus veya Wernicke ensefalopatisi'
    ],
    differentialDiagnosisEn: [
      'Delirium superimposed on dementia (acute deterioration in dementia = delirium until proven otherwise)',
      'Hypoactive delirium vs major depression (delirium evolves acutely over hours-days with fluctuating attention/arousal)',
      'Nonconvulsive status epilepticus or Wernicke encephalopathy'
    ],
    workupAndBiomarkersTr: [
      'PINCH-ME sistematik neden taraması: Pain (ağrı), Infection (enfeksiyon), Nutrition/Hydration, Constipation (kabızlık), Hypoxia/Metabolic, Medications (özellikle antikolinerjik, opioid, benzodiazepin, steroid) & Environment.',
      'Temel laboratuvar, oksijen satürasyonu, EKG, enfeksiyon odağı ve alkol/benzodiazepin yoksunluğu kontrolü.'
    ],
    workupAndBiomarkersEn: [
      'Systematic etiology search (PINCH-ME): Pain, Infection, Nutrition/dehydration, Constipation/urinary retention, Hypoxia/electrolytes, Medications/withdrawal, Environment.',
      'Vital signs/SpO2, CBC/BMP, calcium, hepatic/renal/ammonia if indicated, and medication reconciliation.'
    ],
    redFlagsTr: [
      'Deliryuma altta yatan nedeni çözmeden rutin profilaktik veya yüksek doz antipsikotik başlamak mortaliteyi ve hastanede yatış süresini azaltmaz — aksine antikolinerjik/sedatif/QTc zararı yaratabilir.',
      'Antipsikotikler yalnızca kendi veya başkalarının güvenliğini tehdit eden şiddetli ajitasyonda (ve alkol/benzo yoksunluğu ile DLB dışlandıktan sonra!) en kısa sürede, en düşük dozda düşünülmelidir.'
    ],
    redFlagsEn: [
      'Antipsychotics do NOT shorten delirium duration or reduce mortality (NICE CG103 / MIND-USA); never treat hypoactive delirium with antipsychotics.',
      'Reserve lowest-dose antipsychotics strictly for severe threatening agitation after excluding alcohol/benzo withdrawal, DLB, and prolonged QTc.'
    ],
    managementHierarchyTr: [
      '1. Altta yatan tıbbi/toksik tetikleyicileri hızla tedavi et ve antikolinerjik/sedatif ilaçları durdur.',
      '2. Çok bileşenli non-farmakolojik bakım (HELP ilkeleri): Gözlük/işitme cihazını tak, saat/takvimle oryantasyon sağla, erken mobilizasyon, gece kesintisiz uyku koruma ve aile ziyareti.',
      '3. Alkol veya benzodiazepin yoksunluğunda deliryum tremens tedavisi antipsikotik değil benzodiazepindir.'
    ],
    managementHierarchyEn: [
      '1. Treat reversible medical precipitants and deprescribe anticholinergic/deliriogenic drugs.',
      '2. Multicomponent non-pharmacological care (HELP principles): sensory aids (glasses/hearing aids), reorientation, early mobilization, hydration, sleep protection.',
      '3. For alcohol/sedative withdrawal delirium, benzodiazepines—not antipsychotics—are definitive therapy.'
    ],
    clinicalPearlsTr: [
      'Konsültasyon psikiyatrisinde "yaşlı hasta birden depresyona girdi, konuşmuyor, yemiyor" istemlerinin çok büyük bölümü hipoaktif deliryum çıkar; hastanın gün içinde açılıp kapandığı hemşire notlarından yakalanır.',
      'Damar içi kateterler, mesane sondaları ve fiziksel tespitler ("tethered patient") deliryumu daha da kötüleştirir.'
    ],
    clinicalPearlsEn: [
      'Consults for "sudden quiet depression" in an older medical/surgical inpatient are frequently missed hypoactive delirium—check nursing shift logs for nocturnal confusion.',
      'Early removal of unnecessary urinary catheters and physical restraints accelerates delirium resolution.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Deliryum (Hiperaktif / Hipoaktif / Mikst) · ICD-11: 6D70',
    icdDsmFramingEn: 'DSM-5-TR: Delirium (Hyperactive, Hypoactive, Mixed) · ICD-11: 6D70',
    references: [
      'NICE Guideline CG103 — Delirium: prevention, diagnosis and management in hospital and long-term care',
      'Inouye SK et al. — Delirium in elderly people (Lancet) & MIND-USA Trial (NEJM)',
      'https://www.nice.org.uk/guidance/cg103'
    ],
    crossLinks: [
      { labelTr: 'Deliryum Klinik Rehberi', labelEn: 'Delirium Clinical Monograph', portal: 'professional', section: 'disorders', targetId: 'delirium' },
      { labelTr: 'Antikolinerjik Bilişsel Yük', labelEn: 'Anticholinergic Burden', portal: 'neuropsychiatry', targetId: 'np-l3' }
    ]
  },
  {
    id: 'np-j7',
    categoryId: 'J',
    code: 'J.07',
    trSlug: 'katatoni-sistematik-motor-ve-konusma-muayenesi',
    enSlug: 'catatonia-systematic-motor-speech-exam-principles',
    titleTr: 'Katatonide Sistematik Motor ve Konuşma Muayene İlkeleri',
    titleEn: 'Catatonia: Systematic Motor/Speech Exam & Lorazepam Challenge Principles',
    subtitleTr: 'DSM-5-TR ve ICD-11 belirti kümeleri, tıbbi nedenler, lorazepam testi ve malign katatoni acili',
    subtitleEn: 'DSM-5-TR/ICD-11 symptom clusters, medical etiologies, lorazepam challenge, and malignant catatonia',
    summaryTr:
      'Katatoni artık yalnızca şizofreninin bir alt tipi değil; duygudurum bozuklukları (bipolar/depresyon), otizm, otoimmün ensefalitler (özellikle anti-NMDAR), metabolik bozukluklar ve ilaç çekilmesiyle ortaya çıkan özgül bir psikomotor sendromdur. Tanısı yatakbaşında gözleme dayalı sistematik motor, postür ve konuşma muayenesine dayanır; erken tanınmazsa otonomik çöküşle giden ölümcül Malign Katatoniye ilerleyebilir.',
    summaryEn:
      'Catatonia is a distinct psychomotor syndrome spanning affective disorders (most commonly), autoimmune encephalitis (notably anti-NMDAR), autism, structural frontal-basal ganglia injury, and drug withdrawal. Bedside recognition hinges on systematic observation of speech, posture, motor tone, and echo/automatic behaviors; unrecognized catatonia risks progression to life-threatening malignant catatonia or D2-blocker precipitation of NMS.',
    neurobiologyTr:
      'Tamamlayıcı motor alan (SMA), premotor korteks, bazal ganglionlar ve talamus arasındaki GABA-A hipofonksiyonu ile glutamaterjik/dopaminerjik modülasyon bozukluğu.',
    neurobiologyEn:
      'Reduced GABA-A inhibitory tone across supplementary motor area (SMA), basal ganglia, and thalamocortical motor circuits paired with dopaminergic/NMDA dysregulation.',
    clinicalFeaturesTr: [
      'Hipokinetik/çekilme belirtileri: Stupor (uyarana yanıtsız uyanıklık), mutizm, negativizm (komutlara veya pasif harekete direnç), postür alma ve balmumu esnekliği / katalepsi.',
      'Hiperkinetik/yineleyici belirtiler: Amaçsız ajitasyon, mannerizm, stereotipi, grimasing, ekolali (söz tekrarı) ve ekopraksi (hareket taklidi).',
      'Otonomik uyarı (Malign Katatoni): Ateş, taşikardi, labil tansiyon, diyaforez ve artmış CK — acil EKT adayıdır!'
    ],
    clinicalFeaturesEn: [
      'Retarded/stuporous cluster: stupor, mutism, negativism (gegenhalten/oppositional resistance), catalepsy, waxy flexibility, and posturing.',
      'Excited/echo cluster: purposeless agitation, mannerisms, stereotypies, grimacing, echolalia, and echopraxia.',
      'Malignant catatonia signs: fever, tachycardia, labile BP, diaphoresis, and elevated CK—requiring urgent intervention.'
    ],
    differentialDiagnosisTr: [
      'Nöroleptik malign sendrom (NMS — katatoniyle yüksek örtüşme; D2 bloker maruziyeti sonrası gelişir)',
      'Nonkonvülzif status epileptikus (NCSE — mutlaka EEG ile ayırt edilmelidir!)',
      'Anti-NMDAR ensefaliti (özellikle yeni başlangıçlı genç hastada katatoni + orofasial diskinezi)',
      'Abuli/akinetik mutizm ve locked-in sendromu'
    ],
    differentialDiagnosisEn: [
      'Neuroleptic malignant syndrome (overlapping spectrum often precipitated when antipsychotics are given to catatonic patients)',
      'Nonconvulsive status epilepticus (requires EEG—both respond to benzodiazepines)',
      'Anti-NMDAR encephalitis (especially in young patients with subacute psychosis/catatonia)',
      'Akinetic mutism or locked-in syndrome'
    ],
    workupAndBiomarkersTr: [
      'Sistematik yatakbaşı muayene çerçevesi (BFCRS kavramsal alanları — telifli form ilkelerine uyularak klinik gözlem) + hayati bulgular, CK, lökosit, elektrolit, demir (düşük serum demiri malign katatoni/NMS riskiyle ilişkilendirilmiştir).',
      'Organik nedenlerin dışlanması: Beyin MRI, EEG (NCSE için!) ve atipik/yeni başlangıçlı olgularda BOS otoantikor taraması; klozapin veya benzodiazepin ani kesilme öyküsü!'
    ],
    workupAndBiomarkersEn: [
      'Systematic bedside motor/speech exam alongside vitals, CK, CBC, metabolic panel, and serum iron (low iron correlates with malignant conversion).',
      'Medical rule-out: EEG (for NCSE), brain MRI, autoimmune encephalitis workup in subacute new-onset catatonia, and review for abrupt clozapine/benzodiazepine withdrawal.'
    ],
    redFlagsTr: [
      'Katatonik hastaya haloperidol veya yüksek etkili D2 bloker uygulamak hastayı Malign Katatoniye / NMS’ye sokabilir!',
      'Uzun süren hareketsizlikte DVT/pulmoner emboli, bası yarası, dehidrasyon ve rabdomiyoliz hızla gelişir — DVT profilaksisi unutulmamalıdır.'
    ],
    redFlagsEn: [
      'CRITICAL HAZARD: Administering high-potency D2 antagonists to an untreated catatonic patient can precipitate NMS or malignant catatonia.',
      'Institute DVT prophylaxis, hydration, and pressure-ulcer care early in immobilized patients.'
    ],
    managementHierarchyTr: [
      '1. Tüm D2-blokerlerini durdur ve altta yatan medikal nedeni (ör. NMDAR ensefaliti, hiponatremi, klozapin kesilmesi) araştır/tedavi et.',
      '2. Birinci basamak akut tedavi: Lorazepam yükleme/testi (genellikle 1–2 mg IV/IM veya PO — solunum izlemiyle; yanıt verirse bölünmüş yüksek günlük idame dozlarına çıkılır ve semptom tamamen oturana dek sürdürülüp çok yavaş azaltılır).',
      '3. Benzodiazepine dirençli katatoni veya Malign Katatoni (ateş/otonomik instabilite): ACİL EKT (Elektrokonvülzif Terapi) altın standart hayat kurtarıcı tedavidir; geçici ek seçenek olarak memantin/amantadin veya zolpidem literatürde yer alır.'
    ],
    managementHierarchyEn: [
      '1. Discontinue D2 antagonists and investigate underlying medical/autoimmune or withdrawal etiologies.',
      '2. First-line treatment: Lorazepam challenge (typically 1–2 mg parenteral/oral with airway monitoring); responsive cases require scheduled maintenance dosing followed by gradual taper only after full resolution.',
      '3. Benzodiazepine-refractory or malignant catatonia: Urgent Electroconvulsive Therapy (ECT) is definitive and life-saving.'
    ],
    clinicalPearlsTr: [
      'Klozapinin veya benzodiazepinlerin aniden kesilmesi şiddetli çekilme katatonisinin klasik ve sık atlanan bir nedenidir!',
      'Katatoni bazen yalnızca "konuşmama ve yerinde donma" şeklinde değil, amaçsız sürekli el-kol hareketi ve stereotipik bağırma (eksitasyon tipi katatoni) şeklinde de gelebilir — burada da antipsikotik değil lorazepam hayat kurtarır.'
    ],
    clinicalPearlsEn: [
      'Abrupt clozapine discontinuation is a classic trigger of severe withdrawal catatonia that improves upon clozapine restoration alongside benzodiazepines/ECT.',
      'Excited catatonia is frequently misdiagnosed as acute mania or psychotic agitation—remember that benzodiazepines calm excited catatonia safely whereas haloperidol worsens it.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Katatoni (Başka Bir Ruhsal Bozuklukla / Sağlık Durumuyla İlişkili) · ICD-11: 6A40 / 6E69',
    icdDsmFramingEn: 'DSM-5-TR: Catatonia Associated With Mental Disorder or Medical Condition · ICD-11: 6A40 / 6E69',
    references: [
      'Rogers JP et al. — Evidence-based consensus guidelines for the management of catatonia (British Association for Psychopharmacology, Journal of Psychopharmacology)',
      'Sienaert P et al. — A clinical review of the treatment of catatonia (Frontiers in Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'NMS / Serotonin / Katatoni Triage', labelEn: 'Serotonin / NMS / Catatonia Triage', portal: 'neuropsychiatry', targetId: 'np-l6' },
      { labelTr: 'NCSE Psikiyatrik Taklit', labelEn: 'NCSE Psychiatric Mimic', portal: 'neuropsychiatry', targetId: 'np-d5' }
    ]
  },
  {
    id: 'np-j8',
    categoryId: 'J',
    code: 'J.08',
    trSlug: 'performans-ve-semptom-gecerliligi-ilkeleri',
    enSlug: 'performance-and-symptom-validity-caveats',
    titleTr: 'Nöropsikolojik Testlerde Performans ve Semptom Geçerliliği İlkeleri',
    titleEn: 'Performance & Symptom Validity in Neuropsychological Assessment: Clinical Caveats',
    subtitleTr: 'PVT/SVT kavramları, aşırı yorgunluk/ağrı/ağır demans yanlış pozitifleri ve etik yorum',
    subtitleEn: 'PVT vs SVT frameworks, false-positive pitfalls in severe dementia/fatigue, and ethical interpretation',
    summaryTr:
      'Klinik ve adli nöropsikolojide bilişsel test sonuçlarının yorumlanabilmesi için test edilen kişinin göreve makul katılım gösterip göstermediği (Performans Geçerliliği Testleri — PVT) ve öz-bildirim ölçeklerindeki yanıt tutarlılığı (Semptom Geçerliliği Testleri — SVT) değerlendirilir. Ancak bu göstergelerin hatalı/mekanik yorumlanması (ör. ileri demansta, ağır psikozda, yoğun yorgunlukta veya düşük eğitimde PVT düşüklüğünü "temaruz" sanmak) ciddi adli ve tıbbi haksızlıklara yol açar.',
    summaryEn:
      'In clinical and forensic neuropsychology, Performance Validity Tests (PVTs) evaluate task engagement on cognitive measures while Symptom Validity Tests (SVTs) examine consistency in self-report inventories. Ethical practice demands understanding what validity indicators do NOT prove: failure on an isolated PVT in severe dementia, acute psychosis, delirium, intellectual disability, or profound fatigue can represent a false positive rather than malingering.',
    neurobiologyTr:
      'Bilişsel test performansı yalnızca nöronal kapasiteyi değil; çaba, uyanıklık, ağrı, emosyonel düzenleme, test kaygısı ve motivasyon bağlamını aynı anda yansıtır.',
    neurobiologyEn:
      'Cognitive performance reflects an interaction among structural brain capacity, sustained arousal, mood, pain distraction, language familiarity, and task engagement.',
    clinicalFeaturesTr: [
      'PVT vs SVT ayrımı: Bir hasta nesnel bellek testinde geçerli çaba gösterip öz-bildirim ölçeğinde şikayetlerini abartabilir (SVT yüksek/PVT normal) veya tam tersi; ikisi farklı boyutlardır.',
      'Yanlış pozitif risk grupları: İleri evre demans, orta-ağır zihinsel yetersizlik, aktif katatoni/ağır psikoz, deliryum ve ana dili dışındaki test uygulamaları.',
      'Geçerlilik dışı (non-credible / invalid) sonuç kavramı: "Geçersiz veri" test puanlarının gerçek beyin hasarını ölçemediğini söyler; niyetin bilinçli temaruz mu, FND mi yoksa aşırı yorgunluk mu olduğunu tek başına belirlemez.'
    ],
    clinicalFeaturesEn: [
      'PVT vs SVT dissociation: cognitive engagement and symptom-reporting credibility assess distinct domains and frequently diverge.',
      'Known false-positive risk populations: moderate-to-severe dementia, severe intellectual disability, acute delirium/psychosis, and linguistic/cultural mismatch.',
      'An "invalid/non-credible" cognitive profile means scores cannot be interpreted as lower-bound brain capacity—it does NOT automatically equal malingering.'
    ],
    differentialDiagnosisTr: [
      'Kognitif FND (dikkat/metakognitif kilitlenme) veya somatik amplifikasyon',
      'İlaç sedasyonu, ağır uykusuzluk veya şiddetli migren/kronik ağrı',
      'Gerçek ileri demans (klasik zorunlu seçim testlerinde bile şans düzeyinin belirgin altı nadir görülür ama ileri demans dikkat gerektiren PVT’lerde başarısız olabilir!)'
    ],
    differentialDiagnosisEn: [
      'Functional cognitive disorder or acute attentional block',
      'Severe pain, sleep deprivation, or sedating polypharmacy',
      'Genuine severe dementia causing false failure on attention-demanding embedded PVTs'
    ],
    workupAndBiomarkersTr: [
      'Tek bir geçerlilik ölçeği yerine birden fazla bağımsız göstergenin (PVT/SVT) tüm tıbbi kayıtlar ve davranışsal gözlemlerle bütünleştirilmesi (AACN/NAN uzlaşı ilkeleri).',
      'İleri demans şüphesinde demans-ayarlı geçerlilik kesim noktalarının veya günlük yaşam gözleminin esas alınması.'
    ],
    workupAndBiomarkersEn: [
      'Integrate multiple independent validity measures with longitudinal clinical records, neuroimaging, and observed ADLs (AACN consensus standards).',
      'Apply dementia-adjusted reference thresholds when evaluating older adults with established cognitive impairment.'
    ],
    redFlagsTr: [
      'Şiddetli depresyon, FND veya demansı olan bir hastayı yalnızca tek bir gömülü PVT puanı düşük çıktı diye "yalancı/temaruz" ilan etmek ağır mesleki hata ve etik ihlaldir.',
      'Geçerlilik testlerinin özgül madde ve kural mekanizmalarını kamuya açık biçimde ifşa etmek adli-klinik test güvenliğini yok eder.'
    ],
    redFlagsEn: [
      'Never equate a single failed PVT indicator with intentional malingering, particularly in severe medical, psychotic, or neurodegenerative illness.',
      'Maintain strict test security around proprietary PVT/SVT rules and stimuli.'
    ],
    managementHierarchyTr: [
      'Geçersiz performans görüldüğünde suçlayıcı dil olmadan değerlendirme sınırlılığını raporlamak ve ağrı, uyku, ilaç veya anksiyete optimize edildikten sonra gerektiğinde yeniden değerlendirmek.',
      'Klinik kararları daima nörogörüntüleme, biyobelirteçler ve nesnel işlevsellik verileriyle üçgenlemek.'
    ],
    managementHierarchyEn: [
      'Report invalid profiles neutrally ("results do not reflect reliable minimum cognitive capacity") while addressing pain, fatigue, mood, or sedation before re-testing.',
      'Triangulate diagnostic impressions across imaging, biomarkers, and collateral functional history.'
    ],
    clinicalPearlsTr: [
      'Adli veya tazminat dışı standart klinik ortamlarda dahi düşük katılım görüldüğünde bunun nedeni çoğu zaman temaruz değil, şiddetli kaygı, umutsuzluk, ağrı ya da yanlış anlaşılan yönergelerdir.',
      'Şans düzeyinin istatistiksel olarak anlamlı biçimde altında ("below-chance") performans dışında hiçbiri bilinçli sahteciliğin doğrudan matematiksel kanıtı değildir.'
    ],
    clinicalPearlsEn: [
      'Outside rare statistically below-chance forced-choice scores, PVT failures describe test invalidity—not conscious intent.',
      'Treating a patient’s distress seriously while keeping assessment findings objective maintains clinical integrity.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Nöropsikolojik Geçerlilik Değerlendirme İlkeleri · ICD-11: QA0Y / QC30',
    icdDsmFramingEn: 'DSM-5-TR: Performance & Symptom Validity Assessment Principles · ICD-11: QA0Y / QC30',
    references: [
      'Sweet JJ et al. — American Academy of Clinical Neuropsychology (AACN) 2021 Consensus Conference Statement on Validity Assessment',
      'Bush SS et al. — Symptom validity assessment: practice issues and medical necessity (NAN)'
    ],
    crossLinks: [
      { labelTr: 'Fonksiyonel Bilişsel Bozukluk', labelEn: 'Functional Cognitive Disorder', portal: 'neuropsychiatry', targetId: 'np-g5' },
      { labelTr: 'Yapay Bozukluk vs FND', labelEn: 'Factitious vs Malingering vs FND', portal: 'neuropsychiatry', targetId: 'np-g8' }
    ]
  }
];
