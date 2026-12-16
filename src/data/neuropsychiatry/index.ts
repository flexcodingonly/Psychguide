import type { AppLanguage } from '../../types';
import { NEUROPSYCHIATRY_CATEGORIES, NEUROPSYCHIATRY_CATEGORY_MAP } from './categories';
import { NEUROPSYCH_TOPICS_A_TO_D } from './topicsAtoD';
import { NEUROPSYCH_TOPICS_E_TO_F } from './topicsEtoF';
import { NEUROPSYCH_TOPICS_G_TO_H } from './topicsGtoH';
import { NEUROPSYCH_TOPICS_I_TO_J } from './topicsItoJ';
import { NEUROPSYCH_TOPICS_K_TO_L } from './topicsKtoL';
import type { NeuropsychCategory, NeuropsychCategoryId, NeuropsychTopic } from './types';

export type { NeuropsychCategory, NeuropsychCategoryId, NeuropsychCrossLink, NeuropsychTopic } from './types';
export { NEUROPSYCHIATRY_CATEGORIES, NEUROPSYCHIATRY_CATEGORY_MAP };

export const NEUROPSYCHIATRY_TOPICS: NeuropsychTopic[] = [
  ...NEUROPSYCH_TOPICS_A_TO_D,
  ...NEUROPSYCH_TOPICS_E_TO_F,
  ...NEUROPSYCH_TOPICS_G_TO_H,
  ...NEUROPSYCH_TOPICS_I_TO_J,
  ...NEUROPSYCH_TOPICS_K_TO_L
];

export const NEUROPSYCHIATRY_TOPICS_BY_ID: Record<string, NeuropsychTopic> = Object.fromEntries(
  NEUROPSYCHIATRY_TOPICS.map((topic) => [topic.id, topic])
);

export const NEUROPSYCHIATRY_TOPICS_BY_CATEGORY: Record<NeuropsychCategoryId, NeuropsychTopic[]> = {
  A: [],
  B: [],
  C: [],
  D: [],
  E: [],
  F: [],
  G: [],
  H: [],
  I: [],
  J: [],
  K: [],
  L: []
};

for (const topic of NEUROPSYCHIATRY_TOPICS) {
  NEUROPSYCHIATRY_TOPICS_BY_CATEGORY[topic.categoryId].push(topic);
}

const TOPIC_BY_SLUG_MAP = new Map<string, NeuropsychTopic>();
for (const topic of NEUROPSYCHIATRY_TOPICS) {
  TOPIC_BY_SLUG_MAP.set(topic.id.toLowerCase(), topic);
  TOPIC_BY_SLUG_MAP.set(topic.trSlug.toLowerCase(), topic);
  TOPIC_BY_SLUG_MAP.set(topic.enSlug.toLowerCase(), topic);
  if (topic.id.startsWith('np-')) {
    TOPIC_BY_SLUG_MAP.set(topic.id.slice(3).toLowerCase(), topic);
  }
}

const CATEGORY_BY_SLUG_MAP = new Map<string, NeuropsychCategory>();
for (const category of NEUROPSYCHIATRY_CATEGORIES) {
  CATEGORY_BY_SLUG_MAP.set(category.id.toLowerCase(), category);
  CATEGORY_BY_SLUG_MAP.set(category.trSlug.toLowerCase(), category);
  CATEGORY_BY_SLUG_MAP.set(category.enSlug.toLowerCase(), category);
}

export function resolveNeuropsychTopicRef(ref?: string | null): NeuropsychTopic | undefined {
  if (!ref) return undefined;
  const clean = ref.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean) return undefined;
  const exact = TOPIC_BY_SLUG_MAP.get(clean);
  if (exact) return exact;
  if (/^[a-l][1-8]$/.test(clean)) {
    return NEUROPSYCHIATRY_TOPICS_BY_ID[`np-${clean}`];
  }
  return undefined;
}

export function findNeuropsychTopicBySlug(slugOrId?: string | null): NeuropsychTopic | undefined {
  return resolveNeuropsychTopicRef(slugOrId);
}

export function findNeuropsychCategoryBySlug(slugOrId?: string | null): NeuropsychCategory | undefined {
  if (!slugOrId) return undefined;
  const clean = slugOrId.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
  return CATEGORY_BY_SLUG_MAP.get(clean);
}

export function getLocalizedNeuropsychSlug(
  topicOrRef: string | NeuropsychTopic,
  lang: AppLanguage
): string {
  const topic = typeof topicOrRef === 'string' ? resolveNeuropsychTopicRef(topicOrRef) : topicOrRef;
  if (!topic) {
    return typeof topicOrRef === 'string' ? topicOrRef.trim().replace(/^\/+|\/+$/g, '') : '';
  }
  return lang === 'en' ? topic.enSlug : topic.trSlug;
}
