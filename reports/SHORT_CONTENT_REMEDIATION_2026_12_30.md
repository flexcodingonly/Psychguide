# Short Content Remediation Audit — 2026-12-30

- **Total indexable routes**: 2722 (1,361 TR + 1,361 EN)
- **Remaining routes <150 words (rendered semantic `<article>`)**: 405

## Enriched Routes (Now >=150 Rendered Article Words)
- **11 Seeded Sexual Health Pairs (22 URLs)**: all 22 routes >=150 words (min: 180 words). `clinicalReviewStatus` remains `pending_review`.
- **EN Special Areas (8 detail URLs synced with `SPECIAL_AREAS_DATA_EN`)**: all 18 special-area routes >=150 words (0 under 150).
- **LabAtlas Detail Routes (100 detail URLs enriched from existing authored `criticalValues`, `monitoringFrequency`, `clinicalPearls`, `preanalyticalFactors`)**: 0 routes under 150 rendered article words.

## Classification of Remaining <150-Word Routes
- **remaining_constraints**: 24
- **already_sufficient_rendered**: 39
- **PENDING_EDITORIAL_VERIFICATION**: 342

## Breakdown by Cluster
- `curiosity_merak_pending`: 222
- `phenomena_concept`: 67
- `sexual_health_topic_pending`: 53
- `clinical_medcalc_pending`: 21
- `experimental_3d_lab`: 18
- `brand_authority`: 8
- `platform_explore`: 2
- `evidence_hub`: 2
- `patient_hub`: 2
- `crisis_help`: 2
- `clinical_hub`: 2
- `clinical_emergency_hub`: 2
- `clinical_special_areas_hub`: 2
- `psychopedia_hub`: 2

## Policy Note
- Remaining `sexual_health_topic_pending`, `curiosity_merak_pending`, and `phenomena_concept` sparse routes are intentionally flagged `PENDING_EDITORIAL_VERIFICATION` rather than padded with unverified text.
- Machine-readable route list: `reports/SHORT_CONTENT_REMEDIATION_2026_12_30.json`.
