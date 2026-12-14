// scripts/gscImportHelper.ts
// Lightweight, offline-only Google Search Console CSV / JSON import & opportunity analyzer.
// Operates strictly on local user-supplied export files (no automated scraping, no paid APIs).

import fs from 'node:fs';
import path from 'node:path';
import { computeQueryIntentKey, normalizeSearchText } from '../src/utils/searchNormalization';

export interface GscRow {
  query: string;
  page: string;
  country?: string;
  device?: string;
  clicks: number;
  impressions: number;
  ctr: number; // 0..1 ratio
  position: number;
  period?: string;
}

export interface GscPageConflict {
  query: string;
  intentKey: string;
  pages: Array<{ page: string; clicks: number; impressions: number; ctr: number; position: number }>;
  totalImpressions: number;
}

export interface GscOpportunityItem {
  query: string;
  page: string;
  country?: string;
  impressions: number;
  clicks: number;
  ctrPercent: number;
  position: number;
  opportunityType: 'high_impressions_low_ctr' | 'striking_distance_rank_4_20' | 'uncovered_intent';
}

export interface GscAnalysisSummary {
  measuredDemandAvailable: boolean;
  sourceFile?: string;
  totalRowsParsed: number;
  uniqueQueries: number;
  uniquePages: number;
  countrySplit: {
    trRows: number;
    usRows: number;
    otherRows: number;
    trImpressions: number;
    usImpressions: number;
    otherImpressions: number;
  };
  highImpressionLowCtrOpportunities: GscOpportunityItem[];
  uncoveredQueryIntents: GscOpportunityItem[];
  multiPageCannibalizationConflicts: GscPageConflict[];
  note: string;
}

function parseCsvLine(line: string): string[] {
  const cols: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cols.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cols.push(current.trim());
  return cols;
}

function parseCtrValue(raw: unknown): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return raw > 1 ? raw / 100 : Math.max(0, raw);
  }
  const s = String(raw || '').trim();
  if (!s) return 0;
  const cleaned = s.replace('%', '').replace(',', '.');
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return 0;
  return s.includes('%') || num > 1 ? num / 100 : Math.max(0, num);
}

function parseNumberValue(raw: unknown): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  const cleaned = String(raw || '').trim().replace(/,/g, '.');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

export function parseGscCsv(csvText: string): GscRow[] {
  const lines = csvText
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const findCol = (candidates: string[]) => headers.findIndex((h) => candidates.some((c) => h.includes(c)));

  const qIdx = findCol(['top queries', 'query', 'sorgu']);
  const pIdx = findCol(['page', 'sayfa', 'url']);
  const cIdx = findCol(['country', 'ülke', 'ulke']);
  const dIdx = findCol(['device', 'cihaz']);
  const clicksIdx = findCol(['clicks', 'tıklama', 'tiklama']);
  const impIdx = findCol(['impressions', 'gösterim', 'gosterim']);
  const ctrIdx = findCol(['ctr', 'to']);
  const posIdx = findCol(['position', 'konum']);
  const periodIdx = findCol(['period', 'date', 'tarih']);

  const rows: GscRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const query = qIdx >= 0 ? (cols[qIdx] || '').trim() : '';
    const page = pIdx >= 0 ? (cols[pIdx] || '').trim() : '';
    if (!query || !page) continue;

    const clicks = clicksIdx >= 0 ? parseNumberValue(cols[clicksIdx]) : 0;
    const impressions = impIdx >= 0 ? parseNumberValue(cols[impIdx]) : 0;
    const ctr =
      ctrIdx >= 0 && cols[ctrIdx]
        ? parseCtrValue(cols[ctrIdx])
        : impressions > 0
          ? clicks / impressions
          : 0;
    const position = posIdx >= 0 ? parseNumberValue(cols[posIdx]) : 0;

    rows.push({
      query,
      page,
      ...(cIdx >= 0 && cols[cIdx] ? { country: cols[cIdx].toUpperCase() } : {}),
      ...(dIdx >= 0 && cols[dIdx] ? { device: cols[dIdx].toLowerCase() } : {}),
      clicks,
      impressions,
      ctr,
      position,
      ...(periodIdx >= 0 && cols[periodIdx] ? { period: cols[periodIdx] } : {})
    });
  }
  return rows;
}

export function parseGscJson(jsonText: string): GscRow[] {
  const parsed = JSON.parse(jsonText) as unknown;
  const list = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { rows?: unknown[] })?.rows)
      ? (parsed as { rows: unknown[] }).rows
      : [];

  const rows: GscRow[] = [];
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const query = String(obj.query || obj.keys?.[0 as keyof typeof obj.keys] || '').trim();
    const page = String(obj.page || obj.url || '').trim();
    if (!query || !page) continue;

    const clicks = parseNumberValue(obj.clicks);
    const impressions = parseNumberValue(obj.impressions);
    const ctr = obj.ctr !== undefined ? parseCtrValue(obj.ctr) : impressions > 0 ? clicks / impressions : 0;
    const position = parseNumberValue(obj.position);

    rows.push({
      query,
      page,
      ...(obj.country ? { country: String(obj.country).toUpperCase() } : {}),
      ...(obj.device ? { device: String(obj.device).toLowerCase() } : {}),
      clicks,
      impressions,
      ctr,
      position,
      ...(obj.period ? { period: String(obj.period) } : {})
    });
  }
  return rows;
}

