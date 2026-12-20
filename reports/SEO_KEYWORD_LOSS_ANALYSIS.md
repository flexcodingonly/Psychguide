# TRPsych Labs — SEO Keyword & Metadata Loss Forensics (Engine 5.0/5.1 vs Pre-Engine-5)

## 1. Executive Summary
A commit-by-commit Git history forensic audit spanning all 54 repository commits (comparing pre-Engine-5 baseline `96b3afa1f64df56ba2deee02e5efaf291692e711`, Engine 5 head `ea7251c653f041d5c514a9125cbeb78778c47462`, and earlier historical commits) identified why `SEO_KEYWORD_REGISTRY.json` and `public/seo-routes.json` lost specificity and historical search expressions during the Engine 5.0/5.1 pass.

- **Total historical tuples inventoried:** `51,357` across `3,623` unique historical entities (`39,879` unique raw expressions across all commits; `38,350` in `96b3afa`).
- **Pre-Engine-6 unrecovered tuples (`missing_in_current`):** `4,586` tuples (`3,278` directly from `96b3afa` + `1,308` from earlier rich dataset commits).
- **Meta description truncation & boilerplate loss:** `946` routes in `96b3afa` exceeded `165` characters (`avgLength: 168.9`), whereas `ea7251c` choked every non-home route at `165` chars (`avgLength: 122.3`, `over165Count: 0`) and substituted generic fallbacks on `91` Turkish expanded A–Z / neuropsychiatry pages and `24` English A–Z pages.

## 2. Root-Cause Inventory of Losses

| Failure Mechanism | File / Rule | Exact Impact | Engine 6.0 Fix |
| --- | --- | --- | --- |
| Aggressive 95-char keyword cap & silent deletion | `scripts/semanticSeoEngine.ts` (`sanitizeKeywordCandidate`) | Dropped valid DSM-5-TR specifiers, CYP mechanisms, differential diagnoses, neuropsychiatry codes, and clinical protocols >95 chars | Raised limit to `220` chars (`primary`) / `280` chars (`secondary`, `synonyms`, `naturalLanguageQuestions`, `regionalVariants`), splitting only at `;`/`—`/`–` clause boundaries when >280 |
| Parenthetical content stripping | `scripts/semanticSeoEngine.ts` (pre-Engine-6 normalizer) | Stripped abbreviations and bilingual glosses such as `(MDB)`, `(MDD)`, `(YAB)`, `(GAD)`, `(OKB)`, `(OCD)`, `(TSSB)`, `(PTSD)` | Removed silent parenthetical stripping; preserved acronym and specifier glosses intact |
| Broken differential diagnosis splitting | `scripts/semanticSeoEngine.ts` (`splitDifferentialCandidates`) | Split blindly on `,` and capped `.slice(0, 3)`, producing dangling fragments (`and Obsessive-Compulsive Disorder differential diagnosis`, `or Bipolar II differential diagnosis`) | Preserved full compound string, normalized `, and ` / `, or ` / `, ve ` / `, veya ` before splitting, stripped leading conjunctions, removed `.slice(0, 3)` |
| Omitted dataset fields & phrasing shifts | `scripts/semanticSeoEngine.ts` | Dropped `d.category`, `enCat`, `m.indications`, `m.metabolismEnzymes`, `s.targetCondition`, `s.interpretation`, `se.firstLineAction`, `nmod.contraindications`, `az` `associatedConditions`, `patient` `trSlug hasta ve aile rehberi`, and pre-Engine-5 primary query forms | Merged and preserved both pre-Engine-5 canonical query phrasings and enriched Engine 5 phrasing cleanly |
| Wrong property access on side-effect management | `scripts/semanticSeoEngine.ts` (`se.immediateAction`) | `SIDE_EFFECT_MANAGEMENT_DATA` uses `firstLineAction`, leaving `se.immediateAction` `undefined` | Switched to `se.firstLineAction` |
| Mid-word `.slice()` truncations | `scripts/semanticSeoEngine.ts` (`patient-facts-myths-en`, `gl-compare-en`, `case-en`) | Created truncated fragments like `"Psychiatric medications numb you out, cause addiction, and change who"` | Removed mid-word `.slice(0, 60/70/90)` calls on keyword arrays |
| English copula subject-verb defects | `scripts/semanticSeoEngine.ts`, `src/i18n/enSymptomsData.ts` | Emitted ungrammatical `How is ... Symptoms ...?` / `what is Bipolar I & II Disorders` | Added `enCopulaForSubject` & `enCopulaForSymptomTerm` handling `&`/`and` compounds and plural heads including prepositional phrases (`Effects of ...`, `Symptoms in ...`) |
| Chemical/regulatory paren spacing bug | `scripts/semanticSeoEngine.ts` (`cleanPhrase`) | Split `25(OH)D` into `25 (OH)D` and `510(k)` into `510 (k)` | Restricted paren spacing fix to `3+` alpha letters before `2+` alpha letters |
| Hardcoded `165`-char choke inside `finalize()` | `src/utils/seoConfig.ts` + `src/utils/seoDescHelper.ts` | Truncated 800+ rich descriptions after `pickCleanMetaDesc` and caused single-sentence 240–320 char clinical definitions to fail `hasNaturalBoundaryWithinLimit` and fall back to generic boilerplate | Lifted `finalize()` and `formatCleanMetaDescription` limit to `225` (ceiling `240`), retried parenthetical-stripped prose before fallback, used `subtitleTr/En` and `professionalExplanationTr` instead of generic templates, and added 7 missing curated EN A–Z symptom guides |
| `SEO_HISTORICAL_META_BASELINE` `lastmod` gaps | `scripts/seoLastmodHelper.ts`, `scripts/generate-sitemap.ts` | Bulk-stamping risk when regenerating changed files without baseline date anchoring | Anchored unchanged baseline routes to `editorial-archive/SEO_HISTORICAL_META_BASELINE.json` and tracked `clinicalHash` + content `hash` (`2,711` dated, `11` untracked omitted, `536` preserving pre-Engine-6 dates) |

## 3. Reconciled Recovery Status (All 51,357 Historical Tuples)
- **Active in Registry (`active_in_registry`):** `40,549`
- **Restored to Active (`restored_to_active`):** `3,631`
- **Preserved Cross-Language (`preserved_cross_language`):** `4,818`
- **Deduplicated Under Normalized Equivalent (`archived_duplicate_normalized`):** `597`
- **Retained Internal Search & QuickSearch (`retained_internal_search`):** `186`
- **Malformed / Truncated / Leaked Expressions Replaced Cleanly (`malformed_replaced_in_active`):** `663`
- **Superseded by Clinical Dataset Updates (`superseded_by_clinical_update`):** `143`
- **Excluded Non-SEO / Bibliographic Citations (`excluded_pending_or_non_seo`):** `770`
- **Remaining Valid `missing_in_current`:** **`0`**
