# TRPsych Labs — SEO Semantic Recovery & Expansion Engine 6.0

## 1. Architecture Overview & Comparative Metrics
Engine 6.0 unifies zero-loss historical keyword restoration, grammatical hygiene, full meta description specificity recovery, accurate content-hash sitemap `<lastmod>` tracking, and IndexNow URL change detection without adding thin pages, keyword spam, or speculative claims.

| Metric | Pre-Engine-5 (`96b3afa`) | Engine 5 (`ea7251c`) | Engine 6.0 (Current) |
| --- | ---: | ---: | ---: |
| Indexable Bilingual URLs (`sitemap.xml`) | `2,722` (`1,361` TR + `1,361` EN) | `2,722` (`1,361` TR + `1,361` EN) | **`2,722`** (`1,361` TR + `1,361` EN) |
| Semantic Registry Entities | `3,622` (`15/15` categories) | `3,622` (`15/15` categories) | **`3,622`** (`15/15` categories) |
| Unique Mapped Search Queries | `42,759` | `43,861` | **`47,818`** |
| Distinct Search Intents | — | — | **`45,065`** |
| Turkish Mapped Queries | `21,055` | `21,286` | **`23,073`** |
| English Mapped Queries (`en-US` + canonical) | `21,704` | `22,575` | **`24,745`** |
| `en-GB` Regional Variants | — | — | **`1,120`** |
| Core Strategic Clusters | `42` | `50` | **`60`** |
| Conversational Query Groups | `39` | `44` | **`52`** |
| Internal Search Synonym Keys | `94` | `105` | **`121`** |
| `editorialPendingReviewCount` | `298` | `298` | **`298`** |
| Meta Description Average Length | `168.9` chars (`max 527`) | `122.3` chars (`max 165`) | **`146.6` chars** (`max 225`, `0` failures) |
| Routes Preserving Full Rich Copy (>165 chars) | `946` | `0` | **`878`** |

## 2. Quality Audit Gates (`SEO_KEYWORD_REGISTRY.json`)
- `engineVersion`: `4.0-global-intelligence` (preserved)
- `seoEngine5Revision`: `6.0-zero-loss-recovery`
- `semanticQualityAudit.status`: **`PASS`** (`collapsedSpacingDefectCount=0`, `crossLanguageLeakCount=0`, `oversizedKeywordCount=0`, `conjunctionFragmentCount=0`, `copulaAgreementDefectCount=0`)
- `cannibalizationAudit.status`: **`PASS`** (`primaryKeywordCollisionCount=0`, `invalidClusterPaths=0`, `invalidConversationalPaths=0`)
- `intentCollisionAudit.status`: **`PASS`** (`primaryKeywordCollisionCount=0`, `bareDisorderSynonymOnSymptomCount=0`)

## 3. Sample Recovered Turkish Search Expressions (20 Verified Examples)
1. `disorder-tr-mdd`: `major depresif bozukluk (mdb) tanı kriterleri`
2. `disorder-tr-bipolar`: `bipolar i ve ii bozukluk tanı kriterleri`
3. `disorder-tr-schizophrenia`: `şizofreni ve psikotik bozukluklar tanı kriterleri`
4. `disorder-tr-gad`: `yaygın anksiyete bozukluğu (yab) tanı kriterleri`
5. `disorder-tr-ocd`: `Obsesif Kompulsif Bozukluk (OKB) DSM-5-TR`
6. `disorder-tr-ptsd`: `Travma ve Stresörle İlişkili Bozukluklar`
7. `med-tr-sertraline`: `sertralin dozaj ve yan etkileri`
8. `scale-tr-cgi`: `CGI ölçeği puanlama`
9. `az-tr-mani-nedir`: `Bipolar I Bozukluk` (in safe `secondaryKeywords`/`synonyms`, keeping `bareDisorderSynonymOnSymptomCount=0`)
10. `mse-tr-psychomotor_catatonia`: `3. Psikomotor Aktivite, Anormal Hareketler ve Katatoni (Motor & Catatonia) psikopatoloji terimleri`
11. `calc-tr-bzd-eq`: `SSRI (Fluoksetin hariç; örn. Sertralin, Essitalopram) Başka bir SSRI (Fluoksetin hariç) geçiş`
12. `cyp-tr-cyp2d6`: `Klasik ilaçlarla klinik açıdan anlamlı indüksiyona dirençlidir (genetik polimorfizm esas belirleyicidir)`
13. `cmp-tr-psychiatry-vs-psychology`: `Psikiyatri (Tıp Doktoru / MD) ile Klinik Psikoloji (Psikoloji Yüksek Lisans/Doktora) farkı`
14. `guideline-tr-mdd-guideline`: `CANMAT 2023 Update (Lam et al., Can J Psychiatry 2024; DOI: 10.1177/07067437241245384) / NICE NG222 & TPD Konsensüsü`
15. `se-mgmt-tr-1`: `Hasta ve yakını sakinleştirilir (psikotik tablo sanılmamalıdır). Hava yolu açıklığı kontrol edilir.`
16. `nmod-tr-1`: `EKT (Elektrokonvülsif Terapi)`
17. `patient-cond-tr-depresyon`: `depresyon hasta ve aile rehberi`
18. `patient-cond-tr-anksiyete`: `anksiyete hasta ve aile rehberi`
19. `patient-cond-tr-panik-atak`: `panik atak hasta ve aile rehberi`
20. `exp-tr-interactions`: `3D ilac-etkilesimi`

