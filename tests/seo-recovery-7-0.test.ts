import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { ClinicalTablesView } from '../src/components/ClinicalTablesView';
import { AssessmentMSEView } from '../src/components/AssessmentMSEView';
import { ScalesView } from '../src/components/ScalesView';
import { DisordersView } from '../src/components/DisordersView';
import { TreatmentsView } from '../src/components/TreatmentsView';
import { EmergencyPsychiatryView } from '../src/components/EmergencyPsychiatryView';
import { SpecialAreasView } from '../src/components/SpecialAreasView';
import { AcademicReferencesView } from '../src/components/AcademicReferencesView';
import { PrescribingAssistantView } from '../src/components/PrescribingAssistantView';
import { createApp } from '../server';
import { auditMetaDescriptionQuality } from '../src/utils/seoDescHelper';
import { SELECTIVE_META_DESC_OVERRIDES } from '../src/utils/selectiveMetaOverrides';
import { SEO81_CLINICAL_EVIDENCE } from '../src/i18n/seo81ClinicalEvidence';
import { SEO81_PHENOMENA_EVIDENCE } from '../src/data/seo81PhenomenaEvidence';
import { SEO90_AZ_CORRECTIONS } from '../src/data/psychiatryAZ/seo90AZCorrectiveEvidence';
import { EXPANDED_AZ_ENTRIES } from '../src/data/psychiatryAZ/expandedAZCatalog';

const ROOT = process.cwd();

interface HeadingInfo {
  level: number;
  text: string;
}

function extractHeadings(html: string): HeadingInfo[] {
  const headings: HeadingInfo[] = [];
  const re = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    const level = Number(match[1]);
    const text = match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    headings.push({ level, text });
  }
  return headings;
}

function assertValidHeadingHierarchy(html: string, label: string) {
  const headings = extractHeadings(html);
  const h1Count = headings.filter((h) => h.level === 1).length;
  assert.equal(h1Count, 1, `${label}: expected strictly 1 <h1>, got ${h1Count} (${JSON.stringify(headings.slice(0, 8))})`);
  assert.equal(headings[0]?.level, 1, `${label}: first heading must be <h1>, got <h${headings[0]?.level}> (${headings[0]?.text})`);
  for (let i = 1; i < headings.length; i++) {
    const prev = headings[i - 1].level;
    const curr = headings[i].level;
    assert.ok(
      curr <= prev + 1,
      `${label}: skipped heading level <h${prev}> -> <h${curr}> at "${headings[i - 1].text}" -> "${headings[i].text}"`
    );
  }
}

function renderWithLang(lang: 'tr' | 'en', node: React.ReactElement, wrapSectionH1Title?: string): string {
  const wrapped = wrapSectionH1Title
    ? React.createElement(
        React.Fragment,
        null,
        React.createElement('h1', null, wrapSectionH1Title),
        node
      )
    : node;

  return renderToStaticMarkup(
    React.createElement(LanguageProvider, { lang, setLanguage: () => {} }, wrapped)
  );
}

