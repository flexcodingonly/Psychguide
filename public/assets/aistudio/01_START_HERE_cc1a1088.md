# TRPsych 9.0 — Kaynaklı içerik tamamlama ve SEO regresyon koruması

**Referans sürüm:** `flexcodingonly/Psychguide`, `5006195115985c19be1d6cdad8760e985fa1d877`, 23 Aralık 2026.  
**Durum:** Hazırlanmış kaynaklı metinler ve uygulanabilir kod; gerçek GitHub reposuna bu sohbette yazılmadı.  
**Neden 9.0?** 8.0 ve 8.1 ZIP dosyaları biçimsel olarak açılsa da 66 gövde kontrolünü, 114 kaynakça adayını ve 990 geçmiş açıklamayı *tamamlanmış onarım* gibi yorumlamaya yol açabiliyordu. Bu pakette eksik envanteri, gerçek onarım ve yayın kararı birbirinden açıkça ayrılmıştır.

## 1. Nasıl kullanacağım? (tek işlem)

ZIP'i bir kez aç; içindeki `TRPsych_9_0_SCIENCE_SEO_FIXED` klasörünü repo köküne taşı. Proje klasöründen aşağıdaki komutu çalıştır:

```bash
bash TRPsych_9_0_SCIENCE_SEO_FIXED/10_RUN_ONCE.sh .
```

**AI Studio için:** `00_COPY_PASTE_AI_STUDIO.txt` dosyasını **bir kez** ver. Metin yazdırma, analiz yaptırma veya tekrar araştırma yaptırma; dosyalar hazırdır. Betik önce ön-test, ardından kuru deneme, kaynak kod değişikliği, tek build/test ve regresyon doğrulaması yapar. Bir adım başarısızsa commit/push yapılmaz.

## 2. Gerçek kapsam ve durum

| Grup | Envanter | Bu ZIP'teki somut teslim | Değerlendirme durumu |
|---|---:|---|---|
| Önceki 990 tarihsel meta açıklaması | 990 | GitHub'daki 990 kararının tamamını okuyan ve yeni sürümle kıyaslayan test; 7.6 onarımları korunur | 990 metne otomatik ve ayrım yapmadan müdahale edilmez |
| Önceki 227 SEO hedefi | 227 | 7.6 kayıtları ve eski 235 meta override korunur; 3 ürüne özgü farmakokinetik öneri | 114 kalan adayın tümü kesin hata sayılmaz |
| İngilizce jenerik klinik tanı şablonu | 60 | 60 farklı sendroma özel metin + ayırıcı tanı + tedavi + güvenlik + kaynak; aynı veriyle tüm 60'ın kaynak kod entegrasyonu | Hekim son imzası ayrı |
| Phenomena içi boş/tekrarlı içerik | 36 kavram × 2 dil = 72 URL | Her kavram için tanım, klinik sınır, tekil örnek, kaynakça + UI/sitemap entegrasyonu | Fenomenlerden tanı uydurulmaz |
| A–Z gövdesi desteklemeyen meta önerileri | 20 | 20 farklı A–Z sayfasına iki dilde konuya özgü düzeltici paragraf ve kaynak; kaynak veri dosyası ve kataloğa entegre eden kod | Klinik editör son kontrolü ayrı |
| Öncelikli hasta rehberleri | 5 | Otizm, borderline, demans, postpartum ve bağımlılık için iki alan ve SSS ekleri; mevcut metin korunur | Gövdeye yazar onayı gerekebilir |
| Cinsel istek / libido | 1 çift dilli konu | Spontan–yanıtsal istek, kişisel sıkıntı ve ilaç/medikal faktörler için TR/EN paragraflar | Kayıtlı kaynaklar korunur |
| Riskli 3 ilaç SEO metası | 3 | Sertralin, tianeptin, ramelteon resmî ürün bilgisiyle seçilmiş öneriler | Ülke ruhsat ve güncel KÜB son kontrolü gerekir |
| Zayıf kaynakçalar | 24 | 21 özgül kaynak önerisi + üç bilinçli boş bırakma kararı | 24/24 canlıya entegre edilmiş sayılmaz |
| 66 gövde/kanıt adayı | 66 | 43 klinik + 20 A–Z + 3 ilaç kaydı için tematik kod değişikliği; son rapor testi | Kaynak maddesiyle birebir eşleşme önceden otomatik doğrulanmış değildir |
| 114 bibliyografya uyarısı | 114 | 72 Phenomena kaynağı için kod, 21 özgül kaynak seçimi, kurumsal sayfalar için gereksiz kaynakça dışlama | `05_freeze_and_verify.py` gerçekte açık kalanı listeler |
| SEO trendleri | 51 küme, 223 ilgili ifade | 7.6 trend kayıtları, mevcut 5 sayfada eksik niyetleri karşılamaya yönelik ekler | Ölçülmeyen hacimler ölçülmüş gibi gösterilmez |

