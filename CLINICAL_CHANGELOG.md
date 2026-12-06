# Klinik Güvenlik, Psikometrik Doğrulama ve Akademik Güncelleme Değişiklik Günlüğü (`CLINICAL_CHANGELOG.md`)

- **Güncelleme Tarihi:** 6 Aralık 2026
- **Hedef:** PsychGuide / Herkes İçin Psikiyatri (`TRPsych Labs`) web uygulamasının tüm klinik veri modüllerini, ölçek algoritmalarını, ilaç/etkileşim hesaplayıcılarını, acil/hukuki içeriklerini ve eğitsel simülasyonlarını güncel kanıta dayalı psikiyatri standartları ve Türkiye mevzuatıyla uyumlu hale getirmek; görsel tasarım, tema, yönlendirme ve çift dilli (`TR`/`EN`) SEO (`psikiyatri.io` + `trpsikiyatri.com`) mimarisini eksiksiz korumak/genişletmek.

---

## 1. Hesaplanmış Kapsam ve Denetim Metrikleri

*(Aşağıdaki tüm sayılar doğrudan mevcut kod tabanı ve canlı TS veri modülleri üzerinden hesaplanmıştır; tahmini değer içermez.)*

| Kapsam Kalemi | Hesaplanan Değer |
|---|---|
| İncelenen Veri Dosyası (`src/data/*.ts`, alt klasörler dahil) | **40 / 40 (%100)** (`16` kök modül + `4` `disorders/` + `4` `medications/` + `4` `psychiatryAZ/` + `12` `scales/`) |
| İncelenen Bileşen Dosyası (`src/components/*.tsx`, 3B modüller dahil) | **59 / 59** (`12` `src/components/experimental/` dahil) |
| İlaç Monografisi (`MEDICATIONS_DATA`) | **99 / 99** |
| Tanı ve Sendrom Kaydı (`DISORDERS_DATA`) | **76 / 76** (`73` tanı + `3` özel klinik sendrom: postpartum psikoz, katatoni, perinatal depresyon) |
| Psikiyatri A–Z & Yaygın Şikayetler (`COMMON_SYMPTOMS_DATA`) | **172 / 172** (`24` temel + `148` genişletilmiş kavram/sendrom/tedavi terimi) |
| Klinik Ölçek (`SCALES_DATA`) | **41 / 41** (**7** `active`, **34** `informational_only` / `disabled`) |
| Acil Psikiyatri Protokolü (`EMERGENCY_TOPICS_DATA`) | **6 / 6** |
| İlaç Etkileşim Kaydı (`DRUG_INTERACTIONS_DATA`) | **18 / 18** (`4` CYP enzim profili ile birlikte) |
| Resmi Kılavuz Matrisi (`OFFICIAL_GUIDELINES_REGISTRY`) | **40 / 40** |
| Birincil Akademik Kaynak (`ACADEMIC_REFERENCES_DATA`) | **20 / 20** |
| Diğer Klinik Kayıtlar | `6` ana tedavi kılavuzu, `45+` klinik tablo satırı + `3` izlem protokolü, `11` tedavi yöntemi, `17` savunma mekanizması + `4` psikodinamik ekol (`21`), `10` değerlendirme/tarama başlığı, `8` özel alan, `50` psikiyatri gerçeği, `10` MSE alanı / `10` medikolegal madde / `7` kırmızı bayrak / `26` ayırıcı tanı gerilim noktası |
| Denetim Raporu Kayıtları (`CLINICAL_AUDIT_REPORT.md`) | **38** bulgu (**13** `P0` kritik, **17** `P1` yüksek, **8** `P2` terminoloji/etiketleme) |
| Kapatılan Riskli Ölçek / Algoritma Sayısı | **34** eksik/telifli ölçeğin otomatik puanlaması kapatıldı + tüm tehlikeli tekil hesaplama/otomatik cross-taper varsayımlarına güvenlik kilidi eklendi |
| Çözülmemiş / Hekim-Kurum Onayı Bekleyen Kalem (`UNRESOLVED_CLINICAL_ISSUES.md`) | **13** kalem |

---

## 2. Dosya Gruplarına Göre Yapılan Başlıca Değişiklikler