export function analyzeGscRows(
  rows: GscRow[],
  knownNormalizedQueries: Set<string>,
  sourceFile?: string
): GscAnalysisSummary {
  if (rows.length === 0) {
    return {
      measuredDemandAvailable: false,
      totalRowsParsed: 0,
      uniqueQueries: 0,
      uniquePages: 0,
      countrySplit: {
        trRows: 0,
        usRows: 0,
        otherRows: 0,
        trImpressions: 0,
        usImpressions: 0,
        otherImpressions: 0
      },
      highImpressionLowCtrOpportunities: [],
      uncoveredQueryIntents: [],
      multiPageCannibalizationConflicts: [],
      note: 'No local Search Console CSV/JSON export detected (optional data/gsc-export.csv or data/gsc-export.json). No search demand metrics are fabricated.'
    };
  }

  const uniqueQueries = new Set<string>();
  const uniquePages = new Set<string>();
  const countrySplit = {
    trRows: 0,
    usRows: 0,
    otherRows: 0,
    trImpressions: 0,
    usImpressions: 0,
    otherImpressions: 0
  };

  const highImpressionLowCtrOpportunities: GscOpportunityItem[] = [];
  const uncoveredQueryIntents: GscOpportunityItem[] = [];
  const byQueryPages = new Map<
    string,
    { query: string; intentKey: string; totalImpressions: number; pages: Map<string, GscRow> }
  >();

  for (const row of rows) {
    const qNorm = normalizeSearchText(row.query);
    if (!qNorm) continue;
    uniqueQueries.add(qNorm);
    uniquePages.add(row.page);

    const countryCode = (row.country || '').toUpperCase();
    if (countryCode === 'TUR' || countryCode === 'TR') {
      countrySplit.trRows += 1;
      countrySplit.trImpressions += row.impressions;
    } else if (countryCode === 'USA' || countryCode === 'US') {
      countrySplit.usRows += 1;
      countrySplit.usImpressions += row.impressions;
    } else {
      countrySplit.otherRows += 1;
      countrySplit.otherImpressions += row.impressions;
    }

    if (row.impressions >= 100 && row.ctr < 0.025) {
      highImpressionLowCtrOpportunities.push({
        query: row.query,
        page: row.page,
        country: row.country,
        impressions: row.impressions,
        clicks: row.clicks,
        ctrPercent: Number((row.ctr * 100).toFixed(2)),
        position: Number(row.position.toFixed(1)),
        opportunityType:
          row.position >= 4 && row.position <= 20 ? 'striking_distance_rank_4_20' : 'high_impressions_low_ctr'
      });
    }

    if (!knownNormalizedQueries.has(qNorm) && row.impressions >= 25) {
      uncoveredQueryIntents.push({
        query: row.query,
        page: row.page,
        country: row.country,
        impressions: row.impressions,
        clicks: row.clicks,
        ctrPercent: Number((row.ctr * 100).toFixed(2)),
        position: Number(row.position.toFixed(1)),
        opportunityType: 'uncovered_intent'
      });
    }

    const intentKey = computeQueryIntentKey(row.query) || qNorm;
    const entry = byQueryPages.get(qNorm) || {
      query: row.query,
      intentKey,
      totalImpressions: 0,
      pages: new Map<string, GscRow>()
    };
    entry.totalImpressions += row.impressions;
    const prevPage = entry.pages.get(row.page);
    if (!prevPage || row.impressions > prevPage.impressions) {
      entry.pages.set(row.page, row);
    }
    byQueryPages.set(qNorm, entry);
  }

  const multiPageCannibalizationConflicts: GscPageConflict[] = [];
  for (const item of byQueryPages.values()) {
    if (item.pages.size > 1) {
      multiPageCannibalizationConflicts.push({
        query: item.query,
        intentKey: item.intentKey,
        totalImpressions: item.totalImpressions,
        pages: Array.from(item.pages.values())
          .sort((a, b) => b.impressions - a.impressions)
          .map((p) => ({
            page: p.page,
            clicks: p.clicks,
            impressions: p.impressions,
            ctr: Number((p.ctr * 100).toFixed(2)),
            position: Number(p.position.toFixed(1))
          }))
      });
    }
  }

  highImpressionLowCtrOpportunities.sort((a, b) => b.impressions - a.impressions);
  uncoveredQueryIntents.sort((a, b) => b.impressions - a.impressions);
  multiPageCannibalizationConflicts.sort((a, b) => b.totalImpressions - a.totalImpressions);

  return {
    measuredDemandAvailable: true,
    sourceFile,
    totalRowsParsed: rows.length,
    uniqueQueries: uniqueQueries.size,
    uniquePages: uniquePages.size,
    countrySplit,
    highImpressionLowCtrOpportunities: highImpressionLowCtrOpportunities.slice(0, 50),
    uncoveredQueryIntents: uncoveredQueryIntents.slice(0, 50),
    multiPageCannibalizationConflicts: multiPageCannibalizationConflicts.slice(0, 30),
    note: 'Read-only diagnostic analysis from user-supplied local Search Console export. Suggestions require editorial review before updating live pages.'
  };
}

export function loadLocalGscAnalysis(
  rootDir: string,
  knownNormalizedQueries: Set<string>
): GscAnalysisSummary {
  const candidates = [
    path.resolve(rootDir, 'data/gsc-export.json'),
    path.resolve(rootDir, 'data/gsc-export.csv')
  ];
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath)) continue;
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const rows = filePath.endsWith('.json') ? parseGscJson(content) : parseGscCsv(content);
      return analyzeGscRows(rows, knownNormalizedQueries, path.relative(rootDir, filePath));
    } catch {
      // Fall through cleanly if malformed export file
    }
  }
  return analyzeGscRows([], knownNormalizedQueries);
}