## 4. Sample Recovered English Search Expressions (20 Verified Examples)
1. `disorder-en-mdd`: `major depressive disorder (mdd) DSM-5-TR criteria`
2. `disorder-en-bipolar`: `bipolar i & ii disorders DSM-5-TR criteria`
3. `disorder-en-schizophrenia`: `schizophrenia & psychotic disorders DSM-5-TR criteria`
4. `disorder-en-gad`: `generalized anxiety disorder (gad) DSM-5-TR criteria`
5. `disorder-en-ocd`: `Obsessive-Compulsive Disorder (OCD) treatment guidelines`
6. `disorder-en-ptsd`: `Trauma & Stressor`
7. `disorder-en-borderline`: `Borderline Personality Disorder (BPD) treatment guidelines`
8. `med-en-sertraline`: `sertraline dosing and pharmacology`
9. `scale-en-cgi`: `CGI psychiatric rating scale scoring`
10. `az-en-what-is-mania`: `Bipolar I Disorder`
11. `mse-en-perception`: `Auditory Verbal Hallucinations (3rd-Person Discussing / Running Commentary) (Score 2–3)`
12. `cmp-en-psychiatrist-vs-psychotherapist`: `difference between Psychiatrist (Medical Specialist) and Psychotherapist (Accredited Therapy Practitioner)`
13. `guideline-en-mdd-guideline`: `CANMAT 2023 Update (Lam et al., Can J Psychiatry 2024; DOI: 10.1177/07067437241245384) / NICE NG222 & PAT Consensus`
14. `exp-en-interactions`: `Explore Lithium, Clozapine, SSRI/MAOI, and QT-prolonging mechanisms across a 3D interaction graph.`
15. `hub-scales-en`: `PHQ-9 GAD-7 EPDS ASRS CGI FTND ASEX scoring tools`
16. `ebm-en-appraisal-taxonomy-distinction`: `Reporting Quality vs Risk of Bias vs Methodological Quality vs Evidence Certainty vs Recommendation Strength`
17. `neuropsych-en-np-a1`: `DSM-5-TR: Major/Mild Neurocognitive Disorder Due to Alzheimer Disease with Behavioral Disturbance · ICD-11: 6D80`
18. `neuropsych-en-np-b4`: `Right-hemisphere/orbitofrontal lesions causing acute mania, grandiosity, and reduplicative paramnesia`
19. `neuropsych-en-np-c7`: `Young-adult psychosis/mood presentation, dysarthria, Kayser-Fleischer rings, and neuroleptic sensitivity`
20. `patient-cond-en-depression`: `Depression (Major Depressive Disorder) patient and family guide`

## 5. Bilingual Cluster, Conversational & Synonym Expansion
- **+10 Verified Core Strategic Clusters (total `60`):** Non-Psychiatric Drug Psychiatric Adverse Effects & Evidence Atlas (TR/EN), Chronic Insomnia & Dual Orexin Receptor Antagonists / CBT-I (TR/EN), Perinatal Psychiatry & Pregnancy Psychotropics (TR/EN), Lithium & Clozapine Therapeutic Drug Monitoring / Extracorporeal Safety (TR/EN), and Evidence-Based Psychotherapy Modalities (TR/EN).
- **+8 Verified Conversational Query Groups (total `52`):** Clozapine ANC/myocarditis monitoring, lithium level/toxicity triage, perinatal SSRI risk-benefit, CBT-I chronic insomnia, catatonia recognition & lorazepam challenge, anhedonia clinical workup, derealization/depersonalization, and tardive dyskinesia / VMAT2 management (validated against `/bireysel/belirtiler/tardif-diskinezi`).
- **+16 Internal Search Synonyms (total `121`):** `glp1`, `semaglutid`, `izotretinoin`, `finasterid`, `montelukast`, `kortikosteroid`, `dora`, `daridorexant`, `suvorexant`, `pnes`, `tapering`, `hyperbolic tapering`, `clozapine monitoring`, `lithium toxicity`, `metabolik sendrom`, `erectile dysfunction`.

## 6. Sitemap `<lastmod>` & IndexNow Verification
- `src/data/seoLastmodManifest.json`: `2,711` dated entries (`536` preserving pre-Engine-6 editorial dates, `2,175` reflecting legitimate description/content changes on `2026-12-20`, `11` untracked omitted, `0` bulk-today stamp).
- `npm run indexnow:dry`: Verified `c4bc19f0ed5871f4c62a076cc2ff09b2.txt` locally (`host: trpsikiyatri.com`), `2,722` sitemap URLs queued with per-URL deterministic `urlHashes` tracking `newUrlsCount`, `materiallyChangedUrlsCount`, `removedUrlsCount`, and `unchangedUrlsCount`.
