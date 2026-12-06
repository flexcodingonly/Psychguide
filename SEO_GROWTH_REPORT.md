# TRPsikiyatri (psikiyatri.io) — 360° Medical SEO & Organic Discoverability Growth Report

> **Platform:** TRPsikiyatri (`https://psikiyatri.io`) · **Studio:** TRPsych Labs · **Clinical Editor:** Dr. Mehmet Doğuş Sönmez (Psychiatrist & Psychotherapist)  
> **Editorial Policy:** Independent physician-led scientific and educational psychiatry platform. No fabricated search volumes, rankings, backlink counts, or unverified institutional claims appear in this report.

---

## 1. Executive Summary & Verified Platform Inventory

TRPsikiyatri has been upgraded from a Turkish-focused single-page application into a fully indexable, statically prerendered, bilingual (**Turkish `/` + English `/en`**) medical psychiatry knowledge platform with synchronized Express server-side SEO rendering and Apache/cPanel deployment artifacts.

| Content Pillar | Verified Count | Bilingual Indexing Status |
| --- | ---: | --- |
| Psychiatry Core Pillar Pages (*Psikiyatri nedir*, *Psikiyatrist nedir*, *Psikiyatrist–psikolog farkı*, *Psikiyatri neye bakar*) | 4 TR + 4 EN | Indexed (`priority: 0.95`, FAQPage + DefinedTerm JSON-LD) |
| Patient & Family Condition Guides (Complete) | 15 TR + 15 EN | Indexed (`MedicalCondition` + `FAQPage` JSON-LD) |
| Symptoms & Psychiatry A–Z Encyclopedia | 176 TR + 176 EN | Indexed (`DefinedTerm` + `FAQPage` JSON-LD) |
| Clinical Psychiatric Disorders (DSM-5-TR / ICD-11) | 76 TR + 76 EN | Indexed (`MedicalCondition` + `ICD-11 MedicalCode`) |
| Psychotropic Medication Monographs | 99 TR + 99 EN | Indexed (`Drug` + `DrugClass` JSON-LD) |
| Interactive Validated Clinical Rating Scales | 7 TR + 7 EN | Indexed (`PHQ-9`, `GAD-7`, `EPDS`, `ASRS`, `CGI`, `FTND`, `ASEX`) |
| Emergency Psychiatry Protocols | 6 TR + 6 EN | Indexed (`MedicalWebPage`) |
| Special Clinical Areas (CLP, Perinatal, Geriatric, Addiction, Sleep, Neuropsychiatry, Child, Forensic) | 8 TR + 8 EN | Indexed (`MedicalWebPage`) |
| Psychodynamic Clinical Readings | 20 TR + 20 EN | Indexed (`Article`) |
| Interactive 3D Neurobiology & Pharmacology Labs | 10 TR + 10 EN | Indexed (`MedicalWebPage`) |
| Draft Patient Condition Placeholders (Excluded) | 10 topics | `noindex, follow`, excluded from all sitemaps |
| Reference-Only / Copyright-Restricted Scales (`scoringEnabled: false`) | 34 scales | `noindex, follow`, excluded from all sitemaps |

---

## 2. Implemented Technical, Semantic & Bilingual SEO Improvements

### 2.1 Brand Identity & Entity Authority
- Unified platform identity as **TRPsikiyatri** across `<title>`, `og:site_name`, Schema.org `WebSite` (`name: "TRPsikiyatri"`), `Organization` (`TRPsych Labs`), and `Person` (`Dr. Mehmet Doğuş Sönmez`).
- Exact optimized homepage titles:
  - **TR:** `TRPsikiyatri | Psikiyatri, Ruh Sağlığı ve Klinik Rehber`
  - **EN:** `TRPsikiyatri | Psychiatry & Psychopharmacology Reference`
- Legitimate brand variations (`TR Psikiyatri`, `psikiyatri.io`, `trpsikiyatri.com`, `trpsikiyatri.org`, `trpsikiyatri.online`, `TRPsych Labs`) placed cleanly in structured `alternateName` / `sameAs` fields; typo variants (`trpsikiyari`, `pskiyatri`, `psikiyatr`) mapped **exclusively inside internal search** (`QuickSearchModal`), never in public copy.