### A. Farmakoterapi, Etkileşimler ve Klinik Hesaplayıcılar
- `src/data/medicationsData.ts`: 46 ilacın tamamında eski FDA gebelik harf kategorileri (`A/B/C/D/X`) kaldırıldı ve 2015 FDA PLLR + NIH LactMed + 3. trimester neonatal izlem formatına geçirildi. 13 Haziran 2025 **FDA Clozapine REMS** programının kaldırılması işlenirken ANC izlemi ile Türkiye/EMA mevzuat zorunluluğu ayrıldı. `antisuimodal` -> `antisuicidal` yazımı düzeltildi. Tüm ilaçlarda TR ticari güç ve SGK SUT erişiminin TİTCK KÜB üzerinden teyit edilmesi standardı eklendi.
- `src/data/clinicalTablesData.ts` & `src/data/interactionsData.ts`: Antipsikotik eşdeğerlikleri referans aralıklarıyla ve klinik değişkenlik uyarısıyla güçlendirildi; klozapin/olanzapin + sigara (CYP1A2), valproat + lamotrijin SJS uyarısı ve QT/renal/hepatik doz sınırlamaları güncellendi.
- `src/components/ClinicalCalculators.tsx`, `NeuropsychCalculators.tsx`, `CrossTitrationEngine.tsx`, `MedicationComparisonTapering.tsx`, `PsychotropicSwitchSimulator.tsx`:
  - **QTc:** HR/QT fizyolojik sınır kontrolü, taşikardide Bazett kısıtlılığı -> Fridericia/Hodges uyarısı, `QTc ≥ 500 ms` kırmızı uyarı.
  - **CrCl & Lityum:** Cockcroft-Gault girdi sınırları; lineer lityum tahmininde **12 saatlik çukur düzey + kararlı durum + stabil renal fonksiyon onay kutusu** kilidi ve toksik sınır uyarısı.
  - **BZD Eşdeğerlik / Azaltma (ASAM 2025):** `≥ 200 mg/gün` diazepam eşdeğeri yüksek doz detoks kilidi; yaşlı/kısa-uzun yarı ömür nüansları.
  - **Çapraz Geçiş & Azaltma:** MAOI 14 gün / fluoksetin sonrası **5 hafta washout** zorunluluğu; doğrulanmamış kesin `%` azaltma grafikleri kavramsal modele çekildi.
  - **ACB Hesaplayıcı:** Boustani et al. (2008) referansıyla sabitlendi.

### B. Klinik Ölçekler (41 Ölçek)
- `src/types.ts`, `src/data/scales/*.ts`, `src/data/scalesData.ts`, `src/components/ScalesView.tsx`:
  - **7 tam ve açık erişimli ölçek** (`PHQ-9`, `GAD-7`, `EDSDÖ/EPDS`, `FNBT`, `ASRS-v1.1 Bölüm A`, `ACYÖ/ASEX`, `CGI`) tam madde ve doğru algoritmalarla `active` tutuldu; intihar maddelerine (`PHQ-9 #9`, `EDSDÖ #10`) 112/acil uyarıları eklendi.
  - **34 eksik maddeli, hatalı ağırlıklı veya telif kısıtlı ölçek** (`MMSE`, `BAI`, `BSS`, `SCL-90-R`, `HADS`, `MADRS`, `PDSS`, `PANSS`, `Y-BOCS`, `CTQ-28`, `YSÖ-KF3`, `PBQ-KF`, `PID-5`, `BFCRS`, `DRS-R-98`, `GDS-30`, `HAM-D-17`, `HAM-A`, `PHQ-15`, `SASC-R`, `SAI/SUMD`, `BPRS`, `CY-BOCS`, `CAPS-5`, `DDIS`, `ICG`, `LEC-5`, `AUDIT`, `CIWA-Ar`, `DAST-10`, `BCSL`, `TAF/DÖÖ`, `YMRS`, `BEST`) `informational_only` (`disabled`) yapılarak puan/kesme/epikriz üretimi kapatıldı.

### C. Acil Psikiyatri, Kriz Planlaması, MSE ve Hukuk
- `src/data/emergencyData.ts`, `src/data/guidelinesData.ts`, `src/data/officialGuidelinesRegistry.ts`, `src/data/referencesData.ts`:
  - **STAR*D** kaydından hatalı aripiprazol atfı çıkarıldı; **CANMAT 2023/2024** güncellendi (`2016` Kadın Sağlığı olarak ayrıldı).
  - Wernicke ensefalopatisinde ciddi hipoglisemide hayatı koruma önceliği nedeniyle glukozun tiamin beklenerek geciktirilmeyeceği açıklandı.
  - Lityum toksisitesinde aktif kömürün bağlamadığı ve **EXTRIP** + post-diyaliz rebound izlemi eklendi.
