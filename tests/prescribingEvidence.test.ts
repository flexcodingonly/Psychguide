import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { EvidenceHubView } from '../src/components/EvidenceHubView';
import { PrescribingAssistantView } from '../src/components/PrescribingAssistantView';
import { ExperimentalLabView } from '../src/components/ExperimentalLabView';
import { ClinicalTablesView } from '../src/components/ClinicalTablesView';
import {
  EVIDENCE_SUMMARY_CARDS,
  NOT_VERIFIED_CELL_LABEL,
  UNVERIFIED_ORGAN_NOTICE,
  VERIFIED_REGULATORY_UPDATES,
  getMedicationAtcCode,
  getMedicationOrganStatus,
  getOrganCoverageCounts,
  getOrganPrescribingProfile,
  getOrganSourceMetadata,
  matchesSafetyFilter,
  searchPrescribingMedications
} from '../src/data/prescribingEvidenceAdapter';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { CLOZAPINE_ANC_PROTOCOL } from '../src/data/clinicalTablesData';
import { CLOZAPINE_ANC_PROTOCOL_EN } from '../src/i18n/enProtocolsPart1';
import { CLINICAL_GUIDELINES_DATA } from '../src/data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../src/i18n/enGuidelinesData';
import { calculateCockcroftGaultCrCl } from '../src/utils/crclCalculator';
import { calculateQtcMetrics } from '../src/utils/qtcCalculator';
import {
  DEFAULT_PRIMARY_DOMAIN,
  SECONDARY_MAIN_DOMAIN,
  resolveConfiguredPrimaryDomain
} from '../src/utils/domainConfig';
import { isApprovedSearchIndexEntry } from '../src/utils/searchFilter';
import {
  hasFilterOrWorkspaceQuery,
  parseEvidenceHubQuery,
  parsePrescribingQuery,
  serializeEvidenceHubQuery,
  serializePrescribingQuery
} from '../src/utils/workspaceQuery';
import { getRobotsDirectiveForRoute } from '../src/utils/navigation';
import { getSeoMetadataForRoute } from '../src/utils/seoConfig';

const ROOT = process.cwd();

test('Prescribing filter evaluation is strictly organ-scoped without cross-organ bleed', () => {
  // Lithium has renal doseAdjustment=true & contraindicatedOrRestricted=true,
  // whereas lithium hepatic has doseAdjustment=false & contraindicatedOrRestricted=false
  assert.equal(matchesSafetyFilter('lithium', 'dose_adjustment', 'renal'), true);
  assert.equal(matchesSafetyFilter('lithium', 'contraindicated_restricted', 'renal'), true);
  assert.equal(matchesSafetyFilter('lithium', 'dose_adjustment', 'hepatic'), false);
  assert.equal(matchesSafetyFilter('lithium', 'contraindicated_restricted', 'hepatic'), false);
  assert.equal(matchesSafetyFilter('lithium', 'enhanced_monitoring', 'hepatic'), true);

  // Valproate hepatic is contraindicated/restricted, while valproate renal is enhancedMonitoring only
  assert.equal(matchesSafetyFilter('valproate', 'contraindicated_restricted', 'hepatic'), true);
  assert.equal(matchesSafetyFilter('valproate', 'contraindicated_restricted', 'renal'), false);
  assert.equal(matchesSafetyFilter('valproate', 'organ_data_available', 'cardiac'), false);

  const hepaticContraindicated = searchPrescribingMedications('', 'contraindicated_restricted', 'hepatic');
  assert.ok(hepaticContraindicated.some((m) => m.id === 'valproate'));
  assert.ok(!hepaticContraindicated.some((m) => m.id === 'lithium'));
});

