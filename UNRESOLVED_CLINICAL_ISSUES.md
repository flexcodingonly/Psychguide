# Çözülmemiş veya Doğrulama Bekleyen Klinik ve Düzenleyici Konular (`UNRESOLVED_CLINICAL_ISSUES.md`)

- **Rapor Tarihi:** 6 Aralık 2026
- **Amaç:** Bu rapor, dış erişim kısıtları (paywall), telif/lisans gereksinimleri, birincil Türkçe dergi tam metin erişim eksikliği veya yerel ruhsatlandırma/kurumsal saat değişiklikleri nedeniyle **"doğrulanmış mutlak bilgi" olarak uydurulmayan** ve klinik yayın öncesi yetkili hekim/kurum onayına bırakılan tüm açık kalemleri şeffaf biçimde listeler.

---

## 1. Türkiye Ulusal Ruhsat, KÜB ve SGK Geri Ödeme Teyitleri (TİTCK / SUT)

| # | Konu | Belirsizlik / Eksik Doğrulama | Uygulanan Güvenlik Önlemi | Gerekli Aksiyon |
|---|---|---|---|---|
| 1 | **Yeni Kuşak / Özel Psikotropların TR Tablet Güçleri ve Aktif Piyasa Durumu** (örn. `Brekspiprazol`, `Kariprazin`, `Lurasidon`, `Ksanomelin-Trospiyum`, `Esketamin`, `Deutetrabenazin/Valbenazin`, `Pimavanserin`, `Daridoreksant`, `Lemboreksant`, `Zuranolon`, `Klonidin ER`, `Guanfasin ER`, `Viloksazin`) | Uygulama deposunda güncel TİTCK KÜB PDF'lerine canlı bağlı bir API bulunmadığından bu moleküllerin Türkiye'deki aktif ticari formları, mg güçleri ve SGK SUT geri ödeme koşulları uydurulmamıştır. | Tüm **99 ilacın** `formulationsTR` ve `regulatoryNotes` alanlarında resmi TİTCK KÜB / SUT teyidi uyarısı ve FDA/EMA/TİTCK ayrımı verilmiştir. | İlaçları Türkiye klinik pratiğinde sunmadan önce bir hastane eczacısı / psikiyatri uzmanı tarafından güncel TİTCK listesi üzerinden onaylanmalıdır. |
| 2 | **Klasik Moleküllerin Güncel Piyasa ve Depo Formülasyonları** (örn. `Reboksetin`, `Tiyaneptin`, `Bupropion XL/SR`, `Vortioksetin`, `Klozapin`, uzun etkili depo antipsikotikler) | Türkiye eczane piyasasında ticari isim/formülasyon zaman içinde piyasadan çekilebilmekte veya ithal ilaç statüsüne geçebilmektedir. | Marka adı ezberciliği yerine etken madde odaklı KÜB kontrol notu eklendi. | Yıllık TİTCK/SUT güncelleme takvimi oluşturulmalıdır. |

---

## 2. Acil ve Danışma Hatları Doğrulamaları

| # | Konu | Belirsizlik / Eksik Doğrulama | Uygulanan Güvenlik Önlemi | Gerekli Aksiyon |
|---|---|---|---|---|
| 3 | **`115 YEDAM` Çalışma Saatleri** | Yeşilay Danışmanlık Merkezi (115 YEDAM) hattının güncel çağrı merkezi çalışma saatleri (mesai içi vs 7/24) harici resmi teyit olmadan kesinleştirilememiştir. | `SafetyPlanBuilder.tsx` ve acil bilgilendirme modüllerinde `115 YEDAM` bağımlılık danışma hattı için çalışma saati/kapsam teyidi notu eklenmiş; 7/24 hayati krizler için yalnızca **112 Acil** (ve uluslararası İngilizce sürümde bölgesel `988 / 911 / 112` uyarısı) belirtilmiştir. | Yeşilay resmi kaynaklarından güncel çalışma saatleri doğrulanıp netleştirilmelidir. |

