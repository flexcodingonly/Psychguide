export type ReaderTheme = 'default' | 'ivory' | 'paper' | 'midnight' | 'oled';
export type ReaderDensity = 'comfortable' | 'compact' | 'ultra';
export type ReaderFontFamily = 'default' | 'serif' | 'sans';
export type ReaderWidth = 'narrow' | 'optimal' | 'wide';

export interface ReaderPreferences {
  version: 1;
  theme: ReaderTheme;
  density: ReaderDensity;
  fontFamily: ReaderFontFamily;
  fontSizeScale: number;
  lineHeight: number;
  readingWidth: ReaderWidth;
}

export const READER_FEATURE_FLAG = true;
export const READER_FEATURE_STORAGE_KEY = 'trpsych_reader_enabled';
export const READER_PREFS_STORAGE_KEY = 'trpsych_reader_prefs_v1';

export const DEFAULT_READER_PREFERENCES: ReaderPreferences = {
  version: 1,
  theme: 'default',
  density: 'comfortable',
  fontFamily: 'default',
  fontSizeScale: 1,
  lineHeight: 1.65,
  readingWidth: 'optimal'
};

export const READER_WIDTH_PX: Record<ReaderWidth, number> = {
  narrow: 680,
  optimal: 780,
  wide: 940
};

const VALID_THEMES = new Set<ReaderTheme>(['default', 'ivory', 'paper', 'midnight', 'oled']);
const VALID_DENSITIES = new Set<ReaderDensity>(['comfortable', 'compact', 'ultra']);
const VALID_FONTS = new Set<ReaderFontFamily>(['default', 'serif', 'sans']);
const VALID_WIDTHS = new Set<ReaderWidth>(['narrow', 'optimal', 'wide']);

export function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value * 100) / 100));
}

export function isReaderFeatureEnabled(): boolean {
  if (!READER_FEATURE_FLAG) return false;
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('reader') === 'off') return false;
    } catch {
      // ignore invalid URLSearchParams
    }
    try {
      const flag = window.localStorage.getItem(READER_FEATURE_STORAGE_KEY);
      if (flag === 'false') return false;
    } catch {
      // localStorage disabled — keep feature enabled safely in memory
    }
  }
  return true;
}

export function sanitizeReaderPreferences(raw: unknown): ReaderPreferences {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...DEFAULT_READER_PREFERENCES };
  }
  const obj = raw as Record<string, unknown>;
  const theme = VALID_THEMES.has(obj.theme as ReaderTheme)
    ? (obj.theme as ReaderTheme)
    : DEFAULT_READER_PREFERENCES.theme;
  const density = VALID_DENSITIES.has(obj.density as ReaderDensity)
    ? (obj.density as ReaderDensity)
    : DEFAULT_READER_PREFERENCES.density;
  const fontFamily = VALID_FONTS.has(obj.fontFamily as ReaderFontFamily)
    ? (obj.fontFamily as ReaderFontFamily)
    : DEFAULT_READER_PREFERENCES.fontFamily;
  const readingWidth = VALID_WIDTHS.has(obj.readingWidth as ReaderWidth)
    ? (obj.readingWidth as ReaderWidth)
    : DEFAULT_READER_PREFERENCES.readingWidth;

  return {
    version: 1,
    theme,
    density,
    fontFamily,
    fontSizeScale: clampNumber(obj.fontSizeScale, 0.9, 1.3, DEFAULT_READER_PREFERENCES.fontSizeScale),
    lineHeight: clampNumber(obj.lineHeight, 1.45, 2.0, DEFAULT_READER_PREFERENCES.lineHeight),
    readingWidth
  };
}

export function loadReaderPreferences(): ReaderPreferences {
  if (typeof window === 'undefined') return { ...DEFAULT_READER_PREFERENCES };
  try {
    const raw = window.localStorage.getItem(READER_PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_READER_PREFERENCES };
    return sanitizeReaderPreferences(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_READER_PREFERENCES };
  }
}

export function saveReaderPreferences(prefs: ReaderPreferences): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const clean = sanitizeReaderPreferences(prefs);
    window.localStorage.setItem(READER_PREFS_STORAGE_KEY, JSON.stringify(clean));
    return true;
  } catch {
    return false;
  }
}

export function resetReaderPreferences(): ReaderPreferences {
  const next = { ...DEFAULT_READER_PREFERENCES };
  saveReaderPreferences(next);
  return next;
}

export function areReaderPreferencesModified(prefs: ReaderPreferences): boolean {
  return (
    prefs.theme !== DEFAULT_READER_PREFERENCES.theme ||
    prefs.density !== DEFAULT_READER_PREFERENCES.density ||
    prefs.fontFamily !== DEFAULT_READER_PREFERENCES.fontFamily ||
    prefs.fontSizeScale !== DEFAULT_READER_PREFERENCES.fontSizeScale ||
    prefs.lineHeight !== DEFAULT_READER_PREFERENCES.lineHeight ||
    prefs.readingWidth !== DEFAULT_READER_PREFERENCES.readingWidth
  );
}
