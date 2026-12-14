// src/utils/searchNormalization.ts
// Lightweight shared query normalizer & US/UK/TR equivalence mapper (safe for client & build scripts).

export function normalizeSearchText(str: string): string {
  if (!str) return '';
  return str
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const US_UK_EQUIVALENT_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['behavior', 'behaviour'],
  ['behavioral', 'behavioural'],
  ['counseling', 'counselling'],
  ['counselor', 'counsellor'],
  ['pediatric', 'paediatric'],
  ['anemia', 'anaemia'],
  ['etiology', 'aetiology'],
  ['estrogen', 'oestrogen'],
  ['hematology', 'haematology'],
  ['diarrhea', 'diarrhoea'],
  ['edema', 'oedema'],
  ['fetus', 'foetus'],
  ['gynecology', 'gynaecology'],
  ['hemoglobin', 'haemoglobin'],
  ['leukopenia', 'leucopenia'],
  ['hospitalization', 'hospitalisation'],
  ['depersonalization', 'depersonalisation'],
  ['derealization', 'derealisation'],
  ['somatization', 'somatisation'],
  ['stigmatization', 'stigmatisation'],
  ['stabilizer', 'stabiliser'],
  ['tranquilizer', 'tranquilliser'],
  ['generalized', 'generalised'],
  ['specialization', 'specialisation'],
  ['orthopedic', 'orthopaedic'],
  ['hyponatremia', 'hyponatraemia'],
  ['hyperkalemia', 'hyperkalaemia'],
  ['hypokalemia', 'hypokalaemia'],
  ['hypercalcemia', 'hypercalcaemia'],
  ['hypocalcemia', 'hypocalcaemia'],
  ['hyperglycemia', 'hyperglycaemia'],
  ['hypoglycemia', 'hypoglycaemia'],
  ['anesthesia', 'anaesthesia'],
  ['dyspnea', 'dyspnoea'],
  ['ischemia', 'ischaemia'],
  ['leukocytosis', 'leucocytosis'],
  ['tumor', 'tumour'],
  ['sulfate', 'sulphate'],
  ['stabilize', 'stabilise'],
  ['hospitalized', 'hospitalised'],
  ['specialized', 'specialised'],
  ['personalized', 'personalised'],
  ['utilize', 'utilise'],
  ['acetaminophen', 'paracetamol'],
  ['epinephrine', 'adrenaline'],
  ['norepinephrine', 'noradrenaline'],
  ['psychotherapy', 'talking therapies']
];

const PAIR_REGEXES = US_UK_EQUIVALENT_PAIRS.map(([us, uk]) => ({
  us,
  uk,
  usRe: new RegExp(`\\b${us}\\b`, 'gi'),
  ukRe: new RegExp(`\\b${uk}\\b`, 'gi')
}));

const UK_TO_US_TOKEN_MAP: Record<string, string> = Object.fromEntries(
  US_UK_EQUIVALENT_PAIRS.filter(([, uk]) => !uk.includes(' ')).map(([us, uk]) => [uk, us])
);

const INTENT_STOP_TOKENS = new Set<string>([
  'nedir',
  'nelerdir',
  'nasil',
  'ne',
  've',
  'ile',
  'icin',
  'mi',
  'miyim',
  'mu',
  'mü',
  'what',
  'is',
  'are',
  'the',
  'a',
  'an',
  'and',
  'or',
  'of',
  'for',
  'in',
  'to',
  'vs',
  'guide',
  'rehberi'
]);

/**
 * Computes an order-independent, US/UK-folded intent key for cannibalization
 * and duplicate-intent clustering audits.
 */
export function computeQueryIntentKey(phrase: string): string {
  const norm = normalizeSearchText(phrase);
  if (!norm) return '';
  const tokens = norm
    .split(/\s+/)
    .map((tok) => UK_TO_US_TOKEN_MAP[tok] || tok)
    .filter((tok) => tok.length > 0 && !INTENT_STOP_TOKENS.has(tok));
  if (tokens.length === 0) return norm;
  return Array.from(new Set(tokens)).sort().join(' ');
}

/**
 * Generates legitimate US <-> UK spelling or BNF/NHS regional equivalents for an English phrase.
 * Only emits variants that differ from the normalized input phrase.
 */
export function generateEnRegionalVariants(phrase: string): string[] {
  const clean = phrase.trim();
  if (!clean) return [];
  const lower = clean.toLowerCase();
  const variants = new Set<string>();

  for (const { us, uk, usRe, ukRe } of PAIR_REGEXES) {
    if (usRe.test(lower)) {
      variants.add(lower.replace(usRe, uk));
    }
    if (ukRe.test(lower)) {
      variants.add(lower.replace(ukRe, us));
    }
  }

  variants.delete(lower);
  return Array.from(variants);
}