test('SEO Recovery 7.0: all clinical views and hubs enforce single visible <h1> and strict heading hierarchy in TR & EN', () => {
  const noopNav = () => {};

  const hubSrc = fs.readFileSync(path.resolve(ROOT, 'src/components/ClinicalHubView.tsx'), 'utf-8');
  const hubHeadingMatches = Array.from(hubSrc.matchAll(/<h([1-6])\b/gi)).map((m) => Number(m[1]));
  assert.equal(hubHeadingMatches.filter((lvl) => lvl === 1).length, 1, 'ClinicalHubView must contain exactly 1 <h1>');
  assert.equal(hubHeadingMatches[0], 1, 'ClinicalHubView first heading must be <h1>');
  for (let i = 1; i < hubHeadingMatches.length; i++) {
    assert.ok(
      hubHeadingMatches[i] <= hubHeadingMatches[i - 1] + 1,
      `ClinicalHubView skipped heading <h${hubHeadingMatches[i - 1]}> -> <h${hubHeadingMatches[i]}>`
    );
  }

  for (const lang of ['tr', 'en'] as const) {
    const labelSuffix = lang.toUpperCase();

    // Standalone prescribing assistant (renders its own <h1>)
    assertValidHeadingHierarchy(
      renderWithLang(
        lang,
        React.createElement(PrescribingAssistantView, {
          embedded: false,
          onNavigatePortal: noopNav,
          onOpenClinicalTool: () => {},
          onOpenEvidenceHub: () => {}
        })
      ),
      `PrescribingAssistantView standalone (${labelSuffix})`
    );

    // Embedded clinical section modules vs detail routes that own their <h1>
    const sectionChecks: Array<[string, React.ReactElement, boolean]> = [
      ['ClinicalTablesView (calculators)', React.createElement(ClinicalTablesView, { requestedTool: 'calculators', onNavigatePortal: noopNav }), true],
      ['ClinicalTablesView (prescribing)', React.createElement(ClinicalTablesView, { requestedTool: 'prescribing', onNavigatePortal: noopNav }), true],
      ['ClinicalTablesView (qtc)', React.createElement(ClinicalTablesView, { requestedTool: 'qtc', onNavigatePortal: noopNav }), true],
      ['ClinicalTablesView (cyp)', React.createElement(ClinicalTablesView, { requestedTool: 'cyp', onNavigatePortal: noopNav }), true],
      ['ClinicalTablesView (monitoring)', React.createElement(ClinicalTablesView, { requestedTool: 'monitoring', onNavigatePortal: noopNav }), true],
      ['AssessmentMSEView', React.createElement(AssessmentMSEView), true],
      ['ScalesView (index)', React.createElement(ScalesView, {}), true],
      ['ScalesView (detail: phq9)', React.createElement(ScalesView, { selectedScaleId: 'phq9' }), false],
      ['DisordersView (index)', React.createElement(DisordersView, { onNavigatePortal: noopNav }), true],
      ['DisordersView (detail: mdd)', React.createElement(DisordersView, { selectedDisorderId: 'mdd', onNavigatePortal: noopNav }), false],
      ['TreatmentsView (medications)', React.createElement(TreatmentsView, { selectedMedicationId: 'sertraline', onNavigatePortal: noopNav }), false],
      ['TreatmentsView (guidelines)', React.createElement(TreatmentsView, { selectedGuidelineId: 'mdd-guideline', onNavigatePortal: noopNav }), true],
      ['EmergencyPsychiatryView', React.createElement(EmergencyPsychiatryView, {}), true],
      ['SpecialAreasView', React.createElement(SpecialAreasView, {}), true],
      ['AcademicReferencesView', React.createElement(AcademicReferencesView, { onNavigatePortal: noopNav }), true]
    ];

    for (const [name, element, wrapWithSectionH1] of sectionChecks) {
      assertValidHeadingHierarchy(
        renderWithLang(lang, element, wrapWithSectionH1 ? `${name} Section Title` : undefined),
        `${name} (${labelSuffix})`
      );
    }
  }
});

