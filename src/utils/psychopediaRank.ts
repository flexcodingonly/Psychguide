import { normalizeSearchText } from './searchNormalization.ts';

type Entry = { title:string; secondaryTitle?:string; aliases?:readonly string[];
  collection:string; collectionLabel:string; portal:string; targetId?:string };
export function rankPsychopedia<T extends Entry>(items: readonly T[], query: string): T[] {
  const q = normalizeSearchText(query);
  if (q.length < 2) return [];
  const score = (value:string) => value === q ? 0 : value.startsWith(q) ? 2 :
    value.includes(' ' + q) ? 4 : value.includes(q) ? 6 : 99;
  const ranked = items.map((item,i) => {
    const texts = [item.title, item.secondaryTitle || '', ...(item.aliases || [])];
    const points = Math.min(...texts.map((s,j) => score(normalizeSearchText(s)) + (j ? 1 : 0)),
      normalizeSearchText(item.collectionLabel).includes(q) ? 10 : 99);
    return {item, i, points};
  }).filter(r => r.points < 99).sort((a,b) => a.points-b.points || a.i-b.i);
  const targets = new Set<string>();
  const unique = ranked.filter(({item}) => {
    if (!item.targetId) return true;
    const key = item.portal + '/' + item.targetId;
    if (targets.has(key)) return false;
    targets.add(key);
    return true;
  });
  const selected = new Set(unique.filter(r => r.points <= 1).slice(0,12));
  const used = new Set([...selected].map(r=>r.item.collection));
  for (const row of unique) {
    if (selected.size >= 12) break;
    if (!used.has(row.item.collection)) {
      selected.add(row);
      used.add(row.item.collection);
    }
  }
  for (const row of unique) {
    if (selected.size >= 12) break;
    selected.add(row);
  }
  return unique.filter(r=>selected.has(r)).map(r=>r.item);
}
