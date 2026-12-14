// src/data/medPsychNexusMeta.ts
// Lightweight metadata index for all 40 MedPsych Nexus topics (routing, SEO, category tabs, search).

import { deriveClinicalPublicationGate } from '../types';
import type {
  EvidenceRelationshipClass,
  MedPsychCategoryId,
  MedPsychMetaItem
} from './medPsychNexusTypes';

const gate = () =>
  deriveClinicalPublicationGate({
    trCompleteness: 'complete',
    enCompleteness: 'complete',
    sourceVerified: true,
    clinicalReviewStatus: 'pending_physician_review',
    licensingStatus: 'open_academic'
  });

type RawMedPsychMeta = [
  id: string,
  trSlug: string,
  enSlug: string,
  category: MedPsychCategoryId,
  titleTr: string,
  titleEn: string,
  shortSummaryTr: string,
  shortSummaryEn: string,
  keywordsTr: string[],
  keywordsEn: string[],
  evidenceClass: EvidenceRelationshipClass
];

const RAW_MEDPSYCH_META: RawMedPsychMeta[] = [
  // 1. Endocrinology & Metabolism (8)
  [
    'hypothyroidism',
    'hipotiroidi',
    'hypothyroidism',
    'endocrinology_metabolism',
    'Hipotiroidi ve Duygudurum / Bilişsel Bozukluklar',
    'Hypothyroidism & Mood / Cognitive Syndromes',
    'Depresyon, psikomotor yavaşlama, bilişsel sis ve lityum/ketiapin ilişkili tiroid hipofonksiyonunun klinik ayrımı.',
    'Clinical differentiation of depression, psychomotor slowing, cognitive fog, and lithium/quetiapine-associated hypothyroidism.',
    ['hipotiroidi', 'TSH', 'lityum', 'depresyon', 'miksedem'],
    ['hypothyroidism', 'TSH', 'lithium', 'depression', 'myxedema'],
    'direct_causal_organic'
  ],
  [
    'hyperthyroidism',
    'hipertiroidi',
    'hyperthyroidism',
    'endocrinology_metabolism',
    'Hipertiroidi, Anksiyete, Mani ve Yaşlılıkta Apatetik Tirotoksikoz',
    'Hyperthyroidism, Anxiety, Mania & Apathetic Thyrotoxicosis',
    'Panik atak, ajitasyon, uyku azalması ve mani taklidi ile yaşlılarda atipik depresif prezentasyonun tanınması.',
    'Recognizing thyrotoxic mimics of panic, agitation, mania, and apathetic depressive presentations in older adults.',
    ['hipertiroidi', 'tirotoksikoz', 'panik', 'mani', 'Graves'],
    ['hyperthyroidism', 'thyrotoxicosis', 'panic', 'mania', 'Graves'],
    'direct_causal_organic'
  ],
  [
    'diabetes-mellitus',
    'diyabetes-mellitus',
    'diabetes-mellitus',
    'endocrinology_metabolism',
    'Diyabetes Mellitus, Depresyon ve Antipsikotik Metabolik Risk',
    'Diabetes Mellitus, Depression & Antipsychotic Metabolic Risk',
    'Çift yönlü depresyon-diyabet yükü, hipoglisemik deliryum/panik dışlanması ve SGA hiperglisemi gözetimi.',
    'Bidirectional depression-diabetes burden, excluding hypoglycemic delirium/panic, and monitoring SGA-related dysglycemia.',
    ['diyabet', 'HbA1c', 'glukoz', 'olanzapin', 'klozapin', 'hipoglisemi'],
    ['diabetes', 'HbA1c', 'glucose', 'olanzapine', 'clozapine', 'hypoglycemia'],
    'bidirectional_clinical'
  ],
  [
    'insulin-resistance',
    'insulin-direnci',
    'insulin-resistance',
    'endocrinology_metabolism',
    'İnsülin Direnci, Metabolik Sendrom ve Psikiyatrik Seyir',
    'Insulin Resistance, Metabolic Syndrome & Psychiatric Course',
    'Kardiometabolik risk, HOMA-IR yorumu, obezite/uyku apnesi eşlikçiliği ve tedavi direnci üzerine gözlemsel veriler.',
    'Cardiometabolic risk, HOMA-IR interpretation, comorbid sleep apnea, and observational links with mood course.',
    ['insülin direnci', 'HOMA-IR', 'metabolik sendrom'],
    ['insulin resistance', 'HOMA-IR', 'metabolic syndrome'],
    'observational_multifactorial'
  ],
  [
    'hyperprolactinemia',
    'hiperprolaktinemi',
    'hyperprolactinemia',
    'endocrinology_metabolism',
    'Hiperprolaktinemi: D2 Antagonizması vs Prolaktinoma',
    'Hyperprolactinemia: D2 Antagonism vs Prolactinoma',
    'Risperidon/paliperidon/amisülpirid kaynaklı prolaktin yüksekliği, amenore, galaktore, osteopeni ve hipofiz adenomu ayrımı.',
    'Distinguishing risperidone/paliperidone/amisulpride hyperprolactinemia from pituitary adenoma, plus bone and gonadal sequelae.',
    ['hiperprolaktinemi', 'prolaktin', 'risperidon', 'amisülpirid', 'galaktore'],
    ['hyperprolactinemia', 'prolactin', 'risperidone', 'amisulpride', 'galactorrhea'],
    'iatrogenic_and_systemic'
  ],
  [
    'cushing-syndrome',
    'cushing-sendromu',
    'cushing-syndrome',
    'endocrinology_metabolism',
    'Cushing Sendromu ve Glukokortikoid Nöropsikiyatrisi',
    'Cushing Syndrome & Glucocorticoid Neuropsychiatry',
    'Endojen hiperkortizolizm ve ekzojen steroidlere bağlı depresyon, mani, psikoz ve bilişsel bozulma.',
    'Depression, mania, psychosis, and cognitive impairment driven by endogenous hypercortisolism or exogenous corticosteroids.',
    ['Cushing', 'kortizol', 'steroid psikozu', 'hiperkortizolizm'],
    ['Cushing', 'cortisol', 'steroid psychosis', 'hypercortisolism'],
    'direct_causal_organic'
  ],
  [
    'adrenal-insufficiency',
    'adrenal-yetmezlik',
    'adrenal-insufficiency',
    'endocrinology_metabolism',
    'Adrenal Yetmezlik (Addison) ve Psikiyatrik Yanlış Tanı Riski',
    'Adrenal Insufficiency (Addison Disease) & Misdiagnosis Risk',
    'Ağır yorgunluk, anoreksi, ortostatik hipotansiyon, hiponatremi ve psikomotor yavaşlamanın depresyon veya anoreksiya sanılması.',
    'Severe fatigue, weight loss, orthostasis, and hyponatremia masquerading as depression, somatization, or anorexia nervosa.',
    ['adrenal yetmezlik', 'Addison', 'kortizol', 'hiponatremi'],
    ['adrenal insufficiency', 'Addison', 'cortisol', 'hyponatremia'],
    'direct_causal_organic'
  ],
  [
    'pcos',
    'pkos',
    'pcos',
    'endocrinology_metabolism',
    'Polikistik Over Sendromu (PKOS), Valproat ve Ruh Sağlığı',
    'Polycystic Ovary Syndrome (PCOS), Valproate & Mental Health',
    'Depresyon/anksiyete komorbiditesi, hiperandrojenizm, insülin direnci ve valproatın üreme-endokrin etkileri.',
    'Comorbid mood/anxiety burden, hyperandrogenism, insulin resistance, and reproductive-endocrine effects of valproate.',
    ['PKOS', 'valproat', 'hiperandrojenizm', 'insülin direnci'],
    ['PCOS', 'valproate', 'hyperandrogenism', 'insulin resistance'],
    'bidirectional_clinical'
  ],

  // 2. Cardiovascular Medicine (5)
  [
    'hypertension',
    'hipertansiyon',
    'hypertension',
    'cardiovascular',
    'Hipertansiyon, SNRI/Stimülanlar ve MAOİ Etkileşimleri',
    'Hypertension, SNRIs/Stimulants & MAOI Interactions',
    'Venlafaksin/duloksetin, stimülanlar, bupropion ve MAOİ tiramin krizinde kan basıncı yönetimi ve beyaz önlük anksiyetesi.',
    'Blood pressure management with SNRIs, stimulants, bupropion, MAOI tyramine crises, and anxiety-related BP spikes.',
    ['hipertansiyon', 'venlafaksin', 'stimülan', 'MAOİ', 'kan basıncı'],
    ['hypertension', 'venlafaxine', 'stimulants', 'MAOI', 'blood pressure'],
    'iatrogenic_and_systemic'
  ],
  [
    'arrhythmias-palpitations',
    'aritmiler-carpinti-anksiyete',
    'arrhythmias-palpitations-anxiety',
    'cardiovascular',
    'Aritmiler, Çarpıntı ve Panik Bozukluk Ayırıcı Tanısı',
    'Arrhythmias, Palpitations & Panic Disorder Differential',
    'SVT, atriyal fibrilasyon, POTS ve ventriküler ektopilerin panik ataktan ayrımı ve elektrokardiyografik kırmızı bayraklar.',
    'Separating SVT, atrial fibrillation, POTS, and ectopy from panic attacks using clinical history and ECG red flags.',
    ['aritmi', 'çarpıntı', 'panik', 'SVT', 'AF', 'POTS'],
    ['arrhythmia', 'palpitations', 'panic', 'SVT', 'atrial fibrillation', 'POTS'],
    'direct_causal_organic'
  ],
  [
    'qt-prolongation-psych',
    'qt-uzamasi-psikiyatri',
    'qt-prolongation-psychiatric-treatment',
    'cardiovascular',
    'QTc Uzaması, Torsades de Pointes ve Psikotrop Güvenliği',
    'QTc Prolongation, Torsades de Pointes & Psychotropic Safety',
    'Ziprasidon, haloperidol, sitalopram/essitalopram, TSA ve metadon kombinasyonlarında Fridericia QTc ve elektrolit koruması.',
    'Fridericia QTc surveillance and electrolyte correction with antipsychotics, citalopram/escitalopram, TCAs, and methadone.',
    ['QTc', 'torsades de pointes', 'haloperidol', 'sitalopram', 'potasyum'],
    ['QTc', 'torsades de pointes', 'haloperidol', 'citalopram', 'potassium'],
    'iatrogenic_and_systemic'
  ],
  [
    'orthostatic-hypotension-psych',
    'ortostatik-hipotansiyon-psikofarmakoloji',
    'orthostatic-hypotension-psychopharmacology',
    'cardiovascular',
    'Ortostatik Hipotansiyon, Senkop ve Alfa-1 Bloker Psikotroplar',
    'Orthostatic Hypotension, Syncope & Alpha-1 Blocking Psychotropics',
    'Klozapin, ketiapin, klorpromazin, trazodon ve TSA kaynaklı postüral düşüşler, yaşlıda düşme/kalça kırığı önleme.',
    'Postural hypotension and fall risk with clozapine, quetiapine, chlorpromazine, trazodone, and TCAs.',
    ['ortostatik hipotansiyon', 'senkop', 'klozapin', 'ketiapin', 'trazodon'],
    ['orthostatic hypotension', 'syncope', 'clozapine', 'quetiapine', 'trazodone'],
    'iatrogenic_and_systemic'
  ],
  [
    'cvd-depression',
    'kardiyovaskuler-hastalik-depresyon',
    'cardiovascular-disease-depression',
    'cardiovascular',
    'Kardiyovasküler Hastalık, İskemi ve Depresyon İlişkisi',
    'Cardiovascular Disease, Ischemia & Depression',
    'Miyokard enfarktüsü sonrası depresyon, SSRI antitrombosit kanama etkileşimleri (sertralin tercihleri) ve prognoz verileri.',
    'Post-MI depression, SSRI antiplatelet bleeding precautions, sertraline cardiovascular safety data, and prognostic impact.',
    ['kardiyovasküler', 'koroner arter', 'depresyon', 'sertralin'],
    ['cardiovascular disease', 'post-MI depression', 'sertraline', 'heart failure'],
    'bidirectional_clinical'
  ],

  // 3. Renal & Hepatic Medicine (5)
  [
    'ckd',
    'kronik-bobrek-hastaligi',
    'chronic-kidney-disease',
    'renal_hepatic',
    'Kronik Böbrek Hastalığı (KBH) ve Psikotrop Doz Ayarlaması',
    'Chronic Kidney Disease (CKD) & Psychotropic Dosing',
    'Lityum nefrotoksisitesi, gabapentin/pregabalin/paliperidon/sülpirid birikimi, CKD-EPI 2021 vs Cockcroft-Gault ve KBH depresyonu.',
    'Lithium nephrotoxicity, renal accumulation of gabapentinoids/paliperidone/amisulpride, and depression in CKD.',
    ['KBH', 'eGFR', 'kreatinin', 'lityum', 'nefrotoksisite'],
    ['CKD', 'eGFR', 'creatinine', 'lithium', 'nephrotoxicity'],
    'iatrogenic_and_systemic'
  ],
  [
    'uremia',
    'uremi',
    'uremia',
    'renal_hepatic',
    'Üremi ve Üremik Ensefalopati',
    'Uremia & Uremic Encephalopathy',
    'Azotemiye bağlı dikkat dalgalanması, apati, miyoklonus, asteriksis ve nöbet eşiği düşüklüğünün birincil psikozdan ayrımı.',
    'Fluctuating attention, apathy, myoclonus, asterixis, and lowered seizure threshold in uremic encephalopathy.',
    ['üremi', 'ensefalopati', 'BUN', 'asteriksis'],
    ['uremia', 'encephalopathy', 'BUN', 'asterixis'],
    'direct_causal_organic'
  ],
  [
    'dialysis',
    'diyaliz-psikiyatri',
    'dialysis-psychiatry',
    'renal_hepatic',
    'Hemodiyaliz / Periton Diyalizi ve Psikofarmakoloji',
    'Dialysis (HD/PD), Depression & Dialyzability of Psychotropics',
    'Diyaliz hastalarında yüksek depresyon/anksiyete yükü, lityum ve gabapentinoid diyaliz klirensi ve diyaliz sonrası doz zamanlaması.',
    'Psychotropic dialyzability (lithium, gabapentin, pregabalin), post-dialysis dosing, and depression management in ESKD.',
    ['diyaliz', 'hemodiyaliz', 'lityum', 'gabapentin'],
    ['dialysis', 'hemodialysis', 'lithium', 'gabapentin'],
    'iatrogenic_and_systemic'
  ],
  [
    'chronic-liver-disease',
    'kronik-karaciger-hastaligi',
    'chronic-liver-disease',
    'renal_hepatic',
    'Kronik Karaciğer Hastalığı, Siroz ve Psikotrop Seçimi',
    'Chronic Liver Disease, Cirrhosis & Psychotropic Selection',
    'Child-Pugh evresine göre hepatik klirens düşüşü, LOT benzodiazepin tercihi (lorazepam/oksazepam), valproat/agomelatin kaçınımı.',
    'Child-Pugh-guided hepatic clearance reduction, LOT benzodiazepines, and avoiding valproate/agomelatine/duloxetine in cirrhosis.',
    ['siroz', 'karaciğer', 'Child-Pugh', 'lorazepam', 'duloksetin'],
    ['cirrhosis', 'liver disease', 'Child-Pugh', 'lorazepam', 'duloxetine'],
    'iatrogenic_and_systemic'
  ],
  [
    'hepatic-encephalopathy',
    'hepatik-ensefalopati',
    'hepatic-encephalopathy',
    'renal_hepatic',
    'Hepatik Ensefalopati ve Hiperamonyemi',
    'Hepatic Encephalopathy & Valproate Hyperammonemia',
    'Uyku-uyanıklık tersinmesi, asteriksis ve sedatif/benzodiazepin presipitasyonu ile valproat ilişkili amonyak ensefalopatisi.',
    'Asterixis, sleep-wake reversal, benzodiazepine precipitation, and valproate-associated hyperammonemic encephalopathy.',
    ['hepatik ensefalopati', 'amonyak', 'valproat', 'asteriksis'],
    ['hepatic encephalopathy', 'ammonia', 'valproate', 'asterixis'],
    'direct_causal_organic'
  ],

  // 4. Neurology (7)
  [
    'epilepsy',
    'epilepsi-psikiyatri',
    'epilepsy-psychiatry',
    'neurology',
    'Epilepsi, İktal/Postiktal Psikoz ve Nöbet Eşiği Yönetimi',
    'Epilepsy, Peri-Ictal Psychosis & Seizure Threshold Management',
    'Temporal lob nöbetlerinin panik/dissosiyasyondan ayrımı, antiepileptik davranış yan etkileri (levetirasetam) ve bupropion/klozapin riski.',
    'Differentiating focal seizures from panic/dissociation, AED behavioral effects (levetiracetam), and psychotropic seizure risk.',
    ['epilepsi', 'nöbet', 'bupropion', 'klozapin', 'levetirasetam'],
    ['epilepsy', 'seizure', 'bupropion', 'clozapine', 'levetiracetam'],
    'bidirectional_clinical'
  ],
  [
    'parkinson-disease',
    'parkinson-hastaligi',
    'parkinson-disease',
    'neurology',
    'Parkinson Hastalığı: Psikoz, Depresyon ve İmpuls Kontrolü',
    'Parkinson Disease: Psychosis, Depression & Impulse Control',
    'Dopaminerjik psikoz, dopamin agonisti dürtü kontrol bozukluğu, ketiapin/klozapin/pimavanserin seçimi ve haloperidol/metoklopramid yasağı.',
    'PD psychosis, dopamine-agonist impulse control disorders, quetiapine/clozapine/pimavanserin use, and strict D2 blocker avoidance.',
    ['Parkinson', 'psikoz', 'klozapin', 'ketiapin', 'dürtü kontrol'],
    ['Parkinson', 'psychosis', 'clozapine', 'quetiapine', 'impulse control'],
    'direct_causal_organic'
  ],
  [
    'multiple-sclerosis',
    'multipl-skleroz',
    'multiple-sclerosis',
    'neurology',
    'Multipl Skleroz (MS), Psödobulber Etki ve Steroid Atakları',
    'Multiple Sclerosis (MS), Pseudobulbar Affect & Steroid Relapses',
    'MS’te yüksek depresyon ve yorgunluk yükü, kortikosteroid kaynaklı duygudurum kayması ve nöroanatomik bağlantı bozukluğu.',
    'High mood/fatigue burden in MS, pulse corticosteroid affective shifts, and pseudobulbar affect differentiation.',
    ['multipl skleroz', 'MS', 'yorgunluk', 'psödobulber'],
    ['multiple sclerosis', 'MS', 'fatigue', 'pseudobulbar affect'],
    'bidirectional_clinical'
  ],
  [
    'stroke-post-stroke',
    'inme-sonrasi-psikiyatrik-bozukluklar',
    'post-stroke-psychiatric-disorders',
    'neurology',
    'İnme ve İnme Sonrası Depresyon / Vasküler Nörobilişsel Sendrom',
    'Stroke & Post-Stroke Depression / Vascular Neurocognitive Disorder',
    'Post-stroke depresyon, emosyonel inkontinans, apati ayrımı ve antikoagülan/antiagregan altında SSRI güvenliği.',
    'Post-stroke depression, apathy vs depression distinction, and SSRI bleeding precautions with antithrombotic therapy.',
    ['inme', 'post-stroke depresyon', 'vasküler demans', 'apati'],
    ['stroke', 'post-stroke depression', 'vascular dementia', 'apathy'],
    'direct_causal_organic'
  ],
  [
    'traumatic-brain-injury',
    'travmatik-beyin-hasari',
    'traumatic-brain-injury',
    'neurology',
    'Travmatik Beyin Hasarı (TBH) ve Nörodavranışsal Sekeller',
    'Traumatic Brain Injury (TBI) & Neurobehavioral Sequelae',
    'Post-konküzyon sendromu, frontal disinhibisyon, afektif labilite, epilepsi riski ve antikolinerjik/benzodiazepin yükünden kaçınma.',
    'Post-concussive cognitive/mood symptoms, frontal disinhibition, seizure vulnerability, and avoiding anticholinergics/benzodiazepines.',
    ['travmatik beyin hasarı', 'TBH', 'konküzyon', 'disinhibisyon'],
    ['traumatic brain injury', 'TBI', 'concussion', 'disinhibition'],
    'direct_causal_organic'
  ],
  [
    'autoimmune-encephalitis',
    'otoimmun-ensefalit',
    'autoimmune-encephalitis',
    'neurology',
    'Otoimmün Ensefalit (Anti-NMDA vb.) ve Akut Psikoz Ayrımı',
    'Autoimmune Encephalitis (Anti-NMDAR) & Acute Psychosis Red Flags',
    'Subakut psikoz, katatoni, orofasyal diskinezi, otonom dengesizlik ve nöbetlerde antipsikotik intoleransı (NMS benzeri tablo).',
    'Subacute psychosis, catatonia, dyskinesias, autonomic instability, and severe neuroleptic intolerance mimicking NMS.',
    ['otoimmün ensefalit', 'NMDA', 'katatoni', 'akut psikoz'],
    ['autoimmune encephalitis', 'NMDAR', 'catatonia', 'acute psychosis'],
    'direct_causal_organic'
  ],
  [
    'migraine',
    'migren-psikiyatri',
    'migraine-psychiatry',
    'neurology',
    'Migren, Triptan-SSRI/SNRI Tartışması ve Ortak Profilaksi',
    'Migraine, Triptan-SSRI Co-Prescribing & Shared Prophylaxis',
    'Depresyon/panik komorbiditesi, triptan + SSRI serotonin sendromu gerçek riski (FDA vs pratik kanıt) ve amitriptilin/venlafaksin/valproat.',
    'Comorbid mood/anxiety, realistic serotonin toxicity assessment with triptan + SSRI/SNRI, and shared preventive options.',
    ['migren', 'triptan', 'serotonin', 'amitriptilin', 'topiramat'],
    ['migraine', 'triptan', 'serotonin', 'amitriptyline', 'topiramate'],
    'bidirectional_clinical'
  ],

  // 5. Hematology, Vitamins & Electrolytes (7)
  [
    'iron-deficiency',
    'demir-eksikligi',
    'iron-deficiency',
    'hematology_electrolytes',
    'Demir Eksikliği, Yorgunluk, Akatizi ve Huzursuz Bacak',
    'Iron Deficiency, Fatigue, Akathisia & Restless Legs',
    'Anemi gelişmeden önce dahi ferritin düşüklüğüne bağlı halsizlik, pica, RLS şiddetlenmesi ve antipsikotik akatizi yatkınlığı.',
    'Non-anemic iron depletion driving fatigue, pica, RLS amplification, and vulnerability to antipsychotic akathisia.',
    ['demir eksikliği', 'ferritin', 'akatizi', 'yorgunluk', 'pika'],
    ['iron deficiency', 'ferritin', 'akathisia', 'fatigue', 'pica'],
    'direct_causal_organic'
  ],
  [
    'vitamin-b12-deficiency',
    'b12-eksikligi',
    'vitamin-b12-deficiency',
    'hematology_electrolytes',
    'B12 Vitamini Eksikliği ve Geri Dönüşümlü Nöropsikiyatri',
    'Vitamin B12 Deficiency & Reversible Neuropsychiatry',
    'Anemi veya makrositoz olmadan gelişebilen depresyon, bilişsel gerileme, psikoz, parestezi ve metformin/PPİ ilişkili eksiklik.',
    'Depression, cognitive decline, psychosis, and myeloneuropathy occurring even without macrocytic anemia; metformin/PPI risk.',
    ['B12 eksikliği', 'kobalamin', 'metformin', 'demans', 'psikoz'],
    ['vitamin B12 deficiency', 'cobalamin', 'metformin', 'dementia', 'psychosis'],
    'direct_causal_organic'
  ],
  [
    'folate-deficiency',
    'folat-eksikligi',
    'folate-deficiency',
    'hematology_electrolytes',
    'Folat Eksikliği, Alkolizm, Antiepileptikler ve Gebelik Güvenliği',
    'Folate Deficiency, Alcohol Use, Anticonvulsants & Pregnancy',
    'Valproat/karbamazepin/lamotrijin ile folat metabolizması, gebelikte nöral tüp defekti önlemi ve L-metilfolat kanıt sınırları.',
    'Anticonvulsant and alcohol-related depletion, neural tube protection in pregnancy, and evidence boundaries for L-methylfolate.',
    ['folat', 'folik asit', 'L-metilfolat', 'gebelik', 'valproat'],
    ['folate', 'folic acid', 'L-methylfolate', 'pregnancy', 'valproate'],
    'bidirectional_clinical'
  ],
  [
    'vitamin-d-deficiency',
    'd-vitamini-eksikligi',
    'vitamin-d-deficiency',
    'hematology_electrolytes',
    'D Vitamini Eksikliği: Kemik Sağlığı vs Ruh Hali Kanıt Sınırları',
    'Vitamin D Deficiency: Bone Health vs Mood Evidence Boundaries',
    'Antiepileptik ve hiperprolaktinemiye bağlı osteopenide net replasman gereği ile depresyonda nedensellik vs gözlemsel ilişki ayrımı.',
    'Clear skeletal indication in AED/prolactin bone loss contrasted with mixed observational vs interventional depression data.',
    ['D vitamini', 'osteopeni', 'depresyon', 'kanıt düzeyi'],
    ['vitamin D', 'osteopenia', 'depression', 'evidence boundaries'],
    'observational_multifactorial'
  ],
  [
    'hyponatremia',
    'hiponatremi',
    'hyponatremia',
    'hematology_electrolytes',
    'Hiponatremi, Psikotrop Kaynaklı SIADH ve Psikojenik Polidipsi',
    'Hyponatremia, Psychotropic SIADH & Psychogenic Polydipsia',
    'SSRI/SNRI/karbamazepin/okskarbazepin SIADH tablosu, su intoksikasyonu deliryumu ve ozmotik demiyelinizasyon önleme sınırı.',
    'SSRI/SNRI/carbamazepine SIADH, psychogenic polydipsia seizures, and strict sodium correction limits against ODS.',
    ['hiponatremi', 'SIADH', 'SSRI', 'okskarbazepin', 'polidipsi'],
    ['hyponatremia', 'SIADH', 'SSRI', 'oxcarbazepine', 'polydipsia'],
    'iatrogenic_and_systemic'
  ],
  [
    'calcium-disorders',
    'kalsiyum-bozukluklari',
    'calcium-disorders',
    'hematology_electrolytes',
    'Kalsiyum Bozuklukları ve Lityum İlişkili Hiperparatiroidizm',
    'Calcium Disorders & Lithium-Associated Hyperparathyroidism',
    'Hiperkalsemide depresyon/konfüzyon/psikoz, lityuma bağlı PTH yükselmesi ve hipokalsemide QTc uzaması ile tetani.',
    'Hypercalcemic depression/psychosis, lithium-induced hyperparathyroidism, and hypocalcemic tetany/QTc prolongation.',
    ['hiperkalsemi', 'hipokalsemi', 'lityum', 'PTH', 'QTc'],
    ['hypercalcemia', 'hypocalcemia', 'lithium', 'PTH', 'QTc'],
    'direct_causal_organic'
  ],
  [
    'magnesium-disorders',
    'magnezyum-bozukluklari',
    'magnesium-disorders',
    'hematology_electrolytes',
    'Magnezyum Bozuklukları: Alkolizm, Yeme Bozuklukları ve QTc',
    'Magnesium Disorders: Alcohol Use, Eating Disorders & QTc Risk',
    'Alkol yoksunluğu ve malnütrisyonda hipomagnezemi, refrakter hipokalemi ve torsades de pointes önlenmesinde Mg izlemi.',
    'Hypomagnesemia in alcohol withdrawal and eating disorders, refractory hypokalemia, and torsades prevention.',
    ['magnezyum', 'hipomagnezemi', 'alkol', 'torsades', 'refeeding'],
    ['magnesium', 'hypomagnesemia', 'alcohol', 'torsades', 'refeeding'],
    'direct_causal_organic'
  ],

  // 6. Sleep, Immunology & Other (8)
  [
    'obstructive-sleep-apnea',
    'obstruktif-uyku-apnesi',
    'obstructive-sleep-apnea',
    'sleep_immuno_other',
    'Obstrüktif Uyku Apnesi (OSAS), Tedavi Dirençli Depresyon ve Sedasyon',
    'Obstructive Sleep Apnea (OSA), Treatment-Resistant Mood & Sedation',
    'SGA kilo artışı sonrası kötüleşen OSAS, dirençli depresyon/bilişsel sis taklidi ve benzodiazepin/Z-ilaç solunum depresyonu.',
    'Weight-gain-aggravated OSA mimicking resistant depression/ADHD, plus sedative-hypnotic respiratory suppression risk.',
    ['OSAS', 'uyku apnesi', 'CPAP', 'benzodiazepin', 'dirençli depresyon'],
    ['OSA', 'sleep apnea', 'CPAP', 'benzodiazepine', 'resistant depression'],
    'bidirectional_clinical'
  ],
  [
    'restless-legs-syndrome',
    'huzursuz-bacak-sendromu',
    'restless-legs-syndrome',
    'sleep_immuno_other',
    'Huzursuz Bacak Sendromu (HBS), Antidepresanlar ve Akatizi Ayrımı',
    'Restless Legs Syndrome (RLS), Antidepressants & Akathisia Differential',
    'Mirtazapin/SSRI/antihistaminik/antipsikotikle tetiklenen HBS, ferritin ≤75 µg/L hedefi ve antipsikotik akatizi ayrımı.',
    'RLS triggered by mirtazapine, SSRIs, antihistamines, or antipsychotics; ferritin targets and separating RLS from akathisia.',
    ['huzursuz bacak', 'HBS', 'ferritin', 'mirtazapin', 'akatizi'],
    ['restless legs', 'RLS', 'ferritin', 'mirtazapine', 'akathisia'],
    'iatrogenic_and_systemic'
  ],
  [
    'chronic-pain',
    'kronik-agri-psikiyatri',
    'chronic-pain-psychiatry',
    'sleep_immuno_other',
    'Kronik Ağrı, Santral Sensitizasyon ve Psikotrop Analjezi',
    'Chronic Pain, Central Sensitization & Psychotropic Analgesia',
    'Nöropatik ağrı ve fibromiyaljide duloksetin, venlafaksin, amitriptilin ve gabapentinoidlerin kanıta dayalı rolü ve opioid riski.',
    'Evidence-based roles of duloxetine, venlafaxine, amitriptyline, and gabapentinoids in neuropathic/nociplastic pain and opioid caution.',
    ['kronik ağrı', 'fibromiyalji', 'duloksetin', 'amitriptilin'],
    ['chronic pain', 'fibromyalgia', 'duloxetine', 'amitriptyline'],
    'bidirectional_clinical'
  ],
  [
    'autoimmune-diseases',
    'otoimmun-hastaliklar',
    'autoimmune-diseases',
    'sleep_immuno_other',
    'Otoimmün Hastalıklar (SLE, RA, Çölyak) ve Nöropsikiyatrik Tutulum',
    'Autoimmune Diseases (SLE, RA, Celiac) & Neuropsychiatric Involvement',
    'Nöropsikiyatrik lupus (NPSLE), steroid psikozu ayrımı, ağrı/yorgunluk yükü ve immünosupresif ilaç etkileşimleri.',
    'Neuropsychiatric SLE, distinguishing lupus cerebritis from corticosteroid psychosis, and DMARD/biologic considerations.',
    ['otoimmün', 'SLE', 'lupus', 'çölyak', 'romatoid artrit'],
    ['autoimmune', 'SLE', 'lupus', 'celiac', 'rheumatoid arthritis'],
    'bidirectional_clinical'
  ],
  [
    'systemic-inflammation-depression',
    'sistemik-inflamasyon-depresyon',
    'systemic-inflammation-depression',
    'sleep_immuno_other',
    'Sistemik İnflamasyon, Sitokin Hipotezi ve Depresyon Kanıt Sınırları',
    'Systemic Inflammation, Cytokine Hypothesis & Depression Evidence Limits',
    'CRP yüksekliği ve interferon-alfa kaynaklı depresyon verileri ile rutin anti-inflamatuar psikotrop kullanımının kanıt dışı kalması.',
    'Observational CRP/cytokine links and interferon-induced depression contrasted against unproven routine anti-inflammatory prescribing.',
    ['inflamasyon', 'CRP', 'sitokin', 'depresyon'],
    ['inflammation', 'CRP', 'cytokine', 'depression'],
    'observational_multifactorial'
  ],
  [
    'infectious-diseases',
    'enfeksiyon-hastaliklari-psikiyatri',
    'infectious-diseases-psychiatry',
    'sleep_immuno_other',
    'Enfeksiyon Hastalıkları: Nörosifiliz, HIV, Hepatit ve Sepsis Deliryumu',
    'Infectious Diseases: Neurosyphilis, HIV, Viral Hepatitis & Sepsis',
    'Deliryumu tetikleyen gizli enfeksiyonlar (İYE/pnömoni), klozapin CYP1A2 toksisite sıçraması ve antiviral-psikotrop etkileşimleri.',
    'Occult infections precipitating delirium, acute clozapine CYP1A2 toxicity during febrile infection, and HIV/HCV drug interactions.',
    ['enfeksiyon', 'deliryum', 'klozapin', 'HIV', 'sifiliz'],
    ['infection', 'delirium', 'clozapine', 'HIV', 'syphilis'],
    'direct_causal_organic'
  ],
  [
    'psycho-oncology',
    'onkoloji-psiko-onkoloji',
    'oncology-psycho-oncology',
    'sleep_immuno_other',
    'Onkoloji, Psiko-Onkoloji ve Tamoksifen-CYP2D6 Etkileşimleri',
    'Oncology, Psycho-Oncology & Tamoxifen-CYP2D6 Interactions',
    'Tamoksifen alanlarda paroksetin/fluoksetin/bupropion CYP2D6 inhibisyonundan kaçınma (venlafaksin/essitalopram/sitalopram seçimi), beyin metastazı ve kemoterapi deliryumu.',
    'Avoiding strong CYP2D6 inhibitors (paroxetine/fluoxetine/bupropion) with tamoxifen, brain metastases, and cancer distress.',
    ['onkoloji', 'tamoksifen', 'CYP2D6', 'paroksetin', 'venlafaksin'],
    ['oncology', 'tamoxifen', 'CYP2D6', 'paroxetine', 'venlafaxine'],
    'iatrogenic_and_systemic'
  ],
  [
    'delirium-systemic-ddx',
    'deliryum-sistemik-ayirici-tani',
    'delirium-systemic-differential-diagnosis',
    'sleep_immuno_other',
    'Deliryum ve Sistemik Tıbbi Ayırıcı Tanı Protokolü',
    'Delirium & Systemic Medical Differential Protocol',
    'Akut dalgalanan dikkat bozukluğunda hipoksi, hipoglisemi, enfeksiyon, üremi, elektrolit, antikolinerjik yük ve alkol yoksunluğu taraması.',
    'Structured medical workup for fluctuating attention: hypoxia, hypoglycemia, sepsis, uremia, electrolytes, anticholinergic burden, and withdrawal.',
    ['deliryum', 'ayırıcı tanı', 'antikolinerjik', 'hiponatremi', 'acil'],
    ['delirium', 'differential diagnosis', 'anticholinergic', 'hyponatremia', 'emergency'],
    'direct_causal_organic'
  ]
];

