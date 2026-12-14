// src/data/labAtlasPart1.ts
// LabAtlas entries 1–26: Hematology (6), Iron & Vitamins (5), Endocrinology (8), Metabolic Medicine (7).

import { LAB_ATLAS_META_ITEMS } from './labAtlasMeta';
import type { LabAtlasEntry } from './labAtlasTypes';
import {
  buildDisorderLink,
  buildLabAtlasLink,
  buildMedCalcLink,
  buildMedicationLink,
  buildMedPsychLink,
  buildPrescribingLink,
  type ClinicalConnectionLink
} from './clinicalConnections';

const META_BY_ID = Object.fromEntries(LAB_ATLAS_META_ITEMS.map((m) => [m.id, m]));

interface LabSeed {
  id: string;
  sampleSpecimenTr: string;
  sampleSpecimenEn: string;
  unitsAndConversionTr: string;
  unitsAndConversionEn: string;
  referenceIntervalsTr: string;
  referenceIntervalsEn: string;
  diagnosticThresholdsTr: string;
  diagnosticThresholdsEn: string;
  therapeuticTargetsTr: string;
  therapeuticTargetsEn: string;
  criticalValuesTr: string;
  criticalValuesEn: string;
  highCausesTr: string[];
  highCausesEn: string[];
  lowCausesTr: string[];
  lowCausesEn: string[];
  psychiatricManifestationsTr: string;
  psychiatricManifestationsEn: string;
  psychopharmacologyImpactTr: string;
  psychopharmacologyImpactEn: string;
  preanalyticalFactorsTr: string[];
  preanalyticalFactorsEn: string[];
  tdmTimingAndFormulationTr?: string;
  tdmTimingAndFormulationEn?: string;
  monitoringFrequencyTr: string;
  monitoringFrequencyEn: string;
  nextClinicalStepsTr: string[];
  nextClinicalStepsEn: string[];
  clinicalPearlsTr: string[];
  clinicalPearlsEn: string[];
  connections: ClinicalConnectionLink[];
  references: string[];
}

function buildEntry(seed: LabSeed): LabAtlasEntry {
  const meta = META_BY_ID[seed.id];
  if (!meta) {
    throw new Error(`Missing LabAtlas meta for ${seed.id}`);
  }
  return { ...meta, ...seed };
}

