# Akademik Kaynak ve Kılavuz Doğrulama Raporu (`REFERENCE_VERIFICATION.md`)

- **Denetim Tarihi:** 6 Aralık 2026
- **Kapsam:** `src/data/referencesData.ts` (`ACADEMIC_REFERENCES_DATA` — 20 birincil kaynak), `src/data/officialGuidelinesRegistry.ts` (40 kılavuz kaydı), genişletilmiş **99 ilaç monografı**, **76 tanı/özel sendrom** (yapay `Kanıt Düzeyi I–III` birleşik sınıflaması temizlenmiş), **172 Psikiyatri A–Z kavramı**, aktif ölçek validasyonları, klinik hesaplayıcı formülleri ve önceki yanlış atıf düzeltmeleri.

---

## 1. Ana Akademik Kaynak Listesi Doğrulaması (`ACADEMIC_REFERENCES_DATA` — 20/20 Kaynak)

| # | Kayıt ID | Yazar / Kurum | Başlık & Baskı / Yıl | Doğrulanan URL / DOI | Doğrulama Durumu | Notlar & Baskı Uyum Notu |
|---|---|---|---|---|---|---|
| 1 | `maudsley` | David M. Taylor, Thomas R. E. Barnes, Allan H. Young | *The Maudsley Prescribing Guidelines in Psychiatry* (14th Edition, 2021) | Wiley resmi kitap sayfası | `checked_only` | Basılı 14. baskı (2021) künyesi doğrulandı; 2025 tarihli 15. baskı yayımlandığından baskı farkı gözden geçirme notuna alındı (tam kitap metni paywall). |
| 2 | `stahl` | Stephen M. Stahl | *Stahl's Essential Psychopharmacology: Neuroscientific Basis and Practical Applications* (5th Edition, 2021) | Cambridge University Press URL | `checked_only` | Yazar, baskı ve yıl doğru (tam metin telifli). |
| 3 | `kaplan_sadock` | Benjamin J. Sadock, Virginia A. Sadock, Pedro Ruiz | *Kaplan & Sadock's Comprehensive Textbook of Psychiatry* (10th Edition, 2017) | Wolters Kluwer / LWW URL | `checked_only` | 10. baskı künyesi doğru (11. baskı güncellemeleri için tam metin paywall). |
| 4 | `oxford_psychiatry` | John R. Geddes, Nancy C. Andreasen, Guy M. Goodwin | *New Oxford Textbook of Psychiatry* (3rd Edition, 2020) | Oxford University Press URL | `checked_only` | Editör ve 3. baskı yılı doğru (tam metin paywall). |
| 5 | `dsm5tr` | American Psychiatric Association (APA) | *Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, Text Revision (DSM-5-TR)* (2022) | `https://doi.org/10.1176/appi.books.9780890425787` | `verified_primary` | Resmi APA DOI ve 2022 yılı doğrulandı. |
| 6 | `who_icd11` | World Health Organization (WHO) | *WHO ICD-11 Clinical Descriptions and Diagnostic Requirements (CDDR) & mhGAP Guidelines* (2022) | `https://icd.who.int/en` | `verified_primary` | Resmi DSÖ ICD-11 erişim adresi doğrulandı. |
| 7 | `tpd_guidelines` | Türkiye Psikiyatri Derneği (TPD) | *Türkiye Psikiyatri Derneği Klinik Uygulama ve Tedavi Kılavuzları* (2023) | `https://www.psikiyatri.org.tr` | `verified_primary` | Kurumsal çatı kaynak; tekil basılı rehberlerin bölüm içi tam metinleri açık PDF durumuna göre ayrı incelenmelidir. |
| 8 | `canmat_mdd` | Lam RW, Kennedy SH, Adams C, et al. | *CANMAT 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder in Adults* (2024, Can J Psychiatry) | `https://www.canmat.org/guidelines/` | `verified_primary` | Önceki hatalı "CANMAT 2016 Yetişkin MDB" atfı resmi CANMAT 2023/2024 güncellemesiyle değiştirildi. |
| 9 | `canmat_isbd_bipolar` | Yatham LN, Kennedy SH, Parikh SV, et al. | *CANMAT and ISBD Guidelines for the Management of Patients with Bipolar Disorder* (2018) | `https://doi.org/10.1111/bdi.12609` | `verified_primary` | Resmi *Bipolar Disorders* DOI'si doğrulandı. |
| 10 | `nice_ng222` | National Institute for Health and Care Excellence (NICE) | *NICE Guideline NG222: Depression in Adults: Treatment and Management* (2022) | `https://www.nice.org.uk/guidance/ng222` | `verified_primary` | Açık erişimli resmi NICE kılavuzu doğrulandı. |
| 11 | `nice_ng225` | National Institute for Health and Care Excellence (NICE) | *NICE Guideline NG225: Self-harm: Assessment, Management and Preventing Recurrence* (2022) | `https://www.nice.org.uk/guidance/ng225` | `verified_primary` | İntihar/kendine zarar risk skoru araçlarının tek başına kullanılmaması önerisi doğrudan doğrulandı. |
| 12 | `extrip_lithium` | Decker BS, Goldfarb DS, Dargan PI, et al. (EXTRIP Workgroup) | *Extracorporeal Treatment for Lithium Poisoning* (2015, CJASN) | `https://www.extrip-workgroup.org/lithium` | `verified_primary` | Resmi EXTRIP lityum diyaliz kriterleri ve rebound izlemi doğrulandı. |
| 13 | `asam_bzd_tapering` | American Society of Addiction Medicine (ASAM) & Multi-Society Workgroup | *Joint Clinical Practice Guideline on Benzodiazepine Tapering* (2025) | `https://www.asam.org/quality-care/clinical-guidelines/benzodiazepine-tapering` | `verified_primary` | 2025 tarihli ortak BZD azaltma kılavuzu ve yüksek doz detoks eşikleri doğrulandı. |
| 14 | `fda_clozapine_2025` | U.S. Food and Drug Administration (FDA) | *FDA Drug Safety Information on Clozapine (Removal of Central Clozapine REMS Program)* (2025) | Resmi FDA Drug Safety URL | `verified_primary` | 13 Haziran 2025 REMS programının kaldırıldığı doğrulandı; ANC ve EMA/TİTCK gereklilikleri korundu. |
| 15 | `bap_catatonia_2023` | Rogers JP, Oldham MA, Fricchione G, et al. (BAP) | *Evidence-based Consensus Guidelines for the Management of Catatonia* (2023) | BAP kılavuz sayfası | `verified_primary` | Lorazepam challenge testi ve malign katatonide acil EKT önerileri doğrulandı. |
| 16 | `acog_perinatal_2023` | American College of Obstetricians and Gynecologists (ACOG) | *ACOG Clinical Practice Guideline No. 5: Treatment and Management of Mental Health Conditions During Pregnancy and Postpartum* (2023) | Resmi ACOG sayfası | `verified_primary` | Gebelik/postpartum farmakoterapi ve EKT multidisipliner yönetim ilkeleri doğrulandı. |
| 17 | `nih_lactmed` | NICHD / National Library of Medicine (NIH) | *Drugs and Lactation Database (LactMed®)* (2024) | NCBI Bookshelf `NBK501922` | `verified_primary` | Resmi açık erişimli emzirme veri tabanı doğrulandı. |
| 18 | `stard_trial` | Rush AJ, Trivedi MH, Wisniewski SR, et al. | *Sequenced Treatment Alternatives to Relieve Depression (STAR*D) Study* (2006) | `https://doi.org/10.1176/ajp.2006.163.11.1905` | `verified_primary` | **Düzeltilen Yanlış Atıf:** Aripiprazolün STAR*D çalışmasında yer almadığı teyit edildi ve metinlerden temizlendi. |
| 19 | `catie_trial` | Lieberman JA, Stroup TS, McEvoy JP, et al. | *Effectiveness of Antipsychotic Drugs in Patients with Chronic Schizophrenia (CATIE Trial)* (2005) | `https://doi.org/10.1056/NEJMoa051688` | `verified_primary` | NEJM birincil yayını doğrulandı. |
| 20 | `balance_trial` | Geddes JR, Goodwin GM, Rendell J, et al. | *Lithium plus valproate combination therapy versus monotherapy for relapse prevention in bipolar I (BALANCE)* (2010) | `https://doi.org/10.1016/S0140-6736(09)61828-6` | `verified_primary` | Lancet birincil yayını doğrulandı. |

