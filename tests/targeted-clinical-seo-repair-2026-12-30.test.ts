import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createApp } from '../server';

import { LanguageProvider } from '../src/i18n/LanguageContext';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { SEXUAL_HEALTH_TOPICS } from '../src/data/sexualHealthData';
import { EN_SYMPTOM_SPECIFIC_ENTRIES } from '../src/i18n/enSymptomsCatalog';
import { getLocalizedSymptom } from '../src/i18n/enSymptomsData';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { SCALES_DATA } from '../src/data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../src/data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../src/data/specialAreasData';
import { renderStaticRouteHtml } from '../scripts/seoHtmlRenderer.mjs';
import { summarizeAccessLogs } from '../scripts/summarize-http-429-logs';

import { ContactView } from '../src/components/ContactView';
import { PatientGuideView } from '../src/components/PatientGuideView';
import { MedicationsView } from '../src/components/MedicationsView';
import { DisordersView } from '../src/components/DisordersView';
import { ScalesView } from '../src/components/ScalesView';
import { EmergencyPsychiatryView } from '../src/components/EmergencyPsychiatryView';
import { SpecialAreasView } from '../src/components/SpecialAreasView';
import { SexualHealthView } from '../src/components/SexualHealthView';

const ROOT = process.cwd();

function extractHeadings(html: string): number[] {
  const levels: number[] = [];
  const re = /<h([1-6])\b/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    levels.push(Number.parseInt(match[1], 10));
  }
  return levels;
}

function assertValidHeadingStructure(html: string, label: string, expectedH1Count = 1) {
  const levels = extractHeadings(html);
  const h1Count = levels.filter((l) => l === 1).length;
  assert.equal(h1Count, expectedH1Count, `${label}: expected ${expectedH1Count} <h1>, got ${h1Count} (headings: ${levels.join(',')})`);
  if (expectedH1Count === 1) {
    assert.equal(levels[0], 1, `${label}: first heading must be <h1> (headings: ${levels.join(',')})`);
    const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const h1Text = (h1Match?.[1] || '').replace(/<[^>]+>/g, '').trim();
    assert.ok(h1Text.length > 0, `${label}: <h1> text must not be empty`);
  }
  for (let i = 1; i < levels.length; i += 1) {
    assert.ok(
      levels[i] <= levels[i - 1] + 1,
      `${label}: heading level skip h${levels[i - 1]} -> h${levels[i]} (headings: ${levels.join(',')})`
    );
  }
  const mainCount = (html.match(/<main\b/gi) || []).length;
  assert.ok(mainCount <= 1, `${label}: expected at most 1 <main>, got ${mainCount}`);
}

test('P0.1a: 7 treatments TR and EN have distinct modality content and zero boilerplate', () => {
  const slugs = ['bdt-nedir', 'emdr-nedir', 'erp-terapisi', 'dbt-nedir', 'sema-terapi', 'ekt-nedir', 'tms-nedir'];
  const trShortAnswers = new Set<string>();
  const enShortAnswers = new Set<string>();

  for (const slug of slugs) {
    const trEntry = COMMON_SYMPTOMS_DATA.find((e) => e.slug === slug);
    assert.ok(trEntry, `Missing TR entry for ${slug}`);
    assert.ok(trEntry.shortAnswer.length > 100, `Short TR shortAnswer for ${slug}`);
    assert.ok(trEntry.comparisonWithSimilar.length > 40, `Short TR comparisonWithSimilar for ${slug}`);
    trShortAnswers.add(trEntry.shortAnswer);

    const specificEn = EN_SYMPTOM_SPECIFIC_ENTRIES[slug];
    assert.ok(specificEn, `Missing EN_SYMPTOM_SPECIFIC_ENTRIES for ${slug}`);
    assert.ok(specificEn.shortAnswer.length > 100, `Short EN shortAnswer for ${slug}`);
    assert.ok(
      !specificEn.shortAnswer.includes('Defined clinical mechanism'),
      `Boilerplate survived in ${slug} EN shortAnswer`
    );
    enShortAnswers.add(specificEn.shortAnswer);

    const localizedEn = getLocalizedSymptom(trEntry, 'en');
    assert.ok(!localizedEn.shortAnswer.includes('Defined clinical mechanism'));
    assert.ok(!localizedEn.comparisonWithSimilar.includes('Defined clinical mechanism'));
  }

  assert.equal(trShortAnswers.size, 7, 'All 7 TR treatments must have distinct shortAnswer text');
  assert.equal(enShortAnswers.size, 7, 'All 7 EN treatments must have distinct shortAnswer text');

  const enSymptomsDataSrc = fs.readFileSync(path.join(ROOT, 'src/i18n/enSymptomsData.ts'), 'utf8');
  assert.ok(
    !enSymptomsDataSrc.includes('Defined clinical mechanism—cognitive restructuring'),
    'Old shared psychotherapy boilerplate must be removed from enSymptomsData.ts'
  );
});

