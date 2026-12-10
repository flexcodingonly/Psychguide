# RESEARCH_HUB_REPORT.md — Phase 05 Research & Scientific Innovation Hub

**Platform:** TRPsikiyatri (`https://psikiyatri.io`)  
**Routes:** `/arastirmalar` (Turkish) · `/en/research` (English)  
**Scope:** Phase 05 — Dedicated Bilingual Evidence-Appraisal & Landmark Trials Hub  
**Verification Date:** December 10, 2026

---

## Executive Summary

Built and integrated the **Research & Scientific Innovation Hub** (`/arastirmalar` and `/en/research`) backed by **25** curated bilingual (`tr`/`en`) evidence entries across all **9** required clinical research domains (**21** practice-informing entries, **4** explicitly marked `changesPractice: false` to prevent premature hype adoption).

| Metric | Result | Status Label |
| --- | --- | --- |
| Research Categories (`RESEARCH_CATEGORIES`) | **9 / 9** required domains implemented | `IMPLEMENTED` |
| Curated Bilingual Studies (`RESEARCH_STUDIES_DATA`) | **25** studies (17 modern breakthroughs + 8 landmark archive trials) | `IMPLEMENTED` |
| Verified Primary Identifiers (`https://` URLs + PMIDs/DOIs/FDA codes) | **25 / 25** verified via `npm test` | `IMPLEMENTED` |
| Explicit *"Does This Change Practice Today?"* Verdict (`changesPractice`) | **25 / 25** (**21** Yes / **4** Not Yet) | `IMPLEMENTED` |
| Mandatory Study Limitations & COI Disclosure Blocks | **25 / 25** bilingual (`tr` & `en`) | `IMPLEMENTED` |
| TR/EN Routing, TopNavHeader, Mobile Menu, Home Banner, Footer, & `Ctrl+K` Search | Full UI & deep-link state wiring | `IMPLEMENTED` |
| Static HTML Prerendering, `sitemap-tr/en.xml`, `llms.txt`, & `SEO_VALIDATION_REPORT` | Included & validated (`14/14` SEO checks PASS) | `IMPLEMENTED` |
| Interactive Desktop/Mobile Browser Clickthrough in Live Preview | Build/SSR/unit-tested; live visual screenshot check not executed in this turn | `UNVERIFIED` |

---

## Coverage Across All 9 Research Domains

| # | Category ID | Curated Entries (PMID / DOI / Official Anchor) | Practice Impact Flag | Status |
| --- | --- | --- | --- | --- |
| 1 | `novel_pharma` | EMERGENT-2 KarXT (`PMID: 38104575`), EMERGENT-3 KarXT (`PMID: 38691387`), SKYLARK Zuranolone (`DOI: 10.1176/appi.ajp.20220785`), GEMINI AXS-05 (`PMID: 35640035`) | 4 / 4 regional/clinical relevance | `IMPLEMENTED` |
| 2 | `interventional` | ELEKT-D Ketamine vs ECT (`DOI: 10.1056/NEJMoa2302399`), Stanford SAINT iTBS (`DOI: 10.1176/appi.ajp.2021.20101429`) | 2 / 2 specialist tertiary relevance | `IMPLEMENTED` |
| 3 | `psychedelics` | COMP360 Psilocybin Phase 2b (`PMID: 36322843`), FDA CRL Lykos MDMA (Aug 2024 FDA Action) | **0 / 2 (`changesPractice: false`)** — investigational / unapproved | `IMPLEMENTED` |
| 4 | `neuroimmunology_metabolic` | Hendershot Semaglutide AUD Phase 2 RCT (`PMID: 39937469` — **not yet routine care**), Autoimmune/NMDAR Psychosis Boundaries (`DOI: 10.1016/S2215-0366(19)30290-1`) | 1 False / 1 True (red-flag differential) | `IMPLEMENTED` |
| 5 | `circadian_sleep` | Daridorexant Lancet Neurol (`PMID: 35065056`), Lemborexant SUNRISE-1 (`PMID: 31794029`) | 2 / 2 DORA pharmacology context | `IMPLEMENTED` |
| 6 | `digital_ai` | Rejoyn CT-152 MIRAI / FDA 510(k) K231209 (**adjunctive/insufficient stand-alone replacement**, `changesPractice: false`), WHO Clinical AI Ethics & Governance (2024) | 1 False / 1 True (governance boundaries) | `IMPLEMENTED` |
| 7 | `precision_pgx` | CPIC 2023 CYP2D6/CYP2C19 SSRI Dosing Guideline (`PMID: 37032427`) | 1 / 1 targeted dosing only (rejects routine PGx panels) | `IMPLEMENTED` |
| 8 | `neurodegeneration` | Clarity AD Lecanemab (`PMID: 36449413`), TRAILBLAZER-ALZ 2 Donanemab (`PMID: 37459141`) | 2 / 2 with EMA/MHRA ApoE4 exclusion & ARIA warnings | `IMPLEMENTED` |
| 9 | `landmark_archive` | STAR*D (`PMID: 17074942`), CATIE (`PMID: 16172203`), CUtLASS 1 (`PMID: 17015810`), BALANCE (`DOI: 10.1016/S0140-6736(09)61828-6`), STEP-BD (`PMID: 17392295`), MTA (`PMID: 10591283`), TADS (`PMID: 15317800`), POTS Pediatric OCD (`PMID: 15507582`) | 8 / 8 foundational clinical insights | `IMPLEMENTED` |

---

## Architecture & SEO Artifacts Added

- **Data & Verification:** `src/data/researchHubData.ts` (strict TypeScript schema separating methodology, sample size, primary outcomes, limitations, conflict-of-interest disclosures, and regional approval reality).
- **UI View:** `src/components/ResearchHubView.tsx` (lazy-loaded `17.32 kB` gzipped `4.96 kB` chunk, keyboard-friendly master-detail layout adhering to `#F7F8F6` / `#0F1C2E` / `#D5DEE7` editorial design tokens and zero-pill discipline).
- **Routing & Discovery:** `src/utils/seoConfig.ts`, `src/utils/navigation.ts`, `src/App.tsx`, `src/components/TopNavHeader.tsx`, `src/components/HomePortalView.tsx`, `src/components/QuickSearchModal.tsx`, `src/i18n/uiStrings.ts`.
- **GEO / Sitemaps / Prerendering:** `scripts/generate-sitemap.ts` and `scripts/seoHtmlRenderer.mjs` emit static semantic HTML for `/arastirmalar` and `/en/research` with structured summary tables, schema `MedicalWebPage` metadata, citations, and clean `llms.txt` / `llms-full.txt` entries.