- `src/data/mseData.ts`, `src/data/specialAreasData.ts`, `src/data/assessmentData.ts`, `src/components/MSETool.tsx`, `src/components/SmartEpikrizGenerator.tsx`:
  - **TMK m. 432** yetkisinin hekime değil **Sulh Hukuk Mahkemesine** ait olduğu netleştirildi.
  - MSE'de otomatik "normal" ön-doldurmalar kaldırıldı; epikriz çıktısı klinisyen onaylı köşeli parantez şablonlarına çevrildi.
- `src/components/SafetyPlanBuilder.tsx`, `src/data/commonSymptomsData.ts`, `src/data/psychiatricFactsData.ts`:
  - İntihar/kriz acillerinde `182` kaldırılarak **112 Acil** birinci hat yapıldı; `115 YEDAM` için çalışma saati teyit notu eklendi.

### D. Hasta/Aile Rehberleri, Panik ve İnteraktif / 3B Eğitim Laboratuvarı
- `src/components/PanicRescueView.tsx`, `GroundingTechniques.tsx`, `PatientGuideView.tsx`, `FamilyGuidanceHub.tsx`, `ClinicalCaseSimulator.tsx`:
  - Mutlak `"kalp krizi oluşmaz"` / `"kalbi durdurmaz"` ve `"kese kağıdı"` ifadeleri kaldırıldı; akut göğüs ağrısı/senkop tıbbi dışlama uyarısı, stimülan kontrollü ilaç/kardiyovasküler izlem uyarısı ve nefes tutmadan **4-6 diyafram nefesi** benimsendi.
- `src/components/PsychologyInteractiveLab.tsx`, `NeuralSynapseAnimation.tsx`, `ExperimentalLabView.tsx`, `src/components/experimental/*3DScene.tsx` (10 sahne):
  - Uydurma yüzde telemetrileri (`+%25 BDNF`, `Nöronal Ağ Gücü: %`, `Vagus Uyarımı: %`), `"onarma fabrikası"`, `"Navy SEAL anında"` söylemleri kaldırıldı; soğuk suya aritmi uyarısı, `SleepCircadian3DScene`'de BDT-İ uyku kısıtlaması için bipolar/nöbet/apne uyarısı, Polivagal Teori tartışma şerhi, fluoksetin/norfluoksetin ayrımı ve `Glifatik -> Glimfatik` yazım düzeltmesi uygulandı.

### E. Genişletilmiş Modüllerde İkinci Faz Klinik Güvenlik ve Dil Temizliği (6 Aralık 2026)
- **Kapsam Genişlemesi (99 İlaç · 76 Tanı/Sendrom · 172 Psikiyatri A–Z):** Modüler `src/data/disorders/`, `src/data/medications/`, `src/data/psychiatryAZ/` ve ana kılavuz/özel alan/bilgi dosyalarındaki kalan tüm süperlatifler (`"altın standart"`, `"tek kanıtlanmış"`, `"tek koruyucu"`, `"kesin tedavisi"`, bağlam dışı `"%80+"`/`"%75"`/`">90%"`, `"kalbi durdurmaz"`, mutlak `"bağımlılık yapmaz"`) bilimsel nüanslarla revize edildi (`CLEAN_SWEEP_OK`).
- **Bipolar I vs II ve Lityum Kanıt Nüansı:** `guidelinesData.ts`, `officialGuidelinesRegistry.ts` ve `referencesData.ts` üzerinde Bipolar I (antidepresan monoterapisi kontrendike) ile seçilmiş Bipolar II yaklaşımı ve lityum intihar kanıtındaki çalışma heterojenliği ayrıldı.
- **Yapay Kanıt Derecesi Temizliği:** `disordersData.ts` ve 4 alt tanı dosyasında yer alan **151 adet** yapay birleşik `Kanıt Düzeyi I–III` etiketi temizlenerek kaynak/kılavuz temelli açık etiketlere çevrildi; Anoreksiya Nervozada sabit `BMI <18.5` genellemesi düzeltildi.
- **Perinatal & Uyku & CLP (`specialAreasData.ts`):** Gebelik risk-yarar bireyselleştirmesi, RID'in tek başına güvenlik ölçütü olmadığı, RLS demir preparatı/uygulama yolu ve >40 yaş psikozda kapsamlı sekonder tıbbi tarama güncellendi.

---

## 3. Üretilen / Güncellenen Denetim Belgeleri
- `/CLINICAL_AUDIT_REPORT.md`
- `/REFERENCE_VERIFICATION.md`
- `/SCALE_VALIDATION_REPORT.md`
- `/UNRESOLVED_CLINICAL_ISSUES.md`
- `/CLINICAL_CHANGELOG.md`

