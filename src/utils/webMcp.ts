import { getRoutePath, isNoIndexRoute, PRODUCTION_DOMAIN, resolveRouteFromPath } from './routeCore';
import { calculateQtcMetrics, type QtcGender } from './qtcCalculator';
import {
  expandSearchTermsStructured,
  filterAndRankSearchEntries as baseFilterAndRankSearchEntries,
  isApprovedSearchIndexEntry,
  resolveEntryCanonicalUrl as baseResolveEntryCanonicalUrl,
  type SearchIndexRecord
} from './searchFilter';
import type { WebMcpModelContext } from '../types/webmcp';
import type { AppLanguage, NavSection, UserPortalMode } from '../types';

export { isApprovedSearchIndexEntry, type SearchIndexRecord };

const VALID_PORTALS = new Set<UserPortalMode>([
  'home',
  'explore',
  'patient',
  'professional',
  'prescribing_assistant',
  'evidence_hub',
  'evidence_constellation',
  'medcalc_hub',
  'lab_atlas',
  'medpsych_nexus',
  'adverse_effects',
  'merak',
  'psychodynamic',
  'child_psychiatry',
  'sexual_health',
  'neuropsychiatry',
  'resources',
  'experimental',
  'research',
  'about',
  'journey',
  'contact',
  'legal'
]);

const VALID_SECTIONS = new Set<NavSection>([
  'tables',
  'assessment',
  'scales',
  'disorders',
  'treatments',
  'emergency',
  'special_areas',
  'references'
]);

const registeredByContext = new WeakMap<WebMcpModelContext, Set<string>>();

export function resolveWebMcpContext(): WebMcpModelContext | undefined {
  if (typeof document !== 'undefined' && document.modelContext && typeof document.modelContext.registerTool === 'function') {
    return document.modelContext;
  }
  if (typeof navigator !== 'undefined' && navigator.modelContext && typeof navigator.modelContext.registerTool === 'function') {
    return navigator.modelContext;
  }
  return undefined;
}

export function expandSearchTerms(query: string, synonymMap: Record<string, string[]> = {}): string[] {
  const { primaryTerms, synonymTerms } = expandSearchTermsStructured(query, synonymMap);
  return [...primaryTerms, ...synonymTerms];
}

export function resolveEntryCanonicalUrl(entry: SearchIndexRecord, lang: AppLanguage): { path: string; url: string } {
  return baseResolveEntryCanonicalUrl(entry, lang, getRoutePath, PRODUCTION_DOMAIN);
}

export function filterAndRankSearchEntries(
  raw: unknown,
  query: string,
  lang: AppLanguage,
  synonymMap: Record<string, string[]> = {}
) {
  return baseFilterAndRankSearchEntries(raw, query, lang, synonymMap, getRoutePath);
}

export async function queryLocalSearchIndex(
  query: string,
  lang: AppLanguage,
  fetcher: typeof fetch = fetch
) {
  const indexPath = lang === 'en' ? '/search-index-en.json' : '/search-index-tr.json';
  const res = await fetcher(indexPath, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    return {
      query,
      lang,
      totalMatches: 0,
      matches: [],
      note: 'Search index temporarily unavailable.'
    };
  }
  const raw = (await res.json()) as unknown;
  let synonymMap: Record<string, string[]> = {};
  try {
    const reg = await import('../i18n/seoKeywordRegistry');
    synonymMap = reg.INTERNAL_SEARCH_SYNONYM_MAP || {};
  } catch {
    synonymMap = {};
  }

  const matches = filterAndRankSearchEntries(raw, query, lang, synonymMap);

  return {
    query,
    lang,
    totalMatches: matches.length,
    matches,
    disclaimer:
      lang === 'en'
        ? 'Educational reference only; approved content only; not a substitute for clinical evaluation.'
        : 'Yalnızca onaylı eğitim ve başvuru içeriği sunulur; bireysel tıbbi muayene yerine geçmez.'
  };
}

