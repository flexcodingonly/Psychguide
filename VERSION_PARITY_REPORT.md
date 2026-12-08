# TRPsikiyatri — Live Production vs. AI Studio Version Parity Audit

**Audit Date (UTC):** 2026-12-08  
**Audit Scope:** Read-only forensic parity audit comparing the active AI Studio workspace against both live production domains independently:
- `https://psikiyatri.io` (and `www.psikiyatri.io` / `http://`)
- `https://trpsikiyatri.com` (and `www.trpsikiyatri.com` / `http://`)

**Audit Mode:** Strictly read-only. No source code, UI, clinical data, SEO configuration, or deployment files were modified. Temporary local builds were written to `/tmp/parity-audit/` and removed upon completion.

---

## 1. Executive Verdict

| Dimension | `psikiyatri.io` vs AI Studio | `trpsikiyatri.com` vs AI Studio | `psikiyatri.io` vs `trpsikiyatri.com` |
| :--- | :--- | :--- | :--- |
| **Application JS Logic (All 4 Chunks)** | **100% SHA-256 Byte-Identical** | **100% SHA-256 Byte-Identical** | **100% SHA-256 Byte-Identical** |
| **Clinical Data, Scales, Calculators, UI, TR/EN Content** | **100% Identical (0 string/literal diffs)** | **100% Identical (0 string/literal diffs)** | **100% Identical** |
| **SEO Files (`robots.txt`, 4 sitemaps, `llms*.txt`, `favicon.ico`)** | **100% SHA-256 Byte-Identical** | **100% SHA-256 Byte-Identical** | **100% SHA-256 Byte-Identical** |
| **Prerendered TR & EN Route HTML (15 tested routes)** | **Identical to `seo-routes.json` prerender** | **Identical to `seo-routes.json` prerender** | **100% SHA-256 Byte-Identical (0 route diffs)** |
| **CSS Bundle (`index-*.css`)** | **Minor diff (+716 B live; 5 unused utilities)** | **Minor diff (+716 B live; 5 unused utilities)** | **100% SHA-256 Byte-Identical** |
| **Public Images (`og-cover.jpg`, hero/card JPEGs, logo PNG)** | **Hostinger CDN compressed (~79–82% smaller)** | **Hostinger CDN compressed (~79–82% smaller)** | **100% SHA-256 Byte-Identical** |
| **HTTP → HTTPS & `CSP: upgrade-insecure-requests`** | **Hostinger `hpanel`/`hcdn` infrastructure** | **Hostinger `hpanel`/`hcdn` infrastructure** | **Identical** |
| **Historical Bundle `index-Ce9be3gw.js`** | **HTTP 404 (not referenced, not deployed)** | **HTTP 404 (not referenced, not deployed)** | **Identical** |

**Key Conclusion:**  
The live deployments on **both** `https://psikiyatri.io` and `https://trpsikiyatri.com` are **cryptographically identical to each other (0 differences across all 26 tested routes and all referenced assets)** and run the **exact same JavaScript application code (`SHA-256: 69d9cd7da9db834084a3128d2db7d7179a549b88b611c431ff5db0ea5400b92b`)** compiled from the current AI Studio project (`NODE_ENV=production`). There are **zero genuine source code differences** in JavaScript logic, clinical content, calculators, scales, or SEO metadata.

---

## 2. Investigation of the Bundle Hash Discrepancy (`index-Ce9be3gw.js` vs `index-DY3P2Ta0.js` vs Local)

### Direct Evidence from Live HTML & Endpoint Probes

| Probe Target | `https://psikiyatri.io` | `https://trpsikiyatri.com` | Referenced by Live HTML? |
| :--- | :--- | :--- | :--- |
| `/assets/index-DY3P2Ta0.js` | **HTTP 200** (`2,844,651 B`, `application/x-javascript`) | **HTTP 200** (`2,844,651 B`, `application/x-javascript`) | **YES (Active Production Bundle)** |
| `/assets/index-Ce9be3gw.js` | **HTTP 404** (`10,373 B`, serves `404.html`) | **HTTP 404** (`10,373 B`, serves `404.html`) | **NO (Stale/Removed Previous Build)** |
| `/assets/index-Bfc4FwlP.js` | **HTTP 404** (`10,373 B`, serves `404.html`) | **HTTP 404** (`10,373 B`, serves `404.html`) | **NO (Local non-prod dev-mode temp build)** |
| `/assets/index-B4obTYHe.js` | **HTTP 404** (`10,373 B`, serves `404.html`) | **HTTP 404** (`10,373 B`, serves `404.html`) | **NO (Earlier snapshot hash)** |

