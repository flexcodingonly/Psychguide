import { COMMON_SYMPTOMS_DATA } from '../commonSymptomsData';
import { AppLanguage } from '../../types';
import {
  ExpandedAZEntry,
  HydratedEncyclopediaTerm,
  hydrateExpandedEntry
} from './encyclopediaTypes';
import { EXPANDED_ENCYCLOPEDIA_PART1 } from './expandedEncyclopediaPart1';
import { EXPANDED_ENCYCLOPEDIA_PART2 } from './expandedEncyclopediaPart2';
import { EXPANDED_ENCYCLOPEDIA_PART3 } from './expandedEncyclopediaPart3';
import { EXPANDED_ENCYCLOPEDIA_PART4 } from './expandedEncyclopediaPart4';
import { EXPANDED_ENCYCLOPEDIA_PART5 } from './expandedEncyclopediaPart5';
import { EXPANDED_ENCYCLOPEDIA_PART6 } from './expandedEncyclopediaPart6';
import { EXPANDED_ENCYCLOPEDIA_PART7 } from './expandedEncyclopediaPart7';
import { EXPANDED_ENCYCLOPEDIA_PART8 } from './expandedEncyclopediaPart8';
import { EXPANDED_ENCYCLOPEDIA_PART9 } from './expandedEncyclopediaPart9';
import { EXPANDED_ENCYCLOPEDIA_PART10 } from './expandedEncyclopediaPart10';
import { EXPANDED_ENCYCLOPEDIA_PART4B } from './expandedEncyclopediaPart4b';
import { SEO90_AZ_CORRECTIONS } from './seo90AZCorrectiveEvidence';

