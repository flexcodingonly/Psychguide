# TRPsikiyatri / TRPsych Labs — Scientific Integrity 2.0 & SEO Meaning Recovery 7.2 Sonuç Raporu

**Tarih:** 2026-12-22
**Referans Spec Commit SHA:** `f5c887e0379573cdea5840d0870532f6a6ebe5d8` (Not: Çalışma kapsayıcısında `.git` klasörü mevcut değildir; karşılaştırma `reports/SCI2_BEFORE.json` ve `reports/SCI2_AFTER.json` ile yapılmıştır.)

## 1. Yönetici Özeti
Platform genelindeki tüm klinik veri koleksiyonları (TR + EN), hesaplayıcılar, kılavuzlar ve SEO meta üreticileri **tek seferlik sıfır-kayıplı** uygulamada denetlendi, doğrulanabilir kaynak hataları ve dil sızıntıları doğrudan kaynak dosyalarda düzeltildi, hiçbir tıbbi kanıt, DOI/PMID, TİTCK/SGK onayı veya hekim imzası uydurulmadı.

## 2. Gerçekleştirilen Kod ve İçerik Düzeltmeleri
- **QTc Hesaplayıcı Güvenliği (`src/utils/qtcCalculator.ts`, `src/components/ClinicalCalculators.tsx`):** Bazal QTc farkı (`deltaQtc`) yalnızca Bazal Yöntem `fridericia` olduğunda veya ham bazal QT + KAH değerinden Fridericia ile yeniden hesaplandığında geçerli kılındı; uyumsuz/bilinmeyen Bazett karşılaştırmaları sayısal delta üretmeden uyarı ile bastırıldı, mutlak QTcF >=500 ms ve >=450/460/470 ms uyarıları korundu, `QRS >= 120 ms / pace` ve `HR < 50 / > 100` uyarıları eklendi ve bazal giriş alanı hem `ms` hem `squares` (EKG karesi) modunda görünür yapıldı.
- **Acil Ajitasyon ve Bipolar I Kılavuz Ayrımı (`src/data/guidelinesData.ts`, `src/i18n/enGuidelinesData.ts`, `src/data/emergencyData.ts`, `src/i18n/enProtocolsPart1.ts`):**
  - Haloperidol + lorazepam rejimi için kaynaksız genel `30-60 dk tekrar` ve evrensel `20 mg/24 saat` tavanı kaldırıldı; yaşlılık/kırılganlık, kümülatif doz, solunum-QTc izlemi ve kurum/TİTCK KÜB protokolü referansı eklendi.
  - Olanzapin IM + parenteral benzodiazepin: EMA Zyprexa EPAR (`20 mg/gün`, `>=1 saat` ayrım) ile ABD FDA PI (`30 mg/gün IM`, birlikte kullanımı önermez), acil protokolü (`>=2 saat`) ve bağımsız doğrulama bekleyen TİTCK KÜB ayrı ayrı ifade edildi.
  - Bipolar I SSRI monoterapisi CANMAT/ISBD 2023 uyumlu olarak `kontrendikedir` yerine `önerilmez / not recommended` şeklinde düzeltildi; mani kayması uyarısı korundu.
- **EN Klinik Yerelleştirme Eşitliği ve Sitemap Lead (`src/i18n/enClinicalData.ts`, `src/data/clinicalTablesData.ts`, `src/types.ts`, `src/data/assessmentData.ts`, `scripts/generate-sitemap.ts`):**
  - Unicode `İ` kelime sınırı hatası (`carbamazepine` EN sayfa başlığı korunarak) ve `substratee` bozulması giderildi.
  - 159 ilacın 139 `receptorProfile[].target` çevirisi Türkçe karakter/bozuk token kalmayacak şekilde (0 hata) düzeltildi; `mdd`, `bipolar`, `gad` EN düzenleyici notları ayrıştırıldı.
  - `scripts/generate-sitemap.ts` içindeki `leadEn` şablonu non-CYP/renal ve CYP450 ilaçları ayıracak şekilde düzeltildi.
- **SEO Meaning Recovery 7.2 (`src/utils/seoConfig.ts`, `src/utils/selectiveMetaOverrides.ts`):**
  - 17 ilacın TR yarı ömür ondalık kesilmesi düzeltildi (`17/17` tam).
  - 158 TR ilaç meta açıklaması kaynak-dayanaklı farmakokinetik ifadelerle güncellendi (`naloxone` `selectiveMetaOverrides.ts` ile korundu, `0/159` jenerik `CYP450 ve izlem` kaldı).
  - 31 kısa açıklama (`25` semptom/yan etki + `6` TR ilaç) `>= 100` karaktere çıkarıldı (`31/31`).

## 3. Koleksiyon Kapsama Özeti (Toplam Envanter: 1841 Kayıt)

| Durum Etiketi | Adet |
| --- | ---: |
| `NEEDS_HUMAN_REVIEW` | 589 |
| `PATCHED_SOURCE_VERIFIED` | 12 |
| `VERIFIED_CORRECT` | 1064 |
| `NEEDS_PRIMARY_SOURCE` | 176 |

