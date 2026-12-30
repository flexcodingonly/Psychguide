// scripts/summarize-http-429-logs.ts
// Read-only CLI analyzer for Apache / LiteSpeed / Nginx access logs to diagnose HTTP 429
// rate-limiting bursts by path prefix while stripping query strings / PII and hashing client IPs.
// Does NOT modify runtime routes or trust raw User-Agent strings without DNS verification.

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export interface LogLineSummaryInput {
  rawIp: string;
  method: string;
  rawTarget: string;
  status: number;
  userAgent: string;
}

export interface Http429PathBucket {
  prefix: string;
  totalRequests: number;
  status429Count: number;
  rate429Pct: number;
  uniqueHashedClients429: number;
}

export interface Http429Report {
  totalLinesParsed: number;
  malformedLinesSkipped: number;
  total429Responses: number;
  overall429Pct: number;
  claimedGooglebot429Count: number;
  dnsVerificationNote: string;
  topPathPrefixes: Http429PathBucket[];
  sampleRedactedPaths429: string[];
}

const COMBINED_LOG_RE =
  /^(\S+)\s+\S+\s+\S+\s+\[[^\]]+\]\s+"([A-Z]+)\s+(\S+)(?:\s+HTTP\/[0-9.]+)?"\s+(\d{3})\s+\S+(?:\s+"[^"]*"\s+"([^"]*)")?/;

export function anonymizeClientIp(rawIp: string, salt = 'trpsych-429-audit'): string {
  const clean = String(rawIp || '').trim();
  if (!clean || clean === '-') return 'unknown';
  return `ip_${crypto.createHash('sha256').update(`${salt}:${clean}`).digest('hex').slice(0, 12)}`;
}

export function sanitizeRequestPath(rawTarget: string): string {
  const strippedQuery = String(rawTarget || '').split('?')[0].split('#')[0];
  const scrubbedEmails = strippedQuery.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted-email]');
  const scrubbedTokens = scrubbedEmails.replace(/(token|key|secret|auth|session)=[^/&]+/gi, '$1=[redacted]');
  if (!scrubbedTokens.startsWith('/')) {
    return '/';
  }
  return scrubbedTokens;
}

export function classifyPathPrefix(cleanPath: string): string {
  if (cleanPath === '/') return '/';
  const segments = cleanPath.split('/').filter(Boolean);
  if (segments.length === 0) return '/';
  if (segments.length === 1) return `/${segments[0]}`;
  return `/${segments[0]}/${segments[1]}`;
}

export function parseAccessLogLine(line: string): LogLineSummaryInput | null {
  const match = COMBINED_LOG_RE.exec(line.trim());
  if (!match) return null;
  const status = Number.parseInt(match[4], 10);
  if (!Number.isFinite(status)) return null;
  return {
    rawIp: match[1],
    method: match[2],
    rawTarget: match[3],
    status,
    userAgent: match[5] || ''
  };
}

export function summarizeAccessLogs(lines: string[], salt = 'trpsych-429-audit'): Http429Report {
  let totalLinesParsed = 0;
  let malformedLinesSkipped = 0;
  let total429Responses = 0;
  let claimedGooglebot429Count = 0;

  const prefixStats = new Map<
    string,
    { total: number; count429: number; hashedClients429: Set<string> }
  >();
  const samplePathsSet = new Set<string>();

  for (const line of lines) {
    if (!line.trim()) continue;
    const parsed = parseAccessLogLine(line);
    if (!parsed) {
      malformedLinesSkipped += 1;
      continue;
    }

    totalLinesParsed += 1;
    const cleanPath = sanitizeRequestPath(parsed.rawTarget);
    const prefix = classifyPathPrefix(cleanPath);
    const hashedIp = anonymizeClientIp(parsed.rawIp, salt);

    let bucket = prefixStats.get(prefix);
    if (!bucket) {
      bucket = { total: 0, count429: 0, hashedClients429: new Set<string>() };
      prefixStats.set(prefix, bucket);
    }
    bucket.total += 1;

    if (parsed.status === 429) {
      total429Responses += 1;
      bucket.count429 += 1;
      bucket.hashedClients429.add(hashedIp);
      if (samplePathsSet.size < 25) {
        samplePathsSet.add(cleanPath);
      }
      if (/googlebot|google-inspectiontool|adsbot-google/i.test(parsed.userAgent)) {
        claimedGooglebot429Count += 1;
      }
    }
  }

  const topPathPrefixes: Http429PathBucket[] = Array.from(prefixStats.entries())
    .map(([prefix, stats]) => ({
      prefix,
      totalRequests: stats.total,
      status429Count: stats.count429,
      rate429Pct: stats.total > 0 ? Number(((stats.count429 / stats.total) * 100).toFixed(2)) : 0,
      uniqueHashedClients429: stats.hashedClients429.size
    }))
    .filter((b) => b.status429Count > 0 || b.totalRequests >= 5)
    .sort((a, b) => b.status429Count - a.status429Count || b.totalRequests - a.totalRequests)
    .slice(0, 30);

  return {
    totalLinesParsed,
    malformedLinesSkipped,
    total429Responses,
    overall429Pct:
      totalLinesParsed > 0 ? Number(((total429Responses / totalLinesParsed) * 100).toFixed(2)) : 0,
    claimedGooglebot429Count,
    dnsVerificationNote:
      'Claimed Googlebot User-Agent counts are unverified; confirm genuine crawlers at Hostinger/WAF level via reverse DNS (*.googlebot.com / *.google.com) plus matching forward A/AAAA lookup before adjusting rate-limit allowlists.',
    topPathPrefixes,
    sampleRedactedPaths429: Array.from(samplePathsSet)
  };
}

function runCli() {
  const targetArg = process.argv[2];
  if (!targetArg || targetArg === '--help' || targetArg === '-h') {
    console.log('Usage: npx tsx scripts/summarize-http-429-logs.ts <access.log>');
    process.exit(targetArg ? 0 : 1);
  }
  const resolved = path.resolve(process.cwd(), targetArg);
  if (!fs.existsSync(resolved)) {
    console.error(`Log file not found: ${resolved}`);
    process.exit(1);
  }
  const lines = fs.readFileSync(resolved, 'utf8').split(/\r?\n/);
  const report = summarizeAccessLogs(lines);
  console.log(JSON.stringify(report, null, 2));
}

if (process.argv[1] && path.basename(process.argv[1]).startsWith('summarize-http-429-logs')) {
  runCli();
}
