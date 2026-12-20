// src/utils/domainConfig.ts
// Centralized domain & editorial identity configuration for TRPsikiyatri / TRPsych Labs.
// Primary canonical host: https://trpsikiyatri.com
// Secondary active main host: https://psikiyatri.io (independent access, never globally blocked/redirected).

export const DEFAULT_PRIMARY_DOMAIN = 'https://trpsikiyatri.com';
export const SECONDARY_MAIN_DOMAIN = 'https://psikiyatri.io';
export const REDIRECT_ALIAS_DOMAINS = [
  'https://trpsikiyatri.org',
  'https://trpsikiyatri.online'
] as const;
export const REDIRECT_TO_PRIMARY_HOSTNAMES = new Set<string>([
  'www.trpsikiyatri.com',
  'trpsikiyatri.org',
  'www.trpsikiyatri.org',
  'trpsikiyatri.online',
  'www.trpsikiyatri.online'
]);
export const EDITORIAL_CONTACT_EMAIL = 'dogussonmez@trpsikiyatri.com';

export const ALLOWED_ECOSYSTEM_HOSTS = [
  'trpsikiyatri.com',
  '.trpsikiyatri.com',
  'psikiyatri.io',
  '.psikiyatri.io',
  'trpsikiyatri.org',
  '.trpsikiyatri.org',
  'trpsikiyatri.online',
  '.trpsikiyatri.online'
] as const;

export function isAllowedEcosystemOrigin(origin: string): boolean {
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_ECOSYSTEM_HOSTS.some((entry) =>
      entry.startsWith('.') ? host.endsWith(entry) : host === entry
    );
  } catch {
    return false;
  }
}

function isProductionBuildOrRuntime(): boolean {
  if (typeof process !== 'undefined' && process?.env?.NODE_ENV === 'production') {
    return true;
  }
  try {
    const metaEnv = (import.meta as unknown as { env?: { PROD?: boolean } })?.env;
    if (metaEnv?.PROD === true) return true;
  } catch {
    // ignore outside Vite module evaluation
  }
  return false;
}

function isDevelopmentOrPreviewOrigin(origin: string): boolean {
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '[::1]' ||
      host.endsWith('.local') ||
      host.endsWith('.run.app') ||
      host.endsWith('.web.app') ||
      isAllowedEcosystemOrigin(origin)
    );
  } catch {
    return false;
  }
}

export function normalizeOriginUrl(raw?: string | null): string {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw.trim().replace(/\/+$/, '');
  return /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\]|[^/\s]+\.[^/\s]+)(?::\d+)?$/i.test(cleaned)
    ? cleaned
    : '';
}

export function resolveConfiguredPrimaryDomain(explicitOverride?: string): string {
  if (isProductionBuildOrRuntime()) {
    return DEFAULT_PRIMARY_DOMAIN;
  }

  const fromOverride = normalizeOriginUrl(explicitOverride);
  if (fromOverride && isDevelopmentOrPreviewOrigin(fromOverride)) {
    return fromOverride;
  }

  if (typeof process !== 'undefined' && process?.env) {
    const fromNode = normalizeOriginUrl(process.env.SITE_URL || process.env.VITE_SITE_URL);
    if (fromNode && isDevelopmentOrPreviewOrigin(fromNode)) return fromNode;
  }

  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string> })?.env;
    const fromVite = normalizeOriginUrl(metaEnv?.VITE_SITE_URL);
    if (fromVite && isDevelopmentOrPreviewOrigin(fromVite)) return fromVite;
  } catch {
    // ignore outside Vite module evaluation
  }

  return DEFAULT_PRIMARY_DOMAIN;
}

export function getSecondaryMainDomains(primaryDomain: string): string[] {
  const normalizedPrimary = normalizeOriginUrl(primaryDomain) || DEFAULT_PRIMARY_DOMAIN;
  const candidates = [DEFAULT_PRIMARY_DOMAIN, SECONDARY_MAIN_DOMAIN];
  return candidates
    .filter((origin) => origin !== normalizedPrimary)
    .map((origin) => `${origin}/`);
}
