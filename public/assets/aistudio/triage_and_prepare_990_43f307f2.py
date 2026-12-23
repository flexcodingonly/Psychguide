#!/usr/bin/env python3
"""Full 990-record, bounded-cost source-grounded SEO decision and patch preparation.

Reads checked-out Psychguide and bundled ready proposals. Default read-only. Produces:
  990_DECISIONS.csv, 990_DECISIONS.json, READY_CODE_PATCHES.ts,
  REVIEW_BODY_BIBLIOGRAPHY.csv, SUMMARY.json, and TREND_ACTIONS.csv.

--apply only adds approved, backed metadata overrides; never overwrites an existing key.
The script does NOT fake individual scientific citation audits or physician sign-off.
"""
from __future__ import annotations
import argparse, collections, csv, json, pathlib, re, sys, unicodedata

HERE=pathlib.Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('--root',default='.')
parser.add_argument('--out',default='reports/SEO_7_6_FULL_990')
parser.add_argument('--apply',action='store_true')
parser.add_argument('--include-source-verified-drafts',action='store_true',help='Enable source-supported drafts after separately reviewing listed evidence.')
parser.add_argument('--include-primary-source-approved',action='store_true',help='Allow verified clinical/medication drafts only if explicit per-URL approval and source URL are supplied.')
parser.add_argument('--approval-file',default=None,help='JSON with approvals[{path, source_url, reviewed: true}]; required for any new draft beyond previously curated 79.')
a=parser.parse_args()
root=pathlib.Path(a.root).resolve()
approval_records={}
if a.approval_file:
 file=pathlib.Path(a.approval_file).resolve()
 if not file.exists():raise RuntimeError('Missing approval file: '+str(file))
 approval_data=json.loads(file.read_text(encoding='utf-8'))
 approval_records={z['path']:z for z in approval_data.get('approvals',[]) if z.get('reviewed') is True and str(z.get('source_url','')).startswith('https://')}
out=(root/a.out).resolve()
out.mkdir(parents=True,exist_ok=True)

def load(path):
 p=root/path
 if not p.exists(): raise RuntimeError(f'Missing required repo source: {path}')
 return json.loads(p.read_text(encoding='utf-8'))

def write_csv(path, rows):
 if not rows:return
 with path.open('w',encoding='utf-8-sig',newline='') as f:
  fields=list(rows[0]);w=csv.DictWriter(f,fieldnames=fields,extrasaction='ignore');w.writeheader();w.writerows(rows)

hist=load('.seo-targeted-review/03_meta_historical_all_changed.json')
short=[v for v in hist if v.get('oldLength',0)>v.get('newLength',0)]
if len(short)!=990: raise RuntimeError(f'Unexpected historical count {len(short)}; must redo audit before applying')
routes=load('public/seo-routes.json').get('routes',{})
contentmap=load('SEO_CONTENT_MAP.json')
if len(routes)!=2722 or len(contentmap['routes'])!=2722: raise RuntimeError('Route baseline changed: stop, regenerate accurate version-specific plan')
overfile=root/'src/utils/selectiveMetaOverrides.ts'
if not overfile.exists():raise RuntimeError('Missing selectiveMetaOverrides.ts')
over=overfile.read_text(encoding='utf-8')
existing=set(re.findall(r"(?m)^\s*'([^']+)'\s*:",over))
prior=load('reports/SEO_SELECTIVE_META_DECISIONS.json')
prior_repaired={v['path'] for v in prior['priorityDecisions'] if v['decision']=='REPAIR'}|{v['path'] for v in prior['additionalSelectiveRepairs']}
prior_kept={v['path'] for v in prior['priorityDecisions'] if v['decision']=='KEEP'}
curated=json.loads((HERE/'targeted_meta_replacements.json').read_text(encoding='utf-8'))['repairs']
proposals={v['path']:{'description':v['description'],'origin':'PRIOR_79_CURATED','source':v.get('source',''),'basis':v.get('reason',''),'verification':'CURATED_7_5'} for v in curated}
for filename in ('clinical_disorder_meta_additions.json','expanded_az_meta_additions.json','medication_meta_additions.json'):
 for path,rec in json.loads((HERE/filename).read_text(encoding='utf-8')).items():
  if path not in proposals:proposals[path]={'description':rec['description'],'origin':filename,'source':'', 'basis':rec['basis'],'verification':rec['verification']}

