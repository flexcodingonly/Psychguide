import test from 'node:test';
import assert from 'node:assert/strict';
import {rankPsychopedia} from '../src/utils/psychopediaRank.ts';
import {classifyRoute,checkCoverage} from '../scripts/auditCoverage.ts';
const entry=(title:string,collection='az',targetId=title)=>({title,collection,targetId,portal:collection,collectionLabel:collection});
test('Turkish ASCII, dotted and dotless letters',()=>{
 for(const [label,q] of [['İçgörü','icgoru'],['Sanrı','sanri'],['İÇGÖRÜ','İçgörü']])
  assert.equal(rankPsychopedia([entry(label)],q).length,1);
});
test('Ranking, aliases, diversity and stable destination deduplication',()=>{
 const list=[...Array.from({length:25},(_,i)=>entry('Capgras '+i)),entry('Capgras','merak'),{...entry('Yanlış tanıma','phenomena'),aliases:['Capgras delusion']}];
 const out=rankPsychopedia([...list,...list],'capgras');
 assert.equal(out.length,12);assert.equal(out[0].title,'Capgras');
 assert.equal(new Set(out.map(x=>x.collection)).size,3);
 assert.equal(new Set(out.map(x=>x.targetId)).size,12);
 assert.equal(rankPsychopedia(list,' ').length,0);
});
test('Only audited route families can be added',()=>{
 assert.equal(classifyRoute('/en/neuropsychiatry/test'),'NEUROPSYCHIATRY_ROUTE');
 assert.equal(classifyRoute('/merak/arsiv'),'MERAK_ROUTE');
 assert.equal(classifyRoute('/klinik/hesaplayicilar'),'CLINICAL_EXPANSION_HUB');
 assert.equal(classifyRoute('/merak-extra'),undefined);
});
test('Coverage rejects missing, duplicate, unavailable and noindex rows',()=>{
 const urls=new Set(['/a']);
 const r={url:'/a',destinationKind:'standalone',editorialReviewStatus:'pending_review',httpBuildAvailable:true,noIndex:false,sitemapIncluded:true};
 assert.equal(checkCoverage([r],urls).pending,1);
 for(const items of [[],[r,r],[{...r,noIndex:true}],[{...r,httpBuildAvailable:false}]])assert.throws(()=>checkCoverage(items,urls));
 assert.throws(()=>checkCoverage([],new Set()));
});