### 2.2 Bilingual URL Symmetry & Reciprocal Hreflang
- Every indexable Turkish URL maps 1:1 to a native English URL with symmetric `<link rel="alternate" hreflang="tr">`, `<link rel="alternate" hreflang="en">`, and `<link rel="alternate" hreflang="x-default">`:
  - `/` ↔ `/en`
  - `/bireysel/belirtiler/psikiyatri-nedir` ↔ `/en/everyone/symptoms/what-is-psychiatry`
  - `/bireysel/hastalik/depresyon` ↔ `/en/everyone/condition/depression`
  - `/klinik/tanilar/mdd` ↔ `/en/clinical/disorders/mdd`
  - `/klinik/tedaviler/sertraline` ↔ `/en/clinical/medications/sertraline`
  - `/klinik/olcekler/phq9` ↔ `/en/clinical/scales/phq9`
- Canonical URLs always resolve strictly to `https://psikiyatri.io` (eliminating `localhost` or duplicate-domain canonical leakage).

### 2.3 Crawlability, Static Prerendering & Zero Soft-404 Architecture
- **Express Server (`server.ts`):** Fully bilingual route resolver powered by `public/seo-routes.json`. Returns HTTP `200` for `/en` and every valid TR/EN route, HTTP `200` + `noindex, follow` for disabled scales and draft patient pages, and **true HTTP `404`** + `noindex, follow` for invalid URLs—while injecting dynamic `<html lang>`, `<title>`, `<meta description>`, canonical, reciprocal `hreflang`, route-specific JSON-LD, and semantic `<main>` HTML content.
- **Static cPanel Prerendering (`scripts/build-cpanel.ts`):** Every valid TR and EN route is prerendered into its own static `index.html` inside `dist/` and `dist-cpanel/`, accompanied by `404.html` (`noindex, follow`) and hardened `.htaccess` (`DirectorySlash Off`, gzip compression, static caching, legacy slug 301s, and `ErrorDocument 404 /404.html`).
- **Bundle Splitting (`vite.config.ts`):** Isolated heavy `three` (`three-vendor`), `lucide-react`, and `react` bundles to protect LCP/INP on editorial pages.

### 2.4 Sitemaps, Robots & AI Search Discoverability
- Generated synchronized `sitemap.xml` (combined TR+EN), `sitemap-tr.xml`, `sitemap-en.xml`, and `sitemap-trpsikiyatri.xml` with `xhtml:link` reciprocal alternates and `<image:image>` annotations on hub pages.
- Updated `public/robots.txt` with crawl-budget protection (`Disallow: /*?q=`, `Disallow: /*?search=`, `Disallow: /api/`) while permitting search and AI research crawlers.
- Upgraded `public/llms.txt` and `public/llms-full.txt` to bilingual TR + EN with direct links to all 4 pillar pages, disorders, medications, active scales, and clinical safety disclaimers.

### 2.5 Conversational Search Intelligence
- Built `src/i18n/seoKeywordRegistry.ts` and `SEO_KEYWORD_REGISTRY.json`, wiring 13 conversational distress query groups and 25+ typo/shorthand synonym maps into `QuickSearchModal.tsx` with explicit non-diagnostic educational caution notices.

---

## 3. Domain Consolidation Strategy (Requires Owner Verification)

TRPsych Labs currently operates four domain names:
- **Primary Canonical Candidate:** `https://psikiyatri.io`
- **Secondary Domains:** `trpsikiyatri.com`, `trpsikiyatri.org`, `trpsikiyatri.online`

**Recommended Action (Do NOT activate until DNS/SSL on all domains is confirmed):**
1. Keep `https://psikiyatri.io` as the single canonical origin for all search engines.
2. Once SSL certificates are active on `trpsikiyatri.com`, `trpsikiyatri.org`, and `trpsikiyatri.online`, uncomment the path-preserving `301` consolidation block in `public/.htaccess` (or configure Cloudflare Page Rules / Bulk Redirects) so requests such as `https://trpsikiyatri.com/klinik/tanilar/mdd` permanently redirect to `https://psikiyatri.io/klinik/tanilar/mdd`.
3. Never serve identical un-redirected copies on multiple domains long-term, as it splits link equity and crawl budget.

