import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { extractVerifiedAcademicLinks } from '../src/utils/verifiedAcademicLinks';
import { buildEvidenceLensItems } from '../src/utils/evidenceLensAdapter';
import {
  CONSTELLATION_CATEGORY_META,
  getConstellationEgoNetwork,
  getConstellationSnapshot,
  resolveConstellationNodeId,
  searchConstellationNodes
} from '../src/data/evidenceConstellationData';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { EvidenceConstellationView } from '../src/components/EvidenceConstellationView';
import { EvidenceLensDrawer } from '../src/components/EvidenceLensDrawer';
import { AcademixAZIndex } from '../src/components/AcademixAZIndex';
import { EvidenceHubView } from '../src/components/EvidenceHubView';
import { ResearchHubView } from '../src/components/ResearchHubView';
import {
  NeuralCircuitDiagramSvg,
  NeurotransmitterPathwaySvg,
  ReceptorMechanismSvg,
  CognitiveDomainsSvg,
  ClinicalDecisionPathwaySvg,
  TreatmentAlgorithmDiagramSvg,
  EvidenceHierarchySvg,
  ResearchMethodologySvg
} from '../src/components/ScientificVisuals';
import { resolveRouteFromPath, getRoutePath } from '../src/utils/seoConfig';
import { CONVERSATIONAL_QUERY_MAPPINGS } from '../src/i18n/seoKeywordRegistry';

const ROOT = process.cwd();

test('verifiedAcademicLinks prevents CANMAT year-only MDD leakage and textbook family overlaps', () => {
  // 1. Year-only CANMAT string must NOT resolve to CANMAT MDD guideline
  const yearOnlyCanmat = extractVerifiedAcademicLinks(['CANMAT 2023 Clinical Update'], true);
  assert.equal(
    yearOnlyCanmat.some(
      (l) => l.refId === 'canmat_mdd' || l.guidelineId === 'canmat_mdd' || l.url.includes('canmat_mdd')
    ),
    false
  );
  assert.equal(yearOnlyCanmat[0]?.sourceKind, 'portal');

  // 2. Bipolar CANMAT must never attach MDD CANMAT link
  const bipolarCanmat = extractVerifiedAcademicLinks(['CANMAT/ISBD Bipolar Depression 2023'], true);
  assert.equal(bipolarCanmat.length, 1);
  assert.equal(bipolarCanmat[0].refId, 'canmat_isbd_bipolar');
  assert.equal(
    bipolarCanmat.some((l) => l.refId === 'canmat_mdd' || l.guidelineId === 'canmat_mdd'),
    false
  );

  // 3. Explicit MDD CANMAT resolves to canmat_mdd
  const mddCanmat = extractVerifiedAcademicLinks(['CANMAT 2023 Major Depressive Disorder Update'], true);
  assert.equal(
    mddCanmat.some((l) => l.refId === 'canmat_mdd' || l.guidelineId === 'canmat_mdd'),
    true
  );

  // 4. Specific textbooks do NOT double-emit generic siblings
  const stahlGuide = extractVerifiedAcademicLinks(["Stahl's Prescriber's Guide 8th Edition"], true);
  assert.equal(stahlGuide.length, 1);
  assert.equal(stahlGuide[0].refId, 'stahl_prescribers_guide');

  const kaplanSynopsis = extractVerifiedAcademicLinks(["Kaplan & Sadock's Synopsis of Psychiatry (12th ed.)"], true);
  assert.equal(kaplanSynopsis.length, 1);
  assert.equal(kaplanSynopsis[0].refId, 'kaplan_sadock_synopsis');

  const maudsleyDepresc = extractVerifiedAcademicLinks(['The Maudsley Deprescribing Guidelines (2024)'], true);
  assert.equal(maudsleyDepresc.length, 1);
  assert.equal(maudsleyDepresc[0].refId, 'maudsley_deprescribing_2024');

  const shorterOxford = extractVerifiedAcademicLinks(['Shorter Oxford Textbook of Psychiatry'], true);
  assert.equal(shorterOxford.length, 1);
  assert.equal(shorterOxford[0].refId, 'shorter_oxford_psychiatry');

  // 5. All extracted bibliographic links mark bibliographicOnly = true (never clinical verification)
  assert.ok(mddCanmat.every((l) => l.bibliographicOnly === true));
});