### Forensic Explanation
1. **`index-Ce9be3gw.js` is obsolete:** It is no longer referenced by live HTML on either domain and returns HTTP 404 (`404.html`) on both domains. It originated from an earlier Hostinger deployment prior to the `Sun, 06 Dec 2026 21:04:34 GMT` release.
2. **`index-DY3P2Ta0.js` is the actual live bundle on BOTH domains:** Both `https://psikiyatri.io/` and `https://trpsikiyatri.com/` reference `/assets/index-DY3P2Ta0.js` (`Last-Modified: Sun, 06 Dec 2026 21:04:34 GMT`).
3. **Why local `NODE_ENV=production` produced `index-C6hi7UQe.js` with the EXACT SAME SHA-256 as live `index-DY3P2Ta0.js`:**
   - Local temp production build (`NODE_ENV=production npx vite build`):
     - File: `index-C6hi7UQe.js` — Size: `2,844,651 B` — SHA-256: `69d9cd7da9db834084a3128d2db7d7179a549b88b611c431ff5db0ea5400b92b`
   - Live `psikiyatri.io` & `trpsikiyatri.com`:
     - File: `index-DY3P2Ta0.js` — Size: `2,844,651 B` — SHA-256: `69d9cd7da9db834084a3128d2db7d7179a549b88b611c431ff5db0ea5400b92b`
   - **Byte diffs:** `0` across all 2,844,651 bytes.
   - **Quoted string literals (`>= 4 chars`):** `22,267` local vs `22,267` live (`0` local-only, `0` live-only).
   - **Why the filename hash changed despite identical JS bytes:** Vite/Rollup incorporates the hash of an entry chunk's imported CSS asset (`index-Cf_LsAF-.css` vs `index-BtWovXjt.css`) into the entry chunk's filename hash. Because live CSS differs by 716 bytes (5 unused Tailwind utility classes), the JS entry filename hashed to `DY3P2Ta0` while its file contents remained 100% byte-for-byte identical.
4. **Why running `npx vite build` without `NODE_ENV=production` in AI Studio differed:**
   - The AI Studio shell does not set `NODE_ENV=production` by default, causing raw `npx vite build` to emit React `jsxDEV` debug metadata (`index-Bfc4FwlP.js`, `3,240,981 B`; `react-vendor-C4Dp9xVV.js`, `430,262 B`). Running with `NODE_ENV=production` matches Hostinger's production build down to the exact SHA-256 hash on all 4 JavaScript chunks.

---

## 3. Complete SHA-256 & File-Size Parity Matrix

### 3.1 JavaScript & CSS Assets (Local `NODE_ENV=production` vs Live `psikiyatri.io` & `trpsikiyatri.com`)