test('Priority medications (33/33), cariprazine, methylphenidate, and coverage counts match verified inventory', () => {
  const counts = getOrganCoverageCounts();
  assert.equal(counts.totalLibrary, MEDICATIONS_DATA.length);
  assert.equal(counts.anyOrganCount, 61);
  assert.equal(counts.renalCount, 27);
  assert.equal(counts.hepaticCount, 43);
  assert.equal(counts.cardiacCount, 39);

  // Cariprazine (renal + hepatic) & Methylphenidate (hepatic + cardiac)
  assert.equal(getOrganPrescribingProfile('cariprazine', 'renal').hasVerifiedData, true);
  assert.equal(getOrganPrescribingProfile('cariprazine', 'hepatic').hasVerifiedData, true);
  assert.equal(getOrganPrescribingProfile('methylphenidate', 'hepatic').hasVerifiedData, true);
  assert.equal(getOrganPrescribingProfile('methylphenidate', 'cardiac').hasVerifiedData, true);

  const priority33 = [
    'lithium',
    'valproate',
    'carbamazepine',
    'lamotrigine',
    'clozapine',
    'olanzapine',
    'risperidone',
    'paliperidone',
    'quetiapine',
    'aripiprazole',
    'haloperidol',
    'amisulpride',
    'ziprasidone',
    'chlorpromazine',
    'sertraline',
    'citalopram',
    'escitalopram',
    'fluoxetine',
    'paroxetine',
    'fluvoxamine',
    'venlafaxine',
    'duloxetine',
    'mirtazapine',
    'bupropion',
    'trazodone',
    'amitriptyline',
    'clomipramine',
    'vortioxetine',
    'cariprazine',
    'methylphenidate',
    'atomoxetine',
    'gabapentin',
    'pregabalin'
  ];

  for (const id of priority33) {
    const hasAny =
      getOrganPrescribingProfile(id, 'renal').hasVerifiedData ||
      getOrganPrescribingProfile(id, 'hepatic').hasVerifiedData ||
      getOrganPrescribingProfile(id, 'cardiac').hasVerifiedData;
    assert.equal(hasAny, true, `Expected priority medication ${id} to have at least one verified organ profile`);
  }

  // Missing organ data never infers dosing, never fabricates ATC codes, and returns pending/unavailable status
  const unverifiedMed = MEDICATIONS_DATA.find((m) => !getOrganPrescribingProfile(m.id, 'cardiac').hasVerifiedData);
  assert.ok(unverifiedMed);
  const profile = getOrganPrescribingProfile(unverifiedMed.id, 'cardiac');
  assert.equal(profile.hasVerifiedData, false);
  assert.equal(getOrganSourceMetadata(unverifiedMed.id, 'cardiac').length, 0);
  const status = getMedicationOrganStatus(unverifiedMed.id, 'cardiac');
  assert.ok(status === 'clinical_review_pending' || status === 'info_unavailable');
  assert.equal(getMedicationAtcCode('lithium'), undefined);
});

