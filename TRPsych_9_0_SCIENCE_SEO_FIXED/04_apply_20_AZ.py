#!/usr/bin/env python3
"""Extends the 8.1 scientific patch with 20 independently authored bilingual A-Z addenda.
Changes the actual A-Z data catalog, not just SEO metadata. Standard library only.
"""
from __future__ import annotations
import pathlib, json, sys, argparse
BASE=pathlib.Path(__file__).resolve().parent
ROWS=json.loads((BASE/'03_AZ_20_EDITS.json').read_text(encoding='utf-8'))
assert len(ROWS)==20 and len(set(x['id'] for x in ROWS))==20


def prepare(root: pathlib.Path)->dict[str,str]:
    source=root/'src/data/psychiatryAZ/expandedAZCatalog.ts'
    lookup=root/'src/data/psychiatryAZ/expandedAZRouteIndex.ts'
    if not source.exists() or not lookup.exists():raise ValueError('Cannot find expanded A-Z catalog/index')
    code=source.read_text(encoding='utf-8')
    if 'SEO90_AZ_CORRECTIONS' in code:
        return {}  # idempotent; do not double append
    index=lookup.read_text(encoding='utf-8')
    unmatched=[x['id'] for x in ROWS if f'"slug": "{x["id"]}"' not in index and f'"enSlug": "{x["id"]}"' not in index]
    if unmatched:raise ValueError('A-Z slug mismatch, stop rather than silent partial patch: '+', '.join(unmatched))
    anchor="import { EXPANDED_ENCYCLOPEDIA_PART4B } from './expandedEncyclopediaPart4b';"
    if code.count(anchor)!=1:raise ValueError('Expected unique import anchor in expandedAZCatalog.ts')
    code=code.replace(anchor,anchor+"\nimport { SEO90_AZ_CORRECTIONS } from './seo90AZCorrectiveEvidence';",1)
    old='export const EXPANDED_AZ_ENTRIES: ExpandedAZEntry[] = EXPANDED_AZ_ENTRIES_UNIQUE;'
    if code.count(old)!=1:raise ValueError('Expected unique Expanded A-Z export anchor')
    new='''// SEO 9.0: supplement ONLY specifically identified, evidence-linked A-Z entries.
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
      : `${entry.professionalExplanationTr}\\n\\n${extraTr}`,
    professionalExplanationEn: entry.professionalExplanationEn.includes(extraEn)
      ? entry.professionalExplanationEn
      : `${entry.professionalExplanationEn}\\n\\n${extraEn}`,
    references: [...new Set([...entry.references, ...supplement.references.map((r: {label:string; url:string}) => `${r.label} — ${r.url}`)])]
  };
});'''
    code=code.replace(old,new,1)
    module='''/** SEO 9.0 — 20 bilingual, specific clinical content additions. Not automated physician sign-off. */
export const SEO90_AZ_CORRECTIONS: Record<string, any> = '''+json.dumps({x['id']:x for x in ROWS},indent=2,ensure_ascii=False)+';\n'
    new_file=root/'src/data/psychiatryAZ/seo90AZCorrectiveEvidence.ts'
    if new_file.exists() and new_file.read_text(encoding='utf-8')!=module:
        raise ValueError('Existing AZ evidence module differs — do not overwrite')
    return {'src/data/psychiatryAZ/expandedAZCatalog.ts':code,'src/data/psychiatryAZ/seo90AZCorrectiveEvidence.ts':module}

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--repo',required=True);p.add_argument('--apply',action='store_true');v=p.parse_args();root=pathlib.Path(v.repo).resolve();changes=prepare(root)
    if v.apply:
        for name,s in changes.items():
            f=root/name;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(s,encoding='utf-8')
    print(json.dumps({'20_source_mapped_drafts':len(ROWS),'files':list(changes),'applied':v.apply},ensure_ascii=False))