---

## 3. Bilgilendirme Moduna Alınan Ölçeklerde Lisans ve Birincil Türkçe Validasyon Açıkları

| # | Konu | Belirsizlik / Eksik Doğrulama | Uygulanan Güvenlik Önlemi | Gerekli Aksiyon |
|---|---|---|---|---|
| 4 | **Telif / Lisans Kısıtlı 12 Ölçek** (`MMSE/PAR`, `BAI/BSSI/SCL-90-R/CTQ-28/Pearson`, `HADS/MADRS/Mapi`, `PANSS/MHS`, `PDSS`, `PBQ-KF`, `YSÖ-KF3`, `PID-5`) | Ticari veya telif korumalı ölçeklerin tam maddelerinin izinsiz elektronik çoğaltılması ve skorlanması telif ihlalidir. | Tümünün etkileşimli puanlaması ve epikriz aktarımı kapatılmıştır (`informational_only`). | Yeniden aktifleştirme için ilgili hak sahiplerinden resmi dijital kullanım lisansı alınmalıdır. |
| 5 | **Birincil Türkçe Geçerlik Makalesi Detayı Doğrulanamayan Ölçekler** (`BSS` Dilbaz 1995 kongre bildirisi, `Y-BOCS` 1993, `DDO/DRS-R-98`, `ICG`, `BPRS`, `CY-BOCS`, `CAPS-5`, `LEC-5`, `AUDIT`, `CIWA-Ar`, `DAST-10`, `TAF/DÖÖ`, `SAI/SUMD`, `BEST`, `PHQ-15`, `PID-5`, `PBQ-KF`) | İlgili ölçeklerin Türkçe geçerlik-güvenirlik makalelerinin cilt/sayı/sayfa/DOI bilgileri tam metin erişimi olmadığından uydurulmamıştır. | Her ölçeğin `turkishValidationRef` alanında *"birincil hakemli makaleden doğrulanmalıdır"* şerhi konulmuştur. | Kütüphane/DergiPark/PubMed üzerinden tam bibliyografik künye ve Türkçe tam madde anahtarları doğrulanmalıdır. |
| 6 | **Standart Dışı Eğitim Kodu (`BCSL`) ve Karma Özet (`SAI / SUMD`)** | `"BCSL"` kodu ve 6 maddelik bilişsel çarpıtma listesi ile karma `SAI/SUMD` özetinin doğrulanmış tekil psikometrik normu yoktur. | Yalnızca kavramsal eğitim özeti olarak işaretlenip skorlama kapatılmıştır. | Klinik tarama gerekiyorsa tam valide edilmiş başka bir ölçek tercih edilmelidir. |
| 7 | **`ACYÖ / ASEX` Türkiye Geçerlik Örneklemi Sınırlılığı** | `Soykan (2004)` çalışması genel psikiyatri poliklinik hastalarından ziyade **hemodiyaliz uygulanan son dönem böbrek yetmezliği (ESRD)** hastalarında yürütülmüştür. | Ölçek aktif tutulmakla birlikte `turkishValidationRef` alanında genel psikiyatri dışı örneklem notu açıkça belirtilmiştir. | Psikiyatri popülasyonu için ek TR validasyon çalışması eklenebilir. |
| 8 | **Tam Madde Seti Eksik 22 Açık/Yarı-Açık Ölçek** (`BFCRS`, `GDS-30`, `HAM-D-17`, `HAM-A`, `PHQ-15`, `SASC-R`, `BPRS`, `CY-BOCS`, `CAPS-5`, `DDIS`, `ICG`, `LEC-5`, `AUDIT`, `CIWA-Ar`, `DAST-10`, `TAF`, `YMRS`, `BEST`, `DRS-R-98` vb.) | Veritabanında yer alan mevcut madde sayıları resmi ölçek madde sayılarından az olduğu veya `CIWA-Ar`/`YMRS`/`SASC-R` gibi puan aralıkları farklı olduğu için güvenli kesme puanı hesaplanamamaktadır. | Puanlama tamamen devre dışı bırakılmıştır (`disabled`). | Açık erişimli olanlarda (örn. `AUDIT`, `CIWA-Ar`, `YMRS`) tüm resmi maddeler ve doğru Likert/ağırlık anahtarları eklenmedikçe puanlama açılmamalıdır. |

