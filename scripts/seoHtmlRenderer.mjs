// scripts/seoHtmlRenderer.mjs
// Shared HTML SEO metadata + semantic #root snapshot renderer used by server.ts,
// scripts/prerender-dist.mjs, and scripts/build-cpanel.ts.

/**
 * @typedef {Object} PrerenderLink
 * @property {string} label
 * @property {string} href
 */

/**
 * @typedef {Object} SemanticSectionBlock
 * @property {string} heading
 * @property {string[]=} paragraphs
 * @property {'ul' | 'ol'=} listType
 * @property {string[]=} items
 * @property {Array<{ term: string; description: string }>=} definitionList
 */

/**
 * @typedef {Object} SemanticTableBlock
 * @property {string} caption
 * @property {string[]} headers
 * @property {string[][]} rows
 */

/**
 * @typedef {Object} SemanticWarningBlock
 * @property {string} title
 * @property {string[]} items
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
 * @property {Array<{ label: string; value: string }>=} summaryMeta
 * @property {string=} editorialNote
 * @property {SemanticWarningBlock[]=} warnings
 * @property {SemanticSectionBlock[]=} sections
 * @property {SemanticTableBlock[]=} tables
 * @property {string[]=} citations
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
        { label: 'Research Hub', href: '/en/research' },
        { label: 'Psychodynamic', href: '/en/psychodynamic' },
        { label: '3D Lab', href: '/en/experimental' },
        { label: 'About', href: '/en/about' },
        { label: 'Contact', href: '/en/contact' },
        { label: 'Terms and Privacy', href: '/en/terms' },
        { label: 'Türkçe', href: altTrPath }
      ]
    : [
        { label: 'Ana Sayfa', href: '/' },
        { label: 'Herkes İçin Psikiyatri', href: '/bireysel' },
        { label: 'Psikiyatri A–Z', href: '/bireysel/belirtiler' },
        { label: 'Klinik Portal', href: '/klinik' },
        { label: 'Araştırmalar', href: '/arastirmalar' },
        { label: 'Psikodinamik', href: '/psikodinamik' },
        { label: '3D Laboratuvar', href: '/deneysel' },
        { label: 'Hakkımızda', href: '/hakkinda' },
        { label: 'İletişim', href: '/iletisim' },
        { label: 'Kullanım Koşulları ve Gizlilik', href: '/kullanim-kosullari' },
        { label: 'English', href: altEnPath }
      ];

  const summaryMetaHtml =
    Array.isArray(route.summaryMeta) && route.summaryMeta.length > 0
      ? `<dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;padding:14px;background:#fff;border:1px solid #D5DEE7;border-radius:10px;margin:16px 0;">${route.summaryMeta
          .filter((m) => m && m.label && m.value)
          .map(
            (m) =>
              `<div><dt style="font-size:12px;font-weight:600;color:#4E616E;">${escapeHtmlText(m.label)}</dt><dd style="margin:2px 0 0;font-weight:600;color:#0F1C2E;">${escapeHtmlText(m.value)}</dd></div>`
          )
          .join('')}</dl>`
      : '';

  const editorialNoteHtml = route.editorialNote
    ? `<aside role="note" style="padding:12px 14px;background:#E9EEF3;border:1px solid #D5DEE7;border-radius:10px;margin:16px 0;font-size:14px;">${escapeHtmlText(route.editorialNote)}</aside>`
    : '';

  const warningsHtml =
    Array.isArray(route.warnings) && route.warnings.length > 0
      ? route.warnings
          .filter((w) => w && Array.isArray(w.items) && w.items.length > 0)
          .map(
            (w) =>
              `<section style="padding:14px;background:#fdf3f2;border:1px solid #ebcbc8;border-radius:10px;margin:16px 0;"><h2 style="margin-top:0;font-size:16px;color:#8c2d29;">${escapeHtmlText(w.title)}</h2><ul>${w.items
                .map((item) => `<li>${escapeHtmlText(item)}</li>`)
                .join('')}</ul></section>`
          )
          .join('')
      : '';

  const hasRichSections = Array.isArray(route.sections) && route.sections.length > 0;

  const bulletsHtml =
    !hasRichSections && Array.isArray(route.bullets) && route.bullets.length > 0
      ? `<section><h2>${isEn ? 'Key Clinical & Educational Points' : 'Öne Çıkan Klinik ve Eğitici Noktalar'}</h2><ul>${route.bullets
          .map((b) => `<li>${escapeHtmlText(b)}</li>`)
          .join('')}</ul></section>`
      : '';

  const sectionsHtml = hasRichSections
    ? route.sections
        .map((sec) => {
          const paragraphs = Array.isArray(sec.paragraphs)
            ? sec.paragraphs.map((p) => `<p>${escapeHtmlText(p)}</p>`).join('')
            : '';
          const tag = sec.listType === 'ol' ? 'ol' : 'ul';
          const items =
            Array.isArray(sec.items) && sec.items.length > 0
              ? `<${tag}>${sec.items.map((it) => `<li>${escapeHtmlText(it)}</li>`).join('')}</${tag}>`
              : '';
          const defs =
            Array.isArray(sec.definitionList) && sec.definitionList.length > 0
              ? `<dl>${sec.definitionList
                  .map(
                    (d) =>
                      `<dt style="font-weight:600;margin-top:8px;">${escapeHtmlText(d.term)}</dt><dd style="margin-left:16px;">${escapeHtmlText(d.description)}</dd>`
                  )
                  .join('')}</dl>`
              : '';
          if (!paragraphs && !items && !defs) return '';
          return `<section style="margin:20px 0;"><h2>${escapeHtmlText(sec.heading)}</h2>${paragraphs}${items}${defs}</section>`;
        })
        .join('')
    : '';

  const tablesHtml =
    Array.isArray(route.tables) && route.tables.length > 0
      ? route.tables
          .filter((t) => t && Array.isArray(t.rows) && t.rows.length > 0)
          .map(
            (t) =>
              `<section style="margin:20px 0;overflow-x:auto;"><table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #D5DEE7;"><caption style="text-align:left;font-weight:700;margin-bottom:8px;">${escapeHtmlText(t.caption)}</caption><thead><tr style="background:#E9EEF3;">${t.headers
                .map(
                  (h) =>
                    `<th scope="col" style="padding:8px 10px;border:1px solid #D5DEE7;text-align:left;">${escapeHtmlText(h)}</th>`
                )
                .join('')}</tr></thead><tbody>${t.rows
                .map(
                  (row) =>
                    `<tr>${row
                      .map((cell) => `<td style="padding:8px 10px;border:1px solid #D5DEE7;vertical-align:top;">${escapeHtmlText(cell)}</td>`)
                      .join('')}</tr>`
                )
                .join('')}</tbody></table></section>`
          )
          .join('')
      : '';

  const citationsHtml =
    Array.isArray(route.citations) && route.citations.length > 0
      ? `<section style="margin:20px 0;"><h2>${isEn ? 'Scientific References & Guidelines' : 'Bilimsel Kaynakça ve Kılavuzlar'}</h2><ol>${route.citations
          .map((c) => `<li>${escapeHtmlText(c)}</li>`)
          .join('')}</ol></section>`
      : '';

  const relatedHtml =
    Array.isArray(route.relatedLinks) && route.relatedLinks.length > 0
      ? `<section><h2>${isEn ? 'Related Guides & Resources' : 'İlgili Rehberler ve Kaynaklar'}</h2><ul>${route.relatedLinks
          .map((l) => `<li><a href="${escapeHtmlAttr(l.href)}">${escapeHtmlText(l.label)}</a></li>`)
          .join('')}</ul></section>`
      : '';

  const disclaimer = isEn
    ? 'Independent physician-led scientific and educational reference curated by Dr. Mehmet Doğuş Sönmez — Medical Doctor Working in Psychiatry (TRPsych Labs). Not intended for individual diagnosis, prescribing, or emergency medical care. Emergencies: 112 (Turkey/EU), 999 (UK), 911 (US/Canada). Crisis helplines: 988 (US/Canada), NHS 111 (UK), 115 YEDAM (Turkey addiction counseling). Public hospital appointments (Turkey): 182 MHRS.'
    : 'Psikiyatri Doktoru Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından yürütülen bağımsız bilimsel ve eğitici başvuru platformudur. Bireysel tanı, reçete, randevu veya acil müdahale yerine geçmez. Acil durumlar: 112 · Bağımlılık danışma: 115 YEDAM · Kamu hastanesi randevu: 182 MHRS.';

  const isContactRoute = route.path === '/iletisim' || route.path === '/en/contact';
  const contactChannelsHtml = isContactRoute
    ? `<section id="open-network" style="margin:24px 0;padding:18px;background:#0B1018;color:#F4F4F5;border:1px solid #1E293B;border-radius:16px;"><h2 style="margin-top:0;color:#fff;">${isEn ? 'TRPsych Labs / Open Network — Official Channels' : 'TRPsych Labs / Açık Ağ — Resmî Platformlar'}</h2><ul style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;list-style:none;padding:0;margin:12px 0 0;">${[
        ['LinkedIn', 'https://tr.linkedin.com/in/trpsikiyatri-b221b7459'],
        ['YouTube', 'https://www.youtube.com/channel/UCSzC1ohghaVG8XOKkSNo7nw'],
        ['Medium', 'https://medium.com/@Trpsikiyatri'],
        ['Substack', 'https://substack.com/@trpsikiyatri'],
        ['X', 'https://x.com/TRPsychLabs'],
        ['Bluesky', 'https://bsky.app/profile/trpsych.bsky.social'],
        ['Linktree', 'https://linktr.ee/Trpsikiyatri'],
        ['Carrd', 'https://trpsikiyatri.carrd.co'],
        ['Taplink', 'https://psikiyatri.taplink.ws'],
        ['Solo.to', 'https://solo.to/trpsychlabs'],
        ['Creator Lane', 'https://creatorlanehq.com/l/aysawq8']
      ]
        .map(
          ([label, url]) =>
            `<li><a href="${escapeHtmlAttr(url)}" target="_blank" rel="noopener noreferrer" style="color:#9AB4CE;text-decoration:none;font-weight:600;">${escapeHtmlText(label)}</a></li>`
        )
        .join('')}</ul></section>`
    : '';

  return `
      <header style="box-sizing:border-box;max-width:1120px;margin:0 auto;padding:24px 20px;border-bottom:1px solid #D5DEE7;font-size:15px;line-height:1.5;">
        <strong style="font-size:16px;">TRPsikiyatri</strong> · <span>trpsikiyatri.com · psikiyatri.io · TRPsych Labs</span>
        <nav aria-label="${isEn ? 'Primary Navigation' : 'Ana Menü'}" style="margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;line-height:1.5;">
          ${navLinks.map((n) => `<a href="${escapeHtmlAttr(n.href)}">${escapeHtmlText(n.label)}</a>`).join('')}
        </nav>
      </header>
      <main style="box-sizing:border-box;max-width:1120px;margin:0 auto;padding:32px 20px;line-height:1.6;">
        <article>
          <h1>${escapeHtmlText(route.h1)}</h1>
          <p>${escapeHtmlText(route.lead)}</p>
          ${summaryMetaHtml}
          ${editorialNoteHtml}
          ${bulletsHtml}
          ${warningsHtml}
          ${sectionsHtml}
          ${tablesHtml}
          ${citationsHtml}
          ${contactChannelsHtml}
          ${relatedHtml}
        </article>
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #D5DEE7;font-size:13px;color:#4E616E;">
          <p>${escapeHtmlText(disclaimer)}</p>
          ${!is404 && route.dateModified ? `<p style="margin-top:6px;">${isEn ? 'Last content update:' : 'Son içerik güncellemesi:'} <time datetime="${escapeHtmlAttr(route.dateModified)}">${escapeHtmlText(route.dateModified)}</time></p>` : ''}
          <nav aria-label="${isEn ? 'Footer Links' : 'Alt Bilgi Bağlantıları'}" style="margin-top:8px;display:flex;gap:14px;flex-wrap:wrap;">
            <a href="${isEn ? '/en/about' : '/hakkinda'}">${isEn ? 'About' : 'Hakkımızda'}</a>
            <a href="${isEn ? '/en/evidence-hub' : '/kanit-merkezi'}">${isEn ? 'Academix Hub' : 'Academix Hub'}</a>
            <a href="${isEn ? '/en/resources' : '/kaynaklar'}">${isEn ? 'Academic references' : 'Akademik kaynaklar'}</a>
            <a href="${isEn ? '/en/research' : '/arastirmalar'}">${isEn ? 'Editorial methodology' : 'Editoryal metodoloji'}</a>
            <a href="${isEn ? '/en/terms' : '/kullanim-kosullari'}">${isEn ? 'Terms and Privacy' : 'Kullanım Koşulları ve Gizlilik'}</a>
            <a href="${isEn ? '/en/contact' : '/iletisim'}">${isEn ? 'Contact' : 'İletişim'}</a>
            <a href="mailto:dogussonmez@trpsikiyatri.com">dogussonmez@trpsikiyatri.com</a>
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
    html = html.replace(/<link\s+rel=["']alternate["']\s+type=["']application\/rss\+xml["'][^>]*>\s*/gi, '');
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
  } else if (!is404 && !route.noIndex && route.path === '/') {
    html = html.replace(
      /<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i,
      (fullMatch, rawJson) => {
        try {
          const parsed = JSON.parse(rawJson);
          if (Array.isArray(parsed['@graph'])) {
            for (const node of parsed['@graph']) {
              if (!node || typeof node !== 'object') continue;
              const typeVal = node['@type'];
              const isWebPageNode =
                typeVal === 'WebPage' ||
                typeVal === 'MedicalWebPage' ||
                typeVal === 'Article' ||
                (typeof node['@id'] === 'string' && node['@id'].endsWith('#webpage'));
              if (isWebPageNode) {
                if (route.dateModified) {
                  node.dateModified = route.dateModified;
                } else {
                  delete node.dateModified;
                }
              }
            }
          }
          const safeJsonLd = JSON.stringify(parsed).replace(/</g, '\\u003c');
          return `<script id="static-seo-jsonld" type="application/ld+json">${safeJsonLd}</script>`;
        } catch {
          return fullMatch;
        }
      }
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

/**
 * Render clean token-efficient Markdown for agents requesting `Accept: text/markdown`.
 * @param {SerializedSeoRoute} route
 * @param {string} primaryDomain
 * @param {boolean} [is404=false]
 * @returns {string}
 */
export function renderRouteMarkdown(route, primaryDomain, is404 = false) {
  const isEn = route.lang === 'en';
  const lines = [];
  const escapePipe = (val) => String(val || '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
  const absUrl = (href) => {
    if (!href) return primaryDomain;
    if (/^https?:\/\//i.test(href)) return href;
    return `${primaryDomain}${href.startsWith('/') ? href : `/${href}`}`;
  };

  lines.push(`# ${route.h1 || route.title}`);
  lines.push('');
  lines.push(`> ${route.lead || route.description}`);
  lines.push('');
  if (!is404) {
    lines.push(`- **Canonical URL:** ${route.canonicalUrl || absUrl(route.path)}`);
  }
  lines.push(`- **Language:** ${isEn ? 'en-US' : 'tr-TR'}`);
  if (!is404 && route.dateModified) {
    lines.push(`- **${isEn ? 'Last content update' : 'Son içerik güncellemesi'}:** ${route.dateModified}`);
  }
  if (route.alternateUrls?.tr && route.alternateUrls?.en) {
    lines.push(`- **Alternates:** [Turkish](${route.alternateUrls.tr}) | [English](${route.alternateUrls.en})`);
  }
  lines.push('');

  if (Array.isArray(route.summaryMeta) && route.summaryMeta.length > 0) {
    lines.push(`## ${isEn ? 'Clinical Summary' : 'Klinik Özet'}`);
    for (const m of route.summaryMeta) {
      if (m?.label && m?.value) {
        lines.push(`- **${m.label}:** ${m.value}`);
      }
    }
    lines.push('');
  }

  if (route.editorialNote) {
    lines.push(`> **${isEn ? 'Editorial Note' : 'Editöryal Not'}:** ${route.editorialNote}`);
    lines.push('');
  }

  if (Array.isArray(route.warnings) && route.warnings.length > 0) {
    for (const w of route.warnings) {
      if (w?.items?.length) {
        lines.push(`## ${w.title}`);
        for (const item of w.items) lines.push(`- ${item}`);
        lines.push('');
      }
    }
  }

  const hasRichSections = Array.isArray(route.sections) && route.sections.length > 0;
  if (!hasRichSections && Array.isArray(route.bullets) && route.bullets.length > 0) {
    lines.push(`## ${isEn ? 'Key Clinical & Educational Points' : 'Öne Çıkan Klinik ve Eğitici Noktalar'}`);
    for (const b of route.bullets) lines.push(`- ${b}`);
    lines.push('');
  }

  if (hasRichSections) {
    for (const sec of route.sections) {
      lines.push(`## ${sec.heading}`);
      lines.push('');
      if (Array.isArray(sec.paragraphs)) {
        for (const p of sec.paragraphs) {
          lines.push(p);
          lines.push('');
        }
      }
      if (Array.isArray(sec.items) && sec.items.length > 0) {
        sec.items.forEach((it, idx) => {
          lines.push(sec.listType === 'ol' ? `${idx + 1}. ${it}` : `- ${it}`);
        });
        lines.push('');
      }
      if (Array.isArray(sec.definitionList) && sec.definitionList.length > 0) {
        for (const d of sec.definitionList) {
          lines.push(`- **${d.term}:** ${d.description}`);
        }
        lines.push('');
      }
    }
  }

  if (Array.isArray(route.tables) && route.tables.length > 0) {
    for (const t of route.tables) {
      if (!t?.headers?.length || !t?.rows?.length) continue;
      lines.push(`### ${t.caption}`);
      lines.push('');
      lines.push(`| ${t.headers.map(escapePipe).join(' | ')} |`);
      lines.push(`| ${t.headers.map(() => '---').join(' | ')} |`);
      for (const row of t.rows) {
        lines.push(`| ${row.map(escapePipe).join(' | ')} |`);
      }
      lines.push('');
    }
  }

  if (Array.isArray(route.citations) && route.citations.length > 0) {
    lines.push(`## ${isEn ? 'Scientific References & Guidelines' : 'Bilimsel Kaynakça ve Kılavuzlar'}`);
    route.citations.forEach((c, idx) => {
      lines.push(`${idx + 1}. ${c}`);
    });
    lines.push('');
  }

  if (Array.isArray(route.relatedLinks) && route.relatedLinks.length > 0) {
    lines.push(`## ${isEn ? 'Related Guides & Resources' : 'İlgili Rehberler ve Kaynaklar'}`);
    for (const l of route.relatedLinks) {
      lines.push(`- [${l.label}](${absUrl(l.href)})`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('');
  lines.push(
    isEn
      ? 'TRPsikiyatri (TRPsych Labs · Dr. Mehmet Doğuş Sönmez) — Independent educational reference only. Emergencies: 988 (US/CA), 112 (TR/EU), 999 (UK).'
      : 'TRPsikiyatri (TRPsych Labs · Dr. Mehmet Doğuş Sönmez) — Yalnızca bilimsel ve eğitici başvuru platformudur. Acil durumlar: 112 · Randevu: 182 MHRS · Danışma: 115 YEDAM.'
  );
  lines.push(
    isEn
      ? `- [About](${absUrl('/en/about')})\n- [Academic references](${absUrl('/en/resources')})\n- [Terms and Privacy](${absUrl('/en/terms')})\n- [Contact](${absUrl('/en/contact')}) · [dogussonmez@trpsikiyatri.com](mailto:dogussonmez@trpsikiyatri.com)\n- [AI Index (llms.txt)](${absUrl('/llms.txt')})`
      : `- [Hakkımızda](${absUrl('/hakkinda')})\n- [Akademik kaynaklar](${absUrl('/kaynaklar')})\n- [Kullanım Koşulları ve Gizlilik](${absUrl('/kullanim-kosullari')})\n- [İletişim](${absUrl('/iletisim')}) · [dogussonmez@trpsikiyatri.com](mailto:dogussonmez@trpsikiyatri.com)\n- [AI Index (llms.txt)](${absUrl('/llms.txt')})`
  );

  return `${lines.join('\n').trim()}\n`;
}
