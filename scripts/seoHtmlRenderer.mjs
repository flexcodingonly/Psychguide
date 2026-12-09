// scripts/seoHtmlRenderer.mjs
// Shared HTML SEO metadata + semantic #root snapshot renderer used by server.ts,
// scripts/prerender-dist.mjs, and scripts/build-cpanel.ts.

/**
 * @typedef {Object} PrerenderLink
 * @property {string} label
 * @property {string} href
 */

/**
 * @typedef {Object} SerializedSeoRoute
 * @property {string} path
 * @property {'tr' | 'en'} lang
 * @property {string} cluster
 * @property {string} title
 * @property {string} description
 * @property {string} canonicalUrl
 * @property {string} ogType
 * @property {'tr_TR' | 'en_US'} ogLocale
 * @property {boolean} noIndex
 * @property {{ tr: string; en: string; xDefault: string }=} alternateUrls
 * @property {string} h1
 * @property {string} lead
 * @property {string[]} bullets
 * @property {PrerenderLink[]} relatedLinks
 * @property {Array<{ name: string; url: string }>} breadcrumbs
 * @property {Record<string, unknown>=} jsonLd
 */

/**
 * @param {string} str
 * @returns {string}
 */
export function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * @param {string} str
 * @returns {string}
 */
export function escapeHtmlText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * @param {SerializedSeoRoute} route
 * @param {string} primaryDomain
 * @param {boolean} [is404=false]
 * @returns {string}
 */
export function buildSemanticSnapshot(route, primaryDomain, is404 = false) {
  const isEn = route.lang === 'en';
  const altTrPath = route.alternateUrls?.tr
    ? route.alternateUrls.tr.replace(primaryDomain, '') || '/'
    : '/';
  const altEnPath = route.alternateUrls?.en
    ? route.alternateUrls.en.replace(primaryDomain, '') || '/en'
    : '/en';

  const navLinks = isEn
    ? [
        { label: 'Home', href: '/en' },
        { label: 'Psychiatry for Everyone', href: '/en/everyone' },
        { label: 'Psychiatry A–Z', href: '/en/everyone/symptoms' },
        { label: 'Clinical Portal', href: '/en/clinical' },
        { label: 'Psychodynamic', href: '/en/psychodynamic' },
        { label: '3D Lab', href: '/en/experimental' },
        { label: 'About (TRPsych Labs)', href: '/en/about' },
        { label: 'Contact', href: '/en/contact' },
        { label: 'Türkçe', href: altTrPath }
      ]
    : [
        { label: 'Ana Sayfa', href: '/' },
        { label: 'Herkes İçin Psikiyatri', href: '/bireysel' },
        { label: 'Psikiyatri A–Z', href: '/bireysel/belirtiler' },
        { label: 'Klinik Portal', href: '/klinik' },
        { label: 'Psikodinamik', href: '/psikodinamik' },
        { label: '3D Laboratuvar', href: '/deneysel' },
        { label: 'Hakkında (TRPsych Labs)', href: '/hakkinda' },
        { label: 'İletişim', href: '/iletisim' },
        { label: 'English', href: altEnPath }
      ];

  const bulletsHtml =
    Array.isArray(route.bullets) && route.bullets.length > 0
      ? `<section><h2>${isEn ? 'Key Clinical & Educational Points' : 'Öne Çıkan Klinik ve Eğitici Noktalar'}</h2><ul>${route.bullets
          .map((b) => `<li>${escapeHtmlText(b)}</li>`)
          .join('')}</ul></section>`
      : '';

  const relatedHtml =
    Array.isArray(route.relatedLinks) && route.relatedLinks.length > 0
      ? `<section><h2>${isEn ? 'Related Guides & Resources' : 'İlgili Rehberler ve Kaynaklar'}</h2><ul>${route.relatedLinks
          .map((l) => `<li><a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a></li>`)
          .join('')}</ul></section>`
      : '';

  const disclaimer = isEn
    ? 'Independent physician-led scientific and educational reference curated by Dr. Mehmet Doğuş Sönmez (TRPsych Labs). Not intended for individual diagnosis, prescribing, or emergency medical care. Emergencies: 988 (US/Canada), 112 (EU/Turkey), 999 (UK).'
    : 'Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız bilimsel ve eğitici başvuru platformudur. Bireysel tanı, reçete veya acil müdahale yerine geçmez. Acil durumlar: 112.';

  return `
      <header style="max-width:1120px;margin:0 auto;padding:24px 20px;border-bottom:1px solid #D5DEE7;">
        <strong>TRPsikiyatri</strong> · <span>psikiyatri.io · TRPsych Labs</span>
        <nav aria-label="${isEn ? 'Primary Navigation' : 'Ana Menü'}" style="margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;">
          ${navLinks.map((n) => `<a href="${escapeHtmlAttr(n.href)}">${escapeHtmlText(n.label)}</a>`).join('')}
        </nav>
      </header>
      <main style="max-width:1120px;margin:0 auto;padding:32px 20px;">
        <h1>${escapeHtmlText(route.h1)}</h1>
        <p>${escapeHtmlText(route.lead)}</p>
        ${bulletsHtml}
        ${relatedHtml}
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #D5DEE7;font-size:13px;color:#4E616E;">
          <p>${escapeHtmlText(disclaimer)}</p>
          <nav aria-label="${isEn ? 'Footer Links' : 'Alt Bilgi Bağlantıları'}" style="margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;">
            <a href="${isEn ? '/en/about' : '/hakkinda'}">${isEn ? 'About · TRPsych Labs' : 'Hakkında · TRPsych Labs'}</a>
            <a href="${isEn ? '/en/contact' : '/iletisim'}">${isEn ? 'Contact & Editorial Feedback' : 'İletişim & Editöryal Geri Bildirim'}</a>
            <a href="${isEn ? '/en/everyone/emergency' : '/bireysel/acil-durumlar'}">${isEn ? 'Crisis Support Helplines' : 'Acil Destek Hatları'}</a>
            <a href="/llms.txt">llms.txt</a>
          </nav>
          ${is404 ? `<p style="margin-top:10px;"><a href="${isEn ? '/en' : '/'}">${isEn ? 'Return to TRPsikiyatri Home' : 'TRPsikiyatri Ana Sayfasına Dön'}</a></p>` : ''}
        </footer>
      </main>`;
}