STOP=set('the a an and or of for in by on with from under this that which to is are as it can may will due has have that not being an over around where while should at least about other ve ile için gibi olan olarak daha veya tanı nedir'.split())
def tokens(s):
 text=unicodedata.normalize('NFKC',str(s or '')).casefold();text=''.join(c for c in unicodedata.normalize('NFKD',text) if not unicodedata.combining(c))
 return {w for w in re.findall(r'[a-z0-9]+',text) if len(w)>3 and w not in STOP}
def overlap(s,target):
 v=tokens(s);return round(len(v&tokens(target))/len(v),3) if v else 1.

def body_text(entry):
 buf=[entry.get('lead','')]
 def visit(o):
  if isinstance(o,str): buf.append(o)
  elif isinstance(o,list):
   for z in o:visit(z)
  elif isinstance(o,dict):
   for key,val in o.items():
    if key in ('url','href','canonicalUrl','dateModified','path'):continue
    visit(val)
 visit(entry.get('bullets',[]));visit(entry.get('sections',[]));visit(entry.get('tables',[]));visit(entry.get('warnings',[]))
 return ' '.join(buf)

def encode_ts(s):return "'"+s.replace('\\','\\\\').replace("'","\\'").replace('\n','\\n')+"'"

def incomplete(s):return bool(re.search(r'\b(?:severe|temporarily|typically|classically|excessive|presenting|rather|mere|including|in|with|and|or|from|than)\.$',s,re.I))

def lead_draft(text):
 """Low-risk extractive suggestion only. Never auto-applied without human review."""
 lead=' '.join(str(text or '').split())
 if not lead:return ''
 # First complete sentence in 90–235 characters. Avoid slicing a medical claim.
 hits=list(re.finditer(r'(?<=[.!?])\s+(?=[A-ZİĞÜŞÖÇ])',lead))
 boundaries=[m.start() for m in hits]+[len(lead)]
 for end in boundaries:
  cand=lead[:end].strip()
  if 90<=len(cand)<=235 and cand[-1:] in ('.','!','?') and not incomplete(cand):return cand
 return ''