export const LAB_ATLAS_PART1: LabAtlasEntry[] = [
  // 1. Hemoglobin
  buildEntry({
    id: 'hemoglobin',
    sampleSpecimenTr: 'EDTA’lı tam kan (venöz)',
    sampleSpecimenEn: 'EDTA whole blood (venous)',
    unitsAndConversionTr: 'g/dL (yaygın) veya g/L | g/dL × 10 = g/L | g/dL × 0,6206 = mmol/L',
    unitsAndConversionEn: 'g/dL or g/L | g/dL × 10 = g/L | g/dL × 0.6206 = mmol/L',
    referenceIntervalsTr: 'Yetişkin erkek: ~13,5–17,5 g/dL; Yetişkin gebe olmayan kadın: ~12,0–15,5 g/dL (laboratuvara göre değişir).',
    referenceIntervalsEn: 'Adult male: ~13.5–17.5 g/dL; Adult non-pregnant female: ~12.0–15.5 g/dL (assay-dependent).',
    diagnosticThresholdsTr: 'DSÖ anemi eşiği: Erkek <13,0 g/dL; gebe olmayan kadın <12,0 g/dL; gebe <11,0 g/dL.',
    diagnosticThresholdsEn: 'WHO anemia threshold: Male <13.0 g/dL; non-pregnant female <12.0 g/dL; pregnant <11.0 g/dL.',
    therapeuticTargetsTr: 'Demir/B12 yerine koyma sonrası aneminin düzelmesi ve semptomların gerilemesi hedeflenir.',
    therapeuticTargetsEn: 'Correction into sex-specific reference range alongside resolution of anemia symptoms.',
    criticalValuesTr: '<7,0 g/dL (akut dekompansasyon veya taşikardi/iskemi bulgusunda acil transfüzyon değerlendirmesi) veya >20,0 g/dL.',
    criticalValuesEn: '<7.0 g/dL (urgent evaluation for transfusion if symptomatic/acute) or >20.0 g/dL.',
    highCausesTr: ['Hemokonsantrasyon / dehidratasyon', 'Kronik hipoksi, KOAH, ağır sigara içimi', 'Polisitemia vera veya eksojen testosteron'],
    highCausesEn: ['Hemoconcentration / dehydration', 'Chronic hypoxemia, COPD, heavy smoking', 'Polycythemia vera or exogenous testosterone'],
    lowCausesTr: ['Demir, B12 veya folat eksikliği anemisi', 'Kronik hastalık anemisi', 'Akut/kronik GİS kanaması (SSRI + NSAİİ riski)'],
    lowCausesEn: ['Iron, vitamin B12, or folate deficiency anemia', 'Anemia of chronic disease', 'Acute/chronic GI bleeding (e.g., SSRI + NSAID)'],
    psychiatricManifestationsTr: 'Halsizlik, apati, konsantrasyon güçlüğü, depresif duygudurum, dispne/çarpıntı nedeniyle panik yakınmalarını taklit edebilir veya ağırlaştırabilir.',
    psychiatricManifestationsEn: 'Fatigue, apathy, poor concentration, dyspnea, and palpitations can mimic or worsen depression, anxiety, or panic symptoms.',
    psychopharmacologyImpactTr: 'SSRI ve SNRI’ler trombosit serotonin alımını azaltarak özellikle NSAİİ/antikoagülanlarla GİS kanamaya ve demir eksikliği anemisine zemin hazırlayabilir.',
    psychopharmacologyImpactEn: 'SSRIs and SNRIs impair platelet serotonin uptake and increase GI bleeding risk (especially with NSAIDs or anticoagulants), precipitating anemia.',
    preanalyticalFactorsTr: ['Uzamış turnike uygulaması hafif yüksek ölçebilir', 'Hemodilüsyon (iv sıvı infüzyonu) veya gebelik fizyolojik düşüş yapar'],
    preanalyticalFactorsEn: ['Prolonged tourniquet stasis mildly raises Hb', 'IV hemodilution or pregnancy lowers Hb concentration'],
    monitoringFrequencyTr: 'Yeni depresyon/yorgunluk ayırıcı tanısında bazal; klozapin, karbamazepin veya kronik GİS kanama riskinde periyodik CBC içinde.',
    monitoringFrequencyEn: 'Baseline during depression/fatigue workup; periodically inside CBC for clozapine, carbamazepine, or GI bleed risk.',
    nextClinicalStepsTr: ['Anemi saptanırsa MCV, retikülosit, ferritin, TSAT, B12 ve folat isteyin', 'SSRI + NSAİİ/aspirin birlikteliğinde gastroproteksiyon ve okült kanama açısından değerlendirin'],
    nextClinicalStepsEn: ['If low, inspect MCV, reticulocytes, ferritin, TSAT, B12, and folate', 'Review SSRI + NSAID/antiplatelet bleeding risk'],
    clinicalPearlsTr: [
      'Ağır demir eksikliği anemisi HbA1c değerini yalancı olarak yükseltebilir.',
      'Anemi düzelmeden salt antidepresan doz artışı kalıcı yorgunluğu çözmeyebilir.'
    ],
    clinicalPearlsEn: [
      'Iron deficiency anemia can falsely elevate HbA1c independently of glycemia.',
      'Escalating antidepressants without correcting coexisting anemia often leaves fatigue unresolved.'
    ],
    connections: [
      buildLabAtlasLink('mcv', 'mcv', 'mcv', 'MCV', 'MCV'),
      buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'Ferritin', 'Ferritin'),
      buildMedPsychLink('iron-deficiency', 'demir-eksikligi', 'iron-deficiency', 'Demir Eksikliği & Psikiyatri', 'Iron Deficiency & Psychiatry')
    ],
    references: [
      'World Health Organization (WHO). Haemoglobin concentrations for the diagnosis of anaemia and assessment of severity.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 2. Hematocrit
  buildEntry({
    id: 'hematocrit',
    sampleSpecimenTr: 'EDTA’lı tam kan',
    sampleSpecimenEn: 'EDTA whole blood',
    unitsAndConversionTr: '% (hacim yüzdesi) veya L/L | %42 = 0,42 L/L',
    unitsAndConversionEn: '% or L/L | 42% = 0.42 L/L',
    referenceIntervalsTr: 'Erkek: %40–52; Kadın: %36–46 (laboratuvar referansı esas alınır).',
    referenceIntervalsEn: 'Male: 40–52%; Female: 36–46% (lab-specific).',
    diagnosticThresholdsTr: 'Erkek >%49–52 veya Kadın >%48 düzeyleri sekonder/primer eritrositoz araştırmasını gerektirir.',
    diagnosticThresholdsEn: 'Hematocrit >49–52% (male) or >48% (female) prompts evaluation for erythrocytosis.',
    therapeuticTargetsTr: 'Testosteron replasmanı uygulanan hastalarda genellikle <%50–52 sınırında tutulması önerilir (Endocrine Society >%54’te tedaviyi durdurmayı önerir).',
    therapeuticTargetsEn: 'During testosterone therapy, Endocrine Society guidelines advise holding/adjusting therapy if hematocrit exceeds 54%.',
    criticalValuesTr: '<%20 veya >%60 (hiperviskozite / tromboz riski).',
    criticalValuesEn: '<20% or >60% (hyperviscosity / thrombosis risk).',
    highCausesTr: ['Dehidratasyon (anoreksiya, lityum polidipsisi/poliürisi)', 'Testosteron replasman tedavisi', 'Kronik hipoksemi (OSAS, sigara) veya polisitemia vera'],
    highCausesEn: ['Volume depletion / dehydration', 'Exogenous testosterone therapy', 'Chronic hypoxemia (OSA, smoking) or polycythemia vera'],
    lowCausesTr: ['Tüm anemi nedenleri', 'Aşırı sıvı yüklenmesi / psikojenik polidipside hafif dilüsyon'],
    lowCausesEn: ['Any cause of anemia', 'Overhydration / dilution'],
    psychiatricManifestationsTr: 'Hiperviskoziteye bağlı baş ağrısı, sersemlik veya anemide apati/yorgunluk görülür.',
    psychiatricManifestationsEn: 'Hyperviscosity causes headache/dizziness; low Hct tracks anemia-related fatigue.',
    psychopharmacologyImpactTr: 'Depresyon nedeniyle hipogonadizm şüphesiyle testosteron alan hastalarda eritrositoz ve kan basıncı artışı izlenmelidir.',
    psychopharmacologyImpactEn: 'Monitor hematocrit in psychiatric patients receiving testosterone replacement.',
    preanalyticalFactorsTr: ['Uzun süreli ayakta kalma ve turnike plazmayı daraltarak Hct’yi artırır'],
    preanalyticalFactorsEn: ['Prolonged tourniquet application artificially elevates Hct'],
    monitoringFrequencyTr: 'CBC içinde; testosteron tedavisinde başlangıçta, 3–6. ayda ve yıllık.',
    monitoringFrequencyEn: 'Part of routine CBC; baseline, 3–6 months, and annually on testosterone therapy.',
    nextClinicalStepsTr: ['Yüksek Hct’de hidrasyon, uyku apnesi, sigara ve EPO/JAK2 açısından dahiliye/hematoloji değerlendirmesi'],
    nextClinicalStepsEn: ['If elevated, assess hydration, OSA, tobacco exposure, and refer for hematology workup if persistent'],
    clinicalPearlsTr: [
      'Obstrüktif uyku apnesi ve ağır sigara kullanımı psikiyatri hastalarında açıklanamayan yüksek hematokritin sık nedenidir.'
    ],
    clinicalPearlsEn: [
      'Unrecognized OSA and heavy smoking are frequent reversible drivers of elevated hematocrit in psychiatric populations.'
    ],
    connections: [
      buildLabAtlasLink('hemoglobin', 'hemoglobin', 'hemoglobin', 'Hemoglobin', 'Hemoglobin'),
      buildLabAtlasLink('testosterone', 'testosteron', 'testosterone', 'Testosteron', 'Testosterone'),
      buildMedPsychLink('obstructive-sleep-apnea', 'obstruktif-uyku-apnesi', 'obstructive-sleep-apnea', 'OSAS & Psikiyatri', 'OSA & Psychiatry')
    ],
    references: [
      'Bhasin S, et al. Testosterone Therapy in Men With Hypogonadism: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(5):1715-1744.'
    ]
  }),

  // 3. MCV
  buildEntry({
    id: 'mcv',
    sampleSpecimenTr: 'EDTA’lı tam kan',
    sampleSpecimenEn: 'EDTA whole blood',
    unitsAndConversionTr: 'fL (femtolitre)',
    unitsAndConversionEn: 'fL (femtoliters)',
    referenceIntervalsTr: 'Yetişkin: ~80–100 fL.',
    referenceIntervalsEn: 'Adult: ~80–100 fL.',
    diagnosticThresholdsTr: 'Mikrositoz <80 fL; Normositoz 80–100 fL; Makrositoz >100 fL (>110–115 fL megaloblastik olasılık yüksek).',
    diagnosticThresholdsEn: 'Microcytosis <80 fL; Normocytosis 80–100 fL; Macrocytosis >100 fL (>110–115 fL strongly suggests megaloblastic anemia).',
    therapeuticTargetsTr: 'Altta yatan eksiklik/etkenin düzeltilmesiyle normositik aralığa dönüş.',
    therapeuticTargetsEn: 'Normalization toward 80–100 fL after correcting underlying deficiency or alcohol exposure.',
    criticalValuesTr: 'Tek başına panik değeri yoktur; aşırı mikrositoz/makrositoz ciddi anemiyle birlikte acildir.',
    criticalValuesEn: 'No standalone critical cutoff; interpret alongside hemoglobin and smear.',
    highCausesTr: ['Vitamin B12 veya folat eksikliği', 'Kronik alkol kullanımı (anemi olmadan da yükselebilir)', 'Hipotiroidi, karaciğer hastalığı, valproat/karbamazepin/lamotrijin nadiren'],
    highCausesEn: ['Vitamin B12 or folate deficiency', 'Chronic alcohol exposure (even without anemia)', 'Hypothyroidism, liver disease, or anticonvulsants (valproate, carbamazepine)'],
    lowCausesTr: ['Demir eksikliği anemisi', 'Talasemi taşıyıcılığı', 'Kronik hastalık anemisi (bazen)'],
    lowCausesEn: ['Iron deficiency anemia', 'Thalassemia trait', 'Anemia of chronic disease (subset)'],
    psychiatricManifestationsTr: 'Makrositoz gizli B12/folat eksikliğini veya bildirilmeyen alkol kullanım bozukluğunu yakalayan kritik ipucudur.',
    psychiatricManifestationsEn: 'Macrocytosis is a vital clue for occult B12/folate deficiency or undisclosed alcohol use disorder.',
    psychopharmacologyImpactTr: 'Valproat ve karbamazepin makrositoz yapabilir; ancak B12/folat eksikliği dışlanmadan ilaca bağlanmamalıdır.',
    psychopharmacologyImpactEn: 'Valproate and carbamazepine can induce mild macrocytosis, but B12/folate deficiency must always be excluded first.',
    preanalyticalFactorsTr: ['Belirgin retikülositoz (genç büyük hücreler) ve soğuk aglütininler MCV’yi yapay yükseltebilir', 'Uzamış numune beklemesi MCV’yi artırabilir'],
    preanalyticalFactorsEn: ['Marked reticulocytosis, cold agglutinins, or delayed specimen analysis can falsely elevate MCV'],
    monitoringFrequencyTr: 'CBC ile eş zamanlı.',
    monitoringFrequencyEn: 'Assessed automatically on every CBC.',
    nextClinicalStepsTr: ['MCV >100 fL: B12, folat, TSH, GGT/AST/ALT, alkol öyküsü ve periferik yayma', 'MCV <80 fL: Ferritin, demir, TSAT, gerekirse hemoglobin elektroforezi'],
    nextClinicalStepsEn: ['If >100 fL: check B12, folate, TSH, LFTs/GGT, alcohol screen, peripheral smear', 'If <80 fL: check ferritin, iron panel, and thalassemia screen if indicated'],
    clinicalPearlsTr: [
      'Demir ve B12 eksikliği aynı anda bulunduğunda (dimorfik anemi) MCV normal görünebilir; RDW yüksekliği ve periferik yayma bunu açığa çıkarır.'
    ],
    clinicalPearlsEn: [
      'Combined iron and B12 deficiency can yield a falsely normal MCV; elevated RDW and peripheral smear uncover mixed deficiency.'
    ],
    connections: [
      buildLabAtlasLink('vitamin-b12', 'b12-vitamini', 'vitamin-b12', 'Vitamin B12', 'Vitamin B12'),
      buildLabAtlasLink('folate', 'folat', 'folate', 'Folat', 'Folate'),
      buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'Ferritin', 'Ferritin')
    ],
    references: [
      'Green R, et al. Vitamin B12 deficiency. Nat Rev Dis Primers. 2017;3:17040.'
    ]
  }),

  // 4. WBC
  buildEntry({
    id: 'wbc',
    sampleSpecimenTr: 'EDTA’lı tam kan',
    sampleSpecimenEn: 'EDTA whole blood',
    unitsAndConversionTr: '×10⁹/L veya ×10³/µL (sayısal olarak eşittir) | 1 ×10⁹/L = 1.000/mm³',
    unitsAndConversionEn: '×10⁹/L or ×10³/µL (numerically identical) | 1 ×10⁹/L = 1,000/mm³',
    referenceIntervalsTr: 'Yetişkin: ~4,0–10,5 ×10⁹/L.',
    referenceIntervalsEn: 'Adult: ~4.0–10.5 ×10⁹/L.',
    diagnosticThresholdsTr: 'Lökopeni <4,0 ×10⁹/L; Lökositoz >11,0 ×10⁹/L (ANC ve lenfosit alt dağılımı mutlaka incelenmelidir).',
    diagnosticThresholdsEn: 'Leukopenia <4.0 ×10⁹/L; Leukocytosis >11.0 ×10⁹/L (always inspect differential counts, especially ANC).',
    therapeuticTargetsTr: 'Klozapin/karbamazepinde güvenli izlem aralığı ANC eşiklerine göre yönetilir; lityumda hafif lökositoz (10–15 ×10⁹/L) benigndir.',
    therapeuticTargetsEn: 'Psychotropic safety depends on ANC rather than total WBC; mild benign neutrophilic leukocytosis (10–15 ×10⁹/L) is common on lithium.',
    criticalValuesTr: '<2,0 ×10⁹/L veya >30,0–50,0 ×10⁹/L (özellikle blast/ciddi nötropeni eşliğinde acil).',
    criticalValuesEn: '<2.0 ×10⁹/L or >30.0–50.0 ×10⁹/L (urgent hematologic evaluation).',
    highCausesTr: ['Enfeksiyon, inflamasyon, steroid kullanımı', 'Lityum tedavisi (demarjinalizasyon)', 'Nöroleptik malign sendrom (lökositoz sık eşlik eder)'],
    highCausesEn: ['Infection, systemic inflammation, corticosteroids', 'Lithium therapy (benign neutrophil demargination)', 'Neuroleptic malignant syndrome'],
    lowCausesTr: ['Klozapin, karbamazepin, olanzapin, mirtazapin veya valproat ilişkili lökopeni', 'Viral enfeksiyonlar, otoimmün hastalıklar, B12/folat eksikliği', 'Benign etnik nötropeni (BEN)'],
    lowCausesEn: ['Clozapine, carbamazepine, olanzapine, or valproate-related leukopenia', 'Viral infections, autoimmune disease, severe B12/folate deficiency', 'Benign ethnic neutropenia (BEN)'],
    psychiatricManifestationsTr: 'Enfeksiyon kaynaklı lökositoz deliryumun önde gelen nedenlerinden biridir; lökopeni ise ilaç güvenliği alarmıdır.',
    psychiatricManifestationsEn: 'Infection-driven leukocytosis often underlies acute delirium; leukopenia raises drug-safety concerns.',
    psychopharmacologyImpactTr: 'Klozapin ve karbamazepin takibinde total WBC tek başına yeterli değildir; klinik karar mutlaka Mutlak Nötrofil Sayısı (ANC) ile verilmelidir.',
    psychopharmacologyImpactEn: 'Total WBC alone must not guide clozapine decisions—base monitoring strictly on Absolute Neutrophil Count (ANC).',
    preanalyticalFactorsTr: ['Akut stres, egzersiz veya nöbet sonrası geçici lökositoz görülebilir'],
    preanalyticalFactorsEn: ['Acute stress, vigorous exercise, or post-ictal states transiently elevate WBC'],
    monitoringFrequencyTr: 'Klozapin protokolüne göre (başlangıçta haftalık); karbamazepin/okskarbazepin ve lityum takibinde periyodik.',
    monitoringFrequencyEn: 'Per clozapine protocol (weekly initially); periodically on carbamazepine and lithium.',
    nextClinicalStepsTr: ['WBC anormal ise mutlaka formül lökosit (ANC, lenfosit, eozinofil) değerlendirin', 'NMS veya ateş varsa enfeksiyon odağı ve CK kontrol edin'],
    nextClinicalStepsEn: ['Inspect differential (ANC, lymphocytes, eosinophils)', 'Evaluate for infection or NMS (check CK) if febrile'],
    clinicalPearlsTr: [
      'Lityumun neden olduğu hafif-orta lökositoz enfeksiyon belirtisi değildir; lityum kemoterapi nötropenisinde bile lökositi artırabilir, ancak ateş ve sola kayma varsa enfeksiyon dışlanmalıdır.'
    ],
    clinicalPearlsEn: [
      'Lithium causes benign granulocytosis; do not mistake it for infection unless fever, left shift, or clinical focus is present.'
    ],
    connections: [
      buildLabAtlasLink('anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'ANC (Mutlak Nötrofil)', 'ANC'),
      buildLabAtlasLink('clozapine', 'klozapin-duzeyi', 'clozapine-level', 'Klozapin TDM', 'Clozapine TDM'),
      buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin', 'Prescribing Assistant: Clozapine')
    ],
    references: [
      'FDA Clozapine Prescribing Information & June 2025 REMS Program Update.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 5. ANC
  buildEntry({
    id: 'anc',
    sampleSpecimenTr: 'EDTA’lı tam kan (otomatize veya manuel formül ile)',
    sampleSpecimenEn: 'EDTA whole blood with differential',
    unitsAndConversionTr: '×10⁹/L veya hücre/µL (mm³) | 1,5 ×10⁹/L = 1.500/µL',
    unitsAndConversionEn: '×10⁹/L or cells/µL | 1.5 ×10⁹/L = 1,500/µL',
    referenceIntervalsTr: 'Genel yetişkin: ~1,5–7,5 ×10⁹/L (1.500–7.500/µL); Benign Etnik Nötropeni (BEN / Duffy-null): tipik ~1,0–1,5 ×10⁹/L.',
    referenceIntervalsEn: 'General adult: ~1.5–7.5 ×10⁹/L (1,500–7,500/µL); Benign Ethnic Neutropenia (BEN / Duffy-null): ~1.0–1.5 ×10⁹/L.',
    diagnosticThresholdsTr: 'Hafif nötropeni: 1.000–1.499/µL; Orta: 500–999/µL; Ağır nötropeni / Agranülositoz: <500/µL.',
    diagnosticThresholdsEn: 'Mild neutropenia: 1,000–1,499/µL; Moderate: 500–999/µL; Severe neutropenia / agranulocytosis: <500/µL.',
    therapeuticTargetsTr: 'Klozapin güvenli sürdürüm (genel popülasyon): ANC ≥1.500/µL (BEN protokolünde ≥1.000/µL; kurum/ülke kılavuzlarına göre teyit edilir).',
    therapeuticTargetsEn: 'Standard clozapine continuation threshold: ANC ≥1,500/µL (≥1,000/µL under documented BEN protocol).',
    criticalValuesTr: '<500/µL (<0,5 ×10⁹/L): Acil klozapin/karbamazepin kesilmesi, enfeksiyon izolasyonu ve hematoloji/G-CSF konsültasyonu.',
    criticalValuesEn: '<500/µL (<0.5 ×10⁹/L): Medical emergency—stop clozapine/offending agent immediately and obtain urgent hematology care.',
    highCausesTr: ['Akut bakteriyel enfeksiyon, kortikosteroidler', 'Lityum tedavisi'],
    highCausesEn: ['Acute bacterial infection, corticosteroids', 'Lithium therapy'],
    lowCausesTr: ['Klozapin (en yüksek risk ilk 18 hafta)', 'Karbamazepin, olanzapin, mirtazapin, klorpromazin, valproat', 'Viral süpresyon, kemoterapi, BEN'],
    lowCausesEn: ['Clozapine (peak risk first 18 weeks)', 'Carbamazepine, olanzapine, mirtazapine, chlorpromazine, valproate', 'Viral suppression, chemotherapy, BEN'],
    psychiatricManifestationsTr: 'Nötropenik ateş, boğaz ağrısı veya ağız ülserleri psikiyatrik hastada ihmal edilirse hızla sepsise ilerleyebilir.',
    psychiatricManifestationsEn: 'Fever, sore throat, or oral ulcers in patients on clozapine/carbamazepine require immediate ANC testing to avert neutropenic sepsis.',
    psychopharmacologyImpactTr: 'FDA 2025 yılında klozapin REMS dağıtım kısıtlamasını kaldırmış olsa da, KÜB/FDA etiketleri uyarınca ANC takibi klinik güvenlik standardı olarak devam etmektedir.',
    psychopharmacologyImpactEn: 'Although FDA eliminated the Clozapine REMS distribution mandate in 2025, routine ANC monitoring remains essential clinical safety practice per product labeling.',
    preanalyticalFactorsTr: ['Diurnal varyasyon (sabah erken saatlerde ANC daha düşük ölçülebilir; BEN şüphesinde öğleden sonra tekrar örneği düşünülebilir)'],
    preanalyticalFactorsEn: ['Diurnal variation: morning ANC is typically lower than afternoon counts (useful when confirming suspected BEN)'],
    monitoringFrequencyTr: 'Klozapin: ilk 6 ay haftalık, 6–12. ay iki haftada bir, >12 ay aylık (yerel/ulusal KÜB takvimi esas alınır).',
    monitoringFrequencyEn: 'Clozapine: weekly for months 0–6, biweekly for months 6–12, monthly thereafter per clinical labeling.',
    nextClinicalStepsTr: ['ANC <1.000/µL (genel) veya <500/µL: Klozapini derhal durdurun, günlük CBC, ateş/enfeksiyon taraması ve hematoloji konsültasyonu', 'Karbamazepin + klozapin kombinasyonundan aditif kemik iliği riski nedeniyle kaçının'],
    nextClinicalStepsEn: ['If ANC <1,000/µL (general) or <500/µL: hold/stop clozapine, draw daily CBC, screen for fever/infection, consult hematology', 'Avoid combining carbamazepine with clozapine due to additive agranulocytosis risk'],
    clinicalPearlsTr: [
      'Klozapin alan bir hastada grip benzeri belirtiler veya boğaz ağrısı gelişirse randevu günü beklenmeden aynı gün ANC bakılmalıdır.'
    ],
    clinicalPearlsEn: [
      'Any fever, sore throat, or flu-like illness on clozapine demands a same-day ANC check regardless of scheduled monitoring date.'
    ],
    connections: [
      buildLabAtlasLink('wbc', 'lokosit-wbc', 'white-blood-cell-count', 'Lökosit (WBC)', 'WBC'),
      buildLabAtlasLink('clozapine', 'klozapin-duzeyi', 'clozapine-level', 'Klozapin TDM', 'Clozapine TDM'),
      buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin', 'Prescribing Assistant: Clozapine')
    ],
    references: [
      'FDA Drug Safety Communication: Clozapine REMS Modification / Elimination Update (2025).',
      'Nielsen J, et al. Worldwide differences in regulations of clozapine use. CNS Drugs. 2016.'
    ]
  }),

  // 6. Platelets
  buildEntry({
    id: 'platelets',
    sampleSpecimenTr: 'EDTA’lı tam kan',
    sampleSpecimenEn: 'EDTA whole blood',
    unitsAndConversionTr: '×10⁹/L veya ×10³/µL | 150 ×10⁹/L = 150.000/mm³',
    unitsAndConversionEn: '×10⁹/L or ×10³/µL | 150 ×10⁹/L = 150,000/mm³',
    referenceIntervalsTr: 'Yetişkin: ~150–400 ×10⁹/L.',
    referenceIntervalsEn: 'Adult: ~150–400 ×10⁹/L.',
    diagnosticThresholdsTr: 'Trombositopeni <150 ×10⁹/L; Trombositoz >450 ×10⁹/L.',
    diagnosticThresholdsEn: 'Thrombocytopenia <150 ×10⁹/L; Thrombocytosis >450 ×10⁹/L.',
    therapeuticTargetsTr: 'Valproat veya karbamazepin altında klinik kanama olmadan güvenli aralık (genellikle >100 ×10⁹/L yakından izlenir; <50–75 ×10⁹/L doz azaltma/kesme gerektirir).',
    therapeuticTargetsEn: 'Maintain safe platelet counts during valproate/carbamazepine therapy; drops <100 ×10⁹/L warrant closer monitoring and <50–75 ×10⁹/L dose reduction or discontinuation.',
    criticalValuesTr: '<20–50 ×10⁹/L (spontan kanama / intrakraniyal kanama riski) veya >1.000 ×10⁹/L.',
    criticalValuesEn: '<20–50 ×10⁹/L (spontaneous hemorrhage risk) or >1,000 ×10⁹/L.',
    highCausesTr: ['Reaktif trombositoz (demir eksikliği, inflamasyon, enfeksiyon)', 'Esansiyel trombositemi / myeloproliferatif hastalıklar'],
    highCausesEn: ['Reactive thrombocytosis (iron deficiency, inflammation, infection)', 'Myeloproliferative neoplasms'],
    lowCausesTr: ['Valproat (doza bağımlı yaygın yan etki, özellikle >100 µg/mL düzeylerde)', 'Karbamazepin, alkol toksisitesi, karaciğer sirozu / hipersplenizm', 'İmmün trombositopeni (ITP), EDTA psödotrombositopenisi'],
    lowCausesEn: ['Valproate (dose-dependent thrombocytopenia, particularly >100 µg/mL)', 'Carbamazepine, alcohol marrow toxicity, cirrhosis/hypersplenism', 'ITP or EDTA-dependent pseudothrombocytopenia'],
    psychiatricManifestationsTr: 'Kronik alkolizm veya ileri sirozda portal hipertansiyonun en erken laboratuvar bulgularından biridir; ayrıca FIB-4 ve APRI skorlarına doğrudan girer.',
    psychiatricManifestationsEn: 'Early indicator of cirrhosis/portal hypertension in alcohol use disorder and essential input for FIB-4 and APRI scores.',
    psychopharmacologyImpactTr: 'Valproat kullanan yaşlı veya yüksek düzeyli hastalarda trombositopeni sıktır; ayrıca SSRI ile birlikte kullanıldığında cerrahi/kanama riski artar.',
    psychopharmacologyImpactEn: 'Valproate causes dose-related thrombocytopenia; combined SSRI therapy further impairs platelet aggregation.',
    preanalyticalFactorsTr: ['EDTA’lı tüpte trombosit kümeleşmesi (psödotrombositopeni) — sitratlı tüp ve periferik yayma ile ekarte edilmelidir'],
    preanalyticalFactorsEn: ['EDTA-induced platelet clumping (pseudothrombocytopenia)—confirm via citrate tube and peripheral blood smear'],
    monitoringFrequencyTr: 'Valproat/karbamazepin başlangıcında, doz artışlarında ve 3–6 ayda bir; ekimoz/epistaksiste hemen.',
    monitoringFrequencyEn: 'Baseline, after dose escalations, every 3–6 months on valproate/carbamazepine, or immediately if bruising/bleeding occurs.',
    nextClinicalStepsTr: ['Beklenmedik düşük trombositte periferik yayma + sitratlı tüp ile psödotrombositopeniyi dışlayın', 'Valproat düzeyi kontrol edin ve FIB-4/APRI hesaplayın'],
    nextClinicalStepsEn: ['Rule out pseudothrombocytopenia with smear/citrate tube', 'Check valproate serum level and calculate FIB-4/APRI'],
    clinicalPearlsTr: [
      'Valproat kaynaklı hafif trombositopeni (100–149 ×10⁹/L) sıklıkla doz azaltımına yanıt verir; ancak <100 ×10⁹/L veya kanama varsa rejim değişikliği gerekir.'
    ],
    clinicalPearlsEn: [
      'Mild valproate-induced thrombocytopenia (100–149 ×10⁹/L) often responds to dose reduction, but levels <100 ×10⁹/L or bleeding warrant discontinuation.'
    ],
    connections: [
      buildMedCalcLink('fib-4', 'fib-4-indeksi', 'fib-4-index', 'FIB-4 İndeksi', 'FIB-4 Index'),
      buildMedCalcLink('apri', 'apri-skoru', 'apri-score', 'APRI Skoru', 'APRI Score'),
      buildLabAtlasLink('valproate', 'valproat-duzeyi', 'valproate-level', 'Valproat TDM', 'Valproate TDM')
    ],
    references: [
      'Nasreddine W, Beydoun A. Valproate-induced thrombocytopenia: a prospective monotherapy study. Epilepsia. 2008.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 7. Ferritin
  buildEntry({
    id: 'ferritin',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'ng/mL = µg/L (sayısal olarak 1:1 eşittir)',
    unitsAndConversionEn: 'ng/mL = µg/L (numerically identical 1:1)',
    referenceIntervalsTr: 'Erkek: ~30–300 ng/mL; Kadın: ~15–200 ng/mL (laboratuvar referansları anemi dışlaması için düşüktür).',
    referenceIntervalsEn: 'Male: ~30–300 ng/mL; Female: ~15–200 ng/mL (lower cutoff varies across labs).',
    diagnosticThresholdsTr: 'Mutlak demir eksikliği: <30 ng/mL (inflamasyon yokken; inflamasyonda <100 ng/mL + TSAT <%20).',
    diagnosticThresholdsEn: 'Absolute iron deficiency: <30 ng/mL (or <100 ng/mL with TSAT <20% when inflammation is present).',
    therapeuticTargetsTr: 'Huzursuz bacak sendromu (HBS) ve akatizi yönetiminde genellikle ferritin ≥75–100 ng/mL hedeflenir (IRLSSG kılavuzu).',
    therapeuticTargetsEn: 'In Restless Legs Syndrome (RLS) and antipsychotic akathisia evaluation, target ferritin is ≥75–100 ng/mL (IRLSSG).',
    criticalValuesTr: '>1.000–3.000 ng/mL (hemokromatoz, ağır karaciğer hasarı, HLH/MAS veya ciddi inflamasyon).',
    criticalValuesEn: '>1,000–3,000 ng/mL (iron overload, severe hepatitis, or hyperinflammatory states/HLH).',
    highCausesTr: ['Akut/kronik inflamasyon, enfeksiyon, malignite (akut faz reaktanı)', 'Alkol kullanım bozukluğu, MASLD/karaciğer hasarı', 'Herediter hemokromatoz'],
    highCausesEn: ['Acute/chronic inflammation or infection (acute-phase reactant)', 'Alcohol use disorder, MASLD/hepatitis', 'Hereditary hemochromatosis'],
    lowCausesTr: ['Demir eksikliği (yetersiz alım, menoraji, GİS kanaması)', 'Bariatrik cerrahi / çölyak hastalığı'],
    lowCausesEn: ['Iron deficiency (dietary, menorrhagia, GI blood loss)', 'Malabsorption / celiac disease / post-bariatric surgery'],
    psychiatricManifestationsTr: 'Anemi gelişmeden önce bile düşük ferritin yorgunluk, dikkat güçlüğü, huzursuz bacak sendromu, uykusuzluk ve depresif yakınmaları tetikleyebilir.',
    psychiatricManifestationsEn: 'Low ferritin even without anemia causes fatigue, cognitive fog, restless legs syndrome, insomnia, and mood impairment.',
    psychopharmacologyImpactTr: 'Düşük demir depoları antipsikotik ilişkili akatizi ve SSRI/SNRI kaynaklı HBS alevlenmelerini belirginleştirir; demir replasmanı dopaminerjik/serotonerjik yan etki yükünü azaltabilir.',
    psychopharmacologyImpactEn: 'Low brain iron worsens antipsychotic-induced akathisia and SSRI/mirtazapine-aggravated RLS; repletion improves response.',
    preanalyticalFactorsTr: ['CRP yükseldiğinde ferritin yalancı olarak normal/yüksek görünür — mutlaka CRP ve TSAT ile birlikte değerlendirin'],
    preanalyticalFactorsEn: ['CRP elevation masks iron deficiency by falsely raising ferritin—interpret alongside CRP and TSAT'],
    monitoringFrequencyTr: 'Yorgunluk, HBS, akatizi, pica, vejetaryen diyet ve tekrarlayan düşük Hb durumlarında bazal; replasman sonrası 8–12. haftada.',
    monitoringFrequencyEn: 'Baseline in fatigue, RLS, akathisia, or pica; recheck 8–12 weeks after iron supplementation.',
    nextClinicalStepsTr: ['Ferritin <75 ng/mL ve HBS/akatizi varsa kontrendikasyon yoksa oral/IV demir replasmanı değerlendirin', 'Ferritin yüksekse CRP, TSAT ve AST/ALT kontrol edin'],
    nextClinicalStepsEn: ['If <75 ng/mL with RLS/akathisia, evaluate iron supplementation', 'If elevated, check CRP, TSAT, and liver enzymes'],
    clinicalPearlsTr: [
      'Normal hemoglobin ve normal MCV, düşük ferritin kaynaklı nöropsikiyatrik semptomları veya HBS’yi dışlamaz.'
    ],
    clinicalPearlsEn: [
      'A normal hemoglobin does not rule out clinically significant non-anemic iron deficiency driving RLS or akathisia.'
    ],
    connections: [
      buildLabAtlasLink('transferrin-saturation', 'transferrin-saturasyonu', 'transferrin-saturation', 'TSAT', 'TSAT'),
      buildLabAtlasLink('crp', 'crp', 'crp', 'CRP', 'CRP'),
      buildMedPsychLink('restless-legs-syndrome', 'huzursuz-bacak-sendromu', 'restless-legs-syndrome', 'Huzursuz Bacak Sendromu', 'Restless Legs Syndrome')
    ],
    references: [
      'Allen RP, et al. Evidence-based and consensus clinical practice guidelines for the iron treatment of restless legs syndrome/Willis-Ekbom disease. Sleep Med. 2018.'
    ]
  }),

  // 8. Serum Iron
  buildEntry({
    id: 'serum-iron',
    sampleSpecimenTr: 'Sabah açlık serumu (hemolizsiz)',
    sampleSpecimenEn: 'Morning fasting serum (hemolysis-free)',
    unitsAndConversionTr: 'µg/dL veya µmol/L | µg/dL × 0,1791 = µmol/L',
    unitsAndConversionEn: 'µg/dL or µmol/L | µg/dL × 0.1791 = µmol/L',
    referenceIntervalsTr: 'Yetişkin: ~60–170 µg/dL (10,7–30,4 µmol/L).',
    referenceIntervalsEn: 'Adult: ~60–170 µg/dL (10.7–30.4 µmol/L).',
    diagnosticThresholdsTr: 'Tek başına tanı koymaz; TSAT ve ferritin ile birlikte yorumlanır.',
    diagnosticThresholdsEn: 'Never interpreted in isolation; evaluate together with TIBC/TSAT and ferritin.',
    therapeuticTargetsTr: 'Referans aralığı içinde denge (oral demir alımından sonraki birkaç saat içinde geçici sıçrama yapabilir).',
    therapeuticTargetsEn: 'Within reference range (avoid testing immediately after an oral iron tablet).',
    criticalValuesTr: 'Akut demir intoksikasyonunda >300–500 µg/dL (4–6. saat pik; acil toksikoloji / deferoksamin değerlendirmesi).',
    criticalValuesEn: 'Acute iron overdose >300–500 µg/dL (4–6 h post-ingestion; medical emergency).',
    highCausesTr: ['Oral demir takviyesi alımı', 'Hemokromatoz, akut karaciğer nekrozu, hemoliz'],
    highCausesEn: ['Recent oral iron ingestion', 'Hemochromatosis, acute hepatic necrosis, hemolysis'],
    lowCausesTr: ['Demir eksikliği', 'Kronik hastalık / inflamasyon anemisi'],
    lowCausesEn: ['Iron deficiency', 'Anemia of chronic disease / acute inflammation'],
    psychiatricManifestationsTr: 'Demir eksikliği bağlamında halsizlik, apati, HBS ve bilişsel yavaşlamaya eşlik eder.',
    psychiatricManifestationsEn: 'Contextual marker for iron deficiency in fatigue, RLS, and cognitive slowing.',
    psychopharmacologyImpactTr: 'Demir preparatları levotiroksin, bazı kinolonlar ve tetrasiklinlerin emilimini azaltır; en az 2–4 saat arayla alınmalıdır.',
    psychopharmacologyImpactEn: 'Oral iron chelates levothyroxine and certain drugs; separate administration by ≥2–4 hours.',
    preanalyticalFactorsTr: ['Belirgin diurnal ritim (öğleden sonra %30’a kadar düşer) — sabah açlık örneği alınmalıdır', 'Hemoliz yalancı yükseltir'],
    preanalyticalFactorsEn: ['Strong diurnal variation (drops up to 30% in afternoon)—draw fasting in the morning', 'Hemolysis falsely elevates iron'],
    monitoringFrequencyTr: 'Anemi/demir panelinin parçası olarak.',
    monitoringFrequencyEn: 'Ordered within full iron panel.',
    nextClinicalStepsTr: ['TDBK/transferrin ile TSAT hesaplayın ve ferritin + CRP ile yorumlayın'],
    nextClinicalStepsEn: ['Compute TSAT alongside ferritin and CRP'],
    clinicalPearlsTr: [
      'Normal serum demiri, son öğünde alınan demir takviyesi nedeniyle ciddi demir eksikliğini gizleyebilir; bu yüzden ferritin ve sabah açlık TSAT esastır.'
    ],
    clinicalPearlsEn: [
      'A single normal serum iron after breakfast or supplements does not rule out true iron depletion.'
    ],
    connections: [
      buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'Ferritin', 'Ferritin'),
      buildLabAtlasLink('transferrin-saturation', 'transferrin-saturasyonu', 'transferrin-saturation', 'TSAT', 'TSAT')
    ],
    references: [
      'Camaschella C. Iron-deficiency anemia. N Engl J Med. 2015;372(19):1832-1843.'
    ]
  }),

  // 9. Transferrin Saturation
  buildEntry({
    id: 'transferrin-saturation',
    sampleSpecimenTr: 'Sabah açlık serumu (Serum Demir + TDBK/Transferrin)',
    sampleSpecimenEn: 'Morning fasting serum (Serum Iron + TIBC/Transferrin)',
    unitsAndConversionTr: '% = (Serum Demir [µg/dL] ÷ TDBK [µg/dL]) × 100',
    unitsAndConversionEn: '% = (Serum Iron [µg/dL] ÷ TIBC [µg/dL]) × 100',
    referenceIntervalsTr: 'Yetişkin: ~%20–45 (erkekte üst sınır ~%45–50).',
    referenceIntervalsEn: 'Adult: ~20–45% (upper threshold ~45–50% in males).',
    diagnosticThresholdsTr: 'Demir eksikliği: <%16–20 (inflamasyonda ferritin 30–100 iken TSAT <%20 fonksiyonel eksikliği gösterir); Aşırı demir yükü şüphesi: >%45.',
    diagnosticThresholdsEn: 'Iron deficiency: <16–20% (TSAT <20% with ferritin <100 indicates deficiency during inflammation); Iron overload screen: >45%.',
    therapeuticTargetsTr: 'HBS ve kronik inflamasyonda demir replasmanı değerlendirilirken ferritin ≥75–100 ve TSAT ≥%20 hedeflenir (TSAT >%45 ise demirden kaçınılır).',
    therapeuticTargetsEn: 'In RLS/inflammation workups, aim for TSAT ≥20% and ferritin ≥75–100; avoid iron supplementation if TSAT >45%.',
    criticalValuesTr: '>%80 (akut demir toksisitesi veya ileri hemokromatoz).',
    criticalValuesEn: '>80% (acute iron poisoning or severe overload).',
    highCausesTr: ['Hemokromatoz, tekrarlayan transfüzyon, akut hepatit', 'Oral demir alımı sonrası'],
    highCausesEn: ['Hemochromatosis, transfusions, acute liver injury', 'Recent oral iron intake'],
    lowCausesTr: ['Mutlak demir eksikliği (yüksek TDBK ile)', 'İnflamasyon/kronik hastalık anemisi (düşük/normal TDBK ile)'],
    lowCausesEn: ['Absolute iron deficiency (with elevated TIBC)', 'Anemia of inflammation (with low/normal TIBC)'],
    psychiatricManifestationsTr: 'Kronik inflamatuar veya karaciğer hastalığı olan depresyon/HBS hastalarında ferritin yalancı normalken TSAT <%20 demir açlığını yakalar.',
    psychiatricManifestationsEn: 'Identifies iron-restricted erythropoiesis and RLS vulnerability even when inflammation elevates ferritin.',
    psychopharmacologyImpactTr: 'HBS/akatizi tedavisinde oral/IV demir başlanmadan önce TSAT >%45 olmadığının doğrulanması demir yüklenmesini önler.',
    psychopharmacologyImpactEn: 'Confirm TSAT is not >45% before recommending iron supplementation for RLS or akathisia.',
    preanalyticalFactorsTr: ['Oral demir takviyeleri testten 24–48 saat önce kesilmelidir; sabah açlık örneği gerekir'],
    preanalyticalFactorsEn: ['Hold iron supplements 24–48 h prior and draw fasting in the morning'],
    monitoringFrequencyTr: 'İnflamatuar komorbidite, hemokromatoz şüphesi veya IV demir öncesi.',
    monitoringFrequencyEn: 'Prior to IV iron, in chronic inflammation, or when ferritin appears discordant.',
    nextClinicalStepsTr: ['TSAT <%20 + ferritin <100 ng/mL: Demir eksikliği tedavisi ve kaynak araştırması', 'TSAT >%45: Demir takviyesini durdurun ve HFE/hemokromatoz açısından değerlendirin'],
    nextClinicalStepsEn: ['If TSAT <20% and ferritin <100 ng/mL: treat deficiency and find source', 'If TSAT >45%: stop iron and evaluate for hemochromatosis'],
    clinicalPearlsTr: [
      'TSAT, ferritin inflamasyon nedeniyle yükseldiğinde bile (örn. obezite, alkol, kronik hastalık) gerçek demir kullanılabilirliğini ayırt etmede vazgeçilmezdir.'
    ],
    clinicalPearlsEn: [
      'TSAT clarifies true iron availability whenever obesity, alcohol, or systemic inflammation artificially elevates ferritin.'
    ],
    connections: [
      buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'Ferritin', 'Ferritin'),
      buildLabAtlasLink('serum-iron', 'serum-demir', 'serum-iron', 'Serum Demir', 'Serum Iron')
    ],
    references: [
      'Allen RP, et al. Sleep Med. 2018 (IRLSSG Iron Guidelines).',
      'Cappellini MD, et al. Iron deficiency across chronic inflammatory conditions. Am J Hematol. 2017.'
    ]
  }),

  // 10. Vitamin B12
  buildEntry({
    id: 'vitamin-b12',
    sampleSpecimenTr: 'Serum veya plazma',
    sampleSpecimenEn: 'Serum or plasma',
    unitsAndConversionTr: 'pg/mL = ng/L | pg/mL × 0,738 = pmol/L',
    unitsAndConversionEn: 'pg/mL = ng/L | pg/mL × 0.738 = pmol/L',
    referenceIntervalsTr: 'Laboratuvar aralığı sıklıkla ~200–900 pg/mL (148–664 pmol/L).',
    referenceIntervalsEn: 'Typical lab range ~200–900 pg/mL (148–664 pmol/L).',
    diagnosticThresholdsTr: 'Açık eksiklik <200 pg/mL (<148 pmol/L); Sınırda (gri bölge) 200–300 pg/mL (148–221 pmol/L): metilmalonik asit (MMA) veya holotranskobalamin ile doğrulanmalıdır.',
    diagnosticThresholdsEn: 'Deficiency <200 pg/mL (<148 pmol/L); Borderline (200–300 pg/mL / 148–221 pmol/L): confirm with methylmalonic acid (MMA) or holotranscobalamin.',
    therapeuticTargetsTr: 'Yeterli doku düzeyi (nöropsikiyatrik semptomlarda sıklıkla >350–400 pg/mL üzerinde sürdürme hedeflenir) ve MMA normalizasyonu.',
    therapeuticTargetsEn: 'Sustained repletion (often >350–400 pg/mL in neuropsychiatric presentations) with normalization of MMA/homocysteine.',
    criticalValuesTr: '<100 pg/mL (subakut kombine dejenerasyon ve geri dönüşsüz nöropati riski açısından acil parenteral/yüksek doz replasman).',
    criticalValuesEn: '<100 pg/mL (urgent parenteral/high-dose replacement to prevent irreversible myeloneuropathy).',
    highCausesTr: ['Yakın dönem B12 enjeksiyonu/yüksek doz takviye', 'Karaciğer hastalığı, myeloproliferatif hastalıklar, böbrek yetmezliği'],
    highCausesEn: ['Recent B12 supplementation/injections', 'Liver disease, myeloproliferative disorders, renal failure'],
    lowCausesTr: ['Pernisiyöz anemi / atrofik gastrit', 'Metformin veya uzun süreli PPI/H2 blokeri kullanımı', 'Vegan/vejetaryen diyet, bariatrik cerrahi, azot protoksit (N₂O) maruziyeti'],
    lowCausesEn: ['Pernicious anemia / atrophic gastritis', 'Long-term metformin or PPI/H2-blocker therapy', 'Vegan diet, bariatric surgery, nitrous oxide misuse'],
    psychiatricManifestationsTr: 'Depresyon, apati, kognitif yıkım/demans benzeri tablo, psikoz, mani, irritabilite ve parestezi/ataksi anemi yokken bile ortaya çıkabilir.',
    psychiatricManifestationsEn: 'Depression, cognitive decline, psychosis, mania, irritability, and peripheral neuropathy/ataxia can precede anemia.',
    psychopharmacologyImpactTr: 'Metformin (antipsikotik kilo artışı için sık reçete edilir) ve PPI kullanan hastalarda B12 tükenmesi sık gelişir; N₂O kötüye kullanımı akut fonksiyonel B12 inaktivasyonu yapar.',
    psychopharmacologyImpactEn: 'Metformin (commonly co-prescribed for antipsychotic weight gain) and PPIs deplete B12; nitrous oxide misuse causes acute functional B12 inactivation.',
    preanalyticalFactorsTr: ['Yüksek doz biyotin takviyeleri bazı immünassaylerde interferans yapabilir', 'Folat verilmesi megaloblastik anemiyi maskeleyip B12 nöropatisini ilerletebilir'],
    preanalyticalFactorsEn: ['High-dose biotin can interfere with immunoassays; never supplement folate alone without ruling out B12 deficiency'],
    monitoringFrequencyTr: 'Yeni depresyon, psikoz, kognitif bozukluk, yaşlılık ve uzun süreli metformin/PPI kullanımında bazal ve yıllık.',
    monitoringFrequencyEn: 'Baseline in new mood, psychotic, or cognitive workups and annually during long-term metformin or PPI therapy.',
    nextClinicalStepsTr: ['200–300 pg/mL gri bölgede MMA/homosistein isteyin', 'Nörolojik bulgu veya emilim bozukluğunda IM siyanokobalamin/hidroksokobalamin başlatın; izole yüksek doz folat vermeyin'],
    nextClinicalStepsEn: ['Order MMA/homocysteine if 200–300 pg/mL', 'Initiate parenteral or high-dose B12 if symptomatic or malabsorptive; always check B12 before giving folate'],
    clinicalPearlsTr: [
      'Nöropsikiyatrik B12 eksikliği olgularının yaklaşık üçte birinde anemi veya makrositoz yoktur.'
    ],
    clinicalPearlsEn: [
      'Neuropsychiatric manifestations of B12 deficiency frequently occur with a completely normal hemoglobin and MCV.'
    ],
    connections: [
      buildLabAtlasLink('folate', 'folat', 'folate', 'Folat', 'Folate'),
      buildLabAtlasLink('mcv', 'mcv', 'mcv', 'MCV', 'MCV'),
      buildMedPsychLink('vitamin-b12-deficiency', 'b12-eksikligi', 'vitamin-b12-deficiency', 'B12 Eksikliği & Psikiyatri', 'Vitamin B12 Deficiency & Psychiatry')
    ],
    references: [
      'Stabler SP. Vitamin B12 deficiency. N Engl J Med. 2013;368(2):149-160.',
      'NICE Guideline NG239: Vitamin B12 deficiency in over 16s: diagnosis and management (2024).'
    ]
  }),

  // 11. Folate
  buildEntry({
    id: 'folate',
    sampleSpecimenTr: 'Açlık serumu (hemolizsiz)',
    sampleSpecimenEn: 'Fasting serum (strictly hemolysis-free)',
    unitsAndConversionTr: 'ng/mL = µg/L | ng/mL × 2,266 = nmol/L',
    unitsAndConversionEn: 'ng/mL = µg/L | ng/mL × 2.266 = nmol/L',
    referenceIntervalsTr: 'Yetişkin: ~4,0–20,0 ng/mL (9–45 nmol/L).',
    referenceIntervalsEn: 'Adult: ~4.0–20.0 ng/mL (9–45 nmol/L).',
    diagnosticThresholdsTr: 'Serum folat <3,0 ng/mL (<6,8 nmol/L) eksikliği destekler; 3,0–4,0 ng/mL sınırda (homosistein veya eritrosit folatı ek bilgi verir).',
    diagnosticThresholdsEn: 'Serum folate <3.0 ng/mL (<6.8 nmol/L) indicates deficiency; 3.0–4.0 ng/mL borderline.',
    therapeuticTargetsTr: 'Doğurganlık çağındaki kadınlarda (özellikle antiepileptik/mood stabilizer kullananlarda) nöral tüp defekti korunması için gebelik öncesi/erken gebelik folik asit desteği sağlanır.',
    therapeuticTargetsEn: 'Replete deficiency and ensure adequate preconception folic acid supplementation in women of childbearing potential.',
    criticalValuesTr: '<1,5–2,0 ng/mL (megaloblastik pansitopeni riski).',
    criticalValuesEn: '<1.5–2.0 ng/mL (risk of megaloblastic cytopenia).',
    highCausesTr: ['Yakın dönem yemek veya vitamin takviyesi alımı', 'Hemoliz (eritrosit içi folat salınımı)', 'B12 eksikliğinde "folat tuzağı" ile serum folat normal/yüksek görünebilir'],
    highCausesEn: ['Non-fasting sampling or vitamin supplements', 'Specimen hemolysis', 'Vitamin B12 deficiency ("methylfolate trap")'],
    lowCausesTr: ['Alkol kullanım bozukluğu ve yetersiz beslenme (en hızlı düşen vitaminlerden biridir)', 'Karbamazepin, fenitoin, valproat, metotreksat, trimetoprim', 'Çölyak hastalığı / malabsorpsiyon'],
    lowCausesEn: ['Alcohol use disorder and malnutrition (depletes within weeks)', 'Carbamazepine, phenytoin, valproate, methotrexate', 'Malabsorption / celiac disease'],
    psychiatricManifestationsTr: 'Depresyon, apati, bilişsel gerileme ve antidepresanlara yetersiz yanıtla ilişkilendirilmiştir (özellikle alkolizm ve yeme bozukluklarında).',
    psychiatricManifestationsEn: 'Associated with depressive symptoms, apathy, cognitive slowing, and blunted antidepressant response.',
    psychopharmacologyImpactTr: 'Antikonvülzan duygudurum dengeleyiciler (valproat, karbamazepin) folat düzeyini düşürebilir; lityum ve SSRI’larda L-metilfolat/folik asit eksikliği varsa düzeltilmelidir. Lamotrijin ile yüksek doz folat etkileşimi klinik literatürde tartışmalıdır.',
    psychopharmacologyImpactEn: 'Anticonvulsant mood stabilizers lower folate; correct proven folate deficiency after excluding B12 deficiency first.',
    preanalyticalFactorsTr: ['Tek bir folattan zengin öğün serum folatını saatler içinde yükseltir — açlık örneği gerekir', 'Minimal hemoliz bile sonucu yalancı yükseltir'],
    preanalyticalFactorsEn: ['A single meal transiently elevates serum folate—draw fasting', 'Even slight hemolysis falsely elevates serum folate'],
    monitoringFrequencyTr: 'Yeni depresyon, alkol kullanım bozukluğu, makrositoz ve gebelik planlayan antiepileptik hastalarında.',
    monitoringFrequencyEn: 'During depression/macrocytosis workup, alcohol use disorder care, and preconception counseling.',
    nextClinicalStepsTr: ['Folat başlamadan önce MUTLAKA B12 düzeyinin yeterli olduğunu doğrulayın', 'Alkol kullanım bozukluğunda tiamin (B1) ve multivitamin ile birlikte değerlendirin'],
    nextClinicalStepsEn: ['Always confirm adequate B12 before starting folate supplementation', 'Address alcohol nutrition alongside thiamine'],
    clinicalPearlsTr: [
      'Serum folat son birkaç günün alımını yansıtırken, B12 olmadan yüksek doz folat verilmesi hematolojik tabloyu düzeltip nörolojik hasarı gizleyebilir.'
    ],
    clinicalPearlsEn: [
      'Serum folate reflects recent intake over days; unopposed folate masks megaloblastic anemia while allowing B12-related spinal cord degeneration to progress.'
    ],
    connections: [
      buildLabAtlasLink('vitamin-b12', 'b12-vitamini', 'vitamin-b12', 'Vitamin B12', 'Vitamin B12'),
      buildLabAtlasLink('mcv', 'mcv', 'mcv', 'MCV', 'MCV'),
      buildMedPsychLink('folate-deficiency', 'folat-eksikligi', 'folate-deficiency', 'Folat Eksikliği & Psikiyatri', 'Folate Deficiency & Psychiatry')
    ],
    references: [
      'Devalia V, Hamilton MS, Molloy AM. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol. 2014.'
    ]
  }),

  // 12. TSH
  buildEntry({
    id: 'tsh',
    sampleSpecimenTr: 'Serum (sabah tercihan aynı saatte; biyotin kesilerek)',
    sampleSpecimenEn: 'Serum (consistent morning draw preferred; hold high-dose biotin)',
    unitsAndConversionTr: 'mIU/L = µIU/mL (sayısal olarak 1:1 eşittir)',
    unitsAndConversionEn: 'mIU/L = µIU/mL (numerically identical 1:1)',
    referenceIntervalsTr: 'Genel yetişkin: ~0,4–4,0 / 4,5 mIU/L (yaşa ve gebelik trimesterine göre değişir).',
    referenceIntervalsEn: 'General adult: ~0.4–4.0 / 4.5 mIU/L (varies by age and pregnancy trimester).',
    diagnosticThresholdsTr: 'TSH >4,5 mIU/L (+ düşük sT4 = açık primer hipotiroidi; normal sT4 = subklinik hipotiroidi). TSH <0,4 mIU/L (+ yüksek sT4/sT3 = açık hipertiroidi).',
    diagnosticThresholdsEn: 'TSH >4.5 mIU/L (+ low fT4 = overt hypothyroidism; normal fT4 = subclinical). TSH <0.4 mIU/L (+ high fT4/fT3 = overt hyperthyroidism).',
    therapeuticTargetsTr: 'Levotiroksin altında genellikle 0,5–2,5 mIU/L veya laboratuvar alt yarısı hedeflenir (yaşlı/kardiyak hastalarda daha ılımlı hedefler).',
    therapeuticTargetsEn: 'Typical levothyroxine target ~0.5–2.5 mIU/L in non-elderly adults (more conservative targets in older/cardiac patients).',
    criticalValuesTr: '<0,01 mIU/L (tiroid fırtınası eşlik ediyorsa acil) veya >50–100 mIU/L (miksödem koması riski açısından değerlendirme).',
    criticalValuesEn: '<0.01 mIU/L (if symptomatic/thyroid storm) or >50–100 mIU/L (assess for severe hypothyroidism / myxedema).',
    highCausesTr: ['Primer hipotiroidi (Hashimoto tiroiditi)', 'Lityum tedavisi (hipotiroidi/guatr, özellikle kadınlarda ve TPO+ bireylerde)', 'İyileşme fazı tiroid dışı hastalık sendromu'],
    highCausesEn: ['Primary hypothyroidism (Hashimoto thyroiditis)', 'Lithium therapy (up to 15–20% risk of clinical/subclinical hypothyroidism)', 'Recovery phase of non-thyroidal illness'],
    lowCausesTr: ['Hipertiroidi (Graves, toksik nodül)', 'Aşırı levotiroksin dozu (bazen kilo verme/duygudurum amaçlı aşırı kullanım)', 'Santral hipotiroidi veya ketiapin ile nadir baskılanma (sT4 ile birlikte bakılmalıdır)'],
    lowCausesEn: ['Hyperthyroidism (Graves disease, toxic nodular goiter)', 'Overtreatment with levothyroxine', 'Central hypothyroidism / pituitary disease (TSH may be low or inappropriately normal with low fT4)'],
    psychiatricManifestationsTr: 'Hipotiroidi depresyon, psikomotor yavaşlama, bilişsel sis ve nadiren psikozu; hipertiroidi ise panik, anksiyete, uykusuzluk, ajitasyon ve maniyi taklit eder.',
    psychiatricManifestationsEn: 'Hypothyroidism mimics depression, apathy, and dementia; hyperthyroidism mimics panic disorder, GAD, mania, and agitated delirium.',
    psychopharmacologyImpactTr: 'Lityum tiroid hormon sentez ve salınımını inhibe eder — bazal ve 6 aylık TSH izlemi zorunludur (lityumu kesmeden levotiroksin eklenebilir). Ketiapin TSH’yi değiştirmeden sT4’ü hafif düşürebilir.',
    psychopharmacologyImpactEn: 'Lithium inhibits thyroid hormone release; monitor TSH at baseline and every 6 months (treat lithium-induced hypothyroidism with levothyroxine without stopping lithium unless needed).',
    preanalyticalFactorsTr: ['Yüksek doz biyotin (>5 mg/gün) TSH’yi yalancı düşük, sT4’ü yalancı yüksek gösterebilir', 'Akut psikiyatrik yatış stresi geçici hafif TSH/sT4 dalgalanması yapabilir ("ötiroid hasta" paterni)'],
    preanalyticalFactorsEn: ['High-dose biotin supplements interfere with streptavidin-biotin assays', 'Acute psychiatric admission stress can cause transient euthyroid sick fluctuations'],
    monitoringFrequencyTr: 'Yeni duygudurum/anksiyete/psikoz değerlendirmesinde bazal; lityumda her 6 ayda bir; karbamazepin/ketiapinde başlangıç ve klinik gereklilikte.',
    monitoringFrequencyEn: 'Baseline in mood, anxiety, or psychosis presentations; every 6 months on lithium.',
    nextClinicalStepsTr: ['Anormal TSH saptandığında mutlaka Serbest T4 (gerekirse Serbest T3 ve anti-TPO) isteyin', 'Santral hipotiroidi şüphesinde salt TSH ile yetinmeyin'],
    nextClinicalStepsEn: ['If TSH is abnormal, obtain Free T4 (and fT3/TPO antibodies as indicated)', 'Order fT4 whenever pituitary/central pathology or quetiapine effect is suspected'],
    clinicalPearlsTr: [
      'Lityum kaynaklı hipotiroidi geliştiğinde genellikle lityumu kesmek gerekmez; levotiroksin eklenerek lityuma devam edilir ve hızlı döngülü bipolar seyir önlenir.'
    ],
    clinicalPearlsEn: [
      'Lithium-induced hypothyroidism is generally managed by adding levothyroxine while continuing lithium, avoiding mood destabilization.'
    ],
    connections: [
      buildLabAtlasLink('free-t4', 'serbest-t4', 'free-t4', 'Serbest T4', 'Free T4'),
      buildLabAtlasLink('lithium', 'lityum-duzeyi', 'lithium-level', 'Lityum TDM', 'Lithium TDM'),
      buildMedPsychLink('hypothyroidism', 'hipotiroidi', 'hypothyroidism', 'Hipotiroidi & Psikiyatri', 'Hypothyroidism & Psychiatry'),
      buildMedPsychLink('hyperthyroidism', 'hipertiroidi', 'hyperthyroidism', 'Hipertiroidi & Psikiyatri', 'Hyperthyroidism & Psychiatry')
    ],
    references: [
      'Garber JR, et al. Clinical Practice Guidelines for Hypothyroidism in Adults (ATA/AACE). Endocr Pract. 2012.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 13. Free T4
  buildEntry({
    id: 'free-t4',
    sampleSpecimenTr: 'Serum',
    sampleSpecimenEn: 'Serum',
    unitsAndConversionTr: 'ng/dL veya pmol/L | ng/dL × 12,87 = pmol/L',
    unitsAndConversionEn: 'ng/dL or pmol/L | ng/dL × 12.87 = pmol/L',
    referenceIntervalsTr: 'Tipik yetişkin: ~0,8–1,8 ng/dL (10,3–23,2 pmol/L, kite göre değişir).',
    referenceIntervalsEn: 'Typical adult: ~0.8–1.8 ng/dL (10.3–23.2 pmol/L, assay-specific).',
    diagnosticThresholdsTr: 'Düşük sT4 + yüksek TSH = açık primer hipotiroidi; düşük sT4 + düşük/uygunsuz normal TSH = santral hipotiroidi; yüksek sT4 + baskılı TSH = açık hipertiroidi.',
    diagnosticThresholdsEn: 'Low fT4 + high TSH = overt primary hypothyroidism; low fT4 + low/normal TSH = central hypothyroidism; high fT4 + suppressed TSH = overt hyperthyroidism.',
    therapeuticTargetsTr: 'Referans aralığının orta–üst yarısında ötiroidi.',
    therapeuticTargetsEn: 'Euthyroid maintenance within assay reference bounds.',
    criticalValuesTr: '<0,4 ng/dL (ağır hipotiroidi) veya >4,0 ng/dL (belirgin tirotoksikoz).',
    criticalValuesEn: '<0.4 ng/dL (severe hypothyroidism) or >4.0 ng/dL (marked thyrotoxicosis).',
    highCausesTr: ['Hipertiroidi (Graves, tiroidit)', 'Aşırı levotiroksin alımı', 'Biyotin interferansı veya heparin kullanımı'],
    highCausesEn: ['Hyperthyroidism / thyroiditis', 'Levothyroxine over-replacement', 'Biotin assay interference or heparin'],
    lowCausesTr: ['Primer hipotiroidi', 'Santral (hipofizer/hipotalamik) hipotiroidi', 'Karbamazepin, okskarbazepin, fenitoin veya ketiapin (bağlanma/metabolizma değişimi — çoğunlukla ötiroid)'],
    lowCausesEn: ['Primary hypothyroidism', 'Central hypothyroidism', 'Carbamazepine, phenytoin, or quetiapine (frequently biochemically low without true clinical hypothyroidism)'],
    psychiatricManifestationsTr: 'Açık hipotiroidide psikoz ("miksödem deliliği") ve ağır depresyon; hipertiroidide mani/anksiyete ortaya çıkar.',
    psychiatricManifestationsEn: 'Clarifies overt thyroid disease in refractory depression, psychosis, anxiety, or mania.',
    psychopharmacologyImpactTr: 'Karbamazepin ve fenitoin T4 glukuronidasyonunu indükleyerek sT4’ü düşürebilir ama TSH genellikle normal kalır; ketiapin de benzer şekilde asemptomatik sT4 düşüşü yapabilir.',
    psychopharmacologyImpactEn: 'Carbamazepine and quetiapine can lower measured fT4 while keeping TSH normal; assess clinically before diagnosing hypothyroidism.',
    preanalyticalFactorsTr: ['Yüksek doz biyotin interferansı', 'Levotiroksin tabletinin sabah kan alımından hemen önce içilmesi sT4’ü geçici yükseltebilir'],
    preanalyticalFactorsEn: ['Draw before morning levothyroxine dose; avoid biotin interference'],
    monitoringFrequencyTr: 'Anormal TSH saptandığında veya santral hipotiroidi şüphesinde.',
    monitoringFrequencyEn: 'Ordered with abnormal TSH or suspected pituitary dysfunction.',
    nextClinicalStepsTr: ['TSH baskılı ve sT4 normalse T3 toksikozunu ekarte etmek için Serbest T3 isteyin'],
    nextClinicalStepsEn: ['If TSH is suppressed with normal fT4, measure Free T3'],
    clinicalPearlsTr: [
      'Ketiapin veya karbamazepin alan bir hastada TSH normalken izole hafif düşük sT4 saptanırsa hemen tiroid replasmanı başlamadan önce semptomlar ve TSH seyri değerlendirilmelidir.'
    ],
    clinicalPearlsEn: [
      'Isolated borderline-low fT4 with normal TSH on quetiapine or carbamazepine often reflects altered assay/clearance rather than true hypothyroidism.'
    ],
    connections: [
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'TSH', 'TSH'),
      buildLabAtlasLink('free-t3', 'serbest-t3', 'free-t3', 'Serbest T3', 'Free T3'),
      buildMedPsychLink('hypothyroidism', 'hipotiroidi', 'hypothyroidism', 'Hipotiroidi', 'Hypothyroidism')
    ],
    references: [
      'Ross DS, et al. 2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism.'
    ]
  }),

  // 14. Free T3
  buildEntry({
    id: 'free-t3',
    sampleSpecimenTr: 'Serum',
    sampleSpecimenEn: 'Serum',
    unitsAndConversionTr: 'pg/mL veya pmol/L | pg/mL × 1,536 = pmol/L',
    unitsAndConversionEn: 'pg/mL or pmol/L | pg/mL × 1.536 = pmol/L',
    referenceIntervalsTr: 'Tipik yetişkin: ~2,3–4,2 pg/mL (3,5–6,5 pmol/L).',
    referenceIntervalsEn: 'Typical adult: ~2.3–4.2 pg/mL (3.5–6.5 pmol/L).',
    diagnosticThresholdsTr: 'TSH baskılı + sT4 normal + sT3 yüksek = T3 tirotoksikozu; ağır açlık/hastalıkta izole düşük sT3 = tiroid dışı hastalık (düşük T3) sendromu.',
    diagnosticThresholdsEn: 'Suppressed TSH + normal fT4 + elevated fT3 = T3 thyrotoxicosis; low fT3 in starvation/severe illness = non-thyroidal illness syndrome.',
    therapeuticTargetsTr: 'Tiroid hormon replasmanı rutin takibinde birincil hedef değildir (TSH/sT4 esastır).',
    therapeuticTargetsEn: 'Not the primary monitoring parameter for routine levothyroxine titration.',
    criticalValuesTr: '>10 pg/mL (ağır tirotoksikoz).',
    criticalValuesEn: '>10 pg/mL (severe thyrotoxicosis).',
    highCausesTr: ['Graves hastalığı veya toksik nodül (T3 toksikozu)', 'Eksojen liyotironin (T3) kullanımı'],
    highCausesEn: ['Graves disease or toxic adenoma (T3 thyrotoxicosis)', 'Exogenous liothyronine (T3) use'],
    lowCausesTr: ['Anoreksiya nervoza ve ağır malnütrisyon (adaptif düşük T3 sendromu)', 'Ağır sistemik hastalık / sepsis', 'İleri hipotiroidi'],
    lowCausesEn: ['Anorexia nervosa and severe malnutrition (adaptive low-T3 syndrome)', 'Severe systemic illness', 'Overt hypothyroidism'],
    psychiatricManifestationsTr: 'Anoreksiya nervozada tipik olarak TSH normal/düşük-normal ve sT3 belirgin düşük bulunur — bu hipotiroidi değildir ve kilo alımıyla düzelir.',
    psychiatricManifestationsEn: 'Anorexia nervosa characteristically suppresses fT3 with normal TSH; this adaptive state resolves with refeeding and does not warrant thyroid hormone.',
    psychopharmacologyImpactTr: 'T3 (liyotironin) zaman zaman dirençli depresyonda güçlendirme ajanı olarak kullanıldığında hipertiroidi/aritmi izlemi gerektirir.',
    psychopharmacologyImpactEn: 'When liothyronine (T3) is used off-label for refractory depression augmentation, monitor TSH/fT3 and cardiac rhythm.',
    preanalyticalFactorsTr: ['Diurnal ve açlık duyarlılığı; biyotin interferansı'],
    preanalyticalFactorsEn: ['Sensitive to severe caloric restriction and biotin assay interference'],
    monitoringFrequencyTr: 'Yalnızca baskılı TSH + normal sT4 durumlarında veya T3 güçlendirme tedavisi altında.',
    monitoringFrequencyEn: 'Ordered when TSH is suppressed with normal fT4, or during T3 augmentation.',
    nextClinicalStepsTr: ['Anoreksiya nervozada izole düşük sT3’ü tiroid ilacıyla tedavi etmeyin; beslenme rehabilitasyonuna odaklanın', 'T3 toksikozunda endokrinoloji konsültasyonu'],
    nextClinicalStepsEn: ['Avoid treating adaptive low-T3 in anorexia nervosa with thyroxine; prioritize nutritional rehabilitation'],
    clinicalPearlsTr: [
      'Hipotiroidi taraması için ilk basamakta Free T3 istenmez; TSH + gerektiğinde Free T4 standart yaklaşımdır.'
    ],
    clinicalPearlsEn: [
      'Never use Free T3 as a first-line screen for hypothyroidism; TSH (plus fT4) is the diagnostic standard.'
    ],
    connections: [
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'TSH', 'TSH'),
      buildLabAtlasLink('free-t4', 'serbest-t4', 'free-t4', 'Serbest T4', 'Free T4')
    ],
    references: [
      'Jonklaas J, et al. Guidelines for the Treatment of Hypothyroidism (ATA Task Force). Thyroid. 2014.'
    ]
  }),

  // 15. Prolactin
  buildEntry({
    id: 'prolactin',
    sampleSpecimenTr: 'Serum (uyanmadan ≥2 saat sonra, stres/egzersiz/meme uyarısından kaçınarak)',
    sampleSpecimenEn: 'Serum (≥2 h after waking, resting, avoiding stress/breast stimulation)',
    unitsAndConversionTr: 'ng/mL = µg/L | ng/mL × 21,2 = mIU/L (yaklaşık dönüştürme kite göre değişir)',
    unitsAndConversionEn: 'ng/mL = µg/L | ng/mL × 21.2 = mIU/L (kit-dependent)',
    referenceIntervalsTr: 'Erkek: ~2–18 ng/mL; Gebe olmayan kadın: ~2–29 ng/mL.',
    referenceIntervalsEn: 'Male: ~2–18 ng/mL; Non-pregnant female: ~2–29 ng/mL.',
    diagnosticThresholdsTr: 'Antipsikotik hiperprolaktinemisi genellikle 25–150 ng/mL; >200–250 ng/mL değerler ilaca bağlı olsa bile hipofiz prolaktinomasını dışlamak için kraniyal/hipofiz MR gerektirir.',
    diagnosticThresholdsEn: 'Antipsychotic hyperprolactinemia typically 25–150 ng/mL; levels >200–250 ng/mL strongly mandate pituitary MRI to exclude prolactinoma.',
    therapeuticTargetsTr: 'Semptomatik hiperprolaktinemi (amenore, galaktore, jinekomasti, cinsel disfonksiyon) yoksa veya tedavi değişikliğiyle normoprolaktinemiye dönüş.',
    therapeuticTargetsEn: 'Normalization or asymptomatic status without hypogonadism, amenorrhea, galactorrhea, or osteopenia.',
    criticalValuesTr: '>200 ng/mL (makroadenom/prolaktinoma şüphesi açısından nörogörüntüleme ve endokrinoloji konsültasyonu).',
    criticalValuesEn: '>200 ng/mL (urgent endocrinology/pituitary MRI evaluation).',
    highCausesTr: ['Risperidon, paliperidon, amisülpirid, haloperidol, sülpirid ve bazı TSA’lar', 'Prolaktinoma / hipofiz sapı basısı', 'Hipotiroidi (TRH artışı), KBY, gebelik, göğüs duvarı travması, stres/venipunktur'],
    highCausesEn: ['Risperidone, paliperidone, amisulpride, haloperidol, sulpiride, metoclopramide', 'Prolactinoma or stalk effect', 'Primary hypothyroidism, CKD, pregnancy, stress/exercise'],
    lowCausesTr: ['Dopamin agonistleri (aripiprazol, brekspiprazol, kariprazin kısmi agonizmi ile düşebilir; kabergolin/bromokriptin)', 'Hipopitüitarizm'],
    lowCausesEn: ['Dopamine agonists or partial agonists (aripiprazole, cabergoline)', 'Hypopituitarism'],
    psychiatricManifestationsTr: 'Uzun süreli hiperprolaktinemi hipogonadizm üzerinden libido kaybı, erektil disfonksiyon, infertilite, kemik mineral yoğunluğu kaybı ve sekonder depresif belirtilere yol açar.',
    psychiatricManifestationsEn: 'Chronic hyperprolactinemia suppresses GnRH/sex steroids, causing sexual dysfunction, amenorrhea, infertility, osteopenia, and mood worsening.',
    psychopharmacologyImpactTr: 'Aripiprazol, ketiapin, olanzapin ve klozapin prolaktini az etkiler (aripiprazol düşük dozda eklenerek risperidon/paliperidon hiperprolaktinemisini düşürebilir).',
    psychopharmacologyImpactEn: 'Aripiprazole, quetiapine, olanzapine, and clozapine are prolactin-sparing; switching or cautious low-dose adjunctive aripiprazole reduces symptomatic elevation.',
    preanalyticalFactorsTr: ['Uyku, yoğun egzersiz, meme muayenesi ve iğne stresi prolaktini yükseltir', 'Asemptomatik orta yükseklikte makroprolaktinemi (PEG çökeltme) akılda tutulmalıdır'],
    preanalyticalFactorsEn: ['Avoid stress, exercise, and recent meals/sleep; check macroprolactin if markedly elevated without symptoms'],
    monitoringFrequencyTr: 'Risperidon/paliperidon/amisülpirid başlangıcında bazal (veya semptom sorgulaması); amenore, galaktore, jinekomasti veya cinsel yan etkide hemen.',
    monitoringFrequencyEn: 'Baseline for high-risk D2 blockers and promptly if amenorrhea, galactorrhea, gynecomastia, or sexual dysfunction emerges.',
    nextClinicalStepsTr: ['Önce gebelik, TSH ve ilacı doğrulayın', 'Prolaktin >150–200 ng/mL veya görme alanı defisiti/baş ağrısı varsa hipofiz MR ve endokrinoloji konsültasyonu isteyin'],
    nextClinicalStepsEn: ['Exclude pregnancy and hypothyroidism first', 'Obtain pituitary MRI if prolactin >200 ng/mL, visual symptoms/headache occur, or drug causality is uncertain'],
    clinicalPearlsTr: [
      'Aripiprazol veya paliperidon değişikliği yapmadan önce yüksek prolaktinin semptomatik hipogonadizme (düşük testosteron/estradiol) yol açıp açmadığı değerlendirilmelidir.'
    ],
    clinicalPearlsEn: [
      'Always correlate prolactin elevation with clinical symptoms and gonadal hormones (estradiol/testosterone) before altering stable antipsychotic therapy.'
    ],
    connections: [
      buildMedPsychLink('hyperprolactinemia', 'hiperprolaktinemi', 'hyperprolactinemia', 'Hiperprolaktinemi & Psikiyatri', 'Hyperprolactinemia & Psychiatry'),
      buildLabAtlasLink('testosterone', 'testosteron', 'testosterone', 'Testosteron', 'Testosterone'),
      buildPrescribingLink('risperidone', 'Reçeteleme Asistanı: Risperidon', 'Prescribing Assistant: Risperidone')
    ],
    references: [
      'Melmed S, et al. Diagnosis and treatment of hyperprolactinemia: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(2):273-288.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 16. Cortisol
  buildEntry({
    id: 'cortisol',
    sampleSpecimenTr: 'Sabah 08:00 serumu (tarama) | gece tükürük veya 24 saatlik idrar (Cushing taraması)',
    sampleSpecimenEn: 'Morning 08:00 serum (adrenal insufficiency) | late-night salivary or 24h urine (Cushing)',
    unitsAndConversionTr: 'µg/dL veya nmol/L | µg/dL × 27,59 = nmol/L',
    unitsAndConversionEn: 'µg/dL or nmol/L | µg/dL × 27.59 = nmol/L',
    referenceIntervalsTr: 'Sabah 08:00 serumu: ~5–23 µg/dL (138–635 nmol/L); akşam 16:00–20:00 daha düşüktür.',
    referenceIntervalsEn: 'Morning 08:00 serum: ~5–23 µg/dL (138–635 nmol/L); falls by late afternoon/evening.',
    diagnosticThresholdsTr: 'Sabah <3 µg/dL adrenal yetmezliği kuvvetle düşündürür (>15–18 µg/dL genellikle ekarte eder); Cushing şüphesinde tek sabah serumu tanısal değildir (1 mg deksametazon supresyon / 24s idrar / gece tükürük gerekir).',
    diagnosticThresholdsEn: 'Morning <3 µg/dL strongly suggests adrenal insufficiency (>15–18 µg/dL generally excludes it); Cushing screening requires 1 mg ODST, late-night salivary cortisol, or 24h UFC.',
    therapeuticTargetsTr: 'Hidrokortizon replasmanı olan hastalarda serum düzeyi ile doz ayarlanmaz (klinik semptomlar esastır).',
    therapeuticTargetsEn: 'Clinical status—not random cortisol levels—guides hydrocortisone replacement.',
    criticalValuesTr: '<2–3 µg/dL (hipotansiyon/hiponatremi eşliğinde adrenal kriz riski).',
    criticalValuesEn: '<2–3 µg/dL with hypotension/hyponatremia (adrenal crisis risk).',
    highCausesTr: ['Cushing sendromu / hastalığı', 'Ağır melankolik depresyon (psödo-Cushing), alkol yoksunluğu, akut stres', 'Oral östrojen (CBG artışına bağlı total kortizol yükselir)'],
    highCausesEn: ['Cushing syndrome / pituitary ACTH tumor', 'Severe melancholic depression or alcohol withdrawal (pseudo-Cushing)', 'Oral estrogens (elevate CBG and total cortisol)'],
    lowCausesTr: ['Primer adrenal yetmezlik (Addison hastalığı)', 'Uzun süreli eksojen steroid kesilmesi (sekonder adrenal yetmezlik)', 'Opioid ilişkili HPA baskılanması'],
    lowCausesEn: ['Primary adrenal insufficiency (Addison disease)', 'Exogenous corticosteroid withdrawal', 'Chronic opioid-induced HPA suppression'],
    psychiatricManifestationsTr: 'Cushing sendromu dirençli depresyon, mani ve psikozla; Addison hastalığı ise depresif apati, anoreksi, ortostatik sersemlik ve deliryumla başvurabilir.',
    psychiatricManifestationsEn: 'Cushing presents with depression, irritability, mania, or psychosis; adrenal insufficiency mimics severe anergic depression and apathy.',
    psychopharmacologyImpactTr: 'CYP3A4 indükleyiciler (karbamazepin, St. John’s wort) steroid replasman ihtiyacını artırabilir; sistemik kortikosteroidler akut mani/psikoz tetikleyebilir.',
    psychopharmacologyImpactEn: 'CYP3A4 inducers (carbamazepine) accelerate cortisol/steroid metabolism; exogenous steroids frequently precipitate mood elevation or psychosis.',
    preanalyticalFactorsTr: ['Mutlaka saat 08:00–09:00 arası alınmalı', 'Oral östrojenler total kortizolü yalancı yükseltir'],
    preanalyticalFactorsEn: ['Strict 08:00–09:00 draw timing for baseline screening; oral estrogens raise total cortisol via CBG'],
    monitoringFrequencyTr: 'Rutin psikiyatri taramasında önerilmez; klinik Cushing veya Addison bulgularında endokrinoloji algoritmasıyla.',
    monitoringFrequencyEn: 'Not a routine screen; order selectively when clinical stigmata of Cushing or adrenal insufficiency appear.',
    nextClinicalStepsTr: ['Sabah <15 µg/dL + şüpheli bulgu varsa ACTH ve cosyntropin (Synacthen) stimülasyon testi', 'Cushing şüphesinde 1 mg gece deksametazon supresyon + gece tükürük kortizolü'],
    nextClinicalStepsEn: ['If indeterminate low morning cortisol, check ACTH and cosyntropin stimulation', 'For suspected Cushing, obtain 1 mg overnight dexamethasone suppression and late-night salivary cortisol'],
    clinicalPearlsTr: [
      'Tek başına rastgele alınan serum kortizolü stres ve melankolik depresyondan etkilendiği için Cushing tanısı koymada kullanılmaz.'
    ],
    clinicalPearlsEn: [
      'A random daytime serum cortisol cannot diagnose Cushing syndrome and is frequently elevated by acute distress or severe depression.'
    ],
    connections: [
      buildMedPsychLink('cushing-syndrome', 'cushing-sendromu', 'cushing-syndrome', 'Cushing Sendromu & Psikiyatri', 'Cushing Syndrome & Psychiatry'),
      buildMedPsychLink('adrenal-insufficiency', 'adrenal-yetmezlik', 'adrenal-insufficiency', 'Adrenal Yetmezlik & Psikiyatri', 'Adrenal Insufficiency & Psychiatry')
    ],
    references: [
      'Bornstein SR, et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016.',
      'Nieman LK, et al. The Diagnosis of Cushing’s Syndrome: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2008.'
    ]
  }),

  // 17. 25-OH Vitamin D
  buildEntry({
    id: 'vitamin-d',
    sampleSpecimenTr: 'Serum veya plazma',
    sampleSpecimenEn: 'Serum or plasma',
    unitsAndConversionTr: 'ng/mL veya nmol/L | ng/mL × 2,496 = nmol/L',
    unitsAndConversionEn: 'ng/mL or nmol/L | ng/mL × 2.496 = nmol/L',
    referenceIntervalsTr: 'Kemik sağlığı için genel yeterlilik: ≥20–30 ng/mL (50–75 nmol/L; kurum kılavuzuna göre).',
    referenceIntervalsEn: 'Sufficiency for skeletal health: ≥20–30 ng/mL (50–75 nmol/L, guideline-dependent).',
    diagnosticThresholdsTr: 'Eksiklik <12–20 ng/mL (<30–50 nmol/L); Yetersizlik 20–29 ng/mL (Endocrine Society önceki klinik tanımı); Toksisite riski >100–150 ng/mL.',
    diagnosticThresholdsEn: 'Deficiency <12–20 ng/mL (<30–50 nmol/L); Toxicity risk >100–150 ng/mL.',
    therapeuticTargetsTr: 'Osteopeni/antiepileptik maruziyetinde 30–50 ng/mL aralığında güvenli idame.',
    therapeuticTargetsEn: 'Maintain ~30–50 ng/mL in patients on enzyme-inducing anticonvulsants or at osteopenia risk.',
    criticalValuesTr: '>150 ng/mL (hiperkalsemi ve nefrokalsinoz riski).',
    criticalValuesEn: '>150 ng/mL (hypercalcemia and nephrocalcinosis risk).',
    highCausesTr: ['Aşırı doz kolekalsiferol/ergokalsiferol takviyesi'],
    highCausesEn: ['Excessive vitamin D supplementation'],
    lowCausesTr: ['Yetersiz güneş maruziyeti (ağır depresyon, yatan hastalar, şizofreni)', 'Karbamazepin, okskarbazepin, fenitoin, fenobarbital (CYP24A1/katabolizma indüksiyonu)', 'Obezite, malabsorpsiyon, KBY'],
    lowCausesEn: ['Limited sunlight exposure (severe depression, inpatient care)', 'Enzyme-inducing anticonvulsants (carbamazepine, phenytoin)', 'Obesity, malabsorption, CKD'],
    psychiatricManifestationsTr: 'Eksiklik depresyonla sık birliktelik gösterir (gözlemsel korelasyon güçlüdür, ancak tek başına nedensel monoterapi kanıtı sınırlıdır; kemik/kas ağrısı ve halsizlik iyileşmeyi bozabilir).',
    psychiatricManifestationsEn: 'Frequently co-occurs with depression and schizophrenia (observational association); contributes to musculoskeletal pain and osteopenia.',
    psychopharmacologyImpactTr: 'Karbamazepin ve fenitoin D vitamini katabolizmasını hızlandırır; hiperprolaktinemi ve yeme bozukluklarıyla birleşince osteoporoz riski katlanır.',
    psychopharmacologyImpactEn: 'Carbamazepine accelerates vitamin D catabolism; combined with hyperprolactinemia or eating disorders, fracture risk increases substantially.',
    preanalyticalFactorsTr: ['1,25-(OH)₂D değil, 25-OH Vitamin D ölçülmelidir'],
    preanalyticalFactorsEn: ['Measure 25(OH)D rather than 1,25(OH)₂D to assess vitamin D stores'],
    monitoringFrequencyTr: 'Uzun süreli karbamazepin/valproat, anoreksiya, kurumsal bakım hastaları ve eksiklik tedavisinin 3. ayında.',
    monitoringFrequencyEn: 'Patients on long-term anticonvulsants, anorexia nervosa, residential care, and 3 months after repletion.',
    nextClinicalStepsTr: ['Eksiklik varsa kolekalsiferol replasmanı ile birlikte kalsiyum alımını ve güneşi değerlendirin; toksisitede kalsiyum kontrol edin'],
    nextClinicalStepsEn: ['Replete confirmed deficiency with cholecalciferol and verify serum calcium if >100 ng/mL'],
    clinicalPearlsTr: [
      'D vitamini takviyesi kanıtlanmış eksiklikte genel tıbbi/kemik sağlığı için değerlidir, ancak majör depresyonda antidepresan/psikoterapinin yerini almaz.'
    ],
    clinicalPearlsEn: [
      'Correcting proven vitamin D deficiency supports musculoskeletal health but does not replace evidence-based depression treatment.'
    ],
    connections: [
      buildLabAtlasLink('calcium', 'kalsiyum', 'calcium', 'Kalsiyum', 'Calcium'),
      buildMedPsychLink('vitamin-d-deficiency', 'd-vitamini-eksikligi', 'vitamin-d-deficiency', 'D Vitamini Eksikliği', 'Vitamin D Deficiency')
    ],
    references: [
      'Demay MB, et al. Vitamin D for the Prevention of Disease: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2024.'
    ]
  }),

  // 18. Testosterone
  buildEntry({
    id: 'testosterone',
    sampleSpecimenTr: 'Sabah açlık serumu (07:00–10:00 arası, iki ayrı ölçüm)',
    sampleSpecimenEn: 'Morning fasting serum (07:00–10:00 AM, confirmed on two occasions)',
    unitsAndConversionTr: 'ng/dL veya nmol/L | ng/dL × 0,0347 = nmol/L',
    unitsAndConversionEn: 'ng/dL or nmol/L | ng/dL × 0.0347 = nmol/L',
    referenceIntervalsTr: 'Yetişkin erkek total testosteron: ~264–916 ng/dL (9,2–31,8 nmol/L); kadınlarda çok daha düşüktür (~15–70 ng/dL).',
    referenceIntervalsEn: 'Adult male total testosterone: ~264–916 ng/dL (9.2–31.8 nmol/L); adult female ~15–70 ng/dL.',
    diagnosticThresholdsTr: 'Erkekte hipogonadizm değerlendirmesi için sabah iki farklı günde <264–300 ng/dL (SHBG anomalisinde serbest testosteron hesaplanır). Kadında >150–200 ng/dL tümör taraması gerektirir.',
    diagnosticThresholdsEn: 'Male hypogonadism requires two morning total testosterone values <264–300 ng/dL (use free T if SHBG is altered). In females, >150–200 ng/dL warrants tumor workup.',
    therapeuticTargetsTr: 'Testosteron tedavisinde erkeklerde orta-normal aralık (~400–700 ng/dL) hedeflenir.',
    therapeuticTargetsEn: 'Mid-normal male reference range (~400–700 ng/dL) on replacement.',
    criticalValuesTr: 'Suprafizyolojik >1.200–1.500 ng/dL (anabolik steroid kötüye kullanımı, mani/agresyon, polistemi ve kardiyovasküler risk).',
    criticalValuesEn: '>1,200–1,500 ng/dL (exogenous androgen misuse—risk of mania, aggression, erythrocytosis).',
    highCausesTr: ['Eksojen testosteron / anabolik androjenik steroidler', 'PKOS (kadında hafif-orta yükseklik)', 'Androjen salgılayan tümörler'],
    highCausesEn: ['Exogenous testosterone / anabolic steroids', 'Polycystic ovary syndrome (mild–moderate in females)', 'Androgen-secreting neoplasms'],
    lowCausesTr: ['Antipsikotik hiperprolaktinemisi (sekonder GnRH baskılanması)', 'Kronik opioid kullanımı (OPIAD)', 'Obezite / insülin direnci (SHBG düşüklüğü total T’yi düşürür), ağır depresyon veya uyku apnesi'],
    lowCausesEn: ['Antipsychotic hyperprolactinemia', 'Chronic opioid therapy', 'Obesity/insulin resistance (low SHBG lowers total T), severe illness, OSA'],
    psychiatricManifestationsTr: 'Erkekte belirgin hipogonadizm düşük enerji, libido kaybı ve distimi ile örtüşebilir; anabolik steroid kötüye kullanımı ve kesilmesi ise mani, psikoz ve ağır kesilme depresyonuna yol açabilir.',
    psychiatricManifestationsEn: 'Male hypogonadism overlaps with fatigue, low libido, and dysthymia; anabolic steroid misuse triggers mania/aggression and severe withdrawal depression.',
    psychopharmacologyImpactTr: 'Prolaktin yükselten antipsikotikler (risperidon/paliperidon/amisülpirid) ve kronik opioidler testosteronu baskılayabilir.',
    psychopharmacologyImpactEn: 'Prolactin-raising antipsychotics and opioids suppress the HPG axis.',
    preanalyticalFactorsTr: ['Öğleden sonra %20–35 düşer — yalnızca sabah 07:00–10:00 örneği geçerlidir', 'Obezite, hipotiroidi ve diyabette SHBG düşük olduğu için Serbest Testosteron bakılmalıdır'],
    preanalyticalFactorsEn: ['Marked morning peak (07:00–10:00 AM only); measure SHBG/free T in obesity or thyroid disease'],
    monitoringFrequencyTr: 'Rutin depresyon taraması değildir; cinsel disfonksiyon + hipogonadizm semptomları, hiperprolaktinemi veya anabolik steroid şüphesinde.',
    monitoringFrequencyEn: 'Ordered for hypogonadism symptoms, chronic opioid/hyperprolactinemia, or suspected androgen misuse.',
    nextClinicalStepsTr: ['Düşük T doğrulanırsa LH, FSH, prolaktin ve SHBG ile primer/sekonder ayrımı yapın', 'Kadında yüksek T + hirsutizmde PKOS için DHEA-S ve pelvik USG'],
    nextClinicalStepsEn: ['If persistently low in males, obtain LH, FSH, prolactin, and SHBG', 'In females with hyperandrogenism, evaluate for PCOS'],
    clinicalPearlsTr: [
      'Obezite veya metabolik sendromu olan antipsikotik hastalarında total testosteron düşük saptansa bile düşük SHBG nedeniyle serbest testosteron normal olabilir.'
    ],
    clinicalPearlsEn: [
      'In patients with antipsychotic-related obesity, low SHBG often lowers total testosterone while calculated free testosterone remains normal.'
    ],
    connections: [
      buildLabAtlasLink('prolactin', 'prolaktin', 'prolactin', 'Prolaktin', 'Prolactin'),
      buildLabAtlasLink('hematocrit', 'hematokrit', 'hematocrit', 'Hematokrit', 'Hematocrit'),
      buildMedPsychLink('pcos', 'pkos', 'pcos', 'PKOS & Psikiyatri', 'PCOS & Psychiatry')
    ],
    references: [
      'Bhasin S, et al. Endocrine Society Testosterone Guideline. J Clin Endocrinol Metab. 2018;103(5):1715-1744.'
    ]
  }),

  // 19. Estradiol
  buildEntry({
    id: 'estradiol',
    sampleSpecimenTr: 'Serum (adet döngüsü günü veya menopoz durumu belirtilerek)',
    sampleSpecimenEn: 'Serum (document menstrual cycle phase or menopausal status)',
    unitsAndConversionTr: 'pg/mL veya pmol/L | pg/mL × 3,671 = pmol/L',
    unitsAndConversionEn: 'pg/mL or pmol/L | pg/mL × 3.671 = pmol/L',
    referenceIntervalsTr: 'Kadın foliküler: ~20–150 pg/mL; ovulasyon piki: ~150–500 pg/mL; luteal: ~30–350 pg/mL; postmenopozal: <20–30 pg/mL; erkek: ~10–40 pg/mL.',
    referenceIntervalsEn: 'Pre-menopausal follicular: ~20–150 pg/mL; mid-cycle peak: ~150–500 pg/mL; postmenopausal: <20–30 pg/mL; male: ~10–40 pg/mL.',
    diagnosticThresholdsTr: 'Genç kadında amenore ile birlikte düşük estradiol (<20–30 pg/mL) hipoöstrojenizm ve hızlanmış kemik kaybı riskini gösterir.',
    diagnosticThresholdsEn: 'Persistently low estradiol (<20–30 pg/mL) with amenorrhea in reproductive-age women signals hypoestrogenism and bone loss risk.',
    therapeuticTargetsTr: 'Hipogonadizm/erken menopoz yönetiminde endokrinoloji/jinekoloji eşliğinde yaşa uygun koruyucu düzey.',
    therapeuticTargetsEn: 'Managed with gynecology/endocrinology when correcting hypoestrogenic bone risk.',
    criticalValuesTr: 'Tek başına acil panik değeri yoktur (yüksek düzey eksojen östrojen/ovaryan kist veya gebelik düşündürür).',
    criticalValuesEn: 'No standalone critical value.',
    highCausesTr: ['Gebelik, eksojen östrojen tedavisi', 'Obezite (periferik aromatizasyon), karaciğer sirozu', 'Hormon salgılayan over/testis tümörleri'],
    highCausesEn: ['Pregnancy, exogenous estrogen therapy', 'Obesity, cirrhosis', 'Estrogen-secreting tumors'],
    lowCausesTr: ['Antipsikotik hiperprolaktinemisi (sekonder hipogonadotropik hipogonadizm)', 'Anoreksiya nervoza / fonksiyonel hipotalamik amenore', 'Menopoz veya primer over yetmezliği'],
    lowCausesEn: ['Antipsychotic hyperprolactinemia', 'Anorexia nervosa / functional hypothalamic amenorrhea', 'Menopause or primary ovarian insufficiency'],
    psychiatricManifestationsTr: 'Perimenopozal östrojen dalgalanmaları, doğum sonrası keskin düşüş ve hiperprolaktinemi kaynaklı hipoöstrojenizm depresif duygudurum, uyku bozukluğu ve vazomotor semptomlarla ilişkilidir.',
    psychiatricManifestationsEn: 'Perimenopausal fluctuations, postpartum drops, and hyperprolactinemic hypoestrogenism correlate with mood instability, sleep disturbance, and bone loss.',
    psychopharmacologyImpactTr: 'Kombine oral kontraseptiflerdeki etinilestradiol CYP1A2’yi inhibe ederek klozapin ve duloksetin düzeyini artırabilir; ayrıca lamotrijin glukuronidasyonunu hızlandırarak lamotrijin düzeyini ~%50’ye kadar düşürebilir.',
    psychopharmacologyImpactEn: 'Ethinylestradiol inhibits CYP1A2 (raising clozapine levels) and induces UGT glucuronidation (lowering lamotrigine levels up to ~50%).',
    preanalyticalFactorsTr: ['Menstrüel döngü evresi bilinmeden yapılan tek ölçüm yanıltıcıdır; perimenopozda FSH ile birlikte dalgalanma sıktır'],
    preanalyticalFactorsEn: ['Interpret strictly by cycle phase; perimenopause exhibits erratic swings even before final menses'],
    monitoringFrequencyTr: 'Antipsikotik ilişkili amenore, yeme bozukluğunda kemik riski veya hipogonadizm değerlendirmesinde.',
    monitoringFrequencyEn: 'Ordered for antipsychotic-related amenorrhea, anorexia nervosa bone evaluation, or hypogonadism workup.',
    nextClinicalStepsTr: ['Amenore + düşük E2 durumunda prolaktin, FSH/LH, β-hCG ve kemik mineral yoğunluğu (DEXA) değerlendirin'],
    nextClinicalStepsEn: ['If amenorrhea with low E2: check β-hCG, prolactin, FSH/LH, and assess bone density risk'],
    clinicalPearlsTr: [
      'Risperidon veya paliperidona bağlı amenoresi olan genç kadınlarda hipoöstrojenizme bağlı sessiz osteoporoz gelişebileceğinden tedavi değişikliği düşünülmelidir.'
    ],
    clinicalPearlsEn: [
      'Young women with antipsychotic-induced hyperprolactinemic amenorrhea are functionally hypoestrogenic and face premature bone loss.'
    ],
    connections: [
      buildLabAtlasLink('prolactin', 'prolaktin', 'prolactin', 'Prolaktin', 'Prolactin'),
      buildPrescribingLink('lamotrigine', 'Reçeteleme Asistanı: Lamotrijin', 'Prescribing Assistant: Lamotrigine')
    ],
    references: [
      'Maki PM, et al. Guidelines for the evaluation and treatment of perimenopausal depression. J Womens Health. 2019.'
    ]
  }),

  // 20. Glucose
  buildEntry({
    id: 'glucose',
    sampleSpecimenTr: 'En az 8 saat açlık plazması (sodyum florür veya hızlı ayrılmış serum)',
    sampleSpecimenEn: '≥8 h fasting plasma (or point-of-care capillary in acute confusion)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL ÷ 18,016 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL ÷ 18.016 = mmol/L',
    referenceIntervalsTr: 'Normal açlık plazma glukozu (APG): <100 mg/dL (<5,6 mmol/L).',
    referenceIntervalsEn: 'Normal fasting plasma glucose (FPG): <100 mg/dL (<5.6 mmol/L).',
    diagnosticThresholdsTr: 'Prediyabet (bozulmuş açlık glukozu): 100–125 mg/dL (5,6–6,9 mmol/L); Diyabet: ≥126 mg/dL (≥7,0 mmol/L, iki ayrı ölçüm veya semptomla) veya rastgele ≥200 mg/dL + semptom (ADA 2024).',
    diagnosticThresholdsEn: 'Prediabetes (IFG): 100–125 mg/dL (5.6–6.9 mmol/L); Diabetes: FPG ≥126 mg/dL (≥7.0 mmol/L) on two tests or random ≥200 mg/dL with classic symptoms (ADA 2024).',
    therapeuticTargetsTr: 'Diyabet yönetiminde açlık/preprandial hedef genellikle 80–130 mg/dL (bireyselleştirilir).',
    therapeuticTargetsEn: 'General non-pregnant glycemic target pre-meal 80–130 mg/dL (individualized).',
    criticalValuesTr: '<54 mg/dL (<3,0 mmol/L — klinik hipoglisemi / acil nöroglykopeni) veya >400–500 mg/dL (DKA / HHS riski).',
    criticalValuesEn: '<54 mg/dL (<3.0 mmol/L — clinically significant hypoglycemia) or >400–500 mg/dL (DKA/HHS evaluation).',
    highCausesTr: ['Tip 2 / Tip 1 diyabet', 'Olanzapin, klozapin, ketiapin ve kortikosteroid ilişkili hiperglisemi/DKA', 'Akut stres, feokromositoma, Cushing sendromu'],
    highCausesEn: ['Type 1 or Type 2 diabetes mellitus', 'Olanzapine, clozapine, quetiapine, and corticosteroid-induced hyperglycemia/DKA', 'Acute stress, Cushing syndrome'],
    lowCausesTr: ['İnsülin/sülfonilüre aşırı dozu', 'Ağır anoreksiya nervoza, alkol hipoglisemisi, sepsis/karaciğer yetmezliği'],
    lowCausesEn: ['Insulin/sulfonylurea excess', 'Severe anorexia nervosa, alcohol-induced hypoglycemia, hepatic failure'],
    psychiatricManifestationsTr: 'Hipoglisemi akut panik atak, terleme, konfüzyon, agresyon ve psikoz benzeri deliryumu taklit edebilir; hiperglisemi/DKA ise letarji, polidipsi ve bilinç bulanıklığı yapar.',
    psychiatricManifestationsEn: 'Hypoglycemia mimics panic attacks, acute agitation, or delirium; severe hyperglycemia causes lethargy, polydipsia, and DKA confusion.',
    psychopharmacologyImpactTr: 'Olanzapin ve klozapin kilo artışından bağımsız akut insülin direnci ve nadiren fulminan DKA yapabilir; SSRI’lar diyabetik hastalarda nadiren hipoglisemi eğilimini artırabilir.',
    psychopharmacologyImpactEn: 'Olanzapine and clozapine carry highest risk of weight-independent dysglycemia and rare acute DKA.',
    preanalyticalFactorsTr: ['Oda sıcaklığında ayrılmamış tam kanda eritrosit glikolizi saatte ~5–7 mg/dL glukoz tüketir (yalancı hipoglisemi)'],
    preanalyticalFactorsEn: ['Delayed serum separation allows ongoing RBC glycolysis (~5–7 mg/dL/hour drop)'],
    monitoringFrequencyTr: 'Antipsikotik başlangıcında bazal, 4–12. haftada ve sonrasında yıllık (yüksek riskli SGA’larda daha sık).',
    monitoringFrequencyEn: 'Baseline, week 4–12 after antipsychotic initiation, and annually thereafter.',
    nextClinicalStepsTr: ['Akut ajitasyon/deliryumda yatak başı kapiller glukoz ile hipoglisemiyi hemen ekarte edin', 'APG ≥100 mg/dL ise HbA1c, lipid profili ve yaşam tarzı/metformin/ilaç değişimi değerlendirin'],
    nextClinicalStepsEn: ['Check point-of-care glucose immediately in acute confusion/agitation', 'If FPG ≥100 mg/dL, obtain HbA1c and lipids and consider metabolic intervention'],
    clinicalPearlsTr: [
      'Klozapin veya olanzapin kullanan bir hastada ani poliüri, polidipsi, bulantı veya taşikardi gelişirse DKA ihtimali acil kan şekeri ve keton ile dışlanmalıdır.'
    ],
    clinicalPearlsEn: [
      'New-onset polydipsia, polyuria, nausea, or unexplained tachycardia on olanzapine or clozapine requires urgent glucose/ketone testing for DKA.'
    ],
    connections: [
      buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'HbA1c', 'HbA1c'),
      buildMedCalcLink('corrected-sodium', 'duzeltilmis-sodyum', 'corrected-sodium-hyperglycemia', 'Düzeltilmiş Sodyum', 'Corrected Sodium'),
      buildMedPsychLink('diabetes-mellitus', 'diyabetes-mellitus', 'diabetes-mellitus', 'Diyabet & Psikiyatri', 'Diabetes & Psychiatry')
    ],
    references: [
      'American Diabetes Association (ADA). Standards of Care in Diabetes—2024. Diabetes Care. 2024;47(Suppl 1).'
    ]
  }),

  // 21. Insulin
  buildEntry({
    id: 'insulin',
    sampleSpecimenTr: 'En az 8–12 saat açlık serumu (hemolizsiz)',
    sampleSpecimenEn: '8–12 h fasting serum (hemolysis-free; insulin-degrading enzyme destroys insulin in hemolyzed samples)',
    unitsAndConversionTr: 'µIU/mL (= mIU/L) veya pmol/L | µIU/mL × 6,945 = pmol/L',
    unitsAndConversionEn: 'µIU/mL (= mIU/L) or pmol/L | µIU/mL × 6.945 = pmol/L',
    referenceIntervalsTr: 'Tipik açlık aralığı: ~2–25 µIU/mL (laboratuvar immünassayine göre değişir).',
    referenceIntervalsEn: 'Typical fasting range: ~2–25 µIU/mL (varies substantially across assay platforms).',
    diagnosticThresholdsTr: 'İzole tanısal eşiği yoktur; açlık glukozu ile HOMA-IR hesabında veya belgelenmiş hipoglisemide (<55 mg/dL) uygunsuz yüksek insülin (≥3 µIU/mL + C-peptit) değerlendirmesinde anlamlıdır.',
    diagnosticThresholdsEn: 'No standalone diagnostic cutoff for insulin resistance; diagnostic mainly during documented hypoglycemia (≥3 µIU/mL when glucose <55 mg/dL) or paired in HOMA-IR.',
    therapeuticTargetsTr: 'Açlık glukozu ve HbA1c normalizasyonu ile hiperinsülineminin azalması.',
    therapeuticTargetsEn: 'Tracked via metabolic syndrome improvement rather than an isolated insulin target.',
    criticalValuesTr: 'Tek başına kritik değer tanımlı değildir; hipoglisemi sırasında yüksek insülin acildir.',
    criticalValuesEn: 'Critical only in the context of concurrent hypoglycemia.',
    highCausesTr: ['İnsülin direnci / metabolik sendrom / PKOS / olanzapin-klozapin', 'Tokluk örneği, eksojen insülin, insülinoma'],
    highCausesEn: ['Insulin resistance, metabolic syndrome, PCOS, olanzapine/clozapine', 'Non-fasting draw, exogenous insulin, insulinoma'],
    lowCausesTr: ['Tip 1 diyabet / ileri beta-hücre yetmezliği', 'Açlık/hipoglisemi (fizyolojik baskılanma)'],
    lowCausesEn: ['Type 1 diabetes / beta-cell failure', 'Physiologic fasting hypoglycemia'],
    psychiatricManifestationsTr: 'Yüksek insülin direnci eşlik eden PKOS, obezite ve bilişsel yorgunlukta metabolik bağlam sağlar.',
    psychiatricManifestationsEn: 'Contextualizes metabolic dysfunction in PCOS, antipsychotic weight gain, and severe insulin resistance.',
    psychopharmacologyImpactTr: 'Eksojen insülin tedavisi altında HOMA-IR/HOMA-B hesaplanmamalıdır.',
    psychopharmacologyImpactEn: 'Do not interpret endogenous insulin or HOMA indices in patients taking exogenous insulin.',
    preanalyticalFactorsTr: ['Hemoliz eritrositlerden insülin yıkıcı enzim salarak sonucu yalancı düşürür'],
    preanalyticalFactorsEn: ['Specimen hemolysis degrades insulin via erythrocytic insulinase, falsely lowering results'],
    monitoringFrequencyTr: 'Rutin psikiyatri taramasında gerekmez; seçilmiş insülin direnci veya açıklanamayan hipoglisemi olgularında.',
    monitoringFrequencyEn: 'Not required for routine metabolic screening (FPG and HbA1c remain primary); selective use only.',
    nextClinicalStepsTr: ['Açlık glukozu ile HOMA-IR hesaplayın; hipoglisemi değerlendirmesinde C-peptit ekleyin'],
    nextClinicalStepsEn: ['Pair with fasting glucose in HOMA-IR; add C-peptide during hypoglycemia workup'],
    clinicalPearlsTr: [
      'Antipsikotik metabolik izlemi için kılavuzlarda zorunlu testler açlık glukozu, HbA1c, lipid profili, bel çevresi/VKİ ve kan basıncıdır; rutin insülin ölçümü şart değildir.'
    ],
    clinicalPearlsEn: [
      'Standard antipsychotic metabolic monitoring prioritizes fasting glucose, HbA1c, lipids, BMI/waist, and BP rather than routine fasting insulin.'
    ],
    connections: [
      buildMedCalcLink('homa-ir', 'homa-ir', 'homa-ir', 'HOMA-IR', 'HOMA-IR'),
      buildMedCalcLink('homa-b', 'homa-b', 'homa-b', 'HOMA-B', 'HOMA-B'),
      buildMedPsychLink('insulin-resistance', 'insulin-direnci', 'insulin-resistance', 'İnsülin Direnci', 'Insulin Resistance')
    ],
    references: [
      'Wallace TM, Levy JC, Matthews DR. Use and abuse of HOMA modeling. Diabetes Care. 2004;27(6):1487-1495.'
    ]
  }),

  // 22. HbA1c
  buildEntry({
    id: 'hba1c',
    sampleSpecimenTr: 'EDTA’lı tam kan (açlık gerektirmez)',
    sampleSpecimenEn: 'EDTA whole blood (non-fasting)',
    unitsAndConversionTr: '% (NGSP) veya mmol/mol (IFCC) | IFCC = 10,93 × NGSP(%) − 23,5 | %6,5 ≈ 48 mmol/mol',
    unitsAndConversionEn: '% (NGSP) or mmol/mol (IFCC) | IFCC = 10.93 × NGSP(%) − 23.5 | 6.5% ≈ 48 mmol/mol',
    referenceIntervalsTr: 'Normal: <%5,7 (<39 mmol/mol).',
    referenceIntervalsEn: 'Normal: <5.7% (<39 mmol/mol).',
    diagnosticThresholdsTr: 'Prediyabet: %5,7–6,4 (39–47 mmol/mol); Diyabet: ≥%6,5 (≥48 mmol/mol, ADA 2024).',
    diagnosticThresholdsEn: 'Prediabetes: 5.7–6.4% (39–47 mmol/mol); Diabetes: ≥6.5% (≥48 mmol/mol) per ADA 2024.',
    therapeuticTargetsTr: 'Çoğu erişkin diyabet hastasında genel hedef <%7,0 (<53 mmol/mol; yaş/kırılganlığa göre bireyselleştirilir).',
    therapeuticTargetsEn: 'Typical adult diabetes glycemic target <7.0% (<53 mmol/mol; individualized).',
    criticalValuesTr: '>%10,0–12,0 (belirgin kronik hiperglisemi; DKA/komplikasyon riski açısından hızlı müdahale).',
    criticalValuesEn: '>10.0–12.0% (severe chronic hyperglycemia requiring prompt glycemic optimization).',
    highCausesTr: ['Diyabet ve prediyabet', 'Antipsikotik ilişkili insülin direnci', 'Demir eksikliği anemisi (yalancı yükseklik yapabilir)'],
    highCausesEn: ['Diabetes / prediabetes', 'Antipsychotic-induced dysglycemia', 'Iron deficiency anemia (falsely elevates A1c)'],
    lowCausesTr: ['Hemolitik anemi, yakın dönem kan transfüzyonu, eritropoetin, ileri KBY, ağır siroz'],
    lowCausesEn: ['Hemolysis, recent blood transfusion, erythropoietin, advanced CKD, cirrhosis'],
    psychiatricManifestationsTr: 'Açlık kanı vermekte zorlanan ağır psikiyatrik hastalarda gizli diyabeti saptamanın en pratik yoludur.',
    psychiatricManifestationsEn: 'Practical non-fasting test to detect occult diabetes in psychiatric care.',
    psychopharmacologyImpactTr: 'Hızlı gelişen olanzapin/klozapin kaynaklı hiperglisemide ilk haftalarda HbA1c henüz normal kalabilir; bu nedenle erken dönem için açlık glukozu da gerekir.',
    psychopharmacologyImpactEn: 'Because HbA1c reflects ~90 days, acute rapid-onset hyperglycemia after starting olanzapine or clozapine can be missed by HbA1c alone—check fasting glucose too.',
    preanalyticalFactorsTr: ['Eritrosit ömrünü değiştiren tüm durumlar (anemi, hemoglobinopati, gebelik, transfüzyon) sonucu bozar'],
    preanalyticalFactorsEn: ['Altered RBC turnover (anemia, hemoglobinopathies, pregnancy, transfusion) invalidates HbA1c'],
    monitoringFrequencyTr: 'SGA başlangıcında bazal, 12. haftada ve sonrasında 6–12 ayda bir; diyabette 3–6 ayda bir.',
    monitoringFrequencyEn: 'Baseline, week 12, and annually on antipsychotics; every 3–6 months if diabetic.',
    nextClinicalStepsTr: ['%5,7–6,4: Yaşam tarzı + metabolik ajan gözden geçirmesi', '≥%6,5: Doğrulama testi ve dahiliye/endokrinoloji ile diyabet yönetimi'],
    nextClinicalStepsEn: ['5.7–6.4%: lifestyle/metabolic mitigation', '≥6.5%: confirm and coordinate diabetes management'],
    clinicalPearlsTr: [
      'Yeni antipsikotik başlanan bir hastada ilk 4–6 haftada poliüri gelişirse HbA1c normal çıkabilir; akut hiperglisemi için mutlaka plazma glukozu ölçün.'
    ],
    clinicalPearlsEn: [
      'In acute antipsychotic-induced hyperglycemia within the first 4–6 weeks, HbA1c lags behind; always measure plasma glucose.'
    ],
    connections: [
      buildMedCalcLink('hba1c-eag', 'hba1c-ortalama-glukoz', 'hba1c-estimated-average-glucose', 'HbA1c → eAG Hesaplayıcı', 'HbA1c → eAG Calculator'),
      buildLabAtlasLink('glucose', 'glukoz', 'glucose', 'Glukoz', 'Glucose')
    ],
    references: [
      'American Diabetes Association. Standards of Care in Diabetes—2024.'
    ]
  }),

  // 23. LDL Cholesterol
  buildEntry({
    id: 'ldl-cholesterol',
    sampleSpecimenTr: 'Serum veya plazma (Friedewald için açlık; direkt LDL/Sampson daha esnek)',
    sampleSpecimenEn: 'Serum or plasma (fasting preferred for calculated LDL)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL ÷ 38,67 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL ÷ 38.67 = mmol/L',
    referenceIntervalsTr: 'Sağlıklı düşük riskli bireylerde ideal genellikle <100–116 mg/dL (<2,6–3,0 mmol/L).',
    referenceIntervalsEn: 'Optimal for low-risk adults typically <100–116 mg/dL (<2.6–3.0 mmol/L).',
    diagnosticThresholdsTr: '≥190 mg/dL (≥4,9 mmol/L) ailesel hiperkolesterolemi taraması gerektirir.',
    diagnosticThresholdsEn: '≥190 mg/dL (≥4.9 mmol/L) triggers familial hypercholesterolemia evaluation.',
    therapeuticTargetsTr: 'ESC/EAS 2019 hedefleri toplam KVH riskine göredir: Düşük risk <116, Orta <100, Yüksek <70, Çok yüksek risk <55 mg/dL.',
    therapeuticTargetsEn: 'ESC/EAS targets depend on cardiovascular risk: <116 (low), <100 (moderate), <70 (high), <55 mg/dL (very high risk).',
    criticalValuesTr: '>300 mg/dL (ciddi dislipidemi; sekonder neden/ailesel form açısından araştırılmalıdır).',
    criticalValuesEn: '>300 mg/dL (severe hypercholesterolemia; evaluate familial/secondary causes).',
    highCausesTr: ['Olanzapin, klozapin, ketiapin ve mirtazapin ilişkili dislipidemi', 'Hipotiroidi, nefrotik sendrom, kolestaz, ailesel hiperkolesterolemi'],
    highCausesEn: ['Antipsychotic-induced dyslipidemia (olanzapine, clozapine, quetiapine)', 'Hypothyroidism, nephrotic syndrome, cholestasis, familial hypercholesterolemia'],
    lowCausesTr: ['Hipertiroidi, malnütrisyon (anoreksiya nervozada bazen paradoksal yükselme görülebilir!), ağır karaciğer hastalığı, statin tedavisi'],
    lowCausesEn: ['Hyperthyroidism, malabsorption, severe liver disease, lipid-lowering therapy'],
    psychiatricManifestationsTr: 'Şizofreni ve bipolar bozuklukta kardiyovasküler mortalitenin başlıca değiştirilebilir risk faktörlerindendir.',
    psychiatricManifestationsEn: 'Major modifiable driver of premature cardiovascular mortality in schizophrenia and bipolar disorder.',
    psychopharmacologyImpactTr: 'Ketiapin/olanzapin alan hastalarda TG ≥400 mg/dL yükseldiğinde Friedewald LDL hesabı geçersiz kalır — Sampson-NIH 2020, direkt LDL veya Non-HDL-K kullanılmalıdır.',
    psychopharmacologyImpactEn: 'When antipsychotics drive TG ≥400 mg/dL, Friedewald LDL is invalid—use Sampson-NIH 2020, direct LDL, or Non-HDL-C.',
    preanalyticalFactorsTr: ['Trigliserid ≥400 mg/dL iken Friedewald formülü kullanılamaz', 'Hipotiroidi tedavi edilmeden statin başlanmamalıdır'],
    preanalyticalFactorsEn: ['Friedewald invalid at TG ≥400 mg/dL; always screen TSH before treating isolated high LDL'],
    monitoringFrequencyTr: 'SGA başlangıcında, 12. haftada ve yıllık.',
    monitoringFrequencyEn: 'Baseline, week 12, and annually on antipsychotics.',
    nextClinicalStepsTr: ['TSH kontrol edin; 10 yıllık KVH riskini (SCORE2/ASCVD) ve statin/ilaç değişimi ihtiyacını değerlendirin'],
    nextClinicalStepsEn: ['Rule out hypothyroidism with TSH and calculate cardiovascular risk to guide lipid therapy or antipsychotic switch'],
    clinicalPearlsTr: [
      'Ağır mental hastalıklarda kardiyovasküler risk skorları yaş nedeniyle riski olduğundan düşük gösterebilir; Non-HDL-K ve erken müdahale önemlidir.'
    ],
    clinicalPearlsEn: [
      'Young patients with severe mental illness carry elevated lifetime cardiovascular risk even when short-term 10-year risk scores appear modest.'
    ],
    connections: [
      buildMedCalcLink('estimated-ldl', 'tahmini-ldl-kolesterol', 'estimated-ldl-cholesterol', 'Tahmini LDL Hesaplayıcı', 'Estimated LDL Calculator'),
      buildMedCalcLink('non-hdl-c', 'non-hdl-kolesterol', 'non-hdl-cholesterol', 'Non-HDL Kolesterol', 'Non-HDL Cholesterol'),
      buildLabAtlasLink('triglycerides', 'trigliseridler', 'triglycerides', 'Trigliseridler', 'Triglycerides')
    ],
    references: [
      'Mach F, et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J. 2020.',
      'Sampson M, et al. JAMA Cardiol. 2020;5(5):540-548.'
    ]
  }),

  // 24. HDL Cholesterol
  buildEntry({
    id: 'hdl-cholesterol',
    sampleSpecimenTr: 'Serum veya plazma (tokluktan az etkilenir)',
    sampleSpecimenEn: 'Serum or plasma (minimal fasting effect)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL ÷ 38,67 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL ÷ 38.67 = mmol/L',
    referenceIntervalsTr: 'Erkek ≥40 mg/dL (≥1,0 mmol/L); Kadın ≥50 mg/dL (≥1,3 mmol/L).',
    referenceIntervalsEn: 'Male ≥40 mg/dL (≥1.0 mmol/L); Female ≥50 mg/dL (≥1.3 mmol/L).',
    diagnosticThresholdsTr: 'Metabolik sendrom kriteri: Erkek <40 mg/dL, Kadın <50 mg/dL.',
    diagnosticThresholdsEn: 'Metabolic syndrome low-HDL criterion: <40 mg/dL in men, <50 mg/dL in women.',
    therapeuticTargetsTr: 'İlaçla HDL yükseltmek KVH olaylarını azaltmamıştır; hedef LDL-K / Non-HDL-K düşürülmesi ve fiziksel aktivitedir.',
    therapeuticTargetsEn: 'Pharmacologic HDL raising is not a target; prioritize lowering Non-HDL-C and LDL-C plus lifestyle interventions.',
    criticalValuesTr: 'Tek başına acil panik değeri yoktur (<10–15 mg/dL nadir genetik defekt/sepsis düşündürür).',
    criticalValuesEn: 'No standalone critical value (<10–15 mg/dL suggests severe sepsis, liver failure, or rare genetic syndrome).',
    highCausesTr: ['Düzenli aerobik egzersiz, orta alkol alımı (tanısal/koruyucu öneri değildir)', 'Östrojen, genetik CETP/HDL yüksekliği'],
    highCausesEn: ['Regular aerobic exercise', 'Estrogens, moderate alcohol intake, genetic variation'],
    lowCausesTr: ['İnsülin direnci, obezite, hipertrigliseridemi, sigara', 'Klozapin, olanzapin, ketiapin, beta-blokerler, anabolik steroidler'],
    lowCausesEn: ['Insulin resistance, hypertriglyceridemia, smoking, sedentary lifestyle', 'Olanzapine, clozapine, quetiapine, anabolic steroids'],
    psychiatricManifestationsTr: 'Ağır psikiyatrik hastalıklarda hareketsizlik, sigara ve SGA’lara bağlı düşük HDL metabolik sendrom bileşenidir.',
    psychiatricManifestationsEn: 'Component of metabolic syndrome clustering with smoking, inactivity, and SGA therapy.',
    psychopharmacologyImpactTr: 'Non-HDL kolesterol hesabında Total Kolesterolden çıkarılarak kullanılır.',
    psychopharmacologyImpactEn: 'Subtracted from Total Cholesterol to yield Non-HDL-C.',
    preanalyticalFactorsTr: ['Akut inflamasyon ve ağır anabolik steroid kullanımı HDL’yi belirgin düşürür'],
    preanalyticalFactorsEn: ['Acute inflammation and anabolic androgen misuse sharply suppress HDL-C'],
    monitoringFrequencyTr: 'Lipid paneli içinde (bazal, 12. hafta, yıllık).',
    monitoringFrequencyEn: 'Within standard lipid panel (baseline, week 12, annually).',
    nextClinicalStepsTr: ['Non-HDL-K hesaplayın; sigara bırakma ve aerobik egzersiz desteği planlayın'],
    nextClinicalStepsEn: ['Calculate Non-HDL-C and reinforce smoking cessation and physical activity'],
    clinicalPearlsTr: [
      'Aşırı yüksek HDL (>90–100 mg/dL) otomatik olarak "kardiyak korunma" anlamına gelmez; alkol kullanım bozukluğu veya disfonksiyonel HDL akılda tutulmalıdır.'
    ],
    clinicalPearlsEn: [
      'Very high HDL (>90–100 mg/dL) does not guarantee cardioprotection and can signal heavy alcohol intake.'
    ],
    connections: [
      buildMedCalcLink('non-hdl-c', 'non-hdl-kolesterol', 'non-hdl-cholesterol', 'Non-HDL Kolesterol', 'Non-HDL Cholesterol'),
      buildLabAtlasLink('triglycerides', 'trigliseridler', 'triglycerides', 'Trigliseridler', 'Triglycerides')
    ],
    references: [
      'Grundy SM, et al. AHA/ACC Guideline on the Management of Blood Cholesterol. Circulation. 2019.'
    ]
  }),

  // 25. Triglycerides
  buildEntry({
    id: 'triglycerides',
    sampleSpecimenTr: '9–12 saat açlık serumu (tarama için tokluk kabul edilebilir; ≥400 mg/dL ise açlık tekrarı)',
    sampleSpecimenEn: '9–12 h fasting serum (repeat fasting if non-fasting TG ≥400 mg/dL)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL ÷ 88,57 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL ÷ 88.57 = mmol/L',
    referenceIntervalsTr: 'Normal açlık TG: <150 mg/dL (<1,7 mmol/L).',
    referenceIntervalsEn: 'Normal fasting TG: <150 mg/dL (<1.7 mmol/L).',
    diagnosticThresholdsTr: 'Metabolik sendrom eşiği: ≥150 mg/dL; Orta-yüksek: 150–499 mg/dL; Ciddi hipertrigliseridemi: ≥500 mg/dL.',
    diagnosticThresholdsEn: 'Metabolic syndrome threshold: ≥150 mg/dL; Severe hypertriglyceridemia: ≥500 mg/dL.',
    therapeuticTargetsTr: 'Genel hedef <150 mg/dL; ≥500 mg/dL’de birincil acil hedef pankreatiti önlemek için <500 mg/dL altına indirmektir.',
    therapeuticTargetsEn: 'Desirable <150 mg/dL; when ≥500 mg/dL, immediate priority is lowering below 500 mg/dL to prevent pancreatitis.',
    criticalValuesTr: '≥885–1.000 mg/dL (≥10 mmol/L — akut pankreatit açısından yüksek acil risk).',
    criticalValuesEn: '≥885–1,000 mg/dL (≥10 mmol/L — high risk of acute pancreatitis).',
    highCausesTr: ['Ketiapin, olanzapin, klozapin, klorpromazin, valproat', 'Kontrolsüz diyabet / insülin direnci, alkol kullanımı, hipotiroidi'],
    highCausesEn: ['Quetiapine, olanzapine, clozapine, chlorpromazine, valproate', 'Uncontrolled diabetes, alcohol intake, hypothyroidism, obesity'],
    lowCausesTr: ['Malnütrisyon, hipertiroidi, malabsorpsiyon'],
    lowCausesEn: ['Malnutrition, hyperthyroidism, malabsorption'],
    psychiatricManifestationsTr: 'Aşırı alkol alımı veya SGA tedavisi altında en hızlı yükselen lipid fraksiyonudur.',
    psychiatricManifestationsEn: 'Fastest-rising lipid fraction during antipsychotic therapy and heavy alcohol intake.',
    psychopharmacologyImpactTr: 'Ketiapin ve olanzapin erken dönemde bile TG’yi keskin artırabilir; TG ≥400 ise Friedewald LDL hesaplanamaz (Sampson-NIH veya direkt LDL gerekir).',
    psychopharmacologyImpactEn: 'Quetiapine and olanzapine markedly elevate triglycerides; switch to lower-risk agent (e.g., aripiprazole, ziprasidone, lurasidone) or add fibrate/omega-3 if ≥500 mg/dL.',
    preanalyticalFactorsTr: ['Tokluk ve bir önceki akşam alkol alımı TG’yi belirgin yükseltir'],
    preanalyticalFactorsEn: ['Postprandial state and recent alcohol sharply elevate triglycerides'],
    monitoringFrequencyTr: 'SGA başlangıcında, 12. haftada (klozapin/olanzapin/ketiapinde 4–8. haftada erken kontrol düşünülebilir) ve yıllık.',
    monitoringFrequencyEn: 'Baseline, week 12 (or earlier on high-risk SGAs), and annually.',
    nextClinicalStepsTr: ['TG ≥500 mg/dL: Alkolü kesin, glukoz/TSH kontrol edin, ilaç değişimi + fibrat/reçeteli omega-3 açısından dahiliye koordinasyonu yapın'],
    nextClinicalStepsEn: ['If TG ≥500 mg/dL: stop alcohol, check glucose/TSH, and coordinate fibrate/prescription omega-3 or antipsychotic switch'],
    clinicalPearlsTr: [
      'Ağır hipertrigliseridemide (>1.000 mg/dL) serum lipemik görünüp sodyumu yalancı düşük (psödohiponatremi — iyon-selektif elektrot dışı yöntemlerde) gösterebilir.'
    ],
    clinicalPearlsEn: [
      'Severe lipemia (TG >1,000 mg/dL) can cause pseudohyponatremia on indirect ISE analyzers.'
    ],
    connections: [
      buildMedCalcLink('estimated-ldl', 'tahmini-ldl-kolesterol', 'estimated-ldl-cholesterol', 'Tahmini LDL (Sampson-NIH)', 'Estimated LDL (Sampson-NIH)'),
      buildLabAtlasLink('ldl-cholesterol', 'ldl-kolesterol', 'ldl-cholesterol', 'LDL Kolesterol', 'LDL Cholesterol')
    ],
    references: [
      'Virani SS, et al. 2021 ACC Expert Consensus Decision Pathway on the Management of ASCVD Risk Reduction in Patients With Persistent Hypertriglyceridemia. J Am Coll Cardiol. 2021.'
    ]
  }),

  // 26. Total Cholesterol
  buildEntry({
    id: 'total-cholesterol',
    sampleSpecimenTr: 'Serum veya plazma (tokluktan görece az etkilenir)',
    sampleSpecimenEn: 'Serum or plasma (non-fasting acceptable for screening)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL ÷ 38,67 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL ÷ 38.67 = mmol/L',
    referenceIntervalsTr: 'Arzu edilen: <200 mg/dL (<5,2 mmol/L).',
    referenceIntervalsEn: 'Desirable: <200 mg/dL (<5.2 mmol/L).',
    diagnosticThresholdsTr: 'Sınırda yüksek: 200–239 mg/dL; Yüksek: ≥240 mg/dL (mutlaka HDL, TG ve LDL/Non-HDL ile alt tiplendirilmelidir).',
    diagnosticThresholdsEn: 'Borderline high: 200–239 mg/dL; High: ≥240 mg/dL (always partition into HDL-C, TG, and Non-HDL-C/LDL-C).',
    therapeuticTargetsTr: 'Tek başına hedef olarak kullanılmaz; Non-HDL-K ve LDL-K hedefleri esastır.',
    therapeuticTargetsEn: 'Secondary to Non-HDL-C and LDL-C goals.',
    criticalValuesTr: '>350–400 mg/dL (ailesel dislipidemi, nefrotik sendrom veya ağır kolestaz).',
    criticalValuesEn: '>350–400 mg/dL (evaluate for familial hypercholesterolemia, nephrotic syndrome, or cholestasis).',
    highCausesTr: ['SGA dislipidemisi, hipotiroidi, nefrotik sendrom, kolestaz, anoreksiya nervoza (paradoksal hiperkolesterolemi!)'],
    highCausesEn: ['SGA dyslipidemia, hypothyroidism, nephrotic syndrome, cholestasis, anorexia nervosa (paradoxical hypercholesterolemia)'],
    lowCausesTr: ['Hipertiroidi, ağır malabsorpsiyon, siroz, ağır sistemik inflamasyon'],
    lowCausesEn: ['Hyperthyroidism, malabsorption, cirrhosis, severe systemic inflammation'],
    psychiatricManifestationsTr: 'Anoreksiya nervozada düşük T3 ve azalmış safra/LDL reseptör klirensine bağlı paradoksal hiperkolesterolemi görülebilir ve diyet yağı kısıtlamasını haklı çıkarmaz.',
    psychiatricManifestationsEn: 'Anorexia nervosa can produce paradoxical hypercholesterolemia from reduced LDL clearance and low T3—do not restrict nutritional fats in treatment.',
    psychopharmacologyImpactTr: 'Non-HDL kolesterol ve SCORE2 KVH riski hesabının zorunlu bileşenidir.',
    psychopharmacologyImpactEn: 'Required input for Non-HDL-C and cardiovascular risk calculators.',
    preanalyticalFactorsTr: ['Uzamış venöz staz hafif yükseltir; gebelikte fizyolojik yükselir'],
    preanalyticalFactorsEn: ['Physiologically rises during pregnancy'],
    monitoringFrequencyTr: 'Lipid paneli içinde.',
    monitoringFrequencyEn: 'Included in standard lipid panel.',
    nextClinicalStepsTr: ['HDL-K çıkarılarak Non-HDL-K hesaplayın; hipotiroidiyi TSH ile dışlayın'],
    nextClinicalStepsEn: ['Compute Non-HDL-C and exclude hypothyroidism'],
    clinicalPearlsTr: [
      'Anoreksiya nervozada saptanan yüksek total kolesterol genellikle kilo restorasyonu ile kendiliğinden geriler ve statin endikasyonu değildir.'
    ],
    clinicalPearlsEn: [
      'Elevated cholesterol in anorexia nervosa resolves with weight restoration and is rarely an indication for statin therapy.'
    ],
    connections: [
      buildMedCalcLink('non-hdl-c', 'non-hdl-kolesterol', 'non-hdl-cholesterol', 'Non-HDL Kolesterol', 'Non-HDL Cholesterol'),
      buildLabAtlasLink('ldl-cholesterol', 'ldl-kolesterol', 'ldl-cholesterol', 'LDL Kolesterol', 'LDL Cholesterol')
    ],
    references: [
      'Mach F, et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J. 2020.'
    ]
  })
];
