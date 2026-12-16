import type { NeuropsychTopic } from './types';

export const NEUROPSYCH_TOPICS_E_TO_F: NeuropsychTopic[] = [
  // =========================================================================
  // CATEGORY E — TBI & Post-Concussion Syndromes (8 topics)
  // =========================================================================
  {
    id: 'np-e1',
    categoryId: 'E',
    code: 'E.01',
    trSlug: 'hafif-tbh-ve-uzamis-post-konkuzyon-belirtileri',
    enSlug: 'mild-tbi-and-persisting-post-concussion-symptoms',
    titleTr: 'Hafif TBH (Konküzyon) ve Uzamış Post-Konküzyon Belirtileri',
    titleEn: 'Mild TBI & Persisting Post-Concussion Symptoms (PPCS)',
    subtitleTr: 'Somatik, bilişsel ve afektif kümeler; sekonder pekiştiriciler ve kademeli dönüş',
    subtitleEn: 'Somatic, vestibular, cognitive, and affective symptom clusters with graded rehabilitation',
    summaryTr:
      'Hafif travmatik beyin hasarı (mTBI / konküzyon; başlangıç GKS 13–15, <30 dk bilinç kaybı, <24 saat post-travmatik amnezi) çoğu bireyde 2–4 hafta içinde düzelir. Ancak %10–20 oranında baş ağrısı, sersemlik, fotofobi, dikkat dağınıklığı ve irritabilite aylarca sürebilir (PPCS); bu uzamada nörobiyolojik, vestibüler, servikojenik ve psikolojik etkenler iç içe geçer.',
    summaryEn:
      'Mild traumatic brain injury (mTBI; initial GCS 13–15, loss of consciousness <30 min, post-traumatic amnesia <24 h) typically resolves over 2–4 weeks. Approximately 10–20% develop persisting post-concussion symptoms (PPCS)—headache, dizziness, fatigue, photophobia, attentional slowing, and irritability—maintained by interacting autonomic, vestibulo-ocular, cervical, and psychological factors.',
    neurobiologyTr:
      'Rotasyonel akselerasyon-deselerasyon kuvvetlerinin yol açtığı geçici aksonal gerilme, iyonik akı ve metabolik enerji krizi; uzun dönemdeki semptomlarda ise otonom disotonomi, vestibülo-oküler uyumsuzluk ve uyku-ağrı döngüleri rol oynar.',
    neurobiologyEn:
      'Rotational shear induces acute ionic flux and neurometabolic energy mismatch; persistent symptoms more often reflect autonomic dysregulation, vestibulo-ocular dysfunction, cervicogenic pain, sleep disruption, and threat-sensitized avoidance.',
    clinicalFeaturesTr: [
      'Fiziksel/otonomik: Basınç tipi baş ağrısı, baş dönmesi, ışık/ses duyarlılığı, egzersizle semptom alevlenmesi.',
      'Bilişsel: İşlemleme hızında yavaşlama, çalışma belleği yorgunluğu, okuma/ekran toleransında azalma.',
      'Afektif: İrritabilite, duygusal labilite, anksiyete ve uyku bölünmesi.'
    ],
    clinicalFeaturesEn: [
      'Somatic/autonomic: exertional headache, dizziness, photophobia/phonophobia, and exercise intolerance.',
      'Cognitive: mental fatigue, slowed processing speed, and screen/reading intolerance.',
      'Affective: irritability, affective lability, sleep fragmentation, and secondary anxiety.'
    ],
    differentialDiagnosisTr: [
      'Travma sonrası stres bozukluğu (TSSB) ve akut stres tepkisi',
      'Vestibüler migren, BPPV veya servikojenik baş dönmesi',
      'İhmal edilmiş intrakraniyal kanama veya boyun damar diseksiyonu (ilk dönemde)'
    ],
    differentialDiagnosisEn: [
      'Post-traumatic stress disorder (PTSD) and comorbid depression',
      'Post-traumatic migraine, benign paroxysmal positional vertigo (BPPV), or cervical injury',
      'Subdural hematoma or vertebral/carotid dissection in the subacute phase'
    ],
    workupAndBiomarkersTr: [
      'Kanada BT kafa kuralı çerçevesinde akut görüntüleme gerekliliğinin doğrulanması (rutin mTBI’da çoğu BT ve MRI normaldir)',
      'Vestibülo-oküler tarama (VOMS ilkeleri), servikal muayene, uyku ve ortostatik nabız/tansiyon değerlendirmesi'
    ],
    workupAndBiomarkersEn: [
      'Verify acute neuroimaging indications via validated decision rules (routine structural MRI is typically normal in uncomplicated mTBI).',
      'Assess vestibulo-ocular function, cervical spine tenderness, sleep quality, and orthostatic intolerance.'
    ],
    redFlagsTr: [
      'İlk 48–72 saatte kötüleşen baş ağrısı, tekrarlayan kusma, fokal nörolojik defisit veya antikoagülan kullanımı acil BT gerektirir.',
      'Haftalarca süren tam karanlık oda "istirahati" (cocooning) belirtileri uzatır ve depresyonu ağırlaştırır.'
    ],
    redFlagsEn: [
      'Worsening headache, repeated vomiting, focal deficits, or anticoagulation requires urgent neuroimaging.',
      'Strict prolonged dark-room "cocooning" beyond 48 hours worsens mood, sleep architecture, and PPCS chronicity.'
    ],
    managementHierarchyTr: [
      'İlk 24–48 saatten sonra semptom eşiğinin altında kalan erken kademeli aerobik aktivite (sub-symptom threshold exercise) en güçlü iyileşme kanıtına sahiptir.',
      'Hedefe yönelik tedavi: Vestibüler/oküler rehabilitasyon, servikal fizik tedavi, migren profilaksisi ve uyku hijyeni.',
      'Komorbid depresyon/anksiyete veya TSSB için BDT ve gerekirse düşük yan etkili SSRI/SNRI.'
    ],
    managementHierarchyEn: [
      'After 24–48 hours of relative rest, sub-symptom threshold graded aerobic exercise accelerates recovery.',
      'Target dominant drivers directly: vestibular/ocular rehabilitation, headache prophylaxis, sleep stabilization, and cervical therapy.',
      'Deliver CBT and cautious pharmacotherapy for comorbid mood, anxiety, or trauma symptoms.'
    ],
    clinicalPearlsTr: [
      '"Konküzyonda beyin hasarın kalıcı" gibi katastrofik ifadeler nocebo etkisi yaratır; erken dönemde iyimser, yapılandırılmış geri dönüş eğitimi PPCS’yi yarı yarıya azaltabilir.',
      'Semptomları tamamen "psikolojik" diye damgalamak kadar, her yakınmayı kalıcı doku nekrozuna bağlamak da zararlıdır.'
    ],
    clinicalPearlsEn: [
      'Early reassuring psychoeducation prevents catastrophic misattribution while validating real physiological triggers (vestibular, sleep, migraine).',
      'Avoid "start low, go slow" failures by prioritizing behavioral/rehabilitative targets alongside low-burden medications.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Travmatik Beyin Hasarına Bağlı Hafif Nörobilişsel Bozukluk · ICD-11: NA07.0 / 6D85',
    icdDsmFramingEn: 'DSM-5-TR: Mild Neurocognitive Disorder Due to Traumatic Brain Injury · ICD-11: NA07.0 / 6D85',
    references: [
      'Patricios JS et al. — Consensus statement on concussion in sport (Amsterdam, British Journal of Sports Medicine)',
      'VA/DoD Clinical Practice Guideline for Management of Concussion-Mild Traumatic Brain Injury'
    ],
    crossLinks: [
      { labelTr: 'TSSB & Depresyon Örtüşmesi', labelEn: 'Post-TBI Depression & PTSD', portal: 'neuropsychiatry', targetId: 'np-e4' },
      { labelTr: 'Kronik Subdural Hematom', labelEn: 'Chronic Subdural Hematoma', portal: 'neuropsychiatry', targetId: 'np-b8' }
    ]
  },
  {
    id: 'np-e2',
    categoryId: 'E',
    code: 'E.02',
    trSlug: 'orta-agir-tbh-noropsikiyatrik-sekeller',
    enSlug: 'moderate-severe-tbi-neuropsychiatric-sequelae',
    titleTr: 'Orta-Ağır Travmatik Beyin Hasarının Nöropsikiyatrik Sekelleri',
    titleEn: 'Neuropsychiatric Sequelae of Moderate-to-Severe TBI',
    subtitleTr: 'Diffüz aksonal yaralanma, dikkat/bellek yavaşlaması, yorgunluk ve kişilik değişimi',
    subtitleEn: 'Diffuse axonal injury, processing slowing, neurofatigue, and post-traumatic personality change',
    summaryTr:
      'Orta-ağır travmatik beyin hasarı (GKS <=12 veya >24 saat post-travmatik amnezi/yapısal intrakraniyal hasar), uzun dönemde motor iyileşmenin ötesinde kalıcı kişilik değişimi, duygusal labilite, yürütücü yetersizlik ve derin nöroyorgunluk ile yaşam boyu psikiyatrik yük oluşturur.',
    summaryEn:
      'Moderate-to-severe TBI (initial GCS <=12, PTA >24 h, or structural intracranial injury) produces enduring neuropsychiatric morbidity—cognitive slowing, dysexecutive planning impairment, affective lability, neurofatigue, and personality shifts—often more disabling than residual physical deficits.',
    neurobiologyTr:
      'Korpus kallozum ve beyin sapı uzun yolaklarında diffüz aksonal yaralanma (DAI) ile birlikte kemik çıkıntılara sürtünen orbitofrontal ve anterior temporal korteks kontüzyonları.',
    neurobiologyEn:
      'Diffuse axonal shearing across corpus callosum and brainstem white-matter tracts paired with focal orbitofrontal and anterior temporal pole contusions.',
    clinicalFeaturesTr: [
      'Ağır bilişsel yavaşlama, bölünmüş dikkatte çöküş ve öğrenme/bellek kapasitesinde azalma.',
      '"Organik kişilik değişimi": Emosyonel patlamalar, empati azalması, sosyal yargı kaybı veya apati.',
      'Patolojik nöroyorgunluk ("mental fatigue") ve düşük stres eşiği.'
    ],
    clinicalFeaturesEn: [
      'Slowed information processing, divided-attention failure, and impaired episodic encoding.',
      'Personality change after TBI: affective lability, apathic withdrawal, disinhibition, or concrete thinking.',
      'Pervasive mental neurofatigue exacerbated by noisy or multitasking environments.'
    ],
    differentialDiagnosisTr: [
      'Post-travmatik hipopituitarizm (büyüme hormonu, TSH, kortizol ve gonadal aks yetmezliği — sıklıkla atlanır!)',
      'Geç başlangıçlı post-travmatik epilepsi veya hidrosefali',
      'İyatrojenik sedasyon (baklofen, yüksek doz antiepileptik, antikolinerjikler)'
    ],
    differentialDiagnosisEn: [
      'Post-traumatic hypopituitarism (GH, ACTH/cortisol, TSH, gonadotropin deficiency—frequently overlooked mimic of apathy/depression)',
      'Post-traumatic hydrocephalus or late-onset epilepsy',
      'Drug-induced sedation (high-dose antispastics, ASMs, anticholinergics)'
    ],
    workupAndBiomarkersTr: [
      'SWI/FLAIR MRI (mikrokanama ve DAI lezyon yükü değerlendirmesi)',
      'Orta-ağır TBH sonrası 3–6. aylarda endokrin tarama (sabah kortizol, TSH/sT4, prolaktin, IGF-1, gonadotropinler)'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI with SWI/FLAIR sequences for diffuse axonal injury and encephalomalacia burden',
      'Post-TBI endocrine screening at 3–6 months (morning cortisol, TSH/fT4, IGF-1, LH/FSH/testosterone or estradiol)'
    ],
    redFlagsTr: [
      'Açıklanamayan hipotansiyon, hiponatremi ve ağır halsizlik post-travmatik adrenal/hipofizer yetmezlik belirtisi olabilir.',
      'Yüksek antikolinerjik veya güçlü D2 blokajlı ilaçlar hasarlı beyinde nöronal plastisiteyi ve motor iyileşmeyi köreltir.'
    ],
    redFlagsEn: [
      'Post-TBI hyponatremia, orthostasis, or severe fatigue warrants urgent evaluation for hypopituitarism/adrenal insufficiency.',
      'Avoid strongly anticholinergic drugs and chronic potent D2 blockers that impair neural recovery and cognition.'
    ],
    managementHierarchyTr: [
      'Multidisipliner nörorehabilitasyon, bilişsel telafi stratejileri (ajandalar, ipuçları, çevresel sadeleştirme) ve aile eğitimi.',
      '"Düşük başla, yavaş çık" (start low, go slow) psikofarmakoloji ilkesi: SSRI’lar (sertralin) duygusal labilite/depresyonda; metilfenidat/amantadin dikkat yavaşlaması ve uyanıklıkta (nöbet/tansiyon/kardiyak kontrolle) değerlendirilebilir.'
    ],
    managementHierarchyEn: [
      'Comprehensive neurorehabilitation, external cognitive prosthetics, sensory pacing, and caregiver education.',
      'Apply "start low, go slow" prescribing: sertraline for mood/lability; cautious amantadine or methylphenidate for processing speed and arousal where safe.'
    ],
    clinicalPearlsTr: [
      'Orta-ağır TBH hastalarının %25–35’inde hipofiz sapı gerilmesine bağlı en az bir ön hipofiz hormonu eksikliği gelişir.',
      'Haloperidolün akut TBH’de hayvan ve klinik gözlemlerde bilişsel iyileşmeyi geciktirdiğine dair önemli uyarılar vardır; zorunlu olmadıkça kaçınılır.'
    ],
    clinicalPearlsEn: [
      'Screen for post-traumatic hypopituitarism whenever apathy, weight shift, or fatigue stalls rehabilitation.',
      'Avoid routine haloperidol in TBI neurorehabilitation due to experimental/clinical concerns regarding impaired recovery.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Travmatik Beyin Hasarına Bağlı Majör Nörobilişsel Bozukluk · ICD-11: 6D85 / 6E68',
    icdDsmFramingEn: 'DSM-5-TR: Major Neurocognitive Disorder Due to TBI · ICD-11: 6D85 / 6E68',
    references: [
      'INCOG 2.0 Guidelines for Cognitive Rehabilitation Following Traumatic Brain Injury',
      'Tanriverdi F et al. — Pituitary dysfunction after traumatic brain injury (Endocrine Reviews)'
    ],
    crossLinks: [
      { labelTr: 'TBH Sonrası Ajitasyon', labelEn: 'Post-TBI Agitation & Aggression', portal: 'neuropsychiatry', targetId: 'np-e3' },
      { labelTr: 'Anosognozi & Diseksekütif', labelEn: 'Anosognosia & Dysexecutive Syndrome', portal: 'neuropsychiatry', targetId: 'np-e6' }
    ]
  },
  {
    id: 'np-e3',
    categoryId: 'E',
    code: 'E.03',
    trSlug: 'tbh-sonrasi-ajitasyon-agresyon-ve-disinhibisyon',
    enSlug: 'post-tbi-agitation-aggression-disinhibition',
    titleTr: 'TBH Sonrası Ajitasyon, Agresyon ve Davranışsal Disinhibisyon',
    titleEn: 'Post-TBI Agitation, Aggression & Disinhibition',
    subtitleTr: 'Post-travmatik amnezi ajitasyonu, kronik öfke kontrolü, propranolol/valproat ve güvenli sedasyon',
    subtitleEn: 'PTA agitation vs chronic frontal disinhibition, beta-blockers, and haloperidol avoidance',
    summaryTr:
      'Ajitasyon ve agresyon, TBH rehabilitasyon ünitelerinde hastanın güvenliğini ve bakım sürekliliğini en çok zorlayan durumlardır. Akut post-travmatik amnezi (PTA) dönemindeki geçici konfüzyonel ajitasyon ile kronik orbitofrontal disinhibisyon ve patolojik agresyon birbirinden ayrı yönetilmelidir.',
    summaryEn:
      'Agitation and aggression are major barriers during both acute post-traumatic amnesia (PTA) recovery and chronic post-TBI reintegration. Management hinges on distinguishing transient confusional PTA agitation from chronic orbitofrontal disinhibition and affective aggression.',
    neurobiologyTr:
      'Orbitofrontal korteksin amigdala üzerindeki inhibitör kontrolünün kaybı, merkezi serotonerjik/noradrenerjik tonus düzensizliği ve PTA sırasında bozulmuş çevresel oryantasyon.',
    neurobiologyEn:
      'Loss of orbitofrontal top-down inhibition over amygdalar threat reactivity coupled with noradrenergic hyperarousal and impaired contextual encoding during PTA.',
    clinicalFeaturesTr: [
      'Akut PTA ajitasyonu: Yatak korkuluklarına tırmanma, kateter çekme, kısa süreli yönelim bozukluğu ve korku tepkileri.',
      'Kronik öfke patlamaları: Küçük engellenmelerle tetiklenen hızlı, yoğun ancak kısa süreli ("organik agresyon") tepkiler ve ardından pişmanlık veya unutkanlık.',
      'Sözel/cinsel disinhibisyon: Sosyal sınırların kaybı ve dürtüsel yorumlar.'
    ],
    clinicalFeaturesEn: [
      'Acute PTA agitation: restlessness, line-pulling, disorientation, and confusion-driven combativeness.',
      'Chronic episodic dyscontrol: abrupt, disproportionate rage outbursts triggered by minor frustration or fatigue, often subsiding rapidly.',
      'Socially inappropriate remarks or disinhibited impulsivity.'
    ],
    differentialDiagnosisTr: [
      'Ağrı (kırıklar, mesane distansiyonu, konstipasyon), hipoksi veya sepsis kaynaklı deliryum',
      'İlaç/madde yoksunluğu (alkol, nikotin, benzodiazepin) veya levetirasetam/steroid agresyonu',
      'Subklinik nöbetler veya nonkonvülzif status'
    ],
    differentialDiagnosisEn: [
      'Occult somatic pain (orthopedic injury, urinary retention, fecal impaction), hypoxia, or sepsis',
      'Alcohol/nicotine/sedative withdrawal or levetiracetam-induced irritability',
      'Post-traumatic seizures or postictal agitation'
    ],
    workupAndBiomarkersTr: [
      'Ağrı, mesane/bağırsak, enfeksiyon, oksijenasyon ve tüm yeni başlanan/kesilen ilaçların kontrolü',
      'Gerektiğinde Agitated Behavior Scale (ABS) ile çevresel tetikleyici izlemi ve baş ağrısı/BT kontrolü'
    ],
    workupAndBiomarkersEn: [
      'Immediate somatic screen for pain, urinary retention, hypoxia, and withdrawal; review levetiracetam/steroid exposure.',
      'Track environmental triggers and agitation patterns using structured behavioral logs.'
    ],
    redFlagsTr: [
      'Akut TBH’de tipik antipsikotikler (haloperidol) ve yüksek doz benzodiazepinler PTA süresini uzatabilir ve nöronal iyileşmeyi bozabilir.',
      'Beta-bloker başlarken bradikardi, hipotansiyon ve bronkospazm (astım) mutlaka dışlanmalıdır.'
    ],
    redFlagsEn: [
      'Avoid routine haloperidol or heavy chronic benzodiazepines during acute TBI recovery—they prolong PTA and blunt neuroplasticity.',
      'Screen for asthma, bradycardia, and AV block before initiating propranolol.'
    ],
    managementHierarchyTr: [
      'Birinci basamak: Çevresel sadeleştirme, sessiz oda, tanıdık yüzler, kalem-kağıt/saat ile oryantasyon, kateterlerin erkenden çıkarılması ve ağrı kontrolü.',
      'Kronik TBH agresyonunda güçlü kanıta sahip ajanlar: Propranolol (kademeli titrasyonla noradrenerjik taşkınlığı yatıştırır) ve seçilmiş hastalarda amantadin veya valproat/karbamazepin (duygudurum/öfke patlamalarında; teratojenite uyarısıyla).',
      'Yalnızca ani fiziksel tehlike anlarında kısa süreli, düşük doz atipik antipsikotik (ketiapin/olanzapin) veya seçilmiş olgularda trazodon tercih edilir.'
    ],
    managementHierarchyEn: [
      'First-line: Environmental de-escalation—reduce noise/glare, remove unnecessary lines/restraints, provide familiar orientation cues, and treat pain.',
      'Chronic TBI aggression evidence base favors propranolol (gradual titration for adrenergic outbursts), amantadine, or mood stabilizers (valproate/carbamazepine where safe) plus SSRIs for affective lability.',
      'Reserve low-dose atypical antipsychotics (e.g., quetiapine, olanzapine) strictly for brief crisis containment.'
    ],
    clinicalPearlsTr: [
      'TBH rehabilitasyonunda "hasta saldırgan" etiketinden önce "hastanın neresi ağrıyor, idrarını yapabildi mi, odada gürültü mü var?" sorularını sormak ilaç ihtiyacını dramatik düşürür.',
      'Propranololün TBH agresyonundaki etkisi düşük dozda hemen görülmez; hemodinamik toleransa göre dikkatli titrasyon gerekir.'
    ],
    clinicalPearlsEn: [
      'Resolving occult urinary retention or sensory overstimulation often eliminates PTA agitation faster than any sedative.',
      'Amantadine demonstrates dual benefits for arousal/initiation and behavioral dysregulation in selected TBI studies.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Kişilik Değişikliği (TBH — Agresif/Disinhibe Tip) · ICD-11: 6E68',
    icdDsmFramingEn: 'DSM-5-TR: Personality Change Due to TBI (Aggressive / Disinhibited Type) · ICD-11: 6E68',
    references: [
      'Luauté J et al. — Management of post-traumatic agitation and aggression (INCOG / Neurorehabilitation guidelines)',
      'Fleminger S et al. — Pharmacological management for agitation and aggression in people with acquired brain injury (Cochrane)'
    ],
    crossLinks: [
      { labelTr: 'Orta-Ağır TBH Sekelleri', labelEn: 'Moderate-Severe TBI Sequelae', portal: 'neuropsychiatry', targetId: 'np-e2' },
      { labelTr: 'Anosognozi & Diseksekütif', labelEn: 'Anosognosia & Dysexecutive', portal: 'neuropsychiatry', targetId: 'np-e6' }
    ]
  },
  {
    id: 'np-e4',
    categoryId: 'E',
    code: 'E.04',
    trSlug: 'tbh-sonrasi-depresyon-ve-tssb-ortusmesi',
    enSlug: 'post-tbi-depression-and-ptsd-overlap',
    titleTr: 'TBH Sonrası Depresyon ve TSSB Örtüşmesi',
    titleEn: 'Post-TBI Depression & PTSD Overlap',
    subtitleTr: 'Bilinç kaybı varken travma belleği paradoksu, örtüşen uyku/dikkat belirtileri ve bütünleşik terapi',
    subtitleEn: 'Trauma encoding across altered consciousness, overlapping cognitive fatigue, and integrated care',
    summaryTr:
      'Travmatik beyin hasarı (TBH) sonrasında majör depresyon (%25–40 ilk yılda) ve Travma Sonrası Stres Bozukluğu (TSSB) yüksek oranda birlikte görülür. Eskiden TBH sırasındaki bilinç kaybının TSSB gelişimini tamamen önlediği düşünülürdü; ancak güncel kanıtlar örtük duygusal/bedensel bellek adaları, kaza öncesi-sonrası sahneler ve yoğun ikincil travma nedeniyle TSSB’nin sıkça geliştiğini göstermektedir.',
    summaryEn:
      'Major depression (25–40% in year one) and PTSD frequently co-occur after TBI. Although brief loss of consciousness or post-traumatic amnesia does not immunize against PTSD—due to islands of implicit emotional memory, peri-event fragments, and ICU/medical trauma—overlapping sleep, concentration, and irritability features require careful separation.',
    neurobiologyTr:
      'Ventromedial prefrontal korteksin amigdala korku söndürmesini baskılama kapasitesinin TBH ile zayıflaması ve eşzamanlı nöroenflamasyon/monoaminerjik kayıp.',
    neurobiologyEn:
      'Prefrontal contusion or axonal disconnection weakens ventromedial prefrontal extinction of amygdalar fear conditioning, compounded by post-TBI neuroinflammation.',
    clinicalFeaturesTr: [
      'Depresyon lehine: Yaygın anhedoni, suçluluk, umutsuzluk, değersizlik ve intihar düşüncesi.',
      'TSSB lehine: Travmatik olayla ilişkili kabuslar, tetikleyicilere otonomik irkilme/kaçınma ve intrüzif duyusal fragmanlar.',
      'Örtüşen küme: Uyku bölünmesi, konsantrasyon güçlüğü, irkilme ve irritabilite.'
    ],
    clinicalFeaturesEn: [
      'Depressive markers: persistent anhedonia, hopelessness, worthlessness, and suicidal ideation.',
      'PTSD markers: trauma-linked nightmares, situational avoidance (e.g., avoiding vehicles), and autonomic hyperreactivity to reminders.',
      'Shared overlap: insomnia, poor concentration, irritability, and fatigue.'
    ],
    differentialDiagnosisTr: [
      'Post-konküzyon sendromu ve vestibüler anksiyete',
      'Post-travmatik apati (suçluluk ve tehdit algısı olmadan motivasyon azalması)',
      'Serebral vasküler/hipopitüiter depresyon'
    ],
    differentialDiagnosisEn: [
      'Vestibular-driven spatial anxiety / post-concussion dizziness',
      'Primary organic apathy without dysphoria or fear avoidance',
      'Post-traumatic hypothyroidism or hypocortisolism'
    ],
    workupAndBiomarkersTr: [
      'Hem depresyon/intihar hem TSSB kümesi belirtilerinin ayrı ayrı yapılandırılmış değerlendirilmesi',
      'İlaç/alkol öyküsü (yaralanma sonrası öz-tedavi amaçlı alkol/madde artışı sıktır) ve uyku taraması'
    ],
    workupAndBiomarkersEn: [
      'Screen systematically for suicidality, trauma nightmares, situational avoidance, and secondary substance use.',
      'Review concurrent ASMs that may exacerbate mood (e.g., levetiracetam, topiramate).'
    ],
    redFlagsTr: [
      'TBH öyküsü intihar girişimi riskini bağımsız olarak artırır; depresyon + dürtü kontrol zayıflığı kombinasyonu yüksek risk taşır.',
      'TSSB için uzun süreli benzodiazepin kullanımı bilişsel rehabilitasyonu bozar ve düşme riskini artırır.'
    ],
    redFlagsEn: [
      'TBI independently elevates suicide mortality, especially when paired with depression and frontal impulsivity.',
      'Avoid chronic benzodiazepines for post-TBI PTSD—they impede fear extinction and impair neurocognitive recovery.'
    ],
    managementHierarchyTr: [
      'Bilişsel adaptasyonlu psikoterapi: Yazılı özetler, kısa seanslar ve hafıza destekleriyle uyarlanmış BDT, Uzamış Maruz Bırakma (PE) veya Bilişsel İşleme Terapisi (CPT).',
      'Farmakoterapide sertralin veya essitalopram (düşük başlangıç, nöbet riski düşük, antikolinerjik yük minimal) birinci basamaktır; travma kabuslarında tansiyon izlenerek prazosin değerlendirilebilir.'
    ],
    managementHierarchyEn: [
      'Deliver cognitively adapted trauma-focused CBT (CPT or Prolonged Exposure using written/digital memory aids) and behavioral activation.',
      'First-line pharmacotherapy favors low-anticholinergic SSRIs (sertraline, escitalopram) started cautiously; monitor orthostasis if considering prazosin for trauma nightmares.'
    ],
    clinicalPearlsTr: [
      'Hasta "kaza anını hiç hatırlamıyorum ama arabaya binince terleyip panikliyorum" dediğinde PTA’ya rağmen TSSB gelişmiş olabileceği unutulmamalıdır.',
      'Hafıza defisiti olan TBH hastasında psikoterapi notlarını telefon ses kaydı veya özet kartlarla desteklemek başarıyı artırır.'
    ],
    clinicalPearlsEn: [
      'Amnesia for the impact itself does not preclude PTSD triggered by pre-impact panic, ICU memories, or implicit conditioning.',
      'Adapt CBT with shorter sessions, repetition, and written session summaries.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: TBH Sonrası Depresif Bozukluk & TSSB · ICD-11: 6A70 / 6B40',
    icdDsmFramingEn: 'DSM-5-TR: Post-TBI Depressive Disorder & PTSD · ICD-11: 6A70 / 6B40',
    references: [
      'Bryant RA — Post-traumatic stress disorder vs traumatic brain injury (Dialogues in Clinical Neuroscience)',
      'VA/DoD Clinical Practice Guideline for Management of Posttraumatic Stress Disorder & mTBI'
    ],
    crossLinks: [
      { labelTr: 'Hafif TBH & PPCS', labelEn: 'Mild TBI & PPCS', portal: 'neuropsychiatry', targetId: 'np-e1' },
      { labelTr: 'TSSB Klinik Monografı', labelEn: 'PTSD Clinical Guide', portal: 'professional', section: 'disorders', targetId: 'ptsd' }
    ]
  },
  {
    id: 'np-e5',
    categoryId: 'E',
    code: 'E.05',
    trSlug: 'kronik-travmatik-ensefalopati-cte-kanit-sinirlari',
    enSlug: 'chronic-traumatic-encephalopathy-evidence-boundaries',
    titleTr: 'Kronik Travmatik Ensefalopati (CTE) ve Kanıt Sınırları',
    titleEn: 'Chronic Traumatic Encephalopathy (CTE) & Neuropathological Evidence Boundaries',
    subtitleTr: 'Tekrarlayıcı kafa darbeleri, otopsi tauopatisi vs yaşayan hastada TES tanısal temkinliliği',
    subtitleEn: 'Repetitive head impacts, post-mortem p-tau pathology vs. clinical caution in Traumatic Encephalopathy Syndrome',
    summaryTr:
      'Kronik travmatik ensefalopati (CTE), tekrarlayıcı kafa darbelerine maruz kalan bireylerde (ör. Amerikan futbolu, boks, askeri patlama maruziyeti) tanımlanan nöropatolojik bir tauopatidir. Bilimsel dürüstlük açısından kritik nokta şudur: CTE kesin tanısı halen YALNIZCA post-mortem otopside konulabilmektedir; yaşayan hastadaki her depresyon, öfke veya bellek yakınmasını doğrudan CTE sanmak erken ve zararlı olabilir.',
    summaryEn:
      'Chronic traumatic encephalopathy (CTE) is a distinct post-mortem neuropathological tauopathy associated with repetitive head impacts. Critically, definitive CTE remains a neuropathological diagnosis at autopsy; while NINDS consensus criteria exist for Traumatic Encephalopathy Syndrome (TES) in living patients, attributing treatable depression, sleep apnea, or pain directly to "untreatable CTE" carries grave clinical risk.',
    neurobiologyTr:
      'Serebral kortikal sulkusların derinliklerinde küçük kan damarları çevresindeki nöronlarda (ve astrositlerde) patognomonik perivasküler hiperfosforile tau (p-tau) birikimi.',
    neurobiologyEn:
      'Pathognomonic perivascular accumulation of hyperphosphorylated tau (p-tau) in neurons at the depths of cortical sulci, distinct in distribution from Alzheimer disease.',
    clinicalFeaturesTr: [
      'Klinik literatürde bildirilen TES çekirdek özellikleri: İlerleyici bilişsel bozukluk (epizodik bellek/yürütücü işlev) ve/veya nörodavranışsal disregülasyon (patlayıcı öfke, duygusal labilite).',
      'Destekleyici bulgular: Motor parkinsonizm, geç başlangıçlı davranış değişimi ve psikiyatrik belirtiler.',
      'Kanıt sınırı: Tek başına depresyon veya baş ağrısı CTE/TES göstergesi değildir; birçok eski sporcuda belirtiler tedavi edilebilir uyku apnesi, kronik ağrı, depresyon veya madde kullanımına bağlıdır.'
    ],
    clinicalFeaturesEn: [
      'NINDS TES research criteria focus on progressive cognitive impairment (memory/executive) and/or neurobehavioral dysregulation (short fuse, impulsivity) after substantial repetitive head impacts.',
      'Supportive late features may include parkinsonism or delayed-onset psychiatric shifts.',
      'Evidence boundary: Depression, anxiety, and headache alone do not establish TES; treatable mimics (OSA, mood disorder, chronic pain) remain far more common.'
    ],
    differentialDiagnosisTr: [
      'Tedavi edilebilir majör depresyon, TSSB, uyku apnesi ve alkol/analjezik kullanımı',
      'Alzheimer hastalığı veya frontotemporal demans',
      'Kronik post-konküzyon / servikojenik ağrı sendromu'
    ],
    differentialDiagnosisEn: [
      'Treatable depression, PTSD, obstructive sleep apnea, chronic pain, or substance use',
      'Alzheimer disease, vascular cognitive impairment, or bvFTD',
      'Persisting post-concussion or migraine syndromes'
    ],
    workupAndBiomarkersTr: [
      'Yaşayan hastada rutin kesin CTE kan/PET testi yoktur; standart amaç geri döndürülebilir nörolojik, endokrin, uyku ve psikiyatrik nedenleri kapsamlı taramaktır.',
      'Kapsamlı bilişsel profil, yapısal MRI (kavum septum pellusidum sık görülür ancak özgül değildir) ve uyku apnesi taraması.'
    ],
    workupAndBiomarkersEn: [
      'No validated standalone in vivo diagnostic biomarker confirms CTE in living patients; evaluate reversible metabolic, endocrine, sleep, and neurodegenerative causes.',
      'Note that MRI cavum septum pellucidum is associated with repetitive trauma but lacks diagnostic specificity.'
    ],
    redFlagsTr: [
      'Hastaya "sende geri dönüşsüz CTE var" şeklinde kesinleşmemiş bir ölümcül prognoz bildirmek yoğun umutsuzluğu ve intihar riskini tetikleyebilir.',
      'Tedavi edilebilir depresyon ve ağrı her zaman agresif biçimde tedavi edilmelidir.'
    ],
    redFlagsEn: [
      'Prematurely telling a living patient they have "irreversible CTE" induces profound hopelessness and suicidality despite non-specific symptoms.',
      'Treat all reversible mood, sleep, headache, and substance contributors proactively.'
    ],
    managementHierarchyTr: [
      'Kanıta dayalı, umut koruyucu ve dürüst danışmanlık: Post-mortem nöropatoloji ile yaşayan hastadaki tedavi edilebilir semptomların ayrımını net anlatmak.',
      'Depresyon, öfke kontrolü, uyku apnesi, baş ağrısı ve madde kullanımının hedefe yönelik tedavisi ile vasküler/aerobik beyin sağlığı optimizasyonu.'
    ],
    managementHierarchyEn: [
      'Honest, non-catastrophic counseling clarifying the boundary between post-mortem CTE pathology and treatable clinical symptoms.',
      'Aggressively manage mood disorders, sleep apnea, migraine, pain, and cardiovascular health alongside behavioral therapy.'
    ],
    clinicalPearlsTr: [
      'McKee ve NINDS çalışma grupları TES kriterlerinin şu aşamada öncelikle araştırma amaçlı olduğunu vurgular; klinik pratikte temel görev tedavi edilebilir sorunları bulup iyileştirmektir.',
      'Kafa darbesi öyküsü olan hastalarda intihar düşüncesi özellikle özenle taranmalıdır.'
    ],
    clinicalPearlsEn: [
      'NINDS TES consensus criteria are primarily framed for research; never withhold standard psychiatric care on the assumption symptoms reflect untreatable tauopathy.',
      'Always address obstructive sleep apnea and substance misuse, which silently drive "progressive" cognitive complaints.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Tekrarlayıcı Kafa Travması İlişkili Nörobilişsel Sendrom / Araştırma Sınırları · ICD-11: 6D85',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive Disorder Associated with Repetitive Head Impacts (TES Research Criteria) · ICD-11: 6D85',
    references: [
      'Katz DI et al. — National Institute of Neurological Disorders and Stroke Consensus Diagnostic Criteria for Traumatic Encephalopathy Syndrome (Neurology)',
      'Bieniek KF et al. — Second NINDS/NIBIB Consensus Meeting to Define Neuropathological Criteria for CTE'
    ],
    crossLinks: [
      { labelTr: 'Hafif TBH & PPCS', labelEn: 'Mild TBI & PPCS', portal: 'neuropsychiatry', targetId: 'np-e1' },
      { labelTr: 'Amiloid/Tau PET Sınırları', labelEn: 'PET Biomarker Interpretation', portal: 'neuropsychiatry', targetId: 'np-k3' }
    ]
  },
  {
    id: 'np-e6',
    categoryId: 'E',
    code: 'E.06',
    trSlug: 'tbh-sonrasi-anosognozi-ve-diseksekutif-sendrom',
    enSlug: 'post-tbi-anosognosia-and-dysexecutive-syndrome',
    titleTr: 'TBH Sonrası Anosognozi (İçgörü Kaybı) ve Diseksekütif Sendrom',
    titleEn: 'Post-TBI Anosognosia & Dysexecutive Syndrome',
    subtitleTr: 'Bilişsel/davranışsal eksikliklerin farkındalık kaybı, tedavi uyumu ve rehabilitasyon',
    subtitleEn: 'Impaired self-awareness after frontal injury, safety capacity, and feedback-based rehab',
    summaryTr:
      'Orbitofrontal ve sağ hemisfer prefrontal-pariyetal bağlantıların zedelenmesi sonrası birçok TBH hastası kendi bellek, öfke kontrolü veya güvenlik eksikliklerini fark edemez (anosognozi / impaired self-awareness). Bu durum "inkâr" veya "inat" sanılabilir; ancak nöroanatomik izleme ağlarının hasarından kaynaklanır.',
    summaryEn:
      'Following frontal and right-hemisphere network injury, many TBI survivors fail to recognize their own cognitive, behavioral, or safety deficits (anosognosia / impaired self-awareness). Clinicians and families frequently misinterpret this neurological monitoring deficit as willful denial or stubbornness.',
    neurobiologyTr:
      'Anterior insula, dorsal anterior singulat ve sağ prefrontal hata izleme (error-monitoring) devrelerinin kesintiye uğraması sonucu öz-değerlendirme ve hata farkındalığının kaybı.',
    neurobiologyEn:
      'Damage to right prefrontal, dorsal anterior cingulate, and anterior insula error-monitoring networks impairs real-time discrepancy detection and behavioral self-correction.',
    clinicalFeaturesTr: [
      'Ağır yürütücü veya bellek açığına karşın hastanın "Hiçbir sorunum yok, yarın araba sürüp işe dönebilirim" ısrarı.',
      'Psikolojik savunma (inkâr) ile nörolojik anosognozi ayrımı: Savunmada yüzleştirilince kaygı/öfke yükselir; nörolojik anosognozide hasta kayıtsız veya şaşkın olabilir (ikisi birlikte de bulunabilir).',
      'Diseksekütif sendrom: Planlama, sıralama, başlama, kendini frenleme ve soyutlama güçlüğü.'
    ],
    clinicalFeaturesEn: [
      'Unrealistic confidence regarding driving, finances, or immediate return to high-risk work despite evident impairment.',
      'Dysexecutive impairment: failure to initiate, sequence, monitor errors, or adjust behavior after negative feedback.',
      'Often flat or perplexed rather than anxiously defensive when confronted with objective errors.'
    ],
    differentialDiagnosisTr: [
      'Psikolojik inkar (savunma mekanizması)',
      'Sağ hemisfer inme sonrası anosognozi / hemispasyal ihmal',
      'Hipomanik grandiyozite'
    ],
    differentialDiagnosisEn: [
      'Psychological denial (typically exhibits subtle anxiety/avoidance when gently explored)',
      'Right-hemisphere stroke anosognosia or hemispatial neglect',
      'Manic grandiosity'
    ],
    workupAndBiomarkersTr: [
      'Hasta öz-değerlendirmesi ile yakın/klinisyen gözlemi arasındaki uyumsuzluğun yapılandırılmış değerlendirmesi',
      'Karar verme kapasitesi, sürücü/silah/finansal güvenlik ve yürütücü işlev değerlendirmesi'
    ],
    workupAndBiomarkersEn: [
      'Compare patient self-ratings directly against collateral caregiver reports and observed task execution',
      'Assess decision-making capacity for driving, financial management, and independent living'
    ],
    redFlagsTr: [
      'Anosognozisi olan hastayı sertçe yüzleştirmek ittifakı yıkar; ancak içgörü gelişmeden araç kullanımı veya tehlikeli mesleklere izin vermek ciddi kaza riski yaratır.',
      'İçgörü geri döndüğünde reaktif yas/depresyon gelişebileceğinden duygudurum izlenmelidir.'
    ],
    redFlagsEn: [
      'Abruptly returning a patient with severe anosognosia to driving or hazardous work poses severe safety risks.',
      'As self-awareness gradually improves during recovery, reactive depression frequently emerges—monitor proactively.'
    ],
    managementHierarchyTr: [
      'Sert yüzleştirme yerine yapılandırılmış deneyimsel geri bildirim: Güvenli ortamda görev öncesi tahmin-görev sonrası gerçek performans karşılaştırması.',
      'Dışsal güvenlik önlemleri ve aile/ekip iş birliği ile kademeli sorumluluk artışı; içgörü arttıkça destekleyici psikoterapi.'
    ],
    managementHierarchyEn: [
      'Replace confrontational arguing with structured experiential feedback (predict performance -> perform safe task -> review discrepancy collaboratively).',
      'Establish graduated supervision for driving/finances and anticipate grief/depressive adjustment as awareness improves.'
    ],
    clinicalPearlsTr: [
      'Hastaya "sorunun var, kabul etmiyorsun" demek yerine güvenli bir deneme görevinde ne kadar süre veya yardım gerektiğini birlikte gözlemlemek direnci kırar.',
      'Anosognozi zamanla iyileştikçe depresyon skorlarının geçici yükselmesi aslında nörolojik iyileşmenin işareti olabilir.'
    ],
    clinicalPearlsEn: [
      'Rising distress months into TBI recovery sometimes reflects improving insight rather than neurological worsening.',
      'Collateral informant history is indispensable whenever frontal injury is present.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: TBH İlişkili Nörobilişsel / Yürütücü & İçgörü Bozukluğu · ICD-11: 6D85 / MB21',
    icdDsmFramingEn: 'DSM-5-TR: Post-TBI Dysexecutive & Impaired Awareness Syndrome · ICD-11: 6D85 / MB21',
    references: [
      'Prigatano GP — Disturbances of Self-Awareness After Traumatic Brain Injury',
      'INCOG 2.0 Guidelines — Executive Function & Self-Awareness Rehabilitation'
    ],
    crossLinks: [
      { labelTr: 'Sağ Hemisfer Sendromları', labelEn: 'Right-Hemisphere Syndromes', portal: 'neuropsychiatry', targetId: 'np-j4' },
      { labelTr: 'Frontal-Subkortikal Devreler', labelEn: 'Frontal-Subcortical Circuits', portal: 'neuropsychiatry', targetId: 'np-j1' }
    ]
  },
  {
    id: 'np-e7',
    categoryId: 'E',
    code: 'E.07',
    trSlug: 'tbh-sonrasi-uyku-uyaniklik-bozukluklari',
    enSlug: 'post-tbi-sleep-wake-disturbances',
    titleTr: 'TBH Sonrası Uyku-Uyanıklık Bozuklukları ve Nöroyorgunluk',
    titleEn: 'Post-TBI Sleep-Wake Disturbances & Neurofatigue',
    subtitleTr: 'Hipokretin/melatonin aksı hasarı, post-travmatik hipersomni, insomni ve obstrüktif apne',
    subtitleEn: 'Hypocretin/melatonin disruption, pleiosomnia, insomnia, and post-traumatic sleep apnea',
    summaryTr:
      'TBH hastalarının %50’den fazlasında insomni, post-travmatik hipersomni (pleyosomni), sirkadiyen faz kayması veya obstrüktif uyku apnesi gelişir. Tedavi edilmemiş uyku bozuklukları gündüz bilişsel yavaşlamayı, baş ağrılarını ve duygudurum labilitesini doğrudan ağırlaştırır.',
    summaryEn:
      'More than half of TBI patients develop sleep-wake disorders—insomnia, post-traumatic hypersomnia (pleiosomnia), circadian phase shifts, or sleep-disordered breathing. Untreated sleep pathology amplifies daytime cognitive fatigue, irritability, and mood instability.',
    neurobiologyTr:
      'Kafa tabanı darbesiyle hipotalamik oreksin/hipokretin nöronlarının hasarı, pineal melatonin salınım ritminin bozulması ve beyin sapı solunum/uyanıklık merkezlerinin etkilenmesi.',
    neurobiologyEn:
      'Basal skull trauma can injure lateral hypothalamic hypocretin (orexin) neurons, disrupt nocturnal melatonin secretion, and alter brainstem respiratory and arousal nuclei.',
    clinicalFeaturesTr: [
      'Akut/subakut dönemde gündüz aşırı uyuma ihtiyacı (pleyosomni) veya tam tersi parçalı gece uykusu.',
      'Gündüz konsantrasyon çöküşü ve öğleden sonra erken saatlerde bilişsel tükenme.',
      'Sekonder narkolepsi veya sirkadiyen gecikmiş uyku fazı sendromu gelişimi.'
    ],
    clinicalFeaturesEn: [
      'Increased 24-hour sleep need (pleiosomnia) or fragmented insomnia following brain injury.',
      'Severe afternoon cognitive exhaustion out of proportion to physical exertion.',
      'Rare secondary narcolepsy or delayed sleep-wake phase disorder.'
    ],
    differentialDiagnosisTr: [
      'Obstrüktif uyku apnesi (TBH hastalarında oldukça sıktır)',
      'Depresyon ilişkili uyku bozukluğu',
      'İlaç/kafein kaynaklı insomni veya gündüz sedasyonu'
    ],
    differentialDiagnosisEn: [
      'Obstructive sleep apnea (remarkably prevalent after TBI and often missed)',
      'Depression-related insomnia or hypersomnia',
      'Sedating ASMs, evening steroids, or excessive compensatory caffeine'
    ],
    workupAndBiomarkersTr: [
      'Uyku günlüğü, aktigrafi, horlama/tanıklı apne öyküsü ve gerektiğinde polisomnografi + MSLT',
      'Akşam alınan uyarıcıların veya gündüz sedatif ilaçların zamanlamasının gözden geçirilmesi'
    ],
    workupAndBiomarkersEn: [
      'Structured sleep diary, actigraphy, OSA screening, and polysomnography/MSLT when hypersomnia persists.',
      'Review timing of activating vs sedating medications.'
    ],
    redFlagsTr: [
      'Uyku apnesi ekarte edilmeden insomni için benzodiazepin veya Z-ilaç başlamak solunumu baskılar ve TBH’de düşme/bilişsel hasarı artırır.',
      'Gündüz direksiyon başında uyuklama mutlak trafik yasağı ve acil uyku tıbbı değerlendirmesi gerektirir.'
    ],
    redFlagsEn: [
      'Prescribing benzodiazepines or Z-drugs for post-TBI insomnia worsens cognitive dysfunction, falls, and undiagnosed sleep apnea.',
      'Drowsy driving requires immediate counseling and urgent sleep workup.'
    ],
    managementHierarchyTr: [
      'Birinci basamak: İnsomni için Bilişsel Davranışçı Terapi (CBT-I), sabah parlak ışık ve tutarlı uyanma saati.',
      'Farmakoterapide düşük doz melatonin (sirkadiyen hizalama) tercih edilir; benzodiazepinlerden ve yüksek antikolinerjiklerden kaçınılır.',
      'Saptanan OSA’da CPAP tedavisi ve dirençli hipersomnide uyku uzmanıyla modafinil/armodafinil değerlendirmesi.'
    ],
    managementHierarchyEn: [
      'First-line: CBT for Insomnia (CBT-I), morning bright-light exposure, and consistent wake anchors.',
      'Prefer melatonin for circadian alignment over benzodiazepines/Z-drugs or anticholinergic antihistamines.',
      'Treat OSA aggressively (CPAP) and coordinate modafinil/armodafinil evaluation with sleep specialists for persistent hypersomnia.'
    ],
    clinicalPearlsTr: [
      'TBH sonrası uyku kalitesini düzeltmek, tek başına ayrı bir bilişsel ilaç eklemekten çoğu zaman daha fazla dikkat artışı sağlar.',
      'Post-travmatik hipersomni ilk 6–12 ayda kısmen kendiliğinden hafifleyebilir.'
    ],
    clinicalPearlsEn: [
      'Restoring nocturnal sleep architecture often yields greater cognitive clarity than adding stimulants.',
      'Screen routinely for sleep apnea in TBI patients reporting refractory fatigue.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: TBH İlişkili Uyku-Uyanıklık Bozukluğu · ICD-11: 7A00 / 7A2Y',
    icdDsmFramingEn: 'DSM-5-TR: Sleep-Wake Disorder Associated with TBI · ICD-11: 7A00 / 7A2Y',
    references: [
      'Viola-Saltzman M & Watson NF — Traumatic brain injury and sleep disorders (Neurologic Clinics)',
      'AASM International Classification of Sleep Disorders (ICSD-3-TR)'
    ],
    crossLinks: [
      { labelTr: 'Narkolepsi & Hipokretin', labelEn: 'Narcolepsy & Orexin Neurobiology', portal: 'neuropsychiatry', targetId: 'np-i2' },
      { labelTr: 'OSA Nörokognitif Taklidi', labelEn: 'OSA Cognitive Mimicry', portal: 'neuropsychiatry', targetId: 'np-i5' }
    ]
  },
  {
    id: 'np-e8',
    categoryId: 'E',
    code: 'E.08',
    trSlug: 'tbh-sonrasi-psikoz-ve-nobet-profilaksisi',
    enSlug: 'post-tbi-psychosis-and-seizure-prophylaxis-caveats',
    titleTr: 'TBH Sonrası Psikoz ve Nöbet Profilaksisi Sınırları',
    titleEn: 'Post-TBI Psychosis & Seizure Prophylaxis Caveats',
    subtitleTr: 'Gecikmiş latent dönem sonrası paranoid/işitsel psikoz ve 7 günlük erken profilaksi kuralı',
    subtitleEn: 'Delayed-latency psychosis after focal temporal injury and 7-day early seizure prophylaxis boundaries',
    summaryTr:
      'TBH sonrası psikoz (PFTBI), yaralanmadan aylar hatta birkaç yıl sonra (tipik gecikme dönemiyle) paranoid sanrılar ve işitsel halüsinasyonlar şeklinde gelişebilir; özellikle sol/bilateral temporal veya frontal hasarla ilişkilidir. Aynı zamanda akut TBH’de 7 günlük erken nöbet profilaksisi ile uzun dönem profilaksinin etkisizliği sıklıkla yanlış uygulanır.',
    summaryEn:
      'Psychosis following TBI (PFTBI) typically emerges after a latent interval of months to years—most strongly linked to temporal or frontal structural injury—with persecutory delusions and auditory hallucinations. Meanwhile, clinicians must remember that acute post-TBI seizure prophylaxis (typically 7 days of levetiracetam or phenytoin) prevents early seizures only and does NOT prevent late epilepsy.',
    neurobiologyTr:
      'Hasarlı temporal-limbik ağlarda travma sonrası sinaptik filizlenme (sprouting), gliyozis ve dopaminerjik/glutamaterjik yeniden yapılanma; ek olarak eşlik eden epileptiform aktivite rol oynayabilir.',
    neurobiologyEn:
      'Maladaptive post-traumatic synaptic reorganization, gliosis, and frontotemporal hyperdopaminergic reactivity following focal temporal or prefrontal injury.',
    clinicalFeaturesTr: [
      'Klasik paranoid sanrılar ve işitsel halüsinasyonlar; şizofreniden farklı olarak negatif belirtiler ve erken düşünce formal bozukluğu daha az belirgin olabilir.',
      'Sıklıkla sol/bilateral temporal kontüzyon ve post-travmatik epilepsi veya nöropsikolojik defisit eşliği.',
      'Düşük doz antipsikotiklere duyarlılık ve EPS/sedasyon kırılganlığı.'
    ],
    clinicalFeaturesEn: [
      'Persecutory delusions and auditory hallucinations with fewer negative symptoms and less formal thought disorganization than idiopathic schizophrenia.',
      'Often correlates with temporal/frontal contusions or coexisting post-traumatic epilepsy.',
      'Heightened sensitivity to extrapyramidal and anticholinergic antipsychotic adverse effects.'
    ],
    differentialDiagnosisTr: [
      'Post-travmatik temporal lob epilepsisi ve postiktal/interiktal psikoz',
      'Yaralanma sonrası madde/stimülan/steroid kaynaklı psikoz',
      'Önceden var olan veya travma stresinin tetiklediği primer şizofreni spektrumu'
    ],
    differentialDiagnosisEn: [
      'Post-traumatic temporal lobe epilepsy and postictal psychosis',
      'Substance-induced psychosis or corticosteroid/withdrawal delirium',
      'Coincidental primary schizophrenia spectrum disorder'
    ],
    workupAndBiomarkersTr: [
      'Yapısal beyin MRI (önceki travmatik ensefalomalazi lokalizasyonu) ve post-travmatik epilepsi açısından video/uyku-yoksun EEG',
      'İlaç/madde taraması ve gereksiz yere aylarca devam ettirilen eski akut profilaktik ASM’nin (7 gün sonrası) gözden geçirilmesi'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI mapping encephalomalacia plus EEG to rule out occult post-traumatic seizure activity',
      'Audit whether acute 7-day post-TBI seizure prophylaxis was inadvertently continued long-term without epilepsy diagnosis'
    ],
    redFlagsTr: [
      'Post-travmatik psikozda klozapin ve yüksek prokonvülzan ajanlar nöbet eşiğini düşürdüğü için dikkatle ele alınmalıdır.',
      'Post-travmatik erken nöbet için başlanan levetirasetam aylarca gereksiz yere sürdürülürse depresyon/öfke yan etkilerini artırabilir.'
    ],
    redFlagsEn: [
      'Because TBI inherently lowers seizure threshold, use proconvulsant psychotropics cautiously and favor agents with low seizure risk.',
      'Unnecessary continuation of early-prophylaxis levetiracetam beyond 7 days (without late seizures) can drive iatrogenic irritability.'
    ],
    managementHierarchyTr: [
      'Düşük dozda başlanan ve yavaş artırılan düşük-antikolinerjik atipik antipsikotikler (risperidon, aripiprazol, olanzapin veya ketiapin — nöbet ve metabolik profil dengelenerek).',
      'Eşlik eden epilepsi varsa antipsikotik seçimi nöbet eşiğini en az etkileyenlerden yapılır ve ASM ile CYP etkileşimi kontrol edilir.',
      'Rehabilitasyon ve aile psikoedükasyonu ile bilişsel sınırlılıklara göre basitleştirilmiş tedavi planı.'
    ],
    managementHierarchyEn: [
      'Initiate low-dose, slowly titrated atypical antipsychotics (e.g., risperidone, aripiprazole, olanzapine, or quetiapine), watching closely for EPS and sedation.',
      'Check CYP interactions if concurrent ASMs are present for verified post-traumatic epilepsy.',
      'Integrate structured cognitive rehabilitation and family education.'
    ],
    clinicalPearlsTr: [
      'Brain Trauma Foundation kılavuzuna göre akut TBH’de 7 günlük ASM profilaksisi erken (<7 gün) nöbetleri azaltır, ancak geç post-travmatik epilepsiyi önlemez — bu ayrım hem nöroloji hem psikiyatri vizitinde bilinmelidir.',
      'Temporal hasar sonrası psikozda EEG çekmek tanısal doğruluğu belirgin artırır.'
    ],
    clinicalPearlsEn: [
      'Guidelines restrict routine post-TBI seizure prophylaxis to the first 7 days post-injury unless documented late seizures occur.',
      'Always exclude subtle post-traumatic epilepsy before diagnosing chronic psychosis after TBI.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: TBH’ye Bağlı Psikotik Bozukluk · ICD-11: 6E61 / NA07',
    icdDsmFramingEn: 'DSM-5-TR: Psychotic Disorder Due to Traumatic Brain Injury · ICD-11: 6E61 / NA07',
    references: [
      'Fujii DE & Ahmed I — Characteristics of psychotic disorder due to traumatic brain injury (Journal of Neuropsychiatry & Clinical Neurosciences)',
      'Carney N et al. — Brain Trauma Foundation Guidelines for the Management of Severe TBI (Seizure Prophylaxis)'
    ],
    crossLinks: [
      { labelTr: 'Postiktal Psikoz', labelEn: 'Postictal Psychosis', portal: 'neuropsychiatry', targetId: 'np-d2' },
      { labelTr: 'ASM & Nöbet Eşikleri', labelEn: 'ASM & Seizure Thresholds', portal: 'neuropsychiatry', targetId: 'np-d7' }
    ]
  },

  // =========================================================================
  // CATEGORY F — Autoimmune, Inflammatory & Infectious CNS (8 topics)
  // =========================================================================
  {
    id: 'np-f1',
    categoryId: 'F',
    code: 'F.01',
    trSlug: 'anti-nmdar-ensefaliti-kirmizi-bayraklar',
    enSlug: 'anti-nmdar-encephalitis-psychiatric-red-flags',
    titleTr: 'Anti-NMDAR Ensefaliti: Psikiyatrik Başlangıç ve Kırmızı Bayraklar',
    titleEn: 'Anti-NMDAR Encephalitis: Psychiatric Onset & Red Flags',
    subtitleTr: 'Akut psikoz/katatoni, orofasiyal diskinezi, otonom instabilite, nöroleptik intolerans ve BOS testi',
    subtitleEn: 'Acute psychosis/catatonia, orofacial dyskinesia, autonomic instability, neuroleptic intolerance & CSF testing',
    summaryTr:
      'Anti-NMDA reseptör ensefaliti, genç kadınlarda (over teratomu ilişkisi sık olsa da her yaş ve cinsiyette görülebilir) sıklıkla ilk günlerde/haftalarda akut psikoz, mani, anksiyete ve katatoniyle psikiyatriye başvuran tedavi edilebilir bir otoimmün ensefalittir. Erken immünoterapi prognozu dramatik biçimde belirler.',
    summaryEn:
      'Anti-NMDAR encephalitis is a treatable autoimmune synaptic encephalitis that commonly presents initially—especially in young adults and children—with acute psychosis, behavioral disintegration, insomnia, and catatonia before progressing to seizures, orofacial dyskinesias, autonomic instability, and central hypoventilation.',
    neurobiologyTr:
      'NMDA glutamat reseptörünün GluN1 alt birimine yönelik IgG otoantikorlarının reseptör kümeleşmesini ve internalizasyonunu tetikleyerek geri döndürülebilir sinaptik NMDA hipofonksiyonu oluşturması.',
    neurobiologyEn:
      'IgG autoantibodies targeting the GluN1 subunit crosslink and internalize cell-surface NMDA receptors, producing reversible synaptic NMDAR hypofunction across limbic, frontal, and brainstem networks.',
    clinicalFeaturesTr: [
      'Viral benzeri prodrom sonrası hızla gelişen paranoid/bizar psikoz, ağır insomni, konuşma azalması/ekolali ve ajitasyon ile katatoni arasında salınım.',
      'Orofasial/lingual diskineziler, koreoatetoz ve yeni başlayan nöbetler.',
      'Otonom fırtına (taşikardi/bradikardi, ateş, kan basıncı dalgalanması) ve santral hipoventilasyon.'
    ],
    clinicalFeaturesEn: [
      'Subacute (<3 months) onset of bizarre psychosis, profound insomnia, speech disintegration, and alternating catatonic stupor and excitement.',
      'Characteristic orofacial/buccolingual dyskinesias, dystonic posturing, and focal or generalized seizures.',
      'Autonomic instability (labile BP, arrhythmias, hyperthermia) and central hypoventilation.'
    ],
    differentialDiagnosisTr: [
      'İlk epizod şizofreni veya bipolar mani (klasik tuzak)',
      'Nöroleptik malign sendrom (antipsikotik verilen anti-NMDAR hastalarında NMS benzeri aşırı reaksiyon sık görülür!)',
      'Viral ensefalit (HSV ensefaliti sonrası da sekonder anti-NMDAR gelişebilir)'
    ],
    differentialDiagnosisEn: [
      'First-episode schizophrenia or acute mania',
      'Neuroleptic malignant syndrome (anti-NMDAR patients display marked neuroleptic intolerance mimicking NMS)',
      'Infectious encephalitis (note: HSV encephalitis can trigger secondary anti-NMDAR relapse weeks later)'
    ],
    workupAndBiomarkersTr: [
      'BOS ve serum GluN1 IgG antikor testi (BOS serumdan daha duyarlıdır — serum negatif olsa bile BOS mutlaka incelenmelidir!)',
      'EEG (%90 anormal; "extreme delta brush" patognomonik olmasa da özgül bir ipucudur) ve beyin MRI (vakaların yaklaşık yarısında normal olabilir!).',
      'Genç kadınlarda pelvik/transvajinal ultrason veya MRI ile over teratomu taraması.'
    ],
    workupAndBiomarkersEn: [
      'Paired CSF and serum GluN1 IgG testing (CSF is significantly more sensitive than serum alone).',
      'EEG (abnormal in ~90%; "extreme delta brush" pattern when present) and brain MRI (may be normal in up to half of cases!).',
      'Ovarian teratoma screening (pelvic ultrasound/MRI in females) and age-appropriate malignancy evaluation.'
    ],
    redFlagsTr: [
      'İlk psikoz atağında yeni nöbet, orofasial diskinezi, konuşma bozulması, hızlı katatoni veya düşük doz antipsikotiğe NMS benzeri rijidite/ateş gelişmesi acil lomber ponksiyon endikasyonudur.',
      'Normal beyin MRI anti-NMDAR ensefalitini ASLA dışlamaz.'
    ],
    redFlagsEn: [
      'First-episode psychosis plus seizures, movement disorder, dysautonomia, catatonia, or severe antipsychotic rigidity mandates urgent CSF testing.',
      'A normal brain MRI does NOT rule out anti-NMDAR encephalitis.'
    ],
    managementHierarchyTr: [
      'Kesin öncelik acil immünoterapidir: Yüksek doz IV metilprednizolon + IVIG veya plazmaferez (birinci basamak); yanıt yetersizse rituksimab veya siklofosfamid (ikinci basamak) + varsa tümör/teratom rezeksiyonu.',
      'Psikiyatrik semptom kontrolü: Katatoni için lorazepam (dikkatli solunum izlemiyle), şiddetli ajitasyon/psikozda nöroleptik duyarlılık gözetilerek mümkünse düşük EPS’li ketiapin veya olanzapin; haloperidolden kaçınılır.'
    ],
    managementHierarchyEn: [
      'Emergent immunotherapy is definitive: high-dose IV corticosteroids plus IVIG or plasma exchange, escalating rapidly to rituximab/cyclophosphamide if needed, alongside teratoma resection.',
      'Use benzodiazepines carefully for catatonia and low-EPS agents (e.g., quetiapine) sparingly if agitation threatens safety; avoid high-potency D2 blockers.'
    ],
    clinicalPearlsTr: [
      '"Normal MRI + Normal CRP + Psikoz" tablosu anti-NMDAR ensefalitini ekarte ettirmez; EEG ve BOS temel tanı araçlarıdır.',
      'Herpes simpleks ensefaliti sonrası birkaç hafta içinde yeniden psikoz/kore gelişirse nüks HSV değil sekonder anti-NMDAR ensefaliti akla gelmelidir.'
    ],
    clinicalPearlsEn: [
      'EEG and CSF are far higher yield than routine MRI in suspected anti-NMDAR encephalitis.',
      'Think of autoimmune relapse if choreoathetosis or psychosis develops weeks after treated HSV encephalitis.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Otoimmün Ensefalite Bağlı Psikotik/Katatonik Bozukluk · ICD-11: 8E4A.0',
    icdDsmFramingEn: 'DSM-5-TR: Psychotic/Catatonic Disorder Due to Anti-NMDAR Encephalitis · ICD-11: 8E4A.0',
    references: [
      'Graus F et al. — A clinical approach to diagnosis of autoimmune encephalitis (Lancet Neurology)',
      'Dalmau J et al. — An update on anti-NMDA receptor encephalitis for neurologists and psychiatrists (Lancet Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Katatoni & NMS Triage', labelEn: 'Serotonin/NMS/Catatonia Triage', portal: 'neuropsychiatry', targetId: 'np-l6' },
      { labelTr: 'BOS & Otoantikor Paneli', labelEn: 'CSF & Autoantibody Interpretation', portal: 'neuropsychiatry', targetId: 'np-k4' }
    ]
  },
  {
    id: 'np-f2',
    categoryId: 'F',
    code: 'F.02',
    trSlug: 'lgi1-ve-caspr2-otoimmun-limbik-ensefalit',
    enSlug: 'lgi1-caspr2-autoimmune-limbic-encephalitis',
    titleTr: 'LGI1 ve CASPR2 Otoimmün Limbik Ensefalitleri',
    titleEn: 'LGI1 & CASPR2 Autoimmune Limbic Encephalitis',
    subtitleTr: 'Fasiyobrakiyal distonik nöbetler, hiponatremi, subakut amnezi ve Morvan sendromu',
    subtitleEn: 'Faciobrachial dystonic seizures, hyponatremia, subacute amnesia, and Morvan syndrome',
    summaryTr:
      'Eskiden "VGKC-kompleks antikor ensefaliti" olarak adlandırılan tabloların klinik olarak anlamlı spesifik hedefleri LGI1 ve CASPR2 proteinleridir. Özellikle orta-ileri yaşta (genellikle >50 yaş) gelişen LGI1 ensefaliti, subakut bellek kaybı, davranış değişikliği, açıklanamayan hiponatremi ve patognomonik fasiyobrakiyal distonik nöbetlerle (FBDS) seyreder; sıklıkla "hızlı ilerleyen demans" veya "konversiyon" sanılır.',
    summaryEn:
      'Previously grouped under "VGKC-complex" antibodies, true pathogenic targets are LGI1 and CASPR2. Typically affecting adults over 50, LGI1 limbic encephalitis causes subacute memory impairment, behavioral change, unexplained SIADH hyponatremia, and pathognomonic faciobrachial dystonic seizures (FBDS)—frequently mistaken for rapidly progressive dementia or functional tics.',
    neurobiologyTr:
      'LGI1 (salgılanan sinaptik protein; AMPA ve Kv1.1 kanallarını düzenler) ve CASPR2 (aksonal/juxtaparanodal protein) antikorlarının limbik ve periferik nöral uyarılabilirliği bozması.',
    neurobiologyEn:
      'Autoantibodies against secreted LGI1 or axonal CASPR2 disrupt synaptic AMPA/Kv1 potassium-channel clustering, causing limbic hyperexcitability and neuromyotonia.',
    clinicalFeaturesTr: [
      'FBDS (LGI1 için neredeyse patognomonik): Saniyeler süren (<3 sn), günde onlarca kez tekrarlayan aynı taraf yüz grimasingi ve kol kıvrılması/düşürmesi (antiseizure ilaçlara dirençli, steroide dramatik yanıtlıdır!).',
      'Subakut anterograd amnezi, duygusal labilite, apati veya konfüzyon + olguların %60’ında hiponatremi.',
      'CASPR2: Limbik ensefalit yanında periferik sinir hiperaktivitesi (nöromiyotoni), nöropatik ağrı, ağır insomni ve disotonomi (Morvan sendromu).'
    ],
    clinicalFeaturesEn: [
      'Faciobrachial dystonic seizures (FBDS): ultra-brief (<3 s), frequent unilateral facial grimacing and ipsilateral arm posturing refractory to ASMs yet steroid-responsive.',
      'Subacute amnesia, affective change, or rapid cognitive decline accompanied by hyponatremia in ~60%.',
      'CASPR2 phenotypes include limbic encephalitis, peripheral neuromyotonia, severe insomnia (agrypnia), and dysautonomia (Morvan syndrome).'
    ],
    differentialDiagnosisTr: [
      'Creutzfeldt-Jakob hastalığı (hızlı demans ve miyoklonus benzerliği nedeniyle — kritik ayrım!)',
      'Alkol/SSRI hiponatremisi veya yaşlıda basit senil demans',
      'Timoma ilişkili paraneoplastik sendromlar (özellikle CASPR2’de timoma taraması gerekir)'
    ],
    differentialDiagnosisEn: [
      'Sporadic CJD (FBDS can mimic myoclonus in rapidly progressive dementia)',
      'SSRI-induced SIADH hyponatremia',
      'Thymoma-associated paraneoplastic CASPR2 syndromes'
    ],
    workupAndBiomarkersTr: [
      'Serum ve BOS LGI1 / CASPR2 spesifik antikor testi (LGI1 serumda da yüksek duyarlılığa sahip olabilir, her ikisi birlikte gönderilir; izole non-spesifik düşük VGKC titresi anlamlı kabul edilmez!).',
      'Beyin MRI FLAIR: Bilateral veya tek taraflı mediyal temporal lob hiperintensitesi (bazı erken FBDS olgularında normal olabilir); serum sodyum; göğüs BT (CASPR2’de timoma).'
    ],
    workupAndBiomarkersEn: [
      'Specific LGI1 and CASPR2 IgG assays in serum and CSF (discard non-specific "VGKC" testing negative for LGI1/CASPR2).',
      'Brain MRI FLAIR inspecting mesial temporal lobes, serum sodium, and chest CT to exclude thymoma in CASPR2.'
    ],
    redFlagsTr: [
      'FBDS erken dönemde steroide yanıt verirken tanı gecikirse kalıcı hipokampal skleroz ve demans gelişir.',
      'LGI1 olgularında antiepileptiklere (özellikle karbamazepin/okskarbazepin) ciddi deri reaksiyonu ve hiponatremi kötüleşmesi sıktır.'
    ],
    redFlagsEn: [
      'Delaying immunotherapy once FBDS begins risks irreversible hippocampal atrophy and chronic amnesia.',
      'Avoid carbamazepine/oxcarbazepine in LGI1 due to heightened cutaneous reaction risk and worsened hyponatremia.'
    ],
    managementHierarchyTr: [
      'Erken yüksek doz kortikosteroidler (IV metilprednizolon + oral prednizon idame/yavaş azaltma) + IVIG veya plazmaferez (LGI1’de immünoterapi nöbetleri ASM’lerden çok daha iyi durdurur).',
      'Nüksleri önlemek için uzun dönem steroid koruyucu immünsüpresyon (rituksimab, mikofenolat veya azatiyoprin) nöroloji ile planlanır.'
    ],
    managementHierarchyEn: [
      'Prompt immunotherapy (high-dose IV corticosteroids plus IVIG/plasma exchange) resolves FBDS far better than ASMs alone.',
      'Maintenance steroid-sparing agents (e.g., rituximab) per neurology to prevent relapse.'
    ],
    clinicalPearlsTr: [
      '55–75 yaş arası, yeni unutkanlık, sodyum 126 ve günde 20 kez elinden kahve fincanını düşürmesine yol açan 2 saniyelik kol/yüz sıçramaları olan hasta klasik LGI1 ensefalitidir.',
      'İzole VGKC pozitifliği (>LGI1/CASPR2 negatif) klinik olarak çoğunlukla anlamlı otoimmün ensefalit değildir.'
    ],
    clinicalPearlsEn: [
      'Think LGI1 immediately in an older adult with subacute memory loss, hyponatremia, and ultra-brief face/arm jerks causing dropped objects.',
      'Isolated low-titer "VGKC" positivity lacking LGI1 or CASPR2 specificity rarely indicates pathogenic autoimmune encephalitis.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: LGI1/CASPR2 Otoimmün Limbik Ensefalitine Bağlı Nörobilişsel Bozukluk · ICD-11: 8E4A.0',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive Disorder Due to LGI1/CASPR2 Limbic Encephalitis · ICD-11: 8E4A.0',
    references: [
      'Graus F et al. — Clinical approach to diagnosis of autoimmune encephalitis (Lancet Neurology)',
      'van Sonderen A et al. — Anti-LGI1 encephalitis: clinical syndrome and long-term follow-up (Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Prion / CJD Ayırıcı Tanısı', labelEn: 'Prion / CJD Differential', portal: 'neuropsychiatry', targetId: 'np-a7' },
      { labelTr: 'BOS & Otoantikor Sınırları', labelEn: 'CSF & Autoantibody Pitfalls', portal: 'neuropsychiatry', targetId: 'np-k4' }
    ]
  },
  {
    id: 'np-f3',
    categoryId: 'F',
    code: 'F.03',
    trSlug: 'sreat-hashimoto-ensefalopatisi-tanisal-ihtiyat',
    enSlug: 'sreat-hashimoto-encephalopathy-diagnostic-caveats',
    titleTr: 'SREAT / "Hashimoto Ensefalopatisi" ve Tanısal İhtiyat Sınırları',
    titleEn: 'SREAT / "Hashimoto Encephalopathy": Diagnostic Caveats & Misuse',
    subtitleTr: 'Anti-TPO antikorlarının yüksek toplum prevalansı ve yanlış pozitif tanı tuzakları',
    subtitleEn: 'High background TPO antibody prevalence and avoiding premature steroid-responsive labeling',
    summaryTr:
      '"Steroidlere Yanıtlı Otoimmün Tiroiditle İlişkili Ensefalopati" (SREAT / Hashimoto ensefalopatisi), tarihsel olarak tiroid otoantikorları (anti-TPO, anti-Tg) yüksek bulunan ve steroidle düzelen ensefalopati olgularını tanımlamak için kullanılmıştır. Ancak modern nöroimmünolojide anti-TPO antikorlarının sağlıklı toplumun %10–20’sinde bulunduğu ve bu antikorların beyin için patojenik olmadığı ortaya konmuştur; bugün tanı koymadan önce tüm spesifik nöronal yüzey antikorlarının (NMDAR, LGI1, CASPR2 vb.) mutlaka dışlanması gerekir.',
    summaryEn:
      'Steroid-Responsive Encephalopathy Associated with Autoimmune Thyroiditis (SREAT, historically "Hashimoto encephalopathy") remains one of the most over-diagnosed constructs in neuropsychiatry. Because thyroid peroxidase (TPO) antibodies occur in 10–20% of healthy adults and are NOT directly pathogenic to neurons, SREAT is a diagnosis of strict exclusion—only considered after comprehensive CSF/serum neuronal autoantibody panels and alternative diagnoses fail.',
    neurobiologyTr:
      'Tiroid antikorları doğrudan santral sinir sistemi patojeni değildir; olası mekanizma tanımlanmamış vaskülitik veya gizli antikor aracılı bir nöroenflamatuvar süreçtir ve eski vakaların çoğunun aslında henüz keşfedilmemiş NMDAR/LGI1 ensefaliti olduğu anlaşılmıştır.',
    neurobiologyEn:
      'Anti-TPO and anti-thyroglobulin antibodies do not cross-react pathologically with CNS synapses; many historical "SREAT" cases would today be classified as specific neuronal surface antibody encephalitides or non-autoimmune syndromes.',
    clinicalFeaturesTr: [
      'Bildirilen spektrum: Subakut konfüzyon, inme benzeri epizodlar, miyoklonus, nöbetler ve psikoz.',
      'Kritik tanısal uyarı: Tiroid fonksiyonları çoğunlukla ötiroiddir (belirgin hipotiroidi miksödem deliliğidir, SREAT değildir).',
      'Yüksek anti-TPO titresi tek başına hiçbir psikiyatrik bozukluğu açıklamaz.'
    ],
    clinicalFeaturesEn: [
      'Reported clinical heterogeneity: subacute confusion, myoclonus, seizures, stroke-like episodes, or psychosis.',
      'Crucial caveat: patients are typically euthyroid (severe hypothyroidism causes myxedema encephalopathy, not SREAT).',
      'Elevated serum TPO antibodies alone carry negligible diagnostic specificity for psychiatric illness.'
    ],
    differentialDiagnosisTr: [
      'Spesifik nöronal antikor ensefalitleri (NMDAR, LGI1, GABA-B, AMPAR, DPPX)',
      'CJD, CNS lenfoma (steroidler lenfomayı geçici eritip tanıyı maskeleyebilir!), vaskülit',
      'Depresyon veya psikozun tamamen rastlantısal pozitif anti-TPO birlikteliği'
    ],
    differentialDiagnosisEn: [
      'Specific synaptic autoimmune encephalitides (NMDAR, LGI1, GABA-B, CASPR2)',
      'Primary CNS lymphoma (corticosteroids transiently shrink lymphoma, obscuring biopsy!), sCJD, or CNS vasculitis',
      'Coincidental incidental TPO positivity in primary psychiatric illness or functional disorders'
    ],
    workupAndBiomarkersTr: [
      'Tam BOS çalışması (hücre, protein, oligoklonal bant, IgG indeksi) + geniş nöronal yüzey/sinaptik otoantikor paneli',
      'Beyin MRI ve EEG (inflamatuvar ensefalopati nesnel bulgusu — normal MRI + normal BOS + normal EEG’de SREAT tanısı son derece şüphelidir!)'
    ],
    workupAndBiomarkersEn: [
      'Full CSF profile (pleocytosis, protein, oligoclonal bands) plus complete serum/CSF neuronal autoantibody panel.',
      'Objective EEG or MRI abnormality: diagnosing SREAT despite normal EEG, normal MRI, and normal CSF carries high error rates.'
    ],
    redFlagsTr: [
      'Yalnızca yüksek serum anti-TPO titresine bakıp psikiyatri hastasına uzun süreli yüksek doz kortikosteroid vermek ağır steroid psikozu, osteonekroz ve enfeksiyonlara yol açar.',
      'Ampirik steroid öncesi CNS lenfoma ve enfeksiyon (tüberküloz, mantar, sifiliz) ekartasyonu zorunludur.'
    ],
    redFlagsEn: [
      'Initiating prolonged high-dose steroids solely for positive TPO antibodies without objective CNS inflammation risks steroid psychosis and systemic toxicity.',
      'Always rule out CNS infection and primary CNS lymphoma prior to empirical corticosteroid trials.'
    ],
    managementHierarchyTr: [
      'Tiroid hormon bozukluğu (hipotiroidi/hipertiroidi) varsa önce ötiroidi sağlanır.',
      'Nöroloji ile nesnel ensefalopati kanıtı (anormal BOS/MRI/EEG) doğrulandıktan ve diğer nedenler dışlandıktan sonra kısa süreli yüksek doz steroid denemesi yapılır; yanıt yoksa tanı derhal yeniden değerlendirilir.'
    ],
    managementHierarchyEn: [
      'Correct overt thyroid hormone abnormalities first.',
      'If objective CNS encephalopathy markers exist and infectious/lymphomatous/neuronal-antibody causes are excluded, neurology may trial short-course corticosteroids—re-evaluating diagnosis promptly if no clear objective response occurs.'
    ],
    clinicalPearlsTr: [
      'Mattozzi ve Graus kriterleri, anti-TPO pozitif hastaların yalnızca küçük bir azınlığının gerçek steroid-yanıtlı ensefalopati kriterlerini karşıladığını göstermiştir.',
      'Psikiyatri pratiğinde "anti-TPO pozitifliğim var, beyin iltihabım mı var?" kaygısıyla gelen hastalara antikorun toplumda yaygınlığı hakkında net, sakinleştirici bilimsel bilgi verilmelidir.'
    ],
    clinicalPearlsEn: [
      'Mattozzi et al. demonstrated that fewer than one-third of patients referred for "SREAT" with TPO antibodies exhibit genuine steroid-responsive autoimmune encephalopathy.',
      'Reassure anxious patients that isolated anti-TPO positivity does not equate to brain inflammation.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Otoimmün/İnflamatuvar Ensefalopati Ayırıcı Tanısı · ICD-11: 8E4A.Y',
    icdDsmFramingEn: 'DSM-5-TR: Differential Diagnosis of Suspected Autoimmune Encephalopathy · ICD-11: 8E4A.Y',
    references: [
      'Mattozzi S et al. — Hashimoto encephalopathy in the 21st century (Neurology)',
      'Graus F et al. — Diagnostic criteria for autoimmune encephalitis and SREAT exclusion thresholds (Lancet Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Anti-NMDAR Ensefaliti', labelEn: 'Anti-NMDAR Encephalitis', portal: 'neuropsychiatry', targetId: 'np-f1' },
      { labelTr: 'Kortikosteroid Sendromları', labelEn: 'Corticosteroid Neuropsychiatry', portal: 'neuropsychiatry', targetId: 'np-l1' }
    ]
  },
  {
    id: 'np-f4',
    categoryId: 'F',
    code: 'F.04',
    trSlug: 'pans-pandas-kanit-ve-tartisma-sinirlari',
    enSlug: 'pans-pandas-evidence-and-controversy-boundaries',
    titleTr: 'PANS / PANDAS: Güncel Kanıt Düzeyi ve Tartışma Sınırları',
    titleEn: 'PANS & PANDAS: Evidence Boundaries & Clinical Controversy',
    subtitleTr: 'Pediatrik akut başlangıçlı OKB/tik sendromları, antibiyotik/IVIG kanıt belirsizlikleri ve standart bakım',
    subtitleEn: 'Acute-onset pediatric OCD/tics, limitations of routine antibiotic/IVIG claims, and standard psychiatric care',
    summaryTr:
      'PANDAS (Streptokok enfeksiyonlarıyla ilişkili pediatrik otoimmün nöropsikiyatrik bozukluklar) ve daha geniş PANS (Pediatrik Akut Başlangıçlı Nöropsikiyatrik Sendrom) hipotezleri, çocuklarda gece-gündüz kadar ani başlayan OKB veya kısıtlı yeme belirtilerinin post-enfeksiyöz bağışıklık tetiklemesiyle oluştuğunu öne sürer. Ancak biyobelirteç özgüllüğünün düşük olması, prospektif çalışmaların çelişkili sonuçları ve gereksiz uzun süreli antibiyotik/immünsüpresyon riskleri nedeniyle uluslararası kılavuzlar (AAP, NICE, ESCAP) yüksek ihtiyat önerir.',
    summaryEn:
      'PANDAS and the broader construct PANS describe abrupt, dramatic ("overnight") onset of pediatric OCD, tics, or food restriction hypothesized to follow streptococcal or other immune triggers. Due to lack of validated specific diagnostic biomarkers, conflicting prospective cohort findings, and substantial risks of prolonged antibiotics or unindicated immunomodulation, major pediatric and psychiatric guidelines (AAP, ESCAP, AACAP) urge rigorous diagnostic discipline.',
    neurobiologyTr:
      'Sydenham koresi modelinden esinlenen moleküler taklit (streptokok M proteinine karşı gelişen antikorların bazal ganglionlarla çapraz reaksiyonu) ve mikroglial inflamasyon hipotezleri; ancak insan klinik kohortlarında tekil bir antikor paneli tanısal doğruluk kazanamamıştır.',
    neurobiologyEn:
      'Proposed post-infectious molecular mimicry targeting basal ganglia epitopes (modeled on Sydenham chorea); however, proposed commercial autoantibody panels lack sufficient sensitivity/specificity to diagnose clinical PANS/PANDAS.',
    clinicalFeaturesTr: [
      'Bildirilen PANS kriterleri: 48–72 saat gibi hiperakut başlangıçlı şiddetli OKB veya ciddi gıda kısıtlaması + en az iki ek nöropsikiyatrik belirti (anksiyete, emosyonel labilite, regresyon, uyku/enürezis).',
      'Sydenham koresinden ayrım: Sydenham koresi belirgin kore, hipotoni ve romatizmal kardit/artrit riski taşıyan kanıtlanmış bir tablodur; izole OKB’den farklıdır.',
      'Klinik tuzak: Doğal olarak alevlenip sönen çocukluk çağı OKB/tik seyri sıklıkla rastlantısal boğaz enfeksiyonlarıyla zamansal çakışma gösterebilir.'
    ],
    clinicalFeaturesEn: [
      'Proposed research criteria require dramatic, hyperacute (<48–72 h) onset of severe OCD or restricted eating alongside co-occurring anxiety, emotional lability, regression, or somatic/sleep symptoms.',
      'Distinction from Sydenham chorea: Sydenham chorea presents with objective chorea, hypotonia, and rheumatic fever risk—requiring penicillin prophylaxis—unlike isolated OCD/tics.',
      'Common pitfall: pediatric OCD and tics naturally wax and wane alongside frequent childhood viral/bacterial upper respiratory infections.'
    ],
    differentialDiagnosisTr: [
      'Erken başlangıçlı klasik pediatrik OKB, ARFID veya Tourette sendromu',
      'Sydenham koresi (gerçek akut romatizmal ateş spektrumu)',
      'Gerçek otoimmün ensefalit (NMDAR — fokal nöbet, bilinç değişimi, diskinezi ile ayrılır)'
    ],
    differentialDiagnosisEn: [
      'Classic pediatric OCD, ARFID, or Tourette syndrome (waxing/waning course)',
      'Sydenham chorea (true group A streptococcal rheumatic manifestation)',
      'Defined autoimmune encephalitis (anti-NMDAR, presenting with seizures, cognitive regression, or dyskinesias)'
    ],
    workupAndBiomarkersTr: [
      'Yalnızca aktif farenjit/enfeksiyon klinik bulgusu varsa boğaz kültürü veya hızlı antijen testi (rutin asemptomatik ASO/anti-DNase B veya pahalı ticari otoimmün "Cunningham" panelleri kanıta dayalı tanı koydurmaz).',
      'Gerçek ensefalit kırmızı bayrakları (nöbet, psikoz, otonom bozukluk, kore) varsa pediatrik nöroloji değerlendirmesi.'
    ],
    workupAndBiomarkersEn: [
      'Test for GAS only when active pharyngitis/clinical infection is present; avoid routine asymptomatic ASO screening or unvalidated commercial autoantibody panels.',
      'Escalate to pediatric neurology if red flags of true encephalitis or chorea (seizures, movement disorder, encephalopathy) appear.'
    ],
    redFlagsTr: [
      'Kanıtlanmamış PANS/PANDAS tanısıyla aylarca-yıllarca gereksiz geniş spektrumlu antibiyotik, yüksek doz steroid veya plazmaferez uygulanması C. difficile, direnç ve ciddi ilaç toksisitesine yol açar.',
      'Bu arada çocuğa etkinliği yüksek kanıtlanmış olan ERP/BDT ve SSRI tedavisinin geciktirilmesi klinik kayba neden olur.'
    ],
    redFlagsEn: [
      'Avoid prolonged empiric broad-spectrum antibiotics or aggressive immunosuppression without documented infection or specialist-confirmed autoimmune inflammation.',
      'Do not delay proven first-line OCD/tic interventions (exposure-response prevention CBT and SSRIs) while pursuing unproven immune protocols.'
    ],
    managementHierarchyTr: [
      'Belgelenmiş aktif streptokok farenjiti veya Sydenham koresi varsa standart pediatrik kılavuza uygun antibiyotik tedavisi uygulanır.',
      'Belirleyici psikiyatrik temel tedavi kanıta dayalı OKB/tik yönetimidir: Aile katılımlı BDT (ERP) ve orta-ağır olgularda pediatrik SSRI (ör. sertralin, fluoksetin, fluvoksamin).',
      'İmmünomodülatör tedaviler (IVIG/steroid) yalnızca pediatrik nöroloji/immünoloji tarafından nesnel inflamatuvar/otoimmün ensefalit kanıtlandığında veya onaylı araştırma protokollerinde değerlendirilir.'
    ],
    managementHierarchyEn: [
      'Treat only microbiologically confirmed active infections per standard pediatric guidelines (and institute penicillin prophylaxis if Sydenham chorea is present).',
      'Provide standard first-line psychiatric care: exposure and response prevention (ERP/CBT) and pediatric SSRIs for moderate-to-severe OCD.',
      'Reserve IVIG/immunotherapy strictly for specialist-confirmed autoimmune encephalopathy or rigorous clinical trials.'
    ],
    clinicalPearlsTr: [
      'Aileler genellikle çevrimiçi ortamlarda kesinliği abartılmış PANS vaatleriyle karşılaşır; çocuğun yaşadığı şiddetli sıkıntıyı ciddiye alırken neden antibiyotik/immün test tuzaklarından kaçınıldığını şeffaf ve empatik biçimde anlatmak güven kurar.',
      'Sydenham koresi şüphesinde kardiyoloji (EKO) unutulmamalıdır.'
    ],
    clinicalPearlsEn: [
      'Validate the family’s distress over sudden symptom escalation while explaining clearly why standard ERP/CBT and SSRIs remain the safest, highest-yield therapies.',
      'Ensure echocardiography evaluation whenever true Sydenham chorea is suspected.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: OKB / Başka Türlü Adlandırılamayan (PANS/PANDAS Tartışma Çerçevesi) · ICD-11: 6B20',
    icdDsmFramingEn: 'DSM-5-TR: Pediatric Acute-Onset Obsessive-Compulsive Presentation (PANS/PANDAS Boundaries) · ICD-11: 6B20',
    references: [
      'American Academy of Pediatrics (AAP) Clinical Report — Consideration of PANDAS/PANS and Antibiotic/Immunomodulatory Risks',
      'Gilbert DL et al. — A Pediatric Neurologist’s Perspective on PANS/PANDAS (Journal of Pediatrics)'
    ],
    crossLinks: [
      { labelTr: 'OKB Klinik Rehberi', labelEn: 'OCD Clinical Monograph', portal: 'professional', section: 'disorders', targetId: 'ocd' },
      { labelTr: 'Tourette & Tikler', labelEn: 'Tourette & Chronic Tics', portal: 'neuropsychiatry', targetId: 'np-c3' }
    ]
  },
  {
    id: 'np-f5',
    categoryId: 'F',
    code: 'F.05',
    trSlug: 'noropsikiyatrik-lupus-npsle',
    enSlug: 'neuropsychiatric-sle-npsle',
    titleTr: 'Nöropsikiyatrik Sistemik Lupus Eritematozus (NPSLE)',
    titleEn: 'Neuropsychiatric Systemic Lupus Erythematosus (NPSLE)',
    subtitleTr: 'Lupus psikozu vs steroid psikozu ikilemi, antifosfolipid sendromu ve EULAR sınıflaması',
    subtitleEn: 'Lupus psychosis vs. corticosteroid psychosis dilemma, antiphospholipid stroke, and EULAR attribution',
    summaryTr:
      'Sistemik lupus eritematozus (SLE) hastalarının %30–40’ında depresyon, bilişsel sislenme, baş ağrısı, nöbetler, serebrovasküler olaylar, kore veya akut psikoz gibi nöropsikiyatrik belirtiler (NPSLE) görülür. Klinikteki en zor karar, psikozun veya maninin aktif lupus serebritine mi yoksa tedavide kullanılan yüksek doz kortikosteroidlere mi bağlı olduğudur.',
    summaryEn:
      'Neuropsychiatric SLE (NPSLE) encompasses diffuse (mood disorder, cognitive dysfunction, psychosis, acute confusional state) and focal (stroke, seizures, chorea, myelopathy) syndromes. A classic consultation-liaison dilemma is distinguishing primary lupus psychosis/cerebritis from high-dose corticosteroid-induced psychosis.',
    neurobiologyTr:
      'İskemik yolak (antifosfolipid antikorlarına bağlı mikrotromboz ve hızlanmış ateroskleroz) ile inflamatuvar/otoantikor yolağı (anti-ribosomal P, anti-NR2/NMDAR çapraz reaktif antikorlar, kan-beyin bariyeri geçirgenlik artışı).',
    neurobiologyEn:
      'Dual vascular-ischemic (antiphospholipid-mediated thrombosis) and inflammatory-neurotoxic pathways (blood-brain barrier breach, cytokines, cross-reactive anti-NR2 and anti-ribosomal P antibodies).',
    clinicalFeaturesTr: [
      'Yaygın sendromlar: Depresyon, anksiyete, bellek/dikkat sislenmesi ("lupus fog"), akut konfüzyon ve lupus psikozu (sıklıkla görsel+işitsel halüsinasyonlar ve paranoid sanrılar).',
      'Fokal sendromlar: Antifosfolipid sendromuna (APS) bağlı erken inme/GİA, kore ve nöbetler.',
      'Lupus psikozu vs steroid psikozu: Lupus psikozu tipik olarak SLE’nin erken yıllarında, sistemik hastalık aktifken (düşük C3/C4, yüksek anti-dsDNA) ve steroid başlanmadan/düşük dozda da ortaya çıkar; steroid psikozu ise genellikle >40 mg/gün prednizon başlangıcından/artışından 1–2 hafta içinde başlar ve steroid azaltımıyla düzelir.'
    ],
    clinicalFeaturesEn: [
      'Diffuse CNS syndromes: mood/anxiety disorders, cognitive slowing, acute confusional state, and lupus psychosis.',
      'Focal syndromes: APS-related stroke/TIA, seizures, transverse myelitis, and chorea.',
      'Attributing psychosis: lupus cerebritis typically coincides with active systemic flares (low C3/C4, rising anti-dsDNA) or early SLE; steroid-induced psychosis typically follows recent escalation (>=40 mg/day prednisone) and improves with dose reduction.'
    ],
    differentialDiagnosisTr: [
      'Yüksek doz kortikosteroid kaynaklı mani veya psikoz',
      'İmmünsüpresyona sekonder fırsatçı SSS enfeksiyonu (PML/JC virüs, kriptokok, toksoplazma, VZV)',
      'Üremik/hipertansif ensefalopati (lupus nefritine bağlı PRES!)'
    ],
    differentialDiagnosisEn: [
      'Corticosteroid-induced mania/psychosis',
      'Opportunistic CNS infection from immunosuppression (cryptococcus, VZV, PML, toxoplasmosis)',
      'Posterior reversible encephalopathy syndrome (PRES) from lupus nephritis/hypertension'
    ],
    workupAndBiomarkersTr: [
      'Sistemik SLE aktivite belirteçleri (anti-dsDNA, C3/C4, idrar sedimenti/proteinüri) + antifosfolipid paneli (lupus antikoagülan, antikardiyolipin, anti-beta2-GP1)',
      'Beyin MRI (iskemik lezyonlar, PRES, inflamatuvar beyaz madde odakları) ve enfeksiyon dışlanması için lomber ponksiyon'
    ],
    workupAndBiomarkersEn: [
      'Systemic SLE flare markers (C3/C4, anti-dsDNA, renal panel) and full antiphospholipid antibody panel.',
      'Brain MRI (acute infarcts, PRES, white-matter lesions) and CSF testing whenever infection cannot be excluded.'
    ],
    redFlagsTr: [
      'İmmünsüprese SLE hastasında ateş + baş ağrısı + konfüzyonda enfeksiyon dışlanmadan steroid dozu artırılmamalıdır.',
      'Antifosfolipid pozitif genç hastada ani depresyon/psikoz veya kore sessiz serebral iskemi işareti olabilir.'
    ],
    redFlagsEn: [
      'Never escalate corticosteroids for acute confusion in immunosuppressed SLE until CNS infection and PRES are excluded.',
      'Antiphospholipid positivity carries high risk of recurrent stroke, multi-infarct dementia, and chorea.'
    ],
    managementHierarchyTr: [
      'İskemik/APS NPSLE: Antikoagülasyon veya antiplatelet tedavi (romatoloji/hematoloji ile).',
      'Aktif inflamatuvar lupus psikozu/konfüzyonu: İmmünsüpresyon (yüksek doz steroid + siklofosfamid veya rituksimab/mikofenolat) + semptomatik atipik antipsikotik.',
      'Steroid psikozundan kuşkulanılıyorsa steroid güvenli en düşük doza indirilir ve kısa süreli olanzapin/risperidon/ketiapin ile desteklenir (antipsikotik seçerken lupus/metabolik/QTc riski gözetilir).'
    ],
    managementHierarchyEn: [
      'Ischemic/APS NPSLE requires targeted antithrombotic therapy.',
      'Inflammatory NPSLE psychosis/confusional state requires combined systemic immunosuppression (corticosteroids + cyclophosphamide or rituximab) plus short-to-medium term atypical antipsychotic.',
      'If corticosteroid-induced psychosis is favored, taper steroids as medically tolerated alongside antipsychotic cover.'
    ],
    clinicalPearlsTr: [
      'Anti-ribosomal P antikorları literatürde lupus psikozu/depresyonu ile ilişkilendirilse de tek başına duyarlılığı sınırlıdır; klinik karar sistemik aktivite ve MRI/BOS bulgularıyla verilir.',
      'PRES (Posterior Reversible Encephalopathy Syndrome) lupus nefritli hastada baş ağrısı, görme bulanıklığı, nöbet ve konfüzyonla ortaya çıkarsa steroid artışıyla değil tansiyon kontrolüyle düzelir.'
    ],
    clinicalPearlsEn: [
      'Anti-ribosomal P antibodies have modest specificity for lupus psychosis but insufficient sensitivity to guide care alone.',
      'Watch for PRES in hypertensive lupus nephritis patients—treating PRES requires blood pressure control, not higher immunosuppression.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: SLE’ye Bağlı Psikotik/Duygudurum/Nörobilişsel Bozukluk · ICD-11: 4A40.0 / 6E6Y',
    icdDsmFramingEn: 'DSM-5-TR: Mental/Neurocognitive Disorder Due to Systemic Lupus Erythematosus · ICD-11: 4A40.0 / 6E6Y',
    references: [
      'Bertsias GK et al. — EULAR recommendations for the management of SLE with neuropsychiatric manifestations (Annals of the Rheumatic Diseases)',
      'ACR Ad Hoc Committee on Neuropsychiatric Lupus Nomenclature'
    ],
    crossLinks: [
      { labelTr: 'Steroid Psikiyatrik Sendromları', labelEn: 'Corticosteroid Syndromes', portal: 'neuropsychiatry', targetId: 'np-l1' },
      { labelTr: 'MedPsych Nexus', labelEn: 'MedPsych Nexus', portal: 'medpsych_nexus' }
    ]
  },
  {
    id: 'np-f6',
    categoryId: 'F',
    code: 'F.06',
    trSlug: 'multipl-skleroz-duygudurum-yorgunluk-ve-bilis',
    enSlug: 'multiple-sclerosis-mood-fatigue-cognition',
    titleTr: 'Multipl Sklerozda Duygudurum, Yorgunluk ve Bilişsel Etkilenme',
    titleEn: 'Multiple Sclerosis: Mood, Fatigue & Cognitive Dysfunction',
    subtitleTr: 'Yüksek depresyon/intihar yükü, primer MS yorgunluğu, işlemleme hızı ve DMT/steroid etkileşimleri',
    subtitleEn: 'Elevated depression/suicide burden, central fatigue, processing-speed decline, and DMT effects',
    summaryTr:
      'Multipl skleroz (MS), genç erişkinlerde en sık görülen inflamatuvar demiyelinizan santral sinir sistemi hastalığıdır. Hastaların yaşam boyu yaklaşık %50’sinde majör depresyon, %40–65’inde bilişsel yavaşlama ve %75’inden fazlasında şiddetli merkezi yorgunluk görülür; nadiren akut demiyelinizan plaklar mani veya psikozla ilk prezentasyonu oluşturabilir.',
    summaryEn:
      'Multiple sclerosis (MS) carries a ~50% lifetime risk of major depression, >75% prevalence of central fatigue, and 40–65% prevalence of cognitive impairment (predominantly slowed information processing speed and working memory). Rarely, acute periventricular/frontal demyelinating flares present initially as mania, catatonia, or psychosis.',
    neurobiologyTr:
      'Kortikal ve subkortikal beyaz madde plaklarına ek olarak normal görünen beyaz maddede yaygın aksonal kayıp, talamik/kortikal gri madde atrofisi, proenflamatuvar sitokinler (IFN-gamma, IL-6, TNF) ve HPA ekseni aktivasyonu.',
    neurobiologyEn:
      'Focal demyelinating lesions plus diffuse normal-appearing white-matter axonal loss, deep gray-matter (thalamic) atrophy, and neuroinflammatory cytokine signaling disrupting frontostriatal mood and processing speed.',
    clinicalFeaturesTr: [
      'Depresyon ve yüksek intihar riski (MS hastalarında genel topluma göre tamamlanmış intihar oranı yaklaşık 2 kat yüksektir).',
      'MS yorgunluğu ("lassitude"): Gün ilerledikçe artan, sıcakla kötüleşen (Uhthoff fenomeni) ve depresyon ya da fiziksel güçsüzlükten bağımsız olabilen merkezi bitkinlik.',
      'Bilişsel profil: Sözel akıcılık/adlandırma görece korunurken işlemleme hızı (SDMT), görsel-mekansal bellek ve yürütücü çoklu görevde belirgin yavaşlama.'
    ],
    clinicalFeaturesEn: [
      'Major depression with elevated suicide risk (~2x general population), particularly early post-diagnosis and during progressive disability.',
      'Central MS fatigue ("lassitude"): severe daily exhaustion worsened by heat (Uhthoff phenomenon) and dissociable from mood.',
      'Cognitive signature: marked slowing of information processing speed and complex attention while primary language/naming remain relatively preserved.'
    ],
    differentialDiagnosisTr: [
      'Depresyon vs primer MS yorgunluğu vs uyku apnesi/noktüriye bağlı uykusuzluk',
      'Relaps tedavisindeki yüksek doz pulse IV metilprednizolon kaynaklı mani/insomni',
      'İnterferon-beta tedavisine bağlı depresyon alevlenmesi (güncel yüksek etkili DMT’lerde çok daha nadirdir)'
    ],
    differentialDiagnosisEn: [
      'Depression vs primary MS fatigue vs sleep disruption from nocturia, spasticity, or OSA',
      'Pulse high-dose IV methylprednisolone-induced mania, agitation, or insomnia during relapses',
      'Interferon-beta-associated mood worsening (less frequent with newer S1P/anti-CD20 DMTs)'
    ],
    workupAndBiomarkersTr: [
      'Düzenli depresyon/intihar taraması ve işlemleme hızı odaklı kısa bilişsel takip',
      'B12, vitamin D, TSH, demir/ferritin, idrar yolu enfeksiyonu (psödoatak tetikleyicisi!) ve DMT kardiyak/etkileşim profili (ör. fingolimod/siponimod bradiaritmi + QTc ilaçları!)'
    ],
    workupAndBiomarkersEn: [
      'Routine mood, suicide, and processing-speed cognitive screening.',
      'Check B12, TSH, vitamin D, ferritin, occult UTI (pseudo-relapse trigger), and cardiac QTc interactions with S1P modulators (fingolimod).'
    ],
    redFlagsTr: [
      'Fingolimod/S1P modülatörü kullanan MS hastasında bradikardi ve QTc uzaması riski nedeniyle güçlü QTc uzatan antipsikotik veya yüksek doz sitalopram/TKA seçiminde kardiyoloji/EKG kontrolü gerekir.',
      'Hızlı büyüyen tümefaktif demiyelinizasyon veya Natalizumab ilişkili PML (JC virüs) subakut kişilik/biliş değişimi yapabilir.'
    ],
    redFlagsEn: [
      'Avoid QT-prolonging psychotropics (or monitor ECG strictly) in patients on fingolimod due to bradyarrhythmia risk.',
      'Subacute cognitive/behavioral regression on natalizumab warrants urgent MRI to exclude Progressive Multifocal Leukoencephalopathy (PML).'
    ],
    managementHierarchyTr: [
      'Depresyonda BDT (yüz yüze veya telesağlık) ve SSRI/SNRI (sertralin, essitalopram, venlafaksin; nöropatik ağrı da varsa duloksetin); mesane/spastisite yan etkileri nedeniyle TKA’lar sınırlı kullanılır.',
      'Yorgunlukta enerji yönetimi, soğutma/egzersiz programı, uyku/mesane tedavisi; farmakoterapide amantadin, modafinil veya metilfenidat (ancak son randomize çalışmalar plaseboya karşı ortalama farkın sınırlı olduğunu göstermiştir; kişiselleştirilmiş deneme gerekir).',
      'DMT uyumu psikiyatrik destekle güçlendirilir.'
    ],
    managementHierarchyEn: [
      'Treat depression with CBT and SSRIs/SNRIs (duloxetine is useful when comorbid neuropathic pain exists; avoid tricyclics that worsen urinary retention/constipation).',
      'Manage fatigue first via aerobic conditioning, cooling strategies, and nocturia/sleep optimization; targeted short trials of amantadine or modafinil may help selected patients despite modest RCT effect sizes.',
      'Support DMT adherence and evaluate urgent steroid-induced mood flares during relapses.'
    ],
    clinicalPearlsTr: [
      'MS’de duloksetin veya venlafaksin hem depresyon hem nöropatik ağrı ve spastisite eşlikçiliğinde pratik çift etki sunabilir; ancak duloksetin öncesi karaciğer/alkol öyküsü sorulmalıdır.',
      'Sıcak banyo veya ateş sonrası bilişsel/motor belirtilerin geçici kötüleşmesi (Uhthoff) gerçek yeni relaps değildir, altta yatan idrar yolu enfeksiyonu sık sebeptir.'
    ],
    clinicalPearlsEn: [
      'A classic diagnostic pitfall: CADASIL or neurosarcoidosis misdiagnosed as MS when white-matter lesions involve anterior temporal poles or leptomeninges.',
      'Depression in MS responds very well to CBT and SSRIs—never normalize severe sadness as an "understandable reaction to MS."'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Multipl Skleroza Bağlı Duygudurum / Nörobilişsel Bozukluk · ICD-11: 8A40 / 6E62',
    icdDsmFramingEn: 'DSM-5-TR: Mood / Neurocognitive Disorder Due to Multiple Sclerosis · ICD-11: 8A40 / 6E62',
    references: [
      'Minden SL et al. — AAN Evidence-Based Guideline: Assessment and management of psychiatric disorders in individuals with MS (Neurology)',
      'Nourbakhsh B et al. — Safety and efficacy of amantadine, modafinil, and methylphenidate for fatigue in MS (TRIUMPHANT-MS, Lancet Neurology)'
    ],
    crossLinks: [
      { labelTr: 'CADASIL Ayırıcı Tanısı', labelEn: 'CADASIL vs MS Differential', portal: 'neuropsychiatry', targetId: 'np-b6' },
      { labelTr: 'Reçeteleme Asistanı (QTc)', labelEn: 'Prescribing Assistant (QTc)', portal: 'prescribing_assistant' }
    ]
  },
  {
    id: 'np-f7',
    categoryId: 'F',
    code: 'F.07',
    trSlug: 'norosarkoidoz-ve-sss-vaskuliti',
    enSlug: 'neurosarcoidosis-and-cns-vasculitis',
    titleTr: 'Nörosarkoidoz ve Primer/Sekonder SSS Vaskülitleri',
    titleEn: 'Neurosarcoidosis & CNS Vasculitis Behavioral Syndromes',
    subtitleTr: 'Bazal leptomeningeal tutulum, hipotalamik/kraniyal sinir bulguları ve subakut ensefalopati',
    subtitleEn: 'Basilar leptomeningeal enhancement, hypothalamic/cranial neuropathies, and subacute encephalopathy',
    summaryTr:
      'Nörosarkoidoz (granülomatöz inflamasyon) ve santral sinir sistemi vaskülitleri (PACNS veya sistemik vaskülitler), bazal meninksler, hipotalamus-hipofiz aksı ve küçük-orta serebral damarları etkileyerek subakut kişilik değişimi, apati, psikoz, diabetes insipidus veya tekrarlayan çok odaklı inmelerle psikiyatrik taklitler oluşturabilir.',
    summaryEn:
      'Neurosarcoidosis and CNS vasculitis (primary angiitis of the CNS or systemic vasculitides) involve basilar leptomeninges, the hypothalamic-pituitary axis, and small-to-medium vessels, presenting with subacute apathy, psychosis, cognitive decline, hypothalamic endocrinopathies, or multifocal strokes.',
    neurobiologyTr:
      'Kazeifikasyon göstermeyen epitelioid granülomların bazal sistern ve kraniyal sinirlerde infiltrasyonu veya transmural lenfositik/granülomatöz damar duvarı inflamasyonunun yol açtığı çok odaklı iskemi.',
    neurobiologyEn:
      'Non-caseating granulomatous infiltration of basilar meninges and hypothalamic structures, or segmental transmural vessel-wall inflammation producing multifocal cortical/subcortical ischemia.',
    clinicalFeaturesTr: [
      'Nörosarkoidoz: Kraniyal nöropatiler (özellikle VII ve II), hipotalamik disfonksiyon (poliüri/polidipsi, uyku-iştah değişimi) ve subakut kişilik/duygudurum bozukluğu.',
      'SSS vasküliti: Kronik ilerleyici baş ağrısı, dalgalanan ensefalopati, yürütücü çöküş ve farklı yaşlarda tekrarlayan çok odaklı infarktlar.',
      'Sıklıkla sistemik inflamatuvar ipuçları (uveit, eritema nodozum, akciğer hiler adenopati, kilo kaybı).'
    ],
    clinicalFeaturesEn: [
      'Neurosarcoidosis: cranial neuropathies (CN VII, II, VIII), hypothalamic/pituitary deficits (diabetes insipidus, hyperprolactinemia), and subacute apathy or mood shifts.',
      'CNS vasculitis: subacute-chronic headache, encephalopathy, and multifocal ischemic/hemorrhagic strokes of varying ages.',
      'Concurrent systemic clues (anterior uveitis, hilar lymphadenopathy, constitutional symptoms) may be subtle.'
    ],
    differentialDiagnosisTr: [
      'Tüberküloz menenjiti, nörosifiliz veya mantar menenjiti (biyopsi/BOS enfeksiyon ekartasyonu mutlak şarttır!)',
      'Multipl skleroz, NMO spektrumu veya nöro-Behçet (parankimal beyin sapı tutulumuyla Türkiye’de kritik ayırıcı tanı!)',
      'İntravasküler lenfoma veya RCVS (geri döndürülebilir serebral vazokonstriksiyon sendromu)'
    ],
    differentialDiagnosisEn: [
      'CNS tuberculosis, neurosyphilis, or fungal meningitis (mandatory rule-out before immunosuppression)',
      'Neuro-Behcet disease, MS, or NMOSD',
      'CNS lymphoma or reversible cerebral vasoconstriction syndrome (RCVS)'
    ],
    workupAndBiomarkersTr: [
      'Kontrastlı beyin MRI (leptomeningeal/bazal sistern tutulumu veya çoklu vasküler infarktlar) + MRA/DSA veya damar duvarı MRI',
      'BOS analizi (lenfositik pleositoz, yüksek protein, düşük glukoz olabilir; kültür/PCR ile TB/enfeksiyon dışlanır), göğüs BT/FDG-PET (sarkoidoz biyopsi hedefi) ve gerektiğinde beyin/meninks biyopsisi'
    ],
    workupAndBiomarkersEn: [
      'Contrast-enhanced brain MRI (basilar leptomeningeal enhancement, hypothalamic thickening, or multifocal infarcts) plus vessel-wall MRI/angiography.',
      'CSF analysis (pleocytosis, elevated protein; rule out TB/fungi/syphilis), chest CT/PET for occult granulomas, and targeted tissue biopsy when indicated.'
    ],
    redFlagsTr: [
      'Açıklanamayan kraniyal sinir felci (ör. bilateral fasiyal paralizi) + psikiyatrik değişim + baş ağrısı acil kontrastlı MRI ve BOS incelemesi gerektirir.',
      'Tüberküloz ve fungal enfeksiyon dışlanmadan başlanan yoğun immünsüpresyon fatal yayılıma yol açabilir.'
    ],
    redFlagsEn: [
      'Cranial neuropathy (especially bilateral facial palsy or optic neuropathy) paired with behavioral change requires urgent contrast MRI and CSF.',
      'Never initiate high-dose immunosuppression before rigorously excluding TB, syphilis, and fungal meningoencephalitis.'
    ],
    managementHierarchyTr: [
      'Romatoloji/nöroloji yönetiminde yüksek doz kortikosteroidler ve steroid koruyucu immünsüpresyon (metotreksat, mikofenolat, infliksimab veya siklofosfamid).',
      'Steroidle indüklenen insomni, öfori/psikoz veya hipotalamik endokrinopati eşzamanlı yönetilir.'
    ],
    managementHierarchyEn: [
      'High-dose corticosteroids transitioning to steroid-sparing immunosuppression (methotrexate, mycophenolate, TNF-alpha inhibitors like infliximab, or cyclophosphamide) once infection is excluded.',
      'Monitor for steroid-induced mood/psychotic reactions and pituitary hormone deficiencies.'
    ],
    clinicalPearlsTr: [
      'Serum ACE düzeyi nörosarkoidozda düşük duyarlılık ve özgüllüğe sahiptir; tek başına güvenilmez, göğüs görüntüleme/biyopsi çok daha değerlidir.',
      'Nöro-Behçet hastalığı da beyin sapı/diencephalon tutulumuyla subakut davranışsal değişim ve baş ağrısı yapabildiğinden aft/üveit öyküsü mutlaka sorulmalıdır.'
    ],
    clinicalPearlsEn: [
      'Serum/CSF ACE levels lack diagnostic accuracy; contrast MRI and systemic PET-guided biopsy are far superior.',
      'In regions with Behcet prevalence, always ask about recurrent oral/genital ulcers and uveitis when basilar brainstem inflammation appears.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Nörosarkoidoz / SSS Vaskülitine Bağlı Nörobilişsel & Duygudurum Bozukluğu · ICD-11: 8E4Y / 8B22',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive/Mood Disorder Due to Neurosarcoidosis or CNS Vasculitis · ICD-11: 8E4Y / 8B22',
    references: [
      'Stern BJ et al. — Definition and consensus diagnostic criteria for neurosarcoidosis (JAMA Neurology)',
      'Salvarani C et al. — Primary central nervous system vasculitis: diagnosis and management (Lancet Neurology)'
    ],
    crossLinks: [
      { labelTr: 'BOS & Otoantikor Paneli', labelEn: 'CSF Interpretation', portal: 'neuropsychiatry', targetId: 'np-k4' },
      { labelTr: 'Nörosifiliz & HAND', labelEn: 'Neurosyphilis & HAND', portal: 'neuropsychiatry', targetId: 'np-f8' }
    ]
  },
  {
    id: 'np-f8',
    categoryId: 'F',
    code: 'F.08',
    trSlug: 'norosifiliz-ve-hiv-iliskili-norobilissel-bozukluk',
    enSlug: 'neurosyphilis-and-hiv-associated-neurocognitive-disorder',
    titleTr: 'Nörosifiliz ("Büyük Taklitçi") ve HIV İlişkili Nörobilişsel Bozukluk (HAND)',
    titleEn: 'Neurosyphilis & HIV-Associated Neurocognitive Disorder (HAND)',
    subtitleTr: 'Genel parezi, Argyll Robertson pupili, ART sonrası HAND ve CNS viral kaçış',
    subtitleEn: 'General paresis, Argyll Robertson pupils, ART-era HAND, and CSF viral escape',
    summaryTr:
      'Nörosifiliz (Treponema pallidum), geç parankimal evrede "genel parezi" tablosuyla mani, grandiyöz sanrılar, depresyon veya ilerleyici demansı taklit edebilen klasik ve tamamen antibiyotikle durdurulabilir "büyük taklitçi"dir. HIV ilişkili nörobilişsel bozukluk (HAND) ise günümüzde kombine antiretroviral tedavi (ART) sayesinde ağır HIV demansından ziyade hafif-orta subkortikal yürütücü yavaşlama ve depresyonla seyreder.',
    summaryEn:
      'Neurosyphilis ("the great imitator") can manifest in tertiary/parenchymal forms ("general paresis") as mania, grandiose delusions, personality change, or dementia—and remains curable with parenteral penicillin. Meanwhile, in the modern antiretroviral (ART) era, HIV-associated neurocognitive disorder (HAND) predominantly causes subcortical processing slowing and comorbid depression, alongside rare CSF viral escape.',
    neurobiologyTr:
      'Nörosifilizde kronik spiroketal meningoensefalit, kortikal atrofi ve perivasküler demiyelinizasyon/endarterit; HIV’de ise kan-beyin bariyerini geçen enfekte monositlerin yol açtığı kronik mikroglial aktivasyon ve nöronal hasar.',
    neurobiologyEn:
      'Spirochetal parenchymal meningoencephalitis and obliterative endarteritis in neurosyphilis; monocyte-trafficked persistent microglial activation, synaptodendritic injury, and low-level CNS HIV replication in HAND.',
    clinicalFeaturesTr: [
      'Nörosifiliz (genel parezi / tabes dorsalis): Kişilik bozulması, hesap/bellek kaybı, grandiyöz veya paranoid psikoz, dizartri, tremor ve Argyll Robertson pupili (akomodasyona yanıtlı, ışığa yanıtsız küçük düzensiz pupil).',
      'HAND spektrumu: Asemptomatik Nörobilişsel Bozukluk (ANI), Hafif Nörobilişsel Bozukluk (MND) ve HIV İlişkili Demans (HAD).',
      'Psikiyatri/ART kesişimi: Apati, işlemleme hızında yavaşlama, yürütücü güçlük ve yüksek depresyon prevalansı.'
    ],
    clinicalFeaturesEn: [
      'General paresis (neurosyphilis): insidious personality erosion, labile mania/psychosis, memory loss, dysarthria, and Argyll Robertson pupils (accommodate yet fail to react to light).',
      'HAND spectrum: Asymptomatic Neurocognitive Impairment (ANI), Mild Neurocognitive Disorder (MND), and HIV-Associated Dementia (HAD).',
      'Subcortical psychomotor slowing, retrieval inefficiency, and elevated depression rates.'
    ],
    differentialDiagnosisTr: [
      'HIV hastasında bilişsel gerilemede fırsatçı SSS enfeksiyonları (toksoplazmoz, PML, kriptokok, CMV) ve SSS lenfoması mutlak dışlanmalıdır.',
      'Hepatit C, madde kullanımı, vasküler hastalık ve yaşlanmaya bağlı komorbid demans.',
      'Efavirenz gibi ART ilaçlarının doğrudan nöropsikiyatrik yan etkileri (kabus, depresyon, sersemlik).'
    ],
    differentialDiagnosisEn: [
      'Opportunistic CNS infections (toxoplasmosis, cryptococcal meningitis, PML) or CNS lymphoma when CD4 counts are low',
      'Comorbid cerebrovascular disease, HCV, or substance-related cognitive decline',
      'ART neurotoxicity (e.g., efavirenz nightmares, mood worsening, dizziness) or DOLUTEGRAVIR-associated insomnia/mood shifts in susceptible individuals'
    ],
    workupAndBiomarkersTr: [
      'Nörosifiliz: Serum treponemal (TPPA/FTA-ABS/EIA) + nontreponemal (RPR/VDRL) tarama; pozitifse veya şüphe yüksekse BOS incelemesi (BOS VDRL yüksek özgüllük, BOS FTA-ABS yüksek duyarlılık, BOS lökosit/protein).',
      'HIV: CD4 sayısı, plazma HIV RNA, kontrastlı beyin MRI ve nörolojik progresyon varsa BOS HIV RNA (BOS viral kaçışı / CSF escape kontrolü) + nörosifiliz ekartasyonu.'
    ],
    workupAndBiomarkersEn: [
      'Neurosyphilis: serum treponemal + nontreponemal tests; if positive or strongly suspected, CSF WBC/protein and CSF VDRL (high specificity) / CSF FTA-ABS (high sensitivity).',
      'HAND: current CD4 and plasma viral load, brain MRI to exclude mass lesions/PML, screen coexisting syphilis, and assess CSF HIV RNA if cognitive decline occurs despite plasma suppression ("CSF escape").'
    ],
    redFlagsTr: [
      'Atipik geç başlangıçlı mani/psikoz veya hızlı demans ayırıcı tanısında sifiliz ve HIV serolojisini atlamak tedavi edilebilir hastalığın kaçırılmasına yol açar.',
      'Ritonavir/kobisisitat gibi güçlü CYP3A4 inhibitörü ART güçlendiricileriyle ketiapin, pimozid, lurasidon, midazolam veya trazodon birlikte verildiğinde ölümcül toksisite riski oluşur!'
    ],
    redFlagsEn: [
      'CRITICAL INTERACTION: Ritonavir/cobicistat (potent CYP3A4 inhibitors) dramatically elevate quetiapine, lurasidone, oral midazolam, and trazodone—avoid contraindicated combinations.',
      'Rapid cognitive worsening in an HIV-positive patient despite suppressed blood viral load warrants CSF viral-escape and opportunistic evaluation.'
    ],
    managementHierarchyTr: [
      'Nörosifiliz: 10–14 gün yüksek doz IV kristalize penisilin G (enfeksiyon hastalıklarıyla; alerjide desensitizasyon) + geçici antipsikotik desteği.',
      'HAND: Tam viral baskılanma ve yüksek CNS penetrasyonlu ART optimizasyonu + depresyon ve kardiyovasküler risk tedavisi.',
      'Psikotrop seçerken ART etkileşimleri (özellikle CYP3A4/UGT — ör. sertralin/essitalopram veya olanzapin nispeten daha öngörülebilir etkileşime sahiptir) mutlaka kontrol edilir.'
    ],
    managementHierarchyEn: [
      'Neurosyphilis: 10–14 days of intravenous aqueous penicillin G (desensitize if penicillin-allergic) plus symptomatic psychiatric stabilization.',
      'HAND: Optimize ART adherence and CNS viral suppression alongside depression and vascular-risk care.',
      'Always verify ART–psychotropic drug interactions before prescribing antidepressants, antipsychotics, or benzodiazepines.'
    ],
    clinicalPearlsTr: [
      'Nörosifilizde yalnızca RPR bakmak geç/tersiyer evrede %25–30 yalancı negatiflik verebilir; şüphe varsa treponemal test (TPPA/FTA-ABS) ve HIV testi birlikte istenmelidir.',
      'Penisilin tedavisi başlangıcında Jarisch-Herxheimer reaksiyonu geçici ateş ve ajitasyon yapabilir.'
    ],
    clinicalPearlsEn: [
      'Nontreponemal RPR alone can be false-negative in late tertiary neurosyphilis—order treponemal testing (FTA-ABS/TPPA) whenever suspicion exists.',
      'Always screen HIV and syphilis together in unexplained neuropsychiatric syndromes.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Nörosifiliz / HIV Enfeksiyonuna Bağlı Nörobilişsel Bozukluk · ICD-11: 1A60 / 6D85.7',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive Disorder Due to Neurosyphilis or HIV Infection · ICD-11: 1A60 / 6D85.7',
    references: [
      'CDC Sexually Transmitted Infections Treatment Guidelines — Neurosyphilis',
      'Antinori A et al. — Updated research nosology for HIV-associated neurocognitive disorders (Frascati Criteria, Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Reçeteleme Asistanı (CYP450)', labelEn: 'Prescribing Assistant (CYP)', portal: 'prescribing_assistant' },
      { labelTr: 'BOS Paneli Yorumlama', labelEn: 'CSF Biomarker Interpretation', portal: 'neuropsychiatry', targetId: 'np-k4' }
    ]
  }
];
