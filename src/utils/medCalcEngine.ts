// src/utils/medCalcEngine.ts
// Verified, pure local clinical calculation engine for MedCalc Hub (20 calculators).
// Supports Turkish comma (',') and dot ('.') decimals; performs zero network/storage calls.

export function parseClinicalDecimal(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Reject whitespace inside number, multiple signs, scientific notation ambiguity, or non-numeric chars
  if (!/^[+-]?\d+(?:[.,]\d+)?$/.test(trimmed)) {
    return null;
  }
  const normalized = trimmed.replace(',', '.');
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function roundTo(value: number, decimals = 1): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export interface CalcValidationError {
  ok: false;
  errorCode: string;
  errorTr: string;
  errorEn: string;
}

// ---------------------------------------------------------------------------
// 1. CKD-EPI 2021 Race-Free Adult eGFR
// ---------------------------------------------------------------------------
export interface CkdEpiInput {
  ageRaw: string;
  creatinineRaw: string;
  creatinineUnit: 'mg_dl' | 'umol_l';
  sex: 'female' | 'male';
}

export type CkdEpiResult =
  | {
      ok: true;
      egfr: number;
      creatinineMgDl: number;
      stageCode: 'G1' | 'G2' | 'G3a' | 'G3b' | 'G4' | 'G5';
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateCkdEpi2021(input: CkdEpiInput): CkdEpiResult {
  const age = parseClinicalDecimal(input.ageRaw);
  const crRaw = parseClinicalDecimal(input.creatinineRaw);
  if (age === null || age < 18 || age > 120) {
    return {
      ok: false,
      errorCode: 'invalid_age',
      errorTr: 'CKD-EPI 2021 yalnızca yetişkinler (18–120 yaş) için geçerlidir.',
      errorEn: 'CKD-EPI 2021 is validated for adults only (18–120 years).'
    };
  }
  const crMgDl = crRaw === null ? null : input.creatinineUnit === 'umol_l' ? crRaw / 88.4 : crRaw;
  if (crMgDl === null || crMgDl < 0.1 || crMgDl > 30) {
    return {
      ok: false,
      errorCode: 'invalid_creatinine',
      errorTr: 'Serum kreatinin değeri fizyolojik sınırlar içinde (0,1–30 mg/dL) olmalıdır.',
      errorEn: 'Serum creatinine must be within physiological limits (0.1–30 mg/dL).'
    };
  }

  const kappa = input.sex === 'female' ? 0.7 : 0.9;
  const alpha = input.sex === 'female' ? -0.241 : -0.302;
  const sexFactor = input.sex === 'female' ? 1.012 : 1.0;

  const ratio = crMgDl / kappa;
  const egfrRaw =
    142 *
    Math.pow(Math.min(ratio, 1), alpha) *
    Math.pow(Math.max(ratio, 1), -1.2) *
    Math.pow(0.9938, age) *
    sexFactor;
  const egfr = roundTo(egfrRaw, 1);

  let stageCode: 'G1' | 'G2' | 'G3a' | 'G3b' | 'G4' | 'G5' = 'G1';
  let interpretationTr = 'G1 (≥90): Normal veya yüksek GFR kategorisi (tek başına KBH tanısı için yapısal/albüminüri kanıtı gerekir).';
  let interpretationEn = 'G1 (≥90): Normal or high GFR category (CKD diagnosis requires markers of kidney damage).';

  if (egfr < 15) {
    stageCode = 'G5';
    interpretationTr = 'G5 (<15): Böbrek yetmezliği aralığı; renal klirensli psikotroplarda (lityum, amisülpirid, gabapentinoid) kaçınma/uzman konsültasyonu gerekir.';
    interpretationEn = 'G5 (<15): Kidney failure range; avoid or seek specialist dosing for renally cleared psychotropics (lithium, amisulpride, gabapentinoids).';
  } else if (egfr < 30) {
    stageCode = 'G4';
    interpretationTr = 'G4 (15–29): İleri derecede azalmış GFR; yakın ilaç düzeyi ve doz azaltımı zorunludur.';
    interpretationEn = 'G4 (15–29): Severely decreased GFR; strict dose reduction and close therapeutic monitoring required.';
  } else if (egfr < 45) {
    stageCode = 'G3b';
    interpretationTr = 'G3b (30–44): Orta-ileri azalmış GFR; de-endekslenmiş (mutlak) eGFR ve CrCl ile ilaç dozlarını doğrulayın.';
    interpretationEn = 'G3b (30–44): Moderately to severely decreased GFR; verify drug dosing with de-indexed eGFR or CrCl.';
  } else if (egfr < 60) {
    stageCode = 'G3a';
    interpretationTr = 'G3a (45–59): Hafif-orta azalmış GFR; lityum ve renal atılımlı ajanlarda izlem sıklığını artırın.';
    interpretationEn = 'G3a (45–59): Mildly to moderately decreased GFR; increase monitoring frequency for lithium and renally cleared drugs.';
  } else if (egfr < 90) {
    stageCode = 'G2';
    interpretationTr = 'G2 (60–89): Hafif azalmış GFR (yapısal böbrek hasarı yoksa yaşla uyumlu olabilir).';
    interpretationEn = 'G2 (60–89): Mildly decreased GFR (may be age-appropriate without structural kidney damage).';
  }

  return {
    ok: true,
    egfr,
    creatinineMgDl: roundTo(crMgDl, 2),
    stageCode,
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 2. Body Surface Area (Mosteller)
// ---------------------------------------------------------------------------
export type BsaResult =
  | { ok: true; bsaM2: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculateBsaMosteller(heightCmRaw: string, weightKgRaw: string): BsaResult {
  const heightCm = parseClinicalDecimal(heightCmRaw);
  const weightKg = parseClinicalDecimal(weightKgRaw);
  if (heightCm === null || heightCm < 40 || heightCm > 250) {
    return {
      ok: false,
      errorCode: 'invalid_height',
      errorTr: 'Boy 40–250 cm aralığında olmalıdır.',
      errorEn: 'Height must be between 40 and 250 cm.'
    };
  }
  if (weightKg === null || weightKg < 2 || weightKg > 350) {
    return {
      ok: false,
      errorCode: 'invalid_weight',
      errorTr: 'Vücut ağırlığı 2–350 kg aralığında olmalıdır.',
      errorEn: 'Weight must be between 2 and 350 kg.'
    };
  }
  const bsaM2 = roundTo(Math.sqrt((heightCm * weightKg) / 3600), 2);
  return {
    ok: true,
    bsaM2,
    interpretationTr: `Hesaplanan Vücut Yüzey Alanı (Mosteller): ${bsaM2} m². Standart referans BSA (1,73 m²) ile kıyaslanarak mutlak eGFR hesabında kullanılabilir.`,
    interpretationEn: `Calculated Body Surface Area (Mosteller): ${bsaM2} m². Can be used to de-index eGFR against the 1.73 m² standard.`
  };
}

// ---------------------------------------------------------------------------
// 3. Absolute / De-indexed eGFR
// ---------------------------------------------------------------------------
export type AbsoluteEgfrResult =
  | {
      ok: true;
      absoluteEgfrMlMin: number;
      bsaM2: number;
      deltaPercent: number;
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateAbsoluteEgfr(
  indexedEgfrRaw: string,
  heightCmRaw: string,
  weightKgRaw: string
): AbsoluteEgfrResult {
  const indexed = parseClinicalDecimal(indexedEgfrRaw);
  if (indexed === null || indexed <= 0 || indexed > 250) {
    return {
      ok: false,
      errorCode: 'invalid_egfr',
      errorTr: 'Endeksli eGFR 1–250 mL/dk/1,73 m² aralığında olmalıdır.',
      errorEn: 'Indexed eGFR must be between 1 and 250 mL/min/1.73 m².'
    };
  }
  const bsaRes = calculateBsaMosteller(heightCmRaw, weightKgRaw);
  if ('errorCode' in bsaRes) return bsaRes;

  const abs = roundTo(indexed * (bsaRes.bsaM2 / 1.73), 1);
  const deltaPercent = roundTo(((abs - indexed) / indexed) * 100, 1);

  const noteTr =
    Math.abs(deltaPercent) >= 15
      ? `BSA (${bsaRes.bsaM2} m²) nedeniyle mutlak eGFR endeksli değerden %${Math.abs(deltaPercent)} sapmaktadır; ilaç dozlamasında mutlak değer dikkate alınmalıdır.`
      : `BSA (${bsaRes.bsaM2} m²) standart 1,73 m² ile yakın seyretmektedir.`;
  const noteEn =
    Math.abs(deltaPercent) >= 15
      ? `Due to BSA (${bsaRes.bsaM2} m²), absolute eGFR differs by ${Math.abs(deltaPercent)}% from indexed eGFR; consider absolute clearance for drug dosing.`
      : `BSA (${bsaRes.bsaM2} m²) is close to the 1.73 m² reference.`;

  return {
    ok: true,
    absoluteEgfrMlMin: abs,
    bsaM2: bsaRes.bsaM2,
    deltaPercent,
    interpretationTr: noteTr,
    interpretationEn: noteEn
  };
}

// ---------------------------------------------------------------------------
// 4. Urine Albumin-to-Creatinine Ratio (uACR)
// ---------------------------------------------------------------------------
export interface UacrInput {
  albuminRaw: string;
  albuminUnit: 'mg_l' | 'mg_dl';
  creatinineRaw: string;
  creatinineUnit: 'mg_dl' | 'g_l' | 'mmol_l';
}

export type UacrResult =
  | {
      ok: true;
      uacrMgPerG: number;
      uacrMgPerMmol: number;
      category: 'A1' | 'A2' | 'A3';
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateUacr(input: UacrInput): UacrResult {
  const alb = parseClinicalDecimal(input.albuminRaw);
  const cr = parseClinicalDecimal(input.creatinineRaw);
  if (alb === null || alb < 0 || alb > 20000) {
    return {
      ok: false,
      errorCode: 'invalid_albumin',
      errorTr: 'İdrar albümin değeri 0 veya pozitif geçerli bir sayı olmalıdır.',
      errorEn: 'Urine albumin must be zero or a valid positive number.'
    };
  }
  if (cr === null || cr <= 0 || cr > 1000) {
    return {
      ok: false,
      errorCode: 'invalid_urine_creatinine',
      errorTr: 'İdrar kreatinin değeri sıfırdan büyük geçerli bir sayı olmalıdır.',
      errorEn: 'Urine creatinine must be a valid positive number greater than zero.'
    };
  }

  const albMgPerL = input.albuminUnit === 'mg_dl' ? alb * 10 : alb;
  let crGPerL = cr;
  if (input.creatinineUnit === 'mg_dl') {
    crGPerL = cr * 0.01;
  } else if (input.creatinineUnit === 'mmol_l') {
    crGPerL = cr * 0.11312;
  }

  const uacrMgPerG = roundTo(albMgPerL / crGPerL, 1);
  const uacrMgPerMmol = roundTo(uacrMgPerG / 8.84, 2);

  let category: 'A1' | 'A2' | 'A3' = 'A1';
  let interpretationTr = 'A1 (<30 mg/g): Normal – hafif artmış albüminüri.';
  let interpretationEn = 'A1 (<30 mg/g): Normal to mildly increased albuminuria.';

  if (uacrMgPerG > 300) {
    category = 'A3';
    interpretationTr = 'A3 (>300 mg/g): Ciddi derecede artmış albüminüri (makroalbüminüri); lityum nefropatisi veya diyabetik nefropati açısından tekrar ölçüm ve nefroloji değerlendirmesi gerekir.';
    interpretationEn = 'A3 (>300 mg/g): Severely increased albuminuria; confirm with repeat testing and consider nephrology evaluation (e.g., lithium or diabetic nephropathy).';
  } else if (uacrMgPerG >= 30) {
    category = 'A2';
    interpretationTr = 'A2 (30–300 mg/g): Orta derecede artmış albüminüri (mikroalbüminüri); 3 ay içinde doğrulama ve kardiyometabolik/renal risk değerlendirmesi önerilir.';
    interpretationEn = 'A2 (30–300 mg/g): Moderately increased albuminuria; confirm within 3 months and assess cardiometabolic/renal risk.';
  }

  return {
    ok: true,
    uacrMgPerG,
    uacrMgPerMmol,
    category,
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 5. Child-Pugh Classification
// ---------------------------------------------------------------------------
export interface ChildPughInput {
  bilirubinRaw: string;
  bilirubinUnit: 'mg_dl' | 'umol_l';
  albuminRaw: string;
  albuminUnit: 'g_dl' | 'g_l';
  inrRaw: string;
  ascites: 'none' | 'mild' | 'moderate_severe';
  encephalopathy: 'none' | 'grade_1_2' | 'grade_3_4';
}

export type ChildPughResult =
  | {
      ok: true;
      totalScore: number;
      childClass: 'A' | 'B' | 'C';
      breakdown: {
        bilirubinPoints: 1 | 2 | 3;
        albuminPoints: 1 | 2 | 3;
        inrPoints: 1 | 2 | 3;
        ascitesPoints: 1 | 2 | 3;
        encephalopathyPoints: 1 | 2 | 3;
      };
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateChildPugh(input: ChildPughInput): ChildPughResult {
  const biliRaw = parseClinicalDecimal(input.bilirubinRaw);
  const albRaw = parseClinicalDecimal(input.albuminRaw);
  const inr = parseClinicalDecimal(input.inrRaw);

  const biliMgDl = biliRaw === null ? null : input.bilirubinUnit === 'umol_l' ? biliRaw / 17.104 : biliRaw;
  const albGDl = albRaw === null ? null : input.albuminUnit === 'g_l' ? albRaw / 10 : albRaw;

  if (biliMgDl === null || biliMgDl < 0.05 || biliMgDl > 60) {
    return {
      ok: false,
      errorCode: 'invalid_bilirubin',
      errorTr: 'Total bilirubin 0,05–60 mg/dL aralığında olmalıdır.',
      errorEn: 'Total bilirubin must be between 0.05 and 60 mg/dL.'
    };
  }
  if (albGDl === null || albGDl < 0.5 || albGDl > 7) {
    return {
      ok: false,
      errorCode: 'invalid_albumin',
      errorTr: 'Serum albümin 0,5–7,0 g/dL aralığında olmalıdır.',
      errorEn: 'Serum albumin must be between 0.5 and 7.0 g/dL.'
    };
  }
  if (inr === null || inr < 0.5 || inr > 15) {
    return {
      ok: false,
      errorCode: 'invalid_inr',
      errorTr: 'INR değeri 0,5–15 aralığında olmalıdır.',
      errorEn: 'INR must be between 0.5 and 15.'
    };
  }

  const bilirubinPoints: 1 | 2 | 3 = biliMgDl < 2 ? 1 : biliMgDl <= 3 ? 2 : 3;
  const albuminPoints: 1 | 2 | 3 = albGDl > 3.5 ? 1 : albGDl >= 2.8 ? 2 : 3;
  const inrPoints: 1 | 2 | 3 = inr < 1.7 ? 1 : inr <= 2.2 ? 2 : 3;
  const ascitesPoints: 1 | 2 | 3 = input.ascites === 'none' ? 1 : input.ascites === 'mild' ? 2 : 3;
  const encephalopathyPoints: 1 | 2 | 3 =
    input.encephalopathy === 'none' ? 1 : input.encephalopathy === 'grade_1_2' ? 2 : 3;

  const totalScore = bilirubinPoints + albuminPoints + inrPoints + ascitesPoints + encephalopathyPoints;
  const childClass: 'A' | 'B' | 'C' = totalScore <= 6 ? 'A' : totalScore <= 9 ? 'B' : 'C';

  const interpretationTr =
    childClass === 'A'
      ? 'Child-Pugh Sınıf A (5–6 puan): Kompanse karaciğer hastalığı. Çoğu psikotrop standart başlangıç dozunda verilebilir; hepatotoksik ajanlarda bazal ve takip LFT gereklidir.'
      : childClass === 'B'
        ? 'Child-Pugh Sınıf B (7–9 puan): Belirgin fonksiyonel etkilenme. Karaciğerden metabolize edilen psikotroplarda (örn. sertralin, venlafaksin, ketiapin, risperidon) belirgin doz azaltımı ve sedasyon izlemi gerekir.'
        : 'Child-Pugh Sınıf C (10–15 puan): Dekompanse karaciğer hastalığı. Valproat, duloksetin, agomelatin ve pek çok antipsikotikten kaçınılmalı; zorunlu durumlarda minimum doz veya renal atılımlı alternatifler seçilmelidir.';

  const interpretationEn =
    childClass === 'A'
      ? 'Child-Pugh Class A (5–6 points): Compensated hepatic impairment. Most psychotropics can be initiated at standard or cautious doses with baseline LFTs.'
      : childClass === 'B'
        ? 'Child-Pugh Class B (7–9 points): Significant functional compromise. Substantially reduce doses of hepatically metabolized psychotropics (e.g., sertraline, venlafaxine, quetiapine) and monitor sedation/encephalopathy.'
        : 'Child-Pugh Class C (10–15 points): Decompensated cirrhosis. Avoid valproate, duloxetine, agomelatine, and high-extraction drugs; prefer renally cleared alternatives or minimal cautiously titrated doses.';

  return {
    ok: true,
    totalScore,
    childClass,
    breakdown: {
      bilirubinPoints,
      albuminPoints,
      inrPoints,
      ascitesPoints,
      encephalopathyPoints
    },
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 6. FIB-4 Index
// ---------------------------------------------------------------------------
export type Fib4Result =
  | {
      ok: true;
      fib4: number;
      riskTier: 'low' | 'indeterminate' | 'high';
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateFib4(ageRaw: string, astRaw: string, altRaw: string, plateletsRaw: string): Fib4Result {
  const age = parseClinicalDecimal(ageRaw);
  const ast = parseClinicalDecimal(astRaw);
  const alt = parseClinicalDecimal(altRaw);
  const plt = parseClinicalDecimal(plateletsRaw);

  if (age === null || age < 18 || age > 110) {
    return {
      ok: false,
      errorCode: 'invalid_age',
      errorTr: 'FIB-4 skoru erişkinler (18–110 yaş) için tasarlanmıştır (<35 ve >65 yaşta özgüllük azalır).',
      errorEn: 'FIB-4 is intended for adults (18–110 years; reduced specificity <35 and >65 years).'
    };
  }
  if (ast === null || ast <= 0 || ast > 5000 || alt === null || alt <= 0 || alt > 5000) {
    return {
      ok: false,
      errorCode: 'invalid_transaminases',
      errorTr: 'AST ve ALT değerleri 1–5000 U/L aralığında olmalıdır.',
      errorEn: 'AST and ALT must be between 1 and 5000 U/L.'
    };
  }
  if (plt === null || plt < 5 || plt > 1500) {
    return {
      ok: false,
      errorCode: 'invalid_platelets',
      errorTr: 'Trombosit sayısı 5–1500 ×10⁹/L aralığında olmalıdır.',
      errorEn: 'Platelet count must be between 5 and 1500 ×10⁹/L.'
    };
  }

  const fib4 = roundTo((age * ast) / (plt * Math.sqrt(alt)), 2);
  const lowCutoff = age >= 65 ? 2.0 : 1.3;
  const riskTier: 'low' | 'indeterminate' | 'high' = fib4 < lowCutoff ? 'low' : fib4 <= 2.67 ? 'indeterminate' : 'high';

  const interpretationTr =
    riskTier === 'low'
      ? `Düşük ileri fibrozis olasılığı (<${lowCutoff.toFixed(2).replace('.', ',')}). Yine de alkol kullanım bozukluğu veya MASLD şüphesinde klinik bağlam esastır.`
      : riskTier === 'indeterminate'
        ? 'Belirsiz (ara) bölge (1,30–2,67): Ek non-invaziv test (elastografi / ELF) veya hepatoloji değerlendirmesi düşünülebilir.'
        : 'Yüksek ileri fibrozis olasılığı (>2,67): İleri karaciğer fibrozisi açısından hepatoloji değerlendirmesi ve hepatotoksik psikotroplardan kaçınma önerilir.';

  const interpretationEn =
    riskTier === 'low'
      ? `Low probability of advanced fibrosis (<${lowCutoff.toFixed(2)}). Always interpret alongside clinical history (e.g., MASLD or alcohol use).`
      : riskTier === 'indeterminate'
        ? 'Indeterminate zone (1.30–2.67): Consider transient elastography or secondary non-invasive fibrosis testing.'
        : 'High probability of advanced fibrosis (>2.67): Hepatology workup recommended; exercise caution with hepatotoxic psychotropics.';

  return { ok: true, fib4, riskTier, interpretationTr, interpretationEn };
}

// ---------------------------------------------------------------------------
// 7. APRI Score
// ---------------------------------------------------------------------------
export type ApriResult =
  | {
      ok: true;
      apri: number;
      tier: 'low' | 'indeterminate' | 'high';
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateApri(astRaw: string, astUlnRaw: string, plateletsRaw: string): ApriResult {
  const ast = parseClinicalDecimal(astRaw);
  const uln = parseClinicalDecimal(astUlnRaw);
  const plt = parseClinicalDecimal(plateletsRaw);

  if (ast === null || ast <= 0 || ast > 5000) {
    return { ok: false, errorCode: 'invalid_ast', errorTr: 'AST değeri 1–5000 U/L olmalıdır.', errorEn: 'AST must be 1–5000 U/L.' };
  }
  if (uln === null || uln < 10 || uln > 120) {
    return {
      ok: false,
      errorCode: 'invalid_uln',
      errorTr: 'AST üst normal sınırı (ULN) 10–120 U/L aralığında olmalıdır (tipik ~35–40 U/L).',
      errorEn: 'AST upper limit of normal (ULN) must be 10–120 U/L (typically ~35–40 U/L).'
    };
  }
  if (plt === null || plt < 5 || plt > 1500) {
    return {
      ok: false,
      errorCode: 'invalid_platelets',
      errorTr: 'Trombosit sayısı 5–1500 ×10⁹/L olmalıdır.',
      errorEn: 'Platelets must be 5–1500 ×10⁹/L.'
    };
  }

  const apri = roundTo(((ast / uln) / plt) * 100, 2);
  const tier: 'low' | 'indeterminate' | 'high' = apri < 0.5 ? 'low' : apri <= 1.5 ? 'indeterminate' : 'high';
  return {
    ok: true,
    apri,
    tier,
    interpretationTr:
      tier === 'low'
        ? 'APRI <0,50: Belirgin fibrozis olasılığı düşüktür.'
        : tier === 'indeterminate'
          ? 'APRI 0,50–1,50: Ara değer; akut hepatit veya trombositopeni dışı nedenler ekarte edilerek elastografi düşünülebilir.'
          : 'APRI >1,50: İleri fibrozis/siroz olasılığı artmıştır (akut transaminaz yüksekliğinde yalancı pozitiflik görülebilir).',
    interpretationEn:
      tier === 'low'
        ? 'APRI <0.50: Low likelihood of significant hepatic fibrosis.'
        : tier === 'indeterminate'
          ? 'APRI 0.50–1.50: Indeterminate; correlate with clinical context and secondary testing.'
          : 'APRI >1.50: Elevated likelihood of significant fibrosis/cirrhosis (acute hepatitis can falsely elevate APRI).'
  };
}

// ---------------------------------------------------------------------------
// 8. AST/ALT Ratio (De Ritis)
// ---------------------------------------------------------------------------
export type AstAltRatioResult =
  | { ok: true; ratio: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculateAstAltRatio(astRaw: string, altRaw: string): AstAltRatioResult {
  const ast = parseClinicalDecimal(astRaw);
  const alt = parseClinicalDecimal(altRaw);
  if (ast === null || ast <= 0 || ast > 10000 || alt === null || alt <= 0 || alt > 10000) {
    return {
      ok: false,
      errorCode: 'invalid_transaminases',
      errorTr: 'AST ve ALT değerleri 1–10000 U/L olmalıdır.',
      errorEn: 'AST and ALT must be between 1 and 10000 U/L.'
    };
  }
  const ratio = roundTo(ast / alt, 2);
  const interpretationTr =
    ratio >= 2.0
      ? 'De Ritis oranı ≥2,0: Alkolle ilişkili karaciğer hasarı paternini kuvvetle destekler (özellikle AST <300–500 U/L ise); ileri siroz veya kas hasarı (rabdomiyoliz/NMS) da AST’yi artırabilir.'
      : ratio > 1.0
        ? 'Oran >1,0: Kronik karaciğer hastalığında ilerleyici fibrozis, alkol kullanımı veya ekstrahepatik (kas/hemoliz) AST kaynağı açısından değerlendirilmelidir.'
        : 'Oran <1,0: MASLD (yağlı karaciğer), viral hepatit veya ilaca bağlı hepatoselüler transaminaz yüksekliği paterniyle daha uyumludur.';

  const interpretationEn =
    ratio >= 2.0
      ? 'De Ritis ratio ≥2.0: Strongly suggestive of alcohol-associated liver disease (particularly when AST <300–500 U/L); also consider cirrhosis or muscle injury (rhabdomyolysis/NMS).'
      : ratio > 1.0
        ? 'Ratio >1.0: May reflect advancing fibrosis in chronic liver disease, alcohol exposure, or non-hepatic AST elevation.'
        : 'Ratio <1.0: Commonly seen in MASLD, viral hepatitis, or hepatocellular drug-induced liver injury.';

  return { ok: true, ratio, interpretationTr, interpretationEn };
}

// ---------------------------------------------------------------------------
// 9. Mean Arterial Pressure (MAP)
// ---------------------------------------------------------------------------
export type MapResult =
  | { ok: true; mapMmHg: number; pulsePressure: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculateMap(sbpRaw: string, dbpRaw: string): MapResult {
  const sbp = parseClinicalDecimal(sbpRaw);
  const dbp = parseClinicalDecimal(dbpRaw);
  if (sbp === null || sbp < 40 || sbp > 300 || dbp === null || dbp < 20 || dbp > 200) {
    return {
      ok: false,
      errorCode: 'invalid_bp',
      errorTr: 'Sistolik (40–300 mmHg) ve diyastolik (20–200 mmHg) kan basıncı değerleri geçerli olmalıdır.',
      errorEn: 'Systolic (40–300 mmHg) and diastolic (20–200 mmHg) BP values must be valid.'
    };
  }
  if (sbp <= dbp) {
    return {
      ok: false,
      errorCode: 'sbp_le_dbp',
      errorTr: 'Sistolik kan basıncı diyastolik kan basıncından büyük olmalıdır.',
      errorEn: 'Systolic BP must be greater than diastolic BP.'
    };
  }
  const mapMmHg = roundTo(dbp + (sbp - dbp) / 3, 1);
  const pulsePressure = roundTo(sbp - dbp, 0);
  const interpretationTr =
    mapMmHg < 65
      ? 'MAP <65 mmHg: Organ perfüzyon riski / hipotansiyon uyarısı; sedatif veya alfa-bloker etkili psikotroplar bekletilip acil klinik değerlendirme yapılmalıdır.'
      : mapMmHg <= 100
        ? 'MAP 65–100 mmHg: Olağan perfüzyon aralığı.'
        : 'MAP >100 mmHg: Yüksek ortalama arter basıncı; antihipertansif uyum, SNRI/stimülan/MAOI etkisi veya beyaz önlük yanıtı değerlendirilmelidir.';
  const interpretationEn =
    mapMmHg < 65
      ? 'MAP <65 mmHg: Hypoperfusion/hypotension alert; hold hypotensive psychotropics and evaluate urgently.'
      : mapMmHg <= 100
        ? 'MAP 65–100 mmHg: Usual physiological perfusion range.'
        : 'MAP >100 mmHg: Elevated MAP; assess hypertension control and contributing agents (SNRIs, stimulants, MAOIs).';

  return { ok: true, mapMmHg, pulsePressure, interpretationTr, interpretationEn };
}

// ---------------------------------------------------------------------------
// 10. Orthostatic Blood Pressure Assessment
// ---------------------------------------------------------------------------
export interface OrthostaticBpInput {
  supineSbpRaw: string;
  supineDbpRaw: string;
  standingSbpRaw: string;
  standingDbpRaw: string;
  supineHrRaw?: string;
  standingHrRaw?: string;
}

export type OrthostaticBpResult =
  | {
      ok: true;
      sbpChange: number; // standing - supine (negative = drop)
      dbpChange: number;
      hrChange: number | null;
      meetsOrthostaticHypotension: boolean;
      meetsSupineHtThreshold: boolean;
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateOrthostaticBp(input: OrthostaticBpInput): OrthostaticBpResult {
  const sSbp = parseClinicalDecimal(input.supineSbpRaw);
  const sDbp = parseClinicalDecimal(input.supineDbpRaw);
  const stSbp = parseClinicalDecimal(input.standingSbpRaw);
  const stDbp = parseClinicalDecimal(input.standingDbpRaw);

  if (
    sSbp === null ||
    sDbp === null ||
    stSbp === null ||
    stDbp === null ||
    sSbp < 40 ||
    sSbp > 300 ||
    stSbp < 40 ||
    stSbp > 300 ||
    sDbp < 20 ||
    sDbp > 200 ||
    stDbp < 20 ||
    stDbp > 200 ||
    sSbp <= sDbp ||
    stSbp <= stDbp
  ) {
    return {
      ok: false,
      errorCode: 'invalid_orthostatic_bp',
      errorTr: 'Yatarak ve ayakta SKB/DKB değerleri geçerli olmalı ve her pozisyonda SKB > DKB olmalıdır.',
      errorEn: 'Supine and standing SBP/DBP must be valid with SBP > DBP in each position.'
    };
  }

  let hrChange: number | null = null;
  if (input.supineHrRaw?.trim() && input.standingHrRaw?.trim()) {
    const sHr = parseClinicalDecimal(input.supineHrRaw);
    const stHr = parseClinicalDecimal(input.standingHrRaw);
    if (sHr === null || stHr === null || sHr < 25 || sHr > 240 || stHr < 25 || stHr > 240) {
      return {
        ok: false,
        errorCode: 'invalid_hr',
        errorTr: 'Kalp hızı 25–240 atım/dk aralığında olmalıdır.',
        errorEn: 'Heart rate must be between 25 and 240 bpm.'
      };
    }
    hrChange = roundTo(stHr - sHr, 0);
  }

  const sbpChange = roundTo(stSbp - sSbp, 0);
  const dbpChange = roundTo(stDbp - sDbp, 0);
  const sbpDrop = sSbp - stSbp;
  const dbpDrop = sDbp - stDbp;
  const meetsOrthostaticHypotension = sbpDrop >= 20 || dbpDrop >= 10;
  const meetsSupineHtThreshold = sSbp >= 150 && sbpDrop >= 30;

  const interpretationTr = meetsOrthostaticHypotension
    ? `Ortostatik hipotansiyon kriteri karşılandı (SKB değişimi: ${sbpChange} mmHg, DKB değişimi: ${dbpChange} mmHg). Klozapin, ketiapin, klorpromazin, TSA ve trazodon titrasyonunda düşme/senkop riski açısından doz yavaşlatma ve hidrasyon değerlendirilmelidir.`
    : `Standart konsensüs ortostatik hipotansiyon eşiği (SKB ≥20 veya DKB ≥10 mmHg düşüş) karşılanmadı (SKB değişimi: ${sbpChange} mmHg, DKB değişimi: ${dbpChange} mmHg). Semptom varsa gecikmiş (≥3 dk) ölçüm tekrarlanabilir.`;

  const interpretationEn = meetsOrthostaticHypotension
    ? `Orthostatic hypotension criteria met (SBP change: ${sbpChange} mmHg, DBP change: ${dbpChange} mmHg). Review alpha-1 blocking psychotropics (clozapine, quetiapine, chlorpromazine, TCAs, trazodone), slow titration, and assess fall/syncope risk.`
    : `Standard consensus orthostatic hypotension criteria (≥20 mmHg SBP or ≥10 mmHg DBP drop) not met (SBP change: ${sbpChange} mmHg, DBP change: ${dbpChange} mmHg). Repeat delayed measurements if symptomatic.`;

  return {
    ok: true,
    sbpChange,
    dbpChange,
    hrChange,
    meetsOrthostaticHypotension,
    meetsSupineHtThreshold,
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 11. HOMA-IR & 12. HOMA-B
// ---------------------------------------------------------------------------
export interface HomaInput {
  glucoseRaw: string;
  glucoseUnit: 'mg_dl' | 'mmol_l';
  insulinRaw: string;
  insulinUnit: 'uiu_ml' | 'pmol_l';
}

export type HomaIrResult =
  | { ok: true; homaIr: number; glucoseMmol: number; insulinUiu: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

function normalizeGlucoseInsulin(input: HomaInput): { glucoseMmol: number; insulinUiu: number } | CalcValidationError {
  const g = parseClinicalDecimal(input.glucoseRaw);
  const ins = parseClinicalDecimal(input.insulinRaw);
  const glucoseMmol = g === null ? null : input.glucoseUnit === 'mg_dl' ? g / 18.016 : g;
  const insulinUiu = ins === null ? null : input.insulinUnit === 'pmol_l' ? ins / 6.945 : ins;

  if (glucoseMmol === null || glucoseMmol < 1.5 || glucoseMmol > 45) {
    return {
      ok: false,
      errorCode: 'invalid_glucose',
      errorTr: 'Açlık glukozu fizyolojik sınırlar içinde (27–810 mg/dL / 1,5–45 mmol/L) olmalıdır.',
      errorEn: 'Fasting glucose must be within physiological bounds (27–810 mg/dL / 1.5–45 mmol/L).'
    };
  }
  if (insulinUiu === null || insulinUiu <= 0 || insulinUiu > 500) {
    return {
      ok: false,
      errorCode: 'invalid_insulin',
      errorTr: 'Açlık insülini 0,1–500 µIU/mL aralığında olmalıdır.',
      errorEn: 'Fasting insulin must be between 0.1 and 500 µIU/mL.'
    };
  }
  return { glucoseMmol, insulinUiu };
}

export function calculateHomaIr(input: HomaInput): HomaIrResult {
  const norm = normalizeGlucoseInsulin(input);
  if ('errorCode' in norm) return norm;
  const homaIr = roundTo((norm.glucoseMmol * norm.insulinUiu) / 22.5, 2);
  const interpretationTr =
    homaIr >= 2.5
      ? 'HOMA-IR ≥2,5: Çoğu erişkin referansında artmış insülin direnci eğilimi ile ilişkilidir (kesin eşik laboratuvara ve popülasyona göre değişir; eksojen insülin kullanımında geçersizdir).'
      : 'HOMA-IR <2,5: Tipik erişkin insülin duyarlılığı aralığına yakındır (kesin tanı koymaz; metabolik sendrom ve açlık lipidleriyle birlikte yorumlanır).';
  const interpretationEn =
    homaIr >= 2.5
      ? 'HOMA-IR ≥2.5: Suggests elevated insulin resistance in many adult cohorts (cutoffs vary by assay and population; invalid under exogenous insulin therapy).'
      : 'HOMA-IR <2.5: Near typical insulin sensitivity range (not diagnostic alone; interpret alongside HbA1c, lipids, and BMI).';

  return {
    ok: true,
    homaIr,
    glucoseMmol: roundTo(norm.glucoseMmol, 2),
    insulinUiu: roundTo(norm.insulinUiu, 1),
    interpretationTr,
    interpretationEn
  };
}

export type HomaBResult =
  | { ok: true; homaBPercent: number; glucoseMmol: number; insulinUiu: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculateHomaB(input: HomaInput): HomaBResult {
  const norm = normalizeGlucoseInsulin(input);
  if ('errorCode' in norm) return norm;
  if (norm.glucoseMmol <= 3.5) {
    return {
      ok: false,
      errorCode: 'homa_b_glucose_too_low',
      errorTr: 'HOMA-B formülü açlık glukozu >3,5 mmol/L (>63 mg/dL) olduğunda tanımlıdır; hipoglisemide payda sıfır veya negatif olacağından hesaplama engellendi.',
      errorEn: 'HOMA-B requires fasting glucose >3.5 mmol/L (>63 mg/dL); calculation blocked to prevent division by zero or negative beta-cell values.'
    };
  }
  const homaBPercent = roundTo((20 * norm.insulinUiu) / (norm.glucoseMmol - 3.5), 1);
  return {
    ok: true,
    homaBPercent,
    glucoseMmol: roundTo(norm.glucoseMmol, 2),
    insulinUiu: roundTo(norm.insulinUiu, 1),
    interpretationTr: `Tahmini beta-hücre sekresyon indeksi (HOMA-B): %${homaBPercent}. İnsülin direnci (HOMA-IR) ile birlikte değerlendirilmelidir; tek başına tanısal eşik değildir.`,
    interpretationEn: `Estimated beta-cell function index (HOMA-B): ${homaBPercent}%. Must be interpreted alongside HOMA-IR and glycemic status, not as a standalone threshold.`
  };
}

// ---------------------------------------------------------------------------
// 13. Estimated LDL Cholesterol (Friedewald + Sampson-NIH 2020)
// ---------------------------------------------------------------------------
export interface EstimatedLdlInput {
  tcRaw: string;
  hdlRaw: string;
  tgRaw: string;
  unit: 'mg_dl' | 'mmol_l';
}

export type EstimatedLdlResult =
  | {
      ok: true;
      friedewaldMgDl: number | null;
      friedewaldBlockedReasonTr?: string;
      friedewaldBlockedReasonEn?: string;
      sampsonMgDl: number | null;
      sampsonBlockedReasonTr?: string;
      sampsonBlockedReasonEn?: string;
      nonHdlMgDl: number;
      tgMgDl: number;
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateEstimatedLdl(input: EstimatedLdlInput): EstimatedLdlResult {
  const tcIn = parseClinicalDecimal(input.tcRaw);
  const hdlIn = parseClinicalDecimal(input.hdlRaw);
  const tgIn = parseClinicalDecimal(input.tgRaw);
  const cholConv = input.unit === 'mmol_l' ? 38.67 : 1;
  const tgConv = input.unit === 'mmol_l' ? 88.57 : 1;

  if (tcIn === null || hdlIn === null || tgIn === null) {
    return {
      ok: false,
      errorCode: 'invalid_lipids',
      errorTr: 'Total kolesterol, HDL-K ve trigliserid için geçerli sayısal değerler giriniz.',
      errorEn: 'Enter valid numerical values for total cholesterol, HDL-C, and triglycerides.'
    };
  }

  const tc = tcIn * cholConv;
  const hdl = hdlIn * cholConv;
  const tg = tgIn * tgConv;

  if (tc < 40 || tc > 1200 || hdl < 5 || hdl > 250 || tg < 10 || tg > 5000) {
    return {
      ok: false,
      errorCode: 'out_of_range_lipids',
      errorTr: 'Lipid değerleri fizyolojik ölçüm sınırları dışında.',
      errorEn: 'Lipid values are outside physiological measurement bounds.'
    };
  }
  if (hdl >= tc) {
    return {
      ok: false,
      errorCode: 'hdl_ge_tc',
      errorTr: 'HDL kolesterol, total kolesterolden büyük veya eşit olamaz.',
      errorEn: 'HDL-C cannot be greater than or equal to total cholesterol.'
    };
  }

  const nonHdl = tc - hdl;
  let friedewaldMgDl: number | null = null;
  let friedewaldBlockedReasonTr: string | undefined;
  let friedewaldBlockedReasonEn: string | undefined;

  if (tg >= 400) {
    friedewaldBlockedReasonTr = 'Friedewald formülü TG ≥400 mg/dL (≥4,52 mmol/L) düzeyinde geçersizdir ve engellenmiştir.';
    friedewaldBlockedReasonEn = 'Friedewald equation is invalid and blocked at triglycerides ≥400 mg/dL (≥4.52 mmol/L).';
  } else {
    friedewaldMgDl = roundTo(Math.max(0, tc - hdl - tg / 5), 1);
  }

  let sampsonMgDl: number | null = null;
  let sampsonBlockedReasonTr: string | undefined;
  let sampsonBlockedReasonEn: string | undefined;

  if (tg > 800) {
    sampsonBlockedReasonTr = 'Sampson-NIH (2020) formülü TG >800 mg/dL için doğrulanmamıştır; direkt LDL ölçümü gerekir.';
    sampsonBlockedReasonEn = 'Sampson-NIH (2020) equation is not validated above TG 800 mg/dL; obtain direct LDL measurement.';
  } else {
    const rawSampson =
      tc / 0.948 -
      hdl / 0.971 -
      (tg / 8.56 + (tg * nonHdl) / 2140 - (tg * tg) / 16100) -
      9.44;
    sampsonMgDl = roundTo(Math.max(0, rawSampson), 1);
  }

  const interpretationTr =
    tg >= 400
      ? 'Yüksek trigliserid (≥400 mg/dL): Friedewald engellendi. Sampson-NIH 2020 (≤800 mg/dL) ve Non-HDL-K kullanılabilir veya direkt LDL istenmelidir.'
      : tg >= 200
        ? 'Trigliserid 200–399 mg/dL: Friedewald LDL’yi olduğundan düşük tahmin edebilir; Sampson-NIH 2020 ve Non-HDL-K daha güvenilir yönlendirme sağlar.'
        : 'Trigliserid <200 mg/dL: Her iki denklem uyumludur (çok düşük LDL <70 mg/dL durumunda Sampson-NIH tercih edilir).';

  const interpretationEn =
    tg >= 400
      ? 'Elevated triglycerides (≥400 mg/dL): Friedewald is blocked. Use Sampson-NIH 2020 (if ≤800 mg/dL), Non-HDL-C, or direct LDL assay.'
      : tg >= 200
        ? 'Triglycerides 200–399 mg/dL: Friedewald may underestimate LDL-C; Sampson-NIH 2020 and Non-HDL-C are more reliable.'
        : 'Triglycerides <200 mg/dL: Both equations align closely (Sampson-NIH is preferred if LDL <70 mg/dL).';

  return {
    ok: true,
    friedewaldMgDl,
    friedewaldBlockedReasonTr,
    friedewaldBlockedReasonEn,
    sampsonMgDl,
    sampsonBlockedReasonTr,
    sampsonBlockedReasonEn,
    nonHdlMgDl: roundTo(nonHdl, 1),
    tgMgDl: roundTo(tg, 0),
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 14. Non-HDL Cholesterol
// ---------------------------------------------------------------------------
export type NonHdlResult =
  | { ok: true; nonHdlMgDl: number; nonHdlMmol: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculateNonHdl(tcRaw: string, hdlRaw: string, unit: 'mg_dl' | 'mmol_l'): NonHdlResult {
  const tcIn = parseClinicalDecimal(tcRaw);
  const hdlIn = parseClinicalDecimal(hdlRaw);
  const factor = unit === 'mmol_l' ? 38.67 : 1;
  if (tcIn === null || hdlIn === null) {
    return { ok: false, errorCode: 'invalid_lipids', errorTr: 'Geçerli total kolesterol ve HDL değerleri giriniz.', errorEn: 'Enter valid TC and HDL-C values.' };
  }
  const tc = tcIn * factor;
  const hdl = hdlIn * factor;
  if (tc < 40 || tc > 1200 || hdl < 5 || hdl > 250 || hdl >= tc) {
    return { ok: false, errorCode: 'invalid_range', errorTr: 'TC > HDL ve fizyolojik sınırlar içinde olmalıdır.', errorEn: 'TC must exceed HDL and stay within physiological bounds.' };
  }
  const nonHdlMgDl = roundTo(tc - hdl, 1);
  const nonHdlMmol = roundTo((tc - hdl) / 38.67, 2);
  return {
    ok: true,
    nonHdlMgDl,
    nonHdlMmol,
    interpretationTr: `Non-HDL-K = ${nonHdlMgDl} mg/dL (${nonHdlMmol} mmol/L). Tüm aterojenik ApoB partiküllerini kapsar ve tokluk durumundan etkilenmez (genel hedefler LDL-K hedeflerinin +30 mg/dL üzerindedir).`,
    interpretationEn: `Non-HDL-C = ${nonHdlMgDl} mg/dL (${nonHdlMmol} mmol/L). Captures all atherogenic ApoB lipoproteins and does not require fasting (targets typically sit +30 mg/dL above LDL-C targets).`
  };
}

// ---------------------------------------------------------------------------
// 15. HbA1c to Estimated Average Glucose (ADAG eAG)
// ---------------------------------------------------------------------------
export type Hba1cEagResult =
  | { ok: true; eagMgDl: number; eagMmol: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculateHba1cEag(hba1cRaw: string): Hba1cEagResult {
  const a1c = parseClinicalDecimal(hba1cRaw);
  if (a1c === null || a1c < 3.5 || a1c > 20) {
    return {
      ok: false,
      errorCode: 'invalid_hba1c',
      errorTr: 'HbA1c %3,5–%20,0 (NGSP) aralığında olmalıdır.',
      errorEn: 'HbA1c must be between 3.5% and 20.0% (NGSP).'
    };
  }
  const eagMgDl = roundTo(28.7 * a1c - 46.7, 0);
  const eagMmol = roundTo(eagMgDl / 18.016, 1);
  const interpretationTr =
    a1c >= 6.5
      ? `HbA1c ≥%6,5 diyabet tanı eşiğindedir (eAG ~${eagMgDl} mg/dL). Olanzapin, klozapin veya ketiapin başlanan hastalarda metabolik protokol ve dahiliye/endokrinoloji koordinasyonu gerekir.`
      : a1c >= 5.7
        ? `HbA1c %5,7–6,4 prediyabet (artmış diyabet riski) aralığındadır (eAG ~${eagMgDl} mg/dL). Yaşam tarzı ve antipsikotik metabolik risk değerlendirmesi önerilir.`
        : `HbA1c <%5,7 normal glisemik aralıktadır (eAG ~${eagMgDl} mg/dL). Not: Anemi, hemoglobinopati ve böbrek yetmezliğinde HbA1c yanıltıcı olabilir.`;

  const interpretationEn =
    a1c >= 6.5
      ? `HbA1c ≥6.5% meets the diabetes diagnostic threshold (eAG ~${eagMgDl} mg/dL). Coordinate metabolic care, especially with olanzapine, clozapine, or quetiapine.`
      : a1c >= 5.7
        ? `HbA1c 5.7–6.4% falls within the prediabetes range (eAG ~${eagMgDl} mg/dL). Review antipsychotic metabolic risk and lifestyle intervention.`
        : `HbA1c <5.7% is within the normoglycemic range (eAG ~${eagMgDl} mg/dL). Note: Anemia, hemoglobinopathies, and CKD can alter HbA1c reliability.`;

  return { ok: true, eagMgDl, eagMmol, interpretationTr, interpretationEn };
}

// ---------------------------------------------------------------------------
// 16. Hyperglycemia-Corrected Sodium (Katz 1.6 & Hillier 2.4)
// ---------------------------------------------------------------------------
export type CorrectedSodiumResult =
  | {
      ok: true;
      katzNa: number;
      hillierNa: number;
      glucoseMgDl: number;
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateCorrectedSodium(
  measuredNaRaw: string,
  glucoseRaw: string,
  glucoseUnit: 'mg_dl' | 'mmol_l'
): CorrectedSodiumResult {
  const na = parseClinicalDecimal(measuredNaRaw);
  const gIn = parseClinicalDecimal(glucoseRaw);
  if (na === null || na < 90 || na > 200) {
    return {
      ok: false,
      errorCode: 'invalid_sodium',
      errorTr: 'Ölçülen serum sodyumu 90–200 mmol/L aralığında olmalıdır.',
      errorEn: 'Measured serum sodium must be between 90 and 200 mmol/L.'
    };
  }
  const glucoseMgDl = gIn === null ? null : glucoseUnit === 'mmol_l' ? gIn * 18.016 : gIn;
  if (glucoseMgDl === null || glucoseMgDl < 20 || glucoseMgDl > 2000) {
    return {
      ok: false,
      errorCode: 'invalid_glucose',
      errorTr: 'Glukoz 20–2000 mg/dL aralığında olmalıdır.',
      errorEn: 'Glucose must be between 20 and 2000 mg/dL.'
    };
  }

  const delta100 = glucoseMgDl > 100 ? (glucoseMgDl - 100) / 100 : 0;
  const katzNa = roundTo(na + 1.6 * delta100, 1);
  const hillierNa = roundTo(na + 2.4 * delta100, 1);

  const interpretationTr =
    glucoseMgDl <= 100
      ? 'Glukoz ≤100 mg/dL olduğundan hiperglisemi kaynaklı dilüsyonel düzeltme uygulanmadı.'
      : glucoseMgDl > 400
        ? `Glukoz >400 mg/dL düzeyinde Hillier faktörü (2,4 mEq/L / 100 mg/dL → ${hillierNa} mEq/L) hiperglisemi etkisini daha iyi yansıtabilir; Katz (1,6 → ${katzNa} mEq/L) klasik standarttır.`
        : `Hiperglisemi translokasyonel hiponatremi oluşturabilir; Katz (1,6 → ${katzNa} mEq/L) ve Hillier (2,4 → ${hillierNa} mEq/L) değerlerini birlikte izleyin.`;

  const interpretationEn =
    glucoseMgDl <= 100
      ? 'No hyperglycemia correction applied as glucose is ≤100 mg/dL.'
      : glucoseMgDl > 400
        ? `For glucose >400 mg/dL, Hillier (2.4 mEq/L per 100 mg/dL → ${hillierNa} mEq/L) may better estimate true sodium; Katz (1.6 → ${katzNa} mEq/L) is the traditional standard.`
        : `Hyperglycemia causes translocational hyponatremia; review Katz (1.6 → ${katzNa} mEq/L) alongside Hillier (2.4 → ${hillierNa} mEq/L).`;

  return {
    ok: true,
    katzNa,
    hillierNa,
    glucoseMgDl: roundTo(glucoseMgDl, 0),
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 17. Albumin-Corrected Calcium (Payne)
// ---------------------------------------------------------------------------
export type CorrectedCalciumResult =
  | { ok: true; correctedCaMgDl: number; correctedCaMmol: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculateCorrectedCalcium(
  calciumRaw: string,
  calciumUnit: 'mg_dl' | 'mmol_l',
  albuminRaw: string,
  albuminUnit: 'g_dl' | 'g_l'
): CorrectedCalciumResult {
  const caIn = parseClinicalDecimal(calciumRaw);
  const albIn = parseClinicalDecimal(albuminRaw);
  const caMgDl = caIn === null ? null : calciumUnit === 'mmol_l' ? caIn * 4.008 : caIn;
  const albGDl = albIn === null ? null : albuminUnit === 'g_l' ? albIn / 10 : albIn;

  if (caMgDl === null || caMgDl < 3 || caMgDl > 22) {
    return {
      ok: false,
      errorCode: 'invalid_calcium',
      errorTr: 'Total kalsiyum 3–22 mg/dL (0,75–5,5 mmol/L) aralığında olmalıdır.',
      errorEn: 'Total calcium must be between 3 and 22 mg/dL (0.75–5.5 mmol/L).'
    };
  }
  if (albGDl === null || albGDl < 0.5 || albGDl > 7) {
    return {
      ok: false,
      errorCode: 'invalid_albumin',
      errorTr: 'Albümin 0,5–7,0 g/dL (5–70 g/L) aralığında olmalıdır.',
      errorEn: 'Albumin must be between 0.5 and 7.0 g/dL (5–70 g/L).'
    };
  }

  const correctedCaMgDl = roundTo(caMgDl + 0.8 * (4.0 - albGDl), 2);
  const correctedCaMmol = roundTo(correctedCaMgDl / 4.008, 2);

  const interpretationTr =
    correctedCaMgDl > 10.5
      ? 'Düzeltilmiş kalsiyum yüksek (>10,5 mg/dL): Lityum ilişkili hiperparatiroidizm veya primer hiperparatiroidizm açısından PTH ve iyonize kalsiyum ile doğrulayın.'
      : correctedCaMgDl < 8.5
        ? 'Düzeltilmiş kalsiyum düşük (<8,5 mg/dL): Hipokalsemi nöromüsküler irritabilite, QTc uzaması ve depresif/anksiyöz semptomlarla ilişkili olabilir; iyonize Ca doğrulaması önerilir.'
        : 'Düzeltilmiş kalsiyum olağan referans aralığında (8,5–10,5 mg/dL). Not: Kritik hastalarda ve asit-baz bozukluklarında iyonize Ca tercih edilir.';

  const interpretationEn =
    correctedCaMgDl > 10.5
      ? 'Elevated corrected calcium (>10.5 mg/dL): Confirm with ionized calcium and PTH (consider lithium-associated hyperparathyroidism).'
      : correctedCaMgDl < 8.5
        ? 'Low corrected calcium (<8.5 mg/dL): Hypocalcemia may contribute to QTc prolongation and neuropsychiatric symptoms; verify ionized calcium.'
        : 'Corrected calcium within typical reference range (8.5–10.5 mg/dL). Note: Prefer ionized calcium in critical illness or acid-base shifts.';

  return { ok: true, correctedCaMgDl, correctedCaMmol, interpretationTr, interpretationEn };
}

// ---------------------------------------------------------------------------
// 18. Anion Gap (+ Optional K+ and Figge Albumin Correction)
// ---------------------------------------------------------------------------
export interface AnionGapInput {
  naRaw: string;
  clRaw: string;
  hco3Raw: string;
  kRaw?: string;
  albuminRaw?: string;
  albuminUnit?: 'g_dl' | 'g_l';
}

export type AnionGapResult =
  | {
      ok: true;
      anionGap: number;
      anionGapWithK: number | null;
      albuminCorrectedAg: number | null;
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateAnionGap(input: AnionGapInput): AnionGapResult {
  const na = parseClinicalDecimal(input.naRaw);
  const cl = parseClinicalDecimal(input.clRaw);
  const hco3 = parseClinicalDecimal(input.hco3Raw);

  if (na === null || na < 90 || na > 200 || cl === null || cl < 50 || cl > 150 || hco3 === null || hco3 < 2 || hco3 > 60) {
    return {
      ok: false,
      errorCode: 'invalid_electrolytes',
      errorTr: 'Na (90–200), Cl (50–150) ve HCO₃⁻ (2–60 mmol/L) değerleri geçerli olmalıdır.',
      errorEn: 'Na (90–200), Cl (50–150), and HCO₃⁻ (2–60 mmol/L) must be valid.'
    };
  }

  let anionGapWithK: number | null = null;
  if (input.kRaw?.trim()) {
    const k = parseClinicalDecimal(input.kRaw);
    if (k === null || k < 1.5 || k > 10) {
      return {
        ok: false,
        errorCode: 'invalid_potassium',
        errorTr: 'Potasyum 1,5–10,0 mmol/L aralığında olmalıdır.',
        errorEn: 'Potassium must be between 1.5 and 10.0 mmol/L.'
      };
    }
    anionGapWithK = roundTo(na + k - (cl + hco3), 1);
  }

  const anionGap = roundTo(na - (cl + hco3), 1);

  let albuminCorrectedAg: number | null = null;
  if (input.albuminRaw?.trim()) {
    const albIn = parseClinicalDecimal(input.albuminRaw);
    const albGDl = albIn === null ? null : input.albuminUnit === 'g_l' ? albIn / 10 : albIn;
    if (albGDl === null || albGDl < 0.5 || albGDl > 7) {
      return {
        ok: false,
        errorCode: 'invalid_albumin',
        errorTr: 'Albümin 0,5–7,0 g/dL (5–70 g/L) aralığında olmalıdır.',
        errorEn: 'Albumin must be between 0.5 and 7.0 g/dL (5–70 g/L).'
      };
    }
    albuminCorrectedAg = roundTo(anionGap + 2.5 * (4.0 - albGDl), 1);
  }

  const primaryAg = albuminCorrectedAg ?? anionGap;
  const interpretationTr =
    primaryAg > 16
      ? 'Yüksek anyon açıklı metabolik asidoz olasılığı (laktik asidoz, ketoasidoz, üremi, salisilat veya toksik alkol zehirlenmesi açısından acil kan gazı ve klinik değerlendirme).'
      : primaryAg >= 12
        ? 'Sınırda / hafif artmış anyon açığı (laboratuvar referans aralığı ve albümin düzeyiyle birlikte yorumlanmalıdır).'
        : 'Olağan anyon açığı aralığı (tipik ~8–12 mEq/L, K⁺ hariç; hipoalbüminemi gerçek yüksek açığı maskeleyebilir).';

  const interpretationEn =
    primaryAg > 16
      ? 'Elevated anion gap (evaluate urgently for lactic acidosis, ketoacidosis, uremia, salicylates, or toxic alcohols alongside blood gas).'
      : primaryAg >= 12
        ? 'Borderline / mildly elevated anion gap (interpret with assay reference range and serum albumin).'
        : 'Within typical anion gap range (~8–12 mEq/L without K⁺; hypoalbuminemia can mask a high-gap acidosis).';

  return {
    ok: true,
    anionGap,
    anionGapWithK,
    albuminCorrectedAg,
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 19. Calculated Serum Osmolality & Effective Osmolality (Tonicity)
// ---------------------------------------------------------------------------
export interface OsmolalityInput {
  naRaw: string;
  glucoseRaw: string;
  glucoseUnit: 'mg_dl' | 'mmol_l';
  nitrogenRaw: string;
  nitrogenKind: 'bun_mg_dl' | 'urea_mg_dl' | 'urea_mmol_l';
  measuredOsmRaw?: string;
}

export type OsmolalityResult =
  | {
      ok: true;
      calculatedOsmolality: number;
      effectiveOsmolality: number;
      osmolalGap: number | null;
      interpretationTr: string;
      interpretationEn: string;
    }
  | CalcValidationError;

export function calculateSerumOsmolality(input: OsmolalityInput): OsmolalityResult {
  const na = parseClinicalDecimal(input.naRaw);
  const gIn = parseClinicalDecimal(input.glucoseRaw);
  const nIn = parseClinicalDecimal(input.nitrogenRaw);

  if (na === null || na < 90 || na > 200) {
    return {
      ok: false,
      errorCode: 'invalid_sodium',
      errorTr: 'Sodyum 90–200 mmol/L aralığında olmalıdır.',
      errorEn: 'Sodium must be between 90 and 200 mmol/L.'
    };
  }
  const glucoseMmol = gIn === null ? null : input.glucoseUnit === 'mg_dl' ? gIn / 18 : gIn;
  if (glucoseMmol === null || glucoseMmol < 1 || glucoseMmol > 120) {
    return {
      ok: false,
      errorCode: 'invalid_glucose',
      errorTr: 'Glukoz geçerli fizyolojik sınırlar içinde olmalıdır.',
      errorEn: 'Glucose must be within physiological limits.'
    };
  }

  let ureaMmol: number | null = null;
  if (nIn !== null) {
    if (input.nitrogenKind === 'bun_mg_dl') ureaMmol = nIn / 2.8;
    else if (input.nitrogenKind === 'urea_mg_dl') ureaMmol = nIn / 6.006; // urea MW = 60.06 g/mol -> mg/dL / 6.006 = mmol/L
    else ureaMmol = nIn;
  }

  if (ureaMmol === null || ureaMmol < 0.5 || ureaMmol > 120) {
    return {
      ok: false,
      errorCode: 'invalid_bun_urea',
      errorTr: 'BUN / Üre değeri geçerli fizyolojik sınırlar içinde olmalıdır.',
      errorEn: 'BUN / Urea must be within physiological limits.'
    };
  }

  let osmolalGap: number | null = null;
  if (input.measuredOsmRaw?.trim()) {
    const meas = parseClinicalDecimal(input.measuredOsmRaw);
    if (meas === null || meas < 180 || meas > 550) {
      return {
        ok: false,
        errorCode: 'invalid_measured_osm',
        errorTr: 'Ölçülen ozmolalite 180–550 mOsm/kg aralığında olmalıdır.',
        errorEn: 'Measured osmolality must be between 180 and 550 mOsm/kg.'
      };
    }
    const calcRaw = 2 * na + glucoseMmol + ureaMmol;
    osmolalGap = roundTo(meas - calcRaw, 1);
  }

  const calculatedOsmolality = roundTo(2 * na + glucoseMmol + ureaMmol, 1);
  const effectiveOsmolality = roundTo(2 * na + glucoseMmol, 1);

  const interpretationTr =
    osmolalGap !== null && osmolalGap > 10
      ? `Ozmolal açık >10 mOsm/kg (${osmolalGap}): Etanol, metanol, etilen glikol veya diğer ölçülemeyen ozmoller açısından acil toksikolojik değerlendirme gerekir.`
      : effectiveOsmolality > 320
        ? `Efektif ozmolalite (tonisite) >320 mOsm/kg (${effectiveOsmolality}): Hiperosmolar durum / ciddi dehidratasyon uyarısı (üre etkisiz ozmol olduğu için tonisiteye dahil edilmez).`
        : effectiveOsmolality < 275
          ? `Efektif ozmolalite <275 mOsm/kg (${effectiveOsmolality}): Hipotonisite (gerçek hiponatremi / SIADH / polidipsi açısından değerlendirin).`
          : `Hesaplanan serum ozmolalitesi (${calculatedOsmolality}) ve efektif tonisite (${effectiveOsmolality} mOsm/kg) olağan aralıktadır.`;

  const interpretationEn =
    osmolalGap !== null && osmolalGap > 10
      ? `Osmolal gap >10 mOsm/kg (${osmolalGap}): Evaluate urgently for ethanol, toxic alcohols, or unmeasured osmoles.`
      : effectiveOsmolality > 320
        ? `Effective osmolality (tonicity) >320 mOsm/kg (${effectiveOsmolality}): Hyperosmolar state / severe hypertonicity alert (urea excluded as an ineffective osmole).`
        : effectiveOsmolality < 275
          ? `Effective osmolality <275 mOsm/kg (${effectiveOsmolality}): Hypotonicity (evaluate for true hyponatremia, SIADH, or psychogenic polydipsia).`
          : `Calculated osmolality (${calculatedOsmolality}) and effective tonicity (${effectiveOsmolality} mOsm/kg) fall within typical bounds.`;

  return {
    ok: true,
    calculatedOsmolality,
    effectiveOsmolality,
    osmolalGap,
    interpretationTr,
    interpretationEn
  };
}

// ---------------------------------------------------------------------------
// 20. Smoking Pack-Years
// ---------------------------------------------------------------------------
export type PackYearsResult =
  | { ok: true; packYears: number; interpretationTr: string; interpretationEn: string }
  | CalcValidationError;

export function calculatePackYears(cigarettesPerDayRaw: string, yearsRaw: string): PackYearsResult {
  const cigs = parseClinicalDecimal(cigarettesPerDayRaw);
  const yrs = parseClinicalDecimal(yearsRaw);
  if (cigs === null || cigs < 0 || cigs > 120) {
    return {
      ok: false,
      errorCode: 'invalid_cigs',
      errorTr: 'Günlük sigara adedi 0–120 aralığında olmalıdır.',
      errorEn: 'Cigarettes per day must be between 0 and 120.'
    };
  }
  if (yrs === null || yrs <= 0 || yrs > 90) {
    return {
      ok: false,
      errorCode: 'invalid_years',
      errorTr: 'Sigara kullanım süresi 0,1–90 yıl aralığında olmalıdır.',
      errorEn: 'Smoking duration must be between 0.1 and 90 years.'
    };
  }
  const packYears = roundTo((cigs / 20) * yrs, 1);
  const cypNoteTr =
    cigs >= 10
      ? 'Not: Günde ≥10 sigara içimi güçlü CYP1A2 indüksiyonu yaparak klozapin ve olanzapin plazma düzeylerini düşürebilir; sigara bırakma sonrası düzey toksisiteye yükselebilir.'
      : 'Sigara bırakma/azaltma süreçlerinde CYP1A2 substratı psikotroplarda (klozapin, olanzapin) doz yeniden değerlendirmesi unutulmamalıdır.';
  const cypNoteEn =
    cigs >= 10
      ? 'Clinical note: ≥10 cigarettes/day induces CYP1A2 and can substantially lower clozapine and olanzapine plasma levels; smoking cessation risks rebound toxicity.'
      : 'Remember to reassess CYP1A2-metabolized psychotropics (clozapine, olanzapine) whenever smoking status changes.';

  return {
    ok: true,
    packYears,
    interpretationTr: `${packYears} paket-yıl kümülatif maruziyet. ${cypNoteTr}`,
    interpretationEn: `${packYears} pack-years cumulative exposure. ${cypNoteEn}`
  };
}
