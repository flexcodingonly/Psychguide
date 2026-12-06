# TRPsikiyatri — Bilingual Medical SEO Content Gap & Editorial Roadmap

> **Basis of Analysis:** Strictly grounded in the verified codebase inventory (`disordersData.ts`, `medicationsData.ts`, `commonSymptomsData.ts`, `scalesData.ts`, `PatientGuideView.tsx`, and `enContentMap.ts`). No search volumes, keyword difficulty scores, or competitor traffic estimates are fabricated.

---

## 1. Current Verified Coverage Snapshot

- **Clinical Disorders (`DISORDERS_DATA`):** 76 complete TR + EN entries (DSM-5-TR / ICD-11)
- **Psychotropic Medications (`MEDICATIONS_DATA`):** 99 complete TR + EN monographs
- **Symptoms & Psychiatry A–Z (`COMMON_SYMPTOMS_DATA`):** 176 complete TR + EN entries (including 4 core psychiatry pillar pages)
- **Patient & Family Condition Guides:** 15 complete bilingual guides (indexed) + **10 editorial draft placeholders (`noindex`)**
- **Clinical Scales (`SCALES_DATA`):** 7 interactive validated scales (indexed) + **34 reference-only / copyright-restricted scales (`noindex`)**
- **Psychodynamic Readings:** 20 complete TR + EN essays
- **Emergency Psychiatry & Special Areas:** 6 emergency protocols + 8 subspecialty guides (TR + EN)
- **3D Neurobiology & Pharmacology Labs:** 10 interactive simulations (TR + EN)

---

## 2. Priority Gap 1 — 10 Draft Patient Guides Ready to Graduate from `noindex`

These 10 patient-facing condition URLs currently render `DraftEditorialPlaceholder` and are therefore protected with `noindex, follow` and excluded from sitemaps. Completing full bilingual patient & family guides (matching the clinical depth, safety notices, and FAQs of the existing 15 conditions) is the highest-impact immediate SEO win:

| # | Turkish Slug | English Slug | Clinical Cross-Link Available Today |
| ---: | --- | --- | --- |
| 1 | `/bireysel/hastalik/borderline` | `/en/everyone/condition/borderline` | `/klinik/tanilar/borderline` |
| 2 | `/bireysel/hastalik/ozgul-fobi` | `/en/everyone/condition/specific-phobia` | `/klinik/tanilar/specific_phobia` |
| 3 | `/bireysel/hastalik/agorafobi` | `/en/everyone/condition/agoraphobia` | `/klinik/tanilar/agoraphobia` |
| 4 | `/bireysel/hastalik/dogum-sonrasi` | `/en/everyone/condition/postpartum` | `/klinik/tanilar/perinatal_depression` |
| 5 | `/bireysel/hastalik/pmdb` | `/en/everyone/condition/pmdd` | `/klinik/tanilar/pmdd` |
| 6 | `/bireysel/hastalik/dissosiyatif` | `/en/everyone/condition/dissociative` | `/klinik/tanilar/did`, `/klinik/tanilar/dpdr` |
| 7 | `/bireysel/hastalik/beden-dismorfik` | `/en/everyone/condition/bdd` | `/klinik/tanilar/bdd` |
| 8 | `/bireysel/hastalik/trikotillomani` | `/en/everyone/condition/trichotillomania` | `/klinik/tanilar/trichotillomania` |
| 9 | `/bireysel/hastalik/demans` | `/en/everyone/condition/dementia` | `/klinik/tanilar/alzheimer_ncd` |
| 10 | `/bireysel/hastalik/otizm` | `/en/everyone/condition/autism` | `/klinik/tanilar/autism_spectrum` |

---

## 3. Priority Gap 2 — High-Intent Bilingual Comparison & Decision Guides

Users frequently search comparative clinical and educational questions that do not belong exclusively to a single disorder or single drug page. Adding dedicated, physician-reviewed comparative pages will strengthen topical authority and internal cross-linking:

### Public & Patient Educational Comparisons (TR & EN)
1. **Depresyon ve Tükenmişlik (Burnout) Farkı** / *Depression vs. Burnout*
2. **Panik Atak ve Anksiyete Atağı Farkı** / *Panic Attack vs. Anxiety Attack*
3. **Bipolar I ve Bipolar II Farkı (Mani vs. Hipomani)** / *Bipolar I vs. Bipolar II (Mania vs. Hypomania)*
4. **Şizofreni ve Psikoz Farkı** / *Schizophrenia vs. Psychosis*
5. **Psikoterapi mi İlaç Tedavisi mi? Kombine Tedavi Ne Zaman Gerekir?** / *Psychotherapy vs. Medication: When Combined Care Helps*
6. **Antidepresan Kesilme Belirtisi ve Bağımlılık Farkı** / *Antidepressant Discontinuation vs. Addiction*
7. **İlk Psikiyatri Muayenesi Nasıl Geçer? (Hasta Hazırlık Rehberi)** / *What to Expect at Your First Psychiatry Appointment*

