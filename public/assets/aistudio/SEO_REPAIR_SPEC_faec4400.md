# TRPsych Labs — Source-Grounded Targeted SEO Repair Specification

**Audited repository:** `flexcodingonly/Psychguide`  
**Audited commit:** `9c33f5bb8c25774ea7bbd568b8e9a79c041e958f`  
**Date:** 2026-12-22  
**Scope:** Three targeted SEO-data issues, **not** a canonical or website migration.

## Verified facts (from GitHub source, independently cross-compared)

| Finding | Verified value |
|---|---:|
| Indexable routes | 2,722: 1,361 TR + 1,361 EN |
| Canonical source domain | `https://trpsikiyatri.com` |
| Separate active second domain | `https://psikiyatri.io`, no global redirect |
| Current keyword entities | 3,622 |
| Current declared mapped queries | 48,141 |
| Current declared search intents | 45,180 |
| Historic keyword archive | 51,357 records |
| Old active/restored expressions compared | 44,180 |
| Same-entity verified active expression matches | 43,653 |
| Historical active/restored mismatch (same-entity) | 527 |
| Mismatches found in a different entity | 254 |
| Mismatches not found in the active entity keyword fields | 273 |
| English medication meta pages with generic CYP450 phrase | 148 of 159 |
| Historical vs current descriptions identical | 1,112 |
| Historical vs current descriptions shortened | 1,044 |
| Historical vs current descriptions lengthened | 566 |
| Shortened by ≥70 characters | 547 |
| SEO Recovery 7.0 last-commit route deletes | 0 |
| SEO Recovery 7.0 changed meta descriptions | 1 intentional repair |

*Important distinction: the 527 mismatches are **not** proven valuable lost keywords; wrong association and generic boilerplate are common. Likewise, a shortened meta description does **not** prove the page body has been shortened.*

## Root cause A: English medication generator

**Source:** `src/i18n/enContentMap.ts`, `getEnglishMedicationSeo`, approximately lines 2688–2738 in audited revision.

The first-priority `candidates` entry always includes `CYP450 interactions and monitoring` if a short half-life is available. The `isNonCyp` flag controls only the title (`CYP450` vs `Pharmacology`), **not** the description candidate.

The `seoConfig.ts` call passes `localized.halfLife`, `localized.indications?.[0]`, `localized.metabolismEnzymes?.[0]`, but current candidate selection places the generic CYP statement first. Solution: make description selection conditional on verified, localized pharmacokinetic evidence, not on the mere presence of a half-life.

**Do not falsely conflate** CYP-mediated elimination, UGT glucuronidation, unchanged renal excretion, and pharmacodynamic interaction monitoring. Several agents have important *drug interactions* even when CYP450 enzymes do not metabolize them.

**High-priority clinically grounded phrasing ideas — EDITORIAL EXAMPLES ONLY, verify source data and license/guidelines before publication:**

- Lithium: dosing; renal clearance; serum lithium, renal and thyroid monitoring; clinically meaningful interacting medications.
- Pregabalin/gabapentin: renal clearance and dose adjustment; sedation/safety monitoring; **not** CYP450 metabolism.
- Lamotrigine: UGT glucuronidation, gradual titration, valproate interaction and rash precautions.
- Lorazepam/oxazepam: glucuronidation; sedation, dependence and clinical monitoring.
- Amisulpride/sulpiride: predominantly renal elimination; QTc and prolactin safety where documented.
- Naloxone: opioid reversal and repeat monitoring for recurrent respiratory depression, not a CYP-focused antidote snippet.
- Valproate: glucuronidation and other pathways, lamotrigine interaction, reproductive and hepatic precautions.
- Olanzapine: CYP1A2 where relevant, metabolic adverse effects, monitoring.

When a source field is Turkish or ambiguous, do not blindly truncate/translate it via `.slice()`; use verified English source data or a truthful non-specific fallback and flag clinical review. One known issue: the English paliperidone meta includes `Minimal hepatik metabolizma clearance`.

## Root cause B: historical keyword audit's overly permissive exception

**Sources:** `tests/seo-zero-loss-6-0.test.ts` (approximately lines 299–349), `scripts/validate-seo.ts` (approximately lines 825–855), `editorial-archive/SEO_HISTORICAL_INVENTORY.json` and `SEO_KEYWORD_REGISTRY.json`.

