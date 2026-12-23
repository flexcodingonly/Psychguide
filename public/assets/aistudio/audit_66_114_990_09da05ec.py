#!/usr/bin/env python3
"""Offline evidence and no-regression verifier for Psychguide SEO 8.1.
Usage: python audit_66_114_990.py --repo /path/to/Psychguide
Outputs final per-path spreadsheet-ready CSV/JSON; transparent unresolved flags.
"""
from __future__ import annotations
import argparse,pathlib,sys,csv,json,collections,datetime
P=pathlib.Path(__file__).resolve().parent
SRC=json.loads((P/'SOURCE_REGISTRY_VERIFIED.json').read_text(encoding='utf-8'))
CL=json.loads((P/'EN_CLINICAL_60_FULL_EVIDENCE.json').read_text(encoding='utf-8'))
PH=json.loads((P/'PHENOMENA_36_BILINGUAL_EVIDENCE.json').read_text(encoding='utf-8'))
M3=json.loads((P/'THREE_MEDICATION_META_PRIMARY_SOURCE.json').read_text(encoding='utf-8'))
B24=json.loads((P/'WEAK_BIBLIOGRAPHY_24_EVIDENCE_PLAN.json').read_text(encoding='utf-8'))
path_cl={'/en/clinical/disorders/'+z['id'] for z in CL}
path_ph={f'/{lang}/phenomena/{z["id"]}' if lang=='en' else f'/phenomena/{z["id"]}' for z in PH for lang in ('tr','en')}
path_meds={z['path'] for z in M3};refs24={z['path']:z for z in B24}
patient={'/bireysel/hastalik/otizm','/bireysel/hastalik/borderline','/bireysel/hastalik/demans','/bireysel/hastalik/dogum-sonrasi','/cinsellik-ve-psikoloji/cinsel-istek-ve-libido'}

def read_csv(path):
 with path.open(encoding='utf-8-sig',newline='') as f: return list(csv.DictReader(f))