/**
 * @param {string} templateHtml
 * @param {SerializedSeoRoute} route
 * @param {string} primaryDomain
 * @param {boolean} [is404=false]
 * @returns {string}
 */
export function renderStaticRouteHtml(templateHtml, route, primaryDomain, is404 = false) {
  let html = templateHtml;
  const safeTitleText = escapeHtmlText(route.title);
  const safeTitleAttr = escapeHtmlAttr(route.title);
  const safeDescAttr = escapeHtmlAttr(route.description);
  const safeUrlAttr = escapeHtmlAttr(route.canonicalUrl || `${primaryDomain}${route.path}`);
  const robotsContent =
    is404 || route.noIndex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  html = html.replace(/<html\s+lang=["'][^"']*["']/i, `<html lang="${route.lang}"`);
  html = html.replace(/<title>.*?<\/title>/is, () => `<title>${safeTitleText}</title>`);
  html = html.replace(
    /<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+name=["']robots["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="robots" content="${robotsContent}" />`
  );

  if (is404) {
    // 404 responses must not emit misleading homepage canonical or hreflang tags
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, '');
    html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["'][^"']+["'][^>]*>\s*/gi, '');
  } else {
    const safeTrAlt = escapeHtmlAttr(route.alternateUrls?.tr || `${primaryDomain}/`);
    const safeEnAlt = escapeHtmlAttr(route.alternateUrls?.en || `${primaryDomain}/en`);
    const safeXDef = escapeHtmlAttr(route.alternateUrls?.xDefault || `${primaryDomain}/`);

    html = html.replace(
      /<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/is,
      () => `<link rel="canonical" href="${safeUrlAttr}" />`
    );
    html = html.replace(
      /<link\s+rel=["']alternate["']\s+hreflang=["']tr["']\s+href=["'].*?["']\s*\/?>/is,
      () => `<link rel="alternate" hreflang="tr" href="${safeTrAlt}" />`
    );
    html = html.replace(
      /<link\s+rel=["']alternate["']\s+hreflang=["']en["']\s+href=["'].*?["']\s*\/?>/is,
      () => `<link rel="alternate" hreflang="en" href="${safeEnAlt}" />`
    );
    html = html.replace(
      /<link\s+rel=["']alternate["']\s+hreflang=["']x-default["']\s+href=["'].*?["']\s*\/?>/is,
      () => `<link rel="alternate" hreflang="x-default" href="${safeXDef}" />`
    );
  }

  html = html.replace(
    /<meta\s+property=["']og:locale["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:locale" content="${route.ogLocale}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:locale:alternate["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:locale:alternate" content="${route.lang === 'en' ? 'tr_TR' : 'en_US'}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:type["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:type" content="${escapeHtmlAttr(route.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta property="og:url" content="${safeUrlAttr}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/is,
    () => `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  if (!is404 && !route.noIndex && route.jsonLd && route.path !== '/') {
    const safeJsonLd = JSON.stringify(route.jsonLd).replace(/</g, '\\u003c');
    html = html.replace(
      /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      () => `<script id="static-seo-jsonld" type="application/ld+json">${safeJsonLd}</script>`
    );
  } else if (is404 || route.noIndex) {
    html = html.replace(
      /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i,
      ''
    );
  }

  // Replace semantic #root snapshot for every non-home route and all 404 pages.
  // Keep original homepage TR snapshot intact when route.path === '/' && !is404.
  if (route.path !== '/' || is404) {
    const snapshot = buildSemanticSnapshot(route, primaryDomain, is404);
    const markerRegex = /<!--\s*SEO_SNAPSHOT_START\s*-->[\s\S]*?<!--\s*SEO_SNAPSHOT_END\s*-->/i;
    const rootFallbackRegex = /<div id="root">[\s\S]*?<\/div>\s*(?=(?:<script\b|<\/body>))/i;

    let replaced = html;
    if (markerRegex.test(html)) {
      replaced = html.replace(
        markerRegex,
        () => `<!-- SEO_SNAPSHOT_START -->${snapshot}\n      <!-- SEO_SNAPSHOT_END -->`
      );
    } else if (rootFallbackRegex.test(html)) {
      replaced = html.replace(
        rootFallbackRegex,
        () => `<div id="root">\n      <!-- SEO_SNAPSHOT_START -->${snapshot}\n      <!-- SEO_SNAPSHOT_END -->\n    </div>\n    `
      );
    } else {
      throw new Error(`[seoHtmlRenderer] Failed to locate #root snapshot container for route ${route.path}`);
    }

    if (replaced === html) {
      throw new Error(`[seoHtmlRenderer] Snapshot replacement produced no change for route ${route.path}`);
    }
    html = replaced;
  }

  return html;
}

/**
 * @param {string} primaryDomain
 * @param {string} [cleanPath='/404']
 * @param {'tr' | 'en'} [lang='tr']
 * @returns {SerializedSeoRoute}
 */
export function buildNotFoundRouteSpec(primaryDomain, cleanPath = '/404', lang = 'tr') {
  if (lang === 'en') {
    return {
      path: cleanPath,
      lang: 'en',
      cluster: 'not_found',
      title: 'Page Not Found (404) | TRPsikiyatri',
      description: 'The requested psychiatry guide or clinical reference page could not be found on TRPsikiyatri.',
      canonicalUrl: `${primaryDomain}${cleanPath}`,
      ogType: 'website',
      ogLocale: 'en_US',
      noIndex: true,
      h1: 'Page Not Found (404)',
      lead: 'The psychiatry guide, medication monograph, or clinical page you requested could not be found.',
      bullets: [],
      relatedLinks: [
        { label: 'TRPsikiyatri Home (EN)', href: '/en' },
        { label: 'TRPsikiyatri Ana Sayfa (TR)', href: '/' },
        { label: 'Psychiatry A–Z', href: '/en/everyone/symptoms' },
        { label: 'Clinical Portal', href: '/en/clinical' }
      ],
      breadcrumbs: []
    };
  }

  return {
    path: cleanPath,
    lang: 'tr',
    cluster: 'not_found',
    title: 'Sayfa Bulunamadı (404) | TRPsikiyatri',
    description: 'Aradığınız psikiyatri rehberi veya klinik başvuru sayfası TRPsikiyatri üzerinde bulunamadı.',
    canonicalUrl: `${primaryDomain}${cleanPath}`,
    ogType: 'website',
    ogLocale: 'tr_TR',
    noIndex: true,
    h1: 'Sayfa Bulunamadı (404)',
    lead: 'Aradığınız psikiyatri rehberi, ilaç monografı veya klinik başvuru sayfası bulunamadı.',
    bullets: [],
    relatedLinks: [
      { label: 'TRPsikiyatri Ana Sayfa (TR)', href: '/' },
      { label: 'TRPsikiyatri Home (EN)', href: '/en' },
      { label: 'Belirtiler & Psikiyatri A–Z', href: '/bireysel/belirtiler' },
      { label: 'Klinik Portal', href: '/klinik' }
    ],
    breadcrumbs: []
  };
}
