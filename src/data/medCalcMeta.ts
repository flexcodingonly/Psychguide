// src/data/medCalcMeta.ts
// Lightweight metadata index for all 20 new MedCalc Hub calculators + existing psychiatric calculators.
// Imported by seoConfig.ts and search/routing without bundling heavy clinical prose.

import { deriveClinicalPublicationGate, type ClinicalPublicationGate } from '../types';

export type MedCalcCategoryId =
  | 'renal'
  | 'hepatic'
  | 'cardiovascular'
  | 'endocrinology'
  | 'electrolytes'
  | 'preventive'
  | 'psychiatry_existing';

export interface MedCalcMetaItem {
  id: string;
  trSlug: string;
  enSlug: string;
  category: MedCalcCategoryId;
  titleTr: string;
  titleEn: string;
  shortDescTr: string;
  shortDescEn: string;
  keywordsTr: string[];
  keywordsEn: string[];
  kind: 'new' | 'existing_clinical' | 'existing_neuropsych';
  existingToolId?: string;
  publicationGate: ClinicalPublicationGate;
}

const makeGate = (physicianReviewed = false): ClinicalPublicationGate =>
  deriveClinicalPublicationGate({
    trCompleteness: 'complete',
    enCompleteness: 'complete',
    sourceVerified: true,
    clinicalReviewStatus: physicianReviewed ? 'physician_reviewed' : 'pending_physician_review',
    licensingStatus: 'open_academic',
    formulaValidated: true
  });

