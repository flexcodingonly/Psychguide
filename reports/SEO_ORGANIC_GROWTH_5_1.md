# TRPsikiyatri — SEO Organic Growth Report (Addendum 5.1)

- **Generated:** 2026-12-20T15:46:40.353Z
- **Measured Search Console Demand Available:** `false` (no external GSC CSV/API traffic snapshot connected in repository; all search-intent expansions are strictly content-grounded against existing bilingual clinical pages).

## Four-Domain Identity Preserved
- **Primary Canonical Site:** `https://trpsikiyatri.com`
- **Independent Secondary Active Site:** `https://psikiyatri.io` (not redirected or noindexed)
- **Redirect-Only Alias Domains:** `https://trpsikiyatri.org` & `https://trpsikiyatri.online` (one-hop HTTP 301 to `https://trpsikiyatri.com%{REQUEST_URI}` preserved in `public/.htaccess`)

## Content-Grounded Bilingual Semantic & Internal-Link Enhancements
1. **Formal Thought Disorder Cluster (TR & EN):** Expanded `INTERNAL_SEARCH_SYNONYM_MAP`, `CORE_SEO_KEYWORD_CLUSTERS`, `CONVERSATIONAL_QUERY_MAPPINGS`, `expandedEncyclopediaPart2.ts`, and `clinicalConnections.ts` linking `schizophrenia` <-> `kardiyak-paraklinik-parafazi-konfab` <-> `cagrisim-gevsekligi`.
2. **Electroconvulsive Therapy (ECT) Cluster (TR & EN):** Added evidence-focused clusters/synonyms and contextual internal links from `mdd` and `katatoni-nedir` to `kardiyak-elektrokonvulsif-tedavi-mitleri`.
3. **Functional Neurological Disorder (FND) Cluster (TR & EN):** Linked `fnd_conversion` disorder guide <-> `fonksiyonel-norolojik-bozukluk-fnd` <-> `epilepsy` (PNES differential) <-> `dissosiyasyon-nedir`.
4. **Salience Network / Triple-Network Model (TR & EN):** Linked `salience-agi-belirginlik` <-> `varsayilan-mod-agi-dmn` <-> `yurutucu-kontrol-agi-cen` <-> `schizophrenia`.

## Manual / External Actions Outside Repository Scope
- Submit updated `sitemap.xml` in Google Search Console & Bing Webmaster Tools for `trpsikiyatri.com` and `psikiyatri.io`.
- Export live GSC performance CSVs and run `npm run seo:gsc-import` once search volume data is available for future demand calibration.
- Verify live DNS / TLS 301 headers on `trpsikiyatri.org` and `trpsikiyatri.online` at the registrar/CDN edge.