function normEnglishTermKey(raw: string): string {
  return (raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

const RAW_EXPANDED_ENTRIES: ExpandedAZEntry[] = [
  ...EXPANDED_ENCYCLOPEDIA_PART1,
  ...EXPANDED_ENCYCLOPEDIA_PART2,
  ...EXPANDED_ENCYCLOPEDIA_PART3,
  ...EXPANDED_ENCYCLOPEDIA_PART4,
  ...EXPANDED_ENCYCLOPEDIA_PART5,
  ...EXPANDED_ENCYCLOPEDIA_PART6,
  ...EXPANDED_ENCYCLOPEDIA_PART7,
  ...EXPANDED_ENCYCLOPEDIA_PART8,
  ...EXPANDED_ENCYCLOPEDIA_PART9,
  ...EXPANDED_ENCYCLOPEDIA_PART10,
  ...EXPANDED_ENCYCLOPEDIA_PART4B
];

export interface ExpandedAZDuplicateInfo {
  slug: string;
  enSlug: string;
  englishTerm: string;
  reason: string;
}

const { uniqueEntries: EXPANDED_AZ_ENTRIES_UNIQUE, skippedDuplicates: EXPANDED_AZ_DUPLICATES_SKIPPED } = (() => {
  const canonicalSlugs = new Set(COMMON_SYMPTOMS_DATA.map((s) => s.slug.toLowerCase()));
  const canonicalEnTerms = new Set(COMMON_SYMPTOMS_DATA.map((s) => normEnglishTermKey(s.englishTerm)));
  const seenSlugs = new Set<string>();
  const seenEnSlugs = new Set<string>();
  const seenEnTerms = new Set<string>();

  const uniqueEntries: ExpandedAZEntry[] = [];
  const skippedDuplicates: ExpandedAZDuplicateInfo[] = [];

  for (const entry of RAW_EXPANDED_ENTRIES) {
    const slugKey = (entry.slug || '').trim().toLowerCase();
    const enSlugKey = (entry.enSlug || '').trim().toLowerCase();
    const termKey = normEnglishTermKey(entry.englishTerm);

    if (!slugKey || !enSlugKey) {
      skippedDuplicates.push({
        slug: entry.slug,
        enSlug: entry.enSlug,
        englishTerm: entry.englishTerm,
        reason: 'missing_slug'
      });
      continue;
    }

    if (canonicalSlugs.has(slugKey) || canonicalEnTerms.has(termKey)) {
      skippedDuplicates.push({
        slug: entry.slug,
        enSlug: entry.enSlug,
        englishTerm: entry.englishTerm,
        reason: 'already_in_canonical_common_symptoms'
      });
      continue;
    }

    if (seenSlugs.has(slugKey) || seenEnSlugs.has(enSlugKey) || seenEnTerms.has(termKey)) {
      skippedDuplicates.push({
        slug: entry.slug,
        enSlug: entry.enSlug,
        englishTerm: entry.englishTerm,
        reason: seenSlugs.has(slugKey)
          ? 'duplicate_slug'
          : seenEnSlugs.has(enSlugKey)
            ? 'duplicate_en_slug'
            : 'duplicate_concept_english_term'
      });
      continue;
    }

    seenSlugs.add(slugKey);
    seenEnSlugs.add(enSlugKey);
    seenEnTerms.add(termKey);
    uniqueEntries.push(entry);
  }

  return { uniqueEntries, skippedDuplicates };
})();

// SEO 9.0: supplement ONLY specifically identified, evidence-linked A-Z entries.
// Do not overwrite existing full clinical explanations or reclassify physician review.
export const EXPANDED_AZ_ENTRIES: ExpandedAZEntry[] = EXPANDED_AZ_ENTRIES_UNIQUE.map((entry) => {
  const supplement = SEO90_AZ_CORRECTIONS[entry.slug] ?? SEO90_AZ_CORRECTIONS[entry.enSlug];
  if (!supplement) return entry;
  const extraTr = supplement.paragraphTr;
  const extraEn = supplement.paragraphEn;
  return {
    ...entry,
    professionalExplanationTr: entry.professionalExplanationTr.includes(extraTr)
      ? entry.professionalExplanationTr
      : `${entry.professionalExplanationTr}\n\n${extraTr}`,
    professionalExplanationEn: entry.professionalExplanationEn.includes(extraEn)
      ? entry.professionalExplanationEn
      : `${entry.professionalExplanationEn}\n\n${extraEn}`,
    references: [...new Set([...entry.references, ...supplement.references.map((r: {label:string; url:string}) => `${r.label} — ${r.url}`)])]
  };
});
export { EXPANDED_AZ_DUPLICATES_SKIPPED };

export const EXPANDED_AZ_SLUG_ALIASES: Record<string, string> = {
  'ekstrakampin-halusinasyon': 'kling-ekstrakampin-halusinasyon',
  'what-is-extracampine-hallucination': 'kling-ekstrakampin-halusinasyon',
  'ambitendans-nedir': 'ambitendans-katatoni-ve-kararsizlik',
  'what-is-ambitendency': 'ambitendans-katatoni-ve-kararsizlik',
  'postiktal-psikoz-nedir': 'postiktal-psikoz-epilepsi',
  'what-is-postictal-psychosis': 'postiktal-psikoz-epilepsi',
  'otoimmün-anti-nmdar-ensefalit-detay': 'otoimmun-anti-nmdar-ensefalit-detay'
};

export const TOTAL_ENCYCLOPEDIA_COUNT =
  COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ENTRIES.length;

export function findExpandedEntryBySlug(slug: string): ExpandedAZEntry | undefined {
  const rawClean = (slug || '').trim().toLowerCase();
  if (!rawClean) return undefined;
  const clean = EXPANDED_AZ_SLUG_ALIASES[rawClean] || rawClean;
  return EXPANDED_AZ_ENTRIES.find(
    (entry) => entry.slug.toLowerCase() === clean || entry.enSlug.toLowerCase() === clean
  );
}

export function getPublishedExpandedAZEntries(): ExpandedAZEntry[] {
  return EXPANDED_AZ_ENTRIES.filter((entry) => entry.editorialReviewStatus === 'physician_reviewed');
}

export function getDraftExpandedAZEntries(): ExpandedAZEntry[] {
  return EXPANDED_AZ_ENTRIES.filter((entry) => entry.editorialReviewStatus !== 'physician_reviewed');
}

export function getHydratedExpandedTerms(lang: AppLanguage): HydratedEncyclopediaTerm[] {
  return EXPANDED_AZ_ENTRIES.map((entry) => hydrateExpandedEntry(entry, lang));
}

