// src/data/medCalcRegistry.ts
// Complete typed bilingual registry for MedCalc Hub (20 new multidisciplinary calculators
// + integrated references to existing psychiatric/clinical calculators without duplication).

import { MEDCALC_META_ITEMS, type MedCalcCategoryId, type MedCalcMetaItem } from './medCalcMeta';
import {
  buildLabAtlasLink,
  buildMedCalcLink,
  buildMedPsychLink,
  buildPrescribingLink,
  type ClinicalConnectionLink
} from './clinicalConnections';

export interface MedCalcCategoryMeta {
  id: MedCalcCategoryId;
  titleTr: string;
  titleEn: string;
  subtitleTr: string;
  subtitleEn: string;
}

export const MEDCALC_CATEGORIES: MedCalcCategoryMeta[] = [
  {
    id: 'renal',
    titleTr: 'Renal Tıp',
    titleEn: 'Renal Medicine',
    subtitleTr: 'Irksız eGFR, VYA, mutlak eGFR ve albüminüri',
    subtitleEn: 'Race-free eGFR, BSA, de-indexed clearance, and uACR'
  },
  {
    id: 'hepatic',
    titleTr: 'Hepatoloji',
    titleEn: 'Hepatic Medicine',
    subtitleTr: 'Child-Pugh, FIB-4, APRI ve AST/ALT oranı',
    subtitleEn: 'Child-Pugh, FIB-4, APRI, and AST/ALT ratio'
  },
  {
    id: 'cardiovascular',
    titleTr: 'Kardiyovasküler Tıp',
    titleEn: 'Cardiovascular Medicine',
    subtitleTr: 'Ortalama arter basıncı ve ortostatik KB',
    subtitleEn: 'Mean arterial pressure and orthostatic BP'
  },
  {
    id: 'endocrinology',
    titleTr: 'Endokrinoloji & Metabolizma',
    titleEn: 'Endocrinology & Metabolism',
    subtitleTr: 'HOMA-IR/B, tahmini LDL, Non-HDL ve HbA1c→eAG',
    subtitleEn: 'HOMA-IR/B, estimated LDL, Non-HDL, and HbA1c→eAG'
  },
  {
    id: 'electrolytes',
    titleTr: 'Elektrolit & Biyokimya',
    titleEn: 'Electrolytes & Biochemistry',
    subtitleTr: 'Düzeltilmiş Na/Ca, anyon açığı ve serum ozmolalitesi',
    subtitleEn: 'Corrected Na/Ca, anion gap, and serum osmolality'
  },
  {
    id: 'preventive',
    titleTr: 'Koruyucu Tıp & Farmakokinetik',
    titleEn: 'Preventive Medicine',
    subtitleTr: 'Sigara paket-yıl ve CYP1A2 indüksiyon yükü',
    subtitleEn: 'Smoking pack-years and CYP1A2 induction burden'
  },
  {
    id: 'psychiatry_existing',
    titleTr: 'Mevcut Psikiyatri Araçları',
    titleEn: 'Existing Psychiatry Tools',
    subtitleTr: 'QTc, Cockcroft-Gault, Lityum, Metabolik ve Nöropsikiyatri',
    subtitleEn: 'QTc, Cockcroft-Gault, Lithium, Metabolic, and Neuropsychiatry'
  }
];

export interface ExistingPsychCalcEntry {
  id: string;
  toolTarget: string;
  section: 'tables' | 'scales';
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
}

export const EXISTING_PSYCH_CALCULATORS: ExistingPsychCalcEntry[] = [
  {
    id: 'qtc',
    toolTarget: 'qtc',
    section: 'tables',
    titleTr: 'QTc Hesaplayıcı (Fridericia, Bazett, Framingham, Hodges)',
    titleEn: 'QTc Calculator (Fridericia, Bazett, Framingham, Hodges)',
    descTr: 'Antipsikotik, SSRI (sitalopram/essitalopram), TSA ve metadon güvenlik izlemi.',
    descEn: 'Cardiac repolarization monitoring for antipsychotics, citalopram/escitalopram, TCAs, and methadone.'
  },
  {
    id: 'crcl',
    toolTarget: 'crcl',
    section: 'tables',
    titleTr: 'Cockcroft-Gault Kreatinin Klirensi (CrCl)',
    titleEn: 'Cockcroft-Gault Creatinine Clearance (CrCl)',
    descTr: 'İlaç prospektüslerinde (KÜB/SmPC/FDA) böbrek doz ayarı için standart CrCl aracı.',
    descEn: 'Traditional drug-label standard for renal psychotropic dose adjustment.'
  },
  {
    id: 'lithium',
    toolTarget: 'lithium',
    section: 'tables',
    titleTr: 'Lityum Klinik Doz & İzlem Tahmin Aracı',
    titleEn: 'Lithium Dose & Clinical Monitoring Guide',
    descTr: 'Yaş, böbrek işlevi ve güvenlik sınırlarıyla lityum doz ve serum izlem kılavuzu.',
    descEn: 'Renal- and age-adjusted lithium clinical dosing and serum monitoring guardrails.'
  },
  {
    id: 'metabolic',
    toolTarget: 'metabolic',
    section: 'tables',
    titleTr: 'Metabolik Sendrom (NCEP ATP III / IDF) Değerlendirmesi',
    titleEn: 'Metabolic Syndrome (NCEP ATP III / IDF)',
    descTr: 'İkinci kuşak antipsikotik başlangıcı ve takibinde 5 kriterli metabolik tarama.',
    descEn: 'Five-criteria cardiometabolic screening for second-generation antipsychotic monitoring.'
  },
  {
    id: 'benzo_taper',
    toolTarget: 'benzo_taper',
    section: 'tables',
    titleTr: 'Benzodiazepin Eşdeğerlik & Azaltma Planlayıcısı',
    titleEn: 'Benzodiazepine Equivalence & Taper Planner',
    descTr: 'Diazepam eşdeğeri dönüşüm ve kademeli azaltma güvenlik notları.',
    descEn: 'Diazepam-equivalent conversion and gradual discontinuation safety considerations.'
  },
  {
    id: 'alcohol',
    toolTarget: 'alcohol',
    section: 'tables',
    titleTr: 'Alkol Yoksunluğu & Tiamin Profilaksi Protokolü',
    titleEn: 'Alcohol Withdrawal & Thiamine Prophylaxis',
    descTr: 'Wernicke ensefalopatisi risk değerlendirmesi ve parenteral tiamin doz rehberi.',
    descEn: 'Wernicke encephalopathy risk stratification and parenteral thiamine prophylaxis.'
  },
  {
    id: 'response',
    toolTarget: 'response',
    section: 'tables',
    titleTr: 'Tedavi Yanıtı (% İyileşme) Hesaplayıcısı',
    titleEn: 'Treatment Response (% Reduction) Calculator',
    descTr: 'Ölçek bazal ve takip skorlarından yanıt (≥%50) ve kısmi yanıt yüzdesi.',
    descEn: 'Percentage symptom reduction from baseline to follow-up rating scale scores.'
  },
  {
    id: 'neuropsych_scales',
    toolTarget: 'scales',
    section: 'scales',
    titleTr: 'Valide Nöropsikiyatrik Ölçekler (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND)',
    titleEn: 'Validated Psychiatric Rating Scales (PHQ-9, GAD-7, EPDS, ASRS, CGI, FTND)',
    descTr: 'Birebir Türkçe ve İngilizce skorlama kurallı klinik derecelendirme ölçekleri.',
    descEn: 'Clinical rating instruments with validated scoring thresholds and safety alerts.'
  }
];

