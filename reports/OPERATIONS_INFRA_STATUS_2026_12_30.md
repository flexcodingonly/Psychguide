# Operations & Infrastructure Status (2026-12-30)

## 1. HTTP 429 Rate-Limiting / Crawler Throttling (`HOSTING_ACTION_REQUIRED`)
- **Application code inspection (`server.ts`, `public/.htaccess`)**: Express only issues `HTTP 429` on the `/mcp` JSON-RPC endpoint (`server.ts:934`, per-IP MCP request limiter). There is **no** Express-level `429` middleware or `RewriteRule` rate limiter on editorial/HTML routes (`/`, `/en`, `/bireysel/*`, `/klinik/*`, `/sitemap*.xml`).
- **Root-cause boundary**: Any `HTTP 429` responses observed by crawlers or Search Console on static HTML/editorial routes originate upstream at the **Hostinger / LiteSpeed Web Server / CDN / WAF** layer, not from this repository's Node/Express codebase.
- **Required hosting action**:
  1. Export Hostinger/LiteSpeed access & WAF logs covering the reported `429` window.
  2. Summarize path-prefix `429` bursts offline without exposing PII via:
     ```bash
     npx tsx scripts/summarize-http-429-logs.ts /path/to/access.log
     ```
  3. Verify claimed Googlebot hits using **reverse DNS (`*.googlebot.com` / `*.google.com`) + forward A/AAAA confirmation** (never trust `User-Agent` alone) and review LiteSpeed Per-Client Request Throttling / ModSecurity / CDN bot-protection thresholds with Hostinger support.

## 2. Secondary Domain `trpsikiyatri.org` (`HOSTINGER_DNS_TLS_REQUIRED`)
- **Live TLS / DNS observation**: Direct TLS handshake probes to `https://trpsikiyatri.org/` failed at the edge/TLS layer before reaching application HTML.
- **Repository expectation**: `public/.htaccess` (`trpsikiyatri.org` / `trpsikiyatri.online` -> `https://trpsikiyatri.com`) is present, but TLS certificates and DNS A/AAAA/CNAME records must be provisioned and renewed on the hosting control panel.
- **Required hosting action**: Verify DNS propagation, AutoSSL / Let's Encrypt certificate issuance, and edge SSL mode for `trpsikiyatri.org` in Hostinger DNS & SSL settings.

## 3. Canonical & Dual-Domain Policy (`VERIFIED_NO_CHANGE`)
- **Policy confirmed intact**:
  - **Primary canonical domain**: `https://trpsikiyatri.com` (`canonical`, `hreflang`, `sitemap*.xml`, JSON-LD).
  - **Accessible secondary domain**: `https://psikiyatri.io` remains independently accessible with `HTTP 200`, **without** a global `301` redirect to `trpsikiyatri.com` and **without** blanket `noindex`.
  - **Robots policy**: Invalid `Content-Signal` directive remains removed from `public/robots.txt`, `scripts/set-domain.ts`, `scripts/validate-seo.ts`, and `tests/routing.test.ts`.
  - **No false recovery claims**: Search Console indexing/impressions recovery cannot be claimed solely from repository edits and depends on external Google recrawling and hosting-layer `429` / TLS resolution.
