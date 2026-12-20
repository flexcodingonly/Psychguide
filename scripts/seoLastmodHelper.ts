import crypto from 'node:crypto';

export interface SeoLastmodManifestEntry {
  hash: string;
  clinicalHash?: string;
  lastmod?: string;
}

export type SeoLastmodManifest = Record<string, SeoLastmodManifestEntry>;

export interface HashableSeoRoute {
  path: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  bullets: string[];
  summaryMeta?: Array<{ label: string; value: string }>;
  editorialNote?: string;
  warnings?: Array<{ title: string; items: string[] }>;
  sections?: unknown[];
  tables?: unknown[];
  citations?: string[];
  relatedLinks: Array<{ label: string; href: string }>;
  noIndex: boolean;
  canonicalUrl: string;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidPastOrPresentIsoDate(dateStr: unknown, todayIso: string): dateStr is string {
  if (typeof dateStr !== 'string' || !ISO_DATE_RE.test(dateStr)) return false;
  if (dateStr < '2020-01-01' || dateStr > todayIso) return false;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toISOString().slice(0, 10) === dateStr;
}

export function computeClinicalContentHash(route: HashableSeoRoute): string {
  const payload = JSON.stringify({
    h1: route.h1,
    lead: route.lead,
    bullets: route.bullets,
    summaryMeta: route.summaryMeta,
    editorialNote: route.editorialNote,
    warnings: route.warnings,
    sections: route.sections,
    tables: route.tables,
    citations: route.citations,
    noIndex: Boolean(route.noIndex),
    canonicalUrl: route.canonicalUrl
  });
  return crypto.createHash('sha256').update(payload).digest('hex');
}

export function computeRouteContentHash(route: HashableSeoRoute): string {
  const payload = JSON.stringify({
    title: route.title,
    description: route.description,
    h1: route.h1,
    lead: route.lead,
    bullets: route.bullets,
    summaryMeta: route.summaryMeta,
    editorialNote: route.editorialNote,
    warnings: route.warnings,
    sections: route.sections,
    tables: route.tables,
    citations: route.citations,
    relatedLinks: route.relatedLinks,
    noIndex: Boolean(route.noIndex),
    canonicalUrl: route.canonicalUrl
  });
  return crypto.createHash('sha256').update(payload).digest('hex');
}

export function reconcileSeoLastmodManifest(params: {
  currentRoutes: HashableSeoRoute[];
  existingManifest?: SeoLastmodManifest;
  baselineManifest?: SeoLastmodManifest;
  todayIso: string;
}): {
  manifest: SeoLastmodManifest;
  stats: {
    preservedDated: number;
    updatedToday: number;
    omittedUndated: number;
    scrubbedInvalid: number;
    restoredBaseline: number;
    clinicalUnchangedMetaUpdated: number;
  };
} {
  const { currentRoutes, existingManifest = {}, baselineManifest = {}, todayIso } = params;
  const isManifestRecovery = Object.keys(existingManifest).length === 0;
  const nextManifest: SeoLastmodManifest = {};
  let preservedDated = 0;
  let updatedToday = 0;
  let omittedUndated = 0;
  let scrubbedInvalid = 0;
  let restoredBaseline = 0;
  let clinicalUnchangedMetaUpdated = 0;

  for (const route of currentRoutes) {
    if (route.noIndex) continue;
    const hash = computeRouteContentHash(route);
    const clinicalHash = computeClinicalContentHash(route);
    const prev = existingManifest[route.path];
    const base = baselineManifest[route.path];

    if (prev) {
      if (prev.hash === hash) {
        if (prev.lastmod !== undefined) {
          if (isValidPastOrPresentIsoDate(prev.lastmod, todayIso)) {
            nextManifest[route.path] = { hash, clinicalHash, lastmod: prev.lastmod };
            preservedDated++;
          } else {
            nextManifest[route.path] = { hash, clinicalHash };
            scrubbedInvalid++;
            omittedUndated++;
          }
        } else {
          nextManifest[route.path] = { hash, clinicalHash };
          omittedUndated++;
        }
      } else if (prev.clinicalHash && prev.clinicalHash === clinicalHash) {
        clinicalUnchangedMetaUpdated++;
        if (prev.lastmod !== undefined && isValidPastOrPresentIsoDate(prev.lastmod, todayIso)) {
          nextManifest[route.path] = { hash, clinicalHash, lastmod: prev.lastmod };
          preservedDated++;
        } else {
          nextManifest[route.path] = { hash, clinicalHash };
          omittedUndated++;
        }
      } else if (base && (base.hash === hash || (base.clinicalHash && base.clinicalHash === clinicalHash))) {
        if (base.lastmod !== undefined && isValidPastOrPresentIsoDate(base.lastmod, todayIso)) {
          nextManifest[route.path] = { hash, clinicalHash, lastmod: base.lastmod };
          preservedDated++;
          restoredBaseline++;
        } else {
          nextManifest[route.path] = { hash, clinicalHash };
          omittedUndated++;
          restoredBaseline++;
        }
      } else {
        nextManifest[route.path] = { hash, clinicalHash, lastmod: todayIso };
        updatedToday++;
      }
      continue;
    }

    if (isManifestRecovery) {
      // Safe recovery when no manifest exists: record content hash without fabricating a bulk lastmod date.
      nextManifest[route.path] = { hash, clinicalHash };
      omittedUndated++;
      continue;
    }

    // Newly added route added to an already-tracked manifest
    nextManifest[route.path] = { hash, clinicalHash, lastmod: todayIso };
    updatedToday++;
  }

  return {
    manifest: nextManifest,
    stats: {
      preservedDated,
      updatedToday,
      omittedUndated,
      scrubbedInvalid,
      restoredBaseline,
      clinicalUnchangedMetaUpdated
    }
  };
}
