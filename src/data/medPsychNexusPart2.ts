// src/data/medPsychNexusPart2.ts
// Topics 21-40: Neurology (remaining 5), Hematology/Vitamins/Electrolytes (7), Sleep/Immunology/Systemic (8).

import { MEDPSYCH_META_ITEMS } from './medPsychNexusMeta';
import type { MedPsychEntry } from './medPsychNexusTypes';
import {
  buildDisorderLink,
  buildExistingCalcLink,
  buildLabAtlasLink,
  buildMedCalcLink,
  buildPrescribingLink
} from './clinicalConnections';

const META_BY_ID = Object.fromEntries(MEDPSYCH_META_ITEMS.map((m) => [m.id, m]));

function buildTopic(
  raw: Omit<
    MedPsychEntry,
    | 'trSlug'
    | 'enSlug'
    | 'category'
    | 'titleTr'
    | 'titleEn'
    | 'shortSummaryTr'
    | 'shortSummaryEn'
    | 'keywordsTr'
    | 'keywordsEn'
    | 'evidenceClass'
    | 'publicationGate'
  >
): MedPsychEntry {
  const meta = META_BY_ID[raw.id];
  if (!meta) throw new Error(`Missing MedPsych meta for ${raw.id}`);
  return { ...meta, ...raw };
}

