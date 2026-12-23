#!/usr/bin/env python3
"""Before/after guard for TRPsych scientific patch. No third-party Python packages.
Use --freeze before any changes, then --verify after npm run build.
"""
from __future__ import annotations
import argparse, pathlib, json, hashlib, csv, collections, sys

def read(root, path): return (root/path).read_text(encoding='utf-8-sig')
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def routes(root):return json.loads(read(root,'public/seo-routes.json'))['routes']
def summary(route):
 return {p:{'title':d.get('title'),'canonicalUrl':d.get('canonicalUrl'),'noIndex':d.get('noIndex'),'alternateUrls':d.get('alternateUrls'),'description':d.get('description'),'citationsCount':len(d.get('citations') or []),'cluster':d.get('cluster')} for p,d in route.items()}
def read_csv(root,path):
 with (root/path).open(encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
p=argparse.ArgumentParser();p.add_argument('--repo',required=True);g=p.add_mutually_exclusive_group(required=True);g.add_argument('--freeze',action='store_true');g.add_argument('--verify',action='store_true');args=p.parse_args();root=pathlib.Path(args.repo).resolve()
file=root/'reports/SEO_9_0_FROZEN_PRECHANGE.json';routes_current=routes(root)
reg=root/'SEO_KEYWORD_REGISTRY.json'
keys=root/'src/utils/selectiveMetaOverrides.ts'
if args.freeze:
 if file.exists():sys.exit('ERROR: baseline already exists — do not overwrite original')
 base={'shaContext':'Commit verified separately with git rev-parse HEAD','routeCount':len(routes_current),'perRoute':summary(routes_current),'keywordRegistrySha256':sha(reg),'keywordSummary':json.loads(reg.read_text()).get('summary',{}),'priorMetaOverrideSha256':sha(keys),'priorOverridePathCount':sum(1 for line in keys.read_text().splitlines() if line.strip().startswith(("'/",'"/'))),'generatedAt':'2026-12-23'}
 file.parent.mkdir(parents=True,exist_ok=True);file.write_text(json.dumps(base,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'action':'FROZEN','routes':len(routes_current),'keywordRegistrySHA':base['keywordRegistrySha256']},indent=2));sys.exit()
if not file.exists():sys.exit('ERROR: no pre-change frozen baseline; run --freeze BEFORE source edits')
base=json.loads(file.read_text()); old=base['perRoute'];now=summary(routes_current)
oldpaths=set(old);newpaths=set(now);errors=[]
if oldpaths!=newpaths:errors.append({'kind':'ROUTE_CHANGE','removed':sorted(oldpaths-newpaths),'added':sorted(newpaths-oldpaths)})
for path in oldpaths&newpaths:
 for field in ('title','canonicalUrl','noIndex','alternateUrls'):
  if old[path][field]!=now[path][field]:errors.append({'kind':field,'path':path,'before':old[path][field],'after':now[path][field]})
if sha(reg)!=base['keywordRegistrySha256']:errors.append({'kind':'KEYWORD_REGISTRY_SHA_DRIFT'})
if len(now)!=2722:errors.append({'kind':'INDEXABLE_ROUTE_COUNT_NOT_2722','value':len(now)})
for lang in ('tr','en'):
 count=sum(1 for z in routes_current.values() if z.get('lang')==lang)
 if count!=1361:errors.append({'kind':'LANGUAGE_ROUTE_COUNT_DRIFT','lang':lang,'count':count})
if sum(bool(z.get('noIndex')) for z in routes_current.values())!=0:
 errors.append({'kind':'NOINDEX_INTRODUCED'})
if any(not str(z.get('canonicalUrl','')).startswith('https://trpsikiyatri.com/') for z in routes_current.values()):
 errors.append({'kind':'CANONICAL_DOMAIN_DRIFT'})
if json.loads(reg.read_text()).get('summary',{}).get('uniqueMappedQueries')!=48141:
 errors.append({'kind':'KEYWORD_MAPPED_COUNT_DRIFT'})

meta_changes=[];citation_changes=[]
for path in oldpaths&newpaths:
 if old[path]['description']!=now[path]['description']:meta_changes.append(path)
 if old[path]['citationsCount']!=now[path]['citationsCount']:citation_changes.append({'path':path,'before':old[path]['citationsCount'],'after':now[path]['citationsCount']})
q=read_csv(root,'reports/SEO_7_6_FULL_990/REVIEW_BODY_BIBLIOGRAPHY.csv');b=read_csv(root,'reports/SEO_7_6_FULL_990/BIBLIOGRAPHY_ISSUES_ALL_990.csv')
review={'total':len(q),'citationIncreases':sum(1 for x in citation_changes if x['path'] in {z['path'] for z in q} and x['after']>x['before'])}
phil=[x for x in b if x['path'].startswith(('/phenomena/','/en/phenomena/'))]
issues=[{'path':x['path'],'cluster':x.get('cluster'),'beforeCount':old.get(x['path'],{}).get('citationsCount'),'afterCount':now.get(x['path'],{}).get('citationsCount')} for x in b if now.get(x['path'],{}).get('citationsCount',0)<=1]
rep={'stage':'POST_BUILD_VERIFICATION','repoRoutesBefore':len(old),'repoRoutesAfter':len(now),'routesAdded':len(newpaths-oldpaths),'routesRemoved':len(oldpaths-newpaths),'existingMetaChanged':len(meta_changes),'citationCountsChanged':len(citation_changes),'phenomenaCandidates':len(phil),'phenomenaWithCitations':sum(1 for x in phil if now.get(x['path'],{}).get('citationsCount',0)>0),'remainingWeakOrMissingBibliographyCandidates':len(issues),'remainingBibliographyPaths':issues,'66PendingOriginalRecords':len(q),'66ReviewCitationChanges':review['citationIncreases'],'keywordRegistryUnchanged':sha(reg)==base['keywordRegistrySha256'],'criticalRegressionErrors':errors,'status':'PASS_REGRESSION_GUARDS' if not errors else 'FAIL_REGRESSION_GUARDS','liveGSCReboundVerified':False,'physicianApproved':False}
out=root/'reports/SEO_9_0_AFTER_VERIFICATION.json';out.write_text(json.dumps(rep,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:v for k,v in rep.items() if k not in ('criticalRegressionErrors','remainingBibliographyPaths')},ensure_ascii=False,indent=2));print('Errors:',len(errors));print('Unresolved bibliography count:',len(issues));sys.exit(1 if errors else 0)