test('evidenceLensAdapter preserves verification honesty and never infers certainty from publication type', () => {
  const items = buildEvidenceLensItems({
    references: [
      'CANMAT 2023 Major Depressive Disorder Update',
      'EMERGENT-2 KarXT Phase 3 RCT (PMID: 38104575)',
      'Unindexed clinical note'
    ],
    isEn: true
  });

  assert.equal(items.length, 3);
  const guidelineItem = items[0];
  assert.equal(guidelineItem.publicationType, 'clinical_guideline');
  assert.equal(guidelineItem.evidenceClassification, undefined);
  assert.equal(guidelineItem.recommendationStrength, undefined);

  const unindexed = items[2];
  assert.equal(unindexed.verificationStatus, 'pending_verification');
  assert.equal(unindexed.evidenceClassification, undefined);

  const explicitItems = buildEvidenceLensItems({
    references: ['NICE NG222 Depression Guideline'],
    explicitEvidenceCertainty: 'High / Level 1',
    explicitRecommendationStrength: 'Strong recommendation',
    isEn: true
  });
  assert.equal(explicitItems[0].evidenceClassification, 'High / Level 1');
  assert.equal(explicitItems[0].recommendationStrength, 'Strong recommendation');
});

test('Evidence Constellation graph indexes 8 supported categories without orphan nodes or unbounded clutter', () => {
  const snapshot = getConstellationSnapshot();
  assert.ok(snapshot.allNodes.length >= 200);
  assert.ok(snapshot.edges.length >= 200);

  const presentGroups = new Set(snapshot.allNodes.map((n) => n.group));
  for (const cat of Object.keys(CONSTELLATION_CATEGORY_META)) {
    assert.ok(presentGroups.has(cat as keyof typeof CONSTELLATION_CATEGORY_META), `Missing group: ${cat}`);
  }

  // Every node in allNodes must have >= 1 verified edge and strictly unique edge IDs (distinct relation types between the same pair survive)
  for (const node of snapshot.allNodes) {
    const adj = snapshot.adjacency.get(node.id) || [];
    assert.ok(adj.length >= 1, `Orphan node: ${node.id}`);
    const edgeIds = adj.map((item) => item.edge.id);
    assert.equal(
      new Set(edgeIds).size,
      edgeIds.length,
      `Duplicate edge IDs on ${node.id}`
    );
  }

  // Default ego network stays compact (<= 16 visible neighbors) with unique edge IDs
  const mddDefault = getConstellationEgoNetwork('disorder:mdd');
  assert.equal(mddDefault.centerNode.id, 'disorder:mdd');
  assert.equal(mddDefault.notFound, false);
  assert.ok(mddDefault.visibleNeighbors.length >= 6 && mddDefault.visibleNeighbors.length <= 16);
  assert.equal(
    new Set(mddDefault.visibleNeighbors.map((n) => n.edge.id)).size,
    mddDefault.visibleNeighbors.length
  );

  const resolvedMed = resolveConstellationNodeId('lithium');
  assert.equal(resolvedMed, 'medication:lithium');

  const searchHits = searchConstellationNodes('sertraline', 'en', 'ALL', 10);
  assert.ok(searchHits.some((n) => n.id === 'medication:sertraline'));
});

test('EvidenceConstellationView, EvidenceLensDrawer, AcademixAZIndex, and EvidenceHubView render in TR and EN', () => {
  for (const lang of ['tr', 'en'] as const) {
    const isEn = lang === 'en';
    const constHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(EvidenceConstellationView, {
          initialNodeId: 'disorder:mdd',
          onNavigatePortal: () => {}
        })
      )
    );
    assert.ok(constHtml.includes(isEn ? 'Evidence Constellation' : 'Kanıt Ağı'));
    if (!isEn) {
      assert.equal(constHtml.toLowerCase().includes('takımyıldız'), false);
    }
    assert.ok(constHtml.includes('<svg'));

    const lensHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(EvidenceLensDrawer, {
          defaultOpen: true,
          references: ['CANMAT 2023 Major Depressive Disorder Update'],
          constellationNodeId: 'disorder:mdd',
          onOpenConstellation: () => {}
        })
      )
    );
    assert.ok(lensHtml.includes(isEn ? 'Evidence Lens' : 'Kanıt Merceği'));
    assert.ok(lensHtml.includes(isEn ? 'Verification Boundary' : 'Doğrulama Sınırı'));

    const azHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(AcademixAZIndex, {
          onNavigatePortal: () => {},
          onOpenConstellation: () => {}
        })
      )
    );
    assert.ok(azHtml.includes('A–Z'));

    const hubHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(EvidenceHubView, {
          onNavigatePortal: () => {},
          onOpenPrescribingMedication: () => {}
        })
      )
    );
    assert.ok(hubHtml.includes('01'));
    assert.ok(hubHtml.includes('02'));
    assert.ok(hubHtml.includes('03'));
    assert.ok(hubHtml.includes(isEn ? 'A–Z Academic Index' : 'A–Z Akademik Dizin'));
    assert.ok(hubHtml.includes(isEn ? 'Evidence Constellation' : 'Kanıt Ağı'));
  }
});

