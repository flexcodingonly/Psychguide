# CONTENT_EXPANSION_REPORT — Phase 2: Clinical Content Expansion & Psychiatry A–Z

**Date:** 2026-12-05  
**Scope:** Clinical Content Expansion (Disorders `22 → 76`, Psychopharmacology `46 → 99`, Psychiatry A–Z `24 → 172`), Dual-Domain SEO/Sitemap Synchronization (`psikiyatri.io` & `trpsikiyatri.com`), and Production SSR Metadata Parity.

---

## 1. Phase 1 Clinical Safety Integrity Verification
All Phase 1 safety fixes remain verified across the entire codebase:
- **Zero Legacy FDA Pregnancy Categories:** `grep -rnE "Kategori [ABCDX]\b" src/` returned **0 matches**. Pregnancy/lactation notes use clinical risk-benefit framing with teratogenicity alerts (e.g., valproate, lithium, carbamazepine, benzodiazepines).
- **Zero Fabricated TR Tablet Dosages or Statistics:** New monographs report verified reference clinical ranges and clearly annotate Turkey licensing/availability nuances (TİTCK / SGK vs FDA/EMA status) and off-label indications where applicable.
- **Emergency Notices:** `112` emergency strips and medical exclusion prompts remain intact across high-risk entries (suicidal ideation, delirium, catatonia, neuroleptic malignant syndrome, serotonin syndrome, postpartum psychosis).

---

## 2. Verified Content Expansion Counts

| Library / Module | Baseline | Current Total | Structure |
|---|---:|---:|---|
| **Disorders & Clinical Syndromes** (`DISORDERS_DATA`) | 22 | **76** | 73 DSM-5-TR / ICD-11 disorders + 3 clinical syndromes/specifiers (`postpartum_psychosis`, `catatonia_syndrome`, `perinatal_depression` marked `isSyndromeOrSpecifier: true`) |
| **Psychopharmacology Monographs** (`MEDICATIONS_DATA`) | 46 | **99** | Core monographs + Benzodiazepines, Mood Stabilizers, Anxiolytics, Sleep Agents, ADHD, Dementia, Addiction, Antipsychotics & LAI Depots, Ketamine/Esketamine, Side-Effect Management & Special Clinical Use |
| **Psychiatry A–Z Encyclopedia** (`COMMON_SYMPTOMS_DATA`) | 24 | **172** | 24 enriched core entries + 148 modular entries organized across **14 categories** (`symptom`, `phenomenon`, `syndrome`, `treatment`) |
| **Clinical Scales** (`SCALES_DATA`) | 41 | **41** | Verified in sitemap & `seo-routes.json` |
| **Emergency & Special Areas** | 14 | **14** | 6 emergency protocols + 8 special areas |
| **Indexed Sitemap URLs** | — | **549** | Identical path coverage on both `psikiyatri.io` and `trpsikiyatri.com` |

---

## 3. Disorders Library (`22 → 76`)
Added **54 new entries** organized into 4 modular data files under `src/data/disorders/` and spread into `src/data/disordersData.ts`:
- `moodPsychoticAnxietyDisorders.ts`: `cyclothymia`, `pmdd`, `brief_psychotic`, `schizophreniform`, `substance_psychosis`, `specific_phobia`, `separation_anxiety`, `selective_mutism`, `trichotillomania`, `excoriation`, `hoarding`, `bdd`
- `traumaDissocPersonalityDisorders.ts`: `acute_stress`, `complex_ptsd` (ICD-11), `adjustment_disorder`, `prolonged_grief`, `did`, `dissociative_amnesia`, `dpdr`, `narcissistic_pd`, `paranoid_pd`, `schizoid_pd`, `schizotypal_pd`, `histrionic_pd`, `avoidant_pd`, `dependent_pd`, `ocpd`
- `eatingSomaticAddictionDisorders.ts`: `binge_eating`, `arfid`, `pica`, `rumination_disorder`, `illness_anxiety`, `fnd_conversion`, `factitious`, `opioid_use`, `cannabis_use`, `stimulant_use`, `sedative_use`, `gambling_disorder`
- `neurocogNeurodevSleepSyndromes.ts`: `alzheimer_ncd`, `vascular_ncd`, `lewy_body_ncd`, `frontotemporal_ncd`, `mild_ncd`, `autism_spectrum`, `childhood_adhd`, `tourette_tic`, `hypersomnolence`, `narcolepsy`, `parasomnias`, `restless_legs`, plus 3 `isSyndromeOrSpecifier: true` entries: `postpartum_psychosis`, `catatonia_syndrome`, `perinatal_depression`

---

## 4. Psychopharmacology Monographs (`46 → 99`)
Added **53 new monographs** organized into 4 modular files under `src/data/medications/` and spread into `src/data/medicationsData.ts`, incorporating explicit TR vs FDA/EMA availability/licensing context and explicit off-label tags:
- `benzoAnxiolyticSleepMeds.ts`: Alprazolam, Lorazepam, Klonazepam, Oksazepam, Midazolam, Klorazepat, Buspiron, Pregabalin, Hidroksizin, Zolpidem, Zopiklon, Melatonin
- `moodAdhdDementiaMeds.ts`: Karbamazepin, Okskarbazepin, Atomoksetin, Lisdeksamfetamin, Guanfasin, Klonidin, Donepezil, Rivastigmin, Galantamin, Memantin
- `addictionSideEffectSpecialMeds.ts`: Naltrekson, Akamprosat, Disülfiram, Buprenorfin/Nalokson, Metadon, Vareniklin, Nalokson, Biperiden, Propranolol, Triheksifenidil, Valbenazin, Deutetrabenazin, Modafinil, Topiramat, Gabapentin, Prazosin
- `antipsychoticAntidepressantLaiMeds.ts`: Flufenazin, Asenapin, Levomepromazin, Esketamin, Rasemik Ketamin, Nortriptilin, Doksepin, Maprotilin, Paliperidon Palmitat 1 Aylık & 3 Aylık LAI, Aripiprazol LAI, Risperidon LAI, Olanzapin Pamoat LAI, Flupentiksol & Zuklopentiksol Depo LAI

