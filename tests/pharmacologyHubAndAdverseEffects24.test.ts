import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { PharmacologyHubView } from '../src/components/PharmacologyHubView';
import { TopNavHeader } from '../src/components/TopNavHeader';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import {
  ADVERSE_EFFECTS_BIBLIOGRAPHY_57,
  ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES,
  findAdverseEffectArticleBySlug
} from '../src/data/psychiatricAdverseEffectsData';
import { ADVERSE_EFFECTS_BIBLIOGRAPHY_38_EXPANSION, PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES_13_EXPANSION } from '../src/data/psychiatricAdverseEffects13Expansion';
import { getRoutePath, resolveRouteFromPath } from '../src/utils/routeCore';
import { getSeoMetadataForRoute } from '../src/utils/seoConfig';

const ROOT = process.cwd();

test('Data integrity: 159 medications preserved, 24 adverse-effect topics & 95 bibliography sources linked cleanly with pending review honesty', () => {
  assert.equal(MEDICATIONS_DATA.length, 159);
  assert.equal(PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES_13_EXPANSION.length, 13);
  assert.equal(PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.length, 24);
  assert.equal(Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_57).length, 57);
  assert.equal(Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_38_EXPANSION).length, 38);

  const bibIds = new Set(Object.keys(ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL));
  assert.equal(bibIds.size, 95);

  const seenTrSlugs = new Set<string>();
  const seenEnSlugs = new Set<string>();

  for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
    assert.ok(!seenTrSlugs.has(art.slug), `Duplicate TR slug ${art.slug}`);
    assert.ok(!seenEnSlugs.has(art.slugEN), `Duplicate EN slug ${art.slugEN}`);
    seenTrSlugs.add(art.slug);
    seenEnSlugs.add(art.slugEN);

    assert.equal(art.publication.physicianSignoff, false);
    assert.equal(art.structuredMetadata.physicianReviewStatus, 'pending');
    assert.ok(art.referenceIds.length >= 2, `Expected >=2 references for ${art.slug}`);
    assert.ok(art.metaDescriptionTR.length >= 70 && !art.metaDescriptionTR.endsWith('..'));
    assert.ok(art.metaDescriptionEN.length >= 70 && !art.metaDescriptionEN.endsWith('..'));

    for (const sid of art.referenceIds) {
      assert.ok(bibIds.has(sid), `Missing referenceId ${sid} in ${art.slug}`);
    }
    for (const ds of [...art.deepSectionsTR, ...art.deepSectionsEN]) {
      for (const sid of ds.sourceIds) {
        assert.ok(bibIds.has(sid), `Missing deepSection sourceId ${sid} in ${art.slug}`);
      }
    }
    for (const cm of art.claimMap) {
      for (const sid of cm.sourceIds) {
        assert.ok(bibIds.has(sid), `Missing claimMap sourceId ${sid} in ${art.slug}`);
      }
    }
    for (const fq of [...art.faqsTR, ...art.faqsEN]) {
      for (const sid of fq.sourceIds || []) {
        assert.ok(bibIds.has(sid), `Missing faq sourceId ${sid} in ${art.slug}`);
      }
    }

    assert.equal(findAdverseEffectArticleBySlug(art.slug)?.slug, art.slug);
    assert.equal(findAdverseEffectArticleBySlug(art.slugEN)?.slugEN, art.slugEN);
  }
});

test('Routing & SEO config: Pharmacology Hub resolves /ilaclar and /en/medications-hub with exact title overrides and 404 on unknown subpaths', () => {
  assert.equal(getRoutePath('medications_hub', undefined, undefined, 'tr'), '/ilaclar');
  assert.equal(getRoutePath('medications_hub', undefined, undefined, 'en'), '/en/medications-hub');

  const trRoute = resolveRouteFromPath('/ilaclar');
  const enRoute = resolveRouteFromPath('/en/medications-hub');
  assert.equal(trRoute.portal, 'medications_hub');
  assert.equal(trRoute.lang, 'tr');
  assert.equal(Boolean(trRoute.isNotFound), false);

  assert.equal(enRoute.portal, 'medications_hub');
  assert.equal(enRoute.lang, 'en');
  assert.equal(Boolean(enRoute.isNotFound), false);

  const invalidSub = resolveRouteFromPath('/ilaclar/nonexistent-subpage');
  assert.equal(invalidSub.isNotFound, true);
  const invalidEnSub = resolveRouteFromPath('/en/medications-hub/nonexistent-subpage');
  assert.equal(invalidEnSub.isNotFound, true);

  const trMeta = getSeoMetadataForRoute({ portal: 'medications_hub', lang: 'tr' });
  const enMeta = getSeoMetadataForRoute({ portal: 'medications_hub', lang: 'en' });
  assert.equal(trMeta.noIndex, false);
  assert.equal(enMeta.noIndex, false);
  assert.ok(trMeta.title.includes('Klinik Farmakoloji & Farmakovijilans'));
  assert.ok(enMeta.title.includes('Clinical Pharmacology & Pharmacovigilance'));
  assert.equal(trMeta.canonicalUrl, 'https://trpsikiyatri.com/ilaclar');
  assert.equal(enMeta.canonicalUrl, 'https://trpsikiyatri.com/en/medications-hub');
  assert.ok(!trMeta.title.includes('İlaçlar Hub'));
  assert.ok(!enMeta.title.includes('Medications Hub'));
});