test('Evidence Constellation bilingual routes and SEO manifest entries are symmetric and strictly indexable', () => {
  assert.equal(getRoutePath('evidence_constellation', undefined, undefined, 'tr'), '/kanit-agi');
  assert.equal(getRoutePath('evidence_constellation', undefined, undefined, 'en'), '/en/evidence-constellation');

  const resolvedTr = resolveRouteFromPath('/kanit-agi');
  assert.equal(resolvedTr.portal, 'evidence_constellation');
  assert.equal(resolvedTr.lang, 'tr');
  assert.notEqual(resolvedTr.isNotFound, true);

  const resolvedEn = resolveRouteFromPath('/en/evidence-constellation');
  assert.equal(resolvedEn.portal, 'evidence_constellation');
  assert.equal(resolvedEn.lang, 'en');
  assert.notEqual(resolvedEn.isNotFound, true);

  // Unknown subpaths must 404 (never emit thin node-level SEO routes)
  const subTr = resolveRouteFromPath('/kanit-agi/disorder-mdd');
  assert.equal(subTr.isNotFound, true);

  // Every constellation node link must resolve to a valid non-404 route in TR and EN
  const snapshot = getConstellationSnapshot();
  for (const node of snapshot.allNodes) {
    for (const lang of ['tr', 'en'] as const) {
      const targetPath = getRoutePath(node.portal, node.section, node.targetId, lang);
      const resolved = resolveRouteFromPath(targetPath);
      assert.notEqual(
        resolved.isNotFound,
        true,
        `Constellation node ${node.id} produced 404 path ${targetPath} (${lang})`
      );
    }
  }

  const seoRoutesPath = path.resolve(ROOT, 'public/seo-routes.json');
  const payload = JSON.parse(fs.readFileSync(seoRoutesPath, 'utf-8')) as {
    routes: Record<string, { noIndex: boolean; lang: string }>;
  };
  assert.equal(payload.routes['/kanit-agi']?.noIndex, false);
  assert.equal(payload.routes['/en/evidence-constellation']?.noIndex, false);
});

test('Merak mobile layout uses full-bleed #120B18 shell and all conversational SEO mappings resolve without 404', () => {
  const appSource = fs.readFileSync(path.resolve(ROOT, 'src/App.tsx'), 'utf-8');
  assert.ok(appSource.includes("bg-[#120B18] text-[#F6F1EB]"));
  assert.ok(appSource.includes("'pb-0 bg-[#120B18]'"));
  assert.ok(appSource.includes("userMode === 'evidence_constellation' || userMode === 'merak') ? 'mt-0'"));

  for (const conv of CONVERSATIONAL_QUERY_MAPPINGS) {
    assert.notEqual(resolveRouteFromPath(conv.canonicalTr).isNotFound, true, `404 in ${conv.id} TR`);
    assert.notEqual(resolveRouteFromPath(conv.canonicalEn).isNotFound, true, `404 in ${conv.id} EN`);
  }
});

test('Visual Intelligence SVGs and ResearchHubView Evidence Lens render bilingually in TR and EN', () => {
  const visuals = [
    NeuralCircuitDiagramSvg,
    NeurotransmitterPathwaySvg,
    ReceptorMechanismSvg,
    CognitiveDomainsSvg,
    ClinicalDecisionPathwaySvg,
    TreatmentAlgorithmDiagramSvg,
    EvidenceHierarchySvg,
    ResearchMethodologySvg
  ];

  for (const lang of ['tr', 'en'] as const) {
    const isEn = lang === 'en';
    for (const VisualComp of visuals) {
      const html = ReactDOMServer.renderToStaticMarkup(
        React.createElement(
          LanguageProvider,
          { lang, setLanguage: () => {} },
          React.createElement(VisualComp, { compact: true })
        )
      );
      assert.ok(html.includes('<svg'));
      assert.ok(html.includes('role="img"'));
      assert.ok(html.includes('<figcaption'));
    }

    const researchHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(ResearchHubView, {
          embedded: true,
          onNavigatePortal: () => {},
          onOpenConstellation: () => {}
        })
      )
    );
    assert.ok(researchHtml.includes(isEn ? 'Evidence Lens' : 'Kanıt Merceği'));
  }
});