---

## 4. Google Search Console & Bing Webmaster Tools Setup Checklist

### 4.1 Google Search Console (GSC)
1. **Verify Domain Property:** Add `psikiyatri.io` as a **Domain property** via DNS `TXT` record at your registrar/Cloudflare so both `www`/`non-www` and `http`/`https` signals consolidate cleanly.
2. **Submit Sitemaps:** Submit all three sitemaps under *Indexing → Sitemaps*:
   - `https://psikiyatri.io/sitemap.xml`
   - `https://psikiyatri.io/sitemap-tr.xml`
   - `https://psikiyatri.io/sitemap-en.xml`
3. **Inspect Priority URLs:** Run *URL Inspection → Request Indexing* on:
   - `https://psikiyatri.io/` and `https://psikiyatri.io/en`
   - All 4 Turkish + 4 English pillar pages (`psikiyatri-nedir`, `psikiyatrist-nedir`, `psikiyatrist-psikolog-farki`, `psikiyatri-neye-bakar`)
   - `/klinik`, `/en/clinical`, `/bireysel/belirtiler`, `/en/everyone/symptoms`
4. **Verify Rich Results & Indexing:**
   - Test representative URLs in Google Rich Results Test (`WebSite`, `MedicalWebPage`, `MedicalCondition`, `Drug`, `FAQPage`, `BreadcrumbList`).
   - Confirm disabled scales (e.g. `/klinik/olcekler/ymrs`) report *Excluded by ‘noindex’ tag* rather than Soft 404.
   - Monitor *Core Web Vitals* (Mobile & Desktop) monthly.

### 4.2 Bing Webmaster Tools & IndexNow
1. Import verified property directly from Google Search Console or verify via DNS `CNAME`/`TXT`.
2. Submit `https://psikiyatri.io/sitemap.xml`, `sitemap-tr.xml`, and `sitemap-en.xml`.
3. Optional future enhancement: enable **IndexNow** key file at `/public/<key>.txt` to ping Bing/Yandex automatically on content updates.

---

## 5. Privacy-Safe Analytics & KPI Measurement Framework (KVKK / GDPR Aligned)

Because TRPsikiyatri serves users researching sensitive mental health symptoms, **never deploy invasive ad-tech pixels, retargeting scripts, or session-replay tools that capture health queries or clinical scale inputs.**

- **Recommended Analytics Stack:** Self-hosted Umami or Plausible Analytics (cookieless, IP-anonymized, zero cross-site tracking), paired with Google Search Console API data.
- **Strictly Prohibited Data Collection:** Never log scale answers (PHQ-9, GAD-7, EPDS), clinical calculator patient parameters (QTc, CrCl, weight, lithium level), or raw free-text distress queries linked to personal identifiers.
- **Core Organic KPIs to Track Monthly (via GSC + Cookieless Analytics):**
  1. Branded organic impressions & clicks (`TRPsikiyatri`, `TR Psikiyatri`, `psikiyatri.io`, `TRPsych Labs`, `Dr. Mehmet Doğuş Sönmez`)
  2. Non-branded pillar page CTR & average position (`psikiyatri nedir`, `psikiyatrist psikolog farkı`, `what is psychiatry`)
  3. Index coverage ratio (`Indexed` vs. `Discovered – currently not indexed` across TR vs. EN segments)
  4. Clinical tool engagement (organic landing sessions on `/klinik/tablolar`, `/klinik/olcekler/phq9`, `/klinik/tedaviler/*`)
  5. Language switcher conversion (`/` ↔ `/en`) and zero-result internal search rate (aggregated, anonymized keyword counts only)

---

## 6. Ethical Medical PR, Academic Citation & Off-Page Authority Roadmap