test('Workspace URL query parsing/serialization validates IDs, blocks patient data, and enforces noindex on parameterized states', () => {
  const parsedValid = parsePrescribingQuery(
    '?drug=lithium&organ=cardiac&compare=lithium,valproate,clozapine,quetiapine&filter=enhanced_monitoring'
  );
  assert.equal(parsedValid.drug, 'lithium');
  assert.equal(parsedValid.organ, 'cardiac');
  assert.deepEqual(parsedValid.compare, ['lithium', 'valproate', 'clozapine']);
  assert.equal(parsedValid.compareMode, true);
  assert.equal(parsedValid.filter, 'enhanced_monitoring');

  // Invalid inputs fail gracefully without throwing or leaking unknown tokens
  const parsedInvalid = parsePrescribingQuery(
    '?drug=not_a_drug&organ=brain&compare=bad_id&filter=hacked&age=70&creatinine=1.8&qtc=510'
  );
  assert.equal(parsedInvalid.drug, undefined);
  assert.equal(parsedInvalid.organ, undefined);
  assert.deepEqual(parsedInvalid.compare, []);
  assert.equal(parsedInvalid.compareMode, false);
  assert.equal(parsedInvalid.filter, 'all');

  const serialized = serializePrescribingQuery({
    drug: 'lithium',
    organ: 'renal',
    filter: 'dose_adjustment',
    compare: ['lithium', 'valproate', 'invalid_med'],
    compareMode: true
  });
  assert.equal(serialized, '?drug=lithium&organ=renal&filter=dose_adjustment&compare=lithium%2Cvalproate');
  assert.equal(serialized.includes('creatinine'), false);
  assert.equal(serialized.includes('age'), false);

  const evParsed = parseEvidenceHubQuery('?module=regulatory&id=reg-clozapine-2025');
  assert.equal(evParsed.module, 'regulatory_updates');
  assert.equal(evParsed.id, 'reg-clozapine-2025');
  assert.equal(parseEvidenceHubQuery('?module=unknown&id=nonexistent').module, undefined);
  assert.equal(parseEvidenceHubQuery('?module=regulatory&id=nonexistent').id, undefined);
  assert.equal(
    serializeEvidenceHubQuery({ module: 'regulatory_updates', id: 'reg-clozapine-2025' }),
    '?module=regulatory_updates&id=reg-clozapine-2025'
  );

  // SEO clean canonicals + noindex on workspace queries
  const prescBaseRoute = { portal: 'prescribing_assistant' as const, lang: 'en' as const };
  const prescSeo = getSeoMetadataForRoute(prescBaseRoute);
  assert.equal(prescSeo.canonicalUrl, 'https://trpsikiyatri.com/en/prescribing-assistant');
  assert.equal(hasFilterOrWorkspaceQuery('prescribing_assistant', '?drug=lithium&organ=renal'), true);
  assert.equal(
    getRobotsDirectiveForRoute(prescBaseRoute, '?drug=lithium&organ=renal'),
    'noindex, follow'
  );
  assert.ok(getRobotsDirectiveForRoute(prescBaseRoute, '').startsWith('index, follow'));
  assert.ok(getRobotsDirectiveForRoute(prescBaseRoute, '?drug=invalid_id').startsWith('index, follow'));
});

test('Clozapine ANC protocol & Anti-amyloid guideline corrections preserve jurisdiction distinctions in TR and EN', () => {
  // Clozapine jurisdiction separation
  assert.equal(CLOZAPINE_ANC_PROTOCOL.jurisdictionSchedules.length, 3);
  assert.equal(CLOZAPINE_ANC_PROTOCOL_EN.jurisdictionSchedules.length, 3);
  assert.ok(CLOZAPINE_ANC_PROTOCOL.summary.includes('13 Haziran 2025'));
  assert.ok(CLOZAPINE_ANC_PROTOCOL.summary.includes('Eylül 2025'));
  assert.ok(CLOZAPINE_ANC_PROTOCOL.frequency.includes('2.6'));
  assert.ok(CLOZAPINE_ANC_PROTOCOL_EN.summary.includes('June 13, 2025'));
  assert.ok(CLOZAPINE_ANC_PROTOCOL_EN.summary.includes('Sept 2025'));
  assert.ok(CLOZAPINE_ANC_PROTOCOL_EN.frequency.includes('Sec. 2.6'));

  // Anti-amyloid: removed generic "%25–35" slowdown claim and separated US FDA vs EMA/MHRA APOE4 eligibility
  const trDementia = CLINICAL_GUIDELINES_DATA.find((g) => g.id === 'dementia-bpsd-guideline');
  const enDementia = CLINICAL_GUIDELINES_DATA_EN.find((g) => g.id === 'dementia-bpsd-guideline');
  assert.ok(trDementia && enDementia);
  const trBlob = JSON.stringify(trDementia);
  const enBlob = JSON.stringify(enDementia);
  assert.equal(trBlob.includes('%25–35') || trBlob.includes('%25-35'), false);
  assert.equal(enBlob.includes('25–35%') || enBlob.includes('25-35%'), false);
  assert.ok(trBlob.includes('APOE4') && trBlob.includes('EMA') && trBlob.includes('MHRA'));
  assert.ok(enBlob.includes('APOE4') && enBlob.includes('EMA') && enBlob.includes('MHRA'));
});

