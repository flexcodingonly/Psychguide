# CLINICAL_EXPANSION_REPORT.md — Phase 01 & Phase 02 Summary

**Platform:** TRPsikiyatri (`https://psikiyatri.io`)  
**Scope:** Phase 01 (Clinical Safety & Academic Integrity Audit) & Phase 02 (Comprehensive DSM-5-TR & ICD-11 Disorder Expansion)  
**Verification Date:** December 10, 2026

---

## Executive Summary

Phase 01 and Phase 02 expanded the diagnostic knowledge base from **76** to **120** structured disorders/clinical syndromes across **18** clinical categories while resolving high-priority clinical safety, copyright, regulatory, and evidence-certainty issues across all existing records.

| Metric | Result | Status Label |
| --- | --- | --- |
| Total Disorders / Clinical Syndromes (`DISORDERS_DATA`) | **120** (up from 76; +44 new entries) | `IMPLEMENTED` |
| Unique Disorder IDs (`0` duplicates) | **120 / 120** verified by `npm test` | `IMPLEMENTED` |
| Preserved Pre-Existing Disorder IDs | **76 / 76** preserved backward-compatibly | `IMPLEMENTED` |
| Full English Localization Coverage (`getLocalizedDisorder`) | **120 / 120** (`0` unlocalized entries) | `IMPLEMENTED` |
| Peer-Reviewed / Guideline References Coverage | **120 / 120** (`CHK-13` PASS) | `IMPLEMENTED` |
| Bilingual Static Prerendering & Sitemaps (`disorders`) | **240** static HTML routes (120 TR + 120 EN) | `IMPLEMENTED` |
| Copyright & Verbatim DSM-5-TR Criteria Protection | Synthesized summaries, exclusions, and specifiers only | `IMPLEMENTED` |

---

## Phase 01 — Clinical Safety & Academic Integrity Audit

| Audit Item | Resolution Implemented | Source Anchors | Status |
| --- | --- | --- | --- |
| **Clozapine REMS Removal (June 13, 2025)** | Updated `clozapine` monograph, `disordersData.ts` (Schizophrenia), `guidelinesData.ts`, and `clinicalTablesData.ts` to document FDA REMS discontinuation while preserving ANC hematologic monitoring requirements under FDA DailyMed, EMA, MHRA, and Türkiye TİTCK KÜB rules. | FDA Clozapine Safety Update (Feb/Jun 2025); EMA SmPC; TİTCK KÜB | `IMPLEMENTED` |
| **Cyclothymia Extrapolation Clarity** | Distinguished limited cyclothymia-specific RCT evidence from bipolar disorder guidelines; highlighted psychotherapy priority and cautious mood-stabilizer extrapolation without antidepressant monotherapy. | DSM-5-TR; CANMAT/ISBD 2018; NICE NG185 | `IMPLEMENTED` |
| **Prazosin: PTSD vs. PTSD-Associated Nightmares** | Clarified that evidence and VA/DoD 2023 guidance distinguish generalized PTSD symptoms from trauma-related nightmares (Raskind et al. VA cooperative trial vs. targeted nightmare use; orthostatic hypotension monitoring). | VA/DoD PTSD Guideline (2023); AASM Position Paper | `IMPLEMENTED` |
| **Restless Legs Syndrome (RLS) Iron Thresholds** | Updated RLS protocol and guidelines with AASM 2025 ferritin (`≤75 ng/mL` oral/IV iron; `≤100 ng/mL` IV ferric carboxymaltose threshold due to hepcidin-limited oral absorption) and transferrin saturation (`TSAT <20%`) plus dopamine agonist augmentation cautions. | AASM Clinical Practice Guideline on RLS (2025) | `IMPLEMENTED` |
| **PMDD Treatment & Source Attribution** | Aligned Premenstrual Dysphoric Disorder guidance with ACOG Clinical Practice Guideline No. 7 (2023) — continuous or luteal-phase SSRI dosing, drospirenone-containing COCs, and CBT. | ACOG CPG No. 7 (2023); DSM-5-TR | `IMPLEMENTED` |
| **Lithium Toxicity & EXTRIP Guardrails** | Preserved strict blank-input and dual steady-state/trough safety confirmation in `ClinicalCalculators.tsx`, `>= 1.2 mEq/L` toxicity lock in `src/utils/lithiumCalculator.ts`, `%0.9 NaCl` hydration, no activated charcoal, and EXTRIP dialysis/rebound monitoring criteria. | EXTRIP Workgroup (Decker et al., CJASN 2015); Maudsley | `IMPLEMENTED` |
| **Valproate Reproductive Restrictions** | Enforced EMA/MHRA/TİTCK Pregnancy Prevention Programme (PPP), `<55` age two-specialist risk acknowledgment, male post-cessation 3-month contraception + sperm-donation restrictions, and anti-abrupt-cessation warnings. | EMA; MHRA; TİTCK; FDA Depakote Label | `IMPLEMENTED` |
| **Antidepressant Switching & Washout** | Enforced 14-day MAOI washout and >=5-week post-fluoxetine (norfluoxetine) washout alerts across switching/tapering engines. | Maudsley; FDA Prozac Label | `IMPLEMENTED` |
| **Emergency &TMK 432 Medicolegal Accuracy** | Corrected TMK Art. 432 authority attribution (judicial/Sulh Hukuk decision vs. acute medical stabilization) and separated 112 crisis response from `182` MHRS appointment line. | 4721 Sayılı TMK m. 432; NICE NG225 (2022) | `IMPLEMENTED` |
| **Closed Textbook Full-Text Verification** | Closed textbooks (`Maudsley`, `Stahl`, `Kaplan & Sadock`) cannot be audited page-by-page line-by-line where paywalled; verified bibliographically and cross-checked against open guidelines. | Paywall limitation transparency | `PARTIAL` |

