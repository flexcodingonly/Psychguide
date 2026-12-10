# GUIDELINE_UPDATE_REPORT.md — Phase 04 Clinical Guidelines & Algorithms Summary

**Platform:** TRPsikiyatri (`https://psikiyatri.io`)  
**Scope:** Phase 04 — Expansion & Modernization of Evidence-Based Clinical Guidelines (`CLINICAL_GUIDELINES_DATA` & `CLINICAL_GUIDELINES_DATA_EN`)  
**Verification Date:** December 10, 2026

---

## Executive Summary

Clinical guidelines were expanded from **6** to **25** full step-by-step clinical algorithms in both Turkish (`src/data/guidelinesData.ts` + modular files under `src/data/guidelines/`) and English (`src/i18n/enGuidelinesData.ts` + `src/i18n/guidelinesEn/`), achieving exact **1:1 ID parity** (`25/25`) and step-level `evidenceGrade` metadata on every algorithm step.

| Metric | Result | Status Label |
| --- | --- | --- |
| Total Clinical Guidelines (TR & EN) | **25 TR / 25 EN** (up from 6; +19 algorithms) | `IMPLEMENTED` |
| Exact 1:1 ID & Order Parity (TR <-> EN) | **25 / 25** verified by `npm test` | `IMPLEMENTED` |
| Guidelines Carrying `sourceReference`, `executiveSummary`, & `algorithmSteps` | **25 / 25** | `IMPLEMENTED` |
| Algorithm Steps Carrying Non-Empty `evidenceGrade` | **100%** verified by `npm test` | `IMPLEMENTED` |
| Guidelines Carrying Top-Level `evidenceCertainty` & `recommendationStrength` | **22 / 25** explicit; **3** legacy carry per-step grades only | `PARTIAL` |
| UI Support for `evidenceCertainty`, `recommendationStrength`, & `regionalDifferences` | Rendered cleanly in `GuidelinesView.tsx` | `IMPLEMENTED` |

---

## Complete 25-Guideline Inventory

1. `mdd-guideline` — Major Depressive Disorder (CANMAT 2023/2024, NICE NG222, APA, STAR*D accuracy fix) — `IMPLEMENTED`
2. `bipolar-guideline` — Bipolar I & II Disorder (CANMAT/ISBD 2018, NICE NG185, Valproate PPP & male 3-mo contraception) — `IMPLEMENTED`
3. `schizophrenia-guideline` — Schizophrenia Spectrum (APA 2021, NICE CG178, FDA June 2025 Clozapine REMS removal + EMA/TİTCK ANC monitoring) — `IMPLEMENTED`
4. `anxiety-panic-guideline` — Generalized Anxiety & Panic Disorder (NICE CG113, WFSBP 2023) — `PARTIAL` *(per-step `evidenceGrade` present; top-level `evidenceCertainty` field omitted)*
5. `emergency-agitation-guideline` — Acute Agitation & Behavioral Emergency (BETA / AAEP, NICE NG10) — `PARTIAL` *(per-step `evidenceGrade` present; top-level `evidenceCertainty` field omitted)*
6. `alcohol-withdrawal-guideline` — Alcohol Withdrawal & Wernicke Prevention (ASAM 2020, NICE CG100) — `PARTIAL` *(per-step `evidenceGrade` present; top-level `evidenceCertainty` field omitted)*
7. `ocd-guideline` — Obsessive-Compulsive Disorder (APA, NICE CG31, BAP, POTS context) — `IMPLEMENTED`
8. `ptsd-cptsd-guideline` — PTSD & Complex PTSD (VA/DoD 2023, NICE NG116, ICD-11 CPTSD trauma-focused care & prazosin nightmare nuance) — `IMPLEMENTED`
9. `social-anxiety-guideline` — Social Anxiety Disorder (NICE CG159, WFSBP 2023) — `IMPLEMENTED`
10. `adhd-guideline` — Adult & Pediatric ADHD (NICE NG87, CADDRA, AAP; controlled-stimulant CV screening) — `IMPLEMENTED`
11. `bpd-guideline` — Borderline Personality Disorder (NICE CG78, APA; no approved core drug; LABILE lamotrigine negative RCT cited) — `IMPLEMENTED`
12. `self-harm-guideline` — Self-Harm & Suicide Crisis Management (NICE NG225 2022; explicit rejection of risk-stratification score tools) — `IMPLEMENTED`
13. `anorexia-nervosa-guideline` — Anorexia Nervosa (APA 2023, NICE NG69; refeeding syndrome prevention) — `IMPLEMENTED`
14. `bulimia-nervosa-guideline` — Bulimia Nervosa (APA 2023, NICE NG69; fluoxetine 60 mg/day, bupropion contraindication) — `IMPLEMENTED`
15. `binge-eating-disorder-guideline` — Binge-Eating Disorder (APA 2023, NICE NG69) — `IMPLEMENTED`
16. `chronic-insomnia-guideline` — Chronic Insomnia Disorder (ESRS 2023, AASM; CBT-I first-line over hypnotics) — `IMPLEMENTED`
17. `restless-legs-guideline` — Restless Legs Syndrome (AASM Jan 2025; ferritin <=75 / TSAT <20% oral/IV iron; <=100 IV ferric carboxymaltose) — `IMPLEMENTED`
18. `benzodiazepine-tapering-guideline` — Benzodiazepine Tapering (ASAM Joint Clinical Practice Guideline 2025; >=200 mg diazepam eq inpatient threshold) — `IMPLEMENTED`
19. `opioid-use-disorder-guideline` — Opioid Use Disorder (ASAM 2020 Focused Update, WHO; buprenorphine precipitated-withdrawal & methadone QTc) — `IMPLEMENTED`
20. `stimulant-use-disorder-guideline` — Stimulant Use Disorder (ASAM/AAAP 2023/2024; contingency management priority, limited pharmacotherapy) — `IMPLEMENTED`
21. `tobacco-use-disorder-guideline` — Tobacco Use Disorder (ATS 2020, NICE NG209; varenicline, NRT, bupropion, CYP1A2 smoking-cessation alert) — `IMPLEMENTED`
22. `perinatal-depression-guideline` — Perinatal Mood & Anxiety Disorders (ACOG CPG No. 5 2023, NICE CG192, NIH LactMed, zuranolone boxed sedation/contraception) — `IMPLEMENTED`
23. `postpartum-psychosis-guideline` — Postpartum Psychosis Emergency (NICE CG192, BAP 2023, Marcé; psychiatric-obstetric emergency) — `IMPLEMENTED`
24. `catatonia-guideline` — Catatonia Recognition & Lorazepam/ECT Protocol (BAP 2023 Evidence-Based Catatonia Guideline, Bush-Francis) — `IMPLEMENTED`
25. `dementia-bpsd-guideline` — Behavioral & Psychological Symptoms of Dementia (APA Antipsychotics in Dementia, FDA boxed mortality warning, brexpiprazole 2023 agitation indication) — `IMPLEMENTED`

---

## Remaining Limitations

- Three legacy algorithms (`anxiety-panic-guideline`, `emergency-agitation-guideline`, `alcohol-withdrawal-guideline`) carry per-step `evidenceGrade` tags inside `algorithmSteps`, but do not yet include top-level `evidenceCertainty` / `recommendationStrength` strings (`PARTIAL`).
- Regional reimbursement/access notes require periodic verification by institutional pharmacy/clinical governance prior to live clinical use (`UNVERIFIED` live external API sync).