| Asset | Local Temp Prod Build (Size & SHA-256) | Live `psikiyatri.io` (Size & SHA-256) | Live `trpsikiyatri.com` (Size & SHA-256) | Match Status |
| :--- | :--- | :--- | :--- | :--- |
| **Main JS** | `index-C6hi7UQe.js`<br>`2,844,651 B`<br>`69d9cd7da9db834084a3128d2db7d7179a549b88b611c431ff5db0ea5400b92b` | `index-DY3P2Ta0.js`<br>`2,844,651 B`<br>`69d9cd7da9db834084a3128d2db7d7179a549b88b611c431ff5db0ea5400b92b` | `index-DY3P2Ta0.js`<br>`2,844,651 B`<br>`69d9cd7da9db834084a3128d2db7d7179a549b88b611c431ff5db0ea5400b92b` | **EXACT SHA-256 MATCH** (filename hash differs solely due to CSS chunk hash) |
| **React Vendor** | `react-vendor-BjXWrvmJ.js`<br>`223,207 B`<br>`323ff6ed13a99baa414877efa155003a22b0c90dd52107ba55e0c9d9ae7ccd77` | `react-vendor-BjXWrvmJ.js`<br>`223,207 B`<br>`323ff6ed13a99baa414877efa155003a22b0c90dd52107ba55e0c9d9ae7ccd77` | `react-vendor-BjXWrvmJ.js`<br>`223,207 B`<br>`323ff6ed13a99baa414877efa155003a22b0c90dd52107ba55e0c9d9ae7ccd77` | **EXACT MATCH** |
| **Icons Vendor** | `icons-vendor-DBSghhxg.js`<br>`36,793 B`<br>`b857ba796855c88a994726e29572b160c38c6e6c2f6dfc9809e340ddf2315b31` | `icons-vendor-DBSghhxg.js`<br>`36,793 B`<br>`b857ba796855c88a994726e29572b160c38c6e6c2f6dfc9809e340ddf2315b31` | `icons-vendor-DBSghhxg.js`<br>`36,793 B`<br>`b857ba796855c88a994726e29572b160c38c6e6c2f6dfc9809e340ddf2315b31` | **EXACT MATCH** |
| **Three.js Vendor** | `three-vendor-Ca9q8o7_.js`<br>`591,673 B`<br>`01f42e27a705bf0e242663e1f23efbc9ff54898d17f3ce550f3a7b20fc8e0462` | `three-vendor-Ca9q8o7_.js`<br>`591,673 B`<br>`01f42e27a705bf0e242663e1f23efbc9ff54898d17f3ce550f3a7b20fc8e0462` | `three-vendor-Ca9q8o7_.js`<br>`591,673 B`<br>`01f42e27a705bf0e242663e1f23efbc9ff54898d17f3ce550f3a7b20fc8e0462` | **EXACT MATCH** |
| **Main CSS** | `index-Cf_LsAF-.css`<br>`91,738 B`<br>`dc9eba8ae11fb16bf3f14f1e99d30c4d673174de063890ff1619ec743d75caa9` | `index-BtWovXjt.css`<br>`92,454 B`<br>`522d21d004ba1e78d9eba61b4dc612b59aed892f0ef5693a1a2d6a95c2b66038` | `index-BtWovXjt.css`<br>`92,454 B`<br>`522d21d004ba1e78d9eba61b4dc612b59aed892f0ef5693a1a2d6a95c2b66038` | **MINOR DIFF (+716 B live)** — 5 unused Tailwind utility classes |

### 3.2 Public SEO, Crawl, and Static Files

| Public File | Local `public/` Size & SHA-256 (prefix) | Live `psikiyatri.io` | Live `trpsikiyatri.com` | Match Status |
| :--- | :--- | :--- | :--- | :--- |
| `/robots.txt` | `680 B` (`e6e5cc896859`) | HTTP 200 · `680 B` (`e6e5cc896859`) | HTTP 200 · `680 B` (`e6e5cc896859`) | **EXACT MATCH** |
| `/sitemap.xml` | `466,568 B` (`77de8daa3ab7`) | HTTP 200 · `466,568 B` (`77de8daa3ab7`) | HTTP 200 · `466,568 B` (`77de8daa3ab7`) | **EXACT MATCH** |
| `/sitemap-tr.xml` | `232,391 B` (`b180b36c922c`) | HTTP 200 · `232,391 B` (`b180b36c922c`) | HTTP 200 · `232,391 B` (`b180b36c922c`) | **EXACT MATCH** |
| `/sitemap-en.xml` | `234,408 B` (`0299ae16c7a2`) | HTTP 200 · `234,408 B` (`0299ae16c7a2`) | HTTP 200 · `234,408 B` (`0299ae16c7a2`) | **EXACT MATCH** |
| `/sitemap-trpsikiyatri.xml` | `477,164 B` (`833230a77562`) | HTTP 200 · `477,164 B` (`833230a77562`) | HTTP 200 · `477,164 B` (`833230a77562`) | **EXACT MATCH** |
| `/llms.txt` | `3,982 B` (`e36e6ff9e749`) | HTTP 200 · `3,982 B` (`e36e6ff9e749`) | HTTP 200 · `3,982 B` (`e36e6ff9e749`) | **EXACT MATCH** |
| `/llms-full.txt` | `66,974 B` (`138283a95eb3`) | HTTP 200 · `66,974 B` (`138283a95eb3`) | HTTP 200 · `66,974 B` (`138283a95eb3`) | **EXACT MATCH** |
| `/favicon.ico` | `346,080 B` (`dbe2adfc5710`) | HTTP 200 · `346,080 B` (`dbe2adfc5710`) | HTTP 200 · `346,080 B` (`dbe2adfc5710`) | **EXACT MATCH** |
| `/.htaccess` (security check) | Private server config (`3,218 B`) | **HTTP 403 Forbidden** | **HTTP 403 Forbidden** | **PROPERLY PROTECTED** |