records=[];patches=[];support=[];skipped=[];lead_drafts=[]
for h in short:
 path=h['path'];entry=routes.get(path,{});old=h.get('historicalDescription','') or '';now=entry.get('description','') or ''
 proposal=proposals.get(path);desc=proposal['description'] if proposal else now
 diff=h['oldLength']-len(now)
 intro=entry.get('lead','') or '';full=body_text(entry)
 body_cov=overlap(desc,full);lead_cov=overlap(desc,intro)
 citations=entry.get('citations',[]) or []
 if not isinstance(citations,list):citations=[]
 citation_text=' | '.join(str(z) for z in citations)
 bibliography_flags=[]
 if not citations:bibliography_flags.append('NO_CITATIONS_IN_ROUTE')
 elif len(citations)==1 and not re.search(r'PMID|DOI|https?://|\b(?:19|20)\d{2}\b',citation_text,re.I):bibliography_flags.append('SINGLE_UNSPECIFIC_REFERENCE')
 if proposal and proposal['origin']=='medication_meta_additions.json' and not re.search(r'KÜB|TITCK|TİTCK|FDA|DailyMed|EMA|SmPC',citation_text,re.I):bibliography_flags.append('DRUG_LABEL_LINK_NOT_SHOWN')
 prior_override=path in existing
 errs=[]
 if len(desc)<60 or len(desc)>240:errs.append('LENGTH_OUT_OF_RANGE')
 if desc and not re.search(r'[.!?]$',desc):errs.append('INCOMPLETE_ENDING')
 if desc and incomplete(desc):errs.append('FRAGMENT_ENDING')
 if not entry:errs.append('MISSING_ROUTE')
 if entry and entry.get('noIndex'):errs.append('NOINDEX_REGRESSION')
 if proposal and proposal['origin']=='clinical_disorder_meta_additions.json' and body_cov<0.48:errs.append('BODY_SUPPORT_NEEDED')
 if proposal and proposal['origin']=='medication_meta_additions.json':errs.append('PRIMARY_MEDICATION_LABEL_CHECK')
 if proposal and proposal['origin']=='clinical_disorder_meta_additions.json':errs.append('PRIMARY_DIAGNOSIS_SOURCE_CHECK')
 if proposal and proposal['origin']=='expanded_az_meta_additions.json' and body_cov<0.46:errs.append('BODY_SUPPORT_NEEDED')
 if proposal and proposal['origin']=='PRIOR_79_CURATED' and body_cov<0.36:errs.append('BODY_SUPPORT_NEEDED')
 if prior_override:
  status='PRIOR_OVERRIDE_PRESERVE'
 elif proposal:
  blockers=[s for s in errs if s in ('LENGTH_OUT_OF_RANGE','INCOMPLETE_ENDING','FRAGMENT_ENDING','MISSING_ROUTE','NOINDEX_REGRESSION','BODY_SUPPORT_NEEDED')]
  if blockers:status='PROPOSED_BUT_BODY_OR_FORMAT_REVIEW'
  elif 'PRIMARY_MEDICATION_LABEL_CHECK' in errs or 'PRIMARY_DIAGNOSIS_SOURCE_CHECK' in errs:status='PROPOSED_REQUIRES_PRIMARY_SOURCE'
  elif proposal['origin']=='PRIOR_79_CURATED':status='READY_CURATED_REPAIR'
  else:status='PROPOSED_SOURCE_GROUNDED_REVIEW'
 elif diff<=0:status='KEEP_HISTORICAL_LENGTH_RESTORED'
 elif path in prior_repaired:status='KEEP_PRIOR_7_1_REPAIR'
 elif path in prior_kept:status='KEEP_PREVIOUS_REASONED_DECISION'
 elif incomplete(now):status='NEEDS_CUSTOM_REPAIR_FRAGMENT'
 elif diff>=70 and overlap(old,intro)<0.55:status='NEEDS_MANUAL_CONTENT_SOURCE_REVIEW'
 else:status='KEEP_SHORTER_MEANING_NOT_PROVEN_LOST'
 if proposal and now==desc:status='ALREADY_MATCHES_PROPOSAL'
 extractive=lead_draft(intro) if not proposal and status in ('NEEDS_MANUAL_CONTENT_SOURCE_REVIEW','NEEDS_CUSTOM_REPAIR_FRAGMENT') else ''
 if extractive and extractive!=now:
  lead_drafts.append({'path':path,'status':status,'current_description':now,'candidate_from_existing_lead':extractive,'source':'existing page lead, NOT independently medically verified','caution':'DO NOT auto-publish; ensure source proof and meaning first'})
 approved=path in approval_records
 eligible=(status=='READY_CURATED_REPAIR' or (approved and status=='PROPOSED_SOURCE_GROUNDED_REVIEW' and a.include_source_verified_drafts) or (approved and status=='PROPOSED_REQUIRES_PRIMARY_SOURCE' and a.include_primary_source_approved and 'BODY_SUPPORT_NEEDED' not in errs))
 if eligible:patches.append({'path':path,'description':desc,'previous':now,'status':status,'source':proposal.get('source',''),'bodyCoverage':body_cov,'verification':proposal['verification']})
 if proposal and (not eligible and status!='PRIOR_OVERRIDE_PRESERVE' and status!='ALREADY_MATCHES_PROPOSAL'):
  support.append({'path':path,'status':status,'verification':proposal['verification'],'flags':'|'.join(errs),'current_description':now,'proposed_description':desc,'source':proposal.get('source',''),'body_overlap':body_cov,'bibliography_flags':'|'.join(bibliography_flags),'existing_citations':citation_text,'next_step':'Verify specific medical/diagnostic claims and supporting page text before adding override'})
 records.append({'path':path,'language':h.get('lang',''),'cluster':h.get('cluster',''),'historical_length':h['oldLength'],'previous_length':h['newLength'],'current_length':len(now),'historical_minus_current':diff,'status':status,'flags':'|'.join(errs),'existing_curated_key':prior_override,'source_body_lexical_overlap':body_cov,'source_lead_lexical_overlap':lead_cov,'bibliography_count':len(citations),'bibliography_flags':'|'.join(bibliography_flags),'current_bibliography':citation_text,'historical_description':old,'current_description':now,'current_lead':intro,'final_proposed_description':desc,'suggested_lead_only_draft':extractive,'change_proposed':desc!=now,'basis':proposal['basis'] if proposal else 'Length change alone does not prove missing meaning','reference_or_source':proposal['source'] if proposal else 'current repo content','validation_scope':proposal['verification'] if proposal else 'historical + current source comparison'})

