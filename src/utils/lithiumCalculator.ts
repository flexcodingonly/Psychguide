export interface LithiumEstimateInput {
  currentDoseRaw: string;
  currentLevelRaw: string;
  targetLevel: number;
  steadyStateConfirmed: boolean;
  troughRenalConfirmed: boolean;
  isEn?: boolean;
}

export interface LithiumEstimateResult {
  currentDose: number | null;
  currentLevel: number | null;
  isBlank: boolean;
  inputError: string | null;
  toxicityGuard: boolean;
  guardrailBlocked: boolean;
  rawPredicted: number | null;
  predictedRounded: number | null;
}

const parseFiniteNumber = (raw: string): number | null => {
  if (raw.trim() === '') return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : null;
};

export function calculateLithiumDoseEstimate({
  currentDoseRaw,
  currentLevelRaw,
  targetLevel,
  steadyStateConfirmed,
  troughRenalConfirmed,
  isEn = false
}: LithiumEstimateInput): LithiumEstimateResult {
  const currentDose = parseFiniteNumber(currentDoseRaw);
  const currentLevel = parseFiniteNumber(currentLevelRaw);
  const isBlank = currentDoseRaw.trim() === '' || currentLevelRaw.trim() === '';

  const inputError =
    currentDose === null || currentDose < 150 || currentDose > 3000
      ? isEn
        ? 'Current daily lithium dose must be between 150 and 3000 mg/day.'
        : 'Mevcut günlük lityum dozu 150–3000 mg/gün aralığında olmalıdır.'
      : currentLevel === null || currentLevel < 0.05 || currentLevel > 5.0
      ? isEn
        ? 'Measured serum lithium level must be between 0.05 and 5.0 mEq/L.'
        : 'Ölçülen serum lityum düzeyi 0.05–5.0 mEq/L aralığında olmalıdır.'
      : !Number.isFinite(targetLevel) || targetLevel <= 0 || targetLevel > 1.2
      ? isEn
        ? 'Target serum lithium level must be within a valid therapeutic range.'
        : 'Hedef serum lityum düzeyi geçerli terapötik aralıkta olmalıdır.'
      : null;

  const toxicityGuard = currentLevel !== null && currentLevel >= 1.2;
  const guardrailBlocked =
    !!inputError || toxicityGuard || !steadyStateConfirmed || !troughRenalConfirmed;

  const rawPredicted =
    !guardrailBlocked && currentDose !== null && currentLevel !== null
      ? currentDose * (targetLevel / currentLevel)
      : null;

  const predictedRounded =
    rawPredicted !== null ? Math.round(rawPredicted / 150) * 150 : null;

  return {
    currentDose,
    currentLevel,
    isBlank,
    inputError,
    toxicityGuard,
    guardrailBlocked,
    rawPredicted,
    predictedRounded
  };
}
