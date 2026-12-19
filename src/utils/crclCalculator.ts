export type CrclSex = 'male' | 'female';

export type CrclCategory = 'normal' | 'mild' | 'moderate' | 'severe' | 'invalid';

export interface CrclCalculationInput {
  ageRaw: string;
  weightRaw: string;
  creatinineRaw: string;
  sex: CrclSex;
  isEn?: boolean;
}

export interface CrclCalculationResult {
  valid: boolean;
  errorCode: 'invalid_age' | 'invalid_weight' | 'invalid_creatinine' | null;
  errorMessage: string | null;
  crclMlMin: number | null;
  rawCrclMlMin: number | null;
  unitLabel: 'mL/min' | 'mL/dk';
  category: CrclCategory;
  interpretation: string | null;
  limitationsNote: string;
}

const CRCL_CLINICAL_BOUNDARIES = [10, 30, 50, 60, 80, 90] as const;

function formatCrclDisplay(raw: number): number {
  const nearestInt = Math.round(raw);
  if (Math.abs(raw - nearestInt) < 1e-6) {
    return nearestInt;
  }
  const nearBoundary = CRCL_CLINICAL_BOUNDARIES.some((b) => Math.abs(raw - b) <= 1);
  if (!nearBoundary) {
    return nearestInt;
  }
  const oneDecimal = Math.round(raw * 10) / 10;
  const crossesBoundaryAtOneDecimal = CRCL_CLINICAL_BOUNDARIES.some(
    (b) => (raw < b && oneDecimal >= b) || (raw >= b && oneDecimal < b)
  );
  if (!crossesBoundaryAtOneDecimal) {
    return oneDecimal;
  }
  const twoDecimal = Math.round(raw * 100) / 100;
  const crossesAtTwo = CRCL_CLINICAL_BOUNDARIES.some(
    (b) => (raw < b && twoDecimal >= b) || (raw >= b && twoDecimal < b)
  );
  if (!crossesAtTwo) {
    return twoDecimal;
  }
  return Math.floor(raw * 100) / 100;
}

const parseFiniteNumber = (raw: string): number | null => {
  if (!raw || raw.trim() === '') return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : null;
};

export function calculateCockcroftGaultCrCl({
  ageRaw,
  weightRaw,
  creatinineRaw,
  sex,
  isEn = false
}: CrclCalculationInput): CrclCalculationResult {
  const age = parseFiniteNumber(ageRaw);
  const weight = parseFiniteNumber(weightRaw);
  const creatinine = parseFiniteNumber(creatinineRaw);
  const unitLabel = isEn ? 'mL/min' : 'mL/dk';

  const limitationsNote = isEn
    ? 'Adult equation (18–120 years; pediatric Schwartz equation is separate). Cockcroft-Gault (mL/min) is NOT interchangeable with body-surface-area-indexed lab eGFR (mL/min/1.73 m²). Actual body weight can overestimate clearance in obesity or fluid overload; unstable AKI or severe sarcopenia limits accuracy. Never auto-convert directly into patient-specific doses without clinician and label verification.'
    : 'Erişkin formülüdür (18–120 yaş; pediyatrik Schwartz denklemi ayrıdır). Cockcroft-Gault CrCl (mL/dk) değeri vücut yüzey alanına göre normalize laboratuvar eGFR (mL/dk/1.73 m²) ile otomatik olarak değiştirilemez. Obezite veya ödemde gerçek vücut ağırlığı klerensi yüksek gösterebilir; akut böbrek hasarı veya ağır sarkopenide doğruluk azalır. Hekim ve KÜB doğrulaması olmadan doğrudan otomatik doz çıkarımı yapılmaz.';

  if (age === null || age < 18 || age > 120) {
    return {
      valid: false,
      errorCode: 'invalid_age',
      errorMessage: isEn
        ? 'Age must be between 18 and 120 years (pediatric Schwartz equation is separate).'
        : 'Yaş 18–120 aralığında girilmelidir (pediyatrik Schwartz denklemi ayrıdır).',
      crclMlMin: null,
      rawCrclMlMin: null,
      unitLabel,
      category: 'invalid',
      interpretation: null,
      limitationsNote
    };
  }

  if (weight === null || weight < 25 || weight > 280) {
    return {
      valid: false,
      errorCode: 'invalid_weight',
      errorMessage: isEn
        ? 'Weight must be between 25 and 280 kg.'
        : 'Ağırlık 25–280 kg arasında olmalıdır.',
      crclMlMin: null,
      rawCrclMlMin: null,
      unitLabel,
      category: 'invalid',
      interpretation: null,
      limitationsNote
    };
  }

  if (creatinine === null || creatinine < 0.2 || creatinine > 15) {
    return {
      valid: false,
      errorCode: 'invalid_creatinine',
      errorMessage: isEn
        ? 'Serum creatinine must be between 0.2 and 15 mg/dL.'
        : 'Serum kreatinin 0.2–15 mg/dL aralığında olmalıdır.',
      crclMlMin: null,
      rawCrclMlMin: null,
      unitLabel,
      category: 'invalid',
      interpretation: null,
      limitationsNote
    };
  }

  const rawCrclMlMin =
    (((140 - age) * weight) / (72 * creatinine)) * (sex === 'female' ? 0.85 : 1);
  const crclMlMin = formatCrclDisplay(rawCrclMlMin);

  let category: CrclCategory = 'normal';
  let interpretation = isEn ? 'CrCl >= 90 mL/min (Normal range)' : 'CrCl >= 90 mL/dk (Normal aralık)';

  if (rawCrclMlMin < 30) {
    category = 'severe';
    interpretation = isEn
      ? 'CrCl < 30 mL/min (Severely reduced — check renal contraindications)'
      : 'CrCl < 30 mL/dk (Ağır azalma — Renal kontrendikasyon/kısıt kontrolü)';
  } else if (rawCrclMlMin < 60) {
    category = 'moderate';
    interpretation = isEn
      ? 'CrCl 30–59 mL/min (Moderately reduced — check labeling)'
      : 'CrCl 30–59 mL/dk (Orta azalma — KÜB doz kontrolü)';
  } else if (rawCrclMlMin < 90) {
    category = 'mild';
    interpretation = isEn
      ? 'CrCl 60–89 mL/min (Mildly reduced)'
      : 'CrCl 60–89 mL/dk (Hafif azalma)';
  }

  return {
    valid: true,
    errorCode: null,
    errorMessage: null,
    crclMlMin,
    rawCrclMlMin,
    unitLabel,
    category,
    interpretation,
    limitationsNote
  };
}