export const MEDPSYCH_PART2: MedPsychEntry[] = [
  // 21. Multiple Sclerosis
  buildTopic({
    id: 'multiple-sclerosis',
    definitionTr:
      'Santral sinir sisteminin otoimmün demiyelinizasyon ve aksonal kayıp ile giden kronik inflamatuvar hastalığıdır; depresyon, yorgunluk, psödobulber etki ve kortikosteroid relaps tedavilerine ikincil duygudurum kaymaları sıktır.',
    definitionEn:
      'Chronic immune-mediated demyelinating and neurodegenerative CNS disorder frequently complicated by major depression, disabling fatigue, pseudobulbar affect, and corticosteroid-induced mood shifts.',
    evidenceSummaryTr:
      'MS hastalarında yaşam boyu depresyon riskinin genel popülasyondan belirgin yüksek olduğu (%30–50), yüksek doz pulse metilprednizolonun mani/depresyon/psikozu tetikleyebildiği ve dekstrometorfan/kinidin ile SSRI’ların psödobulber etkide yararlı olduğu kanıtlanmıştır.',
    evidenceSummaryEn:
      'Lifetime depression prevalence in MS markedly exceeds general population rates, high-dose pulse steroids causally precipitate affective/psychotic reactions, and SSRIs or dextromethorphan/quinidine alleviate pseudobulbar affect.',
    evidenceLimitationsTr:
      'MS yorgunluğu ve motor yavaşlama depresyon tanı ölçeklerini şişirebilir; ayrıca interferon-beta’nın depresyonu ne ölçüde doğrudan tetiklediğine ilişkin gözlemsel bulgular eşlik eden premorbid öyküyle karışabilir.',
    evidenceLimitationsEn:
      'MS-related fatigue and physical disability inflate somatic depression scales; earlier attributions of depression to interferon-beta remain partly confounded by baseline mood vulnerability.',
    pathophysiologyTr:
      'Subkortikal beyaz cevher ve fronto-limbik bağlantı yollarındaki demiyelinizan plaklar, nöroinflamasyon ve immünomodülatör tedaviler duygudurum ve yürütücü işlev regülasyonunu bozar.',
    pathophysiologyEn:
      'Demyelinating lesions disrupting fronto-subcortical and limbic tracts, neuroinflammation, and pulse glucocorticoid exposure perturb affective regulation.',
    psychiatricPresentationTr:
      'Majör depresif atak, kronik santral yorgunluk, bilişsel işlem hızı yavaşlaması, patolojik gülme/ağlama (psödobulber etki — PBA), pulse steroid sonrası hipomani/psikoz ve artmış intihar riski.',
    psychiatricPresentationEn:
      'Depression, central fatigue, cognitive processing-speed deficits, pseudobulbar affect (involuntary laughing/crying), steroid-induced mania/psychosis, and elevated suicide risk.',
    organicDifferentialsTr: [
      'MS atağı (yeni frontal/temporal plak) vs birincil psikoz/mani',
      'Kortikosteroid kaynaklı duygudurum bozukluğu',
      'Tiroid disfonksiyonu, B12/D vitamini eksikliği ve İYE kaynaklı psödoatak/deliryum'
    ],
    organicDifferentialsEn: [
      'Acute demyelinating relapse vs primary psychiatric episode',
      'Corticosteroid-induced mania or psychosis',
      'Infection (UTI) pseudo-relapse, thyroid disease, or B12 deficiency'
    ],
    redFlagsTr: [
      'Akut vizyon kaybı, diplopi, yeni güçsüzlük/ataksi veya sfinkter disfonksiyonu ile eşlik eden davranış değişikliği (acil nöroloji/MR)',
      'Aktif suisidalite (MS’te intihar riski genel nüfusun yaklaşık 2 katıdır)'
    ],
    redFlagsEn: [
      'New visual loss, diplopia, focal weakness, or bladder dysfunction alongside behavioral change (urgent MRI)',
      'Active suicidal ideation'
    ],
    recommendedWorkupTr: [
      'Nöroloji değerlendirmesi + yeni/değişen nöropsikiyatrik tabloda kontrastlı beyin MR',
      'TSH, B12, folat, 25(OH)D vitamini ve idrar tetkiki (psödoatak tetikleyicisi)',
      'Depresyon ve suisidalite taraması'
    ],
    recommendedWorkupEn: [
      'Neurology evaluation and contrast brain MRI for acute neurobehavioral shifts',
      'TSH, vitamin B12, folate, 25(OH) vitamin D, and urinalysis',
      'Routine depression and suicide risk screening'
    ],
    psychopharmacologyConsiderationsTr:
      'Sertralin, essitalopram, duloksetin (özellikle eşlik eden nöropatik ağrı varsa) ve bilişsel davranışçı terapi etkilidir. Fingolimod, siponimod, ozanimod gibi S1P modülatörleri kullananlarda QT uzaması ve bradikardi nedeniyle sitalopram veya yüksek QTc riskli ajanlardan kaçınılmalıdır! Özanimod yüksek tiramin etkileşimli MAO-B inhibitörü benzeri etki gösterebilir — SNRI/SSRI kombinasyonlarında prospektüs ve nöroloji ile kontrol gerekir. Modafinil/amantadin MS yorgunluğunda bazen nöroloji tarafından denenir; nöbet riski olanlarda bupropion dikkatle değerlendirilir.',
    psychopharmacologyConsiderationsEn:
      'SSRIs (sertraline, escitalopram), duloxetine (helpful for neuropathic pain), and CBT are effective. Crucially, check disease-modifying therapies: S1P modulators (fingolimod, siponimod) cause bradycardia/QT issues — avoid QT-prolonging psychotropics; check ozanimod interaction warnings with sympathomimetics/serotonergics.',
    precautionsTr: [
      'Antikolinerjik yükü yüksek ajanlar (paroksetin, amitriptilin, hidroksizin) MS’teki mesane retansiyonunu ve bilişsel sisini kötüleştirir',
      'Yüksek doz pulse metilprednizolon alan bipolar öykülü MS hastalarında proaktif uyku ve duygudurum planı yapılmalıdır'
    ],
    precautionsEn: [
      'Avoid strong anticholinergics (paroxetine, tertiary TCAs) that worsen urinary retention and cognitive slowing',
      'Monitor mood closely during high-dose pulse methylprednisolone relapses'
    ],
    monitoringTr:
      'DMT ilaç güncellemelerinde CYP/QTc/bradikardi etkileşim kontrolü, mood/intihar takibi ve 25(OH)D düzeyi.',
    monitoringEn:
      'Re-check DMT drug interactions (especially S1P modulators), mood/suicidality, and vitamin D status.',
    referralTriggersTr: [
      'Yeni fokal nörolojik bulgu veya akut kognitif/psikotik değişim (nöroloji)'
    ],
    referralTriggersEn: [
      'Acute focal deficits or subacute psychosis/catatonia (neurology)'
    ],
    specialPopulationsTr:
      'Genç kadınlarda daha sık görülen MS’te gebelik planlamasında hem DMT hem de psikotrop güvenliği birlikte planlanmalıdır.',
    specialPopulationsEn:
      'Coordinate teratogenicity planning across both MS DMTs and psychiatric medications in reproductive-aged patients.',
    clinicalPearlsTr: [
      'Duygulanım ile uyumlu olmayan, 30–60 saniyelik ani ağlama/gülme patlamaları depresyon değil psödobulber etki (PBA) olabilir; hastaya açıklamak büyük rahatlama sağlar.',
      'Fingolimod kullanan hastaya sitalopram veya haloperidol eklemeden önce QTc/bradikardi etkileşimini mutlaka kontrol edin.'
    ],
    clinicalPearlsEn: [
      'Brief, mood-incongruent crying or laughing episodes suggest pseudobulbar affect (PBA) rather than worsening depressive affect.',
      'Always screen MS disease-modifying therapies (like fingolimod or ozanimod) before choosing antidepressants or antipsychotics.'
    ],
    connections: [
      buildLabAtlasLink('vitamin-d', 'd-vitamini-25-oh', '25-oh-vitamin-d', 'LabAtlas: 25(OH) D Vitamini', 'LabAtlas: 25(OH) Vitamin D'),
      buildPrescribingLink('sertraline', 'Reçeteleme Asistanı: Sertralin', 'Prescribing Assistant: Sertraline')
    ],
    references: [
      'American Academy of Neurology (AAN) Evidence-Based Guideline: Assessment and Management of Psychiatric Disorders in Individuals With MS.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 22. Stroke & Post-Stroke Psychiatric Disorders
  buildTopic({
    id: 'stroke-post-stroke',
    definitionTr:
      'İskemik veya hemorajik serebrovasküler olay sonrasında gelişen inme sonrası depresyon (PSD — yaklaşık üçte bir olguda), anksiyete, emosyonel inkontinans, vasküler apati ve vasküler nörobilişsel bozukluklardır.',
    definitionEn:
      'Post-stroke neuropsychiatric syndromes affecting roughly one-third of survivors, including post-stroke depression (PSD), anxiety, pseudobulbar emotionalism, apathy, and vascular cognitive impairment.',
    evidenceSummaryTr:
      'İnme sonrası depresyonun fonksiyonel rehabilitasyonu, bilişsel toparlanmayı ve uzun dönem sağkalımı olumsuz etkilediği; SSRI’ların (sertralin, essitalopram, sitalopram) PSD tedavisinde etkili olduğu ancak büyük randomize çalışmalarda (FOCUS, AFFINITY, EFFECTS) inme sonrası motor iyileşmeyi artırmak için depresyonu olmayan tüm hastalara rutin profilaktik fluoksetin verilmesinin yarar sağlamadığı (hatta kemik kırığı/hiponatremi riskini artırdığı) kanıtlanmıştır.',
    evidenceSummaryEn:
      'PSD impairs rehabilitation and survival, and responds to SSRIs and psychotherapy; however, large RCTs (FOCUS, AFFINITY, EFFECTS) proved that routine prophylactic fluoxetine in non-depressed stroke survivors does NOT improve functional recovery and increases fractures/hyponatremia.',
    evidenceLimitationsTr:
      'İnme sonrası apati (motivasyon kaybı, üzüntü yok) sıklıkla depresyonla karıştırılır ve SSRI’lara yanıtı zayıf olabilir; nörobilişsel değerlendirme gerektirir.',
    evidenceLimitationsEn:
      'Post-stroke apathy without dysphoria frequently mimics depression and responds poorly to SSRIs alone.',
    pathophysiologyTr:
      'Fronto-striatal, limbik ve talamik infarktların nöral ağları kesintiye uğratması, post-iskemik nöroinflamasyon ve ani işlev kaybına psikososyal tepki rol oynar.',
    pathophysiologyEn:
      'Structural disruption of fronto-striatal and limbic circuits combined with post-ischemic inflammation and disability-related grief.',
    psychiatricPresentationTr:
      'Ağlamaklı duygudurum, uyku/iştah kaybı, rehabilitasyona katılmama, emosyonel labilite/PBA, apati, vasküler deliryum ve düşkünlük.',
    psychiatricPresentationEn:
      'Depressed mood, tearfulness, rehabilitation disengagement, emotional lability/PBA, post-stroke apathy, and fluctuating vascular dementia.',
    organicDifferentialsTr: [
      'Post-stroke apati sendromu (disfori/suçluluk olmaksızın motivasyon kaybı)',
      'Tekrarlayan sessiz inme, subdural hematom (düşme + antikoagülan) veya hiponatremi',
      'İlaç sedasyonu (antihipertansifler, antikonvülzanlar, baklofen)'
    ],
    organicDifferentialsEn: [
      'Post-stroke apathy',
      'Recurrent stroke, subdural hematoma on anticoagulants, or hyponatremia',
      'Medication-induced sedation'
    ],
    redFlagsTr: [
      'Yeni fokal nörolojik defisit, afazi artışı, akut bilinç değişikliği veya düşme sonrası baş ağrısı (acil BT/inme ekibi)'
    ],
    redFlagsEn: [
      'New focal neurological deficits, worsening aphasia, or headache/confusion after a fall (urgent neuroimaging)'
    ],
    recommendedWorkupTr: [
      'Depresyon, apati ve kognitif tarama (MoCA / afazi uyarlanmış tarama)',
      'Sodyum (SSRI SIADH riski), hemoglobin, TSH, B12, HbA1c ve lipidler',
      'Antitrombosit (aspirin, klopidogrel) veya antikoagülan (DOAC, varfarin) rejiminin gözden geçirilmesi'
    ],
    recommendedWorkupEn: [
      'Depression and cognitive screening (adapted for aphasia if present)',
      'Electrolytes (Na+ for SIADH), CBC, TSH, B12, HbA1c, and lipids',
      'Audit antiplatelet and anticoagulant interactions'
    ],
    psychopharmacologyConsiderationsTr:
      'Klinik depresyon tanısı konduğunda sertralin veya essitalopram (düşük başlangıç) birinci basamakta sık tercih edilir; ancak antikoagülan/antiplatelet kullananlarda özellikle intraserebral kanama (İSK) öyküsü varsa kanama riski nöroloji ile tartılmalıdır (bupropion veya mirtazapin trombosit serotoninini inhibe etmediği için İSK öyküsünde alternatif olabilir, nöbet öyküsü yoksa). İSK sonrası veya epilepsili inmede bupropiondan kaçının. Antikolinerjiklerden (TSA) kesinlikle kaçının.',
    psychopharmacologyConsiderationsEn:
      'For established PSD, start low-dose sertraline or escitalopram alongside adapted psychotherapy. After hemorrhagic stroke or on anticoagulants, weigh SSRI bleeding risk against non-serotonergic alternatives (mirtazapine; avoid bupropion if post-stroke seizures exist). Avoid TCAs and anticholinergics.',
    precautionsTr: [
      'Depresyonu olmayan inme hastalarına motor iyileşme amacıyla rutin profilaktik SSRI önerilmez (kırık ve hiponatremi riski)',
      'SSRI başlangıcından 2–4 hafta sonra yaşlı inme hastalarında serum Na+ kontrol edilmelidir',
      'Antipsikotikler (özellikle yaşlı demans/vasküler beyinde) inme ve mortalite riskini artırır; zorunlu olmadıkça kaçınılmalıdır'
    ],
    precautionsEn: [
      'Do NOT prescribe routine prophylactic fluoxetine to non-depressed stroke patients',
      'Check sodium 2–4 weeks after starting SSRIs in older stroke survivors',
      'Minimize antipsychotic exposure given increased cerebrovascular mortality in older vascular brains'
    ],
    monitoringTr:
      'Rehabilitasyon katılımı, 2–4. haftada serum Na+, düşme/kanama öyküsü ve kognitif seyir.',
    monitoringEn:
      'Track rehabilitation progress, serum sodium, falls/bleeding, and cognitive trajectory.',
    referralTriggersTr: [
      'Yeni nörolojik bulgu (acil inme merkezi)',
      'Ağır afazi veya bilişsel rehabilitasyon gereksinimi'
    ],
    referralTriggersEn: [
      'Any new focal neurological change (acute stroke pathway)',
      'Disabling aphasia or neurorehabilitation support'
    ],
    specialPopulationsTr:
      'Sol hemisfer anterior kortikal/subkortikal infarktlar akut PSD ile sık ilişkilendirilmişse de klinik tarama tüm inme lokasyonlarında yapılmalıdır.',
    specialPopulationsEn:
      'Screen every stroke survivor regardless of lesion location, as post-stroke depression occurs across both hemispheres.',
    clinicalPearlsTr: [
      'İnme sonrası ağlama krizleri (emosyonel inkontinans / PBA) düşük doz SSRI’lara majör depresyondan bile daha hızlı (günler içinde) yanıt verebilir.',
      'Depresyonu olmayan inme hastasında rutin fluoksetin vermek yararsızdır ve kalça kırığı riskini artırır.'
    ],
    clinicalPearlsEn: [
      'Post-stroke emotionalism/pseudobulbar crying often responds within days to low-dose SSRIs.',
      'Large trials (FOCUS, AFFINITY, EFFECTS) showed prophylactic fluoxetine does not enhance stroke recovery and increases bone fractures.'
    ],
    connections: [
      buildPrescribingLink('sertraline', 'Reçeteleme Asistanı: Sertralin', 'Prescribing Assistant: Sertraline'),
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum', 'LabAtlas: Sodium')
    ],
    references: [
      'AHA/ASA Scientific Statement: Poststroke Depression.',
      'FOCUS Trial Collaboration. Effects of fluoxetine on functional outcomes after acute stroke. Lancet.'
    ]
  }),

  // 23. Traumatic Brain Injury
  buildTopic({
    id: 'traumatic-brain-injury',
    definitionTr:
      'Künt veya penetran kafa travması sonrası gelişen post-konküzyon sendromu, frontal-yürütücü işlev kaybı, davranışsal disinhibisyon, duygudurum/anksiyete bozuklukları ve post-travmatik epilepsi yatkınlığıdır.',
    definitionEn:
      'Neurobehavioral sequelae following mild, moderate, or severe head trauma, encompassing post-concussive symptoms, frontal executive dysfunction, affective lability, aggression, and seizure vulnerability.',
    evidenceSummaryTr:
      'Orta-ağır TBH’nin kalıcı nörodavranışsal değişikliklere ve artmış depresyon/TSSB/nöbet riskine neden olduğu; ayrıca hasarlı beynin antikolinerjiklere, benzodiazepinlere ve yüksek potensli D2 blokerlerine karşı aşırı duyarlı olduğu klinik verilerle desteklenmektedir.',
    evidenceSummaryEn:
      'Moderate-to-severe TBI causally impairs frontotemporal networks and elevates depression, PTSD, and epilepsy risk; injured brains show heightened neurotoxicity to anticholinergics, benzodiazepines, and potent D2 antagonists.',
    evidenceLimitationsTr:
      'Hafif TBH (konküzyon) sonrası uzamış semptomların nörobiyolojik faktörler ile eşlik eden TSSB, ağrı, uyku bozukluğu ve psikososyal etkenlerden kaynaklanan payı klinik olarak ayrıştırılmalıdır.',
    evidenceLimitationsEn:
      'Persistent post-concussive symptoms after mild TBI reflect a multifactorial interplay of neurobiology, comorbid PTSD, headache, sleep disruption, and litigation/stressors.',
    pathophysiologyTr:
      'Orbitofrontal ve anterior temporal kontüzyonlar ile diffüz aksonal yaralanma dürtü kontrolünü, çalışma belleğini ve duygudurum düzenlemesini bozar.',
    pathophysiologyEn:
      'Orbitofrontal/temporal contusions and diffuse axonal injury disrupt executive inhibition, working memory, and emotional regulation.',
    psychiatricPresentationTr:
      'Baş ağrısı, baş dönmesi, fotofobi, irritabilite, öfke patlamaları/disinhibisyon, dikkat eksikliği, depresyon, TSSB ve uyku düzensizliği.',
    psychiatricPresentationEn:
      'Irritability, impulsive aggression/disinhibition, attentional fatigue, depression, PTSD, headache, and sleep fragmentation.',
    organicDifferentialsTr: [
      'Kronik subdural hematom (özellikle yaşlılarda hafif düşme sonrası haftalar içinde)',
      'Post-travmatik hipopitüitarizm (büyüme hormonu, TSH, kortizol eksikliği — orta/ağır TBH’de %15–25)',
      'Post-travmatik epilepsi ve madde/alkol kullanımı'
    ],
    organicDifferentialsEn: [
      'Chronic subdural hematoma (delayed cognitive decline after minor falls)',
      'Post-traumatic hypopituitarism (cortisol, thyroid, gonadal deficiency)',
      'Post-traumatic seizures or comorbid substance use'
    ],
    redFlagsTr: [
      'Giderek artan baş ağrısı, kusma, anizokori, yeni güçsüzlük veya bilinç bulanıklığı (acil BT — epidural/subdural hematom)',
      'Akut agresyon veya intihar düşüncesi'
    ],
    redFlagsEn: [
      'Worsening headache, vomiting, anisocoria, new neurological deficit, or declining alertness (urgent CT)',
      'Acute suicidality or dangerous aggression'
    ],
    recommendedWorkupTr: [
      'Travma öyküsü, bilinç kaybı/amnezi süresi ve önceki beyin görüntülemelerinin gözden geçirilmesi',
      'Orta-ağır TBH’de kalıcı yorgunluk/duygudurum bozukluğunda hipofiz taraması (sabah kortizol, TSH/sT4, prolaktin, IGF-1/gonadal hormonlar)',
      'Nöbet kuşkusu varsa EEG ve nöropsikolojik değerlendirme'
    ],
    recommendedWorkupEn: [
      'Document injury severity (LOC, post-traumatic amnesia) and prior CT/MRI findings',
      'Screen for post-traumatic hypopituitarism (AM cortisol, TSH/fT4, gonadal panel) in moderate-severe TBI',
      'EEG if episodic spell-like behaviors occur'
    ],
    psychopharmacologyConsiderationsTr:
      '"Start low, go ultra-slow" kuralı esastır. Depresyon/anksiyetede sertralin veya essitalopram tercih edilir. TBH sonrası öfke/ajite disinhibisyonda non-farmakolojik davranışsal müdahalelerle birlikte propranolol (yavaş titrasyon) veya seçilmiş olgularda valproat/karbamazepin nöroloji ile değerlendirilebilir; orta-ağır TBH’de nöbet eşiği düşük olduğundan bupropion ve klomipramin kaçınılmalıdır. Benzodiazepinler ve antikolinerjik ajanlar kognitif iyileşmeyi köreltir ve düşme riskini artırır.',
    psychopharmacologyConsiderationsEn:
      'Apply "start low, go ultra-slow" dosing. Prefer sertraline or escitalopram for post-TBI depression; avoid bupropion and clomipramine in moderate-severe TBI due to lowered seizure threshold. Strictly minimize benzodiazepines and anticholinergics, which impair neurorecovery and worsen confusion.',
    precautionsTr: [
      'TBH’li hastalar antipsikotik EPS/akatizi ve sedasyona karşı belirgin hassastır',
      'Antikoagülan kullanan hastada küçük kafa travması bile subdural kanama açısından nörolojik izlem gerektirir'
    ],
    precautionsEn: [
      'Patients with TBI have heightened sensitivity to antipsychotic sedation, akathisia, and cognitive blunting',
      'Avoid potent D2 blockade when non-pharmacologic behavioral de-escalation is feasible'
    ],
    monitoringTr:
      'Baş ağrısı, uyku, kognitif ilerleme, nöbet öyküsü ve ilaç yan etki tolerabilitesi.',
    monitoringEn:
      'Monitor cognitive stamina, headaches, sleep, seizure emergence, and strict medication tolerability.',
    referralTriggersTr: [
      'Kötüleşen nörolojik bulgu (acil beyin cerrahisi/nöroloji)',
      'Kapsamlı nöropsikolojik rehabilitasyon ve endokrin tarama (hipopitüitarizm)'
    ],
    referralTriggersEn: [
      'Progressive neurological signs (urgent neurosurgery/neurology)',
      'Cognitive rehabilitation and endocrine evaluation for hypopituitarism'
    ],
    specialPopulationsTr:
      'Askeri personel, sporcular ve düşme öykülü yaşlılarda tekrarlayan hafif kafa travmaları birikimli nörodavranışsal risk taşır.',
    specialPopulationsEn:
      'Older adults with minor falls and individuals with repetitive head impacts warrant screening for delayed subdural hematoma and cumulative symptoms.',
    clinicalPearlsTr: [
      'Orta-ağır TBH sonrası aylar geçmesine rağmen süren ağır apati ve yorgunlukta post-travmatik hipofiz yetmezliğini (kortizol/tiroid) test etmeyi unutmayın.',
      'TBH hastasında ajitasyona benzodiazepin vermek çoğu zaman paradoksal disinhibisyonu artırır.'
    ],
    clinicalPearlsEn: [
      'Screen for post-traumatic hypopituitarism (AM cortisol, free T4) when profound fatigue or apathy persists months after moderate-to-severe TBI.',
      'Benzodiazepines frequently trigger paradoxical disinhibition and impede neural recovery after TBI.'
    ],
    connections: [
      buildLabAtlasLink('cortisol', 'kortizol', 'cortisol', 'LabAtlas: Kortizol', 'LabAtlas: Cortisol'),
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH', 'LabAtlas: TSH')
    ],
    references: [
      'Warden DL, et al. Guidelines for the Pharmacologic Treatment of Neurobehavioral Sequelae of Traumatic Brain Injury. J Neurotrauma.',
      'VA/DoD Clinical Practice Guideline for Management of Concussion-Mild Traumatic Brain Injury.'
    ]
  }),

  // 24. Autoimmune Encephalitis
  buildTopic({
    id: 'autoimmune-encephalitis',
    definitionTr:
      'Nöronal yüzey veya sinaptik antijenlere karşı (en sık anti-NMDA reseptör, LGI1, CASPR2) gelişen antikorların beyin parankiminde inflamasyon oluşturmasıyla haftalar içinde akut psikoz, katatoni, nöbet ve otonom instabilite üreten nörolojik acildir.',
    definitionEn:
      'Immune-mediated brain inflammation driven by anti-neuronal antibodies (most commonly anti-NMDAR, LGI1, CASPR2) presenting subacutely with psychosis, catatonia, seizures, and autonomic instability.',
    evidenceSummaryTr:
      'Anti-NMDA reseptör ensefaliti başta olmak üzere otoimmün ensefalitlerin birincil psikiyatrik bozuklukları (ilk atak psikoz, katatoni, mani) birebir taklit ettiği, antipsikotiklere paradoksal kötüleşme/NMS benzeri reaksiyon gösterdiği ve erken immünoterapinin prognozu belirlediği kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Autoimmune encephalitides (especially anti-NMDAR) directly cause subacute psychosis, catatonia, and neuroleptic hypersensitivity/NMS-like reactions; rapid immunotherapy (steroids, IVIG, plasmapheresis) markedly improves survival and recovery.',
    evidenceLimitationsTr:
      'İlk atak psikiyatri hastalarının büyük çoğunluğunda otoimmün ensefalit yoktur ve rutin pozitif serum antikoru (özellikle BOS doğrulaması olmadan) tek başına tanı koydurmaz; klinik kırmızı bayraklar seçici tetkiki yönlendirmelidir.',
    evidenceLimitationsEn:
      'Only a small minority of first-episode psychosis cases have autoimmune encephalitis; low-titer isolated serum antibodies without CSF/clinical features can be false positives.',
    pathophysiologyTr:
      'IgG antikorları sinaptik NMDA reseptörlerinin internalizasyonuna ve geri dönüşümlü hipofonksiyonuna yol açarak fronto-limbik psikoz, katatoni ve bazal ganglion/otonom disfonksiyon oluşturur.',
    pathophysiologyEn:
      'Pathogenic IgG autoantibodies cross-link and internalize synaptic NMDA receptors, disrupting glutamatergic cortical-limbic and brainstem autonomic circuits.',
    psychiatricPresentationTr:
      'Viral prodrom sonrası günler-haftalar içinde gelişen akut polimorfik psikoz, ajitasyon, ağır uykusuzluk, konuşma azalması/ekolali, katatoni, konfüzyon ve hafıza kaybı.',
    psychiatricPresentationEn:
      'Rapid progression (<3 months) from viral-like prodrome to insomnia, severe agitation, polymorphic psychosis, speech arrest, catatonia, and amnesia.',
    organicDifferentialsTr: [
      'İlk atak şizofreni veya bipolar mani (genellikle nörolojik/otonom bulgu ve diskinezi içermez)',
      'Viral ensefalit (HSV-1), nöroleptik malign sendrom (NMS) ve serotonin sendromu',
      'Malign katatoni, toksik ensefalopati veya CNS vaskülit'
    ],
    organicDifferentialsEn: [
      'First-episode primary psychosis or affective psychosis',
      'Infectious encephalitis (HSV) or neuroleptic malignant syndrome (NMS)',
      'Malignant catatonia or toxic-metabolic encephalopathy'
    ],
    redFlagsTr: [
      'Subakut psikoz + katatoni + orofasiyal diskineziler, nöbet, hipoventilasyon veya otonom instabilite (taşikardi, kan basıncı dalgalanması, ateş)',
      'Düşük doz antipsikotik sonrası bile ani CK yükselmesi, rijidite ve ateş (şiddetli antipsikotik intoleransı)'
    ],
    redFlagsEn: [
      'Subacute psychosis/catatonia plus seizures, orofacial dyskinesias, hypoventilation, or autonomic instability',
      'Severe antipsychotic intolerance (rapid rigidity, fever, CK spike mimicking NMS)'
    ],
    recommendedWorkupTr: [
      'Acil nöroloji konsültasyonu, kontrastlı beyin MR ve EEG ("extreme delta brush" paterni anti-NMDAR’da görülebilir)',
      'Lomber ponksiyon (BOS hücre, protein, oligoklonal bantlar ve BOS + serum nöronal otoantikor paneli)',
      'Genç kadınlarda over teratomu açısından pelvik USG/MR (anti-NMDAR olgularının önemli bir kısmıyla ilişkili)'
    ],
    recommendedWorkupEn: [
      'Urgent neurology consult, brain MRI, and EEG (evaluate for extreme delta brush or focal slowing)',
      'Lumbar puncture for CSF pleocytosis, oligoclonal bands, infectious PCRs, and paired CSF/serum antibody panel',
      'Pelvic ultrasound/MRI to screen for ovarian teratoma in young females'
    ],
    psychopharmacologyConsiderationsTr:
      'Birincil ve hayat kurtarıcı tedavi immünoterapi (yüksek doz IV steroid, IVIG, plazmaferez, rituksimab/siklofosfamid) ve varsa tümör (teratom) eksizyonudur. Katatonide lorezepam yüksek toleransla etkilidir ve genellikle ilk semptomatik seçenektir. Antipsikotikler yalnızca aşırı ajitasyonda çok dikkatle düşük dozda (tercihen düşük D2 potensli ketiapin/olanzapin; yüksek potensli haloperidolden kaçınarak) denenir ve NMS bulgusu olursa derhal kesilir.',
    psychopharmacologyConsiderationsEn:
      'Definitive treatment is urgent immunotherapy and tumor removal (if teratoma present). Lorazepam is helpful and relatively safe for catatonia. Avoid potent D2 blockers (haloperidol) due to extreme NMS-like toxicity risk; if sedation is strictly necessary pending immunotherapy, use ultra-cautious low-dose quetiapine or benzodiazepines.',
    precautionsTr: [
      'Antipsikotik intoleransı görülen her genç ilk atak psikoz/katatoni vakasında BOS ve EEG incelemesi yapılmalıdır',
      'LGI1 ensefalitinde sıklıkla eşlik eden hiponatremi (SIADH) ve fasiyobrakiyal distonik nöbetler vardır'
    ],
    precautionsEn: [
      'Investigate any young catatonic or psychotic patient exhibiting severe rigidity/autonomic collapse on small antipsychotic doses',
      'Note that LGI1 encephalitis classically features hyponatremia and faciobrachial dystonic seizures'
    ],
    monitoringTr:
      'Yoğun bakım/nöroloji ortamında solunum, otonom bulgular, CK, katatoni skorlaması (BFCRS) ve uzun dönem kognitif rehabilitasyon.',
    monitoringEn:
      'Continuous vital/autonomic monitoring, CK surveillance, catatonia scoring, and long-term neurorehabilitation.',
    referralTriggersTr: [
      'Otoimmün ensefalit şüphesi taşıyan tüm olgular (ACİL nöroloji / hastane yatışı)'
    ],
    referralTriggersEn: [
      'Any suspected autoimmune encephalitis (IMMEDIATE inpatient neurology transfer)'
    ],
    specialPopulationsTr:
      'Çocuklar ve genç erişkin kadınlar anti-NMDAR ensefalitinde en sık etkilenen gruplardır; ilk belirtiler %70’e varan oranda psikiyatrik polikliniğe başvurur.',
    specialPopulationsEn:
      'Children and young women represent peak demographics for anti-NMDAR encephalitis, often presenting initially to psychiatric services.',
    clinicalPearlsTr: [
      'İlk atak psikozlu genç hastada açıklanamayan ateş, katatoni, dil/dudak diskinezisi, nöbet veya antipsikotikle hızlı rijidite gelişiyorsa "primer psikiyatri" tanısını askıya alıp BOS/EEG isteyin.',
      'Klinik bulgular uymuyorsa tek başına düşük titre serum anti-NMDAR pozitifliğiyle immünoterapi başlatılmaz — BOS antikoru altın standarttır.'
    ],
    clinicalPearlsEn: [
      'Suspend a primary psychosis diagnosis whenever acute psychosis pairs with catatonia, orofacial dyskinesias, seizures, autonomic swings, or antipsychotic rigidity.',
      'CSF testing is markedly more sensitive and specific than serum-only anti-NMDAR antibody screens.'
    ],
    connections: [
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum', 'LabAtlas: Sodium'),
      buildLabAtlasLink('crp', 'crp', 'crp', 'LabAtlas: CRP', 'LabAtlas: CRP')
    ],
    references: [
      'Graus F, et al. A clinical approach to diagnosis of autoimmune encephalitis. Lancet Neurology.',
      'Pollak TA, et al. Autoimmune psychosis: an international consensus on an approach to the diagnosis and management. Lancet Psychiatry.'
    ]
  }),

  // 25. Migraine
  buildTopic({
    id: 'migraine',
    definitionTr:
      'Tekrarlayan orta-şiddetli baş ağrısı atakları, otonom/duygusal prodrom ve aura ile seyreden primer nörovasküler baş ağrısı bozukluğudur; depresyon, panik bozukluk ve ortak profilaktik psikotroplarla sık kesişir.',
    definitionEn:
      'Recurrent neurovascular headache disorder frequently comorbid with depression, panic disorder, and bipolar disorder, involving shared preventive psychotropics and the debated triptan-SSRI/SNRI interaction.',
    evidenceSummaryTr:
      'Migren ile majör depresyon ve panik bozukluk arasında güçlü çift yönlü komorbidite vardır; amitriptilin ve venlafaksin migren profilaksisinde kanıtlıdır. Triptan + SSRI/SNRI birlikteliğinde FDA 2006 uyarısına karşın geniş gözlemsel kayıtlar gerçek serotonin sendromu insidansının son derece düşük olduğunu göstermektedir (ancak klinik dikkat korunur).',
    evidenceSummaryEn:
      'Strong bidirectional comorbidity links migraine with depression and panic; amitriptyline and venlafaxine have established preventive efficacy. Despite historical FDA warnings, large cohort studies show the true risk of serotonin syndrome from triptan + SSRI/SNRI co-prescribing is very low (though clinical vigilance remains warranted).',
    evidenceLimitationsTr:
      'Topiramat ve valproat migren profilaksisinde etkili olsa da depresyonu tetikleme (topiramat) veya teratojenite (valproat) nedeniyle psikiyatrik seçimi kısıtlar.',
    evidenceLimitationsEn:
      'While topiramate and valproate prevent migraine, topiramate can worsen depression/cognition and valproate carries severe teratogenicity.',
    pathophysiologyTr:
      'Trigemino-vasküler sistem aktivasyonu, CGRP salınımı ve beyin sapı serotonerjik/noradrenerjik ağlarındaki ortak disfonksiyon migren ve duygudurum komorbiditesini açıklar.',
    pathophysiologyEn:
      'Shared brainstem serotonergic/noradrenergic circuitry, cortical spreading depression, and CGRP-mediated trigeminovascular sensitization underlie migraine-mood overlap.',
    psychiatricPresentationTr:
      'Atak öncesi prodromda irritabilite, yorgunluk, esneme ve depresif his; kronik migrende komorbid depresyon, yaygın anksiyete, ağrı katastrofizasyonu ve ilaç aşırı kullanım baş ağrısı.',
    psychiatricPresentationEn:
      'Prodromal irritability and affective shifts before headache, comorbid MDD/GAD, headache-related avoidance, and medication-overuse headache.',
    organicDifferentialsTr: [
      'Subaraknoid kanama / anevrizma ("hayatımın en şiddetli ani baş ağrısı")',
      'İntrakranial kitle, idiyopatik intrakranial hipertansiyon (psödotümör serebri) veya dev hücreli arterit (>50 yaş)',
      'SSRI kesilme sendromu veya lityum/MAOI baş ağrısı'
    ],
    organicDifferentialsEn: [
      'Thunderclap headache / subarachnoid hemorrhage',
      'Mass lesion, idiopathic intracranial hypertension, or giant cell arteritis (>50y)',
      'Antidepressant discontinuation syndrome or hypertensive crisis'
    ],
    redFlagsTr: [
      'SNOOP kırmızı bayrakları: Ani patlayıcı ("thunderclap") başlangıç, ateş/ense sertliği, >50 yaşta yeni baş ağrısı, papilödem, fokal nörolojik defisit veya gebelik/kanser öyküsü'
    ],
    redFlagsEn: [
      'SNOOP red flags: thunderclap onset, fever/meningismus, onset >50y, papilledema, focal neurological signs, or immunosuppression/cancer'
    ],
    recommendedWorkupTr: [
      'Baş ağrısı günlüğü, tetikleyici analizi ve analjezik/triptan aşırı kullanım (ayda ≥10–15 gün) sorgusu',
      'Kırmızı bayrak yoksa rutin MR gerekmez; SNOOP bulgusu varsa acil nöroloji ve görüntüleme',
      'Yaş >50 ve şakak ağrısı/çene kladikasyosunda CRP + ESR'
    ],
    recommendedWorkupEn: [
      'Headache frequency diary and analgesic overuse screen (≥10–15 days/month)',
      'Neuroimaging only when SNOOP red flags are present; check ESR/CRP if >50y with temporal pain'
    ],
    psychopharmacologyConsiderationsTr:
      'Depresyon + migren birlikteliğinde venlafaksin (75–150 mg) veya duloksetin veya düşük doz amitriptilin (10–50 mg gece; depresyon için yeterli antidepresan doz değilse ayrı strateji gerekir) tek ajanla ikili yarar sağlayabilir. Triptan + SSRI/SNRI kullanan hastalara nadir serotonin toksisitesi belirtileri (klonus, ateş, ajitasyon) anlatılır ancak klinik fayda varsa rutin olarak kesilmesi gerekmez; bununla birlikte tramadol, linezolid veya MAOİ eklenmesinden kaçınılmalıdır. CGRP monoklonal antikorları/gepantlar psikotrop CYP etkileşimi açısından çok temizdir.',
    psychopharmacologyConsiderationsEn:
      'Venlafaxine, duloxetine, or low-dose amitriptyline can simultaneously treat mood/anxiety and migraine prophylaxis (note low-dose amitriptyline alone is subtherapeutic for MDD). Triptan + SSRI/SNRI co-use is generally acceptable with patient counseling on rare serotonin toxicity signs; strictly avoid stacking MAOIs or tramadol.',
    precautionsTr: [
      'Topiramat depresyon, intihar düşüncesi, bilişsel kelime bulma güçlüğü ve non-anyon açıklı metabolik asidoz yapabilir',
      'Propranolol veya flunarizin alanlarda yorgunluk/depresif his yakından izlenir',
      'Lityum bazen baş ağrısını iyileştirebilir (küme baş ağrısı) ancak toksisite de baş ağrısı yapar'
    ],
    precautionsEn: [
      'Screen for topiramate-associated cognitive slowing, depression, and metabolic acidosis',
      'Avoid valproate for migraine in patients of childbearing potential'
    ],
    monitoringTr:
      'Aylık baş ağrısı gün sayısı, triptan/analjezik kullanım sıklığı ve duygu durum/bilişsel yan etkiler.',
    monitoringEn:
      'Track monthly migraine days, acute rescue medication frequency, and affective/cognitive side effects.',
    referralTriggersTr: [
      'SNOOP kırmızı bayrakları, atipik uzamış aura veya CGRP tedavisi gerektiren kronik refrakter migren (nöroloji)'
    ],
    referralTriggersEn: [
      'Any SNOOP red flag, prolonged/atypical aura, or refractory chronic migraine needing CGRP therapy'
    ],
    specialPopulationsTr:
      'Auralı migreni olan kadınlarda östrojen içeren kombine oral kontraseptifler iskemik inme riskini artırdığından kadın doğum/nöroloji koordinasyonu gerekir.',
    specialPopulationsEn:
      'Migraine with aura is a contraindication to estrogen-containing contraceptives due to ischemic stroke risk.',
    clinicalPearlsTr: [
      'Hasta "migrenim var ama antidepresanım yüzünden triptan kullanamıyorum" diyorsa, modern kanıtlara (Orlova et al. JAMA Neurol) göre SSRI + triptan serotonin sendromu riskinin çok düşük olduğunu değerlendirip ağrı tedavisinden mahrum bırakmayın.',
      'Auralı migren görsel skotomları veya duyusal parestezileri bazen panik atakla karışabilir; 20–60 dakika içinde kademeli yayılım migren aurasının imzasıdır.'
    ],
    clinicalPearlsEn: [
      'Large cohort evidence indicates serotonin syndrome from SSRI/SNRI + triptan co-use is exceedingly rare; counsel patients on warning signs rather than reflexively withholding effective migraine rescue.',
      'Gradual march of visual fortification spectra or paresthesias over 20–60 minutes identifies migraine aura rather than panic.'
    ],
    connections: [
      buildLabAtlasLink('esr', 'sedimentasyon-esr', 'esr', 'LabAtlas: ESR', 'LabAtlas: ESR'),
      buildLabAtlasLink('bicarbonate', 'bikarbonat', 'bicarbonate', 'LabAtlas: Bikarbonat', 'LabAtlas: Bicarbonate'),
      buildDisorderLink('panic', 'Tanı: Panik Bozukluk', 'Disorder: Panic Disorder')
    ],
    references: [
      'American Headache Society (AHS) Consensus Statement on Migraine Preventive & Acute Treatments.',
      'Orlova Y, et al. Association of Coprescription of Triptan Antimigraine Drugs and Selective Serotonin Reuptake Inhibitor or Selective Norepinephrine Reuptake Inhibitor Antidepressants With Serotonin Syndrome. JAMA Neurology.'
    ]
  }),

  // 26. Iron Deficiency
  buildTopic({
    id: 'iron-deficiency',
    definitionTr:
      'Anemi gelişmeden önce dahi beyin ve kas dokusunda demir depolarının (ferritin) tükenmesiyle ortaya çıkan, yorgunluk, kognitif yavaşlama, pica, huzursuz bacak sendromu (HBS) ve antipsikotik akatizi yatkınlığı yaratan durumdur.',
    definitionEn:
      'Depletion of systemic and CNS iron stores (detectable via low ferritin even prior to frank anemia) driving fatigue, cognitive fog, pica, restless legs syndrome, and vulnerability to antipsychotic akathisia.',
    evidenceSummaryTr:
      'Demir eksikliğinin anemi olmadan da HBS’yi tetiklediği/kötüleştirdiği (oral/IV demir ile düzeldiği) ve düşük ferritinin yorgunluk, dikkat eksikliği ve nöroleptik akatizi riskini artırdığı kanıtlanmıştır.',
    evidenceSummaryEn:
      'Iron deficiency causally aggravates restless legs syndrome (improving with iron repletion) and contributes to fatigue and akathisia susceptibility even when hemoglobin remains normal.',
    evidenceLimitationsTr:
      'Ferritin bir akut faz reaktanıdır; enfeksiyon, karaciğer hasarı veya sistemik inflamasyonda demir eksikliği olmasına rağmen ferritin normal veya yüksek çıkabilir — TSAT ve CRP ile birlikte yorumlanmalıdır.',
    evidenceLimitationsEn:
      'Because ferritin is an acute-phase reactant, coexisting inflammation can mask true iron deficiency; pair with CRP and transferrin saturation.',
    pathophysiologyTr:
      'Demir, tirosin hidroksilaz (dopamin sentezi), triptofan hidroksilaz (serotonin sentezi), miyelin oluşumu ve mitokondriyal elektron taşıma zinciri için zorunlu kofaktördür.',
    pathophysiologyEn:
      'Iron is an essential cofactor for tyrosine hydroxylase (dopamine synthesis), tryptophan hydroxylase, myelination, and mitochondrial respiration.',
    psychiatricPresentationTr:
      'Açıklanamayan yorgunluk, apati, egzersiz intoleransı, odaklanma güçlüğü, pica (buz/toprak yeme), gece bacaklarda huzursuzluk ve antipsikotiklere şiddetli akatizi yanıtı.',
    psychiatricPresentationEn:
      'Persistent fatigue, poor concentration, pagophagia/pica, RLS symptoms, and heightened propensity for antipsychotic-induced akathisia.',
    organicDifferentialsTr: [
      'Okült gastrointestinal kanama (özellikle SSRI + NSAİİ kullananlarda veya >50 yaş erkek/postmenopozal kadında)',
      'Çölyak hastalığı (demir + B12/folat malabsorpsiyonu)',
      'Menometroraji, hipotiroidizm ve kronik hastalık anemisi'
    ],
    organicDifferentialsEn: [
      'Occult GI blood loss (especially SSRI + NSAID users or adults >50y)',
      'Celiac disease or malabsorption',
      'Heavy menstrual bleeding and anemia of chronic inflammation'
    ],
    redFlagsTr: [
      'Erkek veya postmenopozal kadında yeni açıklanamayan demir eksikliği (GİS malignite/ülser dışlanması için endoskopi/kolonoskopi)',
      'Hemoglobin <7–8 g/dL, göğüs ağrısı veya ortostatik senkop'
    ],
    redFlagsEn: [
      'Unexplained iron deficiency in adult males or postmenopausal females (GI endoscopic evaluation)',
      'Severe anemia (Hb <7–8 g/dL) with angina or syncope'
    ],
    recommendedWorkupTr: [
      'CBC (Hb, MCV, RDW), Serum Ferritin, Serum Demir, TDBK / Transferrin Satürasyonu (TSAT) ve CRP',
      'Etiyolojiye göre dışkıda gizli kan, çölyak antikorları (tTG-IgA) ve jinekolojik/GİS değerlendirme'
    ],
    recommendedWorkupEn: [
      'CBC (Hb, MCV, RDW), serum ferritin, iron/TIBC (TSAT), and CRP',
      'Screen underlying cause (menstrual history, celiac serology, GI evaluation)'
    ],
    psychopharmacologyConsiderationsTr:
      'SSRI ve SNRI’ler trombosit agregasyonunu zayıflatarak okült GİS kanama ve demir kaybına katkıda bulunabilir. Akatizi gelişen hastada propranolol veya mirtazapin eklerken aynı anda ferritin <50–75 µg/L ise demir replasmanı yapmak akatizi kontrolünü kolaylaştırır. Oral demir bazı psikotrop/tiroid ilaçlarının (levotiroksin) emilimini azaltabileceğinden en az 2–4 saat arayla alınmalıdır.',
    psychopharmacologyConsiderationsEn:
      'Replete iron (aiming for ferritin >50–75 µg/L in RLS/akathisia) alongside standard management; review SSRI + NSAID GI bleeding contributions. Separate oral iron from levothyroxine by 4 hours.',
    precautionsTr: [
      'Demir takviyesi sadece eksiklik kanıtlandığında verilmelidir (hemokromatoz riski)',
      'Gün aşırı (alternate-day) oral demir dozlaması hepsidin artışını azaltarak emilimi artırır ve GİS yan etkilerini azaltır'
    ],
    precautionsEn: [
      'Never supplement iron empirically without biochemical confirmation (risk of iron overload)',
      'Alternate-day oral iron dosing improves fractional absorption and GI tolerability'
    ],
    monitoringTr:
      'Tedavinin 2–4. haftasında retikülosit/Hb, 8–12. haftasında ferritin ve TSAT kontrolü; altta yatan kanama odağı çözülene kadar takip.',
    monitoringEn:
      'Recheck Hb at 4 weeks and ferritin/TSAT at 8–12 weeks until stores are replete and underlying cause is resolved.',
    referralTriggersTr: [
      'GİS kanama şüphesi veya yaş/cinsiyete göre açıklanamayan demir eksikliği (gastroenteroloji)',
      'Oral demir intoleransı/malabsorpsiyonu (IV demir için dahiliye/hematoloji)'
    ],
    referralTriggersEn: [
      'Unexplained iron deficiency requiring GI endoscopy, or malabsorption requiring IV iron'
    ],
    specialPopulationsTr:
      'Adölesan kızlar, hamileler ve katı vegan/vejetaryen beslenen yeme bozukluğu hastaları yüksek risk grubundadır.',
    specialPopulationsEn:
      'Adolescent females, pregnant individuals, and restrictive eating-disorder patients carry highest deficiency rates.',
    clinicalPearlsTr: [
      'Hemoglobini tamamen normal (Hb 12,8 g/dL) olan ancak ferritini 11 µg/L çıkan bir hastada ağır yorgunluk ve huzursuz bacak tamamen demir eksikliğine bağlı olabilir.',
      'Aşırı buz çiğneme (pagofaji) neredeyse patognomonik demir eksikliği ipucudur.'
    ],
    clinicalPearlsEn: [
      'Low ferritin (<15–30 µg/L) causes disabling fatigue and RLS even when hemoglobin is completely normal.',
      'Pagophagia (compulsive ice chewing) is a classic clinical clue to iron depletion.'
    ],
    connections: [
      buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'LabAtlas: Ferritin', 'LabAtlas: Ferritin'),
      buildLabAtlasLink('hemoglobin', 'hemoglobin', 'hemoglobin', 'LabAtlas: Hemoglobin', 'LabAtlas: Hemoglobin'),
      buildLabAtlasLink('transferrin-saturation', 'transferrin-saturasyonu', 'transferrin-saturation', 'LabAtlas: TSAT', 'LabAtlas: TSAT')
    ],
    references: [
      'British Society of Gastroenterology Guidelines for the Management of Iron Deficiency Anaemia in Adults.',
      'International Restless Legs Syndrome Study Group (IRLSSG) Consensus Guidelines on Iron Replacement.'
    ]
  }),

  // 27. Vitamin B12 Deficiency
  buildTopic({
    id: 'vitamin-b12-deficiency',
    definitionTr:
      'Miyelin sentezi, DNA sentezi ve metionin-homosistein tek karbon döngüsü için vazgeçilmez olan kobalamin eksikliğidir; hematolojik bulgulardan (megaloblastik anemi) önce veya hiç anemi olmadan depresyon, demans, psikoz ve subakut kombine dejenerasyon yapabilir.',
    definitionEn:
      'Cobalamin deficiency disrupting myelin synthesis and one-carbon metabolism; uniquely capable of causing depression, dementia, mania/psychosis, and spinal cord neuropathy even without anemia or macrocytosis.',
    evidenceSummaryTr:
      'B12 eksikliğinin geri dönüşümlü bilişsel bozukluk, depresyon, psikoz ve periferik nöropatiye doğrudan neden olduğu ve uzun süreli metformin ile proton pompa inhibitörü (PPİ) veya azot protoksit ("laughing gas") maruziyetinin B12 düşürdüğü kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Cobalamin deficiency causally produces myeloneuropathy, cognitive impairment, mood syndromes, and psychosis; chronic metformin, PPI/H2RA use, vegan diets, pernicious anemia, and nitrous oxide inhalation are established causes.',
    evidenceLimitationsTr:
      'Serum total B12 düzeyi 200–350 pg/mL sınırında "gri bölgede" iken fonksiyonel eksiklik bulunabilir; bu durumda metilmalonik asit (MMA) ve homosistein düzeyleri hücresel eksikliği doğrular.',
    evidenceLimitationsEn:
      'Borderline serum B12 (200–350 pg/mL) can mask true cellular deficiency; methylmalonic acid (MMA) and homocysteine clarify indeterminate results.',
    pathophysiologyTr:
      'Metilmalonil-KoA mutaz ve metionin sentaz kofaktör eksikliği anormal yağ asidi birikimiyle demiyelinizasyona ve S-adenozilmetionin (SAMe) sentezinde azalmaya yol açar.',
    pathophysiologyEn:
      'Impaired methionine synthase and methylmalonyl-CoA mutase activity causes defective myelin maintenance, elevated MMA/homocysteine, and reduced CNS methylation.',
    psychiatricPresentationTr:
      'Depresyon, apati, sinirlilik, hızlı ilerleyen bellek/yürütücü işlev gerilemesi ("geri dönüşümlü demans"), paranoid/görsel halüsinasyonlu psikoz, mani, parestezi ve ataksi.',
    psychiatricPresentationEn:
      'Depressive symptoms, irritability, subacute cognitive decline, paranoid psychosis, el/foot paresthesias, and sensory ataxia.',
    organicDifferentialsTr: [
      'Folat eksikliği (hematolojik olarak özdeş megaloblastik anemi yapar ama spinal kord nöropatisi yapmaz!)',
      'Alzheimer/vasküler demans ve hipotiroidizm',
      'Bakır eksikliği veya nörosifiliz'
    ],
    organicDifferentialsEn: [
      'Folate deficiency (produces identical anemia without spinal demyelination)',
      'Neurodegenerative dementia and hypothyroidism',
      'Copper deficiency or neurosyphilis'
    ],
    redFlagsTr: [
      'Yürüme ataksisi, pozisyon/vibrasyon duyusu kaybı, eldiven-çorap parestezisi veya sfinkter disfonksiyonu (subakut kombine dejenerasyon — acil parenteral B12 gerektirir; geç kalınırsa nörolojik hasar kalıcı olabilir!)'
    ],
    redFlagsEn: [
      'Gait ataxia, impaired proprioception/vibration, paresthesias, or weakness (subacute combined degeneration — treat urgently to prevent irreversible cord injury)'
    ],
    recommendedWorkupTr: [
      'Serum Vitamin B12, Folat, CBC (MCV, RDW) ve periferik yayma (hipersegmente nötrofil)',
      'Gri bölge B12 (200–350 pg/mL) durumunda Metilmalonik Asit (MMA) ve Homosistein',
      'Etiyoloji için anti-intrinsik faktör / anti-parietal hücre antikorları ve ilaç sorgusu (metformin, PPİ)'
    ],
    recommendedWorkupEn: [
      'Serum B12, folate, and CBC (MCV); note neuropsychiatric symptoms frequently occur with normal MCV',
      'Methylmalonic acid (MMA) and homocysteine if serum B12 is borderline',
      'Anti-intrinsic factor antibodies and medication review (metformin, PPIs, nitrous oxide)'
    ],
    psychopharmacologyConsiderationsTr:
      'B12 eksikliği düzeltilmeden yalnızca folik asit verilmesi anemiyi maskeleyip nörolojik/psikiyatrik hasarı hızlandırabilir! Nörolojik veya ağır psikiyatrik bulgusu olanlarda başlangıçta IM siyanokobalamin/hidroksokobalamin yüklemesi tercih edilir; pernisiyöz anemide ömür boyu idame gerekir. Metformin kullanan diyabetik/antipsikotik hastalarda B12 düzenli taranmalıdır.',
    psychopharmacologyConsiderationsEn:
      'NEVER give isolated folic acid before ruling out B12 deficiency (masks anemia while spinal degeneration progresses). Use parenteral B12 initially for neurological or severe neuropsychiatric deficits; monitor B12 periodically in metformin-treated antipsychotic patients.',
    precautionsTr: [
      'Nöropsikiyatrik B12 eksikliğinde MCV’nin normal çıkması eksiklik ihtimalini asla dışlamaz',
      'Ağır megaloblastik aneminin ilk günlerinde B12 replasmanı başlatılırken hücre içine potasyum girişi nedeniyle hipokalemi gelişebilir'
    ],
    precautionsEn: [
      'Up to 25–30% of neuropsychiatric B12 deficiency cases lack anemia or macrocytosis',
      'Monitor potassium when initiating B12 therapy in severe megaloblastic anemia'
    ],
    monitoringTr:
      'Nöropsikiyatrik iyileşme yanıtı 4–12 haftada değerlendirilir; metformin/PPİ kullanıcıları veya veganlarda yıllık B12 kontrolü.',
    monitoringEn:
      'Reassess neurocognitive symptoms at 4–12 weeks; screen metformin/PPI users and vegans annually.',
    referralTriggersTr: [
      'Miyelopati/ataksi bulguları (acil nöroloji / hematoloji)',
      'Malabsorpsiyon veya pernisiyöz anemi şüphesi'
    ],
    referralTriggersEn: [
      'Myelopathy, ataxia, or severe sensory loss (urgent neurology)',
      'Suspected pernicious anemia or GI malabsorption'
    ],
    specialPopulationsTr:
      'Yaşlılarda atrofik gastrit ve PPİ kullanımı nedeniyle gıda-bağlı B12 malabsorpsiyonu çok yaygındır; gençlerde ise eğlence amaçlı N2O (azot protoksit) kullanımı ani paralizi ve psikoz yapabilir.',
    specialPopulationsEn:
      'Older adults commonly have food-cobalamin malabsorption; recreational nitrous oxide in young adults causes acute functional B12 inactivation and myeloneuropathy.',
    clinicalPearlsTr: [
      'Bir hastada "MCV normal, anemi yok" diyerek B12 düzeyini istememek sık yapılan hatadır; psikiyatrik B12 eksikliklerinin önemli kısmı normositik seyreder.',
      'Olanzapin/klozapin kilo artışını azaltmak için metformin başlanan hastalarda yıllık B12 ölçümünü unutmayın.'
    ],
    clinicalPearlsEn: [
      'Normal hemoglobin and normal MCV do NOT exclude neuropsychiatric vitamin B12 deficiency.',
      'Remember annual B12 monitoring for psychiatric patients started on metformin to counter antipsychotic weight gain.'
    ],
    connections: [
      buildLabAtlasLink('vitamin-b12', 'b12-vitamini', 'vitamin-b12', 'LabAtlas: Vitamin B12', 'LabAtlas: Vitamin B12'),
      buildLabAtlasLink('folate', 'folat', 'folate', 'LabAtlas: Folat', 'LabAtlas: Folate'),
      buildLabAtlasLink('mcv', 'mcv', 'mcv', 'LabAtlas: MCV', 'LabAtlas: MCV')
    ],
    references: [
      'NICE Guideline NG239: Vitamin B12 Deficiency in Over 16s: Diagnosis and Management.',
      'Stabler SP. Clinical practice. Vitamin B12 deficiency. N Engl J Med.'
    ]
  }),

  // 28. Folate Deficiency
  buildTopic({
    id: 'folate-deficiency',
    definitionTr:
      'DNA sentezi ve tek karbon metilasyon yolakları için gerekli B9 vitamini eksikliğidir; alkol kullanım bozukluğu, yetersiz beslenme, malabsorpsiyon ve antiepileptik ilaç maruziyetinde sık görülür.',
    definitionEn:
      'Deficiency of vitamin B9 impairing DNA synthesis and CNS methylation, frequently driven by alcohol use disorder, malnutrition, malabsorption, and enzyme-inducing/teratogenic anticonvulsants.',
    evidenceSummaryTr:
      'Folat eksikliğinin depresyon hastalarında daha sık görüldüğü ve antidepresan yanıtını azaltabildiği gözlemlenmiştir; üreme çağındaki kadınlarda gebelik öncesi folik asit takviyesinin nöral tüp defektlerini önlediği kesin olarak kanıtlanmıştır. L-metilfolat güçlendirmesinin (15 mg) SSRI’ya kısmi yanıtlı depresyonda bazı RKÇ’lerde yarar gösterdiği bildirilse de genel kanıt düzeyi seçilmiş olgularla sınırlıdır.',
    evidenceSummaryEn:
      'Folate deficiency is associated with poorer antidepressant response, and periconceptional folic acid decisively prevents neural tube defects. Adjunctive high-dose L-methylfolate shows benefit in selected SSRI-partial responders, though routine universal use across unselected patients lacks definitive superiority.',
    evidenceLimitationsTr:
      'Serum folat son birkaç öğünden hızla etkilenir; uzun dönem doku depoları için eritrosit (RBC) folatı daha yansıtıcıdır. B12 dışlanmadan yüksek doz folat verilmesi tehlikelidir.',
    evidenceLimitationsEn:
      'Serum folate reflects recent intake within days; never prescribe high-dose folic acid before excluding vitamin B12 deficiency.',
    pathophysiologyTr:
      'Tetrahidrofolat eksikliği pürin/timidin sentezini bozar ve SAMe üretimini azaltarak monoamin (serotonin, dopamin, noradrenalin) sentezini ve nöral tüp kapanmasını etkiler.',
    pathophysiologyEn:
      'Depleted tetrahydrofolate impairs nucleotide synthesis and reduces S-adenosylmethionine (SAMe) availability for monoamine synthesis and neural tube closure.',
    psychiatricPresentationTr:
      'Depresif duygudurum, yorgunluk, irritabilite, kognitif yavaşlama ve antidepresana yetersiz yanıt; genellikle alkolizm veya anoreksiya zemininde.',
    psychiatricPresentationEn:
      'Depressive symptoms, fatigue, apathy, irritability, and blunted antidepressant response, particularly alongside alcohol use or poor nutrition.',
    organicDifferentialsTr: [
      'Vitamin B12 eksikliği (mutlaka eşzamanlı ölçülmeli)',
      'Çölyak hastalığı / inflamatuvar barsak hastalığı',
      'Alkol kaynaklı kemik iliği supresyonu ve hipotiroidizm'
    ],
    organicDifferentialsEn: [
      'Vitamin B12 deficiency (must always be measured concurrently)',
      'Celiac disease or chronic malabsorption',
      'Alcohol-induced marrow toxicity'
    ],
    redFlagsTr: [
      'Doğurganlık çağındaki bir hastada valproat veya karbamazepin kullanımıyla birlikte yetersiz folat alımı/gebelik planı (yüksek teratojenik risk!)',
      'Nörolojik bulgu varsa B12 eksikliğinin atlanması'
    ],
    redFlagsEn: [
      'Pregnancy exposure to valproate or carbamazepine with inadequate folate status',
      'Any neuropathic/ataxic signs (must treat B12 first)'
    ],
    recommendedWorkupTr: [
      'Serum Folat + eşzamanlı Serum Vitamin B12 + CBC (MCV)',
      'Gerekirse homosistein (hem B12 hem folatta artar; MMA sadece B12 eksikliğinde artar)',
      'Alkol kullanım taraması ve malabsorpsiyon bulgusunda çölyak serolojisi'
    ],
    recommendedWorkupEn: [
      'Serum folate paired always with serum vitamin B12 and CBC',
      'Homocysteine (elevated in both) vs MMA (elevated only in B12 deficiency)',
      'Alcohol use screening and celiac workup if malabsorption suspected'
    ],
    psychopharmacologyConsiderationsTr:
      'Valproat, karbamazepin, fenitoin ve lamotrijin folat metabolizmasını etkiler; üreme çağındaki kadınlarda gebelik önlemi + en az 0,4–0,8 mg/gün (yüksek riskli antiepileptik öyküsünde kadın doğumla 4–5 mg/gün) folik asit tartışılır. Lamotrijin kullananlarda yüksek doz folik asidin lamotrijin yanıtı üzerine olası etkileşimi klinik izlemle dengelenir. Metotreksat kullanan romatoloji hastalarında folinik asit/folik asit protokolü hekimle koordine edilir.',
    psychopharmacologyConsiderationsEn:
      'Ensure B12 sufficiency before repleting oral folic acid (typically 1–5 mg/day when deficient). In reproductive-aged individuals on mood-stabilizing anticonvulsants, coordinate contraception and preconception folate planning; monitor mood closely if combining high-dose folate with lamotrigine.',
    precautionsTr: [
      'Rutin MTHFR gen polimorfizmi testi güncel APA/kılavuzlar tarafından tedavi seçimi için önerilmemektedir',
      'Yüksek doz folik asit B12 eksikliğinin hematolojik uyarısını gizleyip spinal kord hasarını hızlandırabilir'
    ],
    precautionsEn: [
      'Routine MTHFR genetic testing is not recommended by clinical guidelines to guide antidepressant choice',
      'Always rule out B12 deficiency before initiating folic acid'
    ],
    monitoringTr:
      'Beslenme/alkol rehabilitasyonu veya replasman sonrası 4–8. haftada CBC ve semptom değerlendirmesi.',
    monitoringEn:
      'Reassess CBC and nutritional recovery at 4–8 weeks after starting replacement.',
    referralTriggersTr: [
      'Gebelik planlayan antiepileptik/duygudurum düzenleyici hastaları (perinatoloji + psikiyatri ortak planı)',
      'Açıklanamayan malabsorpsiyon (gastroenteroloji)'
    ],
    referralTriggersEn: [
      'Preconception planning on anticonvulsants/mood stabilizers',
      'Suspected celiac disease or chronic malabsorption'
    ],
    specialPopulationsTr:
      'Alkol kullanım bozukluğunda folat, B12, tiamin (B1) ve magnezyum eksiklikleri tipik olarak bir arada bulunur.',
    specialPopulationsEn:
      'Alcohol use disorder frequently co-presents with combined folate, thiamine, B12, and magnesium depletion.',
    clinicalPearlsTr: [
      'Folat eksikliğinde kanıta dayalı yaklaşım: B12’yi mutlaka ölç, eksikliği yerine koy; ancak tüm depresyon hastalarına rutin MTHFR gen testi isteme.',
      'Kan alma öncesinde hastanın yakın zamanda vitamin takviyesi alması serum folatı geçici olarak normalleştirebilir.'
    ],
    clinicalPearlsEn: [
      'Never test or supplement folate in isolation without concurrent vitamin B12 testing.',
      'Avoid unvalidated routine MTHFR genotyping in psychiatric prescribing decisions.'
    ],
    connections: [
      buildLabAtlasLink('folate', 'folat', 'folate', 'LabAtlas: Folat', 'LabAtlas: Folate'),
      buildLabAtlasLink('vitamin-b12', 'b12-vitamini', 'vitamin-b12', 'LabAtlas: Vitamin B12', 'LabAtlas: Vitamin B12'),
      buildExistingCalcLink('alcohol', 'Mevcut Araç: Alkol & Tiamin Protokolü', 'Existing Tool: Alcohol & Thiamine Protocol')
    ],
    references: [
      'British Society for Haematology Guidelines for the Diagnosis and Treatment of Cobalamin and Folate Disorders.',
      'APA Practice Guidelines & Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 29. Vitamin D Deficiency
  buildTopic({
    id: 'vitamin-d-deficiency',
    definitionTr:
      'Kemik mineralizasyonu ve kalsiyum-fosfat dengesi için temel olan 25-hidroksi D vitamini [25(OH)D] düzeyinin düşüklüğüdür; psikiyatride antikonvülzan osteopenisi ve hiperprolaktinemi kemik kaybında net klinik öneme, duygudurum bozukluklarında ise sınırlı kanıt sınırlarına sahiptir.',
    definitionEn:
      'Insufficient 25-hydroxy vitamin D [25(OH)D] impairing calcium homeostasis and skeletal integrity; carries established bone-protection relevance with anticonvulsants/hyperprolactinemia alongside mixed observational mood evidence.',
    evidenceSummaryTr:
      'D vitamini eksikliğinin osteomalazi/osteopeni ve sekonder hiperparatiroidizme yol açtığı (özellikle karbamazepin, fenitoin, valproat ve hiperprolaktinemili hastalarda) kesin olarak kanıtlanmıştır. Buna karşın gözlemsel çalışmalarda depresyonla düşük 25(OH)D sık ilişkilendirilse de büyük randomize kontrollü çalışmalar (örn. VITAL-DEP) genel popülasyonda D vitamini takviyesinin depresyonu önlemede veya tek başına tedavi etmede tutarlı üstünlük sağlamadığını göstermiştir.',
    evidenceSummaryEn:
      '25(OH)D deficiency causally impairs bone mineral density (critical in enzyme-inducing AEDs, valproate, and antipsychotic hyperprolactinemia). Conversely, while low 25(OH)D correlates observationally with depression, large RCTs (e.g., VITAL-DEP) demonstrate that routine vitamin D supplementation does NOT prevent or standalone-treat major depression.',
    evidenceLimitationsTr:
      'Obezite ve sistemik inflamasyon 25(OH)D’yi sekestre/düşük gösterebilir (ters nedensellik); ayrıca depresif hastaların güneş ışığından az yararlanması düşük düzeyin nedeni değil sonucu olabilir.',
    evidenceLimitationsEn:
      'Reverse causality (low outdoor sunlight exposure in depression, obesity sequestration) confounds observational associations between low 25(OH)D and mood.',
    pathophysiologyTr:
      '25(OH)D düşüklüğü intestinal kalsiyum emilimini azaltır ve PTH’ı artırarak kemik rezorpsiyonunu hızlandırır; CYP3A4 indükleyicileri (karbamazepin, fenitoin) D vitamini katabolizmasını hızlandırır.',
    pathophysiologyEn:
      'Deficiency reduces intestinal calcium absorption and stimulates PTH-driven bone resorption; CYP inducers (carbamazepine, phenytoin) accelerate 25(OH)D inactivation.',
    psychiatricPresentationTr:
      'Çoğunlukla asemptomatiktir; ağır eksiklikte yaygın kas-kemik ağrıları, proksimal güçsüzlük ve eşlik eden yorgunluk yakınmaları somatizasyonla karışabilir.',
    psychiatricPresentationEn:
      'Mostly asymptomatic; severe osteomalacia causes diffuse musculoskeletal pain, fatigue, and proximal weakness that may be mistaken for somatic symptom disorder.',
    organicDifferentialsTr: [
      'Fibromiyalji / kronik yaygın ağrı',
      'Primer veya lityum ilişkili hiperparatiroidizm',
      'Hipotiroidizm ve demir/B12 eksikliği'
    ],
    organicDifferentialsEn: [
      'Fibromyalgia or nociplastic pain',
      'Primary or lithium-induced hyperparathyroidism',
      'Hypothyroidism and iron/B12 deficiency'
    ],
    redFlagsTr: [
      'Şiddetli hipokalsemi bulguları (tetani, parestezi, QTc uzaması) veya frajilite kırığı',
      'Hiperkalsemi/nefrolitiazis gelişmişken yüksek doz D vitamini alınmaya devam edilmesi (toksisite!)'
    ],
    redFlagsEn: [
      'Hypocalcemic tetany, QTc prolongation, or fragility fractures',
      'Hypercalcemia from excessive unmonitored vitamin D dosing'
    ],
    recommendedWorkupTr: [
      'Serum 25(OH)D (1,25(OH)2D rutin taramada istenmez!)',
      'Kalsiyum, fosfat, ALP, albümin ve gerekirse PTH (sekonder hiperparatiroidizm veya lityum ayrımı)',
      'Uzun süreli karbamazepin/valproat/hiperprolaktinemide kemik risk değerlendirmesi'
    ],
    recommendedWorkupEn: [
      'Serum 25(OH)D (do not order 1,25-dihydroxyvitamin D routinely)',
      'Serum calcium, phosphate, ALP, albumin, and PTH if indicated',
      'Bone density (DEXA) consideration in chronic AED therapy or prolonged hyperprolactinemia'
    ],
    psychopharmacologyConsiderationsTr:
      'Enzim indükleyici AED kullananlar (karbamazepin, okskarbazepin, fenitoin, fenobarbital), anoreksiya nervoza ve antipsikotik hiperprolaktinemi hastalarında eksiklik saptandığında kemik sağlığı için kolekalsiferol (D3) replasmanı yapılmalıdır. Ancak D vitamini asla antidepresan veya antipsikotik tedavinin yerine konulmamalıdır.',
    psychopharmacologyConsiderationsEn:
      'Replete proven deficiency with cholecalciferol (vitamin D3) to protect skeletal health in patients on carbamazepine, phenytoin, valproate, eating disorders, or hyperprolactinemia; do NOT position vitamin D as an evidence-based primary antidepressant.',
    precautionsTr: [
      'Lityuma bağlı hiperkalsemi gelişmiş hastada kalsiyum normalse bile D vitamini/kalsiyum takviyesi hiperkalsemiyi tetikleyebilir — önce Ca2+ ve PTH’ı kontrol edin',
      'Sarkoidoz/granülomatöz hastalıklarda ekstra dikkat gerekir'
    ],
    precautionsEn: [
      'Check serum calcium and PTH before high-dose vitamin D in lithium-treated patients to avoid unmasking hypercalcemia',
      'Avoid megadose bolus regimens (which increase fall risk in older adults)'
    ],
    monitoringTr:
      'Eksiklik tedavisi başlangıcından 3–4 ay sonra kontrol 25(OH)D ve kalsiyum.',
    monitoringEn:
      'Recheck 25(OH)D and calcium 3–4 months after initiating repletion.',
    referralTriggersTr: [
      'Frajilite kırığı, dirençli osteomalazi veya hiperkalsemi eşlikçiliği (endokrinoloji)'
    ],
    referralTriggersEn: [
      'Fragility fractures, persistent osteomalacia, or concurrent hypercalcemia (endocrinology)'
    ],
    specialPopulationsTr:
      'Kapalı servis hastaları, yaşlılar ve koyu tenli bireyler güneş ışığı maruziyeti azlığı nedeniyle yüksek eksiklik prevalansı gösterir.',
    specialPopulationsEn:
      'Inpatient psychiatric cohorts, institutionalized older adults, and sun-deprived populations show high deficiency rates.',
    clinicalPearlsTr: [
      'D vitamini eksikliği psikiyatri hastalarında çok sıktır; saptandığında kemik sağlığı için yerine koyun ama "depresyonu tek başına D vitamini ile tedavi edeceği" beklentisi yaratmayın.',
      'Rutin taramada 1,25(OH)2D değil 25(OH)D istenir.'
    ],
    clinicalPearlsEn: [
      'Treat vitamin D deficiency for bone and neuromuscular health, while clearly framing that large RCTs (VITAL-DEP) do not support it as a standalone antidepressant.',
      'Carbamazepine accelerates vitamin D catabolism and raises long-term osteopenia risk.'
    ],
    connections: [
      buildLabAtlasLink('vitamin-d', 'd-vitamini-25-oh', '25-oh-vitamin-d', 'LabAtlas: 25(OH) D Vitamini', 'LabAtlas: 25(OH) Vitamin D'),
      buildLabAtlasLink('calcium', 'kalsiyum', 'calcium', 'LabAtlas: Kalsiyum', 'LabAtlas: Calcium')
    ],
    references: [
      'Endocrine Society Clinical Practice Guideline (2024): Vitamin D for the Prevention of Disease.',
      'Okereke OI, et al. Effect of Long-term Vitamin D3 Supplementation vs Placebo on Risk of Depression (VITAL-DEP). JAMA.'
    ]
  }),

  // 30. Hyponatremia
  buildTopic({
    id: 'hyponatremia',
    definitionTr:
      'Serum sodyum konsantrasyonunun <135 mmol/L (belirgin <130, ağır <120 mmol/L) olmasıdır; psikiyatride en sık SSRI/SNRI, karbamazepin/okskarbazepin kaynaklı SIADH ve psikojenik polidipsi (su zehirlenmesi) nedeniyle görülür.',
    definitionEn:
      'Serum sodium <135 mmol/L (<120 severe), encountered frequently in psychiatry via psychotropic-induced SIADH (SSRIs, SNRIs, carbamazepine, oxcarbazepine, mirtazapine) and psychogenic polydipsia.',
    evidenceSummaryTr:
      'SSRI’lar (sitalopram, essitalopram, fluoksetin, sertralin, paroksetin), venlafaksin/duloksetin, karbamazepin ve özellikle okskarbazepinin uygunsuz ADH salınımına (SIADH) neden olduğu ve özellikle yaşlı kadınlarda + tiazid diüretiği alanlarda akut hiponatremi riskini artırdığı kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'SSRIs, SNRIs, carbamazepine, and especially oxcarbazepine causally precipitate SIADH — markedly amplified in older females and thiazide diuretic users — while primary polydipsia causes acute dilutional hyponatremia.',
    evidenceLimitationsTr:
      'Hiperglisemi (psödohiponatremi değil translokasyonel hiponatremi) düzeltilmemiş sodyumu düşük gösterir; Katz/Hillier formülüyle düzeltilmiş sodyum ve serum ozmolalitesi hesaplanmalıdır.',
    evidenceLimitationsEn:
      'Severe hyperglycemia shifts water extracellularly and lowers measured sodium without true hypotonicity; always compute glucose-corrected sodium and serum osmolality.',
    pathophysiologyTr:
      'SIADH’ta ADH (vazopressin) artışı böbrek toplayıcı kanallarında serbest su tutulumunu artırarak hipotonik övolemik hiponatremi yapar. Serum sodyumunun hızlı düşüşü beyin ödemine yol açarken, kronik hiponatreminin hızlı düzeltilmesi ise ozmotik demiyelinizasyon sendromu (ODS) oluşturur.',
    pathophysiologyEn:
      'Inappropriate vasopressin secretion impairs free-water excretion leading to euvolemic hypotonicity; acute drops drive cerebral edema, whereas overly rapid correction of chronic hyponatremia risks osmotic demyelination syndrome (ODS).',
    psychiatricPresentationTr:
      'Hafif-orta olgularda bulantı, baş ağrısı, dengesizlik/düşme, letarji ve dikkat dağınıklığı ("depresyon kötüleşti" sanılır); ağır veya akut düşüşte ajitasyon, psikoz alevlenmesi, deliryum, nöbet ve koma.',
    psychiatricPresentationEn:
      'Nausea, headache, gait instability/falls, lethargy, and worsening confusion (often misattributed to psychiatric relapse), progressing in severe/acute drops to seizures and coma.',
    organicDifferentialsTr: [
      'Hiperglisemiye ikincil translokasyonel hiponatremi',
      'Tiazid diüretikleri, kalp yetmezliği, siroz, hipotiroidizm ve adrenal yetmezlik (Addison)',
      'Bira potomanyası ("beer potomania" — alkolizm + düşük solüt alımı)'
    ],
    organicDifferentialsEn: [
      'Hyperglycemia-induced translocational hyponatremia',
      'Thiazides, heart failure, cirrhosis, hypothyroidism, and adrenal insufficiency',
      'Beer potomania / low-solute intake'
    ],
    redFlagsTr: [
      'Nöbet, şiddetli kusma, stupor/koma veya Na+ <120 mmol/L (ACİL hipertonik %3 NaCl değerlendirmesi — yoğun bakım)',
      'Kronik hiponatreminin 24 saatte >8–10 mmol/L hızlı düzeltilmesi (ODS riski)'
    ],
    redFlagsEn: [
      'Seizures, severe obtundation, or Na+ <120 mmol/L (urgent hypertonic 3% saline per guidelines)',
      'Correction exceeding 8–10 mmol/L per 24 hours in chronic hyponatremia (ODS risk)'
    ],
    recommendedWorkupTr: [
      'Serum Na+, K+, Glukoz, Üre/BUN, Kreatinin, Serum Ozmolalitesi ve Düzeltilmiş Na+ (MedCalc)',
      'Eşzamanlı İdrar Ozmolalitesi ve İdrar Sodyumu (SIADH’ta tipik olarak idrar osm >100 mOsm/kg ve idrar Na+ >30 mmol/L)',
      'TSH ve sabah serum kortizolü (SIADH tanısı öncesi tiroid/adrenal dışlanması zorunlu)'
    ],
    recommendedWorkupEn: [
      'Serum Na+, K+, glucose, BUN, SCr, measured serum osmolality, and corrected sodium',
      'Paired urine osmolality and urine sodium (SIADH: urine osm >100, urine Na+ >30 mmol/L)',
      'TSH and morning cortisol to exclude endocrine mimics before diagnosing SIADH'
    ],
    psychopharmacologyConsiderationsTr:
      'SSRI/SNRI kaynaklı SIADH geliştiğinde sorumlu ajan kesilir ve sıvı kısıtlaması (tıbbi ekiple) planlanır. Aynı gruptaki başka bir SSRI’ya geçmek nüks riski taşır; depresyonda bupropion (nöbet kontrendikasyonu yoksa — daha düşük SIADH riski) veya dikkatle agomelatin/mirtazapin (nadir olgularda mirtazapin de bildirilmiştir, izlenmelidir) değerlendirilir. Karbamazepin/okskarbazepin SIADH’ında valproat, lamotrijin veya lityum alternatif olabilir. Psikojenik polidipside klozapinin polidipsiyi azaltabildiği bildirilmiştir.',
    psychopharmacologyConsiderationsEn:
      'Discontinue the offending SSRI/SNRI or oxcarbazepine/carbamazepine upon SIADH confirmation; switching within SSRIs carries significant recurrence risk — consider lower-SIADH-risk alternatives (bupropion if no seizure risk, or closely monitored non-SSRI options). Clozapine may reduce refractory psychogenic polydipsia.',
    precautionsTr: [
      '65 yaş üstü kadınlar + tiazid diüretiği alanlarda SSRI başlangıcının ilk 2–4 haftası en yüksek SIADH penceresidir',
      'Kronik hiponatremi (>48 saat) günde maksimum 6–8 mmol/L’yi aşmayacak hızda düzeltilmelidir'
    ],
    precautionsEn: [
      'Highest risk of SSRI-SIADH occurs within the first 2–4 weeks in older females and thiazide users',
      'Limit sodium correction to ≤8 mmol/L in 24h (4–6 mmol/L in high-ODS-risk alcohol/malnourished patients)'
    ],
    monitoringTr:
      'Yüksek riskli hastalarda SSRI/SNRI/okskarbazepin başlangıcından 2–4 hafta sonra serum Na+; polidipsi hastalarında sabah-akşam ağırlık takibi.',
    monitoringEn:
      'Check serum sodium 2–4 weeks after initiating SSRIs/SNRIs/oxcarbazepine in older or diuretic-treated patients; track diurnal weights in polydipsia.',
    referralTriggersTr: [
      'Na+ <125 mmol/L, semptomatik nörolojik hiponatremi veya hızlı ozmolal kayma (acil dahiliye/yoğun bakım)'
    ],
    referralTriggersEn: [
      'Na+ <125 mmol/L, acute symptomatic hyponatremia, or seizures (urgent inpatient medical management)'
    ],
    specialPopulationsTr:
      'Alkolizm ve malnütrisyon hastalarında "osmotic demyelination syndrome" (ODS) eşiği çok daha düşüktür; düzeltme limiti günde 4–6 mmol/L ile daha sıkı tutulur.',
    specialPopulationsEn:
      'Patients with alcohol use disorder or severe malnutrition carry extreme ODS vulnerability and require stricter correction ceilings.',
    clinicalPearlsTr: [
      'Okskarbazepin, karbamazepine kıyasla daha az CYP etkileşimi yapsa da hiponatremi (SIADH) riski karbamazepinden bile daha yüksektir!',
      'SSRI başladıktan 10 gün sonra düşme veya dalgınlık gelişen yaşlı hastada ilk bakılacak test serum sodyumudur.'
    ],
    clinicalPearlsEn: [
      'Oxcarbazepine carries an even higher incidence of hyponatremia than carbamazepine.',
      'A fall or mild confusion 1–3 weeks after starting an SSRI in an older adult warrants an immediate serum sodium check.'
    ],
    connections: [
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum', 'LabAtlas: Sodium'),
      buildMedCalcLink('serum-osmolality', 'serum-ozmolalitesi', 'calculated-serum-osmolality', 'MedCalc: Serum Ozmolalitesi', 'MedCalc: Serum Osmolality'),
      buildMedCalcLink('corrected-sodium', 'duzeltilmis-sodyum', 'corrected-sodium-hyperglycemia', 'MedCalc: Düzeltilmiş Na+', 'MedCalc: Corrected Na+')
    ],
    references: [
      'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 31. Calcium Disorders
  buildTopic({
    id: 'calcium-disorders',
    definitionTr:
      'Hiperkalsemi ve hipokalseminin nöropsikiyatrik, kardiyak ve paratiroid boyutlarıdır; psikiyatride özellikle uzun süreli lityum tedavisine ikincil hiperparatiroidizm/hiperkalsemi ve yeme bozukluğu/alkol kaynaklı hipokalsemi öne çıkar.',
    definitionEn:
      'Hypercalcemia and hypocalcemia syndromes impacting CNS excitability and QTc intervals; prominently represented in psychiatry by lithium-associated hyperparathyroidism and malnutrition-related hypocalcemia.',
    evidenceSummaryTr:
      'Lityumun kalsiyum duyarlı reseptör (CaSR) set-pointini yukarı kaydırarak hastaların %10–15’inde PTH yüksekliği ve hiperkalsemiye neden olabildiği, hiperkalseminin doğrudan depresyon/apati/psikoza, hipokalseminin ise tetani ve QTc uzamasına yol açtığı kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Lithium causally shifts the parathyroid CaSR set-point, producing hyperparathyroidism and hypercalcemia in a substantial minority of chronic patients; hypercalcemia directly drives depression/confusion while hypocalcemia causes tetany and QTc prolongation.',
    evidenceLimitationsTr:
      'Total kalsiyumun yaklaşık %40’ı albümine bağlıdır; hipoalbüminemide total kalsiyum yalancı düşük ölçülür. Şüpheli durumlarda düzeltilmiş kalsiyum (Payne) ve tercihen iyonize kalsiyum bakılmalıdır.',
    evidenceLimitationsEn:
      'Hypoalbuminemia lowers total serum calcium artificially; verify with albumin-corrected calcium and ionized calcium before acting.',
    pathophysiologyTr:
      'Ekstrasellüler kalsiyum nöronal ve miyokardiyal sodyum kanal eşik potansiyelini düzenler: hiperkalsemi nöronal uyarılabilirliği azaltıp depresyon/letarji yaparken, hipokalsemi uyarılabilirliği artırıp tetani/nöbet ve aksiyon potansiyeli (QTc) uzaması yapar.',
    pathophysiologyEn:
      'Extracellular calcium regulates voltage-gated sodium thresholds: hypercalcemia blunts excitability (lethargy, confusion), whereas hypocalcemia precipitates neuromuscular irritability, seizures, and QTc prolongation.',
    psychiatricPresentationTr:
      'Hiperkalsemide depresyon, halsizlik, konsantrasyon güçlüğü, konstipasyon, poliüri ve >12–14 mg/dL düzeylerde psikoz/deliryum ("bones, stones, abdominal groans, and psychiatric overtones"). Hipokalsemide anksiyete, parestezi, kas spazmı/tetani ve konfüzyon.',
    psychiatricPresentationEn:
      'Hypercalcemia: depression, fatigue, memory complaints, constipation, and psychosis/delirium at higher levels. Hypocalcemia: anxiety, perioral paresthesias, carpopedal spasm, and seizures.',
    organicDifferentialsTr: [
      'Primer hiperparatiroidizm (adenom) ve malignite hiperkalsemisi (PTHrP — baskılanmış PTH)',
      'Lityum ilişkili hiperparatiroidizm (yüksek/uygunsuz normal PTH + yüksek Ca2+)',
      'Hipomagnezemi, D vitamini eksikliği, hipoparatiroidizm ve refeeding sendromu (hipokalsemi)'
    ],
    organicDifferentialsEn: [
      'Primary hyperparathyroidism vs malignancy-associated hypercalcemia (suppressed PTH)',
      'Lithium-induced hyperparathyroidism',
      'Hypomagnesemia, severe vitamin D deficiency, or post-thyroidectomy hypoparathyroidism'
    ],
    redFlagsTr: [
      'Düzeltilmiş Ca2+ >13–14 mg/dL veya akut konfüzyon/dehidratasyon/böbrek yetmezliği (hiperkalsemik kriz — acil IV hidrasyon!)',
      'Hipokalsemide laringospazm, nöbet, Chvostek/Trousseau pozitifliği veya QTc >500 ms'
    ],
    redFlagsEn: [
      'Corrected Ca2+ >13–14 mg/dL with delirium, dehydration, or AKI (hypercalcemic crisis)',
      'Laryngospasm, seizures, or QTc prolongation in severe hypocalcemia'
    ],
    recommendedWorkupTr: [
      'Total kalsiyum, albümin (Düzeltilmiş Kalsiyum — MedCalc), iyonize kalsiyum, fosfat ve magnezyum',
      'İntakt PTH (iPTH) ve 25(OH) D vitamini',
      'EKG (hiperkalsemide kısa QT; hipokalsemide uzun QTc) ve eGFR'
    ],
    recommendedWorkupEn: [
      'Serum calcium, albumin (Payne correction), ionized calcium, phosphate, and magnesium',
      'Intact PTH and 25(OH) vitamin D',
      'ECG (short QT vs prolonged QTc) and renal function'
    ],
    psychopharmacologyConsiderationsTr:
      'Lityum ilişkili hafif asemptomatik hiperkalsemide lityum mutlaka kesilmez; endokrinoloji ile birlikte hidrasyon, D vitamini/kalsiyum fazlalığından kaçınma ve gerekirse sinakalset veya paratiroid cerrahisi (veya güvenli geçişle alternatif mood stabilizer) değerlendirilir. Hipokalsemide eşzamanlı hipomagnezemi düzeltilmeden kalsiyum normale dönmez; hipokalsemi düzelene dek QTc uzatan antipsikotiklerden kaçınılmalıdır.',
    psychopharmacologyConsiderationsEn:
      'Mild lithium-associated hyperparathyroidism does not automatically require stopping effective lithium; coordinate endocrinology evaluation (hydration, avoiding excess calcium/vitamin D, cinacalcet, or parathyroidectomy vs planned switch). In hypocalcemia, correct concurrent hypomagnesemia and avoid QT-prolonging drugs.',
    precautionsTr: [
      'Tiazid diüretikleri hem lityum düzeyini hem de kalsiyum reabsorpsiyonunu artırarak hiperkalsemiyi ağırlaştırır',
      'Hiperkalsemi lityuma bağlı nefrojenik DI poliürisini ve böbrek taşı/nefrokalsinozis riskini artırır'
    ],
    precautionsEn: [
      'Thiazide diuretics raise both serum lithium and serum calcium — avoid in hypercalcemia',
      'Evaluate concurrent nephrogenic DI and hydration in hypercalcemic lithium patients'
    ],
    monitoringTr:
      'Lityum tedavisi altında bazalde ve her 6–12 ayda bir serum kalsiyum (ve yükselirse PTH) kontrolü.',
    monitoringEn:
      'Monitor serum calcium at baseline and every 6–12 months on lithium therapy (add PTH if elevated).',
    referralTriggersTr: [
      'Doğrulanmış hiperkalsemi + yüksek PTH veya baskılanmış PTH (endokrinoloji / malignite dışlaması)',
      'Semptomatik tetani veya şiddetli hiperkalsemik kriz (acil)'
    ],
    referralTriggersEn: [
      'Confirmed hypercalcemia (endocrinology evaluation for adenoma vs lithium vs malignancy)',
      'Symptomatic tetany or hypercalcemic delirium (urgent care)'
    ],
    specialPopulationsTr:
      'Postmenopozal kadınlar uzun süreli lityum tedavisinde hiperparatiroidizm geliştirme açısından en yüksek insidansa sahiptir.',
    specialPopulationsEn:
      'Older females on long-term lithium therapy represent the highest-incidence demographic for lithium-associated hyperparathyroidism.',
    clinicalPearlsTr: [
      'Lityum kullanan ve son aylarda nedeni açıklanamayan yeni depresyon, konstipasyon ve yorgunluk geliştiren hastada TSH kadar serum kalsiyumu da bakılmalıdır.',
      'Hiperkalsemi + düşük PTH görürseniz lityuma bağlamayın — mutlaka malignite veya D vitamini toksisitesini araştırın.'
    ],
    clinicalPearlsEn: [
      'New unexplained depression, fatigue, and constipation in a lithium-treated patient warrants checking serum calcium alongside TSH.',
      'Hypercalcemia with suppressed PTH is NOT lithium-induced hyperparathyroidism — investigate malignancy or vitamin D excess.'
    ],
    connections: [
      buildMedCalcLink('corrected-calcium', 'duzeltilmis-kalsiyum', 'albumin-corrected-calcium', 'MedCalc: Düzeltilmiş Kalsiyum', 'MedCalc: Corrected Calcium'),
      buildLabAtlasLink('calcium', 'kalsiyum', 'calcium', 'LabAtlas: Kalsiyum', 'LabAtlas: Calcium'),
      buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum', 'Prescribing Assistant: Lithium')
    ],
    references: [
      'McKnight RF, et al. Lithium toxicity profile: a systematic review and meta-analysis. Lancet.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 32. Magnesium Disorders
  buildTopic({
    id: 'magnesium-disorders',
    definitionTr:
      'Başta hipomagnezemi olmak üzere (<1,7 mg/dL / <0,70 mmol/L) alkol kullanım bozukluğu, yeme bozuklukları ve kronik PPİ kullanımında sık görülen; refrakter hipokalemi, hipokalsemi ve Torsades de Pointes riskini artıran elektrolit bozukluğudur.',
    definitionEn:
      'Electrolyte disturbances — predominantly hypomagnesemia — commonly encountered in alcohol use disorder, eating disorders, and chronic PPI use, driving refractory hypokalemia, hypocalcemia, and torsades de pointes.',
    evidenceSummaryTr:
      'Hipomagnezeminin potasyum kanalları üzerinden böbrekten potasyum kaybını artırarak hipokalemiyi refrakter kıldığı, PTH salınımını bozarak hipokalsemi yaptığı ve IV magnezyum sülfatın QTc normalse bile Torsades de Pointes acil tedavisi olduğu kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Hypomagnesemia causally perpetuates refractory hypokalemia and hypocalcemia while increasing ventricular arrhythmia susceptibility; IV magnesium sulfate is first-line emergency therapy for torsades de pointes.',
    evidenceLimitationsTr:
      'Vücut magnezyumunun <%1’i serumda bulunur; bu nedenle özellikle kronik alkolizmde serum Mg2+ normal alt sınırda olsa dahi hücre içi eksiklik bulunabilir.',
    evidenceLimitationsEn:
      'Serum magnesium reflects <1% of total body stores; intracellular depletion may exist in chronic alcohol use even with low-normal serum values.',
    pathophysiologyTr:
      'Magnezyum eksikliği ROMK potasyum kanalları üzerindeki inhibisyonu kaldırarak renal potasyum kaybını sürdürür, PTH sekresyonunu azaltır ve miyokardiyal/nöronal membranları kararsızlaştırır.',
    pathophysiologyEn:
      'Magnesium depletion unblocks renal ROMK channels (wasting potassium), blunts PTH secretion, and destabilizes cardiac and neuronal membrane repolarization.',
    psychiatricPresentationTr:
      'Anksiyete, irritabilite, tremor, kas krampları, uykusuzluk, nöbet eğilimi (alkol yoksunluğunda ağırlaşır) ve şiddetli düşüşte deliryum.',
    psychiatricPresentationEn:
      'Irritability, anxiety, tremor, muscle cramps, lower seizure threshold in alcohol withdrawal, and delirium in severe depletion.',
    organicDifferentialsTr: [
      'Alkol kullanım bozukluğu / yoksunluğu ve Wernicke riski',
      'Anoreksiya/bulimia nervoza (kusma/laksatif/diüretik kötüye kullanımı) ve refeeding sendromu',
      'Kronik PPİ kullanımı, tiyazid/loop diüretikleri ve kontrolsüz diyabet'
    ],
    organicDifferentialsEn: [
      'Alcohol use disorder / withdrawal',
      'Eating disorder purging or refeeding syndrome',
      'Chronic PPI therapy, diuretics, or osmotic diuresis in uncontrolled diabetes'
    ],
    redFlagsTr: [
      'Mg2+ <1,0 mg/dL (<0,4 mmol/L), QTc uzaması/ventriküler aritmi, nöbet veya hipokalsemik tetani (acil IV MgSO4)',
      'Refeeding sendromu riskli hastada ani fosfat + magnezyum + potasyum çöküşü'
    ],
    redFlagsEn: [
      'Mg2+ <1.0 mg/dL (<0.4 mmol/L), QTc prolongation/TdP, seizures, or tetany (urgent IV MgSO4)',
      'Rapid concurrent drop of Mg2+, K+, and phosphate during refeeding'
    ],
    recommendedWorkupTr: [
      'Serum Magnezyum, Potasyum, Kalsiyum, Fosfat, Kreatinin/eGFR',
      '12 derivasyonlu EKG (QTc ve U dalgaları)'
    ],
    recommendedWorkupEn: [
      'Serum magnesium, potassium, calcium, phosphate, and SCr/eGFR',
      '12-lead ECG (QTc and arrhythmia signs)'
    ],
    psychopharmacologyConsiderationsTr:
      'QTc uzatan herhangi bir antipsikotik veya yüksek doz sitalopram/essitalopram/TSA başlanmadan önce özellikle alkol veya yeme bozukluğu öyküsü varsa magnezyum ve potasyum düzeltilmelidir. Böbrek yetmezliği (eGFR <30) olan hastalarda magnezyum replasmanı hipermagnezemi riski nedeniyle yarı doz/yakın izlemle yapılmalıdır.',
    psychopharmacologyConsiderationsEn:
      'Correct hypomagnesemia alongside potassium before initiating or continuing QTc-prolonging antipsychotics, TCAs, or citalopram/escitalopram. Use reduced replacement doses and monitor closely in CKD (eGFR <30) to avoid hypermagnesemia.',
    precautionsTr: [
      'Hipomagnezemi düzeltilmeden verilen oral/IV potasyum böbrekten hızla atılır ve hipokalemi düzelmez',
      'Oral magnezyum oksit biyoyararlanımı düşük olup ishal yapabilir; magnezyum sitrat/glisinat/klorür veya şiddetli durumda IV magnezyum daha etkindir'
    ],
    precautionsEn: [
      'Potassium repletion fails until concurrent hypomagnesemia is corrected',
      'Avoid magnesium supplements in severe renal impairment without nephrology guidance'
    ],
    monitoringTr:
      'Replasman sırasında günlük/haftalık Mg2+, K+, Ca2+ ve EKG takibi.',
    monitoringEn:
      'Monitor Mg2+, K+, Ca2+, and QTc until normalization.',
    referralTriggersTr: [
      'Ağır semptomatik hipomagnezemi (<1,0 mg/dL), aritmi veya refeeding sendromu (acil dahiliye/hastane)'
    ],
    referralTriggersEn: [
      'Severe hypomagnesemia (<1.0 mg/dL), arrhythmias, or refeeding syndrome (inpatient medical care)'
    ],
    specialPopulationsTr:
      'Anoreksiya nervozada yeniden beslenme başlandığında insülin artışı fosfat, potasyum ve magnezyumu hızla hücre içine çekerek ölümcül refeeding sendromu yaratabilir.',
    specialPopulationsEn:
      'Patients with anorexia nervosa or prolonged starvation require closely monitored electrolyte prophylaxis during refeeding.',
    clinicalPearlsTr: [
      'Kardiak aritmi riskli bir psikiyatri hastasında sadece potasyuma değil mutlaka magnezyuma da bakın; düşük Mg2+ tek başına potasyum tedavisini başarısız kılar.',
      'Alkol yoksunluğu protokollerinde tiamin ile birlikte Mg2+ kontrolü nöbet ve aritmi güvenliği için çok değerlidir.'
    ],
    clinicalPearlsEn: [
      'Refractory hypokalemia in eating disorders or alcohol withdrawal almost always reflects unrecognized hypomagnesemia.',
      'Check magnesium alongside potassium before dismissing borderline QTc prolongation.'
    ],
    connections: [
      buildLabAtlasLink('magnesium', 'magnezyum', 'magnesium', 'LabAtlas: Magnezyum', 'LabAtlas: Magnesium'),
      buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'LabAtlas: Potasyum', 'LabAtlas: Potassium'),
      buildExistingCalcLink('qtc', 'Mevcut Araç: QTc Hesaplayıcı', 'Existing Tool: QTc Calculator')
    ],
    references: [
      'NICE Guideline CG32: Nutrition Support for Adults (Refeeding Syndrome Precautions).',
      'AHA Scientific Statement on Drug-Induced Arrhythmias & Torsades de Pointes.'
    ]
  }),

  // 33. Obstructive Sleep Apnea
  buildTopic({
    id: 'obstructive-sleep-apnea',
    definitionTr:
      'Uyku sırasında üst solunum yolunun tekrarlayıcı kısmi veya tam kollapsıyla aralıklı hipoksemi ve uyku bölünmesine yol açan, tedaviye dirençli depresyon, DEHB benzeri dikkat sorunları ve antipsikotik kilo artışı ile sık örtüşen uyku bozukluğudur.',
    definitionEn:
      'Sleep-related breathing disorder marked by recurrent upper-airway collapse, intermittent hypoxemia, and sleep fragmentation; heavily underdiagnosed in psychiatric patients and aggravated by weight-promoting psychotropics.',
    evidenceSummaryTr:
      'OSAS’ın gündüz aşırı uykululuğu, yürütücü işlev bozukluğu, hipertansiyon ve depresif belirtileri doğrudan tetiklediği (CPAP tedavisinin bu semptomları iyileştirebildiği) ile benzodiazepin/Z-ilaç/opioidlerin üst solunum yolu tonusunu ve hipoksik solunum yanıtını baskılayarak OSAS’ı ağırlaştırdığı kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'OSA causally drives daytime somnolence, neurocognitive dysfunction, hypertension, and mood morbidity (often improving with CPAP), while weight-promoting antipsychotics worsen OSA and sedative-hypnotics/opioids exacerbate nocturnal desaturation.',
    evidenceLimitationsTr:
      'Anketler (STOP-BANG, Epworth) taramada yararlıdır ancak kadınlarda ve depresyon hastalarında klasik horlama/gündüz uyuklaması yerine insomni ve yorgunluk ön planda olabileceğinden kesin tanı polisomnografiyle konur.',
    evidenceLimitationsEn:
      'Screening questionnaires miss atypical OSA presentations (insomnia/fatigue in females); polysomnography or validated home sleep apnea testing is required for diagnosis.',
    pathophysiologyTr:
      'Aralıklı nokturnal hipoksi, sempatik aşırı aktivasyon, uyku mimarisinin (derin NREM ve REM) parçalanması ve faringeal dil kaslarının uyku sırasında gevşemesi temel mekanizmalardır.',
    pathophysiologyEn:
      'Intermittent hypoxemia, sympathetic surges, sleep architecture fragmentation, and sedative-blunted pharyngeal dilator tone impair cognitive restoration.',
    psychiatricPresentationTr:
      'Sabah baş ağrısı, dinlendirmeyen uyku, "tedaviye dirençli depresyon", irritabilite, dikkat/bellek zayıflığı (erişkin DEHB taklidi), gece sık idrara çıkma ve bazen gece panik benzeri boğulma hissiyle uyanma.',
    psychiatricPresentationEn:
      'Unrefreshing sleep, morning headaches, "treatment-resistant depression," irritability, ADHD-like inattention, nocturia, and nocturnal gasping mimicking panic.',
    organicDifferentialsTr: [
      'Birincil majör depresyon veya yetişkin DEHB',
      'Hipotiroidizm ve nokturnal panik bozukluk',
      'Sedatif ilaç kalıntısı (hangover) veya kalp yetmezliği (Cheyne-Stokes)'
    ],
    organicDifferentialsEn: [
      'Primary treatment-resistant depression or adult ADHD',
      'Hypothyroidism and nocturnal panic attacks',
      'Medication sedation hangover'
    ],
    redFlagsTr: [
      'Şiddetli gündüz uyuklaması + araç kullanırken uyuyakalma öyküsü (trafik kazası riski!)',
      'Tedavisiz ağır OSAS’ta benzodiazepin/opioid/alkol kombinasyonu (nokturnal solunum arresti)'
    ],
    redFlagsEn: [
      'Drowsy driving / near-miss accidents due to severe daytime somnolence',
      'Combining benzodiazepines, Z-drugs, opioids, or alcohol in untreated severe OSA'
    ],
    recommendedWorkupTr: [
      'STOP-BANG taraması (horlama, yorgunluk, tanıklı apne, KB, VKİ, yaş, boyun çevresi, cinsiyet)',
      'Uyku tıbbı / göğüs hastalıkları sevki ile polisomnografi (AHI ölçümü)',
      'TSH, glukoz/HbA1c, kan basıncı ve kilo izlemi'
    ],
    recommendedWorkupEn: [
      'STOP-BANG screening and sleep history from bed partner if available',
      'Referral for polysomnography / home sleep apnea test',
      'BP, BMI, TSH, and metabolic panel'
    ],
    psychopharmacologyConsiderationsTr:
      'Tedavisiz OSAS’ta uykusuzluk için benzodiazepin (lorazepam, klonazepam, diazepam) ve Z-ilaçlardan kaçının; faringeal kas gevşemesi yaparak apneyi derinleştirirler. Kilo artışını tetikleyen olanzapin, klozapin, ketiapin ve mirtazapin kullanımı mümkünse kilo-nötr seçeneklerle dengelenmelidir. Eşlik eden insomnide CPAP uyumu + BDT-I (insomni için BDT) en güvenli yaklaşımdır.',
    psychopharmacologyConsiderationsEn:
      'Avoid benzodiazepines, Z-drugs, and opioids in untreated OSA (worsen airway collapse and desaturation). Minimize weight-gain-inducing agents (olanzapine, clozapine, mirtazapine) where alternatives exist; prioritize CPAP adherence and CBT-I for comorbid insomnia.',
    precautionsTr: [
      'Antipsikotik altında hızlı kilo alan hastada yeni başlayan horlama/uyuklama varsa uyku apnesi gelişmiş olabilir',
      'CPAP maske klostrofobisi yaşayan hastalarda maruz bırakma/BDT desteği uyumu dramatik artırır'
    ],
    precautionsEn: [
      'Re-screen for OSA whenever a patient develops substantial weight gain on antipsychotics',
      'CBT/desensitization improves CPAP adherence in patients with claustrophobia'
    ],
    monitoringTr:
      'CPAP cihaz uyumu (gece ≥4 saat), Epworth Uykululuk Ölçeği, kan basıncı ve duygudurum yanıtı.',
    monitoringEn:
      'Track CPAP adherence, daytime alertness, BP, and depressive symptom resolution after sleep restoration.',
    referralTriggersTr: [
      'Yüksek STOP-BANG skoru (≥3), tanıklı apne veya dirençli hipertansiyon/depresyon (uyku merkezi)'
    ],
    referralTriggersEn: [
      'STOP-BANG ≥3, witnessed apneas, or daytime hypersomnolence (sleep medicine referral)'
    ],
    specialPopulationsTr:
      'Şizofreni ve bipolar bozukluk hastalarında obezite ve sedasyon nedeniyle OSAS prevalansı çok yüksektir ancak çoğu zaman tanısız kalır.',
    specialPopulationsEn:
      'Patients with severe mental illness carry markedly elevated OSA rates due to obesity and sedative burden, yet remain under-referred.',
    clinicalPearlsTr: [
      '"Uykusuzluk için yazdığım benzodiazepin veya ketiapin sonrası hasta gündüz daha da halsiz ve depresif oldu" tablosunda mutlaka OSAS’ı sorgulayın.',
      'CPAP kullanmaya başlayan hastaların bir kısmında "tedaviye dirençli depresyon" ve hipertansiyon belirgin şekilde hafifler.'
    ],
    clinicalPearlsEn: [
      'Treating sleep-maintenance insomnia in undiagnosed OSA with benzodiazepines worsens hypoxia and daytime fatigue.',
      'Ask every treatment-resistant depression patient about loud snoring, morning dry mouth, and witnessed breathing pauses.'
    ],
    connections: [
      buildLabAtlasLink('hematocrit', 'hematokrit', 'hematocrit', 'LabAtlas: Hematokrit', 'LabAtlas: Hematocrit'),
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH', 'LabAtlas: TSH'),
      buildDisorderLink('mdd', 'Tanı: Majör Depresyon', 'Disorder: Major Depression')
    ],
    references: [
      'American Academy of Sleep Medicine (AASM) Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea.',
      'Gupta MA, Simpson FC. Obstructive sleep apnea and psychiatric disorders: a systematic review. J Clin Sleep Med.'
    ]
  }),

  // 34. Restless Legs Syndrome
  buildTopic({
    id: 'restless-legs-syndrome',
    definitionTr:
      'Özellikle akşam ve gece istirahat halindeyken bacaklarda ortaya çıkan karşı konulamaz hareket ettirme dürtüsü ve rahatsız edici duyularla seyreden (hareketle geçici düzelen), psikiyatride pek çok antidepresan/antipsikotikle tetiklenebilen ve akatiziyle sık karıştırılan sensörimotor bozukluktur.',
    definitionEn:
      'Circadian sensorimotor disorder characterized by an irresistible urge to move the legs at rest in the evening/night, relieved by movement; frequently triggered by mirtazapine/SSRIs/antipsychotics and confused with akathisia.',
    evidenceSummaryTr:
      'Mirtazapin (en yüksek insidans), SSRI/SNRI’lar, TCA’lar, difenhidramin/sedatif antihistaminikler ve D2 blokeri antipsikotiklerin HBS’yi tetikleyebildiği veya şiddetlendirdiği; ayrıca düşük beyin/serum demir depolarının (ferritin ≤75 µg/L) altta yatan ana nedensel mekanizma olduğu kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Mirtazapine, SSRIs/SNRIs, sedating antihistamines, and D2-blocking antipsychotics causally precipitate or worsen RLS, while brain/systemic iron deficiency (ferritin ≤75 µg/L) is an established primary therapeutic target.',
    evidenceLimitationsTr:
      'Bacak huzursuzluğu aynı hastada antipsikotik akatizi ile karışabilir; akatizi genellikle gün boyu sürer, içsel motor huzursuzluktur ve sirkadiyen akşam pikinden yoksundur.',
    evidenceLimitationsEn:
      'Distinguish RLS from neuroleptic akathisia via circadian pattern (evening/rest onset in RLS vs all-day motor restlessness in akathisia).',
    pathophysiologyTr:
      'Santral demir eksikliği (ferritin düşükken tirozin hidroksilaz aktivitesi düşer) ve striatal-spinal dopaminerjik/adenozinerjik iletim bozukluğu akşam saatlerindeki sensörimotor huzursuzluğu üretir.',
    pathophysiologyEn:
      'Reduced CNS iron stores impair striatal/spinal dopaminergic inhibition, while antihistamines, D2 antagonists, and serotonergic inhibition further unbalance spinal sensory-motor gating.',
    psychiatricPresentationTr:
      'Uykuya dalma güçlüğü, gece bacakları sallama/yürüme ihtiyacı, ağır insomni ve uykusuzluğa bağlı ikincil irritabilite/depresyon.',
    psychiatricPresentationEn:
      'Severe sleep-onset insomnia, nocturnal pacing, and secondary irritability or mood deterioration from chronic sleep loss.',
    organicDifferentialsTr: [
      'İlaca bağlı akatizi (tüm gün süren içsel huzursuzluk, hareketle çok az geçer)',
      'Periferik nöropati (ağrı/uyuşma ön planda, hareketle geçmez) ve gece bacak krampları',
      'Üremi (KBH/diyaliz), demir eksikliği ve gebelik'
    ],
    organicDifferentialsEn: [
      'Antipsychotic-induced akathisia',
      'Peripheral neuropathy and nocturnal leg cramps',
      'Uremic RLS in CKD/dialysis, iron deficiency, and pregnancy'
    ],
    redFlagsTr: [
      'Aşırı dopamin agonisti (pramipeksol/ropinirol) kullanımına bağlı "augmentation" (belirtilerin öğleden sonraya kayması ve kola yayılması) veya dürtü kontrol bozukluğu (kumar, hiperseksüalite)'
    ],
    redFlagsEn: [
      'Dopamine-agonist augmentation (earlier afternoon symptom onset/spread) or impulse control disorder'
    ],
    recommendedWorkupTr: [
      'Açlık sabah Ferritin, Serum Demir, TDBK/TSAT, CBC, eGFR/kreatinin ve HbA1c',
      'HBS’yi tetikleyen ilaç taraması (mirtazapin, ketiapin, difenhidramin, hidroksizin, SSRI, metoklopramid, kafein)'
    ],
    recommendedWorkupEn: [
      'Morning fasting ferritin, iron/TSAT, CBC, renal function (eGFR), and HbA1c',
      'Audit exacerbating drugs (mirtazapine, antihistamines, SSRIs/SNRIs, D2 blockers, caffeine)'
    ],
    psychopharmacologyConsiderationsTr:
      'İlk adım sorumlu tetikleyiciyi (özellikle mirtazapin veya uyku için alınan difenhidramin/ketiapin) azaltmak veya değiştirmektir; depresyonda bupropion HBS’yi en az tetikleyen (hatta bazen hafifleten) antidepresandır. Ferritin ≤75 µg/L (ve TSAT <%45) ise oral (veya emilim yoksa IV) demir replasmanı temel tedavidir. Güncel AASM 2024/2025 kılavuzları kronik HBS’de uzun dönem augmentation riski nedeniyle dopamin agonistleri yerine alfa-2-delta ligandlarını (gabapentin, pregabalin — eGFR’ye göre dozlanarak) birinci basamak farmakoterapi olarak öne çıkarmaktadır.',
    psychopharmacologyConsiderationsEn:
      'First remove/substitute triggers (mirtazapine, OTC antihistamines, D2 antagonists); bupropion is the antidepressant least likely to provoke RLS. Replete iron if ferritin ≤75 µg/L (and TSAT <45%). Updated AASM guidelines favor alpha-2-delta ligands (gabapentin, pregabalin, renally adjusted) over chronic dopamine agonists to avoid augmentation.',
    precautionsTr: [
      'Uykusuzluk çeken HBS hastasına uyku için mirtazapin veya antihistaminik (difenhidramin/doksilamin) vermek gece bacak şikayetlerini şiddetlendirir!',
      'Dopamin agonisti başlanırsa dürtü kontrol bozukluğu (kumar/alışveriş) açısından mutlaka uyarılmalıdır'
    ],
    precautionsEn: [
      'Prescribing mirtazapine or OTC antihistamines for RLS-induced insomnia severely worsens symptoms',
      'Counsel on impulse control disorders if dopamine agonists are ever used'
    ],
    monitoringTr:
      '8–12 haftada ferritin/TSAT, uyku kalitesi, gün içi uykululuk ve ilaç yan etkileri.',
    monitoringEn:
      'Follow ferritin/TSAT at 8–12 weeks, sleep latency, and monitor for augmentation or sedation.',
    referralTriggersTr: [
      'Augmentation gelişmiş veya tedaviye dirençli HBS (uyku tıbbı / nöroloji)'
    ],
    referralTriggersEn: [
      'Refractory RLS or dopaminergic augmentation (sleep medicine / neurology)'
    ],
    specialPopulationsTr:
      'Gebeliğin 3. trimesterinde demir/folat ihtiyacı arttığı için HBS çok sık görülür; çoğu olguda doğum sonrası düzelir.',
    specialPopulationsEn:
      'RLS commonly emerges in the third trimester of pregnancy and responds safely to targeted iron optimization.',
    clinicalPearlsTr: [
      'HBS’de normal alt sınır olan ferritin 22 µg/L tedavi için YETERSİZDİR; kılavuzlar beyin demir depoları için ferritin >75–100 µg/L hedefler.',
      'Mirtazapin, psikiyatri pratiğinde HBS’yi en sık tetikleyen antidepresandır.'
    ],
    clinicalPearlsEn: [
      'A "normal" ferritin of 20–30 µg/L is insufficient in RLS; guidelines target >75 µg/L (and TSAT ≥20%).',
      'Mirtazapine and sedating antihistamines are the most frequent iatrogenic precipitants of nocturnal RLS in psychiatric clinics.'
    ],
    connections: [
      buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'LabAtlas: Ferritin', 'LabAtlas: Ferritin'),
      buildLabAtlasLink('transferrin-saturation', 'transferrin-saturasyonu', 'transferrin-saturation', 'LabAtlas: TSAT', 'LabAtlas: TSAT'),
      buildPrescribingLink('pregabalin', 'Reçeteleme Asistanı: Pregabalin', 'Prescribing Assistant: Pregabalin')
    ],
    references: [
      'Winkelman JW, et al. Treatment of Restless Legs Syndrome and Periodic Limb Movement Disorder: An AASM Clinical Practice Guideline (2024/2025). J Clin Sleep Med.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 35. Chronic Pain
  buildTopic({
    id: 'chronic-pain',
    definitionTr:
      'En az 3 ay süren, nosiseptif, nöropatik veya nosiplastik (santral sensitizasyon — fibromiyalji) mekanizmalarla seyreden, depresyon/anksiyete ile çift yönlü etkileşen ve SNRI/TSA/gabapentinoidlerin kanıta dayalı rol oynadığı kronik ağrı sendromlarıdır.',
    definitionEn:
      'Pain persisting ≥3 months via nociceptive, neuropathic, or nociplastic (central sensitization/fibromyalgia) pathways, tightly interwoven with depression/anxiety and treated partly with SNRIs, TCAs, and gabapentinoids.',
    evidenceSummaryTr:
      'Kronik ağrı ile depresyon/anksiyetenin çift yönlü olarak birbirini ağırlaştırdığı; duloksetin (diyabetik nöropati, fibromiyalji, kronik kas-iskelet ağrısı), amitriptilin (nöropatik ağrı) ve gabapentin/pregabalinin ağrı şiddetini azalttığı ve BDT/egzersizle kombinasyonun opioid kullanımından üstün güvenliğe sahip olduğu kanıtlanmıştır.',
    evidenceSummaryEn:
      'Pain and mood morbidity interact bidirectionally; duloxetine, amitriptyline, and gabapentinoids demonstrate validated efficacy in neuropathic and nociplastic pain, while CBT and graded exercise improve function without chronic opioid harms.',
    evidenceLimitationsTr:
      'Klasik SSRI’ların (fluoksetin, sertralin, sitalopram) eşlik eden depresyonu tedavi etse de tek başına doğrudan analjezik etkileri duloksetin, venlafaksin veya amitriptiline kıyasla zayıftır.',
    evidenceLimitationsEn:
      'Pure SSRIs treat comorbid depression effectively but possess minimal direct analgesic action compared with dual-reuptake SNRIs or TCAs.',
    pathophysiologyTr:
      'Azalmış inen serotonerjik-noradrenerjik ağrı inhibisyonu, spinal arka boynuzda santral sensitizasyon, uyku derinliğinin kaybı ve korku-kaçınma döngüsü ağrıyı kronikleştirir.',
    pathophysiologyEn:
      'Impaired descending monoaminergic pain inhibition, dorsal-horn central sensitization, non-restorative sleep, and catastrophizing maintain chronic pain.',
    psychiatricPresentationTr:
      'Depresif umutsuzluk, ağrı katastrofizasyonu, hareket korkusu (kinezyofobi), kronik uykusuzluk, irritabilite ve benzodiazepin/opioid bağımlılık riski.',
    psychiatricPresentationEn:
      'Demoralization, depression, catastrophizing, pain-related anxiety, non-restorative sleep, and vulnerability to sedative/opioid misuse.',
    organicDifferentialsTr: [
      'İnflamatuvar artrit (RA, ankilozan spondilit), polimiyaljiya romatika ve malignite ağrısı',
      'B12 eksikliği, diyabetik nöropati, hipotiroidizm ve osteomalazi (D vitamini eksikliği)',
      'Endometriozis veya kompresif radikülopati'
    ],
    organicDifferentialsEn: [
      'Inflammatory rheumatologic disease or occult malignancy',
      'Diabetic neuropathy, B12 deficiency, hypothyroidism, or osteomalacia',
      'Compressive radiculopathy'
    ],
    redFlagsTr: [
      'Kauda ekuina (eyer tarzı anestezi, idrar/gaita inkontinansı), progresif motor kayıp, açıklanamayan kilo kaybı/ateş veya yeni gece uyandıran kemik ağrısı'
    ],
    redFlagsEn: [
      'Cauda equina signs, progressive motor weakness, unexplained weight loss/fever, or nocturnal bone pain'
    ],
    recommendedWorkupTr: [
      'Ağrı tipinin (nosiseptif vs nöropatik vs nosiplastik) belirlenmesi ve kırmızı bayrak dışlaması',
      'B12, TSH, HbA1c, 25(OH)D, CRP/ESR (inflamatuvar şüphede) ve karaciğer/böbrek fonksiyonu (duloksetin/pregabalin öncesi)',
      'Eşzamanlı opioid ve benzodiazepin kullanımı taraması'
    ],
    recommendedWorkupEn: [
      'Classify pain mechanism (neuropathic vs nociplastic vs nociceptive) and exclude red flags',
      'Check HbA1c, B12, TSH, 25(OH)D, ESR/CRP, and LFTs/eGFR before duloxetine or gabapentinoids',
      'Review concurrent opioid and benzodiazepine exposure'
    ],
    psychopharmacologyConsiderationsTr:
      'Nöropatik ağrı ve fibromiyaljide duloksetin (60 mg/gün; karaciğer yetmezliği ve eGFR <30’da kontrendike) veya venlafaksin (150–225 mg; hipertansiyon izlemi) tercih edilir. Düşük doz amitriptilin (10–50 mg gece) ucuz ve etkilidir ancak yaşlılarda antikolinerjik yük, ortostaz ve QTc nedeniyle dikkat ister. Pregabalin/gabapentin eGFR’ye göre ayarlanır ve opioidlerle birlikte solunum depresyonu riski taşır.',
    psychopharmacologyConsiderationsEn:
      'Duloxetine (avoid in cirrhosis or eGFR <30), venlafaxine (≥150 mg, monitor BP), and low-dose amitriptyline (caution in older adults due to anticholinergic/QTc risks) offer dual pain-mood benefits. Renally adjust gabapentin/pregabalin and avoid stacking with opioids and benzodiazepines.',
    precautionsTr: [
      'Opioid + benzodiazepin + gabapentinoid üçlüsü ölümcül aşırı doz/solunum depresyonu riskini katlar!',
      'Tramadol yüksek doz SSRI/SNRI/MAOİ ile birleştirildiğinde serotonin sendromu ve nöbet riski taşır (ayrıca CYP2D6 zayıf/inhibitör metabolizörlerde analjezik etkinliği düşer)'
    ],
    precautionsEn: [
      'Avoid co-prescribing opioids with benzodiazepines and gabapentinoids (FDA respiratory depression warning)',
      'Tramadol lowers seizure threshold and precipitates serotonin toxicity with SSRIs/SNRIs/MAOIs'
    ],
    monitoringTr:
      'Ağrıdan ziyade fonksiyonel iyileşme (uyku, yürüme, günlük aktivite), ilaç yan etkileri ve karaciğer/böbrek güvenliği.',
    monitoringEn:
      'Measure functional gains (sleep, mobility, work) alongside side-effect and hepatic/renal monitoring.',
    referralTriggersTr: [
      'Nörolojik kırmızı bayraklar veya inflamatuvar romatolojik bulgular',
      'Multidisipliner ağrı kliniği ve BDT/fizyoterapi programı'
    ],
    referralTriggersEn: [
      'Neurological red flags or suspected inflammatory arthritis',
      'Multidisciplinary pain rehabilitation and CBT/ACT integration'
    ],
    specialPopulationsTr:
      'Yaşlı kronik ağrı hastalarında amitriptilin ve NSAİİ’lerden mümkün olduğunca kaçınıp duloksetin (uygunsa), topikal ajanlar ve fizyoterapi tercih edilmelidir.',
    specialPopulationsEn:
      'Prefer duloxetine (if renal/hepatic function allows), topical agents, and physical therapy over amitriptyline or chronic NSAIDs in older adults.',
    clinicalPearlsTr: [
      'Kronik ağrı hastasına "ağrın psikolojik" demek ittifakı yıkar; inen serotonerjik-noradrenerjik ağrı fren mekanizmasını açıklamak tedaviyi güçlendirir.',
      'Tramadol + paroksetin/fluoksetin kombinasyonunda hem tramadol aktif metabolite dönüşemez (ağrı kesmez) hem de serotonin toksisitesi riski artar.'
    ],
    clinicalPearlsEn: [
      'Explain descending pain modulation neurobiology rather than framing pain as "all in the head."',
      'Strong CYP2D6 inhibitors (fluoxetine, paroxetine, bupropion) block tramadol bioactivation while still adding serotonergic toxicity.'
    ],
    connections: [
      buildPrescribingLink('duloxetine', 'Reçeteleme Asistanı: Duloksetin', 'Prescribing Assistant: Duloxetine'),
      buildPrescribingLink('pregabalin', 'Reçeteleme Asistanı: Pregabalin', 'Prescribing Assistant: Pregabalin'),
      buildLabAtlasLink('alt', 'alt', 'alt', 'LabAtlas: ALT', 'LabAtlas: ALT')
    ],
    references: [
      'NICE Guideline NG193: Chronic Pain (Primary and Secondary) in Over 16s.',
      'Finnerup NB, et al. Pharmacotherapy for neuropathic pain in adults: systematic review and meta-analysis. Lancet Neurology.'
    ]
  }),

  // 36. Autoimmune Diseases
  buildTopic({
    id: 'autoimmune-diseases',
    definitionTr:
      'Sistemik lupus eritematozus (SLE), romatoid artrit (RA), Sjögren ve çölyak hastalığı gibi otoimmün hastalıkların doğrudan santral sinir sistemi tutulumu (örn. NPSLE), immünosupresif/steroid yan etkileri ve kronik hastalık depresyonu boyutlarıdır.',
    definitionEn:
      'Systemic autoimmune conditions (SLE, RA, Sjögren, celiac disease) intersecting with psychiatry through primary CNS autoimmunity (e.g., NPSLE), glucocorticoid/DMARD toxicity, and chronic illness distress.',
    evidenceSummaryTr:
      'SLE’de primer nöropsikiyatrik lupus (psikoz, deliryum, nöbet, depresyon) ile yüksek doz glukokortikoid kaynaklı psikoz/mani ayırt edilmesinin kritik tedavi farkı doğurduğu ve çölyak hastalığında malabsorpsiyonun demir/B12/folat eksikliklerine yol açtığı kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Distinguishing primary CNS lupus (requiring intensified immunosuppression) from corticosteroid-induced psychosis (requiring steroid taper) is clinically decisive, and celiac disease causally produces malabsorptive vitamin deficiencies.',
    evidenceLimitationsTr:
      'Düşük titre ANA pozitifliği sağlıklı bireylerde de (%10–15) ve fenotiazin/klozapin/lityum gibi ilaçlarla indüklenebildiğinden klinik bulgu olmadan tek başına otoimmün hastalık tanısı koydurmaz.',
    evidenceLimitationsEn:
      'Low-titer ANA positivity occurs in healthy individuals and drug-induced lupus; never diagnose SLE without supportive clinical and specific serologic criteria.',
    pathophysiologyTr:
      'Mikrovasküler vaskülit, antifosfolipid antikor trombozu, kan-beyin bariyeri geçirgenliği artışı, nöronal otoantikorlar ve kronik ağrı/sitokin yükü rol oynar.',
    pathophysiologyEn:
      'Immune-complex vasculopathy, antiphospholipid microthrombosis, BBB permeability shifts, neuronal autoantibodies, and chronic pain contribute to neuropsychiatric symptoms.',
    psychiatricPresentationTr:
      'Depresyon, yorgunluk/beyin sisi ("lupus fog"), anksiyete, psikoz veya konfüzyon (NPSLE vs steroid psikozu) ve bilişsel yavaşlama.',
    psychiatricPresentationEn:
      'Fatigue, depression, cognitive slowing ("brain fog"), acute psychosis or confusion (NPSLE vs steroid toxicity), and mood lability.',
    organicDifferentialsTr: [
      'Nöropsikiyatrik lupus (NPSLE) veya CNS vasküliti',
      'Kortikosteroid kaynaklı psikoz/mani',
      'Fırsatçı CNS enfeksiyonları (immünosupresyon altında!) ve antifosfolipid sendrom inmeleri'
    ],
    organicDifferentialsEn: [
      'Primary neuropsychiatric lupus (NPSLE)',
      'Exogenous corticosteroid-induced psychosis or mania',
      'Opportunistic CNS infections in immunosuppressed patients and antiphospholipid strokes'
    ],
    redFlagsTr: [
      'İmmünosupresif/biyolojik alan hastada yeni ateş, baş ağrısı, nöbet veya akut konfüzyon (fırsatçı menenjit/ensefalit veya lupus serebriti — acil)',
      'PML riski (natalizumab/rituksimab gibi bazı immünmodülatörlerde subakut ilerleyici nörolojik/kognitif yıkım)'
    ],
    redFlagsEn: [
      'Fever, headache, seizures, or confusion in an immunosuppressed patient (urgent CNS infection vs cerebritis workup)',
      'Subacute focal cognitive decline on biologics'
    ],
    recommendedWorkupTr: [
      'CRP, ESR, CBC (sitopeni), kreatinin/idrar tahlili (lupus nefriti), karaciğer enzimleri',
      'Romatoloji koordinasyonunda ANA/anti-dsDNA/komplemanlar (C3, C4), antifosfolipid antikorlar veya çölyakta tTG-IgA',
      'Akut nöropsikiyatrik tabloda beyin MR ve gerekirse LP'
    ],
    recommendedWorkupEn: [
      'CRP, ESR, CBC, SCr/urinalysis, and liver enzymes',
      'Rheumatology-guided ANA/anti-dsDNA/C3-C4/antiphospholipid panel or tTG-IgA for celiac',
      'Brain MRI and LP when acute NPSLE vs CNS infection is suspected'
    ],
    psychopharmacologyConsiderationsTr:
      'Tedavi altta yatan romatoloji ekibiyle ortak planlanır: NPSLE ise immünosupresyon artırılırken, steroid psikozunda steroid azaltılır ve kısa süreli düşük doz atipik antipsikotik eklenir. Hidroksiklorokin nadiren canlı kabuslar, anksiyete, mani/psikoz veya QTc uzaması yapabilir (QTc uzatan antipsikotiklerle dikkat). Metotreksat ile yüksek doz NSAİİ’lerden kaçının ve folat takviyesini koruyun. Tamoksifen/immünosupresanlarla CYP etkileşimlerini kontrol edin.',
    psychopharmacologyConsiderationsEn:
      'Co-manage with rheumatology: NPSLE requires immunosuppression alongside symptomatic low-dose antipsychotics, whereas steroid psychosis improves with steroid taper. Note hydroxychloroquine can occasionally trigger mood/psychotic reactions and prolongs QTc (caution with QT-prolonging psychotropics).',
    precautionsTr: [
      'Klorpromazin, hidralazin ve nadiren bazı antikonvülzanlar ilaca bağlı lupus yapabilir',
      'Klozapin kullanan otoimmün nötropenili hastalarda hematolojik risk çok yakından izlenmelidir'
    ],
    precautionsEn: [
      'Chlorpromazine and carbamazepine can occasionally induce drug-induced lupus',
      'Avoid stacking marrow-suppressive DMARDs with clozapine without hematology coordination'
    ],
    monitoringTr:
      'Hastalık aktivitesi (C3/C4, anti-dsDNA), steroid doz değişikliklerinde ruhsal durum, enfeksiyon taraması ve EKG/QTc.',
    monitoringEn:
      'Track disease flare markers, psychiatric stability during steroid changes, QTc (if on hydroxychloroquine), and infection vigilance.',
    referralTriggersTr: [
      'Yeni nöbet, psikoz veya kognitif gerileme (acil romatoloji + nöroloji)'
    ],
    referralTriggersEn: [
      'New-onset psychosis, seizures, or cognitive decline in autoimmune disease (urgent rheumatology + neurology)'
    ],
    specialPopulationsTr:
      'Üreme çağındaki SLE hastalarında mikofenolat ve metotreksat yüksek teratojeniktir; gebelik planlaması multidisipliner yürütülür.',
    specialPopulationsEn:
      'Coordinate strict contraception/teratogenicity counseling across rheumatology (mycophenolate/methotrexate) and psychiatry.',
    clinicalPearlsTr: [
      'SLE’li hastada yeni gelişen psikozun NPSLE mi yoksa steroid psikozu mu olduğunu ayırmak her zaman tek başına belirtilere bakarak kolay değildir; kompleman (düşük C3/C4), anti-dsDNA artışı ve MR bulguları NPSLE lehinedir.',
      'Tedaviye dirençli demir/B12 eksikliği ve depresyonla gelen genç erişkinde çölyak hastalığını (tTG-IgA) akla getirin.'
    ],
    clinicalPearlsEn: [
      'Falling C3/C4 complements, rising anti-dsDNA, and focal MRI lesions favor active NPSLE over exogenous steroid psychosis.',
      'Consider celiac serology (tTG-IgA) in patients with unexplained iron/B12/folate deficiencies and persistent fatigue.'
    ],
    connections: [
      buildLabAtlasLink('crp', 'crp', 'crp', 'LabAtlas: CRP', 'LabAtlas: CRP'),
      buildLabAtlasLink('esr', 'sedimentasyon-esr', 'esr', 'LabAtlas: ESR', 'LabAtlas: ESR'),
      buildLabAtlasLink('cortisol', 'kortizol', 'cortisol', 'LabAtlas: Kortizol', 'LabAtlas: Cortisol')
    ],
    references: [
      'EULAR Recommendations for the Management of Systemic Lupus Erythematosus With Neuropsychiatric Manifestations.',
      'Sadock BJ, et al. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.'
    ]
  }),

  // 37. Systemic Inflammation & Depression
  buildTopic({
    id: 'systemic-inflammation-depression',
    definitionTr:
      'Düşük dereceli sistemik inflamasyonun (CRP, IL-6, TNF-alfa yüksekliği) ve farmakolojik sitokin maruziyetinin (örn. interferon-alfa) depresif semptom kümeleriyle olan ilişkisini ve mevcut klinik kanıt sınırlarını inceleyen alandır.',
    definitionEn:
      'Translational domain examining how chronic low-grade systemic inflammation (CRP, IL-6, TNF-alpha) and exogenous cytokines (interferon-alpha) relate to depressive phenotypes, explicitly separating observational data from unproven interventions.',
    evidenceSummaryTr:
      'Ekzojen interferon-alfa tedavisinin hastaların önemli bir kısmında depresyonu doğrudan tetikleyebildiği ve depresif hastaların bir alt grubunda (~%25–30) orta düzey CRP (>3 mg/L) yüksekliğinin daha sık gözlendiği gösterilmiştir. Buna karşın genel depresyon popülasyonunda rutin CRP rehberli antidepresan seçimi veya anti-inflamatuar ilaçların (NSAID, anti-TNF) standart antidepresan tedavinin yerine kullanılması güncel kılavuzlarla desteklenmemektedir.',
    evidenceSummaryEn:
      'Exogenous interferon-alpha directly induces depressive episodes, and elevated hs-CRP (>3 mg/L) correlates observationally with atypical/anhedonic depression subtypes and obesity. However, routine anti-inflammatory prescribing (NSAIDs, cytokine biologics) for major depression remains experimental and is NOT endorsed by guidelines.',
    evidenceLimitationsTr:
      'CRP yüksekliği obezite, uyku apnesi, sigara, metabolik sendrom ve gizli enfeksiyondan büyük ölçüde etkilenir (karıştırıcı faktörler). Gözlemsel korelasyon tek başına nedensellik veya immünomodülatör ilaç endikasyonu doğurmaz.',
    evidenceLimitationsEn:
      'Adiposity, smoking, OSA, and occult infection heavily confound observational CRP-depression links; elevated CRP alone does not validate routine anti-inflammatory antidepressant trials.',
    pathophysiologyTr:
      'Proinflamatuvar sitokinler (IL-6, TNF-alfa) kan-beyin bariyeri ve vagal yollarla indolamin 2,3-dioksijenaz (IDO) enzimini aktive ederek triptofan/kinürenin dengesini, bazal ganglion dopamin sentezini ve HPA eksenini etkiler (araştırılan teorik/translasyonel model).',
    pathophysiologyEn:
      'Experimental/translational models implicate peripheral cytokines in activating IDO (shifting tryptophan toward kynurenine), blunting striatal dopamine release, and sensitizing HPA stress responses.',
    psychiatricPresentationTr:
      'İnflamatuvar fenotipte sık tanımlanan yakınmalar: anhedoni, psikomotor yavaşlama, aşırı uyuma, iştah artışı ve belirgin bedensel halsizlik.',
    psychiatricPresentationEn:
      'Reported clinical clustering includes anhedonia, psychomotor retardation, hyperphagia, hypersomnia, and profound somatic fatigue.',
    organicDifferentialsTr: [
      'Aktif gizli enfeksiyon (CRP >10 mg/L genellikle basit düşük dereceli inflamasyondan ziyade enfeksiyon/otoimmüniteyi gösterir!)',
      'Obstrüktif uyku apnesi, obezite/metabolik sendrom ve otoimmün hastalıklar',
      'Klozapin miyokarditi (yeni klozapin başlangıcında ateş + CRP + troponin)'
    ],
    organicDifferentialsEn: [
      'Occult infection or inflammatory flare (especially if CRP >10 mg/L)',
      'Obstructive sleep apnea, metabolic syndrome, and rheumatologic disease',
      'Early clozapine myocarditis/serositis'
    ],
    redFlagsTr: [
      'CRP >10–20 mg/L ile birlikte ateş, kilo kaybı, gece terlemesi veya yeni klozapin başlangıcı (klozapin miyokarditi / sepsis dışlanması)',
      'İnterferon-alfa tedavisi altında hızlı gelişen depresyon ve suisidalite'
    ],
    redFlagsEn: [
      'CRP >10 mg/L with fever, night sweats, or recent clozapine initiation (exclude clozapine myocarditis or sepsis)',
      'Acute suicidality during exogenous cytokine (interferon) therapy'
    ],
    recommendedWorkupTr: [
      'Klinik gereksinim varsa CRP (enfeksiyon/inflamasyon ayrımı) ve temel metabolik-tiroid tarama (TSH, HbA1c, CBC, ferritin)',
      'CRP yüksekse önce uyku apnesi, enfeksiyon, otoimmünite ve kilo/metabolik sendrom açısından değerlendirme'
    ],
    recommendedWorkupEn: [
      'Standard medical exclusion panel (CBC, TSH, HbA1c, ferritin, selective CRP when systemic inflammation suspected)',
      'Evaluate elevated CRP for infection, autoimmune disease, OSA, and metabolic drivers'
    ],
    psychopharmacologyConsiderationsTr:
      'Mevcut klinik kanıtlara göre birinci basamak tedavi standart kanıta dayalı psikoterapi (BDT, davranışsal aktivasyon), yapılandırılmış egzersiz, uyku apnesi/metabolik düzeltme ve standart antidepresanlardır (SSRI, SNRI, bupropion veya gerekirse augmentation). Rutin selekoksib/NSAİİ veya anti-sitokin biyolojik eklemesi yalnızca klinik çalışma bağlamında düşünülmelidir (NSAİİ + SSRI GİS kanama riskini artırır!).',
    psychopharmacologyConsiderationsEn:
      'Use guideline-recommended first-line psychotherapy, exercise, metabolic/sleep optimization, and standard antidepressants. Do NOT routinely add NSAIDs (which worsen SSRI GI bleeding and renal/CV risk) or off-label biologics outside research trials.',
    precautionsTr: [
      'Yüksek CRP saptanan depresyon hastasına "kronik inflamasyonunuz var" diyerek NSAİİ eklemek GİS kanama, hipertansiyon ve böbrek hasarı riski yaratır',
      'Yüksek CRP değeri görüldüğünde daima akut enfeksiyon ve otoimmünite ekarte edilmelidir'
    ],
    precautionsEn: [
      'Adding NSAIDs to SSRIs for unvalidated "inflammatory depression" harms GI, renal, and cardiovascular safety',
      'Always exclude infection or autoimmune flare before attributing elevated CRP to depression'
    ],
    monitoringTr:
      'Klinik belirti yanıtı, eşlik eden metabolik risk faktörleri ve varsa şüpheli inflamasyon kaynağının takibi.',
    monitoringEn:
      'Track standard antidepressant response alongside sleep, weight, and resolution of any identified inflammatory condition.',
    referralTriggersTr: [
      'Açıklanamayan kalıcı yüksek CRP (>10 mg/L) veya sistemik inflamasyon bulguları (dahiliye/romatoloji)'
    ],
    referralTriggersEn: [
      'Unexplained persistent CRP >10 mg/L or systemic inflammatory signs (internal medicine/rheumatology)'
    ],
    specialPopulationsTr:
      'İnterferon tedavisi başlanan hastalarda bazal depresyon taraması ve yüksek riskte profilaktik/erken SSRI takibi klinik olarak değerlidir.',
    specialPopulationsEn:
      'Patients initiating interferon-alpha benefit from baseline mood screening and close psychiatric monitoring.',
    clinicalPearlsTr: [
      'Depresyon ve CRP ilişkisi bilimsel açıdan heyecan verici olsa da pratikte yüksek CRP gördüğünüzde ilk düşüneceğiniz şey enfeksiyon, uyku apnesi veya metabolik obezitedir; rutin anti-inflamatuar reçetelemek kanıta dayalı değildir.',
      'Klozapinin ilk 4–8 haftasında açıklanamayan CRP artışı miyokarditin en erken uyarı işaretidir.'
    ],
    clinicalPearlsEn: [
      'Distinguish translational cytokine hypotheses from clinical readiness: elevated CRP in depression usually warrants checking OSA, obesity, or infection rather than prescribing anti-inflammatories.',
      'During weeks 1–8 of clozapine, rising CRP is an early alert for myocarditis.'
    ],
    connections: [
      buildLabAtlasLink('crp', 'crp', 'crp', 'LabAtlas: CRP', 'LabAtlas: CRP'),
      buildDisorderLink('mdd', 'Tanı: Majör Depresyon', 'Disorder: Major Depression')
    ],
    references: [
      'Miller AH, Raison CL. The role of inflammation in depression: from evolutionary imperative to modern treatment target. Nat Rev Immunol.',
      'CANMAT 2023 / NICE NG222 Clinical Guidelines for Depression in Adults.'
    ]
  }),

  // 38. Infectious Diseases
  buildTopic({
    id: 'infectious-diseases',
    definitionTr:
      'Gizli bakteriyel enfeksiyonlara (İYE, pnömoni, sepsis) ikincil akut deliryum, klozapin kullananlarda ateşli enfeksiyon sırasında gelişen ani CYP1A2 ilaç toksisitesi ve HIV, viral hepatit veya nörosifiliz gibi kronik enfeksiyonların nöropsikiyatrik boyutlarıdır.',
    definitionEn:
      'Neuropsychiatric intersection of infectious diseases: occult infections precipitating acute delirium, febrile CYP1A2 inhibition causing acute clozapine toxicity, and chronic infections (HIV, viral hepatitis, neurosyphilis).',
    evidenceSummaryTr:
      'Akut enfeksiyon/sepsisin özellikle yaşlılarda deliryumun önde gelen doğrudan nedeni olduğu, akut ateşli enfeksiyonda salınan sitokinlerin CYP1A2 aktivitesini %50’ye kadar baskılayarak klozapin plazma düzeyini toksik seviyelere sıçratabildiği ve ritonavir/kobisistat içeren HIV rejimlerinin pek çok psikotropun metabolizmasını dramatik biçimde inhibe ettiği kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Occult infections directly precipitate delirium; acute febrile/inflammatory states suppress CYP1A2 and can trigger sudden life-threatening clozapine toxicity; and pharmacokinetic boosters (ritonavir, cobicistat) strongly inhibit CYP3A4/2D6 psychotropic clearance.',
    evidenceLimitationsTr:
      'Yaşlı kadınlarda tek başına semptomsuz bakteriüri sık görüldüğünden diğer nedenler araştırılmadan yalnızca pozitif idrar kültürüne dayanarak "İYE deliryumu" etiketi yapıştırmaktan kaçınılmalıdır.',
    evidenceLimitationsEn:
      'Asymptomatic bacteriuria is common in older adults; avoid prematurely attributing delirium to a positive urine culture without evaluating hydration, drugs, and systemic infection signs.',
    pathophysiologyTr:
      'Enfeksiyonlarda artan IL-6/CRP hepatik CYP1A2 ve CYP3A4 ekspresyonunu hızla down-regüle eder (klozapin/teofilin toksisitesi); santral nöroinvazyon (HIV, sifiliz, HSV) ise doğrudan kortikal-subkortikal harabiyet yapar.',
    pathophysiologyEn:
      'Inflammatory cytokines acutely down-regulate hepatic CYP1A2 (spiking clozapine levels), while direct CNS infections (HIV, neurosyphilis, HSV) induce neurocognitive and psychotic syndromes.',
    psychiatricPresentationTr:
      'Akut deliryum (özellikle yaşlıda hipoaktif konfüzyon), klozapin hastasında ani aşırı sedasyon/hipersalivasyon/miyoklonus, HIV ilişkili apati/bilişsel yavaşlama veya nörosifilizde progresif kişilik değişimi/psikoz.',
    psychiatricPresentationEn:
      'Acute delirium, sudden clozapine oversedation/myoclonus during fever, HIV-associated neurocognitive disorder, or neurosyphilis personality/psychotic change.',
    organicDifferentialsTr: [
      'Üriner sistem enfeksiyonu, pnömoni, selülit veya bakteriyemi/sepsis',
      'Klozapin toksisitesi (enfeksiyon sırasında sigaranın da bırakılmasıyla CYP1A2 çift baskılanır!)',
      'Viral/bakteriyel menenjit-ensefalit, nörosifiliz, HIV ensefalopatisi'
    ],
    organicDifferentialsEn: [
      'UTI, pneumonia, or early sepsis',
      'Acute clozapine toxicity triggered by febrile infection (and abrupt smoking cessation in hospital)',
      'Viral encephalitis, neurosyphilis, or HIV neurocognitive disorder'
    ],
    redFlagsTr: [
      'Ateş + ense sertliği + bilinç bulanıklığı (acil LP/BT ve ampirik antimikrobiyal tedavi)',
      'Klozapin alan hastada >38°C ateş, CRP yükselmesi veya yeni aşırı sedasyon/hipotansiyon/miyoklonus (acil klozapin düzeyi, troponin, CRP, ANC ve geçici doz azaltımı/durdurma!)'
    ],
    redFlagsEn: [
      'Fever with meningismus or rapid mental decline (urgent CNS infection workup)',
      'Fever >38°C, rising CRP, or sudden oversedation/myoclonus on clozapine (check clozapine level, ANC, CRP, troponin; consider temporary 50% dose reduction)'
    ],
    recommendedWorkupTr: [
      'Vital bulgular, CBC + ANC, CRP, kan/idrar kültürleri ve akciğer grafisi',
      'Klozapin hastasında enfeksiyon varsa plazma klozapin düzeyi ve troponin/EKG',
      'Atipik demans/psikozda klinik risk varsa sifiliz (RPR/TPHA), HIV ve hepatit B/C serolojisi'
    ],
    recommendedWorkupEn: [
      'Vitals, CBC/ANC, CRP, urinalysis/cultures, and chest imaging',
      'Plasma clozapine level and troponin/CRP if febrile on clozapine',
      'Syphilis (RPR/TPPA), HIV, and viral hepatitis screening when clinically indicated'
    ],
    psychopharmacologyConsiderationsTr:
      'Klozapin alan hastada ciddi ateşli enfeksiyon geliştiğinde klozapin düzeyinin toksik sıçramasını (ve hastane yatışında sigaranın kesilmesine bağlı ek artışı) önlemek için yakın klinik takip ve sıklıkla geçici %30–50 doz azaltımı + plazma düzeyi ölçümü gerekir. Antiretroviral (ritonavir/kobisistat) alanlarda ketiapin, lurasidon ve pimozid kontrendikedir; sertralin/essitalopram genellikle dikkatli etkileşim kontrolüyle tercih edilir. Efavirenz vivid rüyalar, depresyon ve suisidalite yapabilir. Linezolid güçlü geri dönüşümlü MAOİ olduğundan SSRI/SNRI/TSA ile serotonin sendromu riski taşır!',
    psychopharmacologyConsiderationsEn:
      'During febrile infection in clozapine patients, monitor closely for toxicity and often halve clozapine dose temporarily while checking trough levels. With ritonavir/cobicistat HIV boosters, quetiapine and lurasidone are contraindicated due to extreme CYP3A4 elevation. Remember linezolid is an MAOI (serotonin syndrome risk with SSRIs/SNRIs).',
    precautionsTr: [
      'Linezolid antibiyotiği başlanacak psikiyatri hastalarında SSRI/SNRI kesimi veya alternatif antibiyotik enfeksiyon hastalıklarıyla acil koordine edilmelidir',
      'Rifampisin güçlü CYP/UGT indükleyicisidir; neredeyse tüm psikotrop düzeylerini dramatik düşürür'
    ],
    precautionsEn: [
      'Screen strictly for linezolid + serotonergic antidepressant serotonin toxicity',
      'Rifampin profoundly lowers levels of most antidepressants, antipsychotics, and methadone'
    ],
    monitoringTr:
      'Ateş/CRP gerileyene kadar günlük klozapin toksisite muayenesi, ANC ve enfeksiyon tedavisi yanıtı.',
    monitoringEn:
      'Daily clozapine toxicity assessment until infection/CRP resolves; verify drug interactions with antimicrobials/antiretrovirals.',
    referralTriggersTr: [
      'Sepsis, CNS enfeksiyonu veya antibiyotik/ART ilaç etkileşimi (enfeksiyon hastalıkları)'
    ],
    referralTriggersEn: [
      'Suspected sepsis, CNS infection, or complex HIV/HCV regimen interactions (infectious diseases)'
    ],
    specialPopulationsTr:
      'HIV+ hastalarda depresyon ve kognitif bozukluk ART uyumunu belirleyen başlıca faktördür; efavirenz kaynaklı psikiyatrik yan etkiler integrase inhibitörü temelli rejimlere geçişle düzelebilir.',
    specialPopulationsEn:
      'Efavirenz-related nightmares, depression, and suicidality often resolve upon switching to integrase-inhibitor-based HIV regimens.',
    clinicalPearlsTr: [
      'Klozapin hastası zatürre olup hastaneye yattığında hem CRP/IL-6 artışı hem de sigarayı bırakması CYP1A2’yi çift taraflı kapatarak günler içinde ölümcül klozapin toksisitesi yapabilir.',
      'Antibiyotik listesinde "linezolid" gördüğünüz an hastanın SSRI/SNRI listesini kontrol edin — linezolid bir MAO inhibitörüdür!'
    ],
    clinicalPearlsEn: [
      'Febrile infection PLUS hospital smoking cessation creates a "double-hit" CYP1A2 shutdown that can double or triple clozapine levels within days.',
      'Linezolid is a potent reversible MAOI — co-prescribing with SSRIs/SNRIs risks serotonin syndrome.'
    ],
    connections: [
      buildLabAtlasLink('clozapine', 'klozapin-duzeyi', 'clozapine-level', 'LabAtlas: Klozapin TDM', 'LabAtlas: Clozapine TDM'),
      buildLabAtlasLink('crp', 'crp', 'crp', 'LabAtlas: CRP', 'LabAtlas: CRP'),
      buildLabAtlasLink('wbc', 'lokosit-wbc', 'white-blood-cell-count', 'LabAtlas: WBC', 'LabAtlas: WBC')
    ],
    references: [
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Clozapine Infection & HIV Interactions.',
      'University of Liverpool HIV Drug Interactions Database.'
    ]
  }),

  // 39. Oncology & Psycho-Oncology
  buildTopic({
    id: 'psycho-oncology',
    definitionTr:
      'Kanser tanısı, tedavisi ve palyatif süreçlerde gelişen depresyon, uyum/anksiyete bozuklukları, kemoterapi ilişkili deliryum/yorgunluk ve özellikle tamoksifen-CYP2D6 başta olmak üzere onkolojik ilaç etkileşimlerinin yönetimidir.',
    definitionEn:
      'Psychiatric care in oncology spanning adjustment, depression, cancer-related fatigue, CNS metastasis/chemo delirium, and critical pharmacokinetic interactions — notably tamoxifen-CYP2D6 bioactivation.',
    evidenceSummaryTr:
      'Paroksetin ve fluoksetinin güçlü CYP2D6 inhibisyonu yaparak tamoksifenin aktif metaboliti endoksifene dönüşümünü belirgin şekilde azalttığı farmakokinetik çalışmalarla kanıtlanmıştır; bu nedenle tamoksifen kullanan hastalarda zayıf CYP2D6 inhibitörleri (venlafaksin, desvenlafaksin, essitalopram, sitalopram, mirtazapin) önerilir.',
    evidenceSummaryEn:
      'Potent CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion) markedly reduce conversion of tamoxifen to active endoxifen; weak CYP2D6 inhibitors (venlafaxine, escitalopram, citalopram, mirtazapine) are strongly preferred in tamoxifen-treated breast cancer.',
    evidenceLimitationsTr:
      'Gözlemsel meme kanseri sağkalım çalışmalarında paroksetin vs diğer SSRI farklarına dair sonuçlar kısmen heterojen olsa da farmakolojik güvence ilkesi gereği güçlü CYP2D6 inhibitörlerinden kaçınma standarttır.',
    evidenceLimitationsEn:
      'While observational breast cancer recurrence studies show mixed magnitudes, clinical guidelines consistently avoid strong CYP2D6 inhibitors during tamoxifen therapy whenever safe alternatives exist.',
    pathophysiologyTr:
      'Tamoksifen CYP2D6 aracılığıyla endoksifene dönüşen bir ön ilaçtır. Ayrıca kemoterapi sitokinleri, steroid premedikasyonları, beyin metastazları, paraneoplastik hiperkalsemi/SIADH ve ağrı psikiyatrik semptom üretir.',
    pathophysiologyEn:
      'Tamoxifen requires CYP2D6 bioactivation to endoxifen; additionally, paraneoplastic hypercalcemia/SIADH, corticosteroids, CNS metastases, and pain precipitate psychiatric syndromes.',
    psychiatricPresentationTr:
      'Tanı şoku, varoluşsal kaygı, klinik depresyon (anhedoni, değersizlik — normal kederle ayrılmalı), kanser yorgunluğu, steroid uykusuzluğu/ajitasyonu, kemobeyin ("chemo brain") ve deliryum.',
    psychiatricPresentationEn:
      'Distress, existential anxiety, major depression (distinguished from normal grief via pervasive anhedonia/hopelessness), steroid insomnia, cancer fatigue, and delirium.',
    organicDifferentialsTr: [
      'Beyin metastazı veya leptomeningeal tutulum',
      'Paraneoplastik hiperkalsemi (PTHrP) veya küçük hücreli akciğer kanseri SIADH hiponatremisi',
      'Kemoterapi (ifosfamid ensefalopatisi), yüksek doz deksametazon psikozu, anemi ve hipotiroidizm (immün kontrol noktası inhibitörleri!)'
    ],
    organicDifferentialsEn: [
      'Brain metastases or leptomeningeal disease',
      'Paraneoplastic hypercalcemia or tumor-associated SIADH',
      'Corticosteroid psychosis, ifosfamide neurotoxicity, severe anemia, or checkpoint-inhibitor thyroiditis/hypophysitis'
    ],
    redFlagsTr: [
      'Yeni baş ağrısı, fokal defisit, nöbet veya ani kişilik/biliş değişikliği (acil beyin MR — metastaz/kanama)',
      'Kanser hastasında intihar düşüncesi veya kontrolsüz ağrı'
    ],
    redFlagsEn: [
      'New headache, focal deficit, seizures, or acute personality shift (urgent brain MRI for metastasis)',
      'Active suicidal ideation or uncontrolled cancer pain'
    ],
    recommendedWorkupTr: [
      'TSH/sT4 (özellikle immünoterapi/radyoterapi alanlarda), kalsiyum/albümin, Na+, CBC ve karaciğer/böbrek fonksiyonları',
      'Onkoloji protokolündeki tüm ajanlar (tamoksifen, prokarbazin, TKİ’ler, deksametazon, antiemetikler — ondansetron/metoklopramid)',
      'Distress termometresi + yapılandırılmış depresyon görüşmesi'
    ],
    recommendedWorkupEn: [
      'TSH/fT4 (essential on immune checkpoint inhibitors), calcium/albumin, sodium, CBC, and LFTs/eGFR',
      'Full oncology drug audit (tamoxifen, procarbazine, TKIs, dexamethasone, antiemetics)',
      'Distress and depression interview focusing on cognitive-affective signs'
    ],
    psychopharmacologyConsiderationsTr:
      'Tamoksifen alanlarda: Venlafaksin (aynı zamanda sıcak basmasını azaltır!), essitalopram, sitalopram veya mirtazapin (iştahsızlık/bulantı/uykusuzluk varsa çok yararlı) tercih edin; paroksetin, fluoksetin, bupropion ve duloksetinden (orta CYP2D6 inhibitörü) kaçının. Prokarbazin zayıf bir MAOİ olduğundan serotonerjik/tiramin etkileşimine dikkat edin. Bulantı önleyici olarak sık kullanılan metoklopramid EPS/akatizi, ondansetron ise QTc uzaması ekler. İştah kaybı ve ağrı/uykusuzlukta düşük doz mirtazapin pratik avantaj sağlar.',
    psychopharmacologyConsiderationsEn:
      'On tamoxifen: choose venlafaxine (also relieves hot flashes), escitalopram, citalopram, or mirtazapine (aids appetite, sleep, and nausea); avoid paroxetine, fluoxetine, bupropion, and duloxetine. Watch procarbazine (MAOI activity) and stacked QTc risks with ondansetron/TKIs.',
    precautionsTr: [
      'Trombositopeni (<50.000/mm³) veya mukozit/GİS kanaması olan kemoterapi hastalarında SSRI kanama riski tartılmalıdır',
      'Yüksek doz antiemetik + SSRI + ondansetron/metoklopramid kombinasyonunda QTc ve akatizi izlenmelidir'
    ],
    precautionsEn: [
      'Weigh SSRI bleeding risk in chemotherapy-induced thrombocytopenia',
      'Monitor for akathisia with prochlorperazine/metoclopramide antiemetics and QTc with ondansetron'
    ],
    monitoringTr:
      'Kemoterapi döngüleri boyunca kilo, kan sayımı, ağrı, uyku, steroid kaynaklı duygudurum ve duygusal destek.',
    monitoringEn:
      'Align follow-ups with oncology cycles, tracking mood, sleep, steroid reactions, CBC, and electrolytes.',
    referralTriggersTr: [
      'Yeni nörolojik bulgu, deliryum veya refrakter kanser ağrısı (onkoloji + palyatif bakım)'
    ],
    referralTriggersEn: [
      'Neurological symptoms, delirium, or complex palliative symptom burden'
    ],
    specialPopulationsTr:
      'İmmün kontrol noktası inhibitörleri (nivolumab, pembrolizumab) tiroidit, hipofizit (santral adrenal yetmezlik) ve nadiren otoimmün ensefalit yapabilir; onkoloji hastasındaki ani yorgunlukta kortizol ve TSH bakılmalıdır.',
    specialPopulationsEn:
      'Immune checkpoint inhibitors can trigger thyroiditis, hypophysitis (secondary adrenal insufficiency), and autoimmune encephalitis — always check TSH and AM cortisol in new fatigue.',
    clinicalPearlsTr: [
      'Meme kanseri hastası tamoksifen ve paroksetin/fluoksetin birlikte alıyorsa meme kanseri nüksünden korunma etkinliğini korumak için onkoloji ile koordineli şekilde venlafaksin veya essitaloprama geçin.',
      'Kanser hastasında yorgunluk ve kilo kaybı fiziksel hastalıktan da gelebilir; depresyon tanısı için ümitsizlik, suçluluk ve anhedoniye odaklanın.'
    ],
    clinicalPearlsEn: [
      'In breast cancer patients taking tamoxifen, switch paroxetine or fluoxetine to venlafaxine, escitalopram, or mirtazapine to preserve endoxifen activation.',
      'Venlafaxine treats both depression and tamoxifen-associated vasomotor hot flashes.'
    ],
    connections: [
      buildLabAtlasLink('calcium', 'kalsiyum', 'calcium', 'LabAtlas: Kalsiyum', 'LabAtlas: Calcium'),
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH', 'LabAtlas: TSH'),
      buildPrescribingLink('mirtazapine', 'Reçeteleme Asistanı: Mirtazapin', 'Prescribing Assistant: Mirtazapine')
    ],
    references: [
      'ASCO Guideline Update: Management of Anxiety and Depression in Adult Survivors of Cancer.',
      'Goetz MP, et al. Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6 and Tamoxifen Therapy.'
    ]
  }),

  // 40. Delirium & Systemic Medical Differential Diagnosis
  buildTopic({
    id: 'delirium-systemic-ddx',
    definitionTr:
      'Saatler-günler içinde akut başlayan ve gün içinde dalgalanma gösteren dikkat, farkındalık ve bilişsel bozukluk sendromudur; altında mutlaka hipoksi, metabolik/elektrolit bozukluğu, enfeksiyon, organ yetmezliği, ilaç toksisitesi veya yoksunluk gibi tıbbi bir neden aranması gereken acildir.',
    definitionEn:
      'Acute, fluctuating neurocognitive emergency characterized by impaired attention and awareness, always signaling an underlying medical, metabolic, infectious, toxic, or withdrawal etiology until proven otherwise.',
    evidenceSummaryTr:
      'Deliryumun altta yatan medikal neden düzeltilmeden iyileşmeyeceği, hastane mortalitesini ve demans riskini bağımsız artırdığı, çok bileşenli non-farmakolojik önlemlerin (oryantasyon, gözlük/işitme cihazı, erken mobilizasyon, uyku koruması) en güçlü kanıta sahip olduğu ve rutin antipsikotik kullanımının yalnızca hastanın/çevrenin güvenliğini tehdit eden ağır ajitasyonda kısa süreli düşünülebileceği (hipoaktif deliryumda yararsız olduğu) yüksek kaliteli çalışmalarla kanıtlanmıştır.',
    evidenceSummaryEn:
      'Delirium demands rapid medical etiology reversal and independently increases mortality and dementia progression; multicomponent non-pharmacological care is first-line, while antipsychotics do NOT shorten delirium duration (MIND-USA) and are reserved strictly for severe safety-threatening agitation.',
    evidenceLimitationsTr:
      'Hipoaktif deliryum (sakin, uykulu, içe kapanık) hiperaktif deliryuma göre daha sık görülür ve en çok atlanan formdur; yaşlılarda sıklıkla "depresyon" sanılır.',
    evidenceLimitationsEn:
      'Hypoactive delirium is more prevalent than agitated delirium and is frequently missed or misdiagnosed as depression in hospital wards.',
    pathophysiologyTr:
      'Serebral oksidatif metabolizma yetmezliği, kolinerjik eksiklik, dopaminerjik fazlalık, GABA/glutamat dengesizliği ve sistemik nöroinflamasyon geniş kortiko-subkortikal dikkat ağlarını bozar.',
    pathophysiologyEn:
      'Acute failure of cholinergic transmission, dopaminergic excess, impaired cerebral energy metabolism, and systemic neuroinflammation disrupt frontoparietal attention networks.',
    psychiatricPresentationTr:
      'Akut başlangıçlı dikkat sürdürememe, akşamüstü kötüleşme ("sundowning"), dezoryantasyon, uyku-uyanıklık tersinmesi, görsel halüsinasyonlar, paranoid yanlış yorumlamalar, hiperaktif ajitasyon veya hipoaktif apati.',
    psychiatricPresentationEn:
      'Acute inattention, fluctuating alertness ("sundowning"), sleep-wake inversion, visual hallucinations, paranoid misidentifications, and hyperactive, hypoactive, or mixed motor phenotypes.',
    organicDifferentialsTr: [
      'I WATCH DEATH / DELIRIUM sistematik listesi: Enfeksiyon, yoksunluk (alkol/benzodiazepin), akut metabolik (Na+, Ca2+, glukoz, üremi, hepatik), travma/subdural, hipoksi, vitamin eksikliği (tiamin/Wernicke, B12), endokrin, akut vasküler (inme/MI), toksinler/antikolinerjik yük, ağır metaller/idrar retansiyonu-fekal impaksiyon'
    ],
    organicDifferentialsEn: [
      'Systemic screen: Infection/sepsis, Withdrawal (alcohol/benzodiazepines), Acute metabolic (hypoxia, hypoglycemia, hyponatremia, hypercalcemia, uremia, hepatic encephalopathy), Trauma/stroke, CNS pathology, Anticholinergic/opioid/sedative drug burden, Urinary retention / fecal impaction'
    ],
    redFlagsTr: [
      'Hipoksi (SpO2 düşüklüğü), hipoglisemi, ateş/hipotansiyon, fokal nörolojik bulgu veya alkol/benzodiazepin yoksunluğu titremesi (ACİL müdahale!)',
      'Wernicke üçlüsü riski (malnütrisyon/alkol + konfüzyon -> hemen parenteral tiamin!)'
    ],
    redFlagsEn: [
      'Hypoxia, hypoglycemia, hemodynamic instability, focal deficits, or alcohol/sedative withdrawal (IMMEDIATE emergency intervention)',
      'Malnutrition/alcohol + acute confusion (give urgent parenteral thiamine for potential Wernicke encephalopathy)'
    ],
    recommendedWorkupTr: [
      'Vital bulgular + SpO2 + Acil Kapiller Glukoz (ilk 5 dakikada!)',
      'CBC, Elektrolitler (Na+, K+, Ca2+, Mg2+, PO4), Kreatinin/eGFR, AST/ALT/Bilirubin/Amonyak, TSH, idrar tetkiki, CRP ve EKG (QTc)',
      'Son 2 haftada başlanan/kesilen tüm ilaçlar (özellikle antikolinerjikler, opioidler, steroidler, benzodiazepinler, gabapentinoidler)'
    ],
    recommendedWorkupEn: [
      'Immediate vitals, pulse oximetry, and point-of-care glucose',
      'CBC, full metabolic panel (Na+, K+, Ca2+, Mg2+, SCr/BUN, LFTs), urinalysis, CRP, TSH, and ECG (QTc)',
      'Complete 14-day medication/withdrawal audit (anticholinergics, opioids, benzodiazepines, steroids, gabapentinoids)'
    ],
    psychopharmacologyConsiderationsTr:
      'Öncelikli adım nedene yönelik tıbbi düzeltme + antikolinerjik/sedatif ajanların kesilmesi + non-farmakolojik reoryantasyondur. Benzodiazepinler YALNIZCA alkol veya sedatif-hipnotik yoksunluğu (veya katatoni/Parkinson nöroleptik intoleransı) endikasyonlarında kullanılır; diğer tüm deliryum tiplerinde deliryumu ağırlaştırır. Aşırı tehlikeli ajitasyon non-farmakolojik yollarla yatışmıyorsa QTc ve Parkinson/DLB dışlandıktan sonra en düşük etkin dozda haloperidol veya ketiapin/olanzapin çok kısa süreli düşünülür ve taburculukta kesilir.',
    psychopharmacologyConsiderationsEn:
      'Reverse underlying medical causes, strip anticholinergic/deliriogenic drugs, and apply non-pharmacologic orientation/sleep care. Reserve benzodiazepines strictly for alcohol/sedative withdrawal (they worsen non-withdrawal delirium). Use short-term low-dose antipsychotics only after QTc/DLB checks when severe agitation threatens safety — discontinue promptly upon resolution.',
    precautionsTr: [
      'Hipoaktif deliryumda antipsikotik verilmez',
      'Fiziksel tespit yalnızca son çare ve kısa süreli uygulanmalı; ajitasyonu ve yaralanma riskini artırabilir',
      'Taburculukta akut deliryum için başlanan antipsikotiğin "unutularak devam ettirilmesi" önlenmelidir'
    ],
    precautionsEn: [
      'Do NOT prescribe antipsychotics for hypoactive delirium',
      'Always establish a stop date for any PRN/short-term antipsychotic started during hospital delirium'
    ],
    monitoringTr:
      'CAM (Confusion Assessment Method) / 4AT ile vardiya bazlı dikkat/farkındalık takibi, hidrasyon, bağırsak/mesane çıkışı ve QTc.',
    monitoringEn:
      'Serial attention checks (CAM / 4AT), hydration, bowel/bladder clearance, and QTc monitoring.',
    referralTriggersTr: [
      'Tüm akut deliryum olguları acil tıbbi etiyoloji değerlendirmesi gerektirir'
    ],
    referralTriggersEn: [
      'Every acute delirium presentation requires urgent medical etiology investigation'
    ],
    specialPopulationsTr:
      'Demans zemininde gelişen deliryum ("delirium superimposed on dementia") tanınması en zor tablodur; hastanın bazalini bilen yakınından "dün nasıldı, bugün ne değişti?" sorusu anahtardır.',
    specialPopulationsEn:
      'For delirium superimposed on dementia, obtaining the 24–48h cognitive baseline from family/caregivers is diagnostic.',
    clinicalPearlsTr: [
      'Akut psikotik/konfüzyonel hastada "psikiyatrik hastadır" diyerek SpO2, glukoz ve ateşe bakmadan sevk etmek ölümcül tıbbi nedenleri (hipoksi, hipoglisemi, sepsis) atlamaya yol açar.',
      'Yaşlı hastada idrar retansiyonu ve fekal impaksiyon bile tek başına şiddetli ajite deliryum tetikleyebilir.'
    ],
    clinicalPearlsEn: [
      'Never clear a newly confused patient as "purely psychiatric" without checking SpO2, capillary glucose, vitals, and recent medications.',
      'Urinary retention and fecal impaction are classic, rapidly reversible causes of acute hospital agitation in older adults.'
    ],
    connections: [
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum', 'LabAtlas: Sodium'),
      buildLabAtlasLink('glucose', 'glukoz', 'glucose', 'LabAtlas: Glukoz', 'LabAtlas: Glucose'),
      buildLabAtlasLink('creatinine', 'kreatinin', 'creatinine', 'LabAtlas: Kreatinin', 'LabAtlas: Creatinine'),
      buildExistingCalcLink('qtc', 'Mevcut Araç: QTc Hesaplayıcı', 'Existing Tool: QTc Calculator')
    ],
    references: [
      'NICE Guideline CG103: Delirium: Prevention, Diagnosis and Management.',
      'Girard TD, et al. Haloperidol and Ziprasidone for Treatment of Delirium in Critical Illness (MIND-USA). N Engl J Med.'
    ]
  })
];