---

## 5. Psychiatry A–Z (`24 → 172`) across 14 Categories
Enriched `CommonSymptomTerm` schema (`medicalTerm`, `englishTerm`, `category`, `entryType`, `laySynonyms`, `dailyLifeExamples`, `clinicalFeatures`, `associatedConditions: { psychiatric, medicalNeuroDrug, nonPathological }`, `comparisonWithSimilar`, `evaluationProcess`, `whenToSeekHelp`, `emergencySigns`, `faqs`, `relatedSlugs`, `references`) across:
- `Duygudurum & Affekt`: 22
- `Psikoz, Gerçeklik & Algı`: 15
- `Kaygı, Takıntı & Stres`: 19
- `Dissosiyasyon & Benlik`: 11
- `Düşünce Akışı, İçerik & Konuşma`: 15
- `Psikomotor & Katatonik Belirtiler`: 15
- `Uyku, Enerji & Biyolojik Ritim`: 12
- `Bellek, Dikkat & Bilişsel İşlevler`: 8
- `Psikolojik & Kişilerarası Dinamikler`: 8
- `Psikodinamik Temel Kavramlar`: 8
- `Nöropsikiyatri & Tıbbi Ayrım`: 6
- `Özel Psikiyatrik Sendromlar`: 12 (Capgras, Fregoli, Cotard, Othello, Erotomani, Folie à deux, Ekbom, Ganser, Alice in Wonderland, Prosopagnozi, Alien Hand, Double Bookkeeping)
- `Psikofarmakoloji, Seyir & Yan Etki`: 14
- `Psikoterapi & Klinik Terimler`: 7

---

## 6. UI, Search, Sitemap, `llms*.txt`, & Node SSR Architecture
- **`src/components/PatientGuideView.tsx`**: Tab 5 upgraded to **"Belirtiler & Psikiyatri A–Z"** with 4 quick entry-point bridges (Diseases / Symptoms / Terms & Syndromes / Treatments), 14-category filters, Turkish A–Z alphabet filter, synonym-aware search (`normalizeTrSearch`), crawlable anchor index, structured reader view, and direct Disorder / Clinical / Emergency bridging (`requestedClinicalDisorder` bridge added for `/bireysel/hastalik/<id>`).
- **`src/components/QuickSearchModal.tsx`**: Indexed all 172 Psychiatry A–Z entries (synonyms, medical & English terms) under a new `Belirtiler & A–Z` filter pill.
- **`src/components/TopNavHeader.tsx`, `src/components/HomePortalView.tsx`, `index.html`**: Updated navigation/entry labels to `Belirtiler & Psikiyatri A–Z`.
- **`scripts/generate-sitemap.ts` & `public/seo-routes.json`**: `npm run sitemap` builds `/public/sitemap.xml` (549 URLs for `https://psikiyatri.io`), `/public/sitemap-trpsikiyatri.xml` (549 URLs for `https://trpsikiyatri.com`), and `/public/seo-routes.json` for zero-TS-import Node SSR metadata injection in `server.ts`.
- **`server.ts`**: Loads `public/seo-routes.json` at startup, resolves origin-matched `<title>`, `<meta name="description">`, `<link rel="canonical">`, OG, and Twitter cards with HTML attribute/text escaping (`escapeHtmlAttr`/`escapeHtmlText`), and serves domain-appropriate sitemaps (`psikiyatri.io` vs `trpsikiyatri.com`).
- **`public/llms.txt` & `public/llms-full.txt`**: Synchronized module counts (`76` diagnoses/syndromes, `99` medications, `172` Psychiatry A–Z terms).

---

## 7. Primary Reference Categories Used
- **Nosology:** DSM-5-TR (APA), WHO ICD-11, Sims' Symptoms in the Mind (Oyebode).
- **Clinical Guidelines:** APA Practice Guidelines, NICE (NG116, NG185, NG222, CG31, CG113, CG159, CG178), CANMAT/ISBD, BAP, RANZCP, Türkiye Psikiyatri Derneği (TPD), ÇOGEPDER.
- **Psychopharmacology:** Maudsley Prescribing Guidelines, Stahl's Essential Psychopharmacology, FDA & EMA / TİTCK safety frameworks.

---

## 8. Integrity & Verification Status
- Zero duplicate IDs/slugs across disorders, medications, and Psychiatry A–Z.
- 100% `relatedSlugs` resolution verified programmatically.
- Both `sitemap.xml` and `sitemap-trpsikiyatri.xml` contain identical path coverage (549 URLs each).
- Verified TypeScript compilation (`npm run build`), ESLint/type checks (`compile_applet` + `lint_applet`), and live production `node server.ts` SSR HTML & sitemap checks.