| Koleksiyon | Toplam | Durum Dağılımı |
| --- | ---: | --- |
| `MEDICATIONS_DATA` | 159 | NEEDS_HUMAN_REVIEW: 154, PATCHED_SOURCE_VERIFIED: 5 |
| `DISORDERS_DATA` | 120 | PATCHED_SOURCE_VERIFIED: 3, VERIFIED_CORRECT: 117 |
| `CLINICAL_GUIDELINES_DATA` | 25 | VERIFIED_CORRECT: 23, PATCHED_SOURCE_VERIFIED: 2 |
| `OFFICIAL_GUIDELINES_REGISTRY` | 62 | NEEDS_PRIMARY_SOURCE: 42, VERIFIED_CORRECT: 20 |
| `EMERGENCY_TOPICS_DATA` | 6 | PATCHED_SOURCE_VERIFIED: 1, VERIFIED_CORRECT: 5 |
| `SCALES_DATA` | 41 | NEEDS_HUMAN_REVIEW: 35, VERIFIED_CORRECT: 6 |
| `COMMON_SYMPTOMS_DATA` | 176 | VERIFIED_CORRECT: 176 |
| `EXPANDED_AZ_ENTRIES` | 282 | NEEDS_HUMAN_REVIEW: 282 |
| `PHENOMENA_TERMS` | 80 | VERIFIED_CORRECT: 44, NEEDS_PRIMARY_SOURCE: 36 |
| `PATIENT_GUIDE_REGISTRY` | 30 | NEEDS_HUMAN_REVIEW: 30 |
| `SEXUAL_HEALTH_TOPICS` | 64 | NEEDS_HUMAN_REVIEW: 64 |
| `PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES` | 24 | NEEDS_HUMAN_REVIEW: 24 |
| `ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL` | 95 | VERIFIED_CORRECT: 41, NEEDS_PRIMARY_SOURCE: 54 |
| `ACADEMIC_REFERENCES_DATA` | 69 | NEEDS_PRIMARY_SOURCE: 44, VERIFIED_CORRECT: 25 |
| `LAB_ATLAS_ITEMS` | 50 | VERIFIED_CORRECT: 50 |
| `MEDPSYCH_ITEMS` | 40 | VERIFIED_CORRECT: 40 |
| `NEUROPSYCHIATRY_TOPICS` | 96 | VERIFIED_CORRECT: 96 |
| `MERAK_ENTRIES` | 100 | VERIFIED_CORRECT: 100 |
| `MEDCALC_DETAILS_BY_ID` | 20 | VERIFIED_CORRECT: 20 |
| `CLINICAL_COMPARISONS_DATA` | 39 | VERIFIED_CORRECT: 39 |
| `NEUROSCIENCE_CONCEPTS_DATA` | 38 | VERIFIED_CORRECT: 38 |
| `PSYCHODYNAMIC_INSIGHTS_TR` | 20 | VERIFIED_CORRECT: 20 |
| `PSYCHODYNAMIC_SCHOOLS_DATA` | 14 | VERIFIED_CORRECT: 14 |
| `DEFENSE_MECHANISMS_DATA` | 24 | VERIFIED_CORRECT: 24 |
| `PSYCHOLOGY_EXPANDED_CONCEPTS` | 48 | VERIFIED_CORRECT: 48 |
| `PSYCHIATRIC_FACTS_50` | 50 | VERIFIED_CORRECT: 50 |
| `PSYCHOTHERAPY_DATA` | 3 | VERIFIED_CORRECT: 3 |
| `NEUROMODULATION_DATA` | 3 | VERIFIED_CORRECT: 3 |
| `SIDE_EFFECT_MANAGEMENT_DATA` | 5 | VERIFIED_CORRECT: 5 |
| `SPECIAL_AREAS_DATA` | 8 | VERIFIED_CORRECT: 8 |
| `THERAPIES_DATA` | 19 | VERIFIED_CORRECT: 19 |
| `MSE_DATA` | 10 | VERIFIED_CORRECT: 10 |
| `DRUG_INTERACTIONS_DATA` | 18 | VERIFIED_CORRECT: 18 |
| `CLINICAL_PROTOCOL_TABLES` | 3 | PATCHED_SOURCE_VERIFIED: 1, VERIFIED_CORRECT: 2 |

## 4. Sıfır-Kayıp ve Test Doğrulaması
- **Rota ve Anahtar Kelime Korunumu:** `2.722 -> 2.722` indekslenebilir URL (`1.361 TR + 1.361 EN`, `0 noindex`), `3.622 -> 3.622` varlık, `48.141 -> 48.141` sorgu, `45.180` niyet, `titleDiffs = 0`, `enMedDescDiffs = 0` (SEO 7.1 tamamen korundu).
- **Testler & QA:** `npm test` **200/200 PASS** (37 dosya), `npm run seo:validate` **21/21 PASS**, `SCI2_ZERO_LOSS_GUARD` **0 kritik hata**, `npm run lint` **0 hata**, `npm run build` & `npm run build:cpanel` başarılı.

## 5. Kalan İnsan/Birincil Kaynak İnceleme Kuyruğu
Tüm doğrulanmamış iddialar `reports/SCI2_REMAINING_HUMAN_REVIEW.csv` dosyasında tek tek listelenmiştir (488 satır):
- **159 İlaç:** Bağımsız güncel TİTCK KÜB/KT ve SGK SUT geri ödeme doğrulaması.
- **42 Resmi Kılavuz / 54 Yan Etki Kaynakçası / 44 Akademik Referans / 36 Standalone Phenomena:** Tam metin, DOI/PMID ve baskı doğrulaması.
- **64 Cinsel Sağlık + 24 Yan Etki Makalesi + 30 Hasta Rehberi + 282 Genişletilmiş A-Z:** Gerçek hekim imza olayı (`physicianSignoff / clinicalReviewedAt`) bekliyor.
- **35 Telifli/Validasyonsuz Ölçek:** `scoringEnabled: false` kilidi bilinçli olarak korundu.