### Clinician & Psychopharmacology Comparisons (TR & EN)
1. **SSRI vs. SNRI Karşılaştırması** (etki profili, yan etki, CYP450, kesilme riski) / *SSRI vs. SNRI Clinical Comparison*
2. **Lityum vs. Valproat vs. Lamotrijin** (bipolar akut & idame, gebelik güvenliği, izlem) / *Lithium vs. Valproate vs. Lamotrigine*
3. **Atipik Antipsikotikler Metabolik & Prolaktin Risk Karşılaştırması** / *Second-Generation Antipsychotics Metabolic & Prolactin Profile*
4. **NMS (Nöroleptik Malign Sendrom) vs. Serotonin Sendromu vs. Malign Katatoni** (hızlı ayırıcı tablo) / *NMS vs. Serotonin Syndrome vs. Malignant Catatonia*
5. **Deliryum vs. Demans vs. Depresyon (3D Ayırıcı Tanı)** / *Delirium vs. Dementia vs. Depression Differential*
6. **Antidepresan Geçiş (Switching) Stratejileri** (doğrudan geçiş, çapraz titrasyon, washout/fluoksetin–MAOI) / *Antidepressant Switching & Cross-Titration Guide*

---

## 4. Priority Gap 3 — Deepening English Translations on Clinical Detail Views

While all 76 disorders, 99 medications, and 176 Psychiatry A–Z items have native English SEO metadata, titles, descriptions, slugs, and structured summaries, continuing to expand full-text native English clinical pearls inside:
- Full medication monograph sub-sections (`adverseEffects`, `monitoring`, `switchingNotes`) for all 99 agents
- Full clinical disorder differential-diagnosis prose and detailed treatment step notes for all 76 disorders
- Full 176 Psychiatry A–Z body overrides (beyond the flagship curated items in `enSymptomsData.ts`)

will maximize international clinician dwell time, academic citations, and English search competitiveness.

---

## 5. Priority Gap 4 — Reference-Only Scales (`scoringEnabled: false`)

34 psychiatric instruments in `scalesData.ts` (including HAM-D, MADRS, YMRS, PANSS, Y-BOCS, CAPS-5, MMSE, BDI, BAI, CIWA-Ar) are appropriately disabled from interactive item-by-item reproduction to respect licensing/validation standards, and are currently marked `noindex, follow`.

**Compliant SEO Opportunity:**
- Keep copyrighted test items disabled (never reproduce restricted items).
- Optionally publish rich, original **educational clinical interpretation guides** for public-domain or guideline-discussed instruments (e.g., *How clinicians interpret YMRS, PANSS, Y-BOCS, or CIWA-Ar scores, psychometric validity, cutoff conventions, and original licensing sources*) before re-enabling indexing selectively on pages with substantial original clinical value.

---

## 6. Priority Gap 5 — Specialized Audience Hubs

- **Aile ve Bakım Verenler İçin Psikoeğitim Rehberi** (*Family & Caregiver Psychoeducation Hub*): Structured guides for families supporting relatives with bipolar disorder, schizophrenia/first-episode psychosis, depression, OCD, or dementia.
- **Tıp Öğrencileri ve Psikiyatri Asistanları İçin Çalışma Rehberi** (*Medical Student & Resident Psychiatry Rotation Guide*): MSE checklist, emergency call-night quick cards, psychopharmacology receptor cheat sheets, and DSM-5-TR vs. ICD-11 delta tables.
- **Gebelik ve Emzirme Döneminde Psikiyatrik İlaç Güvenliği Özeti** (*Perinatal Psychopharmacology Patient & Clinician Bridge Guide*): Addressing one of the highest-anxiety, highest-stakes medical questions with balanced risk-of-untreated-illness vs. medication-exposure evidence.

---

## 7. Prioritized Phased Editorial Roadmap

| Phase | Target Scope | SEO & Clinical Impact |
| --- | --- | --- |
| **Phase 1 (Immediate)** | Complete the 10 draft patient condition guides (`borderline` through `autism`) and remove from `DRAFT_PATIENT_CONDITION_KEYS` | Adds 20 high-value bilingual public pages (`10 TR + 10 EN`) with zero thin-content risk |
| **Phase 2 (Near-Term)** | Publish 6 high-intent public comparison guides + "First Psychiatry Visit" guide (TR & EN) | Captures high-intent conversational & comparison queries and boosts internal linking |
| **Phase 3 (Mid-Term)** | Publish 6 clinician psychopharmacology comparison matrices (SSRI vs SNRI, Mood Stabilizers, NMS vs Serotonin Syndrome, Switching) | Elevates clinician/resident return visits, academic citations, and international English traffic |
| **Phase 4 (Ongoing)** | Expand full-text native English monograph/disorder prose and verified author `sameAs` academic profiles | Strengthens international E-E-A-T and multilingual AI citation reliability |
