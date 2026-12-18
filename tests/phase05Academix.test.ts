import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../src/data/officialGuidelinesRegistry';
import { ACADEMIC_REFERENCES_DATA } from '../src/data/referencesData';
import {
  OFFICIAL_GUIDELINES_REGISTRY_EN,
  ACADEMIC_REFERENCES_DATA_EN
} from '../src/i18n/enOfficialRegistryAndRefs';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../src/i18n/enGuidelinesData';
import { RESEARCH_STUDIES_DATA } from '../src/data/researchHubData';
import { getAcademixAuditSummary } from '../src/utils/academixAudit';
import {
  getConstellationSnapshot,
  resolveConstellationNodeId
} from '../src/data/evidenceConstellationData';
import { buildEvidenceLensItems } from '../src/utils/evidenceLensAdapter';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { AcademicReferencesView } from '../src/components/AcademicReferencesView';

test('Phase 05B: Zero unclassified records and explicit legacy/verification separation across TR & EN', () => {
  const trAudit = getAcademixAuditSummary(false);
  const enAudit = getAcademixAuditSummary(true);

  assert.equal(trAudit.unclassifiedCount, 0, 'All TR Academix items must have explicit verification & publication statuses');
  assert.equal(enAudit.unclassifiedCount, 0, 'All EN Academix items must have explicit verification & publication statuses');
  assert.equal(OFFICIAL_GUIDELINES_REGISTRY.length, OFFICIAL_GUIDELINES_REGISTRY_EN.length);
  assert.equal(ACADEMIC_REFERENCES_DATA.length, ACADEMIC_REFERENCES_DATA_EN.length);

  // Explicit legacy archive/superseded tagging on old APA guidelines
  for (const legacyId of ['dep-apa-2010', 'bip-apa-2002', 'anx-apa-panic-2009', 'ocd-apa-2007']) {
    const trItem = OFFICIAL_GUIDELINES_REGISTRY.find((g) => g.id === legacyId);
    const enItem = OFFICIAL_GUIDELINES_REGISTRY_EN.find((g) => g.id === legacyId);
    assert.equal(trItem?.publicationStatus, 'historical_archive', `${legacyId} TR must be historical_archive`);
    assert.equal(enItem?.publicationStatus, 'historical_archive', `${legacyId} EN must be historical_archive`);
  }
  const ptsd2004Tr = OFFICIAL_GUIDELINES_REGISTRY.find((g) => g.id === 'ptsd-apa-2004');
  const ptsd2004En = OFFICIAL_GUIDELINES_REGISTRY_EN.find((g) => g.id === 'ptsd-apa-2004');
  assert.equal(ptsd2004Tr?.publicationStatus, 'superseded');
  assert.equal(ptsd2004En?.publicationStatus, 'superseded');

  // Honest pending review separation (zero inflated verification of full-text manuals or portals)
  assert.ok(trAudit.byAuditState.needs_editorial_review > 0);
  assert.ok(trAudit.byAuditState.source_listed_not_verified > 0);
  assert.ok(trAudit.byAuditState.outdated_or_superseded >= 5);
  assert.ok(trAudit.byAuditState.verified_primary_source > 0);
});

test('Phase 05C: 100% of clinical guidelines include decision certainty, strength & regional differences + Psychosexual registry coverage', () => {
  assert.equal(CLINICAL_GUIDELINES_DATA.length, 25);
  assert.equal(CLINICAL_GUIDELINES_DATA_EN.length, 25);

  for (const g of [...CLINICAL_GUIDELINES_DATA, ...CLINICAL_GUIDELINES_DATA_EN]) {
    assert.ok(g.evidenceCertainty && g.evidenceCertainty.trim().length > 5, `Missing evidenceCertainty on ${g.id}`);
    assert.ok(g.recommendationStrength && g.recommendationStrength.trim().length > 5, `Missing recommendationStrength on ${g.id}`);
    assert.ok(g.regionalDifferences && g.regionalDifferences.trim().length > 10, `Missing regionalDifferences on ${g.id}`);
    assert.ok(g.algorithmSteps.length > 0 && g.treatmentResistance.nextSteps.length > 0 && g.specialPopulations.length > 0);
  }

  // Verify condition #20 (Psychosexual disorders) guidelines are explicitly registered in Academix
  for (const id of ['eau-sexual-reproductive-2024', 'isswsh-hsdd-2021', 'acog-fsd-213-2019']) {
    assert.ok(OFFICIAL_GUIDELINES_REGISTRY.some((g) => g.id === id), `Missing TR official guideline ${id}`);
    assert.ok(OFFICIAL_GUIDELINES_REGISTRY_EN.some((g) => g.id === id), `Missing EN official guideline ${id}`);
  }
});

test('Phase 05D/05E: Every Research Hub study, Clinical Guideline & Official Guideline resolves directly in Evidence Constellation without fallback', () => {
  const snapshot = getConstellationSnapshot();

  for (const study of RESEARCH_STUDIES_DATA) {
    const resolved = resolveConstellationNodeId(`reference:${study.id}`);
    assert.equal(
      resolved,
      `reference:${study.id}`,
      `Research study ${study.id} must resolve to its own Constellation node instead of falling back`
    );
  }

  for (const cg of CLINICAL_GUIDELINES_DATA) {
    const resolved = resolveConstellationNodeId(`guideline:alg:${cg.id}`);
    assert.equal(resolved, `guideline:alg:${cg.id}`);
  }

  for (const og of OFFICIAL_GUIDELINES_REGISTRY) {
    const resolved = resolveConstellationNodeId(`guideline:${og.id}`);
    assert.equal(
      resolved,
      `guideline:${og.id}`,
      `Official guideline ${og.id} must resolve to its own Constellation node`
    );
  }

  // Zero dangling edges
  for (const edge of snapshot.edges) {
    assert.ok(snapshot.nodesById.has(edge.source), `Missing edge source ${edge.source}`);
    assert.ok(snapshot.nodesById.has(edge.target), `Missing edge target ${edge.target}`);
  }

  // Evidence Lens guideline node pointer resolves directly
  const lensItems = buildEvidenceLensItems({ guidelineIds: ['dep-nice-2022'], isEn: true });
  assert.equal(lensItems[0]?.constellationNodeId, 'guideline:dep-nice-2022');
});

test('Phase 05F: Source Versions & Audit view renders separated 6-state breakdown in TR and EN', () => {
  for (const lang of ['tr', 'en'] as const) {
    const isEn = lang === 'en';
    const html = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(AcademicReferencesView, { initialViewMode: 'source_versions' })
      )
    );
    assert.ok(html.includes(isEn ? 'Verified Primary Source' : 'Doğrulanmış Birincil Kaynak'));
    assert.ok(html.includes(isEn ? 'Needs Editorial Review' : 'Hekim / Editöryal İnceleme Bekliyor'));
    assert.ok(html.includes(isEn ? 'Unclassified: 0' : 'Sınıflandırılmamış: 0'));
  }
});
