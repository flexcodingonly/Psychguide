/**
 * Pure-TS helper for semantic, parenthesis-balanced meta descriptions.
 * Avoids circular imports across seoConfig, enSymptomsData, and enContentMap.
 */

const NON_TERMINAL_ABBR_RE = /(?:^|[\s(])(?:Dr|Prof|Uzm|Doç|Mr|Mrs|Ms|St|vs|etc|ör|vb|bkz|approx|ca|fig|no|vol|ed|pp|e\.g|i\.e|et\s+al|\d+)\.$/i;

function countParenBalance(input: string): { depth: number; firstUnclosedIdx: number } {
  let depth = 0;
  let firstUnclosedIdx = -1;
  const stack: number[] = [];
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '(') {
      stack.push(i);
      depth++;
    } else if (ch === ')' && depth > 0) {
      stack.pop();
      depth--;
    }
  }
  if (stack.length > 0) {
    firstUnclosedIdx = stack[0];
  }
  return { depth, firstUnclosedIdx };
}

function stripUnmatchedClosingParens(input: string): string {
  let depth = 0;
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '(') {
      depth++;
      out += ch;
    } else if (ch === ')') {
      if (depth > 0) {
        depth--;
        out += ch;
      }
    } else {
      out += ch;
    }
  }
  return out;
}

export function formatCleanMetaDescription(text: string, maxLength = 160): string {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .replace(/(?:…|\.\.\.)+\s*$/g, '')
    .trim();
  if (!clean) return '';

  const targetCeiling = Math.min(165, Math.max(maxLength, 155));
  const hadEllipsis = /(?:…|\.\.\.)\s*$/.test(String(text || '').trim());

  if (clean.length <= targetCeiling && !hadEllipsis) {
    const bal = countParenBalance(clean);
    if (bal.depth === 0) {
      return clean;
    }
  }

  // 1. Prefer longest complete sentence ending outside parentheses up to 164 chars
  let depth = 0;
  let bestSentenceEnd = -1;
  const sentenceScanLimit = Math.min(clean.length, 164);

  for (let i = 0; i < sentenceScanLimit; i++) {
    const ch = clean[i];
    if (ch === '(') {
      depth++;
      continue;
    }
    if (ch === ')' && depth > 0) {
      depth--;
      continue;
    }
    if (depth === 0 && (ch === '.' || ch === '!' || ch === '?')) {
      const nextCh = clean[i + 1];
      const isBoundary = i === clean.length - 1 || nextCh === ' ' || nextCh === ')' || nextCh === '"' || nextCh === '”';
      if (!isBoundary) continue;
      const prefix = clean.slice(0, i + 1);
      if (NON_TERMINAL_ABBR_RE.test(prefix)) continue;
      if (prefix.length >= 50) {
        bestSentenceEnd = i + 1;
      }
    }
  }

  if (bestSentenceEnd > 0) {
    const candidate = clean.slice(0, bestSentenceEnd).trim();
    if (countParenBalance(candidate).depth === 0) {
      return stripUnmatchedClosingParens(candidate);
    }
  }

  // 2. Fallback: clause boundary (; or em/en-dash) outside parentheses
  depth = 0;
  let bestClauseEnd = -1;
  const clauseLimit = Math.min(clean.length, 162);
  for (let i = 0; i < clauseLimit; i++) {
    const ch = clean[i];
    if (ch === '(') {
      depth++;
      continue;
    }
    if (ch === ')' && depth > 0) {
      depth--;
      continue;
    }
    if (depth === 0 && i >= 55) {
      if (ch === ';' || (ch === ' ' && (clean.slice(i, i + 3) === ' — ' || clean.slice(i, i + 3) === ' – '))) {
        bestClauseEnd = i;
      }
    }
  }

  if (bestClauseEnd > 0) {
    const clause = stripUnmatchedClosingParens(
      clean.slice(0, bestClauseEnd).replace(/[,:;.\-–—\s(]+$/g, '').trim()
    );
    if (clause.length >= 50 && countParenBalance(clause).depth === 0) {
      return /[.!?]$/.test(clause) ? clause : `${clause}.`;
    }
  }

  // 3. Word-boundary slice with parenthesis safety and clean period termination (no ellipsis)
  let sliced = clean.slice(0, Math.min(targetCeiling - 1, 161));
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace > Math.floor(sliced.length * 0.55)) {
    sliced = sliced.slice(0, lastSpace);
  }

  const parenCheck = countParenBalance(sliced);
  if (parenCheck.depth > 0 && parenCheck.firstUnclosedIdx > 40) {
    sliced = sliced.slice(0, parenCheck.firstUnclosedIdx);
  }

  sliced = stripUnmatchedClosingParens(sliced)
    .replace(/[,:;.\-–—(\s]+$/g, '')
    .trim();

  if (!sliced) {
    return clean.slice(0, targetCeiling).trim();
  }
  return /[.!?]$/.test(sliced) ? sliced : `${sliced}.`;
}
