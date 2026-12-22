# Scientific Integrity 2.0 & SEO Meaning Recovery 7.2 — Test & Validation Results

**Tarih:** 2026-12-22
**Çalışma Dizini:** `/app/applet`

## Doğrulanan Komutlar ve Çıkış Kodları

| Komut | Çıkış Kodu | Kapsam ve Özet Sonuç |
| --- | :---: | --- |
| `npm run seo:generate` | `0` | 2.722 indekslenebilir URL (1.361 TR + 1.361 EN, 0 noindex); 3.622 varlık, 48.141 tekil sorgu; `preservedDated=2550, updatedToday=161, omittedUndated=11`. |
| `npm run lint` | `0` | `tsc --noEmit` — 0 TypeScript hatası. |
| `npm run build` | `0` | Vite üretim derlemesi + 2.722 statik HTML sayfası ön-oluşturma (`missingDestinations=0`). |
| `npm run build:cpanel` | `0` | `dist-cpanel/` tam senkronize edildi. |
| `npm run seo:validate` | `0` | **21/21 PASS, 0 FAIL** (`CHK-01..CHK-21`, `public/ == dist/ == dist-cpanel/` byte-for-byte eşit, `enTurkishLeaks=0`, `duplicateDescriptions=0`, `unrecoveredValidTerms=0`). |
| `node public/assets/aistudio/SCI2_ZERO_LOSS_GUARD_1dbe521d.mjs verify reports/SCI2_BEFORE.json reports/SCI2_AFTER.json` | `0` | **0 kritik regresyon**: 2.722 -> 2.722 URL, 3.622 -> 3.622 varlık, 48.141 -> 48.141 eşlenmiş sorgu. |
| `npm test` | `0` | **37 test dosyası, 200/200 PASS, 0 FAIL, 0 SKIPPED** (`tests/scientific-integrity-2-0.test.ts` ve `tests/seo-meaning-recovery-7-2.test.ts` dahil). |

## Kısıtlar ve Dürüst Beyan
- Bu ortamda `.git` dizini bulunmadığı için yerel `git diff --stat` çalıştırılamamıştır; bunun yerine `reports/SCI2_BEFORE.json` vs `reports/SCI2_AFTER.json` ve 21/21 SEO doğrulama geçidi ile farklar kanıtlanmıştır.
- TİTCK KÜB/KT, SGK SUT ve tam metin/ücretli ders kitabı (Maudsley 15. baskı vb.) kontrolleri ile telifli 35 ölçeğin lisans doğrulaması otomatik ortamda uydurulmamış, `reports/SCI2_REMAINING_HUMAN_REVIEW.csv` içine ayrıştırılmıştır.
