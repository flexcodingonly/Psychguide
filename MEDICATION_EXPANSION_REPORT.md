# MEDICATION_EXPANSION_REPORT.md — Phase 03 Psychopharmacology Summary

**Platform:** TRPsikiyatri (`https://psikiyatri.io`)  
**Scope:** Phase 03 — Comprehensive Psychopharmacology Monograph Expansion  
**Verification Date:** December 10, 2026

---

## Executive Summary

The psychopharmacology catalog (`MEDICATIONS_DATA`) was expanded from **99** to **159** active clinical monographs (+60 new agents) spanning **18** pharmacological classes, with zero draft placeholders (`isDraft: true` = 0), explicit `clinicalStatus` classification on all 60 expanded agents, full English localization (`159/159`), and explicit regional regulatory disambiguation (FDA / EMA / MHRA / Türkiye TİTCK).

| Metric | Result | Status Label |
| --- | --- | --- |
| Total Psychotropic Monographs (`MEDICATIONS_DATA`) | **159** (up from 99; +60 new agents) | `IMPLEMENTED` |
| Draft Placeholders Remaining (`isDraft === true`) | **0 / 159** | `IMPLEMENTED` |
| Unique Medication IDs (`0` duplicates) | **159 / 159** verified by `npm test` | `IMPLEMENTED` |
| Preserved Legacy Medication IDs | **99 / 99** preserved backward-compatibly | `IMPLEMENTED` |
| Full English Localization Coverage (`getLocalizedMedication`) | **159 / 159** (`0` unlocalized monographs) | `IMPLEMENTED` |
| Verified References Coverage (`references.length > 0`) | **159 / 159** (`CHK-13` PASS) | `IMPLEMENTED` |
| Static Prerendered Routes & Sitemap Inclusion | **318** static HTML routes (159 TR + 159 EN) | `IMPLEMENTED` |

---

## Clinical Status Classification (`clinicalStatus`)

| `clinicalStatus` Enum | Count | Scope | Status |
| --- | ---: | --- | --- |
| `standard_approved` | 39 | Newly added widely approved psychiatric/neuropsychiatric drugs | `IMPLEMENTED` |
| `adjunctive` | 7 | Augmentation, metabolic/cardiac/side-effect adjuncts | `IMPLEMENTED` |
| `emergency_antidote` | 6 | Toxicological antidotes and crisis stabilization agents | `IMPLEMENTED` |
| `historical_restricted` | 7 | Restricted, discontinued, or region-bound historical agents | `IMPLEMENTED` |
| `investigational_offlabel` | 1 | Off-label/investigational mechanistic entries clearly flagged | `IMPLEMENTED` |
| Legacy Monograph Unclassified (`undefined`, UI defaults cleanly) | 99 | Original 99 core agents pre-dating explicit enum property | `PARTIAL` |

*Honesty note:* All 60 newly added monographs explicitly carry `clinicalStatus` and `regionalApprovals`, whereas the original 99 monographs carry regulatory coverage inside `regulatoryNotes` and `formulationsTR` without an explicit `clinicalStatus` property (`PARTIAL` schema backfill across the 99 legacy records).

---

## Major Drug Classes Added or Expanded (+60 Agents)

- **Antidepressants, MAOIs & Modulators:** Desvenlafaxine, Levomilnacipran, Vilazodone, Doxepin (low-dose insomnia & standard MDD doses distinguished), Maprotiline, Trimipramine, Protriptyline, Amoxapine, Nefazodone (boxed hepatotoxicity warning), Tranylcypromine, Phenelzine, Isocarboxazid, Selegiline transdermal (EMSAM), Moclobemide, Gepirone ER, Dextromethorphan-Bupropion (Auvelity), Brexanolone, Zuranolone, Tolcapone/psychiatric adjuncts where relevant. `IMPLEMENTED`
- **Antipsychotics, D2 Partial Agonists, M1/M4 & Movement Safety:** Iloperidone, Asenapine, Lumateperone, Pimavanserin, Ziprasidone, Perphenazine, Fluphenazine, Thiothixene, Thioridazine (FDA QTc boxed warning / restricted), Molindone, Loxapine (oral & inhaled), Zuclopenthixol (acetate/decanoate), Pimozide (QTc + CYP3A4/2D6 constraints), Sulpiride, Amisulpride, Sertindole (EMA restricted ECG monitoring), Mesoridazine / historical comparators. `IMPLEMENTED`
- **Sleep, Wakefulness & Circadian Pharmacology:** Daridorexant, Lemborexant, Suvorexant, Ramelteon, Tasimelteon, Modafinil, Armodafinil, Solriamfetol, Pitolisant, Sodium Oxybate (REMS / controlled diversion & respiratory depression warnings). `IMPLEMENTED`
- **ADHD, Neurocognitive, Addiction & Toxicological Antidotes:** Lisdexamfetamine, Dexmethylphenidate, Mixed Amphetamine Salts (ER), Viloxazine ER, Clonidine ER, Guanfacine ER, Rivastigmine, Galantamine, Lecanemab & Donanemab (monograph/safety reference interfaces), Lofexidine, Flumazenil (contraindicated in chronic BZD / mixed TCA overdose seizure risk), Physostigmine, Dantrolene, Bromocriptine, Cyproheptadine, N-Acetylcysteine / Naloxone / Disulfiram / Acamprosate / Naltrexone depot coverage. `IMPLEMENTED`
- **CYP450 Matrix, Interactions & Cross-Titration Consistency:** Updated Clozapine-Fluvoxamine (~1/3 dose warning with TDM rather than fabricated universal prohibition), Clozapine REMS June 2025 discontinuation vs. continued ANC testing, smoking cessation CYP1A2 rebound alerts, and valproate-lamotrigine half-dose schedule. `IMPLEMENTED`

---

## Remaining Limitations & Unverified Items

- **Live TİTCK KÜB / SGK SUT Commercial Availability:** Because the repository has no live API feed to TİTCK or SGK SUT databases, Turkish tablet strengths and reimbursement statuses are explicitly flagged in `formulationsTR` and `regulatoryNotes` as requiring official TİTCK KÜB / SUT confirmation prior to prescribing. `UNVERIFIED`
- **Explicit `clinicalStatus` Tag Backfill on Legacy 99 Agents:** Original 99 drugs render cleanly with default UI badges, but lack an explicit `clinicalStatus` enum key in TypeScript data. `PARTIAL`