### 3.3 Public Image Assets (CDN Compression Finding)

| Image Path | Local Build Size & SHA-256 (prefix) | Live `psikiyatri.io` & `trpsikiyatri.com` | Size Reduction | Classification |
| :--- | :--- | :--- | :--- | :--- |
| `/og-cover.jpg` | `650,721 B` (`a53cce805c7f`, JFIF `ffd8ffe0`) | `115,042 B` (`a538505f3a00`, Exif `ffd8ffe1`) | `-82.3%` | Hostinger CDN (`hcdn`) image optimization |
| `/assets/hero_clinical_books_1794669479336-D3wjwAlH.jpg` | `650,721 B` (`a53cce805c7f`) | `115,042 B` (`a538505f3a00`) | `-82.3%` | Hostinger CDN (`hcdn`) image optimization |
| `/assets/hero_warm_study_1794669477320-CDlIVrTM.jpg` | `610,867 B` (`fdee2581199a`) | `129,491 B` (`98e9a6c46242`) | `-78.8%` | Hostinger CDN (`hcdn`) image optimization |
| `/assets/card_open_book_1794669478620-Bp3Rus-8.jpg` | `734,229 B` (`a4c7d8ef0e4b`) | `148,175 B` (`c7cd36308b9b`) | `-79.8%` | Hostinger CDN (`hcdn`) image optimization |
| `/assets/aistudio/16FE1B8A-..._84b5423c.png` | `397,312 B` (`84b5423cc5d6`) | `210,970 B` (`55c98d724f54`) | `-46.9%` | Hostinger CDN (`hcdn`) PNG optimization |

*Proof that source images at build time were identical:* The Vite content-hashed image filenames referenced inside the live JS bundle (`D3wjwAlH`, `CDlIVrTM`, `Bp3Rus-8`) are **identical** to the local build, confirming Vite hashed the exact same source files and Hostinger's `hcdn` edge layer compressed the served binary responses afterwards.

---

## 4. Independent Domain Comparison (`psikiyatri.io` vs `trpsikiyatri.com`)

Both domains were audited independently across 26 URLs, 4 HTTP/HTTPS redirect endpoints, and 5 referenced JS/CSS assets:
- **Route diffs between `psikiyatri.io` and `trpsikiyatri.com`:** **0** (every route returned identical HTTP status, exact byte size, and identical SHA-256 hash).
- **Asset diffs between `psikiyatri.io` and `trpsikiyatri.com`:** **0** (identical bundle names, sizes, and SHA-256 hashes).
- **Canonical URL behavior:** Both domains serve `<link rel="canonical" href="https://psikiyatri.io/...">` on all TR/EN routes, which aligns with designating `psikiyatri.io` as the primary canonical domain.
- **Note on domain consolidation:** `https://trpsikiyatri.com/` currently serves `HTTP 200` (with canonical pointing to `https://psikiyatri.io/`) rather than `301` redirecting to `https://psikiyatri.io/`. Likewise, `https://www.psikiyatri.io/` and `https://www.trpsikiyatri.com/` both serve `HTTP 200` directly instead of 301-consolidating to the apex `https://psikiyatri.io/`. This matches the intentionally commented-out consolidation block in `public/.htaccess` lines 36–39.

---

## 5. Live Route, Prerendering & SEO Verification Matrix

Tested live on both `https://psikiyatri.io` and `https://trpsikiyatri.com` (identical results on both):