---

## 4. Paywall / Kapalı Erişim Ders Kitapları ve Baskı Güncellemeleri

| # | Konu | Belirsizlik / Eksik Doğrulama | Uygulanan Önlem | Gerekli Aksiyon |
|---|---|---|---|---|
| 9 | **Kapalı Erişim Ders Kitapları (`Maudsley`, `Stahl 5th`, `Kaplan & Sadock 10th`, `Oxford 3rd`)** | Ders kitaplarının tamamı telifli/paywall olduğundan satır-satır sayfa kontrolü yapılamamıştır; yalnızca bibliyografik künye ve açık kılavuz/FDA/EMA etiketleriyle çapraz kontrol yapılmıştır. | `REFERENCE_VERIFICATION.md` içinde `checked_only` olarak sınıflandırılmıştır. | Baskı sayfalarının bölüm bazlı editöryal kontrolü uzman hekim kurulunca yapılabilir. |
| 10 | **Maudsley 14. Baskı (2021) vs 15. Baskı (2025)** | Kod tabanı ağırlıklı olarak 14. baskıya atıf yapmaktadır (2025 tarihli 15. baskı yayımlanmıştır). | Eski/güncel farkların kritik olanları (FDA 2025 REMS, ASAM 2025 BZD, CANMAT 2023/2024, AASM 2024 RLS) birincil açık kılavuzlarla güncellenmiştir. | Tüm 99 ilaç monografı 15. baskıyla toplu kıyaslanabilir. |
| 11 | **Genişletilmiş 76 Tanı / 99 İlaç / 172 Kavramda Alt Kılavuz Ayrıntıları** | Yapay `Kanıt Düzeyi I–III` birleşik etiketleri kaynak kodundan tamamen temizlenmiş olup, her bir kılavuzun kendi özgün GRADE/CANMAT/NICE harf-sayı derecelendirmesinin ayrı ayrı eşleştirilmesi tam metin erişimi olan kılavuzlarda kısmen uygulanabilmiştir. | Tüm sentetik `Kanıt Düzeyi I–III` ifadeleri açık kaynak/öneri kategorilerine çevrilmiştir. | Kılavuzların bölüm/tablo bazlı özgün kanıt derecesi etiketlemesi uzman kurulunca genişletilebilir. |

---

## 5. Manuel Tarayıcı ve Uzman Hekim İncelemesi Gerektiren Alanlar

| # | Konu | Kapsam | Önerilen Manuel Kontrol |
|---|---|---|---|
| 12 | **İnteraktif UI / 3B Laboratuvar & TR/EN Rotalarının Görsel Teyidi** | `ExperimentalLabView`, 10 adet `3DScene`, `PsychologyInteractiveLab`, `ClinicalCalculators`, `CrossTitrationEngine` ve `/en/...` İngilizce arayüz | Masaüstü ve mobil tarayıcıda 3B sahne uyumluluğu, uyarı kutuları ve TR/EN dil geçişlerinin okunabilirliği test edilmelidir. |
| 13 | **Kurumsal Klinisyen Onayı (Medical Sign-off)** | Tüm **99 ilaç**, **76 tanı/sendrom**, **172 Psikiyatri A–Z kavramı**, **6 acil protokol**, MSE/Epikriz ve `TMK 432` hukuki metinleri | Türkiye Cumhuriyeti mevzuatı ve güncel TPD klinik standartları açısından son yayın öncesi bir psikiyatri uzmanı + sağlık hukukçusu tarafından imzalı klinik onay verilmelidir. |

