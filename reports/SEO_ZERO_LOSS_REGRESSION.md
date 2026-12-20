# TRPsych Labs — Engine 6.0 Zero-Loss SEO Regression Shield

## 1. Permanent Non-Public Baselines & Access Isolation
- **`editorial-archive/SEO_HISTORICAL_INVENTORY.json`:** Complete `51,357`-tuple historical archive reconciled across all 54 Git commits (`0` unrecovered valid `missing_in_current` expressions).
- **`editorial-archive/SEO_HISTORICAL_META_BASELINE.json`:** Exact pre-Engine-5 (`96b3afa`) meta descriptions and baseline `<lastmod>` manifest for non-destructive regression comparison.
- **Public HTTP Protection:** Both `reports/` and `editorial-archive/` are excluded from Vite `public/` and `dist-cpanel/` deployment bundles, explicitly blocked via `public/.htaccess` (`RewriteRule ^(scripts|tests|src|node_modules|reports|editorial-archive)/ - [F,L,NC]`), and blocked via `server.ts` (`/^\/(?:reports|editorial-archive)(?:\/|$)/i` -> HTTP 404).

## 2. Automated Build Validation Gates (`npm run seo:validate` — 21/21 PASS)
- **`CHK-01` – `CHK-18`:** Verified homepage titles, unique titles/descriptions across all `2,722` indexable routes, `TRPsikiyatri` suffix parity, self-referencing `https://trpsikiyatri.com` canonicals, symmetric TR/EN `hreflang`, byte-for-byte sync between `public/`, `dist/`, and `dist-cpanel/`, `15/15` semantic categories, GEO schema hygiene, four-domain invariants (`.com` primary canonical, `.io` active independent secondary, `.org`/`.online` 1-hop 301 to `.com`), and clinical review status honesty (`298` pending).
- **`CHK-19`:** Meta Description Quality Audit passed `2,722 / 2,722` indexable routes (`0` failures: `0` generic boilerplate descriptions, `0` trailing ellipsis truncations, `0` short `<60` char stubs, `0` unbalanced parens, `0` dangling words).
- **`CHK-20`:** Engine 6.0 Semantic Keyword Hygiene, Grammar Integrity & Intent Collision Guard passed (`collapsedSpacingDefectCount=0`, `crossLanguageLeakCount=0`, `oversizedKeywordCount=0`, `conjunctionFragmentCount=0`, `copulaAgreementDefectCount=0`, `primaryKeywordCollisionCount=0`, `bareDisorderSynonymOnSymptomCount=0`).
- **`CHK-21`:** Zero-Loss Historical Keyword Preservation Gate passed (`archiveRecords=51,357`, `unrecoveredValidTerms=0`).

## 3. Permanent Test Coverage (`npm test`)
- **`tests/seo-zero-loss-6-0.test.ts`:** Enforces zero unrecovered valid expressions in `editorial-archive/SEO_HISTORICAL_INVENTORY.json`, `semanticQualityAudit`/`cannibalizationAudit`/`intentCollisionAudit` PASS statuses, `engineVersion: '4.0-global-intelligence'`, `editorialPendingReviewCount === 298`, zero mid-word `.slice()` truncations, intact `25(OH)D` chemical notation, `0` `CHK-19` boilerplate failures across `2,722+` routes, verified `7` expanded curated EN A–Z symptom routes, pre-Engine-6 `<lastmod>` preservation, and non-public archive/report blocking.
- **Preserved Existing Suites:** `tests/routing.test.ts`, `tests/webmcp-and-mcp.test.ts`, `tests/seo-meta-quality-5-0.test.ts`, `tests/global-seo-engine-4.test.ts`, `tests/organic-discovery-3.test.ts`, `tests/navigation.test.ts`, `tests/quick-search.test.ts`, `tests/clinical-tools.test.ts`, and remaining unit/component suites.