export function initWebMcpTools(targetContext?: WebMcpModelContext): void {
  const modelContext = targetContext ?? resolveWebMcpContext();
  if (!modelContext || typeof modelContext.registerTool !== 'function') return;

  let registeredSet = registeredByContext.get(modelContext);
  if (!registeredSet) {
    registeredSet = new Set<string>();
    registeredByContext.set(modelContext, registeredSet);
  }

  const tools = [
    {
      name: 'search_psychiatry_reference',
      description:
        'Search TRPsikiyatri approved bilingual (Turkish/English) DSM-5-TR/ICD-11 disorders, psychotropic drug monographs, Psychiatry A-Z symptoms, and validated clinical scales.',
      inputSchema: {
        type: 'object' as const,
        properties: {
          query: {
            type: 'string',
            description: 'Search keyword (1-160 characters, e.g., sertraline, depresyon, panic, QTc, anhedoni).'
          },
          lang: {
            type: 'string',
            enum: ['tr', 'en'],
            description: 'Preferred language edition ("tr" or "en"). Defaults to "tr".'
          }
        },
        required: ['query']
      },
      execute: async (rawInput: Record<string, unknown>) => {
        const input = rawInput && typeof rawInput === 'object' ? rawInput : {};
        if (typeof input.query !== 'string') {
          return { error: 'query must be a non-empty string' };
        }
        const query = input.query.trim();
        if (!query || query.length > 160) {
          return { error: 'query must be between 1 and 160 characters' };
        }
        if (input.lang !== undefined && input.lang !== 'tr' && input.lang !== 'en') {
          return { error: 'lang must be "tr" or "en"' };
        }
        const lang: AppLanguage = input.lang === 'en' ? 'en' : 'tr';
        return queryLocalSearchIndex(query, lang);
      }
    },
    {
      name: 'resolve_psychiatry_route',
      description: `Resolve a TRPsikiyatri portal section or topic identifier to its validated canonical Turkish or English URL on ${new URL(PRODUCTION_DOMAIN).hostname}.`,
      inputSchema: {
        type: 'object' as const,
        properties: {
          portal: {
            type: 'string',
            enum: [
              'home',
              'explore',
              'patient',
              'professional',
              'prescribing_assistant',
              'evidence_hub',
              'evidence_constellation',
              'psychodynamic',
              'child_psychiatry',
              'sexual_health',
              'neuropsychiatry',
              'resources',
              'experimental',
              'research',
              'about',
              'journey',
              'contact',
              'legal'
            ],
            description: 'Target portal identifier.'
          },
          section: {
            type: 'string',
            enum: [
              'tables',
              'assessment',
              'scales',
              'disorders',
              'treatments',
              'emergency',
              'special_areas',
              'references'
            ],
            description: 'Optional clinical portal section when portal is "professional".'
          },
          targetId: {
            type: 'string',
            description: 'Optional entity slug or ID (e.g., "mdd", "sertraline", "depresyon").'
          },
          lang: {
            type: 'string',
            enum: ['tr', 'en'],
            description: 'Target language ("tr" or "en").'
          }
        },
        required: ['portal']
      },
      execute: async (rawInput: Record<string, unknown>) => {
        const input = rawInput && typeof rawInput === 'object' ? rawInput : {};
        const portalRaw = typeof input.portal === 'string' ? input.portal.trim() : '';
        if (!VALID_PORTALS.has(portalRaw as UserPortalMode)) {
          return { error: 'Invalid portal identifier' };
        }
        const portal = portalRaw as UserPortalMode;

        let section: NavSection | undefined;
        if (input.section !== undefined) {
          const secRaw = typeof input.section === 'string' ? input.section.trim() : '';
          if (!VALID_SECTIONS.has(secRaw as NavSection)) {
            return { error: 'Invalid section identifier' };
          }
          section = secRaw as NavSection;
        }

        let targetId: string | undefined;
        if (input.targetId !== undefined) {
          if (typeof input.targetId !== 'string' || input.targetId.trim().length > 120) {
            return { error: 'targetId must be a string up to 120 characters' };
          }
          targetId = input.targetId.trim() || undefined;
        }

        if (input.lang !== undefined && input.lang !== 'tr' && input.lang !== 'en') {
          return { error: 'lang must be "tr" or "en"' };
        }
        const lang: AppLanguage = input.lang === 'en' ? 'en' : 'tr';

        const routePath = getRoutePath(portal, section, targetId, lang);
        const resolvedState = resolveRouteFromPath(routePath);
        if (resolvedState.isNotFound) {
          return { error: `Route target could not be verified in the canonical registry: ${routePath}` };
        }
        const indexable = !isNoIndexRoute(resolvedState);
        return {
          path: routePath,
          canonicalUrl: `${PRODUCTION_DOMAIN}${routePath === '/' ? '/' : routePath}`,
          valid: true,
          indexable,
          markdownAcceptHeader: 'Accept: text/markdown'
        };
      }
    },
    {
      name: 'calculate_qtc_interval',
      description:
        'Compute corrected QT interval (Bazett, Fridericia, Framingham, and Hodges formulas) from uncorrected QT (ms) and heart rate (bpm) for educational psychopharmacology review.',
      inputSchema: {
        type: 'object' as const,
        properties: {
          qtMs: {
            type: 'number',
            description: 'Uncorrected QT interval in milliseconds (200-800).'
          },
          heartRateBpm: {
            type: 'number',
            description: 'Heart rate in beats per minute (30-220).'
          },
          gender: {
            type: 'string',
            enum: ['male', 'female'],
            description: 'Optional patient sex for reference QTc threshold interpretation (defaults to "male").'
          }
        },
        required: ['qtMs', 'heartRateBpm']
      },
      execute: async (rawInput: Record<string, unknown>) => {
        const input = rawInput && typeof rawInput === 'object' ? rawInput : {};
        const qt = typeof input.qtMs === 'number' ? input.qtMs : Number(input.qtMs);
        const hr = typeof input.heartRateBpm === 'number' ? input.heartRateBpm : Number(input.heartRateBpm);
        if (input.gender !== undefined && input.gender !== 'male' && input.gender !== 'female') {
          return { error: 'gender must be "male" or "female"' };
        }
        const gender: QtcGender = input.gender === 'female' ? 'female' : 'male';
        const result = calculateQtcMetrics(
          Number.isFinite(qt) ? qt : null,
          Number.isFinite(hr) ? hr : null,
          gender,
          null,
          { minQtMs: 200, maxQtMs: 800, minHrBpm: 30, maxHrBpm: 220 }
        );
        if (!result.valid || result.rrSeconds === null) {
          return { error: 'Provide qtMs between 200 and 800 ms and heartRateBpm between 30 and 220 bpm.' };
        }
        return {
          qtMs: result.qtMs,
          heartRateBpm: result.heartRateBpm,
          gender,
          rrSeconds: Number(result.rrSeconds.toFixed(3)),
          resultsMs: {
            bazett: result.bazett,
            fridericia: result.fridericia,
            framingham: result.framingham,
            hodges: result.hodges
          },
          severityFridericia: result.severity,
          referenceThresholds: {
            upperNormalMaleMs: 430,
            upperNormalFemaleMs: 450,
            borderlineMaleMs: 450,
            borderlineFemaleMs: 470,
            highRiskMs: result.highRiskLimit
          },
          disclaimer:
            'Educational calculation only. Clinical QT management requires 12-lead ECG review, electrolyte assessment, and physician evaluation.'
        };
      }
    }
  ];

  for (const tool of tools) {
    if (registeredSet.has(tool.name)) continue;
    try {
      modelContext.registerTool(tool);
      registeredSet.add(tool.name);
    } catch {
      // Non-fatal: isolate registration failure per tool so healthy tools remain usable and failed tools can retry
    }
  }
}