test('SEO Recovery 7.0: App clinical shell renders visible <h1> on professional sections and clears metadata on 404 in navigation.ts', () => {
  const appSrc = fs.readFileSync(path.resolve(ROOT, 'src/App.tsx'), 'utf-8');
  assert.match(appSrc, /userMode === 'professional' && activeSection/);
  assert.match(appSrc, /<h1\b[^>]*>\s*\{sectionMeta\[activeSection\]\.title\}/);
  assert.match(appSrc, /syncSeoMetadata\(\s*\{\s*portal:\s*'home',\s*lang:\s*'tr'\s*\}/);

  const navSrc = fs.readFileSync(path.resolve(ROOT, 'src/utils/navigation.ts'), 'utf-8');
  assert.match(navSrc, /if\s*\(route\.isNotFound\)\s*\{[\s\S]*?removeLinkTag\('canonical'\)/);
  assert.match(navSrc, /if\s*\(route\.isNotFound\)\s*\{[\s\S]*?upsertJsonLdScript\(undefined\)/);
});

test('SEO Recovery 7.0: .htaccess and _redirects maintain full legacy 301 redirect parity without unsafe wildcard collisions', () => {
  const htaccess = fs.readFileSync(path.resolve(ROOT, 'public/.htaccess'), 'utf-8');
  const redirects = fs.readFileSync(path.resolve(ROOT, 'public/_redirects'), 'utf-8');

  const expectedRules = [
    '/sitemap-trpsikiyatri.xml /sitemap.xml 301',
    '/hakkimizda /hakkinda 301',
    '/kanit-takimyildizi /kanit-agi 301',
    '/en/clinical/tables /en/clinical/calculators 301',
    '/en/clinical/treatments /en/clinical/medications 301',
    '/en/clinical/special_areas /en/clinical/special-areas 301',
    '/klinik/references /klinik/kilavuzlar 301',
    '/tablolar /klinik/tablolar 301',
    '/psikopedi /psychopedia 301',
    '/psychopedia/phenomena /phenomena 301',
    '/ilaclarin-psikiyatrik-yan-etkileri/levetirasetam-kepprarage-irritabilite /ilaclarin-psikiyatrik-yan-etkileri/levetirasetam-keppra-ofke-irritabilite 301',
    '/* /404.html 404'
  ];

  for (const rule of expectedRules) {
    assert.ok(redirects.includes(rule), `Missing expected rule in public/_redirects: ${rule}`);
  }
  assert.ok(!/\/psikodinamik\/:[a-z]+/i.test(redirects), 'Must not add unconstrained :id wildcard on /psikodinamik/:id in _redirects');
  assert.match(htaccess, /ErrorDocument 404 \/404\.html/);
  assert.match(htaccess, /RewriteCond %\{HTTP_HOST\} \^\(www\\\.\)\?trpsikiyatri\\\.\(org\|online\)/);
  assert.match(htaccess, /RewriteCond %\{HTTP_HOST\} \^www\\\.psikiyatri\\\.io/);
});

async function httpGetRaw(
  port: number,
  reqPath: string,
  headers: Record<string, string> = {}
): Promise<{ status: number; headers: http.IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: reqPath,
        method: 'GET',
        headers
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
        res.on('end', () => {
          resolve({
            status: res.statusCode || 0,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8')
          });
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

test('SEO Recovery 7.0: Express server enforces dual-domain 200/301, companion alias 301s, lowercase canonical redirects, and true 404s', async () => {
  const prevCsp = process.env.CSP_HEADER_VALUE;
  delete process.env.CSP_HEADER_VALUE;
  const hasDist = fs.existsSync(path.resolve(ROOT, 'dist/index.html'));
  const { app, close } = await createApp({ isProductionOverride: hasDist });
  const server = await new Promise<http.Server>((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  try {
    const addr = server.address();
    assert.ok(addr && typeof addr === 'object');
    const port = addr.port;

    // 1. Both main domains serve 200 independently
    for (const host of ['trpsikiyatri.com', 'psikiyatri.io']) {
      for (const reqPath of ['/', '/en', '/klinik', '/en/clinical', '/psychopedia', '/en/psychopedia', '/phenomena', '/en/phenomena']) {
        const res = await httpGetRaw(port, reqPath, { Host: host, 'X-Forwarded-Proto': 'https' });
        assert.equal(res.status, 200, `Expected 200 for https://${host}${reqPath}, got ${res.status}`);
      }
    }

    // 2. Host canonical 301 redirects (only active in production build)
    if (hasDist) {
      const hostRedirects: Array<[string, string, string]> = [
        ['www.trpsikiyatri.com', '/klinik/tanilar/mdd?tab=dx', 'https://trpsikiyatri.com/klinik/tanilar/mdd?tab=dx'],
        ['trpsikiyatri.org', '/bireysel/hastalik/depresyon', 'https://trpsikiyatri.com/bireysel/hastalik/depresyon'],
        ['www.trpsikiyatri.org', '/en', 'https://trpsikiyatri.com/en'],
        ['trpsikiyatri.online', '/klinik', 'https://trpsikiyatri.com/klinik'],
        ['www.trpsikiyatri.online', '/psychopedia', 'https://trpsikiyatri.com/psychopedia'],
        ['www.psikiyatri.io', '/klinik/tanilar', 'https://psikiyatri.io/klinik/tanilar']
      ];
      for (const [host, reqPath, expectedLoc] of hostRedirects) {
        const res = await httpGetRaw(port, reqPath, { Host: host, 'X-Forwarded-Proto': 'https' });
        assert.equal(res.status, 301, `Expected 301 for ${host}${reqPath}`);
        assert.equal(res.headers.location, expectedLoc);
      }
    }

    // 3. Legacy & uppercase path canonical 301 redirects
    const pathRedirects: Array<[string, string]> = [
      ['/hakkimizda', '/hakkinda'],
      ['/kanit-takimyildizi', '/kanit-agi'],
      ['/en/clinical/tables', '/en/clinical/calculators'],
      ['/tablolar', '/klinik/tablolar'],
      ['/EN/About', '/en/about'],
      ['/Klinik/Tanilar/MDD', '/klinik/tanilar/mdd']
    ];
    for (const [reqPath, expectedLoc] of pathRedirects) {
      const res = await httpGetRaw(port, reqPath, { Host: 'trpsikiyatri.com', 'X-Forwarded-Proto': 'https' });
      assert.equal(res.status, 301, `Expected 301 for ${reqPath}, got ${res.status}`);
      assert.equal(res.headers.location, expectedLoc);
    }

    // 4. True HTTP 404s for unknown routes & missing static assets
    for (const missingPath of ['/bilinmeyen-rotam-777', '/en/does-not-exist-777', '/assets/missing-bundle-xyz.js']) {
      const res = await httpGetRaw(port, missingPath, { Host: 'trpsikiyatri.com', 'X-Forwarded-Proto': 'https' });
      assert.equal(res.status, 404, `Expected 404 for ${missingPath}, got ${res.status}`);
    }
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await close();
    if (prevCsp !== undefined) {
      process.env.CSP_HEADER_VALUE = prevCsp;
    }
  }
});

test('SEO Recovery 7.0: generated route baseline maintains zero-loss identity, hashes, and repaired description', () => {
  const baseline = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'reports/seo-recovery-baseline.json'), 'utf-8')
  ) as {
    counts: { indexableTotal: number; noIndexTotal: number };
    perRouteBaseline: Record<string, { hash?: string; lastmod?: string; titleLen: number; descLen: number }>;
  };

  const current = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'public/seo-routes.json'), 'utf-8')
  ) as {
    counts: { indexableTotal: number; noIndexTotal: number };
    routes: Record<string, { path: string; lang: 'tr' | 'en'; title: string; description: string }>;
  };

  const lastmodManifest = JSON.parse(
    fs.readFileSync(path.resolve(ROOT, 'src/data/seoLastmodManifest.json'), 'utf-8')
  ) as Record<string, { hash?: string; clinicalHash?: string; lastmod?: string }>;

  assert.equal(current.counts.indexableTotal, baseline.counts.indexableTotal);
  assert.equal(current.counts.noIndexTotal, 0);

  const intentionalSeo76ClinicalRoutes = new Set([
    '/bireysel/hastalik/dehb',
    '/bireysel/hastalik/dogum-sonrasi',
    '/bireysel/belirtiler/ekt-nedir',
    '/bireysel/belirtiler/fonksiyonel-norolojik-bozukluk-fnd',
    '/en/everyone/symptoms/treatment-resistant-depression',
    '/en/everyone/symptoms/serotonin-syndrome',
    '/en/everyone/symptoms/electroconvulsive-therapy',
    '/en/everyone/symptoms/functional-neurological-disorder-fnd',
  ]);

  const intentionalSeo90ClinicalRoutes = new Set<string>([
    ...Object.keys(SEO81_CLINICAL_EVIDENCE).map((id) => `/en/clinical/disorders/${id}`),
    ...Object.keys(SEO81_PHENOMENA_EVIDENCE).flatMap((id) => [`/phenomena/${id}`, `/en/phenomena/${id}`]),
    ...EXPANDED_AZ_ENTRIES.filter(
      (entry) =>
        Object.prototype.hasOwnProperty.call(SEO90_AZ_CORRECTIONS, entry.slug) ||
        (entry.enSlug && Object.prototype.hasOwnProperty.call(SEO90_AZ_CORRECTIONS, entry.enSlug))
    ).flatMap((entry) => [
      `/bireysel/belirtiler/${entry.slug}`,
      ...(entry.enSlug ? [`/en/everyone/symptoms/${entry.enSlug}`] : []),
    ]),
    '/bireysel/hastalik/otizm',
    '/en/everyone/condition/autism',
    '/bireysel/hastalik/borderline',
    '/en/everyone/condition/borderline',
    '/bireysel/hastalik/bagimlilik',
    '/en/everyone/condition/addiction',
    '/bireysel/hastalik/demans',
    '/en/everyone/condition/dementia',
    '/bireysel/hastalik/dogum-sonrasi',
    '/en/everyone/condition/postpartum',
    '/cinsellik-ve-psikoloji/cinsel-istek-ve-libido',
    '/en/sexuality-and-psychology/sexual-desire-and-libido',
  ]);

  const intentionalSeo91MetaRepairedRoutes = new Set([
    '/en/everyone/condition/panic',
    '/en/everyone/condition/eating-disorders',
    '/en/everyone/condition/grief',
    '/bireysel/belirtiler/kardiyak-charles-bonnet-sendromu',
    '/bireysel/belirtiler/serotonin-kesilme-beyin-carpmasi',
    '/klinik/tanilar/postpartum_psychosis',
    '/klinik/tanilar/catatonia_syndrome',
    '/noropsikiyatri/ilac-kaynakli-akatizi',
    '/noropsikiyatri/persistan-postural-algisal-bas-donmesi-pppd',
    '/noropsikiyatri/narkolepsi-ve-hipokretin-oreksin-norobiyolojisi',
    '/noropsikiyatri/kleine-levin-sendromu-tekrarlayan-hipersomni',
    '/noropsikiyatri/normal-basincli-hidrosefali-nph-ve-bos-testi',
    '/noropsikiyatri/dopamin-agonisti-yoksunluk-sendromu-daws'
  ]);

  const intentionalSeo91SelfLinkHubs = new Set([
    '/bireysel/belirtiler',
    '/en/everyone/symptoms',
    '/klinik/hesaplayicilar',
    '/en/clinical/medcalc',
    '/klinik/laboratuvar',
    '/en/clinical/laboratory',
    '/klinik/sistemik-tip',
    '/en/clinical/systemic-medicine'
  ]);

  const reclassifiedAntipsychoticIds = new Set([
    'olanzapine', 'quetiapine', 'risperidone', 'aripiprazole', 'clozapine',
    'paliperidone', 'amisulpride', 'sulpiride', 'ziprasidone', 'sertindole',
    'lurasidone', 'cariprazine', 'brexpiprazole', 'asenapine', 'xanomeline_trospium',
    'lumateperone', 'iloperidone', 'pimavanserin', 'olanzapine_samidorphan'
  ]);
  const reclassifiedAntipsychoticRoutes = new Set(
    Array.from(reclassifiedAntipsychoticIds).flatMap((id) => [
      `/klinik/tedaviler/${id}`,
      `/en/clinical/medications/${id}`
    ])
  );

  for (const [routePath, baseInfo] of Object.entries(baseline.perRouteBaseline)) {
    const curRoute = current.routes[routePath];
    assert.ok(curRoute, `Missing baseline route ${routePath}`);
    if (reclassifiedAntipsychoticRoutes.has(routePath)) {
      assert.doesNotMatch(curRoute.title, /2\.\/3\.|2nd\/3rd/i, `Legacy 2./3. class remained in title for ${routePath}`);
    } else {
      assert.equal(curRoute.title.length, baseInfo.titleLen, `Unexpected title length drift on ${routePath}`);
    }
    const curCluster = (curRoute as { cluster?: string }).cluster || '';
    const isAZHeadingCluster =
      curCluster === 'psychiatry_az' ||
      curCluster === 'pillar_psychiatry' ||
      curCluster === 'psychiatry_az_expanded';
    const isPatientCrossLinkCluster =
      curCluster === 'patient_condition' || curCluster === 'draft_patient_condition';

    const isClinicalRepair2026_12_30 =
      routePath === '/cinsellik-ve-psikoloji' ||
      routePath === '/en/sexuality-and-psychology' ||
      routePath === '/klinik/tedaviler' ||
      routePath === '/en/clinical/medications' ||
      routePath === '/en/everyone/condition/panic' ||
      routePath === '/en/everyone/emergency' ||
      curCluster === 'clinical_lab_atlas_pending' ||
      curCluster === 'sexual_health_topic_pending' ||
      (curCluster === 'clinical_special_area' && routePath.startsWith('/en/clinical/special-areas/')) ||
      routePath.startsWith('/klinik/tedaviler/');

    const isIntentionalClinicalUpdate =
      routePath.startsWith('/en/clinical/medications/') ||
      routePath === '/klinik/tedaviler/olanzapine' ||
      routePath === '/klinik/acil/agitation-violence' ||
      intentionalSeo76ClinicalRoutes.has(routePath) ||
      intentionalSeo90ClinicalRoutes.has(routePath) ||
      isClinicalRepair2026_12_30;
    if (isIntentionalClinicalUpdate) {
      assert.ok(lastmodManifest[routePath]?.lastmod, `Missing lastmod on ${routePath}`);
      if (baseInfo.lastmod) {
        assert.ok(
          lastmodManifest[routePath]!.lastmod! >= baseInfo.lastmod,
          `Unexpected backward lastmod drift on ${routePath}`
        );
      }
    } else if (isAZHeadingCluster) {
      if (baseInfo.lastmod) {
        assert.ok(lastmodManifest[routePath]?.lastmod, `Missing lastmod on ${routePath}`);
        assert.ok(
          lastmodManifest[routePath]!.lastmod! >= baseInfo.lastmod,
          `Unexpected backward lastmod drift on ${routePath}`
        );
      }
    } else {
      assert.equal(
        lastmodManifest[routePath]?.lastmod ?? null,
        baseInfo.lastmod ?? null,
        `Unexpected lastmod drift on ${routePath}`
      );
    }
    const isIntentionalRepair71MetaUpdate =
      routePath.startsWith('/en/clinical/medications/') ||
      routePath.startsWith('/klinik/tedaviler/') ||
      routePath === '/klinik/acil/agitation-violence' ||
      intentionalSeo76ClinicalRoutes.has(routePath) ||
      intentionalSeo90ClinicalRoutes.has(routePath) ||
      intentionalSeo91MetaRepairedRoutes.has(routePath) ||
      isClinicalRepair2026_12_30 ||
      isAZHeadingCluster ||
      isPatientCrossLinkCluster ||
      Object.prototype.hasOwnProperty.call(SELECTIVE_META_DESC_OVERRIDES, routePath);

    const intentionalCrossLinkRefreshedTrDisorders = new Set([
      '/klinik/tanilar/cannabis_use',
      '/klinik/tanilar/opioid_use',
    ]);

    if (routePath === '/noropsikiyatri/antikolinerjik-bilissel-yuk-ve-deliryum') {
      assert.ok(curRoute.description.length >= 200, `Expected full unclipped description >= 200 chars, got ${curRoute.description.length}`);
    } else if (isIntentionalRepair71MetaUpdate) {
      assert.ok(lastmodManifest[routePath]?.clinicalHash, `Missing clinicalHash on Repair 7.1/7.2 route ${routePath}`);
      assert.doesNotMatch(
        curRoute.description,
        /\bCYP450 interactions and monitoring\b|CYP450 ve izlem\.?$/i,
        `Generic CYP450 fallback remained on ${routePath}`
      );
    } else if (
      intentionalCrossLinkRefreshedTrDisorders.has(routePath) ||
      intentionalSeo91SelfLinkHubs.has(routePath) ||
      curCluster === 'clinical_disorder'
    ) {
      assert.ok(lastmodManifest[routePath]?.clinicalHash, `Missing clinicalHash on cross-link refreshed route ${routePath}`);
      assert.equal(curRoute.description.length, baseInfo.descLen, `Unexpected description length drift on ${routePath}`);
    } else {
      assert.equal(lastmodManifest[routePath]?.hash, baseInfo.hash, `Unexpected hash drift on ${routePath}`);
      assert.equal(curRoute.description.length, baseInfo.descLen, `Unexpected description length drift on ${routePath}`);
    }
    assert.equal(auditMetaDescriptionQuality(curRoute.description, curRoute.lang).valid, true);
  }
});

test('SEO Recovery 7.0: built dist static prerender HTML maintains canonical, reciprocal hreflang, valid JSON-LD, and single <h1>', () => {
  const sampleHtmlPaths: Array<[string, string]> = [
    ['dist/index.html', 'https://trpsikiyatri.com/'],
    ['dist/en/index.html', 'https://trpsikiyatri.com/en'],
    ['dist/klinik/index.html', 'https://trpsikiyatri.com/klinik'],
    ['dist/en/clinical/index.html', 'https://trpsikiyatri.com/en/clinical'],
    ['dist/klinik/tanilar/mdd/index.html', 'https://trpsikiyatri.com/klinik/tanilar/mdd'],
    ['dist/klinik/tedaviler/sertraline/index.html', 'https://trpsikiyatri.com/klinik/tedaviler/sertraline'],
    ['dist/psychopedia/index.html', 'https://trpsikiyatri.com/psychopedia'],
    ['dist/phenomena/index.html', 'https://trpsikiyatri.com/phenomena']
  ];

  for (const [relFile, expectedCanonical] of sampleHtmlPaths) {
    const fullPath = path.resolve(ROOT, relFile);
    if (!fs.existsSync(fullPath)) continue;
    const html = fs.readFileSync(fullPath, 'utf-8');
    assert.ok(
      html.includes(`rel="canonical" href="${expectedCanonical}"`),
      `${relFile} missing canonical ${expectedCanonical}`
    );
    assert.match(html, /rel="alternate" hreflang="tr"/);
    assert.match(html, /rel="alternate" hreflang="en"/);
    assert.match(html, /rel="alternate" hreflang="x-default"/);

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    assert.equal(h1Count, 1, `${relFile} expected 1 static <h1>, got ${h1Count}`);

    const ldMatches = Array.from(html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi));
    assert.ok(ldMatches.length >= 1, `${relFile} expected at least 1 JSON-LD block`);
    for (const m of ldMatches) {
      assert.doesNotThrow(() => JSON.parse(m[1]), `${relFile} has invalid JSON-LD`);
    }
  }
});