test('Shared Cockcroft-Gault CrCl & QTc calculators enforce clinical bounds and accurate outputs', () => {
  const crclValid = calculateCockcroftGaultCrCl({
    ageRaw: '60',
    weightRaw: '72',
    creatinineRaw: '1.0',
    sex: 'male',
    isEn: true
  });
  // ((140 - 60) * 72) / (72 * 1.0) = 80 mL/min
  assert.equal(crclValid.valid, true);
  assert.equal(crclValid.crclMlMin, 80);
  assert.equal(crclValid.unitLabel, 'mL/min');
  assert.equal(crclValid.category, 'mild');
  assert.ok(crclValid.limitationsNote.includes('NOT interchangeable'));

  const crclInvalidAge = calculateCockcroftGaultCrCl({
    ageRaw: '12',
    weightRaw: '70',
    creatinineRaw: '1.0',
    sex: 'female',
    isEn: false
  });
  assert.equal(crclInvalidAge.valid, false);
  assert.equal(crclInvalidAge.errorCode, 'invalid_age');

  const qtcValid = calculateQtcMetrics(420, 75, 'male', 390, {}, { baselineMethod: 'fridericia' });
  assert.equal(qtcValid.valid, true);
  assert.equal(qtcValid.fridericia, 452); // 420 / cbrt(0.8) = 452.4 -> 452
  assert.equal(qtcValid.bazett, 470);
  assert.equal(qtcValid.deltaQtc, 62);
  assert.equal(qtcValid.isDeltaDanger, true);
});