`CHK-21` counts records with status `missing_in_current`; this does **not** prove content parity. The later independent test searches actual fields but expressly exempts missing matches under `med-en-*` and `az-en-*`. I reproduced these counts from the repository:

- Active/restored: **44,180** historical expressions;
- Verified on their original active entity: **43,653**;
- Missing on original entity: **527**;
- Present on other active entities: **254**;
- Absent from the active entity registry fields: **273**.

Many are obvious boilerplate or inaccurate context, not useful SEO losses. Example: unrelated diagnostic synonyms attached to an English A–Z symptom route; historical English medication entries containing Turkish pharmacokinetic text. It is **unsafe** to simply re-add all 527.

Use review classes: `VALID_RESTORE`, `VALID_MAPPED_ELSEWHERE`, `INVALID_BOILERPLATE`, `CROSS_LANGUAGE_LEAK`, `STALE_ARCHIVE_STATUS`, `REQUIRES_CLINICAL_REVIEW`. Each record needs explicit decision and substantiation. Keep the original archive immutable and create a separate reviewed disposition manifest; update tests to ensure no entry silently escapes classification.

## Root cause C: meta description shortening is not automatically content loss

**Sources:** `editorial-archive/SEO_HISTORICAL_META_BASELINE.json` (pre-Engine-5), `public/seo-routes.json` (latest).

All **2,722** routes retain their identifiers. However, 1,044 descriptions are shorter than historic originals, 943 by ≥30 characters and 547 by ≥70. Of 1,044 shortened descriptions, **290** preserve the original meta description string somewhere in the current main lead (or as a substring); the rest may still preserve meaning in semantically revised prose. The count alone does not establish body content loss.

**Verified preserved detail examples:**

- `/bireysel/belirtiler/normal-yaslanma-vs-mci-vs-demans`: the extended clinical differentiation is still in `lead`.
- `/bireysel/belirtiler/atipik-depresyon-ozellikleri`: DSM-5-TR atypical feature examples still in `lead`.
- `/bireysel/belirtiler/karma-ozellikli-duygudurum-donemi`: opposite-pole examples and nonspecific agitation caveat still in `lead`.
- `/en/everyone/symptoms/valproate-reproductive-safety-restrictions`: reproductive-regulatory context still in `lead`.
- `/klinik/tedaviler/naloxone`: recurrent sedation warning still in `lead`.
- `/merak/limerence` and `/merak/orthosomnia`: fuller contextual descriptions remain in `lead`.

A good meta description is a concise and accurate search snippet, not a storage location for the full medical definition. The right correction is **selective clinical meaning recovery**, not automatically restoring 300–527 character old descriptions or using 160-character truncation.

## Preserve source content / compare independently

- `public/seo-routes.json`: HTML prerender source metadata, title/description/lead/sections/medical references.
- `SEO_CONTENT_MAP.json`: 2,722 route-to-topic mappings; exact path parity.
- `SEO_KEYWORD_REGISTRY.json`: 3,622 current entity mappings, 48,141 declared unique mapped queries.
- `editorial-archive/SEO_HISTORICAL_INVENTORY.json`: 51,357 historical classification records (do not overwrite).
- `editorial-archive/SEO_HISTORICAL_META_BASELINE.json`: pre-Engine-5 meta baseline (do not overwrite).
- `src/data/seoLastmodManifest.json`: content hash dates (do not bulk-date today).
- `src/i18n/enContentMap.ts`: actual English drug SEO generator.
- `src/utils/seoConfig.ts`: callsite and metadata finalization.
- `src/data/medicationsData.ts` and `src/i18n/*`: clinical source of drug-specific data.
- `tests/seo-zero-loss-6-0.test.ts`: historical keyword test with exceptions.
- `scripts/validate-seo.ts`: CHK-21 historical label check.

## Before/after acceptance

- No removed route paths, no new noindex, no canonical/hreflang/redirect changes, no changes to clinical body fields, headings, medications or safety text.
- At least source-correct the 148 generic medication descriptions; title should change only if truly misleading.
- Explicitly classify 527 historical discrepancies; do not inject low-quality keywords or erase the archive.
- For historical meta, classify 24 curated priority URLs plus the 120 ranked review queue, editing only those with demonstrated misleading loss of meaning.
- Preserve sources and existing clinical review markers; no invented publication dates.
- Rebuild deterministic SEO assets and rerun full tests. Report exact changes, not just counts.
- No live GSC/Hostinger assertions without live access.
