import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { EvidenceHubView } from '../src/components/EvidenceHubView';
import { ResearchHubView } from '../src/components/ResearchHubView';
import { EvidenceConstellationView } from '../src/components/EvidenceConstellationView';
import {
  PsychopediaDisplay,
  getPsychopediaDisplayMode
} from '../src/components/PsychopediaDisplay';
import { PatientGuideView } from '../src/components/PatientGuideView';
import { MerakPortalView } from '../src/components/MerakPortalView';

const ROOT = process.cwd();

test('Academix Hub presents unified search, exactly 3 primary choices, and 1 subtle A-Z directory link', () => {
  for (const lang of ['tr', 'en'] as const) {
    const isEn = lang === 'en';
    const html = ReactDOMServer.renderToStaticMarkup(
      React.createElement(
        LanguageProvider,
        { lang, setLanguage: () => {} },
        React.createElement(EvidenceHubView, {
          onNavigatePortal: () => {},
          onOpenPrescribingMedication: () => {}
        })
      )
    );
    assert.ok(html.includes('type="search"'));
    assert.ok(html.includes(isEn ? 'Guidelines' : 'Kılavuzlar'));
    assert.ok(html.includes(isEn ? 'Research Library' : 'Araştırma Kütüphanesi'));
    assert.ok(html.includes(isEn ? 'Evidence' : 'Kanıt'));
    assert.equal(html.includes('>04<'), false);
    assert.ok(html.includes(isEn ? 'A–Z Academic Index' : 'A–Z Akademik Dizin'));
  }
});

test('Research Library renders unified search and compact filters for Study Type, Year, Clinical Area, and Source', () => {
  const html = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(ResearchHubView, {
        onNavigatePortal: () => {},
        onOpenPrescribingMedication: () => {}
      })
    )
  );
  assert.ok(html.includes('All Study Types'));
  assert.ok(html.includes('All Years'));
  assert.ok(html.includes('All Clinical Areas'));
  assert.ok(html.includes('All Sources'));
});

test('Evidence Constellation exposes accessible List and Graph modes and defaults to List on mobile viewports', () => {
  const html = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(EvidenceConstellationView, {
        initialNodeId: 'disorder:mdd',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(html.includes('aria-pressed='));
  assert.ok(html.includes('List'));
  assert.ok(html.includes('Graph'));

  const src = fs.readFileSync(path.join(ROOT, 'src/components/EvidenceConstellationView.tsx'), 'utf8');
  assert.match(src, /window\.innerWidth\s*<\s*768\s*\?\s*'list'\s*:\s*'graph'/);
});

test('PsychopediaDisplay enforces full / compact / minimal context policy and omits Lexicon', () => {
  assert.equal(getPsychopediaDisplayMode('homepage'), 'full');
  assert.equal(getPsychopediaDisplayMode('clinical_hub'), 'full');
  assert.equal(getPsychopediaDisplayMode('az_directory'), 'compact');
  assert.equal(getPsychopediaDisplayMode('merak_discovery'), 'compact');
  assert.equal(getPsychopediaDisplayMode('phenomena_directory'), 'compact');
  assert.equal(getPsychopediaDisplayMode('az_term_detail'), 'minimal');
  assert.equal(getPsychopediaDisplayMode('patient_disorder_detail'), 'minimal');
  assert.equal(getPsychopediaDisplayMode('merak_concept_detail'), 'minimal');

  const minimalHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(PsychopediaDisplay, {
        context: 'az_term_detail',
        active: 'az',
        tone: 'light',
        onNavigatePortal: () => {}
      })
    )
  );
  assert.ok(minimalHtml.includes('data-psychopedia-mode="minimal"'));
  assert.equal(minimalHtml.toLowerCase().includes('lexicon'), false);
});

test('Detail pages place article content before browsing directories and cap visible related links', () => {
  const symptomDetailHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'tr', setLanguage: () => {} },
      React.createElement(PatientGuideView, {
        initialTarget: 'belirtiler/anhedoni'
      })
    )
  );
  const articleIdx = symptomDetailHtml.indexOf('<article');
  const dirIdx = symptomDetailHtml.indexOf('id="az-directory-section"');
  assert.ok(articleIdx > 0);
  assert.ok(dirIdx > articleIdx);
  assert.ok(symptomDetailHtml.includes('data-psychopedia-mode="minimal"'));

  const merakDetailHtml = ReactDOMServer.renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { lang: 'en', setLanguage: () => {} },
      React.createElement(MerakPortalView, {
        initialTarget: 'capgras',
        onNavigatePortal: () => {}
      })
    )
  );
  const merakArticleIdx = merakDetailHtml.indexOf('<article');
  const merakPsychopediaIdx = merakDetailHtml.indexOf('data-psychopedia-mode="minimal"');
  assert.ok(merakArticleIdx > 0);
  assert.ok(merakPsychopediaIdx > merakArticleIdx);
});
