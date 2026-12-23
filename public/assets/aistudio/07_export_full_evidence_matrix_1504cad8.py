#!/usr/bin/env python3
"""Write 990 + 66 + 114 + 51 row-by-row evidence/status in local repo after build.
Distinguish prepared source mapping from independently reviewed/approved publication.
"""
from __future__ import annotations
import csv, json, pathlib, sys, argparse
rootpkg=pathlib.Path(__file__).resolve().parent

def rd(root,path):return (root/path).read_text(encoding='utf-8-sig')
def rows(root,path):
 with (root/path).open(encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
def writecsv(path,data):
 if not data:return
 with path.open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(data[0]),extrasaction='ignore');w.writeheader();w.writerows(data)

def main(root):
 report=root/'reports'/'SEO9_COMPLETE_ROW_REVIEW';report.mkdir(parents=True,exist_ok=True)
 route=json.loads(rd(root,'public/seo-routes.json'))['routes']
 original=json.loads(rd(root,'reports/SEO_7_6_FULL_990/990_FINAL_DECISIONS.json'))['rows']
 pending=rows(root,'reports/SEO_7_6_FULL_990/REVIEW_BODY_BIBLIOGRAPHY.csv')
 biblio=rows(root,'reports/SEO_7_6_FULL_990/BIBLIOGRAPHY_ISSUES_ALL_990.csv')
 trend=rows(root,'reports/SEO_7_6_FULL_990/TREND_ACTIONS.csv')
 clinical={f'/en/clinical/disorders/{v["id"]}' for v in json.loads(rd(rootpkg,'08_1_ENGINE/EN_CLINICAL_60_FULL_EVIDENCE.json'))}
 azids={v['id'] for v in json.loads(rd(rootpkg,'03_AZ_20_EDITS.json'))}
 three={v['path']:v for v in json.loads(rd(rootpkg,'08_1_ENGINE/THREE_MEDICATION_META_PRIMARY_SOURCE.json'))}
 phen={v['id'] for v in json.loads(rd(rootpkg,'08_1_ENGINE/PHENOMENA_36_BILINGUAL_EVIDENCE.json'))}
 is_clinical_applied='SEO81_CLINICAL_EVIDENCE' in rd(root,'src/i18n/enClinicalData.ts')
 is_az_applied='SEO90_AZ_CORRECTIONS' in rd(root,'src/data/psychiatryAZ/expandedAZCatalog.ts')
 is_phen_applied='SEO81_PHENOMENA_EVIDENCE' in rd(root,'src/data/phenomenaData.ts')
 metas=[]
 for i,x in enumerate(original,1):
  path=x['path'];now=route.get(path,{});desc=now.get('description','');proposal=x.get('final_proposed_description') or ''
  status=x.get('status','');
  if not now:decision='STOP_MISSING_ROUTE'
  elif status=='ALREADY_MATCHES_PROPOSAL':decision='ALREADY_CORRECTED_7_6'
  elif desc==proposal:decision='MATCHES_PREVIOUS_PROPOSAL'
  elif desc!=x.get('current_description'):decision='CHANGED_SINCE_7_6_REVIEW_REQUIRED'
  elif status.startswith(('PRIOR_OVERRIDE','KEEP_','ALREADY_')):decision='KEEP_PREVIOUS_WITHOUT_AUTO_REWRITE'
  else:decision='REVIEW_ONLY_NOT_PUBLISHED'
  metas.append({'n':i,'path':path,'cluster':x.get('cluster',''),'historical_description':x.get('historical_description',''),'prior_7_6_description':x.get('current_description',''),'current_description':desc,'prior_status':status,'decision':decision,'prior_meta_length':len(x.get('current_description','')),'new_meta_length':len(desc),'hist_minus_new_length':x.get('historical_length',0)-len(desc),'source_citations_count':len(now.get('citations') or []),'current_page_lead':now.get('lead','')})
 review=[]
 for x in pending:
  path=x['path'];key=path.split('/')[-1];kind='UNRESOLVED_NOT_AUTOMATICALLY_CLEARED'
  if path in clinical:kind='SOURCE_MAPPED_CLINICAL_PATCH'+('_APPLIED' if is_clinical_applied else '_PREPARED')
  elif key in azids:kind='SOURCE_MAPPED_AZ_ADDENDUM'+('_APPLIED' if is_az_applied else '_PREPARED')
  elif path in three:kind='LABEL_CHECKED_META'+('_MATCHES' if route.get(path,{}).get('description')==three[path]['proposedDescription'] else '_PENDING')
  review.append({**x,'new_review_group':kind,'note':'Source-mapped text does not equal physician approval or verification of every claim.'})
 bib=[]
 for x in biblio:
  path=x['path'];z=route.get(path,{});p=path.split('/')[-1]
  if path.startswith(('/phenomena/','/en/phenomena/')):
   follow='BILINGUAL_PHENOMENA_SOURCE_PATCH'+('_APPLIED' if is_phen_applied else '_PREPARED')
  elif x.get('bibliography_count')=='0' and x.get('cluster') in ('brand_authority','platform_explore','clinical_hub','clinical_scales_hub','patient_hub','psychiatry_az_hub','phenomena_hub'):
   follow='NAVIGATION_OR_BRAND_PAGE_REFERENCE_NOT_AUTOMATICALLY_REQUIRED'
  else:follow='CLAIM_SPECIFIC_REVIEW_NEEDED'
  bib.append({**x,'current_page_citations':len(z.get('citations') or []),'repair_track':follow})
 trends=[]
 for x in trend:
  path=x.get('Existing route') or ''
  z=route.get(path,{});sections=z.get('sections') or [];words=sum(len(str(t).split()) for section in sections for t in section.get('paragraphs',[]) + section.get('items',[]))
  trends.append({**x,'route_now_exists':bool(z),'current_sections':len(sections),'section_text_words_approx':words,'current_meta_description':z.get('description',''),'publication_decision':'KEEP_ORIGINAL_URL; only add missing evidence-backed subtopic; validate claims and evidence.'})
 assert len(metas)==990 and len(review)==66 and len(bib)==114 and len(trends)==51
 for name,records in [('990_META',metas),('66_REVIEW',review),('114_BIBLIOGRAPHY',bib),('51_TRENDS',trends)]:writecsv(report/(name+'.csv'),records)
 allmd=['# SEO 9.0 — 990 + 66 + 114 + 51 tam kayıt karşılaştırması',f'**Güncel URL sayısı:** {len(route)}; **990 kayıt:** {len(metas)}; **66 içerik:** {len(review)}; **114 kaynakça:** {len(bib)}; **51 trend:** {len(trends)}.','\n**Bilimsel anlamı:** Betik taslak/uygulanmış/karar bekleyen statülerini ayırır. Bu rapor bir hekim onayı değildir.\n']
 def section(title,records,content):
  allmd.append('\n# '+title+'\n')
  for i,x in enumerate(records,1):allmd.append(f'## {i}. `{x["path"] if "path" in x else x.get("Existing route","")}`\n'+content(x)+'\n')
 section('990 tarihsel meta açıklaması',metas,lambda x:f'**Karar:** `{x["decision"]}`; önceki durum: `{x["prior_status"]}`; sınıf: `{x["cluster"]}`\n\n**Eski metin:** {x["historical_description"]}\n\n**7.6 öncesi metin:** {x["prior_7_6_description"]}\n\n**Şimdi:** {x["current_description"]}\n\n**Sayfa girişi:** {x["current_page_lead"]}\n\n**Kaynak sayısı:** {x["source_citations_count"]}')
 section('66 klinik gövde ve kaynak kontrolü',review,lambda x:f'**Yeni izlem:** `{x["new_review_group"]}`; **7.6 statüsü:** `{x["status"]}`\n\n**Önceki açıklama:** {x["current_description"]}\n\n**Önerilen:** {x["proposed_description"]}\n\n**Önceki kaynak:** {x["existing_citations"]}\n\n**Açık not:** {x["note"]}')
 section('114 kaynakça uyarısı',bib,lambda x:f'**Öncelik:** `{x["repair_track"]}`; **mevcut kaynak sayısı:** {x["current_page_citations"]}; **uyarı:** `{x["bibliography_flags"]}`\n\n**Eski kaynakça:** {x["current_bibliography"]}')
 allmd.append('\n# 51 arama niyeti / trend kontrolü\n')
 for i,x in enumerate(trends,1):allmd.append(f'{i}. **{x.get("Seed keyword","")}** · `{x.get("Existing route","")}` · niyet: {x.get("Search intent","")} · rota var: {x["route_now_exists"]} · bölüm sayısı: {x["current_sections"]} · durum: {x["publication_decision"]}\n')
 (report/'FULL_990_66_114_51.md').write_text('\n'.join(allmd),encoding='utf-8')
 summary={'metaRecords':len(metas),'contentReviewRecords':len(review),'bibliographyIssueRecords':len(bib),'trendRecords':len(trends),'sourceMappedClinical':sum('SOURCE_MAPPED_CLINICAL' in x['new_review_group'] for x in review),'sourceMappedAZ':sum('SOURCE_MAPPED_AZ' in x['new_review_group'] for x in review),'sourceMappedMedication':sum('LABEL_CHECKED_META' in x['new_review_group'] for x in review),'clinicalSourcePatchApplied':is_clinical_applied,'phenomenaSourcePatchApplied':is_phen_applied,'AZSourcePatchApplied':is_az_applied,'guaranteedPhysicianApproved':False}
 (report/'SUMMARY.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps(summary,ensure_ascii=False,indent=2))

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--repo',required=True);q=p.parse_args();main(pathlib.Path(q.repo).resolve())