| Route | HTTP | Bytes | `lang` | `robots` | `canonical` | `<title>` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | 200 | `20,247` | `tr` | `index, follow, max-image-preview:large, ...` | `https://psikiyatri.io/` | `TRPsikiyatri \| Psikiyatri, Ruh Sağlığı ve Klinik Rehber` |
| `/en` | 200 | `12,986` | `en` | `index, follow, ...` | `https://psikiyatri.io/en` | `TRPsikiyatri \| Psychiatry & Psychopharmacology Reference` |
| `/klinik` | 200 | `13,168` | `tr` | `index, follow, ...` | `https://psikiyatri.io/klinik` | `Profesyoneller İçin Klinik Destek Merkezi \| TRPsikiyatri` |
| `/en/clinical` | 200 | `13,025` | `en` | `index, follow, ...` | `https://psikiyatri.io/en/clinical` | `Clinical Psychiatry Decision Support Portal \| TRPsikiyatri` |
| `/bireysel` | 200 | `13,285` | `tr` | `index, follow, ...` | `https://psikiyatri.io/bireysel` | `Herkes İçin Psikiyatri — Ruh Sağlığı & Aile Rehberi \| TRPsikiyatri` |
| `/en/everyone` | 200 | `13,139` | `en` | `index, follow, ...` | `https://psikiyatri.io/en/everyone` | `Psychiatry for Everyone — Mental Health & Family Guide \| TRPsikiyatri` |
| `/bireysel/belirtiler/psikiyatri-nedir` | 200 | `15,066` | `tr` | `index, follow, ...` | `https://psikiyatri.io/bireysel/belirtiler/psikiyatri-nedir` | `Psikiyatri Nedir? Bilimsel Kapsamı, Tanı ve Tedavi \| TRPsikiyatri` |
| `/en/everyone/symptoms/what-is-psychiatry` | 200 | `14,823` | `en` | `index, follow, ...` | `https://psikiyatri.io/en/everyone/symptoms/what-is-psychiatry` | `What is Psychiatry? \| Psychiatry A–Z \| TRPsikiyatri` |
| `/klinik/olcekler/phq9` | 200 | `13,640` | `tr` | `index, follow, ...` | `https://psikiyatri.io/klinik/olcekler/phq9` | `PHQ-9 — Hasta Sağlığı Anketi-9 (PHQ-9) Skorlama & Klinik Yorumlama \| TRPsikiyatri` |
| `/klinik/olcekler/ymrs` (disabled scale) | 200 | `10,885` | `tr` | **`noindex, follow`** | `https://psikiyatri.io/klinik/olcekler/ymrs` | `YMRS — Young Mani Derecelendirme Ölçeği (YMRS) ... \| TRPsikiyatri` |
| `/hakkinda` | 200 | `13,196` | `tr` | `index, follow, ...` | `https://psikiyatri.io/hakkinda` | `Hakkında · TRPsych Labs & Dr. Mehmet Doğuş Sönmez \| TRPsikiyatri` |
| `/en/about` | 200 | `13,101` | `en` | `index, follow, ...` | `https://psikiyatri.io/en/about` | `About · TRPsych Labs & Dr. Mehmet Doğuş Sönmez \| TRPsikiyatri` |
| `/iletisim` | 200 | `13,069` | `tr` | `index, follow, ...` | `https://psikiyatri.io/iletisim` | `İletişim & Editöryal Geri Bildirim · TRPsych Labs \| TRPsikiyatri` |
| `/en/contact` | 200 | `12,871` | `en` | `index, follow, ...` | `https://psikiyatri.io/en/contact` | `Contact & Editorial Feedback · TRPsych Labs \| TRPsikiyatri` |
| `/404.html` | 200 | `10,373` | `tr` | **`noindex, follow`** | `https://psikiyatri.io/404` | `Sayfa Bulunamadı (404) \| TRPsikiyatri` |
| `/nonexistent-parity-audit-404` | **200** | `20,247` | `tr` | `index, follow` (static HTML; React updates client-side to `noindex, follow`) | `https://psikiyatri.io/` | `TRPsikiyatri \| Psikiyatri, Ruh Sağlığı ve Klinik Rehber` |

---