---

## 2. Ölçekler, Hesaplayıcılar ve Ek Klinik Kılavuz Kaynakları

| Konu / Araç | Birincil Kaynak | Doğrulama Durumu |
|---|---|---|
| **PHQ-9 & GAD-7** | Kroenke et al. (2001, *J Gen Intern Med*); Spitzer et al. (2006, *Arch Intern Med*); TR: Sarı et al. (2016), Konkan et al. (2013) | `verified_primary` |
| **EDSDÖ / EPDS** | Cox, Holden & Sagovsky (1987, *Br J Psychiatry*); TR: Aydın et al. (2004, *J Affect Disord*) & Engindeniz et al. (1996) | `verified_primary` |
| **CGI** | Guy W (1976) *ECDEU Assessment Manual for Psychopharmacology* (NIMH, public domain) | `verified_primary` |
| **WHO ASRS-v1.1 (Bölüm A)** | Kessler RC et al. (2005, *Psychol Med*); TR: Doğan et al. (2009, *Anadolu Psikiyatri Dergisi*) | `verified_primary` |
| **FNBT** | Heatherton TF et al. (1991, *Br J Addict*); TR: Uysal MA et al. (2004, *Tuberk Toraks*) | `verified_primary` |
| **ACYÖ / ASEX** | McGahuey CA et al. (2000, *J Sex Marital Ther*); TR: Soykan A (2004, *Int J Impot Res*, hemodiyaliz örneklemi notu ile) | `verified_primary` (örneklem şerhiyle) |
| **Antikolinerjik Bilişsel Yük (ACB)** | Boustani M et al. (2008, *Aging Health*) | `verified_primary` |
| **Serotonin Toksisitesi Kriterleri** | Dunkley EJC et al., *The Hunter Serotonin Toxicity Criteria*, QJM (2003) | `verified_primary` |
| **Klinik Kılavuz Matrisi (`officialGuidelinesRegistry.ts`)** | APA Schizophrenia (2020), VA/DoD PTSD (2023), WFSBP Anxiety/OCD (2022/2023), NICE NG185 (Bipolar), CANMAT 2016 Women's Health Special Populations (özel popülasyon ayrımıyla) | `verified_primary` / `checked_only` |

