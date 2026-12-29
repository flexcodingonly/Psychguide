import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  PRODUCTION_DOMAIN,
  getSeoMetadataForRoute,
  resolveRouteFromPath
} from '../src/utils/seoConfig';
import {
  OFFICIAL_SOCIAL_PROFILES,
  getOrganizationSameAs,
  getPersonSameAs
} from '../src/utils/socialConfig';
import { SocialNetworkCard } from '../src/components/SocialNetworkCard';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { ContactView } from '../src/components/ContactView';
import { AboutStudioView } from '../src/components/AboutStudioView';

const ROOT = process.cwd();

function extractGraph(html: string): Array<Record<string, unknown>> {
  const m = html.match(
    /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i
  );
  assert.ok(m, 'Expected #static-seo-jsonld script tag in HTML');
  const parsed = JSON.parse(m[1]) as { '@context'?: string; '@graph'?: Array<Record<string, unknown>> };
  assert.equal(parsed['@context'], 'https://schema.org');
  assert.ok(Array.isArray(parsed['@graph']), 'Expected JSON-LD @graph array');
  return parsed['@graph'];
}

test('socialConfig enforces exact handles, verified Organization.sameAs, and empty unverified Person.sameAs', () => {
  const xProfile = OFFICIAL_SOCIAL_PROFILES.find((p) => p.id === 'x');
  assert.equal(xProfile?.url, 'https://x.com/TRPsychLabs');
  assert.equal(xProfile?.includeInOrganizationSameAs, false);

  const linkedinProfile = OFFICIAL_SOCIAL_PROFILES.find((p) => p.id === 'linkedin');
  assert.equal(linkedinProfile?.url, 'https://tr.linkedin.com/in/trpsikiyatri-b221b7459');
  assert.equal(linkedinProfile?.includeInPersonSameAs, false);
  assert.equal(linkedinProfile?.includeInOrganizationSameAs, false);

  const orgSameAs = getOrganizationSameAs(PRODUCTION_DOMAIN);
  assert.deepEqual(orgSameAs, [
    'https://psikiyatri.io/',
    'https://www.youtube.com/channel/UCSzC1ohghaVG8XOKkSNo7nw',
    'https://medium.com/@Trpsikiyatri',
    'https://substack.com/@trpsikiyatri',
    'https://bsky.app/profile/trpsych.bsky.social'
  ]);

  // Link aggregators and unverified profiles must stay out of sameAs
  for (const excluded of [
    'https://linktr.ee/Trpsikiyatri',
    'https://trpsikiyatri.carrd.co',
    'https://psikiyatri.taplink.ws',
    'https://solo.to/trpsychlabs',
    'https://creatorlanehq.com/l/aysawq8',
    'https://x.com/TRPsychLabs',
    'https://tr.linkedin.com/in/trpsikiyatri-b221b7459'
  ]) {
    assert.equal(orgSameAs.includes(excluded), false, `${excluded} must not be stuffed into Organization.sameAs`);
  }

  assert.deepEqual(getPersonSameAs(), []);
});

test('static index.html and dynamic seoConfig.ts produce consistent Organization & Person @id and sameAs', () => {
  const indexHtml = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf-8');
  assert.equal(indexHtml.includes('TRPscyhLabs'), false, 'X handle must never be misspelled as TRPscyhLabs');

  const staticGraph = extractGraph(indexHtml);
  const staticOrg = staticGraph.find((n) => n['@type'] === 'Organization');
  const staticPerson = staticGraph.find((n) => n['@type'] === 'Person');
  const staticWebSite = staticGraph.find((n) => n['@type'] === 'WebSite');

  assert.equal(staticOrg?.['@id'], 'https://trpsikiyatri.com/#organization');
  assert.equal(staticPerson?.['@id'], 'https://trpsikiyatri.com/#author');
  assert.deepEqual(staticOrg?.sameAs, getOrganizationSameAs('https://trpsikiyatri.com'));
  assert.equal(staticPerson?.sameAs, undefined, 'Unverified LinkedIn must not be added to Person.sameAs');
  assert.deepEqual(staticWebSite?.publisher, { '@id': 'https://trpsikiyatri.com/#organization' });
  assert.deepEqual(staticWebSite?.creator, { '@id': 'https://trpsikiyatri.com/#author' });

  for (const routePath of ['/', '/en', '/hakkinda', '/en/about', '/iletisim', '/en/contact', '/klinik/tanilar/mdd']) {
    const resolved = resolveRouteFromPath(routePath);
    const seo = getSeoMetadataForRoute(resolved);
    const dynGraph = (seo.jsonLd as { '@graph': Array<Record<string, unknown>> })['@graph'];
    const dynOrg = dynGraph.find((n) => n['@type'] === 'Organization');
    const dynPerson = dynGraph.find((n) => n['@type'] === 'Person');
    const dynWebSite = dynGraph.find((n) => n['@type'] === 'WebSite');

    assert.equal(dynOrg?.['@id'], 'https://trpsikiyatri.com/#organization', routePath);
    assert.deepEqual(dynOrg?.sameAs, staticOrg?.sameAs, `${routePath} dynamic Organization.sameAs must match static`);
    assert.equal(dynPerson?.['@id'], 'https://trpsikiyatri.com/#author', routePath);
    assert.equal(dynPerson?.sameAs, undefined, `${routePath} Person.sameAs must stay empty`);
    assert.deepEqual(dynWebSite?.publisher, { '@id': 'https://trpsikiyatri.com/#organization' }, routePath);
    assert.deepEqual(dynWebSite?.creator, { '@id': 'https://trpsikiyatri.com/#author' }, routePath);
  }
});

