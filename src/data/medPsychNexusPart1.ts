// src/data/medPsychNexusPart1.ts
// Topics 1-20: Endocrinology & Metabolism (8), Cardiovascular (5), Renal & Hepatic (5), Neurology (first 2).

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

export const MEDPSYCH_PART1: MedPsychEntry[] = [
  // 1. Hypothyroidism
  buildTopic({
    id: 'hypothyroidism',
    definitionTr:
      'Tiroid hormonlarının (serbest T4 ve T3) dokulara yetersiz ulaşmasıyla seyreden, primer (Hashimoto tiroiditi, iyatrojenik) veya santral kaynaklı olabilen endokrin sendromdur; psikomotor yavaşlama, bilişsel gerileme ve depresif duygudurumu doğrudan taklit edebilir veya ağırlaştırabilir.',
    definitionEn:
      'Endocrine deficiency of circulating thyroid hormones (primary autoimmune/iatrogenic or central pituitary) that directly produces or amplifies depressive mood, psychomotor retardation, and reversible cognitive slowing.',
    evidenceSummaryTr:
      'Açık hipotiroidizm ile duygudurum/bilişsel yavaşlama arasında güçlü nedensel ilişki kurulmuştur; buna karşın subklinik hipotiroidizmin (hafif TSH yüksekliği, normal sT4) izole depresyona katkısı daha heterojendir ve tek başına rutinde agresif hormon replasmanı gerektirmez.',
    evidenceSummaryEn:
      'Overt hypothyroidism has an established causal relationship with depressive and cognitive symptoms; in contrast, subclinical hypothyroidism shows heterogeneous observational associations with depression and requires individualized clinical judgment.',
    evidenceLimitationsTr:
      'TSH düzeyindeki sınırda dalgalanmalar akut tıbbi hastalık, uyku yoksunluğu veya iyot maruziyetine sekonder olabilir; nedensellik atfetmeden önce sT4 ile doğrulama gerekir.',
    evidenceLimitationsEn:
      'Mild TSH elevations may reflect non-thyroidal illness or transient assay variability; confirm with free T4 before attributing primary causation.',
    pathophysiologyTr:
      'Tiroid hormon reseptörleri korteks, hipokampus ve limbik yapılarda yoğun olarak eksprese edilir. Tiroid eksikliği beyin katekolamin/serotonin devrini, BDNF ekspresyonunu ve serebral glukoz metabolizmasını azaltır.',
    pathophysiologyEn:
      'Nuclear thyroid hormone receptors are densely expressed in limbic and prefrontal circuits; deficiency reduces monoaminergic neurotransmission, synaptic plasticity, and cerebral metabolic rate.',
    psychiatricPresentationTr:
      'Anhedoni, apati, bradikinezi, bellek/dikkat yakınmaları ("beyin sisi"), soğuk intoleransı, kilo artışı; ağır ve uzun süreli olgularda psikotik depresyon, paranoya ("miksedem deliliği") veya miksedem koması gelişebilir.',
    psychiatricPresentationEn:
      'Apathy, depressed mood, psychomotor slowing, memory impairment, cold intolerance, and weight gain; prolonged severe deficiency can progress to psychotic features ("myxedema madness") or myxedema coma.',
    organicDifferentialsTr: [
      'Majör depresif bozukluk ve tedaviye dirençli depresyon',
      'Başlangıç evresi demans / nörobilişsel bozukluk',
      'Obstrüktif uyku apnesi, B12 eksikliği ve demir eksikliği anemisi'
    ],
    organicDifferentialsEn: [
      'Major depressive disorder / treatment-resistant depression',
      'Early neurocognitive disorder / dementia',
      'Obstructive sleep apnea, vitamin B12 deficiency, and anemia'
    ],
    redFlagsTr: [
      'Hipotermi, bradikardi, hipoventilasyon ve bilinç bulanıklığı (miksedem koması şüphesi — acil yoğun bakım)',
      'Yeni gelişen psikotik özelliklerle birlikte ağır hiponatremi veya perikardiyal efüzyon'
    ],
    redFlagsEn: [
      'Hypothermia, bradycardia, hypoventilation, and obtundation (myxedema coma emergency)',
      'Acute psychosis paired with profound hyponatremia or pericardial effusion'
    ],
    recommendedWorkupTr: [
      'Serum TSH ve serbest T4 (santral hipotiroidi şüphesinde ikisi birlikte)',
      'Hashimoto tiroiditi ayrımında anti-TPO antikorları',
      'Eşlik eden hiponatremi, anemi ve dislipidemi için Na+, CBC ve lipid paneli'
    ],
    recommendedWorkupEn: [
      'Serum TSH and free T4 (draw both if central hypothyroidism is possible)',
      'Anti-TPO antibodies to evaluate autoimmune thyroiditis',
      'Basic metabolic panel (sodium), CBC, and fasting lipids'
    ],
    psychopharmacologyConsiderationsTr:
      'Lityum tiroid iyot salınımını inhibe ederek hastaların önemli bir bölümünde guatr veya klinik/subklinik hipotiroidiye yol açar; hipotiroidi gelişmesi genellikle lityum kesmeyi gerektirmez ve levotiroksin eklenerek lityum sürdürülebilir. Ketiapin nadiren santral hipotiroidiye (düşük sT4 + normal/düşük TSH) neden olabilir. Levotiroksin, karbamazepin/fenitoin (CYP/UGT indüksiyonu) ve sertralin ile doz ayarı gerektirebilir.',
    psychopharmacologyConsiderationsEn:
      'Lithium inhibits thyroid hormone release and commonly induces overt or subclinical hypothyroidism; initiating levothyroxine allows safe continuation of lithium when mood stabilization is effective. Quetiapine can lower free T4 without elevating TSH (central hypothyroidism). Enzyme inducers (carbamazepine) increase levothyroxine clearance.',
    precautionsTr: [
      'Tedavisiz ağır hipotiroidide yüksek doz TSA veya sedatiflerle solunum depresyonu ve aritmi riski artar',
      'Bipolar depresyon öyküsü olan hastalarda hızlı yüksek doz tiroid replasmanı nadiren hipomani/mani kaymasını tetikleyebilir',
      'Yaşlı ve koroner arter hastalarında levotiroksin "start low, go slow" ilkesiyle başlanmalıdır'
    ],
    precautionsEn: [
      'Avoid excessive CNS depressants or tricyclics in untreated severe hypothyroidism',
      'Aggressive thyroid hormone initiation in bipolar disorder warrants monitoring for affective switch',
      'Start levothyroxine at low doses in older adults or ischemic heart disease'
    ],
    monitoringTr:
      'Lityum tedavisi altında bazalde, 3–6. ayda ve ardından her 6–12 ayda bir TSH/sT4 izlemi; levotiroksin değişiminden 6–8 hafta sonra TSH kontrolü.',
    monitoringEn:
      'Baseline TSH/free T4 before lithium, repeated at 3–6 months and every 6–12 months thereafter; recheck TSH 6–8 weeks after levothyroxine adjustments.',
    referralTriggersTr: [
      'Belirgin sT4 düşüklüğü veya TSH >10 mIU/L saptanması',
      'Palpabl tiroid nodülü, bası bulguları veya gebelikte hipotiroidi',
      'Miksedem koması veya refrakter santral hipotiroidi şüphesi'
    ],
    referralTriggersEn: [
      'Low free T4 or TSH >10 mIU/L requiring levothyroxine titration',
      'Palpable thyroid nodules, compressive signs, or hypothyroidism in pregnancy',
      'Suspected myxedema coma or central hypothyroidism'
    ],
    specialPopulationsTr:
      'Gebelikte tiroid hormon gereksinimi %25–50 artar; maternal hipotiroidizm obstetrik ve fetal nörogelişimsel risk taşır. Yaşlılarda kognitif yavaşlama demansla karışabilir.',
    specialPopulationsEn:
      'Pregnancy increases levothyroxine demand by 25–50% and requires trimester-specific TSH targets. Older adults frequently present with isolated apathy or pseudodementia.',
    clinicalPearlsTr: [
      'Lityum kaynaklı hipotiroidide çoğu zaman lityumu kesmek yerine levotiroksin eklemek klinik olarak daha güvenlidir.',
      'Ketiapin kullanan hastada yorgunluk varsa sadece TSH istemek santral hipotiroidiyi kaçırabilir; sT4 ekleyin.'
    ],
    clinicalPearlsEn: [
      'Lithium-induced hypothyroidism is usually managed by adding levothyroxine rather than stopping effective lithium therapy.',
      'Checking TSH alone can miss quetiapine-related central hypothyroidism; pair TSH with free T4.'
    ],
    connections: [
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH', 'LabAtlas: TSH'),
      buildLabAtlasLink('free-t4', 'serbest-t4', 'free-t4', 'LabAtlas: Serbest T4', 'LabAtlas: Free T4'),
      buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum', 'Prescribing Assistant: Lithium'),
      buildDisorderLink('mdd', 'Tanı: Majör Depresyon', 'Disorder: Major Depression')
    ],
    references: [
      'American Thyroid Association (ATA). Guidelines for the Treatment of Hypothyroidism.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 2. Hyperthyroidism
  buildTopic({
    id: 'hyperthyroidism',
    definitionTr:
      'Dolaşımda aşırı tiroid hormonu üretimi veya salınımına (Graves hastalığı, toksik nodüler guatr, tiroidit veya iyatrojenik tiroksikoz) bağlı hipermetabolik ve hiperadrenerjik sistemik durumdur.',
    definitionEn:
      'Hypermetabolic, hyperadrenergic state caused by excess circulating thyroid hormones (Graves disease, toxic nodular goiter, thyroiditis, or exogenous over-replacement).',
    evidenceSummaryTr:
      'Tirotoksikozun anksiyete, panik atak, uykusuzluk, irritabilite ve ikincil mani/psikoz belirtilerine doğrudan neden olabildiği klinik ve patofizyolojik olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Direct organic causation of anxiety, panic-like autonomic surges, insomnia, emotional lability, and secondary mania/psychosis by thyrotoxicosis is well established.',
    evidenceLimitationsTr:
      'Baskılanmış TSH her zaman ağır tirotoksikoz anlamına gelmez; lityum ve antipsikotikler altında geçici tiroidit fazları geçebilir ve sT4/sT3 ile evrelenmelidir.',
    evidenceLimitationsEn:
      'Low TSH alone does not define severity; transient painless thyroiditis can occur during lithium exposure and requires free T4/T3 confirmation.',
    pathophysiologyTr:
      'Aşırı tiroid hormonu beta-adrenerjik reseptör duyarlılığını ve sayısını artırarak sempatik tonusu yükseltir; taşikardi, tremor ve limbik hiperuyarılabilirlik oluşturur.',
    pathophysiologyEn:
      'Excess T3/T4 upregulates peripheral and central beta-adrenergic receptors, amplifying sympathetic arousal, tremor, tachycardia, and affective instability.',
    psychiatricPresentationTr:
      'Yaygın anksiyete, panik nöbetler, motor huzursuzluk, insomni, sinirlilik, hızlı konuşma ve mani/hipomani taklidi. Yaşlı hastalarda ise paradoksal olarak "apatetik tirotoksikoz" (depresyon, apati, kilo kaybı, atriyal fibrilasyon) görülebilir.',
    psychiatricPresentationEn:
      'Generalized anxiety, panic attacks, restlessness, insomnia, irritability, and mania-like activation. Older adults frequently exhibit "apathetic thyrotoxicosis" mimicking severe depression with weight loss and atrial fibrillation.',
    organicDifferentialsTr: [
      'Panik bozukluk ve yaygın anksiyete bozukluğu',
      'Bipolar I/II mani veya hipomani dönemi',
      'Feokromositoma, stimülan entoksikasyonu ve alkol/benzodiazepin yoksunluğu'
    ],
    organicDifferentialsEn: [
      'Panic disorder and generalized anxiety disorder',
      'Bipolar mania or mixed affective episode',
      'Pheochromocytoma, stimulant toxicity, and sedative withdrawal'
    ],
    redFlagsTr: [
      'Yüksek ateş, >140/dk taşikardi, ajitasyon/deliryum ve kalp yetmezliği bulguları (tiroid fırtınası — acil endokrin/YBÜ müdahalesi)',
      'Yeni gelişen atriyal fibrilasyon veya göğüs ağrısı'
    ],
    redFlagsEn: [
      'High fever, marked tachycardia, delirium, and cardiovascular decompensation (thyroid storm emergency)',
      'New-onset atrial fibrillation or acute heart failure'
    ],
    recommendedWorkupTr: [
      'TSH, serbest T4 ve serbest T3 (T3 toksikozunu atlamamak için)',
      'Etiyoloji için TRAb/TSI ve tiroid ultrasonu (endokrinoloji planlamasıyla)',
      'EKG (sinüs taşikardisi / atriyal fibrilasyon) ve temel karaciğer/CBC (antitiroid ilaç öncesi)'
    ],
    recommendedWorkupEn: [
      'TSH, free T4, and free T3 (rules out isolated T3 toxicosis)',
      'TSH-receptor antibodies (TRAb) and thyroid ultrasound as directed by endocrinology',
      '12-lead ECG, CBC, and baseline liver enzymes before antithyroid drugs'
    ],
    psychopharmacologyConsiderationsTr:
      'Birincil tedavi endokrin yönlendirmesiyle antitiroid ajanlar ve semptomatik adrenerjik kontrol (propranolol) olmalıdır. Yalnızca SSRI/SNRI veya yüksek doz stimülan vermek çarpıntı ve ajitasyonu kötüleştirebilir. Lityum nadiren ağrısız tiroidit veya geçici hipertiroidiyi maskeleyip kesildikten sonra ortaya çıkarabilir.',
    psychopharmacologyConsiderationsEn:
      'Definitive management targets euthyroidism alongside symptomatic beta-blockade (propranolol) when not contraindicated. Stimulants, bupropion, and activating SNRIs can worsen tachycardia and agitation. Lithium withdrawal can occasionally unmask underlying thyrotoxicosis.',
    precautionsTr: [
      'Metimazol/propiltiyourasil ile nadiren agranülositoz gelişebilir; klozapin ile eşzamanlı kullanım ekstra hematolojik risk doğurur',
      'Propranolol astım, dekompanse kalp yetmezliği veya ileri AV blokta kontrendikedir'
    ],
    precautionsEn: [
      'Thionamides (methimazole/PTU) carry agranulocytosis risk; avoid stacking hematologic toxicity with clozapine without strict CBC plans',
      'Avoid non-selective beta-blockers in asthma or severe heart block'
    ],
    monitoringTr:
      'Antitiroid tedavi başlangıcında endokrinoloji ile birlikte sT4/sT3 4–6 haftada bir izlenir; klinik ötiroidiye dönünce psikiyatrik semptomlar yeniden değerlendirilir.',
    monitoringEn:
      'Co-monitor free T4/T3 every 4–6 weeks during antithyroid titration and reassess primary psychiatric diagnosis once euthyroid.',
    referralTriggersTr: [
      'Baskılanmış TSH + yüksek sT4/sT3 ile tüm yeni tanı tirotoksikoz olguları',
      'Tiroid fırtınası şüphesi veya Graves oftalmopatisi'
    ],
    referralTriggersEn: [
      'All newly confirmed overt thyrotoxicosis cases for endocrinology management',
      'Suspected thyroid storm, atrial arrhythmia, or Graves orbitopathy'
    ],
    specialPopulationsTr:
      'Yaşlılarda klasik tremor ve sinirlilik yerine yorgunluk, kilo kaybı ve atriyal fibrilasyon ön planda olabilir; yeni başlangıçlı yaşlı depresyonunda TSH ölçümü ihmal edilmemelidir.',
    specialPopulationsEn:
      'Older adults commonly present without classic hyperactive tremor, showing instead weight loss, apathy, and atrial fibrillation.',
    clinicalPearlsTr: [
      'Yeni başlayan panik atak veya geç yaş manisinde TSH/sT4 kontrol edilmeden birincil psikiyatrik tanı kesinleştirilmemelidir.',
      'Propranolol hem tiroid kaynaklı periferik adrenerjik semptomları hem de eşlik eden akatiziyi hafifletebilir.'
    ],
    clinicalPearlsEn: [
      'Always exclude thyrotoxicosis before diagnosing late-onset panic disorder or new mania.',
      'Beta-blockers relieve peripheral hyperadrenergic panic symptoms while definitive endocrine therapy takes effect.'
    ],
    connections: [
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH', 'LabAtlas: TSH'),
      buildLabAtlasLink('free-t3', 'serbest-t3', 'free-t3', 'LabAtlas: Serbest T3', 'LabAtlas: Free T3'),
      buildDisorderLink('panic', 'Tanı: Panik Bozukluk', 'Disorder: Panic Disorder')
    ],
    references: [
      'American Thyroid Association (ATA). Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis.',
      'Sadock BJ, et al. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.'
    ]
  }),

  // 3. Diabetes Mellitus
  buildTopic({
    id: 'diabetes-mellitus',
    definitionTr:
      'İnsülin sekresyonu, insülin duyarlılığı veya her ikisindeki defekt sonucu kronik hiperglisemi ile seyreden metabolik hastalıktır; ruhsal bozukluklarla güçlü çift yönlü etkileşim ve ciddi psikotrop metabolik gözetim gereksinimi taşır.',
    definitionEn:
      'Chronic metabolic disorder of hyperglycemia due to impaired insulin secretion and/or action, carrying a strong bidirectional clinical relationship with mood/psychotic disorders and antipsychotic metabolic risk.',
    evidenceSummaryTr:
      'Diyabet ile depresyon arasında çift yönlü klinik ilişki ve ikinci kuşak antipsikotiklerin (özellikle olanzapin ve klozapin) hiperglisemi ve diyabetik ketoasidozu presipite edebildiği yüksek kaliteli verilerle gösterilmiştir. Buna karşın iyatrojenik disglisemiden bağımsız olarak şizofreninin kendisine özgü genetik-metabolik katkısı kısmen gözlemseldir.',
    evidenceSummaryEn:
      'Bidirectional risk between diabetes and depression, as well as causal precipitation of hyperglycemia and DKA by high-risk antipsychotics (olanzapine, clozapine), is firmly established. Intrinsic schizophrenia-related metabolic vulnerability reflects multifactorial observational and genetic findings.',
    evidenceLimitationsTr:
      'Demir eksikliği anemisi HbA1c’yi yalancı yükseltebilir; hemoliz veya akut kan kaybında ise yalancı düşük çıkabilir. Stres hiperglisemisi açlık ve HbA1c tekrarıyla ayrılmalıdır.',
    evidenceLimitationsEn:
      'Iron deficiency anemia can falsely elevate HbA1c, whereas hemolytic states falsely lower it; acute stress hyperglycemia requires repeat fasting/HbA1c verification.',
    pathophysiologyTr:
      'HPA ekseni hiperaktivasyonu, kronik düşük dereceli inflamasyon, santral H1/5-HT2C/M3 antagonizmasına bağlı kilo artışı ve insülin sinyal direnci depresyon ve diyabeti birbirine bağlar. Akut hipoglisemi ise doğrudan nöroglikopenik adrenerjik/konfüzyonel sendrom üretir.',
    pathophysiologyEn:
      'HPA hyperactivity, autonomic dysregulation, antipsychotic H1/5-HT2C/M3 blockade-induced weight gain, and peripheral insulin resistance drive comorbid metabolic dysregulation; acute hypoglycemia produces neuroglycopenic panic or delirium.',
    psychiatricPresentationTr:
      'Depresyon, diyabet tükenmişliği (diabetes distress), tedavi uyumsuzluğu, iğne/hipoglisemi fobisi; akut hipoglisemide panik atak benzeri terleme/çarpıntı, irritabilite, dezoryantasyon veya saldırganlık.',
    psychiatricPresentationEn:
      'Comorbid depression, diabetes burnout, non-adherence, and hypoglycemia fear; acute hypoglycemia mimics panic attacks, acute agitation, confusion, or focal deficits.',
    organicDifferentialsTr: [
      'Akut hipoglisemi (panik atak, deliryum veya alkol entoksikasyonu sanılabilir)',
      'Diyabetik ketoasidoz (DKA) veya hiperozmolar hiperglisemik durum (HHS)',
      'Cushing sendromu veya tirotoksikoz'
    ],
    organicDifferentialsEn: [
      'Acute hypoglycemia mimicking panic, intoxication, or acute psychosis',
      'Diabetic ketoacidosis (DKA) or hyperosmolar hyperglycemic state (HHS)',
      'Cushing syndrome or thyrotoxicosis'
    ],
    redFlagsTr: [
      'Bilinç değişikliği, Kussmaul solunum, karın ağrısı, bulantı/kusma veya kapiller glukoz <70 mg/dL / >300 mg/dL ketoz bulgusu',
      'Antipsikotik başlangıcından haftalar içinde ani poliüri, polidipsi ve hızlı kilo kaybı (SGA ilişkili akut DKA)'
    ],
    redFlagsEn: [
      'Altered mental status, vomiting, abdominal pain, tachypnea, or capillary glucose <70 mg/dL or >300 mg/dL with ketosis',
      'Rapid polyuria/polydipsia soon after starting clozapine or olanzapine (idiosyncratic DKA)'
    ],
    recommendedWorkupTr: [
      'Açlık plazma glukozu ve HbA1c',
      'Açlık lipid paneli (TG, HDL-K, Non-HDL-K, LDL-K) ve karaciğer/böbrek fonksiyonları',
      'Şüpheli hiperglisemik acilde serum elektrolitleri, keton ve düzeltilmiş sodyum (MedCalc)'
    ],
    recommendedWorkupEn: [
      'Fasting plasma glucose and HbA1c',
      'Fasting lipid profile (TG, HDL-C, Non-HDL-C, LDL-C), renal panel, and uACR',
      'Serum electrolytes and corrected sodium (Katz/Hillier) in marked hyperglycemia'
    ],
    psychopharmacologyConsiderationsTr:
      'Klozapin ve olanzapin en yüksek diyabetojenik riske sahiptir; ketiapin orta, risperidon/paliperidon orta-düşük, aripiprazol/lurasidon/ziprasidon daha düşük risklidir. Depresyonda sertralin/essitalopram veya bupropion tercih edilebilir; mirtazapin ve paroksetin kilo artışını artırabilir. Metformin, uygun hastalarda antipsikotik ilişkili kilo/insülin direncini hafifletmek için hekim iş birliğiyle değerlendirilebilir.',
    psychopharmacologyConsiderationsEn:
      'Clozapine and olanzapine carry the highest risk of incident diabetes and DKA; quetiapine is intermediate, while aripiprazole, ziprasidone, and lurasidone have lower metabolic liability. Avoid paroxetine/mirtazapine when weight gain is problematic; SSRIs or bupropion (if no seizure/eating contraindication) are preferred. Co-prescribing metformin may attenuate antipsychotic weight gain.',
    precautionsTr: [
      'Klozapin veya olanzapin kullanan her hastada açıklanamayan bulantı/kusma gelişirse acil glukoz/keton bakın',
      'DKA/HHS tablosunda düzeltilmemiş serum sodyumu yalancı düşük ölçülür; Katz/Hillier düzeltmesi yapılmalıdır',
      'MAOİ’ler hipoglisemiyi potansiyelize edebilir'
    ],
    precautionsEn: [
      'Check urgent glucose and ketones if unexplained nausea/vomiting occurs on olanzapine or clozapine',
      'Calculate glucose-corrected sodium before diagnosing true hyponatremia in severe hyperglycemia',
      'Monitor closely for hypoglycemia if MAOIs are co-administered with insulin/sulfonylureas'
    ],
    monitoringTr:
      'SGA kullanan hastalarda bazalde, 12. haftada ve ardından yıllık (yüksek riskte 3–6 ayda bir) kilo, bel çevresi, KB, açlık glukoz, HbA1c ve lipid izlemi.',
    monitoringEn:
      'APA/ADA metabolic monitoring for antipsychotics: weight/BMI at baseline, 4, 8, 12 weeks, and quarterly; fasting glucose/HbA1c and lipids at baseline, 12 weeks, and annually.',
    referralTriggersTr: [
      'HbA1c ≥%6,5 veya tekrarlı açlık glukozu ≥126 mg/dL saptanması',
      'DKA/HHS şüphesi veya tekrarlayan ağır hipoglisemi atakları'
    ],
    referralTriggersEn: [
      'New diabetes diagnosis (HbA1c ≥6.5% or confirmed FPG ≥126 mg/dL)',
      'Acute metabolic decompensation (DKA/HHS) or recurrent hypoglycemia'
    ],
    specialPopulationsTr:
      'Gebelikte gestasyonel diyabet riski olanzapin/ketiapin ile artar; oral glukoz tolerans taraması zamanında yapılmalıdır. Yaşlılarda sıkı glisemik hedef yerine hipoglisemiden kaçınma önceliklidir.',
    specialPopulationsEn:
      'Pregnancy increases gestational diabetes risk under olanzapine or quetiapine; in frail older adults, preventing hypoglycemia outweighs tight HbA1c targets.',
    clinicalPearlsTr: [
      'Açlık glukozu normal olan bazı SGA kullanan hastalarda bile kilo/insülin artışı erken dönemde yakalanabilir; HbA1c ve bel çevresini birlikte izleyin.',
      'Her akut panik veya ajitasyon atağında özellikle diyabetli hastalarda kapiller glukozu ölçmek ucuz ve hayat kurtarıcıdır.'
    ],
    clinicalPearlsEn: [
      'Normal fasting glucose does not exclude early postprandial dysglycemia on olanzapine or clozapine; pair with HbA1c.',
      'Measuring point-of-care capillary glucose during acute panic or confusion in diabetic patients prevents misdiagnosis.'
    ],
    connections: [
      buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'LabAtlas: HbA1c', 'LabAtlas: HbA1c'),
      buildLabAtlasLink('glucose', 'glukoz', 'glucose', 'LabAtlas: Glukoz', 'LabAtlas: Glucose'),
      buildMedCalcLink('corrected-sodium', 'duzeltilmis-sodyum', 'corrected-sodium-hyperglycemia', 'MedCalc: Düzeltilmiş Na+', 'MedCalc: Corrected Na+'),
      buildPrescribingLink('olanzapine', 'Reçeteleme Asistanı: Olanzapin', 'Prescribing Assistant: Olanzapine')
    ],
    references: [
      'American Diabetes Association (ADA). Standards of Care in Diabetes — Comprehensive Medical Evaluation and Assessment of Comorbidities.',
      'APA / ADA Consensus Development Conference on Antipsychotic Drugs and Obesity and Diabetes.'
    ]
  }),

  // 4. Insulin Resistance
  buildTopic({
    id: 'insulin-resistance',
    definitionTr:
      'Periferik dokuların (iskelet kası, karaciğer, yağ dokusu) insüline yanıtının azalması ve kompensatuvar hiperinsülinemi ile karakterize, metabolik sendrom ve Tip 2 diyabet öncüsü fizyopatolojik durumdur.',
    definitionEn:
      'Impaired biological responsiveness of insulin-sensitive tissues with compensatory hyperinsulinemia, representing the core precursor to metabolic syndrome and type 2 diabetes.',
    evidenceSummaryTr:
      'Gözlemsel çalışmalar insülin direnci ile majör depresyon, bipolar bozukluk ve antipsikotik kilo artışı arasında anlamlı birliktelik göstermektedir; ancak insülin duyarlılaştırıcıların tek başına birincil antidepresan tedavi olarak etkinliği henüz kesinleşmemiştir.',
    evidenceSummaryEn:
      'Observational cohorts associate insulin resistance with mood disorders and treatment non-response, and antipsychotic-induced weight gain causally worsens HOMA-IR. However, routine insulin-sensitizer monotherapy for primary depression remains investigational.',
    evidenceLimitationsTr:
      'HOMA-IR evrensel tek tanısal kesme noktasına sahip değildir ve insülin ölçümleri laboratuvar kitleri arasında standart değildir; tek ölçümle tanı konmaz.',
    evidenceLimitationsEn:
      'HOMA-IR lacks universally standardized clinical cut-offs across insulin assays and should not be used alone for diagnosis.',
    pathophysiologyTr:
      'Visseral adipozite kaynaklı proinflamatuvar sitokinler, serbest yağ asitleri ve artmış kortizol insülin sinyalini bozar; santral sinir sisteminde insülin reseptörü aracılı nöroplastisite değişiklikleri araştırılmaktadır.',
    pathophysiologyEn:
      'Visceral adiposity, elevated free fatty acids, low-grade inflammation, and HPA activation impair peripheral and potentially central insulin signaling.',
    psychiatricPresentationTr:
      'Postprandiyal yorgunluk, tatlı/karbonhidrat aşermesi (özellikle atipik depresyon veya antipsikotik kullanımı), kilo alımı, konsantrasyon güçlüğü ve obstrüktif uyku apnesine bağlı gündüz uykululuğu.',
    psychiatricPresentationEn:
      'Postprandial fatigue, carbohydrate craving, weight gain, executive sluggishness, and frequent comorbidity with atypical depression and obstructive sleep apnea.',
    organicDifferentialsTr: [
      'Obstrüktif uyku apnesi ve kronik uyku kısıtlanması',
      'PKOS ve Cushing sendromu',
      'Hipotiroidizm'
    ],
    organicDifferentialsEn: [
      'Obstructive sleep apnea',
      'Polycystic ovary syndrome (PCOS) and Cushing syndrome',
      'Hypothyroidism'
    ],
    redFlagsTr: [
      'Akantozis nigrikans ile birlikte hızla yükselen açlık glukozu veya HbA1c',
      'Ciddi hipertrigliseridemi (≥500 mg/dL — akut pankreatit riski)'
    ],
    redFlagsEn: [
      'Rapid escalation of fasting glucose/HbA1c alongside acanthosis nigricans',
      'Severe hypertriglyceridemia (≥500 mg/dL pancreatitis threshold)'
    ],
    recommendedWorkupTr: [
      'Açlık glukozu, HbA1c ve açlık lipid profili (TG/HDL-K oranı ve Non-HDL-K)',
      'Bel çevresi, VKİ ve arteriyel kan basıncı ölçümü',
      'Karaciğer yağlanması (MASLD) şüphesinde ALT/AST ve FIB-4 skoru'
    ],
    recommendedWorkupEn: [
      'Fasting glucose, HbA1c, and fasting lipid profile (TG/HDL ratio, Non-HDL-C)',
      'Waist circumference, BMI, and blood pressure',
      'ALT/AST and FIB-4 screening if hepatic steatosis (MASLD) is suspected'
    ],
    psychopharmacologyConsiderationsTr:
      'Yüksek metabolik riskli ajanlardan (olanzapin, klozapin, ketiapin, paroksetin, mirtazapin) mümkün olduğunda düşük metabolik profilli seçeneklere (aripiprazol, lurasidon, bupropion, fluoksetin/sertralin) yönelmek veya yapılandırılmış yaşam tarzı + metformin eklemesi değerlendirilir.',
    psychopharmacologyConsiderationsEn:
      'Prefer metabolically neutral agents (aripiprazole, ziprasidone, lurasidone, sertraline, bupropion) where clinically appropriate, and combine lifestyle intervention with metformin when high-risk agents cannot be switched.',
    precautionsTr: [
      'Metformin başlangıcında eGFR kontrol edilmeli (<30 mL/dk/1,73m² kontrendike) ve uzun süreli kullanımda B12 izlenmelidir',
      'HOMA-IR değeri aktif diyabette veya insülin kullananlarda geçersizdir'
    ],
    precautionsEn: [
      'Verify eGFR before metformin (contraindicated if eGFR <30) and monitor vitamin B12 periodically',
      'Do not interpret HOMA-IR/HOMA-B in patients receiving exogenous insulin'
    ],
    monitoringTr:
      'Kilo, bel çevresi, kan basıncı, açlık glukoz/HbA1c ve trigliserid/Non-HDL-K takibi 3–6 ayda bir.',
    monitoringEn:
      'Track waist circumference, weight, BP, fasting lipids, and HbA1c every 3–6 months.',
    referralTriggersTr: [
      'Prediyabet/diyabet gelişimi veya MASLD/fibrozis şüphesi (FIB-4 ≥1,3)',
      'İlaç tedavisi gerektiren dislipidemi veya hipertansiyon'
    ],
    referralTriggersEn: [
      'Progression to prediabetes/diabetes or elevated FIB-4 (≥1.3) suggesting liver fibrosis',
      'Dyslipidemia or hypertension requiring medical therapy'
    ],
    specialPopulationsTr:
      'Çocuk ve ergenlerde antipsikotikler erişkinlere kıyasla çok daha hızlı kilo ve insülin direnci artışına yol açabilir.',
    specialPopulationsEn:
      'Children and adolescents develop antipsychotic-associated weight gain and insulin resistance markedly faster than adults.',
    clinicalPearlsTr: [
      'Açlık trigliserid / HDL-K oranı ile bel çevresi, çoğu klinikte pahalı ve standart dışı açlık insülin testinden daha pratiktir.',
      'İnsülin direnci tek başına depresyon nedeni ilan edilmemeli; ancak metabolik sendrom yönetimi genel prognozu iyileştirir.'
    ],
    clinicalPearlsEn: [
      'Waist circumference and fasting triglyceride/HDL-C ratio are often more practical clinically than non-standardized fasting insulin assays.',
      'Treat insulin resistance to reduce cardiometabolic morbidity rather than assuming it is a standalone substitute for psychiatric care.'
    ],
    connections: [
      buildMedCalcLink('homa-ir', 'homa-ir', 'homa-ir', 'MedCalc: HOMA-IR', 'MedCalc: HOMA-IR'),
      buildLabAtlasLink('insulin', 'insulin', 'insulin', 'LabAtlas: İnsülin', 'LabAtlas: Insulin'),
      buildLabAtlasLink('triglycerides', 'trigliseridler', 'triglycerides', 'LabAtlas: Trigliseridler', 'LabAtlas: Triglycerides')
    ],
    references: [
      'Matthews DR, et al. Homeostasis model assessment: insulin resistance and beta-cell function. Diabetologia.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 5. Hyperprolactinemia
  buildTopic({
    id: 'hyperprolactinemia',
    definitionTr:
      'Serum prolaktin düzeyinin cinsiyete özgü referans sınırların üzerine çıkmasıdır; psikiyatride en sık nedeni tuberoinfundibular dopamin D2 reseptör blokajı yapan antipsikotiklerdir.',
    definitionEn:
      'Elevation of serum prolactin above sex-specific reference limits, most commonly caused in psychiatry by tuberoinfundibular dopamine D2 receptor antagonism from antipsychotics.',
    evidenceSummaryTr:
      'Risperidon, paliperidon, amisülpirid ve birinci kuşak antipsikotiklerin doza bağımlı prolaktin yükselmesine, hipogonadizme, galaktoreye ve uzun dönemde kemik mineral yoğunluğu kaybına neden olduğu kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Potent D2 antagonists (risperidone, paliperidone, amisulpride, haloperidol) causally induce dose-dependent hyperprolactinemia, secondary hypogonadism, sexual dysfunction, and bone mineral density loss.',
    evidenceLimitationsTr:
      'İmmünassaylarda saptanan yüksek değerlerin bir kısmı biyolojik olarak inaktif makroprolaktine bağlı olabilir; asemptomatik beklenmedik yüksekliklerde PEG çöktürme ile makroprolaktin dışlanmalıdır.',
    evidenceLimitationsEn:
      'Biologically inactive macroprolactin can cause misleading immunoassay elevations; confirm asymptomatic unexplained spikes with PEG precipitation.',
    pathophysiologyTr:
      'Hipotalamustan salınan dopamin normalde laktotrop hücrelerden prolaktin salınımını tonik olarak inhibe eder. D2 blokajı bu freni kaldırır; aşırı prolaktin GnRH pulsatilitesini baskılayarak LH/FSH ve gonadal steroidleri (estradiol, testosteron) düşürür.',
    pathophysiologyEn:
      'Tuberoinfundibular D2 blockade removes tonic dopaminergic inhibition on pituitary lactotrophs; elevated prolactin suppresses hypothalamic GnRH pulsatility, driving hypogonadotropic hypogonadism.',
    psychiatricPresentationTr:
      'Cinsel istek kaybı, erektil disfonksiyon, anorgazmi, kadınlarda oligomenore/amenore, galaktore, erkeklerde jinekomasti; cinsel yan etkiler antipsikotik tedaviye uyumu en sık bozan nedenlerdendir.',
    psychiatricPresentationEn:
      'Reduced libido, erectile/orgasmic dysfunction, oligomenorrhea or amenorrhea, galactorrhea, and gynecomastia — frequently driving covert medication non-adherence.',
    organicDifferentialsTr: [
      'Prolaktinoma veya hipofiz sapı basısı (özellikle >150–250 µg/L değerlerde veya nörolojik bulgu varsa)',
      'Gebelik, primer hipotiroidizm (TRH artışı) ve kronik böbrek yetmezliği',
      'Makroprolaktinemi ve stres/egzersiz/meme uyarısı'
    ],
    organicDifferentialsEn: [
      'Pituitary prolactinoma or stalk compression (especially if >150–250 ng/mL or visual signs)',
      'Pregnancy, primary hypothyroidism, and chronic kidney disease',
      'Macroprolactinemia and physiological stress/post-seizure state'
    ],
    redFlagsTr: [
      'Bitemporal hemianopsi / görme alanı kaybı, yeni baş ağrısı veya kranial sinir felci (hipofiz makroadenomu — acil hipofiz MR)',
      'Antipsikotik dozu ile orantısız aşırı yüksek prolaktin (>200–250 µg/L)'
    ],
    redFlagsEn: [
      'Visual field defects (bitemporal hemianopsia) or new severe headache requiring urgent pituitary MRI',
      'Markedly elevated prolactin (>200–250 ng/mL) disproportionate to antipsychotic dose'
    ],
    recommendedWorkupTr: [
      'Sabah dinlenmiş serum prolaktini (uyanıştan ≥2 saat sonra)',
      'Üreme çağındaki kadınlarda gebelik testi (beta-hCG)',
      'TSH/sT4, böbrek/karaciğer fonksiyonu ve semptomatiklerde estradiol / testosteron'
    ],
    recommendedWorkupEn: [
      'Morning resting serum prolactin (≥2 hours after waking)',
      'Urine or serum pregnancy test in individuals of childbearing potential',
      'TSH/free T4, renal/hepatic panel, and estradiol/total testosterone if hypogonadal symptoms'
    ],
    psychopharmacologyConsiderationsTr:
      'Semptomatik hiperprolaktinemide en güvenli strateji prolaktin-koruyucu bir antipsikotiğe (aripiprazol, ketiapin, olanzapin, klozapin, ziprasidon, lurasidon) geçmek veya seçilmiş olgularda düşük doz parsiyel D2 agonisti aripiprazol eklemektir. Bromokriptin/kabergolin psikoz alevlenmesi riski nedeniyle yalnızca endokrinoloji ile çok dikkatli düşünülmelidir.',
    psychopharmacologyConsiderationsEn:
      'Preferred options for symptomatic hyperprolactinemia are switching to a prolactin-sparing antipsychotic (aripiprazole, quetiapine, lurasidone, olanzapine, clozapine) or adding low-dose adjunctive aripiprazole. Avoid routine dopamine agonists (cabergoline/bromocriptine) without endocrinology co-management due to psychosis relapse risk.',
    precautionsTr: [
      'Uzun süreli amenore veya hipogonadizm osteopeni/osteoporoza zemin hazırlar; >6–12 aylık semptomatik süpresyonda DEXA düşünülmelidir',
      'Düşük östrojen/testosteron hormon bağımlı tümör veya gebelik durumlarında endokrinoloji ile koordine edilmelidir'
    ],
    precautionsEn: [
      'Prolonged hypogonadism >6–12 months accelerates bone mineral loss; consider DEXA screening',
      'Do not suppress suspected prolactinoma diagnosis by attributing >200 ng/mL levels solely to oral low-dose therapy'
    ],
    monitoringTr:
      'Yüksek riskli antipsikotik (risperidon/paliperidon/amisülpirid) başlangıcında bazal ve 3. ayda klinik semptom sorgusu; semptom varsa prolaktin ölçümü.',
    monitoringEn:
      'Screen clinically for galactorrhea, menstrual changes, and sexual dysfunction at every visit on risperidone/paliperidone/amisulpride; measure serum prolactin if symptomatic or baseline risk.',
    referralTriggersTr: [
      'Görüş alanı defekti, baş ağrısı veya >150–200 µg/L prolaktin düzeyi',
      'İlaç değişikliğine rağmen düşmeyen prolaktin veya kemik yoğunluğu kaybı'
    ],
    referralTriggersEn: [
      'Suspected pituitary adenoma (visual changes or prolactin >150–200 ng/mL)',
      'Persistent hyperprolactinemia after switching to prolactin-sparing therapy'
    ],
    specialPopulationsTr:
      'Adölesanlarda ve genç erişkinlerde uzun süreli prolaktin yüksekliği doruk kemik kütlesi kazanımını olumsuz etkileyebilir; ayrıca normal prolaktinli antipsikotiklerde fertilitenin geri dönmesiyle planlanmamış gebelik riski hatırlatılmalıdır.',
    specialPopulationsEn:
      'Adolescents are especially vulnerable to impaired peak bone mass accrual; switching to a prolactin-sparing agent also restores ovulation and requires contraception counseling.',
    clinicalPearlsTr: [
      'Risperidonun aktif metaboliti 9-OH-risperidon (paliperidon) kan-beyin bariyerini daha az geçtiği için düşük dozlarda bile hipofizde güçlü prolaktin artışı yapar.',
      'Aripiprazol eklendiğinde prolaktin hızla normalleşirken olası akatizi yan etkisine dikkat edilmelidir.'
    ],
    clinicalPearlsEn: [
      'Paliperidone crosses the blood-brain barrier poorly, exposing the pituitary (outside the BBB) to disproportionately high D2 blockade and prolactin elevation.',
      'Low-dose adjunctive aripiprazole often normalizes prolactin within weeks, restoring fertility in previously amenorrheic patients.'
    ],
    connections: [
      buildLabAtlasLink('prolactin', 'prolaktin', 'prolactin', 'LabAtlas: Prolaktin', 'LabAtlas: Prolactin'),
      buildLabAtlasLink('estradiol', 'estradiol', 'estradiol', 'LabAtlas: Estradiol', 'LabAtlas: Estradiol'),
      buildPrescribingLink('risperidone', 'Reçeteleme Asistanı: Risperidon', 'Prescribing Assistant: Risperidone')
    ],
    references: [
      'Endocrine Society Clinical Practice Guideline. Diagnosis and Treatment of Hyperprolactinemia.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 6. Cushing Syndrome
  buildTopic({
    id: 'cushing-syndrome',
    definitionTr:
      'Endojen aşırı kortizol üretimi (hipofizer Cushing hastalığı, adrenal adenom, ektopik ACTH) veya ekzojen sistemik glukokortikoid maruziyetine bağlı nöropsikiyatrik, metabolik ve katabolik multisistem sendromdur.',
    definitionEn:
      'Multisystem syndrome caused by chronic endogenous hypercortisolism (pituitary, adrenal, or ectopic ACTH) or exogenous glucocorticoid therapy, frequently presenting with severe psychiatric morbidity.',
    evidenceSummaryTr:
      'Hiperkortizolizmin depresyon, bilişsel bozukluk, emosyonel labilite, mani ve psikoz gelişiminde doğrudan nedensel rol oynadığı ve endojen hiperkortizolizm düzeltildiğinde psikiyatrik belirtilerin belirgin biçimde gerilediği gösterilmiştir.',
    evidenceSummaryEn:
      'Hyper-exposure to glucocorticoids causally precipitates major depression, mania, psychosis, and cognitive impairment; surgical or medical normalization of cortisol frequently leads to substantial psychiatric improvement.',
    evidenceLimitationsTr:
      'Şiddetli primer majör depresyon ve kronik alkol kullanım bozukluğu geçici fonksiyonel hiperkortizolizm ("psödo-Cushing") oluşturarak 1 mg deksametazon baskılama testini yalancı pozitifleştirebilir.',
    evidenceLimitationsEn:
      'Severe melancholic depression and alcohol use disorder can cause functional hypercortisolism ("pseudo-Cushing"), producing false-positive screening tests.',
    pathophysiologyTr:
      'Glukokortikoid fazlalığı hipokampal nöronal plastisiteyi ve prefrontal nörogenezi baskılar, amigdaloid aktiviteyi artırır ve santral dopaminerjik/serotonerjik dengeyi değiştirir.',
    pathophysiologyEn:
      'Sustained glucocorticoid excess induces hippocampal dendritic remodeling, alters prefrontal executive regulation, and perturbs monoaminergic and glutamatergic signaling.',
    psychiatricPresentationTr:
      'Atipik veya ajite depresyon (%50–80 oranında en sık), öfori/hipomani/mani (özellikle ekzojen yüksek doz steroidlerde erken dönemde), paranoid psikoz, şiddetli insomni, dikkat-bellek bozukluğu ve öz kıyım riski.',
    psychiatricPresentationEn:
      'Depressive syndromes (most common in endogenous Cushing), insomnia, irritability, mania/hypomania (particularly early in exogenous steroid bursts), paranoid psychosis, and elevated suicide risk.',
    organicDifferentialsTr: [
      'Ekzojen steroid psikozu / steroid kaynaklı duygudurum bozukluğu',
      'Psödo-Cushing durumları (ağır depresyon, alkolizm, kontrolsüz diyabet)',
      'Bipolar I mani veya şizoafektif bozukluk'
    ],
    organicDifferentialsEn: [
      'Exogenous corticosteroid-induced mood or psychotic disorder',
      'Pseudo-Cushing states (severe depression, alcohol use disorder)',
      'Primary bipolar mania or psychotic depression'
    ],
    redFlagsTr: [
      'Hızla gelişen proksimal kas güçsüzlüğü, mor strialar, dirençli hipertansiyon, hipokalemik alkaloz ve akut psikoz (ektopik ACTH şüphesi — acil)',
      'Akut intihar düşüncesi eşlik eden steroid veya Cushing psikozu'
    ],
    redFlagsEn: [
      'Rapid-onset proximal myopathy, severe hypokalemic alkalosis, refractory hypertension, and acute psychosis (possible ectopic ACTH)',
      'Acute suicidality or severe psychosis during glucocorticoid therapy'
    ],
    recommendedWorkupTr: [
      'Ekzojen steroid maruziyetinin (oral, inhaler, eklem içi, topikal/bitkisel) ayrıntılı sorgusu',
      'Endojen tarama için endokrinoloji ile 1 mg gece deksametazon baskılama testi, gece yarısı tükürük kortizolü veya 24 saatlik idrar serbest kortizolü',
      'K+, glukoz/HbA1c ve kemik yoğunluğu değerlendirmesi'
    ],
    recommendedWorkupEn: [
      'Comprehensive exogenous steroid exposure history (oral, inhaled, intra-articular, topical/herbal)',
      'Endocrine screening: overnight 1 mg dexamethasone suppression test, late-night salivary cortisol, or 24-hour urinary free cortisol',
      'Serum potassium, fasting glucose/HbA1c, and blood pressure'
    ],
    psychopharmacologyConsiderationsTr:
      'Altta yatan hiperkortizolizmin tedavisi esastır. Ekzojen steroid psikozunda mümkünse steroid dozu azaltılırken kısa süreli düşük doz atipik antipsikotik (olanzapin, risperidon, ketiapin) veya lityum/valproat profilaksisi semptomları kontrol altına alır; TSA’lar steroid kaynaklı ajitasyon ve psikozu kötüleştirebilir.',
    psychopharmacologyConsiderationsEn:
      'Treating the underlying hypercortisolism is primary. For severe steroid-induced mania or psychosis while steroids cannot be stopped immediately, short-term atypical antipsychotics (quetiapine, risperidone, olanzapine) are preferred; tricyclics can worsen agitation/delirium.',
    precautionsTr: [
      'Karbamazepin ve fenitoin deksametazon metabolizmasını hızlandırarak 1 mg DST’de yalancı pozitifliğe yol açar',
      'Oral östrojenler CBG’yi artırarak total serum kortizolünü yalancı yüksek gösterir'
    ],
    precautionsEn: [
      'Carbamazepine accelerates dexamethasone clearance, causing false-positive 1 mg DST results',
      'Oral estrogens raise CBG and total serum cortisol without true hypercortisolism'
    ],
    monitoringTr:
      'Kortizol normalleşmesinden sonra bile depresyon ve bilişsel yakınmalar aylarca kısmen sürebileceğinden endokrinoloji ile paralel uzun dönem psikiyatrik takip yapılmalıdır.',
    monitoringEn:
      'Continue psychiatric follow-up even after biochemical remission, as mood and cognitive recovery often lags behind cortisol normalization.',
    referralTriggersTr: [
      'Anormal tarama testi (DST/tükürük/idrar kortizolü) ile endokrinoloji sevki',
      'Hipokalemi veya şiddetli psikoz/suisidalite'
    ],
    referralTriggersEn: [
      'Any positive screening test for endogenous hypercortisolism',
      'Severe steroid psychosis, mania, or suicidality'
    ],
    specialPopulationsTr:
      'Multiple skleroz veya SLE ataklarında yüksek doz pulse steroid alan hastalarda öyküde duygudurum bozukluğu varsa yakın izlem gerekir.',
    specialPopulationsEn:
      'Patients with prior mood history receiving high-dose pulse corticosteroids for MS or SLE flares carry elevated risk of affective relapse.',
    clinicalPearlsTr: [
      'Santral obezite, ay yüz, mor strialar, proksimal miyopati ve tedaviye dirençli depresyon/hipertansiyon bir aradaysa Cushing sendromunu mutlaka düşünün.',
      'Bitkisel zayıflama veya ağrı kremleri gizli ekzojen steroid kaynağı olabilir.'
    ],
    clinicalPearlsEn: [
      'Consider Cushing syndrome when treatment-resistant depression coexists with proximal muscle weakness, purple striae, hypertension, and new diabetes.',
      'Unexplained suppressed morning cortisol in a Cushingoid patient points to surreptitious exogenous steroids.'
    ],
    connections: [
      buildLabAtlasLink('cortisol', 'kortizol', 'cortisol', 'LabAtlas: Kortizol', 'LabAtlas: Cortisol'),
      buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'LabAtlas: Potasyum', 'LabAtlas: Potassium')
    ],
    references: [
      'Endocrine Society Clinical Practice Guideline. The Diagnosis of Cushing’s Syndrome.',
      'Sadock BJ, et al. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.'
    ]
  }),

  // 7. Adrenal Insufficiency
  buildTopic({
    id: 'adrenal-insufficiency',
    definitionTr:
      'Adrenal korteksin yetersiz glukokortikoid (ve primer formda mineralokortikoid) üretimiyle karakterize, sıklıkla yavaş gelişip depresyon, anoreksiya nervoza veya kronik yorgunluk sendromuyla karıştırılan yaşamı tehdit edici endokrin hastalıktır.',
    definitionEn:
      'Life-threatening deficiency of adrenal glucocorticoids (and mineralocorticoids in primary Addison disease) that frequently masquerades as depression, chronic fatigue, or anorexia nervosa before adrenal crisis.',
    evidenceSummaryTr:
      'Kortizol eksikliğinin letarji, anoreksi, bulantı, hiponatremi ve akut adrenal krizde deliryum/psikoza doğrudan neden olduğu ve fizyolojik hidrokortizon replasmanı ile hızla düzeldiği kanıtlanmıştır.',
    evidenceSummaryEn:
      'Glucocorticoid/mineralocorticoid deficiency directly causes fatigue, anorexia, hyponatremia, and crisis delirium/psychosis, resolving promptly with physiological corticosteroid replacement.',
    evidenceLimitationsTr:
      'Erken belirtiler spesifik değildir; sabah kortizolü <3 µg/dL tanısal iken ara değerler (3–15 µg/dL) ACTH stimülasyon testi olmadan dışlanamaz.',
    evidenceLimitationsEn:
      'Early symptoms overlap heavily with functional fatigue and depression; indeterminate morning cortisol (3–15 µg/dL) requires cosyntropin stimulation testing.',
    pathophysiologyTr:
      'Kortizol ve aldosteron eksikliği serbest su atılımını bozarak ADH salınımını artırır (hiponatremi), sodyum kaybı ve vasküler katekolamin duyarsızlığıyla ortostatik hipotansiyon ve nöropsikiyatrik disfonksiyon oluşturur.',
    pathophysiologyEn:
      'Cortisol deficiency impairs free-water clearance and increases vasopressin release (hyponatremia), while aldosterone loss causes volume depletion, hyperkalemia, and cerebral hypoperfusion.',
    psychiatricPresentationTr:
      'Progresif halsizlik, anhedoni, apati, iştahsızlık, belirgin kilo kaybı (anoreksiya nervoza ile karışabilir), anksiyete, kognitif yavaşlama ve akut krizde dezoryantasyon veya psikotik deliryum.',
    psychiatricPresentationEn:
      'Apathy, depressed mood, profound anorexia and weight loss (misdiagnosed as anorexia nervosa), orthostatic dizziness mistaken for panic, and delirium/psychosis during crisis.',
    organicDifferentialsTr: [
      'Majör depresif bozukluk ve anoreksiya nervoza',
      'Hipotiroidizm ve hipopitüitarizm',
      'İlaç kaynaklı SIADH (hiponatremi ayrımı)'
    ],
    organicDifferentialsEn: [
      'Major depressive disorder and anorexia nervosa',
      'Hypothyroidism and panhypopituitarism',
      'Psychotropic-induced SIADH'
    ],
    redFlagsTr: [
      'Şiddetli hipotansiyon/şok, kusma, karın ağrısı, hipoglisemi, hiponatremi ve konfüzyon (akut adrenal kriz — ACTH/kortizol kanı alınıp beklenmeden acil IV hidrokortizon ve salin!)',
      'Deri kıvrımlarında ve mukozalarda hiperpigmentasyon (primer Addison)'
    ],
    redFlagsEn: [
      'Refractory hypotension, vomiting, abdominal pain, hypoglycemia, hyponatremia, and delirium (adrenal crisis: administer IV hydrocortisone and isotonic saline immediately)',
      'Hyperpigmentation of palmar creases, scars, or buccal mucosa (primary Addison disease)'
    ],
    recommendedWorkupTr: [
      'Sabah 08:00 serum kortizolü ve eşzamanlı plazma ACTH',
      'Serum Na+, K+ (primerde hiperkalemi), glukoz ve kreatinin',
      'Kesin tanı için endokrinolojide standart kosintropin (ACTH) uyarı testi'
    ],
    recommendedWorkupEn: [
      '08:00 AM serum cortisol paired with plasma ACTH',
      'Electrolytes (hyponatremia, hyperkalemia in primary AI), fasting glucose, and SCr',
      'Cosyntropin (ACTH) stimulation testing via endocrinology'
    ],
    psychopharmacologyConsiderationsTr:
      'Fizyolojik replasman başlatılmadan tek başına antidepresan veya antipsikotik verilmesi hipotansiyon ve adrenal krizi tetikleyebilir. Trazodon, ketiapin ve klorpromazin gibi alfa-1 bloker ajanlar ortostatik çöküşü derinleştirir. Karbamazepin ve fenitoin hidrokortizon metabolizmasını hızlandırarak adrenal yetmezliği alevlendirebilir.',
    psychopharmacologyConsiderationsEn:
      'Treating misdiagnosed depression alone fails and risks cardiovascular collapse. Avoid alpha-1 blocking psychotropics (chlorpromazine, trazodone, quetiapine) before stabilization. Enzyme inducers (carbamazepine) accelerate hydrocortisone clearance and necessitate higher steroid doses.',
    precautionsTr: [
      'Adrenal kriz şüphesinde laboratuvar sonucunu beklemek ölümcüldür; acil tıbbi müdahale önceliklidir',
      'Primer adrenal yetmezliği olan hastada SSRI ilişkili SIADH ek hiponatremi yapabilir'
    ],
    precautionsEn: [
      'Never delay emergency hydrocortisone when adrenal crisis is clinically suspected',
      'Monitor sodium closely if SSRIs are co-prescribed in adrenal insufficiency'
    ],
    monitoringTr:
      'Endokrinoloji takibiyle stres dozu kurallarının ("sick-day rules") doğrulanması ve ortostatik KB ile elektrolitlerin periyodik kontrolü.',
    monitoringEn:
      'Confirm patient education on sick-day stress dosing and monitor orthostatic blood pressure and serum electrolytes periodically.',
    referralTriggersTr: [
      'Düşük sabah kortizolü (<5 µg/dL), ortostatik hipotansiyon veya açıklanamayan hiponatremi/hiperpigmentasyon',
      'Şüpheli adrenal kriz (acil servis)'
    ],
    referralTriggersEn: [
      'Low morning cortisol (<5 µg/dL), unexplained hyponatremia/hyperkalemia, or hyperpigmentation',
      'Any signs of impending adrenal crisis (emergency transfer)'
    ],
    specialPopulationsTr:
      'Uzun süreli kronik steroid kullanan hastaların ilacı aniden kesmesi sekonder adrenal yetmezlik ve akut depresif/deliryum tablosu doğurabilir.',
    specialPopulationsEn:
      'Abrupt cessation of chronic exogenous corticosteroids causes tertiary adrenal insufficiency presenting with fatigue, mood crash, and hypotension.',
    clinicalPearlsTr: [
      '"Anoreksiya nervoza" diye yönlendirilen ancak beden algısı bozukluğu olmayan, tuz aşeren ve ortostatik hipotansiyonu bulunan hastada Addison hastalığını ekarte edin.',
      'Kortizol eksikliği tek başına TSH’ı hafif yükseltebilir; tiroid replasmanı öncesi adrenal yetmezlik varsa önce steroid verilmelidir.'
    ],
    clinicalPearlsEn: [
      'Salt craving, orthostatic hypotension, and weight loss without body-image distortion should prompt immediate screening for Addison disease.',
      'Replacing levothyroxine before correcting unrecognized adrenal insufficiency can precipitate an adrenal crisis.'
    ],
    connections: [
      buildLabAtlasLink('cortisol', 'kortizol', 'cortisol', 'LabAtlas: Kortizol', 'LabAtlas: Cortisol'),
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum', 'LabAtlas: Sodium'),
      buildMedCalcLink('orthostatic-bp', 'ortostatik-kan-basinci', 'orthostatic-blood-pressure', 'MedCalc: Ortostatik KB', 'MedCalc: Orthostatic BP')
    ],
    references: [
      'Endocrine Society Clinical Practice Guideline. Diagnosis and Treatment of Primary Adrenal Insufficiency.',
      'Stern TA, et al. Massachusetts General Hospital Comprehensive Clinical Psychiatry.'
    ]
  }),

  // 8. PCOS
  buildTopic({
    id: 'pcos',
    definitionTr:
      'Üreme çağındaki kadınlarda ovulatuvar disfonksiyon, klinik veya biyokimyasal hiperandrojenizm ve/veya polikistik over morfolojisi ile tanımlanan yaygın endokrin-metabolik sendromdur.',
    definitionEn:
      'Common endocrine-metabolic disorder in reproductive-aged individuals characterized by ovulatory dysfunction, clinical/biochemical hyperandrogenism, and polycystic ovarian morphology.',
    evidenceSummaryTr:
      'PKOS ile depresyon, anksiyete bozuklukları ve yeme bozuklukları arasında güçlü çift yönlü epidemiyolojik ilişki vardır; ayrıca valproat tedavisinin üreme çağındaki kadınlarda PKOS benzeri hiperandrojenizm ve polikistik over bulgularını tetikleyebildiği klinik çalışmalarda gösterilmiştir.',
    evidenceSummaryEn:
      'Strong bidirectional epidemiological links exist between PCOS and depression, anxiety, and binge eating; additionally, valproate therapy in reproductive-aged females is clinically associated with iatrogenic hyperandrogenism and PCOS features.',
    evidenceLimitationsTr:
      'Antipsikotiklere bağlı prolaktin yüksekliği de oligomenore yaparak PKOS ile karışabilir; tanı koymadan önce hiperprolaktinemi, tiroid ve gebelik dışlanmalıdır.',
    evidenceLimitationsEn:
      'Antipsychotic-induced hyperprolactinemia independently causes oligomenorrhea and must be ruled out alongside hypothyroidism before diagnosing PCOS.',
    pathophysiologyTr:
      'İnsülin direnci, over teka hücrelerinden androjen üretimini artırır; kronik inflamasyon, beden imajı/infertilite stresi ve olası nöroendokrin etkileşimler duygudurum ve anksiyete riskini yükseltir.',
    pathophysiologyEn:
      'Hyperinsulinemia drives ovarian androgen excess; chronic metabolic burden, hirsutism/infertility distress, and neuroendocrine factors elevate mood and eating-disorder vulnerability.',
    psychiatricPresentationTr:
      'Depresif belirtiler, yaygın ve sosyal anksiyete, tıkınırcasına yeme bozukluğu (binge eating), cinsel işlev güçlüğü ve beden algısı sıkıntısı.',
    psychiatricPresentationEn:
      'Increased prevalence of depression, generalized/social anxiety, binge-eating disorder, body-image distress, and sexual dysfunction.',
    organicDifferentialsTr: [
      'Antipsikotik ilişkili hiperprolaktinemi (amenore/oligomenore nedeni)',
      'Hipotiroidizm ve non-klasik konjenital adrenal hiperplazi',
      'Cushing sendromu veya androjen salgılayan tümör (hızlı virilizasyonda)'
    ],
    organicDifferentialsEn: [
      'Antipsychotic hyperprolactinemia',
      'Hypothyroidism and non-classic congenital adrenal hyperplasia',
      'Cushing syndrome or androgen-secreting neoplasm (rapid virilization)'
    ],
    redFlagsTr: [
      'Hızlı ilerleyen virilizasyon (ses kalınlaşması, klitoromegali, hızlı erkek tipi kellik — tümör dışlanmalı)',
      'Ciddi yeme bozukluğu veya suisidal depresyon'
    ],
    redFlagsEn: [
      'Rapidly progressive virilization (deepening voice, clitoromegaly — urgent endocrine tumor workup)',
      'Severe binge-purge behavior or suicidal depression'
    ],
    recommendedWorkupTr: [
      'TSH, prolaktin, gebelik testi ve 17-OH progesteron (dışlama için)',
      'Total/serbest testosteron, DHEAS',
      'OGTT veya açlık glukoz/HbA1c ve açlık lipid profili'
    ],
    recommendedWorkupEn: [
      'TSH, prolactin, beta-hCG, and 17-hydroxyprogesterone (exclusion panel)',
      'Total/free testosterone and DHEAS',
      'Fasting glucose/HbA1c (or OGTT) and fasting lipid profile'
    ],
    psychopharmacologyConsiderationsTr:
      'Valproat, üreme çağındaki kadınlarda hem yüksek teratojenite/nörogelişimsel riski hem de PKOS/hiperandrojenizm tetiklemesi nedeniyle bipolar bozuklukta mümkün olduğunca kaçınılmalıdır; lamotrijin, lityum (gebelik danışmanlığıyla) veya metabolik olarak nötr atipik antipsikotikler tercih edilir. Kilo artırıcı antipsikotikler (olanzapin, klozapin) ve mirtazapin PKOS insülin direncini ağırlaştırır.',
    psychopharmacologyConsiderationsEn:
      'Avoid valproate in females of reproductive potential whenever alternatives exist (both for teratogenicity and valproate-induced PCOS/hyperandrogenism); consider lamotrigine or metabolically neutral options. Weight-promoting psychotropics aggravate PCOS insulin resistance.',
    precautionsTr: [
      'Uluslararası PKOS kılavuzları tüm PKOS hastalarında depresyon ve anksiyete taramasını önerir',
      'Yüksek androjen + kilo artışlı olgularda valproat kullanımı yeniden değerlendirilmelidir'
    ],
    precautionsEn: [
      'International PCOS guidelines recommend routine screening for depression, anxiety, and disordered eating at diagnosis',
      'Review valproate indication and switch if clinically safe in women with hyperandrogenism or weight gain'
    ],
    monitoringTr:
      'Menstrüel siklus düzeni, kilo/bel çevresi, kan basıncı, glukoz/HbA1c ve lipidlerin 6–12 ayda bir izlenmesi.',
    monitoringEn:
      'Track menstrual regularity, BMI/waist circumference, blood pressure, and metabolic labs every 6–12 months.',
    referralTriggersTr: [
      'Adet düzensizliği, hirsutizm, infertilite veya prediyabet/diyabet saptanması (endokrinoloji/jinekoloji)',
      'Hızlı virilizasyon bulguları'
    ],
    referralTriggersEn: [
      'Confirmed hyperandrogenism, oligomenorrhea, fertility planning, or prediabetes (endocrinology/gynecology)',
      'Rapid virilization signs'
    ],
    specialPopulationsTr:
      'Adölesanlarda menarştan sonraki ilk yıllarda fizyolojik anovülasyon görülebileceğinden erken dönemde aşırı PKOS etiketlemesinden kaçınılmalıdır.',
    specialPopulationsEn:
      'Avoid premature PCOS labeling in early post-menarcheal adolescents where irregular cycles can be physiological; monitor longitudinal trends.',
    clinicalPearlsTr: [
      'Valproat kullanan genç kadında adet düzensizliği, akne ve kilo artışı geliştiğinde sadece jinekolojik değil ilaca bağlı PKOS olasılığını değerlendirin.',
      'PKOS’lu hastalarda kilo nötr (aripiprazol, lurasidon, bupropion, sertralin/fluoksetin) seçimler yaşam kalitesini belirgin iyileştirir.'
    ],
    clinicalPearlsEn: [
      'New oligomenorrhea, hirsutism, and weight gain on valproate should prompt consideration of drug-induced PCOS and safer mood-stabilizer alternatives.',
      'International PCOS guidelines explicitly recommend routine screening for depression, anxiety, and eating disorders.'
    ],
    connections: [
      buildLabAtlasLink('testosterone', 'testosteron', 'testosterone', 'LabAtlas: Testosteron', 'LabAtlas: Testosterone'),
      buildLabAtlasLink('prolactin', 'prolaktin', 'prolactin', 'LabAtlas: Prolaktin', 'LabAtlas: Prolactin'),
      buildPrescribingLink('valproate', 'Reçeteleme Asistanı: Valproat', 'Prescribing Assistant: Valproate')
    ],
    references: [
      'Teede HJ, et al. Recommendations from the 2023 International Evidence-based Guideline for the Assessment and Management of Polycystic Ovary Syndrome.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 9. Hypertension
  buildTopic({
    id: 'hypertension',
    definitionTr:
      'Ölçüm standartlarına uygun tekrarlı ölçümlerde arteryel kan basıncının klinik eşiklerin üzerinde seyretmesidir; psikiyatride SNRI’lar, stimülanlar, bupropion ve MAOİ’ler üzerinden doğrudan farmakodinamik etkileşim gösterir.',
    definitionEn:
      'Persistently elevated systemic arterial blood pressure on standardized measurements, directly interacting in psychiatry with SNRIs, stimulants, bupropion, and MAOI dietary/drug crises.',
    evidenceSummaryTr:
      'Venlafaksin (özellikle >150–225 mg/gün), duloksetin, metilfenidat/amfetaminler ve MAOİ + tiramin/sempatomimetik birlikteliğinin kan basıncını doza bağımlı veya akut kriz düzeyinde yükselttiği klinik olarak kanıtlanmıştır. Panik bozukluğun ise geçici ölçüm yükselmeleri ve beyaz önlük etkisi yarattığı bilinir.',
    evidenceSummaryEn:
      'Venlafaxine (dose-dependent, especially ≥150–225 mg/day), duloxetine, stimulants, bupropion, and MAOI tyramine/sympathomimetic interactions causally elevate blood pressure; anxiety itself drives transient surges and white-coat elevation.',
    evidenceLimitationsTr:
      'Tek klinik ölçümle tanı konmamalı; panik atak sırasındaki adrenerjik KB yükselmesi ile kronik esansiyel hipertansiyon evde/ambülatuvar KB izlemiyle ayrılmalıdır.',
    evidenceLimitationsEn:
      'Single-visit clinic elevations during acute anxiety do not diagnose chronic hypertension; verify with home or ambulatory BP monitoring.',
    pathophysiologyTr:
      'Noradrenalin geri alım inhibisyonu (SNRI, atomoksetin, TSA) veya salınımı (stimülanlar) periferik alfa/beta adrenerjik vasküler tonusu artırır; MAO-A inhibisyonu barsak ve sinapstaki tiramin yıkımını engelleyerek masif noradrenalin boşalması yaratır.',
    pathophysiologyEn:
      'Norepinephrine reuptake blockade or release increases systemic vascular resistance and heart rate; MAO inhibition blocks tyramine catabolism, risking acute hypertensive crisis.',
    psychiatricPresentationTr:
      'Çoğunlukla asemptomatiktir; akut krizde baş ağrısı, çarpıntı, göğüs sıkışması ve panik benzeri ölüm korkusu görülebilir.',
    psychiatricPresentationEn:
      'Usually asymptomatic until severe; hypertensive urgencies/emergencies present with headache, chest discomfort, visual changes, and anxiety/panic.',
    organicDifferentialsTr: [
      'Beyaz önlük hipertansiyonu / akut panik atağa ikincil adrenerjik yükselme',
      'Feokromositoma, tirotoksikoz ve obstrüktif uyku apnesi',
      'NSAİİ, dekonjestan (psödoefedrin) veya kokain/amfetamin kullanımı'
    ],
    organicDifferentialsEn: [
      'White-coat hypertension or acute panic-related blood pressure surge',
      'Pheochromocytoma, obstructive sleep apnea, and thyrotoxicosis',
      'Surreptitious NSAIDs, decongestants, or illicit stimulants'
    ],
    redFlagsTr: [
      'KB ≥180/120 mmHg ile birlikte göğüs ağrısı, nefes darlığı, nörolojik defisit, papilödem veya akut böbrek hasarı (hipertansif acil)',
      'MAOİ kullanan hastada enseden başlayan zonklayıcı baş ağrısı ve şiddetli KB sıçraması (tiramin krizi)'
    ],
    redFlagsEn: [
      'BP ≥180/120 mmHg with end-organ signs (chest pain, dyspnea, focal neurology, papilledema — hypertensive emergency)',
      'Throbbing occipital headache and acute hypertension on an MAOI (tyramine crisis)'
    ],
    recommendedWorkupTr: [
      'Standart dinlenmiş kol KB ölçümü + evde 7 günlük veya 24 saatlik ABPM doğrulaması',
      'MAP hesaplaması, temel elektrolit/kreatinin/eGFR, uACR, glukoz, lipid ve EKG',
      'Genç/dirençli hipertansiyonda ikincil neden (renal, OSAS, Cushing, feokromositoma) taraması'
    ],
    recommendedWorkupEn: [
      'Standardized resting BP plus home or 24-hour ambulatory BP confirmation',
      'MAP check, serum electrolytes, SCr/eGFR, uACR, glucose/HbA1c, lipids, and ECG',
      'Secondary hypertension screen in young-onset or resistant cases'
    ],
    psychopharmacologyConsiderationsTr:
      'Kontrolsüz hipertansiyonda yüksek doz venlafaksin, stimülanlar ve MAOİ başlanmamalıdır. Tiazid diüretikleri ve ACEi/ARB’ler lityum klirensini azaltarak lityum toksisitesini tetikleyebilir (diüretik başlandığında lityum düzeyi sıkı izlenmeli ve doz azaltımı düşünülmelidir). Beta-blokerlerin (özellikle lipofilik propranolol) depresyon yaptığı yönündeki eski varsayım güncel verilerde net kanıtlanmamıştır ancak yeni başlayan yorgunluk/uyku değişikliği izlenir.',
    psychopharmacologyConsiderationsEn:
      'Stabilize uncontrolled hypertension before initiating high-dose venlafaxine, stimulants, or MAOIs. Importantly, thiazide diuretics, ACE inhibitors, and ARBs reduce renal lithium clearance and can precipitate lithium toxicity — check serum lithium 5–7 days after adding or changing these antihypertensives.',
    precautionsTr: [
      'Antihipertansifler + alfa-1 bloker psikotroplar (klozapin, ketiapin, trazodon) ciddi ortostatik hipotansiyon yapabilir',
      'Klonidin veya guanfasin ani kesildiğinde rebound hipertansif kriz gelişebilir'
    ],
    precautionsEn: [
      'Combining antihypertensives with alpha-1 blocking psychotropics increases syncope and fall risk',
      'Never abruptly stop clonidine or guanfacine (rebound hypertension)'
    ],
    monitoringTr:
      'SNRI (özellikle venlafaksin >150 mg), stimülan veya bupropion başlangıcında ve her doz artışında kan basıncı ve nabız takibi.',
    monitoringEn:
      'Check BP and pulse at baseline and after every dose titration of venlafaxine, duloxetine, bupropion, or stimulants.',
    referralTriggersTr: [
      'Doğrulanmış evre 2 hipertansiyon, hedef organ hasarı veya hipertansif acil',
      'Dirençli hipertansiyon veya ikincil hipertansiyon şüphesi'
    ],
    referralTriggersEn: [
      'Confirmed stage 2 hypertension, target-organ injury, or hypertensive emergency',
      'Suspected secondary or treatment-resistant hypertension'
    ],
    specialPopulationsTr:
      'Yaşlılarda izole sistolik hipertansiyon sıktır; yoğun KB düşürme çabası ortostatik senkop ve kognitif hipoperfüzyon yapabilir.',
    specialPopulationsEn:
      'Older adults with isolated systolic hypertension are prone to orthostatic hypotension when psychotropic alpha-blockers are combined with antihypertensives.',
    clinicalPearlsTr: [
      'Lityum kullanan stabil hastaya aile hekimi veya kardiyolog tarafından hidroklorotiyazid/ACEi başlanması acil serviste lityum intoksikasyonunun en klasik nedenlerindendir.',
      'Panik atak sırasında 170/100 mmHg çıkan KB değerine değil, sakinleştikten sonraki bazal değere göre hipertansiyon tanısı konur.'
    ],
    clinicalPearlsEn: [
      'Initiation of a thiazide diuretic or ACE inhibitor/ARB in a previously stable lithium patient is a classic preventable trigger of lithium toxicity.',
      'Re-measure BP after panic symptoms subside before diagnosing chronic hypertension.'
    ],
    connections: [
      buildMedCalcLink('map', 'ortalama-arter-basinci', 'mean-arterial-pressure', 'MedCalc: Ortalama Arter Basıncı', 'MedCalc: Mean Arterial Pressure'),
      buildLabAtlasLink('lithium', 'lityum-duzeyi', 'lithium-level', 'LabAtlas: Lityum TDM', 'LabAtlas: Lithium TDM'),
      buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum', 'Prescribing Assistant: Lithium')
    ],
    references: [
      'ESC/ESH & ACC/AHA Guidelines for the Management of Arterial Hypertension.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 10. Arrhythmias & Palpitations
  buildTopic({
    id: 'arrhythmias-palpitations',
    definitionTr:
      'Atriyal fibrilasyon, supraventriküler taşikardi (SVT), ventriküler ektopi veya postüral ortostatik taşikardi sendromu (POTS) gibi kalp ritim/iletkenlik anormalliklerinin çarpıntı ve anksiyete olarak algılanmasıdır.',
    definitionEn:
      'Cardiac rhythm or autonomic rate disturbances (SVT, atrial fibrillation, premature beats, POTS) that present with palpitations and closely overlap with or get misdiagnosed as panic disorder.',
    evidenceSummaryTr:
      'Gerçek aritmilerin otonom uyarılmayla akut panik ve ölüm korkusu belirtilerini birebir taklit edebildiği ve yanlışlıkla yalnızca anksiyete tedavisiyle gecikme yaşanabildiği kanıtlanmıştır.',
    evidenceSummaryEn:
      'Paroxysmal arrhythmias (especially AVNRT/SVT and AF) frequently mimic panic attacks and suffer diagnostic delay when misattributed solely to primary anxiety.',
    evidenceLimitationsTr:
      'Semptomsuz dönemdeki normal 12 derivasyonlu istirahat EKG’si paroksismal aritmiyi dışlamaz; semptom anında kayıt (Holter/event recorder) gerekebilir.',
    evidenceLimitationsEn:
      'A normal resting 12-lead ECG between episodes does not rule out paroxysmal SVT or atrial fibrillation; ambulatory monitoring is often required.',
    pathophysiologyTr:
      'Ani kalp hızı sıçraması ve atım hacmi düşüşü baroreseptör refleksini ve serebral tehdit algısını aktive ederek çarpıntı, nefes açlığı ve baş dönmesi üretir.',
    pathophysiologyEn:
      'Sudden rate/rhythm shifts reduce stroke volume and trigger sympathetic surges, dyspnea, presyncope, and secondary fear conditioning.',
    psychiatricPresentationTr:
      'Ani başlayıp ani duran ("ışık düğmesi gibi") çarpıntılar, göğüste tekleme hissi, nefes darlığı, yaklaşan felaket hissi ve kaçınma davranışları (ikincil agorafobi).',
    psychiatricPresentationEn:
      'Abrupt-onset/offset palpitations ("on-off switch"), presyncope, chest fluttering, fear of dying, and secondary phobic avoidance.',
    organicDifferentialsTr: [
      'Paroksismal SVT / AVNRT, atriyal fibrilasyon ve atriyal flatter',
      'Ventriküler taşikardi, uzun QT sendromu, Brugada veya WPW',
      'Anemi, hipertiroidizm, POTS, kafein/stimülan maruziyeti ve panik bozukluk'
    ],
    organicDifferentialsEn: [
      'Paroxysmal SVT, atrial fibrillation, and atrial flutter',
      'Ventricular arrhythmia, congenital/acquired long QT, WPW syndrome',
      'Thyrotoxicosis, anemia, POTS, stimulant excess, and panic disorder'
    ],
    redFlagsTr: [
      'Eforla veya yatarken senkop, ailede açıklanamayan erken ani ölüm öyküsü, göğüs ağrısı veya yapısal kalp hastalığı eşlikçiliği',
      'Ani başlayıp ani kesilen, çok hızlı (>150–180/dk) düzenli veya düzensiz çarpıntı'
    ],
    redFlagsEn: [
      'Syncope (especially exertional or supine), chest pain, known structural heart disease, or family history of sudden cardiac death',
      'Sudden-onset/offset sustained tachycardia (>150 bpm) or irregular pulse'
    ],
    recommendedWorkupTr: [
      '12 derivasyonlu EKG (PR, delta dalgası, QTc, iskemi, AF)',
      'Semptom sıklığına göre 24–72 saatlik Holter veya olay kaydedici (event monitor)',
      'TSH, CBC (anemi), K+, Mg2+ ve gerekirse ekokardiyografi'
    ],
    recommendedWorkupEn: [
      '12-lead ECG (QTc, delta waves, arrhythmia, ischemia)',
      '24–72h Holter or ambulatory patch/event monitor correlated with symptom diary',
      'TSH, hemoglobin, potassium, and magnesium'
    ],
    psychopharmacologyConsiderationsTr:
      'Yapısal kalp hastalığı veya aritmi şüphesi dışlanana dek trisiklik antidepresanlar (özellikle amitriptilin/klomipramin — sodyum kanal blokajı) ve QTc uzatan yüksek riskli ajanlardan kaçınılmalıdır. Antikoagülan (DOAC/varfarin) alan AF hastalarında SSRI/SNRI eklendiğinde kanama riski artar; mirtazapin/bupropion veya gastroproteksiyonlu düşük etkileşimli SSRI (sertralin/essitalopram) kardiyoloji ile değerlendirilir. Varfarin + fluoksetin/fluvoksamin CYP etkileşimi INR’yi yükseltir.',
    psychopharmacologyConsiderationsEn:
      'Avoid TCAs (Class IA/IC-like sodium channel blockade) and QT-prolonging antipsychotics until arrhythmias are evaluated. In atrial fibrillation patients on anticoagulants (DOACs/warfarin), SSRIs increase bleeding risk — avoid fluoxetine/fluvoxamine with warfarin (CYP2C9) and assess GI bleeding prophylaxis.',
    precautionsTr: [
      'Psikiyatrik stimülanlar, yüksek doz bupropion ve antikolinerjikler taşiaritmiyi tetikleyebilir',
      'Sotalol, amiodaron ve kinidin gibi antiaritmiklerle QTc uzatan psikotropların birleştirilmesi kontrendikedir'
    ],
    precautionsEn: [
      'Avoid combining Class IA/III antiarrhythmics (amiodarone, sotalol) with QT-prolonging psychotropics',
      'Stimulants and antimuscarinics can precipitate symptomatic SVT or AF'
    ],
    monitoringTr:
      'EKG, QTc (Fridericia) ve elektrolitler; antikoagülan alanlarda kanama bulguları ve INR (varfarinde).',
    monitoringEn:
      'Monitor ECG/QTc (Fridericia) and electrolytes; watch for bruising/bleeding and INR when SSRIs are paired with anticoagulants.',
    referralTriggersTr: [
      'Senkop, pre-eksitasyon (WPW), yapısal kalp hastalığı veya saptanan aritmi (kardiyoloji)',
      'QTc ≥500 ms veya senkop eşlikli çarpıntı (acil)'
    ],
    referralTriggersEn: [
      'Syncope, WPW delta wave, structural heart disease, or documented arrhythmia (cardiology)',
      'QTc ≥500 ms or palpitations accompanied by syncope (urgent)'
    ],
    specialPopulationsTr:
      'Genç kadınlarda daha sık görülen POTS tablosu (ayağa kalkınca 10 dk içinde ortostatik hipotansiyon olmadan KAH ≥30/dk artış) sıklıkla panik bozukluk olarak yanlış tanı alır.',
    specialPopulationsEn:
      'Postural orthostatic tachycardia syndrome (POTS) frequently affects young adults and is commonly misdiagnosed as primary panic disorder.',
    clinicalPearlsTr: [
      'Klinik öyküde çarpıntının "aniden başlayıp aniden bitmesi" ve vagal manevralarla (ıkınma, yüze soğuk su) durması panik ataktan ziyade SVT lehinedir.',
      'Atriyal fibrilasyonda en nötr CYP profiline sahip antidepresanlardan sertralin genellikle tercih edilse de antiplatelet/antikoagülan kanama riski daima göz önünde bulundurulmalıdır.'
    ],
    clinicalPearlsEn: [
      'Sudden "on-off" palpitations terminated by Valsalva maneuvers point strongly toward SVT rather than panic disorder.',
      'Always evaluate orthostatic heart rate and resting ECG before labeling recurrent palpitations as somatic anxiety.'
    ],
    connections: [
      buildExistingCalcLink('qtc', 'Mevcut Araç: QTc Hesaplayıcı', 'Existing Tool: QTc Calculator'),
      buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'LabAtlas: Potasyum', 'LabAtlas: Potassium'),
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH', 'LabAtlas: TSH')
    ],
    references: [
      'ESC Guidelines for the Management of Patients with Supraventricular Tachycardia / Atrial Fibrillation.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 11. QTc Prolongation & Psychiatric Treatment
  buildTopic({
    id: 'qt-prolongation-psych',
    definitionTr:
      'EKG’de ventriküler depolarizasyon-repolarizasyon süresinin (QTc) uzaması ve buna bağlı yaşamı tehdit eden polimorfik ventriküler taşikardi (Torsades de Pointes — TdP) riskinin psikofarmakolojik yönetimidir.',
    definitionEn:
      'Prolongation of cardiac ventricular repolarization (QTc) predisposing to torsades de pointes (TdP), requiring structured ECG, electrolyte, and drug-interaction risk management in psychiatry.',
    evidenceSummaryTr:
      'Belirli psikotropların (IV haloperidol, ziprasidon, sertindol, pimozid, tioridazin, yüksek doz sitalopram/essitalopram, TSA, metadon) hERG potasyum kanallarını bloke ederek QTc uzattığı ve hipokalemi/hipomagnezemi varlığında TdP riskini katladığı kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'hERG potassium-channel blockade by specific psychotropics (IV haloperidol, ziprasidone, thioridazine, pimozide, high-dose citalopram/escitalopram, TCAs, methadone) causally prolongs QTc and triggers TdP, particularly alongside hypokalemia or bradycardia.',
    evidenceLimitationsTr:
      'Bazett formülü kalp hızı >90/dk olduğunda QTc’yi yapay olarak yüksek hesaplar ve gereksiz ilaç kesimine yol açabilir; taşikardide Fridericia (veya Framingham/Hodges) formülü kullanılmalıdır.',
    evidenceLimitationsEn:
      'Bazett’s formula overcorrects QTc at heart rates >90 bpm and may create false-positive alerts; Fridericia correction is preferred in tachycardia.',
    pathophysiologyTr:
      'hERG (IKr) gecikmiş rektifiyer potasyum kanal blokajı aksiyon potansiyeli süresini uzatarak erken art-depolarizasyonlara ve R-on-T fenomeni üzerinden Torsades de Pointes’e zemin hazırlar.',
    pathophysiologyEn:
      'Inhibition of IKr (hERG) potassium channels delays phase 3 repolarization, generating early afterdepolarizations that can initiate polymorphic ventricular tachycardia (TdP).',
    psychiatricPresentationTr:
      'Uzamış QTc’nin kendisi asemptomatiktir; aritmi gelişirse presenkop, senkop, nöbet benzeri konvülsiyon (hipoksik senkop) veya ani kardiyak arrest görülür.',
    psychiatricPresentationEn:
      'Asymptomatic until arrhythmia onset; TdP presents with sudden palpitations, dizziness, syncope, hypoxic seizure-like activity, or sudden cardiac death.',
    organicDifferentialsTr: [
      'Konjenital uzun QT sendromu',
      'Hipokalemi, hipomagnezemi, hipokalsemi (yeme bozuklukları, alkol, diüretikler)',
      'Sınıf IA/III antiaritmikler, makrolidler, florokinolonlar, ondansetron, metadon'
    ],
    organicDifferentialsEn: [
      'Congenital long QT syndrome',
      'Hypokalemia, hypomagnesemia, hypocalcemia',
      'Co-prescribed QT-prolonging drugs (amiodarone, fluoroquinolones, macrolides, ondansetron, methadone)'
    ],
    redFlagsTr: [
      'QTc ≥500 ms veya bazale göre ≥60 ms artış (ilacı hemen durdurun/değiştirin ve elektrolit + telemetri değerlendirin)',
      'Açıklanamayan senkop veya ailede ani kardiyak ölüm öyküsü'
    ],
    redFlagsEn: [
      'QTc ≥500 ms or ≥60 ms increase from baseline (immediate drug review, ECG monitoring, electrolyte correction)',
      'Unexplained syncope while on QT-prolonging medications'
    ],
    recommendedWorkupTr: [
      '12 derivasyonlu EKG ve Fridericia QTc hesabı (dal bloğunda düzeltilmiş değerlendirme)',
      'Serum K+, Mg2+ ve düzeltilmiş Ca2+',
      'Tam ilaç listesi ve CYP inhibisyon (plazma düzeyi yükselten) taraması'
    ],
    recommendedWorkupEn: [
      '12-lead ECG with Fridericia QTc calculation',
      'Serum potassium, magnesium, and albumin-corrected calcium',
      'Comprehensive review of concurrent QT-prolonging drugs and CYP inhibitors'
    ],
    psychopharmacologyConsiderationsTr:
      'En düşük QTc riskli antipsikotikler: aripiprazol, lurasidon, brekspiprazol; olanzapin ve risperidon genellikle düşük-orta risktedir. En düşük QTc riskli antidepresanlar: sertralin, fluoksetin, duloksetin, bupropion, mirtazapin. Sitalopram >40 mg (yaşlıda >20 mg) ve essitalopram >20 mg (yaşlıda >10 mg) QTc uyarısı taşır. IV haloperidol sürekli EKG monitörizasyonu gerektirir.',
    psychopharmacologyConsiderationsEn:
      'Lowest-QTc antipsychotic options include aripiprazole, lurasidone, and brexpiprazole; among antidepressants, sertraline, fluoxetine, bupropion, and duloxetine have minimal QTc impact compared with citalopram (>40 mg/day; >20 mg if >60y) or TCAs. IV haloperidol requires continuous telemetry.',
    precautionsTr: [
      'Potasyum <4,0 mmol/L veya magnezyum düşükse QTc normal sınıra yakın bile olsa risk yüksektir — agresif düzeltin',
      'İki veya daha fazla QTc uzatıcı ajanı (örn. sitalopram + ziprasidon + metadon) zorunlu olmadıkça kombine etmeyin'
    ],
    precautionsEn: [
      'Maintain potassium ≥4.0 mmol/L and normal magnesium before and during QT-active therapy',
      'Avoid stacking multiple QT-prolonging agents or adding strong CYP inhibitors to citalopram/pimozide'
    ],
    monitoringTr:
      'Risk faktörü olanlarda, IV antipsikotiklerde ve orta-yüksek riskli ilaçlarda bazalde, kararlı durumda ve elektrolit/ilaç eklendiğinde EKG tekrarı.',
    monitoringEn:
      'Baseline and steady-state ECG in high-risk regimens, polypharmacy, eating disorders, cardiac disease, or electrolyte shifts.',
    referralTriggersTr: [
      'Bazal QTc >470–480 ms (erkek >450, kadın >460 ms sınır üstü) veya QTc ≥500 ms',
      'Senkop öyküsü veya konjenital LQTS şüphesi (kardiyoloji)'
    ],
    referralTriggersEn: [
      'QTc ≥500 ms, baseline QTc >470–480 ms, or family/personal history of LQTS or syncope'
    ],
    specialPopulationsTr:
      'Anoreksiya nervoza ve ağır alkol kullanımında bradikardi + hipokalemi + hipomagnezemi üçlüsü QTc güvenliğini dramatik olarak düşürür.',
    specialPopulationsEn:
      'Eating disorders (purging hypokalemia + bradycardia) and older adults with structural heart disease carry markedly elevated TdP risk.',
    clinicalPearlsTr: [
      'Kadın cinsiyet, bradikardi ve hipokalemi ilaçtan bağımsız olarak TdP riskini en çok artıran üç klinik faktördür.',
      'Taşikardik ajite bir hastada Bazett formülü ile 485 ms çıkan QTc, Fridericia ile hesaplandığında normal aralıkta olabilir.'
    ],
    clinicalPearlsEn: [
      'Female sex, bradycardia, hypokalemia, and hypomagnesemia multiply drug-induced TdP risk.',
      'Re-check elevated Bazett QTc values with Fridericia when heart rate exceeds 90–100 bpm before unnecessarily stopping essential therapy.'
    ],
    connections: [
      buildExistingCalcLink('qtc', 'Mevcut Araç: QTc Hesaplayıcı', 'Existing Tool: QTc Calculator'),
      buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'LabAtlas: Potasyum', 'LabAtlas: Potassium'),
      buildLabAtlasLink('magnesium', 'magnezyum', 'magnesium', 'LabAtlas: Magnezyum', 'LabAtlas: Magnesium'),
      buildPrescribingLink('haloperidol', 'Reçeteleme Asistanı: Haloperidol', 'Prescribing Assistant: Haloperidol')
    ],
    references: [
      'Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — QTc Prolongation Chapter.',
      'Tisdale JE, et al. Drug-Induced Arrhythmias: A Scientific Statement From the American Heart Association.'
    ]
  }),

  // 12. Orthostatic Hypotension & Psychopharmacology
  buildTopic({
    id: 'orthostatic-hypotension-psych',
    definitionTr:
      'Yatar/oturur pozisyondan ayağa kalkıldıktan sonraki 3 dakika içinde sistolik kan basıncında ≥20 mmHg veya diyastolik kan basıncında ≥10 mmHg düşüş (hipertansiflerde ≥30 mmHg SKB düşüşü) ile seyreden otonom-vasküler bozukluktur.',
    definitionEn:
      'Sustained reduction in systolic BP ≥20 mmHg or diastolic BP ≥10 mmHg within 3 minutes of standing, commonly triggered in psychiatry by alpha-1 adrenergic blockade.',
    evidenceSummaryTr:
      'Alfa-1 reseptör blokajı yapan psikotropların (klozapin, ketiapin, klorpromazin, risperidon hızlı titrasyonu, trazodon, doksepin/amitriptilin) postüral kan basıncı düşüşü, refleks taşikardi, senkop ve yaşlılarda düşme/kalça kırığına neden olduğu kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Alpha-1 adrenergic antagonism by clozapine, quetiapine, chlorpromazine, trazodone, and tricyclic antidepressants causally induces postural hypotension, reflex tachycardia, syncope, and injurious falls.',
    evidenceLimitationsTr:
      'Semptomlar her zaman baş dönmesi olarak tarif edilmez; özellikle yaşlılarda yorgunluk, geçici konfüzyon veya açıklanamayan düşme tek bulgu olabilir.',
    evidenceLimitationsEn:
      'Older adults may experience silent orthostasis presenting solely as falls or transient cognitive confusion without classic lightheadedness.',
    pathophysiologyTr:
      'Ayağa kalkıldığında alt ekstremitelerde göllenen kan hacmi normalde baroreseptör aracılı alfa-1 vazokonstriksiyon ile dengelenir. Alfa-1 blokajı bu kompansasyonu bozarak serebral hipoperfüzyona yol açar.',
    pathophysiologyEn:
      'Postural venous pooling requires rapid baroreceptor-mediated alpha-1 arteriolar vasoconstriction; psychotropic alpha-1 blockade blunts this reflex, causing cerebral hypoperfusion.',
    psychiatricPresentationTr:
      'Ayağa kalkınca göz kararması, baş dönmesi, refleks çarpıntı (sıklıkla anksiyete sanılır), halsizlik, senkop ve düşme korkusu.',
    psychiatricPresentationEn:
      'Postural lightheadedness, visual dimming, reflex palpitations mistaken for anxiety, syncope, and fall-related injuries.',
    organicDifferentialsTr: [
      'Volüm kaybı / dehidratasyon (lityum poliürisi, yetersiz alım)',
      'Adrenal yetmezlik (Addison) ve diyabetik/Parkinson otonom nöropati',
      'Antihipertansifler, tamsulosin veya nitratlarla aditif etkileşim'
    ],
    organicDifferentialsEn: [
      'Hypovolemia / dehydration (vomiting, poor intake, diuretics)',
      'Adrenal insufficiency or autonomic neuropathy (diabetes, Parkinson disease)',
      'Additive vasodilators / alpha-blockers (tamsulosin, antihypertensives)'
    ],
    redFlagsTr: [
      'Klozapin titrasyonunda ani derin hipotansiyon/kollaps + bradikardi veya solunum duraklaması',
      'Travmalı senkop veya nörolojik defisit'
    ],
    redFlagsEn: [
      'Severe collapse or bradycardic syncope during rapid clozapine titration',
      'Syncope resulting in head trauma or focal neurological signs'
    ],
    recommendedWorkupTr: [
      'Yatar (5 dk istirahat sonrası) ve ayakta (1. ve 3. dk) KB + nabız ölçümü (MedCalc)',
      'CBC (anemi), elektrolitler, BUN/kreatinin ve sabah kortizolü (Addison şüphesinde)',
      'Eşzamanlı tüm antihipertansif ve prostat (alfa-bloker) ilaçlarının gözden geçirilmesi'
    ],
    recommendedWorkupEn: [
      'Supine (after 5 min rest) and standing (1 and 3 min) BP + HR measurement',
      'CBC, electrolytes, BUN/SCr, and morning cortisol if adrenal insufficiency suspected',
      'Medication reconciliation (antihypertensives, tamsulosin, PDE5 inhibitors)'
    ],
    psychopharmacologyConsiderationsTr:
      'Klozapin ve ketiapin mutlaka yavaş titre edilmeli (klozapin ilk gün 12,5 mg); 48 saatten uzun klozapin kesintisinde mutlaka baştan yeniden titre edilmelidir. Yüksek riskli yaşlılarda klorpromazin/trazodon/TSA yerine alfa-1 affinitesi düşük seçenekler (haloperidol düşük doz, aripiprazol, sertralin/essitalopram) tercih edilir. Gerekirse dozun gece yatarken verilmesi ve yavaş pozisyon değişimi eğitimi uygulanır.',
    psychopharmacologyConsiderationsEn:
      'Titrate clozapine and quetiapine slowly (restart clozapine from 12.5 mg if >48 hours missed). In frail older adults, prefer low alpha-1 affinity options (aripiprazole, sertraline) over chlorpromazine, trazodone, or tertiary TCAs.',
    precautionsTr: [
      'Klozapin veya ketiapin ile oral/IV benzodiazepinlerin yüksek doz eşzamanlı başlanması derin hipotansiyon ve solunum baskılanmasını artırır',
      'Sıvı kısıtlaması veya diüretik kullananlarda ortostatik risk katlanır'
    ],
    precautionsEn: [
      'Avoid rapid co-initiation of parenteral benzodiazepines with high-dose clozapine or olanzapine',
      'Assess fall hazards and hydration status before titrating alpha-1 blocking agents'
    ],
    monitoringTr:
      'Klozapin başlangıcında her doz artışı sonrası yatar/ayakta vital bulgular; yaşlılarda ilk 2–4 haftada ortostatik KB kontrolü.',
    monitoringEn:
      'Monitor supine and standing BP/HR after clozapine/quetiapine initiation and every dose escalation.',
    referralTriggersTr: [
      'İlaç düzenlemesine rağmen süren semptomatik senkop veya otonom nöropati şüphesi',
      'Kardiyojenik senkop kırmızı bayrakları'
    ],
    referralTriggersEn: [
      'Persistent syncope despite dose adjustments or suspected primary autonomic failure',
      'Exertional syncope or abnormal ECG findings'
    ],
    specialPopulationsTr:
      'Parkinson hastalığında otonom disfonksiyon halihazırda sık olduğundan ketiapin veya klozapin başlarken ultra yavaş titrasyon zorunludur.',
    specialPopulationsEn:
      'Patients with Parkinson disease or dementia with Lewy bodies have intrinsic autonomic dysfunction and exquisite sensitivity to alpha-1 blockade.',
    clinicalPearlsTr: [
      'Klozapin sadece granülosit değil, ilk günlerde postural kollaps ve taşikardi açısından da hastane/yakın vital takibi gerektirir.',
      'Ayakta kalp hızı 30/dk’dan fazla artıyor ancak KB düşmüyorsa POTS veya hipovolemiyi düşünün; kalp hızı hiç artmadan KB düşüyorsa nörojenik otonom yetmezliği düşünün.'
    ],
    clinicalPearlsEn: [
      'Blunted heart-rate rise during a marked BP drop points toward neurogenic autonomic failure, whereas excessive tachycardia suggests hypovolemia or alpha-1 blockade.',
      'A 48-hour lapse in clozapine requires restarting at 12.5 mg to prevent severe orthostatic collapse.'
    ],
    connections: [
      buildMedCalcLink('orthostatic-bp', 'ortostatik-kan-basinci', 'orthostatic-blood-pressure', 'MedCalc: Ortostatik KB', 'MedCalc: Orthostatic BP'),
      buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin', 'Prescribing Assistant: Clozapine'),
      buildPrescribingLink('quetiapine', 'Reçeteleme Asistanı: Ketiapin', 'Prescribing Assistant: Quetiapine')
    ],
    references: [
      'Freeman R, et al. Consensus statement on the definition of orthostatic hypotension. Clin Auton Res.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 13. Cardiovascular Disease & Depression
  buildTopic({
    id: 'cvd-depression',
    definitionTr:
      'Koroner arter hastalığı, miyokard enfarktüsü (MI) ve kalp yetmezliği ile majör depresyon arasındaki çift yönlü klinik, davranışsal ve farmakolojik etkileşim alanıdır.',
    definitionEn:
      'Bidirectional clinical, behavioral, and pharmacological interaction between coronary artery disease, myocardial infarction, heart failure, and major depressive disorder.',
    evidenceSummaryTr:
      'Akut koroner sendrom sonrası klinik depresyonun (%15–20 major depresyon) kardiyovasküler morbidite ve mortaliteyi bağımsız olarak artırdığı güçlü prospektif çalışmalarla gösterilmiştir. Güvenlik açısından sertralinin (SADHART) post-MI dönemde kardiyak güvenli olduğu ve depresyonu iyileştirdiği kanıtlanmıştır; ancak antidepresanların tek başına mortaliteyi azalttığına dair kanıtlar sınırlı ve heterojendir.',
    evidenceSummaryEn:
      'Post-MI major depression independently predicts worse cardiac morbidity and adherence; trials (e.g., SADHART) establish cardiovascular safety of sertraline, though whether pharmacotherapy alone directly lowers cardiac mortality remains mixed.',
    evidenceLimitationsTr:
      'Kalp yetmezliğindeki dispne, yorgunluk ve anoreksi depresyon ölçek puanlarını yapay olarak yükseltebilir; bilişsel-duygusal belirtilere odaklanılmalıdır.',
    evidenceLimitationsEn:
      'Somatic heart failure symptoms (dyspnea, fatigue) inflate depression rating scores; focus assessment on cognitive-affective criteria.',
    pathophysiologyTr:
      'Otonom dengesizlik (azalmış kalp hızı değişkenliği), artmış trombosit reaktivitesi, endotelyal disfonksiyon, sistemik inflamasyon ve ilaç/diyet/egzersiz uyumsuzluğu etkileşimi açıklar.',
    pathophysiologyEn:
      'Reduced heart-rate variability, heightened platelet reactivity, endothelial dysfunction, systemic inflammation, and impaired cardiac rehabilitation adherence link CVD and depression.',
    psychiatricPresentationTr:
      'Post-MI kalıcı umutsuzluk, anhedoni, ölüm korkusu/kardiyak anksiyete, uyku bozukluğu ve ikincil koruma ilaçlarına (statin, antiplatelet) uyumsuzluk.',
    psychiatricPresentationEn:
      'Persistent hopelessness after cardiac events, anhedonia, cardiac-focused health anxiety, insomnia, and poor adherence to secondary prevention.',
    organicDifferentialsTr: [
      'İlerleyen kalp yetmezliği (düşük kalp debisi sendromu)',
      'Uyku apnesi (kalp yetmezliğinde çok sık) ve tiroid disfonksiyonu',
      'İlaç yan etkileri (amiodaron hipo/hipertiroidisi)'
    ],
    organicDifferentialsEn: [
      'Worsening low-output heart failure',
      'Obstructive or central sleep apnea and anemia',
      'Amiodarone-induced thyroid dysfunction'
    ],
    redFlagsTr: [
      'Yeni göğüs ağrısı, ortopne, hızlı kilo/ödem artışı veya presenkop',
      'Aktif suisidalite (kardiyak hastalarda da mutlaka sorgulanmalıdır)'
    ],
    redFlagsEn: [
      'New angina, orthopnea, rapid peripheral edema, or presyncope',
      'Active suicidal ideation'
    ],
    recommendedWorkupTr: [
      'PHQ-2/PHQ-9 taraması (somatik örtüşmeyi klinik görüşmeyle ayırarak)',
      'EKG (QTc, iskemi), elektrolitler (K+, Mg2+), renal fonksiyon (eGFR) ve TSH',
      'Mevcut kardiyak ilaç listesi (aspirin, klopidogrel/tikagrelor, DOAC, statin, beta-bloker)'
    ],
    recommendedWorkupEn: [
      'Structured depression interview alongside ECG (QTc), electrolytes, SCr/eGFR, and TSH',
      'Full cardiac medication review (antiplatelets, anticoagulants, statins, beta-blockers)'
    ],
    psychopharmacologyConsiderationsTr:
      'Sertralin post-MI ve kalp yetmezliğinde en geniş kardiyak güvenlik kanıtına sahiptir; essitalopram (yaşlıda maks 10 mg, QTc sınırlarına uyarak) ve mirtazapin de düşük aritmi riskiyle kullanılabilir. TSA’lar (iletim gecikmesi, ortostaz, aritmi) post-MI ve kalp yetmezliğinde kontrendikedir. Fluoksetin ve fluvoksamin metoprolol/karvedilol (CYP2D6) ve varfarin/klopidogrel metabolizmasını bozabilir. Yüksek doz sitalopram ve yüksek riskli QTc ajanlarından kaçının.',
    psychopharmacologyConsiderationsEn:
      'Sertraline has the strongest post-MI cardiovascular safety profile (SADHART); low-dose escitalopram (respecting QTc limits) and mirtazapine are also reasonable. TCAs are contraindicated post-MI and in heart failure. Avoid fluoxetine/paroxetine with metoprolol/carvedilol (CYP2D6 inhibition) and monitor antiplatelet/anticoagulant bleeding risk.',
    precautionsTr: [
      'SSRI + ikili antiplatelet (aspirin + P2Y12 inhibitörü) kullanan hastalarda GİS kanama riski artar; PPİ gastroproteksiyonu kardiyoloji ile değerlendirilmelidir (omeprazol/esomeprazol klopidogrel ile dikkat, pantoprazol tercih edilir)',
      'Sodyum tutulumu veya kalp yetmezliği dekompansasyonu yapabilecek NSAİİ’lerden kaçının'
    ],
    precautionsEn: [
      'Co-prescribing SSRIs with dual antiplatelet therapy increases GI bleed risk; assess gastroprotection (prefer pantoprazole over omeprazole with clopidogrel)',
      'Monitor for hyponatremia in heart failure patients receiving diuretics plus SSRIs'
    ],
    monitoringTr:
      'Kardiyak rehabilitasyon uyumu, kan basıncı, EKG/QTc, elektrolitler ve antidepresan yanıtının 4–8 haftalık izlemi.',
    monitoringEn:
      'Track antidepressant response, cardiac rehab adherence, electrolytes (especially on diuretics), and ECG when indicated.',
    referralTriggersTr: [
      'Dekompansasyon bulguları veya yeni aritmi (kardiyoloji)',
      'Dirençli depresyon veya psikoterapi/kardiyak rehabilitasyon entegrasyonu'
    ],
    referralTriggersEn: [
      'Cardiac decompensation or new arrhythmia (cardiology)',
      'Integration with cardiac rehabilitation and structured psychotherapy (CBT)'
    ],
    specialPopulationsTr:
      'Kalp yetmezliğinde diüretikler + SSRI kombinasyonu şiddetli hiponatremi (SIADH) riskini artırır; başlangıç sonrası 2–4. haftada serum Na+ bakılmalıdır.',
    specialPopulationsEn:
      'Heart failure patients on loop/thiazide diuretics face elevated risk of severe hyponatremia upon starting an SSRI; recheck Na+ at weeks 2–4.',
    clinicalPearlsTr: [
      'Bilişsel davranışçı terapi (BDT) ve kardiyak rehabilitasyon, post-MI depresyonda ilaç tedavisiyle sinerjik ve güvenli etki sağlar.',
      'Kardiyak hastalarda metoprolol veya karvedilol kullanılıyorsa güçlü CYP2D6 inhibitörlerinden (fluoksetin, paroksetin, bupropion) kaçının.'
    ],
    clinicalPearlsEn: [
      'CBT combined with structured cardiac rehabilitation safely augments pharmacotherapy in post-MI depression.',
      'Avoid strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion) in patients stabilized on metoprolol or carvedilol.'
    ],
    connections: [
      buildPrescribingLink('sertraline', 'Reçeteleme Asistanı: Sertralin', 'Prescribing Assistant: Sertraline'),
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum', 'LabAtlas: Sodium'),
      buildDisorderLink('mdd', 'Tanı: Majör Depresyon', 'Disorder: Major Depression')
    ],
    references: [
      'AHA Science Advisory / ESC Position Paper on Depression and Coronary Heart Disease.',
      'Glassman AH, et al. Sertraline treatment of major depression in patients with acute MI or unstable angina (SADHART). JAMA.'
    ]
  }),

  // 14. Chronic Kidney Disease
  buildTopic({
    id: 'ckd',
    definitionTr:
      'En az 3 ay süren böbrek yapısı veya fonksiyon anormalliği (eGFR <60 mL/dk/1,73m² veya albüminüri ≥30 mg/g) ile tanımlanan kronik progresif sendromdur; psikotrop farmakokinetiği ve lityum nefrotoksisitesi açısından kritiktir.',
    definitionEn:
      'Sustained abnormality of kidney structure or function for ≥3 months (eGFR <60 mL/min/1.73m² or albuminuria ≥30 mg/g), critically altering psychotropic clearance and lithium renal safety.',
    evidenceSummaryTr:
      'Uzun süreli lityum tedavisinin nefrojenik diabetes insipidus ve kronik tübülointerstisyel nefropati üzerinden eGFR düşüşü riskini artırdığı (ancak iyi izlenen hastalarda mutlak son dönem böbrek yetmezliği riskinin düşük olduğu) ve böbrekten atılan psikotropların (lityum, gabapentin, pregabalin, paliperidon, amisülpirid, sülpirid) KBH’de biriktiği kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Long-term lithium causally increases risk of nephrogenic diabetes insipidus and slow tubulointerstitial eGFR decline (with low absolute ESKD incidence under structured monitoring), while renally excreted psychotropics accumulate predictably in CKD.',
    evidenceLimitationsTr:
      'eGFR (CKD-EPI 2021) vücut yüzey alanına (1,73 m²) endekslidir; ileri obezite veya kaşekside ilaç dozlaması için de-endekslenmiş mutlak eGFR veya Cockcroft-Gault CrCl hesaplanmalıdır.',
    evidenceLimitationsEn:
      'Indexed eGFR (mL/min/1.73m²) under- or overestimates clearance at body-size extremes; use de-indexed absolute eGFR or Cockcroft-Gault CrCl for renal drug dosing.',
    pathophysiologyTr:
      'Azalmış glomerüler filtrasyon ve tübüler sekresyon hidrofilik psikotropların ve aktif metabolitlerin (örn. 9-OH-risperidon, O-desmetilvenlafaksin, hidroksibupropion, norfluoksetin) yarı ömrünü uzatır.',
    pathophysiologyEn:
      'Reduced GFR and tubular clearance prolong elimination half-lives of parent drugs (lithium, gabapentinoids, amisulpride) and active metabolites (paliperidone, desvenlafaxine, hydroxybupropion).',
    psychiatricPresentationTr:
      'KBH evre 3–5’te yüksek depresyon (%20–30), anksiyete, uyku bozukluğu, huzursuz bacak sendromu, üremik kaşıntı ve bilişsel yorgunluk.',
    psychiatricPresentationEn:
      'High rates of depression, anxiety, insomnia, restless legs syndrome, pruritus, and cognitive slowing as GFR declines.',
    organicDifferentialsTr: [
      'Üremi / üremik ensefalopati ve anemi (eritropoietin eksikliği)',
      'Sekonder hiperparatiroidizm, hipokalsemi ve metabolik asidoz',
      'İlaç birikimine bağlı miyoklonus veya deliryum (gabapentin/pregabalin/lityum)'
    ],
    organicDifferentialsEn: [
      'Uremic encephalopathy and renal anemia',
      'Metabolic acidosis, hyperkalemia, and renal osteodystrophy',
      'Iatrogenic accumulation toxicity (gabapentinoids, lithium, duloxetine)'
    ],
    redFlagsTr: [
      'Lityum kullanan KBH hastasında akut ataksi, kaba tremor, dizartri veya kreatinin sıçraması',
      'Gabapentin/pregabalin kullanan KBH’de miyoklonus ve somnolans (ilaç birikimi)'
    ],
    redFlagsEn: [
      'Coarse tremor, ataxia, dysarthria, or acute SCr rise on lithium',
      'Myoclonus and encephalopathy on gabapentin/pregabalin in reduced eGFR'
    ],
    recommendedWorkupTr: [
      'Serum kreatinin + CKD-EPI 2021 eGFR + spot idrar albümin/kreatinin oranı (uACR)',
      'Kas kütlesi ekstrem ise Sistatin C ve Mutlak eGFR / CrCl hesabı',
      'Elektrolitler (K+, HCO3-, Ca2+, PO4), hemoglobin ve PTH'
    ],
    recommendedWorkupEn: [
      'Serum creatinine, CKD-EPI 2021 eGFR, and spot urine ACR',
      'Cystatin C or de-indexed absolute eGFR when muscle mass or BSA is extreme',
      'Electrolytes, bicarbonate, hemoglobin, calcium, phosphate, and PTH'
    ],
    psychopharmacologyConsiderationsTr:
      'eGFR <30 mL/dk/1,73m²’de duloksetin kontrendikedir; paliperidon, amisülpirid/sülpirid, gabapentin, pregabalin ve milnasipran mutlaka eGFR’ye göre azaltılmalı veya kaçınılmalıdır. Sertralin, fluoksetin ve aripiprazol/ketiapin düşük-orta dozlarda büyük ölçüde hepatik metabolize olduklarından daha güvenlidir. Lityum evre 3b–4 KBH’de nefroloji konsültasyonu, en düşük etkin çukur hedef (örn. 0,4–0,6 mmol/L) ve günde tek gece dozuyla çok dikkatli değerlendirilir.',
    psychopharmacologyConsiderationsEn:
      'Avoid duloxetine if eGFR <30; adjust or avoid paliperidone, amisulpride, gabapentin, pregabalin, and venlafaxine/desvenlafaxine according to renal function. Hepatically cleared agents (sertraline, fluoxetine, aripiprazole, quetiapine) generally need minimal adjustment. In lithium-treated CKD, co-manage with nephrology, target lower trough concentrations, and avoid NSAIDs/dehydration.',
    precautionsTr: [
      'Lityum alan KBH hastalarında NSAİİ, ACEi/ARB ve tiazid eklenmesinden önce mutlaka etkileşim planı yapılmalıdır',
      'eGFR hızla düşüyorsa lityumu kesme kararı bipolar relaps riski ile tartılarak nefrolojiyle ortak verilmelidir'
    ],
    precautionsEn: [
      'Avoid NSAIDs strictly in lithium-treated patients and check levels within 1 week of ACEi/ARB/diuretic changes',
      'Weigh lithium discontinuation carefully against high suicide/mania relapse risk alongside nephrology'
    ],
    monitoringTr:
      'Lityumda 3–6 ayda bir eGFR, kreatinin, elektrolitler, kalsiyum/PTH ve lityum düzeyi; eGFR <45 veya yılda >4–5 mL/dk düşüşte nefroloji ortak takibi.',
    monitoringEn:
      'Monitor eGFR, electrolytes, calcium, and lithium trough every 3–6 months; involve nephrology if eGFR <45 or declining >4–5 mL/min/year.',
    referralTriggersTr: [
      'eGFR <45 mL/dk/1,73m², uACR ≥300 mg/g (A3) veya yıllık >5 mL/dk/yıl hızlı eGFR kaybı',
      'Lityum altında progresif nefropati veya dirençli nefrojenik DI'
    ],
    referralTriggersEn: [
      'eGFR <45 mL/min/1.73m², severely increased albuminuria (A3), or rapid eGFR decline (>5 mL/min/year)',
      'Progressive lithium nephropathy'
    ],
    specialPopulationsTr:
      'Yaşlılarda normal görünen kreatinin değeri (örn. 1,0 mg/dL) düşük kas kütlesi nedeniyle evre 3 KBH’yi gizleyebilir; mutlaka eGFR/CrCl hesaplanmalıdır.',
    specialPopulationsEn:
      'Sarcopenic older adults may have stage 3 CKD despite an apparently normal serum creatinine; always calculate eGFR or CrCl.',
    clinicalPearlsTr: [
      'Lityumu aniden kesmek çok yüksek manik/depresif relaps riski taşır; böbrek fonksiyonu bozuluyorsa karar nefroloji + psikiyatri + hasta ortaklığında verilmelidir.',
      'KBH hastasında gabapentin veya pregabalin doz ayarı yapılmazsa saatler-günler içinde miyoklonus ve deliryum tablosu oluşur.'
    ],
    clinicalPearlsEn: [
      'Never abruptly stop effective lithium solely for mild eGFR dip without nephrology co-evaluation and a structured mood-stabilizer transition plan.',
      'Unadjusted gabapentin or pregabalin in CKD is a frequent reversible cause of hospital delirium and myoclonus.'
    ],
    connections: [
      buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'MedCalc: CKD-EPI 2021 eGFR', 'MedCalc: CKD-EPI 2021 eGFR'),
      buildMedCalcLink('absolute-egfr', 'mutlak-egfr', 'absolute-deindexed-egfr', 'MedCalc: Mutlak eGFR', 'MedCalc: Absolute eGFR'),
      buildLabAtlasLink('creatinine', 'kreatinin', 'creatinine', 'LabAtlas: Kreatinin', 'LabAtlas: Creatinine'),
      buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum', 'Prescribing Assistant: Lithium')
    ],
    references: [
      'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 15. Uremia
  buildTopic({
    id: 'uremia',
    definitionTr:
      'İleri böbrek yetmezliğinde (genellikle eGFR <15 mL/dk/1,73m²) üremik toksinlerin birikmesiyle gelişen ve santral sinir sistemini doğrudan etkileyen sistemik ensefalopati sendromudur.',
    definitionEn:
      'Systemic syndrome of retained uremic solutes in advanced renal failure (typically eGFR <15 mL/min/1.73m²) directly causing metabolic encephalopathy and neurobehavioral dysfunction.',
    evidenceSummaryTr:
      'Üremik birikimin dikkat dalgalanması, apati, uyku-uyanıklık bozukluğu, miyoklonus, asteriksis ve nöbet eşiği düşüklüğüne doğrudan neden olduğu ve diyaliz/böbrek nakli ile düzeldiği kesin olarak gösterilmiştir.',
    evidenceSummaryEn:
      'Retention of uremic toxins directly induces fluctuating attention, apathy, asterixis, myoclonus, and seizures, which characteristically improve following initiation or intensification of renal replacement therapy.',
    evidenceLimitationsTr:
      'BUN düzeyi tek başına üremik ensefalopati şiddetiyle birebir korele değildir; tanı klinik bulgular + eGFR + eşlik eden ilaç/elektrolit nedenlerinin dışlanmasıyla konur.',
    evidenceLimitationsEn:
      'Absolute BUN concentrations correlate imperfectly with symptom severity; evaluate overall clinical uremia alongside medications and electrolytes.',
    pathophysiologyTr:
      'Guanidino bileşikleri, üremik solütler, metabolik asidoz, sekonder hiperparatiroidizm ve kan-beyin bariyeri geçirgenlik artışı GABAerjik inhibisyonu azaltıp NMDA eksitotoksisitesini artırır.',
    pathophysiologyEn:
      'Accumulated uremic solutes, guanidino compounds, acidosis, and BBB disruption reduce GABAergic tone and heighten glutamatergic excitability.',
    psychiatricPresentationTr:
      'Dalgalanan dikkat ve konsantrasyon, belirgin psikomotor apati, tersinmiş uyku-uyanıklık ritmi, irritabilite, görsel halüsinasyonlar, kaşıntı ve ajite/hipoaktif deliryum.',
    psychiatricPresentationEn:
      'Fluctuating inattention, lethargy, sleep-wake inversion, irritability, visual hallucinations, and hypoactive or hyperactive delirium.',
    organicDifferentialsTr: [
      'İlaç toksisitesi (gabapentin, pregabalin, lityum, baklofen, asiklovir, sefepim)',
      'Diyaliz dengesizlik sendromu (dialysis disequilibrium syndrome)',
      'Subdural hematom, hiponatremi, enfeksiyon ve hipertansif ensefalopati'
    ],
    organicDifferentialsEn: [
      'Renally cleared drug toxicity (cefepime, baclofen, gabapentin, acyclovir, lithium)',
      'Dialysis disequilibrium syndrome',
      'Subdural hematoma, sepsis, hyponatremia, and hypertensive encephalopathy'
    ],
    redFlagsTr: [
      'Asteriksis, multifokal miyoklonus, jeneralize nöbet, üremik perikardit sürtünme sesi veya bilinç kaybı (acil diyaliz endikasyonu)'
    ],
    redFlagsEn: [
      'Asterixis, multifocal myoclonus, generalized seizures, pericardial friction rub, or coma (urgent dialysis evaluation)'
    ],
    recommendedWorkupTr: [
      'Acil üre/BUN, kreatinin, eGFR, Na+, K+, HCO3-, Ca2+, PO4 ve glukoz',
      'Tam ilaç listesinin renal klirens açısından derhal gözden geçirilmesi',
      'Ateş/enfeksiyon taraması ve fokal bulguda beyin görüntülemesi'
    ],
    recommendedWorkupEn: [
      'Urgent electrolytes, bicarbonate, BUN/SCr, calcium, phosphate, and glucose',
      'Immediate medication audit for neurotoxic drug accumulation',
      'Infection screen and neuroimaging if focal deficits or trauma risk'
    ],
    psychopharmacologyConsiderationsTr:
      'Birincil tedavi nefrolojik (renal replasman/diyaliz) ve nörotoksik ilaçların kesilmesidir. Ağır ajitasyonda düşük doz haloperidol veya ketiapin geçici olarak kullanılabilir; benzodiazepinler ensefalopatiyi derinleştirir ve solunumu baskılar.',
    psychopharmacologyConsiderationsEn:
      'Definitive treatment is renal replacement therapy and discontinuing neurotoxic drugs. Use low-dose haloperidol only transiently for dangerous agitation; avoid benzodiazepines which worsen encephalopathy.',
    precautionsTr: [
      'Üremik hastada trombosit disfonksiyonu nedeniyle kanama riski yüksektir; SSRI + antikoagülan/NSAİİ kombinasyonlarından kaçının',
      'Gabapentinoidler üremik ensefalopatiyi birebir taklit edebilir'
    ],
    precautionsEn: [
      'Uremic platelet dysfunction amplifies bleeding risk; avoid NSAIDs and monitor SSRIs closely',
      'Always rule out gabapentin/pregabalin/cefepime accumulation before diagnosing pure uremic delirium'
    ],
    monitoringTr:
      'Diyaliz başlangıcı veya yoğunlaştırılması sonrası mental durum, elektrolitler ve nöbet eşiğinin saatlik-günlük takibi.',
    monitoringEn:
      'Serial cognitive checks, electrolytes, and seizure precautions following initiation of renal replacement therapy.',
    referralTriggersTr: [
      'Yeni gelişen üremik ensefalopati (acil nefroloji / diyaliz)'
    ],
    referralTriggersEn: [
      'Any suspected uremic encephalopathy (urgent nephrology/dialysis consultation)'
    ],
    specialPopulationsTr:
      'Yaşlılarda hipoaktif üremik deliryum sıklıkla "depresyon veya demans ilerlemesi" sanılarak gözden kaçabilir.',
    specialPopulationsEn:
      'Hypoactive uremic delirium in older adults is frequently mislabeled as worsening depression or dementia.',
    clinicalPearlsTr: [
      'Diyaliz hastasında yeni başlayan konfüzyon ve miyoklonusta ilk sorulacak soru yeni başlanan antibiyotik (sefepim) veya ağrı kesicidir (gabapentin/pregabalin).',
      'Üremi tedavisi diyalizdir; psikotroplar yalnızca geçici destekleyici rol oynar.'
    ],
    clinicalPearlsEn: [
      'In a uremic patient with acute myoclonus and confusion, check immediately for recent cefepime, baclofen, acyclovir, or gabapentinoid exposure.',
      'Cognitive symptoms of pure uremia improve substantially once effective dialysis clears retained solutes.'
    ],
    connections: [
      buildLabAtlasLink('urea-bun', 'ure-bun', 'urea-bun', 'LabAtlas: Üre / BUN', 'LabAtlas: Urea / BUN'),
      buildLabAtlasLink('creatinine', 'kreatinin', 'creatinine', 'LabAtlas: Kreatinin', 'LabAtlas: Creatinine')
    ],
    references: [
      'KDIGO Guidelines for CKD Stage 5 / Kidney Failure.',
      'Stern TA, et al. Massachusetts General Hospital Comprehensive Clinical Psychiatry.'
    ]
  }),

  // 16. Dialysis
  buildTopic({
    id: 'dialysis',
    definitionTr:
      'Son dönem böbrek yetmezliğinde uygulanan hemodiyaliz (HD) veya periton diyalizi (PD) sürecinin psikiyatrik yükü ve psikotrop ilaçların diyalizle klerens (diyalizabilite) ilkeleridir.',
    definitionEn:
      'Psychiatric comorbidity and pharmacokinetic principles of psychotropic dialyzability in patients receiving maintenance hemodialysis (HD) or peritoneal dialysis (PD).',
    evidenceSummaryTr:
      'Diyaliz hastalarında majör depresyon prevalansının %20–30’a ulaştığı ve mortalite/tedavi uyumuyla güçlü ilişkili olduğu; ayrıca lityum, gabapentin ve pregabalinin yüksek oranda diyalize geçtiği kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Major depression affects ~20–30% of dialysis patients and impacts adherence and survival; low-molecular-weight, low-protein-bound drugs (lithium, gabapentin, pregabalin) are extensively cleared by hemodialysis.',
    evidenceLimitationsTr:
      'Antidepresan ilaç çalışmalarının (örn. sertralin vs plasebo — CAST çalışması) diyaliz popülasyonunda etkinlik verileri sınırlı ve yan etki oranı yüksek olduğundan BDT ve farmakoterapi bireyselleştirilmelidir.',
    evidenceLimitationsEn:
      'Randomized antidepressant trials in ESKD (such as the CAST sertraline trial) showed modest efficacy over placebo and higher GI/adverse rates, underscoring the value of CBT alongside careful pharmacotherapy.',
    pathophysiologyTr:
      'Yüksek moleküler ağırlıklı ve proteine yüksek oranda bağlanan ajanlar (sertralin, fluoksetin, valproat, haloperidol, olanzapin) diyaliz membranından pek geçmezken; küçük ve protein bağlaması düşük ajanlar (lityum, gabapentin, pregabalin) HD seansında hızla temizlenir.',
    pathophysiologyEn:
      'Highly protein-bound lipophilic psychotropics are poorly dialyzed, whereas small unbound hydrophilic agents (lithium, gabapentin, pregabalin) undergo rapid intradialytic clearance.',
    psychiatricPresentationTr:
      'Diyaliz bağımlılığına bağlı kayıp/kontrol yitimi hissi, depresyon, seans sırasında anksiyete/klostrofobi, uykusuzluk, cinsel işlev bozukluğu ve diyaliz sonlandırma düşünceleri.',
    psychiatricPresentationEn:
      'Loss-of-autonomy depression, intradialytic anxiety, chronic insomnia, pruritus-related distress, and treatment withdrawal/non-adherence.',
    organicDifferentialsTr: [
      'Diyaliz dengesizlik sendromu ve intradiyalitik hipotansiyon',
      'Yetersiz diyaliz (düşük Kt/V) ve şiddetli anemi',
      'İntradialitik yoksunluk/toksisite dalgalanması (ör. nikotin, kafein veya hızlı temizlenen ilaçlar)'
    ],
    organicDifferentialsEn: [
      'Intradialytic hypotension and dialysis disequilibrium syndrome',
      'Inadequate dialysis clearance and severe renal anemia',
      'Post-dialysis rebound or drug-clearance symptom swings'
    ],
    redFlagsTr: [
      'Diyalizi reddetme / öz kıyım düşünceleri',
      'Seans sonrası nöbet, ciddi hipotansiyon veya akut konfüzyon'
    ],
    redFlagsEn: [
      'Suicidal ideation or abrupt refusal of life-sustaining dialysis',
      'Intradialytic/post-dialysis seizures or severe confusion'
    ],
    recommendedWorkupTr: [
      'Diyaliz öncesi elektrolitler (K+, Na+, HCO3-), hemoglobin, ferritin/TSAT ve Kt/V yeterlilik bilgisi',
      'EKG (QTc — diyaliz sırasında potasyum düşüşü TdP riskini artırır)',
      'Depresyon ve diyaliz uyumu değerlendirmesi'
    ],
    recommendedWorkupEn: [
      'Pre-dialysis electrolytes, hemoglobin, iron studies, and dialysis adequacy (Kt/V)',
      'ECG/QTc (intradialytic potassium shifts elevate arrhythmia vulnerability)',
      'Structured depression and psychosocial adherence assessment'
    ],
    psychopharmacologyConsiderationsTr:
      'Sertralin, essitalopram (düşük doz), fluoksetin ve mirtazapin diyalizle anlamlı temizlenmez ve genellikle düşük başlangıç dozlarıyla güvenle kullanılabilir. Gabapentin ve pregabalin çok düşük idame dozlarında (genellikle yalnızca diyaliz seansı sonrası) verilir. Lityum zorunluysa yalnızca her HD seansı sonrası tek doz verilerek seans öncesi düzeyle izlenir. Duloksetin, bupropion (metabolit birikimi/nöbet) ve yüksek antikolinerjik/QTc ajanlardan kaçının.',
    psychopharmacologyConsiderationsEn:
      'Sertraline, escitalopram (low dose), fluoxetine, and mirtazapine are minimally dialyzed; start low and titrate cautiously. Gabapentin/pregabalin and lithium are highly dialyzed and require reduced post-HD dosing when used. Avoid duloxetine and high-dose bupropion (metabolite accumulation and seizure risk).',
    precautionsTr: [
      'Diyaliz sırasında potasyum ve magnezyum hızla düştüğünden QTc uzatan antipsikotikler veya sitalopram seans esnasında aritmi riski doğurur',
      'İntradialitik hipotansiyon yaşayanlarda alfa-1 bloker psikotroplar (ketiapin, trazodon, klorpromazin) diyaliz günlerinde senkopu artırabilir'
    ],
    precautionsEn: [
      'Intradialytic potassium shifts heighten arrhythmia risk with QT-prolonging antipsychotics or citalopram',
      'Alpha-1 blocking drugs can aggravate intradialytic hypotension'
    ],
    monitoringTr:
      'Diyaliz ünitesi nefroloji ekibiyle aylık ilaç listesi uyumu, K+/QTc ve semptom/intihar riski takibi.',
    monitoringEn:
      'Coordinate monthly medication reconciliation with nephrology/dialysis teams; monitor mood, adherence, and QTc/electrolytes.',
    referralTriggersTr: [
      'Diyalizi bırakma isteği (palyatif/etik ve psikiyatrik ortak değerlendirme)',
      'İlaç toksisitesi veya intradiyalitik hemodinamik instabilite'
    ],
    referralTriggersEn: [
      'Request to withdraw from dialysis (joint nephrology, ethics, and psychiatry consultation)',
      'Suspected drug toxicity or severe intradialytic instability'
    ],
    specialPopulationsTr:
      'Böbrek nakli bekleyen diyaliz hastalarında immünosüpresif ilaç (takrolimus, siklosporin, mikofenolat) etkileşimleri nakil öncesinde mutlaka gözden geçirilmelidir (fluoksetin/fluvoksamin CYP3A4 inhibisyonu takrolimus düzeyini tehlikeli yükseltir!).',
    specialPopulationsEn:
      'For transplant candidates, avoid CYP3A4 inhibitors (fluvoxamine, fluoxetine, nefazodone) that dangerously elevate tacrolimus or cyclosporine levels post-transplant.',
    clinicalPearlsTr: [
      'Hekim BDT (özellikle diyaliz sandalyesi başı veya tele-BDT) diyaliz hastalarında ilaç yan etkisi olmadan depresyonu azaltmada çok etkilidir.',
      'Diyaliz hastasında sitalopram/haloperidol yerine sertralin ve düşük doz aripiprazol/olanzapin genellikle daha güvenli EKG profili sunar.'
    ],
    clinicalPearlsEn: [
      'Chairside or telehealth CBT is an effective, side-effect-free anchor for dialysis depression alongside cautious low-dose pharmacotherapy.',
      'Always verify whether a drug should be dosed post-HD (e.g., gabapentin, lithium) to avoid intradialytic washout or toxicity.'
    ],
    connections: [
      buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'LabAtlas: Potasyum', 'LabAtlas: Potassium'),
      buildLabAtlasLink('lithium', 'lityum-duzeyi', 'lithium-level', 'LabAtlas: Lityum TDM', 'LabAtlas: Lithium TDM'),
      buildPrescribingLink('sertraline', 'Reçeteleme Asistanı: Sertralin', 'Prescribing Assistant: Sertraline')
    ],
    references: [
      'KDIGO Controversies Conference on Supportive Care in Chronic Kidney Disease.',
      'Hedayati SS, et al. Effect of Sertraline on Depressive Symptoms in Patients With Chronic Kidney Disease (CAST). JAMA.'
    ]
  }),

  // 17. Chronic Liver Disease
  buildTopic({
    id: 'chronic-liver-disease',
    definitionTr:
      'Siroz, kronik viral/otoimmün hepatit veya alkol/MASLD ilişkili ilerleyici hepatoselüler fonksiyon kaybıdır; ilk geçiş metabolizması, CYP oksidasyonu ve albümin bağlanmasındaki bozulma nedeniyle psikotrop seçimini doğrudan belirler.',
    definitionEn:
      'Progressive hepatic dysfunction (cirrhosis, chronic hepatitis, MASLD/ALD) that impairs first-pass extraction, CYP oxidation, and albumin synthesis, fundamentally altering psychotropic safety.',
    evidenceSummaryTr:
      'Child-Pugh B–C sirozda karaciğerden metabolize edilen psikotropların yarı ömrünün belirgin uzadığı, yüksek sedasyon/ensefalopati riski doğurduğu ve valproat, agomelatin ile duloksetinin ciddi hepatotoksisite/kontrendikasyon taşıdığı kesin olarak gösterilmiştir.',
    evidenceSummaryEn:
      'Child-Pugh B–C cirrhosis markedly impairs hepatic drug clearance and precipitates encephalopathy; valproate, agomelatine, and duloxetine carry strict contraindications or major hepatotoxicity risks in advanced liver disease.',
    evidenceLimitationsTr:
      'Tek başına ALT/AST yüksekliği karaciğer sentez kapasitesini göstermez; sentez rezervi mutlaka albümin, bilirubin ve INR (Child-Pugh) ile değerlendirilmelidir.',
    evidenceLimitationsEn:
      'Isolated AST/ALT elevations do not reflect synthetic reserve; always assess albumin, bilirubin, and INR via Child-Pugh staging.',
    pathophysiologyTr:
      'Portosistemik şantlar yüksek ilk-geçişli ilaçların biyoyararlanımını katlar (örn. ketiapin, venlafaksin, sertralin); faz I (CYP450) oksidasyonu faz II (glukuronidasyon) yolaklarından daha erken bozulur.',
    pathophysiologyEn:
      'Portosystemic shunting bypasses first-pass hepatic extraction while Phase I CYP oxidation deteriorates earlier than Phase II glucuronidation; hypoalbuminemia increases unbound drug fractions.',
    psychiatricPresentationTr:
      'Depresyon, yorgunluk, anksiyete, uyku bozukluğu, alkol kullanım bozukluğu eşlikçiliği ve dekompansasyonda subklinik kognitif yavaşlama.',
    psychiatricPresentationEn:
      'Depression, fatigue, insomnia, comorbid alcohol use disorder, and covert executive impairment in early decompensation.',
    organicDifferentialsTr: [
      'Minimal veya aşikâr hepatik ensefalopati',
      'Alkol yoksunluğu veya Wernicke ensefalopatisi',
      'Hepatit/siroz ilişkili tiroid, B12/folat eksikliği veya hyponatremi'
    ],
    organicDifferentialsEn: [
      'Minimal or overt hepatic encephalopathy',
      'Alcohol withdrawal or Wernicke encephalopathy',
      'Hypoalbuminemia, hyponatremia, and vitamin B12/folate deficiency'
    ],
    redFlagsTr: [
      'Sarılık, asit, koagülopati (INR >1,5), varis kanaması veya yeni konfüzyon/asteriksis',
      'ALT ≥3×ULN + Bilirubin >2×ULN (Hy Kanunu — ilaca bağlı ciddi karaciğer hasarı)'
    ],
    redFlagsEn: [
      'New jaundice, ascites, coagulopathy, GI bleeding, or asterixis',
      'ALT ≥3×ULN plus Bilirubin >2×ULN (Hy’s Law signal for severe DILI)'
    ],
    recommendedWorkupTr: [
      'AST, ALT, GGT, ALP, Total/Direkt Bilirubin, Albümin, INR ve Trombosit',
      'Child-Pugh, FIB-4 ve APRI skorlarının hesaplanması (MedCalc)',
      'Etiyoloji için viral hepatit serolojisi ve karaciğer USG'
    ],
    recommendedWorkupEn: [
      'AST, ALT, GGT, ALP, total/direct bilirubin, albumin, INR, and platelet count',
      'Calculate Child-Pugh, FIB-4, and APRI scores',
      'Viral hepatitis panel and abdominal ultrasound as indicated'
    ],
    psychopharmacologyConsiderationsTr:
      'Sirozda en güvenli benzodiazepinler yalnızca glukuronidasyonla atılan "LOT" ajanlardır (Lorazepam, Oksazepam, Temazepam — yine de çok düşük dozda ve ensefalopati riskiyle!). Alkol yoksunluğunda diazepam/klordiazepoksit yerine lorazepam tercih edilir. Antidepresanlarda sertralin veya essitalopram %50 azaltılmış dozlarla dikkatle kullanılabilir; duloksetin ve agomelatin karaciğer yetmezliğinde kontrendikedir. Duygudurum düzenleyicilerde lityum (böbrek fonksiyonu normalse!) veya düşük doz lamotrijin valproat/karbamazepine tercih edilir.',
    psychopharmacologyConsiderationsEn:
      'For anxiety/alcohol withdrawal in cirrhosis, prefer glucuronidated "LOT" benzodiazepines (lorazepam, oxazepam, temazepam) at minimal doses rather than diazepam. Contraindicated/avoided drugs include agomelatine, duloxetine, and valproate. Low-dose sertraline/escitalopram (often 50% dose) or lithium (if renal function is preserved) are preferred.',
    precautionsTr: [
      'Valproat siroz ve belirgin hepatik disfonksiyonda kontrendikedir',
      'Hipoalbüminemide total valproat düzeyi normal görünse bile serbest toksik fraksiyon çok yüksek olabilir',
      'Özofagus varisi + trombositopeni olan sirozda SSRI kanama riskini artırır; gastroproteksiyon ve yakın takip gerekir'
    ],
    precautionsEn: [
      'Valproate, agomelatine, and duloxetine are contraindicated in significant hepatic impairment or cirrhosis',
      'Hypoalbuminemia increases free fractions of highly protein-bound drugs (valproate, diazepam)',
      'Evaluate variceal/GI bleeding risk closely when adding SSRIs in cirrhotic thrombocytopenia'
    ],
    monitoringTr:
      'Başlangıç ve riskli ilaçlarda (örn. valproat, agomelatin, duloksetin, klorpromazin) AST/ALT/bilirubin/INR ve klinik ensefalopati muayenesi.',
    monitoringEn:
      'Check LFTs, albumin, INR, and mental status/asterixis regularly in Child-Pugh B–C cirrhosis.',
    referralTriggersTr: [
      'Child-Pugh B/C dekompansasyon, yüksek FIB-4 (≥2,67) veya Hy Kanunu bulguları (gastroenteroloji/hepatoloji)',
      'Yeni gelişen asit veya ensefalopati'
    ],
    referralTriggersEn: [
      'Child-Pugh B/C cirrhosis, high FIB-4 (≥2.67), or Hy’s Law DILI warning',
      'New ascites, jaundice, or hepatic encephalopathy'
    ],
    specialPopulationsTr:
      'Alkol kullanım bozukluğunda hem siroz hem de Wernicke ensefalopatisi riski birlikte olduğundan thiamin (B1) replasmanı ihmal edilmemelidir.',
    specialPopulationsEn:
      'In alcohol-associated liver disease, always administer thiamine prophylaxis alongside cautious lorazepam-based withdrawal protocols.',
    clinicalPearlsTr: [
      'Sirozda böbrek fonksiyonu sağlamsa lityum hepatik metabolizmaya hiç uğramadığı için duygudurum düzenlemesinde karaciğer açısından en temiz seçenektir (asit/diüretik elektrolit kaymaları izlenmek şartıyla).',
      'Antipsikotik gerekirse düşük doz haloperidol/olanzapin veya aripiprazol çok yavaş titre edilerek başlanmalıdır.'
    ],
    clinicalPearlsEn: [
      'Because lithium is 100% renally cleared, it avoids hepatic metabolism entirely in compensated liver disease (provided ascites/diuretics do not cause renal shifts).',
      'Remember "LOT" (Lorazepam, Oxazepam, Temazepam) when short-acting benzodiazepine coverage is unavoidable in liver disease.'
    ],
    connections: [
      buildMedCalcLink('child-pugh', 'child-pugh-skoru', 'child-pugh-classification', 'MedCalc: Child-Pugh', 'MedCalc: Child-Pugh'),
      buildMedCalcLink('fib-4', 'fib-4-indeksi', 'fib-4-index', 'MedCalc: FIB-4', 'MedCalc: FIB-4'),
      buildLabAtlasLink('albumin', 'albumin', 'albumin', 'LabAtlas: Albümin', 'LabAtlas: Albumin'),
      buildPrescribingLink('valproate', 'Reçeteleme Asistanı: Valproat', 'Prescribing Assistant: Valproate')
    ],
    references: [
      'EASL Clinical Practice Guidelines for the Management of Patients with Decompensated Cirrhosis.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 18. Hepatic Encephalopathy
  buildTopic({
    id: 'hepatic-encephalopathy',
    definitionTr:
      'Karaciğer yetmezliği ve/veya portosistemik şanta bağlı beyin disfonksiyonudur; ayrıca normal karaciğer enzimleriyle seyreden valproat kaynaklı hiperamonyemik ensefalopati özel bir psikiyatrik acildir.',
    definitionEn:
      'Reversible spectrum of neuropsychiatric dysfunction caused by hepatic insufficiency/portosystemic shunting, plus the distinct psychiatric emergency of valproate-induced hyperammonemic encephalopathy (even with normal LFTs).',
    evidenceSummaryTr:
      'Amonyak ve inflamatuvar mediatörlerin astrosit şişmesi ve GABAerjik/glutamaterjik disfonksiyona yol açtığı, sedatif/benzodiazepinlerin tabloyu hızla ağırlaştırdığı ve laktuloz + rifaksimin veya valproat kesiminin düzelme sağladığı kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Ammonia neurotoxicity and systemic inflammation causally drive astrocytic swelling and encephalopathy; sedatives precipitate acute deterioration, while lactulose/rifaximin or valproate cessation reverses symptoms.',
    evidenceLimitationsTr:
      'Venöz amonyak düzeyinin normal çıkması klinik hepatik ensefalopatiyi tek başına dışlamaz; yüksek olması da siroz dışındaki nedenleri (örn. valproat, üre döngüsü defekti) düşündürmelidir.',
    evidenceLimitationsEn:
      'Normal blood ammonia does not definitively rule out clinical hepatic encephalopathy, and diagnostic staging relies on clinical neurobehavioral grading (West Haven).',
    pathophysiologyTr:
      'Karaciğer tarafından üreye dönüştürülemeyen amonyak astrositlerde glutamin sentezini artırarak ozmotik şişme ve nörotransmisyon bozukluğu yapar. Valproat ise karbamoyl fosfat sentetaz I’i inhibe ederek transaminazları yükseltmeden hiperamonyemiye yol açabilir (özellikle topiramatla birlikte).',
    pathophysiologyEn:
      'Hyperammonemia drives astrocytic glutamine accumulation and cerebral edema/GABA tone elevation; valproate inhibits mitochondrial carbamoyl phosphate synthetase I, causing hyperammonemia even when transaminases are normal.',
    psychiatricPresentationTr:
      'Uyku-uyanıklık ritminin tersinmesi (gündüz uyku, gece ajitasyon), kişilik değişikliği, apati, konsantrasyon kaybı, el yazısı/konstrüksiyon bozukluğu, konfüzyon ve koma.',
    psychiatricPresentationEn:
      'Sleep-wake cycle reversal, apathy, subtle personality change, constructional apraxia, disorientation, and progression from somnolence to stupor/coma.',
    organicDifferentialsTr: [
      'Valproat ilişkili hiperamonyemik ensefalopati (özellikle + topiramat/fenobarbital)',
      'Alkol yoksunluğu, Wernicke ensefalopatisi ve hipoglisemi',
      'Subdural hematom, sepsis (spontan bakteriyel peritonit), hiponatremi ve üremi'
    ],
    organicDifferentialsEn: [
      'Valproate-induced hyperammonemic encephalopathy (VHE)',
      'Alcohol withdrawal, Wernicke encephalopathy, and hypoglycemia',
      'Spontaneous bacterial peritonitis, subdural hematoma, and hyponatremia'
    ],
    redFlagsTr: [
      'Asteriksis (flapping tremor), hızla kötüleşen uykuya eğilim, GİS kanaması veya ateş + karın ağrısı',
      'Valproat kullanan hastada nedeni açıklanamayan yeni letarji veya deliryum (acil amonyak isteyin!)'
    ],
    redFlagsEn: [
      'Asterixis, worsening somnolence, hematemesis/melena, or fever/abdominal pain',
      'New unexplained lethargy or delirium on valproate (draw immediate serum ammonia)'
    ],
    recommendedWorkupTr: [
      'Buz üzerinde hızlı laboratuvara giden plazma amonyak düzeyi (VHE şüphesinde zorunlu)',
      'AST, ALT, Bilirubin, Albümin, INR, Na+, K+, glukoz ve tam kan sayımı',
      'Enfeksiyon/kanama tetikleyicisi taraması (SBP parasentez, idrar, akciğer)'
    ],
    recommendedWorkupEn: [
      'Chilled plasma ammonia level (especially in any valproate-exposed confused patient)',
      'LFTs, albumin, INR, electrolytes, glucose, and CBC',
      'Screen for precipitants (GI bleeding, infection, constipation, dehydration)'
    ],
    psychopharmacologyConsiderationsTr:
      'Hepatik ensefalopatide tüm benzodiazepinler, Z-ilaçlar (zolpidem/zopiklon) ve opioidler kontrendikedir. Valproat hiperamonyemisinde valproat derhal kesilir (gerekirse ağır olgularda karnitin desteği dahiliye/yoğun bakımla değerlendirilir). Ajitasyon güvenliği için fiziksel neden düzeltilirken çok düşük doz haloperidol son çare olarak düşünülebilir.',
    psychopharmacologyConsiderationsEn:
      'Discontinue benzodiazepines, Z-drugs, opioids, and valproate immediately. Treat hepatic encephalopathy precipitants alongside lactulose/rifaximin; in severe VHE, stop valproate and consult medicine regarding L-carnitine.',
    precautionsTr: [
      'Valproat + topiramat kombinasyonu hiperamonyemik ensefalopati riskini belirgin artırır',
      'Klasik "uykusuzluk için zolpidem/lorazepam" sirotik hastada saatler içinde hepatik koma tetikleyebilir'
    ],
    precautionsEn: [
      'Combining valproate with topiramate substantially increases hyperammonemic encephalopathy risk',
      'Prescribing sleep sedatives in cirrhotic insomnia can precipitate overt coma'
    ],
    monitoringTr:
      'Bilinç düzeyi (West Haven evrelemesi), asteriksis, dışkılama sıklığı (laktuloz titrasyonu) ve amonyak/elektrolit izlemi.',
    monitoringEn:
      'Track West Haven clinical grade, asterixis, stool frequency on lactulose, and electrolyte balance.',
    referralTriggersTr: [
      'Tüm West Haven Evre 1–4 ensefalopati ve valproat hiperamonyemisi olguları (acil dahiliye/hepatoloji)'
    ],
    referralTriggersEn: [
      'All acute hepatic encephalopathy or symptomatic VHE cases (urgent medical/hepatology care)'
    ],
    specialPopulationsTr:
      'Üre döngüsü enzim defekti taşıyıcılarında (örn. OTC eksikliği) normal karaciğer testleriyle ilk valproat dozlarından kısa süre sonra ağır hiperamonyemi gelişebilir.',
    specialPopulationsEn:
      'Patients with occult urea cycle disorders can develop fulminant hyperammonemia rapidly after valproate initiation.',
    clinicalPearlsTr: [
      'Valproat kullanan hastada AST/ALT tamamen normal olsa bile letarji ve konfüzyon varsa plazma amonyak düzeyine bakmadan "psikiyatrik relaps" demeyin.',
      'Sirozda gece uykusuzluğunu benzodiazepinle değil, gizli ensefalopatinin erken bulgusu olarak ele alın.'
    ],
    clinicalPearlsEn: [
      'Valproate-induced hyperammonemic encephalopathy routinely presents with completely normal AST/ALT and therapeutic valproate levels.',
      'Sleep-wake reversal in cirrhosis is a cardinal early sign of hepatic encephalopathy, not primary insomnia.'
    ],
    connections: [
      buildLabAtlasLink('valproate', 'valproat-duzeyi', 'valproate-level', 'LabAtlas: Valproat TDM', 'LabAtlas: Valproate TDM'),
      buildMedCalcLink('child-pugh', 'child-pugh-skoru', 'child-pugh-classification', 'MedCalc: Child-Pugh', 'MedCalc: Child-Pugh'),
      buildPrescribingLink('valproate', 'Reçeteleme Asistanı: Valproat', 'Prescribing Assistant: Valproate')
    ],
    references: [
      'AASLD & EASL Practice Guideline: Hepatic Encephalopathy in Chronic Liver Disease.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 19. Epilepsy
  buildTopic({
    id: 'epilepsy',
    definitionTr:
      'Tekrarlayan provoke edilmemiş nöbetlerle seyreden nörolojik hastalıktır; epilepsili hastalarda yüksek psikiyatrik komorbidite, peri-iktal psikoz/duygudurum sendromları ve psikotrop-antiepileptik nöbet eşiği/CYP etkileşimleri görülür.',
    definitionEn:
      'Chronic neurological disorder of recurrent unprovoked seizures exhibiting strong bidirectional psychiatric comorbidity, peri-ictal syndromes, and critical seizure-threshold and CYP interactions.',
    evidenceSummaryTr:
      'Epilepsi ile depresyon/psikozun çift yönlü ilişkili olduğu, bazı antiepileptiklerin (levetirasetam, topiramat, perampanel) davranışsal/duygudurum yan etkileri ürettiği ve bupropion (özellikle IR >300 mg), klozapin (doza bağımlı) ile yüksek doz harita dışı TCA’ların nöbet eşiğini düşürdüğü kesin olarak kanıtlanmıştır.',
    evidenceSummaryEn:
      'Bidirectional epilepsy-mood links, AED psychiatric side effects (levetiracetam irritability/aggression), and seizure-threshold lowering by clozapine, bupropion, and TCAs/maprotiline are firmly established.',
    evidenceLimitationsTr:
      'Psikojenik non-epileptik nöbetler (PNES) epilepsi ile birlikte de bulunabilir; kesin ayrım yalnızca video-EEG monitorizasyonuyla yapılır.',
    evidenceLimitationsEn:
      'Functional/dissociative seizures (PNES) coexist with true epilepsy in a substantial subset; video-EEG remains the diagnostic gold standard.',
    pathophysiologyTr:
      'Ortak limbik-temporal devreler (özellikle mezial temporal lob epilepsisinde), nörotransmitter/GABA-glutamat dengesizliği ve antiepileptik ilaçların davranışsal/enzimatik etkileri nöropsikiyatrik tabloyu şekillendirir.',
    pathophysiologyEn:
      'Shared temporal-limbic networks, GABA/glutamate imbalance, forced normalization phenomena, and AED pharmacodynamics drive psychiatric presentations.',
    psychiatricPresentationTr:
      'İnteriktal depresyon/anksiyete, temporal lob nöbeti aurası olarak ani korku/déjà vu (panik atak taklidi), postiktal psikoz (nöbet kümesinden 12–72 saat sonra berrak aralığı izleyen akut psikoz) ve antiepileptik ilişkili irritabilite.',
    psychiatricPresentationEn:
      'Interictal depression, ictal fear/déjà vu mimicking panic attacks, lucid-interval post-ictal psychosis, and AED-associated irritability/suicidality.',
    organicDifferentialsTr: [
      'Fokal farkındalıklı/farkındalıksız temporal lob nöbeti vs panik/dissosiyasyon',
      'Post-iktal konfüzyon/psikoz vs birincil şizofreni/mani',
      'Non-konvülzif status epileptikus (açıklanamayan dalgalanan stupor/katatoni)'
    ],
    organicDifferentialsEn: [
      'Focal temporal lobe seizures vs panic attacks or dissociation',
      'Post-ictal psychosis vs primary schizophrenia',
      'Non-convulsive status epilepticus presenting as unexplained confusion or catatonia'
    ],
    redFlagsTr: [
      'Nöbet kümesi sonrası gelişen berrak aralığı izleyen ani psikoz ve davranış bozukluğu (postiktal psikoz)',
      '5 dakikayı aşan nöbet veya bilinç açılmadan tekrarlayan nöbetler (status epileptikus)'
    ],
    redFlagsEn: [
      'Acute psychosis emerging after a lucid interval following clustered seizures (post-ictal psychosis)',
      'Status epilepticus or suspected non-convulsive status'
    ],
    recommendedWorkupTr: [
      'Nöroloji ile EEG / Video-EEG ve beyin MR',
      'Antiepileptik ilaç serum düzeyleri (karbamazepin, valproat, fenitoin, lamotrijin) ve Na+ (SIADH)',
      'Nöbet tetikleyicisi için elektrolitler, glukoz ve toksik tarama'
    ],
    recommendedWorkupEn: [
      'Neurology evaluation with EEG/video-EEG and brain MRI',
      'Antiepileptic drug levels, serum sodium (SIADH on CBZ/OXC), and CBC/LFTs',
      'Screen for metabolic triggers (hyponatremia, hypoglycemia)'
    ],
    psychopharmacologyConsiderationsTr:
      'En düşük nöbet riskli antidepresanlar: sertralin, essitalopram, sitalopram, fluoksetin (terapötik dozlarda genellikle nötral veya koruyucu). Kontrendike/kaçınılanlar: bupropion (yeme bozukluğu/epilepside kontrendike), maprotilin, klomipramin/yüksek doz TSA. Antipsikotiklerde risperidon, aripiprazol, haloperidol görece düşük nöbet riskliyken klozapin (özellikle >300 mg/gün veya hızlı titrasyonda) ve klorpromazin yüksek risk taşır. Enzim indükleyici AED’ler (karbamazepin, fenitoin, fenobarbital) pek çok antipsikotik ve antidepresan düzeyini yarı yarıya düşürebilir.',
    psychopharmacologyConsiderationsEn:
      'SSRIs (sertraline, citalopram, escitalopram) have low seizure liability at standard doses, whereas bupropion, clomipramine, maprotiline, clozapine (>300 mg/day or rapid titration), and chlorpromazine lower seizure threshold. Enzyme-inducing AEDs (carbamazepine, phenytoin) substantially reduce levels of quetiapine, risperidone, aripiprazole, sertraline, and mirtazapine.',
    precautionsTr: [
      'Levetirasetam başlangıcında şiddetli öfke/depresyon gelişirse B6 vitamini veya nöroloji ile lamotrijin/lakozamid değişimi tartışılabilir',
      'Valproat + lamotrijin kombinasyonu lamotrijin yarı ömrünü ikiye katlar (SJS/TEN riskini önlemek için yarı doz titrasyon zorunlu)'
    ],
    precautionsEn: [
      'Screen for levetiracetam-induced irritability/suicidality after initiation or titration',
      'Valproate doubles lamotrigine levels — strictly halve lamotrigine starting/titration doses to prevent Stevens-Johnson syndrome'
    ],
    monitoringTr:
      'Nöbet günlüğü, AED serum düzeyleri, elektrolitler (SIADH) ve her yeni psikotrop eklendiğinde nöbet sıklığı kontrolü.',
    monitoringEn:
      'Monitor seizure frequency, drug interactions, and AED serum levels whenever starting or stopping psychotropics.',
    referralTriggersTr: [
      'Atipik kısa süreli deja vu/otomatizm nöbetleri, ilaç dirençli epilepsi veya postiktal psikoz (nöroloji)'
    ],
    referralTriggersEn: [
      'Suspected temporal lobe seizures, refractory epilepsy, or post-ictal psychosis (neurology)'
    ],
    specialPopulationsTr:
      'Gebelikte valproat nöral tüp defekti ve nörogelişimsel bozukluk riskiyle en yüksek teratojeniteye sahiptir; lamotrijin/levetirasetam ise gebelikte artan klirens nedeniyle düzey izlemi gerektirir.',
    specialPopulationsEn:
      'In pregnancy, avoid valproate wherever possible; lamotrigine and levetiracetam clearance rises markedly during pregnancy and demands TDM.',
    clinicalPearlsTr: [
      'Kısa (<1–2 dk), stereotipik, epigastrik yükselme hissi ve kötü koku/tat halüsinasyonunun eşlik ettiği "panik ataklarda" fokal temporal epilepsiyi düşünün.',
      'Epilepside bupropion kesinlikle kaçınılmalıdır; ayrıca fluoksetin/fluvoksamin fenitoin ve karbamazepin toksisitesini tetikleyebilir.'
    ],
    clinicalPearlsEn: [
      'Brief, stereotyped episodes with epigastric rising, olfactory hallucinations, or post-event confusion suggest temporal lobe seizures rather than panic.',
      'Never abruptly withdraw benzodiazepines or anticonvulsants without taper due to status epilepticus risk.'
    ],
    connections: [
      buildLabAtlasLink('carbamazepine', 'karbamazepin-duzeyi', 'carbamazepine-level', 'LabAtlas: Karbamazepin TDM', 'LabAtlas: Carbamazepine TDM'),
      buildLabAtlasLink('valproate', 'valproat-duzeyi', 'valproate-level', 'LabAtlas: Valproat TDM', 'LabAtlas: Valproate TDM'),
      buildPrescribingLink('lamotrigine', 'Reçeteleme Asistanı: Lamotrijin', 'Prescribing Assistant: Lamotrigine')
    ],
    references: [
      'ILAE Commission on Neuropsychiatry Consensus Guidelines on Mood and Psychotic Disorders in Epilepsy.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 20. Parkinson Disease
  buildTopic({
    id: 'parkinson-disease',
    definitionTr:
      'Substantia nigra dopaminerjik nöron kaybı ve alfa-sinüklein birikimiyle seyreden nörodejeneratif hastalıktır; motor belirtilerden yıllar önce başlayan depresyon/anksiyete, dopaminerjik psikoz ve dürtü kontrol bozukluklarıyla psikiyatride özel öneme sahiptir.',
    definitionEn:
      'Neurodegenerative disorder of nigrostriatal dopaminergic loss and alpha-synuclein pathology featuring prodromal depression/REM sleep behavior disorder, dopaminergic psychosis, and impulse control disorders.',
    evidenceSummaryTr:
      'Parkinson psikozunda yüksek potensli D2 antagonistlerinin (haloperidol, risperidon, olanzapin, aripiprazol dahil) motor parkinsonizmi ağır şekilde kötüleştirdiği ve nöroleptik duyarlılık oluşturduğu, buna karşın düşük doz klozapin ve pimavanserin (ve pratikte düşük doz ketiapin) ile motor fonksiyonun korunduğu kanıtlanmıştır.',
    evidenceSummaryEn:
      'Classic and most atypical D2-blocking antipsychotics (haloperidol, risperidone, olanzapine) severely worsen parkinsonism; low-dose clozapine and pimavanserin (with quetiapine widely used off-label despite mixed RCT data) avoid motor deterioration.',
    evidenceLimitationsTr:
      'Ketiapin Parkinson psikozunda klinik pratikte sık kullanılsa da plasebo kontrollü çalışmalarda etkinliği klozapin ve pimavanserin kadar tutarlı gösterilememiştir; yine de hematolojik izlem gerektirmemesi nedeniyle ilk pratik basamakta değerlendirilir.',
    evidenceLimitationsEn:
      'Although low-dose quetiapine is widely prescribed first-line pragmatically, RCT evidence is stronger for low-dose clozapine and pimavanserin.',
    pathophysiologyTr:
      'Mezokortikolimbik ve nigrostriatal dopamin kaybı, serotonerjik/noradrenerjik raphe/lokus seruleus dejenerasyonu ve ekzojen L-dopa/dopamin agonistlerinin (pramipeksol, ropinirol) mezolimbik D3 reseptörlerini aşırı uyarması psikoz ve dürtü kontrol bozukluğu üretir.',
    pathophysiologyEn:
      'Degeneration of brainstem monoamine nuclei explains early depression/RBD, while exogenous dopaminergic therapy overstimulates mesolimbic D2/D3 receptors to produce visual hallucinations and impulse control disorders.',
    psychiatricPresentationTr:
      'İyi içgörülü veya içgörüsüz görsel halüsinasyonlar (küçük hayvanlar/insanlar), paranoid sanrılar, REM uykusu davranış bozukluğu (RBD), depresyon, apati ve dopamin agonisti dürtü kontrol bozukluğu (kumar, hiperseksüalite, alışveriş).',
    psychiatricPresentationEn:
      'Well-formed visual hallucinations, paranoid delusions, REM sleep behavior disorder, apathy/depression, and dopamine-agonist impulse control disorders (gambling, hypersexuality, punding).',
    organicDifferentialsTr: [
      'Lewy cisimcikli demans (erken demans + belirgin nöroleptik hipersensitivite)',
      'İlaca bağlı parkinsonizm (metoklopramid, valproat, D2 bloker antipsikotikler)',
      'Deliryum (İYE, pnömoni, dehidratasyon, amantadin/antikolinerjik toksisitesi)'
    ],
    organicDifferentialsEn: [
      'Dementia with Lewy bodies (early dementia and severe neuroleptic sensitivity)',
      'Drug-induced parkinsonism (antipsychotics, metoclopramide, valproate)',
      'Intercurrent infection, anticholinergic toxicity, or amantadine psychosis'
    ],
    redFlagsTr: [
      'Parkinson veya Lewy cisimcikli hastaya haloperidol, risperidon veya metoklopramid verilmesi sonrası ani rijidite, yutma güçlüğü, ateş ve akinetik kriz (acil!)',
      'Dopamin tedavisinin aniden kesilmesiyle gelişen parkinsonizm-hiperpireksi sendromu (NMS benzeri)'
    ],
    redFlagsEn: [
      'Acute akinetic crisis, dysphagia, or neuroleptic sensitivity after D2 antagonists or metoclopramide',
      'Parkinsonism-hyperpyrexia syndrome from abrupt levodopa withdrawal'
    ],
    recommendedWorkupTr: [
      'Enfeksiyon, dehidratasyon, elektrolitler ve yeni ilaç/doz artışı (özellikle antikolinerjik, amantadin, dopamin agonisti) taraması',
      'EKG (QTc — pimavanserin/ketiapin için) ve kognitif değerlendirme (MoCA)',
      'Klozapin başlanacaksa bazal ANC/WBC'
    ],
    recommendedWorkupEn: [
      'Rule out infection, dehydration, electrolytes, and recent dopaminergic/anticholinergic escalation',
      'ECG/QTc and cognitive screen (MoCA)',
      'Baseline ANC/WBC if low-dose clozapine is planned'
    ],
    psychopharmacologyConsiderationsTr:
      'Psikozda ilk adım nörolojiyle antiparkinson ilaçları sadeleştirmektir (önce antikolinerjik, selegilin, amantadin, ardından dopamin agonisti azaltılır; L-dopa en son ve dikkatle azaltılır). Antipsikotik gerekirse yalnızca düşük doz ketiapin (12,5–100 mg) veya çok düşük doz klozapin (6,25–50 mg, zorunlu ANC takibi) veya pimavanserin kullanılır; haloperidol, risperidon, paliperidon, olanzapin, aripiprazol ve metoklopramid YASAKTIR. Depresyonda sertralin/essitalopram veya pramipeksol değerlendirilebilir; selegilin/rasajilin (MAO-B) ile meperidin/tramadol ve yüksek doz serotonerjik kombinasyonlarda serotonin toksisitesi uyarısı korunmalıdır.',
    psychopharmacologyConsiderationsEn:
      'Simplify antiparkinsonian drugs first with neurology (stop anticholinergics, amantadine, MAO-B inhibitors, then dopamine agonists). If an antipsychotic is required, use ONLY low-dose clozapine (6.25–50 mg with ANC monitoring), pimavanserin, or low-dose quetiapine; strictly avoid haloperidol, risperidone, paliperidone, olanzapine, aripiprazole, and metoclopramide. Check MAO-B (rasagiline/selegiline) interactions with antidepressants.',
    precautionsTr: [
      'Parkinson ve Lewy cisimcikli demansta acil ajitasyon için bile IM haloperidol uygulanmamalıdır',
      'Ortostatik hipotansiyon halihazırda ağır olduğundan ketiapin/klozapin çok düşük dozla başlanmalıdır'
    ],
    precautionsEn: [
      'Never administer IM haloperidol or metoclopramide in Parkinson disease or DLB even for acute agitation',
      'Start quetiapine or clozapine at micro-doses due to severe baseline orthostatic hypotension'
    ],
    monitoringTr:
      'Motor UPDRS/yürüyüş, ortostatik KB, kognisyon, dürtü kontrol davranışları ve klozapin kullanılıyorsa ANC/CBC takibi.',
    monitoringEn:
      'Monitor motor status, orthostasis, impulse-control behaviors, and ANC if on low-dose clozapine.',
    referralTriggersTr: [
      'Yeni gelişen psikoz, ağır motor "off" dalgalanmaları veya dürtü kontrol bozukluğu (hareket bozuklukları nörolojisi)'
    ],
    referralTriggersEn: [
      'New psychosis, disabling motor fluctuations, or impulse control disorders (movement disorders neurology)'
    ],
    specialPopulationsTr:
      'Parkinson demansı gelişen hastalarda rivastigmin (kolinesteraz inhibitörü) görsel halüsinasyon ve kognisyonu kısmen iyileştirebilir; antikolinerjik ilaçlar (biperiden, difenhidramin) hızla deliryum yapar.',
    specialPopulationsEn:
      'Rivastigmine can ameliorate visual hallucinations and cognition in Parkinson disease dementia; strictly avoid anticholinergic medications.',
    clinicalPearlsTr: [
      'Bir hastada "şizofreni" başlangıç dozu klozapin (300–450 mg) ile Parkinson psikozu dozu (12,5–50 mg) tamamen farklıdır.',
      'Eşin şikayeti "geceleri rüyasında kavga edip yumruk atıyor" ise RBD (REM uyku davranış bozukluğu) açısından melatonin veya çok düşük doz klonazepamı nörolojiyle değerlendirin.'
    ],
    clinicalPearlsEn: [
      'Clozapine dosing in Parkinson psychosis (12.5–50 mg/day) is an order of magnitude lower than in schizophrenia, yet still requires full ANC monitoring.',
      'Acted-out dreams (REM sleep behavior disorder) often precede motor Parkinson symptoms by years.'
    ],
    connections: [
      buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin', 'Prescribing Assistant: Clozapine'),
      buildPrescribingLink('quetiapine', 'Reçeteleme Asistanı: Ketiapin', 'Prescribing Assistant: Quetiapine'),
      buildLabAtlasLink('anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'LabAtlas: ANC', 'LabAtlas: ANC')
    ],
    references: [
      'Movement Disorder Society (MDS) Evidence-Based Review: Treatments for Non-Motor Symptoms of Parkinson’s Disease.',
      'NICE Guideline NG71: Parkinson’s Disease in Adults.'
    ]
  })
];
