import {
  deriveClinicalPublicationGate,
  type AppLanguage,
  type ClinicalPublicationGate,
  type SourceVerificationStatus
} from '../types.ts';
import { normalizeSearchText } from '../utils/searchNormalization.ts';
import { MERAK_RAW_DATASET } from './merakDataset.ts';
import { getExisting20ForMerakId } from './psychopediaAddendumData.ts';

export const MERAK_ARCHIVE_PAGE_SIZE = 12;

export interface MerakCategory {
  id: string;
  tr: string;
  en: string;
}

export interface MerakSourceRecord {
  id: string;
  number: number;
  title: string;
  url: string;
  bibliographicStatus: 'record_located' | string;
  fullTextReviewStatus: 'not_confirmed' | 'confirmed' | string;
}

export interface MerakConceptEntry {
  id: string;
  indexNumber: number;
  slugTr: string;
  slugEn: string;
  categoryId: string;
  name: { tr: string; en: string };
  clinicalStatus: { tr: string; en: string };
  definition: { tr: string; en: string };
  sourceIds: readonly string[];
  clinicalReviewStatus: 'pending_physician_review' | 'physician_reviewed';
  sourceVerified: boolean;
  publicationStatus: string;
  publicationGate: ClinicalPublicationGate;
}

export const MERAK_SCHEMA_VERSION = MERAK_RAW_DATASET.schemaVersion;
export const MERAK_TITLE = MERAK_RAW_DATASET.title;
export const MERAK_EDITORIAL_NOTE = MERAK_RAW_DATASET.editorialNote;

export const MERAK_CATEGORIES: readonly MerakCategory[] = MERAK_RAW_DATASET.categories;

export const MERAK_CATEGORIES_MAP: Record<string, MerakCategory> = Object.fromEntries(
  MERAK_CATEGORIES.map((c) => [c.id, c])
);

export const MERAK_SOURCES: readonly MerakSourceRecord[] = MERAK_RAW_DATASET.sources;

export const MERAK_SOURCES_MAP: Record<string, MerakSourceRecord> = Object.fromEntries(
  MERAK_SOURCES.map((s) => [s.id, s])
);

export const MERAK_ENTRIES: readonly MerakConceptEntry[] = MERAK_RAW_DATASET.entries.map(
  (raw, idx) => ({
    id: raw.id,
    indexNumber: idx + 1,
    slugTr: raw.slugTr,
    slugEn: raw.slugEn,
    categoryId: raw.categoryId,
    name: raw.name,
    clinicalStatus: raw.clinicalStatus,
    definition: raw.definition,
    sourceIds: raw.sourceIds,
    clinicalReviewStatus: raw.clinicalReviewStatus,
    sourceVerified: raw.sourceVerified,
    publicationStatus: raw.publicationStatus,
    publicationGate: deriveClinicalPublicationGate({
      trCompleteness: 'complete',
      enCompleteness: 'complete',
      sourceVerified: raw.sourceVerified,
      clinicalReviewStatus: raw.clinicalReviewStatus,
      licensingStatus: 'open_academic'
    })
  })
);

export const MERAK_ARCHIVE_TOTAL_PAGES = Math.ceil(
  MERAK_ENTRIES.length / MERAK_ARCHIVE_PAGE_SIZE
);

const MERAK_BY_KEY = new Map<string, MerakConceptEntry>();
for (const entry of MERAK_ENTRIES) {
  MERAK_BY_KEY.set(entry.id.toLowerCase(), entry);
  MERAK_BY_KEY.set(entry.slugTr.toLowerCase(), entry);
  MERAK_BY_KEY.set(entry.slugEn.toLowerCase(), entry);
}

export function findMerakEntryBySlug(slugOrId: string | undefined): MerakConceptEntry | undefined {
  if (!slugOrId) return undefined;
  return MERAK_BY_KEY.get(slugOrId.trim().toLowerCase());
}

export function getMerakSlug(slugOrId: string | undefined, lang: AppLanguage): string {
  const entry = findMerakEntryBySlug(slugOrId);
  if (!entry) return slugOrId || '';
  return lang === 'en' ? entry.slugEn : entry.slugTr;
}

export function getMerakSourcesForEntry(entry: MerakConceptEntry): MerakSourceRecord[] {
  return entry.sourceIds
    .map((id) => MERAK_SOURCES_MAP[id])
    .filter((src): src is MerakSourceRecord => Boolean(src));
}

export type MerakParsedTarget =
  | { kind: 'discovery' }
  | { kind: 'archive'; page: number }
  | { kind: 'concept'; entry: MerakConceptEntry };

export function parseMerakTarget(targetId?: string): MerakParsedTarget | null {
  if (!targetId) return { kind: 'discovery' };
  const cleaned = targetId.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!cleaned) return { kind: 'discovery' };

  if (cleaned === 'archive' || cleaned === 'arsiv') {
    return { kind: 'archive', page: 1 };
  }

  const pageMatch = cleaned.match(/^(?:archive|arsiv)\/(?:page|sayfa)\/(\d+)$/);
  if (pageMatch) {
    const pageNum = Number(pageMatch[1]);
    if (Number.isInteger(pageNum) && pageNum >= 1 && pageNum <= MERAK_ARCHIVE_TOTAL_PAGES) {
      return { kind: 'archive', page: pageNum };
    }
    return null;
  }

  const entry = findMerakEntryBySlug(cleaned);
  if (entry) {
    return { kind: 'concept', entry };
  }

  return null;
}