export const MEDCALC_META_ITEMS: MedCalcMetaItem[] = [
  // Renal Medicine (4)
  {
    id: 'ckd-epi-2021',
    trSlug: 'ckd-epi-2021-egfr',
    enSlug: 'ckd-epi-2021-egfr',
    category: 'renal',
    titleTr: 'Yetişkin Irksız eGFR (CKD-EPI 2021)',
    titleEn: 'Adult Race-Free eGFR (CKD-EPI 2021)',
    shortDescTr: '2021 kreatinin bazlı ırksız CKD-EPI denklemi ile yetişkin tahmini glomerüler filtrasyon hızı.',
    shortDescEn: 'Adult estimated glomerular filtration rate using the 2021 race-free creatinine CKD-EPI equation.',
    keywordsTr: ['eGFR', 'CKD-EPI 2021', 'böbrek fonksiyonu', 'KBH evreleme', 'lityum'],
    keywordsEn: ['eGFR', 'CKD-EPI 2021', 'race-free', 'renal staging', 'lithium'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'bsa-mosteller',
    trSlug: 'vucut-yuzey-alani-mosteller',
    enSlug: 'body-surface-area-mosteller',
    category: 'renal',
    titleTr: 'Vücut Yüzey Alanı (Mosteller)',
    titleEn: 'Body Surface Area (Mosteller)',
    shortDescTr: 'Boy ve vücut ağırlığından Mosteller formülü ile m² cinsinden vücut yüzey alanı hesabı.',
    shortDescEn: 'Calculates body surface area in m² from height and weight via the Mosteller formula.',
    keywordsTr: ['VYA', 'BSA', 'Mosteller', 'vücut yüzey alanı'],
    keywordsEn: ['BSA', 'Mosteller', 'body surface area'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'absolute-egfr',
    trSlug: 'mutlak-egfr',
    enSlug: 'absolute-deindexed-egfr',
    category: 'renal',
    titleTr: 'Mutlak (De-endekslenmiş) eGFR',
    titleEn: 'Absolute / De-indexed eGFR',
    shortDescTr: '1,73 m² standartlı eGFR değerini hastanın gerçek BSA değerine göre mL/dk birimine uyarlar.',
    shortDescEn: 'De-indexes standardized eGFR (mL/min/1.73m²) to patient-specific absolute mL/min clearance.',
    keywordsTr: ['mutlak eGFR', 'de-endekslenmiş eGFR', 'ilaç dozajı', 'BSA'],
    keywordsEn: ['absolute eGFR', 'de-indexed eGFR', 'drug dosing', 'BSA'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'uacr',
    trSlug: 'idrar-albumin-kreatinin-orani',
    enSlug: 'urine-albumin-creatinine-ratio',
    category: 'renal',
    titleTr: 'İdrar Albümin/Kreatinin Oranı (uACR)',
    titleEn: 'Urine Albumin-to-Creatinine Ratio (uACR)',
    shortDescTr: 'Spot idrarda albüminüri şiddetini KDIGO A1–A3 kategorilerine göre sınıflandırır.',
    shortDescEn: 'Quantifies spot urine albuminuria and classifies KDIGO A1–A3 categories.',
    keywordsTr: ['uACR', 'albüminüri', 'mikroalbüminüri', 'KDIGO'],
    keywordsEn: ['uACR', 'albuminuria', 'microalbuminuria', 'KDIGO'],
    kind: 'new',
    publicationGate: makeGate(false)
  },

  // Hepatic Medicine (4)
  {
    id: 'child-pugh',
    trSlug: 'child-pugh-skoru',
    enSlug: 'child-pugh-classification',
    category: 'hepatic',
    titleTr: 'Child-Pugh Sınıflaması',
    titleEn: 'Child-Pugh Classification',
    shortDescTr: 'Bilirubin, albümin, INR, asit ve ensefalopati ile siroz ve hepatik psikotrop doz riski evrelemesi.',
    shortDescEn: 'Cirrhosis severity scoring (Class A–C) from bilirubin, albumin, INR, ascites, and encephalopathy.',
    keywordsTr: ['Child-Pugh', 'karaciğer yetmezliği', 'siroz', 'psikotrop dozajı'],
    keywordsEn: ['Child-Pugh', 'hepatic impairment', 'cirrhosis', 'psychotropic dosing'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'fib-4',
    trSlug: 'fib-4-indeksi',
    enSlug: 'fib-4-index',
    category: 'hepatic',
    titleTr: 'FIB-4 İndeksi',
    titleEn: 'FIB-4 Index',
    shortDescTr: 'Yaş, AST, ALT ve trombosit ile non-invaziv karaciğer fibrozis taraması.',
    shortDescEn: 'Non-invasive hepatic fibrosis risk estimation using age, AST, ALT, and platelet count.',
    keywordsTr: ['FIB-4', 'karaciğer fibrozis', 'MASLD', 'AST', 'ALT'],
    keywordsEn: ['FIB-4', 'hepatic fibrosis', 'MASLD', 'AST', 'ALT'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'apri',
    trSlug: 'apri-skoru',
    enSlug: 'apri-score',
    category: 'hepatic',
    titleTr: 'APRI Skoru',
    titleEn: 'APRI Score',
    shortDescTr: 'AST/ULN oranı ve trombosit sayısı üzerinden karaciğer fibrozis olasılığı indeksi.',
    shortDescEn: 'AST-to-Platelet Ratio Index estimating likelihood of significant hepatic fibrosis.',
    keywordsTr: ['APRI', 'AST trombosit oranı', 'fibrozis'],
    keywordsEn: ['APRI', 'AST platelet ratio', 'fibrosis'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'ast-alt-ratio',
    trSlug: 'ast-alt-orani',
    enSlug: 'ast-alt-ratio',
    category: 'hepatic',
    titleTr: 'AST/ALT (De Ritis) Oranı',
    titleEn: 'AST/ALT (De Ritis) Ratio',
    shortDescTr: 'Alkol ilişkili karaciğer hasarı ve hepatoselüler patern ayrımı için AST/ALT oranı.',
    shortDescEn: 'AST-to-ALT ratio assisting hepatocellular vs alcohol-related liver injury evaluation.',
    keywordsTr: ['AST ALT oranı', 'De Ritis', 'alkolik hepatit'],
    keywordsEn: ['AST ALT ratio', 'De Ritis', 'alcohol liver disease'],
    kind: 'new',
    publicationGate: makeGate(false)
  },

  // Cardiovascular Medicine (2)
  {
    id: 'map',
    trSlug: 'ortalama-arter-basinci',
    enSlug: 'mean-arterial-pressure',
    category: 'cardiovascular',
    titleTr: 'Ortalama Arter Basıncı (MAP)',
    titleEn: 'Mean Arterial Pressure (MAP)',
    shortDescTr: 'Sistolik ve diyastolik basınçtan ortalama arter perfüzyon basıncı ve nabız basıncı.',
    shortDescEn: 'Calculates mean arterial pressure and pulse pressure from systolic and diastolic BP.',
    keywordsTr: ['MAP', 'ortalama arter basıncı', 'perfüzyon', 'hipotansiyon'],
    keywordsEn: ['MAP', 'mean arterial pressure', 'perfusion', 'hypotension'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'orthostatic-bp',
    trSlug: 'ortostatik-kan-basinci',
    enSlug: 'orthostatic-blood-pressure',
    category: 'cardiovascular',
    titleTr: 'Ortostatik Kan Basıncı Değerlendirmesi',
    titleEn: 'Orthostatic Blood Pressure Assessment',
    shortDescTr: 'Yatarak ve ayakta SKB/DKB/nabız değişimi ile klozapin/ketiapin/TSA ortostaz kontrolü.',
    shortDescEn: 'Supine-to-standing BP and HR delta analysis for orthostatic hypotension screening.',
    keywordsTr: ['ortostatik hipotansiyon', 'klozapin', 'ketiapin', 'senkop'],
    keywordsEn: ['orthostatic hypotension', 'clozapine', 'quetiapine', 'syncope'],
    kind: 'new',
    publicationGate: makeGate(false)
  },

  // Endocrinology & Metabolism (5)
  {
    id: 'homa-ir',
    trSlug: 'homa-ir',
    enSlug: 'homa-ir',
    category: 'endocrinology',
    titleTr: 'HOMA-IR İnsülin Direnci İndeksi',
    titleEn: 'HOMA-IR Insulin Resistance',
    shortDescTr: 'Açlık glukozu ve açlık insülininden insülin direnci tahmini (antipsikotik metabolik izlem).',
    shortDescEn: 'Estimates insulin resistance from fasting glucose and insulin (metabolic monitoring).',
    keywordsTr: ['HOMA-IR', 'insülin direnci', 'metabolik sendrom', 'olanzapin'],
    keywordsEn: ['HOMA-IR', 'insulin resistance', 'metabolic syndrome', 'olanzapine'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'homa-b',
    trSlug: 'homa-b',
    enSlug: 'homa-b',
    category: 'endocrinology',
    titleTr: 'HOMA-B Beta-Hücre İşlev İndeksi',
    titleEn: 'HOMA-B Beta-Cell Function',
    shortDescTr: 'Glukoz >3,5 mmol/L güvenlik kilidi ile bazal beta-hücre insülin sekresyon tahmini.',
    shortDescEn: 'Estimates steady-state beta-cell function with an explicit >3.5 mmol/L glucose safety guard.',
    keywordsTr: ['HOMA-B', 'beta hücre', 'açlık insülini'],
    keywordsEn: ['HOMA-B', 'beta cell function', 'fasting insulin'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'estimated-ldl',
    trSlug: 'tahmini-ldl-kolesterol',
    enSlug: 'estimated-ldl-cholesterol',
    category: 'endocrinology',
    titleTr: 'Tahmini LDL Kolesterol (Friedewald & Sampson)',
    titleEn: 'Estimated LDL Cholesterol (Friedewald & Sampson)',
    shortDescTr: 'TG ≥400 mg/dL’de Friedewald blokajlı, Sampson-NIH 2020 (≤800 mg/dL) destekli LDL hesabı.',
    shortDescEn: 'Computes Friedewald (blocked if TG ≥400) and Sampson-NIH 2020 (valid up to TG 800 mg/dL) LDL-C.',
    keywordsTr: ['LDL kolesterol', 'Friedewald', 'Sampson-NIH', 'trigliserid'],
    keywordsEn: ['estimated LDL', 'Friedewald', 'Sampson-NIH 2020', 'triglycerides'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'non-hdl-c',
    trSlug: 'non-hdl-kolesterol',
    enSlug: 'non-hdl-cholesterol',
    category: 'endocrinology',
    titleTr: 'Non-HDL Kolesterol',
    titleEn: 'Non-HDL Cholesterol',
    shortDescTr: 'Açlık gerektirmeyen total aterojenik ApoB partikül yükü (Total Kolesterol − HDL-K).',
    shortDescEn: 'Fasting-independent total atherogenic cholesterol (Total Cholesterol minus HDL-C).',
    keywordsTr: ['Non-HDL', 'kolesterol', 'ApoB', 'kardiyometabolik risk'],
    keywordsEn: ['Non-HDL cholesterol', 'ApoB', 'cardiometabolic risk'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'hba1c-eag',
    trSlug: 'hba1c-ortalama-glukoz',
    enSlug: 'hba1c-estimated-average-glucose',
    category: 'endocrinology',
    titleTr: 'HbA1c → Tahmini Ortalama Glukoz (eAG)',
    titleEn: 'HbA1c to Estimated Average Glucose (eAG)',
    shortDescTr: 'ADAG formülü ile NGSP HbA1c yüzdesini mg/dL ve mmol/L ortalama glukoza çevirir.',
    shortDescEn: 'Converts NGSP HbA1c (%) to estimated average glucose (mg/dL and mmol/L) via the ADAG formula.',
    keywordsTr: ['HbA1c', 'eAG', 'ADAG', 'diyabet taraması'],
    keywordsEn: ['HbA1c', 'eAG', 'ADAG', 'diabetes screening'],
    kind: 'new',
    publicationGate: makeGate(false)
  },

  // Electrolytes & Biochemistry (4)
  {
    id: 'corrected-sodium',
    trSlug: 'duzeltilmis-sodyum',
    enSlug: 'corrected-sodium-hyperglycemia',
    category: 'electrolytes',
    titleTr: 'Hiperglisemide Düzeltilmiş Sodyum (Katz & Hillier)',
    titleEn: 'Hyperglycemia-Corrected Sodium (Katz & Hillier)',
    shortDescTr: 'Hiperglisemiye bağlı translokasyonel hiponatremide 1,6 (Katz) ve 2,4 (Hillier) düzeltmesi.',
    shortDescEn: 'Corrects measured serum sodium for hyperglycemia using Katz (1.6) and Hillier (2.4) factors.',
    keywordsTr: ['düzeltilmiş sodyum', 'Katz', 'Hillier', 'hiperglisemi', 'hiponatremi'],
    keywordsEn: ['corrected sodium', 'Katz', 'Hillier', 'hyperglycemia', 'hyponatremia'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'corrected-calcium',
    trSlug: 'duzeltilmis-kalsiyum',
    enSlug: 'albumin-corrected-calcium',
    category: 'electrolytes',
    titleTr: 'Albümin-Düzeltilmiş Kalsiyum (Payne)',
    titleEn: 'Albumin-Corrected Calcium (Payne)',
    shortDescTr: 'Hipoalbüminemi varlığında Payne denklemi ile düzeltilmiş total kalsiyum tahmini.',
    shortDescEn: 'Payne formula estimating corrected total serum calcium for abnormal albumin levels.',
    keywordsTr: ['düzeltilmiş kalsiyum', 'Payne', 'albümin', 'lityum'],
    keywordsEn: ['corrected calcium', 'Payne', 'albumin', 'lithium'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'anion-gap',
    trSlug: 'anyon-acigi',
    enSlug: 'serum-anion-gap',
    category: 'electrolytes',
    titleTr: 'Anyon Açığı (+ K⁺ & Albümin Düzeltmesi)',
    titleEn: 'Anion Gap (+ K⁺ & Albumin Correction)',
    shortDescTr: 'Standart anyon açığı, opsiyonel K⁺ ve Figge albümin düzeltmesi ile metabolik asidoz taraması.',
    shortDescEn: 'Serum anion gap with optional potassium and Figge hypoalbuminemia correction.',
    keywordsTr: ['anyon açığı', 'Figge', 'metabolik asidoz', 'toksikoloji'],
    keywordsEn: ['anion gap', 'Figge', 'metabolic acidosis', 'toxicology'],
    kind: 'new',
    publicationGate: makeGate(false)
  },
  {
    id: 'serum-osmolality',
    trSlug: 'serum-ozmolalitesi',
    enSlug: 'calculated-serum-osmolality',
    category: 'electrolytes',
    titleTr: 'Serum Ozmolalitesi & Efektif Tonisite',
    titleEn: 'Calculated Serum Osmolality & Tonicity',
    shortDescTr: 'Hesaplanan ozmolalite, üresiz efektif tonisite ve opsiyonel ölçülen ozmolal açık analizi.',
    shortDescEn: 'Calculated serum osmolality, urea-excluded effective tonicity, and optional osmolal gap.',
    keywordsTr: ['ozmolalite', 'tonisite', 'ozmolal açık', 'SIADH', 'polidipsi'],
    keywordsEn: ['osmolality', 'tonicity', 'osmolal gap', 'SIADH', 'polydipsia'],
    kind: 'new',
    publicationGate: makeGate(false)
  },

  // Preventive Medicine (1)
  {
    id: 'smoking-pack-years',
    trSlug: 'sigara-paket-yil',
    enSlug: 'smoking-pack-years',
    category: 'preventive',
    titleTr: 'Sigara Paket-Yıl İndeksi & CYP1A2 Uyarısı',
    titleEn: 'Smoking Pack-Years & CYP1A2 Note',
    shortDescTr: 'Kümülatif tütün maruziyeti hesabı ve klozapin/olanzapin CYP1A2 indüksiyon uyarısı.',
    shortDescEn: 'Cumulative tobacco pack-years with clozapine/olanzapine CYP1A2 induction alerting.',
    keywordsTr: ['paket-yıl', 'sigara', 'CYP1A2', 'klozapin', 'olanzapin'],
    keywordsEn: ['pack-years', 'smoking', 'CYP1A2', 'clozapine', 'olanzapine'],
    kind: 'new',
    publicationGate: makeGate(false)
  }
];

export const MEDCALC_META_BY_ID: Record<string, MedCalcMetaItem> = Object.fromEntries(
  MEDCALC_META_ITEMS.map((item) => [item.id, item])
);

export function findMedCalcBySlug(rawSlug: string): MedCalcMetaItem | undefined {
  const clean = rawSlug.trim().toLowerCase();
  return MEDCALC_META_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.trSlug.toLowerCase() === clean ||
      item.enSlug.toLowerCase() === clean
  );
}