1. **Physician Identity Alignment (E-E-A-T):** Link Dr. Mehmet Doğuş Sönmez's verified professional profiles (ORCID, Google Scholar, ResearchGate, LinkedIn, GitHub for TRPsych Labs) back to `https://psikiyatri.io/hakkinda` and `https://psikiyatri.io/en/about`, and add verified profile URLs into `Person.sameAs` in `seoConfig.ts` once confirmed.
2. **Medical Education & Residency Utility:** Share interactive non-commercial tools (QTc/CYP450 calculators, 3D Synaptic & Brain Circuit labs, DSM-5-TR/ICD-11 comparison charts) with psychiatry resident study groups, medical student clubs, and psychiatry education newsletters.
3. **Open Reference Assets:** Publish downloadable/citable clinical summaries (e.g., CYP450 interaction tables, antipsychotic switching principles, patient psychoeducation handouts) with clear citation blocks (`Sönmez MD. TRPsikiyatri / TRPsych Labs. https://psikiyatri.io`).
4. **Wikipedia & Wikimedia Commons Contributions (Ethical):** Contribute well-sourced Turkish psychiatric terminology improvements using primary peer-reviewed literature; never spam promotional links.

---

## 7. Ready-to-Use Bilingual External Profile Copy

### Turkish Profile Copy
- **Kısa Bio (160 karakter):**  
  `TRPsikiyatri (psikiyatri.io) — Dr. Mehmet Doğuş Sönmez ve TRPsych Labs tarafından geliştirilen bağımsız bilimsel psikiyatri, ruh sağlığı ve psikofarmakoloji platformu.`
- **Orta Tanıtım (LinkedIn / Akademik Profiller):**  
  `TRPsikiyatri (psikiyatri.io), Psikiyatrist ve Psikoterapist Dr. Mehmet Doğuş Sönmez tarafından TRPsych Labs çatısı altında yürütülen bağımsız, hekim liderliğinde iki dilli (Türkçe ve İngilizce) bilimsel psikiyatri başvuru platformudur. DSM-5-TR, ICD-11, Maudsley, Stahl, APA, CANMAT, NICE ve TPD literatürü temelinde 76 tanı rehberi, 99 psikotrop ilaç monografı, 176 Psikiyatri A–Z kavramı, valide klinik ölçekler, QTc/CYP450 hesaplayıcıları ve 10 interaktif 3D nörobiyoloji laboratuvarı sunar. Eğitim ve klinik referans amaçlıdır; tanı veya tedavi hizmeti vermez.`

### English Profile Copy
- **Short Bio (160 characters):**  
  `TRPsikiyatri (psikiyatri.io) — Independent physician-led bilingual psychiatry, mental health & psychopharmacology reference by Dr. Mehmet Doğuş Sönmez (TRPsych Labs).`
- **Medium Profile Description (ORCID / LinkedIn / ResearchGate / GitHub):**  
  `TRPsikiyatri (psikiyatri.io) is an independent, physician-led bilingual (Turkish and English) scientific psychiatry and psychopharmacology platform created by Psychiatrist & Psychotherapist Dr. Mehmet Doğuş Sönmez under TRPsych Labs. Grounded in DSM-5-TR, ICD-11, Maudsley, Stahl, APA, CANMAT, NICE, and WHO guidance, it provides 76 disorder references, 99 psychotropic drug monographs, a 176-entry Psychiatry A–Z encyclopedia, validated clinical rating scales, QTc/CrCl/CYP450 calculators, and 10 interactive 3D neurobiology labs for clinicians, trainees, researchers, and the general public. Educational reference only.`

---

## 8. Ongoing Maintenance & Next Steps

1. Run `npm run build:cpanel` before every production upload to regenerate bilingual sitemaps, prerendered HTML files, `dist-cpanel/`, and `SEO_VALIDATION_REPORT.md`.
2. Add verified external academic profile URLs (`ORCID`, `LinkedIn`, `GitHub`) to `Person.sameAs` once confirmed by Dr. Mehmet Doğuş Sönmez.
3. Follow the phased editorial roadmap in `SEO_CONTENT_GAP_REPORT.md` to graduate the 10 draft patient guides from `noindex` to full indexed publication.