## 3. Tam içerik nerededir?

- `02_60_EN_FULL_DOSSIERS.md` — 60 tanının **tamamı**: uzunlamasına tanı/ayırıcı, koşula özel tedavi, güvenlik/kanıt sınırlaması, tıklanabilir özgül kaynak.
- `03_36_PHENOMENA_TR_EN_FULL.md` — 36 kavramın TR/EN tanımı, klinik sınırı, açıklayıcı örneği, kaynakları.
- `04_20_AZ_TR_EN_FULL.md` + `03_AZ_20_EDITS.json` — 20 metin, iki dilde, kaynak URL'leri ve entegrasyon anahtarları.
- `08_1_ENGINE/EN_CLINICAL_60_FULL_EVIDENCE.json`, `PHENOMENA_36_BILINGUAL_EVIDENCE.json` — makinece uygulanabilir yapılandırılmış metinler.
- `08_1_ENGINE/PREVIOUS_8_0_SOURCE_GROUNDED_CONTENT.md` — geniş hasta rehberi metinleri ve kaynakçalar.
- `08_1_ENGINE/WEAK_BIBLIOGRAPHY_24_EVIDENCE_PLAN.json` — 24 vakadan her biri için doğru kaynak eylemi.
- `07_6_RESEARCH/` — TR/US/UK arama araştırmaları, keyword niyeti ve önceki 79 onarım.
- `05_freeze_and_verify.py` — gerçek kaynak kodda başarıyı/eksikleri ayıran regresyon raporu.
- `11_PACKAGE_SELFTEST.py` — ZIP içerik, JSON kaynak, örnek kod ve güvenlik testleri.

## 4. Tıbbi yayın disiplinini koruyan kurallar

1. Tanı özeti aynı jenerik "clinically significant impairment" cümlesi olamaz. DSM/ICD kriterlerini ilgili tanı bağlamında doğrula; resmi kitap metnini uzun uzun kopyalama.
2. *Kaynakça eşleştirildi* ile *kaynağın her satırı desteklediği doğrulandı* farklıdır. Bilimsel yanlışlığı kanıtlanmamış eski metni otomatik silme.
3. İlaç yarı ömrü, aktif metabolit, ruhsat/ülke ve etkileşimlerde FDA ile Türkiye KÜB'i eşdeğer değildir. Tianeptin ABD'de FDA-onaylı psikiyatrik ürün gibi gösterilemez.
4. Phenomena başlıkları tek başına DSM/ICD ruhsal bozukluk tanısı olmayabilir. Tartışmalı varsayımlar kuram/hipotez diye belirtilir.
5. Kodun `physician_reviewed` gibi onay durumlarını sırf kaynak bulundu diye yükseltme. 8.1 kodu bunları değiştirmez.
6. 2.722 URL, 1.361 TR / 1.361 EN, `noindex=0`, `canonical=trpsikiyatri.com`, `.io` alan adı kuralı, eski keyword kayıtları, metinler ve tasarım korunur. İçerikte yeni iddiayı önce gövdeye ekle, sonra gerekliyse meta.
7. Statik `build` başarısı canlı Google indeksleme/CTR/konum artışını kanıtlamaz. Search Console'daki zaman serisi ayrı izlenmelidir.

## 5. Nasıl doğrulanır?

`11_PACKAGE_SELFTEST.py` ZIP'i çevrimdışı kontrol eder; tamamlanmış **derleme testi değildir**. Repo üzerinde `10_RUN_ONCE.sh` sırasıyla `npm run lint`, `npm test`, `npm run build`, `npm run seo:validate` ve regresyon karşılaştırmasını çalıştırır. Gerçek build ve klinik editöryal denetim başarılı olmadan "SEO tamamen kapandı" demeyin.

## 6. Somut sınırlamalar

**Bu sürüm içerik araştırması ve kod üretimi bakımından 8.1'den belirgin ölçüde geniştir, ancak 990 ayrı klinik açıklamanın her sözcüğünün bağımsız uzman onayını veya kalan her kaynakça adayının nihai yayın onayını garanti etmez.** 990 kayıtlık kararlar repo dosyasından gelir ve açık kalan URL'ler final raporda listelenir. Bilimsel doğrulaması olmayan bilgi bilinçli olarak eklenmez. Böyle bir sınır, eksiksizlik iddiasını abartmaktan daha güvenlidir.
