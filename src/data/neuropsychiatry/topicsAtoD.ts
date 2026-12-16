import type { NeuropsychTopic } from './types';

export const NEUROPSYCH_TOPICS_A_TO_D: NeuropsychTopic[] = [
  // =========================================================================
  // CATEGORY A — Neurodegenerative & Cognitive Neuropsychiatry (8 topics)
  // =========================================================================
  {
    id: 'np-a1',
    categoryId: 'A',
    code: 'A.01',
    trSlug: 'alzheimer-hastaligi-noropsikiyatrik-belirtiler',
    enSlug: 'neuropsychiatric-symptoms-alzheimer-disease',
    titleTr: 'Alzheimer Hastalığında Nöropsikiyatrik Belirtiler (BPSD)',
    titleEn: 'Neuropsychiatric Symptoms in Alzheimer Disease (BPSD)',
    subtitleTr: 'Apati, depresyon, ajitasyon, sanrısal yanlış tanıma ve antipsikotik risk yönetimi',
    subtitleEn: 'Apathy, depression, agitation, misidentification delusions, and antipsychotic risk management',
    summaryTr:
      'Alzheimer hastalığında (AH) bilişsel yıkıma eşlik eden davranışsal ve psikolojik belirtiler (BPSD) hastalık seyri boyunca %80’in üzerinde görülür. Erken dönemde apati ve depresif semptomlar ön plandayken, orta-ileri evrelerde ajitasyon, sirkadiyen tersinme ve misidentification sanrıları bakım yükünü belirleyen temel etkenler haline gelir.',
    summaryEn:
      'Behavioral and psychological symptoms of dementia (BPSD) affect over 80% of patients with Alzheimer disease (AD) across the disease trajectory. Early stages frequently present with apathy and depressive symptoms, whereas moderate-to-advanced stages feature agitation, sundowning, and misidentification delusions that drive institutionalization.',
    neurobiologyTr:
      'Entorinal korteks ve hipokampusta amiloid-beta ve hiperfosforile tau birikiminin yanı sıra bazal ön beyin kolinerjik projeksiyonları (Meynert nükleus bazalis), lokus seruleus noradrenerjik çekirdeği ve dorsal rafe serotonerjik çekirdeğindeki erken dejenerasyon davranışsal belirtilerden sorumludur.',
    neurobiologyEn:
      'Alongside entorhinal-hippocampal amyloid-beta and hyperphosphorylated tau pathology, early degeneration of basal forebrain cholinergic projections (nucleus basalis of Meynert), locus coeruleus noradrenergic neurons, and dorsal raphe serotonergic pathways underlies behavioral dysregulation.',
    clinicalFeaturesTr: [
      'Apati: En sık BPSD belirtisi; duygusal küntleşme ve kendiliğinden başlatma azalması (depresyondan suçluluk ve disfori yokluğuyla ayrılır).',
      'Kapsamlı yanlış tanıma sendromları: Capgras fenomeni, ayna işareti ve yabancılaşma.',
      'Akşam ajitasyonu (sundowning): Geç öğleden sonra artan konfüzyon, amaçsız gezinme ve irritabilite.'
    ],
    clinicalFeaturesEn: [
      'Apathy: Most prevalent BPSD symptom; reduced goal-directed behavior without prominent sadness, guilt, or vegetative dysphoria.',
      'Delusional misidentification syndromes: Capgras syndrome, mirror sign, and phantom boarder beliefs.',
      'Sundowning and agitation: Late-afternoon circadian escalation of confusion, pacing, and vocal or motor restlessness.'
    ],
    differentialDiagnosisTr: [
      'Süperempoze deliryum (üriner enfeksiyon, konstipasyon, ağrı, yeni antikolinerjik maruziyeti)',
      'Geç başlangıçlı majör depresif bozukluk ("psödodemans" fenotipi)',
      'Lewy cisimcikli demans (görsel halüsinasyonlar ve antipsikotik aşırı duyarlılığı)'
    ],
    differentialDiagnosisEn: [
      'Superimposed delirium triggered by infection, constipation, pain, or new anticholinergic burden',
      'Late-onset major depressive episode with prominent cognitive slowing',
      'Dementia with Lewy bodies (early well-formed visual hallucinations and neuroleptic sensitivity)'
    ],
    workupAndBiomarkersTr: [
      'Ağrı, enfeksiyon, metabolik bozukluk ve ilaç yan etkilerinin sistematik tıbbi taraması',
      'Yapısal beyin MRI (medial temporal lob atrofisi) ve temel laboratuvar (TSH, B12, folat, kalsiyum, elektrolitler)'
    ],
    workupAndBiomarkersEn: [
      'Structured somatic screen for occult pain, urinary/respiratory infection, dehydration, and polypharmacy',
      'Structural MRI assessing medial temporal atrophy plus metabolic panel (TSH, B12, folate, calcium, electrolytes)'
    ],
    redFlagsTr: [
      'Saatler/günler içinde akut davranış değişikliği: Aksi kanıtlanana kadar deliryum kabul edilmelidir.',
      'Antipsikotiklere bağlı serebrovasküler olay ve tüm nedenlere bağlı mortalite artışı (FDA/EMA uyarısı).'
    ],
    redFlagsEn: [
      'Acute behavioral shift over hours to days: treat as delirium until proven otherwise.',
      'Elevated risk of cerebrovascular events and all-cause mortality with antipsychotics in dementia (FDA/EMA boxed warnings).'
    ],
    managementHierarchyTr: [
      'Birinci basamak: Non-farmakolojik davranışsal müdahaleler (çevresel düzenleme, bakımveren eğitimi, DICE/ABC analizi, müzik ve ışık terapisi).',
      'Temel bilişsel tedavi optimizasyonu: Kolinesteraz inhibitörleri (donepezil, rivastigmin, galantamin) ve memantin BPSD yükünü hafifletebilir.',
      'Şiddetli tehlike oluşturan ajitasyon/psikozda yalnızca kısa süreli, en düşük etkili dozda atipik antipsikotik (ör. risperidon veya brekspiprazol—ülke onayına göre) belgelenmiş yarar-risk onayı ve 6–12 haftada azaltma planıyla uygulanır.'
    ],
    managementHierarchyEn: [
      'First-line: Non-pharmacological behavioral interventions (environmental modification, caregiver coaching, structured DICE/ABC triggers, pain relief).',
      'Optimize baseline cognition: Cholinesterase inhibitors and memantine modestly attenuate apathy and agitation.',
      'Reserve antipsychotics strictly for severe distress or imminent safety risk at the lowest effective dose (e.g., short-term risperidone or region-approved agents) with documented risk discussion and scheduled taper review within 6–12 weeks.'
    ],
    clinicalPearlsTr: [
      'Depresyon için SSRI seçerken antikolinerjik yükü yüksek paroksetin ve EKG’de QTc doza bağımlı uzatan yüksek doz sitalopramdan kaçınılır; sertralin daha güvenli profillidir (ancak antidepresanların demans depresyonunda etkinliği sınırlıdır).',
      'Demanslı hastada "ajitasyon" çoğu zaman ifade edilemeyen ağrı, kabızlık veya aşırı uyaran sonucudur.'
    ],
    clinicalPearlsEn: [
      'Avoid strongly anticholinergic agents (e.g., paroxetine, tricyclics) and high-dose citalopram QTc risk; evaluate non-pharmacological pain/comfort drivers before starting psychotropics.',
      'In advanced AD, vocal agitation is frequently an unvoiced expression of pain, fecal impaction, or sensory overload.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Alzheimer Hastalığına Bağlı Majör/Hafif Nörobilişsel Bozukluk (Davranışsal Bozukluk ile) · ICD-11: 6D80',
    icdDsmFramingEn: 'DSM-5-TR: Major/Mild Neurocognitive Disorder Due to Alzheimer Disease with Behavioral Disturbance · ICD-11: 6D80',
    references: [
      'NICE Guideline NG97 — Dementia: assessment, management and support for people living with dementia and their carers',
      'APA Practice Guideline on the Use of Antipsychotics to Treat Agitation or Psychosis in Patients With Dementia',
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Dementia & BPSD section',
      'https://www.nice.org.uk/guidance/ng97'
    ],
    crossLinks: [
      { labelTr: 'Deliryum Monografı', labelEn: 'Delirium Clinical Guide', portal: 'professional', section: 'disorders', targetId: 'delirium' },
      { labelTr: 'Risperidon Monografı', labelEn: 'Risperidone Monograph', portal: 'professional', section: 'treatments', targetId: 'risperidone' }
    ]
  },
  {
    id: 'np-a2',
    categoryId: 'A',
    code: 'A.02',
    trSlug: 'frontotemporal-demans-psikiyatrik-taklit',
    enSlug: 'frontotemporal-dementia-psychiatric-mimic',
    titleTr: 'Frontotemporal Demans (bvFTD / PPA) ve Psikiyatrik Taklitler',
    titleEn: 'Frontotemporal Dementia (bvFTD / PPA) & Psychiatric Mimics',
    subtitleTr: 'Erken başlangıçlı kişilik değişimi, disinhibisyon, C9orf72 psikozu ve fenokopi sendromu',
    subtitleEn: 'Early-onset personality change, disinhibition, C9orf72 psychosis, and phenocopy syndrome',
    summaryTr:
      'Davranışsal varyant frontotemporal demans (bvFTD), 65 yaş altı demansların önde gelen nedenlerinden biridir ve ilk başvuru yıllarında yaklaşık %50 oranında bipolar bozukluk, geç başlangıçlı şizofreni veya majör depresyon tanısı alır. Bellek başlangıçta görece korunurken sosyal biliş, empati ve yürütücü kontrol hızla bozulur.',
    summaryEn:
      'Behavioral variant frontotemporal dementia (bvFTD) is a leading cause of young-onset dementia and is initially misdiagnosed as primary psychiatric illness—bipolar disorder, depression, or late-onset schizophrenia—in nearly half of cases. Episodic memory is relatively spared early while social cognition, empathy, and inhibitory control decline.',
    neurobiologyTr:
      'Anterior insula ve anterior singulat kortekste Von Economo nöronlarının selektif kaybıyla karakterize fokal frontotemporal lobar dejenerasyon (FTLD-tau, FTLD-TDP43 veya FUS). C9orf72 hekzanükleotid tekrar genişlemesi psikotik ve katatonik prodromlarla güçlü ilişkilidir.',
    neurobiologyEn:
      'Selective degeneration of salience-network hubs—especially von Economo neurons in the anterior insula and dorsal anterior cingulate—driven by tau, TDP-43, or FUS proteinopathies. C9orf72 repeat expansions frequently present with prominent psychotic or catatonic prodromes.',
    clinicalFeaturesTr: [
      'Sosyal disinhibisyon, uygunsuz şakalar, empati kaybı ve kuralları ihlal eden dürtüsel kararlar.',
      'Apati/atalet ile sterotipik, yineleyici ritüeller ve hiperoralite (tatlı tercihi, aşırı yeme).',
      'Primer progresif afazi (PPA) alt tipleri: Akıcı olmayan/agrammatik, semantik ve logopenik varyantlar.'
    ],
    clinicalFeaturesEn: [
      'Early behavioral disinhibition, loss of sympathy/empathy, and socially inappropriate impulsivity.',
      'Profound apathy alternating with perseverative, compulsive rituals and hyperorality or sweet-food craving.',
      'Primary progressive aphasia (PPA) variants: nonfluent/agrammatic, semantic, and logopenic phenotypes.'
    ],
    differentialDiagnosisTr: [
      'Geç başlangıçlı bipolar mani veya hipomani',
      'Geç başlangıçlı majör depresyon veya şizofreni spektrumu',
      'bvFTD fenokopi sendromu (progresif atrofi ve FDG-PET hipometabolizması olmayan durağan seyir)'
    ],
    differentialDiagnosisEn: [
      'Late-onset bipolar mania or atypical major depression',
      'Very-late-onset schizophrenia-like psychosis',
      'Non-progressive bvFTD phenocopy syndrome lacking MRI progression or FDG-PET hypometabolism'
    ],
    workupAndBiomarkersTr: [
      'Yüksek çözünürlüklü beyin MRI (asimetrik frontal ve/veya anterior temporal atrofi) ve FDG-PET (hipometabolizma)',
      'Aile öyküsünde erken demans veya ALS varsa genetik danışmanlık (C9orf72, GRN, MAPT); motor nöron bulguları için EMG'
    ],
    workupAndBiomarkersEn: [
      'Structural MRI evaluating frontal and anterior temporal lobar atrophy plus brain FDG-PET when MRI is equivocal',
      'Targeted genetic counseling (C9orf72, GRN, MAPT) if family history includes young-onset dementia or ALS; assess motor neuron signs'
    ],
    redFlagsTr: [
      '45–65 yaş aralığında yeni başlayan, geçmiş öyküsüz ağır kişilik değişimi ve iş/sosyal çöküş.',
      'Duygudurum veya psikoz belirtilerine eşlik eden erken disfaji, fasikülasyon veya kas güçsüzlüğü (FTD-ALS).'
    ],
    redFlagsEn: [
      'De novo midlife personality erosion, financial recklessness, or empathy loss without prior psychiatric history.',
      'Co-occurring fasciculations, bulbar dysarthria, or weakness indicating FTD-ALS spectrum.'
    ],
    managementHierarchyTr: [
      'Kolinesteraz inhibitörleri bvFTD’de tipik olarak yararsızdır ve ajitasyonu/disinhibisyonu paradoksal olarak artırabilir.',
      'Disinhibisyon, kompulsif davranış ve irritabilite için SSRI’lar (sertralin, sitalopram) veya düşük doz trazodon davranışsal yükü azaltabilir.',
      'Yapılandırılmış günlük rutin, finansal/sürücü güvenliği planlaması ve genetik/bakımveren desteği temeldir.'
    ],
    managementHierarchyEn: [
      'Avoid cholinesterase inhibitors in bvFTD unless mixed AD pathology is established, as they may worsen agitation.',
      'SSRIs or low-dose trazodone can modestly reduce disinhibition, compulsions, and irritability.',
      'Prioritize structured behavioral routines, early driving/financial capacity safeguards, and caregiver support.'
    ],
    clinicalPearlsTr: [
      'Birçok bvFTD hastasında klasik bellek taramaları başlangıçta normal kalabilir; sosyal biliş ve yürütücü işlev bozukluğu asıl ipucudur.',
      'C9orf72 taşıyıcılarında paranoid veya bizar somatik sanrılar motor/bilişsel yıkımdan yıllar önce ortaya çıkabilir.'
    ],
    clinicalPearlsEn: [
      'Standard memory-focused screening may remain near-normal early in bvFTD while real-world social judgment deteriorates sharply.',
      'Bizarre somatic delusions or late-onset psychosis with family ALS/dementia strongly warrants C9orf72 evaluation.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Frontotemporal Nörobilişsel Bozukluk · ICD-11: 6D83',
    icdDsmFramingEn: 'DSM-5-TR: Major/Mild Frontotemporal Neurocognitive Disorder · ICD-11: 6D83',
    references: [
      'Rascovsky K et al. — International Behavioural Variant FTD Criteria Consortium (FTDC)',
      'Gorno-Tempini ML et al. — Classification of primary progressive aphasia and its variants',
      'DSM-5-TR (APA, 2022) — Frontotemporal Neurocognitive Disorder'
    ],
    crossLinks: [
      { labelTr: 'Bipolar Bozukluk', labelEn: 'Bipolar Disorder', portal: 'professional', section: 'disorders', targetId: 'bipolar' },
      { labelTr: 'Trazodon Monografı', labelEn: 'Trazodone Monograph', portal: 'professional', section: 'treatments', targetId: 'trazodone' }
    ]
  },
  {
    id: 'np-a3',
    categoryId: 'A',
    code: 'A.03',
    trSlug: 'lewy-cisimcikli-demans-ve-noroleptik-duyarlilik',
    enSlug: 'dementia-with-lewy-bodies-neuroleptic-sensitivity',
    titleTr: 'Lewy Cisimcikli Demans (DLB), Görsel Halüsinasyonlar ve Nöroleptik Duyarlılık',
    titleEn: 'Dementia with Lewy Bodies: Hallucinations & Neuroleptic Sensitivity',
    subtitleTr: 'Dalgalanan biliş, RBD, erken parkinsonizm ve tehlikeli D2 blokajı reaksiyonları',
    subtitleEn: 'Fluctuating cognition, RBD, early parkinsonism, and life-threatening D2 blockade reactions',
    summaryTr:
      'Lewy cisimcikli demans (DLB), Alzheimer hastalığından sonra ikinci en sık nörodejeneratif demanstır. İyi şekillenmiş erken görsel halüsinasyonlar, belirgin dikkat dalgalanmaları, REM uyku davranış bozukluğu (RBD) ve spontan parkinsonizm dört çekirdek klinik özelliği oluşturur.',
    summaryEn:
      'Dementia with Lewy bodies (DLB) is the second most common neurodegenerative dementia. Its four core clinical features are fluctuating cognition and alertness, recurrent well-formed visual hallucinations, REM sleep behavior disorder (RBD), and spontaneous parkinsonism.',
    neurobiologyTr:
      'Kortikal ve beyin sapı nöronlarında alfa-sinüklein agregatları (Lewy cisimcikleri) ile striatal dopaminerjik kayıp ve Alzheimer hastalığından dahi belirgin kolinerjik defisit birlikte bulunur.',
    neurobiologyEn:
      'Widespread cortical and brainstem alpha-synuclein aggregates (Lewy bodies) combine with nigrostriatal dopaminergic loss and a cortical cholinergic deficit often even more profound than in AD.',
    clinicalFeaturesTr: [
      'Erken dönemde ayrıntılı, sessiz ve renkli görsel halüsinasyonlar (insanlar, çocuklar, hayvanlar).',
      'Saatler/günler içinde uyanıklık ve dikkatte dramatik dalgalanmalar ("kafası açılıp kapanıyor" öyküsü).',
      'Otonom disfonksiyon (ortostatik hipotansiyon, düşmeler, kabızlık) ve REM uyku davranış bozukluğu.'
    ],
    clinicalFeaturesEn: [
      'Early recurrent, detailed visual hallucinations (people, animals) often initially accompanied by preserved insight.',
      'Marked fluctuations in arousal, attention, and alertness mimicking intermittent delirium.',
      'Autonomic instability (orthostatic hypotension, unexplained syncope/falls) and dream-enactment behavior (RBD).'
    ],
    differentialDiagnosisTr: [
      'Parkinson hastalığı demansı (1-yıl kuralı: PDD’de motor bulgular demanstan >=1 yıl önce başlar)',
      'Deliryum (dikkat dalgalanması ve görsel halüsinasyon örtüşmesi nedeniyle)',
      'Charles Bonnet sendromu (belirgin görme kaybı + korunmuş bilişsel işlev)'
    ],
    differentialDiagnosisEn: [
      'Parkinson disease dementia (clinically separated by the operational 1-year rule of motor-before-cognitive onset)',
      'Acute/subacute delirium',
      'Charles Bonnet syndrome (visual release hallucinations with intact cognition)'
    ],
    workupAndBiomarkersTr: [
      'Polisomnografi (REM uykusunda atoni kaybı doğrulaması)',
      'DaTscan (123I-FP-CIT SPECT: azalmış striatal dopamin taşıyıcı tutulumu) ve miyokardiyal 123I-MIBG sintigrafisi'
    ],
    workupAndBiomarkersEn: [
      'Polysomnography confirming REM sleep without atonia when RBD history is equivocal',
      'Dopamine transporter SPECT (DaTscan showing reduced striatal uptake) or cardiac MIBG scintigraphy'
    ],
    redFlagsTr: [
      'Şiddetli nöroleptik aşırı duyarlılığı: Haloperidol, risperidon veya olanzapin sonrası saatler/günler içinde ağır rijidite, otonom çöküş, konfüzyon ve yüksek mortalite riski.',
      'Antikolinerjik ilaçlar DLB’de deliryumu şiddetle tetikler.'
    ],
    redFlagsEn: [
      'Severe neuroleptic sensitivity: high-potency D2 blockers (e.g., haloperidol, risperidone) can precipitate irreversible parkinsonism, NMS-like autonomic collapse, and increased mortality.',
      'Anticholinergic medications markedly exacerbate confusion and hallucinations in DLB.'
    ],
    managementHierarchyTr: [
      'Birinci basamak: Kolinesteraz inhibitörleri (özellikle rivastigmin ve donepezil) hem bilişi hem görsel halüsinasyonları azaltmada çok etkilidir.',
      'Nöroleptiklerden kaçınma ilkesi: Tüm klasik antipsikotikler kontrendike kabul edilmelidir; psikoz şiddetliyse ve farmakoterapi zorunluysa düşük doz ketiapin veya klozapin (ANC takibiyle) ya da onaylı bölgelerde pimavanserin uzman gözetiminde düşünülür.',
      'RBD için yatak güvenliği önlemleri, melatonin veya düşük doz klonazepam (düşme/solunum riski tartılarak).'
    ],
    managementHierarchyEn: [
      'First-line: Cholinesterase inhibitors (rivastigmine, donepezil) substantially improve both attention fluctuations and visual hallucinations.',
      'Strict D2-antagonist avoidance: Avoid typical antipsychotics and risperidone/olanzapine; if pharmacotherapy for distressing psychosis is unavoidable, specialist low-dose quetiapine, clozapine (with ANC monitoring), or pimavanserin may be considered.',
      'Manage RBD with bedroom safety modifications and melatonin (caution with clonazepam due to falls/apnea).'
    ],
    clinicalPearlsTr: [
      'Acil servise görsel halüsinasyon ve dalgalanan konfüzyonla gelen yaşlı hastada haloperidol uygulamadan önce RBD ve parkinsonizm mutlaka sorgulanmalıdır.',
      'Görsel halüsinasyon hasta için korkutucu değilse ve içgörü korunmuşsa farmakolojik tedavi gerekmeyebilir.'
    ],
    clinicalPearlsEn: [
      'Always screen for dream-enactment behavior and subtle bradykinesia before administering haloperidol to an older adult presenting with visual hallucinations.',
      'Non-distressing visual hallucinations with preserved insight often require reassurance rather than antipsychotic exposure.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Lewy Cisimcikli Majör/Hafif Nörobilişsel Bozukluk · ICD-11: 6D82',
    icdDsmFramingEn: 'DSM-5-TR: Major/Mild Neurocognitive Disorder with Lewy Bodies · ICD-11: 6D82',
    references: [
      'McKeith IG et al. — Fourth Consensus Report of the DLB Consortium',
      'NICE Guideline NG97 — Dementia with Lewy Bodies pharmacotherapy recommendations',
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Lewy Body Dementia warnings'
    ],
    crossLinks: [
      { labelTr: 'Klozapin Monografı', labelEn: 'Clozapine Monograph', portal: 'professional', section: 'treatments', targetId: 'clozapine' },
      { labelTr: 'Ketiapin Monografı', labelEn: 'Quetiapine Monograph', portal: 'professional', section: 'treatments', targetId: 'quetiapine' }
    ]
  },
  {
    id: 'np-a4',
    categoryId: 'A',
    code: 'A.04',
    trSlug: 'vaskuler-bilissel-bozukluk-ve-demans',
    enSlug: 'vascular-cognitive-impairment-and-dementia',
    titleTr: 'Vasküler Bilişsel Bozukluk ve Subkortikal Vasküler Demans',
    titleEn: 'Vascular Cognitive Impairment & Subcortical Vascular Dementia',
    subtitleTr: 'Yürütücü işlev yavaşlaması, apati, yürüme apraksisi ve basamaklı klinik seyir',
    subtitleEn: 'Executive slowing, apathy, gait disturbance, and stepwise or progressive course',
    summaryTr:
      'Vasküler bilişsel bozukluk (VCI), hafif bilişsel etkilenmeden subkortikal iskemik vasküler demansa kadar uzanan heterojen bir spektrumdur. Alzheimer hastalığının aksine erken epizodik bellek silinmesinden ziyade işlemleme hızında yavaşlama, yürütücü disfonksiyon, apati ve duygusal labilite ön plandadır.',
    summaryEn:
      'Vascular cognitive impairment (VCI) spans mild vascular neurocognitive disorder to subcortical ischemic vascular dementia (Binswanger spectrum). Unlike typical AD, early deficits cluster around processing speed, set-shifting, apathy, gait unsteadiness, and emotional lability rather than rapid memory decay.',
    neurobiologyTr:
      'Multi-infarkt kortikal lezyonlar, stratejik tekli infarktlar (talamus, kaudat, angular girus) veya kronik hipertansiyon ve arteriyoloskleroza bağlı yaygın derin beyaz madde hiperintensiteleri ile laküner infarktların frontal-subkortikal devreleri kesintiye uğratması.',
    neurobiologyEn:
      'Disruption of frontal-subcortical networks by cortical multi-infarcts, strategic single infarcts (thalamus, caudate, genu of internal capsule), or confluent periventricular white matter hyperintensities and lacunes from arteriolosclerosis.',
    clinicalFeaturesTr: [
      'Psikomotor yavaşlama, planlama/sıralama güçlüğü ve ipucu verildiğinde bellek performansının düzelmesi (geri çağırma defisiti).',
      'Küçük adımlı vasküler yürüyüş bozukluğu, sık idrara çıkma ve psödobulber duygulanım.',
      'Kortikal inme öyküsüyle uyumlu basamaklı kötüleşme veya subkortikal formda sinsi ilerleme.'
    ],
    clinicalFeaturesEn: [
      'Cognitive slowing and retrieval-pattern memory impairment (improved performance with semantic cues).',
      'Lower-body parkinsonism/magnetic gait, urinary urgency, and pseudobulbar lability.',
      'Stepwise deterioration in multi-infarct patterns or insidious progression in subcortical small-vessel disease.'
    ],
    differentialDiagnosisTr: [
      'Mikst demans (Alzheimer + serebrovasküler patoloji birlikteliği)',
      'Normal basınçlı hidrosefali (NPH: ventrikülomegali + belirgin yürüme ve idrar triadı)',
      'Primer vasküler depresyon'
    ],
    differentialDiagnosisEn: [
      'Mixed dementia (coexisting Alzheimer and cerebrovascular pathology)',
      'Normal pressure hydrocephalus (ventriculomegaly out of proportion to sulcal atrophy)',
      'Late-onset depression with subcortical white matter burden'
    ],
    workupAndBiomarkersTr: [
      'Beyin MRI (FLAIR beyaz madde yükü Fazekas skoru, T2*/SWI mikrokanamalar, difüzyon/lakünler)',
      'Vasküler risk profili: Kan basıncı izlemi, HbA1c, lipid paneli, EKG/atriyal fibrilasyon taraması'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI with FLAIR (Fazekas white-matter grading), T2*/SWI (cerebral microbleeds), and lacunar assessment',
      'Vascular risk panel: ambulatory BP, HbA1c, lipid profile, ECG/rhythm screen for atrial fibrillation'
    ],
    redFlagsTr: [
      'MRI’da lobar mikrokanamalar veya yüzeyel siderozis: Serebral amiloid anjiyopati (CAA) açısından antikoagülan ve anti-amiloid tedavilerde kanama riski.',
      'Fokal motor/duyusal defisitin akut eklenmesi.'
    ],
    redFlagsEn: [
      'Strictly lobar microbleeds or superficial siderosis on SWI: cerebral amyloid angiopathy (CAA) bleeding hazard.',
      'Sudden focal neurological deficit indicating recurrent acute ischemia.'
    ],
    managementHierarchyTr: [
      'Temel strateji sekonder inme önlemedir: Kontrollü kan basıncı hedefleri, antiplatelet/antikoagülan endikasyon yönetimi, statin ve yaşam tarzı müdahalesi.',
      'Saf vasküler demansta kolinesteraz inhibitörlerinin ruhsat durumu ülkelere göre değişir; mikst AD-vasküler olgularda yararlıdır.',
      'Vasküler depresyonda düşük antikolinerjik yüklü SSRI’lar tercih edilir; düşme ve hiponatremi izlenir.'
    ],
    managementHierarchyEn: [
      'Cornerstone is secondary vascular prevention: individualized blood pressure targets, antiplatelet/anticoagulant management, lipid control, and smoking cessation.',
      'Cholinesterase inhibitors and memantine show modest benefit mainly in mixed AD-vascular pathology.',
      'Treat comorbid depression with low-anticholinergic SSRIs while monitoring orthostasis and hyponatremia.'
    ],
    clinicalPearlsTr: [
      'İleri yaşta beyaz madde yükü yüksek hastalarda ani yoğun tansiyon düşüşleri perfüzyonu bozarak bilişsel sislenmeyi artırabilir.',
      'İpucu verildiğinde hatırlayan ancak spontan hatırlayamayan hasta profili hipokampal değil frontal-subkortikal disfonksiyonu işaret eder.'
    ],
    clinicalPearlsEn: [
      'Avoid overly abrupt hypotension in frail elderly patients with severe subcortical white matter disease due to watershed hypoperfusion risk.',
      'Recognition memory preserved relative to free recall points toward subcortical retrieval dysfunction rather than pure hippocampal amnesia.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Vasküler Nörobilişsel Bozukluk · ICD-11: 6D81',
    icdDsmFramingEn: 'DSM-5-TR: Major/Mild Vascular Neurocognitive Disorder · ICD-11: 6D81',
    references: [
      'Skrobot OA et al. — Vascular Impairment of Cognition Classification Consensus Study (VICCCS)',
      'AHA/ASA Scientific Statement on Vascular Contributions to Cognitive Impairment and Dementia',
      'DSM-5-TR (APA, 2022) — Vascular Neurocognitive Disorder'
    ],
    crossLinks: [
      { labelTr: 'Vasküler Depresyon Hipotezi', labelEn: 'Vascular Depression Hypothesis', portal: 'neuropsychiatry', targetId: 'b3' },
      { labelTr: 'LabAtlas: HbA1c & Lipid', labelEn: 'LabAtlas: Metabolic Panel', portal: 'lab_atlas' }
    ]
  },
  {
    id: 'np-a5',
    categoryId: 'A',
    code: 'A.05',
    trSlug: 'parkinson-hastaligi-demansi',
    enSlug: 'parkinson-disease-dementia',
    titleTr: 'Parkinson Hastalığı Demansı (PDD)',
    titleEn: 'Parkinson Disease Dementia (PDD)',
    subtitleTr: 'Uzun süreli motor hastalık zemininde gelişen yürütücü çöküş, apati ve psikoz',
    subtitleEn: 'Subcortical-executive decline, apathy, and psychosis emerging after established motor PD',
    summaryTr:
      'Parkinson hastalığının 10–15 yıllık seyri içinde hastaların önemli bir bölümünde Parkinson hastalığı demansı (PDD) gelişir. Klinik olarak demansın iyi belgelenmiş idiyopatik Parkinson hastalığı tanısından en az 1 yıl sonra ortaya çıkmasıyla DLB’den ayırt edilir.',
    summaryEn:
      'Over a 10- to 15-year course of idiopathic Parkinson disease (PD), a substantial proportion of patients develop Parkinson disease dementia (PDD). Operationally, dementia onset occurring at least one year after established motor parkinsonism distinguishes PDD from DLB.',
    neurobiologyTr:
      'Braak evrelemesine göre beyin sapından limbik ve neokortikal alanlara yayılan alfa-sinüklein patolojisi, nükleus bazalis Meynert kolinerjik kaybı ve eşlik eden amiloid-beta ko-patolojisi.',
    neurobiologyEn:
      'Caudorostral spread of Lewy pathology from brainstem to limbic and neocortical regions, severe nucleus basalis cholinergic degeneration, and variable coexisting AD pathology.',
    clinicalFeaturesTr: [
      'Bilişsel yavaşlama (bradifreni), yürütücü planlama bozukluğu ve vizyospasyal defisitler.',
      'Dopaminerjik tedaviyle tetiklenebilen görsel illüzyonlar ("kenardan gölge geçmesi") ve halüsinasyonlar.',
      'Apati, gündüz aşırı uykululuk ve ortostatik hipotansiyonla artan bilişsel dalgalanma.'
    ],
    clinicalFeaturesEn: [
      'Bradyphrenia, executive dysfunction, impaired visuospatial construction, and retrieval-type memory deficits.',
      'Minor passage/presence hallucinations progressing to formed visual hallucinations, especially under dopaminergic escalation.',
      'Prominent apathy, excessive daytime sleepiness, and orthostasis-linked cognitive fluctuation.'
    ],
    differentialDiagnosisTr: [
      'Lewy cisimcikli demans (motor-bilişsel zamanlama 1-yıl kuralı)',
      'Dopaminerjik veya antikolinerjik ilaç toksisitesi (triheksifenidil, amantadin, yüksek doz dopamin agonistleri)',
      'Progresif supranükleer felç (PSP: erken düşmeler ve vertikal bakış felci)'
    ],
    differentialDiagnosisEn: [
      'Dementia with Lewy bodies (differentiated by the 1-year motor-cognitive timing criterion)',
      'Medication-induced encephalopathy (trihexyphenidyl, amantadine, dopamine agonists)',
      'Progressive supranuclear palsy (early postural falls and vertical supranuclear gaze palsy)'
    ],
    workupAndBiomarkersTr: [
      'Tüm antiparkinson ve sistemik antikolinerjik ajanların gözden geçirilmesi',
      'Ortostatik kan basıncı ölçümü, uyku/apne değerlendirmesi ve yapısal MRI (vasküler/NPH dışlanması)'
    ],
    workupAndBiomarkersEn: [
      'Medication reconciliation targeting anticholinergics, amantadine, MAO-B inhibitors, and dopamine agonists',
      'Orthostatic vital signs, sleep apnea screening, and brain MRI to exclude vascular lesions or hydrocephalus'
    ],
    redFlagsTr: [
      'Antikolinerjik antiparkinson ilaçlar (biperiden, triheksifenidil) demans gelişmiş PD hastasında akut konfüzyonu ağırlaştırır.',
      'Yüksek D2 afiniteli antipsikotikler motor durumu hızla dondurarak aspirasyon ve düşmelere yol açar.'
    ],
    redFlagsEn: [
      'Continuing anticholinergic agents (e.g., trihexyphenidyl, biperiden) precipitates severe delirium in PDD.',
      'Typical or high-potency D2-blocking antipsychotics acutely worsen rigidity, dysphagia, and fall risk.'
    ],
    managementHierarchyTr: [
      'Rivastigmin PDD tedavisinde en güçlü randomize kanıta ve FDA/EMA onayına sahip kolinesteraz inhibitörüdür; donepezil de klinik pratikte kullanılır.',
      'Psikoz veya konfüzyon geliştiğinde önce dopaminerjik basamaklı azaltma yapılır (antikolinerjik -> amantadin -> MAO-B -> dopamin agonisti; levodopa en son azaltılır).',
      'Gerekirse düşük doz ketiapin, klozapin (izlemli) veya pimavanserin (onaylı ülkelerde) düşünülür.'
    ],
    managementHierarchyEn: [
      'Rivastigmine carries the strongest RCT evidence and regulatory approval for PDD; donepezil is also frequently effective.',
      'For emerging psychosis or confusion, sequentially taper aggravating agents: anticholinergics -> amantadine -> MAO-B inhibitors -> dopamine agonists, preserving L-DOPA last.',
      'Use only clozapine (with ANC monitoring), low-dose quetiapine, or pimavanserin when antipsychotic therapy is strictly required.'
    ],
    clinicalPearlsTr: [
      'Klozapin düşük dozlarda (6.25–50 mg/gün) PDD psikozunda motor işlevi bozmadan en yüksek etkinliği gösterir ancak agranülositoz izlemi zorunludur.',
      'İyi huylu içgörülü illüzyonlarda sadece ilaç doz düzenlemesi yeterli olabilir.'
    ],
    clinicalPearlsEn: [
      'Low-dose clozapine (often 6.25–50 mg/day) demonstrates the highest efficacy without motor worsening in PD psychosis, subject to strict hematologic monitoring.',
      'Reducing evening dopamine agonist load often resolves mild visual illusions without adding antipsychotics.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Parkinson Hastalığına Bağlı Majör/Hafif Nörobilişsel Bozukluk · ICD-11: 6D84',
    icdDsmFramingEn: 'DSM-5-TR: Major/Mild Neurocognitive Disorder Due to Parkinson Disease · ICD-11: 6D84',
    references: [
      'Emre M et al. — Clinical diagnostic criteria for dementia associated with Parkinson disease (MDS Task Force)',
      'NICE Guideline NG71 — Parkinson disease in adults: management of PDD and psychosis',
      'https://www.nice.org.uk/guidance/ng71'
    ],
    crossLinks: [
      { labelTr: 'Parkinson Hastalığı Psikozu', labelEn: 'Parkinson Disease Psychosis', portal: 'neuropsychiatry', targetId: 'c1' },
      { labelTr: 'Klozapin Monografı', labelEn: 'Clozapine Monograph', portal: 'professional', section: 'treatments', targetId: 'clozapine' }
    ]
  },
  {
    id: 'np-a6',
    categoryId: 'A',
    code: 'A.06',
    trSlug: 'huntington-hastaligi-noropsikiyatri',
    enSlug: 'huntington-disease-neuropsychiatry',
    titleTr: 'Huntington Hastalığının Nöropsikiyatrik Seyri',
    titleEn: 'Neuropsychiatric Course of Huntington Disease',
    subtitleTr: 'Motor koreden yıllar önce başlayan depresyon, irritabilite, OKB benzeri rijidite ve intihar riski',
    subtitleEn: 'Prodromal depression, irritability, perseveration, and suicide risk preceding chorea',
    summaryTr:
      'Huntington hastalığı (HH), 4. kromozomdaki HTT geninde otozomal dominant CAG üçlü tekrar genişlemesiyle oluşan ilerleyici nörodejeneratif bir bozukluktur. Depresyon, apati, irritabilite, obsesif-kompulsif rijidite ve intihar riski sıklıkla belirgin motor koreden yıllar önce ortaya çıkar.',
    summaryEn:
      'Huntington disease (HD) is an autosomal dominant neurodegenerative disorder caused by an expanded CAG repeat in the HTT gene. Psychiatric manifestations—depression, apathy, irritability, cognitive perseveration, and elevated suicide risk—frequently precede overt chorea by years.',
    neurobiologyTr:
      'Mutant huntingtin proteininin birikimine bağlı kaudat nükleus ve putamen (striatum) GABAerjik orta dikenli nöronlarının erken dejenerasyonu frontal-striatal-talamokortikal devreleri bozar.',
    neurobiologyEn:
      'Mutant huntingtin aggregation drives selective early degeneration of striatal GABAergic medium spiny neurons (caudate and putamen), disrupting frontostriatal mood, behavioral inhibition, and cognitive loops.',
    clinicalFeaturesTr: [
      'Yüksek yaşam boyu majör depresyon prevalansı ve erken prodromal/tanı sonrası dönemde artmış intihar riski.',
      'İrritabilite, öfke patlamaları, bilişsel esneklik kaybı ve saplantılı perseveratif düşünceler.',
      'Apati: Hastalık ilerledikçe depresyondan bağımsız şekilde derinleşir ve içgörü azalmasıyla (anosognozi) birleşir.'
    ],
    clinicalFeaturesEn: [
      'High prevalence of depression and markedly elevated suicide risk around symptom emergence and genetic disclosure.',
      'Irritability, explosive outbursts, cognitive inflexibility, and perseverative preoccupations resembling OCD.',
      'Progressive apathy dissociated from sadness, often compounded by reduced awareness of deficits (anosognosia).'
    ],
    differentialDiagnosisTr: [
      'Bipolar bozukluk veya erken başlangıçlı kişilik değişimi (pozitif aile öyküsü yokluğunda)',
      'Tardif diskinezi (önceki antipsikotik maruziyeti olan koreiform hareketler)',
      'Sydenham koresi veya otoimmün kore sendromları'
    ],
    differentialDiagnosisEn: [
      'Primary mood disorder or personality change when family history is obscured or non-paternity occurs',
      'Tardive dyskinesia if neuroleptic exposure preceded genetic evaluation',
      'Autoimmune or metabolic choreiform disorders'
    ],
    workupAndBiomarkersTr: [
      'Klinik ve etik genetik danışmanlık eşliğinde HTT CAG tekrar sayısı testi (>=40 tam penetrans, 36–39 azalmış penetrans)',
      'Beyin MRI: Kaudat başı atrofisi ve frontal boynuz genişlemesi (kutu ventrikül görünümü)'
    ],
    workupAndBiomarkersEn: [
      'HTT CAG repeat genetic testing accompanied by structured pre- and post-test genetic counseling (>=40 full penetrance)',
      'Brain MRI demonstrating symmetric caudate head atrophy and frontal horn enlargement'
    ],
    redFlagsTr: [
      'Tanı öncesi ve yeni motor başlangıç dönemlerinde yüksek intihar riski: Her vizitte aktif güvenlik değerlendirmesi şarttır.',
      'Sessiz aspirasyon ve kilo kaybı eşlik eden ilerleyici disfaji.'
    ],
    redFlagsEn: [
      'Peaks in suicide risk occur just prior to formal diagnosis and as functional independence declines: screen proactively.',
      'Silent aspiration and weight loss masked by hyperkinetic energy expenditure.'
    ],
    managementHierarchyTr: [
      'Depresyon ve perseveratif irritabilitede SSRI’lar veya mirtazapin birinci basamaktır.',
      'Şiddetli kore için VMAT2 inhibitörleri (tetrabenazin, deutetrabenazin) veya atipik/tipik antipsikotikler kullanılabilir; ancak VMAT2 inhibitörleri depresyon ve intihar düşüncesini tetikleyebileceğinden yakın psikiyatrik izlem zorunludur.',
      'İrritabilite ve psikozun birlikte bulunduğu durumlarda risperidon, olanzapin veya aripiprazol hem koreden hem davranışsal kontrolden yarar sağlayabilir.'
    ],
    managementHierarchyEn: [
      'SSRIs or mirtazapine are first-line for depression, anxiety, and perseverative irritability.',
      'Chorea can be managed with VMAT2 inhibitors (tetrabenazine, deutetrabenazine) or antipsychotics; however, VMAT2 inhibitors carry depression/suicidality warnings requiring close monitoring.',
      'When chorea coexists with psychosis or severe aggression, an antipsychotic (e.g., risperidone, olanzapine, aripiprazole) may address both domains.'
    ],
    clinicalPearlsTr: [
      'Tetrabenazin başlanan HH hastasında depresyon kötüleşirse doz azaltımı veya kesilmesi ve antidepresan optimizasyonu düşünülmelidir.',
      'Apatiyi depresyonla karıştırıp aşırı antidepresan yüklemek yerine çevresel ipuçları ve yapılandırılmış günlük etkinlikler planlanmalıdır.'
    ],
    clinicalPearlsEn: [
      'If depressive symptoms worsen after initiating tetrabenazine, re-evaluate VMAT2 dosing promptly.',
      'Distinguish apathy from depression so families do not interpret striatal abulia as intentional stubbornness.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Huntington Hastalığına Bağlı Nörobilişsel Bozukluk · ICD-11: 8A01.10 / 6D85',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive Disorder Due to Huntington Disease · ICD-11: 8A01.10 / 6D85',
    references: [
      'Anderson KE et al. — International Guidelines for the Treatment of Behavioral Symptoms in Huntington Disease',
      'DSM-5-TR (APA, 2022) — Neurocognitive Disorder Due to Huntington Disease'
    ],
    crossLinks: [
      { labelTr: 'Tardif Diskinezi & VMAT2', labelEn: 'Tardive Dyskinesia & VMAT2', portal: 'neuropsychiatry', targetId: 'c4' },
      { labelTr: 'Mirtazapin Monografı', labelEn: 'Mirtazapine Monograph', portal: 'professional', section: 'treatments', targetId: 'mirtazapine' }
    ]
  },
  {
    id: 'np-a7',
    categoryId: 'A',
    code: 'A.07',
    trSlug: 'prion-hastaliklari-creutzfeldt-jakob',
    enSlug: 'prion-diseases-creutzfeldt-jakob',
    titleTr: 'Prion Hastalıkları ve Creutzfeldt-Jakob Hastalığının Psikiyatrik Başlangıcı',
    titleEn: 'Prion Diseases & Psychiatric Onset of Creutzfeldt-Jakob Disease',
    subtitleTr: 'Hızlı ilerleyen demans, erken anksiyete/depresyon, miyoklonus ve DWI/RT-QuIC tanı araçları',
    subtitleEn: 'Rapidly progressive dementia, early anxiety/depression, myoclonus, and DWI/RT-QuIC diagnostics',
    summaryTr:
      'Sporadik Creutzfeldt-Jakob hastalığı (sCJD) ve varyant/genetik prion hastalıkları haftalar-aylar içinde hızla ilerleyen demansla seyreder. Özellikle erken evrede insomni, depresyon, anksiyete, kişilik değişimi ve görsel algı bozuklukları primer psikiyatrik tabloları taklit edebilir.',
    summaryEn:
      'Sporadic Creutzfeldt-Jakob disease (sCJD) and genetic/variant prion disorders cause rapidly progressive dementia over weeks to months. Early prodromes frequently feature depression, anxiety, insomnia, emotional lability, and visual distortions that mimic primary psychiatric illness.',
    neurobiologyTr:
      'Normal hücresel prion proteininin (PrPC) proteaza dirençli hatalı katlanmış izoforma (PrPSc) dönüşümüyle nöronal vakuolizasyon (spongiform değişim), astrogliyozis ve sinaptik yıkım.',
    neurobiologyEn:
      'Autocatalytic misfolding of cellular prion protein (PrPC) into protease-resistant PrPSc sheets, causing spongiform vacuolation, synaptic loss, and reactive astrogliosis.',
    clinicalFeaturesTr: [
      'Haftalar-aylar içinde dramatik hızda bilişsel çöküş ve apati/mutizm gelişimi.',
      'Erken serebellar ataksi, görsel halüsinasyonlar/kortikal körlük (Heidenhain varyantı) ve uyaranla tetiklenen miyoklonus.',
      'Fatal ailesel insomni (FFI) alt tipinde ilerleyici uykusuzluk, otonom fırtına ve oneirik durumlar.'
    ],
    clinicalFeaturesEn: [
      'Subacute, relentlessly progressive multi-domain cognitive decline evolving over weeks to a few months.',
      'Early cerebellar ataxia, visual disturbances/cortical blindness (Heidenhain variant), and startle-sensitive myoclonus.',
      'Autonomic instability and refractory agrypnia in thalamic prion phenotypes (fatal familial insomnia).'
    ],
    differentialDiagnosisTr: [
      'Tedavi edilebilir otoimmün veya paraneoplastik ensefalitler (LGI1, CASPR2, NMDAR — mutlaka ekarte edilmelidir)',
      'Wernicke ensefalopatisi, üremik/hepatik ensefalopati ve lityum toksisitesi',
      'Hızlı ilerleyen Alzheimer hastalığı veya vasküler/tümöral süreçler'
    ],
    differentialDiagnosisEn: [
      'Treatable autoimmune/paraneoplastic encephalitis (must always be aggressively ruled out)',
      'Toxic-metabolic encephalopathies (Wernicke, lithium toxicity, hepatic/uremic states)',
      'CNS lymphoma, rapidly progressive AD, or dural arteriovenous fistula'
    ],
    workupAndBiomarkersTr: [
      'Difüzyon ağırlıklı MRI (DWI/ADC): Kortikal şeritlenme (cortical ribboning) ve bazal ganglionlarda (kaudat/putamen) difüzyon kısıtlılığı.',
      'BOS RT-QuIC (Real-Time Quaking-Induced Conversion: yüksek özgüllük), 14-3-3/tau ve otoimmün antikor paneli.',
      'EEG: İlerleyici dönemde tipik periyodik keskin dalga kompleksleri (PSWC — her olguda bulunmaz).'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI with DWI/ADC showing cortical ribboning and asymmetric caudate/putamen or thalamic hyperintensity.',
      'CSF RT-QuIC assay (high diagnostic specificity), total tau/14-3-3 alongside comprehensive autoimmune encephalitis panel.',
      'EEG showing generalized periodic sharp wave complexes (variable sensitivity early in disease).'
    ],
    redFlagsTr: [
      'Depresyon veya psikoz tanısı alan hastada haftalar içinde yürüyememe, miyoklonus veya konuşma kaybı gelişmesi acil nörolojik görüntüleme ve BOS incelemesi gerektirir.',
      'Cerrahi/invaziv girişimlerde prion dekontaminasyon ve enfeksiyon kontrol protokolleri uygulanmalıdır.'
    ],
    redFlagsEn: [
      'Rapid loss of ambulation, startle myoclonus, or akinetic mutism within weeks of new psychiatric symptoms mandates urgent MRI-DWI and CSF evaluation.',
      'Observe strict institutional prion biosafety protocols for CSF handling or invasive procedures.'
    ],
    managementHierarchyTr: [
      'Öncelikli klinik adım geri döndürülebilir nedenlerin (otoimmün ensefalit, B1 eksikliği, enfeksiyon, toksisite) hızla dışlanmasıdır.',
      'Kesin tanı sonrası hastalık modifiye edici kür bulunmadığından erken palyatif bakım, aile danışmanlığı ve semptomatik rahatlama (miyoklonus için klonazepam veya levetirasetam, ajitasyon için dikkatli küçük doz sedatifler) esastır.'
    ],
    managementHierarchyEn: [
      'Priority is rapid exclusion of reversible rapid-dementia mimics (autoimmune encephalitis, Wernicke, CNS infection).',
      'Once confirmed, care centers on early palliative integration, caregiver guidance, and symptomatic control (e.g., clonazepam or levetiracetam for myoclonus; cautious low-dose symptom relief for distress).'
    ],
    clinicalPearlsTr: [
      'sCJD tanısı konmadan önce MRI DWI sekansı mutlaka incelenmelidir; konvansiyonel T1/T2 sekanslar başlangıçta tamamen normal görünebilir.',
      'Otoimmün ensefalit klinik ve görüntüleme olarak sCJD’yi taklit edebildiğinden BOS otoantikor taraması ihmal edilmemelidir.'
    ],
    clinicalPearlsEn: [
      'Always review DWI/ADC sequences directly; routine T1/T2 MRI may appear deceptively unremarkable early in sCJD.',
      'Never skip autoimmune/paraneoplastic testing in suspected CJD, as autoimmune encephalitis is the key treatable mimic.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Prion Hastalığına Bağlı Nörobilişsel Bozukluk · ICD-11: 8E00 / 6D85',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive Disorder Due to Prion Disease · ICD-11: 8E00 / 6D85',
    references: [
      'CDC / National Prion Disease Pathology Surveillance Center Diagnostic Criteria for sCJD',
      'Geschwind MD — Rapidly Progressive Dementia Clinical Approach',
      'DSM-5-TR (APA, 2022) — Neurocognitive Disorder Due to Prion Disease'
    ],
    crossLinks: [
      { labelTr: 'Ölümcül Ailesel İnsomni', labelEn: 'Fatal Familial Insomnia', portal: 'neuropsychiatry', targetId: 'i7' },
      { labelTr: 'Anti-NMDAR Ensefaliti', labelEn: 'Anti-NMDAR Encephalitis', portal: 'neuropsychiatry', targetId: 'f1' }
    ]
  },
  {
    id: 'np-a8',
    categoryId: 'A',
    code: 'A.08',
    trSlug: 'posterior-kortikal-atrofi-ve-mci-ayirici-tani',
    enSlug: 'posterior-cortical-atrophy-and-mci-differentiation',
    titleTr: 'Posterior Kortikal Atrofi (PCA) ve Hafif Bilişsel Bozukluk Ayırımı',
    titleEn: 'Posterior Kortikal Atrophy & Mild Cognitive Impairment Differentiation',
    subtitleTr: 'Görsel-mekansal agnozi, Balint/Gerstmann sendromları ve anksiyete/malingering yanılgıları',
    subtitleEn: 'Visuospatial agnosia, Balint/Gerstmann syndromes, and psychiatric or malingering misdiagnosis',
    summaryTr:
      'Posterior kortikal atrofi (PCA), çoğunlukla Alzheimer patolojisine bağlı ancak bellek yerine oksipitopariyetal/oksipitotemporal görsel işlemlemeyi etkileyen atipik bir sendromdur. Göz muayenesi normal olduğu halde okuma, mesafe tahmini ve nesne tanımada yaşanan zorluklar sıklıkla anksiyete, konversiyon veya temaruz olarak yanlış yorumlanır.',
    summaryEn:
      'Posterior cortical atrophy (PCA) is a clinico-radiological syndrome—most often driven by AD pathology—presenting with progressive visuospatial and visuoperceptual impairment while episodic memory remains relatively intact early. Normal ophthalmologic exams frequently lead to misdiagnosis as anxiety, FND, or malingering.',
    neurobiologyTr:
      'Dorsal ("nerede") ve ventral ("ne") görsel işlemleme yolaklarının bulunduğu bilateral pariyetooksipital ve posterior temporal kortekste erken atrofi ve hipometabolizma.',
    neurobiologyEn:
      'Focal atrophy and hypometabolism affecting bilateral parieto-occipital and posterior temporal association cortices along dorsal ("where") and ventral ("what") visual streams.',
    clinicalFeaturesTr: [
      'Simultanagnozi (aynı anda birden fazla nesneyi bütünleyememe), optik ataksi ve okülomotor apraksi (Balint triadı).',
      'Akalkuli, agrafi, parmak agnozisi ve sağ-sol dezoryantasyonu (Gerstmann sendromu).',
      'Normal göz muayenesine karşın gözlük reçetelerinin işe yaramaması, merdiven inmede derinlik kaybı ve korunmuş içgörüye bağlı sekonder anksiyete/depresyon.'
    ],
    clinicalFeaturesEn: [
      'Simultanagnosia (inability to perceive a whole visual scene), optic ataxia, and oculomotor apraxia (Balint syndrome).',
      'Acalculia, agraphia, finger agnosia, and left-right confusion (Gerstmann syndrome).',
      'Preserved insight and intact primary ocular acuity leading to profound secondary anxiety and repeated futile eyeglass changes.'
    ],
    differentialDiagnosisTr: [
      'Hafif bilişsel bozukluk (MCI) ile depresif/fonksiyonel bilişsel yakınmaların ayrımı',
      'Kortikobazal sendrom (CBS) ve Lewy cisimcikli demans',
      'Fonksiyonel görme kaybı veya somatizasyon'
    ],
    differentialDiagnosisEn: [
      'Amnestic vs non-amnestic Mild Cognitive Impairment (MCI) and functional cognitive disorder',
      'Corticobasal syndrome (CBS) and dementia with Lewy bodies',
      'Functional visual symptoms or somatic symptom disorder'
    ],
    workupAndBiomarkersTr: [
      'Yapısal MRI (posterior pariyetooksipital sulkal genişleme, mediyal temporal korteks görece korunmuş olabilir) ve FDG-PET',
      'Göz hekimi değerlendirmesiyle katarakt/maküler patolojinin dışlanması; amiloid/tau biyobelirteç korelasyonu'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI specifically inspecting posterior parietal and occipital sulcal atrophy; brain FDG-PET when MRI is subtle',
      'Ophthalmologic clearance plus Alzheimer CSF/PET biomarker evaluation when indicated'
    ],
    redFlagsTr: [
      'Araba kullanırken şerit/mesafe kaybı ve karmaşık görsel ortamlarda ani dezoryantasyon: Sürücü güvenliği erkenden ele alınmalıdır.',
      'İçgörü korunduğu için belirgin umutsuzluk ve depresif tepki.'
    ],
    redFlagsEn: [
      'High-risk driving errors (lane drift, misjudged distances) despite normal Snellen acuity require early safety planning.',
      'Preserved insight increases reactive depression and distress.'
    ],
    managementHierarchyTr: [
      'Temel AD patolojisi düşünülen PCA’da kolinesteraz inhibitörleri değerlendirilir.',
      'Düşük görme rehabilitasyonu, yüksek kontrastlı çevre düzenlemesi, sesli okuma/teknoloji desteği ve psikolojik destek temeldir.',
      'Hafif bilişsel bozuklukta geri döndürülebilir uyku, ilaç, tiroid/B12 ve depresif faktörlerin düzeltilmesi önceliklidir.'
    ],
    managementHierarchyEn: [
      'Evaluate cholinesterase inhibitors when underlying AD biomarker status is established.',
      'Low-vision occupational therapy, high-contrast environmental cues, audio tools, and supportive psychotherapy for preserved-insight distress.',
      'In suspected MCI, first correct reversible contributors (sleep apnea, anticholinergic meds, depression, B12/thyroid deficits).'
    ],
    clinicalPearlsTr: [
      'Normal göz dibi ve normal bellek skoru olan, ancak "harfleri birleştiremiyorum" diyen 55–65 yaş hastada PCA akla gelmelidir.',
      'Gerstmann veya Balint bulguları psikiyatride nadir ama yüksek lokalizasyon değeri taşıyan muayene ipuçlarıdır.'
    ],
    clinicalPearlsEn: [
      'Think of PCA in a 55–65-year-old who passes routine eye exams and memory tests yet struggles to read lines of text or reach accurately for objects.',
      'In PCA, cognitive tests relying heavily on visual stimuli can dramatically overestimate global dementia severity.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Alzheimer Hastalığı / Atipik Nörobilişsel Bozukluk · ICD-11: 6D80',
    icdDsmFramingEn: 'DSM-5-TR: Major/Mild Neurocognitive Disorder (Posterior Cortical Atrophy Phenotype) · ICD-11: 6D80',
    references: [
      'Crutch SJ et al. — Consensus classification of posterior cortical atrophy',
      'NICE Guideline NG97 — Dementia assessment and atypical presentations'
    ],
    crossLinks: [
      { labelTr: 'Agnozi & Apraksi Lokalizasyonu', labelEn: 'Aphasia, Apraxia & Agnosia', portal: 'neuropsychiatry', targetId: 'j3' },
      { labelTr: 'Fonksiyonel Bilişsel Bozukluk', labelEn: 'Functional Cognitive Disorder', portal: 'neuropsychiatry', targetId: 'g5' }
    ]
  },

  // =========================================================================
  // CATEGORY B — Cerebrovascular & Vascular Neuropsychiatry (8 topics)
  // =========================================================================
  {
    id: 'np-b1',
    categoryId: 'B',
    code: 'B.01',
    trSlug: 'inme-sonrasi-depresyon',
    enSlug: 'post-stroke-depression',
    titleTr: 'İnme Sonrası Depresyon (PSD)',
    titleEn: 'Post-Stroke Depression (PSD)',
    subtitleTr: 'Sık görülen ancak yeterince tanınmayan, rehabilitasyon ve mortaliteyi etkileyen klinik sendrom',
    subtitleEn: 'Prevalent yet under-recognized mood syndrome impacting motor recovery and mortality',
    summaryTr:
      'İnme sonrası depresyon (PSD), inme geçiren hastaların yaklaşık üçte birinde görülür ve ilk yıl içinde zirve yapar. Yalnızca psikososyal bir yas tepkisi değildir; fonksiyonel rehabilitasyon kazanımlarını, yaşam kalitesini ve uzun dönem sağkalımı bağımsız olarak olumsuz etkiler.',
    summaryEn:
      'Post-stroke depression (PSD) affects roughly one-third of stroke survivors, peaking within the first year. Rather than a mere psychological reaction to disability, PSD independently impairs functional rehabilitation, medication adherence, and long-term survival.',
    neurobiologyTr:
      'Frontal-subkortikal-limbik devrelerin iskemik kesintiye uğraması, proenflamatuvar sitokin artışı (IL-1beta, IL-6, TNF-alfa), HPA ekseni hiperaktivitesi ve monoaminerjik projeksiyon hasarı.',
    neurobiologyEn:
      'Disruption of prefrontal-striatal-limbic mood circuits combined with post-ischemic neuroinflammation, HPA-axis dysregulation, and ascending monoaminergic fiber injury.',
    clinicalFeaturesTr: [
      'Sürekli çökkünlük, ağlama nöbetleri, umutsuzluk, değersizlik hissi ve azalmış rehabilitasyon katılımı.',
      'Somatik belirtiler (uyku, iştah, yorgunluk) inme sonrası fiziksel sekellerle örtüşebilir; bilişsel/duygusal çekirdek semptomlar dikkatle ayırt edilmelidir.',
      'Afazisi olan hastalarda sözel olmayan davranışsal işaretler (geri çekilme, irritabilite, uyku bozulması) değerlendirilmelidir.'
    ],
    clinicalFeaturesEn: [
      'Persistent depressed mood, hopelessness, guilt, tearfulness, and diminished engagement in physical or speech therapy.',
      'Differentiate mood-driven hopelessness from somatic stroke fatigue or aprosodia.',
      'In patients with aphasia, rely on behavioral observation, sleep/appetite shifts, and validated non-verbal/proxy observations.'
    ],
    differentialDiagnosisTr: [
      'İnme sonrası apati (üzüntü ve suçluluk olmadan motivasyon yokluğu)',
      'Psödobulber duygulanım (içsel duygudurumla uyumsuz ani ağlama/gülme patlamaları)',
      'Sağ hemisfer lezyonuna bağlı ekspresif aprosodi (düz ses tonuna rağmen depresyon olmaması)'
    ],
    differentialDiagnosisEn: [
      'Post-stroke apathy (amotivation without sadness, guilt, or despair)',
      'Pseudobulbar affect (involuntary crying/laughing disproportionate to internal mood)',
      'Right-hemisphere expressive aprosodia mimicking flattened affect'
    ],
    workupAndBiomarkersTr: [
      'İnme sonrası tarama ve yapılandırılmış klinik görüşme; tıbbi nedenlerin (hipotiroidi, anemi, ilaç yan etkileri) gözden geçirilmesi',
      'Eşzamanlı antiplatelet/antikoagülan tedaviler açısından kanama riski değerlendirmesi'
    ],
    workupAndBiomarkersEn: [
      'Routine post-stroke mood screening paired with medical workup (TSH, electrolytes, medication review)',
      'Audit concurrent antiplatelet or anticoagulant therapy before selecting serotonergic antidepressants'
    ],
    redFlagsTr: [
      'İnme sonrası intihar düşüncesi riski genç, geçmiş depresyon öykülü ve ağır işlev kaybı olan hastalarda yükselir.',
      'SSRI + NSAID/antiplatelet/antikoagülan kombinasyonunda gastrointestinal ve intrakraniyal kanama açısından dikkatli risk-yarar dengesi gerekir.'
    ],
    redFlagsEn: [
      'Elevated suicide risk in post-stroke patients with prior mood history or severe disability.',
      'Serotonergic reuptake inhibition modestly adds bleeding risk when combined with antiplatelets/anticoagulants; gastroprotection may be warranted.'
    ],
    managementHierarchyTr: [
      'Orta-ağır PSD’de SSRI’lar (sertralin, essitalopram) hem kanıta dayalı etkinlikleri hem kardiyovasküler güvenlikleri nedeniyle sıklıkla ilk tercihtir; antidepresanlara ek olarak BDT ve problem çözme terapisi önerilir.',
      'İlaç seçerken hiponatremi, ortostatik hipotansiyon (özellikle TKA’lardan kaçınma) ve CYP2C19/klopidogrel veya DOAK etkileşimleri dikkate alınır.'
    ],
    managementHierarchyEn: [
      'SSRI therapy (e.g., sertraline, escitalopram) combined with adapted psychotherapy (CBT, problem-solving therapy) is standard first-line care for moderate-to-severe PSD.',
      'Avoid tricyclic antidepressants due to anticholinergic delirium, orthostasis, and conduction hazards; check CYP interactions with antiplatelets/anticoagulants and monitor sodium.'
    ],
    clinicalPearlsTr: [
      'SSRI profilaksisi her inme hastasına rutin olarak önerilmez (FOCUS/AFFINITY/EFFECTS çalışmaları); ancak tanı konmuş PSD erken tedavi edilmelidir.',
      'İlaç seçerken yaşlı inme hastasında ilk birkaç haftada SIADH/hiponatremi kontrolü önemlidir.'
    ],
    clinicalPearlsEn: [
      'Large RCTs (FOCUS, AFFINITY, EFFECTS) do not support routine prophylactic fluoxetine for motor recovery in non-depressed stroke patients, whereas diagnosed PSD clearly benefits from targeted treatment.',
      'Check serum sodium within weeks of SSRI initiation in older stroke survivors.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Başka Bir Sağlık Durumuna Bağlı Depresyon Bozukluğu · ICD-11: 6E62.2',
    icdDsmFramingEn: 'DSM-5-TR: Depressive Disorder Due to Another Medical Condition (Stroke) · ICD-11: 6E62.2',
    references: [
      'AHA/ASA Scientific Statement — Poststroke Depression: Assessment and Treatment',
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Post-stroke psychiatric prescribing',
      'NICE Guideline NG236 — Stroke rehabilitation in adults'
    ],
    crossLinks: [
      { labelTr: 'İnme Sonrası Apati', labelEn: 'Post-Stroke Apathy & Abulia', portal: 'neuropsychiatry', targetId: 'b2' },
      { labelTr: 'Sertralin Monografı', labelEn: 'Sertraline Monograph', portal: 'professional', section: 'treatments', targetId: 'sertraline' }
    ]
  },
  {
    id: 'np-b2',
    categoryId: 'B',
    code: 'B.02',
    trSlug: 'inme-sonrasi-apati-ve-abuli',
    enSlug: 'post-stroke-apathy-and-abulia',
    titleTr: 'İnme Sonrası Apati, Abuli ve Akinetik Mutizm Spektrumu',
    titleEn: 'Post-Stroke Apathy, Abulia & Akinetic Mutism Spectrum',
    subtitleTr: 'Motivasyon devrelerinin kesintisi ve SSRI’larla paradoksal küntleşme riski',
    subtitleEn: 'Disruption of medial frontal motivation circuits and the SSRI emotional-blunting pitfall',
    summaryTr:
      'Apati, inme hastalarının yaklaşık üçte birinde görülür ve sıklıkla depresyonla karıştırılır. Hasta üzgün, suçlu veya umutsuz değildir; ancak kendi başına eylem başlatma, sürdürme ve hedef odaklı duygusal tepki verme kapasitesi belirgin biçimde azalmıştır. Ağır ucunda abuli ve akinetik mutizm yer alır.',
    summaryEn:
      'Post-stroke apathy affects roughly one-third of stroke survivors and is frequently mislabeled as depression. Patients are typically neither sad nor hopeless, yet exhibit marked loss of spontaneous goal-directed initiation, progressing in severe cases to abulia and akinetic mutism.',
    neurobiologyTr:
      'Anterior singulat korteks, ventral striatum (nükleus akumbens), ventral pallidum ve mediyodorsal talamusu birbirine bağlayan mezokortikolimbik motivasyon devresinin fokal iskemik hasarı.',
    neurobiologyEn:
      'Focal ischemic disruption of the medial frontal-anterior cingulate-ventral striatopallidal-mediodorsal thalamic motivation circuit.',
    clinicalFeaturesTr: [
      'Apati: Başlatma yoksunluğu, dışarıdan yönlendirildiğinde görevi sürdürebilme ancak kendi başına harekete geçememe.',
      'Abuli: Belirgin yanıt gecikmesi, kısa tek kelimelik konuşma ve spontan motor azalma.',
      'Akinetik mutizm: Uyanık ve takip eden bakışa rağmen tam konuşma ve istemli hareket yokluğu (genellikle bilateral anterior singulat veya paramedyan talamik lezyon).'
    ],
    clinicalFeaturesEn: [
      'Apathy: Loss of self-initiated activity with preserved capacity to perform tasks when externally prompted.',
      'Abulia: Severe psychomotor latency, poverty of spontaneous speech, and blunted initiative.',
      'Akinetic mutism: Awake visual tracking without speech or voluntary movement (classically bilateral anterior cingulate or paramedian thalamic injury).'
    ],
    differentialDiagnosisTr: [
      'İnme sonrası majör depresyon (disfori, ağlama, değersizlik ve intihar düşüncesi apati sendromunda yoktur)',
      'Hipoaktif deliryum veya sedatif/antipsikotik toksisitesi',
      'Katatoni (eko fenomenleri, balmumu esnekliği, lorezepam yanıtı)'
    ],
    differentialDiagnosisEn: [
      'Post-stroke depression (distinguished by presence of psychic pain, guilt, and dysphoria)',
      'Hypoactive delirium or sedative/antipsychotic oversedation',
      'Catatonia (posturing, echophenomena, waxy flexibility)'
    ],
    workupAndBiomarkersTr: [
      'Difüzyon/yapısal MRI ile anterior singulat, kaudat, globus pallidus internus ve talamik lezyon lokalizasyonu',
      'Dopamin blokajı yapan ajanların (metoklopramid, antipsikotikler) taranıp kesilmesi'
    ],
    workupAndBiomarkersEn: [
      'MRI localization inspecting anterior cingulate, caudate, internal capsule genu, and paramedian thalamus',
      'Medication review eliminating occult D2-blocking drugs (metoclopramide, antipsychotics)'
    ],
    redFlagsTr: [
      'Kortikal körlük veya quadriplejiyle karıştırılabilen bilateral talamik/beyin sapı abuli veya locked-in sendromu.',
      'Sadece apati varken yanlışlıkla eklenen SSRI’lar duygusal küntleşmeyi ve motivasyon kaybını daha da artırabilir.'
    ],
    redFlagsEn: [
      'Always exclude locked-in syndrome and myasthenic/neuromuscular weakness in seemingly mute, motionless patients.',
      'Unrecognized apathy misdiagnosed as depression and treated with escalating SSRIs can paradoxically worsen emotional blunting.'
    ],
    managementHierarchyTr: [
      'Öncelikle sedatifler ve D2 blokerleri kesilir; aileye ve bakım ekibine bu durumun "tembellik" olmadığı eğitimi verilir ve dışsal ipucu/yapılandırma uygulanır.',
      'Abuli ve akinetik mutizm gibi seçilmiş vakalarda nöroloji/psikiyatri uzmanlığı altında dopaminerjik destekler (bromokriptin, amantadin, ropinirol veya metilfenidat/bupropion) kanıt düzeyi sınırlı olmakla birlikte dikkatle denenebilir (nöbet/aritmi/psikoz riski izlenerek).'
    ],
    managementHierarchyEn: [
      'Discontinue offending D2-blockers and sedatives; educate caregivers that apathy reflects circuit injury rather than volitional refusal, and institute structured external cueing.',
      'In refractory abulia or akinetic mutism, cautious specialist trials of dopaminergic or activating agents (e.g., amantadine, bromocriptine, methylphenidate, bupropion) may be considered after evaluating seizure, blood pressure, and psychosis risks.'
    ],
    clinicalPearlsTr: [
      '"Üzüntün var mı?" sorusuna "Hayır, iyiyim" yanıtını verip tüm gün hareketsiz oturan ve ailesinin "depresif" diye getirdiği inme hastasında apati birincil tanıdır.',
      'Paramedyan talamik infarktlarda (Percheron arteri) ani abuli ve uyku hali tipiktir.'
    ],
    clinicalPearlsEn: [
      'When a post-stroke patient calmly states they feel fine yet sits motionless all day without initiation, think apathy/abulia rather than depression.',
      'Paramedian thalamic infarcts (artery of Percheron) classically produce acute abulia and hypersomnolence.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Başka Bir Sağlık Durumuna Bağlı Kişilik Değişikliği (Apatik Tip) / Nörobilişsel Bozukluk · ICD-11: 6E68',
    icdDsmFramingEn: 'DSM-5-TR: Personality Change Due to Another Medical Condition (Apathetic Type) · ICD-11: 6E68',
    references: [
      'van Dalen JW et al. — Poststroke Apathy: Pathophysiology, Diagnosis, and Management (Stroke)',
      'Marin RS & Wilkosz PA — Disorders of Diminished Motivation (Journal of Head Trauma Rehabilitation)'
    ],
    crossLinks: [
      { labelTr: 'İnme Sonrası Depresyon', labelEn: 'Post-Stroke Depression', portal: 'neuropsychiatry', targetId: 'b1' },
      { labelTr: 'Katatoni Muayene İlkeleri', labelEn: 'Catatonia Motor Exam', portal: 'neuropsychiatry', targetId: 'j7' }
    ]
  },
  {
    id: 'np-b3',
    categoryId: 'B',
    code: 'B.03',
    trSlug: 'vaskuler-depresyon-hipotezi',
    enSlug: 'vascular-depression-hypothesis',
    titleTr: 'Vasküler Depresyon Hipotezi ve Geç Başlangıçlı İnatçı Depresyon',
    titleEn: 'Vascular Depression Hypothesis & Late-Onset Refractory Depression',
    subtitleTr: 'Derin beyaz madde hiperintensiteleri, yürütücü disfonksiyon ve antidepresan direnci',
    subtitleEn: 'Deep white matter hyperintensities, executive dysfunction, and antidepressant non-response',
    summaryTr:
      'Alexopoulos ve Krishnan tarafından tanımlanan vasküler depresyon modeli, ileri yaşta (tipik olarak >60 yaş) aile öyküsü olmaksızın ortaya çıkan, derin beyaz madde hiperintensiteleri (WMH), psikomotor yavaşlama ve yürütücü işlev bozukluğuyla seyreden depresyon alt tipini açıklar.',
    summaryEn:
      'The vascular depression hypothesis describes late-onset depression (typically >60 years) lacking strong family mood history, characterized by MRI deep white matter hyperintensities (WMH), psychomotor retardation, executive dysfunction, and poorer response to standard antidepressants.',
    neurobiologyTr:
      'Kronik hipertansiyon ve mikrovasküler iskemi sonucu dorsolateral prefrontal korteks ile striatum arasındaki derin beyaz madde liflerinin demiyelinizasyonu ve bağlantı kopukluğu ("disconnection syndrome").',
    neurobiologyEn:
      'Microvascular ischemia demyelinates and disconnects frontostriatal and frontolimbic white matter tracts, impairing top-down prefrontal regulation of emotional processing.',
    clinicalFeaturesTr: [
      'Geç başlangıç, düşük ailevi depresyon yükü ve belirgin apati/psikomotor retardasyon.',
      'Suçluluk yerine bedensel yakınmalar, yürütücü planlama güçlüğü ve düşük içgörü.',
      'İlk basamak SSRI monoterapisine kısmi veya yetersiz yanıt oranı.'
    ],
    clinicalFeaturesEn: [
      'Late age at first depressive episode, absence of family psychiatric history, and prominent psychomotor slowing.',
      'Marked executive impairment (set-shifting, verbal fluency) alongside reduced guilt and limited illness insight.',
      'Higher rates of incomplete remission and early relapse on monotherapy SSRIs.'
    ],
    differentialDiagnosisTr: [
      'Erken Alzheimer veya vasküler demans prodromu',
      'Tiroid bozukluğu, B12/folat eksikliği veya kronik böbrek hastalığına ikincil duygudurum bozukluğu',
      'İlaçlara bağlı depresyon (beta-blokerler, steroidler, interferonu)'
    ],
    differentialDiagnosisEn: [
      'Prodromal Alzheimer disease or subcortical vascular dementia',
      'Medical depression mimics (hypothyroidism, B12 deficiency, anemia, CKD)',
      'Drug-induced depressive states'
    ],
    workupAndBiomarkersTr: [
      'Beyin MRI T2/FLAIR (derin beyaz madde ve bazal ganglion hiperintensiteleri; subkortikal lakünler)',
      'Kapsamlı kardiyovasküler risk ve kognitif profil değerlendirmesi'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI T2/FLAIR evaluating deep white matter and basal ganglia hyperintensities',
      'Cardiovascular risk assessment combined with targeted executive cognitive testing'
    ],
    redFlagsTr: [
      'Yürütücü işlev bozukluğu olan vasküler depresyonda antidepresan yanıtı geç ve eksik olabilir; yineleyen epizodlar demansa ilerleme açısından izlenmelidir.',
      'Yaşlıda TKA ve ortostatik hipotansiyon yapan ilaçlar düşme ve kalça kırığı riskini artırır.'
    ],
    redFlagsEn: [
      'Depression-executive dysfunction syndrome predicts slower recovery and higher risk of subsequent cognitive decline.',
      'Orthostatic agents and anticholinergics raise fall and delirium risk.'
    ],
    managementHierarchyTr: [
      'Antidepresan farmakoterapi (SSRI/SNRI veya bupropion) yanında agresif vasküler risk kontrolü (hipertansiyon, diyabet, lipid, düzenli aerobik egzersiz).',
      'Yürütücü disfonksiyona uyarlanmış Problem Çözme Terapisi (PST) ve davranışsal aktivasyon.',
      'Dirençli vakalarda rTMS veya EKT (tıbbi risk değerlendirmesiyle) yüksek yanıt oranları gösterebilir.'
    ],
    managementHierarchyEn: [
      'Pair pharmacotherapy (SSRI/SNRI or bupropion) with rigorous vascular risk modification and structured aerobic exercise.',
      'Use Problem-Solving Therapy (PST) and behavioral activation adapted for executive slowing.',
      'Consider neuromodulation (rTMS or medically cleared ECT) in treatment-resistant vascular depression.'
    ],
    clinicalPearlsTr: [
      'İleri yaşta ilk kez depresyon tanısı alan hastada beyin MRI’da yoğun periventriküler/derin beyaz madde hiperintensitesi görülmesi, sadece ilaç dozunu artırmak yerine bilişsel/vasküler takip gerektirir.',
      'Antidepresanlara dirençli geç başlangıçlı depresyonda altta yatan uyku apnesi de sıklıkla eşlik eder.'
    ],
    clinicalPearlsEn: [
      'Deep white matter burden on MRI in first-episode late-life depression signals the need for integrated vascular prevention and cognitive follow-up.',
      'Screen concurrently for obstructive sleep apnea, which compounds both microvascular injury and mood refractoriness.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Geç Başlangıçlı Majör Depresif Bozukluk / Vasküler Nörobilişsel Etkenli · ICD-11: 6A70 / 6D81',
    icdDsmFramingEn: 'DSM-5-TR: Late-Onset Major Depressive Disorder with Vascular Comorbidity · ICD-11: 6A70 / 6D81',
    references: [
      'Alexopoulos GS — Vascular Depression Hypothesis & Depression-Executive Dysfunction Syndrome (Biological Psychiatry)',
      'Taylor WD et al. — The vascular depression hypothesis: mechanisms linking vascular disease with depression (Molecular Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'Vasküler Bilişsel Bozukluk', labelEn: 'Vascular Cognitive Impairment', portal: 'neuropsychiatry', targetId: 'a4' },
      { labelTr: 'Majör Depresyon Rehberi', labelEn: 'Major Depression Guideline', portal: 'professional', section: 'disorders', targetId: 'mdd' }
    ]
  },
  {
    id: 'np-b4',
    categoryId: 'B',
    code: 'B.04',
    trSlug: 'inme-sonrasi-mani-ve-sekonder-psikoz',
    enSlug: 'post-stroke-mania-and-secondary-psychosis',
    titleTr: 'İnme Sonrası Mani ve Sekonder Psikoz',
    titleEn: 'Post-Stroke Mania & Secondary Vascular Psychosis',
    subtitleTr: 'Sağ hemisfer/orbitofrontal lezyonlarda akut disinhibisyon, grandiyozite ve reduplikatif paramnezi',
    subtitleEn: 'Right-hemisphere/orbitofrontal lesions causing acute mania, grandiosity, and reduplicative paramnesia',
    summaryTr:
      'İnme sonrası mani, inme sonrası depresyondan çok daha nadirdir (<%2), ancak acil psikiyatride en çarpıcı organik sunumlardan biridir. Klasik olarak sağ hemisfer (özellikle sağ orbitofrontal korteks, sağ bazotemporal, sağ talamus ve sağ kaudat) lezyonlarıyla güçlü laterizasyon gösterir.',
    summaryEn:
      'Post-stroke mania is far less common (<2% of strokes) than depression yet represents a classic emergency neuropsychiatric syndrome. It shows striking lateralization to right-hemisphere lesions—particularly right orbitofrontal, basotemporal, caudate, and thalamic regions. Post-stroke psychosis similarly clusters in right temporoparietal and subcortical lesions.',
    neurobiologyTr:
      'Sağ ventral prefrontal ve limbik inhibitör ağların fokal kaybının sol hemisfer yaklaşım/ödül devreleri üzerindeki kontrolü azaltması ve mezolimbik dopaminerjik tonus artışı.',
    neurobiologyEn:
      'Focal loss of right-hemisphere ventral prefrontal and frontostriatal inhibitory networks, releasing left-hemisphere approach drive and disinhibiting mesolimbic dopaminergic signaling.',
    clinicalFeaturesTr: [
      'İnme sonrası günler-haftalar (bazen aylar) içinde uyku ihtiyacında azalma, basınçlı konuşma, öfori veya irritabilite ve dürtüsel davranış.',
      'Sağ temporopariyetal infarktlarla ilişkili reduplikatif paramnezi (bulunduğu hastanenin başka yerde bir kopyası olduğuna inanma), somatoparafreni ve halüsinasyonlar.',
      'Sıklıkla sol taraflı hafif hemiparezi veya ihmal (neglect) ile birliktelik.'
    ],
    clinicalFeaturesEn: [
      'Acute onset of decreased need for sleep, pressured speech, grandiosity, or hypersexuality within days to months post-stroke.',
      'Right temporoparietal strokes frequently produce reduplicative paramnesia, somatoparaphrenia, and visual/auditory hallucinations.',
      'Often accompanied by subtle left-sided pyramidal signs or hemispatial neglect.'
    ],
    differentialDiagnosisTr: [
      'Post-inme hiperaktif deliryum (dikkat/oryantasyon dalgalanması ön planda)',
      'Geç başlangıçlı primer bipolar bozukluk',
      'İnme sonrası steroid, stimülan veya dopaminerjik ilaç kaynaklı mani'
    ],
    differentialDiagnosisEn: [
      'Hyperactive post-stroke delirium (fluctuating attention and disorientation predominate)',
      'De novo primary bipolar I disorder',
      'Corticosteroid or medication-induced mania during acute hospitalization'
    ],
    workupAndBiomarkersTr: [
      'Acil beyin BT/MRI (sağ orbitofrontal, sağ kaudat, sağ talamik veya sağ temporopariyetal infarkt/hemoraji)',
      'EEG (sekonder nonkonvülzif veya postiktal aktivitenin dışlanması)'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI inspecting right orbitofrontal, basotemporal, caudate, thalamic, or temporoparietal strokes',
      'EEG when fluctuating confusion suggests post-stroke epileptiform activity'
    ],
    redFlagsTr: [
      '50 yaş üstü, bipolar aile öyküsü olmayan hastada ani başlayan ilk manik epizodda nörogörüntüleme yapılmadan primer bipolar tanı konmamalıdır.',
      'Serebrovasküler hastada antipsikotik seçimi QTc, kan basıncı dalgalanması ve inme/mortalite uyarıları dikkate alınarak yapılmalıdır.'
    ],
    redFlagsEn: [
      'New-onset mania after age 50 without personal or family bipolar history requires neuroimaging before labeling primary bipolar disorder.',
      'Monitor QTc, orthostasis, and cerebrovascular warnings carefully when prescribing antipsychotics.'
    ],
    managementHierarchyTr: [
      'Duygudurum dengeleyiciler (valproat, lityum—renal/nörotoksisite ve inme sonrası sıvı dengesi izlenerek) veya düşük-orta doz atipik antipsikotikler (olanzapin, risperidon, aripiprazol, ketiapin) semptom kontrolünde etkilidir.',
      'Uyku-uyanıklık düzenlemesi, düşük uyaranlı ortam ve ilaç etkileşimlerinin (valproat-aspirin/warfarin bağlanma etkileri) takibi gerekir.'
    ],
    managementHierarchyEn: [
      'Mood stabilizers (valproate, or lithium with strict hydration/neurotoxicity monitoring) and cautious atypical antipsychotics effectively control secondary mania.',
      'Adjust doses gradually in older stroke brains to minimize sedation, ataxia, and drug-induced parkinsonism.'
    ],
    clinicalPearlsTr: [
      'Sağ hemisfer inmeli hastalarda sol taraf güçsüzlüğü hafifken davranışsal mani/psikoz hastayı ilk psikiyatri servisine getirebilir.',
      'Reduplikatif paramnezi neredeyse her zaman sağ frontal-pariyetal ağ hasarına işaret eden yüksek değerli bir lokalizasyon bulgusudur.'
    ],
    clinicalPearlsEn: [
      'Right caudate or orbitofrontal strokes with minimal motor deficit frequently arrive at psychiatric services first.',
      'Reduplicative paramnesia is a high-yield bedside clue to right frontoparietal network injury.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Başka Bir Sağlık Durumuna Bağlı Bipolar/Psikotik Bozukluk · ICD-11: 6E61 / 6E62',
    icdDsmFramingEn: 'DSM-5-TR: Bipolar/Psychotic Disorder Due to Another Medical Condition · ICD-11: 6E61 / 6E62',
    references: [
      'Robinson RG et al. — Mood disorders in stroke patients: importance of location of lesion (Brain)',
      'Santos CO et al. — Post-stroke mania: systematic review of anatomical correlates'
    ],
    crossLinks: [
      { labelTr: 'Sağ Hemisfer Sendromları', labelEn: 'Right-Hemisphere Syndromes', portal: 'neuropsychiatry', targetId: 'j4' },
      { labelTr: 'Valproat Monografı', labelEn: 'Valproate Monograph', portal: 'professional', section: 'treatments', targetId: 'valproate' }
    ]
  },
  {
    id: 'np-b5',
    categoryId: 'B',
    code: 'B.05',
    trSlug: 'psodobulber-duygulanim-pba',
    enSlug: 'pseudobulbar-affect',
    titleTr: 'Psödobulber Duygulanım (PBA / İstemdışı Duygulanım İfadesi)',
    titleEn: 'Pseudobulbar Affect (PBA / Involuntary Emotional Expression)',
    subtitleTr: 'İçsel ruh haliyle uyumsuz patolojik gülme ve ağlama atakları ile depresyon ayırımı',
    subtitleEn: 'Pathological laughing and crying dissociated from internal mood vs depressive episodes',
    summaryTr:
      'Psödobulber duygulanım (PBA), inme, ALS, MS, TBH ve Parkinson/atipik parkinsonizm hastalarında görülen, içsel duygusal durumla orantısız veya tamamen zıt ani, kontrol edilemeyen ağlama ya da gülme ataklarıdır. Sıklıkla majör depresyon sanılarak yanlış değerlendirilir.',
    summaryEn:
      'Pseudobulbar affect (PBA) is characterized by sudden, stereotyped, involuntary episodes of crying or laughing that are disproportionate to or incongruent with the patient’s underlying mood. It occurs across stroke, ALS, MS, and TBI and is frequently misdiagnosed as depression.',
    neurobiologyTr:
      'Frontal korteksten beyin sapı duygulanım merkezlerine ve serebelluma uzanan kortikobulber ve serebellopontin modülasyon yolaklarının bilateral kesintiye uğraması ("disinhibition of brainstem affective motor generators").',
    neurobiologyEn:
      'Loss of descending prefrontal and cortico-ponto-cerebellar inhibitory gating over brainstem emotional expression centers.',
    clinicalFeaturesTr: [
      'Saniyeler-dakikalar süren, önemsiz veya nötr uyaranlarla tetiklenen ani ağlama ya da gülme nöbetleri.',
      'Hasta atak sırasında "Aslında üzgün değilim ama ağlamamı durduramıyorum" şeklinde içgörü taşır.',
      'Epizodlar arasında kalıcı çökkünlük, anhedoni, suçluluk veya intihar düşüncesi yoktur (eşzamanlı depresyon yoksa).'
    ],
    clinicalFeaturesEn: [
      'Brief, stereotyped outbursts of crying or laughing triggered by minor or incongruent stimuli.',
      'Preserved insight: patients often report feeling embarrassed rather than persistently sad between episodes.',
      'Absence of sustained vegetative or cognitive symptoms of depression unless comorbid mood disorder coexists.'
    ],
    differentialDiagnosisTr: [
      'Majör depresif bozukluk veya inme sonrası depresyon',
      'Jelastık (gülme) veya dakristik (ağlama) nöbetler (hipotalamik hamartom / epileptik odak)',
      'Bipolar hipomanik taşkınlık'
    ],
    differentialDiagnosisEn: [
      'Major depressive disorder (sustained sadness rather than transient motor-emotional outbursts)',
      'Gelastic or dacrystic seizures (ictal automatisms, altered awareness, abnormal EEG)',
      'Manic euphoria or rapid mood cycling'
    ],
    workupAndBiomarkersTr: [
      'Öyküyle tetikleyici-duygulanım uyumsuzluğunun ve epizodlar arası bazal duygudurumun sorgulanması',
      'Altta yatan bilateral kortikobulber hastalığın (inme, ALS, MS) nörogörüntüleme ve nörolojik muayenesi'
    ],
    workupAndBiomarkersEn: [
      'Detailed phenomenology separating episodic expression outbursts from sustained baseline mood',
      'Neurological examination for dysarthria, dysphagia, brisk jaw jerk, and MRI lesion localization'
    ],
    redFlagsTr: [
      'PBA nöbetlerine eklenen dil fasikülasyonları, disartri ve disfaji ALS açısından acil nörolojik değerlendirme gerektirir.',
      'PBA için dekstrometorfan/kinidin seçerken QTc uzaması ve CYP2D6 etkileşimleri kontrol edilmelidir.'
    ],
    redFlagsEn: [
      'Coexisting tongue fasciculations, bulbar dysarthria, or dysphagia necessitates urgent evaluation for motor neuron disease (ALS).',
      'Screen baseline QTc and CYP2D6/serotonergic interactions if dextromethorphan/quinidine is considered.'
    ],
    managementHierarchyTr: [
      'İlk olarak hastaya ve ailesine nörolojik açıklama yapılarak utanç ve sosyal kaçınma azaltılır.',
      'Farmakoterapide düşük doz SSRI’lar (sertralin, sitalopram, fluoksetin) veya TKA’lar (nortriptilin/amitriptilin — antikolinerjik profil gözetilerek) sıkça günler içinde hızlı yanıt verir.',
      'Onaylı bölgelerde dekstrometorfan/kinidin kombinasyonu yüksek kanıt düzeyine sahiptir (kalp iletim/QTc ve MAOI kontrendikasyonlarına dikkat).'
    ],
    managementHierarchyEn: [
      'Provide clear neuroanatomical psychoeducation so patients and families understand attacks are involuntary.',
      'Low-dose SSRIs often attenuate PBA rapidly (frequently within days, faster than typical antidepressant latency).',
      'Dextromethorphan/quinidine holds specific regulatory approval in several jurisdictions, subject to QTc, CYP2D6, and serotonergic interaction screening.'
    ],
    clinicalPearlsTr: [
      'SSRI’lara depresyonda 4–6 hafta beklenirken, PBA’da yanıt sıklıkla 3–7 gün içinde görülür.',
      'İlaçla rahatlama sağlanmazsa ve nöbet stereotipikse jelsatik epilepsi açısından EEG düşünülmelidir.'
    ],
    clinicalPearlsEn: [
      'Unlike depressive episodes, PBA frequently improves within days of initiating a low-dose SSRI.',
      'Strictly stereotyped laughing attacks with altered awareness or autonomic aura warrant EEG for gelastic seizures.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Nörolojik Durumlarla İlişkili Duygulanım Düzenleme Bozukluğu · ICD-11: MB24.6 / 8E4Y',
    icdDsmFramingEn: 'DSM-5-TR: Neurologic Involuntary Emotional Expression Disorder · ICD-11: MB24.6 / 8E4Y',
    references: [
      'Ahmed A & Simmons Z — Pseudobulbar affect: prevalence and management (Therapeutics and Clinical Risk Management)',
      'Miller A et al. — Pseudobulbar affect (PBA) pathophysiology and treatment consensus'
    ],
    crossLinks: [
      { labelTr: 'Reçeteleme Asistanı (QTc)', labelEn: 'Prescribing Assistant (QTc)', portal: 'prescribing_assistant' },
      { labelTr: 'İnme Sonrası Depresyon', labelEn: 'Post-Stroke Depression', portal: 'neuropsychiatry', targetId: 'b1' }
    ]
  },
  {
    id: 'np-b6',
    categoryId: 'B',
    code: 'B.06',
    trSlug: 'cadasil-ve-kucuk-damar-hastaligi',
    enSlug: 'cadasil-and-small-vessel-white-matter-disease',
    titleTr: 'CADASIL ve Genetik Küçük Damar Beyin Hastalıkları',
    titleEn: 'CADASIL & Genetic Cerebral Small Vessel Disease',
    subtitleTr: 'Auralı migren, erken tekrarlayan subkortikal inmeler ve genç erişkinde depresyon/demans',
    subtitleEn: 'Migraine with aura, recurrent subcortical strokes, and young-adult mood/cognitive decline',
    summaryTr:
      'CADASIL (NOTCH3 mutasyonuna bağlı otozomal dominant serebral arteriyopati), vasküler demans ve genç erişkin inmesinin en iyi tanımlanmış kalıtsal nedenidir. Klinik tablo sıklıkla 20–30’lu yaşlarda auralı migren ve depresif/bipolar benzeri duygudurum epizodlarıyla başlar, ardından tekrarlayan laküner inmeler ve vasküler demans gelişir.',
    summaryEn:
      'CADASIL (Cerebral Autosomal Dominant Arteriopathy with Subcortical Infarcts and Leukoencephalopathy), caused by NOTCH3 mutations, is the prototypical hereditary small-vessel brain disease. It often presents in young adulthood with migraine with aura and recurrent depressive or mood episodes years before subcortical strokes and dementia.',
    neurobiologyTr:
      'NOTCH3 reseptör mutasyonları nedeniyle küçük serebral arteriyollerin düz kas hücrelerinde granüler osmiyofilik materyal (GOM) birikimi, progresif damar duvarı fibrozisi ve kronik derin beyaz madde iskemisi.',
    neurobiologyEn:
      'Missense mutations in NOTCH3 cause degeneration of vascular smooth muscle cells with granular osmiophilic material (GOM) accumulation, progressive arteriolar stenosis, and chronic white-matter hypoperfusion.',
    clinicalFeaturesTr: [
      'Genç yaşta atipik auralı migren öyküsü ve açıklanamayan erken duygudurum epizodları (depresyon, apati, nadiren mani).',
      'Kardiyovasküler klasik risk faktörü olmadan gelişen subkortikal iskemik ataklar ve yürütücü işlev yıkımı.',
      'Aile öyküsünde erken inme, migren ve orta yaşlı demans birlikteliği.'
    ],
    clinicalFeaturesEn: [
      'Early-adult migraine with complex/prolonged aura and recurrent depressive episodes or apathy.',
      'Recurrent lacunar infarcts and progressive executive slowing despite absent traditional vascular risk factors.',
      'Autosomal dominant family pedigree of early stroke, migraine, and midlife cognitive decline.'
    ],
    differentialDiagnosisTr: [
      'Multipl skleroz (beyin MRI beyaz madde lezyonları genç hastada sıklıkla MS ile karıştırılır)',
      'Sporadik hipertansif küçük damar hastalığı',
      'CARASIL (HTRA1), Fabry hastalığı ve mitokondriyal MELAS'
    ],
    differentialDiagnosisEn: [
      'Multiple sclerosis (young-adult white-matter hyperintensities frequently misdiagnosed as demyelination)',
      'Sporadic hypertensive arteriolosclerosis',
      'Other hereditary vasculopathies (CARASIL, Fabry disease, COL4A1/2)'
    ],
    workupAndBiomarkersTr: [
      'Beyin MRI FLAIR: Anterior temporal kutuplarda ve eksternal kapsülde karakteristik simetrik beyaz madde hiperintensitesi.',
      'NOTCH3 gen dizi analizi (altın standart; EGFr domenlerinde sistein değişikliği)'
    ],
    workupAndBiomarkersEn: [
      'Brain MRI FLAIR showing highly characteristic involvement of anterior temporal poles and external capsules.',
      'NOTCH3 molecular genetic testing (confirming cysteine-altering pathogenic variant).'
    ],
    redFlagsTr: [
      'CADASIL’de triptanlar ve vazokonstriktör migren ilaçlarından teorik iskemik risk nedeniyle kaçınılır.',
      'Migren + erken depresyon + beyaz madde lezyonu olan hastada MS tanısı koymadan önce anterior temporal kutuplara bakılmalıdır.'
    ],
    redFlagsEn: [
      'Avoid vasoconstrictive triptans/ergots in CADASIL migraine management due to ischemic vulnerability.',
      'Always check anterior temporal poles on MRI before diagnosing MS in young patients with migraine and mood episodes.'
    ],
    managementHierarchyTr: [
      'Hastalığı durduran spesifik genetik tedavi henüz yoktur; sigaranın kesinlikle bırakılması, ılımlı kan basıncı kontrolü (aşırı hipotansiyondan kaçınarak) ve inme önlemi temeldir.',
      'Depresyon tedavisinde SSRI/SNRI’lar ve psikoterapi kullanılır; migrende antiepileptik veya CGRP dışı/vasküler güvenli yaklaşımlar nöroloji ile koordine edilir.'
    ],
    managementHierarchyEn: [
      'No disease-modifying cure exists; strict smoking cessation, balanced blood pressure control (avoiding hypoperfusion), and vascular risk management slow progression.',
      'Treat comorbid depression with low-anticholinergic antidepressants and CBT; coordinate migraine prophylaxis avoiding vasoconstrictors.'
    ],
    clinicalPearlsTr: [
      'Genç yaşta antidepresana dirençli depresyonu, auralı migreni ve "MS benzeri" MRI bulgusu olan hastada anterior temporal lob beyaz maddesi CADASIL ipucudur.',
      'İntrakraniyal mikrokana varlığında agresif antitrombotik kararları nöroloji konsültasyonuyla bireyselleştirilir.'
    ],
    clinicalPearlsEn: [
      'Anterior temporal pole and external capsule FLAIR hyperintensity separates CADASIL from MS in young psychiatric/migraine presentations.',
      'Genetic counseling should address predictive testing ethics in asymptomatic adult relatives.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Vasküler Nörobilişsel Bozukluk / Genetik Serebral Arteriyopati · ICD-11: 8B22.4',
    icdDsmFramingEn: 'DSM-5-TR: Vascular Neurocognitive Disorder (CADASIL) · ICD-11: 8B22.4',
    references: [
      'Chabriat H et al. — CADASIL: clinical features, MRI signatures and genetics (Lancet Neurology)',
      'EAN Guideline on Cerebral Small Vessel Disease (Monogenic SVD)'
    ],
    crossLinks: [
      { labelTr: 'Vasküler Demans', labelEn: 'Vascular Cognitive Impairment', portal: 'neuropsychiatry', targetId: 'a4' },
      { labelTr: 'Multipl Skleroz Nöropsikiyatrisi', labelEn: 'Multiple Sclerosis Neuropsychiatry', portal: 'neuropsychiatry', targetId: 'f6' }
    ]
  },
  {
    id: 'np-b7',
    categoryId: 'B',
    code: 'B.07',
    trSlug: 'talamik-ve-frontal-subkortikal-inme-sendromlari',
    enSlug: 'thalamic-and-frontal-subcortical-stroke-syndromes',
    titleTr: 'Talamik ve Frontal-Subkortikal İnme Davranışsal Sendromları',
    titleEn: 'Thalamic & Frontal-Subcortical Stroke Behavioral Syndromes',
    subtitleTr: 'Stratejik infarkt demansı, talamik afazi/amnezi, konfabulasyon ve diseksekütif çöküş',
    subtitleEn: 'Strategic-infarct dementia, thalamic amnesia, confabulation, and dysexecutive collapse',
    summaryTr:
      'Talamus, kaudat başı ve internal kapsül genu gibi stratejik subkortikal bağlantı düğümlerindeki küçük tekil infarktlar, minimal motor güçsüzlüğe karşın ani amnezi, abuli, konfabulasyon veya şizofreni benzeri tablolar oluşturabilir.',
    summaryEn:
      'Small strategic infarcts in subcortical relay hubs—the mediodorsal/anterior thalamus, caudate head, or genu of internal capsule—can abruptly produce severe amnesia, abulia, confabulation, or acute confusion despite minimal motor weakness.',
    neurobiologyTr:
      'Talamokortikal projeksiyonların (mamillotalamik traktus, mediyodorsal nükleus, anterior talamik nükleus) hasarı, uzak kortikal alanlarda fonksiyonel baskılanmaya (diaschisis) yol açar.',
    neurobiologyEn:
      'Disruption of mammillothalamic and mediodorsal thalamocortical loops induces widespread cortical diaschisis across prefrontal and limbic networks.',
    clinicalFeaturesTr: [
      'Anterior/paramedyan talamik infarkt: Ani apati/somnolans, anterograd amnezi ve zamansal konfabulasyon ("palimnestic" veya dikey bakış bozukluğu eşliği).',
      'Kaudat infarktları: Abuli, disinhibisyon veya akut agresyon.',
      'İnternal kapsül genu infarktı: Ani başlangıçlı fluktuan konfüzyon, dikkat dağınıklığı ve yürütücü kayıp ("capsular genu dementia").'
    ],
    clinicalFeaturesEn: [
      'Anterior/paramedian thalamic stroke: sudden hypersomnolence, abulia, severe anterograde amnesia, and confabulation.',
      'Caudate head infarcts: abrupt behavioral apathy alternating with disinhibition or agitation.',
      'Inferior genu of internal capsule infarct: acute fluctuating confusion and dysexecutive syndrome ("capsular genu dementia").'
    ],
    differentialDiagnosisTr: [
      'Wernicke-Korsakoff sendromu (mamillotalamik yolak ortak tutulumu nedeniyle)',
      'Geçici global amnezi (TGA: genellikle 24 saat içinde tam düzelme)',
      'Primer akut deliryum veya disosiyatif amnezi'
    ],
    differentialDiagnosisEn: [
      'Wernicke-Korsakoff syndrome (overlapping mammillothalamic-thalamic pathology)',
      'Transient global amnesia (self-limited <24 hours without DWI lesion outside hippocampus)',
      'Acute dissociative amnesia or toxic-metabolic delirium'
    ],
    workupAndBiomarkersTr: [
      'Acil difüzyon ağırlıklı MRI (DWI) — Percheron arteri bilateral talamik veya küçük kapsül genu infarktı BT’de kolayca gözden kaçar.',
      'Tiamin eksikliği şüphesi varsa ampirik IV tiamin (MRI beklerken gecikmeden)'
    ],
    workupAndBiomarkersEn: [
      'Urgent brain MRI-DWI (initial non-contrast CT frequently misses small thalamic or Percheron-artery infarcts).',
      'Empiric parenteral thiamine whenever nutritional deficiency/Wernicke remains on the differential.'
    ],
    redFlagsTr: [
      'Ani başlayan konfabulasyon + uyku hali + yukarı bakış kısıtlılığı klasik paramedyan talamik/mezensefalik infarkt (Percheron arteri) uyarısıdır.',
      'Normal BT sonucu akut vasküler nöropsikiyatrik sendromu dışlamaz.'
    ],
    redFlagsEn: [
      'Abrupt hypersomnolence, vertical gaze paresis, and amnesia signal potential artery of Percheron occlusion.',
      'A normal acute non-contrast CT never rules out a strategic thalamic or subcortical infarct.'
    ],
    managementHierarchyTr: [
      'Akut inme penceresinde acil nörolojik/trombolitik/trombektomi değerlendirmesi ve sonrasında sekonder vasküler koruma.',
      'Bilişsel ve davranışsal rehabilitasyon: Harici bellek destekleri, uyku-uyanıklık stabilizasyonu ve dikkatli semptomatik destek.'
    ],
    managementHierarchyEn: [
      'Immediate stroke-team evaluation in the acute window followed by secondary vascular prevention.',
      'Cognitive rehabilitation using external memory compensatory strategies, sleep-wake regulation, and cautious behavioral support.'
    ],
    clinicalPearlsTr: [
      'Motor defisiti olmayan hastada saatler içinde gelişen ağır apati ve konfabulasyon "psikiyatrik" değil, aksine stratejik talamik inme şüphesi doğurmalıdır.',
      'Sol talamik lezyonlar sözel bellek ve talamik afaziyle; sağ talamik lezyonlar görsel-mekansal ihmal ve duygusal aprosodiyle ilişkilidir.'
    ],
    clinicalPearlsEn: [
      'Acute-onset amnesia and abulia with minimal limb weakness is a classic presentation of thalamic or capsular genu infarction.',
      'Beware mislabeling acute confabulation as primary psychosis or malingering before DWI MRI.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Stratejik İnme / Vasküler Nörobilişsel Bozukluk · ICD-11: 8B11 / 6D81',
    icdDsmFramingEn: 'DSM-5-TR: Vascular Neurocognitive Disorder (Strategic Subcortical Infarct) · ICD-11: 8B11 / 6D81',
    references: [
      'Schmahmann JD — Vascular syndromes of the thalamus (Stroke)',
      'Tatemichi TK et al. — Confusion and memory loss from capsular genu infarction (Neurology)'
    ],
    crossLinks: [
      { labelTr: 'İnme Sonrası Apati & Abuli', labelEn: 'Post-Stroke Apathy & Abulia', portal: 'neuropsychiatry', targetId: 'b2' },
      { labelTr: 'Frontal-Subkortikal Devreler', labelEn: 'Frontal-Subcortical Circuits', portal: 'neuropsychiatry', targetId: 'j1' }
    ]
  },
  {
    id: 'np-b8',
    categoryId: 'B',
    code: 'B.08',
    trSlug: 'subdural-hematom-ve-sessiz-vaskuler-taklitler',
    enSlug: 'subdural-hematoma-and-silent-cerebrovascular-mimics',
    titleTr: 'Kronik Subdural Hematom ve Sessiz Serebrovasküler Taklitler',
    titleEn: 'Chronic Subdural Hematoma & Silent Cerebrovascular Mimics',
    subtitleTr: 'Minör kafa travması sonrası sinsi demans/psikoz, dural AV fistül ve venöz tromboz',
    subtitleEn: 'Insidious dementia/psychosis after minor trauma, dural AV fistula, and cerebral venous thrombosis',
    summaryTr:
      'Kronik subdural hematom (KSDH), sıklıkla yaşlılarda veya antikoagülan kullananlarda haftalar önce yaşanmış unutulmuş küçük bir düşme sonrası dalgalanan konfüzyon, apati, psikoz veya "hızlı ilerleyen demans" görünümüyle psikiyatriye başvurabilir. Dural arteriyovenöz fistüller ve serebral venöz sinüs trombozu da sessiz organik taklitler arasındadır.',
    summaryEn:
      'Chronic subdural hematoma (cSDH) can present weeks after forgotten minor head trauma—especially in older adults or anticoagulated patients—as fluctuating confusion, apathy, depression, psychosis, or reversible dementia. Dural arteriovenous fistulas (dAVF) and cerebral venous thrombosis represent additional treatable vascular mimics.',
    neurobiologyTr:
      'Köprü venlerin yırtılmasıyla oluşan yavaş venöz kanama ve enflamatuvar membran gelişimi kortikal basıya ve vasküler otoregülasyon bozulmasına yol açar; dAVF’de ise venöz hipertansiyon derin talamik konjesyona neden olur.',
    neurobiologyEn:
      'Tearing of bridging cortical veins generates an expanding encapsulated subdural collection causing mass effect and impaired perfusion; dAVFs elevate venous pressure leading to reversible thalamic/cortical encephalopathy.',
    clinicalFeaturesTr: [
      'Haftalar içinde gelişen baş ağrısı (her zaman olmaz), dalgalanan uyanıklık, yürüyüş bozukluğu ve kişilik değişikliği.',
      'Psikiyatrik servislerde tedaviye dirençli görünen "yeni başlangıçlı apati veya depresyon" tablosu.',
      'Serebral venöz sinüs trombozunda baş ağrısı, papilödem, nöbetler ve subakut konfüzyon.'
    ],
    clinicalFeaturesEn: [
      'Subacute personality change, psychomotor slowing, gait unsteadiness, and fluctuating confusion (headache may be absent in older adults).',
      'Apparent treatment-resistant late-life depression or reversible dementia.',
      'Cerebral venous thrombosis: progressive headache, visual obscurations, seizures, and behavioral alteration.'
    ],
    differentialDiagnosisTr: [
      'Hızlı ilerleyen Alzheimer hastalığı veya NPH',
      'İlaç toksisitesi veya metabolik deliryum',
      'Dural arteriyovenöz fistül (venöz konjesyona bağlı geri döndürülebilir demans)'
    ],
    differentialDiagnosisEn: [
      'Rapidly progressive dementia or normal pressure hydrocephalus',
      'Medication-induced encephalopathy or metabolic delirium',
      'Dural arteriovenous fistula causing thalamic venous congestion'
    ],
    workupAndBiomarkersTr: [
      'Acil kontrastsız beyin BT (kronik KSDH’de izodens olabileceği unutulmamalıdır; bilateral izodens KSDH’de orta hat kayması olmayabilir!).',
      'Şüpheli olgularda kontrastlı MRI / MR venografi (MRV) ve antikoagülan/INR/trombosit kontrolü.'
    ],
    workupAndBiomarkersEn: [
      'Urgent brain CT (note: subacute/chronic bilateral isodense SDH may lack midline shift and requires careful sulcal inspection).',
      'Brain MRI / MR venography when dAVF or venous sinus thrombosis is suspected, plus coagulation profile.'
    ],
    redFlagsTr: [
      'Antikoagülan/antiplatelet kullanan yaşlı hastada yeni başlayan konfüzyon, düşme eğilimi veya depresif küntlük aksine kanıt olana kadar intrakraniyal patoloji açısından görüntüleme gerektirir.',
      'Pupil asimetrisi veya ilerleyici bilinç bulanıklığı acil beyin cerrahisi konsültasyonudur.'
    ],
    redFlagsEn: [
      'Any new cognitive slowing, unsteadiness, or behavioral shift in an anticoagulated patient warrants prompt neuroimaging.',
      'Anisocoria or declining consciousness constitutes an immediate neurosurgical emergency.'
    ],
    managementHierarchyTr: [
      'Beyin cerrahisi değerlendirmesi: Semptomatik KSDH’de burr-hole drenaj, seçilmiş olgularda orta meningeal arter embolizasyonu veya konservatif izlem.',
      'KSDH mevcutken antipsikotik veya sedatiflerle semptom baskılamaya çalışmak bilinç takibini maskeleyebilir ve herniasyon işaretlerini geciktirebilir.'
    ],
    managementHierarchyEn: [
      'Urgent neurosurgical consultation for symptomatic evacuation, middle meningeal artery embolization evaluation, or monitored observation.',
      'Avoid masking evolving mass effect with sedating psychotropics; reverse anticoagulation strictly per neurosurgical protocol.'
    ],
    clinicalPearlsTr: [
      'Bilateral KSDH’de orta hat yapıları simetrik sıkıştığı için BT’de kayma görülmeyebilir; ventriküllerin sıkışması ve kortikal sulkusların silinmesi ("tavşan kulağı" görünümü) anahtar ipucudur.',
      'KSDH drenajı sonrası psikiyatrik belirtiler ve "demans" sıklıkla çarpıcı biçimde geri döner.'
    ],
    clinicalPearlsEn: [
      'Bilateral isodense subdural hematomas lack midline shift—look for effaced cortical sulci and compressed ventricles.',
      'Surgical evacuation often reverses weeks of apparent "dementia" or apathy remarkably quickly.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Kafa Travması / Subdural Hematom İlişkili Nörobilişsel Bozukluk · ICD-11: NA07.6',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive Disorder Due to Subdural Hematoma · ICD-11: NA07.6',
    references: [
      'Kolias AG et al. — Chronic subdural haematoma: modern management and emerging therapies (Nature Reviews Neurology)',
      'Sapra H et al. — Reversible dementia due to dural arteriovenous fistula'
    ],
    crossLinks: [
      { labelTr: 'Yapısal MRI Paternleri', labelEn: 'Structural MRI Interpretation', portal: 'neuropsychiatry', targetId: 'k2' },
      { labelTr: 'Deliryum Monografı', labelEn: 'Delirium Guide', portal: 'professional', section: 'disorders', targetId: 'delirium' }
    ]
  },

  // =========================================================================
  // CATEGORY C — Movement Disorders & Basal Ganglia (8 topics)
  // =========================================================================
  {
    id: 'np-c1',
    categoryId: 'C',
    code: 'C.01',
    trSlug: 'parkinson-hastaligi-psikozu',
    enSlug: 'parkinson-disease-psychosis',
    titleTr: 'Parkinson Hastalığı Psikozu (PDP)',
    titleEn: 'Parkinson Disease Psychosis (PDP)',
    subtitleTr: 'Minör illüzyonlardan görsel halüsinasyonlara, ilaç tetikleyicileri ve motor-koruyucu tedavi',
    subtitleEn: 'Minor illusions to visual hallucinations, dopaminergic triggers, and motor-sparing treatment',
    summaryTr:
      'Parkinson hastalığı psikozu (PDP), genellikle hastalığın ilerleyen yıllarında ortaya çıkar ve minör fenomenlerle (yan taraftan biri geçiyormuş hissi veya illüzyonlar) başlayıp iyi şekillenmiş görsel halüsinasyonlara ve paranoyak/kıskançlık sanrılarına ilerleyebilir.',
    summaryEn:
      'Parkinson disease psychosis (PDP) typically emerges later in the disease course, evolving from minor phenomena (sense of presence or passage) to formed visual hallucinations and, as insight fades, paranoid or Othello-type jealousy delusions.',
    neurobiologyTr:
      'Ekzojen dopaminerjik uyarım zemininde görsel asosiyasyon korteksinde 5-HT2A reseptör upregülasyonu, kortikal alfa-sinüklein yükü ve kolinerjik dejenerasyonun etkileşimi.',
    neurobiologyEn:
      'Interaction between chronic dopaminergic replacement, upregulated cortical 5-HT2A receptors in visual processing networks, cortical Lewy pathology, and cholinergic depletion.',
    clinicalFeaturesTr: [
      'Özellikle loş ışıkta veya akşam saatlerinde beliren minör illüzyonlar ve "birinin yanında durduğu" hissi.',
      'Sessiz insan/hayvan figürleri şeklinde görsel halüsinasyonlar; işitsel halüsinasyonlar nadir olup genellikle sekonder eşlikçidir.',
      'İçgörü kaybolduğunda eşe yönelik sadakatsizlik sanrısı (Othello sendromu — sıklıkla dopamin agonistleriyle tetiklenir) veya zehirlenme şüphesi.'
    ],
    clinicalFeaturesEn: [
      'Dim-light visual illusions, passage hallucinations, and presence phenomena early in the course.',
      'Formed visual hallucinations of people or animals; auditory hallucinations are less common.',
      'Loss of insight yielding persecutory or delusional jealousy (Othello syndrome, especially with dopamine agonists).'
    ],
    differentialDiagnosisTr: [
      'Akut enfeksiyon/dehidrasyon/elektrolit bozukluğuna bağlı deliryum (ani başlangıç)',
      'Lewy cisimcikli demans (bilişsel yıkım motor bulgularla eşzamanlı veya önceyse)',
      'Dopamin agonisti aşırı dozajı veya uyku yoksunluğu'
    ],
    differentialDiagnosisEn: [
      'Intercurrent infection, dehydration, or metabolic delirium triggering abrupt hallucinations',
      'Dementia with Lewy bodies (if dementia preceded motor parkinsonism)',
      'Acute dopaminergic overdose or amantadine toxicity'
    ],
    workupAndBiomarkersTr: [
      'Tam tıbbi/enfeksiyöz deliryum taraması (idrar, elektrolit, oksijenasyon)',
      'Tüm antiparkinson ilaçların başlangıç ve son doz artış tarihleriyle kronolojik korelasyonu'
    ],
    workupAndBiomarkersEn: [
      'Systematic medical rule-out of acute infection, dehydration, hyponatremia, and hypoxia',
      'Chronological review of recent antiparkinsonian dose escalations'
    ],
    redFlagsTr: [
      'PDP hastasına haloperidol, risperidon, olanzapin veya aripiprazol verilmesi ciddi akinetik kriz ve motor çöküş riski taşır.',
      'Othello sanrısı veya agresyon aile güvenliği açısından yakın değerlendirme gerektirir.'
    ],
    redFlagsEn: [
      'Avoid D2-blocking antipsychotics (haloperidol, risperidone, olanzapine, aripiprazole), which precipitate severe motor worsening.',
      'Assess safety carefully when Othello-type jealousy delusions emerge.'
    ],
    managementHierarchyTr: [
      '1. Akut deliryum nedenlerini tedavi et. 2. İlaç sadeleştirmesi: Önce antikolinerjikler, sonra amantadin, MAO-B inhibitörleri, dopamin agonistleri ve COMT inhibitörleri azaltılır/kesilir; levodopa temel motor işlev için mümkün olduğunca korunur.',
      '3. İçgörü kaybı veya yoğun sıkıntı sürerse seçilmiş ajanlar: Düşük doz klozapin (en güçlü randomize etkinlik; ANC takibi zorunlu), düşük doz ketiapin (yaygın klinik kullanım, ancak kanıtı daha karmaşık) veya onaylı ülkelerde pimavanserin (5-HT2A ters agonisti, D2 blokajı yok; QTc kontrolüyle).'
    ],
    managementHierarchyEn: [
      '1. Treat intercurrent medical triggers. 2. Taper offending antiparkinsonian agents sequentially (anticholinergics -> amantadine -> MAO-B inhibitors -> dopamine agonists -> COMT inhibitors) while preserving L-DOPA.',
      '3. When pharmacotherapy is needed, select motor-sparing agents: clozapine (strongest efficacy; mandatory ANC monitoring), pimavanserin (5-HT2A inverse agonist without D2 blockade where approved; check QTc), or cautious low-dose quetiapine.'
    ],
    clinicalPearlsTr: [
      'Görsel halüsinasyonları olup bunlardan korkmayan ve içgörüsü tam olan hastaya gereksiz antipsikotik başlamak yerine aydınlatmayı artırmak ve ilaçları sadeleştirmek yeterlidir.',
      'Rivastigmin eşlik eden demans ve görsel halüsinasyon yükünü azaltmaya yardımcı olabilir.'
    ],
    clinicalPearlsEn: [
      'Improving ambient lighting and trimming adjunct PD medications often resolves benign hallucinations with intact insight.',
      'Check QTc before combining pimavanserin or quetiapine with other QT-prolonging drugs.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Parkinson Hastalığı / İlaca Bağlı Psikotik Bozukluk · ICD-11: 6E61 / 8A00.0',
    icdDsmFramingEn: 'DSM-5-TR: Psychotic Disorder Due to Parkinson Disease / Dopaminergic Medication · ICD-11: 6E61 / 8A00.0',
    references: [
      'Seppi K et al. — Update on treatments for nonmotor symptoms of Parkinson disease (MDS Evidence-Based Review)',
      'NICE Guideline NG71 — Managing psychotic symptoms in Parkinson disease'
    ],
    crossLinks: [
      { labelTr: 'Parkinson Hastalığı Demansı', labelEn: 'Parkinson Disease Dementia', portal: 'neuropsychiatry', targetId: 'a5' },
      { labelTr: 'Klozapin Monografı', labelEn: 'Clozapine Monograph', portal: 'professional', section: 'treatments', targetId: 'clozapine' }
    ]
  },
  {
    id: 'np-c2',
    categoryId: 'C',
    code: 'C.02',
    trSlug: 'durtu-kontrol-bozukluklari-ve-dds',
    enSlug: 'impulse-control-disorders-dopamine-dysregulation',
    titleTr: 'Dürtü Kontrol Bozuklukları ve Dopamin Disregülasyon Sendromu',
    titleEn: 'Impulse Control Disorders & Dopamine Dysregulation Syndrome',
    subtitleTr: 'Dopamin agonistlerine bağlı kumar, hiperseksüalite, kompulsif alışveriş ve punding',
    subtitleEn: 'Dopamine-agonist gambling, hypersexuality, compulsive shopping, binge eating, and punding',
    summaryTr:
      'Dürtü kontrol bozuklukları (ICD: patolojik kumar, kompulsif alışveriş, hiperseksüalite, tıkınırcasına yeme) ve stereotipik amaçsız uğraşlar (punding), dopamin agonistleri (pramipeksol, ropinirol, rotigotin) alan Parkinson ve Huzursuz Bacak Sendromu hastalarında belirgin bir iyatrojenik risktir. Dopamin disregülasyon sendromu (DDS) ise kompulsif levodopa aşırı alımı ile karakterizedir.',
    summaryEn:
      'Impulse control disorders (ICDs)—pathological gambling, hypersexuality, compulsive buying, binge eating—along with punding are major iatrogenic complications of D2/D3-preferring dopamine agonists in PD and restless legs syndrome. Dopamine dysregulation syndrome (DDS) involves compulsive self-escalation of L-DOPA beyond motor necessity.',
    neurobiologyTr:
      'Nispeten korunmuş ventral striatal (mezolimbik) devrelerin D3-afiniteli dopamin agonistleri veya pulsatil levodopa tarafından aşırı uyarılması, ödül duyarlılığını artırıp olumsuz sonuçlardan öğrenmeyi ("loss-chasing") köreltir.',
    neurobiologyEn:
      'Overstimulation of relatively spared ventral striatal (mesolimbic) reward pathways by D3-preferring dopamine agonists or pulsatile L-DOPA skews reinforcement learning toward reward anticipation and impairs negative-feedback inhibition.',
    clinicalFeaturesTr: [
      'Kumar, cinsel uğraşlar, çevrimiçi alışveriş veya gece aşırı yeme davranışlarının hastadan ziyade aile tarafından gizlice fark edilmesi.',
      'Punding: Nesneleri saatlerce söküp takma, sıralama veya amaçsız dijital kataloglama.',
      'DDS: Motor olarak "on" fazında hatta diskinetik olmasına rağmen yoğun kaygı/disfori ile ek kısa etkili levodopa dozu alma isteği.'
    ],
    clinicalFeaturesEn: [
      'Secrecy around gambling, hypersexuality, shopping, or binge eating—often surfaced first by family members.',
      'Punding: prolonged, purposeless repetitive sorting, disassembling, or organizing of objects.',
      'DDS: compulsive self-dosing of rapid-acting L-DOPA despite overt dyskinesias to avoid "off" dysphoria.'
    ],
    differentialDiagnosisTr: [
      'Primer bipolar hipomani veya mani',
      'Frontotemporal demans davranışsal disinhibisyonu',
      'Primer obsesif-kompulsif bozukluk (punding ego-sintonik/merak veya sakinleştirici olabilir; OKB obsesyonları ego-distoniktir)'
    ],
    differentialDiagnosisEn: [
      'Primary bipolar hypomania or mania',
      'Behavioral variant frontotemporal dementia',
      'Obsessive-compulsive disorder (punding typically lacks intrusive harm-avoidant obsessions)'
    ],
    workupAndBiomarkersTr: [
      'Her dopamin agonisti başlatılan veya dozu artırılan hastada ve yakınında aktif QUIP/klinik dürtü taraması',
      'Kişisel veya ailevi madde/alkol/kumar öyküsü (yüksek duyarlılık belirteci) sorgulaması'
    ],
    workupAndBiomarkersEn: [
      'Proactive questioning of both patient and caregiver at every dopamine-agonist follow-up',
      'Pre-treatment screening for personal/family substance use, impulsivity, or bipolar traits'
    ],
    redFlagsTr: [
      'İlaç kaynaklı yıkıcı mali kayıp, boşanma veya adli sorunlar hastanın "kişilik bozukluğu" sanılabilir.',
      'Dopamin agonistini bir gecede aniden kesmek tehlikeli Dopamin Agonisti Yoksunluk Sendromunu (DAWS) tetikleyebilir.'
    ],
    redFlagsEn: [
      'Financial ruin or relational breakdown from drug-induced ICDs is often misattributed to moral failing.',
      'Abruptly stopping a dopamine agonist can precipitate severe Dopamine Agonist Withdrawal Syndrome (DAWS).'
    ],
    managementHierarchyTr: [
      'Temel tedavi nedensel ajanın (dopamin agonisti) kademeli azaltılarak kesilmesi ve motor kontrolün gerekirse levodopa ile dengelenmesidir; hasta/aile DAWS belirtileri açısından izlenir.',
      'DDS’de hızlı etkili kurtarma levodopa dozları kısıtlanır, sürekli/uzun salımlı stratejiler veya cihaz destekli tedaviler nörolojiyle planlanır.',
      'Sadece ilaç azaltılmasına rağmen ısrarcı ICD varsa BDT ve seçilmiş olgularda naltrekson/psikiyatrik destek değerlendirilir.'
    ],
    managementHierarchyEn: [
      'Definitive management is gradual tapering and discontinuation of the offending dopamine agonist (with DAWS monitoring), compensating motor control with L-DOPA if needed.',
      'In DDS, restrict rescue rapid-acting L-DOPA boluses and coordinate continuous/extended-release regimens with neurology.',
      'Adjunctive CBT and family financial/access safeguards support recovery when tapering is constrained.'
    ],
    clinicalPearlsTr: [
      'Huzursuz Bacak Sendromu için düşük doz pramipeksol/ropinirol alan psikiyatri hastalarında bile dürtü kontrol bozukluğu gelişebilir.',
      'Hastaların çoğu utanma nedeniyle belirtileri kendiliğinden söylemez; doğrudan ancak yargılamayan sorular sormak şarttır.'
    ],
    clinicalPearlsEn: [
      'Even low-dose dopamine agonists prescribed for restless legs syndrome can trigger debilitating ICDs.',
      'Because shame suppresses spontaneous disclosure, ask specific, non-judgmental questions to patient and partner.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: İlaca Bağlı Dürtü Kontrol / Davranışsal Bağımlılık Fenotipi · ICD-11: 6C7Y / NE60',
    icdDsmFramingEn: 'DSM-5-TR: Medication-Induced Impulse Control & Dopamine Dysregulation Syndrome · ICD-11: 6C7Y / NE60',
    references: [
      'Weintraub D et al. — Impulse control disorders in Parkinson disease (DOMINION Study, Archives of Neurology)',
      'FDA & EMA Safety Communications on Dopamine Agonist Impulse Control Risks'
    ],
    crossLinks: [
      { labelTr: 'Dopamin Agonisti Yoksunluğu (DAWS)', labelEn: 'Dopamine Agonist Withdrawal (DAWS)', portal: 'neuropsychiatry', targetId: 'l2' },
      { labelTr: 'Huzursuz Bacak & Augmentasyon', labelEn: 'RLS & Augmentation', portal: 'neuropsychiatry', targetId: 'i6' }
    ]
  },
  {
    id: 'np-c3',
    categoryId: 'C',
    code: 'C.03',
    trSlug: 'tourette-sendromu-ve-tik-bozukluklari',
    enSlug: 'tourette-syndrome-and-tic-disorders',
    titleTr: 'Tourette Sendromu ve Kronik Tik Bozuklukları',
    titleEn: 'Tourette Syndrome & Chronic Tic Disorders',
    subtitleTr: 'Premonitör dürtü, kortiko-striato-talamo-kortikal ağlar ve OKB/DEHB komorbiditesi',
    subtitleEn: 'Premonitory urges, CSTC loops, CBIT behavioral therapy, and OCD/ADHD comorbidity',
    summaryTr:
      'Tourette sendromu (TS), 18 yaşından önce başlayan ve en az 1 yıl süren çoklu motor tikler ile en az bir vokal tikin birlikteliğiyle tanımlanır. Klinik seyir tipik olarak 10–12 yaşlarında zirve yapar, ergenlik sonunda kısmen hafifler; ancak işlevselliği en çok belirleyen faktör çoğu zaman tiklerin kendisinden ziyade eşlik eden DEHB ve OKB’dir.',
    summaryEn:
      'Tourette syndrome (TS) is defined by childhood-onset (<18 years) multiple motor tics and at least one vocal tic persisting over 1 year. Tic severity typically peaks around ages 10–12 and often attenuates in late adolescence, while comorbid ADHD and OCD frequently drive greater long-term impairment than tics alone.',
    neurobiologyTr:
      'Kortiko-striato-talamo-kortikal (CSTK) motor ve limbik döngülerde GABAerjik striatal internöron dengesizliği ve dopaminerjik/serotonerjik modülasyon farklılıkları.',
    neurobiologyEn:
      'Altered striatal inhibitory interneuron gating and dopaminergic/histaminergic modulation within cortico-striato-thalamo-cortical (CSTC) sensorimotor and limbic loops.',
    clinicalFeaturesTr: [
      'Tik öncesi artan bedensel gerilim ("premonitör dürtü") ve tik sonrası geçici rahatlama.',
      'Kısa süreli istemli baskılanabilme ve ardından artan "rebound" boşalma.',
      'Kopropaksi/koprolali hastaların azınlığında (<%15) görülür; medya temsillerine karşın tanı koşulu değildir.'
    ],
    clinicalFeaturesEn: [
      'Uncomfortable premonitory sensory urges relieved momentarily by executing the tic.',
      'Temporary voluntary suppressibility followed by rebound tic release in safe settings.',
      'Coprolalia occurs in a minority (<15%) and is not required for diagnosis; high overlap with "just-right" OCD phenomena.'
    ],
    differentialDiagnosisTr: [
      'Fonksiyonel tik benzeri hareketler (ani ergenlik başlangıcı, premonitör dürtü yokluğu, kompleks bağlama bağımlı kalıplar)',
      'Miyoklonus, kore, distoni veya stereotipiler (stereotipiler daha ritmiktir ve premonitör dürtü taşımaz)',
      'OKB kompulsiyonları (bilişsel obsesyonla yönlenir; tiklerde duyusal gerilim öndedir)'
    ],
    differentialDiagnosisEn: [
      'Functional tic-like behaviors (abrupt adolescent onset, absent premonitory urge, minimal rostrocaudal progression)',
      'Myoclonus, chorea, dystonia, or motor stereotypies',
      'OCD compulsions (cognitively driven vs sensorimotor premonitory urge, though sensory-"just right" overlap occurs)'
    ],
    workupAndBiomarkersTr: [
      'Klinik nörogelişimsel öykü, aile öyküsü ve komorbid DEHB/OKB/anksiyete/uyku taraması',
      'Tipik çocukluk başlangıçlı TS’de rutin MRI veya EEG endike değildir; atipik başlangıçta Wilson/otoimmün nedenler dışlanır.'
    ],
    workupAndBiomarkersEn: [
      'Detailed developmental history with screening for ADHD, OCD, anxiety, and rage/disinhibition.',
      'Routine MRI/EEG is unnecessary in classic childhood TS; investigate atypical adult onset or focal neurology (e.g., Wilson disease).'
    ],
    redFlagsTr: [
      'Boynu geriye atma ("whiplash" motor tikler) servikal miyelopati ve nörovasküler yaralanma riski taşır ve öncelikli tedavi gerektirir.',
      'Eşlik eden DEHB’de stimülanlar genellikle kontrendike değildir; ancak tikleri alevlendiren olgularda alfa-2 agonist veya atomoksetin tercih edilir.'
    ],
    redFlagsEn: [
      'Violent cervical ("whiplash") motor tics risk cervical myelopathy or arterial injury and warrant urgent control.',
      'Stimulants are not strictly contraindicated in comorbid ADHD, though alpha-2 agonists or atomoxetine are preferred if tics worsen.'
    ],
    managementHierarchyTr: [
      'Birinci basamak (AAN): Psikoedikasyon ve Tikler İçin Kapsamlı Davranışsal Müdahale (CBIT / Alışkanlığı Tersine Çevirme Eğitimi).',
      'Hafif-orta farmakoterapide alfa-2 adrenerjik agonistler (klonidin, guanfasin — özellikle DEHB birlikteliğinde) ilk seçeneklerdendir.',
      'Ağır, ağrılı veya sosyal açıdan kısıtlayıcı tiklerde atipik/tipik antipsikotikler (aripiprazol, risperidon, pimozid, haloperidol; metabolik/EKG ve TD izlemiyle) veya topiramat değerlendirilir.'
    ],
    managementHierarchyEn: [
      'First-line (AAN/ESSTS): Psychoeducation and Comprehensive Behavioral Intervention for Tics (CBIT / Habit Reversal Training).',
      'First-line pharmacotherapy often favors alpha-2 agonists (guanfacine, clonidine), particularly with comorbid ADHD.',
      'For severe, painful, or disabling tics, consider low-dose antipsychotics (aripiprazole, risperidone, haloperidol/pimozide with metabolic/QTc/TD monitoring) or topiramate.'
    ],
    clinicalPearlsTr: [
      'Tikler doğal olarak haftalar içinde artıp azalır ("waxing and waning"); ilaç değişikliği kararını tek bir kötü haftaya göre vermemek gerekir.',
      'Birçok erişkinde çocuklukta fark edilmemiş hafif tik öyküsü OKB veya DEHB değerlendirmesinde ortaya çıkar.'
    ],
    clinicalPearlsEn: [
      'Natural waxing and waning over weeks must be accounted for before declaring a therapy ineffective.',
      'Tics in adults frequently trace back to subtle, unrecognized childhood facial blinking or throat-clearing.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Tourette Bozukluğu · ICD-11: 8A05.00',
    icdDsmFramingEn: 'DSM-5-TR: Tourette Disorder · ICD-11: 8A05.00',
    references: [
      'Pringsheim T et al. — AAN Practice Guideline: Treatment of Tics in People with Tourette Syndrome and Chronic Tic Disorders (Neurology)',
      'ESSTS European Clinical Guidelines for Tourette Syndrome and Other Tic Disorders'
    ],
    crossLinks: [
      { labelTr: 'Aripiprazol Monografı', labelEn: 'Aripiprazole Monograph', portal: 'professional', section: 'treatments', targetId: 'aripiprazole' },
      { labelTr: 'Erişkin DEHB Devreleri', labelEn: 'Adult ADHD Networks', portal: 'neuropsychiatry', targetId: 'h5' }
    ]
  },
  {
    id: 'np-c4',
    categoryId: 'C',
    code: 'C.04',
    trSlug: 'tardif-diskinezi-ve-vmat2-inhibisyonu',
    enSlug: 'tardive-dyskinesia-and-vmat2-inhibition',
    titleTr: 'Tardif Diskinezi (TD) ve VMAT2 İnhibisyonu',
    titleEn: 'Tardive Dyskinesia (TD) & VMAT2 Inhibition',
    subtitleTr: 'Kronik D2 reseptör süpersensitivitesi, akatizi/distoniden ayrımı ve kanıta dayalı yönetim',
    subtitleEn: 'Chronic D2 receptor supersensitivity, distinction from akathisia/dystonia, and VMAT2 therapy',
    summaryTr:
      'Tardif diskinezi (TD), D2 reseptör blokajı yapan antipsikotikler ve metoklopramid gibi ajanlara maruziyet sonrası gelişen, sıklıkla orobukkolingual (dil, dudak, çene) veya ekstremite/gövde koreoatetoid istemsiz hareketleriyle karakterize gecikmiş bir hareket bozukluğudur.',
    summaryEn:
      'Tardive dyskinesia (TD) is a delayed-onset hyperkinetic movement disorder caused by dopamine receptor-blocking agents (antipsychotics, metoclopramide), classically presenting with repetitive orobuccolingual or choreoathetoid limb/truncal movements that can persist even after drug withdrawal.',
    neurobiologyTr:
      'Kronik nigrostriatal D2 blokajının yol açtığı postsinaptik D2 reseptör upregülasyonu ve süpersensitivitesi ile indirekt striatopallidal yolak baskılanması ve oksidatif internöron stresi.',
    neurobiologyEn:
      'Chronic striatal D2 blockade induces postsynaptic D2 receptor upregulation and supersensitivity, imbalance between direct and indirect striatopallidal pathways, and striatal interneuron vulnerability.',
    clinicalFeaturesTr: [
      'Orofasial: Dil yuvarlama, dudak şapırdatma, yanak şişirme, çiğneme ve grimasing.',
      'Ekstremite/gövde: Parmaklarda "piyano çalma" hareketleri, koreoatetoid bükülme veya solunum/diyafram diskinezisi.',
      'Sıklıkla stresle artar, uyku sırasında kaybolur; hasta erken dönemde fark etmeyebilir.'
    ],
    clinicalFeaturesEn: [
      'Orobuccolingual movements: tongue protrusion/writhing, lip smacking, grimacing, and chewing motions.',
      'Limb/truncal choreoathetosis ("piano-playing" fingers) or occasional respiratory/diaphragmatic dyskinesia.',
      'Exacerbated by stress/distraction and absent during sleep; patients are sometimes less aware of mild TD than observers.'
    ],
    differentialDiagnosisTr: [
      'Çekilme diskinezisi (antipsikotik azaltımı sonrası geçici ortaya çıkıp 4–8 haftada düzelen)',
      'Akut/tardif distoni ve akatizi (akatizide içsel huzursuzluk ve istemli rahatlama hareketi vardır; TD istemsizdir)',
      'Huntington koresi, Sydenham koresi veya protez dişe bağlı oral hareketler'
    ],
    differentialDiagnosisEn: [
      'Withdrawal-emergent dyskinesia (transient upon antipsychotic taper, resolving within 4–8 weeks)',
      'Tardive dystonia or akathisia (akathisia carries subjective restlessness; TD is involuntary)',
      'Huntington disease, Wilson disease, or ill-fitting denture oral movements'
    ],
    workupAndBiomarkersTr: [
      'Her antipsikotik alan hastada düzenli AIMS (Anormal İstemsiz Hareketler Ölçeği — telif/yöntem kurallarıyla) takibi',
      'Tüm gizli D2 blokerlerinin (metoklopramid, proklorperazin, eski antiemetikler) taranması'
    ],
    workupAndBiomarkersEn: [
      'Regular baseline and follow-up structured motor assessments during chronic D2-blocker therapy',
      'Audit non-psychiatric D2 blockers such as metoclopramide or prochlorperazine'
    ],
    redFlagsTr: [
      'TD’de antikolinerjik (biperiden, triheksifenidil, benztropin) verilmesi TD’yi İYİLEŞTİRMEZ — aksine belirginleştirir/kötüleştirir!',
      'Tardif distoni (retrokolis/opistotonus) veya solunum/larinks diskinezisi acil uzman müdahalesi gerektirir.'
    ],
    redFlagsEn: [
      'CRITICAL PITFALL: Anticholinergics (benztropine, biperiden, trihexyphenidyl) do NOT treat TD and reliably worsen it.',
      'Monitor for axial tardive dystonia or pharyngeal/respiratory dyskinesia causing dysphagia or stridor.'
    ],
    managementHierarchyTr: [
      'Antipsikotik gerekmiyorsa (ör. majör depresyon adjuvanı veya uyku için verilmişse) kademeli azaltıp kesme; gerekliyse D2 yükü düşük bir ajana (ketiapin veya dirençli şizofrenide klozapin) geçiş.',
      'Antikolinerjik varsa kademeli kesilir (ancak aynı anda parkinsonizm/distoni gelişimi izlenir).',
      'Orta-ağır TD’de birinci basamak kanıta dayalı farmakoterapi: VMAT2 inhibitörleri (valbenazin, deutetrabenazin — FDA/AAN Kategori A kanıt; depresyon/QTc kontrolüyle); erişilemeyen yerlerde tetrabenazin veya seçilmiş olgularda Ginkgo biloba (EGb-761) yardımcı verisi.'
    ],
    managementHierarchyEn: [
      'If antipsychotic continuation is unnecessary, taper gradually; if ongoing antipsychotic therapy is essential, consider switching to lower-D2-affinity clozapine or quetiapine.',
      'Gradually discontinue concurrent anticholinergics if parkinsonism permits.',
      'First-line pharmacotherapy (APA/AAN): Reversible VMAT2 inhibitors (valbenazine, deutetrabenazine), monitoring QTc or mood status as indicated.'
    ],
    clinicalPearlsTr: [
      'Klasik bir muayene tuzağı: Antipsikotik dozunu artırmak geçici olarak D2 reseptörlerini tekrar bloke edip TD’yi "maskeleyebilir", fakat uzun vadede altta yatan süpersensitiviteyi ağırlaştırır.',
      'Yaşlı kadınlar ve duygudurum bozukluğu için uzun süreli D2 bloker alanlar daha yüksek TD riski altındadır.'
    ],
    clinicalPearlsEn: [
      'Increasing the antipsychotic dose may temporarily mask TD symptoms via renewed D2 blockade while worsening underlying receptor supersensitivity.',
      'Older age, female sex, mood disorder diagnosis, and early EPS all elevate TD vulnerability.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Tardif Diskinezi (İlaca Bağlı Hareket Bozukluğu) · ICD-11: 8A01.2 / NE60',
    icdDsmFramingEn: 'DSM-5-TR: Tardive Dyskinesia · ICD-11: 8A01.2 / NE60',
    references: [
      'APA Practice Guideline for the Treatment of Patients with Schizophrenia — Tardive Dyskinesia & VMAT2 inhibitors',
      'Bhidayasiri R et al. — AAN Evidence-Based Guideline Update: Treatment of Tardive Syndromes (Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Klozapin Monografı', labelEn: 'Clozapine Monograph', portal: 'professional', section: 'treatments', targetId: 'clozapine' },
      { labelTr: 'Akatizi Yönetimi', labelEn: 'Drug-Induced Akathisia', portal: 'neuropsychiatry', targetId: 'c5' }
    ]
  },
  {
    id: 'np-c5',
    categoryId: 'C',
    code: 'C.05',
    trSlug: 'ilac-kaynakli-akatizi',
    enSlug: 'drug-induced-akathisia',
    titleTr: 'İlaç Kaynaklı Akatizi',
    titleEn: 'Drug-Induced Akathisia',
    subtitleTr: 'Dayanılmaz içsel huzursuzluk, psikomotor ajitasyondan ayrımı ve intihar/şiddet riski',
    subtitleEn: 'Intolerable inner restlessness, differentiation from psychotic agitation, and suicidality risk',
    summaryTr:
      'Akatizi, antipsikotikler (aripiprazol, kariprazin, lurasidon, risperidon, haloperidol dahil) ve daha seyrek SSRI/SNRI/antiemetikler sonrası gelişen; öznel dayanılmaz bir içsel gerginlik, yerinde duramama ve bacakları sürekli hareket ettirme zorlantısıdır. Psikotik ajitasyonla karıştırılıp antipsikotik dozunun artırılması hastada şiddetli ıstırap ve intihar riskini tırmandırabilir.',
    summaryEn:
      'Akathisia is a distressing neuroleptic- or antidepressant-induced syndrome combining subjective inner restlessness with an urgent compulsion to move, classically pacing or shifting weight. Misinterpreting akathisia as worsening psychosis or agitation and escalating antipsychotic dosage can precipitate severe dysphoria, impulsivity, and suicidality.',
    neurobiologyTr:
      'Mezokortikal ve nigrostriatal dopaminerjik hipoaktivitenin noradrenerjik (lokus seruleus) aşırı uyarılabilirlik ve 5-HT2A dengesizliğiyle birleşerek duyusal-motor rahatsızlık üretmesi.',
    neurobiologyEn:
      'Imbalance between mesocortical/nigrostriatal dopaminergic hypofunction and heightened noradrenergic/serotonergic excitability generating visceral motor dysphoria.',
    clinicalFeaturesTr: [
      'Öznel bileşen: İfade edilmesi zor içsel yanma, bacaklarda gerginlik ve "yerinden fırlama" hissi.',
      'Nesnel bileşen: Otururken bacak sallama, sürekli ayak değiştirme ("yerinde yürüme") ve koridorda volta atma.',
      'Akut başlangıç (günler-haftalar) yanında tardif ve çekilme akatizisi formları.'
    ],
    clinicalFeaturesEn: [
      'Subjective distress: intolerable inner agitation and localized urge to move, typically in the lower extremities.',
      'Objective motor restlessness: crossing/uncrossing legs, shifting weight ("marching in place"), and inability to remain seated.',
      'Can present acutely (within days of initiation/titration) or as tardive/withdrawal akathisia.'
    ],
    differentialDiagnosisTr: [
      'Psikotik veya manik ajitasyon (hastada spesifik alt ekstremite hareket dürtüsü ve içsel "sığamama" tarifinden ziyade düşünce/duygu taşkınlığı vardır)',
      'Huzursuz bacak sendromu (sirkadiyen akşam pik yapar ve istirahatte ortaya çıkar; akatizi gün boyudur)',
      'Anksiyete veya madde yoksunluğu'
    ],
    differentialDiagnosisEn: [
      'Psychotic or manic agitation (lacks focal lower-limb motor compulsion relieved briefly by pacing)',
      'Restless legs syndrome (predominantly nocturnal/evening circadian peak at rest, unlike daytime akathisia)',
      'Generalized anxiety panic or substance withdrawal'
    ],
    workupAndBiomarkersTr: [
      'Barnes Akatizi Değerlendirme Ölçeği ilkeleriyle öznel ve nesnel bileşenin ayrı değerlendirilmesi',
      'Serum ferritin/demir (düşük ferritin akatizi duyarlılığını artırabilir) ve yakın zamandaki ilaç/doz değişikliklerinin incelenmesi'
    ],
    workupAndBiomarkersEn: [
      'Structured assessment separating subjective restlessness from observed limb movements',
      'Check serum ferritin/iron (iron deficiency lowers akathisia threshold) and review recent titrations'
    ],
    redFlagsTr: [
      'Akut akatizi dürtüsel intihar girişimi ve tedavi reddiyle güçlü ilişkilidir; acil müdahale gerektirir.',
      'Akatiziyi psikoz alevlenmesi sanıp antipsikotiği artırmak veya haloperidol eklemek klinik felakete yol açar.'
    ],
    redFlagsEn: [
      'Acute akathisia significantly increases impulsive self-harm and non-adherence; treat as an urgent clinical priority.',
      'Escalating the offending D2 blocker under the assumption of worsening psychosis reliably intensifies akathisia.'
    ],
    managementHierarchyTr: [
      'İlk adım: Sorumlu ilacın dozunu azaltmak veya daha düşük akatizi riskli bir ajana (ör. ketiapin, olanzapin—metabolik profil gözetilerek—veya klozapin) geçmektir.',
      'Semptomatik birinci basamak (antipsikotik azaltılamıyorsa): Propranolol (lipofilik beta-bloker; astım/bradikardi/diyabet kontrendikasyonları kontrol edilerek) veya düşük doz mirtazapin (7.5–15 mg/gün — güçlü 5-HT2A antagonizması sayesinde çok yüksek etkinlik).',
      'Alternatifler: Kısa süreli benzodiazepin (lorazepam/klonazepam), seçilmiş olgularda B6 vitamini veya sadece eşlik eden parkinsonizm varsa antikolinerjikler (izole akatizide antikolinerjikler genellikle etkisizdir).'
    ],
    managementHierarchyEn: [
      'Primary step: Reduce the offending drug dose or cross-taper to a lower-akathisia agent (e.g., quetiapine or olanzapine when clinically appropriate).',
      'First-line symptomatic add-on: Propranolol (after excluding asthma, bradycardia, heart block) or low-dose mirtazapine (7.5–15 mg/day via potent 5-HT2A antagonism, strong RCT support).',
      'Second-line: Short-term benzodiazepine (e.g., clonazepam) or high-dose vitamin B6; note that anticholinergics perform poorly for isolated akathisia unless parkinsonism coexists.'
    ],
    clinicalPearlsTr: [
      'Mirtazapin 15 mg, propranolol ile eşdeğer veya daha iyi tolere edilen çok pratik bir akatizi tedavisidir.',
      'Aripiprazol "metabolik dostu" olsa da erken titrasyonda yüksek akatizi oranına sahip olabileceğinden düşük doz başlanıp yavaş artırılmalıdır.'
    ],
    clinicalPearlsEn: [
      'Low-dose mirtazapine (7.5–15 mg) matches or outperforms propranolol in randomized akathisia trials without bronchospasm/hypotension limits.',
      'Partial D2 agonists (aripiprazole, cariprazine) frequently provoke early akathisia if titrated rapidly.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: İlaca Bağlı Akut Akatizi · ICD-11: 8A01.Y / NE60',
    icdDsmFramingEn: 'DSM-5-TR: Medication-Induced Acute Akathisia · ICD-11: 8A01.Y / NE60',
    references: [
      'Poyurovsky M — Acute antipsychotic-induced akathisia revisited (British Journal of Psychiatry)',
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Akathisia treatment algorithm'
    ],
    crossLinks: [
      { labelTr: 'LabAtlas: Ferritin', labelEn: 'LabAtlas: Ferritin', portal: 'lab_atlas' },
      { labelTr: 'Aripiprazol Monografı', labelEn: 'Aripiprazole Monograph', portal: 'professional', section: 'treatments', targetId: 'aripiprazole' }
    ]
  },
  {
    id: 'np-c6',
    categoryId: 'C',
    code: 'C.06',
    trSlug: 'akut-distoni-ve-ilaca-bagli-parkinsonizm',
    enSlug: 'acute-dystonia-and-drug-induced-parkinsonism',
    titleTr: 'Akut/Tardif Distoni ve İlaca Bağlı Parkinsonizm',
    titleEn: 'Acute/Tardive Dystonia & Drug-Induced Parkinsonism',
    subtitleTr: 'Okülojirik kriz, laringeal distoni acili ve DaTscan ile idiyopatik Parkinson ayrımı',
    subtitleEn: 'Oculogyric crisis, laryngeal dystonia emergency, and DaTscan differentiation from idiopathic PD',
    summaryTr:
      'Akut distoni (saatler-günler içinde okülojirik kriz, tortikolis, dil protrüzyonu veya laringospazm) ve ilaca bağlı parkinsonizm (DIP: simetrik bradikinezi, rijidite, masked face), D2 antagonisti kullanan hastalarda sık görülen ekstrapiramidal sendromlardır. Genç erkeklerde akut distoni riski yüksekken, yaşlı kadınlarda DIP daha yaygındır.',
    summaryEn:
      'Acute dystonia (oculogyric crisis, torticollis, lingual dystonia, or life-threatening laryngospasm within hours to days) and drug-induced parkinsonism (DIP: symmetric bradykinesia and rigidity over weeks) are classic D2-blocker extrapyramidal syndromes. Risk is highest in young muscular males for acute dystonia and older adults for DIP.',
    neurobiologyTr:
      'Akut distoni: Postsinaptik striatal D2 blokajı sonrası göreceli kolinerjik aşırı aktivite veya ani dopaminerjik dengesizlik. DIP: Striatal D2 reseptörlerinin yaklaşık %75–80’inin üzerindeki işgali.',
    neurobiologyEn:
      'Acute dystonia involves abrupt striatal dopamine-acetylcholine imbalance following D2 blockade; DIP typically emerges once striatal D2 receptor occupancy exceeds ~75–80%.',
    clinicalFeaturesTr: [
      'Okülojirik kriz: Gözlerin yukarı/yana zorunlu kaymasıyla birlikte yoğun anksiyete ve bazen geçici obsesyonel düşünce hücumu.',
      'Laringeal/faringeal distoni: Stridor, ses kısıklığı ve hava yolu tıkanma hissi (acil tedavi edilmezse yaşamı tehdit eder).',
      'DIP: Çoğunlukla simetrik bradikinezi ve maske yüz; istirahat tremoru idiyopatik Parkinson’a göre daha az belirgin olabilir, sıklıkla bilateraldir.'
    ],
    clinicalFeaturesEn: [
      'Oculogyric crisis: sustained upward conjugate gaze deviation often accompanied by acute panic or intrusive forced thoughts.',
      'Laryngeal/pharyngeal dystonia: stridor, dysphagia, and respiratory compromise requiring emergent parenteral rescue.',
      'DIP: symmetric bradykinesia, hypomimia, and rigidity developing over weeks to months, typically with less prominent asymmetric pill-rolling tremor.'
    ],
    differentialDiagnosisTr: [
      'İdiyopatik Parkinson hastalığı (DIP ilaç kesilince genellikle 1–6 ay içinde düzelir; düzelmiyorsa altta yatan subklinik PD maskesi düşmüş olabilir)',
      'Nöroleptik malign sendrom (ateş, CK yüksekliği, otonom labilite eşliği)',
      'Hipokalsemi tetanisi, tetanoz veya fonksiyonel distoni'
    ],
    differentialDiagnosisEn: [
      'Idiopathic Parkinson disease unveiled by D2 blockade (differentiated clinically by recovery post-withdrawal or DaTscan)',
      'Neuroleptic malignant syndrome (lead-pipe rigidity plus fever, autonomic instability, and elevated CK)',
      'Hypocalcemic tetany, seizure, or functional fixed dystonia'
    ],
    workupAndBiomarkersTr: [
      'Kapsamlı ilaç öyküsü (antipsikotikler, metoklopramid, flunarizin/sinnarizin, valproat, yüksek doz lityum)',
      'İlaç kesilmesine rağmen 6 ayda düzelmeyen DIP vakalarında DaTscan (DIP’de normal simetrik striatal tutulum; idiyopatik PD’de asimetrik azalma)'
    ],
    workupAndBiomarkersEn: [
      'Full medication exposure check including antiemetics, calcium-channel vestibular agents (flunarizine), valproate, and antipsychotics.',
      'DaTscan (normal in pure DIP vs reduced asymmetric uptake in unveiled idiopathic PD) when parkinsonism persists after drug cessation.'
    ],
    redFlagsTr: [
      'Laringeal stridor veya solunum sıkıntısı acil IM/IV antikolinerjik + difenhidramin ve hava yolu hazırbulunuşluğu gerektirir.',
      'DIP’de gereksiz yere uzun yıllar antikolinerjik sürdürmek yaşlı hastada bilişsel yıkım ve tardif diskinezi riskini artırır.'
    ],
    redFlagsEn: [
      'Stridor or acute dysphagia signals laryngeal dystonia—administer parenteral anticholinergic/antihistamine urgently and monitor airway.',
      'Avoid chronic prophylactic anticholinergics in older adults due to delirium, falls, and worsened TD risk.'
    ],
    managementHierarchyTr: [
      'Akut distoni: Hızlı parenteral antikolinerjik (IM/IV biperiden 2.5–5 mg veya benztropin 1–2 mg) ya da difenhidramin 25–50 mg dakikalar içinde dramatik düzelme sağlar; ardından birkaç gün oral idame verilebilir.',
      'DIP yönetimi: Antipsikotik dozunu düşürme veya daha düşük EPS’li bir ajana (ketiapin, klozapin) geçme en doğru nedensel yaklaşımdır; kısa süreli antikolinerjik yalnızca geçici köprü olarak kullanılır.',
      'Tardif distonide (inatçı tortikolis/retrokolis): Fokal botulinum toksini enjeksiyonları, VMAT2 inhibitörleri veya klozapin değerlendirilir.'
    ],
    managementHierarchyEn: [
      'Acute dystonia: Immediate parenteral anticholinergic (IM/IV biperiden or benztropine) or diphenhydramine produces rapid relief, followed by a brief oral taper.',
      'DIP: First-line strategy is lowering the D2-blocker dose or switching to quetiapine/clozapine rather than indefinite benztropine.',
      'Tardive dystonia: Focal botulinum toxin injections, VMAT2 inhibitors, or clozapine transition.'
    ],
    clinicalPearlsTr: [
      'Valproatın (özellikle yaşlılarda) dopaminerjik bloker olmadan da geri döndürülebilir parkinsonizm ve kognitif yavaşlama yapabileceği unutulmamalıdır.',
      'Okülojirik kriz bazen epileptik bakış sapması veya konversiyon sanılabilir; hızlı biyperiden yanıtı tanıyı netleştirir.'
    ],
    clinicalPearlsEn: [
      'Valproate can induce reversible non-D2 parkinsonism and pseudoatrophy, particularly in older adults.',
      'Oculogyric crisis may be mistaken for functional eye deviation or focal seizures; rapid anticholinergic response clarifies the diagnosis.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: İlaca Bağlı Akut Distoni / Parkinsonizm · ICD-11: 8A02 / 8A00.2',
    icdDsmFramingEn: 'DSM-5-TR: Medication-Induced Acute Dystonia / Parkinsonism · ICD-11: 8A02 / 8A00.2',
    references: [
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Extrapyramidal Side Effects',
      'Shin HW & Chung SJ — Drug-induced parkinsonism (Journal of Clinical Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Acil Psikiyatri (NMS/Distoni)', labelEn: 'Emergency Psychiatry', portal: 'professional', section: 'emergency' },
      { labelTr: 'Valproat Parkinsonizmi', labelEn: 'Valproate Toxicity & Parkinsonism', portal: 'neuropsychiatry', targetId: 'l4' }
    ]
  },
  {
    id: 'np-c7',
    categoryId: 'C',
    code: 'C.07',
    trSlug: 'wilson-hastaligi-noropsikiyatri',
    enSlug: 'wilson-disease-neuropsychiatric-presentation',
    titleTr: 'Wilson Hastalığının Nöropsikiyatrik Prezentasyonu',
    titleEn: 'Neuropsychiatric Presentation of Wilson Disease',
    subtitleTr: 'Genç erişkinde tedaviye dirençli psikoz/duygudurum, disartri, Kayser-Fleischer halkası ve antipsikotik duyarlılık',
    subtitleEn: 'Young-adult psychosis/mood presentation, dysarthria, Kayser-Fleischer rings, and neuroleptic sensitivity',
    summaryTr:
      'Wilson hastalığı (ATP7B geninde otozomal resesif bakır taşıma defekti), genç hastalarda (tipik olarak 5–40 yaş) psikiyatrik belirtilerle başlayabilir ve tanı gecikmesi kalıcı nörolojik/hepatik hasara yol açar. Olguların yaklaşık üçte biri ilk olarak kişilik değişimi, depresyon, bipolar benzeri tablo veya psikoz ile psikiyatriye başvurur.',
    summaryEn:
      'Wilson disease (autosomal recessive ATP7B copper transport disorder) is a critical treatable metabolic cause of young-onset psychiatric illness. Roughly one-third of patients present initially with personality erosion, emotional lability, depression, mania, or psychosis—often years before hepatic or movement features are recognized.',
    neurobiologyTr:
      'ATP7B fonksiyon kaybı safra yoluyla bakır atılımını ve seruloplazmine bakır bağlanmasını bozar; serbest bakır bazal ganglionlarda (putamen, globus pallidus), talamusta, beyin sapında ve karaciğerde birikerek oksidatif nekroz oluşturur.',
    neurobiologyEn:
      'Defective ATP7B impairs biliary copper excretion and ceruloplasmin incorporation, causing toxic free copper deposition in liver parenchyma, Descemet membrane, and lentiform/brainstem nuclei.',
    clinicalFeaturesTr: [
      'Okul/iş performansında açıklanamayan düşüş, dürtüsellik, irritabilite ve tedaviye dirençli duygudurum/psikoz.',
      'İlerleyen süreçte dizartri, salya akması (hipersalivasyon), kanat çırpma tremoru ("wing-beating tremor"), distoni ve rijidite.',
      'Kayser-Fleischer (KF) halkası: Nöropsikiyatrik Wilson hastalarının >%95’inde yarık lamba (slit-lamp) ile görülür.'
    ],
    clinicalFeaturesEn: [
      'Declining academic performance, emotional lability, disinhibition, depression, or treatment-resistant psychosis in adolescents/young adults.',
      'Evolving dysarthria, drooling, wing-beating tremor, dystonia, or parkinsonism.',
      'Kayser-Fleischer rings on slit-lamp examination (>95% sensitivity in neurologic/psychiatric presentations).'
    ],
    differentialDiagnosisTr: [
      'Erken başlangıçlı şizofreni veya bipolar bozukluk (ayrıcı tanıda genç hastada antipsikotiğe beklenmedik ağır EPS görüldüğünde şüphelenilmelidir)',
      'Huntington hastalığı veya otoimmün/toksik hareket bozuklukları',
      'İlaçla indüklenen hepatit + EPS birlikteliği'
    ],
    differentialDiagnosisEn: [
      'Primary early-onset schizophrenia or bipolar disorder',
      'Juvenile Huntington disease or neuroacanthocytosis',
      'Coincidental drug-induced transaminitis and antipsychotic parkinsonism'
    ],
    workupAndBiomarkersTr: [
      'Serum seruloplazmin (genellikle düşük <20 mg/dL — ancak akut fazda yükselebilir), 24 saatlik idrar bakır atılımı (>100 mcg/24s veya artmış), karaciğer enzimleri.',
      'Göz hekimi yarık lamba (slit-lamp) muayenesi; beyin MRI T2 (bazal ganglion ve mezensefalonda "dev panda yüzü" işareti) ve gerektiğinde ATP7B genetik doğrulama.'
    ],
    workupAndBiomarkersEn: [
      'Serum ceruloplasmin, 24-hour urinary copper excretion, liver panel (AST/ALT, bilirubin, platelets), and slit-lamp exam for KF rings.',
      'Brain MRI T2/FLAIR (putaminal/thalamic hyperintensities and midbrain "face of the giant panda") and ATP7B genetic confirmation.'
    ],
    redFlagsTr: [
      'Genç psikiyatri hastasında açıklanamayan transaminaz yüksekliği, dizartri veya düşük doz antipsikotiğe şiddetli distoni/parkinsonizm gelişmesi Wilson için kırmızı bayraktır.',
      'Şelasyon tedavisi (özellikle penisilamin) başlatılırken nörolojik ve psikiyatrik semptomlarda geçici paradoksal kötüleşme riski nedeniyle yakın izlem gerekir.'
    ],
    redFlagsEn: [
      'Unexplained transaminitis, dysarthria, or severe extrapyramidal reaction to modest antipsychotic doses in a patient under 40 is a major red flag for Wilson disease.',
      'Early copper chelation (especially D-penicillamine) can trigger paradoxical neurologic worsening if not carefully titrated.'
    ],
    managementHierarchyTr: [
      'Kesin tedavi ömür boyu bakır şelasyonu (trientin, D-penisilamin) ve/veya çinko tuzlarıdır (hepatoloji/nöroloji yönetimiyle).',
      'Psikiyatrik semptom kontrolü için yüksek hepatotoksisite ve güçlü D2 blokajı olan ilaçlardan kaçınılır; gerekirse düşük doz ketiapin, klozapin (karaciğer/hematoloji takibiyle) veya SSRI’lar (sertralin dikkatle, duloksetin karaciğer nedeniyle kaçınılır) seçilir.'
    ],
    managementHierarchyEn: [
      'Lifelong copper chelation (trientine, D-penicillamine) and/or zinc therapy coordinated with hepatology/neurology.',
      'Avoid hepatotoxic psychotropics (e.g., valproate, duloxetine) and high-potency D2 antagonists; favor low-EPS antipsychotics (quetiapine, or clozapine in refractory cases with strict hepatic/CBC surveillance) and SSRIs when needed.'
    ],
    clinicalPearlsTr: [
      '35–40 yaş altındaki ilk epizod psikoz ve açıklanamayan hareket/konuşma bozukluğu olan her hastada seruloplazmin + yarık lamba değerlendirmesi ucuz ve hayat kurtarıcıdır.',
      'Aile taraması (kardeşlerde ATP7B / biyokimya) zorunludur.'
    ],
    clinicalPearlsEn: [
      'Checking ceruloplasmin, liver enzymes, and slit-lamp exam in atypical young-adult psychosis/mood presentations with dysarthria or EPS can prevent irreversible brain and liver failure.',
      'Screen first-degree siblings once an index case is confirmed.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Wilson Hastalığına Bağlı Psikiyatrik/Nörobilişsel Bozukluk · ICD-11: 5C64.00',
    icdDsmFramingEn: 'DSM-5-TR: Mental/Neurocognitive Disorder Due to Wilson Disease · ICD-11: 5C64.00',
    references: [
      'EASL Clinical Practice Guidelines: Wilson’s disease (Journal of Hepatology)',
      'Zimbrean PC & Schilsky ML — Psychiatric aspects of Wilson disease: a review (General Hospital Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'LabAtlas: Karaciğer Paneli', labelEn: 'LabAtlas: Hepatic Markers', portal: 'lab_atlas' },
      { labelTr: 'Reçeteleme Asistanı (Hepatik)', labelEn: 'Prescribing Assistant (Hepatic)', portal: 'prescribing_assistant' }
    ]
  },
  {
    id: 'np-c8',
    categoryId: 'C',
    code: 'C.08',
    trSlug: 'fonksiyonel-ve-organik-hareket-bozukluklari',
    enSlug: 'functional-vs-organic-hyperkinetic-disorders',
    titleTr: 'Fonksiyonel ve Organik Hiperkinetik Hareket Bozukluklarının Ayırımı',
    titleEn: 'Functional vs. Organic Hyperkinetic Movement Disorders',
    subtitleTr: 'Entrainment (ritim uyumu), dikkat dağılması, tutarsızlık ve iyatrojenik hatalardan kaçınma',
    subtitleEn: 'Entrainment, distractibility, inconsistency, and avoiding premature psychiatric dismissal',
    summaryTr:
      'Fonksiyonel hareket bozuklukları (FMD: tremor, distoni, miyoklonus, yürüyüş bozukluğu), hareket polikliniklerinin önemli bir bölümünü oluşturur. Doğru tanı yalnızca "normal MRI/laboratuvar" ile değil, muayenede ortaya konan pozitif belirtilerle (distraktibilite, entrainment) konulur; ancak organik hastalıkların (ör. erken Wilson, DYT1 distoni) da benzer sanılabileceği unutulmamalıdır.',
    summaryEn:
      'Functional movement disorders (FMDs)—including functional tremor, fixed dystonia, jerky movements, and gait disturbances—are common in neurology and psychiatry. Diagnosis relies on positive bedside signs (entrainment, distractibility, variability) rather than exclusion alone, while staying vigilant against organic mimics like early dystonias or autoimmune chorea.',
    neurobiologyTr:
      'Limbik/duygusal alanlar ile tamamlayıcı motor alan (SMA) ve sağ temporopariyetal bileşke (rTPJ) arasındaki bağlantı değişikliği sonucu istemli hareketlerde "eylemlilik hissinin" (sense of agency) azalması.',
    neurobiologyEn:
      'Altered connectivity among limbic salience regions, supplementary motor area (SMA), and right temporoparietal junction (rTPJ) leading to impaired sense of motor agency despite structurally intact motor tracts.',
    clinicalFeaturesTr: [
      'Ani başlangıç ve hızla maksimum şiddete ulaşma; sıklıkla minör bir fiziksel yaralanma veya tıbbi tetikleyici sonrası ortaya çıkış.',
      'Fonksiyonel tremor: Sağlam ekstremiteyle ritmik vurma (tapping) istendiğinde tremor frekansının bu ritme uyması (entrainment) veya durması.',
      'Fonksiyonel distoni: Sıklıkla ağrılı, başlangıçtan itibaren sabit (fixed) ve travma sonrası gelişen bilek/ayak postürü.'
    ],
    clinicalFeaturesEn: [
      'Abrupt onset reaching maximal severity rapidly, frequently triggered by minor physical injury, illness, or panic.',
      'Functional tremor: positive entrainment test, distractibility during mental/motor tasks, and co-activation sign.',
      'Functional fixed dystonia: acutely painful, fixed limb posture (e.g., plantarflexed-inverted foot) often after peripheral trauma.'
    ],
    differentialDiagnosisTr: [
      'Genetik primer distoniler (ör. DYT1 — görev spesifik başlayabilir ve başlangıçta tuhaf görünebilir)',
      'Autoimmün/paraneoplastik kore veya rijidite sendromları (Stiff-Person sendromu)',
      'İlaca bağlı tardif diskinezi/akatizi ve hipertiroidik/esansiyel tremor'
    ],
    differentialDiagnosisEn: [
      'Primary genetic dystonias (e.g., DYT1/TOR1A, often task-specific and fluctuating early)',
      'Stiff-person spectrum or autoimmune hyperkinetic syndromes',
      'Tardive syndromes, akathisia, or thyrotoxic/essential tremor'
    ],
    workupAndBiomarkersTr: [
      'Pozitif klinik muayene işaretlerinin belgelenmesi (tapping entrainment, balistik hareket duraklaması)',
      'Gerekli vakalarda yüzey EMG ile tremor frekans analizi ve temel metabolik/bakır/tiroid dışlaması'
    ],
    workupAndBiomarkersEn: [
      'Documented positive bedside signs (tremor entrainment, pause during contralateral ballistic movement)',
      'Surface EMG tremor studies when mixed functional-organic phenotypes coexist, plus targeted metabolic screening'
    ],
    redFlagsTr: [
      'Organik distoniler (özellikle servikal veya görev-spesifik) stresle kötüleşebilir ve "duyusal hile" (geste antagoniste) ile geçici düzelebilir — bunu konversiyon sanmak yaygın hatadır!',
      'Eşzamanlı FND ve organik nörolojik hastalık ("functional overlay") sıktır.'
    ],
    redFlagsEn: [
      'PITFALL: Organic dystonias classically worsen with stress and temporarily improve with sensory tricks (geste antagoniste); never confuse this with functional inconsistency.',
      'Functional overlay frequently coexists with underlying organic Parkinson disease or epilepsy.'
    ],
    managementHierarchyTr: [
      'İlk ve en terapötik adım: Pozitif bulguların hastaya ("sinir kabloları sağlam, yazılım sinyallemesinde geçici takılma var") yargılamadan, gerçekçi biçimde açıklanması.',
      'Özelleşmiş FND fizyoterapisi (dikkati otomatik harekete yeniden yönlendirme) + psikolojik terapi (BDT).',
      'Organik olmayan izole FMD’de antipsikotik veya L-DOPA eklenmesi etkisizdir ve iyatrojenik yan etkilere yol açar.'
    ],
    managementHierarchyEn: [
      'Transparent diagnostic communication demonstrating positive signs to the patient without implying fabrication.',
      'Specialized FND physical/occupational rehabilitation paired with targeted psychotherapy.',
      'Avoid unnecessary antipsychotics, anticholinergics, or invasive procedures for isolated functional movement symptoms.'
    ],
    clinicalPearlsTr: [
      '"Testlerin normal, bir şeyin yok, psikolojik" demek yerine muayenedeki pozitif entrainment bulgusunu hastayla birlikte göstermek güveni artırır.',
      'Stiff-Person sendromu da ani ses/dokunmayla spazm geliştirdiği ve kaygıyı artırdığı için yanlışlıkla FMD tanısı alabilir.'
    ],
    clinicalPearlsEn: [
      'Demonstrating entrainment or Hoover-type signs transparently helps patients accept a brain-network diagnosis without feeling dismissed.',
      'Remember Stiff-Person syndrome as a classic organic mimic worsened by emotional startle.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Nörolojik Semptom Bozukluğu (Anormal Hareketle) · ICD-11: 6B60.4',
    icdDsmFramingEn: 'DSM-5-TR: Functional Neurological Symptom Disorder with Abnormal Movement · ICD-11: 6B60.4',
    references: [
      'Espay AJ et al. — Current concepts in diagnosis and treatment of functional neurological disorders (JAMA Neurology)',
      'Nielsen G et al. — Physiotherapy for functional motor disorders: a consensus recommendation (JNNP)'
    ],
    crossLinks: [
      { labelTr: 'Fonksiyonel Tremor & Yürüyüş', labelEn: 'Functional Tremor & Gait', portal: 'neuropsychiatry', targetId: 'g2' },
      { labelTr: 'FND Rehabilitasyon İlkeleri', labelEn: 'FND Rehabilitation', portal: 'neuropsychiatry', targetId: 'g6' }
    ]
  },

  // =========================================================================
  // CATEGORY D — Epilepsy & Seizure-Related Neuropsychiatry (8 topics)
  // =========================================================================
  {
    id: 'np-d1',
    categoryId: 'D',
    code: 'D.01',
    trSlug: 'interiktal-disforik-bozukluk-ve-epilepsi-depresyonu',
    enSlug: 'interictal-dysphoric-disorder-epilepsy-depression',
    titleTr: 'İnteriktal Disforik Bozukluk ve Epilepsi–Depresyon İki Yönlülüğü',
    titleEn: 'Interictal Dysphoric Disorder & Bidirectional Epilepsy–Depression Link',
    subtitleTr: 'Dalgalanan irritabilite/anhedoni, intihar riski ve antiseizure ilaçlarla güvenli antidepresan seçimi',
    subtitleEn: 'Episodic irritability/anhedonia, suicide screening, and safe antidepressant choice in epilepsy',
    summaryTr:
      'Epilepsili bireylerde depresyon ve anksiyete genel popülasyona göre 2–3 kat daha sıktır; ayrıca epidemiyolojik olarak depresyon da yeni başlangıçlı epilepsi riskini artıran çift yönlü bir ilişki taşır. İnteriktal disforik bozukluk (IDD) ise haftalar-aylar yerine saatler-günler içinde dalgalanan irritabilite, disfori, anhedoni ve somatik ağrılarla seyreden atipik bir klinik fenotiptir.',
    summaryEn:
      'Depression and anxiety occur 2–3 times more frequently in epilepsy than in the general population, and epidemiological data demonstrate a bidirectional link where depression itself elevates risk of subsequent epilepsy. Interictal dysphoric disorder (IDD) describes pleomorphic, brief (hours-to-days) fluctuating episodes of irritability, dysphoria, anhedonia, and atypical insomnia.',
    neurobiologyTr:
      'Meziyal temporal lob–prefrontal serotonerjik ve noradrenerjik projeksiyonların kronik nöbet/interiktal deşarjlar sonucu zayıflaması, HPA ekseni hiperaktivitesi ve glutamat-GABA dengesizliği.',
    neurobiologyEn:
      'Chronic mesial temporal–prefrontal monoaminergic depletion, neuroinflammation, HPA-axis hyperactivity, and glutamatergic/GABAergic network imbalance.',
    clinicalFeaturesTr: [
      'Aralıklı labile disfori, öfke atakları, enerjisizlik, atipik ağrılar ve nöbet sıklığından bağımsız yaşam kalitesi düşüşü.',
      'Epilepsi hastalarında intihar düşüncesi ve tamamlanmış intihar riski belirgin olarak yüksektir.',
      'Antiseizure ilaç değişikliği sonrası (ör. levetirasetam başlanması veya duygudurum dengeleyici lamotrijin/karbamazepin kesilmesi) alevlenme.'
    ],
    clinicalFeaturesEn: [
      'Intermittent pleomorphic dysphoria, irritability, fatigue, and atypical anxiety interspersed with euthymic intervals.',
      'Markedly elevated suicide risk relative to matched general medical populations.',
      'Mood worsening following initiation of behaviorally adverse ASMs or withdrawal of mood-stabilizing ASMs.'
    ],
    differentialDiagnosisTr: [
      'Antiseizure ilaca bağlı davranışsal yan etki (levetirasetam, topiramat, perampanel, zonisamid)',
      'Periiktal depresyon (nöbet öncesi prodrom veya postiktal saatler-günler süren çökkünlük)',
      'Subklinik sık fokal nöbetler veya nokturnal nöbetlere bağlı uyku bölünmesi'
    ],
    differentialDiagnosisEn: [
      'Antiseizure medication behavioral adverse effects (levetiracetam, topiramate, perampanel)',
      'Peri-ictal mood shifts (pre-ictal dysphoric aura or postictal depression)',
      'Unrecognized frequent nocturnal seizures impairing restorative sleep'
    ],
    workupAndBiomarkersTr: [
      'Her epilepsi vizitinde yapılandırılmış depresyon ve intihar taraması; mevcut ASM rejiminin gözden geçirilmesi',
      'Enzim indükleyici ASM’ler (karbamazepin, fenitoin, fenobarbital) ile antidepresan plazma düzeyi düşüşü kontrolü'
    ],
    workupAndBiomarkersEn: [
      'Routine depression and suicidality screening in epilepsy clinics plus ASM regimen review',
      'Evaluate CYP450 induction (carbamazepine, phenytoin, phenobarbital) lowering concurrent antidepressant exposure'
    ],
    redFlagsTr: [
      'Yüksek doz bupropion (özellikle hızlı salımlı) ve klomipramin/maprotilin epilepside nöbet eşiğini düşürme riski nedeniyle kontrendike kabul edilir.',
      'Karbamazepin/okskarbazepin + SSRI kombinasyonunda ciddi hiponatremi (SIADH) riski artar.'
    ],
    redFlagsEn: [
      'Avoid bupropion, clomipramine, and maprotiline in active epilepsy due to elevated seizure risk.',
      'Monitor serum sodium when combining SSRIs with carbamazepine, oxcarbazepine, or eslicarbazepine.'
    ],
    managementHierarchyTr: [
      'Hafif-orta depresyonda BDT birinci basamaktır; orta-ağır vakalarda SSRI’lar (sertralin, essitalopram, sitalopram) veya SNRI’lar (venlafaksin) nöbet eşiğini anlamlı bozmadan yüksek güvenlilikle kullanılır (ILAE uzlaşısı).',
      'Nörologla birlikte depresyonu kötüleştiren ASM’nin duygudurum-pozitif bir ajana (lamotrijin, okskarbazepin/karbamazepin—etkileşime dikkat) çevrilmesi değerlendirilir.'
    ],
    managementHierarchyEn: [
      'ILAE consensus supports CBT for mild-to-moderate mood episodes and SSRIs (sertraline, citalopram, escitalopram) or venlafaxine as safe, effective first-line pharmacotherapy in epilepsy.',
      'Collaborate with neurology to optimize ASM selection (e.g., lamotrigine mood benefit vs levetiracetam behavioral burden).'
    ],
    clinicalPearlsTr: [
      'Terapötik dozlarda SSRI’ların çoğu aktif epilepside nöbet sıklığını artırmaz; tersine tedavi edilmemiş depresyon ilaç uyumunu bozarak nöbetleri artırabilir.',
      'Lamotrijin veya valproat kesildiğinde ortaya çıkan depresyon, ilacın gizlediği altta yatan duygudurum bozukluğunu gösterebilir.'
    ],
    clinicalPearlsEn: [
      'At therapeutic doses, SSRIs do not destabilize seizure control in most patients; untreated depression undermines ASM adherence.',
      'Withdrawing lamotrigine or valproate may unmask previously suppressed mood instability.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Epilepsiye Bağlı Depresif Bozukluk · ICD-11: 6E62.2 / 8A60',
    icdDsmFramingEn: 'DSM-5-TR: Depressive Disorder Due to Epilepsy · ICD-11: 6E62.2 / 8A60',
    references: [
      'Mula M et al. — ILAE Commission Consensus on Clinical Management of Depression in Adults with Epilepsy (Epilepsia)',
      'Blumer D — Dysphoric disorders and psychiatric aspects of epilepsy'
    ],
    crossLinks: [
      { labelTr: 'ASM Davranışsal Etkileri', labelEn: 'ASM Behavioral Effects & Seizure Thresholds', portal: 'neuropsychiatry', targetId: 'd7' },
      { labelTr: 'Sertralin Monografı', labelEn: 'Sertraline Monograph', portal: 'professional', section: 'treatments', targetId: 'sertraline' }
    ]
  },
  {
    id: 'np-d2',
    categoryId: 'D',
    code: 'D.02',
    trSlug: 'postiktal-psikoz',
    enSlug: 'postictal-psychosis',
    titleTr: 'Postiktal Psikoz (PIP)',
    titleEn: 'Postictal Psychosis (PIP)',
    subtitleTr: 'Nöbet kümesi sonrası "berrak ara" (lucid interval), dini/grandiyöz sanrılar ve kendini sınırlayan seyir',
    subtitleEn: 'Lucid interval after seizure clusters, affective/religious delusions, and acute safety management',
    summaryTr:
      'Postiktal psikoz (PIP), genellikle uzun süreli fokal (özellikle bilateral temporal lob) epilepsisi olan hastalarda bir nöbet kümesi veya jeneralize tonik-klonik nöbet sonrasında 12–72 saatlik bir "berrak arayı" (lucid interval) takiben ortaya çıkan akut, yoğun ve sıklıkla duygudurum yüklü bir psikoz tablosudur.',
    summaryEn:
      'Postictal psychosis (PIP) typically occurs in patients with chronic focal (often bilateral temporal) epilepsy following a cluster of seizures or generalized tonic-clonic convulsions, characteristically emerging after a 12- to 72-hour "lucid interval" of apparent baseline recovery.',
    neurobiologyTr:
      'Tekrarlayan nöbetlerin tetiklediği aşırı inhibitör homeostatik tepki, limbik yapılarda hiperreaktif dopaminerjik duyarlılık ve geçici fokal hipoperfüzyon/hiperperfüzyon dalgalanması.',
    neurobiologyEn:
      'Excessive homeostatic post-seizure inhibition followed by limbic dopaminergic rebound, altered blood-brain barrier permeability, and frontotemporal network dysregulation.',
    clinicalFeaturesTr: [
      'Tanısal imza: Nöbet kümesi -> 12–72 saatlik berrak dönem -> ani psikoz başlangıcı.',
      'Yoğun afektif renklenme: Dini/mistik grandiyöz sanrılar, korkutucu görsel/işitsel halüsinasyonlar ve ani ajitasyon.',
      'Genellikle günler ila 1–2 hafta içinde düzelir; ancak yineleyen PIP atakları zamanla kronik interiktal psikoza ilerleyebilir.'
    ],
    clinicalFeaturesEn: [
      'Signature sequence: seizure cluster -> 12–72 hour lucid interval -> abrupt florid psychosis.',
      'Marked affective charge featuring religious/grandiose themes, frightening hallucinations, and insomnia preceding overt psychosis.',
      'Usually resolves within days to two weeks, though recurrent PIP episodes carry risk of transitioning to chronic interictal psychosis.'
    ],
    differentialDiagnosisTr: [
      'Postiktal konfüzyon (berrak ara olmadan nöbetten hemen sonra gelişir ve saatler içinde geçer)',
      'Nonkonvülzif status epileptikus (EEG’de devam eden iktal patern)',
      'Zorlanmış normalizasyon (nöbetlerin durması ve EEG’nin düzelmesiyle ortaya çıkan alternatif psikoz)'
    ],
    differentialDiagnosisEn: [
      'Immediate postictal confusion (no lucid interval, resolves within hours)',
      'Nonconvulsive status epilepticus (continuous ictal EEG activity)',
      'Forced normalization (occurs upon seizure cessation and EEG normalization rather than post-cluster)'
    ],
    workupAndBiomarkersTr: [
      'Nonkonvülzif statusu dışlamak için acil/video EEG',
      'ASM serum düzeyleri (ilaç kesilmesi/atlaması küme tetikleyicisidir) ve toksik/enfeksiyöz tarama'
    ],
    workupAndBiomarkersEn: [
      'Urgent EEG to exclude ongoing nonconvulsive status epilepticus',
      'Antiseizure medication levels (subtherapeutic levels often precede the cluster) and metabolic screen'
    ],
    redFlagsTr: [
      'PIP sırasında dürtüsel şiddet veya intihar davranışı riski interiktal psikozdan daha yüksektir; hastane güvenliği kritiktir.',
      'Berrak aradaki inatçı uykusuzluk yaklaşan postiktal psikozun erken uyarı sinyalidir.'
    ],
    redFlagsEn: [
      'PIP carries higher risk of abrupt self-harm or command-driven aggression than chronic interictal psychosis—prioritize safe monitoring.',
      'Refractory insomnia during the lucid interval is a classic herald of impending PIP.'
    ],
    managementHierarchyTr: [
      'Öncelikle nöbet kümesi kontrol altına alınır ve ASM uyumu sağlanır.',
      'Akut dönemde hızlı sakinleştirme ve uyku restorasyonu için benzodiazepin (lorazepam/klonazepam) + kısa süreli düşük-orta doz atipik antipsikotik (risperidon, olanzapin veya ketiapin — nöbet eşiğini minimal etkileyenler tercih edilir).',
      'Klozapin ve klorpromazin nöbet eşiğini belirgin düşürdüğünden akut PIP’te ilk seçenek değildir; belirtiler düzeldikten sonra antipsikotik genellikle haftalar içinde azaltılarak kesilir.'
    ],
    managementHierarchyEn: [
      'Stabilize ASM levels and prevent further seizure clusters.',
      'Treat acutely with benzodiazepines (to restore sleep and raise seizure threshold) plus short-term low-to-moderate dose atypical antipsychotic (e.g., risperidone, olanzapine, or quetiapine).',
      'Avoid clozapine and chlorpromazine acutely due to seizure-threshold lowering; once resolved, taper short-term antipsychotics rather than continuing indefinitely unless chronic psychosis emerges.'
    ],
    clinicalPearlsTr: [
      'Berrak arayı bilmeyen klinisyen "dün nöbeti geçmişti, bugün tamamen yeni bir şizofreni/mani başladı" yanılgısına düşebilir.',
      'Daha önce PIP geçirmiş hastada nöbet kümesi sonrası başlayan ilk uykusuzluk gecesinde profilaktik kısa süreli benzodiazepin psikozu önleyebilir.'
    ],
    clinicalPearlsEn: [
      'Recognizing the 12–72-hour lucid interval prevents misdiagnosing PIP as de novo schizophrenia.',
      'In patients with prior PIP, short-course benzodiazepine intervention at the first post-cluster sleepless night can abort full psychosis.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Başka Bir Sağlık Durumuna Bağlı Psikotik Bozukluk (Epilepsi — Postiktal) · ICD-11: 6E61 / 8A60',
    icdDsmFramingEn: 'DSM-5-TR: Psychotic Disorder Due to Epilepsy (Postictal) · ICD-11: 6E61 / 8A60',
    references: [
      'Logsdail SJ & Toone BK — Post-ictal psychoses: a clinical and phenomenological description (British Journal of Psychiatry)',
      'Kanner AM & Rivas-Grajales AM — Psychosis of epilepsy: a multifaceted neuropsychiatric disorder'
    ],
    crossLinks: [
      { labelTr: 'Zorlanmış Normalizasyon', labelEn: 'Forced Normalization', portal: 'neuropsychiatry', targetId: 'd3' },
      { labelTr: 'NCSE Psikiyatrik Taklit', labelEn: 'Nonconvulsive Status Epilepticus', portal: 'neuropsychiatry', targetId: 'd5' }
    ]
  },
  {
    id: 'np-d3',
    categoryId: 'D',
    code: 'D.03',
    trSlug: 'zorlanmis-normalizasyon-landolt',
    enSlug: 'forced-normalization-landolt-phenomenon',
    titleTr: 'Zorlanmış Normalizasyon (Landolt Fenomeni / Alternatif Psikoz)',
    titleEn: 'Forced Normalization (Landolt Phenomenon / Alternative Psychosis)',
    subtitleTr: 'Nöbetlerin kontrol altına alınması ve EEG’nin düzelmesiyle paradoksal psikoz veya mani gelişimi',
    subtitleEn: 'Paradoxical psychosis or mood emergence upon seizure freedom and EEG normalization',
    summaryTr:
      'İlk kez Heinrich Landolt tarafından tanımlanan zorlanmış normalizasyon, kronik ilaca dirençli epilepsisi olan bir hastada yeni ve güçlü bir antiseizure ilaç (veya epilepsi cerrahisi/VNS) sonrası nöbetlerin aniden durması ve epileptiform EEG deşarjlarının kaybolmasıyla paradoksal olarak psikoz, mani veya ağır konversif/duygudurum belirtilerinin ortaya çıkmasıdır.',
    summaryEn:
      'First described by Landolt, forced normalization ("alternative psychosis") occurs when successful suppression of chronic seizures and resolution of interictal epileptiform EEG discharges—typically after adding a potent ASM or epilepsy surgery—paradoxically precipitates acute psychosis, mania, or marked behavioral disturbance.',
    neurobiologyTr:
      'Nöbetleri baskılayan aşırı limbik inhibisyon mekanizmalarının (GABAerjik/adenozinerjik aşırı yanıt veya kanal modülasyonu) normal kortikolimbik duygulanım/gerçeklik değerlendirme devrelerini bozması; nöbet ve psikoz arasında "tahterevalli" (seesaw) antagonizması.',
    neurobiologyEn:
      'Compensatory hyper-inhibition maintaining seizure suppression perturbs limbic-prefrontal salience and neurotransmitter balance ("biological antagonism" between overt ictal discharges and psychiatric expression).',
    clinicalFeaturesTr: [
      'Yeni eklenen ASM (klasik olarak etosüksimid, levetirasetam, vigabatrin, topiramat, perampanel, zonisamid) sonrası tam nöbet kontrolü sağlanması.',
      'EEG’deki önceden mevcut epileptiform anomalilerin neredeyse tamamen kaybolması (en az %50 azalma veya normalleşme).',
      'Kısa sürede paranoid sanrılar, işitsel/görsel halüsinasyonlar, anksiyete veya hipomanik taşkınlık gelişimi.'
    ],
    clinicalFeaturesEn: [
      'Abrupt cessation of chronic seizures following a potent ASM addition (classically ethosuximide, vigabatrin, levetiracetam, topiramate, or perampanel) or surgery.',
      'Dramatic improvement or complete disappearance of previously documented interictal EEG spikes.',
      'Acute emergence of paranoid delusions, hallucinations, severe insomnia, or mania without clouded consciousness.'
    ],
    differentialDiagnosisTr: [
      'Doğrudan ASM nörotoksisitesi (EEG düzelmesi şart olmadan ilaca bağlı psikoz/irritabilite)',
      'Postiktal psikoz (nöbet kontrolü değil, nöbet KÜMESİ sonrası gelişir)',
      'Nonkonvülzif status epileptikus (EEG anormaldir)'
    ],
    differentialDiagnosisEn: [
      'Direct ASM behavioral toxicity without EEG normalization',
      'Postictal psychosis (preceded by seizure clustering rather than seizure remission)',
      'Nonconvulsive status epilepticus (characterized by continuous ictal EEG abnormality)'
    ],
    workupAndBiomarkersTr: [
      'Önceki patolojik EEG kayıtlarıyla yeni dönem EEG’sinin karşılaştırılması',
      'Nöbet günlüğü ile son ASM değişikliği arasındaki kesin zaman korelasyonu'
    ],
    workupAndBiomarkersEn: [
      'Compare current EEG against historical baseline epileptiform tracings',
      'Construct a timeline mapping seizure freedom, ASM titration, and psychiatric onset'
    ],
    redFlagsTr: [
      'Hastada "nöbetler bittiği" için klinik durumu tamamen başarılı sanıp yeni başlayan psikozu görmezden gelmek.',
      'Antipsikotik seçerken nöbet eşiğini aşırı düşüren ilaçlarla status epileptikusa yol açmadan nörologla yakın iş birliği gerekir.'
    ],
    redFlagsEn: [
      'Do not dismiss emergent psychosis simply because seizures ceased; both neurologists and psychiatrists must co-manage the balance.',
      'Abruptly stopping all ASMs risks status epilepticus; modulate carefully with neurology.'
    ],
    managementHierarchyTr: [
      'Nörolog ile birlikte son eklenen sorumlu ASM’nin dozunu hafifçe azaltmak veya farklı mekanizmalı bir ajana geçmek (sadece hafif dozu azaltmak bile bazen psikozu hızla çözer).',
      'Kısa-orta süreli düşük doz atipik antipsikotik (risperidon, aripiprazol, olanzapin, ketiapin) ile psikiyatrik stabilizasyon sağlanır.'
    ],
    managementHierarchyEn: [
      'In close partnership with neurology, cautiously reduce the dose of the newly introduced ASM or transition to an alternative agent; sometimes modest dose reduction resolves psychosis rapidly.',
      'Add a short-term atypical antipsychotic (e.g., risperidone, olanzapine, quetiapine) while maintaining safe seizure protection.'
    ],
    clinicalPearlsTr: [
      'Zorlanmış normalizasyon nadir ama gerçek bir fenomendir: "EEG tertemiz geldi ama hasta ilk kez psikoza girdi" cümlesi tipiktir.',
      'Etosüksimid çocukluk absans epilepsisinde, levetirasetam ve topiramat/vigabatrin erişkinde klasik tetikleyiciler arasındadır.'
    ],
    clinicalPearlsEn: [
      'Think of Landolt phenomenon whenever a chronic epilepsy patient becomes acutely psychotic right after achieving unprecedented seizure freedom and a "clean" EEG.',
      'Ethosuximide in pediatric absence epilepsy and levetiracetam/topiramate in adults are classic triggers.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Zorlanmış Normalizasyon / Alternatif Psikoz · ICD-11: 6E61 / 8A60',
    icdDsmFramingEn: 'DSM-5-TR: Psychotic Disorder Associated with Forced Normalization · ICD-11: 6E61 / 8A60',
    references: [
      'Krishnamoorthy ES & Trimble MR — Forced normalization: clinical and therapeutic relevance (Epilepsia)',
      'Calle-López Y et al. — Forced normalization: a systematic review (Epilepsy & Behavior)'
    ],
    crossLinks: [
      { labelTr: 'Postiktal Psikoz', labelEn: 'Postictal Psychosis', portal: 'neuropsychiatry', targetId: 'd2' },
      { labelTr: 'ASM Davranışsal Yan Etkileri', labelEn: 'ASM Behavioral Side Effects', portal: 'neuropsychiatry', targetId: 'd7' }
    ]
  },
  {
    id: 'np-d4',
    categoryId: 'D',
    code: 'D.04',
    trSlug: 'temporal-lob-epilepsisi-fenotipleri',
    enSlug: 'temporal-lobe-epilepsy-affective-behavioral-phenotypes',
    titleTr: 'Temporal Lob Epilepsisinin Afektif, Algısal ve Davranışsal Fenotipleri',
    titleEn: 'Temporal Lobe Epilepsy: Affective, Perceptual & Behavioral Phenotypes',
    subtitleTr: 'İktal korku, déjà vu, yükselici epigastrik his, Geschwind tartışmaları ve yanlış panik tanısı',
    subtitleEn: 'Ictal fear, déjà vu, rising epigastric sensation, Geschwind debate, and panic misdiagnosis',
    summaryTr:
      'Meziyal temporal lob epilepsisi (TLE), fokal nöbetleri sırasında ani yoğun korku/panik, yükselici epigastrik his, koku/tat halüsinasyonları ve déjà vu/jamais vu oluşturabildiği için sıklıkla yıllarca panik bozukluk veya disosiyatif bozukluk olarak tedavi edilebilir.',
    summaryEn:
      'Focal seizures arising from the mesial temporal lobe frequently manifest with sudden unprovoked terror, rising epigastric sensations, olfactory/gustatory hallucinations, or intense déjà vu—leading to years of misdiagnosis as panic disorder or dissociative episodes.',
    neurobiologyTr:
      'Amigdala, hipokampus ve parahipokampal girustan kaynaklanan hipersenkron deşarjların insula ve otonom beyin sapı merkezlerine hızla yayılması.',
    neurobiologyEn:
      'Hypersynchronous focal discharges in the amygdala, hippocampus, and entorhinal cortex propagating to the insula and autonomic brainstem hubs.',
    clinicalFeaturesTr: [
      'İktal panik vs panik atak: İktal korku tipik olarak 30–90 saniye sürer, yükselici epigastrik duyum, dudak şapırdatma otomatizması, koku/tat aurayı veya hafif bilinç/tepki kaybını içerebilir (panik atak genellikle 10–30 dakikadır ve bilinç açıktır).',
      'Klinik tartışma notu: Tarihsel "Geschwind sendromu" (hipergrafi, hiperdindarlık, viskozite, hiposeksüalite) mutlak ve tanısal bir kişilik kategorisi değildir; bilimsel kanıtlar bunu TLE’ye özgü evrensel bir profil olarak doğrulamaz.',
      'İnteriktal depresyon ve anksiyete komorbiditesi.'
    ],
    clinicalFeaturesEn: [
      'Ictal fear vs panic attack: ictal terror lasts seconds (30–90 s), arises abruptly without situational triggers, and may accompany rising epigastric aura, olfactory hallucinations, or oral automatisms.',
      'Evidence caveat: The classical "Geschwind syndrome" (hypergraphia, hyperreligiosity, viscosity, hyposexuality) lacks diagnostic specificity and is not accepted as a universal TLE personality construct.',
      'High interictal burden of depression, social anxiety, and memory complaints.'
    ],
    differentialDiagnosisTr: [
      'Panik bozukluk ve agorafobi',
      'Fonksiyonel/disosiyatif nöbetler (PNES) veya depersonalizasyon/derealizasyon bozukluğu',
      'Migren aurası (daha yavaş gelişir; dakikalar içinde yayılır)'
    ],
    differentialDiagnosisEn: [
      'Primary panic disorder (longer duration, preserved responsiveness, situational conditioning)',
      'Functional/dissociative seizures or primary depersonalization-derealization disorder',
      'Migraine aura (gradual spreading progression over minutes rather than seconds)'
    ],
    workupAndBiomarkersTr: [
      'Uyku yoksunluğu/uzun süreli video-EEG monitörizasyonu (rutin tek 20 dakikalık interiktal EEG TLE’de normal olabilir)',
      'Epilepsi protokolü ince kesitli beyin MRI (mezial temporal skleroz, kortikal displazi, kavernom/tümör taraması)'
    ],
    workupAndBiomarkersEn: [
      'Sleep-deprived or prolonged video-EEG monitoring (a single routine interictal EEG is frequently normal)',
      'Epilepsy-protocol thin-cut coronal brain MRI assessing mesial temporal sclerosis, cavernomas, or focal dysplasia'
    ],
    redFlagsTr: [
      'Antipanik SSRI ve BDT tedavisine yanıt vermeyen, kısa (<2 dakika), ani koku veya mide yükselmesi hissiyle başlayan ve ardından kafa karışıklığı bırakan "panik ataklar".',
      'Bilinç kaybıyla giden ataklarda araç kullanma ve yüzme/yükseklik güvenliği acilen ele alınmalıdır.'
    ],
    redFlagsEn: [
      'Short (<2 min), stereotyped "panic attacks" accompanied by metallic/burning odors, rising epigastric sensation, or post-episode confusion warrant video-EEG.',
      'Enforce driving and safety precautions until impaired-awareness seizures are excluded.'
    ],
    managementHierarchyTr: [
      'Fokal epilepsiye yönelik nörolojik ASM optimizasyonu (lamotrijin, levetirasetam, okskarbazepin, karbamazepin, lakozamid — psikiyatrik profili gözeterek).',
      'Eşlik eden anksiyete veya depresyonda BDT ve nöbet eşiğini etkilemeyen SSRI desteği.'
    ],
    managementHierarchyEn: [
      'Targeted focal ASM therapy coordinated with neurology (e.g., lamotrigine, oxcarbazepine, lacosamide, levetiracetam tailored to mood profile).',
      'CBT plus safe SSRI therapy when interictal anxiety or depression persists.'
    ],
    clinicalPearlsTr: [
      'Koku halüsinasyonları (yanık kauçuk gibi hoşa gitmeyen kokular — "uncinate fits") şizofreniden önce mezial temporal lob (unkus) nöbetini veya tümörünü akla getirmelidir.',
      'Normal tek EEG sonucu TLE’yi dışlamaz.'
    ],
    clinicalPearlsEn: [
      'Unpleasant olfactory hallucinations ("uncinate fits") strongly favor mesial temporal epilepsy or structural lesion over schizophrenia.',
      'Panicky episodes lasting under two minutes with post-event fatigue or amnesia are classic TLE clues.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Epilepsiye Bağlı Anksiyete/Duygudurum/Algı Bozukluğu · ICD-11: 8A60.2',
    icdDsmFramingEn: 'DSM-5-TR: Mental Disorder Due to Temporal Lobe Epilepsy · ICD-11: 8A60.2',
    references: [
      'Fisher RS et al. — ILAE Operational Classification of Seizure Types (Epilepsia)',
      'Devinsky O & Najjar S — Evidence against the existence of a temporal lobe epilepsy personality syndrome (Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Panik Bozukluk Ayırımı', labelEn: 'Panic Disorder Guide', portal: 'professional', section: 'disorders', targetId: 'panic' },
      { labelTr: 'EEG Endikasyon Tuzakları', labelEn: 'EEG Pitfalls in Psychiatry', portal: 'neuropsychiatry', targetId: 'k1' }
    ]
  },
  {
    id: 'np-d5',
    categoryId: 'D',
    code: 'D.05',
    trSlug: 'nonkonvulzif-status-epileptikus-taklit',
    enSlug: 'nonconvulsive-status-epilepticus-psychiatric-mimic',
    titleTr: 'Nonkonvülzif Status Epileptikus (NCSE) — Psikiyatrik Acil Taklidi',
    titleEn: 'Nonconvulsive Status Epilepticus (NCSE): The Psychiatric Mimic',
    subtitleTr: 'Dalgalanan katatoni/mutizm, açıklanamayan şaşkınlık ve acil EEG ile dramatik düzelme',
    subtitleEn: 'Fluctuating catatonia/stupor, unexplained perplexity, and urgent EEG-guided rescue',
    summaryTr:
      'Nonkonvülzif status epileptikus (NCSE), belirgin jeneralize konvülziyon olmaksızın uzamış elektro-klinik nöbet aktivitesi nedeniyle davranış değişikliği, dalgalanan şaşkınlık, mutizm, otomatizma veya katatoni benzeri donukluk ile seyreden ve psikiyatri servislerinde kolayca atlanabilen acil bir tablodur.',
    summaryEn:
      'Nonconvulsive status epilepticus (NCSE) involves prolonged electrographic seizure activity without overt convulsions, manifesting as fluctuating confusion, mutism, bizarre automatisms, psychomotor slowing, or catatonic stupor that frequently mimics primary psychiatric crisis.',
    neurobiologyTr:
      'GABAerjik inhibisyon yetmezliği ve extrasynaptik reseptör internalizasyonu nedeniyle kortikotalamik veya fokal limbik devrelerin kesintisiz kendi kendini sürdüren epileptiform deşarj halinde kilitlenmesi.',
    neurobiologyEn:
      'Failure of GABA-A receptor-mediated inhibition and sustained glutamatergic excitation locking thalamocortical or limbic loops into continuous ictal firing.',
    clinicalFeaturesTr: [
      'Dakikalar/saatler içinde gelişen, dalgalanan yanıtlılık, boş bakış, göz kırpma/dudak hareketi gibi mikro-otomatizmalar.',
      'Katatoni veya hipoaktif deliryumdan ayırt edilemeyen stupor ya da absans statusunda (de novo geç başlangıçlı absans statusu) yaşlı kadında kafa karışıklığı.',
      'Benzodiazepin (diazepam/lorazepam) uygulanmasına hem klinik hem EEG’de paralel dramatik düzelme.'
    ],
    clinicalFeaturesEn: [
      'Fluctuating behavioral responsiveness, fixed staring, subtle eyelid fluttering or lip automatisms.',
      'De novo absence status in older adults (frequently following benzodiazepine withdrawal) mimicking delirium or catatonia.',
      'Parallel clinical and electrographic resolution following parenteral benzodiazepine testing.'
    ],
    differentialDiagnosisTr: [
      'Katatoni (benzer lorazepam yanıtı verdiğinden tek başına lorazepam testi katatoni ile NCSE’yi ayırt edemez — EEG şarttır!)',
      'Metabolik/ilaç kaynaklı ensefalopati (lityum, sefepim, baklofen toksisitesi trifazik dalga yapabilir)',
      'Fonksiyonel tepkisizlik veya disosiyatif füg'
    ],
    differentialDiagnosisEn: [
      'Primary catatonia (both respond to lorazepam—EEG is mandatory to tell them apart)',
      'Cefepime, lithium, or metabolic encephalopathy with triphasic waves',
      'Dissociative fugue or functional unresponsiveness'
    ],
    workupAndBiomarkersTr: [
      'Acil yatakbaşı veya video EEG (Salzburg NCSE konsensüs kriterleri doğrultusunda yorumlama)',
      'Akut presipitanlar: Benzodiazepin kesilmesi, sefepim/antidepresan/klozapin toksisitesi, hiponatremi, enfeksiyon, yapısal lezyon (BT/MRI)'
    ],
    workupAndBiomarkersEn: [
      'Emergent EEG interpreted via Salzburg Consensus Criteria for NCSE',
      'Screen precipitants: abrupt benzodiazepine withdrawal, cefepime neurotoxicity, hyponatremia, CNS infection, or structural lesions'
    ],
    redFlagsTr: [
      'Benzodiazepini aniden kesilen yaşlı hastada veya epilepsi öykülü hastada açıklanamayan şaşkınlık/katatoni aksine kanıt olana kadar NCSE şüphesi taşır.',
      'Psikiyatrik katatoni zannıyla EEG çekmeden sadece lorazepam verip antipsikotik eklemek altta yatan inme/ensefalit/NCSE’yi gizleyebilir.'
    ],
    redFlagsEn: [
      'Sudden stupor or catatonia-like perplexity after benzodiazepine cessation or during cefepime therapy warrants urgent EEG.',
      'Never rely solely on clinical lorazepam challenge without EEG when NCSE is plausible.'
    ],
    managementHierarchyTr: [
      'Acil nöroloji ve status epileptikus protokolü: IV benzodiazepin (lorazepam/midazolam) + yükleme ASM (levetirasetam, valproat, fosfenitoin veya lakozamid) ve tetikleyici nedenin (ör. sefepim kesilmesi) düzeltilmesi.',
      'Uzun süreli psikotrop rejimi nöbet stabilitesi sağlandıktan sonra düzenlenir.'
    ],
    managementHierarchyEn: [
      'Immediate neurology status protocol: parenteral benzodiazepine followed by IV loading ASM (levetiracetam, valproate, fosphenytoin, or lacosamide) and correction of underlying triggers.',
      'Re-evaluate psychotropic regimen once electrographic seizures are controlled.'
    ],
    clinicalPearlsTr: [
      '"Sefepim ensefalopatisi" böbrek yetmezliği olan hastanede yatan psikiyatri/konsültasyon hastalarında NCSE veya trifazik ensefalopati ile sıklıkla katatoni gibi görünür.',
      'Katatoni ile NCSE’nin ayrımını yaptıran tek kesin yöntem lorazepam öncesi ve sonrası EEG kaydıdır.'
    ],
    clinicalPearlsEn: [
      'Cefepime neurotoxicity in renal impairment is a classic hospital-consult cause of NCSE/encephalopathy mimicking catatonia.',
      'EEG before and after benzodiazepine administration distinguishes true NCSE from psychiatric catatonia.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Epilepsi/Status Epileptikus İlişkili Deliryum/Katatoni Taklidi · ICD-11: 8A62',
    icdDsmFramingEn: 'DSM-5-TR: Delirium/Catatonic Mimic Due to Nonconvulsive Status Epilepticus · ICD-11: 8A62',
    references: [
      'Leitinger M et al. — Salzburg Consensus Criteria for Non-Convulsive Status Epilepticus (Lancet Neurology)',
      'Trinka E et al. — A definition and classification of status epilepticus (ILAE Report)'
    ],
    crossLinks: [
      { labelTr: 'Katatoni Muayene İlkeleri', labelEn: 'Catatonia Motor Exam', portal: 'neuropsychiatry', targetId: 'j7' },
      { labelTr: 'EEG Endikasyonları', labelEn: 'EEG Interpretation & Pitfalls', portal: 'neuropsychiatry', targetId: 'k1' }
    ]
  },
  {
    id: 'np-d6',
    categoryId: 'D',
    code: 'D.06',
    trSlug: 'fonksiyonel-disosiyatif-nobetler-pnes',
    enSlug: 'functional-dissociative-seizures-pnes',
    titleTr: 'Fonksiyonel / Disosiyatif Nöbetler (PNES)',
    titleEn: 'Functional / Dissociative Seizures (PNES)',
    subtitleTr: 'Video-EEG altın standardı, ayrıştırıcı gözlem bulguları ve iyatrojenik status riskinden kaçınma',
    subtitleEn: 'Video-EEG gold standard, semiologic clues, and avoiding iatrogenic intubation',
    summaryTr:
      'Fonksiyonel nöbetler (disosiyatif nöbetler veya eski adıyla psikojenik non-epileptik nöbetler / PNES), kortikal epileptiform deşarj olmaksızın epileptik nöbetleri taklit eden istemsiz, nörobiyolojik temelli bilinç ve hareket epizodlarıdır. Hastalar bilinçli numara yapmaz; yaklaşık %10–20’sinde eşzamanlı gerçek epilepsi de bulunabilir.',
    summaryEn:
      'Functional/dissociative seizures (formerly PNES) are involuntary episodes of altered awareness and motor activity resembling epileptic seizures without ictal electrographic discharges. They represent a genuine brain-network disorder rather than malingering, and ~10–20% of patients also have coexisting epilepsy.',
    neurobiologyTr:
      'Yüksek otonomik uyarılma anında prefrontal yürütücü kontrolün limbik-motor ağlarla ayrışması ("dissociative cognitive-emotional decoupling") ve öğrenilmiş öngörücü reflekslerin tetiklenmesi.',
    neurobiologyEn:
      'Acute autonomic hyperarousal disrupts prefrontal-limbic-motor integration, triggering involuntary protective dissociative or motor-program responses without cortical ictal synchronization.',
    clinicalFeaturesTr: [
      'Sıklıkla >2–5 dakika uzamış, dalgalanan (durup yeniden başlayan) seyir.',
      'Atak sırasında gözlerin sıkıca kapalı tutulması (ve açmaya karşı direnç), asenkron ekstremite çırpınması, başın iki yana sallanması ("no-no") ve pelvik itme hareketleri.',
      'Epilepsiye göre dilin ucunu ısırma ve inkontinans daha nadirdir (ancak hiçbiri tek başına %100 ayırt edici değildir).'
    ],
    clinicalFeaturesEn: [
      'Prolonged (>2–5 min) fluctuating ("waxing and waning") course.',
      'Forced eye closure resisting passive opening, side-to-side head movements, asynchronous thrashing, and pelvic thrusting.',
      'Preserved pupillary light reflex and variable ictal weeping or preserved postictal recall (none individually 100% specific).'
    ],
    differentialDiagnosisTr: [
      'Frontal lob epilepsisi (çok kısa, stereotipik, sıklıkla uykudan çıkan ve hızlı düzelen hiperkinetik nöbetler — sıklıkla PNES sanılır!)',
      'Vazovagal veya kardiyojenik senkop (konvülzif senkop)',
      'Panik atak veya katapleksi (narkolepsi)'
    ],
    differentialDiagnosisEn: [
      'Frontal lobe hypermotor epilepsy (brief, nocturnal, stereotyped, with minimal scalp EEG change—classic false-positive PNES trap!)',
      'Convulsive syncope or cardiac arrhythmia',
      'Panic attacks or narcolepsy-cataplexy'
    ],
    workupAndBiomarkersTr: [
      'Altın standart: Tipik bir atağın eşzamanlı video-EEG kaydının yakalanması (iktal elektrografik değişim olmaması ve alfa ritminin korunması/hızlı dönüşü)',
      'EKG/holter ve ortostatik tarama (senkop dışlanması); postiktal prolaktin tek başına güvenilir ayırıcı değildir.'
    ],
    workupAndBiomarkersEn: [
      'Gold standard: Capturing a habitual event on simultaneous video-EEG confirming absent ictal discharges.',
      'ECG/cardiac screening to exclude convulsive syncope; postictal prolactin lacks sufficient specificity to substitute for video-EEG.'
    ],
    redFlagsTr: [
      'Acil serviste "dirençli status epileptikus" sanılarak yüksek doz IV benzodiazepin ve entübasyon uygulanması en tehlikeli iyatrojenik komplikasyondur.',
      'Sadece tek bir bulguya (ör. pelvik hareket) bakıp frontal lob epilepsisini gözden kaçırmamak için video-EEG şarttır.'
    ],
    redFlagsEn: [
      'CRITICAL HAZARD: Aggressive IV benzodiazepine escalation and endotracheal intubation for misdiagnosed "refractory status epilepticus."',
      'Brief nocturnal stereotyped thrashing should always raise suspicion for frontal lobe epilepsy until video-EEG clarifies.'
    ],
    managementHierarchyTr: [
      'Birinci basamak müdahale: Tanının yargılamadan, net ve empatik şekilde paylaşılması ("beynin aşırı stres/uyarılmaya verdiği istemsiz kısa devre tepkisi").',
      'Özel BDT (CODES çalışması standartları: tetikleyici farkındalığı, duyusal topraklama ve kaçınmayı azaltma) ve komorbid travma/depresyon tedavisi.',
      'Eşzamanlı gerçek epilepsi yoksa gereksiz antiseizure ilaçların kademeli kesilmesi nörolojiyle koordine edilir.'
    ],
    managementHierarchyEn: [
      'Clear, non-stigmatizing diagnostic communication by clinician/neurologist.',
      'Trauma-informed / FND-adapted CBT (demonstrated in CODES trial to improve functioning and distress) plus treatment of comorbid PTSD, anxiety, or depression.',
      'If concurrent epilepsy is ruled out by video-EEG, coordinate gradual ASM withdrawal.'
    ],
    clinicalPearlsTr: [
      'Doğrudan hastaya tanı net ve saygılı açıklandığında hastaların anlamlı bir kısmında ataklar sadece tanı görüşmesi sonrasında bile azalır.',
      'Uykuda gerçek derin uyku evresinden çıkan tekli ataklar daima frontal lob epilepsisi lehine değerlendirilmelidir ("pseudosleep" uyarısı: FND hastası gözünü kapatıp uyanıkken nöbet geçirebilir; EEG’de arka alfa ritmi görünür).'
    ],
    clinicalPearlsEn: [
      'Check EEG background before assuming a "nocturnal" event is epileptic: FND patients may close their eyes in "pseudosleep" while showing waking alpha rhythm.',
      'Aversive stimuli (e.g., sternal rub or ammonia) are unprofessional and diagnostically unreliable.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Nörolojik Semptom Bozukluğu (Ataklar/Nöbetlerle) · ICD-11: 6B60.4',
    icdDsmFramingEn: 'DSM-5-TR: Functional Neurological Symptom Disorder with Attacks or Seizures · ICD-11: 6B60.4',
    references: [
      'LaFrance WC Jr et al. — Minimum requirements for the diagnosis of psychogenic nonepileptic seizures (ILAE Commission, Epilepsia)',
      'Goldstein LH et al. — Cognitive behavioural therapy for adults with dissociative seizures (CODES RCT, Lancet Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'FND Tanı İletişimi & Terapi', labelEn: 'FND Communication & Psychotherapy', portal: 'neuropsychiatry', targetId: 'g3' },
      { labelTr: 'FND Genel Bakış', labelEn: 'FND Motor Weakness & Hoover Sign', portal: 'neuropsychiatry', targetId: 'g1' }
    ]
  },
  {
    id: 'np-d7',
    categoryId: 'D',
    code: 'D.07',
    trSlug: 'antiseizure-ilaclar-ve-psikotrop-nobet-esigi',
    enSlug: 'antiseizure-medication-behavioral-effects-seizure-thresholds',
    titleTr: 'Antiseizure İlaçların Davranışsal Etkileri ve Psikotrop Nöbet Eşikleri',
    titleEn: 'Antiseizure Drug Behavioral Effects & Psychotropic Seizure Thresholds',
    subtitleTr: 'Levetirasetam/perampanel/topiramat davranış profilleri ile antidepresan/antipsikotik risk sınıflaması',
    subtitleEn: 'Levetiracetam/perampanel/topiramate psychiatric effects and psychotropic seizure risk tiers',
    summaryTr:
      'Epilepsi ve psikiyatri arasındaki günlük klinik kararların merkezinde iki soru yer alır: (1) Hangi antiseizure ilaç (ASM) duygudurum veya öfkeyi kötüleştirir? (2) Hangi psikotrop nöbet eşiğini güvenli korur veya tehlikeli biçimde düşürür?',
    summaryEn:
      'Two clinical questions anchor daily epilepsy-psychiatry interface care: (1) Which antiseizure medications (ASMs) precipitate mood, cognitive, or anger toxicity? (2) Which antidepressants and antipsychotics preserve seizure thresholds versus confer clinically significant seizure risk?',
    neurobiologyTr:
      'SV2A (levetirasetam) ve AMPA (perampanel) modülasyonu yoluyla limbik irritabilite artışı ya da karbonik anhidraz/GABA etkileriyle bilişsel yavaşlama; buna karşılık 5-HT1A/alfa-2/dopamin dengesi ve histamin/muskarinik blokajın kortikal eksitabilite üzerindeki etkileri.',
    neurobiologyEn:
      'ASM-specific targets (SV2A, AMPA, carbonic anhydrase) alter limbic emotional gating and cognitive speed, while psychotropic agents vary widely in proconvulsant potential according to anticholinergic, histamine, and monoaminergic profiles.',
    clinicalFeaturesTr: [
      'Olumsuz davranışsal/psikiyatrik riski daha yüksek ASM’ler: Levetirasetam (irritabilite/öfke/depresyon/nadiren psikoz), perampanel (öfke/saldırganlık uyarısı), topiramat ve zonisamid (bilişsel yavaşlama/kelime bulma/depresyon).',
      'Duygudurum-pozitif veya nötr ASM’ler: Lamotrijin (bipolar depresyon ve duygu düzenleme yararı), valproat ve karbamazepin/okskarbazepin (duygudurum stabilizasyonu, ancak CYP ve teratojenite/metabolik farklar).',
      'Psikotroplarda nöbet riski basamakları: Yüksek (klomipramin, maprotilin, yüksek doz HIZLI salımlı bupropion, klorpromazin, yüksek doz klozapin); Düşük (sertralin, essitalopram, sitalopram, mirtazapin, risperidon, aripiprazol, haloperidol).'
    ],
    clinicalFeaturesEn: [
      'Higher behavioral-risk ASMs: Levetiracetam (irritability, aggression, mood), perampanel (boxed hostility/aggression warning), topiramate/zonisamide (word-finding slowing, depression).',
      'Mood-neutral or mood-favorable ASMs: Lamotrigine (antidepressant/mood-stabilizing properties), valproate, carbamazepine/oxcarbazepine (subject to metabolic, teratogenic, and CYP considerations).',
      'Psychotropic seizure risk: Highest with clozapine (dose-related), chlorpromazine, clomipramine, maprotiline, and immediate/high-dose bupropion; generally lowest with sertraline, escitalopram, mirtazapine, risperidone, and aripiprazole.'
    ],
    differentialDiagnosisTr: [
      'İlaç kaynaklı öfke/depresyon vs altta yatan epilepsi-komorbid duygudurum bozukluğu',
      'Klozapine bağlı miyoklonus (jeneralize tonik-klonik nöbet habercisi olabilir)',
      'Enzim indükleyici ASM’lerin (karbamazepin, fenitoin) eşzamanlı ketiapin/risperidon/lamotrijin/oral kontraseptif düzeylerini düşürmesi'
    ],
    differentialDiagnosisEn: [
      'Direct ASM neurobehavioral toxicity vs primary interictal mood disorder',
      'Clozapine-induced myoclonic jerks heralding generalized seizure risk',
      'Pharmacokinetic failure: carbamazepine/phenytoin dramatically lowering quetiapine, risperidone, and antidepressant levels'
    ],
    workupAndBiomarkersTr: [
      'Levetirasetam veya perampanel başlanan hastada geçmiş psikiyatrik öykü ve öfke/intihar taraması',
      'Valproat + lamotrijin kombinasyonunda ciddi döküntü/SJS-TEN önlemi için lamotrijinin yarı hızda titrasyonu'
    ],
    workupAndBiomarkersEn: [
      'Screen baseline mood/irritability before initiating levetiracetam, perampanel, or topiramate.',
      'Apply strict half-speed titration of lamotrigine when combined with valproate (CYP/UGT inhibition doubles lamotrigine exposure).'
    ],
    redFlagsTr: [
      'Üreme çağındaki bireylerde valproat yüksek teratojenite ve nörogelişimsel risk nedeniyle sıkı gebelik önleme programlarına tabidir.',
      'Yüksek doz klozapin (>600 mg/gün veya hızlı titrasyon) veya valproat-karbamazepin etkileşimleri acil güvenlik gözetimi gerektirir.'
    ],
    redFlagsEn: [
      'Valproate carries high teratogenic and neurodevelopmental risks requiring strict pregnancy prevention protocols in individuals of childbearing potential.',
      'Rapid clozapine titration or plasma levels >1000 ng/mL sharply escalate seizure incidence.'
    ],
    managementHierarchyTr: [
      'Levetirasetam ilişkili irritabilite ortaya çıkarsa nörologla brivarasetam veya lamotrijin/lakozamid gibi alternatiflere geçiş ya da B6 (piridoksin) destek verisi tartışılır (kanıt düzeyi orta/sınırlıdır, en etkili çözüm ilaç değişimidir).',
      'Epilepside klozapin zorunluysa düşük başlangıç + yavaş artış uygulanır; gerekirse valproat (uygun popülasyonda) veya levetirasetam ile nöbet profilaksisi koordine edilir.'
    ],
    managementHierarchyEn: [
      'For intolerable levetiracetam irritability, neurology transition to brivaracetam or lamotrigine/lacosamide is most definitive (pyridoxine supplementation has mixed/modest evidence).',
      'When clozapine is indispensable in an epileptic patient, use ultra-slow titration, plasma level monitoring, and co-managed ASM prophylaxis.'
    ],
    clinicalPearlsTr: [
      'Karbamazepin ketiapinin plazma düzeyini %80’e kadar düşürebilir — hasta "ilacım birden işe yaramaz oldu" diyorsa CYP3A4 indüksiyonu akla gelmelidir.',
      'Valproatın ani kesilmesi hem nöbet hem mani nüksü riskini tetikler.'
    ],
    clinicalPearlsEn: [
      'Carbamazepine induces CYP3A4 robustly and can drop quetiapine levels by up to 80%, causing apparent relapse.',
      'Adding lamotrigine onto valproate without slowing the starter pack risks Stevens-Johnson syndrome.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: İlaca Bağlı Duygudurum/Davranış Etkisi & Epilepsi Psikofarmakolojisi · ICD-11: NE60',
    icdDsmFramingEn: 'DSM-5-TR: Antiseizure Medication Behavioral Effects & Psychotropic Seizure Risk · ICD-11: NE60',
    references: [
      'Mula M — Topiramate, levetiracetam, perampanel and psychiatric adverse events in epilepsy (Epilepsy & Behavior)',
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Psychotropics in Epilepsy'
    ],
    crossLinks: [
      { labelTr: 'Reçeteleme Asistanı (CYP450)', labelEn: 'Prescribing Assistant (CYP450)', portal: 'prescribing_assistant' },
      { labelTr: 'Lamotrijin Monografı', labelEn: 'Lamotrigine Monograph', portal: 'professional', section: 'treatments', targetId: 'lamotrigine' }
    ]
  },
  {
    id: 'np-d8',
    categoryId: 'D',
    code: 'D.08',
    trSlug: 'epilepsi-cerrahisi-sonrasi-noropsikiyatri',
    enSlug: 'post-epilepsy-surgery-neuropsychiatry',
    titleTr: 'Epilepsi Cerrahisi Sonrası Nöropsikiyatrik Seyir ve Bellek Dengesi',
    titleEn: 'Neuropsychiatric Outcomes & Memory Trade-Offs After Epilepsy Surgery',
    subtitleTr: 'Anterior temporal lobektomi sonrası erken depresyon/anksiyete, de novo psikoz ve dominans lateralizasyonu',
    subtitleEn: 'Post-lobectomy mood shifts, de novo psychosis, and language/memory lateralization',
    summaryTr:
      'İlaca dirençli temporal lob epilepsisinde cerrahi rezeksiyon (ör. anterior temporal lobektomi veya selektif amigdalohipokampektomi) nöbetsizlik şansını dramatik biçimde artırır; ancak cerrahi sonrası ilk 3–12 ayda depresyon, anksiyete, nadiren de novo psikoz ve hemisfer dominansına bağlı sözel/görsel bellek değişiklikleri gelişebilir.',
    summaryEn:
      'Resective epilepsy surgery (such as anterior temporal lobectomy) achieves high seizure-freedom rates in drug-resistant TLE, yet the first 3–12 postoperative months carry notable risks of mood/anxiety exacerbation, rare de novo psychosis, and hemisphere-specific verbal or visual memory decline.',
    neurobiologyTr:
      'Amigdala-hipokampal yapının tek taraflı rezeksiyonu sonrası karşı hemisfer ağlarının yeniden yapılanması ve preoperatif nöropsikolojik rezervin fonksiyonel telafi kapasitesi.',
    neurobiologyEn:
      'Unilateral amygdalohippocampal resection triggers contralateral network reorganization; postoperative cognitive-affective adaptation depends heavily on preoperative functional reserve.',
    clinicalFeaturesTr: [
      'Postoperatif ilk 3–6 ayda depresif/anksiyöz alevlenme (%20–30, özellikle preoperatif psikiyatrik öyküsü olanlarda).',
      'Dominant (genellikle sol) temporal rezeksiyon sonrası sözel adlandırma ve bellek güçlüğü; non-dominant rezeksiyonlarda görsel-mekansal bellek hassasiyeti.',
      'Nöbetlerin iyileşmesine rağmen "normal yaşamın yükü" (burden of normality) psikososyal uyum sendromu.'
    ],
    clinicalFeaturesEn: [
      'Early postoperative depression or anxiety flare in the first 3–6 months (especially with pre-existing mood history).',
      'Language-dominant temporal resection risks verbal naming/memory decrement; non-dominant resection risks visuospatial memory shifts.',
      '"Burden of normality": paradoxical adjustment distress upon sudden transition out of chronic illness identity.'
    ],
    differentialDiagnosisTr: [
      'Cerrahi sonrası erken ASM azaltımına bağlı yoksunluk/duygudurum nüksü',
      'Postoperatif erken menenjit/hidrosefali veya fokal ödem',
      'Preoperatif var olan ancak nöbetler arasında gölgede kalmış primer duygudurum bozukluğu'
    ],
    differentialDiagnosisEn: [
      'Mood relapse precipitated by premature postoperative ASM tapering',
      'Early surgical complications (focal edema, infection, subdural collection)',
      'Pre-existing mood or anxiety disorder requiring ongoing treatment'
    ],
    workupAndBiomarkersTr: [
      'Ameliyat öncesi ve sonrası kapsamlı nöropsikolojik ve psikiyatrik değerlendirme',
      'Fonksiyonel MRI (dil/bellek lateralizasyonu) veya seçilmiş olgularda Wada testi'
    ],
    workupAndBiomarkersEn: [
      'Pre- and postoperative neuropsychological and structured psychiatric evaluations',
      'Functional MRI language/memory lateralization (and selective Wada testing when indicated)'
    ],
    redFlagsTr: [
      'Preoperatif depresyon veya psikoz öyküsü cerrahiye mutlak kontrendikasyon değildir, ancak ameliyat öncesi stabilizasyon ve yakın postoperatif takip şarttır.',
      'Postoperatif dönemde intihar riski yüksek olabilir; aktif takip yapılmadan ASM kesilmemelidir.'
    ],
    redFlagsEn: [
      'Prior psychiatric history is not an absolute contraindication to surgery, provided pre-op stabilization and close post-op monitoring are arranged.',
      'Avoid abrupt postoperative withdrawal of mood-stabilizing ASMs without psychiatric planning.'
    ],
    managementHierarchyTr: [
      'Multidisipliner epilepsi cerrahisi konseyinde psikiyatristin preoperatif risk taramasında yer alması.',
      'Postoperatif erken ayda proaktif psikolojik destek ("burden of normality" danışmanlığı) ve gerektiğinde güvenli SSRI/antipsikotik müdahalesi.'
    ],
    managementHierarchyEn: [
      'Integrate psychiatric risk stratification into the presurgical epilepsy conference.',
      'Provide proactive postoperative adjustment counseling ("burden of normality") and prompt SSRI or antipsychotic therapy if mood/psychotic symptoms arise.'
    ],
    clinicalPearlsTr: [
      'Nöbetleri tamamen geçen hastaların bazılarında depresyonun geçici olarak artması, nörolog-psikiyatrist iş birliğiyle iyi yönetildiğinde 1 yıl içinde çoğu vakada düzelir.',
      'Cerrahi sonrası ilk 1 yıl mevcut ASM’leri (özellikle lamotrijin/valproat) aceleyle kesmemek nüksleri önler.'
    ],
    clinicalPearlsEn: [
      'Preoperative psychiatric illness predicts postoperative mood flares, yet successful seizure freedom often improves long-term psychiatric quality of life beyond year one.',
      'Do not prematurely strip mood-stabilizing ASMs during early postoperative stabilization.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Epilepsi Cerrahisi Sonrası Nöropsikiyatrik Uyum/Duygudurum Bozukluğu · ICD-11: 8A60',
    icdDsmFramingEn: 'DSM-5-TR: Post-Epilepsy Surgery Mood & Cognitive Outcomes · ICD-11: 8A60',
    references: [
      'Macrodimitris S et al. — Psychiatric outcomes of epilepsy surgery: a systematic review (Epilepsia)',
      'Wilson SJ et al. — The "burden of normality": concepts of adjustment after surgery for seizures (JNNP)'
    ],
    crossLinks: [
      { labelTr: 'İnteriktal Disforik Bozukluk', labelEn: 'Interictal Dysphoric Disorder', portal: 'neuropsychiatry', targetId: 'd1' },
      { labelTr: 'Zorlanmış Normalizasyon', labelEn: 'Forced Normalization', portal: 'neuropsychiatry', targetId: 'd3' }
    ]
  }
];
