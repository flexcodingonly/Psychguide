export function classifyRoute(pathname: string) {
  if (/^\/(?:merak|en\/curiosity)(?:\/|$)/.test(pathname)) return 'MERAK_ROUTE';
  if (/^\/(?:phenomena|en\/phenomena)(?:\/|$)/.test(pathname)) return 'PHENOMENA_ROUTE';
  if (/^\/(?:psychopedia|en\/psychopedia)(?:\/|$)/.test(pathname)) return 'PSYCHOPEDIA_ROUTE';
  if (/^\/(?:noropsikiyatri|en\/neuropsychiatry)(?:\/|$)/.test(pathname)) return 'NEUROPSYCHIATRY_ROUTE';
  if (/^\/(?:ilaclarin-psikiyatrik-yan-etkileri|en\/psychiatric-side-effects-of-medications)(?:\/|$)/.test(pathname)) return 'ADVERSE_EFFECTS_ROUTE';
  if (/^\/(?:klinik\/(?:hesaplayicilar|laboratuvar|sistemik-tip)|en\/clinical\/(?:medcalc|laboratory|systemic-medicine))$/.test(pathname)) return 'CLINICAL_EXPANSION_HUB';
  return undefined;
}

type AuditRow = {url:string; destinationKind:string; editorialReviewStatus:string;
  httpBuildAvailable:boolean; noIndex:boolean; sitemapIncluded:boolean};
export function checkCoverage(rows:AuditRow[], sitemap:Set<string>) {
  if (!sitemap.size) throw Error('Empty sitemap');
  const seen = new Set<string>();
  const missing:string[] = [], invalid:string[] = [];
  let pending = 0, unclassified = 0, disabled = 0;
  for (const r of rows) {
    if (r.destinationKind !== 'standalone') continue;
    if (!sitemap.has(r.url)) { if (r.sitemapIncluded || !r.noIndex) invalid.push(r.url); continue; }
    if (seen.has(r.url) || !r.sitemapIncluded || !r.httpBuildAvailable || r.noIndex) invalid.push(r.url);
    seen.add(r.url);
    if (/pending|unreviewed/.test(r.editorialReviewStatus)) pending++;
    if (r.editorialReviewStatus === 'not_assessed') unclassified++;
    if (r.editorialReviewStatus === 'licensed_scoring_disabled') disabled++;
  }
  for (const url of sitemap) if (!seen.has(url)) missing.push(url);
  if (invalid.length || missing.length) throw Error(JSON.stringify({invalid:invalid.slice(0,8),missing:missing.slice(0,8)}));
  return {matched:seen.size, pending, unclassified, disabled};
}