test('P0.1b: Antipsychotics split into 4 pharmacologically accurate subclasses with zero 2./3. Kusak', () => {
  const byId = new Map(MEDICATIONS_DATA.map((m) => [m.id, m]));

  assert.equal(byId.get('paliperidone')?.drugClass, 'Atipik Antipsikotik (2. Kuşak)');
  assert.equal(byId.get('risperidone')?.drugClass, 'Atipik Antipsikotik (2. Kuşak)');
  assert.equal(byId.get('aripiprazole')?.drugClass, 'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)');
  assert.equal(byId.get('cariprazine')?.drugClass, 'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)');
  assert.equal(byId.get('brexpiprazole')?.drugClass, 'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)');
  assert.equal(byId.get('xanomeline_trospium')?.drugClass, 'Atipik Antipsikotik (Muskarinik M1/M4 Agonisti)');
  assert.equal(byId.get('pimavanserin')?.drugClass, 'Atipik Antipsikotik (Selektif 5-HT2A Ters Agonisti)');

  const legacyMatches = MEDICATIONS_DATA.filter((m) => m.drugClass.includes('2./3.'));
  assert.equal(legacyMatches.length, 0, `Unexpected legacy 2./3. Kuşak medications: ${legacyMatches.map((m) => m.id).join(',')}`);
});

test('P1.3a: 11 expanded sexual health pairs keep pending_review status and sync to seo-routes.json', () => {
  const expectedIds = [
    'sexual-arousal',
    'neurobiology-of-sexual-response',
    'anorgasmia',
    'dyspareunia-and-vulvodynia',
    'depression-and-sexuality',
    'bipolar-disorder-and-sexuality',
    'schizophrenia-and-sexual-health',
    'ptsd-dissociation-and-intimacy',
    'ssri-snri-sexual-side-effects',
    'sexual-desire-discrepancy',
    'menopause-and-sexual-health'
  ];

  const seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/seo-routes.json'), 'utf8'));

  for (const id of expectedIds) {
    const topic = SEXUAL_HEALTH_TOPICS.find((t) => t.id === id);
    assert.ok(topic, `Missing sexual health topic ${id}`);
    assert.equal(topic.clinicalReviewStatus, 'pending_review', `${id} must stay pending_review`);
    assert.ok(topic.sectionsTr && topic.sectionsTr.length > 0, `${id} missing sectionsTr`);
    assert.ok(topic.sectionsEn && topic.sectionsEn.length > 0, `${id} missing sectionsEn`);

    const trRoute = seoRoutes.routes[`/cinsellik-ve-psikoloji/${topic.trSlug}`];
    const enRoute = seoRoutes.routes[`/en/sexuality-and-psychology/${topic.enSlug}`];
    assert.ok(trRoute, `Missing seo-routes entry for /cinsellik-ve-psikoloji/${topic.trSlug}`);
    assert.ok(enRoute, `Missing seo-routes entry for /en/sexuality-and-psychology/${topic.enSlug}`);
    assert.ok(trRoute.sections.length >= 2, `${id} TR route missing expanded sections`);
    assert.ok(enRoute.sections.length >= 2, `${id} EN route missing expanded sections`);
  }
});