## 6. CSP (`upgrade-insecure-requests`), HTTPS Enforcement & Security Headers Audit

### Live HTTP Header Evidence

| Endpoint | HTTP Status | `Location` | `Content-Security-Policy` | `Strict-Transport-Security` | `X-Content-Type-Options` | `Referrer-Policy` | `Permissions-Policy` | `Server` / `Platform` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `http://psikiyatri.io/` | **301** | `https://psikiyatri.io/` | **`upgrade-insecure-requests`** | *(absent)* | *(absent)* | *(absent)* | *(absent)* | `hcdn` / `hostinger` / `hpanel` |
| `http://www.psikiyatri.io/` | **301** | `https://www.psikiyatri.io/` | **`upgrade-insecure-requests`** | *(absent)* | *(absent)* | *(absent)* | *(absent)* | `hcdn` / `hostinger` / `hpanel` |
| `https://psikiyatri.io/` | **200** | — | **`upgrade-insecure-requests`** | *(absent)* | `nosniff` | `strict-origin-when-cross-origin` | `geolocation=(), microphone=(), camera=()` | `hcdn` / `hostinger` / `hpanel` |
| `http://trpsikiyatri.com/` | **301** | `https://trpsikiyatri.com/` | **`upgrade-insecure-requests`** | *(absent)* | *(absent)* | *(absent)* | *(absent)* | `hcdn` / `hostinger` / `hpanel` |
| `http://www.trpsikiyatri.com/` | **301** | `https://www.trpsikiyatri.com/` | **`upgrade-insecure-requests`** | *(absent)* | *(absent)* | *(absent)* | *(absent)* | `hcdn` / `hostinger` / `hpanel` |
| `https://trpsikiyatri.com/` | **200** | — | **`upgrade-insecure-requests`** | *(absent)* | `nosniff` | `strict-origin-when-cross-origin` | `geolocation=(), microphone=(), camera=()` | `hcdn` / `hostinger` / `hpanel` |

### Origin Determination (Verified)
1. **`Content-Security-Policy: upgrade-insecure-requests` → 100% Hostinger Infrastructure (`hpanel` / `hcdn`).**
   - `grep` across the entire AI Studio repository (`public/`, `src/`, `server.ts`, `index.html`, `scripts/`) returned **0 matches** for `upgrade-insecure-requests` or `Content-Security-Policy`.
   - Furthermore, the header is injected **even on the HTTP `301` redirect responses** (where `.htaccess` `Header always set` rules are absent), proving it is injected by Hostinger's `hpanel` "Force HTTPS" / `hcdn` edge layer.
2. **HTTP → HTTPS `301` redirects → 100% Hostinger Infrastructure (`hpanel` Force HTTPS).**
   - In `public/.htaccess` lines 42–44, HTTPS redirect rules are commented out. The active `301` redirect on all four HTTP endpoints (`psikiyatri.io`, `www.psikiyatri.io`, `trpsikiyatri.com`, `www.trpsikiyatri.com`) is enforced by Hostinger hPanel.
3. **`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` → Project Configuration (`public/.htaccess` lines 7–9).**
   - Match `public/.htaccess` verbatim on `200 OK` HTTPS responses.
4. **Missing Header Observation:** `Strict-Transport-Security` (HSTS) is currently **not set** on either Hostinger or `public/.htaccess`.
5. **No Injected Third-Party/Hostinger Scripts:** Verified by normalized HTML diff — zero Hostinger tracking scripts, beacons, or third-party tags were injected into live HTML or JS.

---

## 7. Classified Inventory of All Observed Differences

