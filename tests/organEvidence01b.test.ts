import test from 'node:test';
import assert from 'node:assert/strict';
import {candidateEvidence} from '../src/data/organCandidates01b.ts';
test('All supplied profiles have bilateral copy, US labels and no inferred approvals',()=>{
  const ids = new Set<string>();
  for(const p of candidateEvidence.profiles){
    const key=p.medicationId+'.'+p.organ;
    assert.equal(p.profileId,key);
    assert.ok(!ids.has(key));ids.add(key);
    assert.equal(p.autoDosing,false);
    assert.equal(p.editorialReviewStatus,'pending_physician_review');
    assert.equal(p.verificationStatus,'listed');
    assert.ok(p.section && p.formulation);
    const label=candidateEvidence.sources[p.sourceId];
    assert.ok(['dailymed.nlm.nih.gov','www.dailymed.nlm.nih.gov'].includes(new URL(label.url).hostname));
    assert.ok(Object.values(p.fields).every(x=>x.tr && x.en));
  }
  assert.equal(ids.size,54);
});
