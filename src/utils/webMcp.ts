import { getRoutePath, PRODUCTION_DOMAIN } from './seoConfig';
import type { AppLanguage, NavSection, UserPortalMode } from '../types';

let webMcpInitialized = false;

interface SearchIndexEntry {
  title?: string;
  label?: string;
  path?: string;
  category?: string;
  summary?: string;
  url?: string;
}

function normalizeQuery(value: unknown): string {
  return String(value || '')
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');
}

async function queryLocalSearchIndex(query: string, lang: AppLanguage) {
  const indexPath = lang === 'en' ? '/search-index-en.json' : '/search-index-tr.json';
  const res = await fetch(indexPath, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    return {
      query,
      lang,
      matches: [],
      note: 'Search index temporarily unavailable.'
    };
  }
  const raw = (await res.json()) as unknown;
  const items: SearchIndexEntry[] = Array.isArray(raw)
    ? raw
    : Array.isArray((raw as { entries?: SearchIndexEntry[] })?.entries)
      ? (raw as { entries: SearchIndexEntry[] }).entries
      : Array.isArray((raw as { items?: SearchIndexEntry[] })?.items)
        ? (raw as { items: SearchIndexEntry[] }).items
        : [];

  const q = normalizeQuery(query);
  const matches = items
    .filter((entry) => {
      const hay = normalizeQuery(
        `${entry.title || ''} ${entry.label || ''} ${entry.category || ''} ${entry.summary || ''}`
      );
      return hay.includes(q);
    })
    .slice(0, 8)
    .map((entry) => {
      const relPath = entry.path || '/';
      return {
        title: entry.title || entry.label || relPath,
        category: entry.category || 'reference',
        url: entry.url || `${PRODUCTION_DOMAIN}${relPath.startsWith('/') ? relPath : `/${relPath}`}`,
        summary: entry.summary || ''
      };
    });

  return {
    query,
    lang,
    totalMatches: matches.length,
    matches,
    disclaimer:
      lang === 'en'
        ? 'Educational reference only; not a substitute for clinical evaluation.'
        : 'Yalnızca eğitim ve başvuru amaçlıdır; bireysel tıbbi muayene yerine geçmez.'
  };
}

export function initWebMcpTools(): void {
  if (webMcpInitialized || typeof navigator === 'undefined') return;
  const modelContext = navigator.modelContext;
  if (!modelContext || typeof modelContext.registerTool !== 'function') return;

  webMcpInitialized = true;

  try {
    modelContext.registerTool({
      name: 'search_psychiatry_reference',
      description:
        'Search TRPsikiyatri bilingual (Turkish/English) DSM-5-TR/ICD-11 disorders, psychotropic drug monographs, Psychiatry A-Z symptoms, and validated clinical scales.',
      inputSchema: {
        type: 'object',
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
      execute: async (input) => {
        const query = String(input.query || '').trim();
        const lang: AppLanguage = input.lang === 'en' ? 'en' : 'tr';
        if (!query) {
          return { error: 'query parameter is required' };
        }
        return queryLocalSearchIndex(query, lang);
      }
    });

    modelContext.registerTool({
      name: 'resolve_psychiatry_route',
      description: `Resolve a TRPsikiyatri portal section or topic identifier to its canonical Turkish or English URL on ${new URL(PRODUCTION_DOMAIN).hostname}.`,
      inputSchema: {
        type: 'object',
        properties: {
          portal: {
            type: 'string',
            enum: [
              'home',
              'patient',
              'professional',
              'psychodynamic',
              'resources',
              'experimental',
              'research',
              'about',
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
      execute: async (input) => {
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
    });

    modelContext.registerTool({
      name: 'calculate_qtc_interval',
      description:
        'Compute corrected QT interval (Bazett, Fridericia, Framingham, and Hodges formulas) from uncorrected QT (ms) and heart rate (bpm) for educational psychopharmacology review.',
      inputSchema: {
        type: 'object',
        properties: {
          qtMs: {
            type: 'number',
            description: 'Uncorrected QT interval in milliseconds (200-800).'
          },
          heartRateBpm: {
            type: 'number',
            description: 'Heart rate in beats per minute (30-220).'
          }
        },
        required: ['qtMs', 'heartRateBpm']
      },
      execute: async (input) => {
        const qt = Number(input.qtMs);
        const hr = Number(input.heartRateBpm);
        if (!Number.isFinite(qt) || !Number.isFinite(hr) || qt < 200 || qt > 800 || hr < 30 || hr > 220) {
          return { error: 'Provide qtMs between 200 and 800 ms and heartRateBpm between 30 and 220 bpm.' };
        }
        const rr = 60 / hr;
        const bazett = Math.round(qt / Math.sqrt(rr));
        const fridericia = Math.round(qt / Math.cbrt(rr));
        const framingham = Math.round(qt + 154 * (1 - rr));
        const hodges = Math.round(qt + 1.75 * (hr - 60));
        return {
          qtMs: qt,
          heartRateBpm: hr,
          rrSeconds: Number(rr.toFixed(3)),
          resultsMs: { bazett, fridericia, framingham, hodges },
          referenceThresholds: {
            borderlineMaleMs: 450,
            borderlineFemaleMs: 460,
            highRiskMs: 500
          },
          disclaimer:
            'Educational calculation only. Clinical QT management requires 12-lead ECG review, electrolyte assessment, and physician evaluation.'
        };
      }
    });
  } catch {
    // Non-WebMCP browsers or strict environments must never throw on page load
  }
}