test('Production canonical resolves unconditionally to https://trpsikiyatri.com while keeping psikiyatri.io secondary', () => {
  const prevEnv = process.env.NODE_ENV;
  const prevSiteUrl = process.env.SITE_URL;
  try {
    process.env.NODE_ENV = 'production';
    process.env.SITE_URL = 'https://psikiyatri.io';
    assert.equal(resolveConfiguredPrimaryDomain('https://psikiyatri.io'), DEFAULT_PRIMARY_DOMAIN);
    assert.equal(SECONDARY_MAIN_DOMAIN, 'https://psikiyatri.io');
  } finally {
    process.env.NODE_ENV = prevEnv;
    if (prevSiteUrl === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = prevSiteUrl;
  }
});

test('isApprovedSearchIndexEntry strictly requires explicit approved === true', () => {
  assert.equal(isApprovedSearchIndexEntry({ title: 'OK', approved: true }), true);
  assert.equal(isApprovedSearchIndexEntry({ title: 'Missing approved flag' }), false);
  assert.equal(isApprovedSearchIndexEntry({ title: 'Explicit false', approved: false }), false);
  assert.equal(isApprovedSearchIndexEntry({ title: 'Draft', approved: true, reviewStatus: 'draft' }), false);
  assert.equal(isApprovedSearchIndexEntry({ title: 'Ref only', approved: true, reviewStatus: 'reference_only' }), false);
});

test('EvidenceHubView, PrescribingAssistantView, and ExperimentalLabView render cleanly in TR/EN with strict palette, anatomical cards, compare, and zero green badges', () => {
  const noop = () => {};
  const greenPattern = /emerald-|bg-green-|text-green-|border-green-|#10b981|#16a34a|#1f5737/i;

  // Verify anatomical image assets exist on disk
  for (const img of ['renal.webp', 'hepatic.webp', 'cardiac.webp']) {
    const abs = path.resolve(ROOT, 'public/images/prescribing', img);
    assert.ok(fs.existsSync(abs) && fs.statSync(abs).size > 1000, `Missing anatomical asset: ${abs}`);
  }

  // Chronological descending regulatory updates (2026 -> 2011)
  for (let i = 1; i < VERIFIED_REGULATORY_UPDATES.length; i++) {
    assert.ok(
      VERIFIED_REGULATORY_UPDATES[i - 1].sortDateIso >= VERIFIED_REGULATORY_UPDATES[i].sortDateIso,
      `Regulatory updates not sorted descending at index ${i}`
    );
  }
  assert.ok(EVIDENCE_SUMMARY_CARDS.length >= 6);

  for (const lang of ['tr', 'en'] as const) {
    // 1. Academix Hub
    const acadHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(ExperimentalLabView, {
          onNavigatePortal: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.ok(acadHtml.includes('Academix Hub'));
    assert.ok(acadHtml.includes('Evidence Hub'));
    assert.ok(acadHtml.includes(lang === 'en' ? 'Visual Atlas' : 'Görsel Atlas'));
    assert.ok(acadHtml.includes('Experimental Lab'));
    assert.equal(greenPattern.test(acadHtml), false);

    // 2. Evidence Hub across all 6 modules (no ivory #F7F8F6 wrapper, no synthetic confidence %)
    const modules = [
      'guidelines',
      'guideline_compare',
      'research_library',
      'regulatory_updates',
      'evidence_summaries',
      'reference_library'
    ] as const;
    for (const mod of modules) {
      const evHtml = renderToStaticMarkup(
        React.createElement(
          LanguageProvider,
          { lang, setLanguage: noop, children: null },
          React.createElement(EvidenceHubView, {
            initialModule: mod,
            onNavigatePortal: noop,
            onOpenPrescribingMedication: noop
          })
        )
      );
      assert.ok(evHtml.includes('Evidence Hub'));
      if (mod === 'regulatory_updates' || mod === 'evidence_summaries') {
        assert.equal(evHtml.includes('#F7F8F6'), false, `Unexpected #F7F8F6 light surface in EvidenceHub/${mod}`);
        assert.equal(greenPattern.test(evHtml), false);
      } else {
        assert.ok(
          evHtml.includes('academix-dark-scope'),
          `Expected .academix-dark-scope wrapper around embedded module ${mod}`
        );
        assert.equal(/emerald-|bg-green-|text-green-|border-green-|#10b981|#16a34a/i.test(evHtml), false);
      }
    }

    // 3. Prescribing Assistant default + compare mode + anatomical cards + zero green
    const prescCompareHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(PrescribingAssistantView, {
          initialMedicationId: 'lithium',
          initialOrgan: 'renal',
          initialCompareIds: ['lithium', 'valproate', 'haloperidol'],
          initialCompareMode: true,
          onNavigatePortal: noop,
          onOpenClinicalTool: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.ok(prescCompareHtml.includes('/images/prescribing/renal.webp'));
    assert.ok(prescCompareHtml.includes('/images/prescribing/hepatic.webp'));
    assert.ok(prescCompareHtml.includes('/images/prescribing/cardiac.webp'));
    assert.ok(prescCompareHtml.includes(NOT_VERIFIED_CELL_LABEL[lang]));
    assert.equal(greenPattern.test(prescCompareHtml), false);

    // 4. Unverified medication organ notice
    const unverifiedMed = MEDICATIONS_DATA.find((m) => !getOrganPrescribingProfile(m.id, 'renal').hasVerifiedData);
    assert.ok(unverifiedMed);
    const unverifiedHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(PrescribingAssistantView, {
          initialMedicationId: unverifiedMed.id,
          initialOrgan: 'renal',
          onNavigatePortal: noop,
          onOpenClinicalTool: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.ok(unverifiedHtml.includes(UNVERIFIED_ORGAN_NOTICE[lang]));
    assert.equal(greenPattern.test(unverifiedHtml), false);
  }
});

test('Prescribing Assistant is nested inside Clinical Tools and absent from initial HomePortalView and ClinicalHubView hero CTA', () => {
  const noop = () => {};

  const homeSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/HomePortalView.tsx'), 'utf8');
  assert.equal(homeSrc.includes('Reçeteleme Asistanı'), false);
  assert.equal(homeSrc.includes('Prescribing Assistant'), false);
  assert.equal(homeSrc.includes('prescribing_assistant'), false);

  const hubSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/ClinicalHubView.tsx'), 'utf8');
  assert.equal(hubSrc.includes("onNavigatePortal('prescribing_assistant')"), false);
  const goToToolsIdx = hubSrc.indexOf("onNavigatePortal('professional', 'tables')");
  const prescToolIdx = hubSrc.indexOf("openTool('prescribing')");
  assert.ok(
    goToToolsIdx > 0 && prescToolIdx > goToToolsIdx,
    'Prescribing Assistant must appear inside Featured Clinical Tools after hero CTA'
  );

  const navSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/TopNavHeader.tsx'), 'utf8');
  const toolsNavIdx = navSrc.indexOf('1. Klinik Araçlar');
  const prescNavIdx = navSrc.indexOf('1b. Reçeteleme Asistanı');
  assert.ok(
    toolsNavIdx > 0 && prescNavIdx > toolsNavIdx,
    'TopNavHeader must list 1. Klinik Araçlar before 1b. Reçeteleme Asistanı'
  );

  for (const lang of ['tr', 'en'] as const) {
    const tablesHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(ClinicalTablesView, {
          onNavigatePortal: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.ok(tablesHtml.includes(lang === 'en' ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'));

    const embeddedHtml = renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop, children: null },
        React.createElement(PrescribingAssistantView, {
          embedded: true,
          initialMedicationId: 'lithium',
          onNavigatePortal: noop,
          onOpenClinicalTool: noop,
          onOpenEvidenceHub: noop
        })
      )
    );
    assert.equal(embeddedHtml.includes('Ana Sayfa</a>') || embeddedHtml.includes('<span>Ana Sayfa</span>'), false);
    assert.ok(embeddedHtml.includes('#F2F3F5'));
    assert.ok(embeddedHtml.includes('#17283C'));
    assert.ok(embeddedHtml.includes('#263344'));

    assert.ok(embeddedHtml.includes('Renal'));
    assert.ok(embeddedHtml.includes('Hepatic'));
    assert.ok(embeddedHtml.includes('Cardiac'));

    // Verify mandatory medication-first hierarchy order (h2 when embedded under section h1):
    // Label -> <h2> Medication Name -> Search input -> Organ tablist -> Organ clinical info -> Calculator -> Clinical References -> Footer counters
    const labelIdx = embeddedHtml.indexOf('TRPSYCH LABS');
    const medH1Idx = embeddedHtml.indexOf('<h2');
    const searchIdx = embeddedHtml.indexOf('role="combobox"');
    const tablistIdx = embeddedHtml.indexOf('role="tablist"');
    const clinicalIdx = embeddedHtml.indexOf(lang === 'en' ? 'Dose &amp; Restrictions' : 'Doz ve Kısıtlamalar');
    const calcIdx = embeddedHtml.indexOf(lang === 'en' ? 'CrCl Calculator' : 'CrCl Hesaplayıcı');
    const refsIdx = embeddedHtml.indexOf(lang === 'en' ? 'Clinical References &amp; Evidence' : 'Klinik Kaynaklar ve Kanıtlar');
    const footerIdx = embeddedHtml.indexOf('<footer');
    assert.ok(
      labelIdx >= 0 &&
        medH1Idx > labelIdx &&
        searchIdx > medH1Idx &&
        tablistIdx > searchIdx &&
        clinicalIdx > tablistIdx &&
        calcIdx > clinicalIdx &&
        refsIdx > calcIdx &&
        footerIdx > refsIdx,
      `Unexpected PrescribingAssistantView section ordering (${lang})`
    );
  }
});

