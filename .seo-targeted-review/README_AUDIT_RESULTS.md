# TRPsych Targeted SEO Source Audit

- Git HEAD: unavailable (workspace missing .git history)
- Indexable routes: 2722 (TR 1361, EN 1361); noindex: 0
- English generic CYP450 medication descriptions: **0** / 159
- Historical active/restored keyword expressions: 44180; same-entity exact normalized match: **43653**
- Mismatched historical active/restored keywords: **527**; found under another entity: 254; absent from core active entity fields: 273
- Meta descriptions shorter than pre-Engine-5: **990**; shorter >=70 chars: 456
- High-priority meta review: 24 curated targets plus ranked review CSV. **Do not bulk lengthen all shortened descriptions.**
- Protected-field preservation check: **PASS**

## Critical caveats
1. A historical keyword classified as active may be absent from active entity fields; 527 exceptions require classification, **not automatic restoration**.
2. Shorter meta descriptions often coexist with full clinical information in `lead`/`sections`; shortening alone does not demonstrate page content loss.
3. Do not change canonical, redirects, two-domain access, sitemap strategy, keyword inventory or scientific content as part of this targeted repair.
4. Live browser, Hostinger, GSC and Google index status cannot be established from these local source files.

## Generated files
- `00_immutable_prechange_snapshot.json` (written once only)
- `01_medication_source_grounded_targets.json` / `01_medication_targeted_fix.csv`
- `02_historical_keyword_527_exceptions.json` / `.csv`
- `03_meta_historical_all_changed.json` / `03_meta_1044_shorter.csv`
- `04_meta_prioritized_120.csv`
- `05_machine_readable_summary.json`

Run the script again after modifications to see protected-field and keyword-baseline comparisons. **Never delete the initial snapshot to suppress a failed test.**