---

## Phase 02 — Disorder Expansion Inventory (76 -> 120)

All **44** newly authored disorders follow `Disorder` schema requirements (`id`, `name`, `category`, `dsmCode`, `icd11Code`, `summary`, `coreCriteria`, `durationRequired`, `exclusions`, `subtypesOrSpecifiers`, `differentialDiagnosis`, `firstLineTreatments`, `clinicalPearls`, `dsm5TrNotes`, `icd11Notes`, `references`) across modular files in `src/data/disorders/`.

### Newly Covered Diagnostic Domains (+44 Disorders)
- **Neurodevelopmental & Childhood/Adolescent:** Intellectual Developmental Disorder, Global Developmental Delay, Social (Pragmatic) Communication Disorder, Speech Sound Disorder, Childhood-Onset Fluency Disorder (Stuttering), Developmental Coordination Disorder, Stereotypic Movement Disorder, Encopresis, Enuresis, Reactive Attachment Disorder, Disinhibited Social Engagement Disorder, Selective Mutism, Oppositional Defiant Disorder, Conduct Disorder, DMDD. `IMPLEMENTED`
- **Schizophrenia Spectrum & Neuropsychiatric:** Schizophreniform Disorder, Brief Psychotic Disorder, Shared Psychotic Presentation / Delusional Extensions, Catatonia Associated with Another Mental Disorder, Catatonia Due to Another Medical Condition, Unspecified Catatonia. `IMPLEMENTED`
- **Mood, Trauma, Obsessive-Compulsive & Dissociative:** Persistent Complex Bereavement / Prolonged Grief Disorder, Excoriation (Skin-Picking) Disorder, Hoarding Disorder, Olfactory Reference Disorder (ICD-11), Dissociative Identity Disorder, Dissociative Amnesia, Depersonalization/Derealization Disorder, Acute Stress Disorder, Adjustment Disorders. `IMPLEMENTED`
- **Somatic, Feeding/Eating, Sleep, Substance, Impulse, Paraphilic & Neurocognitive:** Illness Anxiety Disorder, Functional Neurological Symptom Disorder (Conversion), Factitious Disorder, Pica, Rumination Disorder, ARFID, REM Sleep Behavior Disorder, Restless Legs Syndrome, Narcolepsy, Obstructive Sleep Apnea-Hypopnea (Psychiatric Interface), Gambling Disorder, Intermittent Explosive Disorder, Pyromania, Kleptomania, Voyeuristic/Exhibitionistic/Frotteuristic/Pedophilic Disorders (clinical-forensic synthesis), Mild Neurocognitive Disorder, Frontotemporal Neurocognitive Disorder, Lewy Body Neurocognitive Disorder, Vascular Neurocognitive Disorder. `IMPLEMENTED`
- **Patient-Facing Draft Gate (`Bireysel Rehberler`):** All draft consumer condition guides remain excluded from sitemaps (`DRAFT_PATIENT_CONDITION_KEYS`, `89` `noindex` routes total including `34` disabled scales). `IMPLEMENTED`
- **Live Clinical Peer-Review Sign-Off:** Diagnostic thresholds and Turkish clinical phrasing await formal sign-off by a licensed psychiatrist/editorial board prior to clinical publishing. `UNVERIFIED`
