// src/data/labAtlasData.ts
// Combines all 50 LabAtlas entries for lazy-loaded LabAtlasView consumption.

import { LAB_ATLAS_PART1 } from './labAtlasPart1';
import { LAB_ATLAS_PART2 } from './labAtlasPart2';
import type { LabAtlasEntry } from './labAtlasTypes';

export { LAB_ATLAS_CATEGORIES, LAB_ATLAS_META_ITEMS, findLabAtlasMetaBySlug } from './labAtlasMeta';
export type { LabAtlasCategoryId, LabAtlasEntry, LabAtlasMetaItem } from './labAtlasTypes';

export const LAB_ATLAS_ITEMS: LabAtlasEntry[] = [...LAB_ATLAS_PART1, ...LAB_ATLAS_PART2];

export const LAB_ATLAS_BY_ID: Record<string, LabAtlasEntry> = Object.fromEntries(
  LAB_ATLAS_ITEMS.map((item) => [item.id, item])
);

export function findLabAtlasEntryBySlug(rawSlug: string): LabAtlasEntry | undefined {
  const clean = rawSlug.trim().toLowerCase();
  return LAB_ATLAS_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.trSlug.toLowerCase() === clean ||
      item.enSlug.toLowerCase() === clean
  );
}
