import type { NeuropsychTopic } from './types';

export const NEUROPSYCH_TOPICS_K_TO_L: NeuropsychTopic[] = [
  // =========================================================================
  // CATEGORY K — Neurodiagnostic & Biomarker Interpretation (8 topics)
  // =========================================================================
  {
    id: 'np-k1',
    categoryId: 'K',
    code: 'K.01',
    trSlug: 'rutin-ve-uyku-yoksunluklu-eeg-tuzaklari',
    enSlug: 'eeg-indications-and-incidental-variant-pitfalls',
    titleTr: 'Rutin ve Uyku Yoksunluklu EEG: Psikiyatrik Endikasyonlar ve Normal Varyant Tuzakları',
    titleEn: 'Routine & Sleep-Deprived EEG: Psychiatric Indications & Normal Variant Pitfalls',
    subtitleTr: 'Ne zaman EEG istenir? Aşırı yorumlanan normal varyantlar, antipsikotik yavaşlama ve vEEG değeri',
    subtitleEn: 'When to order EEG, overread benign variants, drug-induced slowing, and video-EEG telemetry',
    summaryTr:
      'Psikiyatri pratiğinde elektroensefalografi (EEG), özellikle yeni başlangıçlı açıklanamayan psikozda ensefalopati/nonkonvülzif nöbet dışlaması, epizodik davranış bozuklukları ve açıklanamayan konfüzyon durumlarında vazgeçilmezdir. Ancak tek bir normal rutin EEG epilepsiyi dışlamadığı gibi, benign normal varyantların ("14-ve-6 pozitif dikenler", "küçük keskin dikenler/BETS", "psikomotor varyant") epileptiform sanılması hastalara yıllarca gereksiz epilepsi tanısı ve antikonvülzan yazılmasına yol açar.',
    summaryEn:
      'Electroencephalography (EEG) is indispensable in psychiatry when evaluating acute confusion, episodic behavioral paroxysms, catatonia, or atypical first-episode psychosis for nonconvulsive seizures or encephalopathy. Equally critical is avoiding misinterpretation: a single routine scalp EEG cannot rule out epilepsy, while overreading benign variants (such as wicket spikes, 14-and-6 Hz positive bursts, or small sharp spikes) frequently causes years of inappropriate antiseizure treatment.',
    neurobiologyTr:
      'Yüzey EEG esasen piramidal nöronların apikal dendritlerindeki senkronize postsinaptik potansiyelleri yansıtır; derin meziyal temporal veya orbitofrontal deşarjlar skalptan normal görünebilir.',
    neurobiologyEn:
      'Scalp EEG records summated cortical postsynaptic potentials from synchronized pyramidal dendrites; deep mesial temporal or orbitofrontal epileptic discharges can occur without surface scalp correlates.',
    clinicalFeaturesTr: [
      'Yüksek verimli EEG endikasyonları: Dalgalanan bilinç veya açıklanamayan katatoni, stereotipik kısa davranış nöbetleri, fokal nörolojik bulgu eşlikli psikoz, akut klozapin/lityum ensefalopatisi şüphesi.',
      'Benign varyant tuzakları: Wicket dikenleri, RMTD (ritmik midtemporal teta), 6 Hz fantom spike-wave ve BSSS ("benign sporadic sleep spikes") epileptojenik değildir.',
      'İlaç etkileri: Klozapin, lityum ve trisiklik antidepresanlar epilepsiden bağımsız diffüz zemin yavaşlaması veya paroksismal teta/keskin dalgalar oluşturabilir.'
    ],
    clinicalFeaturesEn: [
      'High-yield indications: fluctuating sensorium or refractory catatonia, brief stereotyped behavioral spells, psychosis with focal signs, and suspected clozapine/lithium encephalopathy.',
      'Overread benign variants: wicket spikes, rhythmic midtemporal theta of drowsiness (RMTD), 6 Hz phantom spike-wave, and benign sporadic sleep spikes (BSSS) do not signify epilepsy.',
      'Psychotropic effects: clozapine and lithium frequently induce generalized background slowing or paroxysmal sharp theta that must be interpreted alongside clinical semiology.'
    ],
    differentialDiagnosisTr: [
      'Nonkonvülzif status epileptikus (ritmik evrimleşen deşarjlar ve klinik fluktuasyon)',
      'Anti-NMDAR ensefaliti ("extreme delta brush" paterni %30 civarında görülür)',
      'Fonksiyonel nöbetler (olay anında video-EEG’de iktal elektrografik değişim yokluğu ve korunmuş alfa zemin ritmi)'
    ],
    differentialDiagnosisEn: [
      'Nonconvulsive status epilepticus (evolving rhythmic discharges with altered responsiveness)',
      'Anti-NMDAR encephalitis (extreme delta brush pattern in a subset of severe cases)',
      'Functional/dissociative seizures (preserved posterior alpha rhythm during apparent unresponsiveness on video-EEG)'
    ],
    workupAndBiomarkersTr: [
      'Tek rutin uyku/uyanıklık EEG negatifse ve paroksismal klinik şüphe güçlü ise uyku yoksunluklu EEG veya altın standart uzun süreli video-EEG (vEEG) monitörizasyonu planlanmalıdır.',
      'Rutin EEG’de "nonspesifik hafif jeneralize yavaşlama" bulgusu tek başına epilepsi veya primer psikiyatrik tanı koydurmaz; metabolik ve ilaç düzeyi taramasıyla birlikte okunur.'
    ],
    workupAndBiomarkersEn: [
      'Escalate from negative routine EEG to sleep-deprived EEG or inpatient video-EEG telemetry when paroxysmal clinical suspicion remains high.',
      'Interpret "mild nonspecific slowing" strictly alongside metabolic labs, anticholinergic/sedative load, and toxicology rather than as standalone neuropathology.'
    ],
    redFlagsTr: [
      'Yalnızca rutin EEG’de izole "keskin dalga" raporuna dayanarak klinik nöbet öyküsü olmayan hastaya epilepsi tanısı koymak ciddi bir hatadır.',
      'Akut bilinç bulanıklığı + ateş/otonom instabilite eşlik eden ritmik paternlerde acil nöroloji konsültasyonu ve LP/görüntüleme geciktirilmemelidir.'
    ],
    redFlagsEn: [
      'Never diagnose epilepsy solely from ambiguous interictal sharp transients without matching clinical seizure semiology.',
      'Triphasic waves or periodic lateralized discharges (LPDs) with acute delirium demand immediate structural imaging and metabolic/infectious workup.'
    ],
    managementHierarchyTr: [
      '1. EEG istemeden önce net klinik soruyu tanımla: "Epileptik atak mı, ensefalopati mi, yoksa ikisi de mi dışlanıyor?"',
      '2. Şüpheli olgularda ham traseyi nörofizyoloji uzmanı ile klinik korelasyon içinde tartış; tek başına otomatik bilgisayar raporuna güvenme.',
      '3. Gerçek epileptik atak veya NCSE saptanırsa nöroloji ile antiepileptik başlanmalı; benign varyant ise gereksiz ASM güvenli biçimde sonlandırılmalıdır.'
    ],
    managementHierarchyEn: [
      '1. Formulate a targeted diagnostic question prior to ordering EEG rather than routine unfocused screening.',
      '2. Correlate video-captured behavioral events with raw electrographic evolution; never treat automated software summaries.',
      '3. Collaborate with neurology to taper unjustified ASMs when video-EEG confirms benign variants or functional events.'
    ],
    clinicalPearlsTr: [
      'Rutin 20 dakikalık tek bir EEG’nin epilepsi saptama duyarlılığı sınırlıdır (~%30–50); uyku kaydı veya tekrarlı çekim duyarlılığı belirgin artırır.',
      'Klozapin başlanan hastalarda bazal EEG’de diffüz yavaşlama beklenebilir; ancak myoklonus veya nöbet gelişmedikçe tek başına yavaşlama ilacı kesme endikasyonu değildir.'
    ],
    clinicalPearlsEn: [
      'A single 20-minute routine EEG misses roughly half of patients with epilepsy; capture of drowsiness and sleep substantially boosts yield.',
      'Clozapine-associated background slowing without clinical seizures or myoclonus is a pharmacodynamic effect, not an automatic stop criterion.'
    ],
    icdDsmFramingTr: 'Nörofizyolojik Tanı Rehberi · ILAE / ACNS Standart Terminoloji İlkeleri',
    icdDsmFramingEn: 'Neurophysiologic Diagnostic Framing · ILAE / ACNS Standardized Critical Care EEG Terminology',
    references: [
      'Tatum WO et al. — Normal EEG variants and benign patterns frequently misinterpreted as epileptiform',
      'Hirsch LJ et al. — American Clinical Neurophysiology Society Standardized Critical Care EEG Terminology'
    ],
    crossLinks: [
      { labelTr: 'Nonkonvülzif Status (NCSE)', labelEn: 'Nonconvulsive Status Epilepticus', portal: 'neuropsychiatry', targetId: 'np-d4' },
      { labelTr: 'Fonksiyonel Nöbetler (PNES)', labelEn: 'Functional Seizures (PNES)', portal: 'neuropsychiatry', targetId: 'np-g4' }
    ]
  },
  {
    id: 'np-k2',
    categoryId: 'K',
    code: 'K.02',
    trSlug: 'yapisal-mri-atrofi-ve-beyaz-madde-paternleri',
    enSlug: 'structural-mri-atrophy-and-white-matter-patterns',
    titleTr: 'Yapısal Beyin MRI: Lobar Atrofi Paternleri, MTA Skoru ve Beyaz Madde Yükü',
    titleEn: 'Structural Brain MRI: Lobar Atrophy Signatures, MTA & White Matter Hyperintensities',
    subtitleTr: 'T1 koronal hipokampus, FLAIR küçük damar hastalığı (Fazekas) ve psikiyatride klinik korelasyon',
    subtitleEn: 'Coronal T1 medial temporal atrophy, FLAIR Fazekas grading, and incidental lesion counseling',
    summaryTr:
      'Yapısal beyin manyetik rezonans görüntüleme (MRI), psikiyatride yalnızca tümör/kanama gibi kitleleri dışlamak için değil; demans sendromlarında bölgesel atrofi imzalarını (Alzheimer’da meziyal temporal/pariyetal atrofi, bvFTD’de asimetrik frontotemporal atrofi, DLB’de görece korunmuş hipokampus) ve vasküler beyaz madde yükünü değerlendirmek için kritik öneme sahiptir. Bununla birlikte hafif küçük damar hiperintensiteleri veya rastlantısal araknoid kistler klinik tablodan bağımsız "nedensel" ilan edilmemelidir.',
    summaryEn:
      'Structural brain MRI extends far beyond excluding mass lesions or subdural hematomas: T1-weighted coronal sequences reveal regional atrophy signatures (medial temporal/precuneus atrophy in Alzheimer disease, asymmetric frontotemporal atrophy in bvFTD, relative hippocampal sparing in DLB), while FLAIR quantifies vascular white-matter burden. Equally vital is avoiding overattribution of mild age-related leukoaraiosis or incidental arachnoid cysts as the primary cause of psychiatric symptoms.',
    neurobiologyTr:
      'Nörodejeneratif proteinopatiler belirli büyük ölçekli beyin ağlarını seçici olarak hedefleyerek öngörülebilir anatomik atrofi paternleri üretir; arteriyoloskleroz ise periventriküler ve derin beyaz madde FLAIR hiperintensiteleri olarak izlenir.',
    neurobiologyEn:
      'Neurodegenerative proteinopathies selectively target vulnerable large-scale networks to produce characteristic atrophy signatures, whereas cerebral arteriolosclerosis manifests on FLAIR as deep and periventricular white-matter hyperintensities.',
    clinicalFeaturesTr: [
      'Alzheimer paterni: Koronal T1’de belirgin meziyal temporal/hipokampal atrofi (yüksek Scheltens MTA skoru) ve posterior singulat/preküneus hacim kaybı.',
      'bvFTD paterni: Asimetrik frontal ve/veya anterior temporal lob atrofisi ("knife-edge" giruslar) ve ventriküler ön boynuz genişlemesi.',
      'Küçük damar hastalığı (Fazekas 0–3): İleri yaşta hafif noktasal derin beyaz madde odakları (Fazekas 1) sıktır; ancak konflüan lezyonlar (Fazekas 3) vasküler apati ve yürütücü yavaşlama ile güçlü ilişkilidir.',
      'Rastlantısal bulgular (incidentalomas): Küçük gelişimsel venöz anomaliler, küçük pineal/araknoid kistler veya tek tük nonspesifik FLAIR odakları çoğunlukla asemptomatiktir.'
    ],
    clinicalFeaturesEn: [
      'Alzheimer signature: disproportionate bilateral medial temporal/hippocampal atrophy on coronal T1 plus precuneus/posterior parietal thinning.',
      'bvFTD signature: asymmetric prefrontal and anterior temporal atrophy; semantic PPA shows marked left anterior temporal pole predominance.',
      'Small-vessel disease (Fazekas 0–3): mild punctate foci (Fazekas 1) are ubiquitous in aging, whereas confluent periventricular/deep lesions (Fazekas 3) associate with vascular executive dysfunction and apathy.',
      'Incidental findings: small pineal/arachnoid cysts and developmental venous anomalies require calm reassurance rather than misattribution.'
    ],
    differentialDiagnosisTr: [
      'Normal yaşlanma ile erken evre nörodejenerasyon ayrımı (yaşa göre düzeltilmiş MTA ve GCA normları)',
      'Demiyelinizan plaklar (MS: korpus kallozum alt yüzü "Dawson parmakları", ovoid periventriküler lezyonlar) vs iskemik WMH',
      'İntrakraniyal hipotansiyon/hidrosefali veya kronik alkol kullanımına bağlı diffüz kortikal/serebellar atrofi'
    ],
    differentialDiagnosisEn: [
      'Normal aging vs early neurodegeneration (age-adjusted MTA cutoffs)',
      'Demyelinating plaques (MS ovoid periventricular / callososeptal lesions) vs ischemic WMH',
      'Subdural collections, chronic alcohol-related cerebellar atrophy, or NPH ventriculomegaly'
    ],
    workupAndBiomarkersTr: [
      'Bilişsel/nöropsikiyatrik değerlendirme için 3D T1 (koronal rekonstrüksiyonlu), aksiyel FLAIR, T2 ve mikrokanamalar için SWI/T2* GRE sekansları tercih edilmelidir.',
      'Kortikal yüzeyel siderozis veya çoklu lober mikrokanamalar (SWI) serebral amiloid anjiyopati (CAA) açısından kritiktir (anti-amiloid tedavi kontrendikasyonu!).'
    ],
    workupAndBiomarkersEn: [
      'Standard neuropsychiatric dementia MRI protocol: 3D T1 (with coronal hippocampal angulation), axial FLAIR, T2, DWI, and SWI/T2* GRE.',
      'SWI/T2* GRE identifies lobar cerebral microbleeds and superficial siderosis indicative of cerebral amyloid angiopathy (CAA).'
    ],
    redFlagsTr: [
      'Yalnızca beyin BT veya T1-koronal kesitsiz raporlanan "normal MR" erken Alzheimer veya FTD atrofisini kolaylıkla atlayabilir.',
      'Büyük kavum septum pellucidum/araknoid kiste bağlı olmayan, orta hat kayması veya hidrosefali yaratan kitlelerde acil beyin cerrahisi görüşü şarttır.'
    ],
    redFlagsEn: [
      'A non-contrast CT or an axial-only MRI without coronal T1 sequences easily misses early hippocampal or anterior temporal atrophy.',
      'Mass effect, midline shift, or acute DWI restriction mandates emergency neurological/neurosurgical escalation.'
    ],
    managementHierarchyTr: [
      '1. Klinik soruya uygun MR protokolü iste (demans şüphesinde koronal hipokampal T1 + FLAIR + SWI; akut psikoz/ensefalit şüphesinde kontrastlı + DWI + FLAIR).',
      '2. Radyolog raporunu yalnızca "normal/atrofi var" diye okumak yerine yaşa göre atrofi dağılımını bizzat klinik fenotiple karşılaştır.',
      '3. Rastlantısal önemsiz bulgularda hastayı gereksiz sağlık anksiyetesinden koruyan açık ve bilimsel bilgilendirme yap.'
    ],
    managementHierarchyEn: [
      '1. Request targeted MRI sequences (coronal T1 + FLAIR + SWI for cognitive decline; contrast + DWI + FLAIR for suspected encephalitis/acute focal syndromes).',
      '2. Interpret atrophy ratings relative to patient age and clinical syndrome rather than reading automated radiology descriptors in isolation.',
      '3. Counsel patients transparently on benign incidental findings to prevent iatrogenic somatic hypervigilance.'
    ],
    clinicalPearlsTr: [
      'Erken bvFTD hastalarının yaklaşık üçte birinde ilk yapısal MRI görsel olarak normal okunabilir; güçlü klinik şüphede FDG-PET ve longitudinal takip esastır.',
      'SWI sekansı olmadan çekilen MR, anti-amiloid immünoterapi uygunluğunu veya CAA kanama riskini değerlendirmede yetersizdir.'
    ],
    clinicalPearlsEn: [
      'Early bvFTD can present with a visually unremarkable structural MRI in roughly one-third of cases—normal MRI does not exclude FTD.',
      'Without SWI or T2* GRE sequences, subtle cerebral microbleeds from amyloid angiopathy or hypertensive vasculopathy remain invisible.'
    ],
    icdDsmFramingTr: 'Nörogörüntüleme Yorumlama Çerçevesi · Scheltens MTA / Fazekas Ölçek İlkeleri',
    icdDsmFramingEn: 'Neuroimaging Interpretation Standards · Scheltens MTA & Fazekas Visual Rating Frameworks',
    references: [
      'Harper L et al. — Practical use of structural MRI visual rating scales in dementia differential diagnosis',
      'Wardlaw JM et al. — STRIVE-2 neuroimaging standards for research into small vessel disease'
    ],
    crossLinks: [
      { labelTr: 'bvFTD & FTD Spektrumu', labelEn: 'bvFTD & FTD Spectrum', portal: 'neuropsychiatry', targetId: 'np-a2' },
      { labelTr: 'Vasküler Depresyon & WMH', labelEn: 'Vascular Depression & WMH', portal: 'neuropsychiatry', targetId: 'np-b2' }
    ]
  },
  {
    id: 'np-k3',
    categoryId: 'K',
    code: 'K.03',
    trSlug: 'fdg-amiloid-ve-tau-pet-biyobelirtecleri',
    enSlug: 'fdg-amyloid-and-tau-pet-biomarkers',
    titleTr: 'FDG-PET, Amiloid-PET ve Tau-PET: Moleküler Biyobelirteçlerin Klinik Sınırları',
    titleEn: 'FDG-PET, Amyloid-PET & Tau-PET: Biomarker Signatures & Clinical Boundaries',
    subtitleTr: 'Hipometabolizma paternleri, amiloid pozitifliğinin asemptomatik yaşlıdaki anlamı ve uygun kullanım ölçütleri',
    subtitleEn: 'Regional hypometabolism signatures, asymptomatic amyloid positivity, and Appropriate Use Criteria',
    summaryTr:
      'Pozitron emisyon tomografisi (PET), yapısal atrofinin henüz belirginleşmediği erken nörodejeneratif hastalıklarda sinaptik işlev kaybını (18F-FDG PET) ve patolojik protein birikimini (amiloid-PET ve tau-PET) gösterebilir. Ancak amiloid-PET pozitifliği tek başına hastadaki belirtilerin "nedeninin" kesin olarak Alzheimer olduğunu kanıtlamaz; çünkü bilişsel olarak normal ileri yaş bireylerin %20–30’unda da amiloid plaklar saptanabilir ve eşlik eden başka bir psikiyatrik veya vasküler patoloji tabloyu açıklıyor olabilir.',
    summaryEn:
      'Positron emission tomography (PET) captures synaptic dysfunction via 18F-FDG hypometabolism and specific Alzheimer proteinopathies via amyloid- and tau-PET ligands. Clinicians must distinguish neuropathology from clinical causality: amyloid-PET positivity occurs in 20–30% of cognitively unimpaired older adults and in comorbid Lewy body or vascular dementia, meaning positive amyloid alone never proves that psychiatric or cognitive symptoms are driven solely by Alzheimer pathology.',
    neurobiologyTr:
      'FDG-PET bölgesel glukoz kullanımını (nöronal/sinaptik aktiviteyi) yansıtırken; florbetapir/flutemetamol/florbetaben fibriler beta-amiloid plaklarına, flortaucipir ise eşleşmiş helikal filament tau agregatlarına bağlanır.',
    neurobiologyEn:
      '18F-FDG quantifies regional synaptic glucose metabolism, whereas amyloid tracers bind fibrillar Aβ plaques and tau-PET tracers bind paired helical filament neurofibrillary tangles.',
    clinicalFeaturesTr: [
      'FDG-PET bölgesel paternleri: Alzheimer’da bilateral temporopariyetal + posterior singulat/preküneus hipometabolizması; bvFTD’de frontal + anterior temporal hipometabolizma; DLB’de oksipital hipometabolizma ve korunmuş posterior singulat ("cingulate island sign").',
      'Amiloid-PET yorumu: Negatif tarama mevcut bilişsel bozukluğun Alzheimer patolojisine bağlı olma olasılığını kuvvetle dışlar (yüksek negatif prediktif değer); pozitif tarama ise klinik fenotip ile bütünleştirilmelidir.',
      'Tau-PET değeri: Kortikal tau yayılımı nöronal kayıp ve mevcut bilişsel bozukluk şiddeti ile amiloidden çok daha sıkı korelasyon gösterir.'
    ],
    clinicalFeaturesEn: [
      'FDG-PET regional patterns: temporoparietal and posterior cingulate/precuneus hypometabolism in AD; frontotemporal in bvFTD; occipital hypometabolism with preserved posterior cingulate ("cingulate island sign") in DLB.',
      'Amyloid-PET utility: a negative scan powerfully argues against AD as the cause of cognitive impairment; a positive scan requires careful clinical correlation.',
      'Tau-PET correlates far more tightly with anatomical neurodegeneration and current symptom severity than fibrillar amyloid burden alone.'
    ],
    differentialDiagnosisTr: [
      'Geç başlangıçlı primer psikiyatrik bozukluk (amiloid negatif FDG-normal tablo) vs erken bvFTD (FDG frontal hipometabolizma)',
      'DLB vs AD (DLB’de sıklıkla eş zamanlı amiloid pozitifliği görülebilir; oksipital FDG / DaTscan ayrımı sağlar)',
      'Şiddetli depresyonun oluşturabileceği hafif prefrontolimbik fonksiyonel FDG değişiklikleri (geri döndürülebilir!)'
    ],
    differentialDiagnosisEn: [
      'Late-onset primary psychiatric illness vs early bvFTD (FDG-PET excels when structural MRI appears normal)',
      'Concomitant AD + Lewy body pathology vs pure AD',
      'Reversible hypometabolism during severe major depressive episodes mimicking early neurodegeneration'
    ],
    workupAndBiomarkersTr: [
      'Uygun Kullanım Ölçütleri (AUC): Atipik/erken başlangıçlı demans, belirsiz MCI/demans etiyolojisi veya bvFTD–primer psikiyatri ayrımı başlıca endikasyonlardır.',
      'Kognitif yakınması olmayan sağlıklı bireylerde tarama amaçlı amiloid/tau-PET önerilmez.'
    ],
    workupAndBiomarkersEn: [
      'Apply Appropriate Use Criteria: reserve PET biomarkers for atypical/early-onset presentations, uncertain AD vs FTD differentiation, or disease-modifying therapy eligibility.',
      'Do not order amyloid- or tau-PET for asymptomatic screening or subjective complaints with normal objective testing and low pretest probability.'
    ],
    redFlagsTr: [
      'Ağır major depresyon veya kronik uyku yoksunluğu/ilaç sedasyonu altında çekilen FDG-PET’te görülen hafif frontal azalmayı kesin demans ilan etmek yanlış tanıya yol açar.',
      'Amiloid pozitiflik sonucunu genetik determinizm veya mutlak hızlı yıkım hükmü gibi hastaya iletmek psikolojik zarar doğurur.'
    ],
    redFlagsEn: [
      'Active sedatives, uncontrolled hyperglycemia (>160–200 mg/dL), or acute severe depression can distort FDG-PET uptake patterns.',
      'Never present an elevated amyloid PET result without explaining co-pathology and probabilistic clinical interpretation.'
    ],
    managementHierarchyTr: [
      '1. Önce standart nöropsikolojik profil, kan/metabolik tarama ve yüksek kaliteli yapısal MRI’yi tamamla.',
      '2. Klinik tanı hâlâ belirsizse: bvFTD–AD veya psikiyatri–FTD ayrımı için FDG-PET; Alzheimer patolojisini doğrulamak/dışlamak için amiloid-PET veya BOS/plazma biyobelirteçlerini seç.',
      '3. Sonucu hasta ve aileye multidisipliner bellek/nöropsikiyatri ekibi çerçevesinde açıkla.'
    ],
    managementHierarchyEn: [
      '1. Complete cognitive profiling, reversible metabolic labs, and structural MRI prior to functional/molecular PET.',
      '2. Select FDG-PET for AD vs bvFTD/DLB metabolic differentiation, or amyloid confirmation via PET/CSF/validated blood assays when management depends on etiology.',
      '3. Disclose biomarker results using structured counseling addressing prognostic uncertainty and non-AD co-pathologies.'
    ],
    clinicalPearlsTr: [
      'FDG-PET’te "cingulate island sign" (oksipital korteks hipometabolikken posterior singulat metabolizmasının görece korunması) Lewy cisimcikli demans lehine yüksek özgüllüğe sahiptir.',
      'Ağır hiperglisemi tüm kortekste FDG tutulumunu bozarak "Alzheimer benzeri" sahte pariyetotemporal hipometabolizma taklidi yaratabilir.'
    ],
    clinicalPearlsEn: [
      'The FDG-PET "cingulate island sign" helps distinguish DLB from pure Alzheimer disease even when both share amyloid positivity.',
      'Uncontrolled serum glucose during 18F-FDG administration degrades regional contrast and can mimic parietotemporal hypometabolism.'
    ],
    icdDsmFramingTr: 'Moleküler Nörogörüntüleme & NIA-AA Biyolojik Evreleme Çerçevesi',
    icdDsmFramingEn: 'Molecular Neuroimaging & Revised Alzheimer Association Criteria Framing',
    references: [
      'Jack CR Jr et al. — Revised criteria for diagnosis and staging of Alzheimer disease (Alzheimer Association Workgroup)',
      'Rabinovici GD et al. — Association of amyloid PET with clinical management and diagnosis in MCI and dementia (IDEAS study framework)'
    ],
    crossLinks: [
      { labelTr: 'bvFTD vs Psikiyatri', labelEn: 'bvFTD vs Psychiatric Mimics', portal: 'neuropsychiatry', targetId: 'np-a2' },
      { labelTr: 'Alzheimer Psikiyatrisi', labelEn: 'Neuropsychiatry of Alzheimer Disease', portal: 'neuropsychiatry', targetId: 'np-a1' }
    ]
  },
  {
    id: 'np-k4',
    categoryId: 'K',
    code: 'K.04',
    trSlug: 'lomber-ponksiyon-bos-ve-otoantikor-panelleri',
    enSlug: 'csf-panels-and-autoimmune-antibody-cautions',
    titleTr: 'Lomber Ponksiyon, BOS Panelleri ve Otoimmün Antikor Yorumlama Tuzakları',
    titleEn: 'Lumbar Puncture, CSF Profiles & Autoimmune Antibody Testing Pitfalls',
    subtitleTr: 'Psikozda BOS endikasyonları, serum vs BOS duyarlılık farkı ve yanlış pozitif antikor tuzakları',
    subtitleEn: 'LP indications in acute psychiatry, paired serum-CSF sensitivity, and false-positive pitfalls',
    summaryTr:
      'Atipik, akut/subakut seyirli psikoz, açıklanamayan katatoni, nöbet veya otonom dengesizlikle başvuran hastalarda lomber ponksiyon (LP) ile beyin-omurilik sıvısı (BOS) incelemesi hayat kurtarıcı bir ayrım sağlar. Ancak rastgele seçilmiş kronik şizofreni hastalarında geniş ticari "serum otoantikor panelleri" istemek düşük pre-test olasılık nedeniyle yanlış pozitif sonuçlara (özellikle izole düşük titre serum antikorları veya TPO antikorları) ve gereksiz immünsüpresyona yol açabilir.',
    summaryEn:
      'Lumbar puncture and paired serum-CSF testing are essential in subacute psychosis, refractory catatonia, new seizures, or unexplained autonomic/cognitive deterioration. Conversely, indiscriminate broad serum autoantibody screening in chronic stable primary psychiatric cohorts yields low-titer false positives (e.g., nonspecific serum VGKC-complex or isolated anti-TPO antibodies), risking misdiagnosis and harmful empiric immunosuppression.',
    neurobiologyTr:
      'İntratekal antikor üretimi, kan-beyin bariyeri yıkımı ve lenfositik pleositoz santral sinir sistemi otoimmünitesinin doğrudan intratekal kanıtlarını oluşturur; periferik IgM/IgA veya düşük titre IgG antikorları her zaman SSS’ye geçmez.',
    neurobiologyEn:
      'Intrathecal IgG synthesis, oligoclonal bands, and CSF lymphocytic pleocytosis reflect genuine CNS inflammation, whereas isolated low-titer peripheral serum antibodies may fail to cross the blood-brain barrier.',
    clinicalFeaturesTr: [
      'BOS ve Serum duyarlılık farkı: Anti-NMDAR ensefalitinde BOS testi serumdan belirgin derecede daha duyarlıdır (%100’e yakın vs ~%85); buna karşılık LGI1 ensefalitinde serum bazen BOS’tan daha duyarlı olabilir — bu nedenle EŞ ZAMANLI BOS + serum çifti altın standarttır.',
      'Temel BOS bulguları: Açılış basıncı, hücre sayımı (>5 lökosit/mm³ pleositoz), protein, glukoz/serum glukoz oranı, oligoklonal bantlar (OCB) ve IgG indeksi.',
      'Yanlış pozitif tuzaklar: Nonspesifik yüksek anti-TPO (sağlıklı popülasyonun %10–15’inde pozitif!), hücre-bazlı analiz (CBA) yerine yalnızca ELISA/Western blot ile bakılan yüzey antikorları ve izole düşük titre VGKC kompleks pozitifliği (LGI1/CASPR2 negatifken klinik önemsizdir!).'
    ],
    clinicalFeaturesEn: [
      'Paired sampling matters: CSF is more sensitive than serum for anti-NMDAR antibodies, whereas serum can be more sensitive for LGI1; therefore send paired CSF and serum using cell-based assays (CBA).',
      'Core inflammatory markers: CSF pleocytosis (>5 WBC/mm³), elevated protein, unmatched CSF oligoclonal bands, and elevated IgG index support active CNS inflammation.',
      'Major false-positive pitfalls: isolated serum VGKC-complex positivity lacking LGI1/CASPR2 specificity, isolated low-titer anti-TPO antibodies (common in healthy adults), and non-CBA antibody assays.'
    ],
    differentialDiagnosisTr: [
      'Gerçek otoimmün ensefalit (subakut <3 ay + klinik kırmızı bayraklar + BOS/MR/EEG kanıtı)',
      'Viral/bakteriyel/fungal meningoensefalit veya nörosifiliz (BOS VDRL/TPHA, PCR paneli)',
      'Primer psikiyatrik bozukluk (normal BOS hücre/protein/OCB ve eşlik eden kırmızı bayrak yokluğu)'
    ],
    differentialDiagnosisEn: [
      'Definite or probable autoimmune encephalitis (subacute <3-month onset with supportive CSF/MRI/EEG)',
      'Infectious meningoencephalitis or neurosyphilis (mandatory infectious PCR and CSF VDRL before immunosuppression)',
      'Primary psychotic or mood disorder with incidental benign peripheral autoantibodies'
    ],
    workupAndBiomarkersTr: [
      'Enfeksiyon (HSV, VZV, enterovirüs, bakteriyel kültür, kriptokok, sifiliz) ekarte edilmeden yüksek doz kortikosteroid başlanmamalıdır.',
      'Hücre-bazlı analiz (CBA) + doku immünohistokimya kombinasyonu klinik özgüllüğü en yüksek düzeye çıkarır.'
    ],
    workupAndBiomarkersEn: [
      'Always exclude CNS infection (HSV/VZV PCR, bacterial cultures, syphilis, TB/fungal as indicated) before initiating pulse corticosteroids.',
      'Confirm positive CBA antibodies with confirmatory tissue immunohistochemistry when clinical presentation is atypical.'
    ],
    redFlagsTr: [
      'Tek başına serumda izole düşük titre anti-TPO yüksekliği "Hashimoto ensefalopatisi/SREAT" tanısı koydurmaz!',
      'LP öncesi kitle etkisi veya artmış intrakraniyal basınç bulgusu varsa (papilödem, fokal defisit, bilinç düşüklüğü) önce beyin görüntüleme şarttır.'
    ],
    redFlagsEn: [
      'Never diagnose SREAT/autoimmune psychosis solely on elevated serum anti-TPO antibodies without excluding other etiologies.',
      'Perform neuroimaging prior to lumbar puncture whenever focal neurologic deficits, papilledema, or depressed consciousness suggest mass effect.'
    ],
    managementHierarchyTr: [
      '1. Kırmızı bayrak taşıyan psikiyatrik hastada (nöbet, diskinezi, subakut bellek yıkımı, açıklanamayan katatoni) LP eşiğini düşük tut.',
      '2. BOS + serum çiftini eş zamanlı gönder; hücre/protein/OCB yanında enfeksiyöz PCR’ı mutlaka ekle.',
      '3. Yalnızca immünoterapiye karar verecek nöroloji/immünoloji konsültasyonu ile tutarlı immünolojik profil varsa tedavi başla.'
    ],
    managementHierarchyEn: [
      '1. Maintain a low threshold for LP in subacute atypical psychosis, unexplained catatonia, new movement disorders, or focal encephalopathy.',
      '2. Send paired CSF and serum for CBA neuronal surface autoantibodies alongside infectious studies and oligoclonal bands.',
      '3. Base immunotherapy decisions on integrated clinical, MRI/EEG, and CSF evidence—never on isolated low-titer serum artifacts.'
    ],
    clinicalPearlsTr: [
      'Autoimmune encephalitis hastalarının yaklaşık %10–15’inde başlangıç BOS rutin hücre ve protein değerleri tamamen normal olabilir; ancak nöronal yüzey antikoru veya EEG/MR ipuçları yine de tanıyı yakalar.',
      'VGKC testi pozitif ama LGI1 ve CASPR2 negatif raporlanmışsa klinik olarak anlamlı otoimmün ensefalit olma olasılığı son derece düşüktür.'
    ],
    clinicalPearlsEn: [
      'A normal routine CSF cell count and protein does not completely exclude LGI1 or CASPR2 encephalitis; always inspect clinical semiology and MRI/EEG.',
      'Positive VGKC-complex RIA without LGI1 or CASPR2 specificity rarely represents clinically actionable CNS autoimmunity.'
    ],
    icdDsmFramingTr: 'BOS Biyobelirteçleri ve Graus / Pollak Otoimmün Psikoz Kriterleri İlkeleri',
    icdDsmFramingEn: 'CSF Diagnostic Framing · Graus Autoimmune Encephalitis & Pollak Autoimmune Psychosis Criteria',
    references: [
      'Graus F et al. — A clinical approach to diagnosis of autoimmune encephalitis (Lancet Neurology)',
      'Pollak TA et al. — Autoimmune psychosis: an international consensus on an approach to the diagnosis and management'
    ],
    crossLinks: [
      { labelTr: 'Anti-NMDAR Ensefaliti', labelEn: 'Anti-NMDAR Encephalitis', portal: 'neuropsychiatry', targetId: 'np-f1' },
      { labelTr: 'SREAT & PANS Sınırları', labelEn: 'SREAT & PANS Diagnostic Boundaries', portal: 'neuropsychiatry', targetId: 'np-f6' }
    ]
  },
  {
    id: 'np-k5',
    categoryId: 'K',
    code: 'K.05',
    trSlug: 'anti-amiloid-immunterapi-ve-aria-izlemi',
    enSlug: 'anti-amyloid-immunotherapy-and-aria-monitoring',
    titleTr: 'Anti-Amiloid İmmünoterapi (Lecanemab/Donanemab) ve ARIA Güvenlik İzlemi',
    titleEn: 'Anti-Amyloid Immunotherapy & ARIA-E / ARIA-H Safety Monitoring',
    subtitleTr: 'Erken Alzheimer’da hasta seçimi, ARIA-E ödem vs ARIA-H kanama ayrımı, APOE4 ve antikoagülan riski',
    subtitleEn: 'Eligibility thresholds, ARIA-E edema vs ARIA-H hemorrhage neuroimaging surveillance, and APOE4 risk',
    summaryTr:
      'Erken evre Alzheimer hastalığında (amiloid pozitif MCI ve hafif demans) beta-amiloid protofibrillerini/plaklarını hedefleyen monoklonal antikorlar (ör. lecanemab, donanemab), hastalık modifiye edici yeni bir dönem açmıştır; ancak bilişsel gerilemeyi tamamen durdurmaz, yalnızca seçilmiş erken hastalarda istatistiksel olarak ölçülebilir düzeyde yavaşlatırlar. Klinik pratikte en kritik nöropsikiyatrik güvenlik sorunu Amiloidle İlişkili Görüntüleme Anormallikleri (ARIA-E: vazojenik ödem/efüzyon ve ARIA-H: mikrokanama/yüzeyel siderozis) olup; yeni başağrısı, konfüzyon, görsel belirtiler veya nöbetlerde acil MRI zorunludur.',
    summaryEn:
      'Anti-amyloid monoclonal antibodies (e.g., lecanemab, donanemab) modestly slow cognitive and functional decline in carefully selected biomarker-confirmed early Alzheimer disease (MCI or mild dementia), though they do not halt or reverse neurodegeneration. The principal safety obligation is surveillance for Amyloid-Related Imaging Abnormalities—ARIA-E (vasogenic edema/sulcal effusion) and ARIA-H (microhemorrhages/superficial siderosis)—which can be clinically silent or mimic acute stroke, delirium, or psychosis.',
    neurobiologyTr:
      'Antikorların serebral damar duvarındaki (CAA) amiloid birikimlerini mobilize etmesi vasküler geçirgenliği artırarak geçici vazojenik ödeme (ARIA-E) veya damar frajilitesine bağlı mikrokanamalara (ARIA-H) yol açar.',
    neurobiologyEn:
      'Antibody-mediated clearance of perivascular amyloid plaques increases blood-brain barrier permeability and fragile vessel wall stress, precipitating vasogenic edema (ARIA-E) or microhemorrhage (ARIA-H).',
    clinicalFeaturesTr: [
      'Hasta seçimi: Amiloid pozitifliği kanıtlanmış MCI veya hafif demans; orta-ağır demansta ve non-Alzheimer demansta endike değildir.',
      'Yüksek risk faktörleri: APOE ε4 homozigotluğu (en yüksek ARIA insidansı), bazal MRI’da >4 mikrokanama veya yüzeyel siderozis, ve eş zamanlı sistemik antikoagülan kullanımı.',
      'Klinik belirtiler: Çoğu ARIA radyografik olarak asemptomatiktir; semptomatik olduğunda başağrısı, akut konfüzyon/deliryum, görsel bozukluklar, yürüyüş dengesizliği veya nöbet ortaya çıkabilir.'
    ],
    clinicalFeaturesEn: [
      'Strict eligibility: amyloid-confirmed MCI or mild AD dementia; ineffective and unindicated in moderate-to-severe dementia.',
      'Major risk amplifiers: APOE ε4 homozygosity (markedly higher ARIA rates), baseline cerebral microbleeds (>4) or superficial siderosis, and concomitant anticoagulation.',
      'Clinical presentation: often radiographically silent, but symptomatic ARIA presents with headache, new confusion/delirium, visual disturbances, gait ataxia, or seizures.'
    ],
    differentialDiagnosisTr: [
      'Akut iskemik inme (DWI restriksiyonu gösterir ve tromboliz/tPA tartışması doğurur — ARIA-E hastasına yanlışlıkla tPA verilmesi ölümcül intraserebral kanamaya yol açabilir!)',
      'Serebral amiloid anjiyopati ile ilişkili inflamasyon (CAA-ri)',
      'Deliryum, ilaç toksisitesi veya meningoensefalit'
    ],
    differentialDiagnosisEn: [
      'Acute ischemic stroke (CRITICAL: mistaking symptomatic ARIA-E for ischemic stroke and administering thrombolysis risks fatal hemorrhage)',
      'Spontaneous cerebral amyloid angiopathy-related inflammation (CAA-ri)',
      'Metabolic delirium or infectious meningoencephalitis'
    ],
    workupAndBiomarkersTr: [
      'Tedavi öncesi güncel bazal MRI (FLAIR + SWI/T2* GRE) ve düzenli seri güvenlik MRI takipleri (etiket/protokole göre ilk infüzyonlar sonrası önceden belirlenmiş haftalarda).',
      'Yeni nöropsikiyatrik veya nörolojik belirti gelişen her hastada acil FLAIR + SWI + DWI MRI.'
    ],
    workupAndBiomarkersEn: [
      'Baseline MRI (including FLAIR and SWI/T2* GRE) within 12 months plus scheduled surveillance MRIs prior to specified early infusions.',
      'Urgent non-contrast MRI (FLAIR, SWI, DWI) whenever new confusion, headache, visual symptoms, or focal deficits emerge.'
    ],
    redFlagsTr: [
      'ACİL GÜVENLİK KURALI: Anti-amiloid tedavi alan bir hastada inme benzeri nörolojik bozulma geliştiğinde ARIA dışlanmadan trombolitik (alteplaz/tenekteplaz) verilmemesi için acil tıp uyarılmalıdır.',
      'Orta-ağır radyolojik veya herhangi bir semptomatik ARIA durumunda infüzyonların ertelenmesi veya kesilmesi gerekir.'
    ],
    redFlagsEn: [
      'EMERGENCY ALERT: Patients on anti-amyloid therapy must carry alert cards warning emergency teams against empiric thrombolysis before MRI excludes ARIA.',
      'Suspend dosing immediately for symptomatic ARIA or moderate-to-severe radiographic ARIA per standardized management algorithms.'
    ],
    managementHierarchyTr: [
      '1. Uygun adaylarda APOE4 genotiplemesi, bazal MRI (SWI dahil) ve net yarar-risk paylaşımı yap.',
      '2. Antikoagülan kullanan veya yüksek CAA bulgusu olan hastalarda genellikle tedaviden kaçın.',
      '3. Ağır semptomatik ARIA-E’de nöroloji liderliğinde destekleyici bakım, nöbet kontrolü ve yüksek doz IV metilprednizolon düşünülebilir.'
    ],
    managementHierarchyEn: [
      '1. Conduct structured shared decision-making covering modest slowing vs ARIA risks, APOE ε4 testing, and mandatory MRI schedule.',
      '2. Avoid initiation in patients requiring full anticoagulation or exhibiting multiple baseline lobar microbleeds/superficial siderosis.',
      '3. Manage severe symptomatic ARIA-E in coordination with neurology/stroke specialists (dose suspension, seizure prophylaxis if indicated, high-dose IV corticosteroids).'
    ],
    clinicalPearlsTr: [
      'Acil servise akut konfüzyonla başvuran bir demans hastasının ilaç listesinde anti-amiloid infüzyonu görülüyorsa ilk akla gelecek olasılıklardan biri ARIA’dır.',
      'Anti-amiloid tedavilerdeki plaseboya kıyasla göreceli klinik yavaşlama gerçekçi beklentilerle (%25–35 göreceli fark, küçük mutlak ölçek puanı değişimi) hastaya anlatılmalıdır.'
    ],
    clinicalPearlsEn: [
      'Always screen medication infusion histories for lecanemab/donanemab when an older adult presents with new confusion or focal deficits.',
      'Frame clinical benefit realistically: slowing progression in early disease rather than restoring lost memory.'
    ],
    icdDsmFramingTr: 'FDA / EMA Onaylı Anti-Amiloid Güvenlik ve ARIA İzlem İlkeleri',
    icdDsmFramingEn: 'Regulatory Appropriate Use & ARIA-E / ARIA-H Clinical Surveillance Protocols',
    references: [
      'Cummings J et al. — Lecanemab & Donanemab Appropriate Use Recommendations (Journal of Prevention of Alzheimer Disease)',
      'Sperling RA et al. — Amyloid-related imaging abnormalities in amyloid-modifying therapeutic trials'
    ],
    crossLinks: [
      { labelTr: 'APOE Genotipleme Danışmanlığı', labelEn: 'APOE Genotyping Counseling', portal: 'neuropsychiatry', targetId: 'np-k6' },
      { labelTr: 'FDG, Amiloid & Tau PET', labelEn: 'FDG, Amyloid & Tau PET', portal: 'neuropsychiatry', targetId: 'np-k3' }
    ]
  },
  {
    id: 'np-k6',
    categoryId: 'K',
    code: 'K.06',
    trSlug: 'apoe-genotipleme-danismanligi-ve-sinirlari',
    enSlug: 'apoe-genotyping-counseling-and-limits',
    titleTr: 'APOE Genotipleme: Klinik Danışmanlık, ε4 Risk Profili ve Prediktif Sınırlar',
    titleEn: 'APOE Genotyping: Clinical Counseling, ε4 Risk Stratification & Predictive Limits',
    subtitleTr: 'Susceptibility geni vs deterministik gen ayrımı, anti-amiloid dönemi endikasyonu ve etik ilkeler',
    subtitleEn: 'Susceptibility vs deterministic genetics, anti-amyloid risk stratification, and disclosure ethics',
    summaryTr:
      'Apolipoprotein E (APOE) geninin ε4 aleli, geç başlangıçlı Alzheimer hastalığı için en güçlü yaygın genetik risk faktörüdür (bir alelde risk artışı, iki alelde daha yüksek yaşam boyu risk ve daha erken başlangıç); ancak APP, PSEN1 veya PSEN2 gibi otozomal dominant deterministik bir gen DEĞİLDİR. Birçok ε4 homozigot birey ileri yaşa kadar demans geliştirmezken, Alzheimer hastalarının önemli bir bölümü de ε4 negatiftir; bu nedenle asemptomatik genel tarama önerilmez, fakat anti-amiloid immünoterapi planlanırken ARIA riskini belirlemek için klinik endikasyon doğmuştur.',
    summaryEn:
      'The APOE ε4 allele is the strongest common genetic risk factor for late-onset Alzheimer disease, conferring dose-dependent susceptibility (ε3/ε4 intermediate risk; ε4/ε4 substantially elevated lifetime risk and earlier onset), yet it is NOT a deterministic autosomal-dominant mutation like APP, PSEN1, or PSEN2. Asymptomatic predictive testing is not recommended for routine dementia screening, whereas APOE genotyping has become clinically standard prior to anti-amyloid therapy because ε4/ε4 homozygotes carry markedly elevated ARIA risk.',
    neurobiologyTr:
      'APOE ε4 izoformu beyinde amiloid klirensini azaltır, kan-beyin bariyeri perisit bütünlüğünü zayıflatır ve mikroglial nöroinflamatuvar yanıtı artırır.',
    neurobiologyEn:
      'The APOE4 protein isoform impairs parenchymal/perivascular amyloid-β clearance, compromises blood-brain barrier pericyte integrity, and amplifies microglial inflammatory reactivity.',
    clinicalFeaturesTr: [
      'Alem tipleri: ε2 (görece koruyucu ama nadir tip III hiperlipoproteinemi ilişkili), ε3 (en yaygın nötr referans), ε4 (risk artırıcı).',
      'Klasik klinik kural: Demans tanısı koymak için APOE genotiplemesi KULLANILMAZ (düşük tanısal duyarlılık ve özgüllük!).',
      'Güncel klinik endikasyon: Anti-amiloid monoklonal antikor tedavisine aday hastalarda ARIA-E/ARIA-H risk tabakalaması ve ortak karar verme için gereklidir.'
    ],
    clinicalFeaturesEn: [
      'Three common alleles: ε2 (relatively protective against AD), ε3 (wild-type neutral reference), ε4 (risk-enhancing).',
      'Diagnostic caveat: APOE status neither confirms nor excludes Alzheimer disease in a cognitively impaired patient.',
      'Contemporary indication: pre-treatment ARIA risk stratification when counseling candidates for anti-amyloid monoclonal antibodies.'
    ],
    differentialDiagnosisTr: [
      'Otozomal dominant erken başlangıçlı ailesel Alzheimer (APP, PSEN1, PSEN2 — deterministik mutasyonlar)',
      'Doğrudan tüketiciye genetik test ("direct-to-consumer" kitleri) sonrası gelişen yüksek sağlık kaygısı ve yanlış deterministik algı'
    ],
    differentialDiagnosisEn: [
      'Autosomal-dominant familial AD (APP, PSEN1, PSEN2—truly deterministic mutations requiring formal genetic counseling)',
      'Anxiety following unguided direct-to-consumer APOE test results'
    ],
    workupAndBiomarkersTr: [
      'Test öncesi ve sonrası yapılandırılmış genetik danışmanlık: Olasılık riskinin mutlak kader olmadığı, yaşam tarzı ve vasküler risk kontrolünün (tansiyon, diyabet, işitme, egzersiz) koruyucu rolü vurgulanmalıdır.',
      'Birinci derece akrabalara etkileri ve aile içi paylaşım kararları önceden konuşulmalıdır.'
    ],
    workupAndBiomarkersEn: [
      'Deliver structured pre- and post-test counseling distinguishing probabilistic susceptibility from deterministic fate and emphasizing modifiable vascular/lifestyle factors.',
      'Address implications for biological relatives prior to ordering testing.'
    ],
    redFlagsTr: [
      'APOE ε4 pozitifliğini hastaya "kesinlikle Alzheimer olacaksınız" şeklinde iletmek bilimsel olarak yanlıştır ve ağır depresyon/umutsuzluk tetikleyebilir.',
      'Genç yaşta (ör. <60 yaş) güçlü çok kuşaklı demans öyküsü varsa yalnızca APOE bakmak yeterli değildir; monogenik panel için klinik genetik yönlendirmesi gerekir.'
    ],
    redFlagsEn: [
      'Never frame APOE ε4 carriage as an inevitable dementia diagnosis.',
      'In young-onset multi-generational dementia (<60 years), APOE testing is insufficient—refer to clinical genetics for deterministic APP/PSEN1/PSEN2/C9orf72/GRN/MAPT evaluation.'
    ],
    managementHierarchyTr: [
      '1. Yalnızca klinik yararı net olan durumlarda (örn. anti-amiloid tedavi risk danışmanlığı) iste.',
      '2. Test öncesi yazılı/sözlü bilgilendirme yap; kişinin sonucu öğrenip öğrenmeme özerkliğine saygı duy.',
      '3. Sonucu yaşam tarzı ve kardiyovasküler önleme planına entegre et.'
    ],
    managementHierarchyEn: [
      '1. Restrict clinical APOE ordering to clear clinical utility such as anti-amyloid ARIA risk stratification.',
      '2. Ensure informed consent including psychological and familial privacy implications.',
      '3. Couple disclosure with actionable cardiovascular and cognitive resilience interventions.'
    ],
    clinicalPearlsTr: [
      'Bazı hastalar anti-amiloid tedavi uygunluğu değerlendirilirken APOE4 homozigot olduklarını öğrendiklerinde tedaviden vazgeçmeyi seçebilirler; bu özerk karar sürecin doğal parçasıdır.',
      'Duygusal olarak kırılgan hastalarda genetik sonuç açıklaması öncesi mevcut depresyon ve intihar riski mutlaka değerlendirilmelidir.'
    ],
    clinicalPearlsEn: [
      'Disclosing APOE ε4/ε4 homozygosity meaningfully alters patient preference regarding anti-amyloid therapy risk-benefit balance.',
      'Assess baseline mood and anxiety stability before disclosing unrequested genetic risk data.'
    ],
    icdDsmFramingTr: 'Klinik Nörogenetik & ACMG/NSGC APOE Danışmanlık İlkeleri',
    icdDsmFramingEn: 'Clinical Neurogenetics · ACMG/NSGC Alzheimer Genetic Counseling Guidelines',
    references: [
      'Goldman JS et al. — Genetic counseling and testing for Alzheimer disease: Joint practice guidelines of ACMG and NSGC',
      'Cummings J et al. — Pre-treatment APOE genotyping and ARIA counseling in anti-amyloid therapy'
    ],
    crossLinks: [
      { labelTr: 'Anti-Amiloid & ARIA İzlemi', labelEn: 'Anti-Amyloid & ARIA Monitoring', portal: 'neuropsychiatry', targetId: 'np-k5' },
      { labelTr: 'Klinik Genetik & CMA', labelEn: 'Clinical Genetics & Microarray', portal: 'neuropsychiatry', targetId: 'np-h8' }
    ]
  },
  {
    id: 'np-k7',
    categoryId: 'K',
    code: 'K.07',
    trSlug: 'normal-basincli-hidrosefali-nph-ve-bos-testi',
    enSlug: 'normal-pressure-hydrocephalus-hakim-triad',
    titleTr: 'Normal Basınçlı Hidrosefali (NPH): Hakim Triadı, Nöropsikiyatri ve BOS Boşaltma Testi',
    titleEn: 'Normal Pressure Hydrocephalus (NPH): Hakim Triad, Gait & CSF Tap-Test Evaluation',
    subtitleTr: 'Manyetik yürüyüş, subkortikal apati/bilişsel yavaşlama, DESH bulgusu ve şant yanıt öngörücüleri',
    subtitleEn: 'Magnetic gait, frontal-subcortical apathy, DESH MRI sign, and VP shunt responsiveness',
    summaryTr:
      'İdiyopatik normal basınçlı hidrosefali (iNPH), ileri yaşta klasik Hakim triadıyla — geniş tabanlı/manyetik yürüyüş apraksisi, üriner urgency/inkontinans ve subkortikal-frontal yürütücü yavaşlama/apati — seyreden ve cerrahi (ventriküloperitoneal şant) ile kısmen geri döndürülebilen nadir ama önemli bir nöropsikiyatrik tablodur. Psikiyatride çoğunlukla "geç başlangıçlı depresyon, apati veya vasküler/Alzheimer demansı" olarak yanlış etiketlenir; oysa erken dönemde belirgin yürüyüş bozukluğu ve tipik MRI DESH bulgusu ayırıcı ipucu verir.',
    summaryEn:
      'Idiopathic normal pressure hydrocephalus (iNPH) manifests in older adults with the classic Hakim triad—broad-based "magnetic" gait dysfunction, frontal-subcortical cognitive slowing/apathy, and urinary urgency/incontinence—offering a potentially shunt-responsive syndrome. It is frequently misdiagnosed in psychiatry as late-life depression, pure apathy, or Alzheimer dementia, yet early predominant gait impairment out of proportion to amnesia plus characteristic DESH MRI findings provide decisive clues.',
    neurobiologyTr:
      'Kronik BOS emilim/dinamik dengesizliğinin ventriküler genişlemeyle birlikte periventriküler kortikospinal lifleri ve frontal-subkortikal devreleri mekanik olarak germesi ve perfüzyonu azaltması.',
    neurobiologyEn:
      'Altered CSF pulsatility and compliance cause ventriculomegaly that stretches periventricular corticospinal and frontostriatal white-matter fibers, reducing deep subcortical perfusion.',
    clinicalFeaturesTr: [
      'Yürüyüş bozukluğu genellikle ilk ve en belirgin belirtidir: yere yapışmış ("manyetik") kısa adımlar, dönüşlerde zorlanma ve postural instabilite.',
      'Nöropsikiyatrik profil: Psikomotor yavaşlama, belirgin apati, dikkat ve yürütücü işlev bozukluğu; belirgin afazi veya erken ağır epizodik bellek kaybı tipik değildir.',
      'MRI ipuçları: Orantısız büyümüş ventriküller (Evans indeksi >0.30), daralmış yüksek konveksite sulkusları ile genişlemiş Sylvian fissürlerin birleşimi ("DESH" paterni) ve akut korpus kallozum açısı (<90°).'
    ],
    clinicalFeaturesEn: [
      'Gait disturbance is typically earliest and most responsive: wide-based, shuffling, short-stepped "magnetic" gait with impaired turning.',
      'Neuropsychiatric profile: prominent frontal-subcortical apathy, abulia, and psychomotor slowing rather than isolated cortical amnesia or aphasia.',
      'Classic neuroimaging: ventriculomegaly (Evans index >0.30), sharp callosal angle (<90°), and Disproportionately Enlarged Subarachnoid-space Hydrocephalus (DESH).'
    ],
    differentialDiagnosisTr: [
      'Alzheimer hastalığı (NPH olgularının bir kısmında eş zamanlı AD patolojisi de bulunabilir ve şant yanıtını sınırlayabilir!)',
      'Vasküler demans / subkortikal küçük damar hastalığı veya progresif supranükleer palsi (PSP)',
      'Melankolik depresyon / psikomotor retardasyon veya servikal spondilotik miyelopati'
    ],
    differentialDiagnosisEn: [
      'Comorbid Alzheimer pathology or small-vessel vascular dementia (common co-pathologies attenuating surgical response)',
      'Progressive supranuclear palsy (PSP) or vascular parkinsonism',
      'Severe melancholic depression with psychomotor retardation or cervical myelopathy'
    ],
    workupAndBiomarkersTr: [
      'Yapısal MRI değerlendirmesi (Evans indeksi, DESH, kallozal açı, akuadukt stenozu dışlaması).',
      'Yüksek hacimli BOS boşaltma testi (tap test, ör. 30–50 mL) veya 48–72 saatlik eksternal lomber drenaj öncesi ve sonrası nesnel yürüyüş hızı + bilişsel test karşılaştırması.'
    ],
    workupAndBiomarkersEn: [
      'Dedicated structural brain MRI evaluating Evans index, callosal angle, DESH features, and excluding obstructive aqueductal stenosis.',
      'High-volume CSF tap test (30–50 mL) or extended lumbar drainage trial with standardized pre/post gait timing and cognitive testing.'
    ],
    redFlagsTr: [
      'Sadece "beyin atrofiye bağlı ventrikül genişlemesi (hidrosefali ex vacuo)" olan yaşlı bir Alzheimer hastasına iNPH tanısı koyup şant ameliyatına göndermek yararsız ve risklidir (subdural hematom/enfeksiyon!).',
      'BOS boşaltma testinin tek başına negatif olması bazen duyarlılık sınırı nedeniyle hastalığı kesin dışlamaz; klinik ve MR güçlü ise genişletilmiş drenaj nöroşirürjiyle tartışılır.'
    ],
    redFlagsEn: [
      'Distinguish true iNPH (narrow high-convexity sulci/DESH) from age- or AD-related ex-vacuo ventriculomegaly (widened cortical sulci), which will NOT benefit from shunting.',
      'A negative single tap test does not definitively exclude shunt responsiveness if clinical and DESH MRI criteria strongly support iNPH.'
    ],
    managementHierarchyTr: [
      '1. Geç başlangıçlı apati/depresyon + yürüyüş bozukluğu + idrar kaçırma birlikteliğinde mutlaka beyin MRI ve nöroloji/beyin cerrahisi yönlendirmesi yap.',
      '2. Tap test veya lomber drenaj yanıtı doğrulanırsa uygun olgularda ventriküloperitoneal (VP) şant değerlendirilir.',
      '3. Eşlik eden Alzheimer/vasküler komorbiditeleri optimize et; düşme önleme ve fizyoterapi desteği sağla.'
    ],
    managementHierarchyEn: [
      '1. Screen older patients presenting with apathy, executive slowing, gait impairment, and urinary urgency with structural MRI.',
      '2. Refer strong clinical-radiographic candidates to multidisciplinary neurology/neurosurgery for tap test or extended lumbar drainage.',
      '3. Maintain fall-prevention physical therapy and manage coexisting vascular or depressive morbidity.'
    ],
    clinicalPearlsTr: [
      'Şant cerrahisinden en belirgin faydayı genellikle kognisyondan ziyade yürüyüş bozukluğu ve idrar kontrolü görür; beklenti hasta ailesiyle gerçekçi paylaşılmalıdır.',
      'Atrofiye ikincil ventrikül büyümesinde kortikal sulkuslar geniştir; NPH’de ise üst konveksitede sulkuslar sıkışmış görünür.'
    ],
    clinicalPearlsEn: [
      'Gait impairment typically shows the most robust post-shunt improvement, whereas severe entrenched dementia is less likely to reverse.',
      'Tight high-convexity sulci alongside enlarged Sylvian fissures (DESH) cleanly separates iNPH from ex-vacuo atrophy.'
    ],
    icdDsmFramingTr: 'ICD-11: 8D64.0 İdiyopatik Normal Basınçlı Hidrosefali · Nöropsikiyatrik Değerlendirme',
    icdDsmFramingEn: 'ICD-11: 8D64.04 Idiopathic Normal Pressure Hydrocephalus · Neuropsychiatric Framing',
    references: [
      'Nakajima M et al. — Guidelines for management of idiopathic normal pressure hydrocephalus (3rd Edition, Japanese Society of Normal Pressure Hydrocephalus)',
      'Relkin N et al. — Diagnosing idiopathic normal-pressure hydrocephalus (Neurosurgery consensus guidelines)'
    ],
    crossLinks: [
      { labelTr: 'Apati vs Depresyon Ayırımı', labelEn: 'Apathy vs Depression Differentiation', portal: 'neuropsychiatry', targetId: 'np-b3' },
      { labelTr: 'Yapısal MRI Paternleri', labelEn: 'Structural MRI Atrophy & WMH', portal: 'neuropsychiatry', targetId: 'np-k2' }
    ]
  },
  {
    id: 'np-k8',
    categoryId: 'K',
    code: 'K.08',
    trSlug: 'geri-dondurulebilir-demans-laboratuvar-taramasi',
    enSlug: 'reversible-dementia-laboratory-workup',
    titleTr: 'Geri Döndürülebilir Demans ve Subakut Bilişsel Yıkımda Laboratuvar Taraması',
    titleEn: 'Reversible Dementia & Subacute Cognitive Decline: Structured Laboratory Workup',
    subtitleTr: 'Temel panel (B12, TSH, kalsiyum, metabolik) vs risk temelli testler (sifiliz, HIV, seruloplazmin)',
    subtitleEn: 'Core metabolic screen (B12, TSH, calcium) vs risk-stratified testing (RPR, HIV, ceruloplasmin)',
    summaryTr:
      'Yeni gelişen veya hızla ilerleyen bilişsel bozuklukta gerçek anlamda tamamen geri döndürülebilir primer metabolik-enfeksiyöz demans oranı %10’un altında olsa da, kısmen tedavi edilebilir katkıda bulunan faktörler (vitamin B12/folat eksikliği, hipotiroidizm, hiperkalsemi, kronik hiponatremi, polifarmasi, ağır uyku apnesi veya nörosifiliz/HIV) oldukça sıktır ve saptanmadığında kalıcı beyin hasarına ilerleyebilir. Bu nedenle kanıta dayalı standart temel panel her hastada alınmalı; nadir testler ise klinik risk öyküsüne göre seçilmelidir.',
    summaryEn:
      'While purely reversible metabolic or infectious dementias represent a minority (<10%) of cognitive decline presentations, treatable contributing factors—vitamin B12 deficiency, hypothyroidism, hypercalcemia, hyponatremia, polypharmacy, severe sleep apnea, neurosyphilis, or HIV-associated neurocognitive disorder—occur frequently and cause preventable permanent brain injury if missed. Evidence-based care balances a uniform core laboratory screen with targeted second-tier testing guided by age, exposure history, and tempo of decline.',
    neurobiologyTr:
      'Metabolik kofaktör eksiklikleri (B12 miyelin sentezi ve homosistein temizlenmesi), tiroid hormon yetersizliği ve elektrolit dengesizlikleri sinaptik iletimi ve beyaz madde bütünlüğünü bozar.',
    neurobiologyEn:
      'Micronutrient cofactor deficits (such as B12-dependent myelin synthesis), thyroid dysregulation, and ionic imbalances impair cortical neurotransmission and subcortical white-matter integrity.',
    clinicalFeaturesTr: [
      'Zorunlu temel panel (AAN/NICE uyumlu): Tam kan sayımı, kapsamlı metabolik panel (sodyum, kalsiyum, böbrek/karaciğer fonksiyonları), TSH (+ gerekirse serbest T4), vitamin B12 (+ sınırda değerlerde metilmalonik asit / homosistein) ve HbA1c/lipid.',
      'Risk ve yaşa göre hedeflenmiş testler: Sifiliz (RPR/TP-PA — hızlı seyir veya nörolojik bulgu varsa BOS VDRL), HIV 1/2 antijen-antikor, folat, tiamin (alkol/malnütrisyon), amonyak (valproat/siroz).',
      'Genç/orta yaş (<50 yaş) + hareket bozukluğu/psikiyatrik tablo: Serum seruloplazmin + 24 saatlik idrar bakırı + yarık lamba Kayser-Fleischer halkası (Wilson dışlaması).'
    ],
    clinicalFeaturesEn: [
      'Mandatory baseline screen: CBC, comprehensive metabolic panel (electrolytes, calcium, renal and hepatic panels), TSH, and vitamin B12 (add methylmalonic acid/homocysteine for borderline levels).',
      'Risk-stratified additions: syphilis serology (RPR/treponemal test), HIV 1/2 screen, thiamine/folate in nutritional risk or alcohol use, and serum ammonia in hepatopathy or valproate exposure.',
      'Younger patients (<50 years) with cognitive + psychiatric + movement symptoms: serum ceruloplasmin, 24-hour urinary copper, and slit-lamp Kayser-Fleischer exam for Wilson disease.'
    ],
    differentialDiagnosisTr: [
      'Psikiyatrik "pseudodemans" / geç başlangıçlı major depresyon',
      'İlaç toksisitesi (yüksek antikolinerjik yük, benzodiazepin, Z-ilaç, antipsikotik sedasyon)',
      'Subakut ensefalopati (otoimmün, paraneoplastik, prion, ağır metal maruziyeti)'
    ],
    differentialDiagnosisEn: [
      'Severe depressive episode with reversible cognitive slowing',
      'Chronic sedative, anticholinergic, or polypharmacy-induced cognitive impairment',
      'Subacute prion, autoimmune, or paraneoplastic encephalopathy'
    ],
    workupAndBiomarkersTr: [
      'B12 düzeyi alt sınıra yakınsa (200–350 pg/mL) fonksiyonel B12 eksikliğini yakalamak için metilmalonik asit (MMA) ve homosistein bakılması tanısal hataları önler.',
      'Hızlı ilerleyen demansta (<6 ay) temel kanlara ek olarak mutlaka kontrastlı MRI (DWI), EEG ve LP/BOS (14-3-3/RT-QuIC + otoantikor) değerlendirilmelidir.'
    ],
    workupAndBiomarkersEn: [
      'Measure methylmalonic acid and homocysteine when serum B12 falls in the borderline gray zone (200–350 pg/mL) to detect true tissue deficiency.',
      'Rapidly progressive dementia (<6–12 months) demands urgent brain MRI with DWI, EEG, and CSF testing alongside broad metabolic and infectious panels.'
    ],
    redFlagsTr: [
      'B12 eksikliğinde tedavi gecikirse bilişsel ve subakut kombine kord dejenerasyonu kalıcı hale gelebilir.',
      'Kalsiyum ve sodyum bakılmadan kronik apati/deliryum hastasına yalnızca antidepresan veya antipsikotik başlanmamalıdır.'
    ],
    redFlagsEn: [
      'Delayed B12 repletion allows neurocognitive and spinal cord subacute combined degeneration to become irreversible.',
      'Never initiate psychotropics for new late-life cognitive or apathy syndromes before reviewing serum calcium, sodium, TSH, and B12.'
    ],
    managementHierarchyTr: [
      '1. Her yeni bilişsel bozuklukta standart kan paneli + tüm reçetesiz/bitkisel ilaçların ilaç dökümünü yap.',
      '2. Saptanan eksiklikleri yerine koy (ör. B12 parenterel/yüksek doz oral) ve suçlu antikolinerjik/sedatifleri azalt.',
      '3. Metabolik düzeltme sonrası 3–6 ay içinde bilişsel durumu nesnel olarak yeniden değerlendir.'
    ],
    managementHierarchyEn: [
      '1. Obtain standard metabolic, endocrine, and micronutrient screening plus a complete medication/OTC audit at initial presentation.',
      '2. Correct identified deficiencies promptly and deprescribe offending anticholinergic or sedative agents.',
      '3. Re-evaluate objective cognition after metabolic correction—if decline persists, investigate underlying neurodegeneration.'
    ],
    clinicalPearlsTr: [
      'Serum B12 normal görünse bile metilmalonik asit yüksekliği gerçek hücresel B12 yetmezliğini ortaya koyabilir (ör. kronik metformin veya PPI kullanımında!).',
      'Kronik hafif hiponatremi (128–133 mEq/L) yaşlılarda sessiz yürüme bozukluğu, düşme ve bilişsel yavaşlamanın sık gözden kaçan nedenidir.'
    ],
    clinicalPearlsEn: [
      'Long-term metformin or proton-pump inhibitor therapy commonly drives borderline/occult vitamin B12 deficiency in older psychiatric patients.',
      'Chronic mild hyponatremia (128–133 mmol/L) frequently presents with subtle attentional deficits and falls rather than overt seizures.'
    ],
    icdDsmFramingTr: 'NICE NG97 & AAN Demans Değerlendirme Laboratuvar Standartları',
    icdDsmFramingEn: 'NICE NG97 & AAN Dementia Evaluation Laboratory Standards',
    references: [
      'National Institute for Health and Care Excellence (NICE) — Dementia: assessment, management and support (NG97)',
      'Knopman DS et al. — Practice parameter: Diagnosis of dementia (an evidence-based review, AAN)'
    ],
    crossLinks: [
      { labelTr: 'LabAtlas: Metabolik Tarama', labelEn: 'LabAtlas: Metabolic Screening', portal: 'lab_atlas' },
      { labelTr: 'Hızlı İlerleyen Demans / Prion', labelEn: 'Rapidly Progressive Dementia', portal: 'neuropsychiatry', targetId: 'np-a8' }
    ]
  },

  // =========================================================================
  // CATEGORY L — Neuropsychiatric Pharmacology & Iatrogenic Toxicity (8 topics)
  // =========================================================================
  {
    id: 'np-l1',
    categoryId: 'L',
    code: 'L.01',
    trSlug: 'kortikosteroid-duygudurum-mani-ve-psikoz-sendromlari',
    enSlug: 'corticosteroid-induced-psychiatric-syndromes',
    titleTr: 'Kortikosteroidlerin İndüklediği Duygudurum, Mani, Psikoz ve Deliryum Sendromları',
    titleEn: 'Corticosteroid-Induced Mood, Manic, Psychotic & Delirium Syndromes',
    subtitleTr: 'Prednizon doz eşiği (>40 mg/gün), erken hipomani vs psikotik deliryum, azaltım ve lityum/antipsikotik yönetimi',
    subtitleEn: 'Dose-dependent risk (>40 mg prednisone eq), early hypomania vs delirium, taper, and pharmacotherapy',
    summaryTr:
      'Sistemik glukokortikoidler (prednizon, metilprednizolon, deksametazon), iyatrojenik akut nöropsikiyatrik sendromların en sık nedenlerinden biridir. Hafif öfori, irritabilite ve uykusuzluk erken ve sıktır; yüksek dozlarda (özellikle >40 mg/gün prednizon eşdeğeri) ise akut mani, şizoaffektif/psikotik tablolar, ağır depresyon veya deliryum gelişebilir. Temel strateji mümkünse steroid dozunu altta yatan tıbbi ekiple iş birliği içinde azaltmak; kesilemiyorsa semptom tipine göre kısa süreli ikinci kuşak antipsikotik veya lityum/valproat profilaksisi kullanmaktır.',
    summaryEn:
      'Systemic corticosteroids are a leading iatrogenic cause of acute mania, hypomania, mixed affective states, depression, psychosis, and delirium. Risk escalates sharply above 40 mg/day of prednisone equivalents and frequently emerges within the first 1–2 weeks of initiation or dose escalation. Primary management pairs interdisciplinary steroid tapering whenever medically permissible with targeted short-term atypical antipsychotics or mood stabilizers when ongoing immunosuppression is essential.',
    neurobiologyTr:
      'Suprafizyolojik glukokortikoid maruziyeti hipokampal glukokortikoid reseptörlerini (GR) aşırı uyararak HPA ekseni geri bildirimini bozar, mezolimbik dopamin salımını artırır ve glutamaterjik nöroplastisiteyi geçici olarak zayıflatır.',
    neurobiologyEn:
      'Supraphysiologic glucocorticoid receptor activation disrupts HPA-axis negative feedback, augments mesolimbic dopaminergic firing, and impairs prefrontal-hippocampal synaptic plasticity.',
    clinicalFeaturesTr: [
      'Doz bağımlılığı: <20 mg/gün prednizon eşdeğerinde ağır psikiyatrik reaksiyon nadir (~%1–2); 40–80 mg/gün düzeyinde insidans anlamlı biçimde yükselir (>%15–20 nöropsikiyatrik belirti).',
      'Zamanlama: Belirtiler çoğunlukla tedavinin ilk 5–14 günü içinde başlar (ancak hızlı steroid azaltımı sırasında steroid çekilme depresyonu/yorgunluğu da gelişebilir!).',
      'Klinik spektrum: Akut dönemde hipomani/mani veya karma deliryum-psikoz sıkken; uzun süreli kronik steroid kullanımında depresyon ve hipokampal bellek zayıflaması daha ön plandadır.'
    ],
    clinicalFeaturesEn: [
      'Clear dose-response relationship: severe reactions are uncommon below 20 mg/day prednisone equivalents but rise substantially above 40–80 mg/day.',
      'Typical onset occurs within the first 5–14 days after initiation or pulse dosing; conversely, abrupt tapering can precipitate steroid-withdrawal depression and lethargy.',
      'Short-term pulse courses more commonly elicit hypomania, mania, insomnia, or mixed delirium, whereas chronic maintenance more often associates with depression.'
    ],
    differentialDiagnosisTr: [
      'Altta yatan hastalığın santral sinir sistemi tutulumu (ör. NPSLE alevlenmesi veya MS relapsı — steroid dozu artırıldığında NPSLE düzelirken steroid psikozu kötüleşir!)',
      'Serebral enfeksiyon/fırsatçı menenjit (immünsüpresyon altında!)',
      'Diğer eş zamanlı steroid destek ilaçları veya antineoplastik/immünomodülatör toksisiteler'
    ],
    differentialDiagnosisEn: [
      'Primary CNS progression of underlying illness (e.g., neuropsychiatric lupus flare vs steroid psychosis—critical distinction requiring MRI/CSF review)',
      'Opportunistic CNS infection masked by immunosuppression',
      'Concomitant metabolic disturbance (steroid-induced hyperglycemia or hypokalemia)'
    ],
    workupAndBiomarkersTr: [
      'Kümülatif günlük prednizon eşdeğer dozu, son bolus zamanı ve başlangıç zaman çizelgesi çıkarılır.',
      'Kan şekeri, elektrolitler ve enfeksiyon belirteçleri kontrol edilir; SLE gibi SSS vasküliti riski varsa MRI/LP ile hastalık aktivitesi dışlanır.'
    ],
    workupAndBiomarkersEn: [
      'Chart exact prednisone-equivalent timeline against symptom emergence and assess serum glucose, electrolytes, and infectious indicators.',
      'Rule out CNS lupus or opportunistic infection via neuroimaging/LP before attributing all symptoms strictly to steroids.'
    ],
    redFlagsTr: [
      'Hayati organ tutulumu (örn. optik nörit, ağır vaskülit, ödem) varken steroidi tıbbi ekipten habersiz aniden kesmek adrenal kriz ve organ hasarı doğurur.',
      'Akut intihar riski veya şiddetli psikotik ajitasyonda yatış ve güvenli gözlem ihmal edilmemelidir.'
    ],
    redFlagsEn: [
      'Never abruptly discontinue high-dose steroids without primary team coordination due to acute adrenal crisis and rebound organ flare.',
      'Assess suicidality closely, as rapid affective switching and depression during corticosteroid tapers carry elevated self-harm risk.'
    ],
    managementHierarchyTr: [
      '1. Mümkünse romatoloji/nöroloji ile steroidi <40 mg/gün altına güvenli hızda azalt; sabah tek doz uygulamaya geçmek uykusuzluğu azaltabilir.',
      '2. Steroid azaltılamıyorsa veya belirtiler ağırsa: Kısa süreli düşük-orta doz olanzapin, risperidon veya ketiapin mani/psikoz ve uykuyu hızla yatıştırır.',
      '3. Tekrarlayan yüksek doz steroid kürleri zorunlu hastalarda önceki atak varsa profilaktik lityum veya valproat/antipsikotik düşünülebilir (antidepresanlar steroid manisini kötüleştirebilir!).'
    ],
    managementHierarchyEn: [
      '1. Collaborate with the prescribing team to taper corticosteroids below 40 mg/day prednisone equivalents when medically safe; consolidate dosing to morning.',
      '2. For severe agitation, mania, or psychosis when taper is impossible: short-term second-generation antipsychotic (e.g., olanzapine, risperidone, quetiapine).',
      '3. Avoid unopposed antidepressants in steroid-induced hypomania/mixed states; consider lithium or valproate prophylaxis prior to unavoidable repeat steroid pulses.'
    ],
    clinicalPearlsTr: [
      'Lupus (SLE) hastasında steroid başlandıktan sonra ortaya çıkan psikozda ikilem yaşanır: Semptom steroid yükseltildiğinde artıyorsa steroid psikozu, iyileşiyorsa NPSLE alevlenmesi olasılığı daha yüksektir.',
      'Hastaların %90’ından fazlasında steroid azaltımı veya kısa süreli antipsikotik desteğiyle birkaç hafta içinde tam düzelme sağlanır.'
    ],
    clinicalPearlsEn: [
      'In SLE, distinguishing steroid psychosis from neuropsychiatric lupus flare relies on timing, systemic disease activity biomarkers (complement/dsDNA), and neuroimaging.',
      'Over 90% of acute corticosteroid psychiatric syndromes resolve promptly once steroid dose is reduced or symptomatic pharmacotherapy is introduced.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: İlaçla İndüklenen Bipolar/Psikotik Bozukluk (Kortikosteroid) · ICD-11: 6C4E / 6E61',
    icdDsmFramingEn: 'DSM-5-TR: Medication-Induced Bipolar/Psychotic Disorder (Corticosteroids) · ICD-11: 6E61 / 6C4E',
    references: [
      'Warrington TP & Bostwick JM — Psychiatric adverse effects of corticosteroids (Mayo Clinic Proceedings)',
      'Brown ES — Effects of glucocorticoids on mood, memory, and the hippocampus'
    ],
    crossLinks: [
      { labelTr: 'Nöropsikiyatrik Lupus (NPSLE)', labelEn: 'Neuropsychiatric Lupus (NPSLE)', portal: 'neuropsychiatry', targetId: 'np-f4' },
      { labelTr: 'Reçeteleme Asistanı', labelEn: 'Prescribing Assistant', portal: 'prescribing_assistant' }
    ]
  },
  {
    id: 'np-l2',
    categoryId: 'L',
    code: 'L.02',
    trSlug: 'dopamin-agonisti-yoksunluk-sendromu-daws',
    enSlug: 'dopamine-agonist-withdrawal-syndrome-daws',
    titleTr: 'Dopamin Agonisti Yoksunluk Sendromu (DAWS) ve Dopamin Disregülasyonu',
    titleEn: 'Dopamine Agonist Withdrawal Syndrome (DAWS) & Dopamine Dysregulation Syndrome',
    subtitleTr: 'Pramipeksol/ropinirol azaltımında şiddetli anksiyete-disfori, L-DOPA bağımlılığı ve ICB yönetimi',
    subtitleEn: 'Severe anxiety/dysphoria upon pramipexole/ropinirole taper vs levodopa overuse and impulse control',
    summaryTr:
      'Parkinson hastalığı veya huzursuz bacak sendromu nedeniyle pramipeksol, ropinirol veya rotigotin gibi D2/D3 dopamin agonistleri kullanan hastalarda — özellikle dürtü kontrol bozukluğu (patolojik kumar, hiperseksüalite, kompulsif alışveriş) geliştiği için ilaç hızla kesildiğinde — yaşam kalitesini felç eden Dopamin Agonisti Yoksunluk Sendromu (DAWS) ortaya çıkabilir. DAWS’ta görülen şiddetli panik, disfori, ağrı, agorafobi ve intihar düşüncesi L-DOPA dozunu artırmaya veya SSRI’lara dirençlidir; çoğu kez yalnızca minimal agonist dozuna geri dönüş veya çok yavaş azaltım ile yatışır.',
    summaryEn:
      'Dopamine Agonist Withdrawal Syndrome (DAWS) is a severe, stereotyped physical and psychological withdrawal cluster—panic attacks, crushing dysphoria, agitation, diaphoresis, pain, orthostasis, and suicidal ideation—triggered when D2/D3 dopamine agonists (pramipexole, ropinirole, rotigotine) are tapered or stopped, often in response to impulse control disorders. Crucially, DAWS frequently fails to respond to levodopa escalation or standard antidepressants, demanding very slow agonist tapering and close psychiatric monitoring.',
    neurobiologyTr:
      'Yüksek D3 reseptör afiniteli agonistlerin kronik uyarımı sonrasında mezolimbik (ventral tegmental-nükleus akumbens) ödül devrelerinde gelişen derin nöroadaptasyonun ani reseptör boşalmasıyla çökmesi.',
    neurobiologyEn:
      'Chronic stimulation by D3-preferring dopamine agonists induces profound mesolimbic receptor neuroadaptation in the ventral striatum; abrupt withdrawal precipitates acute mesolimbic hypodopaminergic collapse.',
    clinicalFeaturesTr: [
      'DAWS risk faktörü: Neredeyse her zaman altta dürtü kontrol bozukluğu (ICB) geliştikten sonra agonisti azaltılan hastalarda görülür (%15–20 sıklık).',
      'Belirti kümesi: Yoğun anksiyete/panik, depresyon/disfori, ağrı, terleme, yorgunluk, ilaç aşerme (craving) ve motor kötüleşmeden bağımsız derin bunaltı.',
      'Zıt kutup — Dopamin Disregülasyon Sendromu (DDS): Hastanın motor gereksiniminin çok ötesinde kompulsif biçimde ek L-DOPA/apomorfin dozları alıp öfori-hipomani yaşaması ve kesilince ağır disforiye girmesi.'
    ],
    clinicalFeaturesEn: [
      'Key predictor: DAWS occurs predominantly in patients with preceding dopamine-agonist-induced impulse control disorders whose agonist is withdrawn.',
      'Symptom cluster: severe panic, dysphoria, agitation, diaphoresis, fatigue, generalized pain, orthostatic intolerance, and drug craving.',
      'Dopamine Dysregulation Syndrome (DDS): compulsive self-escalation of short-acting levodopa beyond motor needs accompanied by hypomania, punding, and dyskinesias.'
    ],
    differentialDiagnosisTr: [
      'Motor "off" dönemi anksiyetesi (L-DOPA ile düzelir; oysa gerçek DAWS L-DOPA’ya yanıtsızdır!)',
      'Primer major depresif atak veya panik bozukluk',
      'Nöroleptik malign benzeri hipertermi/akinezi ("parkinsonism-hyperpyrexia" sendromu — tüm dopaminerjiklerin aniden kesilmesinde acil tablo!)'
    ],
    differentialDiagnosisEn: [
      'Levopoda-responsive motor "off" dysphoria (responds to L-DOPA, whereas true DAWS is refractory to L-DOPA alone)',
      'De novo major depressive or panic disorder',
      'Parkinsonism-hyperpyrexia syndrome (life-threatening rigidity/hyperthermia after abrupt cessation of ALL antiparkinsonian drugs)'
    ],
    workupAndBiomarkersTr: [
      'Her dopamin agonisti kullanan hastada kumar, alışveriş, hiperseksüalite ve punding (amaçsız tekrarlayıcı uğraşlar) aktif olarak sorgulanmalıdır.',
      'Agonist kesilme hızı, günlük toplam LEDD (levodopa eşdeğer dozu) ve ateş/CK (hiperpireksi dışlaması için) kontrol edilir.'
    ],
    workupAndBiomarkersEn: [
      'Screen systematically for covert impulse control behaviors and punding at baseline and during every dose adjustment.',
      'Verify fever and serum CK if rigidity/autonomic instability accompanies total dopaminergic reduction (exclude parkinsonism-hyperpyrexia).'
    ],
    redFlagsTr: [
      'DAWS sırasında akut intihar riski yüksektir; hastaya "yoksunluğunuz geçici" demek tek başına yeterli değildir — acil güvenlik planı yapılmalıdır.',
      'Tüm Parkinson ilaçlarını aynı anda kesmek ölümcül parkinsonizm-hiperpireksi (NMS benzeri) krizine neden olabilir!'
    ],
    redFlagsEn: [
      'Monitor actively for acute suicidality during severe DAWS episodes.',
      'Never abruptly withdraw all dopaminergic therapies simultaneously due to lethal parkinsonism-hyperpyrexia syndrome.'
    ],
    managementHierarchyTr: [
      '1. Nöroloji iş birliğiyle dopamin agonistini son derece yavaş (haftalar-aylar içinde) azalt; şiddetli DAWS gelişirse tolere edilebilen en düşük agonist dozuna geçici dön ve daha küçük adımlarla in.',
      '2. L-DOPA optimizasyonu motor açığı kapatabilir ancak DAWS psikolojik sıkıntısını nadiren tam çözer; destekleyici psikoterapi ve güvenli aile denetimi ekle.',
      '3. Agonist kesilemiyorsa aile/vasi iş birliğiyle finansal ve çevresel koruma önlemleri (kumar erişimi engelleme) uygulanır.'
    ],
    managementHierarchyEn: [
      '1. Coordinate with neurology for ultra-gradual agonist tapering; if debilitating DAWS erupts, pause taper or temporarily reinstate the lowest tolerable dose.',
      '2. Optimize levodopa for motor control while providing intensive CBT/supportive counseling and close suicide monitoring.',
      '3. Implement practical safeguards (financial oversight, caregiver involvement) when severe impulse control persists during slow taper.'
    ],
    clinicalPearlsTr: [
      'DAWS’lı bir hastaya L-DOPA eklemek "motor" durumu düzeltse bile "yoksunluk anksiyetesini" çoğu kez geçirmez — bu özelliği ayırıcı tanı koydurucudur.',
      'Huzursuz bacak sendromunda (RLS) düşük dozda bile uzun süreli pramipeksol/ropinirol kullanımı hem augmentasyona hem de kesimde DAWS’a yol açabilir.'
    ],
    clinicalPearlsEn: [
      'Refractoriness to levodopa replacement distinguishes true DAWS from ordinary wearing-off anxiety.',
      'Patients treated with D2/D3 agonists for restless legs syndrome can also experience debilitating DAWS upon abrupt discontinuation.'
    ],
    icdDsmFramingTr: 'MDS Dopamin Agonisti Yoksunluğu & İmpuls Kontrol Çerçevesi · ICD-11: 6C4E',
    icdDsmFramingEn: 'MDS Movement Disorder Neuropsychiatry Framing · DAWS & Dopamine Dysregulation',
    references: [
      'Rabinak CA & Nirenberg MJ — Dopamine agonist withdrawal syndrome in Parkinson disease (Archives of Neurology)',
      'Yu XX & Fernandez HH — Dopamine agonist withdrawal syndrome: a comprehensive review'
    ],
    crossLinks: [
      { labelTr: 'Parkinson Dürtü Kontrol (ICB)', labelEn: 'Parkinson Impulse Control Disorders', portal: 'neuropsychiatry', targetId: 'np-c2' },
      { labelTr: 'Parkinson Psikozu Yönetimi', labelEn: 'Parkinson Disease Psychosis', portal: 'neuropsychiatry', targetId: 'np-c1' }
    ]
  },
  {
    id: 'np-l3',
    categoryId: 'L',
    code: 'L.03',
    trSlug: 'antikolinerjik-bilissel-yuk-ve-deliryum',
    enSlug: 'anticholinergic-cognitive-burden-and-delirium',
    titleTr: 'Antikolinerjik Bilişsel Yük (ACB) ve İyatrojenik Deliryum Riski',
    titleEn: 'Anticholinergic Cognitive Burden (ACB) & Iatrogenic Delirium in Older Adults',
    subtitleTr: 'Kümülatif muskarinik blokaj, gizli OTC kaynakları (difenhidramin/oksibutinin) ve deprescribing ilkeleri',
    subtitleEn: 'Cumulative M1 blockade, hidden OTC/urologic culprits, Beers criteria, and safe deprescribing',
    summaryTr:
      'Merkezi sinir sistemindeki M1 muskarinik reseptörlerin blokajı; dikkat, çalışma belleği ve epizodik bellek oluşumunda akut bozulmaya, ileri yaşta ise deliryuma, düşmelere ve uzun vadede artmış demans riski sinyallerine yol açar. Çoğu vakada suçlu tek bir ilaç değil, kümülatif Antikolinerjik Bilişsel Yük (ACB) toplamıdır: düşük doz amitriptilin + mesane için oksibutinin/tolterodin + uyku/alerji için difenhidramin/hidroksizin + paroksetin veya klorpromazin/klozapin/olanzapin kombinasyonu hızla "iyatrojenik demans" veya deliryum tablosu oluşturabilir.',
    summaryEn:
      'Central muscarinic (M1) acetylcholine receptor blockade acutely impairs attention, working memory, and memory consolidation, serving as one of the most preventable triggers of delirium and apparent cognitive decline in older adults. Rarely driven by a single agent alone, harm usually reflects cumulative Anticholinergic Cognitive Burden (ACB) across psychiatric and non-psychiatric prescriptions—such as paroxetine, tricyclic antidepressants, olanzapine/clozapine, benztropine, oxybutynin, hydroxyzine, and OTC diphenhydramine.',
    neurobiologyTr:
      'Bazal ön beyin (Meynert çekirdeği) kolinerjik projeksiyonlarının M1/M4 muskarinik reseptörler üzerinden sağladığı kortikal ve hipokampal uyanıklık sinyalinin kompetitif antagonizması.',
    neurobiologyEn:
      'Competitive antagonism of basal forebrain cholinergic projections (nucleus basalis of Meynert) at cortical and hippocampal M1 muscarinic receptors degrades signal-to-noise processing.',
    clinicalFeaturesTr: [
      'Kümülatif yük kuralı (ACB skoru): Her ilaç 1–3 puan taşır; toplam skor ≥3 olduğunda deliryum, düşme, kabızlık/idrar retansiyonu ve bilişsel bozulma riski belirgin yükselir.',
      'Yüksek yüklü (ACB = 3) sık rastlanan ajanlar: Amitriptilin/doksepin/imipramin, paroksetin, hidroksizin, difenhidramin, biperiden/triheksifenidil/benztropin, oksibutinin/solifenasin, klorpromazin, klozapin, olanzapin.',
      'Gizli çelişki ("prescribing cascade"): Kolinesteraz inhibitörü (donepezil) alan demans hastasına aynı anda oksibutinin veya biperiden verilmesi farmakodinamik olarak iki ilacı birbirine karşı nötralize eder!'
    ],
    clinicalFeaturesEn: [
      'Cumulative burden (ACB ≥3): combining multiple moderate/high-anticholinergic drugs precipitates acute confusion, falls, urinary retention, and visual hallucinations.',
      'High-potency culprits (ACB = 3): amitriptyline, paroxetine, hydroxyzine, diphenhydramine, benztropine/biperiden, oxybutynin, clozapine, olanzapine, chlorpromazine.',
      'Pharmacodynamic paradox: co-prescribing strong anticholinergics (e.g., oxybutynin, benztropine) alongside donepezil/rivastigmine directly counteracts dementia therapy.'
    ],
    differentialDiagnosisTr: [
      'Başlangıç evresi Alzheimer veya Lewy cisimcikli demans (kolinerjik defisit zaten şiddetli olduğu için DLB hastaları en küçük antikolinerjikten bile deliryuma girer!)',
      'Akut antikolinerjik toksidrom ("kuru cilt/mukozalar, midriyazis, taşikardi, idrar retansiyonu, ajite deliryum")',
      'Metabolik veya enfeksiyöz deliryum (İYE + antikolinerjik yük sıklıkla bir aradadır)'
    ],
    differentialDiagnosisEn: [
      'Underlying DLB or Alzheimer disease (intrinsic cholinergic deficit confers extreme sensitivity to minor muscarinic blockade)',
      'Acute anticholinergic toxidrome (anhidrosis, mydriasis, tachycardia, urinary retention, picking behaviors)',
      'Infectious/metabolic delirium compounded by polypharmacy'
    ],
    workupAndBiomarkersTr: [
      'Reçetesiz uyku ilaçları, soğuk algınlığı kombinasyonları, göz damlaları (tropikamid/siklopentolat), ürolojik ve antihistaminik ajanlar dahil eksiksiz ilaç envanteri çıkarılır.',
      'Beers Kriterleri / STOPP-START ve ACB ölçeği üzerinden yük hesaplanır; mesane retansiyonu açısından post-void rezidü kontrolü gerekebilir.'
    ],
    workupAndBiomarkersEn: [
      'Reconcile all OTC sleep aids, cold remedies, antiemetics (promethazine), muscle relaxants (cyclobenzaprine), and bladder antimuscarinics.',
      'Apply AGS Beers Criteria and ACB scoring; check bladder scan for silent urinary retention exacerbating agitation.'
    ],
    redFlagsTr: [
      'Demanslı veya yaşlı hastaya "uyku" için difenhidramin, hidroksizin veya düşük doz amitriptilin yazılmamalıdır.',
      'Uzun süredir kullanılan yüksek doz TCA veya antikolinerjik aniden değil, kolinerjik rebound (bulantı, terleme, uykusuzluk, anksiyete) yaşamamak için kademeli azaltılmalıdır.'
    ],
    redFlagsEn: [
      'Avoid diphenhydramine, hydroxyzine, or tertiary TCAs as hypnotics in older or cognitively impaired adults.',
      'Taper chronic high-anticholinergic agents gradually rather than abruptly to prevent cholinergic rebound (nausea, diaphoresis, rebound insomnia).'
    ],
    managementHierarchyTr: [
      '1. Reçeteli + reçetesiz tüm antikolinerjik kaynakları belirle ve gereksizleri (OTC antihistaminik, profilaktik biperiden) kademeli azaltıp kes.',
      '2. Güvenli alternatiflere geç: SSRI’da paroksetin yerine sertralin/essitalopram; mesanede oksibutinin yerine mirabegron veya pelvik taban; psikoz/ajitasyonda mümkünse düşük antikolinerjik profil.',
      '3. Bilişsel iyileşmeyi 4–8 hafta sonra tekrar değerlendir.'
    ],
    managementHierarchyEn: [
      '1. Audit cumulative ACB and gradually deprescribe nonessential culprits (OTC antihistamines, routine prophylactic biperiden/benztropine).',
      '2. Substitute lower-burden alternatives (e.g., sertraline/escitalopram instead of paroxetine; mirabegron or behavioral bladder training instead of oxybutynin).',
      '3. Reassess cognition and gait 4–8 weeks after reducing total cholinergic antagonism.'
    ],
    clinicalPearlsTr: [
      'İkinci kuşak antipsikotik alan hastalarda "rutin profilaktik biperiden" yazılması ekstrapiramidal yarar sağlamadığı gibi bilişsel yıkım ve tardif diskinezi riskini artırabilir.',
      'Oksibutinin kan-beyin bariyerini yüksek oranda geçerken, aşırı aktif mesane için β3 agonist olan mirabegron merkezi antikolinerjik yük oluşturmaz.'
    ],
    clinicalPearlsEn: [
      'Avoid routine prophylactic anticholinergics (biperiden/benztropine) unless active acute dystonia or true parkinsonism requires short-term treatment.',
      'Oxybutynin crosses the blood-brain barrier readily; switching to mirabegron or trospium reduces central muscarinic toxicity.'
    ],
    icdDsmFramingTr: 'AGS Beers Kriterleri & Antikolinerjik Bilişsel Yük (ACB) Deprescribing Çerçevesi',
    icdDsmFramingEn: 'AGS Beers Criteria & Anticholinergic Cognitive Burden (ACB) Deprescribing Standards',
    references: [
      'American Geriatrics Society — Updated AGS Beers Criteria for Potentially Inappropriate Medication Use in Older Adults',
      'Boustani M et al. — Impact of anticholinergics on the aging brain: a review and practical application'
    ],
    crossLinks: [
      { labelTr: 'MedCalc: Antikolinerjik Yük', labelEn: 'MedCalc: Clinical Calculators', portal: 'medcalc_hub' },
      { labelTr: 'Geri Döndürülebilir Demans Taraması', labelEn: 'Reversible Dementia Workup', portal: 'neuropsychiatry', targetId: 'np-k8' }
    ]
  },
  {
    id: 'np-l4',
    categoryId: 'L',
    code: 'L.04',
    trSlug: 'valproat-hiperamonyemik-ensefalopati-ve-parkinsonizm',
    enSlug: 'valproate-hyperammonemia-and-parkinsonism',
    titleTr: 'Valproat İlişkili Hiperamonyemik Ensefalopati (VHE) ve Geri Döndürülebilir Parkinsonizm',
    titleEn: 'Valproate-Induced Hyperammonemic Encephalopathy (VHE) & Reversible Parkinsonism',
    subtitleTr: 'Normal karaciğer enzimleriyle gelişen konfüzyon, topiramat/lityum etkileşimi ve L-karnitin tedavisi',
    subtitleEn: 'Normal-LFT confusion, topiramate synergy, EEG triphasic waves, and L-carnitine therapy',
    summaryTr:
      'Valproat (valproik asit) kullanan hastalarda karaciğer transaminazları (AST/ALT) ve valproat kan düzeyi tamamen normal olduğu halde subakut/akut letarji, konfüzyon, kusma, ataksi veya artmış nöbet sıklığı ile seyreden Valproat Hiperamonyemik Ensefalopatisi (VHE) gelişebilir. Ek olarak kronik valproat kullanımı, özellikle ileri yaşta ve kadınlarda bradikinezi, rijidite, tremor ve bilişsel yavaşlama ile seyreden "valproat parkinsonizmine" (çoğunlukla kesimden sonra aylarca yavaşça geri dönen!) neden olabilir.',
    summaryEn:
      'Valproate-induced hyperammonemic encephalopathy (VHE) can present with acute or subacute lethargy, disorientation, ataxia, asterixis, or paradoxical seizure worsening even when hepatic transaminases (AST/ALT) and serum valproate concentrations remain entirely within normal ranges. Separately, chronic valproate therapy can induce a subacute reversible parkinsonism-dementia syndrome that mimics idiopathic Parkinson disease or neurodegeneration until the drug is tapered.',
    neurobiologyTr:
      'Valproat metabolitleri mitokondriyal karbamoil fosfat sentetaz-1 (CPS-1) enzimini inhibe ederek ve renal glutaminazı uyararak üre döngüsü amonyak detoksifikasyonunu bozar; biriken amonyak astrositlerde glutamine dönüşerek serebral ödeme yol açar.',
    neurobiologyEn:
      'Valproate metabolites deplete mitochondrial carnitine and inhibit carbamoyl phosphate synthetase-1 (CPS-1) in the urea cycle while stimulating renal ammoniagenesis; cerebral ammonia accumulation drives astrocytic glutamine swelling.',
    clinicalFeaturesTr: [
      'VHE klinik triad ipucu: Valproat altında açıklanamayan dalgalanan konfüzyon/letarji, fokalsiz ataksi/asteriksis ve artan EEG yavaşlaması (sıklıkla trifazik dalgalar) — NORMAL AST/ALT ile!',
      'Tetikleyiciler: Yüksek valproat dozu, eş zamanlı TOPİRAMAT (karbonik anhidraz inhibisyonuyla güçlü VHE sinerjisi!), fenobarbital/fenitoin veya gizli heterozigot üre döngüsü bozukluğu (ör. OTC eksikliği).',
      'Valproat parkinsonizmi: Sinsi başlangıçlı simetrik bradikinezi, postural tremor, bilişsel donukluk ve DaTscan’in NORMAL saptanması!'
    ],
    clinicalFeaturesEn: [
      'Classic VHE trap: fluctuating lethargy, disorientation, vomiting, asterixis, or unexplained EEG triphasic slowing despite normal AST/ALT and therapeutic valproate serum levels.',
      'Potent precipitants: concomitant topiramate (strong hyperammonemic synergy), enzyme-inducing ASMs, malnutrition, or occult heterozygous urea cycle enzyme deficiency.',
      'Valproate-induced parkinsonism: insidious symmetric bradykinesia, postural/resting tremor, and cognitive slowing with a typically NORMAL DaTscan.'
    ],
    differentialDiagnosisTr: [
      'Psikiyatrik relaps, depresif stupor veya katatoni',
      'İdiyopatik Parkinson hastalığı veya DLB (valproat parkinsonizminde DaTscan normaldir)',
      'Fulminan hepatik yetmezlik / Reye benzeri sendrom (burada transaminaz/INR bozuktur; VHE’de bozulmayabilir)'
    ],
    differentialDiagnosisEn: [
      'Depressive stupor, catatonia, or bipolar mixed delirium',
      'Idiopathic Parkinson disease or DLB (presynaptic DaTscan remains intact in drug-induced valproate parkinsonism)',
      'Valproate hepatotoxicity (distinguished by marked AST/ALT and coagulopathy elevation)'
    ],
    workupAndBiomarkersTr: [
      'Buz içinde hızla laboratuvara ulaştırılan venöz/arteriyel kan AMONYAK düzeyi + valproat serum düzeyi + karaciğer fonksiyon testleri + kan gazı.',
      'EEG: Diffüz yavaşlama veya trifazik dalgalar.'
    ],
    workupAndBiomarkersEn: [
      'Stat serum ammonia (chilled tube, rapid processing), serum valproate concentration, AST/ALT, bilirubin, INR, and EEG.',
      'Avoid delaying ammonia testing simply because LFTs are normal.'
    ],
    redFlagsTr: [
      'Ağır hiperamonyemide (>150–200 µmol/L) veya koma/nöbette valproat DERHAL kesilmeli ve serebral ödem/nöbet açısından yoğun bakım değerlendirmesi yapılmalıdır.',
      'Açıklanamayan post-partum veya genç hastada ağır VHE gelişirse altta yatan ornitin transkarbamilaz (OTC) eksikliği araştırılmalıdır.'
    ],
    redFlagsEn: [
      'Marked hyperammonemia with encephalopathy warrants immediate valproate cessation and supportive intensive monitoring for cerebral edema.',
      'Younger patients or postpartum presentations with severe VHE should be screened for occult ornithine transcarbamylase (OTC) deficiency.'
    ],
    managementHierarchyTr: [
      '1. VHE saptanırsa valproatı (ve varsa topiramatı) hızla kes; yeterli hidrasyon ve beslenme sağla.',
      '2. L-Karnitin takviyesi (ciddi VHE’de IV veya oral L-karnitin; üre döngüsü mitokondriyal fonksiyonunu destekler) ve gerekirse laktuloz/rifaksimin.',
      '3. Valproat parkinsonizminde güvenli alternatif duygudurum düzenleyiciye (lityum/lamotrijin vb.) geçiş planlanır; motor iyileşme 3–12 aya uzayabilir.'
    ],
    managementHierarchyEn: [
      '1. Discontinue valproate (and co-administered topiramate) immediately in symptomatic VHE and provide supportive hydration.',
      '2. Administer L-carnitine supplementation in moderate-to-severe VHE alongside lactulose as adjunctive ammonia-lowering care.',
      '3. For valproate-induced parkinsonism, cross-taper to an alternative mood stabilizer or ASM; recognize motor/cognitive recovery may take months.'
    ],
    clinicalPearlsTr: [
      'Asemptomatik hastaların yaklaşık %20–50’sinde valproat altında hafif izole amonyak yüksekliği görülebilir; tedavi kararını tek başına asemptomatik laboratuvar değil, KLİNİK ensefalopati belirler.',
      'Valproat + topiramat kombinasyonu hiperamonyemik ensefalopati riskini katlayarak artırır.'
    ],
    clinicalPearlsEn: [
      'Mild asymptomatic hyperammonemia is common on valproate and does not mandate stopping therapy; treat the symptomatic clinical encephalopathy.',
      'Never miss valproate-induced parkinsonism in an older bipolar patient newly referred for "early dementia and shuffling."'
    ],
    icdDsmFramingTr: 'İlaç Kaynaklı Metabolik Ensefalopati ve Sekonder Parkinsonizm · ICD-11: 8A00.2 / 5C7Y',
    icdDsmFramingEn: 'Drug-Induced Metabolic Encephalopathy & Secondary Parkinsonism · ICD-11: 8A00.25',
    references: [
      'Chicharro AV et al. — Valproate-induced hyperammonemic encephalopathy: clinical characteristics and management',
      'Jamora D et al. — Valproate-induced Parkinsonism in epilepsy patients'
    ],
    crossLinks: [
      { labelTr: 'İlaçla İndüklenen Parkinsonizm', labelEn: 'Drug-Induced Parkinsonism', portal: 'neuropsychiatry', targetId: 'np-c7' },
      { labelTr: 'LabAtlas: Amonyak & Terapötik İzlem', labelEn: 'LabAtlas: TDM & Ammonia', portal: 'lab_atlas' }
    ]
  },
  {
    id: 'np-l5',
    categoryId: 'L',
    code: 'L.05',
    trSlug: 'lityum-serebellar-toksisite-silent-sendromu',
    enSlug: 'lithium-neurotoxicity-silent-syndrome',
    titleTr: 'Lityum Nörotoksisitesi ve Kalıcı Serebellar Hasar (SILENT Sendromu)',
    titleEn: 'Lithium Neurotoxicity & Persistent Cerebellar Sequelae (SILENT Syndrome)',
    subtitleTr: 'Terapötik düzeyde bile gelişen nörotoksisite, NSAİİ/tiazid/ACEi etkileşimleri ve geri dönüşsüz ataksi önleme',
    subtitleEn: 'Neurotoxicity at "normal" serum levels, NSAID/diuretic triggers, and SILENT syndrome prevention',
    summaryTr:
      'Lityum, bipolar bozuklukta eşsiz etkililiğe ve antisuicidal koruyuculuğa sahip olmakla birlikte dar terapötik aralığı nedeniyle nörotoksisite riski taşır. Akut lityum zehirlenmesi ataksi, dizartri, kaba tremor, miyoklonus ve deliryumla seyrederken; nadir ancak yıkıcı bir komplikasyon olan SILENT sendromu (Syndrome of Irreversible Lithium-Effectuated Neurotoxicity), toksik epizod sonrası serum lityum düzeyi normale döndükten haftalar-aylar sonra dahi sebat eden kalıcı serebellar ataksi, dizartri ve kognitif bozukluk bırakabilir.',
    summaryEn:
      'Lithium carries an unmatched evidence base in bipolar prophylaxis and suicide reduction, yet its narrow therapeutic index demands vigilance against acute and persistent neurotoxicity. While acute toxicity manifests with coarse tremor, ataxia, dysarthria, myoclonus, and encephalopathy, SILENT syndrome (Syndrome of Irreversible Lithium-Effectuated Neurotoxicity) involves persistent cerebellar ataxia, dysarthria, and neurocognitive deficits lasting months to permanently long after serum lithium normalizes.',
    neurobiologyTr:
      'Serebellar Purkinje hücreleri lityumun intrasellüler birikimine ve kalsiyum/inozitol aracılı eksitotoksisiteye aşırı duyarlıdır; ateş, dehidratasyon ve inflamasyon kan-beyin bariyeri lityum geçişini ve beyin/kan oranını yükseltir.',
    neurobiologyEn:
      'Cerebellar Purkinje neurons are uniquely vulnerable to intracellular lithium accumulation and calcium dysregulation; systemic fever, dehydration, and inflammation raise the brain-to-serum lithium ratio.',
    clinicalFeaturesTr: [
      'Kritik tuzak — "Terapötik düzeyde nörotoksisite": Beyin lityum klirensi serumdan yavaştır ("kronik zehirlenme" ve yaşlılarda 0.8–1.2 mEq/L düzeylerinde dahi ağır ataksi/deliryum görülebilir!).',
      'İlaç ve sistemik tetikleyiciler: NSAİİ’ler (ibuprofen, diklofenak, naproksen!), tiazid diüretikleri, ACE inhibitörleri/ARB’ler, akut gastroenterit/dehidratasyon, düşük tuz diyeti ve ATEŞ.',
      'Klasik NMS-benzeri etkileşim: Yüksek doz lityum + yüksek potent antipsikotik + ateş birlikteliğinde nörotoksisite riski artar (önlemek için hidrasyon ve düşük hedef düzey esastır).'
    ],
    clinicalFeaturesEn: [
      'Critical pitfall: acute-on-chronic neurotoxicity can occur at "therapeutic" serum levels (0.8–1.2 mEq/L), especially in older adults, fever, or concomitant antipsychotic use, because brain lithium clears slower than serum.',
      'Common precipitants: NSAIDs (ibuprofen, naproxen, diclofenac), thiazide diuretics, ACE inhibitors/ARBs, vomiting/diarrhea, volume depletion, and high fever.',
      'SILENT sequelae: persistent cerebellar gait ataxia, scanning dysarthria, nystagmus, and executive slowing persisting >2 months post-cessation.'
    ],
    differentialDiagnosisTr: [
      'Alkol veya benzodiazepin yoksunluğu / Wernicke ensefalopatisi',
      'Akut serebellar inme (ani başlangıçlı fokal ataksi — mutlaka MR/DWI ile dışlanmalıdır!)',
      'Nöroleptik malign sendrom veya serotonin sendromu'
    ],
    differentialDiagnosisEn: [
      'Acute cerebellar infarction (focal onset requires urgent neuroimaging to exclude stroke)',
      'Wernicke encephalopathy or sedative withdrawal',
      'Neuroleptic malignant syndrome'
    ],
    workupAndBiomarkersTr: [
      'Acil serum lityum düzeyi (ancak karar kliniğe göre verilir!), eGFR/kreatinin, sodyum, potasyum, tiroid, CK ve ateş/enfeksiyon taraması.',
      'Beyin MRI: Serebellar inme dışlaması; nadir ağır SILENT olgularında geç dönemde serebellar atrofi görülebilir.'
    ],
    workupAndBiomarkersEn: [
      'Stat serum lithium level, renal function (creatinine/eGFR), electrolytes, serum CK, and sepsis workup.',
      'Brain MRI with DWI to exclude acute cerebellar ischemia or structural mimics.'
    ],
    redFlagsTr: [
      'Serum lityumu 1.1 mEq/L çıksa bile hastada yeni gelişen dizartri, geniş tabanlı ataksi, miyoklonus veya konfüzyon varsa "lityum toksik değil" DEME — derhal lityumu durdur ve hidrate et!',
      'Ateş + lityum toksisitesinde hemodiyaliz endikasyonları (EXEL/EXTRIP kriterleri: >4.0 mEq/L veya böbrek yetmezliği ile >2.5 mEq/L veya ağır bilinç bozukluğu/nöbet) hızla toksikoloji/nefroloji ile değerlendirilmelidir.'
    ],
    redFlagsEn: [
      'Never dismiss new ataxia, dysarthria, myoclonus, or confusion just because serum lithium reads in the "high-normal" range—treat clinical neurotoxicity immediately.',
      'Urgent hemodialysis evaluation (EXTRIP guidelines) is indicated for severe neurologic impairment, refractory hemodynamic instability, impaired renal clearance, or markedly elevated levels.'
    ],
    managementHierarchyTr: [
      '1. Nörotoksisite şüphesi anında lityumu kes; NSAİİ/diüretik/ACEi kes veya gözden geçir.',
      '2. İzotonik salin (%0.9 NaCl) ile agresif ama kardiyak duruma uygun hidrasyon sağla (tiazid dışı; forced diürez önerilmez!).',
      '3. Ağır nörotoksisite veya azalmış renal klirenste acil hemodiyaliz (lityum diyalizle kolay temizlenir; sonrasında doku reboundu nedeniyle seri düzey izlenir).'
    ],
    managementHierarchyEn: [
      '1. Hold lithium immediately at first signs of ataxia, slurred speech, coarse tremor, or confusion; discontinue aggravating NSAIDs or thiazides.',
      '2. Restore renal perfusion with cautious isotonic saline (0.9% NaCl) volume resuscitation.',
      '3. Initiate prompt hemodialysis per EXTRIP criteria for encephalopathy, seizures, or renal failure, monitoring for post-dialysis serum rebound.'
    ],
    clinicalPearlsTr: [
      'Lityum alan her hastaya basit ama hayat kurtaran 3 kural öğretilmelidir: "Ateşli hastalıkta/kusmada ilacı bekletip doktoruna ulaş; ağrı kesici olarak ibuprofen değil parasetamol seç; yazın yeterli su iç."',
      'İleri yaşta bipolar idamede genellikle daha düşük serum aralığı (0.4–0.8 mEq/L) hem etkili hem de SILENT açısından belirgin biçimde daha güvenlidir.'
    ],
    clinicalPearlsEn: [
      'Educate every patient taking lithium on "sick-day rules": hold lithium and contact a clinician during vomiting/diarrhea/high fever, and use acetaminophen instead of NSAIDs.',
      'Targeting lower geriatric maintenance levels (0.4–0.8 mmol/L) dramatically reduces subacute cerebellar neurotoxicity.'
    ],
    icdDsmFramingTr: 'EXTRIP Lityum Toksisitesi & SILENT Önleme Klinik Güvenlik Çerçevesi',
    icdDsmFramingEn: 'EXTRIP Lithium Toxicity Guidelines & SILENT Prevention Clinical Framework',
    references: [
      'Aditianingsih D / Decker BS et al. — Extracorporeal Treatment for Lithium Poisoning: Systematic Review and Recommendations (EXTRIP Workgroup)',
      'Adityanjee et al. — Syndrome of irreversible lithium-effectuated neurotoxicity (SILENT): systematic review'
    ],
    crossLinks: [
      { labelTr: 'Reçeteleme Asistanı: Lityum', labelEn: 'Prescribing Assistant: Lithium', portal: 'prescribing_assistant' },
      { labelTr: 'MedCalc: Böbrek & İlaç Güvenliği', labelEn: 'MedCalc: Renal & Safety Tools', portal: 'medcalc_hub' }
    ]
  },
  {
    id: 'np-l6',
    categoryId: 'L',
    code: 'L.06',
    trSlug: 'serotonin-sendromu-nms-ve-malign-katatoni-ayirimi',
    enSlug: 'serotonin-syndrome-nms-malignant-catatonia-triage',
    titleTr: 'Serotonin Sendromu, Nöroleptik Malign Sendrom (NMS) ve Malign Katatoni Ayırıcı Triyajı',
    titleEn: 'Serotonin Syndrome vs Neuroleptic Malignant Syndrome vs Malignant Catatonia Triage',
    subtitleTr: 'Hız, kas tonusu (klonus vs kurşun boru), bağırsak sesleri ve acil antagonist kararları',
    subtitleEn: 'Onset kinetics, neuromuscular tone (clonus vs lead-pipe), autonomic signs, and urgent antidote triage',
    summaryTr:
      'Serotonin sendromu (SS), Nöroleptik Malign Sendrom (NMS) ve Malign (Letal) Katatoni; ateş, otonomik dengesizlik ve bilinç değişikliği ile başvuran yaşamı tehdit eden üç kritik nöropsikiyatrik acildir. Yatakhane veya acil serviste bu üçlüyü saniyeler içinde birbirinden ayırt etmek hayati önem taşır: SS saatler içinde başlar ve hiperrefleksi/klonus + artmış bağırsak sesleri ile giderken; NMS günler içinde sinsi gelişir ve "kurşun boru" rijidite + hiporefleksi + yüksek CK ile seyreder; Malign Katatoni ise öncesinde şiddetli katatoni/mutizm/postür alma öyküsü taşır ve birincil tedavisi yüksek doz lorazepam + acil EKT’dir.',
    summaryEn:
      'Serotonin syndrome (SS), neuroleptic malignant syndrome (NMS), and malignant catatonia constitute a lethal triad of hyperthermic, rigid, and delirious emergencies with radically different treatments. Rapid bedside triage hinges on onset velocity and neuromuscular exam: SS erupts within hours with hyperreflexia, inducible/spontaneous clonus, and hyperactive bowel sounds; NMS evolves over days with generalized "lead-pipe" rigidity, hyporeflexia, and marked creatine kinase elevation; malignant catatonia emerges from escalating catatonic signs and responds first-line to high-dose benzodiazepines and urgent ECT.',
    neurobiologyTr:
      'SS’de aşırı santral/periferik 5-HT2A ve 5-HT1A agonizması; NMS’de nigrostriatal ve hipotalamik D2 reseptörlerinin ani blokajı; malign katatonide ise GABA-A yetersizliği ve şiddetli otonom-motor devre kilitlenmesi söz konusudur.',
    neurobiologyEn:
      'SS stems from excessive central/peripheral 5-HT2A/5-HT1A agonism; NMS arises from abrupt nigrostriatal and hypothalamic D2 blockade; malignant catatonia reflects profound GABA-A/frontostriatal circuit failure.',
    clinicalFeaturesTr: [
      'Serotonin Sendromu (Hunter Kriterleri): <24 saat hızlı başlangıç; klonus (spontan, uyarılabilen veya oküler), hiperrefleksi, tremor, terleme, midriyazis ve artmış bağırsak sesleri/diyare (SSRİ + MAOİ, linezolid, tramadol, dekstrometorfan, metilen mavisi!).',
      'NMS: 1–14 gün içinde subakut başlangıç; yaygın "kurşun boru" rijidite, hiporefleksi/bradikinezi, yüksek ateş, otonom oynaklık, lökositoz ve çarpıcı CK yükselmesi (>1000–10.000 U/L) ile düşük serum demiri.',
      'Malign Katatoni: Öncesinde mutizm, stupor, balmumu esnekliği, ekolali veya stereotipi öyküsü; antipsikotik verilirse NMS’ye dönüşebilir veya onu alevlendirebilir!'
    ],
    clinicalFeaturesEn: [
      'Serotonin Syndrome (Hunter Criteria): hyperacute onset (<24h); spontaneous/inducible/ocular clonus, hyperreflexia, tremor, diaphoresis, mydriasis, and hyperactive bowel sounds (e.g., SSRI + MAOI, linezolid, tramadol, methylene blue).',
      'NMS: subacute onset (days); severe generalized "lead-pipe" rigidity, hyporeflexia, autonomic lability, leukocytosis, markedly elevated serum CK, and low serum iron.',
      'Malignant Catatonia: preceded by mutism, posturing, waxy flexibility, negativism, or ambitendency; antipsychotics often worsen catatonia or trigger overlapping NMS.'
    ],
    differentialDiagnosisTr: [
      'Antikolinerjik toksidrom (sıcak-kuru cilt, midriyazis, normal refleksler, AZALMIŞ/SESSİZ bağırsak sesleri, idrar retansiyonu — terleme ve klonus YOK!)',
      'Malign hipertermi (anestezide süksinilkolin/halojenli gaz sonrası)',
      'Santral enfeksiyonlar (menenjit/ensefalit), tiroid fırtınası ve sempatomimetik zehirlenme'
    ],
    differentialDiagnosisEn: [
      'Anticholinergic toxidrome (dry flushed skin, absent diaphoresis, silent bowel sounds, normal reflexes, urinary retention)',
      'Malignant hyperthermia (triggered by volatile anesthetics/succinylcholine)',
      'Sepsis/CNS infection, thyroid storm, and sympathomimetic toxicity'
    ],
    workupAndBiomarkersTr: [
      'Acil CK, böbrek fonksiyonu (rabdomiyoliz/miyoglobinüri!), elektrolitler, tam kan, kan kültürleri, EKG ve idrar toksikolojisi.',
      'Kapsamlı ilaç/antibiyotik (linezolid!) ve ağrı kesici (tramadol/fentanil) etkileşim taraması.'
    ],
    workupAndBiomarkersEn: [
      'Immediate serum CK, renal panel (screen for rhabdomyolysis/myoglobinuria), electrolytes, CBC, blood cultures, and comprehensive medication/linezolid/opioid reconciliation.',
      'Apply Hunter Serotonin Toxicity Criteria objectively rather than relying on nonspecific fever alone.'
    ],
    redFlagsTr: [
      'Vücut ısısı >40–41°C ise dakikalar içinde multiorgan yetmezliği gelişir: aktif soğutma, yoğun bakım entübasyon + nöromüsküler blokaj gerekebilir (süksinilkolinden hiperkalemi riski nedeniyle kaçın!).',
      'Malign katatoniyi "psikotik eksitasyon" sanıp yüksek doz haloperidol vermek hastayı öldürücü NMS’ye sürükleyebilir.'
    ],
    redFlagsEn: [
      'Hyperthermia >40–41°C requires immediate external cooling and ICU sedation/non-depolarizing neuromuscular paralysis (avoid succinylcholine due to rhabdomyolysis hyperkalemia).',
      'Administering high-potency D2 antagonists to unrecognized malignant catatonia frequently precipitates full-blown NMS.'
    ],
    managementHierarchyTr: [
      '1. Serotonin Sendromu: Tüm serotonerjik ajanları KES + benzodiazepinler (lorazepam/diazepam ajitasyon ve klonus için temel) + orta-ağır olguda siproheptadin (12 mg PO/NG yükleme, sonra idame) + soğutma.',
      '2. NMS: Tüm dopamin blokerlerini KES (veya Parkinson ilaçlarını derhal geri koy!) + agresif IV hidrasyon/soğutma + lorazepam + ağır rijiditede bromokriptin ve/veya dantrolen; dirençli vakada EKT.',
      '3. Malign Katatoni: Tüm antipsikotikleri DURDUR + yüksek doz lorazepam denemesi + hızlı yanıt yoksa 24–48 saat içinde acil EKT!'
    ],
    managementHierarchyEn: [
      '1. Serotonin Syndrome: cease all serotonergic drugs, administer benzodiazepines for agitation/hypertonicity, add cyproheptadine (12 mg load, then maintenance) in moderate-severe cases, and cool aggressively.',
      '2. NMS: stop dopamine blockers immediately (or restore abruptly stopped antiparkinsonians), aggressive IV hydration/cooling, benzodiazepines, bromocriptine and/or dantrolene in severe rigidity; ECT for refractory cases.',
      '3. Malignant Catatonia: withhold antipsychotics, initiate high-dose lorazepam challenge, and escalate urgently to ECT within 24–48 hours if autonomic instability persists.'
    ],
    clinicalPearlsTr: [
      'Klinik altın soru: "Ayak bileğinde uyarılabilen klonus ve hiperaktif bağırsak sesi varsa Serotonin Sendromu; kurşun boru rijidite + sessiz/yavaş refleks + çok yüksek CK varsa NMS düşün!"',
      'Hastane enfeksiyonlarında başlanan linezolid (güçlü geri dönüşümlü MAO inhibitörüdür!) SSRI/SNRI alan hastalarda beklenmedik ağır serotonin sendromunun sık hastane içi nedenidir.'
    ],
    clinicalPearlsEn: [
      'Bedside pearl: spontaneous or inducible ankle/ocular clonus with hyperactive bowel sounds strongly favors serotonin toxicity over NMS.',
      'Remember hidden MAO inhibitors on hospital wards: linezolid and intravenous methylene blue frequently trigger severe serotonin syndrome in patients taking SSRIs/SNRIs.'
    ],
    icdDsmFramingTr: 'Hunter Serotonin Kriterleri, DSM-5-TR NMS & Katatoni Acil Triyajı · ICD-11: 8E62 / NE60',
    icdDsmFramingEn: 'Hunter Criteria, DSM-5-TR NMS & Catatonia Emergency Triage · ICD-11: 8E62',
    references: [
      'Boyer EW & Shannon M — The serotonin syndrome (New England Journal of Medicine)',
      'Strawn JR et al. — Neuroleptic malignant syndrome (American Journal of Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'Katatoni Muayenesi & EKT', labelEn: 'Catatonia Exam & ECT Triage', portal: 'neuropsychiatry', targetId: 'np-j6' },
      { labelTr: 'Acil Psikiyatri Protokolleri', labelEn: 'Emergency Psychiatry Protocols', portal: 'professional', section: 'emergency' }
    ]
  },
  {
    id: 'np-l7',
    categoryId: 'L',
    code: 'L.07',
    trSlug: 'immun-kontrol-noktasi-ve-car-t-norotoksisitesi-icans',
    enSlug: 'checkpoint-inhibitor-and-cart-icans-toxicity',
    titleTr: 'İmmün Kontrol Noktası İnhibitörleri ve CAR-T Nörotoksisitesi (ICANS)',
    titleEn: 'Immune Checkpoint Inhibitor Neurotoxicity & CAR-T Associated ICANS',
    subtitleTr: 'Onkolojik immünoterapide akut afazi/yazma bozulması, otoimmün ensefalit ve hipofizit ayırımı',
    subtitleEn: 'Oncologic immunotherapy dysgraphia/aphasia, checkpoint encephalitis, hypophysitis, and ICE scoring',
    summaryTr:
      'Modern onkolojide immün kontrol noktası inhibitörleri (anti-PD-1/PD-L1, anti-CTLA-4: pembrolizumab, nivolumab, ipilimumab) ve CAR-T hücre tedavileri yaşam süresini uzatırken özgün nöropsikiyatrik toksisitelere yol açar. CAR-T infüzyonu sonrası gelişen İmmün Efektör Hücre İlişkili Nörotoksisite Sendromunda (ICANS) klasik olarak önce el yazısı bozulması (disgrafi) ve ifade edici afazi ortaya çıkıp hızla konfüzyona ve nöbete ilerleyebilir. Kontrol noktası inhibitörlerinde ise otoimmün ensefalit, aseptik menenjit veya hipofizit sekonder ağır halsizlik/depresyon ayırıcı tanıda yer almalıdır.',
    summaryEn:
      'Modern oncology utilizes immune checkpoint inhibitors (anti-PD-1/PD-L1, anti-CTLA-4) and chimeric antigen receptor T-cell (CAR-T) therapies that carry distinct immune-mediated neuropsychiatric toxicities. In Immune Effector Cell-Associated Neurotoxicity Syndrome (ICANS) following CAR-T infusion, characteristic early bedside signs include expressive aphasia, dysgraphia, and attentional slowing before progressing to encephalopathy, cerebral edema, or seizures. Checkpoint inhibitors can conversely precipitate autoimmune encephalitis, aseptic meningitis, myasthenia, or hypophysitis presenting as profound apathy and depression.',
    neurobiologyTr:
      'CAR-T’de sistemik sitokin fırtınasının (IL-1, IL-6, IFN-γ) beyin mikrovasküler endotel aktivasyonu ve kan-beyin bariyeri geçirgenliğini artırması; kontrol noktası inhibitörlerinde ise T-hücre toleransının kırılmasıyla santral otoantijenlere karşı immün yanıt.',
    neurobiologyEn:
      'ICANS involves cytokine-mediated endothelial activation (IL-1/IL-6) disrupting the blood-brain barrier, whereas checkpoint inhibitors release T-cell tolerance and trigger CNS autoimmunity or endocrinopathy.',
    clinicalFeaturesTr: [
      'ICANS’ın erken uyarı bulgusu: Hastanın adlandırma/dikkat testinde takılması, konuşma tutukluğu veya basit bir cümleyi yazamaması/titrek yazması (disgrafi) sıklıkla ağır deliryumdan saatler önce başlar!',
      'Zamanlama: ICANS genellikle sitokin salım sendromunun (CRS) hemen ardından veya onunla çakışarak infüzyon sonrası 3–10. günlerde pik yapar.',
      'Kontrol noktası inhibitörleri: İlk infüzyondan haftalar hatta aylar sonra dahi limbik/otoimmün ensefalit, hipofizit (ACTH/kortizol ve TSH eksikliğine bağlı derin yorgunluk/depresyon!) gelişebilir.'
    ],
    clinicalFeaturesEn: [
      'Hallmark early ICANS clue: expressive word-finding hesitation, aphasia, and acute handwriting degradation (dysgraphia) often precede global obtundation or seizures.',
      'ICANS commonly peaks 3–10 days post-infusion alongside or shortly after Cytokine Release Syndrome (CRS).',
      'Checkpoint inhibitor neurotoxicity can arise weeks to months into therapy: suspect autoimmune encephalitis or hypophysitis (secondary adrenal insufficiency mimicking severe depression).'
    ],
    differentialDiagnosisTr: [
      'Tümör beyin metastazı veya leptomeningeal karsinomatoz',
      'Fırsatçı SSS enfeksiyonu (PML, toxoplazma, viral ensefalit)',
      'Kortikosteroid/opioid toksisitesi, hiponatremi veya tümör lizis metabolik ensefalopatisi'
    ],
    differentialDiagnosisEn: [
      'CNS metastasis or leptomeningeal progression',
      'Opportunistic CNS infection (viral encephalitis, fungal meningitis)',
      'Severe opioid/steroid neurotoxicity or sepsis-associated delirium'
    ],
    workupAndBiomarkersTr: [
      'CAR-T birimlerinde seri ICE (Immune Effector Cell-Associated Encephalopathy) taraması + el yazısı izlemi.',
      'Kontrastlı beyin MRI, EEG (nonkonvülzif nöbet dışlaması!), LP/BOS, ve kontrol noktası inhibitörlerinde sabah kortizol/ACTH/TSH/hipofiz paneli.'
    ],
    workupAndBiomarkersEn: [
      'Serial standardized ICE encephalopathy and handwriting monitoring during inpatient CAR-T windows.',
      'Contrast brain MRI, continuous/routine EEG, CSF studies, plus morning cortisol/ACTH/TSH for checkpoint-inhibitor hypophysitis.'
    ],
    redFlagsTr: [
      'ÖNEMLİ TEDAVİ FARKI: İzole CRS için verilen anti-IL-6 (tosilizumab) kan-beyin bariyerini iyi geçmediğinden izole ICANS’ı tedavi ETMEZ ve bazen beyin IL-6’sını geçici artırabilir — ICANS’ın ana tedavisi deksametazon/metilprednizolon ve anakinra gibi stratejilerdir!',
      'ICANS hastasında yeni afazi veya fokal nöbet hızlı serebral ödem riski taşır; acil hematoloji-nöroloji müdahalesi gerekir.'
    ],
    redFlagsEn: [
      'CRITICAL DISTINCTION: Tocilizumab treats systemic CRS effectively but poorly penetrates the blood-brain barrier and does not reverse isolated ICANS (corticosteroids are first-line for ICANS).',
      'Rapid progression from mild aphasia to stupor signals impending cerebral edema.'
    ],
    managementHierarchyTr: [
      '1. Psikiyatri konsültasyonunda onkoloji ilacı (CAR-T / ICI) öyküsü varsa yeni apatiyi "sadece kanser depresyonu" sayma; acil nöroloji ve onkolojiyle ortak değerlendir.',
      '2. ICANS’ta nöroloji/hematoloji protokolüne uygun levetirasetam nöbet profilaksisi ve evreye göre IV deksametazon/kortikosteroid (veya dirençlide anakinra).',
      '3. Kontrol noktası inhibitörü ensefalitinde/hipofizitinde immünoterapiye ara verilip steroid / hormon replasmanı uygulanır.'
    ],
    managementHierarchyEn: [
      '1. Never attribute acute aphasia, apathy, or delirium in patients on CAR-T or checkpoint inhibitors solely to adjustment disorder or primary cancer distress.',
      '2. For ICANS: coordinated hematology/neurology initiation of antiseizure prophylaxis (e.g., levetiracetam) and graded IV dexamethasone.',
      '3. For checkpoint encephalitis or hypophysitis: hold immunotherapy and initiate high-dose corticosteroids or physiologic endocrine replacement as indicated.'
    ],
    clinicalPearlsTr: [
      'Kontrol noktası inhibitörü kullanan bir hastada ani başlayan dayanılmaz yorgunluk, başağrısı, hipotansiyon ve depresif çökkünlükte akla mutlaka anti-CTLA-4/PD-1 kaynaklı HİPOFİZİT gelmelidir — tek doz hidrokortizon hayat kurtarabilir!',
      'CAR-T servisinde hastanın imzasının/el yazısının her gün kötüleşmesi ICANS’ın en duyarlı erken işaretlerinden biridir.'
    ],
    clinicalPearlsEn: [
      'New profound fatigue, headache, hyponatremia, and depressive flattening during checkpoint therapy may reflect autoimmune hypophysitis—check morning cortisol urgently.',
      'Daily handwriting checks offer a sensitive bedside screen for evolving CAR-T ICANS.'
    ],
    icdDsmFramingTr: 'ASTCT ICANS Evrelemesi & İmmünoterapi İlişkili Nöropsikiyatrik Yan Etkiler',
    icdDsmFramingEn: 'ASTCT Consensus ICANS Grading & Checkpoint Inhibitor Neurotoxicity Standards',
    references: [
      'Lee DW et al. — ASTCT Consensus Grading for Cytokine Release Syndrome and Neurologic Toxicity Associated with Immune Effector Cells',
      'Guidon AC et al. — Consensus disease definitions for neurologic immune-related adverse events of immune checkpoint inhibitors'
    ],
    crossLinks: [
      { labelTr: 'Kortikosteroid Sendromları', labelEn: 'Corticosteroid Syndromes', portal: 'neuropsychiatry', targetId: 'np-l1' },
      { labelTr: 'MedPsych Nexus: Sistemik Tıp', labelEn: 'MedPsych Nexus: Systemic Medicine', portal: 'medpsych_nexus' }
    ]
  },
  {
    id: 'np-l8',
    categoryId: 'L',
    code: 'L.08',
    trSlug: 'psikotrop-ve-antiepileptik-hiponatremi-siadh',
    enSlug: 'psychotropic-and-asm-hyponatremia-siadh',
    titleTr: 'Psikotrop ve Antiepileptik İlaçlara Bağlı Hiponatremi ve SIADH Yönetimi',
    titleEn: 'Psychotropic & Antiseizure Hyponatremia / SIADH: Risk, Triage & Safe Switching',
    subtitleTr: 'SSRI, karbamazepin/okskarbazepin SIADH, psikiyatrik depresyon taklidi ve ozmotik demiyelinizasyon uyarısı',
    subtitleEn: 'SSRI and oxcarbazepine/carbamazepine SIADH, lethargy mimicry, and osmotic demyelination prevention',
    summaryTr:
      'SSRI/SNRI antidepresanlar, antiepileptik ilaçlar (özellikle okskarbazepin ve karbamazepin) ve bazı antipsikotikler uygunsuz antidiüretik hormon salınımı sendromuna (SIADH) yol açarak hiponatremi oluşturabilir. Hafif-orta hiponatremi (125–133 mEq/L) sıklıkla "depresyon kötüleşmesi, halsizlik, konsantrasyon kaybı, yürüyüş dengesizliği ve düşme" şeklinde kendini gizler; akut derin düşüş (<120 mEq/L) ise konfüzyon, nöbet ve beyin ödemine ilerler. Kritik nörolojik kural ise kronik hiponatreminin sodyum düzeyini çok hızlı düzeltmekten kaçınmaktır (özmotik demiyelinizasyon sendromu riski!).',
    summaryEn:
      'SSRIs, SNRIs, and voltage-gated sodium-channel antiseizure drugs—especially oxcarbazepine and carbamazepine—frequently induce the Syndrome of Inappropriate Antidiuretic Hormone Secretion (SIADH). Mild-to-moderate hyponatremia (125–133 mmol/L) subtly mimics worsening depression, fatigue, attentional fog, and unexplained falls in older adults, whereas severe or acute drops (<120 mmol/L) precipitate delirium, seizures, and coma. Conversely, overly rapid correction of chronic hyponatremia risks catastrophic osmotic demyelination syndrome (ODS).',
    neurobiologyTr:
      'Serotonin ve sodyum kanal düzenleyici antiepileptiklerin hipotalamik supraoptik/paraventriküler çekirdeklerde vazopressin (ADH) salımını artırması ve renal toplayıcı kanallarda V2 reseptör/akuaporin-2 duyarlılığını yükseltmesi.',
    neurobiologyEn:
      'Serotonergic stimulation and carbamazepine/oxcarbazepine potentiation of central arginine vasopressin (ADH) release and renal collecting-duct V2/aquaporin-2 expression drive free-water retention.',
    clinicalFeaturesTr: [
      'En yüksek riskli ilaçlar: Okskarbazepin (karbamazepinden bile yüksek!), karbamazepin, tüm SSRI’lar ve venlafaksin/duloksetin (özellikle yaşlı, kadın, düşük kilolu ve eş zamanlı tiazid diüretik alanlarda!).',
      'Zaman penceresi: SSRI’a bağlı SIADH en sık ilk 2–4 haftada gelişir; buna karşılık okskarbazepin/karbamazepin hiponatremisi kronik kullanımda herhangi bir ayda ortaya çıkabilir.',
      'Gizli taklitçi — Primer polidipsi: Kronik şizofreni hastalarında aşırı su içmeye ("psikojenik polidipsi") bağlı dilüsyonel hiponatremide idrar ozmolalitesi çok DÜŞÜKTÜR (<100 mOsm/kg); SIADH’ta ise yüksek (>100 mOsm/kg) ve idrar sodyumu >30 mmol/L’dir.'
    ],
    clinicalFeaturesEn: [
      'Highest-risk offenders: oxcarbazepine (higher rate than carbamazepine), carbamazepine, SSRIs, and SNRIs—especially in older women, low body weight, or concomitant thiazide diuretic users.',
      'SSRI-induced SIADH clusters within the first 2–4 weeks of initiation, whereas carbamazepine/oxcarbazepine hyponatremia can emerge months into stable therapy.',
      'Key lab distinction: primary psychogenic polydipsia produces maximally dilute urine (<100 mOsm/kg), whereas SIADH exhibits inappropriately concentrated urine (>100 mOsm/kg) and urine Na >30 mmol/L.'
    ],
    differentialDiagnosisTr: [
      'Psikojenik polidipsi (şizofreni ilişkili aşırı su alımı)',
      'Kalp yetmezliği, siroz (hipervolemik) veya dehidratasyon/kusma (hipovolemik hiponatremi — SIADH övolemiktir!)',
      'Adrenal yetmezlik veya ağır hipotiroidizm (SIADH tanısı öncesi dışlanmalıdır!)'
    ],
    differentialDiagnosisEn: [
      'Primary psychogenic polydipsia in chronic psychosis',
      'Hypovolemic (diuretic/GI loss) or hypervolemic (heart failure/cirrhosis) hyponatremia—SIADH is strictly euvolemic',
      'Adrenal insufficiency or severe hypothyroidism (must exclude before diagnosing SIADH)'
    ],
    workupAndBiomarkersTr: [
      'Serum sodyum + serum ozmolalitesi (gerçek hipoosmolalite doğrulama) + spot idrar ozmolalitesi ve idrar sodyumu + tiroid/kortizol dışlaması.',
      'Yaşlı hastada SSRI başlandıktan 2–4 hafta sonra kontrol sodyum bakılması yüksek maliyet-etkin koruma sağlar.'
    ],
    workupAndBiomarkersEn: [
      'Paired serum/urine osmolality, urine sodium, volume-status exam, plus TSH and morning cortisol.',
      'Check serum sodium 2–4 weeks after starting an SSRI/SNRI or oxcarbazepine in adults ≥65 years or concomitant thiazide users.'
    ],
    redFlagsTr: [
      'KRONİK HİPONATREMİDE ALTIN GÜVENLİK SINIRI: Sodyum düzeltme hızı 24 saatte ≤8 mmol/L’yi aşmamalıdır (yüksek riskte ≤4–6 mmol/L); hızlı düzeltme santral pontin/ekstrapontin miyelinolize (ODS — kuadriparezi, kilitli kalma sendromu!) yol açar!',
      'Nöbet, koma veya kusma gibi ağır akut nörolojik bulgular varsa acil tıpta kontrollü %3 hipertonik salin protokolü uygulanır.'
    ],
    redFlagsEn: [
      'OSMOTIC DEMYELINATION GUARDRAIL: Limit correction of chronic (>48h) hyponatremia to ≤8 mmol/L in 24 hours (even stricter ≤4–6 mmol/L in malnutrition/alcoholism) to prevent central pontine myelinolysis.',
      'Severe symptomatic hyponatremia (seizures, obtundation) requires emergency controlled 3% hypertonic saline protocols rather than psychiatric ward observation.'
    ],
    managementHierarchyTr: [
      '1. Suçlu ilacı (SSRI/SNRI veya okskarbazepin/karbamazepin) durdur ve tiazid varsa kes; övolemik hafif-orta vakada sıvı kısıtlaması (800–1000 mL/gün) uygula.',
      '2. Psikiyatrik nüksü önlemek için daha düşük SIADH riskli alternatiflere geç (depresyonda mirtazapin veya bupropion — yine de başlangıçta sodyum izle!; epilepsi/duygudurumda lamotrijin/levetirasetam/valproat SIADH riski çok daha düşüktür).',
      '3. Tüm hastalar stabilleşene kadar seri sodyum takibi yap.'
    ],
    managementHierarchyEn: [
      '1. Discontinue the culprit psychotropic/ASM (and any offending thiazide) and institute structured fluid restriction in stable mild-to-moderate SIADH.',
      '2. Transition to lower-SIADH alternatives when ongoing therapy is required (e.g., mirtazapine or bupropion with sodium recheck for depression; lamotrigine or levetiracetam in place of oxcarbazepine).',
      '3. Monitor serial serum sodium closely during both recovery and re-challenge.'
    ],
    clinicalPearlsTr: [
      'Bir hastada bir SSRI ile SIADH geliştiyse diğer SSRI’larda da çapraz SIADH riski yüksektir — aynı gruptan rastgele başka bir SSRI’a geçmek yerine mekanizma değiştirmek (ör. mirtazapin/bupropion) çoğu kez daha güvenlidir.',
      'Depresyonu "düzelmeyen" veya antidepresan başlandıktan sonra daha halsiz ve unutkan hale gelen yaşlı hastada ilk bakılacak laboratuvarlardan biri serum sodyumudur.'
    ],
    clinicalPearlsEn: [
      'SIADH represents a class tendency across SSRIs and SNRIs; switching directly to another SSRI frequently recurs—prefer non-SSRI alternatives when clinically appropriate.',
      'Worsening lethargy, unsteadiness, and falls 2 weeks after starting an antidepressant in an older adult should immediately prompt a serum sodium check.'
    ],
    icdDsmFramingTr: 'Avrupa Endokrinoloji/Nefroloji Hiponatremi Kılavuzu & Psikotrop Güvenliği · ICD-11: 5C70',
    icdDsmFramingEn: 'European Hyponatremia Clinical Practice Guideline & Psychotropic Safety · ICD-11: 5C70.1',
    references: [
      'Spasovski G et al. — Clinical practice guideline on diagnosis and treatment of hyponatraemia (European Journal of Endocrinology)',
      'De Picker L et al. — Antidepressants and the risk of hyponatremia: a class-by-class review of literature'
    ],
    crossLinks: [
      { labelTr: 'Geri Döndürülebilir Demans Paneli', labelEn: 'Reversible Dementia Workup', portal: 'neuropsychiatry', targetId: 'np-k8' },
      { labelTr: 'Reçeteleme Asistanı', labelEn: 'Prescribing Assistant', portal: 'prescribing_assistant' }
    ]
  }
];
