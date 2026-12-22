export type QtcGender = 'male' | 'female';
export type QtcSeverity = 'normal' | 'borderline' | 'prolonged' | 'danger' | 'invalid';
export type QtcBaselineMethod = 'unknown' | 'fridericia' | 'bazett' | 'framingham' | 'hodges';
export type QtcDeltaStatus =
  | 'none'
  | 'validated_fridericia'
  | 'recalculated_from_raw_fridericia'
  | 'unknown_method'
  | 'uncomparable_method'
  | 'invalid_baseline';

export interface QtcCalculationBounds {
  minQtMs?: number;
  maxQtMs?: number;
  minHrBpm?: number;
  maxHrBpm?: number;
}

export interface QtcCalculationOptions {
  baselineMethod?: QtcBaselineMethod;
  baselineRawQtMs?: number | null;
  baselineHrBpm?: number | null;
  qrsWideOrPaced?: boolean;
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
  baselineMethod: QtcBaselineMethod;
  baselineComputedQtcF: number | null;
  deltaQtc: number | null;
  deltaStatus: QtcDeltaStatus;
  isDeltaDanger: boolean;
  cautionFlags: {
    wideQrsOrPaced: boolean;
    hrExtreme: boolean;
    bazettDivergenceMs: number | null;
  };
}

export function calculateQtcMetrics(
  qtMs: number | null,
  heartRateBpm: number | null,
  gender: QtcGender = 'male',
  baselineQtcMs: number | null = null,
  bounds: QtcCalculationBounds = {},
  options: QtcCalculationOptions = {}
): QtcCalculationResult {
  const minQtMs = bounds.minQtMs ?? 150;
  const maxQtMs = bounds.maxQtMs ?? 900;
  const minHrBpm = bounds.minHrBpm ?? 20;
  const maxHrBpm = bounds.maxHrBpm ?? 250;

  const upperLimitNormal = gender === 'male' ? 430 : 450;
  const borderlineLimit = gender === 'male' ? 450 : 470;
  const baselineMethod: QtcBaselineMethod = options.baselineMethod ?? 'unknown';
  const wideQrsOrPaced = Boolean(options.qrsWideOrPaced);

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
      baselineMethod,
      baselineComputedQtcF: null,
      deltaQtc: null,
      deltaStatus: 'none',
      isDeltaDanger: false,
      cautionFlags: {
        wideQrsOrPaced,
        hrExtreme: false,
        bazettDivergenceMs: null
      }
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
      baselineMethod,
      baselineComputedQtcF: null,
      deltaQtc: null,
      deltaStatus: 'none',
      isDeltaDanger: false,
      cautionFlags: {
        wideQrsOrPaced,
        hrExtreme: false,
        bazettDivergenceMs: null
      }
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

  let baselineComputedQtcF: number | null = null;
  let deltaQtc: number | null = null;
  let deltaStatus: QtcDeltaStatus = 'none';

  const hasRawBaseline =
    options.baselineRawQtMs !== undefined && options.baselineRawQtMs !== null &&
    options.baselineHrBpm !== undefined && options.baselineHrBpm !== null;

  if (hasRawBaseline) {
    const bQt = options.baselineRawQtMs as number;
    const bHr = options.baselineHrBpm as number;
    if (
      Number.isFinite(bQt) && bQt >= minQtMs && bQt <= maxQtMs &&
      Number.isFinite(bHr) && bHr >= minHrBpm && bHr <= maxHrBpm
    ) {
      baselineComputedQtcF = Math.round(bQt / Math.cbrt(60 / bHr));
      deltaQtc = fridericia - baselineComputedQtcF;
      deltaStatus = 'recalculated_from_raw_fridericia';
    } else {
      deltaStatus = 'invalid_baseline';
    }
  } else if (baselineQtcMs !== null) {
    const baselineValid =
      Number.isFinite(baselineQtcMs) && baselineQtcMs >= 200 && baselineQtcMs <= 700;
    if (!baselineValid) {
      deltaStatus = 'invalid_baseline';
    } else if (baselineMethod === 'fridericia') {
      baselineComputedQtcF = Math.round(baselineQtcMs);
      deltaQtc = fridericia - baselineQtcMs;
      deltaStatus = 'validated_fridericia';
    } else if (baselineMethod === 'unknown') {
      deltaStatus = 'unknown_method';
    } else {
      deltaStatus = 'uncomparable_method';
    }
  }

  const isDeltaDanger = deltaQtc !== null && deltaQtc >= 60;
  const hrExtreme = heartRateBpm < 50 || heartRateBpm > 100;
  const bazettDivergenceMs = Math.abs(bazett - fridericia);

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
    baselineMethod,
    baselineComputedQtcF,
    deltaQtc,
    deltaStatus,
    isDeltaDanger,
    cautionFlags: {
      wideQrsOrPaced,
      hrExtreme,
      bazettDivergenceMs
    }
  };
}
