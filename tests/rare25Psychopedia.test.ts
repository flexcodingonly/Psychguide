import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { PsychopediaPortalView } from '../src/components/PsychopediaPortalView';
import { MerakPortalView } from '../src/components/MerakPortalView';
import { PhenomenaView } from '../src/components/PhenomenaView';
import { PatientGuideView } from '../src/components/PatientGuideView';
import {
  MERAK_CATEGORIES_MAP,
  MERAK_ENTRIES,
  MERAK_SOURCES,
  filterMerakArchiveEntries
} from '../src/data/merakData';
import { PHENOMENA_TERMS, searchPhenomenaTerms } from '../src/data/phenomenaData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../src/data/psychiatryAZ/expandedAZRouteIndex';
import {
  EXISTING20_DEEPENING_ADDENDA,
  RARE25_CANDIDATE_CONCEPTS,
  getExisting20ForAzSlug,
  getExisting20ForMerakId,
  getExisting20ForPhenomenaId,
  parseRare25CandidateFromTarget
} from '../src/data/psychopediaAddendumData';
import { hasFilterOrWorkspaceQuery } from '../src/utils/workspaceQuery';
import { getRoutePath, getSeoMetadataForRoute } from '../src/utils/seoConfig';

const ROOT = process.cwd();

test('Rare25 candidate dataset enforces exact 25 records, gate safety, and valid canonical overlaps', () => {
  assert.equal(RARE25_CANDIDATE_CONCEPTS.length, 25);

  const ids = new Set<string>();
  const slugsTr = new Set<string>();
  const slugsEn = new Set<string>();
  const allAzSlugsTr = new Set([
    ...COMMON_SYMPTOMS_DATA.map((s) => s.slug),
    ...EXPANDED_AZ_ROUTE_META_LIST.map((m) => m.slug)
  ]);

  for (const cand of RARE25_CANDIDATE_CONCEPTS) {
    assert.ok(!ids.has(cand.id), `Duplicate Rare25 id: ${cand.id}`);
    assert.ok(!slugsTr.has(cand.slugTr), `Duplicate Rare25 TR slug: ${cand.slugTr}`);
    assert.ok(!slugsEn.has(cand.slugEn), `Duplicate Rare25 EN slug: ${cand.slugEn}`);
    ids.add(cand.id);
    slugsTr.add(cand.slugTr);
    slugsEn.add(cand.slugEn);

    assert.ok(MERAK_CATEGORIES_MAP[cand.merakCategoryId], `Invalid category on ${cand.id}`);
    assert.equal(cand.editorialReviewStatus, 'pending_physician_review');
    assert.equal(cand.sourceVerified, false);
    assert.equal(cand.clinicalSignoff, false);
    assert.equal(cand.publishIndexable, false);
    assert.ok(cand.intro.tr.trim().length > 40);
    assert.ok(cand.intro.en.trim().length > 40);
    assert.ok(cand.clinicalDifferentialAndCaveatsTr.trim().length > 20);
    assert.ok(cand.clinicalNoteEn.trim().length > 15);
    assert.ok(cand.faqTr.length >= 2);
    assert.ok(cand.faqEn.length >= 1);
    assert.ok(cand.searchIntentsTr.length >= 2);
    assert.ok(cand.searchIntentsEn.length >= 2);
    assert.ok(cand.references.length >= 1);

    if (cand.canonicalOverlapAz) {
      assert.ok(
        allAzSlugsTr.has(cand.canonicalOverlapAz.slugTr),
        `Invalid canonical A-Z overlap slug ${cand.canonicalOverlapAz.slugTr}`
      );
    }
  }

  // Verify the 3 mandatory canonical overlap slugs exist
  assert.ok(parseRare25CandidateFromTarget('candidate:task-paralysis')?.canonicalOverlapAz);
  assert.ok(parseRare25CandidateFromTarget('candidate:doomscrolling')?.canonicalOverlapAz);
  assert.ok(parseRare25CandidateFromTarget('candidate:cyberchondria')?.canonicalOverlapAz);
});

test('Existing20 addenda enforce non-overwriting guard and valid Merak / Phenomena / A-Z links', () => {
  assert.equal(EXISTING20_DEEPENING_ADDENDA.length, 20);

  const merakIds = new Set(MERAK_ENTRIES.map((e) => e.id));
  const phenomenaIds = new Set(PHENOMENA_TERMS.map((t) => t.id));
  const azSlugsTr = new Set([
    ...COMMON_SYMPTOMS_DATA.map((s) => s.slug),
    ...EXPANDED_AZ_ROUTE_META_LIST.map((m) => m.slug)
  ]);

  for (const item of EXISTING20_DEEPENING_ADDENDA) {
    assert.equal(item.doNotOverwriteExistingContent, true);
    assert.equal(item.requiresDirectSourceReview, true);
    assert.ok(item.proposedAddendumTr.trim().length > 40);
    assert.ok(item.proposedAddendumEn.trim().length > 40);

    for (const mid of item.merakIds) {
      assert.ok(merakIds.has(mid), `Unknown Merak ID ${mid} on ${item.conceptKey}`);
    }
    for (const pid of item.phenomenaIds) {
      assert.ok(phenomenaIds.has(pid), `Unknown Phenomena ID ${pid} on ${item.conceptKey}`);
    }
    for (const slug of item.azSlugsTr) {
      assert.ok(azSlugsTr.has(slug), `Unknown A-Z slug ${slug} on ${item.conceptKey}`);
    }
  }

  assert.ok(getExisting20ForMerakId('capgras'));
  assert.ok(getExisting20ForPhenomenaId('jamais-vu'));
  assert.ok(getExisting20ForAzSlug('sessiz-bpd-quiet-borderline-kavrami'));
});