test('SocialNetworkCard, ContactView, and AboutStudioView expose accessible official links with visible names and SVG icons', () => {
  const trContactHtml = renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { initialLanguage: 'tr' },
      React.createElement(ContactView, { onNavigatePortal: () => {} })
    )
  );
  const enContactHtml = renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { initialLanguage: 'en' },
      React.createElement(ContactView, { onNavigatePortal: () => {} })
    )
  );
  const enSocialHtml = renderToStaticMarkup(React.createElement(SocialNetworkCard, { isEn: true }));
  const trAboutHtml = renderToStaticMarkup(
    React.createElement(
      LanguageProvider,
      { initialLanguage: 'tr' },
      React.createElement(AboutStudioView, { onNavigatePortal: () => {} })
    )
  );

  for (const profile of OFFICIAL_SOCIAL_PROFILES) {
    assert.ok(trContactHtml.includes(profile.url), `TR Contact missing ${profile.url}`);
    assert.ok(enContactHtml.includes(profile.url), `EN Contact missing ${profile.url}`);
    assert.ok(enSocialHtml.includes(profile.name), `Card missing platform name ${profile.name}`);
  }
  assert.ok(enSocialHtml.includes('<svg'), 'Social tabs must include visible SVG logos before click');
  assert.equal(trContactHtml.includes('TRPscyhLabs'), false);
  assert.ok(trAboutHtml.includes('/iletisim#open-network'), 'About page must link directly to Contact social hub');
});

test('prerendered dist HTML includes valid Organization/Person JSON-LD and raw HTML contact channels', () => {
  const distDir = path.resolve(ROOT, 'dist');
  if (!fs.existsSync(distDir)) return;

  const targetPaths = [
    '/',
    '/en',
    '/hakkinda',
    '/en/about',
    '/iletisim',
    '/en/contact',
    '/klinik/tanilar/mdd',
    '/en/clinical/disorders/mdd'
  ];

  for (const routePath of targetPaths) {
    const filePath =
      routePath === '/' ? path.resolve(distDir, 'index.html') : path.resolve(distDir, routePath.replace(/^\/+/, ''), 'index.html');
    assert.equal(fs.existsSync(filePath), true, `Expected prerendered HTML for ${routePath}`);
    const html = fs.readFileSync(filePath, 'utf-8');
    assert.equal(html.includes('TRPscyhLabs'), false, `${routePath} must not contain misspelled X handle`);

    const graph = extractGraph(html);
    const org = graph.find((n) => n['@type'] === 'Organization');
    const person = graph.find((n) => n['@type'] === 'Person');
    assert.equal(org?.['@id'], 'https://trpsikiyatri.com/#organization', routePath);
    assert.equal(person?.['@id'], 'https://trpsikiyatri.com/#author', routePath);
    assert.deepEqual(org?.sameAs, getOrganizationSameAs('https://trpsikiyatri.com'), routePath);
    assert.equal(person?.sameAs, undefined, routePath);

    if (routePath === '/iletisim' || routePath === '/en/contact') {
      assert.ok(html.includes('id="open-network"'), `${routePath} raw HTML must include #open-network section`);
      for (const profile of OFFICIAL_SOCIAL_PROFILES) {
        assert.ok(html.includes(`href="${profile.url}"`), `${routePath} raw HTML must include ${profile.url}`);
      }
    }
  }
});
