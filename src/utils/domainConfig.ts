// src/utils/domainConfig.ts
// Centralized domain & editorial identity configuration for TRPsikiyatri / TRPsych Labs.
// Primary canonical host: https://trpsikiyatri.com
// Secondary active main host: https://psikiyatri.io (independent access, never globally blocked/redirected).

export const DEFAULT_PRIMARY_DOMAIN = 'https://trpsikiyatri.com';
export const SECONDARY_MAIN_DOMAIN = 'https://psikiyatri.io';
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

export function normalizeOriginUrl(raw?: string | null): string {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw.trim().replace(/\/+$/, '');
  return /^https?:\/\/[^/\s]+\.[^/\s]+/i.test(cleaned) ? cleaned : '';
}

export function resolveConfiguredPrimaryDomain(explicitOverride?: string): string {
  const fromOverride = normalizeOriginUrl(explicitOverride);
  if (fromOverride) return fromOverride;

  if (typeof process !== 'undefined' && process?.env) {
    const fromNode = normalizeOriginUrl(process.env.SITE_URL || process.env.VITE_SITE_URL);
    if (fromNode) return fromNode;
  }

  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string> })?.env;
    const fromVite = normalizeOriginUrl(metaEnv?.VITE_SITE_URL);
    if (fromVite) return fromVite;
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