export function getMerakArchiveTargetId(page = 1): string {
  const safePage = Number.isInteger(page) && page >= 2 && page <= MERAK_ARCHIVE_TOTAL_PAGES ? page : 1;
  return safePage === 1 ? 'archive' : `archive/page/${safePage}`;
}

export function extractMerakInitialLetter(name: string, lang: AppLanguage): string {
  const trimmed = name.trim();
  if (!trimmed) return '#';
  const first = trimmed[0].toLocaleUpperCase(lang === 'en' ? 'en-US' : 'tr-TR');
  return first;
}

export function getMerakAlphabetLetters(lang: AppLanguage): string[] {
  const locale = lang === 'en' ? 'en-US' : 'tr-TR';
  const letters = new Set<string>();
  for (const entry of MERAK_ENTRIES) {
    letters.add(extractMerakInitialLetter(entry.name[lang], lang));
  }
  return Array.from(letters).sort((a, b) => a.localeCompare(b, locale));
}

export function filterMerakArchiveEntries(params: {
  query?: string;
  letter?: string;
  categoryId?: string;
  lang: AppLanguage;
}): MerakConceptEntry[] {
  const { query = '', letter = 'ALL', categoryId = 'ALL', lang } = params;
  const qNorm = normalizeSearchText(query);
  const locale = lang === 'en' ? 'en-US' : 'tr-TR';

  const filtered = MERAK_ENTRIES.filter((entry) => {
    if (categoryId !== 'ALL' && entry.categoryId !== categoryId) {
      return false;
    }
    if (letter !== 'ALL') {
      const trLetter = extractMerakInitialLetter(entry.name.tr, 'tr');
      const enLetter = extractMerakInitialLetter(entry.name.en, 'en');
      const activeLetter = lang === 'en' ? enLetter : trLetter;
      if (activeLetter !== letter) {
        return false;
      }
    }
    if (qNorm) {
      const cat = MERAK_CATEGORIES_MAP[entry.categoryId];
      const addendum = getExisting20ForMerakId(entry.id);
      const haystack = normalizeSearchText(
        [
          entry.name.tr,
          entry.name.en,
          entry.definition.tr,
          entry.definition.en,
          entry.clinicalStatus.tr,
          entry.clinicalStatus.en,
          entry.slugTr,
          entry.slugEn,
          cat?.tr || '',
          cat?.en || '',
          addendum?.plainLanguageQueryTr || '',
          addendum?.plainLanguageQueryEn || ''
        ].join(' ')
      );
      if (!haystack.includes(qNorm)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) =>
    a.name[lang].localeCompare(b.name[lang], locale)
  );
}

export function extractMerakSourceCitationProps(
  source: MerakSourceRecord,
  lang: AppLanguage
): {
  doi?: string;
  pmid?: string;
  url?: string;
  urlLabel: string;
  verificationStatus: SourceVerificationStatus;
} {
  const rawUrl = source.url.trim();
  const verificationStatus: SourceVerificationStatus =
    source.fullTextReviewStatus === 'confirmed'
      ? 'bibliographic_verified'
      : source.bibliographicStatus === 'record_located'
        ? 'pending_full_text_review'
        : 'pending_verification';

  const doiMatch = rawUrl.match(/^https?:\/\/(?:dx\.)?doi\.org\/(.+)$/i);
  if (doiMatch) {
    return {
      doi: doiMatch[1],
      urlLabel: 'DOI',
      verificationStatus
    };
  }

  const pmidMatch = rawUrl.match(/^https?:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?$/i);
  if (pmidMatch) {
    return {
      pmid: pmidMatch[1],
      urlLabel: 'PubMed',
      verificationStatus
    };
  }

  let urlLabel = lang === 'en' ? 'Official Source Record' : 'Resmi Kaynak Kaydı';
  if (rawUrl.includes('pmc.ncbi.nlm.nih.gov')) urlLabel = 'PubMed Central (PMC)';
  else if (rawUrl.includes('ncbi.nlm.nih.gov/books')) urlLabel = 'NCBI Bookshelf';
  else if (rawUrl.includes('dictionary.apa.org')) urlLabel = 'APA Dictionary';
  else if (rawUrl.includes('who.int')) urlLabel = 'WHO ICD-11';
  else if (rawUrl.includes('cambridge.org')) urlLabel = 'Cambridge Core';
  else if (rawUrl.includes('sciencedirect.com')) urlLabel = 'ScienceDirect';
  else if (rawUrl.includes('hopkinsguides.org')) urlLabel = 'Johns Hopkins Guide';
  else if (rawUrl.includes('iocdf.org')) urlLabel = 'IOCDF';

  return {
    url: rawUrl,
    urlLabel,
    verificationStatus
  };
}