if len(records)!=990:raise AssertionError('Not all 990 rows accounted for')
assert len(set(x['path'] for x in records))==990
write_csv(out/'990_FINAL_DECISIONS.csv',records)
(out/'990_FINAL_DECISIONS.json').write_text(json.dumps({'base':'bf6269859bfc3b7ef0aa596a1207c9c6aed90352','rows':records},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
write_csv(out/'REVIEW_BODY_BIBLIOGRAPHY.csv',support)
write_csv(out/'PATCHES_CURRENTLY_ELIGIBLE.csv',patches)
write_csv(out/'EXTRACTIVE_LEAD_DRAFTS_NEED_REVIEW.csv',lead_drafts)
write_csv(out/'BIBLIOGRAPHY_ISSUES_ALL_990.csv',[r for r in records if r['bibliography_flags']])
trend_file=HERE/'SEARCH_TRENDS_51_CLUSTERS.csv'
trend_rows=[]
with trend_file.open(encoding='utf-8-sig',newline='') as f:
 for row in csv.DictReader(f):
  path=row.get('Existing route','')
  route=routes.get(path,{})
  trend_rows.append({**row,'checked_route_exists':bool(route),'route_cluster':route.get('cluster',''),'current_description':route.get('description',''),'prioritized_action':('INSPECT_SHALLOW_BODY' if 'draft' in route.get('cluster','') or 'pending' in route.get('cluster','') else 'IMPROVE_EXISTING_PAGE_ONLY_IF_UNANSWERED'),'generated_new_url':False})
write_csv(out/'TREND_ACTIONS.csv',trend_rows)

marker='  // --- Full 990 semantic audit: limited, source-backed repair batch (SEO 7.6) ---\n'
block=marker+''.join(f'  {encode_ts(x["path"])}:\n    {encode_ts(x["description"])},\n' for x in patches)
(out/'READY_CODE_PATCHES.ts').write_text(block,encoding='utf-8')
summary={'audited':990,'uniqueProposedTargets':len(proposals),'presentProposedTargets':sum(v['path'] in proposals for v in records),'priorOverrideProtected':sum(v['existing_curated_key'] for v in records),'stillShorterThanHistory':sum(v['historical_minus_current']>0 for v in records),'atLeast70Shorter':sum(v['historical_minus_current']>=70 for v in records),'statusCounts':dict(collections.Counter(v['status'] for v in records)),'readyCodePatches':len(patches),'requiresEvidenceOrBody':len(support),'extractiveLeadSuggestionsNotApproved':len(lead_drafts),'missingBibliographyRoutes':sum('NO_CITATIONS_IN_ROUTE' in v['bibliography_flags'] for v in records),'weakBibliographyRoutes':sum('SINGLE_UNSPECIFIC_REFERENCE' in v['bibliography_flags'] for v in records),'trendRoutesChecked':len(trend_rows),'applyMode':a.apply,'allowSourceDrafts':a.include_source_verified_drafts,'allowPrimarySource':a.include_primary_source_approved,'explicitApprovedDrafts':len(approval_records),'guardrails':'No route/title/canonical/keyword/body/citation changes. Existing override collision = preserve.'}
(out/'SUMMARY.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
if a.apply:
 if patches:
  if not re.search(r'\n};\s*$',over):raise RuntimeError('Unexpected original override TS shape')
  nxt=re.sub(r'\n};\s*$', '\n'+block+'};\n', over)
  backup=out/'selectiveMetaOverrides_PRE_APPLY.ts'
  backup.write_text(over,encoding='utf-8')
  overfile.write_text(nxt,encoding='utf-8')
  print(f'Applied {len(patches)} approved overrides; original backed up to {backup}', file=sys.stderr)
 else:print('No eligible patches, no source files changed', file=sys.stderr)
print(json.dumps(summary,ensure_ascii=False,indent=2))
