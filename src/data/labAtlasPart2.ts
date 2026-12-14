// src/data/labAtlasPart2.ts
// LabAtlas entries 27–50: Renal (4), Electrolytes (7), Hepatic (7), Inflammation (2), TDM (4).

import { LAB_ATLAS_META_ITEMS } from './labAtlasMeta';
import type { LabAtlasEntry } from './labAtlasTypes';
import {
  buildLabAtlasLink,
  buildMedCalcLink,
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

export const LAB_ATLAS_PART2: LabAtlasEntry[] = [
  // 27. Creatinine
  buildEntry({
    id: 'creatinine',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'mg/dL veya µmol/L | mg/dL × 88,4 = µmol/L',
    unitsAndConversionEn: 'mg/dL or µmol/L | mg/dL × 88.4 = µmol/L',
    referenceIntervalsTr: 'Erkek: ~0,7–1,3 mg/dL (62–115 µmol/L); Kadın: ~0,6–1,1 mg/dL (53–97 µmol/L).',
    referenceIntervalsEn: 'Male: ~0.7–1.3 mg/dL (62–115 µmol/L); Female: ~0.6–1.1 mg/dL (53–97 µmol/L).',
    diagnosticThresholdsTr: 'KDIGO ABH (AKI) kriteri: 48 saat içinde ≥0,3 mg/dL artış veya 7 gün içinde bazalin ≥1,5× katına çıkış.',
    diagnosticThresholdsEn: 'KDIGO AKI definition: ≥0.3 mg/dL rise within 48 h or ≥1.5× baseline within 7 days.',
    therapeuticTargetsTr: 'Lityum kullanan hastalarda bazal kreatinine yakın stabil seyir (ilerleyici artış nefrojenik hasar uyarısıdır).',
    therapeuticTargetsEn: 'Stable trend near baseline during chronic lithium therapy.',
    criticalValuesTr: 'Akut >4,0–5,0 mg/dL veya oligüri/hiperkalemi/üremik ensefalopati eşliğinde artış (acil nefroloji).',
    criticalValuesEn: 'Acute >4.0–5.0 mg/dL or rapidly rising Cr with hyperkalemia/oliguria/uremia (urgent nephrology).',
    highCausesTr: ['Akut böbrek hasarı (dehidratasyon, NSAİİ, ACEi/ARB) veya KBH', 'Lityum nefropatisi, rabdomiyoliz (NMS)', 'Yüksek kas kütlesi, kreatin takviyeleri, trimetoprim/simetidin (tübüler sekresyon bloku — gerçek GFR düşmez)'],
    highCausesEn: ['AKI (volume depletion, NSAIDs, ACEi/ARB) or CKD', 'Lithium nephropathy, rhabdomyolysis (NMS)', 'High muscle mass, creatine supplements, trimethoprim (tubular secretion artifact)'],
    lowCausesTr: ['Sarkopeni, yaşlılık, kaşeksi / anoreksiya nervoza (normal görünen Cr ciddi renal yetmezliği gizleyebilir!)'],
    lowCausesEn: ['Sarcopenia, frailty, anorexia nervosa (low muscle mass masks reduced GFR)'],
    psychiatricManifestationsTr: 'Üremik ensefalopati deliryum, miyoklonus, depresyon ve uyku bozukluğuna neden olur.',
    psychiatricManifestationsEn: 'Uremic accumulation triggers delirium, myoclonus, apathy, and cognitive dysfunction.',
    psychopharmacologyImpactTr: 'Lityum, amisülpirid, paliperidon, sülpirid, gabapentin, pregabalin ve desvenlafaksin böbrekten atılır; kreatinin yükseldiğinde doz düşürülmelidir.',
    psychopharmacologyImpactEn: 'Lithium, amisulpride, paliperidone, gabapentin, pregabalin, and desvenlafaxine require dose reduction when creatinine rises.',
    preanalyticalFactorsTr: ['Pişmiş et öğünü veya yoğun egzersiz sonrası geçici yükselebilir', 'Kreatin spor takviyesi yalancı yüksek Cr / düşük eGFR yaratabilir (Sistatin C ile doğrulayın)'],
    preanalyticalFactorsEn: ['Cooked meat meal, vigorous exercise, or creatine supplements elevate Cr (confirm with cystatin C)'],
    monitoringFrequencyTr: 'Lityumda bazal ve 3–6 ayda bir; yüksek riskli/yaşlı hastalarda daha sık.',
    monitoringFrequencyEn: 'Baseline and every 3–6 months on lithium (more frequently in older adults or declining GFR).',
    nextClinicalStepsTr: ['eGFR (CKD-EPI 2021) ve ilaç etiketleri için Cockcroft-Gault CrCl hesaplayın; lityum düzeyi ve idrar uACR isteyin'],
    nextClinicalStepsEn: ['Compute CKD-EPI 2021 eGFR and Cockcroft-Gault CrCl; check lithium level and uACR'],
    clinicalPearlsTr: [
      'Zayıf yaşlı veya anoreksik bir hastada 1,0 mg/dL kreatinin bile %50’ye yakın GFR kaybını gizleyebilir; mutlaka eGFR / CrCl veya Sistatin C hesaplayın.'
    ],
    clinicalPearlsEn: [
      'In frail older adults or anorexia nervosa, a seemingly "normal" creatinine of 1.0 mg/dL can conceal substantially reduced GFR.'
    ],
    connections: [
      buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'CKD-EPI 2021 eGFR', 'CKD-EPI 2021 eGFR'),
      buildLabAtlasLink('egfr', 'egfr', 'egfr', 'eGFR', 'eGFR'),
      buildLabAtlasLink('cystatin-c', 'sistatin-c', 'cystatin-c', 'Sistatin C', 'Cystatin C'),
      buildMedPsychLink('ckd', 'kronik-bobrek-hastaligi', 'chronic-kidney-disease', 'KBH & Psikiyatri', 'CKD & Psychiatry')
    ],
    references: [
      'KDIGO 2024 Clinical Practice Guideline for CKD.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 28. Urea / BUN
  buildEntry({
    id: 'urea-bun',
    sampleSpecimenTr: 'Serum veya plazma',
    sampleSpecimenEn: 'Serum or plasma',
    unitsAndConversionTr: 'Üre (mg/dL) = BUN (mg/dL) × 2,1428 | BUN (mg/dL) × 0,357 = Üre (mmol/L)',
    unitsAndConversionEn: 'Urea (mg/dL) = BUN (mg/dL) × 2.1428 | BUN (mg/dL) × 0.357 = Urea (mmol/L)',
    referenceIntervalsTr: 'BUN: ~7–20 mg/dL; Serum Üre: ~15–45 mg/dL (2,5–7,5 mmol/L).',
    referenceIntervalsEn: 'BUN: ~7–20 mg/dL (2.5–7.5 mmol/L urea).',
    diagnosticThresholdsTr: 'BUN/Kreatinin oranı >20:1 prerenal azotemi (dehidratasyon), GİS kanama veya yüksek protein katabolizmasını düşündürür.',
    diagnosticThresholdsEn: 'BUN:Creatinine ratio >20:1 suggests prerenal volume depletion, upper GI bleeding, or catabolic state.',
    therapeuticTargetsTr: 'Hidratasyon ve renal perfüzyon dengesinin korunması.',
    therapeuticTargetsEn: 'Maintain euvolemia and normal range.',
    criticalValuesTr: 'BUN >100 mg/dL (Üre >214 mg/dL — semptomatik üremik ensefalopati / perikardit açısından acil diyaliz değerlendirmesi).',
    criticalValuesEn: 'BUN >100 mg/dL (assess urgently for uremic encephalopathy/pericarditis and dialysis).',
    highCausesTr: ['Dehidratasyon (lityum nefrojenik DI, kusma, yetersiz su alımı)', 'Böbrek yetmezliği, üst GİS kanaması (SSRI + NSAİİ), kortikosteroidler'],
    highCausesEn: ['Volume depletion / dehydration', 'Renal failure, upper GI bleed, high-protein load, corticosteroids'],
    lowCausesTr: ['Karaciğer sirozu (üre sentezi azalır!), ağır malnütrisyon, SIADH / aşırı hidrasyon / psikojenik polidipsi'],
    lowCausesEn: ['Severe liver failure (impaired urea synthesis), malnutrition, SIADH / psychogenic polydipsia'],
    psychiatricManifestationsTr: 'Yüksek BUN/kreatinin oranı lityum intoksikasyonunu tetikleyen gizli dehidratasyonun erken habercisidir; düşük BUN ise SIADH veya sirozu düşündürür.',
    psychiatricManifestationsEn: 'Elevated BUN:Cr flags dehydration precipitating lithium toxicity; low BUN often accompanies SIADH or cirrhosis.',
    psychopharmacologyImpactTr: 'Dehidratasyon (yüksek BUN) proksimal tübülden lityum geri emilimini artırarak akut lityum toksisitesine yol açar.',
    psychopharmacologyImpactEn: 'Prerenal volume depletion (rising BUN) increases proximal tubular lithium reabsorption and precipitates lithium toxicity.',
    preanalyticalFactorsTr: ['Yüksek proteinli öğün ve GİS kanama kreatinin yükselmeden BUN’u artırır'],
    preanalyticalFactorsEn: ['High protein intake and upper GI bleeding raise BUN without raising creatinine'],
    monitoringFrequencyTr: 'Renal panel ve lityum takibi içinde.',
    monitoringFrequencyEn: 'Included with creatinine in renal/electrolyte panels.',
    nextClinicalStepsTr: ['Lityum hastasında BUN artışı varsa hidrasyonu düzeltin ve acil lityum düzeyi isteyin', 'Serum ozmolalitesi hesabında efektif tonisiteden üreyi hariç tutun'],
    nextClinicalStepsEn: ['Correct dehydration and check lithium level if BUN rises', 'Exclude urea when computing effective serum tonicity'],
    clinicalPearlsTr: [
      'Üre hücre zarlarından serbestçe geçtiği için serum ozmolalitesini yükseltse de gerçek hücresel dehidratasyon (tonisite) yaratmaz.'
    ],
    clinicalPearlsEn: [
      'Because urea crosses cell membranes freely, it contributes to total osmolality but not effective tonicity.'
    ],
    connections: [
      buildMedCalcLink('serum-osmolality', 'serum-ozmolalitesi', 'calculated-serum-osmolality', 'Serum Ozmolalitesi', 'Serum Osmolality'),
      buildLabAtlasLink('creatinine', 'kreatinin', 'creatinine', 'Kreatinin', 'Creatinine'),
      buildMedPsychLink('uremia', 'uremi', 'uremia', 'Üremi & Psikiyatri', 'Uremia & Psychiatry')
    ],
    references: [
      'KDIGO 2024 Clinical Practice Guideline for CKD.'
    ]
  }),

  // 29. eGFR
  buildEntry({
    id: 'egfr',
    sampleSpecimenTr: 'Serum kreatinin (ve/veya Sistatin C) + yaş + cinsiyet',
    sampleSpecimenEn: 'Serum creatinine (and/or cystatin C) + age + sex',
    unitsAndConversionTr: 'mL/dk/1,73 m² (endeksli) | İlaç dozajında mutlak mL/dk için VYA (BSA) ile uyarlanabilir',
    unitsAndConversionEn: 'mL/min/1.73 m² (indexed) | De-index by BSA/1.73 for individual drug dosing',
    referenceIntervalsTr: 'Genç erişkin normal: ≥90 mL/dk/1,73 m² (yaşla fizyolojik hafif azalma olabilir).',
    referenceIntervalsEn: 'Normal young adult: ≥90 mL/min/1.73 m².',
    diagnosticThresholdsTr: 'KDIGO G1 ≥90; G2 60–89; G3a 45–59; G3b 30–44; G4 15–29; G5 <15 mL/dk/1,73 m² (≥3 ay süreklilik KBH tanısı için gerekir).',
    diagnosticThresholdsEn: 'KDIGO stages G1 ≥90; G2 60–89; G3a 45–59; G3b 30–44; G4 15–29; G5 <15 mL/min/1.73 m² (chronicity ≥3 months required for CKD).',
    therapeuticTargetsTr: 'Uzun süreli lityumda yıllık eGFR düşüş hızının sınırlanması ve eGFR <45’te yakın nefroloji/psikiyatri ortak değerlendirmesi.',
    therapeuticTargetsEn: 'Preserve trajectory; coordinate nephrology/psychiatry review if declining below 45 mL/min/1.73 m² on lithium.',
    criticalValuesTr: '<15 mL/dk/1,73 m² (böbrek yetmezliği / diyaliz hazırlığı ve renal psikotroplardan acil doz/ilaç revizyonu).',
    criticalValuesEn: '<15 mL/min/1.73 m² (kidney failure range; immediate review of renally cleared psychotropics).',
    highCausesTr: ['Erken diyabetik hiperfiltrasyon, gebelik, düşük kreatinin/sarkopeni'],
    highCausesEn: ['Early diabetic hyperfiltration, pregnancy, low muscle mass'],
    lowCausesTr: ['Kronik böbrek hastalığı (diyabet, hipertansiyon)', 'Uzun süreli lityum nefrotoksisitesi (tübülointerstisyel nefrit)', 'Akut böbrek hasarı (kararlı olmayan kreatininde eGFR geçersizdir)'],
    lowCausesEn: ['CKD (diabetes, hypertension)', 'Chronic lithium tubulointerstitial nephropathy', 'AKI (eGFR equations assume steady-state creatinine)'],
    psychiatricManifestationsTr: 'eGFR <45–60 mL/dk/1,73 m² altına indiğinde kognitif bozukluk, depresyon ve ilaç yan etki yükü belirgin artar.',
    psychiatricManifestationsEn: 'Below 45–60 mL/min/1.73 m², cognitive vulnerability and drug accumulation risks rise sharply.',
    psychopharmacologyImpactTr: 'Lityum, amisülpirid, paliperidon, pregabalin, gabapentin, duloksetin (<30 CrCl’de kaçınılır) ve venlafaksin için kritik karar ölçütüdür.',
    psychopharmacologyImpactEn: 'Guides lithium, amisulpride, paliperidone, pregabalin, gabapentin, duloxetine (avoid if CrCl <30), and venlafaxine dosing.',
    preanalyticalFactorsTr: ['Akut böbrek hasarında (hızla değişen Cr) eGFR denklemleri gerçek filtrasyonu abartır/yanıltır'],
    preanalyticalFactorsEn: ['Invalid during rapidly changing AKI'],
    monitoringFrequencyTr: 'Lityumda her 3–6 ayda bir; KBH saptanırsa idrar uACR ile birlikte KDIGO ısı haritasına göre.',
    monitoringFrequencyEn: 'Every 3–6 months on lithium; follow KDIGO heat-map schedule alongside uACR in CKD.',
    nextClinicalStepsTr: ['Uç boy/kilo varsa Mutlak eGFR hesaplayın; eGFR <60 ise uACR, kalsiyum, PTH ve nefroloji değerlendirmesi planlayın'],
    nextClinicalStepsEn: ['Compute de-indexed absolute eGFR at body-size extremes; add uACR and refer if <30–45 or rapidly declining'],
    clinicalPearlsTr: [
      'Tek başına sabit düşük lityum eGFR’sinden ziyade yıllık eğim (>2–3 mL/dk/yıl hızlı düşüş) ve eşlik eden proteinüri lityum devam/değişim kararında belirleyicidir.'
    ],
    clinicalPearlsEn: [
      'Rate of longitudinal eGFR decline and proteinuria carry greater prognostic weight than an isolated borderline value when weighing lithium continuation.'
    ],
    connections: [
      buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'CKD-EPI 2021 Hesaplayıcı', 'CKD-EPI 2021 Calculator'),
      buildMedCalcLink('absolute-egfr', 'mutlak-egfr', 'absolute-deindexed-egfr', 'Mutlak eGFR', 'Absolute eGFR'),
      buildMedPsychLink('ckd', 'kronik-bobrek-hastaligi', 'chronic-kidney-disease', 'KBH & Psikiyatri', 'CKD & Psychiatry')
    ],
    references: [
      'Inker LA, et al. N Engl J Med. 2021;385:1737-1749.',
      'KDIGO 2024 Clinical Practice Guideline for CKD.'
    ]
  }),

  // 30. Cystatin C
  buildEntry({
    id: 'cystatin-c',
    sampleSpecimenTr: 'Serum veya plazma',
    sampleSpecimenEn: 'Serum or plasma',
    unitsAndConversionTr: 'mg/L',
    unitsAndConversionEn: 'mg/L',
    referenceIntervalsTr: 'Yetişkin: ~0,55–1,05 mg/L (yaşa göre üst sınır ~1,1–1,2 mg/L olabilir).',
    referenceIntervalsEn: 'Adult: ~0.55–1.05 mg/L.',
    diagnosticThresholdsTr: 'Kreatinin bazlı eGFR 45–59 iken albüminürisi olmayan veya kas kütlesi atipik olan hastalarda KBH doğrulaması için CKD-EPI Cr-CysC kombinesi önerilir (KDIGO).',
    diagnosticThresholdsEn: 'KDIGO recommends cystatin C (combined Cr-CysC eGFR) to confirm CKD when eGFRcr is 45–59 without albuminuria or when muscle mass is atypical.',
    therapeuticTargetsTr: 'Referans aralığında stabil seyir.',
    therapeuticTargetsEn: 'Stable within reference interval.',
    criticalValuesTr: 'Tek başına panik değeri yoktur (yüksekliği GFR azalmasını yansıtır).',
    criticalValuesEn: 'No standalone critical value.',
    highCausesTr: ['Azalmış GFR (gerçek böbrek disfonksiyonu)', 'Hipertiroidi (Sistatin C üretimini artırır!), yüksek doz kortikosteroidler, ağır inflamasyon/sigara'],
    highCausesEn: ['True GFR reduction', 'Hyperthyroidism (increases CysC!), high-dose glucocorticoids, systemic inflammation/smoking'],
    lowCausesTr: ['Hipotiroidi (Sistatin C üretimini azaltıp eGFRcys’yi yalancı yüksek gösterebilir!)'],
    lowCausesEn: ['Hypothyroidism (decreases CysC, falsely elevating eGFRcys!)'],
    psychiatricManifestationsTr: 'Anoreksiya nervoza, yaşlılık sarkopenisi veya yüksek kas kütlesinde kreatinin yanılmasını önleyerek lityum/renal psikotrop güvenliğini artırır.',
    psychiatricManifestationsEn: 'Eliminates muscle-mass bias in anorexia nervosa, frailty, or bodybuilders requiring renally cleared psychotropics.',
    psychopharmacologyImpactTr: 'Hipertiroidi ve hipotiroidinin Sistatin C’yi ters yönde etkilediği unutulmamalıdır (lityum hastalarında TSH ile birlikte değerlendirilir).',
    psychopharmacologyImpactEn: 'Remember thyroid dysfunction alters CysC independently of GFR—interpret alongside TSH in lithium patients.',
    preanalyticalFactorsTr: ['Tiroid durumu ve steroid kullanımı sonucu etkiler'],
    preanalyticalFactorsEn: ['Thyroid status and exogenous corticosteroids bias cystatin C independent of GFR'],
    monitoringFrequencyTr: 'Kreatinin eGFR belirsiz kaldığında veya uç vücut kütlesinde doğrulama testi olarak.',
    monitoringFrequencyEn: 'Confirmatory test when creatinine-based eGFR is discordant with clinical muscle mass.',
    nextClinicalStepsTr: ['TSH normal iken CKD-EPI (Cr + CysC) denklemiyle en doğru GFR tahminini elde edin'],
    nextClinicalStepsEn: ['Use combined Cr-CysC equation once euthyroid status is confirmed'],
    clinicalPearlsTr: [
      'Anoreksiya nervozada kas kütlesi çok düşük olduğu için kreatinin normalken gizli böbrek hasarı Sistatin C ile yakalanabilir.'
    ],
    clinicalPearlsEn: [
      'In anorexia nervosa, severe sarcopenia masks renal impairment on creatinine testing; cystatin C uncovers true GFR loss.'
    ],
    connections: [
      buildLabAtlasLink('creatinine', 'kreatinin', 'creatinine', 'Kreatinin', 'Creatinine'),
      buildLabAtlasLink('egfr', 'egfr', 'egfr', 'eGFR', 'eGFR')
    ],
    references: [
      'Inker LA, et al. N Engl J Med. 2021;385:1737-1749.',
      'KDIGO 2024 CKD Guideline.'
    ]
  }),

  // 31. Sodium
  buildEntry({
    id: 'sodium',
    sampleSpecimenTr: 'Serum veya heparinize plazma (direkt ISE tercih edilir)',
    sampleSpecimenEn: 'Serum or heparinized plasma (direct ISE preferred in hyperlipidemia/paraproteinemia)',
    unitsAndConversionTr: 'mmol/L = mEq/L (1:1 eşittir)',
    unitsAndConversionEn: 'mmol/L = mEq/L (1:1 identical)',
    referenceIntervalsTr: 'Yetişkin: ~135–145 mmol/L.',
    referenceIntervalsEn: 'Adult: ~135–145 mmol/L.',
    diagnosticThresholdsTr: 'Hiponatremi <135 mmol/L (hafif 130–134, orta 125–129, ağır <125 mmol/L); Hipernatremi >145 mmol/L.',
    diagnosticThresholdsEn: 'Hyponatremia <135 mmol/L (mild 130–134, moderate 125–129, profound <125); Hypernatremia >145 mmol/L.',
    therapeuticTargetsTr: 'Kronik hiponatremi düzeltme hızı ozmotik demiyelinizasyon sendromunu (ODS) önlemek için 24 saatte ≤8–10 mmol/L (yüksek riskte ≤6–8) ile sınırlandırılır.',
    therapeuticTargetsEn: 'Limit chronic hyponatremia correction to ≤8–10 mmol/L per 24 h (≤6–8 in high-risk malnutrition/alcoholism) to prevent osmotic demyelination.',
    criticalValuesTr: '<120–125 mmol/L (özellikle nöbet/bilinç değişikliği) veya >155–160 mmol/L (acil hastane yönetimi).',
    criticalValuesEn: '<120–125 mmol/L (especially with seizures/confusion) or >155–160 mmol/L (urgent inpatient management).',
    highCausesTr: ['Lityum nefrojenik diabetes insipidus + su kısıtlaması/erişememe', 'Ağır dehidratasyon, ozmotik diürez'],
    highCausesEn: ['Lithium-induced nephrogenic diabetes insipidus with impaired water intake', 'Severe dehydration, osmotic diuresis'],
    lowCausesTr: ['SSRI, SNRI, mirtazapin, TSA, karbamazepin, okskarbazepin, haloperidol ilişkili SIADH', 'Psikojenik polidipsi (şizofreni)', 'Kalp/karaciğer yetmezliği, tiyazid diüretikler, adrenal yetmezlik, hipotiroidi, hiperglisemi (translokasyonel)'],
    lowCausesEn: ['SIADH from SSRIs, SNRIs, carbamazepine, oxcarbazepine, TCAs, antipsychotics', 'Psychogenic polydipsia', 'Thiazides, heart/liver failure, adrenal insufficiency, hypothyroidism, hyperglycemia'],
    psychiatricManifestationsTr: 'Hafif hiponatremide bile baş ağrısı, letarji, dengesizlik/düşme ve konfüzyon görülür (sıklıkla "depresyon kötüleşmesi" sanılır); ağır olgularda deliryum, nöbet ve koma gelişir.',
    psychiatricManifestationsEn: 'Even mild-moderate hyponatremia causes lethargy, gait instability/falls, and confusion that mimic worsening depression; severe drops cause seizures and delirium.',
    psychopharmacologyImpactTr: 'Yaşlı kadınlarda + tiyazid diüretik + SSRI/SNRI veya okskarbazepin başlangıcının ilk 2–4 haftasında SIADH hiponatremi riski çok yüksektir. Okskarbazepin riski karbamazepinden daha yüksektir.',
    psychopharmacologyImpactEn: 'Highest SIADH risk occurs within 2–4 weeks of starting SSRIs/SNRIs (especially elderly females on thiazides) and with oxcarbazepine > carbamazepine.',
    preanalyticalFactorsTr: ['Hiperglisemide Katz/Hillier formülüyle düzeltilmelidir', 'Şiddetli hiperlipidemi/paraproteinemide indirekt ISE psödohiponatremi verebilir'],
    preanalyticalFactorsEn: ['Correct for hyperglycemia (Katz/Hillier); check direct ISE if severe lipemia/paraproteinemia'],
    monitoringFrequencyTr: 'Yaşlı veya tiyazid kullanan hastalarda SSRI/SNRI/okskarbazepin başlangıcından 2–4 hafta sonra; lityumda 3–6 ayda bir; konfüzyon/düşmede hemen.',
    monitoringFrequencyEn: 'Check 2–4 weeks after starting SSRIs/SNRIs/oxcarbazepine in older adults or thiazide users; promptly for any confusion or fall.',
    nextClinicalStepsTr: ['Hiponatremide serum ozmolalitesi, idrar ozmolalitesi, idrar sodyumu, glukoz, TSH ve sabah kortizol isteyin', 'Sorumlu psikotrop veya tiyazidi durdurma/değiştirme açısından değerlendirin'],
    nextClinicalStepsEn: ['Order serum & urine osmolality, urine Na, glucose, TSH, and cortisol; avoid overly rapid correction'],
    clinicalPearlsTr: [
      'Yaşlı bir hastada antidepresan başladıktan sonraki ilk haftalarda ortaya çıkan yeni halsizlik veya düşme varsa doz artırmadan önce mutlaka serum sodyumuna bakın.'
    ],
    clinicalPearlsEn: [
      'New confusion, malaise, or falls within weeks of starting an antidepressant in an older adult is SIADH hyponatremia until proven otherwise.'
    ],
    connections: [
      buildMedCalcLink('corrected-sodium', 'duzeltilmis-sodyum', 'corrected-sodium-hyperglycemia', 'Düzeltilmiş Sodyum', 'Corrected Sodium'),
      buildMedCalcLink('serum-osmolality', 'serum-ozmolalitesi', 'calculated-serum-osmolality', 'Serum Ozmolalitesi', 'Serum Osmolality'),
      buildMedPsychLink('hyponatremia', 'hiponatremi', 'hyponatremia', 'Hiponatremi & Psikiyatri', 'Hyponatremia & Psychiatry')
    ],
    references: [
      'Spasovski G, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE/ESICM/ERA-EDTA). Eur J Endocrinol. 2014.',
      'De Picker L, et al. Antidepressants and the risk of hyponatremia. Expert Opin Drug Saf. 2014.'
    ]
  }),

  // 32. Potassium
  buildEntry({
    id: 'potassium',
    sampleSpecimenTr: 'Serum veya heparinize plazma (hemolizsiz, yumruk sıkmadan)',
    sampleSpecimenEn: 'Serum or heparinized plasma (strictly non-hemolyzed, avoid fist clenching)',
    unitsAndConversionTr: 'mmol/L = mEq/L',
    unitsAndConversionEn: 'mmol/L = mEq/L',
    referenceIntervalsTr: 'Yetişkin: ~3,5–5,0 / 5,1 mmol/L.',
    referenceIntervalsEn: 'Adult: ~3.5–5.0 / 5.1 mmol/L.',
    diagnosticThresholdsTr: 'Hipokalemi <3,5 mmol/L (ciddi <2,5); Hiperkalemi >5,0–5,5 mmol/L (ciddi ≥6,5).',
    diagnosticThresholdsEn: 'Hypokalemia <3.5 mmol/L (severe <2.5); Hyperkalemia >5.0–5.5 mmol/L (severe ≥6.5).',
    therapeuticTargetsTr: 'QTc uzatan psikotroplarda (haloperidol, ziprasidon, sitalopram/essitalopram, metadon, klorpromazin) ≥4,0 mmol/L üzerinde tutulması aritmi güvenliğini artırır.',
    therapeuticTargetsEn: 'Maintain ≥4.0 mmol/L in patients on QTc-prolonging psychotropics or with eating disorders.',
    criticalValuesTr: '<2,5 mmol/L veya >6,0–6,5 mmol/L (acil EKG ve kardiyak monitörizasyon).',
    criticalValuesEn: '<2.5 mmol/L or >6.0–6.5 mmol/L (medical emergency—immediate ECG and telemetry).',
    highCausesTr: ['Böbrek yetmezliği, ACEi/ARB/spironolakton, NSAİİ', 'Rabdomiyoliz (NMS), DKA insülin eksikliği, psödohiperkalemi (hemoliz/uzun turnike)'],
    highCausesEn: ['Renal failure, ACEi/ARB/spironolactone', 'Rhabdomyolysis (NMS), DKA, pseudohyperkalemia (hemolysis/fist clenching)'],
    lowCausesTr: ['Bulimia/anoreksiya nervoza (gizli kusma, laksatif/diüretik kötüye kullanımı)', 'Tiyazid/loop diüretikler, beta-agonistler, insülin/refeeding sendromu, alkolizm (hipomagnezemi eşliğinde)'],
    lowCausesEn: ['Eating disorders (purging, laxatives, diuretics)', 'Loop/thiazide diuretics, beta-agonists, refeeding, alcohol use disorder with hypomagnesemia'],
    psychiatricManifestationsTr: 'Hipokalemi kas güçsüzlüğü, çarpıntı ve halsizlik yapar; bulimia nervozada açıklanamayan hipokalemi gizli kusmanın önemli biyokimyasal işaretidir.',
    psychiatricManifestationsEn: 'Unexplained hypokalemia + metabolic alkalosis is a classic laboratory signature of surreptitious purging.',
    psychopharmacologyImpactTr: 'Hipokalemi hERG potasyum kanal blokajı yapan antipsikotikler ve sitalopram/essitalopram/TSA ile birleştiğinde Torsades de Pointes riskini dramatik artırır.',
    psychopharmacologyImpactEn: 'Hypokalemia synergistically precipitates Torsades de Pointes when combined with QTc-prolonging antipsychotics, citalopram/escitalopram, or TCAs.',
    preanalyticalFactorsTr: ['Hemoliz, sıkı yumruk sıkma veya tüpte bekletme K⁺’yı yalancı yükseltir (psödohiperkalemi)'],
    preanalyticalFactorsEn: ['Hemolysis, fist pumping, and cold storage cause pseudohyperkalemia'],
    monitoringFrequencyTr: 'Yeme bozuklukları, diüretik/QTc riskli hastalar ve refeeding sürecinde.',
    monitoringFrequencyEn: 'Eating disorders, QTc-risk psychopharmacology, diuretic therapy, and refeeding.',
    nextClinicalStepsTr: ['Anormal K⁺ saptandığında hemen 12 derivasyonlu EKG çekin', 'Refrakter hipokalemide mutlaka serum Magnezyum kontrol edin ve düzeltin'],
    nextClinicalStepsEn: ['Obtain immediate ECG for critical values; check and replete magnesium in refractory hypokalemia'],
    clinicalPearlsTr: [
      'Magnezyum eksikliği düzeltilmeden verilen potasyum böbrekten kaybedilmeye devam eder; alkolizm ve yeme bozukluklarında ikisi birlikte kontrol edilmelidir.'
    ],
    clinicalPearlsEn: [
      'Hypokalemia cannot be durably corrected until concurrent hypomagnesemia is repleted.'
    ],
    connections: [
      buildLabAtlasLink('magnesium', 'magnezyum', 'magnesium', 'Magnezyum', 'Magnesium'),
      buildMedPsychLink('qt-prolongation-psych', 'qt-uzamasi-psikiyatri', 'qt-prolongation-psychiatric-treatment', 'QT Uzaması & Psikiyatri', 'QT Prolongation & Psychiatry')
    ],
    references: [
      'Tisdale JE, et al. Drug-Induced Arrhythmias: A Scientific Statement From the AHA. Circulation. 2020.'
    ]
  }),

  // 33. Calcium
  buildEntry({
    id: 'calcium',
    sampleSpecimenTr: 'Serum (total kalsiyum albüminle birlikte; kesin doğrulama için heparinize tam kan iyonize kalsiyum)',
    sampleSpecimenEn: 'Serum (pair total Ca with albumin; ionized Ca for definitive confirmation)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL ÷ 4,008 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL ÷ 4.008 = mmol/L',
    referenceIntervalsTr: 'Total kalsiyum: ~8,5–10,5 mg/dL (2,12–2,62 mmol/L); İyonize Ca: ~1,15–1,32 mmol/L.',
    referenceIntervalsEn: 'Total Ca: ~8.5–10.5 mg/dL (2.12–2.62 mmol/L); Ionized Ca: ~1.15–1.32 mmol/L.',
    diagnosticThresholdsTr: 'Albümin-düzeltilmiş veya iyonize Ca <8,5 mg/dL = hipokalsemi; >10,5 mg/dL = hiperkalsemi.',
    diagnosticThresholdsEn: 'Hypocalcemia <8.5 mg/dL; Hypercalcemia >10.5 mg/dL (verified via ionized Ca or albumin correction).',
    therapeuticTargetsTr: 'Lityum altında normokalsemi sürdürümü.',
    therapeuticTargetsEn: 'Normocalcemia during chronic lithium therapy.',
    criticalValuesTr: 'Total <7,0 mg/dL (tetani, laringospazm, QTc uzaması) veya >13,0–14,0 mg/dL (hiperkalsemik kriz / deliryum).',
    criticalValuesEn: 'Total <7.0 mg/dL (tetany, prolonged QTc) or >13.0–14.0 mg/dL (hypercalcemic crisis / delirium).',
    highCausesTr: ['Primer hiperparatiroidi', 'Lityum ilişkili hiperparatiroidi (~%10–15 uzun dönem hastada)', 'Malignite, tiyazid diüretikler, D vitamini toksisitesi'],
    highCausesEn: ['Primary hyperparathyroidism', 'Lithium-associated hyperparathyroidism', 'Malignancy, thiazides, vitamin D toxicity'],
    lowCausesTr: ['Hipoparatiroidi, ağır D vitamini eksikliği, KBY, hipomagnezemi', 'Akut pankreatit, alkolizm'],
    lowCausesEn: ['Hypoparathyroidism, severe vitamin D deficiency, CKD, hypomagnesemia', 'Alcohol use disorder, acute pancreatitis'],
    psychiatricManifestationsTr: 'Hiperkalsemi depresyon, apati, bilişsel bozulma ve akut psikoz/deliryum ("stones, bones, groans, psychiatric overtones"); hipokalsemi ise anksiyete, parestezi ve nöbet yapabilir.',
    psychiatricManifestationsEn: 'Hypercalcemia classically causes depression, apathy, cognitive decline, and psychosis/delirium; hypocalcemia triggers anxiety, paresthesia, and prolonged QTc.',
    psychopharmacologyImpactTr: 'Lityum paratiroid bezindeki kalsiyum duyarlı reseptör (CaSR) eşik noktasını yükselterek PTH salgısını artırabilir — bazal ve 6–12 aylık kalsiyum takibi gerekir.',
    psychopharmacologyImpactEn: 'Lithium shifts the parathyroid calcium-sensing set-point upward, causing hypercalcemia; monitor serum calcium at baseline and every 6–12 months.',
    preanalyticalFactorsTr: ['Hipoalbüminemide total kalsiyum yalancı düşük çıkar — Payne düzeltmesi veya iyonize Ca gerekir', 'Turnike stazı total kalsiyumu hafif artırır'],
    preanalyticalFactorsEn: ['Hypoalbuminemia falsely lowers total calcium—use Payne correction or measure ionized calcium'],
    monitoringFrequencyTr: 'Lityum başlangıcında ve 6–12 ayda bir; yeni başlangıçlı dirençli depresyon veya deliryumda.',
    monitoringFrequencyEn: 'Baseline and every 6–12 months on lithium; in delirium or refractory depression workups.',
    nextClinicalStepsTr: ['Doğrulanmış hiperkalsemide PTH ve 25-OH Vitamin D isteyin; EKG’de QT kısalması/uzaması değerlendirin'],
    nextClinicalStepsEn: ['If hypercalcemia confirmed, measure PTH and 25(OH)D; check ECG'],
    clinicalPearlsTr: [
      'Lityum alan bir hastada depresyonun kötüleşmesi veya yeni böbrek taşı saptanırsa mutlaka serum kalsiyumu ve PTH ölçülmelidir.'
    ],
    clinicalPearlsEn: [
      'Worsening depression, fatigue, or nephrolithiasis in a patient on lithium should immediately prompt calcium and PTH testing.'
    ],
    connections: [
      buildMedCalcLink('corrected-calcium', 'duzeltilmis-kalsiyum', 'albumin-corrected-calcium', 'Düzeltilmiş Kalsiyum (Payne)', 'Corrected Calcium (Payne)'),
      buildLabAtlasLink('lithium', 'lityum-duzeyi', 'lithium-level', 'Lityum TDM', 'Lithium TDM'),
      buildMedPsychLink('calcium-disorders', 'kalsiyum-bozukluklari', 'calcium-disorders', 'Kalsiyum Bozuklukları', 'Calcium Disorders')
    ],
    references: [
      'McKnight RF, et al. Lithium toxicity profile: a systematic review and meta-analysis. Lancet. 2012;379(9817):721-728.'
    ]
  }),

  // 34. Magnesium
  buildEntry({
    id: 'magnesium',
    sampleSpecimenTr: 'Serum veya heparinize plazma (hemolizsiz)',
    sampleSpecimenEn: 'Serum or heparinized plasma (non-hemolyzed)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL × 0,4114 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL × 0.4114 = mmol/L',
    referenceIntervalsTr: 'Yetişkin: ~1,7–2,2 mg/dL (0,70–0,95 mmol/L).',
    referenceIntervalsEn: 'Adult: ~1.7–2.2 mg/dL (0.70–0.95 mmol/L).',
    diagnosticThresholdsTr: 'Hipomagnezemi <1,7 mg/dL (<0,70 mmol/L); Hipermagnezemi >2,4 mg/dL (>1,0 mmol/L).',
    diagnosticThresholdsEn: 'Hypomagnesemia <1.7 mg/dL (<0.70 mmol/L); Hypermagnesemia >2.4 mg/dL (>1.0 mmol/L).',
    therapeuticTargetsTr: 'Torsades de Pointes veya uzamış QTc riskinde ≥2,0 mg/dL üzerinde tutulması tercih edilir.',
    therapeuticTargetsEn: 'Maintain ≥2.0 mg/dL in patients at risk of QTc prolongation or Torsades de Pointes.',
    criticalValuesTr: '<1,0–1,2 mg/dL (nöbet, aritmi, tetani) veya >4,5–5,0 mg/dL (arefleksi, bradikardi, solunum depresyonu).',
    criticalValuesEn: '<1.0–1.2 mg/dL (arrhythmia, seizures) or >4.5–5.0 mg/dL (loss of reflexes, respiratory depression).',
    highCausesTr: ['Böbrek yetmezliği + magnezyum içeren antiasit/laksatif alımı', 'Adrenal yetmezlik'],
    highCausesEn: ['Renal impairment plus magnesium-containing laxatives/antacids'],
    lowCausesTr: ['Alkol kullanım bozukluğu (en sık nedenlerden biri)', 'Uzun süreli PPI kullanımı, malnütrisyon, yeme bozuklukları, refeeding sendromu, loop/tiyazid diüretikler'],
    lowCausesEn: ['Alcohol use disorder (very common)', 'Chronic PPI therapy, malnutrition, eating disorders, refeeding, loop/thiazide diuretics'],
    psychiatricManifestationsTr: 'Hipomagnezemi anksiyete, iritabilite, tremor, konfüzyon ve uykusuzluğa katkıda bulunur; alkol yoksunluğunda nöbet eşiğini düşürür.',
    psychiatricManifestationsEn: 'Hypomagnesemia promotes irritability, tremor, neuromuscular hyperexcitability, and lowers seizure threshold during alcohol withdrawal.',
    psychopharmacologyImpactTr: 'Hipomagnezemi QTc uzamasının doğrudan modülatörüdür ve hipokalemi ile hipokalseminin düzeltilmesini engeller.',
    psychopharmacologyImpactEn: 'Hypomagnesemia exacerbates drug-induced QTc prolongation and blocks correction of hypokalemia and hypocalcemia.',
    preanalyticalFactorsTr: ['Eritrosit içi Mg yüksek olduğu için hemoliz sonucu yalancı yükseltir', 'Serum Mg toplam vücut Mg’sinin <%1’ini yansıttığı için normal serum Mg doku eksikliğini tamamen dışlamaz'],
    preanalyticalFactorsEn: ['Hemolysis falsely elevates Mg; normal serum Mg does not exclude intracellular depletion'],
    monitoringFrequencyTr: 'Alkol kullanım bozukluğu, yeme bozuklukları, uzamış QTc ve açıklanamayan hipokalemi/hipokalsemide.',
    monitoringFrequencyEn: 'Alcohol withdrawal/AUD, eating disorders, QTc prolongation, and unexplained hypokalemia/hypocalcemia.',
    nextClinicalStepsTr: ['Hipomagnezemide K⁺ ve Ca²⁺ kontrol edin; alkol detoksunda veya QTc >500 ms’de parenteral/oral replasman planlayın'],
    nextClinicalStepsEn: ['Check K⁺ and Ca²⁺; replete orally or parenterally in severe deficiency, alcohol withdrawal, or QTc >500 ms'],
    clinicalPearlsTr: [
      'Ağır hipomagnezemi eşlik eden hipokalsemi ve hipokalemiyi refrakter kılar; üçlü elektrolit bozukluğu alkolizmde klasik tablodur.'
    ],
    clinicalPearlsEn: [
      'Refractory hypokalemia and hypocalcemia in alcohol use disorder frequently stem from unrecognized hypomagnesemia.'
    ],
    connections: [
      buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'Potasyum', 'Potassium'),
      buildLabAtlasLink('calcium', 'kalsiyum', 'calcium', 'Kalsiyum', 'Calcium'),
      buildMedPsychLink('magnesium-disorders', 'magnezyum-bozukluklari', 'magnesium-disorders', 'Magnezyum Bozuklukları', 'Magnesium Disorders')
    ],
    references: [
      'Liamis G, et al. Electrolyte disorders in patients with chronic alcoholism. Am J Med. 2000.'
    ]
  }),

  // 35. Phosphate
  buildEntry({
    id: 'phosphate',
    sampleSpecimenTr: 'Açlık serumu (hemolizsiz)',
    sampleSpecimenEn: 'Fasting serum (hemolysis-free)',
    unitsAndConversionTr: 'mg/dL veya mmol/L | mg/dL × 0,3229 = mmol/L',
    unitsAndConversionEn: 'mg/dL or mmol/L | mg/dL × 0.3229 = mmol/L',
    referenceIntervalsTr: 'Yetişkin: ~2,5–4,5 mg/dL (0,81–1,45 mmol/L).',
    referenceIntervalsEn: 'Adult: ~2.5–4.5 mg/dL (0.81–1.45 mmol/L).',
    diagnosticThresholdsTr: 'Hipofosfatemi <2,5 mg/dL (ağır <1,0–1,5 mg/dL); Hiperfosfatemi >4,5 mg/dL.',
    diagnosticThresholdsEn: 'Hypophosphatemia <2.5 mg/dL (severe <1.0–1.5 mg/dL); Hyperphosphatemia >4.5 mg/dL.',
    therapeuticTargetsTr: 'Yeniden beslenme (refeeding) döneminde normal aralıkta tutulması ve düşüşlerin günlük takiple erken replase edilmesi.',
    therapeuticTargetsEn: 'Keep within reference range during nutritional rehabilitation (monitor daily in high-risk refeeding).',
    criticalValuesTr: '<1,0 mg/dL (<0,32 mmol/L — akut solunum kası yetmezliği, rabdomiyoliz, kalp yetmezliği ve konfüzyon/koma riski).',
    criticalValuesEn: '<1.0 mg/dL (<0.32 mmol/L — life-threatening risk of respiratory failure, rhabdomyolysis, arrhythmia, and encephalopathy).',
    highCausesTr: ['Böbrek yetmezliği, hipoparatiroidi, D vitamini toksisitesi, rabdomiyoliz (NMS)'],
    highCausesEn: ['CKD/AKI, hypoparathyroidism, rhabdomyolysis (NMS)'],
    lowCausesTr: ['Refeeding sendromu (anoreksiya nervoza ve alkolizmde yeniden beslenmenin ilk 2–5 günü)', 'DKA tedavisi, hiperparatiroidi (lityum), kronik alkolizm, respiratuvar alkaloz (panik hiperventilasyon)'],
    lowCausesEn: ['Refeeding syndrome (anorexia nervosa / severe AUD during days 1–5 of nutrition)', 'Respiratory alkalosis (hyperventilation), alcohol withdrawal, DKA insulin shift, hyperparathyroidism'],
    psychiatricManifestationsTr: 'Ağır hipofosfatemi deliryum, kas güçsüzlüğü, parestezi, rabdomiyoliz ve kardiyopulmoner çöküşe yol açabilir; anoreksiya nervoza yatışlarında ölümcül refeeding sendromunun ana belirtecidir.',
    psychiatricManifestationsEn: 'Hallmark indicator of refeeding syndrome in anorexia nervosa; severe drops cause delirium, weakness, and cardiopulmonary failure.',
    psychopharmacologyImpactTr: 'Panik atakta akut hiperventilasyon fosfatı hızla hücre içine sokarak geçici belirgin hipofosfatemi yapabilir; lityuma bağlı hiperparatiroidide de hafif düşüş görülebilir.',
    psychopharmacologyImpactEn: 'Acute panic hyperventilation shifts phosphate intracellularly; check phosphate alongside K⁺ and Mg²⁺ during refeeding and withdrawal.',
    preanalyticalFactorsTr: ['Karbonhidratlı öğün sonrası insülin salınımı fosfatı düşürür; hemoliz ise fosfatı yalancı artırır'],
    preanalyticalFactorsEn: ['Postprandial insulin lowers serum phosphate; hemolysis falsely elevates it'],
    monitoringFrequencyTr: 'Anoreksiya nervoza veya ağır alkolizm yeniden beslenme ilk haftasında günlük (K⁺ ve Mg²⁺ ile birlikte).',
    monitoringFrequencyEn: 'Daily during the first week of refeeding in anorexia nervosa or severe malnutrition.',
    nextClinicalStepsTr: ['Refeeding riskinde profilaktik tiamin + yavaş kalori artışı ve erken fosfat replasmanı uygulayın'],
    nextClinicalStepsEn: ['Prevent refeeding syndrome with thiamine, cautious caloric advancement, and prompt phosphate repletion'],
    clinicalPearlsTr: [
      'Anoreksiya nervoza hastasında yatış anında fosfat normal görünse bile beslenme başladıktan sonraki 48–72 saatte hızla çökebilir — takip şarttır.'
    ],
    clinicalPearlsEn: [
      'A normal admission phosphate in anorexia nervosa does not protect against a precipitous drop 48–72 hours into refeeding.'
    ],
    connections: [
      buildLabAtlasLink('magnesium', 'magnezyum', 'magnesium', 'Magnezyum', 'Magnesium'),
      buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'Potasyum', 'Potassium')
    ],
    references: [
      'da Silva JSV, et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract. 2020;35(2):178-195.'
    ]
  }),

  // 36. Chloride
  buildEntry({
    id: 'chloride',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'mmol/L = mEq/L',
    unitsAndConversionEn: 'mmol/L = mEq/L',
    referenceIntervalsTr: 'Yetişkin: ~98–107 mmol/L.',
    referenceIntervalsEn: 'Adult: ~98–107 mmol/L.',
    diagnosticThresholdsTr: 'Hipokloremi <98 mmol/L; Hiperkloremi >107 mmol/L (sodyum ve bikarbonatla anyon açığı içinde yorumlanır).',
    diagnosticThresholdsEn: 'Hypochloremia <98 mmol/L; Hyperchloremia >107 mmol/L (interpret alongside Na⁺ and HCO₃⁻).',
    therapeuticTargetsTr: 'Asit-baz ve sıvı dengesinin sağlanması.',
    therapeuticTargetsEn: 'Restore acid-base and volume equilibrium.',
    criticalValuesTr: '<80 mmol/L veya >120 mmol/L (ciddi asit-baz/elektrolit bozukluğu).',
    criticalValuesEn: '<80 mmol/L or >120 mmol/L.',
    highCausesTr: ['Non-anyon açıklı metabolik asidoz (topiramat/zonisamid karbonik anhidraz inhibisyonu, diyare)', 'İzotonik %0,9 NaCl infüzyonu, dehidratasyon', 'Lityum/bromür interferansı (bazı eski analizörlerde psödohiperkloremi)'],
    highCausesEn: ['Non-anion-gap metabolic acidosis (topiramate/zonisamide, diarrhea)', 'Normal saline resuscitation', 'Renal tubular acidosis'],
    lowCausesTr: ['Tekrarlayan kusma (bulimia/anoreksiya çıkarma alt tipi)', 'Loop/tiyazid diüretikler, kronik respiratuvar asidoz kompanzasyonu, SIADH'],
    lowCausesEn: ['Surreptitious vomiting (eating disorders)', 'Loop/thiazide diuretics, SIADH, chronic respiratory acidosis'],
    psychiatricManifestationsTr: 'Bulimia nervozada gizli kusma hipokloremik hipokalemik metabolik alkaloz (düşük Cl⁻ + yüksek HCO₃⁻) tablosu oluşturur.',
    psychiatricManifestationsEn: 'Hypochloremic metabolic alkalosis is a biochemical hallmark of self-induced vomiting in bulimia/anorexia nervosa.',
    psychopharmacologyImpactTr: 'Topiramat ve zonisamid hiperkloremik non-anyon açıklı metabolik asidoz yapabilir; anyon açığı hesabının zorunlu bileşenidir.',
    psychopharmacologyImpactEn: 'Topiramate and zonisamide induce hyperchloremic non-anion-gap acidosis; also essential for calculating anion gap.',
    preanalyticalFactorsTr: ['Bromür/salisilat bazı analizörlerde klorürü yalancı yükseltebilir'],
    preanalyticalFactorsEn: ['Bromide or salicylate interference on select analyzers'],
    monitoringFrequencyTr: 'Temel metabolik panel içinde.',
    monitoringFrequencyEn: 'Included in basic metabolic panel.',
    nextClinicalStepsTr: ['Anyon açığı hesaplayın; düşük Cl⁻ + yüksek HCO₃⁻ + düşük K⁺ varsa yeme bozukluğu/kusma açısından değerlendirin'],
    nextClinicalStepsEn: ['Compute anion gap; evaluate for vomiting/diuretics if hypochloremic alkalosis is present'],
    clinicalPearlsTr: [
      'Normal sodyumla birlikte düşük klorür ve yüksek bikarbonat görülmesi gizli kusmanın güçlü bir ipucudur.'
    ],
    clinicalPearlsEn: [
      'Low chloride paired with elevated bicarbonate strongly points to gastric acid loss from recurrent vomiting.'
    ],
    connections: [
      buildMedCalcLink('anion-gap', 'anyon-acigi', 'serum-anion-gap', 'Anyon Açığı Hesaplayıcı', 'Anion Gap Calculator'),
      buildLabAtlasLink('bicarbonate', 'bikarbonat', 'bicarbonate', 'Bikarbonat', 'Bicarbonate')
    ],
    references: [
      'Kraut JA, Madias NE. Clin J Am Soc Nephrol. 2007;2(1):162-174.'
    ]
  }),

  // 37. Bicarbonate
  buildEntry({
    id: 'bicarbonate',
    sampleSpecimenTr: 'Venöz serum/plazma (total CO₂) veya arteriyel/venöz kan gazı (HCO₃⁻)',
    sampleSpecimenEn: 'Venous serum/plasma (total CO₂) or arterial/venous blood gas',
    unitsAndConversionTr: 'mmol/L = mEq/L',
    unitsAndConversionEn: 'mmol/L = mEq/L',
    referenceIntervalsTr: 'Yetişkin: ~22–28 / 29 mmol/L.',
    referenceIntervalsEn: 'Adult: ~22–28 / 29 mmol/L.',
    diagnosticThresholdsTr: '<22 mmol/L metabolik asidoz (veya kronik respiratuvar alkaloz kompanzasyonu); >29 mmol/L metabolik alkaloz (veya kronik hiperkapni kompanzasyonu).',
    diagnosticThresholdsEn: '<22 mmol/L suggests metabolic acidosis or respiratory alkalosis compensation; >29 mmol/L suggests metabolic alkalosis or chronic hypercapnia.',
    therapeuticTargetsTr: 'Asit-baz dengesinin stabilizasyonu.',
    therapeuticTargetsEn: 'Stabilize acid-base status.',
    criticalValuesTr: '<10–15 mmol/L veya >40 mmol/L (kan gazı pH ile acil değerlendirme).',
    criticalValuesEn: '<10–15 mmol/L or >40 mmol/L (obtain immediate blood gas pH).',
    highCausesTr: ['Kusma / nazogastrik drenaj, diüretikler (metabolik alkaloz)', 'Kronik KOAH / OSAS obezite hipoventilasyonu (respiratuvar asidoz kompanzasyonu)'],
    highCausesEn: ['Vomiting/purging, diuretics', 'Chronic hypercapnia (COPD, obesity hypoventilation, severe OSA)'],
    lowCausesTr: ['Yüksek anyon açıklı asidoz (DKA, laktik asidoz, alkol ketoasidozu, salisilat/metanol/etilen glikol aşırı dozu)', 'Topiramat / zonisamid / asetazolamid (non-anyon açıklı asidoz), diyare, panik hiperventilasyon'],
    lowCausesEn: ['High-anion-gap acidosis (DKA, lactic acidosis, alcoholic ketoacidosis, toxic ingestions)', 'Topiramate/zonisamide, severe diarrhea, prolonged hyperventilation'],
    psychiatricManifestationsTr: 'Akut zehirlenmeler, alkol ketoasidozu, DKA, topiramat asidozu ve OSAS hiperkapnisi bu parametre üzerinden kan gazına yönlendirir.',
    psychiatricManifestationsEn: 'Triages toxic ingestions, alcoholic ketoacidosis, DKA, topiramate acidosis, and hypercapnic sleep hypoventilation.',
    psychopharmacologyImpactTr: 'Topiramat bikarbonatı sıklıkla 2–6 mmol/L düşürür; kronik asidoz nefrolitiyazis, osteopeni ve yorgunluk yapabilir. Sedatifler (benzodiazepin/opioid) kronik hiperkapnide CO₂ retansiyonunu ağırlaştırır.',
    psychopharmacologyImpactEn: 'Topiramate commonly induces mild non-anion-gap acidosis; elevated HCO₃⁻ in sedated patients can signal chronic CO₂ retention—avoid high-dose benzodiazepines/opioids.',
    preanalyticalFactorsTr: ['Açık bırakılmış tüpten CO₂ kaçışı bikarbonatı yalancı düşük gösterebilir'],
    preanalyticalFactorsEn: ['Uncapped specimen tubes lose CO₂, falsely lowering measured total CO₂'],
    monitoringFrequencyTr: 'Topiramat başlangıcı ve takibinde; toksikoloji/deliryum/yeme bozukluğunda acil.',
    monitoringFrequencyEn: 'Baseline and periodically on topiramate; urgently in toxicology, delirium, or eating disorders.',
    nextClinicalStepsTr: ['Anion Gap + Albümin düzeltmesi hesaplayın; pH ve pCO₂ ayrımı için venöz/arteriyel kan gazı alın'],
    nextClinicalStepsEn: ['Compute anion gap with albumin correction and obtain blood gas to separate metabolic vs respiratory processes'],
    clinicalPearlsTr: [
      'Ağır uyku apnesi veya KOAH’ı olan bir hastada normalin üzerinde bikarbonat (>28–30 mmol/L) görülürse kronik hiperkapni akla gelmeli ve benzodiazepinlerden kaçınılmalıdır.'
    ],
    clinicalPearlsEn: [
      'Elevated bicarbonate (>28–30 mmol/L) in obese or snoring patients can signal chronic hypercapnic hypoventilation—exercise extreme caution with benzodiazepines and opioids.'
    ],
    connections: [
      buildMedCalcLink('anion-gap', 'anyon-acigi', 'serum-anion-gap', 'Anyon Açığı Hesaplayıcı', 'Anion Gap Calculator'),
      buildLabAtlasLink('chloride', 'klorur', 'chloride', 'Klorür', 'Chloride')
    ],
    references: [
      'Kraut JA, Madias NE. Clin J Am Soc Nephrol. 2007;2(1):162-174.'
    ]
  }),

  // 38. AST
  buildEntry({
    id: 'ast',
    sampleSpecimenTr: 'Serum veya heparinize plazma (hemolizsiz)',
    sampleSpecimenEn: 'Serum or heparinized plasma (non-hemolyzed)',
    unitsAndConversionTr: 'U/L (= IU/L)',
    unitsAndConversionEn: 'U/L (= IU/L)',
    referenceIntervalsTr: 'Yetişkin: ~10–40 U/L (laboratuvar referansına göre).',
    referenceIntervalsEn: 'Adult: ~10–40 U/L (assay-dependent).',
    diagnosticThresholdsTr: 'Hafif <3×ULN; Orta 3–10×ULN; Belirgin >10–15×ULN; Hy Kanunu DILI riski ALT/AST ≥3×ULN + Bilirubin >2×ULN.',
    diagnosticThresholdsEn: 'Mild <3×ULN; Moderate 3–10×ULN; Marked >10×ULN; Hy’s Law DILI warning if ≥3×ULN with bilirubin >2×ULN.',
    therapeuticTargetsTr: 'Referans aralığı içinde veya psikotrop başlatma sınırları (<2–3×ULN; agomelatinde <3×ULN kesme eşiği).',
    therapeuticTargetsEn: 'Within reference range (or below drug-specific discontinuation thresholds, e.g., <3×ULN for agomelatine).',
    criticalValuesTr: '>500–1.000 U/L (akut iskemik hepatit, parasetamol toksisitesi, akut viral hepatit veya ağır rabdomiyoliz/NMS).',
    criticalValuesEn: '>500–1,000 U/L (acute toxic/ischemic hepatitis, acetaminophen overdose, or massive rhabdomyolysis/NMS).',
    highCausesTr: ['Alkolle ilişkili karaciğer hasarı (sıklıkla AST:ALT ≥2:1 ve AST <300 U/L)', 'Valproat, duloksetin, agomelatin, klorpromazin, klozapin DILI', 'İskelet kası hasarı (NMS, katatoni, ajitasyon, ağır egzersiz, IM enjeksiyon), miyokard hasarı, hemoliz'],
    highCausesEn: ['Alcohol-associated liver injury (often AST:ALT ≥2:1 with AST <300 U/L)', 'Psychotropic DILI (valproate, duloxetine, agomelatine, chlorpromazine)', 'Skeletal muscle injury (NMS, IM injections, intense agitation/exercise), hemolysis'],
    lowCausesTr: ['B6 (piridoksin) eksikliği veya kronik diyaliz (klinik olarak nadir yorumlanır)'],
    lowCausesEn: ['Vitamin B6 deficiency or chronic dialysis (rarely clinically actionable)'],
    psychiatricManifestationsTr: 'Alkol kullanım bozukluğu, yeme bozukluklarında açlık hepatiti ve NMS/fiziksel tespit sonrası kas yıkımının temel belirteçlerindendir.',
    psychiatricManifestationsEn: 'Tracks alcohol-associated liver disease, starvation transaminitis in anorexia nervosa, and muscle injury in NMS.',
    psychopharmacologyImpactTr: 'AST yüksekliği görüldüğünde ALT, GGT, bilirubin ve mutlaka CK kontrol edilerek karaciğer vs kas kaynağı ayırt edilmelidir.',
    psychopharmacologyImpactEn: 'Always check ALT, bilirubin, and CK when AST rises to separate hepatocellular DILI from NMS or agitation-related muscle injury.',
    preanalyticalFactorsTr: ['Hemoliz ve bir önceki gün yoğun egzersiz/IM enjeksiyon AST’yi belirgin yükseltir'],
    preanalyticalFactorsEn: ['Hemolysis, strenuous exercise, and IM antipsychotic injections elevate AST without liver disease'],
    monitoringFrequencyTr: 'Valproat, karbamazepin, duloksetin, agomelatin (3, 6, 12, 24. hafta KÜB kuralı) ve klozapin izleminde.',
    monitoringFrequencyEn: 'Baseline and scheduled intervals on valproate, carbamazepine, agomelatine (weeks 3, 6, 12, 24), and clozapine.',
    nextClinicalStepsTr: ['AST/ALT oranı, FIB-4 ve APRI hesaplayın; yüksekse ALT, ALP, bilirubin, INR ve CK isteyin'],
    nextClinicalStepsEn: ['Compute AST/ALT ratio, FIB-4, and APRI; obtain ALT, ALP, bilirubin, INR, and CK'],
    clinicalPearlsTr: [
      'Ağır ajitasyon veya kas içi haloperidol/olanzapin sonrası izole AST yüksekliğinde karaciğer biyopsisi/ilaç kesmeden önce mutlaka CK kontrol edin.'
    ],
    clinicalPearlsEn: [
      'Check serum CK before diagnosing drug-induced liver injury when AST rises disproportionately after acute agitation or IM injections.'
    ],
    connections: [
      buildMedCalcLink('ast-alt-ratio', 'ast-alt-orani', 'ast-alt-ratio', 'AST/ALT Oranı', 'AST/ALT Ratio'),
      buildMedCalcLink('fib-4', 'fib-4-indeksi', 'fib-4-index', 'FIB-4 İndeksi', 'FIB-4 Index'),
      buildLabAtlasLink('alt', 'alt', 'alt', 'ALT', 'ALT')
    ],
    references: [
      'Chalasani NP, et al. ACG Clinical Guideline: Diagnosis and Management of Idiosyncratic Drug-Induced Liver Injury. Am J Gastroenterol. 2021.'
    ]
  }),

  // 39. ALT
  buildEntry({
    id: 'alt',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'U/L (= IU/L)',
    unitsAndConversionEn: 'U/L (= IU/L)',
    referenceIntervalsTr: 'Laboratuvar aralığı ~10–40 U/L (gerçek sağlıklı üst sınır erkekte ~30–33, kadında ~19–25 U/L kabul eden kılavuzlar vardır).',
    referenceIntervalsEn: 'Lab range ~10–40 U/L (true healthy upper thresholds ~29–33 U/L male, ~19–25 U/L female per ACG/AASLD).',
    diagnosticThresholdsTr: 'Agomelatin KÜB ve genel DILI güvenliğinde >3×ULN (özellikle semptomatik veya bilirubin >2×ULN ile) ilacı kesme eşiğidir.',
    diagnosticThresholdsEn: '>3×ULN (or any elevation with jaundice/symptoms or bilirubin >2×ULN per Hy’s Law) warrants immediate psychotropic discontinuation.',
    therapeuticTargetsTr: 'Normal aralıkta seyir; hafif <2×ULN asemptomatik yükselmelerde yakın takip.',
    therapeuticTargetsEn: 'Within normal reference range; monitor closely if asymptomatic <2–3×ULN.',
    criticalValuesTr: '>500–1.000 U/L (akut hepatoselüler nekroz / ilaç toksisitesi / viral hepatit).',
    criticalValuesEn: '>500–1,000 U/L (acute hepatocellular necrosis; urgent evaluation).',
    highCausesTr: ['MASLD (metabolik yağlı karaciğer — antipsikotik kilo artışı/insülin direnci)', 'İlaca bağlı karaciğer hasarı (agomelatin, valproat, duloksetin, bupropion, klorpromazin, sertralin nadiren)', 'Viral hepatit (HBV/HCV), otoimmün hepatit, parasetamol toksisitesi'],
    highCausesEn: ['MASLD / fatty liver (antipsychotic weight gain / insulin resistance)', 'Psychotropic DILI (agomelatine, valproate, duloxetine, chlorpromazine)', 'Viral hepatitis, autoimmune hepatitis, acetaminophen overdose'],
    lowCausesTr: ['Klinik önemi sınırlıdır'],
    lowCausesEn: ['Generally not clinically significant'],
    psychiatricManifestationsTr: 'Metabolik sendromlu veya alkol/madde kullanım öykülü hastalarda sessiz karaciğer hastalığını taramanın birincil belirtecidir.',
    psychiatricManifestationsEn: 'Primary screen for silent MASLD or viral/drug hepatitis in psychiatric care.',
    psychopharmacologyImpactTr: 'Agomelatin sirozda ve bazal transaminazları >3×ULN olanlarda kontrendikedir; valproat ve duloksetin Child-Pugh B/C veya aktif karaciğer hastalığında kullanılmaz.',
    psychopharmacologyImpactEn: 'Agomelatine is contraindicated in cirrhosis or transaminases >3×ULN; avoid valproate and duloxetine in significant hepatic disease.',
    preanalyticalFactorsTr: ['Obezite bazal ALT’yi hafif artırabilir'],
    preanalyticalFactorsEn: ['Obesity and insulin resistance commonly cause mild chronic ALT elevation'],
    monitoringFrequencyTr: 'Agomelatin: bazal, 3, 6, 12, 24. hafta ve doz artışlarında; valproat/karbamazepin: bazal ve 3–6 ayda bir.',
    monitoringFrequencyEn: 'Agomelatine: baseline and weeks 3, 6, 12, 24; valproate/carbamazepine: baseline and every 3–6 months.',
    nextClinicalStepsTr: ['ALT >3×ULN ise sorumlu ilacı durdurun; viral hepatit serolojisi, batın USG, bilirubin, ALP, INR ve FIB-4 isteyin'],
    nextClinicalStepsEn: ['If >3×ULN, hold suspect drug and check bilirubin, ALP, INR, viral serology, ultrasound, and FIB-4'],
    clinicalPearlsTr: [
      'Ağır anoreksiya nervozada akut beslenme kısıtlaması sırasında transaminazlar 3–10 kat yükselebilir (otofaji/açlık hepatiti) ve güvenli yeniden beslenmeyle geriler.'
    ],
    clinicalPearlsEn: [
      'Severe starvation in anorexia nervosa can markedly elevate ALT/AST (starvation hepatitis), improving with cautious refeeding.'
    ],
    connections: [
      buildMedCalcLink('fib-4', 'fib-4-indeksi', 'fib-4-index', 'FIB-4 İndeksi', 'FIB-4 Index'),
      buildLabAtlasLink('bilirubin', 'bilirubin', 'bilirubin', 'Bilirubin', 'Bilirubin'),
      buildMedPsychLink('chronic-liver-disease', 'kronik-karaciger-hastaligi', 'chronic-liver-disease', 'Kronik Karaciğer Hastalığı', 'Chronic Liver Disease')
    ],
    references: [
      'European Medicines Agency (EMA) Valdoxan / Agomelatine SmPC Liver Monitoring Schedule.',
      'Chalasani NP, et al. ACG DILI Guideline. Am J Gastroenterol. 2021.'
    ]
  }),

  // 40. GGT
  buildEntry({
    id: 'ggt',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'U/L (= IU/L)',
    unitsAndConversionEn: 'U/L (= IU/L)',
    referenceIntervalsTr: 'Erkek: ~10–60 U/L; Kadın: ~7–40 U/L (laboratuvara göre).',
    referenceIntervalsEn: 'Male: ~10–60 U/L; Female: ~7–40 U/L.',
    diagnosticThresholdsTr: 'ALP yüksekliğinin kemik değil hepatobiliyer kaynaklı olduğunu doğrular; alkol taramasında duyarlı fakat özgül değildir.',
    diagnosticThresholdsEn: 'Confirms hepatobiliary origin of elevated ALP; sensitive but non-specific indicator of alcohol or microsomal enzyme induction.',
    therapeuticTargetsTr: 'Alkol kesilmesi veya kolestazın çözülmesiyle kademeli düşüş (yarı ömür ~2–4 hafta).',
    therapeuticTargetsEn: 'Gradual decline over weeks following alcohol abstinence or resolution of cholestasis.',
    criticalValuesTr: 'Tek başına acil panik değeri yoktur.',
    criticalValuesEn: 'No standalone critical value.',
    highCausesTr: ['Kolestaz / safra yolu obstrüksiyonu', 'Kronik alkol kullanımı, MASLD', 'Karbamazepin, fenitoin, fenobarbital (mikrozomal enzim indüksiyonu — tek başına hepatotoksisite anlamına gelmez!)'],
    highCausesEn: ['Cholestasis / biliary obstruction', 'Chronic alcohol exposure, MASLD', 'Carbamazepine, phenytoin, phenobarbital (microsomal induction without hepatocyte necrosis)'],
    lowCausesTr: ['Klinik önemi yoktur'],
    lowCausesEn: ['Not clinically significant'],
    psychiatricManifestationsTr: 'Alkol kullanım bozukluğunun izleminde MCV ve AST/ALT oranı ile birlikte nesnel yardımcı veri sağlar.',
    psychiatricManifestationsEn: 'Supports longitudinal alcohol abstinence monitoring alongside MCV and AST/ALT ratio.',
    psychopharmacologyImpactTr: 'Karbamazepin başlanan hastalarda ALT/bilirubin normalken izole ılımlı GGT yükselmesi genellikle benign CYP/mikrozomal indüksiyonu yansıtır ve ilacı kesmeyi gerektirmez.',
    psychopharmacologyImpactEn: 'Isolated mild GGT elevation with normal ALT/bilirubin on carbamazepine typically reflects benign enzyme induction rather than DILI.',
    preanalyticalFactorsTr: ['Obezite, sigara ve tip 2 diyabet GGT’yi hafif artırabilir'],
    preanalyticalFactorsEn: ['Obesity, smoking, and diabetes mildly elevate GGT'],
    monitoringFrequencyTr: 'Kolestaz şüphesinde (yüksek ALP doğrulaması) veya alkol kullanım bozukluğu takibinde.',
    monitoringFrequencyEn: 'Ordered to clarify elevated ALP or monitor alcohol use disorder.',
    nextClinicalStepsTr: ['İzole GGT yüksekliğinde ALT, ALP, bilirubin ve ilaç/alkol öyküsünü gözden geçirin'],
    nextClinicalStepsEn: ['Correlate isolated GGT elevation with ALT, ALP, bilirubin, and medication/alcohol history'],
    clinicalPearlsTr: [
      'Karbamazepin kullanan hastada izole GGT yüksekliğini hepatotoksisite sanıp tedaviyi kesmeden önce ALT, ALP ve bilirubinin normal olduğunu kontrol edin.'
    ],
    clinicalPearlsEn: [
      'Do not misinterpret isolated asymptomatic GGT elevation on carbamazepine as hepatotoxicity if ALT, ALP, and bilirubin remain normal.'
    ],
    connections: [
      buildLabAtlasLink('alp', 'alp', 'alp', 'ALP', 'ALP'),
      buildLabAtlasLink('ast', 'ast', 'ast', 'AST', 'AST'),
      buildMedCalcLink('ast-alt-ratio', 'ast-alt-orani', 'ast-alt-ratio', 'AST/ALT Oranı', 'AST/ALT Ratio')
    ],
    references: [
      'Whitfield JB. Gamma glutamyl transferase. Crit Rev Clin Lab Sci. 2001.'
    ]
  }),

  // 41. ALP
  buildEntry({
    id: 'alp',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'U/L (= IU/L)',
    unitsAndConversionEn: 'U/L (= IU/L)',
    referenceIntervalsTr: 'Yetişkin: ~35–120 U/L (çocuk/ergen büyüme döneminde fizyolojik olarak çok daha yüksektir!).',
    referenceIntervalsEn: 'Adult: ~35–120 U/L (physiologically much higher in growing children/adolescents).',
    diagnosticThresholdsTr: 'ALP >2×ULN (R-faktörü ≤2) kolestatik karaciğer hasarı paternini işaret eder (GGT ile karaciğer kaynağı doğrulanır).',
    diagnosticThresholdsEn: 'ALP >2×ULN with R-ratio ≤2 indicates cholestatic liver injury (confirm hepatobiliary source via GGT).',
    therapeuticTargetsTr: 'Yaşa uygun referans aralığına dönüş.',
    therapeuticTargetsEn: 'Return to age-appropriate reference range.',
    criticalValuesTr: 'Ağır kolestaz + kolanjit (ateş/sarılık) eşliğinde acil değerlendirme.',
    criticalValuesEn: 'Marked elevation with fever/jaundice warrants urgent biliary evaluation.',
    highCausesTr: ['Kolestatik DILI (klorpromazin, TSA’lar, amoksisilin-klavulanat)', 'Safra taşı / obstrüksiyon, primer biliyer kolanjit', 'Kemik döngüsü artışı (D vitamini eksikliği/osteomalazi, kırık, ergenlik, Paget, gebelik)'],
    highCausesEn: ['Cholestatic DILI (chlorpromazine, TCAs)', 'Biliary obstruction, primary biliary cholangitis', 'High bone turnover (osteomalacia/vitamin D deficiency, adolescent growth, fracture, pregnancy)'],
    lowCausesTr: ['Hipofosfatazya, ağır malnütrisyon, hipotiroidi, Wilson hastalığı'],
    lowCausesEn: ['Hypophosphatasia, severe malnutrition, hypothyroidism, Wilson disease'],
    psychiatricManifestationsTr: 'Klorpromazin başta olmak üzere bazı fenotiyazin ve TSA’ların nadir kolestatik sarılığını saptar; çocuk/ergenlerde kemik büyüme yüksekliği patolojiyle karıştırılmamalıdır.',
    psychiatricManifestationsEn: 'Identifies cholestatic DILI (e.g., chlorpromazine, TCAs); interpret carefully in adolescents due to physiological bone growth.',
    psychopharmacologyImpactTr: 'Kolestatik ilaç reaksiyonu gelişirse sorumlu ilaç kesilmelidir (iyileşme hepatoselüler hasardan daha yavaş sürebilir).',
    psychopharmacologyImpactEn: 'Cholestatic DILI often resolves more slowly than hepatocellular injury after drug discontinuation.',
    preanalyticalFactorsTr: ['Adolesan yaşta ve gebelik 3. trimesterde fizyolojik yükselir; EDTA plazma çelatlama nedeniyle ALP’yi yalancı düşürür'],
    preanalyticalFactorsEn: ['Physiologically high in adolescence and pregnancy; EDTA specimens falsely lower ALP'],
    monitoringFrequencyTr: 'Tam karaciğer paneli içinde.',
    monitoringFrequencyEn: 'Included in comprehensive liver panel.',
    nextClinicalStepsTr: ['Yüksek ALP’de GGT ve 25-OH Vitamin D ile karaciğer vs kemik ayrımı yapın; GGT yüksekse batın USG isteyin'],
    nextClinicalStepsEn: ['Order GGT to distinguish hepatic vs bone origin; obtain abdominal ultrasound if hepatobiliary'],
    clinicalPearlsTr: [
      'Çocuk ve ergen psikiyatrisi hastalarında erişkin referans aralığına göre yüksek görünen ALP çoğunlukla normal pubertal kemik büyümesidir.'
    ],
    clinicalPearlsEn: [
      'Elevated ALP relative to adult reference ranges in children and adolescents is usually normal pubertal bone growth.'
    ],
    connections: [
      buildLabAtlasLink('ggt', 'ggt', 'ggt', 'GGT', 'GGT'),
      buildLabAtlasLink('vitamin-d', 'd-vitamini-25-oh', '25-oh-vitamin-d', '25-OH Vitamin D', '25-OH Vitamin D')
    ],
    references: [
      'Chalasani NP, et al. ACG DILI Guideline. Am J Gastroenterol. 2021.'
    ]
  }),

  // 42. Bilirubin
  buildEntry({
    id: 'bilirubin',
    sampleSpecimenTr: 'Serum veya heparinize plazma (ışıktan korunmuş)',
    sampleSpecimenEn: 'Serum or heparinized plasma (protected from light)',
    unitsAndConversionTr: 'mg/dL veya µmol/L | mg/dL × 17,104 = µmol/L',
    unitsAndConversionEn: 'mg/dL or µmol/L | mg/dL × 17.104 = µmol/L',
    referenceIntervalsTr: 'Total bilirubin: ~0,2–1,2 mg/dL (3–21 µmol/L); Direkt (konjuge): <0,3 mg/dL.',
    referenceIntervalsEn: 'Total bilirubin: ~0.2–1.2 mg/dL (3–21 µmol/L); Direct: <0.3 mg/dL.',
    diagnosticThresholdsTr: 'Skleral ikter genellikle >2,5–3,0 mg/dL’de belirginleşir; Child-Pugh puanlaması: <2 (1 p), 2–3 (2 p), >3 mg/dL (3 p). Hy Kanunu: ALT ≥3×ULN + Total Bilirubin >2×ULN.',
    diagnosticThresholdsEn: 'Clinical jaundice ~2.5–3.0 mg/dL; Child-Pugh cutoffs: <2 (1 pt), 2–3 (2 pts), >3 mg/dL (3 pts). Hy’s Law: ALT ≥3×ULN + Bilirubin >2×ULN.',
    therapeuticTargetsTr: 'Normal aralık (<1,2 mg/dL; Gilbert sendromunda hafif indirekt yükseklik benigndir).',
    therapeuticTargetsEn: 'Within reference range (mild fluctuating unconjugated elevation in Gilbert syndrome is benign).',
    criticalValuesTr: 'Yetişkinde >10–15 mg/dL (ağır hepatoselüler yetmezlik / kolestaz) veya Hy Kanunu pozitif DILI.',
    criticalValuesEn: '>10–15 mg/dL or Hy’s Law positive DILI (urgent hepatology evaluation).',
    highCausesTr: ['İndirekt ağırlıklı: Gilbert sendromu (açlık/stresle artar), hemoliz', 'Direkt ağırlıklı: Hepatoselüler yetmezlik / siroz, biliyer obstrüksiyon, ilaç ilişkili kolestatik/mikst DILI'],
    highCausesEn: ['Unconjugated: Gilbert syndrome (worsens with fasting/stress), hemolysis', 'Conjugated: Cirrhosis, biliary obstruction, DILI (chlorpromazine, valproate, duloxetine)'],
    lowCausesTr: ['Klinik önemi yoktur'],
    lowCausesEn: ['Not clinically significant'],
    psychiatricManifestationsTr: 'Açlık veya yeme bozukluğu dönemlerinde Gilbert sendromlu hastalarda hafif indirekt bilirubin artışı sık görülür; dekompanse sirozda ise yüksek bilirubin hepatik ensefalopatiye eşlik eder.',
    psychiatricManifestationsEn: 'Fasting/caloric restriction unmasks benign Gilbert unconjugated hyperbilirubinemia; conjugated elevation in cirrhosis accompanies hepatic encephalopathy.',
    psychopharmacologyImpactTr: 'Transaminaz ≥3×ULN ile birlikte bilirubin >2×ULN (Hy Kanunu) gelişmesi ölümcül DILI habercisidir ve sorumlu psikotropun acilen kesilmesini gerektirir.',
    psychopharmacologyImpactEn: 'Hy’s Law (ALT ≥3×ULN + Total Bilirubin >2×ULN without cholestasis) signals high risk of acute liver failure—stop offending psychotropics immediately.',
    preanalyticalFactorsTr: ['Güneş ışığına maruziyet bilirubini hızla parçalar', 'Açlık Gilbert sendromunda indirekt bilirubini artırır'],
    preanalyticalFactorsEn: ['Light exposure degrades bilirubin; fasting raises unconjugated bilirubin in Gilbert syndrome'],
    monitoringFrequencyTr: 'Child-Pugh evrelemesinde, LFT bozukluğunda ve bazal psikotrop karaciğer taramasında.',
    monitoringFrequencyEn: 'Baseline liver panel, Child-Pugh staging, and whenever transaminases rise.',
    nextClinicalStepsTr: ['Direkt/indirekt fraksiyon ayırın; ALT ≥3×ULN + Bilirubin >2×ULN ise ilacı derhal kesin ve hepatolojiye yönlendirin'],
    nextClinicalStepsEn: ['Fractionate into direct/indirect bilirubin; act urgently on Hy’s Law criteria'],
    clinicalPearlsTr: [
      'Asemptomatik genç bir hastada transaminazlar, ALP ve albümin tamamen normalken total bilirubinin 1,5–2,8 mg/dL (ağırlıklı indirekt) olması sıklıkla benign Gilbert sendromudur.'
    ],
    clinicalPearlsEn: [
      'Isolated mild unconjugated hyperbilirubinemia (1.5–2.8 mg/dL) with normal ALT, AST, ALP, and albumin usually represents benign Gilbert syndrome.'
    ],
    connections: [
      buildMedCalcLink('child-pugh', 'child-pugh-skoru', 'child-pugh-classification', 'Child-Pugh Hesaplayıcı', 'Child-Pugh Calculator'),
      buildLabAtlasLink('alt', 'alt', 'alt', 'ALT', 'ALT'),
      buildMedPsychLink('hepatic-encephalopathy', 'hepatik-ensefalopati', 'hepatic-encephalopathy', 'Hepatik Ensefalopati', 'Hepatic Encephalopathy')
    ],
    references: [
      'Reuben A. Hy’s law. Hepatology. 2004;39(2):574-578.',
      'Pugh RN, et al. Br J Surg. 1973;60(8):646-649.'
    ]
  }),

  // 43. Albumin
  buildEntry({
    id: 'albumin',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'g/dL veya g/L | g/dL × 10 = g/L',
    unitsAndConversionEn: 'g/dL or g/L | g/dL × 10 = g/L',
    referenceIntervalsTr: 'Yetişkin: ~3,5–5,0 g/dL (35–50 g/L).',
    referenceIntervalsEn: 'Adult: ~3.5–5.0 g/dL (35–50 g/L).',
    diagnosticThresholdsTr: 'Hipoalbüminemi <3,5 g/dL; Child-Pugh puanlaması: >3,5 (1 p), 2,8–3,5 (2 p), <2,8 g/dL (3 p).',
    diagnosticThresholdsEn: 'Hypoalbuminemia <3.5 g/dL; Child-Pugh cutoffs: >3.5 (1 pt), 2.8–3.5 (2 pts), <2.8 g/dL (3 pts).',
    therapeuticTargetsTr: 'Altta yatan inflamasyon, nefrotik kayıp veya karaciğer sentez bozukluğunun kontrolü.',
    therapeuticTargetsEn: 'Address underlying inflammation, hepatic dysfunction, or protein loss.',
    criticalValuesTr: '<1,5–2,0 g/dL (ağır anazarka, yüksek serbest ilaç toksisitesi riski).',
    criticalValuesEn: '<1.5–2.0 g/dL (severe anasarca and markedly elevated unbound drug fractions).',
    highCausesTr: ['Dehidratasyon / hemokonsantrasyon'],
    highCausesEn: ['Hemoconcentration / volume depletion'],
    lowCausesTr: ['Kronik karaciğer sirozu (sentez azalması)', 'Sistemik inflamasyon (negatif akut faz reaktanı)', 'Nefrotik sendrom, protein kaybettiren enteropati, ileri malnütrisyon'],
    lowCausesEn: ['Cirrhosis (impaired hepatic synthesis)', 'Systemic inflammation (negative acute-phase reactant)', 'Nephrotic syndrome, severe malnutrition'],
    psychiatricManifestationsTr: 'Anoreksiya nervozada albümin ileri evreye kadar şaşırtıcı biçimde normal kalabilir; düşmesi ağır komplikasyon veya eşlik eden enfeksiyon/inflamasyon işaretidir.',
    psychiatricManifestationsEn: 'Albumin often remains preserved in uncomplicated anorexia nervosa; a drop indicates severe medical decompensation or inflammation.',
    psychopharmacologyImpactTr: 'Valproat ~%90 albümine bağlanır! Hipoalbüminemide (<3,0 g/dL) total serum valproat "normal/düşük" görünse bile farmakolojik olarak aktif SERBEST valproat toksik düzeyde olabilir. Ayrıca düzeltilmiş kalsiyum ve Figge anyon açığını doğrudan etkiler.',
    psychopharmacologyImpactEn: 'Valproate is ~90% albumin-bound: hypoalbuminemia increases the free pharmacologically active valproate fraction, causing toxicity even at "normal" total levels.',
    preanalyticalFactorsTr: ['Ayakta pozisyon ve uzun turnike albümini hafif yükseltir; gebelikte hemodilüsyonla düşer'],
    preanalyticalFactorsEn: ['Supine vs upright posture and IV dilution slightly shift concentration'],
    monitoringFrequencyTr: 'Karaciğer paneli, valproat TDM yorumu ve yaşlı/kırılgan hastalarda.',
    monitoringFrequencyEn: 'Included in liver panels; essential when interpreting valproate levels, total calcium, or anion gap.',
    nextClinicalStepsTr: ['Hipoalbüminemide total kalsiyumu Payne, anyon açığını Figge ile düzeltin ve valproat alıyorsa serbest valproat isteyin'],
    nextClinicalStepsEn: ['Apply Payne Ca and Figge anion-gap corrections; obtain unbound valproate if on VPA'],
    clinicalPearlsTr: [
      'Hipoalbüminemik yaşlı bir hastada total valproat 65 µg/mL iken sedasyon/tremor/ensefalopati varsa serbest valproat toksisitesinden şüphelenin!'
    ],
    clinicalPearlsEn: [
      'If a hypoalbuminemic patient develops sedation, tremor, or encephalopathy at a "therapeutic" total valproate of 65 µg/mL, check unbound valproate!'
    ],
    connections: [
      buildLabAtlasLink('valproate', 'valproat-duzeyi', 'valproate-level', 'Valproat TDM', 'Valproate TDM'),
      buildMedCalcLink('corrected-calcium', 'duzeltilmis-kalsiyum', 'albumin-corrected-calcium', 'Düzeltilmiş Kalsiyum', 'Corrected Calcium'),
      buildMedCalcLink('child-pugh', 'child-pugh-skoru', 'child-pugh-classification', 'Child-Pugh', 'Child-Pugh')
    ],
    references: [
      'Dasgupta A. Usefulness of monitoring free (unbound) concentrations of therapeutic drugs in patient management. Clin Chim Acta. 2007.'
    ]
  }),

  // 44. INR
  buildEntry({
    id: 'inr',
    sampleSpecimenTr: 'Sitratlı plazma (mavi kapak — tam dolum oranı kritik)',
    sampleSpecimenEn: 'Citrated plasma (light-blue top; strict fill volume required)',
    unitsAndConversionTr: 'Oransal birim (boyutsuz) — standardize Protrombin Zamanı oranı',
    unitsAndConversionEn: 'Dimensionless ratio (standardized Prothrombin Time)',
    referenceIntervalsTr: 'Antikoagülan almayan sağlıklı yetişkin: ~0,8–1,1 / 1,2.',
    referenceIntervalsEn: 'Healthy non-anticoagulated adult: ~0.8–1.1 / 1.2.',
    diagnosticThresholdsTr: 'Karaciğer yetmezliği olmadan INR >1,5 koagülopati; Child-Pugh puanlaması: <1,7 (1 p), 1,7–2,2 (2 p), >2,2 (3 p).',
    diagnosticThresholdsEn: 'INR >1.5 indicates coagulopathy; Child-Pugh cutoffs: <1.7 (1 pt), 1.7–2.2 (2 pts), >2.2 (3 pts).',
    therapeuticTargetsTr: 'Varfarin altında çoğu endikasyonda 2,0–3,0 (mekanik kapaklarda 2,5–3,5).',
    therapeuticTargetsEn: 'Typical warfarin therapeutic target 2.0–3.0 (2.5–3.5 for select mechanical valves).',
    criticalValuesTr: '>4,5–5,0 (veya aktif kanama eşliğinde herhangi bir yükselme — acil müdahale).',
    criticalValuesEn: '>4.5–5.0 (or any elevation with active bleeding—urgent evaluation).',
    highCausesTr: ['Varfarin tedavisi + CYP2C9 inhibisyonu (fluvoksamin, fluoksetin)', 'Akut/kronik karaciğer yetmezliği (sentetik disfonksiyon)', 'Vitamin K eksikliği, DİK'],
    highCausesEn: ['Warfarin (amplified by CYP2C9 inhibitors such as fluvoxamine or fluoxetine)', 'Acute/chronic hepatic failure', 'Vitamin K deficiency, DIC'],
    lowCausesTr: ['Karbamazepin veya St. John’s wort (CYP2C9/3A4 indüksiyonu ile varfarin etkisini azaltıp INR’yi düşürür — tromboz riski!)'],
    lowCausesEn: ['Carbamazepine or St. John’s wort inducing warfarin metabolism (lowering INR and risking thrombosis)'],
    psychiatricManifestationsTr: 'Akut DILI veya alkolik hepatitte INR’nin hızla uzaması karaciğer yetmezliğine gidişin en kritik habercisidir.',
    psychiatricManifestationsEn: 'Rising INR in acute hepatitis/DILI is an ominous sign of impending acute liver failure.',
    psychopharmacologyImpactTr: 'Fluoksetin ve fluvoksamin varfarin klirensini inhibe ederek INR’yi ve kanama riskini yükseltir; karbamazepin ise INR’yi düşürür. Ek olarak tüm SSRI’lar trombosit agregasyonunu azaltarak INR aynı kalsa bile kanama riskini artırır.',
    psychopharmacologyImpactEn: 'Fluvoxamine and fluoxetine inhibit warfarin clearance (raising INR); carbamazepine lowers INR; SSRIs additionally raise bleeding risk independently of INR.',
    preanalyticalFactorsTr: ['Yetersiz doldurulmuş sitrat tüpü INR’yi yalancı yüksek çıkarır'],
    preanalyticalFactorsEn: ['Underfilled citrate tubes falsely prolong PT/INR'],
    monitoringFrequencyTr: 'Varfarin alan hastalarda psikotrop başlangıç/doz değişimi/kesilmesinden 5–7 gün sonra; akut hepatitte günlük.',
    monitoringFrequencyEn: '5–7 days after starting, adjusting, or stopping interacting psychotropics on warfarin; urgently in acute liver injury.',
    nextClinicalStepsTr: ['Varfarin + psikotrop etkileşiminde antikoagülan kliniğiyle INR takibi planlayın; akut LFT yüksekliğinde INR >1,5 ise acil yatış/hepatoloji'],
    nextClinicalStepsEn: ['Schedule INR recheck when adjusting psychotropics with warfarin; urgent care if acute liver injury raises INR >1.5'],
    clinicalPearlsTr: [
      'Sertralin ve sitalopram/essitalopram varfarine göre CYP2C9 etkileşimi düşük olsa da trombosit serotonin etkisinden dolayı ek kanama izlemi gerektirir.'
    ],
    clinicalPearlsEn: [
      'Even psychotropics with minimal CYP2C9 inhibition (sertraline, citalopram) add antiplatelet bleeding risk when combined with anticoagulants.'
    ],
    connections: [
      buildMedCalcLink('child-pugh', 'child-pugh-skoru', 'child-pugh-classification', 'Child-Pugh Hesaplayıcı', 'Child-Pugh Calculator'),
      buildLabAtlasLink('bilirubin', 'bilirubin', 'bilirubin', 'Bilirubin', 'Bilirubin')
    ],
    references: [
      'Holbrook AM, et al. Systematic overview of warfarin and its drug and food interactions. Arch Intern Med. 2005.'
    ]
  }),

  // 45. CRP
  buildEntry({
    id: 'crp',
    sampleSpecimenTr: 'Serum veya heparinize plazma',
    sampleSpecimenEn: 'Serum or heparinized plasma',
    unitsAndConversionTr: 'mg/L veya mg/dL | mg/dL × 10 = mg/L',
    unitsAndConversionEn: 'mg/L or mg/dL | mg/dL × 10 = mg/L',
    referenceIntervalsTr: 'Standart CRP genellikle <5 mg/L (<0,5 mg/dL).',
    referenceIntervalsEn: 'Standard CRP typically <5 mg/L (<0.5 mg/dL).',
    diagnosticThresholdsTr: 'Klozapin miyokarditi sürveyans eşiği: CRP >50–100 mg/L (özellikle ilk 4–8 haftada troponin I/T artışı, ateş veya taşikardi ile birlikte — yerel klozapin protokolüne göre).',
    diagnosticThresholdsEn: 'Clozapine myocarditis surveillance alarm: CRP >50–100 mg/L during early titration (especially with elevated troponin, fever, or tachycardia).',
    therapeuticTargetsTr: 'Akut enfeksiyon veya inflamatuar durumun çözülmesiyle normale dönüş.',
    therapeuticTargetsEn: 'Return toward <5 mg/L with resolution of infection or inflammation.',
    criticalValuesTr: '>100 mg/L (belirgin bakteriyel enfeksiyon, klozapin miyokarditi/seroziti veya ağır sistemik inflamasyon açısından acil değerlendirme).',
    criticalValuesEn: '>100 mg/L (urgent evaluation for serious infection, clozapine myocarditis/serositis, or severe inflammation).',
    highCausesTr: ['Akut/kronik bakteriyel ve viral enfeksiyonlar', 'Klozapin kaynaklı miyokardit, perikardit veya ateşli inflamasyon (ilk 4–8 hafta)', 'Otoimmün hastalıklar, doku hasarı, obezite (hafif kronik yükseklik)'],
    highCausesEn: ['Bacterial/viral infections (common delirium trigger)', 'Clozapine-induced myocarditis or serositis (weeks 1–8)', 'Autoimmune flares, trauma, obesity (mild)'],
    lowCausesTr: ['Normal değer (<5 mg/L) düşük inflamasyonu yansıtır'],
    lowCausesEn: ['Normal low values exclude major acute-phase inflammation'],
    psychiatricManifestationsTr: 'Deliryumda gizli enfeksiyon taramasında ve kronik düşük dereceli inflamasyon-depresyon araştırmalarında ölçülür.',
    psychiatricManifestationsEn: 'Key screen for occult infection in delirium; also studied in inflammation-associated depression (observational research).',
    psychopharmacologyImpactTr: 'Klozapin başlangıcının ilk 4–8 haftasında haftalık CRP + Troponin izlemi ölümcül miyokarditi yakalamada hayat kurtarıcıdır! Ayrıca sistemik inflamasyon (yüksek CRP/IL-6) CYP1A2’yi baskılayarak enfeksiyon sırasında klozapin düzeyini TOKSIK seviyeye fırlatabilir!',
    psychopharmacologyImpactEn: 'Mandatory alongside troponin during weeks 1–4 of clozapine titration; moreover, acute inflammation (elevated CRP) suppresses CYP1A2 and can spike clozapine levels to toxicity!',
    preanalyticalFactorsTr: ['CRP düzeyi klozapin titrasyonunda ateş/semptom başlamadan 1–2 gün önce yükselmeye başlayabilir'],
    preanalyticalFactorsEn: ['CRP often rises 24–48 h before troponin peak in clozapine myocarditis'],
    monitoringFrequencyTr: 'Klozapin ilk 4–6 hafta haftalık (Troponin ile); ateş/deliryum/enfeksiyon şüphesinde hemen.',
    monitoringFrequencyEn: 'Weekly with troponin for first 4–6 weeks of clozapine titration; promptly in delirium or suspected infection.',
    nextClinicalStepsTr: ['Klozapinde CRP >50–100 mg/L veya troponin yükselirse EKO/kardiyoloji konsültasyonu ve protokol gereği klozapini bekletme; ayrıca akut enfeksiyonda klozapin TDM kontrolü'],
    nextClinicalStepsEn: ['If on clozapine and CRP >50–100 mg/L or troponin rises, hold/consult cardiology immediately; during acute infection, check clozapine serum levels'],
    clinicalPearlsTr: [
      'Pnömoni veya idrar yolu enfeksiyonu geçiren klozapin hastasında yükselen CRP, CYP1A2 inhibisyonunun işaretidir — klozapin düzeyi 2–3 kat artabileceğinden geçici doz azaltımı ve TDM gerekir.'
    ],
    clinicalPearlsEn: [
      'Infection/inflammation (rising CRP) downregulates CYP1A2 and precipitates acute clozapine toxicity—monitor clozapine levels and consider temporary dose reduction during severe infection.'
    ],
    connections: [
      buildLabAtlasLink('clozapine', 'klozapin-duzeyi', 'clozapine-level', 'Klozapin TDM', 'Clozapine TDM'),
      buildLabAtlasLink('esr', 'sedimentasyon-esr', 'esr', 'ESR / Sedim', 'ESR'),
      buildMedPsychLink('systemic-inflammation-depression', 'sistemik-inflamasyon-depresyon', 'systemic-inflammation-depression', 'Sistemik İnflamasyon & Depresyon', 'Systemic Inflammation & Depression')
    ],
    references: [
      'Ronaldson KJ, et al. Clinical course and analysis of ten fatal cases of clozapine-induced myocarditis and comparison with 66 surviving cases. Schizophr Res. 2011.',
      'Clark SR, et al. Elevated clozapine levels associated with infection: A systematic review. Schizophr Res. 2018.'
    ]
  }),

  // 46. ESR
  buildEntry({
    id: 'esr',
    sampleSpecimenTr: 'Sitratlı tam kan (Westergren yöntemi — oda sıcaklığında hızlı işlenmeli)',
    sampleSpecimenEn: 'Citrated whole blood (Westergren method; process promptly)',
    unitsAndConversionTr: 'mm/saat (mm/h)',
    unitsAndConversionEn: 'mm/hour',
    referenceIntervalsTr: 'Yaklaşık üst sınır formülü: Erkek ≈ Yaş/2; Kadın ≈ (Yaş + 10)/2 (genellikle <15–20 mm/saat genç yetişkinlerde).',
    referenceIntervalsEn: 'Approximate upper limit: Male ≈ Age/2; Female ≈ (Age + 10)/2 (generally <15–20 mm/h in young adults).',
    diagnosticThresholdsTr: '>50–100 mm/saat değerler dev hücreli arterit (temporal arterit), polimiyaljiya romatika, osteomiyelit, SLE veya multipl miyelomu akla getirir.',
    diagnosticThresholdsEn: '>50–100 mm/h strongly raises concern for giant cell arteritis, PMR, SLE, osteomyelitis, or paraproteinemia.',
    therapeuticTargetsTr: 'İnflamatuar hastalığın tedaviye yanıtıyla yavaş normalizasyon (CRP’den daha geç değişir).',
    therapeuticTargetsEn: 'Gradual normalization over weeks (lags behind CRP).',
    criticalValuesTr: '>100 mm/saat (ciddi altta yatan inflamatuar/neoplastik/enfeksiyöz hastalık araştırması gerektirir).',
    criticalValuesEn: '>100 mm/h (requires prompt evaluation for occult vasculitis, infection, or malignancy).',
    highCausesTr: ['Otoimmün/romatolojik hastalıklar (SLE, vaskülitler), kronik enfeksiyonlar', 'Anemi (eritrosit azalması sedimantasyonu yapay hızlandırır!), gebelik, yaşlılık, malignite'],
    highCausesEn: ['Autoimmune disease (SLE, vasculitis), chronic infection', 'Anemia (falsely speeds sedimentation), pregnancy, advanced age, malignancy'],
    lowCausesTr: ['Polisitemi, orak hücreli anemi, ağır hipofibrinojenemi'],
    lowCausesEn: ['Polycythemia, sickle cell disease, severe hypofibrinogenemia'],
    psychiatricManifestationsTr: 'Yeni başlangıçlı yaşlılık depresyonu/başağrısında temporal arterit veya genç kadında nöropsikiyatrik SLE taramasında CRP ile tamamlayıcıdır.',
    psychiatricManifestationsEn: 'Complements CRP in older-adult headache/depression (temporal arteritis) or neuropsychiatric SLE screening.',
    psychopharmacologyImpactTr: 'Doğrudan psikotrop doz ayarı gerektirmez; ancak akut klozapin miyokarditi takibinde CRP’ye kıyasla çok yavaş yükseldiği için CRP tercih edilir.',
    psychopharmacologyImpactEn: 'Rises too slowly for acute clozapine myocarditis surveillance (use CRP instead).',
    preanalyticalFactorsTr: ['Anemi sedimantasyonu yalancı yükseltir', 'Numune 2 saatten fazla beklerse sonuç düşebilir'],
    preanalyticalFactorsEn: ['Anemia elevates ESR independently of inflammation; delayed analysis lowers ESR'],
    monitoringFrequencyTr: 'Otoimmün/vaskülit veya açıklanamayan sistemik semptom şüphesinde.',
    monitoringFrequencyEn: 'Selective use for autoimmune, vasculitic, or chronic inflammatory evaluation.',
    nextClinicalStepsTr: ['Yüksek ESR’de CRP, CBC (anemi dışlaması), ANA ve klinik odaklı görüntüleme değerlendirin'],
    nextClinicalStepsEn: ['Correlate with CRP, hemoglobin, ANA, and clinical context'],
    clinicalPearlsTr: [
      'SLE hastalarında aktif hastalık döneminde ESR yükselirken CRP’nin şaşırtıcı biçimde normal/düşük kalması klasik bir ayrım ipucudur (enfeksiyon dışı alevlenme lehinedir).'
    ],
    clinicalPearlsEn: [
      'In systemic lupus erythematosus, an elevated ESR with a normal CRP favors lupus flare over bacterial infection.'
    ],
    connections: [
      buildLabAtlasLink('crp', 'crp', 'crp', 'CRP', 'CRP'),
      buildMedPsychLink('autoimmune-diseases', 'otoimmun-hastaliklar', 'autoimmune-diseases', 'Otoimmün Hastalıklar & Psikiyatri', 'Autoimmune Diseases & Psychiatry')
    ],
    references: [
      'Brigden ML. Clinical utility of the erythrocyte sedimentation rate. Am Fam Physician. 1999;60(5):1443-1450.'
    ]
  }),

  // 47. Lithium TDM
  buildEntry({
    id: 'lithium',
    sampleSpecimenTr: 'Serum (düz/kırmızı veya sarı kapak — LİTYUM HEPARİN TÜPÜ KESİNLİKLE KULLANILMAZ!)',
    sampleSpecimenEn: 'Serum (plain/SST tube — NEVER use lithium-heparin tubes!)',
    unitsAndConversionTr: 'mmol/L = mEq/L',
    unitsAndConversionEn: 'mmol/L = mEq/L',
    referenceIntervalsTr: 'Tedavi almayan bireyde ölçülmez (~0 mmol/L).',
    referenceIntervalsEn: 'Not endogenously present (~0 mmol/L off therapy).',
    diagnosticThresholdsTr: 'Toksisite: >1,5 mmol/L hafif-orta; >2,0 mmol/L ciddi toksisite; >2,5–3,5 mmol/L hayatı tehdit eden toksisite (not: kronik toksisitede nörolojik bulgular 1,2–1,5 mmol/L düzeyinde bile gelişebilir!).',
    diagnosticThresholdsEn: 'Toxicity: >1.5 mmol/L mild–moderate; >2.0 mmol/L severe; >2.5–3.5 mmol/L life-threatening (chronic toxicity can present even at 1.2–1.5 mmol/L!).',
    therapeuticTargetsTr: 'Akut mani: 0,8–1,2 mmol/L; İdame (bipolar): 0,6–0,8 mmol/L (genellikle 0,5–0,8; yaşlı hastalarda 0,4–0,7 mmol/L hedeflenir) — KÜB/CANMAT/NICE/Maudsley.',
    therapeuticTargetsEn: 'Acute mania: 0.8–1.2 mmol/L; Bipolar maintenance: 0.6–0.8 mmol/L (often 0.4–0.7 mmol/L in older adults) per CANMAT/NICE/Maudsley.',
    criticalValuesTr: '>1,5 mmol/L (acil doz kesilmesi ve hidrasyon değerlendirmesi); >2,5 mmol/L veya nörolojik toksisite (kaba tremor, ataksi, dizartri, konfüzyon, böbrek yetmezliği) = acil toksikoloji / hemodiyaliz (EXTRIP) değerlendirmesi.',
    criticalValuesEn: '>1.5 mmol/L (urgent medical review, hold dose, hydrate); >2.5 mmol/L or neurotoxicity (ataxia, dysarthria, confusion, AKI) = urgent toxicology / EXTRIP hemodialysis evaluation.',
    highCausesTr: ['Doz aşımı veya yanlış zamanlı (pik) kan alımı', 'Dehidratasyon, kusma/ishal, ateş, düşük tuz diyeti', 'NSAİİ’ler (ibuprofen, naproksen, diklofenak), ACEi/ARB, tiyazid diüretikler, metronidazol, SGLT2i (dehidratasyon)'],
    highCausesEn: ['Overdose or non-trough sampling error', 'Dehydration, vomiting/diarrhea, low-sodium intake', 'NSAIDs, ACE inhibitors/ARBs, thiazide diuretics, metronidazole'],
    lowCausesTr: ['Uyumsuzluk, yetersiz doz', 'Gebelik (GFR artışına bağlı klirens yükselir), yüksek sodyum/kafein/teofilin alımı'],
    lowCausesEn: ['Non-adherence, underdosing', 'Pregnancy (increased GFR), high sodium/caffeine intake'],
    psychiatricManifestationsTr: 'Subterapötik düzey relapsa; toksisite ise önce ince tremorun kaba tremora dönüşümü, bulantı/ishal, ataksi, dizartri, miyoklonus ve deliryuma yol açar.',
    psychiatricManifestationsEn: 'Subtherapeutic levels risk relapse; toxicity evolves from coarse tremor and GI upset to ataxia, dysarthria, confusion, and coma.',
    psychopharmacologyImpactTr: 'Dar terapötik indeks nedeniyle ilaç etkileşimleri (NSAİİ, tiyazid, ACEi/ARB) başlanırken/kesilirken lityum düzeyi sıkı izlenmelidir.',
    psychopharmacologyImpactEn: 'Mandatory drug-interaction vigilance: avoid or closely monitor with NSAIDs, thiazides, and ACEi/ARBs.',
    preanalyticalFactorsTr: ['Lityum-heparin tüpüne kan alınırsa sonuç sahte olarak >3–5 mmol/L çıkar!', 'Akşam dozu sonrası tam 12 saatlik çukur örnek alınmazsa düzey yüksek ölçülür'],
    preanalyticalFactorsEn: ['Lithium-heparin green-top tubes cause massive false toxicity spikes; strictly draw 12 h post-dose trough'],
    tdmTimingAndFormulationTr: 'Kararlı durum: başlangıç veya doz değişiminden 5–7 gün sonra. Kan alımı: son dozdan TAM 12 saat sonra (10–14 saat penceresi), sabah dozu içilmeden önce. Günde tek gece dozu ile bölünmüş doz arasında çukur hedef değerlendirmesinde gece tek doz sonrası 12s örnek biraz daha yüksek görünebilir; uzatılmış salım (SR/CR) formlarda da standart 12s çukur önerilir.',
    tdmTimingAndFormulationEn: 'Steady state: 5–7 days after initiation or dose change. Draw strictly 12 hours post-evening dose (before morning dose). Applies to both IR and extended-release once-daily dosing (note once-daily evening schedules may yield ~10–15% higher 12h trough than divided dosing).',
    monitoringFrequencyTr: 'Başlangıçta stabil olana dek haftalık; stabilizasyon sonrası her 3 ayda bir (ilk yıl) ve sonrasında her 3–6 ayda bir (eGFR, Na, TSH, Ca ile).',
    monitoringFrequencyEn: 'Weekly until stable, every 3 months during year 1, then every 3–6 months (with eGFR, Na⁺, TSH, Ca²⁺).',
    nextClinicalStepsTr: ['>1,5 mmol/L veya nörolojik toksisite bulgularında lityumu durdurun, kreatinin/elektrolit alın, IV izotonik hidrasyon ve gerekirse nefroloji/diyaliz konsültasyonu yapın'],
    nextClinicalStepsEn: ['If >1.5 mmol/L or neurotoxic: hold lithium, check creatinine/electrolytes, hydrate with isotonic saline, and evaluate EXTRIP dialysis criteria if severe'],
    clinicalPearlsTr: [
      'Hasta "kaba tremor, konuşma bozukluğu ve dengesizlik" tarifliyorsa serum lityum düzeyi 1,3 mmol/L bile olsa kronik beyin birikimi nedeniyle toksisite kabul edilip lityum durdurulmalıdır.'
    ],
    clinicalPearlsEn: [
      'Treat the patient, not just the number: ataxia, dysarthria, or coarse tremor on chronic lithium represents neurotoxicity even if serum lithium is only 1.2–1.4 mmol/L.'
    ],
    connections: [
      buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'CKD-EPI 2021 eGFR', 'CKD-EPI 2021 eGFR'),
      buildLabAtlasLink('tsh', 'tsh', 'tsh', 'TSH', 'TSH'),
      buildLabAtlasLink('calcium', 'kalsiyum', 'calcium', 'Kalsiyum', 'Calcium'),
      buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum', 'Prescribing Assistant: Lithium')
    ],
    references: [
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).',
      'Decker BS, et al. Extracorporeal Treatment for Lithium Poisoning: Systematic Review and Recommendations from the EXTRIP Workgroup. Clin J Am Soc Nephrol. 2015.'
    ]
  }),

  // 48. Valproate TDM
  buildEntry({
    id: 'valproate',
    sampleSpecimenTr: 'Serum veya plazma (hipoalbüminemide serbest valproat istenmelidir)',
    sampleSpecimenEn: 'Serum or plasma (request unbound/free valproate in hypoalbuminemia)',
    unitsAndConversionTr: 'µg/mL (= mg/L) veya µmol/L | µg/mL × 6,93 = µmol/L',
    unitsAndConversionEn: 'µg/mL (= mg/L) or µmol/L | µg/mL × 6.93 = µmol/L',
    referenceIntervalsTr: 'Tedavi almayan bireyde ölçülmez.',
    referenceIntervalsEn: 'Not endogenously present.',
    diagnosticThresholdsTr: 'Toksisite olasılığı >120–125 µg/mL üzerinde hızla artar (>150–200 µg/mL ciddi SSS depresyonu, hiperamonyemi, trombositopeni).',
    diagnosticThresholdsEn: 'Toxicity risk escalates above 120–125 µg/mL (>150–200 µg/mL causes CNS depression, hyperammonemia, severe thrombocytopenia).',
    therapeuticTargetsTr: 'Bipolar bozukluk (akut mani / idame): genellikle 50–100 µg/mL (akut manide 80–125 µg/mL aralığına çıkılabilir — AGNP/CANMAT). Serbest (bağlanmamış) valproat hedefi genellikle ~5–15 µg/mL.',
    therapeuticTargetsEn: 'Bipolar mania/maintenance: typically 50–100 µg/mL (up to 80–125 µg/mL in acute mania per AGNP/CANMAT). Unbound target ~5–15 µg/mL.',
    criticalValuesTr: '>125–150 µg/mL (belirgin sedasyon, ataksi, hiperamonyemik ensefalopati veya ciddi pankreatit/hepatotoksisite şüphesinde acil değerlendirme).',
    criticalValuesEn: '>125–150 µg/mL (evaluate urgently for encephalopathy, hyperammonemia, or pancreatitis).',
    highCausesTr: ['Doz fazlalığı, pik zamanda kan alımı', 'Keto-diyet/açlık/aspirin (protein bağlanma yerinden ayırma)', 'Hipoalbüminemide total düzey normal görünürken SERBEST düzey toksik olabilir!'],
    highCausesEn: ['Overdose or non-trough sampling', 'Salicylates/aspirin (displaces VPA from albumin)', 'Hypoalbuminemia (toxic unbound levels despite normal total concentration)'],
    lowCausesTr: ['Karbapenem antibiyotikler (meropenem, ertapenem, imipenem — valproat düzeyini %60–90 ÇÖKERTİR!)', 'Karbamazepin, fenitoin, fenobarbital, rifampisin (UGT/oksidasyon indüksiyonu)', 'Uyumsuzluk'],
    lowCausesEn: ['Carbapenem antibiotics (meropenem, ertapenem—precipitate dramatic 60–90% VPA drop!)', 'Carbamazepine, phenytoin, rifampin (enzyme induction)', 'Non-adherence'],
    psychiatricManifestationsTr: 'Valproat hiperamonyemik ensefalopatisi normal transaminazlara rağmen konfüzyon, letarji ve nöbet artışı yapabilir — "hastalığın alevlenmesi" sanılmamalıdır.',
    psychiatricManifestationsEn: 'Valproate-induced hyperammonemic encephalopathy can cause confusion and lethargy despite completely normal liver transaminases.',
    psychopharmacologyImpactTr: 'Valproat lamotrijin glukuronidasyonunu güçlü inhibe ederek lamotrijin düzeyini ~2 kat artırır (SJS/TEN riski nedeniyle lamotrijin başlangıç/artış dozu yarıya indirilmelidir!). Doğurganlık çağında teratojenite kısıtlamaları (EMA/TİTCK/FDA) zorunludur.',
    psychopharmacologyImpactEn: 'Valproate doubles lamotrigine levels (cut lamotrigine titration doses in half); strictly enforce pregnancy prevention rules.',
    preanalyticalFactorsTr: ['Albümin <3,0 g/dL veya böbrek yetmezliğinde non-lineer protein bağlanması nedeniyle mutlaka serbest valproat istenmelidir'],
    preanalyticalFactorsEn: ['Non-linear protein binding requires unbound valproate measurement in hypoalbuminemia or CKD'],
    tdmTimingAndFormulationTr: 'Kararlı durum: 3–5 gün. Çukur örnek: sabah dozu öncesi (12 saatlik, CR/Chrono tek gece dozunda ise 24 saatlik çukur — genellikle 12–24 saat arası sabah alınır).',
    tdmTimingAndFormulationEn: 'Steady state: 3–5 days. Draw morning trough immediately before next dose (12 h for BID; ~24 h for once-daily ER formulations).',
    monitoringFrequencyTr: 'Titrasyonda 1–2. hafta, idamede 6 ayda bir (CBC/trombosit, AST/ALT, gebelik/metabolik izlemle).',
    monitoringFrequencyEn: 'After titration to steady state, then every 6 months alongside CBC (platelets) and LFTs.',
    nextClinicalStepsTr: ['Valproat altında açıklanamayan konfüzyon/letarji varsa ALT normalken bile plazma AMONYAK düzeyi ölçün', 'Trombosit <100×10⁹/L ise dozu düşürün veya değiştirin'],
    nextClinicalStepsEn: ['Order plasma ammonia for unexplained lethargy/confusion even if transaminases are normal', 'Reduce dose or switch if platelets <100×10⁹/L'],
    clinicalPearlsTr: [
      'Meropenem veya ertapenem başlanan bipolar hastasında valproat düzeyi saatler/günler içinde dibe vurur — karbapenemlerle eş zamanlı kullanımdan kaçınılmalıdır.'
    ],
    clinicalPearlsEn: [
      'Co-administering carbapenem antibiotics rapidly collapses serum valproate concentrations; avoid co-prescription whenever possible.'
    ],
    connections: [
      buildLabAtlasLink('albumin', 'albumin', 'albumin', 'Albümin', 'Albumin'),
      buildLabAtlasLink('platelets', 'trombosit', 'platelets', 'Trombositler', 'Platelets'),
      buildPrescribingLink('valproate', 'Reçeteleme Asistanı: Valproat', 'Prescribing Assistant: Valproate')
    ],
    references: [
      'Hiemke C, et al. Consensus Guidelines for Therapeutic Drug Monitoring in Neuropsychopharmacology (AGNP): Update 2017. Pharmacopsychiatry. 2018.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 49. Carbamazepine TDM
  buildEntry({
    id: 'carbamazepine',
    sampleSpecimenTr: 'Serum veya plazma (jel ayırıcı tüpler bazen ilacı adsorbe edebilir — düz tüp tercih edilebilir)',
    sampleSpecimenEn: 'Serum or plasma (avoid prolonged gel-separator contact if lab specifies)',
    unitsAndConversionTr: 'µg/mL (= mg/L) veya µmol/L | µg/mL × 4,23 = µmol/L',
    unitsAndConversionEn: 'µg/mL (= mg/L) or µmol/L | µg/mL × 4.23 = µmol/L',
    referenceIntervalsTr: 'Tedavi almayan bireyde ölçülmez.',
    referenceIntervalsEn: 'Not endogenously present.',
    diagnosticThresholdsTr: 'Toksisite: >12 µg/mL düzeyinde nistagmus, ataksi, diplopi ve sedasyon sıklaşır; >15–20 µg/mL ağır toksisite.',
    diagnosticThresholdsEn: 'Toxicity: >12 µg/mL frequently causes diplopia, nystagmus, and ataxia; >15–20 µg/mL severe toxicity.',
    therapeuticTargetsTr: 'Epilepsi ve bipolar bozuklukta referans aralığı: 4–12 µg/mL (17–51 µmol/L; AGNP konsensüsü).',
    therapeuticTargetsEn: 'AGNP therapeutic reference range: 4–12 µg/mL (17–51 µmol/L).',
    criticalValuesTr: '>15–20 µg/mL (antikolinerjik/SSS toksisitesi, AV blok, konvülsiyon — acil EKG ve toksikoloji).',
    criticalValuesEn: '>15–20 µg/mL (AV block, severe ataxia, seizures—urgent ECG and toxicology).',
    highCausesTr: ['CYP3A4 inhibitörleri: eritromisin/klaritromisin, flukonazol/ketokonazol, diltiazem/verapamil, fluoksetin/fluvoksamin, greyfurt suyu', 'Valproat aktif epoksit metabolitini (CBZ-10,11-epoksit) artırarak total CBZ normalken nörotoksisite yapabilir!'],
    highCausesEn: ['CYP3A4 inhibitors (macrolides, azoles, verapamil/diltiazem, fluvoxamine)', 'Valproate elevates active carbamazepine-10,11-epoxide even when parent CBZ looks normal'],
    lowCausesTr: ['Otoindüksiyon! (Tedavinin ilk 2–4 haftasında kendi CYP3A4 metabolizmasını hızlandırıp yarı ömrünü ~35 saatten ~12–17 saate düşürür!)', 'Uyumsuzluk, fenitoin/fenobarbital/St. John’s wort'],
    lowCausesEn: ['CYP3A4 autoinduction (during weeks 2–4, half-life drops from ~35 h to ~12–17 h, requiring dose review)', 'Non-adherence, phenytoin'],
    psychiatricManifestationsTr: 'Diplopi, vertigo ve ataksi erken doz-ilişkili toksisite belirtileridir; hiponatremi (SIADH) ise konfüzyona yol açar.',
    psychiatricManifestationsEn: 'Diplopia, nystagmus, and gait ataxia signal toxicity; hyponatremia causes lethargy and confusion.',
    psychopharmacologyImpactTr: 'Güçlü CYP3A4, CYP1A2, CYP2C9/19 ve UGT indükleyicisidir — klozapin, ketiapin, aripiprazol, haloperidol, risperidon, lamotrijin ve oral kontraseptif düzeylerini dramatik düşürür! Asya kökenlilerde HLA-B*1502 SJS/TEN taraması unutulmamalıdır.',
    psychopharmacologyImpactEn: 'Potent pan-inducer reducing exposure of clozapine, quetiapine, aripiprazole, risperidone, lamotrigine, and oral contraceptives; screen HLA-B*1502 in at-risk ancestries.',
    preanalyticalFactorsTr: ['İlk 4 haftada otoindüksiyon tamamlanmadan bakılan düzey sonradan düşecektir — 1. ayda tekrar ölçüm gerekir'],
    preanalyticalFactorsEn: ['Draw after ~3–4 weeks of autoinduction to establish true steady-state trough'],
    tdmTimingAndFormulationTr: 'Başlangıç yarı ömrü uzun olsa da otoindüksiyon 2–4 haftada tamamlanır. Sabah dozu öncesi çukur örnek (IR ve CR/XR formlarda doz öncesi).',
    tdmTimingAndFormulationEn: 'Autoinduction completes by weeks 2–4; draw morning trough immediately prior to next dose (for IR and CR/XR).',
    monitoringFrequencyTr: 'Başlangıç, 4. hafta (otoindüksiyon sonrası), doz değişiklikleri ve 6–12 ayda bir (CBC, Na⁺, AST/ALT ile).',
    monitoringFrequencyEn: 'Baseline, week 4 (post-autoinduction), after dose changes, and every 6–12 months with CBC, Na⁺, and LFTs.',
    nextClinicalStepsTr: ['Karbamazepin başlarken/keserken eşlik eden antipsikotik, antidepresan ve antikoagülanların dozunu yeniden gözden geçirin', 'Döküntü + ateş gelişirse derhal kesin (SJS/DRESS)'],
    nextClinicalStepsEn: ['Reconcile all CYP3A4/UGT co-medications when starting or stopping CBZ; stop immediately if rash/fever appears'],
    clinicalPearlsTr: [
      'Karbamazepin kesildiğinde enzim indüksiyonu 2–3 hafta içinde geri döner ve eşlik eden ketiapin, aripiprazol veya klozapin düzeyleri tehlikeli biçimde yükselebilir.'
    ],
    clinicalPearlsEn: [
      'Stopping carbamazepine leads to gradual de-induction over 2–3 weeks, causing rebound toxicity of co-prescribed clozapine, quetiapine, or warfarin.'
    ],
    connections: [
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'Sodyum', 'Sodium'),
      buildLabAtlasLink('anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'ANC', 'ANC'),
      buildPrescribingLink('carbamazepine', 'Reçeteleme Asistanı: Karbamazepin', 'Prescribing Assistant: Carbamazepine')
    ],
    references: [
      'Hiemke C, et al. AGNP Consensus Guidelines for TDM. Pharmacopsychiatry. 2018.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  }),

  // 50. Clozapine TDM
  buildEntry({
    id: 'clozapine',
    sampleSpecimenTr: 'EDTA’lı plazma veya serum (klozapin + aktif/indikatör metabolit norklozapin birlikte)',
    sampleSpecimenEn: 'EDTA plasma or serum (measure both clozapine and norclozapine)',
    unitsAndConversionTr: 'ng/mL (= µg/L) veya nmol/L | ng/mL × 3,06 = nmol/L',
    unitsAndConversionEn: 'ng/mL (= µg/L) or nmol/L | ng/mL × 3.06 = nmol/L',
    referenceIntervalsTr: 'Tedavi almayan bireyde ölçülmez.',
    referenceIntervalsEn: 'Not endogenously present.',
    diagnosticThresholdsTr: 'Toksisite riski: >600–750 ng/mL düzeyinde miyoklonus, sedasyon, ortostaz ve nöbet riski belirginleşir; >1.000 ng/mL (laboratuvar uyarı eşiği) ciddi toksisite / ileus / nöbet riski.',
    diagnosticThresholdsEn: 'Toxicity warning: >600–750 ng/mL increases seizure, myoclonus, and sedation risk; >1,000 ng/mL is a critical toxicity alert.',
    therapeuticTargetsTr: 'Yanıt eşiği genellikle 350–600 ng/mL (AGNP/Maudsley; çoğu rehber yetersiz yanıtta en az 350 ng/mL’ye ulaşmayı önerir, yüksek tolerabilitede dikkatle 600 ng/mL’ye kadar çıkılabilir). Klozapin/Norklozapin oranı tipik ~1,3–2,0 (yüksek oran CYP1A2 inhibisyonuna, çok düşük oran uyumsuzluğa işaret edebilir).',
    therapeuticTargetsEn: 'Typical target range 350–600 ng/mL for treatment-resistant schizophrenia (AGNP/Maudsley); clozapine:norclozapine ratio ~1.3–2.0 aids adherence/metabolism interpretation.',
    criticalValuesTr: '≥1.000 ng/mL (acil toksisite değerlendirmesi: nöbet/myoklonus, paralitik ileus, deliryum, EKG ve geçici doz tutma/azaltma).',
    criticalValuesEn: '≥1,000 ng/mL (urgent alert—hold/reduce dose, evaluate for seizures, ileus, delirium, and ECG).',
    highCausesTr: ['SİGARA BIRAKMA (hastane yatışı dahil! 1–2 hafta içinde CYP1A2 indüksiyonu kaybolup klozapin %50–100+ artabilir!)', 'AKUT ENFEKSİYON / İNFLAMASYON (CRP yükseldiğinde CYP1A2 baskılanır!)', 'Fluvoksamin (klozapini 5–10 kat artırabilen çok güçlü CYP1A2 inhibitörü!), siprofloksasin, oral kontraseptifler'],
    highCausesEn: ['SMOKING CESSATION (even during inpatient admission! Levels surge 50–100%+ over 1–2 weeks)', 'ACUTE INFECTION / INFLAMMATION (cytokines suppress CYP1A2)', 'Fluvoxamine (5–10× spike!), ciprofloxacin, oral contraceptives'],
    lowCausesTr: ['Sigara içimi (PAH’lar CYP1A2’yi indükler; nikotin bandı indüklemez!)', 'Karbamazepin, fenitoin, omeprazol (hafif indüksiyon), tedavi uyumsuzluğu'],
    lowCausesEn: ['Combustible tobacco smoking (PAHs induce CYP1A2; NRT/vapes do not)', 'Carbamazepine, phenytoin, non-adherence'],
    psychiatricManifestationsTr: 'Tedavi direncinde gerçek farmakolojik direnç vs sigara/uyumsuzluk kaynaklı düşük plazma düzeyini ayırt eder; yüksek düzeylerde sedasyon, hipersalivasyon, miyoklonus ve deliryum görülür.',
    psychiatricManifestationsEn: 'Distinguishes true clozapine resistance from subtherapeutic exposure; toxicity presents with sedation, myoclonus, seizures, and severe constipation/ileus.',
    psychopharmacologyImpactTr: 'Nikotin replasmanına (NRT) veya sigarasız servise geçen hastalarda 3–7 gün içinde profilaktik doz azaltımı (~%30–50) ve sık TDM hayatidir.',
    psychopharmacologyImpactEn: 'When a smoker switches to NRT or is admitted to a smoke-free unit, expect clozapine levels to surge—reduce dose ~30–50% or monitor TDM closely.',
    preanalyticalFactorsTr: ['Tam 12 saatlik çukur örnek alınmazsa düzey yüksek ölçülür', 'Kafein aşırı alımı da CYP1A2 için klozapinle yarışabilir'],
    preanalyticalFactorsEn: ['Draw strictly 12 h post-dose trough; heavy caffeine intake also competes at CYP1A2'],
    tdmTimingAndFormulationTr: 'Kararlı durum: doz değişimi veya sigara/enfeksiyon değişiminden ~5–7 gün sonra. Örnek: son akşam dozundan 12 saat sonra (bölünmüş veya gece tek dozda sabah dozu öncesi çukur).',
    tdmTimingAndFormulationEn: 'Steady state: ~5–7 days after dose change or smoking/infection shift. Draw 12-hour post-evening-dose morning trough prior to morning dose.',
    monitoringFrequencyTr: 'Hedef doza ulaşıldığında, yanıtsızlıkta, sigara durumu değiştiğinde, ateş/enfeksiyonda, etkileşen ilaç eklendiğinde ve yılda en az 1–2 kez.',
    monitoringFrequencyEn: 'Once target dose is reached, upon inadequate response, smoking cessation, febrile illness/high CRP, drug interactions, and periodically.',
    nextClinicalStepsTr: ['Sigara bırakan veya enfekte olan klozapin hastasında derhal TDM isteyin ve toksisite varsa dozu azaltın', 'Constipation/ileus ve miyokardit (CRP/troponin) güvenliğini eş zamanlı kontrol edin'],
    nextClinicalStepsEn: ['Draw clozapine + norclozapine TDM promptly during infection or smoking cessation; monitor bowel motility and CRP/troponin'],
    clinicalPearlsTr: [
      'Elektronik sigara veya nikotin bandına geçiş tütün dumanındaki polisiklik aromatik hidrokarbonları ortadan kaldırdığı için sigarayı tamamen bırakmakla aynı CYP1A2 artışına (klozapin toksisitesine) yol açar!'
    ],
    clinicalPearlsEn: [
      'Switching from cigarettes to NRT or nicotine vaping still eliminates polycyclic aromatic hydrocarbons and triggers the exact same rebound clozapine toxicity!'
    ],
    connections: [
      buildLabAtlasLink('anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'ANC (Mutlak Nötrofil)', 'ANC'),
      buildLabAtlasLink('crp', 'crp', 'crp', 'CRP', 'CRP'),
      buildMedCalcLink('smoking-pack-years', 'sigara-paket-yil', 'smoking-pack-years', 'Sigara Paket-Yıl & CYP1A2', 'Smoking Pack-Years & CYP1A2'),
      buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin', 'Prescribing Assistant: Clozapine')
    ],
    references: [
      'Hiemke C, et al. AGNP Consensus Guidelines for Therapeutic Drug Monitoring in Neuropsychopharmacology. Pharmacopsychiatry. 2018.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).',
      'Clark SR, et al. Schizophr Res. 2018 (Infection and Clozapine Levels).'
    ]
  })
];
