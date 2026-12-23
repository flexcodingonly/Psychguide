# TRPsych SEO 7.6 — FULL 990 review, 227 draft/corrective descriptions, trends and sources

**Source:** `flexcodingonly/Psychguide`, `main` SHA `bf6269859bfc3b7ef0aa596a1207c9c6aed90352` (23 Dec 2026 audit). **GitHub integration only had read permission**; this package is for safe application to a checked-out repository, not a claim that the live site changed.

## What is actually done

- Historical 990 routes all **revisited** against GitHub source metadata and old descriptions; [full audit Page](https://chatgpt.com/space/page_4e5f770b246081919793e84fc728a811) has each historical/current pair and a first-pass status.
- 936/990 still shorter; 369 by at least 70 characters. These are **differences**, not automatically errors.
- 227 unique *proposed* page-specific descriptions = 79 previous curated + **148 newly drafted** (61 clinical diagnoses, 64 expanded A-Z, 27 medication-pharmacokinetic, less 4 duplicates already in curated set). The new 148 require source/body verification; they are not all ready to publish.
- All 990 get an explicit row, existing and proposed text, scope, body and bibliographic indicators, reason/status, and relevant current-source details via a free Python audit on the checked-out repository.
- Original prior remediation including 125 selective meta overrides, 24+81 historical decisions, 527 keyword exception dispositions, 17 medication half-life fixes, 159 medication summaries, routes/canonical/indexation remains protected.
- Includes 51 trend demand clusters and 223 natural query variants; 7 targeted medically-sourced content passages for existing shallow/high-value pages.

## Run without API/LLM cost

1. Unzip into the repo's `seo-mega-7-6/` directory (do not copy over existing source files).
2. Run: `python3 seo-mega-7-6/triage_and_prepare_990.py --root .` (READ-ONLY). This writes `reports/SEO_7_6_FULL_990/990_FINAL_DECISIONS.csv`, `.json`, bibliography queue, extractive lead candidates needing human review, safe code patches and trend actions.
3. Review the exact replacements, body coverage and primary source flags.
4. Run `python3 seo-mega-7-6/triage_and_prepare_990.py --root . --apply` to apply eligible *previously curated* changes only. To apply **new** drafts, first document per-path scientific approval in a JSON file (`approvals` entries containing `path`, an actual `https://` `source_url` and `reviewed:true`), then pass `--approval-file <path>` alongside `--include-source-verified-drafts` (A–Z) or `--include-primary-source-approved` (medication/diagnosis). Passing flags alone never authorizes changes. Existing keys are never replaced.
5. Regenerate static pages and run tests ONCE. No 990 separate AI prompts or 990 independent web API requests.

## Inventory

- `triage_and_prepare_990.py` — all-record reporting and safe patch generation.
- `targeted_meta_replacements.json` — prior 79 curated/meta proposals.
- `clinical_disorder_meta_additions.json` — 61 diagnosis-specific descriptions (verify DSM/ICD and body support).
- `expanded_az_meta_additions.json` — 64 specific rewritten A-Z descriptions (verify context).
- `medication_meta_additions.json` — 27 pharmacokinetic restore candidates (verify KÜB/SmPC and clinical context).
- `fix_three_clinical_source_sentences.mjs` — exact-match three English clinical correction guards from SEO 7.4.
- `UK_SEARCH_TRENDS_2026_12.csv` — 15 UK verified keyword-volume estimates, without inventing values.
- `SEARCH_TRENDS_51_CLUSTERS.csv` + `SEARCH_INTENT_GAP_PLAN.json` — existing pages, estimated demand, 223 natural variants.
- `TREND_CONTENT_GAPS_WRITTEN.md` — 7 ready source-grounded additions to insert only if missing.
- `SCIENCE_AND_SEO_GUARDRAILS.md` — clinical, citation and SEO preservation rules.
- `AI_STUDIO_SINGLE_PASS_7_6.txt` — zero-research one-run instruction to perform actual source changes.
- `UK_SEARCH_TRENDS_2026_12.csv` — UK-specific verified market estimates (15 keywords).
- `fix_three_clinical_source_sentences.mjs` — three evidence-guided, exact-match source corrections; dry-run by default.
- `APPROVALS_EXAMPLE.json` — explicit path-by-path verified source approval form.
- `79_META_FINAL_PROPOSALS.csv`, `EVIDENCE_AND_SOURCES.md`, `HISTORIC_7_3_CONTEXT.md` — previously produced audit supporting material.

## Not yet complete

- Clinical source verification of all 990 descriptions against external primary documents has **not** been performed, and the 148 new proposals are drafts pending validation. The file report distinguishes these from ready repairs. Unresolved candidate descriptions are copied **only from existing lead text** to an explicit read-only file `EXTRACTIVE_LEAD_DRAFTS_NEED_REVIEW.csv`; they are not automatically published. Do not present a 990-row automated inspection as a 990-item medical signoff.
- In the live repository, the script has not been executed or the build/test run with these changes; a synthetic fixture smoke test is provided as structural validation only.
- Not all 936 shorter descriptions should be restored: some are legitimately concise while detailed facts remain in the page body. Goal is evidence-based corrections, not character-count restoration.
