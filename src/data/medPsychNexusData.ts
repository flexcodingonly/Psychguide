// src/data/medPsychNexusData.ts
// Combines all 40 MedPsych Nexus systemic medicine & psychiatry topics.

import { MEDPSYCH_PART1 } from './medPsychNexusPart1';
import { MEDPSYCH_PART2 } from './medPsychNexusPart2';
import type { MedPsychEntry } from './medPsychNexusTypes';

export const MEDPSYCH_ITEMS: MedPsychEntry[] = [...MEDPSYCH_PART1, ...MEDPSYCH_PART2];

export const MEDPSYCH_BY_ID: Record<string, MedPsychEntry> = Object.fromEntries(
  MEDPSYCH_ITEMS.map((item) => [item.id, item])
);

export function findMedPsychEntryBySlug(rawSlug: string): MedPsychEntry | undefined {
  const clean = rawSlug.trim().toLowerCase();
  return MEDPSYCH_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.trSlug.toLowerCase() === clean ||
      item.enSlug.toLowerCase() === clean
  );
}