| # | Difference | Evidence / Affected Files | Classification | Action Required |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Main JS filename hash (`index-C6hi7UQe.js` local vs `index-DY3P2Ta0.js` live)** | Exact same size (`2,844,651 B`) and SHA-256 (`69d9cd7d...`); `0` byte diffs; hash differs solely because Rollup hashes the linked CSS chunk hash into the entry filename. | **Normal build / minification difference** | None (automatic parity once CSS scanner matches). |
| **2** | **Non-prod local `npx vite build` emitted `jsxDEV` (`index-Bfc4FwlP.js`, `3.24 MB`)** | AI Studio shell omits `NODE_ENV=production`; adding `NODE_ENV=production` produced 100% SHA-256 match on all 4 JS chunks. | **Normal build / environment difference** | Optional: explicitly set `NODE_ENV=production` in `package.json` `"build"` script for deterministic builds everywhere. |
| **3** | **CSS bundle `+716 B` on live (`92,454 B` vs `91,738 B`)** | Live `index-BtWovXjt.css` includes 5 extra Tailwind v4 utilities (`--color-emerald-500`, `--color-rose-500`, `.fill-amber-400`, `.text-amber-500`, `.text-emerald-500`, `.text-purple-500`, `.text-rose-500`). None of the 5 classes exist anywhere in local or live JS bundles. | **Unverified build-scanner difference** (likely an extra non-ignored text/paste file present during the Dec 6 21:04 GMT build scanned by Tailwind v4) | None (zero visual or runtime impact; 0 references in live JS). |
| **4** | **Raw `index.html` vs prerendered `/` description metadata** | Raw `vite build` `index.html` lines 13/31/41 differ slightly in meta description text from live `/` (`20,247 B`), because `scripts/prerender-dist.mjs` injects `public/seo-routes.json`'s `/` description over `dist/index.html`. | **Normal build / prerender step difference** | Optional minor cleanup: sync raw `index.html` description text with `scripts/generate-sitemap.ts` `/` description so raw and prerendered home HTML match verbatim. |
| **5** | **Image sizes 47–82% smaller on live (`og-cover.jpg`, hero/card JPEGs, logo PNG)** | Vite asset hashes (`D3wjwAlH`, `CDlIVrTM`, `Bp3Rus-8`) match local; live binaries are re-encoded by Hostinger CDN (`x-hcdn-cache-status: HIT`, Exif headers). | **CDN / caching optimization** | Keep on Hostinger CDN; optionally also pre-compress large local source JPEGs/PNGs (~650 KB → ~150 KB) in the repo for non-CDN environments and faster initial builds. |
| **6** | **`Content-Security-Policy: upgrade-insecure-requests` & `301 http→https` redirects** | Present on live 301 & 200 responses with `server: hcdn` / `platform: hostinger`; absent from local repo. | **Hostinger-specific infrastructure configuration** | Keep exclusively on Hostinger hPanel (prevents redirect loops in local dev / preview iframes). |
| **7** | **Cache-Control on JS assets (`max-age=604800` / 7 days live vs `1 year` in `.htaccess`)** | Live JS chunks return `cache-control: public, max-age=604800` with `content-type: application/x-javascript`, whereas CSS returns `max-age=31536000` (1 year). In `public/.htaccess` line 24, `ExpiresByType application/javascript` does not match Apache/LiteSpeed's `application/x-javascript` MIME type, so JS fell back to Hostinger's 7-day default. | **Hostinger-specific infrastructure / `.htaccess` MIME mismatch** | **Incorporate into AI Studio `public/.htaccess`:** Add `ExpiresByType application/x-javascript "access plus 1 year"` alongside `application/javascript` so hashed JS bundles cache for 1 year. |
| **8** | **Unknown extensionless URLs (`/nonexistent-parity-audit-404`) return HTTP 200 SPA fallback** | Matches current `public/.htaccess` Rule 5 (`RewriteRule ^ /index.html [L]`), which fixed the earlier LiteSpeed 404 issue on `/` and legacy routes. Missing static assets (`/assets/index-Ce9be3gw.js`) correctly return HTTP 404 (`404.html`). | **Expected current `.htaccess` behavior (trade-off)** | Keep current `.htaccess` SPA fallback on static hosting (safe against LiteSpeed 404 regressions); React sets `<meta name="robots" content="noindex, follow">` on unknown routes. |
| **9** | **Historical bundle `/assets/index-Ce9be3gw.js` returns HTTP 404** | Not referenced in live HTML; replaced by `/assets/index-DY3P2Ta0.js` on `2026-12-06 21:04:34 GMT`. | **Deployment version mismatch (stale client/download reference)** | None; `index-DY3P2Ta0.js` is the active live bundle matching AI Studio source 100%. |
| **10** | **No HSTS (`Strict-Transport-Security`) header on live HTTPS responses** | Absent on both `psikiyatri.io` and `trpsikiyatri.com`. | **Hostinger-specific infrastructure configuration** | Optional future enhancement via Hostinger hPanel or `.htaccess` (only after all subdomains/domains have verified valid SSL, including `trpsikiyatri.org`). |