---

## 3. Düzeltilen Yanlış Atıflar ve Kılavuzlar Arası Başlıca Farklar

### Düzeltilen Yanlış Atıflar
1. **STAR*D & Aripiprazol:** Eski metinlerde STAR*D 3./4. basamakta aripiprazol varmış gibi yapılan atıf kaldırıldı; *"Not: Aripiprazol STAR*D çalışmasında yer almamıştır"* açıklaması eklendi.
2. **CANMAT 2016 vs 2023/2024:** Yetişkin MDB için eski 2016 atfı güncel **CANMAT 2023 Update (2024 yayını)** ile güncellendi; 2016 yalnızca *Women's Health Special Populations* olarak sınırlandırıldı.
3. **FDA Gebelik Harfleri (A/B/C/D/X):** 2015 PLLR sonrası yürürlükten kalktığı için tamamen temizlendi; yerine PLLR + ACOG CPG No. 5 + LactMed entegre edildi.
4. **Hatalı Ölçek Puanlaması Atıfları:** Kısmi madde örneği içeren veya uyumsuz başlığa sahip 34 ölçeğin sanki resmi kesme puanı veriyormuş gibi gösterilmesi sonlandırıldı (`informational_only`).

### Kılavuzlar Arası Başlıca Klinik Farklılıklar (Kullanıcıya Açık Notlarla Korunanlar)
- **Klozapin İzlemi (ABD vs Avrupa/Türkiye):** ABD FDA Haziran 2025'te merkezi REMS sistemini kaldırmış olsa da, Avrupa EMA ve Türkiye TİTCK mevzuatında zorunlu hemogram (ANC) izlem/kayıt kuralları yürürlüktedir.
- **Bipolar Depresyon / Lurasidon & Kariprazin & Ketiyapin:** FDA onayları (örn. lurasidon bipolar I depresyon) ile EMA/TİTCK ruhsat kapsamı farklılık göstermektedir; Türkiye klinik pratiğinde geri ödeme ve SUT koşulları TİTCK üzerinden doğrulanmalıdır.
- **Benzodiazepin Eşdeğerlikleri:** Diazepam eşdeğeri dönüşüm tablolarında (örn. alprazolam 0.5 mg ≈ diazepam 5–10 mg, klonazepam 0.5 mg ≈ diazepam 5–10 mg) kılavuzlar (Maudsley vs Ashton vs ASAM 2025) bireysel tolerans ve yarı ömür nedeniyle geniş aralıklar verir; tek nokta dönüşüm kesin kabul edilmez.
- **Lityum Hedef Aralığı:** NICE NG185 genel hedefi `0.6–0.8 mmol/L` (bazı hastalarda `0.8–1.0 mmol/L`) vurgularken, yaşlılarda ve idamede daha düşük toksisite eşiği (`0.4–0.6 mmol/L`) önemsenmektedir.