test('UI rendering: PharmacologyHubView and TopNavHeader enforce exact headings, subtitles, nav labels, and zero forbidden hub titles', () => {
  const noop = () => {};

  const renderHub = (lang: 'tr' | 'en') =>
    ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop },
        React.createElement(PharmacologyHubView, {
          onNavigatePortal: noop,
          onOpenClinicalTool: noop,
          onOpenPrescribingCompare: noop
        })
      )
    );

  const hubTrHtml = renderHub('tr');
  assert.ok(hubTrHtml.includes('>Klinik Farmakoloji &amp; Farmakovijilans</h1>'));
  assert.ok(hubTrHtml.includes('Psikofarmakoloji, tedavi güvenliği, etkileşimler ve bilimsel klinik karar desteği.'));
  assert.ok(hubTrHtml.includes('Psikofarmakoloji Kütüphanesi'));
  assert.ok(hubTrHtml.includes('Psikiyatri Dışı Tedavilerin Ruhsal Etkileri'));
  assert.ok(hubTrHtml.includes('Klinik Reçeteleme Asistanı'));
  assert.ok(hubTrHtml.includes('İlaç Etkileşimleri'));
  assert.ok(hubTrHtml.includes('İlaç Karşılaştırma'));
  assert.ok(hubTrHtml.includes('MedPsych Nexus'));
  assert.ok(hubTrHtml.includes('Bilimsel Kanıtlar (Academix)'));
  assert.ok(hubTrHtml.includes('Psikiyatri Dışı İlaçlar'));
  assert.ok(!hubTrHtml.includes('Psikiyatri Dışı Etkiler'));
  assert.ok(!hubTrHtml.includes('159 monograf'));
  assert.ok(!hubTrHtml.includes('bağlı kaynak'));
  assert.ok(!hubTrHtml.includes('3 Ana Modül'));
  assert.equal(/>İlaçlar<\/h1>/.test(hubTrHtml), false);

  const hubEnHtml = renderHub('en');
  assert.ok(hubEnHtml.includes('>Clinical Pharmacology &amp; Pharmacovigilance</h1>'));
  assert.ok(hubEnHtml.includes('Psychopharmacology, medication safety, interactions and evidence-based clinical decision support.'));
  assert.ok(hubEnHtml.includes('Psychopharmacology Library'));
  assert.ok(hubEnHtml.includes('Psychiatric Effects of Non-Psychiatric Treatments'));
  assert.ok(hubEnHtml.includes('Clinical Prescribing Assistant'));
  assert.ok(hubEnHtml.includes('Drug Interactions'));
  assert.ok(hubEnHtml.includes('Medication Comparisons'));
  assert.ok(hubEnHtml.includes('MedPsych Nexus'));
  assert.ok(hubEnHtml.includes('Scientific Evidence (Academix)'));
  assert.ok(hubEnHtml.includes('Non-Psychiatric Drugs'));
  assert.ok(!hubEnHtml.includes('Non-Psychiatric Effects'));
  assert.ok(!hubEnHtml.includes('linked sources'));
  assert.ok(!hubEnHtml.includes('3 Unified Pillars'));
  assert.equal(/Medications Hub/i.test(hubEnHtml), false);

  const renderNav = (lang: 'tr' | 'en') =>
    ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: noop },
        React.createElement(TopNavHeader, {
          userMode: 'medications_hub',
          onNavigatePortal: noop,
          onOpenSearch: noop,
          onOpenBookmarks: noop,
          onOpenAbout: noop
        })
      )
    );

  const navTrHtml = renderNav('tr');
  const navEnHtml = renderNav('en');
  assert.ok(navTrHtml.includes('href="/ilaclar"'));
  assert.ok(navTrHtml.includes('Farmakoloji'));
  assert.ok(navEnHtml.includes('href="/en/medications-hub"'));
  assert.ok(navEnHtml.includes('Pharmacology'));
  assert.equal(/Medications Hub/i.test(navEnHtml), false);
});

test('Generated SEO manifest: 2722 indexable routes with Pharmacology Hub + all 13 new adverse-effect bilingual routes', () => {
  const seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/seo-routes.json'), 'utf8'));
  assert.equal(seoRoutes.counts.indexableTotal, 2722);
  assert.equal(seoRoutes.counts.noIndexTotal, 0);

  const trHub = seoRoutes.routes['/ilaclar'];
  const enHub = seoRoutes.routes['/en/medications-hub'];
  assert.ok(trHub, 'Missing /ilaclar in seo-routes.json');
  assert.ok(enHub, 'Missing /en/medications-hub in seo-routes.json');
  assert.equal(trHub.noIndex, false);
  assert.equal(enHub.noIndex, false);
  assert.equal(trHub.canonicalUrl, 'https://trpsikiyatri.com/ilaclar');
  assert.equal(enHub.canonicalUrl, 'https://trpsikiyatri.com/en/medications-hub');
  assert.equal(trHub.alternateUrls.en, 'https://trpsikiyatri.com/en/medications-hub');
  assert.equal(enHub.alternateUrls.tr, 'https://trpsikiyatri.com/ilaclar');

  for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES_13_EXPANSION) {
    const trEntry = seoRoutes.routes[art.canonicalPathTR];
    const enEntry = seoRoutes.routes[art.canonicalPathEN];
    assert.ok(trEntry, `Missing new TR route ${art.canonicalPathTR}`);
    assert.ok(enEntry, `Missing new EN route ${art.canonicalPathEN}`);
    assert.equal(trEntry.noIndex, false);
    assert.equal(enEntry.noIndex, false);
    assert.equal(trEntry.alternateUrls.en, `https://trpsikiyatri.com${art.canonicalPathEN}`);
    assert.equal(enEntry.alternateUrls.tr, `https://trpsikiyatri.com${art.canonicalPathTR}`);
  }
});
