import { getRoutePath, PRODUCTION_DOMAIN } from './seoConfig';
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
            description: 'Search keyword (e.g., sertraline, depresyon, panic, QTc, anhedoni).'
          },
          lang: {
            type: 'string',
            enum: ['tr', 'en'],
            description: 'Preferred language edition ("tr" or "en"). Defaults to "tr".'
          }
        },
        required: ['query']
      },
      execute: async (input: Record<string, unknown>) => {
        const query = String(input.query || '').trim();
        const lang: AppLanguage = input.lang === 'en' ? 'en' : 'tr';
        if (!query) {
          return { error: 'query parameter is required' };
        }
        return queryLocalSearchIndex(query, lang);
      }
    },
    {
      name: 'resolve_psychiatry_route',
      description: `Resolve a TRPsikiyatri portal section or topic identifier to its canonical Turkish or English URL on ${new URL(PRODUCTION_DOMAIN).hostname}.`,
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
              'psychodynamic',
              'child_psychiatry',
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
      execute: async (input: Record<string, unknown>) => {
        const portal = String(input.portal || 'home') as UserPortalMode;
        const section = input.section ? (String(input.section) as NavSection) : undefined;
        const targetId = input.targetId ? String(input.targetId) : undefined;
        const lang: AppLanguage = input.lang === 'en' ? 'en' : 'tr';
        const routePath = getRoutePath(portal, section, targetId, lang);
        return {
          path: routePath,
          canonicalUrl: `${PRODUCTION_DOMAIN}${routePath}`,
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
      execute: async (input: Record<string, unknown>) => {
        const qt = Number(input.qtMs);
        const hr = Number(input.heartRateBpm);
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