test('P0.2: Static SSR routes and React views keep single H1, valid heading hierarchy, and zero nested <main> on hubs and article details', () => {
  const templateHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/seo-routes.json'), 'utf8'));
  const ssrSamples = [
    '/',
    '/en',
    '/bireysel',
    '/en/everyone',
    '/bireysel/hastaliklar',
    '/en/everyone/conditions',
    '/bireysel/belirtiler',
    '/en/everyone/symptoms',
    '/bireysel/terapiler',
    '/en/everyone/therapies',
    '/bireysel/ilaclar-sss',
    '/en/everyone/medications-faq',
    '/bireysel/yaklasimlar-ve-bilgiler',
    '/en/everyone/facts-myths',
    '/bireysel/hastalik/depresyon',
    '/en/everyone/condition/depression',
    '/cinsellik-ve-psikoloji',
    '/en/sexuality-and-psychology',
    '/cinsellik-ve-psikoloji/cinsel-uyarilma',
    '/en/sexuality-and-psychology/sexual-arousal',
    '/klinik/tanilar/mdd',
    '/en/clinical/medications/paliperidone',
    '/bireysel/belirtiler/ekt-nedir',
    '/en/everyone/symptoms/electroconvulsive-therapy'
  ];
  for (const samplePath of ssrSamples) {
    const route = seoRoutes.routes[samplePath];
    assert.ok(route, `Missing route ${samplePath}`);
    const staticHtml = renderStaticRouteHtml(templateHtml, route, seoRoutes.primaryDomain);
    assertValidHeadingStructure(staticHtml, `Static HTML ${samplePath}`, 1);
  }

  const homeSrc = fs.readFileSync(path.join(ROOT, 'src/components/HomePortalView.tsx'), 'utf8');
  const homeHeadingLevels = Array.from(homeSrc.matchAll(/<h([1-6])\b/gi)).map((m) => Number(m[1]));
  assert.equal(homeHeadingLevels.filter((l) => l === 1).length, 1, 'HomePortalView must have single <h1>');
  assert.equal(homeHeadingLevels[0], 1, 'HomePortalView first heading must be <h1>');
  for (let i = 1; i < homeHeadingLevels.length; i += 1) {
    assert.ok(
      homeHeadingLevels[i] <= homeHeadingLevels[i - 1] + 1,
      `HomePortalView heading skip h${homeHeadingLevels[i - 1]} -> h${homeHeadingLevels[i]}`
    );
  }

  const noop = () => {};
  const viewSamples: Array<[string, 'tr' | 'en', React.ReactElement]> = [
    ['ContactView (EN)', 'en', React.createElement(ContactView, { onNavigatePortal: noop, onNavigateHome: noop })],
    ['PatientGuideView hub (TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop })],
    ['PatientGuideView hub (EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop })],
    ['PatientGuideView hub hastaliklar (TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'hastaliklar' })],
    ['PatientGuideView hub conditions (EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'conditions' })],
    ['PatientGuideView hub belirtiler (TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'belirtiler' })],
    ['PatientGuideView hub symptoms (EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'symptoms' })],
    ['PatientGuideView hub terapiler (TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'terapiler' })],
    ['PatientGuideView hub therapies (EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'therapies' })],
    ['PatientGuideView hub ilaclar (TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'ilaclar' })],
    ['PatientGuideView hub medications (EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'medications' })],
    ['PatientGuideView hub mitler (TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'mitler' })],
    ['PatientGuideView hub myths (EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'myths' })],
    ['PatientGuideView symptom detail (ekt-nedir, TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'belirtiler/ekt-nedir' })],
    ['PatientGuideView symptom detail (ekt-nedir, EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'belirtiler/ekt-nedir' })],
    ['PatientGuideView expanded symptom detail (aleksitimi, TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'belirtiler/aleksitimi' })],
    ['PatientGuideView symptom detail (serotonin-sendromu, EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'belirtiler/serotonin-sendromu' })],
    ['PatientGuideView symptom detail (ruminasyon-nedir, EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'belirtiler/ruminasyon-nedir' })],
    ['PatientGuideView disorder detail (depresyon, TR)', 'tr', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'depresyon' })],
    ['PatientGuideView disorder detail (depresyon, EN)', 'en', React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'depresyon' })],
    ['SexualHealthView hub (TR)', 'tr', React.createElement(SexualHealthView, { onNavigateHome: noop })],
    ['SexualHealthView hub (EN)', 'en', React.createElement(SexualHealthView, { onNavigateHome: noop })],
    ['SexualHealthView detail (TR)', 'tr', React.createElement(SexualHealthView, { onNavigateHome: noop, initialSlug: 'cinsel-uyarilma' })],
    ['SexualHealthView detail (EN)', 'en', React.createElement(SexualHealthView, { onNavigateHome: noop, initialSlug: 'sexual-arousal' })],
    ['MedicationsView (paliperidone)', 'en', React.createElement(MedicationsView, { selectedMedicationId: 'paliperidone' })],
    ['DisordersView (mdd)', 'en', React.createElement(DisordersView, { selectedDisorderId: DISORDERS_DATA[0].id })],
    ['ScalesView (first scale)', 'en', React.createElement(ScalesView, { selectedScaleId: SCALES_DATA[0].id })],
    ['EmergencyPsychiatryView', 'en', React.createElement(EmergencyPsychiatryView, { selectedTopicId: EMERGENCY_TOPICS_DATA[0].id, onSelectTopic: noop })],
    ['SpecialAreasView', 'en', React.createElement(SpecialAreasView, { selectedAreaId: SPECIAL_AREAS_DATA[0].id, onSelectArea: noop })]
  ];

  for (const [label, lang, element] of viewSamples) {
    const html = renderToStaticMarkup(
      React.createElement(LanguageProvider, { lang, setLanguage: noop }, element)
    );
    assertValidHeadingStructure(html, `React ${label}`, 1);
  }
});

test('P0.3: Global emergency strips do not emit universal tel:988 auto-dial links', () => {
  const homeSrc = fs.readFileSync(path.join(ROOT, 'src/components/HomePortalView.tsx'), 'utf8');
  assert.ok(!homeSrc.includes('href="tel:988"'), 'HomePortalView must not emit universal tel:988 link');
  assert.ok(homeSrc.includes('tel:112') && homeSrc.includes('988'), 'HomePortalView must show regional numbers');

  const noop = () => {};

  const patientTopEnHtml = renderToStaticMarkup(
    React.createElement(LanguageProvider, { lang: 'en', setLanguage: noop }, React.createElement(PatientGuideView, { onSwitchToProfessional: noop, initialTarget: 'belirtiler/ekt-nedir' }))
  );
  assert.ok(!patientTopEnHtml.includes('href="tel:988"'), 'PatientGuideView detail must not emit universal tel:988 link');

  const contactEnHtml = renderToStaticMarkup(
    React.createElement(LanguageProvider, { lang: 'en', setLanguage: noop }, React.createElement(ContactView, { onNavigatePortal: noop, onNavigateHome: noop }))
  );
  assert.ok(contactEnHtml.includes('href="tel:112"'), 'ContactView top strip should keep international 112');
  // In ContactView, tel:988 only appears inside the US/CA directory card, not top strip.
  const firstTelIdx = contactEnHtml.indexOf('href="tel:');
  assert.ok(contactEnHtml.slice(firstTelIdx, firstTelIdx + 30).includes('tel:112'));
});

test('P2: ContactView fallback, RFC 8631 server-card Link header, and 429 log analyzer work accurately', () => {
  const contactSrc = fs.readFileSync(path.join(ROOT, 'src/components/ContactView.tsx'), 'utf8');
  assert.ok(contactSrc.includes('copyFailed'), 'ContactView must track copyFailed state');
  assert.ok(contactSrc.includes('mailto:dogussonmez@trpsikiyatri.com'), 'ContactView must provide explicit mailto fallback');

  const htaccessSrc = fs.readFileSync(path.join(ROOT, 'public/.htaccess'), 'utf8');
  assert.ok(htaccessSrc.includes('</.well-known/mcp/server-card.json>; rel=\\"service-desc\\"'), 'htaccess must include RFC 8631 service-desc Link header');
  assert.ok(htaccessSrc.includes('</llms.txt>; rel=\\"describedby\\"'), 'htaccess must preserve llms.txt describedby Link header');

  const serverSrc = fs.readFileSync(path.join(ROOT, 'server.ts'), 'utf8');
  assert.ok(serverSrc.includes('</.well-known/mcp/server-card.json>; rel="service-desc"'), 'server.ts must emit RFC 8631 service-desc Link header');

  const sampleLogs = [
    '203.0.113.10 - - [30/Dec/2026:10:00:00 +0000] "GET /klinik/tanilar/mdd?token=abc HTTP/2.0" 429 512 "-" "Googlebot/2.1 (+http://www.google.com/bot.html)"',
    '203.0.113.10 - - [30/Dec/2026:10:00:01 +0000] "GET /en/everyone/symptoms/ect-what-is-it?email=user@example.com HTTP/2.0" 429 512 "-" "Mozilla/5.0"',
    '198.51.100.7 - - [30/Dec/2026:10:00:02 +0000] "GET /klinik/tanilar/mdd HTTP/2.0" 200 12450 "-" "Mozilla/5.0"',
    'malformed line'
  ];
  const report = summarizeAccessLogs(sampleLogs);
  assert.equal(report.totalLinesParsed, 3);
  assert.equal(report.malformedLinesSkipped, 1);
  assert.equal(report.total429Responses, 2);
  assert.equal(report.claimedGooglebot429Count, 1);
  assert.ok(report.dnsVerificationNote.includes('reverse DNS'));
  assert.ok(report.sampleRedactedPaths429.every((p) => !p.includes('token=abc') && !p.includes('user@example.com')));
  const serialized = JSON.stringify(report);
  assert.ok(!serialized.includes('203.0.113.10'), 'Raw IPs must be hashed before output');
});

test('P1.1 & P2: Express GET and HEAD serve HTTP 200 on both domains with primary canonical and single RFC 8631 Link header', async () => {
  const hasDist = fs.existsSync(path.join(ROOT, 'dist/index.html'));
  const { app, close } = await createApp({ isProductionOverride: hasDist });
  const server = app.listen(0);
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const port = address.port;

  const requestOnce = (method: 'GET' | 'HEAD', reqPath: string, host: string) =>
    new Promise<{ status: number; headers: http.IncomingHttpHeaders; body: string }>((resolve, reject) => {
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port,
          path: reqPath,
          method,
          headers: { Host: host, 'X-Forwarded-Proto': 'https' }
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () =>
            resolve({
              status: res.statusCode || 0,
              headers: res.headers,
              body: Buffer.concat(chunks).toString('utf-8')
            })
          );
        }
      );
      req.on('error', reject);
      req.end();
    });

  try {
    for (const host of ['trpsikiyatri.com', 'psikiyatri.io']) {
      for (const reqPath of ['/', '/klinik/tanilar/mdd', '/en/everyone/symptoms/electroconvulsive-therapy']) {
        const getRes = await requestOnce('GET', reqPath, host);
        assert.equal(getRes.status, 200, `GET ${host}${reqPath} expected 200`);
        const expectedCanonical = `https://trpsikiyatri.com${reqPath}`;
        assert.ok(
          getRes.body.includes(`<link rel="canonical" href="${expectedCanonical}"`),
          `GET ${host}${reqPath} must canonicalize to ${expectedCanonical}`
        );
        const getLink = String(getRes.headers.link || '');
        assert.ok(getLink.includes('</llms.txt>; rel="describedby"'));
        assert.ok(getLink.includes('</.well-known/mcp/server-card.json>; rel="service-desc"'));
        assert.equal(Array.isArray(getRes.headers.link), false, 'Link header must not be duplicated');

        const headRes = await requestOnce('HEAD', reqPath, host);
        assert.equal(headRes.status, 200, `HEAD ${host}${reqPath} expected 200`);
        const headLink = String(headRes.headers.link || '');
        assert.ok(headLink.includes('</llms.txt>; rel="describedby"'));
        assert.ok(headLink.includes('</.well-known/mcp/server-card.json>; rel="service-desc"'));
      }
    }

    const cardGet = await requestOnce('GET', '/.well-known/mcp/server-card.json', 'trpsikiyatri.com');
    assert.equal(cardGet.status, 200);
    assert.doesNotThrow(() => JSON.parse(cardGet.body));
    const cardHead = await requestOnce('HEAD', '/.well-known/mcp/server-card.json', 'trpsikiyatri.com');
    assert.equal(cardHead.status, 200);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await close();
  }
});

