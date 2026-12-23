# Scientific/SEO quality rules

This package is a content repair proposal and full historical comparison, **not** an independent physician-level sign-off of 990 items and not a guarantee of better Google ranking. During this turn the connected GitHub integration is **read-only**: branch creation returned HTTP 403. No GitHub changes were made.

## Strict priorities

1. Treat `src/utils/selectiveMetaOverrides.ts` existing keys as immutable unless a separately confirmed critical error exists.
2. 990 historical descriptions were shorter. Shortness is **not** itself a Google ranking factor or clinical loss; prioritize missing qualifiers and broken sentence syntax.
3. For 227 unique prepared proposed descriptions, check matching current route body and references. 61 clinical templates are clinician-oriented **drafts** requiring primary-source checking; 27 medication PK drafts require KÜB/DailyMed/SmPC confirmation; the expanded-A–Z templates are source-derived but not independently medically certified.
4. Do not publish a meta description describing content that the page itself does not support. Flag `BODY_SUPPORT_NEEDED` and amend the page from verified sources rather than putting unsupported claims in metadata.
5. Do not auto-copy 400–500 character old metadata verbatim. Select helpful facts from the old content and write a precise, truthful description if needed.
6. Use existing 51 market seed clusters for content gap/ownership, not automated keyword stuffing. Google may generate its own snippets regardless of meta.
7. Existing 527 keyword exception decisions, 24 priority/81 selective repairs, 17 half-life fixes, 159 medication SEO updates, dual-language alternate links, canonic URLs and 2,722 URLs stay intact.
8. Preserve clinical references and never fabricate a PMID, DOI, regulatory approval, exact dose or physician signoff.
9. Gate completion on full diff, tests and build only once. Do not assert Search Console indexing changes from repository tests alone.

## Trusted source starting points

- Google Search Central snippet and description documentation: https://developers.google.com/search/docs/appearance/snippet
- NICE adult ADHD: https://www.nice.org.uk/guidance/ng87/chapter/recommendations
- NICE depression: https://www.nice.org.uk/guidance/ng222/chapter/recommendations
- NICE borderline: https://www.nice.org.uk/guidance/cg78/chapter/1-guidance
- NICE dementia: https://www.nice.org.uk/guidance/ng97/chapter/recommendations
- NICE autism adults: https://www.nice.org.uk/guidance/cg142/chapter/recommendations
- NICE perinatal mental health: https://www.nice.org.uk/guidance/cg192/chapter/recommendations
- WHO ICD-11 browser: https://icd.who.int/
- APA ECT: https://www.psychiatry.org/patients-families/ect
- NINDS FND: https://www.ninds.nih.gov/health-information/disorders/functional-neurologic-disorder
- FDA labels: https://dailymed.nlm.nih.gov/dailymed/
- TİTCK: https://www.titck.gov.tr/

Search volume figures in SEARCH_TRENDS_51_CLUSTERS.csv come from 2026-12-23 OpenSEO work, and are third-party estimates. Unmeasured variant volumes must be left blank.
