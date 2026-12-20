# TRPsikiyatri — Automated SEO Validation Report

- **Generated:** 2026-12-20T18:39:29.710Z
- **Primary Canonical Domain:** `https://trpsikiyatri.com`
- **Summary:** **21 PASS** · **0 WARN** · **0 FAIL** (21 total checks)

## Verified Indexable & Excluded Route Counts
| Metric | Count |
| --- | ---: |
| Total Indexable URLs (`sitemap.xml`) | 2722 |
| Turkish Indexable URLs (`sitemap-tr.xml`) | 1361 |
| English Indexable URLs (`sitemap-en.xml`) | 1361 |
| Excluded `noindex, follow` Routes | 0 |
| Clinical Disorders (DSM-5-TR / ICD-11) | 120 |
| Psychotropic Medication Monographs | 159 |
| Psychiatry A–Z Entries (incl. 4 Pillar Pages) | 176 |
| Interactive Validated Scales (Indexable) | 6 |
| Reference-Only Scales (`scoringEnabled: false`) | 35 |

## Validation Suite Results
| Check ID | Verification Check | Status | Measured Result |
| --- | --- | :---: | --- |
| CHK-01 | Homepage Exact Titles (TR & EN) | **PASS** | TR="TRPsikiyatri \| Psikiyatri, Ruh Sağlığı ve Klinik Rehber" \| EN="TRPsikiyatri \| Psychiatry & Psychopharmacology Reference" |
| CHK-02 | Unique Titles & Descriptions Across All Indexable Routes | **PASS** | Checked 2722 routes: empty=0, duplicateTitles=0, duplicateDescriptions=0 |
| CHK-03 | Consistent TRPsikiyatri Brand Suffix (Zero Legacy PSİKİYATRİ / PSYCHIATRY Suffixes) | **PASS** | All 2722 indexable titles use TRPsikiyatri branding. |
| CHK-04 | Self-Referencing Canonical URLs (https://trpsikiyatri.com) | **PASS** | All 2722 routes emit valid self-referencing canonicals on https://trpsikiyatri.com. |
| CHK-05 | Reciprocal Bilingual Hreflang (TR <-> EN + x-default) | **PASS** | All 2722 routes have 100% symmetric TR <-> EN reciprocal hreflang pairs. |
| CHK-06 | Bilingual Sitemap Coverage, Content-Hash Verified <lastmod> & Hreflang Annotations | **PASS** | sitemap.xml=2722 URLs (tr=1361, en=1361), manifest=true, dated=2711/2722 (omitted=11, todayUpdates=2175, hashMismatches=0, mismatches=0, segmentedMismatches=0, jsonLdMismatches=0, invalidDates=0, bulkToday=false), competingSitemap=false, missing=0, xhtml:link=true |
| CHK-07 | Sitemap and route eligibility parity, independent of scoring and review | **PASS** | indexable=2722, sitemap=2722, conflicts=0, excluded=0, leaked=0 |
| CHK-08 | Internal Related-Link Integrity (Zero Broken Internal Targets) | **PASS** | All prerendered related links across 2722 routes resolve to valid paths. |
| CHK-09 | Static HTML Prerendering Coverage, Language Consistency & Valid JSON-LD | **PASS** | Verified 2722 static HTML files in dist/: missing=0, invalidJsonLd=0, langMismatch=0 |
| CHK-10 | Noindex Directives on Draft Guides, Disabled Scales & 404.html | **PASS** | noIndexRouteErrors=0, dist/404.html exists & noindex=true |
| CHK-11 | 4 Core Psychiatry Pillar Pages Present in Both TR & EN | **PASS** | All 8 bilingual pillar routes present and indexable. |
| CHK-12 | Deployment Artifact Synchronization (public/ == dist/ == dist-cpanel/) | **PASS** | All 13 SEO & Apache files match byte-for-byte across public/, dist/, and dist-cpanel/. |
| CHK-13 | SEO Deliverables, Universal 15-Category Coverage & Clinical Data Integrity | **PASS** | Deliverables missing=0; Semantic categories=15/15 (48141 unique queries); Disorders with refs=120/120; Medications with refs=159/159; A-Z terms=176; Active scales=6 (disabled=35) |
| CHK-14 | GEO Semantic HTML, Schema Hygiene, RSS Feeds & Validated llms.txt Directory | **PASS** | pipeUrls=false, dirLabel=true, serviceSeparation=true, semanticHtml=true, cleanSchema=true, rssAndIndexNow=true |
| CHK-15 | Dual-Domain Integrity, Robots.txt Preservation & Markdown Indexing Controls | **PASS** | robotsPreserved=true, crossDomainRedirect=false, markdownNoIndex=true |
| CHK-16 | Dynamic Count Sync, Registry-Route Parity & Zero Turkish Leakage on EN Routes | **PASS** | staleIndexCounts=false, registryMissingRoutes=0, enTurkishLeaks=0 |
| CHK-17 | Google Safe SEO Protection Shield & Cannibalization Guard | **PASS** | engine=4.0-global-intelligence, audit=PASS, collisions=0, invalidClusters=0, invalidConv=0, intents=45180; noHiddenKeywordDumps=true; indexable=2722; noIndex=0 |
| CHK-18 | Clinical Expansion Search Integrity, Review Status Honesty & Cross-Links | **PASS** | trExpansion=110/110, enExpansion=110/110, honestPendingStatus=true, enSearchClean=true, expRouteLinksOk=true |
| CHK-19 | Meta Description Quality Audit (Length, Terminal Punctuation, Balanced Parens, Zero Truncation) | **PASS** | All 2722 indexable routes passed meta description quality gates (0 failures). |
| CHK-20 | Engine 6.0 Semantic Keyword Hygiene, Grammar Integrity & Intent Collision Guard | **PASS** | semanticQuality=PASS (leaks=0, spacing=0, oversized=0, conj=0, copula=0), intentCollision=PASS (collisions=0, bareSym=0), entities=3622, pendingReview=298 |
| CHK-21 | Engine 6.0 Zero-Loss Historical Keyword Preservation Gate | **PASS** | archiveRecords=51357, unrecoveredValidTerms=0 |

## Re-Running This Verification Suite
```bash
npm run build:cpanel
# or standalone after build:
npm run seo:validate
```