export const MEDPSYCH_META_ITEMS: MedPsychMetaItem[] = RAW_MEDPSYCH_META.map(
  ([
    id,
    trSlug,
    enSlug,
    category,
    titleTr,
    titleEn,
    shortSummaryTr,
    shortSummaryEn,
    keywordsTr,
    keywordsEn,
    evidenceClass
  ]) => ({
    id,
    trSlug,
    enSlug,
    category,
    titleTr,
    titleEn,
    shortSummaryTr,
    shortSummaryEn,
    keywordsTr,
    keywordsEn,
    evidenceClass,
    publicationGate: gate()
  })
);

export const MEDPSYCH_CATEGORIES: Array<{
  id: MedPsychCategoryId;
  titleTr: string;
  titleEn: string;
}> = [
  { id: 'endocrinology_metabolism', titleTr: 'Endokrinoloji & Metabolizma', titleEn: 'Endocrinology & Metabolism' },
  { id: 'cardiovascular', titleTr: 'Kardiyovasküler Tıp', titleEn: 'Cardiovascular Medicine' },
  { id: 'renal_hepatic', titleTr: 'Renal & Hepatik Tıp', titleEn: 'Renal & Hepatic Medicine' },
  { id: 'neurology', titleTr: 'Nöroloji', titleEn: 'Neurology' },
  { id: 'hematology_electrolytes', titleTr: 'Hematoloji, Vitamin & Elektrolitler', titleEn: 'Hematology, Vitamins & Electrolytes' },
  { id: 'sleep_immuno_other', titleTr: 'Uyku, İmmünoloji & Sistemik', titleEn: 'Sleep, Immunology & Systemic' }
];

export function findMedPsychMetaBySlug(rawSlug: string): MedPsychMetaItem | undefined {
  const clean = rawSlug.trim().toLowerCase();
  return MEDPSYCH_META_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.trSlug.toLowerCase() === clean ||
      item.enSlug.toLowerCase() === clean
  );
}
