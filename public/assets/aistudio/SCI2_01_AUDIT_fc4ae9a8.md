# TRPsych Labs — Scientific Integrity 2.0 / Stage 01

**Tarih:** 22 Aralık 2026 · **GitHub SHA:** `9c33f5bb8c25774ea7bbd568b8e9a79c041e958f` · **Çalışma:** Bağımsız statik kod + seçilmiş resmî kaynak denetimi; repoya yazma işlemi yapılmadı.

## Kısa sonuç

Bu denetim **sitede 40 klinik yanlış bulunduğu** anlamına gelmez. Bazı bulgular kod içi doğrulanmış tutarsızlık, bazıları kaynak veya insan onayı eksiği, bazıları da dış kaynakla **doğru** olduğu doğrulanmış iddiadır. Daha önceki geniş SEO testlerinin geçmesi bilimsel içerik doğruluğuna dair tam garanti değildir.

| Kanıt düzeyi | Anlam |
|---|---|
| `CONFIRMED_REPO_CONTRADICTION` | Aynı repo içinde birbirine uymayan iki veri veya işleyiş görüldü. |
| `VERIFIED_EXTERNAL_CONFLICT` | Gerçek resmî/kılavuz kaynakla uyuşmazlık gösterildi. |
| `CLAIM_SUPPORT_UNVERIFIED` | Klinik iddianın birebir kaynak desteği doğrulanmadı; otomatik olarak yanlış sayılmaz. |
| `SOURCE_ID_UNVERIFIED` | DOI/PMID, sürüm, yıl veya formülasyon kimliği bekliyor. |
| `EDITORIAL_PROVENANCE_MISSING` | Hekim onay izi yok veya taslak durumu sürüyor. |
| `LICENSE_REVIEW_NEEDED` | Ölçek/ölçüm izni ayrı doğrulanmalı. |
| `VERIFIED_EXTERNAL_SUPPORT` | Mevcut ifade harici kaynakta destekleniyor; içerik değiştirilmemeli. |

## Doğrulanan envanter

| Alan | Gerçek güncel sayım |
|---|---:|
| URL / TR + EN | 2.722 / 1.361 + 1.361 |
| Semantic keyword sorgusu | 48.141 |
| Tanı / ilaç | 120 / 159 |
| Genişletilmiş A–Z | 282 kavram × 2 dil (hepsi imza bekliyor) |
| Phenomena | 80 terim; 36 bağımsız × 2 dil = 72 kaynaksız rota |
| Hasta rehberi | 30; 15 inceleme bekliyor |
| Cinsel sağlık | 64 konu; 30 substantive + 34 developing, tümü onay bekliyor |
| Yan etki makalesi | **24** (11 + 13), tümünde `physicianSignoff:false` |
| Yan etki bibliyografyası | 57 eski + 38 yeni = 95; 16 eski kimlik çapraz kontrol bekliyor |
| Resmî kılavuz kayıtları | 62; 20 bibliyografik doğrulanmış, 18 bekliyor, 24 tam metin kontrol bekliyor |
| Ölçek | 41; 6 aktif, 35 scoring-disabled |
| Kaynakça alanı boş rota | 150 (72 Phenomena, diğer 78 içinde klinik ve klinik dışı farklı sayfalar) |

## Önceliklendirilmiş bulgular

**Not:** Listedeki P0/P1, hemen herkese uygulanacak yeni dozlar değildir; öncelik sırasıdır. Özellikle doz/renal/kardiyak konularında uzman teyidi gerekir.

