/**
 * Pure-TS helper for semantic, parenthesis-balanced, grammatically complete meta descriptions.
 * Avoids circular imports across seoConfig, enSymptomsData, and enContentMap.
 */

const NON_TERMINAL_ABBR_RE =
  /(?:^|[\s(])(?:Dr|Prof|Uzm|Doç|Mr|Mrs|Ms|St|vs|etc|ör|vb|bkz|approx|ca|fig|no|vol|ed|pp|e\.g|i\.e|et\s+al|\d+)\.$/i;

const DANGLING_TR_RE =
  /(?:^|[\s(\["'“‘.,;:-])(ve|veya|ile|için|ancak|fakat|ama|ya|da|de|olarak|ilgili|karşı|yönelik|üzere|kapsamında|nedeniyle|sonucu|hakkında|içeren|karakterize|geliştirilmiş|olan|oranında|bulunan|sağlayan|destekleyen|görülen|ilişkili|arasında|üzerinde|altında|sonrasında|öncesinde|alanında|konusunda|bölümü|bir|iki|bu|şu|o|her|hem|ne|gibi|kadar|daha|en|çok|az|üzere|göre|ragmen|rağmen|değil|yerine|aksine|olduğu|bozulduğu|hazırladığı|fırladığında|olmaksızın|kişi)\.?$/iu;

const DANGLING_EN_RE =
  /(?:^|[\s(\["'“‘.,;:-])(and|or|but|with|for|of|in|on|at|to|from|by|as|into|via|including|without|within|through|between|regarding|across|around|the|a|an|that|which|whose|his|her|their|its|our|your|this|these|those|such|both|either|neither|evidence-based|non-psychiatric)\.?$/i;

const VALID_EN_ON_PHRASAL_RE = /(?:^|[\s])(?:early|later|focused|based|depends|rely|relies)\s+on\.?$/i;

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

function hasAnyParenImbalance(input: string): boolean {
  let depth = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth < 0) return true;
    }
  }
  return depth !== 0;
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

function stripTrailingDanglingWords(input: string): string {
  let out = input.replace(/[,:;.\-–—(\s]+$/g, '').trim();
  for (let pass = 0; pass < 6; pass++) {
    const withDot = `${out}.`;
    const isEnValidOn = VALID_EN_ON_PHRASAL_RE.test(withDot);
    if (DANGLING_TR_RE.test(withDot)) {
      const next = out.replace(
        /(?:^|[\s(\["'“‘.,;:-])(ve|veya|ile|için|ancak|fakat|ama|ya|da|de|olarak|ilgili|karşı|yönelik|üzere|kapsamında|nedeniyle|sonucu|hakkında|içeren|karakterize|geliştirilmiş|olan|oranında|bulunan|sağlayan|destekleyen|görülen|ilişkili|arasında|üzerinde|altında|sonrasında|öncesinde|alanında|konusunda|bölümü|bir|iki|bu|şu|o|her|hem|ne|gibi|kadar|daha|en|çok|az|üzere|göre|ragmen|rağmen|değil|yerine|aksine|olduğu|bozulduğu|hazırladığı|fırladığında|olmaksızın|kişi)$/iu,
        ''
      );
      const cleaned = next.replace(/[,:;.\-–—(\s]+$/g, '').trim();
      if (!cleaned || cleaned === out) break;
      out = cleaned;
      continue;
    }
    if (!isEnValidOn && DANGLING_EN_RE.test(withDot)) {
      const next = out.replace(
        /(?:^|[\s(\["'“‘.,;:-])(and|or|but|with|for|of|in|on|at|to|from|by|as|into|via|including|without|within|through|between|regarding|across|around|the|a|an|that|which|whose|his|her|their|its|our|your|this|these|those|such|both|either|neither|evidence-based|non-psychiatric)$/i,
        ''
      );
      const cleaned = next.replace(/[,:;.\-–—(\s]+$/g, '').trim();
      if (!cleaned || cleaned === out) break;
      out = cleaned;
      continue;
    }
    break;
  }
  return out;
}

function hasOddAsciiQuotes(input: string): boolean {
  return ((input.match(/"/g) || []).length % 2) === 1;
}

function collectSentenceEnds(clean: string, maxScan: number): number[] {
  const ends: number[] = [];
  let depth = 0;
  const limit = Math.min(clean.length, maxScan);
  for (let i = 0; i < limit; i++) {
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
      const isQuoteClose = nextCh === '"' || nextCh === '”';
      const isBoundary =
        i === clean.length - 1 || nextCh === ' ' || nextCh === ')' || isQuoteClose;
      if (!isBoundary) continue;
      const prefix = clean.slice(0, i + 1);
      if (NON_TERMINAL_ABBR_RE.test(prefix)) continue;
      const endPos = isQuoteClose && i + 2 <= maxScan ? i + 2 : i + 1;
      ends.push(endPos);
    }
  }
  return ends;
}

function tryFormatCore(clean: string, targetCeiling: number, hadEllipsis: boolean): string {
  if (clean.length <= targetCeiling && !hadEllipsis) {
    if (!hasAnyParenImbalance(clean) && !hasOddAsciiQuotes(clean)) {
      const terminated = /[.!?]$|[.!?]["”]$/.test(clean) ? clean : `${clean.replace(/[,:;.\-–—\s]+$/g, '')}.`;
      if (
        terminated.length <= targetCeiling &&
        !DANGLING_TR_RE.test(terminated) &&
        (VALID_EN_ON_PHRASAL_RE.test(terminated) || !DANGLING_EN_RE.test(terminated))
      ) {
        return terminated;
      }
    }
  }

  // 1. Prefer longest complete sentence(s) ending outside parentheses in [60, targetCeiling]
  const sentenceEnds = collectSentenceEnds(clean, targetCeiling);
  const preferredEnds = sentenceEnds.filter((pos) => pos >= 60 && !hasOddAsciiQuotes(clean.slice(0, pos)));
  if (preferredEnds.length > 0) {
    const candidate = clean.slice(0, preferredEnds[preferredEnds.length - 1]).trim();
    if (!hasAnyParenImbalance(candidate) && !hasOddAsciiQuotes(candidate)) {
      return candidate;
    }
  }

  // If a complete sentence ends cleanly just above targetCeiling (<= 232), prefer it
  // over a short (< 65 char) semicolon fragment.
  const extendedSentenceEnds = collectSentenceEnds(clean, 232).filter((pos) => pos >= 60);

  // 2. Clause boundary (; or — or –) outside parentheses in [60, targetCeiling - 1]
  let depth = 0;
  let bestMajorClauseEnd = -1;
  const clauseLimit = Math.min(clean.length, targetCeiling - 1);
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
    if (depth === 0 && i >= 60) {
      if (ch === ';' || (ch === ' ' && (clean.slice(i, i + 3) === ' — ' || clean.slice(i, i + 3) === ' – '))) {
        const candidatePrefix = clean.slice(0, i).replace(/[,:;.\-–—\s(]+$/g, '').trim();
        const candidateWithDot = `${candidatePrefix}.`;
        if (
          !hasAnyParenImbalance(candidatePrefix) &&
          !DANGLING_TR_RE.test(candidateWithDot) &&
          (VALID_EN_ON_PHRASAL_RE.test(candidateWithDot) || !DANGLING_EN_RE.test(candidateWithDot))
        ) {
          bestMajorClauseEnd = i;
        }
      }
    }
  }

  if (bestMajorClauseEnd > 0) {
    const clause = stripTrailingDanglingWords(
      stripUnmatchedClosingParens(clean.slice(0, bestMajorClauseEnd))
    );
    if (clause.length < 65 && extendedSentenceEnds.length > 0) {
      const fullSent = clean.slice(0, extendedSentenceEnds[extendedSentenceEnds.length - 1]).trim();
      if (!hasAnyParenImbalance(fullSent)) {
        return fullSent;
      }
    }
    if (clause.length >= 58 && !hasAnyParenImbalance(clause)) {
      return /[.!?]$/.test(clause) ? clause : `${clause}.`;
    }
  }

  // Fallback short sentence >= 45 if nothing longer matched safely
  const fallbackSentenceEnds = sentenceEnds.filter((pos) => pos >= 48);
  if (fallbackSentenceEnds.length > 0 && !/\([^)]*$/.test(clean)) {
    const candidate = clean.slice(0, fallbackSentenceEnds[fallbackSentenceEnds.length - 1]).trim();
    if (!hasAnyParenImbalance(candidate) && candidate.length >= 60) {
      return candidate;
    }
  }

  // 3. Word-boundary slice with parenthesis safety & dangling-word stripping
  let sliced = clean.slice(0, Math.min(targetCeiling - 1, 236));
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace > Math.floor(sliced.length * 0.5)) {
    sliced = sliced.slice(0, lastSpace);
  }

  const parenCheck = countParenBalance(sliced);
  if (parenCheck.depth > 0 && parenCheck.firstUnclosedIdx >= 40) {
    sliced = sliced.slice(0, parenCheck.firstUnclosedIdx);
  }

  sliced = stripTrailingDanglingWords(stripUnmatchedClosingParens(sliced));
  if (!sliced) {
    return clean.slice(0, targetCeiling).trim();
  }
  return /[.!?]$/.test(sliced) ? sliced : `${sliced}.`;
}

export function formatCleanMetaDescription(text: string, maxLength = 225): string {
  const rawStr = String(text || '');
  const clean = rawStr
    .replace(/\s+/g, ' ')
    .replace(/(?:…|\.\.\.)+\s*$/g, '')
    .trim();
  if (!clean) return '';

  const targetCeiling = Math.min(240, Math.max(maxLength, 160));
  const hadEllipsis = /(?:…|\.\.\.)\s*$/.test(rawStr.trim());

  let result = tryFormatCore(clean, targetCeiling, hadEllipsis);

  // If trimming around an inline parenthetical left the description too short (< 60 chars) or
  // forced a mid-clause cut, retry after stripping inline parenthetical glosses cleanly.
  if ((result.length < 60 || hasAnyParenImbalance(result)) && /\([^)]+\)/.test(clean)) {
    const noParens = clean
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    if (noParens && noParens !== clean) {
      const retry = tryFormatCore(noParens, targetCeiling, hadEllipsis);
      if (retry.length >= 60 && !hasAnyParenImbalance(retry)) {
        result = retry;
      }
    }
  }

  return result;
}

const GENERIC_BOILERPLATE_META_RE =
  /(?::\s*clinical definition,\s*differential features(?:,\s*medical rule-outs)?\s+and\s+(?:psychiatric\s+)?evaluation\.|:\s*psychiatric terminology,\s*clinical meaning and differential context\.|:\s*psikiyatri terminolojisi,\s*klinik anlamı ve ayırıcı değerlendirme\.|:\s*klinik belirtiler,\s*ayırıcı değerlendirme ve psikiyatrik yaklaşım\.|:\s*klinik nöropsikiyatri değerlendirmesi,\s*ayırıcı tanı ve tanısal yaklaşım\.)$/i;

export function auditMetaDescriptionQuality(
  desc: string,
  lang: 'tr' | 'en'
): { valid: boolean; issues: string[] } {
  const trimmed = String(desc || '').trim();
  const issues: string[] = [];
  if (trimmed.length < 60) issues.push(`TOO_SHORT:${trimmed.length}`);
  if (trimmed.length > 245) issues.push(`TOO_LONG:${trimmed.length}`);
  if (!/(?:[.!?]|[.!?]["”])$/.test(trimmed)) issues.push('NO_TERMINAL_PUNCTUATION');
  if (/(?:…|\.\.\.)\s*$/.test(trimmed)) issues.push('TRAILING_ELLIPSIS');
  if (hasAnyParenImbalance(trimmed)) issues.push('UNBALANCED_PARENS');
  if (hasOddAsciiQuotes(trimmed)) issues.push('UNBALANCED_QUOTES');
  if (GENERIC_BOILERPLATE_META_RE.test(trimmed)) issues.push('GENERIC_BOILERPLATE');
  if (lang === 'en') {
    if (!VALID_EN_ON_PHRASAL_RE.test(trimmed) && DANGLING_EN_RE.test(trimmed)) {
      issues.push('DANGLING_WORD');
    }
  } else {
    if (DANGLING_TR_RE.test(trimmed)) {
      issues.push('DANGLING_WORD');
    }
  }
  return { valid: issues.length === 0, issues };
}