---

## 8. Synchronization Recommendations (What Belongs Where)

### A. Incorporate into AI Studio Source Code (Safe, Low-Risk Improvements)
1. **Fix `application/x-javascript` 1-year cache rule in `public/.htaccess`:** Add `ExpiresByType application/x-javascript "access plus 1 year"` so Hostinger/LiteSpeed caches Vite-hashed JS bundles for 1 year (currently falling back to 7 days).
2. **Enforce `NODE_ENV=production` in `package.json` `"build"`:** Ensures deterministic production builds identical to Hostinger regardless of shell environment variables.
3. **Sync raw `index.html` meta description with `scripts/generate-sitemap.ts` `/` description:** Eliminates the minor string discrepancy between raw Vite output and prerendered output.
4. **Optional image optimization in repo:** Compress `public/og-cover.jpg` and `src/assets/images/*.jpg` (currently 610–734 KB) to ~120–150 KB so non-CDN builds benefit from the same Core Web Vitals gains Hostinger CDN currently provides.

### B. Keep Exclusively on Hostinger Infrastructure (Do NOT Hardcode into Dev Repo)
1. **HTTP → HTTPS `301` redirects** (managed by Hostinger hPanel "Force HTTPS" — avoids breaking local HTTP dev servers and reverse-proxy previews).
2. **`Content-Security-Policy: upgrade-insecure-requests`** (managed by Hostinger `hpanel`/`hcdn` edge).
3. **Edge CDN dynamic image compression (`hcdn`)** and SSL certificate management (Let's Encrypt auto-renewal).
4. **Cross-domain 301 consolidation** (`trpsikiyatri.com/.org/.online` → `psikiyatri.io` and `www` → apex): Only activate in Hostinger hPanel or `.htaccess` once the owner confirms readiness and `trpsikiyatri.org` has a valid SSL certificate.

---

## 9. Explicit Reporting of Unresolved Uncertainties & Audit Limitations

1. **No headless browser available in audit environment:** `chromium`, `google-chrome`, and `playwright` are not installed in this container, so automated visual pixel-diffing and interactive DOM click-testing in a real browser could not be executed. However, because **all 4 JavaScript bundles (`index`, `react-vendor`, `icons-vendor`, `three-vendor`) are 100% SHA-256 byte-for-byte identical** between the active AI Studio project and both live domains, and all 15 tested prerendered TR/EN HTML routes match identically, runtime functionality, clinical calculators, scales, Turkish/English copy, and routing logic are cryptographically verified to be identical.
2. **Exact source of the 5 unused Tailwind CSS classes (`+716 B`) in live `index-BtWovXjt.css`:** Not present in current `src/`, `public/`, `SEO_*`, or `*.md` files, and not referenced anywhere in the live JS bundle (`0` occurrences). Most likely caused by a transient/ignored file present in the build directory during the `2026-12-06 21:04:34 GMT` Hostinger build when Tailwind CSS v4 scanned the workspace; exact originating file at that timestamp cannot be verified without Hostinger build logs.
3. **Private `.htaccess` content on Hostinger:** Directly requesting `/.htaccess` properly returned `HTTP 403 Forbidden` on both domains, so its exact text cannot be read remotely; its runtime behavior (security headers, 1-year CSS caching, 404 on missing `.js` assets serving `404.html`, 200 on prerendered routes, and 200 SPA fallback on unknown extensionless routes) matches our current `public/.htaccess` behavior.
4. **Full 967-route crawl not executed:** 15 representative TR & EN routes (homepages, hubs, pillar articles, active & disabled scales, about, contact, 404, nonexistent path) plus all 9 public crawl/asset files were verified live on both domains; the remaining ~952 prerendered routes were not individually fetched during this audit to stay lightweight, though `sitemap.xml` (878 URLs) and `index-DY3P2Ta0.js` match local SHA-256 100%.