| ID | Kategori | Bulgu | Mevcut kanıt | Dosya |
|---|---|---|---|---|
| SCI2-P0-001 | P0 | QTc delta: baseline correction method is unknown | CONFIRMED_REPO_CONTRADICTION | [src/utils/qtcCalculator.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/utils/qtcCalculator.ts#L63) |
| SCI2-P0-002 | P0 | QTc baseline field hidden in ECG-grid input mode | CONFIRMED_REPO_CONTRADICTION | [src/components/ClinicalCalculators.tsx](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/components/ClinicalCalculators.tsx#L558) |
| SCI2-P0-003 | P0 | Fixed repeat window for haloperidol plus lorazepam emergency regimen | CLAIM_SUPPORT_UNVERIFIED | [src/data/guidelinesData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/guidelinesData.ts#L598) |
| SCI2-P0-004 | P0 | Haloperidol 20 mg per day presented from unspecified legacy protocol | SOURCE_ID_UNVERIFIED | [src/data/guidelinesData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/guidelinesData.ts#L598) |
| SCI2-P0-005 | P0 | IM olanzapine and parenteral benzodiazepine interval needs explicit jurisdiction separation | CLAIM_SUPPORT_UNVERIFIED | [src/i18n/enProtocolsPart1.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/i18n/enProtocolsPart1.ts#L70) |
| SCI2-P0-006 | P0 | Olanzapine daily maximum should not transfer from EMA directly to TR | CLAIM_SUPPORT_UNVERIFIED | [src/data/emergencyData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/emergencyData.ts#L70) |
| SCI2-P0-007 | P0 | 148 medication EN meta descriptions overgeneralise CYP450 metabolism | CONFIRMED_REPO_CONTRADICTION | [src/i18n/enContentMap.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/i18n/enContentMap.ts#L2712) |
| SCI2-P0-008 | P0 | Paliperidone metadata contains Turkish phrase in English clinical description | CONFIRMED_REPO_CONTRADICTION | [src/i18n/enContentMap.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/i18n/enContentMap.ts#L2717) |
| SCI2-P0-009 | P0 | 159 medications lack batch-verified current Turkey formulation/approval status | CLAIM_SUPPORT_UNVERIFIED | [UNRESOLVED_CLINICAL_ISSUES.md](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/UNRESOLVED_CLINICAL_ISSUES.md#L106) |
| SCI2-P0-010 | P0 | Clozapine ANC monitoring must not merge US/EU/TR regimes | CLAIM_SUPPORT_UNVERIFIED | [src/data/clinicalTablesData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/clinicalTablesData.ts#L305) |
| SCI2-P0-011 | P0 | Valproate male/female age restrictions need separate local rule sets | CLAIM_SUPPORT_UNVERIFIED | [src/data/guidelinesData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/guidelinesData.ts#L173) |
| SCI2-P0-012 | P0 | QTc calculator formula is correct but threshold interpretation needs clinical setting boundary | MANUAL_CLINICIAN_REVIEW | [src/utils/qtcCalculator.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/utils/qtcCalculator.ts#L71) |
| SCI2-P1-001 | P1 | 36 standalone Phenomena concepts lack dedicated references (72 TR+EN pages) | CLAIM_SUPPORT_UNVERIFIED | [src/data/phenomenaData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/phenomenaData.ts#L1158) |
| SCI2-P1-002 | P1 | 16 legacy adverse-effect citations retain incomplete bibliographic identifier crosscheck | SOURCE_ID_UNVERIFIED | [src/data/psychiatricAdverseEffectsData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatricAdverseEffectsData.ts#L344) |
| SCI2-P1-003 | P1 | 38 new adverse-effects source records only title/summary web-checked | CLAIM_SUPPORT_UNVERIFIED | [src/data/psychiatricAdverseEffects13Expansion.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatricAdverseEffects13Expansion.ts#L23) |
| SCI2-P1-004 | P1 | 42 of 62 official guideline entries not fully verified | CLAIM_SUPPORT_UNVERIFIED | [src/data/officialGuidelinesRegistry.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/officialGuidelinesRegistry.ts#L36) |
| SCI2-P1-005 | P1 | Expanded A-Z bibliography is not individual claim-level verification | CLAIM_SUPPORT_UNVERIFIED | [src/data/psychiatryAZ/encyclopediaTypes.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatryAZ/encyclopediaTypes.ts#L68) |
| SCI2-P1-006 | P1 | 35 reference-only scales require rights and Turkish psychometric provenance audit | LICENSE_REVIEW_NEEDED | [UNRESOLVED_CLINICAL_ISSUES.md](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/UNRESOLVED_CLINICAL_ISSUES.md#L28) |
| SCI2-P1-007 | P1 | Textbook citation versioning and quotations unverified for newer edition | SOURCE_ID_UNVERIFIED | [UNRESOLVED_CLINICAL_ISSUES.md](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/UNRESOLVED_CLINICAL_ISSUES.md#L51) |
| SCI2-P1-008 | P1 | Bipolar I antidepressant monotherapy is called contraindicated rather than guideline not recommended | VERIFIED_EXTERNAL_CONFLICT | [src/data/guidelinesData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/guidelinesData.ts#L174) |
| SCI2-P1-009 | P1 | 24 adverse-effect articles have outcome-specific citations but need traceable claim-source coverage | CLAIM_SUPPORT_UNVERIFIED | [src/data/psychiatricAdverseEffectsData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatricAdverseEffectsData.ts#L1028) |
| SCI2-P1-010 | P1 | 64 sexual-health topics have general reference IDs, limited granular claim linkage | CLAIM_SUPPORT_UNVERIFIED | [src/data/sexualHealthData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/sexualHealthData.ts#L66) |
| SCI2-P1-011 | P1 | 150 routes have no top-level citation list; classification matters | CLAIM_SUPPORT_UNVERIFIED | [public/seo-routes.json](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/public/seo-routes.json#L1) |
| SCI2-P1-012 | P1 | Glucagon-like peptide-1 suicidality regulator sentence independently confirmed | VERIFIED_EXTERNAL_SUPPORT | [src/data/psychiatricAdverseEffectsData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatricAdverseEffectsData.ts#L1040) |
| SCI2-P2-001 | P2 | 15 patient guide draft registry entries and 30 public draft URLs disagree on publication state | CONFIRMED_REPO_CONTRADICTION | [src/data/publicationRegistry.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/publicationRegistry.ts#L528) |
| SCI2-P2-002 | P2 | 15 labelled reviewed patient guides have no per-content signed review event | EDITORIAL_PROVENANCE_MISSING | [src/data/publicationRegistry.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/publicationRegistry.ts#L70) |
| SCI2-P2-003 | P2 | 282 expanded A-Z terms per language await physician sign-off | EDITORIAL_PROVENANCE_MISSING | [src/data/psychiatryAZ/expandedAZCatalog.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatryAZ/expandedAZCatalog.ts#L128) |
| SCI2-P2-004 | P2 | 64 sexual-health topics pending review despite 30 substantive drafts | EDITORIAL_PROVENANCE_MISSING | [src/data/sexualHealthData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/sexualHealthData.ts#L19) |
| SCI2-P2-005 | P2 | 24 adverse-effect articles display public eligibility without physician signoff | EDITORIAL_PROVENANCE_MISSING | [src/data/psychiatricAdverseEffectsData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatricAdverseEffectsData.ts#L110) |
| SCI2-P2-006 | P2 | 35 locked scale reference pages are indexable but must remain scoring-disabled | LICENSE_REVIEW_NEEDED | [CONTENT_INDEXABILITY_REPORT.json](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/CONTENT_INDEXABILITY_REPORT.json#L30) |
| SCI2-P2-007 | P2 | Review provenance fields lack enforcement of reviewer-content matching | EDITORIAL_PROVENANCE_MISSING | [src/data/sexualHealthData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/sexualHealthData.ts#L69) |
| SCI2-P2-008 | P2 | Clinical source identity and clinical signoff have separate truth conditions | EDITORIAL_PROVENANCE_MISSING | [src/data/psychiatricAdverseEffectsData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/psychiatricAdverseEffectsData.ts#L22) |
| SCI2-P2-009 | P2 | Current audit baseline predates SEO Recovery 7.1 | MANUAL_CLINICIAN_REVIEW | [SEO_VALIDATION_REPORT.md](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/SEO_VALIDATION_REPORT.md#L1) |
| SCI2-P3-001 | P3 | 36 standalone Phenomena entries share generic category text | CLAIM_SUPPORT_UNVERIFIED | [src/data/phenomenaData.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/phenomenaData.ts#L1158) |
| SCI2-P3-002 | P3 | English medication summaries include a blanket CYP450 profile in narrative body | CONFIRMED_REPO_CONTRADICTION | [scripts/generate-sitemap.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/scripts/generate-sitemap.ts#L1) |
| SCI2-P3-003 | P3 | English medication class phrase may over-generalise antipsychotic generations | MANUAL_CLINICIAN_REVIEW | [src/i18n/enContentMap.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/i18n/enContentMap.ts#L2697) |
| SCI2-P3-004 | P3 | English language contamination in medication pharmacology descriptions | CONFIRMED_REPO_CONTRADICTION | [src/utils/seoConfig.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/utils/seoConfig.ts#L1) |
| SCI2-P3-005 | P3 | Clinical A-Z references replaced in subset with shorter topic-specific lists | SOURCE_ID_UNVERIFIED | [public/seo-routes.json](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/public/seo-routes.json#L1) |
| SCI2-P3-006 | P3 | Official guideline names and years may be stale in regional matrices | CLAIM_SUPPORT_UNVERIFIED | [src/data/officialGuidelinesRegistry.ts](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/officialGuidelinesRegistry.ts#L40) |
| SCI2-P3-007 | P3 | Semantic registry and SEO output are not scientific proof | MANUAL_CLINICIAN_REVIEW | [CONTENT_INDEXABILITY_REPORT.json](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/CONTENT_INDEXABILITY_REPORT.json#L1) |

## En kritik 10 inceleme kartı

### SCI2-P0-001 · QTc delta: baseline correction method is unknown
**Sınıflandırma:** CONFIRMED_REPO_CONTRADICTION · **Güven:** high
**Kod:** [src/utils/qtcCalculator.ts:63](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/utils/qtcCalculator.ts#L63)
**Alıntı:** deltaQtc = fridericia - baselineQtcMs
**Risk:** A baseline QTc derived from Bazett or another method can be compared with current QTcF, creating a spurious ≥60ms warning or hiding a true difference.
**Hedefli çözüm:** Ask for or compute baseline QTcF from baseline QT and HR, and compare like-with-like. If method unknown, do not present numerical delta as validated.

### SCI2-P0-002 · QTc baseline field hidden in ECG-grid input mode
**Sınıflandırma:** CONFIRMED_REPO_CONTRADICTION · **Güven:** high
**Kod:** [src/components/ClinicalCalculators.tsx:558](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/components/ClinicalCalculators.tsx#L558)
**Alıntı:** baseline QTc input exists only in non-squares input mode
**Risk:** Switching to grid input can retain a previously entered baseline even though the entry is no longer visible, with ΔQTc still calculated.
**Hedefli çözüm:** Reset or show baseline on mode switch; allow users to inspect and correct the underlying value.

### SCI2-P0-003 · Fixed repeat window for haloperidol plus lorazepam emergency regimen
**Sınıflandırma:** CLAIM_SUPPORT_UNVERIFIED · **Güven:** high
**Kod:** [src/data/guidelinesData.ts:598](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/guidelinesData.ts#L598)
**Alıntı:** gerekirse 30-60 dk sonra tekrar
**Risk:** Fixed time interval on a high-risk injectable combination requires source-, setting-, cumulative-dose- and frailty-specific justification; code cites a legacy source but not a verified label section.
**Hedefli çözüm:** Verify indication, route, timing, accumulated antipsychotic/benzodiazepine doses, vital monitoring and local SmPC/hospital protocol before making repeat language prescriptive.

### SCI2-P0-004 · Haloperidol 20 mg per day presented from unspecified legacy protocol
**Sınıflandırma:** SOURCE_ID_UNVERIFIED · **Güven:** high
**Kod:** [src/data/guidelinesData.ts:598](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/guidelinesData.ts#L598)
**Alıntı:** kaynak protokolde 24 saatte maks 20 mg Haloperidol
**Risk:** A universal maximum may be mistaken for a country-specific regulatory maximum despite formulation, route and patient factors.
**Hedefli çözüm:** Attach exact published protocol/table or remove universal ceiling from dosing instruction; retain clinical caution and human approval gate.

### SCI2-P0-005 · IM olanzapine and parenteral benzodiazepine interval needs explicit jurisdiction separation
**Sınıflandırma:** CLAIM_SUPPORT_UNVERIFIED · **Güven:** high
**Kod:** [src/i18n/enProtocolsPart1.ts:70](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/i18n/enProtocolsPart1.ts#L70)
**Alıntı:** EMA/TR SmPC specifies at least a 1-hour interval; many emergency protocols enforce >=2 hours
**Risk:** EMA and FDA requirements differ and TR national label is not independently verified here; adjacent checklist says ≥2h while caution mentions ≥1h. Clinician may confuse recommendation with legal minimum.
**Hedefli çözüm:** Separate EU verified rule (avoid simultaneous; ≥1h if necessary), FDA non-recommendation, local >=2h protocol, and unresolved TİTCK label; show monitoring.
**Doğrulanmış harici kaynak:** https://www.ema.europa.eu/en/medicines/human/EPAR/zyprexa

### SCI2-P0-006 · Olanzapine daily maximum should not transfer from EMA directly to TR
**Sınıflandırma:** CLAIM_SUPPORT_UNVERIFIED · **Güven:** high
**Kod:** [src/data/emergencyData.ts:70](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/emergencyData.ts#L70)
**Alıntı:** TR/EMA KÜB toplam günlük maks (oral+IM): 20 mg/gün; ABD FDA IM etiket maks: 30 mg/gün
**Risk:** EMA 20 mg daily limit verified; a current Turkish KÜB was not individually checked, and US 30mg requires precise label-context interpretation.
**Hedefli çözüm:** Keep the validated EMA 20mg total with an EMA label citation; verify independent TİTCK product KÜB and US product wording before asserting local equivalence.
**Doğrulanmış harici kaynak:** https://www.ema.europa.eu/en/medicines/human/EPAR/zyprexa

### SCI2-P0-007 · 148 medication EN meta descriptions overgeneralise CYP450 metabolism
**Sınıflandırma:** CONFIRMED_REPO_CONTRADICTION · **Güven:** high
**Kod:** [src/i18n/enContentMap.ts:2712](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/i18n/enContentMap.ts#L2712)
**Alıntı:** CYP450 interactions and monitoring
**Risk:** Template is applied to lithium, pregabalin, gabapentin, UGT-substrate medicines etc., although the underlying medication records describe non-CYP pathways. This is a factual metadata inconsistency.
**Hedefli çözüm:** Use already prepared SEO Recovery 7.1 changes; after sync verify 159 drugs and 148 affected metadata. Do not duplicate/revert pending 7.1 patch.

### SCI2-P0-008 · Paliperidone metadata contains Turkish phrase in English clinical description
**Sınıflandırma:** CONFIRMED_REPO_CONTRADICTION · **Güven:** high
**Kod:** [src/i18n/enContentMap.ts:2717](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/i18n/enContentMap.ts#L2717)
**Alıntı:** Minimal hepatik metabolizma clearance
**Risk:** The EN route exposes mixed-language metabolism text passed through incomplete EN sanitizer; readers may infer an inaccurate clearance mechanism.
**Hedefli çözüm:** Localize metabolism as a complete verified English phrase, preserving renal unchanged excretion and minimal CYP contribution.

### SCI2-P0-009 · 159 medications lack batch-verified current Turkey formulation/approval status
**Sınıflandırma:** CLAIM_SUPPORT_UNVERIFIED · **Güven:** high
**Kod:** [UNRESOLVED_CLINICAL_ISSUES.md:106](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/UNRESOLVED_CLINICAL_ISSUES.md#L106)
**Alıntı:** CLIN-013: 159 İlaçta Ülke Bazlı TİTCK KÜB / SGK SUT Güncel Durum Doğrulaması
**Risk:** Current market availability, licensed formulation, age group, reimbursement and individual label constraints cannot be inferred from FDA/EMA records.
**Hedefli çözüm:** Build 159-item KÜB/SUT verification queue; do not assert Turkish license status from non-TR primary sources.

### SCI2-P0-010 · Clozapine ANC monitoring must not merge US/EU/TR regimes
**Sınıflandırma:** CLAIM_SUPPORT_UNVERIFIED · **Güven:** high
**Kod:** [src/data/clinicalTablesData.ts:305](https://github.com/flexcodingonly/Psychguide/blob/9c33f5bb8c25774ea7bbd568b8e9a79c041e958f/src/data/clinicalTablesData.ts#L305)
**Alıntı:** FDA REMS removal and EU revised monitoring are reported alongside TR local requirement
**Risk:** FDA REMS was removed effective 2025-06-13 and EMA revised ANC frequency, but TR national applicability and start date are not established by either.
**Hedefli çözüm:** Preserve regional separation; verify TİTCK/MHRA current requirements before changing calendar or interruption thresholds.
**Doğrulanmış harici kaynak:** https://www.fda.gov/drugs/drug-safety-communications/fda-removes-risk-evaluation-and-mitigation-strategy-rems-program-antipsychotic-drug-clozapine

## Gerçek kaynaklarla çapraz doğrulanan bulgular

- **EMA Zyprexa 20mg total daily** — The 20mg total daily label limit is an EMA finding, not proof of Turkish product label. [Kaynak](https://www.ema.europa.eu/en/medicines/human/EPAR/zyprexa)
- **EMA IM olanzapine and parenteral benzodiazepine** — EMA product information specifies simultaneous injection is not recommended and at least 1h separation when parenteral BZD needed. [Kaynak](https://www.ema.europa.eu/en/documents/product-information/zyprexa-epar-product-information_en.pdf)
- **FDA IM olanzapine and parenteral benzodiazepine** — FDA product information warns against co-administration; US product wording is not the EMA 1h rule. [Kaynak](https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=66ef201f-85eb-44f0-9ef0-1b618c6e0bff&type=display)
- **Clozapine REMS removed effective June 13 2025** — Repo statement is correct for the US; ANC monitoring continues. [Kaynak](https://www.fda.gov/drugs/drug-safety-communications/fda-removes-risk-evaluation-and-mitigation-strategy-rems-program-antipsychotic-drug-clozapine)
- **Valproate under 55 two specialists** — UK MHRA-only rule, not an automatic EU/Turkey requirement. [Kaynak](https://www.gov.uk/guidance/valproate-reproductive-risks)
- **Bipolar I antidepressant monotherapy clinical recommendation** — Guideline says not recommended; legal/label contraindication language is overstrong. [Kaynak](https://psychiatryonline.org/doi/10.1176/appi.focus.20230009)
- **FDA GLP-1 warning removal requested Jan 13 2026** — Official FDA notice supports date and action, not every study result in the associated TRPsych article. [Kaynak](https://www.fda.gov/drugs/drug-safety-communications/fda-requests-removal-suicidal-behavior-and-ideation-warning-glucagon-peptide-1-receptor-agonist-glp)
- **ICH QT corrections can differ** — Correction method should be specified and kept consistent in longitudinal comparisons. [Kaynak](https://www.jacc.org/doi/full/10.1016/j.jacc.2008.12.014)

## Gelecek uygulamada korunacaklar

Hiçbir ilaç dozu otomatik onaylanmaz. Hekim incelemesi/DOI/ülke ruhsatı uydurulmaz. SEO verileri 2.722 URL/48.141 sorgu, ana `.com` canonical tercihi ve `.io` bağımsız erişimi korunur. Taslakların topluca `noindex` yapılması veya telifli ölçeklerin tekrar aktif edilmesi yoktur. 7.1 güncellemesindeki ilaç SEO değişiklikleri üzerine yazılmaz.

## Kaynak sınırlamaları

- Only read access to connected GitHub files was used; no clone, local production build, dynamic page crawl, simulated medication prescribing or live GSC was performed.
- No local TİTCK KÜB/SUT 159-product systematic primary-source verification or paywalled textbook chapter comparison was completed.
- Absence of citation/clinical review is not proof that medical text is inaccurate; individual findings distinguish code contradiction from source not verified.
- Latest GitHub main is earlier than pending SEO Recovery 7.1; its medications metadata may be superseded on sync.
- 282 A-Z entries, 159 medications and 35 protected scale records were counted at the registry/manifest level; they were not each independently proofread against a primary source.
- The 199-item queue enumerates selected specifically observed entity tasks, not all individual medical claims. Broad cohort findings remain in the findings collection.
- UI browser and production status not checked, clinical content never modified.

## SON

**AUDIT COMPLETE** — hedefli bağımsız repo denetimi tamamlandı; tüm tıbbi iddiaların kaynak bazında uzman onayı tamamlanmış değildir. SHA `9c33f5bb8c25774ea7bbd568b8e9a79c041e958f`. Bulgular: **P0: 12, P1: 12, P2: 9, P3: 7**. Ayrıntılı JSON ve **155** tekil görev kaydı `SCI2_01_AUDIT.json` dosyasındadır.

**STAGE 02 önerisi:** Önce QTc hesaplama/yorumlama ve acil parenteral protokolün kesin doğrulaması; sonra 7.1 sonrası ilaç SEO tutarlılık kontrolü; yanlış olduğu kanıtlanmamış iddiaları otomatik yeniden yazma.