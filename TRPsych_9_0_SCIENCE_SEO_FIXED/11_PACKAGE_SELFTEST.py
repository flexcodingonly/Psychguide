#!/usr/bin/env python3
"""Offline integrity check: all bundle references and synthetic source transformation.
NOT a substitute for running the real Psychguide build against its actual sources.
"""
import pathlib, sys, json, tempfile, subprocess, hashlib
base=pathlib.Path(__file__).resolve().parent
engine=base/'08_1_ENGINE'
checks=['01_START_HERE.md','02_60_EN_FULL_DOSSIERS.md','03_36_PHENOMENA_TR_EN_FULL.md',
 '04_20_AZ_TR_EN_FULL.md','03_AZ_20_EDITS.json','04_apply_20_AZ.py','05_freeze_and_verify.py',
 '07_export_full_evidence_matrix.py','08_1_ENGINE/prepare_apply.py','08_1_ENGINE/selftest.py',
 '08_1_ENGINE/SOURCE_REGISTRY_VERIFIED.json','08_1_ENGINE/THREE_MEDICATION_META_PRIMARY_SOURCE.json',
 '08_1_ENGINE/WEAK_BIBLIOGRAPHY_24_EVIDENCE_PLAN.json','00_COPY_PASTE_AI_STUDIO.txt','10_RUN_ONCE.sh']
for filename in checks:
 p=base/filename
 if not p.is_file() or not p.stat().st_size:raise RuntimeError('Required missing/empty: '+filename)
clinical=json.loads((engine/'EN_CLINICAL_60_FULL_EVIDENCE.json').read_text());phen=json.loads((engine/'PHENOMENA_36_BILINGUAL_EVIDENCE.json').read_text())
az=json.loads((base/'03_AZ_20_EDITS.json').read_text());refs=json.loads((engine/'SOURCE_REGISTRY_VERIFIED.json').read_text());ref90=json.loads((base/'SOURCE_REGISTRY_90.json').read_text())
weak=json.loads((engine/'WEAK_BIBLIOGRAPHY_24_EVIDENCE_PLAN.json').read_text())
assert len(clinical)==60 and len(phen)==36 and len(az)==20 and len(weak)==24
assert all(len({x['id'] for x in seq})==len(seq) for seq in (clinical,phen,az))
assert all(x.get('summary') and x.get('assessmentAndDifferential') and x.get('evidenceBasedCare') and x.get('clinicalSafetyAndNosology') for x in clinical)
assert all(x.get('definitionTr') and x.get('definitionEn') and x.get('clinicalExampleTr') and x.get('clinicalExampleEn') for x in phen)
assert all(x.get('paragraphTr') and x.get('paragraphEn') and x.get('references') for x in az)
assert all(all(key in refs for key in x['sourceKeys']) for x in clinical+phen)
assert all(all(key in ref90 for key in x['sourceKeys']) for x in az)
assert sum(x['action']=='ADD_SPECIFIC_CITATION' for x in weak)==21
assert sum(x['action']!='ADD_SPECIFIC_CITATION' for x in weak)==3
for f in base.rglob('*.py'):
 subprocess.run([sys.executable,'-m','py_compile',str(f)],check=True,stdout=subprocess.DEVNULL)
subprocess.run(['bash','-n',str(base/'10_RUN_ONCE.sh')],check=True)
# Fake synthetic repo tests actual A-Z patch function including 20 key references.
sys.path.insert(0,str(base))
import importlib.util
s=importlib.util.spec_from_file_location('az',base/'04_apply_20_AZ.py');azmod=importlib.util.module_from_spec(s);s.loader.exec_module(azmod)
with tempfile.TemporaryDirectory() as temp:
 root=pathlib.Path(temp);(root/'src/data/psychiatryAZ').mkdir(parents=True)
 (root/'src/data/psychiatryAZ/expandedAZCatalog.ts').write_text("import { EXPANDED_ENCYCLOPEDIA_PART4B } from './expandedEncyclopediaPart4b';\nexport const EXPANDED_AZ_ENTRIES: ExpandedAZEntry[] = EXPANDED_AZ_ENTRIES_UNIQUE;\n")
 (root/'src/data/psychiatryAZ/expandedAZRouteIndex.ts').write_text('\n'.join('"slug": "'+x['id']+'"' for x in az))
 changes=azmod.prepare(root)
 assert len(changes)==2 and all(changes.values())
 generated=changes['src/data/psychiatryAZ/seo90AZCorrectiveEvidence.ts']
 assert generated.count('paragraphTr')>=20 and generated.count('paragraphEn')>=20
 ts=pathlib.Path(temp)/'try_az.ts';ts.write_text(generated)
 tsmod="const cp=require('child_process'),path=require('path'); let ts; try{ts=require('typescript')}catch(e){ts=require(path.join(cp.execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim(),'typescript'))};const fs=require('fs');const code=fs.readFileSync(process.argv[1],'utf8');const r=ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext},reportDiagnostics:true});const e=(r.diagnostics||[]).filter(x=>x.category===ts.DiagnosticCategory.Error);if(e.length){console.error(e);process.exit(2)}"
 subprocess.run(['node','-e',tsmod,str(ts)],check=True,stdout=subprocess.DEVNULL)
print('PASS: 60 clinical, 36 phenomena, 20 AZ, 21/24 bibliography; 9.0 synthetic TypeScript and shell syntax; no missing file.')
print('LIMITATION: real repo TypeScript + test + prerender not checked by this offline validation.')