test('Rare25 candidate query preview routes stay strictly noindex and clean-canonical', () => {
  assert.equal(getRoutePath('merak', undefined, 'candidate:limerence', 'tr'), '/merak');
  assert.equal(getRoutePath('merak', undefined, 'candidate:limerence', 'en'), '/en/curiosity');
  assert.equal(hasFilterOrWorkspaceQuery('merak', '?candidate=limerence'), true);

  const trMeta = getSeoMetadataForRoute({
    portal: 'merak',
    targetId: 'candidate:limerence',
    lang: 'tr'
  });
  assert.equal(trMeta.canonicalUrl, 'https://trpsikiyatri.com/merak');
});

test('Search normalization works for Turkish diacritics and plain-language queries across Merak & Phenomena', () => {
  const sleepTr = searchPhenomenaTerms('hipnagojik halüsinasyon', 'ALL', 'tr', 'asc');
  assert.ok(sleepTr.some((t) => t.id === 'hypnagogic-hallucination'));

  const sleepTrFolded = searchPhenomenaTerms('hipnagojik halusinasyon', 'ALL', 'tr', 'asc');
  assert.ok(sleepTrFolded.some((t) => t.id === 'hypnagogic-hallucination'));

  const brainZaps = searchPhenomenaTerms('brain zaps', 'ALL', 'en', 'asc');
  assert.equal(brainZaps.length, 1);

  const existing20QueryHit = filterMerakArchiveEntries({
    query: 'Yakınımın yerine başkası geçmiş',
    lang: 'tr'
  });
  assert.ok(existing20QueryHit.some((e) => e.id === 'capgras'));
});

test('SSR rendering covers Psychopedia Hub, Merak Discovery/Detail/Candidate, Phenomena, and A-Z without promo slop or lexicon wording', () => {
  const hubHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(PsychopediaPortalView, { onNavigatePortal: () => {} })
    )
  );
  assert.ok(hubHtml.includes('Psychopedia'));
  assert.equal(/lexicon/i.test(hubHtml), false);

  const merakDiscoveryHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(MerakPortalView, { onNavigatePortal: () => {} })
    )
  );
  assert.ok(merakDiscoveryHtml.includes('Güncel Kavramlar (Hekim İncelemesinde)'));
  assert.equal(merakDiscoveryHtml.includes('100 Kavramlık Arşive Git'), false);
  assert.equal(merakDiscoveryHtml.includes('Tüm Alanlar (100)'), false);

  const merakCapgrasHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(MerakPortalView, {
        initialTarget: 'capgras-sendromu',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(merakCapgrasHtml.includes('Klinik ve Ayırıcı Tanı Derinleştirmesi'));

  const candidateHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(MerakPortalView, {
        initialTarget: 'candidate:task-paralysis',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(candidateHtml.includes('Editoryal İnceleme Aşamasında'));
  assert.ok(candidateHtml.includes('Psikiyatri A–Z Kanonik Maddesi Mevcut'));
  assert.ok(candidateHtml.indexOf('<article') < candidateHtml.indexOf('data-psychopedia-mode="minimal"'));

  const phenomenaHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(PhenomenaView, { onNavigatePortal: () => {} })
    )
  );
  assert.ok(phenomenaHtml.includes('aria-expanded="false"'));
  assert.equal(/lexicon/i.test(phenomenaHtml), false);

  const azHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(PatientGuideView, {
        initialTab: 'symptoms',
        initialTarget: 'belirtiler/sessiz-bpd-quiet-borderline-kavrami',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(azHtml.includes('Klinik Derinleştirme Notu'));
  assert.ok(azHtml.indexOf('<article') < azHtml.indexOf('id="az-directory-section"'));

  const azOverlapHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(PatientGuideView, {
        initialTab: 'symptoms',
        initialTarget: 'belirtiler/dehb-gorev-felci-task-paralysis',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(azOverlapHtml.includes('İlgili Merak Kavramları'));
  assert.ok(azOverlapHtml.includes('Göreve Başlayamama (Task Paralysis)'));
  const rare25StandaloneHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(MerakPortalView, {
        initialTarget: 'limerence',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(rare25StandaloneHtml.includes('Geliştiriliyor'));
  assert.ok(rare25StandaloneHtml.indexOf('<article') < rare25StandaloneHtml.indexOf('data-psychopedia-mode="minimal"'));

  const phenomenaStandaloneHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(PhenomenaView, {
        initialTarget: 'ipseity-disturbance',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(phenomenaStandaloneHtml.includes('Ipseity Disturbance'));
  assert.ok(
    phenomenaStandaloneHtml.includes('Source-mapped · Pending Physician Review') ||
      phenomenaStandaloneHtml.includes('Under Development')
  );
});

test('Preserved baseline datasets and expanded SEO route count remain intact', () => {
  assert.equal(MERAK_ENTRIES.length, 100);
  assert.equal(MERAK_SOURCES.length, 62);
  assert.equal(PHENOMENA_TERMS.length, 80);

  const seoRoutes = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/seo-routes.json'), 'utf8'));
  assert.equal(seoRoutes.counts.indexableTotal, 2722);
  assert.equal(Object.keys(seoRoutes.routes).length, 2722);
  assert.ok(seoRoutes.routes['/merak/limerence']);
  assert.ok(seoRoutes.routes['/en/curiosity/limerence']);
  assert.equal(Boolean(seoRoutes.routes['/merak/task-paralysis']), false);
});
