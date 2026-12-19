export type QtcGender = 'male' | 'female';
export type QtcSeverity = 'normal' | 'borderline' | 'prolonged' | 'danger' | 'invalid';

export interface QtcCalculationBounds {
  minQtMs?: number;
  maxQtMs?: number;
  minHrBpm?: number;
  maxHrBpm?: number;
}

export interface QtcCalculationResult {
  valid: boolean;
  errorCode: 'invalid_qt' | 'invalid_hr' | null;
  qtMs: number | null;
  heartRateBpm: number | null;
  rrSeconds: number | null;
  fridericia: number | null;
  bazett: number | null;
  framingham: number | null;
  hodges: number | null;
  upperLimitNormal: number;
  borderlineLimit: number;
  highRiskLimit: 500;
  severity: QtcSeverity;
  deltaQtc: number | null;
  isDeltaDanger: boolean;
}

export function calculateQtcMetrics(
  qtMs: number | null,
  heartRateBpm: number | null,
  gender: QtcGender = 'male',
  baselineQtcMs: number | null = null,
  bounds: QtcCalculationBounds = {}
): QtcCalculationResult {
  const minQtMs = bounds.minQtMs ?? 150;
  const maxQtMs = bounds.maxQtMs ?? 900;
  const minHrBpm = bounds.minHrBpm ?? 20;
  const maxHrBpm = bounds.maxHrBpm ?? 250;

  const upperLimitNormal = gender === 'male' ? 430 : 450;
  const borderlineLimit = gender === 'male' ? 450 : 470;

  if (qtMs === null || !Number.isFinite(qtMs) || qtMs < minQtMs || qtMs > maxQtMs) {
    return {
      valid: false,
      errorCode: 'invalid_qt',
      qtMs: null,
      heartRateBpm: null,
      rrSeconds: null,
      fridericia: null,
      bazett: null,
      framingham: null,
      hodges: null,
      upperLimitNormal,
      borderlineLimit,
      highRiskLimit: 500,
      severity: 'invalid',
      deltaQtc: null,
      isDeltaDanger: false
    };
  }

  if (heartRateBpm === null || !Number.isFinite(heartRateBpm) || heartRateBpm < minHrBpm || heartRateBpm > maxHrBpm) {
    return {
      valid: false,
      errorCode: 'invalid_hr',
      qtMs,
      heartRateBpm: null,
      rrSeconds: null,
      fridericia: null,
      bazett: null,
      framingham: null,
      hodges: null,
      upperLimitNormal,
      borderlineLimit,
      highRiskLimit: 500,
      severity: 'invalid',
      deltaQtc: null,
      isDeltaDanger: false
    };
  }

  const rrSeconds = 60 / heartRateBpm;
  const fridericia = Math.round(qtMs / Math.cbrt(rrSeconds));
  const bazett = Math.round(qtMs / Math.sqrt(rrSeconds));
  const framingham = Math.round(qtMs + 154 * (1 - rrSeconds));
  const hodges = Math.round(qtMs + 1.75 * (heartRateBpm - 60));

  let severity: QtcSeverity = 'normal';
  if (fridericia >= 500) severity = 'danger';
  else if (fridericia > borderlineLimit) severity = 'prolonged';
  else if (fridericia > upperLimitNormal) severity = 'borderline';

  const baselineValid =
    baselineQtcMs !== null && Number.isFinite(baselineQtcMs) && baselineQtcMs >= 200 && baselineQtcMs <= 700;
  const deltaQtc = baselineValid ? fridericia - (baselineQtcMs as number) : null;
  const isDeltaDanger = deltaQtc !== null && deltaQtc >= 60;

  return {
    valid: true,
    errorCode: null,
    qtMs,
    heartRateBpm,
    rrSeconds,
    fridericia,
    bazett,
    framingham,
    hodges,
    upperLimitNormal,
    borderlineLimit,
    highRiskLimit: 500,
    severity,
    deltaQtc,
    isDeltaDanger
  };
}
