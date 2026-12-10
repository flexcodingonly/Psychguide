# TRPsikiyatri — Automated SEO Validation Report

- **Generated:** 2026-12-10T18:15:27.071Z
- **Primary Canonical Domain:** `https://psikiyatri.io`
- **Summary:** **14 PASS** · **0 WARN** · **0 FAIL** (14 total checks)

## Verified Indexable & Excluded Route Counts
| Metric | Count |
| --- | ---: |
| Total Indexable URLs (`sitemap.xml`) | 1090 |
| Turkish Indexable URLs (`sitemap-tr.xml`) | 545 |
| English Indexable URLs (`sitemap-en.xml`) | 545 |
| Excluded `noindex, follow` Routes (Draft Guides + Reference-Only Scales) | 89 |
| Clinical Disorders (DSM-5-TR / ICD-11) | 120 |
| Psychotropic Medication Monographs | 159 |
| Psychiatry A–Z Entries (incl. 4 Pillar Pages) | 176 |
| Interactive Validated Scales (Indexable) | 7 |
| Reference-Only Scales (`scoringEnabled: false`, `noindex`) | 34 |

## Validation Suite Results
| Check ID | Verification Check | Status | Measured Result |
| --- | --- | :---: | --- |
| CHK-01 | Homepage Exact Titles (TR & EN) | **PASS** | TR="TRPsikiyatri \| Psikiyatri, Ruh Sağlığı ve Klinik Rehber" \| EN="TRPsikiyatri \| Psychiatry & Psychopharmacology Reference" |
| CHK-02 | Unique Titles & Descriptions Across All Indexable Routes | **PASS** | Checked 1090 routes: empty=0, duplicateTitles=0, duplicateDescriptions=0 |
| CHK-03 | Consistent TRPsikiyatri Brand Suffix (Zero Legacy PSİKİYATRİ / PSYCHIATRY Suffixes) | **PASS** | All 1090 indexable titles use TRPsikiyatri branding. |
| CHK-04 | Self-Referencing Canonical URLs (https://psikiyatri.io) | **PASS** | All 1090 routes emit valid self-referencing canonicals. |
| CHK-05 | Reciprocal Bilingual Hreflang (TR <-> EN + x-default) | **PASS** | All 1090 routes have 100% symmetric TR <-> EN reciprocal hreflang pairs. |
| CHK-06 | Bilingual Sitemap Coverage, <lastmod> & Hreflang Annotations | **PASS** | sitemap.xml=1090 URLs (sitemap-tr.xml=545, sitemap-en.xml=545), lastmod=1090/1090, missing=0, xhtml:link=true |
| CHK-07 | Zero Draft Patient Guides or Disabled Scales in Sitemaps | **PASS** | Verified all 89 draft/disabled-scale routes are excluded from sitemaps. |
| CHK-08 | Internal Related-Link Integrity (Zero Broken Internal Targets) | **PASS** | All prerendered related links across 1090 routes resolve to valid paths. |
| CHK-09 | Static HTML Prerendering Coverage, Language Consistency & Valid JSON-LD | **PASS** | Verified 1090 static HTML files in dist/: missing=0, invalidJsonLd=0, langMismatch=0 |
| CHK-10 | Noindex Directives on Draft Guides, Disabled Scales & 404.html | **PASS** | noIndexRouteErrors=0, dist/404.html exists & noindex=true |
| CHK-11 | 4 Core Psychiatry Pillar Pages Present in Both TR & EN | **PASS** | All 8 bilingual pillar routes present and indexable. |
| CHK-12 | Deployment Artifact Synchronization (public/ == dist/ == dist-cpanel/) | **PASS** | All 10 SEO & Apache files match byte-for-byte across public/, dist/, and dist-cpanel/. |
| CHK-13 | SEO Deliverables, Universal 15-Category Coverage & Clinical Data Integrity | **PASS** | Deliverables missing=0; Semantic categories=15/15 (28464 unique queries); Disorders with refs=120/120; Medications with refs=159/159; A-Z terms=176; Active scales=7 (disabled=34) |
| CHK-14 | GEO Semantic HTML, Schema Hygiene & Validated llms.txt Directory | **PASS** | pipeUrls=false, dirLabel=true, serviceSeparation=true, semanticHtml=true, cleanSchema=true |

## Re-Running This Verification Suite
```bash
npm run build:cpanel
# or standalone after build:
npm run seo:validate
```