def write_csv(path,rows):
 if not rows:return
 with path.open('w',newline='',encoding='utf-8-sig') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]),extrasaction='ignore');w.writeheader();w.writerows(rows)

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--repo',required=True);a=p.parse_args();root=pathlib.Path(a.repo)
 if not (root/'reports/SEO_7_6_FULL_990/990_FINAL_DECISIONS.json').exists():sys.exit('ERROR: requires existing SEO 7.6 reports in repository')
 rev=read_csv(root/'reports/SEO_7_6_FULL_990/REVIEW_BODY_BIBLIOGRAPHY.csv')
 bib=read_csv(root/'reports/SEO_7_6_FULL_990/BIBLIOGRAPHY_ISSUES_ALL_990.csv')
 history=json.loads((root/'reports/SEO_7_6_FULL_990/990_FINAL_DECISIONS.json').read_text())['rows']
 route=json.loads((root/'public/seo-routes.json').read_text())['routes']
 assert len(rev)==66,(len(rev),'66 source review rows baseline drift')
 assert len(bib)==114,(len(bib),'114 bibliography rows baseline drift')
 assert len(history)==990,(len(history),'990 historic cohort baseline drift')
 assert len(route)==2722,(len(route),'SEO URL total changed')
 current_path=set(route)
 contentOut=[]
 for x in rev:
  path=x['path'];refs=[];reason=''
  if path in path_cl:
   kind='SOURCE_MAPPED_81';reason='English clinical fallback replaced in source. Regenerate and inspect rendered care, durations and sources.'
   key=path.split('/')[-1];refs=[SRC[k]['url'] for k in next(z for z in CL if z['id']==key)['sourceKeys']]
  elif path in patient:
   kind='PATIENT_SOURCE_MAPPED_81';reason='Patient guide supplemented; preserve original content and pending signoff.'
  elif path in path_meds:
   kind='LABEL_VERIFIED_META_81';reason='Official product primary information checked; SEO override written.'
   refs=[SRC[k]['url'] for k in next(z for z in M3 if z['path']==path)['sourceKeys']]
  elif path in refs24 and refs24[path]['references']:
   kind='REFERENCES_PREPARED_CONTENT_REVIEW';reason='Specific literature available; body claim and clinical nuance must be checked before publication.'
   refs=[v['url'] for v in refs24[path]['references']]
  else:
   kind='NEEDS_CLINICIAN_CONTENT_REVIEW';reason='Only proposed meta exists; the body evidence is not independently proved from this pipeline. DO NOT autofill.'
  contentOut.append({'path':path,'original_7_6_status':x.get('status',''),'8_1_disposition':kind,
    'verified_source_urls':' | '.join(refs),'current_meta':route.get(path,{}).get('description',''),
    'original_proposed_meta':x.get('proposed_description',''),'editorial_action':reason})
 bibOut=[]
 for x in bib:
  path=x['path'];cluster=x.get('cluster','')
  if path in path_ph:
   st='PHENOMENA_BILINGUAL_REFERENCES_PREPARED';refs=[SRC[k]['url'] for k in next(z for z in PH if path.endswith('/'+z['id']))['sourceKeys']];why='Real definition and traceable references added to canonical helper; source review pending.'
  elif path in refs24:
   rec=refs24[path];refs=[v['url'] for v in rec['references']]
   st='SPECIFIC_SOURCE_PROPOSED_VERIFY_CLAIM' if refs else 'NO_FAITHFUL_SOURCE_IDENTIFIED'
   why=rec['rationale']
  elif path in patient or cluster in ('patient_condition','draft_patient_condition'):
   st='PATIENT_REVIEW_SOURCE_MAPPED' if path in patient else 'PATIENT_BIBLIOGRAPHY_GAP'
   refs=[];why='Requires existing guide citations and clinical evidence mapping; no fabricated citation.'
  elif cluster in ('platform_explore','brand_authority','patient_hub','clinical_hub','psychiatry_az_hub','clinical_scales_hub','phenomena_hub'):
   st='NON_CLINICAL_PAGE_SOURCE_NOT_OBLIGATORY';refs=[];why='A hub/about page need not contain a disease-level clinical bibliography.'
  else:
   st='CHECK_SPECIFIC_CLAIMS_BEFORE_ADDING_REFERENCE';refs=[];why='No automatically justified source assignment for this entry.'
  bibOut.append({'path':path,'cluster':cluster,'prior_flag':x.get('bibliography_flags',''),'8_1_disposition':st,
                 'candidate_urls':' | '.join(refs),'reason':why})
 oldDesc={r['path']:r for r in history}
 changes=[]
 for path,r in oldDesc.items():
  new=route.get(path);old=r.get('current_description','')
  changes.append({'path':path,'historical_length':r.get('historical_length',''),'7_6_description':old,
                  'current_description':new.get('description','') if new else '',
                  'changed_since_7_6_report':bool(new and old!=new.get('description','')),
                  'intended_8_1_source_scope':path in path_cl or path in path_ph or path in patient or path in path_meds})
 out=root/'reports/SEO_8_1_FINAL_CONTENT_EVIDENCE';out.mkdir(parents=True,exist_ok=True)
 write_csv(out/'66_CONTENT_BIBLIOGRAPHY_PER_URL.csv',contentOut)
 write_csv(out/'114_BIBLIOGRAPHY_PER_URL.csv',bibOut)
 write_csv(out/'990_META_8_1_COMPARISON.csv',changes)
 stat={'baselineCommit':'5006195115985c19be1d6cdad8760e985fa1d877','currentRouteCount':len(route),
       'historicRows':len(changes),'bodySourceReviewRows':len(rev),'bibliographyReviewRows':len(bib),
       'englishClinicalFallbacksWritten':len(CL),'distinctPhenomenaConceptsWritten':len(PH),
       'bilingualPhenomenaPages':len(path_ph),'sourceRegistryCount':len(SRC),
       'evidenceMappedMedMeta':len(M3),'weakBibSourceProposals':len([z for z in B24 if z['references']]),
       '66_statusCounts':dict(collections.Counter(z['8_1_disposition'] for z in contentOut)),
       '114_statusCounts':dict(collections.Counter(z['8_1_disposition'] for z in bibOut)),
       'important':'Source-mapped editor drafts are NOT independent physician signoff; 990 cohort remains protected; Google rankings require GSC observation.'}
 (out/'SUMMARY.json').write_text(json.dumps(stat,ensure_ascii=False,indent=2),encoding='utf-8')
 print(json.dumps(stat,ensure_ascii=False,indent=2))