export interface MedCalcClinicalDetail {
  id: string;
  formulaTr: string;
  formulaEn: string;
  methodologyTr: string;
  methodologyEn: string;
  limitationsTr: string[];
  limitationsEn: string[];
  psychiatryRelevanceTr: string;
  psychiatryRelevanceEn: string;
  references: string[];
  connections: ClinicalConnectionLink[];
}

export const MEDCALC_DETAILS_BY_ID: Record<string, MedCalcClinicalDetail> = {
  'ckd-epi-2021': {
    id: 'ckd-epi-2021',
    formulaTr: 'eGFR = 142 × min(SCr/κ, 1)^α × max(SCr/κ, 1)^(−1,200) × 0,9938^Yaş × (1,012 kadınlarda)',
    formulaEn: 'eGFR = 142 × min(SCr/κ, 1)^α × max(SCr/κ, 1)^(−1.200) × 0.9938^Age × (1.012 if female)',
    methodologyTr: 'Kadın için κ = 0,7 ve α = −0,241; erkek için κ = 0,9 ve α = −0,302 alınır. 1,73 m² vücut yüzey alanına normalize edilmiş yetişkin böbrek fonksiyonu tahmini sağlar.',
    methodologyEn: 'Uses κ = 0.7, α = −0.241 for females and κ = 0.9, α = −0.302 for males. Estimates GFR indexed to 1.73 m² BSA without race adjustment.',
    limitationsTr: [
      '18 yaş altı pediatrik bireylerde, gebelikte, akut böbrek hasarında (kararlı olmayan kreatinin) ve ekstrem kas kütlesinde güvenilirliği düşer.',
      'İlaç prospektüslerinin bir kısmı hâlâ Cockcroft-Gault CrCl eşiklerini esas alır; uç vücut ölçülerinde mutlak eGFR ile karşılaştırılmalıdır.'
    ],
    limitationsEn: [
      'Not validated in pediatrics (<18 years), pregnancy, acute kidney injury (unstable creatinine), or extreme muscle mass.',
      'Many regulatory drug labels still reference Cockcroft-Gault CrCl; compare with absolute (de-indexed) eGFR at body-size extremes.'
    ],
    psychiatryRelevanceTr: 'Lityum, amisülpirid, paliperidon, sülpirid, gabapentin, pregabalin ve desvenlafaksin gibi böbrekten atılan ajanların başlangıcında ve uzun süreli lityum nefrotoksisite izleminde temel araçtır.',
    psychiatryRelevanceEn: 'Essential before initiating and while monitoring renally cleared psychotropics including lithium, amisulpride, paliperidone, gabapentin, pregabalin, and desvenlafaxine.',
    references: [
      'Inker LA, et al. New Creatinine- and Cystatin C-Based Equations to Estimate GFR without Race. N Engl J Med. 2021;385(19):1737-1749.',
      'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease.'
    ],
    connections: [
      buildMedCalcLink('absolute-egfr', 'mutlak-egfr', 'absolute-deindexed-egfr', 'Mutlak (De-endekslenmiş) eGFR', 'Absolute / De-indexed eGFR'),
      buildLabAtlasLink('creatinine', 'kreatinin', 'creatinine', 'Kreatinin Lab Rehberi', 'Creatinine Lab Guide'),
      buildMedPsychLink('ckd', 'kronik-bobrek-hastaligi', 'chronic-kidney-disease', 'Kronik Böbrek Hastalığı & Psikiyatri', 'Chronic Kidney Disease & Psychiatry'),
      buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum', 'Prescribing Assistant: Lithium')
    ]
  },
  'bsa-mosteller': {
    id: 'bsa-mosteller',
    formulaTr: 'VYA (m²) = √[(Boy_cm × Kilo_kg) / 3600]',
    formulaEn: 'BSA (m²) = √[(Height_cm × Weight_kg) / 3600]',
    methodologyTr: 'Mosteller (1987) basitleştirilmiş denklemi klinik pratikte DuBois denklemine çok yakın doğruluk sunar ve mutlak eGFR dönüşümünün temel girdisidir.',
    methodologyEn: 'The Mosteller (1987) equation closely approximates DuBois BSA while remaining computationally simple for bedside de-indexing.',
    limitationsTr: [
      'Masif asit, yaygın ödem veya ekstrem obezite/kaşekside gerçek metabolik kütleden sapabilir.'
    ],
    limitationsEn: [
      'Severe ascites, peripheral edema, or extreme obesity/cachexia can distort surface-area assumptions.'
    ],
    psychiatryRelevanceTr: 'Obezite veya belirgin kaşeksi (örn. anoreksiya nervoza) bulunan psikiyatri hastalarında endeksli eGFR’yi gerçek renal klirense uyarlamada kullanılır.',
    psychiatryRelevanceEn: 'Used to adjust indexed eGFR to actual clearance in patients with severe obesity or cachexia (e.g., anorexia nervosa).',
    references: [
      'Mosteller RD. Simplified calculation of body-surface area. N Engl J Med. 1987;317(17):1098.'
    ],
    connections: [
      buildMedCalcLink('absolute-egfr', 'mutlak-egfr', 'absolute-deindexed-egfr', 'Mutlak eGFR', 'Absolute eGFR'),
      buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'CKD-EPI 2021 eGFR', 'CKD-EPI 2021 eGFR')
    ]
  },
  'absolute-egfr': {
    id: 'absolute-egfr',
    formulaTr: 'Mutlak eGFR (mL/dk) = Endeksli eGFR × (Hasta BSA / 1,73)',
    formulaEn: 'Absolute eGFR (mL/min) = Indexed eGFR × (Patient BSA / 1.73)',
    methodologyTr: 'Standart 1,73 m² yüzey alanına normalize edilmiş eGFR’yi hastanın kendi vücut yüzey alanına dönüştürerek bireysel ilaç klirensi tahminini düzeltir.',
    methodologyEn: 'Converts BSA-standardized eGFR back to unindexed mL/min clearance to guide individual drug dosing.',
    limitationsTr: [
      'Belirgin obezitede de-endeksleme gerçek GFR’yi abartabileceğinden ilaç toksisitesini önlemek için CrCl ve klinik düzey izlemi ile birlikte değerlendirilmelidir.'
    ],
    limitationsEn: [
      'In severe obesity, BSA de-indexing may overestimate drug clearance; correlate with drug levels and clinical response.'
    ],
    psychiatryRelevanceTr: 'Düşük vücut ağırlıklı yaşlılarda veya anoreksiya nervozada endeksli eGFR normal görünse bile mutlak renal klirens düşük olabilir ve lityum/pregabalin birikimine yol açabilir.',
    psychiatryRelevanceEn: 'In low-body-weight older adults or anorexia nervosa, absolute clearance may be substantially lower than indexed eGFR, risking lithium or pregabalin accumulation.',
    references: [
      'KDIGO 2024 Clinical Practice Guideline for CKD — Drug Dosing Section.',
      'FDA Guidance for Industry: Pharmacokinetics in Patients with Impaired Renal Function.'
    ],
    connections: [
      buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'CKD-EPI 2021 eGFR', 'CKD-EPI 2021 eGFR'),
      buildMedCalcLink('bsa-mosteller', 'vucut-yuzey-alani-mosteller', 'body-surface-area-mosteller', 'VYA (Mosteller)', 'BSA (Mosteller)'),
      buildPrescribingLink('pregabalin', 'Reçeteleme Asistanı: Pregabalin', 'Prescribing Assistant: Pregabalin')
    ]
  },
  'uacr': {
    id: 'uacr',
    formulaTr: 'uACR (mg/g) = İdrar Albümin (mg/L) / İdrar Kreatinin (g/L) | mg/mmol = mg/g ÷ 8,84',
    formulaEn: 'uACR (mg/g) = Urine Albumin (mg/L) / Urine Creatinine (g/L) | mg/mmol = mg/g ÷ 8.84',
    methodologyTr: 'Spot idrarda idrar konsantrasyon değişkenliğini kreatinin ile normalize ederek glomerüler hasar ve albüminüriyi KDIGO A1 (<30), A2 (30–300) ve A3 (>300 mg/g) evrelerine ayırır.',
    methodologyEn: 'Normalizes spot urine albumin to creatinine to classify albuminuria per KDIGO A1 (<30), A2 (30–300), and A3 (>300 mg/g).',
    limitationsTr: [
      'Ateş, idrar yolu enfeksiyonu, yoğun egzersiz, menstrüasyon ve dekompanse kalp yetmezliğinde geçici yükselme olabilir; kalıcı albüminüri için 3 ay içinde ≥2 pozitif ölçüm gerekir.'
    ],
    limitationsEn: [
      'Transient elevation occurs with UTI, fever, vigorous exercise, or menstruation; persistent albuminuria requires ≥2 elevated samples over 3 months.'
    ],
    psychiatryRelevanceTr: 'Uzun süreli lityum tedavisi gören veya antipsikotik ilişkili diyabet/hipertansiyon gelişen hastalarda erken nefropati taramasında eGFR ile birlikte değerlendirilir.',
    psychiatryRelevanceEn: 'Used alongside eGFR to screen for early nephropathy in chronic lithium therapy or antipsychotic-associated diabetes/hypertension.',
    references: [
      'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease.'
    ],
    connections: [
      buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'CKD-EPI 2021 eGFR', 'CKD-EPI 2021 eGFR'),
      buildLabAtlasLink('egfr', 'egfr', 'egfr', 'eGFR Lab Rehberi', 'eGFR Lab Guide'),
      buildMedPsychLink('ckd', 'kronik-bobrek-hastaligi', 'chronic-kidney-disease', 'KBH & Psikiyatri', 'CKD & Psychiatry')
    ]
  },
  'child-pugh': {
    id: 'child-pugh',
    formulaTr: 'Toplam Puan (5–15) = Bilirubin + Albümin + INR + Asit + Ensefalopati (A: 5–6 | B: 7–9 | C: 10–15)',
    formulaEn: 'Total Score (5–15) = Bilirubin + Albumin + INR + Ascites + Encephalopathy (A: 5–6 | B: 7–9 | C: 10–15)',
    methodologyTr: 'Her beş klinik/biyokimyasal bileşene 1–3 puan verilir. Karaciğer sirozu şiddetini ve hepatik ilaç klirens kapasitesini sınıflandırır.',
    methodologyEn: 'Scores five parameters (1–3 points each) to stage cirrhosis severity and guide hepatic drug dose reductions.',
    limitationsTr: [
      'Asit ve ensefalopati değerlendirmesi gözlemciye bağlıdır; INR varfarin veya koagülopatiden etkilenebilir. MELD-Na transplantasyon önceliği için ayrıca kullanılır.'
    ],
    limitationsEn: [
      'Ascites and encephalopathy grading is partially subjective; INR may reflect anticoagulation. Use MELD-Na for transplant prioritization.'
    ],
    psychiatryRelevanceTr: 'KÜB/FDA etiketlerinde duloksetin, agomelatin, valproat, klozapin, ketiapin, risperidon ve SSRI doz ayarlamaları doğrudan Child-Pugh sınıfına göre tanımlanır.',
    psychiatryRelevanceEn: 'Prescribing labels explicitly tie duloxetine, agomelatine, valproate, quetiapine, risperidone, and SSRI restrictions/dose caps to Child-Pugh classes.',
    references: [
      'Pugh RN, et al. Transection of the oesophagus for bleeding oesophageal varices. Br J Surg. 1973;60(8):646-649.',
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ],
    connections: [
      buildLabAtlasLink('bilirubin', 'bilirubin', 'bilirubin', 'Bilirubin Lab Rehberi', 'Bilirubin Lab Guide'),
      buildLabAtlasLink('inr', 'inr', 'inr', 'INR Lab Rehberi', 'INR Lab Guide'),
      buildMedPsychLink('hepatic-encephalopathy', 'hepatik-ensefalopati', 'hepatic-encephalopathy', 'Hepatik Ensefalopati', 'Hepatic Encephalopathy'),
      buildPrescribingLink('valproate', 'Reçeteleme Asistanı: Valproat', 'Prescribing Assistant: Valproate')
    ]
  },
  'fib-4': {
    id: 'fib-4',
    formulaTr: 'FIB-4 = (Yaş × AST) / (Trombosit [10⁹/L] × √ALT)',
    formulaEn: 'FIB-4 = (Age × AST) / (Platelets [10⁹/L] × √ALT)',
    methodologyTr: 'MASLD (NAFLD) ve kronik hepatitlerde ileri fibrozis taraması için birinci basamak non-invaziv indeks (<1,30 düşük risk; <2,0 ≥65 yaşta; >2,67 yüksek risk).',
    methodologyEn: 'First-line non-invasive fibrosis screening index (<1.30 low risk, or <2.0 if age ≥65; >2.67 high risk of advanced fibrosis).',
    limitationsTr: [
      '35 yaş altında duyarlılığı, 65 yaş üzerinde özgüllüğü azalır. Akut hepatit veya ilaç dışı trombositopenide yanıltıcı yükselme görülür.'
    ],
    limitationsEn: [
      'Reduced accuracy <35 and >65 years; acute transaminitis or non-hepatic thrombocytopenia falsely inflates FIB-4.'
    ],
    psychiatryRelevanceTr: 'Metabolik sendromlu/antipsikotik kullanan hastalarda MASLD steatozundan ileri fibrozisi ayırt etmede ve alkol kullanım bozukluğunda karaciğer riskini taramada pratiktir.',
    psychiatryRelevanceEn: 'Useful for triaging MASLD progression in patients with antipsychotic-associated metabolic syndrome or chronic alcohol use disorder.',
    references: [
      'Sterling RK, et al. Development of a simple noninvasive index to predict significant fibrosis in patients with HIV/HCV coinfection. Hepatology. 2006;43(6):1317-1325.',
      'EASL–EASD–EASO Clinical Practice Guidelines on MASLD (2024).'
    ],
    connections: [
      buildMedCalcLink('apri', 'apri-skoru', 'apri-score', 'APRI Skoru', 'APRI Score'),
      buildLabAtlasLink('ast', 'ast', 'ast', 'AST Lab Rehberi', 'AST Lab Guide'),
      buildMedPsychLink('chronic-liver-disease', 'kronik-karaciger-hastaligi', 'chronic-liver-disease', 'Kronik Karaciğer Hastalığı', 'Chronic Liver Disease')
    ]
  },
  'apri': {
    id: 'apri',
    formulaTr: 'APRI = [(AST / AST Üst Normal Sınırı) / Trombosit (10⁹/L)] × 100',
    formulaEn: 'APRI = [(AST / AST ULN) / Platelets (10⁹/L)] × 100',
    methodologyTr: 'AST yüksekliği ve portal hipertansiyona ikincil trombosit düşüşünü birleştirerek siroz/belirgin fibrozis olasılığını tahmin eder.',
    methodologyEn: 'Combines AST ratio to upper limit of normal with platelet count to estimate cirrhosis/fibrosis likelihood.',
    limitationsTr: [
      'Laboratuvarın kendi AST ULN değeri kullanılmalıdır; akut alkolik hepatit veya ilaç kaynaklı akut AST sıçramasında fibrozis olmadan yükselebilir.'
    ],
    limitationsEn: [
      'Use local laboratory AST ULN; acute hepatocellular injury without chronic fibrosis elevates APRI.'
    ],
    psychiatryRelevanceTr: 'Alkol kullanım bozukluğu veya valproat/karbamazepin maruziyeti olan hastalarda trombositopeni ile birlikte sessiz siroz taramasına katkı sağlar.',
    psychiatryRelevanceEn: 'Helps screen for silent cirrhosis when thrombocytopenia accompanies alcohol use disorder or long-term mood stabilizer therapy.',
    references: [
      'Wai CT, et al. A simple noninvasive index can predict both significant fibrosis and cirrhosis in patients with chronic hepatitis C. Hepatology. 2003;38(2):518-526.'
    ],
    connections: [
      buildMedCalcLink('fib-4', 'fib-4-indeksi', 'fib-4-index', 'FIB-4 İndeksi', 'FIB-4 Index'),
      buildLabAtlasLink('platelets', 'trombosit', 'platelets', 'Trombosit Lab Rehberi', 'Platelets Lab Guide')
    ]
  },
  'ast-alt-ratio': {
    id: 'ast-alt-ratio',
    formulaTr: 'De Ritis Oranı = AST / ALT',
    formulaEn: 'De Ritis Ratio = AST / ALT',
    methodologyTr: 'Hepatoselüler hasar etiyolojisini (alkol, siroz vs MASLD/ilaç) ve ekstrahepatik AST kaynaklarını (iskelet kası/NMS) değerlendirmede yardımcı oran.',
    methodologyEn: 'Supports pattern recognition across MASLD, cirrhosis, alcohol-related injury, and extrahepatic muscle AST release.',
    limitationsTr: [
      'Tek başına tanısal değildir; kas hasarı (rabdomiyoliz, NMS, ağır egzersiz) ve hemoliz ALT’ye göre AST’yi orantısız artırabilir.'
    ],
    limitationsEn: [
      'Not diagnostic alone; skeletal muscle injury (rhabdomyolysis, NMS, strenuous exercise) and hemolysis disproportionately elevate AST.'
    ],
    psychiatryRelevanceTr: 'Alkol kullanım bozukluğunda ≥2,0 paterni tipiktir; ayrıca nöroleptik malign sendromda CK yüksekliği ile beraber AST>ALT görülmesi karaciğer hasarı ile karıştırılmamalıdır.',
    psychiatryRelevanceEn: 'Values ≥2.0 suggest alcohol-associated liver disease; in neuroleptic malignant syndrome, check CK because muscle breakdown also raises AST>ALT.',
    references: [
      'Botros M, Sikaris KA. The De Ritis Ratio: The Test of Time. Clin Biochem Rev. 2013;34(3):117-130.'
    ],
    connections: [
      buildLabAtlasLink('ast', 'ast', 'ast', 'AST Lab Rehberi', 'AST Lab Guide'),
      buildLabAtlasLink('alt', 'alt', 'alt', 'ALT Lab Rehberi', 'ALT Lab Guide'),
      buildLabAtlasLink('ggt', 'ggt', 'ggt', 'GGT Lab Rehberi', 'GGT Lab Guide')
    ]
  },
  'map': {
    id: 'map',
    formulaTr: 'MAP = DKB + (SKB − DKB) / 3',
    formulaEn: 'MAP = DBP + (SBP − DBP) / 3',
    methodologyTr: 'Bir kardiyak döngünün diyastolde geçen yaklaşık üçte ikilik süresini ağırlıklandırarak ortalama arter perfüzyon basıncını tahmin eder.',
    methodologyEn: 'Weights diastole (~2/3 of the cardiac cycle) to estimate mean arterial organ perfusion pressure.',
    limitationsTr: [
      'Belirgin taşikardide (>120 atım/dk) diyastol kısaldığı için klasik 1/3 formülü hafif sapma gösterebilir.'
    ],
    limitationsEn: [
      'Marked tachycardia shortens diastole and slightly alters the 1/3 weighting assumption.'
    ],
    psychiatryRelevanceTr: 'Klozapin/ketiapin titrasyonu, nöroleptik ajitasyon protokolleri, MAOI hipertansif kriz veya SNRI/stimülan kan basıncı izleminde perfüzyon değerlendirmesine yardımcı olur.',
    psychiatryRelevanceEn: 'Supports hemodynamic safety monitoring during clozapine/quetiapine titration, acute sedation, SNRI/stimulant checks, or hypertensive crises.',
    references: [
      'ESC/ESH Guidelines for the Management of Arterial Hypertension.'
    ],
    connections: [
      buildMedCalcLink('orthostatic-bp', 'ortostatik-kan-basinci', 'orthostatic-blood-pressure', 'Ortostatik Kan Basıncı', 'Orthostatic BP'),
      buildMedPsychLink('hypertension', 'hipertansiyon', 'hypertension', 'Hipertansiyon & Psikiyatri', 'Hypertension & Psychiatry')
    ]
  },
  'orthostatic-bp': {
    id: 'orthostatic-bp',
    formulaTr: 'ΔSKB = Ayakta SKB − Yatarak SKB | ΔDKB = Ayakta DKB − Yatarak DKB',
    formulaEn: 'ΔSBP = Standing SBP − Supine SBP | ΔDBP = Standing DBP − Supine DBP',
    methodologyTr: 'En az 5 dakika supin istirahat sonrası ölçüm ile ayağa kalktıktan sonraki 1–3. dakika ölçümleri kıyaslanır. Konsensüs eşiği: SKB’de ≥20 mmHg veya DKB’de ≥10 mmHg düşüş (supin hipertansiyonda ≥30 mmHg SKB düşüşü).',
    methodologyEn: 'Compares supine BP (after ≥5 min rest) to standing BP at 1–3 min. Consensus criterion: ≥20 mmHg SBP drop or ≥10 mmHg DBP drop (≥30 mmHg SBP drop in supine hypertension).',
    limitationsTr: [
      'Gecikmiş ortostatik hipotansiyon 3 dakikadan sonra ortaya çıkabilir; semptomatik hastalarda 5–10 dk izlem gerekebilir.'
    ],
    limitationsEn: [
      'Delayed orthostatic hypotension can manifest beyond 3 minutes; extend standing checks if symptoms persist.'
    ],
    psychiatryRelevanceTr: 'Klozapin, ketiapin, klorpromazin, risperidon, trazodon ve tersiyer amin TSA’ların alfa-1 adrenerjik blokajına bağlı senkop ve geriatrik düşme riskini ölçmede doğrudan klinik değer taşır.',
    psychiatryRelevanceEn: 'Directly quantifies alpha-1 adrenergic blockade risk (syncope, falls) with clozapine, quetiapine, chlorpromazine, risperidone, trazodone, and TCAs.',
    references: [
      'Freeman R, et al. Consensus statement on the definition of orthostatic hypotension, neurally mediated syncope and the postural tachycardia syndrome. Clin Auton Res. 2011;21(2):69-72.'
    ],
    connections: [
      buildMedPsychLink('orthostatic-hypotension-psych', 'ortostatik-hipotansiyon-psikofarmakoloji', 'orthostatic-hypotension-psychopharmacology', 'Ortostatik Hipotansiyon & Psikofarmakoloji', 'Orthostatic Hypotension & Psychopharmacology'),
      buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin', 'Prescribing Assistant: Clozapine'),
      buildPrescribingLink('quetiapine', 'Reçeteleme Asistanı: Ketiapin', 'Prescribing Assistant: Quetiapine')
    ]
  },
  'homa-ir': {
    id: 'homa-ir',
    formulaTr: 'HOMA-IR = (Açlık Glukozu [mmol/L] × Açlık İnsülini [µIU/mL]) / 22,5',
    formulaEn: 'HOMA-IR = (Fasting Glucose [mmol/L] × Fasting Insulin [µIU/mL]) / 22.5',
    methodologyTr: 'En az 8–12 saat açlık sonrası bazal glukoz-insülin dengesinden hepatik ağırlıklı insülin direncini tahmin eder (mg/dL × µIU/mL ÷ 405 eşdeğeridir).',
    methodologyEn: 'Estimates basal insulin resistance from fasting glucose and insulin (equivalent to mg/dL × µIU/mL ÷ 405).',
    limitationsTr: [
      'Eksojen insülin kullanan hastalarda, akut hastalıkta veya tokluk örneklerinde geçersizdir. İnsülin immünassay yöntemleri arasında farklılıklar olduğundan tek evrensel tanısal kesim noktası yoktur.'
    ],
    limitationsEn: [
      'Invalid under exogenous insulin therapy, acute illness, or non-fasting samples. Lacks a universal diagnostic cutoff across different insulin assays.'
    ],
    psychiatryRelevanceTr: 'Olanzapin, klozapin ve ketiapin tedavisi altında normoglisemik kalsa bile erken dönemde gelişen insülin direncini saptamada açlık glukozuna ek erken uyarı işlevi görebilir.',
    psychiatryRelevanceEn: 'Helps detect early insulin resistance under olanzapine, clozapine, or quetiapine before overt fasting hyperglycemia develops.',
    references: [
      'Matthews DR, et al. Homeostasis model assessment: insulin resistance and beta-cell function from fasting plasma glucose and insulin concentrations in man. Diabetologia. 1985;28(7):412-419.'
    ],
    connections: [
      buildMedCalcLink('homa-b', 'homa-b', 'homa-b', 'HOMA-B', 'HOMA-B'),
      buildLabAtlasLink('insulin', 'insulin', 'insulin', 'İnsülin Lab Rehberi', 'Insulin Lab Guide'),
      buildMedPsychLink('insulin-resistance', 'insulin-direnci', 'insulin-resistance', 'İnsülin Direnci & Psikiyatri', 'Insulin Resistance & Psychiatry')
    ]
  },
  'homa-b': {
    id: 'homa-b',
    formulaTr: 'HOMA-B (%) = (20 × Açlık İnsülini [µIU/mL]) / (Açlık Glukozu [mmol/L] − 3,5)',
    formulaEn: 'HOMA-B (%) = (20 × Fasting Insulin [µIU/mL]) / (Fasting Glucose [mmol/L] − 3.5)',
    methodologyTr: 'Açlık glukozu >3,5 mmol/L (>63 mg/dL) şartı altında bazal pankreatik beta-hücre insülin salgılama yanıtını yüzde olarak tahmin eder.',
    methodologyEn: 'Estimates steady-state beta-cell secretory output (%) strictly when fasting glucose exceeds 3.5 mmol/L (>63 mg/dL).',
    limitationsTr: [
      'Açlık glukozu ≤3,5 mmol/L iken payda sıfır/negatif olacağından hesaplama matematiksel olarak geçersizdir ve engellenir. Eksojen insülin veya sülfonilüre altında güvenilmezdir.'
    ],
    limitationsEn: [
      'Mathematically invalid and blocked when fasting glucose is ≤3.5 mmol/L; unreliable under exogenous insulin or secretagogues.'
    ],
    psychiatryRelevanceTr: 'İleri insülin direnci veya antipsikotik ilişkili diyabette beta-hücre rezervinin kompansatuar yanıtını HOMA-IR ile birlikte yorumlamak için kullanılır.',
    psychiatryRelevanceEn: 'Interpreted alongside HOMA-IR to evaluate compensatory insulin secretion versus beta-cell decline in antipsychotic-associated dysglycemia.',
    references: [
      'Matthews DR, et al. Diabetologia. 1985;28(7):412-419.'
    ],
    connections: [
      buildMedCalcLink('homa-ir', 'homa-ir', 'homa-ir', 'HOMA-IR', 'HOMA-IR'),
      buildLabAtlasLink('glucose', 'glukoz', 'glucose', 'Glukoz Lab Rehberi', 'Glucose Lab Guide')
    ]
  },
  'estimated-ldl': {
    id: 'estimated-ldl',
    formulaTr: 'Friedewald = TK − HDL − (TG/5) [TG <400] | Sampson-NIH = TK/0,948 − HDL/0,971 − (TG/8,56 + TG×NonHDL/2140 − TG²/16100) − 9,44 [TG ≤800]',
    formulaEn: 'Friedewald = TC − HDL − (TG/5) [TG <400] | Sampson-NIH = TC/0.948 − HDL/0.971 − (TG/8.56 + TG×NonHDL/2140 − TG²/16100) − 9.44 [TG ≤800]',
    methodologyTr: 'Trigliserid <400 mg/dL iken her iki eşitliği, TG ≥400 mg/dL düzeyinde ise Friedewald’ı engelleyerek TG ≤800 mg/dL’ye kadar geçerli Sampson-NIH 2020 ve Non-HDL-K sonuçlarını sunar.',
    methodologyEn: 'Calculates both equations when TG <400 mg/dL; blocks Friedewald at TG ≥400 mg/dL while providing Sampson-NIH 2020 up to TG 800 mg/dL alongside Non-HDL-C.',
    limitationsTr: [
      'TG >800 mg/dL veya Tip III disbetalipoproteinemide her iki formül de kullanılmamalıdır; direkt LDL veya ApoB ölçümü gerekir.'
    ],
    limitationsEn: [
      'Neither equation is valid for TG >800 mg/dL or dysbetalipoproteinemia; obtain direct LDL-C or ApoB.'
    ],
    psychiatryRelevanceTr: 'Ketiapin, olanzapin ve klozapin kullanan hastalarda sık görülen hipertrigliseridemide Friedewald LDL’yi yapay olarak düşük gösterebileceğinden Sampson-NIH 2020 ve Non-HDL-K daha güvenli izlem sağlar.',
    psychiatryRelevanceEn: 'Psychotropic-associated hypertriglyceridemia (olanzapine, clozapine, quetiapine) causes Friedewald to underestimate LDL-C; Sampson-NIH 2020 and Non-HDL-C prevent false reassurance.',
    references: [
      'Friedewald WT, Levy RI, Fredrickson DS. Clin Chem. 1972;18(6):499-502.',
      'Sampson M, et al. A New Equation for Calculation of Low-Density Lipoprotein Cholesterol in Patients With Normolipidemia and/or Hypertriglyceridemia. JAMA Cardiol. 2020;5(5):540-548.'
    ],
    connections: [
      buildMedCalcLink('non-hdl-c', 'non-hdl-kolesterol', 'non-hdl-cholesterol', 'Non-HDL Kolesterol', 'Non-HDL Cholesterol'),
      buildLabAtlasLink('ldl-cholesterol', 'ldl-kolesterol', 'ldl-cholesterol', 'LDL Lab Rehberi', 'LDL Lab Guide'),
      buildLabAtlasLink('triglycerides', 'trigliseridler', 'triglycerides', 'Trigliserid Lab Rehberi', 'Triglycerides Lab Guide')
    ]
  },
  'non-hdl-c': {
    id: 'non-hdl-c',
    formulaTr: 'Non-HDL-K = Total Kolesterol − HDL Kolesterol',
    formulaEn: 'Non-HDL-C = Total Cholesterol − HDL Cholesterol',
    methodologyTr: 'LDL, VLDL, IDL ve kalıntı lipoproteinlerdeki tüm aterojenik kolesterol yükünü açlık gerektirmeden hesaplar.',
    methodologyEn: 'Captures all atherogenic ApoB-containing lipoproteins (LDL, VLDL, IDL, remnants) without requiring fasting.',
    limitationsTr: [
      'Çok yüksek trigliserid düzeylerinde pankreatit riski için trigliseridin kendisi ayrıca izlenmelidir.'
    ],
    limitationsEn: [
      'Independent triglyceride monitoring remains essential for acute pancreatitis risk at severely elevated TG.'
    ],
    psychiatryRelevanceTr: 'Açlık kanı veremeyen ağır psikiyatrik hastalarda tokluktan bağımsız güvenilir kardiyometabolik takip göstergesidir.',
    psychiatryRelevanceEn: 'Ideal fasting-independent atherogenic lipid marker in psychiatric outpatients or inpatients unable to fast reliably.',
    references: [
      'Mach F, et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J. 2020;41(1):111-188.'
    ],
    connections: [
      buildMedCalcLink('estimated-ldl', 'tahmini-ldl-kolesterol', 'estimated-ldl-cholesterol', 'Tahmini LDL Kolesterol', 'Estimated LDL-C'),
      buildLabAtlasLink('total-cholesterol', 'total-kolesterol', 'total-cholesterol', 'Total Kolesterol Lab Rehberi', 'Total Cholesterol Lab Guide')
    ]
  },
  'hba1c-eag': {
    id: 'hba1c-eag',
    formulaTr: 'eAG (mg/dL) = (28,7 × HbA1c [%]) − 46,7 | eAG (mmol/L) = eAG (mg/dL) ÷ 18,016',
    formulaEn: 'eAG (mg/dL) = (28.7 × HbA1c [%]) − 46.7 | eAG (mmol/L) = eAG (mg/dL) ÷ 18.016',
    methodologyTr: 'ADAG uluslararası çok merkezli çalışmasından türetilen doğrusal dönüşüm ile son ~2–3 aylık ortalama glukoz düzeyini hastaya anlaşılır birimlere çevirir.',
    methodologyEn: 'ADAG-derived linear equation translating NGSP HbA1c (%) into ~2–3 month average plasma glucose.',
    limitationsTr: [
      'Demir eksikliği anemisi, hemoliz, kan transfüzyonu, hemoglobinopatiler, gebelik ve ileri KBH durumlarında HbA1c/eAG ilişkisi bozulur.'
    ],
    limitationsEn: [
      'Unreliable in iron deficiency, hemolytic anemia, recent transfusion, hemoglobinopathies, pregnancy, or advanced CKD.'
    ],
    psychiatryRelevanceTr: 'Antipsikotik metabolik izleminde hastayla diyabet/prediyabet riskini somut ortalama kan şekeri üzerinden paylaşmak ve hızlı glukoz yükselmelerinde açlık glukozu ile farkı görmek için kullanılır.',
    psychiatryRelevanceEn: 'Supports shared decision-making during antipsychotic metabolic monitoring and highlights discrepancies when rapid drug-induced hyperglycemia occurs.',
    references: [
      'Nathan DM, et al. Translating the A1C assay into estimated average glucose values (ADAG Study). Diabetes Care. 2008;31(8):1473-1478.'
    ],
    connections: [
      buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'HbA1c Lab Rehberi', 'HbA1c Lab Guide'),
      buildMedPsychLink('diabetes-mellitus', 'diyabetes-mellitus', 'diabetes-mellitus', 'Diyabet & Psikiyatri', 'Diabetes & Psychiatry')
    ]
  },
  'corrected-sodium': {
    id: 'corrected-sodium',
    formulaTr: 'Katz = Na + 1,6 × [(Glukoz_mg/dL − 100)/100] | Hillier = Na + 2,4 × [(Glukoz_mg/dL − 100)/100]',
    formulaEn: 'Katz = Na + 1.6 × [(Glucose_mg/dL − 100)/100] | Hillier = Na + 2.4 × [(Glucose_mg/dL − 100)/100]',
    methodologyTr: 'Hiperglisemi hücre dışı ozmotik sıvı çekilmesine yol açarak serum sodyumunu yapay olarak düşürür; Katz (1,6) klasik standardı, Hillier (2,4) özellikle >400 mg/dL glukoz düzeylerindeki düzeltmeyi gösterir.',
    methodologyEn: 'Adjusts dilutional hyponatremia from osmotic water shift during hyperglycemia using both Katz (1.6) and Hillier (2.4, particularly >400 mg/dL).',
    limitationsTr: [
      'Diyabetik ketoasidoz veya hiperosmolar hiperglisemik durumda seri elektrolit ve etkin ozmolalite takibi yerine geçmez.'
    ],
    limitationsEn: [
      'Does not replace serial electrolytes and effective tonicity monitoring during DKA/HHS resuscitation.'
    ],
    psychiatryRelevanceTr: 'SSRI/SNRI/karbamazepin ilişkili SIADH ayırıcı tanısında, antipsikotik ilişkili yeni tanı hiperglisemi/DKA vakalarında gerçek hiponatreminin ayırt edilmesini sağlar.',
    psychiatryRelevanceEn: 'Prevents misattributing hyperglycemic translocational hyponatremia to SSRI/carbamazepine-induced SIADH during antipsychotic-associated DKA.',
    references: [
      'Katz MA. Hyperglycemia-induced hyponatremia—calculation of expected serum sodium depression. N Engl J Med. 1973;289(16):843-844.',
      'Hillier TA, Abbott RD, Barrett EJ. Hyponatremia: evaluating the correction factor for hyperglycemia. Am J Med. 1999;106(4):399-403.'
    ],
    connections: [
      buildMedCalcLink('serum-osmolality', 'serum-ozmolalitesi', 'calculated-serum-osmolality', 'Serum Ozmolalitesi', 'Serum Osmolality'),
      buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'Sodyum Lab Rehberi', 'Sodium Lab Guide'),
      buildMedPsychLink('hyponatremia', 'hiponatremi', 'hyponatremia', 'Hiponatremi & Psikiyatri', 'Hyponatremia & Psychiatry')
    ]
  },
  'corrected-calcium': {
    id: 'corrected-calcium',
    formulaTr: 'Düzeltilmiş Ca (mg/dL) = Ölçülen Ca + 0,8 × (4,0 − Albümin [g/dL])',
    formulaEn: 'Corrected Ca (mg/dL) = Measured Ca + 0.8 × (4.0 − Albumin [g/dL])',
    methodologyTr: 'Albümine bağlı fraksiyondaki değişimi Payne denklemi ile düzelterek total kalsiyumun fizyolojik serbest kalsiyum durumunu daha iyi yansıtmasını sağlar.',
    methodologyEn: 'Payne equation adjusting total serum calcium for altered albumin-bound fraction.',
    limitationsTr: [
      'Asit-baz dengesizliği (alkaloz/asidoz), kritik hastalık, hiperfosfatemi ve ağır hipoalbüminemide yanıltıcı olabilir; kesin karar için iyonize kalsiyum ölçülmelidir.'
    ],
    limitationsEn: [
      'May misclassify calcium status in acid-base disturbances, critical illness, or severe hypoalbuminemia; obtain ionized calcium when clinically discordant.'
    ],
    psychiatryRelevanceTr: 'Lityum ilişkili hiperkalsemi/hiperparatiroidizm taramasında ve yeme bozukluklarında eşlik eden hipoalbümineminin kalsiyum yorumuna etkisini düzeltmede kullanılır.',
    psychiatryRelevanceEn: 'Essential when screening for lithium-associated hyperparathyroidism or interpreting calcium in eating disorders with hypoalbuminemia.',
    references: [
      'Payne RB, et al. Interpretation of serum calcium in patients with abnormal serum proteins. Br Med J. 1973;4(5893):643-646.'
    ],
    connections: [
      buildLabAtlasLink('calcium', 'kalsiyum', 'calcium', 'Kalsiyum Lab Rehberi', 'Calcium Lab Guide'),
      buildMedPsychLink('calcium-disorders', 'kalsiyum-bozukluklari', 'calcium-disorders', 'Kalsiyum Bozuklukları & Psikiyatri', 'Calcium Disorders & Psychiatry')
    ]
  },
  'anion-gap': {
    id: 'anion-gap',
    formulaTr: 'AG = Na − (Cl + HCO₃⁻) | AG(K⁺) = (Na + K) − (Cl + HCO₃⁻) | Figge Albümin Düzeltmesi = AG + 2,5 × (4,0 − Alb [g/dL])',
    formulaEn: 'AG = Na − (Cl + HCO₃⁻) | AG(K⁺) = (Na + K) − (Cl + HCO₃⁻) | Figge Albumin Correction = AG + 2.5 × (4.0 − Alb [g/dL])',
    methodologyTr: 'Ölçülemeyen anyon yükünü tahmin eder; albümin başlıca ölçülemeyen anyon olduğundan Figge (1998) düzeltmesi hipoalbüminemide gizli yüksek anyon açıklı asidozu yakalar.',
    methodologyEn: 'Estimates unmeasured serum anions; includes Figge (1998) albumin adjustment to prevent hypoalbuminemia from masking high-gap metabolic acidosis.',
    limitationsTr: [
      'Normal aralık iyon-selektif elektrot analizörüne göre değişir (~8–12 mEq/L K⁺ hariç); lityum gibi yüksek konsantrasyonlu katyonlar veya bromür/iyodür anyon açığını değiştirebilir.'
    ],
    limitationsEn: [
      'Reference range depends on analyzer methodology (~8–12 mEq/L without K⁺); severe lithium toxicity (cationic) or hyperlipidemia can artifactually lower the anion gap.'
    ],
    psychiatryRelevanceTr: 'İntihar girişimi/aşırı doz (salisilat, toksik alkol, metformin/laktat, lityum toksisitesinde düşük AG ipucu) ve alkol/açlık ketoasidozunun acil ayrımında kritik önemdedir.',
    psychiatryRelevanceEn: 'Critical in toxicology/overdose workups (salicylates, toxic alcohols, ketoacidosis; note severe lithium toxicity can paradoxically narrow the anion gap).',
    references: [
      'Figge J, Jabor A, Kazda A, Fencl V. Anion gap and hypoalbuminemia. Crit Care Med. 1998;26(11):1807-1810.',
      'Kraut JA, Madias NE. Serum anion gap: its uses and limitations in clinical medicine. Clin J Am Soc Nephrol. 2007;2(1):162-174.'
    ],
    connections: [
      buildMedCalcLink('serum-osmolality', 'serum-ozmolalitesi', 'calculated-serum-osmolality', 'Serum Ozmolalitesi', 'Serum Osmolality'),
      buildLabAtlasLink('bicarbonate', 'bikarbonat', 'bicarbonate', 'Bikarbonat Lab Rehberi', 'Bicarbonate Lab Guide')
    ]
  },
  'serum-osmolality': {
    id: 'serum-osmolality',
    formulaTr: 'Hesaplanan Ozmolalite = 2×Na + (Glukoz/18) + (BUN/2,8) | Efektif Tonisite = 2×Na + (Glukoz/18)',
    formulaEn: 'Calculated Osmolality = 2×Na + (Glucose/18) + (BUN/2.8) | Effective Tonicity = 2×Na + (Glucose/18)',
    methodologyTr: 'Üre hücre zarlarından serbestçe geçtiği için gerçek ozmotik su kaymasını belirleyen efektif ozmolalite (tonisite) üreyi dışlar. Ölçülen ozmolalite girilirse ozmolal açığı hesaplar.',
    methodologyEn: 'Distinguishes total calculated osmolality from effective tonicity (which excludes urea as an ineffective osmole) and computes osmolal gap if measured osmolality is supplied.',
    limitationsTr: [
      'Normal ozmolal açık toksik alkol zehirlenmesini geç dönemde tamamen dışlamaz; klinik toksidrom ve kan gazı ile birlikte değerlendirilmelidir.'
    ],
    limitationsEn: [
      'A normal osmolal gap does not exclude late-presenting toxic alcohol ingestion after metabolism into organic acids.'
    ],
    psychiatryRelevanceTr: 'Psikojenik polidipsi/SIADH hiponatremsinin gerçek hipotonisite doğrulamasında ve etanol/metanol/etilen glikol alımlarında ozmolal açık taramasında doğrudan kullanılır.',
    psychiatryRelevanceEn: 'Essential for confirming true hypotonicity in psychogenic polydipsia/SIADH and screening for ethanol or toxic alcohol ingestion via osmolal gap.',
    references: [
      'Martín-Calderón JL, et al. Choice of the best equation for plasma osmolality calculation: comparison of fourteen formulae. Clin Biochem. 2015;48(7-8):529-533.'
    ],
    connections: [
      buildMedCalcLink('corrected-sodium', 'duzeltilmis-sodyum', 'corrected-sodium-hyperglycemia', 'Düzeltilmiş Sodyum', 'Corrected Sodium'),
      buildMedCalcLink('anion-gap', 'anyon-acigi', 'serum-anion-gap', 'Anyon Açığı', 'Anion Gap'),
      buildMedPsychLink('hyponatremia', 'hiponatremi', 'hyponatremia', 'Hiponatremi & Psikiyatri', 'Hyponatremia & Psychiatry')
    ]
  },
  'smoking-pack-years': {
    id: 'smoking-pack-years',
    formulaTr: 'Paket-Yıl = (Günlük Sigara Adedi ÷ 20) × Kullanım Yılı',
    formulaEn: 'Pack-Years = (Cigarettes per day ÷ 20) × Years smoked',
    methodologyTr: '1 paketin 20 sigara kabul edildiği standart kümülatif tütün maruziyeti ölçütü.',
    methodologyEn: 'Standard cumulative tobacco exposure metric assuming 20 cigarettes per pack.',
    limitationsTr: [
      'Nargile, elektronik sigara veya farklı nikotin ürünlerinin aromatik hidrokarbon yükünü tek başına yansıtmaz (CYP1A2 indüksiyonunu yapan nikotin değil tütün dumanındaki polisiklik aromatik hidrokarbonlardır).'
    ],
    limitationsEn: [
      'Does not quantify nicotine-only vapes (note: CYP1A2 induction is driven by polycyclic aromatic hydrocarbons in combustible tobacco smoke, not nicotine replacement).'
    ],
    psychiatryRelevanceTr: 'Şizofreni ve duygudurum bozukluklarında yoğun sigara içimi CYP1A2 enzimini indükleyerek klozapin, olanzapin, duloksetin ve fluvoksamin düzeylerini düşürür; hastaneye yatışta veya sigarayı bırakınca kan düzeyi hızla toksisiteye yükselebilir.',
    psychiatryRelevanceEn: 'Tobacco smoke induces CYP1A2 and lowers clozapine, olanzapine, duloxetine, and fluvoxamine exposure; abrupt smoking cessation (e.g., inpatient admission) risks rebound toxicity.',
    references: [
      'Taylor DM, et al. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.) — Smoking & Psychotropics.',
      'USPSTF Lung Cancer Screening Recommendation Statement.'
    ],
    connections: [
      buildLabAtlasLink('clozapine', 'klozapin-duzeyi', 'clozapine-level', 'Klozapin TDM Rehberi', 'Clozapine TDM Guide'),
      buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin', 'Prescribing Assistant: Clozapine'),
      buildPrescribingLink('olanzapine', 'Reçeteleme Asistanı: Olanzapin', 'Prescribing Assistant: Olanzapine')
    ]
  }
};

export function getMedCalcMeta(id: string): MedCalcMetaItem | undefined {
  return MEDCALC_META_ITEMS.find((item) => item.id === id);
}
