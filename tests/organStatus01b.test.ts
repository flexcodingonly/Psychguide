import test from 'node:test';
import assert from 'node:assert/strict';
import {getMedicationOrganStatus, getOrganPrescribingProfile} from '../src/data/prescribingEvidenceAdapter';
test('Legacy reference titles are not sign-off and existing profiles are retained',()=>{
 assert.equal(getMedicationOrganStatus('lithium','renal'),'source_listed');
 assert.equal(getOrganPrescribingProfile('lithium','renal').hasVerifiedData,true);
 assert.equal(getMedicationOrganStatus('no-such-medication-01b','renal'),'info_unavailable');
});
