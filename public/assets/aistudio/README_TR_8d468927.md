# TRPsych Labs — SEO gerilemesi / bilimsel içerik kapanış paketi 8.1

**Referans:** `flexcodingonly/Psychguide` `main` commit `5006195115985c19be1d6cdad8760e985fa1d877` (2026-12-23). **Güncelleme türü:** Minimal, korumalı, kaynakla eşleşen içerik düzeltmesi. Bu paket ile GitHub'a otomatik push YAPILMADI (bağlı GitHub izinleri 403). Ama paket uygulamaya hazır kod ve kaynaklı bireysel metinleri içerir; AI'dan içerik yeniden üretmesini istemez.

## Hangi işler hazır?

| Çalışma | Somut teslim | Durum |
|---|---|---|
| 60 İngilizce klinik tanı sayfası | Her biri ayrı 4 klinik bölüm + özgül kaynak + şablonu değiştiren kod | **Uygulanabilir**; otomatik yerel klinik hekim imzası değildir |
| 36 Phenomena kavramı, TR/EN | 72 sayfada farklı kavram tanımı, sınırlar, literatür + UI kaynakça + sitemap atfı | **Uygulanabilir**; resmî klinik onay yok |
| 5 hasta rehberi (otizm, borderline, demans, postpartum, bağımlılık) | Mevcut metni silmeden tanı/ayırt etme/sık sorulan soru + kaynak | **Uygulanabilir** |
| Cinsel istek sayfası | TR/EN her dilde 2 ek bilimsel paragraf | **Uygulanabilir** |
| 3 farmakokinetik meta açıklaması | Sertralin, tianeptin, ramelteon; FDA/TİTCK birincil ürün bilgisinin sınırları dahil | **Uygulanabilir**; Türkiye ruhsatı ayrıca teyit edilmeli |
| 24 zayıf kaynakçalı sayfa | 21 konuya özgü kaynak planı; 3 temelsiz kaynak eklememe kararı | **Kaynak eşleştirme hazır**; 21'in gerçek sayfa gövdesiyle son iddia kontrolü gerekir |
| Önceki 66 gövde/meta ve 114 kaynakça şüphesi | Tam URL bazlı karar çıktıları üreten `audit_66_114_990.py` | Rapor betiği hazır; tüm adaylara yayın onayı **verilmiş değil** |
| 990 tarihsel meta açıklaması | 990 URL'nin güncel açıklaması ile geçmiş rapordaki durumu korumalı karşılaştırma | 990'ı zorla uzatmaz; geçmiş 7.6 onarımı korunur |
| 51 ana SEO niyeti + 223 ifade | 7.6 önceki dosyaları mevcut repoda, aynen korunur | Yeni URL/keyword spam üretilmez |

**Kapsamı doğru yorumlayın:** Bu paket 990 meta açıklamasını 990 kere yeniden yazmaz. Klinik olarak kaynakla gerekçelendirilmeyen metne dokunmaz. 21 kaynakça önerisini kanıt kontrolü olmadan otomatik canlı yayımlamak veya kalan tüm 66 vakayı 'tamamlandı' saymak bilimsel güvenilirlik açısından yanlış olur. Kalan somut istisnalar her URL için açık raporlanacaktır.

## Uygulama: en az token / tek komut

1. ZIP içindeki `TRPsych_8_1_TAM_BILIMSEL_KAPANIS/` klasörünü GitHub repo yerel kopyasına, örneğin repo köküne açın.
2. Repo kökünde (Node 22 ve Python 3 kurulu):

```bash
python TRPsych_8_1_TAM_BILIMSEL_KAPANIS/selftest.py
python TRPsych_8_1_TAM_BILIMSEL_KAPANIS/prepare_apply.py --repo .
python TRPsych_8_1_TAM_BILIMSEL_KAPANIS/prepare_apply.py --repo . --apply
npm run lint && npm test && npm run build && npm run seo:validate
python TRPsych_8_1_TAM_BILIMSEL_KAPANIS/audit_66_114_990.py --repo .
```

3. Source düzeyi istisnalar, build hataları veya 2722 URL regresyonu varsa **push yapmayın**. Hatalı adımı açıkça raporlayın, özgül kaynağı düzeltin. Testler başarılıysa *yalnızca kod ve kaynak farklarını* commit edin, tüm dosyalara dokunmayın.

## Çok kritik no-regression

- Eski 7.6'da uygulanmış 110 + önceki 125 meta override **korunur**. Eklenecek 3 ilaca ait override yalnızca şu an mevcut değilse eklenir.
- `trpsikiyatri.com` canonical; `psikiyatri.io` bağımsız erişilebilir. Redirect/noindex eklenmez.
- 2.722 route (TR 1.361 / EN 1.361), keyword registry, robots, sitemap, title, alt dil ve sayfa dizinleri aynen korunur.
- Mevcut bilimsel kaynakları, özgün içerikleri veya hekim inceleme statüsünü silmeyin. Yeni metinleri hekim onayı verilmiş gibi işaretlemeyin.
- Ülkeye özgü FDA EMA TİTCK onayları birbirine eşit değildir. Özellikle tianeptin için ABD onayı varsayılmamalı.
- 'Kaynaklı' kavramlar yeni kanıt eklendi diye DSM tanısı olmuş sayılmaz. Tartışmalı modeller (tardive dysphoria, Jung, erotic plasticity, courtship disorder) **hipotez/tarihsel model** olarak sınırlandırılmıştır.

## Kaynak ve kanıt

`SOURCE_REGISTRY_VERIFIED.json`: 64 seçilmiş resmî kılavuz, ilaç etiketi, tıbbi derleme ve araştırma URL'si; her klinik kaydın `sourceKeys` alanından erişilebilir. Bunların **hepsi aynı düzeyde kanıt değildir**. DSM sayfası tanı kitabının tanıtımıdır; ücretli tanı ölçütlerinin tam metnini içermez. 2019/2020 tarihli literatür özgül fenomenlerin tarihsel kaynağı olabilir ama '2026 son kılavuzu' diye gösterilmez.

## Doğrulama sınırı

Paket yerel öz-testte 60 + 36 kayıt, kaynak anahtarları, TypeScript sözdizimi (üretilen 2 modül) ve 7 dosya dönüştürücüsüyle kontrol edildi. GitHub'ın **gerçek deposunda uygulama ve build testi henüz çalışmadı**, dolayısıyla nihai LIVE/SEO kapanışı iddia edilemez. Google GSC sıralama/toparlanma ise ancak arama verisiyle zaman içinde doğrulanır.

Bu paket önceki **8.0** hasta/İngilizce/Phenomena metinlerini de destekleyici referans olarak ZIP içinde barındırır. Onları ayrıca AI'ya sıfırdan yeniden yazdırmayın.
