#!/usr/bin/env python3
import pathlib,sys,json,tempfile,subprocess
P=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(P))
import prepare_apply as a
assert len(a.CLINICAL)==60 and len(a.PHEN)==36 and len(a.SOURCES)>=55 and len(a.DRUGS)==3
assert len(json.loads((P/'WEAK_BIBLIOGRAPHY_24_EVIDENCE_PLAN.json').read_text()))==24
for r in a.CLINICAL+a.PHEN:
 assert r['sourceKeys'] and all(x in a.SOURCES for x in r['sourceKeys'])
 assert r['id'] and len(r.get('definitionTr',r.get('summary','')))>30
mock_en="""import { CURATED_EN_MEDICATIONS_EXPANSION } from './enMedicationsExpansion';
function tr(d: any) {
const nameEn=''; const catEn='';const dsmCodeEn='';const icd11CodeEn='';const localizedRegulatoryNote='';const Disorder={} as any;
if (curated) { return d; }
  return {
    ...d,
    name: nameEn,
    category: catEn,
    dsmCode: dsmCodeEn,
    icd11Code: icd11CodeEn,
    ...(localizedRegulatoryNote ? { regulatoryStatusNote: localizedRegulatoryNote } : {}),
    summary: `${nameEn} under ${catEn}`
};
}
"""
mock_phen="""import { normalizeSearchText } from '../utils/searchNormalization';
function getPhenomenaStandaloneSummary(term:any,lang:string): {
  summaryParagraphs: [string,string];
  framingHeading: string;
  framingBody: string;
  classificationLabel: string;
  emptyReferencesNote: string;
} {
  const cat = {}; const framing = {};
  const isEn = lang === 'en';
  const aliasText = '';
  return {summaryParagraphs:['a','b'], framingHeading:'',framingBody:'',classificationLabel:'',emptyReferencesNote:''};
}
"""
mock_view="""<PremiumTermPage
  reviewStatusLabel={isEn ? 'Under Development · Pending Physician Review' : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'}
          summaryParagraphs={summary.summaryParagraphs}
 />"""
mock_map="""const example = {  
      lead: summary.summaryParagraphs.join(' '),
      bullets: [
        lang === 'en' ? 'Under Development · Pending Physician Review' : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'
      ],
}"""
mock_pat="export const DISORDERS_PATIENT_DATA: any = {};"
mock_sex="""id: 'sexual-desire-and-libido',
 paragraphsTr: [
      'Aseksüellik cinsel işlev bozukluğuyla eş anlamlı değildir.'
 ],
 paragraphsEn: [
      'Asexuality is not synonymous with sexual dysfunction.'
 ]"""
mock_override="export const SELECTIVE_META_OVERRIDES = {\n  '/other': 'text',\n};"
for func,s in [(a.transform_en,mock_en),(a.transform_phen,mock_phen),(a.transform_phen_view,mock_view),(a.transform_sitemap,mock_map),(a.transform_patient,mock_pat),(a.transform_sexual,mock_sex),(a.transform_med_meta,mock_override)]:
 x=func(s);assert len(x)>len(s),(func.__name__,len(x),len(s))
 print('PASS transform',func.__name__,len(x),'chars')
with tempfile.TemporaryDirectory() as t:
 t=pathlib.Path(t)
 for n,var,rows in [('seo81ClinicalEvidence.ts','SEO81_CLINICAL_EVIDENCE',a.CLINICAL),('seo81PhenomenaEvidence.ts','SEO81_PHENOMENA_EVIDENCE',a.PHEN)]:
  (t/n).write_text(a.source_module(var,rows),encoding='utf-8')
 transpile="""const cp=require('child_process'),path=require('path'); let ts; try{ts=require('typescript')}catch(e){ts=require(path.join(cp.execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim(),'typescript'))}; const fs=require('fs'); for(let f of process.argv.slice(2)){let x=fs.readFileSync(f,'utf8');let o=ts.transpileModule(x,{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext},reportDiagnostics:true});let errors=(o.diagnostics||[]).filter(v=>v.category===ts.DiagnosticCategory.Error);if(errors.length){console.error(errors);process.exitCode=1}else console.log('PASS TypeScript syntax',f)}"""
 (t/'transpile.js').write_text(transpile)
 subprocess.run(['node',str(t/'transpile.js'),str(t/'seo81ClinicalEvidence.ts'),str(t/'seo81PhenomenaEvidence.ts')],check=True)
print('PASS all source templates, content IDs, references and typed syntax')
