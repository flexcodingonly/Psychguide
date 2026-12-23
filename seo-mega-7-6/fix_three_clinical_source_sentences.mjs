#!/usr/bin/env node
/* Exact-match clinical sentence changes inherited from 7.4, no SEO/title/route mutation. */
import fs from 'node:fs';
import path from 'node:path';
const argv=process.argv.slice(2),apply=argv.includes('--apply'),i=argv.indexOf('--root');
const root=i>=0?path.resolve(argv[i+1]):process.cwd();
const targets=[
{
 file:'src/i18n/enSymptomsCatalog.ts',
 what:'ECT absolute safety wording',
 old:'Modern Electroconvulsive Therapy (ECT) is performed under full general anesthesia and muscle relaxation—painless and safe—inducing brief controlled cortical activity that rapidly treats severe suicidal depression, malignant catatonia, and refractory mania or psychosis.',
 replacement:'Electroconvulsive therapy (ECT) uses general anesthesia and muscle relaxation for selected severe depression or catatonia. Benefits and risks—including confusion, memory effects and anesthesia risks—require individual assessment and informed consent.'
},
{
 file:'src/i18n/enSymptomsCatalog.ts',
 what:'serotonin toxicity symptoms/interaction certainty',
 old:'Serotonin syndrome is a potentially life-threatening medical emergency caused by excessive serotonergic activity (e.g., SSRI/SNRI combined with MAOIs, linezolid, tramadol, triptans, St. John’s wort, or MDMA), presenting with neuromuscular clonus, autonomic instability, and altered mental status.',
 replacement:'Serotonin syndrome is potentially life-threatening toxicity associated with serotonergic drugs or interactions. Clonus, hyperreflexia, autonomic changes and altered mental status require urgent medical assessment.'
},
{
 file:'src/i18n/enSymptomsData.ts',
 what:'TRD and TRS separate medication-trial definitions',
 old:'Treatment resistance refers to inadequate symptom response despite at least two medications of different mechanisms given at adequate dose and duration (typically 6–8 weeks), after excluding pseudo-resistance such as unrecognized bipolarity, hypothyroidism, sleep apnea, or non-adherence.',
 replacement:'Treatment resistance is diagnosis-specific: depression often follows two adequate antidepressant trials, while treatment-resistant schizophrenia requires two adequate antipsychotic trials. Reassess diagnosis, adherence, dosing and other causes of apparent nonresponse.'
}
];
const staged=new Map(),results=[];
for(const t of targets){
 const full=path.join(root,t.file),str=staged.has(full)?staged.get(full):fs.readFileSync(full,'utf8');
 const oldN=str.split(t.old).length-1,afterN=str.split(t.replacement).length-1;
 if(oldN>1||afterN>1)throw new Error(`Ambiguous duplicate snippet in ${t.file}: ${t.what}`);
 if(oldN===0&&afterN===0)throw new Error(`Source moved or changed; stop and inspect ${t.file}: ${t.what}`);
 if(oldN===1&&afterN===1)throw new Error(`Old and new snippet simultaneously in ${t.file}: ${t.what}`);
 results.push({file:t.file,what:t.what,status:oldN?'READY':'ALREADY_FIXED'});
 if(oldN)staged.set(full,str.replace(t.old,t.replacement));
}
if(apply)for(const [f,c] of staged)fs.writeFileSync(f,c,'utf8');
process.stdout.write(JSON.stringify({mode:apply?'APPLIED':'DRY_RUN',results,changedFiles:apply?[...staged.keys()].length:0},null,2)+'\n');
