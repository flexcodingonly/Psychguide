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

export const EXPANDED_AZ_ENTRIES: ExpandedAZEntry[] = [
  ...EXPANDED_ENCYCLOPEDIA_PART1,
  ...EXPANDED_ENCYCLOPEDIA_PART2,
  ...EXPANDED_ENCYCLOPEDIA_PART3,
  ...EXPANDED_ENCYCLOPEDIA_PART4,
  ...EXPANDED_ENCYCLOPEDIA_PART5,
  ...EXPANDED_ENCYCLOPEDIA_PART6,
  ...EXPANDED_ENCYCLOPEDIA_PART7,
  ...EXPANDED_ENCYCLOPEDIA_PART8,
  ...EXPANDED_ENCYCLOPEDIA_PART9,
  ...EXPANDED_ENCYCLOPEDIA_PART10
];

export const TOTAL_ENCYCLOPEDIA_COUNT =
  COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ENTRIES.length;

export function findExpandedEntryBySlug(slug: string): ExpandedAZEntry | undefined {
  const clean = (slug || '').trim().toLowerCase();
  if (!clean) return undefined;
  return EXPANDED_AZ_ENTRIES.find(
    (entry) => entry.slug.toLowerCase() === clean || entry.enSlug.toLowerCase() === clean
  );
}

export function getHydratedExpandedTerms(lang: AppLanguage): HydratedEncyclopediaTerm[] {
  return EXPANDED_AZ_ENTRIES.map((entry) => hydrateExpandedEntry(entry, lang));
}
